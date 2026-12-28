// Kahkaha Salgını (Tanganika, 1962) — cizgi-short hikâyesi (~29 sn)
export const meta = { fps: 30, frames: 880 };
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
  g.fillStyle = "#1c1420"; g.beginPath(); g.roundRect(-400 * k, -125 * k, 800 * k, 250 * k, 34 * k); g.fill();
  g.lineWidth = 9 * k; g.strokeStyle = "#ffd23a"; g.stroke();
  g.textAlign = "center"; g.textBaseline = "middle"; g.font = F(k, 150); g.fillStyle = "#ffffff"; g.fillText(fmt(n), 0, -20 * k);
  g.font = F(k, 54); g.fillStyle = "#ffd23a"; g.fillText(label, 0, 82 * k); g.restore();
};
const both = (...fs) => (g, w, h) => fs.forEach((fn) => fn && fn(g, w, h));
const ik = (dx, dy, s = 1) => { const U = 0.2464, L = 0.22, D = Math.min(U + L - 0.002, Math.max(0.06, Math.hypot(dx, dy))), a = Math.atan2(dx, dy); const A = Math.acos((U * U + D * D - L * L) / (2 * U * D)), B = Math.acos((L * L + D * D - U * U) / (2 * L * D)); const d = 180 / Math.PI, a1 = a - s * A, a2 = a + s * B; return [a1 * d, (a2 - a1) * d]; };
const tex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };const SHOTS = [[0, "cover"], [2, "hook"], [108, "book"], [177, "year"], [257, "three"], [343, "stop"], [377, "spread"], [458, "teachers"], [506, "gate"],
  [542, "home"], [600, "follow"], [658, "crowd"], [689, "months"], [725, "why"], [749, "couch"], [802, "final"]];
const END = 880;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const SX = 150, DX = 300, VX = 450, OX = 600, GX = 750, KX = 900; // okul önü, göl kıyısı, köy, muayenehane, bahçe kapısı, koridor
let R = {}, THREE;
const SEATS = [[-0.95, 1.0], [0, 1.0], [0.95, 1.0], [-1.45, -0.7], [-0.48, -0.7], [0.48, -0.7], [1.45, -0.7], [-1.95, -2.4], [-0.98, -2.4], [0, -2.4], [0.98, -2.4], [1.95, -2.4]];
const sgn = (txt, w, h, bg, fg, size, border) => tex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); if (border) { g.lineWidth = 16; g.strokeStyle = border; g.strokeRect(12, 12, w - 24, h - 24); } g.fillStyle = fg; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, h / 2 + size * 0.04); });
const belly = [ik(-0.03, 0.34, -1), ik(-0.03, 0.34, -1)];

export function build(E) {
  const { S, T } = E; THREE = E.THREE;
  E.ground(T.grass("#8fc25a"), 2600, 0.2).position.y = -0.06;
  for (const X of [SX, DX, VX, GX]) { E.cloud(X - 16, 40, -130, 2.0, 3); E.cloud(X + 22, 50, -135, 1.8, 5); E.cloud(X + 2, 62, -140, 1.6, 8); for (let i = 0; i < 9; i++) { const m = E.sphere(17, E.mat(["#7fae5f", "#8ab868"][i % 2]), [X - 60 + i * 15, -6, -92 - (i % 2) * 6], { seg: 20 }); m.scale.y = 0.6; m.castShadow = false; } }
  const acacia = (x, z, s = 1, par) => { const g = E.group(par, [x, 0, z]); E.cyl(0.13 * s, 0.22 * s, 2.7 * s, E.mat("#7a5236"), [0, 0, 0], { parent: g, seg: 10 }); for (const [a, b, c, r] of [[0, 3.0, 0, 1.7], [-1.1, 2.7, 0.2, 1.1], [1.2, 2.75, -0.1, 1.15]]) E.sphere(r * s, E.mat(["#5f9a44", "#6aa84c"][r > 1.5 ? 0 : 1]), [a * s, b * s, c * s], { parent: g, scale: [1, 0.34, 1] }); return g; };
  const wood = E.mat("#8a5a36", { map: T.wood("#8a5a36") }), wall = E.mat("#fbeccb", { map: T.plaster("#fbeccb") }), wt = E.mat("#ffffff"), blue = E.mat("#2f7fa8"), roof = E.mat("#c8523a", { map: T.roof("#c8523a") });
  const dirt = (x, z, w, d) => E.box(w, 0.05, d, E.mat("#ffffff", { map: (() => { const t = T.dirt("#d9a878").clone(); t.needsUpdate = true; t.repeat.set(w / 4, d / 4); return t; })() }), [x, -0.03, z]);
  // ===== SINIF (0): kamera tahtanın olduğu yerden öğrencilere bakar =====
  S.room({ x: 0, z: -0.6, w: 7.4, d: 9, h: 5.6, wall: T.plaster("#bfe0d8"), floor: T.planks("#c08a56"), window: false, door: false });
  E.box(7.4, 1.25, 0.05, E.mat("#3f8f8a"), [0, 0, -5.06]); E.box(7.4, 0.08, 0.09, wt, [0, 1.25, -5.04]);
  for (const s of [-1, 1]) S.window(s * 2.45, 1.75, -5.05, { w: 1.5, h: 1.7 });
  E.label(sgn("YATILI OKUL", 1024, 230, "#7a2230", "#ffe9a8", 150, "#e8c45a"), 2.9, 0.65, [0, 4.05, -5.0]);
  { const m = tex(512, 400, (g, w, h) => { g.fillStyle = "#9fd4ee"; g.fillRect(0, 0, w, h); g.fillStyle = "#e8c878"; g.beginPath(); g.moveTo(90, 60); g.bezierCurveTo(200, 10, 380, 40, 430, 120); g.bezierCurveTo(480, 220, 390, 370, 270, 370); g.bezierCurveTo(120, 370, 40, 200, 90, 60); g.fill(); g.lineWidth = 8; g.strokeStyle = "#1d1622"; g.stroke(); g.fillStyle = "#3f8fd0"; g.beginPath(); g.ellipse(230, 130, 62, 44, 0.2, 0, 7); g.fill(); g.stroke(); }); E.box(1.75, 1.4, 0.05, wood, [0, 2.1, -5.05]); E.label(m, 1.6, 1.25, [0, 2.8, -5.0]); }
  R.desks = E.group(null, [0, 0, 0]); for (const [x, z] of SEATS) { E.box(0.84, 0.06, 0.42, wood, [x, 0.72, z + 0.42], { parent: R.desks }); E.box(0.78, 0.42, 0.04, E.mat("#a8743f"), [x, 0.3, z + 0.56], { parent: R.desks }); for (const s of [-1, 1]) E.box(0.05, 0.72, 0.36, E.mat("#6b4428"), [x + s * 0.38, 0, z + 0.42], { parent: R.desks }); E.box(0.6, 0.06, 0.4, E.mat("#6b4428"), [x, 0.5, z - 0.05], { parent: R.desks }); E.box(0.3, 0.03, 0.22, E.mat(["#d8483a", "#3f7fc0", "#f2b52c"][Math.abs(Math.round(x * 3 + z)) % 3]), [x + 0.12, 0.78, z + 0.4], { parent: R.desks }); }
  R.tdesk = E.group(null, [0, 0, 2.9]); E.box(1.9, 0.09, 0.8, wood, [0, 0.86, 0], { parent: R.tdesk }); E.box(1.8, 0.86, 0.06, E.mat("#a8743f", { map: T.planks("#a8743f", 5) }), [0, 0, 0.34], { parent: R.tdesk }); for (let i = 0; i < 3; i++) E.box(0.4, 0.06, 0.28, E.mat(["#3f7fc0", "#f2b52c", "#5fa86a"][i]), [-0.68, 0.95 + i * 0.06, 0], { parent: R.tdesk });
  // ===== OKUL ÖNÜ (SX) =====
  dirt(SX, 3, 26, 14); acacia(SX - 5.2, -5, 1.5); acacia(SX + 5.6, -6.5, 1.7);
  R.sch = E.group(null, [SX, 0, 0]); { const g = R.sch, b = (w, h, x, y) => E.box(w, h, 0.3, wall, [x, y, 0], { parent: g });
    b(6.4, 2.85, 0, 0); b(6.4, 1.1, 0, 4.15); b(0.5, 1.3, 0, 2.85); b(1.65, 1.3, -2.375, 2.85); b(1.65, 1.3, 2.375, 2.85); E.box(6.4, 5.25, 0.2, E.mat("#5a6f86"), [0, 0, -1.6], { parent: g }); for (const s of [-1, 1]) E.box(0.3, 5.25, 1.5, wall, [s * 3.05, 0, -0.8], { parent: g }); E.box(6.2, 0.1, 1.4, wood, [0, 2.4, -0.85], { parent: g });
    for (const s of [-1, 1]) { E.box(1.5, 0.12, 0.5, blue, [s * 0.9, 2.78, 0.1], { parent: g }); E.box(1.5, 0.1, 0.4, blue, [s * 0.9, 4.13, 0.04], { parent: g }); for (const q of [-1, 1]) E.box(0.1, 1.3, 0.4, blue, [s * 0.9 + q * 0.67, 2.85, 0.04], { parent: g }); }
    const r = E.box(7.2, 0.14, 1.9, roof, [0, 5.35, 0.1], { parent: g }); r.rotation.x = 0.5; const r2 = E.box(7.2, 0.14, 1.9, roof, [0, 5.35, -1.55], { parent: g }); r2.rotation.x = -0.5;
    E.box(1.5, 2.35, 0.06, wt, [0, 0, 0.16], { parent: g }); E.box(1.3, 2.25, 0.06, blue, [0, 0, 0.2], { parent: g });
    R.flip = E.group(g, [0, 1.42, 0.34]); E.box(1.14, 0.52, 0.04, wood, [0, 0, 0], { parent: R.flip, center: true }); E.label(sgn("AÇIK", 512, 230, "#eafbe8", "#2f8a4a", 170, "#2f8a4a"), 1.08, 0.47, [0, 0, 0.03], { parent: R.flip }); E.label(sgn("KAPALI", 512, 230, "#fff3e6", "#c0261e", 130, "#c0261e"), 1.08, 0.47, [0, 0, -0.03], { parent: R.flip, rot: [Math.PI, 0, 0] }); }
  // ===== GÖL KIYISI (DX) =====
  { const w = T.water("#4aa3d8").clone(); w.needsUpdate = true; w.repeat.set(16, 6); const p = E.plane(150, 52, E.mat("#ffffff", { map: w }), [DX, 0.02, -48], { rot: [-Math.PI / 2, 0, 0] }); p.castShadow = false; }
  dirt(DX, 0, 16, 7); acacia(DX - 5.0, -8, 1.5); acacia(DX + 7.0, -10, 1.7); acacia(DX - 9, -13, 1.6);
  { const g = E.group(null, [DX + 0.6, 0, -14]); E.box(5.6, 2.6, 3, wall, [0, 0, 0], { parent: g }); const r = E.box(6.4, 0.16, 2.3, roof, [0, 3.0, 0.9], { parent: g }); r.rotation.x = 0.5; const q = E.box(6.4, 0.16, 2.3, roof, [0, 3.0, -0.9], { parent: g }); q.rotation.x = -0.5; E.box(0.95, 1.9, 0.06, blue, [0, 0, 1.52], { parent: g }); for (const s of [-1.8, 1.8]) E.box(1.1, 0.95, 0.06, blue, [s, 1.0, 1.52], { parent: g }); E.label(sgn("OKUL", 512, 150, "#7a2230", "#ffe9a8", 120), 1.7, 0.5, [0, 2.25, 1.56], { parent: g }); }
  R.dig = ["1", "9", "6", "2"].map((c, i) => { const g = E.group(null, [DX - 1.44 + i * 0.96, 0, 0]), col = ["#e8503a", "#f2b52c", "#2f9a8a", "#3f7fc0"][i]; E.box(0.86, 1.35, 0.42, E.mat(col), [0, 0, 0], { parent: g }); E.label(sgn(c, 256, 400, col, "#ffffff", 330), 0.84, 1.31, [0, 0.675, 0.216], { parent: g }); return g; });
  // ===== KÖY (VX) =====
  dirt(VX, 0, 60, 7); const hut = (x, z, c, rf, o = {}) => S.building(VX + x, z, { w: 4.6, d: 4, floors: 1, fh: 2.9, wall: c, roof: rf, shutter: "#2f7f8a", chimney: false, ...o });
  hut(-10.8, -7.5, "#f6c98a", "#9a6a3e"); hut(-5.2, -8.2, "#fbeccb", "#c8523a"); hut(0.6, -7.5, "#f3a77a", "#8a6a4a"); hut(6.2, -8.3, "#cfe6b8", "#c8523a"); hut(12.0, -7.5, "#fbe08a", "#9a6a3e"); acacia(VX - 7.9, -10, 1.5); acacia(VX + 3.5, -11, 1.8); acacia(VX + 9.2, -11, 1.5);
  R.post = E.group(null, [VX - 0.2, 0, -1.7]); E.cyl(0.06, 0.07, 2.75, wood, [0, 0, 0], { parent: R.post, seg: 8 }); E.box(1.5, 0.52, 0.07, wood, [0, 2.28, 0.05], { parent: R.post }); E.label(sgn("KÖY →", 512, 170, "#fff6dc", "#1d1622", 130, "#8a5a36"), 1.44, 0.47, [0, 2.54, 0.1], { parent: R.post });
  // takvim sehpası
  R.cal = E.group(null, [VX + 0.55, 0, -0.35]); for (const s of [-1, 1]) E.box(0.09, 2.7, 0.09, wood, [s * 0.62, 0, -0.08], { parent: R.cal, rot: [0, 0, s * 0.05] }); E.box(1.5, 1.72, 0.08, E.mat("#7a2230"), [0, 0.92, 0], { parent: R.cal });
  R.cc = document.createElement("canvas"); R.cc.width = 512; R.cc.height = 560; R.ct = new THREE.CanvasTexture(R.cc); R.ct.colorSpace = THREE.SRGBColorSpace; E.label(R.ct, 1.36, 1.49, [0, 1.76, 0.06], { parent: R.cal });
  R.pages = [0, 1, 2, 3, 4].map(() => { const m = E.plane(0.9, 0.98, E.mat("#fffaf0", { side: THREE.DoubleSide }), [0, 0, 0]); return m; });
  // ===== MUAYENEHANE (OX) =====
  S.room({ x: OX, w: 7, d: 6, h: 5.2, wall: T.wallpaper("#d9cdea", "#cbbce0", "stripe"), floor: T.planks("#a8703f"), window: false, door: false }); S.rug(OX, 0.4, 4.6, 2.8, "#5a4a8a"); S.window(OX - 1.7, 2.0, -2.95, { w: 1.4, h: 1.5 }); S.shelf(OX + 2.3, -2.65, { seed: 6 }); S.frame(OX + 0.35, 2.75, -2.94, { w: 1.1, h: 0.8 });
  R.couch = E.group(null, [OX - 0.62, 0, 0]); { const c = E.mat("#c4553f"), c2 = E.mat("#a8432f"); E.box(1.7, 0.42, 0.85, c, [0, 0.12, 0], { parent: R.couch }); E.box(1.7, 0.95, 0.25, c2, [0, 0.12, -0.42], { parent: R.couch }); for (const s of [-1, 1]) E.box(0.2, 0.68, 0.9, c2, [s * 0.9, 0.12, 0], { parent: R.couch }); }
  R.chair = S.chair(OX + 0.95, 0, { col: "#3f6f6a" });
  // ===== BAHÇE KAPISI (GX) =====
  dirt(GX, 2, 20, 16); { const st = E.mat("#e8c9a0", { map: T.stone("#e8c9a0") }); for (const s of [-1, 1]) { E.box(0.5, 3.1, 0.6, st, [GX + s * 1.4 + 0.1, 0, 0]); } E.box(8, 1.9, 0.35, st, [GX + 5.6, 0, 0]); E.box(8, 1.9, 0.35, st, [GX - 5.3, 0, -0.1]); E.box(3.6, 0.55, 0.4, wood, [GX + 0.1, 3.05, 0]); E.label(sgn("OKUL", 512, 100, "#7a2230", "#ffe9a8", 92), 2.6, 0.48, [GX + 0.1, 3.33, 0.22]); }
  { const g = E.group(null, [GX + 0.2, 0, -11]); E.box(8, 4.2, 3, wall, [0, 0, 0], { parent: g }); const r = E.box(8.8, 0.16, 2.6, roof, [0, 4.7, 0.9], { parent: g }); r.rotation.x = 0.5; E.box(1.1, 2.2, 0.06, blue, [0, 0, 1.52], { parent: g }); for (const x of [-2.6, 2.6]) E.box(1.3, 1.2, 0.06, blue, [x, 1.5, 1.52], { parent: g }); } acacia(GX - 4.4, -6, 1.4); acacia(GX + 5, -7, 1.5);
  R.gate = E.group(null, [GX, 0, 0.42]); { const ir = E.mat("#2f5f7a"); for (let i = 0; i < 8; i++) E.cyl(0.035, 0.035, 2.3, ir, [-1.12 + i * 0.32, 0.06, 0], { parent: R.gate, seg: 8 }); for (const y of [0.12, 1.2, 2.3]) E.box(2.36, 0.1, 0.09, ir, [0, y, 0], { parent: R.gate }); }
  // ===== KORİDOR (KX) =====
  S.room({ x: KX, w: 7, d: 6, h: 5.2, wall: T.plaster("#f3dfa4"), floor: T.tiles("#f3ead6", "#d98a5a", 8), floorRep: 0.3, window: false, door: false }); E.box(7, 1.2, 0.05, E.mat("#d9793f"), [KX, 0, -2.96]); E.label(sgn("ÖĞRETMENLER", 1024, 190, "#7a2230", "#ffe9a8", 130, "#e8c45a"), 2.7, 0.5, [KX, 3.45, -2.92]); S.door(KX, -2.95, { col: "#2f7fa8" });

  const uni = (skin, hair, seed) => ({ skin, shirt: "#ffffff", dress: "#2f6fb0", pants: skin, tie: "#c0392b", hair, hairCol: "#1f1614", seed });
  const sk = ["#8d5a3b", "#7a4a30", "#9c6844", "#6e432c"], hr = ["bun", "short", "bun", "short", "bun"];
  SEATS.forEach((_, i) => E.actor("s" + i, uni(sk[i % 4], hr[(i * 2) % 5], i + 3), { wide: i < 3 ? 1.4 : 1 }));
  E.actor("t1", { skin: "#8d5a3b", jacket: "#5a4a3a", shirt: "#ffffff", tie: "#2f8a7a", pants: "#3a3f52", glasses: true, moustache: "#1f1614", hair: "short", hairCol: "#1f1614", seed: 4 }, { wide: 1.4 });
  E.actor("t2", { skin: "#7a4a30", jacket: "#8a2a4a", shirt: "#fff3dc", dress: "#8a2a4a", pants: "#7a4a30", hair: "bun", hairCol: "#1f1614", glasses: true, seed: 7 }, { wide: 1.4 });
  E.actor("t3", { skin: "#e9c3a0", jacket: "#3f5a7a", shirt: "#ffffff", tie: "#d8a23a", pants: "#3f5a7a", hair: "part", hairCol: "#8a8a8a", moustache: "#8a8a8a", seed: 11 }, { wide: 1.4 });
  E.actor("v1", { skin: "#7a4a30", shirt: "#f2b52c", dress: "#d8603a", pants: "#7a4a30", hat: "turban", hatCol: "#2f9a8a", hatBand: "#f2b52c", seed: 21 }, { wide: 1.4 });
  E.actor("v2", { skin: "#8d5a3b", shirt: "#3f9a5a", pants: "#6a4a3a", hat: "fedora", hatCol: "#e0bb6a", build: "stout", seed: 22 }, { wide: 1.4 });
  E.actor("v3", { skin: "#6e432c", shirt: "#e8e2d2", pants: "#4a5a7a", hair: "short", hairCol: "#e9e6de", beard: "#e9e6de", moustache: "#e9e6de", seed: 23 }, { wide: 1.4 });
  E.actor("v4", { skin: "#9c6844", shirt: "#b84a8a", dress: "#5a4ab0", pants: "#9c6844", hat: "turban", hatCol: "#f2b52c", hatBand: "#d8323c", seed: 24 }, { wide: 1.4 });
  E.actor("v5", { skin: "#7a4a30", shirt: "#3f7fc0", pants: "#3a3f52", hair: "short", hairCol: "#1f1614", seed: 25 }, { wide: 1.4 });
  E.actor("ha", { ha: true, col: "#ffd23a" }, { wide: 1.4 });
  E.actor("dr", { skin: "#9c6844", jacket: "#fdfdfd", shirt: "#8fc7e8", tie: "#3f5a8a", pants: "#3a3f52", glasses: true, hair: "part", hairCol: "#1f1614", seed: 31 }, { wide: 1.8 });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const still = (seed, o = {}) => ({ blink: E.blink(f, seed), bob: 0, tilt: 0, headTilt: 2 * Math.sin(f / 17 + seed), ...o });
  // kahkaha: k = şiddet 0..1
  const lol = (seed, o = {}, k = 1) => ({ face: "laugh", arms: belly, bob: -13 * k * Math.abs(Math.sin(f / 2.3 + seed * 1.7)), tilt: 4 * k * Math.sin(f / 5 + seed), headTilt: 7 * k * Math.sin(f / 4.1 + seed * 2.1), look: 0, blink: 0, ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => (f < f0 ? 0.0011 : Math.max(0.001, X.back(X.span(f, f0 - 1, f0 + n))));
  const L = (a, b, t) => a + (b - a) * t, SM = (a, b) => X.smooth(X.span(f, a, b));
  const handL = (ax, x, y) => ik(ax - x - 0.145, 1.115 - y), handR = (ax, x, y) => ik(x - ax - 0.145, 1.115 - y);
  // uçuşan HA: period p kare, ofset o; (x,y,z) kaynak, dx yön
  const has = (x, y, z, dx, o, p = 26, s = 0.5, text) => { const t = ((f + o) % p) / p; FXL.push({ kind: "ha", pos: [x + dx * t, y + 0.75 * t, z + 0.3], size: 0.002 + s * Math.min(1, t * 6) * (t > 0.85 ? (1 - t) / 0.15 + 0.001 : 1), rot: 0.25 * Math.sin(o + t * 3), opt: { text: text || "HA", col: o % 2 ? "#ffffff" : "#ffe14a" } }); };
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, capY = 0.77;
  R.sch.scale.set(1, 1, 1); R.sch.rotation.z = 0; R.tdesk.visible = false; R.post.visible = false; R.cal.visible = false; R.couch.visible = R.chair.visible = false; for (const p of R.pages) p.visible = false;
  const seat = (i, st) => { const [x, z] = SEATS[i]; A.push({ id: "s" + i, pos: [x, 0.25, z], st: { legs: "sit", ...st } }); };

  switch (sh.name) {
    case "cover": {
      light = "interior"; seat(1, { face: "laugh", arms: belly, tears: 0.3, headTilt: -5, look: 0 }); A.push({ id: "t1", pos: [0.98, 0, -0.9], st: { face: "shock", arms: "hang", look: -0.6 } });
      seat(3, { face: "laugh", arms: belly, headTilt: 6 });
      cam = { pos: [0.1, 1.75, 4.55], look: [0.1, 1.72, 0.9], fov: 46 }; dof = { focus: [0, 1.4, 1.0], amount: 3, range: 4 };
      FXL.push({ kind: "ha", pos: [-0.5, 1.66, 1.2], size: 0.4, rot: 0.2 }, { kind: "ha", pos: [0.6, 1.2, 1.3], size: 0.36, rot: -0.2, opt: { col: "#ffffff" } }); overlay = coverTitle(["KAHKAHA", "SALGINI!"], 2);
      break;
    }
    case "hook": {
      const q = Math.sin(f / 2.4), fl = SM(82, 90), open = f < 82; R.sch.scale.set(1 + 0.012 * q, 1 - 0.022 * q, 1); R.sch.rotation.z = 0.012 * Math.sin(f / 4.7); R.flip.rotation.x = -Math.PI * fl;
      for (const [id, x, z] of [["s0", -1.13, -0.35], ["s1", -0.66, -0.5], ["s2", 0.66, -0.5], ["s4", 1.13, -0.35]]) A.push({ id, pos: [SX + x, 2.02, z], scale: 0.86, blob: false, st: lol(+id[1] + 1) });
      A.push({ id: "t1", pos: [SX + 1.02, 0, 0.55], st: still(4, { face: f < 40 ? "shock" : f < 82 ? "nervous" : "determined", look: f < 78 ? -0.2 : -0.8, sweat: f < 82, arms: [f > 66 ? handL(1.02, L(0.78, 0.56, SM(66, 78)), L(0.6, 1.42, SM(66, 78))) : [10, 4], [10, 4]] }) });
      has(SX - 0.9, 3.5, 0.3, -0.7, 0); has(SX + 0.9, 3.5, 0.3, 0.7, 13); has(SX - 0.7, 3.7, 0.3, 0.35, 7, 26, 0.42); has(SX + 0.7, 3.7, 0.3, -0.35, 21, 26, 0.42);
      cam = E.camAt(f, [{ f: 2, pos: [SX, 2.3, 7.0], look: [SX, 2.7, 0], fov: 48 }, { f: 62, pos: [SX, 2.2, 7.5], look: [SX, 2.6, 0], fov: 48 }, { f: 80, pos: [SX + 0.1, 1.9, 5.4], look: [SX + 0.12, 2.1, 0], fov: 48 }, { f: 107, pos: [SX + 0.1, 1.8, 4.9], look: [SX + 0.12, 1.95, 0], fov: 48 }]); shakeCam(cam, 88, 0.04, 8);
      if (f >= 25 && f < 80) overlay = counter(14, "OKUL", pop(25)); capY = 0.82; dof = { focus: 6, amount: 1, range: 8 };
      break;
    }
    case "book": {
      light = "interior"; flash = flashIn(108, 4) * 0.4; const o = SM(136, 146); R.tdesk.visible = true;
      A.push({ id: "t1", pos: [0, 0.3, 2.35], blob: false, st: still(4, { face: f < 134 ? "think" : f < 146 ? "neutral" : "shock", look: 0, arms: [[34, -62 + 14 * o], [34, -62 + 14 * o]].map((a) => [a[0] + 8 * o, a[1]]), book: o }) });
      if (f >= 143) { const t = X.span(f, 143, 177); FXL.push({ kind: "moth", pos: [-0.05 + 0.55 * Math.sin(t * 5), 1.5 + 0.95 * t, 2.7], size: 0.28, t: (f - 143) / 60 }); }
      if (f >= 150) FXL.push({ kind: "question", pos: [-0.5, 2.3, 2.4], size: 0.46 * pop(150) });
      cam = E.camAt(f, [{ f: 108, pos: [0, 1.75, 6.6], look: [0, 1.72, 2.4], fov: 42 }, { f: 134, pos: [0, 1.75, 6.3], look: [0, 1.68, 2.4], fov: 42 }, { f: 176, pos: [0, 1.75, 5.8], look: [0, 1.66, 2.4], fov: 42 }]); dof = { focus: [0, 1.4, 2.4], amount: 5, range: 3 }; capY = 0.8;
      break;
    }
    case "year": {
      flash = flashIn(177, 6); const at = [181, 191, 200, 209]; cam = E.camAt(f, [{ f: 177, pos: [DX, 1.5, 9.4], look: [DX, 1.6, 0], fov: 47 }, { f: 216, pos: [DX, 1.6, 9.0], look: [DX, 1.6, 0], fov: 47 }, { f: 240, pos: [DX + 0.3, 4.4, 4.6], look: [DX + 0.5, 1.7, -14], fov: 47 }, { f: 256, pos: [DX + 0.45, 4.0, 1.5], look: [DX + 0.6, 1.7, -14], fov: 47 }], { ease: X.smooth });
      R.dig.forEach((g, i) => { const t = X.span(f, at[i] - 6, at[i]), b = f > at[i] ? Math.max(0, 1 - (f - at[i]) / 9) : 0; g.position.y = 6.5 * (1 - t * t) + 0.16 * b * Math.abs(Math.sin((f - at[i]) / 2.4)); g.visible = f >= at[i] - 6; g.rotation.z = 0.05 * Math.sin(i * 2.3); g.scale.y = f >= at[i] ? 1 - 0.18 * b * Math.cos((f - at[i]) / 1.6) : 1; if (f >= at[i] && f < at[i] + 12) FXL.push({ kind: "dust", pos: [DX - 1.44 + i * 0.96, 0.42, 0.5], size: 0.95, t: X.span(f, at[i], at[i] + 12) }); shakeCam(cam, at[i], 0.05, 6); });
      overlay = f >= 222 ? nameCard("TANGANİKA", "bugünkü Tanzanya · 1962") : null; capY = 0.745; dof = { focus: 8, amount: 1, range: 20 };
      break;
    }
    case "three": {
      light = "interior"; flash = flashIn(257, 6) * 0.7; const on = [312, 320, 328];
      for (let i = 0; i < 12; i++) { if (i < 3) { const s = [1, 0, 2].indexOf(i), g = f >= on[s], k = X.span(f, on[s], on[s] + 14); seat(i, g ? lol(i, { face: f < on[s] + 6 ? "grin" : "laugh", tears: 0 }, k) : still(i, { face: "neutral", look: f >= 312 && i !== 1 ? (i ? -0.8 : 0.8) : 0, arms: [[14, -52], [14, -52]] })); } else seat(i, still(i, { face: "neutral", look: f >= 330 ? (SEATS[i][0] > 0 ? -0.6 : 0.6) : 0, arms: [[14, -52], [14, -52]] })); }
      if (f >= 326) { has(0, 1.75, 1.1, -0.3, 6, 22, 0.42); }
      cam = E.camAt(f, [{ f: 257, pos: [0, 2.5, 8.0], look: [0, 2.35, -1], fov: 46 }, { f: 286, pos: [0, 2.2, 6.9], look: [0, 1.85, 0.6], fov: 46 }, { f: 342, pos: [0, 1.95, 5.9], look: [0, 1.6, 0.9], fov: 46 }]); if (f >= 288 && f < 324) overlay = counter(3, "ÖĞRENCİ", pop(288), 395); dof = { focus: [0, 1.2, 1], amount: 3, range: 4 };
      break;
    }
    case "stop": {
      light = "interior"; flash = flashIn(343, 4) * 0.4;
      for (let i = 0; i < 3; i++) seat(i, lol(i, { tears: ((f - 343) / 16) % 1 + 0.01, tilt: 6 * Math.sin(f / 4 + i) })); for (const i of [3, 4, 5, 6]) seat(i, still(i, { face: "wow", look: SEATS[i][0] > 0 ? -0.7 : 0.7, arms: [[14, -52], [14, -52]] }));
      has(-0.5, 1.75, 1.0, -0.25, 0, 18, 0.45); has(0.5, 1.75, 1.0, 0.25, 9, 18, 0.45);
      cam = E.camAt(f, [{ f: 343, pos: [0, 1.75, 5.7], look: [0, 1.5, 1], fov: 46 }, { f: 376, pos: [0, 1.65, 5.0], look: [0, 1.4, 1], fov: 46 }]); cam.roll = 0.03 * Math.sin(f / 5); dof = { focus: [0, 1.2, 1], amount: 3, range: 3 };
      break;
    }
    case "spread": {
      light = "interior"; flash = flashIn(377, 4) * 0.4; const n = Math.round(3 + 92 * SM(379, 416));
      for (let i = 0; i < 12; i++) { const on = i < 3 ? 0 : i < 7 ? 386 + (i - 3) * 3 : 400 + (i - 7) * 3, g = f >= on; seat(i, g ? lol(i, { face: f < on + 5 && i > 2 ? "wow" : "laugh" }) : still(i, { face: "nervous", arms: [[14, -52], [14, -52]] })); }
      if (f > 390) { has(-1.45, 1.75, -0.7, -0.2, 0, 20, 0.5); has(1.45, 1.75, -0.7, 0.2, 9, 20, 0.5); } if (f > 408) { has(-0.5, 1.8, -2.4, -0.2, 5, 20, 0.5); has(0.98, 1.8, -2.4, 0.2, 13, 20, 0.5); }
      cam = E.camAt(f, [{ f: 377, pos: [0, 2.6, 6.3], look: [0, 1.5, 0.2], fov: 48 }, { f: 420, pos: [0, 3.9, 7.0], look: [0, 1.75, -0.9], fov: 48 }, { f: 457, pos: [0.2, 3.9, 6.8], look: [0, 1.7, -0.9], fov: 48 }]); overlay = counter(n, "ÖĞRENCİ GÜLÜYOR", pop(378)); dof = { focus: 7, amount: 1, range: 9 };
      break;
    }
    case "teachers": {
      light = "interior"; flash = flashIn(458, 4) * 0.5; const b = (f >= 490 && f < 494) ? 1 : 0;
      [["t2", -0.86, 0], ["t1", 0, 0.45], ["t3", 0.86, 0]].forEach(([id, x, z], i) => A.push({ id, pos: [KX + x, 0, z], st: { face: "neutral", arms: i === 1 ? "cross" : "hang", blink: b, look: f >= 497 ? 0 : 0, headTilt: 0 } }));
      cam = E.camAt(f, [{ f: 458, pos: [KX, 1.75, 6.3], look: [KX, 1.75, 0], fov: 46 }, { f: 478, pos: [KX, 1.75, 6.0], look: [KX, 1.72, 0], fov: 46 }, { f: 487, pos: [KX, 1.75, 4.9], look: [KX, 1.62, 0], fov: 46 }, { f: 505, pos: [KX, 1.75, 4.8], look: [KX, 1.62, 0], fov: 46 }], { creep: 0.04 }); dof = { focus: [KX, 1.5, 0.3], amount: 3, range: 3 }; capY = 0.79;
      break;
    }
    case "gate": {
      flash = flashIn(506, 5) * 0.6; const p = SM(506, 526), gx = L(-2.5, 0.02, p); R.gate.position.x = GX + gx; const tx = gx + 1.4;
      A.push({ id: "t1", pos: [GX + tx, 0, 0.75], st: still(4, { face: "determined", look: 0.8, legs: f < 526 ? "walk" : "stand", phase: (gx / 0.7 + 10) % 1, tilt: f < 526 ? 5 : 0, arms: [handL(tx, gx + 1.12, 1.2), [12, 6]] }) });
      cam = E.camAt(f, [{ f: 506, pos: [GX + 0.25, 1.9, 7.9], look: [GX + 0.25, 1.9, 0], fov: 46 }, { f: 541, pos: [GX + 0.25, 1.8, 7.3], look: [GX + 0.25, 1.8, 0], fov: 46 }]); shakeCam(cam, 526, 0.06, 8); if (f >= 526) { overlay = stamp("KAPALI", 1 + 0.6 * (1 - X.easeOut(X.span(f, 526, 533))), "#c0261e", 0.4); } dof = { focus: 6.5, amount: 1, range: 10 };
      break;
    }
    case "home": case "follow": {
      const fol = sh.name === "follow"; flash = flashIn(sh.f0, 5) * 0.5; R.post.visible = !fol; const v = 0.033, d = (f - 542) * v, x0 = VX - 2.1, w = (x) => (x / 0.62 + 50) % 1;
      if (!fol) { [["s0", 1.9], ["s1", 0.85], ["s2", -0.2]].forEach(([id, o], i) => { const x = x0 + o + d; A.push({ id, pos: [x, 0, 0.35 - i * 0.12], st: { face: i === 1 ? "laugh" : "grin", legs: "walk", phase: w(x + i * 0.2), arms: [[16, 6], [12, 6]], prop: { kind: "suitcase", hand: "r", col: ["#8a5a36", "#b8483a", "#3f8a6a"][i] }, look: 0.7, headTilt: 5 * Math.sin(f / 4 + i), tilt: 2 } }); });
        has(x0 - 0.2 + d, 2.15, 0.4, -0.35, 4, 24, 0.42); has(x0 + 1.9 + d, 2.15, 0.4, 0.3, 16, 24, 0.42); cam = E.camAt(f, [{ f: 542, pos: [VX - 0.9, 1.9, 6.6], look: [VX - 0.9, 1.75, 0], fov: 47 }, { f: 599, pos: [VX + 0.45, 1.8, 6.2], look: [VX + 0.45, 1.6, 0], fov: 47 }]); }
      else { const hx = VX - 1.7 + (f - 600) * v; A.push({ id: "ha", pos: [hx, 0.05 * Math.abs(Math.sin(f / 3)), 0.6], st: { face: f < 622 ? "sly" : "laugh", legs: "walk", phase: w(hx), look: 0.7, arms: [[30 + 14 * Math.sin(f / 4), 10], [22, 4]], prop: { hand: "r", col: "#d8483a" }, tilt: 4 + 3 * Math.sin(f / 4), blink: E.blink(f, 3) } });
        const sx = hx + 1.55; A.push({ id: "s2", pos: [sx, 0, 0.0], st: { face: "laugh", legs: "walk", phase: w(sx), arms: [[16, 6], [12, 6]], prop: { kind: "suitcase", hand: "r", col: "#3f8a6a" }, look: 0.6, headTilt: 6 * Math.sin(f / 4), tilt: 2 } });
        has(hx, 1.75, 0.6, -0.5, 3, 20, 0.45); has(sx, 2.1, 0.1, -0.35, 12, 20, 0.4); cam = E.camAt(f, [{ f: 600, pos: [VX - 1.35, 1.6, 5.0], look: [VX - 1.35, 1.35, 0.4], fov: 46 }, { f: 657, pos: [VX + 0.75, 1.7, 5.8], look: [VX + 0.75, 1.5, 0.4], fov: 46 }]); }
      dof = { focus: 6, amount: 2, range: 6 }; capY = fol ? 0.83 : 0.8;
      break;
    }
    case "crowd": {
      flash = flashIn(658, 5) * 0.6; const P = [["v1", -0.95, 0.9], ["v2", 0.95, 0.9], ["v3", -1.55, -0.5], ["v4", 1.55, -0.5], ["s0", -0.62, -0.5], ["s1", 0.62, -0.5], ["v5", 0, -1.6], ["s4", -1.2, -1.8], ["s5", 1.2, -1.8]];
      P.forEach(([id, x, z], i) => A.push({ id, pos: [VX + x, 0, z], st: lol(i, { arms: i % 3 === 1 ? [[128 + 10 * Math.sin(f / 3 + i), 16], [128 + 10 * Math.cos(f / 3 + i), 16]] : belly }) }));
      A.push({ id: "ha", pos: [VX, 0.4 * Math.abs(Math.sin((f - 658) / 4.2)), 1.25], scale: 0.8, st: { face: "laugh", arms: "up", tilt: 6 * Math.sin(f / 4) } });
      has(VX - 1.2, 2.2, 0.5, -0.3, 0, 18, 0.5); has(VX + 1.2, 2.2, 0.5, 0.3, 9, 18, 0.5); cam = E.camAt(f, [{ f: 658, pos: [VX, 2.3, 6.8], look: [VX, 1.35, 0], fov: 48 }, { f: 688, pos: [VX, 3.0, 7.4], look: [VX, 1.35, 0], fov: 48 }]); overlay = counter(L(95, 1000, SM(658, 671)), "KİŞİ", pop(658, 5)); capY = 0.82; dof = { focus: 7, amount: 1, range: 9 };
      break;
    }
    case "months": {
      flash = flashIn(689, 5) * 0.5; R.cal.visible = true; const n = Math.min(18, 1 + Math.floor(17.99 * X.span(f, 690, 709))), g = R.cc.getContext("2d");
      g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 512, 560); g.fillStyle = "#c0261e"; g.fillRect(0, 0, 512, 120); g.textAlign = "center"; g.textBaseline = "middle"; g.font = "900 78px CizgiFont, Nunito, sans-serif"; g.fillStyle = "#ffffff"; g.fillText("KAHKAHA", 256, 64); g.font = "900 270px CizgiFont, Nunito, sans-serif"; g.fillStyle = "#1d1622"; g.fillText(String(n), 256, 270); g.font = "900 92px CizgiFont, Nunito, sans-serif"; g.fillStyle = "#c0261e"; g.fillText(n >= 18 ? "AY!" : ". AY", 256, 460); R.ct.needsUpdate = true;
      const hit = f < 710 ? Math.sin((f - 690) * 1.3) : 0; A.push({ id: "ha", pos: [VX - 0.72, 0, 0.35], st: { face: "laugh", look: 0.5, arms: [[60 + 20 * Math.sin(f / 3), 40], f < 710 ? [92 + 14 * hit, 10] : [130, 16]], tilt: 5 * Math.sin(f / 4), bob: -10 * Math.abs(Math.sin(f / 2.5)) } });
      R.pages.forEach((p, i) => { const s = f - 690 - i * 4; if (s < 0 || s > 22) return; p.visible = true; const t = s / 22; p.position.set(VX + 1.0 + 1.3 * t + 0.2 * i * t, 1.95 + 1.7 * t - 0.5 * t * t + 0.15 * i, 0.0 + 1.1 * t); p.rotation.set(-1.4 * t, 1.6 * t + i, 2.2 * t); });
      cam = E.camAt(f, [{ f: 689, pos: [VX - 0.04, 1.85, 6.4], look: [VX - 0.04, 1.6, 0], fov: 46 }, { f: 724, pos: [VX - 0.04, 1.75, 5.9], look: [VX - 0.04, 1.5, 0], fov: 46 }]); if (f >= 709) shakeCam(cam, 709, 0.04, 7); dof = { focus: [VX, 1.4, 0.2], amount: 3, range: 4 };
      break;
    }
    case "why": {
      light = "interior"; flash = flashIn(725, 5) * 0.6;
      A.push({ id: "ha", pos: [OX - 0.62, 0, 0.3], st: { face: "nervous", look: 0.7, arms: "hang", blink: E.blink(f, 2) } });
      A.push({ id: "dr", pos: [OX + 0.72, 0, 0.55], st: still(31, { face: "think", look: -0.8, tilt: -6, arms: [handL(0.72, 0.18 + 0.05 * Math.sin(f / 5), 1.22), [42, -118]], prop: { kind: "magnifier", hand: "l", s: 3.0, dy: -30 } }) });
      FXL.push({ kind: "question", pos: [OX, 2.75, 0.6], size: 0.95 * pop(725), rot: 0.12 * Math.sin(f / 5) }); cam = E.camAt(f, [{ f: 725, pos: [OX, 1.8, 6.0], look: [OX, 1.7, 0], fov: 46 }, { f: 748, pos: [OX, 1.75, 5.7], look: [OX, 1.66, 0], fov: 46 }]); dof = { focus: [OX, 1.4, 0.4], amount: 3, range: 3 };
      break;
    }
    case "couch": {
      light = "interior"; flash = flashIn(749, 4) * 0.4; R.couch.visible = R.chair.visible = true; const d = SM(777, 792), up = SM(768, 775);
      A.push({ id: "ha", pos: [OX - 0.62, 0.46, 0.2], blob: false, scale: 0.9, st: { legs: "sit", face: f < 768 ? "grin" : f < 777 ? "nervous" : "sad", look: 0.6, arms: "hang", deflate: d, sweat: f >= 768, blink: 0 } });
      A.push({ id: "dr", pos: [OX + 0.95, 0.2, 0.1], st: still(31, { legs: "sit", face: f < 768 ? "talk" : "neutral", talk: f < 768 ? E.talk(f) : 0, look: f < 768 ? -0.6 : 0, arms: [[14, -40], [L(20, 104, up), L(20, 40, up)]].reverse().map((a, i) => (i ? [14, -40] : a)), prop: { kind: "sign", hand: "l", s: 1.85, text: f < 770 ? "" : "STRES", size: 37, col: "#fffaf0", ink: "#c0261e", dy: -30, dx: -40 } }) });
      cam = E.camAt(f, [{ f: 749, pos: [OX + 0.1, 1.85, 6.0], look: [OX + 0.1, 1.55, 0], fov: 46 }, { f: 801, pos: [OX + 0.1, 1.75, 5.6], look: [OX + 0.1, 1.45, 0], fov: 46 }]); dof = { focus: [OX, 1.2, 0.2], amount: 3, range: 3 };
      break;
    }
    case "final": {
      light = "interior"; flash = flashIn(802, 5) * 0.6; R.tdesk.visible = true; const pk = SM(842, 852);
      A.push({ id: "t1", pos: [0, 0.3, 2.35], blob: false, st: { face: f < 822 ? "think" : "neutral", look: f < 822 ? 0 : f < 856 ? 0 : 0.95, blink: (f >= 832 && f < 836) || (f >= 866 && f < 870) ? 1 : 0, headTilt: 0, arms: [[42, -48], [42, -48]], book: 1 } });
      A.push({ id: "ha", pos: [0.61, L(-0.2, 0.68, pk), 2.42], scale: 0.55, blob: false, st: { face: "sly", look: -0.8, deflate: 0.35, arms: "hang", bob: f > 852 ? -8 * Math.abs(Math.sin(f / 3)) : 0, legs: "stand" } });
      cam = E.camAt(f, [{ f: 802, pos: [0.1, 1.85, 7.2], look: [0.1, 1.65, 2.2], fov: 42 }, { f: 838, pos: [0.12, 1.75, 6.3], look: [0.12, 1.55, 2.4], fov: 42 }, { f: 879, pos: [0.16, 1.75, 5.9], look: [0.16, 1.5, 2.4], fov: 42 }]); dof = { focus: [0, 1.4, 2.4], amount: 5, range: 3 }; capY = 0.735;
      break;
    }
  }
  E.capStyle = { y: capY };
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, fade: 1, caption: sh.name === "cover" ? false : undefined };
}
