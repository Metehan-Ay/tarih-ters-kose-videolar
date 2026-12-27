// Kasasında Peynir Saklayan Banka (İtalya, 1953) — cizgi-short hikâyesi (~29 sn)
import { drawWheel, Pen } from "./engine/cast.js";
export const meta = { fps: 30, capStyle: { y: 0.69 } };
const SHOTS = [[0, "cover"], [2, "house"], [75, "cheese"], [113, "year"], [182, "wait"], [238, "need"], [307, "idea"], [351, "deal"], [415, "depot"],
  [506, "scale"], [558, "default"], [590, "sell"], [636, "learn"], [686, "heist"], [763, "gold"], [832, "final"]];
const END = 890;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const TX = 150, DX = 300, WX = 450, MX = 600, NX = 750, VX = 900; // meydan, mandıra, depo, pazar, gece, kasa
let R = {}, THREE;
const F = (k, s, wgt = 900) => `${wgt} ${s * k}px CizgiFont, Nunito, sans-serif`;
const nameCard = (title, sub) => (g, w) => {
  const k = w / 1080, x = 70 * k, y = 1545 * k, pw = Math.max(470, 60 + Math.max(title.length, sub.length) * 26) * k;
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
const card = (p, y, draw, rot = 0) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, y * k); g.scale(p * k, p * k); g.rotate(rot); g.lineJoin = "round"; g.lineCap = "round"; draw(g); g.restore();
};
const RR = (g, x, y, w, h, r, fill, lw = 8) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = "#1d1622"; g.stroke(); } };
const TXT = (g, s, x, y, size, col, al = "center", wgt = 900) => { g.font = F(1, size, wgt); g.fillStyle = col; g.textAlign = al; g.textBaseline = "middle"; g.fillText(s, x, y); };
const news = (p) => card(p, 430, (g) => { // gazete
  RR(g, -400, -300, 800, 600, 10, "#f6efdd", 10); TXT(g, "GAZETE", 0, -238, 62, "#1d1622"); g.fillStyle = "#1d1622"; g.fillRect(-360, -196, 720, 7);
  TXT(g, "BANKADA", 0, -122, 122, "#1d1622"); TXT(g, "PEYNİR VAR!", 0, -4, 108, "#c0261e");
  drawWheel(new Pen(g), -225, 170, 98);
  g.fillStyle = "#b9ae98"; for (let i = 0; i < 5; i++) g.fillRect(-90, 85 + i * 38, i === 4 ? 270 : 430, 15);
}, -0.04);
// iki kemikli kol: hedef (omuza göre dışa dx, aşağı dy; metre) → [üst, ön]
const ik = (dx, dy, s = 1) => { const U = 0.2464, L = 0.22, D = Math.min(U + L - 0.002, Math.max(0.06, Math.hypot(dx, dy))), a = Math.atan2(dx, dy); const A = Math.acos((U * U + D * D - L * L) / (2 * U * D)), B = Math.acos((L * L + D * D - U * U) / (2 * L * D)); const d = 180 / Math.PI, a1 = a - s * A, a2 = a + s * B; return [a1 * d, (a2 - a1) * d]; };
const hug = [[62, -108], [62, -108]];

// ---- 3B tekerlek peynir: birleşik geometri
const mergeG = (geos) => { const P = [], N = [], U = [], I = []; let o = 0; for (const g of geos) { P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); U.push(...g.attributes.uv.array); for (const i of g.index.array) I.push(i + o); o += g.attributes.position.count; } const m = new THREE.BufferGeometry(); m.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); m.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); m.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); m.setIndex(I); return m; };
let MS, MC;
const wheels = (E, list, o = {}) => { // list: [x, y(taban), z]; r, h
  const r = o.r || 0.3, h = o.h || 0.24, seg = o.seg || 28, g = E.group(o.parent, o.pos || [0, 0, 0]);
  const sd = [], cp = [];
  for (const [x, y, z] of list) { sd.push(new THREE.CylinderGeometry(r, r, h, seg, 1, true).translate(x, y + h / 2, z)); cp.push(new THREE.CircleGeometry(r, seg).rotateX(-Math.PI / 2).translate(x, y + h, z)); if (o.bottom) cp.push(new THREE.CircleGeometry(r, seg).rotateX(Math.PI / 2).translate(x, y, z)); }
  E.add(new THREE.Mesh(mergeG(sd), MS), g); E.add(new THREE.Mesh(mergeG(cp), MC), g); return g;
};
const tex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const gold = (E, x, y, z, n = 4) => { const g = E.group(null, [x, y, z]); const a = E.mat("#f7c52e", { emissive: "#7a5200", glow: 0.35 }), b = E.mat("#e8ad1c", { emissive: "#6a4600", glow: 0.35 }); for (let r = 0; r < n; r++) for (let i = 0; i < n - r; i++) E.box(0.36, 0.15, 0.22, (i + r) % 2 ? a : b, [(i - (n - r - 1) / 2) * 0.39, r * 0.155, 0], { parent: g }); for (let i = 0; i < n - 1; i++) E.box(0.36, 0.15, 0.22, i % 2 ? b : a, [(i - (n - 2) / 2) * 0.39, 0, 0.26], { parent: g }); return g; };

const bankRoom = (E, X) => { // yuvarlak kasa kapısı + içinde peynir rafları
  const { S, T } = E, st = E.mat("#aeb8c6"), dk = E.mat("#5d6878");
  S.room({ x: X, w: 9, d: 7, h: 5.4, wall: T.wallpaper("#2f7a6a", "#2a6e60", "stripe"), floor: T.tiles("#f3ead6", "#c98a5a", 8), floorRep: 0.3, window: false, door: false });
  const g = E.group(null, [X, 0, -3.4]);
  const m = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), E.mat("#4a3524")); m.position.set(0, 1.95, 0.02); E.add(m, g);
  const L = []; for (const [y, n] of [[0.78, 3], [1.42, 5], [2.06, 5], [2.7, 3]]) { E.box(n === 5 ? 2.85 : 2.2, 0.06, 0.62, E.mat("#a8743f"), [0, y - 0.06, 0.32], { parent: g }); for (let i = 0; i < n; i++) L.push([(i - (n - 1) / 2) * 0.58, y, 0.32]); }
  wheels(E, L, { parent: g, r: 0.27, h: 0.34, seg: 22 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.17, 14, 56), st); ring.position.set(0, 1.95, 0.35); E.add(ring, g);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; E.sphere(0.055, dk, [Math.cos(a) * 1.58, 1.95 + Math.sin(a) * 1.58, 0.53], { parent: g, seg: 10 }); }
  const d = E.group(g, [-1.75, 1.95, 0.4], -1.15); const D = E.group(d, [-1.45, 0, 0]); // açık kapak
  E.cyl(1.45, 1.45, 0.24, st, [0, 0, 0], { parent: D, center: true, seg: 44, rot: [Math.PI / 2, 0, 0] }); E.cyl(0.95, 0.95, 0.3, dk, [0, 0, 0], { parent: D, center: true, seg: 36, rot: [Math.PI / 2, 0, 0] });
  R.ks = E.label(T.sign("PEYNİR KASASI", { bg: "#7a2230", fg: "#ffe9a8", border: "#e8c45a", size: 130 }), 2.5, 0.62, [0, 4.15, 0.1], { parent: g });
};
const cntr = (E, x, z, w = 0.95, h = 0.85) => { const g = E.group(null, [x, 0, z]); E.box(w, h - 0.07, 0.8, E.mat("#8a4a2a", { map: E.T.planks("#8a4a2a", 5) }), [0, 0, 0], { parent: g }); E.box(w + 0.12, 0.07, 0.92, E.mat("#f1e8d6"), [0, h - 0.07, 0], { parent: g }); return g; };

export function build(E) {
  const { S, T } = E; THREE = E.THREE;
  MS = E.mat("#e0a33c", { map: tex(512, 128, (g, w, h) => { g.fillStyle = "#e0a33c"; g.fillRect(0, 0, w, h); g.fillStyle = "#c88a2a"; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10); g.fillStyle = "#a86a1c"; for (let i = 0; i < 32; i++) for (let j = 0; j < 4; j++) if ((i * 7 + j * 3) % 5) { g.beginPath(); g.arc(8 + i * 16, 30 + j * 23, 3.4, 0, 7); g.fill(); } }) });
  MC = E.mat("#f4cf6e", { map: tex(256, 256, (g) => { g.fillStyle = "#d99a34"; g.fillRect(0, 0, 256, 256); g.beginPath(); g.arc(128, 128, 110, 0, 7); g.fillStyle = "#f4cf6e"; g.fill(); g.fillStyle = "#c98a2c"; g.beginPath(); g.ellipse(128, 62, 36, 20, 0, 0, 7); g.fill(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.beginPath(); g.arc(128 + 90 * Math.cos(a), 128 + 90 * Math.sin(a), 5, 0, 7); g.fill(); } }) });
  E.ground(T.grass("#9cc46a"), 2200, 0.2).position.y = -0.06;
  S.clouds({ n: 6, z: -140, y: 46, spread: 110 }); E.cloud(TX - 20, 44, -130, 2.2, 3); E.cloud(TX + 22, 52, -135, 1.9, 5);
  // ===== BANKA İÇİ (0) =====
  bankRoom(E, 0); cntr(E, 0, 0); S.rug(0, 0.3, 4.4, 2.6, "#a8343e"); S.hangLamp(-2.2, 4.0, -1.2, { col: "#e8b83a" }); S.hangLamp(2.2, 4.0, -1.2, { col: "#e8b83a" });
  R.house = E.group(null, [0, 0, 0]); { const w = E.mat("#fff3dc"), r = E.mat("#d8483a"); E.box(0.42, 0.3, 0.34, w, [0, 0, 0], { parent: R.house }); const c = E.cone(0.36, 0.24, r, [0, 0.3, 0], { parent: R.house, seg: 4 }); c.rotation.y = Math.PI / 4; E.box(0.09, 0.17, 0.02, E.mat("#7a4a2a"), [0, 0, 0.175], { parent: R.house }); for (const s of [-1, 1]) E.box(0.08, 0.08, 0.02, E.mat("#6fb8e8"), [s * 0.13, 0.14, 0.175], { parent: R.house }); E.box(0.05, 0.14, 0.05, E.mat("#a8604a"), [0.12, 0.38, 0.05], { parent: R.house }); }
  R.w1 = wheels(E, [[0, 0, 0]], { r: 0.29, h: 0.25, bottom: true }); // tezgâhtaki tek peynir
  // ===== MEYDAN (TX) =====
  E.box(34, 0.05, 26, E.mat("#ffffff", { map: (() => { const t = T.cobble("#e0b98a").clone(); t.needsUpdate = true; t.repeat.set(9, 7); return t; })() }), [TX, -0.03, -3]);
  { const h = E.group(null, [TX, 0, -11]); S.building(0, 0, { w: 7.4, d: 6, floors: 2, fh: 3.7, wall: "#f3dcae", roof: "#c4653f", shutter: "#3f7a5a", door: false, parent: h });
    for (const x of [-2.7, -0.95, 0.95, 2.7]) E.cyl(0.2, 0.24, 3.1, E.mat("#fff6e4"), [x, 0.15, 3.9], { parent: h, seg: 14 }); E.box(7.0, 0.5, 1.6, E.mat("#fff6e4"), [0, 3.2, 3.5], { parent: h }); E.box(7.2, 0.18, 2.0, E.mat("#e9dcc0"), [0, 0, 3.6], { parent: h }); E.box(1.6, 2.7, 0.1, E.mat("#7a4a2a", { map: T.wood("#7a4a2a") }), [0, 0.15, 3.04], { parent: h });
    E.label(T.sign("BANKA", { bg: "#7a2230", fg: "#ffe9a8", border: "#e8c45a", size: 210 }), 3.6, 0.95, [0, 4.25, 4.34], { parent: h }); }
  S.building(TX - 7.6, -12, { w: 6.4, d: 6, floors: 3, wall: "#e8a070", roof: "#b85a3c", shutter: "#4f7a5a" }); S.building(TX + 7.7, -12, { w: 6.6, d: 6, floors: 3, wall: "#f0c070", roof: "#c4553f", shutter: "#5a6b8a", shop: { text: "CAFFÈ" }, awning: "#3f8a5a" }); S.building(TX + 14.6, -12, { w: 6.4, d: 6, floors: 2, wall: "#f3b7a4", roof: "#b85a3c" }); S.building(TX - 14.4, -12, { w: 6.4, d: 6, floors: 2, wall: "#fbe39a", roof: "#c4653f" });
  { const g = E.group(null, [TX - 5.6, 0, -17]); E.box(3, 15, 3, E.mat("#d98a5a", { map: T.brick("#d98a5a") }), [0, 0, 0], { parent: g }); E.cone(2.5, 3.4, E.mat("#b85a3c"), [0, 15, 0], { parent: g, seg: 4 }).rotation.y = Math.PI / 4; E.cyl(0.8, 0.8, 0.12, E.mat("#fffaf0"), [0, 12.4, 1.55], { parent: g, center: true, rot: [Math.PI / 2, 0, 0], seg: 30 }); }
  for (const X0 of [TX, MX]) { for (let i = 0; i < 9; i++) { const m = E.sphere(17, E.mat(["#86ac64", "#93b86c"][i % 2]), [X0 - 60 + i * 15, -4, -78 - (i % 2) * 6], { seg: 20 }); m.scale.y = 0.6; m.castShadow = false; } }
  S.tree(TX + 4.9, -6.4, { type: "cypress", s: 0.85 }); S.tree(TX - 4.9, -6.4, { type: "cypress", s: 0.85 });
  // el arabası (yerel +x yönü ileri)
  R.cart = E.group(null, [0, 0, 0]); { const wd = E.mat("#a8743f", { map: T.planks("#a8743f", 4) }), d = E.mat("#6b4428"); E.box(1.25, 0.1, 0.8, wd, [0.1, 0.52, 0], { parent: R.cart }); E.box(0.08, 0.3, 0.8, wd, [0.7, 0.6, 0], { parent: R.cart }); for (const z of [-0.36, 0.36]) E.cyl(0.03, 0.03, 0.72, d, [-0.68, 0.74, z], { parent: R.cart, center: true, seg: 8, rot: [0, 0, Math.PI / 2 - 0.45] }); E.cyl(0.03, 0.03, 0.8, d, [-1.0, 0.9, 0], { parent: R.cart, center: true, seg: 8, rot: [Math.PI / 2, 0, 0] });
    R.cw = []; for (const z of [-0.48, 0.48]) { const w = E.group(R.cart, [0.15, 0.4, z]); const t = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.055, 8, 28), d); E.add(t, w); for (let i = 0; i < 4; i++) E.box(0.64, 0.045, 0.04, wd, [0, 0, 0], { parent: w, center: true, rot: [0, 0, i * Math.PI / 4] }); R.cw.push(w); }
    wheels(E, [[-0.18, 0.62, 0.02], [0.4, 0.62, 0.02], [-0.18, 0.88, 0.02], [0.4, 0.88, 0.02], [0.11, 1.14, 0.02]], { parent: R.cart, r: 0.28, h: 0.25 }); }
  // ===== MANDIRA (DX) =====
  S.room({ x: DX, w: 8, d: 6, h: 7, wall: T.stone("#d8c4a0"), floor: T.planks("#9a6a3e"), window: false, door: false });
  { const L = []; for (let r = 0; r < 8; r++) { E.box(7.4, 0.08, 0.75, E.mat("#8a5a32", { map: T.wood("#8a5a32") }), [DX, 0.35 + r * 0.68, -2.5]); for (let i = 0; i < 11; i++) L.push([DX - 3.35 + i * 0.67, 0.43 + r * 0.68, -2.45]); } wheels(E, L, { r: 0.28, h: 0.3, seg: 24 }); for (const x of [-3.7, -1.25, 1.25, 3.7]) E.box(0.1, 6.2, 0.1, E.mat("#6b4428"), [DX + x, 0, -2.06]); }
  E.cyl(0.26, 0.3, 0.1, E.mat("#a8743f"), [DX, 0.5, -0.35]); for (const s of [-1, 1]) E.cyl(0.03, 0.04, 0.5, E.mat("#6b4428"), [DX + s * 0.17, 0, -0.35], { seg: 8 });
  // ===== DEPO (WX): dar koridor, iki yanda dev raflar =====
  E.box(8, 0.05, 40, E.mat("#ffffff", { map: (() => { const t = T.tiles("#cfd4da", "#c3c9d0", 8).clone(); t.needsUpdate = true; t.repeat.set(3, 14); return t; })() }), [WX, -0.03, -14]); E.box(9, 15, 0.3, E.mat("#efe0c0"), [WX, 0, -27]);
  { const L = [], st = E.mat("#8a5a32"); for (const s of [-1, 1]) { for (let r = 0; r < 17; r++) { E.box(0.8, 0.06, 27, st, [WX + s * 1.62, 0.2 + r * 0.62, -13]); for (let i = 0; i < 38; i++) { if (s === 1 && r === 5 && i === 2) continue; L.push([WX + s * 1.6, 0.26 + r * 0.62, 0.1 - i * 0.68]); } } for (let i = 0; i < 9; i++) E.box(0.08, 11, 0.08, E.mat("#6b4428"), [WX + s * 1.24, 0, 0.44 - i * 3.4]); E.box(0.5, 11.2, 27, E.mat("#b98a5a"), [WX + s * 2.3, 0, -13]); }
    wheels(E, L, { r: 0.3, h: 0.32, seg: 16 }); }
  R.lift = E.group(null, [WX, 0, 0]); E.box(1.5, 0.12, 0.9, E.mat("#f2b52c"), [0, 0, 0], { parent: R.lift }); for (const x of [-0.7, 0.7]) E.box(0.06, 0.5, 0.06, E.mat("#2b2f3a"), [x, 0.12, -0.4], { parent: R.lift }); E.box(1.46, 0.06, 0.06, E.mat("#2b2f3a"), [0, 0.6, -0.4], { parent: R.lift });
  R.mast = E.group(null, [WX, 0, -1.3]); E.box(0.34, 1, 0.34, E.mat("#5d6878"), [0, 0, 0], { parent: R.mast }); R.base = E.box(1.6, 0.24, 1.0, E.mat("#d8483a"), [WX, 0, -1.3]);
  R.w2 = wheels(E, [[0, 0, 0]], { r: 0.3, h: 0.32, bottom: true });
  // tartı
  R.scale = E.group(null, [WX, 0, 1.2]); E.box(1.15, 0.3, 0.85, E.mat("#d8483a"), [0, 0, 0], { parent: R.scale }); R.plate = E.box(1.0, 0.08, 0.75, E.mat("#dfe5ec"), [0, 0.34, 0], { parent: R.scale }); E.box(0.12, 2.5, 0.12, E.mat("#8a93a2"), [-0.72, 0, -0.35], { parent: R.scale });
  R.dc = document.createElement("canvas"); R.dc.width = 640; R.dc.height = 320; R.dt = new THREE.CanvasTexture(R.dc); R.dt.colorSpace = THREE.SRGBColorSpace;
  E.box(1.62, 0.86, 0.12, E.mat("#2b2f3a"), [0, 2.42, -0.35], { parent: R.scale }); E.label(R.dt, 1.5, 0.75, [0, 2.85, -0.27], { parent: R.scale, lit: false });
  // ===== PAZAR (MX) =====
  E.box(34, 0.05, 26, E.mat("#ffffff", { map: (() => { const t = T.cobble("#d9c4a0").clone(); t.needsUpdate = true; t.repeat.set(9, 7); return t; })() }), [MX, -0.03, -3]);
  for (const [x, w, c, fl] of [[-9.6, 6.4, "#f0c070", 3], [-3.1, 6.2, "#f3b7a4", 3], [3.3, 6.2, "#e8d29a", 2], [9.8, 6.4, "#e8a070", 3]]) S.building(MX + x, -11, { w, d: 6, floors: fl, wall: c, roof: "#c4653f", shutter: "#4f7a5a" });
  { const g = E.group(null, [MX, 0, 0]); E.box(2.3, 0.86, 0.8, E.mat("#c4553f", { map: T.planks("#c4553f", 5) }), [0, 0, 0], { parent: g }); E.box(2.45, 0.08, 0.95, E.mat("#fff6e4"), [0, 0.86, 0], { parent: g }); for (const x of [-1.15, 1.15]) E.cyl(0.05, 0.05, 3.1, E.mat("#fff6e4"), [x, 0, -0.75], { parent: g, seg: 8 });
    for (let i = 0; i < 8; i++) { const b = E.box(0.33, 0.06, 1.5, E.mat(i % 2 ? "#ffffff" : "#3f8a5a"), [-1.155 + i * 0.33, 3.0, -0.35], { parent: g }); b.rotation.x = 0.32; } E.label(T.sign("SATILIK PEYNİR", { bg: "#fff6e4", fg: "#c0261e", border: "#c0261e", size: 128 }), 1.35, 0.44, [0, 0.4, 0.43], { parent: g });
    wheels(E, [[-0.8, 0.94, 0], [-0.8, 1.2, 0], [0.86, 0.94, -0.05]], { parent: g, r: 0.27, h: 0.25 }); }
  // ===== GECE: DEPO KAPISI + KAMYON (NX) =====
  E.box(40, 0.05, 22, E.mat("#ffffff", { map: (() => { const t = T.stone("#b9b2a6").clone(); t.needsUpdate = true; t.repeat.set(12, 7); return t; })() }), [NX, -0.03, 0]);
  { const g = E.group(null, [NX, 0, -4]); E.box(16, 6.4, 3, E.mat("#d98a5a", { map: T.brick("#c9774c"), }), [0, 0, 0], { parent: g }); E.box(16.4, 0.4, 3.4, E.mat("#7a4a3a"), [0, 6.4, 0], { parent: g }); E.box(2.6, 3.3, 0.1, E.mat("#ffdf8a", { emissive: "#ffb84a", glow: 0.9 }), [-1.9, 0, 1.5], { parent: g }); E.box(0.16, 3.4, 0.2, E.mat("#4a3524"), [-3.25, 0, 1.55], { parent: g }); E.box(0.16, 3.4, 0.2, E.mat("#4a3524"), [-0.55, 0, 1.55], { parent: g });
    R.ds = E.label(T.sign("PEYNİR DEPOSU", { bg: "#7a2230", fg: "#ffe9a8", border: "#e8c45a", size: 130 }), 2.3, 0.62, [-0.9, 3.8, 1.56], { parent: g }); wheels(E, [0, 1, 2, 3].flatMap((r) => [-2.8, -2.2, -1.6, -1.0].map((x) => [x, 0.05 + r * 0.34, 1.75 - 0.0])).filter(([x]) => x < -2.5 || x > -1.3), { parent: g, r: 0.26, h: 0.3, seg: 20 }); }
  R.truck = E.group(null, [NX, 0, 0]); { const bl = E.mat("#3f6fb5"), dk = E.mat("#2b2f3a"); E.box(3.0, 0.14, 2.1, dk, [2.9, 0.66, -0.6], { parent: R.truck }); E.box(3.0, 2.3, 0.1, bl, [2.9, 0.8, 0.45], { parent: R.truck }); E.box(3.0, 2.3, 0.1, bl, [2.9, 0.8, -1.65], { parent: R.truck }); E.box(3.0, 0.1, 2.2, bl, [2.9, 3.1, -0.6], { parent: R.truck }); E.box(0.1, 2.3, 2.1, dk, [4.35, 0.8, -0.6], { parent: R.truck }); E.box(1.6, 1.9, 2.0, E.mat("#e8e2d2"), [5.3, 0.6, -0.6], { parent: R.truck });
    for (const x of [2.3, 3.7, 5.3]) E.cyl(0.46, 0.46, 0.3, dk, [x, 0.46, 0.36], { parent: R.truck, center: true, seg: 26, rot: [Math.PI / 2, 0, 0] }); E.label(T.sign("PEYNİR YOK", { bg: "#fff6e4", fg: "#1d1622", border: "#1d1622", size: 135 }), 1.2, 0.44, [2.06, 2.1, 0.52], { parent: R.truck });
    const rp = E.box(1.75, 0.07, 1.2, E.mat("#a8743f", { map: T.planks("#a8743f", 4) }), [0.6, 0.37, -0.6], { parent: R.truck, center: true }); rp.rotation.z = Math.asin(0.72 / 1.75); }
  R.roll = [0, 1, 2, 3].map(() => { const g = E.group(null, [0, 0, 0]), i = E.group(g, [0, 0, 0]); const w = wheels(E, [[0, -0.13, 0]], { parent: i, r: 0.36, h: 0.26, bottom: true }); w.rotation.x = Math.PI / 2; g.userData.in = i; return g; });
  R.bush = E.group(null, [NX, 0, 0]); for (let i = 0; i < 9; i++) E.sphere(0.5 + (i % 3) * 0.07, E.mat(["#3f7a4a", "#4a8a54"][i % 2]), [-2.1 + i * 0.53, 0.38, 1.9 + (i % 2) * 0.12], { parent: R.bush, seg: 14 });
  // ===== KASA (VX): solda altın, sağda peynir =====
  S.room({ x: VX, w: 13, d: 6, h: 5.2, wall: T.tiles("#8b97aa", "#7f8b9e", 6), floor: T.tiles("#dfe3ea", "#c4cad4", 8), floorRep: 0.3, window: false, door: false });
  for (let i = 0; i < 7; i++) E.box(0.18, 5.2, 0.16, E.mat("#5d6878"), [VX - 6 + i * 2, 0, -2.95]);
  E.box(2.0, 0.55, 1.1, E.mat("#7a2230"), [VX - 1.7, 0, -1.1]); gold(E, VX - 1.7, 0.55, -1.15, 5); E.label(T.sign("ALTIN", { bg: "#fff6e4", fg: "#1d1622", border: "#e8c45a", size: 200 }), 1.3, 0.42, [VX - 1.7, 2.35, -1.6]); E.box(0.06, 2.2, 0.06, E.mat("#5d6878"), [VX - 1.7, 0, -1.72]);
  E.box(1.5, 0.6, 1.0, E.mat("#7a2230"), [VX + 2.4, 0, -1.1]); wheels(E, [[-0.36, 0.6, 0], [0.36, 0.6, 0], [0, 0.9, 0], [0, 1.2, 0]], { pos: [VX + 2.4, 0, -1.1], r: 0.34, h: 0.3 }); E.label(T.sign("PEYNİR", { bg: "#ffe14a", fg: "#1d1622", border: "#c0261e", size: 200 }), 1.7, 0.55, [VX + 2.4, 2.75, -1.6]); E.box(0.06, 2.6, 0.06, E.mat("#5d6878"), [VX + 2.4, 0, -1.72]);
  R.w3 = wheels(E, [[0, 0, 0]], { pos: [VX + 2.4, 1.5, -1.1], r: 0.34, h: 0.3 });

  const thief = (c, o = {}) => ({ skin: "#efc29a", shirt: "#f4f4f4", stripes: "#2b2f3a", pants: "#2b2f3a", hat: "beret", hatCol: c, mask: "#1f2430", ...o });
  E.actor("ban", { skin: "#f2cba8", jacket: "#27375e", shirt: "#ffffff", tie: "#d8323c", pants: "#27375e", hair: "part", hairCol: "#3a2a20", glasses: true, moustache: "#3a2a20", seed: 4 }, { wide: 1.4 });
  E.actor("banP", { skin: "#f2cba8", jacket: "#27375e", shirt: "#ffffff", tie: "#d8323c", apron: "#ffffff", pants: "#27375e", hair: "part", hairCol: "#3a2a20", glasses: true, moustache: "#3a2a20", seed: 4 }, { wide: 1.4 });
  const cif = { skin: "#e9b98e", shirt: "#c4553f", apron: "#f6ecd2", pants: "#5a6a4a", hat: "cap", hatCol: "#6a7a4a", seed: 9 };
  E.actor("cif", { ...cif, moustache: "#7a4a24" }, { wide: 1.4 }); E.actor("cifB", { ...cif, moustache: "#7a4a24", beard: "#8a5a30" }, { wide: 1.4 });
  E.actor("sut", { skin: "#f6dcc0", shirt: "#8fc0e8", pants: "#4a5a7a", hat: "bowler", hatCol: "#4a5a7a", seed: 12 }, { wide: 1.4 }); E.actor("isc", { skin: "#c98f66", shirt: "#e8b83a", dress: "#e8b83a", pants: "#5a3a2a", hair: "bun", hairCol: "#2a1a14", seed: 13 }, { wide: 1.4 });
  E.actor("dep", { skin: "#d9a878", shirt: "#f2f2f2", pants: "#4f7ab0", hat: "hardhat", hatCol: "#f2b52c", belt: "#5a4030", seed: 15 }, { wide: 1.4 });
  E.actor("kad", { skin: "#f6dcc0", shirt: "#8a5ab0", dress: "#8a5ab0", pants: "#f6dcc0", hair: "long", hairCol: "#7a3a1c", seed: 8 }, { wide: 1.4 }); E.actor("dede", { skin: "#f2cba8", shirt: "#3fae9a", pants: "#6a5a4a", hat: "fedora", hatCol: "#6a5a4a", moustache: "#e9e6de", hair: "short", hairCol: "#e9e6de", seed: 6 }, { wide: 1.4 });
  E.actor("h1", thief("#2b2f3a", { moustache: "#2a1a14", seed: 21 }), { wide: 1.4 }); E.actor("h2", thief("#8a2a3a", { skin: "#c98f66", build: "stout", seed: 22 }), { wide: 1.4 }); E.actor("h3", thief("#3f5a8a", { seed: 23 }), { wide: 1.4 }); E.actor("h4", thief("#4a7a4a", { skin: "#d9a878", seed: 24 }), { wide: 1.4 });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const still = (seed, o = {}) => ({ blink: E.blink(f, seed), bob: 0, tilt: 0, headTilt: 2 * Math.sin(f / 17 + seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => (f < f0 ? 0.0011 : Math.max(0.001, X.back(X.span(f, f0 - 1, f0 + n))));
  const mark = (f0) => (f < f0 ? 0 : 1 + 0.6 * (1 - X.easeOut(X.span(f, f0, f0 + 7))));
  const L = (a, b, t) => a + (b - a) * t, SM = (a, b) => X.smooth(X.span(f, a, b));
  const handL = (ax, x, y) => ik(ax - x - 0.145, 1.115 - y), handR = (ax, x, y) => ik(x - ax - 0.145, 1.115 - y); // eli dünya (x,y) noktasına götür
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null;
  for (const o of [R.house, R.w1, R.w2, R.lift, R.mast, R.base, R.scale, R.cart, R.bush, R.truck, ...R.roll]) o.visible = false; R.w3.visible = true;

  E.capStyle = { y: { year: 0.69, scale: 0.735, learn: 0.69, sell: 0.715, final: 0.7 }[sh.name] ?? 0.77 }; R.ds.visible = sh.name !== "learn"; R.ks.visible = sh.name !== "cover";
  switch (sh.name) {
    case "cover": {
      light = "interior"; A.push({ id: "ban", pos: [0, 0, 1.0], st: { face: "grin", arms: hug, wheel: 118, look: 0 } });
      cam = { pos: [0, 1.6, 4.35], look: [0, 1.74, 0.9], fov: 46 }; dof = { focus: [0, 1.4, 1.0], amount: 3, range: 4 };
      FXL.push({ kind: "stars", pos: [-0.68, 1.55, 1.05], size: 0.5, t: 0.4 }, { kind: "exclaim", pos: [0.72, 1.6, 1.05], size: 0.42 }); overlay = coverTitle(["BANKADA", "PEYNİR VAR!"], 2);
      break;
    }
    case "house": {
      light = "interior"; const no = f >= 62, p = SM(8, 34), hx = L(0.36, 0.1, p); R.house.visible = true; R.house.position.set(hx, 0.85, 0.02);
      A.push({ id: "cif", pos: [0.72, 0, 0.08], st: still(9, { face: no ? "shock" : "happy", arms: [f < 46 ? handL(0.72, hx + 0.22, 1.02) : no ? [58, -72] : [10, 4], no ? [58, -72] : [10, 4]], look: -0.7 }) });
      A.push({ id: "ban", pos: [-0.72, 0, 0.08], st: still(4, { face: no ? "angry" : f < 40 ? "neutral" : "think", arms: no ? "cross" : f < 40 ? "hang" : "chin", look: 0.7, headTilt: no ? 7 * Math.sin((f - 62) / 1.9) : 0 }) });
      if (no) FXL.push({ kind: "cross", pos: [hx, 1.52, 0.25], size: 0.55 * pop(62, 6) });
      cam = E.camAt(f, [{ f: 2, pos: [0.1, 1.75, 5.2], look: [0, 1.75, 0], fov: 47 }, { f: 74, pos: [0, 1.7, 4.7], look: [0, 1.7, 0], fov: 47 }]); if (no) shakeCam(cam, 62, 0.04, 8); dof = { focus: [0, 1.3, 0], amount: 2, range: 4 };
      break;
    }
    case "cheese": {
      light = "interior"; flash = flashIn(75, 4) * 0.5; const b = 9 * Math.abs(Math.sin((f - 75) / 4.5));
      A.push({ id: "ban", pos: [0, 0, 0.9], st: { ...st(4, { face: f < 95 ? "wow" : "laugh" }), arms: hug, wheel: 118, bob: -b, look: 0, tilt: 5 * Math.sin((f - 75) / 7) } });
      FXL.push({ kind: "hearts", pos: [-0.62, 2.15, 1.0], size: 0.62 * pop(77), t: ((f - 75) % 40) / 40 }, { kind: "hearts", pos: [0.62, 2.0, 1.0], size: 0.55 * pop(82), t: ((f - 65) % 40) / 40 });
      cam = E.camAt(f, [{ f: 75, pos: [0, 1.65, 4.7], look: [0, 1.55, 0.9], fov: 46 }, { f: 112, pos: [0, 1.6, 4.0], look: [0, 1.5, 0.9], fov: 46 }]); dof = { focus: [0, 1.4, 0.9], amount: 3, range: 4 };
      break;
    }
    case "year": {
      flash = flashIn(113, 6); const d = (f - 113) * 0.026, x = TX - 1.35 + d; R.cart.visible = true; R.cart.position.set(x + 0.62, 0, 0.3); for (const w of R.cw) w.rotation.z = -d / 0.39;
      A.push({ id: "cif", pos: [x - 0.78, 0, 0.32], st: { face: "happy", legs: "walk", phase: (d / 0.62) % 1, arms: [[24, -20], handR(x - 0.78, x - 0.36, 0.92)], look: 0.8, blink: E.blink(f, 9), tilt: 3 } });
      cam = E.camAt(f, [{ f: 113, pos: [TX + 1.0, 6.6, 11.5], look: [TX, 3.2, -8], fov: 50 }, { f: 181, pos: [TX + 0.1, 2.2, 7.2], look: [TX, 1.5, -4], fov: 50 }]);
      overlay = both(bigText("1953", pop(115), 330, "#ffe14a", 230), f >= 156 ? nameCard("İTALYA", "Parmesan bölgesi · 1953") : null); dof = { focus: 8, amount: 1, range: 16 };
      break;
    }
    case "wait": {
      light = "interior"; flash = flashIn(182, 4) * 0.5; const n = 1 + Math.floor(11.01 * X.span(f, 188, 226)), b = f >= 211;
      A.push({ id: b ? "cifB" : "cif", pos: [DX, 0.27, 0.05], st: still(9, { legs: "sit", face: f < 200 ? "neutral" : b ? "sleep" : "sad", arms: "hang", look: 0, headTilt: b ? 8 + 3 * Math.sin(f / 9) : 0 }) });
      if (b) FXL.push({ kind: "zzz", pos: [DX + 0.62, 2.1, 0.1], size: 0.6 * pop(214), t: ((f - 211) % 45) / 45 }); if (f >= 208 && f < 222) FXL.push({ kind: "puff", pos: [DX, 1.12, 0.3], size: 0.8, t: X.span(f, 208, 222) });
      cam = E.camAt(f, [{ f: 182, pos: [DX, 1.95, 5.6], look: [DX, 1.6, 0], fov: 46 }, { f: 237, pos: [DX, 1.85, 4.6], look: [DX, 1.42, 0], fov: 46 }]); overlay = counter(n, n > 1 ? "AYDIR BEKLİYOR" : "AY OLDU", pop(184)); dof = { focus: [DX, 1.4, 0], amount: 3, range: 3 };
      break;
    }
    case "need": {
      light = "interior"; flash = flashIn(238, 4) * 0.5; const a = f >= 274 ? 7 * Math.sin((f - 274) / 2.2) : 0, now = f >= 266;
      A.push({ id: "sut", pos: [DX - 0.82, 0, -0.2], st: still(12, { face: now ? "angry" : "neutral", look: 0.7, arms: [[132, 26], [10, 4]], prop: { kind: "sign", hand: "l", s: 1.75, dx: 125, text: "FATURA", size: 30, col: "#fffaf0", ink: "#c0261e" }, bob: -Math.abs(a) }) }, { id: "isc", pos: [DX + 0.82, 0, -0.2], st: still(13, { face: now ? "angry" : "neutral", look: -0.7, arms: [[10, 4], [132, 26]], prop: { kind: "sign", hand: "r", s: 1.75, dx: -125, text: "MAAŞ", size: 34, col: "#fffaf0", ink: "#c0261e" }, bob: -Math.abs(a) }) });
      A.push({ id: "cifB", pos: [DX, 0, 0.45], st: still(9, { face: now ? "scared" : "nervous", arms: now ? "shrug" : "hang", look: now ? 0.7 * Math.sign(Math.sin(f / 7)) : 0 }) });
      if (now) FXL.push({ kind: "sweat", pos: [DX + 0.43, 1.62, 0.5], size: 0.22 }, { kind: "sweat", pos: [DX - 0.43, 1.5, 0.5], size: 0.2 });
      cam = E.camAt(f, [{ f: 238, pos: [DX, 1.8, 5.6], look: [DX, 1.75, 0], fov: 47 }, { f: 306, pos: [DX, 1.7, 5.4], look: [DX, 1.75, 0], fov: 47 }]); if (f >= 276) overlay = bigText("HEMEN!", pop(276), 330, "#ff6a5a", 200); dof = { focus: [DX, 1.4, 0.2], amount: 2, range: 3 };
      break;
    }
    case "idea": {
      light = "interior"; flash = flashIn(307, 4) * 0.5; const i = f >= 326;
      A.push({ id: "ban", pos: [0, 0, 1.0], st: st(4, { face: i ? "grin" : "think", arms: i ? [[42, -118], [150, 12]] : "think", look: i ? 0 : 0.4 }) });
      if (i) FXL.push({ kind: "idea", pos: [0, 2.32, 1.0], size: 0.85 * pop(326) });
      cam = E.camAt(f, [{ f: 307, pos: [0, 1.7, 5.2], look: [0, 1.75, 0.9], fov: 46 }, { f: 350, pos: [0, 1.7, 4.5], look: [0, 1.75, 0.9], fov: 46 }]); dof = { focus: [0, 1.4, 1.0], amount: 3, range: 4 };
      break;
    }
    case "deal": {
      light = "interior"; flash = flashIn(351, 4) * 0.4; R.w1.visible = true; const p = SM(354, 374), wx = L(0.26, 0.0, p); R.w1.position.set(wx, 0.85, 0);
      const g1 = SM(381, 391), g2 = SM(398, 408), got = f >= 396; // para: uzat → al → çek
      const hx = 0.0, hy = 1.4;
      const bh = f < 379 ? [10, 4] : !got ? handR(-0.66, L(-0.42, hx - 0.03, g1), L(0.95, hy, g1)) : handR(-0.66, L(hx - 0.03, -0.38, g2), L(hy, 0.9, g2));
      const ch = f < 378 ? handL(0.66, wx + 0.3, 1.0) : !got ? handL(0.66, L(0.3, hx + 0.05, g1), L(1.0, hy, g1)) : handL(0.66, L(hx + 0.05, 0.28, g2), L(hy, 1.45, g2));
      A.push({ id: "ban", pos: [-0.66, 0, 0.06], st: still(4, { face: f < 379 ? "happy" : "smug", arms: [[10, 4], bh], look: 0.7, prop: f >= 379 && !got ? { kind: "money", hand: "r", s: 1.5 } : undefined }) });
      A.push({ id: "cifB", pos: [0.66, 0, 0.06], st: still(9, { face: got ? "laugh" : f < 379 ? "neutral" : "wow", arms: [ch, [10, 4]], look: -0.7, prop: got ? { kind: "money", hand: "l", s: 1.5 } : undefined }) });
      if (got) FXL.push({ kind: "sparkle", pos: [0.3, 1.75, 0.2], size: 0.7, t: ((f - 396) % 30) / 30 });
      cam = E.camAt(f, [{ f: 351, pos: [0, 1.75, 4.9], look: [0, 1.65, 0], fov: 46 }, { f: 414, pos: [0, 1.65, 4.4], look: [0, 1.6, 0], fov: 46 }]); dof = { focus: [0, 1.3, 0], amount: 2, range: 4 };
      break;
    }
    case "depot": {
      light = "interior"; flash = flashIn(415, 4) * 0.5; const y = 2.45 * SM(420, 474), ly = 0.24 + y; R.lift.visible = R.mast.visible = R.base.visible = true; R.lift.position.set(WX, ly, -1.3); R.mast.scale.y = Math.max(0.1, ly - 0.0);
      const fy = ly + 0.12, wx0 = WX + 0.42, put = f >= 478, q = SM(478, 492), sx = L(wx0, WX + 1.6, q), sy = L(fy + 0.72, 0.26 + 5 * 0.62, q), ret = SM(493, 501), mv = SM(474, 478);
      A.push({ id: "dep", pos: [L(WX, WX + 0.42, mv), fy, -1.3], blob: false, st: still(15, { face: f >= 494 ? "grin" : put ? "determined" : "happy", wheel: put ? 0 : 118, arms: put ? [L(10, 10, 0) && [10, 4], ik(L(Math.min(0.42, sx - 0.3 - wx0 - 0.145), 0.1, ret), L(fy + 1.115 - sy - 0.16, 0.42, ret))] : hug, look: put ? 0.8 : 0 }) });
      if (put) { R.w2.visible = true; R.w2.position.set(sx, sy, -1.26); }
      cam = E.camAt(f, [{ f: 415, pos: [WX, 1.9, 4.6], look: [WX, 2.0, -3], fov: 54 }, { f: 474, pos: [WX, 4.0, 3.9], look: [WX, 3.95, -3], fov: 54 }, { f: 505, pos: [WX, 4.1, 3.4], look: [WX, 4.0, -3], fov: 54 }]);
      overlay = counter(440000 * X.easeOut(X.span(f, 432, 470)), "TEKERLİK DEPO", pop(430)); dof = { focus: [WX, fy + 1, -1.3], amount: 1, range: 14 };
      break;
    }
    case "scale": {
      light = "interior"; flash = flashIn(506, 4) * 0.4; R.scale.visible = R.w2.visible = true; const dn = X.easeIn(X.span(f, 516, 523)), on = f >= 523; R.plate.position.y = 0.38 - (on ? 0.05 : 0);
      const held = f < 516; R.w2.visible = !held; R.w2.position.set(WX, L(0.76, 0.37, dn), L(0.95, 1.2, dn)); const n = Math.round(36 * X.easeOut(X.span(f, 523, 535)));
      const g = R.dc.getContext("2d"); g.fillStyle = "#12241c"; g.fillRect(0, 0, 640, 320); g.font = "900 190px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = n >= 36 ? "#ffe14a" : "#7af0a0"; g.fillText(n + " KG", 320, 172); R.dt.needsUpdate = true;
      A.push({ id: "dep", pos: [WX, 0.0, 0.72], scale: 1.0, st: still(15, { face: on ? (f >= 536 ? "shock" : "sad") : "scared", wheel: held ? 118 : 0, arms: held ? hug : on ? [[30, 14], [30, 14]] : [handL(0, -0.3, L(0.92, 0.6, dn)), handR(0, 0.3, L(0.92, 0.6, dn))], bob: held ? 5 * Math.sin(f * 1.7) : on ? 8 * Math.sin(f / 4) : 0, look: 0 }) });
      if (f >= 523 && f < 540) FXL.push({ kind: "dust", pos: [WX, 0.4, 1.8], size: 1.5, t: X.span(f, 523, 540) }); if (held || on) FXL.push({ kind: "sweat", pos: [WX + 0.44, 1.8, 0.8], size: 0.24 });
      cam = E.camAt(f, [{ f: 506, pos: [WX, 1.85, 5.9], look: [WX, 1.85, 0.8], fov: 46 }, { f: 557, pos: [WX, 1.8, 5.4], look: [WX, 1.85, 0.8], fov: 46 }]); if (on) shakeCam(cam, 523, 0.07, 9); dof = { focus: [WX, 1.4, 1.0], amount: 3, range: 4 };
      break;
    }
    case "default": {
      light = "interior"; flash = flashIn(558, 4) * 0.4; R.w1.visible = true; R.w1.position.set(0, 0.85, 0); const s = f >= 569;
      A.push({ id: "cifB", pos: [0.68, 0, 0.06], st: still(9, { face: s ? "nervous" : "sad", arms: "shrug", look: -0.5 }) }); A.push({ id: "ban", pos: [-0.68, 0, 0.06], st: still(4, { face: s ? "sly" : "neutral", arms: s ? [[42, -118], handR(-0.68, -0.2, 1.16)] : "hip", look: 0.6 }) });
      if (s) overlay = stamp("ÖDENMEDİ", 1 + 0.25 * (1 - X.easeOut(X.span(f, 569, 575))), "#c0261e", 0.17);
      cam = E.camAt(f, [{ f: 558, pos: [0, 1.75, 4.7], look: [0, 1.75, 0], fov: 46 }, { f: 589, pos: [0, 1.7, 4.4], look: [0, 1.7, 0], fov: 46 }]); if (s) shakeCam(cam, 569, 0.05, 8); dof = { focus: [0, 1.3, 0], amount: 2, range: 4 };
      break;
    }
    case "sell": {
      flash = flashIn(590, 5) * 0.7; const sold = f >= 616, q = SM(606, 616), k = pop(616);
      A.push({ id: "banP", pos: [MX, 0.12, -0.62], st: still(4, { face: sold ? "laugh" : "talk", talk: sold ? 0 : E.talk(f, 590, 612), arms: sold ? "cheer" : f >= 604 ? [[42, -118], [L(30, 74, q), 10]] : [[42, -118], [132, 18]], look: sold ? 0 : 0.5 }) });
      A.push({ id: "kad", pos: [MX + 1.02, 0, 0.78], st: still(8, { face: sold ? "laugh" : "happy", arms: sold ? hug : f >= 606 ? [[70, 10], [10, 4]] : "hang", wheel: sold ? 112 : 0, look: sold ? 0 : -0.7 }) }, { id: "dede", pos: [MX - 1.05, 0, 0.74], st: still(6, { face: sold ? "wow" : "happy", arms: [[10, 4], [132, 18]], look: 0.7, prop: { kind: "money", hand: "r", s: 1.4 } }) });
      R.w2.visible = !sold; R.w2.position.set(MX + L(0.08, 0.72, q), 0.94 + 0.12 * Math.sin(Math.PI * q), L(0.05, 0.55, q));
      if (sold) FXL.push({ kind: "money", pos: [MX, 2.45, -0.3], size: 1.0 * k, t: ((f - 616) % 60) / 60 });
      cam = E.camAt(f, [{ f: 590, pos: [MX, 2.2, 6.6], look: [MX, 1.85, 0], fov: 47 }, { f: 635, pos: [MX, 1.95, 5.9], look: [MX, 1.8, 0], fov: 47 }]); dof = { focus: [MX, 1.4, 0], amount: 2, range: 5 };
      break;
    }
    case "learn": {
      light = "night"; flash = flashIn(636, 4) * 0.3; R.bush.visible = true; const w = f >= 661, u = X.back(X.span(f, 637, 647)), y = L(-1.0, 0.18, u);
      A.push({ id: "h1", pos: [NX - 0.52, y, 1.35], blob: false, st: still(21, { face: w ? "wow" : "sly", arms: "hang", look: w ? 0 : 0.8 }) }, { id: "h2", pos: [NX + 0.54, y, 1.35], blob: false, st: still(22, { face: w ? "grin" : "sly", arms: "hang", look: w ? 0 : -0.8 }) });
      if (w) FXL.push({ kind: "exclaim", pos: [NX - 0.98, 2.15, 1.4], size: 0.36 * pop(661) }, { kind: "exclaim", pos: [NX + 1.0, 2.15, 1.4], size: 0.36 * pop(664) });
      cam = E.camAt(f, [{ f: 636, pos: [NX, 1.75, 5.9], look: [NX, 1.95, 0], fov: 46 }, { f: 685, pos: [NX, 1.7, 5.4], look: [NX, 1.9, 0], fov: 46 }]); overlay = news(pop(640)); dof = { focus: [NX, 1.4, 1.4], amount: 3, range: 4 };
      break;
    }
    case "heist": {
      light = "night"; flash = flashIn(686, 4) * 0.5; R.truck.visible = true; const sp = 0.075, len = 6.2, ph0 = (f - 686) * sp, ids = ["h1", "h2", "h3", "h4"];
      const ground = (x) => (x < -0.2 ? 0 : Math.min(0.8, ((x + 0.2) / 1.6) * 0.74)); // rampa
      for (let i = 0; i < 4; i++) { const x = -2.6 + ((ph0 + i * (len / 4) + 0.35) % len), gy = ground(x), R0 = R.roll[i]; R0.visible = true; R0.position.set(NX + x, gy + 0.36, -0.6); R0.userData.in.rotation.z = -x / 0.36; const ax = x - 0.62, ay = ground(ax);
        A.push({ id: ids[i], pos: [NX + ax, ay, -0.55], st: { face: ["grin", "determined", "laugh", "sly"][i], legs: "run", phase: (f / 13 + i * 0.27) % 1, arms: [ik(-0.22, 0.42, -1), ik(0.62 - 0.36 - 0.145 + 0.04, 0.34 - (gy - ay))], look: 0.8, blink: E.blink(f, i), tilt: 5 } }); }
      cam = E.camAt(f, [{ f: 686, pos: [NX + 0.5, 2.6, 8.8], look: [NX + 0.55, 2.0, -0.8], fov: 50 }, { f: 762, pos: [NX + 0.6, 2.4, 8.4], look: [NX + 0.6, 1.95, -0.8], fov: 50 }]); overlay = counter(570 * X.span(f, 690, 716), "TEKER ÇALINDI", pop(688)); dof = { focus: [NX, 1.2, -0.6], amount: 1, range: 8 };
      break;
    }
    case "gold": {
      light = "interior"; flash = flashIn(763, 5) * 0.5; const w = SM(763, 789), x = L(VX - 3.35, VX - 2.35, w), no = f >= 816;
      const see = f >= 789, h = SM(792, 802);
      A.push({ id: "h1", pos: [x, 0, 0.1], st: { ...still(21), face: no ? "smug" : f >= 803 ? "think" : see ? "wow" : "sly", legs: w < 1 ? "walk" : "stand", phase: (f / 18) % 1, arms: no ? [[10, 4], [60, 70]] : see ? (f >= 803 ? "chin" : "up") : "hang", look: 0.8, headTilt: no ? 7 * Math.sin((f - 816) / 1.9) : 0 } });
      FXL.push({ kind: "sparkle", pos: [VX - 1.6, 1.35, -0.7], size: 1.0, t: ((f - 763) % 30) / 30 }); if (no) FXL.push({ kind: "cross", pos: [VX - 1.38, 1.15, -0.4], size: 0.8 * pop(816, 6) });
      cam = E.camAt(f, [{ f: 763, pos: [VX - 2.35, 1.85, 5.3], look: [VX - 2.25, 1.4, -0.6], fov: 47 }, { f: 831, pos: [VX - 1.95, 1.75, 4.8], look: [VX - 1.95, 1.4, -0.6], fov: 47 }]); if (no) shakeCam(cam, 816, 0.03, 7); dof = { focus: [VX - 2, 1.3, -0.3], amount: 2, range: 4 };
      break;
    }
    case "final": {
      light = "interior"; const r = X.smooth(X.span(f, 832, 846)), hugd = f >= 847, x = L(VX - 0.9, VX + 2.05, r); R.w3.visible = !hugd;
      A.push({ id: "h1", pos: [x, hugd ? 0.12 * Math.abs(Math.sin((f - 847) / 4)) : 0, 0.15], st: { ...still(21), face: hugd ? "laugh" : "wow", legs: hugd ? "stand" : "run", phase: (f / 9) % 1, arms: hugd ? hug : f >= 842 ? [[60, 20], [100, 10]] : [[70, 10], [100, 10]], wheel: hugd ? 128 : 0, look: hugd ? 0 : 0.9, tilt: hugd ? 5 * Math.sin((f - 847) / 5) : 6 } });
      if (!hugd) FXL.push({ kind: "dust", pos: [x - 0.7, 0.25, 0.1], size: 0.8, t: X.span(f, 832, 847) }); else FXL.push({ kind: "hearts", pos: [VX + 1.42, 2.1, 0.25], size: 0.62 * pop(848), t: ((f - 847) % 40) / 40 }, { kind: "hearts", pos: [VX + 2.72, 2.05, 0.25], size: 0.55 * pop(851), t: ((f - 840) % 40) / 40 });
      cam = E.camAt(f, [{ f: 832, pos: [VX + 0.1, 1.8, 5.6], look: [VX + 0.1, 1.38, -0.4], fov: 47 }, { f: 847, pos: [VX + 2.15, 1.75, 5.0], look: [VX + 2.15, 1.35, -0.4], fov: 47 }, { f: 889, pos: [VX + 2.1, 1.7, 4.3], look: [VX + 2.1, 1.22, -0.3], fov: 47 }]); dof = { focus: [VX + 2, 1.3, 0], amount: 2, range: 5 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, fade: 1, caption: sh.name === "cover" ? false : undefined };
}
