import { useState } from 'react';
import { EV } from '../content/ev';
import { karne } from '../domain/karne';
import { para } from '../domain/metin';
import type { Durum, Eylem, Oyun } from '../domain/types';

export function Karne({ oyun, d, yap }: { oyun: Oyun; d: Durum; yap: (e: Eylem) => void }) {
  const k = karne(oyun, d);
  const [onay, setOnay] = useState(false);
  return (
    <article className="kart karne">
      <h1>Karne: {k.unvan}</h1>
      <p className="puan"><b>{k.puan}</b>/100</p>
      <p>{k.yorum}</p>
      {!!d.baslananBolum && <p className="yardim">{oyun.bolumler[d.baslananBolum].ad} bölümünden başladın. Puan yalnız oynadığın bölümleri sayar.</p>}
      <dl className="bedel">
        <div><dt>Doğru karar</dt><dd>{d.dogrular}/{d.kararlar}</dd></div>
        <div><dt>Evin maliyeti</dt><dd>{para(k.gider)}</dd></div>
        <div><dt>Metrekaresi</dt><dd>{para(k.gider / EV.toplamAlan)}</dd></div>
        <div><dt>Süre</dt><dd>{k.gun} gün</dd></div>
        <div><dt>Kasada kalan</dt><dd>{para(d.para)}</dd></div>
      </dl>
      {k.hatalar.length > 0
        ? <><h2>Bir dahaki evde</h2><ul className="hatalar">{k.hatalar.map((h) => <li key={h.ad}><b>{h.ad}</b><span>{h.ders}</span></li>)}</ul></>
        : <p className="onemli">Hiçbir işi geçiştirmedin. Kontrol listelerin gerçek şantiyede de işine yarar.</p>}
      <p className="dayanak">Bu oyun öğretmek için yapıldı. Gerçek inşaatta son sözü belediye, proje müellifleri ve yapı denetim firması söyler.</p>
      {onay
        ? <button type="button" className="ana tehlike" onClick={() => yap({ tur: 'bastanBasla' })}>Evet, bu evi kapat ve yenisine başla</button>
        : <button type="button" className="ana" onClick={() => setOnay(true)}>Yeni eve başla</button>}
    </article>
  );
}
