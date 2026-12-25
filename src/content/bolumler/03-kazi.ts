import type { Bolum } from '../../domain/types';

export const kazi: Bolum = {
  id: 'kazi', ad: 'Kazı', kisa: 'Kazı',
  ozet: 'Kepçe bir günde çok iş yapar. Yanlış yerde çalışırsa çok yanlış yapar.',
  adimlar: [
    {
      tur: 'cagir', id: 'bina-aplikasyonu', baslik: 'Kepçe kapıda, nereye kazacak?', terimler: ['bina-aplikasyonu', 'nivo'],
      durumMetni: 'Kâğıtta evin yeri belli. Ama arsada tek bir çizgi yok.',
      soru: 'Kepçe çalışmadan önce kimi çağırırsın?',
      secenekler: [
        { usta: 'kepceci', dogru: false, cevap: '“Ben geldim zaten abi. Kazarım kazmasına da, evin köşesi nerede? Göz kararı mı?”' },
        { usta: 'mimar', dogru: false, cevap: '“Ben çizimi yaptım. Onu santimiyle araziye geçirmek haritacının işi.”' },
        { usta: 'haritaci', dogru: true, cevap: '“Binanın köşelerini ve kazı derinliğini işaretledim. Kazıkların yerini değiştirmesinler, yanlarına yedek nokta da bıraktım.”' },
        { usta: 'demirci', dogru: false, cevap: '“Çukur yok ki demir bağlayayım. Beni erken çağırdın abi, yol param da var.”' },
      ],
      dogruEtki: { kalemler: [{ fiyat: 'binaAplikasyonu', miktar: 1 }], gun: 2 },
      ders: 'Harita mühendisi projedeki binayı santim santim araziye geçirir. Ev bir metre kayarsa komşu mesafesi bozulur ve iskân tehlikeye girer. Tutanağını denetim firması da imzalar.',
    },
    {
      tur: 'teklif', id: 'kazi-teklif', baslik: 'Kazı işi', usta: 'kepceci', terimler: ['kabarma'],
      durumMetni: '190 m³ toprak kazılacak ve taşınacak. Kazılan toprak kabarır: yerinden çıkınca hacmi yaklaşık dörtte bir artar, yani kamyona 240 m³ kadar yüklenir. Teklifin kazılan mı, taşınan mı üzerinden olduğunu sor.',
      kalemler: [{ fiyat: 'hafriyat', miktar: 190 }],
      teklifler: [
        { id: 'recep', ad: 'Recep', carpan: 1, gun: 4, soz: 'Döküm yeri dahil, seviyeyi nivoyla tutarım.', referans: 'Son iki işini gördün, ikisinin de kenarı düzgün. Belgeleri tam.', belgeli: true, huy: 'saglam', enCokIndirim: 0.08 },
        { id: 'hizli', ad: 'Hızlı Kazı', carpan: 0.78, gun: 3, soz: 'İki günde açarım. Nivo falan gerekmez, gözüm terazidir.', referans: 'Bir müşterisi “biraz fazla kazmıştı” dedi.', belgeli: true, huy: 'ozensiz', enCokIndirim: 0.1 },
        { id: 'abi', ad: 'Nakliyeci Cengiz', carpan: 0.7, gun: 3, soz: 'Parayı peşin ver, yarın üç kamyonla gelirim.', referans: 'Referans vermek istemedi, “sen bana güven” dedi.', belgeli: false, huy: 'kacar', enCokIndirim: 0.15 },
      ],
      ozensizBayrak: 'fazla-kazi',
      ders: 'Kazıda en önemli şey derinliğin tutması. Fazla kazılan yer toprakla doldurulmaz, betonla doldurulur. O yüzden ölçü aletiyle çalışan usta ucuza gelir.',
    },
    {
      tur: 'konusma', id: 'sev', baslik: 'Kenarları dik kesmek', usta: 'kepceci', terimler: ['sev'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi kenarları dik keseyim. Eğimli kesersek daha çok toprak çıkar, daha çok kamyon, sana yazık.”',
          secenekler: [
            { id: 'dik', metin: 'Dik kes, kamyon parası cebimde kalsın.', cevap: '“Tamamdır.” Kenar duvar gibi indi.', kalite: 'kotu', etki: { bayrak: 'dik-kazi', hata: 'sev' } },
            { id: 'egim', metin: 'Aşağıda adam çalışacak. Zemin raporunda ne eğim yazıyorsa o.', cevap: '“Raporu şef verdi, bakayım… Tamam, basamaklı eğim veriyorum. Bir kamyon fazla çıkar, o kadar.”', kalite: 'iyi', etki: { gun: 1, guven: 1 } },
            { id: 'yagmur', metin: 'Yağmur yağarsa ne olur?', cevap: '“Valla… yağmazsa bir şey olmaz.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Yağarsa kenar akar abi, doğruya doğru. Eğim vereyim mi?”',
          secenekler: [
            { id: 'ver', metin: 'Ver. Kenara toprak da yığma, yükü çukura biner.', cevap: '“Tamam, toprağı da uzağa alıyorum.”', kalite: 'iyi', etki: { gun: 1 } },
            { id: 'verme', metin: 'Hava güzel, dik kalsın.', cevap: '“Sen bilirsin.”', kalite: 'kotu', etki: { bayrak: 'dik-kazi', hata: 'sev' } },
          ],
        },
      },
      ders: 'Kazı kenarına verilen eğime şev denir. Yer yoksa kenar iksayla, yani geçici destekle tutulur. Kaç derece olacağını zemin raporu ve mühendis söyler.',
    },
    {
      tur: 'isaretle', id: 'kazi-dibi', baslik: 'Çukurun dibine in', usta: 'zeminci', terimler: ['don-derinligi'],
      durumMetni: 'Kazı bitti. Kerem Bey raporuyla geldi: “Temel gelmeden birlikte bakalım.”',
      soru: 'Hangileri sorun, düzelttirmek gerekir?',
      maddeler: [
        { id: 'kok', metin: 'Bir köşede yumuşak, köklü bahçe toprağı kalmış', isaretlenmeli: true, aciklama: 'Bitkisel toprak yük taşımaz, çürüdükçe çöker. Tamamen alınır.', kacirma: { bayrak: 'gevsek-zemin', hata: 'gevsekZemin' } },
        { id: 'su', metin: 'Dipte dünkü yağmurun suyu duruyor', isaretlenmeli: true, aciklama: 'Su zemini yumuşatır. Boşaltılır, çamur sıyrılır.', kacirma: { bayrak: 'gevsek-zemin', hata: 'gevsekZemin' } },
        { id: 'dolgu', metin: 'Fazla kazılan yer, çıkan toprakla geri doldurulmuş', isaretlenmeli: true, aciklama: 'Gevşek dolgunun üstüne temel oturmaz.', kacirma: { bayrak: 'gevsek-zemin', hata: 'gevsekZemin' } },
        { id: 'pay', metin: 'Çukur, temelden her yanda 1 metre geniş', isaretlenmeli: false, aciklama: 'Kalıpçının çalışması için bu boşluk gerekir.' },
        { id: 'derin', metin: 'Dip, rapordaki sağlam tabakaya kadar inmiş', isaretlenmeli: false, aciklama: 'Olması gereken bu.' },
      ],
      ders: 'Zemin raporu kâğıtta kalmaz, çukurun dibi raporla karşılaştırılır. Temelin altı ayrıca kışın donan derinliğin altında kalmalı. Donan toprak şişer ve temeli kaldırır; Eskişehir’in soğuğunda bu ciddi iştir.',
      etki: { kalemler: [{ fiyat: 'dolgu', miktar: 1 }], gun: 2 },
    },
  ],
};
