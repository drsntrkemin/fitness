import type { Fiyat } from '../domain/types';

const ESK = 'Eskişehir' as const;
const TR = 'Türkiye geneli' as const;
const TAH = 'Tahmin' as const;

const tahmin = (ad: string, birim: string, oyun: number, not: string): Fiyat => ({ ad, birim, oyun, kapsam: TAH, tarih: 'Aralık 2026', not });

/**
 * 25 Aralık 2026'da toplandı. Kapsam alanı dürüst olmalı: Eskişehir'e özel kaynağı olmayan kalem "Türkiye geneli",
 * güvenilir kaynağı olmayan kalem "Tahmin" yazılır.
 */
export const FIYATLAR: Record<string, Fiyat> = {
  // Demir ve beton
  demir12: {
    ad: 'İnşaat demiri Ø12–Ø32', birim: 'ton', oyun: 38_200, dusuk: 38_200, yuksek: 38_200, kapsam: ESK, tarih: '4 Aralık 2026',
    kaynak: { ad: 'insaatdemircim.com', url: 'https://www.insaatdemircim.com/urunler' },
    not: 'KDV dahil. 25 Aralık’ta Türkiye geneli listeler 36.400–39.160 TL arasındaydı. Demir fiyatı her gün değişir, almadan önce sor.',
  },
  demir8: {
    ad: 'İnşaat demiri Ø8–Ø10', birim: 'ton', oyun: 39_200, dusuk: 39_200, yuksek: 39_200, kapsam: ESK, tarih: '4 Aralık 2026',
    kaynak: { ad: 'insaatdemircim.com', url: 'https://www.insaatdemircim.com/urunler' },
    not: 'KDV dahil. İnce demir kalından biraz pahalıdır.',
  },
  betonC30: {
    ad: 'Hazır beton C30', birim: 'm³', oyun: 3_650, dusuk: 3_200, yuksek: 3_650, kapsam: ESK, tarih: '2026 başı',
    kaynak: { ad: 'Vital A.Ş. il tablosu', url: 'https://vitalbeton.com/beton-fiyatlari-2026-hazir-beton-fiyatlari/' },
    not: 'Liste aylar öncesinden, o yüzden üst sınır alındı. Aralık 2026 Türkiye listesi KDV ve pompa hariç 3.100–3.600 TL. Santralden bugünün fiyatını iste.',
  },
  betonC25: {
    ad: 'Hazır beton C25', birim: 'm³', oyun: 3_450, dusuk: 3_000, yuksek: 3_450, kapsam: ESK, tarih: '2026 başı',
    kaynak: { ad: 'Vital A.Ş. il tablosu', url: 'https://vitalbeton.com/beton-fiyatlari-2026-hazir-beton-fiyatlari/' },
    not: 'C30 ile aynı liste.',
  },
  grobeton: tahmin('Grobeton (düşük sınıf beton)', 'm³', 2_900, 'Eskişehir için ayrı fiyat bulunamadı; C25’in biraz altı kabul edildi.'),
  pompa: tahmin('Beton pompası', 'döküm', 8_000, 'Bir yıl önceki bir kaynak döküm başına 4.000–8.000 TL diyor; üst sınır alındı.'),

  // Evrak ve proje
  aplikasyon: tahmin('Aplikasyon krokisi', 'iş', 15_000, 'Kadastro müdürlüğü ya da lisanslı büro tarifesi geçerlidir.'),
  zeminEtudu: tahmin('Zemin ve temel etüdü', 'iş', 30_000, 'Kaynaklar çok farklı: küçük ev için 6.000 ile 30.000 TL arası. Sondaj sayısı belirler.'),
  projePaketi: {
    ad: 'Ruhsat projeleri', birim: 'paket', oyun: 210_000, dusuk: 80_000, yuksek: 220_000, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'dekordelisi.com', url: 'https://dekordelisi.com/mimari-proje-fiyatlari.html' },
    not: 'Mimari, statik, elektrik ve tesisat projelerini birlikte say. Statik ve tesisat ayrı istenirse toplam artabilir.',
  },
  yapiDenetim: {
    ad: 'Yapı denetim bedeli', birim: 'm²', oyun: 315, dusuk: 315, yuksek: 315, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'ozkaya-muhendislik.com', url: 'https://www.ozkaya-muhendislik.com/araclar/yapi-denetim-hizmet-bedeli-hesaplama/' },
    not: 'KDV dahil, %1,75 orana göre. 500 m²’ye kadar olan yapılarda oran %3,5’e kadar çıkabilir, o zaman bedel iki katına yaklaşır.',
  },
  belediyeHarci: tahmin('Belediye harçları ve katkı payları', 'bina', 130_000, 'Yalnız ruhsat harcı için m² başına 55–96 TL, yol ve kanal katılım paylarıyla birlikte 100 m² için 90.000–140.000 TL diyen kaynaklar var. Kesin tutarı belediye hesaplar.'),
  santiyeSefi: tahmin('Şantiye şefi', 'ay', 10_000, 'Bir şef beş işe kadar bakabildiği için küçük işte aylık ücretle anlaşılır. Teklifler çok değişir.'),
  santiyeKurulum: tahmin('Çevirme, tabela, konteyner, tuvalet', 'iş', 60_000, 'Kiralık malzemeyle küçük şantiye.'),
  santiyeElektrik: tahmin('Şantiye elektriği ve suyu', 'iş', 40_000, 'Geçici abonelik ve bütün inşaat boyunca kullanım.'),
  insaatSigortasi: tahmin('İnşaat sigortası', 'iş', 25_000, 'Yangın, hırsızlık ve komşuya verilen zarar için. Sigortacından teklif al.'),
  isGuvenligi: tahmin('İş güvenliği malzemesi', 'iş', 30_000, 'Baret, ayakkabı, ağ, korkuluk, ilk yardım dolabı.'),
  sgkPrim: tahmin('SGK primleri', 'iş', 150_000, 'Asgari işçilik hesabı metrekareye ve resmî birim maliyete göre yapılır. Kesin tutarı SGK söyler.'),

  // Kazı ve temel
  binaAplikasyonu: tahmin('Binanın yerini işaretleme', 'iş', 12_000, 'Harita mühendisinin yarım günlük arazi işi.'),
  hafriyat: {
    ad: 'Kazı ve toprağı taşıma', birim: 'm³', oyun: 250, dusuk: 135, yuksek: 500, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'agrahafriyat.com.tr', url: 'https://agrahafriyat.com.tr/hafriyat-firmalari/hafriyat-m3-fiyati-2026-2027-guncel-hafriyat-fiyatlari' },
    not: '5 km’ye kadar taşıma dahil. Döküm yeri uzarsa ve zemin sertse artar.',
  },
  dolgu: tahmin('Çakıl serme ve sıkıştırma', 'iş', 25_000, 'Temel altı için birkaç kamyon malzeme ve silindir.'),
  membran: {
    ad: 'Su yalıtım örtüsü (tek kat)', birim: 'm²', oyun: 377, dusuk: 377, yuksek: 377, kapsam: TR, tarih: 'Kasım 2026',
    kaynak: { ad: 'yapiarenasi.com (resmî poz)', url: 'https://yapiarenasi.com/cati-maliyeti' },
    not: 'Çatı için yazılmış resmî birim fiyat, malzeme ve işçilik birlikte. Temel için ayrı fiyat bulunamadı.',
  },
  topraklama: tahmin('Temel topraklaması', 'iş', 15_000, 'Galvaniz şerit ve elektrikçinin yarım günü.'),
  kalipDemirIscilik: {
    ad: 'Kalıp ve demir işçiliği', birim: 'm²', oyun: 2_200, dusuk: 2_000, yuksek: 2_400, kapsam: TR, tarih: 'Ekim 2026',
    kaynak: { ad: 'yapimaliyetleri.com', url: 'https://yapimaliyetleri.com/blog/kalip-isciligi-2026-metrekare-fiyati-ve-kalip-maliyeti-hesabi' },
    not: 'Binanın toplam inşaat alanı üzerinden. Başka kaynaklarda 850–2.200 TL arası da var, teklif almadan bilinmez.',
  },
  kalipMalzeme: tahmin('Kalıp tahtası ve iskele kirası', 'm²', 500, 'Plywood, dikme ve kelepçe kirası.'),

  // Kaba yapı
  tugla: {
    ad: 'Tuğla (13,5 cm)', birim: 'adet', oyun: 11.25, dusuk: 10, yuksek: 12.5, kapsam: TR, tarih: 'Aralık 2026',
    kaynak: { ad: 'ustahesapla.com', url: 'https://ustahesapla.com/fiyatlar/tugla-fiyatlari/' },
    not: 'Ekim 2026’da yaklaşık 7,40 TL yazan bir liste de var. Nakliye fiyatı çok oynatır.',
  },
  harc: tahmin('Duvar harcı, lento, bağlantı demiri', 'iş', 45_000, 'Çimento, kum ve hazır lento toplamı.'),
  duvarIscilik: {
    ad: 'Duvar örme işçiliği', birim: 'm²', oyun: 450, dusuk: 350, yuksek: 550, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'canakkalemimar.com', url: 'https://www.canakkalemimar.com/post/kaba-insaat-maliyeti' },
  },
  cati: {
    ad: 'Ahşap çatı ve kiremit', birim: 'm²', oyun: 3_950, dusuk: 3_400, yuksek: 4_500, kapsam: TR, tarih: 'Kasım 2026',
    kaynak: { ad: 'yapiarenasi.com', url: 'https://yapiarenasi.com/cati-maliyeti' },
    not: 'Malzeme dahil, iskele hariç.',
  },

  // Tesisat
  elektrik: tahmin('Elektrik tesisatı', 'm²', 900, 'Kaynaklar m² başına 200 ile 1.200 TL arasında çok dağınık. Sıfır müstakil ev için üst banda yakın alındı.'),
  mekanik: {
    ad: 'Su tesisatı ve yerden ısıtma', birim: 'm²', oyun: 2_700, dusuk: 2_700, yuksek: 3_500, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'maliyethesap.com', url: 'https://maliyethesap.com/blog-ankara-2026' },
    not: 'Ankara’da 200 m² villa için 540.000–700.000 TL yazan tablodan m²’ye çevrildi.',
  },
  dogalgaz: {
    ad: 'Doğalgaz tesisatı', birim: 'ev', oyun: 60_000, dusuk: 27_000, yuksek: 63_000, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'ustapazari.com', url: 'https://ustapazari.com/fiyat-hesaplama/dogalgaz-tesisat' },
    not: '150 m² ev için, kombi hariç.',
  },
  kombi: {
    ad: 'Yoğuşmalı kombi', birim: 'adet', oyun: 36_000, dusuk: 29_000, yuksek: 38_000, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'ustapazari.com', url: 'https://ustapazari.com/fiyat-hesaplama/dogalgaz-tesisat' },
  },

  // Kapama
  pencere: {
    ad: 'PVC pencere ve cam', birim: 'm²', oyun: 6_500, dusuk: 4_200, yuksek: 7_500, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'maliyethesap.com', url: 'https://maliyethesap.com/blog-ankara-2026' },
    not: 'Ankara tablosu, üç camlı.',
  },
  siva: {
    ad: 'İç sıva', birim: 'm²', oyun: 730, dusuk: 500, yuksek: 800, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'erzdizayn.com', url: 'https://www.erzdizayn.com/alci-siva-fiyat-hesaplama/' },
    not: 'Kaynaktaki 610 TL KDV hariç, oyunda KDV eklendi. Malzeme ve işçilik birlikte.',
  },
  sap: {
    ad: 'Şap', birim: 'm²', oyun: 545, dusuk: 545, yuksek: 545, kapsam: TR, tarih: 'Kasım 2026',
    kaynak: { ad: 'yapiarenasi.com (resmî poz)', url: 'https://yapiarenasi.com/insaat-iscilik-birim-fiyatlari' },
    not: 'Resmî birim fiyat, malzeme dahil. Yalnız işçilik için piyasa 65–170 TL.',
  },
  iskele: tahmin('Dış cephe iskelesi', 'iş', 35_000, 'Kurma, sökme ve üç haftalık kira.'),
  mantolama: {
    ad: 'Dış cephe yalıtımı (mantolama)', birim: 'm²', oyun: 1_400, dusuk: 850, yuksek: 1_650, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'dek-mar.com.tr', url: 'https://dek-mar.com.tr/blog/5-cm-mantolama-malzeme-fiyatlari-2026' },
    not: '5 cm levha için. Isı yalıtım projesi daha kalın isterse fiyat artar.',
  },

  // İnce işler
  banyoYalitim: tahmin('Banyo su yalıtımı', 'iş', 18_000, 'İki banyo ve bir tuvaletin sürme yalıtımı.'),
  fayans: tahmin('Fayans ve seramik', 'm²', 1_400, 'Malzeme ve işçilik birlikte. Yalnız işçilik için 400–1.300 TL arası yazan kaynaklar var, malzeme seçimi sonucu çok değiştirir.'),
  vitrifiye: tahmin('Lavabo, klozet, duş, batarya', 'ev', 150_000, 'Orta sınıf iki banyo ve bir tuvalet.'),
  boya: {
    ad: 'İç boya (astar ve iki kat)', birim: 'm²', oyun: 260, dusuk: 259, yuksek: 260, kapsam: TR, tarih: 'Kasım 2026',
    kaynak: { ad: 'yapiarenasi.com (resmî poz)', url: 'https://yapiarenasi.com/insaat-iscilik-birim-fiyatlari' },
    not: 'Resmî birim fiyat 259,30 TL, malzeme dahil. Yalnız işçilik için piyasa 80–180 TL.',
  },
  parke: {
    ad: 'Laminat parke', birim: 'm²', oyun: 750, dusuk: 750, yuksek: 750, kapsam: TR, tarih: '2 Ekim 2026',
    kaynak: { ad: 'forumcad.com', url: 'https://forumcad.com/birim-fiyat/laminat-parke/' },
    not: '550 TL malzeme ve 200 TL işçilik.',
  },
  icKapi: {
    ad: 'İç kapı', birim: 'adet', oyun: 8_500, dusuk: 7_000, yuksek: 11_000, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'erzdizayn.com', url: 'https://www.erzdizayn.com/ic-kapi-fiyat-hesaplama/' }, not: 'Montaj dahil.',
  },
  celikKapi: {
    ad: 'Çelik dış kapı', birim: 'adet', oyun: 23_000, dusuk: 12_000, yuksek: 23_200, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'erzdizayn.com', url: 'https://www.erzdizayn.com/tadilat-fiyat-hesaplama/' },
  },
  mutfak: {
    ad: 'Mutfak dolabı ve tezgâh', birim: 'metre', oyun: 13_000, dusuk: 9_750, yuksek: 18_850, kapsam: TR, tarih: '2026',
    kaynak: { ad: 'erzdizayn.com', url: 'https://www.erzdizayn.com/tadilat-fiyat-hesaplama/' },
  },
  merdiven: tahmin('Merdiven kaplaması ve korkuluk', 'iş', 110_000, 'Malzeme seçimine göre çok değişir.'),

  // Kapanış
  altyapi: tahmin('Su, kanal ve elektrik bağlantıları', 'ev', 60_000, 'Eskişehir’de su ve kanal için ESKİ’den, elektrik ve gaz için dağıtım şirketinden güncel bedel alınır.'),
  bahce: tahmin('Bahçe duvarı ve yürüme yolu', 'iş', 70_000, 'En sade hâli.'),
  iskanHarci: tahmin('İskân harcı', 'bina', 45_000, 'Belediyenin tarifesine göre değişir.'),
  ekb: tahmin('Enerji kimlik belgesi', 'belge', 8_000, 'Yetkili uzman düzenler.'),
  cinsDegisikligi: tahmin('Tapuda arsadan eve çevirme', 'işlem', 15_000, 'Tapu ve kadastro harçları.'),

  // Oyun kuralları
  yevmiye: tahmin('Boşa çağrılan ustanın yevmiyesi', 'gün', 3_000, 'Usta aylıklarından (65.000–85.000 TL) güne çevrildi.'),
  donOnlemi: tahmin('Don önlemi (örtü, ısıtma)', 'döküm', 20_000, 'Örtü, ısıtıcı ve katkı için kabaca.'),
  belgesizCeza: tahmin('Belgesiz usta çalıştırma cezası', 'kişi', 7_156, '2025 için okunan tutar; 2026 artışı eklenmedi, bugün daha yüksektir.'),

  // Karşılaştırma
  kabaInsaat: {
    ad: 'Kaba inşaat (karşılaştırma)', birim: 'm²', oyun: 15_250, dusuk: 13_500, yuksek: 17_000, kapsam: ESK, tarih: '2026',
    kaynak: { ad: 'Vital A.Ş. 81 il tablosu', url: 'https://vitalbeton.com/insaat-m2-maliyeti-2026-ve-apartman-maliyeti/' },
    not: 'Müteahhide toptan verilirse. Oyunda kullanılmaz, kendi toplamını bununla karşılaştır.',
  },
  anahtarTeslim: {
    ad: 'Anahtar teslim ev (karşılaştırma)', birim: 'm²', oyun: 28_000, dusuk: 25_000, yuksek: 31_000, kapsam: ESK, tarih: '2026',
    kaynak: { ad: 'Vital A.Ş. 81 il tablosu', url: 'https://vitalbeton.com/insaat-m2-maliyeti-2026-ve-apartman-maliyeti/' },
    not: 'Oyundaki hatasız evin toplamı bu aralığa düşer.',
  },
};
