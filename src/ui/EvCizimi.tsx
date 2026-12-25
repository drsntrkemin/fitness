import { evParcalari, type EvParcasi } from '../domain/evParcalari';
import { donMevsimi } from '../domain/takvim';
import type { Durum, Oyun } from '../domain/types';

const KOLONLAR = [100, 150, 200, 250];

export function anlat(p: Set<EvParcasi>): string {
  const s: [EvParcasi, string][] = [['bahce', 'Ev bitti, bahçesi düzenlendi'], ['kapi', 'Kapılar ve parke takıldı'], ['cephe', 'Dış yalıtım tamam'],
    ['sap', 'Şap döküldü, kuruyor'], ['siva', 'İç duvarlar sıvandı'], ['pencere', 'Pencereler takıldı'], ['tesisat', 'Borular ve kablolar döşendi'], ['cati', 'Çatı kapandı'], ['duvar', 'Duvarlar örüldü'], ['kat2', 'İki katın iskeleti hazır'],
    ['kat1', 'Birinci katın iskeleti hazır'], ['iskeleKalip', 'Kolon demirleri bağlandı'], ['temel', 'Temel betonu döküldü'], ['filiz', 'Temel demiri bağlandı'], ['grobeton', 'Temelin altı hazır'], ['cukur', 'Çukur açıldı'], ['kazik', 'Evin köşeleri işaretlendi'], ['cit', 'Arsa çevrildi']];
  return s.find(([k]) => p.has(k))?.[1] ?? 'Boş arsa';
}

/** Üç boyutu açamayan telefonda görünen düz çizim. */
export function EvCizimi({ oyun, d }: { oyun: Oyun; d: Durum }) {
  const p = evParcalari(oyun, d);
  const v = (k: EvParcasi) => p.has(k);
  const kis = donMevsimi(d.gun);
  const iskele = (v('iskeleKalip') && !v('kat2')) || (v('pencere') && !v('cephe'));
  const iskeleUst = v('kat1') ? 80 : 122;
  return (
    <figure className={v('iskeleKalip') ? 'ev yuksek' : 'ev'}>
      <svg viewBox={v('iskeleKalip') ? '0 26 360 188' : '0 112 360 102'} role="img" aria-label={`Evin şu anki hâli: ${anlat(p)}`}>
        <defs>
          <pattern id="kareli" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" className="kare" /></pattern>
          <pattern id="tugla" width="12" height="8" patternUnits="userSpaceOnUse">
            <rect width="12" height="8" className="tugla" /><path d="M0 0H12M0 4H12M3 0V4M9 4V8" className="tugla-derz" />
          </pattern>
          <pattern id="tarama" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" className="toprak-cizgi" /></pattern>
        </defs>
        <rect width="360" height="214" fill="url(#kareli)" />

        {/* toprak */}
        <path d={v('cukur') && !v('bahce') ? 'M0 170H76L90 186H270L284 170H360V214H0Z' : 'M0 170H360V214H0Z'} className="toprak" />
        <path d={v('cukur') && !v('bahce') ? 'M0 170H76L90 186H270L284 170H360V214H0Z' : 'M0 170H360V214H0Z'} fill="url(#tarama)" />
        <path d={v('cukur') && !v('bahce') ? 'M0 170H76L90 186H270L284 170H360' : 'M0 170H360'} className="cizgi kalin" />
        {kis && <path d={v('cukur') && !v('bahce') ? 'M0 169H74M286 169H360' : 'M0 169H360'} className="kar" />}

        {v('cit') && !v('bahce') && [10, 28, 46, 314, 332, 350].map((x) => <path key={x} d={`M${x} 170V148M${x - 9} 153H${x + 9}M${x - 9} 163H${x + 9}`} className="cizgi" />)}
        {v('kazik') && !v('temel') && [94, 180, 266].map((x) => (
          <g key={x}><path d={`M${x} ${v('cukur') ? 184 : 172}V${v('cukur') ? 170 : 154}`} className="kazik" /><circle cx={x} cy={v('cukur') ? 168 : 152} r="3" className="kazik-bas" /></g>
        ))}
        {v('grobeton') && <rect x="90" y="183" width="180" height="3" className="yalitim" />}
        {v('filiz') && !v('kat1') && KOLONLAR.map((x) => <path key={x} d={`M${x + 2} 182V156M${x + 8} 182V156`} className="demir" />)}
        {v('temel') && <rect x="94" y="172" width="172" height="11" className="beton" />}

        {v('kat1') && KOLONLAR.map((x) => <rect key={x} x={x} y="130" width="10" height="42" className="beton" />)}
        {v('kat1') && !v('cephe') && <rect x="96" y="124" width="168" height="7" className="beton" />}
        {v('kat2') && KOLONLAR.map((x) => <rect key={x} x={x} y="88" width="10" height="36" className="beton" />)}
        {v('kat2') && !v('cephe') && <rect x="96" y="82" width="168" height="7" className="beton" />}

        {v('duvar') && [[131, 41], [89, 35]].map(([y, h]) => [110, 160, 210].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="40" height={h} fill="url(#tugla)" className="cizgi" />))}
        {v('tesisat') && !v('cephe') && <path d="M118 172V96M118 108H132M226 172V140H240M226 124V98" className="boru" />}
        {v('cephe') && <path d="M98 82H262V172H98Z" className="cephe" />}
        {v('cephe') && <path d="M98 162H262V172H98Z" className="subasman" />}

        {v('duvar') && [[118, 96], [168, 96], [218, 96], [118, 140], [218, 140]].map(([x, y]) => (
          <g key={`${x}${y}`}>
            <rect x={x} y={y} width="24" height="20" className={v('pencere') ? (v('isik') ? 'cam isikli' : 'cam') : 'bosluk'} />
            {v('pencere') && <path d={`M${x + 12} ${y}V${y + 20}`} className="cerceve" />}
          </g>
        ))}
        {v('duvar') && <rect x="170" y="142" width="20" height="30" className={v('kapi') ? 'kapi' : 'bosluk'} />}
        {v('kapi') && <circle cx="186" cy="158" r="1.4" className="kol" />}

        {v('cati') && <><path d="M84 83L180 40L276 83Z" className="cati" /><path d="M98 77H262M119 68H241M140 58H220" className="cati-cizgi" /><rect x="222" y="44" width="11" height="22" className="beton" /></>}
        {v('cati') && kis && <path d="M84 82L180 39L276 82" className="kar" />}
        {iskele && <path d={`M86 172V${iskeleUst}M274 172V${iskeleUst}M78 172V${iskeleUst}M282 172V${iskeleUst}M78 ${iskeleUst + 6}H86M274 ${iskeleUst + 6}H282M78 130H86M274 130H282M78 160L86 140M282 160L274 140`} className="iskele" />}

        {v('bahce') && <><path d="M170 172H190L200 200H160Z" className="yol" /><g className="agac"><path d="M44 170V148M340 170V154" /><circle cx="44" cy="138" r="15" /><circle cx="340" cy="145" r="11" /></g></>}

        {/* paftanın ölçü çizgileri */}
        <g className="olcu">
          <path d="M100 200H260M100 196V204M260 196V204" />
          <text x="180" y="210">11,00 m</text>
          {v('kat2') && <><path d="M294 88V172M290 88H298M290 172H298" /><text x="309" y="133">6,00</text></>}
        </g>
      </svg>
      <figcaption>{anlat(p)}</figcaption>
    </figure>
  );
}
