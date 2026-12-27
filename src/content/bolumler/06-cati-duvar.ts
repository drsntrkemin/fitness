import type { Bolum } from '../../domain/types';

export const catiDuvar: Bolum = {
  id: 'cati-duvar', ad: 'Çatı ve duvar', kisa: 'Çatı, duvar',
  ozet: 'Ev, eve benzemeye başlıyor. Kaba inşaatın son bölümü.',
  adimlar: [
    {
      tur: 'siparis', id: 'tugla', baslik: 'Tuğla siparişi',
      durumMetni: 'İç ve dış duvarların toplamı 330 m². Bir metrekareye 25 tuğla gidiyor.',
      soru: 'Kaç tuğla istersin?',
      ipucu: '330 × 25 = 8.250. Kırılan ve kesilenler için yüzde 5 ekle.',
      birim: 'adet', fiyat: 'tugla', dogru: 8_700, alt: 8_600, ust: 9_100, artis: 100, baslangic: 6_500,
      tamMetni: 'Paletler katlara dağıtıldı. Hepsi bir yere yığılmadı ki döşemenin bir noktası zorlanmasın.',
      eksikMetni: 'Üst kat bölmesinde tuğla bitti. İkinci kamyonun nakliyesi cebinden çıktı, duvarcı iki gün okey oynadı.',
      fazlaMetni: 'Bir iki palet tuğla arttı. Komşular bahçe duvarı için uğramaya başladı.',
      ekEtki: { kalemler: [{ fiyat: 'harc', miktar: 1 }], gun: 2 },
    },
    {
      tur: 'cagir', id: 'duvar-usta', baslik: 'İskelet hazır, sıradaki kim?', terimler: ['bolme-duvar'],
      durumMetni: 'Kolonlar, kirişler ve döşemeler tamam. Ev şu an duvarsız bir otopark gibi.',
      soru: 'Kimi çağırırsın?',
      secenekler: [
        { usta: 'sivaci', dogru: false, cevap: '“Nereye sıva atayım abi, havaya mı? Önce duvar örülsün.”' },
        { usta: 'tesisatci', dogru: false, cevap: '“Boruyu duvarın içine saklarım ben. Duvar yok ki saklayayım.”' },
        { usta: 'duvarci', dogru: true, cevap: '“Hayırlı işler. Önce ilk sırayı ipe göre dizerim, gelip bakarsın. Kapı yerleri doğruysa yukarı çıkarım.”' },
        { usta: 'pencereci', dogru: false, cevap: '“Pencere boşluğu yok abi. Duvarı görmeden ölçü almam, alan pişman oluyor.”' },
      ],
      dogruEtki: { kalemler: [{ fiyat: 'duvarIscilik', miktar: 330 }], gun: 12 },
      ders: 'İlk sıra tuğla dizilince odaları gezip kapı ve pencere yerlerini kontrol et. Yanlışı o gün görmek bedava, duvar bitince görmek pahalı.',
    },
    {
      tur: 'konusma', id: 'usta-kotuleme', baslik: '“Seni kazıklamışlar”', usta: 'duvarci', terimler: ['mastar'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Bu kolonu kim dökmüş abi? Eğri bu, eğri! Seni kazıklamışlar. Keşke önce bana gelseydin.”',
          secenekler: [
            { id: 'mastar', metin: 'Olabilir. Getir mastarı, kaç santim eğriymiş birlikte bakalım.', cevap: '“…Bir santim bile değilmiş. Eh, bu kadarı her evde olur.”', kalite: 'iyi', etki: { guven: 3 } },
            { id: 'sonraki', metin: 'Sen gidince sıvacı da seni kötüleyecek, biliyorsun değil mi?', cevap: '“Kötüler valla! Geçen sefer arkamdan ‘bu duvarı gece mi ördü’ demiş.”', kalite: 'iyi', etki: { guven: 3 } },
            { id: 'kavga', metin: 'Öyle mi? Kalıpçıyı arayıp ağzının payını vereyim!', cevap: '“Ara ara.” Kalıpçı kızdı, sahanlıkta bıraktığı küçük işi tamamlamaya gelmedi.', kalite: 'kotu', etki: { ek: { ad: 'Kalıpçının yarım bıraktığı iş', tutar: 8_000 }, gun: 2, guven: -4 } },
          ],
        },
      },
      ders: 'Yeni gelen usta çoğu zaman öncekini kötüler, bazen de fiyatı artırmaya zemin hazırlar. Lafla değil ölçüyle konuş: mastarı dayat, şakülü sarkıt. Ölçü gerçekten bozuksa kavga etme, denetçiye göster.',
      hikaye: { metin: 'Ev yapım günlüğü tutan biri bunu herkese baştan söylüyor: gelen her ustaya göre sen hep kazıklanmışsındır. İşten memnunsan lafı uzatma, yoluna devam et.', kaynak: 'Ekşi Şeyler, bir ev yapım günlüğü' },
    },
    {
      tur: 'konusma', id: 'lento', baslik: 'Pencerenin üstü', usta: 'duvarci', terimler: ['lento'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi lentolar gecikti. Pencere üstüne iki demir atar, tuğlayı yatık örerim. Yıllarca böyle yaptık, bir şey olmadı.”',
          secenekler: [
            { id: 'yatik', metin: 'İş durmasın, öyle yap.', cevap: '“Hallettim bile.”', kalite: 'kotu', etki: { bayrak: 'lentosuz', hata: 'lento' } },
            { id: 'bekle', metin: 'Lentosuz boşluk kapanmaz. Lento gelene kadar içerideki bölmeleri ör.', cevap: '“O da olur. Boş durmayız, bölmelerden devam.”', kalite: 'iyi', etki: { gun: 1, guven: 1 } },
          ],
        },
      },
      ders: 'Lento, kapı ve pencere boşluğunun üstüne konan küçük kiriştir. İki yandan duvara en az 20 cm oturur. Yoksa üstteki duvar pencerenin üzerine biner, cam çatlar ve kanat sıkışır.',
    },
    {
      tur: 'isaretle', id: 'duvar-kontrol', baslik: 'Duvarı teslim al', usta: 'sef', terimler: ['sakul', 'mastar'],
      durumMetni: 'Cemal Usta parasının kalanını istiyor. Murat Bey iki metrelik mastarı uzattı: “Önce bakalım.”',
      soru: 'Ödemeden önce hangilerini düzelttirirsin?',
      maddeler: [
        { id: 'egri', metin: 'Salon duvarı mastara göre 3 cm dışarı kaçmış', isaretlenmeli: true, aciklama: 'Sıvayla kapatmak ayrı para. Duvar sökülüp düzeltilir.', kacirma: { bayrak: 'egri-duvar', hata: 'egriDuvar' } },
        { id: 'dar', metin: 'Bir pencere boşluğu projeden 10 cm dar', isaretlenmeli: true, aciklama: 'Şimdi düzelmezse iskânda ölçüsü tutmaz.', kacirma: { bayrak: 'egri-duvar', hata: 'egriDuvar' } },
        { id: 'bosluk', metin: 'Duvarla kolon arasında boydan boya boşluk kalmış', isaretlenmeli: true, aciklama: 'Doldurulup bağlanır. Yoksa sıvada boydan boya çatlak görürsün.', kacirma: { hata: 'egriDuvar', ek: { ad: 'Kolon kenarı çatlak onarımı', tutar: 14_000 } } },
        { id: 'sasirtma', metin: 'Tuğlaların ek yerleri üst üste gelmiyor, şaşırtmalı', isaretlenmeli: false, aciklama: 'Doğru örgü budur.' },
        { id: 'islak', metin: 'Tuğlalar örülmeden önce ıslatılmış', isaretlenmeli: false, aciklama: 'Kuru tuğla harcın suyunu emer. Islatmak doğru.' },
      ],
      ders: 'Usta “bitti” deyince değil, sen kontrol edince biter. Şakül duvarın dikliğini, mastar düzlüğünü gösterir.',
      etki: { gun: 1 },
    },
    {
      tur: 'isaretle', id: 'cati-teklif-oku', baslik: 'Teklifte yazmayan', usta: 'sef', terimler: ['oluk', 'mahya'],
      durumMetni: 'Bir çatıcının kâğıdı geldi. Murat Bey: “Fiyatı güzel. Ama bir teklifte yazan değil, yazmayan can yakar. Neleri sorduralım?”',
      soru: 'Kâğıtta eksik ya da belirsiz olanları işaretle.',
      maddeler: [
        { id: 'oluk', metin: 'Yağmur oluğu ve aşağı inen borusu hiç geçmiyor', isaretlenmeli: true, aciklama: 'Oluksuz çatının suyu duvara ve temelin dibine iner. Sonradan takmak yeniden iskele ister.', kacirma: { bayrak: 'oluksuz', hata: 'catiTeklif' } },
        { id: 'sac', metin: 'Baca dibine ve dereye konacak saçtan söz edilmiyor', isaretlenmeli: true, aciklama: 'Çatı en çok oralardan akar. “Fiyata dahil” diye yazdırılır.', kacirma: { hata: 'catiTeklif', ek: { ad: 'Baca ve dere sacı', tutar: 9_000 } } },
        { id: 'miktar', metin: 'Malzeme için “çıktığı kadar” yazıyor, miktar yok', isaretlenmeli: true, aciklama: 'Kesilen kiremit, üst üste binen örtü, tepedeki mahya… Miktar yazmazsa her hafta yeni bir fatura gelir.', kacirma: { hata: 'catiTeklif', ek: { ad: 'Çatıda sonradan çıkan malzeme', tutar: 14_000 } } },
        { id: 'marka', metin: 'Kiremidin markası ve cinsi yazılı', isaretlenmeli: false, aciklama: 'İyi. Ne geleceğini biliyorsun.' },
        { id: 'yagmur', metin: 'Son ödeme, ilk kuvvetli yağmurdan sonra yazıyor', isaretlenmeli: false, aciklama: 'Senin yararına. Akarsa paranın sonu sende.' },
        { id: 'iskele', metin: 'İskeleyi kimin kuracağı yazılı', isaretlenmeli: false, aciklama: 'İyi. Sonradan tartışma çıkmaz.' },
      ],
      ders: 'Teklifi alınca eksik satır ara: oluk, iniş borusu, baca ve dere sacı, mahya, örtü, fire, iskele, nakliye. “Dahil mi?” diye tek tek sor, cevabını kâğıda yazdır. Konuşulmamış iş, sonradan en pahalı iştir.',
      dayanak: 'Binalarda Su Yalıtımı Yönetmeliği madde 14: çatının suyu en kısa yoldan binadan uzaklaştırılır.',
      hikaye: { metin: 'Çatısı en çok 14 bin liraya biter sanan biri 25 bin liraya bitirmiş. Oluk, baca sacı, mahya bandı ve sonradan alınan dört top örtü hiç hesapta yokmuş.', kaynak: 'Ekşi Şeyler, bir ev yapım günlüğü' },
    },
    {
      tur: 'teklif', id: 'cati-teklif', baslik: 'Çatı işi', usta: 'catici', terimler: ['oturtma-cati', 'mertek'],
      durumMetni: 'Eğimli yüzeyi 140 m² olan ahşap çatı, su yalıtım örtüsü, kiremit ve yağmur olukları.',
      kalemler: [{ fiyat: 'cati', miktar: 140 }],
      teklifler: [
        { id: 'ucuzcati', ad: 'Ekonomik Çatı', carpan: 0.8, gun: 9, soz: 'Kereste biraz yaş ama kurur orada. Örtü yerine naylon atarız.', referans: 'Eski işinde kiremitler dalga dalga duruyordu.', belgeli: true, huy: 'ozensiz', enCokIndirim: 0.1 },
        { id: 'ismail', ad: 'İsmail Usta', carpan: 1, gun: 12, soz: 'Kuru kereste, emprenyeli. Baca ve dere yerlerini saçla kaplarım. İlk yağmurda gelir bakarım.', referans: 'Beş yıllık bir çatısını gördün, tek kiremit oynamamış.', belgeli: true, huy: 'saglam', enCokIndirim: 0.07 },
        { id: 'luks', ad: 'Anadolu Çatı A.Ş.', carpan: 1.22, gun: 10, soz: 'Kurumsal firmayız, on yıl yazılı garanti veriyoruz.', referans: 'İşi temiz, fiyatı yüksek. Aynı işi İsmail Usta da yapıyor.', belgeli: true, huy: 'saglam', enCokIndirim: 0.1 },
      ],
      ozensizBayrak: 'cati-akiyor',
      ders: 'Çatıda ödemenin son dilimini ilk kuvvetli yağmurdan sonraya bırakmayı sözleşmeye yaz. Çatı, evin içini de kurutur: sıva, elektrik ve parke çatı kapanmadan başlamaz.',
    },
    {
      tur: 'konusma', id: 'cati-ortu', baslik: 'Kiremidin altı', usta: 'catici', terimler: ['cati-ortusu', 'dere'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Örtü bitti abi, son bölümde yetmedi. Kiremit zaten suyu geçirmez, oraya örtüsüz dizeyim mi?”',
          secenekler: [
            { id: 'diz', metin: 'Küçük yermiş, diz gitsin.', cevap: '“Bitti bile. Hayırlı olsun.”', kalite: 'kotu', etki: { bayrak: 'cati-akiyor', hata: 'catiOrtu' } },
            { id: 'al', metin: 'Örtü almaya birini yolla. O bölüm de tam olacak.', cevap: '“Tamam. Bacanın dibini de iki kat dönerim, en çok oradan akar.”', kalite: 'iyi', etki: { ek: { ad: 'Ek çatı örtüsü', tutar: 4_000 }, guven: 1 } },
          ],
        },
      },
      ders: 'Rüzgârla savrulan yağmur ve eriyen kar kiremidin altına girer. Altındaki su yalıtım örtüsü bu suyu oluğa indirir. En zayıf yerler baca dipleri ve iki eğimin birleştiği derelerdir.',
    },
    {
      tur: 'bilgi', id: 'kaba-bitti', baslik: 'Kabası bitti', terimler: ['kaba-insaat'],
      metin: [
        'Temel, iskelet, duvar ve çatı tamam. Buna kaba inşaat denir. Evin dışarıdan bitmiş gibi görünür, ama harcayacağın paranın yarısı hâlâ önünde.',
        'Eskişehir’de kaba inşaat müteahhide toptan verilseydi metrekaresi {kabaInsaat} civarında olurdu. Kasa bölümünden kendi harcamanla karşılaştır.',
        'Bundan sonra usta sayısı artar, işler birbirine girer. Sırayı bozmak en çok burada para yakar.',
      ],
      etki: { gun: 1 },
    },
  ],
};
