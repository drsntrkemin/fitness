import { useState } from 'react';
import { EV } from '../content/ev';
import { para, sayi, sayiOku } from '../domain/metin';
import { birimFiyat, toplamGider } from '../domain/motor';
import { tarihYaz } from '../domain/takvim';
import type { Durum, Eylem, Oyun } from '../domain/types';

// Yapıtta dış bağlantıyı görüntüleyici kendisi açar; yeni sekme isteği orada engellenir.
const YENI_SAYFA = import.meta.env.MODE === 'yapit' ? {} : { target: '_blank', rel: 'noreferrer' };

interface P { oyun: Oyun; d: Durum; yap: (e: Eylem) => void }

export function Kasa({ oyun, d, yap }: P) {
  const gider = toplamGider(d);
  const kiyas = oyun.fiyatlar.anahtarTeslim;
  const bolumler = oyun.bolumler.map((b) => ({ ...b, tutar: d.kayitlar.filter((k) => k.bolum === b.id).reduce((t, k) => t + k.tutar, 0) })).filter((b) => b.tutar);
  const enCok = Math.max(1, ...bolumler.map((b) => b.tutar));
  return (
    <section>
      <h1>Kasa</h1>
      <dl className="ozet">
        <div><dt>Harcanan</dt><dd>{para(gider)}</dd></div>
        <div><dt>Evin metrekaresine düşen</dt><dd>{para(gider / EV.toplamAlan)}</dd></div>
      </dl>
      <p className="yardim">Eskişehir’de anahtar teslim evin metrekaresi {para(kiyas.dusuk!)} ile {para(kiyas.yuksek!)} arasında gösteriliyor ({kiyas.kaynak!.ad}).</p>

      {bolumler.length > 0 && (
        <>
          <h2>Para nereye gitti?</h2>
          <ul className="cubuklar">
            {bolumler.map((b) => (
              <li key={b.id}><span>{b.ad}</span><b>{para(b.tutar)}</b><i style={{ width: `${(100 * b.tutar) / enCok}%` }} /></li>
            ))}
          </ul>
          <details className="defter-kayit">
            <summary>Bütün ödemeler ({d.kayitlar.length})</summary>
            <ul>{[...d.kayitlar].reverse().map((k, i) => <li key={i}><span>{k.ad}<small>{tarihYaz(k.gun)}</small></span><b>{para(k.tutar)}</b></li>)}</ul>
          </details>
        </>
      )}

      <h2>Fiyat listesi</h2>
      <p className="yardim">
        25 Aralık 2026’da toplandı ve kendiliğinden yenilenmez. Eskişehir’e özel rakam bulunamayan yerde etiketi öyle yazar.
        Bir kaleme dokunup kendi aldığın teklifi girebilirsin; konuşmalar ve hesaplar ona göre değişir.
      </p>
      <ul className="fiyatlar">{Object.keys(oyun.fiyatlar).map((id) => <FiyatSatiri key={id} id={id} oyun={oyun} d={d} yap={yap} />)}</ul>
    </section>
  );
}

const ETIKET = { 'Eskişehir': 'esk', 'Türkiye geneli': 'tr', Tahmin: 'tah' } as const;

function FiyatSatiri({ id, oyun, d, yap }: P & { id: string }) {
  const f = oyun.fiyatlar[id];
  const simdi = birimFiyat(oyun, d, id);
  const degisti = d.fiyatDegisiklikleri[id] !== undefined;
  const [acik, setAcik] = useState(false);
  const [metin, setMetin] = useState(sayi(simdi, 2));
  const deger = sayiOku(metin);
  return (
    <li>
      <button type="button" className="fiyat-bas" aria-expanded={acik} onClick={() => { setMetin(sayi(simdi, 2)); setAcik(!acik); }}>
        <span>{f.ad}{' '}<small className={`etiket ${ETIKET[f.kapsam]}`}>{f.kapsam}</small>{degisti && <>{' '}<small className="etiket sen">Senin fiyatın</small></>}</span>
        <b>{para(simdi)}<small>/{f.birim}</small></b>
      </button>
      {acik && (
        <div className="fiyat-ic">
          {f.dusuk !== undefined && f.dusuk !== f.yuksek && <p>Kaynaktaki aralık: {para(f.dusuk)} – {para(f.yuksek!)}</p>}
          {f.not && <p>{f.not}</p>}
          <p className="dayanak">{f.tarih}{f.kaynak && <>, <a href={f.kaynak.url} {...YENI_SAYFA}>{f.kaynak.ad}</a></>}</p>
          <label>Kendi fiyatın (TL/{f.birim})<input inputMode="decimal" value={metin} onChange={(e) => setMetin(e.target.value)} /></label>
          <div className="yan-yana">
            <button type="button" className="ana" disabled={!deger} onClick={() => { yap({ tur: 'fiyat', id, deger }); setAcik(false); }}>Kaydet</button>
            {degisti && <button type="button" className="ikincil" onClick={() => { yap({ tur: 'fiyat', id, deger: null }); setAcik(false); }}>Listedekine dön</button>}
          </div>
        </div>
      )}
    </li>
  );
}
