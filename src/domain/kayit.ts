import { gecmisiTamamla } from './motor';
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

/** Kayıttan gelen veri bu oyunda açılabiliyorsa onu, yoksa null verir. */
export function durumCoz(oyun: Oyun, ham: unknown): Durum | null {
  try {
    const d = ham as Durum | null | undefined;
    if (d?.surum !== 1) return null;
    const adim = oyun.bolumler[d.bolum]?.adimlar[d.adim];
    if (!adim) return null;
    if (adim.tur === 'konusma' && !(d.dugum && adim.dugumler[d.dugum])) return null;
    return gecmisiTamamla(oyun, d);
  } catch { return null; }
}

export function yukle(oyun: Oyun, depo: Depo | null = tarayiciDeposu()): Durum | null {
  try { return durumCoz(oyun, JSON.parse(depo?.getItem(ANAHTAR) ?? 'null')); } catch { return null; }
}
