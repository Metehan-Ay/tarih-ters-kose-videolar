// Ölmenin Yasaklandığı Kasaba (Le Lavandou, 2000) — cizgi-short hikâyesi (~30 sn)
export const meta = { fps: 30, capStyle: { y: 0.69 } };
const SHOTS = [[0, "cover"], [2, "hook"], [98, "year"], [202, "full"], [262, "want"], [324, "court"], [367, "reason"], [427, "decree"],
  [497, "banned"], [550, "absurd"], [590, "admit"], [655, "counter"], [718, "sea"], [791, "sun"], [840, "final"]];
const END = 900;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const BX = -150, HX = 150, CX = 300, TX0 = 450, OX = 600; // plaj, tepe, mezarlık, mahkeme, makam
let R = {}, THREE;
const F = (k, s, wgt = 900) => `${wgt} ${s * k}px CizgiFont, Nunito, sans-serif`;
const nameCard = (title, sub) => (g, w) => {
  const k = w / 1080, x = 70 * k, y = 1430 * k, pw = Math.max(470, 60 + Math.max(title.length, sub.length) * 26) * k;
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
const both = (...fs) => (g, w, h) => fs.forEach((fn) => fn && fn(g, w, h));
const card = (p, y, w0, h0, draw, rot = 0) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, y * k); g.scale(p * k, p * k); g.rotate(rot);
  g.lineJoin = "round"; g.lineCap = "round"; draw(g, w0, h0); g.restore();
};
const RR = (g, x, y, w, h, r, fill, lw = 8) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = "#1d1622"; g.stroke(); } };
const TX = (g, s, x, y, size, col, al = "center", wgt = 900) => { g.font = F(1, size, wgt); g.fillStyle = col; g.textAlign = al; g.textBaseline = "middle"; g.fillText(s, x, y); };
const tomb2d = (g, x, y, s, col = "#b9bec9") => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-60, 90); g.lineTo(-60, -20); g.arc(0, -20, 60, Math.PI, 0); g.lineTo(60, 90); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 11; g.strokeStyle = "#1d1622"; g.stroke(); g.fillStyle = "#5d6272"; g.fillRect(-8, -44, 16, 78); g.fillRect(-29, -24, 58, 16); g.beginPath(); g.ellipse(0, 94, 92, 17, 0, 0, 7); g.fillStyle = "#6f9a4a"; g.fill(); g.lineWidth = 8; g.stroke(); g.restore(); };
const signTex = () => { // yuvarlak yasak levhası: mezar taşı + kırmızı çizgi
  const c = document.createElement("canvas"); c.width = c.height = 768; const g = c.getContext("2d");
  g.fillStyle = "#d8262e"; g.fillRect(0, 0, 768, 768); g.beginPath(); g.arc(384, 384, 288, 0, 7); g.fillStyle = "#ffffff"; g.fill();
  tomb2d(g, 384, 372, 2.05); g.strokeStyle = "#d8262e"; g.lineWidth = 74; g.beginPath(); g.moveTo(170, 170); g.lineTo(598, 598); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const postcard = (p, q) => card(p, 455, 0, 0, (g) => { // kasaba manzarası; q: mezar taşları yükselir
  RR(g, -440, -300, 880, 600, 14, "#fffaf0", 10); g.save(); g.beginPath(); g.rect(-405, -265, 810, 440); g.clip();
  g.fillStyle = "#8fd0f4"; g.fillRect(-405, -265, 810, 440); g.beginPath(); g.arc(250, -170, 58, 0, 7); g.fillStyle = "#ffd94a"; g.fill(); g.lineWidth = 7; g.strokeStyle = "#1d1622"; g.stroke();
  g.fillStyle = "#2f86c8"; g.fillRect(-405, -40, 810, 215); g.lineWidth = 6; g.strokeStyle = "#ffffff"; for (const [x, y] of [[-150, 0], [60, 20], [270, -8], [-20, 50]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 24, y - 12, x + 48, y); g.stroke(); }
  g.fillStyle = "#ffffff"; g.strokeStyle = "#1d1622"; g.lineWidth = 7; g.beginPath(); g.moveTo(110, -50); g.lineTo(110, -190); g.lineTo(190, -50); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(60, -40); g.lineTo(210, -40); g.lineTo(180, -8); g.lineTo(90, -8); g.closePath(); g.fillStyle = "#c4553f"; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-420, -90); g.quadraticCurveTo(-240, -170, -90, -40); g.lineTo(-420, -30); g.closePath(); g.fillStyle = "#6fa050"; g.fill(); g.stroke();
  if (q > 0) [[-255, 60, 1.15], [0, 85, 1.35], [255, 60, 1.15]].forEach(([x, y, s], i) => { const u = Math.max(0, Math.min(1, q * 1.5 - i * 0.25)); tomb2d(g, x, y + 270 * (1 - u) - 14, s); });
  g.beginPath(); g.moveTo(-420, 120); g.quadraticCurveTo(0, 70, 420, 120); g.lineTo(420, 200); g.lineTo(-420, 200); g.closePath(); g.fillStyle = "#8a6ac0"; g.fill(); g.stroke();
  g.restore(); g.strokeStyle = "#1d1622"; g.lineWidth = 7; g.strokeRect(-405, -265, 810, 440); TX(g, "LE LAVANDOU", 0, 238, 74, "#2f5fb0");
}, -0.03);
const decree = (p, seal) => card(p, 440, 0, 0, (g) => {
  RR(g, -390, -270, 780, 540, 12, "#fbf3dc", 10); g.fillStyle = "#2f5fb0"; g.fillRect(-385, -265, 38, 530); g.fillStyle = "#d8323c"; g.fillRect(347, -265, 38, 530);
  TX(g, "RESMÎ KARAR", 0, -185, 96, "#1d1622"); g.fillStyle = "#1d1622"; g.fillRect(-300, -120, 600, 7);
  TX(g, "Madde 1:", 0, -62, 56, "#5a4a5a"); TX(g, "Ölmek yasaktır.", 0, 22, 82, "#c0261e");
  g.fillStyle = "#a79a86"; g.fillRect(-300, 100, 330, 12); g.fillRect(-300, 140, 270, 12); g.fillRect(-300, 180, 310, 12);
  if (seal > 0) { g.save(); g.translate(195, 150); g.rotate(-0.22); g.scale(seal, seal); g.beginPath(); g.arc(0, 0, 92, 0, 7); g.fillStyle = "rgba(192,38,30,.16)"; g.fill(); g.lineWidth = 13; g.strokeStyle = "#c0261e"; g.stroke(); g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 72, 0, 7); g.stroke(); TX(g, "BAŞKAN", 0, 3, 36, "#c0261e"); g.restore(); }
}, 0.02);
const scales = (p, a, b, th) => card(p, 330, 0, 0, (g) => { // terazi: iki saçmalık dengelenir
  const L = 270; g.strokeStyle = "#1d1622"; g.fillStyle = "#e8b83a"; RR(g, -17, -160, 34, 620, 8, "#e8b83a", 9); RR(g, -130, 440, 260, 44, 12, "#e8b83a", 9);
  g.save(); g.translate(0, -150); g.rotate(th); RR(g, -L - 20, -15, 2 * L + 40, 30, 14, "#e8b83a", 9); g.restore(); g.beginPath(); g.arc(0, -150, 32, 0, 7); g.fillStyle = "#c98a2a"; g.fill(); g.lineWidth = 9; g.stroke();
  [[-1, a, "MEZARLIK", "Mahkeme", "#8a2a3a"], [1, b, "ÖLMEK", "Başkan", "#2f5fb0"]].forEach(([s, drop, t, who, col]) => {
    const x = s * L * Math.cos(th), y = -150 + s * L * Math.sin(th); g.lineWidth = 7; g.beginPath(); g.moveTo(x - 190, y + 330); g.lineTo(x, y); g.lineTo(x + 190, y + 330); g.stroke();
    if (drop > 0) { const yy = y + 325 - 420 * (1 - drop); RR(g, x - 168, yy - 196, 336, 192, 16, "#fffaf0", 9); RR(g, x - 168, yy - 196, 336, 54, 16, col, 9); TX(g, who, x, yy - 168, 38, "#ffffff"); TX(g, t, x, yy - 104, 58, "#1d1622"); TX(g, "YASAK", x, yy - 44, 58, "#c0261e"); }
    g.beginPath(); g.moveTo(x - 212, y + 326); g.quadraticCurveTo(x, y + 420, x + 212, y + 326); g.closePath(); g.fillStyle = "#e8b83a"; g.fill(); g.lineWidth = 9; g.stroke();
  });
});
const list = (p, m) => card(p, 385, 0, 0, (g) => { // belediye levhası: serbest / yasak
  RR(g, -440, -235, 880, 470, 26, "#fffaf0", 11); RR(g, -440, -235, 880, 92, 26, "#2f5fb0", 11); TX(g, "BELEDİYE KURALLARI", 0, -186, 62, "#ffffff");
  ["Denize girmek", "Güneşlenmek", "Ölmek"].forEach((t, i) => {
    const y = -85 + i * 112; TX(g, t, -400, y, 70, i === 2 && m[2] > 0 ? "#c0261e" : "#1d1622", "left"); RR(g, 295, y - 45, 90, 90, 14, "#ffffff", 8);
    if (m[i] > 0) { g.save(); g.translate(340, y); g.scale(m[i], m[i]); g.lineWidth = 24; g.strokeStyle = i === 2 ? "#d8262e" : "#2f9a4a"; g.beginPath(); if (i === 2) { g.moveTo(-34, -34); g.lineTo(34, 34); g.moveTo(34, -34); g.lineTo(-34, 34); } else { g.moveTo(-36, 0); g.lineTo(-8, 30); g.lineTo(44, -40); } g.stroke(); g.restore(); }
  });
});

const tomb = (E, parent, x, z, s = 1, k = 0) => { // mezar taşı
  const g = E.group(parent, [x, 0, z]); const c = ["#b9bec9", "#a9aebb", "#c9c6bd"][k % 3], m = E.mat(c, { map: E.T.stone(c) }), d = E.mat("#6a6f7e");
  if (k % 4 === 3) { E.box(0.2 * s, 1.35 * s, 0.18, m, [0, 0, 0], { parent: g }); E.box(0.8 * s, 0.2 * s, 0.18, m, [0, 0.85 * s, 0], { parent: g }); }
  else { E.box(0.8 * s, 0.75 * s, 0.2, m, [0, 0, 0], { parent: g }); E.cyl(0.4 * s, 0.4 * s, 0.2, m, [0, 0.75 * s, 0], { parent: g, center: true, seg: 24, rot: [Math.PI / 2, 0, 0] }); E.box(0.09 * s, 0.46 * s, 0.05, d, [0, 0.5 * s, 0.1], { parent: g }); E.box(0.32 * s, 0.09 * s, 0.05, d, [0, 0.72 * s, 0.1], { parent: g }); }
  E.box(1.0 * s, 0.12, 0.45, m, [0, 0, 0.02], { parent: g }); return g;
};
const umbrella = (E, x, z, col, s = 1, h = 2.5) => { const g = E.group(null, [x, 0, z]); E.cyl(0.05, 0.05, h, E.mat("#f4efe4"), [0, 0, 0], { parent: g, seg: 8 }); for (let i = 0; i < 8; i++) { const geo = new THREE.ConeGeometry(1.35 * s, 0.62 * s, 4, 1, true, (i / 8) * Math.PI * 2, Math.PI / 4); const m = new THREE.Mesh(geo, E.mat(i % 2 ? "#ffffff" : col, { side: THREE.DoubleSide })); m.position.y = h; E.add(m, g); } E.sphere(0.08, E.mat(col), [0, h + 0.34 * s, 0], { parent: g }); return g; };
const seaPlane = (E, x, z0, col = "#2f8fcc") => { const t = E.T.water(col).clone(); t.needsUpdate = true; t.repeat.set(16, 44); const m = E.plane(140, 420, E.mat("#ffffff", { map: t }), [x, 0.06, z0 - 210], { rot: [-Math.PI / 2, 0, 0] }); m.castShadow = false; const fo = E.box(140, 0.05, 0.35, E.mat("#ffffff"), [x, 0.03, z0], {}); fo.castShadow = false; return t; };
const bed = (E, col) => { const g = E.group(null, [0, 0, 0]); E.box(2.7, 0.1, 0.95, E.mat(col), [0, 0.36, 0], { parent: g }); for (let i = 0; i < 4; i++) E.box(0.26, 0.11, 0.96, E.mat("#ffffff"), [-1.02 + i * 0.68, 0.36, 0], { parent: g }); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) E.box(0.09, 0.36, 0.09, E.mat("#e9e2d2"), [a * 1.2, 0, b * 0.4], { parent: g }); E.box(0.5, 0.14, 0.8, E.mat("#ffe14a"), [-1.05, 0.46, 0], { parent: g }); return g; };

export function build(E) {
  const { S, T } = E; THREE = E.THREE;
  const gr = E.ground(T.sand("#efd9a6"), 1700, 0.2); gr.position.y = -0.05;
  S.clouds({ n: 6, z: -140, y: 46, spread: 110 });
  // ================= SAHİL MEYDANI (0) =================
  E.box(30, 0.05, 24, E.mat("#ffffff", { map: (() => { const t = T.cobble("#dccfb6").clone(); t.needsUpdate = true; t.repeat.set(8, 6); return t; })() }), [0, -0.03, -3]);
  const RF = "#d0704a";
  S.building(-12.2, -12, { w: 6.2, d: 6, floors: 3, wall: "#f8c9a0", roof: RF, shutter: "#5f8fb8" }); S.building(-5.9, -13, { w: 5.6, d: 6, floors: 2, wall: "#fbe39a", roof: RF, shutter: "#7a6ab8", shop: { text: "BOULANGERIE" }, awning: "#d8323c" });
  S.building(6.1, -13, { w: 5.8, d: 6, floors: 3, wall: "#f3b7a4", roof: "#b85a3c", shutter: "#4f8a7a" }); S.building(12.6, -12, { w: 6.4, d: 6, floors: 2, wall: "#fdeec4", roof: RF, shutter: "#5f8fb8" });
  { const h = E.group(null, [0, 0, -14]); S.building(0, 0, { w: 6.0, d: 5, floors: 3, wall: "#fff3dc", flatRoof: true, shutter: "#5f8fb8", parent: h }); E.label(T.sign("MAIRIE", { bg: "#2f5fb0", fg: "#ffffff", border: "#ffd94a", size: 190 }), 2.6, 0.8, [0, 3.45, 2.62], { parent: h }); // belediye
    ["#2f5fb0", "#ffffff", "#d8323c"].forEach((c, i) => E.box(0.5, 1.0, 0.05, E.mat(c), [0.3 + i * 0.5, 11.2, 2.4], { parent: h })); E.cyl(0.05, 0.05, 2.8, E.mat("#d9cdb4"), [0, 9.6, 2.4], { parent: h, seg: 8 }); }
  S.tree(-9.0, -6.5, { type: "palm", s: 1.1, col: "#5f9e4a" }); S.tree(8.6, -6.8, { type: "palm", s: 1.2, col: "#5f9e4a" }); for (const x of [-4.6, 4.8]) { E.box(1.3, 0.55, 0.8, E.mat("#c4754a"), [x, 0, -8.2]); S.bush(x, -8.2, 0.55, "#9a7ad0").position.y = 0.4; }
  const sail = (b) => { b.children[b.children.length - 1].rotation.y = 0; return b; };
  // yasak levhası
  R.sign = E.group(null, [0, 0, 0]); E.cyl(0.075, 0.075, 3.3, E.mat("#9aa3b2"), [0, -1.0, -0.08], { parent: R.sign, seg: 10 }); E.cyl(0.8, 0.8, 0.07, E.mat("#8a93a2"), [0, 2.55, -0.05], { parent: R.sign, center: true, seg: 40, rot: [Math.PI / 2, 0, 0] });
  E.add(new THREE.Mesh(new THREE.CircleGeometry(0.8, 48), E.mat("#ffffff", { map: signTex() })), R.sign).position.set(0, 2.55, 0.0);
  R.plate = E.label(T.sign("ÖLMEK YASAKTIR", { bg: "#ffffff", fg: "#c0261e", border: "#c0261e", size: 122 }), 1.75, 0.5, [0, 1.42, 0.02], { parent: R.sign });
  // ================= PLAJ (BX) =================
  R.w1 = seaPlane(E, BX, -3.6);
  sail(S.boat(BX - 7, -24, { s: 1, col: "#c4553f", rot: 0.2 })).position.y = 0.2; sail(S.boat(BX + 6.5, -34, { s: 1.1, col: "#2f5fb0", rot: -0.3 })).position.y = 0.2;
  for (let i = 0; i < 5; i++) { const m = E.sphere(16 + i * 3, E.mat(["#7fae6a", "#8ab573", "#76a566"][i % 3]), [BX - 60 + i * 15, -6, -92 - i * 3], { seg: 20 }); m.scale.y = 0.6; m.castShadow = false; }
  for (let i = 0; i < 7; i++) S.building(BX - 38 + i * 5.2, -70, { w: 4.8, d: 5, floors: 2 + (i % 2), wall: ["#f8c9a0", "#fbe39a", "#f3b7a4", "#fff3dc"][i % 4], roof: RF });
  R.beach = [umbrella(E, BX - 2.9, -2.3, "#e8504a"), umbrella(E, BX + 3.0, -2.6, "#2f8fcc")]; S.tree(BX + 7.6, -1.6, { type: "palm", s: 1.25, col: "#5f9e4a" }); S.tree(BX - 7.4, -1.6, { type: "palm", s: 1.1, col: "#5f9e4a" });
  R.umb2 = umbrella(E, BX + 1.3, -2.1, "#e8a83a", 0.95, 2.75); 
  R.ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.15, 12, 28), E.mat("#ff7a4a")); E.add(R.ring); R.ring.rotation.x = Math.PI / 2;
  R.bed = bed(E, "#2f8fcc"); R.ball = E.sphere(0.27, E.mat("#ff5a4f"), [BX + 1.35, 0.25, 0.9]);
  // ================= TEPE (HX) =================
  E.box(60, 0.3, 17, E.mat("#8fbf62", { map: T.grass("#8fbf62") }), [HX, -0.3, 0]); R.w2 = seaPlane(E, HX, -9.0);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 26; i++) { const x = -9.4 + i * 0.75; if (r === 2 && Math.abs(x) < 3.2) continue; E.sphere(0.34, E.mat(["#9a7ad0", "#8a6ac4", "#a98ade"][(i + r) % 3]), [HX + x, 0.24, -7.6 + r * 1.0], { seg: 10 }); }
  sail(S.boat(HX + 5, -30, { s: 1, col: "#c4553f" })).position.y = 0.2; S.tree(HX - 6.5, -5, { type: "cypress", s: 0.9 }); S.tree(HX + 6.8, -5.2, { type: "pine", s: 1.1 });
  for (let i = 0; i < 11; i++) { const m = E.sphere(17, E.mat(["#86ac74", "#93b87c"][i % 2]), [HX - 70 + i * 14, -5, -92 - (i % 2) * 6], { seg: 20 }); m.scale.y = 0.6; m.castShadow = false; }
  E.cyl(0.07, 0.07, 3.1, E.mat("#8a5a32"), [HX + 0.1, 0, -3.0], { seg: 8 }); E.label(T.sign("YENİ MEZARLIK", { bg: "#fffaf0", fg: "#1d1622", border: "#2f9a4a", size: 128 }), 2.7, 0.86, [HX + 0.1, 3.1, -2.9]);
  E.box(3.3, 0.04, 2.1, E.mat("#c79a68", { map: T.dirt("#c79a68") }), [HX + 0.1, 0.0, -2.3]);
  for (const [x, z] of [[-1.65, -3.4], [1.65, -3.4], [-1.65, -1.2], [1.65, -1.2]]) E.box(0.09, 0.6, 0.09, E.mat("#8a5a32"), [HX + 0.1 + x, 0, z]);
  for (const z of [-3.4, -1.2]) E.box(3.3, 0.04, 0.04, E.mat("#ffffff"), [HX + 0.1, 0.46, z]); for (const x of [-1.65, 1.65]) E.box(0.04, 0.04, 2.2, E.mat("#ffffff"), [HX + 0.1 + x, 0.46, -2.3]);
  // ================= MEZARLIK (CX) =================
  E.box(50, 0.05, 40, E.mat("#9fc078", { map: T.grass("#9fc078") }), [CX, -0.03, -12]); E.box(2.0, 0.02, 9, E.mat("#e2cfa2", { map: T.dirt("#e2cfa2") }), [CX, 0.02, 0.5]);
  const wl = E.mat("#eadcbc", { map: T.stone("#eadcbc") });
  for (const s of [-1, 1]) { E.box(12, 1.0, 0.4, wl, [CX + s * 7.6, 0, -2.6]); E.box(0.6, 3.1, 0.6, wl, [CX + s * 1.55, 0, -2.6]); E.sphere(0.32, wl, [CX + s * 1.55, 3.35, -2.6]); }
  E.box(3.7, 0.16, 0.2, E.mat("#3a3f4c"), [CX, 3.0, -2.6]); E.label(T.sign("MEZARLIK", { bg: "#3a3f4c", fg: "#ffffff", border: "#c9a24a", size: 175 }), 2.5, 0.72, [CX, 3.62, -2.5]);
  { let k = 0; for (let r = 0; r < 7; r++) for (let i = -5; i <= 5; i++) tomb(E, null, CX + i * 0.98 + (r % 2 ? 0.45 : 0), -4.1 - r * 1.25, 0.86 + ((k * 7) % 5) * 0.05, k++); }
  for (let i = 0; i < 11; i++) { const m = E.sphere(16, E.mat(["#86ac74", "#93b87c"][i % 2]), [CX - 65 + i * 13, -4, -62 - (i % 2) * 6], { seg: 20 }); m.scale.y = 0.6; m.castShadow = false; }
  for (const [x, z] of [[-7, -5], [7.4, -5], [-6.6, -11], [6.8, -11.5], [-2.4, -15], [2.6, -15.5]]) S.tree(CX + x, z, { type: "cypress", s: 1.05 });
  // ================= MAHKEME (TX0) =================
  S.room({ x: TX0, w: 8, d: 7, h: 4.8, wall: T.wallpaper("#b98a5a", "#a87a4c", "stripe"), floor: T.tiles("#efe6d4", "#c9b48a", 8), floorRep: 0.3, window: false, door: false });
  const dw = E.mat("#7a4a2a", { map: T.planks("#7a4a2a", 5) }); E.box(3.3, 1.55, 0.9, dw, [TX0, 0, -1.5]); E.box(3.6, 0.13, 1.15, E.mat("#5a3420"), [TX0, 1.55, -1.5]); E.box(5.2, 0.3, 2.6, E.mat("#8a5a36"), [TX0, 0, -2.0]);
  E.label(T.sign("MAHKEME", { bg: "#5a3420", fg: "#ffe9a8", border: "#e8c45a", size: 175 }), 1.9, 0.56, [TX0, 0.95, -1.02]); E.cyl(0.22, 0.24, 0.08, E.mat("#a86a3c"), [TX0 + 0.75, 1.68, -1.2], { seg: 18 });
  for (const s of [-1, 1]) { E.cyl(0.24, 0.28, 4.6, E.mat("#f1e8d6"), [TX0 + s * 2.4, 0, -3.1], { seg: 16 }); }
  // ================= BAŞKANIN MAKAMI (OX) =================
  S.room({ x: OX, w: 7, d: 6, h: 4.2, wall: T.wallpaper("#a9c8d8", "#9abccf", "diamond"), floor: T.planks("#a8743f"), window: true, door: false }); S.table(OX, 0, { w: 2.7, d: 1.0, col: "#8a4a2a" });
  { const g = E.group(null, [OX - 2.1, 0, -2.3]); E.cyl(0.05, 0.05, 3.2, E.mat("#d9b45a"), [0, 0, 0], { parent: g, seg: 8 }); ["#2f5fb0", "#ffffff", "#d8323c"].forEach((c, i) => E.box(0.36, 1.1, 0.05, E.mat(c), [0.2 + i * 0.36, 1.95, 0], { parent: g })); }
  R.pap = S.paper(OX + 0.4, 0.965, -0.12, T.sign("KARAR", { bg: "#fbf3dc", fg: "#1d1622", w: 700, h: 500, size: 150 }), { w: 0.72, h: 0.5 });

  E.actor("bas", { skin: "#efc29a", jacket: "#2b3a5a", shirt: "#ffffff", sash: true, pants: "#2b3a5a", hair: "part", hairCol: "#8a8f9a", moustache: "#7a7f8a", build: "stout", seed: 5 });
  E.actor("dede", { skin: "#f2cba8", shirt: "#f6f0e0", stripes: "#4f8ac0", pants: "#c9a86a", hat: "beret", hatCol: "#b8323c", hair: "short", hairCol: "#f4f4f4", moustache: "#ffffff", glasses: true, seed: 6 });
  E.actor("dedeB", { skin: "#f2cba8", shirt: "#e8504a", stripes: "#ffffff", pants: "#f2cba8", shoes: "#f2cba8", hair: "short", hairCol: "#f4f4f4", shades: true, moustache: "#ffffff", seed: 6 });
  E.actor("nine", { skin: "#f2cba8", shirt: "#e8a0b8", dress: "#e8a0b8", pants: "#6a4a5a", hair: "bun", hairCol: "#d8d8e0", glasses: true, seed: 7 });
  E.actor("kad", { skin: "#d9a878", shirt: "#3fae9a", dress: "#3fae9a", pants: "#d9a878", hair: "long", hairCol: "#4a2a1c", seed: 8 });
  E.actor("fir", { skin: "#efc29a", shirt: "#ffffff", apron: "#f3e2c0", pants: "#5a6a8a", hat: "chef", moustache: "#5a3420", build: "stout", seed: 9 });
  E.actor("bek", { skin: "#d9a878", shirt: "#6a7f5a", belt: "#5a4030", pants: "#4a5244", hat: "cap", hatCol: "#4a6a4a", beard: "#6a5a4a", seed: 10 }, { wide: 1.7 });
  E.actor("yar", { skin: "#f6dcc0", shirt: "#a82a38", dress: "#a82a38", jabot: true, pants: "#3a2a30", hair: "long", hairCol: "#e9e6de", seed: 11 }, { wide: 1.8 });
  E.actor("m1", { skin: "#efc29a", shirt: "#e8b83a", pants: "#4a5a7a", hair: "spiky", hairCol: "#7a3a1c", seed: 12 }); E.actor("m2", { skin: "#c98f66", jacket: "#6a4a8a", shirt: "#ffffff", pants: "#3a3a4a", hair: "short", hairCol: "#1d1418", glasses: true, seed: 13 });
  E.actor("hay", { ghost: true, hat: "bowler", hatCol: "#5a4a6a", hatBand: "#e8b83a", seed: 3 }, { h: 1.8 }); E.actor("hayB", { ghost: true, shades: true, seed: 3 }, { h: 1.7 });
  for (let i = 0; i < 4; i++) E.actor("h" + i, { ghost: true, seed: 20 + i }, { h: 1.35 });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const gh = (seed, o = {}) => ({ blink: E.blink(f, seed), bob: 16 * Math.sin(f / 9 + seed), phase: (f / 40) % 1, tilt: 2 * Math.sin(f / 14 + seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => (f < f0 ? 0.0011 : Math.max(0.001, X.back(X.span(f, f0 - 1, f0 + n))));
  const mark = (f0) => (f < f0 ? 0 : 1 + 0.6 * (1 - X.easeOut(X.span(f, f0, f0 + 7))));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null;
  R.sign.visible = R.ring.visible = R.bed.visible = R.umb2.visible = R.ball.visible = false; R.plate.visible = false; R.w1.offset.y = R.w2.offset.y = f * 0.0016; R.sign.position.set(0, 0, 0); R.sign.scale.setScalar(1);

  switch (sh.name) {
    case "cover": {
      R.sign.visible = true; R.sign.position.set(0.5, -0.62, -0.5);
      A.push({ id: "bas", pos: [-0.36, 0, 1.0], st: { face: "angry", arms: [[42, -118], [70, 30]], look: 0.1 } });
      cam = { pos: [0.05, 1.55, 4.7], look: [0.05, 1.86, 0.9], fov: 47 }; dof = { focus: [-0.2, 1.5, 1.0], amount: 3, range: 3 };
      FXL.push({ kind: "exclaim", pos: [-1.0, 1.9, 1.0], size: 0.42 }); overlay = coverTitle(["ÖLMEK", "YASAK!"], 2);
      break;
    }
    case "hook": {
      // dede fenalaşır gibi yana yatar; başkan "yasak" deyince dimdik doğrulur
      R.sign.visible = true; R.sign.position.set(-0.02, 0, -1.4); const up = f >= 71;
      const roll = up ? 0.36 * (1 - X.back(X.span(f, 71, 79))) : 0.36 * X.smooth(X.span(f, 10, 52)) + 0.02 * Math.sin(f / 3) * X.span(f, 40, 52);
      A.push({ id: "bas", pos: [-0.72, 0, 0.0], st: st(5, { face: "angry", arms: up ? [[42, -118], [95, 0]] : f < 40 ? "hip" : [[42, -118], [95, 0]], look: 0.8, talk: 0 }) });
      A.push({ id: "dede", pos: [0.42, 0, 0.25], roll, st: st(6, { face: up ? "shock" : f < 24 ? "nervous" : "sad", arms: up ? "up" : [[10, 4], [26, -112]], look: up ? -0.7 : 0, idle: 0 }) });
      if (!up && f > 28) FXL.push({ kind: "sweat", pos: [0.42 + 1.6 * Math.sin(roll) - 0.5, 1.98, 0.3], size: 0.2 }); if (up) FXL.push({ kind: "exclaim", pos: [1.0, 2.3, 0.3], size: 0.42 * pop(72) });
      cam = E.camAt(f, [{ f: 2, pos: [0.05, 1.75, 5.3], look: [0.05, 1.7, 0], fov: 46 }, { f: 97, pos: [0.05, 1.7, 5.9], look: [0.05, 1.72, 0], fov: 46 }]); if (up) shakeCam(cam, 71, 0.06, 9);
      dof = { focus: [0, 1.5, 0.1], amount: 2, range: 4 };
      if (f >= 73) overlay = stamp("YASAK!", 1 + 0.25 * (1 - X.easeOut(X.span(f, 73, 79))), "#c0261e", 0.12);
      break;
    }
    case "year": {
      flash = flashIn(98, 6); for (const u of R.beach) u.visible = true; R.ball.visible = true;
      A.push({ id: "kad", pos: [BX - 1.05, 0, -0.8], st: st(8, { face: "laugh", arms: "wave", phase: (f / 40) % 1 }) }, { id: "nine", pos: [BX + 1.05, 0, -1.0], st: st(7, { face: "happy", arms: "hip" }) });
      cam = E.camAt(f, [{ f: 98, pos: [BX + 1.5, 8.5, 12.5], look: [BX, 2.6, -14], fov: 50 }, { f: 201, pos: [BX + 0.1, 2.3, 6.4], look: [BX, 2.1, -6], fov: 50 }]);
      overlay = both(bigText("2000", pop(100), 330, "#ffe14a", 230), f >= 168 ? nameCard("LE LAVANDOU", "Fransa · 2000") : null); dof = { focus: 8, amount: 1, range: 14 };
      break;
    }
    case "full": {
      flash = flashIn(202, 4) * 0.6; const w = X.easeOut(X.span(f, 200, 226)), sg = X.back(X.span(f, 228, 237)), sad = f >= 238;
      A.push({ id: "bek", pos: [CX - 0.72, 0, -1.3], st: st(10, { face: "determined", arms: [[42, -118], [10 + 104 * sg, 10 + 22 * sg]], look: 0.5, prop: { kind: "sign", hand: "r", s: 1.9, text: sg > 0.45 ? "DOLU!" : "", size: 40, col: sg > 0.45 ? "#d8262e" : "#a8743f", ink: "#ffffff" } }) });
      A.push({ id: "hay", pos: [CX + 1.9 - 1.15 * w, 0.1, 0.1], st: gh(3, { face: sad ? "shock" : "happy", arms: "hang", look: -0.6, prop: { kind: "briefcase", hand: "r" } }) });
      [[0, -2.0, -5.0], [1, 0.55, -4.75], [2, 1.75, -6.0], [3, -0.75, -6.4]].forEach(([i, x, z]) => A.push({ id: "h" + i, pos: [CX + x, 0.35, z], blob: false, st: gh(20 + i, { face: ["smug", "grin", "sly", "happy"][i], arms: i % 2 ? "wave" : "hang" }) }));
      if (sad) FXL.push({ kind: "question", pos: [CX + 1.15, 2.25, 0.1], size: 0.42 * pop(240) });
      cam = E.camAt(f, [{ f: 202, pos: [CX + 0.05, 2.9, 5.6], look: [CX + 0.05, 1.9, -3.2], fov: 50 }, { f: 261, pos: [CX + 0.05, 2.4, 5.0], look: [CX + 0.05, 1.85, -3.2], fov: 50 }]); dof = { focus: [CX, 1.5, -1], amount: 1, range: 8 };
      break;
    }
    case "want": {
      flash = flashIn(262, 4) * 0.5; const d = X.easeOut(X.span(f, 282, 290));
      A.push({ id: "bas", pos: [HX - 0.5, 0, -0.6], st: st(5, { face: f >= 290 ? "grin" : "talk", talk: 0, arms: [[42, -118], [10 + 96 * d, 4 + 16 * d]], look: 0.5 }) });
      A.push({ id: "hay", pos: [HX + 0.98, 0.12, -0.2], st: gh(3, { face: f >= 284 ? "laugh" : "happy", arms: f >= 284 ? "up" : "hang", tilt: f >= 284 ? 5 * Math.sin(f / 5) : 0 }) });
      if (f >= 292) FXL.push({ kind: "sparkle", pos: [HX + 0.95, 2.35, -0.2], size: 0.7, t: ((f - 292) % 30) / 30 });
      cam = E.camAt(f, [{ f: 262, pos: [HX + 0.15, 2.9, 5.4], look: [HX + 0.1, 1.95, -2.6], fov: 50 }, { f: 323, pos: [HX + 0.15, 2.5, 4.8], look: [HX + 0.1, 1.95, -2.6], fov: 50 }]); dof = { focus: [HX, 1.5, -0.6], amount: 1, range: 10 };
      break;
    }
    case "court": {
      light = "interior"; flash = flashIn(324, 4) * 0.5; const up = X.smooth(X.span(f, 326, 338)), dn = X.easeIn(X.span(f, 340, 346)), a = up - dn, hit = f >= 346;
      A.push({ id: "yar", pos: [TX0 - 0.03, 0.87, -2.15], st: st(11, { face: hit ? "angry" : "determined", arms: [[14, 30], [58 + 40 * a, 14 + 40 * a]], look: 0, prop: { kind: "gavel", hand: "r", ang: 1.45 - 1.3 * a } }) });
      A.push({ id: "bas", pos: [TX0 - 0.86, 0, 0.35], scale: 0.82, st: st(5, { face: hit ? "shock" : "nervous", arms: hit ? "up" : "hang", look: 0.4 }) }); A.push({ id: "hay", pos: [TX0 + 0.86, 0.05, 0.3], scale: 0.85, st: gh(3, { face: hit ? "sad" : "nervous", arms: "hang", look: -0.4, prop: { kind: "briefcase", hand: "r" } }) });
      cam = E.camAt(f, [{ f: 324, pos: [TX0, 2.2, 5.4], look: [TX0, 1.95, -1.5], fov: 50 }, { f: 366, pos: [TX0, 2.15, 4.9], look: [TX0, 1.95, -1.5], fov: 50 }]); if (hit) { shakeCam(cam, 346, 0.07, 9); if (f >= 347) overlay = stamp("HAYIR!", 1 + 0.25 * (1 - X.easeOut(X.span(f, 347, 353))), "#c0261e", 0.14); }
      dof = { focus: [TX0, 1.5, -1], amount: 1, range: 6 };
      break;
    }
    case "reason": {
      light = "interior"; const bad = f >= 405;
      A.push({ id: "yar", pos: [TX0, 1.02, -2.15], st: st(11, { face: bad ? "scared" : "talk", arms: bad ? "facepalm" : [[14, 30], [30, 120]], talk: E.talk(f, 367, 424), look: 0 }) });
      cam = E.camAt(f, [{ f: 367, pos: [TX0, 2.7, 2.6], look: [TX0, 2.75, -2.1], fov: 48 }, { f: 426, pos: [TX0, 2.7, 2.2], look: [TX0, 2.75, -2.1], fov: 48 }]);
      overlay = f >= 368 ? postcard(pop(368), X.easeOut(X.span(f, 403, 415))) : null; dof = { focus: [TX0, 2, -2.1], amount: 2, range: 3 };
      break;
    }
    case "decree": {
      light = "interior"; flash = flashIn(427, 4) * 0.5; const up = X.smooth(X.span(f, 452, 463)), dn = X.easeIn(X.span(f, 465, 470)), a = up - dn, hit = f >= 470;
      A.push({ id: "bas", pos: [OX + 0.0, 0, -0.85], st: st(5, { face: hit ? "smug" : "angry", arms: [[14, 30], [48 + 62 * a, 18 + 10 * a]], look: hit ? 0 : 0.5, bob: 0, tilt: 0, headTilt: 0, prop: { kind: "rubber", hand: "r" } }) });
      cam = E.camAt(f, [{ f: 427, pos: [OX + 0.1, 2.0, 3.9], look: [OX + 0.1, 1.75, -0.8], fov: 50 }, { f: 496, pos: [OX + 0.1, 2.0, 3.5], look: [OX + 0.1, 1.75, -0.8], fov: 50 }]); if (hit) shakeCam(cam, 470, 0.06, 9);
      overlay = decree(pop(432), mark(470)); dof = { focus: [OX, 1.5, -0.6], amount: 2, range: 4 };
      break;
    }
    case "banned": {
      flash = flashIn(497, 4) * 0.5; R.sign.visible = true; R.plate.visible = true; R.sign.position.set(0, 0.62, -0.6); const s = f >= 521;
      A.push({ id: "dede", pos: [-0.86, 0, 0.0], scale: 0.8, st: st(6, { face: s ? "shock" : "think", arms: s ? "up" : "chin", look: 0.7 }) }, { id: "nine", pos: [0.88, 0, 0.0], scale: 0.8, st: st(7, { face: s ? "scared" : "think", arms: s ? "facepalm" : "hang", look: -0.7 }) }, { id: "hay", pos: [0.62, 0.1, -2.6], st: gh(3, { face: s ? "shock" : "nervous", arms: s ? "up" : "hang", look: -0.7 }) }, { id: "fir", pos: [-0.62, 0, -2.6], st: st(9, { face: s ? "shock" : "neutral", arms: s ? "cheer" : "hang", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 497, pos: [0, 1.75, 5.6], look: [0, 2.3, -0.6], fov: 48 }, { f: 549, pos: [0, 1.85, 4.95], look: [0, 2.3, -0.6], fov: 48 }]); dof = { focus: [0, 1.8, -0.4], amount: 2, range: 3 };
      if (s) FXL.push({ kind: "sweat", pos: [-1.12, 1.75, 0.1], size: 0.16 });
      break;
    }
    case "absurd": {
      const q = f >= 562; 
      A.push({ id: "fir", pos: [-0.62, 0, 0.3], st: st(9, { face: q ? "nervous" : "think", arms: q ? "shrug" : "hang", look: q ? 0 : 0.7 }) }, { id: "hay", pos: [0.72, 0.1, 0.35], st: gh(3, { face: "nervous", arms: q ? "shrug" : "hang", look: q ? 0 : -0.7 }) });
      FXL.push({ kind: "question", pos: [-0.62, 2.72, 0.3], size: 0.5 * pop(563), rot: 0.15 }, { kind: "question", pos: [0.72, 2.4, 0.35], size: 0.5 * pop(570), rot: -0.15 });
      cam = E.camAt(f, [{ f: 550, pos: [0.05, 1.7, 6.0], look: [0.05, 1.75, 0], fov: 46 }, { f: 589, pos: [0.05, 1.65, 5.5], look: [0.05, 1.7, 0], fov: 46 }]); dof = { focus: [0, 1.5, 0.3], amount: 4, range: 3 };
      break;
    }
    case "admit": {
      flash = flashIn(590, 4) * 0.4; const s = f >= 634, nod = !s && f > 598 ? 5 * Math.sin((f - 598) / 3.2) : 0;
      A.push({ id: "bas", pos: [0, 0, -0.5], st: st(5, { face: s ? "smug" : "neutral", arms: s ? "shrug" : "hang", bob: nod, headTilt: 0, tilt: 0, talk: 0, look: 0 }) });
      A.push({ id: "m1", pos: [-1.0, 0, 0.3], scale: 0.86, st: st(12, { face: s ? "shock" : "talk", talk: 0, arms: [[10, 4], [78, 44]], look: 0.8, prop: { kind: "mic", hand: "r", col: "#e8504a" } }) }, { id: "m2", pos: [1.0, 0, 0.3], scale: 0.86, st: st(13, { face: s ? "shock" : "think", arms: [[78, 44], [10, 4]], look: -0.8, prop: { kind: "mic", hand: "l", col: "#4f8ac0" } }) });
      cam = s ? E.camAt(f, [{ f: 634, pos: [0, 1.75, 4.2], look: [0, 1.85, -0.5], fov: 46 }, { f: 654, pos: [0, 1.75, 3.9], look: [0, 1.85, -0.5], fov: 46 }]) : E.camAt(f, [{ f: 590, pos: [0.1, 1.8, 6.1], look: [0, 1.75, -0.4], fov: 46 }, { f: 633, pos: [0, 1.75, 5.7], look: [0, 1.78, -0.4], fov: 46 }]);
      if (s) overlay = bigText("SAÇMA.", pop(634, 6), 330, "#ffe14a", 210); dof = { focus: [0, 1.6, -0.4], amount: 4, range: 3 };
      break;
    }
    case "counter": {
      const b = f < 684 ? 0 : X.easeIn(X.span(f, 684, 692)), a = X.easeIn(X.span(f, 657, 665)); // önce mahkemenin saçmalığı ağır basar, başkanınki dengeler
      const th = f < 665 ? 0 : f < 692 ? -0.2 * X.back(X.span(f, 665, 674)) : -0.2 * (1 - X.spring(X.span(f, 692, 716)));
      A.push({ id: "yar", pos: [-0.72, 0, 0], st: st(11, { face: f >= 692 ? "shock" : "smug", arms: f >= 692 ? "up" : "hip", look: 0.5 }) }, { id: "bas", pos: [0.72, 0, 0], st: st(5, { face: f >= 692 ? "smug" : "angry", arms: f >= 692 ? "cross" : "hip", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 655, pos: [0, 2.1, 5.7], look: [0, 2.35, 0], fov: 48 }, { f: 717, pos: [0, 2.1, 5.5], look: [0, 2.35, 0], fov: 48 }]); if (f >= 665) shakeCam(cam, 665, 0.04, 7); if (f >= 692) shakeCam(cam, 692, 0.05, 8);
      overlay = scales(pop(655, 5), f < 657 ? 0 : Math.max(0.001, a), b, th); dof = { focus: [0, 1.6, 0], amount: 5, range: 3 };
      break;
    }
    case "sea": {
      flash = flashIn(718, 5) * 0.7; for (const u of R.beach) u.visible = true; const j = f >= 755, y = -0.66 + 0.07 * Math.sin(f / 7);
      const en = X.smooth(X.span(f, 726, 752)); // suya yürür, halkayla yüzer
      A.push({ id: "dedeB", pos: [BX + 0.45 - 0.1 * en, y * X.smooth(X.span(en, 0.42, 1)), -2.3 - 3.0 * en], blob: en < 0.1, st: st(6, { face: "laugh", arms: j ? "cheer" : "hang", legs: en > 0 && en < 1 ? "walk" : "stand", phase: (f / 16) % 1, look: 0 }) });
      R.ring.visible = true; R.ring.position.set(BX + 0.45 - 0.1 * en, 0.78 + y * X.smooth(X.span(en, 0.42, 1)), -2.3 - 3.0 * en); if (en >= 1) R.ring.position.y = 0.78 + y;
      A.push({ id: "bas", pos: [BX - 0.95, 0, -0.9], st: st(5, { face: j ? "happy" : "think", arms: j ? [[42, -118], [40, 120]] : "hip", look: 0.7 }) });
      cam = E.camAt(f, [{ f: 718, pos: [BX, 2.2, 4.4], look: [BX, 2.05, -3], fov: 50 }, { f: 790, pos: [BX, 2.1, 3.9], look: [BX, 2.0, -3], fov: 50 }]); overlay = list(pop(720), [mark(766), 0, 0]); dof = { focus: [BX, 1.5, -3], amount: 1, range: 7 };
      if (en > 0.5 && f < 770) FXL.push({ kind: "puff", pos: [BX + 0.35, 0.35, -4.9], size: 0.9, t: X.span(f, 742, 770) });
      break;
    }
    case "sun": case "final": {
      const fin = sh.name === "final"; R.bed.visible = R.umb2.visible = true; R.bed.position.set(BX, 0, 0.2); R.beach[0].visible = true; R.beach[1].visible = false;
      const up = f >= 866, r = up ? -Math.PI / 2 * (1 - X.back(X.span(f, 866, 875))) : -Math.PI / 2, m = X.span(f, 866, 875);
      A.push({ id: "dedeB", pos: [BX + 1.12 - 0.85 * m, 0.47 + 0.36 * (1 - m) + (up ? 0.14 * Math.sin(Math.PI * X.span(f, 866, 880)) : 0), 0.25], roll: r, blob: false, st: { face: up ? "laugh" : "sleep", arms: up ? "cheer" : "hang", look: 0, bob: 0 } });
      A.push({ id: "hayB", pos: [BX + 1.3, 0.12, -1.7], st: gh(3, { face: "happy", arms: "hang", look: 0 }) });
      const wk = X.smooth(X.span(f, 838, 854));
      A.push({ id: "bas", pos: [BX - (fin ? 1.9 - 1.05 * wk : 3.2), 0, -0.75], st: st(5, { face: f >= 870 ? "wow" : "nervous", arms: f >= 870 ? "up" : f >= 850 ? "point" : "hang", legs: fin && wk < 1 ? "walk" : "stand", phase: (f / 14) % 1, look: up ? 0.6 : 0.5, tilt: fin && !up ? 4 * wk : 0 }) });
      if (!up && f >= 852) FXL.push({ kind: "question", pos: [BX - 0.3, 2.45, -0.7], size: 0.55 * pop(852) });
      if (!fin) FXL.push({ kind: "sparkle", pos: [BX - 0.95, 1.45, 0.4], size: 0.6, t: ((f - 791) % 30) / 30 });
      cam = fin ? E.camAt(f, [{ f: 840, pos: [BX, 2.2, 5.9], look: [BX, 2.2, -0.2], fov: 50 }, { f: 899, pos: [BX, 2.2, 5.6], look: [BX, 2.2, -0.2], fov: 50 }]) : E.camAt(f, [{ f: 791, pos: [BX + 0.1, 2.2, 5.9], look: [BX, 2.2, -0.2], fov: 50 }, { f: 839, pos: [BX, 2.2, 5.7], look: [BX, 2.2, -0.2], fov: 50 }]);
      if (f >= 859) shakeCam(cam, 859, 0.05, 8); overlay = list(1, [1, mark(811), mark(859)]); dof = { focus: [BX, 1.2, 0.2], amount: 1, range: 6 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, fade: 1, caption: sh.name === "cover" ? false : undefined };
}
