import type { Durum, Oyun } from './types';

export type EvParcasi =
  | 'cit' | 'kazik' | 'cukur' | 'grobeton' | 'temel' | 'filiz' | 'iskeleKalip' | 'kat1' | 'kat2'
  | 'duvar' | 'cati' | 'tesisat' | 'pencere' | 'cephe' | 'isik' | 'kapi' | 'bahce';

/** Parça, yanındaki adım tamamlanınca çizime girer. */
const ADIMLAR: [EvParcasi, string][] = [
  ['cit', 'santiye-kurulum'], ['kazik', 'bina-aplikasyonu'], ['cukur', 'kazi-teklif'], ['grobeton', 'temel-sirasi'],
  ['filiz', 'temel-demir'], ['temel', 'temel-beton'], ['iskeleKalip', 'kolon-etriye'], ['kat1', 'kat-beton'], ['kat2', 'ikinci-kat'],
  ['duvar', 'duvar-usta'], ['cati', 'cati-teklif'], ['tesisat', 'elektrik-kontrol'], ['pencere', 'kapama-sirasi'],
  ['cephe', 'mantolama'], ['isik', 'boyaci-cagir'], ['kapi', 'parke'], ['bahce', 'baglanti'],
];

export function evParcalari(oyun: Oyun, d: Durum): Set<EvParcasi> {
  const gecilen = new Set(oyun.bolumler.flatMap((b, i) =>
    b.adimlar.filter((_, j) => d.bitti || i < d.bolum || (i === d.bolum && (j < d.adim || (j === d.adim && d.adimBitti)))).map((a) => a.id)));
  return new Set(ADIMLAR.filter(([, adim]) => gecilen.has(adim)).map(([p]) => p));
}
