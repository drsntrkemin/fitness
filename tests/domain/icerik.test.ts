import { oyun } from '../../src/content';
import { EV } from '../../src/content/ev';
import { TERIMLER } from '../../src/content/terimler';
import { USTALAR } from '../../src/content/ustalar';
import { evParcalari } from '../../src/domain/evParcalari';
import { baslangic, isle, toplamGider } from '../../src/domain/motor';
import { donMevsimi } from '../../src/domain/takvim';
import type { Adim, Etki } from '../../src/domain/types';
import { sonunaKadarOyna } from './otomatikOyuncu';

const adimlar = oyun.bolumler.flatMap((b) => b.adimlar);
const yer = (id: string) => {
  const i = adimlar.findIndex((a) => a.id === id);
  if (i < 0) throw new Error(`adım yok: ${id}`);
  return i;
};
const etkiler = (a: Adim): Etki[] => {
  switch (a.tur) {
    case 'bilgi': case 'sirala': return a.etki ? [a.etki] : [];
    case 'cagir': return a.dogruEtki ? [a.dogruEtki] : [];
    case 'konusma': return Object.values(a.dugumler).flatMap((g) => g.secenekler.flatMap((s) => (s.etki ? [s.etki] : [])));
    case 'teklif': return [{ kalemler: a.kalemler, bayrak: a.ozensizBayrak }];
    case 'siparis': return [{ kalemler: [{ fiyat: a.fiyat, miktar: 1 }] }, ...(a.ekEtki ? [a.ekEtki] : [])];
    case 'isaretle': return [...(a.etki ? [a.etki] : []), ...a.maddeler.flatMap((m) => (m.kacirma ? [m.kacirma] : []))];
  }
};
const tumEtkiler = [...adimlar.flatMap(etkiler), ...oyun.olaylar.map((o) => o.etki)];

describe('içerik bütünlüğü', () => {
  test('onaylanan 11 bölüm, onaylanan sırada', () => {
    expect(oyun.bolumler.map((b) => b.id)).toEqual(
      ['ruhsat', 'santiye', 'kazi', 'temel', 'karkas', 'cati-duvar', 'tesisat', 'pencere-siva-sap', 'dis-yalitim', 'ince-isler', 'iskan']);
  });
  test('adım kimlikleri benzersiz', () => expect(new Set(adimlar.map((a) => a.id)).size).toBe(adimlar.length));
  test('kullanılan her fiyat, hata, terim ve usta tanımlı', () => {
    for (const e of tumEtkiler) {
      for (const k of e.kalemler ?? []) expect(oyun.fiyatlar, k.fiyat).toHaveProperty([k.fiyat]);
      if (e.hata) expect(oyun.hatalar, e.hata).toHaveProperty([e.hata]);
    }
    for (const id of ['yevmiye', 'donOnlemi', 'belgesizCeza']) expect(oyun.fiyatlar).toHaveProperty([id]);
    for (const id of ['pesin', 'belgesiz']) expect(oyun.hatalar).toHaveProperty([id]);
    for (const a of adimlar) {
      for (const t of a.terimler ?? []) expect(TERIMLER, t).toHaveProperty([t]);
      if ('usta' in a && a.usta) expect(USTALAR, a.usta).toHaveProperty([a.usta]);
      if (a.tur === 'cagir') for (const s of a.secenekler) expect(USTALAR, s.usta).toHaveProperty([s.usta]);
    }
  });
  test('her terim bir adımda öğretiliyor', () => {
    const ogretilen = new Set(adimlar.flatMap((a) => a.terimler ?? []));
    expect(Object.keys(TERIMLER).filter((t) => !ogretilen.has(t))).toEqual([]);
  });
  test('geçiştirilen her hata izi daha sonraki bir bölümde olay olarak döner', () => {
    oyun.bolumler.forEach((b, i) => {
      for (const iz of b.adimlar.flatMap(etkiler).flatMap((e) => e.bayrak ?? [])) {
        const olay = oyun.olaylar.find((o) => o.bayrak === iz);
        expect(olay, `${iz} için olay yok`).toBeDefined();
        expect(oyun.bolumler.findIndex((x) => x.id === olay!.bolum), iz).toBeGreaterThan(i);
      }
    });
  });
  test('her konuşmanın hatasız bir yolu var, düğümler birbirine bağlı', () => {
    for (const a of adimlar) {
      if (a.tur !== 'konusma') continue;
      const gorulen = new Set([a.ilk]);
      for (const g of gorulen) {
        expect(a.dugumler, `${a.id}/${g}`).toHaveProperty([g]);
        for (const s of a.dugumler[g].secenekler) if (s.sonraki) gorulen.add(s.sonraki);
      }
      expect([...gorulen].sort(), a.id).toEqual(Object.keys(a.dugumler).sort());
      expect(Object.values(a.dugumler).every((g) => g.secenekler.some((s) => s.kalite !== 'kotu')), a.id).toBe(true);
    }
  });
  test('her teklifte sağlam bir usta var ve en ucuzu o değil', () => {
    for (const a of adimlar) {
      if (a.tur !== 'teklif') continue;
      const ucuz = [...a.teklifler].sort((x, y) => x.carpan - y.carpan)[0];
      expect(a.teklifler.some((t) => t.huy === 'saglam' && t.belgeli), a.id).toBe(true);
      expect(ucuz.huy, a.id).not.toBe('saglam');
    }
  });
  test('her fiyatın kapsamı ve tarihi var; tahmin olmayanların kaynağı ve aralığı var', () => {
    for (const [id, f] of Object.entries(oyun.fiyatlar)) {
      expect(f.tarih, id).not.toBe('');
      if (f.kapsam === 'Tahmin') { expect(f.not, id).toBeTruthy(); continue; }
      expect(f.kaynak?.url, id).toMatch(/^https:\/\//);
      expect(f.dusuk!, id).toBeLessThanOrEqual(f.yuksek!);
    }
  });
});

describe('sürecin sırası doğru', () => {
  test.each([
    ['haritaci', 'imar-durumu', 'imar durumu aplikasyon krokisiyle istenir'],
    ['zemin-etudu', 'projeler-sirasi', 'statik proje zemin etüdüne dayanır'],
    ['denetim-firmasi', 'ruhsat-bekle', 'denetim sözleşmesi ruhsattan önce'],
    ['ruhsat-bekle', 'kazi-teklif', 'ruhsatsız kazı olmaz'],
    ['santiye-sefi', 'kazi-teklif', 'şef kazıdan önce işin başında'],
    ['komsu', 'kazi-teklif', 'komşu evin fotoğrafı kazıdan önce'],
    ['bina-aplikasyonu', 'kazi-teklif', 'binanın yeri kazıdan önce işaretlenir'],
    ['temel-topraklama', 'temel-denetim', 'topraklama denetimden önce'],
    ['temel-denetim', 'temel-beton', 'denetim betondan önce'],
    ['temel-kur', 'kolon-etriye', 'temel sertleşmeden kolona geçilmez'],
    ['doseme-elektrik', 'kat-denetim', 'tavan boruları denetimden önce'],
    ['kat-denetim', 'kat-beton', 'denetim betondan önce'],
    ['kat-beton', 'kalip-sokum', 'kalıp betondan sonra sökülür'],
    ['duvar-usta', 'tesisatci-cagir', 'duvar örülmeden boru döşenmez'],
    ['basinc-testi', 'siva-teklif', 'borular sıvadan önce test edilir'],
    ['siva-teklif', 'mantolama', 'mantolama sıva ve pencereden sonra'],
    ['sap-kuruma', 'parke-nem', 'parke şap kuruduktan sonra'],
    ['banyo-yalitim', 'parke-nem', 'ıslak işler parkeden önce'],
    ['iskan-sirasi', 'tapu', 'tapuda cins değişikliği iskândan sonra'],
    ['metrekare-tuzagi', 'kalip-teklif', 'ölçü farkı ilk büyük tekliften önce öğrenilir'],
    ['su-katma', 'soguk-derz', 'mikser gecikmesi döküm sürerken olur'],
    ['soguk-derz', 'temel-kur', 'sulama döküm bitince başlar'],
    ['temel-kur', 'yan-dolgu', 'temelin yanı beton sertleşince dolar'],
    ['merdiven-kalibi', 'kat-denetim', 'basamak ölçüsü denetimden ve betondan önce'],
    ['balkon', 'balkon-demiri', 'balkonun demiri kalıptan sonra'],
    ['balkon-demiri', 'kalip-sokum', 'demir betondan ve sökümden önce düzelir'],
    ['kaba-tur', 'duvar-usta', 'beton kusurları duvar örülmeden temizlenir'],
    ['cati-teklif-oku', 'cati-teklif', 'teklif okunmadan usta seçilmez'],
    ['priz-turu', 'elektrik-kontrol', 'priz yerleri borular döşenmeden belli olur'],
    ['kapama-sirasi', 'denizlik', 'denizlik pencereyle birlikte'],
    ['denizlik', 'mantolama', 'denizlik ölçüsü mantolamadan önce düşünülür'],
    ['siva-teklif', 'beton-astar', 'sıvacı bulununca astar konuşulur'],
    ['isitma-borusu', 'sap-dok', 'ısıtma borusu şaptan önce'],
    ['dubel', 'cephe-kontrol', 'cephe, dübelden sonra ve iskele inmeden gezilir'],
    ['parke-nem', 'parke-silte', 'şilte kuru şapa serilir'],
    ['parke-silte', 'parke', 'şilte parkeden önce'],
    ['parke', 'rotus', 'rötuş her şey takılınca'],
    ['rogar', 'iskan-sirasi', 'kanal bağlantısı iskândan önce'],
  ])('%s, %s adımından önce (%s)', (once, sonra) => expect(yer(once)).toBeLessThan(yer(sonra)));
});

describe('forumlardan öğrenilenler', () => {
  const hikayeler = adimlar.flatMap((a) => (a.hikaye ? [{ id: a.id, ...a.hikaye }] : []));
  test('gerçek hikâyelerin hepsinin kaynağı yazar ve kaynak, okunan sitelerden biridir', () => {
    expect(hikayeler.length).toBeGreaterThanOrEqual(15);
    for (const h of hikayeler) {
      expect(h.metin.length, h.id).toBeGreaterThan(60);
      expect(h.metin.length, h.id).toBeLessThan(260);
      expect(h.kaynak, h.id).toMatch(/^(Ekşi Şeyler|agaclar\.net|Donanım Haber)/);
    }
  });
  test('aynı hikâye iki kez anlatılmaz', () => expect(new Set(hikayeler.map((h) => h.metin)).size).toBe(hikayeler.length));
});

describe('baştan sona', () => {
  test('hatasız oyun biter: ceza yok, kasa artıda, maliyet Eskişehir aralığında, 9–14 ay', () => {
    const d = sonunaKadarOyna(oyun, 'iyi');
    expect(d.bitti).toBe(true);
    expect(d.hatalar).toEqual([]);
    expect(d.dogrular).toBe(d.kararlar);
    expect(d.para).toBeGreaterThan(0);
    const m2 = toplamGider(d) / EV.toplamAlan;
    expect(m2).toBeGreaterThanOrEqual(oyun.fiyatlar.anahtarTeslim.dusuk!);
    expect(m2).toBeLessThanOrEqual(oyun.fiyatlar.anahtarTeslim.yuksek!);
    expect(d.gun).toBeGreaterThan(270);
    expect(d.gun).toBeLessThan(425);
  });
  test('hatasız oyunda beton ve mantolama don mevsimine kalmaz', () => {
    sonunaKadarOyna(oyun, 'iyi', (d, e) => {
      const a = oyun.bolumler[d.bolum].adimlar[d.adim];
      if (e.tur === 'siparis' && a.tur === 'siparis' && a.donRiski) expect(donMevsimi(d.gun), a.id).toBe(false);
    });
  });
  test('en kötü oyun da sonuna kadar gider; daha pahalı ve daha uzun sürer', () => {
    const iyi = sonunaKadarOyna(oyun, 'iyi');
    const kotu = sonunaKadarOyna(oyun, 'kotu');
    expect(kotu.bitti).toBe(true);
    expect(kotu.hatalar.length).toBeGreaterThan(10);
    expect(kotu.para).toBeLessThan(iyi.para);
    expect(kotu.gun).toBeGreaterThan(iyi.gun);
  });
});

test('hiçbir şey bilmeyen oyuncu da sonuna kadar gider; gösterilen cevap hata yazmaz', () => {
  let enCok = 0;
  const d = sonunaKadarOyna(oyun, 'bilmiyor', () => { enCok++; });
  expect(d.bitti).toBe(true);
  expect(enCok).toBeLessThan(400);
});

test('bütün sayfalar saklansa da kayıt hesaba sığar', () => {
  const d = sonunaKadarOyna(oyun, 'kotu');
  expect(d.gecmis.length).toBe(adimlar.length + oyun.olaylar.length);
  // En büyük kayıt: saklanan ilk oyun da, bölümden başlanan oyun da en kötü hâliyle sonuna gelmiş.
  expect(new TextEncoder().encode(JSON.stringify({ ...d, ilkOyun: d })).length).toBeLessThan(230_000);
});

test('her bölümden başlanabilir: ev o aşamadadır, kasa eksiye düşmez, hata taşınmaz, oyun sonuna gider', () => {
  let onceki = { gun: -1, parca: -1 };
  oyun.bolumler.forEach((b, bolum) => {
    const d = isle(oyun, baslangic(oyun), { tur: 'bolumdenBasla', bolum });
    const parca = evParcalari(oyun, d).size;
    expect(d.para, b.ad).toBeGreaterThan(0);
    expect([d.bolum, d.adim, d.hatalar.length, d.bayraklar.length, d.olayKuyrugu.length], b.ad).toEqual([bolum, 0, 0, 0, 0]);
    expect(d.gun, b.ad).toBeGreaterThan(onceki.gun);
    expect(parca, b.ad).toBeGreaterThanOrEqual(onceki.parca);
    onceki = { gun: d.gun, parca };
    const son = sonunaKadarOyna(oyun, 'iyi', undefined, d);
    expect([son.bitti, son.dogrular], b.ad).toEqual([true, son.kararlar]);
  });
});
