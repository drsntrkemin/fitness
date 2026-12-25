import { useEffect, useReducer, useState } from 'react';
import { oyun } from './content';
import { kaydet, yukle } from './domain/kayit';
import { baslangic, isle } from './domain/motor';
import type { Durum, Eylem } from './domain/types';
import { AdimKarti } from './ui/AdimKarti';
import { Defter } from './ui/Defter';
import { Ev } from './ui/Ev';
import { Karne } from './ui/Karne';
import { Kasa } from './ui/Kasa';
import { OlayKarti } from './ui/OlayKarti';
import { Ust } from './ui/Ust';
import { Yol } from './ui/Yol';

const SEKMELER = ['Şantiye', 'Yol', 'Kasa', 'Defter'] as const;
type Sekme = (typeof SEKMELER)[number];

/** Kayıt yeri dışarıdan verilebilir (yapıt sürümü); verilmezse tarayıcıda tutulur. */
export default function App({ ilk, sakla = kaydet }: { ilk?: Durum; sakla?: (d: Durum) => boolean }) {
  const [d, yap] = useReducer((s: Durum, e: Eylem) => isle(oyun, s, e), null, () => ilk ?? yukle(oyun) ?? baslangic(oyun));
  const [sekme, setSekme] = useState<Sekme>('Şantiye');
  const [kayitVar, setKayitVar] = useState(true);

  useEffect(() => { setKayitVar(sakla(d)); }, [d, sakla]);
  // Yeni adım, olay ya da sekme yukarıdan okunur.
  useEffect(() => { window.scrollTo?.({ top: 0 }); }, [sekme, d.bolum, d.adim, d.olayKuyrugu.length, d.bitti]);

  const olay = oyun.olaylar.find((o) => o.id === d.olayKuyrugu[0]);
  return (
    <div className="uygulama">
      <Ust d={d} />
      {!kayitVar && <p role="alert" className="uyari">Bu tarayıcı kayıt tutmuyor. Sayfayı kapatırsan oyun baştan başlar.</p>}
      <main>
        {sekme === 'Şantiye' && (
          <>
            <Ev oyun={oyun} d={d} />
            {d.bitti ? <Karne oyun={oyun} d={d} yap={yap} />
              : olay ? <OlayKarti key={olay.id} olay={olay} yap={yap} />
              : <AdimKarti key={`${d.bolum}-${d.adim}`} oyun={oyun} d={d} yap={yap} />}
          </>
        )}
        {sekme === 'Yol' && <Yol oyun={oyun} d={d} yap={yap} santiyeyeGit={() => setSekme('Şantiye')} />}
        {sekme === 'Kasa' && <Kasa oyun={oyun} d={d} yap={yap} />}
        {sekme === 'Defter' && <Defter oyun={oyun} d={d} />}
      </main>
      <nav className="alt" aria-label="Bölümler">
        {SEKMELER.map((s) => (
          <button key={s} type="button" aria-current={s === sekme ? 'page' : undefined} onClick={() => setSekme(s)}>
            <Simge ad={s} />{s}
          </button>
        ))}
      </nav>
    </div>
  );
}

const SIMGELER: Record<Sekme, string> = {
  'Şantiye': 'M3 21V10l9-6 9 6v11M9 21v-6h6v6',
  Yol: 'M5 5h14M5 12h14M5 19h9M2 5h.01M2 12h.01M2 19h.01',
  Kasa: 'M3 7h18v12H3zM3 11h18M7 15h4',
  Defter: 'M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 8h7M8 12h7',
};

function Simge({ ad }: { ad: Sekme }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={SIMGELER[ad]} />
    </svg>
  );
}
