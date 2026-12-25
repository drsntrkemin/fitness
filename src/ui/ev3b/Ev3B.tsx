import { useEffect, useRef, useState } from 'react';
import type { EvParcasi } from '../../domain/evParcalari';
import { evAsamasi } from '../../domain/evParcalari';
import { BILGI } from './model';
import { evSahnesi, type EvSahnesi, type Gorunum } from './sahne';

const BAKISLAR: { ad: string; g: Gorunum; ister?: EvParcasi }[] = [
  { ad: 'Dışı', g: 0 }, { ad: 'Çatı altı', g: 1, ister: 'cati' }, { ad: 'Üst kat', g: 2, ister: 'kat2' }, { ad: 'Alt kat', g: 3, ister: 'kat1' },
];

/** Oyunla birlikte büyüyen, parmakla çevrilen ev. Dokununca tam ekran açılır; orada katlara bakılır, parçaların adı öğrenilir. */
export default function Ev3B({ parcalar, kis, hal, bozuldu }: { parcalar: Set<EvParcasi>; kis: boolean; hal: string; bozuldu: () => void }) {
  const kucukKutu = useRef<HTMLDivElement>(null), buyukKutu = useRef<HTMLDivElement>(null), pencere = useRef<HTMLDialogElement>(null);
  const sahne = useRef<EvSahnesi | null>(null), acikMi = useRef(false);
  const [secili, setSecili] = useState<string | null>(null);
  const [gorunum, setGorunum] = useState<Gorunum>(0);
  const asama = evAsamasi(parcalar);
  const ilk = useRef({ asama, kis, bozuldu });

  const ac = () => {
    if (acikMi.current || !pencere.current) return;
    acikMi.current = true;
    pencere.current.showModal();
    sahne.current?.yerles(buyukKutu.current!, true);
  };
  const kapandi = () => {
    acikMi.current = false;
    setSecili(null); setGorunum(0);
    sahne.current?.yerles(kucukKutu.current!, false);
  };
  const acRef = useRef(ac);
  acRef.current = ac;

  useEffect(() => {
    const tuval = document.createElement('canvas');
    tuval.setAttribute('aria-hidden', 'true');
    let s: EvSahnesi;
    try {
      s = evSahnesi(tuval, {
        dokun: (ad) => { if (acikMi.current) setSecili((eski) => (eski === ad ? null : ad)); else acRef.current(); },
        bozuldu: ilk.current.bozuldu,
      });
    } catch {
      ilk.current.bozuldu();
      return;
    }
    sahne.current = s;
    s.asama(ilk.current.asama, true);
    s.kis(ilk.current.kis);
    s.yerles(kucukKutu.current!, false);
    return () => { sahne.current = null; s.kapat(); };
  }, []);
  useEffect(() => { sahne.current?.asama(asama); }, [asama]);
  useEffect(() => { sahne.current?.kis(kis); }, [kis]);
  useEffect(() => { sahne.current?.sec(secili); }, [secili]);

  const bak = (g: Gorunum) => { setGorunum(g); setSecili(null); sahne.current?.bak(g); };
  const bakislar = BAKISLAR.filter((b) => !b.ister || parcalar.has(b.ister));
  return (
    <figure className="ev uc">
      <div className="ev-kutu" ref={kucukKutu} role="img" aria-label={`Evin şu anki hâli: ${hal}`} />
      <figcaption>{hal}</figcaption>
      <button type="button" className="ev-ac" onClick={ac}>Yakından bak</button>
      <dialog ref={pencere} className="ev-pencere" aria-label="Eve yakından bak" onClose={kapandi}>
        <div className="ev-kutu" ref={buyukKutu} />
        <button type="button" className="ev-kapat" onClick={() => pencere.current?.close()}>Kapat</button>
        <div className="ev-alt">
          {bakislar.length > 1 && (
            <div className="ev-bak" role="group" aria-label="Nereye bakayım?">
              {bakislar.map((b) => <button key={b.g} type="button" aria-pressed={gorunum === b.g} onClick={() => bak(b.g)}>{b.ad}</button>)}
            </div>
          )}
          <div aria-live="polite">
            <h2>{secili ?? hal}</h2>
            <p>{secili ? BILGI[secili] : 'Parmağınla çevir, iki parmakla yaklaştır. Bir parçaya dokun, ne olduğunu söylesin.'}</p>
          </div>
        </div>
      </dialog>
    </figure>
  );
}
