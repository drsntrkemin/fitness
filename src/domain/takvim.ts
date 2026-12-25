/** Oyun 4 Ocak 2027 Pazartesi başlar: evrak işi kışın yapılır, kazı bahara kalır. */
const BASLANGIC = Date.UTC(2027, 0, 4);
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

export function tarih(gun: number): Date {
  return new Date(BASLANGIC + gun * 86_400_000);
}

export function tarihYaz(gun: number): string {
  const t = tarih(gun);
  return `${t.getUTCDate()} ${AYLAR[t.getUTCMonth()]} ${t.getUTCFullYear()}`;
}

/** Eskişehir'de gece donunun beklendiği aylar: kasım–mart. */
export function donMevsimi(gun: number): boolean {
  const ay = tarih(gun).getUTCMonth();
  return ay <= 2 || ay >= 10;
}
