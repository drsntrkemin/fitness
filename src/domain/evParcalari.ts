import type { Durum, Oyun } from './types';

export type EvParcasi =
  | 'cit' | 'kazik' | 'cukur' | 'grobeton' | 'temel' | 'filiz' | 'iskeleKalip' | 'kat1' | 'kat2'
  | 'duvar' | 'cati' | 'tesisat' | 'pencere' | 'siva' | 'sap' | 'cephe' | 'isik' | 'kapi' | 'bahce';

/** Parça, yanındaki adım tamamlanınca çizime girer. */
const ADIMLAR: [EvParcasi, string][] = [
  ['cit', 'santiye-kurulum'], ['kazik', 'bina-aplikasyonu'], ['cukur', 'kazi-teklif'], ['grobeton', 'temel-sirasi'],
  ['filiz', 'temel-demir'], ['temel', 'temel-beton'], ['iskeleKalip', 'kolon-etriye'], ['kat1', 'kat-beton'], ['kat2', 'ikinci-kat'],
  ['duvar', 'duvar-usta'], ['cati', 'cati-teklif'], ['tesisat', 'elektrik-kontrol'], ['pencere', 'kapama-sirasi'],
  ['siva', 'siva-teklif'], ['sap', 'sap-dok'],
  ['cephe', 'mantolama'], ['isik', 'boyaci-cagir'], ['kapi', 'parke'], ['bahce', 'baglanti'],
];

/** Parçaların oyunda geliş sırası. */
export const EV_SIRASI: readonly EvParcasi[] = ADIMLAR.map(([p]) => p);

/** Kaç parça tamam: 0 boş arsa, EV_SIRASI.length bitmiş ev. */
export function evAsamasi(parcalar: Set<EvParcasi>): number {
  return EV_SIRASI.filter((p) => parcalar.has(p)).length;
}

export function evParcalari(oyun: Oyun, d: Durum): Set<EvParcasi> {
  const gecilen = new Set(oyun.bolumler.flatMap((b, i) =>
    b.adimlar.filter((_, j) => d.bitti || i < d.bolum || (i === d.bolum && (j < d.adim || (j === d.adim && d.adimBitti)))).map((a) => a.id)));
  return new Set(ADIMLAR.filter(([, adim]) => gecilen.has(adim)).map(([p]) => p));
}
