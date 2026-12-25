import type { Bolum } from '../../domain/types';

export const ruhsat: Bolum = {
  id: 'ruhsat', ad: 'İzinler ve ruhsat', kisa: 'Ruhsat',
  ozet: 'Arsa senin. Ama tapu, ev yapma izni değildir. Önce kâğıt işi.',
  adimlar: [
    {
      tur: 'bilgi', id: 'baslangic', baslik: 'Arsa senin, iş yeni başlıyor',
      metin: [
        'Eskişehir’de 400 m² arsan var. Üstüne iki katlı, 220 m² bir müstakil ev yaptıracaksın. Kasada 6.900.000 TL var.',
        'Müteahhit, evi kendi eliyle yapan kişi değildir. Doğru kişiyi doğru günde çağıran, işini kontrol eden ve parasını zamanında ödeyen kişidir.',
        'Bu oyunda ustalarla konuşacak, pazarlık edecek, bazen “olmaz” diyeceksin. Geçiştirdiğin iş kaybolmaz, birkaç bölüm sonra daha pahalı geri gelir.',
      ],
      onemli: 'Fiyatların yanında nereden ve hangi tarihte alındığı yazar. Kendi aldığın teklifi Kasa bölümünden girebilirsin.',
    },
    {
      tur: 'cagir', id: 'haritaci', baslik: 'İlk telefon', terimler: ['aplikasyon-krokisi'],
      durumMetni: 'Elinde tapu var. Arsa dümdüz tarla gibi, sınırı belli değil. Bir köşede komşunun eski çiti duruyor.',
      soru: 'İlk kimi ararsın?',
      secenekler: [
        { usta: 'kepceci', dogru: false, cevap: '“Geldim abi de, ruhsat nerede? Arsanın sınırı nerede? Komşunun bahçesini kazarsam ikimiz de karakolluk oluruz.”' },
        { usta: 'kalipci', dogru: false, cevap: '“Ortada proje yok, çukur yok. Ben neyin kalıbını çakayım abi? Çay varsa içerim ama yevmiyemi alırım.”' },
        { usta: 'mimar', dogru: false, cevap: '“Memnuniyetle çizerim. Ama önce arsanın gerçek sınırını ve belediyenin ne kadarına izin verdiğini bilmem lazım. Haritacıyla başlayın.”' },
        { usta: 'haritaci', dogru: true, cevap: '“Arsanın köşelerini yerinde işaretledim, krokisini hazırladım. Çit 80 santim sizin tarafta duruyormuş, iyi ki baktık. Bu krokiyle belediyeye gidebilirsiniz.”' },
      ],
      dogruEtki: { kalemler: [{ fiyat: 'aplikasyon', miktar: 1 }], gun: 4 },
      ders: 'İlk iş arsanın sınırını resmî olarak yerinde göstertmek. Çıkan belgeye aplikasyon krokisi denir. Belediye, imar durumu için tapuyla birlikte bunu ister.',
    },
    {
      tur: 'bilgi', id: 'imar-durumu', baslik: 'Belediyeye sor: buraya ne yapabilirim?', terimler: ['imar-durumu', 'yol-kotu', 'kanal-kotu'],
      metin: [
        'Tapu ve aplikasyon krokisiyle belediyeye başvurup imar durum belgesi istersin. Belge, arsaya kaç katlı, kaç metrekarelik ev yapabileceğini ve komşudan kaç metre uzak duracağını söyler.',
        'Aynı yerde iki ölçü daha istersin. Yol kotu, evin zemininin yola göre yüksekliğini belirler. Kanal kotu, pis suyun kanala kendi kendine akıp akmayacağını gösterir.',
        'Evi yoldan alçak yaparsan yağmur suyu kapıya gelir. Kanaldan alçak yaparsan tuvalet için pompa gerekir.',
      ],
      dayanak: 'Planlı Alanlar İmar Yönetmeliği (2017) madde 55: imar durumu 2, kot tutanakları 5 iş günü.',
      etki: { gun: 7 },
    },
    {
      tur: 'isaretle', id: 'imar-okuma', baslik: 'İmar durumunu oku', terimler: ['taks', 'kaks', 'cekme-mesafesi'],
      durumMetni: 'Belge geldi. Arsa 400 m² (20 × 20 m). TAKS 0,30 · KAKS 0,60 · en çok 2 kat · ön bahçe 5 m · yan bahçeler 3 m.',
      soru: 'Hangileri bu arsaya yapılabilir?',
      maddeler: [
        { id: 'uygun', metin: 'Tabanı 110 m², iki katlı, toplam 220 m² ev', isaretlenmeli: true, aciklama: 'Taban için sınır 400 × 0,30 = 120 m². Toplam için 400 × 0,60 = 240 m². İkisi de tutuyor.' },
        { id: 'uckat', metin: 'Tabanı 80 m², üç katlı ev', isaretlenmeli: false, aciklama: 'Toplam 240 m² tutuyor ama kat sınırı 2.' },
        { id: 'genis', metin: 'Tabanı 150 m², tek katlı ev', isaretlenmeli: false, aciklama: 'Taban en çok 120 m² olabilir.' },
        { id: 'yakin', metin: 'Yan komşunun sınırına 1 m yaklaşan ev', isaretlenmeli: false, aciklama: 'Yan bahçe 3 m bırakılacak.' },
        { id: 'on', metin: 'Yoldan 5 m içeride duran ev', isaretlenmeli: true, aciklama: 'Ön bahçe mesafesi 5 m.' },
      ],
      ders: 'TAKS, arsanın yüzde kaçına oturabileceğini; KAKS (emsal), bütün katların toplamını söyler. Çekme mesafesi de sınırlardan bırakılacak boşluktur.',
    },
    {
      tur: 'cagir', id: 'zemin-etudu', baslik: 'Temeli kim bilebilir?', terimler: ['zemin-etudu'],
      durumMetni: 'Mimar plan taslağına başladı. Statik projeyi yapacak inşaat mühendisi ise beklemede: “Evin neyin üstüne oturacağını bilmeden temel hesabı yapamam.”',
      soru: 'Kimi çağırırsın?',
      secenekler: [
        { usta: 'kepceci', dogru: false, cevap: '“Kepçeyle bir çukur açarım, bakarız abi. Ama zeminin kaç ton taşıdığını ben söyleyemem, onun makinesi var.”' },
        { usta: 'zeminci', dogru: true, cevap: '“Sondaj yaptık, numune aldık. Üstte yumuşak dolgu var, sağlam tabaka 1,2 metrede. Yeraltı suyuna rastlamadık. Rapor hazır.”' },
        { usta: 'betoncu', dogru: false, cevap: '“Biz betonu dökeriz abi. Altındaki toprağa karışmayız.”' },
        { usta: 'demirci', dogru: false, cevap: '“Kaç demir bağlayacağımı bana proje söyler. Proje de zemini bekliyor, dön dolaş zeminciye geliyor iş.”' },
      ],
      dogruEtki: { kalemler: [{ fiyat: 'zeminEtudu', miktar: 1 }], gun: 14 },
      ders: 'Zemin etüdü, toprağın ne kadar yük taşıdığını ve depremde nasıl davranacağını ölçer. Statik proje bu rapora göre yapılır. Komşunun raporu senin arsana yetmez.',
    },
    {
      tur: 'konusma', id: 'denetim-firmasi', baslik: 'Denetim firması seçiyorsun', usta: 'kalipci', terimler: ['yapi-denetim', 'fenni-mesul'],
      durumMetni: '500 m²’ye kadar olan yapılarda yapı denetim firmasını arsa sahibi kendisi seçer. Kahvede herkesin bir önerisi var.',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi benim bildiğim bir denetim firması var. Şantiyeye uğramaz bile, telefonla hallederiz. Kimse seni yormaz.”',
          secenekler: [
            { id: 'uygun', metin: 'Rahatmış, onunla anlaşalım.', cevap: '“Ha şöyle. Denetim dediğin kâğıt işi zaten.”', kalite: 'kotu', etki: { bayrak: 'gostermelik', hata: 'gostermelik', guven: 2 } },
            { id: 'gelsin', metin: 'Tam tersi. Her betondan önce sahaya gelen firma istiyorum.', cevap: '“Bizi çok uğraştırırsın sen abi… Ama evin de sağlam olur, ona bir şey diyemem.”', kalite: 'iyi' },
            { id: 'sor', metin: 'Neden uğramıyorlar, sence bu iyi bir şey mi?', cevap: '“E… şey… hızlı oluyor işte.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Yani abi, gelseler demire bakarlar, kalıba bakarlar, iş uzar. Sen bilirsin.”',
          secenekler: [
            { id: 'gelsinler', metin: 'Ben inşaattan anlamıyorum. Anlayan biri bakacaksa uzasın.', cevap: '“Doğru söze ne denir. Nermin Hanım’ın firması var, o her şeye bakar. Allah yardımcım olsun.”', kalite: 'iyi' },
            { id: 'hizli', metin: 'Haklısın, hız önemli. Uğramayan olsun.', cevap: '“Tamamdır, ben ararım onları.”', kalite: 'kotu', etki: { bayrak: 'gostermelik', hata: 'gostermelik' } },
          ],
        },
      },
      ders: 'Bodrum hariç en çok iki katlı ve toplam 200 m²’ye kadar müstakil evler yapı denetim kapsamı dışındadır; onlara fenni mesul denen mühendis ve mimarlar bakar. Senin evin 220 m², yani denetim firması şart. Bu firma ustanın değil, senin adına çalışır.',
      dayanak: '4708 sayılı Kanun ve 12 Haziran 2025 tarihli yönetmelik değişikliği (RG 32924).',
    },
    {
      tur: 'konusma', id: 'kararlar', baslik: 'Kararları ne zaman vereceksin?', usta: 'mimar', terimler: ['mimari-proje'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Planı çiziyorum. Mutfağın yerini, banyo sayısını, prizleri şimdi kararlaştıralım mı, yoksa ‘inşaatta bakarız’ mı diyorsunuz?”',
          secenekler: [
            { id: 'sonra', metin: 'İnşaatta bakarız, duvarları görünce karar veririm.', cevap: '“Peki. Yalnız duvarı görünce fikir değiştirmek, duvarı kırdırmak demek. Not aldım.”', kalite: 'kotu', etki: { bayrak: 'kararsiz', hata: 'kararsiz' } },
            { id: 'simdi', metin: 'Şimdi hepsini tek tek geçelim. Eşyaları da çizin.', cevap: '“Süper. Buzdolabı kapısı nereye açılıyor, yatağın başucunda priz var mı, hepsini işaretliyoruz.”', kalite: 'iyi', etki: { gun: 3 } },
          ],
        },
      },
      ders: 'Projede yer değiştirmek birkaç dakikadır. Örülmüş duvarda balyoz, yeni duvar, yeni tesisat ve çoğu zaman proje düzeltmesi demektir. Ev yaptıranların en sık yazdığı pişmanlıklardan biri budur.',
    },
    {
      tur: 'sirala', id: 'projeler-sirasi', baslik: 'Ruhsat dosyasını sıraya diz', terimler: ['statik-proje', 'ruhsat'],
      soru: 'Hangisi hangisinden önce gelir?',
      ogeler: [
        { id: 'zemin', metin: 'İmar durumu ve zemin raporu elde', neden: 'Ne yapılabileceği ve zeminin ne taşıdığı bilinmeden proje bitmez.' },
        { id: 'mimari', metin: 'Mimari proje', neden: 'Evin planı, cephesi, ölçüleri.' },
        { id: 'statik', metin: 'Statik proje', neden: 'Kolon, kiriş, temel ve demir hesabı, mimari plana ve zemin raporuna göre yapılır.' },
        { id: 'inceleme', metin: 'Denetim firması projeleri inceler', neden: 'Denetçi, belediyeye gitmeden hesabı kontrol eder.' },
        { id: 'basvuru', metin: 'Belediyeye ruhsat başvurusu', neden: 'Dilekçe, tapu ve bütün projeler birlikte verilir.' },
      ],
      ders: 'Mimari projeyle birlikte ısı yalıtım, elektrik ve su-ısıtma projeleri de hazırlanır. Statik proje mimariye ve zemin raporuna dayanır. Sıra bozulursa hesap baştan yapılır.',
      dayanak: 'İmar Kanunu madde 22; Planlı Alanlar İmar Yönetmeliği (2017) madde 57.',
      etki: { kalemler: [{ fiyat: 'projePaketi', miktar: 1 }], gun: 30 },
    },
    {
      tur: 'bilgi', id: 'yetki-numarasi', baslik: 'Müteahhit sensin: yetki numarası', terimler: ['yetki-numarasi'],
      metin: [
        'Türkiye’de inşaatı yetki belgesi olan müteahhit yapar. Kendi arsana kendi evini yaptırıyorsan bir istisna var: bodrum hariç iki kata ve 500 m²’ye kadar, müteahhitliği arsa sahibi üstlenebilir.',
        'Bunun için sana geçici bir yetki belge numarası verilir. Tek bina içindir ve beş yılda bir kez alınır.',
        'Kolaylık gibi durur ama sorumluluğu da sana geçirir: işçinin sigortası, iş kazası, projeye uygunluk artık senin üstünde.',
      ],
      dayanak: 'Yapı Müteahhitleri Yönetmeliği (RG 2 Mart 2019, 30702) madde 5.',
      etki: { gun: 2 },
    },
    {
      tur: 'konusma', id: 'ruhsat-acele', baslik: 'Recep’in boş günü', usta: 'kepceci',
      durumMetni: 'Ruhsat dosyası belediyede. Telefon çalıyor.',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi yarın makine boş. Ruhsat nasılsa çıkacak, ben gelip kazayım. Sonra bir ay sıra bulamazsın benden.”',
          secenekler: [
            { id: 'gel', metin: 'Doğru, vakit kaybetmeyelim. Gel kaz.', cevap: '“Sabah yedide ordayım.”', kalite: 'kotu', etki: { bayrak: 'ruhsatsiz', hata: 'ruhsatsiz' } },
            { id: 'olmaz', metin: 'Ruhsatsız kazma vurdurmam. Ruhsat çıkınca ilk seni ararım.', cevap: '“Herkes hemen diyor, sen dur diyorsun. Tamam abi, deftere yazdım seni.”', kalite: 'iyi', etki: { guven: 2 } },
            { id: 'azicik', metin: 'Sadece üstünü düzelt, derine inme.', cevap: '“Kepçe girdi mi kazı kazıdır abi, zabıta düzleme mi kazı mı diye sormaz.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Ne yapayım, geleyim mi gelmeyeyim mi?”',
          secenekler: [
            { id: 'gelme', metin: 'Gelme. Ruhsatı bekliyoruz.', cevap: '“Eyvallah, en doğrusu.”', kalite: 'iyi' },
            { id: 'gelsen', metin: 'Gel gel, bir şey olmaz.', cevap: '“Sabah ordayım.”', kalite: 'kotu', etki: { bayrak: 'ruhsatsiz', hata: 'ruhsatsiz' } },
          ],
        },
      },
      ders: 'Ruhsat çıkmadan kazı bile yapılmaz. Ruhsatsız başlayan iş mühürlenir; bir ay içinde ruhsat alınmazsa yapı yıktırılır.',
      dayanak: 'İmar Kanunu madde 21 ve 32.',
    },
    {
      tur: 'bilgi', id: 'ruhsat-bekle', baslik: 'Ruhsat çıktı', terimler: ['metraj'],
      metin: [
        'Belediye başvuruyu en geç 30 gün içinde sonuçlandırır. Eksik varsa 15 gün içinde yazıyla bildirir. Bu arada denetim bedelini ve belediye harçlarını yatırdın.',
        'Beklerken boş durmadın: projedeki metrajı çıkarttın. Yani kaç ton demir, kaç metreküp beton, kaç metrekare duvar gerekeceğini listeledin. Pazarlık masasına bu listeyle oturacaksın.',
        'Ruhsattan sonra işe iki yıl içinde başlaman, ruhsat tarihinden itibaren beş yıl içinde bitirmen gerekir.',
      ],
      onemli: 'Elektrik, telefon ve doğalgaz projelerini de temel betonundan önce belediyeye teslim etmiş olmalısın.',
      dayanak: 'İmar Kanunu madde 22 ve 29; Planlı Alanlar İmar Yönetmeliği (2017) madde 57.',
      etki: { kalemler: [{ fiyat: 'yapiDenetim', miktar: 220 }, { fiyat: 'belediyeHarci', miktar: 1 }], gun: 30 },
    },
  ],
};
