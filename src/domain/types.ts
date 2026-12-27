export type Kapsam = 'Eskişehir' | 'Türkiye geneli' | 'Tahmin';

export interface Fiyat {
  ad: string;
  birim: string;
  /** Oyunda kullanılan değer (KDV dahil yaklaşık, TL). */
  oyun: number;
  dusuk?: number;
  yuksek?: number;
  kapsam: Kapsam;
  tarih: string;
  kaynak?: { ad: string; url: string };
  not?: string;
}

export interface Kalem { fiyat: string; miktar: number }

export interface Etki {
  kalemler?: Kalem[];
  /** Fiyat listesinde olmayan tek seferlik gider (TL). */
  ek?: { ad: string; tutar: number };
  gun?: number;
  guven?: number;
  /** Sonraki bölümlerde olay tetikleyen iz. */
  bayrak?: string;
  /** Karnede görünecek hata. */
  hata?: string;
}

export interface Usta { ad: string; is: string; renk: string; baret: boolean }

/** Ev yaptıranların forumlarda anlattığı bir olay, kendi sözlerimizle. */
export interface Hikaye { metin: string; kaynak: string }

interface AdimTemel { id: string; baslik: string; terimler?: string[]; dayanak?: string; hikaye?: Hikaye }

export interface BilgiAdimi extends AdimTemel {
  tur: 'bilgi'; metin: string[]; onemli?: string; etki?: Etki;
}
export interface CagirSecenek { usta: string; dogru: boolean; cevap: string }
export interface CagirAdimi extends AdimTemel {
  tur: 'cagir'; durumMetni: string; soru: string; secenekler: CagirSecenek[]; dogruEtki?: Etki; ders: string;
}
export interface Secenek {
  id: string; metin: string; cevap: string; kalite: 'iyi' | 'idare' | 'kotu'; etki?: Etki; sonraki?: string;
}
export interface Dugum { soz: string; secenekler: Secenek[] }
export interface KonusmaAdimi extends AdimTemel {
  tur: 'konusma'; usta: string; durumMetni?: string; ilk: string; dugumler: Record<string, Dugum>; ders: string;
}
export type Huy = 'saglam' | 'kacar' | 'ozensiz';
export type Odeme = 'pesin' | 'asama' | 'sonda';
export interface Teklif {
  id: string; ad: string; carpan: number; gun: number; soz: string; referans: string; belgeli: boolean; huy: Huy;
  /** Kabul edeceği en büyük indirim (0.08 = %8). */
  enCokIndirim: number;
}
export interface TeklifAdimi extends AdimTemel {
  tur: 'teklif'; usta: string; durumMetni: string; kalemler: Kalem[]; teklifler: Teklif[];
  ozensizBayrak: string; ders: string;
}
export interface SiparisAdimi extends AdimTemel {
  tur: 'siparis'; durumMetni: string; soru: string; ipucu: string; birim: string; fiyat: string;
  dogru: number; alt: number; ust: number; artis: number; baslangic: number;
  eksikMetni: string; fazlaMetni: string; tamMetni: string; ekEtki?: Etki;
  /** Soğuk aylarda don önlemi gereken iş (beton, yapıştırma). */
  donRiski?: boolean;
}
export interface SiralaAdimi extends AdimTemel {
  tur: 'sirala'; soru: string; ogeler: { id: string; metin: string; neden: string }[]; ders: string; etki?: Etki;
}
export interface IsaretMaddesi {
  id: string; metin: string; isaretlenmeli: boolean; aciklama: string;
  /** İşaretlenmesi gerekirken kaçırılırsa. */
  kacirma?: Etki;
}
export interface IsaretleAdimi extends AdimTemel {
  tur: 'isaretle'; usta?: string; durumMetni: string; soru: string; maddeler: IsaretMaddesi[]; ders: string; etki?: Etki;
}
export type Adim = BilgiAdimi | CagirAdimi | KonusmaAdimi | TeklifAdimi | SiparisAdimi | SiralaAdimi | IsaretleAdimi;

export interface Bolum { id: string; ad: string; kisa: string; ozet: string; adimlar: Adim[] }

export interface Olay {
  id: string; bayrak: string;
  /** Bu bölüm başlarken ortaya çıkar. */
  bolum: string;
  baslik: string; metin: string; etki: Etki; ders: string;
}

/** Bölüm bölüm, sayfaların kimlikleri. */
export type Duzen = readonly (readonly string[])[];

export interface Oyun {
  bolumler: Bolum[];
  olaylar: Olay[];
  fiyatlar: Record<string, Fiyat>;
  hatalar: Record<string, { ad: string; ders: string }>;
  baslangicPara: number;
  /** İçinde sayfa sırası yazmayan en eski kayıtların sırası. */
  ilkDuzen?: Duzen;
}

export interface Kayit { gun: number; bolum: string; ad: string; tutar: number }
export interface Mesaj { kim: 'usta' | 'sen'; metin: string }
export interface Sonuc {
  ton: 'iyi' | 'idare' | 'kotu'; metin: string; detay?: string[];
  /** Oyuncunun verdiği cevap, ekranda seçim olarak görünmüyorsa (sipariş miktarı, pazarlık). */
  cevap?: string;
  /** Oyuncu bilmediğini söyledi, doğrusunu oyun gösterdi. */
  gosterildi?: true;
}

/** Geçilmiş sayfa: geri dönünce o günkü cevapla gösterilir. */
export interface GecmisSayfa extends Pick<Durum, 'bolum' | 'adim' | 'dugum' | 'mesajlar' | 'denenen' | 'denemeSayisi' | 'sonuc'> {
  /** Sayfa bir olaysa olayın kimliği. */
  olay?: string;
  /** Bu sayfada harcanan para ve gün. */
  para: number;
  gun: number;
  /** Cevaplar saklanmaya başlamadan önce geçilmiş; yalnız doğrusu gösterilebilir. */
  cevapYok?: true;
}

export interface Durum {
  surum: 1;
  para: number;
  gun: number;
  guven: number;
  bolum: number;
  adim: number;
  /** Konuşmada bulunulan düğüm. */
  dugum: string | null;
  adimBitti: boolean;
  sonuc: Sonuc | null;
  mesajlar: Mesaj[];
  /** Sayfaya girerkenki para ve gün. */
  giris: { para: number; gun: number };
  gecmis: GecmisSayfa[];
  /** Bu adımda elenen seçenekler (yanlış usta, kaçan taşeron); sıralama ve denetimde verilen cevap. */
  denenen: string[];
  denemeSayisi: number;
  kayitlar: Kayit[];
  bayraklar: string[];
  hatalar: string[];
  dogrular: number;
  kararlar: number;
  terimler: string[];
  olayKuyrugu: string[];
  /** İş verilen ustaların adı: usta kimliği → ad. */
  ustaAdlari: Record<string, string>;
  fiyatDegisiklikleri: Record<string, number>;
  bolumBasi: string | null;
  /** Oyuncu bu bölümden başladıysa sırası; öncekiler doğru yapılmış sayıldı. */
  baslananBolum?: number;
  /** Başka bölümden başlarken saklanan ilk oyun. */
  ilkOyun: Durum | null;
  /** Oyunun oynandığı sürümdeki sayfa sırası; bolum ve adim sayıları buna göredir. */
  duzen?: Duzen;
  bitti: boolean;
}

export type Eylem =
  | { tur: 'sec'; secenek: string }
  | { tur: 'isaretle'; secilenler: string[] }
  | { tur: 'sirala'; sira: string[] }
  | { tur: 'siparis'; miktar: number }
  | { tur: 'teklif'; teklif: string; indirim: number; odeme: Odeme }
  | { tur: 'goster' }
  | { tur: 'ilerle' }
  | { tur: 'olayKapat' }
  | { tur: 'fiyat'; id: string; deger: number | null }
  | { tur: 'bolumBasinaDon' }
  | { tur: 'bolumdenBasla'; bolum: number }
  | { tur: 'ilkOyunaDon' }
  | { tur: 'bastanBasla' };
