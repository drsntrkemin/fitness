import { useState } from 'react';
import { TERIMLER } from '../content/terimler';
import type { Durum, Oyun } from '../domain/types';

export function Defter({ oyun, d }: { oyun: Oyun; d: Durum }) {
  const [ara, setAra] = useState('');
  const kucuk = (s: string) => s.toLocaleLowerCase('tr-TR');
  const liste = d.terimler.map((id) => TERIMLER[id]).filter(Boolean)
    .filter((t) => kucuk(t.ad + t.anlam).includes(kucuk(ara.trim())))
    .sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
  const hikayeler = d.gecmis.flatMap((g) => (g.olay ? [] : oyun.bolumler[g.bolum].adimlar[g.adim].hikaye ?? []));
  return (
    <section>
      <h1>Defter</h1>
      {d.hatalar.length > 0 && (
        <>
          <h2>Hatalarından çıkan dersler</h2>
          <ul className="hatalar">{d.hatalar.map((h) => <li key={h}><b>{oyun.hatalar[h].ad}</b><span>{oyun.hatalar[h].ders}</span></li>)}</ul>
        </>
      )}
      {hikayeler.length > 0 && (
        <>
          <h2>Başkalarının başına gelenler</h2>
          <ul className="hikayeler">{hikayeler.map((h) => <li key={h.metin}><span>{h.metin}</span><small>{h.kaynak}</small></li>)}</ul>
        </>
      )}
      <h2>Öğrendiğin kelimeler</h2>
      <p className="yardim">{d.terimler.length} kelime öğrendin, toplam {Object.keys(TERIMLER).length} var. Usta bir laf edince buradan bakarsın.</p>
      {d.terimler.length > 5 && <input type="search" className="ara" placeholder="Kelime ara" aria-label="Kelime ara" value={ara} onChange={(e) => setAra(e.target.value)} />}
      {liste.length > 0
        ? <dl className="sozluk">{liste.map((t) => <div key={t.ad}><dt>{t.ad}</dt><dd>{t.anlam}</dd></div>)}</dl>
        : <p className="bos">{d.terimler.length ? 'Bu kelime defterinde yok.' : 'Şantiyede ilerledikçe yeni kelimeler buraya yazılır.'}</p>}
    </section>
  );
}
