import { DUSUK_GUVEN, YUKSEK_GUVEN } from '../domain/motor';
import { para } from '../domain/metin';
import { donMevsimi, tarihYaz } from '../domain/takvim';
import type { Durum } from '../domain/types';

export function guvenSozu(g: number): string {
  return g < DUSUK_GUVEN ? 'Zor adam diyorlar' : g < YUKSEK_GUVEN ? 'Seni tartıyorlar' : 'Sözüne güveniyorlar';
}

export function Ust({ d }: { d: Durum }) {
  return (
    <header className="ust">
      <div className="ust-ic">
        <p className="kutu">
          <span>Kasa</span>
          <b data-testid="kasa" className={d.para < 0 ? 'eksi' : undefined}>{para(d.para)}</b>
        </p>
        <p className="kutu">
          <span>{donMevsimi(d.gun) ? 'Tarih, don mevsimi' : 'Tarih'}</span>
          <b>{tarihYaz(d.gun)}</b>
        </p>
        <div className="kutu">
          <span>Ustalar</span>
          <b className="guven" role="img" aria-label={`Usta güveni 100 üzerinden ${d.guven}: ${guvenSozu(d.guven)}`}>
            {[10, 30, 50, 70, 90].map((e) => <i key={e} className={d.guven >= e ? 'dolu' : ''} />)}
          </b>
        </div>
      </div>
    </header>
  );
}
