// Makasçı Babun — cizgi-short hikâyesi (~41 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [86, "reveal"], [129, "nomistake"], [212, "place"], [303, "vayd"], [384, "chair"], [428, "idea"], [470, "adopt"],
  [528, "push"], [613, "learn"], [695, "passenger"], [742, "seen"], [782, "complain"], [826, "inspector"], [886, "exam"], [950, "hired"], [992, "pay"], [1100, "news"], [1154, "twist"]];
const END = 1236;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const PX = -300, NX = -400; // maaş masası, şikâyetçinin evi
const TZ = -5;              // ray hattı
let R = {}, THREE;

// ---------- iki nokta arasına uzuv ----------
function limbBetween(m, a, b) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length() || 0.001;
  m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, L, 1);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.multiplyScalar(1 / L));
}

// ---------- babun Cek (+z'ye bakar, boy ~1,9) ----------
function makeBaboon(E) {
  const g = E.group(null), fur = E.mat("#8a7350"), furD = E.mat("#6b573a"), furL = E.mat("#b09a6c"), skin = E.mat("#c9988c"), skinD = E.mat("#8f6a5e"), muz = E.mat("#7d6660"), white = E.mat("#ffffff"), ink = E.mat("#1d1622");
  // gövde
  E.sphere(0.42, fur, [0, 0.78, 0], { parent: g, scale: [0.95, 1.1, 0.78] });
  E.sphere(0.3, furL, [0, 0.74, 0.14], { parent: g, scale: [0.9, 1.15, 0.75] });
  E.sphere(0.4, furD, [0, 1.12, -0.04], { parent: g, scale: [1.12, 0.72, 0.8] }); // yele
  for (const s of [-1, 1]) {
    E.sphere(0.2, fur, [0.24 * s, 0.4, 0.08], { parent: g, scale: [0.95, 1.25, 1.1] });
    E.cyl(0.085, 0.075, 0.34, fur, [0.25 * s, 0.06, 0.08], { parent: g, seg: 10 });
    E.sphere(0.13, skinD, [0.26 * s, 0.07, 0.18], { parent: g, scale: [0.9, 0.5, 1.5] });
  }
  // kuyruk: yanda kavis
  const tail = E.group(g, [0.1, 0.55, -0.3]);
  const pts = [[0, 0, 0], [0.25, 0.12, -0.12], [0.48, 0.34, -0.14], [0.6, 0.62, -0.12], [0.58, 0.88, -0.1]];
  for (let i = 0; i < 4; i++) { const m = E.cyl(0.055, 0.055, 1, fur, [0, 0, 0], { parent: tail, seg: 8, center: true }); limbBetween(m, pts[i], pts[i + 1]); E.sphere(0.056, fur, pts[i + 1], { parent: tail, seg: 10 }); }
  E.sphere(0.09, furD, pts[4], { parent: tail });
  // kafa
  const head = E.group(g, [0, 1.5, 0.08]);
  E.sphere(0.34, fur, [0, 0.02, 0], { parent: head, scale: [1.02, 1, 0.95] });
  E.sphere(0.36, furD, [0, 0.06, -0.08], { parent: head, scale: [1.12, 1.02, 0.85] }); // saç yelesi
  E.sphere(0.27, skin, [0, 0.03, 0.13], { parent: head, scale: [1, 0.95, 0.8] }); // yüz
  // uzun, aşağı bakan köpeksi burun
  E.sphere(0.17, muz, [0, -0.1, 0.34], { parent: head, scale: [0.95, 0.85, 1.25] });
  E.sphere(0.155, muz, [0, -0.17, 0.47], { parent: head, scale: [1.0, 0.8, 1.05] });
  E.sphere(0.07, ink, [0, -0.12, 0.61], { parent: head, scale: [1.2, 0.75, 0.6] }); // burun ucu
  for (const s of [-1, 1]) {
    E.sphere(0.13, fur, [0.28 * s, -0.08, 0.06], { parent: head, scale: [0.9, 1.1, 0.8] }); // yanak tüyleri
    E.sphere(0.09, skin, [0.385 * s, 0.05, -0.02], { parent: head, scale: [0.6, 1.1, 0.8] });
  }
  // ağız: gülümseme yayı
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.017, 8, 20, Math.PI * 0.8), ink);
  mouth.position.set(0, -0.13, 0.575); mouth.rotation.set(0.35, 0, Math.PI * 1.1); E.add(mouth, head);
  const open = E.sphere(0.075, E.mat("#6a2a30"), [0, -0.265, 0.55], { parent: head, scale: [1, 0.75, 0.6] });
  // gözler: yüz yüzeyinde
  const eyes = [-1, 1].map((s) => {
    const e = E.group(head, [0.115 * s, 0.105, 0.325]);
    E.sphere(0.1, white, [0, 0, 0], { parent: e, scale: [1, 1.15, 0.7] });
    const pu = E.sphere(0.05, ink, [0, 0, 0.06], { parent: e, scale: [1, 1.15, 0.6] });
    e.userData.pu = pu;
    const lid = E.sphere(0.107, skinD, [0, 0, 0.005], { parent: e, scale: [1, 1.15, 0.8] }); e.userData.lid = lid;
    return e;
  });
  const brows = [-1, 1].map((s) => E.box(0.19, 0.05, 0.07, furD, [0.125 * s, 0.25, 0.375], { parent: head, center: true }));
  // memur şapkası
  const cap = E.group(head, [0, 0.27, 0.02]);
  const navy = E.mat("#24365e"), gold = E.mat("#f2c23a");
  E.cyl(0.36, 0.31, 0.2, navy, [0, 0.03, 0], { parent: cap, seg: 24 });
  E.cyl(0.315, 0.315, 0.06, gold, [0, 0.02, 0], { parent: cap, seg: 24 });
  E.cyl(0.26, 0.28, 0.03, ink, [0, 0.0, 0.2], { parent: cap, seg: 24 });
  E.sphere(0.06, gold, [0, 0.15, 0.335], { parent: cap, scale: [1, 1, 0.5] });
  // kollar
  const mk = (r, c) => E.cyl(r, r * 0.88, 1, c, [0, 0, 0], { parent: g, seg: 10, center: true });
  const arms = [-1, 1].map((s) => ({ s, up: mk(0.095, fur), lo: mk(0.08, fur), el: E.sphere(0.09, fur, [0, 0, 0], { parent: g, seg: 12 }), hand: E.sphere(0.105, skinD, [0, 0, 0], { parent: g, seg: 14 }) }));
  g.userData = { head, eyes, brows, cap, arms, tail, open, mouth };
  return g;
}
/** o: {x,y,z,ry,s, L,R (dünya noktası ya da yerel [..] 'l' ile), look, up, blink, brow, cap, capY, headRy, headRz, open, bob} — R = ekranda sağ kol (yerel +x) */
function setBaboon(b, o) {
  const u = b.userData; b.visible = true;
  b.position.set(o.x, (o.y || 0) + (o.bob || 0), o.z); b.rotation.set(0, o.ry || 0, 0); b.scale.setScalar(o.s || 1); b.updateMatrixWorld(true);
  u.head.rotation.set(o.headRx || 0, o.headRy || 0, o.headRz || 0);
  u.cap.visible = !!o.cap; u.cap.position.y = 0.27 + (o.capY || 0);
  u.open.visible = !!o.open; u.mouth.visible = !o.open;
  u.eyes.forEach((e) => { e.userData.pu.position.set(0.035 * (o.look || 0), 0.03 * (o.up || 0), 0.06); e.userData.lid.visible = !!o.blink; e.userData.pu.visible = !o.blink; });
  u.brows.forEach((m, i) => { m.rotation.z = (i ? 1 : -1) * (o.brow ?? -0.15); m.position.y = 0.25 + (o.browY || 0); });
  u.tail.rotation.z = o.tail || 0;
  u.arms.forEach((a) => {
    const t = a.s < 0 ? o.L : o.R, sh = [0.34 * a.s, 1.16, 0.06];
    let h = t ? (t.local ? t.local : b.worldToLocal(new THREE.Vector3(...t)).toArray()) : [0.52 * a.s, 0.6, 0.16];
    // kolu en çok 1,15 uzat
    const d = h.map((v, i) => v - sh[i]), L = Math.hypot(...d); if (L > 1.15) h = sh.map((v, i) => v + d[i] * 1.15 / L);
    const bend = Math.max(0, 0.95 - Math.min(L, 0.95)) * 0.45 + 0.04;
    const el = [(sh[0] + h[0]) / 2 + a.s * bend, (sh[1] + h[1]) / 2 - bend * 0.6, (sh[2] + h[2]) / 2 + 0.1];
    limbBetween(a.up, sh, el); limbBetween(a.lo, el, h); a.el.position.set(...el); a.hand.position.set(...h);
  });
}

// ---------- makas kolları ----------
const LX = [-1.0, -0.7, -0.4, -0.1], LLEN = 1.2, LPY = 0.22;
const leverPos = (i, tilt) => [LX[i] - Math.sin(tilt) * LLEN, LPY + Math.cos(tilt) * LLEN, 0.15];
function setLevers(t) { R.levers.forEach((l, i) => (l.rotation.z = t[i] || 0)); }

// ---------- tekerlekli sandalye (+x'e gider) ----------
function makeChair(E) {
  const g = E.group(null), wood = E.mat("#8a5a32"), iron = E.mat("#3a3640");
  const spin = [];
  for (const z of [-0.42, 0.42]) {
    const w = E.group(g, [0, 0.46, z]);
    const tor = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.04, 8, 28), iron); E.add(tor, w);
    for (let i = 0; i < 4; i++) E.box(0.84, 0.035, 0.035, wood, [0, 0, 0], { parent: w, center: true, rot: [0, 0, i * Math.PI / 4] });
    E.sphere(0.07, iron, [0, 0, 0], { parent: w }); spin.push(w);
  }
  E.box(0.8, 0.08, 0.76, wood, [0.02, 0.52, 0], { parent: g });
  E.box(0.08, 0.75, 0.72, wood, [-0.42, 0.58, 0], { parent: g });
  for (const z of [-0.3, 0.3]) E.box(0.4, 0.05, 0.05, iron, [-0.6, 0.86, z], { parent: g });
  E.box(0.06, 0.4, 0.06, iron, [0.62, 0.1, 0.2], { parent: g }); E.cyl(0.1, 0.1, 0.06, iron, [0.62, 0.1, 0.24], { parent: g, rot: [Math.PI / 2, 0, 0], center: true, seg: 14 });
  // battaniye
  E.box(0.86, 0.46, 0.1, E.mat("#b8392e"), [0.06, 0.36, 0.22], { parent: g });
  E.box(0.87, 0.07, 0.11, E.mat("#f0d9a0"), [0.06, 0.44, 0.222], { parent: g });
  g.userData = { spin }; g.visible = false; return g;
}
function setChair(x, z, roll = 0) { R.chair.visible = true; R.chair.position.set(x, 0, z); R.chair.userData.spin.forEach((w) => (w.rotation.z = -roll)); }
const VSEAT = 0.4; // Vayd kartının sandalyedeki yüksekliği

// ---------- tren ----------
function wheelAt(E, p, x, r) { for (const z of [-0.95, 0.95]) E.cyl(r, r, 0.14, E.mat("#2b2830"), [x, r + 0.12, z], { parent: p, rot: [Math.PI / 2, 0, 0], center: true, seg: 18 }); }
function makeLoco(E) {
  const g = E.group(null), green = E.mat("#2f6b4a"), blk = E.mat("#2b2830"), red = E.mat("#b8392e"), brass = E.mat("#e0b040");
  E.box(5.2, 0.35, 1.9, red, [0, 0.75, 0], { parent: g });
  E.cyl(0.8, 0.8, 3.2, green, [0.9, 1.95, 0], { parent: g, rot: [0, 0, Math.PI / 2], center: true, seg: 24 });
  E.cyl(0.84, 0.84, 0.25, blk, [2.5, 1.95, 0], { parent: g, rot: [0, 0, Math.PI / 2], center: true, seg: 24 });
  for (const x of [0.1, 1.5]) E.cyl(0.83, 0.83, 0.1, brass, [x, 1.95, 0], { parent: g, rot: [0, 0, Math.PI / 2], center: true, seg: 24 });
  E.cyl(0.32, 0.2, 1.1, blk, [2.0, 2.6, 0], { parent: g, seg: 16 }); E.sphere(0.32, brass, [0.8, 2.75, 0], { parent: g });
  E.box(1.7, 2.1, 1.9, green, [-1.6, 1.1, 0], { parent: g }); E.box(2.1, 0.16, 2.2, blk, [-1.6, 3.2, 0], { parent: g });
  E.box(0.9, 0.8, 1.94, E.mat("#bfe0f0"), [-1.6, 2.15, 0], { parent: g });
  E.cone(0.7, 0.9, red, [2.95, 0.2, 0], { parent: g, rot: [0, 0, -Math.PI / 2 + 0.3], seg: 5 });
  for (const x of [-1.7, -0.5, 0.7, 1.9]) wheelAt(E, g, x, 0.45);
  g.visible = false; return g;
}
function makeCarriage(E, col = "#a8483a") {
  const g = E.group(null), w = E.mat(col, { map: E.T.planks(col, 6) }), cream = E.mat("#f2e2c0"), dark = E.mat("#5a3a30"), blk = E.mat("#2b2830");
  E.box(5.6, 0.2, 2, blk, [0, 0.75, 0], { parent: g });
  E.box(5.4, 0.85, 0.1, w, [0, 0.95, 0.95], { parent: g });
  E.box(5.4, 0.55, 0.1, cream, [0, 2.95, 0.95], { parent: g });
  for (const x of [-2.45, -0.85, 0.85, 2.45]) E.box(0.5, 1.15, 0.1, cream, [x, 1.8, 0.95], { parent: g });
  E.box(5.4, 2.5, 0.1, dark, [0, 0.95, -0.9], { parent: g });
  for (const x of [-2.68, 2.68]) E.box(0.1, 2.5, 1.9, w, [x, 0.95, 0], { parent: g });
  E.box(5.8, 0.2, 2.4, blk, [0, 3.5, 0], { parent: g });
  for (const x of [-1.8, 1.8]) wheelAt(E, g, x, 0.38);
  g.visible = false; return g;
}
function makeFlat(E) {
  const g = E.group(null), w = E.mat("#8a5a32", { map: E.T.planks("#8a5a32", 5) });
  E.box(3.4, 0.35, 2, w, [0, 0.8, 0], { parent: g }); E.box(3.4, 0.12, 2.05, E.mat("#2b2830"), [0, 0.7, 0], { parent: g });
  for (const x of [-1.1, 1.1]) wheelAt(E, g, x, 0.36);
  E.box(0.8, 0.12, 0.2, E.mat("#2b2830"), [1.9, 0.62, 0], { parent: g });
  g.visible = false; return g;
}
function newsPic(g, x, y, w, h) {
  const cx = x + w / 2, cy = y + h * 0.58; const c = (dx, dy, rx, ry, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(cx + dx, cy + dy, rx, ry, 0, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); };
  g.strokeStyle = "#1d1622"; c(0, 0, 95, 92, "#8a7350"); c(0, 14, 66, 62, "#c9988c"); c(0, 44, 38, 36, "#7d6660"); c(-26, -14, 18, 22, "#fff"); c(26, -14, 18, 22, "#fff");
  g.fillStyle = "#1d1622"; for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 24, cy - 12, 8, 0, 7); g.fill(); } g.beginPath(); g.ellipse(cx, cy + 30, 14, 9, 0, 0, 7); g.fill();
  g.fillStyle = "#24365e"; g.fillRect(cx - 88, cy - 128, 176, 58); g.strokeRect(cx - 88, cy - 128, 176, 58); g.fillStyle = "#1d1622"; g.fillRect(cx - 100, cy - 76, 200, 14); g.fillStyle = "#f2c23a"; g.beginPath(); g.arc(cx, cy - 100, 14, 0, 7); g.fill();
}
function makeSemaphore(E, x, z) {
  const g = E.group(null, [x, 0, z]);
  E.cyl(0.1, 0.13, 4.4, E.mat("#f4efe4"), [0, 0, 0], { parent: g, seg: 10 }); E.cone(0.2, 0.4, E.mat("#b8392e"), [0, 4.4, 0], { parent: g, seg: 10 });
  const arm = E.group(g, [0, 3.9, 0.14]);
  E.box(1.2, 0.3, 0.06, E.mat("#d8352a"), [0.6, 0, 0], { parent: arm, center: true }); E.box(0.14, 0.34, 0.12, E.mat("#ffffff"), [0.95, 0, 0], { parent: arm, center: true });
  g.userData = { arm }; return g;
}

export function build(E) {
  const { S, T } = E; THREE = E.THREE;
  // ================= KAROO / DEMİRYOLU =================
  E.ground(T.sand("#d9b878"), 900, 0.18);
  const sleeper = E.mat("#6b4a30"), rail = E.mat("#8d8f98"), ballast = E.mat("#b3a48c", { map: T.stone("#b3a48c") });
  const track = (z) => {
    E.box(120, 0.05, 2.9, ballast, [0, 0, z], { texel: 0.4 });
    for (let x = -24; x <= 24; x += 0.8) E.box(0.28, 0.07, 2.3, sleeper, [x, 0.04, z]);
    for (const s of [-0.8, 0.8]) E.box(120, 0.1, 0.1, rail, [0, 0.1, z + s]);
  };
  track(TZ); track(TZ - 4.2);
  for (const s of [-0.8, 0.8]) E.box(13.6, 0.1, 0.1, rail, [8, 0.1, TZ - 2.1 + s], { rot: [0, 0.315, 0] }); // makas bağlantısı
  // tepeler (Karoo kopjeleri)
  S.hills({ z: -95, col: "#b89a5c" }); S.clouds({ n: 6, z: -130, y: 42 });
  for (const [x, z, r, h] of [[-26, -60, 12, 9], [20, -70, 16, 11], [48, -62, 11, 8], [-55, -75, 18, 12]]) { const c = E.cyl(r * 0.45, r, h, E.mat("#b07a4a"), [x, 0, z], { seg: 12 }); c.castShadow = false; }
  let k = 0; for (const [x, z] of [[-6, -12.5], [-3.2, -13], [2.4, -13.4], [6.8, -12.6], [10, -14], [-9.5, -13.6], [-7.5, -2.4], [8.5, -2.2], [13, -13], [-13, -12.4]]) S.bush(x, z, 0.5 + (k++ % 3) * 0.18, k % 2 ? "#8a9a52" : "#a3a058");
  S.tree(-8.5, -16, { type: "round", s: 1.1, col: "#8a9a4a" }); S.tree(12, -18, { type: "round", s: 1.3, col: "#8a9a4a" });
  // makasçı kulübesi
  R.hut = E.group(null, [4.4, 0, -2.2]);
  E.box(2.4, 2.5, 1.9, E.mat("#3f7a8a", { map: T.planks("#4f8a9a", 6) }), [0, 0, 0], { parent: R.hut }); E.box(2.8, 0.18, 2.4, E.mat("#b8392e"), [0, 2.5, 0], { parent: R.hut });
  E.box(0.8, 1.8, 0.06, E.mat("#f2e2c0"), [0.5, 0, 0.96], { parent: R.hut }); E.box(0.7, 0.7, 0.06, E.mat("#bfe0f0"), [-0.6, 1.2, 0.96], { parent: R.hut });
  // makas kolları
  R.lever = E.group(null);
  E.box(1.5, 0.22, 0.6, E.mat("#4a4650"), [-0.55, 0, 0], { parent: R.lever }); E.box(1.55, 0.06, 0.64, E.mat("#e0b040"), [-0.55, 0.2, 0], { parent: R.lever });
  R.levers = LX.map((x, i) => {
    const l = E.group(null, [x, LPY, 0]); const c = i % 2 ? "#f4f4f4" : "#d8352a";
    E.cyl(0.04, 0.055, LLEN - 0.1, E.mat(c), [0, 0, 0], { parent: l, seg: 10 }); E.cyl(0.05, 0.055, 0.2, E.mat(i % 2 ? "#d8352a" : "#f4f4f4"), [0, 0.5, 0], { parent: l, seg: 10 });
    E.sphere(0.085, E.mat("#2b2830"), [0, LLEN, 0], { parent: l }); return l;
  });
  R.sem = makeSemaphore(E, -1.3, -2.9);
  // tabelalar
  const post = (x, z, tex, w, h, y) => { const g = E.group(null, [x, 0, z]); for (const s of [-1, 1]) E.cyl(0.06, 0.06, y + h / 2, E.mat("#6b4a30"), [s * w * 0.42, 0, 0], { parent: g, seg: 8 }); E.label(tex, w, h, [0, y, 0.08], { parent: g }); return g; };
  R.station = post(-0.4, -1.4, T.sign("UITENHAGE", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", size: 120, sub: "GÜNEY AFRİKA · 1880'LER" }), 2.9, 1.1, 2.0);
  R.score = post(-0.3, -1.5, T.sign("HATA: 0", { bg: "#23543a", fg: "#ffffff", border: "#f2c23a", size: 140, sub: "9 YIL" }), 1.7, 0.75, 2.35);
  R.loco = makeLoco(E); R.car = makeCarriage(E); R.car2 = makeCarriage(E, "#3f5f8a"); R.flat1 = makeFlat(E); R.flat2 = makeFlat(E);
  R.chair = makeChair(E);
  R.jack = makeBaboon(E);

  // ================= MAAŞ MASASI =================
  S.room({ x: PX, w: 8, d: 6, h: 4, wall: T.wallpaper("#e8d3a0", "#dcc488", "stripe"), floor: T.planks("#9a6a42"), floorRep: 0.4, window: false, door: false });
  E.label(T.sign("MAAŞ GÜNÜ", { bg: "#24365e", fg: "#f4ecd6", border: "#f2c23a", size: 130 }), 1.9, 0.6, [PX, 3.0, -2.93]);
  S.table(PX, 0, { w: 2.4, d: 1.1, col: "#7a4a2a" });
  const gold = E.mat("#c9ccd4"), gold2 = E.mat("#aeb2bc");
  R.coins = [];
  [[-0.62, 0.25, 6], [-0.36, 0.3, 8], [-0.5, 0.05, 6]].forEach(([x, z, n]) => { for (let i = 0; i < n; i++) R.coins.push(E.cyl(0.11, 0.11, 0.035, i % 2 ? gold : gold2, [PX + x + 0.01 * Math.sin(i * 2.3), 0.95 + i * 0.037, z], { seg: 18 })); });
  R.coinTag = E.label(T.sign("20 SENT", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", size: 130 }), 0.72, 0.27, [PX - 0.45, 0.82, 0.58]);
  R.beer = E.group(null, [PX + 0.45, 0.95, 0.25]);
  E.cyl(0.14, 0.14, 0.26, E.mat("#7a3f14"), [0, 0, 0], { parent: R.beer, seg: 18 });           // dolu yarı
  E.cyl(0.115, 0.14, 0.03, E.mat("#fff3d0"), [0, 0.26, 0], { parent: R.beer, seg: 18 });        // köpük çizgisi
  E.cyl(0.14, 0.14, 0.24, E.mat("#cfe3c4", { transparent: true, opacity: 0.75 }), [0, 0.28, 0], { parent: R.beer, seg: 18 }); // boş yarı
  E.cyl(0.06, 0.14, 0.16, E.mat("#cfe3c4", { transparent: true, opacity: 0.75 }), [0, 0.52, 0], { parent: R.beer, seg: 18 });
  E.cyl(0.055, 0.06, 0.2, E.mat("#cfe3c4"), [0, 0.68, 0], { parent: R.beer, seg: 14 });
  E.cyl(0.065, 0.065, 0.06, E.mat("#e0b040"), [0, 0.88, 0], { parent: R.beer, seg: 14 });
  R.beerTag = E.label(T.sign("YARIM BİRA", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", size: 120 }), 0.72, 0.27, [PX + 0.42, 0.82, 0.58]);

  // ================= ŞİKÂYETÇİNİN EVİ =================
  S.room({ x: NX, w: 8, d: 6, h: 4, wall: T.wallpaper("#b9cfd8", "#a9c0ca", "diamond"), floor: T.planks("#7a5236"), floorRep: 0.4, window: true, door: false });
  S.frame(NX - 1.0, 2.3, -2.95, { w: 1.0, h: 1.2, kind: "portrait" });
  S.shelf(NX - 2.6, -2.6); S.rug(NX, 0.4, 4, 3, "#8a3a4a");
  R.news = E.group(null);
  E.label(T.newspaper("BABUN MEMUR OLDU!", { date: "UITENHAGE", picDraw: newsPic }), 0.8, 0.98, [0, 0, 0], { parent: R.news });

  // ================= KARAKTERLER =================
  E.actor("vayd", { skin: "#efc8a0", shirt: "#4a6a8a", pants: "#3a3640", hat: "cap", hatCol: "#24365e", beard: "#8a5a32", moustache: "#8a5a32", buttons: "#f2c23a", seed: 7 });
  E.actor("yolcu", { skin: "#f6dcc0", shirt: "#f4efe4", jacket: "#5a3a5f", tie: "#b8262e", hat: "tophat", hatCol: "#2b2633", hatBand: "#8a3a8a", moustache: "#5a5560", seed: 21 });
  E.actor("mufettis", { skin: "#f2d2b0", shirt: "#f4efe4", jacket: "#4a5a3a", tie: "#2b2633", hat: "bowler", hatCol: "#3a3228", glasses: true, moustache: "#b08a4a", seed: 33, build: "stout" });
}
const nameCard = (title, sub) => (g, w) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(470, 60 + Math.max(title.length, sub.length) * 26) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${42 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};

// ---------- KAPAK (ilk kare) ----------
const coverTitle = (lines, vurgu = 1) => (g, w, h) => {
  const k = w / 1080, maxW = w - 110 * k; let y = 270 * k;
  lines.forEach((t, i) => {
    let size = 200 * k; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`;
    while (g.measureText(t).width > maxW && size > 90 * k) { size -= 6 * k; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; }
    y += size * 0.95;
    g.save(); g.translate(w / 2, y); g.rotate((i % 2 ? 1 : -1) * 0.035);
    g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
    g.lineWidth = size * 0.2 + 16 * k; g.strokeStyle = "rgba(29,22,34,.3)"; g.strokeText(t, 10 * k, 14 * k);
    g.lineWidth = size * 0.2; g.strokeStyle = "#1d1622"; g.strokeText(t, 0, 0);
    g.fillStyle = vurgu === i + 1 ? "#ffe14a" : "#ffffff"; g.fillText(t, 0, 0);
    g.restore(); y += 18 * k;
  });
};

const stamp = (txt, p) => (g, w, h) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, h * 0.21); g.rotate(-0.1); const s = p; g.scale(s, s);
  g.font = `900 ${130 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.94)"; g.beginPath(); g.roundRect(-tw / 2 - 50 * k, -105 * k, tw + 100 * k, 210 * k, 26 * k); g.fill();
  g.lineWidth = 14 * k; g.strokeStyle = "#c0261e"; g.stroke(); g.fillStyle = "#c0261e"; g.fillText(txt, 0, 6 * k); g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => Math.max(0.001, X.back(X.span(f, f0, f0 + n)));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  for (const k of ["loco", "car", "car2", "flat1", "flat2", "chair", "jack", "station", "score", "news"]) R[k].visible = false;
  R.lever.visible = true; R.levers.forEach((l) => (l.visible = true)); R.hut.visible = true; R.sem.visible = true;
  R.sem.userData.arm.rotation.z = -0.1; R.coinTag.visible = R.beerTag.visible = false; R.beer.visible = false; R.beer.scale.setScalar(1); R.coins.forEach((c) => (c.visible = false));
  setLevers([0.12, 0.12, 0.12, 0.12]);
  const bl = E.blink(f, 3), idleB = { blink: bl, bob: 0.012 * Math.sin(f / 9), headRz: 0.05 * Math.sin(f / 17), tail: 0.12 * Math.sin(f / 12) };
  // Cek kolların başında: n. kolu tilt ile tutar
  const atLevers = (tilts, o = {}, hold = 3) => {
    setLevers(tilts);
    setBaboon(R.jack, { x: 0.62, z: -0.02, ry: -0.3, ...idleB, L: leverPos(hold, tilts[hold]), ...o });
  };
  const osc = (per = 34, a = 0.32, ph = 0) => a * Math.sin((f + ph) / per * Math.PI * 2);
  const puffSmoke = (x, y, z, s = 1) => { for (let i = 0; i < 3; i++) { const q = ((f + i * 10) % 30) / 30; FXL.push({ kind: "puff", pos: [x - q * 1.2, y + q * 1.3, z], size: (0.5 + q * 1.0) * s, t: q * 0.8 }); } };

  switch (sh.name) {
    case "cover": {
      atLevers([0.1, 0.1, 0.1, -0.12], { blink: 0, brow: -0.1, headRy: 0.18, headRz: 0.06, open: true, cap: true });
      R.sem.visible = false; R.hut.visible = false;
      cam = { pos: [0.6, 1.5, 3.3], look: [0.42, 1.62, 0], fov: 52 };
      dof = { focus: [0.5, 1.4, 0.1], amount: 5 };
      FXL.push({ kind: "stars", pos: [1.08, 1.72, 0.2], size: 0.42, t: 0.2 }, { kind: "exclaim", pos: [-0.2, 1.78, 0.2], size: 0.4 });
      overlay = coverTitle(["MAKASÇI", "BİR BABUN!"], 1);
      break;
    }
    case "hook": {
      const a = osc(40, 0.3); atLevers([0.15, 0.15, 0.15, a], { headRy: -0.3, look: -0.4 });
      R.sem.userData.arm.rotation.z = -0.1 - 0.6 * X.smooth(X.span(f, 10, 26));
      const x = -9 + t * 0.21; R.loco.visible = R.car.visible = true; R.loco.position.set(x, 0, TZ); R.car.position.set(x - 5.9, 0, TZ);
      puffSmoke(x + 2.0, 4.0, TZ, 1);
      cam = E.camAt(f, [{ f: 2, pos: [0.1, 1.9, 6.8], look: [0.05, 1.6, -1], fov: 50 }, { f: 85, pos: [0.1, 1.7, 5.6], look: [0.08, 1.5, -1], fov: 50 }]);
      dof = { focus: [0, 1.2, 0], amount: 2, range: 7 };
      break;
    }
    case "reveal": {
      const a = -0.1 + 0.05 * Math.sin(f / 8); atLevers([0.15, 0.15, 0.15, a], { headRy: 0.25 + 0.1 * Math.sin(t / 14), brow: -0.25, browY: 0.02 * Math.sin(t / 5), open: f > 103 });
      cam = E.camAt(f, [{ f: 86, pos: [0.75, 1.55, 2.9], look: [0.5, 1.35, 0], fov: 46 }, { f: 128, pos: [0.72, 1.55, 2.75], look: [0.52, 1.25, 0], fov: 44 }]);
      dof = { focus: [0.6, 1.45, 0.3], amount: 7 };
      if (f >= 94) FXL.push({ kind: "exclaim", pos: [0.86, 2.04, 0.1], size: 0.3 * pop(94) });
      break;
    }
    case "nomistake": {
      R.score.visible = true; const ph = f < 163 ? 0 : 1;
      atLevers([0.15, 0.15, osc(36, 0.22, 9), osc(36, 0.3)], { headRy: -0.2 });
      cam = E.camAt(f, [{ f: 129, pos: [0.0, 1.8, 5.8], look: [0.05, 1.55, -0.5], fov: 48 }, { f: 211, pos: [0.0, 1.8, 5.2], look: [0.05, 1.6, -0.5], fov: 47 }]);
      dof = { focus: [-0.1, 1.6, -0.8], amount: 3 };
      if (f >= 163) FXL.push({ kind: "check", pos: [-0.9, 2.95, -1.3], size: 0.35 * pop(163) });
      if (f >= 172) FXL.push({ kind: "check", pos: [-0.3, 3.1, -1.3], size: 0.35 * pop(172) });
      if (f >= 182) FXL.push({ kind: "check", pos: [0.3, 2.95, -1.3], size: 0.35 * pop(182) });
      R.sem.visible = false;
      break;
    }
    case "place": {
      flash = flashIn(212, 6); R.station.visible = true; R.hut.visible = false; R.lever.visible = false; R.levers.forEach((l) => (l.visible = false)); R.sem.visible = false;
      const x = -7 + t * 0.1; R.loco.visible = R.car.visible = R.car2.visible = true; R.loco.position.set(x, 0, TZ); R.car.position.set(x - 5.9, 0, TZ); R.car2.position.set(x - 11.8, 0, TZ);
      puffSmoke(x + 2.0, 4.0, TZ, 1.2);
      cam = E.camAt(f, [{ f: 212, pos: [2.2, 5.2, 10], look: [-0.2, 1.9, -4], fov: 50 }, { f: 302, pos: [-0.1, 2.2, 5.2], look: [-0.4, 1.95, -1.4], fov: 48 }]);
      dof = { focus: [-0.4, 2, -1.4], amount: 2, range: 9 }; break;
    }
    case "vayd": {
      const x = -1 + t * 0.025; R.flat1.visible = R.flat2.visible = true; R.flat1.position.set(x - 1.2, 0, TZ); R.flat2.position.set(x + 3.0, 0, TZ);
      R.lever.visible = false; R.levers.forEach((l) => (l.visible = false)); R.hut.visible = false; R.sem.visible = false;
      // atlama: 352'de sıçrar, 367'de boşluğa düşer (toz bulutu arkasında kaybolur)
      const j = X.span(f, 350, 368), vx = x - 0.4 + j * 1.15, vy = 1.15 + Math.sin(j * Math.PI * 0.5) * 0.9 * (j < 1 ? 1 : 0);
      const fall = X.span(f, 364, 374);
      if (fall < 0.8) A.push({ id: "vayd", pos: [vx, (f < 350 ? 1.15 : 1.15 + 0.75 * Math.sin(j * Math.PI * 0.85)) - fall * fall * 1.4, TZ + 0.5], roll: j * 0.35, blob: false, st: st(7, { face: f < 350 ? "happy" : "shock", arms: f < 350 ? "wave" : "up", legs: f < 350 ? "stand" : "run", phase: f / 20, look: 0.5 }) });
      cam = E.camAt(f, [{ f: 303, pos: [x * 0.6 - 0.2, 2.4, 1.2], look: [-1.0, 2.0, TZ], fov: 48 }, { f: 383, pos: [x * 0.6 + 0.1, 2.0, 0.6], look: [1.5, 1.6, TZ], fov: 52 }]);
      dof = { focus: [0, 1.8, TZ], amount: 3 };
      if (f >= 367) { shakeCam(cam, 368, 0.08, 10); FXL.push({ kind: "puff", pos: [vx - 0.2, 1.0, TZ + 1.4], size: 1.9 + 1.2 * X.span(f, 367, 380), t: X.span(f, 367, 388) * 0.7 }, { kind: "dust", pos: [vx - 0.4, 0.6, TZ + 1.5], size: 1.6, t: X.span(f, 367, 388) }); }
      if (f < 350) overlay = nameCard("James Wide", "makasçı");
      flash = X.span(f, 376, 384);
      break;
    }
    case "chair": case "idea": {
      R.lever.visible = false; R.levers.forEach((l) => (l.visible = false)); R.sem.visible = false;
      if (sh.name === "chair") flash = 1 - X.span(f, 384, 392);
      setChair(0, 0); const id = sh.name === "idea";
      A.push({ id: "vayd", pos: [0.04, VSEAT, 0.05], yaw: 0, blob: false, st: st(7, { face: id ? (f >= 444 ? "happy" : "think") : "sad", arms: id ? (f >= 444 ? "point" : "chin") : "hang", legs: "sit", look: id ? 0.5 : 0, headTilt: id ? 3 : 8 }) });
      cam = id ? E.camAt(f, [{ f: 428, pos: [0.25, 1.75, 3.4], look: [0.15, 1.25, 0], fov: 50 }, { f: 469, pos: [0.2, 1.6, 3.2], look: [0.15, 1.2, 0], fov: 50 }])
        : E.camAt(f, [{ f: 384, pos: [0.5, 1.5, 4.9], look: [0.05, 1.05, 0], fov: 46 }, { f: 427, pos: [0.3, 1.5, 4.3], look: [0.05, 1.1, 0], fov: 45 }]);
      dof = { focus: [0, 1.4, 0.1], amount: 5 };
      if (id && f >= 444) FXL.push({ kind: "idea", pos: [0.62, 2.2, 0.2], size: 0.46 * pop(444) });
      break;
    }
    case "adopt": {
      R.lever.visible = false; R.levers.forEach((l) => (l.visible = false)); R.sem.visible = false; setChair(-0.62, -0.3);
      A.push({ id: "vayd", pos: [-0.58, VSEAT, -0.25], yaw: 0, blob: false, st: st(7, { face: "grin", arms: "present", legs: "sit", look: 0.6 }) });
      const inn = X.easeOut(X.span(f, 470, 484));
      setBaboon(R.jack, { x: 0.45 + (1 - inn) * 1.6, z: 0.55, y: Math.abs(Math.sin(X.span(f, 470, 484) * Math.PI * 2)) * 0.25, ry: -0.12, s: 0.92, ...idleB, R: { local: [0.5, 1.75 + 0.1 * Math.sin(f / 4), 0.2] }, headRy: 0.1, open: f > 496 });
      cam = E.camAt(f, [{ f: 470, pos: [0.1, 1.65, 5.6], look: [0.0, 1.25, 0], fov: 46 }, { f: 527, pos: [0.1, 1.6, 5.1], look: [0.0, 1.25, 0], fov: 46 }]);
      dof = { focus: [0.2, 1.3, 0.2], amount: 4 };
      if (f >= 484) FXL.push({ kind: "stars", pos: [0.55, 2.1, 0.6], size: 0.6, t: (f % 60) / 60 });
      if (f >= 474) overlay = nameCard("Jack", "babun");
      break;
    }
    case "push": {
      R.lever.visible = false; R.levers.forEach((l) => (l.visible = false)); R.sem.visible = false; R.hut.visible = false;
      const x = -2.0 + t * 0.045, step = f / 5; setChair(x, 0, t * 0.045 / 0.46);
      A.push({ id: "vayd", pos: [x + 0.04, VSEAT + 0.015 * Math.sin(f / 2), 0.05], yaw: 0, blob: false, st: st(7, { face: "laugh", arms: f < 575 ? "present" : "cheer", legs: "sit" }) });
      setBaboon(R.jack, { x: x - 1.15, z: 0.02, ry: 0.85, s: 0.85, ...idleB, bob: 0.07 * Math.abs(Math.sin(step)), headRy: -0.35, L: [x - 0.72, 0.89, -0.25], R: [x - 0.72, 0.89, 0.32] });
      cam = { pos: [x - 0.2, 1.55, 5.0], look: [x - 0.38, 1.15, 0], fov: 47 }; dof = { focus: [x, 1.2, 0], amount: 4 };
      FXL.push({ kind: "dust", pos: [x - 1.45, 0.25, 0.5], size: 0.6, t: (f % 16) / 16 });
      break;
    }
    case "learn": {
      const pull = f >= 641 ? X.smooth(X.span(f, 648, 662)) : 0;
      atLevers([0.15, 0.15, 0.15, 0.25 - 0.55 * pull], { headRy: f < 641 ? 0.6 : -0.1, look: f < 641 ? 0.5 : -0.3, open: f >= 664, L: f < 636 ? null : leverPos(3, 0.25 - 0.55 * pull) });
      setChair(2.0, -0.7); A.push({ id: "vayd", pos: [2.03, VSEAT, -0.65], yaw: 0, blob: false, st: st(7, { face: f >= 664 ? "laugh" : "talk", arms: f >= 664 ? "cheer" : "point", legs: "sit", look: -0.7, talk: f < 664 ? 0.5 + 0.5 * Math.sin(f) : 0 }), flip: f < 664 });
      R.hut.visible = false; R.sem.visible = false;
      cam = E.camAt(f, [{ f: 613, pos: [0.66, 1.75, 7.1], look: [0.64, 1.25, -0.2], fov: 50 }, { f: 694, pos: [0.66, 1.7, 6.8], look: [0.64, 1.25, -0.2], fov: 50 }]);
      dof = { focus: [0.5, 1.2, 0], amount: 3 };
      if (f >= 664) FXL.push({ kind: "check", pos: [0.62, 2.3, 0.1], size: 0.42 * pop(664) });
      break;
    }
    case "passenger": {
      R.car.visible = R.car2.visible = true; R.car.position.set(0, 0, TZ); R.car2.position.set(-5.9, 0, TZ); R.hut.visible = false;
      const sees = f >= 722; const jig = 0.015 * Math.sin(f / 1.6);
      A.push({ id: "yolcu", pos: [0.0, 0.62 + jig, TZ + 0.25], yaw: 0, blob: false, st: st(21, { face: sees ? "shock" : "smug", arms: sees ? "up" : "hang", look: sees ? 0 : 0.6 }) });
      cam = E.camAt(f, [{ f: 695, pos: [0.5, 2.3, 0.6], look: [0, 2.0, TZ], fov: 46 }, { f: 741, pos: [0.1, 2.3, -0.9], look: [0, 1.85, TZ], fov: 42 }]); cam.pos[1] += jig;
      R.lever.visible = false; R.levers.forEach((l) => (l.visible = false)); R.sem.visible = false;
      dof = { focus: [0, 2.2, TZ + 0.5], amount: 3 };
      if (sees) FXL.push({ kind: "exclaim", pos: [0.45, 2.6, TZ + 1.3], size: 0.4 * pop(722) });
      break;
    }
    case "seen": {
      atLevers([0.15, 0.15, 0.15, osc(26, 0.3)], { headRy: 0.3, ry: -0.2, R: { local: [0.7, 1.75 + 0.12 * Math.sin(f / 3), 0.25] }, open: true });
      R.hut.visible = false; R.sem.visible = false;
      cam = E.camAt(f, [{ f: 742, pos: [0.35, 1.9, 5.2], look: [0.3, 1.2, 0], fov: 46 }, { f: 781, pos: [0.45, 1.7, 4.5], look: [0.4, 1.25, 0], fov: 46 }]);
      dof = { focus: [0.4, 1.3, 0], amount: 5 }; break;
    }
    case "complain": {
      R.car.visible = R.car2.visible = true; R.car.position.set(-2.5, 0, TZ); R.car2.position.set(3.4, 0, TZ); R.hut.visible = false; R.sem.visible = false; R.lever.visible = false; R.levers.forEach((l) => (l.visible = false));
      A.push({ id: "yolcu", pos: [0, 0, -2], st: st(21, { face: "angry", arms: "up", talk: E.talk(f, 785, 825), look: 0.2, lean: 0.5 * Math.sin(f / 4), prop: { kind: "letter", hand: "r" } }) });
      cam = E.camAt(f, [{ f: 782, pos: [0.2, 1.7, 2.4], look: [0.05, 1.45, -2], fov: 44 }, { f: 825, pos: [0.1, 1.7, 1.8], look: [0.05, 1.5, -2], fov: 43 }]);
      dof = { focus: [0, 1.5, -2], amount: 5 };
      if (f >= 788) FXL.push({ kind: "exclaim", pos: [-0.6, 2.3, -1.9], size: 0.4 * pop(788) });
      break;
    }
    case "inspector": {
      const w = X.span(f, 826, 862), x = -2.4 + 1.8 * X.easeOut(w), stop = f >= 862;
      atLevers([0.15, 0.15, 0.15, 0.1], { x: 0.62, z: -0.02, headRy: -0.35, look: -0.6, browY: stop ? 0.03 : 0 });
      A.push({ id: "mufettis", pos: [x, 0, 1.3], st: st(33, { face: stop ? "determined" : "neutral", legs: stop ? "stand" : "walk", phase: f / 22, arms: stop ? "hold" : "hang", look: 0.6, prop: { kind: "paper", hand: "r" } }) });
      R.hut.visible = false;
      cam = E.camAt(f, [{ f: 826, pos: [0.1, 1.75, 6.8], look: [0.05, 1.25, 0.5], fov: 48 }, { f: 885, pos: [0.0, 1.75, 6.3], look: [0.0, 1.3, 0.5], fov: 48 }]);
      dof = { focus: [0.2, 1.4, 0.8], amount: 2 }; R.sem.visible = false;
      overlay = f >= 842 ? nameCard("Müfettiş", "demiryolu şirketi") : null;
      break;
    }
    case "exam": {
      const p1 = X.smooth(X.span(f, 900, 908)), p2 = X.smooth(X.span(f, 918, 926)), h = f < 913 ? 3 : 2;
      atLevers([0.15, 0.15, 0.2 - 0.5 * p2, 0.2 - 0.5 * p1], { headRy: -0.1, open: f > 930 }, h);
      R.sem.userData.arm.rotation.z = -0.1 + 0.75 * p1 - 1.4 * p2; R.hut.visible = false;
      A.push({ id: "mufettis", pos: [1.85, 0, -0.5], st: st(33, { face: f >= 918 ? "wow" : "think", arms: f >= 918 ? "hip" : "chin", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 886, pos: [0.5, 1.8, 7.0], look: [0.48, 1.5, -0.2], fov: 50 }, { f: 949, pos: [0.5, 1.75, 6.6], look: [0.48, 1.5, -0.2], fov: 50 }]);
      dof = { focus: [0.4, 1.3, 0], amount: 2 };
      if (f >= 904) FXL.push({ kind: "check", pos: [0.3, 2.5, 0.1], size: 0.42 * pop(904) });
      if (f >= 922) FXL.push({ kind: "check", pos: [0.78, 2.68, 0.1], size: 0.42 * pop(922) });
      if (f >= 934) FXL.push({ kind: "check", pos: [1.26, 2.5, 0.1], size: 0.42 * pop(934) });
      break;
    }
    case "hired": {
      const d = X.span(f, 952, 964), capY = 1.6 * (1 - d * d);
      atLevers([0.15, 0.15, 0.15, 0.0], { ry: -0.1, headRy: 0.1, cap: true, capY, up: d < 1 ? 1 : 0, open: d >= 1, R: f >= 966 ? { local: [0.34, 1.72, 0.3] } : null });
      R.hut.visible = false; R.sem.visible = false;
      cam = E.camAt(f, [{ f: 950, pos: [0.65, 1.75, 4.0], look: [0.45, 1.5, 0], fov: 46 }, { f: 991, pos: [0.62, 1.7, 3.5], look: [0.5, 1.5, 0], fov: 45 }]);
      dof = { focus: [0.6, 1.5, 0.2], amount: 6 };
      if (f >= 966) overlay = stamp("İŞE ALINDI!", 1 + 0.15 * (1 - X.easeOut(X.span(f, 966, 972))));
      if (f >= 966) shakeCam(cam, 970, 0.04, 8);
      break;
    }
    case "pay": {
      light = "interior"; flash = flashIn(992, 4) * 0.5;
      const n = Math.floor(X.span(f, 1014, 1042) * R.coins.length); R.coins.forEach((c, i) => (c.visible = i < n)); R.coinTag.visible = f >= 1027;
      R.beer.visible = f >= 1062; R.beer.scale.setScalar(Math.max(0.001, 0.8 * pop(1062))); R.beerTag.visible = f >= 1066;
      setBaboon(R.jack, { x: PX, y: 0.1, z: -0.85, ...idleB, cap: true, look: f < 1060 ? -0.8 : 0.8, up: -0.8, headRx: 0.12, headRy: f < 1060 ? -0.15 : 0.15, open: f >= 1066, browY: 0.02, L: f < 1060 ? [PX - 0.85, 1.05, -0.2] : null, R: f >= 1072 ? [PX + 0.82, 1.15, -0.1] : null });
      cam = E.camAt(f, [{ f: 992, pos: [PX + 0.1, 2.0, 4.6], look: [PX, 1.4, -0.4], fov: 46 }, { f: 1099, pos: [PX + 0.05, 1.85, 4.0], look: [PX, 1.4, -0.3], fov: 46 }]);
      dof = { focus: [PX, 1.2, 0], amount: 3 };
      if (f >= 1027) FXL.push({ kind: "sparkle", pos: [PX - 0.45, 1.35, 0.45], size: 0.35, t: (f % 30) / 30 });
      break;
    }
    case "news": {
      light = "interior"; R.news.visible = true; const sh2 = f >= 1126;
      R.news.position.set(NX, 0.76 + 0.01 * Math.sin(f / 3), 0.22); R.news.rotation.set(-0.12, 0, 0.02 * Math.sin(f / 5));
      A.push({ id: "yolcu", pos: [NX, 0, 0], yaw: 0, st: st(21, { face: sh2 ? "shock" : "neutral", arms: "hold", look: 0, sweat: sh2 ? 1 : 0 }) });
      cam = E.camAt(f, [{ f: 1100, pos: [NX + 0.1, 1.6, 3.5], look: [NX, 0.95, 0], fov: 46 }, { f: 1153, pos: [NX + 0.05, 1.6, 3.2], look: [NX, 0.95, 0], fov: 46 }]);
      if (sh2) shakeCam(cam, 1126, 0.04, 8);
      dof = { focus: [NX, 1.3, 0.3], amount: 4 };
      if (sh2) FXL.push({ kind: "exclaim", pos: [NX + 0.58, 1.75, 0.2], size: 0.36 * pop(1126) });
      break;
    }
    case "twist": {
      light = ["day", "golden", 0.55]; flash = flashIn(1154, 5) * 0.6;
      const sal = X.easeOut(X.span(f, 1174, 1186));
      atLevers([0.15, 0.15, 0.15, 0.0], { x: 0.6, ry: -0.1, headRy: 0.1, cap: true, open: f >= 1186, R: { local: [0.52 - 0.18 * sal, 0.6 + 1.12 * sal, 0.16 + 0.14 * sal] }, brow: -0.2 });
      A.push({ id: "yolcu", pos: [-0.62, 0, 0.75], st: st(21, { face: f >= 1176 ? "sad" : "nervous", arms: f >= 1176 ? "shrug" : "hang", sweat: f >= 1176 ? 1 : 0, look: 0.5, headTilt: f >= 1176 ? 10 : 0 }) });
      R.hut.visible = false; R.sem.visible = false;
      cam = E.camAt(f, [{ f: 1154, pos: [0.1, 1.75, 6.0], look: [0.05, 1.35, 0], fov: 47 }, { f: 1235, pos: [0.1, 1.65, 5.2], look: [0.08, 1.35, 0], fov: 47 }]);
      dof = { focus: [0.5, 1.4, 0.4], amount: 3, range: 5 };
      if (f >= 1188) FXL.push({ kind: "stars", pos: [0.6, 2.35, 0.1], size: 0.5, t: ((f - 1188) % 40) / 40 });
      fade = 1 - X.span(f, 1224, 1235) * 0.5;
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
