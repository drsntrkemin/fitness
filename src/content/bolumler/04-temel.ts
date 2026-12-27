import type { Bolum } from '../../domain/types';

export const temel: Bolum = {
  id: 'temel', ad: 'Temel', kisa: 'Temel',
  ozet: 'Üstü kapanınca bir daha göremeyeceğin yer. En çok burada dikkat et.',
  adimlar: [
    {
      tur: 'bilgi', id: 'temel-nedir', baslik: 'Evin ayakkabısı', terimler: ['radye', 'grobeton'],
      metin: [
        'Temel, evin ağırlığını toprağa yayar. Senin projende radye temel var: evin altını boydan boya kaplayan 50 cm kalınlığında betonarme bir döşek.',
        'Alttan üste şöyle dizilir: sıkıştırılmış zemin, 10 cm düz beton (grobeton), su yalıtımı, yalıtımı koruyan ince beton, demirler ve asıl temel betonu.',
        'Grobeton yük taşımaz. Temiz ve düz bir çalışma yüzeyi verir, demir çamura değmez.',
      ],
      onemli: 'Beton dökülünce içindeki hiçbir şeyi göremezsin. Bu bölümde her şey betondan önce kontrol edilir.',
    },
    {
      tur: 'teklif', id: 'kalip-teklif', baslik: 'Kalıp ve demir ekibi', usta: 'kalipci', terimler: ['kalip'],
      durumMetni: 'En büyük işçilik bu. Temel, iki kat ve merdiven dahil 220 m² inşaatın kalıbı ve demiri yapılacak. Kalıp tahtası kirası da içinde.',
      kalemler: [{ fiyat: 'kalipDemirIscilik', miktar: 220 }, { fiyat: 'kalipMalzeme', miktar: 220 }],
      teklifler: [
        { id: 'hasan', ad: 'Hasan Usta', carpan: 1, gun: 5, soz: 'Ekibim belli, on yıldır aynı adamlar. Fiyatım budur, işim de budur.', referans: 'Yaptığı iki evi gezdin, köşeler jilet gibi. Hepsi belgeli ve sigortalı.', belgeli: true, huy: 'saglam', enCokIndirim: 0.06 },
        { id: 'karadeniz', ad: 'Yıldız Kalıp', carpan: 0.82, gun: 4, soz: 'Hızlı ekibiz. Arada bir iki santim oynar, sıvada kapanır.', referans: 'Bir ev sahibi “sıvacıyla çok uğraştık” dedi. Belgeleri eksik.', belgeli: false, huy: 'ozensiz', enCokIndirim: 0.08 },
        { id: 'taner', ad: 'Taner Taahhüt', carpan: 0.72, gun: 4, soz: 'Bu fiyatı kimse vermez. Yalnız yarısı değil, hepsi peşin. Demirim bekliyor.', referans: 'İnternette adını aradın, iki kişi “telefonu açmıyor” yazmış.', belgeli: true, huy: 'kacar', enCokIndirim: 0.12 },
      ],
      ozensizBayrak: 'egri-kalip',
      ders: 'Betonun şeklini kalıp verir. Kalıptaki iki santimlik eğrilik duvara, sıvaya ve pencereye kadar gider. “Sıvada kapanır” cümlesini duyduğunda sıvanın parasını senin vereceğini hatırla.',
    },
    {
      tur: 'konusma', id: 'temel-yalitim', baslik: '“Bodrum yok ki”', usta: 'yalitimci', terimler: ['bohcalama'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Grobeton kurudu. Su yalıtımını yapayım mı? Yan parseldeki müteahhit ‘bodrum yok, ne gerek var’ dedi, yaptırmadı. {membran:280} tutuyor.”',
          secenekler: [
            { id: 'gerekyok', metin: 'Bizde de bodrum yok, geçelim o zaman.', cevap: '“Sen bilirsin abi. Ben iş kaybederim, sen uyku kaybedersin.”', kalite: 'kotu', etki: { bayrak: 'temel-nem', hata: 'temelYalitim' } },
            { id: 'yap', metin: 'Yap. Temelin altına bir daha giremeyiz.', cevap: '“Aynen öyle. İki kat örtü serip kenarlardan yukarı döndürüyorum, üstüne koruma betonu gelecek ki demirci delmesin.”', kalite: 'iyi', etki: { kalemler: [{ fiyat: 'membran', miktar: 280 }], gun: 3 } },
            { id: 'neden', metin: 'Yapmazsam ne olur?', cevap: '“Topraktaki nem betonu emer çıkar abi. Üç kış sonra duvar dibinde boya kabarır.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Sonradan yapmanın yolu da yok. Karar senin.”',
          secenekler: [
            { id: 'tamam', metin: 'O zaman düzgünce yapıyoruz, iki kat.', cevap: '“Ellerime sağlık şimdiden. Bohça gibi saracağım.”', kalite: 'iyi', etki: { kalemler: [{ fiyat: 'membran', miktar: 280 }], gun: 3 } },
            { id: 'risk', metin: 'Üç kış sonraya bakarız.', cevap: '“Kabaran boyanın fotoğrafını bana da at.”', kalite: 'kotu', etki: { bayrak: 'temel-nem', hata: 'temelYalitim' } },
          ],
        },
      },
      ders: 'Temelin altından ve yanından su yalıtımıyla sarılmasına bohçalama denir. Üstüne koruma betonu dökülür, yoksa demircinin ayağı örtüyü deler. Bodrum olmasa da nem kılcal yollarla yukarı yürür.',
    },
    {
      tur: 'sirala', id: 'temel-sirasi', baslik: 'Temeli sıraya diz', terimler: ['koruma-betonu'],
      soru: 'Zemin sıkıştırıldı. Sonra hangi sırayla gidilir?',
      ogeler: [
        { id: 'gro', metin: 'Grobeton', neden: 'Temiz ve düz bir taban.' },
        { id: 'yal', metin: 'Su yalıtımı ve koruma betonu', neden: 'Örtü düz tabana serilir, demirden önce korunur.' },
        { id: 'demir', metin: 'Kalıp ve temel demiri', neden: 'Demir, korunmuş yalıtımın üstünde bağlanır.' },
        { id: 'denetim', metin: 'Denetçinin kontrolü ve tutanak', neden: 'Beton dökülünce demir görünmez.' },
        { id: 'beton', metin: 'Temel betonu', neden: 'Tutanak imzalanmadan beton gelmez.' },
      ],
      ders: 'Tutanak olmadan beton dökülmez. Şantiye şefi denetçiye en az bir gün önce haber verir; “mikser yolda, hemen gel” olmaz.',
      dayanak: 'Yapı Denetimi Uygulama Yönetmeliği (2008) madde 5 ve 9.',
      etki: { kalemler: [{ fiyat: 'grobeton', miktar: 12 }], gun: 4 },
    },
    {
      tur: 'konusma', id: 'demir-fiyat', baslik: 'Demir bayiinde çay', usta: 'bayi', terimler: ['nervurlu-demir'],
      durumMetni: 'Bütün ev için 11 ton kadar demir gerekiyor. Temele 5 tonu lazım.',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Ø12’nin tonu bugün {demir12}. Ama kulağıma geldi, yarın zam var. On bir tonun hepsini bugün al, parayı yatır. Malı ben depoda tutarım, sen istedikçe yollarım.”',
          secenekler: [
            { id: 'hepsi', metin: 'Zam gelmeden hepsini alayım, parayı yatırıyorum.', cevap: '“En akıllı işi yaptın.” Parayı aldı, demirin yarısı aylar sonra ve eksik geldi.', kalite: 'kotu', etki: { hata: 'pesin', ek: { ad: 'Bayiden eksik gelen demir', tutar: 38_000 } } },
            { id: 'sor', metin: 'Bu fiyata KDV ve nakliye dahil mi? İki bayiden daha fiyat alacağım.', cevap: '“KDV dahil. Nakliye… o da dahil olsun senin için.” Demek ki değilmiş.', kalite: 'iyi', sonraki: 'b' },
            { id: 'bekle', metin: 'Zam olmaz, düşer. Bir ay bekleyelim.', cevap: '“Düşerse ben de sevinirim. Ama ekibin beklerken yevmiye yazar.”', kalite: 'idare', etki: { gun: 2 }, sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Peki, ne yapıyoruz? Temelin demirini kesip hazırlayayım mı?”',
          secenekler: [
            { id: 'asama', metin: 'Temel demirini al, kat demirini kendi zamanında konuşalım. Teslimde kantar fişini ve demir etiketini isterim.', cevap: '“Kantar fişi istiyorsun ha… Bu işi biliyorsun sen. Tamam, etiketiyle gelecek.”', kalite: 'iyi', etki: { guven: 2 } },
            { id: 'fissiz', metin: 'Yolla gitsin, fişe gerek yok.', cevap: '“Sağ ol.” Kamyon 300 kilo eksik geldi.', kalite: 'kotu', etki: { ek: { ad: 'Eksik gelen demir', tutar: 11_500 } } },
          ],
        },
      },
      ders: 'Demir tonla satılır, fiyatı neredeyse her gün değişir. Üç şey sor: KDV dahil mi, nakliye dahil mi, kantar fişi var mı? Ürün etiketinde B420C ya da B500C yazmalı. Etiketsiz demiri denetçi kabul etmez.',
    },
    {
      tur: 'siparis', id: 'temel-demir', baslik: 'Temel demiri siparişi', terimler: ['fire'],
      durumMetni: 'Statik projenin metrajında temel için 5,1 ton demir yazıyor.',
      soru: 'Kaç ton sipariş edersin?',
      ipucu: 'Kesimden artan parçalara fire denir. Demirde yüzde 3–5 pay bırakılır. 5,1 × 1,04 kaç eder?',
      birim: 'ton', fiyat: 'demir12', dogru: 5.3, alt: 5.2, ust: 5.5, artis: 0.1, baslangic: 4.5,
      tamMetni: '“Tam yetti abi, kenarda birkaç kısa parça kaldı.” Yaşar Usta memnun.',
      eksikMetni: 'Demir son sırada bitti. Tek kamyonla küçük sipariş verdin, pahalıya geldi ve ekip iki gün boş oturdu.',
      fazlaMetni: 'Demir arttı. Bahçede paslanıyor, bir kısmı da geceleri azalıyor. Fazlasının parası bağlandı.',
      ekEtki: { gun: 3 },
    },
    {
      tur: 'konusma', id: 'pas-payi', baslik: 'Takoz meselesi', usta: 'demirci', terimler: ['pas-payi'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi alta takoz falan koymayalım. Demiri yere sereriz, beton dökülürken çekiçle biraz kaldırırız. Herkes böyle yapıyor.”',
          secenekler: [
            { id: 'tamam', metin: 'Otuz yıllık ustasın, sen bilirsin.', cevap: '“Eyvallah abi.” Beton dökülürken kimse demiri kaldırmadı.', kalite: 'kotu', etki: { bayrak: 'takozsuz', hata: 'pasPayi', guven: 3 } },
            { id: 'neden', metin: 'Demir yere değerse betonun içinde değil, altında kalmaz mı?', cevap: '“Kalır da… görünmez ki abi.”', kalite: 'idare', sonraki: 'b' },
            { id: 'takoz', metin: 'Projede pas payı yazıyor. Takozsuz beton döktürmem.', cevap: '“İyi, tamam. Oğlum getir şu takozları!”', kalite: 'iyi', etki: { guven: 1 } },
          ],
        },
        b: {
          soz: '“Takoz ne tutuyor ki zaten, bir torba para. Ama uğraş işi.”',
          secenekler: [
            { id: 'pas', metin: 'Beton demiri örtmezse su girer, pas yapar, pas da betonu patlatır. Takoz koyuyoruz.', cevap: '“Vallahi doğru. Eski binaların altını gördün mü, hep ondan dökülüyor. Koyalım.”', kalite: 'iyi', etki: { guven: 2 } },
            { id: 'bosver', metin: 'Görünmüyorsa sorun yok.', cevap: '“Ben de onu diyorum.”', kalite: 'kotu', etki: { bayrak: 'takozsuz', hata: 'pasPayi' } },
          ],
        },
      },
      ders: 'Demirin üstünü örten beton katmanına pas payı denir. Demirin altına ve yanına konan küçük takozlar bu boşluğu sağlar. Toprağa değen elemanda en az 5 cm, dışarıya açık kolon ve kirişte en az 2,5 cm istenir.',
      dayanak: 'TS 500 madde 9.5.1, çizelge 9.3.',
    },
    {
      tur: 'cagir', id: 'temel-topraklama', baslik: 'Betondan önce son kişi', terimler: ['topraklama'],
      durumMetni: 'Temel demiri bağlandı. Yarın denetçi gelecek. Beton dökülmeden önce işi olan biri daha var.',
      soru: 'Kimi ararsın?',
      secenekler: [
        { usta: 'elektrikci', dogru: true, cevap: '“İyi ki aradın abi, çoğu ev bunu unutuyor. Galvaniz şeridi temel demirine bağladım, ucunu panonun geleceği yerden yukarı çıkardım.”' },
        { usta: 'sivaci', dogru: false, cevap: '“Ortada duvar yok usta. Ben toprağa mı sıva çekeceğim?”' },
        { usta: 'pencereci', dogru: false, cevap: '“Pencere takılacak duvar göremedim. Şaka mı bu?”' },
        { usta: 'duvarci', dogru: false, cevap: '“Betonu dökün, kuruyunca beni arayın. Şu an tuğla koyacak yer yok.”' },
      ],
      dogruEtki: { kalemler: [{ fiyat: 'topraklama', miktar: 1 }], gun: 1 },
      ders: 'Topraklama, kaçak elektriği insana değil toprağa gönderir. Şerit, temelin içine beton dökülmeden konur ve tutanağı tutulur. Su tesisatçısı da pis su borusunun temelden geçeceği yeri aynı gün hazırlar.',
      dayanak: 'Yapı Denetimi Uygulama Yönetmeliği (2008): temel topraklaması kontrol tutanağı.',
      hikaye: { metin: 'Evini 2022’de yaptıran biri, temelden önce elektrikçi ve sucu gerektiğini bilmiyormuş. Bir gün kala kimi bulduysa onunla anlaşmış, başka fiyat bile soramamış.', kaynak: 'Ekşi Şeyler, 2022 villa maliyeti yazısı' },
    },
    {
      tur: 'isaretle', id: 'temel-denetim', baslik: 'Denetçiyle temel turu', usta: 'denetci', terimler: ['filiz', 'kontrol-tutanagi'],
      durumMetni: 'Nermin Hanım elinde metre ve projeyle geldi: “Bu sefer sen bul. Hangileri düzelmeden imza atmayalım?”',
      soru: 'Hatalı olanları işaretle.',
      maddeler: [
        { id: 'takoz', metin: 'Bir köşede demir alttaki betona değiyor, takoz kaymış', isaretlenmeli: true, aciklama: 'Pas payı yok. Takoz yerine konur.', kacirma: { bayrak: 'takozsuz', hata: 'pasPayi' } },
        { id: 'filiz', metin: 'Bir kolonun filizi 10 çubuk, projede 12 yazıyor', isaretlenmeli: true, aciklama: 'Eksik iki çubuk betondan önce eklenir. Sonrası matkap ve rapor.', kacirma: { bayrak: 'filiz-eksik', hata: 'filiz' } },
        { id: 'cop', metin: 'Kalıbın içinde talaş ve pet şişe var', isaretlenmeli: true, aciklama: 'Betonun içinde boşluk bırakır. Temizletilir, yıkanır.', kacirma: { hata: 'denetimKacti' } },
        { id: 'pas', metin: 'Demirlerde hafif turuncu bir renk var, pul pul dökülmüyor', isaretlenmeli: false, aciklama: 'Yüzeydeki hafif pas zararsızdır. Pul pul kalkan pas sorundur.' },
        { id: 'tel', metin: 'Demirler birbirine bağ teliyle bağlı', isaretlenmeli: false, aciklama: 'Doğru yöntem. Etriye ana demire kaynaklanmaz, telle bağlanır.' },
        { id: 'serit', metin: 'Topraklama şeridinin ucu betonun dışında kalacak', isaretlenmeli: false, aciklama: 'Doğru, pano ona bağlanacak.' },
      ],
      ders: 'Kontrol listeyle yapılır: çubuk sayısı, çapı, aralığı, takoz, filiz, temizlik. Hepsi tamamsa kalıp ve demir tutanağı imzalanır. Bu kâğıt olmadan mikser çağrılmaz.',
      dayanak: 'Yapı Denetimi Uygulama Yönetmeliği (2008), kalıp ve donatı kontrol tutanağı.',
      etki: { gun: 1 },
    },
    {
      tur: 'konusma', id: 'beton-sinifi', baslik: 'Santralle telefon', usta: 'betoncu', terimler: ['beton-sinifi'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“C30’un metreküpü {betonC30}. Ama iki katlı ev bu, C25 al, {betonC25}. Kimse fark etmez, aradaki para cebinde kalır.”',
          secenekler: [
            { id: 'ucuz', metin: 'Mantıklı, C25 olsun.', cevap: '“Yolluyorum.” İrsaliyede C25 yazıyor, projede C30.', kalite: 'kotu', etki: { bayrak: 'sulu-beton', hata: 'betonSinifi' } },
            { id: 'proje', metin: 'Projede ne yazıyorsa o: C30. İrsaliyede de öyle yazacak.', cevap: '“Tamamdır, C30. Kıvamı da projeden mi okuyayım?”', kalite: 'iyi', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Mikserleri kaçar dakika arayla yollayayım? Pompa bizden mi?”',
          secenekler: [
            { id: 'plan', metin: 'Pompa sizden. Yarım saat arayla gelsin, biri boşalmadan öbürü beklemesin.', cevap: '“İyi plan. Beklerse beton bozulur, seyrek gelirse arada soğuk derz olur.”', kalite: 'iyi' },
            { id: 'hepsi', metin: 'Hepsi birden gelsin, hızlı bitsin.', cevap: '“Kapında altı mikser dizilir, sonuncusu iki saat döner durur. Ben sırayla yollarım, sen merak etme.”', kalite: 'idare' },
          ],
        },
      },
      ders: 'C30, betonun 28 günde ulaşması gereken dayanımdır. Deprem yönetmeliği en az C25 ister, ama projede C30 yazıyorsa hesap C30’a göre yapılmıştır. Beton gelince irsaliyeyi oku: sınıf, saat, miktar.',
      dayanak: 'Türkiye Bina Deprem Yönetmeliği 2018, madde 7.2.5.',
    },
    {
      tur: 'siparis', id: 'temel-beton', baslik: 'Temel betonu siparişi', terimler: ['metrekup'],
      durumMetni: 'Radye temel 10 m × 12 m, kalınlığı 50 cm.',
      soru: 'Kaç metreküp C30 istersin?',
      ipucu: 'En × boy × kalınlık: 10 × 12 × 0,5. Kalıptaki küçük kayıplar için bir iki metreküp pay bırak. Bir mikser 8–9 m³ taşır.',
      birim: 'm³', fiyat: 'betonC30', dogru: 61, alt: 60, ust: 63, artis: 1, baslangic: 45,
      tamMetni: 'Hesap tuttu. Mikserler sırayla yola çıktı, pompa kuruldu.',
      eksikMetni: 'Son köşede beton yetmedi. Santral küçük miktar için ayrı mikser yolladı, fark istedi. Arada bekleyen beton da ek yeri yaptı.',
      fazlaMetni: 'Bir mikserden fazlası elinde kaldı. Santral geri almadı, parasını ödedin, dökecek yer aradın.',
      ekEtki: { kalemler: [{ fiyat: 'pompa', miktar: 1 }], gun: 1 },
      donRiski: true,
    },
    {
      tur: 'konusma', id: 'su-katma', baslik: 'Mikser geldi', usta: 'betoncu', terimler: ['kivam', 'numune'],
      durumMetni: 'İlk mikser kapıda. Laboratuvar görevlisi numune kaplarını hazırladı. Şoför camdan sesleniyor.',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi beton biraz koyu, pompa zor basıyor. İçine iki kova su atayım, akıp gitsin. Ustalar da rahat eder.”',
          secenekler: [
            { id: 'at', metin: 'At at, işimizi görelim.', cevap: '“Bak nasıl aktı.” Su gibi akan beton, taşıdığı yükü de akıttı.', kalite: 'kotu', etki: { bayrak: 'sulu-beton', hata: 'suKatma', guven: 2 } },
            { id: 'santral', metin: 'Bir damla su girmez. Santrali ara, akışkanlaştırıcı katkı versinler.', cevap: '“Tamam, tamam. Santral onaylı katkıyı söyledi, onunla açıyorum.”', kalite: 'iyi', etki: { guven: 1 } },
            { id: 'saat', metin: 'Santralden kaçta çıktın sen?', cevap: '“Yarım saat oldu. Trafik vardı.” İrsaliyedeki saat de öyle.', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Bayat değil yani, sadece koyu. Suyu atayım mı?”',
          secenekler: [
            { id: 'olmaz', metin: 'Su olmaz. Denetçi kıvamına baksın, gerekirse santralin katkısıyla açılsın.', cevap: '“Öyle olsun. Sen inşaatçı mısın abi?”', kalite: 'iyi' },
            { id: 'bir', metin: 'Bir kova olsun hadi.', cevap: '“Bir kovadan bir şey olmaz.” Oldu.', kalite: 'kotu', etki: { bayrak: 'sulu-beton', hata: 'suKatma' } },
          ],
        },
      },
      ders: 'Fazla su betonda boşluk bırakır ve dayanımı düşürür. Kıvam, döküm yerinde ölçülür. Numuneyi usta değil, laboratuvar görevlisi alır; küpler 28 gün sonra kırılıp dayanım ölçülür. Yolda çok bekleyen mikser geri gönderilir.',
    },
    {
      tur: 'konusma', id: 'soguk-derz', baslik: 'Mikser yolda kaldı', usta: 'betoncu', terimler: ['soguk-derz'],
      durumMetni: 'Temelin yarısı doldu. Sıradaki mikser bir saattir ortada yok, dökülen betonun yüzü donuklaşmaya başladı.',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Köprüde kaza varmış abi, mikser bir saat daha gelmez. Dert etme, gelince kaldığı yerden üstüne dökeriz, kaynar gider.”',
          secenekler: [
            { id: 'dok', metin: 'Olur, gelince dökersiniz.', cevap: '“Kaynadı bile.” Arada ince bir çizgi kaldı, kimse üstünde durmadı.', kalite: 'kotu', etki: { bayrak: 'soguk-derz', hata: 'sogukDerz' } },
            { id: 'ara', metin: 'Bekleyemeyiz. En yakın santralden mikser iste, ben de Nermin Hanım’ı arıyorum.', cevap: '“Kardeş santral var, yirmi dakikaya yolluyor.” Beton daha tutmamıştı. Vibratör alttaki betona daldırıldı, iki döküm birbirine karıştı.', kalite: 'iyi', etki: { guven: 1 } },
            { id: 'bekle', metin: 'Ne kadar beklersek sorun olur?', cevap: '“Havaya bakar. Sıcakta çabuk tutar, soğukta geç.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Tuttu galiba. Parmağımı bastırdım, iz kalmadı. Mikser de geldi. Ne yapalım?”',
          secenekler: [
            { id: 'durdur', metin: 'Üstüne dökmek yok. Nasıl devam edeceğimizi Nermin Hanım söylesin.', cevap: '“Geldi, baktı. Kenar pürüzlendirildi, yıkandı, tarif ettiği gibi devam ettik. Tutanağa da yazdı.”', kalite: 'iyi', etki: { gun: 1 } },
            { id: 'su', metin: 'Biraz su serp, üstüne dök.', cevap: '“Serptim.” Islak yüzey parladı, ama iki beton birbirini tutmadı.', kalite: 'kotu', etki: { bayrak: 'soguk-derz', hata: 'sogukDerz' } },
          ],
        },
      },
      ders: 'Tutmaya başlamış betonun üstüne dökülen yeni beton ona kaynamaz, arada zayıf bir çizgi kalır. Buna soğuk derz denir. Döküm gününden önce santralle mikserlerin arasını ve yedek santrali konuş. Ara uzarsa nasıl devam edileceğini usta değil mühendis söyler.',
      dayanak: 'TS 500: dökümde bırakılan derzler çizimle ve notla tanımlanır.',
    },
    {
      tur: 'konusma', id: 'temel-kur', baslik: 'Ertesi sabah', usta: 'kalipci', terimler: ['kur'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Beton tuttu abi, üstünde yürünüyor. Çocuklar sulamayı bıraksın, kolon işine geçelim.”',
          secenekler: [
            { id: 'birak', metin: 'Yürünüyorsa tamamdır, sulamayı bırakın.', cevap: '“Hortumu topla oğlum!”', kalite: 'kotu', etki: { bayrak: 'kursuz', hata: 'kur', gun: 3 } },
            { id: 'sula', metin: 'Bir hafta ıslak kalacak. Üstüne örtü serin, günde birkaç kez sulayın. O arada kolon demirini hazırlayın.', cevap: '“Olur. Zaten kolon demirinin bükümü var, boş durmayız.”', kalite: 'iyi', etki: { gun: 7, guven: 2 } },
            { id: 'kuru', metin: 'Beton kuruyunca sertleşmiyor mu, neden suluyoruz?', cevap: '“Ben de yıllarca öyle sandım abi.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Mühendis anlattı: çimento suyla birleşip sertleşiyormuş. Su uçarsa yarım kalıyormuş. Ne yapalım?”',
          secenekler: [
            { id: 'devam', metin: 'O zaman bir hafta sulamaya devam.', cevap: '“Devam. Ben de bir şey öğretmiş oldum sana, hesaba yazarım.”', kalite: 'iyi', etki: { gun: 7 } },
            { id: 'yeter', metin: 'İki gün yeter.', cevap: '“Peki.” Üçüncü gün güneş açtı, rüzgâr çıktı.', kalite: 'kotu', etki: { bayrak: 'kursuz', hata: 'kur', gun: 3 } },
          ],
        },
      },
      ders: 'Betonu nemli tutmaya kür denir. Yaygın uygulama en az yedi gündür, sıcakta ve rüzgârda daha da önemlidir. Soğukta ise üstü örtülür, çünkü +5 °C altında beton neredeyse hiç sertleşmez.',
      dayanak: 'Bakım zorunluluğu: Türkiye Bina Deprem Yönetmeliği 2018, 7.2.5. Yedi gün, şantiyede yaygın uygulamadır.',
    },
    {
      tur: 'konusma', id: 'yan-dolgu', baslik: 'Temelin yanı', usta: 'kepceci', terimler: ['koruma-levhasi'],
      durumMetni: 'Temelin çevresinde, kalıpçının çalıştığı bir metrelik boşluk duruyor.',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Makine buradayken şu çevreyi doldurayım abi. Kazıdan çıkan ne varsa, taşı molozu, kepçeyle iter geçerim. Yarım saatlik iş.”',
          secenekler: [
            { id: 'it', metin: 'İt gitsin, boşluk kapansın.', cevap: '“Kapandı bile.” Büyük bir taş, temelin yanını boydan boya çizdi.', kalite: 'kotu', etki: { bayrak: 'temel-nem', hata: 'yanDolgu' } },
            { id: 'levha', metin: 'Moloz yok. Önce temelin yanına koruma levhası dayansın, sonra taşsız toprağı kat kat ser ve sıkıştır.', cevap: '“Levha ne ki… ha, yalıtımı taş çizmesin diye. Akıllıca.”', kalite: 'iyi', etki: { ek: { ad: 'Temel yanına koruma levhası', tutar: 9_000 }, gun: 1, guven: 1 } },
            { id: 'sonra', metin: 'Acelesi var mı, sonra doldursak?', cevap: '“Yağmur yağarsa burası havuz olur, temelin dibi suda kalır.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Dolduralım o zaman. Molozu da araya katayım mı? Kamyon parası vermezsin.”',
          secenekler: [
            { id: 'temiz', metin: 'Katma. Önce levha dayansın, temiz toprakla kat kat doldur.', cevap: '“Tamam, silindiri de getireyim o zaman.”', kalite: 'iyi', etki: { ek: { ad: 'Temel yanına koruma levhası', tutar: 9_000 }, gun: 1 } },
            { id: 'kat', metin: 'Kat, kamyon parası cebimde kalsın.', cevap: '“Anlaştık.” Molozun içindeki demir parçaları temelin yanına yaslandı.', kalite: 'kotu', etki: { bayrak: 'temel-nem', hata: 'yanDolgu' } },
          ],
        },
      },
      ders: 'Su yalıtımı ince bir örtüdür; taş, moloz ve kepçenin ağzı onu yırtar. Önüne koruma ya da drenaj levhası konur, boşluk temiz malzemeyle kat kat sıkıştırılarak dolar. Sıkışmayan dolgu sonradan çöker, üstündeki yürüme yolunu da çökertir.',
      dayanak: 'Binalarda Su Yalıtımı Yönetmeliği (RG 27 Ekim 2017, 30223) madde 12.',
      hikaye: { metin: 'Evine yeni başlayan birine forumda verilen ilk öğütlerden biri şu olmuş: temelin yanını doldururken yalıtımı zedeleme, en çok dikkat isteyen yer orası.', kaynak: 'agaclar.net forumu' },
    },
  ],
};
