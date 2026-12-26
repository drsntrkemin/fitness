import { karne } from '../../src/domain/karne';
import { kaydet, yukle, type Depo } from '../../src/domain/kayit';
import { baslangic, isle } from '../../src/domain/motor';
import { ornek } from './ornekOyun';

const depo = (ilk?: string): Depo & { v: string | null } => ({
  v: ilk ?? null, getItem() { return this.v; }, setItem(_k, x) { this.v = x; }, removeItem() { this.v = null; },
});

test('hatasız, bütçede biten oyun 100 puan alır', () => {
  const k = karne(ornek, { ...baslangic(ornek), dogrular: 8, kararlar: 8 });
  expect(k.puan).toBe(100);
  expect(k.hatalar).toEqual([]);
});

test('hatalar ve eksi kasa puanı düşürür, hatanın dersi karnede yazar', () => {
  const k = karne(ornek, { ...baslangic(ornek), dogrular: 4, kararlar: 8, hatalar: ['pasPayi'], para: -1 });
  expect(k.puan).toBe(35 + 16);
  expect(k.hatalar).toEqual([{ ad: 'Pas payı yok', ders: 'Takoz koy.' }]);
});

test('puan sıfırın altına inmez', () => {
  const d = { ...baslangic(ornek), kararlar: 8, hatalar: Object.keys(ornek.hatalar).concat(['pasPayi', 'pesin', 'belgesiz']), para: -1 };
  expect(karne(ornek, d).puan).toBe(0);
});

test('kaydedilen oyun aynen geri yüklenir', () => {
  const s = depo();
  const d = isle(ornek, baslangic(ornek), { tur: 'ilerle' });
  kaydet(d, s);
  expect(yukle(ornek, s)).toEqual(d);
});

test('güncellemeden önceki kayıt kaybolmaz: takılı kalınan yerden açılır, önceki sayfalara bakılabilir', () => {
  const { gecmis: _g, giris: _i, ...eski } = { ...baslangic(ornek), bolum: 1, adim: 2, para: 50, gun: 9 };
  const d = yukle(ornek, depo(JSON.stringify(eski)))!;
  expect(d).toMatchObject({ bolum: 1, adim: 2, para: 50, giris: { para: 50, gun: 9 } });
  expect(d.gecmis.map((g) => [g.bolum, g.adim, g.cevapYok])).toEqual([[0, 0, true], [0, 1, true], [0, 2, true], [0, 3, true], [1, 0, true], [1, 1, true]]);
  expect(d.gecmis[2].mesajlar).toHaveLength(1);
  expect(d.gecmis[5].denenen).toEqual(['x', 'y', 'z']);
  expect(isle(ornek, d, { tur: 'bolumBasinaDon' })).toMatchObject({ bolum: 0, giris: { para: 100_000, gun: 0 } });
});

test('bozuk, eski sürüm ya da içerikte olmayan adımı gösteren kayıt yok sayılır', () => {
  const d = baslangic(ornek);
  for (const v of ['{bozuk', JSON.stringify({ ...d, surum: 0 }), JSON.stringify({ ...d, bolum: 9 }), JSON.stringify({ ...d, adim: 99 }), 'null']) {
    expect(yukle(ornek, depo(v))).toBeNull();
  }
});

test('depolama kapalıysa oyun çökmeden devam eder', () => {
  const kapali: Depo = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); }, removeItem() { throw new Error('x'); } };
  expect(yukle(ornek, kapali)).toBeNull();
  expect(kaydet(baslangic(ornek), kapali)).toBe(false);
});
