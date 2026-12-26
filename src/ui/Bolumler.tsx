import { useState } from 'react';
import { para } from '../domain/metin';
import { bolumdenBasla } from '../domain/motor';
import { tarihYaz } from '../domain/takvim';
import type { Durum, Eylem, Oyun } from '../domain/types';
import { Onayli } from './parcalar';

export function Bolumler({ oyun, d, yap, santiyeyeGit }: { oyun: Oyun; d: Durum; yap: (e: Eylem) => void; santiyeyeGit: () => void }) {
  // Aynı anda tek bölümün onay kutusu açık durur.
  const [acik, setAcik] = useState<number | null>(null);
  const uygula = (e: Eylem) => { yap(e); santiyeyeGit(); };
  const ilk = d.ilkOyun;
  return (
    <section>
      <h1>Bölümler</h1>
      <p className="yardim">Bir bölümü öğrenmek istersen oradan başla. Öncesi doğru yapılmış sayılır, istediğin kadar tekrar edersin.</p>
      {ilk && (
        <div className="onay">
          <p>İlk oyunun saklı: <b>{ilk.bitti ? 'ev bitti' : `Bölüm ${ilk.bolum + 1}, ${oyun.bolumler[ilk.bolum].kisa}`}</b>, kasada {para(ilk.para)}.</p>
          <Onayli dugme="İlk oyununa dön" evet="Evet, ilk oyunuma dön" onayla={() => uygula({ tur: 'ilkOyunaDon' })}>
            Şimdi oynadığın deneme silinir, ilk oyunun kaldığı yerden sürer.
          </Onayli>
        </div>
      )}
      <ol className="yol">
        {oyun.bolumler.map((b, i) => {
          const hal = d.bitti || i < d.bolum ? 'bitti' : i === d.bolum ? 'simdi' : 'sonra';
          return (
            <li key={b.id} className={hal} aria-current={hal === 'simdi' ? 'step' : undefined}>
              <h2>{b.ad}</h2>
              <span>{b.ozet}</span>
              {hal === 'simdi' && <progress max={b.adimlar.length} value={d.adim} aria-label={`${b.ad} ilerlemesi`} />}
              {hal === 'bitti' && <small>{i < (d.baslananBolum ?? 0) ? 'Doğru yapılmış sayıldı' : 'Tamamlandı'}</small>}
              {hal === 'simdi'
                ? <BolumSifirla oyun={oyun} d={d} yap={uygula} />
                : acik === i
                  ? <Baslat oyun={oyun} d={d} bolum={i} basla={() => uygula({ tur: 'bolumdenBasla', bolum: i })} vazgec={() => setAcik(null)} />
                  : <button type="button" className="ikincil" onClick={() => setAcik(i)}>Buradan başla</button>}
            </li>
          );
        })}
      </ol>
      <Onayli dugme="Bütün oyunu sıfırla" evet="Evet, hepsini sıfırla" onayla={() => uygula({ tur: 'bastanBasla' })} tehlike>
        Bu oyundaki bütün ilerlemen silinecek, ilk bölümden başlayacaksın. Girdiğin fiyatlar kalır.{ilk && ' Saklı duran ilk oyununa dokunulmaz.'}
      </Onayli>
    </section>
  );
}

function Baslat({ oyun, d, bolum, basla, vazgec }: { oyun: Oyun; d: Durum; bolum: number; basla: () => void; vazgec: () => void }) {
  const [s] = useState(() => bolumdenBasla(oyun, d, bolum));
  return (
    <div className="onay">
      <p>{bolum > 0 && 'Önceki bölümler doğru yapılmış sayılır. '}Kasanda {para(s.para)} olur, tarih {tarihYaz(s.gun)}.</p>
      {d.ilkOyun ? <p>Şimdi oynadığın deneme silinir, ilk oyunun saklı kalır.</p> : s.ilkOyun && <p>Şu anki oyunun saklanır, bu sayfadan ona dönebilirsin.</p>}
      <button type="button" className="ana" onClick={basla}>Evet, buradan başla</button>
      <button type="button" className="ikincil" onClick={vazgec}>Vazgeç</button>
    </div>
  );
}

/** Bulunulan bölümü başına alır. Bölümün ilk sayfasında sıfırlanacak bir şey yoktur. */
export function BolumSifirla({ oyun, d, yap }: { oyun: Oyun; d: Durum; yap: (e: Eylem) => void }) {
  if (d.bitti || !d.bolumBasi || (d.adim === 0 && !d.adimBitti)) return null;
  return (
    <Onayli dugme={`${oyun.bolumler[d.bolum].kisa} bölümünü sıfırla`} evet="Evet, bölümü sıfırla" onayla={() => yap({ tur: 'bolumBasinaDon' })}>
      Para, takvim ve cevapların bu bölümün başındaki hâline döner. Önceki bölümler değişmez.
    </Onayli>
  );
}
