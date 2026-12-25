import { toplamGider } from './motor';
import type { Durum, Oyun } from './types';

export interface Karne {
  puan: number; unvan: string; yorum: string; gider: number; gun: number; hatalar: { ad: string; ders: string }[];
}

export function karne(oyun: Oyun, d: Durum): Karne {
  const karar = d.kararlar ? (70 * d.dogrular) / d.kararlar : 0;
  const temizlik = Math.max(0, 20 - 4 * d.hatalar.length);
  const puan = Math.round(karar + temizlik + (d.para >= 0 ? 10 : 0));
  const [unvan, yorum] =
    puan >= 85 ? ['Sözü dinlenen müteahhit', 'Ustalar seninle bir daha çalışmak ister. Sırayı ve denetimi oturtmuşsun.']
    : puan >= 65 ? ['Şantiyeyi çeviren müteahhit', 'Ev sağlam bitti. Aşağıdaki hatalar bir sonraki işte para ve gün kazandırır.']
    : puan >= 40 ? ['Çırak müteahhit', 'Ev bitti ama pahalıya bitti. Hata yaptığın bölümleri bir daha oyna.']
    : ['Acemi müteahhit', 'Bu evi gerçekte yapsaydın başın çok ağrırdı. İyi ki önce burada denedin; baştan başlamaya değer.'];
  return { puan, unvan, yorum, gider: toplamGider(d), gun: d.gun, hatalar: d.hatalar.map((h) => oyun.hatalar[h]).filter(Boolean) };
}
