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
