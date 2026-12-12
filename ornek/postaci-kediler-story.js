// Postacı Kediler (Liyej, 1876) — cizgi-short hikâyesi (~32,5 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [129, "year"], [206, "cart"], [281, "plan"], [372, "letter"], [428, "release"],
  [496, "first"], [568, "cheer"], [619, "paper"], [665, "others"], [701, "later"], [748, "nextday"], [787, "forgot"],
  [847, "twist"], [910, "end"]];
const END = 976;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const TX = 200, HX = 240, FX = 400; // kasaba meydanı, kedinin evi, kır
let R = {}, THREE, TT;

function limbBetween(m, a, b) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length() || 0.001;
  m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, L, 1);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.multiplyScalar(1 / L));
}

// ---------- KEDİ (3B, +x'e bakar) ----------
function makeCat(E, o = {}) {
  const { col = "#e8913a", dark = "#b8682a", light = "#fbf3e6", s = 0.85, cap = false } = o;
  const fur = E.mat(col), furD = E.mat(dark), furL = E.mat(light), ink = E.mat("#1d1622"), white = E.mat("#ffffff"), pink = E.mat("#f2a0ae");
  const root = E.group(null); const sc = E.group(root); sc.scale.setScalar(s);
  const b = E.group(sc);
  E.sphere(0.3, fur, [0, 0.45, 0], { parent: b, scale: [1.5, 0.85, 0.8] });
  E.sphere(0.2, furL, [0.3, 0.42, 0], { parent: b, scale: [0.7, 1.0, 0.95] });
  const legs = [[0.28, 0.13], [0.28, -0.13], [-0.28, 0.13], [-0.28, -0.13]].map(([x, z], i) => {
    const p = E.group(b, [x, 0.4, z]);
    E.cyl(0.065, 0.055, 0.36, i < 2 ? fur : furD, [0, -0.38, 0], { parent: p, seg: 10 });
    E.sphere(0.07, furL, [0.03, -0.37, 0], { parent: p, scale: [1.3, 0.7, 1.1] });
    return p;
  });
  const tail = E.group(b, [-0.42, 0.52, 0]); const tsegs = [];
  for (let i = 0; i < 6; i++) tsegs.push(E.cyl(0.045, 0.045, 1, i === 5 ? furD : fur, [0, 0, 0], { parent: tail, seg: 8, center: true }));
  const head = E.group(b, [0.46, 0.8, 0]);
  E.sphere(0.24, fur, [0, 0, 0], { parent: head, scale: [1.0, 0.92, 1.08] });
  E.sphere(0.1, furL, [0.17, -0.08, 0.055], { parent: head, scale: [0.75, 0.7, 0.9] });
  E.sphere(0.1, furL, [0.17, -0.08, -0.055], { parent: head, scale: [0.75, 0.7, 0.9] });
  E.sphere(0.035, pink, [0.245, -0.035, 0], { parent: head, scale: [0.8, 0.7, 1.1] });
  const mouth = E.sphere(0.014, ink, [0.232, -0.105, 0], { parent: head, scale: [0.6, 0.6, 2.0] });
  const open = E.sphere(0.055, E.mat("#8a2a36"), [0.22, -0.13, 0], { parent: head, scale: [0.5, 0.75, 1.0] });
  for (const z of [-1, 1]) {
    E.cone(0.085, 0.17, fur, [-0.02, 0.17, 0.13 * z], { parent: head, seg: 8, rot: [0.35 * z, 0, -0.1] });
    E.cone(0.05, 0.11, pink, [0.012, 0.17, 0.125 * z], { parent: head, seg: 8, rot: [0.35 * z, 0, -0.1] });
    for (let k = 0; k < 3; k++) E.box(0.008, 0.008, 0.2, ink, [0.2, -0.07 + (k - 1) * 0.025, 0.17 * z], { parent: head, center: true, rot: [(k - 1) * 0.18 * z, 0.35 * z, 0] });
  }
  // gözler: kafa küresinin YÜZEYİNDE (beyaz akı dışa taşar, siyah bebek önünde)
  const u = [0.845, 0.248, 0.473];
  const eyes = [-1, 1].map((z) => {
    const p = [0.22 * u[0], 0.22 * u[1], 0.22 * u[2] * z];
    const e = E.group(head, p);
    E.sphere(0.068, white, [0, 0, 0], { parent: e });
    const pu = E.sphere(0.036, ink, [0.05, 0.004, 0.012 * z], { parent: e, scale: [0.7, 1.25, 0.7] });
    const lid = E.sphere(0.074, fur, [0, 0, 0], { parent: e }); lid.visible = false;
    return { pu, lid };
  });
  const capG = E.group(head, [-0.01, 0.19, 0]);
  E.cyl(0.11, 0.12, 0.09, E.mat("#2a3f7a"), [0, 0, 0], { parent: capG, seg: 18, rot: [0, 0, -0.15] });
  E.box(0.11, 0.018, 0.17, ink, [0.12, 0.01, 0], { parent: capG, center: true });
  E.sphere(0.025, E.mat("#f2c23a"), [0.115, 0.06, 0], { parent: capG });
  capG.visible = cap;
  const bag = E.group(b, [0.0, 0.0, 0]);
  E.cyl(0.12, 0.12, 0.035, E.mat("#b8262e"), [0.4, 0.64, 0], { parent: bag, seg: 16, center: true, rot: [0, 0, -0.75] });
  for (const z of [-0.05, 0.05]) E.box(0.015, 0.16, 0.015, E.mat("#b8262e"), [0.47, 0.54, z], { parent: bag, center: true, rot: [0, 0, -0.3] });
  E.box(0.06, 0.11, 0.15, E.mat("#7a4a2a"), [0.5, 0.42, 0], { parent: bag, center: true, rot: [0, 0, -0.25] });
  const letter = E.box(0.018, 0.08, 0.11, E.mat("#fbf6ea"), [0.51, 0.5, 0], { parent: bag, center: true, rot: [0, 0, -0.25] });
  E.sphere(0.014, E.mat("#c0261e"), [0.012, 0.01, 0], { parent: letter });
  root.userData = { sc, b, legs, tail, tsegs, head, eyes, capG, bag, letter, mouth, open, s, seed: Math.random() * 10 };
  root.visible = false;
  return root;
}
/** o: {x,y,z,ry, ph, amp, pose:'stand|sit|lie', blink, sleep, open, headRy, headRz, cap, bag, letter, tf, jump} */
function setCat(c, o) {
  const u = c.userData; c.visible = true;
  c.position.set(o.x, o.y || 0, o.z || 0); c.rotation.set(0, o.ry || 0, 0);
  const pose = o.pose || "stand", amp = o.amp ?? 0, ph = (o.ph || 0) * Math.PI * 2;
  let th = 0; u.b.position.set(0, 0, 0); u.b.rotation.set(0, 0, 0);
  u.legs.forEach((l) => { l.scale.set(1, 1, 1); l.rotation.set(0, 0, 0); });
  let hz = 0;
  if (pose === "sit" || pose === "lie") {
    const k = pose === "lie" ? 1 : (o.lieK || 0), L = (a, b2) => a + (b2 - a) * k;
    const t0 = 0.4, P = [-0.3, 0.15], cs = Math.cos(t0), sn = Math.sin(t0);
    th = L(t0, 0);
    u.b.rotation.z = th; u.b.position.set(L(P[0] - (P[0] * cs - P[1] * sn), 0), L(P[1] - (P[0] * sn + P[1] * cs), -0.3), 0);
    u.legs[0].rotation.z = u.legs[1].rotation.z = L(-t0, 1.4); u.legs[0].scale.y = u.legs[1].scale.y = L(1.55, 1);
    u.legs[2].rotation.z = u.legs[3].rotation.z = L(-t0, -1.4);
    hz = L(0, 0.05);
  } else {
    u.legs.forEach((l, i) => { const off = [0, Math.PI, Math.PI, 0][i]; l.rotation.z = amp * Math.sin(ph + off); });
    u.b.position.y = amp > 0 ? 0.02 * Math.abs(Math.sin(ph)) : 0;
  }
  if (o.jump) { u.legs[0].rotation.z = 0.9; u.legs[1].rotation.z = 0.9; u.legs[2].rotation.z = -0.9; u.legs[3].rotation.z = -0.9; }
  u.head.rotation.set(0, o.headRy || 0, -th + (o.headRz || 0) + hz);
  const closed = !!o.blink || !!o.sleep;
  u.eyes.forEach(({ pu, lid }) => { lid.visible = closed; pu.visible = !closed; });
  u.open.visible = !!o.open; u.mouth.visible = !o.open;
  u.capG.visible = !!o.cap; u.bag.visible = o.bag !== false; u.letter.visible = o.letter !== false;
  // kuyruk: yukarı kıvrık zincir, hafif sallanır
  const tf = o.tf || 0, sway = 0.25 * Math.sin(tf / 9 + u.seed);
  const lying = pose === "lie" || (o.lieK || 0) > 0.5;
  let p = [0, 0, 0], a = lying ? Math.PI * 0.95 : 2.0;
  u.tsegs.forEach((m) => {
    a += (lying ? 0.12 : -0.2) + sway * 0.2;
    const q = [p[0] + Math.cos(a) * 0.13, p[1] + Math.sin(a) * 0.13, 0];
    limbBetween(m, p, q); p = q;
  });
}

// ---------- AT (develer videosundaki dört ayaklı modelden sadeleştirildi) ----------
function makeHorse(E) {
  const fur = E.mat("#8a5a3a"), furD = E.mat("#4a2e1e"), furL = E.mat("#b07a52"), ink = E.mat("#1d1622"), white = E.mat("#ffffff");
  const root = E.group(null); const g = E.group(root);
  const by = 1.22, hipY = 1.08, legL = 1.0, bx = 0.48;
  E.sphere(0.5, fur, [0, by, 0], { parent: g, scale: [1.45, 0.72, 0.66] });
  const legs = [[bx, 0.2], [bx, -0.2], [-bx, 0.2], [-bx, -0.2]].map(([x, z], i) => {
    const p = E.group(g, [x, hipY, z]);
    E.cyl(0.085, 0.06, legL - 0.06, i < 2 ? fur : furD, [0, -legL + 0.06, 0], { parent: p, seg: 10 });
    E.sphere(0.08, ink, [0.02, -legL + 0.06, 0], { parent: p, scale: [1.3, 0.6, 1.1] });
    return p;
  });
  const tail = E.group(g, [-0.7, by + 0.1, 0]);
  E.cyl(0.035, 0.05, 0.6, furD, [0, -0.6, 0], { parent: tail, seg: 8 }); E.sphere(0.12, furD, [-0.05, -0.55, 0], { parent: tail, scale: [0.8, 2.0, 0.8] });
  const n0 = [0.5, by + 0.12, 0], n1 = [0.82, by + 0.62, 0];
  const neck = E.cyl(0.15, 0.22, 1, fur, [0, 0, 0], { parent: g, seg: 14, center: true }); limbBetween(neck, n0, n1);
  for (let i = 0; i < 4; i++) { const t = i / 3; E.box(0.1, 0.2, 0.08, furD, [n0[0] + (n1[0] - n0[0]) * t - 0.1, n0[1] + (n1[1] - n0[1]) * t + 0.06, 0], { parent: g, center: true, rot: [0, 0, 0.6] }); }
  const head = E.group(g, [0.9, by + 0.68, 0]);
  E.sphere(0.2, fur, [0.05, 0, 0], { parent: head, scale: [1.25, 0.95, 0.85] });
  E.sphere(0.15, furL, [0.3, -0.16, 0], { parent: head, scale: [1.35, 0.95, 0.85] });
  for (const z of [-1, 1]) E.cone(0.06, 0.16, fur, [-0.08, 0.13, 0.1 * z], { parent: head, seg: 8, rot: [0.25 * z, 0, 0.15] });
  const eyes = [-1, 1].map((z) => { const e = E.group(head, [0.2, 0.1, 0.1 * z]); E.sphere(0.068, white, [0, 0, 0], { parent: e }); const pu = E.sphere(0.036, ink, [0.045, 0.005, 0.035 * z], { parent: e, scale: [0.6, 1.15, 1] }); const lid = E.sphere(0.073, furD, [0, 0, 0], { parent: e }); lid.visible = false; return { pu, lid }; });
  root.userData = { g, legs, head, eyes, tail };
  root.visible = false;
  return root;
}
function setHorse(q, o) {
  const u = q.userData; q.visible = true; q.position.set(o.x, 0, o.z || 0); q.rotation.set(0, o.ry || 0, 0);
  const amp = o.amp ?? 0, ph = (o.ph || 0) * Math.PI * 2;
  u.legs.forEach((l, i) => { const off = [0, Math.PI, Math.PI, 0][i]; l.rotation.z = amp * Math.sin(ph + off); });
  u.head.rotation.set(0, 0, -0.1 + 0.05 * Math.sin(ph));
  u.eyes.forEach(({ pu, lid }) => { lid.visible = !!o.blink; pu.visible = !o.blink; });
  u.tail.rotation.z = -0.35 + 0.12 * Math.sin((o.tf || 0) / 7);
}

// ---------- SEPET (kapaklı, önünde parmaklıklı pencere) ----------
function makeBasket(E, parent, pos) {
  const g = E.group(parent, pos), wick = E.mat("#c9a061", { map: TT.planks("#c9a061", 5) });
  E.box(0.55, 0.45, 0.5, wick, [0, 0, 0], { parent: g });
  E.plane(0.3, 0.2, E.flat("#1d1622"), [0, 0.25, 0.252], { parent: g, noShadow: true });
  const eyes = [-1, 1].map((k) => E.sphere(0.024, E.mat("#ffe14a", { emissive: "#ffd21a", glow: 0.9 }), [k * 0.055, 0.25, 0.262], { parent: g }));
  for (let i = -1; i <= 1; i++) E.box(0.015, 0.22, 0.015, E.mat("#6b4a30"), [i * 0.08, 0.14, 0.272], { parent: g });
  const lid = E.group(g, [0, 0.45, -0.25]);
  E.box(0.6, 0.06, 0.54, E.mat("#b88a4a", { map: TT.planks("#b88a4a", 4) }), [0, 0, 0.26], { parent: lid });
  E.sphere(0.03, E.mat("#6b4a30"), [0, 0.05, 0.5], { parent: lid });
  return { g, lid, eyes };
}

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
const stamp = (txt, p, col = "#c0261e") => (g, w, h) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, h * 0.21); g.rotate(-0.1); g.scale(p, p);
  g.font = `900 ${120 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.94)"; g.beginPath(); g.roundRect(-tw / 2 - 50 * k, -100 * k, tw + 100 * k, 200 * k, 26 * k); g.fill();
  g.lineWidth = 14 * k; g.strokeStyle = col; g.stroke(); g.fillStyle = col; g.fillText(txt, 0, 6 * k); g.restore();
};
const badge = (txt, p, y = 330, col = "#ffe14a", clock = null) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, y * k); g.scale(p, p); g.rotate(-0.04);
  g.font = `900 ${170 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const tw = g.measureText(txt).width;
  let ox = 0;
  if (clock) {
    ox = 80 * k; const cx = ox - tw / 2 - 110 * k; g.fillStyle = "#ffffff"; g.strokeStyle = "#1d1622"; g.lineWidth = 14 * k;
    g.beginPath(); g.arc(cx, 0, 72 * k, 0, Math.PI * 2); g.fill(); g.stroke();
    g.lineWidth = 11 * k; g.lineCap = "round"; const hh = clock[0], mm = clock[1];
    const ah = (hh % 12 + mm / 60) / 12 * Math.PI * 2, am = mm / 60 * Math.PI * 2;
    g.beginPath(); g.moveTo(cx, 0); g.lineTo(cx + Math.sin(ah) * 38 * k, -Math.cos(ah) * 38 * k); g.stroke();
    g.beginPath(); g.moveTo(cx, 0); g.lineTo(cx + Math.sin(am) * 56 * k, -Math.cos(am) * 56 * k); g.stroke();
  }
  g.lineWidth = 32 * k; g.strokeStyle = "#1d1622"; g.strokeText(txt, ox, 0); g.fillStyle = col; g.fillText(txt, ox, 0); g.restore();
};

export function build(E) {
  const { S, T } = E; THREE = E.THREE; TT = T;
  E.ground(T.grass("#7fb05a"), 1600, 0.2, [0, -0.03, 0]);
  S.clouds({ n: 7, z: -130, y: 44 });

  // ================= DERNEK ODASI (x=0) =================
  S.room({ w: 8, d: 6, h: 4, wall: T.wallpaper("#e6cfa6", "#d9bd8e", "diamond"), floor: T.planks("#8a5a3a"), floorRep: 0.4, window: true, door: false });
  E.label(T.sign("KEDİ DERNEĞİ", { bg: "#3a6a4a", fg: "#fbf3e6", border: "#f2c23a", size: 120, sub: "LİYEJ" }), 2.4, 0.8, [-0.4, 3.0, -2.93]);
  R.poster = E.label(T.sign("POSTACI ARANIYOR", { bg: "#fbf3e6", fg: "#2b2633", border: "#b8262e", size: 90, sub: "ŞART: KEDİ OLMAK" }), 1.25, 0.8, [0.6, 1.95, -2.93]);
  S.frame(-2.6, 2.2, -2.95, { w: 1.0, h: 0.8, kind: "portrait" });
  S.desk(0, -0.6); S.rug(0, 0.6, 3.6, 2.4, "#7a3a4a"); S.hangLamp(0, 4, 0.2, { col: "#3f6a5a" });
  // plan tahtası
  R.board = E.group(null, [-1.9, 0, -2.6]);
  for (const s of [-1, 1]) E.box(0.08, 1.7, 0.08, E.mat("#6b4a30"), [s * 0.85, 0, 0], { parent: R.board });
  E.box(1.9, 1.3, 0.06, E.mat("#2f4a3a"), [0, 1.35, 0], { parent: R.board });
  E.box(2.0, 0.07, 0.12, E.mat("#8a5a36"), [0, 1.33, 0.04], { parent: R.board });
  const chalk = (txt, y, sz = 120) => E.label(T.sign(txt, { bg: "#2f4a3a", fg: "#f4f0e0", size: sz }), 1.7, 0.3, [0, y, 0.04], { parent: R.board });
  R.bt = [chalk("PLAN", 2.42, 150), chalk("1. KEDİ SALINIR", 2.05), chalk("2. EVİNİ BULUR", 1.72)];
  // raf + tozlu dosya
  R.shelf = S.shelf(2.6, -2.6, {});
  R.file = E.group(null, [2.25, 1.62, -2.25]);
  E.box(0.55, 0.42, 0.12, E.mat("#c9a061"), [0, 0, 0], { parent: R.file });
  E.label(T.sign("KEDİ POSTASI", { bg: "#fbf3e6", fg: "#2b2633", border: "#7a5a1a", size: 90 }), 0.48, 0.16, [0, 0.26, 0.065], { parent: R.file });
  R.dustFile = E.box(0.57, 0.02, 0.14, E.mat("#bdb6a6"), [0, 0.42, 0], { parent: R.file });
  // gazete
  R.paper = E.group(null, [0, 0, 0]);
  E.label(T.newspaper("KEDİ POSTASI BAŞARILI!", { date: "LİYEJ · 1876" }), 1.0, 1.3, [0, 0, 0], { parent: R.paper });
  R.paper.visible = false;

  // ================= LİYEJ MEYDANI (TX) =================
  S.street({ len: 140, width: 7, x: TX + 20, z: 0, col: "#b9a98c" });
  S.row(TX - 50, TX + 70, -9.6, { seed: 6, walls: ["#b8604a", "#c97a5a", "#9a4a3a", "#d9b48a", "#a85a46"], roofs: ["#4a4a5a", "#5a3a3a", "#3f4a5a"] });
  S.row(TX - 50, TX + 70, 9.6, { seed: 11, rot: Math.PI, walls: ["#b8604a", "#c97a5a", "#d9b48a"], roofs: ["#4a4a5a", "#5a3a3a"] });
  E.box(4, 16, 4, E.mat("#c9b89a", { map: T.stone("#c9b89a") }), [TX + 6, 0, -22]);
  E.cone(3.0, 7, E.mat("#4a5a6a"), [TX + 6, 16, -22], { seg: 4, rot: [0, Math.PI / 4, 0] });
  for (const x of [-8, 8, 22, 34]) S.lamp(TX + x, -4.8, { on: false });
  S.tree(TX - 12, -5.2, { type: "round", s: 1.0 }); S.tree(TX + 14, -5.2, { type: "round", s: 1.1 });
  S.signpost(TX - 3.4, -4.6, "LİYEJ", { w: 1.6, sub: "BELÇİKA", bg: "#fbf3e6", fg: "#2b2633", border: "#7a5a1a" });
  S.hills({ z: -100, col: "#7fae5f" });

  // ================= KEDİNİN EVİ (HX) =================
  const hb = E.mat("#a85a46", { map: T.brick("#a85a46") });
  E.box(9, 6, 1.2, hb, [HX - 1, 0, -4.4]);
  E.box(9.4, 0.3, 1.5, E.mat("#6a3a2a"), [HX - 1, 6, -4.4]);
  S.door(HX, -3.78, { col: "#2f5a4a" });
  E.box(1.8, 0.18, 1.0, E.mat("#bdb2a0", { map: T.stone("#bdb2a0") }), [HX, -0.12, -3.2]);
  E.box(1.2, 0.03, 0.7, E.mat("#8a3a3a"), [HX, 0.06, -3.15]); // paspas
  for (const x of [-2.2, 2.2, -4.6]) { S.window(HX + x, 1.2, -3.78, {}); E.box(1.1, 0.25, 0.3, E.mat("#7a4a2a"), [HX + x, 1.05, -3.65]); for (let i = 0; i < 4; i++) E.sphere(0.1, E.mat(["#e05a7a", "#f2c23a", "#e05a7a", "#ffffff"][i]), [HX + x - 0.36 + i * 0.24, 1.36, -3.62]); }
  R.nightWins = [-2.2, 2.2, -4.6].map((x) => { const g = S.window(HX + x, 1.2, -3.74, { night: true }); g.visible = false; return g; });
  S.street({ len: 40, width: 4, x: HX - 4, z: 0.6, col: "#b9a98c" });
  R.homeLamp = S.lamp(HX - 3.0, -3.0, { on: true });

  // ================= KIR (FX) =================
  const dirt = T.dirt("#b99a6a").clone(); dirt.needsUpdate = true; dirt.repeat.set(40, 2);
  E.box(160, 0.04, 4, E.mat("#ffffff", { map: dirt }), [FX + 30, -0.03, 0]);
  S.hills({ z: -60, col: "#8fbf62", seed: 3 }); S.hills({ z: -110, col: "#7aa85a", seed: 8 });
  for (const [x, z, s] of [[-14, -9, 1.2], [-5, -12, 1.4], [6, -10, 1.0], [16, -14, 1.5], [26, -9, 1.1], [38, -12, 1.3], [48, -9, 1.0]]) S.tree(FX + x, z, { type: "round", s });
  S.fence(FX - 20, FX + 60, -3.2, { col: "#a07a52" });
  S.signpost(FX + 4, -2.6, "← LİYEJ", { w: 1.6, bg: "#fbf3e6", fg: "#2b2633", border: "#7a5a1a" });
  R.wagon = E.group(null, [FX, 0, 0]);
  const wd = E.mat("#8a5a36", { map: T.planks("#8a5a36", 6) });
  E.box(2.4, 0.15, 1.3, wd, [0, 0.62, 0], { parent: R.wagon });
  for (const z of [-0.62, 0.62]) E.box(2.4, 0.28, 0.06, wd, [0, 0.77, z], { parent: R.wagon });
  E.box(0.06, 0.28, 1.3, wd, [-1.2, 0.77, 0], { parent: R.wagon });
  E.box(0.45, 0.12, 1.1, wd, [0.98, 1.05, 0], { parent: R.wagon }); E.box(0.1, 0.3, 1.1, wd, [0.98, 0.77, 0], { parent: R.wagon });
  for (const z of [-0.4, 0.4]) { const sh = E.cyl(0.03, 0.03, 1, E.mat("#6b4a30"), [0, 0, 0], { parent: R.wagon, seg: 6, center: true }); limbBetween(sh, [1.2, 0.72, z], [2.35, 1.05, z]); }
  R.wheels = [];
  for (const [x, z] of [[-0.75, 0.7], [0.75, 0.7], [-0.75, -0.7], [0.75, -0.7]]) {
    const wg = E.group(R.wagon, [x, 0.42, z]);
    E.cyl(0.42, 0.42, 0.07, E.mat("#5a3a24"), [0, 0, 0], { parent: wg, seg: 20, center: true, rot: [Math.PI / 2, 0, 0] });
    for (let i = 0; i < 3; i++) E.box(0.78, 0.05, 0.1, E.mat("#c9a061"), [0, 0, 0], { parent: wg, center: true, rot: [0, 0, i * Math.PI / 3] });
    R.wheels.push(wg);
  }
  R.wb = [];
  for (const [x, z] of [[-0.8, 0.3], [-0.15, 0.3], [0.5, 0.3], [-0.8, -0.3], [-0.15, -0.3], [0.5, -0.3]]) R.wb.push(makeBasket(E, R.wagon, [x, 0.7, z]));
  E.box(0.05, 1.0, 0.05, E.mat("#6b4a30"), [-1.12, 0.7, 0.55], { parent: R.wagon });
  E.label(T.sign("37 KEDİ", { bg: "#b8262e", fg: "#ffffff", border: "#f2c23a", size: 150 }), 1.0, 0.32, [-0.7, 1.55, 0.58], { parent: R.wagon });
  R.horse = makeHorse(E);
  R.rb = [];
  for (let i = 0; i < 6; i++) { const b = makeBasket(E, null, [FX + 28.9 + i * 0.5, 0, -2.2 + i * 0.38]); b.g.rotation.y = 0.1; R.rb.push(b); }
  R.rope = []; for (let i = 0; i < 6; i++) R.rope.push(E.cyl(0.022, 0.022, 1, E.mat("#f4e2a8"), [0, 0, 0], { seg: 5, center: true }));

  // ================= KEDİLER =================
  R.hero = makeCat(E, { col: "#e8913a", dark: "#b8682a", cap: true });
  R.cats = [["#6b6b78", "#4a4a56", "#e8e4ec"], ["#2d2a33", "#4a4652", "#f4f0f4"], ["#f2ece2", "#c9bfae", "#ffffff"], ["#c9a26a", "#9a7a4a", "#f4ead6"], ["#8a7a6a", "#5a4a3a", "#efe6da"]]
    .map(([col, dark, light]) => makeCat(E, { col, dark, light }));
  R.allCats = [R.hero, ...R.cats];

  // ================= KARAKTERLER =================
  E.actor("baskan", { skin: "#f6dcc0", shirt: "#f4efe4", jacket: "#2f3a5a", tie: "#b8262e", hat: "tophat", hatCol: "#2b2633", moustache: "#7a5a3a", seed: 7, build: "stout" });
  E.actor("gorevli", { skin: "#efc8a0", shirt: "#c9a26a", pants: "#4a4650", hat: "cap", hatCol: "#5a4a3a", belt: "#3a2a20", beard: "#6a4a30", seed: 19 });
  E.actor("sahip", { skin: "#f2d2b0", dress: "#4a7a8a", apron: "#fbf3e6", hair: "bun", hairCol: "#7a4a2a", seed: 23 });
  E.actor("yolcu", { skin: "#e8b890", shirt: "#7a3a3a", jacket: "#4a3a2a", hat: "bowler", hatCol: "#3a3228", seed: 33 });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => Math.max(0.001, X.back(X.span(f, f0, f0 + n)));
  const cb = (seed) => (E.blink(f, seed) ? 1 : 0);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  R.allCats.forEach((c) => (c.visible = false)); R.horse.visible = false; R.paper.visible = false;
  R.bt.forEach((m) => { m.visible = true; m.scale.setScalar(1); }); R.dustFile.visible = false;
  R.rb.forEach((b) => { b.lid.rotation.x = 0; b.eyes.forEach((e) => (e.visible = !E.blink(f, 3))); });
  R.rope.forEach((r) => (r.visible = false)); R.nightWins.forEach((g) => (g.visible = false));
  const hero = (o) => setCat(R.hero, { cap: true, tf: f, blink: cb(1), ...o });
  const faceTo = (from, to) => Math.atan2(-(to[2] - from[2]), to[0] - from[0]);
  const ropeHand = [FX + 31.65, 0.95, 0.65];
  const baskets = (open, pull) => {
    R.rb.forEach((b) => { b.lid.rotation.x = -1.9 * open; if (open > 0.05) b.eyes.forEach((e) => (e.visible = false)); });
    const pts = R.rb.map((b) => { b.g.updateMatrixWorld(true); return b.lid.localToWorld(new THREE.Vector3(0, 0.06, 0.52)).toArray(); });
    const hand = [ropeHand[0] + 0.15 * pull, ropeHand[1], ropeHand[2] + 0.1 * pull];
    const chain = [hand, ...pts.slice().reverse()];
    for (let i = 0; i < chain.length - 1; i++) { R.rope[i].visible = true; limbBetween(R.rope[i], chain[i], chain[i + 1]); }
  };

  switch (sh.name) {
    case "cover": {
      const p = [TX + 1.0, 0, 0.3], c = [TX + 1.3, 1.0, 2.4];
      hero({ x: p[0], z: p[2], ry: faceTo(p, c) + 0.35, pose: "sit", open: true, blink: 0, headRy: -0.25 });
      cam = { pos: c, look: [TX + 1.1, 0.93, 0.3], fov: 50 };
      dof = { focus: [TX + 1.1, 0.75, 0.5], amount: 6 };
      FXL.push({ kind: "stars", pos: [TX + 0.6, 0.95, 0.6], size: 0.2, t: 0.2 }, { kind: "exclaim", pos: [TX + 1.55, 0.95, 0.7], size: 0.18 });
      overlay = coverTitle(["POSTACI", "KEDİLER!"], 1);
      break;
    }
    case "hook": {
      light = "interior";
      const hired = f >= 84;
      hero({ x: 0.3, y: 0.95, z: -0.55, ry: -1.25, pose: "sit", cap: hired, bag: hired, open: f >= 88 && f < 100, headRy: 0.15 * Math.sin(f / 25) });
      A.push({ id: "baskan", pos: [-0.75, 0, 0.05], st: st(7, { face: hired ? "happy" : "smug", arms: hired ? "cheer" : "present", talk: f < 80 ? E.talk(f, 2, 80) : 0, look: 0.6 }) });
      cam = E.camAt(f, [{ f: 2, pos: [-0.15, 1.6, 3.9], look: [-0.15, 1.35, -0.4], fov: 46 }, { f: 128, pos: [-0.1, 1.55, 3.3], look: [-0.1, 1.35, -0.4], fov: 46 }]);
      dof = { focus: [0, 1.3, -0.3], amount: 3 };
      if (f >= 84 && f < 96) FXL.push({ kind: "puff", pos: [0.42, 1.55, -0.3], size: 0.6, t: X.span(f, 84, 96) });
      if (hired) { overlay = stamp("İŞE ALINDI!", 1 + 0.15 * (1 - X.easeOut(X.span(f, 86, 92)))); if (f >= 86) shakeCam(cam, 86, 0.03, 6); }
      break;
    }
    case "year": {
      flash = 0.7 * flashIn(129, 5);
      const x = TX - 2.2 + t * 0.035;
      hero({ x, z: 1.2, ry: 0, ph: x / 0.5, amp: 0.45 });
      A.push({ id: "yolcu", pos: [TX + 1.7, 0, -2.6], st: st(33, { face: f >= 170 ? "wow" : "neutral", arms: "hang", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 129, pos: [TX + 0.6, 6.5, 5.2], look: [TX + 1.2, 3.2, -10], fov: 50 }, { f: 205, pos: [TX + 0.7, 1.6, 6.4], look: [TX + 0.6, 1.0, 0], fov: 50 }]);
      dof = { focus: [TX, 1, 0.5], amount: 2, range: 10 };
      if (f < 180) overlay = badge("1876", pop(131, 8));
      else overlay = nameCard("LİYEJ", "Belçika");
      break;
    }
    case "cart": {
      const x = FX - 3 + t * 0.045;
      R.wagon.position.x = x; R.wheels.forEach((w) => (w.rotation.z = -(x - FX) / 0.42));
      R.wb.forEach((b, i) => b.eyes.forEach((e) => (e.visible = !E.blink(f, 11 + i))));
      setHorse(R.horse, { x: x + 3.0, ph: x / 1.4, amp: 0.3, tf: f, blink: cb(9) });
      A.push({ id: "gorevli", pos: [x + 0.98, 0.55, 0.1], st: st(19, { face: "neutral", legs: "sit", arms: [[60, 50], [60, 50]], look: 0.6 }) });
      cam = { pos: [x + 1.25, 2.4, 10.0], look: [x + 1.25, 1.2, 0], fov: 50 };
      dof = { focus: [x + 0.5, 1, 0], amount: 2, range: 8 };
      FXL.push({ kind: "dust", pos: [x - 1.6, 0.3, 0.6], size: 0.8, t: (f % 18) / 18 });
      overlay = badge("37 KEDİ!", pop(208, 9), 360, "#ffffff");
      break;
    }
    case "plan": {
      light = "interior";
      const step = f >= 341 ? 2 : f >= 307 ? 1 : 0;
      R.bt.forEach((m, i) => { m.visible = i <= step; m.scale.setScalar(i === step ? pop([281, 307, 341][i], 7) : 1); });
      A.push({ id: "baskan", pos: [-0.75, 0, -1.7], st: st(7, { face: "determined", arms: "point", talk: E.talk(f, 282, 360), look: -0.6 }), flip: true });
      cam = E.camAt(f, [{ f: 281, pos: [-1.35, 1.85, 2.6], look: [-1.5, 1.8, -2.6], fov: 50 }, { f: 371, pos: [-1.4, 1.8, 2.1], look: [-1.55, 1.8, -2.6], fov: 50 }]);
      dof = { focus: [-1.6, 1.9, -2.6], amount: 2 };
      break;
    }
    case "letter": {
      light = "interior";
      hero({ x: 0.0, y: 0.95, z: -0.5, ry: -1.0, pose: "sit", headRy: 0.2 });
      cam = E.camAt(f, [{ f: 372, pos: [0.75, 1.75, 1.35], look: [0.25, 1.5, -0.4], fov: 42 }, { f: 427, pos: [0.65, 1.7, 1.05], look: [0.25, 1.48, -0.4], fov: 42 }]);
      dof = { focus: [0.22, 1.5, -0.25], amount: 7 };
      FXL.push({ kind: "sparkle", pos: [0.3, 1.5, -0.05], size: 0.18, t: (f % 24) / 24 });
      if (f >= 413) FXL.push({ kind: "check", pos: [0.45, 1.85, -0.2], size: 0.16 * pop(413) });
      break;
    }
    case "release": {
      const pull = X.smooth(X.span(f, 456, 462)), open = X.easeOut(X.span(f, 460, 468));
      baskets(open, pull);
      A.push({ id: "gorevli", pos: [FX + 31.95, 0, 0.65], st: st(19, { face: f >= 464 ? "happy" : "determined", arms: f >= 456 ? [[35, 20], [80, 70]] : [[60, 40], [80, 70]], lean: -0.12 * pull, look: -0.7 }), flip: true });
      R.allCats.forEach((c, i) => {
        const b = R.rb[i], j0 = 464 + i * 2; if (f < j0) return;
        const bx = b.g.position.x, bz = b.g.position.z, k = X.span(f, j0, j0 + 10);
        const run = Math.max(0, f - (j0 + 10));
        const x = bx - run * (0.15 - 0.014 * i), z = bz + 0.55 * k, y = Math.sin(k * Math.PI) * 0.6 + (k < 1 ? 0.1 * (1 - k) : 0);
        setCat(c, { x, y, z, ry: Math.PI, ph: x / 0.5, amp: run > 0 ? 0.6 : 0, jump: k < 1, cap: c === R.hero, tf: f, blink: 0 });
      });
      cam = E.camAt(f, [{ f: 428, pos: [FX + 30.65, 2.0, 7.0], look: [FX + 30.6, 0.8, -0.8], fov: 50 }, { f: 495, pos: [FX + 30.55, 1.9, 6.6], look: [FX + 30.5, 0.8, -0.8], fov: 50 }]);
      dof = { focus: [FX + 30, 0.6, -0.8], amount: 2 };
      if (f < 470) overlay = badge("14:00", pop(440, 8), 330, "#ffe14a", [2, 0]);
      if (f >= 460 && f < 474) FXL.push({ kind: "burst", pos: [FX + 30, 1.2, -0.6], size: 0.6 * pop(460), t: X.span(f, 460, 474) });
      if (f >= 480) FXL.push({ kind: "dust", pos: [FX + 28, 0.3, 0], size: 1.0, t: ((f - 480) % 16) / 16 });
      break;
    }
    case "first": {
      light = "golden";
      const k = X.span(f, 496, 546), x = HX - 3.2 + 3.2 * k;
      const sat = f >= 548;
      hero({ x: sat ? HX : x, z: -2.95, ry: sat ? -1.45 : 0, pose: sat ? "sit" : "stand", ph: x / 0.5, amp: sat ? 0 : 0.45, open: f >= 552 && f < 566 });
      A.push({ id: "sahip", pos: [HX + 1.15, 0, -2.6], st: st(23, { face: f >= 551 ? "laugh" : "think", arms: f >= 551 ? "cheer" : "hip", look: -0.6 }), flip: true });
      cam = E.camAt(f, [{ f: 496, pos: [HX - 0.6, 1.5, 3.4], look: [HX - 0.5, 1.1, -3.0], fov: 48 }, { f: 567, pos: [HX + 0.1, 1.35, 2.2], look: [HX + 0.15, 1.0, -3.0], fov: 48 }]);
      dof = { focus: [HX, 0.8, -3], amount: 3 };
      if (f >= 516) overlay = badge("18:48", pop(516, 8), 330, "#ffe14a", [6, 48]);
      if (f >= 551) FXL.push({ kind: "hearts", pos: [HX + 0.3, 1.5, -2.6], size: 0.35, t: ((f - 551) % 30) / 30 });
      break;
    }
    case "cheer": {
      light = "interior"; flash = flashIn(568, 4) * 0.5;
      A.push({ id: "baskan", pos: [0.0, 0.08 * Math.abs(Math.sin(f / 5)), 0.2], st: st(7, { face: "laugh", arms: "cheer", look: 0 }) });
      cam = E.camAt(f, [{ f: 568, pos: [0.0, 1.6, 3.6], look: [0.0, 1.45, -0.3], fov: 46 }, { f: 618, pos: [0.0, 1.55, 3.1], look: [0.0, 1.45, -0.3], fov: 46 }]);
      dof = { focus: [0, 1.4, 0.2], amount: 3 };
      FXL.push({ kind: "stars", pos: [-0.5, 2.3, 0.3], size: 0.35, t: (f % 30) / 30 }, { kind: "sparkle", pos: [0.55, 2.0, 0.3], size: 0.3, t: ((f + 12) % 30) / 30 });
      break;
    }
    case "paper": {
      light = "interior";
      const k = X.easeOut(X.span(f, 619, 636));
      R.paper.visible = true; R.paper.position.set(0, 1.5, 1.2); R.paper.rotation.set(0, 0, (1 - k) * Math.PI * 4); R.paper.scale.setScalar(0.15 + 0.85 * k);
      cam = E.camAt(f, [{ f: 619, pos: [0, 1.5, 4.5], look: [0, 1.5, 0], fov: 40 }, { f: 680, pos: [0, 1.5, 4.15], look: [0, 1.5, 0], fov: 40 }]);
      dof = { focus: [0, 1.5, 1.2], amount: 6 };
      if (f >= 636) shakeCam(cam, 636, 0.02, 6);
      break;
    }
    case "others": {
      light = ["golden", "night", 0.35];
      baskets(1, 0);
      A.push({ id: "gorevli", pos: [FX + 31.6, 0, 0.6], st: st(19, { face: "think", arms: f >= 695 ? "shrug" : "chin", look: -0.3 }) });
      cam = E.camAt(f, [{ f: 665, pos: [FX + 31.0, 1.9, 6.4], look: [FX + 31.0, 0.9, -0.8], fov: 50 }, { f: 711, pos: [FX + 31.0, 1.85, 5.9], look: [FX + 31.0, 0.9, -0.8], fov: 50 }]);
      dof = { focus: [FX + 30.2, 0.9, -0.5], amount: 2 };
      FXL.push({ kind: "question", pos: [FX + 32.0, 2.25, 0.6], size: 0.7 * pop(668) });
      break;
    }
    case "later": {
      light = "night"; R.nightWins.forEach((g) => (g.visible = true));
      const x = HX - 5.2 + t * 0.022;
      setCat(R.cats[0], { x, z: -1.6, ry: 0, ph: x / 0.5, amp: 0.3, tf: f, blink: cb(4) });
      cam = E.camAt(f, [{ f: 701, pos: [HX - 4.7, 1.2, 2.6], look: [HX - 4.9, 0.7, -1.6], fov: 48 }, { f: 747, pos: [HX - 4.4, 1.15, 2.3], look: [HX - 4.6, 0.7, -1.6], fov: 48 }]);
      dof = { focus: [x, 0.7, -1.6], amount: 3 };
      break;
    }
    case "nextday": {
      flash = 0.7 * flashIn(748, 6);
      [[R.cats[1], -4.6, -1.4, 0.02, 5], [R.cats[2], -5.7, -2.0, 0.018, 6], [R.cats[3], -6.6, -1.0, 0.02, 7]].forEach(([c, x0, z, v, s]) => {
        const x = HX + x0 + t * v; setCat(c, { x, z, ry: 0, ph: x / 0.5, amp: 0.3, tf: f, blink: cb(s), open: c === R.cats[2] && f >= 760 && f < 774 });
      });
      cam = E.camAt(f, [{ f: 748, pos: [HX - 4.9, 1.7, 4.4], look: [HX - 4.9, 0.6, -1.6], fov: 50 }, { f: 786, pos: [HX - 4.45, 1.6, 4.0], look: [HX - 4.45, 0.6, -1.6], fov: 50 }]);
      dof = { focus: [HX - 5.2, 0.6, -1.5], amount: 2 };
      break;
    }
    case "forgot": {
      light = ["interior", "night", 0.25];
      R.dustFile.visible = true;
      cam = E.camAt(f, [{ f: 787, pos: [1.6, 1.75, 1.0], look: [2.2, 1.65, -2.3], fov: 46 }, { f: 846, pos: [1.95, 1.75, -0.6], look: [2.25, 1.75, -2.3], fov: 46 }]);
      dof = { focus: [2.25, 1.8, -2.25], amount: 5 };
      break;
    }
    case "twist": case "end": {
      const tw = sh.name === "twist";
      const yawn = !tw && f >= 919 && f < 935, lie = !tw && f >= 937;
      const lk = tw ? 0 : X.smooth(X.span(f, 937, 946));
      hero({ x: HX - 0.15, z: -2.95, ry: -1.45, pose: "sit", lieK: lk, open: yawn, sleep: lie, blink: yawn ? 1 : cb(1) });
      const happy = f >= 887 && f < 940;
      A.push({ id: "sahip", pos: [HX + 0.72, 0, -2.4], st: st(23, { face: happy ? "happy" : f >= 940 ? "shock" : "neutral", arms: f >= 942 ? "facepalm" : "present", look: -0.6 }), flip: true });
      if (tw) {
        flash = flashIn(847, 4) * 0.5;
        cam = E.camAt(f, [{ f: 847, pos: [HX + 0.2, 1.0, 1.0], look: [HX + 0.1, 0.62, -3.0], fov: 46 }, { f: 909, pos: [HX + 0.15, 0.9, 0.0], look: [HX + 0.0, 0.52, -3.0], fov: 46 }]);
        dof = { focus: [HX, 0.7, -2.9], amount: 4 };
        if (f >= 887) FXL.push({ kind: "check", pos: [HX + 0.55, 1.35, -2.7], size: 0.25 * pop(887) });
      } else {
        cam = E.camAt(f, [{ f: 910, pos: [HX + 0.15, 0.9, 0.0], look: [HX + 0.0, 0.52, -3.0], fov: 46 }, { f: 975, pos: [HX + 0.6, 0.95, -0.9], look: [HX - 0.15, 0.22, -3.0], fov: 46 }]);
        dof = { focus: [HX - 0.1, 0.5, -2.9], amount: 5 };
        if (lie) FXL.push({ kind: "zzz", pos: [HX + 0.25, 0.85, -2.7], size: 0.25, t: ((f - 937) % 40) / 40 });
        fade = 1 - X.span(f, 962, 975) * 0.5;
      }
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
