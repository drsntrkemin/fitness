import { baslangic, isle, suankiAdim } from '../../src/domain/motor';
import type { Durum, Eylem, Oyun, Secenek } from '../../src/domain/types';

const SIRA: Record<Secenek['kalite'], number> = { iyi: 0, idare: 1, kotu: 2 };

/** Oyunu baştan sona en iyi ya da en kötü seçimlerle oynar; her durumu ziyaret eder. */
export function sonunaKadarOyna(oyun: Oyun, tarz: 'iyi' | 'kotu' | 'bilmiyor', gor: (d: Durum, e: Eylem) => void = () => {}, ilk: Durum = baslangic(oyun)): Durum {
  let d = ilk;
  const yap = (e: Eylem) => { gor(d, e); d = isle(oyun, d, e); };
  for (let i = 0; i < 2000 && !d.bitti; i++) {
    if (d.olayKuyrugu.length) { yap({ tur: 'olayKapat' }); continue; }
    const a = suankiAdim(oyun, d);
    if (a.tur === 'bilgi' || d.adimBitti) { yap({ tur: 'ilerle' }); continue; }
    if (tarz === 'bilmiyor' && a.tur !== 'konusma') { yap({ tur: 'goster' }); continue; }
    switch (a.tur) {
      case 'cagir': {
        const aday = a.secenekler.filter((s) => !d.denenen.includes(s.usta));
        yap({ tur: 'sec', secenek: (tarz === 'kotu' && aday.find((s) => !s.dogru) || aday.find((s) => s.dogru)!).usta });
        break;
      }
      case 'konusma': {
        const s = [...a.dugumler[d.dugum!].secenekler].sort((x, y) => SIRA[x.kalite] - SIRA[y.kalite]);
        yap({ tur: 'sec', secenek: s[tarz === 'iyi' ? 0 : s.length - 1].id });
        break;
      }
      case 'teklif': {
        const kalan = a.teklifler.filter((t) => !d.denenen.includes(t.id));
        const t = tarz === 'iyi' ? kalan.find((x) => x.huy === 'saglam')! : [...kalan].sort((x, y) => x.carpan - y.carpan)[0];
        yap({ tur: 'teklif', teklif: t.id, indirim: 0, odeme: tarz === 'iyi' ? 'asama' : 'pesin' });
        break;
      }
      case 'siparis': yap({ tur: 'siparis', miktar: tarz === 'iyi' ? a.dogru : a.alt * 0.7 }); break;
      case 'sirala': {
        const dogru = a.ogeler.map((o) => o.id);
        yap({ tur: 'sirala', sira: tarz === 'kotu' ? [...dogru].reverse() : dogru });
        break;
      }
      case 'isaretle':
        yap({ tur: 'isaretle', secilenler: a.maddeler.filter((m) => m.isaretlenmeli === (tarz === 'iyi')).map((m) => m.id) });
    }
  }
  return d;
}
