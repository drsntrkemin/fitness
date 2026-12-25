import type { Usta } from '../domain/types';

const k = (ad: string, is: string, renk: string, baret = true): Usta => ({ ad, is, renk, baret });

export const USTALAR: Record<string, Usta> = {
  haritaci: k('Selin Hanım', 'Harita mühendisi', '#2f6f8f'),
  zeminci: k('Kerem Bey', 'Zemin mühendisi', '#7a5a3a'),
  mimar: k('Derya Hanım', 'Mimar', '#4a4f7c', false),
  denetci: k('Nermin Hanım', 'Yapı denetim mühendisi', '#a03a2e'),
  sef: k('Murat Bey', 'Şantiye şefi', '#1f5a46'),
  kepceci: k('Recep', 'Kepçeci', '#b5730c'),
  bayi: k('Kâzım Bey', 'Demir bayii', '#5b6169', false),
  demirci: k('Yaşar Usta', 'Demirci', '#8a3b1c'),
  kalipci: k('Hasan Usta', 'Kalıpçı', '#96621a'),
  betoncu: k('Gökhan', 'Beton santrali', '#5f6b73'),
  yalitimci: k('Ferit Usta', 'Yalıtımcı', '#33424d'),
  duvarci: k('Cemal Usta', 'Duvarcı', '#a8482f'),
  catici: k('İsmail Usta', 'Çatıcı', '#7d2f25'),
  elektrikci: k('Onur', 'Elektrikçi', '#9a7400'),
  tesisatci: k('Halil Usta', 'Su tesisatçısı', '#22648c'),
  pencereci: k('Tuncay', 'Pencereci', '#3f7d86'),
  sivaci: k('Dursun Usta', 'Sıvacı', '#6f6a5c'),
  sapci: k('Veli Usta', 'Şapçı', '#5a5f57'),
  cepheci: k('Sedat Usta', 'Cephe yalıtımcısı', '#4d7a4a'),
  fayansci: k('Nuri Usta', 'Fayansçı', '#2a7a78'),
  boyaci: k('Şaban Usta', 'Boyacı', '#8b4a86', false),
  parkeci: k('Emre', 'Parkeci', '#8a6239', false),
  komsu: k('Hatice Teyze', 'Komşu', '#a14b63', false),
  memur: k('Aylin Hanım', 'SGK memuru', '#4b5d86', false),
};
