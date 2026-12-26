import { useEffect, useReducer, useState } from 'react';
import { oyun } from './content';
import { kaydet, yukle } from './domain/kayit';
import { baslangic, eskiSayfa, isle } from './domain/motor';
import type { Durum, Eylem } from './domain/types';
import { AdimKarti } from './ui/AdimKarti';
import { Bolumler, BolumSifirla } from './ui/Bolumler';
import { Defter } from './ui/Defter';
import { Ev } from './ui/Ev';
import { Karne } from './ui/Karne';
import { Kasa } from './ui/Kasa';
import { OlayKarti } from './ui/OlayKarti';
import { Ust } from './ui/Ust';

const SEKMELER = ['Şantiye', 'Bölümler', 'Kasa', 'Defter'] as const;
type Sekme = (typeof SEKMELER)[number];

interface P { ilk?: Durum; sakla?: (d: Durum) => boolean; simdiKaydet?: (d: Durum) => Promise<boolean> }

const buradaKaydet = (d: Durum) => kaydet(d);
const hicbirSey = () => {};

/** Kayıt yeri dışarıdan verilebilir (yapıt sürümü); verilmezse tarayıcıda tutulur. */
export default function App({ ilk, sakla = buradaKaydet, simdiKaydet = async (d) => kaydet(d) }: P) {
  const [d, isleT] = useReducer((s: Durum, e: Eylem) => isle(oyun, s, e), null, () => ilk ?? yukle(oyun) ?? baslangic(oyun));
  const [sekme, setSekme] = useState<Sekme>('Şantiye');
  const [kayitVar, setKayitVar] = useState(true);
  // Geri dönülüp bakılan sayfanın geçmişteki sırası; null ise oyunun kendisi görünür.
  const [bakilan, setBakilan] = useState<number | null>(null);
  const [kayitSozu, setKayitSozu] = useState<'suruyor' | 'oldu' | 'olmadi' | null>(null);
  const yap = (e: Eylem) => { setBakilan(null); setKayitSozu(null); isleT(e); };

  const kaydetDugmesi = async () => {
    setKayitSozu('suruyor');
    const oldu = await simdiKaydet(d);
    setKayitSozu((s) => (s === 'suruyor' ? (oldu ? 'oldu' : 'olmadi') : s)); // bu arada ilerlediyse söz eskimiştir
  };

  useEffect(() => { setKayitVar(sakla(d)); }, [d, sakla]);
  // Yeni adım, olay ya da sekme yukarıdan okunur.
  useEffect(() => { window.scrollTo?.({ top: 0 }); }, [sekme, d.bolum, d.adim, d.olayKuyrugu.length, d.bitti, bakilan]);

  const olay = oyun.olaylar.find((o) => o.id === d.olayKuyrugu[0]);
  const sayfa = bakilan === null ? null : d.gecmis[bakilan];
  const eskiOlay = sayfa?.olay && oyun.olaylar.find((o) => o.id === sayfa.olay);
  const geri = (bakilan ?? d.gecmis.length) - 1;
  return (
    <div className="uygulama">
      <Ust d={d} />
      {!kayitVar && <p role="alert" className="uyari">Bu tarayıcı kayıt tutmuyor. Sayfayı kapatırsan oyun baştan başlar.</p>}
      <main>
        {sekme === 'Şantiye' && (
          <>
            <Ev oyun={oyun} d={d} />
            <div className="gezinti">
              <button type="button" disabled={geri < 0} onClick={() => setBakilan(geri)}><span aria-hidden="true">‹ </span>Geri</button>
              {bakilan === null
                ? <button type="button" disabled={kayitSozu === 'suruyor'} onClick={kaydetDugmesi}>{kayitSozu === 'suruyor' ? 'Kaydediliyor' : 'Kaydet'}</button>
                : <button type="button" onClick={() => setBakilan(bakilan + 1 < d.gecmis.length ? bakilan + 1 : null)}>İleri<span aria-hidden="true"> ›</span></button>}
            </div>
            <div aria-live="polite" className="gezinti-soz">
              {sayfa && <p>Eski sayfaya bakıyorsun. {sayfa.cevapYok ? 'Burada senin cevabın kayıtlı değil, yalnız doğrusu görünüyor.' : 'Cevabın olduğu gibi duruyor, değişmez.'}</p>}
              {!sayfa && kayitSozu === 'oldu' && <p>Kaydedildi. Kapatabilirsin, buradan devam edersin.</p>}
              {!sayfa && kayitSozu === 'olmadi' && <p>Kaydedilemedi. İnternetine bak; özel sekmedeysen normal sekmede aç.</p>}
            </div>
            {sayfa ? (
              <>
                {eskiOlay ? <OlayKarti olay={eskiOlay} yap={hicbirSey} eski />
                  : <AdimKarti key={`eski-${bakilan}`} oyun={oyun} d={eskiSayfa(d, bakilan!)} yap={hicbirSey} eski />}
                <button type="button" className="ana" onClick={() => setBakilan(null)}>Kaldığım yere dön</button>
              </>
            ) : d.bitti ? <Karne oyun={oyun} d={d} yap={yap} />
              : olay ? <OlayKarti key={olay.id} olay={olay} yap={yap} />
              : (
                <>
                  <AdimKarti key={`${d.bolum}-${d.adim}`} oyun={oyun} d={d} yap={yap} />
                  {d.bolum === 0 && d.adim === 0 && <button type="button" className="ikincil" onClick={() => setSekme('Bölümler')}>Başka bölümden başla</button>}
                  <BolumSifirla key={`sifirla-${d.bolum}-${d.adim}`} oyun={oyun} d={d} yap={yap} />
                </>
              )}
          </>
        )}
        {sekme === 'Bölümler' && <Bolumler oyun={oyun} d={d} yap={yap} santiyeyeGit={() => setSekme('Şantiye')} />}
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
  'Bölümler': 'M5 5h14M5 12h14M5 19h9M2 5h.01M2 12h.01M2 19h.01',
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
