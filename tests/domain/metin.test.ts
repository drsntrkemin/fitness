import { oyun } from '../../src/content';
import { baslangic } from '../../src/domain/motor';
import { doldur, para, sayiOku } from '../../src/domain/metin';
import { ornek } from './ornekOyun';

test('para Türkçe biçimde yazılır', () => {
  expect(para(1234567.4)).toBe('1.234.567 TL');
  expect(para(-500)).toBe('−500 TL');
  expect(para(11.25)).toBe('11,25 TL');
});

test('metindeki fiyat yer tutucusu güncel fiyatla dolar, oyuncu fiyatı değiştirince değişir', () => {
  const d = baslangic(ornek);
  expect(doldur(ornek, d, 'Metreküpü {beton}, on metreküpü {beton:10}.')).toBe('Metreküpü 1.000 TL, on metreküpü 10.000 TL.');
  expect(doldur(ornek, { ...d, fiyatDegisiklikleri: { beton: 1200 } }, '{beton}')).toBe('1.200 TL');
});

test('içerikteki bütün yer tutucular gerçek bir fiyata bağlı', () => {
  const kullanilan = [...JSON.stringify(oyun.bolumler).matchAll(/\{([a-zA-Z0-9]+)(?::\d+)?\}/g)].map((m) => m[1]);
  expect(kullanilan.length).toBeGreaterThan(3);
  for (const id of kullanilan) expect(oyun.fiyatlar).toHaveProperty([id]);
});

test('sayı Türkçe yazımla okunur', () => {
  expect(['40.500', '40500', '5,3', '5.3', '1.234.567,5', ' 61 '].map(sayiOku)).toEqual([40500, 40500, 5.3, 5.3, 1234567.5, 61]);
  expect(['', 'abc', '-5', '1,2,3'].map(sayiOku)).toEqual([null, null, null, null]);
});
