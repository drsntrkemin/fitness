// iPhone duman testi: derlenmiş oyunu iPhone 13 emülasyonunda, ekrana dokunarak baştan sona oynar.
// Kullanım: npm run build && npx vite preview --port 4173 &  →  npm run smoke [iyi|kotu] [çıktı-klasörü] [light|dark]
// "iyi" oyunda ev üç boyutlu, "kotu" oyunda tarayıcının üç boyutu kapalıdır; böylece iki çizim de denenir.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { createServer } from 'vite';

// Playwright proje bağımlılığı değil; ortamda kurulu olanı kullanır.
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const TARZ = process.argv[2] ?? 'iyi';
const OUT = process.argv[3] ?? 'smoke-out';
const TEMA = process.argv[4] ?? 'light';
await mkdir(OUT, { recursive: true });

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom', logLevel: 'error' });
const { oyun } = await vite.ssrLoadModule('/src/content/index.ts');
const { baslangic } = await vite.ssrLoadModule('/src/domain/motor.ts');
const { USTALAR } = await vite.ssrLoadModule('/src/content/ustalar.ts');
await vite.close();

const failures = [];
const check = (ok, msg) => { if (!ok) { failures.push(msg); console.log(`✗ ${msg}`); } };
const browser = await chromium.launch({ args: TARZ === 'iyi' ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--disable-3d-apis'] });
const context = await browser.newContext({ ...devices['iPhone 13'], colorScheme: TEMA, reducedMotion: 'reduce' });
const page = await context.newPage();
if (process.env.ADRES) console.log('adres:', process.env.ADRES);
page.setDefaultTimeout(4000);
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

// YAPIT=1: claude.ai yapıtı olarak derlenen sürüm (ADRES ile); hesaptaki kayıt yerinin yerine bellekte duran bir taklit konur.
const YAPIT = !!process.env.YAPIT;
let hesap; // hesaba yazılan son kayıt
if (YAPIT) {
  await page.exposeFunction('hesabaYaz', (v) => { hesap = v; });
  await page.exposeFunction('hesaptanOku', () => hesap);
  await page.addInitScript(() => {
    const belge = {
      set: (v) => window.hesabaYaz(v),
      onSnapshot: (gelen) => { window.hesaptanOku().then((v) => gelen({ exists: !!v, data: () => v, metadata: { fromCache: false } })); return () => {}; },
    };
    window.claude = { use: async (ad) => ({ db: { doc: () => belge }, user: { id: async () => 'deneme' } })[ad] ?? null };
  });
}
const durum = async () => (YAPIT ? hesap?.durum : await page.evaluate(() => JSON.parse(localStorage.getItem('santiye-kayit-v1')))) ?? baslangic(oyun);
const dokun = (ad, tam = true) => page.getByRole('button', { name: ad, exact: tam }).click();
const resim = (ad) => page.screenshot({ path: `${OUT}/${TEMA}-${ad}.png`, fullPage: true });
const denetle = async (yer) => {
  const sorun = await page.evaluate(() => {
    const s = [];
    if (document.documentElement.scrollWidth > window.innerWidth) s.push('yatay taşma');
    for (const b of document.querySelectorAll('button, summary')) {
      if (!b.checkVisibility()) continue; // kapalı pencerenin düğmeleri
      const r = b.getBoundingClientRect();
      if (r.height < 44) s.push(`küçük düğme (${Math.round(r.height)}px): ${b.textContent}`);
    }
    if (/\{[a-zA-Z0-9:]+\}|undefined|NaN/.test(document.body.innerText)) s.push('dolmamış metin');
    return s;
  });
  for (const x of sorun) check(false, `${yer}: ${x}`);
};
const kaliteSirasi = { iyi: 0, idare: 1, kotu: 2 };

await page.goto(process.env.ADRES ?? 'http://localhost:4173/fitness/');
await page.getByRole('navigation').waitFor();
// Eve yakından bakar: her görünümü açar, ortadaki parçaya dokunur, kapatınca oyunun yerinde durduğunu görür.
const YAKINDAN = ['kat-denetim', 'vibrator', 'fotograf', 'banyo-siva', 'sap-kuruma', 'teslim'];
const yakindan = async (ad) => {
  const baslik = await page.locator('h1').first().textContent();
  await dokun('Yakından bak');
  const pencere = page.getByRole('dialog');
  check(await pencere.locator('canvas').isVisible(), `${ad}: yakından bakınca ev görünmüyor`);
  for (const b of await pencere.locator('.ev-bak button').all()) {
    await b.click();
    await page.waitForTimeout(120);
    await page.screenshot({ path: `${OUT}/3b-${ad}-${await b.textContent()}.png` });
  }
  const k = await pencere.locator('canvas').boundingBox();
  await page.touchscreen.tap(k.x + k.width / 2, k.y + k.height * 0.5);
  await pencere.locator('.ev-alt h2').filter({ hasNotText: /hazır|bağlandı|takıldı|sıvandı|kuruyor|bitti|döşendi/ }).waitFor().catch(() => check(false, `${ad}: dokununca parça adı çıkmadı`));
  await denetle(`${ad} yakından`);
  await dokun('Kapat');
  await page.locator('.ev.uc > .ev-kutu canvas').waitFor().catch(() => check(false, `${ad}: kapatınca ev yerine dönmedi`));
  check((await page.locator('h1').first().textContent()) === baslik, `${ad}: oyun yerinde durmadı`);
};
// Üç sayfa geri gider, eski cevaplara bakar, ileri gelir; oyunun yerinde durduğunu ve Kaydet'in çalıştığını görür.
const geriBak = async (ad) => {
  const once = JSON.stringify(await durum()), baslik = await page.locator('h1').first().textContent();
  for (let i = 1; i <= 3; i++) {
    await dokun('Geri');
    await page.getByText('Eski sayfaya bakıyorsun').waitFor();
    check(await page.getByRole('button', { name: 'Devam', exact: true }).count() === 0, `${ad}: eski sayfada Devam düğmesi var`);
    await denetle(`${ad} ${i} geri`);
    await resim(`geri-${ad}-${i}`);
  }
  await dokun('İleri');
  await dokun('Kaldığım yere dön');
  check((await page.locator('h1').first().textContent()) === baslik && JSON.stringify(await durum()) === once, `${ad}: geri bakınca oyun değişti`);
  await dokun('Kaydet');
  check(await page.getByText('Kaydedildi.').waitFor().then(() => true, () => false), `${ad}: Kaydet demedi`);
  await resim(`kaydet-${ad}`);
};
const HIKAYELI = ['metrekare-tuzagi', 'balkon-demiri', 'cati-teklif-oku', 'denizlik', 'rogar'];
const GERIDEN = ['temel-denetim', 'demir-fiyat', 'mantolama'];
let olaySayisi = 0;
const cekildi = new Set();
const birKez = async (ad) => { if (!cekildi.has(ad)) { cekildi.add(ad); await resim(ad); } };

for (let i = 0; i < 700; i++) {
  const d = await durum();
  if (d.bitti) break;
  if (d.olayKuyrugu.length) { olaySayisi++; await denetle('olay'); await birKez('olay'); await dokun('Öde ve devam et'); continue; }
  const a = oyun.bolumler[d.bolum].adimlar[d.adim];
  await denetle(a.id);
  if (TARZ === 'iyi' && YAKINDAN.includes(a.id) && !d.adimBitti && !cekildi.has(`3b${a.id}`)) { cekildi.add(`3b${a.id}`); await yakindan(a.id); }
  if (GERIDEN.includes(a.id) && !d.adimBitti && !cekildi.has(`geri${a.id}`)) { cekildi.add(`geri${a.id}`); await geriBak(a.id); }
  if (a.tur === 'bilgi' || d.adimBitti) {
    if (d.adimBitti) await birKez(`${a.tur}-sonuc`);
    check((await page.locator('.hikaye').count()) === (a.hikaye ? 1 : 0), `${a.id}: gerçek hikâye kutusu yanlış`);
    if (HIKAYELI.includes(a.id)) await birKez(`${a.id}-sonuc`);
    await dokun('Devam'); continue; }
  if (d.denemeSayisi === 0) await birKez(a.tur);
  if (['tesisatci-cagir', 'kolon-etriye', 'iskan-sirasi', ...HIKAYELI].includes(a.id)) await birKez(a.id);
  switch (a.tur) {
    case 'cagir': {
      const kalan = a.secenekler.filter((s) => !d.denenen.includes(s.usta));
      const s = (TARZ === 'kotu' && kalan.find((x) => !x.dogru)) || kalan.find((x) => x.dogru);
      await page.locator('.usta', { hasText: USTALAR[s.usta].is }).click();
      break;
    }
    case 'konusma': {
      const s = [...a.dugumler[d.dugum].secenekler].sort((x, y) => kaliteSirasi[x.kalite] - kaliteSirasi[y.kalite]);
      await dokun(s.at(TARZ === 'iyi' ? 0 : -1).metin);
      break;
    }
    case 'teklif': {
      const kalan = a.teklifler.filter((t) => !d.denenen.includes(t.id));
      const t = TARZ === 'iyi' ? kalan.find((x) => x.huy === 'saglam') : [...kalan].sort((x, y) => x.carpan - y.carpan)[0];
      await page.locator('.teklif', { has: page.locator('.teklif-bas', { hasText: t.ad }) }).click();
      await page.locator('.secim label', { hasText: TARZ === 'iyi' ? 'İş ilerledikçe' : 'Hepsini şimdi' }).click();
      await dokun('Teklifini söyle');
      break;
    }
    case 'siparis':
      await page.getByLabel(/Miktar/).fill((TARZ === 'iyi' ? a.dogru : Math.round(a.alt * 7) / 10).toLocaleString('tr-TR'));
      await dokun('Sipariş ver');
      break;
    case 'sirala':
      for (const o of TARZ === 'iyi' ? a.ogeler : [...a.ogeler].reverse()) await page.locator('.siralar button', { hasText: o.metin }).click();
      await dokun('Sırayı kontrol et');
      break;
    case 'isaretle':
      for (const m of a.maddeler) if (m.isaretlenmeli === (TARZ === 'iyi')) await page.locator('.madde', { hasText: m.metin }).click();
      await dokun('Kontrol et');
  }
}
const son = await durum();
const ucBoyutlu = await page.locator('.ev.uc canvas').count();
check(TARZ === 'iyi' ? ucBoyutlu === 1 : ucBoyutlu === 0 && await page.locator('.ev svg').isVisible(), 'beklenen ev çizimi yok');
check(son.bitti, 'oyun sonuna kadar gitti');
await denetle('karne');
await resim('karne');
if (TARZ === 'iyi') check(await page.getByText('100/100').isVisible(), 'hatasız oyunda karne 100');
else check(olaySayisi === oyun.olaylar.length, `en kötü oyunda bütün olaylar çıktı (${olaySayisi}/${oyun.olaylar.length})`);
for (const s of ['Bölümler', 'Kasa', 'Defter']) {
  await page.getByRole('navigation').getByRole('button', { name: s }).click();
  if (s === 'Kasa') await page.getByRole('button', { name: /Ø12/ }).click();
  await denetle(s);
  await resim(s.toLowerCase());
}
// Temelden başlar, bölümü sıfırlar, ilk oyununa döner; ilk oyun olduğu gibi durmalı.
const sekmeAc = (ad) => page.getByRole('navigation').getByRole('button', { name: ad }).click();
const satir = page.locator('.yol > li').filter({ has: page.getByRole('heading', { name: 'Temel', exact: true }) });
await sekmeAc('Bölümler');
await satir.getByRole('button', { name: 'Buradan başla' }).click();
await denetle('temelden başla onayı');
await resim('temelden-basla');
await dokun('Evet, buradan başla');
check(await page.getByRole('heading', { name: 'Evin ayakkabısı' }).isVisible(), 'temelden başlamadı');
const temelBasi = (await durum()).para;
await dokun('Devam');
await dokun('Bilmiyorum, doğrusunu göster');
await denetle('temel denemesi');
await page.waitForTimeout(300);
await resim('temel-denemesi');
await dokun('Temel bölümünü sıfırla');
await dokun('Evet, bölümü sıfırla');
check((await durum()).para === temelBasi && await page.getByRole('heading', { name: 'Evin ayakkabısı' }).isVisible(), 'bölüm sıfırlanmadı');
await sekmeAc('Bölümler');
await denetle('bölümler');
await resim('bolumler-deneme');
await dokun('İlk oyununa dön');
await dokun('Evet, ilk oyunuma dön');
check(await page.getByRole('heading', { name: /Karne/ }).isVisible() && JSON.stringify((await durum()).gecmis) === JSON.stringify(son.gecmis), 'ilk oyun olduğu gibi dönmedi');
// İnternet kesilince de açılmalı ve oyun kaldığı yerde durmalı.
// Yapıtta internetsiz açılış yok; orada cihazdaki kayıt silinse de oyun hesaptan geri gelmeli.
if (YAPIT) await page.evaluate(() => localStorage.clear());
else {
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await context.setOffline(true);
}
await page.reload();
check(await page.getByRole('heading', { name: /Karne/ }).waitFor().then(() => true, () => false), YAPIT ? 'oyun hesaptan geri geldi' : 'internetsiz açıldı');
for (let i = 0; i < 12; i++) for (const s of ['Bölümler', 'Şantiye']) await page.getByRole('navigation').getByRole('button', { name: s }).click();
if (TARZ === 'iyi') check(await page.locator('.ev.uc canvas').isVisible(), 'sekme değiştirince ev kayboldu');
check(errors.length === 0, `konsol hatası: ${errors.join(' | ')}`);
await browser.close();
console.log(failures.length ? `${failures.length} sorun` : `✓ ${TARZ} oyun, ${TEMA}: sorunsuz (${son.gun} gün, kasa ${son.para}, ${olaySayisi} olay)`);
process.exit(failures.length ? 1 : 0);
