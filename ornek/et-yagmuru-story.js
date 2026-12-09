// Kentaki Et Yağmuru — cizgi-short hikâyesi (~34 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [52, "taste"], [116, "year"], [202, "soap"], [278, "sky"], [323, "rain"],
  [414, "small"], [473, "big"], [530, "men"], [597, "verdict"], [680, "lab"], [736, "algae"], [761, "fall"],
  [796, "answer"], [866, "vultures"], [904, "twist"]];
const END = 1043;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const TX = 24, LX = -300; // tadım köşesi (aynı çiftlik), laboratuvar
const TOP = 0.95; // masa üstü
let R = {};
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------- et parçası (karikatür pembe, kan yok) ----------
function makeMeat(E) {
  const g = E.group(null);
  E.sphere(0.5, E.mat("#e98a8f"), [0, 0, 0], { parent: g, scale: [1.25, 0.55, 0.95] });
  E.sphere(0.32, E.mat("#f7dcd0"), [0.32, 0.08, 0.1], { parent: g, scale: [0.9, 0.5, 1.2] });
  E.sphere(0.22, E.mat("#d46f78"), [-0.3, 0.12, -0.12], { parent: g, scale: [1, 0.6, 1] });
  g.visible = false; return g;
}
function setMeat(m, x, y, z, s, spin = 0) { m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.rotation.set(spin * 0.7, spin, spin * 0.4); }

// gözler: kafa küresinin YÜZEYİNDE (beyaz + siyah bebek)
function eyes(E, parent, c, r, dirs) {
  const white = E.mat("#ffffff"), ink = E.mat("#1d1622");
  for (const d of dirs) {
    const L = Math.hypot(...d), n = d.map((v) => v / L);
    E.sphere(r * 0.42, white, [c[0] + n[0] * r * 0.86, c[1] + n[1] * r * 0.86, c[2] + n[2] * r * 0.86], { parent });
    E.sphere(r * 0.22, ink, [c[0] + n[0] * r * 1.2, c[1] + n[1] * r * 1.2, c[2] + n[2] * r * 1.2], { parent });
  }
}

// ---------- akbaba (+x yönüne bakar) ----------
function makeVulture(E) {
  const g = E.group(null), body = E.group(g);
  const dark = E.mat("#2e2a30"), dark2 = E.mat("#3d3640"), ruff = E.mat("#efe6dc"), skin = E.mat("#d9707a"), beak = E.mat("#e8d6a0");
  E.sphere(0.4, dark, [0, 0, 0], { parent: body, scale: [1.5, 0.75, 0.85] });
  E.cone(0.28, 0.6, dark2, [-0.75, -0.02, 0], { parent: body, rot: [0, 0, Math.PI / 2], seg: 8 });
  E.sphere(0.2, ruff, [0.5, 0.12, 0], { parent: body, scale: [1, 0.9, 1.2] });
  const hc = [0.78, 0.3, 0];
  E.sphere(0.17, skin, hc, { parent: body });
  E.cone(0.07, 0.22, beak, [0.99, 0.26, 0], { parent: body, rot: [0, 0, -Math.PI / 2 - 0.4], seg: 8 });
  eyes(E, body, hc, 0.17, [[0.55, 0.35, 0.75], [0.55, 0.35, -0.75]]);
  const wings = [-1, 1].map((s) => {
    const w = E.group(body, [0, 0.12, 0.22 * s]);
    E.sphere(0.5, dark2, [0, 0, 0.7 * s], { parent: w, scale: [0.85, 0.09, 1.5] });
    for (let i = 0; i < 4; i++) E.sphere(0.14, dark, [-0.3 + i * 0.17, 0, 1.4 * s], { parent: w, scale: [0.8, 0.3, 1.6] });
    return w;
  });
  g.userData = { body, wings }; g.visible = false; return g;
}
function setVulture(v, o) {
  const u = v.userData; v.visible = true;
  v.position.set(o.x, o.y, o.z); v.rotation.set(0, o.ry || 0, o.bank || 0); v.scale.setScalar(o.s || 1);
  const a = 0.55 * Math.sin((o.flap || 0) * Math.PI * 2);
  u.wings[0].rotation.x = a; u.wings[1].rotation.x = -a;
  const fold = o.fold ? 0.35 : 1; u.wings[0].scale.set(1, 1, fold); u.wings[1].scale.set(1, 1, fold);
}

// ---------- koyun / geyik (düşünce oyuncakları) ----------
function makeSheep(E) {
  const g = E.group(null), wool = E.mat("#f7f3ea"), face = E.mat("#3a3238"), leg = E.mat("#3a3238");
  for (const [x, y, z, r] of [[0, 0.75, 0, 0.42], [-0.3, 0.8, 0.12, 0.3], [0.28, 0.8, -0.1, 0.3], [0, 1.0, 0.05, 0.3], [-0.2, 0.72, -0.25, 0.28]]) E.sphere(r, wool, [x, y, z], { parent: g });
  for (const [x, z] of [[-0.22, 0.18], [0.22, 0.18], [-0.22, -0.18], [0.22, -0.18]]) E.cyl(0.05, 0.05, 0.45, leg, [x, 0, z], { parent: g, seg: 6 });
  const hc = [0, 0.95, 0.45];
  E.sphere(0.2, face, hc, { parent: g, scale: [0.9, 1.05, 1] });
  E.sphere(0.13, wool, [0, 1.12, 0.42], { parent: g });
  for (const s of [-1, 1]) E.sphere(0.07, face, [0.2 * s, 0.98, 0.4], { parent: g, scale: [1.6, 0.6, 0.8] });
  eyes(E, g, hc, 0.2, [[-0.4, 0.25, 0.9], [0.4, 0.25, 0.9]]);
  g.visible = false; return g;
}
function makeDeer(E) {
  const g = E.group(null), fur = E.mat("#b0743e"), light = E.mat("#f0dcc0"), dark = E.mat("#5a3a20"), horn = E.mat("#e8d6b0");
  E.sphere(0.4, fur, [0, 0.95, 0], { parent: g, scale: [0.8, 0.75, 1.3] });
  for (const [x, z] of [[-0.18, 0.32], [0.18, 0.32], [-0.18, -0.32], [0.18, -0.32]]) E.cyl(0.045, 0.05, 0.75, dark, [x, 0, z], { parent: g, seg: 6 });
  E.cyl(0.1, 0.13, 0.5, fur, [0, 1.1, 0.42], { parent: g, rot: [0.5, 0, 0], seg: 10 });
  const hc = [0, 1.5, 0.6];
  E.sphere(0.2, fur, hc, { parent: g });
  E.sphere(0.12, light, [0, 1.43, 0.78], { parent: g, scale: [0.9, 0.8, 1] });
  E.sphere(0.04, E.mat("#1d1622"), [0, 1.46, 0.89], { parent: g });
  for (const s of [-1, 1]) {
    E.sphere(0.08, fur, [0.2 * s, 1.68, 0.55], { parent: g, scale: [1.5, 0.6, 0.5] });
    E.cyl(0.025, 0.03, 0.45, horn, [0.1 * s, 1.66, 0.55], { parent: g, rot: [0, 0, -0.45 * s], seg: 6 });
    E.cyl(0.02, 0.025, 0.22, horn, [0.22 * s, 1.92, 0.55], { parent: g, rot: [0.5, 0, 0.3 * s], seg: 6 });
    E.cyl(0.02, 0.025, 0.2, horn, [0.27 * s, 1.95, 0.55], { parent: g, rot: [0, 0, -0.6 * s], seg: 6 });
  }
  eyes(E, g, hc, 0.2, [[-0.45, 0.25, 0.85], [0.45, 0.25, 0.85]]);
  g.visible = false; return g;
}

function makeCauldron(E, parent) {
  const g = E.group(parent), iron = E.mat("#2e2c34"), wood = E.mat("#7a4a2a");
  E.cyl(0.55, 0.42, 0.6, iron, [0, 0.35, 0], { parent: g, seg: 22 });
  E.cyl(0.5, 0.5, 0.04, E.mat("#f2ead2"), [0, 0.9, 0], { parent: g, seg: 22 }); // sabun
  E.cyl(0.6, 0.6, 0.06, iron, [0, 0.93, 0], { parent: g, seg: 22 });
  for (const a of [0, 2.1, 4.2]) E.cyl(0.035, 0.035, 0.45, iron, [0.4 * Math.cos(a), 0, 0.4 * Math.sin(a)], { parent: g, seg: 6 });
  for (const a of [0.3, 1.9, 3.5]) E.box(0.7, 0.1, 0.1, wood, [0.15 * Math.cos(a), 0.02, 0.15 * Math.sin(a)], { parent: g, rot: [0, a, 0] });
  E.cone(0.16, 0.35, E.mat("#ffb03a", { emissive: "#ff8a1a", glow: 0.8 }), [0, 0.05, 0], { parent: g, seg: 8 });
  const paddle = E.group(g, [0.15, 0.9, 0]);
  E.cyl(0.03, 0.03, 1.1, wood, [0, 0, 0], { parent: paddle, rot: [0, 0, -0.5], seg: 6 });
  g.userData = { paddle };
  return g;
}

export function build(E) {
  const { S, T } = E;
  // ================= ÇİFTLİK =================
  E.ground(T.grass("#7fae4e"), 320, 0.22);
  E.box(3.2, 0.02, 40, E.mat("#b88a5a", { map: T.dirt("#b88a5a") }), [-3.2, 0, -8], { texel: 0.5 });
  S.building(-6, -9, { w: 6.5, d: 5, floors: 1, wall: "#f2e6cc", roof: "#6b3a2a" });
  const barn = E.group(null, [9, 0, -12]);
  E.box(6, 4, 5, E.mat("#b8392e", { map: T.planks("#b8392e", 6) }), [0, 0, 0], { parent: barn });
  E.box(6.6, 0.3, 5.4, E.mat("#f4efe4"), [0, 4, 0], { parent: barn });
  E.box(1.8, 2.4, 0.1, E.mat("#f4efe4"), [0, 0, 2.52], { parent: barn });
  S.fence(-9, 13, -4.2, { col: "#f4efe4" });
  S.fence(18, 32, -4.2, { col: "#f4efe4" });
  S.tree(-12, -6, { type: "round", s: 1.3 }); S.tree(4, -16, { type: "round", s: 1.5 }); S.tree(16, -8, { type: "round", s: 1.2 }); S.tree(-16, -14, { type: "pine", s: 1.4 });
  S.tree(30, -8, { type: "round", s: 1.3 }); S.tree(21, -14, { type: "pine", s: 1.3 });
  for (let i = 0; i < 10; i++) S.bush(-9 + i * 2.3, -4.8, 0.7 + (i % 3) * 0.15, i % 2 ? "#6f9a3e" : "#86a84a");
  S.hills({ z: -80, col: "#8fb35a" }); S.mountains({ z: -170 });
  R.sun = E.sphere(6, E.flat("#fff2a8", { fog: false }), [40, 75, -120]);
  R.cauldron = makeCauldron(E, null); R.cauldron.position.set(0.7, 0, 0.3);
  R.stump = E.group(null, [-0.9, 0, 0.9]);
  E.cyl(0.38, 0.42, 0.55, E.mat("#8a5a32", { map: T.wood("#8a5a32") }), [0, 0, 0], { parent: R.stump, seg: 16 });
  E.cyl(0.36, 0.36, 0.02, E.mat("#e2c08a"), [0, 0.55, 0], { parent: R.stump, seg: 16 });
  R.sign = E.group(null, [-2.0, 0, 2.0]);
  for (const x of [-0.85, 0.85]) E.cyl(0.06, 0.06, 2.4, E.mat("#8a6a46"), [x, 0, 0], { parent: R.sign, seg: 6 });
  E.label(T.sign("KENTAKİ", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", size: 130, sub: "1876" }), 2.1, 0.95, [0, 1.75, 0.07], { parent: R.sign });

  // tadım köşesi
  R.table = S.table(TX, 0, { w: 1.4, d: 0.9, col: "#8a5a32" });
  E.cyl(0.32, 0.28, 0.04, E.mat("#f4f4f4"), [TX, TOP, 0], { seg: 20 });
  R.bite = makeMeat(E);

  // ================= LABORATUVAR =================
  S.room({ x: LX, w: 9, d: 7, h: 4.2, wall: T.wallpaper("#cfd8c4", "#c2ccb6", "dots"), floor: T.tiles("#e8e0d0", "#b8ac98", 8), floorRep: 0.4, window: true, door: false });
  S.desk(LX, -1.8);
  E.label(T.sign("LABORATUVAR", { bg: "#2f5a4a", fg: "#f4ecd6", border: "#1d3a2e", size: 120, sub: "1876" }), 2.6, 0.7, [LX, 3.3, -3.45]);
  S.shelf(LX + 3.0, -3.1);
  const glass = E.mat("#bfe2ee"), brass = E.mat("#c9a24a"), iron = E.mat("#3a3d44");
  R.micro = E.group(null, [LX - 0.6, TOP, -1.6]);
  E.box(0.3, 0.05, 0.25, iron, [0, 0, 0], { parent: R.micro });
  E.cyl(0.03, 0.03, 0.45, brass, [-0.08, 0.05, 0], { parent: R.micro, seg: 8 });
  E.cyl(0.05, 0.045, 0.32, brass, [0.02, 0.32, 0], { parent: R.micro, rot: [0, 0, 0.35], seg: 10 });
  R.jar = E.group(null, [LX + 0.2, TOP, -1.5]);
  E.cyl(0.16, 0.16, 0.34, glass, [0, 0, 0], { parent: R.jar, seg: 18 });
  E.cyl(0.17, 0.17, 0.05, brass, [0, 0.34, 0], { parent: R.jar, seg: 18 });
  const jm = makeMeat(E); jm.visible = true; jm.position.set(0, 0.12, 0.17); jm.scale.setScalar(0.2); R.jar.add(jm);
  R.jar2 = E.group(null, [LX + 0.75, TOP, -1.5]);
  E.cyl(0.13, 0.13, 0.3, glass, [0, 0, 0], { parent: R.jar2, seg: 18 });
  E.sphere(0.1, E.mat("#5f9a3a"), [0, 0.12, 0.14], { parent: R.jar2, scale: [1, 0.7, 1] });
  E.label(T.sign("YOSUN?", { bg: "#f4ecd6", fg: "#2f6a2a", border: "#2f6a2a", size: 120 }), 0.55, 0.22, [LX + 0.75, TOP + 0.55, -1.55]);
  R.paper = E.group(null, [LX - 1.3, 0, -3.4]);
  E.label(T.newspaper("BİLİMSEL AÇIKLAMA", { date: "1876" }), 1.3, 1.6, [0, 2.0, 0.02], { parent: R.paper });

  // ================= ET YAĞMURU HAVUZU =================
  R.meats = []; for (let k = 0; k < 70; k++) R.meats.push(makeMeat(E));
  R.big = makeMeat(E);
  R.vultures = []; for (let k = 0; k < 6; k++) R.vultures.push(makeVulture(E));
  R.sheep = makeSheep(E); R.deer = makeDeer(E);

  // ================= KARAKTERLER =================
  E.actor("mrs", { skin: "#f6dcc0", dress: "#7a5aa0", apron: "#f4efe4", hair: "bun", hairCol: "#7a4a2a", seed: 5 });
  E.actor("m1", { skin: "#efc8a0", shirt: "#b8562e", pants: "#4a3a2a", hat: "fedora", hatCol: "#6b4a2a", moustache: "#3a2a20", seed: 9 });
  E.actor("m2", { skin: "#f6dcc0", shirt: "#3f6fb5", pants: "#3a3a4a", hat: "bowler", hatCol: "#2b2633", beard: "#7a4a2a", seed: 13 });
  E.actor("sc1", { skin: "#f6dcc0", shirt: "#f4f4f4", jacket: "#e6ecef", tie: "#2f5fb5", glasses: true, hair: "part", hairCol: "#9a9a9a", moustache: "#9a9a9a", seed: 31, build: "stout" });
  E.actor("sc2", { skin: "#e9c3a0", shirt: "#f4f4f4", jacket: "#dde4e8", tie: "#b8262e", hair: "short", hairCol: "#2a1d16", beard: "#2a1d16", seed: 35 });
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

// et yağmuru: n parça, merkez (cx,cz), yarıçap rad, başlangıç f0, hız v (m/kare), boyut s0..s1
function rain(f, { f0, n, cx, cz, rad, v = 0.22, s0 = 0.12, s1 = 0.3, y0 = 9, spread = 45, drift = 0, off = 0, land = true, keepOut = null, xOut = null }) {
  for (let k = 0; k < n; k++) {
    const m = R.meats[(k + off) % R.meats.length];
    const sk = f0 + hash(k + off) * spread, dt = f - sk;
    if (dt < 0) continue;
    const ang = hash(k * 3.1 + off) * Math.PI * 2, rr = Math.sqrt(hash(k * 7.7 + off)) * rad;
    let x = cx + Math.cos(ang) * rr + (drift ? Math.sin(dt / 9 + k) * drift : 0), z = cz + Math.sin(ang) * rr;
    for (const ko of (keepOut || [])) { const dx = x - ko[0], dz = z - ko[1], d = Math.hypot(dx, dz); if (d < ko[2]) { x = ko[0] + dx / (d || 1) * ko[2]; z = ko[1] + dz / (d || 1) * ko[2]; } }
    if (xOut && Math.abs(x - xOut[0]) < xOut[1]) x = xOut[0] + Math.sign(x - xOut[0] || 1) * (xOut[1] + Math.abs(x - xOut[0]) * 0.6);
    const s = s0 + (s1 - s0) * hash(k * 5.3 + off);
    let y = y0 + hash(k * 2.2) * 3 - v * dt;
    const ground = s * 0.25;
    if (y < ground) { if (!land) continue; y = ground; setMeat(m, x, y, z, s, k); }
    else setMeat(m, x, y, z, s, k + dt * 0.12);
  }
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  // her kare: hepsini gizle / sıfırla
  R.meats.forEach((m) => (m.visible = false)); R.big.visible = false; R.bite.visible = false;
  R.vultures.forEach((v) => (v.visible = false)); R.sheep.visible = false; R.deer.visible = false;
  R.sign.visible = sh.name === "year";
  R.cauldron.userData.paddle.rotation.y = f / 12;

  switch (sh.name) {
    case "cover": {
      A.push({ id: "mrs", pos: [0, 0, 0.9], st: st(5, { face: "shock", arms: "up", look: 0.2 }) });
      [[-0.55, 2.55, 1.3, 0.22], [0.6, 2.3, 1.4, 0.18], [0.25, 2.9, 0.8, 0.25], [-0.6, 1.25, 1.6, 0.16], [0.7, 1.4, 1.2, 0.2], [-0.8, 3.1, 0.6, 0.22]]
        .forEach(([x, y, z, s], k) => setMeat(R.meats[k], x, y, z, s, k * 1.3));
      cam = { pos: [0.15, 1.75, 3.6], look: [0, 2.05, 0.9], fov: 50, roll: 0 };
      dof = { focus: [0, 1.75, 0.9], amount: 5 };
      FXL.push({ kind: "stars", pos: [0.45, 2.15, 1.0], size: 0.5, t: 0.2 }, { kind: "exclaim", pos: [-0.5, 2.25, 1.0], size: 0.35 });
      overlay = coverTitle(["GÖKTEN", "ET YAĞDI!"], 1);
      break;
    }
    case "hook": {
      rain(f, { f0: -10, n: 40, cx: 0, cz: -0.5, rad: 3, v: 0.2, spread: 50, s0: 0.12, s1: 0.3, keepOut: [[0.2, 1.4, 0.6], [0.7, 0.3, 0.75], [-0.9, 0.9, 0.5]] });
      A.push({ id: "m1", pos: [0.2, 0, 1.4], st: st(9, { face: f > 30 ? "wow" : "shock", arms: "up", look: 0.3 }) });
      cam = E.camAt(f, [{ f: 2, pos: [0.4, 1.3, 6.4], look: [0, 1.7, 0], fov: 56 }, { f: 51, pos: [0.4, 1.5, 5.0], look: [0.1, 1.35, 0.6], fov: 52 }]);
      dof = { focus: [0.2, 1.6, 1.4], amount: 3 };
      if (f > 14) FXL.push({ kind: "exclaim", pos: [0.55, 2.55, 1.5], size: 0.45 * X.back(X.span(f, 14, 22)) });
      break;
    }
    case "taste": {
      const bite = f >= 92;
      setMeat(R.bite, TX, TOP + 0.08, 0.05, bite ? 0.2 : 0.3, 0.4);
      A.push({ id: "m1", pos: [TX - 0.5, 0, -0.35], st: st(9, { face: bite ? "think" : "sly", arms: bite ? "chin" : "point", talk: bite ? E.talk(f, 92, 115) : 0, look: 0.5 }) });
      A.push({ id: "m2", pos: [TX + 0.5, 0, -0.35], st: st(13, { face: bite ? "happy" : "nervous", arms: bite ? "hip" : "hang", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 52, pos: [TX + 0.2, 1.7, 4.6], look: [TX, 1.25, -0.1], fov: 48 }, { f: 115, pos: [TX + 0.1, 1.65, 4.1], look: [TX, 1.3, -0.1], fov: 46 }]);
      dof = { focus: [TX, 1.3, -0.1], amount: 5 };
      if (bite) FXL.push({ kind: "question", pos: [TX - 0.25, 2.25, -0.3], size: 0.35 * X.back(X.span(f, 92, 100)) });
      break;
    }
    case "year": {
      flash = flashIn(116, 6);
      A.push({ id: "mrs", pos: [-0.15, 0, 0.2], st: st(5, { face: "neutral", arms: "hold", look: 0.3 }) });
      cam = E.camAt(f, [{ f: 116, pos: [2.5, 7.0, 14], look: [-1, 1.5, -3], fov: 52 }, { f: 201, pos: [-1.1, 2.0, 6.2], look: [-2.0, 1.7, 1.6], fov: 46 }]);
      dof = { focus: [-2.0, 1.8, 2.0], amount: 3 }; focusPt = [-1, 0, 0];
      break;
    }
    case "soap": {
      A.push({ id: "mrs", pos: [-0.15, 0, 0.2], st: st(5, { face: "happy", arms: "hold", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 202, pos: [0.9, 1.6, 4.2], look: [0.3, 1.2, 0.2], fov: 46 }, { f: 277, pos: [0.7, 1.55, 3.5], look: [0.3, 1.25, 0.2], fov: 44 }]);
      dof = { focus: [0.3, 1.2, 0.2], amount: 5 };
      FXL.push({ kind: "sparkle", pos: [0.75, 1.1, 0.45], size: 0.3, t: (t % 30) / 30 });
      if (f >= 214) overlay = nameCard("Bayan Crouch", "çiftçinin eşi, Kentaki");
      break;
    }
    case "sky": {
      A.push({ id: "mrs", pos: [-0.15, 0, 0.2], st: st(5, { face: "smug", arms: "hip", look: 0.2, headTilt: -6 }) });
      const up = X.smooth(X.span(f, 280, 312));
      cam = { pos: [0.6, 1.5 - up * 0.4, 3.8], look: [0.2 - up * 1.6, 1.4 + up * 3.2, 0.2 - up * 4], fov: 54 };
      dof = { focus: 30, amount: 0 };
      if (f > 300) FXL.push({ kind: "check", pos: [-1.3, 5.4, -4], size: 1.4 * X.back(X.span(f, 300, 310)) });
      break;
    }
    case "rain": {
      rain(f, { f0: 322, n: 60, cx: 0.3, cz: 0.4, rad: 3.2, v: 0.25, spread: 70, s0: 0.12, s1: 0.32, keepOut: [[-0.3, 0.6, 0.7], [0.7, 0.3, 0.75], [-0.9, 0.9, 0.5]] });
      const scared = f >= 345;
      A.push({ id: "mrs", pos: [-0.3, 0, 0.6], st: st(5, { face: scared ? "scared" : "neutral", arms: scared ? "up" : "hold", look: 0.2, bob: scared ? 6 * Math.abs(Math.sin(f / 4)) : 0, sweat: scared ? 1 : 0 }) });
      cam = E.camAt(f, [{ f: 323, pos: [0.3, 2.4, 6.6], look: [0, 1.4, 0.3], fov: 50 }, { f: 413, pos: [0.2, 2.0, 5.6], look: [0, 1.5, 0.3], fov: 50 }]);
      if (f >= 345) shakeCam(cam, 345, 0.04, 10);
      dof = { focus: [0, 1.4, 0.5], amount: 3 };
      if (scared) FXL.push({ kind: "exclaim", pos: [-0.05, 2.55, 0.7], size: 0.45 * X.back(X.span(f, 345, 353)) });
      break;
    }
    case "small": {
      // kar tanesi gibi küçük parçalar yavaşça süzülür
      rain(f, { f0: 380, n: 55, cx: -0.2, cz: 1.7, rad: 1.4, v: 0.03, spread: 60, s0: 0.03, s1: 0.06, y0: 2.4, drift: 0.15, land: false, xOut: [-0.2, 0.45] });
      A.push({ id: "mrs", pos: [-0.2, 0, 1.0], st: st(5, { face: "wow", arms: "reach", look: 0.4 }) });
      cam = E.camAt(f, [{ f: 414, pos: [0.25, 1.8, 3.8], look: [-0.25, 1.3, 0.7], fov: 46 }, { f: 472, pos: [0.2, 1.8, 3.4], look: [-0.25, 1.35, 0.7], fov: 44 }]);
      dof = { focus: [-0.3, 1.7, 1.2], amount: 5 };
      FXL.push({ kind: "sparkle", pos: [-0.25, 2.2, 1.3], size: 0.3, t: (t % 25) / 25 });
      break;
    }
    case "big": {
      const land = 511, rest = 0.55 + 0.12;
      const y = f < land ? rest + 0.012 * (land - f) * (land - f) : rest;
      const sq = f < land ? 1 : 1 + 0.15 * Math.max(0, 1 - (f - land) / 6);
      setMeat(R.big, -0.9, Math.min(y, 6), 0.95, 0.85 * sq, 0.3);
      const hit = f >= land;
      A.push({ id: "mrs", pos: [0.1, 0, 0.95], st: st(5, { face: hit ? "shock" : "wow", arms: hit ? "up" : "reach", look: -0.6, bob: hit ? 14 * Math.max(0, 1 - (f - land) / 8) : 0, sweat: hit ? 1 : 0 }) });
      cam = E.camAt(f, [{ f: 473, pos: [-0.45, 1.6, 5.0], look: [-0.45, 1.05, 0.6], fov: 50 }, { f: 529, pos: [-0.45, 1.55, 4.6], look: [-0.45, 1.05, 0.6], fov: 48 }]);
      if (hit) shakeCam(cam, land, 0.06, 8);
      dof = { focus: [-0.5, 0.9, 0.8], amount: 4 };
      if (hit) FXL.push({ kind: "burst", pos: [-0.75, 1.75, 1.0], size: 0.7 * X.back(X.span(f, land, land + 8)), opt: { text: "PAT!" } });
      break;
    }
    case "men": {
      const bite = f >= 576;
      setMeat(R.bite, TX, TOP + 0.08, 0.05, bite ? 0.18 : 0.3, 0.4);
      A.push({ id: "m1", pos: [TX - 0.5, 0, -0.35], st: st(9, { face: bite ? "think" : "determined", arms: bite ? "chin" : "point", talk: bite ? E.talk(f, 576, 596) : 0, look: 0.5, lean: bite ? 0 : 4 }) });
      A.push({ id: "m2", pos: [TX + 0.5, 0, -0.35], st: st(13, { face: bite ? "think" : "nervous", arms: bite ? "chin" : "hip", talk: bite ? E.talk(f, 580, 596) : 0, look: -0.5 }) });
      cam = E.camAt(f, [{ f: 530, pos: [TX - 0.3, 1.7, 4.8], look: [TX, 1.25, -0.1], fov: 48 }, { f: 596, pos: [TX - 0.1, 1.65, 4.2], look: [TX, 1.3, -0.1], fov: 46 }]);
      dof = { focus: [TX, 1.2, 0], amount: 5 };
      if (bite) FXL.push({ kind: "question", pos: [TX, 2.3, -0.2], size: 0.35 * X.back(X.span(f, 578, 586)) });
      break;
    }
    case "verdict": {
      const sheep = X.back(X.span(f, 626, 636)), deer = X.back(X.span(f, 657, 667));
      if (f < 626) setMeat(R.bite, TX, TOP + 0.08, 0.05, 0.18, 0.4);
      A.push({ id: "m1", pos: [TX - 0.62, 0, -0.35], st: st(9, { face: "talk", arms: f < 650 ? "count" : "point", talk: E.talk(f, 600, 676), look: -0.4 }) });
      A.push({ id: "m2", pos: [TX + 0.62, 0, -0.35], st: st(13, { face: f >= 657 ? "shock" : "think", arms: "chin", look: 0.4 }) });
      if (f >= 626 && f < 657) { R.sheep.visible = true; R.sheep.position.set(TX, TOP, 0.05); R.sheep.rotation.set(0, 0.25, 0); R.sheep.scale.setScalar(Math.max(0.001, sheep * 0.55)); }
      if (f >= 657) { R.deer.visible = true; R.deer.position.set(TX, TOP, -0.05); R.deer.rotation.set(0, -0.25, 0); R.deer.scale.setScalar(Math.max(0.001, deer * 0.48)); }
      cam = E.camAt(f, [{ f: 597, pos: [TX, 1.75, 4.4], look: [TX, 1.3, -0.2], fov: 50 }, { f: 679, pos: [TX, 1.75, 3.9], look: [TX, 1.35, -0.2], fov: 48 }]);
      dof = { focus: [TX, 1.3, -0.5], amount: 3 };
      if (f >= 626 && f < 642) FXL.push({ kind: "puff", pos: [TX, TOP + 0.3, 0.1], size: 0.7, t: (f - 626) / 20 });
      if (f >= 657 && f < 672) FXL.push({ kind: "puff", pos: [TX, TOP + 0.3, 0.1], size: 0.7, t: (f - 657) / 20 });
      if (f >= 626) FXL.push({ kind: "question", pos: [TX + 0.3, TOP + 1.05, 0.1], size: 0.3 * (f < 657 ? sheep : deer) });
      break;
    }
    case "lab": {
      light = "interior"; flash = flashIn(680, 5) * 0.6;
      A.push({ id: "sc1", pos: [LX - 0.65, 0, -0.6], st: st(31, { face: "think", arms: "chin", look: 0.5 }) });
      A.push({ id: "sc2", pos: [LX + 0.65, 0, -0.6], st: st(35, { face: "think", arms: "cross", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 680, pos: [LX + 0.1, 1.85, 4.2], look: [LX, 1.3, -1.0], fov: 50 }, { f: 735, pos: [LX + 0.05, 1.8, 3.7], look: [LX, 1.35, -1.0], fov: 50 }]);
      dof = { focus: [LX, 1.3, -1], amount: 4 };
      FXL.push({ kind: "question", pos: [LX - 0.35, 2.45, -0.5], size: 0.3 * X.back(X.span(f, 690, 698)) }, { kind: "question", pos: [LX + 0.95, 2.45, -0.5], size: 0.3 * X.back(X.span(f, 705, 713)) });
      break;
    }
    case "algae": {
      light = "interior";
      FXL.push({ kind: "question", pos: [LX + 1.05, TOP + 0.45, -1.45], size: 0.22 * X.back(X.span(f, 740, 748)) });
      cam = E.camAt(f, [{ f: 736, pos: [LX + 0.85, 1.6, 1.8], look: [LX + 1.0, 1.15, -1.4], fov: 46 }, { f: 760, pos: [LX + 0.85, 1.55, 1.5], look: [LX + 1.0, 1.15, -1.4], fov: 44 }]);
      dof = { focus: [LX + 0.75, 1.05, -1.5], amount: 6 };
      break;
    }
    case "fall": {
      light = "interior";
      A.push({ id: "sc1", pos: [LX - 0.4, 0, -0.5], st: st(31, { face: "wow", arms: "up", talk: E.talk(f, 763, 790), look: 0.3, headTilt: -5 }) });
      cam = E.camAt(f, [{ f: 761, pos: [LX - 0.2, 1.75, 2.9], look: [LX - 0.4, 1.4, -0.5], fov: 48 }, { f: 795, pos: [LX - 0.2, 1.75, 2.5], look: [LX - 0.4, 1.45, -0.5], fov: 46 }]);
      dof = { focus: [LX - 0.4, 1.8, -0.5], amount: 5 };
      break;
    }
    case "answer": {
      light = f >= 840 ? "dramatic" : "interior"; flash = flashIn(842, 4) * 0.5;
      A.push({ id: "sc1", pos: [LX - 2.0, 0, -1.6], st: st(31, { face: f >= 842 ? "smug" : "talk", arms: f >= 842 ? "present" : "hang", talk: f < 842 ? E.talk(f, 799, 840) : 0, look: 0.3 }) });
      cam = E.camAt(f, [{ f: 796, pos: [LX - 1.3, 1.8, 3.0], look: [LX - 1.7, 1.55, -2.2], fov: 50 }, { f: 865, pos: [LX - 1.5, 1.75, 1.6], look: [LX - 1.8, 1.6, -2.2], fov: 48 }]);
      dof = { focus: [LX - 2.0, 1.7, -1.6], amount: 4 };
      if (f >= 842) FXL.push({ kind: "idea", pos: [LX - 1.6, 2.5, -1.5], size: 0.55 * X.back(X.span(f, 842, 852)) });
      break;
    }
    case "vultures": {
      flash = flashIn(866, 6);
      R.vultures.forEach((v, k) => {
        const a = (f - 866) * 0.03 + k * (Math.PI * 2 / 6), r = 4 + (k % 2) * 1.5;
        setVulture(v, { x: Math.cos(a) * r, y: 7.5 + (k % 3) * 0.8, z: -6 + Math.sin(a) * r, ry: -a - Math.PI / 2, bank: 0.25, flap: (f + k * 7) / 16, s: 1.0 });
      });
      cam = E.camAt(f, [{ f: 866, pos: [0, 3.0, 9], look: [0, 6.8, -4], fov: 62 }, { f: 903, pos: [0, 3.4, 8], look: [0, 7.4, -4], fov: 58 }]);
      dof = { focus: 14, amount: 0 };
      break;
    }
    case "twist": {
      const green = X.smooth(X.span(f, 930, 990));
      const tint = (p) => { const c = (a, b) => Math.round(a + (b - a) * p); return `rgb(${c(255, 175)},${c(255, 230)},${c(255, 150)})`; };
      const sick = f >= 984;
      setMeat(R.bite, TX, TOP + 0.08, 0.05, 0.18, 0.4);
      A.push({ id: "m1", pos: [TX - 0.45, 0, -0.1], tint: tint(green), st: st(9, { face: sick ? "scared" : (f >= 940 ? "nervous" : "happy"), arms: sick ? "facepalm" : "hip", sweat: f >= 940 ? 1 : 0, look: 0.4 }) });
      A.push({ id: "m2", pos: [TX + 0.45, 0, -0.1], tint: tint(green), st: st(13, { face: sick ? "shock" : (f >= 940 ? "nervous" : "smug"), arms: sick ? "up" : "cross", sweat: f >= 940 ? 1 : 0, look: -0.4 }) });
      setVulture(R.vultures[0], { x: TX, y: 1.32 + 0.04 * Math.abs(Math.sin(f / 5)), z: -4.2, ry: -Math.PI / 2, flap: 0, fold: true, s: 0.8 });
      cam = E.camAt(f, [{ f: 904, pos: [TX, 1.8, 4.6], look: [TX, 1.4, -0.2], fov: 48 }, { f: 984, pos: [TX, 1.8, 3.7], look: [TX, 1.45, -0.2], fov: 46 }, { f: 1043, pos: [TX, 1.8, 3.4], look: [TX, 1.5, -0.2], fov: 45 }]);
      if (f >= 984) shakeCam(cam, 984, 0.05, 10);
      dof = { focus: [TX, 1.7, 0.2], amount: 5 };
      if (sick) FXL.push({ kind: "burst", pos: [TX, 2.5, 0.0], size: 0.75 * X.back(X.span(f, 984, 992)), opt: { text: "ÖĞK!" } });
      fade = 1 - X.span(f, 1030, 1043) * 0.5;
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
