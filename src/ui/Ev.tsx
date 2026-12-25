import { Component, lazy, type ReactNode, Suspense, useState } from 'react';
import { evParcalari } from '../domain/evParcalari';
import { donMevsimi } from '../domain/takvim';
import type { Durum, Oyun } from '../domain/types';
import { anlat, EvCizimi } from './EvCizimi';

const Ev3B = lazy(() => import('./ev3b/Ev3B'));

let duzKal: boolean | null = null;
/** Telefon üç boyutu açamıyorsa ya da bir kez bozulduysa düz çizim kullanılır. */
function ucBoyutAcilmaz(): boolean {
  if (duzKal === null) {
    try {
      const deneme = typeof WebGL2RenderingContext === 'undefined' ? null : document.createElement('canvas').getContext('webgl2');
      duzKal = !deneme;
      deneme?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch { duzKal = true; }
  }
  return duzKal;
}

class Yedekli extends Component<{ yedek: ReactNode; children: ReactNode }, { bozuk: boolean }> {
  state = { bozuk: false };
  static getDerivedStateFromError() { return { bozuk: true }; }
  render() { return this.state.bozuk ? this.props.yedek : this.props.children; }
}

export function Ev({ oyun, d }: { oyun: Oyun; d: Durum }) {
  const [duz, setDuz] = useState(ucBoyutAcilmaz);
  const cizim = <EvCizimi oyun={oyun} d={d} />;
  if (duz) return cizim;
  const parcalar = evParcalari(oyun, d), hal = anlat(parcalar);
  return (
    <Yedekli yedek={cizim}>
      <Suspense fallback={<figure className="ev uc"><div className="ev-kutu" /><figcaption>{hal}</figcaption></figure>}>
        <Ev3B parcalar={parcalar} kis={donMevsimi(d.gun)} hal={hal} bozuldu={() => { duzKal = true; setDuz(true); }} />
      </Suspense>
    </Yedekli>
  );
}
