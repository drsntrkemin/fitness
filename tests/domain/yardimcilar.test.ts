import { oyun } from '../../src/content';
import { baslangic } from '../../src/domain/motor';
import { evAsamasi, evParcalari, EV_SIRASI } from '../../src/domain/evParcalari';
import { karisikSira, karistir } from '../../src/domain/karistir';
import { donMevsimi, tarihYaz } from '../../src/domain/takvim';

describe('karıştırma', () => {
  const l = ['a', 'b', 'c', 'd', 'e'];
  test('aynı tohum aynı sırayı verir, hiçbir öğe kaybolmaz', () => {
    expect(karistir(l, 'x')).toEqual(karistir(l, 'x'));
    expect([...karistir(l, 'x')].sort()).toEqual(l);
    expect(l).toEqual(['a', 'b', 'c', 'd', 'e']);
  });
  test('sıralama sorularının hiçbiri doğru sırada açılmaz', () => {
    for (const a of oyun.bolumler.flatMap((b) => b.adimlar)) {
      if (a.tur === 'sirala') expect(karisikSira(a.ogeler, a.id).map((o) => o.id), a.id).not.toEqual(a.ogeler.map((o) => o.id));
    }
  });
  test('konuşmalarda iyi cevap hep aynı yerde durmaz', () => {
    const yerler = oyun.bolumler.flatMap((b) => b.adimlar).flatMap((a) => a.tur !== 'konusma' ? [] :
      Object.entries(a.dugumler).map(([k, g]) => karistir(g.secenekler, a.id + k).findIndex((s) => s.kalite === 'iyi')));
    const ilk = yerler.filter((y) => y === 0).length / yerler.length;
    expect(ilk).toBeGreaterThan(0.25);
    expect(ilk).toBeLessThan(0.65);
  });
});

describe('takvim', () => {
  test('oyun 4 Ocak 2027’de başlar', () => expect(tarihYaz(0)).toBe('4 Ocak 2027'));
  test('don mevsimi kasım başından mart sonuna kadar', () => {
    const gun = (ay: number, g: number) => Math.round((Date.UTC(2027, ay - 1, g) - Date.UTC(2027, 0, 4)) / 86_400_000);
    expect([donMevsimi(gun(3, 31)), donMevsimi(gun(4, 1)), donMevsimi(gun(10, 31)), donMevsimi(gun(11, 1))]).toEqual([true, false, false, true]);
  });
});

describe('ev çizimi inşaatla birlikte büyür', () => {
  const ta = (id: string) => {
    for (const [b, bolum] of oyun.bolumler.entries()) {
      const a = bolum.adimlar.findIndex((x) => x.id === id);
      if (a >= 0) return evParcalari(oyun, { ...baslangic(oyun), bolum: b, adim: a });
    }
    throw new Error(id);
  };
  test('başta yalnız arsa var', () => expect(ta('baslangic').size).toBe(0));
  test('kazı işi verilmeden çukur yok, verilince var', () => {
    expect(ta('kazi-teklif').has('cukur')).toBe(false);
    expect(ta('sev').has('cukur')).toBe(true);
  });
  test('temel betonu dökülünce temel, kat betonu dökülünce zemin kat görünür', () => {
    expect(ta('temel-beton').has('temel')).toBe(false);
    expect(ta('su-katma').has('temel')).toBe(true);
    expect(ta('kat-beton').has('kat1')).toBe(false);
    expect(ta('vibrator').has('kat1')).toBe(true);
    expect(ta('vibrator').has('kat2')).toBe(false);
  });
  test('iş biter bitmez, “Devam”a basmadan çizime yansır', () => {
    const bolum = oyun.bolumler.findIndex((b) => b.id === 'kazi');
    const adim = oyun.bolumler[bolum].adimlar.findIndex((a) => a.id === 'kazi-teklif');
    expect(evParcalari(oyun, { ...baslangic(oyun), bolum, adim, adimBitti: true }).has('cukur')).toBe(true);
  });
  test('duvar çatıdan önce, pencere mantolamadan önce', () => {
    expect([...ta('cati-teklif')]).toContain('duvar');
    expect(ta('cati-teklif').has('cati')).toBe(false);
    expect(ta('mantolama').has('pencere')).toBe(true);
    expect(ta('mantolama').has('cephe')).toBe(false);
  });
  test('oyun bitince bütün parçalar yerinde', () => {
    const son = oyun.bolumler.length - 1;
    expect([...evParcalari(oyun, { ...baslangic(oyun), bolum: son, adim: 0, bitti: true })]).toEqual(
      expect.arrayContaining(['cit', 'kazik', 'cukur', 'temel', 'kat1', 'kat2', 'duvar', 'cati', 'pencere', 'cephe', 'kapi', 'bahce']));
  });
  test('sıva çatıdan ve pencereden sonra, şap sıvadan sonra', () => {
    expect(ta('siva-teklif').has('siva')).toBe(false);
    expect(ta('banyo-siva').has('siva')).toBe(true);
    expect(ta('banyo-siva').has('sap')).toBe(false);
    expect(ta('sap-kuruma').has('sap')).toBe(true);
  });
  test('her adımda ev, parça sırasının baştan bir dilimidir; aşama hiç geri gitmez', () => {
    let onceki = 0;
    for (const [bolum, b] of oyun.bolumler.entries()) for (const [adim, a] of b.adimlar.entries()) {
      const p = evParcalari(oyun, { ...baslangic(oyun), bolum, adim });
      expect([...p], a.id).toEqual(EV_SIRASI.slice(0, p.size));
      expect(evAsamasi(p), a.id).toBe(p.size);
      expect(p.size, a.id).toBeGreaterThanOrEqual(onceki);
      onceki = p.size;
    }
  });
});
