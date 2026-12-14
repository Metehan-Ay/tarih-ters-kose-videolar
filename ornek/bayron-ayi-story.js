// Köpek Yasak, Ayı Serbest (Lord Byron, Trinity Koleji, 1807) — cizgi-short (~39,5 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [62, "enter"], [122, "year"], [199, "rule"], [262, "board"], [326, "byron"],
  [420, "sign"], [451, "peki"], [487, "nobody"], [533, "fair"], [631, "room"], [686, "write"], [751, "letter"],
  [871, "deans"], [958, "answer"], [1006, "member"], [1104, "exam"]];
const END = 1185;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const RX = 100, HX = 130, EX = 160, FX = 300; // Byron'ın odası, yönetim salonu, sınav salonu, panayır
let R = {}, THREE, TT;

// ---------- AYI (dik duran çizgi film ayısı, +z'ye bakar) ----------
function makeBear(E, s = 0.9) {
  const fur = E.mat("#8a5a36"), furD = E.mat("#5e3c24"), furL = E.mat("#d9b48a"), ink = E.mat("#1d1622"), white = E.mat("#ffffff");
  const root = E.group(null); const sc = E.group(root); sc.scale.setScalar(s);
  const b = E.group(sc);
  E.sphere(0.45, fur, [0, 0.98, 0], { parent: b, scale: [1.0, 1.22, 0.88] });
  E.sphere(0.33, furL, [0, 0.9, 0.2], { parent: b, scale: [0.95, 1.1, 0.62] });
  const legs = [-1, 1].map((x) => {
    const p = E.group(b, [x * 0.21, 0.55, 0]);
    E.cyl(0.15, 0.13, 0.45, fur, [0, -0.45, 0], { parent: p, seg: 12 });
    E.sphere(0.15, furD, [0, -0.46, 0.06], { parent: p, scale: [1.0, 0.55, 1.35] });
    return p;
  });
  const arms = [-1, 1].map((x) => {
    const p = E.group(b, [x * 0.4, 1.32, 0]);
    E.cyl(0.11, 0.12, 0.5, fur, [0, -0.5, 0], { parent: p, seg: 10 });
    E.sphere(0.13, furD, [0, -0.55, 0.02], { parent: p, scale: [1, 0.9, 1] });
    return p;
  });
  const pen = E.group(arms[1], [0, -0.58, 0.1]);
  E.cyl(0.012, 0.012, 0.32, E.mat("#f4efe4"), [0, 0, 0], { parent: pen, seg: 6, center: true, rot: [0.5, 0, 0] });
  E.box(0.03, 0.14, 0.006, E.mat("#ffffff"), [0, 0.15, -0.08], { parent: pen, center: true, rot: [0.5, 0, 0] });
  pen.visible = false;
  const head = E.group(b, [0, 1.72, 0]);
  E.sphere(0.34, fur, [0, 0, 0], { parent: head, scale: [1, 0.95, 0.95] });
  for (const x of [-1, 1]) { E.sphere(0.11, fur, [x * 0.25, 0.25, -0.03], { parent: head }); E.sphere(0.06, furL, [x * 0.25, 0.25, 0.04], { parent: head, scale: [1, 1, 0.5] }); }
  E.sphere(0.15, furL, [0, -0.09, 0.27], { parent: head, scale: [1.15, 0.8, 0.8] });
  E.sphere(0.055, ink, [0, -0.03, 0.39], { parent: head, scale: [1.2, 0.85, 0.8] });
  const mouth = E.box(0.09, 0.012, 0.01, ink, [0, -0.15, 0.385], { parent: head, center: true });
  const open = E.sphere(0.06, E.mat("#8a2a36"), [0, -0.16, 0.36], { parent: head, scale: [1.1, 0.7, 0.5] });
  // gözler kafa küresinin YÜZEYİNDE
  const eyes = [-1, 1].map((x) => {
    const e = E.group(head, [x * 0.118, 0.098, 0.285]);
    E.sphere(0.072, white, [0, 0, 0], { parent: e });
    const pu = E.sphere(0.038, ink, [x * -0.008, 0.004, 0.055], { parent: e, scale: [0.85, 1.15, 0.7] });
    const lid = E.sphere(0.078, fur, [0, 0, 0], { parent: e }); lid.visible = false;
    return { pu, lid };
  });
  // kep (mortarboard)
  const cap = E.group(head, [0, 0.27, 0]);
  E.cyl(0.2, 0.22, 0.1, ink, [0, 0, 0], { parent: cap, seg: 16 });
  E.box(0.56, 0.03, 0.56, ink, [0, 0.1, 0], { parent: cap, rot: [0, Math.PI / 4, 0] });
  E.sphere(0.03, E.mat("#f2c23a"), [0, 0.14, 0], { parent: cap });
  E.cyl(0.012, 0.012, 0.22, E.mat("#f2c23a"), [0.22, -0.08, 0.22], { parent: cap, seg: 6 });
  E.box(0.04, 0.012, 0.32, E.mat("#f2c23a"), [0.11, 0.135, 0.11], { parent: cap, center: true, rot: [0, Math.PI / 4, 0] });
  cap.visible = false;
  root.userData = { b, legs, arms, head, eyes, mouth, open, cap, pen };
  root.visible = false;
  return root;
}
/** o: {x,y,z,ry, ph, amp, sit, arms:[[raiseL,fwdL],[raiseR,fwdR]] (radyan), blink, open, headRy, headRz, cap, capDrop, pen, lean} */
function setBear(q, o) {
  const u = q.userData; q.visible = true;
  q.position.set(o.x, o.y || 0, o.z || 0); q.rotation.set(0, o.ry || 0, 0);
  const amp = o.amp ?? 0, ph = (o.ph || 0) * Math.PI * 2;
  u.b.position.set(0, 0, 0); u.b.rotation.set(o.lean || 0, 0, 0);
  if (o.sit) { u.b.position.y = -0.42; u.legs.forEach((l) => l.rotation.set(-1.45, 0, 0)); }
  else { u.legs.forEach((l, i) => l.rotation.set(amp * Math.sin(ph + i * Math.PI), 0, 0)); u.b.position.y = amp > 0 ? 0.03 * Math.abs(Math.sin(ph)) : 0; }
  const A = o.arms || [[0.15, amp * 0.6 * Math.sin(ph + Math.PI)], [0.15, amp * 0.6 * Math.sin(ph)]];
  u.arms[0].rotation.set(-A[0][1], 0, -A[0][0]);
  u.arms[1].rotation.set(-A[1][1], 0, A[1][0]);
  u.head.rotation.set(0, o.headRy || 0, o.headRz || 0);
  const closed = !!o.blink;
  u.eyes.forEach(({ pu, lid }) => { lid.visible = closed; pu.visible = !closed; });
  u.open.visible = !!o.open; u.mouth.visible = !o.open;
  u.cap.visible = !!o.cap; u.cap.position.y = 0.27 + (o.capDrop || 0);
  u.pen.visible = !!o.pen;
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
const badge = (txt, p, y = 330, col = "#ffe14a", size = 170) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, y * k); g.scale(p, p); g.rotate(-0.04);
  g.font = `900 ${size * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = size * 0.19 * k; g.strokeStyle = "#1d1622"; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
// mektup (2D, el yazısı havasında)
const letterOv = (n, hp) => (g, w, h) => {
  const k = w / 1080;
  g.save(); g.translate(w / 2, h * 0.43); g.rotate(-0.03);
  g.fillStyle = "rgba(29,22,34,.35)"; g.fillRect(-400 * k + 14 * k, -470 * k + 18 * k, 800 * k, 940 * k);
  g.fillStyle = "#f6ecd2"; g.fillRect(-400 * k, -470 * k, 800 * k, 940 * k);
  g.strokeStyle = "#c9b48a"; g.lineWidth = 3 * k; g.strokeRect(-370 * k, -440 * k, 740 * k, 880 * k);
  g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillStyle = "#3a2a4a";
  g.font = `italic 700 ${40 * k}px CizgiFont, Nunito, sans-serif`;
  g.fillText("Trinity Koleji, 26 Ekim 1807", -330 * k, -360 * k);
  g.font = `italic 800 ${54 * k}px CizgiFont, Nunito, sans-serif`;
  g.fillText("Sevgili dostum,", -330 * k, -250 * k);
  const L = ["Yeni bir dostum var,", "dünyanın en iyisi:", "evcil bir ayı!"];
  g.font = `italic 900 ${66 * k}px CizgiFont, Nunito, sans-serif`;
  L.forEach((t, i) => { if (i < n) g.fillText(t, -330 * k, (-120 + i * 120) * k); });
  if (n >= 3) {
    g.strokeStyle = "#c0261e"; g.lineWidth = 8 * k; g.beginPath(); g.moveTo(-330 * k, 140 * k); g.lineTo(130 * k, 140 * k); g.stroke();
    g.font = `italic 800 ${50 * k}px CizgiFont, Nunito, sans-serif`; g.fillText("— Byron", 60 * k, 330 * k);
  }
  if (hp > 0) { // kalp
    g.save(); g.translate(250 * k, 70 * k); g.scale(hp, hp); g.fillStyle = "#e0405a";
    g.beginPath(); g.moveTo(0, 30 * k); g.bezierCurveTo(-80 * k, -30 * k, -40 * k, -90 * k, 0, -45 * k); g.bezierCurveTo(40 * k, -90 * k, 80 * k, -30 * k, 0, 30 * k); g.fill(); g.restore();
  }
  g.restore();
};

export function build(E) {
  const { S, T } = E; THREE = E.THREE; TT = T;
  E.ground(T.grass("#78ad55"), 1600, 0.2, [0, -0.03, 0]);
  S.clouds({ n: 7, z: -130, y: 44 });
  const stoneC = "#d8c7a0", stoneM = E.mat(stoneC, { map: T.stone(stoneC) });

  // ================= KOLEJ AVLUSU (x=0) =================
  for (const x of [-2.6, 2.6]) {
    E.box(2.0, 9, 3, stoneM, [x, 0, -6]);
    for (const dx of [-0.7, 0, 0.7]) E.box(0.45, 0.6, 3, stoneM, [x + dx, 9, -6]);
  }
  E.box(3.2, 3.5, 3, stoneM, [0, 5.5, -6]);
  E.label(T.sign("TRINITY", { bg: "#2f3a5a", fg: "#f2c23a", border: "#f2c23a", size: 120 }), 2.2, 0.55, [0, 6.6, -4.48]);
  E.box(3.2, 0.04, 3, E.mat("#bdae8c", { map: T.cobble("#bdae8c") }), [0, 0, -6]);
  E.box(2.6, 0.03, 30, E.mat("#cdbf9f", { map: T.cobble("#cdbf9f") }), [0, 0, 6]);
  // kapının arkasındaki sokak
  S.building(-4, -16, { w: 8, floors: 3, wall: "#c9a682", roof: "#5a4a4a" }); S.building(5, -16, { w: 9, floors: 3, wall: "#b98a6a", roof: "#4a4a5a" });
  // avlu binaları
  for (const x of [-11, 11]) E.box(14, 8, 3, stoneM, [x, 0, -5.8]);
  for (const x of [-15.5, -12, -8.5, 8.5, 12, 15.5]) for (const y of [1.4, 4.6]) E.box(1.1, 1.8, 0.1, E.mat("#4a5a7a"), [x, y, -4.28]);
  E.box(3, 10, 30, stoneM, [-9, 0, 8]); E.box(3, 10, 30, stoneM, [9, 0, 8]);
  for (const z of [-2, 2, 6, 10]) for (const y of [1.4, 4.6]) { E.box(0.1, 1.8, 1.1, E.mat("#4a5a7a"), [-7.48, y, z]); E.box(0.1, 1.8, 1.1, E.mat("#4a5a7a"), [7.48, y, z]); }
  S.tree(-5.5, -2.5, { type: "round", s: 0.9 }); S.tree(5.8, 0.5, { type: "round", s: 1.0 });
  R.bench = S.bench(-3, 1.5, 0);
  R.signG = E.group(null, [2.4, 0, -3.6]);
  E.cyl(0.07, 0.07, 2.2, E.mat("#6b4a30"), [0, 0, 0], { parent: R.signG, seg: 8 });
  E.label(T.sign("KÖPEK YASAK", { bg: "#fbf3e6", fg: "#b8262e", border: "#b8262e", size: 110, sub: "KOLEJ KURALI" }), 1.7, 0.64, [0, 2.5, 0.06], { parent: R.signG });
  S.hills({ z: -100, col: "#7fae5f" });

  // ================= BYRON'IN ODASI (RX) =================
  S.room({ x: RX, w: 9, d: 6, h: 3.8, wall: T.wallpaper("#5a7a5a", "#4d6c4f", "stripe"), floor: T.planks("#7a4a2a"), floorRep: 0.4, window: true, door: false });
  const fp = E.group(null, [RX - 1.2, 0, -2.75]);
  E.box(1.9, 1.5, 0.5, E.mat("#bdae96", { map: T.stone("#bdae96") }), [0, 0, 0], { parent: fp });
  E.box(2.2, 0.12, 0.65, E.mat("#8a5a36"), [0, 1.5, 0], { parent: fp });
  E.plane(1.0, 0.85, E.flat("#1d1418"), [0, 0.5, 0.26], { parent: fp, noShadow: true });
  R.fire = E.sphere(0.22, E.mat("#ffb03a", { emissive: "#ff8a1a", glow: 1.6 }), [0, 0.22, 0.2], { parent: fp, scale: [1.3, 1.0, 0.5] });
  const fl = new THREE.PointLight(0xffa050, 6, 6, 2); fl.position.set(0, 0.6, 0.8); fp.add(fl);
  S.frame(RX - 1.2, 2.5, -2.97, { w: 0.9, h: 0.7, kind: "landscape" });
  S.rug(RX - 0.8, -0.8, 3.2, 2.2, "#7a2a3a");
  R.armchair = S.chair(RX + 0.8, -1.4, { col: "#8a2a2a" });
  S.shelf(RX + 3.4, -2.75, { seed: 7 });
  R.desk = S.desk(RX + 2.6, -1.8, { col: "#5a3a24" });
  S.chair(RX + 2.3, -2.45, { col: "#5a3a24" });
  E.cyl(0.04, 0.05, 0.22, E.mat("#f4efe4"), [RX + 1.85, 0.95, -1.6], { seg: 8 });
  R.flame = E.sphere(0.04, E.mat("#ffd25a", { emissive: "#ffb21a", glow: 2 }), [RX + 1.85, 1.21, -1.6], { scale: [0.8, 1.4, 0.8] });
  R.deskPaper = S.paper(RX + 2.5, 0.96, -1.5, T.newspaper("", { paper: "#f6ecd2" }), { w: 0.5, h: 0.36, rot: [-Math.PI / 2, 0, 0.1] });
  S.hangLamp(RX, 3.8, -0.4, { col: "#3f6a5a", i: 4 });

  // ================= YÖNETİM SALONU (HX) =================
  S.room({ x: HX, w: 8, d: 6, h: 4, wall: T.wallpaper("#8a4a3a", "#7a3e32", "diamond"), floor: T.planks("#6b4428"), floorRep: 0.4, window: false, door: false });
  E.label(T.sign("KOLEJ KURALLARI", { bg: "#2f3a5a", fg: "#f2c23a", border: "#f2c23a", size: 100, sub: "TRINITY · 1807" }), 2.0, 0.6, [HX + 1.6, 3.0, -2.95]);
  R.board = E.label(T.sign("KÖPEK YASAK", { bg: "#fbf3e6", fg: "#2b2633", border: "#7a5a1a", size: 110, sub: "ÖĞRENCİLER KÖPEK BESLEYEMEZ" }), 1.5, 0.8, [HX - 1.6, 2.4, -2.95]);
  S.frame(HX + 0.3, 2.6, -2.97, { w: 0.8, h: 1.0, kind: "portrait" });
  S.table(HX + 0.4, -0.9, { w: 3, d: 1.0, cloth: "#2f3a5a" });
  S.rug(HX, 0.8, 4, 2.6, "#6a2a3a");
  S.hangLamp(HX, 4, 0.3, { col: "#7a5a2a", i: 5 });

  // ================= SINAV SALONU (EX) =================
  S.room({ x: EX, w: 9, d: 8, h: 4.2, wall: T.wallpaper("#d9c9a6", "#cdbb94", "stripe"), floor: T.planks("#8a5a3a"), floorRep: 0.4, window: true, door: false });
  E.label(T.sign("HOCALIK SINAVI", { bg: "#2f4a3a", fg: "#f4f0e0", border: "#c9a24a", size: 110, sub: "TRINITY KOLEJİ · 1807" }), 2.4, 0.8, [EX, 3.0, -3.95]);
  for (const [x, z] of [[-1.15, -2.6], [1.15, -2.6], [0, -0.55]]) S.table(EX + x, z, { w: 1.1, d: 0.6, h: 0.8, col: "#7a4a2a" });
  S.paper(EX, 0.81, -0.5, T.newspaper("", { paper: "#fbf6ea" }), { w: 0.36, h: 0.26, rot: [-Math.PI / 2, 0, 0.15] });
  for (const x of [-1.15, 1.15]) S.paper(EX + x, 0.81, -2.55, T.newspaper("", { paper: "#fbf6ea" }), { w: 0.32, h: 0.24, rot: [-Math.PI / 2, 0, 0] });
  S.hangLamp(EX, 4.2, -1, { col: "#3f5a7a", i: 5 });

  // ================= PANAYIR (FX) =================
  const dirt = T.dirt("#c4a574").clone(); dirt.needsUpdate = true; dirt.repeat.set(10, 10);
  E.box(40, 0.04, 30, E.mat("#ffffff", { map: dirt }), [FX, -0.02, -4]);
  [[-4, -7, "#c0392b"], [0.5, -9, "#2f6fb0"], [5, -7.5, "#e0a020"], [-8, -11, "#3f8a4a"], [9, -11, "#8a3a8a"]].forEach(([x, z, c]) => {
    E.cyl(1.8, 1.8, 2.2, E.mat(c), [FX + x, 0, z], { seg: 12 });
    E.cone(2.1, 1.7, E.mat("#fbf3e6"), [FX + x, 2.2, z], { seg: 12 });
    E.sphere(0.12, E.mat("#f2c23a"), [FX + x, 3.95, z]);
  });
  for (let i = 0; i < 14; i++) E.cone(0.14, 0.26, E.mat(["#c0392b", "#f2c23a", "#2f6fb0"][i % 3]), [FX - 2.6 + i * 0.4, 2.85 - 0.12 * Math.sin((i / 13) * Math.PI), -2.4], { seg: 3, rot: [Math.PI, 0, 0] });
  for (const x of [-2.8, 2.8]) E.cyl(0.06, 0.06, 3.1, E.mat("#6b4a30"), [FX + x, 0, -2.4], { seg: 8 });
  S.counter(FX + 0.5, -1.7, { w: 2.2, col: "#8a5a36" });
  E.label(T.sign("PANAYIR", { bg: "#c0392b", fg: "#ffffff", border: "#f2c23a", size: 130 }), 1.8, 0.5, [FX, 3.2, -2.35]);
  S.barrel(FX + 2.2, -2.6); S.crate(FX - 2.2, -2.8, 0.8, 0.3);
  S.tree(FX - 12, -14, { type: "round", s: 1.3 }); S.tree(FX + 13, -15, { type: "round", s: 1.2 });
  S.hills({ z: -70, col: "#8fbf62", seed: 3 });

  // ================= KARAKTERLER =================
  R.bear = makeBear(E);
  E.actor("byron", { skin: "#f6dcc0", shirt: "#f4efe4", jacket: "#2a2f4a", tie: "#f4efe4", pants: "#d9cbb3", hair: "part", hairCol: "#2b1d16", seed: 5 });
  E.actor("dekan", { skin: "#f2d2b0", shirt: "#f4efe4", jacket: "#1d1a22", tie: "#f4efe4", hair: "short", hairCol: "#bdbdc4", glasses: true, beard: "#cfcfd6", seed: 12, build: "stout" });
  E.actor("kahya", { skin: "#efc8a0", shirt: "#f4efe4", jacket: "#5a2a3a", hat: "tophat", hatCol: "#2b2633", moustache: "#6a4a30", seed: 21 });
  E.actor("satici", { skin: "#e8b890", shirt: "#b8262e", apron: "#fbf3e6", hat: "cap", hatCol: "#3a5a3a", beard: "#6a4a30", seed: 27 });
  E.actor("ogr1", { skin: "#f6dcc0", shirt: "#f4efe4", jacket: "#1d1a22", hair: "short", hairCol: "#7a4a2a", seed: 31 });
  E.actor("ogr2", { skin: "#e8c4a0", shirt: "#f4efe4", jacket: "#1d1a22", hair: "spiky", hairCol: "#c9a04a", seed: 37 });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => Math.max(0.001, X.back(X.span(f, f0, f0 + n)));
  const bb = () => (E.blink(f, 2) ? 1 : 0);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, fade = 1;
  R.bear.visible = false; R.signG.scale.setScalar(1);
  R.fire.scale.set(1.3 * (1 + 0.12 * Math.sin(f / 2.3)), 1.0 * (1 + 0.18 * Math.sin(f / 1.7)), 0.5);
  R.flame.scale.set(0.8, 1.4 * (1 + 0.15 * Math.sin(f / 1.9)), 0.8);
  const bear = (o) => setBear(R.bear, { blink: bb(), ...o });
  const PRESENT = [[0.9, 0.7], [0.9, 0.7]], HANG = [[0.12, 0], [0.12, 0]];

  switch (sh.name) {
    case "cover": {
      bear({ x: 0.9, z: -2.4, ry: 0.15, cap: true, open: true, blink: 0, arms: [[1.1, 0.6], [1.1, 0.6]], headRz: 0.08 });
      cam = { pos: [0.95, 1.7, 0.35], look: [1.0, 1.82, -2.4], fov: 48 };
      dof = { focus: [0.9, 1.55, -2.2], amount: 7 };
      FXL.push({ kind: "stars", pos: [0.35, 1.55, -2.0], size: 0.22, t: 0.25 }, { kind: "exclaim", pos: [1.5, 1.45, -2.0], size: 0.2 });
      overlay = coverTitle(["KÖPEK YASAK,", "AYI SERBEST!"], 2);
      break;
    }
    case "hook": {
      R.signG.scale.setScalar(Math.max(0.001, X.back(X.span(f, 4, 14))));
      A.push({ id: "dekan", pos: [1.5, 0, -3.3], st: st(12, { face: f >= 31 ? "angry" : "determined", arms: f >= 31 ? "point" : "hip", talk: E.talk(f, 2, 58), look: 0.6 }) });
      cam = E.camAt(f, [{ f: 2, pos: [1.95, 2.0, 1.4], look: [2.2, 2.0, -3.6], fov: 46 }, { f: 61, pos: [2.0, 2.05, 0.8], look: [2.2, 2.1, -3.6], fov: 46 }]);
      dof = { focus: [2.0, 2.1, -3.5], amount: 3 };
      if (f >= 31) { overlay = stamp("YASAK!", 1 + 0.15 * (1 - X.easeOut(X.span(f, 31, 37)))); shakeCam(cam, 31, 0.03, 6); }
      break;
    }
    case "enter": {
      const z = -8.5 + t * 0.085;
      bear({ x: 0.45, z, ph: z / 1.0, amp: 0.4, open: f >= 84 && f < 100 });
      A.push({ id: "byron", pos: [-0.6, 0, z + 0.3], st: st(5, { face: "smug", legs: "walk", phase: (z / 1.0) % 1, arms: "wave", look: 0.5 }) });
      A.push({ id: "dekan", pos: [1.5, 0, -3.3], st: st(12, { face: f >= 84 ? "shock" : "neutral", arms: f >= 84 ? "up" : "hip", look: -0.7, sweat: f >= 90 }), flip: true });
      cam = E.camAt(f, [{ f: 62, pos: [0.4, 1.8, 6.0], look: [0.3, 1.7, -4], fov: 50 }, { f: 121, pos: [0.4, 1.75, 5.2], look: [0.3, 1.6, -4], fov: 50 }]);
      dof = { focus: [0.4, 1.5, z], amount: 2, range: 6 };
      if (f >= 84) { FXL.push({ kind: "exclaim", pos: [1.7, 2.35, -3.3], size: 0.45 * pop(84) }); shakeCam(cam, 84, 0.025, 6); }
      break;
    }
    case "year": {
      flash = 0.6 * flashIn(122, 5);
      const turned = f >= 160;
      bear({ x: 1.45, z: -3.1, ry: turned ? 0 : 0.25, headRy: turned ? 0 : 0.9, headRz: turned ? 0.1 : 0, arms: turned ? PRESENT : [[0.3, 0.2], [0.5, 0.9]], open: turned });
      cam = E.camAt(f, [{ f: 122, pos: [1.9, 1.8, 2.6], look: [1.95, 1.75, -3.4], fov: 46 }, { f: 198, pos: [1.9, 1.75, 1.9], look: [1.95, 1.7, -3.4], fov: 46 }]);
      dof = { focus: [1.8, 1.7, -3.2], amount: 2 };
      if (f >= 162) FXL.push({ kind: "stars", pos: [0.95, 2.0, -2.9], size: 0.35, t: ((f - 162) % 30) / 30 });
      if (f < 166) overlay = badge("1807", pop(124, 8));
      else overlay = nameCard("KEMBRİÇ", "İngiltere");
      break;
    }
    case "rule": {
      light = "interior";
      A.push({ id: "dekan", pos: [HX + 0.4, 0, -1.7], st: st(12, { face: "determined", arms: "hold", prop: { kind: "scroll", hand: "r" }, talk: E.talk(f, 200, 258), look: 0 }) });
      cam = E.camAt(f, [{ f: 199, pos: [HX - 0.3, 1.75, 4.2], look: [HX - 0.3, 1.8, -1.5], fov: 50 }, { f: 261, pos: [HX - 0.3, 1.75, 3.5], look: [HX - 0.3, 1.8, -1.5], fov: 50 }]);
      dof = { focus: [HX + 0.2, 1.6, -1.6], amount: 2 };
      overlay = nameCard("TRINITY KOLEJİ", "Kembriç");
      break;
    }
    case "board": {
      light = "interior";
      cam = E.camAt(f, [{ f: 262, pos: [HX - 1.6, 2.35, 1.5], look: [HX - 1.6, 2.35, -3], fov: 40 }, { f: 325, pos: [HX - 1.6, 2.35, 0.9], look: [HX - 1.6, 2.35, -3], fov: 40 }]);
      dof = { focus: [HX - 1.6, 2.4, -2.95], amount: 3 };
      if (f >= 292) { FXL.push({ kind: "cross", pos: [HX - 1.08, 2.72, -2.8], size: 0.3 * pop(292) }); shakeCam(cam, 292, 0.02, 6); }
      break;
    }
    case "byron": {
      const shrug = f >= 388;
      A.push({ id: "byron", pos: [-3, 0, 1.82], st: st(5, { face: shrug ? "grin" : "smug", legs: "sit", arms: shrug ? "shrug" : "cross", look: 0.2 }) });
      cam = E.camAt(f, [{ f: 326, pos: [-2.6, 1.5, 5.4], look: [-2.8, 1.2, 1.5], fov: 46 }, { f: 419, pos: [-2.75, 1.4, 4.4], look: [-2.9, 1.2, 1.5], fov: 46 }]);
      dof = { focus: [-3, 1.1, 1.6], amount: 3 };
      overlay = nameCard("LORD BYRON", "Genç şair · 19 yaşında");
      break;
    }
    case "sign": {
      A.push({ id: "byron", pos: [1.65, 0, -3.0], st: st(5, { face: "sly", arms: "point", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 420, pos: [2.1, 2.3, 0.9], look: [2.15, 2.2, -3.6], fov: 42 }, { f: 450, pos: [2.1, 2.3, 0.5], look: [2.15, 2.2, -3.6], fov: 42 }]);
      dof = { focus: [2.3, 2.4, -3.5], amount: 2 };
      break;
    }
    case "peki": {
      const idea = f >= 466;
      bear({ x: 0.0, z: -3.0, ry: 0.35, open: idea, arms: idea ? PRESENT : HANG, headRy: 0.2 });
      A.push({ id: "byron", pos: [1.35, 0, -2.7], st: st(5, { face: idea ? "grin" : "think", arms: idea ? "present" : "chin", look: -0.7 }), flip: true });
      cam = E.camAt(f, [{ f: 451, pos: [0.75, 1.75, 2.6], look: [0.7, 1.55, -3], fov: 46 }, { f: 486, pos: [0.75, 1.7, 2.0], look: [0.7, 1.55, -3], fov: 46 }]);
      dof = { focus: [0.7, 1.5, -2.9], amount: 2 };
      if (idea) FXL.push({ kind: "idea", pos: [1.45, 2.35, -2.6], size: 0.4 * pop(466) });
      else FXL.push({ kind: "question", pos: [1.45, 2.3, -2.6], size: 0.35 });
      break;
    }
    case "nobody": {
      const ok = f >= 514;
      A.push({ id: "byron", pos: [1.5, 0, -3.05], st: st(5, { face: ok ? "happy" : "think", arms: "holdR", prop: { kind: "magnifier", hand: "r" }, look: 0.6 }) });
      cam = E.camAt(f, [{ f: 487, pos: [1.95, 2.1, 1.1], look: [2.0, 2.05, -3.6], fov: 44 }, { f: 532, pos: [1.95, 2.1, 0.6], look: [2.0, 2.05, -3.6], fov: 44 }]);
      dof = { focus: [2.0, 2.2, -3.4], amount: 2 };
      if (!ok) FXL.push({ kind: "question", pos: [2.7, 3.1, -3.4], size: 0.3 });
      else FXL.push({ kind: "check", pos: [2.7, 3.1, -3.4], size: 0.35 * pop(514) });
      break;
    }
    case "fair": {
      const paid = f >= 608;
      bear({ x: FX + 1.25, z: -0.8, ry: -0.3, sit: true, open: f >= 586 && f < 600, headRz: 0.1 * Math.sin(f / 12) });
      A.push({ id: "byron", pos: [FX - 0.5, 0, -0.7], st: st(5, { face: "happy", arms: paid ? "reach" : "hip", prop: paid ? { kind: "coin", hand: "r" } : undefined, look: 0.5 }) });
      A.push({ id: "satici", pos: [FX + 0.5, 0, -2.25], st: st(27, { face: paid ? "laugh" : "happy", arms: paid ? "cheer" : "present", talk: f < 580 ? E.talk(f, 540, 580) : 0, look: -0.4 }) });
      cam = E.camAt(f, [{ f: 533, pos: [FX + 0.35, 1.7, 4.6], look: [FX + 0.35, 1.4, -1.2], fov: 50 }, { f: 630, pos: [FX + 0.35, 1.6, 3.9], look: [FX + 0.35, 1.35, -1.2], fov: 50 }]);
      dof = { focus: [FX + 0.3, 1.2, -1], amount: 2 };
      if (f >= 586) FXL.push({ kind: "hearts", pos: [FX + 1.35, 1.6, -0.6], size: 0.35, t: ((f - 586) % 30) / 30 });
      if (paid) FXL.push({ kind: "money", pos: [FX + 0.5, 2.3, -2.1], size: 0.35 * pop(612), t: X.span(f, 612, 640) });
      if (f < 586) overlay = badge("RİVAYETE GÖRE", pop(535, 8), 1580, "#ffffff", 110);
      break;
    }
    case "room": {
      light = "interior";
      bear({ x: RX - 0.75, z: -1.3, ry: 0.25, sit: true, headRz: 0.08 * Math.sin(f / 15), open: f >= 664 && f < 676 });
      A.push({ id: "byron", pos: [RX + 0.8, 0, -1.15], st: st(5, { face: "happy", legs: "sit", arms: "hold", prop: { kind: "paper", hand: "r" }, look: -0.6 }), flip: true });
      cam = E.camAt(f, [{ f: 631, pos: [RX + 0.05, 1.6, 3.8], look: [RX + 0.05, 1.15, -1.3], fov: 50 }, { f: 685, pos: [RX + 0.05, 1.55, 3.2], look: [RX + 0.05, 1.15, -1.3], fov: 50 }]);
      dof = { focus: [RX, 1.0, -1.2], amount: 2 };
      FXL.push({ kind: "hearts", pos: [RX + 0.05, 2.0, -1.2], size: 0.25, t: ((f - 631) % 36) / 36 });
      break;
    }
    case "write": {
      light = "interior";
      bear({ x: RX + 3.15, z: -2.6, ry: -0.45, lean: 0.12, headRy: -0.35, headRz: 0.15, arms: HANG });
      A.push({ id: "byron", pos: [RX + 2.3, 0.25, -2.45], st: st(5, { face: "happy", legs: "sit", arms: "holdR", prop: { kind: "pen", hand: "r" }, talk: 0, look: 0.2 }) });
      cam = E.camAt(f, [{ f: 686, pos: [RX + 2.75, 1.7, 1.9], look: [RX + 2.75, 1.45, -2.2], fov: 46 }, { f: 750, pos: [RX + 2.75, 1.65, 1.4], look: [RX + 2.75, 1.45, -2.2], fov: 46 }]);
      dof = { focus: [RX + 2.6, 1.3, -2.2], amount: 2 };
      FXL.push({ kind: "sparkle", pos: [RX + 2.5, 1.15, -1.5], size: 0.15, t: (f % 20) / 20 });
      break;
    }
    case "letter": {
      light = "interior";
      cam = E.camAt(f, [{ f: 751, pos: [RX + 2.5, 2.2, -0.6], look: [RX + 2.5, 0.95, -1.5], fov: 40 }, { f: 870, pos: [RX + 2.5, 2.0, -0.8], look: [RX + 2.5, 0.95, -1.5], fov: 40 }]);
      dof = { focus: 3, amount: 12 };
      const n = f >= 832 ? 3 : f >= 789 ? 2 : 1;
      overlay = letterOv(n, f >= 852 ? pop(852, 8) * (1 + 0.06 * Math.sin(f / 4)) : 0);
      break;
    }
    case "deans": {
      light = "interior";
      A.push({ id: "dekan", pos: [HX + 0.15, 0, -1.7], st: st(12, { face: "shock", arms: f >= 885 ? "facepalm" : "up", talk: E.talk(f, 871, 910), look: -0.6, sweat: true }) });
      A.push({ id: "kahya", pos: [HX + 1.25, 0, -1.7], st: st(21, { face: "nervous", arms: f >= 914 ? "shrug" : "hang", talk: E.talk(f, 914, 953), look: -0.7 }), flip: true });
      cam = E.camAt(f, [{ f: 871, pos: [HX + 0.3, 1.8, 4.3], look: [HX + 0.4, 1.55, -1.4], fov: 50 }, { f: 957, pos: [HX + 0.35, 1.75, 3.7], look: [HX + 0.35, 1.5, -1.4], fov: 50 }]);
      dof = { focus: [HX + 0.6, 1.5, -1.6], amount: 2 };
      if (f >= 918) FXL.push({ kind: "question", pos: [HX + 0.72, 2.45, -1.6], size: 1.0 * pop(918) });
      break;
    }
    case "answer": {
      light = "interior";
      A.push({ id: "byron", pos: [HX - 0.2, 0, 0.35], st: st(5, { face: f >= 988 ? "grin" : "smug", arms: f >= 988 ? "present" : "hip", talk: E.talk(f, 958, 1003), look: 0 }) });
      A.push({ id: "dekan", pos: [HX + 0.15, 0, -1.7], st: st(12, { face: "nervous", arms: "hang", look: 0.2 }) });
      A.push({ id: "kahya", pos: [HX + 1.25, 0, -1.7], st: st(21, { face: "nervous", arms: "hang", look: -0.4 }), flip: true });
      cam = E.camAt(f, [{ f: 958, pos: [HX + 0.05, 1.65, 3.7], look: [HX + 0.05, 1.5, -0.5], fov: 46 }, { f: 1005, pos: [HX + 0.0, 1.6, 3.0], look: [HX + 0.0, 1.5, -0.5], fov: 46 }]);
      dof = { focus: [HX - 0.2, 1.5, 0.35], amount: 4 };
      if (f >= 988) FXL.push({ kind: "idea", pos: [HX + 0.25, 2.3, 0.4], size: 0.4 * pop(988) });
      break;
    }
    case "member": {
      flash = 0.5 * flashIn(1006, 5);
      const drop = f < 1052 ? null : 1.4 * (1 - X.easeOut(X.span(f, 1052, 1066)));
      const got = f >= 1066;
      bear({ x: 0.15, z: 1.4, open: got, cap: drop !== null, capDrop: drop || 0, arms: got ? [[1.3, 0.4], [1.3, 0.4]] : HANG, headRz: got ? 0.1 : 0 });
      A.push({ id: "byron", pos: [-1.0, 0, 1.75], st: st(5, { face: got ? "laugh" : "happy", arms: got ? "cheer" : "present", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 1006, pos: [-0.35, 1.7, 6.4], look: [-0.35, 1.5, 1.5], fov: 48 }, { f: 1103, pos: [-0.3, 1.65, 5.2], look: [-0.3, 1.55, 1.5], fov: 48 }]);
      dof = { focus: [-0.2, 1.5, 1.5], amount: 2 };
      if (got) { FXL.push({ kind: "sparkle", pos: [0.15, 2.3, 1.6], size: 0.45, t: ((f - 1066) % 24) / 24 }); overlay = badge("KOLEJ ÜYESİ", pop(1068, 8), 330, "#ffe14a", 130); }
      break;
    }
    case "exam": {
      light = "interior";
      bear({ x: EX, z: -1.15, sit: true, y: 0.12, cap: true, pen: true, arms: [[0.15, 0.2], [0.2, 1.45]], open: f >= 1147, headRz: 0.06 * Math.sin(f / 10) });
      A.push({ id: "ogr1", pos: [EX - 1.15, 0, -3.15], st: st(31, { face: f >= 1120 ? "shock" : "neutral", legs: "sit", arms: "hang", look: 0.7 }) });
      A.push({ id: "ogr2", pos: [EX + 1.15, 0, -3.15], st: st(37, { face: f >= 1128 ? "wow" : "neutral", legs: "sit", arms: "hang", look: -0.7 }), flip: true });
      cam = E.camAt(f, [{ f: 1104, pos: [EX, 1.75, 4.0], look: [EX, 1.4, -1.5], fov: 48 }, { f: 1146, pos: [EX, 1.7, 3.4], look: [EX, 1.4, -1.5], fov: 48 }, { f: 1160, pos: [EX, 1.55, 2.2], look: [EX, 1.4, -1.2], fov: 48 }]);
      dof = { focus: [EX, 1.3, -1.1], amount: 3 };
      if (f >= 1147) { FXL.push({ kind: "stars", pos: [EX - 0.5, 2.1, -1.0], size: 0.35, t: ((f - 1147) % 30) / 30 }); shakeCam(cam, 1147, 0.02, 6); }
      fade = 1 - X.span(f, 1170, 1184) * 0.5;
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, fade, caption: sh.name === "cover" ? false : undefined };
}
