import type { Bolum } from '../../domain/types';

export const tesisat: Bolum = {
  id: 'tesisat', ad: 'Elektrik ve su boruları', kisa: 'Tesisat',
  ozet: 'Duvarların içinde kalacak her şey şimdi yerleşir.',
  adimlar: [
    {
      tur: 'cagir', id: 'tesisatci-cagir', baslik: 'Sıvadan önce kim?', terimler: ['sivaya-hazir'],
      durumMetni: 'Duvarlar çıplak tuğla. Çatı kapandı, içerisi kuru. Akrabalar soruyor: “Ne zaman boyanıyor?”',
      soru: 'Sıradaki usta kim?',
      secenekler: [
        { usta: 'sivaci', dogru: false, cevap: '“Sıvayı bugün atarım. Yarın da tesisatçı gelir hepsini kırar, sonra beni yine çağırırsın. İki kere para kazanırım, bana uyar.”' },
        { usta: 'boyaci', dogru: false, cevap: '“Abi daha sıva yok, ben neyi boyayayım? Tuğlayı mı? Moda diyorsan boyarım da…”' },
        { usta: 'tesisatci', dogru: true, cevap: '“Tam vakti. Banyonun, mutfağın su ve gider yerlerini duvara çizelim. Sen klozetin yerinden emin misin, sonra oynamaz.”' },
        { usta: 'fayansci', dogru: false, cevap: '“Fayansı tuğlaya mı yapıştırayım? Arkasında boru yok, sıva yok. Beni üç ay sonra ara.”' },
      ],
      dogruEtki: { gun: 1 },
      ders: 'Su, gider, ısıtma ve elektrik boruları duvar çıplakken döşenir. Çatı, dolgu duvarlar, kapı ve pencere kasaları ve tesisatın altyapısı bitince yapı “sıvaya hazır” sayılır; denetçi o aşamayı ayrı kontrol eder.',
      dayanak: 'Yapı Denetimi Uygulama Yönetmeliği (2008) madde 6 ve 27.',
    },
    {
      tur: 'teklif', id: 'tesisat-teklif', baslik: 'Su ve ısıtma işi', usta: 'tesisatci', terimler: ['pis-su-egimi', 'kolektor'],
      durumMetni: 'Temiz su, pis su ve yerden ısıtma boruları. 220 m² ev, iki banyo, bir tuvalet, bir mutfak. Boru ve malzeme dahil.',
      kalemler: [{ fiyat: 'mekanik', miktar: 220 }],
      teklifler: [
        { id: 'halil', ad: 'Halil Usta', carpan: 1, gun: 10, soz: 'Boruların markasını sözleşmeye yazarım. Bitince basınç testini gözünün önünde yaparım.', referans: 'İki ev sahibiyle konuştun, ikisi de “hiç kaçak olmadı” dedi.', belgeli: true, huy: 'saglam', enCokIndirim: 0.07 },
        { id: 'kardesler', ad: 'Kardeşler Tesisat', carpan: 0.83, gun: 7, soz: 'Terazi melerazi uğraştırma bizi abi, su yolunu bulur.', referans: 'Bir müşterisinin gideri iki kez tıkanmış.', belgeli: true, huy: 'ozensiz', enCokIndirim: 0.1 },
        { id: 'selim', ad: 'Selim', carpan: 0.75, gun: 8, soz: 'Malzemeyi toptancıdan alacağım, parayı bugün gönder, yarın borular burada.', referans: 'Dükkânı yok, kartvizitindeki adres bir berber.', belgeli: false, huy: 'kacar', enCokIndirim: 0.12 },
      ],
      ozensizBayrak: 'ters-egim',
      ders: 'Malzemeyi ustaya aldırıyorsan markayı ve modeli sözleşmeye yaz, faturayı iste. Pis su borusu metrede 1–2 santim aşağı eğimle gider. Bu eğim terazide görünür, gözle görünmez.',
    },
    {
      tur: 'konusma', id: 'kiris-delme', baslik: 'Kısa yol', usta: 'tesisatci',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi gider borusu tam kirişe denk geldi. Etrafından dolaşırsam iki dirsek fazla. Kirişten bir delik açıp geçeyim mi?”',
          secenekler: [
            { id: 'del', metin: 'Bir delikten ne olacak, geç.', cevap: '“Karotçu yarım saatte açar.” İçinden iki etriye kesildi.', kalite: 'kotu', etki: { bayrak: 'kiris-delik', hata: 'kirisDelik' } },
            { id: 'dolas', metin: 'Kolon ve kirişe dokunulmaz. Dolaş, dirsek parası benden.', cevap: '“Ben de öyle demeni bekliyordum. Bazıları ‘del’ diyor da.”', kalite: 'iyi', etki: { ek: { ad: 'Ek boru ve dirsek', tutar: 1_800 }, guven: 2 } },
            { id: 'muhendis', metin: 'Önce mühendise soralım, belki uygundur.', cevap: '“Orhan Bey ‘hesapsız delik olmaz, dolaşın’ dedi.”', kalite: 'iyi', etki: { ek: { ad: 'Ek boru ve dirsek', tutar: 1_800 }, gun: 1 } },
          ],
        },
      },
      ders: 'Kolon, kiriş ve perde beton taşıyıcıdır. Delmek, kanal açmak, demirini kesmek yasaktır. Zorunlu bir geçiş varsa yeri projede baştan ayrılır.',
    },
    {
      tur: 'isaretle', id: 'elektrik-kontrol', baslik: 'Onur’un tesisatı', usta: 'elektrikci', terimler: ['kacak-akim', 'sigorta-panosu'],
      durumMetni: 'Onur boruları, kabloları ve panoyu yerleştirdi: “Sıvacı gelmeden bir bak abi, unuttuğum varsa söyle.”',
      soru: 'Hangileri düzeltilmeli?',
      maddeler: [
        { id: 'toprak', metin: 'Banyo prizine topraklama kablosu çekilmemiş', isaretlenmeli: true, aciklama: 'Islak yerde topraksız priz öldürür.', kacirma: { bayrak: 'elektrik-hata', hata: 'elektrik' } },
        { id: 'role', metin: 'Panoda kaçak akım rölesi yok', isaretlenmeli: true, aciklama: 'Röle, elektrik insana kaçtığı anda hattı keser.', kacirma: { bayrak: 'elektrik-hata', hata: 'elektrik' } },
        { id: 'ciplak', metin: 'Koridorda kablo borusuz, doğrudan sıva altında kalacak', isaretlenmeli: true, aciklama: 'Kablo boru içinde olur. Yoksa ne değiştirilebilir ne korunur.', kacirma: { bayrak: 'elektrik-hata', hata: 'elektrik' } },
        { id: 'firin', metin: 'Fırın ve kombi için ayrı hatlar çekilmiş', isaretlenmeli: false, aciklama: 'Güçlü cihazların hattı ayrı olur.' },
        { id: 'dik', metin: 'Borular duvarda çapraz değil, dik ve yatay gidiyor', isaretlenmeli: false, aciklama: 'Sonradan matkapla delmemek için doğru olan bu.' },
        { id: 'yedek', metin: 'Bahçe ve garaj için boş yedek boru bırakılmış', isaretlenmeli: false, aciklama: 'Akıllıca. Sonra duvar kırmazsın.' },
      ],
      ders: 'Elektrik proje ile yapılır ve sonunda dağıtım şirketi kontrol eder. Priz sayısını eşya planına göre çoğalt: tesisat aşamasında bir priz ucuz, boyadan sonra bir priz pahalıdır.',
      etki: { kalemler: [{ fiyat: 'elektrik', miktar: 220 }], gun: 8 },
    },
    {
      tur: 'bilgi', id: 'dogalgaz', baslik: 'Gaz işini herkes yapamaz', terimler: ['yetkili-gaz-firmasi'],
      metin: [
        'Doğalgaz tesisatını yalnız gaz dağıtım şirketinin yetkilendirdiği firma yapar. Firma projeyi çizer, şirket onaylar, tesisat bitince şirket gelip test eder.',
        'Kombinin yeri, bacası ve havalandırması projede bellidir. “Sen döşe, sonra onaylatırız” diyen ustaya yol ver.',
      ],
      etki: { kalemler: [{ fiyat: 'dogalgaz', miktar: 1 }, { fiyat: 'kombi', miktar: 1 }], gun: 3 },
    },
    {
      tur: 'konusma', id: 'basinc-testi', baslik: 'Test etmesek?', usta: 'tesisatci', terimler: ['basinc-testi'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Borular bitti abi. Basınç testi yarım gün alır, sıvacı kapıda bekliyor. Yeni boru bu, kaçırmaz. Geçelim mi?”',
          secenekler: [
            { id: 'gec', metin: 'Sıvacı beklemesin, geç.', cevap: '“Tamam, topluyorum aletleri.”', kalite: 'kotu', etki: { bayrak: 'testsiz', hata: 'basincTesti' } },
            { id: 'test', metin: 'Sözleşmede yazıyor: test edilmeden duvar kapanmaz, ödeme de yapılmaz.', cevap: '“Manometreyi bağladım. Akşam bakacağız, ibre düşmediyse kapatırız.” İbre düşmedi.', kalite: 'iyi', etki: { gun: 1, guven: 1 } },
            { id: 'kac', metin: 'Kaçırırsa kim ödeyecek?', cevap: '“E… kırarız, onarırız. Boru benden, sıva senden.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Hadi yapalım mı testi?”',
          secenekler: [
            { id: 'yap', metin: 'Yapalım. Gideri de tıkayıp suyla dolduralım, orayı da görelim.', cevap: '“İkisini de yapıyorum. Tutanağını da şef yazar.”', kalite: 'iyi', etki: { gun: 1 } },
            { id: 'yok', metin: 'Yok, kapatalım.', cevap: '“Hayırlısı.”', kalite: 'kotu', etki: { bayrak: 'testsiz', hata: 'basincTesti' } },
          ],
        },
      },
      ders: 'Temiz su borusu basınçla, pis su borusu suyla doldurularak denenir. İkisi de sıvadan önce yapılır ve tutanağı tutulur.',
      dayanak: 'Yapı Denetimi Uygulama Yönetmeliği (2008): hidrolik basınç ve sızdırmazlık testleri.',
    },
    {
      tur: 'konusma', id: 'fotograf', baslik: 'Duvar kapanmadan', usta: 'elektrikci',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi yarın sıva başlıyor, bütün borular duvarın içinde kalacak. Başka bir isteğin var mı?”',
          secenekler: [
            { id: 'yok', metin: 'Yok, eline sağlık.', cevap: '“Sağ ol abi.” Boruların nereden geçtiğini bilen tek kişi Onur, o da başka şehre gidiyor.', kalite: 'kotu', etki: { bayrak: 'fotografsiz', hata: 'fotograf' } },
            { id: 'cek', metin: 'Var. Her duvarın önüne metre koyup fotoğrafını çekelim.', cevap: '“Ooo, bunu yapan ev sahibi az. Beş yıl sonra dolap asarken beni hayırla anarsın.”', kalite: 'iyi', etki: { guven: 1 } },
          ],
        },
      },
      ders: 'Bütün duvarları ve zeminleri, metre görünecek şekilde fotoğrafla ya da videoya al. Dosyayı ev bittikten sonra da sakla. Yıllar sonra perde rayı takarken bile lazım olur.',
    },
  ],
};
