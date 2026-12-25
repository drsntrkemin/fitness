import type { Bolum } from '../../domain/types';

export const pencereSivaSap: Bolum = {
  id: 'pencere-siva-sap', ad: 'Pencere, sıva ve şap', kisa: 'Sıva, şap',
  ozet: 'Ev kapanıyor, duvarlar düzleniyor. Suyla yapılan işler bunlar; kuruma zamanı ister.',
  adimlar: [
    {
      tur: 'konusma', id: 'pencere-olcu', baslik: 'Ölçüyü nereden alalım?', usta: 'pencereci', terimler: ['kasa'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Üretime bugün verirsem on günde hazır. Projede ölçüler var zaten, oradan keseyim mi?”',
          secenekler: [
            { id: 'proje', metin: 'Projede ne yazıyorsa odur, üretime ver.', cevap: '“Makineye yolladım.”', kalite: 'kotu', etki: { bayrak: 'pencere-olcu', hata: 'pencereOlcu' } },
            { id: 'yerinde', metin: 'Yok, gel her boşluğu tek tek yerinde ölç. Altını, ortasını, üstünü.', cevap: '“En doğrusu. Bak bu boşluk üstte 2 santim dar, projeden kesseydim takamazdım.”', kalite: 'iyi', etki: { gun: 1, guven: 1 } },
          ],
        },
      },
      ders: 'Tuğla duvar projedeki kadar kusursuz çıkmaz. Pencere, örülmüş ve teslim alınmış boşluğun gerçek ölçüsüne göre kesilir. Üretimden dönen pencere başka yerde işe yaramaz.',
    },
    {
      tur: 'sirala', id: 'kapama-sirasi', baslik: 'Islak işlerin sırası', terimler: ['siva'],
      soru: 'Borular test edildi. Şimdi hangi sırayla?',
      ogeler: [
        { id: 'pencere', metin: 'Pencere kasaları takılır', neden: 'Ev rüzgâra kapanır, sıva kasaya göre bitirilir.' },
        { id: 'siva', metin: 'Duvar ve tavan sıvası', neden: 'Sıva yere dökülür. Zemin bitmeden yapılır.' },
        { id: 'boru', metin: 'Zemine yalıtım levhası ve ısıtma borusu', neden: 'Boru şapın içinde kalacak.' },
        { id: 'sap', metin: 'Şap dökülür', neden: 'Boruları örter, zemini düzler.' },
        { id: 'kuruma', metin: 'Şap kurur, nemi ölçülür', neden: 'Parke ancak bundan sonra.' },
      ],
      ders: 'Sıva zeminden önce yapılır, çünkü sıvacının altı hep harçtır. Şap en son dökülür ve kuruması haftalar alır. Dış cephe işi de bu bekleme sırasında yürür.',
      etki: { kalemler: [{ fiyat: 'pencere', miktar: 35 }], gun: 10 },
    },
    {
      tur: 'teklif', id: 'siva-teklif', baslik: 'Sıva işi', usta: 'sivaci', terimler: ['ano'],
      durumMetni: 'Duvar ve tavan toplam 670 m² iç sıva. Tavanlar ve duvarlar dahil, malzeme ustadan. Pencere boşluklarının düşülüp düşülmediğini sor.',
      kalemler: [{ fiyat: 'siva', miktar: 670 }],
      teklifler: [
        { id: 'makine', ad: 'Jet Sıva', carpan: 0.8, gun: 8, soz: 'Üç günde basarım, mastara ne gerek var, gözümle düzlerim.', referans: 'Eski işinde akşam lambayı yakınca duvar dalga dalga.', belgeli: false, huy: 'ozensiz', enCokIndirim: 0.12 },
        { id: 'dursun', ad: 'Dursun Usta', carpan: 1, gun: 12, soz: 'Önce anolarımı çekerim, sonra sıvarım. Köşeye profil koyarım. Mastarı sen de dayarsın.', referans: 'Gezdiğin evde duvara ışık tuttun, dümdüz.', belgeli: true, huy: 'saglam', enCokIndirim: 0.08 },
        { id: 'rifat', ad: 'Rıfat', carpan: 0.72, gun: 10, soz: 'Alçıya zam geliyor, parayı ver hemen toplayayım.', referans: 'Aynı anda dört şantiyede birden iş almış.', belgeli: true, huy: 'kacar', enCokIndirim: 0.1 },
      ],
      ozensizBayrak: 'siva-dalgali',
      ders: 'Sıvadan önce duvara çekilen düz şeritlere ano denir, usta mastarını onların üstünde gezdirir. Sıvayı teslim alırken duvara yandan ışık tut: kusur gölgesinden belli olur.',
    },
    {
      tur: 'konusma', id: 'banyo-siva', baslik: 'Banyoda da alçı mı?', usta: 'sivaci', terimler: ['kara-siva'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Odalar bitti. Kazanda alçı kaldı, banyolara da bunu çekivereyim. Üstüne zaten fayans gelecek, görünmez.”',
          secenekler: [
            { id: 'cek', metin: 'Olur, malzeme ziyan olmasın.', cevap: '“Bir saatte bitiriyorum.”', kalite: 'kotu', etki: { bayrak: 'banyo-alci', hata: 'banyoAlci' } },
            { id: 'kara', metin: 'Banyoya alçı olmaz, nem alınca yumuşar. Çimento esaslı sıva at.', cevap: '“Biliyorsun demek. Tamam, banyolara kara sıva.”', kalite: 'iyi', etki: { gun: 1, guven: 1 } },
          ],
        },
      },
      ders: 'Kuru odalarda alçı sıva kullanılır, hızlı ve düzdür. Banyo, tuvalet gibi ıslak yerlerde çimento esaslı sıva atılır; halk arasında kara sıva denir. Fayans buna sağlam tutunur.',
    },
    {
      tur: 'bilgi', id: 'sap-dok', baslik: 'Şap günü', terimler: ['sap', 'genlesme-bandi'],
      metin: [
        'Zemine önce yalıtım levhası serildi, üstüne ısıtma boruları döşendi. Odaların kenarına genleşme bandı çekildi ki şap ısınınca duvarı itmesin.',
        'Şap dökülürken borular basınç altında tutulur. Kürek bir boruya değerse ibre anında düşer ve delik o dakika bulunur.',
        'Kapı eşikleri ve banyo giderleri de bugün belli olur. Banyo zemini odadan biraz alçakta kalır ki su dışarı taşmasın.',
      ],
      etki: { kalemler: [{ fiyat: 'sap', miktar: 200 }], gun: 3 },
    },
    {
      tur: 'konusma', id: 'sap-kuruma', baslik: 'Üç günde kuruturum', usta: 'sapci', terimler: ['sap-kurumasi'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Bütün pencereleri aç abi, yerden ısıtmayı da köküne kadar yak. Üç günde taş gibi kurur, parkeciyi çağırırsın.”',
          secenekler: [
            { id: 'yak', metin: 'Süper, vakit kazanırız.', cevap: '“Kombi son ayarda!” İkinci gün köşeler hafifçe kalktı.', kalite: 'kotu', etki: { bayrak: 'sap-catlak', hata: 'sapKuruma', gun: 3 } },
            { id: 'yavas', metin: 'Acelesi yok. İlk hafta cereyan yok, ısıtma yok. Isıtmayı haftalar sonra yavaş yavaş açarız.', cevap: '“Sabırlı adamsın. Öyle yaparsan otuz yıl çatlamaz.”', kalite: 'iyi', etki: { gun: 7, guven: 1 } },
            { id: 'sure', metin: 'Normalde ne kadar sürer?', cevap: '“Kalınlığına, havaya bakar. Ayı bulur.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Beklemeye var mısın?”',
          secenekler: [
            { id: 'var', metin: 'Varım. Bu arada dış cepheyi yaptırırım.', cevap: '“İşte bu akıl. İçerisi kururken dışarısı biter.”', kalite: 'iyi', etki: { gun: 7 } },
            { id: 'yok', metin: 'Yokum, yak kombiyi.', cevap: '“Yakıyorum.”', kalite: 'kotu', etki: { bayrak: 'sap-catlak', hata: 'sapKuruma', gun: 3 } },
          ],
        },
      },
      ders: 'Çimentolu şap yaklaşık üç hafta dinlenmeden yerden ısıtma açılmaz, açılınca da sıcaklık her gün azar azar artırılır. Hızlı kuruyan şap büzülür, çatlar ve kenardan kalkar. Süreyi şap ve ısıtma firmasının yazılı talimatı belirler.',
      dayanak: 'Üç hafta, şantiyede yaygın uygulamadır; üretici talimatına bakılır.',
    },
  ],
};
