// Seçimi Kazanan Gergedan (Kakareko, San Paulo, 1959) — cizgi-short hikâyesi (~28 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [120, "year"], [199, "bored"], [274, "journo"], [319, "zoo"], [365, "print"],
  [454, "rivals"], [545, "boxes"], [586, "first"], [610, "win"], [641, "void"], [698, "voter"], [756, "punch"]];
const END = 851;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const OX = -150, ZX = 150, PX = -300, CX = 300; // gazete, hayvanat bahçesi, matbaa, sayım salonu
let R = {}, THREE;

// ---------- gergedan (Kakareko), +x'e bakar ----------
function makeRhino(E) {
  const skin = E.mat("#9a9aa2"), skinD = E.mat("#7f7f88"), snoutM = E.mat("#b3b0b4"), ink = E.mat("#1d1622"), white = E.mat("#ffffff");
  const horn = E.mat("#e6dcc4"), mouthIn = E.mat("#6a2a30");
  const root = E.group(null); const g = E.group(root);
  const by = 0.86, hipY = 0.62, legL = 0.62, bx = 0.5;
  E.sphere(0.7, skin, [0, by, 0], { parent: g, scale: [1.3, 0.74, 0.74] });
  E.sphere(0.36, skinD, [0.45, by + 0.28, 0], { parent: g, scale: [1, 0.55, 1.25] }); // omuz kamburu
  const legs = [[bx, 0.24], [bx, -0.24], [-bx, 0.24], [-bx, -0.24]].map(([x, z], i) => {
    const p = E.group(g, [x, hipY, z]);
    E.cyl(0.14, 0.13, legL - 0.04, i < 2 ? skin : skinD, [0, -legL + 0.04, 0], { parent: p, seg: 12 });
    E.sphere(0.135, skinD, [0.02, -legL + 0.05, 0], { parent: p, scale: [1.15, 0.5, 1.1] });
    return p;
  });
  const tail = E.group(g, [-0.9, by + 0.2, 0]);
  E.cone(0.05, 0.28, skinD, [0, -0.25, 0], { parent: tail, seg: 8, rot: [0, 0, -0.3] });
  // seçim rozeti (yeşil-sarı) iki yanda
  const ros = [-1, 1].map((z) => {
    const r = E.group(g, [0.15, by + 0.12, 0.52 * z]);
    E.cyl(0.17, 0.17, 0.03, E.mat("#2f9a4a"), [0, 0, 0], { parent: r, seg: 20, center: true, rot: [Math.PI / 2, 0, 0] });
    E.cyl(0.1, 0.1, 0.035, E.mat("#ffd23a"), [0, 0, 0.01 * z], { parent: r, seg: 18, center: true, rot: [Math.PI / 2, 0, 0] });
    E.box(0.07, 0.22, 0.02, E.mat("#2f9a4a"), [-0.05, -0.2, 0], { parent: r, center: true, rot: [0, 0, 0.25] });
    E.box(0.07, 0.22, 0.02, E.mat("#ffd23a"), [0.05, -0.2, 0], { parent: r, center: true, rot: [0, 0, -0.25] });
    return r;
  });
  const head = E.group(g, [0.98, by + 0.02, 0]);
  E.sphere(0.3, skin, [0.04, 0, 0], { parent: head, scale: [1.45, 0.92, 0.86] });
  E.sphere(0.2, snoutM, [0.36, -0.08, 0], { parent: head, scale: [1.1, 0.85, 1.0] });
  E.cone(0.1, 0.42, horn, [0.42, 0.04, 0], { parent: head, seg: 12, rot: [0, 0, 0.35] }); // büyük boynuz
  E.cone(0.065, 0.22, horn, [0.18, 0.22, 0], { parent: head, seg: 10, rot: [0, 0, 0.2] }); // küçük boynuz
  for (const z of [-1, 1]) E.sphere(0.022, ink, [0.55, -0.05, 0.07 * z], { parent: head });
  const mouth = E.box(0.03, 0.022, 0.2, ink, [0.5, -0.2, 0], { parent: head, center: true });
  const open = E.sphere(0.075, mouthIn, [0.47, -0.21, 0], { parent: head, scale: [0.6, 0.6, 1.4] });
  for (const z of [-1, 1]) { // kulaklar
    const eg = E.group(head, [-0.16, 0.22, 0.14 * z]);
    E.cone(0.07, 0.2, skinD, [0, 0, 0], { parent: eg, seg: 10, rot: [0.35 * z, 0, 0.25] });
  }
  const eyes = [-1, 1].map((z) => { // gözler kafa yüzeyinde (dışarı taşar)
    const e = E.group(head, [0.14, 0.08, 0.225 * z]);
    E.sphere(0.065, white, [0, 0, 0], { parent: e });
    const pu = E.sphere(0.035, ink, [0.03, 0.005, 0.04 * z], { parent: e, scale: [0.6, 1.15, 1] });
    const lid = E.sphere(0.07, skinD, [0, 0, 0], { parent: e }); lid.visible = false;
    const brow = E.box(0.03, 0.022, 0.11, ink, [0.0, 0.09, 0.01 * z], { parent: e, center: true, rot: [0.2 * z, 0, 0] });
    return { e, pu, lid, brow, z };
  });
  root.userData = { g, legs, head, eyes, mouth, open, tail, ros };
  root.visible = false;
  return root;
}
function setRhino(q, o) {
  const u = q.userData; q.visible = true;
  q.position.set(o.x, o.y || 0, o.z || 0); q.rotation.set(0, o.ry || 0, 0); u.g.rotation.set(0, 0, o.pitch || 0);
  const amp = o.amp ?? 0, ph = (o.ph || 0) * Math.PI * 2;
  u.legs.forEach((l, i) => { const off = [0, Math.PI, Math.PI, 0][i]; l.rotation.z = amp * Math.sin(ph + off); });
  u.head.rotation.set(o.headRx || 0, o.headRy || 0, o.headRz || 0);
  u.eyes.forEach(({ pu, lid, brow, z }) => {
    pu.position.set(0.03, 0.005 + 0.022 * (o.up || 0), 0.04 * z + 0.02 * (o.look || 0)); lid.visible = !!o.blink; pu.visible = !o.blink;
    brow.rotation.set((o.sad ? -0.5 : -0.05) * z, 0, 0);
  });
  u.open.visible = !!o.open; u.mouth.visible = !o.open;
  u.ros.forEach((r) => (r.visible = o.ros !== false));
  u.tail.rotation.z = 0.25 * Math.sin((o.tf || 0) / 5);
}

const F = (k, s, wgt = 900) => `${wgt} ${s * k}px CizgiFont, Nunito, sans-serif`;
const nameCard = (title, sub) => (g, w) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(470, 60 + Math.max(title.length, sub.length) * 26) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = F(k, 42); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = F(k, 30, 700); g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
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
  g.font = F(k, 120); g.textAlign = "center"; g.textBaseline = "middle"; const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.94)"; g.beginPath(); g.roundRect(-tw / 2 - 50 * k, -100 * k, tw + 100 * k, 200 * k, 26 * k); g.fill();
  g.lineWidth = 14 * k; g.strokeStyle = col; g.stroke(); g.fillStyle = col; g.fillText(txt, 0, 6 * k); g.restore();
};
const bigText = (txt, p, yy = 330, col = "#ffe14a", size = 190) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, yy * k); g.scale(p, p); g.rotate(-0.04);
  g.font = F(k, size); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = size * 0.18 * k; g.strokeStyle = "#1d1622"; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const counter = (n, label, p, yy = 330) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, yy * k); g.scale(p, p);
  g.fillStyle = "rgba(20,14,24,.86)"; g.beginPath(); g.roundRect(-400 * k, -125 * k, 800 * k, 250 * k, 34 * k); g.fill();
  g.lineWidth = 9 * k; g.strokeStyle = "#ffd23a"; g.stroke();
  g.textAlign = "center"; g.textBaseline = "middle"; g.font = F(k, 150); g.fillStyle = "#ffffff"; g.fillText(fmt(n), 0, -20 * k);
  g.font = F(k, 54); g.fillStyle = "#ffd23a"; g.fillText(label, 0, 82 * k); g.restore();
};
const drawRhinoIcon = (g, k, x, y, s) => { // basit gergedan simgesi (+x'e bakar)
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#8f8f98"; g.strokeStyle = "#1d1622"; g.lineWidth = 5 * k;
  for (const lx of [-45, -15, 20, 45]) { g.beginPath(); g.roundRect((lx - 9) * k, 20 * k, 18 * k, 40 * k, 6 * k); g.fill(); g.stroke(); }
  g.beginPath(); g.ellipse(0, 0, 70 * k, 40 * k, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(70 * k, -6 * k, 34 * k, 26 * k, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#e6dcc4"; g.beginPath(); g.moveTo(88 * k, -24 * k); g.lineTo(104 * k, -64 * k); g.lineTo(102 * k, -18 * k); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#1d1622"; g.beginPath(); g.arc(70 * k, -12 * k, 5 * k, 0, 7); g.fill(); g.restore();
};
const ballot = (p, mark) => (g, w) => { // oy pusulası
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 400 * k); g.scale(p, p); g.rotate(0.03);
  g.fillStyle = "#fbf6e6"; g.strokeStyle = "#1d1622"; g.lineWidth = 8 * k;
  g.beginPath(); g.roundRect(-360 * k, -230 * k, 720 * k, 460 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#2f9a4a"; g.fillRect(-352 * k, -222 * k, 704 * k, 90 * k);
  g.fillStyle = "#fff"; g.font = F(k, 60); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("OY PUSULASI", 0, -176 * k);
  drawRhinoIcon(g, k, -190 * k, 40 * k, 1.2);
  g.fillStyle = "#1d1622"; g.font = F(k, 64); g.textAlign = "left"; g.fillText("KAKAREKO", -20 * k, 10 * k);
  g.lineWidth = 8 * k; g.strokeRect(-20 * k, 70 * k, 90 * k, 90 * k);
  if (mark > 0) {
    const a = Math.min(1, mark * 2), b = Math.max(0, mark * 2 - 1);
    g.strokeStyle = "#c0261e"; g.lineWidth = 16 * k; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath();
    g.moveTo(-5 * k, 110 * k); g.lineTo((-5 + 25 * a) * k, (110 + 30 * a) * k);
    if (b > 0) g.lineTo((20 + 70 * b) * k, (140 - 95 * b) * k);
    g.stroke();
  }
  g.restore();
};
const newspaper = (p) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 420 * k); g.scale(p, p); g.rotate(-0.04);
  g.fillStyle = "#f4efe0"; g.strokeStyle = "#1d1622"; g.lineWidth = 8 * k;
  g.beginPath(); g.roundRect(-400 * k, -260 * k, 800 * k, 520 * k, 10 * k); g.fill(); g.stroke();
  g.fillStyle = "#1d1622"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = F(k, 44); g.fillText("SAN PAULO GAZETESİ", 0, -210 * k);
  g.fillRect(-370 * k, -178 * k, 740 * k, 6 * k);
  g.font = F(k, 78); g.fillStyle = "#c0261e"; g.fillText("GERGEDANA", 0, -110 * k); g.fillText("OY VERİN!", 0, -30 * k);
  drawRhinoIcon(g, k, -170 * k, 140 * k, 1.1);
  g.fillStyle = "#9a948a"; for (let i = 0; i < 5; i++) g.fillRect(40 * k, (70 + i * 34) * k, 310 * k, 14 * k);
  g.restore();
};
const board = (reveal) => (g, w) => { // sonuç tahtası
  const k = w / 1080;
  g.save(); g.translate(w / 2, 400 * k);
  g.fillStyle = "#24343a"; g.strokeStyle = "#8a5a36"; g.lineWidth = 18 * k;
  g.beginPath(); g.roundRect(-420 * k, -230 * k, 840 * k, 460 * k, 16 * k); g.fill(); g.stroke();
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.font = F(k, 58); g.fillText("SONUÇLAR", 0, -165 * k);
  g.font = F(k, 120); g.fillStyle = "#ffd23a"; g.textAlign = "left"; g.fillText("1.", -360 * k, 10 * k);
  if (reveal <= 0) { g.fillStyle = "#ffffff"; g.font = F(k, 120); g.fillText("? ? ?", -170 * k, 10 * k); }
  else { g.save(); g.translate(40 * k, 20 * k); g.scale(reveal, reveal); drawRhinoIcon(g, k, 0, 0, 1.7); g.restore(); }
  g.font = F(k, 46, 800); g.fillStyle = "#c9d4d0"; g.textAlign = "left"; g.fillText("2.  insan aday", -360 * k, 160 * k);
  g.restore();
};
const cards = (pA, pB) => (g, w) => { // EŞEK ✗ / GERGEDAN ✓
  const k = w / 1080;
  const card = (x, txt, ok, p) => {
    if (p <= 0) return;
    g.save(); g.translate(x, 330 * k); g.scale(p, p); g.rotate(ok ? 0.05 : -0.05);
    g.fillStyle = "#ffffff"; g.strokeStyle = "#1d1622"; g.lineWidth = 9 * k;
    g.beginPath(); g.roundRect(-235 * k, -150 * k, 470 * k, 300 * k, 26 * k); g.fill(); g.stroke();
    g.fillStyle = "#1d1622"; g.font = F(k, 62); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, -70 * k);
    g.lineWidth = 22 * k; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = ok ? "#2f9a4a" : "#c0261e"; g.beginPath();
    if (ok) { g.moveTo(-60 * k, 40 * k); g.lineTo(-10 * k, 90 * k); g.lineTo(80 * k, -10 * k); }
    else { g.moveTo(-50 * k, 0); g.lineTo(50 * k, 100 * k); g.moveTo(50 * k, 0); g.lineTo(-50 * k, 100 * k); }
    g.stroke(); g.restore();
  };
  card(285 * k, "EŞEK", false, pA); card(795 * k, "GERGEDAN", true, pB);
};
const both = (...fs) => (g, w, h) => fs.forEach((fn) => fn && fn(g, w, h));

export function build(E) {
  const { S, T } = E; THREE = E.THREE;
  E.ground(T.cobble("#cbb89a"), 1600, 0.25);
  S.clouds({ n: 6, z: -130, y: 46 });
  S.hills({ z: -95, col: "#7fae5f" });
  // ================= MEYDAN (x=0) =================
  S.building(0, -16, { w: 14, d: 6, floors: 3, wall: "#f2e6c8", roof: "#c9744a", flatRoof: true });
  E.label(T.sign("BELEDİYE", { bg: "#2f5f8a", fg: "#ffffff", border: "#ffd23a", size: 130 }), 4.2, 0.9, [0, 7.4, -12.9]);
  S.building(-13, -15, { w: 8, d: 6, floors: 2, wall: "#e8b7a0", roof: "#b8562e" });
  S.building(13, -15, { w: 8, d: 6, floors: 2, wall: "#bfe0d0", roof: "#c9744a" });
  for (const [x, z, s] of [[-7.5, -11, 1.2], [7.5, -11, 1.1], [-16, -6, 1.0], [16, -6, 1.2]]) S.tree(x, z, { type: "palm", s });
  R.banner = E.group(null, [0, 0, -8]);
  const pole = E.mat("#e8e2d6");
  for (const s of [-1, 1]) { E.cyl(0.07, 0.07, 4.2, pole, [s * 3.1, 0, 0], { parent: R.banner, seg: 8 }); E.sphere(0.12, E.mat("#ffd23a"), [s * 3.1, 4.25, 0], { parent: R.banner }); }
  E.label(T.sign("BELEDİYE SEÇİMİ", { bg: "#2f9a4a", fg: "#ffffff", border: "#ffd23a", size: 120, sub: "OY VER!" }), 6.0, 1.5, [0, 2.6, 0.08], { parent: R.banner });
  for (let i = 0; i < 9; i++) E.cone(0.16, 0.34, E.mat(["#2f9a4a", "#ffd23a", "#2f5f8a"][i % 3]), [-2.8 + i * 0.7, 4.0, -7.95], { seg: 3, rot: [Math.PI, 0, 0] });
  // aday afişi duvarı (sol)
  E.box(5.4, 2.6, 0.3, E.mat("#ffffff", { map: T.plaster("#d9cbb3") }), [-6.5, 0, -3.4]);
  for (let i = 0; i < 8; i++) S.frame(-8.6 + (i % 4) * 1.4, i < 4 ? 1.95 : 0.9, -3.22, { w: 1.05, h: 0.9, kind: "portrait" });
  E.label(T.sign("OY VER!", { bg: "#c0261e", fg: "#ffffff", size: 120 }), 1.6, 0.4, [-6.5, 2.85, -3.22]);
  S.bench(-7.3, -2.2, 0);
  // aday basamakları (sağ)
  for (let i = 0; i < 3; i++) E.box(6, 0.25, 1.1, E.mat(["#e8dcc4", "#ddd0b6", "#d2c4a8"][i]), [6.5, i * 0.25, -4.2 - i * 1.1]);
  // ================= GAZETE BÜROSU (OX) =================
  S.room({ x: OX, w: 8, d: 6, h: 3.8, wall: T.wallpaper("#d9e3d0", "#c6d2bc", "stripe"), floor: T.planks("#7a5236"), floorRep: 0.4, window: true, door: true });
  E.label(T.sign("GAZETE", { bg: "#1d1622", fg: "#ffffff", size: 120 }), 1.8, 0.5, [OX + 1.6, 3.1, -2.98]);
  S.table(OX, -1.2, { w: 2.0, d: 0.9, col: "#6b4428" });
  R.tw = E.group(null, [OX, 0.95, -1.1]); // daktilo
  E.box(0.6, 0.18, 0.42, E.mat("#2b2f3a"), [0, 0, 0], { parent: R.tw });
  E.box(0.5, 0.22, 0.03, E.mat("#fbf6e6"), [0, 0.18, -0.12], { parent: R.tw, rot: [-0.3, 0, 0] });
  for (let i = 0; i < 4; i++) S.paper(OX - 2.6 + i * 0.5, 1.9 + (i % 2) * 0.2, -2.96, T.newspaper("HABER", {}), { w: 0.42, h: 0.56 });
  S.hangLamp(OX, 3.4, -0.9, { i: 4 });
  // ================= HAYVANAT BAHÇESİ (ZX) =================
  const gp = E.plane(26, 18, E.mat("#ffffff", { map: T.grass("#7fae5f") }), [ZX, 0.02, -3], { rot: [-Math.PI / 2, 0, 0] }); gp.castShadow = false;
  const rail = E.mat("#8a6a46");
  for (let x = ZX - 5; x <= ZX + 5.01; x += 1.25) E.cyl(0.07, 0.07, 0.95, rail, [x, 0, 1.6], { seg: 8 });
  E.box(10.2, 0.08, 0.08, rail, [ZX, 0.82, 1.6]); E.box(10.2, 0.08, 0.08, rail, [ZX, 0.45, 1.6]);
  S.signpost(ZX - 3.2, -2.5, "HAYVANAT BAHÇESİ", { bg: "#f4ecd6", fg: "#2b5a2a", border: "#7a5a1a", w: 2.2, h: 1.6 });
  for (const [x, z, s] of [[ZX - 6, -6, 1.3], [ZX - 2, -9, 1.1], [ZX + 4, -8, 1.4], [ZX + 8, -4, 1.0]]) S.tree(x, z, { type: "palm", s });
  S.bush(ZX - 4.5, -4, 1.2); S.bush(ZX + 4.5, -3.5, 1.0);
  // ================= MATBAA (PX) =================
  S.room({ x: PX, w: 8, d: 6, h: 3.8, wall: T.brick("#b8735a"), floor: T.planks("#6b4a32"), floorRep: 0.4, window: true, door: false });
  E.label(T.sign("MATBAA", { bg: "#2f5f8a", fg: "#ffffff", size: 120 }), 1.8, 0.5, [PX - 1.8, 3.1, -2.98]);
  R.press = E.group(null, [PX + 0.9, 0, -1.5]); // baskı makinesi
  E.box(1.5, 1.0, 1.0, E.mat("#3a4a5a"), [0, 0, 0], { parent: R.press });
  E.cyl(0.22, 0.22, 1.1, E.mat("#9aa4ae"), [0, 1.1, 0], { parent: R.press, seg: 16, center: true, rot: [Math.PI / 2, 0, 0] });
  R.roller = E.box(0.5, 0.05, 0.08, E.mat("#c0261e"), [0, 1.36, 0.0], { parent: R.press, center: true });
  R.stack = E.group(null, [PX + 0.05, 0, -1.0]); // pusula yığını (büyür)
  E.box(0.6, 1, 0.45, E.mat("#fbf6e6"), [0, 0, 0], { parent: R.stack });
  E.box(0.62, 0.03, 0.47, E.mat("#2f9a4a"), [0, 1.0, 0], { parent: R.stack });
  S.table(PX - 1.8, -1.5, { w: 1.8, d: 0.9 });
  for (let i = 0; i < 3; i++) E.box(0.45, 0.25 + i * 0.05, 0.35, E.mat("#fbf6e6"), [PX - 2.3 + i * 0.5, 0.95, -1.5]);
  // ================= SAYIM SALONU (CX) =================
  S.room({ x: CX, w: 9, d: 6.5, h: 4, wall: T.wallpaper("#e8d9b8", "#dcc89e", "diamond"), floor: T.tiles("#c9b99a", "#a8987a", 8), floorRep: 0.4, window: true, door: true });
  E.label(T.sign("SAYIM SALONU", { bg: "#2f5f8a", fg: "#ffffff", border: "#ffd23a", size: 110 }), 3.0, 0.7, [CX, 3.2, -3.18]);
  S.hangLamp(CX - 1, 3.6, -0.8, { i: 4 }); S.hangLamp(CX + 1.2, 3.6, -0.8, { i: 4 });
  S.table(CX, -1.0, { w: 3.6, d: 1.2, cloth: "#2f9a4a" });
  R.box = E.group(null, [CX + 0.6, 0.95, -0.85]); // sandık
  E.box(0.7, 0.55, 0.5, E.mat("#6b4428", { map: T.wood("#6b4428") }), [0, 0, 0], { parent: R.box });
  R.lid = E.group(R.box, [0, 0.55, -0.25]);
  E.box(0.72, 0.06, 0.52, E.mat("#5a3a22"), [0, 0, 0.26], { parent: R.lid });
  E.box(0.3, 0.012, 0.04, E.mat("#1d1622"), [0, 0.06, 0.26], { parent: R.lid });
  R.inside = E.box(0.6, 0.4, 0.4, E.mat("#fbf6e6"), [CX + 0.6, 1.08, -0.85]); // içerideki pusulalar
  R.pile = E.group(null, [CX - 0.9, 0.95, -0.9]);
  for (let i = 0; i < 6; i++) E.box(0.45, 0.06, 0.32, E.mat("#fbf6e6"), [(i % 2) * 0.05, i * 0.065, (i % 3) * 0.02], { parent: R.pile, rot: [0, 0.2 * i, 0] });

  R.rhino = makeRhino(E);

  const ppl = [
    ["c0", { skin: "#d9a878", shirt: "#e8c24a", pants: "#3a4a6a", hat: "fedora", hatCol: "#f4efe4", moustache: "#2a1d18", seed: 11 }],
    ["c1", { skin: "#f2d2b0", dress: "#c95a6a", hair: "bun", hairCol: "#3a2418", seed: 12 }],
    ["c2", { skin: "#8a5a3a", shirt: "#ffffff", pants: "#4a5030", hair: "short", hairCol: "#1d1418", seed: 13 }],
    ["c3", { skin: "#efc8a0", shirt: "#5a9ad0", pants: "#2b2633", hat: "cap", hatCol: "#2f9a4a", seed: 14 }],
    ["gaz", { skin: "#e8b890", shirt: "#f4efe4", tie: "#c0261e", pants: "#3a3a44", hat: "fedora", hatCol: "#6a5a4a", glasses: true, moustache: "#4a3020", seed: 21 }],
    ["st1", { skin: "#d9a878", shirt: "#2f9a4a", pants: "#2b2633", hair: "spiky", hairCol: "#1d1418", seed: 31 }],
    ["st2", { skin: "#f2d2b0", shirt: "#ffd23a", pants: "#3a4a6a", hair: "long", hairCol: "#7a4a20", seed: 32 }],
    ["m1", { skin: "#f2d2b0", jacket: "#2b2f3a", shirt: "#ffffff", tie: "#2f5f8a", pants: "#2b2f3a", glasses: true, hair: "part", hairCol: "#8a8a8a", seed: 41 }],
    ["m2", { skin: "#d9a878", jacket: "#3a3a44", shirt: "#ffffff", tie: "#c0261e", pants: "#3a3a44", moustache: "#2a1d18", build: "stout", hair: "short", hairCol: "#1d1418", seed: 42 }],
    ["sec", { skin: "#c98a5a", shirt: "#f4efe4", jacket: "#b8734a", pants: "#4a3a30", hat: "fedora", hatCol: "#3a2a20", hatBand: "#2f9a4a", moustache: "#1d1418", build: "stout", seed: 51 }],
  ];
  for (const [id, s] of ppl) E.actor(id, s);
  const suits = ["#2b2f3a", "#3a3a44", "#4a3a30", "#22305a", "#3a4428", "#2b2633", "#5a4a3a", "#30303a"];
  for (let i = 0; i < 8; i++) E.actor("k" + i, { skin: ["#f2d2b0", "#d9a878", "#efc8a0", "#e8b890", "#c98a5a", "#f6dcc0", "#d9a878", "#efc8a0"][i], jacket: suits[i], shirt: "#ffffff", tie: ["#c0261e", "#2f5f8a", "#2f9a4a", "#ffd23a"][i % 4], pants: suits[i], hair: ["part", "short", "part", "short"][i % 4], hairCol: ["#1d1418", "#5a4030", "#8a8a8a", "#2a1d18"][i % 4], moustache: i % 3 === 0 ? "#2a1d18" : undefined, glasses: i % 4 === 2, seed: 60 + i });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => Math.max(0.001, X.back(X.span(f, f0, f0 + n)));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, fade = 1;
  R.rhino.visible = false; R.pile.visible = false; R.lid.rotation.x = 0; R.inside.visible = false;
  const gb = (seed) => (E.blink(f, seed) ? 1 : 0);
  const cands = (faceFn, look) => { // basamaklarda 8 insan aday
    for (let i = 0; i < 8; i++) {
      const r = Math.floor(i / 4), c = i % 4;
      A.push({ id: "k" + i, pos: [4.2 + c * 0.85 + r * 0.42, 0.25 + r * 0.25, -4.2 - r * 1.1], st: st(60 + i, { face: faceFn(i), arms: i % 3 === 0 ? "wave" : i % 3 === 1 ? "hip" : "cross", look }) });
    }
  };

  switch (sh.name) {
    case "cover": {
      setRhino(R.rhino, { x: -0.2, z: 0.4, ry: -1.05, look: 0.5, up: 0.3, open: true, headRy: -0.25, headRz: 0.15, tf: f });
      cam = { pos: [0.6, 1.45, 3.75], look: [0.25, 1.0, 1.1], fov: 46 };
      dof = { focus: [0.3, 1.0, 1.2], amount: 6 };
      FXL.push({ kind: "stars", pos: [0.95, 1.55, 1.5], size: 0.2, t: 0.2 }, { kind: "exclaim", pos: [-0.35, 1.6, 1.3], size: 0.18 });
      overlay = coverTitle(["GERGEDAN", "SEÇİME GİRDİ!"], 2);
      break;
    }
    case "hook": {
      const walk = X.smooth(X.span(f, 2, 52)), moving = f < 52;
      const rx = -1.6 + 1.5 * walk;
      setRhino(R.rhino, { x: rx, z: 0.2, ry: moving ? 0 : -0.9 * X.smooth(X.span(f, 52, 66)), ph: rx / 0.9, amp: moving ? 0.35 : 0, look: f >= 66 ? 0.5 : 0, up: f >= 77 ? 0.35 : 0,
        open: f >= 100 && f < 118, headRz: f >= 77 ? 0.1 : 0, blink: gb(3), tf: f });
      cam = E.camAt(f, [{ f: 2, pos: [-0.6, 1.5, 5.2], look: [-0.6, 1.25, 0], fov: 46 }, { f: 60, pos: [0.0, 1.45, 4.6], look: [0.0, 1.25, 0], fov: 46 }, { f: 119, pos: [0.15, 1.4, 4.1], look: [0.15, 1.2, 0], fov: 46 }]);
      dof = { focus: [0, 1.1, 0.3], amount: 4 };
      if (f >= 77) overlay = counter(100000 * X.easeOut(X.span(f, 77, 102)), "OY", pop(77, 7), 330);
      if (f >= 102) FXL.push({ kind: "stars", pos: [0.7, 2.0, 0.4], size: 0.3 * pop(102), t: ((f - 102) % 20) / 20 });
      if (moving) FXL.push({ kind: "dust", pos: [rx - 0.9, 0.15, 0.2], size: 0.5, t: (f % 12) / 12 });
      break;
    }
    case "year": {
      flash = flashIn(120, 5) * 0.85;
      for (let i = 0; i < 4; i++) { const dir = i % 2 ? -1 : 1, x = (i - 1.5) * 3 + dir * (f - 120) * 0.03; A.push({ id: "c" + i, pos: [x, 0, -2 - i * 0.9], yaw: dir > 0 ? Math.PI / 2 : -Math.PI / 2, st: st(11 + i, { face: "neutral", arms: "hang", legs: "walk", phase: f / 16 + i * 0.3 }) }); }
      cam = E.camAt(f, [{ f: 120, pos: [0.4, 8.0, 15.5], look: [0, 2.6, -6], fov: 50 }, { f: 198, pos: [0.3, 5.0, 12.0], look: [0, 2.6, -6], fov: 50 }]);
      dof = { focus: [0, 1.5, -4], amount: 1, range: 12 };
      overlay = both(bigText("1959", pop(122, 8)), f >= 166 ? nameCard("SAN PAULO", "Brezilya") : null);
      break;
    }
    case "bored": {
      A.push({ id: "c0", pos: [-7.3, 0, -2.0], st: st(11, { face: "sleep", arms: "cross", legs: "sit", headTilt: 0.25 }) });
      A.push({ id: "c1", pos: [-5.6, 0, -1.6], st: st(12, { face: "sad", arms: "hip", look: -0.4 }) });
      A.push({ id: "c2", pos: [-4.4, 0, -0.9], st: st(13, { face: f >= 250 ? "angry" : "sad", arms: f >= 250 ? "facepalm" : "hang", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 199, pos: [-6.0, 1.6, 3.4], look: [-6.3, 1.4, -3.0], fov: 48 }, { f: 273, pos: [-5.8, 1.5, 2.4], look: [-6.1, 1.3, -2.5], fov: 48 }]);
      dof = { focus: [-5.8, 1.2, -1.6], amount: 3 };
      FXL.push({ kind: "zzz", pos: [-7.0, 1.75, -1.8], size: 0.26, t: ((f - 199) % 40) / 40 });
      if (f >= 250) FXL.push({ kind: "anger", pos: [-4.15, 2.05, -0.8], size: 0.22 * pop(250) });
      break;
    }
    case "journo": {
      light = "interior"; flash = flashIn(274, 4) * 0.5;
      const typing = f < 292, holding = f >= 292;
      const beat = Math.sin(f / 1.6);
      A.push({ id: "gaz", pos: [OX, 0, -0.45], yaw: 0, st: st(21, { face: holding ? "grin" : "determined", legs: "stand", arms: typing ? "think" : "holdR", prop: holding ? { kind: "paper", hand: "r" } : undefined, look: 0 }) });
      cam = E.camAt(f, [{ f: 274, pos: [OX + 0.6, 1.6, 2.6], look: [OX, 1.15, -0.8], fov: 46 }, { f: 318, pos: [OX + 0.4, 1.55, 2.2], look: [OX, 1.2, -0.7], fov: 46 }]);
      dof = { focus: [OX, 1.1, -0.5], amount: 3 };
      if (holding) overlay = newspaper(pop(292, 8));
      if (typing && f >= 280) FXL.push({ kind: "question", pos: [OX + 0.35, 2.15, -0.4], size: 0.22 * pop(280) });
      if (f >= 296) FXL.push({ kind: "idea", pos: [OX + 0.4, 2.15, -0.4], size: 0.24 * pop(296) });
      break;
    }
    case "zoo": {
      const surprise = f >= 330;
      setRhino(R.rhino, { x: ZX - 0.3, z: -0.3, ry: -0.8 * X.smooth(X.span(f, 322, 334)), look: 0.5, up: surprise ? 0.4 : 0, open: f >= 340 && f < 356, headRy: -0.2, headRz: surprise ? 0.12 : 0, ros: false, blink: gb(3), tf: f });
      cam = E.camAt(f, [{ f: 319, pos: [ZX + 0.62, 2.2, 5.6], look: [ZX + 0.3, 1.0, -0.1], fov: 48 }, { f: 364, pos: [ZX + 0.62, 2.05, 4.6], look: [ZX + 0.35, 1.0, 0.0], fov: 46 }]);
      dof = { focus: [ZX, 1.0, -0.2], amount: 3 };
      if (f >= 322) overlay = nameCard("KAKAREKO", "Hayvanat bahçesinin gergedanı");
      if (surprise) FXL.push({ kind: "question", pos: [ZX + 0.6, 2.05, -0.2], size: 0.26 * pop(330) });
      break;
    }
    case "print": {
      light = "interior"; flash = flashIn(365, 4) * 0.5;
      const grow = X.smooth(X.span(f, 380, 440));
      R.stack.scale.set(1, 0.15 + 1.0 * grow, 1);
      R.roller.position.y = 1.36 + 0.04 * Math.sin(f / 2);
      A.push({ id: "st1", pos: [PX - 0.8, 0, -0.2], st: st(31, { face: f >= 427 ? "laugh" : "grin", arms: f >= 427 ? "cheer" : "hip", look: 0.6 }) });
      A.push({ id: "st2", pos: [PX + 1.1, 0, 0.1], st: st(32, { face: "happy", arms: "holdR", prop: { kind: "sign", hand: "r", text: "KAKAREKO", size: 20 }, look: -0.6 }) });
      cam = E.camAt(f, [{ f: 365, pos: [PX + 0.2, 1.6, 3.8], look: [PX + 0.2, 1.1, -0.9], fov: 48 }, { f: 453, pos: [PX + 0.2, 1.55, 3.2], look: [PX + 0.2, 1.1, -0.9], fov: 48 }]);
      dof = { focus: [PX + 0.2, 1.0, -0.6], amount: 3 };
      if (f >= 386) overlay = both(ballot(pop(386, 8), X.span(f, 405, 425)), counter(200000 * X.easeOut(X.span(f, 394, 430)), "OY PUSULASI", pop(394, 7), 1000));
      FXL.push({ kind: "lines", pos: [PX + 0.9, 1.5, -1.0], size: 0.2, t: (f % 10) / 10 });
      break;
    }
    case "rivals": {
      light = ["day", "golden", 0.4];
      setRhino(R.rhino, { x: 2.6, z: 1.0, ry: -0.35, look: 0.6, up: 0.1, headRy: -0.5, blink: gb(3), tf: f, open: f >= 520 && f < 535 });
      cands((i) => (f >= 500 ? (i % 2 ? "laugh" : "smug") : "smug"), -0.6);
      cam = E.camAt(f, [{ f: 454, pos: [3.3, 1.5, 4.6], look: [3.3, 1.2, 1.0], fov: 46 }, { f: 488, pos: [3.9, 2.4, 8.0], look: [4.1, 1.2, -1.5], fov: 50 }, { f: 544, pos: [3.9, 2.3, 7.6], look: [4.1, 1.2, -1.5], fov: 50 }]);
      dof = { focus: [3.5, 1.2, -2], amount: 1, range: 8 };
      if (f >= 478) overlay = bigText("500+ ADAY", pop(478, 8), 300, "#ffffff", 150);
      if (f >= 500) FXL.push({ kind: "sweat", pos: [3.2, 1.75, 1.2], size: 0.22 });
      break;
    }
    case "boxes": {
      light = "interior"; flash = flashIn(545, 4) * 0.5;
      const op = X.smooth(X.span(f, 556, 568));
      R.lid.rotation.x = -1.9 * op; R.inside.visible = true;
      A.push({ id: "m1", pos: [CX + 1.15, 0, -1.75], st: st(41, { face: f >= 568 ? "wow" : "determined", arms: [[10, 4], [70 + 55 * op, 55 - 20 * op]], look: -0.6 }) });
      A.push({ id: "m2", pos: [CX - 0.8, 0, -1.9], st: st(42, { face: f >= 568 ? "shock" : "neutral", arms: "hang", look: 0.5 }) });
      cam = E.camAt(f, [{ f: 545, pos: [CX + 0.8, 1.85, 3.1], look: [CX + 0.9, 1.3, -1.1], fov: 46 }, { f: 585, pos: [CX + 0.85, 1.8, 2.7], look: [CX + 0.9, 1.3, -1.1], fov: 46 }]);
      dof = { focus: [CX + 0.6, 1.2, -0.8], amount: 3 };
      if (f >= 568) FXL.push({ kind: "sparkle", pos: [CX + 0.6, 1.8, -0.85], size: 0.28 * pop(568), t: ((f - 568) % 16) / 16 });
      break;
    }
    case "first": {
      light = "interior";
      R.lid.rotation.x = -1.9; R.inside.visible = true;
      A.push({ id: "m1", pos: [CX + 0.9, 0, -1.9], st: st(41, { face: "think", arms: "chin", look: 0.3 }) });
      A.push({ id: "m2", pos: [CX - 0.8, 0, -1.9], st: st(42, { face: "nervous", arms: "hang", look: 0.4 }) });
      cam = E.camAt(f, [{ f: 586, pos: [CX, 1.7, 3.6], look: [CX, 1.4, -1.0], fov: 48 }, { f: 609, pos: [CX, 1.7, 3.3], look: [CX, 1.4, -1.0], fov: 48 }]);
      dof = { focus: [CX, 1.3, -1.6], amount: 3 };
      overlay = board(0);
      break;
    }
    case "win": {
      flash = flashIn(610, 4) * 0.7;
      setRhino(R.rhino, { x: ZX - 0.3, z: -0.3, ry: -0.9, look: 0.5, up: 0.4, open: true, headRy: -0.25, headRz: 0.15 + 0.06 * Math.sin(f / 3), y: 0.08 * Math.abs(Math.sin(f / 4)), tf: f });
      cam = E.camAt(f, [{ f: 610, pos: [ZX + 0.75, 1.75, 3.9], look: [ZX + 0.3, 0.85, 0.3], fov: 46 }, { f: 640, pos: [ZX + 0.7, 1.7, 3.5], look: [ZX + 0.3, 0.85, 0.3], fov: 46 }]);
      dof = { focus: [ZX + 0.4, 1.1, 0.1], amount: 5 };
      overlay = board(pop(612, 8));
      FXL.push({ kind: "stars", pos: [ZX + 0.6, 1.95, 0.2], size: 0.3 * pop(612), t: ((f - 612) % 24) / 24 }, { kind: "hearts", pos: [ZX - 0.6, 1.9, 0.0], size: 0.22 * pop(618), t: ((f - 618) % 30) / 30 });
      break;
    }
    case "void": {
      light = "dramatic"; flash = flashIn(641, 4) * 0.4;
      R.pile.visible = true; R.lid.rotation.x = -1.9; R.inside.visible = true;
      const no = f >= 672 ? 0.25 * Math.sin((f - 672) / 2.5) * (1 - X.span(f, 672, 694)) : 0;
      A.push({ id: "m1", pos: [CX - 0.4, 0, -1.9], st: st(41, { face: f >= 660 ? "angry" : "think", arms: f >= 672 ? "cross" : "holdR", prop: f < 672 ? { kind: "paper", hand: "r" } : undefined, headTilt: no, look: 0.2 }) });
      A.push({ id: "m2", pos: [CX + 1.5, 0, -1.9], st: st(42, { face: f >= 672 ? "angry" : "sly", arms: f >= 672 ? "cross" : "hip", headTilt: -no, look: -0.2 }) });
      cam = E.camAt(f, [{ f: 641, pos: [CX + 0.2, 1.6, 3.4], look: [CX + 0.2, 1.3, -1.2], fov: 48 }, { f: 697, pos: [CX + 0.2, 1.55, 2.8], look: [CX + 0.2, 1.3, -1.2], fov: 48 }]);
      dof = { focus: [CX + 0.2, 1.3, -1.5], amount: 3 };
      if (f >= 672) { overlay = stamp("GEÇERSİZ", 1 + 0.2 * (1 - X.easeOut(X.span(f, 672, 678))), "#c0261e", 0.21); if (f < 680) shakeCam(cam, 672, 0.035, 8); }
      if (f >= 678) FXL.push({ kind: "cross", pos: [CX - 0.9, 1.45, -0.9], size: 0.22 * pop(678) });
      break;
    }
    case "voter": case "punch": {
      light = sh.name === "voter" ? "day" : ["day", "golden", 0.35];
      const punch = sh.name === "punch", pt = f >= 794;
      A.push({ id: "sec", pos: [punch ? -0.2 : -0.55, 0, 0.6], st: st(51, { face: punch ? (pt ? "grin" : "talk") : "determined", talk: punch ? E.talk(f, 756, 830) : 0, arms: punch ? (pt ? "point" : "shrug") : [[10, 4], [165, 10]], look: pt ? 0.8 : 0 }) });
      for (let i = 0; i < 3; i++) A.push({ id: "c" + i, pos: [-2.4 + i * 0.9, 0, -1.6 - (i % 2) * 0.5], st: st(11 + i, { face: punch && f >= 800 ? "laugh" : "happy", arms: punch && f >= 800 ? "cheer" : "hang", look: 0.3 }) });
      if (punch) setRhino(R.rhino, { x: 1.25, z: -0.3, ry: -2.2, look: -0.4, up: pt ? 0.3 : 0, open: pt && f < 830, headRy: 0.2, headRz: pt ? 0.12 : 0, blink: gb(3), tf: f });
      if (!punch) {
        cam = E.camAt(f, [{ f: 698, pos: [-0.3, 1.6, 4.4], look: [-0.4, 1.3, 0], fov: 46 }, { f: 755, pos: [-0.4, 1.6, 3.6], look: [-0.45, 1.35, 0.2], fov: 46 }]);
        dof = { focus: [-0.5, 1.3, 0.6], amount: 3 };
        if (f >= 712) FXL.push({ kind: "idea", pos: [-0.15, 2.45, 0.6], size: 0.24 * pop(712) });
      } else {
        cam = E.camAt(f, [{ f: 756, pos: [0.5, 1.55, 4.8], look: [0.5, 1.2, 0], fov: 50 }, { f: 850, pos: [0.55, 1.5, 4.3], look: [0.55, 1.2, 0], fov: 50 }]);
        dof = { focus: [0.3, 1.2, 0.2], amount: 2 };
        overlay = cards(pop(758, 8), pt ? pop(794, 8) : 0);
        if (pt) FXL.push({ kind: "hearts", pos: [1.5, 2.1, -0.3], size: 0.24 * pop(800), t: ((f - 800) % 30) / 30 });
      }
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, focusPt, fade, caption: sh.name === "cover" ? false : undefined };
}
