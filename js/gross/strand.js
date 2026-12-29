'use strict';
/* Dorfstrand und Hafen: Schirme, Liegen, Strandkörbe, Rettungsturm, Umkleide, Sandburg, Glut im Lagerfeuer, Bohlenkai, Hafenhütte, Ladebaum, Fanggeschirr.
   Jedes Stück steht in einer Liste [Name, x, z, Drehung, Freiraum, Bau, Sperre]. Beim Bauen wird geprüft, ob die Stelle frei ist (Selbstgebautes, Fahrzeuge, Wege, Aktivitäten); sonst bleibt das Stück weg. */
const Strand = (() => {
  const T = THREE, PI = Math.PI, X = Insel.x, F = Form, sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
  const HOLZ = '#a07a55', HELL = '#c39d70', DUNKEL = '#6f4f38', GRAU = '#a1917d', CREME = '#f1e6cf', SEIL = '#c9ad78', ROT = '#bf5340', PETROL = '#3f7f80', SAND = '#dcc08a', EISEN = '#4a4d52';
  const TUCH = ['tuch', { schnee:.25 }], TUCH2 = ['tuch', { schnee:.25, zwei:true }], FREI = { schnee:0 };

  /* ---------- eigene Formen ---------- */
  const halm = (() => { let g = null; return () => g ||= (() => { const z = F.wuerfel(11), p = [], m = [], I = []; for (let i = 0; i < 15; i++) { const a = z() * PI * 2, r = z() * .5, h = 1.3 + z() * 1.5, w = .5 + z() * 1.1, b = .06 + z() * .03, x = cos(a) * r, y = sin(a) * r, s = p.length / 3; for (let j = 0; j < 4; j++) { const t = j / 3, o = r + w * t * t, k = b * (1 - t * .92), qx = cos(a) * o, qz = sin(a) * o, qy = h * (t - t * t * .22) - .1; for (const e of [-1, 1]) { p.push(qx - sin(a) * k * e, qy, qz + cos(a) * k * e); m.push(qy, e * k, qy, e * k); } if (j) { const n = s + j * 2; I.push(n - 2, n - 1, n, n - 1, n + 1, n); } } } const g_ = F.geo(p, null, m, I); g_.userData.geteilt = true; return g_; })(); })();
  const HALM = ['#a9a562', '#8f9a58', '#c2b06c', '#9aa468'];
  const duene = (W, n, breit, tief) => { for (let i = 0; i < n; i++) { const a = W.zufall() * PI * 2, r = Math.sqrt(W.zufall()), g = .8 + W.zufall() * .6; W.t(halm(), ['laub', { zwei:true, schnee:.35 }], W.wahl(HALM), cos(a) * r * breit, 0, sin(a) * r * tief, 0, W.zufall() * 6, 0, g); } };
  function treibholz(W, l = 7, s = 0) { const p = []; for (let i = 0; i <= 6; i++) p.push([(i / 6 - .5) * l, .28 + sin(i * 1.7 + s) * .12, sin(i * .9 + s) * .45]); W.t(F.rohr(p, t => .42 * (1 - t * .55), 18, 9), 'rinde', '#b3a593'); W.t(F.rohr([[l * .05, .4, 0], [l * .16, 1.1, .5], [l * .3, 1.5, 1.2]], t => .2 * (1 - t * .7), 8, 6), 'rinde', '#a89985'); W.t(F.rohr([[-l * .25, .4, 0], [-l * .3, .9, -.7], [-l * .2, 1.0, -1.5]], t => .17 * (1 - t * .7), 8, 6), 'rinde', '#a89985'); }
  function sandburg(W) {
    const S = ['putz', { schnee:.15, rau:1.15 }], f = SAND, d = '#c9a870'; W.t(F.dreh([[0, 0], [3.5, 0], [3.1, .22], [2.7, .55], [0, .62]], 30), S, d);
    const turm = (x, z, r, h, spitz) => { W.t(F.dreh([[0, 0], [r * 1.18, 0], [r, h * .8], [r * 1.16, h * .84], [r * 1.16, h], [0, h]], 16), S, f, x, .5, z); if (spitz) W.t(F.dreh([[0, 0], [r * .95, 0], [r * .55, r * .9], [0, r * 1.9]].reverse().map(q => q).reverse(), 14), S, d, x, .5 + h, z); else for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; W.k(S, f, r * .42, .26, .2, x + sin(a) * r * .98, .5 + h + .12, z + cos(a) * r * .98, a, 0, 0, 0); } W.k(S, '#8f7146', .2, .42, .12, x, .5 + h * .45, z + r * 1.02); };
    const e = 1.75; for (const [x, z] of [[-e, -e], [e, -e], [e, e], [-e, e]]) turm(x, z, .55, 1.5); turm(0, -.25, .82, 2.5, true);
    for (const [x, z, r] of [[0, -e, 0], [e, 0, PI / 2], [-e, 0, PI / 2]]) W.bei(x, .5, z, r, () => { W.k(S, f, 2.6, .95, .42, 0, .45, 0); for (let i = 0; i < 5; i++) W.k(S, f, .3, .26, .42, -1.04 + i * .52, 1.02, 0, 0, 0, 0, 0); });
    for (const s of [-1, 1]) W.k(S, f, .85, .95, .42, s * .95, .95, e); W.k(S, f, 2.4, .3, .42, 0, 1.55, e); for (let i = 0; i < 5; i++) W.k(S, f, .3, .26, .42, -1.04 + i * .52, 1.8, e, 0, 0, 0, 0); W.k('bohlen', HOLZ, .95, .08, 1.3, 0, .56, e + .75, 0, .16);
    W.s('holz', HELL, [0, 4.0, -.25], [0, 5.5, -.25], .05); W.t(F.tuch((u, v) => [u * .95, 5.45 - v * .6 * (1 - u * .75) - u * .12, -.25 + sin(u * 5) * .08], 5, 2, .03), ['tuch', FREI], ROT);
    for (let i = 0; i < 7; i++) { const a = i * .9 + .5; W.t(F.kugel(.13, 7), ['lack', FREI], ['#f3e6d2', '#e7b7a2', '#cfd8d4'][i % 3], sin(a) * 2.95, .42, cos(a) * 2.95, 0, a, 0, 1, .55, .8); }
    W.bei(3.6, 0, 1.2, .5, () => { W.t(F.dreh([[0, .05], [.42, .05], [.55, .95], [.6, .95], [.6, 1.02], [.5, 1.02], [.4, .15], [0, .15]], 16), 'lack', PETROL); W.t(F.rohr([[-.55, .95, 0], [-.4, 1.4, .1], [0, 1.6, .15], [.4, 1.4, .1], [.55, .95, 0]], .035, 12, 5), 'metall', '#b9bfc2'); W.s('holz', HELL, [.9, .1, .4], [1.7, .55, .9], .06); W.k('lack', ROT, .4, .06, .55, .75, .06, .3, .5); });
  }
  function rettungsturm(W) { // 5 breit, Plattform auf 6, Blick nach +z
    const y = 6; for (const s of [-1, 1]) { W.balk([s * 2.7, -.4, 2.3], [s * 2.1, y, 1.9], .42, .42, 'balken', HELL); W.balk([s * 2.7, -.4, -2.3], [s * 2.1, y, -1.9], .42, .42, 'balken', HELL); W.balk([s * 2.55, 1.2, -2.2], [s * 2.2, 5.2, 1.95], .26, .16, 'balken', HOLZ); W.balk([s * 2.55, 1.2, 2.2], [s * 2.2, 5.2, -1.95], .26, .16, 'balken', HOLZ); }
    for (const z of [-1.95, 1.95]) W.k('balken', HOLZ, 5.4, .36, .3, 0, y - .1, z); for (let i = 0; i < 8; i++) W.k('bohlen', W.ton('#b98f63', .05), .68, .16, 5, -2.45 + i * .7, y + .16, 0);
    W.gelaender([[-2.5, y + .24, 2.3], [-2.5, y + .24, -2.3], [2.5, y + .24, -2.3], [2.5, y + .24, 2.3]], { h:2, art:'kreuz', farbe:CREME, pfosten:5 });
    W.wand([-1.9, y + .24, .5], [1.9, y + .24, .5], 5.4, 'holz', '#e9dcc2', { dicke:.16, oeffnungen:[{ x:1.9, y:1.7, b:2.6, h:2.4, fenster:false }] }); W.k('holz', ROT, 3.86, .7, .1, 0, y + .95, .56);
    for (const s of [-1, 1]) { W.k('holz', '#e9dcc2', .16, 5.4, 2.4, s * 1.9, y + 2.94, -.75); W.k('holz', ROT, .1, .7, 2.42, s * 1.98, y + .95, -.75); } W.k('bohlen', HELL, 3, .14, .9, 0, y + 2, .1);
    W.pultdach(0, y + 5.6, -.6, 0, { b:4.2, t:2.8, h:.9, stoff:'schindel', farbe:PETROL, dicke:.25, ueber:.7, ort:.5, rinne:false });
    W.bei(0, 0, -2.4, PI, () => { for (const s of [-1, 1]) W.balk([s * .8, 0, 2.4], [s * .8, y + .3, .1], .3, .16, 'balken', HELL); for (let i = 1; i < 9; i++) W.k('holz', HOLZ, 1.6, .14, .44, 0, i * .68, 2.4 - i * .26); });
    reif(W, 0, y + 1.35, 2.42, .8); W.s('holz', HELL, [2.5, y, -2.3], [2.5, y + 9.4, -2.3], .1, .07); W.t(F.tuch((u, v) => [2.5 + u * 2.6, y + 9.2 - v * 1.5 - u * u * .35, -2.3 + sin(u * 6 + v) * .18], 9, 3, .04), ['tuch', FREI], ROT); W.k(['tuch', FREI], '#e8c25a', .02, .02, .02, 2.5, y + 9, -2.3);
  }
  function umkleide(W) { // drei Kabinen, 9 breit, Türen nach +z
    const l = [[PETROL, '#dfe9e2'], ['#d8a04a', '#f3e8cf'], [ROT, '#f0dfd0']]; W.k('bohlen', '#b08a62', 10.4, .3, 6.6, 0, .12, .8); for (const x of [-4.8, 0, 4.8]) W.k('balken', DUNKEL, .5, .6, 6, x, -.12, .8);
    l.forEach(([f, w], i) => W.bei((i - 1) * 3.25, .27, -.4, 0, () => { W.wand([-1.45, 0, 1.6], [1.45, 0, 1.6], 6.4, 'holz', w, { dicke:.18, giebel:1.5, hoch:true, oeffnungen:[{ x:1.45, y:0, b:1.9, h:5.7, art:'bogen' }] }); W.wand([1.45, 0, -1.5], [-1.45, 0, -1.5], 6.4, 'bohlen', w, { dicke:.18, giebel:1.5, hoch:true }); for (const s of [-1, 1]) W.k('bohlen', w, .18, 6.4, 3, s * 1.36, 3.2, 0);
      for (const s of [-1, 1]) W.k('holz', f, .26, 6.3, .12, s * 1.34, 3.15, -1.64); W.k('holz', f, 2.44, .34, .12, 0, .3, -1.64); W.k('holz', f, 2.44, .2, .1, 0, 3.1, -1.63); W.k('glas', '#4d6468', 1.1, 1.3, .06, 0, 4.6, -1.61); for (const s of [-1, 1]) { W.k('holz', CREME, .16, 1.62, .14, s * .6, 4.6, -1.66); W.k('holz', CREME, 1.36, .16, .14, 0, 4.6 + s * .73, -1.66); } W.k('holz', CREME, .08, 1.3, .1, 0, 4.6, -1.65); W.k('holz', CREME, 1.6, .12, .3, 0, 3.8, -1.7); W.satteldach(0, 6.35, 0, 0, { b:2.9, t:3.2, h:1.55, stoff:'schindel', farbe:f, ueber:.38, ort:.45, dicke:.22, sparren:false, giebel:false });
      for (let k = 0; k < 4; k++) W.t(F.tuch((u, v) => [-.9 + (k + u) * .45, 5.0 - v * 4.3, 1.35 + sin((k + u) * PI * 2) * .13], 4, 1, .04), TUCH, k % 2 ? CREME : f); W.s('eisen', EISEN, [-.95, 5.05, 1.35], [.95, 5.05, 1.35], .05); W.s('holz', HOLZ, [-.95, .1, 1.75], [.95, .1, 1.75], .09); }));
    W.k('holz', HELL, 5.2, .26, 1.3, 0, 1.72, 3.1); for (const s of [-1, 1]) W.k('balken', HOLZ, .4, 1.4, 1.1, s * 1.9, .95, 3.1); Dinge.laterne(W, 5.9, 0, 3.2, PI, { art:'holz' });
  }
  const netzhaufen = W => { Dinge.netz(W, 0, 0, 0, 0, { art:'haufen' }); };
  function huette(W, text = 'HAFENMEISTER') { // Hafenhütte 9 x 8, Tor nach +z
    const w = '#a8503f', c = '#efe4cc'; W.wand([-4.6, 0, 4], [4.6, 0, 4], 8.4, 'holz', w, { giebel:4.6, hoch:true, grund:.6, sockel:{ h:.9 }, oeffnungen:[{ x:3.3, y:0, b:4.4, h:7, tuer:{ art:'tor', farbe:'#3d6f70', rahmen:c } }, { x:7.2, y:3, b:2, h:3, fenster:{ rahmen:c, sprossen:[2, 2] } }] });
    W.wand([4.6, 0, -4], [-4.6, 0, -4], 8.4, 'holz', w, { giebel:4.6, hoch:true, grund:.6, sockel:{ h:.9 } }); W.wand([4.6, 0, 4], [4.6, 0, -4], 8.4, 'holz', w, { hoch:true, grund:.6, sockel:{ h:.9 }, oeffnungen:[{ x:4, y:3, b:2.8, h:3.4, fenster:{ rahmen:c, laden:'#3d6f70' } }] }); W.wand([-4.6, 0, -4], [-4.6, 0, 4], 8.4, 'holz', w, { hoch:true, grund:.6, sockel:{ h:.9 }, oeffnungen:[{ x:4, y:3, b:2.8, h:3.4, fenster:{ rahmen:c, laden:'#3d6f70' } }] });
    for (const x of [-4.6, 4.6]) for (const z of [-4, 4]) W.k('balken', c, .5, 8.4, .5, x, 4.2, z); W.satteldach(0, 8.4, 0, 0, { b:9.2, t:8, h:4.6, stoff:'schindel', farbe:'#6f7f86', ueber:1, ort:.9 }); W.balk([0, 11.6, 3.6], [0, 11.6, 6.2], .4, .4, 'balken', DUNKEL); W.t(F.ring(.35, .07, 16, 6), 'eisen', EISEN, 0, 11.05, 5.9); W.s('strick', SEIL, [0, 10.7, 5.9], [0, 8.3, 5.9], .05);
    Dinge.laterne(W, 4.3 - 6.9 + 3.35, 0, 4.05, 0, { art:'wand' }); Dinge.tafel(W, -1.3, 8.6, 4.12, 0, { text, b:5, h:1, farbe:'#fff4dc', grund:'#3d6f70' }); reif(W, 3.6, 7.35, 4.2, .62);
  }

  /* ---------- Ort: Liste prüfen und bauen ---------- */
  const da = []; // stehende Stücke [x, z, Halbmesser, Ort]
  function frei(x, z, r, nass, liegt) {
    if (typeof S !== 'undefined' && S?.bauten?.some(b => hyp(b.x - x, b.z - z) < r + (b.r || 1.6))) return false;
    if (window.Fahrzeug?.STAND?.some(t => hyp(t.x - x, t.z - z) < r + t.e.l * .7)) return false;
    if (nass) return true; if (X.hoehe(x, z) < Gelaende.wasser(x, z) + .1) return false; if (liegt) return true;
    if (altBelegt?.(x, z, r * .6)) return false; const w = Gelaende.naechst(x, z); return !(w && w.d < r * .7 + 1.5 + Gelaende.WEG[w.weg].b);
  }
  let altBelegt = null;
  function ort(id, x, z, weit, liste, dazu) {
    for (const [, px, pz, , raum, , sp, m = {}] of liste) if (!m.nass && (sp > 0 || m.kreise || m.liegt)) { const q = (raum + 1.5) ** 2; (X.kahl ||= []).push((a, b) => (a - px) ** 2 + (b - pz) ** 2 < q); Gelaende.FLAECHE.push({ x:px, z:pz, m:raum + 1.5, y:0, f:(a, b) => Math.max(0, hyp(a - px, b - pz) - raum - 1) }); } // hier wächst nichts
    const o = Gross.neu({ id, x, z, weit, bau() {
      const t0 = performance.now(), W = F.werk(id.length * 7), O = o; o.liste = liste; o.weggelassen = []; if (id === 'dorfstrand') raeume(); for (let i = da.length; i--;) if (da[i][3] === id) da.splice(i, 1); o.lampen = [];
      for (const [n, px, pz, r, raum, tu, sp = raum * .8, m = {}] of liste) { if (m.nass && !Number.isFinite(Gelaende.wasser(px, pz)) || !frei(px, pz, raum, m.nass || m.hoch !== undefined, m.liegt)) { (o.weggelassen ||= []).push(n); continue; } const y = (m.hoch !== undefined ? Gelaende.MEER + 1.3 : m.nass ? Gelaende.wasser(px, pz) : m.y ?? Math.min(X.hoehe(px, pz), X.hoehe(px + 1, pz), X.hoehe(px, pz + 1))) - O.y; W.bei(px - O.x, y, pz - O.z, r, () => tu(W), m.gr || 1); if (sp > 0 || m.kreise) for (const [u, v, q] of m.kreise || [[0, 0, sp]]) da.push([px + u * cos(r) + v * sin(r), pz - u * sin(r) + v * cos(r), q, id]); }
      const g = dazu?.(W, O) || W.fertig(); if (!g.name) g.name = id; Strand.zeit[id] = Math.round((performance.now() - t0) * 10) / 10; return g; }, weg() { o.lampen = []; }, takt:(dt, z_, g) => o.lebt?.(dt, z_, g) });
    return o;
  }
  const kahn = o => W => Kai.kahn(W, 0, 0, 0, 0, o); // leichtes Boot aus kai.js
  const B = (l => (n, o) => W => Dinge[n](W, 0, 0, 0, 0, o))(); // fertiges Ding als Bauteil
  const nah = (x, z) => { const q = []; for (const d of da) if (Math.abs(d[0] - x) < d[2] && Math.abs(d[1] - z) < d[2] && hyp(d[0] - x, d[1] - z) < d[2]) return true; return false; };
  /* Strandschirm: acht gespannte Bahnen mit Saum, Streben und Knauf */
  function sonnendach(W, f, g, fuss) { // fuss: Steinfuß statt Sandhügel
    const R = 3.9, n = 8, bahn = (a, q) => [sin(a) * q, cos(a) * q], P = F.tuch((u, v) => { const a = (u - .5) * 2 * PI / n, c = cos(a * n / 2), q = .1 + v * (R - .1) * (1 - .07 * v * c), [x, z] = bahn(a, q); return [x, 8.1 - Math.pow(v, 1.3) * 1.75 - .14 * v * c, z]; }, 3, 4, 0), V = F.tuch((u, v) => { const a = (u - .5) * 2 * PI / n, c = cos(a * n / 2), [x, z] = bahn(a, R * (1 - .07 * c)); return [x, 6.35 - .14 * c - v * (.3 + .26 * Math.abs(sin(u * PI))), z]; }, 5, 1, 0);
    if (fuss) W.t(F.dreh([[0, 0], [.95, 0], [.95, .25], [.3, .45], [0, .5]], 16), 'quader', '#b9ae9a'); else W.t(F.dreh([[0, 0], [1.5, 0], [1.1, .3], [.4, .55], [0, .6]], 14), ['putz', { schnee:.3 }], SAND); W.s('holz', HELL, [0, .2, 0], [0, 8.2, 0], .13, .1, 9); W.t(F.kugel(.2, 9), 'lack', f, 0, 8.3, 0);
    for (let i = 0; i < n; i++) { const w = i * 2 * PI / n, k = w + PI / n; W.t(P, TUCH2, i % 2 ? f : g, 0, 0, 0, 0, w); W.t(V, TUCH2, i % 2 ? g : f, 0, 0, 0, 0, w); W.s('holz', HELL, [sin(k) * .12, 7.93, cos(k) * .12], [sin(k) * (R - .1), 6.28, cos(k) * (R - .1)], .045, .035, 5); W.s('holz', HELL, [sin(k) * .15, 6, cos(k) * .15], [sin(k) * 1.9, 7.08, cos(k) * 1.9], .035, .035, 5); } W.t(F.walze(.24, .24, .3, 9), 'holz', HOLZ, 0, 5.87, 0);
  }
  /* Liegestuhl: zwei gekreuzte Holzrahmen, dazwischen gestreiftes Tuch; Blick nach +z */
  function liegestuhl(W, f, hand) {
    for (const s of [-1, 1]) { W.balk([s * 1.1, .08, 2.5], [s * 1.1, 3.7, -1.75], .24, .15, 'holz', HELL); W.balk([s * .92, .08, -1.6], [s * .92, 2.0, 1.75], .24, .15, 'holz', HOLZ); W.balk([s * 1.1, 2.65, -.5], [s * 1.02, .3, -1.95], .16, .12, 'holz', HOLZ); W.t(F.walze(.09, .09, .36, 8), 'eisen', EISEN, s * 1.18, 1.2, .5, 0, 0, PI / 2); }
    for (const [y, z, b] of [[3.62, -1.66, 2.5], [1.92, 1.65, 2.1], [.18, 2.4, 2.4], [.2, -1.5, 2]]) W.s('holz', HELL, [-b / 2, y, z], [b / 2, y, z], .09, .09, 7);
    const bahn = t => { const z = 1.72 - t * 3.42; return [2.02 - .98 * sin(Math.min(1, t * 1.25) * PI) * .95 + Math.pow(t, 1.7) * 1.7, z]; }; for (let i = 0; i < 5; i++) W.t(F.tuch((u, v) => { const [y, z] = bahn(v); return [-.86 + (i + u) * .344, y, z]; }, 1, 9, -.06), TUCH, i % 2 ? CREME : f); W.k(TUCH, CREME, 1.6, .32, .62, 0, 3.4, -1.25, 0, .9, 0, .12);
    if (hand) W.t(F.tuch((u, v) => { const o = v < .5; return [1.0 + (o ? -.35 + v * .75 : .05 + (v - .5) * .14), o ? 1.99 : 1.99 - (v - .5) * 1.7, .55 + u * .8 - (o ? 0 : 0)]; }, 2, 8, .05), TUCH, hand);
  }
  /* Strandkorb: Weidengeflecht mit runder Haube, gestreiftes Polster und Markise, zwei Schubkästen */
  function korb(W, f) {
    const G = ['strick', { schnee:.35 }], KO = '#cfa871', b = 4, l = [[-1.35, .25], [1.3, .25], [1.35, 1.9], [.75, 2.5], [.55, 3.3], [.85, 4.4], [.5, 5.1], [-.35, 5.3], [-1.2, 4.9], [-1.65, 3.4], [-1.5, 1.6]];
    for (const s of [-1, 1]) { W.t(F.platte(l, .18, .05), G, KO, s * b / 2 + .09, 0, 0, 0, -PI / 2); W.t(F.rohr([...l, l[0]].map(q => [s * b / 2, q[1], q[0]]), .1, 13, 5), 'holz', HOLZ); W.balk([s * 1.6, .1, -1.6], [s * 1.6, .1, 1.6], .34, .24, 'balken', DUNKEL); }
    W.k(G, KO, b, 1.4, 2.5, 0, .95, 0); const r = [[-1.45, 1.5], [-1.62, 3.4], [-1.17, 4.9], [-.35, 5.27], [.5, 5.08]]; W.t(F.tuch((u, v) => { const k = v * 4, i = Math.min(3, Math.floor(k)), t = k - i; return [(u - .5) * b, r[i][1] + (r[i + 1][1] - r[i][1]) * t, r[i][0] + (r[i + 1][0] - r[i][0]) * t]; }, 1, 8, -.14), G, KO);
    for (let i = 0; i < 7; i++) { const c = i % 2 ? CREME : f, x = (i - 3) * .53; W.k(TUCH, c, .53, .34, 2.1, x, 1.82, .1, 0, 0, 0, .1); W.k(TUCH, c, .53, 2.5, .3, x, 3.1, -1.25, 0, -.08, 0, .1); W.t(F.tuch((u, v) => [x + (u - .5) * .53, 5.02 - v * .3 - v * v * .55 - (v > .9 ? .1 * sin(u * PI) : 0), .5 + v * 1.25], 2, 3, .04), TUCH, c); }
    W.s('holz', HELL, [-b / 2, 4.2, 1.72], [b / 2, 4.2, 1.72], .06, .06, 6); for (const s of [-1, 1]) { W.s('holz', HELL, [s * b / 2, 4.2, 1.72], [s * b / 2, 4.5, .6], .06, .06, 6); W.k('holz', '#b98a58', 1.7, .8, .16, s * .92, .85, 1.3); W.t(F.kugel(.1, 7), 'metall', '#c19a4e', s * .92, .9, 1.45); W.k('holz', HELL, .34, .14, 1.9, s * (b / 2 + .1), 2.45, -.1); }
  }
  function brett(W, x, f, g, r) { W.bei(x, 0, 0, r, () => { const p = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * PI * 2, y = -cos(a) * 3.3; p.push([sin(a) * .95 * (1 - .16 * (y > 0 ? y / 3.3 : 0)), y]); } W.t(F.platte(p.slice(0, 24), .2, .08), ['lack', FREI], f, 0, 2.9, 0, -.1); W.k(['lack', FREI], g, .16, 5.6, .03, 0, 2.95, .21, 0, -.1); W.k(['lack', FREI], g, 1.55, .3, .03, 0, 3.9, .11, 0, -.1); }); }
  const reif = (W, x, y, z, R = .95) => { for (let i = 0; i < 8; i++) W.t(F.ring(R, .22, 4, 8, PI / 4 + .01), ['lack', { schnee:.3 }], i % 2 ? CREME : ROT, x, y, z, 0, 0, i * PI / 4); };
  const schirm = (f, g, liege, hand) => W => { sonnendach(W, f, g); W.bei(2.3, 0, .6, .12, () => liegestuhl(W, liege, hand)); };
  const SCHIRM = { kreise:[[0, 0, .9], [2.3, .6, 1.5], [2.2, -1.4, 1.1], [2.4, 2.4, 1.1]] };
  /* Bohlenweg: einzelne Bretter quer zur Linie, dem Boden nach */
  function bohlenweg(W, O, p, b = 3.4) { for (let i = 0; i + 1 < p.length; i++) { const [x0, z0] = p[i], [x1, z1] = p[i + 1], L = hyp(x1 - x0, z1 - z0), n = Math.round(L / .86), r = Math.atan2(x1 - x0, z1 - z0); for (let k = 0; k < n; k++) { const t = (k + .5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; if (!frei(x, z, .8, false, true)) continue; Kai.leiste(W, 'bohlen', W.ton('#b39670', .07), b + (W.zufall() - .5) * .3, .14, .72, x - O.x, X.hoehe(x, z) - O.y + .06, z - O.z, r + (W.zufall() - .5) * .05, 0, (W.zufall() - .5) * .02); } } }

  /* Flammen: weiche Zungen mit Farbverlauf statt der alten Kegel, dazu Glut zwischen den Scheiten */
  function zunge(h, r, saat) { const p = [], f = [], I = [], nu = 9, nv = 9; for (let j = 0; j <= nv; j++) { const v = j / nv, R = r * Math.pow(sin(PI * Math.min(1, v * .82 + .18)), 1.1) * (1 - v * .35), sx = sin(v * 4 + saat) * .16 * v * h * .4, sz = cos(v * 3.3 + saat * 2) * .13 * v * h * .4; for (let i = 0; i <= nu; i++) { const a = i / nu * PI * 2; p.push(sin(a) * R + sx, v * h, cos(a) * R + sz); const e = Math.max(0, 1 - v * 1.15); f.push(1, .3 + .62 * e, .06 + .5 * e * e, .82 * (1 - v * v * v) * Math.min(1, v * 6 + .35)); } } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; I.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(f, 4)); g.setIndex(I); return g; }
  function verschmolzen(l) { const p = [], f = [], I = []; for (const [g, x, z] of l) { const s = p.length / 3, P = g.attributes.position, C = g.attributes.color; for (let i = 0; i < P.count; i++) { p.push(P.getX(i) + x, P.getY(i), P.getZ(i) + z); f.push(C.getX(i), C.getY(i), C.getZ(i), C.getW(i)); } for (const i of g.index.array) I.push(i + s); g.dispose(); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(f, 4)); g.setIndex(I); return g; }
  const flammenM = new T.MeshBasicMaterial({ vertexColors:true, transparent:true, depthWrite:false, fog:false, side:T.DoubleSide, toneMapped:false }); flammenM.name = 'flammen'; flammenM.userData.geteilt = true;
  function feuer(O, G) {
    const q = X.szene.getObjectByName('aktiv_feuer'); if (!q || !q.visible) return; const alt = q.children.find(c => c.children.length === 9 && c.children[0].userData.w !== undefined); if (!alt) return;
    for (const c of alt.children) c.visible = false; const g = new T.Group(); g.name = 'licht'; g.userData.beweglich = true; g.position.set(q.position.x - O.x, q.position.y - O.y + .35, q.position.z - O.z);
    const l = [verschmolzen([[zunge(3.3, .62, 1), 0, 0], [zunge(2.1, .42, 4), .5, .25], [zunge(1.8, .4, 7), -.45, .35]]), verschmolzen([[zunge(2.6, .5, 2.6), .05, -.35], [zunge(1.6, .36, 5.2), .3, -.5], [zunge(2.3, .42, 9), -.4, -.2]])].map((e, i) => { const m = new T.Mesh(e, flammenM); m.name = 'licht'; m.renderOrder = 3; m.userData.beweglich = true; m.userData.i = i; g.add(m); return m; }); G.add(g); return { alt, l };
  }

  /* ---------- Dorfstrand ---------- */
  const raeume = () => { for (const [x, z] of [[-2, 146], [24, 148], [-16, 143], [8, 149]].map(q => q.map(v => v * Gelaende.K))) if (Natur.treffer(x, z, .2)) Natur.halteFrei?.(x, z, 2); }; let rz = 0; // alte Schirme und Sandburg aus bewuchs.js
  /* Der Strand läuft von der Badebucht im Westen bis zum Steg: Strandkörbe und Umkleide, Liegewiese im Sand, Spielecke, Bootsverleih. Dahinter die Promenade zum Café (wege/hafen.json). Weltkoordinaten */
  const bank = f => B('bank', { art:'park', farbe:f }), leuchte = B('laterne', { art:'holz' }), gras = (n, b, t) => W => duene(W, n, b, t);
  const handtuch = (f, g) => W => { for (let i = 0; i < 5; i++) W.k(TUCH, i % 2 ? g : f, .52, .07, 4.4, -1.04 + i * .52, .06, 0, 0, 0, 0, 0); W.k(TUCH, g, 1.5, .4, .9, 0, .28, -1.6, 0, 0, 0, .15); };
  const verleihsteg = W => { for (let i = 0; i < 26; i++) W.k('bohlen', W.ton('#a98a68', .07), 4 + (W.zufall() - .5) * .16, .18, .8, 0, -.09, -11 + .43 + i * .857, 0, 0, 0, .04); for (const s of [-1, 1]) { W.k('balken', DUNKEL, .4, .4, 22.2, s * 1.7, -.4, 0); for (const z of [-7, -2, 3, 8, 10.8]) W.t(F.walze(.24, .28, z > 0 ? 6.2 : 4.6, 11), 'balken', '#7c5f45', s * 2.1, -4.4, z); } };
  const brettstaender = W => { brett(W, -1, '#d9a243', '#f1e4c8', .1); brett(W, 1, '#4f8f8c', '#f1e4c8', -.12); W.k('balken', HOLZ, 4.4, .3, .3, 0, 3.3, -.35); for (const x of [-2, 2]) W.t(F.walze(.16, .18, 3.9, 9), 'balken', DUNKEL, x, -.4, -.35); };
  const SK = ['#c9604a', '#3f8584', '#d9a243', '#7a8f5a', '#b7574a', '#4f7f9a'], S1 = (n, x, z, r, i) => [n, x, z, r, 1.6, schirm(SK[i % 6], '#f1e4c8', SK[(i + 1) % 6], SK[(i + 3) % 6]), 1, SCHIRM];
  const WEST = [ // Badebucht: Strandkörbe, Umkleide, Rettungsturm
    ['umkleide', -106, 246.5, .1, 5.4, umkleide, 0, { kreise:[[-3.2, -.4, 2], [0, -.4, 2], [3.2, -.4, 2]] }], ['turm', -72, 267, .05, 3.6, rettungsturm, 0, { kreise:[[-2.4, 2, .9], [2.4, 2, .9], [-2.4, -2, .9], [2.4, -2, .9], [0, -4, 1.2], [0, 0, 1.4]] }],
    ['korb1', -92, 252, .25, 2.4, W => korb(W, '#3f7f8c'), 2.1], ['korb2', -80, 254.5, -.1, 2.4, W => korb(W, '#b8503f'), 2.1], ['korb3', -66, 253, .15, 2.4, W => korb(W, '#cf9a3f'), 2.1], ['korb4', -88, 262, -.2, 2.4, W => korb(W, '#7a8f5a'), 2.1], ['korb5', -55, 260, .3, 2.4, W => korb(W, '#4f7f9a'), 2.1],
    ['bretter', -104, 259.5, .1, 1.6, brettstaender, 1.3], ['handtuch1', -62, 265, .3, 1.6, handtuch('#c9604a', CREME), 0, { liegt:true }], ['holz1', -118, 254, .4, 2.6, W => treibholz(W, 7.5, 0), 0, { liegt:true }],
    ['bank1', -93, 243.6, 0, 1.4, bank('#6f8a78'), 1.6],
    ['gras1', -116, 246, 0, 1, gras(9, 4, 2.2), 0, { kreise:[[-2.2,0,2.8],[2.2,0,2.8],[0,0,2.8]] }], ['gras2', -84, 246.5, 0, 1, gras(8, 4.5, 1.6), 0, { kreise:[[-2.5,0,2.2],[2.5,0,2.2],[0,0,2.2]] }], ['gras3', -70, 245.5, 0, 1, gras(8, 4, 1.8), 0, { kreise:[[-2.2,0,2.4],[2.2,0,2.4],[0,0,2.4]] }], ['gras4', -122, 250, 0, 1, gras(7, 3, 2), 0, { kreise:[[-1.7,0,2.6],[1.7,0,2.6],[0,0,2.6]] }]
  ]; // gehört zum Ort dorfstrand: ein Netz statt zwei
  const spiel = ort('strand_spiel', 58, 250, 230, [ // Spielecke und Bootsverleih neben dem Steg
    S1('schirm3', 46, 253, .15, 1), S1('schirm4', 52, 246.5, -.2, 3), ['handtuch1', 41, 248, .3, 1.6, handtuch('#4f8f8c', CREME), 0, { liegt:true }], ['sandburg', 24, 264, .3, 2.2, sandburg, 2.6, { liegt:true }], ['sandburg2', 33, 270, -.6, 1.6, W => sandburg(W), 1.7, { liegt:true, gr:.62 }],
    ['verleih', 101, 245, -.12, 5, W => huette(W, 'BOOTSVERLEIH'), 0, { gr:.86, kreise:[[-2.1, -1.5, 2.7], [2.1, -1.5, 2.7], [-2.1, 1.5, 2.7], [2.1, 1.5, 2.7]] }],
    ['kahn1', 60, 256.5, .25, 2.4, kahn({ land:true, farbe:'#4f7f8c' }), 0, { kreise:[[0, -3.4, 2], [0, 0, 2.3], [0, 3.4, 2]] }], ['kahn2', 67.6, 257, -.05, 2.4, kahn({ land:true, farbe:'#c9604a' }), 0, { kreise:[[0, -3.4, 2], [0, 0, 2.3], [0, 3.4, 2]] }],
    ['steg', 74, 277, 0, 3, verleihsteg, 0, { hoch:.6 }], ['boot1', 69.6, 281, .04, 2, kahn({ farbe:'#d9a243' }), 0, { nass:true, kreise:[[0, -3.4, 2], [0, 0, 2.2], [0, 3.4, 2]] }], ['boot2', 78.4, 280, -.05, 2, kahn({ farbe:'#5f8064' }), 0, { nass:true, kreise:[[0, -3.4, 2], [0, 0, 2.2], [0, 3.4, 2]] }],
    ['bretter', 75.5, 247.5, -.4, 1.6, brettstaender, 1.3], S1('schirm1', 114, 241, .2, 2), S1('schirm2', 124, 236, -.2, 4), ['holz2', 116, 252, -.5, 2.6, W => treibholz(W, 8.5, 2), 0, { liegt:true }],
    ['bank1', 54, 216.6, 0, 1.4, bank('#a9805a'), 1.6], ['bank2', 34, 220.6, 0, 1.4, bank('#6f8a78'), 1.6],
    ['gras1', 110, 252, 0, 1, gras(9, 4.5, 1.8), 0, { kreise:[[-2.5,0,2.4],[2.5,0,2.4],[0,0,2.4]] }], ['gras2', 58, 227, 0, 1, gras(8, 3.6, 1.6), 0, { kreise:[[-2,0,2.2],[2,0,2.2],[0,0,2.2]] }], ['gras3', 116, 240, 0, 1, gras(8, 3.4, 2.2), 0, { kreise:[[-1.9,0,2.8],[1.9,0,2.8],[0,0,2.8]] }], ['gras4', 27, 230, 0, 1, gras(7, 3, 1.6), 0, { kreise:[[-1.7,0,2.2],[1.7,0,2.2],[0,0,2.2]] }]
  ]);
  { const s = { x:74, z:277, b:2, t:11, y:Gelaende.MEER + 1.3 }; spiel.vsteg = s; }
  const strand = ort('dorfstrand', -42, 252, 250, [ ...WEST, // Liegen und Baden
    ['licht1', 1, 252.6, 0, .8, leuchte, .5], ['licht2', -26, 249.6, 0, .8, leuchte, .5], ['licht3', -50, 249, 0, .8, leuchte, .5],
    S1('schirm1', -45.5, 258, .25, 0), S1('schirm2', -30, 259, -.2, 1), S1('schirm3', -21, 247, .15, 2), S1('schirm4', -8, 260, .1, 3), S1('schirm5', -5, 246, -.25, 4), S1('schirm6', 11, 268, .2, 5),
    ['handtuch1', -38, 260, .4, 1.6, handtuch('#4f8f8c', CREME), 0, { liegt:true }], ['handtuch2', -20, 261, -.3, 1.6, handtuch('#d9a243', CREME), 0, { liegt:true }], ['handtuch3', 0, 268, .2, 1.6, handtuch('#7fb1ac', '#c9604a'), 0, { liegt:true }],
    ['ball', -15, 259, 0, 1, W => W.t(F.kugel(.8, 16), ['lack', FREI], v => Math.floor((Math.atan2(v.z, v.x) + PI) / PI * 3) % 2 ? ROT : CREME, 0, .75, 0), 0, { liegt:true }],
    ...[-46, -24, 0, 24].map((x, i) => ['badeboje' + i, x, 296 + (i % 2) * 2, 0, 1, W => { W.t(F.kugel(.62, 10), ['lack', FREI], v => Math.abs(v.y) < .16 ? CREME : ROT, 0, .1, 0); W.t(F.walze(.12, .16, .4, 7), 'eisen', EISEN, 0, .62, 0); }, 1, { nass:true }]),
    ['bank1', -20, 232.4, 0, 1.4, bank('#6f8a78'), 1.6], ['bank2', -46, 240.6, .2, 1.4, bank('#a9805a'), 1.6],
    ['gras1', -40, 242.5, 0, 1, gras(8, 4, 1.6), 0, { kreise:[[-2.2,0,2.2],[2.2,0,2.2],[0,0,2.2]] }], ['gras2', -28, 236, 0, 1, gras(9, 4.4, 1.8), 0, { kreise:[[-2.4,0,2.4],[2.4,0,2.4],[0,0,2.4]] }], ['gras3', -13, 241, 0, 1, gras(8, 4, 1.7), 0, { kreise:[[-2.2,0,2.3],[2.2,0,2.3],[0,0,2.3]] }], ['gras4', 7, 229, 0, 1, gras(7, 3.4, 1.6), 0, { kreise:[[-1.9,0,2.2],[1.9,0,2.2],[0,0,2.2]] }]
  ], (W, O) => {
    bohlenweg(W, O, [[19.6, 232.6], [10.2, 234.6], [6.9, 241], [6.9, 250.5], [2.5, 256.5], [-14, 254], [-34, 251.6], [-52, 252]]);
    const q = X.szene.getObjectByName('aktiv_feuer'); if (q) W.bei(q.position.x - O.x, q.position.y - O.y, q.position.z - O.z, 0, () => { for (let i = 0; i < 16; i++) { const a = i * 2.4, r = .16 * Math.sqrt(i) + .12; W.licht(F.kugel(.13, 6), ['#ff7a2a', '#ff9a3c', '#e8481e'][i % 3], sin(a) * r, .28 + (i % 3) * .06, cos(a) * r); } });
    const G = W.fertig(), f = feuer(O, G); O.feuer = f; return G;
  });
  strand.lebt = (dt, z) => { if (z > rz || rz - z > 5) { rz = z + 1; raeume(); } const f = strand.feuer; if (!f) return; for (const c of f.alt.children) if (c.visible) c.visible = false; for (const m of f.l) { const i = m.userData.i; m.scale.set(1 + sin(z * 7 + i * 2) * .06, 1 + sin(z * 9.3 + i * 3) * .1 + sin(z * 15.7 + i) * .06, 1 + cos(z * 8 + i) * .06); m.rotation.y = z * (i ? -.9 : .7) + i; } };

  /* ---------- Hafen ---------- */
  const KAI = { x:354.5, z:86, b:5, t:12, y:1.15 };
  const kaiFrei = () => !(typeof S !== 'undefined' && S?.bauten?.some(b => Math.abs(b.x - KAI.x) < KAI.b + 2 && Math.abs(b.z - KAI.z) < KAI.t + 2));
  const lang = [[0, -4, 2], [0, 0, 2.4], [0, 4, 2]], hafen = ort('hafenkai', 346, 68, 230, [
    ['huette', 330, 86, PI / 2, 6, W => huette(W), 0, { kreise:[[-2.4, -1.8, 3.1], [2.4, -1.8, 3.1], [-2.4, 1.8, 3.1], [2.4, 1.8, 3.1]] }],
    ['netz', 338, 104, 1.2, 2.6, B('netz', { art:'gestell' }), 2], ['netz2', 330, 110, .6, 2.6, B('netz', { art:'gestell' }), 2], ['anker', 338, 30, .5, 1.6, B('anker', { art:'steh' }), 1.4],
    ['kisten', 341.5, 96, .2, 1.6, W => { Dinge.kiste(W, 0, 0, 0, .1, { art:'holz' }); Dinge.kiste(W, 2.2, 0, .3, -.2, { art:'obst' }); }, 0, { kreise:[[0, 0, 1.2], [2.2, .3, 1.1]] }],
    ['kahn', 342, 66, .9, 2.4, kahn({ land:true, farbe:'#5f8064' }), 0, { kreise:[[0, -3.4, 2], [0, 0, 2.3], [0, 3.4, 2]] }],
    ['ruderer', 373.4, 50, -.04, 2, kahn({ farbe:'#c9604a' }), 0, { nass:true, kreise:lang }],
    ['kutter', 366.4, 95, .02, 4, B('kutter', {}), 0, { nass:true, gr:.8, kreise:[[0, -10, 4], [0, -4, 4.6], [0, 3, 4.6], [0, 10, 3.4]] }],
    ['boje1', 392, 66, 0, 2, B('boje', { art:'spitz' }), 1.2, { nass:true }], ['boje2', 390, 20, 0, 2, B('boje', { art:'spitz' }), 1.2, { nass:true }],
    ['bojen', 341, 20, .4, 1.8, W => { Dinge.boje(W, 0, .6, 0, .2, { art:'kugel', gr:.7 }); netzhaufen(W); }, 1.4], ['bank', 326, 38, PI / 2, 1.4, bank('#6f8a78'), 1.6], ['licht', 328, 60, 0, .8, leuchte, .5], ['licht2', 340, 76, 0, .8, leuchte, .5],
    ['land1', 342, 3, 1.15, 2.6, kahn({ land:true, farbe:'#c9604a' }), 0, { kreise:lang }], ['land2', 346, -12, 1.3, 2.6, kahn({ land:true, farbe:'#d9a243' }), 0, { kreise:lang }],
    ['netz3', 332, 8, 1.4, 2.6, B('netz', { art:'gestell' }), 2], ['reusen', 333.5, 15, .3, 1.6, W => { Dinge.reuse(W, 0, 0, 0, .2, {}); Dinge.boje(W, -1.6, .6, .8, .2, { art:'kugel', gr:.7 }); }, 0, { kreise:[[0, 0, 1.3]] }], ['laende', 326, -2, -1.1, 1.2, W => { Dinge.schild(W, 0, 0, 0, 0, { art:'pfosten', text:'Bootslände' }); Dinge.tafel(W, 0, 4.85, .03, PI, { text:'Bootslände', b:3.2, h:1.17, farbe:'#3a2a1d' }); }, .9], ['licht3', 336, -4, PI / 2, .8, leuchte, .5], ['licht4', 296, -67.5, 0, .8, leuchte, .5], ['treib', 352, -22, .8, 2.6, W => treibholz(W, 7.5, 1), 0, { liegt:true }],
    ['rast', 292.5, -66, .6, 1.4, bank('#6f8a78'), 1.6], ['rastkahn', 287, -60, .9, 2.6, kahn({ land:true, farbe:'#4f7f8c' }), 0, { kreise:lang }], ['rastnetz', 299.5, -69, -.4, 2.6, B('netz', { art:'gestell' }), 2],
    ['gras1', 347, 30, 0, 1, W => duene(W, 6, 1.6, 2.6), 0, { kreise:[[0,-1.2,2.2],[0,1.2,2.2]] }], ['gras2', 326, 118, 0, 1, W => duene(W, 7, 3, 1.8), 0, { kreise:[[-1.7,0,2.4],[1.7,0,2.4],[0,0,2.4]] }], ['gras3', 334, 120, 0, 1, W => duene(W, 4, 1.4, 1), 0, { kreise:[[-0.8,0,1.6],[0.8,0,1.6],[0,0,1.6]] }]
  ], (W, O) => { if (O.kai) W.bei(KAI.x - O.x, KAI.y - O.y, KAI.z - O.z, 0, () => {
      const { b, t } = KAI; for (let i = 0; i < 28; i++) W.k('bohlen', W.ton('#a98a68', .07), b * 2 + (W.zufall() - .5) * .16, .18, .8, 0, -.09, -t + .43 + i * .857, 0, 0, 0, .04); for (const s of [-1, 1]) W.k('balken', DUNKEL, .5, .5, t * 2 + .3, s * (b - .3), -.42, 0); for (const z of [-t, t]) W.k('balken', DUNKEL, b * 2, .5, .4, 0, -.42, z);
      for (let i = 0; i < 6; i++) { const z = -t + .4 + i * (t * 2 - .8) / 5; W.t(F.walze(.3, .34, 5, 12), 'balken', '#7c5f45', b + .1, -4.2, z); W.k('bohlen', '#8a6c50', .2, 1.6, 4.4, b + .02, -1.2, Math.min(t - 2.2, z + 2.2), 0); }
      const po = [-9.4, -3.2, 3, 8.6]; for (const z of po) poller(W, b - .75, z); for (let i = 0; i < 3; i++) W.seil([b - .75, 1.5, po[i]], [b - .75, 1.5, po[i + 1]], .7, .08);
      Dinge.kran(W, -.6, 0, 9.4, 1.25, { art:'holz', gr:.8 }); Dinge.fass(W, -2.5, 0, 3.2, 0, {}); Dinge.kiste(W, -2.4, 0, .6, .1, { art:'holz' }); Dinge.reuse(W, -2.2, 0, -7.6, -.15, {}); Dinge.laterne(W, 2.9, 0, -11.3, 0, { art:'holz' }); Dinge.laterne(W, 2.9, 0, 5.8, 0, { art:'holz' }); });
    for (const [x, z, r] of KAISPERRE) if (O.kai) da.push([x, z, r, 'hafenkai']); return W.fertig(); });
  function poller(W, x, z) { for (const [u, v, h] of [[-.36, 0, 2.1], [.36, .12, 2.5]]) { W.t(F.walze(.36, .4, h + .6, 11), 'balken', '#7c5f45', x + u, -.6, z + v); W.t(F.walze(.38, .38, .14, 11), 'eisen', EISEN, x + u, h - .35, z + v); } for (let i = 0; i < 2; i++) W.t(F.ring(.62, .11, 14, 5), 'strick', SEIL, x, 1.08 + i * .22, z + .06, PI / 2, 0, 0, 1.3, 1, 1); }
  const KAISPERRE = [[KAI.x - .6, KAI.z + 9.4, 1.7], [KAI.x - 2.5, KAI.z + 3.2, 1.1], [KAI.x - 2.4, KAI.z + .6, 1.2], [KAI.x - 2.2, KAI.z - 7.6, 1.2], ...[-9.4, -3.2, 3, 8.6].map(z => [KAI.x + KAI.b - .75, KAI.z + z, 1])];
  X.kahl.push((x, z) => (x - 333) ** 2 + (z + 5) ** 2 < 81); // freier Blick auf Bootslände, Schild und Laterne
  Haken.auf('start', () => { raeume(); hafen.kai = kaiFrei(); if (hafen.kai) X.flaeche({ x:KAI.x, z:KAI.z, r:0, b:KAI.b, t:KAI.t, hoehe:() => KAI.y }); { const s = spiel.vsteg; X.flaeche({ x:s.x, z:s.z, r:0, b:s.b, t:s.t, hoehe:() => s.y }); } const alt = Insel.sperren; Insel.sperren = (x, z) => nah(x, z) || (alt?.(x, z) ?? false);
    altBelegt = Insel.belegt; Insel.belegt = (x, z, r = 0) => { const v = altBelegt?.(x, z, r); if (v) return v; if (hafen.kai && Math.abs(x - KAI.x) < KAI.b + r && Math.abs(z - KAI.z) < KAI.t + r) return 'Hier ist der Kai.'; for (const d of da) if (hyp(d[0] - x, d[1] - z) < d[2] + r) return d[3] === 'hafenkai' ? 'Hier liegen Sachen vom Hafen.' : 'Hier stehen Sachen vom Strand.'; return false; }; });
  return { strand, westen:strand, spiel, hafen, da, frei, sonnendach, zeit:{} };
})();
window.Strand = Strand;
