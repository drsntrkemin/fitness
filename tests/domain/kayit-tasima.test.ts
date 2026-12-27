import { oyun } from '../../src/content';
import { ILK_DUZEN } from '../../src/content/ilkDuzen';
import { durumCoz, kaydet, yukle } from '../../src/domain/kayit';
import { baslangic, bolumdenBasla, isle, suankiAdim } from '../../src/domain/motor';
import type { Durum, Oyun } from '../../src/domain/types';
import { ornek } from './ornekOyun';
import { sonunaKadarOyna } from './otomatikOyuncu';

const adimlar = new Map(oyun.bolumler.flatMap((b) => b.adimlar.map((a) => [a.id, a] as const)));
/** Araya sayfa eklenmeden önceki oyun. */
const eskiOyun: Oyun = { ...oyun, bolumler: oyun.bolumler.map((b, i) => ({ ...b, adimlar: ILK_DUZEN[i].map((id) => adimlar.get(id)!) })) };
/** O sürümün yazdığı kayıt: içinde sayfa sırası yoktu. */
const eskiKayit = (d: Durum): unknown => JSON.parse(JSON.stringify(d, (k, v) => (k === 'duzen' ? undefined : v)));
const kimlikler = (o: Oyun, d: Durum) => d.gecmis.map((g) => g.olay ?? o.bolumler[g.bolum].adimlar[g.adim].id);

test('ilk sürümün bütün sayfaları yerli yerinde duruyor', () => {
  expect(ILK_DUZEN.flat()).toHaveLength(82);
  oyun.bolumler.forEach((b, i) => {
    const simdi = b.adimlar.map((a) => a.id);
    expect(simdi.filter((id) => ILK_DUZEN[i].includes(id)), b.ad).toEqual(ILK_DUZEN[i]);
    expect(simdi[0], `${b.ad} aynı sayfayla başlar`).toBe(ILK_DUZEN[i][0]);
  });
});

test('araya yeni sayfa girse de eski kayıt hangi sayfadaysa orada açılır, geçmişi de kaymaz', () => {
  let bakilan = 0;
  sonunaKadarOyna(eskiOyun, 'kotu', (d) => {
    const y = durumCoz(oyun, eskiKayit(d))!;
    expect(suankiAdim(oyun, y).id).toBe(suankiAdim(eskiOyun, d).id);
    expect(kimlikler(oyun, y)).toEqual(kimlikler(eskiOyun, d));
    expect([y.para, y.gun, y.adimBitti, y.dugum, y.olayKuyrugu]).toEqual([d.para, d.gun, d.adimBitti, d.dugum, d.olayKuyrugu]);
    bakilan++;
  });
  expect(bakilan).toBeGreaterThan(200);
});

test('eski kayıttan devam eden oyun, eklenen sayfaları da görüp sona varır', () => {
  let orta: Durum | null = null;
  sonunaKadarOyna(eskiOyun, 'iyi', (d) => { if (suankiAdim(eskiOyun, d).id === 'temel-sirasi') orta ??= d; });
  const son = sonunaKadarOyna(oyun, 'iyi', undefined, durumCoz(oyun, eskiKayit(orta!))!);
  expect(son.bitti).toBe(true);
  expect(son.gecmis.length).toBeGreaterThan(82);
});

test('eski kayıtta bölümü sıfırlamak ve saklanan ilk oyuna dönmek doğru sayfayı açar', () => {
  let orta: Durum | null = null;
  sonunaKadarOyna(eskiOyun, 'iyi', (d) => { if (suankiAdim(eskiOyun, d).id === 'parke') orta ??= d; });
  const y = durumCoz(oyun, eskiKayit(bolumdenBasla(eskiOyun, orta!, 4)))!;
  expect(suankiAdim(oyun, y).id).toBe('karkas-nedir');
  const ilk = isle(oyun, y, { tur: 'ilkOyunaDon' });
  expect(suankiAdim(oyun, ilk).id).toBe('parke');
  expect(kimlikler(oyun, ilk)).toEqual(kimlikler(eskiOyun, orta!));
  expect(suankiAdim(oyun, isle(oyun, ilk, { tur: 'bolumBasinaDon' })).id).toBe('ince-sira');
});

test('bugünkü kayıt, sonraki bir sürümde araya sayfa girerse de yerini bulur', () => {
  let v: string | null = null;
  const depo = { getItem: () => v, setItem: (_k: string, x: string) => { v = x; }, removeItem() {} };
  const d = isle(ornek, baslangic(ornek), { tur: 'ilerle' });
  kaydet(d, depo);
  const [b1, b2] = ornek.bolumler;
  const sonraki: Oyun = { ...ornek, bolumler: [{ ...b1, adimlar: [b1.adimlar[0], { tur: 'bilgi', id: 'yeni', baslik: 'Yeni', metin: [] }, ...b1.adimlar.slice(1)] }, b2] };
  const y = yukle(sonraki, depo)!;
  expect(suankiAdim(sonraki, y).id).toBe('kim');
  expect(kimlikler(sonraki, y)).toEqual(['ders']);
  expect(suankiAdim(sonraki, isle(sonraki, y, { tur: 'bolumBasinaDon' })).id).toBe('ders');
});

test('kaldığı sayfa artık yoksa kayıt açılmaz', () => {
  const d = isle(ornek, baslangic(ornek), { tur: 'ilerle' });
  const eksik: Oyun = { ...ornek, bolumler: ornek.bolumler.map((b) => ({ ...b, adimlar: b.adimlar.filter((a) => a.id !== 'kim') })) };
  expect(durumCoz(eksik, JSON.parse(JSON.stringify(d)))).toBeNull();
});
