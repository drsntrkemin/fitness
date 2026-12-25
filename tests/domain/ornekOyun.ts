import type { Oyun } from '../../src/domain/types';

/** Motor kurallarını gerçek içerikten bağımsız deneyen küçük oyun. */
export const ornek: Oyun = {
  baslangicPara: 100_000,
  fiyatlar: {
    beton: { ad: 'Beton', birim: 'm³', oyun: 1000, kapsam: 'Eskişehir', tarih: '2026-12' },
    yevmiye: { ad: 'Yevmiye', birim: 'gün', oyun: 3000, kapsam: 'Tahmin', tarih: '2026-12' },
    kalip: { ad: 'Kalıp işçiliği', birim: 'm²', oyun: 100, kapsam: 'Tahmin', tarih: '2026-12' },
    donOnlemi: { ad: 'Don önlemi', birim: 'döküm', oyun: 5000, kapsam: 'Tahmin', tarih: '2026-12' },
    belgesizCeza: { ad: 'Belgesiz usta cezası', birim: 'kişi', oyun: 7000, kapsam: 'Tahmin', tarih: '2026-12' },
  },
  hatalar: {
    pasPayi: { ad: 'Pas payı yok', ders: 'Takoz koy.' },
    pesin: { ad: 'Peşin ödeme', ders: 'Aşama aşama öde.' },
    belgesiz: { ad: 'Belgesiz usta', ders: 'Belge sor.' },
  },
  olaylar: [
    { id: 'paslandi', bayrak: 'takozsuz', bolum: 'b2', baslik: 'Demir paslandı', metin: '...', etki: { ek: { ad: 'Tamir', tutar: 9000 }, gun: 4 }, ders: '...' },
  ],
  bolumler: [
    {
      id: 'b1', ad: 'Bir', kisa: 'Bir', ozet: '', adimlar: [
        { tur: 'bilgi', id: 'ders', baslik: 'Ders', metin: ['m'], terimler: ['radye'], etki: { gun: 2 } },
        { tur: 'cagir', id: 'kim', baslik: 'Kim', durumMetni: '', soru: 'Kim?', ders: 'd', dogruEtki: { gun: 3 },
          secenekler: [{ usta: 'boyaci', dogru: false, cevap: 'Neyi boyayayım?' }, { usta: 'haritaci', dogru: true, cevap: 'Geldim.' }] },
        { tur: 'konusma', id: 'takoz', baslik: 'Takoz', usta: 'demirci', ilk: 'a', ders: 'd', dugumler: {
          a: { soz: 'Takoza gerek yok.', secenekler: [
            { id: 'tamam', metin: 'Peki', cevap: 'Eyvallah', kalite: 'kotu', etki: { bayrak: 'takozsuz', hata: 'pasPayi', guven: 5 } },
            { id: 'hayir', metin: 'Olmaz', cevap: 'Neden?', kalite: 'idare', sonraki: 'b' }] },
          b: { soz: 'Söyle bakalım.', secenekler: [{ id: 'anlat', metin: 'Paslanır', cevap: 'Doğru dedin.', kalite: 'iyi' }] },
        } },
        { tur: 'teklif', id: 'ihale', baslik: 'Teklif', usta: 'kalipci', durumMetni: '', kalemler: [{ fiyat: 'kalip', miktar: 100 }], ozensizBayrak: 'egri', ders: 'd',
          teklifler: [
            { id: 'has', ad: 'Hasan', carpan: 1, gun: 10, soz: '', referans: '', belgeli: true, huy: 'saglam', enCokIndirim: 0.08 },
            { id: 'kac', ad: 'Kaçar', carpan: 0.8, gun: 7, soz: '', referans: '', belgeli: true, huy: 'kacar', enCokIndirim: 0.2 },
            { id: 'ozn', ad: 'Özensiz', carpan: 0.9, gun: 8, soz: '', referans: '', belgeli: false, huy: 'ozensiz', enCokIndirim: 0.1 },
          ] },
      ],
    },
    {
      id: 'b2', ad: 'İki', kisa: 'İki', ozet: '', adimlar: [
        { tur: 'siparis', id: 'beton', baslik: 'Beton', durumMetni: '', soru: '', ipucu: '', birim: 'm³', fiyat: 'beton', dogru: 10, alt: 10, ust: 11, artis: 1, baslangic: 5,
          eksikMetni: 'Eksik kaldı.', fazlaMetni: 'Fazla geldi.', tamMetni: 'Tam.', ekEtki: { gun: 1 }, donRiski: true },
        { tur: 'sirala', id: 'sira', baslik: 'Sıra', soru: '', ders: 'd', ogeler: [
          { id: 'x', metin: 'X', neden: '' }, { id: 'y', metin: 'Y', neden: '' }, { id: 'z', metin: 'Z', neden: '' }] },
        { tur: 'isaretle', id: 'denetim', baslik: 'Denetim', durumMetni: '', soru: '', ders: 'd', maddeler: [
          { id: 'k', metin: 'Takoz yok', isaretlenmeli: true, aciklama: 'a', kacirma: { hata: 'pasPayi', bayrak: 'takozsuz' } },
          { id: 'l', metin: 'Temiz', isaretlenmeli: false, aciklama: 'b' }] },
      ],
    },
  ],
};
