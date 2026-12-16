// Rütbesi İndirilen Keçi Onbaşı — cizgi-short hikâyesi (~33 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [98, "reveal"], [158, "year"], [218, "parade"], [312, "mascot"], [401, "start"],
  [442, "nostep"], [482, "out"], [515, "butt"], [576, "council"], [629, "charge"], [739, "verdict"], [811, "later"],
  [865, "back"], [910, "mess"]];
const END = 1010;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const OX = -150, MX = 150; // kurul odası, yemekhane
let R = {}, THREE;

function limbBetween(m, a, b) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length() || 0.001;
  m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, L, 1);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.multiplyScalar(1 / L));
}

// ---------- keçi (Billy), +x'e bakar ----------
function makeGoat(E) {
  const fur = E.mat("#f4f1ea"), furD = E.mat("#d9d2c4"), snoutM = E.mat("#e9cfc4"), ink = E.mat("#1d1622"), white = E.mat("#ffffff");
  const horn = E.mat("#cdb88a"), hoof = E.mat("#4a3a30");
  const root = E.group(null); const g = E.group(root);
  const by = 0.73, hipY = 0.62, legL = 0.62, bx = 0.36;
  E.sphere(0.5, fur, [0, by, 0], { parent: g, scale: [1.22, 0.66, 0.6] });
  const legs = [[bx, 0.15], [bx, -0.15], [-bx, 0.15], [-bx, -0.15]].map(([x, z], i) => {
    const p = E.group(g, [x, hipY, z]);
    E.cyl(0.065, 0.05, legL - 0.05, i < 2 ? fur : furD, [0, -legL + 0.05, 0], { parent: p, seg: 10 });
    E.sphere(0.06, hoof, [0.01, -legL + 0.05, 0], { parent: p, scale: [1.3, 0.7, 1.1] });
    return p;
  });
  const tail = E.group(g, [-0.6, by + 0.15, 0]);
  E.cone(0.06, 0.2, fur, [0, 0, 0], { parent: tail, seg: 8, rot: [0, 0, 0.5] });
  // tören örtüsü (kırmızı, yeşil kenar) + iki yanda onbaşı şeridi
  const coat = E.group(g, [0, 0, 0]);
  const cm = E.cyl(0.34, 0.31, 0.56, E.mat("#b8262e"), [-0.04, by + 0.01, 0], { parent: coat, seg: 24, center: true, rot: [0, 0, Math.PI / 2] }); cm.scale.z = 1.04;
  E.box(0.5, 0.03, 0.06, E.mat("#f2c23a"), [-0.04, by + 0.345, 0], { parent: coat, center: true });
  const gold = E.mat("#f2c23a");
  const chev = [-1, 1].map((z) => {
    const c = E.group(coat, [-0.05, by + 0.05, 0.352 * z]);
    E.box(0.2, 0.055, 0.02, gold, [-0.075, 0, 0], { parent: c, center: true, rot: [0, 0, -0.75] });
    E.box(0.2, 0.055, 0.02, gold, [0.075, 0, 0], { parent: c, center: true, rot: [0, 0, 0.75] });
    return c;
  });
  const n0 = [0.42, by + 0.06, 0], n1 = [0.6, by + 0.4, 0];
  const neck = E.cyl(0.13, 0.16, 1, fur, [0, 0, 0], { parent: g, seg: 14, center: true }); limbBetween(neck, n0, n1);
  const head = E.group(g, [0.64, by + 0.47, 0]);
  E.sphere(0.19, fur, [0.04, 0, 0], { parent: head, scale: [1.3, 0.95, 0.85] });
  E.sphere(0.12, snoutM, [0.27, -0.08, 0], { parent: head, scale: [1.2, 0.85, 0.95] });
  for (const z of [-1, 1]) E.sphere(0.02, ink, [0.4, -0.06, 0.045 * z], { parent: head });
  const mouth = E.box(0.025, 0.02, 0.15, ink, [0.39, -0.14, 0], { parent: head, center: true });
  const open = E.sphere(0.05, E.mat("#6a2a30"), [0.36, -0.15, 0], { parent: head, scale: [0.6, 0.55, 1.3] });
  E.cone(0.055, 0.2, furD, [0.3, -0.36, 0], { parent: head, seg: 8, rot: [Math.PI, 0, 0] }); // sakal
  for (const z of [-1, 1]) { // boynuzlar
    const hg = E.group(head, [-0.04, 0.13, 0.07 * z]);
    E.cone(0.045, 0.3, horn, [0, 0, 0], { parent: hg, seg: 10, rot: [0.25 * z, 0, 0.55] });
  }
  for (const z of [-1, 1]) E.sphere(0.075, furD, [-0.02, 0.02, 0.19 * z], { parent: head, scale: [0.55, 0.35, 1.5] }); // kulaklar
  const eyes = [-1, 1].map((z) => { // gözler kafa yüzeyinde
    const e = E.group(head, [0.17, 0.07, 0.11 * z]);
    E.sphere(0.06, white, [0, 0, 0], { parent: e });
    const pu = E.sphere(0.032, ink, [0.04, 0.005, 0.032 * z], { parent: e, scale: [0.6, 1.15, 1] });
    const lid = E.sphere(0.065, furD, [0, 0, 0], { parent: e }); lid.visible = false;
    const brow = E.box(0.03, 0.02, 0.1, ink, [0.01, 0.085, 0.01 * z], { parent: e, center: true, rot: [0.2 * z, 0, 0] });
    return { e, pu, lid, brow, z };
  });
  root.userData = { g, legs, head, eyes, mouth, open, tail, chev };
  root.visible = false;
  return root;
}
function setGoat(q, o) {
  const u = q.userData; q.visible = true;
  q.position.set(o.x, o.y || 0, o.z || 0); q.rotation.set(0, o.ry || 0, 0); u.g.rotation.set(0, 0, o.pitch || 0);
  const amp = o.amp ?? 0, ph = (o.ph || 0) * Math.PI * 2;
  u.legs.forEach((l, i) => { const off = [0, Math.PI, Math.PI, 0][i]; l.rotation.z = amp * Math.sin(ph + off); });
  u.head.rotation.set(o.headRx || 0, o.headRy || 0, o.headRz || 0);
  u.eyes.forEach(({ pu, lid, brow, z }) => {
    pu.position.set(0.04, 0.005 + 0.022 * (o.up || 0), 0.032 * z + 0.02 * (o.look || 0)); lid.visible = !!o.blink; pu.visible = !o.blink;
    brow.rotation.set((o.sad ? -0.5 : 0.2) * z, 0, 0);
  });
  u.open.visible = !!o.open; u.mouth.visible = !o.open;
  u.chev.forEach((c) => (c.visible = o.chev !== false));
  u.tail.rotation.z = 0.2 * Math.sin((o.tf || 0) / 5);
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
const stamp = (txt, p, col = "#c0261e", yy = 0.21) => (g, w, h) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, h * yy); g.rotate(-0.1); g.scale(p, p);
  g.font = `900 ${130 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.94)"; g.beginPath(); g.roundRect(-tw / 2 - 50 * k, -105 * k, tw + 100 * k, 210 * k, 26 * k); g.fill();
  g.lineWidth = 14 * k; g.strokeStyle = col; g.stroke(); g.fillStyle = col; g.fillText(txt, 0, 6 * k); g.restore();
};
const yearBadge = (txt, p) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 330 * k); g.scale(p, p); g.rotate(-0.04);
  g.font = `900 ${190 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 34 * k; g.strokeStyle = "#1d1622"; g.strokeText(txt, 0, 0); g.fillStyle = "#ffe14a"; g.fillText(txt, 0, 0); g.restore();
};
const charge = (p, n) => (g, w) => { // suçlama kâğıdı
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 470 * k); g.scale(p, p); g.rotate(0.02);
  g.fillStyle = "#fbf6e6"; g.strokeStyle = "#1d1622"; g.lineWidth = 8 * k;
  g.beginPath(); g.roundRect(-430 * k, -200 * k, 860 * k, 400 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#c0261e"; g.font = `900 ${78 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("SUÇLAMA", 0, -120 * k);
  g.fillStyle = "#1d1622"; g.font = `800 ${62 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "left";
  if (n >= 1) g.fillText("• Uygunsuz davranış", -370 * k, 0);
  if (n >= 2) g.fillText("• Emre itaatsizlik", -370 * k, 110 * k);
  g.restore();
};
const calendar = (txt, p, flip) => (g, w) => { // takvim yaprağı
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 520 * k); g.scale(p, p * Math.max(0.08, 1 - Math.sin(Math.PI * flip)));
  g.fillStyle = "#ffffff"; g.strokeStyle = "#1d1622"; g.lineWidth = 9 * k;
  g.beginPath(); g.roundRect(-300 * k, -240 * k, 600 * k, 480 * k, 26 * k); g.fill(); g.stroke();
  g.fillStyle = "#c0261e"; g.beginPath(); g.roundRect(-300 * k, -240 * k, 600 * k, 140 * k, [26 * k, 26 * k, 0, 0]); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.font = `900 ${84 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(txt, 0, -168 * k);
  g.fillStyle = "#1d1622"; g.font = `900 ${200 * k}px CizgiFont, Nunito, sans-serif`; g.fillText("2006", 0, 70 * k);
  g.restore();
};
const both = (...fs) => (g, w, h) => fs.forEach((fn) => fn && fn(g, w, h));

export function build(E) {
  const { S, T } = E; THREE = E.THREE;
  E.ground(T.sand("#d8c49a"), 1600, 0.18);
  S.clouds({ n: 6, z: -130, y: 46 });
  S.hills({ z: -95, col: "#a9a86a" });
  // ================= TÖREN ALANI (x=0) =================
  const pp = E.plane(30, 18, E.mat("#ffffff", { map: T.dirt("#c9b48a") }), [0, 0.02, -3], { rot: [-Math.PI / 2, 0, 0] }); pp.castShadow = false;
  for (let i = 0; i < 4; i++) S.building(-15 + i * 10, -22, { w: 8, d: 5, floors: 2, wall: ["#f6f1e4", "#efe6cf", "#f4efe4", "#ebe2cc"][i], roof: "#c9b48a", flatRoof: true });
  for (const [x, z, s] of [[-12, -17, 1.2], [-6, -18, 1.0], [5, -17.5, 1.3], [12, -16.5, 1.1], [-17, -12, 1.0], [17, -12, 1.2]]) S.tree(x, z, { type: "palm", s });
  R.banner = E.group(null, [0, 0, -7.5]);
  const pole = E.mat("#e8e2d6");
  for (const s of [-1, 1]) { E.cyl(0.07, 0.07, 4.2, pole, [s * 3.1, 0, 0], { parent: R.banner, seg: 8 }); E.sphere(0.12, E.mat("#f2c23a"), [s * 3.1, 4.25, 0], { parent: R.banner }); }
  R.bQueen = E.label(T.sign("KRALİÇE'NİN 80. YAŞ GÜNÜ", { bg: "#22305a", fg: "#ffffff", border: "#f2c23a", size: 120, sub: "GEÇİT TÖRENİ" }), 6.0, 1.5, [0, 2.55, 0.08], { parent: R.banner });
  R.bAlma = E.label(T.sign("ALMA GÜNÜ TÖRENİ", { bg: "#2f7a3a", fg: "#ffffff", border: "#f2c23a", size: 120, sub: "EYLÜL" }), 6.0, 1.5, [0, 2.55, 0.08], { parent: R.banner });
  for (let i = 0; i < 9; i++) E.cone(0.16, 0.34, E.mat(["#b8262e", "#ffffff", "#22305a"][i % 3]), [-2.8 + i * 0.7, 4.0, -7.45], { seg: 3, rot: [Math.PI, 0, 0] });
  S.signpost(7.2, -4.5, "EPİSKOPİ ÜSSÜ", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", w: 2.0, h: 1.6 });
  E.box(7, 0.6, 1.6, E.mat("#9a6a42", { map: T.planks("#9a6a42", 6) }), [-8.5, 0, -5.5]);
  R.drum = E.group(null); // davul (davulcuya bağlı)
  E.cyl(0.27, 0.27, 0.3, E.mat("#b8262e"), [0, 0, 0], { parent: R.drum, seg: 20 });
  E.cyl(0.275, 0.275, 0.04, E.mat("#f2c23a"), [0, 0.0, 0], { parent: R.drum, seg: 20 });
  E.cyl(0.275, 0.275, 0.04, E.mat("#f2c23a"), [0, 0.27, 0], { parent: R.drum, seg: 20 });
  E.cyl(0.26, 0.26, 0.02, E.mat("#f4efe4"), [0, 0.3, 0], { parent: R.drum, seg: 20 });
  R.drum.visible = false;

  // ================= DİSİPLİN KURULU (OX) =================
  S.room({ x: OX, w: 9, d: 6.5, h: 4, wall: T.wallpaper("#d9d2bc", "#c9c0a6", "stripe"), floor: T.planks("#7a5236"), floorRep: 0.4, window: true, door: false });
  E.label(T.sign("DİSİPLİN KURULU", { bg: "#22305a", fg: "#f4ecd6", border: "#f2c23a", size: 110 }), 2.8, 0.65, [OX, 3.1, -3.18]);
  S.frame(OX - 2.6, 2.3, -3.2, { w: 1.1, h: 0.9, kind: "landscape" });
  S.table(OX, -1.5, { w: 3.4, d: 1.0, cloth: "#2f7a3a" });
  for (const x of [-1.1, 0, 1.1]) S.chair(OX + x, -2.3, { col: "#6b3a2a" });
  R.sanik = E.label(T.sign("SANIK", { bg: "#f4ecd6", fg: "#b8262e", border: "#7a5a1a", size: 140 }), 0.8, 0.32, [OX + 1.35, 0.32, 1.0]);
  R.sanik.visible = false;

  // ================= YEMEKHANE (MX) =================
  S.room({ x: MX, w: 9, d: 6.5, h: 4, wall: T.wallpaper("#e8d9b8", "#dcc89e", "diamond"), floor: T.tiles("#c9b99a", "#a8987a", 8), floorRep: 0.4, window: true, door: true });
  E.label(T.sign("ONBAŞILAR MASASI", { bg: "#b8262e", fg: "#ffffff", border: "#f2c23a", size: 110 }), 3.0, 0.7, [MX, 3.05, -3.18]);
  S.hangLamp(MX - 1, 3.6, -0.8, { i: 4 }); S.hangLamp(MX + 1.2, 3.6, -0.8, { i: 4 });
  S.table(MX, -1.0, { w: 3.6, d: 1.1, cloth: "#f4efe4" });
  S.bench(MX + 2.6, -0.95, 0);
  const plate = (x, z, food = "#c98a4a") => { E.cyl(0.2, 0.17, 0.03, E.mat("#ffffff"), [x, 0.96, z], { seg: 18 }); E.sphere(0.09, E.mat(food), [x, 0.99, z], { scale: [1.3, 0.45, 1] }); };
  plate(MX - 1.2, -0.75); plate(MX, -0.75, "#8ab04a"); plate(MX + 1.5, -0.95, "#9ac85a");
  E.cyl(0.05, 0.05, 0.18, E.mat("#cfe9ff"), [MX - 0.6, 0.95, -0.7], { seg: 10 });
  R.place = E.label(T.sign("ONBAŞI BILLY", { bg: "#ffffff", fg: "#b8262e", border: "#2f7a3a", size: 120 }), 0.62, 0.2, [MX + 1.35, 1.02, -0.55]);
  R.place.rotation.x = -0.4;

  R.goat = makeGoat(E);

  const red = { skin: "#f2d2b0", jacket: "#b8262e", shirt: "#f4efe4", pants: "#1f2230", buttons: "#f2c23a", belt: "#f4efe4", hat: "police", hatCol: "#1f2230" };
  E.actor("subay", { ...red, moustache: "#6a4a30", seed: 31, build: "stout" });
  E.actor("davulcu", { ...red, skin: "#e8b890", seed: 12 });
  for (let i = 0; i < 6; i++) E.actor("s" + i, { ...red, skin: ["#f2d2b0", "#e8b890", "#f6dcc0", "#d9a878", "#efc8a0", "#f2d2b0"][i], moustache: i % 3 === 1 ? "#4a3a2a" : undefined, seed: 40 + i });
  const kh = { skin: "#f2d2b0", jacket: "#5a6a3a", shirt: "#e8e2c8", tie: "#2b2633", pants: "#4a5030", buttons: "#f2c23a", hat: "police", hatCol: "#3a4428" };
  E.actor("k1", { ...kh, moustache: "#8a7060", glasses: true, seed: 61 });
  E.actor("k2", { ...kh, skin: "#f6dcc0", beard: "#9a8a7a", moustache: "#9a8a7a", build: "stout", seed: 62 });
  E.actor("k3", { ...kh, skin: "#e8b890", seed: 63 });
  E.actor("o1", { skin: "#efc8a0", shirt: "#c9b48a", pants: "#4a5030", hair: "short", hairCol: "#4a3020", seed: 71 });
  E.actor("o2", { skin: "#e8b890", shirt: "#c9b48a", pants: "#4a5030", hair: "spiky", hairCol: "#2a1d18", moustache: "#2a1d18", seed: 72 });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => Math.max(0.001, X.back(X.span(f, f0, f0 + n)));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  R.goat.visible = false; R.drum.visible = false; R.sanik.visible = false;
  R.bQueen.visible = true; R.bAlma.visible = false;
  const gb = (seed) => (E.blink(f, seed) ? 1 : 0);
  const rows = (o = {}) => { // 2 sıra x 3 asker
    const { march = 0, x0 = 0, z0 = -2.4, face = "determined" } = o;
    for (let i = 0; i < 6; i++) {
      const r = Math.floor(i / 3), c = i % 3;
      A.push({ id: "s" + i, pos: [x0 + (c - 1) * 1.1 + r * 0.35, 0, z0 - r * 1.2], st: st(40 + i, { face, arms: "hang", legs: march ? "walk" : "stand", phase: march ? f / 15 : 0 }) });
    }
  };

  switch (sh.name) {
    case "cover": {
      setGoat(R.goat, { x: 0.1, z: 0.6, ry: -1.0, look: 0.5, up: 0.25, open: true, headRy: -0.3, headRz: 0.12, tf: f });
      rows({ z0: -3.2, face: "happy" });
      cam = { pos: [0.75, 1.25, 2.95], look: [0.33, 1.3, 1.1], fov: 46 };
      dof = { focus: [0.5, 1.2, 1.15], amount: 6 };
      FXL.push({ kind: "stars", pos: [0.95, 1.5, 1.4], size: 0.2, t: 0.2 }, { kind: "exclaim", pos: [0.15, 1.5, 1.4], size: 0.18 });
      overlay = coverTitle(["ONBAŞI KEÇİNİN", "RÜTBESİ SÖKÜLDÜ!"], 2);
      break;
    }
    case "hook": case "reveal": {
      const RIP = 74, ripped = f >= RIP;
      const tug = !ripped ? 0.04 * Math.sin(f / 2.2) : 0;
      const turn = sh.name === "reveal" ? X.smooth(X.span(f, 104, 122)) : 0;
      setGoat(R.goat, { x: 0, z: 0, ry: 0, chev: !ripped, look: 0.6 * turn, headRy: -0.9 * turn, headRz: 0.1 * turn, open: f >= 122 && f < 150, up: f >= 122 ? 0.5 : 0, blink: f >= 122 ? 0 : gb(3), pitch: ripped && f < RIP + 6 ? -0.05 : 0, tf: f });
      const after = X.easeOut(X.span(f, RIP, RIP + 8));
      const arm = ripped ? [[10, 4], [55 + 85 * after, 10 - 25 * after]] : [[10, 4], [55, 10]];
      A.push({ id: "subay", pos: [-0.6 + tug, 0, 0.55], st: st(31, { face: ripped ? "smug" : "determined", arms: arm, look: 0.5, prop: ripped ? { kind: "chevron", hand: "r" } : undefined }) });
      if (sh.name === "hook") {
        cam = E.camAt(f, [{ f: 2, pos: [-0.3, 1.1, 3.3], look: [-0.22, 1.0, 0], fov: 40 }, { f: 97, pos: [-0.3, 1.1, 3.0], look: [-0.22, 1.0, 0], fov: 40 }]);
        dof = { focus: [-0.2, 0.9, 0.4], amount: 5 };
        if (ripped) { shakeCam(cam, RIP, 0.035, 8); if (f < RIP + 12) FXL.push({ kind: "burst", pos: [-0.05, 0.8, 0.5], size: 0.32 * pop(RIP, 6), t: X.span(f, RIP, RIP + 12) }); }
        else FXL.push({ kind: "lines", pos: [-0.05, 0.8, 0.45], size: 0.35, t: (f % 12) / 12 });
      } else {
        cam = E.camAt(f, [{ f: 98, pos: [-0.3, 1.1, 3.0], look: [-0.22, 1.0, 0], fov: 40 }, { f: 125, pos: [0.25, 1.15, 4.3], look: [0.25, 1.0, 0], fov: 42 }, { f: 157, pos: [0.3, 1.15, 4.5], look: [0.3, 1.0, 0], fov: 42 }]);
        dof = { focus: [0.2, 0.95, 0.2], amount: 4 };
        if (f >= 122) FXL.push({ kind: "exclaim", pos: [0.8, 1.8, 0.3], size: 0.3 * pop(122) });
        if (f >= 126) FXL.push({ kind: "question", pos: [-0.25, 2.15, 0.6], size: 0.26 * pop(126) });
      }
      break;
    }
    case "year": {
      flash = flashIn(158, 5) * 0.85;
      setGoat(R.goat, { x: 0, z: -0.8, ry: -Math.PI / 2, blink: gb(3), tf: f });
      rows({ z0: -2.6 });
      cam = E.camAt(f, [{ f: 158, pos: [0.4, 7.5, 14.5], look: [0, 1.6, -4], fov: 50 }, { f: 217, pos: [0.3, 5.0, 11.5], look: [0, 1.8, -4], fov: 50 }]);
      dof = { focus: [0, 1.5, -3], amount: 1, range: 12 };
      overlay = both(yearBadge("2006", pop(160, 8)), f >= 190 ? nameCard("KIBRIS", "Episkopi üssü") : null);
      break;
    }
    case "parade": {
      setGoat(R.goat, { x: 0, z: -0.8, ry: -Math.PI / 2, blink: gb(3), headRz: 0.05 * Math.sin(f / 12), tf: f });
      rows({ z0: -2.6 });
      A.push({ id: "davulcu", pos: [-2.6, 0, -1.4], st: st(12, { face: "determined", arms: "hold" }) });
      R.drum.visible = true; R.drum.position.set(-2.6, 0.78, -1.15);
      cam = E.camAt(f, [{ f: 218, pos: [0, 3.6, 3.5], look: [0, 3.0, -7.5], fov: 48 }, { f: 255, pos: [0, 3.3, 5.5], look: [0, 2.4, -6], fov: 48 }, { f: 311, pos: [0.2, 1.9, 4.2], look: [0, 1.0, -1.6], fov: 48 }]);
      dof = { focus: [0, 1.2, -1.5], amount: 2, range: 8 };
      break;
    }
    case "mascot": {
      setGoat(R.goat, { x: 0, z: -0.8, ry: -1.0, look: 0.4, up: 0.15, blink: gb(3), headRy: -0.25, headRz: 0.1, open: f >= 372 && f < 392, tf: f });
      rows({ z0: -2.6, face: "happy" });
      cam = E.camAt(f, [{ f: 312, pos: [0.6, 1.15, 1.75], look: [0.15, 1.0, -0.6], fov: 46 }, { f: 400, pos: [0.55, 1.12, 1.45], look: [0.15, 0.98, -0.6], fov: 46 }]);
      dof = { focus: [0.2, 1.0, -0.5], amount: 6 };
      if (f >= 338) overlay = nameCard("BILLY", "Alay maskotu · Onbaşı");
      if (f >= 368) FXL.push({ kind: "sparkle", pos: [-0.32, 0.8, -0.55], size: 0.22 * pop(368), t: ((f - 368) % 24) / 24 });
      break;
    }
    case "start": {
      const beat = Math.sin(f / 3);
      setGoat(R.goat, { x: 0, z: -0.8, ry: -Math.PI / 2, look: -0.4, blink: gb(3), tf: f });
      rows({ z0: -2.6, march: f >= 418 ? 1 : 0 });
      A.push({ id: "davulcu", pos: [-1.9, 0, -0.6], st: st(12, { face: "determined", arms: [[18 + 14 * beat, 92 + 18 * beat], [18 - 14 * beat, 92 - 18 * beat]] }) });
      R.drum.visible = true; R.drum.position.set(-1.9, 0.78, -0.35);
      cam = E.camAt(f, [{ f: 401, pos: [-1.0, 1.9, 4.6], look: [-0.9, 1.25, -1.2], fov: 48 }, { f: 441, pos: [-0.9, 1.85, 4.2], look: [-0.85, 1.2, -1.2], fov: 48 }]);
      dof = { focus: [-1.4, 1.1, -0.6], amount: 3 };
      FXL.push({ kind: "lines", pos: [-1.5, 1.05, -0.2], size: 0.22, t: (f % 8) / 8 });
      break;
    }
    case "nostep": case "out": case "butt": {
      const out = sh.name !== "nostep", butt = sh.name === "butt";
      const xs = -3 + (f - 442) * 0.035; // asker kolonu +x yönünde ilerler
      for (let i = 0; i < 3; i++) A.push({ id: "s" + i, pos: [xs - i * 0.8, 0, -1.4], st: st(40 + i, { face: out ? "shock" : "determined", arms: "hang", legs: "walk", phase: f / 15, look: out ? 0.6 : 0 }) });
      let gx, gz = -0.6, gy = 0, ry = 0, ph = 0, amp = 0.35, pitch = 0, headRz = 0, open = false;
      if (!out) { gx = xs + 1.6 + 0.15 * Math.sin(f / 4); gy = 0.18 * Math.abs(Math.sin(f / 4.3)); ph = f / 11; pitch = 0.12 * Math.sin(f / 4.3); }
      else if (!butt) { const k = X.smooth(X.span(f, 482, 510)); gx = 0.6 * k; gz = -0.6 + 1.3 * k; ry = -0.7 * Math.sin(Math.PI * k); ph = f / 10; }
      else {
        const lower = X.smooth(X.span(f, 528, 538)), ch = X.easeIn(X.span(f, 538, 552)), stop = f >= 552;
        gx = 0.6 + 1.3 * ch; gz = 0.7; ph = ch > 0 && !stop ? f / 5 : 0; amp = ch > 0 && !stop ? 0.5 : 0;
        headRz = -0.55 * lower; pitch = -0.1 * lower; open = f >= 553;
      }
      setGoat(R.goat, { x: gx, y: gy, z: gz, ry, ph, amp, pitch, headRz, open, look: 0.6, blink: gb(3), tf: f });
      if (butt) {
        const jump = X.easeOut(X.span(f, 548, 558));
        const dx = 2.9 + 0.6 * jump, dy = 0.25 * Math.sin(Math.PI * X.span(f, 548, 560));
        A.push({ id: "davulcu", pos: [dx, dy, 0.6], st: st(12, { face: f >= 545 ? "scared" : "neutral", arms: f >= 548 ? "up" : [[18 + 14 * Math.sin(f / 3), 92 + 18 * Math.sin(f / 3)], [18 - 14 * Math.sin(f / 3), 92 - 18 * Math.sin(f / 3)]], look: -0.7 }), flip: true });
        R.drum.visible = true; R.drum.position.set(dx, 0.78 + dy, 0.85);
        cam = E.camAt(f, [{ f: 515, pos: [1.8, 1.4, 6.4], look: [1.8, 0.95, 0.4], fov: 52 }, { f: 538, pos: [2.0, 1.4, 6.3], look: [2.0, 0.95, 0.4], fov: 52 }, { f: 575, pos: [2.5, 1.35, 6.0], look: [2.5, 0.95, 0.4], fov: 52 }]);
        if (f >= 552) { shakeCam(cam, 552, 0.04, 8); FXL.push({ kind: "exclaim", pos: [dx + 0.1, 2.35 + dy, 0.6], size: 0.3 * pop(552) }); }
        if (f >= 538 && f < 552) FXL.push({ kind: "dust", pos: [gx - 0.6, 0.2, gz], size: 0.6, t: (f % 10) / 10 });
        if (f >= 528 && f < 552) FXL.push({ kind: "anger", pos: [gx + 0.5, 1.6, gz + 0.2], size: 0.24 });
        dof = { focus: [2.0, 1.1, 0.6], amount: 3 };
      } else if (!out) {
        cam = { pos: [xs + 1.2, 1.45, 6.0], look: [xs + 1.2, 0.95, -0.8], fov: 50 };
        dof = { focus: [xs + 1.2, 1.0, -0.8], amount: 2 };
        if (f >= 452) FXL.push({ kind: "question", pos: [xs - 0.05, 2.35, -1.3], size: 0.24 * pop(452) });
      } else {
        cam = E.camAt(f, [{ f: 482, pos: [-0.6, 1.4, 4.8], look: [-0.6, 0.95, -0.6], fov: 50 }, { f: 514, pos: [0.5, 1.4, 5.0], look: [0.5, 0.95, -0.2], fov: 50 }]);
        dof = { focus: [0.2, 1.1, -0.4], amount: 2 };
        if (f >= 494) FXL.push({ kind: "exclaim", pos: [xs, 2.35, -1.3], size: 0.26 * pop(494) });
      }
      break;
    }
    case "council": case "charge": case "verdict": {
      light = "interior";
      const sad = sh.name === "verdict" && f >= 787, reading = sh.name === "charge", verdict = sh.name === "verdict";
      setGoat(R.goat, { x: OX + 1.35, z: 0.2, ry: Math.PI + 0.65, look: -0.3, up: sad ? -0.3 : 0.2, blink: gb(3), sad, headRz: sad ? -0.3 : 0, tf: f, open: f >= 790 && f < 800 });
      R.sanik.visible = true;
      A.push({ id: "k1", pos: [OX - 1.1, 0, -2.0], st: st(61, { face: verdict ? "angry" : "think", arms: "cross", look: 0.6 }) });
      A.push({ id: "k2", pos: [OX, 0, -2.05], st: st(62, { face: reading ? "talk" : verdict ? "angry" : "neutral", talk: reading ? E.talk(f, 629, 730) : verdict ? E.talk(f, 740, 800) : 0, arms: reading ? "holdR" : verdict ? "point" : "hang", look: 0.6, prop: reading ? { kind: "paper", hand: "r" } : undefined }) });
      A.push({ id: "k3", pos: [OX + 1.1, 0, -2.0], st: st(63, { face: verdict ? "determined" : "nervous", arms: "hang", look: 0.6 }) });
      if (sh.name === "council") {
        flash = flashIn(576, 5) * 0.6;
        cam = E.camAt(f, [{ f: 576, pos: [OX + 0.9, 2.2, 5.8], look: [OX + 0.85, 1.2, -1.0], fov: 50 }, { f: 628, pos: [OX + 0.9, 2.0, 5.2], look: [OX + 0.85, 1.2, -1.0], fov: 50 }]);
        dof = { focus: [OX, 1.3, -1.0], amount: 2 };
      } else if (reading) {
        cam = E.camAt(f, [{ f: 629, pos: [OX - 0.05, 1.55, 2.6], look: [OX - 0.05, 1.3, -2.0], fov: 46 }, { f: 700, pos: [OX + 0.05, 1.55, 2.75], look: [OX + 0.05, 1.3, -2.0], fov: 46 }, { f: 738, pos: [OX + 0.85, 1.2, 2.7], look: [OX + 1.1, 0.95, 0.0], fov: 46 }]);
        dof = { focus: [OX + 0.5, 1.3, -1.0], amount: 3 };
        overlay = charge(pop(633, 8), f >= 655 ? (f >= 696 ? 2 : 1) : 0);
        if (f >= 712) FXL.push({ kind: "sweat", pos: [OX + 1.1, 1.5, 0.75], size: 0.2 });
      } else {
        cam = E.camAt(f, [{ f: 739, pos: [OX + 0.7, 1.8, 4.9], look: [OX + 0.7, 1.2, -0.8], fov: 50 }, { f: 810, pos: [OX + 0.9, 1.6, 4.1], look: [OX + 0.9, 1.1, -0.6], fov: 50 }]);
        dof = { focus: [OX + 0.6, 1.3, -0.6], amount: 2 };
        if (f >= 787) { shakeCam(cam, 787, 0.04, 8); overlay = stamp("ER", 1 + 0.2 * (1 - X.easeOut(X.span(f, 787, 793))), "#c0261e", 0.2); }
        if (f >= 761 && f < 787) FXL.push({ kind: "exclaim", pos: [OX + 1.0, 1.75, 0.75], size: 0.22 * pop(761) });
      }
      break;
    }
    case "later": case "back": {
      R.bQueen.visible = false; R.bAlma.visible = true;
      light = ["day", "golden", 0.35];
      const PIN = 890, pinned = f >= PIN;
      const walkIn = X.smooth(X.span(f, 838, 866));
      setGoat(R.goat, { x: 0, z: 0, ry: 0, chev: pinned, look: pinned ? 0.6 : -0.3, up: pinned ? 0.4 : 0, sad: !pinned, headRy: pinned ? -0.7 : -0.25, headRz: pinned ? 0.12 : -0.15, open: pinned && f < PIN + 30, blink: gb(3), tf: f });
      rows({ z0: -2.6, face: pinned ? "happy" : "neutral" });
      const reach = X.smooth(X.span(f, 868, PIN));
      const sx = -2.0 + 1.4 * walkIn;
      const arm = sh.name === "back" && !pinned ? [[10, 4], [30 + 25 * reach, 40 - 30 * reach]] : pinned ? [[10, 4], [130, 30]] : "holdR";
      A.push({ id: "subay", pos: [sx, 0, 0.42], st: st(31, { face: pinned ? "happy" : "smug", arms: arm, legs: f < 866 && f >= 838 ? "walk" : "stand", phase: sx / 0.8, look: 0.5, prop: !pinned ? { kind: "chevron", hand: "r" } : undefined }) });
      if (sh.name === "later") {
        flash = flashIn(811, 5) * 0.85;
        overlay = f < 838 ? calendar(f < 827 ? "HAZİRAN" : "EYLÜL", pop(812, 7) * (1 - X.span(f, 834, 838)), X.span(f, 822, 832)) : null;
        cam = E.camAt(f, [{ f: 811, pos: [0, 2.8, 7.5], look: [0, 2.0, -5], fov: 50 }, { f: 864, pos: [-0.3, 1.4, 4.2], look: [-0.3, 0.95, 0], fov: 46 }]);
        dof = { focus: [-0.3, 1.1, 0], amount: 2, range: 8 };
      } else {
        cam = E.camAt(f, [{ f: 865, pos: [-0.3, 1.1, 3.3], look: [-0.22, 1.0, 0], fov: 40 }, { f: 909, pos: [0.05, 1.15, 3.5], look: [0.08, 1.0, 0], fov: 42 }]);
        dof = { focus: [-0.1, 0.9, 0.4], amount: 5 };
        if (pinned) { FXL.push({ kind: "stars", pos: [-0.05, 0.85, 0.55], size: 0.26 * pop(PIN), t: ((f - PIN) % 30) / 30 }); if (f >= PIN + 6) FXL.push({ kind: "hearts", pos: [0.75, 1.65, 0.3], size: 0.25 * pop(PIN + 6), t: ((f - PIN) % 30) / 30 }); }
      }
      break;
    }
    case "mess": {
      light = "interior"; flash = flashIn(910, 4) * 0.5;
      const eat = f >= 968 ? Math.max(0, Math.sin((f - 968) / 4)) : 0;
      setGoat(R.goat, { x: MX + 2.5, y: 0.55, z: -0.95, ry: Math.PI, look: 0.5, up: 0.2, blink: gb(3), headRy: 0.45, headRz: -0.15 - 0.35 * eat, open: f >= 958 && f < 968, tf: f });
      A.push({ id: "o1", pos: [MX - 0.55, 0, -1.75], st: st(71, { face: f >= 948 ? "happy" : "neutral", arms: f >= 948 ? "present" : "hang", look: 0.8 }) });
      A.push({ id: "o2", pos: [MX + 0.5, 0, -1.75], st: st(72, { face: f >= 958 ? "laugh" : "smug", arms: f >= 958 ? "cheer" : "hang", look: 0.8 }) });
      cam = E.camAt(f, [{ f: 910, pos: [MX + 0.3, 2.0, 4.3], look: [MX + 0.6, 1.25, -1.0], fov: 50 }, { f: 950, pos: [MX + 0.8, 1.7, 3.3], look: [MX + 1.2, 1.15, -0.9], fov: 48 }, { f: 1009, pos: [MX + 1.45, 1.5, 1.6], look: [MX + 1.6, 1.15, -0.9], fov: 46 }]);
      dof = { focus: [MX + 1.5, 1.1, -0.8], amount: 3 };
      if (f >= 958) FXL.push({ kind: "hearts", pos: [MX + 2.0, 2.2, -0.8], size: 0.24 * pop(958), t: ((f - 958) % 30) / 30 });
      fade = 1 - X.span(f, 996, 1009) * 0.4;
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
