import { oyun } from '../../src/content';
import { baslangic } from '../../src/domain/motor';
import type { Durum } from '../../src/domain/types';
import { type Belge, buluttanOku, kayitci, type Kayit, sec, yereldenOku } from '../../yapit/kayit';

const kayit = (zaman: number, bulutGordu = true, gun = zaman): Kayit => ({ zaman, bulutGordu, durum: { ...baslangic(oyun), gun } });
const bellek = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
const an = (veri: unknown, fromCache = false) => ({ exists: veri !== undefined, data: () => veri as Record<string, unknown>, metadata: { fromCache } });
const nefes = () => new Promise((r) => setTimeout(r, 0));

describe('hangi kayıt açılır', () => {
  test('tek kayıt varsa o, hiç yoksa yok', () => {
    expect(sec(null, null)).toBeNull();
    expect(sec(kayit(1), null)?.zaman).toBe(1);
    expect(sec(null, kayit(2))?.zaman).toBe(2);
  });
  test('ikisi de varsa yenisi', () => {
    expect(sec(kayit(5), kayit(3))?.zaman).toBe(5);
    expect(sec(kayit(3), kayit(5))?.zaman).toBe(5);
  });
  test('hesaba ulaşılamadan başlatılan yeni oyun, hesaptaki eski oyunu ezmez', () => {
    expect(sec(kayit(9, false), kayit(3))?.zaman).toBe(3);
    expect(sec(kayit(9, false), null)?.zaman).toBe(9);
  });
});

describe('hesaptan okuma', () => {
  test('kesinleşmemiş cevabı beklemeden geçmez, kesin cevabı alır ve dinlemeyi bırakır', async () => {
    const birak = vi.fn();
    const belge: Belge = { set: vi.fn(), onSnapshot: (n) => { n(an(undefined, true)); setTimeout(() => n(an(kayit(4))), 5); return birak; } };
    expect((await buluttanOku(oyun, belge))?.zaman).toBe(4);
    expect(birak).toHaveBeenCalledTimes(1);
  });
  test('kayıt yoksa ya da tanınmıyorsa boş döner', async () => {
    const ver = (v: unknown): Belge => ({ set: vi.fn(), onSnapshot: (n) => { n(an(v)); return () => {}; } });
    expect(await buluttanOku(oyun, ver(undefined))).toBeNull();
    expect(await buluttanOku(oyun, ver({ zaman: 1, durum: { surum: 99 } }))).toBeNull();
    expect(await buluttanOku(oyun, ver({ durum: baslangic(oyun) }))).toBeNull();
  });
  test('hata olursa boş kayıt gibi davranmaz, hata verir', async () => {
    const belge: Belge = { set: vi.fn(), onSnapshot: (_n, h) => { h({ code: 'revoked' }); return () => {}; } };
    await expect(buluttanOku(oyun, belge)).rejects.toMatchObject({ code: 'revoked' });
  });
});

describe('kaydetme', () => {
  const ilk = baslangic(oyun);
  const sonra = (gun: number): Durum => ({ ...ilk, gun });

  test('oyun açılınca değil, ilk hamlede kaydeder; hem telefona hem hesaba', async () => {
    const depo = bellek(), set = vi.fn(async () => {});
    const { sakla: k } = kayitci({ belge: { set, onSnapshot: vi.fn() }, depo, ilk, bulutGordu: true, saat: () => 7, haber: vi.fn() });
    expect(k(ilk)).toBe(true);
    expect(set).not.toHaveBeenCalled();
    expect(k(sonra(3))).toBe(true);
    await nefes();
    expect(set).toHaveBeenCalledWith({ zaman: 7, bulutGordu: true, durum: JSON.parse(JSON.stringify(sonra(3))) });
    expect(yereldenOku(oyun, depo)?.durum.gun).toBe(3);
  });

  test('yazma sürerken gelen hamlelerin yalnız sonuncusu yazılır, aynı anda tek yazma olur', async () => {
    const bitir: (() => void)[] = [];
    const set = vi.fn((_k: Record<string, unknown>) => new Promise<void>((r) => bitir.push(r)));
    const { sakla: k } = kayitci({ belge: { set, onSnapshot: vi.fn() }, depo: null, ilk, bulutGordu: true, haber: vi.fn() });
    k(sonra(1)); k(sonra(2)); k(sonra(3));
    expect(set).toHaveBeenCalledTimes(1);
    bitir[0](); await nefes();
    expect(set).toHaveBeenCalledTimes(2);
    expect((set.mock.calls[1][0] as unknown as Kayit).durum.gun).toBe(3);
    bitir[1](); await nefes();
    expect(set).toHaveBeenCalledTimes(2);
  });

  test('hesaba yazılamazsa haber verir, yeniden dener, düzelince haberi kaldırır', async () => {
    vi.useFakeTimers();
    try {
      const haber = vi.fn(), set = vi.fn().mockRejectedValueOnce({ code: 'unavailable' }).mockResolvedValue(undefined);
      const { sakla: k } = kayitci({ belge: { set, onSnapshot: vi.fn() }, depo: bellek(), ilk, bulutGordu: true, haber });
      expect(k(sonra(1))).toBe(true);
      await vi.advanceTimersByTimeAsync(0);
      expect(haber).toHaveBeenLastCalledWith(true);
      await vi.advanceTimersByTimeAsync(2500);
      expect(set).toHaveBeenCalledTimes(2);
      expect(haber).toHaveBeenLastCalledWith(false);
    } finally { vi.useRealTimers(); }
  });

  test('izin kalıcı olarak gittiyse yeniden denemez; telefona yazmayı sürdürür', async () => {
    const depo = bellek(), set = vi.fn().mockRejectedValue({ code: 'revoked' }), haber = vi.fn();
    const { sakla: k } = kayitci({ belge: { set, onSnapshot: vi.fn() }, depo, ilk, bulutGordu: true, haber });
    k(sonra(1)); await nefes();
    expect(k(sonra(2))).toBe(true); await nefes();
    expect(set).toHaveBeenCalledTimes(1);
    expect(haber).toHaveBeenLastCalledWith(true);
    expect(yereldenOku(oyun, depo)?.durum.gun).toBe(2);
  });

  test('ne telefona ne hesaba yazılabiliyorsa bunu söyler', () => {
    expect(kayitci({ belge: null, depo: null, ilk, bulutGordu: false, haber: vi.fn() }).sakla(sonra(1))).toBe(false);
  });

  test('kaydet düğmesi açılıştaki oyunu da yazar ve hesaptan onay gelince “oldu” der', async () => {
    let bitir = () => {};
    const set = vi.fn(() => new Promise<void>((r) => { bitir = r; }));
    const { simdiKaydet } = kayitci({ belge: { set, onSnapshot: vi.fn() }, depo: null, ilk, bulutGordu: true, haber: vi.fn() });
    let oldu: boolean | null = null;
    const soz = simdiKaydet(ilk).then((v) => { oldu = v; });
    await nefes();
    expect([set.mock.calls.length, oldu]).toEqual([1, null]);
    bitir(); await soz;
    expect(oldu).toBe(true);
  });

  test('hesaba yazılamazsa cihazdaki kayda bakar; o da yoksa “olmadı” der', async () => {
    const belge = { set: vi.fn().mockRejectedValue({ code: 'revoked' }), onSnapshot: vi.fn() };
    const ortak = { ilk, bulutGordu: true, haber: vi.fn() };
    expect(await kayitci({ ...ortak, belge, depo: bellek() }).simdiKaydet(ilk)).toBe(true);
    expect(await kayitci({ ...ortak, belge, depo: null }).simdiKaydet(ilk)).toBe(false);
    expect(await kayitci({ ...ortak, belge: null, depo: null }).simdiKaydet(ilk)).toBe(false);
  });
});
