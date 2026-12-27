import { type ReactNode, useState } from 'react';
import { TERIMLER } from '../content/terimler';
import { USTALAR } from '../content/ustalar';
import type { Durum, Hikaye, Sonuc } from '../domain/types';

export function ustaAdi(d: Durum, id: string): string {
  return d.ustaAdlari[id] ?? USTALAR[id].ad;
}

export function Yuz({ usta }: { usta: string }) {
  const u = USTALAR[usta];
  return (
    <svg className="yuz" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill={u.renk} />
      <path d="M8 40c1-9 6-12 12-12s11 3 12 12z" fill="#fff" opacity=".88" />
      <circle cx="20" cy="20" r="8" fill="#f2cfae" />
      {u.baret
        ? <path d="M10.5 17.5a9.5 9.5 0 0 1 19 0h1.5v2h-22v-2zM18.5 8h3v7h-3z" fill="#f5b62a" />
        : <path d="M12 19a8 8 0 0 1 16 0c-3-3.5-6-4-8-4s-5 .5-8 4z" fill="#46352b" />}
      <circle cx="17" cy="21.5" r="1" fill="#2b2b2b" /><circle cx="23" cy="21.5" r="1" fill="#2b2b2b" />
    </svg>
  );
}

export function Terimler({ idler }: { idler?: string[] }) {
  const [acik, setAcik] = useState<string | null>(null);
  if (!idler?.length) return null;
  return (
    <section className="terimler" aria-label="Bu adımdaki kelimeler">
      <p>Bu ne demek?</p>
      <div className="cipler">
        {idler.map((id) => (
          <button key={id} type="button" aria-expanded={acik === id} onClick={() => setAcik(acik === id ? null : id)}>{TERIMLER[id].ad}</button>
        ))}
      </div>
      {acik && <p className="anlam">{TERIMLER[acik].anlam}</p>}
    </section>
  );
}

export function SonucKutusu({ sonuc }: { sonuc: Sonuc | null }) {
  return (
    <div role="status" className={sonuc ? `sonuc ${sonuc.ton}` : undefined}>
      {sonuc && <p>{sonuc.metin}</p>}
      {sonuc?.detay?.map((x) => <p key={x}>{x}</p>)}
    </div>
  );
}

export function Ders({ metin, dayanak }: { metin: string; dayanak?: string }) {
  return (
    <aside className="ders">
      <h3>Aklında kalsın</h3>
      <p>{metin}</p>
      {dayanak && <p className="dayanak">Dayanak: {dayanak}</p>}
    </aside>
  );
}

/** Ev yaptıran birinin başına gelen: cevap verildikten sonra okunur. */
export function HikayeKutusu({ hikaye }: { hikaye: Hikaye }) {
  return (
    <aside className="hikaye">
      <h3>Gerçek hikâye</h3>
      <p>{hikaye.metin}</p>
      <p className="dayanak">{hikaye.kaynak}</p>
    </aside>
  );
}

/** Harcanan para ve gün: karar verildikten sonra neyin değiştiğini gösterir. */
export function Fark({ para, gun }: { para: number; gun: number }) {
  if (!para && !gun) return null;
  return (
    <p className="fark">
      {para !== 0 && <span>{`−${para.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} TL`}</span>}
      {gun !== 0 && <span>{`${gun} gün geçti`}</span>}
    </p>
  );
}

/** Geri alınamayan işler ikinci bir dokunuş ister. */
export function Onayli({ dugme, evet, onayla, tehlike, children }: { dugme: string; evet: string; onayla: () => void; tehlike?: boolean; children: ReactNode }) {
  const [soruyor, setSoruyor] = useState(false);
  if (!soruyor) return <button type="button" className="ikincil" onClick={() => setSoruyor(true)}>{dugme}</button>;
  return (
    <div className="onay">
      <p>{children}</p>
      <button type="button" className={tehlike ? 'ana tehlike' : 'ana'} onClick={() => { setSoruyor(false); onayla(); }}>{evet}</button>
      <button type="button" className="ikincil" onClick={() => setSoruyor(false)}>Vazgeç</button>
    </div>
  );
}
