import { type Depo, durumCoz } from '../src/domain/kayit';
import type { Durum, Oyun } from '../src/domain/types';

/** Yapıtta (claude.ai sayfası) oyunun kaydı: hem bu cihazda hem oyuncunun hesabında durur. */
export interface Kayit {
  zaman: number;
  /** Bu oyun, hesaptaki kayda bakılarak mı başladı? Bakılamadan başlayan oyun hesaptakini ezmez. */
  bulutGordu: boolean;
  durum: Durum;
}

interface Anlik { exists: boolean; data(): Record<string, unknown> | undefined; metadata: { fromCache: boolean } }
export interface Belge {
  set(veri: Record<string, unknown>): Promise<void>;
  onSnapshot(gelen: (s: Anlik) => void, hata: (e: { code: string }) => void): () => void;
}

const ANAHTAR = 'santiye-yapit-v1';
const KALICI = new Set(['revoked', 'not_granted', 'capability_disabled', 'capability_removed', 'invalid_argument', 'transform_error', 'quota_exceeded']);

function kayitCoz(oyun: Oyun, ham: unknown): Kayit | null {
  const k = ham as Partial<Kayit> | null | undefined;
  const durum = durumCoz(oyun, k?.durum);
  return durum && typeof k?.zaman === 'number' ? { zaman: k.zaman, bulutGordu: k.bulutGordu === true, durum } : null;
}

export function yereldenOku(oyun: Oyun, depo: Depo | null): Kayit | null {
  try { return kayitCoz(oyun, JSON.parse(depo?.getItem(ANAHTAR) ?? 'null')); } catch { return null; }
}

/** Kesin cevabı bekler. Kayıt yoksa null; ulaşılamazsa hata (ikisi aynı şey değil). */
export function buluttanOku(oyun: Oyun, belge: Belge): Promise<Kayit | null> {
  return new Promise((tamam, olmadi) => {
    let bitti = false, birak: (() => void) | undefined;
    const bitir = (is: () => void) => { if (bitti) return; bitti = true; birak?.(); is(); };
    birak = belge.onSnapshot(
      (s) => { if (!s.metadata.fromCache) bitir(() => tamam(s.exists ? kayitCoz(oyun, JSON.parse(JSON.stringify(s.data()))) : null)); },
      (e) => bitir(() => olmadi(e)),
    );
    if (bitti) birak();
  });
}

export function sec(yerel: Kayit | null, bulut: Kayit | null): Kayit | null {
  if (!yerel || !bulut) return yerel ?? bulut;
  return yerel.bulutGordu && yerel.zaman > bulut.zaman ? yerel : bulut;
}

export interface Kayitci {
  /** Her hamlede çağrılır. Hesaba aynı anda tek yazma yapar, arada biriken hamlelerin yalnız sonuncusunu yazar. */
  sakla(d: Durum): boolean;
  /** Kaydet düğmesi: hesaptan cevap gelmesini bekler, gelmezse cihazdaki kayda bakar. */
  simdiKaydet(d: Durum): Promise<boolean>;
}

interface Secenek {
  belge: Belge | null;
  depo: Depo | null;
  ilk: Durum;
  bulutGordu: boolean;
  saat?: () => number;
  /** true: şu an yalnız bu cihazda duruyor. */
  haber: (yalnizCihazda: boolean) => void;
}

export function kayitci({ belge, depo, ilk, bulutGordu, saat = Date.now, haber }: Secenek): Kayitci {
  let hedef = belge, bekleyen: Kayit | null = null, yaziyor = false, bekleyenler: ((oldu: boolean) => void)[] = [];
  const bildir = (oldu: boolean) => { const b = bekleyenler; bekleyenler = []; for (const f of b) f(oldu); };
  const yaz = async () => {
    if (yaziyor) return;
    yaziyor = true;
    for (let ara = 2000; hedef && bekleyen;) {
      const k: Kayit = bekleyen;
      try {
        await hedef.set(JSON.parse(JSON.stringify(k)));
        if (bekleyen === k) { bekleyen = null; bildir(true); }
        ara = 2000;
        haber(false);
      } catch (e) {
        haber(true);
        bildir(false);
        if (KALICI.has((e as { code?: string })?.code ?? '')) hedef = null;
        else { await new Promise((r) => setTimeout(r, ara)); ara = Math.min(ara * 2, 60_000); }
      }
    }
    yaziyor = false;
  };
  const yazdir = (d: Durum) => {
    const k: Kayit = { zaman: saat(), bulutGordu, durum: d };
    let yerelde = false;
    try { if (depo) { depo.setItem(ANAHTAR, JSON.stringify(k)); yerelde = true; } } catch { /* yer yok ya da izin yok */ }
    if (hedef) { bekleyen = k; void yaz(); }
    return yerelde;
  };
  return {
    sakla: (d) => d === ilk || yazdir(d) || !!hedef, // açılış hamle değildir
    simdiKaydet: async (d) => {
      const hesapta = hedef && new Promise<boolean>((r) => { bekleyenler.push(r); setTimeout(() => r(false), 8000); });
      const yerelde = yazdir(d);
      return (await hesapta) || yerelde;
    },
  };
}

type Claude = { use(ad: string): Promise<unknown> };

/** Oyuncunun yalnız kendisinin görebildiği kayıt yeri. Giriş yapılmamışsa ya da bu görünümde yoksa null. */
export async function belgeBul(claude = (window as { claude?: Claude }).claude): Promise<Belge | null> {
  if (!claude?.use) return null;
  const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]) as [{ doc(yol: string): Belge } | null, { id(): Promise<string | null> } | null];
  const id = await user?.id();
  return db && id ? db.doc(`data/users/${id}/santiye`) : null;
}
