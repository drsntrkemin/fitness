import { useState } from 'react';
import type { Durum, Eylem, Oyun } from '../domain/types';

export function Yol({ oyun, d, yap, santiyeyeGit }: { oyun: Oyun; d: Durum; yap: (e: Eylem) => void; santiyeyeGit: () => void }) {
  const [onay, setOnay] = useState<'bolum' | 'hepsi' | null>(null);
  const uygula = (e: Eylem) => { yap(e); setOnay(null); santiyeyeGit(); };
  return (
    <section>
      <h1>Arsadan anahtara</h1>
      <ol className="yol">
        {oyun.bolumler.map((b, i) => {
          const hal = d.bitti || i < d.bolum ? 'bitti' : i === d.bolum ? 'simdi' : 'sonra';
          return (
            <li key={b.id} className={hal} aria-current={hal === 'simdi' ? 'step' : undefined}>
              <b>{b.ad}</b>
              <span>{b.ozet}</span>
              {hal === 'simdi' && <progress max={b.adimlar.length} value={d.adim} aria-label={`${b.ad} ilerlemesi`} />}
              {hal === 'bitti' && <small>Tamamlandı</small>}
            </li>
          );
        })}
      </ol>
      <div className="islemler">
        {onay === 'bolum' ? (
          <div className="onay">
            <p>Para, takvim ve hatalar bu bölümün başındaki hâline döner.</p>
            <button type="button" className="ana" onClick={() => uygula({ tur: 'bolumBasinaDon' })}>Evet, bölümü yeniden oyna</button>
            <button type="button" className="ikincil" onClick={() => setOnay(null)}>Vazgeç</button>
          </div>
        ) : !d.bitti && <button type="button" className="ikincil" onClick={() => setOnay('bolum')}>Bu bölümü yeniden oyna</button>}
        {onay === 'hepsi' ? (
          <div className="onay">
            <p>Bütün ilerlemen silinecek. Girdiğin fiyatlar kalır.</p>
            <button type="button" className="ana tehlike" onClick={() => uygula({ tur: 'bastanBasla' })}>Evet, sil ve baştan başla</button>
            <button type="button" className="ikincil" onClick={() => setOnay(null)}>Vazgeç</button>
          </div>
        ) : <button type="button" className="ikincil" onClick={() => setOnay('hepsi')}>Baştan başla</button>}
      </div>
    </section>
  );
}
