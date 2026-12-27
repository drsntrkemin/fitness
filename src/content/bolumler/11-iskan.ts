import type { Bolum } from '../../domain/types';

export const iskan: Bolum = {
  id: 'iskan', ad: 'İskân ve teslim', kisa: 'İskân',
  ozet: 'Ev bitti gibi. Resmen ev olması için son kâğıtlar.',
  adimlar: [
    {
      tur: 'bilgi', id: 'baglanti', baslik: 'Dışarıyı bağla',
      metin: [
        'Evin pis suyu kanala, temiz suyu şebekeye bağlanacak. Bahçedeki borular donma derinliğinin altından gider, yoksa ocak ayında musluktan su akmaz.',
        'Bahçe duvarı, yürüme yolu ve evin çevresindeki eğim de şimdi yapılır. Yağmur suyu evden uzağa akmalı.',
        'Toprağa gömülen her borunun ve kablonun yerini duvardan metreyle ölçüp bir kâğıda çiz, fotoğrafını çek. Üstü kapanınca kimse hatırlamaz.',
      ],
      hikaye: { metin: 'Bir ev sahibi tek bir kabloyu bulmak için bütün bahçeyi kazdırmış. O günden beri herkese, eve giren çıkan her hattın çizimini saklamasını söylüyor.', kaynak: 'Ekşi Şeyler, müstakil ev tavsiyeleri' },
      etki: { kalemler: [{ fiyat: 'altyapi', miktar: 1 }, { fiyat: 'bahce', miktar: 1 }], gun: 7 },
    },
    {
      tur: 'konusma', id: 'rogar', baslik: '“Rögar dahil değildi”', usta: 'tesisatci', terimler: ['rogar', 'cek-valf'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Boruları bahçeye kadar çıkardım abi. Rögar fiyata dahil değildi, onu ayrı yazarım.”',
          secenekler: [
            { id: 'proje', metin: 'Fiyatı su projesine bakıp vermiştin, rögar o çizimde var.', cevap: '“…Varmış, doğru. Ben evin içini saydıydım. Tamam, yapıyorum.”', kalite: 'iyi', etki: { guven: 1 }, sonraki: 'b' },
            { id: 'ode', metin: 'İş durmasın, onu da öderim.', cevap: '“Sağ ol abi.” Projede yazan işe ikinci kez para verdin.', kalite: 'idare', etki: { ek: { ad: 'Rögar için ikinci ödeme', tutar: 12_000 } }, sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Çıkışa çek valf de koyayım mı? Yağmurda kanal dolunca pis su eve geri gelmesin diye. İstemezsen şart değil.”',
          secenekler: [
            { id: 'koy', metin: 'Koy. Kapağı da kolay açılsın, arada temizletirim.', cevap: '“İyi edersin. Koku ve böcek de azalır.”', kalite: 'iyi', etki: { ek: { ad: 'Çek valf', tutar: 4_500 } } },
            { id: 'yok', metin: 'Şart değilse kalsın.', cevap: '“Peki.” İlk sağanakta kanal doldu, zemin kattaki tuvaletten geri geldi.', kalite: 'kotu', etki: { ek: { ad: 'Kanal taşması temizliği', tutar: 24_000 }, gun: 3, hata: 'cekValf' } },
          ],
        },
      },
      ders: 'Rögar, boruların buluştuğu kapaklı çukurdur; tıkanıklık oradan açılır. Çek valf suyu tek yöne bırakır, kanal dolunca pis su eve dönmez. Evlerde her yerde zorunlu değildir. Gideri yol seviyesine yakın ya da ondan aşağıda olan evde çok işe yarar, ESKİ’ye sor.',
      hikaye: { metin: 'Bir ev sahibi, su projesini verip fiyat almış. İş ilerleyince usta rögar bağlantısının fiyatta olmadığını söylemiş. Ev sahibi hâlâ kızgın: su bahçeye mi dökülecekti?', kaynak: 'Ekşi Şeyler, bir ev yapım günlüğü' },
    },
    {
      tur: 'isaretle', id: 'son-denetim', baslik: 'Son tur', usta: 'denetci',
      durumMetni: 'Nermin Hanım projeyi açtı: “Belediye gelmeden biz bakalım. Hangisi iskânı durdurur?”',
      soru: 'İskândan önce düzelmesi gerekenleri işaretle.',
      maddeler: [
        { id: 'korkuluk', metin: 'Merdiven boşluğunda korkuluk takılmamış', isaretlenmeli: true, aciklama: 'Can güvenliği. Korkuluksuz merdivenle teslim olmaz.', kacirma: { hata: 'denetimKacti', ek: { ad: 'Dosyanın geri dönmesi', tutar: 6_000 }, gun: 5 } },
        { id: 'pencere', metin: 'Bir yatak odasında projede olan pencere kapatılmış', isaretlenmeli: true, aciklama: 'Projeye aykırı. Ya açılır ya tadilat projesi yapılır.', kacirma: { hata: 'denetimKacti', ek: { ad: 'Kapatılan pencereyi açma', tutar: 18_000 }, gun: 5 } },
        { id: 'gaz', metin: 'Gaz tesisatının dağıtım şirketi onayı eksik', isaretlenmeli: true, aciklama: 'Onaysız tesisata gaz verilmez.', kacirma: { hata: 'denetimKacti', gun: 5 } },
        { id: 'renk', metin: 'Salonun rengi, mimarın çizdiği görselden farklı', isaretlenmeli: false, aciklama: 'İç duvar rengi ruhsatı ilgilendirmez.' },
        { id: 'agac', metin: 'Bahçeye iki kiraz ağacı dikilmiş', isaretlenmeli: false, aciklama: 'Güzel olmuş. Kökü temele ve borulara ulaşmasın diye evden birkaç metre uzağa dikilir.' },
      ],
      ders: 'Yapı, ruhsat projesine uygunsa iskân alır. Denetçiyle bitiş turu, belediye gelmeden eksikleri ucuza kapatır.',
      dayanak: 'İmar Kanunu madde 30.',
      etki: { gun: 2 },
    },
    {
      tur: 'konusma', id: 'sgk', baslik: 'SGK’da hesap görme', usta: 'memur', terimler: ['ilisiksizlik', 'asgari-iscilik'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Dosyanızı inceledim. 220 metrekarelik evde olması gereken en az işçilik belli. Bildirdiğiniz günler buna yakın ama biraz eksik.”',
          secenekler: [
            { id: 'hatir', metin: 'Bir yolunu bulsak? Tanıdığım biri vardı burada…', cevap: '“Tanıdıkla değil, dosyayla ilerliyoruz.” Dosya incelemeye alındı.', kalite: 'kotu', etki: { kalemler: [{ fiyat: 'sgkPrim', miktar: 1 }], hata: 'sgk', ek: { ad: 'Gecikme zammı', tutar: 20_000 }, gun: 12 } },
            { id: 'kayit', metin: 'Aylık bildirimlerim ve faturalarım burada. Farkı hesaplayın, yatırayım.', cevap: '“Keşke herkes böyle gelse. Fark yatınca ‘borcu yoktur’ yazınızı veriyorum.”', kalite: 'iyi', etki: { kalemler: [{ fiyat: 'sgkPrim', miktar: 1 }], gun: 5 } },
          ],
        },
      },
      ders: 'SGK, evin metrekaresine ve resmî birim maliyete bakıp olması gereken en az işçiliği hesaplar. Az bildirdiysen farkın primini ister. Prim borcu olmadığını gösteren yazıya ilişiksizlik belgesi denir ve iskân için istenir. Oyunda bütün prim burada tek seferde ödendi; gerçekte her ay ödersin.',
    },
    {
      tur: 'sirala', id: 'iskan-sirasi', baslik: 'İskâna giden yol', terimler: ['iskan', 'enerji-kimlik'],
      soru: 'Son evrakları sıraya koy.',
      ogeler: [
        { id: 'rapor', metin: 'Eksikler biter, denetim firması iş bitirme raporunu verir', neden: 'Belediye önce yapının bittiğini görmek ister.' },
        { id: 'belgeler', metin: 'SGK yazısı ve enerji kimlik belgesi dosyaya girer', neden: 'Bunlar olmadan dosya eksik sayılır.' },
        { id: 'basvuru', metin: 'Belediyeye iskân başvurusu', neden: 'Belediye yerinde bakar.' },
        { id: 'belge', metin: 'İskân belgesi çıkar', neden: 'Ev artık oturulabilir bir yapı.' },
        { id: 'abonelik', metin: 'Kalıcı elektrik, su ve gaz aboneliği', neden: 'İskânsız yapıya kalıcı abonelik verilmez.' },
      ],
      ders: 'İskân, yapı kullanma izin belgesidir. Belediye başvuruyu en geç 30 günde sonuçlandırır. İskânsız ev elektrik, su ve kanal hizmetinden yararlanamaz, kredisi ve satışı da sorun olur.',
      dayanak: 'İmar Kanunu madde 30 ve 31.',
      etki: { kalemler: [{ fiyat: 'ekb', miktar: 1 }, { fiyat: 'iskanHarci', miktar: 1 }], gun: 30 },
    },
    {
      tur: 'bilgi', id: 'tapu', baslik: 'Tapuda hâlâ “arsa” yazıyor', terimler: ['cins-degisikligi'],
      metin: [
        'İskân çıktı ama tapuda taşınmazın hâlâ arsa görünüyor. Tapuda arsadan eve çevirmek için cins değişikliği yaptırırsın.',
        'Bu adım atlanırsa satarken, miras işlemlerinde ve sigortada karşına çıkar.',
      ],
      etki: { kalemler: [{ fiyat: 'cinsDegisikligi', miktar: 1 }], gun: 5 },
    },
    {
      tur: 'bilgi', id: 'teslim', baslik: 'Anahtar', terimler: ['ayip-sorumlulugu'],
      metin: [
        'Kapıyı kendi anahtarınla açtın. Hatice Teyze elinde bir tepsi börekle geldi: “Gürültünüzü çektim ama ev güzel oldu evladım.”',
        'Ustalarla iş bitse de sorumluluk bitmez. Türk Borçlar Kanunu’na göre binadaki gizli kusurlardan ustanın sorumluluğu beş yıl, ağır kusurunda yirmi yıl sürer. Sözleşmeni, faturalarını ve boru fotoğraflarını sakla.',
        'Yeni evin betonu, sıvası ve şapı ilk kışlarda su bırakmayı sürdürür: camlar terler, köşeler nemlenir. Her gün kısa kısa havalandır, dolapları dış duvara yapıştırma. Leke aynı yerde büyüyorsa bekleme, baktır.',
        'İlk kış bir deftere yaz: hangi duvar soğuk, nerede ses var, nerede leke. İlkbaharda ustaları bir kez daha çağırırsın.',
      ],
      dayanak: 'Türk Borçlar Kanunu madde 478.',
      hikaye: { metin: 'Yeni evinin duvarı nemlenen çok kişi foruma yazmış. Daha önce ev yaptıranların cevabı aynı: önce bina kuruyacak, buna iki kış ver.', kaynak: 'Donanım Haber forumu' },
      etki: { gun: 1 },
    },
  ],
};
