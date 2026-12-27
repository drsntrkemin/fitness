import { donMevsimi } from './takvim';
import type { Adim, Durum, Duzen, Etki, Eylem, GecmisSayfa, Kalem, Odeme, Oyun, Sonuc, TeklifAdimi } from './types';

const BASLANGIC_GUVENI = 50;
/** Bunun altında ustalar “zor adam” diye pahalı teklif verir. */
export const DUSUK_GUVEN = 35;
/** Bunun üstünde pazarlıkta biraz daha inerler. */
export const YUKSEK_GUVEN = 65;
const DON_GUNU = 7;
const KACIS_GUNU = 15;
const EKSIK_ZAMMI = 1.15;
const EKSIK_GUNU = 2;

export const duzen = (oyun: Oyun): Duzen => oyun.bolumler.map((b) => b.adimlar.map((a) => a.id));

export function baslangic(oyun: Oyun): Durum {
  const d: Durum = {
    surum: 1, para: oyun.baslangicPara, gun: 0, guven: BASLANGIC_GUVENI, bolum: 0, adim: 0, dugum: null,
    adimBitti: false, sonuc: null, mesajlar: [], giris: { para: oyun.baslangicPara, gun: 0 }, gecmis: [], denenen: [], denemeSayisi: 0, kayitlar: [], bayraklar: [], hatalar: [],
    dogrular: 0, kararlar: 0, terimler: [], olayKuyrugu: [], ustaAdlari: {}, fiyatDegisiklikleri: {}, bolumBasi: null, ilkOyun: null, bitti: false,
    duzen: duzen(oyun),
  };
  return bolumeGir(oyun, d, 0);
}

export function suankiAdim(oyun: Oyun, d: Durum): Adim {
  return oyun.bolumler[d.bolum].adimlar[d.adim];
}

export function birimFiyat(oyun: Oyun, d: Durum, id: string): number {
  return d.fiyatDegisiklikleri[id] ?? oyun.fiyatlar[id].oyun;
}

export function kalemlerTutari(oyun: Oyun, d: Durum, kalemler: Kalem[]): number {
  return kalemler.reduce((t, k) => t + Math.round(birimFiyat(oyun, d, k.fiyat) * k.miktar), 0);
}

export function toplamGider(d: Durum): number {
  return d.kayitlar.reduce((t, k) => t + k.tutar, 0);
}

export function teklifTutari(oyun: Oyun, d: Durum, adim: TeklifAdimi, carpan: number, indirim = 0): number {
  const dusukGuven = d.guven < DUSUK_GUVEN ? 1.05 : 1;
  return Math.round(kalemlerTutari(oyun, d, adim.kalemler) * carpan * dusukGuven * (1 - indirim));
}

const ekle = (liste: string[], id?: string) => (id && !liste.includes(id) ? [...liste, id] : liste);
const sinirla = (n: number) => Math.max(0, Math.min(100, n));

function harca(oyun: Oyun, d: Durum, ad: string, tutar: number): Durum {
  if (!tutar) return d;
  return { ...d, para: d.para - tutar, kayitlar: [...d.kayitlar, { gun: d.gun, bolum: oyun.bolumler[d.bolum].id, ad, tutar }] };
}

function uygula(oyun: Oyun, d: Durum, etki?: Etki): Durum {
  if (!etki) return d;
  let s = d;
  for (const k of etki.kalemler ?? []) s = harca(oyun, s, oyun.fiyatlar[k.fiyat].ad, kalemlerTutari(oyun, s, [k]));
  if (etki.ek) s = harca(oyun, s, etki.ek.ad, etki.ek.tutar);
  return {
    ...s,
    gun: s.gun + (etki.gun ?? 0),
    guven: sinirla(s.guven + (etki.guven ?? 0)),
    bayraklar: ekle(s.bayraklar, etki.bayrak),
    hatalar: ekle(s.hatalar, etki.hata),
  };
}

const ODEME_SOZU: Record<Odeme, string> = { asama: 'iş ilerledikçe ödeme', pesin: 'hepsi peşin', sonda: 'hepsi iş bitince' };
const girdigiHal = (d: Durum) => ({ para: d.para, gun: d.gun });

function sayfayiSakla(d: Durum): Durum {
  const { bolum, adim, dugum, mesajlar, denenen, denemeSayisi, sonuc } = d;
  return { ...d, gecmis: [...d.gecmis, { bolum, adim, dugum, mesajlar, denenen, denemeSayisi, sonuc, para: d.giris.para - d.para, gun: d.gun - d.giris.gun }] };
}

/** Geçilmiş bir sayfayı, o günkü cevabıyla ekrana çizilebilecek hâlde verir. Oyunun kendisi değişmez. */
export function eskiSayfa(d: Durum, sira: number): Durum {
  const { para, gun, olay: _olay, cevapYok: _cevapYok, ...hal } = d.gecmis[sira];
  return { ...d, ...hal, adimBitti: true, bitti: false, giris: { para: d.para + para, gun: d.gun - gun } };
}

/** Bilmeyen oyuncuya gösterilen cevap. Bilgi sayfasında ve konuşmada tek doğru yoktur. */
function dogruCevap(a: Adim): Eylem | null {
  switch (a.tur) {
    case 'cagir': return { tur: 'sec', secenek: a.secenekler.find((s) => s.dogru)!.usta };
    case 'teklif': return { tur: 'teklif', teklif: a.teklifler.find((t) => t.huy === 'saglam' && t.belgeli)!.id, indirim: 0, odeme: 'asama' };
    case 'siparis': return { tur: 'siparis', miktar: a.dogru };
    case 'sirala': return { tur: 'sirala', sira: a.ogeler.map((o) => o.id) };
    case 'isaretle': return { tur: 'isaretle', secilenler: a.maddeler.filter((m) => m.isaretlenmeli).map((m) => m.id) };
    default: return null;
  }
}

/** Eski sürümün kaydında geçmiş yoktur: geçilen sayfalar yazılır, cevapları bilinmez. */
export function gecmisiTamamla(oyun: Oyun, d: Durum): Durum {
  if (d.gecmis && d.giris && d.ilkOyun !== undefined) return d;
  const gecmis = oyun.bolumler.flatMap((b, bolum) => b.adimlar.map((a, adim): GecmisSayfa => {
    const e = dogruCevap(a);
    return {
      bolum, adim, dugum: null, denemeSayisi: 0, sonuc: null, para: 0, gun: 0, cevapYok: true,
      mesajlar: a.tur === 'konusma' ? [{ kim: 'usta', metin: a.dugumler[a.ilk].soz }] : [],
      denenen: e?.tur === 'sirala' ? e.sira : e?.tur === 'isaretle' ? e.secilenler : [],
    };
  })).filter((g) => d.bitti || g.bolum < d.bolum || (g.bolum === d.bolum && g.adim < d.adim));
  return { ...d, giris: d.giris ?? girdigiHal(d), gecmis: d.gecmis ?? gecmis, ilkOyun: d.ilkOyun ?? null };
}

function adimaGir(oyun: Oyun, d: Durum, bolum: number, adim: number): Durum {
  const a = oyun.bolumler[bolum].adimlar[adim];
  const konusma = a.tur === 'konusma';
  return {
    ...d, bolum, adim, giris: girdigiHal(d), adimBitti: false, sonuc: null, denenen: [], denemeSayisi: 0,
    dugum: konusma ? a.ilk : null,
    mesajlar: konusma ? [{ kim: 'usta', metin: a.dugumler[a.ilk].soz }] : [],
  };
}

function bolumeGir(oyun: Oyun, d: Durum, bolum: number): Durum {
  const id = oyun.bolumler[bolum].id;
  const olayKuyrugu = oyun.olaylar.filter((o) => o.bolum === id && d.bayraklar.includes(o.bayrak)).map((o) => o.id);
  const s: Durum = { ...adimaGir(oyun, d, bolum, 0), olayKuyrugu, bolumBasi: null };
  return bolumBasiniYaz(s);
}

function bolumBasiniYaz(s: Durum): Durum {
  return { ...s, bolumBasi: JSON.stringify({ ...s, bolumBasi: null, gecmis: [], ilkOyun: null }) };
}

function bitir(d: Durum, dogru: boolean, sonuc: Sonuc): Durum {
  return { ...d, adimBitti: true, kararlar: d.kararlar + 1, dogrular: d.dogrular + (dogru ? 1 : 0), sonuc };
}

function ilerle(oyun: Oyun, d: Durum): Durum {
  const a = suankiAdim(oyun, d);
  if (a.tur !== 'bilgi' && !d.adimBitti) return d;
  let s = sayfayiSakla(d);
  if (a.tur === 'bilgi') s = uygula(oyun, s, a.etki);
  s = { ...s, terimler: (a.terimler ?? []).reduce(ekle, s.terimler) };
  if (d.adim + 1 < oyun.bolumler[d.bolum].adimlar.length) return adimaGir(oyun, s, d.bolum, d.adim + 1);
  if (d.bolum + 1 < oyun.bolumler.length) return bolumeGir(oyun, s, d.bolum + 1);
  return { ...s, bitti: true };
}

function sec(oyun: Oyun, d: Durum, id: string): Durum {
  const a = suankiAdim(oyun, d);
  if (a.tur === 'cagir') {
    const s = a.secenekler.find((x) => x.usta === id);
    if (!s || d.denenen.includes(id)) return d;
    if (!s.dogru) {
      return {
        ...uygula(oyun, d, { kalemler: [{ fiyat: 'yevmiye', miktar: 1 }], gun: 1, guven: -2 }),
        denenen: [...d.denenen, id], denemeSayisi: d.denemeSayisi + 1, sonuc: { ton: 'kotu', metin: s.cevap },
      };
    }
    return bitir(uygula(oyun, d, a.dogruEtki), d.denemeSayisi === 0, { ton: 'iyi', metin: s.cevap });
  }
  if (a.tur !== 'konusma' || !d.dugum) return d;
  const s = a.dugumler[d.dugum].secenekler.find((x) => x.id === id);
  if (!s) return d;
  const kotuler = d.denemeSayisi + (s.kalite === 'kotu' ? 1 : 0);
  const sonraki = s.sonraki ? a.dugumler[s.sonraki] : null;
  const yeni: Durum = {
    ...uygula(oyun, d, s.etki), denemeSayisi: kotuler, dugum: s.sonraki ?? d.dugum,
    mesajlar: [
      ...d.mesajlar, { kim: 'sen', metin: s.metin }, { kim: 'usta', metin: s.cevap },
      ...(sonraki ? [{ kim: 'usta' as const, metin: sonraki.soz }] : []),
    ],
  };
  if (sonraki) return yeni;
  return bitir(yeni, s.kalite === 'iyi' && kotuler === 0, { ton: kotuler ? 'kotu' : s.kalite, metin: a.ders });
}

function teklifVer(oyun: Oyun, d: Durum, e: Extract<Eylem, { tur: 'teklif' }>): Durum {
  const a = suankiAdim(oyun, d);
  if (a.tur !== 'teklif' || d.denenen.includes(e.teklif)) return d;
  const t = a.teklifler.find((x) => x.id === e.teklif);
  if (!t) return d;
  const olmaz = (metin: string, guven = -3): Durum => ({
    ...uygula(oyun, d, { guven }), denemeSayisi: d.denemeSayisi + 1, sonuc: { ton: 'kotu', metin },
  });
  if (e.odeme === 'sonda') {
    return olmaz(`${t.ad}: “Hepsi sonda olmaz abi. Benim adamların yevmiyesini her cuma veriyorum. İş ilerledikçe ver, ikimiz de rahat edelim.”`, -1);
  }
  // Güvenilen müteahhide usta biraz daha iner.
  const sinir = t.enCokIndirim + (d.guven >= YUKSEK_GUVEN ? 0.03 : 0);
  if (e.indirim > sinir + 1e-9) {
    return olmaz(`${t.ad}: “Bu paraya yapmam abi, kusura bakma. Malzemesi var, işçisi var, sigortası var. İnsaflı bir şey söyle, konuşalım.”`);
  }
  const tutar = teklifTutari(oyun, d, a, t.carpan, e.indirim);
  if (t.huy === 'kacar') {
    if (e.odeme === 'asama') {
      return olmaz(`${t.ad}: “Ben avanssız, peşinsiz iş yapmam. Parayı peşin verirsen yarın başlarım.” Yarın başlamak için acele ettiren ustaya dikkat.`, 0);
    }
    const s = harca(oyun, d, `${t.ad} – geri gelmeyen avans`, Math.round(tutar / 2));
    return {
      ...uygula(oyun, s, { gun: KACIS_GUNU, hata: 'pesin' }), denenen: [...d.denenen, t.id], denemeSayisi: d.denemeSayisi + 1,
      sonuc: { ton: 'kotu', metin: `${t.ad} iki gün çalıştı, sonra telefonu kapandı. Parayı alınca başka şantiyeye geçmiş. Yarısını kurtardın, yarısı gitti; ${KACIS_GUNU} gün kaybettin. Yeni usta bulman gerekiyor.` },
    };
  }
  let s = harca(oyun, { ...d, ustaAdlari: { ...d.ustaAdlari, [a.usta]: t.ad } }, `${a.baslik}: ${t.ad}`, tutar);
  const detay: string[] = [];
  if (!t.belgeli) {
    s = uygula(oyun, s, { kalemler: [{ fiyat: 'belgesizCeza', miktar: 1 }], hata: 'belgesiz' });
    detay.push('Denetimde ustanın mesleki yeterlilik belgesi olmadığı ortaya çıktı, idari para cezası yazıldı.');
  }
  if (t.huy === 'ozensiz') s = uygula(oyun, s, { bayrak: a.ozensizBayrak });
  if (e.odeme === 'pesin') {
    s = uygula(oyun, s, { hata: 'pesin' });
    detay.push('Usta dürüst çıktı ama paranın hepsini peşin verdin. İşin yarısında bıraksaydı elinde hiçbir kozun kalmazdı.');
  }
  s = uygula(oyun, s, { gun: t.gun, guven: e.odeme === 'asama' ? 3 : 0 });
  const iyi = t.huy === 'saglam' && t.belgeli && e.odeme === 'asama';
  const cevap = `${t.ad}, ${e.indirim ? `%${Math.round(e.indirim * 100)} indirim, ` : ''}${ODEME_SOZU[e.odeme]}`;
  return bitir(s, iyi, { ton: iyi ? 'iyi' : 'idare', metin: a.ders, detay, cevap });
}

function siparisVer(oyun: Oyun, d: Durum, miktar: number): Durum {
  const a = suankiAdim(oyun, d);
  if (a.tur !== 'siparis' || !Number.isFinite(miktar) || miktar <= 0) return d;
  const ad = oyun.fiyatlar[a.fiyat].ad;
  const fiyat = birimFiyat(oyun, d, a.fiyat);
  let s = harca(oyun, d, `${ad} (${miktar.toLocaleString('tr-TR')} ${a.birim})`, Math.round(fiyat * miktar));
  const detay: string[] = [];
  const eksik = miktar < a.alt;
  const fazla = miktar > a.ust;
  if (eksik) {
    const fark = a.dogru - miktar;
    s = harca(oyun, s, `${ad} – eksik tamamlama (${fark.toLocaleString('tr-TR')} ${a.birim})`, Math.round(fiyat * fark * EKSIK_ZAMMI));
    s = uygula(oyun, s, { gun: EKSIK_GUNU, guven: -2 });
  }
  s = uygula(oyun, s, a.ekEtki);
  if (a.donRiski && donMevsimi(d.gun)) {
    s = uygula(oyun, s, { kalemler: [{ fiyat: 'donOnlemi', miktar: 1 }], gun: DON_GUNU });
    detay.push('Don mevsimindesin: üstünü örtmek, ısıtmak ve soğuk günleri beklemek gerekti. +5 °C’nin altında beton ve yapıştırıcı neredeyse hiç sertleşmez.');
  }
  const metin = eksik ? a.eksikMetni : fazla ? a.fazlaMetni : a.tamMetni;
  return bitir(s, !eksik && !fazla, { ton: eksik ? 'kotu' : fazla ? 'idare' : 'iyi', metin, detay, cevap: `${miktar.toLocaleString('tr-TR')} ${a.birim}` });
}

function sirala(oyun: Oyun, d: Durum, sira: string[]): Durum {
  const a = suankiAdim(oyun, d);
  if (a.tur !== 'sirala' || sira.length !== a.ogeler.length) return d;
  const yerinde = a.ogeler.filter((o, i) => sira[i] === o.id).length;
  const tam = yerinde === a.ogeler.length;
  const metin = tam ? 'Sıra tamam.' : `${a.ogeler.length} işten ${yerinde ? `${yerinde} tanesi` : 'hiçbiri'} yerinde${yerinde ? '' : ' değil'}. Doğrusu yukarıda, nedenini her işin altında oku.`;
  return { ...bitir(uygula(oyun, d, a.etki), tam, { ton: tam ? 'iyi' : 'idare', metin }), denenen: sira };
}

function isaretle(oyun: Oyun, d: Durum, secilenler: string[]): Durum {
  const a = suankiAdim(oyun, d);
  if (a.tur !== 'isaretle') return d;
  const kacan = a.maddeler.filter((m) => m.isaretlenmeli && !secilenler.includes(m.id));
  const bosuna = a.maddeler.filter((m) => !m.isaretlenmeli && secilenler.includes(m.id));
  let s = uygula(oyun, d, a.etki);
  for (const m of kacan) s = uygula(oyun, s, m.kacirma);
  const tam = !kacan.length && !bosuna.length;
  const metin = tam ? 'Hepsini doğru işaretledin.'
    : [kacan.length && `${kacan.length} maddeyi kaçırdın`, bosuna.length && `${bosuna.length} maddeyi boşuna işaretledin`].filter(Boolean).join(', ') + '.';
  return { ...bitir(s, tam, { ton: tam ? 'iyi' : kacan.length ? 'kotu' : 'idare', metin }), denenen: secilenler };
}

function goster(oyun: Oyun, d: Durum): Durum {
  const e = dogruCevap(suankiAdim(oyun, d));
  if (!e) return d;
  const s = isle(oyun, d, e);
  if (!s.adimBitti || !s.sonuc) return d;
  const { cevap: _, ...sonuc } = s.sonuc;
  return { ...s, dogrular: d.dogrular, sonuc: { ...sonuc, gosterildi: true } };
}

const KALITE = { iyi: 0, idare: 1, kotu: 2 };

/** Seçilen bölümün başı. Öncekiler doğru yapılmış sayılır: kasa, takvim ve ev ona göredir, puan bu bölümden başlar. */
export function bolumdenBasla(oyun: Oyun, d: Durum, bolum: number): Durum {
  let s: Durum = { ...baslangic(oyun), fiyatDegisiklikleri: d.fiyatDegisiklikleri };
  while (s.bolum < bolum) {
    const a = suankiAdim(oyun, s);
    if (a.tur === 'bilgi' || s.adimBitti) s = isle(oyun, s, { tur: 'ilerle' });
    else if (a.tur === 'konusma') s = sec(oyun, s, [...a.dugumler[s.dugum!].secenekler].sort((x, y) => KALITE[x.kalite] - KALITE[y.kalite])[0].id);
    else s = isle(oyun, s, dogruCevap(a)!);
  }
  const basladi = d.bolum !== (d.baslananBolum ?? 0) || d.adim > 0 || d.adimBitti || d.denemeSayisi > 0 || d.bitti;
  return bolumBasiniYaz({
    ...s, dogrular: 0, kararlar: 0, baslananBolum: bolum,
    gecmis: s.gecmis.map((g) => ({ ...g, sonuc: null, cevapYok: true })),
    ilkOyun: d.ilkOyun ?? (basladi ? d : null),
  });
}

export function isle(oyun: Oyun, d: Durum, e: Eylem): Durum {
  switch (e.tur) {
    case 'bastanBasla':
      return { ...baslangic(oyun), fiyatDegisiklikleri: d.fiyatDegisiklikleri, ilkOyun: d.ilkOyun };
    case 'bolumdenBasla':
      return oyun.bolumler[e.bolum] ? bolumdenBasla(oyun, d, e.bolum) : d;
    case 'ilkOyunaDon':
      return d.ilkOyun ? { ...d.ilkOyun, fiyatDegisiklikleri: d.fiyatDegisiklikleri, ilkOyun: null } : d;
    case 'bolumBasinaDon': {
      if (!d.bolumBasi) return d;
      const bas = JSON.parse(d.bolumBasi) as Durum;
      return {
        ...bas, giris: bas.giris ?? girdigiHal(bas), gecmis: d.gecmis.filter((g) => g.bolum < bas.bolum),
        bolumBasi: d.bolumBasi, fiyatDegisiklikleri: d.fiyatDegisiklikleri, ilkOyun: d.ilkOyun,
      };
    }
    case 'fiyat': {
      if (!oyun.fiyatlar[e.id]) return d;
      if (e.deger === null) {
        const { [e.id]: _, ...kalan } = d.fiyatDegisiklikleri;
        return { ...d, fiyatDegisiklikleri: kalan };
      }
      if (!Number.isFinite(e.deger) || e.deger <= 0) return d;
      return { ...d, fiyatDegisiklikleri: { ...d.fiyatDegisiklikleri, [e.id]: e.deger } };
    }
    case 'olayKapat': {
      const olay = oyun.olaylar.find((o) => o.id === d.olayKuyrugu[0]);
      if (!olay) return d;
      const s = uygula(oyun, d, olay.etki);
      const son = sayfayiSakla(s).gecmis.at(-1)!;
      return { ...s, olayKuyrugu: d.olayKuyrugu.slice(1), giris: girdigiHal(s), gecmis: [...d.gecmis, { ...son, olay: olay.id, mesajlar: [], dugum: null }] };
    }
  }
  if (d.bitti || d.olayKuyrugu.length) return d;
  if (e.tur === 'ilerle') return ilerle(oyun, d);
  if (d.adimBitti) return d;
  switch (e.tur) {
    case 'goster': return goster(oyun, d);
    case 'sec': return sec(oyun, d, e.secenek);
    case 'teklif': return teklifVer(oyun, d, e);
    case 'siparis': return siparisVer(oyun, d, e.miktar);
    case 'sirala': return sirala(oyun, d, e.sira);
    case 'isaretle': return isaretle(oyun, d, e.secilenler);
  }
}
