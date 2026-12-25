import type { Bolum } from '../../domain/types';

export const karkas: Bolum = {
  id: 'karkas', ad: 'Kolon, kiriş ve döşeme', kisa: 'İskelet',
  ozet: 'Evin iskeleti. Depremde ayakta kalıp kalmayacağı burada belli olur.',
  adimlar: [
    {
      tur: 'bilgi', id: 'karkas-nedir', baslik: 'Evin iskeleti', terimler: ['kolon', 'kiris', 'doseme'],
      metin: [
        'Kolonlar dikey durur ve yükü aşağı indirir. Kirişler kolonları birbirine bağlar. Döşeme, üstünde yürüdüğün beton tablodur; alt katın tavanı, üst katın zemini olur.',
        'Her katta sıra aynıdır: kolon demiri, kalıp, kiriş ve döşeme demiri, tavandan geçecek borular, denetçi, beton, sulama. Sonra üst kat.',
        'Duvarlar bu evde yük taşımaz. Bu yüzden bir duvarı değiştirmek mümkün, bir kolonu kesmek asla.',
      ],
      etki: { gun: 2 },
    },
    {
      tur: 'siparis', id: 'kat-demir', baslik: 'İki katın demiri',
      durumMetni: 'Metrajda iki kat için 4 ton kalın demir (Ø12 ve üstü), 2 ton ince demir (Ø8–Ø10) yazıyor. İnce demiri Murat Bey 2,1 ton olarak sipariş etti; tonu {demir8}. Kalın demir sende.',
      soru: 'Kaç ton kalın demir sipariş edersin?',
      ipucu: 'Yine yüzde 3–5 fire payı: 4 × 1,05.',
      birim: 'ton', fiyat: 'demir12', dogru: 4.2, alt: 4.1, ust: 4.4, artis: 0.1, baslangic: 3.5,
      tamMetni: 'Kamyon kantardan geçti, fişi elinde. Etiketler tamam.',
      eksikMetni: 'Üst kat kirişinde demir bitti. Az miktar için nakliye parası demir parasına yaklaştı.',
      fazlaMetni: 'Artan demir köşede kaldı. Hurdacı kapıyı çalmaya başladı bile.',
      ekEtki: { kalemler: [{ fiyat: 'demir8', miktar: 2.1 }], gun: 2 },
    },
    {
      tur: 'konusma', id: 'kolon-etriye', baslik: 'Kanca 135 derece', usta: 'demirci', terimler: ['etriye', 'kanca', 'siklastirma'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi şu etriye kancalarını 90 derece bükelim. Hem uçlarda sıklaştırma diye tutturmuşlar, bu kadar demire gerek yok. Kolon zaten kalın.”',
          secenekler: [
            { id: 'bukme', metin: 'Demirden de tasarruf olur, yap öyle.', cevap: '“Sen anlayışlı adamsın.” Kimse bakmadan betona gömüldü.', kalite: 'kotu', etki: { bayrak: 'etriye', hata: 'etriye', guven: 3 } },
            { id: 'deprem', metin: 'Depremde kolonu dağılmaktan o etriye koruyor. 135 derece, uçlarda sık. Pazarlığı yok.', cevap: '“Biliyorum da… çok vakit alıyor abi.”', kalite: 'iyi', sonraki: 'b' },
            { id: 'bilmiyorum', metin: 'Ben anlamam. Nermin Hanım’ı arayayım, sen ona anlat.', cevap: '“Yok yok, onu arama!”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Tamam, projedeki gibi bağlarım. Ama bu yarım gün fazla iş. Üstüne 5.000 lira koy.”',
          secenekler: [
            { id: 'koy', metin: 'Tamam, 5.000 veriyorum, yeter ki düzgün olsun.', cevap: '“Allah bereket versin.” Projede zaten yazan işe ikinci kez para verdin.', kalite: 'idare', etki: { ek: { ad: 'Yaşar Usta’ya fazladan ödeme', tutar: 5_000 }, guven: 1 } },
            { id: 'sozlesme', metin: 'Sözleşmede “projeye göre” yazıyor, bu zaten o fiyatın içinde. Ama iş temiz çıkarsa ekibe öğlen benden pide.', cevap: '“Pideyi duydunuz mu çocuklar? 135 büküyoruz!”', kalite: 'iyi', etki: { ek: { ad: 'Ekibe pide', tutar: 2_400 }, guven: 5 } },
            { id: 'vazgec', metin: 'O kadar para vermem. İstersen 90 bük.', cevap: '“Sen öyle diyorsan.”', kalite: 'kotu', etki: { bayrak: 'etriye', hata: 'etriye' } },
          ],
        },
      },
      ders: 'Etriye, kolonun boyuna demirlerini saran halkadır. Ucu 90 derece bükülürse sarsıntıda açılır, beton dağılır. Kolonun alt ve üst ucunda etriyeler sıklaşır, bu bölgeye sarılma bölgesi denir.',
      dayanak: 'Türkiye Bina Deprem Yönetmeliği 2018: 7.2.8 (135° kanca), 7.3.4 (sarılma bölgesi).',
    },
    {
      tur: 'cagir', id: 'doseme-elektrik', baslik: 'Tavan betonundan önce', terimler: ['buat'],
      durumMetni: 'Kalıp kuruldu, döşeme demiri bağlandı. Yarından sonra beton dökülecek ve tavan kapanacak.',
      soru: 'Beton dökülmeden kimin işi var?',
      secenekler: [
        { usta: 'boyaci', dogru: false, cevap: '“Tavanı boyayacakmışım. Abi tavan henüz tahta. Ben neyi boyayayım?”' },
        { usta: 'elektrikci', dogru: true, cevap: '“Lamba yerlerinin kutularını koydum, borularını demirin arasından geçirdim. Kolonların içine girmedim, ağızlarını da bantladım ki beton dolmasın.”' },
        { usta: 'sapci', dogru: false, cevap: '“Şap, evin en son zemin işi. Daha tepemizde gökyüzü var.”' },
        { usta: 'parkeci', dogru: false, cevap: '“Parke mi? Yağmur yağarsa yüzer abi.”' },
      ],
      dogruEtki: { gun: 8 },
      ders: 'Tavandaki lambaların boruları ve kutuları (buat) beton dökülmeden yerleştirilir. Unutulursa döşeme betonu kırılmaz, asma tavan yapmak zorunda kalırsın. Tesisatçı da pis su borularının döşemeden geçeceği yerleri ayırtır.',
    },
    {
      tur: 'isaretle', id: 'kat-denetim', baslik: 'Kat betonundan önce kontrol', usta: 'denetci', terimler: ['dikme'],
      durumMetni: 'Nermin Hanım merdivenden çıktı: “Bu katı da sen denetle, ben arkandan geliyorum.”',
      soru: 'Hatalı olanları işaretle.',
      maddeler: [
        { id: 'sik', metin: 'Kolon dibinde etriye aralığı, ortadakiyle aynı', isaretlenmeli: true, aciklama: 'Uçlarda sıklaştırma yok. Etriye eklenir.', kacirma: { bayrak: 'etriye', hata: 'etriye' } },
        { id: 'dikme', metin: 'Kalıp dikmelerinden ikisi yumuşak toprağa basıyor', isaretlenmeli: true, aciklama: 'Islak betonun ağırlığıyla batar, kalıp çöker. Altına sağlam takoz ve tahta konur.', kacirma: { hata: 'denetimKacti', gun: 1 } },
        { id: 'boru', metin: 'Bir kolonun içinden kalın su borusu geçiyor', isaretlenmeli: true, aciklama: 'Kolonun kesitini zayıflatır. Boru kolonun yanından geçirilir.', kacirma: { bayrak: 'petek', hata: 'denetimKacti' } },
        { id: 'kanca', metin: 'Etriye kancaları kolonun içine doğru 135 derece dönük', isaretlenmeli: false, aciklama: 'Tam istenen bu.' },
        { id: 'takoz', metin: 'Kiriş demirinin altında takozlar var', isaretlenmeli: false, aciklama: 'Pas payı için gerekli.' },
        { id: 'merdiven', metin: 'Merdiven demirleri döşemenin içine uzanıyor', isaretlenmeli: false, aciklama: 'Merdiven, döşemeye böyle bağlanır.' },
      ],
      ders: 'Her katın kendi tutanağı vardır: kalıp, demir, beton. Zemin kat tutanağı üst katı kapsamaz.',
      dayanak: 'Yapı Denetimi Uygulama Yönetmeliği (2008): her beton dökümü için ayrı tutanak.',
      etki: { gun: 1 },
    },
    {
      tur: 'siparis', id: 'kat-beton', baslik: 'Birinci tavanın betonu',
      durumMetni: 'Projedeki metraj: döşeme 16,5 m³, kirişler 6,5 m³, kolonlar 5 m³.',
      soru: 'Kaç metreküp C30 istersin?',
      ipucu: 'Üçünü topla, bir metreküp kadar pay ekle.',
      birim: 'm³', fiyat: 'betonC30', dogru: 29, alt: 28, ust: 30, artis: 1, baslangic: 20,
      tamMetni: 'Yetti. Son mikserin dibinde bir el arabası beton kaldı, onu da bahçe kapısının önüne döktüler.',
      eksikMetni: 'Döşemenin ucu açık kaldı. Yeni mikser gelene kadar beton tuttu, ek yeri oluştu.',
      fazlaMetni: 'Yarım mikser beton arttı, parası senden çıktı.',
      ekEtki: { kalemler: [{ fiyat: 'pompa', miktar: 1 }], gun: 1 },
      donRiski: true,
    },
    {
      tur: 'konusma', id: 'vibrator', baslik: 'Vibratör bozulmuş', usta: 'kalipci', terimler: ['vibrator', 'petek'],
      durumMetni: 'Pompa çalışıyor, beton kolonlara iniyor.',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi vibratör arızalandı. Sorun değil, kalıba çekiçle vururuz, beton kendi yerini bulur.”',
          secenekler: [
            { id: 'cekic', metin: 'Beton bekletilmez, çekiçle devam.', cevap: '“Tak tak tak…” Kolonun içinde ne olduğunu kimse görmedi.', kalite: 'kotu', etki: { bayrak: 'petek', hata: 'vibrator' } },
            { id: 'yedek', metin: 'Dur. Vibratörsüz kolona beton girmez. Yedeği var mı, kiralık nerede?', cevap: '“Santralin pompacısında yedek varmış, on dakikaya geliyor.”', kalite: 'iyi', etki: { ek: { ad: 'Kiralık vibratör', tutar: 2_500 }, guven: 1 } },
          ],
        },
      },
      ders: 'Vibratör, betonun içindeki havayı çıkarır ve betonu demirlerin arasına yerleştirir. Dik daldırılır, alttaki tabakaya biraz girer, yavaş çekilir, demire ve kalıba değdirilmez. Beton gününde yedeğini hazır tut.',
      dayanak: 'Türkiye Bina Deprem Yönetmeliği 2018, 7.2.5: vibratörle yerleştirme zorunlu.',
    },
    {
      tur: 'konusma', id: 'balkon', baslik: 'Yarım metre balkon', usta: 'kalipci', terimler: ['tadilat-ruhsati'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Üst katın kalıbını kuruyorum. Şu balkonu yarım metre uzatayım mı? Mangal keyfi olur. Kim metreyle ölçecek?”',
          secenekler: [
            { id: 'uzat', metin: 'Harika fikir, uzat.', cevap: '“Yaz akşamı beni de çağırırsın.”', kalite: 'kotu', etki: { bayrak: 'proje-disi', hata: 'projeDisi', guven: 3 } },
            { id: 'hayir', metin: 'Projede ne varsa o. Fazlası iskânda önüme çıkar.', cevap: '“Doğru, bir arkadaşın balkonunu kestiler. Mangalı bahçede yakarsın.”', kalite: 'iyi' },
            { id: 'sor', metin: 'Derya Hanım’a sorayım, resmî yoldan olur mu?', cevap: '“Sor abi, o bilir.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Mimar ne dedi?”',
          secenekler: [
            { id: 'tadilat', metin: 'Tadilat projesi, yeni statik hesap ve onay gerekirmiş. Değmez, projedeki gibi yap.', cevap: '“Hayırlısı. Kalıbı çakıyorum.”', kalite: 'iyi' },
            { id: 'yinede', metin: 'Uzun işmiş. Sen uzat, sonra düşünürüz.', cevap: '“Sonrası benden değil bak.”', kalite: 'kotu', etki: { bayrak: 'proje-disi', hata: 'projeDisi' } },
          ],
        },
      },
      ders: 'Balkonun uzunluğu hem hesabı hem ruhsatı değiştirir. İstersen yapılır, ama önce tadilat projesi hazırlanır ve belediye onaylar. Onaysız fazlalık iskânı durdurur.',
      dayanak: 'İmar Kanunu madde 30 ve 32.',
    },
    {
      tur: 'konusma', id: 'kalip-sokum', baslik: 'Kalıp ne zaman sökülür?', usta: 'kalipci', terimler: ['kalip-sokumu'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi beton bir haftalık oldu. Alt katın kalıbını sökeyim, üst kata lazım. Tahta parası yazmayalım boşuna.”',
          secenekler: [
            { id: 'sok', metin: 'Bir hafta iyi süre, sök.', cevap: '“Oğlum dikmeleri de al!” Döşeme tek başına kaldı.', kalite: 'kotu', etki: { bayrak: 'erken-sokum', hata: 'erkenSokum', gun: 7 } },
            { id: 'olcum', metin: 'Takvime değil ölçüme bakalım. Laboratuvar dayanımı söylesin, Nermin Hanım onaylasın.', cevap: '“Sen de işi laboratuvara bağladın. Peki, kolon yanlarını alırım, altındaki dikmelere dokunmam.”', kalite: 'iyi', etki: { gun: 12, guven: 1 } },
            { id: 'kacgun', metin: 'Yönetmelikte kaç gün yazıyor?', cevap: '“Herkes ayrı söylüyor. On dört diyen var, yirmi bir diyen var.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Murat Bey dedi ki gün yazmıyormuş, dayanım yazıyormuş. Ne yapayım?”',
          secenekler: [
            { id: 'bekle', metin: 'Numune sonucu ve denetçi onayı gelsin. Dikmeler de üst kat bitene kadar dursun.', cevap: '“Tamam abi. Bekleyen dikme, çökmeyen tavandır.”', kalite: 'iyi', etki: { gun: 12 } },
            { id: 'sokelim', metin: 'O kadar bekleyemem, sök.', cevap: '“Günahı senin.”', kalite: 'kotu', etki: { bayrak: 'erken-sokum', hata: 'erkenSokum', gun: 7 } },
          ],
        },
      },
      ders: 'Standartta sabit bir gün yoktur. Beton yeterli dayanıma ulaşmış, denetçi de onaylamış olmalı. Don olursa süre donlu günler kadar uzar. Kalıp alınsa da yedek dikmeler bir süre daha yerinde kalır; bu sürede +5 °C altına düşen günler sayılmaz.',
      dayanak: 'TS 500, kalıp alma kuralları.',
    },
    {
      tur: 'bilgi', id: 'ikinci-kat', baslik: 'Aynı işler, bir kat yukarıda',
      metin: [
        'Üst katta aynı sıra tekrarlandı: kolon, kalıp, demir, elektrik boruları, denetim tutanağı, beton, sulama. Bu kez ekip de sen de hızlısınız.',
        'Şantiye defterinde her betonun tarihi, miktarı, hava sıcaklığı ve numune numarası var. Bir gün biri sorarsa cevabın hazır.',
      ],
      onemli: 'İskelet bitince evin en önemli işi bitti. Halk arasında “karkas çıktı” denir.',
      etki: { kalemler: [{ fiyat: 'betonC30', miktar: 29 }, { fiyat: 'pompa', miktar: 1 }], gun: 20 },
    },
  ],
};
