import type { Bolum } from '../../domain/types';

export const inceIsler: Bolum = {
  id: 'ince-isler', ad: 'Fayans, boya ve parke', kisa: 'İnce işler',
  ozet: 'Herkesin gördüğü bölüm. Altındaki iş iyiyse kolay geçer.',
  adimlar: [
    {
      tur: 'sirala', id: 'ince-sira', baslik: 'Kim kimin işini bozar?', terimler: ['ince-insaat'],
      soru: 'Hangi sırayla gidersen usta ustanın işini bozmaz?',
      ogeler: [
        { id: 'yalitim', metin: 'Banyo su yalıtımı', neden: 'Fayansın altında kalacak.' },
        { id: 'fayans', metin: 'Fayans ve seramik', neden: 'Kesim tozu ve harç en kirli iş, önce o biter.' },
        { id: 'boya', metin: 'Astar ve ilk kat boya', neden: 'Yer henüz parkesiz, damlarsa sorun değil.' },
        { id: 'parke', metin: 'Laminat parke', neden: 'Toz ve su işleri bittikten sonra.' },
        { id: 'son', metin: 'Süpürgelik ve son kat boya', neden: 'Çizikler ve izler en sonda kapanır.' },
      ],
      ders: 'Kural basit: ıslak ve kirli iş önce, temiz ve kuru iş sonra. Mutfak dolabı ve iç kapılar ilk kat boyadan sonra, son kattan önce gelir.',
    },
    {
      tur: 'konusma', id: 'banyo-yalitim', baslik: 'Fayans su geçirmez ki', usta: 'fayansci', terimler: ['surme-yalitim'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi banyoya o sürme yalıtımı sürmek bir gün kuruma ister. Fayans zaten su geçirmez, direkt döşeyeyim.”',
          secenekler: [
            { id: 'dose', metin: 'Doğru, fayans su geçirmez.', cevap: '“Akşama bitti bile.”', kalite: 'kotu', etki: { bayrak: 'banyo-sizinti', hata: 'banyoYalitim' } },
            { id: 'sur', metin: 'Fayans geçirmez, aradaki derz geçirir. İki kat sür, köşelere bant koy, duş duvarında yukarı çık.', cevap: '“Tamam abi, dersini çalışmışsın. Sürüyorum.”', kalite: 'iyi', etki: { kalemler: [{ fiyat: 'banyoYalitim', miktar: 1 }], gun: 2, guven: 1 } },
          ],
        },
      },
      ders: 'Fayansın arasındaki dolguya derz denir ve zamanla su geçirir. Suyu altındaki sürme yalıtım tutar. Kuruyunca gideri tıkayıp zemine su doldur, bir gün bekle, alt katın tavanına bak.',
    },
    {
      tur: 'teklif', id: 'fayans-teklif', baslik: 'Fayans işi', usta: 'fayansci', terimler: ['derz'],
      durumMetni: 'Banyolar, tuvalet ve mutfak için toplam 90 m² fayans ve seramik. Lavabo, klozet, duş ve bataryalar da bu aşamada alınıyor.',
      kalemler: [{ fiyat: 'fayans', miktar: 90 }, { fiyat: 'vitrifiye', miktar: 1 }],
      teklifler: [
        { id: 'nuri', ad: 'Nuri Usta', carpan: 1, gun: 9, soz: 'Önce kuru dizerim, kesik parça göze batmayan köşeye gelsin. Yapıştırıcıyı arkaya tam yayarım.', referans: 'Yaptığı banyoda fayanslara vurdun, hepsi tok ses verdi.', belgeli: true, huy: 'saglam', enCokIndirim: 0.07 },
        { id: 'gece', ad: 'Ekspres Fayans', carpan: 0.84, gun: 6, soz: 'Yapıştırıcıyı beş nokta koyarız, hızlı gider.', referans: 'Bir mutfakta iki fayansı düşmüş.', belgeli: true, huy: 'ozensiz', enCokIndirim: 0.1 },
      ],
      ozensizBayrak: 'fayans-kopuk',
      ders: 'Fayansın arkası yapıştırıcıyla tam dolmalı. Beş nokta konan fayansın arkasında boşluk kalır, vurunca tık diye ses gelir ve bir gün kırılır. Zeminde su gidere doğru akmalı, bir bardak su döküp bak.',
    },
    {
      tur: 'cagir', id: 'boyaci-cagir', baslik: 'Nihayet o gün', terimler: ['astar'],
      durumMetni: 'Sıva kurudu, fayans bitti. Zemin şap hâlinde, parke henüz döşenmedi.',
      soru: 'Şimdi kimi çağırırsın?',
      secenekler: [
        { usta: 'parkeci', dogru: false, cevap: '“Döşerim ama üstünden boyacı geçecek. Tavandan damlayan boya parkeye yapışınca beni aramayın.”' },
        { usta: 'boyaci', dogru: true, cevap: '“Hah! Sonunda boyayacak bir şey var! Önce astar, sonra iki kat. Son katı parke bitince gelir atarım.”' },
        { usta: 'elektrikci', dogru: false, cevap: '“Priz kapaklarını boyadan sonra takarım abi. Şimdi takarsam hepsi beyaz olur.”' },
        { usta: 'cepheci', dogru: false, cevap: '“Bizim iş bitti abi, dışarısı tamam. İçerisi sıcakmış ama, çay var mı?”' },
      ],
      dogruEtki: { kalemler: [{ fiyat: 'boya', miktar: 670 }], gun: 9 },
      ders: 'Boya kuru sıvaya sürülür. Islak duvara sürülen boya kabarır. Astar, duvarın boyayı emmesini dengeler; “astarsız iki kat atarım” diyen usta üçüncü katı sana ödetir.',
    },
    {
      tur: 'konusma', id: 'parke-nem', baslik: 'Kurumuş gibi duruyor', usta: 'parkeci', terimler: ['nem-olcumu', 'silte'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Şapa elimi sürdüm, kupkuru. Parkeler arabada, bugün başlarım.”',
          secenekler: [
            { id: 'basla', metin: 'Kuruysa başla.', cevap: '“Akşama salon hazır.”', kalite: 'kotu', etki: { bayrak: 'nemli-parke', hata: 'nemliParke' } },
            { id: 'olc', metin: 'Elle olmaz, cihazla ölç. Yerden ısıtma var, sınır daha düşük.', cevap: '“Ölçtüm… içi hâlâ nemliymiş. Bir hafta daha havalandırıp ısıtmayı kademeli açalım, yeniden ölçerim.”', kalite: 'iyi', etki: { ek: { ad: 'Şap nem ölçümü', tutar: 3_000 }, gun: 8, guven: 1 } },
            { id: 'kac', metin: 'Şap döküleli kaç gün oldu, yeter mi?', cevap: '“Bir buçuk ay oluyor. Ama gün değil, nem önemli diyorlar.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Arabada cihaz var aslında. Ölçeyim mi?”',
          secenekler: [
            { id: 'olc2', metin: 'Ölç tabii, birkaç odadan ayrı ayrı.', cevap: '“Banyoya yakın oda nemli çıktı. Bir hafta daha bekleyelim.”', kalite: 'iyi', etki: { ek: { ad: 'Şap nem ölçümü', tutar: 3_000 }, gun: 8 } },
            { id: 'olcme', metin: 'Boş ver, döşe.', cevap: '“Sen bilirsin abi, garanti yazmıyorum ama.”', kalite: 'kotu', etki: { bayrak: 'nemli-parke', hata: 'nemliParke' } },
          ],
        },
      },
      ders: 'Şapın yüzü önce kurur, içi en son. Parkeci şaptan küçük bir parça alıp özel cihazla (CM) nemini ölçer. Çimentolu şapta yaygın sınır yüzde 2, yerden ısıtmalıda yüzde 1,8’dir; parke üreticisinin talimatı geçerlidir.',
      dayanak: 'Yaygın uygulama; kesin sınırı parke üreticisi yazar.',
    },
    {
      tur: 'konusma', id: 'parke-silte', baslik: 'Bulut gibi şilte', usta: 'parkeci', terimler: ['silte'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Parkenin altına en kalın şilteyi getirdim abi. Bulut gibi, ses de geçirmez. Öbürü incecik bir şey, para etmez.”',
          secenekler: [
            { id: 'kalin', metin: 'Kalın olsun, ayağımız rahat etsin.', cevap: '“Terliğe gerek kalmayacak.” Kışın en çok terlik satılan ev bu olacak.', kalite: 'kotu', etki: { bayrak: 'kalin-silte', hata: 'kalinSilte' } },
            { id: 'ince', metin: 'Altta yerden ısıtma var. Paketinde “yerden ısıtmaya uygundur” yazanı getir, parkesi de öyle olsun.', cevap: '“Doğru ya, sıcağı yere hapsedecektim. Uygun olanı getiriyorum.”', kalite: 'iyi', etki: { ek: { ad: 'Yerden ısıtmaya uygun şilte', tutar: 2_500 }, guven: 1 } },
            { id: 'fark', metin: 'Kalınla incenin farkı ne?', cevap: '“Kalın olan sesi de ısıyı da daha çok tutuyor.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Isıyı tutması iyi bir şey, değil mi?”',
          secenekler: [
            { id: 'yerden', metin: 'Bizde ısı yerden geliyor, tutarsa aşağıda kalır. Isıtmaya uygun olanı ser.', cevap: '“Şimdi jeton düştü.”', kalite: 'iyi', etki: { ek: { ad: 'Yerden ısıtmaya uygun şilte', tutar: 2_500 } } },
            { id: 'iyi', metin: 'İyi tabii, ser.', cevap: '“Seriyorum.”', kalite: 'kotu', etki: { bayrak: 'kalin-silte', hata: 'kalinSilte' } },
          ],
        },
      },
      ders: 'Yerden ısıtmalı evde hem parkenin hem şiltenin paketinde “yerden ısıtmaya uygundur” yazmalı. Üreticiler ikisinin toplam ısı direnci için çoğunlukla 0,15 sınırını verir; kalın bir şilte bunu tek başına doldurabilir.',
      dayanak: 'Parke ve şilte üreticilerinin döşeme talimatları.',
      hikaye: { metin: 'Yerden ısıtmalı bir evde parkeciler sıradan şilte sermiş. Ev sahibi hepsini söktürüp parke satıcısının önerdiği şilteyi serdirmiş.', kaynak: 'Donanım Haber forumu' },
    },
    {
      tur: 'siparis', id: 'parke', baslik: 'Parke siparişi',
      durumMetni: 'Odalar, salon ve koridor toplam 140 m². Aynı kamyonla iç kapılar, dış kapı, mutfak dolabı ve merdiven kaplaması da geliyor.',
      soru: 'Kaç metrekare parke istersin?',
      ipucu: 'Kenar kesimleri için yüzde 7–8 pay: 140 × 1,07.',
      birim: 'm²', fiyat: 'parke', dogru: 150, alt: 148, ust: 156, artis: 2, baslangic: 130,
      tamMetni: 'Emre son parçayı kapı eşiğine oturttu. Bir paket yedek kaldı, onu sakla: aynı renk beş yıl sonra bulunmaz.',
      eksikMetni: 'Koridorun yarısı açık kaldı. Aynı partiden parke bulmak bir hafta sürdü, tonu da biraz farklı.',
      fazlaMetni: 'Paketler arttı. Açılmamış paketi bayi geri alabilir, almadan önce sormayı öğrendin.',
      ekEtki: { kalemler: [{ fiyat: 'icKapi', miktar: 10 }, { fiyat: 'celikKapi', miktar: 1 }, { fiyat: 'mutfak', miktar: 6 }, { fiyat: 'merdiven', miktar: 1 }], gun: 11 },
    },
    {
      tur: 'konusma', id: 'rotus', baslik: 'Herkes bir yeri çizdi', usta: 'boyaci', terimler: ['rotus'],
      durumMetni: 'Kapılar, dolaplar ve süpürgelikler takıldı. Duvarlarda sekiz dokuz çizik, iki köşede kırık var.',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Ben boyayı teslim ettim abi. Çiziği yapan ben değilim. Gelirim ama yevmiyemi yazarım, küçük iş büyük iş bilmem.”',
          secenekler: [
            { id: 'dahil', metin: 'Son kat ve rötuş fiyatın içindeydi. Listeyi çıkardım, hepsi bir günde biter.', cevap: '“Liste de yapmışsın… Tamam, yarın geliyorum. Çayı demle.”', kalite: 'iyi', etki: { gun: 1 } },
            { id: 'ode', metin: 'Peki, her çağırdığımda yevmiyeni vereyim.', cevap: '“O zaman üç kere gelirim.”', kalite: 'idare', etki: { ek: { ad: 'Rötuş yevmiyeleri', tutar: 9_000 }, gun: 2 } },
            { id: 'kendim', metin: 'Boya bende var, fırçayı ben vururum.', cevap: '“Vur abi, sonra beni ararsın.” Duvar yama yama oldu, baştan boyandı.', kalite: 'kotu', etki: { ek: { ad: 'Yamalı duvarları yeniden boyatma', tutar: 14_000 }, gun: 3 } },
          ],
        },
      },
      ders: 'Kapı, dolap ve priz takılırken duvar mutlaka çizilir. Boyacıyla baştan “son kat ve rötuş dahil” diye anlaş, son ödemeyi ona kadar tut. Bir kutu boya sakla, renk kodunu da bir yere yaz.',
      hikaye: { metin: 'Ev günlüğü tutan biri uyarıyor: rötuş baştan konuşulmazsa üç beş saatlik iş için yevmiyeci aranıyor, istenen fiyat da iş kadar küçük olmuyor.', kaynak: 'Ekşi Şeyler, bir ev yapım günlüğü' },
    },
  ],
};
