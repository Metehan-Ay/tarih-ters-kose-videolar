// 80 Asker Gitti 81 Asker Döndü (Lihtenştayn, 1866) — cizgi-short hikâyesi (~33 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [89, "return"], [148, "year"], [251, "tiny"], [345, "task"], [436, "wait"],
  [528, "relax"], [628, "warend"], [663, "home"], [705, "count"], [769, "rumor"], [861, "abolish"], [961, "end"]];
const END = 1012;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const WX = 200, PX = -200, RX = 400; // savaş alanı, dağ geçidi, dağ yolu (köy x=0)
let R = {};

const nameCard = (title, sub) => (g, w) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(470, 60 + Math.max(title.length, sub.length) * 26) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${42 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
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
const stamp = (txt, p, col = "#c0261e", yy = 0.21, size = 120) => (g, w, h) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, h * yy); g.rotate(-0.08); g.scale(p, p);
  g.font = `900 ${size * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.94)"; g.beginPath(); g.roundRect(-tw / 2 - 46 * k, -size * 0.8 * k, tw + 92 * k, size * 1.6 * k, 26 * k); g.fill();
  g.lineWidth = 14 * k; g.strokeStyle = col; g.stroke(); g.fillStyle = col; g.fillText(txt, 0, 6 * k); g.restore();
};
const yearBadge = (txt, p) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 330 * k); g.scale(p, p); g.rotate(-0.04);
  g.font = `900 ${190 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 34 * k; g.strokeStyle = "#1d1622"; g.strokeText(txt, 0, 0); g.fillStyle = "#ffe14a"; g.fillText(txt, 0, 0); g.restore();
};
// asker sayacı: büyük rakam + "ASKER"
const counter = (n, p, hot = 0) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 330 * k); g.scale(p * (1 + 0.25 * hot), p * (1 + 0.25 * hot)); g.rotate(-0.03);
  g.fillStyle = "rgba(20,14,24,.82)"; g.beginPath(); g.roundRect(-250 * k, -150 * k, 500 * k, 300 * k, 40 * k); g.fill();
  g.font = `900 ${200 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 26 * k; g.strokeStyle = "#1d1622"; g.strokeText(String(n), 0, -22 * k); g.fillStyle = hot > 0 || n === 81 ? "#ff5a4f" : "#ffe14a"; g.fillText(String(n), 0, -22 * k);
  g.font = `900 ${56 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffffff"; g.fillText("ASKER", 0, 100 * k); g.restore();
};
const tally = (p, zero) => (g, w) => { // kayıp tahtası
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 380 * k); g.scale(p, p); g.rotate(0.03);
  g.fillStyle = "#2b3a2e"; g.strokeStyle = "#7a5a1a"; g.lineWidth = 16 * k;
  g.beginPath(); g.roundRect(-380 * k, -150 * k, 760 * k, 300 * k, 18 * k); g.fill(); g.stroke();
  g.font = `900 ${84 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#f4f1e6";
  g.fillText("ÇATIŞMA: 0", 0, -55 * k);
  if (zero) { g.fillStyle = "#ffe14a"; g.fillText("KAYIP: 0", 0, 60 * k); }
  g.restore();
};
const calendar = (txt, p) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 470 * k); g.scale(p, p);
  g.fillStyle = "#ffffff"; g.strokeStyle = "#1d1622"; g.lineWidth = 9 * k;
  g.beginPath(); g.roundRect(-280 * k, -220 * k, 560 * k, 440 * k, 26 * k); g.fill(); g.stroke();
  g.fillStyle = "#c0261e"; g.beginPath(); g.roundRect(-280 * k, -220 * k, 560 * k, 130 * k, [26 * k, 26 * k, 0, 0]); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.font = `900 ${70 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("2 YIL SONRA", 0, -155 * k);
  g.fillStyle = "#1d1622"; g.font = `900 ${190 * k}px CizgiFont, Nunito, sans-serif`; g.fillText(txt, 0, 60 * k);
  g.restore();
};
const both = (...fs) => (g, w, h) => fs.forEach((fn) => fn && fn(g, w, h));

function flag(E, x, y, z, cols, o = {}) { // yatay şeritli bayrak + direk
  const g = E.group(o.parent || null, [x, y, z], o.rot || 0), H = o.h || 3, fw = o.w || 1.4, fh = o.fh || 0.9;
  E.cyl(0.04 * (o.thick || 1), 0.04 * (o.thick || 1), H, E.mat("#6b4428"), [0, 0, 0], { parent: g, seg: 6 });
  const cloth = E.group(g, [0, H - 0.05, 0]);
  cols.forEach((c, i) => E.box(fw, fh / cols.length, 0.03, E.mat(c), [fw / 2 + 0.04, -(i + 1) * fh / cols.length, 0], { parent: cloth }));
  return { g, cloth };
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#86b35a"), 1600, 0.2);
  S.clouds({ n: 7, z: -140, y: 50 });
  S.mountains({ z: -170, col: "#8f9fc4", n: 8 });

  // ================= KÖY (Vaduz, x=0) =================
  E.plane(26, 14, E.mat("#ffffff", { map: T.cobble("#cbbb9c") }), [0, 0.02, -1], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  S.row(-30, 30, -13, { seed: 11, d: 6 });
  const hill = E.sphere(26, E.mat("#76a552"), [0, -14, -48], { scale: [1.6, 1, 1] }); hill.castShadow = false;
  const cg = E.group(null, [0, 10.5, -40]); // şato
  const stoneM = E.mat("#e8e0cf", { map: T.stone("#e8e0cf") }), roofM = E.mat("#b8473a");
  E.box(9, 6, 5, stoneM, [0, 0, 0], { parent: cg });
  E.cone(4.0, 3.2, roofM, [0, 6, 0], { parent: cg, seg: 4, rot: [0, Math.PI / 4, 0] });
  for (const s of [-1, 1]) { E.cyl(1.4, 1.5, 8.5, stoneM, [s * 5.4, 0, 0.6], { parent: cg, seg: 14 }); E.cone(1.8, 2.8, roofM, [s * 5.4, 8.5, 0.6], { parent: cg, seg: 14 }); }
  for (const [x, z] of [[-14, -9], [14, -9.5], [-20, -7], [20, -7]]) S.tree(x, z, { type: "round", s: 1.1 });
  R.vflag = flag(E, 7.5, 0, -6.5, ["#2a4c9a", "#c0262e"], { h: 4.5 });
  // nöbet kulübesi (son sahne)
  R.booth = E.group(null, [0.55, 0, -1.6]);
  const stripe = E.mat("#ffffff", { map: T.wallpaper("#c0262e", "#ffffff", "stripe") });
  E.box(1.2, 2.3, 1.0, stripe, [0, 0, 0], { parent: R.booth });
  E.box(0.9, 1.7, 0.05, E.mat("#2b2633"), [0, 0.15, 0.51], { parent: R.booth });
  E.cone(0.95, 0.6, E.mat("#2a4c9a"), [0, 2.3, 0], { parent: R.booth, seg: 4, rot: [0, Math.PI / 4, 0] });
  E.label(T.sign("ORDU YOK", { bg: "#fffbe8", fg: "#c0262e", border: "#1d1622", size: 150 }), 1.3, 0.45, [0, 1.95, 0.55], { parent: R.booth });
  R.booth.visible = false;

  // ================= SAVAŞ ALANI (WX) =================
  E.plane(60, 40, E.mat("#ffffff", { map: T.dirt("#b9a77a") }), [WX, 0.02, -6], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  R.cannons = [];
  for (const [x, z, s] of [[-11, -9, 1], [11, -9, -1], [-14, -14, 1], [14, -14, -1]]) {
    const g = E.group(null, [WX + x, 0, z], 0);
    E.cyl(0.55, 0.55, 0.18, E.mat("#6b4428"), [0, 0.55, 0.5], { parent: g, center: true, rot: [Math.PI / 2, 0, 0] });
    E.cyl(0.55, 0.55, 0.18, E.mat("#6b4428"), [0, 0.55, -0.5], { parent: g, center: true, rot: [Math.PI / 2, 0, 0] });
    E.cyl(0.32, 0.42, 3.0, E.mat("#3a3a40"), [s * 1.0, 1.0, 0], { parent: g, center: true, rot: [0, 0, -s * (Math.PI / 2 - 0.25)] });
    R.cannons.push([WX + x + s * 2.5, 1.5, z]);
  }
  flag(E, WX - 9, 0, -7, ["#1d1d22", "#f2c23a"], { h: 9, w: 3.2, fh: 2.0, thick: 3 });   // Avusturya (siyah-sarı)
  flag(E, WX + 9, 0, -7, ["#1d1d22", "#ffffff"], { h: 9, w: 3.2, fh: 2.0, rot: Math.PI, thick: 3 }); // Prusya (siyah-beyaz)
  E.label(T.sign("AVUSTURYA", { bg: "#f2c23a", fg: "#1d1622", border: "#1d1622", size: 120 }), 4.0, 1.0, [WX - 6.5, 0.4, -4.5]);
  E.label(T.sign("PRUSYA", { bg: "#ffffff", fg: "#1d1622", border: "#1d1622", size: 120 }), 3.4, 1.0, [WX + 6.5, 0.4, -4.5]);
  R.tinySign = E.label(T.sign("LİHTENŞTAYN", { bg: "#2a4c9a", fg: "#ffffff", border: "#c0262e", size: 120 }), 1.3, 0.38, [WX - 0.4, 0.42, 0.75]);
  E.cyl(0.03, 0.03, 0.25, E.mat("#6b4428"), [WX - 0.4, 0, 0.73], { seg: 6 });
  flag(E, WX - 1.9, 0, -0.9, ["#2a4c9a", "#c0262e"], { h: 2.4, w: 0.7, fh: 0.45 });

  // ================= DAĞ GEÇİDİ (PX) =================
  const rock = E.mat("#9aa0ac", { map: T.stone("#9aa0ac") }), snow = E.mat("#f6f8ff");
  for (const [x, z, r, h] of [[-26, -40, 18, 34], [0, -55, 22, 42], [24, -38, 17, 30], [-48, -60, 20, 36], [46, -58, 22, 38]]) {
    const c = E.cone(r, h, rock, [PX + x, -1, z], { seg: 7 }); c.castShadow = false;
    E.cone(r * 0.34, h * 0.33, snow, [PX + x, h * 0.67 - 1, z], { seg: 7 });
  }
  E.plane(7, 120, E.mat("#ffffff", { map: T.dirt("#c4ab80") }), [PX, 0.03, -40], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  const bar = E.group(null, [PX, 0, -2]); // geçit bariyeri
  for (const s of [-1, 1]) E.box(0.25, 1.1, 0.25, E.mat("#6b4428"), [s * 2.6, 0, 0], { parent: bar });
  E.box(5.4, 0.18, 0.12, E.mat("#ffffff", { map: T.wallpaper("#c0262e", "#ffffff", "stripe") }), [0, 0.95, 0], { parent: bar });
  S.signpost(PX + 3.6, -1.2, "STELVİO GEÇİDİ", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", w: 2.2, h: 1.6 });
  for (const [x, z] of [[-6, -6], [-8, -12], [6.5, -9], [9, -14], [-5, -18], [5, -22]]) S.tree(PX + x, z, { type: "pine", s: 1.2, col: "#3f7a4a" });
  // kamp: çadır, fıçılar, ateş
  const tent = E.group(null, [PX - 3.6, 0, -4.5], 0.4);
  E.cone(1.6, 2.0, E.mat("#e8dcc0"), [0, 0, 0], { parent: tent, seg: 4 });
  R.barrel = E.group(null, [PX + 1.6, 0, 1.2]);
  E.cyl(0.38, 0.38, 0.95, E.mat("#8a5a34", { map: T.planks("#8a5a34", 4) }), [0, 0, 0], { parent: R.barrel, seg: 14 });
  E.label(T.sign("ŞARAP", { bg: "#f4ecd6", fg: "#8a1f3a", border: "#5a3a22", size: 130 }), 0.62, 0.24, [0, 0.55, 0.39], { parent: R.barrel });
  E.cyl(0.36, 0.36, 0.9, E.mat("#8a5a34", { map: T.planks("#8a5a34", 4) }), [PX + 2.5, 0, 0.6], { seg: 14 });
  R.fire = E.group(null, [PX + 0.1, 0, 0.9]);
  for (let i = 0; i < 5; i++) E.box(0.7, 0.1, 0.1, E.mat("#5a3a22"), [0, 0.05, 0], { parent: R.fire, center: true, rot: [0, i * 0.63, 0] });
  R.flame = E.cone(0.28, 0.7, E.mat("#ff9a2a", { emissive: "#ff7a1a", glow: 1 }), [0, 0.1, 0], { parent: R.fire, seg: 8 });
  R.fire.visible = false;
  for (const x of [-0.8, 0.8]) S.crate(PX + x, 1.45, 0.5);

  // ================= DAĞ YOLU (RX) =================
  E.plane(120, 4, E.mat("#ffffff", { map: T.dirt("#c4ab80") }), [RX, 0.03, 0], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  for (const [x, z, r, h] of [[-30, -60, 22, 36], [10, -70, 26, 44], [40, -55, 20, 32]]) {
    const c = E.cone(r, h, rock, [RX + x, -1, z], { seg: 7 }); c.castShadow = false; E.cone(r * 0.34, h * 0.33, snow, [RX + x, h * 0.67 - 1, z], { seg: 7 });
  }
  for (const [x, z] of [[-9, -5], [-3, -7], [4, -6], [10, -8], [-14, -9], [15, -6]]) S.tree(RX + x, z, { type: "pine", s: 1.1, col: "#3f7a4a" });
  R.bush = S.bush(RX - 1.4, 1.35, 0.75, "#4f8e3f");
  S.signpost(RX + 6.5, -2.4, "VADUZ →", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", w: 1.8, h: 1.5 });

  // ================= OYUNCULAR =================
  const sol = { skin: "#f2d2b0", jacket: "#2a4c9a", shirt: "#f4efe4", pants: "#c9c3b4", buttons: "#f2c23a", belt: "#f4efe4", hat: "cap", hatCol: "#2a4c9a" };
  E.actor("kom", { ...sol, belt: "#c0262e", moustache: "#5a3a22", build: "stout", seed: 21 });
  const skins = ["#f2d2b0", "#e8b890", "#f6dcc0", "#d9a878", "#efc8a0", "#f2d2b0", "#e8b890", "#f6dcc0", "#efc8a0", "#d9a878"];
  for (let i = 0; i < 10; i++) E.actor("s" + i, { ...sol, skin: skins[i], moustache: i % 3 === 1 ? "#4a3a2a" : undefined, beard: i === 4 ? "#6a4a30" : undefined, seed: 40 + i });
  E.actor("ciftci", { skin: "#e0a878", shirt: "#e9dcb0", pants: "#7a5a34", belt: "#5a3a22", hat: "fedora", hatCol: "#b08a4a", moustache: "#3a2a1a", seed: 77 });
  E.actor("ulak", { ...sol, skin: "#f6dcc0", seed: 55 });
  E.actor("av", { skin: "#f2d2b0", jacket: "#f4f1e8", shirt: "#ffffff", pants: "#6a85b8", buttons: "#f2c23a", belt: "#f2c23a", hat: "helmet", hatCol: "#3a3a40", moustache: "#3a2a20", seed: 81 });
  E.actor("pr", { skin: "#efc8a0", jacket: "#2b3550", shirt: "#ffffff", pants: "#1f2230", buttons: "#f2c23a", belt: "#ffffff", hat: "helmet", hatCol: "#1d1d22", moustache: "#2a1d18", seed: 82 });
  E.actor("turist", { skin: "#efc8a0", shirt: "#f2a33a", pants: "#3a5a8a", hat: "cap", hatCol: "#c0262e", glasses: true, seed: 91 });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => Math.max(0.001, X.back(X.span(f, f0, f0 + n)));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  R.booth.visible = false; R.fire.visible = false;
  R.flame.scale.set(1, 1 + 0.25 * Math.sin(f / 2.3), 1);
  // yürüyen kolon: n asker, x yönüne (dir) yürür
  const column = (o) => {
    const { n = 6, x0, z = -0.5, dir = 1, v = 0.035, gap = 0.95, face = "determined", extra = false, f0 = 0, lead = null, zig = 0.25 } = o;
    const head = x0 + dir * v * (f - f0);
    if (lead) A.push({ id: lead, pos: [head + dir * gap, 0, z + 0.25], st: st(21, { face: "determined", arms: "hang", legs: "walk", phase: f / 14 }), flip: dir < 0 });
    for (let i = 0; i < n; i++) A.push({ id: "s" + i, pos: [head - dir * gap * i, 0, z - (i % 2) * zig], st: st(40 + i, { face, arms: "hang", legs: "walk", phase: f / 14 + i * 0.13 }), flip: dir < 0 });
    if (extra) A.push({ id: "ciftci", pos: [head - dir * gap * n, 0, z - (n % 2) * zig], st: st(77, { face: "happy", arms: "wave", legs: "walk", phase: f / 14 }), flip: dir < 0 });
    return head;
  };

  switch (sh.name) {
    case "cover": {
      A.push({ id: "kom", pos: [0, 0, 1.0], st: st(21, { face: "shock", arms: "count", look: -0.4 }) });
      for (let i = 0; i < 4; i++) A.push({ id: "s" + i, pos: [-1.6 + i * 1.05, 0, -1.4 - (i % 2) * 0.4], st: st(40 + i, { face: "neutral", arms: "hang" }) });
      A.push({ id: "ciftci", pos: [0.95, 0, -0.6], st: st(77, { face: "happy", arms: "wave" }) });
      cam = { pos: [0.1, 1.9, 3.2], look: [0.1, 1.85, 0.6], fov: 50 };
      dof = { focus: [0, 1.4, 1.0], amount: 5 };
      FXL.push({ kind: "exclaim", pos: [-0.6, 1.95, 1.1], size: 0.26 }, { kind: "question", pos: [0.95, 2.1, -0.5], size: 0.28 }, { kind: "stars", pos: [0, 2.12, 1.0], size: 0.26, t: 0.15 });
      overlay = coverTitle(["80 GİTTİ", "81 DÖNDÜ!"], 2);
      break;
    }
    case "hook": {
      const hd = column({ n: 8, x0: -2.5, z: -1.0, dir: 1, v: 0.045, f0: 2, lead: "kom" });
      cam = { pos: [hd - 1.6, 2.1, 6.4], look: [hd - 1.5, 1.4, -1], fov: 50 };
      dof = { focus: [-1, 1.2, -1], amount: 1, range: 10 };
      if (f >= 41) overlay = counter(80, pop(41, 8));
      break;
    }
    case "return": {
      const head = column({ n: 8, x0: 4.5, z: -1.0, dir: -1, v: 0.045, f0: 89, lead: "kom", extra: true, face: "happy" });
      const tailX = head + 0.95 * 8;
      const lx = head + 1.2 + (tailX - 1.0 - head - 1.2) * X.smooth(X.span(f, 89, 101));
      cam = { pos: [lx, 2.0, 6.0], look: [lx, 1.4, -1], fov: 50 };
      dof = { focus: [8, 1.2, -1], amount: 1, range: 10 };
      const hot = f >= 103;
      overlay = counter(hot ? 81 : 80, 1, hot ? 1 - 0.75 * X.span(f, 103, 113) : 0);
      if (hot) { shakeCam(cam, 103, 0.05, 8); FXL.push({ kind: "question", pos: [tailX, 2.35, -1.2], size: 0.32 * pop(103) }); }
      break;
    }
    case "year": case "tiny": {
      flash = sh.name === "year" ? flashIn(148, 5) * 0.85 : 0;
      const boom = f >= 216 && sh.name === "year";
      A.push({ id: "av", pos: [WX - 3.2, 0, -2.5], scale: 5, st: st(81, { face: boom ? "angry" : "determined", arms: boom ? "point" : "hip", look: 0.6 }) });
      A.push({ id: "pr", pos: [WX + 3.2, 0, -2.5], scale: 5, flip: true, st: st(82, { face: boom ? "angry" : "determined", arms: boom ? "point" : "hip", look: -0.6 }) });
      if (f >= 216) R.cannons.forEach((p, i) => { const tt = ((f - 216 + i * 9) % 36) / 36; FXL.push({ kind: "puff", pos: p, size: 1.4, t: tt }); });
      if (sh.name === "year") {
        cam = E.camAt(f, [{ f: 148, pos: [WX, 3.0, 16], look: [WX, 5.5, -3], fov: 55 }, { f: 250, pos: [WX, 2.4, 13], look: [WX, 5.0, -3], fov: 55 }]);
        if (boom) shakeCam(cam, 224, 0.12, 10);
        dof = { focus: [WX, 4, -3], amount: 0 };
        overlay = f < 214 ? yearBadge("1866", pop(150, 8)) : null;
      } else {
        for (let i = 0; i < 5; i++) A.push({ id: "s" + i, pos: [WX - 0.4 + (i - 2) * 0.55, 0, 0.1 - (i % 2) * 0.35], st: st(40 + i, { face: f >= 300 ? "happy" : "determined", arms: f >= 300 && i === 2 ? "wave" : "hang", look: 0.2 }) });
        const tilt = X.smooth(X.span(f, 251, 285));
        cam = { pos: [WX - 0.3 * tilt, 2.4 - 0.7 * tilt, 13 - 6.0 * tilt], look: [WX - 0.35 * tilt, 5.0 - 3.3 * tilt, -3 + 3.0 * tilt], fov: 55 };
        dof = { focus: [WX, 0.9, 0.1], amount: 3 * tilt };
        if (f >= 295) overlay = nameCard("LİHTENŞTAYN", "Minicik ülke · 80 asker");
        if (f >= 266) FXL.push({ kind: "sparkle", pos: [WX + 0.35, 0.6, 0.8], size: 0.3 * pop(266), t: ((f - 266) % 24) / 24 });
      }
      break;
    }
    case "task": {
      for (let i = 0; i < 5; i++) A.push({ id: "s" + i, pos: [PX - 1.8 + i * 0.9, 0, -1.2 - (i % 2) * 0.3], st: st(40 + i, { face: "determined", arms: "hang", look: 0 }) });
      A.push({ id: "kom", pos: [PX + 0.4, 0, 0.4], st: st(21, { face: "determined", arms: f >= 367 ? "point" : "hip", look: -0.3 }), flip: true });
      cam = E.camAt(f, [{ f: 345, pos: [PX, 9, 18], look: [PX, 6, -30], fov: 50 }, { f: 400, pos: [PX + 0.5, 2.6, 7.5], look: [PX, 1.3, -1], fov: 48 }, { f: 435, pos: [PX + 0.6, 2.2, 6.4], look: [PX, 1.2, -1], fov: 48 }]);
      dof = { focus: [PX, 1.2, -1], amount: 1, range: 12 };
      if (f >= 350) overlay = nameCard("GÖREV", "Dağ geçidini beklemek");
      break;
    }
    case "wait": {
      const z = f >= 470;
      A.push({ id: "s0", pos: [PX - 0.7, 0, -1.2], st: st(40, { face: "think", arms: "hip", look: 0 }) });
      A.push({ id: "s1", pos: [PX + 0.8, 0, -1.0], st: st(41, { face: z ? "sleep" : "neutral", arms: "cross", tilt: z ? 0.18 : 0, blink: z ? 1 : E.blink(f, 41) }) });
      A.push({ id: "s2", pos: [PX + 1.4, 0, -0.6], st: st(42, { face: f >= 500 ? "happy" : "nervous", arms: f >= 500 ? "shrug" : "hang" }) });
      cam = E.camAt(f, [{ f: 436, pos: [PX - 0.4, 1.7, 3.0], look: [PX - 0.2, 1.2, -12], fov: 50 }, { f: 470, pos: [PX + 0.3, 1.6, 3.6], look: [PX + 0.4, 1.2, -6], fov: 50 }, { f: 527, pos: [PX + 0.6, 1.6, 3.2], look: [PX + 0.6, 1.2, -1], fov: 50 }]);
      dof = { focus: [PX + 0.5, 1.2, -1], amount: 2 };
      if (f >= 449 && f < 470) FXL.push({ kind: "question", pos: [PX - 0.2, 2.0, -6], size: 1.0 * pop(449) });
      if (z) FXL.push({ kind: "zzz", pos: [PX + 1.15, 2.2, -1.0], size: 0.3, t: ((f - 470) % 40) / 40 });
      overlay = f >= 476 ? tally(pop(476, 8), f >= 503) : null;
      break;
    }
    case "relax": {
      const dusk = X.span(f, 560, 627);
      light = dusk < 0.5 ? "golden" : ["golden", "night", (dusk - 0.5) * 2];
      R.fire.visible = true;
      const clink = Math.max(0, Math.sin(Math.PI * X.span(f, 574, 590)));
      A.push({ id: "s0", pos: [PX - 0.8, 0, 1.65], st: st(40, { face: "laugh", arms: [[10, 4], [40 + 60 * clink, 60 + 30 * clink]], legs: "sit", prop: { kind: "cup", hand: "r", col: "#b23a4a" } }) });
      A.push({ id: "s1", pos: [PX + 0.8, 0, 1.65], st: st(41, { face: "happy", arms: [[40 + 60 * clink, 60 + 30 * clink], [10, 4]], legs: "sit", prop: { kind: "cup", hand: "l", col: "#b23a4a" } }), flip: true });
      A.push({ id: "s3", pos: [PX - 0.15, 0, -0.3], st: st(43, { face: f >= 590 ? "smug" : "happy", arms: "cross", pipe: f >= 586 }) });
      A.push({ id: "s2", pos: [PX + 1.15, 0, 0.2], st: st(42, { face: "grin", arms: "holdR", prop: { kind: "cup", hand: "r", col: "#b23a4a" } }) });
      if (f >= 590) FXL.push({ kind: "puff", pos: [PX + 0.1, 2.05, -0.25], size: 0.45, t: ((f - 590) % 30) / 30 });
      cam = E.camAt(f, [{ f: 528, pos: [PX + 0.2, 1.9, 6.6], look: [PX + 0.1, 1.0, 0.8], fov: 50 }, { f: 627, pos: [PX + 0.2, 1.6, 5.4], look: [PX + 0.1, 1.0, 0.8], fov: 50 }]);
      dof = { focus: [PX, 1.0, 1.4], amount: 2 };
      focusPt = [PX, 0, 1.5];
      if (f >= 574) FXL.push({ kind: "sparkle", pos: [PX, 1.45, 1.75], size: 0.2 * pop(574), t: ((f - 574) % 20) / 20 });
      break;
    }
    case "warend": {
      flash = flashIn(628, 5) * 0.6;
      const run = X.smooth(X.span(f, 628, 641));
      const arrived = f >= 641;
      A.push({ id: "ulak", pos: [PX - 3.0 + 2.2 * run, 0, 0.6], st: st(55, { face: arrived ? "happy" : "determined", arms: arrived ? "up" : "hang", legs: arrived ? "stand" : "run", phase: f / 7, prop: { kind: "letter", hand: "r" } }) });
      for (let i = 0; i < 4; i++) A.push({ id: "s" + i, pos: [PX - 0.2 + i * 0.85, 0, -0.6 - (i % 2) * 0.35], st: st(40 + i, { face: arrived ? "laugh" : "wow", arms: arrived ? "cheer" : "hang", look: -0.6, bob: arrived ? 0.06 * Math.abs(Math.sin(f / 4 + i)) : 0 }) });
      cam = E.camAt(f, [{ f: 628, pos: [PX + 0.2, 1.7, 5.2], look: [PX + 0.1, 1.2, 0], fov: 50 }, { f: 662, pos: [PX + 0.1, 1.6, 4.7], look: [PX + 0.0, 1.2, 0], fov: 50 }]);
      dof = { focus: [PX, 1.2, 0], amount: 2 };
      if (arrived) overlay = stamp("SAVAŞ BİTTİ!", 1 + 0.2 * (1 - X.easeOut(X.span(f, 641, 647))), "#2f7a3a", 0.2, 115);
      if (arrived) FXL.push({ kind: "stars", pos: [PX + 1.1, 2.3, -0.6], size: 0.3, t: ((f - 641) % 30) / 30 });
      break;
    }
    case "home": {
      column({ n: 7, x0: RX - 3.5, z: -0.2, dir: 1, v: 0.04, f0: 663, lead: "kom", face: "happy" });
      cam = E.camAt(f, [{ f: 663, pos: [RX - 4.5, 2.6, 8.0], look: [RX - 4.0, 1.3, -1], fov: 52 }, { f: 704, pos: [RX - 2.6, 2.3, 7.4], look: [RX - 2.3, 1.3, -1], fov: 52 }]);
      dof = { focus: [RX - 4, 1.2, 0], amount: 1, range: 10 };
      break;
    }
    case "count": {
      // asker i, x=0'daki komutanın önünden geçince sayılır; i=3 (çiftçi) 751'de (81) geçer
      const pos = (i) => -0.6 + 0.04 * (f - 751) + 0.75 * (3 - i);
      const passed = [0, 1, 2, 3].filter((i) => pos(i) >= -0.6).length;
      const shown = 77 + passed;
      for (let i = -2; i <= 2; i++) A.push({ id: "s" + (i + 4), pos: [pos(i), 0, -0.4 - ((i + 4) % 2) * 0.2], st: st(44 + i, { face: "happy", arms: "hang", legs: "walk", phase: f / 14 + i * 0.2 }) });
      A.push({ id: "ciftci", pos: [pos(3), 0, -0.4], st: st(77, { face: "happy", arms: f >= 751 ? "wave" : "hang", legs: "walk", phase: f / 14 }) });
      const shock = f >= 751;
      A.push({ id: "kom", pos: [-1.0, 0, 0.9], st: st(21, { face: shock ? "shock" : "think", arms: "count", look: shock ? 0.9 : -0.6, prop: { kind: "paper", hand: "l" } }) });
      cam = E.camAt(f, [{ f: 705, pos: [0.0, 1.8, 6.0], look: [0.0, 1.2, -0.3], fov: 50 }, { f: 750, pos: [-0.2, 1.7, 5.4], look: [-0.2, 1.2, -0.3], fov: 50 }, { f: 768, pos: [-0.3, 1.6, 4.6], look: [-0.3, 1.2, -0.3], fov: 50 }]);
      if (shock) shakeCam(cam, 751, 0.05, 8);
      dof = { focus: [0, 1.2, 0.2], amount: 2 };
      overlay = counter(shown, pop(706, 6), shock ? 1 - 0.75 * X.span(f, 751, 761) : 0);
      if (shock) FXL.push({ kind: "exclaim", pos: [-0.6, 2.3, 1.0], size: 0.28 * pop(751) });
      break;
    }
    case "rumor": {
      light = "golden";
      const head = RX + 0.6 + 0.035 * (f - 769);
      for (let i = 0; i < 5; i++) A.push({ id: "s" + i, pos: [head - 0.95 * i, 0, -0.2 - (i % 2) * 0.25], st: st(40 + i, { face: "happy", arms: "hang", legs: "walk", phase: f / 14 + i * 0.13 }) });
      // çiftçi çalının arkasından çıkar, kolonun sonuna katılır
      const tailX = head - 0.95 * 5;
      const out = X.smooth(X.span(f, 799, 815)), join = X.smooth(X.span(f, 815, 835));
      const cx = RX - 1.4 + (tailX - (RX - 1.4)) * join, cz = 1.75 - 2.0 * Math.max(out * 0.45, join);
      const walking = f >= 799;
      A.push({ id: "ciftci", pos: [cx, 0, cz], st: st(77, { face: f >= 835 ? "happy" : "sly", arms: f >= 835 ? "wave" : "hang", legs: walking ? "walk" : "stand", phase: f / 12 }) });
      cam = E.camAt(f, [{ f: 769, pos: [RX - 2.2, 1.9, 7.2], look: [RX - 2.2, 1.2, 0], fov: 50 }, { f: 860, pos: [RX - 1.2, 1.8, 6.6], look: [RX - 1.2, 1.2, 0], fov: 50 }]);
      dof = { focus: [RX, 1.2, 0.4], amount: 2 };
      if (f >= 775) overlay = nameCard("RİVAYET", "Çiftçi mi, subay mı? Belli değil");
      if (f >= 838) FXL.push({ kind: "question", pos: [cx, 2.3, cz], size: 0.3 * pop(838) });
      break;
    }
    case "abolish": {
      flash = flashIn(861, 5) * 0.8;
      for (let i = 0; i < 5; i++) A.push({ id: "s" + i, pos: [-1.8 + i * 0.9, 0, -1.4 - (i % 2) * 0.3], st: st(40 + i, { face: f >= 940 ? "laugh" : "neutral", arms: f >= 940 ? "cheer" : "hang" }) });
      A.push({ id: "kom", pos: [0.3, 0, 0.6], st: st(21, { face: f >= 935 ? "wow" : "talk", talk: f < 935 ? E.talk(f, 890, 930) : 0, arms: "holdR", prop: { kind: "scroll", hand: "r" }, look: 0.3 }) });
      cam = E.camAt(f, [{ f: 861, pos: [0.2, 2.6, 8.4], look: [0.2, 1.8, -6], fov: 50 }, { f: 960, pos: [0.3, 1.9, 5.6], look: [0.2, 1.3, -1], fov: 50 }]);
      dof = { focus: [0, 1.2, -1], amount: 1.5 };
      overlay = f < 890 ? calendar("1868", pop(862, 7) * (1 - X.span(f, 886, 890))) : f >= 935 ? stamp("ORDU KALDIRILDI", 1 + 0.2 * (1 - X.easeOut(X.span(f, 935, 941))), "#c0261e", 0.2, 96) : null;
      if (f >= 935) shakeCam(cam, 935, 0.04, 8);
      if (f >= 940) FXL.push({ kind: "stars", pos: [0, 2.6, -1.5], size: 0.35, t: ((f - 940) % 30) / 30 });
      break;
    }
    case "end": {
      R.booth.visible = true;
      A.push({ id: "turist", pos: [-0.55, 0, 0.8], st: st(91, { face: f >= 977 ? "laugh" : "happy", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.6 }) });
      cam = E.camAt(f, [{ f: 961, pos: [0.2, 1.7, 5.6], look: [0.1, 1.25, -1.2], fov: 50 }, { f: 1011, pos: [0.3, 1.6, 4.8], look: [0.2, 1.2, -1.2], fov: 50 }]);
      dof = { focus: [0.2, 1.2, -1.3], amount: 2 };
      if (f >= 977) FXL.push({ kind: "question", pos: [0.55, 3.05, -1.5], size: 0.3 * pop(977) });
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
