import {
  BoxGeometry, BufferAttribute, BufferGeometry, CylinderGeometry, DoubleSide, Euler, ExtrudeGeometry, IcosahedronGeometry, Matrix4, Mesh,
  MeshLambertMaterial, Path, Quaternion, Shape, Vector2, Vector3, type MeshLambertMaterialParameters, type Texture,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { EV_SIRASI, type EvParcasi } from '../../domain/evParcalari';

/** Dokunulan parçanın açıklaması. */
export const BILGI: Record<string, string> = {
  Toprak: 'Zemin etüdü bu toprağın ne taşıdığını söyler. Temel ona göre hesaplanır.',
  Çevirme: 'Şantiyeye yabancı girmesin diye, ilk işçiden önce kurulur.',
  'Köşe kazığı': 'Evin tam yerini gösterir. Bir kayarsa bütün ev kayar.',
  'Çakıl dolgu': 'Temelin altına serilip sıkıştırılır, evin düzgün oturmasını sağlar.',
  Grobeton: 'Demirin çamura değmemesi için dökülen ince, temiz taban.',
  'Su yalıtımı': 'Temeli toprağın neminden ayırır. Üstü kapandıktan sonra bir daha ulaşamazsın.',
  'Koruma betonu': 'Demirciler üstünde çalışırken yalıtım örtüsü yırtılmasın diye dökülür.',
  'Temel demiri': 'Altta ve üstte iki kat hasır. Beton basınca, demir çekmeye dayanır.',
  'Radye temel': 'Evin ağırlığını bütün tabana yayan kalın döşeme.',
  'Kolon filizi': 'Aşağıdan yukarı uzanan demir. Üstteki kolonun demiri buna bağlanır.',
  'Kolon demiri': 'Filizlere bağlanıp yükselir. Etrafına kalıp kapanır, içine beton dolar.',
  Etriye: 'Kolon demirini saran kelepçe. Altta ve üstte sık, kancası 135 derece olmalı.',
  Kolon: 'Evi ayakta tutan dikme. Sonradan kesilmez, delinmez.',
  Kiriş: 'Kolonları birbirine bağlayan yatay taşıyıcı. Döşemenin yükünü kolona verir.',
  Döşeme: 'Üstüne bastığın beton. Alt katın tavanı, üst katın zemini.',
  Merdiven: 'İskeletle birlikte dökülür, sonradan eklenmez.',
  İskele: 'Usta yüksekte buradan çalışır. Korkuluğu eksikse iş başlamaz.',
  'Tuğla duvar': 'Odaları ayırır, evi kapatır. Yükü taşımaz.',
  Lento: 'Pencere ve kapı boşluğunun üstündeki küçük kiriş. Olmazsa üstteki tuğla çatlar.',
  'Çatı ahşabı': 'Kiremidin iskeleti. Ahşap kuru ve ilaçlı olmalı.',
  Kiremit: 'Suyu akıtır. Altında ayrıca su yalıtım örtüsü vardır.',
  Baca: 'Çatıyla birleştiği yer en çok su alan yerdir, dibine metal etek konur.',
  'Pis su borusu': 'Kalın boru. Eğimi doğru olmazsa tıkanır.',
  'Su boruları': 'Mavi soğuk, kırmızı sıcak su. Duvar kapanmadan basınçla denenir.',
  'Elektrik hattı': 'Kablo bu boruların içinden geçer. Sıvadan önce fotoğrafını çek.',
  Pencere: 'Kasanın çevresi köpükle dolar, dışına su bandı çekilir.',
  Sıva: 'Tuğlayı ve boruları kapatır. Altındakini görmek için artık kırman gerekir.',
  'Yerden ısıtma': 'Sıvadan sonra serilir, şapın içinde kalır.',
  Şap: 'Isıtma borusunun üstüne dökülen düz tabaka. Kurumadan parke serilmez.',
  'Dış yalıtım': 'Kolon ve kiriş dahil her yeri sarar. Boşluk kalan yer terler.',
  Subasman: 'Duvarın yere yakın kısmı. Yağmur en çok buraya sıçrar.',
  Parke: 'Şapın nemi cihazla ölçüldükten sonra serilir.',
  'Dış kapı': 'En son takılanlardan. Erken takılırsa şantiyede çizilir.',
  'Yürüme yolu': 'Eğimi evden dışarı verilir ki su duvara gelmesin.',
  'Bahçe duvarı': 'Arsanın sınırını belli eder. Yeri aplikasyon krokisine göre belirlenir.',
  Ağaç: 'Eve çok yakın dikilmez, kökü temele ve borulara gider.',
};

export interface Parca {
  ad: string;
  mesh: Mesh;
  /** Görünür olduğu ilk ve son aşama (bkz. evAsamasi). */
  bas: number;
  son: number;
  /** 0 zemin kat, 1 ilk tavan ve üst kat, 2 üst tavan ve çatı ahşabı, 3 kiremit. Yukarısı kalkınca altı görünür. */
  kat: number;
  /** Dış duvarın baktığı yön [x, z]. İçeri bakarken kameraya bakan duvar gizlenir. */
  yon: [number, number] | null;
}

export const gorunur = (p: Parca, asama: number) => asama >= p.bas && asama <= p.son;

type Uc = [number, number, number];
interface Yer { bas: EvParcasi | null; kadar?: EvParcasi; kat?: number; yon?: [number, number]; don?: Uc }
type Delik = [x: number, y: number, en: number, boy: number];

/** Parçanın tamamlandığı aşama numarası. */
const no = (p: EvParcasi) => EV_SIRASI.indexOf(p) + 1;

// Ölçüler metre. Ev 11 × 10 m, iki kat, 50 cm radye temel; arsa 20 × 20 m.
const KX = [-5.3, -1.8, 1.8, 5.3];
const KZ = [-4.8, 0, 4.8];
const KAT = 3;
const DIK = new Vector3(0, 1, 0);

/** Evin bütün parçalarını kurar. Aynı işte gelip giden, aynı adlı parçalar tek çizimde birleşir. */
export function evModeli(doku: { tugla?: Texture; kiremit?: Texture } = {}): Parca[] {
  const m = (color: string, ek: MeshLambertMaterialParameters = {}) => new MeshLambertMaterial({ color, ...ek });
  const M = {
    beton: m('#b3bcc1'), betonKoyu: m('#98a3aa'), demir: m('#a8573a'), etriye: m('#d9541a'), ahsap: m('#d3a566'), ahsapKoyu: m('#a97c45'),
    tugla: m(doku.tugla ? '#ffffff' : '#c9724f', { map: doku.tugla ?? null }), kiremit: m(doku.kiremit ? '#ffffff' : '#b34a33', { map: doku.kiremit ?? null, side: DoubleSide }),
    toprak: m('#a98c66'), ust: m('#cdb891'), cim: m('#7fa765'), cakil: m('#b9b2a3'), membran: m('#26323b'), turuncu: m('#d9541a'), ip: m('#f7f3e8'), cit: m('#3f6f9c'),
    celik: m('#e0a92c'), pis: m('#7a828a'), soguk: m('#2f7fd0'), sicak: m('#d23c2c'), isitma: m('#e8743b'), elektrik: m('#f0b400'), kasa: m('#fbfcfc'),
    cam: m('#9fcbe0', { transparent: true, opacity: 0.55 }), camIsik: m('#ffd978', { emissive: '#e0a030', emissiveIntensity: 0.55 }),
    siva: m('#f4f2ec'), parke: m('#c79a63'), cephe: m('#f3e7cd'), subasman: m('#77858e'), kapi: m('#7a4526'), yaprak: m('#4f8f57'), govde: m('#6b4a30'),
  };

  const parcalar: Parca[] = [];
  const kume = new Map<string, { ad: string; mat: MeshLambertMaterial; yer: Yer; geolar: BufferGeometry[] }>();
  const parcaYap = (ad: string, mesh: Mesh, y: Yer) => {
    mesh.castShadow = ad !== 'Toprak' && mesh.material !== M.cam; mesh.receiveShadow = true;
    parcalar.push({ ad, mesh, bas: y.bas ? no(y.bas) : 0, son: y.kadar ? no(y.kadar) - 1 : EV_SIRASI.length, kat: y.kat ?? 0, yon: y.yon ?? null });
  };
  const koy = (ad: string, geo: BufferGeometry, mat: MeshLambertMaterial, konum: Uc, y: Yer, donus = new Quaternion().setFromEuler(new Euler(...(y.don ?? [0, 0, 0])))) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.clearGroups();
    g.applyMatrix4(new Matrix4().compose(new Vector3(...konum), donus, new Vector3(1, 1, 1)));
    const k = [ad, mat.uuid, y.bas, y.kadar, y.kat, y.yon].join('|');
    const var_ = kume.get(k);
    if (var_) var_.geolar.push(g); else kume.set(k, { ad, mat, yer: y, geolar: [g] });
  };
  const kutu = (ad: string, mat: MeshLambertMaterial, boy: Uc, konum: Uc, y: Yer) => koy(ad, new BoxGeometry(...boy), mat, konum, y);
  /** İki nokta arasında boru ya da kiriş. */
  const cubuk = (ad: string, mat: MeshLambertMaterial, a: Uc, b: Uc, r: number, y: Yer) => {
    const A = new Vector3(...a), u = new Vector3(...b).sub(A), boy = u.length();
    const orta = A.addScaledVector(u, 0.5).toArray() as Uc;
    koy(ad, new CylinderGeometry(r, r, boy, 8), mat, orta, y, new Quaternion().setFromUnitVectors(DIK, u.normalize()));
  };
  const levha = (en: number, boy: number, delikler: Delik[], kalin: number) => {
    const s = new Shape([[-en / 2, 0], [en / 2, 0], [en / 2, boy], [-en / 2, boy]].map(([x, y]) => new Vector2(x, y)));
    for (const [x, y, w, h] of delikler) s.holes.push(new Path([[x - w / 2, y], [x - w / 2, y + h], [x + w / 2, y + h], [x + w / 2, y]].map(([a, b]) => new Vector2(a, b))));
    return new ExtrudeGeometry(s, { depth: kalin, bevelEnabled: false });
  };
  const yatay = (g: BufferGeometry) => g.rotateX(-Math.PI / 2);

  // Arsa: kesiti görünen kalın bir toprak dilimi. Kazıdan duvara kadar çukur açık durur.
  const arsa = (cukurlu: boolean, ust: MeshLambertMaterial, y: Yer) => {
    const mesh = new Mesh(yatay(levha(20, 20, cukurlu ? [[0, 3.5, 13, 12]] : [], 2.3)), [ust, M.toprak]);
    mesh.position.set(0, -2.3, 10);
    parcaYap('Toprak', mesh, y);
  };
  arsa(false, M.ust, { bas: null, kadar: 'cukur' });
  arsa(true, M.ust, { bas: 'cukur', kadar: 'duvar' });
  arsa(false, M.ust, { bas: 'duvar', kadar: 'bahce' });
  arsa(false, M.cim, { bas: 'bahce' });
  kutu('Toprak', M.toprak, [13, 1.1, 12], [0, -1.75, 0.5], { bas: 'cukur', kadar: 'duvar' });

  // Çevirme, köşe kazıkları ve ip
  const cit: Yer = { bas: 'cit', kadar: 'bahce' };
  for (const [x1, z1, x2, z2] of [[-9.7, -9.7, 9.7, -9.7], [-9.7, -9.7, -9.7, 9.7], [9.7, -9.7, 9.7, 9.7], [-9.7, 9.7, -2.5, 9.7], [2.5, 9.7, 9.7, 9.7]]) {
    const n = Math.round(Math.hypot(x2 - x1, z2 - z1) / 2.4);
    for (let i = 0; i <= n; i++) kutu('Çevirme', M.cit, [0.09, 1.3, 0.09], [x1 + (x2 - x1) * i / n, 0.65, z1 + (z2 - z1) * i / n], cit);
    for (const y of [0.45, 1.15]) kutu('Çevirme', M.cit, [Math.abs(x2 - x1) || 0.05, 0.07, Math.abs(z2 - z1) || 0.05], [(x1 + x2) / 2, y, (z1 + z2) / 2], cit);
  }
  const kazik: Yer = { bas: 'kazik', kadar: 'cukur' };
  for (const x of [-5.5, 5.5]) for (const z of [-5, 5]) {
    kutu('Köşe kazığı', M.ahsap, [0.14, 1, 0.14], [x, 0.5, z], kazik);
    kutu('Köşe kazığı', M.turuncu, [0.2, 0.22, 0.2], [x, 1.05, z], kazik);
  }
  for (const z of [-5, 5]) kutu('Köşe kazığı', M.ip, [11, 0.04, 0.04], [0, 0.8, z], kazik);
  for (const x of [-5.5, 5.5]) kutu('Köşe kazığı', M.ip, [0.04, 0.04, 10], [x, 0.8, 0], kazik);

  // Temel, alttan üste
  const alt: Yer = { bas: 'grobeton' };
  kutu('Çakıl dolgu', M.cakil, [12.4, 0.42, 11.4], [0, -0.99, 0], alt);
  kutu('Grobeton', M.betonKoyu, [12.2, 0.08, 11.2], [0, -0.74, 0], alt);
  kutu('Su yalıtımı', M.membran, [12, 0.09, 11], [0, -0.655, 0], alt);
  kutu('Koruma betonu', M.beton, [11.7, 0.12, 10.7], [0, -0.55, 0], alt);
  const hasir: Yer = { bas: 'filiz', kadar: 'temel' };
  for (const y of [-0.42, -0.1]) {
    for (let x = -5.4; x <= 5.41; x += 0.6) kutu('Temel demiri', M.demir, [0.05, 0.05, 10], [x, y, 0], hasir);
    for (let z = -4.9; z <= 4.91; z += 0.6) kutu('Temel demiri', M.demir, [11, 0.05, 0.05], [0, y + 0.05, z], hasir);
  }
  kutu('Radye temel', M.beton, [11.6, 0.5, 10.6], [0, -0.23, 0], { bas: 'temel' });
  for (const x of KX) for (const z of KZ) {
    for (const a of [-0.13, 0.13]) for (const b of [-0.13, 0.13]) {
      kutu('Kolon filizi', M.demir, [0.045, 1.5, 0.045], [x + a, 0.35, z + b], { bas: 'filiz', kadar: 'kat1' });
      kutu('Kolon filizi', M.demir, [0.045, 0.8, 0.045], [x + a, 3.35, z + b], { bas: 'kat1', kadar: 'kat2', kat: 1 });
      kutu('Kolon demiri', M.demir, [0.045, 3.5, 0.045], [x + a * 0.8, 1.75, z + b * 0.8], { bas: 'iskeleKalip', kadar: 'kat1' });
    }
    // Uçlarda 10 cm, ortada 20 cm arayla
    for (let y = 0.1; y < 2.85; y += y < 0.6 || y > 2.15 ? 0.1 : 0.2) for (const e of [-0.16, 0.16]) {
      kutu('Etriye', M.etriye, [0.34, 0.025, 0.025], [x, y, z + e], { bas: 'iskeleKalip', kadar: 'kat1' });
      kutu('Etriye', M.etriye, [0.025, 0.025, 0.34], [x + e, y, z], { bas: 'iskeleKalip', kadar: 'kat1' });
    }
  }

  // İskelet. Kiriş ve döşeme bir üst kata sayılır; o kat kalkınca altındaki odalar görünür.
  for (const k of [0, 1]) {
    const y = k * KAT, bas = k ? 'kat2' : 'kat1', tavan: Yer = { bas, kat: k + 1 };
    for (const x of KX) for (const z of KZ) kutu('Kolon', M.beton, [0.4, KAT - 0.05, 0.4], [x, y + (k ? 1.42 : 1.4), z], { bas, kat: k });
    for (const z of KZ) kutu('Kiriş', M.betonKoyu, [11, 0.42, 0.3], [0, y + 2.62, z], tavan);
    for (const x of KX) kutu('Kiriş', M.betonKoyu, [0.3, 0.42, 10], [x, y + 2.62, 0], tavan);
    koy('Döşeme', yatay(levha(11, 10, k ? [] : [[-1.05, 5.3, 1.2, 4.3]], 0.16)), M.beton, [0, y + 2.83, 5], tavan);
  }
  for (let i = 0; i < 17; i++) kutu('Merdiven', M.beton, [1.1, 0.2, 0.28], [-1.05, 0.08 + i * 0.176, -0.45 - i * 0.255], { bas: 'kat1' });

  const iskele = (h: number, y: Yer) => {
    for (const yan of [1, -1]) {
      for (const x of [6.5, 7.5]) for (const z of [-4.5, -1.5, 1.5, 4.5]) cubuk('İskele', M.celik, [x * yan, 0, z], [x * yan, h, z], 0.045, y);
      for (let t = 2; t < h; t += 2) {
        kutu('İskele', M.ahsap, [1, 0.07, 9.2], [7 * yan, t, 0], y);
        for (const e of [0.5, 1]) if (t + e < h) kutu('İskele', M.celik, [0.05, 0.05, 9.2], [7.5 * yan, t + e, 0], y);
      }
    }
  };
  iskele(3.4, { bas: 'iskeleKalip', kadar: 'kat1' });
  iskele(6.6, { bas: 'kat1', kadar: 'duvar' });
  iskele(6.6, { bas: 'sap', kadar: 'cephe' });

  // Dört cephe
  const CEPHELER: { en: number; don: number; uzak: number; yon: [number, number] }[] = [
    { en: 11, don: 0, uzak: 5, yon: [0, 1] }, { en: 11, don: Math.PI, uzak: 5, yon: [0, -1] },
    { en: 10, don: Math.PI / 2, uzak: 5.5, yon: [1, 0] }, { en: 10, don: -Math.PI / 2, uzak: 5.5, yon: [-1, 0] },
  ];
  CEPHELER.forEach(({ en, don, uzak, yon }, i) => {
    const yer = (disa: number, x: number, y: number): Uc => [yon[0] * (uzak + disa) + Math.cos(don) * x, y, yon[1] * (uzak + disa) - Math.sin(don) * x];
    for (const k of [0, 1]) {
      const y = k * KAT, kapili = i === 0 && k === 0;
      const delikler = (en === 11 ? [-3.55, 0, 3.55] : [-2.4, 2.4]).map((x): Delik => (kapili && x === 0 ? [0, 0.001, 1.15, 2.2] : [x, 0.95, en === 11 ? 1.6 : 1.5, 1.25]));
      const z = (bas: EvParcasi, kadar?: EvParcasi): Yer => ({ bas, kadar, kat: k, yon, don: [0, don, 0] });
      const duvar = (kalin: number) => levha(en - 0.1, 2.42, delikler, kalin);
      koy('Tuğla duvar', duvar(0.2), M.tugla, yer(-0.28, 0, y), z('duvar', 'cephe'));
      koy('Sıva', duvar(0.03), M.siva, yer(-0.31, 0, y), z('siva', 'cephe')); // önce yalnız iç yüz
      koy('Sıva', duvar(0.23), M.siva, yer(-0.31, 0, y), z('cephe'));
      koy('Dış yalıtım', levha(en + 0.24, KAT + (k ? 0.02 : 0), delikler, 0.1), M.cephe, yer(0.02, 0, y), z('cephe'));
      if (!k) for (const [a, b] of kapili ? [[-en / 2 - 0.15, -0.6], [0.6, en / 2 + 0.15]] : [[-en / 2 - 0.15, en / 2 + 0.15]]) {
        koy('Subasman', new BoxGeometry(b - a, 0.55, 0.12), M.subasman, yer(0.1, (a + b) / 2, 0.27), z('cephe'));
      }
      for (const [x, dy, w, h] of delikler) {
        koy('Lento', new BoxGeometry(w + 0.4, 0.15, 0.23), M.beton, yer(-0.18, x, y + 2.28), z('duvar', 'cephe'));
        if (kapili && x === 0) {
          koy('Dış kapı', new BoxGeometry(w, h, 0.1), M.kapi, yer(-0.02, 0, h / 2), z('kapi'));
          koy('Dış kapı', new BoxGeometry(0.06, 0.3, 0.08), M.celik, yer(0.07, 0.42, 1.05), z('kapi'));
          continue;
        }
        const py = y + dy + h / 2;
        for (const [px, q, pw, ph] of [[0, h / 2 - 0.04, w, 0.09], [0, -h / 2 + 0.04, w, 0.09], [-w / 2 + 0.04, 0, 0.09, h], [w / 2 - 0.04, 0, 0.09, h], [0, 0, 0.08, h]]) {
          koy('Pencere', new BoxGeometry(pw, ph, 0.12), M.kasa, yer(-0.02, x + px, py + q), z('pencere'));
        }
        koy('Pencere', new BoxGeometry(w, h, 0.03), M.cam, yer(-0.04, x, py), z('pencere', 'isik'));
        koy('Pencere', new BoxGeometry(w, h, 0.03), M.camIsik, yer(-0.04, x, py), z('isik'));
      }
    }
  });

  // İç duvarlar, tesisat, zemin
  for (const k of [0, 1]) {
    const y = k * KAT;
    for (const [ad, mat, z] of [['Tuğla duvar', M.tugla, { bas: 'duvar', kadar: 'siva', kat: k }], ['Sıva', M.siva, { bas: 'siva', kat: k }]] as [string, MeshLambertMaterial, Yer][]) {
      const dik: Yer = { ...z, don: [0, Math.PI / 2, 0] };
      koy(ad, levha(6.9, 2.42, [[-1.6, 0.001, 0.95, 2.1], [1.8, 0.001, 0.95, 2.1]], 0.14), mat, [1.95, y, 0.1], z);
      koy(ad, levha(4.6, 2.42, [[0.6, 0.001, 0.95, 2.1]], 0.14), mat, [1.75, y, -2.5], dik);
      koy(ad, levha(4.7, 2.42, [[-1, 0.001, 0.95, 2.1]], 0.14), mat, [-1.8, y, 2.4], dik);
    }
    const boru: Yer = { bas: 'tesisat', kadar: 'siva', kat: k };
    cubuk('Pis su borusu', M.pis, [2.15, y - 0.05, -4.45], [2.15, y + 2.98, -4.45], 0.085, boru);
    cubuk('Pis su borusu', M.pis, [2.15, y + 0.12, -4.45], [2.15, y + 0.2, -1.2], 0.07, boru); // eğim kolona doğru iner
    for (const [e, mat] of [[0, M.soguk], [0.16, M.sicak]] as [number, MeshLambertMaterial][]) {
      cubuk('Su boruları', mat, [2.4 + e, y, -4.55], [2.4 + e, y + 2.98, -4.55], 0.035, boru);
      cubuk('Su boruları', mat, [2.4 + e, y + 0.6 + e, -4.55], [4.9, y + 0.6 + e, -4.55], 0.035, boru);
      for (const x of [3.5, 4.6]) cubuk('Su boruları', mat, [x + e, y + 0.6 + e, -4.55], [x + e, y + 1.15, -4.55], 0.03, boru);
    }
    cubuk('Elektrik hattı', M.elektrik, [-1.3, y + 2.25, 0.3], [5, y + 2.25, 0.3], 0.03, boru);
    for (const [x, h] of [[-0.4, 0.4], [1.4, 1.1], [2.7, 0.4], [4.6, 0.4]]) { // priz 40 cm, anahtar 110 cm
      cubuk('Elektrik hattı', M.elektrik, [x, y + 2.25, 0.3], [x, y + h, 0.3], 0.025, boru);
      kutu('Elektrik hattı', M.elektrik, [0.16, 0.16, 0.08], [x, y + h, 0.29], boru);
    }
    const isi: Yer = { bas: 'siva', kadar: 'sap', kat: k };
    for (let i = 0; i < 9; i++) {
      const z = 0.7 + i * 0.45, uc = i % 2 ? -1.3 : 4.9;
      cubuk('Yerden ısıtma', M.isitma, [-1.3, y + 0.07, z], [4.9, y + 0.07, z], 0.03, isi);
      if (i < 8) cubuk('Yerden ısıtma', M.isitma, [uc, y + 0.07, z], [uc, y + 0.07, z + 0.45], 0.03, isi);
    }
    for (const [ad, mat, z] of [['Şap', M.betonKoyu, { bas: 'sap', kadar: 'kapi', kat: k }], ['Parke', M.parke, { bas: 'kapi', kat: k }]] as [string, MeshLambertMaterial, Yer][]) {
      koy(ad, yatay(levha(10.5, 9.5, k ? [[-1.05, 5.05, 1.2, 4.3]] : [], 0.07)), mat, [0, y, 4.75], z);
    }
  }

  // Kırma çatı: önce ahşap iskelet, üstünde kiremit
  const EX = 6.3, EZ = 5.8, TEPE = 2.7, MAHYA = 1.5, SACAK = 6;
  const yuz = (noktalar: Uc[]) => { // doku saçak boyunca ve yokuş yukarı metreyle ölçülür
    const v = noktalar.map((p) => new Vector3(...p));
    const u = v[1].clone().sub(v[0]).normalize(), n = new Vector3().crossVectors(u, v[2].clone().sub(v[0])).normalize(), yukari = new Vector3().crossVectors(n, u);
    const sira = v.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2], g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(sira.flatMap((i) => v[i].toArray())), 3));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(sira.flatMap((i) => { const f = v[i].clone().sub(v[0]); return [f.dot(u), f.dot(yukari)]; })), 2));
    g.computeVertexNormals();
    return g;
  };
  const kiremit: Yer = { bas: 'cati', kat: 3 }, ahsap: Yer = { bas: 'cati', kat: 2 };
  const yuzler: Uc[][] = [
    [[EX, 0, EZ], [EX, 0, -EZ], [0, TEPE, -MAHYA], [0, TEPE, MAHYA]], [[-EX, 0, -EZ], [-EX, 0, EZ], [0, TEPE, MAHYA], [0, TEPE, -MAHYA]],
    [[-EX, 0, EZ], [EX, 0, EZ], [0, TEPE, MAHYA]], [[EX, 0, -EZ], [-EX, 0, -EZ], [0, TEPE, -MAHYA]],
  ];
  for (const n of yuzler) koy('Kiremit', yuz(n), M.kiremit, [0, SACAK + 0.12, 0], kiremit);
  cubuk('Çatı ahşabı', M.ahsapKoyu, [0, SACAK + TEPE, -MAHYA], [0, SACAK + TEPE, MAHYA], 0.09, ahsap);
  for (const x of [-EX, EX]) {
    cubuk('Çatı ahşabı', M.ahsapKoyu, [x, SACAK, -EZ], [x, SACAK, EZ], 0.08, ahsap);
    for (const z of [-EZ, EZ]) cubuk('Çatı ahşabı', M.ahsap, [x, SACAK, z], [0, SACAK + TEPE, Math.sign(z) * MAHYA], 0.075, ahsap);
    for (let z = -5; z <= 5; z++) {
      const a = Math.min(1, (EZ - Math.abs(z)) / (EZ - MAHYA));
      cubuk('Çatı ahşabı', M.ahsap, [x, SACAK, z], [x * (1 - a), SACAK + TEPE * a, z], 0.05, ahsap);
    }
  }
  for (const z of [-EZ, EZ]) {
    cubuk('Çatı ahşabı', M.ahsapKoyu, [-EX, SACAK, z], [EX, SACAK, z], 0.08, ahsap);
    for (let x = -5; x <= 5; x++) {
      const a = 1 - Math.abs(x) / EX;
      cubuk('Çatı ahşabı', M.ahsap, [x, SACAK, z], [x, SACAK + TEPE * a, z - Math.sign(z) * (EZ - MAHYA) * a], 0.05, ahsap);
    }
  }
  for (const z of [-MAHYA, 0, MAHYA]) cubuk('Çatı ahşabı', M.ahsapKoyu, [0, SACAK, z], [0, SACAK + TEPE, z], 0.07, ahsap);
  kutu('Baca', M.tugla, [0.7, 1.7, 0.7], [3, SACAK + 2.1, -1.2], kiremit);
  kutu('Baca', M.beton, [0.95, 0.12, 0.95], [3, SACAK + 3, -1.2], kiremit);

  // Bahçe
  const bahce: Yer = { bas: 'bahce' };
  for (let i = 0; i < 5; i++) kutu('Yürüme yolu', M.beton, [1.7, 0.08, 0.8], [0, 0.04, 5.75 + i * 0.93], bahce);
  kutu('Yürüme yolu', M.beton, [2.2, 0.14, 0.6], [0, 0.07, 5.45], bahce);
  for (const [x, z, b] of [[-7.8, 6.8, 1], [7.6, 7.2, 0.75], [8, -7, 1.15], [-8, -6.4, 0.85]]) {
    cubuk('Ağaç', M.govde, [x, 0, z], [x, 1.7 * b, z], 0.14 * b, bahce);
    koy('Ağaç', new IcosahedronGeometry(1.25 * b, 1), M.yaprak, [x, 2.5 * b, z], bahce);
    koy('Ağaç', new IcosahedronGeometry(0.85 * b, 1), M.yaprak, [x + 0.6 * b, 3.3 * b, z - 0.2], bahce);
  }
  for (const [x, z, w, d] of [[0, -9.8, 20, 0.3], [-9.8, 0, 0.3, 19.3], [9.8, 0, 0.3, 19.3], [-5.8, 9.8, 8.2, 0.3], [5.8, 9.8, 8.2, 0.3]]) {
    kutu('Bahçe duvarı', M.subasman, [w, 0.7, d], [x, 0.35, z], bahce);
  }

  for (const { ad, mat, yer, geolar } of kume.values()) parcaYap(ad, new Mesh(mergeGeometries(geolar), mat), yer);
  return parcalar;
}
