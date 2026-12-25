import { birimFiyat } from './motor';
import type { Durum, Oyun } from './types';

export function sayi(n: number, enCokOndalik = 0): string {
  return Math.abs(n).toLocaleString('tr-TR', { maximumFractionDigits: enCokOndalik });
}

/** 100 TL altındaki birim fiyatlarda kuruş gösterilir. */
export function para(n: number): string {
  return `${n < 0 ? '−' : ''}${sayi(n, Math.abs(n) < 100 ? 2 : 0)} TL`;
}

/** Konuşmalardaki {demir12} ya da {membran:280} yerine güncel fiyatı yazar. */
export function doldur(oyun: Oyun, d: Durum, metin: string): string {
  return metin.replace(/\{([a-zA-Z0-9]+)(?::(\d+))?\}/g, (_, id: string, miktar?: string) =>
    para(birimFiyat(oyun, d, id) * Number(miktar ?? 1)));
}

/** "40.500", "5,3" ve "5.3" yazımlarını okur; anlaşılmayan ya da eksi değerde null döner. */
export function sayiOku(metin: string): number | null {
  const m = metin.trim();
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(m)) return Number(m.replaceAll('.', '').replace(',', '.'));
  return /^\d+([.,]\d+)?$/.test(m) ? Number(m.replace(',', '.')) : null;
}
