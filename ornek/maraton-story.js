// Arabayla Bitirilen Olimpiyat Maratonu (St. Louis, 1904) — cizgi-short hikâyesi (~33 sn)
export const meta = { fps: 30, frames: 1000 };

const SHOTS = [[0, "cover"], [2, "hook"], [86, "medal"], [158, "year"], [225, "heat"], [302, "ride"], [386, "break"],
  [460, "crowd"], [549, "truth"], [602, "apple"], [746, "dog"], [801, "count"], [888, "carried"]];
const END = 1000;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const SX = 300, AX = -300; // stadyum, elma ağacı (yol x=0 çevresi)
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
const stamp = (txt, p, col = "#c0261e", yy = 0.2, size = 120) => (g, w, h) => {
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
const medal = (p, crack) => (g, w) => { // altın madalya (sonra çatlar)
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2 + (crack ? 6 * k * Math.sin(crack * 40) : 0), 380 * k); g.scale(p, p); g.rotate(-0.05);
  g.fillStyle = "#2a4c9a"; g.beginPath(); g.moveTo(-90 * k, -260 * k); g.lineTo(-20 * k, -90 * k); g.lineTo(20 * k, -90 * k); g.lineTo(90 * k, -260 * k); g.closePath(); g.fill();
  g.fillStyle = "#c0262e"; g.fillRect(-20 * k, -260 * k, 40 * k, 170 * k);
  g.lineWidth = 14 * k; g.strokeStyle = "#1d1622"; g.fillStyle = "#f2c23a";
  g.beginPath(); g.arc(0, 40 * k, 150 * k, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = "#ffe68a"; g.beginPath(); g.arc(-40 * k, 0, 40 * k, 0, Math.PI * 2); g.fill();
  g.font = F(130, k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#1d1622"; g.fillText(crack ? "?" : "1", 0, 48 * k);
  if (crack) { g.strokeStyle = "#1d1622"; g.lineWidth = 8 * k; g.beginPath(); g.moveTo(-60 * k, -80 * k); g.lineTo(-10 * k, 20 * k); g.lineTo(-40 * k, 60 * k); g.lineTo(10 * k, 170 * k); g.stroke(); }
  g.restore();
};
const thermo = (p) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 420 * k); g.scale(p, p); g.rotate(0.04);
  g.fillStyle = "rgba(255,255,255,.95)"; g.strokeStyle = "#1d1622"; g.lineWidth = 10 * k;
  g.beginPath(); g.roundRect(-300 * k, -200 * k, 600 * k, 360 * k, 34 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.roundRect(-230 * k, -150 * k, 60 * k, 220 * k, 30 * k); g.fill(); g.stroke();
  g.fillStyle = "#e0402a"; g.beginPath(); g.arc(-200 * k, 90 * k, 50 * k, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillRect(-215 * k, -120 * k, 30 * k, 190 * k);
  g.font = F(170, k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#e0402a"; g.fillText("32°", 90 * k, -10 * k);
  g.restore();
};
const board = (p, done) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 400 * k); g.scale(p, p); g.rotate(0.03);
  g.fillStyle = "#2b3a2e"; g.strokeStyle = "#7a5a1a"; g.lineWidth = 16 * k;
  g.beginPath(); g.roundRect(-400 * k, -170 * k, 800 * k, 340 * k, 18 * k); g.fill(); g.stroke();
  g.font = F(84, k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#f4f1e6";
  g.fillText("BAŞLAYAN: 32", 0, -62 * k);
  if (done) { g.fillStyle = "#ffe14a"; g.fillText("BİTİREN: 14", 0, 66 * k); }
  g.restore();
};
const both = (...fs) => (g, w, h) => fs.forEach((fn) => fn && fn(g, w, h));

function makeCar(E) { // üstü açık eski araba, +x yönüne gider
  const g = E.group(null, [0, 0, 0]);
  const red = E.mat("#b8262e"), blk = E.mat("#22252c"), brass = E.mat("#e8c45a");
  E.box(2.6, 0.45, 1.25, red, [0, 0.45, 0], { parent: g });
  E.box(0.8, 0.45, 1.1, red, [1.25, 0.75, 0], { parent: g });        // motor kaputu
  E.box(0.9, 0.5, 0.12, E.mat("#5a3a22"), [-0.75, 0.85, -0.5], { parent: g }); // arka koltuk sırtı (arkada)
  E.box(0.5, 0.3, 0.1, blk, [0.35, 0.85, -0.5], { parent: g });
  E.cyl(0.18, 0.18, 0.05, brass, [1.7, 0.95, 0.38], { parent: g, center: true, rot: [0, 0, Math.PI / 2] }); // far
  E.cyl(0.18, 0.18, 0.05, brass, [1.7, 0.95, -0.38], { parent: g, center: true, rot: [0, 0, Math.PI / 2] });
  E.cyl(0.03, 0.03, 0.3, blk, [0.75, 0.9, 0.0], { parent: g, seg: 6 }); // direksiyon
  E.cyl(0.14, 0.14, 0.04, blk, [0.75, 1.2, 0.0], { parent: g, center: true, rot: [0, 0, Math.PI / 2.4] });
  const wheels = [];
  for (const [x, z] of [[-0.9, 0.68], [0.95, 0.68], [-0.9, -0.68], [0.95, -0.68]]) {
    const wg = E.group(g, [x, 0.42, z]);
    E.cyl(0.42, 0.42, 0.14, blk, [0, 0, 0], { parent: wg, center: true, rot: [Math.PI / 2, 0, 0], seg: 18 });
    E.box(0.7, 0.07, 0.16, E.mat("#e8dcc0"), [0, 0, 0], { parent: wg, center: true });
    E.box(0.07, 0.7, 0.16, E.mat("#e8dcc0"), [0, 0, 0], { parent: wg, center: true });
    wheels.push(wg);
  }
  return { g, wheels };
}
function makeDog(E) {
  const g = E.group(null, [0, 0, 0]), b = E.mat("#a8743a"), d = E.mat("#5a3a22"), wh = E.mat("#ffffff"), bl = E.mat("#1d1622");
  E.sphere(0.32, b, [0, 0.55, 0], { parent: g, scale: [1.5, 0.85, 0.8] });
  const head = E.group(g, [0.5, 0.82, 0]);
  E.sphere(0.24, b, [0, 0, 0], { parent: head });
  E.sphere(0.12, d, [0.22, -0.06, 0], { parent: head, scale: [1.3, 0.8, 0.9] }); // burun
  E.sphere(0.05, bl, [0.37, -0.03, 0], { parent: head });
  for (const z of [0.1, -0.1]) { E.sphere(0.065, wh, [0.15, 0.09, z * 1.4], { parent: head }); E.sphere(0.035, bl, [0.2, 0.1, z * 1.5], { parent: head }); }
  E.sphere(0.06, wh, [0.12, 0.08, 0.2], { parent: head }); E.sphere(0.032, bl, [0.17, 0.08, 0.235], { parent: head }); // kameraya bakan göz
  for (const z of [0.16, -0.16]) E.box(0.1, 0.22, 0.05, d, [-0.06, 0.12, z], { parent: head, rot: [0, 0, 0.5] });
  const legs = [];
  for (const [x, z] of [[0.28, 0.14], [0.28, -0.14], [-0.28, 0.14], [-0.28, -0.14]]) { const lg = E.group(g, [x, 0.5, z]); E.box(0.09, 0.5, 0.09, b, [0, -0.5, 0], { parent: lg }); legs.push(lg); }
  const tail = E.group(g, [-0.45, 0.7, 0]); E.box(0.06, 0.35, 0.06, b, [0, 0, 0], { parent: tail, rot: [0, 0, 0.9] });
  return { g, legs, tail, head };
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#a8b860"), 1800, 0.2);
  S.clouds({ n: 6, z: -150, y: 50 });
  S.hills({ col: "#9aab5a" });

  // ================= TOZLU YOL (x=0) =================
  E.plane(260, 6, E.mat("#ffffff", { map: T.dirt("#d2b27a") }), [0, 0.03, 0], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  for (let i = -10; i <= 10; i++) S.tree(i * 12 + 3, -7 - (i % 3) * 2, { type: i % 2 ? "round" : "pine", s: 1.1, col: "#6f8f3a" });
  S.fence(-100, 100, -3.6, {});
  S.signpost(14, -2.6, "STADYUM →", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", w: 1.8, h: 1.5 });
  R.car = makeCar(E);
  R.smoke = null;

  // ================= STADYUM (SX) =================
  E.plane(80, 10, E.mat("#ffffff", { map: T.dirt("#c46a4a") }), [SX, 0.03, 0], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  const stand = E.mat("#ffffff", { map: T.wallpaper("#e8dcc0", "#d9a878", "dots") });
  for (let t = 0; t < 4; t++) E.box(60, 1.0, 1.6, t % 2 ? E.mat("#c9b48a") : stand, [SX, t * 1.0, -6.5 - t * 1.6]);
  for (let i = -5; i <= 5; i++) { const c = ["#c0262e", "#2a4c9a", "#f2c23a", "#3f8a4a"][(i + 8) % 4]; E.cyl(0.05, 0.05, 3, E.mat("#6b4428"), [SX + i * 5, 4, -12.6], { seg: 6 }); E.box(1.2, 0.7, 0.03, E.mat(c), [SX + i * 5 + 0.6, 6.3, -12.6]); }
  // bitiş çizgisi + pankart
  E.plane(0.3, 10, E.mat("#ffffff"), [SX, 0.045, 0], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  for (const x of [-2.1, 2.1]) E.cyl(0.07, 0.07, 3.4, E.mat("#6b4428"), [SX + x, 0, -0.1], { seg: 8 });
  E.label(T.sign("FİNİŞ", { bg: "#fffbe8", fg: "#c0261e", border: "#1d1622", size: 150 }), 4.0, 0.8, [SX, 3.0, 0]);
  R.tape = E.box(0.03, 0.06, 6.0, E.mat("#ffffff"), [SX, 1.2, 0], { center: true });

  // ================= ELMA AĞACI (AX) =================
  E.plane(30, 6, E.mat("#ffffff", { map: T.dirt("#d2b27a") }), [AX, 0.03, 0.4], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  const tr = E.group(null, [AX - 0.6, 0, -1.6]);
  E.cyl(0.22, 0.3, 2.4, E.mat("#6b4428"), [0, 0, 0], { parent: tr, seg: 10 });
  E.sphere(1.6, E.mat("#4f8e3f"), [0, 3.2, 0], { parent: tr, scale: [1.2, 0.9, 1] });
  for (const [x, y, z] of [[-0.8, 2.7, 1.0], [0.6, 3.0, 1.2], [1.1, 2.6, 0.6], [-0.2, 2.5, 1.4], [0.3, 3.7, 1.0]]) E.sphere(0.13, E.mat("#d8342a"), [x, y, z], { parent: tr });
  R.gapple = E.sphere(0.12, E.mat("#9a4a22"), [AX + 0.35, 0.12, 0.75]);
  for (const [x, z] of [[-0.9, 0.5], [1.4, -0.3]]) E.sphere(0.12, E.mat("#8a6a2a"), [AX + x, 0.12, z]);
  R.apple = E.sphere(0.12, E.mat("#9a4a22"), [AX, 1, 0]);
  for (let i = -3; i <= 3; i++) if (i) S.tree(AX + i * 9, -6, { type: "round", s: 1.0, col: "#6f8f3a" });
  R.dog = makeDog(E);

  // çelenk (defne halkası)
  R.wreath = E.group(null, [0, 0, 0]);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; E.sphere(0.075, E.mat("#3f8a3a"), [Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3], { parent: R.wreath, scale: [1.4, 0.8, 0.9] }); }

  // ================= OYUNCULAR =================
  E.actor("lorz", { skin: "#f2d2b0", shirt: "#ffffff", pants: "#2a4c9a", hair: "part", hairCol: "#5a3a22", seed: 3 });
  E.actor("drv", { skin: "#efc8a0", jacket: "#5a4a3a", shirt: "#f4efe4", pants: "#3a3a40", hat: "cap", hatCol: "#3a3a40", glasses: true, moustache: "#3a2a20", seed: 9 });
  E.actor("carv", { skin: "#d9a878", shirt: "#f4efe4", pants: "#7a5a34", hat: "beret", hatCol: "#c0262e", moustache: "#2a1d18", seed: 12 });
  E.actor("tau", { skin: "#8d5a3b", shirt: "#f2c23a", pants: "#3a3a40", hair: "short", hairCol: "#1d1622", seed: 14 });
  E.actor("hicks", { skin: "#f6dcc0", shirt: "#d9e3f0", pants: "#c0262e", hair: "short", hairCol: "#8a5a34", seed: 16 });
  E.actor("yrd1", { skin: "#efc8a0", jacket: "#2b2633", shirt: "#ffffff", pants: "#2b2633", hat: "bowler", hatCol: "#2b2633", moustache: "#3a2a20", seed: 21 });
  E.actor("yrd2", { skin: "#f2d2b0", jacket: "#5a6b8a", shirt: "#ffffff", pants: "#2b2633", hat: "bowler", hatCol: "#5a6b8a", seed: 22 });
  E.actor("lady", { skin: "#f6dcc0", dress: "#f3d6d9", hair: "bun", hairCol: "#6a4a30", hat: "fedora", hatCol: "#f4efe4", hatBand: "#c0262e", seed: 31 });
  const cols = ["#3f6fb5", "#c0262e", "#3f8a4a", "#f2a33a", "#6a4a8a", "#2b2633"];
  for (let i = 0; i < 6; i++) E.actor("c" + i, { skin: ["#f2d2b0", "#e8b890", "#f6dcc0", "#d9a878", "#efc8a0", "#c98f66"][i], jacket: cols[i], shirt: "#ffffff", pants: "#3a3a40", hat: ["fedora", "bowler", "cap", "tophat", "beret", "bowler"][i], moustache: i % 2 ? "#3a2a20" : undefined, seed: 40 + i });
  for (let i = 0; i < 4; i++) E.actor("r" + i, { skin: ["#f2d2b0", "#e8b890", "#f6dcc0", "#d9a878"][i], shirt: ["#ffffff", "#f3d6d9", "#cfe0c8", "#f5e6a8"][i], pants: ["#3a3a40", "#2a4c9a", "#7a2a3a", "#3f6f6a"][i], hair: "short", hairCol: "#3a2a20", seed: 50 + i });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => Math.max(0.001, X.back(X.span(f, f0, f0 + n)));
  const stampIn = (f0) => 1 + 0.2 * (1 - X.easeOut(X.span(f, f0, f0 + 6)));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  R.car.g.visible = false; R.dog.g.visible = false; R.apple.visible = false; R.wreath.visible = false; R.tape.visible = true;
  const carAt = (x, z, dist) => { R.car.g.visible = true; R.car.g.position.set(x, 0, z); R.car.wheels.forEach((w) => (w.rotation.z = -dist / 0.42)); };
  const inCar = (x, z, o = {}) => { // arka koltukta Lorz, önde şoför
    A.push({ id: "drv", pos: [x + 0.35, 0.35, z + 0.1], st: st(9, { face: o.drvFace || "neutral", arms: "reach", legs: "sit" }) });
    A.push({ id: "lorz", pos: [x - 0.7, 0.4, z + 0.15], st: st(3, { face: o.face || "happy", arms: o.arms || "wave", legs: "sit", look: o.look ?? 0.3, sweat: o.sweat || 0 }) });
  };
  const runners = (x0, n, z0, phase = 0) => { for (let i = 0; i < n; i++) A.push({ id: "r" + i, pos: [x0 - i * 1.1, 0, z0 - (i % 2) * 0.6], st: st(50 + i, { face: "nervous", arms: "hang", legs: "run", phase: f / 8 + i * 0.3, sweat: 1 }) }); };

  switch (sh.name) {
    case "cover": {
      carAt(0.2, 0.4, 0);
      inCar(0.2, 0.4, { face: "grin", arms: "wave", look: 0.5 });
      cam = { pos: [-0.55, 1.45, 4.0], look: [-0.4, 1.55, 0.4], fov: 52 };
      dof = { focus: [-0.5, 1.4, 0.5], amount: 3 };
      FXL.push({ kind: "dust", pos: [-1.5, 0.4, 0.2], size: 0.8, t: 0.3 }, { kind: "stars", pos: [-1.0, 2.25, 0.6], size: 0.28, t: 0.15 }, { kind: "exclaim", pos: [0.1, 2.3, 0.6], size: 0.26 });
      overlay = coverTitle(["MARATONU", "ARABAYLA BİTİRDİ!"], 2);
      break;
    }
    case "hook": {
      const x = SX - 5.6 + 0.05 * (f - 2);
      carAt(x, 0.6, 0.05 * (f - 2));
      inCar(x, 0.6, { face: f >= 62 ? "grin" : "happy", arms: "wave", look: 0.6 });
      cam = E.camAt(f, [{ f: 2, pos: [SX - 4.5, 1.6, 6.2], look: [SX - 4.5, 1.5, -1], fov: 52 }, { f: 85, pos: [SX - 2.8, 1.6, 5.6], look: [SX - 2.0, 1.6, -1], fov: 52 }]);
      dof = { focus: [x, 1.2, 0.6], amount: 1.5 };
      FXL.push({ kind: "dust", pos: [x - 1.6, 0.35, 0.6], size: 0.7, t: ((f - 2) % 20) / 20 });
      if (f >= 62) overlay = stamp("ARABAYLA?!", stampIn(62), "#c0261e", 0.2, 120);
      break;
    }
    case "medal": {
      A.push({ id: "lorz", pos: [SX + 1.2, 0, 0.8], st: st(3, { face: f >= 128 ? "nervous" : "grin", arms: f >= 128 ? "shrug" : "cheer", look: 0.2, sweat: f >= 128 ? 1 : 0 }) });
      cam = E.camAt(f, [{ f: 86, pos: [SX + 1.3, 1.6, 4.4], look: [SX + 1.2, 1.7, 0.4], fov: 50 }, { f: 157, pos: [SX + 1.3, 1.6, 3.8], look: [SX + 1.2, 1.7, 0.4], fov: 50 }]);
      dof = { focus: [SX + 1.2, 1.5, 0.8], amount: 3 };
      if (f >= 106) overlay = medal(pop(106, 8), f >= 128 ? X.span(f, 128, 140) + 0.01 : 0);
      break;
    }
    case "year": {
      flash = flashIn(158, 5) * 0.85;
      runners(4 + 0.08 * (f - 158), 4, -0.4);
      A.push({ id: "carv", pos: [4.4 + 0.08 * (f - 158), 0, 0.5], st: st(12, { face: "determined", arms: "hang", legs: "run", phase: f / 8 }) });
      A.push({ id: "hicks", pos: [0.8 + 0.08 * (f - 158), 0, 0.3], st: st(16, { face: "determined", arms: "hang", legs: "run", phase: f / 8 + 0.5 }) });
      cam = E.camAt(f, [{ f: 158, pos: [6, 5.5, 14], look: [4, 1, -2], fov: 52 }, { f: 224, pos: [9, 4, 11], look: [7, 1, -1], fov: 52 }]);
      dof = { focus: [6, 1, 0], amount: 0 };
      overlay = f < 199 ? yearBadge("1904", pop(160, 8)) : nameCard("ST. LOUIS, AMERİKA", "Olimpiyat maratonu");
      break;
    }
    case "heat": {
      light = "golden";
      const bx = 20 + 0.07 * (f - 225);
      runners(bx, 4, -0.2);
      A.push({ id: "lorz", pos: [bx + 1.1, 0, 0.6], st: st(3, { face: "sad", arms: "hang", legs: "run", phase: f / 9, sweat: 1 }) });
      cam = E.camAt(f, [{ f: 225, pos: [bx - 0.8, 1.7, 6.0], look: [bx - 0.8, 1.5, -1], fov: 52 }, { f: 301, pos: [bx + 0.3, 1.6, 5.4], look: [bx + 0.3, 1.4, -1], fov: 52 }]);
      dof = { focus: [bx, 1.2, 0], amount: 1.5 };
      if (f >= 235 && f < 271) overlay = thermo(pop(235, 8));
      if (f >= 271) for (let i = 0; i < 4; i++) FXL.push({ kind: "dust", pos: [bx - i * 1.1 - 0.3, 0.5 + (i % 2) * 0.4, 0.4], size: 1.2, t: ((f - 271 + i * 7) % 28) / 28 });
      break;
    }
    case "ride": {
      light = "golden";
      const lx = 40; // Lorz durur; araba arkadan gelir
      const cx = lx - 10 + 10 * X.easeOut(X.span(f, 302, 345)) - 0.25;
      const step = X.smooth(X.span(f, 350, 362)), seated = f >= 362;
      carAt(cx, -0.4, 10 * X.easeOut(X.span(f, 302, 345)));
      A.push({ id: "drv", pos: [cx + 0.35, 0.35, -0.3], st: st(9, { face: "neutral", arms: "reach", legs: "sit" }) });
      if (!seated) A.push({ id: "lorz", pos: [lx + 0.6 - 1.4 * step, 0, 0.9 - 0.5 * step], st: st(3, { face: f >= 331 ? "sad" : "nervous", arms: f >= 345 ? "point" : "hang", legs: step > 0 && step < 1 ? "walk" : "stand", phase: f / 10, sweat: 1, look: -0.6 }), flip: true });
      else A.push({ id: "lorz", pos: [cx - 0.7, 0.4, -0.25], st: st(3, { face: "grin", arms: "wave", legs: "sit", look: 0.4 }) });
      if (f >= 360 && f < 372) FXL.push({ kind: "puff", pos: [cx - 0.6, 1.0, 0.2], size: 0.6, t: X.span(f, 360, 372) });
      cam = E.camAt(f, [{ f: 302, pos: [lx + 0.6, 1.6, 4.4], look: [lx + 0.4, 1.4, 0.6], fov: 50 }, { f: 345, pos: [lx - 0.2, 1.8, 5.6], look: [lx - 0.4, 1.3, 0], fov: 52 }, { f: 385, pos: [lx - 0.4, 1.7, 5.2], look: [lx - 0.5, 1.3, 0], fov: 52 }]);
      dof = { focus: [lx - 0.3, 1.2, 0.2], amount: 1.5 };
      if (f >= 331 && f < 345) FXL.push({ kind: "sweat", pos: [lx + 0.9, 2.1, 0.9], size: 0.25, t: ((f - 331) % 20) / 20 });
      break;
    }
    case "break": {
      const d = 9 * X.easeOut(X.span(f, 386, 396)) + 6 * X.easeOut(X.span(f, 396, 405)) * 0.35; // bozulunca yavaşlar ve durur
      const cx = 80 + d;
      const out = f >= 417, run = X.span(f, 418, 459);
      carAt(cx, -0.4, d);
      A.push({ id: "drv", pos: [cx + 0.35, 0.35, -0.3], st: st(9, { face: f >= 396 ? "shock" : "neutral", arms: f >= 396 ? "up" : "reach", legs: "sit" }) });
      if (!out) A.push({ id: "lorz", pos: [cx - 0.7, 0.4, -0.25], st: st(3, { face: f >= 396 ? "shock" : "happy", arms: "hang", legs: "sit", look: 0.5 }) });
      else A.push({ id: "lorz", pos: [cx + 0.3 + 4.0 * run, 0, 0.9], st: st(3, { face: "determined", arms: "hang", legs: "run", phase: f / 7 }) });
      if (f >= 396) FXL.push({ kind: "puff", pos: [cx + 1.3, 1.4 + 0.4 * (((f - 396) % 24) / 24), -0.4], size: 0.9, t: ((f - 396) % 24) / 24 });
      if (f >= 396 && f < 420) FXL.push({ kind: "exclaim", pos: [cx + 0.4, 2.2, -0.3], size: 0.3 * pop(396) });
      const lzx = out ? cx + 0.3 + 4.0 * run : cx - 0.7, mid = (cx + 0.3 + lzx) / 2;
      cam = { pos: [mid - 0.2, 1.8, 6.0 + 0.6 * run], look: [mid, 1.3, -0.2], fov: 52 };
      dof = { focus: [cx + 0.5, 1.2, 0], amount: 1.2 };
      break;
    }
    case "crowd": {
      const cross = X.span(f, 460, 476), lx = SX - 3 + 3.4 * cross;
      R.tape.visible = f < 470;
      for (let i = 0; i < 6; i++) A.push({ id: "c" + i, pos: [SX - 2.6 + i * 1.0, 0, -3.6 - (i % 2) * 0.5], st: st(40 + i, { face: f >= 477 ? "laugh" : "happy", arms: f >= 477 ? (i % 2 ? "cheer" : "up") : "hang", bob: f >= 477 ? 0.06 * Math.abs(Math.sin(f / 4 + i)) : 0, look: 0.2 }) });
      A.push({ id: "lorz", pos: [lx, 0, 0.6], st: st(3, { face: "grin", arms: f >= 476 ? "cheer" : "hang", legs: f < 476 ? "run" : "stand", phase: f / 7 }) });
      const give = X.smooth(X.span(f, 498, 513));
      A.push({ id: "lady", pos: [SX + 1.25, 0, 0.3], flip: true, st: st(31, { face: "happy", arms: give > 0 && f < 520 ? [[10, 4], [60 + 70 * give, 70]] : "hang", look: -0.6 }) });
      const onHead = f >= 513;
      R.wreath.visible = f >= 498;
      if (onHead) R.wreath.position.set(SX + 0.4, 1.84, 0.6);
      else R.wreath.position.set(SX + 1.0 - 0.6 * give, 1.45 + 0.39 * give, 0.4 + 0.2 * give);
      cam = E.camAt(f, [{ f: 460, pos: [SX - 1.0, 1.9, 6.4], look: [SX - 0.4, 1.6, -1], fov: 54 }, { f: 500, pos: [SX + 0.6, 1.8, 4.6], look: [SX + 0.6, 1.6, 0], fov: 52 }, { f: 548, pos: [SX + 0.6, 1.75, 4.0], look: [SX + 0.6, 1.6, 0], fov: 52 }]);
      dof = { focus: [SX + 0.5, 1.4, 0.5], amount: 2 };
      if (onHead) FXL.push({ kind: "sparkle", pos: [SX + 0.4, 2.15, 0.6], size: 0.3, t: ((f - 513) % 24) / 24 });
      break;
    }
    case "truth": {
      R.tape.visible = false;
      R.wreath.visible = true; R.wreath.position.set(SX + 0.4, 1.84, 0.6);
      A.push({ id: "lorz", pos: [SX + 0.4, 0, 0.6], st: st(3, { face: f >= 573 ? "nervous" : "grin", arms: f >= 573 ? "shrug" : "cheer", sweat: f >= 573 ? 1 : 0, blush: f >= 573 ? 0.8 : 0, look: 0.3 }) });
      A.push({ id: "drv", pos: [SX + 1.4, 0, -0.2], flip: true, st: st(9, { face: "talk", talk: E.talk(f, 555, 572), arms: f >= 561 ? "point" : "hang", look: -0.7 }) });
      for (let i = 0; i < 3; i++) A.push({ id: "c" + i, pos: [SX - 1.0 + i * 0.9, 0, -2.6 - (i % 2) * 0.4], st: st(40 + i, { face: f >= 573 ? "angry" : "think", arms: f >= 573 ? "point" : "hang", look: 0.5 }) });
      cam = E.camAt(f, [{ f: 549, pos: [SX + 0.6, 1.8, 4.8], look: [SX + 0.6, 1.5, -0.5], fov: 52 }, { f: 601, pos: [SX + 0.5, 1.7, 4.2], look: [SX + 0.5, 1.5, -0.5], fov: 52 }]);
      dof = { focus: [SX + 0.5, 1.4, 0.3], amount: 2 };
      if (f >= 573) { overlay = stamp("HİLE!", stampIn(573), "#c0261e", 0.2, 140); shakeCam(cam, 573, 0.04, 8); }
      break;
    }
    case "apple": {
      const run = X.span(f, 602, 640), sit = f >= 646, sleep = f >= 679;
      const ax = AX - 1.9 + 1.7 * run;
      if (!sit) A.push({ id: "carv", pos: [ax, 0, 0.5], st: st(12, { face: f >= 626 ? "happy" : "determined", arms: "hang", legs: f < 640 ? "run" : "stand", phase: f / 8, look: -0.5 }) });
      else A.push({ id: "carv", pos: [AX - 0.2, 0, 0.5], st: st(12, { face: sleep ? "sleep" : f >= 662 ? "grin" : "happy", talk: !sleep && f >= 662 ? 0.5 + 0.5 * Math.sin(f / 2) : 0, arms: sleep ? "hang" : "holdR", legs: "sit", tilt: sleep ? 0.2 : 0, blink: sleep ? 1 : E.blink(f, 12) }) });
      R.gapple.visible = !sit;
      if (sit && !sleep) { R.apple.visible = true; R.apple.position.set(AX + 0.16, 0.98, 0.65); R.apple.scale.setScalar(f >= 670 ? 0.6 : 1); }
      if (sleep) FXL.push({ kind: "zzz", pos: [AX + 0.1, 1.7, 0.5], size: 0.35, t: ((f - 679) % 40) / 40 });
      cam = E.camAt(f, [{ f: 602, pos: [AX - 1.2, 1.7, 5.4], look: [AX - 1.0, 1.4, -0.5], fov: 52 }, { f: 660, pos: [AX - 0.1, 1.35, 3.6], look: [AX - 0.1, 1.2, 0.2], fov: 50 }, { f: 745, pos: [AX - 0.1, 1.4, 3.3], look: [AX - 0.1, 1.2, 0.2], fov: 50 }]);
      dof = { focus: [AX - 0.1, 1.0, 0.5], amount: 2 };
      if (f >= 711) overlay = stamp("YİNE DE 4.!", stampIn(711), "#2f7a3a", 0.2, 120);
      break;
    }
    case "dog": {
      const tx = 140 + 0.11 * (f - 746);
      A.push({ id: "tau", pos: [tx, 0, 0.5], st: st(14, { face: "scared", arms: "up", legs: "run", phase: f / 5, sweat: 1, look: -0.8 }) });
      R.dog.g.visible = true; const dx = tx - 2.0 + 0.25 * Math.sin(f / 9);
      R.dog.g.position.set(dx, Math.abs(Math.sin(f / 3)) * 0.08, 0.6);
      R.dog.legs.forEach((l, i) => (l.rotation.z = 0.6 * Math.sin(f / 2.2 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0))));
      R.dog.tail.rotation.z = 0.5 * Math.sin(f / 2);
      cam = E.camAt(f, [{ f: 746, pos: [tx - 1.0, 1.4, 5.0], look: [tx - 1.0, 1.1, 0], fov: 52 }, { f: 800, pos: [tx - 1.0, 1.4, 5.0], look: [tx - 1.0, 1.1, 0], fov: 52 }]);
      cam = { ...cam, pos: [tx - 1.0, 1.4, 6.0], look: [tx - 1.0, 1.1, 0] };
      dof = { focus: [tx - 1, 1.0, 0.5], amount: 1 };
      if (f >= 768) FXL.push({ kind: "anger", pos: [dx + 0.5, 1.4, 0.6], size: 0.28, t: ((f - 768) % 20) / 20 }, { kind: "lines", pos: [tx - 0.6, 1.2, 0.5], size: 0.5, t: ((f - 768) % 12) / 12 });
      break;
    }
    case "count": {
      R.tape.visible = false;
      for (let i = 0; i < 4; i++) A.push({ id: "r" + i, pos: [SX + 3.5 + i * 0.9, 0, -0.5 - (i % 2) * 0.5], st: st(50 + i, { face: i % 2 ? "sleep" : "sad", arms: "hang", legs: "sit", sweat: 1, blink: i % 2 ? 1 : E.blink(f, 50 + i) }) });
      cam = E.camAt(f, [{ f: 801, pos: [SX + 4.8, 2.4, 6.4], look: [SX + 4.8, 1.6, -2], fov: 52 }, { f: 887, pos: [SX + 4.8, 2.0, 5.4], look: [SX + 4.8, 1.3, -1], fov: 52 }]);
      dof = { focus: [SX + 4.8, 1.0, -0.6], amount: 1.5 };
      overlay = board(pop(803, 8), f >= 849);
      if (f >= 849) FXL.push({ kind: "exclaim", pos: [SX + 4.8, 2.0, -0.6], size: 0.3 * pop(849) });
      break;
    }
    case "carried": {
      const x = SX - 1.1 + 0.035 * (f - 888);
      R.tape.visible = x < SX - 0.05;
      const ph = f / 12;
      A.push({ id: "yrd1", pos: [x - 0.6, 0, 0.4], st: st(21, { face: "determined", arms: [[10, 4], [75, 85]], legs: "walk", phase: ph }) });
      A.push({ id: "hicks", pos: [x, 0.28, 0.45], st: st(16, { face: "sleep", arms: "up", legs: "stand", blink: 1, tilt: 0.15, sweat: 1 }) });
      A.push({ id: "yrd2", pos: [x + 0.6, 0, 0.4], flip: true, st: st(22, { face: "nervous", arms: [[10, 4], [75, 85]], legs: "walk", phase: ph + 0.5, sweat: 1 }) });
      for (let i = 0; i < 3; i++) A.push({ id: "c" + (i + 3), pos: [SX - 1.6 + i * 1.2, 0, -3.4 - (i % 2) * 0.4], st: st(43 + i, { face: f >= 912 ? "wow" : "think", arms: f >= 912 ? "cheer" : "hang" }) });
      cam = { pos: [x - 0.2, 1.7, 5.2 - 0.004 * (f - 888)], look: [x - 0.1, 1.5, -0.5], fov: 52 };
      dof = { focus: [x, 1.4, 0.4], amount: 1.5 };
      if (f >= 940) overlay = stamp("KAZANDI!?", stampIn(940), "#c0261e", 0.2, 130);
      if (f >= 912) FXL.push({ kind: "stars", pos: [x, 2.5, 0.45], size: 0.3, t: ((f - 912) % 30) / 30 });
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
