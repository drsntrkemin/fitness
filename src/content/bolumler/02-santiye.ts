import type { Bolum } from '../../domain/types';

export const santiye: Bolum = {
  id: 'santiye', ad: 'Şantiye kurulumu', kisa: 'Şantiye',
  ozet: 'İlk işçi gelmeden önce hazır olması gerekenler.',
  adimlar: [
    {
      tur: 'cagir', id: 'santiye-sefi', baslik: 'Sahada senin gözün kim olacak?', terimler: ['santiye-sefi'],
      durumMetni: 'Ruhsat elinde. Ama sen inşaattan anlamıyorsun. Her gün işe bakacak, çizimi okuyacak ve denetçiye haber verecek biri lazım.',
      soru: 'Kiminle anlaşırsın?',
      secenekler: [
        { usta: 'kalipci', dogru: false, cevap: '“Abi ben bakarım da, kendi işimi kendim mi denetleyeyim? Ne desem inanacaksın o zaman.”' },
        { usta: 'sef', dogru: true, cevap: '“Yarın işyeri teslim tutanağını imzalarız. Siz, ben ve denetim firması. Her betondan önce denetçiye ben haber veririm, şantiye defterini de ben tutarım.”' },
        { usta: 'boyaci', dogru: false, cevap: '“Şantiye şefi mi? Ben şefliği evde hanıma bıraktım abi. En son ben gelirim, boya yapar giderim.”' },
        { usta: 'duvarci', dogru: false, cevap: '“Ben tuğladan anlarım. Demirin çapını sorarsan yanındakine bakarım.”' },
      ],
      dogruEtki: { kalemler: [{ fiyat: 'santiyeSefi', miktar: 12 }], gun: 2 },
      ders: 'Şantiye şefi mimar, mühendis ya da teknikerdir; ruhsattan iskâna kadar işin başında durur. Kendi evini yapanlar için zorunlu olup olmadığını kaynaklar farklı söylüyor, belediyene sor. Ama inşaat bilmiyorsan şefsiz başlama.',
      dayanak: 'Yapı Müteahhitleri Yönetmeliği ve Şantiye Şefleri Hakkında Yönetmelik (RG 2 Mart 2019, 30702).',
    },
    {
      tur: 'sirala', id: 'ise-baslama-sirasi', baslik: 'İlk kazma vurulmadan önce', terimler: ['sgk-dosyasi'],
      soru: 'İşleri sıraya koy.',
      ogeler: [
        { id: 'ruhsat', metin: 'Yapı ruhsatı', neden: 'SGK dosyası ruhsatla açılır.' },
        { id: 'dosya', metin: 'SGK’da inşaat için işyeri dosyası', neden: 'İşçiyi üstüne yazacağın dosya bu.' },
        { id: 'giris', metin: 'İşçilerin sigorta girişi', neden: 'Çalışmaya başlamadan yapılır.' },
        { id: 'egitim', metin: 'İlk sabah: iş güvenliği anlatımı, baret, ayakkabı', neden: 'İşçi tehlikeyi bilmeden sahaya girmez.' },
        { id: 'kazi', metin: 'Kepçe çalışır', neden: 'Hepsi tamamsa iş başlar.' },
      ],
      ders: 'Sen artık işverensin. Sigorta girişi olmayan kişi şantiye kapısından içeri girmez; “bir günlüğüne geldi” diye bir istisna yok.',
      etki: { gun: 3 },
    },
    {
      tur: 'isaretle', id: 'santiye-kurulum', baslik: 'Şantiyeyi kur', usta: 'sef', terimler: ['is-guvenligi'],
      durumMetni: 'Murat Bey elinde listeyle geldi: “Hangileri işçi gelmeden önce hazır olsun?”',
      soru: 'İlk gün hazır olması gerekenleri işaretle.',
      maddeler: [
        { id: 'cevirme', metin: 'Arsanın çevresine kapalı çit', isaretlenmeli: true, aciklama: 'Mahallenin çocuğu çukura düşerse sorumlusu sensin.', kacirma: { hata: 'guvenlik', ek: { ad: 'Acele yapılan çevirme', tutar: 12_000 } } },
        { id: 'tabela', metin: 'Ruhsat bilgilerini gösteren tabela', isaretlenmeli: true, aciklama: 'İşi kimin yaptığı ve ruhsat numarası dışarıdan okunur.', kacirma: { hata: 'guvenlik' } },
        { id: 'proje', metin: 'Ruhsatın ve projelerin şantiyede bir kopyası', isaretlenmeli: true, aciklama: 'Kanun, ruhsat ve eklerinin iş yerinde bulunmasını ister. Usta da çizime bakmadan demir bağlayamaz.', kacirma: { hata: 'guvenlik' } },
        { id: 'baret', metin: 'Baret, iş ayakkabısı, ilk yardım dolabı', isaretlenmeli: true, aciklama: 'İlk gün kazası da kazadır.', kacirma: { hata: 'guvenlik' } },
        { id: 'su', metin: 'Geçici elektrik ve su', isaretlenmeli: true, aciklama: 'Beton sulanacak, makineler çalışacak.', kacirma: { gun: 3 } },
        { id: 'fayans', metin: 'Fayansların hepsi', isaretlenmeli: false, aciklama: 'Fayansa daha aylar var. Kırılır, çalınır, para bağlar.' },
        { id: 'cimento', metin: 'Bahçeye yığılmış yüz torba çimento', isaretlenmeli: false, aciklama: 'Çimento açıkta nem alıp taşlaşır. Gerektiğinde alınır, kuru yerde tutulur.' },
      ],
      ders: 'Şantiye düzeni para kazandırır: malzeme çalınmaz, iş kazası azalır, denetçi güvenir.',
      dayanak: 'İmar Kanunu madde 29: ruhsat ve ekleri yapı yerinde bulundurulur.',
      hikaye: { metin: 'Boş bir mahallede ev yaptıran biri bekçi tutmamayı göze almış ve şansı yaver gitmiş. Yine de uyarıyor: açıkta duran demirle birlikte moralin ve hevesin de çalınabilir.', kaynak: 'Ekşi Şeyler, bir ev yapım günlüğü' },
      etki: { kalemler: [{ fiyat: 'santiyeKurulum', miktar: 1 }, { fiyat: 'santiyeElektrik', miktar: 1 }, { fiyat: 'isGuvenligi', miktar: 1 }, { fiyat: 'insaatSigortasi', miktar: 1 }], gun: 4 },
    },
    {
      tur: 'bilgi', id: 'odeme-kurali', baslik: 'Teklif nasıl alınır, para nasıl ödenir?', terimler: ['hakedis', 'myk'],
      metin: [
        'Her iş için en az üç teklif al. Üçüne de aynı kâğıdı ver: kaç metrekare, malzeme kimden, KDV dahil mi, ne kadar sürecek.',
        'Fiyatı en düşük olana değil, işini gördüğün ustaya ver. Son yaptığı iki evi sor, git bak, ev sahibiyle konuş.',
        'Parayı işin aşamalarına böl. Küçük bir başlangıç, iş ilerledikçe ara ödemeler ve sona kalan bir pay. Buna hakediş denir.',
        'Mesleki yeterlilik belgesini iste. Kalıpçı, demirci, duvarcı, sıvacı ve boyacı belgesiz çalıştırılamaz, ceza çalıştırana yazılır.',
      ],
      onemli: 'Ev yaptıranların en çok anlattığı hikâye aynı: “Parayı peşin verdim, usta başka işe gitti.”',
    },
    {
      tur: 'konusma', id: 'metrekare-tuzagi', baslik: 'Hangisi ucuz?', usta: 'sef', terimler: ['goturu'],
      durumMetni: 'Murat Bey iki kalıpçının kâğıdını yan yana koydu.',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Birincisi metrekaresine 2.200 lira yazmış, ikincisi 1.500. İkisi de aynı ev için. Hangisini arayayım?”',
          secenekler: [
            { id: 'ucuz', metin: 'Belli, 1.500 diyeni ara.', cevap: '“Aradım. ‘400 metrekare ölçtüm, 600.000 lira’ dedi. Öteki 220 metrekareden 484.000 istiyormuş.”', kalite: 'kotu', etki: { hata: 'birimFiyat' } },
            { id: 'olcu', metin: 'Kaç metrekare ölçmüşler, ona bakalım.', cevap: '“Güzel soru. Birincisi evin alanını yazmış, 220. İkincisi betona değen bütün kalıbı ölçmüş, 400.”', kalite: 'iyi', sonraki: 'b' },
            { id: 'orta', metin: 'İkisinin ortasını teklif edelim.', cevap: '“Neyin ortasını? Biri elma satıyor, öteki armut. Ölçüleri de farklı: 220 ve 400 metrekare.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Yani biri 2.200 çarpı 220, öteki 1.500 çarpı 400. Anlaşırsak sözleşmeye ne yazalım?”',
          secenekler: [
            { id: 'toplam', metin: 'Birincisi 484.000, ikincisi 600.000 eder. “Projedeki bütün kalıp, şu paraya” diye toplamı yazalım.', cevap: '“Oldu. Buna götürü fiyat denir. Sonradan metre çekip para isteyen çıkmaz.”', kalite: 'iyi' },
            { id: 'birim', metin: 'Metrekare fiyatını yazalım yeter, iş bitince ölçeriz.', cevap: '“Metreyi kim tutacak? Usta tutarsa ev her ölçüşte biraz büyür.”', kalite: 'kotu', etki: { hata: 'birimFiyat' } },
          ],
        },
      },
      ders: 'Ustalar aynı işi farklı ölçer. Kimi evin alanını, kimi beton dökülen yeri, kimi kalıbın bütün yüzünü sayar. Metrekare fiyatına değil toplama bak. Sözleşmeye hem ölçüyü hem toplam tutarı yaz.',
      dayanak: 'Resmî birim fiyat tarifi kalıbı, betona değen yüzünden ölçer. Piyasada evin alanı üzerinden konuşan da çoktur.',
      hikaye: { metin: '2022’de villasını yaptıran biri sıva için iki ustaya ölçü aldırmış. Biri 30 liradan 1.050 metrekare, öteki 18 liradan 2.500 metrekare hesaplamış. Ucuz görünen teklif 13.500 lira daha pahalıymış.', kaynak: 'Ekşi Şeyler, 2022 villa maliyeti yazısı' },
    },
    {
      tur: 'konusma', id: 'sozlesme', baslik: '“Söz namustur”', usta: 'kalipci', terimler: ['sozlesme'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Sözleşme mi? Abi biz otuz yıldır tokalaşırız. Söz namustur. Kâğıt istersen bana güvenmiyorsun demektir.”',
          secenekler: [
            { id: 'sikis', metin: 'Haklısın, el sıkışalım.', cevap: '“Hah şöyle. Kâğıt avukat işi.”', kalite: 'kotu', etki: { bayrak: 'sozlesmesiz', hata: 'sozlesmesiz', guven: 3 } },
            { id: 'ikimiz', metin: 'Sana güveniyorum, hafızama güvenmiyorum. Kâğıt ikimizi de korur.', cevap: '“…Güzel laf ettin. Bana da geçen ay eksik ödediler, kâğıt olsa ödeyemezlerdi.”', kalite: 'iyi', etki: { guven: 4 }, sonraki: 'b' },
            { id: 'emir', metin: 'Kâğıt yoksa iş de yok. Uzatma.', cevap: '“Ooo, daha başlamadan ağzımızın tadı kaçtı.”', kalite: 'idare', etki: { guven: -5 }, sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Yaz bakalım. Ne yazıyoruz?”',
          secenekler: [
            { id: 'kisa', metin: '“Kaba inşaat yapılacak” yaz, imzala.', cevap: '“Kısa, güzel.” Merdiven ne olacak, kimse sormadı.', kalite: 'kotu', etki: { bayrak: 'sozlesmesiz', hata: 'sozlesmesiz' } },
            { id: 'tam', metin: 'Yapılacak işler tek tek, merdiven dahil. Fiyat, süre, ödeme günleri, gecikme cezası. Ek iş ancak yazılı onayla.', cevap: '“Vallahi avukattan iyi yazdın. Tamam, altına imza atarım.”', kalite: 'iyi' },
          ],
        },
      },
      ders: 'Sözleşmede şunlar olur: tek tek yapılacak işler, malzeme kimden, fiyat, süre, ödeme aşamaları, gecikme cezası ve garanti. “Ek iş yalnız yazılı onayla” cümlesini unutma.',
    },
    {
      tur: 'konusma', id: 'sigorta', baslik: 'İki yeğen', usta: 'kalipci',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi ekipte iki yeğen var, daha genç çocuklar. Onlara sigorta yapmayalım, yevmiyeden düşerim, sana da ucuza gelir.”',
          secenekler: [
            { id: 'olur', metin: 'Olur, birkaç gün çalışacaklar zaten.', cevap: '“Yaşa abi. Denetim gelirse misafir deriz.”', kalite: 'kotu', etki: { bayrak: 'sigortasiz', hata: 'sigortasiz', guven: 3 } },
            { id: 'olmaz', metin: 'Yeğenin iskeleden düşse hastanede ne diyeceğiz? Sigortasız kimse girmez.', cevap: '“…Doğru diyorsun. Bir çocuğun başına bir şey gelse ablamın yüzüne bakamam. Kimliklerini yarın getiriyorum.”', kalite: 'iyi', etki: { guven: 3 } },
            { id: 'fiyat', metin: 'Ne kadar düşersin?', cevap: '“Adam başı günde üç beş yüz lira.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Ne dersin, anlaştık mı?”',
          secenekler: [
            { id: 'yok', metin: 'O paraya değmez. Kaza olursa bütün masraf işverene, yani bana kalır.', cevap: '“Hesabı benden iyi yaptın. Sigortalarını yaptırıyoruz.”', kalite: 'iyi' },
            { id: 'tamam', metin: 'Tamam, anlaştık.', cevap: '“Hayırlı olsun.”', kalite: 'kotu', etki: { bayrak: 'sigortasiz', hata: 'sigortasiz' } },
          ],
        },
      },
      ders: 'İnşaat, iş kazasının en çok olduğu işlerden. Sigortasız işçi yaralanırsa SGK masrafını ve tazminatı işverenden ister. Bu evde işveren sensin.',
    },
    {
      tur: 'konusma', id: 'komsu', baslik: 'Hatice Teyze kapıda', usta: 'komsu',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Evladım hayırlı olsun. Yalnız siz burayı kazınca benim duvara bir şey olmasın? Kırk yıllık ev.”',
          secenekler: [
            { id: 'birsey', metin: 'Bir şey olmaz teyze, merak etme.', cevap: '“İnşallah evladım… inşallah.” Duvara uzun uzun baktı.', kalite: 'kotu', etki: { bayrak: 'komsu-foto', hata: 'komsu' } },
            { id: 'foto', metin: 'Gel birlikte duvarına bakalım. Şimdiki hâlinin fotoğrafını çekip ikimiz imzalayalım.', cevap: '“Bak şu köşede eski bir çatlak var, 99 depreminden. Onu da çek. Aferin sana. Çay koyuyorum.”', kalite: 'iyi', etki: { guven: 2 } },
            { id: 'sigorta', metin: 'İnşaat sigortam var, bir şey olursa öder.', cevap: '“Eski çatlağa da öder mi evladım? Hangisi eski hangisi yeni, kim bilecek?”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Benim gözüm görmüyor zaten, sen yaz bir yere.”',
          secenekler: [
            { id: 'cek', metin: 'Haklısın. Fotoğrafını çekiyorum, tarihiyle beraber imzalıyoruz.', cevap: '“Hah, şimdi içim rahat etti.”', kalite: 'iyi' },
            { id: 'gec', metin: 'Sonra bakarız teyze.', cevap: '“Sonra dediğin kazıdan sonra oluyor evladım.”', kalite: 'kotu', etki: { bayrak: 'komsu-foto', hata: 'komsu' } },
          ],
        },
      },
      ders: 'Kazıdan önce komşu yapıların bugünkü hâli fotoğraflanır, komşuyla birlikte imzalanır. Eski çatlak sana yazılmaz, yenisi varsa da saklanmaz. Üstelik komşu düşman değil, bekçi olur.',
    },
  ],
};
