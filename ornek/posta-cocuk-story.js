// Postayla Yollanan Çocuk (May Pierstorff, Idaho, 1914) — cizgi-short (~34,5 sn)
export const meta = { fps: 30 };

const SHOTS = [[0, "cover"], [2, "hook"], [72, "glue"], [108, "year"], [180, "service"], [266, "weight"], [364, "family"],
  [486, "stampjacket"], [610, "train"], [700, "deliver"], [758, "news"], [816, "rule"], [920, "final"]];
const END = 1040;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const EXX = 60, HX = 100, RX = 200, GX = 260, OX = 300; // postane dışı, ev, demiryolu, büyükanne, idare
let R = {}, THREE;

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
// fiyat kartları (tren bileti vs pul)
const priceCards = (pa, pb) => (g, w) => {
  const k = w / 1080;
  const card = (cx, p, title, sub, col, icon) => {
    if (p <= 0) return;
    g.save(); g.translate(cx * k, 400 * k); g.scale(p, p); g.rotate(cx < 540 ? -0.05 : 0.05);
    g.fillStyle = "rgba(29,22,34,.3)"; g.beginPath(); g.roundRect(-205 * k + 10 * k, -170 * k + 14 * k, 410 * k, 340 * k, 30 * k); g.fill();
    g.fillStyle = "#fffaf0"; g.beginPath(); g.roundRect(-205 * k, -170 * k, 410 * k, 340 * k, 30 * k); g.fill();
    g.lineWidth = 10 * k; g.strokeStyle = col; g.stroke();
    g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `900 ${96 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = col; g.fillText(icon, 0, -75 * k);
    g.font = `900 ${50 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#1d1622"; g.fillText(title, 0, 30 * k);
    g.font = `900 ${58 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = col; g.fillText(sub, 0, 110 * k);
    g.restore();
  };
  card(300, pa, "TREN BİLETİ", "PAHALI", "#c0261e", "$$$");
  card(780, pb, "PUL", "UCUZ", "#2f8a3a", "¢");
};
// mesafe sayacı
const kmBadge = (v, p) => (g, w) => {
  const k = w / 1080; if (p <= 0) return;
  g.save(); g.translate(w / 2, 330 * k); g.scale(p, p);
  g.fillStyle = "rgba(20,14,24,.85)"; g.beginPath(); g.roundRect(-260 * k, -90 * k, 520 * k, 180 * k, 40 * k); g.fill();
  g.font = `900 ${110 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffe14a";
  g.fillText(`${Math.round(v)} KM`, 0, 6 * k); g.restore();
};
// kural kitabı (boş yer)
const ruleBook = (q, sh) => (g, w, h) => {
  const k = w / 1080;
  g.save(); g.translate(w / 2, h * 0.36); g.rotate(-0.025);
  g.fillStyle = "rgba(29,22,34,.35)"; g.fillRect(-430 * k + 14 * k, -400 * k + 18 * k, 860 * k, 800 * k);
  g.fillStyle = "#7a2a2a"; g.fillRect(-445 * k, -415 * k, 890 * k, 830 * k);
  g.fillStyle = "#f6ecd2"; g.fillRect(-425 * k, -395 * k, 420 * k, 790 * k); g.fillRect(5 * k, -395 * k, 420 * k, 790 * k);
  g.fillStyle = "#3a2a4a"; g.textAlign = "center"; g.textBaseline = "alphabetic";
  g.font = `900 ${50 * k}px CizgiFont, Nunito, sans-serif`; g.fillText("POSTA", -215 * k, -310 * k); g.fillText("KURALLARI", -215 * k, -250 * k);
  g.strokeStyle = "#9a8a7a"; g.lineWidth = 7 * k; g.lineCap = "round";
  for (let i = 0; i < 6; i++) { const y = (-160 + i * 80) * k; g.beginPath(); g.moveTo(-370 * k, y); g.lineTo((-90 - (i % 3) * 40) * k, y); g.stroke(); }
  for (let i = 0; i < 4; i++) { const y = (-310 + i * 80) * k; g.beginPath(); g.moveTo(60 * k, y); g.lineTo((360 - (i % 2) * 60) * k, y); g.stroke(); }
  g.setLineDash([18 * k, 14 * k]); g.strokeStyle = "#c0261e"; g.lineWidth = 6 * k;
  g.strokeRect(50 * k, 20 * k, 330 * k, 250 * k); g.setLineDash([]);
  if (q > 0) {
    g.save(); g.translate(215 * k, 150 * k); g.scale(q, q);
    g.font = `900 ${190 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#c0261e"; g.textBaseline = "middle"; g.fillText("?", 0, 0); g.restore();
  }
  if (sh > 0) { g.font = `800 ${38 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#c0261e"; g.globalAlpha = sh; g.fillText("İNSAN: (yazılmamış)", 215 * k, 330 * k); }
  g.restore();
};

export function build(E) {
  const { S, T } = E; THREE = E.THREE;
  E.ground(T.grass("#86b35a"), 1600, 0.2, [0, -0.03, 0]);
  S.clouds({ n: 7, z: -130, y: 44 });

  // ================= POSTANE İÇİ (x=0) =================
  S.room({ x: 0, w: 9, d: 7, h: 4, wall: T.wallpaper("#c9b07a", "#bda36c", "stripe"), floor: T.planks("#8a5a36"), floorRep: 0.4, window: true, door: false });
  S.counter(0.6, -1.4, { w: 3.4, col: "#6b4428" });
  S.shelf(-2.6, -3.35, { seed: 3 }); S.shelf(3.3, -3.35, { seed: 9 });
  for (const [x, z, s] of [[-3.4, -2.2, 0.55], [-2.9, -2.4, 0.4], [-3.6, -1.5, 0.45], [3.7, -1.8, 0.5], [3.3, -2.3, 0.35]]) S.crate(x, z, s, 0.2);
  R.koliSign = E.label(T.sign("KOLİ POSTASI", { bg: "#2f4a7a", fg: "#ffe14a", border: "#ffe14a", size: 110, sub: "YENİ HİZMET" }), 2.4, 0.75, [-0.1, 3.0, -3.45]);
  E.label(T.sign("POSTANE", { bg: "#fbf3e6", fg: "#2f4a7a", border: "#2f4a7a", size: 100, sub: "GRANGEVILLE" }), 1.6, 0.5, [-2.4, 3.1, -3.45]);
  // terazi
  R.scale = E.group(null, [-1.6, 0, 0.2]);
  E.box(1.0, 0.12, 0.8, E.mat("#5a5a66"), [0, 0, 0], { parent: R.scale });
  E.box(0.12, 1.4, 0.12, E.mat("#5a5a66"), [0, 0.12, -0.32], { parent: R.scale });
  R.dial = E.group(R.scale, [0, 1.75, -0.32]);
  E.cyl(0.32, 0.32, 0.06, E.mat("#fbf6ea"), [0, 0, 0], { parent: R.dial, seg: 24, rot: [Math.PI / 2, 0, 0], center: true });
  E.cyl(0.35, 0.35, 0.05, E.mat("#2b2633"), [0, 0, -0.03], { parent: R.dial, seg: 24, rot: [Math.PI / 2, 0, 0], center: true });
  R.needle = E.group(R.dial, [0, 0, 0.05]);
  E.box(0.025, 0.27, 0.01, E.mat("#c0261e"), [0, 0, 0], { parent: R.needle });
  R.pkgG = E.group(null, [-1.6, 0.12, 0.2]);
  E.box(0.45, 0.32, 0.4, E.mat("#c49a62", { map: T.wood("#c49a62") }), [0, 0, 0], { parent: R.pkgG });
  E.box(0.47, 0.05, 0.06, E.mat("#8a2a2a"), [0, 0.3, 0], { parent: R.pkgG });
  S.hangLamp(0, 4, -0.5, { col: "#7a5a2a", i: 5 });

  // ================= POSTANE DIŞI (EXX) =================
  S.building(EXX, -4, { w: 8, floors: 2, wall: "#b8734a", roof: "#4a3a3a", shop: { text: "POSTANE" } });
  S.building(EXX - 9, -4, { w: 8, floors: 2, wall: "#d9c08a", roof: "#5a4a4a", shop: { text: "BAKKAL" } });
  S.building(EXX + 9, -4, { w: 8, floors: 3, wall: "#8a9a6a", roof: "#3a3a4a" });
  E.box(30, 0.03, 6, E.mat("#bdae8c", { map: T.cobble("#bdae8c") }), [EXX, 0, 2]);
  S.lamp(EXX - 3.5, 0.5, {}); S.tree(EXX + 4.5, 1, { type: "round", s: 0.8 });
  R.papers = [0, 1, 2].map((i) => {
    const g = E.group(null, [EXX, 2.0, 1.5]);
    E.plane(1.1, 1.5, E.flat("#ffffff", { map: T.newspaper(["POSTAYLA ÇOCUK!", "KIZ PULLA GİTTİ!", "KOLİ DEĞİL, ÇOCUK!"][i], { date: "1914" }) }), [0, 0, 0], { parent: g, noShadow: true });
    g.visible = false; return g;
  });

  // ================= EV (HX) =================
  S.room({ x: HX, w: 8, d: 6, h: 3.6, wall: T.wallpaper("#d98a6a", "#cc7d5e", "dots"), floor: T.planks("#9a6a42"), floorRep: 0.4, window: true, door: false });
  S.table(HX, -1.0, { w: 2.2, d: 1.0, cloth: "#f4efe4" });
  S.paper(HX, 0.82, -0.9, T.newspaper("", { paper: "#fbf6ea" }), { w: 0.5, h: 0.36, rot: [-Math.PI / 2, 0, 0.1] });
  S.frame(HX - 1.5, 2.3, -2.97, { w: 0.8, h: 0.6, kind: "landscape" });
  S.rug(HX, 0.6, 3, 2, "#3a5a7a");
  S.hangLamp(HX, 3.6, -0.6, { col: "#3f6a5a", i: 4 });

  // ================= DEMİRYOLU (RX) =================
  const dirt = T.dirt("#c4a574").clone(); dirt.needsUpdate = true; dirt.repeat.set(20, 2);
  E.box(160, 0.04, 2.4, E.mat("#ffffff", { map: dirt }), [RX, -0.02, -3]);
  for (const z of [-3.6, -2.4]) E.box(160, 0.08, 0.08, E.mat("#6a6a74"), [RX, 0.05, z]);
  for (let i = 0; i < 120; i++) E.box(0.18, 0.05, 1.6, E.mat("#5a3a24"), [RX - 70 + i * 1.2, 0.0, -3]);
  for (let i = 0; i < 16; i++) S.tree(RX - 70 + i * 9 + (i % 3) * 2, -10 - (i % 4) * 3, { type: i % 2 ? "pine" : "round", s: 1 + (i % 3) * 0.2 });
  S.hills({ z: -60, col: "#9abf62", seed: 5 });
  R.train = E.group(null, [RX, 0, -3]);
  const blk = E.mat("#2b2633"), red = E.mat("#b8262e"), gold = E.mat("#f2c23a");
  R.wheels = [];
  const wheel = (x, r) => {
    for (const z of [0.62, -0.62]) {
      const w = E.group(R.train, [x, r, z]);
      E.cyl(r, r, 0.08, blk, [0, 0, 0], { parent: w, seg: 16, rot: [Math.PI / 2, 0, 0], center: true });
      E.box(r * 1.7, 0.06, 0.1, gold, [0, -0.03, z > 0 ? 0.05 : -0.05], { parent: w });
      w.userData.r = r; R.wheels.push(w);
    }
  };
  E.cyl(0.62, 0.62, 3.2, blk, [3.4, 1.35, 0], { parent: R.train, seg: 16, rot: [0, 0, Math.PI / 2], center: true });
  E.box(1.5, 2.2, 1.5, red, [1.2, 0.5, 0], { parent: R.train });
  E.box(1.7, 0.12, 1.7, blk, [1.2, 2.7, 0], { parent: R.train });
  E.cyl(0.2, 0.28, 0.9, blk, [4.4, 1.9, 0], { parent: R.train, seg: 12 });
  E.box(4.8, 0.3, 1.3, blk, [3.0, 0.45, 0], { parent: R.train });
  R.smoke = [0, 1, 2].map(() => E.sphere(0.3, E.mat("#e8e4ee"), [4.4, 3, 0], { parent: R.train }));
  [1.0, 2.6, 4.2].forEach((x) => wheel(x, 0.45));
  const car = E.group(R.train, [-3.4, 0, 0]);
  E.box(5.4, 2.4, 1.9, E.mat("#2f5a3a"), [0, 0.6, 0], { parent: car });
  E.box(5.6, 0.15, 2.1, blk, [0, 3.0, 0], { parent: car });
  E.box(1.5, 1.8, 0.05, E.flat("#2a1d16"), [0.6, 0.8, 0.96], { parent: car });
  E.label(T.sign("POSTA", { bg: "#2f5a3a", fg: "#ffe14a", border: "#ffe14a", size: 110 }), 1.4, 0.45, [-1.6, 2.2, 0.97], { parent: car });
  [-1.6, 1.6].forEach((x) => wheel(x - 3.4, 0.38));
  // istasyon (kapak)
  E.box(6, 0.4, 2.4, E.mat("#bdae96", { map: T.stone("#bdae96") }), [RX + 8, 0, -0.3]);
  E.label(T.sign("LEWISTON", { bg: "#fbf3e6", fg: "#2f4a7a", border: "#2f4a7a", size: 100 }), 1.8, 0.5, [RX + 9.5, 2.6, -1.3]);
  for (const x of [8.6, 10.4]) E.cyl(0.05, 0.05, 2.4, E.mat("#6b4a30"), [RX + x, 0.4, -1.32], { seg: 8 });

  // ================= BÜYÜKANNE (GX) =================
  S.building(GX, -3.5, { w: 7, floors: 1, wall: "#f0d9a8", roof: "#7a3a3a" });
  S.tree(GX - 4.5, -1.5, { type: "round", s: 0.9 });
  E.box(0.9, 0.4, 0.7, E.mat("#9a6a42", { map: T.planks("#9a6a42") }), [GX - 0.15, 0, 0.45]); S.tree(GX + 4.2, -1.8, { type: "pine", s: 0.8 });

  // ================= İDARE (OX) =================
  S.room({ x: OX, w: 8, d: 6, h: 4, wall: T.wallpaper("#5a6a8a", "#4e5e7e", "diamond"), floor: T.planks("#5a3a24"), floorRep: 0.4, window: false, door: false });
  S.desk(OX + 0.4, -2.0, { col: "#4a2a1a" });
  S.frame(OX + 1.7, 2.5, -2.97, { w: 0.8, h: 1.0, kind: "portrait" });
  E.label(T.sign("POSTA İDARESİ", { bg: "#2f3a5a", fg: "#f2c23a", border: "#f2c23a", size: 100, sub: "1914" }), 2.2, 0.6, [OX, 3.3, -2.95]);
  R.rulePoster = E.label(T.sign("İNSAN GÖNDERİLMEZ!", { bg: "#fbf3e6", fg: "#c0261e", border: "#c0261e", size: 96, sub: "YENİ KURAL" }), 2.0, 0.8, [OX - 1.3, 2.0, -2.95]);
  S.hangLamp(OX, 4, -0.4, { col: "#7a5a2a", i: 5 });

  // ================= KARAKTERLER =================
  E.actor("mey", { skin: "#f6dcc0", shirt: "#fbf3e6", jacket: "#3f7ac0", dress: "#e0607a", hair: "long", hairCol: "#a0602a", build: "kid", seed: 4 });
  E.actor("baba", { skin: "#f0cda8", shirt: "#f4efe4", jacket: "#6a4a30", pants: "#4a3a2a", hat: "fedora", hatCol: "#4a3a2a", moustache: "#5a3a20", seed: 8 });
  E.actor("anne", { skin: "#f4d6b8", shirt: "#f4efe4", dress: "#7a5aa0", apron: "#fbf3e6", hair: "bun", hairCol: "#6a3a1a", seed: 14 });
  E.actor("memur", { skin: "#e8c4a0", shirt: "#f4efe4", jacket: "#2f4a7a", tie: "#2b2633", hat: "cap", hatCol: "#2f4a7a", moustache: "#3a2a20", glasses: true, seed: 19 });
  E.actor("akraba", { skin: "#efc8a0", shirt: "#f4efe4", jacket: "#2f4a7a", hat: "cap", hatCol: "#2f4a7a", hair: "short", hairCol: "#2b1d16", seed: 23 });
  E.actor("nine", { skin: "#f2d2b0", shirt: "#f4efe4", dress: "#5a8a6a", apron: "#fbf3e6", hair: "bun", hairCol: "#d4d4dc", glasses: true, seed: 29 });
  E.actor("mudur", { skin: "#f2d2b0", shirt: "#f4efe4", jacket: "#1d1a22", tie: "#b8262e", hair: "part", hairCol: "#bdbdc4", beard: "#cfcfd6", build: "stout", seed: 33 });

  // Mey'in ceketindeki pul + kargo etiketi
  R.stampBig = E.label(T.sign("53¢", { bg: "#fbe6a0", fg: "#c0261e", border: "#c0261e", size: 120, sub: "PUL" }), 0.3, 0.3, [0, 0, 0]);
  R.tag = E.label(T.sign("MEY", { bg: "#e8d2a0", fg: "#3a2a1a", border: "#7a5a2a", size: 110, sub: "BÜYÜKANNEYE" }), 0.32, 0.2, [0, 0, 0]);
  R.stampBig.visible = false; R.tag.visible = false;
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FXL = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const shakeCam = (c, f0, amp, dur) => { const s = E.shake(f, f0, amp, dur); c.pos = c.pos.map((v, i) => v + s[i]); };
  const pop = (f0, n = 8) => Math.max(0.001, X.back(X.span(f, f0, f0 + n)));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, fade = 1;
  // varsayılan: geçici nesneleri gizle / sıfırla
  R.stampBig.visible = false; R.stampBig.rotation.set(0, 0, 0); R.tag.visible = false; R.papers.forEach((p) => (p.visible = false));
  R.koliSign.visible = f >= 233; R.koliSign.scale.setScalar(f >= 233 && f < 250 ? pop(233) : 1);
  R.rulePoster.visible = f >= 893; R.rulePoster.scale.setScalar(f >= 893 && f < 910 ? pop(893) : 1);
  R.pkgG.visible = true; R.needle.rotation.z = 0;
  R.train.position.x = RX; R.wheels.forEach((w) => (w.rotation.z = 0));
  const dressMey = (p, s = 1, stampOn = true, tagOn = true) => {
    if (stampOn) { R.stampBig.visible = true; R.stampBig.position.set(p[0] + 0.1 * s, p[1] + 0.42 * s, p[2] + 0.06); R.stampBig.scale.setScalar(s); }
    if (tagOn) { R.tag.visible = true; R.tag.position.set(p[0] - 0.12 * s, p[1] + 0.36 * s, p[2] + 0.07); R.tag.scale.setScalar(s); R.tag.rotation.set(0, 0, 0.15); }
  };
  const meyP = (x, z, o = {}, y = 0) => ({ id: "mey", pos: [x, y, z], st: st(4, o) });

  switch (sh.name) {
    case "cover": {
      R.train.position.x = RX + 2.5;
      const p = [RX + 8.6, 0.4, 0.2];
      A.push(meyP(p[0], p[2], { face: "wow", arms: "cheer", look: 0, blink: false }, 0.4));
      dressMey(p, 1.0);
      cam = { pos: [RX + 8.65, 1.25, 2.9], look: [RX + 8.62, 1.05, 0.2], fov: 50 };
      dof = { focus: [RX + 8.6, 1.2, 0.2], amount: 7 };
      FXL.push({ kind: "stars", pos: [RX + 8.05, 1.25, 0.35], size: 0.16, t: 0.25 }, { kind: "exclaim", pos: [RX + 9.15, 1.3, 0.35], size: 0.16 });
      overlay = coverTitle(["ÇOCUĞU", "POSTALADILAR!"], 2);
      break;
    }
    case "hook": {
      light = "interior";
      const slide = 1;
      A.push(meyP(0.3, -1.05, { face: "happy", legs: "sit", arms: "wave", look: -0.4 }, 0.95 - 0.4 * (1 - slide)));
      A.push({ id: "baba", pos: [-0.75, 0, -0.5], st: st(8, { face: "smug", arms: "present", look: 0.5, talk: E.talk(f, 2, 40) }) });
      A.push({ id: "anne", pos: [-1.5, 0, -0.9], st: st(14, { face: "happy", arms: "hip", look: 0.5 }) });
      A.push({ id: "memur", pos: [0.95, 0, -2.0], st: st(19, { face: f >= 41 ? "shock" : "neutral", arms: f >= 41 ? "up" : "hang", look: -0.6, sweat: f >= 48 }), flip: true });
      cam = E.camAt(f, [{ f: 2, pos: [0.05, 1.75, 3.6], look: [0.1, 1.45, -1.2], fov: 50 }, { f: 71, pos: [0.1, 1.7, 3.0], look: [0.1, 1.45, -1.2], fov: 50 }]);
      dof = { focus: [0.2, 1.4, -1.1], amount: 2 };
      if (f >= 41) { FXL.push({ kind: "exclaim", pos: [0.95, 2.05, -2.0], size: 0.3 * pop(41) }); shakeCam(cam, 41, 0.02, 6); }
      break;
    }
    case "glue": {
      light = "interior";
      const p = [0.3, 0.95, -1.05];
      const on = f >= 82;
      A.push(meyP(p[0], p[2], { face: on ? "laugh" : "wow", legs: "sit", arms: "hang", look: -0.3 }, p[1]));
      A.push({ id: "baba", pos: [-0.35, 0, -0.75], st: st(8, { face: on ? "grin" : "determined", arms: "hip", look: 0.6 }) });
      if (f >= 74) { const q = X.easeIn ? X.easeIn(X.span(f, 74, 82)) : X.span(f, 74, 82) ** 2; R.stampBig.visible = true;
        R.stampBig.position.set(p[0] + 0.1 - 1.1 * (1 - q), p[1] + 0.42 + 1.3 * (1 - q), p[2] + 0.06); R.stampBig.rotation.set(0, 0, (1 - q) * 3); R.stampBig.scale.setScalar(on ? 1 + 0.25 * (1 - X.easeOut(X.span(f, 82, 88))) : 1); } else R.stampBig.rotation.set(0, 0, 0);
      cam = E.camAt(f, [{ f: 72, pos: [0.15, 1.65, 1.5], look: [0.2, 1.5, -1.1], fov: 46 }, { f: 107, pos: [0.2, 1.62, 1.15], look: [0.25, 1.5, -1.1], fov: 46 }]);
      dof = { focus: [0.3, 1.3, -1.0], amount: 4 };
      if (on) { overlay = stamp("PUL!", 1 + 0.15 * (1 - X.easeOut(X.span(f, 82, 88)))); shakeCam(cam, 82, 0.02, 6); FXL.push({ kind: "burst", pos: [0.42, 1.4, -0.95], size: 0.25 * pop(82), t: X.span(f, 82, 96) }); }
      break;
    }
    case "year": {
      flash = 0.6 * flashIn(108, 5);
      A.push({ id: "baba", pos: [EXX + 0.95, 0, 0.6], st: st(8, { face: "happy", arms: "hip", look: 0.4 }) });
      A.push(meyP(EXX + 1.55, 0.7, { face: "happy", arms: "wave", look: -0.4 }));
      cam = E.camAt(f, [{ f: 108, pos: [EXX, 2.6, 9.5], look: [EXX, 2.2, -2], fov: 52 }, { f: 179, pos: [EXX, 2.3, 8.0], look: [EXX, 2.1, -2], fov: 52 }]);
      dof = { focus: [EXX, 1.5, 0.5], amount: 1 };
      if (f < 152) overlay = badge("1914", pop(110, 8));
      else overlay = nameCard("IDAHO · ABD", "Grangeville kasabası");
      break;
    }
    case "service": {
      light = "interior";
      A.push({ id: "memur", pos: [0.85, 0, -0.6], st: st(19, { face: f >= 233 ? "grin" : "happy", arms: "hold", prop: { kind: "letter", hand: "r" }, talk: E.talk(f, 182, 228), look: -0.3 }) });
      cam = E.camAt(f, [{ f: 180, pos: [0.4, 1.5, 3.2], look: [0.4, 1.5, -3], fov: 52 }, { f: 265, pos: [0.35, 1.55, 2.5], look: [0.35, 1.6, -3], fov: 52 }]);
      dof = { focus: [0.7, 2.4, -3], amount: 2 };
      if (f >= 233) { FXL.push({ kind: "sparkle", pos: [-0.1, 3.5, -3.3], size: 0.6, t: ((f - 233) % 24) / 24 }); shakeCam(cam, 233, 0.02, 6); }
      break;
    }
    case "weight": {
      // önce koli tartılır; "her şey" anında koli kalkar, Mey teraziye çıkar
      light = "interior";
      const meyOn = f >= 310;
      R.pkgG.visible = !meyOn;
      let ang;
      if (!meyOn) ang = 0.6 * X.easeOut(X.span(f, 274, 284));
      else ang = 0.6 + 1.0 * X.easeOut(X.span(f, 314, 328)) + 0.08 * Math.sin((f - 314) / 2) * Math.max(0, 1 - (f - 314) / 30);
      R.needle.rotation.z = -ang;
      if (meyOn) A.push(meyP(-1.6, 0.25, { face: f >= 320 ? "grin" : "happy", arms: "cheer", look: 0.4 }, 0.12 + 0.15 * Math.max(0, 1 - (f - 310) / 6)));
      else A.push(meyP(-2.5, 0.6, { face: "happy", arms: "hang", look: 0.7 }));
      A.push({ id: "memur", pos: [-0.6, 0, 0.4], st: st(19, { face: meyOn ? "shock" : "neutral", arms: meyOn ? "up" : "point", look: -0.7, sweat: meyOn }), flip: true });
      cam = E.camAt(f, [{ f: 266, pos: [-1.15, 1.4, 4.2], look: [-1.2, 1.0, 0], fov: 50 }, { f: 363, pos: [-1.2, 1.35, 3.6], look: [-1.25, 1.0, 0], fov: 50 }]);
      dof = { focus: [-1.3, 1.2, 0.2], amount: 2 };
      if (meyOn) FXL.push({ kind: "exclaim", pos: [-0.35, 2.5, 0.4], size: 0.35 * pop(314) });
      overlay = badge("SINIR: 50 LİBRE", pop(270, 8), 1600, "#ffffff", 100);
      break;
    }
    case "family": {
      light = "interior";
      A.push({ id: "baba", pos: [HX - 0.5, 0, -1.55], st: st(8, { face: f >= 456 ? "grin" : "think", arms: f >= 456 ? "point" : "chin", talk: E.talk(f, 384, 410), look: 0.5 }) });
      A.push({ id: "anne", pos: [HX + 0.6, 0, -1.6], st: st(14, { face: f >= 456 ? "happy" : "think", arms: f >= 456 ? "hip" : "count", look: -0.5 }), flip: true });
      A.push(meyP(HX + 0.8, -0.2, { face: "happy", arms: "wave", look: -0.6 }));
      cam = E.camAt(f, [{ f: 364, pos: [HX + 0.2, 1.75, 4.2], look: [HX + 0.2, 1.4, -1.0], fov: 52 }, { f: 485, pos: [HX + 0.2, 1.7, 3.5], look: [HX + 0.2, 1.4, -1.0], fov: 52 }]);
      dof = { focus: [HX, 1.4, -1.2], amount: 2 };
      if (f < 413) FXL.push({ kind: "question", pos: [HX - 0.3, 2.45, -1.5], size: 0.3 });
      else if (f >= 456) FXL.push({ kind: "idea", pos: [HX - 0.3, 2.45, -1.5], size: 0.35 * pop(456) });
      overlay = priceCards(f >= 413 ? pop(413) : 0, f >= 456 ? pop(456) : 0);
      break;
    }
    case "stampjacket": {
      light = "interior";
      const p = [0.25, 0.95, -1.05];
      const on = f >= 580;
      A.push(meyP(p[0], p[2], { face: on ? "laugh" : "happy", legs: "sit", arms: "hang", look: 0.5 }, p[1]));
      A.push({ id: "memur", pos: [1.1, 0, -2.0], st: st(19, { face: "determined", arms: f >= 566 ? "present" : "hold", prop: f < 566 ? { kind: "ticket", hand: "r" } : undefined, look: -0.6 }), flip: true });
      dressMey(p, 1, f >= 566, true);
      if (f >= 566) { const q = X.span(f, 566, 580) ** 2; R.stampBig.position.x += 0.9 * (1 - q); R.stampBig.position.y += 0.5 * (1 - q); R.stampBig.rotation.set(0, 0, -(1 - q) * 3); R.stampBig.scale.setScalar(on ? 1 + 0.25 * (1 - X.easeOut(X.span(f, 580, 586))) : 1); }
      cam = E.camAt(f, [{ f: 486, pos: [0.5, 1.45, 2.4], look: [0.55, 1.35, -1.3], fov: 48 }, { f: 609, pos: [0.45, 1.42, 1.8], look: [0.45, 1.35, -1.2], fov: 48 }]);
      dof = { focus: [0.4, 1.6, -1.2], amount: 3 };
      if (f < 545) overlay = nameCard("MEY", "4 yaşında");
      else overlay = badge("53 SENT", pop(545, 8), 1600, "#ffe14a", 150);
      if (on) { FXL.push({ kind: "burst", pos: [0.37, 1.4, -0.95], size: 0.22 * pop(580), t: X.span(f, 580, 594) }); shakeCam(cam, 580, 0.02, 6); }
      break;
    }
    case "train": {
      const d = t * 0.12, tx = RX - 10 + d;
      R.train.position.x = tx;
      R.wheels.forEach((w) => (w.rotation.z = -d / w.userData.r));
      R.smoke.forEach((s, i) => { const k = ((t + i * 10) % 30) / 30; s.position.set(4.4 - k * 2.5, 2.4 + k * 1.4, 0); s.scale.setScalar(0.6 + k * 1.2); });
      const dx = tx - 3.4 + 0.6;
      A.push(meyP(dx - 0.25, -1.96, { face: "laugh", arms: "wave", look: 0 }, 0.6));
      A.push({ id: "akraba", pos: [dx + 0.4, 0.6, -1.97], st: st(23, { face: "happy", arms: "hang", look: -0.5 }) });
      cam = { pos: [dx + 0.5 - t * 0.004, 1.7, 3.4 - t * 0.006], look: [dx + 0.15, 1.45, -2.2], fov: 50 };
      dof = { focus: [dx, 1.5, -2.0], amount: 1 };
      if (f >= 655) overlay = kmBadge(117 * X.easeOut(X.span(f, 655, 690)), pop(655));
      break;
    }
    case "deliver": {
      const signed = f >= 728;
      A.push({ id: "akraba", pos: [GX + 0.5, 0, 0.2], st: st(23, { face: "happy", arms: "hold", prop: { kind: "paper", hand: "r" }, look: -0.5 }), flip: true });
      A.push(meyP(GX - 0.15, 0.5, { face: "laugh", arms: "cheer", look: -0.5 }, 0.4));
      A.push({ id: "nine", pos: [GX - 0.9, 0, 0.1], st: st(29, { face: signed ? "laugh" : "wow", arms: "holdR", prop: { kind: "pen", hand: "r" }, look: 0.5 }) });
      dressMey([GX - 0.15, 0.4, 0.5], 1, true, true);
      cam = E.camAt(f, [{ f: 700, pos: [GX - 0.15, 1.3, 4.4], look: [GX - 0.15, 1.05, 0], fov: 50 }, { f: 757, pos: [GX - 0.15, 1.25, 3.8], look: [GX - 0.15, 1.05, 0], fov: 50 }]);
      dof = { focus: [GX - 0.15, 1.2, 0.3], amount: 2 };
      if (signed) FXL.push({ kind: "check", pos: [GX + 0.6, 2.25, 0.25], size: 0.3 * pop(728) }, { kind: "hearts", pos: [GX - 0.5, 1.8, 0.5], size: 0.3, t: ((f - 728) % 30) / 30 });
      overlay = badge("TESLİM EDİLDİ", signed ? pop(728) : 0, 330, "#7ee07a", 120);
      break;
    }
    case "news": {
      cam = { pos: [EXX, 2.0, 4.6], look: [EXX, 2.0, 0], fov: 50 };
      dof = { focus: [EXX, 2.0, 1.5], amount: 3 };
      [761, 780, 796].forEach((f0, i) => {
        if (f < f0) return; const g = R.papers[i]; g.visible = true;
        const p = X.easeOut(X.span(f, f0, f0 + 10));
        g.position.set(EXX + [-0.35, 0.35, 0][i] * p, 2.0 + [0.25, -0.2, 0.05][i] * p, 1.5 + i * 0.12);
        g.rotation.set(0, 0, (1 - p) * 6.28 * (i % 2 ? -1 : 1) + [-0.15, 0.12, -0.05][i]);
        g.scale.setScalar(0.2 + 0.8 * p);
      });
      shakeCam(cam, 796, 0.02, 6);
      break;
    }
    case "rule": {
      light = "interior";
      const after = f >= 893;
      A.push({ id: "mudur", pos: [OX + 0.25, 0, -0.9], st: st(33, { face: after ? "determined" : "angry", arms: after ? "point" : "hip", talk: E.talk(f, 818, 870), look: after ? -0.8 : 0 }), flip: after });
      cam = E.camAt(f, [{ f: 816, pos: [OX - 0.5, 1.5, 4.0], look: [OX - 0.5, 1.2, -1.5], fov: 52 }, { f: 919, pos: [OX - 0.55, 1.45, 3.4], look: [OX - 0.55, 1.2, -1.6], fov: 52 }]);
      dof = { focus: [OX, 1.5, -1.6], amount: 2 };
      if (after) { overlay = stamp("YASAK!", 1 + 0.15 * (1 - X.easeOut(X.span(f, 893, 899)))); shakeCam(cam, 893, 0.03, 6); }
      else overlay = nameCard("POSTA İDARESİ", "ABD · 1914");
      break;
    }
    case "final": {
      light = "interior";
      cam = E.camAt(f, [{ f: 920, pos: [OX, 1.8, 3.4], look: [OX, 1.6, -1.6], fov: 50 }, { f: 1039, pos: [OX, 1.75, 2.8], look: [OX, 1.6, -1.6], fov: 50 }]);
      dof = { focus: 2, amount: 12 };
      overlay = ruleBook(f >= 962 ? pop(962, 8) : 0, f >= 994 ? X.span(f, 994, 1004) : 0);
      fade = 1 - X.span(f, 1028, 1039) * 0.4;
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FXL, flash, overlay, fade, caption: sh.name === "cover" ? false : undefined };
}
