import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { oyun } from '../../src/content';
import { baslangic } from '../../src/domain/motor';
import { Acilis } from '../../yapit/Acilis';
import type { Belge } from '../../yapit/kayit';

const bos = (veri?: unknown): Belge => ({
  set: vi.fn(async () => {}),
  onSnapshot: (n) => { n({ exists: veri !== undefined, data: () => veri as Record<string, unknown>, metadata: { fromCache: false } }); return () => {}; },
});

test('hesaptaki oyun kaldığı yerden açılır', async () => {
  const ilk = baslangic(oyun);
  const durum = { ...ilk, adim: 1, para: 1_234_567 };
  render(<Acilis belgeBul={async () => bos({ zaman: 1, bulutGordu: true, durum: JSON.parse(JSON.stringify(durum)) })} depo={null} />);
  expect(await screen.findByTestId('kasa')).toHaveTextContent('1.234.567 TL');
  expect(screen.getByRole('heading', { name: 'İlk telefon' })).toBeInTheDocument();
});

test('ilk hamle hesaba yazılır', async () => {
  const belge = bos();
  render(<Acilis belgeBul={async () => belge} depo={null} />);
  const devam = await screen.findByRole('button', { name: 'Devam' });
  expect(belge.set).not.toHaveBeenCalled();
  await userEvent.click(devam);
  expect(belge.set).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole('alert')).toBeNull();
});

test('hesap cevap vermezse bekletmez: durumu söyler, beklemeden oynatır ve hesaba dokunmaz', async () => {
  vi.useFakeTimers();
  const belge: Belge = { set: vi.fn(async () => {}), onSnapshot: () => () => {} };
  render(<Acilis belgeBul={async () => belge} depo={null} />);
  expect(screen.getByText('Oyunun açılıyor')).toBeInTheDocument();
  await act(() => vi.advanceTimersByTimeAsync(10_500));
  vi.useRealTimers();
  await userEvent.click(screen.getByRole('button', { name: 'Yeni oyun başlat' }));
  await userEvent.click(await screen.findByRole('button', { name: 'Devam' }));
  expect(belge.set).not.toHaveBeenCalled();
});
