import { useEffect, useRef, useState } from 'react';
import { USTALAR } from '../content/ustalar';
import { karisikSira, karistir } from '../domain/karistir';
import { doldur, para, sayi, sayiOku } from '../domain/metin';
import { birimFiyat, suankiAdim, teklifTutari } from '../domain/motor';
import type {
  BilgiAdimi, CagirAdimi, Durum, Eylem, IsaretleAdimi, KonusmaAdimi, Odeme, Oyun, SiparisAdimi, SiralaAdimi, TeklifAdimi,
} from '../domain/types';
import { Ders, Fark, HikayeKutusu, SonucKutusu, Terimler, ustaAdi, Yuz } from './parcalar';

interface P<A> { oyun: Oyun; d: Durum; adim: A; yap: (e: Eylem) => void }

/** eski: geri dönülüp bakılan sayfa; cevap değişmez, ilerletmez. */
export function AdimKarti({ oyun, d, yap, eski = false }: Omit<P<never>, 'adim'> & { eski?: boolean }) {
  const bolum = oyun.bolumler[d.bolum];
  const adim = suankiAdim(oyun, d);
  return (
    <>
      {d.adim === 0 && !eski && <p className="bolum-ozet"><b>{bolum.ad}</b> {bolum.ozet}</p>}
      <article className="kart">
        <p className="konum">Bölüm {d.bolum + 1}/{oyun.bolumler.length}, {bolum.kisa}<span>{d.adim + 1}/{bolum.adimlar.length}</span></p>
        <h1>{adim.baslik}</h1>
        {adim.tur === 'bilgi' && <Bilgi oyun={oyun} d={d} adim={adim} yap={yap} />}
        {adim.tur === 'cagir' && <Cagir oyun={oyun} d={d} adim={adim} yap={yap} />}
        {adim.tur === 'konusma' && <Konusma oyun={oyun} d={d} adim={adim} yap={yap} />}
        {adim.tur === 'teklif' && <Teklif oyun={oyun} d={d} adim={adim} yap={yap} />}
        {adim.tur === 'siparis' && <Siparis oyun={oyun} d={d} adim={adim} yap={yap} />}
        {adim.tur === 'sirala' && <Sirala oyun={oyun} d={d} adim={adim} yap={yap} />}
        {adim.tur === 'isaretle' && <Isaretle oyun={oyun} d={d} adim={adim} yap={yap} />}
        {adim.hikaye && (adim.tur === 'bilgi' || d.adimBitti) && <HikayeKutusu hikaye={adim.hikaye} />}
        {d.adimBitti && d.sonuc?.cevap && <p className="cevabin">Cevabın: <b>{d.sonuc.cevap}</b></p>}
        <Fark para={d.giris.para - d.para} gun={d.gun - d.giris.gun} />
        {!eski && adim.tur !== 'bilgi' && adim.tur !== 'konusma' && !d.adimBitti && (
          <button type="button" className="ikincil" onClick={() => yap({ tur: 'goster' })}>Bilmiyorum, doğrusunu göster</button>
        )}
        {d.sonuc?.gosterildi && <p className="yardim">Doğrusunu gösterdim. Bu soru puan getirmez, hata da yazmaz.</p>}
        {!eski && (adim.tur === 'bilgi' || d.adimBitti) && <button type="button" className="ana" onClick={() => yap({ tur: 'ilerle' })}>Devam</button>}
        <Terimler idler={adim.terimler} />
      </article>
      {d.para < 0 && <p className="uyari">Kasa eksiye düştü. Oyun borçla devam eder, ama karnede puan kırar.</p>}
    </>
  );
}

function Bilgi({ oyun, d, adim }: P<BilgiAdimi>) {
  return (
    <>
      {adim.metin.map((m) => <p key={m}>{doldur(oyun, d, m)}</p>)}
      {adim.onemli && <p className="onemli">{adim.onemli}</p>}
      {adim.dayanak && <p className="dayanak">Dayanak: {adim.dayanak}</p>}
    </>
  );
}

function Cagir({ d, adim, yap }: P<CagirAdimi>) {
  const secilen = d.adimBitti ? adim.secenekler.find((s) => s.dogru)!.usta : null;
  return (
    <>
      <p>{adim.durumMetni}</p>
      <h2>{adim.soru}</h2>
      <div className="ustalar">
        {karistir(adim.secenekler, adim.id).map(({ usta }) => (
          <button
            key={usta} type="button" className={secilen === usta ? 'usta secili' : 'usta'}
            disabled={d.adimBitti || d.denenen.includes(usta)} onClick={() => yap({ tur: 'sec', secenek: usta })}
          >
            <Yuz usta={usta} /><span><b>{USTALAR[usta].is}</b>{' '}<small>{ustaAdi(d, usta)}</small></span>
          </button>
        ))}
      </div>
      <SonucKutusu sonuc={d.sonuc} />
      {d.adimBitti && d.denenen.length > 0 && <p className="cevabin">Önce şunları aradın: <b>{d.denenen.map((u) => USTALAR[u].is).join(', ')}</b></p>}
      {d.adimBitti && <Ders metin={adim.ders} dayanak={adim.dayanak} />}
    </>
  );
}

function Konusma({ oyun, d, adim, yap }: P<KonusmaAdimi>) {
  const son = useRef<HTMLDivElement>(null);
  const ilkMi = useRef(true);
  useEffect(() => {
    if (ilkMi.current) { ilkMi.current = false; return; }
    son.current?.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
  }, [d.mesajlar.length]);
  const dugum = d.dugum ? adim.dugumler[d.dugum] : null;
  return (
    <>
      {adim.durumMetni && <p>{adim.durumMetni}</p>}
      <div className="kim"><Yuz usta={adim.usta} /><span><b>{ustaAdi(d, adim.usta)}</b> <small>{USTALAR[adim.usta].is}</small></span></div>
      <div className="mesajlar" aria-live="polite">
        {d.mesajlar.map((m, i) => <p key={i} className={`mesaj ${m.kim}`}>{doldur(oyun, d, m.metin)}</p>)}
      </div>
      <div ref={son}>
        {!d.adimBitti && dugum && (
          <div className="cevaplar" role="group" aria-label="Ne dersin?">
            {karistir(dugum.secenekler, adim.id + d.dugum).map((s) => (
              <button key={s.id} type="button" className="cevap" onClick={() => yap({ tur: 'sec', secenek: s.id })}>{s.metin}</button>
            ))}
          </div>
        )}
        {d.adimBitti && d.sonuc && (
          <p role="status" className={`hukum ${d.sonuc.ton}`}>
            {d.sonuc.ton === 'iyi' ? 'İyi idare ettin.' : d.sonuc.ton === 'idare' ? 'İdare eder, daha iyisi vardı.' : 'Bunu aklında tut. İleride karşına çıkabilir.'}
          </p>
        )}
        {d.adimBitti && <Ders metin={adim.ders} dayanak={adim.dayanak} />}
      </div>
    </>
  );
}

const INDIRIMLER = [0, 0.05, 0.1, 0.15];
const ODEMELER: [Odeme, string][] = [
  ['asama', 'İş ilerledikçe öde'], ['pesin', 'Hepsini şimdi öde'], ['sonda', 'Hepsini iş bitince öde'],
];

function Teklif({ oyun, d, adim, yap }: P<TeklifAdimi>) {
  const [secili, setSecili] = useState<string | null>(null);
  const [indirim, setIndirim] = useState(0);
  const [odeme, setOdeme] = useState<Odeme | null>(null);
  const t = adim.teklifler.find((x) => x.id === secili && !d.denenen.includes(x.id));
  return (
    <>
      <p>{adim.durumMetni}</p>
      {!d.adimBitti && (
        <>
          <fieldset className="teklifler">
            <legend>{adim.teklifler.length === 2 ? 'İki' : 'Üç'} kişiyle konuştun, kime verirsin?</legend>
            {karistir(adim.teklifler, adim.id).map((x) => {
              const cekildi = d.denenen.includes(x.id);
              return (
                <label key={x.id} className={cekildi ? 'teklif cekildi' : 'teklif'}>
                  <input type="radio" name="teklif" disabled={cekildi} checked={t?.id === x.id} onChange={() => setSecili(x.id)} />
                  <span className="teklif-bas"><b>{x.ad}</b><b>{para(teklifTutari(oyun, d, adim, x.carpan))}</b></span>
                  <span className="alinti">“{x.soz}”</span>
                  <span className="referans">{cekildi ? 'Artık telefonlarına bakmıyor.' : x.referans}</span>
                  <small>{x.gun} gün · {x.belgeli ? 'Belgesi var' : 'Belge göstermedi'}</small>
                </label>
              );
            })}
          </fieldset>
          <fieldset className="secim">
            <legend>Ne kadar indirim istersin?</legend>
            {INDIRIMLER.map((i) => (
              <label key={i}><input type="radio" name="indirim" checked={indirim === i} onChange={() => setIndirim(i)} /><span>{i ? `%${i * 100}` : 'Yok'}</span></label>
            ))}
          </fieldset>
          <fieldset className="secim dikey">
            <legend>Parayı nasıl ödersin?</legend>
            {ODEMELER.map(([id, ad]) => (
              <label key={id}><input type="radio" name="odeme" checked={odeme === id} onChange={() => setOdeme(id)} /><span>{ad}</span></label>
            ))}
          </fieldset>
          {t && <p className="toplam">Söyleyeceğin fiyat <b>{para(teklifTutari(oyun, d, adim, t.carpan, indirim))}</b></p>}
        </>
      )}
      {d.adimBitti && <p className="anlasma"><Yuz usta={adim.usta} /><span><b>{ustaAdi(d, adim.usta)}</b> <small>ile anlaştın.</small></span></p>}
      <SonucKutusu sonuc={d.adimBitti ? (d.sonuc?.detay?.length ? { ...d.sonuc, metin: d.sonuc.detay[0], detay: d.sonuc.detay.slice(1) } : null) : d.sonuc} />
      {!d.adimBitti && (
        <button type="button" className="ana" disabled={!t || !odeme} onClick={() => t && odeme && yap({ tur: 'teklif', teklif: t.id, indirim, odeme })}>
          Teklifini söyle
        </button>
      )}
      {d.adimBitti && <Ders metin={adim.ders} dayanak={adim.dayanak} />}
    </>
  );
}

function Siparis({ oyun, d, adim, yap }: P<SiparisAdimi>) {
  const ondalik = adim.artis < 1 ? 1 : 0;
  const yaz = (n: number) => sayi(n, ondalik);
  const [metin, setMetin] = useState(yaz(adim.baslangic));
  const [ipucu, setIpucu] = useState(false);
  const miktar = sayiOku(metin);
  const degis = (yon: number) => setMetin(yaz(Math.max(adim.artis, Math.round(((miktar ?? adim.baslangic) + yon * adim.artis) * 10) / 10)));
  const f = oyun.fiyatlar[adim.fiyat];
  return (
    <>
      <p>{doldur(oyun, d, adim.durumMetni)}</p>
      <h2>{adim.soru}</h2>
      {!d.adimBitti && (
        <>
          <div className="sayac">
            <button type="button" aria-label="Azalt" onClick={() => degis(-1)}>−</button>
            <label><span>Miktar ({adim.birim})</span><input inputMode="decimal" value={metin} onChange={(e) => setMetin(e.target.value)} onFocus={(e) => e.target.select()} /></label>
            <button type="button" aria-label="Artır" onClick={() => degis(1)}>+</button>
          </div>
          <p className="toplam">{f.ad}, {para(birimFiyat(oyun, d, adim.fiyat))}/{adim.birim} <b data-testid="siparis-tutar">{miktar ? para(miktar * birimFiyat(oyun, d, adim.fiyat)) : 'Bir sayı yaz'}</b></p>
          {ipucu ? <p className="onemli">{adim.ipucu}</p> : <button type="button" className="ikincil" onClick={() => setIpucu(true)}>Nasıl hesaplanır?</button>}
          <button type="button" className="ana" disabled={!miktar} onClick={() => miktar && yap({ tur: 'siparis', miktar })}>Sipariş ver</button>
        </>
      )}
      <SonucKutusu sonuc={d.sonuc} />
      {d.adimBitti && <Ders metin={`${adim.ipucu} Doğru sipariş ${yaz(adim.dogru)} ${adim.birim} civarıydı.`} dayanak={adim.dayanak} />}
    </>
  );
}

function Sirala({ d, adim, yap }: P<SiralaAdimi>) {
  const [sira, setSira] = useState<string[]>([]);
  const dokun = (id: string) => setSira(sira.includes(id) ? sira.filter((x) => x !== id) : [...sira, id]);
  if (d.adimBitti) {
    return (
      <>
        <ol className="cozum">{adim.ogeler.map((o, i) => {
          const seninki = d.denenen.indexOf(o.id);
          return <li key={o.id}><b>{o.metin}</b> {o.neden}{seninki >= 0 && seninki !== i && <small> Sen {seninki + 1}. sıraya koydun.</small>}</li>;
        })}</ol>
        {!d.sonuc?.gosterildi && <SonucKutusu sonuc={d.sonuc} />}
        <Ders metin={adim.ders} dayanak={adim.dayanak} />
      </>
    );
  }
  return (
    <>
      <h2>{adim.soru}</h2>
      <p className="yardim">İlk yapılacak işten başlayarak sırayla dokun. Yanlışsa tekrar dokunup çıkar.</p>
      <div className="siralar">
        {karisikSira(adim.ogeler, adim.id).map((o) => {
          const n = sira.indexOf(o.id) + 1;
          return (
            <button key={o.id} type="button" aria-pressed={n > 0} onClick={() => dokun(o.id)}>
              {n > 0 ? <span className="no">{n}</span> : <span className="no" aria-hidden="true" />}{' '}{o.metin}
            </button>
          );
        })}
      </div>
      <button type="button" className="ana" disabled={sira.length < adim.ogeler.length} onClick={() => yap({ tur: 'sirala', sira })}>Sırayı kontrol et</button>
    </>
  );
}

function Isaretle({ d, adim, yap }: P<IsaretleAdimi>) {
  const [secilen, setSecilen] = useState<string[]>([]);
  const isaretli = d.adimBitti ? d.denenen : secilen;
  return (
    <>
      <div className="kim-metin">{adim.usta && <Yuz usta={adim.usta} />}<p>{adim.durumMetni}</p></div>
      <h2>{adim.soru}</h2>
      <div className="maddeler">
        {karistir(adim.maddeler, adim.id).map((m) => {
          const var_ = isaretli.includes(m.id);
          const sinif = d.adimBitti ? (var_ === m.isaretlenmeli ? 'dogru' : 'yanlis') : '';
          return (
            <label key={m.id} className={`madde ${sinif}`}>
              <input
                type="checkbox" checked={var_} disabled={d.adimBitti}
                onChange={() => setSecilen(var_ ? secilen.filter((x) => x !== m.id) : [...secilen, m.id])}
              />
              <span>{m.metin}{d.adimBitti && <small>{var_ !== m.isaretlenmeli && <b>{m.isaretlenmeli ? 'Kaçırdın. ' : 'Yanlış işaret. '}</b>}{m.aciklama}</small>}</span>
            </label>
          );
        })}
      </div>
      <SonucKutusu sonuc={d.sonuc} />
      {!d.adimBitti && <button type="button" className="ana" onClick={() => yap({ tur: 'isaretle', secilenler: secilen })}>Kontrol et</button>}
      {d.adimBitti && <Ders metin={adim.ders} dayanak={adim.dayanak} />}
    </>
  );
}
