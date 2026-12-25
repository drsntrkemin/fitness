import { baslangic, birimFiyat, isle, teklifTutari, toplamGider } from '../../src/domain/motor';
import type { Durum, Eylem, TeklifAdimi } from '../../src/domain/types';
import { ornek } from './ornekOyun';

const oyna = (d: Durum, ...eylemler: Eylem[]) => eylemler.reduce((s, e) => isle(ornek, s, e), d);
const bas = () => baslangic(ornek);
const ilerle: Eylem = { tur: 'ilerle' };
const adimda = (bolum: number, adim: number, ek: Partial<Durum> = {}): Durum => {
  const d = { ...bas(), bolum, adim, ...ek };
  const a = ornek.bolumler[bolum].adimlar[adim];
  return a.tur === 'konusma' ? { ...d, dugum: a.ilk, mesajlar: [{ kim: 'usta', metin: a.dugumler[a.ilk].soz }] } : d;
};

test('bilgi adımında ilerleyince süresi işler, terimi deftere girer', () => {
  const d = oyna(bas(), ilerle);
  expect(d.adim).toBe(1);
  expect(d.gun).toBe(2);
  expect(d.terimler).toEqual(['radye']);
});

test('yanlış usta çağırınca yevmiye yanar, seçenek elenir, adım bitmez', () => {
  const d = oyna(adimda(0, 1), { tur: 'sec', secenek: 'boyaci' });
  expect(d.para).toBe(97_000);
  expect(d.gun).toBe(1);
  expect(d.denenen).toEqual(['boyaci']);
  expect(d.adimBitti).toBe(false);
  expect(d.sonuc?.metin).toBe('Neyi boyayayım?');
});

test('doğru usta ilk denemede doğru karar sayılır', () => {
  const d = oyna(adimda(0, 1), { tur: 'sec', secenek: 'haritaci' });
  expect(d).toMatchObject({ adimBitti: true, dogrular: 1, kararlar: 1, gun: 3 });
});

test('ikinci denemede bulunan doğru usta, doğru karar sayılmaz', () => {
  const d = oyna(adimda(0, 1), { tur: 'sec', secenek: 'boyaci' }, { tur: 'sec', secenek: 'haritaci' });
  expect(d).toMatchObject({ adimBitti: true, dogrular: 0, kararlar: 1 });
});

test('adım bitmeden ilerlenemez', () => {
  const d = adimda(0, 1);
  expect(oyna(d, ilerle)).toBe(d);
});

test('konuşmada seçenek sonraki söze götürür ve mesajlar birikir', () => {
  const d = oyna(adimda(0, 2), { tur: 'sec', secenek: 'hayir' });
  expect(d.dugum).toBe('b');
  expect(d.mesajlar.map((m) => m.metin)).toEqual(['Takoza gerek yok.', 'Olmaz', 'Neden?', 'Söyle bakalım.']);
  expect(oyna(d, { tur: 'sec', secenek: 'anlat' }).adimBitti).toBe(true);
});

test('kötü seçim iz ve hata bırakır; izin olayı ilgili bölüm başında çıkar ve parayı düşürür', () => {
  let d = oyna(adimda(0, 2), { tur: 'sec', secenek: 'tamam' }, ilerle);
  expect(d.bayraklar).toEqual(['takozsuz']);
  expect(d.hatalar).toEqual(['pasPayi']);
  d = oyna(d, { tur: 'teklif', teklif: 'has', indirim: 0, odeme: 'asama' }, ilerle);
  expect(d.bolum).toBe(1);
  expect(d.olayKuyrugu).toEqual(['paslandi']);
  const once = d.para;
  d = oyna(d, { tur: 'olayKapat' });
  expect(d.para).toBe(once - 9000);
  expect(d.olayKuyrugu).toEqual([]);
});

test('olay beklerken adıma devam edilemez', () => {
  const d = adimda(1, 0, { olayKuyrugu: ['paslandi'] });
  expect(oyna(d, { tur: 'siparis', miktar: 10 })).toBe(d);
});

describe('teklif ve pazarlık', () => {
  const d0 = () => adimda(0, 3);
  test('sınır içindeki indirimi sağlam usta kabul eder', () => {
    const d = oyna(d0(), { tur: 'teklif', teklif: 'has', indirim: 0.05, odeme: 'asama' });
    expect(d.adimBitti).toBe(true);
    expect(d.para).toBe(100_000 - 9500);
    expect(d.gun).toBe(10);
    expect(d.dogrular).toBe(1);
  });
  test('fazla indirim isteyince "yapmam" der, iş verilmez, güven düşer', () => {
    const d = oyna(d0(), { tur: 'teklif', teklif: 'has', indirim: 0.2, odeme: 'asama' });
    expect(d.adimBitti).toBe(false);
    expect(d.para).toBe(100_000);
    expect(d.guven).toBeLessThan(bas().guven);
    expect(d.sonuc?.ton).toBe('kotu');
  });
  test('parayı iş sonunda vermeyi kimse kabul etmez', () => {
    expect(oyna(d0(), { tur: 'teklif', teklif: 'has', indirim: 0, odeme: 'sonda' }).adimBitti).toBe(false);
  });
  test('kaçan ustaya peşin verilirse paranın yarısı ve 15 gün gider, usta elenir', () => {
    const d = oyna(d0(), { tur: 'teklif', teklif: 'kac', indirim: 0, odeme: 'pesin' });
    expect(d.para).toBe(100_000 - 4000);
    expect(d.gun).toBe(15);
    expect(d.denenen).toEqual(['kac']);
    expect(d.adimBitti).toBe(false);
    expect(d.hatalar).toContain('pesin');
  });
  test('kaçan usta aşama aşama ödemeyi kabul etmez', () => {
    const d = oyna(d0(), { tur: 'teklif', teklif: 'kac', indirim: 0, odeme: 'asama' });
    expect(d.adimBitti).toBe(false);
    expect(d.para).toBe(100_000);
  });
  test('özensiz ve belgesiz usta işi yapar ama iz, hata ve ceza bırakır', () => {
    const d = oyna(d0(), { tur: 'teklif', teklif: 'ozn', indirim: 0, odeme: 'asama' });
    expect(d.adimBitti).toBe(true);
    expect(d.bayraklar).toContain('egri');
    expect(d.hatalar).toContain('belgesiz');
    expect(d.para).toBe(100_000 - 9000 - 7000);
  });
  test('sağlam ustaya hepsini peşin vermek de hata yazılır', () => {
    const d = oyna(d0(), { tur: 'teklif', teklif: 'has', indirim: 0, odeme: 'pesin' });
    expect(d).toMatchObject({ adimBitti: true, dogrular: 0 });
    expect(d.hatalar).toContain('pesin');
  });
});

describe('sipariş', () => {
  const yaz = { gun: 150 };
  test('doğru miktar', () => {
    const d = oyna(adimda(1, 0, yaz), { tur: 'siparis', miktar: 10 });
    expect(d.para).toBe(90_000);
    expect(d.dogrular).toBe(1);
    expect(d.gun).toBe(151);
  });
  test('eksik sipariş tamamlanır, %15 pahalıya gelir ve gün kaybettirir', () => {
    const d = oyna(adimda(1, 0, yaz), { tur: 'siparis', miktar: 8 });
    expect(d.para).toBe(100_000 - 8000 - 2300);
    expect(d.gun).toBe(153);
    expect(d.dogrular).toBe(0);
  });
  test('fazla siparişin parası yanar', () => {
    expect(oyna(adimda(1, 0, yaz), { tur: 'siparis', miktar: 15 }).para).toBe(85_000);
  });
  test('don riski olan iş kışa denk gelirse önlem parası ve süre eklenir', () => {
    const d = oyna(adimda(1, 0, { gun: 10 }), { tur: 'siparis', miktar: 10 });
    expect(d.para).toBe(85_000);
    expect(d.gun).toBe(10 + 1 + 7);
    expect(d.sonuc?.detay?.join(' ')).toMatch(/don/i);
  });
});

test('yanlış sıralama kaçının yerinde olduğunu söyler, doğru sıralama bitirir', () => {
  let d = oyna(adimda(1, 1), { tur: 'sirala', sira: ['x', 'z', 'y'] });
  expect(d.adimBitti).toBe(false);
  expect(d.sonuc?.metin).toContain('1');
  d = oyna(d, { tur: 'sirala', sira: ['x', 'y', 'z'] });
  expect(d).toMatchObject({ adimBitti: true, dogrular: 0, kararlar: 1 });
});

test('denetimde kaçırılan madde iz ve hata bırakır, hepsi bulunursa doğru sayılır', () => {
  const kacan = oyna(adimda(1, 2), { tur: 'isaretle', secilenler: ['l'] });
  expect(kacan.bayraklar).toEqual(['takozsuz']);
  expect(kacan.dogrular).toBe(0);
  const tam = oyna(adimda(1, 2), { tur: 'isaretle', secilenler: ['k'] });
  expect(tam.hatalar).toEqual([]);
  expect(tam.dogrular).toBe(1);
});

test('son adımdan ilerleyince oyun biter', () => {
  const d = oyna(adimda(1, 2), { tur: 'isaretle', secilenler: ['k'] }, ilerle);
  expect(d.bitti).toBe(true);
});

test('oyuncunun değiştirdiği fiyat sonraki alımlarda kullanılır, silinince listeye döner', () => {
  let d = oyna(adimda(1, 0, { gun: 150 }), { tur: 'fiyat', id: 'beton', deger: 2000 });
  expect(birimFiyat(ornek, d, 'beton')).toBe(2000);
  expect(oyna(d, { tur: 'siparis', miktar: 10 }).para).toBe(80_000);
  d = oyna(d, { tur: 'fiyat', id: 'beton', deger: null });
  expect(birimFiyat(ornek, d, 'beton')).toBe(1000);
});

test('geçersiz fiyat (0, eksi, sayı değil) yok sayılır', () => {
  const d = bas();
  for (const deger of [0, -5, Number.NaN]) expect(oyna(d, { tur: 'fiyat', id: 'beton', deger })).toBe(d);
});

test('bölüm başına dönünce para, gün ve hatalar o ana döner', () => {
  let d = oyna(bas(), ilerle, { tur: 'sec', secenek: 'boyaci' });
  d = oyna(d, { tur: 'bolumBasinaDon' });
  expect(d).toMatchObject({ bolum: 0, adim: 0, para: 100_000, gun: 0, kayitlar: [] });
  expect(oyna(d, { tur: 'bolumBasinaDon' }).para).toBe(100_000);
});

test('toplam gider, kasadan çıkanla aynıdır', () => {
  const d = oyna(adimda(0, 3), { tur: 'teklif', teklif: 'has', indirim: 0, odeme: 'asama' });
  expect(toplamGider(d)).toBe(ornek.baslangicPara - d.para);
});

test('iş verilen ustanın adı sonraki konuşmalarda da kullanılır', () => {
  const d = oyna(adimda(0, 3), { tur: 'teklif', teklif: 'ozn', indirim: 0, odeme: 'asama' });
  expect(d.ustaAdlari).toEqual({ kalipci: 'Özensiz' });
});

test('adı kötüye çıkan müteahhide ustalar %5 pahalı teklif verir', () => {
  const a = ornek.bolumler[0].adimlar[3] as TeklifAdimi;
  expect(teklifTutari(ornek, bas(), a, 1)).toBe(10_000);
  expect(teklifTutari(ornek, { ...bas(), guven: 30 }, a, 1)).toBe(10_500);
});
