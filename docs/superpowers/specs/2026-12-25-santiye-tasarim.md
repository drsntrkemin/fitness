# Şantiye: öğretici müteahhitlik oyunu (kısa tasarım)

Durum: 25 Aralık 2026'da konuşmada onaylandı ("Müstakil ev yapımı olsun, güncel Eskişehir fiyatları olsun, başla yapmaya").

## Amaç
İnşaattan hiç anlamayan birinin, arsası alınmış iki katlı bir müstakil evi ruhsattan iskâna **doğru sırayla** yaptırarak müteahhitliği öğrenmesi. Önce süreç doğru olmalı; eğlence bunun üstüne gelir.

## Oyuncunun gördüğü
- Eskişehir'de 220 m² (2 × 110), bodrumsuz, betonarme ev. Başlangıç: arsa alınmış, kasada 6.900.000 TL.
- 11 bölüm: izinler ve ruhsat → şantiye kurulumu → kazı → temel → kolon, kiriş ve döşeme → çatı ve duvar → elektrik ve su boruları → pencere, sıva ve şap → dış yalıtım → fayans, boya ve parke → iskân ve teslim.
- Her bölümde ders, "kimi çağırırsın", teklif ve pazarlık, malzeme siparişi, işleri sıraya dizme, beton öncesi denetim ve usta konuşmaları.
- Geçiştirilen hata bayrak bırakır, sonraki bir bölümde daha pahalı bir olay olarak döner.
- Para, takvim (Eskişehir kışı ve don dahil), ustaların güveni, terim defteri, sonda karne.
- Her fiyatın yanında kapsamı (Eskişehir / Türkiye geneli / tahmin), tarihi ve kaynağı yazar; oyuncu değiştirebilir.

## Yaklaşımlar
1. **Önceden yazılmış konuşmalar (seçilen):** yanlış bilgi öğretmez, internetsiz çalışır.
2. Yapay zekâyla serbest konuşma: daha canlı, ama yanlış teknik bilgi üretebilir, ücretli anahtar ister.
3. Yalnız okunan rehber: yapması kolay, pratik yaptırmaz.

## Yapmayacakları
Statik hesap, resmî başvuru, hukuki danışmanlık. Fiyatları kendiliğinden internetten çekmez.

## Kurallar ve dayanakları
| Kural | Dayanak |
|---|---|
| Ruhsat en geç 30 günde verilir; ruhsatsız başlanırsa yapı mühürlenir; 2 yılda başlanır, 5 yılda biter; iskân en geç 30 günde sonuçlanır | 3194 md. 22, 29, 30, 32 |
| İmar durumu için önce aplikasyon krokisi ve tapu; imar durumu 2, yol ve kanal kotu 5 iş günü | Planlı Alanlar İmar Yön. (RG 3/7/2017-30113) md. 55 |
| Mimari, statik (zemin etüdüne dayanır), mekanik, elektrik projeleri; elektrik ve doğalgaz projesi temel betonundan önce teslim | aynı yön. md. 57 |
| Bodrum hariç 2 kata ve toplam 200 m²'ye kadar müstakil ev yapı denetim kapsamı dışında | 4708 md. 1 (arama özetinden; metin sunucusu açılmadı) |
| 500 m²'ye kadar denetim kuruluşunu yapı sahibi seçer; bedel oranı %3,5'e kadar çıkabilir | RG 12/6/2025-32924 |
| Arsa sahibi 2 kat ve 500 m²'ye kadar kendi evini geçici yetki belge numarasıyla yapabilir, 5 yılda bir | RG 2/3/2019-30702 md. 5 |
| Müteahhit şantiye şefi ve yetki belgeli usta çalıştırır | aynı yön.; Şantiye Şefleri Hakkında Yön. md. 8 |
| İmalattan en az 1 gün önce denetime haber; kalıp-demir tutanağı olmadan beton yok; numuneyi laboratuvar alır; temel topraklaması tutanağı | Yapı Denetimi Uyg. Yön. (RG 5/2/2008) md. 5, 6, 9 |
| Çatı, dolgu duvar, kapı-pencere kasası ve tesisat altyapısı "sıvaya hazır" seviyesinden önce | aynı yön. md. 6, 27 |
| En az C25; vibratör şart; 135° kanca; kolon uçlarında sık etriye (en küçük boyutun 1/3'ü, 150 mm, 6φ) | TBDY 2018 md. 7.2.5, 7.2.8, 7.3.4 |
| Kalıp sökümü gün sayısıyla değil dayanım ve denetçi oluruyla; +5 °C altı günler sayılmaz; dış kirişte ve kolonda pas payı en az 25 mm | TS 500 md. 5.5, 7.3, 7.4 |

Usta davranışları (avansı alıp kaybolma, başka işe kayma, duvar hatasını sıvaya bırakma, betona su katma) forum ve blog aramalarından derlendi: Ekşi Sözlük, agaclar.net ve sektör blogları.

Kaynağı olmayan genel şantiye pratiği (ör. en az 7 gün sulama, şapın kurumasını ölçme) uygulamada "yaygın uygulama" diye anlatılır, kanun gibi sunulmaz.

## Yapım
React + TypeScript + PWA düzeni korunur. Oyun motoru saf fonksiyonlardır; içerik ayrı veri dosyalarıdır. Testler: motor kuralları, içerik bütünlüğü, süreç sırası, en iyi ve en kötü oyunun sonuna kadar gidebilmesi. Eski uygulamanın telefondaki veritabanına (`ev-fitness`) dokunulmaz. `main`'e yalnız kullanıcı "yayınla" deyince gönderilir.
