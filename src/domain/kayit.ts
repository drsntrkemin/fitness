import { duzen, gecmisiTamamla } from './motor';
import type { Durum, Oyun } from './types';

const ANAHTAR = 'santiye-kayit-v1';
export type Depo = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

/** Bazı ortamlarda localStorage'a erişmek bile hata verir. */
export function tarayiciDeposu(): Depo | null {
  try { return window.localStorage; } catch { return null; }
}

export function kaydet(d: Durum, depo: Depo | null = tarayiciDeposu()): boolean {
  try {
    if (!depo) return false;
    depo.setItem(ANAHTAR, JSON.stringify(d));
    return true;
  } catch { return false; }
}

/**
 * Kayıt, kalınan yeri "3. bölüm, 4. sayfa" diye tutar. Yeni sürümde araya sayfa eklenince aynı sayfa başka sıraya düşer;
 * burada sayfa kimliğinden bulunup bugünkü sırasına çevrilir.
 */
function bugunkuSiraya(oyun: Oyun, d: Durum): Durum {
  const simdi = duzen(oyun);
  const eski = d.duzen ?? oyun.ilkDuzen ?? simdi;
  const tasi = <T extends { bolum: number; adim: number }>(x: T): T => ({ ...x, adim: simdi[x.bolum].indexOf(eski[x.bolum][x.adim]) });
  return {
    ...tasi(d),
    duzen: simdi,
    bolumBasi: d.bolumBasi && JSON.stringify(bugunkuSiraya(oyun, JSON.parse(d.bolumBasi))),
    ...(d.gecmis && { gecmis: d.gecmis.map(tasi).filter((g) => g.adim >= 0) }),
    ...(d.ilkOyun && { ilkOyun: bugunkuSiraya(oyun, d.ilkOyun) }),
  };
}

/** Kayıttan gelen veri bu oyunda açılabiliyorsa onu, yoksa null verir. */
export function durumCoz(oyun: Oyun, ham: unknown): Durum | null {
  try {
    const kayit = ham as Durum | null | undefined;
    if (kayit?.surum !== 1) return null;
    const d = bugunkuSiraya(oyun, kayit);
    const adim = oyun.bolumler[d.bolum]?.adimlar[d.adim];
    if (!adim) return null;
    if (adim.tur === 'konusma' && !(d.dugum && adim.dugumler[d.dugum])) return null;
    return gecmisiTamamla(oyun, d);
  } catch { return null; }
}

export function yukle(oyun: Oyun, depo: Depo | null = tarayiciDeposu()): Durum | null {
  try { return durumCoz(oyun, JSON.parse(depo?.getItem(ANAHTAR) ?? 'null')); } catch { return null; }
}
