// Amerikan Ordusunun İzmirli Develeri — cizgi-short hikâyesi (~37 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [84, "plan"], [122, "mules"], [166, "year"], [226, "gather"], [316, "izmirli"], [358, "haci"],
  [441, "haycoli"], [523, "go"], [556, "back"], [584, "horses"], [648, "panic"], [728, "country"], [777, "money"], [811, "auction"],
  [883, "pyramid"], [965, "grave"], [1016, "twist"]];
const END = 1123;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const PORT = 150, DX = 300, OX = -150, AX = 450, QX = 600; // mekânlar (x)
let R = {}, THREE;

function limbBetween(m, a, b) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length() || 0.001;
  m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, L, 1);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.multiplyScalar(1 / L));
}

// ---------- dört ayaklı (deve / at / katır), +x'e bakar ----------
function makeQuad(E, o) {
  const { kind = "camel", col = "#c99a5a", dark = "#9a7040", light = "#e2c08a", s = 1, metal = false } = o;
  const camel = kind === "camel";
  const M = (c) => E.mat(c, metal ? { emissive: "#3a1a08" } : {});
  const fur = M(col), furD = M(dark), furL = M(light), ink = E.mat("#1d1622"), white = E.mat("#ffffff");
  const root = E.group(null); const g = E.group(root); g.scale.setScalar(s);
  const by = camel ? 1.75 : 1.22, hipY = camel ? 1.58 : 1.08, legL = camel ? 1.5 : 1.0, bx = camel ? 0.5 : 0.48;
  E.sphere(0.5, fur, [0, by, 0], { parent: g, scale: camel ? [1.6, 0.82, 0.78] : [1.45, 0.72, 0.66] });
  if (camel) { E.sphere(0.38, fur, [-0.06, by + 0.36, 0], { parent: g, scale: [1.25, 1.0, 0.9] }); E.sphere(0.2, furL, [0.05, by - 0.3, 0], { parent: g, scale: [2.2, 0.5, 1.4] }); }
  const legs = [[bx, 0.2], [bx, -0.2], [-bx, 0.2], [-bx, -0.2]].map(([x, z], i) => {
    const p = E.group(g, [x, hipY, z]);
    E.cyl(camel ? 0.1 : 0.085, camel ? 0.065 : 0.06, legL - 0.06, i < 2 ? fur : furD, [0, -legL + 0.06, 0], { parent: p, seg: 10 });
    E.sphere(camel ? 0.1 : 0.08, camel ? furD : ink, [0.02, -legL + 0.06, 0], { parent: p, scale: [1.3, 0.6, 1.1] });
    return p;
  });
  const tail = E.group(g, [-0.78 * (camel ? 1 : 0.9), by + 0.1, 0]);
  E.cyl(0.035, 0.05, camel ? 0.55 : 0.6, camel ? fur : furD, [0, camel ? -0.55 : -0.6, 0], { parent: tail, seg: 8 });
  if (!camel) E.sphere(0.12, furD, [-0.05, -0.55, 0], { parent: tail, scale: [0.8, 2.0, 0.8] });
  const n0 = camel ? [0.62, by + 0.05, 0] : [0.5, by + 0.12, 0], n1 = camel ? [1.12, by + 0.78, 0] : [0.82, by + 0.62, 0];
  const neck = E.cyl(camel ? 0.16 : 0.15, camel ? 0.2 : 0.22, 1, fur, [0, 0, 0], { parent: g, seg: 14, center: true }); limbBetween(neck, n0, n1);
  if (!camel) for (let i = 0; i < 4; i++) { const t = i / 3; E.box(0.1, 0.2, 0.08, furD, [n0[0] + (n1[0] - n0[0]) * t - 0.1, n0[1] + (n1[1] - n0[1]) * t + 0.06, 0], { parent: g, center: true, rot: [0, 0, 0.6] }); }
  const head = E.group(g, camel ? [1.2, by + 0.86, 0] : [0.9, by + 0.68, 0]);
  const hs = camel ? [1.35, 0.9, 0.85] : [1.25, 0.95, 0.85];
  E.sphere(0.2, fur, [0.05, 0, 0], { parent: head, scale: hs });
  const sn = camel ? [0.3, -0.07] : [0.3, -0.16];
  if (camel) E.sphere(0.165, furL, [sn[0], sn[1], 0], { parent: head, scale: [1.15, 0.85, 0.9] });
  else E.sphere(0.15, furL, [sn[0], sn[1], 0], { parent: head, scale: [1.35, 0.95, 0.85] });
  for (const z of [-1, 1]) E.sphere(0.025, ink, [sn[0] + (camel ? 0.17 : 0.19), sn[1] + 0.02, 0.06 * z], { parent: head });
  const mouth = E.box(0.03, 0.025, camel ? 0.26 : 0.22, ink, [sn[0] + (camel ? 0.16 : 0.18), sn[1] - 0.07, 0], { parent: head, center: true });
  const open = E.sphere(0.06, E.mat("#6a2a30"), [sn[0] + 0.13, sn[1] - 0.11, 0], { parent: head, scale: [0.6, 0.55, 1.3] });
  const earH = kind === "mule" ? 0.36 : camel ? 0.1 : 0.16;
  for (const z of [-1, 1]) E.cone(camel ? 0.05 : 0.06, earH, fur, [-0.08, 0.13, 0.1 * z], { parent: head, seg: 8, rot: [0.25 * z, 0, 0.15] });
  // gözler: alnın ön-üst yüzeyinde (önden bakınca ikisi de görünür)
  const eyes = [-1, 1].map((z) => {
    const e = E.group(head, [0.2, 0.1, 0.1 * z]);
    E.sphere(0.068, white, [0, 0, 0], { parent: e });
    const pu = E.sphere(0.036, ink, [0.045, 0.005, 0.035 * z], { parent: e, scale: [0.6, 1.15, 1] });
    const lid = E.sphere(0.073, furD, [0, 0, 0], { parent: e }); lid.visible = false;
    if (camel) for (let i = 0; i < 3; i++) E.box(0.012, 0.055, 0.012, ink, [0.0, 0.08, (-0.03 + i * 0.03)], { parent: e, center: true, rot: [0.3 - i * 0.3, 0, 0] });
    E.box(0.03, 0.02, 0.11, ink, [0.01, 0.1, 0.01 * z], { parent: e, center: true, rot: [0.2 * z, 0, 0] });
    return { e, pu, lid, z };
  });
  const cap = E.group(head, [0.02, 0.17, 0]);
  E.cyl(0.13, 0.14, 0.15, E.mat("#2a3a66"), [0, 0, 0], { parent: cap, seg: 18, rot: [0, 0, -0.2] });
  E.box(0.14, 0.02, 0.22, ink, [0.15, 0.01, 0], { parent: cap, center: true });
  E.sphere(0.03, E.mat("#f2c23a"), [0.14, 0.1, 0], { parent: cap });
  cap.visible = false;
  let tag = null;
  if (camel && !metal) {
    tag = E.group(g, [0.78, by + 0.12, 0]);
    E.cyl(0.215, 0.215, 0.05, E.mat("#b8392e"), [0, 0, 0], { parent: tag, seg: 16, rot: [0, 0, -0.95], center: true });
    tag.visible = false;
  }
  root.userData = { g, legs, head, eyes, cap, tag, mouth, open, tail, kind };
  root.visible = false;
  return root;
}
/** o: {x,z,ry,y, ph (adım), amp, look, up, blink, open, cap, tag, headRy, headRz, pitch, kick, front} */
function setQuad(q, o) {
  const u = q.userData; q.visible = true;
  q.position.set(o.x, o.y || 0, o.z || 0); q.rotation.set(0, o.ry || 0, 0); u.g.rotation.set(0, 0, o.pitch || 0);
  const amp = o.amp ?? 0, ph = (o.ph || 0) * Math.PI * 2;
  u.legs.forEach((l, i) => { const off = [0, Math.PI, Math.PI, 0][i]; l.rotation.z = amp * Math.sin(ph + off); });
  if (o.kick != null) { u.legs[2].rotation.z = -o.kick; u.legs[3].rotation.z = -o.kick * 0.9; }
  if (o.front != null && o.front > 0) { u.legs[0].rotation.z = o.front; u.legs[1].rotation.z = o.front * 0.85; }
  u.head.rotation.set(o.headRx || 0, o.headRy || 0, o.headRz || 0);
  u.eyes.forEach(({ pu, lid, z }) => { pu.position.set(0.045, 0.005 + 0.025 * (o.up || 0), 0.035 * z + 0.02 * (o.look || 0)); lid.visible = !!o.blink; pu.visible = !o.blink; });
  u.open.visible = !!o.open; u.mouth.visible = !o.open;
  u.cap.visible = !!o.cap; if (u.tag) u.tag.visible = !!o.tag;
  u.tail.rotation.z = -0.35 + 0.12 * Math.sin((o.tf || 0) / 7);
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
  g.font = `900 ${130 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.94)"; g.beginPath(); g.roundRect(-tw / 2 - 50 * k, -105 * k, tw + 100 * k, 210 * k, 26 * k); g.fill();
  g.lineWidth = 14 * k; g.strokeStyle = col; g.stroke(); g.fillStyle = col; g.fillText(txt, 0, 6 * k); g.restore();
};
const bubble = (txt, p, bx, by, tx, ty) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(bx * k, by * k); g.scale(p, p);
  g.font = `900 ${96 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; const tw = g.measureText(txt).width;
  g.fillStyle = "#ffffff"; g.strokeStyle = "#1d1622"; g.lineWidth = 9 * k;
  g.beginPath(); g.moveTo(-40 * k, 70 * k); g.lineTo((tx - bx) * k, (ty - by) * k); g.lineTo(30 * k, 70 * k); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.roundRect(-tw / 2 - 46 * k, -82 * k, tw + 92 * k, 164 * k, 60 * k); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-36 * k, 60 * k); g.lineTo((tx - bx) * k * 0.9, (ty - by) * k * 0.9); g.lineTo(26 * k, 60 * k); g.fill();
  g.fillStyle = "#1d1622"; g.fillText(txt, 0, 6 * k); g.restore();
};
const yearBadge = (txt, p) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 330 * k); g.scale(p, p); g.rotate(-0.04);
  g.font = `900 ${190 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 34 * k; g.strokeStyle = "#1d1622"; g.strokeText(txt, 0, 0); g.fillStyle = "#ffe14a"; g.fillText(txt, 0, 0); g.restore();
};

export function build(E) {
  const { S, T } = E; THREE = E.THREE;
  E.ground(T.sand("#dcb985"), 1600, 0.18);
  S.clouds({ n: 7, z: -130, y: 44 });
  const post = (x, z, text, o = {}) => { const { w = 1.8, h = 2.2, ...so } = o; const g = E.group(null, [x, 0, z]); E.cyl(0.07, 0.07, h, E.mat("#8a6a46"), [0, 0, 0], { parent: g, seg: 8 }); E.label(T.sign(text, so), w, w * 0.375, [0, h + w * 0.18, 0.06], { parent: g }); return g; };

  // ================= ORDU KAMPI (x=0) =================
  S.hills({ z: -90, col: "#b9a46a" });
  const tent = (x, z, s = 1) => { const g = E.group(null, [x, 0, z]); E.cone(1.6 * s, 2.2 * s, E.mat("#efe6cf", { map: T.plaster("#efe6cf") }), [0, 0, 0], { parent: g, seg: 4, rot: [0, Math.PI / 4, 0] }); E.cyl(0.04, 0.04, 2.6 * s, E.mat("#6b4a30"), [0, 0, 0], { parent: g, seg: 6 }); E.box(0.5 * s, 1.1 * s, 0.05, E.mat("#5a4a3a"), [0, 0, 1.14 * s], { parent: g }); return g; };
  tent(-6, -9, 1.2); tent(-2, -11, 1.1); tent(3, -10, 1.25); tent(7.5, -8.5, 1.1); tent(-10, -6, 1);
  S.fence(-12, 12, -5.4, { col: "#8a6a46" });
  S.crate(-4.5, -3.8, 0.8, 0.3); S.crate(-3.7, -4.1, 0.7, 0.1); S.barrel(5.2, -3.6, 0.9); S.sack(4.4, -3.3, 0.8);
  post(-1.8, -4.6, "ABD ORDUSU", { bg: "#2a3a66", fg: "#ffffff", border: "#f2c23a", w: 2.0, h: 1.9 });
  R.board = E.group(null, [-1.3, 0, -0.6]);
  for (const s of [-1, 1]) E.box(0.1, 1.5, 0.1, E.mat("#6b4a30"), [s * 0.8, 0, 0], { parent: R.board });
  E.label(T.sign("PLAN: ÇÖL YOLU", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", size: 110, sub: "TEKSAS → KALİFORNİYA" }), 1.9, 1.15, [0, 2.0, 0.07], { parent: R.board });
  R.board.visible = false;
  R.tally = E.group(null, [-0.9, 0, -1.2]);
  for (const s of [-1, 1]) E.box(0.1, 1.6, 0.1, E.mat("#6b4a30"), [s * 0.75, 0, 0], { parent: R.tally });
  R.tallyN = [0, 5, 11, 17, 23, 29, 33].map((n) => { const m = E.label(T.sign(`${n} DEVE`, { bg: "#23543a", fg: "#ffffff", border: "#f2c23a", size: 150, sub: "TOPLANAN" }), 1.8, 1.0, [0, 2.1, 0.07], { parent: R.tally }); m.visible = false; return m; });
  R.tally21 = E.label(T.sign("21'İ İZMİRLİ!", { bg: "#b8392e", fg: "#ffffff", border: "#f2c23a", size: 130 }), 1.6, 0.5, [0, 2.88, 0.12], { parent: R.tally });
  R.tally.visible = false;
  R.tagAt = E.label(T.sign("AT", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", size: 150 }), 0.7, 0.4, [0, 0, 0]);
  R.tagKatir = E.label(T.sign("KATIR", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", size: 150 }), 0.95, 0.4, [0, 0, 0]);

  // ================= İZMİR LİMANI =================
  const water = T.water("#3a8fc4").clone(); water.needsUpdate = true; water.repeat.set(10, 6);
  const wp = E.plane(90, 50, E.mat("#ffffff", { map: water }), [PORT, 0.03, -27], { rot: [-Math.PI / 2, 0, 0] }); wp.castShadow = false;
  E.box(40, 0.4, 5, E.mat("#9a6a42", { map: T.planks("#9a6a42", 8) }), [PORT, 0, -0.5], { texel: 0.5 });
  for (let x = -18; x <= 18; x += 3) E.cyl(0.18, 0.18, 0.9, E.mat("#5a3a24"), [PORT + x, -0.4, -3.0], { seg: 8 });
  R.ship = S.boat(PORT + 2, -7.5, { col: "#7a3f2a", s: 1.6 });
  S.boat(PORT - 11, -14, { col: "#3f5f8a", s: 1.1 });
  for (let i = 0; i < 5; i++) S.building(PORT - 20 + i * 8.5, -40, { w: 7, d: 5, floors: 2 + (i % 2), wall: ["#f1e3c6", "#f6c8a2", "#cfe0c8", "#f3d6d9", "#d9e3f0"][i], roof: "#c4553f", flatRoof: i % 2 === 0 });
  S.tree(PORT - 14, -36, { type: "cypress", s: 1.2 }); S.tree(PORT + 18, -37, { type: "cypress", s: 1.3 }); S.tree(PORT + 6, -38, { type: "palm", s: 1.1 });
  post(PORT - 3.4, 0.9, "İZMİR", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", w: 1.8, h: 1.7, sub: "LİMAN" });
  S.crate(PORT + 4.5, 0.6, 0.8, 0.2); S.barrel(PORT + 5.6, 1.0, 0.8);

  // ================= ÇÖL (DX) =================
  const dsand = T.sand("#e3a46a").clone(); dsand.needsUpdate = true; dsand.repeat.set(16, 16);
  const dp = E.plane(140, 140, E.mat("#ffffff", { map: dsand }), [DX, 0.02, -20], { rot: [-Math.PI / 2, 0, 0] }); dp.castShadow = false;
  const rock = E.mat("#b8583a"), rock2 = E.mat("#9a4a34");
  for (const [x, z, w, h, d] of [[-30, -55, 22, 14, 12], [12, -62, 30, 18, 14], [40, -50, 16, 10, 10], [-55, -70, 26, 20, 12]]) { const m = E.box(w, h, d, rock, [DX + x, 0, z]); m.castShadow = false; E.box(w * 1.06, 1.2, d * 1.06, rock2, [DX + x, h, z]).castShadow = false; }
  const saguaro = (x, z, s = 1) => { const c = E.mat("#5a8a4a"); E.cyl(0.24 * s, 0.26 * s, 3.2 * s, c, [x, 0, z], { seg: 12 }); E.sphere(0.24 * s, c, [x, 3.2 * s, z]);
    for (const k of [-1, 1]) { E.cyl(0.14 * s, 0.14 * s, 0.6 * s, c, [x + k * 0.45 * s, 1.5 * s, z], { seg: 10, rot: [0, 0, Math.PI / 2], center: true }); E.cyl(0.15 * s, 0.15 * s, 1.0 * s, c, [x + k * 0.72 * s, 1.5 * s, z], { seg: 10 }); E.sphere(0.15 * s, c, [x + k * 0.72 * s, 2.5 * s, z]); } };
  for (const [x, z, s] of [[-9, -9, 1.1], [-3, -14, 1.3], [6, -10, 1.0], [14, -16, 1.4], [-16, -18, 1.2], [21, -9, 0.9], [-22, -8, 1.0], [2, -22, 1.5], [10, -4.5, 0.7], [-12, -4.6, 0.75]]) saguaro(DX + x, z, s);
  for (const [x, z] of [[-5, -4], [4, -3.6], [16, -5], [-18, -5.5]]) S.bush(DX + x, z, 0.55, "#9aa058");
  R.signGo = post(DX + 2.2, -2.6, "KALİFORNİYA →", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", w: 2.4, h: 1.8 });
  R.signBack = post(DX - 2.2, -2.6, "← TEKSAS", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", w: 2.0, h: 1.8 });

  // ================= KARARGÂH OFİSİ (OX) =================
  S.room({ x: OX, w: 8, d: 6, h: 4, wall: T.wallpaper("#c9d7c0", "#b9c9ae", "stripe"), floor: T.planks("#8a5a3a"), floorRep: 0.4, window: true, door: false });
  E.label(T.sign("ORDU KARARGÂHI", { bg: "#2a3a66", fg: "#f4ecd6", border: "#f2c23a", size: 110 }), 2.4, 0.6, [OX + 1.2, 3.15, -2.93]);
  S.frame(OX - 1.6, 2.4, -2.95, { w: 1.3, h: 1.0, kind: "landscape" });
  S.desk(OX, -0.6);
  R.papers = []; for (let i = 0; i < 9; i++) R.papers.push(E.plane(0.32, 0.42, E.mat("#f8f2e2", { side: THREE.DoubleSide }), [OX, 1, 0]));
  R.chest = E.group(null, [OX - 0.55, 0.86, 0.15]); R.chest.scale.setScalar(0.75);
  const cw = E.mat("#8a4a2a", { map: T.planks("#8a4a2a", 4) }), cg = E.mat("#e0b040");
  E.box(1.0, 0.45, 0.6, cw, [0, 0, 0], { parent: R.chest }); E.box(1.04, 0.06, 0.64, cg, [0, 0.2, 0], { parent: R.chest });
  for (let i = 0; i < 10; i++) E.cyl(0.1, 0.1, 0.035, E.mat(i % 2 ? "#e8c24a" : "#d4aa30"), [-0.32 + (i % 5) * 0.16, 0.45, -0.08 + Math.floor(i / 5) * 0.18], { parent: R.chest, seg: 14 });
  R.lid = E.group(R.chest, [0, 0.45, -0.3]);
  E.box(1.02, 0.08, 0.62, cw, [0, 0, 0.31], { parent: R.lid, center: true }); E.box(0.16, 0.14, 0.05, cg, [0, -0.04, 0.62], { parent: R.lid, center: true });
  E.label(T.sign("DEVE BÜTÇESİ", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", size: 110 }), 0.8, 0.22, [0, 0.22, 0.31], { parent: R.chest });

  // ================= AÇIK ARTIRMA (AX) =================
  E.box(14, 3.2, 0.4, E.mat("#b88a5a", { map: T.planks("#b88a5a", 10) }), [AX, 0, -5]);
  for (let x = -7; x <= 7; x += 0.7) E.cone(0.2, 0.4, E.mat("#9a6a42"), [AX + x, 3.2, -5], { seg: 6 });
  E.box(5, 0.5, 3, E.mat("#9a6a42", { map: T.planks("#9a6a42", 6) }), [AX, 0, -2.2]);
  E.label(T.sign("AÇIK ARTIRMA", { bg: "#b8392e", fg: "#ffffff", border: "#f2c23a", size: 130, sub: "ORDU DEVELERİ" }), 2.8, 0.95, [AX, 2.6, -4.7]);
  R.podium = E.group(null, [AX - 1.85, 0.5, -1.2]);
  E.box(0.7, 1.0, 0.5, E.mat("#6b4a30", { map: T.planks("#6b4a30", 4) }), [0, 0, 0], { parent: R.podium });

  // ================= QUARTZSITE (QX) =================
  const qs = T.sand("#d9b07a").clone(); qs.needsUpdate = true; qs.repeat.set(12, 12);
  const qp = E.plane(120, 120, E.mat("#ffffff", { map: qs }), [QX, 0.02, -20], { rot: [-Math.PI / 2, 0, 0] }); qp.castShadow = false;
  const stone = E.mat("#a99a86", { map: T.stone("#a99a86") });
  E.box(4.2, 0.35, 4.2, E.mat("#8a7a66", { map: T.stone("#8a7a66") }), [QX, 0, -3]);
  E.cone(2.25, 4.4, stone, [QX, 0.35, -3], { seg: 4, rot: [0, Math.PI / 4, 0] });
  R.plaque = E.label(T.sign("HACI ALİ", { bg: "#5a4a3a", fg: "#f2d08a", border: "#c08a3a", size: 120, sub: "\"HI JOLLY\" · 1902" }), 1.2, 0.62, [QX, 1.15, -1.66]);
  R.plaque.rotation.x = -0.35;
  E.box(0.95, 0.32, 0.5, E.mat("#8a7a66", { map: T.stone("#8a7a66") }), [QX - 0.1, 4.45, -3]);
  post(QX + 2.35, -0.6, "QUARTZSITE", { bg: "#f4ecd6", fg: "#2b2633", border: "#7a5a1a", w: 1.7, h: 1.5, sub: "ARİZONA" });
  for (const [x, z, s] of [[-7, -9, 1.2], [6, -11, 1.0], [-12, -14, 1.4], [11, -6, 0.8]]) saguaro(QX + x, z, s);

  // ================= HAYVANLAR =================
  R.c = [0, 1, 2, 3, 4].map((i) => makeQuad(E, { kind: "camel", col: ["#c99a5a", "#b9884e", "#d2a868", "#a97a46", "#c4945c"][i], dark: "#8a6236", light: "#e6c896" }));
  R.statue = makeQuad(E, { kind: "camel", col: "#b8683a", dark: "#8a4a2a", light: "#d08a52", s: 0.42, metal: true });
  R.h = [makeQuad(E, { kind: "horse", col: "#8a4a2a", dark: "#4a2a1a", light: "#a8683a" }), makeQuad(E, { kind: "horse", col: "#e8e2d6", dark: "#8a8070", light: "#f4efe4" })];
  R.m = [makeQuad(E, { kind: "mule", col: "#6b5a4e", dark: "#3a302a", light: "#a89a8a" }), makeQuad(E, { kind: "mule", col: "#7a6a5a", dark: "#3a302a", light: "#b8a898" })];

  // ================= KARAKTERLER =================
  E.actor("asker", { skin: "#f2d2b0", shirt: "#2f4a7a", pants: "#6f8fbf", hat: "cap", hatCol: "#2a3a66", buttons: "#f2c23a", belt: "#3a2a20", moustache: "#a0703a", seed: 5 });
  E.actor("haci", { skin: "#d9a878", shirt: "#f4efe4", jacket: "#7a2f3a", pants: "#3a3640", hat: "fez", hatCol: "#b8262e", moustache: "#2a1d18", belt: "#d8a838", seed: 12 });
  E.actor("subay", { skin: "#f2d2b0", shirt: "#f4efe4", jacket: "#2a3a66", tie: "#2b2633", hat: "cap", hatCol: "#2a3a66", buttons: "#f2c23a", beard: "#6a5a4a", moustache: "#6a5a4a", seed: 31, build: "stout" });
  E.actor("tellal", { skin: "#f6dcc0", shirt: "#f4efe4", jacket: "#7a5a3a", tie: "#b8262e", hat: "bowler", hatCol: "#3a3228", moustache: "#5a4a3a", seed: 41 });
  E.actor("al1", { skin: "#efc8a0", shirt: "#c4553f", pants: "#4a4650", hat: "fedora", hatCol: "#6b5a3a", seed: 51 });
  E.actor("al2", { skin: "#e8b890", shirt: "#4a7a5a", jacket: "#3a3a46", hat: "tophat", hatCol: "#2b2633", seed: 61 });
  E.actor("al3", { skin: "#f2d2b0", dress: "#8a5a9a", hat: "beret", hatCol: "#5a3a6a", hair: "bun", hairCol: "#6a3a20", seed: 71 });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => Math.max(0.001, X.back(X.span(f, f0, f0 + n)));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  [...R.c, R.statue, ...R.h, ...R.m].forEach((q) => (q.visible = false));
  R.board.visible = false; R.tally.visible = false; R.tagAt.visible = R.tagKatir.visible = false;
  R.papers.forEach((p) => (p.visible = false)); R.lid.rotation.x = 0; R.tally21.visible = false;
  R.board.rotation.set(0, 0, 0); R.signGo.visible = R.signBack.visible = true;
  const cb = (seed) => (E.blink(f, seed) ? 1 : 0);
  const walkCamel = (q, x, z, dir = 1, o = {}) => setQuad(q, { x, z, ry: dir > 0 ? 0 : Math.PI, ph: x / 1.7 * dir, amp: 0.32, blink: cb(o.seed || 1), tf: f, ...o });

  switch (sh.name) {
    case "cover": {
      setQuad(R.c[0], { x: DX - 0.6, z: 0, ry: -0.9, cap: true, tag: true, open: true, look: 0.6, up: 0.2, headRy: -0.35, headRz: 0.1, tf: f });
      cam = { pos: [DX + 1.3, 2.5, 3.1], look: [DX + 0.15, 2.7, 0.6], fov: 50 };
      dof = { focus: [DX + 0.5, 2.6, 0.6], amount: 5 };
      FXL.push({ kind: "stars", pos: [DX - 0.45, 3.05, 1.2], size: 0.3, t: 0.2 }, { kind: "exclaim", pos: [DX + 0.55, 2.75, 1.3], size: 0.24 });
      overlay = coverTitle(["ORDUYA DEVE", "ALINDI!"], 1); R.signGo.visible = R.signBack.visible = false;
      break;
    }
    case "hook": {
      setQuad(R.c[0], { x: 0.15, z: -0.6, ry: -0.75, tag: f >= 36, look: 0.4, blink: cb(2), headRy: 0.1 * Math.sin(f / 20), tf: f, open: f >= 58 && f < 72 });
      A.push({ id: "asker", pos: [-0.95, 0, 0.7], st: st(5, { face: f < 36 ? "smug" : "happy", arms: "present", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 2, pos: [0.1, 2.0, 8.6], look: [0.05, 1.8, 0], fov: 46 }, { f: 83, pos: [0.05, 1.95, 7.6], look: [0.05, 1.8, 0], fov: 46 }]);
      dof = { focus: [0, 1.5, 0], amount: 3 };
      if (f >= 36) FXL.push({ kind: "sparkle", pos: [0.85, 1.95, 0.3], size: 0.35, t: (f % 30) / 30 });
      if (f >= 36) overlay = nameCard("İZMİR'DEN", "ABD Ordusu için");
      break;
    }
    case "plan": {
      R.board.visible = true;
      A.push({ id: "asker", pos: [0.2, 0, 0.2], st: st(5, { face: f < 110 ? "smug" : "determined", arms: "point", look: -0.6 }), flip: true });
      cam = E.camAt(f, [{ f: 84, pos: [-0.55, 1.8, 6.6], look: [-0.55, 1.6, -0.4], fov: 46 }, { f: 121, pos: [-0.55, 1.8, 6.1], look: [-0.55, 1.65, -0.4], fov: 46 }]);
      dof = { focus: [-0.8, 1.8, -0.5], amount: 3 };
      break;
    }
    case "mules": {
      R.board.visible = true;
      const k = f < 134 ? 0 : f < 142 ? X.easeOut(X.span(f, 134, 142)) * 1.25 : 1.25 * (1 - X.smooth(X.span(f, 146, 156)));
      R.board.rotation.z = X.easeIn(X.span(f, 142, 156)) * 1.45;
      setQuad(R.m[0], { x: 0.45, z: -0.55, ry: 0, kick: k, pitch: -0.12 * Math.sin(X.span(f, 134, 150) * Math.PI), look: -0.6, blink: cb(4), open: f >= 140 && f < 160, tf: f });
      A.push({ id: "asker", pos: [1.95, 0, 0.9], st: st(5, { face: f >= 144 ? "shock" : "neutral", arms: f >= 144 ? "up" : "hang", look: -0.7 }) });
      cam = E.camAt(f, [{ f: 122, pos: [0.15, 1.85, 7.4], look: [0.05, 1.45, -0.4], fov: 48 }, { f: 165, pos: [0.15, 1.85, 7.0], look: [0.05, 1.4, -0.4], fov: 48 }]);
      dof = { focus: [0, 1.3, -0.4], amount: 2 };
      if (f >= 142) shakeCam(cam, 142, 0.05, 8);
      if (f >= 142 && f < 150) { FXL.push({ kind: "burst", pos: [-0.95, 1.1, -0.3], size: 0.5 * pop(142), t: X.span(f, 142, 154) }); }
      if (f >= 155) FXL.push({ kind: "dust", pos: [-1.6, 0.3, -0.5], size: 1.3, t: X.span(f, 155, 170) });
      break;
    }
    case "year": {
      flash = flashIn(166, 5);
      setQuad(R.c[0], { x: PORT + 1.2, y: 0.4, z: -1.0, ry: 0.5, look: 0.5, blink: cb(1), tf: f, tag: true });
      setQuad(R.c[1], { x: PORT - 1.4, y: 0.4, z: -1.6, ry: 0.3, look: 0.3, blink: cb(2), tf: f + 9 });
      walkCamel(R.c[2], PORT - 5.2 + t * 0.03, -1.4, 1, { seed: 3, y: 0.4 });
      A.push({ id: "haci", pos: [PORT + 0.15, 0.4, 0.9], st: st(12, { face: "happy", arms: "wave", look: -0.5, phase: f / 30 }) });
      cam = E.camAt(f, [{ f: 166, pos: [PORT + 0.4, 4.8, 12.5], look: [PORT + 0.3, 2.2, -3], fov: 48 }, { f: 225, pos: [PORT + 0.2, 2.6, 9.0], look: [PORT, 1.9, -2], fov: 48 }]);
      dof = { focus: [PORT, 1.8, -1], amount: 2, range: 10 };
      overlay = yearBadge("1856", pop(168, 8));
      break;
    }
    case "gather": {
      R.tally.visible = true;
      const steps = [238, 246, 254, 262, 270, 278, 284];
      let idx = 0; steps.forEach((ff, i) => { if (f >= ff) idx = i; });
      R.tallyN.forEach((m, i) => (m.visible = i === idx));
      for (let i = 0; i < 4; i++) walkCamel(R.c[i], -5.5 + i * 2.8 + t * 0.03, -3.2, 1, { seed: i + 1 });
      A.push({ id: "asker", pos: [0.55, 0, 0.6], st: st(5, { face: f >= 284 ? "happy" : "think", arms: "holdR", look: -0.4, prop: { kind: "paper", hand: "r" } }) });
      cam = E.camAt(f, [{ f: 226, pos: [-0.2, 2.2, 7.0], look: [-0.3, 1.9, -1.2], fov: 50 }, { f: 315, pos: [-0.3, 2.1, 6.2], look: [-0.35, 1.95, -1.2], fov: 50 }]);
      dof = { focus: [-0.6, 1.9, -1.2], amount: 2 };
      if (f >= 284) FXL.push({ kind: "check", pos: [-0.1, 2.9, -1.1], size: 0.35 * pop(284) });
      break;
    }
    case "izmirli": {
      R.tally.visible = true; R.tallyN.forEach((m, i) => (m.visible = i === 6));
      R.tally21.visible = f >= 334; R.tally21.scale.setScalar(f >= 334 ? pop(334) : 1);
      setQuad(R.c[0], { x: 0.0, z: -2.0, ry: -1.05, tag: true, look: -0.3, up: 0.4, blink: cb(1), open: f >= 338, headRy: 0.25, tf: f });
      cam = E.camAt(f, [{ f: 316, pos: [-0.35, 2.3, 5.4], look: [-0.4, 2.25, -1.2], fov: 48 }, { f: 357, pos: [-0.4, 2.3, 4.9], look: [-0.45, 2.25, -1.2], fov: 48 }]);
      dof = { focus: [-1.2, 1.8, -1], amount: 3 };
      if (f >= 338) FXL.push({ kind: "stars", pos: [0.55, 3.15, -1.2], size: 0.4, t: ((f - 338) % 40) / 40 });
      break;
    }
    case "haci": {
      const x = -3.0 + t * 0.028;
      walkCamel(R.c[0], x - 1.9, -0.6, 1, { seed: 1, tag: true });
      A.push({ id: "haci", pos: [x + 0.35, 0, 0.5], st: st(12, { face: f >= 410 ? "happy" : "smug", arms: "hang", legs: "walk", phase: x / 0.9, look: -0.3 }) });
      cam = { pos: [x - 0.3, 1.8, 6.0 - t * 0.005], look: [x - 0.4, 1.6, 0], fov: 48 };
      dof = { focus: [x, 1.6, 0.4], amount: 3 };
      if (f >= 410) overlay = nameCard("Hacı Ali", "İzmirli deveci");
      break;
    }
    case "haycoli": {
      A.push({ id: "asker", pos: [-0.75, 0, 0.3], st: st(5, { face: f >= 480 ? "happy" : "talk", arms: f >= 480 ? "wave" : "hang", talk: E.talk(f, 444, 506), look: 0.7, phase: f / 30 }) });
      A.push({ id: "haci", pos: [0.8, 0, 0.1], st: st(12, { face: f >= 500 ? "laugh" : "think", arms: f >= 500 ? "shrug" : "chin", look: -0.7 }) });
      setQuad(R.c[1], { x: 2.6, z: -2.6, ry: -0.6, look: -0.5, blink: cb(3), tf: f });
      cam = E.camAt(f, [{ f: 441, pos: [0.05, 1.7, 4.8], look: [0.05, 1.5, 0], fov: 47 }, { f: 522, pos: [0.05, 1.7, 4.4], look: [0.05, 1.5, 0], fov: 47 }]);
      dof = { focus: [0, 1.5, 0.2], amount: 4 };
      if (f >= 480) overlay = bubble("Hay Coli!", pop(480, 7), 330, 560, 360, 760);
      break;
    }
    case "go": case "back": {
      flash = sh.name === "back" ? flashIn(556, 4) * 0.7 : flashIn(523, 5);
      const dir = sh.name === "go" ? 1 : -1, x0 = DX + (dir > 0 ? -2.6 : 2.6) + dir * t * 0.06;
      R.signGo.visible = dir > 0; R.signBack.visible = dir < 0;
      A.push({ id: "haci", pos: [x0 + dir * 1.0, 0, 0.3], st: st(12, { face: "happy", arms: "hang", legs: "walk", phase: x0 / 0.9, look: dir * 0.6 }), flip: dir < 0 });
      for (let i = 0; i < 3; i++) walkCamel(R.c[i], x0 - dir * (1.4 + i * 2.6), -0.6 - i * 0.15, dir, { seed: i + 1 });
      cam = { pos: [x0 - dir * 0.5, 2.3, 8.8], look: [x0 - dir * 0.6, 1.7, -0.5], fov: 50 };
      dof = { focus: [x0 - dir * 2.5, 1.6, 0], amount: 2, range: 8 };
      FXL.push({ kind: "dust", pos: [x0 - dir * 4.0, 0.3, 0.2], size: 0.8, t: (f % 18) / 18 });
      break;
    }
    case "horses": case "panic": {
      const panic = sh.name === "panic";
      const lookUp = panic ? X.smooth(X.span(f, 663, 670)) : 0;
      const rear = panic ? X.smooth(X.span(f, 679, 687)) * (1 - X.smooth(X.span(f, 690, 697))) : 0;
      const turn = panic ? X.smooth(X.span(f, 689, 697)) : 0;
      const run = panic ? Math.max(0, f - 697) : 0;
      const eq = [[R.h[0], 0.9, -0.4, 1], [R.m[0], 2.3, -1.6, 2], [R.h[1], 3.4, -0.2, 3], [R.m[1], 4.6, -1.4, 4]];
      eq.forEach(([q, x, z, s], i) => {
        const graze = !panic || f < 663 ? 0.55 + 0.08 * Math.sin((f + s * 13) / 14) : 0.55 * (1 - lookUp);
        setQuad(q, { x: x + run * (0.16 + i * 0.012), z, ry: Math.PI * (1 - turn), headRz: -graze, pitch: rear * 0.42, front: rear * 0.9, ph: run > 0 ? f / 9 + s * 0.2 : 0, amp: run > 0 ? 0.55 : 0, look: 0.3, up: panic && f >= 668 ? 0.6 : 0, blink: panic && f >= 668 ? 0 : cb(s + 4), open: panic && f >= 679, tf: f });
      });
      R.tagAt.visible = !panic && f >= 612; R.tagKatir.visible = !panic && f >= 629;
      R.tagAt.position.set(0.9, 2.7, -0.4); R.tagKatir.position.set(2.3, 2.75, -1.6);
      R.tagAt.scale.setScalar(pop(612)); R.tagKatir.scale.setScalar(pop(629));
      if (panic) {
        const cx = -3.6 + 1.6 * X.easeOut(X.span(f, 648, 664));
        setQuad(R.c[0], { x: cx, z: -0.6, ry: 0, ph: f < 664 ? cx / 1.7 : 0, amp: f < 664 ? 0.32 : 0, blink: cb(1), look: 0.6, open: f >= 698 && f < 712, tf: f, tag: true });
        if (f >= 670 && f < 700) for (const [x, z] of [[0.9, -0.4], [2.3, -1.6], [3.4, -0.2], [4.6, -1.4]]) FXL.push({ kind: "exclaim", pos: [x + 0.4, 3.0, z], size: 0.28 * pop(670) });
        if (f >= 698) { FXL.push({ kind: "question", pos: [cx + 1.1, 3.25, -0.4], size: 0.35 * pop(698) }); FXL.push({ kind: "dust", pos: [3.8 + run * 0.15, 0.4, -0.6], size: 1.4, t: ((f - 698) % 20) / 20 }); }
      }
      cam = panic ? E.camAt(f, [{ f: 648, pos: [1.1, 2.5, 9.6], look: [1.1, 1.7, -0.8], fov: 52 }, { f: 727, pos: [1.6, 2.4, 9.2], look: [1.6, 1.7, -0.8], fov: 52 }])
        : E.camAt(f, [{ f: 584, pos: [2.75, 2.2, 9.2], look: [2.7, 1.6, -0.8], fov: 50 }, { f: 647, pos: [2.7, 2.15, 8.6], look: [2.7, 1.6, -0.8], fov: 50 }]);
      if (panic && f >= 679) shakeCam(cam, 680, 0.04, 10);
      dof = { focus: [2, 1.5, -0.8], amount: 2, range: 6 };
      break;
    }
    case "country": {
      light = "interior"; flash = flashIn(728, 4) * 0.5;
      R.papers.forEach((p, i) => {
        p.visible = true; const a = f / 9 + i * 0.7, r = 0.45 + (i % 3) * 0.25;
        p.position.set(OX - 0.95 + Math.cos(a) * r, 1.4 + 0.5 * Math.sin(f / 7 + i) + (i % 3) * 0.25, 0.4 + Math.sin(a) * 0.35);
        p.rotation.set(f / 6 + i, f / 8 + i * 2, f / 11);
      });
      A.push({ id: "subay", pos: [OX + 0.45, 0, -1.3], st: st(31, { face: f >= 746 ? "scared" : "nervous", arms: f >= 746 ? "up" : "facepalm", sweat: 1, look: 0.2 }) });
      cam = E.camAt(f, [{ f: 728, pos: [OX + 0.1, 1.8, 4.6], look: [OX, 1.5, -0.6], fov: 48 }, { f: 776, pos: [OX + 0.1, 1.7, 3.9], look: [OX, 1.5, -0.6], fov: 48 }]);
      shakeCam(cam, 746, 0.02, 20);
      dof = { focus: [OX, 1.5, -0.6], amount: 3 };
      FXL.push({ kind: "lines", pos: [OX, 1.9, -0.5], size: 1.0, t: (f % 20) / 20 });
      break;
    }
    case "money": {
      light = "interior";
      const c = X.smooth(X.span(f, 782, 790));
      R.lid.rotation.x = -1.0 * (1 - c);
      const ua = 125 - 105 * c, la = 15 - 75 * c;
      A.push({ id: "subay", pos: [OX - 0.55, 0, -1.05], st: st(31, { face: f >= 790 ? "sad" : "determined", arms: [[ua, la], [ua, la]], look: 0, sweat: f >= 790 ? 1 : 0 }) });
      cam = E.camAt(f, [{ f: 777, pos: [OX - 0.45, 3.4, 3.7], look: [OX - 0.55, 1.4, -0.4], fov: 46 }, { f: 810, pos: [OX - 0.5, 3.35, 3.3], look: [OX - 0.55, 1.4, -0.4], fov: 46 }]);
      dof = { focus: [OX, 1.2, 0.2], amount: 3 };
      if (f >= 790) { shakeCam(cam, 790, 0.04, 8); overlay = stamp("ÖDENEK YOK", 1 + 0.15 * (1 - X.easeOut(X.span(f, 790, 796)))); }
      if (f < 790) FXL.push({ kind: "sparkle", pos: [OX - 0.55, 1.4, 0.3], size: 0.3, t: (f % 30) / 30 });
      break;
    }
    case "auction": {
      flash = flashIn(811, 5) * 0.6;
      setQuad(R.c[0], { x: AX + 0.2, y: 0.5, z: -2.4, ry: -0.6, look: 0.4, up: 0.2, blink: f >= 857 ? 0 : cb(1), open: f >= 857, tf: f, tag: true });
      A.push({ id: "tellal", pos: [AX - 1.85, 0.5, -0.9], st: st(41, { face: f >= 857 ? "laugh" : "talk", arms: f >= 857 ? [[100, 72], [100, 72]] : "point", talk: f < 857 ? E.talk(f, 814, 856) : 0, look: 0.6 }) });
      const b1 = f >= 836, b2 = f >= 846;
      A.push({ id: "al1", pos: [AX - 0.75, 0, 1.2], st: st(51, { face: b1 ? "determined" : "think", arms: b1 ? [[10, 4], [100, 72]] : "hang", look: -0.2 }) });
      A.push({ id: "al2", pos: [AX + 0.35, 0, 1.6], st: st(61, { face: b2 ? "smug" : "neutral", arms: b2 ? [[10, 4], [100, 72]] : "hang", look: 0.1 }) });
      A.push({ id: "al3", pos: [AX + 1.5, 0, 1.25], st: st(71, { face: f >= 857 ? "wow" : "happy", arms: "hang", look: -0.3 }) });
      cam = E.camAt(f, [{ f: 811, pos: [AX - 0.2, 2.6, 8.8], look: [AX - 0.2, 2.1, -1.2], fov: 50 }, { f: 882, pos: [AX - 0.2, 2.5, 8.1], look: [AX - 0.2, 2.1, -1.2], fov: 50 }]);
      dof = { focus: [AX, 1.8, -0.5], amount: 2 };
      if (f >= 857) { shakeCam(cam, 858, 0.04, 8); overlay = stamp("SATILDI!", 1 + 0.15 * (1 - X.easeOut(X.span(f, 857, 863)))); }
      if (f >= 836 && f < 857) FXL.push({ kind: "money", pos: [AX + 0.4, 3.0, -2.0], size: 0.35, t: ((f - 836) % 20) / 20 });
      break;
    }
    case "pyramid": case "grave": case "twist": {
      light = sh.name === "twist" ? ["day", "golden", 0.6] : ["day", "golden", 0.3];
      if (sh.name === "pyramid") flash = flashIn(883, 6);
      setQuad(R.statue, { x: QX - 0.16, y: 4.77, z: -3, ry: 0.5, look: 0.3, tf: 0 });
      if (sh.name === "pyramid") {
        cam = E.camAt(f, [{ f: 883, pos: [QX + 0.3, 3.4, 13.5], look: [QX, 2.7, -3], fov: 50 }, { f: 964, pos: [QX + 0.2, 2.9, 11.5], look: [QX, 2.6, -3], fov: 50 }]);
        dof = { focus: [QX, 2.5, -3], amount: 1 };
      } else if (sh.name === "grave") {
        cam = E.camAt(f, [{ f: 965, pos: [QX + 0.25, 1.45, 1.6], look: [QX, 1.1, -2], fov: 44 }, { f: 1015, pos: [QX + 0.15, 1.4, 1.2], look: [QX, 1.12, -2], fov: 44 }]);
        dof = { focus: [QX, 1.15, -1.9], amount: 5 };
        FXL.push({ kind: "sparkle", pos: [QX + 0.55, 1.5, -1.6], size: 0.25, t: (f % 36) / 36 });
      } else {
        cam = E.camAt(f, [{ f: 1016, pos: [QX + 0.2, 1.6, 4.0], look: [QX, 1.6, -3], fov: 46 }, { f: 1060, pos: [QX + 0.35, 4.6, 2.6], look: [QX, 5.1, -3], fov: 44 }, { f: 1122, pos: [QX + 0.3, 4.9, 1.9], look: [QX, 5.15, -3], fov: 42 }]);
        dof = { focus: [QX, 5.0, -3], amount: 3 };
        if (f >= 1084) FXL.push({ kind: "stars", pos: [QX + 0.55, 5.75, -2.7], size: 0.32, t: ((f - 1084) % 40) / 40 });
        if (f >= 1084) shakeCam(cam, 1086, 0.02, 6);
        fade = 1 - X.span(f, 1110, 1122) * 0.5;
      }
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
