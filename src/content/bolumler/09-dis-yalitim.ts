import type { Bolum } from '../../domain/types';

export const disYalitim: Bolum = {
  id: 'dis-yalitim', ad: 'Dış yalıtım', kisa: 'Dış yalıtım',
  ozet: 'Eve palto giydirme zamanı. Soğuk gelmeden bitmeli.',
  adimlar: [
    {
      tur: 'bilgi', id: 'mantolama-nedir', baslik: 'Evin paltosu', terimler: ['mantolama', 'isi-koprusu'],
      metin: [
        'Mantolama, evi dışarıdan yalıtım levhasıyla sarmaktır. Eskişehir’in kışında hem faturayı düşürür hem duvarın içinin terleyip küflenmesini önler.',
        'Isı en çok betondan kaçar: kolon, kiriş ve döşeme kenarları. Buralara ısı köprüsü denir. Levha dışarıdan kesintisiz sarıldığı için bunları da örter.',
        'Yapıştırıcı ve sıva +5 °C’nin altında tutmaz. Ekim sonuna kadar bitirmek istersin.',
      ],
      etki: { kalemler: [{ fiyat: 'iskele', miktar: 1 }], gun: 2 },
    },
    {
      tur: 'konusma', id: 'kalinlik', baslik: 'Kalını ne yapacaksın', usta: 'cepheci', terimler: ['isi-yalitim-projesi'],
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Abi projede yazan kalınlık çok fazla. Bir numara incesini takalım, dışarıdan bakan anlamaz, malzemeden kazanırsın.”',
          secenekler: [
            { id: 'ince', metin: 'Anlaşılmıyorsa ince olsun.', cevap: '“Sen fatura ödemeyi seviyorsun demek.”', kalite: 'kotu', etki: { bayrak: 'ince-yalitim', hata: 'inceYalitim' } },
            { id: 'proje', metin: 'Isı yalıtım projesinde ne yazıyorsa o. Levhanın üstündeki etiketi de göreceğim.', cevap: '“Tamam, paketleri açmadan çağırırım, bakarsın.”', kalite: 'iyi', etki: { guven: 1 } },
            { id: 'fark', metin: 'İnce takarsam ne kaybederim?', cevap: '“Her kış biraz fazla gaz yakarsın. Bir de iskânda ölçerlerse yandık.”', kalite: 'idare', sonraki: 'b' },
          ],
        },
        b: {
          soz: '“Yani… projedeki mi olsun?”',
          secenekler: [
            { id: 'olsun', metin: 'Projedeki olsun. Her kış ödemektense bir kere öderim.', cevap: '“Bu cümleyi dükkâna yazdıracağım.”', kalite: 'iyi' },
            { id: 'olmasin', metin: 'İnce olsun, şansımı denerim.', cevap: '“Dene bakalım.”', kalite: 'kotu', etki: { bayrak: 'ince-yalitim', hata: 'inceYalitim' } },
          ],
        },
      },
      ders: 'Levhanın kalınlığını usta değil, ruhsat dosyasındaki ısı yalıtım projesi belirler. Ev bitince düzenlenen enerji kimlik belgesi de buna bakar.',
    },
    {
      tur: 'sirala', id: 'mantolama-sirasi', baslik: 'Cephe katmanları', terimler: ['file', 'dubel'],
      soru: 'Duvardan dışarı doğru hangi sırayla?',
      ogeler: [
        { id: 'temiz', metin: 'Cephe temizlenir, alt başlangıç profili çakılır', neden: 'Levha düz bir hatta oturur, altından su girmez.' },
        { id: 'levha', metin: 'Yalıtım levhaları yapıştırılır', neden: 'Tuğla gibi şaşırtmalı dizilir.' },
        { id: 'dubel', metin: 'Dübeller çakılır', neden: 'Yapıştırıcı kuruduktan sonra.' },
        { id: 'file', metin: 'İnce sıva ve içine file', neden: 'File çatlamayı önler.' },
        { id: 'son', metin: 'Son kat sıva ve boya', neden: 'Yağmuru karşılayan yüz.' },
      ],
      ders: 'File sıvanın içine gömülür, levhanın üstüne kuru serilip geçilmez. Pencere köşelerine çapraz ek file konur, çünkü çatlak hep oradan başlar.',
    },
    {
      tur: 'siparis', id: 'mantolama', baslik: 'Kaç metrekare cephe?',
      durumMetni: 'Evin çevresi 42 m, dış duvar yüksekliği 6 m. Pencere ve kapı boşlukları toplam 35 m².',
      soru: 'Kaç metrekarelik iş veriyorsun?',
      ipucu: '42 × 6 = 252. Boşlukları çıkar, fire ve pencere kenarları için yüzde 10 ekle.',
      birim: 'm²', fiyat: 'mantolama', dogru: 240, alt: 235, ust: 250, artis: 5, baslangic: 180,
      tamMetni: 'Levhalar tam çıktı. Pencere içlerine de döndüler.',
      eksikMetni: 'Kuzey cephesinin üst sırası kaldı. Aynı partiden levha bulmak, iskeleyi tutmak pahalıya geldi.',
      fazlaMetni: 'Boşlukları da saymışsın, pencerenin olduğu yere de para verdin.',
      ekEtki: { gun: 10 },
      donRiski: true,
    },
    {
      tur: 'konusma', id: 'dubel', baslik: 'Dübelsiz de durur', usta: 'cepheci',
      ilk: 'a',
      dugumler: {
        a: {
          soz: '“Yapıştırıcı çok kuvvetli abi. Dübel çakmaya gerek yok, hem duvarı delik deşik etmeyelim. İki gün erken bitiririz.”',
          secenekler: [
            { id: 'gerekyok', metin: 'Peki, çakma.', cevap: '“İskeleyi de erken sökeriz.”', kalite: 'kotu', etki: { bayrak: 'dubelsiz', hata: 'dubel' } },
            { id: 'cak', metin: 'Çakılacak. Köşelere daha sık. Bitmeden iskele sökülmez.', cevap: '“Tamam. Rüzgâr en çok köşeden vurur, haklısın.”', kalite: 'iyi', etki: { gun: 2, guven: 1 } },
          ],
        },
      },
      ders: 'Rüzgâr levhayı itmez, emer gibi çeker. Yapıştırıcı ve dübel birlikte tutar. Metrekareye kaç dübel gerektiğini sistemin üreticisi ve proje söyler.',
    },
  ],
};
