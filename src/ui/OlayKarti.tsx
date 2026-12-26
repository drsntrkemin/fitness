import { para } from '../domain/metin';
import type { Eylem, Olay } from '../domain/types';

export function OlayKarti({ olay, yap, eski = false }: { olay: Olay; yap: (e: Eylem) => void; eski?: boolean }) {
  const { ek, gun } = olay.etki;
  return (
    <article className="kart olay">
      <p className="muhur">Eski hata geri geldi</p>
      <h1>{olay.baslik}</h1>
      <p>{olay.metin}</p>
      <dl className="bedel">
        {ek && <div><dt>{ek.ad}</dt><dd>{para(ek.tutar)}</dd></div>}
        {!!gun && <div><dt>Kaybedilen zaman</dt><dd>{gun} gün</dd></div>}
      </dl>
      <aside className="ders"><h3>Neden oldu?</h3><p>{olay.ders}</p></aside>
      {!eski && <button type="button" className="ana" onClick={() => yap({ tur: 'olayKapat' })}>Öde ve devam et</button>}
    </article>
  );
}
