import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';
import { oyun } from '../../src/content';
import { kaydet } from '../../src/domain/kayit';
import { baslangic, isle } from '../../src/domain/motor';
import type { Durum } from '../../src/domain/types';

const ac = (ek?: Partial<Durum>) => {
  if (ek) kaydet({ ...baslangic(oyun), ...ek });
  render(<App />);
  return userEvent.setup();
};
const adimda = (id: string, ek: Partial<Durum> = {}): Partial<Durum> => {
  const bolum = oyun.bolumler.findIndex((b) => b.adimlar.some((a) => a.id === id));
  const adim = oyun.bolumler[bolum].adimlar.findIndex((a) => a.id === id);
  const a = oyun.bolumler[bolum].adimlar[adim];
  return { bolum, adim, gun: 150, ...(a.tur === 'konusma' ? { dugum: a.ilk, mesajlar: [{ kim: 'usta' as const, metin: a.dugumler[a.ilk].soz }] } : {}), ...ek };
};
const kasa = () => screen.getByTestId('kasa').textContent;
const sekme = (ad: string) => within(screen.getByRole('navigation')).getByRole('button', { name: ad });

beforeEach(() => localStorage.clear());

test('ilk açılışta arsa alınmış hâlde başlar', () => {
  ac();
  expect(screen.getByRole('heading', { name: 'Arsa senin, iş yeni başlıyor' })).toBeInTheDocument();
  expect(kasa()).toContain('6.900.000 TL');
});

test('üç boyut açılamayan cihazda ev düz çizimle görünür', () => {
  ac(adimda('cati-teklif'));
  expect(screen.getByRole('img', { name: 'Evin şu anki hâli: Duvarlar örüldü' }).tagName).toBe('svg');
  expect(screen.queryByRole('button', { name: 'Yakından bak' })).toBeNull();
});

test('yanlış usta çağırınca cevabını verir, yevmiye kasadan düşer; doğru usta devam ettirir', async () => {
  const u = ac(adimda('haritaci'));
  await u.click(screen.getByRole('button', { name: /Kepçeci/ }));
  expect(screen.getByRole('status')).toHaveTextContent('ruhsat nerede');
  expect(kasa()).toContain('6.897.000 TL');
  expect(screen.getByRole('button', { name: /Kepçeci/ })).toBeDisabled();
  await u.click(screen.getByRole('button', { name: /Harita mühendisi/ }));
  await u.click(screen.getByRole('button', { name: 'Devam' }));
  expect(screen.getByRole('heading', { name: /Belediyeye sor/ })).toBeInTheDocument();
});

test('konuşmada güncel fiyat söylenir ve oyuncunun girdiği fiyat konuşmaya yansır', async () => {
  const u = ac(adimda('demir-fiyat'));
  expect(screen.getByText(/bugün 38\.200 TL/)).toBeInTheDocument();
  await u.click(sekme('Kasa'));
  await u.click(screen.getByRole('button', { name: /İnşaat demiri Ø12/ }));
  const kutu = screen.getByLabelText(/kendi fiyatın/i);
  await u.clear(kutu);
  await u.type(kutu, '40.500');
  await u.click(screen.getByRole('button', { name: 'Kaydet' }));
  await u.click(sekme('Şantiye'));
  expect(screen.getByText(/bugün 40\.500 TL/)).toBeInTheDocument();
});

test('fiyat listesinde kapsam, tarih ve kaynak bağlantısı görünür', async () => {
  const u = ac();
  await u.click(sekme('Kasa'));
  await u.click(screen.getByRole('button', { name: /İnşaat demiri Ø12/ }));
  expect(screen.getByRole('link', { name: /insaatdemircim/ })).toHaveAttribute('href', 'https://www.insaatdemircim.com/urunler');
  expect(screen.getAllByText('Eskişehir').length).toBeGreaterThan(3);
  expect(screen.getAllByText('Tahmin').length).toBeGreaterThan(3);
});

test('pazarlık: fazla indirime “yapmam” der, makul indirimle anlaşılır', async () => {
  const u = ac(adimda('kalip-teklif'));
  await u.click(screen.getByRole('radio', { name: /Hasan Usta/ }));
  await u.click(screen.getByRole('radio', { name: '%15' }));
  await u.click(screen.getByRole('radio', { name: /İş ilerledikçe/ }));
  await u.click(screen.getByRole('button', { name: 'Teklifini söyle' }));
  expect(screen.getByRole('status')).toHaveTextContent('Bu paraya yapmam');
  await u.click(screen.getByRole('radio', { name: '%5' }));
  await u.click(screen.getByRole('button', { name: 'Teklifini söyle' }));
  expect(screen.getByRole('button', { name: 'Devam' })).toBeInTheDocument();
});

test('sipariş miktarı yazılınca tutar canlı hesaplanır', async () => {
  const u = ac(adimda('temel-beton'));
  const kutu = screen.getByLabelText(/Miktar/);
  await u.clear(kutu);
  await u.type(kutu, '61');
  expect(screen.getByTestId('siparis-tutar')).toHaveTextContent('222.650 TL');
  await u.click(screen.getByRole('button', { name: 'Sipariş ver' }));
  expect(screen.getByRole('status')).toHaveTextContent('Hesap tuttu');
});

const diz = async (u: ReturnType<typeof ac>, ...adlar: string[]) => {
  for (const ad of adlar) await u.click(screen.getByRole('button', { name: new RegExp(`^(\\d )?${ad}`) }));
  await u.click(screen.getByRole('button', { name: 'Sırayı kontrol et' }));
};
test('sıralama sorusu dokunarak çözülür', async () => {
  const u = ac(adimda('temel-sirasi'));
  await diz(u, 'Grobeton', 'Su yalıtımı ve koruma betonu', 'Kalıp ve temel demiri', 'Denetçinin kontrolü ve tutanak', 'Temel betonu');
  expect(screen.getByRole('status')).toHaveTextContent('Sıra tamam');
  expect(screen.getByRole('button', { name: 'Devam' })).toBeInTheDocument();
});

test('yanlış sıralayan kilitlenmez: doğru sıra, nedenleri ve kendi dizişi görünür, devam edebilir', async () => {
  const u = ac(adimda('temel-sirasi'));
  await diz(u, 'Temel betonu', 'Su yalıtımı ve koruma betonu', 'Kalıp ve temel demiri', 'Denetçinin kontrolü ve tutanak', 'Grobeton');
  const liste = screen.getAllByRole('listitem');
  expect(liste[0]).toHaveTextContent(/^Grobeton.*Sen 5\. sıraya koydun/);
  expect(liste[1]).not.toHaveTextContent('Sen ');
  await u.click(screen.getByRole('button', { name: 'Devam' }));
  expect(screen.queryByRole('heading', { name: 'Temeli sıraya diz' })).toBeNull();
});

test.each(['haritaci', 'temel-sirasi', 'kalip-teklif', 'imar-okuma', 'temel-demir'])('bilmiyorum deyince doğrusunu gösterir ve devam ettirir: %s', async (id) => {
  const u = ac(adimda(id));
  await u.click(screen.getByRole('button', { name: 'Bilmiyorum, doğrusunu göster' }));
  expect(screen.getByText(/Doğrusunu gösterdim/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Devam' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Bilmiyorum, doğrusunu göster' })).toBeNull();
});

test('geri dönünce eski cevap görünür, değiştirilemez; kaldığı yere dönünce oyun yerindedir', async () => {
  const u = ac();
  expect(screen.getByRole('button', { name: 'Geri' })).toBeDisabled();
  await u.click(screen.getByRole('button', { name: 'Devam' }));
  await u.click(screen.getByRole('button', { name: /^Mimar/ }));
  await u.click(screen.getByRole('button', { name: /^Harita mühendisi/ }));
  await u.click(screen.getByRole('button', { name: 'Devam' }));
  const simdi = screen.getByRole('heading', { level: 1 }).textContent, para = kasa();
  await u.click(screen.getByRole('button', { name: 'Geri' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('İlk telefon');
  expect(screen.getByText(/Önce şunları aradın/)).toHaveTextContent('Mimar');
  expect(screen.queryByRole('button', { name: 'Devam' })).toBeNull();
  expect(screen.getByRole('button', { name: /^Mimar/ })).toBeDisabled();
  await u.click(screen.getByRole('button', { name: 'Geri' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Arsa senin');
  expect(screen.getByRole('button', { name: 'Geri' })).toBeDisabled();
  await u.click(screen.getByRole('button', { name: 'İleri' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('İlk telefon');
  await u.click(screen.getByRole('button', { name: 'Kaldığım yere dön' }));
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(simdi);
  expect(kasa()).toBe(para);
});

test('kaydet düğmesi kaydeder ve bunu söyler; yeni hamlede yazı kalkar', async () => {
  const u = ac();
  localStorage.clear();
  await u.click(screen.getByRole('button', { name: 'Kaydet' }));
  expect(await screen.findByText(/^Kaydedildi/)).toBeInTheDocument();
  expect(localStorage.getItem('santiye-kayit-v1')).toContain('"surum":1');
  await u.click(screen.getByRole('button', { name: 'Devam' }));
  expect(screen.queryByText(/^Kaydedildi/)).toBeNull();
});

test('denetimde her maddenin açıklaması kontrol edince görünür', async () => {
  const u = ac(adimda('temel-denetim'));
  await u.click(screen.getByRole('checkbox', { name: /10 çubuk/ }));
  await u.click(screen.getByRole('button', { name: 'Kontrol et' }));
  expect(screen.getByText(/Eksik iki çubuk betondan önce eklenir/)).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('2 maddeyi kaçırdın');
});

test('geçiştirilen iş sonraki bölümde olay olarak çıkar', async () => {
  const u = ac({ ...adimda('karkas-nedir'), bayraklar: ['takozsuz'], olayKuyrugu: ['olay-takozsuz'] });
  expect(screen.getByRole('heading', { name: 'Temelin kenarında demir göründü' })).toBeInTheDocument();
  await u.click(screen.getByRole('button', { name: /Öde ve devam et/ }));
  expect(kasa()).toContain('6.855.000 TL');
});

test('öğrenilen terim deftere girer', async () => {
  const u = ac({ terimler: ['radye'] });
  await u.click(sekme('Defter'));
  expect(screen.getByText('Radye temel')).toBeInTheDocument();
  expect(screen.queryByText('Grobeton')).not.toBeInTheDocument();
});

test('sayfa yeniden açılınca kaldığı yerden devam eder', async () => {
  const u = userEvent.setup();
  const { unmount } = render(<App />);
  await u.click(screen.getByRole('button', { name: 'Devam' }));
  unmount();
  render(<App />);
  expect(screen.getByRole('heading', { name: 'İlk telefon' })).toBeInTheDocument();
});

test('oyun bitince karne puanı ve hataların dersini gösterir', () => {
  ac({ bolum: 10, adim: 5, bitti: true, kararlar: 10, dogrular: 9, hatalar: ['pasPayi'] });
  expect(screen.getByRole('heading', { name: /Karne/ })).toBeInTheDocument();
  expect(screen.getByText('Pas payı takozunu koydurmadın')).toBeInTheDocument();
});

test('bütün oyunu sıfırlamak ikinci bir onay ister', async () => {
  const u = ac(adimda('haritaci'));
  await u.click(sekme('Bölümler'));
  await u.click(screen.getByRole('button', { name: 'Bütün oyunu sıfırla' }));
  expect(screen.getByText(/bütün ilerlemen silinecek/i)).toBeInTheDocument();
  await u.click(screen.getByRole('button', { name: 'Evet, hepsini sıfırla' }));
  await u.click(sekme('Şantiye'));
  expect(screen.getByRole('heading', { name: 'Arsa senin, iş yeni başlıyor' })).toBeInTheDocument();
});

const bolumSatiri = (ad: string) => within(screen.getByRole('heading', { level: 2, name: ad }).closest('li')!);

test('temelden başlar: ne olacağını söyler, ev ve kasa o aşamaya gelir, ilk oyununa dönebilir', async () => {
  const u = ac(adimda('zemin-etudu', { para: 6_543_210 }));
  await u.click(sekme('Bölümler'));
  await u.click(bolumSatiri('Temel').getByRole('button', { name: 'Buradan başla' }));
  expect(bolumSatiri('Temel').getByText(/Şu anki oyunun saklanır/)).toBeInTheDocument();
  await u.click(bolumSatiri('Temel').getByRole('button', { name: 'Evet, buradan başla' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Evin ayakkabısı');
  expect(kasa()).not.toContain('6.543.210');
  await u.click(sekme('Bölümler'));
  await u.click(screen.getByRole('button', { name: 'İlk oyununa dön' }));
  await u.click(screen.getByRole('button', { name: 'Evet, ilk oyunuma dön' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Temeli kim bilebilir?');
  expect(kasa()).toContain('6.543.210');
});

test('yeni oyuncuya ilk sayfada başka bölümden başlama yolu gösterilir', async () => {
  const u = ac();
  await u.click(screen.getByRole('button', { name: 'Başka bölümden başla' }));
  await u.click(bolumSatiri('Çatı ve duvar').getByRole('button', { name: 'Buradan başla' }));
  expect(screen.queryByText(/Şu anki oyunun/)).toBeNull();
  await u.click(screen.getByRole('button', { name: 'Evet, buradan başla' }));
  expect(screen.getByText(/Bölüm 6\/11/)).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Başka bölümden başla' })).toBeNull();
});

test('bölüm sıfırlanınca para ve sayfa o bölümün başına döner', async () => {
  const temel = oyun.bolumler.findIndex((b) => b.id === 'temel');
  const son = oyun.bolumler[temel].adimlar.at(-1)!;
  let d = isle(oyun, baslangic(oyun), { tur: 'bolumdenBasla', bolum: temel });
  const basi = d.para;
  while (oyun.bolumler[d.bolum].adimlar[d.adim].id !== son.id) {
    const a = oyun.bolumler[d.bolum].adimlar[d.adim];
    d = isle(oyun, d, a.tur === 'bilgi' || d.adimBitti ? { tur: 'ilerle' } : a.tur === 'konusma' ? { tur: 'sec', secenek: a.dugumler[d.dugum!].secenekler.find((s) => s.kalite === 'iyi')!.id } : { tur: 'goster' });
  }
  if (son.tur !== 'bilgi') d = isle(oyun, d, { tur: 'goster' });
  const u = ac(d);
  await u.click(screen.getByRole('button', { name: 'Temel bölümünü sıfırla' }));
  await u.click(screen.getByRole('button', { name: 'Evet, bölümü sıfırla' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Evin ayakkabısı');
  expect(kasa()).toContain(basi.toLocaleString('tr-TR'));
});

test('bölüm listesinde yalnız bulunulan bölüm sıfırlanır, ötekilerden başlanır; vazgeçince oyun yerinde kalır', async () => {
  const u = ac(adimda('temel-sirasi'));
  await u.click(sekme('Bölümler'));
  expect(bolumSatiri('Temel').queryByRole('button', { name: 'Buradan başla' })).toBeNull();
  await u.click(bolumSatiri('Temel').getByRole('button', { name: 'Temel bölümünü sıfırla' }));
  await u.click(screen.getByRole('button', { name: 'Vazgeç' }));
  expect(screen.getAllByRole('button', { name: 'Buradan başla' })).toHaveLength(10);
  await u.click(sekme('Şantiye'));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Temeli sıraya diz');
});

test('gerçek hikâye cevap verilince görünür, kaynağı yazar ve deftere geçer', async () => {
  const u = ac(adimda('denizlik'));
  expect(screen.queryByRole('heading', { name: 'Gerçek hikâye' })).toBeNull();
  await u.click(screen.getByRole('button', { name: 'Bilmiyorum, doğrusunu göster' }));
  const kutu = screen.getByRole('heading', { name: 'Gerçek hikâye' }).closest('aside')!;
  expect(kutu).toHaveTextContent('parkeci gelememiş');
  expect(kutu).toHaveTextContent('Ekşi Şeyler');
  await u.click(sekme('Defter'));
  expect(screen.queryByRole('heading', { name: 'Başkalarının başına gelenler' })).toBeNull();
  await u.click(sekme('Şantiye'));
  await u.click(screen.getByRole('button', { name: 'Devam' }));
  await u.click(sekme('Defter'));
  expect(screen.getByRole('heading', { name: 'Başkalarının başına gelenler' })).toBeInTheDocument();
  expect(screen.getByText(/parkeci gelememiş/)).toBeInTheDocument();
});

test('hikâyesi olmayan sayfada boş kutu çıkmaz', async () => {
  const u = ac(adimda('haritaci'));
  await u.click(screen.getByRole('button', { name: 'Bilmiyorum, doğrusunu göster' }));
  expect(screen.queryByRole('heading', { name: 'Gerçek hikâye' })).toBeNull();
});
