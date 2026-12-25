import { useCallback, useEffect, useRef, useState } from 'react';
import App from '../src/App';
import { oyun } from '../src/content';
import { type Depo, tarayiciDeposu } from '../src/domain/kayit';
import { baslangic } from '../src/domain/motor';
import type { Durum } from '../src/domain/types';
import { type Belge, belgeBul as gercekBelge, buluttanOku, type Kayit, kayitci, sec, yereldenOku } from './kayit';

/** Önce kayıtlı oyunu arar, sonra oyunu açar. */
export function Acilis({ belgeBul = gercekBelge, depo = tarayiciDeposu() }: { belgeBul?: () => Promise<Belge | null>; depo?: Depo | null }) {
  const [hazir, setHazir] = useState<{ ilk: Durum; sakla: (d: Durum) => boolean } | null>(null);
  const [gecikti, setGecikti] = useState(false);
  const [yalnizCihazda, setYalnizCihazda] = useState(false);
  const basladi = useRef(false);

  const basla = useCallback((bulut: Kayit | null, belge: Belge | null) => {
    if (basladi.current) return;
    basladi.current = true;
    const secilen = sec(yereldenOku(oyun, depo), bulut);
    const ilk = secilen?.durum ?? baslangic(oyun);
    setYalnizCihazda(!belge);
    setHazir({ ilk, sakla: kayitci({ belge, depo, ilk, bulutGordu: !!belge || !!secilen?.bulutGordu, haber: setYalnizCihazda }) });
  }, [depo]);

  useEffect(() => {
    const t = setTimeout(() => setGecikti(true), 10_000);
    belgeBul()
      .then(async (belge) => basla(belge && await buluttanOku(oyun, belge), belge))
      .catch(() => basla(null, null))
      .finally(() => clearTimeout(t));
    return () => clearTimeout(t);
    // Yalnız açılışta bir kez aranır.
  }, []);

  if (hazir) {
    return (
      <>
        {yalnizCihazda && <p role="status" className="uyari sakin">Oyunun şu an yalnız bu cihazda kayıtlı.</p>}
        <App {...hazir} />
      </>
    );
  }
  return (
    <main className="aciliyor">
      <h1>Oyunun açılıyor</h1>
      {gecikti && (
        <>
          <p>Kayıtlı oyununa henüz ulaşılamadı. İnternetin gelince kendiliğinden açılır.</p>
          <button type="button" className="ana" onClick={() => basla(null, null)}>
            {yereldenOku(oyun, depo) ? 'Bu cihazdaki kayıtla oyna' : 'Yeni oyun başlat'}
          </button>
          <p>Beklemeden başlasan da hesabındaki eski kaydın silinmez.</p>
        </>
      )}
    </main>
  );
}
