import {
  CanvasTexture, Color, DirectionalLight, HemisphereLight, type Material, type Mesh, MeshLambertMaterial, PCFShadowMap, PerspectiveCamera, Raycaster,
  RepeatWrapping, Scene, Spherical, SRGBColorSpace, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { evModeli, gorunur } from './model';

/** 0 dışı, 1 çatı altı, 2 üst kat, 3 alt kat */
export type Gorunum = 0 | 1 | 2 | 3;
/** Bu kattan yukarısı kalkar. */
const SINIR = [9, 3, 2, 1];
const HEDEF_Y = [2.6, 5.5, 3.6, 0.6];
const VURGU = new Color('#ff7a2a');

export interface EvSahnesi {
  asama(n: number, hemen?: boolean): void;
  kis(evet: boolean): void;
  bak(g: Gorunum): void;
  /** Çizimi verilen kutuya taşır. Büyükken serbestçe döner ve yaklaşır, küçükken sayfanın kaymasını engellemez. */
  yerles(kutu: HTMLElement, buyuk: boolean): void;
  sec(ad: string | null): void;
  kapat(): void;
}

function doku(boy: number, metre: [number, number], ciz: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = c.height = boy;
  ciz(c.getContext('2d')!);
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(1 / metre[0], 1 / metre[1]);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function evSahnesi(tuval: HTMLCanvasElement, { dokun, bozuldu }: { dokun: (ad: string | null) => void; bozuldu: () => void }): EvSahnesi {
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cizer = new WebGLRenderer({ canvas: tuval, antialias: true, alpha: true });
  cizer.shadowMap.enabled = true;
  cizer.shadowMap.type = PCFShadowMap;
  const sahne = new Scene();
  const kamera = new PerspectiveCamera(34, 1, 1, 200);
  const kontrol = new OrbitControls(kamera, tuval);
  Object.assign(kontrol, { enablePan: false, enableDamping: !azHareket, dampingFactor: 0.08, minDistance: 14, maxDistance: 70, minPolarAngle: 0.25, maxPolarAngle: 1.5, rotateSpeed: 0.8 });

  sahne.add(new HemisphereLight(0xeaf4ff, 0x9a8468, 1.7));
  const gunes = new DirectionalLight(0xfff1d8, 2.6);
  gunes.position.set(14, 22, 16);
  gunes.castShadow = true;
  gunes.shadow.mapSize.set(2048, 2048);
  gunes.shadow.bias = -0.0006;
  gunes.shadow.normalBias = 0.03;
  Object.assign(gunes.shadow.camera, { left: -17, right: 17, top: 19, bottom: -15, near: 1, far: 60 });
  sahne.add(gunes);

  const dokular = {
    tugla: doku(128, [0.6, 0.8], (g) => {
      g.fillStyle = '#e2b9a4'; g.fillRect(0, 0, 128, 128);
      for (let y = 0; y < 4; y++) for (let x = -1; x < 3; x++) { g.fillStyle = ['#c9724f', '#c06a49', '#d07c59'][(x * 2 + y + 5) % 3]; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); }
    }),
    kiremit: doku(64, [0.45, 0.6], (g) => {
      g.fillStyle = '#a5432e'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#bd543a'; g.fillRect(6, 0, 30, 64); g.fillStyle = '#7f3121'; g.fillRect(0, 0, 64, 9);
    }),
    karliKiremit: doku(64, [0.45, 0.6], (g) => {
      g.fillStyle = '#f3f6f8'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#ffffff'; g.fillRect(6, 0, 30, 64); g.fillStyle = '#b9654f'; g.fillRect(0, 0, 64, 5);
    }),
  };
  // geldi: 0→1 yerine iner. kalkti: 0→1 yukarı çekilip gözden çıkar.
  const parcalar = evModeli(dokular).map((p) => ({ ...p, y: p.mesh.position.y, geldi: 0, kalkti: 0 }));
  for (const p of parcalar) sahne.add(p.mesh);
  // Kışın karla kaplanan yüzeyler ve yazlık renkleri
  const ustler = new Map(parcalar.filter((p) => p.ad === 'Toprak' && Array.isArray(p.mesh.material)).map((p) => {
    const m = (p.mesh.material as MeshLambertMaterial[])[0];
    return [m, m.color.getHex()];
  }));
  const cati = parcalar.find((p) => p.ad === 'Kiremit')!.mesh.material as MeshLambertMaterial;
  const malzemeler = new Set(parcalar.flatMap((p) => p.mesh.material as Material | Material[]) as MeshLambertMaterial[]);

  let asama = 0, gorunum: Gorunum = 0, buyuk = false, once = 0, istek = 0, kutu: HTMLElement | null = null;
  let bakis: { phi: number; r: number } | null = null;
  const fark = new Vector3(), yon = new Vector3(), kure = new Spherical();
  const uzaklik = () => (kamera.aspect < 1 ? (gorunum ? 28 : 37) : gorunum ? 27 : 35);

  // Yalnız bir şey değişirken çizilir; ev dururken telefon boşuna çalışmaz.
  const uyan = () => { if (!istek) { once = performance.now(); istek = requestAnimationFrame(kare); } };
  const yaklas = (simdi: number, hedef: number, sure: number, dt: number) => (azHareket ? hedef : hedef ? Math.min(1, simdi + dt / sure) : Math.max(0, simdi - dt / sure));

  function kare(simdi: number) {
    istek = 0;
    const dt = Math.min(0.05, Math.max(0.001, (simdi - once) / 1000)), ivme = azHareket ? 1 : 1 - Math.exp(-dt * 7);
    once = simdi;
    let suruyor = false;
    const dy = (asama < 6 && !gorunum ? -0.2 : HEDEF_Y[gorunum]) - kontrol.target.y;
    if (Math.abs(dy) > 0.004) { kontrol.target.y += dy * ivme; kamera.position.y += dy * ivme; suruyor = true; }
    if (bakis) {
      kure.setFromVector3(fark.copy(kamera.position).sub(kontrol.target));
      const df = bakis.phi - kure.phi, dr = bakis.r - kure.radius;
      kure.phi += df * ivme; kure.radius += dr * ivme;
      kamera.position.copy(kontrol.target).add(fark.setFromSpherical(kure));
      if (Math.abs(df) < 0.004 && Math.abs(dr) < 0.05) bakis = null;
      suruyor = true;
    }
    if (kontrol.update()) suruyor = true;
    yon.copy(kamera.position).sub(kontrol.target).setY(0).normalize();
    for (const p of parcalar) {
      const geldi = gorunur(p, asama) ? yaklas(p.geldi, 1, 0.6, dt) : 0, kalkti = yaklas(p.kalkti, p.kat >= SINIR[gorunum] ? 1 : 0, 0.5, dt);
      if (geldi !== p.geldi || kalkti !== p.kalkti) suruyor = true;
      p.geldi = geldi; p.kalkti = kalkti;
      // Katın içine bakarken kameraya bakan dış duvarlar gizlenir.
      const onde = gorunum > 1 && p.yon !== null && p.yon[0] * yon.x + p.yon[1] * yon.z > 0.25;
      p.mesh.visible = geldi > 0 && kalkti < 1 && !onde;
      p.mesh.position.y = p.y + (p.ad === 'Toprak' ? 0 : (1 - geldi) ** 3 * 1.6) + kalkti ** 2 * 9;
    }
    cizer.render(sahne, kamera);
    if (suruyor) uyan();
  }

  const boyutla = () => {
    const w = kutu?.clientWidth ?? 0, h = kutu?.clientHeight ?? 0;
    if (!w || !h) return;
    cizer.setPixelRatio(Math.min(devicePixelRatio, 2));
    cizer.setSize(w, h, false);
    kamera.aspect = w / h;
    kamera.fov = w < h ? 44 : 34;
    kamera.updateProjectionMatrix();
    uyan();
  };
  const izleyici = new ResizeObserver(boyutla);

  kontrol.target.set(0, -0.2, 0);
  kamera.position.set(0.62, 0.52, 0.9).normalize().multiplyScalar(33).add(kontrol.target);
  kontrol.addEventListener('change', uyan);

  const eskiMalzeme = new Map<Mesh, Mesh['material']>();
  const sec = (ad: string | null) => {
    for (const [m, eski] of eskiMalzeme) { for (const x of [m.material].flat()) x.dispose(); m.material = eski; }
    eskiMalzeme.clear();
    const yak = (x: Material) => { const y = x.clone() as MeshLambertMaterial; y.emissive.copy(VURGU); y.emissiveIntensity = 0.45; return y; };
    if (ad) for (const { ad: a, mesh } of parcalar) if (a === ad) {
      eskiMalzeme.set(mesh, mesh.material);
      mesh.material = Array.isArray(mesh.material) ? mesh.material.map(yak) : yak(mesh.material);
    }
    uyan();
  };

  // Sürükleme değil de dokunma ise altındaki parçayı bildirir.
  const isin = new Raycaster();
  let bas: [number, number, number] | null = null;
  const basildi = (e: PointerEvent) => { bakis = null; bas = [e.clientX, e.clientY, performance.now()]; };
  const birakildi = (e: PointerEvent) => {
    if (!bas || Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) > 7 || performance.now() - bas[2] > 600) return;
    const k = tuval.getBoundingClientRect();
    isin.setFromCamera(new Vector2(((e.clientX - k.left) / k.width) * 2 - 1, 1 - ((e.clientY - k.top) / k.height) * 2), kamera);
    const vurulan = isin.intersectObjects(parcalar.filter((p) => p.mesh.visible).map((p) => p.mesh))[0]?.object;
    dokun(parcalar.find((p) => p.mesh === vurulan)?.ad ?? null);
  };
  const tekerlek = () => { bakis = null; };
  tuval.addEventListener('pointerdown', basildi);
  tuval.addEventListener('pointerup', birakildi);
  tuval.addEventListener('wheel', tekerlek, { passive: true });
  tuval.addEventListener('webglcontextlost', bozuldu);

  return {
    asama(n, hemen) {
      asama = n;
      if (hemen) for (const p of parcalar) p.geldi = gorunur(p, n) ? 1 : 0;
      uyan();
    },
    kis(evet) {
      for (const [m, renk] of ustler) m.color.setHex(evet ? 0xf4f7f9 : renk);
      cati.map = evet ? dokular.karliKiremit : dokular.kiremit;
      uyan();
    },
    bak(g) {
      gorunum = g;
      bakis = { phi: g ? 0.72 : 1.1, r: uzaklik() };
      uyan();
    },
    yerles(yeni, b) {
      kutu = yeni; buyuk = b;
      izleyici.disconnect();
      kutu.append(tuval);
      izleyici.observe(kutu);
      kontrol.enableZoom = buyuk;
      tuval.style.touchAction = buyuk ? 'none' : 'pan-y';
      boyutla();
      if (!buyuk) sec(null);
      this.bak(0);
    },
    sec,
    kapat() {
      cancelAnimationFrame(istek);
      istek = -1; // bundan sonra çizim istenmez
      izleyici.disconnect();
      tuval.removeEventListener('pointerdown', basildi);
      tuval.removeEventListener('pointerup', birakildi);
      tuval.removeEventListener('wheel', tekerlek);
      tuval.removeEventListener('webglcontextlost', bozuldu);
      kontrol.dispose();
      for (const p of parcalar) p.mesh.geometry.dispose();
      for (const x of malzemeler) x.dispose();
      for (const t of Object.values(dokular)) t.dispose();
      gunes.shadow.dispose();
      cizer.dispose();
      cizer.forceContextLoss();
      tuval.remove();
    },
  };
}
