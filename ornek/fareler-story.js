// Farelere açılan dava — cizgi-short hikâyesi (41 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [96, "won"], [149, "past"], [190, "field"], [306, "angry"], [388, "accused"], [417, "lawyer"],
  [490, "summon"], [552, "empty1"], [585, "summon2"], [627, "empty2"], [668, "answer"], [746, "speech"], [802, "hole"],
  [900, "cats"], [946, "shrug"], [1002, "drop"], [1040, "years"], [1162, "end"]];
const END = 1252;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const VX = 200, FX = 400, PX = -200; // kasaba, tarla, parlamento
let R = {};

// ---------- fare ve kedi (3B, basit şekiller) ----------
function makeRat(E, parent, s = 1) {
  const g = E.group(parent), fur = E.mat("#8d8a94"), pink = E.mat("#f2a0ae"), ink = E.mat("#1d1622");
  const b = E.group(g); b.scale.setScalar(s);
  E.sphere(0.2, fur, [0, 0.17, 0], { parent: b, scale: [1.45, 0.95, 1] });
  E.sphere(0.13, fur, [0.27, 0.24, 0], { parent: b, scale: [1.2, 1, 1] });
  E.cone(0.06, 0.14, pink, [0.42, 0.15, 0], { parent: b, rot: [0, 0, -Math.PI / 2] });
  const white = E.mat("#ffffff");
  for (const z of [-0.08, 0.08]) {
    E.sphere(0.075, pink, [0.22, 0.37, z], { parent: b, scale: [0.5, 1, 1] });
    E.sphere(0.042, white, [0.384, 0.30, z * 0.82], { parent: b }); // göz akı (kafa yüzeyinde)
    E.sphere(0.024, ink, [0.414, 0.302, z * 0.86], { parent: b });  // göz bebeği
  }
  const tail = E.group(b, [-0.27, 0.13, 0]);
  for (let i = 0; i < 6; i++) E.cyl(0.018, 0.018, 0.09, pink, [-i * 0.075, 0.05 * Math.sin(i * 0.9), 0], { parent: tail, rot: [0, 0, Math.PI / 2 + 0.5 * Math.cos(i * 0.9)], seg: 6, center: true });
  g.userData.body = b;
  return g;
}
function makeCat(E, parent, col = "#e08a3a", s = 1) {
  const g = E.group(parent), fur = E.mat(col), ink = E.mat("#1d1622"), eye = E.mat("#ffe14a", { emissive: "#ffd21a", glow: 0.9 });
  const b = E.group(g); b.scale.setScalar(s);
  E.sphere(0.26, fur, [0, 0.3, 0], { parent: b, scale: [0.9, 1.2, 0.85] });
  E.sphere(0.2, fur, [0, 0.72, 0.02], { parent: b });
  for (const x of [-0.11, 0.11]) {
    E.cone(0.07, 0.14, fur, [x, 0.84, 0], { parent: b });
    E.sphere(0.045, eye, [x * 0.8, 0.75, 0.17], { parent: b, scale: [1, 1.2, 0.6] });
    E.sphere(0.018, ink, [x * 0.8, 0.75, 0.2], { parent: b, scale: [0.5, 1.4, 0.6] });
  }
  E.cyl(0.035, 0.035, 0.5, fur, [0.22, 0.2, -0.12], { parent: b, rot: [0.3, 0, -0.4], seg: 8 });
  return g;
}
function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t; }

export function build(E) {
  const { S, T } = E;
  // ================= MAHKEME (0,0,0) =================
  S.room({ w: 12, d: 10, h: 5, wall: T.wallpaper("#7a5a3a", "#6b4e32", "stripe"), floor: T.planks("#8a5a36"), floorRep: 0.4, window: false, door: true });
  S.counter(0, -3.7, { w: 4.4, col: "#5a3420", top: "#7a4a2a" });
  E.box(4.4, 0.5, 0.9, E.mat("#5a3420", { map: T.planks("#5a3420", 5) }), [0, 1.1, -3.7]);
  E.label(T.sign("MAHKEME", { bg: "#c9a24a", fg: "#2b2633", border: "#7a5a1a", size: 150 }), 2.2, 0.55, [0, 4.1, -4.95]);
  S.frame(-3.6, 2.8, -4.95, { w: 1.3, h: 1, kind: "portrait" }); S.frame(3.6, 2.8, -4.95, { w: 1.3, h: 1, kind: "landscape" });
  R.dock = E.group(null, [2.7, 0, -1.2]);
  const dm = E.mat("#6b4428", { map: T.planks("#6b4428", 4) });
  E.box(1.4, 1.0, 0.1, dm, [0, 0, 0.6], { parent: R.dock }); E.box(0.1, 1.0, 1.2, dm, [-0.7, 0, 0], { parent: R.dock }); E.box(0.1, 1.0, 1.2, dm, [0.7, 0, 0], { parent: R.dock });
  E.box(1.5, 0.08, 1.3, E.mat("#8a5a36"), [0, 1.0, 0], { parent: R.dock });
  E.label(T.sign("SANIK", { bg: "#f4ecd6", fg: "#2b2633", size: 130 }), 0.8, 0.26, [0, 0.62, 0.66], { parent: R.dock });
  R.lawTable = S.table(-2.6, -1.2, { w: 1.8, d: 0.9, col: "#6b4428" });
  for (const x of [-3.2, 0, 3.2]) S.bench(x, 2.6, 0);
  const holeTex = canvasTex(E, 256, 200, (g, w, h) => { g.fillStyle = "#1d1622"; g.beginPath(); g.ellipse(w / 2, h, w * 0.45, h * 0.9, 0, Math.PI, 0); g.fill(); });
  E.plane(0.7, 0.55, E.flat("#ffffff", { map: holeTex, transparent: true }), [-4.4, 0.27, -4.97], { noink: true, noShadow: true });
  R.ratHole = makeRat(E, null, 1.0); R.ratHole.position.set(-4.4, 0, -4.7); R.ratHole.rotation.y = -Math.PI / 3;
  R.ratDock = makeRat(E, null, 1.0); R.ratDock.position.set(2.7, 1.04, -1.2); R.ratDock.rotation.y = -Math.PI * 0.62;
  R.stamp = E.label(T.sign("DAVA DÜŞTÜ", { bg: "#b8262e", fg: "#ffffff", border: "#ffffff", size: 140 }), 2.4, 0.75, [0, 2.6, -3.0], { lit: false });

  // ================= KASABA (VX) =================
  E.ground(T.grass("#86b860"), 260, 0.2, [VX, -0.02, 0]);
  S.street({ len: 120, width: 8, x: VX, z: -1 });
  S.row(VX - 40, VX + 40, -9.5, { seed: 4 }); S.row(VX - 40, VX + 40, 7.5, { seed: 8, rot: Math.PI });
  S.signpost(VX - 3.2, -5.6, "AUTUN", { w: 1.8 });
  for (const x of [-6, 6]) S.lamp(VX + x, -5.4, { on: true });
  S.barrel(VX + 3.5, -5.6); S.crate(VX + 4.4, -5.8); S.sack(VX - 4.6, -5.8);
  S.hills({ z: -90, col: "#8cbf6a" }); S.clouds({ n: 6, z: -110, y: 45 });
  E.box(8, 3.2, 0.4, E.mat("#d9c7a5", { map: T.stone("#d9c7a5") }), [VX + 20, 0, -4], { texel: 0.4 });
  E.plane(0.8, 0.62, E.flat("#ffffff", { map: holeTex, transparent: true }), [VX + 20, 0.31, -3.79], { noink: true, noShadow: true });
  R.ratsPeek = [0, 1, 2].map((i) => { const r = makeRat(E, null, 0.8); r.position.set(VX + 20 - 0.12 + i * 0.12, 0, -3.95 - i * 0.03); r.rotation.y = -Math.PI / 2 + (i - 1) * 0.35; return r; });
  R.cats = [];
  const catSpots = [[VX + 16.5, 3.2, -4.1], [VX + 18.2, 3.2, -4.1], [VX + 22.6, 3.2, -4.1], [VX + 23.6, 3.2, -4.1], [VX + 17.2, 0, -2.6], [VX + 22.8, 0, -2.4], [VX + 19.2, 0, -1.5], [VX + 21.2, 0, -1.3], [VX + 15.6, 0, -1.9], [VX + 24.4, 0, -1.8]];
  const catCols = ["#e08a3a", "#3b3b44", "#f2efe6", "#9a8a7a", "#e08a3a", "#3b3b44", "#c9a05a", "#f2efe6", "#5a5a66", "#e08a3a"];
  catSpots.forEach((p, i) => { const c = makeCat(E, null, catCols[i], 0.95 + (i % 3) * 0.12); c.position.set(...p); c.rotation.y = (i % 2 ? 0.25 : -0.25); R.cats.push(c); });

  // ================= TARLA (FX) =================
  E.ground(T.dirt("#a8865a"), 200, 0.25, [FX, -0.02, 0]);
  S.fence(FX - 9, FX + 9, -7, { col: "#c9a46a" });
  R.stalks = [];
  const stalkM = E.mat("#d9b24a"), headM = E.mat("#e8c45a");
  for (let i = 0; i < 26; i++) for (let j = 0; j < 9; j++) {
    const x = FX - 8 + i * 0.62 + (j % 2) * 0.3, z = -6 + j * 0.62, h = 1.3 + ((i * 7 + j * 3) % 5) * 0.1;
    const s = E.group(null, [x, 0, z]);
    E.cyl(0.025, 0.03, h, stalkM, [0, 0, 0], { parent: s, seg: 5 });
    E.cone(0.1, 0.4, headM, [0, h - 0.05, 0], { parent: s, seg: 6 });
    s.rotation.z = 0.06 * Math.sin(i + j); R.stalks.push(s);
  }
  R.fieldRats = [];
  for (let k = 0; k < 9; k++) { const r = makeRat(E, null, 1.7); r.position.set(FX, 0, -3); R.fieldRats.push(r); }
  S.signpost(FX - 8.5, -1.0, "ARPA TARLASI", { w: 1.9 });

  // ================= PARLAMENTO (PX) =================
  S.room({ x: PX, w: 12, d: 10, h: 5.5, wall: T.wallpaper("#9a2a32", "#8a2028", "diamond"), floor: T.marble("#e8e0d0"), floorRep: 0.3, window: false, door: false });
  S.counter(PX, -3.4, { w: 3, col: "#c9a24a", top: "#e8c45a" });
  E.label(T.sign("PROVENCE PARLAMENTOSU", { bg: "#c9a24a", fg: "#2b2633", border: "#7a5a1a", size: 110 }), 4.2, 0.6, [PX, 4.3, -4.95]);
  for (const x of [-4, 4]) E.cyl(0.3, 0.35, 5.5, E.mat("#f4ecd6"), [PX + x, 0, -4.4], { seg: 16 });
  S.rug(PX, 0, 3, 8, "#b8262e");

  // ================= KARAKTERLER =================
  E.actor("judge", { skin: "#f6dcc0", shirt: "#2b2633", dress: "#2b2633", hair: "long", hairCol: "#f2efe6", glasses: true, seed: 5, build: "stout" });
  E.actor("lawyer", { skin: "#f0d0b0", shirt: "#1d1d2a", dress: "#1d1d2a", tie: "#ffffff", hat: "beret", hatCol: "#1d1d2a", moustache: "#3a2a20", seed: 9 });
  E.actor("lawyerR", { skin: "#f0d0b0", shirt: "#b8262e", dress: "#b8262e", tie: "#ffffff", hat: "beret", hatCol: "#b8262e", moustache: "#9a9a9a", beard: "#9a9a9a", seed: 9 });
  E.actor("clerk", { skin: "#e9c3a0", shirt: "#5a4a7a", jacket: "#3b2f52", hat: "bowler", seed: 13 });
  const coats = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#2f5f6a", "#7b5ac9", "#c2843a", "#a8343e"];
  for (let i = 0; i < 8; i++) { const w = i % 3 === 1; E.actor("v" + i, { shirt: coats[i], dress: w ? coats[(i + 3) % 8] : null, apron: !w && i % 2 ? "#f4efe4" : null, hair: w ? "long" : "short", hairCol: ["#2a1d16", "#7a4a2a", "#c9a24a"][i % 3], hat: w ? null : ["cap", "beret", "fedora", null][i % 4], seed: 60 + i * 7, skin: ["#fbf5ea", "#f6dcc0", "#e9c3a0", "#c98f66"][i % 4], moustache: i % 4 === 0 ? "#3a2a20" : null }); }
}

const nameCard = (title, sub) => (g, w) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(470, 60 + Math.max(title.length, sub.length) * 26) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${42 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};


// ---------- KAPAK (ilk kare): videonun ana karakteri + üstte büyük başlık ----------
const coverTitle = (lines, vurgu = 1) => (g, w, h) => {
  const k = w / 1080, maxW = w - 110 * k; let y = 270 * k; // Instagram 3:4 kırpması (y≈240–1680) içinde kalsın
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

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  R.ratDock.visible = true; R.ratHole.visible = false; R.stamp.visible = false; R.lawTable.visible = true;
  R.ratDock.position.set(2.7, 1.04, -1.2); R.ratDock.rotation.set(0, -Math.PI * 0.62, 0); R.ratDock.userData.body.position.y = 0;
  R.cats.forEach((c) => (c.visible = false)); R.ratsPeek.forEach((r) => (r.visible = false)); R.fieldRats.forEach((r) => (r.visible = false));
  const judge = (o = {}) => A.push({ id: "judge", pos: [0, 0.35, -4.3], st: st(5, { face: "angry", arms: "cross", look: 0.3, ...o }) });

  switch (sh.name) {
    case "cover": { // kapak: sanık fare yakın planda, yıldızlar, büyük başlık
      light = "day";
      R.ratDock.userData.body.position.y = 0.04;
      judge({ face: "angry", arms: "point", look: 0.7 });
      cam = { pos: [2.45, 1.5, 0.75], look: [2.7, 1.42, -1.2], fov: 34, roll: 0 };
      dof = { focus: [2.7, 1.25, -1.2], amount: 7 };
      FXL.push({ kind: "stars", pos: [2.7, 1.62, -1.0], size: 0.9, t: 0.2 }, { kind: "sweat", pos: [2.92, 1.5, -1.05], size: 0.14 });
      overlay = coverTitle(["FARELERE", "DAVA AÇILDI!"], 1);
      break;
    }
    case "hook": {
      judge({ face: f > 40 ? "angry" : "smug", arms: f > 40 ? "point" : "cross", look: 0.7 });
      cam = E.camAt(f, [{ f: 0, pos: [0.9, 2.2, 4.4], look: [1.0, 1.6, -2.4], fov: 58 }, { f: 95, pos: [2.3, 1.55, 1.4], look: [2.7, 1.25, -1.2], fov: 40 }]);
      dof = { focus: X.keyed(f, [[0, 6], [95, 2.7]]), amount: 5 };
      if (f > 45) FXL.push({ kind: "exclaim", pos: [-0.6, 3.6, -4.1], size: 0.8 * X.back(X.span(f, 45, 53)) });
      FXL.push({ kind: "sweat", pos: [2.95, 1.55, -1.1], size: 0.16 });
      break;
    }
    case "won": {
      R.ratDock.userData.body.position.y = 0.08 * Math.abs(Math.sin(f / 4));
      judge({ face: "shock", arms: "up", look: 0.6 });
      cam = E.camAt(f, [{ f: 96, pos: [2.2, 1.5, 1.2], look: [2.7, 1.25, -1.2], fov: 40 }, { f: 148, pos: [2.3, 1.45, 0.9], look: [2.7, 1.25, -1.2], fov: 37 }]);
      dof = { focus: [2.7, 1.3, -1.2], amount: 9 };
      FXL.push({ kind: "check", pos: [2.7, 1.75, -1.1], size: 0.4 * X.back(X.span(f, 108, 118)) }, { kind: "stars", pos: [2.7, 1.6, -1.0], size: 0.9, t: t / 30 });
      break;
    }
    case "past": {
      light = "golden"; flash = flashIn(149, 6);
      cam = E.camAt(f, [{ f: 149, pos: [VX - 2, 6, 9], look: [VX, 2.5, -8], fov: 50 }, { f: 189, pos: [VX - 1, 4.5, 6], look: [VX, 2.2, -8], fov: 48 }]);
      for (let i = 0; i < 3; i++) A.push({ id: "v" + i, pos: [VX - 4 + i * 3 + t * 0.02, 0, -3 + (i % 2)], st: st(10 + i, { legs: "walk", phase: t / 24 + i * 0.3, face: "neutral" }), flip: i === 1 });
      focusPt = [VX, 0, -4];
      break;
    }
    case "field": {
      light = "golden";
      const prog = X.span(f, 235, 300);
      R.stalks.forEach((s) => { const k = (s.position.x - (FX - 8)) / 16; const gone = X.smooth(Math.max(0, Math.min(1, (prog * 1.25 - k) * 6))); s.scale.setScalar(Math.max(0.001, 1 - gone)); });
      R.fieldRats.forEach((r, k) => { r.visible = true; const x = FX - 6 + ((t * 0.09 + k * 1.4) % 12), z = -5.0 + (k % 5) * 1.0; r.position.set(x, 0, z); r.rotation.y = 0; r.userData.body.position.y = 0.05 * Math.abs(Math.sin(f / 3 + k)); });
      cam = E.camAt(f, [{ f: 190, pos: [FX - 1, 1.3, 1.6], look: [FX, 0.8, -3], fov: 50 }, { f: 305, pos: [FX, 3.4, 4.8], look: [FX, 0.5, -3], fov: 54 }]);
      dof = { focus: X.keyed(f, [[190, 5], [305, 7]]), amount: 5 }; focusPt = [FX, 0, -3];
      if (f > 270) FXL.push({ kind: "dust", pos: [FX + 3, 0.6, -2.5], size: 1.6, t: (f - 270) / 35 });
      break;
    }
    case "angry": {
      light = "day";
      for (let i = 0; i < 5; i++) A.push({ id: "v" + i, pos: [VX - 2.4 + i * 1.2, 0, -3.4 + (i % 2) * 0.7], st: st(20 + i, { face: i % 2 ? "angry" : "determined", arms: f > 346 && i % 2 === 0 ? "point" : i === 1 ? "up" : "hip", look: 0.2, bob: 10 * Math.abs(Math.sin(f / 5 + i)) }) });
      FXL.push({ kind: "anger", pos: [VX - 1.7, 2.7, -3], size: 0.45 }, { kind: "anger", pos: [VX + 1.9, 2.8, -2.6], size: 0.4 });
      cam = E.camAt(f, [{ f: 306, pos: [VX, 1.8, 3.6], look: [VX, 1.5, -3.2], fov: 46 }, { f: 387, pos: [VX + 0.3, 1.7, 2.2], look: [VX, 1.55, -3.2], fov: 44 }]);
      shakeCam(cam, 306, 0.06, 10);
      dof = { focus: [VX, 1.5, -3.2], amount: 4 }; focusPt = [VX, 0, -3];
      break;
    }
    case "accused": {
      R.ratDock.rotation.y = -Math.PI * 0.5;
      cam = E.camAt(f, [{ f: 388, pos: [2.5, 1.35, 0.5], look: [2.7, 1.25, -1.2], fov: 34 }, { f: 416, pos: [2.52, 1.33, 0.25], look: [2.7, 1.25, -1.2], fov: 30 }]);
      shakeCam(cam, 388, 0.04, 8);
      dof = { focus: [2.75, 1.28, -1.2], amount: 10 };
      FXL.push({ kind: "sweat", pos: [2.9, 1.5, -1.05], size: 0.14 }, { kind: "question", pos: [2.45, 1.6, -1.1], size: 0.22 * X.back(X.span(f, 392, 400)) });
      break;
    }
    case "lawyer": {
      const x = X.keyed(f, [[417, -5.2], [460, -2.6]]);
      judge({ face: "neutral", arms: "present", look: -0.6 });
      A.push({ id: "lawyer", pos: [x, 0, -0.6], st: st(9, { legs: f < 460 ? "walk" : "stand", phase: t / 22, face: f < 460 ? "determined" : "smug", arms: f < 460 ? "hang" : "hip", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 417, pos: [-1.2, 1.8, 3.6], look: [-2.8, 1.6, -1.0], fov: 44 }, { f: 489, pos: [-1.8, 1.8, 2.6], look: [-2.6, 1.7, -0.8], fov: 40 }]);
      dof = { focus: [x, 1.6, -0.6], amount: 6 };
      overlay = nameCard("Barthélemy de Chasseneuz", "farelerin avukatı");
      break;
    }
    case "summon": case "summon2": {
      R.ratDock.visible = false;
      const two = sh.name === "summon2";
      A.push({ id: "clerk", pos: [0.9, 0, -2.4], st: st(13, { face: two ? "nervous" : "talk", arms: "hold", prop: { kind: "scroll", hand: "r" }, talk: E.talk(f, sh.f0, sh.f1) * 0.6, look: 0.4 }) });
      judge({ face: two ? "angry" : "neutral", arms: two ? "cross" : "present", look: 0.6 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, 2.0, 2.8], look: [0.6, 1.8, -2.8], fov: 44 }, { f: sh.f1 - 1, pos: [0.6, 1.95, 2.2], look: [0.7, 1.85, -2.8], fov: 42 }]);
      dof = { focus: [0.9, 1.6, -2.4], amount: 5 };
      break;
    }
    case "empty1": case "empty2": {
      R.ratDock.visible = false;
      const two = sh.name === "empty2";
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.7, 1.6, 1.4], look: [2.7, 1.1, -1.2], fov: two ? 34 : 40 }, { f: sh.f1 - 1, pos: [2.7, 1.55, 1.1], look: [2.7, 1.1, -1.2], fov: two ? 30 : 38 }]);
      dof = { focus: [2.7, 1.1, -1.2], amount: 6 };
      FXL.push({ kind: "question", pos: [2.7, 1.45, -1.1], size: 0.35 * X.back(X.span(f, sh.f0 + 4, sh.f0 + 12)) });
      if (two) FXL.push({ kind: "zzz", pos: [3.1, 1.5, -1.1], size: 0.4, t: t / 30 });
      break;
    }
    case "answer": {
      R.ratDock.visible = false;
      const idea = f >= 700;
      A.push({ id: "lawyer", pos: [-2.6, 0, -0.6], st: st(9, { face: idea ? "sly" : "smug", arms: idea ? "up" : "hip", look: 0.4 }) });
      cam = E.camAt(f, [{ f: 668, pos: [-1.9, 1.75, 1.9], look: [-2.6, 1.75, -0.6], fov: 40 }, { f: 745, pos: [-2.1, 1.75, 1.3], look: [-2.6, 1.85, -0.6], fov: 38 }]);
      dof = { focus: [-2.6, 1.7, -0.6], amount: 8 };
      if (idea) FXL.push({ kind: "idea", pos: [-2.25, 2.95, -0.5], size: 0.6 * X.back(X.span(f, 700, 710)) });
      break;
    }
    case "speech": {
      R.ratDock.visible = false;
      A.push({ id: "lawyer", pos: [-2.6, 0, -0.6], st: st(9, { face: "talk", arms: "present", look: 0.6, talk: E.talk(f, 746, 801) }) });
      judge({ face: "think", arms: "chin", look: -0.6 });
      cam = E.camAt(f, [{ f: 746, pos: [-1.3, 1.85, 2.9], look: [-2.2, 1.7, -1.2], fov: 46 }, { f: 801, pos: [-1.6, 1.8, 2.3], look: [-2.4, 1.7, -1.0], fov: 44 }]);
      dof = { focus: [-2.6, 1.7, -0.6], amount: 4 };
      break;
    }
    case "hole": {
      light = "night";
      const back = X.smooth(X.span(f, 878, 890));
      R.ratsPeek.forEach((r, i) => { r.visible = true; const out = X.smooth(X.span(f, 812 + i * 8, 830 + i * 8)) * (1 - back); r.position.z = -3.95 + 0.32 * out - i * 0.03; r.userData.body.position.y = 0.02 * Math.sin(f / 4 + i); });
      cam = E.camAt(f, [{ f: 802, pos: [VX + 20.5, 0.6, -0.6], look: [VX + 20, 0.4, -3.8], fov: 40 }, { f: 899, pos: [VX + 20.4, 0.55, -1.2], look: [VX + 20, 0.38, -3.8], fov: 36 }]);
      dof = { focus: [VX + 20, 0.3, -3.7], amount: 9 }; focusPt = [VX + 20, 0, -3.5];
      if (f > 878) FXL.push({ kind: "sweat", pos: [VX + 20.3, 0.7, -3.4], size: 0.16 });
      break;
    }
    case "cats": {
      light = "night";
      R.cats.forEach((c, i) => { c.visible = f >= 900 + i * 2; c.scale.setScalar(Math.max(0.001, X.back(X.span(f, 900 + i * 2, 908 + i * 2)))); });
      cam = E.camAt(f, [{ f: 900, pos: [VX + 20, 1.2, 3.2], look: [VX + 20, 1.4, -3.6], fov: 54 }, { f: 945, pos: [VX + 20, 1.6, 4.4], look: [VX + 20, 1.6, -3.6], fov: 56 }]);
      dof = { focus: [VX + 20, 1, -2.5], amount: 3 }; focusPt = [VX + 20, 0, -2.5];
      shakeCam(cam, 900, 0.05, 8);
      break;
    }
    case "shrug": {
      light = "day";
      R.cats.forEach((c) => { c.visible = true; c.scale.setScalar(1); });
      for (let i = 0; i < 3; i++) A.push({ id: "v" + (i + 2), pos: [VX + 18.4 + i * 1.4, 0, 0.4 + (i % 2) * 0.4], st: st(30 + i, { face: ["smug", "neutral", "grin"][i], arms: i === 1 ? "cross" : "shrug", look: -0.2 }) });
      cam = E.camAt(f, [{ f: 946, pos: [VX + 20, 2.2, 5.6], look: [VX + 20, 1.3, -2.4], fov: 52 }, { f: 1001, pos: [VX + 20.4, 2.0, 4.8], look: [VX + 20, 1.3, -2.4], fov: 50 }]);
      dof = { focus: [VX + 20, 1.2, 0.5], amount: 3 }; focusPt = [VX + 20, 0, -1];
      break;
    }
    case "drop": {
      R.ratDock.visible = false; R.stamp.visible = f >= 1004;
      R.stamp.scale.setScalar(Math.max(0.001, X.back(X.span(f, 1004, 1012)))); R.stamp.rotation.set(0, 0, -0.12);
      judge({ face: "sad", arms: "shrug", look: 0 });
      cam = E.camAt(f, [{ f: 1002, pos: [0, 2.3, 2.4], look: [0, 2.2, -3.5], fov: 44 }, { f: 1039, pos: [0, 2.3, 1.8], look: [0, 2.25, -3.5], fov: 42 }]);
      shakeCam(cam, 1004, 0.07, 10);
      dof = { focus: [0, 2.3, -3.2], amount: 3 };
      break;
    }
    case "years": {
      light = "golden"; flash = flashIn(1040, 6);
      A.push({ id: "lawyerR", pos: [PX, 0.35, -3.9], st: st(9, { face: "smug", arms: f > 1100 ? "cheer" : "present", look: 0 }) });
      [[-1.5, -1.4], [-0.6, -0.6], [0.6, -0.6], [1.5, -1.4], [-1.2, 0.4], [1.2, 0.4]].forEach(([x, z], i) => A.push({ id: "v" + i, pos: [PX + x, 0, z], st: st(40 + i, { face: ["wow", "happy", "laugh", "grin", "happy", "wow"][i], arms: ["cheer", "up", "cheer", "wave", "up", "cheer"][i], phase: f / 30, bob: 12 * Math.abs(Math.sin(f / 6 + i)), look: x > 0 ? -0.5 : 0.5 }) }));
      FXL.push({ kind: "stars", pos: [PX, 3.4, -3.8], size: 1.5, t: t / 30 }, { kind: "sparkle", pos: [PX + 0.6, 3.0, -3.7], size: 0.9, t: t / 30 });
      cam = E.camAt(f, [{ f: 1040, pos: [PX, 2.6, 4.4], look: [PX, 1.9, -3.5], fov: 52 }, { f: 1161, pos: [PX, 2.4, 2.4], look: [PX, 2.1, -3.8], fov: 46 }]);
      dof = { focus: [PX, 2, -3.9], amount: 3 };
      overlay = nameCard("Barthélemy de Chasseneuz", "Provence Parlamentosu başkanı");
      break;
    }
    case "end": {
      R.ratDock.visible = false; R.lawTable.visible = false; light = "interior";
      A.push({ id: "lawyerR", pos: [0.6, 0, 0.8], st: st(9, { face: "smug", arms: "cross", look: 0.8 }) });
      R.ratHole.visible = f >= 1195;
      R.ratHole.position.z = -4.95 + 0.35 * X.smooth(X.span(f, 1195, 1210));
      cam = E.camAt(f, [{ f: 1162, pos: [1.4, 2.0, 3.6], look: [-1.6, 1.2, -2.8], fov: 50 }, { f: 1215, pos: [-2.6, 0.95, -1.6], look: [-4.4, 0.35, -4.7], fov: 40 }, { f: 1252, pos: [-2.9, 0.85, -2.0], look: [-4.4, 0.35, -4.7], fov: 38 }]);
      dof = { focus: X.keyed(f, [[1162, 3.4], [1215, 3.6]]), amount: 4 };
      if (f >= 1212) FXL.push({ kind: "hearts", pos: [-4.2, 0.8, -4.3], size: 0.35, t: (f - 1212) / 30 });
      fade = 1 - X.span(f, 1238, 1252) * 0.6;
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
