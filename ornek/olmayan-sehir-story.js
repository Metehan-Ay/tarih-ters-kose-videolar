// Var Olmayan Şehir (Bielefeld, 1994–2019) — cizgi-short hikâyesi (~28 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [139, "year"], [213, "dorm"], [288, "joke"], [340, "people"], [397, "tourist"],
  [441, "pm"], [489, "pmjoke"], [546, "prize"], [628, "mail"], [693, "result"], [731, "exists"], [764, "punch"]];
const END = 830;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const DX = -150, PX = 150, OX = 300; // yurt odası, kürsü salonu, belediye posta odası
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
const cheque = (p, y = 400) => card(p, y, 0, 0, (g) => { // dev ödül çeki
  RR(g, -440, -165, 880, 330, 22, "#fdf6dc", 10); RR(g, -415, -140, 830, 70, 10, "#2f6fae", 0);
  TX(g, "ÖDÜL", 0, -103, 52, "#ffffff"); TX(g, "1.000.000 €", 0, 20, 142, "#1d1622"); TX(g, "ŞEHİR YOKSA SENİN!", 0, 118, 48, "#c0261e");
}, -0.03);
const post = (p, n) => card(p, 400, 0, 0, (g) => { // 1994 internet penceresi
  RR(g, -450, -230, 900, 460, 12, "#c9ccd2", 10); RR(g, -432, -212, 864, 66, 4, "#23408a", 0);
  TX(g, "İNTERNET · 1994", -410, -178, 40, "#ffffff", "left"); RR(g, 372, -202, 46, 46, 4, "#c9ccd2", 5); TX(g, "×", 395, -178, 44, "#1d1622");
  RR(g, -432, -132, 864, 344, 4, "#ffffff", 4);
  const L = ["BIELEFELD DİYE", "BİR ŞEHİR YOK!"]; let left = n;
  L.forEach((s, i) => { const part = s.slice(0, Math.max(0, left)); left -= s.length; TX(g, part, -395, -40 + i * 120, 96, i ? "#c0261e" : "#1d1622", "left"); });
}, 0.02);
const resultCard = (p, open) => card(p, 400, 0, 0, (g) => {
  RR(g, -400, -190, 800, 380, 18, "#fdf6dc", 10); RR(g, -400, -190, 800, 100, 18, "#2f6fae", 8); TX(g, "BİELEFELD VAR MI?".replace("BİELEFELD", "BIELEFELD"), 0, -138, 62, "#ffffff");
  if (!open) TX(g, "? ? ?", 0, 50, 170, "#1d1622");
}, -0.02);

export function build(E) {
  const { S, T } = E; THREE = E.THREE;
  const gr = E.ground(T.cobble("#c9bfae"), 1600, 0.25); if (gr && gr.position) gr.position.y -= 0.04;
  S.clouds({ n: 7, z: -130, y: 44 });
  S.hills({ z: -100, col: "#6f9f62" });
  // ================= ŞEHİR (x=0) =================
  const beam = E.mat("#5a3a26");
  R.city = [];
  const house = (x, z, w, fl, wall, roof) => { // yarı ahşap ev; tabandan ölçeklenir (kaybolma esprisi)
    const g = E.group(null, [x, 0, z]); const h = fl * 3.2, d = 5;
    S.building(0, 0, { w, d, floors: fl, wall, roof, shutter: null, parent: g, chimney: true });
    const zf = d / 2 + 0.05;
    for (let i = 0; i <= fl; i++) E.box(w, 0.2, 0.08, beam, [0, Math.max(0, i * 3.2 - 0.2), zf], { parent: g });
    for (const s of [-1, 0, 1]) E.box(0.2, h - 3.2, 0.08, beam, [s * (w / 2 - 0.1), 3.2, zf], { parent: g });
    R.city.push(g); return g;
  };
  house(-13.4, -11, 6.2, 3, "#f6ead0", "#b8502e"); house(-6.9, -12, 6.0, 4, "#f3dcc0", "#8a4a3a");
  house(6.9, -12, 6.0, 4, "#f6ead0", "#b8502e"); house(13.4, -11, 6.2, 3, "#e6ecd8", "#6a5248");
  // belediye binası (ortada, basamaklı alın)
  const hall = E.group(null, [0, 0, -13]); R.city.push(hall);
  S.building(0, 0, { w: 7.4, d: 5, floors: 3, wall: "#e9c79a", flatRoof: true, shutter: null, win: "#7fb4dc", parent: hall });
  for (let i = 0; i < 4; i++) E.box(6.4 - i * 1.6, 0.8, 0.7, E.mat("#d9a878"), [0, 10 + i * 0.8, 2.2], { parent: hall });
  E.cyl(0.8, 0.8, 0.12, E.mat("#ffffff"), [0, 10.95, 2.62], { parent: hall, center: true, seg: 24, rot: [Math.PI / 2, 0, 0] });
  E.box(0.1, 0.55, 0.05, E.mat("#1d1622"), [0, 10.95, 2.72], { parent: hall }); E.box(0.4, 0.1, 0.05, E.mat("#1d1622"), [0.18, 10.9, 2.72], { parent: hall });
  E.label(T.sign("BELEDİYE", { bg: "#2f6fae", fg: "#ffffff", border: "#ffd23a", size: 170 }), 3.4, 0.95, [0, 3.5, 2.62], { parent: hall });
  // kilise kulesi + tepede kale
  const ch = E.group(null, [4.6, 0, -24]); R.city.push(ch);
  E.box(3.4, 17, 3.4, E.mat("#cdbfa6", { map: T.stone("#cdbfa6") }), [0, 0, 0], { parent: ch }); E.cone(2.7, 9, E.mat("#4f8a78"), [0, 17, 0], { parent: ch, seg: 4, rot: [0, Math.PI / 4, 0] });
  const cs = E.group(null, [-9, 0, -46]); R.city.push(cs);
  const hl = E.sphere(17, E.mat("#6a9a5a"), [0, 0, 0], { parent: cs, scale: [1.1, 0.62, 0.7] }); hl.castShadow = false;
  E.cyl(2.2, 2.5, 10, E.mat("#cbbca4", { map: T.stone("#cbbca4") }), [0, 9.5, 0], { parent: cs, seg: 18 }); E.cyl(2.7, 2.7, 0.9, E.mat("#b3a48c"), [0, 19.5, 0], { parent: cs, seg: 18 });
  E.box(9, 3, 3, E.mat("#cbbca4", { map: T.stone("#cbbca4") }), [3, 9, 0], { parent: cs });
  for (const [x, z, s] of [[-9.8, -5.5, 0.9], [9.8, -5.5, 1.0], [-16, -4, 1.1], [16, -4, 1.1]]) S.tree(x, z, { s });
  // sarı şehir tabelası
  R.sign = E.group(null, [0, 0, 0]);
  for (const s of [-1, 1]) E.cyl(0.05, 0.05, 4.75, E.mat("#8d97a6"), [s * 0.85, -3, -0.05], { parent: R.sign, seg: 8 });
  E.box(2.3, 0.95, 0.06, E.mat("#1d1622"), [0, 1.42, -0.02], { parent: R.sign });
  E.label(T.sign("BIELEFELD", { bg: "#ffd21f", fg: "#1d1622", size: 180, sub: "Almanya", subSize: 80 }), 2.2, 0.83, [0, 1.9, 0.03], { parent: R.sign });
  // ödül panosu + örtüsü (belediye önünde)
  R.board = E.group(null, [0.66, 0, -0.6]); R.board.scale.setScalar(0.86);
  for (const s of [-1, 1]) E.box(0.09, 2.2, 0.09, beam, [s * 0.8, 0, -0.08], { parent: R.board });
  E.box(2.05, 1.15, 0.07, E.mat("#5a3a26"), [0, 1.05, -0.03], { parent: R.board });
  E.label(T.sign("ÖDÜL\n1.000.000 €", { bg: "#fdf6dc", fg: "#c0261e", w: 1024, h: 560, size: 170 }), 1.9, 1.02, [0, 1.63, 0.03], { parent: R.board });
  R.cloth = E.group(null, [1.05, 0, -0.6]);
  E.box(2.2, 1.3, 0.16, E.mat("#b8303a"), [0, 1.0, 0.0], { parent: R.cloth });
  for (let i = 0; i < 6; i++) E.box(0.07, 1.26, 0.05, E.mat("#96222c"), [-0.9 + i * 0.36, 1.02, 0.09], { parent: R.cloth });
  // ================= YURT ODASI (DX) =================
  S.room({ x: DX, w: 7, d: 6, h: 3.6, wall: T.wallpaper("#8fa6c4", "#7f97b8", "diamond"), floor: T.planks("#7a5a42"), floorRep: 0.4, window: true, door: false, night: true });
  S.shelf(DX - 2.4, -2.7, { seed: 6 });
  S.table(DX + 0.55, -0.6, { w: 2.0, d: 1.0, col: "#a8743f" });
  R.pc = E.group(null, [DX + 0.85, 0.95, -0.6], -0.95); // tüplü ekran, öğrenciye dönük
  E.box(0.78, 0.66, 0.6, E.mat("#d8d0bc"), [0, 0.1, 0], { parent: R.pc }); E.box(0.5, 0.1, 0.4, E.mat("#c4bca8"), [0, 0, 0], { parent: R.pc });
  E.box(0.6, 0.46, 0.03, E.mat("#9fe0ff", { emissive: "#6fc0f0", glow: 0.9 }), [0, 0.2, 0.31], { parent: R.pc });
  E.box(0.62, 0.05, 0.24, E.mat("#d8d0bc"), [DX + 0.1, 0.95, -0.28], {});
  S.hangLamp(DX - 0.6, 3.3, -0.8, { i: 5, col: "#c9742e" });
  E.label(T.sign("PARTİ\n1994", { bg: "#c9742e", fg: "#fff6dc", w: 512, h: 700, size: 130 }), 0.9, 1.22, [DX - 0.7, 2.1, -2.96]);
  // ================= KÜRSÜ (PX) =================
  S.room({ x: PX, w: 10, d: 7, h: 4.4, wall: T.wallpaper("#2f4a78", "#294370", "stripe"), floor: T.carpet("#7a2a34"), floorRep: 0.12, window: false, door: false });
  for (const s of [-1, 1]) { E.cyl(0.04, 0.04, 3.2, E.mat("#e8c45a"), [PX + s * 1.75, 0, -2.6], { seg: 8 }); E.box(0.75, 1.5, 0.06, E.mat(s < 0 ? "#e8b83a" : "#3f7fc0"), [PX + s * 1.4, 1.65, -2.6]); }
  R.pod = E.group(null, [PX, 0, 0.1]);
  E.box(1.25, 1.12, 0.6, E.mat("#8a5a36", { map: T.wood("#8a5a36") }), [0, 0, 0], { parent: R.pod }); E.box(1.4, 0.08, 0.75, E.mat("#6b4428"), [0, 1.12, 0], { parent: R.pod });
  E.label(T.sign("BAŞBAKAN", { bg: "#fdf6dc", fg: "#1d1622", size: 170 }), 1.05, 0.39, [0, 0.72, 0.32], { parent: R.pod });
  for (const s of [-1, 1]) { E.cyl(0.015, 0.015, 0.22, E.mat("#1d1622"), [s * 0.4, 1.2, 0.2], { parent: R.pod, seg: 6 }); E.sphere(0.06, E.mat("#1d1622"), [s * 0.4, 1.45, 0.2], { parent: R.pod }); }
  // ================= POSTA ODASI (OX) =================
  S.room({ x: OX, w: 8, d: 6, h: 3.8, wall: T.wallpaper("#e6d6ae", "#dac894", "dots"), floor: T.tiles("#b9a98a", "#9a8a6c", 8), floorRep: 0.4, window: true, door: true });
  S.hangLamp(OX + 1.2, 3.5, -0.8, { i: 4 }); S.hangLamp(OX - 1.2, 3.5, -0.8, { i: 4 });
  R.env = []; // zarflar: yığın aşağıdan yukarı dolar
  let sd = 17; const rnd = () => ((sd = (sd * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const pap = [E.mat("#fbf6e6"), E.mat("#f0e2bf"), E.mat("#dfeaf4")], red = E.mat("#c0261e");
  for (let i = 0; i < 96; i++) {
    const lv = Math.floor(i / 16), c = i % 16, sp = 1 - lv * 0.1;
    const x = OX + ((c % 8) - 3.5) * 0.44 * sp + (rnd() - 0.5) * 0.12, z = -0.55 + (c < 8 ? 0 : 0.42) + (rnd() - 0.5) * 0.1, y = 0.03 + lv * 0.17;
    const g = E.group(null, [x, y, z], (rnd() - 0.5) * 0.9);
    E.box(0.46, 0.15, 0.32, pap[i % 3], [0, 0, 0], { parent: g }); E.box(0.09, 0.03, 0.09, red, [0, 0.145, 0], { parent: g });
    g.userData = { y, i }; R.env.push(g);
  }
  S.table(OX, -1.5, { w: 2.4, d: 0.8 });
  // ================= KASA (belediye, x=0 meydan) =================
  R.safe = E.group(null, [0.85, 0, 0.1]);
  E.box(1.25, 1.35, 0.9, E.mat("#5a6a7c", { map: T.metal("#5a6a7c") }), [0, 0.08, 0], { parent: R.safe }); E.box(1.05, 1.12, 0.06, E.mat("#76889c"), [0, 0.2, 0.47], { parent: R.safe });
  E.cyl(0.17, 0.17, 0.08, E.mat("#e8c45a"), [0.0, 0.62, 0.53], { parent: R.safe, center: true, seg: 20, rot: [Math.PI / 2, 0, 0] });
  E.label(T.sign("1.000.000 €", { bg: "#fdf6dc", fg: "#2b6a3a", size: 170 }), 0.95, 0.34, [0, 1.07, 0.52], { parent: R.safe });
  for (const s of [-1, 1]) E.box(0.15, 0.1, 0.7, E.mat("#2b2f3a"), [s * 0.5, 0, 0], { parent: R.safe });

  const ppl = [
    ["bas", { skin: "#f2d2b0", jacket: "#24406a", shirt: "#ffffff", tie: "#c0261e", pants: "#24406a", hair: "short", hairCol: "#9a948c", moustache: "#9a948c", belt: "#ffd23a", build: "stout", seed: 5 }],
    ["ogr", { skin: "#f6dcc0", shirt: "#c9742e", pants: "#3a4a6a", hair: "spiky", hairCol: "#a8703a", glasses: true, seed: 6 }],
    ["pm", { skin: "#efc8a0", jacket: "#5a4a7a", shirt: "#ffffff", tie: "#e8b83a", pants: "#2b2633", hair: "part", hairCol: "#4a3424", glasses: true, seed: 7 }],
    ["tur", { skin: "#d9a878", shirt: "#3f9a8a", pants: "#c9b083", hat: "cap", hatCol: "#c0261e", seed: 8 }],
    ["mem", { skin: "#e8b890", shirt: "#dfe8f4", tie: "#2f6fae", pants: "#3a3a44", hair: "bun", hairCol: "#7a3a20", glasses: true, seed: 9 }],
  ];
  for (const [id, s] of ppl) E.actor(id, s);
  const cols = ["#c95a6a", "#5a9ad0", "#e8c24a", "#6aa86a", "#a86ab0", "#e8893a", "#4a6a9a", "#c9c0b0", "#7ab8b0"];
  for (let i = 0; i < 9; i++) E.actor("h" + i, { skin: ["#f2d2b0", "#d9a878", "#8a5a3a", "#f6dcc0", "#efc8a0"][i % 5], shirt: i % 3 ? cols[i] : undefined, dress: i % 3 ? undefined : cols[i], pants: ["#3a4a6a", "#2b2633", "#4a5030"][i % 3], hair: ["long", "short", "part", "bun", "spiky"][i % 5], hairCol: ["#3a2418", "#c9943a", "#1d1418", "#8a4a20", "#8a8a8a"][i % 5], hat: i === 4 ? "bowler" : i === 7 ? "cap" : undefined, hatCol: "#4a3a30", glasses: i === 2, moustache: i === 4 ? "#5a3a20" : undefined, seed: 60 + i });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => (f < f0 ? 0.0011 : Math.max(0.001, X.back(X.span(f, f0 - 1, f0 + n))));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, fade = 1;
  R.sign.visible = R.board.visible = R.cloth.visible = R.safe.visible = false;
  R.city.forEach((g) => { g.visible = true; g.scale.set(1, 1, 1); });
  const sign = (x, y, z, sc) => { R.sign.visible = true; R.sign.position.set(x, y, z); R.sign.scale.setScalar(sc); };
  const crowd = (list, face, arms, o = {}) => list.forEach(([i, x, z]) => A.push({ id: "h" + i, pos: [x, 0, z], st: st(60 + i, { face: face(i), arms: arms(i), ...o }) }));

  switch (sh.name) {
    case "cover": {
      sign(0.38, 0.92, 0.6, 0.45);
      A.push({ id: "bas", pos: [-0.5, 0, 1.0], st: { face: "shock", arms: [[10, 4], [75, 95]], look: 0.6 } });
      cam = { pos: [0.05, 1.6, 4.55], look: [0.05, 1.72, 0.9], fov: 46 }; dof = { focus: [-0.3, 1.5, 1.0], amount: 4 };
      FXL.push({ kind: "question", pos: [0.4, 1.32, 0.7], size: 0.42 }, { kind: "sweat", pos: [-0.98, 1.95, 1.05], size: 0.18 });
      overlay = coverTitle(["BU ŞEHİR", "YOK MU?"], 2);
      break;
    }
    case "hook": {
      // "var olmadığını": şehir arkada tek tek puf diye siliniyor, başkan dönüp bakıyor
      R.city.forEach((g, i) => {
        const f0 = 26 + i * 5, p = X.span(f, f0, f0 + 7); const s = 1 - X.smooth(p);
        if (p >= 1) g.visible = false; else g.scale.set(1, Math.max(0.01, s), 1);
        const u = X.span(f, f0 + 2, f0 + 18);
        if (u > 0 && u < 1) FXL.push({ kind: "puff", pos: [g.position.x * 0.62, 2.2 + (i % 3), Math.max(-12, g.position.z) + 3.6], size: 4.2, t: u });
      });
      const back = f >= 38 && f < 74, ch = f >= 80;
      A.push({ id: "bas", pos: [0, 0, 0.6], flip: back, st: st(5, { face: ch ? "grin" : f >= 30 ? "shock" : "talk", talk: f < 30 ? E.talk(f, 0, 130) : 0, arms: ch ? "present" : f >= 30 ? "up" : "hip", look: back ? 0.9 : 0 }) });
      cam = E.camAt(f, [{ f: 2, pos: [0.1, 1.7, 5.4], look: [0.05, 1.45, 0], fov: 50 }, { f: 70, pos: [0.2, 1.75, 6.0], look: [0.05, 1.45, 0], fov: 50 }, { f: 100, pos: [0.0, 1.6, 4.5], look: [0, 1.35, 0.4], fov: 48 }, { f: 138, pos: [0.0, 1.6, 4.2], look: [0, 1.35, 0.4], fov: 48 }]);
      dof = { focus: [0, 1.5, -3], amount: 1, range: 14 };
      if (f >= 32 && f < 74) FXL.push({ kind: "exclaim", pos: [0.6, 2.3, 0.9], size: 0.6 * pop(32) });
      if (ch) { overlay = cheque(pop(80)); FXL.push({ kind: "sparkle", pos: [0.95, 2.1, 0.7], size: 0.35 * pop(88), t: ((f - 88) % 20) / 20 }); }
      break;
    }
    case "year": {
      flash = flashIn(139, 5) * 0.85; sign(-0.55, 0, 3.4, 1);
      [[0, -3.6, -1.5, 1], [1, 3.8, -2.6, -1], [5, 1.0, -4, 1]].forEach(([i, x0, z, d]) => A.push({ id: "h" + i, pos: [x0 + d * (f - 139) * 0.026, 0, z], flip: d < 0, st: st(60 + i, { face: "happy", arms: "hang", legs: "walk", phase: f / 17 + i * 0.3 }) }));
      cam = E.camAt(f, [{ f: 139, pos: [0.6, 7.6, 17], look: [0, 6.2, -8], fov: 52 }, { f: 212, pos: [0, 3.4, 11.6], look: [0, 5.0, -8], fov: 52 }]);
      dof = { focus: [0, 3, -6], amount: 0 };
      overlay = bigText("1994", pop(141));
      break;
    }
    case "dorm": case "joke": {
      const j = sh.name === "joke"; light = "interior"; if (!j) flash = flashIn(213, 4) * 0.5;
      const laugh = f >= 326, tap = 6 * Math.sin(f * 1.5);
      A.push({ id: "ogr", pos: [DX - 0.42, 0, -0.35], st: st(6, { face: laugh ? "laugh" : j ? "sly" : f >= 253 ? "sly" : "think", arms: laugh ? "cheer" : [[-12, 62 + tap], [38, 58 - tap]], look: laugh ? 0 : 0.7 }) });
      cam = j ? E.camAt(f, [{ f: 288, pos: [DX + 0.15, 1.6, 2.7], look: [DX + 0.05, 1.7, -0.5], fov: 48 }, { f: 339, pos: [DX + 0.1, 1.6, 2.45], look: [DX + 0.0, 1.7, -0.5], fov: 48 }])
        : E.camAt(f, [{ f: 213, pos: [DX + 0.5, 1.95, 3.9], look: [DX + 0.1, 1.4, -0.8], fov: 48 }, { f: 287, pos: [DX + 0.3, 1.7, 3.0], look: [DX + 0.1, 1.45, -0.6], fov: 48 }]);
      dof = { focus: [DX, 1.4, -0.4], amount: 3 };
      if (!j && f >= 253) FXL.push({ kind: "idea", pos: [DX - 0.42, 2.55, -0.3], size: 0.34 * pop(253) });
      if (j) overlay = post(pop(288, 7), Math.floor((f - 288) * 0.8));
      break;
    }
    case "people": {
      flash = flashIn(340, 4) * 0.5;
      crowd([[0, -1.05, 0.5], [1, -0.1, 0.2], [2, 0.9, 0.55], [3, -1.7, -1.1], [4, -0.65, -1.3], [5, 0.45, -1.2], [6, 1.5, -1.1], [7, -2.3, -2.8], [8, 2.2, -2.8]], (i) => (f >= 362 ? (i % 2 ? "shock" : "angry") : "neutral"), (i) => (i % 3 === 0 ? "shrug" : i % 3 === 1 ? "wave" : "hip"));
      cam = E.camAt(f, [{ f: 340, pos: [0, 2.2, 5.6], look: [0, 1.45, -1], fov: 50 }, { f: 396, pos: [0, 2.3, 6.4], look: [0, 1.45, -1], fov: 50 }]);
      dof = { focus: [0, 1.4, 0], amount: 1, range: 6 };
      overlay = counter(300000 * X.easeOut(X.span(f, 345, 368)), "KİŞİ YAŞIYOR", pop(343, 7), 330);
      break;
    }
    case "tourist": {
      sign(0.46, 0.85, 0.1, 0.52);
      A.push({ id: "tur", pos: [-0.62, 0, 0.55], st: st(8, { face: "laugh", arms: [[10, 4], [62, 88]], look: 0.5, tilt: 0.05 * Math.sin(f / 2.5) }) });
      cam = E.camAt(f, [{ f: 397, pos: [0, 1.65, 5.3], look: [0, 1.4, 0], fov: 46 }, { f: 440, pos: [0, 1.6, 4.9], look: [0, 1.4, 0], fov: 46 }]);
      dof = { focus: [0, 1.4, 0.2], amount: 3 };
      overlay = bigText("HA HA HA!", pop(405) * (1 + 0.04 * Math.sin(f / 2)), 330, "#ffe14a", 160);
      FXL.push({ kind: "question", pos: [0.46, 2.42, 0.2], size: 0.5 * pop(410) });
      break;
    }
    case "pm": case "pmjoke": {
      const p = sh.name === "pmjoke"; if (!p) flash = flashIn(441, 4) * 0.5; light = "interior";
      const wink = f >= 522;
      A.push({ id: "pm", pos: [PX, 0.42, -0.55], st: st(7, { face: wink ? "sly" : p ? "talk" : "smug", talk: p ? E.talk(f, 489, 545) : 0, arms: wink ? "shrug" : p ? "point" : "hang", look: 0 }) });
      cam = p ? E.camAt(f, [{ f: 489, pos: [PX + 0.1, 1.7, 3.1], look: [PX, 1.5, -0.4], fov: 46 }, { f: 545, pos: [PX, 1.7, 2.8], look: [PX, 1.5, -0.4], fov: 46 }])
        : E.camAt(f, [{ f: 441, pos: [PX + 0.5, 1.9, 5.0], look: [PX, 1.6, -0.5], fov: 48 }, { f: 488, pos: [PX + 0.2, 1.75, 4.2], look: [PX, 1.6, -0.5], fov: 48 }]);
      dof = { focus: [PX, 1.5, -0.4], amount: 3 };
      if (!p) FXL.push({ kind: "stars", pos: [PX + 0.0, 2.95, -0.5], size: 0.6 * pop(458), t: ((f - 458) % 30) / 30 });
      else overlay = card(pop(490), 390, 0, 0, (g) => {
        RR(g, -430, -150, 860, 300, 60, "#ffffff", 10); g.beginPath(); g.moveTo(-40, 146); g.lineTo(0, 230); g.lineTo(60, 146); g.closePath(); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 10; g.strokeStyle = "#1d1622"; g.beginPath(); g.moveTo(-40, 150); g.lineTo(0, 230); g.lineTo(60, 150); g.stroke();
        TX(g, "ÖYLE BİR ŞEHİR", 0, -60, 92, "#1d1622"); if (f >= 520) TX(g, "VARSA…", 0, 60, 120, "#c0261e");
      });
      if (wink) FXL.push({ kind: "sparkle", pos: [PX + 0.6, 2.2, -0.3], size: 0.5 * pop(522), t: ((f - 522) % 18) / 18 });
      break;
    }
    case "prize": {
      // başkan örtünün köşesini tutar, çeker; örtü elle birlikte sola ve aşağı gider, sonra pano görünür
      flash = flashIn(546, 5) * 0.85; R.board.visible = true;
      const pull = X.smooth(X.span(f, 594, 606)); R.cloth.visible = true;
      R.cloth.position.set(0.66 - 0.6 * pull, -0.13 * pull, -0.6 + 0.6 * pull); R.cloth.scale.set(0.86 - 0.4 * pull, 0.86 - 0.73 * pull, 0.86 + 1.2 * pull); R.cloth.rotation.z = 0.3 * Math.sin(Math.PI * pull);
      const done = f >= 606;
      A.push({ id: "bas", pos: [-0.72, 0, 0.0], st: st(5, { face: done ? "grin" : "determined", arms: done ? "present" : [[10, 4], [80 - 35 * pull, 80 - 40 * pull]], look: 0.6 }) });
      cam = E.camAt(f, [{ f: 546, pos: [0.3, 1.8, 6.3], look: [0.27, 1.5, 0], fov: 48 }, { f: 627, pos: [0.3, 1.65, 5.6], look: [0.27, 1.45, 0], fov: 48 }]);
      dof = { focus: [0.3, 1.5, -0.3], amount: 3 };
      overlay = f < 592 ? both(bigText("25 YIL", pop(548), 300), bigText("SONRA", pop(566), 480, "#ffffff", 150)) : null;
      if (done) FXL.push({ kind: "stars", pos: [0.78, 2.4, -0.3], size: 0.7 * pop(606), t: ((f - 606) % 30) / 30 });
      break;
    }
    case "mail": case "result": {
      const r = sh.name === "result"; light = "interior"; if (!r) flash = flashIn(628, 4) * 0.5;
      R.env.forEach((g) => { const u = g.userData, f0 = 622 + u.i * 0.5, p = X.span(f, f0, f0 + 9); g.visible = p > 0; g.position.y = u.y + 3.6 * (1 - p * p); });
      A.push({ id: "mem", pos: [OX - 0.45, 0, -0.95], st: st(9, r ? { face: "think", arms: "holdR", prop: { kind: "magnifier", hand: "r" }, look: 0.4 } : { face: f >= 655 ? "scared" : "shock", arms: f >= 655 ? "up" : "hang", look: 0 }) });
      A.push({ id: "bas", pos: [OX + 0.75, 0, -1.0], st: st(5, r ? { face: "nervous", arms: "chin", look: -0.4 } : { face: "wow", arms: "shrug", look: -0.3 }) });
      cam = r ? E.camAt(f, [{ f: 693, pos: [OX + 0.1, 1.75, 3.0], look: [OX + 0.1, 1.75, -0.9], fov: 48 }, { f: 730, pos: [OX + 0.1, 1.75, 2.6], look: [OX + 0.1, 1.75, -0.9], fov: 48 }])
        : E.camAt(f, [{ f: 628, pos: [OX + 0.1, 1.9, 4.6], look: [OX + 0.1, 1.55, -0.8], fov: 48 }, { f: 692, pos: [OX + 0.1, 1.85, 4.0], look: [OX + 0.1, 1.55, -0.8], fov: 48 }]);
      dof = { focus: [OX, 1.3, -0.7], amount: 2 };
      if (r) { overlay = resultCard(pop(693), false); FXL.push({ kind: "sweat", pos: [OX + 1.2, 2.05, -0.85], size: 0.2 }); }
      else overlay = counter(2000 * X.easeOut(X.span(f, 632, 660)), "BAŞVURU" + (f >= 660 ? "DAN FAZLA" : ""), pop(630, 7), 330);
      break;
    }
    case "exists": {
      flash = flashIn(731, 4) * 0.7; sign(0, 0.65, -0.8, 1.2);
      const y = 0.12 * Math.abs(Math.sin(f / 4));
      [[1, -1.25, 0.5], [2, 1.3, 0.5], [0, -2.0, -1.2], [5, 2.0, -1.2], [6, -0.45, 0.1], [3, 0.45, 0.1]].forEach(([i, x, z]) => A.push({ id: "h" + i, pos: [x, i % 2 ? y : 0.12 - y, z], st: st(60 + i, { face: "laugh", arms: "cheer" }) }));
      cam = E.camAt(f, [{ f: 731, pos: [0, 2.0, 7.0], look: [0, 1.9, -1], fov: 50 }, { f: 763, pos: [0, 1.9, 6.6], look: [0, 1.9, -1], fov: 50 }]);
      dof = { focus: [0, 1.6, 0], amount: 1, range: 8 };
      if (f >= 744) { overlay = stamp("VARMIŞ!", 1 + 0.25 * (1 - X.easeOut(X.span(f, 744, 750))), "#2f8a4a", 0.2); if (f < 752) shakeCam(cam, 744, 0.04, 8); }
      FXL.push({ kind: "stars", pos: [0, 3.65, -0.6], size: 0.8 * pop(734), t: ((f - 734) % 30) / 30 });
      break;
    }
    case "punch": {
      light = ["day", "golden", 0.35]; R.safe.visible = true;
      const g = f >= 794;
      A.push({ id: "bas", pos: [-0.42, 0, 0.35], st: st(5, { face: g ? "laugh" : "smug", arms: [[-12, 62], [52, 60]], look: g ? 0 : 0.7, tilt: g ? 0.03 * Math.sin(f / 2.5) : 0 }) });
      crowd([[2, -1.5, -1.9], [4, 2.1, -2.2], [1, 0.4, -2.6]], () => (g ? "shock" : "neutral"), (i) => (g && i === 2 ? "facepalm" : "hang"));
      cam = E.camAt(f, [{ f: 764, pos: [0.3, 1.7, 5.9], look: [0.28, 1.35, 0], fov: 46 }, { f: 830, pos: [0.3, 1.6, 5.5], look: [0.28, 1.35, 0.1], fov: 46 }]);
      dof = { focus: [0.2, 1.3, 0.4], amount: 3 };
      overlay = stampPara(f >= 778 ? pop(778) : 0);
      if (g) FXL.push({ kind: "money", pos: [0.85, 2.0, 0.3], size: 0.9 * pop(794), t: ((f - 794) % 60) / 60 });
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, fade, caption: sh.name === "cover" ? false : undefined };
}
const stampPara = (p) => bigText("PARA BİZDE!", p, 330, "#ffe14a", 150);
