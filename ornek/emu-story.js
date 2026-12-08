// Büyük Emu Savaşı — cizgi-short hikâyesi (~33 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [74, "lost"], [113, "year"], [163, "herd"], [193, "eat"], [266, "gov"], [312, "soldiers"],
  [372, "ammo"], [431, "scatter"], [545, "chase"], [605, "faster"], [662, "commander"], [710, "tank"], [763, "retreat"],
  [806, "parliament"], [924, "answer"], [956, "medal"]];
const END = 998;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const CX = 600, OX = -300, PX = 300; // çalılık/yol, ofis, meclis (tarla = 0)
let R = {};

// ---------- emu (3B, basit şekiller; +x yönüne bakar) ----------
function makeEmu(E, s = 1) {
  const g = E.group(null), body = E.group(g); body.scale.setScalar(s);
  const fur = E.mat("#5b4636"), furD = E.mat("#47362a"), neckM = E.mat("#8592ad"), headM = E.mat("#6f7c98"), beakM = E.mat("#3a3630"), legM = E.mat("#8a7a66");
  const white = E.mat("#ffffff"), ink = E.mat("#1d1622");
  const torso = E.group(body);
  E.sphere(0.4, fur, [0, 1.0, 0], { parent: torso, scale: [1.3, 0.9, 0.95] });
  for (const [x, y, z, r] of [[-0.15, 1.28, 0.1, 0.17], [0.12, 1.3, -0.08, 0.15], [-0.3, 1.2, -0.15, 0.16], [-0.05, 1.25, 0.22, 0.13], [-0.52, 1.06, 0, 0.2]]) E.sphere(r, furD, [x, y, z], { parent: torso });
  const headG = E.group(torso, [0.33, 1.12, 0]);
  E.cyl(0.055, 0.085, 0.62, neckM, [0, 0, 0], { parent: headG, rot: [0, 0, -0.2], seg: 10 });
  const hc = [0.16, 0.7, 0];
  E.sphere(0.15, headM, hc, { parent: headG });
  E.sphere(0.065, furD, [0.08, 0.83, 0], { parent: headG, scale: [1.4, 0.7, 1] }); // tepe tüyü
  E.cone(0.06, 0.18, beakM, [0.29, 0.66, 0], { parent: headG, rot: [0, 0, -Math.PI / 2], seg: 8 });
  for (const zs of [-1, 1]) {
    const d = [0.62, 0.3, 0.72 * zs];
    E.sphere(0.068, white, [hc[0] + 0.125 * d[0], hc[1] + 0.125 * d[1], 0.125 * d[2]], { parent: headG });
    E.sphere(0.036, ink, [hc[0] + 0.177 * d[0], hc[1] + 0.177 * d[1], 0.177 * d[2]], { parent: headG });
  }
  const legs = [-0.14, 0.14].map((z) => {
    const l = E.group(body, [0.02, 0.8, z]);
    E.cyl(0.04, 0.065, 0.8, legM, [0, -0.8, 0], { parent: l, seg: 8 });
    E.box(0.26, 0.05, 0.15, legM, [0.08, -0.8, 0], { parent: l });
    return l;
  });
  // madalya (sadece final)
  const medal = E.group(torso, [0.47, 1.05, 0]);
  E.box(0.03, 0.36, 0.05, E.mat("#b8262e"), [0, 0.02, -0.07], { parent: medal, rot: [0.5, 0, 0] });
  E.box(0.03, 0.36, 0.05, E.mat("#2f5fb5"), [0, 0.02, 0.07], { parent: medal, rot: [-0.5, 0, 0] });
  E.cyl(0.11, 0.11, 0.03, E.mat("#f2c23a", { emissive: "#c99a1a", glow: 0.5 }), [0.03, 0, 0], { parent: medal, rot: [0, 0, Math.PI / 2], center: true, seg: 20 });
  E.cyl(0.07, 0.07, 0.035, E.mat("#ffe27a", { emissive: "#e8b82a", glow: 0.6 }), [0.04, 0, 0], { parent: medal, rot: [0, 0, Math.PI / 2], center: true, seg: 16 });
  medal.visible = false;
  g.userData = { body, torso, headG, legs, medal };
  return g;
}
// durum: x,y,z, yön (rad, 0 = +x), koşu fazı, gaga, zıplama
function setEmu(e, o) {
  const u = e.userData; e.visible = true;
  e.position.set(o.x, o.y || 0, o.z); e.rotation.set(0, o.ry ?? -Math.PI / 4, 0); e.scale.setScalar(o.s || 1);
  const run = o.run, ph = (run || 0) * Math.PI * 2;
  u.legs[0].rotation.z = run != null ? 0.65 * Math.sin(ph) : 0;
  u.legs[1].rotation.z = run != null ? -0.65 * Math.sin(ph) : 0;
  u.torso.position.y = run != null ? 0.06 * Math.abs(Math.cos(ph)) : 0;
  u.torso.rotation.z = run != null ? -0.12 : (o.puff ? 0.12 : 0);
  u.headG.rotation.z = (o.peck || 0) * -1.1 + (o.headTilt || 0);
  u.body.position.y = o.hop || 0;
  u.medal.visible = !!o.medal;
}

function makeTruck(E) {
  const g = E.group(null), ol = E.mat("#6b7a45"), dk = E.mat("#4f5a33"), tire = E.mat("#22252c");
  E.box(1.0, 0.75, 1.4, ol, [1.75, 0.55, 0], { parent: g });
  E.box(1.0, 1.25, 1.7, ol, [0.8, 0.55, 0], { parent: g });
  E.box(0.06, 0.5, 1.4, E.mat("#9fd0f0"), [1.31, 1.15, 0], { parent: g });
  E.box(1.1, 0.08, 1.8, dk, [0.8, 1.8, 0], { parent: g });
  E.box(2.6, 0.15, 1.9, dk, [-0.95, 0.75, 0], { parent: g });
  for (const z of [-0.92, 0.92]) E.box(2.6, 0.4, 0.06, ol, [-0.95, 0.9, z], { parent: g });
  E.box(0.06, 0.4, 1.9, ol, [-2.25, 0.9, 0], { parent: g });
  E.box(0.08, 0.3, 1.5, E.mat("#2b2633"), [2.27, 0.6, 0], { parent: g });
  E.sphere(0.12, E.mat("#ffe9a0", { emissive: "#ffd96a", glow: 0.4 }), [2.25, 1.05, 0.5], { parent: g, scale: [0.6, 1, 1] });
  E.sphere(0.12, E.mat("#ffe9a0", { emissive: "#ffd96a", glow: 0.4 }), [2.25, 1.05, -0.5], { parent: g, scale: [0.6, 1, 1] });
  for (const [a, b] of [[1.6, 1], [-1.5, 1], [1.6, -1], [-1.5, -1]]) E.cyl(0.42, 0.42, 0.3, tire, [a, 0.42, b * 0.85], { parent: g, center: true, rot: [Math.PI / 2, 0, 0], seg: 14 });
  const flag = E.group(g, [-2.1, 0.9, -0.7]);
  E.cyl(0.025, 0.025, 1.9, E.mat("#8a6a46"), [0, 0, 0], { parent: flag, seg: 6 });
  E.box(0.03, 0.55, 0.8, E.mat("#ffffff"), [0, 1.3, -0.4], { parent: flag });
  flag.visible = false;
  g.userData = { flag };
  return g;
}

function makeGun(E, parent, pos) {
  const g = E.group(parent, pos), met = E.mat("#3a3d44"), wood = E.mat("#7a4a2a");
  for (const a of [0, 2.1, 4.2]) E.cyl(0.025, 0.025, 0.85, met, [0.22 * Math.cos(a), 0, 0.22 * Math.sin(a)], { parent: g, rot: [0.25 * Math.sin(a), 0, -0.25 * Math.cos(a)], seg: 6 });
  E.cyl(0.07, 0.07, 1.15, met, [0.25, 0.85, 0], { parent: g, rot: [0, 0, Math.PI / 2], center: true, seg: 12 });
  E.cyl(0.03, 0.03, 0.3, met, [0.95, 0.85, 0], { parent: g, rot: [0, 0, Math.PI / 2], center: true, seg: 8 });
  E.cyl(0.17, 0.17, 0.06, met, [0.15, 0.95, 0], { parent: g, seg: 16 });
  E.box(0.4, 0.14, 0.1, wood, [-0.45, 0.78, 0], { parent: g });
  return g;
}

export function build(E) {
  const { S, T } = E;
  // ================= TARLA (0,0,0) =================
  E.ground(T.dirt("#b98a58"), 220, 0.25, [0, -0.02, 0]);
  S.fence(-9, 9, -7, { col: "#c9a46a" });
  R.stalks = [];
  const stalkM = E.mat("#d9b24a"), headM = E.mat("#e8c45a");
  for (let i = 0; i < 26; i++) for (let j = 0; j < 9; j++) {
    const x = -8 + i * 0.62 + (j % 2) * 0.3, z = -6.6 + j * 0.62, h = 1.2 + ((i * 7 + j * 3) % 5) * 0.1;
    const s = E.group(null, [x, 0, z]);
    E.cyl(0.025, 0.03, h, stalkM, [0, 0, 0], { parent: s, seg: 5 });
    E.cone(0.1, 0.4, headM, [0, h - 0.05, 0], { parent: s, seg: 6 });
    s.rotation.z = 0.06 * Math.sin(i + j); R.stalks.push(s);
  }
  R.paper = E.group(null, [-0.3, 0, -0.9]);
  for (const x of [-0.75, 0.75]) E.cyl(0.05, 0.05, 2.6, E.mat("#8a6a46"), [x, 0, 0], { parent: R.paper, seg: 6 });
  E.label(T.newspaper("EMULARA SAVAŞ!", { date: "1932" }), 1.7, 2.1, [0, 1.5, 0.06], { parent: R.paper });
  S.building(-14, -14, { w: 6, d: 5, floors: 1, wall: "#e8dcc0", roof: "#b8562e" });
  S.tree(10, -12, { type: "round", s: 1.3 }); S.tree(-20, -10, { type: "round", s: 1.1 }); S.tree(16, -16, { type: "palm", s: 1.2 });
  R.sign = E.group(null, [-3.2, 0, 0.9]); for (const x of [-0.9, 0.9]) E.cyl(0.06, 0.06, 2.6, E.mat("#8a6a46"), [x, 0, 0], { parent: R.sign, seg: 6 });
  E.label(T.sign("BATI AVUSTRALYA", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", size: 110, sub: "1932" }), 2.3, 0.95, [0, 1.85, 0.07], { parent: R.sign });
  S.hills({ z: -90, col: "#c9a46a" }); S.clouds({ n: 6, z: -110, y: 45 });

  // ================= ÇALILIK / YOL (CX) =================
  E.ground(T.dirt("#c48a52"), 400, 0.18, [CX + 60, -0.01, 0]);
  E.box(200, 0.02, 4.2, E.mat("#a9774a", { map: T.dirt("#a9774a") }), [CX + 80, 0, 0], { texel: 0.5 });
  for (let i = 0; i < 70; i++) { const x = CX - 20 + i * 3.1 + ((i * 37) % 7) * 0.4, z = (i % 2 ? -1 : 1) * (4 + ((i * 13) % 9) * 1.1); S.bush(x, z, 0.8 + ((i * 7) % 5) * 0.15, i % 3 ? "#7a9a4a" : "#9aa65a"); }
  for (let i = 0; i < 9; i++) S.tree(CX - 10 + i * 18, -14 - (i % 3) * 4, { type: i % 2 ? "round" : "palm", s: 1.1 });
  S.hills({ z: -80, col: "#b98a5a", seed: 11 });
  S.clouds({ n: 8, z: -120, y: 50 });
  R.gunField = makeGun(E, null, [CX, 0, 0.7]);
  R.crates = E.group(null, [CX + 2.2, 0, 1.0]); R.crates.scale.setScalar(0.7);
  for (const [x, y, z] of [[-0.5, 0, 0], [0.5, 0, 0], [0, 0.9, 0], [-0.5, 0, -0.9], [0.5, 0, -0.9]]) E.box(0.9, 0.9, 0.9, E.mat("#8a8a4a", { map: T.planks("#8a8a4a", 4) }), [x, y, z], { parent: R.crates });
  E.label(T.sign("10.000 MERMİ", { bg: "#f4ecd6", fg: "#2b2633", border: "#6b7a45", size: 120 }), 1.8, 0.5, [0, 1.95, 0.5], { parent: R.crates });
  R.truck = makeTruck(E);
  R.gunTruck = makeGun(E, R.truck, [-1.6, 0.82, 0.2]);
  R.gunTruck.scale.setScalar(0.85);

  // ================= OFİS (OX) =================
  S.room({ x: OX, w: 10, d: 8, h: 4.5, wall: T.wallpaper("#5a6a7a", "#4f5e6d", "stripe"), floor: T.planks("#7a4a2a"), floorRep: 0.4, window: true, door: false });
  S.desk(OX, -2.2);
  E.label(T.sign("HÜKÜMET", { bg: "#c9a24a", fg: "#2b2633", border: "#7a5a1a", size: 140 }), 2.2, 0.55, [OX, 3.5, -3.95]);
  S.frame(OX - 2.8, 2.4, -3.95, { w: 1.2, h: 0.9, kind: "landscape" });
  S.shelf(OX + 3.2, -3.6);

  // ================= MECLİS (PX) =================
  S.room({ x: PX, w: 12, d: 10, h: 5.5, wall: T.wallpaper("#2f5a4a", "#264d3f", "diamond"), floor: T.marble("#e8e0d0"), floorRep: 0.3, window: false, door: false });
  S.counter(PX, -3.2, { w: 2.4, col: "#7a4a2a", top: "#a8743a" });
  E.label(T.sign("MECLİS", { bg: "#c9a24a", fg: "#2b2633", border: "#7a5a1a", size: 150 }), 2.6, 0.65, [PX, 4.3, -4.95]);
  for (const x of [-4.2, 4.2]) E.cyl(0.3, 0.35, 5.5, E.mat("#f4ecd6"), [PX + x, 0, -4.4], { seg: 16 });
  for (const x of [-3.2, 3.2]) S.bench(PX + x, 0.6, 0);
  S.rug(PX, 0, 3, 8, "#2f5fb5");

  // ================= EMULAR =================
  R.emus = []; for (let k = 0; k < 16; k++) { const e = makeEmu(E, 0.95 + (k % 4) * 0.05); e.visible = false; R.emus.push(e); }
  R.hero = makeEmu(E, 1.0);

  // ================= KARAKTERLER =================
  const kh = "#a89a62", ko = "#6b6a3a";
  E.actor("s1", { skin: "#f6dcc0", shirt: kh, pants: ko, hat: "helmet", hatCol: "#6b6a3a", belt: "#5a3a20", seed: 3 });
  E.actor("s2", { skin: "#e9c3a0", shirt: kh, pants: ko, hat: "helmet", hatCol: "#6b6a3a", belt: "#5a3a20", moustache: "#3a2a20", seed: 7 });
  E.actor("s3", { skin: "#f0d0b0", shirt: kh, pants: ko, hat: "helmet", hatCol: "#6b6a3a", belt: "#5a3a20", seed: 11 });
  E.actor("cmdr", { skin: "#f6dcc0", shirt: kh, jacket: "#7a7448", tie: "#5a3a20", pants: ko, hat: "cap", hatCol: "#6b6a3a", moustache: "#7a4a2a", seed: 17, build: "stout" });
  E.actor("farmer", { skin: "#e9b890", shirt: "#3f6fb5", pants: "#4a3a2a", hat: "fedora", hatCol: "#a8743a", beard: "#7a4a2a", seed: 21 });
  E.actor("minister", { skin: "#f6dcc0", shirt: "#2b2633", jacket: "#2b2633", tie: "#b8262e", hat: "bowler", moustache: "#9a9a9a", glasses: true, seed: 25, build: "stout" });
  const coats = ["#2b2633", "#5a4a7a", "#3b4a5a", "#6b3a3a", "#2f5f6a", "#4a4a3a"];
  for (let i = 0; i < 6; i++) E.actor("mp" + i, { skin: ["#fbf5ea", "#f6dcc0", "#e9c3a0", "#f0d0b0"][i % 4], shirt: "#f4efe4", jacket: coats[i], tie: ["#b8262e", "#2f5fb5", "#2b2633"][i % 3], hair: i % 2 ? "part" : "short", hairCol: ["#2a1d16", "#9a9a9a", "#7a4a2a"][i % 3], moustache: i % 3 === 0 ? "#3a2a20" : null, glasses: i === 2, seed: 40 + i * 5 });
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

const HERD = Array.from({ length: 16 }, (_, k) => [((k * 37) % 16) / 16, (k % 4) - 1.5, Math.floor(k / 4) - 1.5]); // [faz, dx, dz]

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  // her kare: hepsini sıfırla / gizle
  R.emus.forEach((e) => (e.visible = false)); R.hero.visible = false;
  R.stalks.forEach((s) => s.scale.setScalar(1));
  R.truck.visible = false; R.truck.userData.flag.visible = false; R.gunField.visible = false; R.crates.visible = false; R.paper.visible = true; R.sign.visible = sh.name === "year";
  const soldiers = (pos, o = {}) => ["s1", "s2", "s3"].forEach((id, i) => A.push({ id, pos: pos[i], st: st(3 + i * 4, { face: "determined", arms: "hang", ...(typeof o === "function" ? o(i) : o) }) }));

  switch (sh.name) {
    case "cover": {
      R.paper.visible = false;
      setEmu(R.hero, { x: 0.3, z: 1.2, ry: -Math.PI * 0.3, headTilt: 0.12 });
      A.push({ id: "s1", pos: [-0.9, 0, -0.6], st: st(3, { face: "shock", arms: "up", look: 0.6 }) });
      cam = { pos: [1.15, 2.0, 3.7], look: [0.42, 1.8, 1.2], fov: 50, roll: 0 };
      dof = { focus: [0.5, 1.8, 1.3], amount: 6 };
      FXL.push({ kind: "stars", pos: [0.85, 2.05, 1.5], size: 0.55, t: 0.2 }, { kind: "exclaim", pos: [-0.75, 2.2, -0.6], size: 0.4 });
      overlay = coverTitle(["EMULAR", "ORDUYU YENDİ!"], 1);
      break;
    }
    case "hook": {
      setEmu(R.hero, { x: 0.35, z: 0.9, ry: -Math.PI * 0.3, headTilt: 0.06 * Math.sin(f / 9) });
      A.push({ id: "s1", pos: [-0.6, 0, 0.9], st: st(3, { face: "determined", arms: f > 20 ? "wave" : "hang", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 2, pos: [0.2, 1.8, 6.8], look: [0, 1.6, 0], fov: 50 }, { f: 73, pos: [0.4, 1.75, 5.0], look: [0.05, 1.55, 0.5], fov: 48 }]);
      dof = { focus: [0, 1.5, 0.9], amount: 5 };
      if (f > 50) FXL.push({ kind: "exclaim", pos: [-0.35, 2.5, 0.9], size: 0.5 * X.back(X.span(f, 50, 58)) });
      break;
    }
    case "lost": {
      setEmu(R.hero, { x: 0.4, z: 0.9, ry: -Math.PI * 0.3, hop: 0.18 * Math.abs(Math.sin(f / 4)), puff: true });
      A.push({ id: "s1", pos: [-0.55, 0, 0.9], st: st(3, { face: "sad", arms: "hold", prop: { kind: "sign", hand: "r", text: "TESLİM" }, look: 0.5 }) });
      cam = E.camAt(f, [{ f: 74, pos: [0.4, 1.7, 5.0], look: [0.0, 1.5, 0.6], fov: 48 }, { f: 112, pos: [0.35, 1.65, 4.5], look: [0.0, 1.5, 0.6], fov: 46 }]);
      shakeCam(cam, 80, 0.04, 8);
      dof = { focus: [0, 1.4, 0.9], amount: 6 };
      FXL.push({ kind: "stars", pos: [0.5, 2.45, 1.0], size: 0.8, t: t / 30 }, { kind: "sweat", pos: [-0.3, 2.0, 1.0], size: 0.14 });
      break;
    }
    case "year": {
      light = "golden"; flash = flashIn(113, 6); R.paper.visible = false;
      cam = E.camAt(f, [{ f: 113, pos: [-1.0, 7.5, 13], look: [-2.2, 1.2, -3], fov: 52 }, { f: 162, pos: [-2.6, 3.4, 7.0], look: [-3.1, 2.0, 0.9], fov: 48 }]);
      dof = { focus: [-3.2, 2.3, 0.9], amount: 3 }; focusPt = [-2, 0, -2];
      break;
    }
    case "herd": {
      R.paper.visible = false;
      R.emus.forEach((e, k) => { const [ph, dx, dz] = HERD[k]; setEmu(e, { x: -9 + t * 0.06 + dx * 1.1 + (dz % 2) * 0.4, z: 2.2 + dz * 1.0, ry: -0.25, run: t / 18 + ph }); });
      cam = E.camAt(f, [{ f: 163, pos: [3.5, 2.4, 9.5], look: [-6, 1.1, 2], fov: 48 }, { f: 192, pos: [3.0, 2.2, 8.6], look: [-5.6, 1.1, 2], fov: 46 }]);
      dof = { focus: [-7, 1, 2.2], amount: 3 }; focusPt = [-6, 0, 2];
      break;
    }
    case "eat": {
      light = "golden"; R.paper.visible = false;
      const prog = X.span(f, 200, 262);
      R.stalks.forEach((s) => { const k = (s.position.x + 8) / 16; const gone = X.smooth(Math.max(0, Math.min(1, (prog * 1.25 - k) * 6))); s.scale.setScalar(Math.max(0.001, 1 - gone)); });
      R.emus.slice(0, 10).forEach((e, k) => { const x = -8 + ((t * 0.1 + k * 1.6) % 16), z = -6.0 + (k % 5) * 1.1; setEmu(e, { x, z, ry: 0, run: t / 16 + k * 0.3, peck: 0.4 + 0.3 * Math.sin(f / 5 + k) }); });
      if (f > 228) { A.push({ id: "farmer", pos: [-0.9, 0, 2.6], st: st(21, { face: "angry", arms: "up", look: 0.5, bob: 8 * Math.abs(Math.sin(f / 5)) }) }); FXL.push({ kind: "anger", pos: [-0.6, 2.5, 2.7], size: 0.4 * X.back(X.span(f, 228, 236)) }); }
      cam = E.camAt(f, [{ f: 193, pos: [0.5, 3.6, 6.4], look: [0, 0.6, -3.4], fov: 54 }, { f: 265, pos: [-0.8, 2.6, 5.6], look: [-0.6, 0.9, -2.4], fov: 52 }]);
      dof = { focus: X.keyed(f, [[193, 7], [265, 5]]), amount: 4 }; focusPt = [0, 0, -3];
      if (f > 205) FXL.push({ kind: "dust", pos: [2, 0.5, -3.5], size: 1.6, t: ((f - 205) % 40) / 40 });
      break;
    }
    case "gov": {
      light = "interior";
      const idea = f >= 292;
      A.push({ id: "minister", pos: [OX, 0, -1.5], st: st(25, { face: idea ? "smug" : "think", arms: idea ? "up" : "chin", look: 0.2 }) });
      cam = E.camAt(f, [{ f: 266, pos: [OX + 0.6, 1.8, 3.2], look: [OX, 1.7, -1.6], fov: 44 }, { f: 311, pos: [OX + 0.3, 1.75, 2.2], look: [OX, 1.8, -1.6], fov: 42 }]);
      dof = { focus: [OX, 1.7, -1.5], amount: 6 };
      if (idea) FXL.push({ kind: "idea", pos: [OX + 0.45, 2.75, -1.4], size: 0.6 * X.back(X.span(f, 292, 302)) });
      else FXL.push({ kind: "question", pos: [OX + 0.45, 2.6, -1.4], size: 0.35 });
      break;
    }
    case "soldiers": {
      R.gunField.visible = true; R.gunField.position.set(CX, 0, 0.9); R.gunField.rotation.y = -0.5;
      R.gunField.scale.setScalar(Math.max(0.001, X.back(X.span(f, 312, 322))));
      soldiers([[CX - 1.25, 0, -0.4], [CX, 0, -0.7], [CX + 1.25, 0, -0.4]], (i) => ({ face: i === 1 ? "smug" : "determined", arms: i === 1 ? "cross" : "hip", look: (1 - i) * 0.4 }));
      cam = E.camAt(f, [{ f: 312, pos: [CX + 0.3, 1.0, 6.4], look: [CX, 1.4, -0.4], fov: 52 }, { f: 371, pos: [CX + 0.2, 1.05, 5.4], look: [CX, 1.45, -0.4], fov: 48 }]);
      shakeCam(cam, 314, 0.05, 8);
      dof = { focus: [CX, 1.4, -0.5], amount: 4 }; focusPt = [CX, 0, -0.5];
      break;
    }
    case "ammo": {
      R.crates.visible = true; R.truck.visible = true;
      const go = f > 405 ? Math.pow((f - 405) / 25, 2) * 9 : 0;
      R.truck.position.set(CX + 4.0 + go, 0, -3.2); R.truck.rotation.set(0, 0, 0);
      soldiers([[CX + 4.0 + go - 0.5, 0.9, -3.4], [CX + 4.0 + go - 1.2, 0.9, -3.0], [CX + 4.0 + go - 1.9, 0.9, -3.4]], (i) => ({ face: "happy", arms: f > 400 ? "wave" : "hang", bob: 6 * Math.abs(Math.sin(f / 4 + i)) }));
      cam = E.camAt(f, [{ f: 372, pos: [CX + 2.8, 2.4, 7.4], look: [CX + 3.0, 1.3, -1.5], fov: 54 }, { f: 430, pos: [CX + 4.2, 2.4, 7.0], look: [CX + 5.0, 1.3, -2], fov: 54 }]);
      dof = { focus: [CX + 4, 1.2, -1.5], amount: 3 }; focusPt = [CX + 3, 0, -2];
      if (f > 405) FXL.push({ kind: "dust", pos: [CX + 4.0 + go - 2.6, 0.3, -3.2], size: 1.2, t: (f - 405) / 25 });
      break;
    }
    case "scatter": {
      const C = [CX + 30, -5];
      const burst = f >= 506 ? X.easeOut(X.span(f, 506, 544)) : 0;
      R.emus.forEach((e, k) => {
        const [ph, dx, dz] = HERD[k]; const bx = C[0] + dx * 0.85 + (dz % 2) * 0.3, bz = C[1] + dz * 0.8;
        const ang = Math.atan2(dz + 0.3 * Math.sin(k), dx + 0.2 * Math.cos(k * 3));
        const dist = burst * 7;
        setEmu(e, { x: bx + Math.cos(ang) * dist, z: bz + Math.sin(ang) * dist, ry: burst > 0 ? -ang : -0.6 - (k % 3) * 0.6, run: burst > 0 ? f / 14 + ph : null, peck: burst > 0 ? 0 : 0.35 + 0.35 * Math.sin(f / 6 + k * 2) });
      });
      R.gunField.visible = true; R.gunField.position.set(CX + 28.5, 0, 0.6); R.gunField.rotation.y = 0.9; R.gunField.scale.setScalar(1);
      soldiers([[CX + 27.0, 0, 1.4], [CX + 28.0, 0, 1.9], [CX + 29.6, 0, 1.6]], (i) => ({ face: burst > 0 ? "shock" : "sly", arms: burst > 0 ? "up" : (i === 1 ? "point" : "hip"), look: 0.5 }));
      cam = E.camAt(f, [{ f: 431, pos: [CX + 26.6, 2.3, 6.4], look: [CX + 29.8, 1.0, -3.6], fov: 50 }, { f: 505, pos: [CX + 27.4, 2.6, 7.0], look: [CX + 30, 1.0, -4], fov: 52 }, { f: 544, pos: [CX + 27.2, 3.6, 9.0], look: [CX + 30, 1.0, -4], fov: 62 }]);
      if (f >= 506) shakeCam(cam, 506, 0.06, 10);
      dof = { focus: [CX + 30, 1, -4], amount: 2 }; focusPt = [CX + 29, 0, -2];
      if (f >= 506) FXL.push({ kind: "puff", pos: [C[0], 0.6, C[1]], size: 2.4, t: (f - 506) / 30 }, { kind: "question", pos: [CX + 28.0, 2.6, 2.0], size: 0.4 * X.back(X.span(f, 512, 520)) });
      break;
    }
    case "chase": case "faster": {
      const fast = sh.name === "faster";
      const tx = CX + 50 + (f - 545) * 0.22;
      const ty = 0.03 * Math.abs(Math.sin(f / 3));
      R.truck.visible = true; R.truck.position.set(tx, ty, 0); R.truck.rotation.set(0, 0, 0);
      soldiers([[tx - 0.5, 0.9 + ty, 0.1], [tx - 1.3, 0.9 + ty, 0.35], [tx - 2.0, 0.9 + ty, -0.1]], (i) => ({ face: fast ? (i === 1 ? "shock" : "nervous") : "determined", arms: i === 0 ? "point" : (fast ? "up" : "hold"), sweat: fast ? 1 : 0 }));
      const lead = [[4.0, -1.0], [5.6, 0.9], [7.2, -0.3], [9.0, 1.1], [10.6, -1.3]];
      lead.forEach(([dx, z], k) => { const extra = fast ? (f - 605) * (0.05 + k * 0.01) : 0; setEmu(R.emus[k], { x: tx + dx + extra, z, ry: 0, run: f / 9 + k * 0.27 }); });
      if (fast) {
        const hx = tx - 3.2 + (f - 605) * 0.17;
        setEmu(R.hero, { x: hx, z: 1.6, ry: f > 640 ? -0.6 : 0, run: f / 7 });
        FXL.push({ kind: "lines", pos: [hx - 0.9, 1.1, 1.6], size: 1.0 });
        if (f > 640) FXL.push({ kind: "stars", pos: [hx + 0.3, 2.1, 1.6], size: 0.5, t: (f - 640) / 30 });
      }
      cam = { pos: [tx - 6.5, 2.6, 3.4], look: [tx + 4, 1.1, -0.2], fov: 50 };
      shakeCam(cam, f - (f % 6), 0.015, 6);
      dof = { focus: [tx + 1, 1.2, 0.5], amount: 2 }; focusPt = [tx + 2, 0, 0];
      FXL.push({ kind: "dust", pos: [tx - 2.8, 0.3, 0], size: 1.3, t: (f % 20) / 20 });
      break;
    }
    case "commander": {
      light = "golden";
      A.push({ id: "cmdr", pos: [CX + 40, 0, 0], st: st(17, { face: "nervous", arms: "facepalm", sweat: 1, look: 0.3 }) });
      cam = E.camAt(f, [{ f: 662, pos: [CX + 40.3, 1.7, 3.4], look: [CX + 40, 1.6, 0], fov: 42 }, { f: 709, pos: [CX + 40.2, 1.7, 2.8], look: [CX + 40, 1.7, 0], fov: 40 }]);
      dof = { focus: [CX + 40, 1.6, 0], amount: 8 };
      FXL.push({ kind: "sweat", pos: [CX + 40.35, 2.1, 0.1], size: 0.16 });
      overlay = nameCard("Binbaşı Meredith", "operasyon komutanı");
      break;
    }
    case "tank": {
      light = "golden";
      setEmu(R.hero, { x: CX + 40.3, z: 1.1, ry: -Math.PI * 0.22, puff: true, s: 1.05, headTilt: 0.15 });
      A.push({ id: "cmdr", pos: [CX + 39.0, 0, -0.6], st: st(17, { face: "shock", arms: "up", sweat: 1, look: 0.7 }) });
      cam = E.camAt(f, [{ f: 710, pos: [CX + 41.4, 1.0, 4.6], look: [CX + 40.2, 1.6, 0.9], fov: 48 }, { f: 762, pos: [CX + 41.2, 0.95, 4.0], look: [CX + 40.2, 1.65, 0.9], fov: 46 }]);
      if (f >= 732) shakeCam(cam, 732, 0.07, 10);
      dof = { focus: [CX + 40.4, 1.5, 1.1], amount: 6 };
      if (f >= 730) FXL.push({ kind: "burst", pos: [CX + 40.0, 2.75, 0.6], size: 0.9 * X.back(X.span(f, 730, 738)), opt: { text: "TANK GİBİ!" } });
      break;
    }
    case "retreat": {
      light = "golden";
      const tz = -3 - (f - 763) * 0.35;
      R.truck.visible = true; R.truck.position.set(CX + 50, 0, tz); R.truck.rotation.set(0, Math.PI / 2, 0); R.truck.userData.flag.visible = true;
      [[-1.6, 1.8], [-0.4, 2.6], [0.9, 2.0], [2.0, 2.9], [-2.6, 3.0]].forEach(([dx, z], k) => setEmu(R.emus[k], { x: CX + 50 + dx, z, ry: -Math.PI / 2 + (k % 2 ? 0.5 : -0.5), hop: 0.25 * Math.abs(Math.sin(f / 5 + k)) }));
      cam = E.camAt(f, [{ f: 763, pos: [CX + 50.3, 1.9, 7.5], look: [CX + 50, 1.3, -4], fov: 50 }, { f: 805, pos: [CX + 50.3, 2.0, 8.0], look: [CX + 50, 1.3, -8], fov: 50 }]);
      dof = { focus: [CX + 50, 1.2, 2.4], amount: 2 }; focusPt = [CX + 50, 0, 0];
      FXL.push({ kind: "dust", pos: [CX + 50, 0.4, tz + 2.6], size: 1.4, t: (f % 20) / 20 }, { kind: "hearts", pos: [CX + 49.6, 2.2, 2.4], size: 0.4, t: (f - 763) / 30 });
      break;
    }
    case "parliament": {
      light = "interior";
      const asking = f >= 852;
      A.push({ id: "mp0", pos: [PX - 0.3, 0, -0.6], st: st(40, { face: "talk", arms: asking ? "hold" : "present", prop: asking ? { kind: "coin", hand: "r" } : undefined, talk: E.talk(f, 806, 918), look: 0.4 }) });
      [[-2.6, 0.9], [-1.6, 1.6], [1.6, 1.6], [2.6, 0.9]].forEach(([x, z], i) => A.push({ id: "mp" + (i + 1), pos: [PX + x, 0, z], st: st(45 + i, { face: f > 895 ? "think" : "neutral", arms: f > 895 ? "chin" : "cross", look: x > 0 ? -0.6 : 0.6 }) }));
      cam = E.camAt(f, [{ f: 806, pos: [PX, 2.6, 8.4], look: [PX, 1.5, -1.0], fov: 56 }, { f: 923, pos: [PX - 0.1, 1.85, 3.4], look: [PX - 0.3, 1.7, -0.6], fov: 46 }]);
      dof = { focus: [PX - 0.3, 1.6, -0.6], amount: 4 };
      if (f > 900) FXL.push({ kind: "question", pos: [PX + 0.1, 2.7, -0.5], size: 0.4 * X.back(X.span(f, 900, 908)) });
      break;
    }
    case "answer": {
      light = "interior";
      A.push({ id: "mp3", pos: [PX + 1.2, 0, 0.6], st: st(48, { face: "sly", arms: "point", talk: E.talk(f, 924, 955), look: -0.8 }) });
      A.push({ id: "mp1", pos: [PX - 0.3, 0, 0.0], st: st(46, { face: "wow", arms: "hang", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 924, pos: [PX + 0.6, 1.8, 4.6], look: [PX + 0.5, 1.6, 0.6], fov: 48 }, { f: 955, pos: [PX + 0.6, 1.75, 4.1], look: [PX + 0.5, 1.65, 0.6], fov: 46 }]);
      dof = { focus: [PX + 1.2, 1.6, 0.6], amount: 5 };
      break;
    }
    case "medal": {
      light = "interior"; flash = flashIn(958, 5) * 0.8;
      const up = X.back(X.span(f, 956, 966));
      setEmu(R.hero, { x: PX - 0.1, y: -0.6 + 1.05 * up, z: -3.75, ry: -Math.PI * 0.32, medal: true, puff: true, headTilt: 0.1 });
      [[-1.75, -2.3], [-2.6, -1.0], [1.75, -2.3], [2.6, -1.0]].forEach(([x, z], i) => A.push({ id: "mp" + (i + 1), pos: [PX + x, 0, z], st: st(45 + i, { face: ["wow", "laugh", "happy", "shock"][i], arms: ["cheer", "up", "cheer", "up"][i], bob: 10 * Math.abs(Math.sin(f / 6 + i)), look: x > 0 ? -0.6 : 0.6 }) }));
      cam = E.camAt(f, [{ f: 956, pos: [PX + 0.7, 2.1, 3.6], look: [PX, 1.9, -3.4], fov: 50 }, { f: 998, pos: [PX + 0.35, 2.15, -0.4], look: [PX, 2.3, -3.6], fov: 44 }]);
      shakeCam(cam, 958, 0.05, 8);
      dof = { focus: [PX, 2.1, -3.7], amount: 4 };
      if (f >= 958) FXL.push({ kind: "stars", pos: [PX + 0.1, 3.1, -3.6], size: 1.1, t: (f - 958) / 30 }, { kind: "sparkle", pos: [PX + 0.35, 1.75, -3.3], size: 0.5, t: (f - 958) / 30 });
      fade = 1 - X.span(f, 985, 998) * 0.5;
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
