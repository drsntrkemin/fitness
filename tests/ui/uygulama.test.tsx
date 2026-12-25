import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';
import { oyun } from '../../src/content';
import { kaydet } from '../../src/domain/kayit';
import { baslangic } from '../../src/domain/motor';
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

test('sıralama sorusu dokunarak çözülür', async () => {
  const u = ac(adimda('temel-sirasi'));
  for (const ad of ['Grobeton', 'Su yalıtımı ve koruma betonu', 'Kalıp ve temel demiri', 'Denetçinin kontrolü ve tutanak', 'Temel betonu']) {
    await u.click(screen.getByRole('button', { name: new RegExp(`^(\\d )?${ad}`) }));
  }
  await u.click(screen.getByRole('button', { name: 'Sırayı kontrol et' }));
  expect(screen.getByRole('button', { name: 'Devam' })).toBeInTheDocument();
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

test('baştan başlamak ikinci bir onay ister', async () => {
  const u = ac(adimda('haritaci'));
  await u.click(sekme('Yol'));
  await u.click(screen.getByRole('button', { name: 'Baştan başla' }));
  expect(screen.getByText(/bütün ilerlemen silinecek/i)).toBeInTheDocument();
  await u.click(screen.getByRole('button', { name: 'Evet, sil ve baştan başla' }));
  await u.click(sekme('Şantiye'));
  expect(screen.getByRole('heading', { name: 'Arsa senin, iş yeni başlıyor' })).toBeInTheDocument();
});
