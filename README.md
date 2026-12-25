# Şantiye

Arsası alınmış iki katlı bir müstakil evi, ruhsattan iskâna kadar doğru sırayla yaptıran öğretici müteahhitlik oyunu. Telefonda, internetsiz de çalışır.

- **11 bölüm, 82 adım:** izinler, şantiye, kazı, temel, iskelet, çatı ve duvar, tesisat, sıva ve şap, dış yalıtım, ince işler, iskân.
- **Kararlar:** kimi çağıracağını seçersin, teklif alıp pazarlık edersin, demir ve beton sipariş edersin, denetçiyle hata ararsın, “gerek yok abi” diyen ustayı ikna edersin.
- **Sonuçlar:** geçiştirilen iş, sonraki bir bölümde daha pahalı geri gelir (36 olay). Sonda karne vardır.
- **Fiyatlar:** 25 Aralık 2026'da toplandı. Her kalemde kapsamı (Eskişehir, Türkiye geneli ya da tahmin), tarihi ve kaynağı yazar. Kendiliğinden yenilenmez; Kasa bölümünden değiştirilebilir.

Oyun öğretmek içindir. Gerçek inşaatta son sözü belediye, proje müellifleri ve yapı denetim firması söyler.

## Geliştirme

```bash
npm ci
npm test                 # motor kuralları, içerik bütünlüğü, süreç sırası, ekranlar
npm run build
npx vite preview --port 4173 &
npm run smoke            # hatasız oyunu iPhone boyutunda ekrandan oynar
npm run smoke kotu       # en kötü oyunu oynar
```

- `src/domain`: oyun motoru (saf fonksiyonlar), takvim, kayıt, karne
- `src/content`: bölümler, olaylar, fiyatlar, terimler
- `src/ui`: ekranlar
- Tasarım ve dayanaklar: `docs/superpowers/specs/2026-12-25-santiye-tasarim.md`

Oyun kaydı yalnız telefonda, tarayıcının `santiye-kayit-v1` anahtarında durur. `main` dalına gönderilen sürüm GitHub Pages'te yayınlanır.
