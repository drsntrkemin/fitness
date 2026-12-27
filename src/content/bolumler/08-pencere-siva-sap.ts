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
      tur: 'isaretle', id: 'denizlik', baslik: 'Bir bardak su', usta: 'pencereci', terimler: ['denizlik', 'damlalik'],
      durumMetni: 'Pencerelerin dışına mermerler kondu. Tuncay birinin üstüne bir bardak su döktü: “Gel bak abi, su nereye gidiyor?”',
      soru: 'Hangi mermerler sökülüp yeniden konsun?',
      maddeler: [
        { id: 'egim', metin: 'Dökülen su pencereye doğru geri geliyor', isaretlenmeli: true, aciklama: 'Ters eğim. Yağmur içeri yürür, duvarı ve şapı ıslatır. Mermer dışarı doğru hafif eğimli konur.', kacirma: { bayrak: 'denizlik-ters', hata: 'denizlik' } },
        { id: 'kisa', metin: 'Mermer bugünkü duvarla aynı hizada bitiyor', isaretlenmeli: true, aciklama: 'Yalıtım levhası ve sıva gelince mermer duvarın içinde kalır. Levhanın kalınlığı eklenir, birkaç santim de dışarı taşar.', kacirma: { bayrak: 'denizlik-ters', hata: 'denizlik' } },
        { id: 'oyuk', metin: 'Mermerin altında, dış kenarına yakın ince bir oyuk var', isaretlenmeli: false, aciklama: 'Adı damlalık. Su oradan damlar, duvara yürüyemez.' },
        { id: 'uc', metin: 'Mermerin iki ucu yan duvarın içine biraz giriyor', isaretlenmeli: false, aciklama: 'Doğru. Su yan taraftan duvara sızmasın diye.' },
        { id: 'damar', metin: 'Taşın rengi bir ucundan öbürüne biraz değişiyor', isaretlenmeli: false, aciklama: 'Doğal taş böyledir.' },
      ],
      ders: 'Pencerenin dışındaki bu taşa denizlik denir. Üç şeye bak: dışarı eğimli mi, altında damlalık var mı, dış yalıtım gelince de duvarın dışında kalacak mı? Denemesi bir bardak su.',
      dayanak: 'Resmî birim fiyat tarifi, dış denizlik: eğimi ve damlalığı projesine göre hazırlanır.',
      hikaye: { metin: 'Bir evde mermerlerin eğimi ters konmuş. Su doğramalara dayanmış, şapı ıslatmış, şap kurumayınca parkeci gelememiş.', kaynak: 'Ekşi Şeyler, bir ev yapım günlüğü' },
      etki: { ek: { ad: 'Pencere önü mermerleri', tutar: 15_000 }, gun: 1 },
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
      tur: 'konusma', id: 'beton-astar', baslik: 'Cam gibi beton', usta: 'sivaci', terimler: ['beton-astari'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Bu tavan cam gibi çıkmış abi, kalıp iyiymiş. Astarla uğraşmayalım, alçıyı doğrudan çekeyim.”',
          secenekler: [
            { id: 'cek', metin: 'Düzgünse daha iyi, çek gitsin.', cevap: '“Akşama bu oda biter.”', kalite: 'kotu', etki: { bayrak: 'siva-dokuluyor', hata: 'betonAstar' } },
            { id: 'astar', metin: 'Cam gibi olduğu için tutmaz ya. Önce kalıp yağını temizleyin, sonra brüt beton astarı sürün.', cevap: '“Haklısın. Geçen sene bir tavan indi, Allah’tan altında kimse yoktu. Astarı sürüyorum.”', kalite: 'iyi', etki: { ek: { ad: 'Brüt beton astarı', tutar: 6_000 }, gun: 1, guven: 1 } },
            { id: 'neden', metin: 'Düz yüzeye sıva daha iyi yapışmaz mı?', cevap: '“Camdan kayan yağmuru düşün abi. Sıva tutunacak pürüz ister.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Sürelim mi astarı? Kumlu bir şey, kuruyunca duvar zımpara gibi oluyor. Bir gün bekletir.”',
          secenekler: [
            { id: 'sur', metin: 'Sür. Tuğlayla betonun birleştiği yere de file koy, orası çatlar.', cevap: '“O da doğru. İki malzeme ayrı ayrı oynar, aralarında çizgi çıkar.”', kalite: 'iyi', etki: { ek: { ad: 'Brüt beton astarı', tutar: 6_000 }, gun: 1 } },
            { id: 'gec', metin: 'Bir gün beklemeyelim, geç.', cevap: '“Sen bilirsin abi. Altında durma da.”', kalite: 'kotu', etki: { bayrak: 'siva-dokuluyor', hata: 'betonAstar' } },
          ],
        },
      },
      ders: 'Düz kalıptan çıkan betonun yüzü pürüzsüz ve yağlıdır; sıva zamanla kabuk gibi ayrılır. Önce yağ temizlenir, sonra kumlu bir astar sürülür, kuruyunca sıva atılır. Tuğla ile betonun birleştiği çizgiye de file konur.',
      dayanak: 'Boya üreticilerinin brüt beton astarı teknik föyleri: kalıp yağı temizlenmeden sürülmez.',
      hikaye: { metin: 'Pürüzsüz betona sevinen bir ev sahibine forumda uyarı gelmiş: araya yapışmayı sağlayan astar sürülmezse sıva zamanla kabuk kabuk dökülür.', kaynak: 'agaclar.net forumu' },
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
      tur: 'konusma', id: 'isitma-borusu', baslik: 'Kılıflı boru', usta: 'tesisatci',
      durumMetni: 'Sıva bitti, yere yalıtım levhası serildi. Sırada şapın altında kalacak ısıtma borusu var.',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Elimde kılıflı boru kaldı abi, dışında plastik hortumu var. Isıtmaya onu döşeyeyim mi? Hem daha sağlam, hem ucuza gelir.”',
          secenekler: [
            { id: 'kilifli', metin: 'Sağlam olsun, kılıflıyı döşe.', cevap: '“Döşedim, taş gibi.” Taş gibi soğuk olduğu kışın anlaşılacak.', kalite: 'kotu', etki: { bayrak: 'kilifli-boru', hata: 'kilifliBoru' } },
            { id: 'ciplak', metin: 'Olmaz, kılıfın içi hava, ısı şapa geçmez. Yerden ısıtma borusu döşe, aralığı da projedeki gibi olsun.', cevap: '“Doğru. Kılıflı boru musluğa, peteğe giden boru. Karıştırmayalım.”', kalite: 'iyi', etki: { guven: 1 } },
            { id: 'neden', metin: 'Kılıf ne işe yarıyor?', cevap: '“Boru bozulursa içinden çekip değiştirirsin. Bir de sıcak su yolda soğumaz.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Dur bir dakika… Su yolda soğumazsa oda nasıl ısınacak?”',
          secenekler: [
            { id: 'iste', metin: 'İşte ondan. Isıtma borusu kılıfsız döşenip şapa gömülecek.', cevap: '“Kendi ağzımla yakalandım. Kılıflıyı arabaya geri atıyorum.”', kalite: 'iyi' },
            { id: 'fazla', metin: 'Suyu biraz fazla ısıtırız, olur.', cevap: '“Olur da… faturayı ben görmeyeyim.”', kalite: 'kotu', etki: { bayrak: 'kilifli-boru', hata: 'kilifliBoru' } },
          ],
        },
      },
      ders: 'Yerden ısıtmada boru şapa doğrudan değer, ısı oradan odaya yayılır. Kılıflı boru ısıyı içinde tutar. Boruların aralığı ve her odanın ayrı hattı projede yazar. Şap dökülmeden say, fotoğrafını çek.',
      dayanak: 'Yaygın uygulama; boru aralığını ısıtma projesi belirler.',
      hikaye: { metin: 'Evinin borusunu kendi döşeyen biri kılıflı boru kullanmış, üstüne beton ve fayans yapılmış. Kombiyi yakınca zemin ısınmamış, sonunda salona petek taktırmış.', kaynak: 'Donanım Haber forumu' },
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
