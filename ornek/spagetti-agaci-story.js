// Ağaçta Yetişen Spagetti (İngiltere, 1 Nisan 1957) — cizgi-short hikâyesi (~28,6 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [119, "phones"], [192, "street"], [266, "studio"], [362, "harvest"], [439, "explain"],
  [478, "bug"], [540, "switch"], [588, "tin"], [658, "hope"], [694, "calendar"], [746, "boss"], [787, "book"]];
const END = 860;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const HX = 30, BX = 60, PX = 150, YX = 300, NX = 450, SX = 600, KX = 750, CX = 900, DX = 1050;
let R = {}, THREE;
const F = (k, s, wgt = 900) => `${wgt} ${s * k}px CizgiFont, Nunito, sans-serif`;
const nameCard = (title, sub) => (g, w) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(470, 60 + Math.max(title.length, sub.length) * 26) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = F(k, 42); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = F(k, 30, 700); g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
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
const stamp = (txt, p, col = "#c0261e", yy = 0.21) => (g, w, h) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, h * yy); g.rotate(-0.1); g.scale(p, p);
  g.font = F(k, 120); g.textAlign = "center"; g.textBaseline = "middle"; const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.94)"; g.beginPath(); g.roundRect(-tw / 2 - 50 * k, -100 * k, tw + 100 * k, 200 * k, 26 * k); g.fill();
  g.lineWidth = 14 * k; g.strokeStyle = col; g.stroke(); g.fillStyle = col; g.fillText(txt, 0, 6 * k); g.restore();
};
const bigText = (txt, p, yy = 330, col = "#ffe14a", size = 190) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, yy * k); g.scale(p, p); g.rotate(-0.04);
  g.font = F(k, size); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = size * 0.18 * k; g.strokeStyle = "#1d1622"; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const counter = (n, label, p, yy = 330) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, yy * k); g.scale(p, p);
  g.fillStyle = "rgba(20,14,24,.86)"; g.beginPath(); g.roundRect(-400 * k, -125 * k, 800 * k, 250 * k, 34 * k); g.fill();
  g.lineWidth = 9 * k; g.strokeStyle = "#ffd23a"; g.stroke();
  g.textAlign = "center"; g.textBaseline = "middle"; g.font = F(k, 150); g.fillStyle = "#ffffff"; g.fillText(fmt(n), 0, -20 * k);
  g.font = F(k, 54); g.fillStyle = "#ffd23a"; g.fillText(label, 0, 82 * k); g.restore();
};
const both = (...fs) => (g, w, h) => fs.forEach((fn) => fn && fn(g, w, h));
const card = (p, y, w0, h0, draw, rot = 0) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, y * k); g.scale(p * k, p * k); g.rotate(rot);
  g.lineJoin = "round"; g.lineCap = "round"; draw(g, w0, h0); g.restore();
};
const RR = (g, x, y, w, h, r, fill, lw = 8) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = "#1d1622"; g.stroke(); } };
const TX = (g, s, x, y, size, col, al = "center", wgt = 900) => { g.font = F(1, size, wgt); g.fillStyle = col; g.textAlign = al; g.textBaseline = "middle"; g.fillText(s, x, y); };
// el konumu (karakter kökenine göre, metre): cast.js kol geometrisi
const hand = (side, [ua, la]) => { const a = ua * Math.PI / 180, b = (ua + la) * Math.PI / 180; return [side * (66 + 112 * Math.sin(a) + 100 * Math.sin(b)) * 0.0022, 1.115 - (112 * Math.cos(a) + 100 * Math.cos(b)) * 0.0022]; };
const mixArm = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
const HANG = [10, 4];

const mkTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
// siyah-beyaz televizyon görüntüsü: spagetti ağacı
const drawTvTree = (g, w, h) => {
  const s = w / 640; g.save(); g.scale(s, s); const H = h / s;
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#c9ced2"); gr.addColorStop(1, "#eceeee"); g.fillStyle = gr; g.fillRect(0, 0, 640, H);
  g.fillStyle = "#8b9194"; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * 0.72); g.quadraticCurveTo(170, H * 0.55, 330, H * 0.74); g.quadraticCurveTo(480, H * 0.6, 640, H * 0.7); g.lineTo(640, H); g.fill();
  g.lineCap = "round"; g.lineJoin = "round";
  const L = (p, c, lw) => { g.beginPath(); g.moveTo(...p[0]); p.slice(1).forEach((q) => g.lineTo(...q)); g.strokeStyle = "#1d1a20"; g.lineWidth = lw + 8; g.stroke(); g.strokeStyle = c; g.lineWidth = lw; g.stroke(); };
  L([[320, H - 16], [320, 170]], "#5a5a5e", 34); L([[120, 178], [320, 195], [520, 178]], "#5a5a5e", 18);
  for (const [x, y, r] of [[170, 110, 62], [270, 80, 74], [380, 80, 74], [480, 112, 62]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = "#747a7c"; g.fill(); g.lineWidth = 6; g.strokeStyle = "#1d1a20"; g.stroke(); }
  for (const x0 of [140, 215, 425, 500]) for (let i = 0; i < 6; i++) { const x = x0 + (i - 2.5) * 11, l = 170 + 26 * Math.sin(i * 2.1 + x0); g.beginPath(); g.moveTo(x, 172); g.quadraticCurveTo(x + 9 * Math.sin(i + x0), 172 + l / 2, x + 4, 172 + l); g.strokeStyle = "#1d1a20"; g.lineWidth = 11; g.stroke(); g.strokeStyle = "#fbfaf4"; g.lineWidth = 6.5; g.stroke(); }
  g.fillStyle = "rgba(0,0,0,.06)"; for (let y = 0; y < H; y += 8) g.fillRect(0, y, 640, 3);
  g.restore();
};

// tutam: dalın üstünden aşan spagetti telleri (tek mesh)
const spag = (E, parent, pos, o = {}) => {
  const { n = 11, len = 0.95, w = 0.32, r = 0.021, seed = 1, over = true } = o; const P = [], N = [], U = [], I = []; let base = 0;
  for (let i = 0; i < n; i++) {
    const q = Math.sin(seed * 12.9 + i * 78.2) * 43758.5; const rr = q - Math.floor(q); const x = (i / Math.max(1, n - 1) - 0.5) * w, l = len * (0.78 + 0.22 * rr), wv = (rr - 0.5) * 0.09, zf = 0.075 + (i % 3) * 0.022;
    const pts = [...(over ? [[x, -0.16, -0.08], [x, 0.03, -0.055], [x, 0.075, 0.0]] : []), [x, 0.02, zf], [x + wv, -l * 0.35, zf + 0.01], [x - wv, -l * 0.7, zf], [x + wv * 0.8, -l, zf + 0.01]].map((p) => new THREE.Vector3(...p));
    const t = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, r, 6, false);
    P.push(...t.attributes.position.array); N.push(...t.attributes.normal.array); U.push(...t.attributes.uv.array); for (const k of t.index.array) I.push(k + base); base += t.attributes.position.count;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
  const m = new THREE.Mesh(g, E.mat("#ffd968", { emissive: "#6a4a10", glow: 0.45 })); m.position.set(...pos); E.add(m, parent); return m;
};
const BARK = "#7a5030";
// spagetti ağacı: gövde + iki yana dal + yaprak + sarkan tutamlar
const spagTree = (E, x, z, o = {}) => {
  const { s = 1, bl = 1.6, br = 1.6, far = false, seed = 3, skip = [], step = 0.42 } = o; const g = E.group(null, [x, 0, z]); g.scale.setScalar(s); const bark = E.mat(BARK, { map: E.T.wood(BARK) });
  E.cyl(0.13, 0.2, 2.6, bark, [0, 0, 0], { parent: g, seg: 10 });
  for (const [sd, L] of [[-1, bl], [1, br]]) if (L > 0) E.cyl(0.045, 0.075, L, bark, [sd * L / 2, 2.2, 0], { parent: g, center: true, seg: 8, rot: [0, 0, sd > 0 ? -Math.PI / 2 : Math.PI / 2] });
  const gm = ["#6fae4a", "#5f9e42", "#7fbb58"].map((c) => E.mat(c)); let k = 0;
  for (let u = -bl; u <= br + 0.01; u += far ? 0.8 : 0.52) { const a = seed + k * 1.7; E.sphere(0.46 + 0.1 * Math.sin(a * 3), gm[k % 3], [u, 2.72 + 0.14 * Math.sin(a), -0.12 + 0.12 * Math.cos(a * 2)], { parent: g, seg: 12 }); if (Math.abs(u) < 1) E.sphere(0.5, gm[(k + 1) % 3], [u, 3.2 + 0.12 * Math.cos(a), -0.1], { parent: g, seg: 12 }); k++; }
  const B = []; k = 0;
  for (let u = -bl + 0.2; u <= br - 0.15; u += step) { if (Math.abs(u) > 0.24 && !skip.includes(k)) { const b = spag(E, g, [u, 2.2, 0], far ? { n: 5, r: 0.048, w: 0.4, len: 0.95, seed: seed + k } : { seed: seed + k, len: 0.92 + 0.1 * Math.sin(k * 2.2) }); b.userData.k = k; B.push(b); } k++; }
  R.sway.push(...B); return { g, B };
};
const basket = (E, x, y, z, r = 0.34) => {
  const g = E.group(null, [x, y, z]); const wk = E.mat("#b9824a", { map: E.T.planks("#b9824a", 9) });
  E.cyl(r, r * 0.8, 0.36, wk, [0, 0, 0], { parent: g, seg: 18 }); E.cyl(r + 0.03, r + 0.03, 0.06, E.mat("#8a5a30"), [0, 0.33, 0], { parent: g, seg: 18 });
  E.sphere(r * 0.86, E.mat("#ffd968", { emissive: "#6a4a10", glow: 0.45 }), [0, 0.35, 0], { parent: g, scale: [1, 0.45, 1] });
  for (let i = 0; i < 4; i++) { const m = spag(E, g, [(i - 1.5) * r * 0.42, 0.43, r * 0.72 - Math.abs(i - 1.5) * 0.05], { n: 4, len: 0.2 + 0.05 * (i % 2), w: 0.13, seed: 30 + i, r: 0.016 }); }
  return g;
};
const tvSet = (E, x, y, z, rot, tex) => { // ahşap 1950'ler televizyonu
  const g = E.group(null, [x, y, z], rot), wd = E.mat("#8a5230", { map: E.T.wood("#8a5230") });
  E.box(1.25, 0.95, 0.6, wd, [0, 0, 0], { parent: g }); E.box(0.9, 0.7, 0.05, E.mat("#2b2733"), [-0.13, 0.13, 0.3], { parent: g });
  E.plane(0.8, 0.6, E.flat("#ffffff", { map: tex }), [-0.13, 0.48, 0.335], { parent: g, noShadow: true });
  for (const yy of [0.66, 0.42]) E.cyl(0.07, 0.07, 0.07, E.mat("#e8c45a"), [0.47, yy, 0.33], { parent: g, center: true, seg: 14, rot: [Math.PI / 2, 0, 0] });
  for (const s of [-1, 1]) { E.cyl(0.014, 0.014, 0.7, E.mat("#c9ccd2"), [s * 0.2, 1.25, 0], { parent: g, center: true, seg: 6, rot: [0, 0, -s * 0.55] }); E.box(0.07, 0.5, 0.07, wd, [s * 0.5, -0.5, 0], { parent: g }); }
  return g;
};

export function build(E) {
  const { S, T } = E; THREE = E.THREE; R.sway = [];
  const gr = E.ground(T.grass("#86b85a"), 2600, 0.2); gr.position.y = -0.04;
  S.clouds({ n: 7, z: -130, y: 46 }); S.mountains({ z: -165, col: "#93a6cc" }); S.hills({ z: -100, col: "#7fae5f" });
  // ================= SPAGETTİ BAHÇESİ (x=0) =================
  E.box(110, 0.04, 2.2, E.mat("#d3b27c", { map: T.dirt("#d3b27c") }), [30, -0.02, 1.6]);
  R.tree0 = spagTree(E, -1.0, -1.0, { bl: 1.3, br: 1.75, seed: 3 });
  for (const [x, z, s, sd] of [[-3.6, -5.5, 1, 5], [0.7, -6.2, 1.05, 8], [4.6, -5.6, 1, 11], [-1.6, -11, 1.1, 14], [3.2, -11.5, 1.1, 17]]) spagTree(E, x, z, { s, far: true, seed: sd });
  // televizyon kamerası (arkadan görünür, ağaca bakar)
  { const g = R.cam = E.group(null, [-0.42, 0, 2.6], 0.2), m = E.mat("#5f6b7a"), dk = E.mat("#2b2f3a");
    E.box(0.5, 0.5, 0.85, m, [0, 1.12, 0], { parent: g }); E.box(0.34, 0.24, 0.3, dk, [0, 1.62, 0.2], { parent: g }); E.box(0.24, 0.15, 0.02, E.flat("#cfe9ff"), [0, 1.665, 0.36], { parent: g });
    for (const [x, y] of [[-0.12, 1.45], [0.12, 1.45], [0, 1.25]]) E.cyl(0.08, 0.08, 0.22, dk, [x, y, -0.5], { parent: g, center: true, seg: 14, rot: [Math.PI / 2, 0, 0] });
    E.label(T.sign("TV", { bg: "#f2c23a", fg: "#1d1622", w: 512, h: 320, size: 230 }), 0.34, 0.21, [0, 1.36, 0.432], { parent: g });
    E.cyl(0.06, 0.06, 0.3, dk, [0, 0.84, 0], { parent: g, seg: 10 }); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; const l = E.cyl(0.03, 0.03, 0.98, dk, [Math.sin(a) * 0.24, 0.44, Math.cos(a) * 0.24], { parent: g, center: true, seg: 8 }); l.rotation.set(-Math.cos(a) * 0.46, 0, Math.sin(a) * 0.46); } }
  // ---- hasat (HX)
  R.tree1 = spagTree(E, HX + 1.45, -0.55, { bl: 2.75, br: 1.4, seed: 21, step: 0.42, skip: [3] });
  R.pick = spag(E, null, [HX - 0.04, 2.2, -0.5], { seed: 40, len: 0.98, n: 12 });
  for (const [x, z, s, sd] of [[-2.6, -4.2, 1, 25], [1.2, -6.5, 1.05, 28], [4.9, -6, 1, 31], [-0.8, -11, 1.1, 34], [3.6, -12, 1.1, 37]]) spagTree(E, HX + x, z, { s, far: true, seed: sd });
  E.box(0.7, 0.42, 0.6, E.mat("#c79a5b", { map: T.planks("#c79a5b", 4) }), [HX + 0.06, 0, 0.42]); R.bask = basket(E, HX + 0.06, 0.42, 0.42, 0.33);
  E.box(0.62, 0.3, 0.5, E.mat("#c79a5b", { map: T.planks("#c79a5b", 4) }), [HX - 1.42, 0, -0.4]); basket(E, HX - 1.42, 0.3, -0.4, 0.29);
  // ---- böcek dalı (BX)
  { const bk = E.mat(BARK, { map: T.wood(BARK) }); E.cyl(0.07, 0.1, 6, bk, [BX, 1.95, 0], { center: true, seg: 10, rot: [0, 0, Math.PI / 2 + 0.05] });
    R.bb = [-1.05, -0.62, 0.42, 0.88].map((u, i) => spag(E, null, [BX + u, 1.95 - u * 0.05, 0], { seed: 50 + i, len: 0.9, r: 0.02, n: 11 })); R.sway.push(...R.bb);
    const lf = ["#6fae4a", "#5f9e42", "#7fbb58"].map((c) => E.mat(c)); for (let i = 0; i < 13; i++) E.sphere(0.36, lf[i % 3], [BX - 1.7 + i * 0.29, 2.52 + 0.1 * Math.sin(i * 2.3), -0.45], { seg: 12 });
    for (const [x, z, sd] of [[-2.4, -6, 61], [2.2, -7, 64]]) spagTree(E, BX + x, z, { far: true, seed: sd }); }
  { const g = R.bug = E.group(null, [BX - 0.1, 2.27, 0.05]), c = E.mat("#b8452e"), d = E.mat("#5a2a24"), w = E.mat("#ffffff"), k = E.mat("#1d1622");
    E.sphere(0.27, c, [-0.16, 0, 0], { parent: g, scale: [1.25, 0.95, 0.95] }); E.sphere(0.19, d, [0.2, 0.03, 0.02], { parent: g }); 
    for (const [x, y] of [[-0.3, 0.12], [-0.14, 0.16], [-0.24, -0.06], [-0.05, 0.0]]) E.sphere(0.05, E.mat("#f7cf5e"), [x, y, 0.235 - Math.abs(y) * 0.25], { parent: g, seg: 10, scale: [1, 1, 0.5] });
    const sn = E.cyl(0.035, 0.055, 0.3, d, [0.4, -0.1, 0.06], { parent: g, center: true, seg: 10, rot: [0, 0, 0.95] });
    for (const s of [0, 1]) { E.sphere(0.085, w, [0.17 + s * 0.15, 0.13, 0.15], { parent: g }); E.sphere(0.042, k, [0.19 + s * 0.15, 0.125, 0.222], { parent: g, seg: 10 }); const a = E.cyl(0.012, 0.012, 0.26, k, [0.12 + s * 0.15, 0.32, 0.03], { parent: g, center: true, seg: 6, rot: [0, 0, s ? -0.45 : 0.35] }); E.sphere(0.034, E.mat("#f7cf5e"), [0.075 + s * 0.255, 0.445, 0.03], { parent: g, seg: 10 }); }
    for (let i = 0; i < 3; i++) E.cyl(0.018, 0.018, 0.2, k, [-0.36 + i * 0.2, -0.24, 0.16], { parent: g, center: true, seg: 6, rot: [0.3, 0, (i - 1) * 0.35] }); g.scale.setScalar(1.15); }
  // ================= TELEFON EVLERİ (PX): 3x3 oda =================
  const wps = [["#f0c98a", "#e6b870", "stripe"], ["#a9cfc4", "#97c0b4", "dots"], ["#e8a9a0", "#dc978e", "diamond"], ["#b9c7e6", "#a6b6da", "stripe"], ["#f3e0a0", "#e9d288", "dots"], ["#c9b4dc", "#b9a2cf", "diamond"], ["#bcd69a", "#aac886", "stripe"], ["#f2b98a", "#e6a873", "dots"], ["#a8d0e0", "#94c0d2", "diamond"]];
  R.hs = []; const frm = E.mat("#8a4a34"), CW = 1.3, CH = 2.12;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const i = r * 3 + c, x = PX + (c - 1) * CW, y = r * CH, wt = T.wallpaper(...wps[i]);
    E.plane(CW, CH, E.mat("#ffffff", { map: wt }), [x, y + CH / 2, -0.7]); E.box(CW, 0.09, 1.4, frm, [x, y - 0.09, -0.05]);
    E.box(0.32, 0.68, 0.32, E.mat("#7a4a2a", { map: T.wood("#7a4a2a") }), [x + 0.42, y, 0.0]); E.box(0.24, 0.07, 0.2, E.mat("#2b2f3a"), [x + 0.42, y + 0.68, 0.0]);
    const h = E.group(null, [x + 0.42, y + 0.79, 0.02]); E.box(0.26, 0.05, 0.07, E.mat("#2b2f3a"), [0, 0, 0], { parent: h, center: true }); for (const s of [-1, 1]) E.sphere(0.05, E.mat("#2b2f3a"), [s * 0.12, -0.02, 0], { parent: h, seg: 10 }); R.hs.push(h);
    S.frame(x - 0.3, y + 1.72, -0.66, { w: 0.3, h: 0.24, kind: i % 2 ? "landscape" : "portrait" }); }
  for (let c = 0; c < 4; c++) E.box(0.1, CH * 3 + 0.1, 1.4, frm, [PX + (c - 1.5) * CW, -0.09, -0.05]); E.box(CW * 3 + 0.5, 0.3, 1.7, E.mat("#c4553f"), [PX, CH * 3, -0.05]);
  // ================= İNGİLTERE SOKAĞI (YX) =================
  S.street({ x: YX, z: -7.5, len: 70, width: 6, walk: 3.2, col: "#a9a6a4" }); E.box(70, 0.05, 9, E.mat("#cfc8ba", { map: T.stone("#cfc8ba") }), [YX, -0.02, 0]);
  for (let i = 0; i < 6; i++) S.building(YX - 16 + i * 6.4, -17, { w: 6.2, d: 7, floors: 2 + (i % 2), brick: true, wall: ["#b8664a", "#a8563e", "#c27a58"][i % 3], roof: "#5a5f70", shutter: null, win: "#e8f0f4" });
  { const g = E.group(null, [YX - 0.72, 0, 0.1]), rd = E.mat("#c8202c"); R.booth = g; // kırmızı telefon kulübesi
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) E.box(0.1, 2.45, 0.1, rd, [a * 0.5, 0, b * 0.5], { parent: g });
    E.box(1.2, 0.3, 1.2, rd, [0, 2.4, 0], { parent: g }); E.box(1.0, 0.14, 1.0, rd, [0, 2.7, 0], { parent: g }); E.box(0.9, 0.7, 0.04, rd, [0, 0, -0.5], { parent: g }); for (const y of [1.2, 1.7, 2.1]) E.box(0.95, 0.05, 0.05, rd, [0, y, -0.5], { parent: g }); for (const x of [-0.17, 0.17]) E.box(0.05, 2.4, 0.05, rd, [x, 0, -0.5], { parent: g });
    for (const s of [-1, 1]) for (const y of [0.05, 0.7, 1.3, 1.85]) E.box(0.05, 0.05, 0.95, rd, [s * 0.5, y, 0], { parent: g });
    E.label(T.sign("TELEFON", { bg: "#fbf6e6", fg: "#1d1622", w: 1024, h: 220, size: 170 }), 1.0, 0.215, [0, 2.55, 0.615], { parent: g }); E.box(0.26, 0.36, 0.14, E.mat("#2b2f3a"), [0.3, 1.0, -0.4], { parent: g }); }
  { const g = R.bus = E.group(null, [YX, 0, -7]), rd = E.mat("#c8202c"), gl = E.mat("#bfe0f2"), cr = E.mat("#f4e6c4"); // iki katlı otobüs, +x yönüne gider
    E.box(6.4, 3.5, 2.0, rd, [0, 0.42, 0], { parent: g }); E.box(6.44, 0.12, 2.04, cr, [0, 2.12, 0], { parent: g }); for (let i = 0; i < 5; i++) for (const y of [1.25, 2.55]) E.box(0.95, 0.72, 0.06, gl, [-2.45 + i * 1.18, y, 1.0], { parent: g });
    E.box(0.06, 0.8, 1.6, gl, [3.2, 1.25, 0], { parent: g }); E.box(0.06, 0.75, 1.6, gl, [3.2, 2.55, 0], { parent: g }); R.wh = [-2.0, 2.0].map((x) => { const w = E.group(g, [x, 0.5, 1.0]); E.cyl(0.5, 0.5, 0.2, E.mat("#22252c"), [0, 0, 0], { parent: w, center: true, seg: 20, rot: [Math.PI / 2, 0, 0] }); E.box(0.5, 0.12, 0.24, E.mat("#c9ccd2"), [0, 0, 0], { parent: w, center: true }); return w; }); }
  S.lamp(YX + 2.6, -3.9, {});
  // ================= HABER STÜDYOSU (NX) =================
  S.room({ x: NX, w: 7, d: 6, h: 5.2, wall: T.wallpaper("#3f5f78", "#36536a", "stripe"), floor: T.planks("#6a4a3a"), window: false, door: false });
  S.counter(NX, 0.1, { w: 2.3, col: "#7a3a2a", top: "#e6d6b8" }); E.label(T.sign("CİDDİ HABER", { bg: "#1d2a44", fg: "#ffffff", border: "#e8c45a", w: 1024, h: 300, size: 170 }), 1.9, 0.56, [NX, 0.62, 0.575]);
  { const tv = mkTex(1024, 640, drawTvTree), wp = mkTex(1024, 640, (g, w, h) => { g.fillStyle = "#d9dde0"; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = "#1d1622"; g.fillStyle = "#9aa3a8"; g.beginPath(); g.arc(w / 2, h / 2, 230, 0, 7); g.fill(); g.stroke(); g.lineWidth = 7; for (const r of [80, 160]) { g.beginPath(); g.ellipse(w / 2, h / 2, r, 230, 0, 0, 7); g.stroke(); } for (const y of [-110, 0, 110]) { const q = Math.sqrt(230 * 230 - y * y); g.beginPath(); g.moveTo(w / 2 - q, h / 2 + y); g.lineTo(w / 2 + q, h / 2 + y); g.stroke(); } });
    E.box(2.56, 1.68, 0.12, E.mat("#2b2733"), [NX, 2.36, -2.1]); R.scr = [wp, tv].map((t, i) => E.plane(2.36, 1.48, E.flat("#ffffff", { map: t }), [NX, 3.2, -2.02 + i * 0.01], { noShadow: true })); for (const s of [-1, 1]) E.cyl(0.03, 0.03, 1.4, E.mat("#2b2733"), [NX + s * 0.9, 4.0, -2.1], { seg: 8 });
    R.tvt = tv; }
  for (const s of [-1, 1]) { const g = E.group(null, [NX + s * 1.75, 0, -0.9]); E.cyl(0.04, 0.04, 2.6, E.mat("#2b2f3a"), [0, 0, 0], { parent: g, seg: 8 }); E.cyl(0.24, 0.16, 0.36, E.mat("#2b2f3a"), [0, 2.7, 0.05], { parent: g, center: true, seg: 16, rot: [Math.PI / 2 - 0.5, 0, 0] }); E.sphere(0.17, E.mat("#fff3c4", { emissive: "#ffe9a0", glow: 1 }), [0, 2.63, 0.18], { parent: g }); }
  // ================= SANTRAL (SX) =================
  S.room({ x: SX, w: 7, d: 5, h: 4.4, wall: T.wallpaper("#dcc79a", "#d2bb8a", "stripe"), floor: T.tiles("#a4754e", "#b98a62", 8), window: false, door: false });
  E.box(3.4, 2.9, 0.3, E.mat("#6b4428", { map: T.wood("#6b4428") }), [SX, 0.75, -1.4]); R.lamps = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) { const x = SX - 1.36 + c * 0.34, y = 1.15 + r * 0.42; E.cyl(0.05, 0.05, 0.03, E.mat("#1d1622"), [x, y, -1.24], { center: true, seg: 10, rot: [Math.PI / 2, 0, 0] }); const on = E.sphere(0.055, E.mat("#ff5a3a", { emissive: "#ff3a1a", glow: 1.1 }), [x, y + 0.15, -1.23], { seg: 10 }), off = E.sphere(0.05, E.mat("#8a5a4a"), [x, y + 0.15, -1.235], { seg: 10 }); R.lamps.push([on, off, r * 9 + c]); }
  { const cc = ["#c8202c", "#2f6fb0", "#e8b83a", "#3f8a4a"]; for (let i = 0; i < 7; i++) { const x0 = SX - 1.36 + ((i * 5) % 9) * 0.34, y0 = 1.57 + ((i * 2) % 5) * 0.42, x1 = SX - 1.3 + i * 0.43; const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[x0, y0, -1.2], [(x0 + x1) / 2, Math.min(y0, 1.5) - 0.35, -1.0], [x1, 0.9, -0.95]].map((p) => new THREE.Vector3(...p))), 20, 0.022, 7), E.mat(cc[i % 4])); E.add(m); } }
  S.counter(SX, 0.05, { w: 2.8, col: "#5a3a26", top: "#b98a5a" });
  R.card = E.group(null, [SX, 1, 0]); E.label(T.sign("HAZIR\nCEVAP", { bg: "#fff6dc", fg: "#c0261e", w: 900, h: 460, size: 200 }), 0.84, 0.43, [0, 0, 0], { parent: R.card });
  { const g = E.group(null, [SX + 0.86, 1.18, 0.15]); E.box(0.34, 0.12, 0.28, E.mat("#2b2f3a"), [0, 0, 0], { parent: g }); E.cyl(0.09, 0.09, 0.03, E.mat("#f4efe4"), [0, 0.12, 0.02], { parent: g, seg: 16 }); }
  // ================= MUTFAK (KX) =================
  S.room({ x: KX, w: 6, d: 5, h: 4.2, wall: T.wallpaper("#bfe0d0", "#aed4c2", "dots"), floor: T.tiles("#f4efe4", "#7fa8a0", 8), window: false, door: false });
  S.window(KX - 0.95, 1.55, -2.44, { w: 1.1, h: 1.3 }); R.nwin = S.window(KX - 0.95, 1.55, -2.43, { w: 1.1, h: 1.3, night: true });
  { const g = E.group(null, [KX + 0.75, 2.55, -2.42]); R.clk = g; E.cyl(0.42, 0.42, 0.08, E.mat("#c8202c"), [0, 0, 0], { parent: g, center: true, seg: 28, rot: [Math.PI / 2, 0, 0] }); E.cyl(0.35, 0.35, 0.1, E.mat("#ffffff"), [0, 0, 0], { parent: g, center: true, seg: 28, rot: [Math.PI / 2, 0, 0] }); for (let i = 0; i < 12; i++) E.box(0.03, 0.06, 0.02, E.mat("#1d1622"), [0.29 * Math.sin(i * Math.PI / 6), 0.29 * Math.cos(i * Math.PI / 6), 0.06], { parent: g, center: true });
    R.hm = E.group(g, [0, 0, 0.075]); E.box(0.035, 0.27, 0.02, E.mat("#1d1622"), [0, 0, 0], { parent: R.hm }); R.hh = E.group(g, [0, 0, 0.07]); E.box(0.045, 0.18, 0.02, E.mat("#1d1622"), [0, 0, 0], { parent: R.hh }); }
  S.table(KX, 0.05, { w: 2.4, d: 0.9, h: 0.92, cloth: "#e8574a" });
  R.tin = E.group(null, [KX + 0.42, 0.92, 0.12]); E.cyl(0.2, 0.2, 0.27, E.mat("#c9ccd2"), [0, 0, 0], { parent: R.tin, seg: 26 }); E.cyl(0.18, 0.18, 0.015, E.mat("#d8331f"), [0, 0.265, 0], { parent: R.tin, seg: 26 });
  { const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.2, 26, 1, true, -0.95, 1.9), E.mat("#ffffff", { map: T.sign("DOMATES\nSOSU", { bg: "#c8202c", fg: "#fff6dc", border: "#fff6dc", w: 1024, h: 520, size: 190 }) })); lb.position.set(0, 0.135, 0); E.add(lb, R.tin); }
  { const g = R.sprig = E.group(null, [0, 0, 0]); E.cyl(0.02, 0.026, 0.62, E.mat(BARK), [0, -0.3, 0], { parent: g, seg: 8 }); E.cyl(0.016, 0.02, 0.3, E.mat(BARK), [0.1, 0.3, 0], { parent: g, center: true, seg: 8, rot: [0, 0, -1.15] }); E.cyl(0.016, 0.02, 0.26, E.mat(BARK), [-0.08, 0.26, 0], { parent: g, center: true, seg: 8, rot: [0, 0, 1.15] });
    for (const [x, y] of [[0, 0.38], [0.2, 0.42], [-0.17, 0.36]]) E.sphere(0.075, E.mat("#6fae4a"), [x, y, -0.03], { parent: g, seg: 10, scale: [1.3, 0.8, 0.8] }); spag(E, g, [0.15, 0.34, 0], { n: 5, len: 0.36, w: 0.13, r: 0.013, seed: 71 }); spag(E, g, [-0.12, 0.31, 0], { n: 5, len: 0.33, w: 0.12, r: 0.013, seed: 72 }); }
  { const g = R.web = E.group(null, [KX + 0.42, 1.19, 0.14]); } // (örümcek ağı 2B çizilir)
  // ================= TAKVİM (CX) =================
  S.room({ x: CX, w: 6, d: 4, h: 4.2, wall: T.wallpaper("#f2cf7a", "#eac265", "diamond"), floor: T.planks("#a8743f"), window: false, door: false });
  { const pg = (mon, day, red) => mkTex(900, 1000, (g, w, h) => { g.fillStyle = "#fffaf0"; g.fillRect(0, 0, w, h); g.fillStyle = red ? "#d8262e" : "#3f5f78"; g.fillRect(0, 0, w, 250); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.font = F(1, 190); g.fillText(mon, w / 2, 135); g.fillStyle = "#1d1622"; g.font = F(1, 560); g.fillText(day, w / 2, 580); g.font = F(1, 110); g.fillStyle = "#7a6a5a"; g.fillText("1957", w / 2, 905); g.lineWidth = 16; g.strokeStyle = "#1d1622"; g.strokeRect(8, 8, w - 16, h - 16); });
    E.box(1.5, 1.72, 0.06, E.mat("#7a4a2a", { map: T.wood("#7a4a2a") }), [CX + 0.42, 1.17, -1.93]); E.plane(1.35, 1.5, E.mat("#ffffff", { map: pg("NİSAN", "1", true) }), [CX + 0.42, 1.99, -1.885]);
    R.page = E.group(null, [CX + 0.42, 2.74, -1.86]); E.plane(1.35, 1.5, E.mat("#ffffff", { map: pg("MART", "31", false), side: THREE.DoubleSide }), [0, -0.75, 0], { parent: R.page }); for (const s of [-0.4, 0.4]) E.cyl(0.05, 0.05, 0.12, E.mat("#c9ccd2"), [CX + 0.42 + s, 2.73, -1.85], { seg: 12 }); }
  // ================= GENEL MÜDÜR ODASI (DX) =================
  S.room({ x: DX, w: 7, d: 6, h: 4.4, wall: T.wallpaper("#5f7a5a", "#546e50", "stripe"), floor: T.carpet("#a8343e"), floorRep: 0.14, window: false, door: false });
  S.shelf(DX - 1.35, -2.7, { seed: 6 }); S.shelf(DX + 1.45, -2.7, { seed: 9 }); S.frame(DX + 0.05, 2.85, -2.9, { w: 1.1, h: 0.85, kind: "landscape" });
  S.counter(DX, -0.1, { w: 2.6, col: "#5a3420", top: "#8a5a36" }); R.np = E.label(T.sign("GENEL MÜDÜR", { bg: "#e8c45a", fg: "#1d1622", w: 1024, h: 260, size: 150 }), 1.25, 0.32, [DX, 0.72, 0.375]);
  R.tv = tvSet(E, DX - 0.52, 0.38, 0.85, 0.28, R.tvt); R.tv.scale.setScalar(0.75);
  { const g = R.enc = E.group(null, [DX, 1.18, 0.05]), cv = E.mat("#7a1f2c"); // açık duran dev ansiklopedi (kapağı bize dönük)
    for (const s of [-1, 1]) { const h = E.group(g, [0, 0, 0], s * 0.2); E.box(0.52, 0.5, 0.04, cv, [s * 0.27, 0, 0], { parent: h }); E.box(0.48, 0.46, 0.07, E.mat("#f4ead0"), [s * 0.26, 0.02, -0.05], { parent: h }); }
    E.box(0.07, 0.5, 0.05, E.mat("#5a1420"), [0, 0, 0.0], { parent: g });
    E.label(T.sign("ANSİKLO", { bg: "#7a1f2c", fg: "#f2cf6a", border: "#f2cf6a", w: 900, h: 420, size: 170 }), 0.46, 0.215, [0, 0, 0], { parent: g }).visible = false;
    for (const [s, t] of [[-1, "ANSİK-"], [1, "LOPEDİ"]]) { const h = E.group(g, [0, 0, 0], s * 0.2); E.label(T.sign(t, { bg: "#7a1f2c", fg: "#f2cf6a", border: "#f2cf6a", w: 900, h: 560, size: 210 }), 0.42, 0.26, [s * 0.28, 0.26, 0.024], { parent: h }); } }
  { const g = E.group(null, [DX + 0.92, 1.18, 0.05]); for (let i = 0; i < 4; i++) E.box(0.46, 0.1, 0.34, E.mat(["#7a1f2c", "#2f4f7a", "#7a1f2c", "#3f6a4a"][i]), [0.02 * (i % 2), i * 0.1, 0], { parent: g, rot: [0, 0.12 * (i % 3), 0] }); }

  const ppl = [
    ["sun", { skin: "#f3cfae", jacket: "#55606e", shirt: "#ffffff", tie: "#8a2430", pants: "#3b4350", hair: "part", hairCol: "#3a2a20", moustache: "#3a2a20", seed: 3 }],
    ["kam", { skin: "#e8bd96", shirt: "#c98a3a", pants: "#4a5a6a", hat: "cap", hatCol: "#3f6a8a", seed: 14 }],
    ["w1", { skin: "#f0c8a0", shirt: "#fff6e6", dress: "#c8384a", pants: "#f0c8a0", hair: "long", hairCol: "#5a3420", hat: "scarf", hatCol: "#d8384a", seed: 5 }],
    ["w2", { skin: "#e8bd96", shirt: "#fff6e6", dress: "#2f7a9a", pants: "#e8bd96", hair: "long", hairCol: "#2b1d16", hat: "scarf", hatCol: "#2f7a9a", seed: 8 }],
    ["op", { skin: "#f6d6b8", shirt: "#4a8a7a", dress: "#4a8a7a", pants: "#3b3f52", hair: "bun", hairCol: "#b8602a", hat: "headset", hatCol: "#c0261e", seed: 9 }],
    ["mut", { skin: "#f0c8a0", shirt: "#5a86c0", apron: "#fff6e6", pants: "#4a4a5a", hair: "short", hairCol: "#8a5a30", seed: 12 }],
    ["mut2", { skin: "#f0c8a0", shirt: "#5a86c0", apron: "#fff6e6", pants: "#4a4a5a", hair: "short", hairCol: "#f2f0ea", beard: "#f2f0ea", moustache: "#f2f0ea", seed: 12 }],
    ["gm", { skin: "#f3cfae", jacket: "#2b2f44", shirt: "#ffffff", tie: "#c9a24a", pants: "#2b2f44", hair: "short", hairCol: "#b9b4aa", moustache: "#b9b4aa", glasses: true, build: "stout", seed: 7 }],
  ];
  for (const [id, s] of ppl) E.actor(id, s);
  const c9 = [{ shirt: "#c95a4a", hair: "part", hairCol: "#3a2418" }, { dress: "#5a8ac0", shirt: "#5a8ac0", hair: "long", hairCol: "#d9a848" }, { shirt: "#f4ecd8", hat: "bowler", hatCol: "#2b2633", moustache: "#2b1d16", tie: "#8a2430" }, { dress: "#8a5aa0", shirt: "#8a5aa0", hair: "bun", hairCol: "#c9c4ba", glasses: true }, { shirt: "#4a8a5a", hair: "short", hairCol: "#7a4a2a", build: "stout" }, { shirt: "#e8a33a", hair: "spiky", hairCol: "#b8602a" }, { shirt: "#7a8aa0", hat: "cap", hatCol: "#5a4a3a", beard: "#8a5a30" }, { dress: "#c8485a", shirt: "#c8485a", hair: "long", hairCol: "#2b1d16" }, { jacket: "#3b4350", shirt: "#ffffff", tie: "#3f7a5a", hair: "part", hairCol: "#a8a49a", glasses: true }];
  c9.forEach((s, i) => E.actor("c" + i, { skin: ["#f3cfae", "#f6d6b8", "#e8bd96"][i % 3], pants: "#3b4350", seed: 30 + i, ...s }));
  const q6 = [{ jacket: "#2b2f3a", hat: "bowler", hatCol: "#1d1a24", shirt: "#ffffff", tie: "#8a2430", moustache: "#2b1d16" }, { shirt: "#d9a0a8", dress: "#c8707e", hair: "bun", hairCol: "#c9c4ba", glasses: true }, { jacket: "#6a5a48", hat: "cap", hatCol: "#6a5a48", shirt: "#e8dcc0" }, { jacket: "#3f4a5a", hat: "bowler", hatCol: "#2b2633", shirt: "#ffffff", tie: "#2f6fb0", build: "stout" }, { shirt: "#4a9a8a", dress: "#3f8a7a", hair: "long", hairCol: "#b8602a" }, { jacket: "#2b2f3a", hat: "bowler", hatCol: "#1d1a24", shirt: "#ffffff", beard: "#5a3a26" }];
  q6.forEach((s, i) => E.actor("q" + i, { skin: ["#f3cfae", "#f6d6b8", "#e8bd96"][i % 3], pants: "#2f3442", seed: 50 + i, ...s }));
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const still = (seed, o = {}) => ({ blink: E.blink(f, seed), headTilt: 3 * Math.sin(f / 33 + seed), ...o }); // elinde nesne tutan karakter: gövde sabit
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => (f < f0 ? 0.0011 : Math.max(0.001, X.back(X.span(f, f0 - 1, f0 + n))));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null;
  R.cam.visible = R.bug.visible = R.sprig.visible = false; R.pick.visible = true; R.pick.position.set(HX - 0.04, 2.2, -0.5); R.pick.scale.set(1, 1, 1);
  R.sway.forEach((m, i) => { m.rotation.z = 0.045 * Math.sin(f / 17 + i * 0.9); m.rotation.x = 0.03 * Math.sin(f / 21 + i * 1.3); });

  switch (sh.name) {
    case "cover": {
      R.pick.visible = false;
      A.push({ id: "w1", pos: [HX - 0.2, 0, 1.1], st: { face: "wow", arms: [[42, -118], [118, 38]], look: 0.35, prop: { kind: "spag", hand: "r", n: 11, len: 215 } } });
      cam = { pos: [HX - 0.02, 1.62, 4.75], look: [HX - 0.02, 1.7, 0.9], fov: 46 }; dof = { focus: [HX - 0.2, 1.5, 1.1], amount: 3 };
      FXL.push({ kind: "sparkle", pos: [HX + 0.52, 1.3, 1.25], size: 0.5, t: 0.3 }, { kind: "sparkle", pos: [HX - 0.66, 1.1, 1.25], size: 0.42, t: 0.75 });
      overlay = coverTitle(["SPAGETTİ", "AĞACI!"], 2);
      break;
    }
    case "hook": {
      // dalda spagetti → kamera geri çekilir: sunucu ve TV kamerası bunu ciddi ciddi çekiyor
      R.cam.visible = true;
      A.push({ id: "sun", pos: [0.78, 0, 0.0], st: still(3, { face: f > 92 ? "smug" : "talk", arms: [mixArm(HANG, [104, 8], X.smooth(X.span(f, 38, 50))), [24, 132]], talk: E.talk(f, 0, 110), look: f > 46 && f < 78 ? -0.8 : 0, prop: { kind: "mic", hand: "r" } }) });
      cam = E.camAt(f, [{ f: 2, pos: [0.5, 1.75, 3.3], look: [0.46, 1.5, -0.6], fov: 46 }, { f: 40, pos: [0.42, 1.75, 3.7], look: [0.36, 1.47, -0.6], fov: 46 }, { f: 100, pos: [-0.04, 2.0, 7.8], look: [-0.06, 1.72, -0.4], fov: 46 }], { creep: 0.05 });
      if (f >= 40) A.push({ id: "kam", pos: [-0.92, 0, 2.3], st: still(14, { face: "wow", arms: "hang", look: 0.8 }) });
      dof = { focus: [0.6, 1.5, -0.2], amount: 3, range: 4 };
      break;
    }
    case "phones": {
      flash = flashIn(119, 4) * 0.6;
      const mid = 4; for (let i = 0; i < 9; i++) {
        const r = Math.floor(i / 3), c = i % 3, d = ((i * 4) % 9), g0 = 146 + d * 1.6, t1 = X.smooth(X.span(f, g0, g0 + 5)), t2 = X.smooth(X.span(f, g0 + 5, g0 + 12)); R.hs[i].visible = f < g0 + 5;
        const arm = t2 > 0 ? mixArm([35, 20], [78, 104], t2) : mixArm(HANG, [35, 20], t1);
        A.push({ id: "c" + i, pos: [PX + (c - 1) * 1.3 - 0.12, r * 2.12, 0.05], scale: 0.98, st: still(30 + i, { face: t2 >= 1 ? ["wow", "shock", "nervous", "shock", "wow", "laugh", "shock", "wow", "nervous"][i] : ["think", "shock", "think", "shock", "wow", "think", "shock", "think", "shock"][i], look: t2 >= 1 ? 0 : 0.7, arms: [HANG, arm], talk: t2 >= 1 ? 0.3 + 0.6 * Math.abs(Math.sin(f / 3 + i * 1.3)) : 0, prop: f >= g0 + 5 ? { kind: "handset", hand: "r" } : undefined }) });
      }
      cam = E.camAt(f, [{ f: 119, pos: [PX, 3.3, 5.6], look: [PX, 3.15, 0], fov: 42 }, { f: 146, pos: [PX, 3.3, 9.0], look: [PX, 3.15, 0], fov: 42 }, { f: 191, pos: [PX, 3.3, 8.7], look: [PX, 3.15, 0], fov: 42 }], { creep: 0.05 });
      for (const [i, f0] of [[7, 162], [3, 167], [2, 172], [5, 178]]) if (f >= f0) FXL.push({ kind: "burst", pos: [PX + (i % 3 - 1) * 1.28 - (i % 3 ? 0.36 : 0.12), Math.floor(i / 3) * 2.1 + (i > 5 ? 1.62 : 1.8), 0.62], size: 0.62 * pop(f0), rot: 0.12, opt: { text: "ALO?" } });
      dof = { focus: 9, amount: 0 };
      break;
    }
    case "street": {
      flash = flashIn(192, 6);
      const bx = -9.5 + 19 * X.span(f, 214, 276); R.bus.position.x = YX + bx; R.wh.forEach((w) => (w.rotation.z = -bx / 0.5));
      A.push({ id: "q0", pos: [YX - 0.76, 0, -0.05], st: still(50, { face: "shock", arms: [HANG, [78, 104]], talk: 0.3 + 0.6 * Math.abs(Math.sin(f / 3)), prop: { kind: "handset", hand: "r" } }) });
      [[1, 0.42, -0.35], [2, 0.98, -1.25], [3, 1.45, -2.2], [4, 1.62, -3.35], [5, 1.35, -4.4]].forEach(([i, x, z], k) => A.push({ id: "q" + i, pos: [YX + x, 0, z], st: st(50 + i, { face: ["think", "nervous", "angry", "shock", "think"][k], arms: ["chin", "hip", "cross", "hang", "hang"][k], look: -0.7 }) }));
      cam = E.camAt(f, [{ f: 192, pos: [YX + 0.3, 2.9, 7.4], look: [YX + 0.2, 1.95, -2], fov: 48 }, { f: 265, pos: [YX + 0.2, 2.5, 6.2], look: [YX + 0.2, 1.85, -2], fov: 48 }]);
      overlay = both(bigText("1957", pop(194), 330, "#ffe14a", 240), f >= 232 ? nameCard("İNGİLTERE", "Telefon kuyruğu") : null);
      dof = { focus: [YX, 1.5, -0.5], amount: 2, range: 8 };
      break;
    }
    case "studio": {
      flash = flashIn(266, 4) * 0.6; light = "interior"; const on = f >= 305; R.scr[0].visible = !on; R.scr[1].visible = on;
      const lk = f >= 322;
      A.push({ id: "sun", pos: [NX, 0.45, -0.75], st: still(3, { face: on ? "determined" : "talk", arms: lk ? [HANG, mixArm([18, 92], [128, 30], X.smooth(X.span(f, 322, 332)))] : [[18, 92], [18, 92]], talk: E.talk(f, 266, 300), look: 0, prop: lk ? undefined : { kind: "paper", hand: "r" } }) });
      cam = E.camAt(f, [{ f: 266, pos: [NX, 2.0, 4.6], look: [NX, 2.0, -1], fov: 48 }, { f: 300, pos: [NX, 2.15, 4.4], look: [NX, 2.08, -1], fov: 48 }, { f: 361, pos: [NX, 2.3, 3.6], look: [NX, 2.13, -1.2], fov: 48 }], { creep: 0.05 });
      if (on) overlay = null; dof = { focus: [NX, 2, -1], amount: 1, range: 5 };
      if (f >= 305 && f < 309) flash = 0.35;
      break;
    }
    case "harvest": {
      flash = flashIn(362, 5) * 0.6;
      // el uzanır (376–386) → tutar → çeker (400–406) → sepete indirir (408–426)
      const UP = [131, 30], DN = [44, 6]; const a1 = X.smooth(X.span(f, 374, 385)), a2 = X.smooth(X.span(f, 408, 424)); const arm = f < 408 ? mixArm([25, 10], UP, a1) : mixArm(UP, DN, a2);
      const wx = HX - 0.44, h = hand(1, arm), hu = hand(1, UP), pl = X.easeOut(X.span(f, 400, 406));
      let py = 2.2, px = HX - 0.04, pz = -0.5;
      if (f >= 400) { py = 2.2 + (hu[1] + 0.02 - 2.2) * pl; px += (wx + hu[0] - px) * pl; pz = -0.5 + 0.62 * pl; }
      if (f >= 408) { py = h[1] + 0.02; px = wx + h[0]; pz = 0.12 + 0.24 * a2; }
      R.pick.position.set(px, py, pz); R.pick.rotation.z = f >= 400 ? 0.12 * Math.sin((f - 400) / 2.4) * (1 - X.span(f, 400, 424)) : 0; R.pick.scale.set(1 - 0.25 * a2, 1 - 0.72 * a2, 1);
      R.pick.visible = f < 427;
      const hap = f >= 402; A.push({ id: "w1", pos: [wx, 0, 0.02], st: { blink: E.blink(f, 5), face: hap ? "laugh" : "determined", arms: [[42, -118], f >= 427 ? mixArm(DN, [118, 24], X.smooth(X.span(f, 428, 436))) : arm], look: f < 402 ? 0.5 : 0.3 } });
      A.push({ id: "w2", pos: [HX - 1.52, 0, -2.3], st: still(8, { face: "happy", arms: [HANG, [34, 62]], look: 0.6, prop: { kind: "spag", hand: "r", len: 190, sway: 8 * Math.sin(f / 9) } }) });
      cam = E.camAt(f, [{ f: 362, pos: [HX - 0.3, 1.9, 5.6], look: [HX - 0.18, 1.55, -0.5], fov: 46 }, { f: 400, pos: [HX - 0.2, 1.8, 4.7], look: [HX - 0.18, 1.5, -0.5], fov: 46 }, { f: 438, pos: [HX - 0.15, 1.75, 4.5], look: [HX - 0.18, 1.35, -0.4], fov: 46 }], { creep: 0.06 });
      if (f >= 427) FXL.push({ kind: "sparkle", pos: [HX + 0.08, 1.12, 0.8], size: 0.5, t: ((f - 427) % 30) / 30 });
      dof = { focus: [HX, 1.4, 0], amount: 3, range: 4 };
      break;
    }
    case "explain": {
      A.push({ id: "sun", pos: [0.42, 0, 0.35], st: still(3, { face: "talk", arms: [f >= 452 ? mixArm(HANG, [58, 72], X.smooth(X.span(f, 450, 459))) : HANG, [24, 132]], talk: E.talk(f, 439, 477), look: 0, prop: { kind: "mic", hand: "r" } }) });
      cam = E.camAt(f, [{ f: 439, pos: [0.25, 1.65, 3.7], look: [0.2, 1.46, 0], fov: 46 }, { f: 477, pos: [0.25, 1.62, 3.2], look: [0.2, 1.45, 0], fov: 46 }], { creep: 0.05 });
      dof = { focus: [0.4, 1.5, 0.3], amount: 5, range: 3 }; flash = flashIn(439, 4) * 0.4;
      overlay = nameCard("SUNUCU", "Gayet ciddi");
      break;
    }
    case "bug": {
      const gone = f >= 508, t = f - 478; R.bug.visible = !gone; const ch = 0.5 + 0.5 * Math.sin(f / 2.6);
      R.bug.position.set(BX + 0.0, 2.24, 0.05); R.bug.rotation.z = -0.1 - 0.1 * ch; if (f >= 502) { const s = X.span(f, 502, 508); R.bug.scale.setScalar(0.92 * (1 + 0.25 * Math.sin(s * Math.PI)) * (1 - 0.9 * s * s)); } else R.bug.scale.setScalar(0.92);
      R.bb[2].rotation.z += gone ? 0.1 * Math.sin((f - 508) / 2.6) * Math.exp(-(f - 508) / 14) : 0.03 * ch;
      if (f >= 505 && f < 524) FXL.push({ kind: "puff", pos: [BX + 0.0, 2.3, 0.4], size: 0.9 + 0.5 * X.span(f, 505, 524), t: X.span(f, 505, 524) });
      if (gone && f >= 518) for (const [x, y] of [[-0.6, 1.5], [0.62, 1.42]]) FXL.push({ kind: "sparkle", pos: [BX + x, y, 0.35], size: 0.42, t: ((f - 518) % 30) / 30 });
      cam = E.camAt(f, [{ f: 478, pos: [BX + 0.1, 2.05, 3.0], look: [BX + 0.02, 2.0, 0], fov: 44 }, { f: 507, pos: [BX + 0.05, 2.1, 2.65], look: [BX, 2.05, 0], fov: 44 }, { f: 539, pos: [BX, 1.95, 3.1], look: [BX, 1.92, 0], fov: 44 }], { creep: 0.05 });
      if (f >= 516) { overlay = stamp("YOK OLDU!", 1 + 0.25 * (1 - X.easeOut(X.span(f, 516, 522))), "#c0261e", 0.2); shakeCam(cam, 516, 0.04, 8); } else overlay = nameCard("SPAGETTİ BÖCEĞİ", "Hasadın düşmanı");
      dof = { focus: [BX, 2.1, 0], amount: 5, range: 3 };
      break;
    }
    case "switch": {
      flash = flashIn(540, 4) * 0.6; light = "interior"; R.lamps.forEach(([a, b, i]) => { const o = Math.sin(f / 3.2 + i * 2.4) > -0.35; a.visible = o; b.visible = !o; });
      const u = X.back(X.span(f, 555, 566)), arm = mixArm([20, 48], [30, 92], u), h = hand(1, arm);
      A.push({ id: "op", pos: [SX, 0.4, -0.62], st: { blink: E.blink(f, 9), headTilt: 3 * Math.sin(f / 9), face: f >= 566 ? "grin" : "talk", talk: f < 566 ? 0.3 + 0.6 * Math.abs(Math.sin(f / 2.8)) : 0, arms: [arm, arm], look: 0 } });
      R.card.position.set(SX, h[1] + 0.4, -0.57);
      cam = E.camAt(f, [{ f: 540, pos: [SX, 2.0, 3.6], look: [SX, 1.62, -0.8], fov: 48 }, { f: 587, pos: [SX, 1.9, 2.9], look: [SX, 1.47, -0.8], fov: 48 }], { creep: 0.04 });
      dof = { focus: [SX, 1.4, -0.6], amount: 2, range: 3 };
      break;
    }
    case "tin": case "hope": {
      light = "interior"; R.sprig.visible = true; const MY = 0.3, hp = sh.name === "hope"; if (!hp) flash = flashIn(588, 4) * 0.6;
      // el tutamı kaldırır, kutunun üstüne getirir, sosa batırır (640–650), bırakır (653)
      const HI = [118, 36], OV = [100, 40], IN = [50, 60]; const a1 = X.smooth(X.span(f, 614, 628)), a2 = X.smooth(X.span(f, 638, 650)); let arm = mixArm(mixArm(HI, OV, a1), IN, a2); const hx = KX - 0.09;
      const rel = f >= 653; if (!rel) { const h = hand(1, arm); R.sprig.position.set(hx + h[0], h[1] + MY, 0.02 + 0.1 * a2); } else { const h = hand(1, IN); R.sprig.position.set(hx + h[0], h[1] + MY, 0.12); }
      R.sprig.rotation.z = rel ? 0.03 * Math.sin(f / 8) : 0.08 * Math.sin(f / 7) * (1 - a2); R.tin.position.x = hx + hand(1, IN)[0];
      const old = f >= 676, tm = hp ? X.span(f, 660, 684) : 0; R.nwin.visible = hp && Math.floor(tm * 6) % 2 === 1; R.hm.rotation.z = -(0.6 + (hp ? tm * 34 : f / 90)); R.hh.rotation.z = -(1.9 + (hp ? tm * 5 : 0));
      if (rel) arm = mixArm(IN, HANG, X.smooth(X.span(f, 653, 658)));
      A.push({ id: old ? "mut2" : "mut", pos: [hx, MY, -0.55], st: { blink: hp ? 0 : E.blink(f, 12), headTilt: hp ? 5 + 2 * Math.sin(f / 7) : 0, face: hp ? (old ? "nervous" : "happy") : rel ? "happy" : "determined", look: 0.8, arms: hp ? [[40, -168], [40, -168]] : [HANG, arm] } });
      cam = hp ? E.camAt(f, [{ f: 658, pos: [KX + 0.18, 1.85, 3.1], look: [KX + 0.12, 1.68, -0.5], fov: 46 }, { f: 693, pos: [KX + 0.18, 1.8, 2.8], look: [KX + 0.12, 1.68, -0.5], fov: 46 }], { creep: 0.03 })
        : E.camAt(f, [{ f: 588, pos: [KX + 0.15, 1.8, 3.4], look: [KX + 0.12, 1.7, -0.4], fov: 46 }, { f: 636, pos: [KX + 0.25, 1.8, 2.6], look: [KX + 0.2, 1.6, -0.3], fov: 46 }, { f: 657, pos: [KX + 0.25, 1.78, 2.5], look: [KX + 0.2, 1.58, -0.3], fov: 46 }], { creep: 0.04 });
      if (hp && f >= 674 && f < 682) FXL.push({ kind: "puff", pos: [hx, 1.75, -0.3], size: 1.0, t: X.span(f, 672, 682) });
      if (hp && f >= 684) overlay = bigText("ÇIKMADI!", pop(684), 1740, "#ffe14a", 170);
      dof = { focus: [KX, 1.4, -0.3], amount: 1, range: 4 };
      break;
    }
    case "calendar": {
      flash = flashIn(694, 4) * 0.6; light = "interior";
      // sunucu sayfanın köşesini tutar, 709–716'da koparır → altından 1 NİSAN çıkar
      const G = [95, 25], D2 = [28, 6]; const t = X.smooth(X.span(f, 709, 717)), r = X.smooth(X.span(f, 694, 701)); const arm = f < 709 ? mixArm([40, 20], G, r) : mixArm(G, D2, t); const h = hand(1, arm), h0 = hand(1, G), sx = CX - 0.62;
      const done = f >= 716; { // sayfanın sol alt köşesi elde: köşe eli izler, bırakılınca sayfa düşer
        const rz = 0.42 * t, cx0 = sx + h0[0] - (CX + 0.42), cy0 = h0[1] - 2.74, fl = X.span(f, 717, 728); R.page.rotation.set(0, 0, rz);
        R.page.position.set(sx + h[0] - (cx0 * Math.cos(rz) - cy0 * Math.sin(rz)), h[1] - (cx0 * Math.sin(rz) + cy0 * Math.cos(rz)), -1.86 + 0.2 * t); if (fl > 0) { const q = R.page.position, e = fl * fl; q.set(q.x + (CX + 0.75 - q.x) * Math.pow(fl, 0.45), q.y + (0.03 - q.y) * e, q.z + (-1.35 - q.z) * fl * fl); R.page.rotation.set(-Math.PI / 2 * Math.pow(fl, 1.5), 0, rz * (1 - fl) + 0.12 * fl); } if (f < 709) R.page.position.set(CX + 0.42, 2.74, -1.86); }
      R.page.visible = true;
      A.push({ id: "sun", pos: [sx, 0, -1.5], st: { blink: E.blink(f, 3), headTilt: done ? 4 * Math.sin(f / 4) : 0, face: done ? "laugh" : "sly", arms: done ? [mixArm(HANG, [124, 14], X.smooth(X.span(f, 720, 728))), mixArm(D2, [70, 10], X.smooth(X.span(f, 722, 730)))] : [HANG, arm], look: done ? 0 : 0.7 } });
      cam = E.camAt(f, [{ f: 694, pos: [CX + 0.1, 1.95, 3.1], look: [CX + 0.1, 1.62, -1.7], fov: 46 }, { f: 745, pos: [CX + 0.1, 1.95, 2.8], look: [CX + 0.1, 1.66, -1.7], fov: 46 }], { creep: 0.04 });
      dof = { focus: [CX, 1.8, -1.7], amount: 0 };
      overlay = f >= 716 ? both((g, w) => { const k = w / 1080, c = ["#d8262e", "#ffe14a", "#3f7fc0", "#5fbf6a", "#ffffff"]; for (let i = 0; i < 54; i++) { const s = Math.sin(i * 127.1) * 43758.5453, r1 = s - Math.floor(s), s2 = Math.sin(i * 311.7) * 9631.17, r2 = s2 - Math.floor(s2); const y = -60 - r2 * 1100 + (f - 716) * (52 + 14 * r1); if (y < -40 || y > 1960) continue; g.save(); g.translate((r1 * 1080 + 26 * Math.sin(f / 7 + i)) * k, y * k); g.rotate(f / 6 + i); g.fillStyle = c[i % 5]; g.fillRect(-13 * k, -7 * k, 26 * k, 14 * k); g.restore(); } }, f >= 722 ? bigText("ŞAKA!", pop(722), 225, "#ffe14a", 200) : null) : null;
      if (f >= 716) shakeCam(cam, 716, 0.04, 8);
      break;
    }
    case "boss": case "book": {
      light = "interior"; const bk = sh.name === "book"; if (!bk) flash = flashIn(746, 4) * 0.6;
      const up = X.smooth(X.span(f, 792, 803)); R.tv.visible = !bk; R.np.position.x = DX + (bk ? 0 : 0.46); R.np.scale.setScalar(bk ? 1 : 0.66); R.enc.visible = bk; R.enc.position.set(DX - 0.02, 1.18, -0.02 - 0.35); 
      if (!bk) { const w = f >= 772; A.push({ id: "gm", pos: [DX + 0.36, 0.4, -0.75], st: st(7, { face: w ? "wow" : "think", arms: w ? "cheer" : [HANG, [28, 148]], look: -0.8 }) }); if (w) FXL.push({ kind: "idea", pos: [DX + 0.36, 2.6, -0.7], size: 0.45 * pop(772) }); }
      else { const pg = f >= 803; R.enc.scale.set(1, Math.max(0.05, up), 1); const hh = [30, 100 - 6 * (1 - up)]; A.push({ id: "gm", pos: [DX, 0.42, -0.85], st: { blink: E.blink(f, 7), headTilt: 2.5 * Math.sin(f / 13), face: f >= 824 ? "shock" : "think", arms: up < 1 ? [mixArm(HANG, [34, 60], up), mixArm(HANG, [34, 60], up)] : [[34, 60], [34, 60]], look: f >= 824 ? 0 : 0.8 * Math.sin(f / 4.2), sweat: f >= 824 } });
        if (pg && f < 824) FXL.push({ kind: "question", pos: [DX + 0.56, 2.25, -0.7], size: 0.42 * pop(805) });
        if (f >= 812) overlay = card(0.86 * pop(812), 285, 0, 0, (g) => { RR(g, -400, -200, 800, 400, 14, "#f7ecca", 10); TX(g, "SPAGETTİ", 0, -112, 104, "#1d1622"); g.fillStyle = "#1d1622"; g.fillRect(-330, -48, 660, 7); TX(g, "Ansiklopedide", 0, 18, 66, "#5a4a3a", "center", 700); if (f >= 824) TX(g, "YOK!", 0, 118, 128, "#c0261e"); else TX(g, "aranıyor...", 0, 112, 66, "#5a4a3a", "center", 700); }, -0.03); }
      cam = bk ? E.camAt(f, [{ f: 787, pos: [DX + 0.05, 1.95, 3.3], look: [DX + 0.02, 1.55, -0.6], fov: 46 }, { f: 850, pos: [DX + 0.02, 1.9, 2.7], look: [DX, 1.56, -0.6], fov: 46 }], { creep: 0.04 })
        : E.camAt(f, [{ f: 746, pos: [DX - 0.04, 1.9, 4.9], look: [DX, 1.55, 0], fov: 46 }, { f: 786, pos: [DX - 0.03, 1.9, 4.5], look: [DX, 1.62, 0], fov: 46 }], { creep: 0.04 });
      dof = { focus: [DX, 1.5, -0.4], amount: 1, range: 4 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, fade: 1, caption: sh.name === "cover" ? false : undefined };
}
