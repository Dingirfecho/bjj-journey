// Escenario 3D: dos figuras articuladas sobre el tatami y una cámara que rota.
import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';

// Orden de articulaciones de GrappleMap (izquierda, derecha).
const J = { toe: 0, heel: 2, ankle: 4, knee: 6, hip: 8, shoulder: 10, elbow: 12, wrist: 14, hand: 16, fingers: 18, core: 20, neck: 21, head: 22 };
// Miembros: [desde, hasta, radio desde, radio hasta, material]
const MIEMBROS = [
  ['heel', 'toe', 0.042, 0.032, 'piel'], ['ankle', 'heel', 0.042, 0.042, 'piel'], ['ankle', 'toe', 0.043, 0.03, 'piel'],
  ['knee', 'ankle', 0.061, 0.04, 'piel'], ['hip', 'knee', 0.093, 0.064, 'short'],
  ['shoulder', 'elbow', 0.066, 0.047, 'remera'], ['elbow', 'wrist', 0.047, 0.031, 'remera'],
  ['wrist', 'hand', 0.033, 0.038, 'piel'], ['hand', 'fingers', 0.037, 0.024, 'piel'],
];
const LADOS = 20;
const v = () => new THREE.Vector3();

class Figura {
  constructor(escena) {
    this.mat = {
      piel: new THREE.MeshStandardMaterial({ roughness: 0.62 }),
      remera: new THREE.MeshStandardMaterial({ roughness: 0.78 }),
      short: new THREE.MeshStandardMaterial({ roughness: 0.85 }),
      pelo: new THREE.MeshStandardMaterial({ roughness: 0.9 }),
      cinta: new THREE.MeshStandardMaterial({ roughness: 0.7 }),
      ojo: new THREE.MeshStandardMaterial({ color: 0x15110f, roughness: 0.4 }),
    };
    this.grupo = new THREE.Group();
    escena.add(this.grupo);
    this.p = Array.from({ length: 23 }, v);
    this.partes = [];
    for (const [a, b, ra, rb, m] of MIEMBROS) for (const lado of [0, 1]) {
      // El cilindro mide 1 y se estira hasta la articulación siguiente.
      const tubo = this.malla(new THREE.CylinderGeometry(rb, ra, 1, 18, 1, true), m);
      const ini = this.malla(new THREE.SphereGeometry(ra, 18, 12), m);
      const fin = this.malla(new THREE.SphereGeometry(rb, 18, 12), m);
      this.partes.push({ a: J[a] + lado, b: J[b] + lado, tubo, ini, fin });
    }
    this.cuello = this.malla(new THREE.CylinderGeometry(0.052, 0.062, 1, 18, 1, true), 'piel');
    // Torso: anillos entre la cadera y el cuello, recalculados en cada cuadro.
    this.anillos = 13;
    const g = (this.torsoGeo = new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((this.anillos * LADOS + 2) * 3), 3));
    const idx = [], base = this.anillos * LADOS, ult = (this.anillos - 1) * LADOS;
    for (let k = 0; k < LADOS; k++) idx.push(base, k, (k + 1) % LADOS);
    for (let i = 0; i < this.anillos - 1; i++) for (let k = 0; k < LADOS; k++) {
      const a = i * LADOS + k, b = i * LADOS + (k + 1) % LADOS;
      idx.push(a, a + LADOS, b, b, a + LADOS, b + LADOS);
    }
    for (let k = 0; k < LADOS; k++) idx.push(base + 1, ult + (k + 1) % LADOS, ult + k);
    g.setIndex(idx);
    // La tapa y los tres tramos de abajo van con el color del short.
    const short = LADOS * 3 + 3 * LADOS * 6;
    g.addGroup(0, short, 1);
    g.addGroup(short, idx.length - short, 0);
    this.torso = new THREE.Mesh(g, [this.mat.remera, this.mat.short]);
    this.torso.castShadow = this.torso.receiveShadow = true;
    this.torso.frustumCulled = false;
    this.mat.remera.side = this.mat.short.side = THREE.DoubleSide;
    this.grupo.add(this.torso);
    // Cabeza con cara mínima, para que se entienda hacia dónde mira.
    this.cabeza = new THREE.Group();
    const craneo = this.malla(new THREE.SphereGeometry(0.1, 28, 20), 'piel', this.cabeza);
    craneo.scale.set(0.86, 1.16, 1);
    const pelo = this.malla(new THREE.SphereGeometry(0.104, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), 'pelo', this.cabeza);
    pelo.scale.set(0.9, 1.16, 1.03); pelo.rotation.x = -0.42; pelo.position.y = 0.006;
    const nariz = this.malla(new THREE.ConeGeometry(0.015, 0.036, 10), 'piel', this.cabeza);
    nariz.position.set(0, -0.012, 0.103); nariz.rotation.x = 0.35;
    for (const s of [-1, 1]) {
      const ojo = this.malla(new THREE.SphereGeometry(0.0105, 10, 8), 'ojo', this.cabeza);
      ojo.position.set(s * 0.032, 0.018, 0.09);
      const oreja = this.malla(new THREE.SphereGeometry(0.022, 12, 10), 'piel', this.cabeza);
      oreja.scale.set(0.45, 1, 0.75); oreja.position.set(s * 0.087, 0, -0.004);
    }
    this.grupo.add(this.cabeza);
    this.t = { x: v(), y: v(), z: v(), a: v(), b: v(), c: v(), m: new THREE.Matrix4(), up: new THREE.Vector3(0, 1, 0) };
  }
  malla(geo, m, padre = this.grupo) {
    const x = new THREE.Mesh(geo, this.mat[m]);
    x.castShadow = x.receiveShadow = true;
    padre.add(x);
    return x;
  }
  vestir(c) { for (const k in c) this.mat[k].color.set(c[k]); }
  tender(tubo, a, b) {
    const { c, up } = this.t;
    c.subVectors(b, a);
    const l = c.length() || 1e-4;
    tubo.position.addVectors(a, b).multiplyScalar(0.5);
    tubo.scale.set(1, l, 1);
    tubo.quaternion.setFromUnitVectors(up, c.divideScalar(l));
  }
  posar() {
    const p = this.p, t = this.t;
    for (const q of this.partes) {
      q.ini.position.copy(p[q.a]); q.fin.position.copy(p[q.b]);
      this.tender(q.tubo, p[q.a], p[q.b]);
    }
    const pelvis = v().addVectors(p[8], p[9]).multiplyScalar(0.5);
    const homb = v().addVectors(p[10], p[11]).multiplyScalar(0.5);
    const cad = v().subVectors(p[8], p[9]).normalize();
    const hom = v().subVectors(p[10], p[11]).normalize();
    const eje0 = v().subVectors(p[20], pelvis).normalize();
    // Espina: debajo de la pelvis, pelvis, core, hombros, base del cuello.
    const curva = new THREE.CatmullRomCurve3([
      pelvis.clone().addScaledVector(eje0, -0.1), pelvis, p[20].clone(), homb.clone().lerp(p[21], 0.35), p[21].clone(),
    ]);
    // [avance, medio ancho, medio fondo]
    const perfil = [[0, 0.07, 0.06], [0.08, 0.135, 0.1], [0.17, 0.165, 0.118], [0.26, 0.16, 0.112], [0.36, 0.146, 0.102], [0.46, 0.146, 0.102],
      [0.56, 0.158, 0.11], [0.65, 0.172, 0.118], [0.73, 0.18, 0.118], [0.8, 0.17, 0.106], [0.87, 0.135, 0.088], [0.94, 0.085, 0.068], [1, 0.058, 0.055]];
    const pos = this.torsoGeo.attributes.position, tan = v(), cen = v(), lado = v(), fr = v();
    let frente = null;
    perfil.forEach(([u, w, d], i) => {
      curva.getPoint(u, cen); curva.getTangent(u, tan);
      lado.copy(cad).lerp(hom, THREE.MathUtils.smoothstep(u, 0.15, 0.8));
      lado.addScaledVector(tan, -lado.dot(tan)).normalize();
      fr.crossVectors(lado, tan).normalize();
      if (i === 9) frente = fr.clone();
      for (let k = 0; k < LADOS; k++) {
        const an = (k / LADOS) * Math.PI * 2, co = Math.cos(an), se = Math.sin(an);
        // Superelipse: más caja que tubo.
        const e = Math.pow(Math.pow(Math.abs(co), 2.6) + Math.pow(Math.abs(se), 2.6), -1 / 2.6);
        pos.setXYZ(i * LADOS + k,
          cen.x + lado.x * co * w * e + fr.x * se * d * e,
          cen.y + lado.y * co * w * e + fr.y * se * d * e,
          cen.z + lado.z * co * w * e + fr.z * se * d * e);
      }
      if (i === 0) pos.setXYZ(this.anillos * LADOS, cen.x, cen.y, cen.z);
      if (i === this.anillos - 1) pos.setXYZ(this.anillos * LADOS + 1, cen.x, cen.y, cen.z);
    });
    pos.needsUpdate = true;
    this.torsoGeo.computeVertexNormals();
    this.tender(this.cuello, p[21], p[22]);
    // La cabeza sigue al cuello y mira hacia donde apunta el pecho.
    t.y.subVectors(p[22], p[21]).normalize();
    t.x.copy(hom).addScaledVector(t.y, -hom.dot(t.y)).normalize();
    t.z.crossVectors(t.x, t.y).normalize();
    if (t.z.dot(frente) < 0 && t.y.dot(tan) > 0) { t.z.negate(); t.x.negate(); }
    t.m.makeBasis(t.x, t.y, t.z);
    this.cabeza.quaternion.setFromRotationMatrix(t.m);
    this.cabeza.position.copy(p[22]);
  }
}

function texturaTatami(claro, linea) {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = claro; x.fillRect(0, 0, 512, 512);
  x.globalAlpha = 0.05; x.fillStyle = linea;
  for (let i = 0; i < 512; i += 6) x.fillRect(0, i, 512, 2);
  x.globalAlpha = 0.5; x.strokeStyle = linea; x.lineWidth = 5; x.strokeRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export class Escenario {
  constructor(lienzo, { alCambiar } = {}) {
    this.lienzo = lienzo; this.alCambiar = alCambiar || (() => {});
    this.r = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true });
    this.r.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.escena = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(36, 1, 0.05, 60);
    this.escena.add(new THREE.HemisphereLight(0xffffff, 0x9a948c, 1.7));
    const sol = new THREE.DirectionalLight(0xffffff, 2.3);
    sol.position.set(1.8, 4.5, 2.4); sol.castShadow = true;
    sol.shadow.mapSize.set(1024, 1024); sol.shadow.radius = 5; sol.shadow.normalBias = 0.02;
    Object.assign(sol.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 0.5, far: 10 });
    this.escena.add(sol);
    this.piso = new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshStandardMaterial({ roughness: 0.95 }));
    this.piso.rotation.x = -Math.PI / 2; this.piso.receiveShadow = true;
    this.escena.add(this.piso);
    this.fig = [new Figura(this.escena), new Figura(this.escena)];
    this.ctl = new OrbitControls(this.cam, lienzo);
    Object.assign(this.ctl, { enableDamping: true, dampingFactor: 0.12, minDistance: 1, maxDistance: 6.5, enablePan: false, maxPolarAngle: Math.PI / 2 - 0.03 });
    this.ctl.addEventListener('change', () => this.pedir());
    this.velocidad = 1; this.tiempo = 0; this.andando = false; this.espera = 0;
    new ResizeObserver(() => this.medir()).observe(lienzo.parentElement);
    this.medir();
  }
  medir() {
    const { clientWidth: w, clientHeight: h } = this.lienzo.parentElement;
    if (!w || !h) return;
    this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.pedir();
  }
  colores({ fondo, tatami, linea, yo, otro }) {
    this.escena.background = new THREE.Color(fondo);
    this.escena.fog = new THREE.Fog(fondo, 5, 12);
    this.piso.material.map?.dispose();
    const t = texturaTatami(tatami, linea); t.repeat.set(14, 14);
    this.piso.material.map = t; this.piso.material.needsUpdate = true;
    this.fig[0].vestir(yo); this.fig[1].vestir(otro);
    this.pedir();
  }
  // conservar: el tramo empalma con el anterior, así que la cámara queda donde está.
  cargar(tec, conservar = false) {
    this.tec = tec; this.tiempo = 0; this.espera = 0;
    if (conservar) { this.ir(0); return; }
    this.ctl.target.copy(this.centro(0));
    this.vista('frente'); this.ir(0);
  }
  get ultimo() { return this.tec.cuadros.length - 1; }
  paso(t = this.tiempo) {
    const c = this.tec.cortes; let i = 0;
    while (i < c.length - 2 && t >= c[i + 1] - 1e-6) i++;
    return i;
  }
  centro(t) {
    const f = this.tec.cuadros[Math.round(t)], c = v();
    for (const j of [20, 43]) c.add(new THREE.Vector3(f[j * 3], f[j * 3 + 1], f[j * 3 + 2]).multiplyScalar(0.0005));
    return c.setY(Math.max(0.25, c.y));
  }
  ir(t) {
    this.tiempo = Math.min(this.ultimo, Math.max(0, t));
    const C = this.tec.cuadros, n = this.ultimo, i = Math.min(n - 1, Math.floor(this.tiempo)), u = this.tiempo - i;
    const a = C[Math.max(0, i - 1)], b = C[i], c = C[i + 1], d = C[Math.min(n, i + 2)];
    const u2 = u * u, u3 = u2 * u;
    // Catmull-Rom con tensión: suaviza sin pasarse de las poses originales.
    const k = 0.35, f = (q) => {
      const m1 = (c[q] - a[q]) * k, m2 = (d[q] - b[q]) * k;
      return ((2 * u3 - 3 * u2 + 1) * b[q] + (u3 - 2 * u2 + u) * m1 + (3 * u2 - 2 * u3) * c[q] + (u3 - u2) * m2) / 1000;
    };
    for (const g of [0, 1]) {
      for (let j = 0; j < 23; j++) { const q = (g * 23 + j) * 3; this.fig[g].p[j].set(f(q), f(q + 1), f(q + 2)); }
      this.fig[g].posar();
    }
    this.alCambiar(this.tiempo, this.paso());
    this.pedir();
  }
  tocar(si) {
    if (si && this.tiempo >= this.ultimo) this.ir(0);
    this.andando = si; this.espera = 0; this.antes = 0; this.alCambiar(this.tiempo, this.paso()); this.pedir();
  }
  vista(cual) {
    const d = 2.95 * Math.max(1, 1.15 / this.cam.aspect), t = this.ctl.target;
    const dir = { frente: [0.75, 0.55, 1], lado: [1, 0.22, -0.15], atras: [-0.75, 0.55, -1], arriba: [0.02, 1, 0.12] }[cual];
    this.cam.position.copy(new THREE.Vector3(...dir).normalize().multiplyScalar(d).add(t));
    this.ctl.update(); this.pedir();
  }
  girar(ang, alza = 0) {
    const o = this.cam.position.clone().sub(this.ctl.target), s = new THREE.Spherical().setFromVector3(o);
    s.theta += ang; s.phi = Math.min(Math.PI / 2 - 0.03, Math.max(0.08, s.phi + alza));
    this.cam.position.copy(o.setFromSpherical(s).add(this.ctl.target)); this.ctl.update(); this.pedir();
  }
  zoom(f) {
    const o = this.cam.position.clone().sub(this.ctl.target);
    o.setLength(Math.min(6.5, Math.max(1, o.length() * f)));
    this.cam.position.copy(o.add(this.ctl.target)); this.ctl.update(); this.pedir();
  }
  pedir() { if (!this.pend) { this.pend = true; requestAnimationFrame((h) => this.cuadro(h)); } }
  cuadro(h) {
    this.pend = false;
    if (this.andando && this.tec) {
      const dt = this.antes ? Math.min(0.1, (h - this.antes) / 1000) : 0;
      this.antes = h;
      if (this.espera > 0) this.espera -= dt * this.velocidad;
      else {
        const p = this.paso(), fin = this.tec.cortes[p + 1];
        // 2 cuadros de GrappleMap por segundo; pausa al terminar cada paso para leer.
        const sig = this.tiempo + dt * 2.2 * this.velocidad;
        if (sig >= fin) {
          this.ir(fin); this.espera = 1.3;
          if (fin >= this.ultimo) { this.andando = false; this.alCambiar(this.tiempo, this.paso()); }
        } else this.ir(sig);
      }
    }
    if (this.tec) {
      // El foco acompaña a la pareja sin cambiar el ángulo elegido.
      const q = this.centro(this.tiempo).sub(this.ctl.target).multiplyScalar(0.08);
      if (q.length() > 0.0005) { this.ctl.target.add(q); this.cam.position.add(q); this.pedir(); }
    }
    this.ctl.update();
    this.r.render(this.escena, this.cam);
    if (this.andando) this.pedir();
  }
}
