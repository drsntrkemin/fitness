# Şantiye

Arsası alınmış iki katlı bir müstakil evi, ruhsattan iskâna kadar doğru sırayla yaptıran öğretici müteahhitlik oyunu. Telefonda, internetsiz de çalışır.

- **11 bölüm, 98 adım:** izinler, şantiye, kazı, temel, iskelet, çatı ve duvar, tesisat, sıva ve şap, dış yalıtım, ince işler, iskân.
- **Kararlar:** kimi çağıracağını seçersin, teklif alıp pazarlık edersin, demir ve beton sipariş edersin, denetçiyle hata ararsın, “gerek yok abi” diyen ustayı ikna edersin.
- **Zorlamaz:** yanlış cevap oyunu kilitlemez. Bilmeyen “doğrusunu göster” der; o soru puan getirmez, hata da yazmaz.
- **İstediği bölümden:** Bölümler sayfasından herhangi bir bölümden başlanır, öncesi doğru yapılmış sayılır. İlk oyun saklanır, ona dönülebilir. Bulunulan bölüm ya da bütün oyun sıfırlanabilir.
- **Geri ve Kaydet:** geçilen sayfalara dönüp verilen cevaplara bakılır, cevap değişmez. Her hamle kendiliğinden kaydedilir, düğmeyle de kaydedilebilir.
- **Üç boyutlu ev:** her iş bitince büyür. Yakından bakınca katların içi, borular ve demirler görünür; dokunulan parça adını söyler. Üç boyutu açamayan telefonda düz çizim kullanılır.
- **Sonuçlar:** geçiştirilen iş, sonraki bir bölümde daha pahalı geri gelir (45 olay). Sonda karne vardır.
- **Gerçek hikâyeler:** ev yaptıranların forumlarda anlattığı hatalar (ters mermer, dik merdiven, kılıflı boru, “rögar dahil değildi”) oyuna karar olarak girdi. Cevap verilince kaynağıyla okunur, Defter’de birikir.
- **Fiyatlar:** 25 Aralık 2026'da toplandı. Her kalemde kapsamı (Eskişehir, Türkiye geneli ya da tahmin), tarihi ve kaynağı yazar. Kendiliğinden yenilenmez; Kasa bölümünden değiştirilebilir.

Oyun öğretmek içindir. Gerçek inşaatta son sözü belediye, proje müellifleri ve yapı denetim firması söyler.

## Geliştirme

```bash
npm ci
npm test                 # motor kuralları, içerik bütünlüğü, süreç sırası, ekranlar
npm run build
npx vite preview --port 4173 &
npm run smoke            # hatasız oyunu iPhone boyutunda, üç boyutlu evle oynar
npm run smoke kotu       # en kötü oyunu, üç boyut kapalıyken oynar
npm run build:yapit      # aynı oyunu claude.ai yapıtı olarak dist-yapit klasörüne derler
```

- `src/domain`: oyun motoru (saf fonksiyonlar), takvim, kayıt, karne
- `src/content`: bölümler, olaylar, fiyatlar, terimler
- `src/ui`: ekranlar; `src/ui/ev3b`: üç boyutlu ev (three.js, ayrı dosya olarak sonradan yüklenir)
- `yapit`: oyunun claude.ai yapıtı olarak açılışı ve kaydı
- Araya yeni sayfa eklenebilir: kayıtlar sayfayı sırasından değil kimliğinden bulur (`src/domain/kayit.ts`). Var olan bir sayfanın kimliği değiştirilmez.
- Tasarım ve dayanaklar: `docs/superpowers/specs/2026-12-25-santiye-tasarim.md`

Oyun kaydı yalnız telefonda, tarayıcının `santiye-kayit-v1` anahtarında durur. Yapıt sürümünde oyuncunun kendi claude.ai hesabında, yalnız onun görebildiği yerde ve cihazda durur; iki sürümün kayıtları ayrıdır. `main` dalına gönderilen sürüm GitHub Pages'te yayınlanır.
