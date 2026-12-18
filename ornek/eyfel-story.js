// Eyfel Kulesi'ni Satan Adam (Paris, 1925) — cizgi-short hikâyesi (~33 sn)
export const meta = { fps: 30, frames: 990 };

const SHOTS = [[0, "cover"], [2, "hook"], [70, "again"], [144, "year"], [214, "news"], [306, "fake"], [402, "hotel"],
  [474, "secret"], [577, "pay"], [629, "vanish"], [694, "police"], [748, "no"], [769, "shame"], [801, "later"], [876, "resell"]];
const END = 990;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const DX = -300, HX = 300, PX = 600, NX = 40; // sahte matbaa odası, otel, polis sokağı, gazete köşesi (meydan x=0)
let R = {};

const F = (s, k) => `900 ${s * k}px CizgiFont, Nunito, sans-serif`;
const nameCard = (title, sub) => (g, w) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(470, 60 + Math.max(title.length, sub.length) * 26) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = F(42, k); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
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
  g.font = F(size, k); g.textAlign = "center"; g.textBaseline = "middle"; const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.94)"; g.beginPath(); g.roundRect(-tw / 2 - 46 * k, -size * 0.8 * k, tw + 92 * k, size * 1.6 * k, 26 * k); g.fill();
  g.lineWidth = 14 * k; g.strokeStyle = col; g.stroke(); g.fillStyle = col; g.fillText(txt, 0, 6 * k); g.restore();
};
const yearBadge = (txt, p) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 330 * k); g.scale(p, p); g.rotate(-0.04);
  g.font = F(190, k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 34 * k; g.strokeStyle = "#1d1622"; g.strokeText(txt, 0, 0); g.fillStyle = "#ffe14a"; g.fillText(txt, 0, 0); g.restore();
};
// uzayan bakım faturası (absürt uzunluk)
const invoice = (p) => (g, w, h) => {
  const k = w / 1080; if (p <= 0) return;
  const len = (260 + 760 * p) * k, x = w / 2, y0 = 150 * k;
  g.save(); g.translate(x, y0); g.rotate(0.03);
  g.fillStyle = "#fffdf4"; g.strokeStyle = "#1d1622"; g.lineWidth = 9 * k;
  g.beginPath(); g.moveTo(-300 * k, 0); g.lineTo(300 * k, 0);
  for (let i = 0; i <= 12; i++) g.lineTo(300 * k - i * 50 * k, len + (i % 2 ? 22 : 0) * k);
  g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#1d1622"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = F(64, k); g.fillText("BAKIM FATURASI", 0, 70 * k);
  g.fillRect(-250 * k, 112 * k, 500 * k, 6 * k);
  g.font = `700 ${38 * k}px CizgiFont, Nunito, sans-serif`;
  const rows = ["Boya ........ ₣₣₣", "Perçin ...... ₣₣₣", "Pas ......... ₣₣₣", "Merdiven .... ₣₣", "Asansör ..... ₣₣₣", "Yine boya ... ₣₣₣", "Daha çok boya ₣₣₣"];
  rows.forEach((r, i) => { const yy = 165 * k + i * 62 * k; if (yy < len - 150 * k) g.fillText(r, 0, yy); });
  if (p > 0.6) { g.font = F(86, k); g.fillStyle = "#c0261e"; g.fillText("ÇOK PAHALI!", 0, len - 80 * k); }
  g.restore();
};
const calendar = (top, big, p) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 470 * k); g.scale(p, p);
  g.fillStyle = "#ffffff"; g.strokeStyle = "#1d1622"; g.lineWidth = 9 * k;
  g.beginPath(); g.roundRect(-300 * k, -220 * k, 600 * k, 440 * k, 26 * k); g.fill(); g.stroke();
  g.fillStyle = "#c0261e"; g.beginPath(); g.roundRect(-300 * k, -220 * k, 600 * k, 130 * k, [26 * k, 26 * k, 0, 0]); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.font = F(70, k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(top, 0, -155 * k);
  g.fillStyle = "#1d1622"; g.font = F(130, k); g.fillText(big, 0, 60 * k);
  g.restore();
};

function tower(E, T, x, z, s = 1) {
  const g = E.group(null, [x, 0, z]);
  const lat = E.mat("#ffffff", { map: T.wallpaper("#7a4f32", "#b98a5a", "diamond") }), dark = E.mat("#5e3c26");
  const q = { parent: g, seg: 4, rot: [0, Math.PI / 4, 0] };
  E.cyl(4.4 * s, 8.5 * s, 10 * s, lat, [0, 0, 0], q);
  E.box(9.5 * s, 0.9 * s, 9.5 * s, dark, [0, 10 * s, 0], { parent: g });
  E.cyl(2.3 * s, 4.1 * s, 11 * s, lat, [0, 10.9 * s, 0], q);
  E.box(5.2 * s, 0.8 * s, 5.2 * s, dark, [0, 21.9 * s, 0], { parent: g });
  E.cyl(0.45 * s, 2.2 * s, 17 * s, lat, [0, 22.7 * s, 0], q);
  E.box(1.4 * s, 1.0 * s, 1.4 * s, dark, [0, 39.5 * s, 0], { parent: g });
  E.cyl(0.08 * s, 0.14 * s, 3.5 * s, dark, [0, 40.5 * s, 0], { parent: g, seg: 6 });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#8cbf5e"), 1800, 0.2);
  S.clouds({ n: 7, z: -160, y: 55 });

  // ================= MEYDAN (x=0) + KULE =================
  E.plane(40, 30, E.mat("#ffffff", { map: T.cobble("#d6c6a4") }), [0, 0.02, -4], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  R.tower = tower(E, T, 0, -62, 1.15);
  S.row(-46, -9, -15, { seed: 5, d: 7, walls: ["#efe6d2", "#f3e0c4", "#e8dcc8"], roofs: ["#5a6b8a", "#4f5d78"] });
  S.row(9, 46, -15, { seed: 9, d: 7, walls: ["#efe6d2", "#f3e0c4", "#e8dcc8"], roofs: ["#5a6b8a", "#4f5d78"] });
  for (const [x, z] of [[-7, -10], [7, -10], [-9, -4], [9, -4], [-6, -22], [6, -22]]) S.tree(x, z, { type: "round", s: 1.0, col: "#4f8e3f" });
  for (const x of [-4.5, 4.5]) S.lamp(x, -2.5);
  S.bench(-3.2, -3.4); S.bench(3.2, -3.4, Math.PI);

  // ================= GAZETE KÖŞESİ (NX) =================
  E.plane(14, 10, E.mat("#ffffff", { map: T.cobble("#d6c6a4") }), [NX, 0.02, -1], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  S.building(NX - 2, -6, { w: 10, floors: 3, wall: "#f3e0c4", roof: "#5a6b8a", shop: { text: "CAFÉ" }, awning: "#c0262e" });
  R.np = E.plane(0.92, 1.18, E.mat("#ffffff", { map: T.newspaper("KULENİN BAKIMI ÇOK PAHALI!", { paper: "LE JOURNAL", date: "PARİS · 1925" }) }), [NX, 0.86, 0.42], { noShadow: true });
  S.lamp(NX + 2.2, -1.2);

  // ================= SAHTE MATBAA ODASI (DX, gece) =================
  S.room({ x: DX, z: 1, w: 8, d: 10, wall: T.wallpaper("#5a6a7a", "#4a5868", "stripe"), floor: T.planks("#7a5a3a"), night: true });
  { const t = T.planks("#7a5a3a").clone(); t.needsUpdate = true; t.repeat.set(3, 4); E.plane(8, 10, E.mat("#ffffff", { map: t }), [DX, 0.035, 1], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false; }
  S.desk(DX + 0.4, -1.6, { col: "#5a3a22" });
  const pr = E.group(null, [DX - 2.2, 0, -2.6]); // matbaa makinesi (sabit)
  E.box(1.3, 1.3, 1.0, E.mat("#3a3f4a"), [0, 0, 0], { parent: pr });
  E.cyl(0.32, 0.32, 1.1, E.mat("#2a2d35"), [0, 1.55, 0], { parent: pr, center: true, rot: [0, 0, Math.PI / 2] });
  E.label(T.sign("MATBAA", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", size: 120 }), 1.0, 0.3, [0, 0.8, 0.52], { parent: pr });
  for (let i = 0; i < 6; i++) E.box(0.5, 0.03, 0.36, E.mat("#fbf8ef"), [DX + 0.1, 0.95 + i * 0.035, -1.5], {});
  E.label(T.sign("BAKANLIK", { bg: "#fbf8ef", fg: "#2a4c9a", border: "#2a4c9a", size: 110 }), 0.55, 0.18, [DX + 0.1, 1.2, -1.28]);
  S.hangLamp(DX + 0.3, 3.3, -1.4, { col: "#3f8a6a", i: 7 });

  // ================= LÜKS OTEL (HX) =================
  S.room({ x: HX, z: 1, w: 11, d: 12, wall: T.wallpaper("#a8343e", "#c9a24a", "diamond"), floor: T.marble("#efe6d8"), floorRep: 0.25, window: false });
  { const t = T.marble("#efe6d8").clone(); t.needsUpdate = true; t.repeat.set(3, 3); E.plane(11, 12, E.mat("#ffffff", { map: t }), [HX, 0.035, 1], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false; }
  S.rug(HX, -0.8, 6, 3.4, "#7a2a3a"); E.plane(6, 3.4, E.mat("#ffffff", { map: T.carpet("#7a2a3a") }), [HX, 0.045, -0.8], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  S.table(HX, -1.2, { w: 3.6, d: 1.3, cloth: "#fbf6ea" });
    S.frame(HX - 3.2, 2.1, -4.95, { w: 1.6, h: 1.1, kind: "portrait" });
  S.frame(HX + 3.2, 2.1, -4.95, { w: 1.6, h: 1.1 });
  E.label(T.sign("LÜKS OTEL", { bg: "#1d1622", fg: "#f2c23a", border: "#c9a24a", size: 120 }), 2.2, 0.5, [HX, 2.95, -4.94]);
  S.hangLamp(HX, 3.6, -1.2, { col: "#c9a24a", i: 7 });
  R.model = tower(E, T, HX + 0.9, -1.25, 0.022); R.model.position.y = 0.95; // masada küçük kule maketi
  E.label(T.sign("ÇOK GİZLİ", { bg: "#f4e3b0", fg: "#c0261e", border: "#c0261e", size: 110 }), 0.6, 0.22, [HX - 0.8, 0.98, -0.9], { rot: [-1.2, 0, 0] });

  // ================= POLİS SOKAĞI (PX) =================
  S.street({ x: PX, len: 60, z: 2.5 });
  S.building(PX - 0.3, -4.5, { w: 9, floors: 2, wall: "#d9e3f0", roof: "#3a4a6a", shop: { text: "POLİS" }, shutter: "#2f5f8a" });
  S.row(PX - 30, PX - 4, -5, { seed: 13, d: 6 });
  S.row(PX + 7, PX + 30, -5, { seed: 17, d: 6 });
  S.lamp(PX - 1.8, -0.6);

  // ================= OYUNCULAR =================
  E.actor("lus", { skin: "#f2d2b0", shirt: "#ffffff", jacket: "#2b2633", tie: "#b8262e", pants: "#4a4a55", hat: "tophat", moustache: "#3a2a20", seed: 3 });
  E.actor("poi", { skin: "#e9c3a0", shirt: "#e9dcb0", jacket: "#7a5a34", pants: "#5a4a3a", hat: "cap", hatCol: "#5a4a3a", moustache: "#6a4a30", build: "stout", seed: 12 });
  E.actor("h1", { skin: "#f6dcc0", shirt: "#cfe0c8", jacket: "#3f6f6a", pants: "#3a3a40", hat: "cap", hatCol: "#3f6f6a", beard: "#5a3a22", seed: 21 });
  E.actor("h2", { skin: "#d9a878", shirt: "#f4efe4", jacket: "#8a3a3a", pants: "#3a3a40", hat: "bowler", hatCol: "#2b2633", seed: 22 });
  E.actor("h3", { skin: "#efc8a0", shirt: "#f3d6d9", jacket: "#5a6b8a", pants: "#3a3a40", hat: "cap", hatCol: "#5a6b8a", moustache: "#2a1d18", seed: 23 });
  E.actor("par", { skin: "#f6dcc0", shirt: "#f4efe4", jacket: "#3f6fb5", pants: "#3a3a40", hat: "beret", hatCol: "#1d1622", glasses: true, seed: 31 });
  E.actor("pol", { skin: "#f2d2b0", jacket: "#2b3550", shirt: "#ffffff", pants: "#1f2230", buttons: "#f2c23a", hat: "police", moustache: "#2a1d18", seed: 41 });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => Math.max(0.001, X.back(X.span(f, f0, f0 + n)));
  const stampIn = (f0) => 1 + 0.2 * (1 - X.easeOut(X.span(f, f0, f0 + 6)));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  R.np.visible = false;
  const SIGN = { kind: "sign", hand: "r", text: "SATILIK", col: "#fffbe8", ink: "#c0261e", size: 30 };
  const DEED = { kind: "paper", hand: "r", stamp: true };
  const BAG = { kind: "bag", hand: "r", text: "₣" };

  switch (sh.name) {
    case "cover": {
      A.push({ id: "lus", pos: [0, 0, 1.0], st: st(3, { face: "sly", arms: "holdR", prop: SIGN, look: 0.3 }) });
      cam = { pos: [0.15, 1.35, 3.4], look: [0.1, 2.0, 0.6], fov: 52 };
      dof = { focus: [0, 1.5, 1.0], amount: 3 };
      FXL.push({ kind: "stars", pos: [-0.55, 2.0, 1.1], size: 0.26, t: 0.15 }, { kind: "exclaim", pos: [0.75, 2.35, 1.0], size: 0.26 });
      overlay = coverTitle(["EYFEL KULESİ'Nİ", "SATTI!"], 2);
      break;
    }
    case "hook": {
      const sold = f >= 48;
      A.push({ id: "lus", pos: [-0.35, 0, 0.6], st: st(3, { face: sold ? "grin" : "smug", arms: "holdR", prop: SIGN, look: 0.4 }) });
      A.push({ id: "poi", pos: [0.6, 0, 0.1], flip: true, st: st(12, { face: sold ? "happy" : "think", arms: sold ? "holdR" : "chin", prop: sold ? DEED : undefined, look: -0.5 }) });
      cam = E.camAt(f, [{ f: 2, pos: [0.1, 1.0, 6.4], look: [0.1, 4.2, -10], fov: 55 }, { f: 69, pos: [0.1, 1.2, 5.2], look: [0.1, 3.4, -10], fov: 55 }]);
      dof = { focus: [0, 1.3, 0.4], amount: 1, range: 20 };
      if (sold) { overlay = stamp("SATILDI!", stampIn(48), "#c0261e", 0.2, 130); shakeCam(cam, 48, 0.04, 8); FXL.push({ kind: "money", pos: [-0.35, 2.4, 0.6], size: 0.5, t: ((f - 48) % 30) / 30 }); }
      break;
    }
    case "again": {
      A.push({ id: "lus", pos: [0.05, 0, 0.5], st: st(3, { face: f >= 105 ? "sly" : "smug", arms: f >= 100 ? "holdR" : "hip", prop: f >= 100 ? { ...SIGN, text: "YİNE SATILIK", size: 24 } : undefined, look: -0.2 }) });
      A.push({ id: "poi", pos: [-1.0, 0, -0.5], st: st(12, { face: f >= 120 ? "shock" : "happy", arms: "holdR", prop: DEED, look: 0.8 }) });
      cam = E.camAt(f, [{ f: 70, pos: [-0.9, 1.6, 5.2], look: [-0.1, 1.9, -2], fov: 50 }, { f: 143, pos: [-0.6, 1.5, 4.5], look: [-0.1, 1.8, -2], fov: 50 }]);
      dof = { focus: [0.9, 1.4, 0.5], amount: 3 };
      if (f >= 120) { overlay = stamp("BİR DAHA?!", stampIn(120), "#2a4c9a", 0.2, 120); FXL.push({ kind: "question", pos: [-1.0, 2.35, -0.5], size: 0.3 * pop(120) }); }
      break;
    }
    case "year": {
      flash = flashIn(144, 5) * 0.85;
      for (const [id, x, z, s] of [["par", -2.5, -2.5, 31], ["h1", 2.8, -5, 21], ["h3", -5.5, -7, 23]]) A.push({ id, pos: [x + (x > 0 ? -1 : 1) * 0.02 * (f - 144), 0, z], st: st(s, { face: "happy", arms: "hang", legs: "walk", phase: f / 14 }), flip: x > 0 });
      cam = E.camAt(f, [{ f: 144, pos: [3, 7, 20], look: [0, 16, -60], fov: 55 }, { f: 213, pos: [2, 5, 15], look: [0, 18, -60], fov: 55 }]);
      dof = { focus: [0, 16, -60], amount: 0 };
      overlay = f < 189 ? yearBadge("1925", pop(146, 8)) : nameCard("PARİS", "Kulenin bakımı dert");
      break;
    }
    case "news": {
      R.np.visible = true;
      const shock = f >= 285;
      A.push({ id: "par", pos: [NX, 0, 0.25], st: st(31, { face: shock ? "shock" : "think", arms: [[20, 55], [20, 55]], sweat: shock ? 1 : 0, look: shock ? 0 : -0.3 }) });
      cam = E.camAt(f, [{ f: 214, pos: [NX + 0.05, 1.45, 2.3], look: [NX, 1.4, 0.4], fov: 50 }, { f: 250, pos: [NX + 0.1, 1.6, 3.6], look: [NX, 1.55, 0.3], fov: 50 }, { f: 305, pos: [NX + 0.1, 1.65, 4.0], look: [NX, 1.6, 0.3], fov: 50 }]);
      dof = { focus: [NX, 1.4, 0.4], amount: 2 };
      if (shock) { overlay = invoice(X.easeOut(X.span(f, 285, 300))); shakeCam(cam, 285, 0.04, 8); }
      break;
    }
    case "fake": {
      light = "interior";
      const s = f >= 340;
      A.push({ id: "lus", pos: [DX + 0.15, 0, -0.75], st: st(3, { face: s ? "sly" : "smug", arms: "holdR", prop: { kind: "paper", hand: "r", stamp: f >= 379 }, look: 0.5 }) });
      cam = E.camAt(f, [{ f: 306, pos: [DX - 0.6, 1.9, 4.2], look: [DX - 0.4, 1.3, -1.6], fov: 50 }, { f: 401, pos: [DX + 0.1, 1.7, 3.3], look: [DX + 0.1, 1.3, -1.4], fov: 50 }]);
      dof = { focus: [DX + 0.1, 1.3, -0.9], amount: 2 };
      focusPt = [DX, 0, -1];
      if (s) overlay = stamp("SAHTE!", stampIn(340), "#c0261e", 0.2, 130);
      if (f >= 379) FXL.push({ kind: "sparkle", pos: [DX + 0.55, 1.75, -0.6], size: 0.3 * pop(379), t: ((f - 379) % 24) / 24 });
      break;
    }
    case "hotel": case "secret": {
      light = "interior";
      const sec = sh.name === "secret", wow = sec && f >= 502, hush = sec && f >= 549;
      for (const [id, x, s] of [["h1", -1.2, 21], ["poi", 0, 12], ["h3", 1.2, 23]]) A.push({ id, pos: [HX + x * 0.85, 0, -2.35], st: st(s, { face: hush ? "shock" : wow ? "wow" : "happy", arms: !hush && wow ? "cheer" : "hang", look: 0.6 }) });
      A.push({ id: "lus", pos: [HX + 1.25, 0, -0.35], flip: true, st: st(3, { face: hush ? "sly" : "talk", talk: hush ? 0 : E.talk(f, 410, 545), arms: hush ? "whisper" : sec ? "present" : "wave", look: -0.6 }) });
      if (!sec) {
        cam = E.camAt(f, [{ f: 402, pos: [HX + 0.2, 2.6, 6.2], look: [HX + 0.2, 1.5, -2], fov: 52 }, { f: 473, pos: [HX + 0.4, 2.2, 5.0], look: [HX + 0.35, 1.4, -1.5], fov: 52 }]);
        dof = { focus: [HX, 1.2, -1.5], amount: 1.5 };
        if (f >= 441) { overlay = nameCard("LÜKS OTEL", "Hurdacılara gizli toplantı"); FXL.push({ kind: "sparkle", pos: [HX, 3.0, -1.2], size: 0.4, t: ((f - 441) % 24) / 24 }); }
      } else {
        cam = E.camAt(f, [{ f: 474, pos: [HX + 1.0, 1.8, 3.8], look: [HX + 0.6, 1.4, -1.2], fov: 50 }, { f: 576, pos: [HX + 0.9, 1.7, 3.3], look: [HX + 0.6, 1.4, -1.2], fov: 50 }]);
        dof = { focus: [HX + 0.8, 1.3, -1.2], amount: 1.5 };
        if (wow && !hush) { overlay = stamp("HURDAYA!", stampIn(502), "#7a5a1a", 0.2, 130); FXL.push({ kind: "money", pos: [HX, 2.5, -2.3], size: 0.45, t: ((f - 502) % 30) / 30 }); }
        if (hush) { overlay = stamp("ŞŞŞT… SIR!", stampIn(549), "#6a3a8a", 0.2, 110); FXL.push({ kind: "exclaim", pos: [HX, 2.4, -2.3], size: 0.3 * pop(549) }); }
      }
      break;
    }
    case "pay": {
      light = "interior";
      const swap = f >= 610, reach = Math.sin(Math.PI * X.span(f, 598, 622));
      const arm = [[10, 4], [40 + 50 * reach, 40 + 40 * reach]];
      A.push({ id: "poi", pos: [HX - 0.55, 0, 0.4], st: st(12, { face: swap ? "happy" : "nervous", arms: arm, prop: swap ? DEED : BAG, look: 0.7 }) });
      A.push({ id: "lus", pos: [HX + 0.55, 0, 0.4], flip: true, st: st(3, { face: swap ? "grin" : "smug", arms: arm, prop: swap ? BAG : DEED, look: -0.7 }) });
      cam = E.camAt(f, [{ f: 577, pos: [HX, 1.7, 3.6], look: [HX, 1.3, 0.2], fov: 50 }, { f: 628, pos: [HX, 1.6, 3.1], look: [HX, 1.3, 0.2], fov: 50 }]);
      dof = { focus: [HX, 1.3, 0.4], amount: 2.5 };
      if (swap) FXL.push({ kind: "money", pos: [HX + 0.6, 2.3, 0.4], size: 0.4, t: ((f - 610) % 30) / 30 });
      break;
    }
    case "vanish": {
      light = "interior";
      const a = X.span(f, 632, 652), b = X.span(f, 652, 667), gone = f >= 669;
      const lx = HX + 0.0 - 2.4 * a, lz = -0.2 - 2.8 * b; // önce masanın önünden sola, sonra kapıya doğru
      if (!gone) A.push({ id: "lus", pos: [lx, 0, lz], flip: true, st: st(3, { face: "grin", arms: "holdR", legs: "walk", phase: f / 10, prop: BAG }) });
      A.push({ id: "poi", pos: [HX + 0.5, 0, 0.6], st: st(12, { face: gone ? "shock" : "happy", arms: "holdR", prop: DEED, look: gone ? -1 : -0.6 }) });
      if (f >= 667) FXL.push({ kind: "puff", pos: [HX - 2.4, 1.1, -3.0], size: 1.0, t: X.span(f, 667, 690) });
      if (gone) FXL.push({ kind: "question", pos: [HX + 0.5, 2.4, 0.6], size: 0.35 * pop(672) });
      cam = E.camAt(f, [{ f: 629, pos: [HX - 0.6, 1.9, 5.8], look: [HX - 0.75, 1.3, -1.6], fov: 52 }, { f: 693, pos: [HX - 0.6, 1.8, 5.4], look: [HX - 0.75, 1.3, -1.4], fov: 52 }]);
      dof = { focus: [HX - 1.0, 1.2, -1], amount: 1.2 };
      break;
    }
    case "police": case "no": {
      const no = sh.name === "no";
      const walk = no ? 1 : X.span(f, 694, 735);
      const px = PX - 3.6 + 2.6 * walk;
      A.push({ id: "poi", pos: [px, 0, 0.3], st: st(12, { face: no ? "nervous" : "determined", arms: "holdR", prop: DEED, legs: walk < 1 ? "walk" : "stand", phase: f / 12, headTilt: no ? 0.18 * Math.sin((f - 748) / 2.5) : undefined, look: 0.6 }) });
      A.push({ id: "pol", pos: [PX + 0.6, 0, -0.6], flip: true, st: st(41, { face: no ? "think" : "neutral", arms: "hip", look: -0.6 }) });
      cam = no ? { pos: [PX - 0.7, 1.7, 4.0], look: [PX - 0.6, 1.35, -0.3], fov: 50 } : E.camAt(f, [{ f: 694, pos: [PX - 1.9, 1.8, 6.8], look: [PX - 0.9, 2.3, -2], fov: 54 }, { f: 747, pos: [PX - 1.3, 1.8, 6.0], look: [PX - 0.6, 2.2, -2], fov: 54 }]);
      dof = { focus: [PX - 0.8, 1.3, 0], amount: 1.5 };
      if (!no && f >= 732) FXL.push({ kind: "question", pos: [px, 2.35, 0.3], size: 0.35 * pop(732) });
      if (no && f >= 751) overlay = stamp("HAYIR.", stampIn(751), "#c0261e", 0.2, 130);
      break;
    }
    case "shame": {
      A.push({ id: "poi", pos: [PX - 1.0, 0, 0.3], st: st(12, { face: "sad", arms: "holdR", prop: DEED, blush: X.span(f, 772, 782), sweat: 1, look: -0.4, headTilt: 0.12 }) });
      cam = E.camAt(f, [{ f: 769, pos: [PX - 0.95, 1.65, 2.5], look: [PX - 1.0, 1.5, 0.3], fov: 50 }, { f: 800, pos: [PX - 0.95, 1.6, 2.2], look: [PX - 1.0, 1.5, 0.3], fov: 50 }]);
      dof = { focus: [PX - 1.0, 1.5, 0.3], amount: 3 };
      if (f >= 781) overlay = stamp("UTANÇ!", stampIn(781), "#d0507a", 0.2, 120);
      break;
    }
    case "later": case "resell": {
      const res = sh.name === "resell";
      light = "golden";
      const walk = res ? 1 : X.span(f, 808, 870);
      const lx = 3.6 - 3.6 * walk;
      const up = res && f >= 897;
      A.push({ id: "lus", pos: [lx, 0, 0.5], flip: !res && walk < 1, st: st(3, { face: up ? "grin" : "smug", arms: "holdR", prop: { ...SIGN, text: up ? "YİNE SATILIK" : "SATILIK", size: up ? 24 : 30 }, legs: walk < 1 ? "walk" : "stand", phase: f / 12, look: res ? 0.3 : -0.4 }) });
      if (res && f >= 915) {
        const c = X.smooth(X.span(f, 915, 950));
        A.push({ id: "h1", pos: [-3.0 + 2.15 * c, 0, -0.4], st: st(21, { face: "wow", arms: "holdR", prop: BAG, legs: c < 1 ? "walk" : "stand", phase: f / 12, look: 0.6 }) });
        A.push({ id: "h2", pos: [3.1 - 2.05 * c, 0, -0.5], flip: true, st: st(22, { face: "happy", arms: "holdR", prop: BAG, legs: c < 1 ? "walk" : "stand", phase: f / 12, look: -0.6 }) });
      }
      cam = res ? E.camAt(f, [{ f: 876, pos: [0.3, 1.3, 5.4], look: [0.1, 3.0, -10], fov: 54 }, { f: 989, pos: [0.2, 1.35, 4.6], look: [0.1, 2.8, -10], fov: 54 }])
        : E.camAt(f, [{ f: 801, pos: [2.2, 1.7, 6.0], look: [1.6, 2.2, -6], fov: 54 }, { f: 875, pos: [0.6, 1.5, 5.6], look: [0.3, 2.6, -8], fov: 54 }]);
      dof = { focus: [lx, 1.3, 0.5], amount: 1, range: 20 };
      if (!res && f < 850) overlay = calendar("BİRKAÇ AY", "SONRA", pop(803, 7) * (1 - X.span(f, 844, 850)));
      if (up && f >= 909) { overlay = stamp("YİNE SATILIK!", stampIn(909), "#c0261e", 0.2, 115); FXL.push({ kind: "stars", pos: [0, 2.6, 0.4], size: 0.35, t: ((f - 909) % 30) / 30 }); }
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
