/**
 * Araya sayfa eklenmeden önceki sürümün sayfa sırası. O sürümün kayıtlarında sıra yazmaz, yalnız "bölüm 3, sayfa 4" yazar;
 * oyuncunun hangi sayfada kaldığı buradan bulunur. Değiştirilmez.
 */
export const ILK_DUZEN: readonly (readonly string[])[] = [
  ['baslangic', 'haritaci', 'imar-durumu', 'imar-okuma', 'zemin-etudu', 'denetim-firmasi', 'kararlar', 'projeler-sirasi', 'yetki-numarasi', 'ruhsat-acele', 'ruhsat-bekle'],
  ['santiye-sefi', 'ise-baslama-sirasi', 'santiye-kurulum', 'odeme-kurali', 'sozlesme', 'sigorta', 'komsu'],
  ['bina-aplikasyonu', 'kazi-teklif', 'sev', 'kazi-dibi'],
  ['temel-nedir', 'kalip-teklif', 'temel-yalitim', 'temel-sirasi', 'demir-fiyat', 'temel-demir', 'pas-payi', 'temel-topraklama', 'temel-denetim', 'beton-sinifi', 'temel-beton', 'su-katma', 'temel-kur'],
  ['karkas-nedir', 'kat-demir', 'kolon-etriye', 'doseme-elektrik', 'kat-denetim', 'kat-beton', 'vibrator', 'balkon', 'kalip-sokum', 'ikinci-kat'],
  ['tugla', 'duvar-usta', 'lento', 'duvar-kontrol', 'cati-teklif', 'cati-ortu', 'kaba-bitti'],
  ['tesisatci-cagir', 'tesisat-teklif', 'kiris-delme', 'elektrik-kontrol', 'dogalgaz', 'basinc-testi', 'fotograf'],
  ['pencere-olcu', 'kapama-sirasi', 'siva-teklif', 'banyo-siva', 'sap-dok', 'sap-kuruma'],
  ['mantolama-nedir', 'kalinlik', 'mantolama-sirasi', 'mantolama', 'dubel'],
  ['ince-sira', 'banyo-yalitim', 'fayans-teklif', 'boyaci-cagir', 'parke-nem', 'parke'],
  ['baglanti', 'son-denetim', 'sgk', 'iskan-sirasi', 'tapu', 'teslim'],
];
