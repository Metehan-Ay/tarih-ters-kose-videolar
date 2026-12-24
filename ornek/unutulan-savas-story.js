// Savaşta Olduğunu Unutan Kasaba (Huéscar, 1809–1981) — cizgi-short hikâyesi (~29 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [118, "forgot"], [178, "year"], [252, "captive"], [341, "angry"], [396, "declare"],
  [453, "guards"], [508, "nobody"], [545, "cannon"], [589, "archive"], [685, "still"], [737, "car"], [773, "treaty"], [809, "party"]];
const END = 902;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const DX = -150, RX = 150, AX = 300, TX0 = 450; // Danimarka kıyısı, kasaba dışı yol, arşiv, imza salonu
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

const doc = (p, yy = 370) => card(p, yy, 0, 0, (g) => { // bulunan savaş ilanı
  RR(g, -390, -215, 780, 430, 10, "#f2e2b8", 10);
  TX(g, "SAVAŞ İLANI", 0, -140, 92, "#c0261e"); g.fillStyle = "#1d1622"; g.fillRect(-330, -82, 660, 7);
  TX(g, "Düşman: DANİMARKA", 0, -30, 60, "#1d1622"); TX(g, "Tarih: 1809", 0, 48, 60, "#1d1622"); TX(g, "Barış: YOK!", 0, 142, 84, "#c0261e");
}, -0.03);
const versus = (p, q) => card(p, 400, 0, 0, (g) => { // minicik kasaba, kocaman ülke
  RR(g, -480, -250, 960, 500, 26, "#cfe6f2", 10);
  RR(g, -60, -215, 500, 380, 12, "#c8102e", 8); g.fillStyle = "#ffffff"; g.fillRect(80, -211, 70, 372); g.fillRect(-56, -60, 492, 70);
  TX(g, "DANİMARKA", 190, 208, 62, "#1d1622");
  RR(g, -385, 60, 70, 54, 5, "#fff6e4", 6); g.beginPath(); g.moveTo(-396, 62); g.lineTo(-350, 22); g.lineTo(-304, 62); g.closePath(); g.fillStyle = "#c4553f"; g.fill(); g.lineWidth = 6; g.strokeStyle = "#1d1622"; g.stroke();
  TX(g, "HUÉSCAR", -330, 208, 52, "#1d1622");
  if (q > 0) { g.strokeStyle = "#c0261e"; g.lineWidth = 20; const x1 = -280 + 195 * q; g.beginPath(); g.moveTo(-285, 40); g.lineTo(x1, 40 - 60 * q); g.stroke(); g.beginPath(); g.moveTo(x1 - 42, 40 - 60 * q - 22); g.lineTo(x1 + 6, 40 - 60 * q); g.lineTo(x1 - 26, 40 - 60 * q + 38); g.stroke(); }
}, 0.015);

const flagMesh = (E, parent, x, y, z, w = 1.2, pole = 0) => { // Danimarka bayrağı (düz kutular)
  const g = E.group(parent, [x, y, z]), h = w * 0.76, red = E.mat("#c8102e"), wh = E.mat("#ffffff");
  E.box(w, h, 0.04, red, [w / 2, 0, 0], { parent: g }); E.box(w, h * 0.15, 0.06, wh, [w / 2, h * 0.425, 0], { parent: g }); E.box(h * 0.15, h, 0.06, wh, [w * 0.36, 0, 0], { parent: g });
  if (pole) { E.cyl(0.045, 0.045, pole, E.mat("#d9cdb4"), [0, h - pole + 0.1, 0], { parent: g, seg: 8 }); E.sphere(0.08, E.mat("#e8c45a"), [0, h + 0.14, 0], { parent: g }); }
  return g;
};
const pigeon = (E, parent, x, y, z) => {
  const g = E.group(parent, [x, y, z]), c = E.mat("#aeb6c6"), d = E.mat("#7f8aa0");
  E.sphere(0.17, c, [0, 0.17, 0], { parent: g, scale: [1.35, 1, 0.95] }); E.sphere(0.12, d, [0.2, 0.36, 0], { parent: g }); E.cone(0.04, 0.1, E.mat("#e8a03a"), [0.34, 0.35, 0], { parent: g, rot: [0, 0, -Math.PI / 2] });
  E.sphere(0.035, E.mat("#ffffff"), [0.25, 0.4, 0.095], { parent: g }); E.sphere(0.018, E.mat("#1d1622"), [0.265, 0.4, 0.125], { parent: g });
  E.box(0.24, 0.04, 0.14, d, [-0.28, 0.17, 0], { parent: g }); for (const s of [-1, 1]) E.cyl(0.012, 0.012, 0.08, E.mat("#e8a03a"), [0.02, -0.03, s * 0.05], { parent: g, seg: 5 });
  return g;
};

export function build(E) {
  const { S, T } = E; THREE = E.THREE;
  const gr = E.ground(T.sand("#e6cf9f"), 1600, 0.2); if (gr && gr.position) gr.position.y -= 0.04;
  S.clouds({ n: 7, z: -130, y: 46 }); S.mountains({ z: -170, col: "#b79a86" }); S.hills({ z: -110, col: "#b8a860" });
  // ================= KASABA MEYDANI (x=0): beyaz Endülüs evleri =================
  E.box(26, 0.05, 22, E.mat("#ffffff", { map: (() => { const t = T.cobble("#dcc9a4").clone(); t.needsUpdate = true; t.repeat.set(7, 6); return t; })() }), [0, -0.03, -2]);
  const W = "#fbf4e6", RF = "#c8683c";
  S.building(-12.4, -11, { w: 6.4, d: 6, floors: 2, wall: W, roof: RF, shutter: "#2f6f9a" }); S.building(-6.6, -12.5, { w: 5, d: 6, floors: 3, wall: "#fdf0d4", roof: RF, shutter: "#3f7a5a" });
  S.building(6.8, -12.5, { w: 5.2, d: 6, floors: 2, wall: W, roof: "#b85a34", shutter: "#8a3a2a" }); S.building(12.8, -11, { w: 6.4, d: 6, floors: 3, wall: "#fbe6cc", roof: RF, shutter: "#2f6f9a" });
  const hall = E.group(null, [0, 0, -13]); // belediye: kemerli, düz çatı
  S.building(0, 0, { w: 7.2, d: 5, floors: 2, wall: "#f4d9a4", flatRoof: true, shutter: "#7a3a2a", parent: hall });
  for (const s of [-1, 1]) E.box(0.5, 1.6, 0.5, E.mat("#e3c48a"), [s * 3.2, 6.8, 2.2], { parent: hall });
  E.box(2.6, 1.9, 0.5, E.mat("#e3c48a"), [0, 6.8, 2.2], { parent: hall }); E.cyl(0.62, 0.62, 0.1, E.mat("#ffffff"), [0, 7.75, 2.5], { parent: hall, center: true, seg: 24, rot: [Math.PI / 2, 0, 0] }); E.box(0.09, 0.45, 0.05, E.mat("#1d1622"), [0, 7.75, 2.58], { parent: hall }); E.box(0.34, 0.09, 0.05, E.mat("#1d1622"), [0.15, 7.72, 2.58], { parent: hall });
  E.label(T.sign("BELEDİYE", { bg: "#7a3a2a", fg: "#fff6dc", border: "#e8c45a", size: 170 }), 3.0, 0.84, [0, 3.45, 2.62], { parent: hall });
  const ch = E.group(null, [-4.2, 0, -24]); // çan kulesi
  E.box(3.6, 15, 3.6, E.mat("#e9d6ae", { map: T.stone("#e9d6ae") }), [0, 0, 0], { parent: ch }); E.box(1.3, 2.2, 0.2, E.mat("#5a4a3a"), [0, 11.4, 1.8], { parent: ch }); E.cone(2.9, 3.4, E.mat(RF), [0, 15, 0], { parent: ch, seg: 4, rot: [0, Math.PI / 4, 0] });
  S.tree(-9.6, -6.5, { type: "cypress", s: 1 }); S.tree(9.8, -6.5, { type: "cypress", s: 1.1 }); S.tree(5.0, -9.0, { type: "round", s: 0.7, col: "#8fa04a" });
  // ilan panosu + sarmaşık
  R.board = E.group(null, [0, 0, 0]); const wood = E.mat("#7a4a2a", { map: T.wood("#7a4a2a") });
  for (const s of [-1, 1]) E.box(0.13, 2.9, 0.13, wood, [s * 1.02, 0, -0.1], { parent: R.board });
  E.box(2.3, 1.5, 0.1, wood, [0, 1.32, -0.06], { parent: R.board }); E.box(2.6, 0.12, 0.4, E.mat(RF), [0, 2.88, -0.02], { parent: R.board });
  E.label(T.sign("DANİMARKA İLE\nSAVAŞTAYIZ!", { bg: "#f2e2b8", fg: "#c0261e", w: 1024, h: 640, size: 128 }), 2.1, 1.31, [0, 2.07, 0.0], { parent: R.board });
  R.ivy = []; let sd = 23; const rnd = () => ((sd = (sd * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const gm = ["#4f8a3a", "#5f9e4a", "#3f7a34"].map((c) => E.mat(c));
  for (let i = 0; i < 46; i++) { const side = i % 2 ? 1 : -1, u = i / 46; const top = u > 0.62; const x = top ? side * (1.08 - (u - 0.62) * 2.1 - rnd() * 0.15) : side * (1.05 + (rnd() - 0.5) * 0.2), y = top ? 2.78 + (rnd() - 0.5) * 0.16 : 0.1 + u * 4.2 + rnd() * 0.12; const m = E.sphere(0.13 + rnd() * 0.07, gm[i % 3], [x, y, 0.06 + rnd() * 0.06], { parent: R.board, seg: 10 }); m.userData.u = u; R.ivy.push(m); }
  R.chair = S.chair(0.62, 1.15, { col: "#3f7fa0" });
  // başkanın sandığı (1809)
  R.podium = E.box(1.5, 0.42, 0.9, E.mat("#a8743f", { map: T.planks("#a8743f", 4) }), [0, 0, -1.6]);
  // 1981 arabası (z yönünde gelir)
  R.car = S.car(0, 0, { col: "#23283a", rot: -Math.PI / 2 });
  for (const s of [-1, 1]) E.sphere(0.17, E.mat("#fff3c4", { emissive: "#ffe9a0", glow: 0.6 }), [1.8, 0.92, s * 0.58], { parent: R.car }); E.box(0.08, 0.2, 0.7, E.mat("#c9ccd2"), [1.8, 0.72, 0], { parent: R.car }); E.box(0.12, 0.14, 1.7, E.mat("#c9ccd2"), [1.82, 0.42, 0], { parent: R.car });
  E.box(0.04, 0.46, 1.3, E.mat("#9fd0f0"), [0.81, 1.42, 0], { parent: R.car });
  { const fl = flagMesh(E, R.car, 1.5, 1.62, -0.72, 0.5, 0.75); fl.rotation.y = Math.PI / 2; }
  // kutlama: ip, flamalar, pankart
  R.party = E.group(null, [0, 0, 0]);
  for (const s of [-1, 1]) E.cyl(0.06, 0.06, 4.1, E.mat("#d9cdb4"), [s * 2.05, 0, -1.8], { parent: R.party, seg: 8 });
  E.box(3.5, 0.95, 0.06, E.mat("#1d1622"), [0, 2.98, -1.8], { parent: R.party }); E.label(T.sign("BARIŞ! 1981", { bg: "#ffffff", fg: "#2f8a4a", border: "#e8c45a", size: 175 }), 3.4, 0.86, [0, 3.455, -1.76], { parent: R.party });
  const pc = ["#c8102e", "#f2c23a", "#3f7fc0", "#5f9e4a"]; for (let i = 0; i < 13; i++) E.cone(0.12, 0.3, E.mat(pc[i % 4]), [-1.92 + i * 0.32, 3.98 - 0.12 * Math.sin((i / 12) * Math.PI), -1.78], { parent: R.party, seg: 3, rot: [Math.PI, 0, 0] });
  // ================= DANİMARKA (DX) =================
  E.box(60, 0.06, 40, E.mat("#8fae7a", { map: T.grass("#8fae7a") }), [DX, -0.02, -8]);
  const wm = T.water("#4f86b0").clone(); wm.needsUpdate = true; wm.repeat.set(12, 6); const wp = E.plane(120, 50, E.mat("#ffffff", { map: wm }), [DX, 0.06, -42], { rot: [-Math.PI / 2, 0, 0] }); wp.castShadow = false;
  const stn = E.mat("#a9a6a2", { map: T.stone("#a9a6a2") });
  E.box(1.0, 3.9, 1.2, stn, [DX - 1.75, 0, -1.4]); E.box(1.0, 3.9, 1.2, stn, [DX + 1.15, 0, -1.4]); E.box(3.9, 2.9, 1.3, stn, [DX - 0.3, 3.1, -1.4]);
  E.box(7, 3.4, 0.6, stn, [DX - 5.5, 0, -1.6]); E.box(7, 3.4, 0.6, stn, [DX + 5.0, 0, -1.6]); E.box(4, 3.2, 0.3, E.mat("#7d7a78", { map: T.stone("#7d7a78") }), [DX - 0.3, 0, -4.2]);
  flagMesh(E, null, DX - 0.85, 3.75, -0.68, 1.1);
  R.gate = E.group(null, [DX - 0.3, 0, -1.0]); const ir = E.mat("#3a3f4c");
  for (let i = 0; i < 6; i++) E.cyl(0.04, 0.04, 3.1, ir, [-0.92 + i * 0.37, 0.02, 0], { parent: R.gate, seg: 8 }); for (const y of [0.45, 2.75]) E.box(2.0, 0.1, 0.09, ir, [0, y, 0], { parent: R.gate });
  R.rope = E.cyl(0.03, 0.03, 1, E.mat("#e8cf98"), [DX + 1.0, 0, -0.72], { seg: 6 });
  // ================= KASABA DIŞI YOL (RX) =================
  E.box(3.0, 0.03, 70, E.mat("#d8bb84", { map: T.dirt("#d8bb84") }), [RX, -0.01, -30]);
  for (const [x, z, s] of [[-5, -14, 0.8], [6.5, -20, 0.9], [-7, -28, 1], [5, -36, 0.8]]) S.tree(RX + x, z, { type: "round", s, col: "#93a552" });
  for (const [x, z] of [[-3.4, -6], [3.6, -9], [-3, -18]]) S.bush(RX + x, z, 0.6, "#a8a458");
  R.post = E.group(null, [RX + 1.15, 0, -3.2]); E.cyl(0.07, 0.07, 2.6, E.mat("#8a6a46"), [0, 0, -0.06], { parent: R.post, seg: 8 }); E.label(T.sign("DANİMARKA", { bg: "#f2e2b8", fg: "#1d1622", size: 140, sub: "çok uzak", subSize: 80 }), 1.7, 0.64, [0, 2.35, 0.03], { parent: R.post });
  R.tumble = E.group(null, [RX, 0.35, -4]); for (let i = 0; i < 7; i++) { const c = E.cyl(0.33, 0.33, 0.035, E.mat("#a8824a"), [0, 0, 0], { parent: R.tumble, center: true, seg: 9, rot: [i * 0.9, i * 0.5, i * 1.3] }); c.scale.set(1, 1, 1); }
  R.cannon = E.group(null, [RX + 0.25, 0, 0]); const irn = E.mat("#3b3f4a");
  E.cyl(0.17, 0.25, 2.0, irn, [-0.35, 1.12, 0], { parent: R.cannon, center: true, seg: 18, rot: [0, 0, 1.4] }); E.sphere(0.25, irn, [0.65, 0.94, 0], { parent: R.cannon }); E.cyl(0.22, 0.22, 0.16, irn, [-1.3, 1.28, 0], { parent: R.cannon, center: true, seg: 18, rot: [0, 0, 1.4] });
  for (const s of [-1, 1]) { E.cyl(0.55, 0.55, 0.12, E.mat("#8a5a32"), [0.1, 0.55, s * 0.42], { parent: R.cannon, center: true, seg: 20, rot: [Math.PI / 2, 0, 0] }); E.cyl(0.12, 0.12, 0.18, irn, [0.1, 0.55, s * 0.44], { parent: R.cannon, center: true, seg: 12, rot: [Math.PI / 2, 0, 0] }); }
  E.box(1.7, 0.16, 0.4, E.mat("#8a5a32"), [0.75, 0.5, 0], { parent: R.cannon });
  R.pig = pigeon(E, R.cannon, -0.75, 1.42, 0); R.nest = pigeon(E, R.cannon, -0.15, 1.36, 0);
  // ================= ARŞİV (AX) =================
  S.room({ x: AX, w: 7, d: 6, h: 3.8, wall: T.wallpaper("#c9b48a", "#bba478", "stripe"), floor: T.tiles("#b98a62", "#a4754e", 8), floorRep: 0.4, window: false, door: false });
  S.shelf(AX - 1.75, -2.65, { seed: 6 }); S.shelf(AX + 0.05, -2.65, { seed: 9 }); S.shelf(AX + 1.85, -2.65, { seed: 13 });
  S.table(AX, -0.55, { w: 2.5, d: 1.0, col: "#7a5230" }); S.hangLamp(AX, 3.7, -0.5, { i: 5, col: "#3f7a5a" });
  const bx = E.mat("#b98d54", { map: T.planks("#b98d54", 3) }); const b0 = R.box = E.group(null, [AX + 0.42, 0.95, -0.35]);
  for (const [w, d, x, z] of [[0.9, 0.05, 0, 0.27], [0.9, 0.05, 0, -0.27], [0.05, 0.5, -0.43, 0], [0.05, 0.5, 0.43, 0]]) E.box(w, 0.46, d, bx, [x, 0, z], { parent: b0 });
  E.label(T.sign("1809", { bg: "#f2e2b8", fg: "#1d1622", size: 230 }), 0.56, 0.24, [0, 0.23, 0.305], { parent: b0 });
  for (let i = 0; i < 3; i++) E.box(0.5, 0.09, 0.36, E.mat(["#8a3a2a", "#3f5a7a", "#5a6a3a"][i]), [AX - 0.85, 0.95 + i * 0.09, -0.35], { rot: [0, i * 0.18, 0] });
  // ================= İMZA SALONU (TX0) =================
  S.room({ x: TX0, w: 8, d: 6, h: 4.0, wall: T.wallpaper("#8a2f3a", "#7c2832", "diamond"), floor: T.carpet("#c9a25a"), floorRep: 0.12, window: false, door: false });
  S.table(TX0, 0.1, { w: 2.6, d: 0.95, col: "#5a3420" }); flagMesh(E, null, TX0 + 0.42, 2.35, -2.5, 1.0, 3.0);
  { const g = E.group(null, [TX0 - 1.42, 2.35, -2.5]); E.box(1.0, 0.78, 0.05, E.mat("#2f8a4a"), [0.5, 0, 0], { parent: g }); E.box(1.0, 0.26, 0.07, E.mat("#ffffff"), [0.5, 0.26, 0], { parent: g }); E.cyl(0.045, 0.045, 3.2, E.mat("#d9cdb4"), [0, -2.26, 0], { parent: g, seg: 8 }); }
  R.tre = S.paper(TX0, 1.075, 0.28, T.sign("BARIŞ", { bg: "#fbf6e6", fg: "#1d1622", w: 700, h: 500, size: 150 }), { w: 0.8, h: 0.56 }); 

  const ppl = [
    ["koy", { skin: "#d9a878", shirt: "#e8e0cc", pants: "#5a4a3a", belt: "#b8262e", hat: "fedora", hatCol: "#c9a45a", hatBand: "#7a3a2a", moustache: "#3a2418", build: "stout", seed: 4 }],
    ["bas", { skin: "#e2b48a", jacket: "#5a2a3a", shirt: "#ffffff", buttons: true, pants: "#2b2633", hat: "tophat", hatCol: "#2b2633", hatBand: "#c9a24a", moustache: "#4a3424", beard: "#4a3424", build: "stout", seed: 5 }],
    ["ars", { skin: "#efc8a0", shirt: "#e8893a", pants: "#4a5a7a", hair: "long", hairCol: "#5a2f1c", glasses: true, seed: 6 }],
    ["bas81", { skin: "#e2b48a", jacket: "#8a6a4a", shirt: "#f4e6c8", tie: "#2f8a4a", pants: "#6a5038", hair: "part", hairCol: "#2b1d16", moustache: "#2b1d16", seed: 7 }],
    ["elci", { skin: "#fbe4cc", jacket: "#2b3a5a", shirt: "#ffffff", tie: "#c8102e", pants: "#2b3a5a", hair: "part", hairCol: "#e8d08a", glasses: true, seed: 8 }],
    ["dan", { skin: "#fbe4cc", jacket: "#b8262e", shirt: "#ffffff", buttons: true, belt: "#ffffff", pants: "#e8e4da", hat: "shako", hatCol: "#1d1a24", hatBand: "#ffffff", moustache: "#d9a848", seed: 9 }],
  ];
  for (const [id, s] of ppl) E.actor(id, s);
  for (let i = 0; i < 8; i++) E.actor("g" + i, { skin: ["#d9a878", "#e2b48a", "#c98f66", "#efc8a0"][i % 4], jacket: "#2f5a8a", shirt: "#ffffff", belt: "#c0261e", pants: "#e6dcc4", hat: "shako", hatCol: "#26344f", hatBand: "#c0261e", moustache: i % 3 === 0 ? "#3a2418" : undefined, beard: i === 5 ? "#8a8a8a" : undefined, build: i === 2 || i === 6 ? "stout" : undefined, seed: 20 + i });
  for (let i = 0; i < 3; i++) E.actor("e" + i, { skin: ["#d9a878", "#e2b48a", "#c98f66"][i], jacket: "#f2ead6", shirt: "#e8b83a", belt: "#e8b83a", pants: "#f2ead6", hat: "bowler", hatCol: "#3a3430", hatBand: "#c0261e", moustache: i === 1 ? "#2b1d16" : undefined, seed: 40 + i });
  for (let i = 0; i < 3; i++) E.actor("v" + i, { skin: "#fbe4cc", shirt: ["#7a5a3a", "#4a6a5a", "#6a4a6a"][i], pants: "#5a4636", belt: "#c9a24a", hat: "viking", beard: ["#d9883a", "#e8c878", "#b8602a"][i], moustache: ["#d9883a", "#e8c878", "#b8602a"][i], build: i === 1 ? "stout" : undefined, seed: 50 + i });
  const cols = ["#c95a6a", "#5a9ad0", "#e8c24a", "#6aa86a", "#a86ab0"];
  for (let i = 0; i < 5; i++) E.actor("h" + i, { skin: ["#d9a878", "#e2b48a", "#c98f66", "#efc8a0", "#d9a878"][i], shirt: i % 2 ? cols[i] : undefined, dress: i % 2 ? undefined : cols[i], pants: "#5a4a3a", hair: ["long", "short", "bun", "part", "bun"][i], hairCol: ["#2b1d16", "#3a2418", "#4a3424", "#1d1418", "#8a8a8a"][i], seed: 60 + i });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => (f < f0 ? 0.0011 : Math.max(0.001, X.back(X.span(f, f0 - 1, f0 + n))));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, fade = 1;
  R.board.visible = R.chair.visible = R.podium.visible = R.car.visible = R.party.visible = R.cannon.visible = R.tumble.visible = false;
  R.post.visible = true;
  const board = (x, z, ivy, sc = 1) => { R.board.visible = true; R.board.position.set(x, 0, z); R.board.scale.setScalar(sc); R.ivy.forEach((m) => { const p = X.smooth(X.span(ivy, m.userData.u * 0.85, m.userData.u * 0.85 + 0.15)); m.visible = p > 0.02; m.scale.setScalar(Math.max(0.02, p)); }); };
  const crowd = (list, face, arms, o = {}) => list.forEach(([i, x, z]) => A.push({ id: "h" + i, pos: [x, 0, z], st: st(60 + i, { face, arms, ...o }) }));

  switch (sh.name) {
    case "cover": {
      board(0.62, -1.3, 0.7, 0.9);
      A.push({ id: "g0", pos: [-0.28, 0, 1.1], st: { face: "shock", arms: "facepalm", look: 0 } });
      cam = { pos: [0.05, 1.6, 4.55], look: [0.05, 1.78, 0.9], fov: 46 }; dof = { focus: [-0.2, 1.5, 1.1], amount: 3 };
      A[0].st.arms = "chin"; FXL.push({ kind: "exclaim", pos: [0.7, 1.05, 1.0], size: 0.42 }, { kind: "sweat", pos: [-0.86, 1.75, 1.15], size: 0.18 });
      overlay = coverTitle(["SAVAŞI", "UNUTTULAR!"], 2);
      break;
    }
    case "hook": {
      // savaş ilanı panosu; yıllar aktıkça sarmaşık sarıyor, altında köylü uyuyor
      const p = X.span(f, 26, 100), yr = 1809 + 172 * X.smooth(p); board(-0.1, 0, p * 0.95); R.chair.visible = true;
      A.push({ id: "koy", pos: [0.62, 0, 1.52], st: st(4, { face: "sleep", arms: "cross", legs: "sit", headTilt: 6, look: 0 }) });
      FXL.push({ kind: "zzz", pos: [1.0, 2.15, 1.55], size: 0.45, t: ((f * 1.0) % 60) / 60 });
      cam = E.camAt(f, [{ f: 2, pos: [0.25, 1.75, 5.6], look: [0.17, 1.25, 0], fov: 46 }, { f: 117, pos: [0.25, 1.7, 6.2], look: [0.17, 1.22, 0], fov: 46 }]);
      dof = { focus: [0.1, 1.5, 0.6], amount: 5, range: 3 };
      overlay = f < 84 ? bigText(String(Math.round(yr)), pop(4), 330, "#ffffff", 200) : both(bigText("172 YIL", pop(84), 330, "#ffe14a", 210));
      if (f < 84 && f >= 53) overlay = both(bigText(String(Math.round(yr)), 1, 330, "#ffffff", 200));
      break;
    }
    case "forgot": {
      board(-0.95, -0.9, 0.95); R.chair.visible = true;
      const u = f >= 146;
      A.push({ id: "koy", pos: [0.62, 0, 1.52], st: st(4, { face: u ? "shock" : "think", arms: u ? "shrug" : "chin", legs: "sit", look: -0.8 }) });
      if (!u) FXL.push({ kind: "question", pos: [0.98, 1.9, 1.5], size: 0.42 * pop(121) }); else FXL.push({ kind: "sweat", pos: [0.97, 1.22, 1.6], size: 0.2 });
      cam = E.camAt(f, [{ f: 118, pos: [0.4, 1.4, 4.9], look: [0.4, 1.05, 0.9], fov: 46 }, { f: 177, pos: [0.45, 1.35, 4.5], look: [0.47, 1.0, 0.9], fov: 46 }]);
      dof = { focus: [0.5, 1.4, 1.2], amount: 3, range: 3 };
      break;
    }
    case "year": {
      flash = flashIn(178, 6); // geri sarma + kasabaya kuşbakışı açılış
      crowd([[0, -1.6, -1.6], [1, 1.5, -2.2], [2, 2.6, -4.2], [3, -2.6, -4.6]], "happy", "wave");
      A.push({ id: "g1", pos: [0.1, 0, -3.2], st: st(21, { face: "smug", arms: "hip" }) });
      cam = E.camAt(f, [{ f: 178, pos: [0.4, 9.5, 14.5], look: [0, 3.4, -8], fov: 50 }, { f: 251, pos: [0.2, 3.1, 7.4], look: [0, 2.7, -6], fov: 50 }]);
      const yy = f < 196 ? Math.round(1981 - 172 * X.easeOut(X.span(f, 178, 195))) : 1809;
      overlay = both(bigText(String(yy), pop(179), 330, "#ffe14a", 230), f >= 224 ? nameCard("HUÉSCAR", "İspanya · 1809") : null);
      dof = { focus: 9, amount: 1, range: 12 };
      break;
    }
    case "captive": {
      // üç İspanyol askeri içeride; Danimarkalı ipi bırakır, kapı iner ("esir" = 317)
      flash = flashIn(252, 4) * 0.6;
      const p = X.span(f, 306, 317), y = 2.35 * (1 - p * p); R.gate.position.y = y; const sh2 = f >= 317;
      { const b = 0.74 + 2.35 - y; R.rope.position.set(DX + 0.86, (b + 6.2) / 2, -0.05); R.rope.scale.set(1, 6.2 - b, 1); } R.rope.visible = true;
      [[0, -0.95, -1.75], [1, -0.28, -1.95], [2, 0.4, -1.75]].forEach(([i, x, z]) => A.push({ id: "e" + i, pos: [DX + x, 0, z], st: st(40 + i, { face: sh2 ? ["scared", "sad", "shock"][i] : "nervous", arms: sh2 ? ["hold", "hang", "up"][i] : "hang", look: sh2 ? 0 : 0.7 }) }));
      A.push({ id: "dan", pos: [DX + 1.22, 0, 0.15], st: st(9, { face: sh2 ? "smug" : "determined", arms: f >= 306 ? "hip" : [[12, 25], [-100, -110]], look: -0.7 }) });
      cam = E.camAt(f, [{ f: 252, pos: [DX + 0.15, 2.1, 7.0], look: [DX + 0.12, 2.25, -1], fov: 52 }, { f: 340, pos: [DX + 0.15, 1.8, 6.0], look: [DX + 0.12, 1.9, -1], fov: 52 }]);
      if (sh2) shakeCam(cam, 317, 0.06, 9);
      dof = { focus: [DX, 1.5, -0.8], amount: 2, range: 4 };
      if (f < 300) overlay = nameCard("DANİMARKA", "Aynı yıllar"); else if (sh2) { overlay = stamp("ESİR!", 1 + 0.25 * (1 - X.easeOut(X.span(f, 317, 323))), "#c0261e", 0.17); }
      break;
    }
    case "angry": case "declare": {
      flash = sh.name === "angry" ? flashIn(341, 4) * 0.6 : 0; R.podium.visible = true;
      const d = sh.name === "declare";
      A.push({ id: "bas", pos: [0, 0.42, -1.6], st: st(5, { face: "angry", arms: d ? "point" : "hold", talk: E.talk(f, d ? 396 : 346, d ? 450 : 394), look: 0, prop: d ? undefined : { kind: "scroll", hand: "r" }, tilt: 0.02 * Math.sin(f / 2.2) }) });
      if (!d) { crowd([[1, -1.25, -2.4], [3, 1.25, -2.4]], "angry", f >= 366 ? "up" : "hang"); }
      else crowd([[1, -1.25, -2.4], [3, 1.25, -2.4]], "angry", "cheer", { bob: 5 * Math.abs(Math.sin(f / 4)) });
      cam = d ? E.camAt(f, [{ f: 396, pos: [0, 1.75, 3.9], look: [0, 2.15, -1.6], fov: 50 }, { f: 452, pos: [0, 1.75, 3.6], look: [0, 2.15, -1.6], fov: 50 }])
        : E.camAt(f, [{ f: 341, pos: [0.3, 1.9, 3.3], look: [0.05, 2.0, -1.6], fov: 48 }, { f: 395, pos: [0.15, 1.9, 2.6], look: [0.03, 1.95, -1.6], fov: 48 }]);
      if (d) overlay = versus(pop(398), X.smooth(X.span(f, 418, 434)));
      dof = { focus: [0, 1.8, -1.6], amount: 4, range: 3 };
      break;
    }
    case "guards": {
      flash = flashIn(453, 4) * 0.5;
      const P = [[-1.05, -1.9], [-0.36, -1.9], [0.36, -1.9], [1.05, -1.9], [-0.95, -0.2], [-0.32, -0.2], [0.32, -0.2], [0.95, -0.2]];
      P.forEach(([x, z], i) => A.push({ id: "g" + i, pos: [x * (z < -1 ? 1.12 : 1), z < -1 ? 0.0 : 0, z], scale: z < -1 ? 1 : 0.86, st: st(20 + i, { face: ["determined", "smug", "nervous", "determined", "determined", "sleep", "scared", "grin"][i], arms: ["hip", "hang", "hang", "hip", "hip", "hang", "chin", "hang"][i], sweat: i === 6 }) }));
      cam = E.camAt(f, [{ f: 453, pos: [0, 4.3, 5.2], look: [0, 1.35, -0.8], fov: 50 }, { f: 507, pos: [0, 4.2, 4.8], look: [0, 1.35, -0.8], fov: 50 }]);
      overlay = f >= 476 ? counter(8, "BEKÇİ", pop(476), 330) : bigText("ORDU:", pop(455), 330, "#ffffff", 170);
      dof = { focus: [0, 1.4, -0.8], amount: 2, range: 5 };
      break;
    }
    case "nobody": {
      flash = flashIn(508, 4) * 0.5; R.tumble.visible = true; // çalı rüzgârla yuvarlanır
      const u = X.span(f, 505, 547), x = -2.4 + 4.8 * u; R.tumble.position.set(RX + x, 0.36 + 0.14 * Math.abs(Math.sin(u * 9)), -3.4); R.tumble.rotation.z = -x / 0.35;
      A.push({ id: "g0", pos: [RX - 0.55, 0, 0.1], st: st(20, { face: "think", arms: "hip", look: 0.5 + 0.5 * Math.sin(f / 7) }) });
      cam = E.camAt(f, [{ f: 508, pos: [RX + 0.3, 2.1, 5.3], look: [RX + 0.1, 1.55, -3], fov: 48 }, { f: 544, pos: [RX + 0.3, 2.0, 4.9], look: [RX + 0.1, 1.55, -3], fov: 48 }]);
      dof = { focus: [RX, 1.4, -1], amount: 1, range: 9 };
      FXL.push({ kind: "question", pos: [RX + 0.12, 2.2, 0.1], size: 0.45 * pop(518) });
      break;
    }
    case "cannon": {
      R.cannon.visible = true; R.post.visible = false; R.pig.rotation.z = 0.12 * Math.max(0, Math.sin(f / 4)); R.nest.position.y = 1.36;
      A.push({ id: "g0", pos: [RX + 0.92, 0, -0.75], st: st(20, { face: "sleep", arms: "cross", headTilt: 7 }) });
      FXL.push({ kind: "zzz", pos: [RX + 1.2, 2.75, -0.7], size: 0.45, t: ((f - 545) % 60) / 60 });
      cam = E.camAt(f, [{ f: 545, pos: [RX + 0.05, 1.7, 5.6], look: [RX + 0.05, 1.45, -0.3], fov: 48 }, { f: 588, pos: [RX + 0.05, 1.6, 5.2], look: [RX + 0.05, 1.4, -0.3], fov: 48 }]);
      dof = { focus: [RX, 1.2, -0.2], amount: 3, range: 3 };
      overlay = counter(0, "ATILAN KURŞUN", pop(549), 330);
      break;
    }
    case "archive": {
      flash = flashIn(589, 6); light = "interior";
      const found = f >= 668, dig = f < 652, lift = X.smooth(X.span(f, 652, 668));
      A.push({ id: "ars", pos: [AX + 0.02, 0, -1.25], st: st(6, { face: found ? "wow" : "think", arms: lift > 0.12 ? [[14, 30], [62 + 70 * lift, 55 - 37 * lift]] : [[14, 30], [62 + 5 * Math.sin(f / 2.6), 55]], look: found ? 0.7 : 0.6, prop: lift > 0.12 ? { kind: "scroll", hand: "r" } : undefined }) });
      R.box.position.x = AX + 0.42;
      if (f >= 634 && f < 662) FXL.push({ kind: "dust", pos: [AX + 0.62, 1.62, -0.3], size: 0.5, t: ((f - 634) % 24) / 24 });
      if (found) FXL.push({ kind: "exclaim", pos: [AX - 0.32, 2.3, -1.2], size: 0.42 * pop(668) });
      cam = E.camAt(f, [{ f: 589, pos: [AX + 0.15, 1.9, 4.4], look: [AX + 0.05, 1.5, -1], fov: 48 }, { f: 684, pos: [AX + 0.12, 1.8, 3.4], look: [AX + 0.1, 1.45, -1], fov: 48 }]);
      overlay = f < 662 ? bigText("1981", pop(591), 330, "#ffe14a", 230) : null; dof = { focus: [AX, 1.5, -1], amount: 2, range: 3 };
      break;
    }
    case "still": {
      light = "interior"; R.box.position.x = AX + 1.3;
      A.push({ id: "ars", pos: [AX - 0.5, 0, -1.25], st: st(6, { face: f >= 706 ? "shock" : "wow", arms: f >= 706 ? "up" : "hang", talk: E.talk(f, 689, 733), look: 0.4 }) });
      A.push({ id: "bas81", pos: [AX + 0.5, 0, -1.25], st: st(7, { face: "scared", arms: f >= 706 ? "facepalm" : "hang", look: -0.4 }) });
      cam = E.camAt(f, [{ f: 685, pos: [AX + 0.05, 1.8, 3.4], look: [AX + 0.02, 1.3, -1.2], fov: 48 }, { f: 736, pos: [AX + 0.05, 1.8, 3.0], look: [AX + 0.02, 1.3, -1.2], fov: 48 }]);
      if (f >= 708) shakeCam(cam, 708, 0.05, 9); overlay = doc(pop(686), 390); dof = { focus: [AX, 1.5, -1.2], amount: 2, range: 3 };
      break;
    }
    case "car": {
      flash = flashIn(737, 4) * 0.6; R.car.visible = true; const p = X.easeOut(X.span(f, 733, 757)); R.car.position.set(-0.25, 0, -11.5 + 8.7 * p);
      const w = X.smooth(X.span(f, 757, 771)); // elçi arabanın yanından öne yürür
      if (f >= 757) A.push({ id: "elci", pos: [0.55 + 0.35 * w, 0, -3.4 + 2.6 * w], st: st(8, { face: "happy", arms: "hang", legs: w < 1 ? "walk" : "stand", phase: ((f - 757) / 14) % 1, look: -0.5 }) });
      A.push({ id: "bas81", pos: [-0.88, 0, -0.1], st: st(7, { face: "nervous", arms: "wave", look: 0.8 }) });
      cam = E.camAt(f, [{ f: 737, pos: [0.05, 1.95, 5.8], look: [0, 1.6, -3], fov: 48 }, { f: 772, pos: [0.03, 1.85, 5.4], look: [0, 1.6, -3], fov: 48 }]);
      overlay = nameCard("BÜYÜKELÇİ", "Danimarka · 1981"); dof = { focus: [0, 1.4, -1.5], amount: 1, range: 7 };
      break;
    }
    case "treaty": {
      light = "interior"; flash = flashIn(773, 4) * 0.5; const done = f >= 796, wr = done ? 0 : 5 * Math.sin(f / 1.7);
      A.push({ id: "bas81", pos: [TX0 - 0.8, 0, -0.65], st: st(7, { face: done ? "laugh" : "determined", arms: done ? "cheer" : [[14, 30], [48 + wr, 62 + wr]], look: done ? 0.4 : 0.6, prop: done ? undefined : { kind: "pen", hand: "r" } }) });
      A.push({ id: "elci", pos: [TX0 + 0.8, 0, -0.65], st: st(8, { face: done ? "laugh" : "smug", arms: done ? "cheer" : "hang", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 773, pos: [TX0, 2.0, 4.4], look: [TX0, 1.75, -0.6], fov: 48 }, { f: 808, pos: [TX0, 1.95, 4.0], look: [TX0, 1.75, -0.6], fov: 48 }]);
      if (done) { overlay = stamp("BARIŞ!", 1 + 0.25 * (1 - X.easeOut(X.span(f, 796, 802))), "#2f8a4a", 0.19); shakeCam(cam, 796, 0.04, 8); }
      dof = { focus: [TX0, 1.4, -0.3], amount: 2, range: 4 };
      break;
    }
    case "party": {
      flash = flashIn(809, 5) * 0.8; R.party.visible = true; light = ["day", "golden", 0.3];
      const vk = f >= 826, j = (k) => 0.13 * Math.abs(Math.sin(f / 4.2 + k));
      const V = [[0, -0.98, -0.15], [1, 0.02, 0.35], [2, 1.02, -0.15]];
      V.forEach(([i, x, z]) => { const e = X.back(X.span(f, 815 + i * 3, 826 + i * 3)); A.push({ id: "v" + i, pos: [x * (1 + 1.6 * (1 - Math.min(1, e))) + (i === 1 ? 2.2 * (1 - Math.min(1, e)) : 0), j(i), z], st: st(50 + i, { face: "laugh", arms: vk ? (Math.floor((f + i * 6) / 12) % 2 ? "cheer" : "up") : "cheer", legs: e < 0.98 ? "run" : "stand", phase: (f / 10) % 1 }) }); });
      A.push({ id: "bas81", pos: [-0.5, j(4), -1.15], st: st(7, { face: "laugh", arms: "cheer" }) }, { id: "elci", pos: [0.55, j(5), -1.15], st: st(8, { face: "laugh", arms: "cheer" }) });
      cam = E.camAt(f, [{ f: 809, pos: [0, 2.0, 5.9], look: [0, 1.5, -0.8], fov: 50 }, { f: 880, pos: [0, 1.95, 5.3], look: [0, 1.5, -0.8], fov: 50 }]);
      dof = { focus: [0, 1.6, -0.3], amount: 1, range: 6 };
      overlay = (g, w, h) => { const k = w / 1080, c = ["#c8102e", "#ffe14a", "#3f7fc0", "#5fbf6a", "#ffffff"]; for (let i = 0; i < 60; i++) { const s = Math.sin(i * 127.1) * 43758.5453, r = s - Math.floor(s), s2 = Math.sin(i * 311.7) * 9631.17, r2 = s2 - Math.floor(s2); const y = ((r2 * 1500 + (f - 809) * (9 + 6 * r)) % 1500) - 40; g.save(); g.translate((r * 1080 + 26 * Math.sin(f / 9 + i)) * k, y * k); g.rotate(f / 7 + i); g.fillStyle = c[i % 5]; g.fillRect(-11 * k, -6 * k, 22 * k, 12 * k); g.restore(); } };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, fade, caption: sh.name === "cover" ? false : undefined };
}
