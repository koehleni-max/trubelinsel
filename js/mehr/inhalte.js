'use strict';
// Inhalte: Essen, Kochen, Kleidung, Aussehen, Texte, Begegnungen und Wünsche. Alles eigene Schöpfung.
// Zugänge für andere Dateien: Essen, Kueche, Kleider, Aussehen, Texte, Begebenheiten (Beschreibung jeweils am Abschnittsanfang).
const Inhalte = (() => {
  const beginn = performance.now();
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z), TAU = Math.PI * 2, misch = (a, b, t) => a + (b - a) * t, klemm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), stufe = (a, b, x) => { const t = klemm((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const rausch = n => { const q = Math.sin(n * 127.1 + 11.7) * 43758.5453; return q - Math.floor(q); }, wuerfel = s => { let a = s >>> 0 || 1; return () => (a = a * 16807 % 2147483647) / 2147483647; };
  const hex = f => !f ? '#cccccc' : f[0] === '#' ? f : f.length === 3 ? '#' + [...f].map(c => c + c).join('') : '#' + f;
  const speicher = new Map(), einmal = (s, f) => { if (!speicher.has(s)) speicher.set(s, f()); return speicher.get(s); };
  const leinwand = (b, h = b) => { const c = document.createElement('canvas'); c.width = b; c.height = h; return c; };
  // Oberflächen: krume = gebacken, saft = feucht glänzend, matt = Gemüse und Obst
  const korn = () => einmal('korn', () => { const c = leinwand(128), x = c.getContext('2d'), d = x.createImageData(128, 128); for (let i = 0; i < 128 * 128; i++) { const w = 150 + 70 * (rausch(i) - .5) + 60 * (rausch((i >> 2) + 700) - .5); d.data.set([w, w, w, 255], i * 4); } x.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(3, 2); return t; });
  const krume = f => einmal('kr' + f, () => new T.MeshPhysicalMaterial({ color:hex(f), roughness:.94, specularIntensity:.25, bumpMap:korn(), bumpScale:2.2, side:T.DoubleSide }));
  const matt = f => einmal('ma' + f, () => new T.MeshPhysicalMaterial({ color:hex(f), roughness:.72, specularIntensity:.4, bumpMap:korn(), bumpScale:.5, side:T.DoubleSide }));
  const saft = f => einmal('sa' + f, () => new T.MeshPhysicalMaterial({ color:hex(f), roughness:.36, specularIntensity:.55, clearcoat:.25, clearcoatRoughness:.4, bumpMap:korn(), bumpScale:.35, side:T.DoubleSide }));
  const klar = (f, a = .35) => einmal('kl' + f + a, () => new T.MeshPhysicalMaterial({ color:hex(f), roughness:.08, transparent:true, opacity:a, side:T.DoubleSide, depthWrite:false }));
  const ton = f => einmal('to' + f, () => new T.MeshPhysicalMaterial({ color:hex(f), roughness:.5, specularIntensity:.5, side:T.DoubleSide }));
  const holz = f => einmal('ho' + f, () => { const c = leinwand(128), x = c.getContext('2d'); x.fillStyle = hex(f); x.fillRect(0, 0, 128, 128); for (let i = 0; i < 26; i++) { x.strokeStyle = dunkler(hex(f), .78 + rausch(i) * .3); x.lineWidth = 1 + rausch(i + 40) * 2; x.beginPath(); for (let a = 0; a <= 128; a += 16) x.lineTo(a, i * 5 + Math.sin(a * .04 + i) * 2.4); x.stroke(); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; return new T.MeshStandardMaterial({ map:t, roughness:.85 }); });
  // Stoff mit Bild: color trägt nur die Grundfarbe für die vereinfachte Fernfigur (insel3d.js), gezeigt wird allein das Bild. nurNah = nicht in die Fernfigur übernehmen
  function bildstoff(m, f, nurNah) { m.color.set(hex(f)); m.userData.inBild = { nurNah:!!nurNah }; if (nurNah) m.opacity = .59; m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ vec4 inBild = texture2D( map, vMapUv ); diffuseColor.rgb = inBild.rgb;' + (nurNah ? ' diffuseColor.a = inBild.a;' : '') + ' }'); }; m.customProgramCacheKey = () => 'inBild' + !!nurNah; return m; }
  const netz = M3.netz, kugel = (r, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, n = 20) => { const k = netz(new T.SphereGeometry(r, n, Math.max(8, n * .7 | 0)), m, x, y, z); k.scale.set(sx, sy, sz); return k; };
  const walze = (a, b, h, m, x = 0, y = 0, z = 0, n = 28) => netz(new T.CylinderGeometry(a, b, h, n), m, x, y, z), kiste = (b, h, t, m, x = 0, y = 0, z = 0, r = .06) => netz(new T.RoundedBoxGeometry(b, h, t, 3, Math.min(r, b / 2.1, h / 2.1, t / 2.1)), m, x, y, z);
  const kegel = (r, h, m, x = 0, y = 0, z = 0, n = 20) => netz(new T.ConeGeometry(r, h, n), m, x, y, z), reif = (r, d, m, x = 0, y = 0, z = 0, flach = true, bogen = TAU) => { const q = netz(new T.TorusGeometry(r, d, 12, 36, bogen), m, x, y, z); if (flach) q.rotation.x = Math.PI / 2; return q; };
  const dreh = (pts, m, n = 36, bogen = TAU) => netz(new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), n, 0, bogen), m), rohr = (p, r, m, n = 24) => netz(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q => q.isVector3 ? q : V(...q))), n, r, 8), m);
  const form = (zeichne, tiefe, m, rund = .02) => { const f = new T.Shape(); zeichne(f); return netz(new T.ExtrudeGeometry(f, { depth:tiefe, bevelSize:rund, bevelThickness:rund, bevelSegments:2, curveSegments:14 }), m); };
  // viele gleiche Teile in einem Netz: liste = [x, y, z, größe, drehX, drehY, drehZ, farbe]
  const O = new T.Object3D(), F1 = new T.Color();
  function viele(geo, m, liste) { const k = new T.InstancedMesh(geo, m, liste.length); liste.forEach((q, i) => { O.position.set(q[0], q[1], q[2]); O.scale.setScalar(q[3] ?? 1); O.rotation.set(q[4] || 0, q[5] || 0, q[6] || 0); O.updateMatrix(); k.setMatrixAt(i, O.matrix); if (q[7]) k.setColorAt(i, F1.set(hex(q[7]))); }); k.castShadow = k.receiveShadow = true; return k; }
  const an = (o, x, y, z, ry = 0, s = 1) => { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); return o; }, gruppe = (...l) => { const g = new T.Group(); if (l.length) g.add(...l); return g; };
  // Kleine 3D-Bilder für Knöpfe: Bild.html(id) liefert eine Leinwand, die nacheinander gefüllt wird. Maler: Bild.maler[art] = id -> { gruppe, raum }
  const Bild = (() => {
    const fertig = new Map(), wartet = new Map(), maler = {}, G = 128;
    const html = (art, id, klasse = '') => `<canvas class="in_b ${klasse}" data-in="${art}|${id}" width="${G}" height="${G}" aria-hidden="true"></canvas>`;
    const kopie = (c, q) => c.getContext('2d').drawImage(q, 0, 0, c.width, c.height);
    function finde() { for (const c of document.querySelectorAll('canvas[data-in]')) { const s = c.dataset.in; c.removeAttribute('data-in'); const q = fertig.get(s); if (q) kopie(c, q); else (wartet.get(s) || wartet.set(s, []).get(s)).push(c); } }
    new MutationObserver(finde).observe(document.documentElement, { childList:true, subtree:true });
    let aktiv = 0;
    function eins(s, ziele) { const [art, id] = s.split('|'), a = maler[art]?.(id); if (!a) return; const q = leinwand(G), x = q.getContext('2d', { willReadFrequently:false }); aktiv++;
      const c = { width:G, height:G, isConnected:true, getContext:() => x }; Atelier.szene({ c, eigen:true, gruppe:a.gruppe, raum:a.raum, vor() { c.isConnected = false; }, ende() { aktiv--; M3.weg(a.gruppe); fertig.set(s, q); if (fertig.size > 700) fertig.delete(fertig.keys().next().value); for (const z of ziele) if (z.isConnected) kopie(z, q); } }); }
    Haken.auf('bild', () => { if (!wartet.size) return; const t = performance.now(); for (const [s, l] of wartet) { if (aktiv > 5 || performance.now() - t > 9) break; wartet.delete(s); const z = l.filter(c => c.isConnected); if (z.length) eins(s, z); } });
    const warten = async () => { for (let i = 0; i < 400 && (wartet.size || aktiv); i++) await new Promise(r => setTimeout(r, 40)); };
    return { html, maler, fertig, warten };
  })();
  Stil('.in_b{display:block;width:74px;height:74px;margin:-2px auto 0;object-fit:contain}.ding .bild:has(.in_b){height:73px}.in_gross{width:120px;height:120px}.in_reiter{display:flex;gap:7px;overflow-x:auto;padding:2px 2px 9px;margin-bottom:8px}.in_reiter button{flex:none;border:0;border-radius:99px;background:var(--stoff2);padding:7px 14px;font-size:14px;white-space:nowrap}.in_reiter button.an{background:var(--beere);color:#fff}.in_suche{max-width:230px}.in_preis s{opacity:.55}.in_neu{position:absolute;right:-5px;top:-8px;background:var(--senf);border-radius:99px;font-size:12px;padding:1px 8px}');
  const ohne = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
  return { beginn, T, V, TAU, misch, klemm, stufe, rausch, wuerfel, hex, einmal, leinwand, krume, matt, saft, klar, ton, holz, bildstoff, netz, kugel, walze, kiste, kegel, reif, dreh, rohr, form, viele, an, gruppe, Bild, ohne };
})();

/* ==================== ESSEN ====================
   Essen.bau(id, breite = 2) -> Group (Boden bei y = 0, etwa 2 breit), userData.inhalt = essbarer Teil. Essen.gruppen, Essen.geschmacksnamen,
   Essen.vorliebe(k) -> {s:..} je Richtung -2..2, Essen.bekannt(k), Essen.szene(k, id, note, fertig), Essen.preis(id) mit Tagesangebot. */
const Essbau = (() => {
  const { T, V, TAU, misch, rausch, krume, matt, saft, klar, ton, holz, kugel, walze, kiste, kegel, reif, dreh, rohr, form, viele, an, gruppe, netz, leinwand, einmal, hex } = Inhalte;
  const PI = Math.PI, dk = (f, w) => dunkler(hex(f), w), sg = (r = 1, n = 12) => new T.SphereGeometry(r, n, 8), kr = (n, r, y, s = 0) => Array.from({ length:n }, (_, i) => { const a = i * 2.39996 + s, d = Math.sqrt((i + .5) / n) * r; return [Math.cos(a) * d, y, Math.sin(a) * d]; });
  /* ---------- Gefäße: liefern { y: Standhöhe, r: nutzbarer Radius } ---------- */
  const GEF = {
    T(g) { g.add(dreh([[0,.05],[.62,.05],[.7,.09],[1,.17],[1.01,.2],[.7,.13],[.6,.09],[0,.09]], ton('#fbf8f1'), 48), reif(.985, .016, ton('#7fb3bd'), 0, .19, 0)); return { y:.1, r:.68 }; },
    S(g, f) { g.add(dreh([[0,.0],[.42,0],[.46,.07],[.78,.32],[.93,.62],[.96,.66],[.9,.64],[.74,.36],[.4,.12],[0,.1]], ton(f || '#e9efe9'), 48), reif(.94, .02, ton('#d98a4f'), 0, .655, 0)); return { y:.5, r:.8, tief:true }; },
    H(g) { const b = kiste(2.1, .13, 1.5, holz('#c1905a'), 0, .065, 0, .06); g.add(b); return { y:.13, r:.72 }; },
    B(g, f) { g.add(dreh([[0,0],[.42,0],[.5,.05],[.52,.98],[.49,1],[.46,.96],[.44,.1],[0,.08]], ton(f || '#5f9ea6'), 40)); const h = reif(.26, .06, ton(f || '#5f9ea6'), .56, .52, 0, false, PI * 1.1); h.rotation.z = -PI * .55; g.add(h); return { y:.84, r:.46, tief:true }; },
    G(g) { g.add(dreh([[0,0],[.36,0],[.38,.03],[.5,1.42],[.48,1.44],[.36,.08],[0,.07]], klar('#eef8fa', .16), 40)); return { y:1.2, r:.46, glas:true }; },
    P(g, f) { g.add(dreh([[0,.02],[.6,.02],[.92,.48],[.95,.5],[.62,.05],[0,.05]], krume(f || 'f2e3c4'), 9)); return { y:.2, r:.62, tief:true }; },
    W(g) { const c = leinwand(64), w = einmal('waffel', () => { const x = c.getContext('2d'); x.fillStyle = '#d99a4e'; x.fillRect(0, 0, 64, 64); x.strokeStyle = '#b87430'; x.lineWidth = 5; for (let i = -64; i < 128; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 64, 64); x.moveTo(i + 64, 0); x.lineTo(i, 64); x.stroke(); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(3, 2); return new T.MeshStandardMaterial({ map:t, roughness:.9, side:T.DoubleSide }); }); g.add(dreh([[.02,0],[.5,1.35],[.52,1.36],[.46,1.33]], w, 32)); return { y:1.3, r:.48, tuete:true }; },
    F(g) { const m = M3.farbe('#33343a', .55, { metalness:.5 }); g.add(dreh([[0,0],[.78,0],[.95,.24],[.97,.25],[.9,.2],[.76,.06],[0,.05]], m, 44)); const s = kiste(1.1, .09, .2, holz('#6d452c'), 1.45, .24, 0, .04); s.rotation.z = .1; g.add(s); return { y:.07, r:.72 }; },
    L(g) { g.add(form(f => { f.moveTo(-1.05, 0); f.bezierCurveTo(-.6, .85, .6, .85, 1.1, 0); f.bezierCurveTo(.6, -.85, -.6, -.85, -1.05, 0); }, .02, matt('#4f8f45'), .01)); g.children[0].rotation.x = -PI / 2; g.children[0].position.y = .02; g.add(rohr([[-1.05,.06,0],[0,.06,0],[1.05,.06,0]], .025, matt('#8fc06a'))); return { y:.06, r:.66 }; },
    E(g) { g.add(dreh([[0,0],[.4,0],[.42,.05],[.12,.12],[.1,.42],[.16,.48],[.98,.5],[1,.55],[0,.55]], ton('#f6e9ee'), 44)); return { y:.55, r:.78 }; },
    D(g, f) { g.add(kiste(1.9, .46, 1.24, ton(f || '#c8674a'), 0, .24, 0, .16)); for (const s of [-1, 1]) g.add(kiste(.2, .1, .5, ton(f || '#c8674a'), s * 1.02, .4, 0, .04)); return { y:.42, r:.62, form:true }; },
    N() { return { y:0, r:.8 }; },
  };
  const belag = (n, r, y, f, d = .09, platt = .4) => viele(sg(1, 10), saft(f), kr(n, r, y, 1).map(([a, b, c], i) => { const s = d * (.7 + rausch(i * 3 + n) * .6); return [a, b, c, s, rausch(i) * .5, i, 0]; })), platte = (o, s) => { o.scale.y = s; return o; };
  const kringelform = (r, d, h, m) => { const q = reif(r, d, m); q.scale.z = h; return q; };
  /* ---------- Inhalte: (g, f1, f2, z) z = { y, r } ---------- */
  const INH = {
    laib(g, a, b, z) { const y = z.y, l = kugel(.62, krume(a), 0, y + .27, 0, 1.28, .62, .86); g.add(l); for (let i = -2; i <= 2; i++) { const s = rohr([[i * .27 - .1, y + .55, .36],[i * .27, y + .66 - Math.abs(i) * .035, 0],[i * .27 + .1, y + .55, -.36]], .035, krume(b)); g.add(s); } },
    broetchen(g, a, b, z) { [[-.34,0,.1],[.36,.0,.18],[.02,0,-.36]].forEach(([x, , q], i) => { g.add(kugel(.36, krume(a), x, z.y + .2, q, 1, .66, 1)); g.add(viele(sg(1, 6), krume(b), kr(12, .24, z.y + .43, i).map(([u, v, w]) => [x + u, v - (u * u + w * w) * .75, q + w, .024]))); }); },
    scheiben(g, a, b, z) { for (let i = 0; i < 3; i++) { const s = gruppe(kiste(.95, .16, .82, krume(a), 0, 0, 0, .08), kiste(.85, .172, .72, krume(b), 0, 0, 0, .07)); s.position.set(-.12 + i * .12, z.y + .1 + i * .17, i * .04); s.rotation.set(0, .2 + i * .25, .0); g.add(s); } },
    belegtbrot(g, a, b, z, c) { const s = gruppe(kiste(1.15, .16, .86, krume(a), 0, .08, 0, .08), kiste(1.08, .1, .8, saft(b), 0, .2, 0, .05)); s.add(belag(7, .4, .28, c || '7a4', .1, .5)); s.position.y = z.y; s.rotation.y = .25; g.add(s); },
    stange(g, a, b, z) { for (const s of [0, 1]) { const k = netz(new T.CapsuleGeometry(.2, 1.15, 8, 18), krume(a), s * .1, z.y + .18 + s * .02, -.24 + s * .5); k.rotation.set(0, .12 - s * .3, PI / 2); k.scale.z = 1.15; g.add(k); for (let i = -2; i <= 2; i++) { const e = kugel(.09, krume(b), i * .25 + s * .1, z.y + .36, -.24 + s * .5 + (i * .02) * (s ? 1 : -1), 1.15, .3, 1.7, 10); e.rotation.y = .7; g.add(e); } } },
    brezel(g, a, b, z) { const p = []; for (let i = 0; i <= 40; i++) { const t = i / 40, w = misch(-1.2, TAU + 1.2, 0) + 0; const u = t * TAU * 1; p.push([Math.sin(u) * .62 * (1 + .0 * w), z.y + .13, -Math.cos(u) * .5]); } g.add(rohr([[-.42,z.y+.24,.42],[-.05,z.y+.24,.1],[.3,z.y+.2,-.2],[.62,z.y+.13,-.42],[.8,z.y+.13,.0],[.55,z.y+.13,.45],[0,z.y+.13,.5]], .12, krume(a), 50), rohr([[.42,z.y+.3,.42],[.05,z.y+.3,.1],[-.3,z.y+.2,-.2],[-.62,z.y+.13,-.42],[-.8,z.y+.13,.0],[-.55,z.y+.13,.45],[0,z.y+.13,.5]], .12, krume(a), 50)); g.add(viele(new T.BoxGeometry(.05, .05, .05), matt(b), Array.from({ length:26 }, (_, i) => { const t = i / 26 * TAU; return [Math.sin(t) * .7, z.y + .26, Math.cos(t) * .45, 1, i, i * 2]; }))); },
    kringel(g, a, b, z) { const ein = (x, y, q, s) => { const o = gruppe(kringelform(.36, .19, .85, krume(a)), an(kringelform(.36, .196, .62, saft(b)), 0, .07, 0)); o.children[1].rotation.x = PI / 2; o.position.set(x, y, q); o.rotation.y = s; o.add(viele(new T.CapsuleGeometry(.018, .06, 3, 6), matt('fff'), Array.from({ length:22 }, (_, i) => { const w = i * 2.4, r = .3 + rausch(i) * .14; return [Math.cos(w) * r, .195, Math.sin(w) * r, 1, PI / 2, 0, i, ['f6c', '6bf', 'fd5', '7d8', 'fff'][i % 5]]; }))); g.add(o); }; ein(-.36, z.y + .16, .16, 0); ein(.4, z.y + .16, .22, 1); ein(.02, z.y + .3, -.32, 2); },
    hoernchen(g, a, b, z) { for (const [x, q, r] of [[-.12, .22, .2], [.16, -.36, -.35]]) { const o = gruppe(); for (let i = -4; i <= 4; i++) { const w = i * .3, d = .24 * (1 - (i / 5.4) ** 2); const k = kugel(d, krume(i % 2 ? a : b), Math.sin(w) * .62, 0, .5 - Math.cos(w) * .5, .72, .95, 1.1, 14); k.rotation.y = -w; o.add(k); } o.position.set(x, z.y + .2, q - .1); o.rotation.y = r; g.add(o); } },
    zopf(g, a, b, z) { for (let i = -4; i <= 4; i++) for (const s of [-1, 1]) { const k = kugel(.24, krume(i % 2 ? a : b), i * .19, z.y + .22 + (i % 2 ? .04 : 0), s * .15, 1.15, .8, 1.25, 14); k.rotation.y = s * .75; k.scale.multiplyScalar(1 - Math.abs(i) * .05); g.add(k); } },
    muffin(g, a, b, z, c) { for (const [x, q] of [[-.38,.16],[.38,.2],[0,-.38]]) { const o = gruppe(dreh([[0,0],[.25,0],[.36,.36]], krume(c || 'c66'), 18), kugel(.4, krume(a), 0, .4, 0, 1, .66, 1)); o.add(belag(8, .28, .6, b, .055)); o.position.set(x, z.y, q); g.add(o); } },
    torte(g, a, b, z, c) { const R = .74; g.add(walze(R, R, .62, krume(a), 0, z.y + .31, 0, 44), walze(R + .02, R + .02, .13, saft(b), 0, z.y + .64, 0, 44), walze(R + .012, R + .012, .07, saft(b), 0, z.y + .3, 0, 44)); for (let i = 0; i < 10; i++) { const w = i / 10 * TAU; g.add(kugel(.095, saft(b), Math.cos(w) * .6, z.y + .74, Math.sin(w) * .6, 1, .9, 1, 12)); if (i % 2) g.add(kugel(.075, saft(c || 'c23'), Math.cos(w) * .6, z.y + .86, Math.sin(w) * .6, 1, 1, 1, 12)); const l = .1 + rausch(i + 5) * .16; g.add(netz(new T.CapsuleGeometry(.05, l, 4, 8), saft(b), Math.cos(w + .3) * R, z.y + .6 - l / 2, Math.sin(w + .3) * R)); } },
    stueck(g, a, b, z, c) { const s = gruppe(), keil = (y, h, m, r = 1.15) => { const q = netz(new T.CylinderGeometry(r, r, h, 14, 1, false, -.36, .72), m, 0, y, 0), f = f2 => { const p = netz(new T.PlaneGeometry(r, h), m, 0, y, 0); return p; }; s.add(q); for (const w of [-.36, .36]) { const p = f(); p.position.set(Math.sin(w) * r / 2, y, Math.cos(w) * r / 2); p.rotation.y = w - PI / 2; s.add(p); } }; keil(.14, .28, krume(a)); keil(.31, .07, saft(b)); keil(.47, .26, krume(a)); keil(.65, .1, saft(b), 1.16); s.add(kugel(.12, saft(b), 0, .74, .85, 1, .8, 1), kugel(.09, saft(c || 'c23'), 0, .86, .85)); s.position.set(0, z.y, -.6); s.rotation.y = 0; const h = gruppe(s); h.rotation.y = .9; g.add(h); },
    rolle(g, a, b, z) { for (let i = 0; i < 2; i++) { const p = [], q = []; for (let k = 0; k < 46; k++) { const w = k / 45 * TAU * 2.3, r = .06 + w * .031; p.push(new T.Vector2(Math.cos(w) * r, Math.sin(w) * r)); } const o = gruppe(walze(.5, .5, .34, krume(a), 0, 0, 0, 36)); o.children[0].rotation.x = PI / 2; for (const s of [-1, 1]) o.add(rohr(p.map(v => [v.x, v.y, s * .172]), .03, saft(b), 60)); o.position.set(-.3 + i * .62, z.y + .48 - i * .3, -.1 + i * .3); if (i) o.rotation.x = -PI / 2 + .12; g.add(o); } },
    waffel(g, a, b, z, c) { for (let i = 0; i < 2; i++) { const o = gruppe(walze(.62, .62, .13, krume(a), 0, 0, 0, 8)); for (let k = -2; k <= 2; k++) for (const s of [0, 1]) { const l = 1.14 - Math.abs(k) * .13, q = kiste(s ? .05 : l, .07, s ? l : .05, krume(a), s ? k * .22 : 0, .08, s ? 0 : k * .22, .02); o.add(q); } o.position.set(i * .12, z.y + .1 + i * .17, i * .05); o.rotation.y = i * .4; g.add(o); } g.add(kugel(.25, saft(b), .1, z.y + .47, 0, 1.1, .6, 1.1)); g.add(belag(6, .4, z.y + .42, c || 'c23', .09)); },
    kuchen(g, a, b, z, c) { g.add(kiste(1.4, .5, .66, krume(a), -.06, z.y + .26, -.12, .1), kiste(1.42, .12, .68, saft(b), -.06, z.y + .53, -.12, .06)); for (let i = 0; i < 8; i++) g.add(netz(new T.CapsuleGeometry(.05, .1 + rausch(i) * .14, 4, 8), saft(b), -.66 + i * .17, z.y + .42, .22)); g.add(belag(10, .42, z.y + .61, c || b, .05)); const s = kiste(.12, .5, .64, krume(a), .5, z.y + .1, .5, .05); s.rotation.set(-PI / 2 + .1, .3, 0); g.add(s); },
    keks(g, a, b, z, c) { [[-.36,0,.2,.1],[.36,0,.24,-.05],[.02,0,-.36,.05],[.06,.13,.06,.12]].forEach(([x, y, q, w], i) => { const o = gruppe(walze(.36, .37, .12, krume(a), 0, .06, 0, 20), viele(sg(1, 7), matt(b), kr(8, .28, .125, i).map(([u, v, k], n) => [u, v, k, .035 + rausch(n + i) * .02]))); if (c) o.add(platte(kugel(.2, saft(c), 0, .1, 0), .4)); o.position.set(x, z.y + y, q); o.rotation.z = w; g.add(o); }); },
    wuerfel(g, a, b, z, c) { let n = 0; for (const [y, l] of [[0, [[-.36,-.3],[.02,-.34],[.38,-.24],[-.4,.12],[0,.08],[.38,.16],[-.18,.46],[.24,.48]]], [.3, [[-.18,-.12],[.2,-.08],[.0,.26]]]]) for (const [x, q] of l) { const k = kiste(.31, .3, .31, n++ % 3 === 1 ? saft(b) : saft(a), x, z.y + .15 + y, q, .06); k.rotation.y = rausch(n) * 1.4; g.add(k); } if (c) g.add(belag(9, .5, z.y + .5, c, .05)); },
    kugeln(g, a, b, z, c) { const l = [[-.32,.2,.18],[.32,.2,.22],[0,.2,-.32],[.02,.55,.03]]; l.forEach(([x, y, q], i) => g.add(kugel(.33, i === 3 && c ? krume(c) : krume(a), x, z.y + y + .06, q, 1, .93, 1))); g.add(platte(walze(z.r * .95, z.r, .06, saft(b), 0, z.y + .02, 0, 36), 1)); },
    pralinen(g, a, b, z, c) { kr(7, .56, 0).forEach(([x, , q], i) => { const m = saft([a, b, c || a][i % 3]); g.add(i % 2 ? kugel(.19, m, x, z.y + .15, q, 1, .85, 1, 16) : kiste(.32, .24, .32, m, x, z.y + .13, q, .07)); g.add(rohr([[x - .1, z.y + .28, q - .04],[x, z.y + .33, q + .04],[x + .1, z.y + .28, q - .02]], .018, saft(i % 2 ? b : c || 'fff'), 8)); }); },
    nudeln(g, a, b, z, c) { const r = Inhalte.wuerfel(77), R = z.r * .92; for (let i = 0; i < 30; i++) { const p = [], w0 = r() * TAU, d = R * (.35 + r() * .6), h = r() * .34; for (let k = 0; k < 9; k++) { const w = w0 + k * .52, q = d * (.75 + .3 * Math.sin(k * 1.7 + i)); p.push([Math.cos(w) * q, z.y + .06 + h * (1 - (q / R) ** 2) + Math.sin(k * 2.1 + i) * .04, Math.sin(w) * q]); } g.add(rohr(p, .035, saft(a), 28)); } g.add(kugel(.42, saft(b), 0, z.y + .3, 0, 1, .42, 1)); if (c) g.add(belag(9, .36, z.y + .44, c, .075)); },
    kurznudeln(g, a, b, z, c) { const l = kr(46, z.r * .9, 0, 2).map(([x, , q], i) => [x, z.y + .1 + (1 - (x * x + q * q) / (z.r * z.r)) * .32 + rausch(i) * .05, q, 1, rausch(i) * 3, rausch(i + 60) * 3, rausch(i + 90) * 3, i % 4 ? a : b]); g.add(kugel(z.r * .85, saft(b), 0, z.y - .02, 0, 1, .42, 1), viele(new T.CylinderGeometry(.065, .065, .24, 9), saft('fff'), l)); if (c) g.add(belag(12, .5, z.y + .42, c, .055)); },
    haufen(g, a, b, z, c) { g.add(kugel(z.r * .92, krume(a), 0, z.y - .04, 0, 1, .55, 1)); g.add(viele(sg(1, 7), krume(a), kr(60, z.r * .9, 0, 3).map(([x, , q], i) => [x, z.y - .02 + Math.sqrt(Math.max(0, 1 - (x * x + q * q) / (z.r * z.r * .86))) * z.r * .5, q, .05 + rausch(i) * .03]))); if (b) g.add(kugel(.3, saft(b), 0, z.y + .38, 0, 1.2, .35, 1.1)); if (c) g.add(belag(9, .4, z.y + .42, c, .065)); },
    suppe(g, a, b, z, c) { g.add(walze(z.r + .06, z.r, .05, saft(a), 0, z.y, 0, 40)); g.add(belag(11, z.r * .82, z.y + .04, b, .1)); if (c) g.add(belag(8, z.r * .6, z.y + .06, c, .07)); const l = gruppe(kugel(.15, M3.farbe('#c9ced3', .3, { metalness:.8 }), 0, 0, 0, 1.25, .35, 1), kiste(.95, .035, .06, M3.farbe('#c9ced3', .3, { metalness:.8 }), .58, .05, 0, .015)); l.position.set(.4, z.y + .2, .26); l.rotation.set(0, -.5, .5); g.add(l); },
    burger(g, a, b, z, c) { g.add(walze(.62, .55, .2, krume(a), 0, z.y + .12, 0, 32), walze(.66, .66, .16, krume(b), 0, z.y + .31, 0, 28), kiste(.96, .05, .96, saft('f5b93a'), 0, z.y + .42, 0, .02), kugel(.63, krume(a), 0, z.y + .55, 0, 1, .62, 1)); const w = netz(M3.flaeche((u, v) => { const q = u * TAU, r = misch(.4, .72, v) + Math.sin(q * 9) * .04 * v; return V(Math.cos(q) * r, z.y + .47 + Math.sin(q * 13) * .035 * v, Math.sin(q) * r); }, 80, 3, true), matt(c || '6fae3f')); g.add(w, viele(sg(1, 6), krume('fbeecb'), kr(18, .42, 0).map(([x, , q]) => [x, z.y + .55 + Math.sqrt(Math.max(0, .39 - x * x - q * q)) * .625, q, .03]))); },
    dreiecke(g, a, b, z, c) { for (const s of [0, 1]) { const o = gruppe(); for (const [y, m, t] of [[0, krume(a), .13], [.15, saft(b), .07], [.24, matt(c || '7ab648'), .05], [.31, krume(a), .13]]) { const q = form(f => { f.moveTo(-.55, 0); f.lineTo(.55, 0); f.lineTo(0, .62); f.closePath(); }, t, m, .015); q.rotation.x = -PI / 2; q.position.y = y; o.add(q); } o.position.set(-.2 + s * .45, z.y + .03, .42 - s * .35); o.rotation.set(0, .3 + s * 2.6, 0); g.add(o); } },
    tasche(g, a, b, z) { [[-.36,.2,.1],[.34,.24,-.4],[0,-.18,.5],[-.42,-.34,.9],[.42,-.36,-.9]].forEach(([x, q, w], i) => { const o = gruppe(kugel(.32, krume(a), 0, .12, 0, 1.05, .6, .62, 18)); for (let k = -4; k <= 4; k++) o.add(kugel(.05, krume(b), Math.sin(k * .3) * .33, .13, .2 * Math.cos(k * .3), 1, 1, 1.2, 8)); o.position.set(x, z.y, q); o.rotation.y = w; g.add(o); }); },
    fladen(g, a, b, z, c) { const R = z.r + .14; g.add(walze(R, R * .98, .1, krume(a), 0, z.y + .06, 0, 40), reif(R - .05, .085, krume(a), 0, z.y + .11, 0), walze(R - .09, R - .09, .05, saft(b), 0, z.y + .12, 0, 36), belag(16, R * .76, z.y + .16, 'f8e3a0', .11), belag(10, R * .7, z.y + .2, c || '4f8f45', .085)); },
    stuecke(g, a, b, z, c) { for (const s of [0, 1]) { const o = gruppe(), k = (r, h, m, y) => { const q = netz(new T.CylinderGeometry(r, r, h, 12, 1, false, -.4, .8), m, 0, y, 0); return q; }; o.add(k(1.12, .1, krume(a), .05), k(1.02, .06, saft(b), .11), belag(6, .24, 0, c || 'c33', .08)); o.children[2].position.set(0, .15, .68); const rand = rohr([-.4, -.2, 0, .2, .4].map(w => [Math.sin(w) * 1.1, .1, Math.cos(w) * 1.1]), .1, krume(a)); o.add(rand); o.position.set(-.3 + s * .6, z.y + s * .02, -.5); o.rotation.y = -.25 + s * .5; g.add(o); } },
    wurst(g, a, b, z, c) { for (const s of [-1, 1]) { const k = rohr([[-.62, z.y + .18, s * .2 + .08],[-.2, z.y + .17, s * .2 - .05],[.25, z.y + .17, s * .2 - .05],[.64, z.y + .2, s * .2 + .08]], .165, saft(a), 24); g.add(k, kugel(.165, saft(a), -.62, z.y + .18, s * .2 + .08), kugel(.165, saft(a), .64, z.y + .2, s * .2 + .08)); for (let i = -1; i <= 1; i++) { const r = kiste(.05, .03, .2, saft(dunkler(hex(a), .6)), i * .28, z.y + .33, s * .2 - .03, .01); r.rotation.y = .6; g.add(r); } } g.add(platte(kugel(.22, saft(b), .1, z.y + .04, .58), .5)); if (c) g.add(platte(kugel(.22, saft(c), -.38, z.y + .04, .56), .5)); },
    fisch(g, a, b, z, c) { const o = gruppe(kugel(.5, saft(a), 0, .16, 0, 1.45, .34, .62), kugel(.46, saft(b), .02, .12, .1, 1.35, .26, .55)); const s = form(f => { f.moveTo(0, 0); f.lineTo(.42, .36); f.quadraticCurveTo(.28, 0, .42, -.36); f.closePath(); }, .05, saft(a)); s.rotation.x = -PI / 2; s.position.set(.62, .16, 0); o.add(s, kugel(.05, matt('fff'), -.5, .27, .1), kugel(.03, matt('222'), -.51, .31, .11)); for (let i = 0; i < 3; i++) o.add(reif(.16, .012, saft(dunkler(hex(a), .7)), -.15 + i * .24, .315 - i * .02, 0, true, PI)); o.position.set(0, z.y, -.05); o.rotation.y = .3; g.add(o); if (c) g.add(...[[-.5,.45],[.1,.56],[.55,.4]].map(([x, q]) => platte(walze(.16, .16, .05, saft(c), x, z.y + .06, q, 20), 1))); },
    filet(g, a, b, z, c) { const p = kugel(.5, krume(a), -.1, z.y + .15, -.06, 1.2, .34, .84); g.add(p); for (let i = -2; i <= 2; i++) { const s = rohr([[-.1 + i * .2 - .12, z.y + .29 - i * i * .012, .26],[-.1 + i * .2, z.y + .335 - i * i * .016, 0],[-.1 + i * .2 + .12, z.y + .29 - i * i * .012, -.28]], .022, krume(b)); g.add(s); } g.add(belag(7, .2, 0, c || '6fae3f', .1)); g.children.at(-1).position.set(.52, z.y + .06, .36); },
    spiess(g, a, b, z, c) { for (const s of [-1, 1]) { const o = gruppe(); const st = walze(.025, .025, 2.05, holz('#d9b27a'), 0, 0, 0, 8); st.rotation.z = PI / 2; o.add(st); for (let i = -3; i <= 3; i++) { const m = [a, b, c || a][(i + 6) % 3]; o.add((i + 3) % 2 ? kiste(.2, .26, .26, saft(m), i * .23, 0, 0, .07) : kugel(.15, saft(m), i * .23, 0, 0, .8, 1, 1, 14)); } o.position.set(0, z.y + .15, s * .27); o.rotation.y = s * .08; g.add(o); } },
    ei(g, a, b, z) { for (const [x, q, s] of [[-.26, -.1, 1], [.36, .2, .82]]) { const w = netz(new T.CylinderGeometry(1, 1, 1, 30), saft('fdfaf0'), x, z.y + .03, q); const p = w.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const n = Math.atan2(p.getZ(i), p.getX(i)), r = 1 + Math.sin(n * 3 + x * 5) * .1 + Math.sin(n * 5) * .06; p.setX(i, p.getX(i) * r); p.setZ(i, p.getZ(i) * r); } w.scale.set(.47 * s, .05, .43 * s); g.add(w, kugel(.18 * s, saft(a), x, z.y + .08, q, 1, .62, 1)); } if (b) g.add(belag(9, .6, z.y + .07, b, .035)); },
    eier(g, a, b, z) { [[-.34,.14,.2],[.32,.18,-.5],[0,-.34,1.2]].forEach(([x, q, w], i) => { const o = gruppe(kugel(.28, saft('fbf6e8'), 0, .1, 0, 1.25, .5, 1), kugel(.15, saft(a), 0, .2, 0, 1.15, .45, 1), belag(3, .1, .27, b || '6a4', .03)); o.position.set(x, z.y, q); o.rotation.y = w; g.add(o); }); },
    omelett(g, a, b, z, c) { const o = kugel(.72, krume(a), 0, z.y + .08, -.05, 1, .4, .58); g.add(o, kugel(.66, saft(b), 0, z.y + .1, .12, .98, .3, .5)); g.add(belag(9, .5, 0, c || '6fae3f', .08)); g.children.at(-1).position.y = z.y + .28; g.children.at(-1).scale.z = .5; },
    kaese(g, a, b, z) { const o = gruppe(), f = form(s => { s.moveTo(-.75, 0); s.lineTo(.75, -.42); s.lineTo(.75, .42); s.closePath(); }, .52, saft(a), .03); f.rotation.x = -PI / 2; o.add(f); for (const [x, y, q, r] of [[.78,.3,.1,.1],[.78,.16,-.2,.07],[.3,.55,.05,.09],[.55,.55,-.16,.06],[.0,.3,.24,.09],[.35,.2,.34,.07]]) o.add(kugel(r, saft(b), x, y, q, 1, 1, 1, 12)); o.position.set(-.05, z.y + .02, 0); o.rotation.y = .5; g.add(o); },
    salat(g, a, b, z, c) { const r = Inhalte.wuerfel(5); for (let i = 0; i < 26; i++) { const w = i * 2.4, d = Math.sqrt(i / 26) * z.r * .9, q = netz(M3.flaeche((u, v) => { const x = (u - .5) * .44, y = v * .46; return V(x * Math.sin(Math.PI * Math.min(1, v + .18)), y * .5 + Math.sin(u * 12) * .025, y); }, 7, 5), matt(i % 3 ? a : dunkler(hex(a), .8))); q.position.set(Math.cos(w) * d * .8, z.y + .02 + (1 - d / z.r) * .24, Math.sin(w) * d * .8); q.rotation.set(-r() * .6, w * 1.3, r() * .5); g.add(q); } g.add(belag(9, z.r * .7, z.y + .3, b, .1)); if (c) g.add(belag(9, z.r * .75, z.y + .3, c, .08)); },
    pommes(g, a, b, z) { const r = Inhalte.wuerfel(3), l = []; for (let i = 0; i < 40; i++) { const w = i * 2.4, d = Math.sqrt(i / 40) * .42; l.push([Math.cos(w) * d, z.y + .35 + r() * .2, Math.sin(w) * d, 1, (r() - .5) * .7, r() * 3, (r() - .5) * .7]); } g.add(viele(new T.BoxGeometry(.11, .85, .11), krume(a), l)); if (b) g.add(kugel(.26, saft(b), .22, z.y + .72, .2, 1.1, .5, 1)); },
    chips(g, a, b, z) { const f = M3.flaeche((u, v) => { const x = (u - .5) * 2, y = (v - .5) * 2, q = Math.max(Math.abs(x), Math.abs(y)) / (Math.hypot(x, y) || 1); return V(x * q * .24, (x * x - y * y) * .07, y * q * .2); }, 8, 8); g.add(viele(f, krume(a), kr(34, z.r * .85, 0).map(([x, , q], i) => [x, z.y + .08 + (1 - (x * x + q * q) / (z.r * z.r)) * .38, q, 1, rausch(i) * 2 - 1, i, rausch(i + 7) * 2 - 1, i % 5 ? a : b]))); },
    popcorn(g, a, b, z) { g.add(viele(new T.IcosahedronGeometry(.13, 1), krume('fff'), kr(56, z.r * .95, 0).map(([x, , q], i) => [x, z.y + .1 + (1 - (x * x + q * q) / (z.r * z.r)) * .5, q, .7 + rausch(i) * .7, i, i * 2, 0, i % 4 ? a : b]))); },
    nuesse(g, a, b, z) { g.add(viele(new T.CapsuleGeometry(.08, .09, 5, 10), krume('fff'), kr(48, z.r * .9, 0).map(([x, , q], i) => [x, z.y + .08 + (1 - (x * x + q * q) / (z.r * z.r)) * .3, q, .8 + rausch(i) * .4, rausch(i) * 3, i, rausch(i + 4) * 3, i % 3 ? a : b]))); },
    bonbons(g, a, b, z, c) { const K = [a, b, c || 'f6c54a', '7cc4e8']; kr(12, z.r * .85, 0).forEach(([x, , q], i) => { const m = saft(K[i % 4]), o = gruppe(kugel(.15, m, 0, 0, 0, 1.2, 1, 1, 14)); for (const s of [-1, 1]) { const e = kegel(.12, .16, m, s * .22, 0, 0, 7); e.rotation.z = s * PI / 2; o.add(e); } o.position.set(x, z.y + .14 + (i > 7 ? .2 : 0), q * (i > 7 ? .5 : 1)); o.rotation.set(rausch(i), i * 1.7, 0); g.add(o); }); },
    lutscher(g, a, b, z) { for (const s of [-1, 1]) { const o = gruppe(walze(.035, .035, 1.15, matt('fbfbf6'), 0, .55, 0, 8), walze(.42, .42, .14, saft(a), 0, 1.35, 0, 36)); o.children[1].rotation.x = PI / 2; const p = []; for (let i = 0; i < 50; i++) { const w = i / 49 * TAU * 2.6; p.push([Math.cos(w) * w * .024, 1.35 + Math.sin(w) * w * .024, .085]); } o.add(rohr(p, .032, saft(b), 70)); o.position.set(s * .36, z.y, s * .08); o.rotation.z = -s * .16; g.add(o); } },
    tafel(g, a, b, z) { const o = gruppe(kiste(1.35, .12, .85, saft(a), 0, .06, 0, .03)); for (let i = 0; i < 5; i++) for (let k = 0; k < 3; k++) o.add(kiste(.23, .07, .24, saft((i + k) % 4 ? a : b), -.53 + i * .265, .14, -.27 + k * .27, .03)); o.position.y = z.y; o.rotation.y = .25; g.add(o); },
    eis(g, a, b, z, c) { const K = [a, b, c].filter(Boolean), P = z.tuete ? [[0,.2,0,.5],[0,.78,0,.42],[0,1.24,0,.33]] : [[-.3,.1,.14,.4],[.3,.1,.16,.4],[0,.12,-.3,.4],[0,.55,.02,.36]]; P.slice(0, z.tuete ? K.length : 4).forEach(([x, y, q, r], i) => { const f = K[i % K.length], k = kugel(r, krume(f), x, z.y + y, q, 1, .94, 1, 22); g.add(k, viele(sg(1, 6), krume(f), Array.from({ length:16 }, (_, n) => { const w = n / 16 * TAU; return [x + Math.cos(w) * r * .95, z.y + y - r * .3 + rausch(n + i) * .05, q + Math.sin(w) * r * .95, .075]; }))); }); const w = rohr([[.2, z.y + .7, -.1],[.34, z.y + 1.5, -.22]], .07, krume('d99a4e')); if (!z.tuete) g.add(w); },
    stieleis(g, a, b, z) { for (const s of [-1, 1]) { const o = gruppe(kiste(.56, 1.05, .24, saft(a), 0, .95, 0, .12), kiste(.57, .5, .25, saft(b), 0, 1.24, 0, .12), kiste(.13, .5, .06, holz('#e0bd85'), 0, .22, 0, .03)); o.position.set(s * .38, z.y, s * .05); o.rotation.z = -s * .12; g.add(o); } },
    pudding(g, a, b, z, c) { g.add(dreh([[0,0],[.62,0],[.6,.06],[.48,.4],[.42,.68],[.34,.72],[0,.72]], saft(a), 28), dreh([[.44,.58],[.475,.56],[.45,.69],[.36,.75],[0,.76]], saft(b), 28)); g.children.forEach(k => { k.position.y += z.y + .02; }); for (let i = 0; i < 7; i++) { const w = i * .9; g.add(netz(new T.CapsuleGeometry(.045, .12 + rausch(i) * .2, 4, 8), saft(b), Math.cos(w) * .5, z.y + .5, Math.sin(w) * .5)); } g.add(platte(walze(z.r * .95, z.r * .95, .04, saft(b), 0, z.y + .01, 0, 32), 1)); if (c) g.add(kugel(.11, saft(c), 0, z.y + .85, 0)); },
    trank(g, a, b, z, c) { if (z.glas) { g.add(dreh([[0,.08],[.35,.08],[.455,1.2],[0,1.2]], einmal('trank' + a, () => new T.MeshPhysicalMaterial({ color:hex(a), roughness:.15, side:T.DoubleSide })), 32)); const s = walze(.035, .035, 1.7, matt(b), .14, 1.12, .05, 10); s.rotation.z = -.2; g.add(s); for (let i = 0; i < 3; i++) { const e = kiste(.2, .2, .2, klar('ffffff', .5), -.16 + i * .14, 1.16, -.12 + i * .1, .04); e.rotation.set(i, i * 2, 0); g.add(e); } } else g.add(walze(z.r - .01, z.r - .02, .05, saft(a), 0, z.y, 0, 32)); if (c) { const s = reif(.2, .05, saft(c), .4, z.y + .28, .1, false); s.rotation.y = .5; g.add(s, walze(.19, .19, .03, saft(dunkler(hex(c), 1.35)), .4, z.y + .28, .1, 20)); g.children.at(-1).rotation.set(PI / 2, 0, -.5); g.children.at(-1).rotation.order = 'YXZ'; g.children.at(-1).rotation.set(PI / 2, .5, 0); } },
    heiss(g, a, b, z, c) { g.add(walze(z.r - .01, z.r - .02, .05, saft(a), 0, z.y, 0, 32)); if (b) g.add(viele(sg(1, 10), krume(b), kr(18, .32, z.y + .05).map(([x, y, q], i) => [x, y + rausch(i) * .06, q, .11]))); if (c) g.add(belag(7, .24, z.y + .16, c, .045)); for (let i = 0; i < 3; i++) g.add(rohr(Array.from({ length:7 }, (_, k) => [(i - 1) * .2 + Math.sin(k * 1.1 + i) * .07, z.y + .22 + k * .11, 0]), .022, klar('ffffff', .4), 18)); },
    glas(g, a, b, z, c) { g.add(dreh([[0,.02],[.5,.02],[.56,.1],[.56,.82],[.44,.96]], klar('ffffff', .28), 36), dreh([[0,.05],[.5,.05],[.53,.12],[.53,.78],[0,.78]], saft(a), 32), walze(.5, .5, .2, matt(b), 0, 1.04, 0, 36), kiste(.5, .34, .02, matt('fffaf0'), 0, .45, .56, .01)); if (c) { g.add(platte(kugel(.12, saft(c), 0, .45, .58), 1)); g.children.at(-1).scale.z = .3; } g.children.forEach(k => { k.position.y += z.y; }); },
    apfel(g, a, b, z) { [[-.34,.16],[.36,.22],[.02,-.36]].forEach(([x, q], i) => { const o = gruppe(dreh([[0,.1],[.12,.02],[.3,.08],[.4,.32],[.34,.58],[.16,.66],[.03,.58],[0,.56]], matt(i === 1 ? b : a), 24), rohr([[0,.55,0],[.02,.7,0],[.07,.8,0]], .02, matt('6b4426'), 8)); const bl = kugel(.1, matt('5a9a45'), .15, .76, 0, 1.3, .25, .7, 10); o.add(bl); o.position.set(x, z.y, q); g.add(o); }); },
    birne(g, a, b, z) { [[-.32,.16],[.34,.18],[0,-.34]].forEach(([x, q], i) => { const o = gruppe(dreh([[0,.02],[.2,.03],[.35,.2],[.36,.38],[.24,.62],[.16,.82],[.07,.92],[0,.93]], matt(i === 1 ? b : a), 24), rohr([[0,.9,0],[.03,1.06,0]], .02, matt('6b4426'), 6)); o.position.set(x, z.y, q); g.add(o); }); },
    banane(g, a, b, z) { for (let i = -1; i <= 1; i++) { const p = Array.from({ length:9 }, (_, k) => { const w = -1.05 + k * .26; return V(Math.sin(w) * .75, z.y + .16, .62 - Math.cos(w) * .62 + i * .24); }), o = gruppe(rohr(p, .125, matt(a), 28), kugel(.12, matt(a), ...p[0]), kugel(.12, matt(a), ...p[8]), kugel(.055, matt(b), p[8].x + .1, p[8].y, p[8].z + .08), kugel(.05, matt(b), p[0].x - .1, p[0].y, p[0].z + .08)); o.rotation.y = i * .12; g.add(o); } },
    beeren(g, a, b, z, c) { g.add(viele(sg(1, 14), matt('fff'), kr(34, z.r * .85, 0).map(([x, , q], i) => [x, z.y + .1 + (1 - (x * x + q * q) / (z.r * z.r)) * .28, q, .12 + rausch(i) * .03, 0, 0, 0, i % 5 === 0 ? b : a]))); const l = kugel(.16, matt(c || '5a9a45'), .22, z.y + .5, .1, 1.5, .2, .8, 12); l.rotation.y = .6; g.add(l); },
    erdbeeren(g, a, b, z) { kr(7, .5, 0).forEach(([x, , q], i) => { const o = gruppe(dreh([[0,0],[.08,.03],[.2,.24],[.22,.36],[.14,.44],[0,.45]], saft(a), 18), viele(sg(1, 5), matt('f7dd8a'), Array.from({ length:18 }, (_, n) => { const w = n * 2.4, y = .08 + n * .018, r = .06 + Math.sin(Math.min(1, y / .4) * 1.5) * .165; return [Math.cos(w) * r, y, Math.sin(w) * r, .012]; }))); for (let k = 0; k < 5; k++) { const e = kugel(.09, matt(b), Math.cos(k * 1.257) * .08, .46, Math.sin(k * 1.257) * .08, 1, .22, .5, 8); e.rotation.y = -k * 1.257; o.add(e); } o.position.set(x, z.y + (i === 0 ? .28 : 0), q); o.rotation.set(rausch(i) * .7, i, i ? .5 : 0); g.add(o); }); },
    kirschen(g, a, b, z) { [[-.4,.12],[-.05,.32],[.36,.12],[.1,-.3]].forEach(([x, q], i) => { g.add(kugel(.22, saft(a), x, z.y + .2, q)); g.add(rohr([[x, z.y + .4, q],[x * .6, z.y + .75, q * .6],[0, z.y + 1.05, -.05]], .02, matt(b), 12)); }); g.add(kugel(.17, matt('5a9a45'), .16, z.y + 1.05, 0, 1.4, .2, .8, 12)); },
    traube(g, a, b, z) { const l = []; for (let k = 0; k < 6; k++) { const n = [1,3,5,6,5,4][k]; for (let i = 0; i < n; i++) { const w = i / n * TAU + k, r = n * .048; l.push([-.6 + k * .24, z.y + .2 + Math.max(0, Math.sin(w)) * r * 1.2, Math.cos(w) * r * 1.3, .15]); } } g.add(viele(sg(1, 14), matt(a), l), rohr([[.55, z.y + .25, 0],[.85, z.y + .36, .05]], .035, matt('6b4426'), 6), kugel(.2, matt(b), .74, z.y + .4, .2, 1.3, .2, 1, 10)); },
    melone(g, a, b, z) { for (const s of [0, 1]) { const o = gruppe(netz(new T.CylinderGeometry(.82, .82, .24, 30, 1, false, 0, PI), matt(b), 0, 0, 0), netz(new T.CylinderGeometry(.74, .74, .25, 30, 1, false, 0, PI), saft(a), 0, 0, 0)), p = (r, m, y) => { const f = new T.Shape(); f.absarc(0, 0, r, 0, PI); const q = netz(new T.ShapeGeometry(f, 24), m); return q; }; for (const y of [-1, 1]) { const u = p(.82, matt('eaf3cf')); u.rotation.x = PI / 2; u.rotation.z = -PI / 2; u.position.y = y * .1255; const v = p(.74, saft(a)); v.rotation.copy(u.rotation); v.position.y = y * .1285; o.add(u, v); } o.add(viele(sg(1, 6), matt('2d1f1c'), Array.from({ length:14 }, (_, i) => { const w = .25 + (i % 7) * .44, r = i > 6 ? .55 : .34; return [Math.sin(w) * r, (i % 2 ? 1 : -1) * .13, Math.cos(w) * r, .035]; }))); o.rotation.set(0, 0, PI / 2 - .1); const h = gruppe(o); h.position.set(-.1 + s * .3, z.y + .02, -.25 + s * .5); h.rotation.y = PI / 2 + .3 + s * .25; g.add(h); } },
    zitrus(g, a, b, z) { g.add(kugel(.38, matt(a), -.34, z.y + .34, -.16, 1.08, .95, .95)); const o = gruppe(netz(new T.SphereGeometry(.38, 26, 12, 0, TAU, PI / 2, PI / 2), matt(a)), walze(.38, .38, .02, matt('fdf6dc'), 0, 0, 0, 32)); for (let i = 0; i < 8; i++) { const w = i / 8 * TAU + .1, f = netz(new T.CylinderGeometry(.31, .31, .03, 6, 1, false, w, .68), saft(b), 0, .012, 0); f.scale.set(1, 1, 1); o.add(f); } o.position.set(.36, z.y + .33, .08); o.rotation.set(.8, 0, -.3); g.add(o); const s = o.clone(); s.position.set(-.12, z.y + .31, .46); s.rotation.set(.28, .5, .12); s.scale.setScalar(.8); g.add(s); },
    ananas(g, a, b, z) { g.add(kugel(.45, matt(a), 0, z.y + .55, 0, 1, 1.25, 1)); g.add(viele(new T.ConeGeometry(.09, .09, 4), matt('fff'), Array.from({ length:80 }, (_, i) => { const y = -1 + (i + .5) / 40, w = i * 2.39996, r = Math.sqrt(Math.max(0, 1 - y * y)); return [Math.cos(w) * r * .45, z.y + .55 + y * .56, Math.sin(w) * r * .45, 1, 0, -w, -PI / 2, i % 2 ? a : 'c98a2c']; }).filter(q => q[1] > z.y))); for (let i = 0; i < 14; i++) { const w = i * 2.4, r = .12 + (i % 3) * .05, k = kegel(.06, .55 - (i % 3) * .1, matt(b), Math.cos(w) * r, z.y + 1.3, Math.sin(w) * r, 6); k.rotation.set(Math.sin(w) * .5, 0, -Math.cos(w) * .5); g.add(k); } },
    scheibenobst(g, a, b, z, c) { [[-.36,.12],[.34,.2],[0,-.36],[.03,.1]].forEach(([x, q], i) => { const o = gruppe(walze(.33, .33, .1, matt(b), 0, 0, 0, 24), walze(.3, .3, .105, saft(a), 0, 0, 0, 24), viele(sg(1, 6), matt(c || '2d1f1c'), Array.from({ length:9 }, (_, n) => [Math.cos(n * .7) * .13, .055, Math.sin(n * .7) * .13, .022]))); o.position.set(x, z.y + .06 + (i === 3 ? .12 : 0), q); o.rotation.z = i === 3 ? .15 : 0; g.add(o); }); },
    wurzel(g, a, b, z) { for (let i = -2; i <= 2; i++) { const o = gruppe(netz(new T.ConeGeometry(.15, 1.15, 14), matt(a), 0, 0, 0)); o.children[0].rotation.z = PI / 2 * 1; for (let k = 0; k < 4; k++) { const bl = kegel(.05, .42, matt(b), -.74, .02 + (k % 2) * .06, (k - 1.5) * .07, 5); bl.rotation.z = PI / 2 + (k - 1.5) * .12; o.add(bl); } o.children[0].rotation.z = -PI / 2; o.position.set(.12, z.y + .14 + (i % 2 ? .1 : 0), i * .23); o.rotation.y = i * .08; g.add(o); } },
    pilz(g, a, b, z) { [[-.32,.2,1],[.36,.14,.85],[.02,-.32,1.12],[.05,.44,.6]].forEach(([x, q, s]) => { const o = gruppe(dreh([[0,0],[.14,.02],[.12,.3],[.1,.42],[0,.42]], matt(b), 16), dreh([[.1,.38],[.36,.36],[.4,.42],[.3,.62],[.12,.7],[0,.71]], matt(a), 24)); o.position.set(x, z.y, q); o.scale.setScalar(s); o.rotation.z = (x - .1) * -.2; g.add(o); }); },
    kohl(g, a, b, z) { g.add(kugel(.5, matt(b), 0, z.y + .46, 0)); for (let i = 0; i < 9; i++) { const w = i * 2.4, q = netz(M3.flaeche((u, v) => { const x = (u - .5) * 1.7, y = (1 - v) * 1.5 - .5, r = .53 + i * .012 + Math.max(0, .25 - v) * .35; return V(Math.sin(x) * Math.cos(y) * r, Math.sin(y) * r + Math.sin(u * 16) * .02 * (1 - v), Math.cos(x) * Math.cos(y) * r); }, 14, 10), matt(i % 2 ? a : dunkler(hex(a), .86))); q.position.y = z.y + .46; q.rotation.y = w; g.add(q); } },
    roeschen(g, a, b, z) { [[-.36,.14,1],[.34,.18,1],[0,-.34,1.1],[.02,.4,.8]].forEach(([x, q, s], n) => { const o = gruppe(walze(.1, .13, .3, matt(b), 0, .15, 0, 10), viele(new T.IcosahedronGeometry(.13, 1), matt(a), Array.from({ length:20 }, (_, i) => { const y = i / 20, w = i * 2.4, r = Math.sqrt(1 - y * y) * .24; return [Math.cos(w) * r, .32 + y * .24, Math.sin(w) * r, .8 + rausch(i + n) * .4]; }))); o.position.set(x, z.y, q); o.scale.setScalar(s); g.add(o); }); },
    mais(g, a, b, z) { for (const s of [-1, 1]) { const l = []; for (let k = 0; k < 15; k++) { const x = -.6 + k * .085, r = .19 * Math.sqrt(1 - ((k - 6) / 11) ** 2); for (let i = 0; i < 11; i++) { const w = i / 11 * TAU + (k % 2) * .28; l.push([x, Math.cos(w) * r, Math.sin(w) * r, .058]); } } const o = gruppe(viele(sg(1, 7), saft(a), l)); for (const w of [-.5, .5]) { const e = kugel(.3, matt(b), .56, -.02, w * .3, 1.5, .4, .55, 12); e.rotation.y = w * -.6; o.add(e); } o.position.set(0, z.y + .22, s * .27); o.rotation.y = s * .12; g.add(o); } },
    tomate(g, a, b, z) { [[-.34,.16,1],[.36,.2,.9],[.0,-.34,1.05]].forEach(([x, q, s], i) => { const o = gruppe(kugel(.34, saft(a), 0, .28, 0, 1, .82, 1)); for (let k = 0; k < 5; k++) { const e = kugel(.12, matt(b), Math.cos(k * 1.257 + i) * .1, .57, Math.sin(k * 1.257 + i) * .1, 1.2, .18, .45, 8); e.rotation.y = -k * 1.257 - i; o.add(e); } o.position.set(x, z.y, q); o.scale.setScalar(s); g.add(o); }); },
    gurke(g, a, b, z) { const k = netz(new T.CapsuleGeometry(.17, .8, 8, 18), matt(a), -.18, z.y + .17, -.3); k.rotation.set(0, .15, PI / 2); g.add(k); for (let i = 0; i < 6; i++) { const o = gruppe(walze(.19, .19, .06, matt(a), 0, 0, 0, 22), walze(.165, .165, .064, saft(b), 0, 0, 0, 20)); o.position.set(-.55 + i * .22, z.y + .1, .28 + Math.sin(i) * .06); o.rotation.set(.35, 0, .15); g.add(o); } },
    schote(g, a, b, z) { for (let i = -2; i <= 2; i++) { const p = [[-.62, z.y + .16, i * .22],[-.2, z.y + .2, i * .24],[.25, z.y + .14, i * .22 + .05],[.66, z.y + .08, i * .2 + .16]], o = gruppe(); for (let k = 0; k < 12; k++) { const c = new T.CatmullRomCurve3(p.map(q => V(...q))), u = k / 11, q = c.getPoint(u); o.add(kugel(.125 * (1 - u * .82), saft(i % 2 ? b : a), q.x, q.y, q.z, 1.4, 1, 1, 12)); } o.add(rohr([[-.68, z.y + .17, i * .22],[-.84, z.y + .26, i * .23]], .035, matt('5a9a45'), 6)); g.add(o); } },
    paprika(g, a, b, z) { [[-.32,.1,a],[.36,.18,b],[.04,-.38,a]].forEach(([x, q, f], i) => { const o = gruppe(netz(M3.flaeche((u, v) => { const w = u * TAU, r = Math.sin(Math.min(1, v * 1.08 + .02) * PI) ** .45 * .3 * (1 + Math.abs(Math.cos(w * 2)) * .14); return V(Math.sin(w) * r, (1 - v) * .66, Math.cos(w) * r); }, 32, 14, true), saft(f)), rohr([[0,.62,0],[.02,.78,0],[.08,.86,0]], .035, matt('4f8f45'), 8)); o.position.set(x, z.y, q); o.rotation.y = i; g.add(o); }); },
    kuerbis(g, a, b, z) { for (let i = 0; i < 9; i++) { const w = i / 9 * TAU, k = kugel(.36, matt(a), Math.cos(w) * .3, z.y + .4, Math.sin(w) * .3, .72, 1.08, .95, 16); k.rotation.y = -w; g.add(k); } g.add(rohr([[0, z.y + .72, 0],[.02, z.y + .92, 0],[.12, z.y + 1.02, .03]], .07, matt(b), 10)); },
    zwiebel(g, a, b, z) { [[-.34,.16],[.36,.2],[.02,-.36]].forEach(([x, q], i) => { const o = gruppe(dreh([[0,0],[.1,.02],[.32,.16],[.35,.3],[.24,.48],[.08,.58],[.04,.76],[0,.78]], matt(i === 1 ? b : a), 14)); o.position.set(x, z.y, q); o.rotation.z = i ? .1 : -.1; g.add(o); }); },
    knollen(g, a, b, z, c) { kr(6, .5, 0).forEach(([x, , q], i) => { const k = kugel(.27, krume(i % 3 ? a : b), x, z.y + .2 + (i === 0 ? .2 : 0), q, 1.2, .8, .9, 16); k.rotation.y = i; g.add(k); }); if (c) g.add(belag(10, .55, z.y + .42, c, .05)); },
    pfannkuchen(g, a, b, z, c) { for (let i = 0; i < 5; i++) g.add(walze(.64 - i * .012, .65, .1, krume(i % 2 ? a : dunkler(hex(a), 1.1)), Math.sin(i * 2) * .04, z.y + .06 + i * .11, Math.cos(i * 3) * .04, 32)); g.add(platte(kugel(.42, saft(b), 0, z.y + .59, 0), .16)); for (const w of [.3, 1.7, 3.1, 4.6]) g.add(netz(new T.CapsuleGeometry(.06, .22, 4, 8), saft(b), Math.cos(w) * .6, z.y + .46, Math.sin(w) * .6)); g.add(c ? belag(7, .3, z.y + .68, c, .1) : kiste(.24, .1, .24, saft('ffe9a0'), 0, z.y + .69, 0, .03)); },
    wickel(g, a, b, z, c) { for (const s of [-1, 1]) { const o = gruppe(walze(.25, .23, 1.15, krume(a), 0, 0, 0, 22)); o.add(belag(7, .17, .6, b, .09), belag(6, .15, .63, c || '6fae3f', .07)); o.rotation.z = PI / 2 - .1; const h = gruppe(o); h.position.set(s * .05, z.y + .26, s * .3); h.rotation.y = s * .25; g.add(h); } },
    haeppchen(g, a, b, z, c) { kr(8, .58, 0).forEach(([x, , q], i) => { const f = [b, c || b][i % 2]; g.add(walze(.17, .17, .2, krume(a), x, z.y + .12, q, 18), walze(.18, .18, .035, matt('3a4a38'), x, z.y + .1, q, 18), kugel(.13, saft(f), x, z.y + .26, q, 1.1, .5, 1, 12)); }); },
    auflauf(g, a, b, z, c) { g.add(kiste(1.74, .18, 1.08, krume(a), 0, z.y, 0, .07)); g.add(viele(sg(1, 8), krume('fff'), Array.from({ length:44 }, (_, i) => [(rausch(i) - .5) * 1.5, z.y + .09, (rausch(i + 99) - .5) * .9, .07 + rausch(i + 5) * .06, 0, i, 0, i % 3 ? a : b]))); if (c) g.add(viele(sg(1, 8), saft(c), Array.from({ length:12 }, (_, i) => [(rausch(i + 30) - .5) * 1.4, z.y + .13, (rausch(i + 60) - .5) * .8, .08]))); },
    muscheln(g, a, b, z) { kr(8, .55, 0).forEach(([x, , q], i) => { const o = gruppe(); for (const s of [-1, 1]) { const k = netz(new T.SphereGeometry(.24, 16, 10, 0, TAU, 0, PI / 2), matt(a), 0, 0, 0); k.scale.set(1.25, .5, .8); k.rotation.x = s > 0 ? -.55 : PI + .25; o.add(k); } o.add(kugel(.12, saft(b), 0, .02, .05, 1.2, .6, .8, 10)); o.position.set(x, z.y + .16, q); o.rotation.y = i * 1.3; g.add(o); }); },
    krabben(g, a, b, z) { kr(8, .52, 0).forEach(([x, , q], i) => { const o = gruppe(); for (let k = 0; k < 7; k++) { const w = k * .42; o.add(kugel(.13 - k * .011, saft(k % 2 ? b : a), Math.cos(w) * .2, Math.sin(w) * .2, 0, 1, 1, 1.05, 12)); } const f = kugel(.1, saft(a), Math.cos(2.9) * .25, Math.sin(2.9) * .22 - .04, 0, .5, 1.1, 1.3, 8); o.add(f); o.position.set(x, z.y + .08, q); o.rotation.y = i * 2; g.add(o); }); },
    wolke(g, a, b, z) { g.add(viele(new T.IcosahedronGeometry(.3, 2), einmal('watte' + a, () => new T.MeshStandardMaterial({ color:hex(a), roughness:1 })), Array.from({ length:16 }, (_, i) => { const y = 1 - i / 8, w = i * 2.4, r = Math.sqrt(Math.max(0, 1 - y * y)) * .42; return [Math.cos(w) * r, z.y + .95 + y * .38, Math.sin(w) * r, .8 + rausch(i) * .5]; })), walze(.035, .05, 1, matt(b), 0, z.y + .3, 0, 10)); },
    stern(g, a, b, z, c) { kr(6, .52, 0).forEach(([x, , q], i) => { const s = form(f => { for (let k = 0; k < 10; k++) { const r = k % 2 ? .13 : .29, w = k * PI / 5; k ? f.lineTo(Math.sin(w) * r, Math.cos(w) * r) : f.moveTo(0, r); } f.closePath(); }, .1, krume(a), .03); s.rotation.set(-PI / 2, 0, i); s.position.set(x, z.y + .05 + (i ? 0 : .16), q); g.add(s, platte(kugel(.1, saft(i % 2 ? b : c || b), x, z.y + .2 + (i ? 0 : .16), q), .4)); }); },
    herz(g, a, b, z) { [[-.36,.1,.2],[.38,.16,-.2],[0,-.3,0]].forEach(([x, q, w]) => { const h = (s, t, m, y) => { const f = form(p => { p.moveTo(0, -.32 * s); p.bezierCurveTo(-.55 * s, .05 * s, -.3 * s, .42 * s, 0, .2 * s); p.bezierCurveTo(.3 * s, .42 * s, .55 * s, .05 * s, 0, -.32 * s); }, t, m, .03); f.rotation.set(-PI / 2, 0, w); f.position.set(x, z.y + y, q); g.add(f); }; h(1, .1, krume(a), .04); h(.78, .03, saft(b), .15); }); },
    turm(g, a, b, z, c) { [a, b, c || a, b].forEach((f, i) => { g.add(kiste(1 - i * .19, .24, .8 - i * .15, saft(f), 0, z.y + .13 + i * .24, 0, .06)); }); const s = walze(.012, .012, .5, holz('#d9b27a'), 0, z.y + 1.25, 0, 6), fa = form(f => { f.moveTo(0, 0); f.lineTo(.34, .1); f.lineTo(0, .2); f.closePath(); }, .01, matt('d9502f'), .004); fa.position.set(.01, z.y + 1.28, 0); g.add(s, fa); },
    stein(g, a, b, z) { [[-.3,.1,.36],[.34,.2,.3],[.05,-.34,.33],[.02,.08,.28]].forEach(([x, q, r], i) => { const k = netz(new T.DodecahedronGeometry(r, 1), krume(i % 2 ? b : a), x, z.y + r * .7 + (i === 3 ? .3 : 0), q); k.scale.y = .8; k.rotation.set(i, i * 2, 0); g.add(k); }); },
    kristall(g, a, b, z) { for (let i = 0; i < 11; i++) { const w = i * 2.4, r = i ? .2 + (i % 3) * .14 : 0, h = .9 - r, k = netz(new T.CylinderGeometry(.0, .13, h, 6), saft(i % 2 ? a : b), Math.cos(w) * r, z.y + h / 2, Math.sin(w) * r); k.rotation.set(Math.sin(w) * r * .7, i, -Math.cos(w) * r * .7); g.add(k); } },
    wurm(g, a, b, z) { for (let i = 0; i < 5; i++) { const p = Array.from({ length:8 }, (_, k) => [-.6 + k * .17, z.y + .1 + Math.max(0, Math.sin(k * 1.4 + i)) * .16, (i - 2) * .22 + Math.sin(k * 1.6 + i * 2) * .1]); g.add(rohr(p, .075, saft(i % 2 ? a : b), 30), kugel(.085, saft(i % 2 ? b : a), ...p[7])); } },
  };
  /* ---------- Streu obendrauf ---------- */
  const STREU = {
    k:(g, f, h) => g.add(viele(new T.SphereGeometry(1, 6, 4), matt(f), kr(14, .5, h, 4).map(([x, y, q], i) => [x, y, q, .045, i, i * 2, 0]))), s:(g, f, h) => g.add(rohr(Array.from({ length:12 }, (_, i) => [-.5 + i * .09, h + .02 + Math.sin(i * .28) * .04, (i % 2 ? 1 : -1) * .22]), .035, saft(f), 60)),
    z:(g, f, h) => g.add(viele(new T.CapsuleGeometry(.018, .06, 3, 5), matt('fff'), kr(26, .5, h, 2).map(([x, y, q], i) => [x, y, q, 1, PI / 2, 0, i, ['f6c', '6bf', 'fd5', '7d8', f][i % 5]]))), b:(g, f, h) => g.add(kugel(.13, saft(f), 0, h + .08, 0, 1, 1, 1, 16)), f:(g, f, h) => { const s = walze(.012, .012, .45, holz('#d9b27a'), .2, h + .22, 0, 6), q = form(p => { p.moveTo(0, 0); p.lineTo(.3, .09); p.lineTo(0, .18); p.closePath(); }, .01, matt(f), .004); q.position.set(.2, h + .26, 0); g.add(s, q); },
  };
  // Bauplan als Text: "Gefäß inhalt farbe1 farbe2 farbe3 streu:farbe"
  function bau(plan) {
    const [g, art, ...r] = plan.split(' '), G = new T.Group(), gef = new T.Group(), inh = new T.Group(), f = r.filter(x => !x.includes(':')), st = r.filter(x => x.includes(':')); const [gn, gf] = g.split('.'); const z = GEF[gn](gef, gf && hex(gf)); INH[art](inh, f[0], f[1] === '0' ? null : f[1] || f[0], z, f[2]);
    if (st.length) { inh.updateMatrixWorld(true); const h = new T.Box3().setFromObject(inh).max.y; for (const s of st) STREU[s[0]](inh, s.slice(2), h); }
    if (art === 'brezel' && !f[2]) inh.position.y = .02; G.add(gef, inh); G.userData.inhalt = inh; G.userData.gefaess = gef; return G;
  }
  return { bau, GEF, INH };
})();
// id|Name|Bild|Preis|Geschmack|Bauplan|Beschreibung. Geschmack: s süß, l salzig, u sauer, f scharf, b bitter, w würzig, m mild und cremig, i frisch
const ESSTEXT = {
'Brot und Gebäck|🥖':`
brot|Knusperbrot|🍞|6|lw|H laib c98a4a e8c48c|Kracht so laut, dass Gespräche kurz pausieren.
brezel|Riesenbrezel|🥨|7|l|H brezel a8622c fff|Drei Löcher, null Sorgen.
b_saat|Körnerlaib|🍞|8|wb|H laib 8a5a34 c99a62 z:e8d8a8|Mit so vielen Körnern, dass Spatzen anklopfen.
b_misch|Graubrot mit Kruste|🍞|7|w|H laib a07346 d8b98a|Ehrlich, rund und nie beleidigt.
b_stange|Lange Latte|🥖|7|l|H stange d9a052 f0d09a|Passt in keine Tasche. Wirklich in keine.
b_broet|Drei warme Brötchen|🥯|6|l|H broetchen d59a50 f4e3b8|Kommen nur im Dreierpack, weil sie sich mögen.
b_mohn|Mohnbrötchen|🥯|7|l|H broetchen cf9550 2f3038|Die schwarzen Punkte findet man noch am Abend.
b_zopf|Sonntagszopf|🥐|11|s|H zopf d8963f efc071|Geflochten von jemandem mit sehr viel Geduld.
b_horn|Butterhörnchen|🥐|9|sm|T hoernchen d99c4a eec177|Neunzig Prozent Butter, der Rest ist Mut.
b_schnitten|Weiche Scheiben|🍞|5|m|H scheiben c08a50 f6e6c4|Brot für Leute, die keine Kruste diskutieren wollen.
b_kaesestange|Käsestangen|🥖|8|lw|H stange e0a03c f7dd84|Riechen durch zwei geschlossene Türen.
b_radi|Radieschenstulle|🍞|8|if|H belegtbrot b07c46 fbf6e2 d2436a|Knackt oben und unten.
b_kaesebrot|Dicke Käsestulle|🧀|9|lw|H belegtbrot b07c46 f5c23c 7ab648|Der Käse steht rechts und links über. So muss das.
b_marmelade|Marmeladenbrot|🍞|7|s|H belegtbrot d6a262 b3243f d8455a|Fällt immer auf die falsche Seite.
b_honigbrot|Honigschnitte|🍯|8|s|H belegtbrot d6a262 eaa62a f6cf64|Klebt an Fingern, Tisch und Erinnerung.
b_fladen|Kräuterfladen|🫓|9|w|H fladen dfb474 cfd68a 4f8f45|Flach wie ein Montag, aber viel besser.
b_knaecke|Knusperblatt|🫓|5|l|H scheiben b98148 d9a868|Darüber reden geht nur mit Untertiteln.
b_pfannenbrot|Pfannenbrot|🫓|8|l|F fladen e0b87a efd9a4 b98148|Aus der Pfanne direkt in die Hand, dann pusten.
b_toast|Goldener Röster|🍞|6|m|T scheiben b06f34 e9b96a|Genau drei Sekunden vor zu dunkel.
b_knolle|Knobibrot|🧄|9|wf|H stange d9a052 7fae4e|Danach hat man viel Platz um sich herum.`,
'Suppen und Eintöpfe|🍲':`
suppe|Topfsuppe|🍲|12|w|S suppe d98a3c e8a03c 6fae3f|Alles drin, was der Topf hergab.
s_tomate|Tomatensuppe|🍅|10|wu|S suppe d8432b f6ead2 4f8f45|Macht lustige Bärte.
s_kuerbis|Kürbissuppe|🎃|11|m|S suppe f09a2a fff3d8 5a7a34|Leuchtet beinahe im Dunkeln.
s_linse|Linsentopf|🍲|10|w|S suppe 8f6237 c07a3c e58a3a|Zählen lohnt nicht, es sind sehr viele.
s_erbse|Erbseneintopf|🫛|10|wm|S suppe 86a83c 5f8a2c d9774a|So dick, dass der Löffel strammsteht.
s_nudel|Buchstabenlose Nudelsuppe|🍜|9|l|S suppe ecc860 f7e6a6 ef8a34|Die Buchstaben waren aus. Punkte gab es noch.
s_kraut|Krautsuppe|🥬|8|uw|S suppe cfa94a e6e0a0 d8593a|Riecht nach Großmutters Flur.
s_fisch|Hafensuppe|🐟|13|lw|S suppe d99a5a f7efe0 e2705a|Schmeckt nach Tau, Netz und guter Laune.
s_zwiebel|Zwiebelsuppe|🧅|10|wl|S suppe a8652c e8c070 d99c4a|Beim Kochen wird geweint, beim Essen nicht mehr.
s_kalt|Kalte Gurkensuppe|🥒|10|iu|S suppe cfe3b0 6fae5a fffdf0|Für Tage, an denen sogar der Schatten schwitzt.
s_feuer|Glutsuppe|🌶️|12|f|S suppe c8321c e2571c f6b83c|Man kocht sie nicht. Man handelt mit ihr.
s_spargel|Spargelcremesuppe|🥣|12|m|S suppe f1ecc8 cfd89a 7ab648|Sehr fein. Bitte leise löffeln.
s_bohne|Bohnentopf|🫘|10|w|S suppe a04a2c 7c2f22 e8b84a|Unterhält noch Stunden später.
s_pilz|Pilzcremesuppe|🍄|12|wm|S suppe c9a878 9a6b42 f3e6cc|Schmeckt nach Wald ohne Mücken.
s_kokos|Kokossuppe|🥥|13|mf|S suppe f6ecd2 f09a3c 6fae3f|Erst sanft, dann überraschend wach.
s_ruebe|Rote-Rüben-Suppe|🥣|10|mu|S suppe 9c1f4c fff6ee 6fae3f|Achtung bei weißen Hemden.
s_kaese|Käsesuppe|🧀|12|ml|S suppe f3c95a fdf0c0 b98148|Zieht Fäden bis zum Nachbartisch.
s_morgen|Haferbrei|🥣|7|m|S suppe e9d8b4 b3243f 5a4fae|Weich genug für sehr frühe Gespräche.`,
'Nudeln und Reis|🍝':`
nudel|Nudelnest|🍝|14|w|T nudeln efcf72 c8402c 4f8f45|Bewohnt, aber die Vögel sind ausgezogen.
n_pilz|Pilznudeln|🍝|14|wm|T nudeln efd890 b98a5c 6b4426|Jede Gabel findet einen Pilz. Fast jede.
n_gruen|Kräuternudeln|🍝|13|w|T nudeln e4d67c 5f9a3c f6eccb|So grün, dass eine Schnecke gefragt hat.
n_butter|Butternudeln|🍝|9|m|T nudeln f4dc8a ffe9a0|Nichts dran, alles gut.
n_feuer|Nudeln Wutanfall|🌶️|14|f|T nudeln efcf72 b82a16 e2371c|Schreien nicht. Man selbst schreit.
n_ofen|Nudelauflauf|🧀|15|lm|D auflauf e9a93e f7d774 c8402c|Die Kruste ist Verhandlungssache.
n_schmetter|Schleifchennudeln|🎀|13|m|T kurznudeln f2d785 f7efd2 6fae5a|Hübsch genug für ein Geschenk.
n_roehre|Röhrennudeln|🍝|13|w|S kurznudeln f0cf74 d2502e f7e7c0|Durch jede kann man die Lampe sehen.
n_kaese|Käsespätzle|🧀|15|lm|F kurznudeln f0c452 fbe6a0 a8652c|Einmal umrühren zählt als Sport.
n_meer|Strandnudeln|🦐|17|l|T nudeln efd890 f6ead2 ef7a5a|Mit echten Krabben und etwas gedachtem Sand.
n_salat|Kalter Nudelsalat|🥗|11|um|S kurznudeln f2d785 f6f1dc d2436a|Erscheint auf jeder Feier unaufgefordert.
r_weiss|Schüssel Reis|🍚|7|m|S haufen fbf8ee|Ganz viele kleine Kollegen.
r_pfanne|Bunte Reispfanne|🍚|13|w|F haufen f0d694 e2574c 6fae3f|Alles, was klein geschnitten werden kann.
r_milch|Milchreis mit Zimt|🍚|9|sm|S haufen fdf6e4 b06a34|Für diesen Reis braucht man eine Decke.
r_blau|Blauer Reis|🫐|14|s|S haufen 6f7fd0 4a57b0 f3c0d6|Kocht sich so, wenn man Blaubeeren vergisst.
r_pilz|Schlotzreis|🍚|14|wm|T haufen ecdca8 c79a5c 8a5a34|Muss langsam vom Löffel gleiten. Mit Haltung.
r_kugel|Reisbällchen|🍙|10|l|L kugeln fbf8ee 3a4a38 f3efe0|Passen in jede Hand und keine Hosentasche.
r_scharf|Reis mit Rumms|🌶️|13|f|S haufen f2c27a cf2e18 e2571c|Der Rumms kommt nach dem dritten Bissen.`,
'Warmes vom Herd|🍳':`
ei|Spiegelei|🍳|8|l|F ei f5b01e 3a3230|Schaut freundlich zurück.
pizza|Pizzaecke|🍕|13|lw|H stuecke dfa85c d2432b b3243f|Die Ecke ist die wichtigste Stelle.
h_pizza|Runder Inselfladen|🍕|18|lw|H fladen dfa85c d2432b 4f8f45|Reicht für vier oder für eine sehr ehrliche Person.
h_puffer|Kartoffelpuffer|🥔|10|ls|T pfannkuchen c98a3c f5e7a8|Die Pfanne spricht noch davon.
h_brei|Kartoffelbrei mit See|🥔|9|m|T haufen f6e3a0 a8652c|Der See in der Mitte ist Pflicht.
h_brat|Bratkartoffeln|🥔|10|lw|F knollen d99c4a b9742f 6fae3f|Goldbraun außen, geduldig innen.
h_kloss|Klöße im Soßenteich|🥟|13|w|T kugeln f3e6bc 8a4a24 f6ecca|Schwimmen gut, reden wenig.
h_gulasch|Gulasch|🍲|16|wf|S suppe 8a3418 6b2414 d8593a|Steht seit gestern auf dem Herd. Mit Absicht.
h_bratling|Linsenbratling|🫘|12|w|T filet 9a5a30 6b3a1e 6fae3f|Knusprig vor Stolz.
h_schnitzel|Riesenschnitzel|🍽️|17|l|T filet dc9a42 b9742f f2d43a|Der Teller ist nur noch Dekoration.
h_wurst|Bratwurst mit Senf|🌭|12|lw|T wurst a8502c e2b02c d8432b|Zwei Stück, damit keine allein ist.
h_burger|Doppeldecker|🍔|15|lw|T burger d99a4a 6b3a22 6fae3f|Erst anschauen, dann Plan machen, dann beißen.
h_gemburger|Gemüseburger|🍔|14|wi|T burger d99a4a b8743a 7ec04a|Knackt an vier verschiedenen Stellen.
h_wrap|Rollfladen|🌯|13|wi|H wickel ecd09a d2432b 6fae3f|Läuft unten aus. Immer. Bei allen.
h_spiess|Bunter Grillspieß|🍢|14|w|T spiess b0552c e2371c f2b82c|Schwertkampf verboten, Naschen erlaubt.
h_omelett|Kräuteromelett|🍳|11|wm|T omelett f2c14a f8dc7c 5f9a3c|Zugeklappt wie ein gutes Buch.
h_kraut|Krautwickel|🥬|13|w|T wickel 9fb85a 8a4a24 d8b04a|Kohl im Schlafanzug.
h_maultasche|Teigtaschen|🥟|13|w|S tasche efdcae d9bd84|Innen steckt ein Geheimnis. Es ist Spinat.
h_auflauf|Gemüseauflauf|🥘|13|wm|D auflauf e3b04c f7e2a0 6fae3f|Versteckt Gemüse unter Käse. Funktioniert.
h_bohnen|Bohnen auf Toast|🫘|9|sw|T belegtbrot d6a262 c8502c b8432b|Frühstück, das sich nicht rechtfertigt.
h_fondue|Käsetopf zum Tunken|🫕|19|lm|S suppe f5cc52 fbe89c d9a052|Wer sein Brot verliert, muss singen.
h_paprika|Gefüllte Paprika|🫑|14|w|T paprika d2321e 5f9a3c|Das Gemüse ist hier auch der Teller.`,
'Vom Meer|🐟':`
fisch|Bratfisch|🐟|15|l|T fisch c98a48 e8c98a f2d43a|Hat bis zuletzt freundlich geguckt.
m_blau|Blauer Bratling|🐟|16|l|T fisch 6f93ad d7e3ea f2d43a|Die Farbe ist echt, der Fisch war stur.
m_rosa|Rosa Filet|🍣|18|lm|T filet ee8a6a f6b49a 7ec04a|Zerfällt höflich in Scheiben.
m_stab|Fischstangen|🐟|10|l|P pommes dd9a42 fbfaf2|Fische sehen eigentlich anders aus.
m_brot|Fischbrötchen|🥪|11|lu|H burger d99a4a c9d6de 7ec04a|Muss im Stehen gegessen werden, mit Blick auf Möwen.
m_muschel|Topf voll Muscheln|🐚|17|lw|S muscheln 3c4766 f0a04a|Klappern beim Essen den Takt.
m_krabbe|Krabbenteller|🦐|18|l|T krabben f08a62 fbd6bf|Die kleinen Kringel verschwinden erstaunlich schnell.
m_rolle|Algenröllchen|🍣|15|li|H haeppchen fbf8ee ef7a5a 7ec04a|Acht Stück. Man streitet um das achte.
m_alge|Algensalat|🌿|9|li|S salat 2f7a4e f2e0a0|Schmeckt wie Tauchen mit offenem Mund.
m_ring|Tintenringe|🦑|14|l|P kringel e2b05c f6e0a4|Zu klein für Hula, genau richtig für Zitrone.
m_backfisch|Backfisch mit Stäbchen|🐟|14|l|P filet dc9a42 b9742f f2d43a|Tropft genau auf den linken Schuh.
m_kaviar|Perlen vom Seetang|⚫|24|l|T haeppchen f3e6bc 2f3038 e2571c|Winzig, teuer und sehr von sich überzeugt.`,
'Käse und Ei|🧀':`
kaese|Lochkäse|🧀|8|l|H kaese f5c23c e0a424|Die Löcher werden nicht berechnet.
k_blau|Blauschimmelkeil|🧀|13|lw|H kaese f3eed8 7f95a8|Der Geruch wohnt ab jetzt hier.
k_weich|Weicher Rundling|🧀|12|m|H walzenkaese|Läuft davon, wenn man zu lange redet.
k_frisch|Frischkäse mit Kräutern|🧀|9|mi|T pudding fdfaf0 f3f0dc 5f9a3c|Weiß wie ein sehr sauberes Versprechen.
k_wuerfel|Käsewürfel|🧀|9|l|H wuerfel f5c23c f3e2a0 5f9a3c|Verschwinden, sobald jemand „nur einen“ sagt.
k_grill|Quietschkäse|🧀|13|l|F filet f0d28a b9742f 6fae3f|Quietscht beim Kauen. Das gehört so.
k_eier|Halbe Eier|🥚|8|m|T eier f5b52c 6fae3f|Mit Klecks, sonst zählt es nicht.
k_ruehr|Rührei|🍳|9|m|F haufen f7cf58 f9dc80 6fae3f|Es sollte ein Spiegelei werden.
k_bunt|Bemalte Eier|🥚|10|m|S bunteier|Zu schade zum Essen. Naja.
k_soleier|Eier im Glas|🥚|8|lu|N glas f3e2a0 7ab648 f7cf58|Stehen seit dem Sommer dort und gucken.`,
'Obst|🍎':`
apfel|Roter Apfel|🍎|5|si|T apfel cf2f2c d9553a|Knackt beim ersten Biss wie ein Zweig.
zitrone|Saure Zitrone|🍋|4|u|T zitrus f5d63a f7e88c|Zieht das Gesicht nach innen.
melone|Melone|🍉|10|si|T melone e2434a 3f8a3c|Kerne weitspucken ist im Preis drin.
avocado|Avocado|🥑|11|m|T avocado|Genau einen halben Tag lang perfekt.
o_gruen|Grüner Apfel|🍏|5|ui|T apfel 8cc43f a8d25a|Sauer, aber nicht nachtragend.
o_birne|Birne|🍐|6|s|T birne c9c24a d8b04a|Sitzt am besten auf dem Bauch.
o_banane|Krumme Banane|🍌|6|sm|T banane f7d43c 6b4a24|Hat eine eingebaute Verpackung. Sehr vernünftig.
o_erdbeer|Erdbeeren|🍓|9|s|S erdbeeren e0283a 5a9a45|Die größte liegt immer oben. Als Köder.
o_blau|Blaubeeren|🫐|9|si|S beeren 4a57a0 6f7fc4|Färben Zungen zuverlässig um.
o_himbeer|Himbeeren|🍇|10|su|S beeren e0386a f06a90|Passen auf Finger. Alle zehn.
o_brombeer|Brombeeren|🫐|9|su|S beeren 3a2440 5f3a68|Mit Kratzern bezahlt.
o_kirsch|Kirschpaare|🍒|8|s|T kirschen b01228 5a8a3c|Auch als Ohrring tragbar.
o_traube|Weintrauben|🍇|9|s|T traube 6b3a86 5a9a45|Man isst eine. Und dann alle.
o_orange|Orange|🍊|6|su|T zitrus f2912a f7b85a|Spritzt immer der falschen Person ins Auge.
o_mandarine|Mandarine|🍊|6|s|T zitrus ee7f24 f6a34a|Schält sich fast von selbst.
o_grape|Rosa Pampelmuse|🍊|8|bu|T zitrus f3a86a ec6a6a|Bitter, aber mit Stil.
o_limette|Limette|🍋|5|u|T zitrus 7cb83a cfe08a|Die kleine wütende Schwester der Zitrone.
o_ananas|Ananas|🍍|13|su|T ananas e0a434 4f8f45|Trägt zu jeder Uhrzeit Frisur.
o_pfirsich|Pfirsich|🍑|7|s|T birne f5a05a ef7a5a|Außen Samt, innen Saftunfall.
o_pflaume|Pflaumen|🟣|7|su|T kirschen 57306a 5a8a3c|Machen dem Bauch Beine.
o_kiwi|Pelzfrucht|🥝|7|ui|T scheibenobst 8cc43f 8a6238|Haarig, aber herzlich.
o_drachen|Tupfenfrucht|🍈|15|mi|T scheibenobst fbf6f2 e0387a 2d1f1c|Sieht aus wie ein Kostüm und schmeckt leise.
o_mango|Mango|🥭|10|s|T birne f2a03a e2572c|Man isst sie am besten über der Spüle.
o_kokos|Kokosnuss|🥥|11|m|T kokosnuss|Klopfen. Niemand macht auf. Trotzdem lecker.
o_feige|Feigen|🟤|9|s|T zwiebel 5b3a6a 7a4a80|Innen glitzern sie heimlich.
o_granat|Kernapfel|🍎|12|su|T scheibenobst c8203c e04a5a 7a0f24|Sechshundert Kerne, einzeln serviert.
o_trocken|Trockenobst|🍇|8|s|S nuesse a8562c 6b2f3a|Obst nach einem sehr langen Mittagsschlaf.
o_salat|Obstsalat|🍓|12|si|S wuerfel f2912a e2434a 8cc43f|Demokratie in der Schüssel.`,
'Gemüse|🥕':`
pilz|Waldpilz|🍄|10|w|T pilz a8703f f3e6cc|Hat unter einem Farn gewohnt.
chili|Drachenschote|🌶️|9|f|T schote d2201c e2571c|Drei Bissen bis zum Dampf aus den Ohren.
knoblauch|Knoblauchknolle|🧄|4|fw|T zwiebel f4eee2 e9dcd6|Roh ist sie eine Charakterfrage.
kohl|Lauwarmer Kohl|🥬|3|b|T kohl 7fae52 c4d88a|Niemand hat ihn bestellt.
g_karotte|Bund Karotten|🥕|6|si|T wurzel f0852a 5a9a45|Mit Frisur ab Werk.
g_brokkoli|Brokkoliwald|🥦|7|b|T roeschen 4f8f3c 9cc06a|Für Riesen ein Wald, für dich Beilage.
g_blumen|Blumenkohl|🥦|8|m|T roeschen f6efd8 a8c870|Kein Strauß, trotz des Namens.
g_mais|Butterkolben|🌽|8|s|T mais f6c832 6fae3f|Man isst ihn wie eine Schreibmaschine.
g_tomate|Tomaten|🍅|6|iu|T tomate dc2f22 5a9a45|Offiziell Obst. Sie reden nicht gern darüber.
g_gurke|Gurke in Scheiben|🥒|5|i|H gurke 4f8f3c d8e8a8|Zwei Scheiben gehen immer für die Augen drauf.
g_paprika|Paprika-Ampel|🫑|8|si|T paprika d2321e f2b82c|Rot, Gelb, und Grün hatte frei.
g_kuerbis|Kürbis|🎃|11|m|T kuerbis ee8424 5a7a34|Schwerer als dein Schulranzen früher.
g_zwiebel|Zwiebeln|🧅|5|f|T zwiebel c98a4a a8456a|Bringen alle zum Weinen und sagen nichts dazu.
g_radies|Radieschen|🔴|5|fi|T tomate d2306a 6fae5a|Klein, rund und leicht reizbar.
g_kartoffel|Pellkartoffeln|🥔|6|m|S knollen d8b46a c89a50 5f9a3c|Tragen noch ihren Mantel.
g_rueben|Rote Rüben|🟣|7|mb|T zwiebel 8a1f48 a83060|Färben alles, auch Meinungen.
g_spinat|Spinatberg|🥬|7|b|T haufen 3f7a3c 5f9a4a fbf6ea|Schrumpft beim Kochen und beim Zuschauen.
g_spargel|Spargelbündel|🌱|13|b|T stangen dfe5b0 9fb85a|Steht zusammen, fällt zusammen.
g_bohnen|Grüne Bohnen|🫛|7|i|S stangen 5f9a3c 7fb84a|Quietschen leise beim Kauen.
g_erbsen|Erbsen|🫛|5|s|S beeren 6fae3f 8cc75a 4f8f45|Rollen grundsätzlich unter den Schrank.
g_olive|Oliven|🫒|8|lb|S beeren 6b7a34 3a3a2c|Man mag sie. Oder man wird sie noch mögen.
g_sauer|Gewürzgurken|🥒|6|u|N glas 7f9a3c 3f7a3c a8c05a|Knacken lauter als erlaubt.
g_kraut|Sauerkraut|🥬|6|u|S nudeln e6dca4 d8cc8a|Saure Fäden mit guter Haltung.
g_auberg|Aubergine|🍆|9|wb|T birne 4a2a5a 5f3a70|Glänzt wie frisch poliert.
g_ofen|Ofengemüse|🥕|12|ws|D knollen e8853a 8a3a50 6fae3f|Einmal alles, bitte leicht verkohlt.
g_mus|Süßkartoffel|🍠|9|s|T knollen d8703a c05a2c|Eine Kartoffel im Urlaub.`,
'Salate|🥗':`
salat|Wiesensalat|🥗|9|i|S salat 7ec04a e2434a f2d43a|Frisch gemäht. Nur Spaß.
sa_bauer|Bauernsalat|🥗|11|il|S salat 6fae3f fbf8f0 2f3038|Mit großen Stücken, weil niemand Zeit hatte.
sa_kartoffel|Kartoffelsalat|🥔|10|um|S wuerfel f3dc96 e8c870 6fae3f|Jede Familie hat das einzig richtige Rezept.
sa_karotte|Raspelsalat|🥕|8|si|S nudeln f0852a f6a34a|Von Hand geraspelt. Der Daumen lebt.
sa_kraut|Krautsalat|🥬|8|ui|S nudeln dfe8bc b8cf80 f0852a|Schmeckt nach Gartenfest und Pappteller.
sa_bohne|Bohnensalat|🫘|9|u|S nuesse 8a2f24 e8d8a0|Drei Sorten, die sich gerade kennenlernen.
sa_blume|Blütensalat|🌸|14|ib|S salat 8cc75a f08ab0 f7c948|Man isst quasi den Strauß.
sa_ruck|Raukeberg|🥗|10|bf|T salat 4f8f3c f6eccb e2434a|Bitter, aber gut angezogen.
sa_wurzel|Winterwurzelsalat|🥕|10|ws|S wuerfel e8853a 8a1f48 f3dc96|Alles, was unter der Erde Spaß hat.
sa_ei|Eiersalat|🥚|9|m|S haufen f7e6a0 f5b52c 6fae3f|Kein Salat, wird aber eingeladen.
sa_nuss|Nusssalat|🥗|12|wi|S salat 8cc75a a8703f d8455a|Eichhörnchen haben ihn getestet.`,
'Zum Knabbern|🍿':`
popcorn|Popcorn|🍿|7|l|P popcorn fdf3d2 f5d87a|Macht jede Unterhaltung zum Film.
x_pommes|Pommes|🍟|8|l|P pommes f0bf4e|Die kurzen sind die ehrlichsten.
x_pommesrot|Pommes mit Rot|🍟|9|ls|P pommes f0bf4e d2321e|Der Klecks ist nie dort, wo man ihn braucht.
x_chips|Krachblätter|🥔|7|l|S chips f0c65a e2a83c|Leise essen ist unmöglich.
x_chipsscharf|Krachblätter mit Glut|🌶️|8|fl|S chips e58a3a cf4a20|Man hört erst das Krachen, dann das Hecheln.
x_nuss|Nussmischung|🥜|8|lb|S nuesse c98a4a 8a5a34|Am Ende bleiben nur die Rosinen.
x_mandel|Gebrannte Mandeln|🌰|9|s|P nuesse 8a3f20 a8562c|Riechen nach Jahrmarkt in kleiner Tüte.
x_marone|Heiße Maronen|🌰|9|ms|P knollen 6b3a22 8a4a2a|Handwärmer mit Nachtisch.
x_salzstange|Salzstangen|🥨|6|l|G stangen a8622c 8a4a20|Auch als sehr dünne Trommelstöcke geeignet.
x_reis|Puffreis|🍚|6|m|S popcorn fbf8ee f0e2c0|Reis, der sich erschrocken hat.
x_kaese|Käsebällchen|🧀|9|l|P kugeln f2ab3c f7d774 f2c04a|Alle Finger leuchten danach orange.
x_oliv|Partyspießchen|🍢|10|l|H spiess f5c23c 6b7a34 dc2f22|Verschwinden vom Tablett, bevor es steht.
x_trockenfleisch|Trockenstreifen|🥓|11|lw|H filet 7a2f20 4a1c14 a8432c|Kauen ersetzt heute das Gespräch.
x_seetang|Tangblätter|🌿|7|l|H scheiben 2f5a3c 3f7a4e|Schmeckt nach Meer zum Falten.
x_saat|Sonnenkerne|🌻|5|m|S nuesse 4a4038 d8cdb4|Beschäftigung für einen ganzen Nachmittag.`,
'Kuchen und Torten|🍰':`
torte|Festtorte|🍰|18|sm|E torte f3cf94 fdf3ea d2243f|Wartet nur auf einen Grund.
donut|Kringel|🍩|9|s|T kringel d99a4e f08ab0|Das Loch ist kalorienfrei.
t_schoko|Schokotorte|🎂|19|sb|E torte 5a3020 6b3a26 f3e6cc|Dunkel, schwer und sehr verständnisvoll.
t_beeren|Beerentorte|🎂|19|su|E torte f3cf94 f3b0c8 4a3a8a|Die Beeren halten sich gegenseitig fest.
t_zitrone|Zitronentorte|🍋|17|su|E torte f7e2a0 fbf3b8 f5d63a|Zwinkert beim Essen automatisch.
t_nuss|Nusstorte|🎂|18|sb|E torte c08a50 e9d0a4 8a5a34|Kaut sich wie ein Herbstspaziergang.
t_stueck|Ein Stück Sahnetorte|🍰|10|sm|T stueck f3cf94 fdf6ee d2243f|Nur ein kleines. Nummer drei.
t_stueckb|Ein Stück Blautorte|🍰|11|su|T stueck e9d8f0 8f7fd0 4a57a0|Niemand weiß, warum sie blau ist.
t_karotte|Karottenkuchen|🥕|13|s|H kuchen c07a3a fbf3e2 f0852a|Zählt als Gemüse. Sagt der Bäcker.
t_mohn|Mohnkuchen|🍰|12|s|H kuchen e8c98a 4a4650 fbf3e2|Bitte danach in den Spiegel lächeln.
t_marmor|Marmorkuchen|🍰|12|s|H kuchen d8a860 5a3020|Kein Stück gleicht dem anderen.
t_apfel|Apfelkuchen|🥧|13|su|T stuecke d99a4e f0c86a c8703a|Riecht so gut, dass Leute klingeln.
t_pflaume|Pflaumenkuchen|🥧|13|su|T stuecke d99a4e 8a3a6a 5b2a50|Wespen haben ihn gern geprüft.
t_kaese|Käsekuchen|🍰|14|m|T stueck f7e6a8 fbf0c8 d2243f|Streng genommen ein Käsebrot zum Kuscheln.
t_rolle|Biskuitrolle|🍥|13|s|T rolle f0cf8a e0386a|Rollt nur weg, wenn man wegsieht.
t_schnecke|Zimtschnecken|🍥|10|s|T rolle d99a4e 8a4a20|Langsam gegangen, schnell gegessen.
t_muffin|Beerenmuffins|🧁|10|s|T muffin e2b06a 4a57a0 7fb3bd|Drei Stück, alle mit Hut.
t_muffins|Schokomuffins|🧁|10|sb|T muffin 5a3020 f3e6cc d9a052|Innen ein Kern, der noch nachdenkt.
t_waffel|Waffeln mit Sahne|🧇|11|sm|T waffel dda04e fdf6ee d2243f|Jedes Kästchen ist eine kleine Badewanne.
t_pfann|Pfannkuchenturm|🥞|11|s|T pfannkuchen dda04e b06a24|Der oberste ist Chef.
t_pfannb|Beerenpfannkuchen|🥞|12|su|T pfannkuchen dda04e a02a5a 4a57a0|Statisch bedenklich, geschmacklich nicht.
t_strudel|Apfelstrudel|🥧|13|s|T zopf e2b468 f3d594 z:ffffff|So dünn gezogen, dass man Post darunter lesen kann.
t_wind|Windbeutel|🧁|11|m|T kugeln e2ae5c fdf6ee e8bc70|Neunzig Prozent Luft, zehn Prozent Glück.`,
'Kekse und Süßes|🍪':`
keks|Tröstekeks|🍪|6|s|T keks c98a4a 4a2a1c|Hört zu, bevor er gegessen wird.
honig|Honigtopf|🍯|12|s|N glas eaa62a f3dc96 f6cf64|Hunderte Bienen haben unterschrieben.
z_hafer|Haferkekse|🍪|6|s|T keks b98450 7a4a24|Machen satt und leicht krümelig.
z_marm|Marmeladenaugen|🍪|8|s|T keks e8c480 e8c480 c8243f|Gucken zurück, wenn man zu lange wartet.
z_stern|Zimtsterne|⭐|9|s|T stern a8643a fdf6ee|Fallen einmal im Jahr vom Himmel.
z_herz|Lebkuchenherzen|💝|9|sw|T herz 8a4a24 f08ab0|Beschriftung gibt es nur gegen Aufpreis.
z_butter|Butterkekse|🍪|5|sm|T scheiben e2b46a f0cf8a|Die Zacken werden zuerst abgeknabbert.
z_schoko|Tafel Schokolade|🍫|9|sb|H tafel 5a2f1e 7a4228|Bricht nie dort, wo die Linie ist.
z_weiss|Weiße Schokolade|🍫|9|sm|H tafel f6e9c8 f0dca8|Nennt sich Schokolade und bleibt dabei.
z_praline|Pralinen|🍫|14|sb|T pralinen 5a2f1e f3e6cc a8643a|Jede ist die letzte. Bis zur nächsten.
z_bonbon|Bunte Bonbons|🍬|6|s|S bonbons e2434a 6fae5a|Rascheln genau in der leisen Stelle.
z_sauer|Saure Drops|🍬|6|u|S bonbons d8e23c 8cc43f f2912a|Gesichtsgymnastik zum Lutschen.
z_lutsch|Riesenlutscher|🍭|8|s|N lutscher f06a90 fdf6ee|Reicht von Montag bis Mittwoch.
z_watte|Zuckerwolke|🍡|8|s|N wolke f7b8d4 fbfbf6|Verschwindet im Mund wie ein gutes Vorhaben.
z_wattb|Blaue Zuckerwolke|🍡|8|s|N wolke a8d4f2 fbfbf6|Schmeckt nach Himmel, klebt wie Erde.
z_gelee|Zitterwürfel|🍮|7|s|T wuerfel d2243f f2912a|Wackeln vor Vorfreude.
z_wurm|Fruchtwürmer|🐛|7|su|S wurm e2434a 8cc43f|Zum Glück nur Verwandte.
z_lakritz|Lakritzschlangen|🖤|7|bl|S wurm 2a2228 4a3a48|Spaltet Familien seit Generationen.
z_karamell|Karamellwürfel|🍮|8|s|S wuerfel c9782c e2a04a|Halten Zähne und Gespräche zusammen.
z_krokant|Krokant|🌰|9|sb|H kristall d9902c e8b04a|Splittert wie dünnes Eis, nur netter.
z_marzipan|Marzipankartoffeln|🥔|10|s|S kugeln c9a274 8a5a34 b98a5c|Täuschend echt. Bitte nicht kochen.`,
'Eis und Pudding|🍨':`
eis|Eisberg-Eis|🍨|11|si|G eis bfe6f2 fdfdfa 8fd0e6|Neun Zehntel liegen unter der Sahne.
e_vanille|Vanilleeis|🍦|8|sm|W eis f7e6b0 fbf0cc|Der Klassiker, der nie drängelt.
e_schoko|Schokoeis|🍦|8|sb|W eis 6b3a26 8a5034|Tropft gezielt auf helle Kleidung.
e_erdbeer|Erdbeereis|🍦|8|s|W eis f28aa4 f7b0c0|Rosa, rund und richtig.
e_drei|Dreierturm|🍦|11|s|W eis 8a5034 f28aa4 f7e6b0|Man isst gegen die Zeit und gewinnt knapp.
e_minz|Minzeis|🍨|9|i|W eis a8dcc0 7cc4a4|Zähneputzen für Fortgeschrittene.
e_zitrone|Zitronensorbet|🍧|9|ui|G eis f7f0a0 fbf8cc|Kalt und sauer, wie ein Montag mit Humor.
e_gurke|Gurkeneis|🥒|9|i|S eis cfe3a0 a8cf80|Eine Idee, die niemand aufgehalten hat.
e_kaese|Käseeis|🧀|10|l|S eis f5c84a fbe28c|Mutige nehmen zwei Kugeln.
e_stiel|Regenbogen am Stiel|🍡|7|s|N stieleis f28a3c f06a90|Läuft schneller, als man schlecken kann.
e_stielb|Blaues vom Himmel|🍡|7|si|N stieleis 6fb8e8 fdfdfa|Macht die Zunge zum Beweismittel.
e_becher|Großer Eisbecher|🍨|15|sm|G eis f7e6b0 8a5034 f28aa4 b:d2243f|Kommt mit Fähnchen und Verantwortung. 
e_pudding|Vanillepudding|🍮|7|sm|T pudding f7dc86 8a4a20|Die Haut oben ist Geschmackssache.
e_schokopud|Schokopudding|🍮|7|sb|T pudding 5a3020 fdf3ea d2243f|Wackelt zustimmend.
e_goetter|Wackelpudding|🍮|6|s|T pudding 5fc04a a8e08a|Ein Nachtisch, der tanzen kann.
e_wackelrot|Roter Wackelturm|🍮|7|su|T pudding e2243a f7808a|Umfallen dauert bei ihm sehr lange.
e_griess|Grießflammeri|🍮|8|m|T pudding fbf3da c8243f|Klingt wie ein Zauberspruch, ist aber Grieß.
e_quark|Kräuterquark|🥣|8|mi|S haufen fbfaf0 f3f3e2 5f9a3c|Zieht jede Kartoffel an.
e_joghurt|Joghurt mit Früchten|🥣|8|ui|S suppe fdfaf4 c8243f 4a57a0|Hat Kulturen. Mehrere sogar.`,
'Heiße Getränke|☕':`
kakao|Heißer Kakao|☕|8|sm|B heiss 6b3a26 fdf6ee|Eine Umarmung mit Henkel.
d_tee|Kräutertee|🍵|5|b|B.5f9a6a heiss a8a03c|Hilft gegen alles, was von allein weggeht.
d_minz|Minztee|🍵|6|i|B.dfe8e0 heiss b8c85a 0 4f8f45|Die Nase wird sofort zweimal so groß.
d_frucht|Früchtetee|🍵|6|su|B.e2705a heiss b8203c|Rot, heiß und sehr optimistisch.
d_schwarz|Schwarzer Tee|🫖|6|b|B.f3e6cc heiss 8a3f1c|Wird mit abgespreiztem Finger besser.
d_kaffee|Starker Kaffee|☕|7|b|B.3a3a44 heiss 2e1a12|Danach sind sogar die Möbel wach.
d_milchk|Milchkaffee|☕|8|bm|B heiss b98458 fbf3e6|Kaffee für Leute mit Decke.
d_honigmilch|Honigmilch|🥛|7|sm|B.f2b82c heiss fbf6e6 0 f6cf64|Macht Augen in vier Minuten klein.
d_apfelheiss|Heißer Apfelsaft|🍎|7|su|B.a83a2c heiss d9902c 0 a8643a|Winter zum Trinken.
d_ingwer|Ingwertee|🫚|7|f|B.e8b04a heiss e2c04a 0 f7e88c|Brennt freundlich, aber bestimmt.
d_bruehe|Klare Brühe|🍵|6|l|B.7fb3bd heiss d9a83c 0 6fae3f|Ein Getränk, das Suppe werden wollte.
d_marsh|Kakao mit Wölkchen|☕|9|s|B.8059b8 heiss 6b3a26 fdf6fb f28aa4|Die Wölkchen schmelzen nur unter Beobachtung.`,
'Kalte Getränke|🥤':`
d_limo|Zitronenlimonade|🍋|7|su|G trank f5e87a e2434a f5d63a|Prickelt bis in die Ohren.
d_orange|Orangensaft|🧃|7|si|G trank f2a03a 3f8fe0 f2912a|Frisch gepresst von sehr starken Händen.
d_apfel|Apfelschorle|🧃|6|i|G trank e8c45a 6fae3f|Das Nationalgetränk aller Wandertage.
d_beere|Beerenbrause|🥤|7|s|G trank c8285a fdf6ee 6b3a86|Färbt Strohhalm, Lippe, Hemd.
d_milch|Glas Milch|🥛|5|m|G trank fdfcf6 7cc4e8|Der Schnurrbart ist gratis dabei.
d_shake|Erdbeershake|🥤|9|sm|G trank f59ab4 fdf6ee d2243f|Braucht einen Strohhalm mit Ehrgeiz.
d_schokoshake|Schokoshake|🥤|9|sb|G trank 8a5034 f7e6b0|Dick genug, um einen Löffel zu parken.
d_banane|Bananenmilch|🍌|8|sm|G trank f9e79a 8a5034|Schmeckt nach Nachmittag um drei.
d_gurke|Gurkenwasser|🥒|5|iu|G trank d8ecc0 4f8f45 8cc43f|Erfrischt und wundert zugleich.
d_wasser|Quellwasser|💧|3|i|G trank d8f0fa 3f8fe0|Schmeckt nach nichts, und davon viel.
d_eistee|Eistee|🧋|7|si|G trank c98a3c f5d63a f5d63a|Tee, der die Beine ins Wasser hält.
d_tomate|Tomatensaft|🍅|7|lw|G trank cf3a22 6fae3f|Wird nur im Sitzen über Wolken verstanden.
d_blubb|Blubberwasser|🫧|5|i|G trank c8eef6 f06a90|Danach redet man ein bisschen in Hicksern.
d_kokos|Kokosmilch|🥥|10|sm|G trank fbf8f0 f2912a 6fae3f|Mit Schirmchen im Herzen.
d_bunt|Schichtsaft|🌈|11|s|G trank f28a3c 5fc04a f06a90|Umrühren ist ein Verbrechen.
d_tiefsee|Tiefseesprudel|🌊|10|li|G trank 2f7fc0 bfe6f2 f5d63a|So blau, dass Fische neidisch gucken.`,
'Scharfe Sachen|🔥':`
f_pfeffer|Pfefferbeißer|🌶️|9|fl|H wurst 7a2418 cf4a20|Beißt zurück. Fair bleibt fair.
f_senf|Mostrichtopf|🟡|6|f|N glas d8a82c 8a5a20 e2b02c|Steigt in die Nase und richtet sich dort ein.
f_meer|Meerrettichstulle|🍞|8|f|H belegtbrot b07c46 fbf8f0 d2306a|Macht die Nase frei und den Kopf auch.
f_curry|Gelber Schmortopf|🍛|14|fw|S suppe e2a82c c8702c 4f8f45|Riecht nach Reise ohne Koffer.
f_currywurst|Wurst in Scharf|🌭|12|fw|P wurst b0502c c8321c e8a83c|Mit Pikser, nicht mit Gabel. Bitte.
f_bohne|Feuerbohnen|🫘|12|f|S nuesse a8281c 6b1c14 k:6fae3f|Klein, rot, nachtragend.
f_wasabi|Grüner Nasenputzer|🟢|10|f|T kugeln 9cc05a 7aa03c b8d47a|Eine Erbsengröße genügt. Er nahm zwei.
f_taschen|Glut-Taschen|🥟|13|fw|T tasche e2a05a c8502c|Warnung steht innen.
f_schoko|Schokolade mit Funken|🍫|11|fs|H tafel 4a1f1a c8321c|Erst Kuss, dann Feuerwehr.
f_nudelsuppe|Schwitzsuppe|🍜|13|fl|S suppe d2401c f0c84a 6fae3f|Handtuch wird mitgeliefert.
f_eis|Heißes Eis|🍨|12|fs|S eis e2401c f28a3c f7c948|Das Wetter im Mund wechselt minütlich.
f_ingwer|Kandierter Ingwer|🫚|9|fs|H wuerfel e8c45a f7e6a0|Süß angezogen, scharf erzogen.`,
'Inselküche|🏝️':`
i_strandgut|Strandgutpfanne|🏝️|15|lw|F haufen e2b86a ef7a5a 4f8f45|Alles angespült, alles gewaschen.
i_steg|Stegkuchen|🏝️|13|s|H kuchen b98450 f3e2b8 7fb3bd|Rechteckig und leicht nach Abenteuer.
i_moewe|Möwenschreck|🏝️|12|lf|L spiess b0552c 6b7a34 f2b82c|Die Möwen klauen ihn trotzdem.
i_welle|Wellensülze|🌊|11|l|T pudding 9ccfd8 d8eef0 ef7a5a|Bewegt sich bei Seegang mit.
i_palme|Palmblattpäckchen|🌴|14|wm|L wickel 6fae3f f0c84a fbf8ee|Auspacken ist die halbe Mahlzeit.
i_sand|Sandkuchen zum Essen|🏖️|12|s|H kuchen ecd29a f7e6bc|Endlich einer, der nicht knirscht.
i_leucht|Leuchtturmtorte|🗼|21|s|E turm e2574c fdf6ee e2574c|Oben brennt eine Kerze für die Schiffe.
i_boot|Gefülltes Bootsbrot|⛵|13|lw|L laib c98a4a e2b46a f:d9502f|Sinkt nur bei Suppe.
i_nebel|Nebelsuppe|🌫️|11|m|S suppe eef0ec d8dcd8 b8c0b8|Man sieht den Boden nicht. Mut!
i_kiesel|Kieselkartoffeln|🪨|9|l|P knollen a8a094 8a8478 6fae3f|Bitte nicht mit den echten verwechseln.
i_muschelkeks|Muschelkekse|🐚|9|s|T muscheln e8c48c f28aa4|Ans Ohr halten, dann abbeißen.
i_anker|Ankerbrezel|⚓|9|l|H brezel 7a4a2a fbf8f0|Hält hungrige Seeleute an Ort und Stelle.
i_quelle|Kleeblattsaft|🍀|9|bi|G trank 6fae3f fdf6ee|Schmeckt nach Glück und etwas Rasen.
i_sonne|Sonnenaufgangsfladen|🌅|16|sm|T fladen f0bf5a f7a03a f28aa4|Muss vor acht Uhr bestaunt werden.
i_pirat|Matrosentopf|🏴|14|wf|S suppe 7a3418 e2b46a 4f8f45|Dreimal umrühren, einmal singen.
i_dorf|Dorfplatzteller|🍽️|17|w|T filet c98a48 8a5a30 6fae3f|Jeder hat etwas beigesteuert. Auch den Löffel.`,
'Verrücktes|🤪':`
v_stein|Steinsuppe|🪨|6|b|S stein 9a948a 7a746a|Die Steine sind für den Charakter.
v_wolke|Gebratene Wolke|☁️|16|m|F popcorn fbfbfb e8eef4|Muss festgehalten werden, sonst regnet es.
v_socke|Sockeneintopf|🧦|5|bu|S suppe 8a8a5a e2574c f4f1ea|Nur eine passt zur anderen.
v_kaktus|Kaktusküchlein|🌵|11|bi|T muffin 5f9a4a f7f3e2 c9804a|Bitte vor dem Kuscheln entstacheln.
v_kristall|Knisterkristalle|💎|18|su|T kristall 8f7fe0 7cc4e8|Erzählen im Mund Geschichten.
v_schwarz|Verkohltes Irgendwas|⚫|2|b|F knollen 2a2624 3a3430|War mal ein Rezept.
v_schleim|Freundlicher Schleim|🟢|9|su|S haufen 8fd84a b8f07a|Er winkt. Das ist normal.
v_teig|Rohe Teigkugel|🟡|6|s|S kugeln f0dca8 f7ecc8 ecd090|Alle wissen, dass man nicht soll.
v_radio|Knackfrösche|🐸|8|s|T kugeln 7cc04a 5a9a34 a8e07a|Sagen beim Beißen ganz leise quak.
v_papier|Essbare Post|✉️|7|m|H scheiben f7efd8 fbf6e8|Rechnungen schmecken nach nichts.
v_mond|Mondstaubklöße|🌕|15|m|T kugeln e6e4ea b8b4c8 f6f4fa|Machen beim Kauen leicht. Fast schwebend.
v_doppel|Käse-Schoko-Fisch|🐟|13|ls|T fisch 6b3a26 f5c23c f28aa4|Drei gute Ideen, eine schlechte Reihenfolge.
v_leer|Unsichtbare Suppe|👻|10|i|S leer|Der Koch schwört, sie sei hervorragend.
v_eisen|Schraubensalat|🔩|8|bl|S salat a8b0b8 8a929c 6b737c|Nur für Leute mit sehr guten Zähnen.
v_gestern|Eintopf von gestern|🍲|4|w|S suppe 8a6a3c 6b5a30 7a8a4a|Schmeckt heute schon nach morgen.
v_regen|Regenbogennudeln|🌈|15|s|S kurznudeln f06a90 5fc0e8 f7d43c|Jede Farbe schmeckt gleich. Pst.
v_wackel|Wackelauflauf|🍮|12|su|D auflauf 5fc04a a8e08a f06a90|Erst tanzt er, dann du.
v_ohr|Teigohren|👂|8|s|T herz e2b468 fdf6ee|Hören jedem Tischgespräch zu.`,
};
{ // Baukasten um seltene Einzelstücke ergänzen
  const { matt, saft, krume, kugel, walze, gruppe, viele, reif, rohr, kiste, rausch, T, netz } = Inhalte, I = Essbau.INH;
  I.walzenkaese = (g, a, b, z) => { g.add(walze(.62, .62, .36, matt('f6f0e0'), 0, z.y + .18, 0, 40), walze(.63, .6, .05, matt('fbf8ee'), 0, z.y + .38, 0, 40)); const s = netz(new T.CylinderGeometry(.62, .62, .32, 10, 1, false, 0, .6), saft('f7e09a'), .34, z.y + .18, .4); g.add(s); };
  I.bunteier = (g, a, b, z) => [[-.36,.1,'e2574c','fff'],[.34,.16,'5fa8d8','f7d43c'],[0,-.34,'f2c53d','8059b8'],[.02,.3,'7dbb4c','fff']].forEach(([x, q, f, h], i) => { const o = gruppe(kugel(.27, matt(f), 0, 0, 0, 1, 1.28, 1)); for (const y of [-.1, .08]) o.add(reif(.255, .022, matt(h), 0, y, 0)); o.position.set(x, z.y + .2 + (i > 2 ? .28 : 0), q); o.rotation.set(.5, i, .7); g.add(o); });
  I.avocado = (g, a, b, z) => [[-.36,.1,1],[.38,.05,0]].forEach(([x, q, k]) => { const o = gruppe((q => { q.scale.set(1, .8, 1.3); return q; })(netz(new T.SphereGeometry(.42, 24, 12, 0, 7, Math.PI / 2, Math.PI / 2), matt('3f5a2c'))), walze(.39, .39, .03, saft('d8e08a'), 0, .02, 0, 30), walze(.3, .3, .034, saft('f3efb0'), 0, .024, .04, 30)); o.children[1].scale.z = o.children[2].scale.z = 1.3; o.add(k ? kugel(.18, matt('6b3f24'), 0, .08, .1) : kugel(.17, saft('c8cc78'), 0, .03, .1, 1, .2, 1)); o.position.set(x, z.y + .34, q); o.rotation.set(.3, x, 0); g.add(o); });
  I.kokosnuss = (g, a, b, z) => { g.add(kugel(.46, krume('6b4426'), -.32, z.y + .44, -.16)); for (const [x, y] of [[-.42,.62],[-.24,.66],[-.32,.5]]) g.add(kugel(.05, matt('2e1c10'), x, z.y + y, .26)); const h = gruppe(Inhalte.dreh([[0,-.44],[.3,-.33],[.45,0],[.38,0],[.26,-.26],[0,-.34]], krume('6b4426'), 30), Inhalte.dreh([[0,-.345],[.26,-.265],[.385,.004],[.33,.004],[.2,-.2],[0,-.26]], saft('fdfbf4'), 30)); h.position.set(.42, z.y + .34, .24); h.rotation.set(.7, 0, -.3); g.add(h); };
  I.stangen = (g, a, b, z) => { if (z.glas) { const l = []; for (let i = 0; i < 16; i++) l.push([Math.cos(i * 2.4) * .22, .85, Math.sin(i * 2.4) * .22, 1, Math.sin(i * 2.4) * .16, 0, -Math.cos(i * 2.4) * .16, i % 3 ? a : b]); return g.add(viele(new T.CylinderGeometry(.05, .05, 1.5, 8), matt('fff'), l)); } const l = []; for (let i = 0; i < 14; i++) l.push([(rausch(i) - .5) * .14, z.y + .1 + Math.floor(i / 6) * .14, -.42 + (i % 6) * .17 + Math.floor(i / 6) * .05, 1, 0, (rausch(i + 9) - .5) * .2, Math.PI / 2, i % 3 ? a : b]); g.add(viele(new T.CapsuleGeometry(.075, 1.1, 5, 10), matt('fff'), l)); };
  I.leer = (g, a, b, z) => { const s = gruppe(kugel(.15, M3.farbe('#c9ced3', .3, { metalness:.8 }), 0, 0, 0, 1.25, .35, 1), kiste(.95, .035, .06, M3.farbe('#c9ced3', .3, { metalness:.8 }), .58, .05, 0, .015)); s.position.set(.3, z.y - .2, .2); s.rotation.set(0, -.5, .55); g.add(s); for (let i = 0; i < 4; i++) { const w = i * 1.57 + .4; g.add(rohr([[Math.cos(w) * .5, z.y + .3, Math.sin(w) * .5], [Math.cos(w) * .62, z.y + .5, Math.sin(w) * .62]], .02, matt('b8c4c8'), 4)); } };
}
const Essen = window.Essen = (() => {
  const { T, V, TAU, klemm, misch, stufe, rausch, saft, matt, klar, holz, kugel, walze, reif, form, gruppe, viele, Bild, ohne } = Inhalte;
  const NAMEN = { s:['süß','🍯'], l:['salzig','🧂'], u:['sauer','🍋'], f:['scharf','🌶️'], b:['bitter','🌿'], w:['würzig','🧄'], m:['mild','🥛'], i:['frisch','💧'] }, RICHT = Object.keys(NAMEN);
  const GRUPPEN = [], AB = { 'Scharfe Sachen':3, Inselküche:4, Verrücktes:5 }, kennung = i => i.includes('_') ? 'es_' + i.replace('_', '') : i;
  for (const [kopf, text] of Object.entries(ESSTEXT)) { const [name, bild] = kopf.split('|'), l = []; for (const z of text.trim().split('\n')) { const [i, n, b, p, gs, plan, info] = z.split('|'), id = kennung(i), alt = ALLES[id], e = alt || { id, name:n, bild:b, preis:+p, art:'essen' }; Object.assign(e, { gruppe:name, gs, plan, info }); if (!alt) { ALLES[id] = e; ESSEN.push(e); } l.push(id); } GRUPPEN.push({ name, bild, l, ab:AB[name] || 0 }); }
  const NOTFALL = 'S haufen c98a4a e2a05a 6fae3f';
  function bau(id, breite = 2) { const e = ALLES[id] || {}, G = new T.Group(); let g; if (e.pixel && Werkstatt.modell) { g = Werkstatt.modell(e); g.userData.inhalt = g; } else g = Essbau.bau(e.plan || NOTFALL); g.scale.setScalar(breite / 2); G.add(g); G.userData.inhalt = g.userData.inhalt; G.userData.gefaess = g.userData.gefaess; return G; }
  Bild.maler.essen = id => { const g = gruppe(), m = bau(id); g.add(m); m.rotation.y = -.35; const b = new T.Box3().setFromObject(m), c = b.getCenter(new T.Vector3()), r = Math.max(b.max.y - b.min.y, (b.max.x - b.min.x) * .86, 1.35); return { gruppe:g, raum(ka, li) { ka.position.set(c.x, c.y + r * 1.75, c.z + r * 2.35); ka.lookAt(c.x, c.y - r * .02, c.z); li.position.set(-4, 9, 6); } }; };
  /* ---------- Vorlieben: jeder Mensch mag bestimmte Richtungen ---------- */
  const WERT = [-2, -1.3, -.8, 0, 0, .3, 1, 1.3, 2];
  function vorliebe(k) { const o = {}; for (const r of RICHT) o[r] = WERT[streu((k.id || '') + k.name + 'geschmack' + r) % 9]; if (k.wesen) { o.f += (k.wesen.mut - 2) * .3; o.u += (k.wesen.quatsch - 2) * .2; o.m += (2 - k.wesen.tempo) * .2; } return o; }
  const geschmackAlt = geschmack; geschmack = (k, i) => { // die alte Regel bleibt für alles ohne Geschmacksrichtung; Bekanntes ändert sich nie
    if (k.geschmack && Number.isInteger(k.geschmack[i.id])) return k.geschmack[i.id]; if (!i.gs) return geschmackAlt(k, i);
    const v = vorliebe(k), m = [...i.gs].reduce((s, r) => s + v[r], 0) / i.gs.length, w = m + ((streu(k.id + k.name + i.id) % 1000) / 1000 - .5) * 2.2; return w < -1.65 ? 0 : w < -.72 ? 1 : w < .52 ? 2 : w < 1.5 ? 3 : 4; };
  Modul.neu('essen', () => ({ je:{}, probiert:{} }), d => d.je && typeof d.je === 'object' && !Array.isArray(d.je) && Object.entries(d.je).every(([id, j]) => /^k\d+$/.test(id) && j && typeof j === 'object' && Object.entries(j).every(([r, n]) => NAMEN[r] && Number.isInteger(n) && n >= 0 && n < 1e6)) && d.probiert && typeof d.probiert === 'object' && Object.entries(d.probiert).every(([i, n]) => /^[\w]{1,24}$/.test(i) && Number.isInteger(n)));
  const bekannt = k => { const j = Modul.von('essen', k), v = vorliebe(k), o = {}; for (const r of RICHT) if ((j[r] || 0) >= 2) o[r] = v[r]; return o; };
  const wort = v => v <= -1.6 ? 'kann ich nicht ausstehen' : v < -.6 ? 'eher nicht' : v < .7 ? 'geht immer' : v < 1.6 ? 'sehr gern' : 'davon träume ich';
  Haken.auf('geschenk', (k, i, g) => { if (i.art !== 'essen') return; const j = Modul.von('essen', k), neu = []; for (const r of new Set(i.gs || '')) { j[r] = (j[r] || 0) + 1; if (j[r] === 2) neu.push(r); } const p = Modul.d('essen').probiert; p[i.id] = (p[i.id] || 0) + 1; for (const r of neu) UI.meldung(k.name + ' und ' + NAMEN[r][0] + ': ' + wort(vorliebe(k)[r]) + '.', NAMEN[r][1]); });
  Haken.auf('akte', k => { const b = bekannt(k); return `<h3>Geschmack</h3><div class="in_gesch">${RICHT.map(r => `<div><span>${NAMEN[r][1]} ${NAMEN[r][0]}</span>${b[r] === undefined ? '<small>noch nicht herausgefunden</small>' : `<div class="balken"><i style="width:${klemm((b[r] + 2.6) / 5.2) * 100}%"></i></div><small>${wort(b[r])}</small>`}</div>`).join('')}</div>`; });
  const HINWEIS = { s:['Etwas Klebriges wäre schön.','Heute hätte ich Lust auf Zucker.'], l:['Mir fehlt Salz im Leben.','Ich könnte einen Leckstein gebrauchen.'], u:['Ich will, dass sich mein Gesicht zusammenzieht.','Je saurer, desto lustiger.'], f:['Es darf ruhig ein bisschen brennen.','Ich will Dampf aus den Ohren!'], b:['Bitter ist auch ein Gefühl.','Ich mag Essen, das streng guckt.'], w:['Bitte mit viel Kräutern und Knoblauch.','Es soll nach etwas schmecken!'], m:['Heute bitte nichts Aufregendes.','Weich und sanft, das wäre es.'], i:['Etwas Knackiges, Frisches!','Ich brauche etwas, das zischt.'] };
  const hinweis = k => { const v = vorliebe(k), r = RICHT.reduce((a, b) => v[b] > v[a] ? b : a); return HINWEIS[r]; };
  /* ---------- Reaktionen beim Essen: [mag es], [mag es nicht] ---------- */
  const REDE = {
    s:[['Das klebt so schön an den Zähnen!','Mein Herz hat gerade Zuckerguss bekommen.','Süßer wird der Tag nicht mehr.','Ich höre kleine Glöckchen.','Noch einen Löffel, dann bin ich ein Bonbon.'],['Puh, da ist ja mehr Zucker als Essen.','Meine Zähne schreiben gerade eine Beschwerde.','Viel zu süß. Ich brauche eine Gurke.','Das schmeckt wie eine Umarmung von einem Fremden.']],
    l:[['Schmeckt nach Meer und Ferien!','Genau so viel Salz muss sein.','Jetzt habe ich Durst und gute Laune.','Meine Lippen feiern.','Knusprig, salzig, perfekt.'],['Da ist jemandem das Salzfass umgefallen.','Ich glaube, ich vertrockne.','Hat das jemand aus der Brandung geholt?','Wasser! Bitte! Einen Eimer!']],
    u:[['Huiii! Noch mal!','Mein Gesicht ist jetzt einmal umgedreht.','Sauer macht mich wach!','Das prickelt bis in die Kniekehlen.','Herrlich! Ich sehe Farben.'],['Mein Mund ist zugegangen und geht nicht mehr auf.','Uäh! Wer hat hier eine Zitrone geärgert?','Meine Ohren sind nach innen gerutscht.','Das war kein Essen, das war ein Angriff.']],
    f:[['Feuer! Herrliches Feuer!','Ich könnte jetzt eine Kerze anpusten. Also anzünden.','Es brennt und ich liebe es!','Meine Nase läuft, mein Herz tanzt.','Schärfer! Ich will die Zukunft sehen!'],['Heiß! Heiß! Heiß!','Ist da noch eine Zunge in meinem Mund?','Ruft jemand die Löschkette?','Ich sehe gerade meine Großtante winken.']],
    b:[['Streng, aber gerecht.','So schmeckt Erwachsensein.','Bitter und schön, wie ein Regentag.','Das hat Charakter!','Endlich etwas Ernsthaftes.'],['Schmeckt wie eine Mahnung.','Brrr! Hat das jemand vom Zaun gekratzt?','Meine Zunge möchte ausziehen.','Ich habe schon freundlichere Wände abgeleckt.']],
    w:[['Das schmeckt nach Sonntag!','Mein Bauch klatscht Beifall.','Da hat jemand mit Liebe gewürzt.','Ich möchte in dieser Soße wohnen.','Mmmh, da steckt eine ganze Geschichte drin.'],['Da ist aber viel los in diesem Bissen.','Ich schmecke alles und erkenne nichts.','Zu viele Kräuter. Ich bin doch keine Wiese.','Das riecht jetzt drei Tage nach mir.']],
    m:[['So sanft wie ein Kissen.','Ich werde ganz ruhig davon.','Das ist Essen mit Hausschuhen.','Weich, warm, wunderbar.','Ich glaube, ich schnurre.'],['Da fehlt irgendetwas. Zum Beispiel Geschmack.','Schmeckt wie ein leeres Blatt.','Hat das Essen schon angefangen?','Ich bin beim Kauen fast eingeschlafen.']],
    i:[['Knack! Das macht munter!','Wie ein Sprung ins kalte Wasser!','Ich spüre meine Zehen!','So frisch, dass es zischt.','Jetzt könnte ich einen Hügel hochrennen.'],['Zu viel Garten auf einmal.','Mir ist kalt an den Zähnen.','Das schmeckt nach nassem Rasen.','Ich bin doch kein Kaninchen.']],
  };
  const LAUNE = ['wut','traurig','','froh','verliebt'], herzform = f => { f.moveTo(0, -.9); f.bezierCurveTo(-1.6, .2, -.8, 1.3, 0, .5); f.bezierCurveTo(.8, 1.3, 1.6, .2, 0, -.9); }, sternform = f => { for (let i = 0; i < 10; i++) { const r = i % 2 ? .42 : 1, w = i * Math.PI / 5; i ? f.lineTo(Math.sin(w) * r, Math.cos(w) * r) : f.moveTo(0, r); } f.closePath(); };
  let sz = null;
  const lohnend = i => (i.gs || 'w').slice(0, 1);
  function szene(k, id, g, fertig, titel) { // Tisch, drei Bissen, Reaktion
    const i = ALLES[id], r0 = lohnend(i), mag = g >= 2, spruch = waehle(REDE[r0][mag ? 0 : 1]);
    UI.blatt(titel || k.name + ' probiert: ' + i.name, `<div class="zimmer in_szene"><canvas id="inEss"></canvas><div class="sagt" id="inSagt">${esc(waehle(['Oh, für mich?','Das riecht ja spannend!','Dann mal los!','Ich habe schon die Gabel poliert.','Mal sehen …']))}</div></div><p class="mitte"><span class="in_marke">${[...new Set(i.gs || '')].map(r => NAMEN[r][1] + ' ' + NAMEN[r][0]).join(' · ')}</span></p><p class="mitte"><button class="knopf wichtig" data-tu="inEssWeiter">Weiter</button></p>`, true); $('#blatt .karte').classList.add('hausblatt');
    const c = $('#inEss'), m = Math.min(2, devicePixelRatio || 1); c.width = Math.max(300, Math.round(c.clientWidth * m)); c.height = Math.max(200, Math.round(c.clientHeight * m));
    const G = gruppe(), wand = M3.netz(new T.PlaneGeometry(40, 22), M3.stoff('#f1dcb9'), 0, 8, -6), bod = M3.netz(new T.PlaneGeometry(40, 20).rotateX(-Math.PI / 2), holz('#c99a68'), 0, 0, 0); bod.material = bod.material.clone(); bod.material.map = bod.material.map.clone(); bod.material.map.repeat.set(7, 5);
    const tisch = gruppe(walze(2.5, 2.5, .16, holz('#a9713f'), 0, 2.02, 0, 48), walze(2.56, 2.75, .5, M3.stoff('#d9604c'), 0, 1.87, 0, 48), walze(2.54, 2.54, .03, M3.stoff('#d9604c'), 0, 2.12, 0, 48), walze(1.5, 1.5, .02, M3.stoff('#fbf3e2'), 0, 2.145, 0, 48), walze(.22, .32, 1.8, holz('#8a5a34'), 0, .9, 0)); tisch.position.set(0, 0, 2.15);
    const essen = bau(id, 2.15); essen.position.set(0, 2.155, 2.35); G.add(wand, bod, tisch, essen); for (const [x, h, f] of [[-5.4, 7.6, '#7fb3bd'], [5.4, 7.4, '#e8b04a']]) { const b = gruppe(Inhalte.kiste(2.6, 2, .16, holz('#8a5a34')), Inhalte.kiste(2.2, 1.6, .18, M3.stoff(f)), kugel(.45, M3.stoff('#fbf3e2'), 0, 0, .1, 1, 1, .15)); b.position.set(x, h, -5.8); G.add(b); }
    const lau = !mag && r0 === 'u' ? 'schlaf' : g === 4 ? 'verliebt' : LAUNE[g] || (mag ? 'froh' : 'traurig'), P = ['', lau].map(l => { const p = M3.mensch(k, l); p.position.set(0, .1, 0); p.phase = 1; G.add(p); return p; }), s = P[0].scale.y; P[1].visible = false; const klein = k.kind ? 1.25 : 0; for (const p of P) p.position.y += klein;
    if (klein) G.add(Inhalte.kiste(1.7, 1.25, 1.3, holz('#a9713f'), 0, .62, -.2)); const farbe1 = i.plan ? i.plan.split(' ')[2] : 'c98a4a', bissen = kugel(.13, saft(/^[0-9a-f]{3,6}$/.test(farbe1) ? farbe1 : 'c98a4a')); bissen.visible = false; G.add(bissen);
    const art = g === 4 ? 'herz' : r0 === 'f' ? 'dampf' : r0 === 'i' || r0 === 'u' ? 'tropf' : g >= 3 ? 'stern' : g === 0 ? 'tropf' : 'stern', geo = { herz:() => new T.ExtrudeGeometry((() => { const f = new T.Shape(); herzform(f); return f; })(), { depth:.3, bevelSize:.1, bevelThickness:.1, bevelSegments:2 }), stern:() => new T.ExtrudeGeometry((() => { const f = new T.Shape(); sternform(f); return f; })(), { depth:.25, bevelSize:.08, bevelThickness:.08, bevelSegments:1 }), dampf:() => new T.SphereGeometry(1, 12, 9), tropf:() => new T.SphereGeometry(.7, 10, 8) }[art](), mat = { herz:M3.farbe('#e0355f', .5), stern:M3.farbe('#f7c93e', .5), dampf:klar('#ffffff', .55), tropf:M3.farbe('#8fd0ea', .3) }[art];
    const teile = Array.from({ length:16 }, (_, n) => { const q = new T.Mesh(geo, mat); q.visible = false; q.userData.n = n; G.add(q); return q; }), kopfy = (P[0].kopfhoehe - .9) * s + .1 + klein, mund = V(0, kopfy - .15, .8 * s), hand = new T.Vector3(); let t0 = 0, text = 0;
    const arm = (p, n, x, u, z) => { const a = p.teile.arme[n]; a.rotation.x = x; a.unter.rotation.x = u; a.rotation.z = z; }, kau = z => Math.sin(z * 15) * .035;
    function vor(z) {
      t0 ||= z; const t = z - t0, p = P[t < 4 ? 0 : 1]; P[0].visible = t < 4; P[1].visible = t >= 4; for (const q of P) M3.bewege(q, z, ''); const ko = p.teile.kopf; p.rotation.z = 0; p.position.y = .1 + klein; ko.scale.y = 1;
      if (t < 4) { const n = Math.floor(t - .7), u = (t - .7) % 1; if (t > .7 && n < 3) { const h = u < .38 ? stufe(0, .38, u) : u < .7 ? 1 : 1 - stufe(.7, 1, u); arm(p, 1, misch(-.75, -1.42, h), misch(-.75, -1.95, h), misch(.12, -.32, h)); arm(p, 0, -.7, -.8, -.1); bissen.visible = u < .5 && u > .03; if (bissen.visible) { p.updateMatrixWorld(true); hand.set(0, -.98, .12); p.teile.arme[1].unter.localToWorld(hand); bissen.position.copy(hand).lerp(mund, stufe(.4, .5, u)); } else ko.scale.y = 1 + kau(z); const q = [1, .8, .52, .0][n + (u > .1 ? 1 : 0)] ?? 0; essen.userData.inhalt.scale.setScalar(Math.max(.001, misch(essen.userData.inhalt.scale.x, q, .25))); } else { arm(p, 0, -.7, -.8, -.1); arm(p, 1, -.7, -.8, .1); if (t > 3.7) { ko.scale.y = 1 + kau(z); essen.userData.inhalt.visible = false; } } return; }
      if (!text) { text = 1; bissen.visible = false; essen.userData.inhalt.visible = false; const e = $('#inSagt'); if (e) e.textContent = spruch; Ton.sprich(k, spruch); g > 1 ? Ton.gut() : Ton.schlecht(); }
      const w = t - 4; if (g === 4) { p.position.y += Math.min(1, w * .8) * (.7 + Math.sin(z * 2.4) * .18); arm(p, 0, -1.1, -1.9, -.5); arm(p, 1, -1.1, -1.9, .5); p.rotation.z = Math.sin(z * 2) * .05; }
      else if (r0 === 'f') { const h = mag ? 1 : 1.7; p.position.y += Math.abs(Math.sin(z * 8 * h)) * .28; arm(p, 0, -2.5 + Math.sin(z * 17) * .4, -.8, -.4); arm(p, 1, -2.5 - Math.sin(z * 17) * .4, -.8, .4); ko.rotation.z = Math.sin(z * 14) * .08; }
      else if (r0 === 'u') { ko.rotation.y = Math.sin(z * (mag ? 9 : 18)) * .3; ko.scale.y = 1 - Math.abs(Math.sin(w * 3)) * .08; arm(p, 0, -.5, -2, -.25); arm(p, 1, -.5, -2, .25); }
      else if (!mag) { p.rotation.z = Math.sin(z * 26) * .018 * Math.max(0, 1.6 - w); ko.rotation.y = Math.sin(z * 5) * .35; arm(p, 0, -1.2, -1.2, -.2); arm(p, 1, -1.2, -1.2, .2); }
      else if (r0 === 'w' || r0 === 'l') { arm(p, 1, -.62 + Math.sin(z * 6) * .1, -1.5, -.35); arm(p, 0, -.15, -.3, -.3); ko.rotation.x = Math.abs(Math.sin(z * 4)) * .14; }
      else if (r0 === 'i') { arm(p, 0, -2.9, -.2, -.35); arm(p, 1, -2.9, -.2, .35); p.position.y += Math.abs(Math.sin(z * 6)) * .22; }
      else { p.rotation.z = Math.sin(z * 2.6) * .06; ko.rotation.z = Math.sin(z * 2.6 + .5) * .14; arm(p, 0, -.95, -2.1, .25); arm(p, 1, -.95, -2.1, -.25); }
      for (const q of teile) { const n = q.userData.n, u = (w * .55 + n / 16) % 1; q.visible = w > .15 && u < .95; if (art === 'dampf') { const se = n % 2 ? 1 : -1; q.position.set(se * (1 + u * 2.4) * s, kopfy + .25 + u * 1.1 + Math.sin(n + z * 3) * .1, 0); q.scale.setScalar(.1 + u * .3); } else if (g === 0) { q.position.set((rausch(n) - .5) * 3 * u, mund.y + u * 1.4 - u * u * 3.6, mund.z + u * 3); q.scale.setScalar(.1); } else { const a = n * 2.4 + z * .5; q.position.set(Math.cos(a) * (1.1 + u * .9), kopfy - .6 + u * 2.6, Math.sin(a) * .7 + .2); q.rotation.y = z * 2 + n; q.scale.setScalar((art === 'tropf' ? .09 : .13) * Math.sin(u * Math.PI)); } }
      if (w > 4.2 && !sz.zu) TU.inEssWeiter();
    }
    sz = { fertig, zu:false }; Atelier.szene({ c, gruppe:G, eigen:true, vor, ende:() => M3.weg(G), raum(ka, li) { const eng = c.width < c.height * 1.2; ka.position.set(0, 5.6 + (klein ? .3 : 0), eng ? 19 : 15); ka.lookAt(0, 3.75, 0); li.position.set(-5, 11, 10); } });
  }
  TU.inEssWeiter = () => { const q = sz; if (!q || q.zu) return; q.zu = true; sz = null; q.fertig(); };
  const schenkAlt = TU.schenk; TU.schenk = a => { const [id, i] = a.split(':'), k = person(id), e = ALLES[i]; if (!k || !S.beutel[i] || e?.art !== 'essen') return schenkAlt(a); szene(k, i, geschmack(k, e), () => schenkAlt(a)); };
  /* ---------- Bilder der Speisen überall ---------- */
  const bildAlt = UI.bild; UI.bild = function (i) { return i.plan ? Bild.html('essen', i.id) : bildAlt.call(this, i); };
  /* ---------- Inselmarkt ---------- */
  const tagnr = () => Math.floor(Zeit.jetzt() / 864e5); let angTag = -1, ang = new Set();
  const angebote = () => { if (angTag !== tagnr()) { angTag = tagnr(); ang = new Set([...ESSEN].filter(e => e.preis > 4).sort((a, b) => streu(a.id + angTag) - streu(b.id + angTag)).slice(0, 14).map(e => e.id)); } return ang; };
  const preis = id => Math.max(1, Math.round(ALLES[id].preis * (angebote().has(id) ? .65 : 1)));
  let reiter = 'heute', suche = '';
  const karte = i => { const p = preis(i.id), neu = !Modul.d('essen').probiert[i.id]; return `<button class="ding" data-tu="inKauf" data-a="${i.id}" title="${esc(i.info || '')}" ${S.perlen < p ? 'disabled' : ''}><span class="bild">${UI.bild(i)}</span>${esc(i.name)}<small class="in_preis">${p < i.preis ? `<s>${i.preis}</s> ` : ''}${p} 🪙 ${[...new Set(i.gs || '')].map(r => NAMEN[r][1]).join('')}</small>${S.beutel[i.id] ? `<span class="zahl">${S.beutel[i.id]}</span>` : neu ? '<span class="in_neu">neu</span>' : ''}</button>`; };
  const auswahlE = () => { const q = ohne(suche.trim()); if (q) return ESSEN.filter(e => ohne(e.name + ' ' + (e.gruppe || '') + ' ' + [...(e.gs || '')].map(r => NAMEN[r][0]).join(' ')).includes(q)).slice(0, 60); if (reiter === 'heute') return ESSEN.filter(e => angebote().has(e.id)); if (reiter === 'eigen') return Object.values(ALLES).filter(e => e.art === 'essen' && (e.eigen || e.gekocht)); const g = GRUPPEN.find(g => g.name === reiter); return g ? g.l.map(i => ALLES[i]) : []; };
  function markt() {
    const eig = Object.values(ALLES).some(e => e.art === 'essen' && (e.eigen || e.gekocht));
    UI.blatt(ORTE.find(o => o.id === 'markt').name, `<div class="reihe" style="margin-bottom:12px"><span>Du hast <b>${S.perlen} 🪙</b></span><input type="text" class="in_suche" id="inSuche" maxlength="20" placeholder="Suchen, z. B. süß" value="${esc(suche)}" aria-label="Speisen suchen"><button class="knopf hell" data-tu="inKueche">🍳 Selbst kochen</button></div><div class="in_reiter">${[['heute','🏷️ Angebote'], ...(eig ? [['eigen','🎨 Eigenes']] : []), ...GRUPPEN.map(g => [g.name, S.leute.length < g.ab ? `🔒 ${g.name} ab ${g.ab}` : g.bild + ' ' + g.name, S.leute.length < g.ab])].map(([a, n, zu]) => `<button data-tu="inMarkt" data-a="${a}" class="${reiter === a && !suche ? 'an' : ''}" ${zu ? 'disabled' : ''}>${n}</button>`).join('')}</div><div class="gitter" id="inWaren">${auswahlE().map(karte).join('')}</div><p id="inInfo" class="mitte" style="min-height:24px"></p>${UI.offen ? `<p><button class="knopf hell" data-tu="besuch" data-a="${UI.offen}">Zurück zum Haus</button></p>` : ''}`);
    $('#inSuche').oninput = e => { suche = e.target.value; $('#inWaren').innerHTML = auswahlE().map(karte).join('') || '<p>Das führt der Markt leider nicht.</p>'; }; $('.in_reiter .an')?.scrollIntoView({ block:'nearest', inline:'center' });
  }
  TU.inMarkt = r => { reiter = r; suche = ''; markt(); };
  TU.inKauf = id => { const p = preis(id); if (S.perlen < p) return; geld(-p); geben(id); speichern(); const b = $('#blatt .inhalt'), s = b.scrollTop, x = $('.in_reiter')?.scrollLeft; markt(); $('#blatt .inhalt').scrollTop = s; if ($('.in_reiter')) $('.in_reiter').scrollLeft = x; $('#inInfo').textContent = ALLES[id].name + ': ' + (ALLES[id].info || 'Ein eigenes Gericht.'); };
  const ortAlt = TU.ort; TU.ort = id => id === 'markt' ? markt() : ortAlt(id);
  // Kochknopf und Beschreibung beim Füttern
  const gibAlt = TU.gib; TU.gib = a => { gibAlt(a); if (a.endsWith(':essen')) { const r = [...document.querySelectorAll('#blatt .reihe')].at(-1), id = a.split(':')[0]; r?.insertAdjacentHTML('beforeend', `<button class="knopf hell" data-tu="inKueche" data-a="${id}">🍳 Selbst kochen</button>`); const b = bekannt(person(id)), l = RICHT.filter(x => b[x] !== undefined); if (l.length) $('#blatt .inhalt').insertAdjacentHTML('afterbegin', `<p>${esc(person(id).name)} mag ${l.filter(x => b[x] >= .7).map(x => NAMEN[x][1] + ' ' + NAMEN[x][0]).join(', ') || 'noch nichts Bestimmtes'}${l.some(x => b[x] <= -.6) ? ' und meidet ' + l.filter(x => b[x] <= -.6).map(x => NAMEN[x][1] + ' ' + NAMEN[x][0]).join(', ') : ''}.</p>`); } };
  // Schattenraten: nie zwei gleiche Bilder in einer Runde
  schattenRunde = () => { const l = []; for (const i of mischen([...ESSEN.slice(0, 24), ...DEKO, ...HUETE.slice(0, 7)])) if (!l.some(q => q.bild === i.bild)) { l.push(i); if (l.length > 3) break; } const r = waehle(l); Sp.r = r.id; Sp.zu = false; UI.blatt('Schattenraten', `<div class="mitte"><p>Runde ${Sp.runde + 1} von 3: Was ist das?</p><div class="schatten" id="sch">${r.bild}</div><div class="reihe">${l.map(i => `<button class="knopf hell" data-tu="rate" data-a="${i.id}">${i.name}</button>`).join('')}</div></div>`, true); };
  Stil('#blatt{grid-template-columns:minmax(0,1fr)}.in_gesch{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:7px 18px}.in_gesch>div{display:grid;grid-template-columns:90px 1fr;align-items:center;gap:2px 8px}.in_gesch small{grid-column:2}.in_marke{background:var(--stoff2);border-radius:99px;padding:4px 14px}');
  return { bau, gruppen:GRUPPEN, geschmacksnamen:NAMEN, vorliebe, bekannt, szene, preis, angebote, hinweis, markt, wort, rede:REDE, kennung };
})();

/* ==================== KOCHEN ====================
   TU.inKueche(id?) öffnet die Küche (id = Bewohner, für den gekocht wird; auch für einen Herd als Möbel). Kueche.rezepte, Kueche.entdeckt(). */
const Kueche = window.Kueche = (() => {
  const { T, V, TAU, klemm, misch, stufe, rausch, saft, matt, krume, klar, ton, holz, kugel, walze, kiste, reif, rohr, dreh, viele, gruppe, Bild, hex } = Inhalte, K = Essen.kennung;
  // Zutat: id|Name|Bild|Preis|Farbe|Geschmack
  const ZUTAT = {}; for (const z of `mehl|Mehl|🌾|1|f4ead2|m
ei|Ei|🥚|2|f6b73a|m
milch|Milch|🥛|2|fbf8ee|m
butter|Butter|🧈|2|f7dc7c|m
zucker|Zucker|🍚|1|ffffff|s
salz|Salz|🧂|1|eef2f4|l
hefe|Hefe|🫧|1|d8c09a|w
wasser|Wasser|💧|0|bfe4f2|i
oel|Öl|🫒|2|d8b83a|m
reis|Reis|🍚|2|f8f4e6|m
nudeln|Nudeln|🍝|2|efcf72|m
kartoffel|Kartoffel|🥔|1|d8b46a|m
karotte|Karotte|🥕|1|f0852a|s
zwiebel|Zwiebel|🧅|1|c98a4a|f
knobi|Knoblauch|🧄|1|f4eee2|w
tomate|Tomate|🍅|2|dc3a26|u
gurke|Gurke|🥒|1|7fb858|i
kohl|Kohl|🥬|1|9fc46a|b
pilze|Pilze|🍄|3|b98a5c|w
bohnen|Bohnen|🫘|2|8a2f24|w
linsen|Linsen|🟤|2|9a6a3a|w
mais|Mais|🌽|2|f6c832|s
kuerbis|Kürbis|🎃|3|ee8424|m
paprika|Paprika|🫑|2|d2321e|i
kaese|Käse|🧀|3|f5c23c|l
quark|Quark|🥣|2|fbfaf4|m
sahne|Sahne|🍦|3|fff8ec|m
fisch|Fisch|🐟|4|9ab8c8|l
krabben|Krabben|🦐|5|f08a62|l
hack|Hack|🥩|4|a04a34|w
apfel|Apfel|🍎|2|cf3a2c|s
zitrone|Zitrone|🍋|1|f5d63a|u
beeren|Beeren|🫐|3|6a4aa0|s
banane|Banane|🍌|2|f7d43c|s
nuesse|Nüsse|🥜|3|b98450|b
schoko|Schokolade|🍫|3|5a3020|s
honig|Honig|🍯|3|eaa62a|s
zimt|Zimt|🟫|1|a8562c|s
kraeuter|Kräuter|🌿|1|4f8f45|w
chili|Chili|🌶️|2|d2201c|f
kokos|Kokos|🥥|4|f6f0e0|m
alge|Alge|🌿|2|2f7a4e|l
senf|Senf|🟡|1|e2b02c|f
haferf|Haferflocken|🥣|1|dcc090|m`.split('\n')) { const [id, name, bild, preis, f, gs] = z.split('|'); ZUTAT[id] = { id, name, bild, preis:+preis, f, gs }; }
  // Rezept: Gericht|Zutaten|Arbeitsschritte (s schneiden, r rühren, h Hitze halten, w wenden, k kneten, g garnieren)
  const REZEPTE = {}; for (const z of `brot|mehl hefe salz wasser|krh
b_saat|mehl hefe salz haferf nuesse|krh
b_broet|mehl hefe milch|kkh
b_mohn|mehl hefe milch salz|kgh
b_zopf|mehl hefe milch ei zucker|kkh
b_horn|mehl hefe butter milch|krh
brezel|mehl hefe salz butter|kkh
b_kaesestange|mehl hefe kaese|kgh
b_fladen|mehl oel kraeuter|kwg
b_knolle|mehl hefe knobi butter|ksh
b_knaecke|mehl haferf salz wasser|kh
b_pfannenbrot|mehl oel salz|kw
suppe|karotte kartoffel zwiebel salz|srh
s_tomate|tomate zwiebel sahne|srh
s_kuerbis|kuerbis sahne zwiebel|srh
s_linse|linsen karotte zwiebel|srh
s_nudel|nudeln karotte salz wasser|srh
s_kraut|kohl kartoffel karotte|srh
s_fisch|fisch tomate zwiebel kraeuter|srh
s_zwiebel|zwiebel butter kaese|srh
s_kalt|gurke quark kraeuter|srg
s_feuer|chili tomate bohnen|srh
s_bohne|bohnen zwiebel kartoffel|srh
s_pilz|pilze sahne zwiebel|srh
s_kokos|kokos chili karotte|srh
s_kaese|kaese sahne kartoffel|rrh
s_morgen|haferf milch beeren|rhg
nudel|nudeln tomate hack|srh
n_pilz|nudeln pilze sahne|srh
n_gruen|nudeln kraeuter nuesse oel|srg
n_butter|nudeln butter salz|rh
n_feuer|nudeln chili tomate knobi|srh
n_ofen|nudeln kaese tomate|rgh
n_kaese|nudeln kaese zwiebel|srh
n_meer|nudeln krabben sahne|rwh
n_salat|nudeln paprika gurke quark|ssr
r_pfanne|reis paprika mais ei|swr
r_milch|reis milch zimt|rrg
r_pilz|reis pilze kaese butter|srr
r_kugel|reis alge salz|rkg
r_scharf|reis chili bohnen|srh
r_blau|reis beeren zucker|rrg
ei|ei salz butter|hw
pizza|mehl hefe tomate kaese|kgh
h_pizza|mehl hefe tomate kaese kraeuter|kgh
h_puffer|kartoffel ei mehl|srw
h_brei|kartoffel milch butter|srr
h_brat|kartoffel oel zwiebel|swh
h_kloss|kartoffel mehl salz|skh
h_gulasch|hack paprika zwiebel tomate|srh
h_bratling|linsen ei mehl|rkw
h_wurst|hack salz senf|khw
h_burger|hack mehl kaese tomate|ksw
h_gemburger|bohnen mehl karotte ei|skw
h_wrap|mehl bohnen paprika mais|ksg
h_spiess|hack paprika zwiebel|sgw
h_omelett|ei kraeuter milch|srw
h_kraut|kohl hack reis|skh
h_maultasche|mehl ei hack kraeuter|kgh
h_auflauf|kartoffel kaese paprika sahne|sgh
h_fondue|kaese milch knobi|srh
fisch|fisch butter zitrone|wwg
m_rosa|fisch zitrone kraeuter|sgw
m_backfisch|fisch mehl oel|gww
m_rolle|reis alge fisch|rkg
m_alge|alge zitrone oel|srg
m_krabbe|krabben butter knobi|swg
k_frisch|quark kraeuter salz|rrg
k_ruehr|ei milch butter|rrh
g_sauer|gurke zitrone salz zucker|srg
g_ofen|karotte kartoffel kuerbis oel|sgh
salat|gurke tomate kraeuter|ssg
sa_bauer|gurke tomate kaese oel|ssg
sa_kartoffel|kartoffel gurke ei quark|ssr
sa_karotte|karotte apfel zitrone|ssr
sa_kraut|kohl karotte zitrone|ssr
sa_ei|ei quark senf|srg
o_salat|apfel banane beeren|ssg
popcorn|mais oel salz|hhg
x_pommes|kartoffel oel salz|shh
x_mandel|nuesse zucker wasser|rrh
t_schoko|mehl ei zucker schoko butter|rhg
torte|mehl ei zucker sahne beeren|rhg
t_nuss|mehl ei zucker nuesse sahne|rhg
t_zitrone|mehl ei zucker zitrone sahne|rhg
t_karotte|mehl ei zucker karotte|srh
t_marmor|mehl ei zucker schoko milch|rrh
t_apfel|mehl butter zucker apfel|skh
t_pflaume|mehl butter zucker beeren zimt|kgh
t_kaese|quark ei zucker butter|rrh
t_schnecke|mehl hefe zucker zimt|kgh
t_muffin|mehl ei zucker beeren|rgh
t_waffel|mehl ei zucker milch butter|rwg
t_pfann|mehl ei milch|rww
t_pfannb|mehl ei milch beeren|rwg
t_strudel|mehl apfel zimt butter|skh
donut|mehl hefe zucker ei|kwg
keks|mehl zucker butter schoko|kgh
z_hafer|haferf zucker butter|rkh
z_marm|mehl zucker butter beeren|kgh
z_stern|mehl zucker nuesse zimt|kgh
z_herz|mehl honig zimt ei|kgh
z_praline|schoko sahne nuesse|rkg
z_karamell|zucker sahne butter|rrh
z_krokant|zucker nuesse butter|rhk
e_vanille|sahne zucker ei|rrg
e_schoko|sahne zucker schoko|rrg
e_erdbeer|sahne zucker beeren|srg
e_zitrone|zitrone zucker wasser|srg
e_gurke|gurke zucker sahne|srg
e_pudding|milch zucker ei|rrh
e_schokopud|milch zucker schoko|rrh
e_joghurt|quark beeren honig|srg
kakao|milch schoko|rh
d_honigmilch|milch honig|rh
d_limo|zitrone zucker wasser salz|srg
d_banane|banane milch|sr
d_shake|beeren milch zucker|srg
d_ingwer|chili honig wasser|srh
f_curry|kokos linsen chili zwiebel|srh
f_taschen|mehl hack chili|kgh
f_schoko|schoko chili|rrg
i_strandgut|krabben reis tomate alge|swr
i_steg|mehl zucker ei kokos|rhg
i_moewe|krabben paprika chili|sgw
i_palme|kokos reis banane|srk
i_nebel|sahne reis milch salz|rrh
v_schwarz|kohl schoko fisch|shh
v_doppel|fisch kaese schoko|sgw
v_schleim|alge zucker milch|rrr`.split('\n')) { const [g, zu, s] = z.split('|'), id = K(g); if (!ALLES[id]) { console.warn('Rezept ohne Gericht', g); continue; } REZEPTE[id] = { id, z:zu.split(' ').sort(), s:[...s] }; }
  const SCHLUESSEL = new Map(Object.values(REZEPTE).map(r => [r.z.join(' '), r])), MAXE = 30, FORMEN = ['S suppe','T haufen','F kurznudeln','D auflauf','T kugeln','T pudding','H kuchen','L wickel','E torte','S wuerfel'];
  const eigenOk = e => e && /^ik_\d{1,5}$/.test(e.id) && typeof e.n === 'string' && e.n.length > 0 && e.n.length <= 24 && Array.isArray(e.z) && e.z.length > 0 && e.z.length <= 5 && e.z.every(z => ZUTAT[z]) && Number.isInteger(e.f) && e.f >= 0 && e.f < FORMEN.length;
  Modul.neu('kueche', () => ({ ent:{}, eigene:[], nr:1, sterne:{} }), d => d.ent && Object.entries(d.ent).every(([i, n]) => REZEPTE[i] && Number.isInteger(n)) && d.sterne && Object.entries(d.sterne).every(([i, n]) => /^\w{1,24}$/.test(i) && n >= 0 && n <= 3) && Number.isInteger(d.nr) && Array.isArray(d.eigene) && d.eigene.length <= MAXE && d.eigene.every(eigenOk));
  const D = () => Modul.d('kueche'), farben = z => { const l = z.map(i => ZUTAT[i].f); return [l[0], l[1] || l[0], l[2] || l[1] || l[0]].join(' '); };
  const ding = e => ({ id:e.id, name:e.n, bild:'🍲', preis:6 + e.z.reduce((s, i) => s + ZUTAT[i].preis, 0), art:'essen', gekocht:true, gruppe:'Eigenes', gs:[...new Set(e.z.map(i => ZUTAT[i].gs))].slice(0, 2).join(''), plan:FORMEN[e.f] + ' ' + farben(e.z), info:'Selbst erfunden aus ' + e.z.map(i => ZUTAT[i].name).join(', ') + '.' });
  const melden = () => { for (const i in ALLES) if (ALLES[i].gekocht) delete ALLES[i]; for (const e of D().eigene) ALLES[e.id] = ding(e); }; Haken.auf('start', melden);
  /* ---------- Küche ---------- */
  let topf = [], fuer = null, seite = 'topf', tipp = '';
  const kosten = () => topf.reduce((s, z) => s + ZUTAT[z].preis, 0), bekannt = id => !!D().ent[id];
  const TIPPS = ['Heute ist ein guter Tag zum Rühren.','Wer kleckert, war dabei.','Ein Rezept besteht aus zwei bis fünf Zutaten.','Aus Mehl, Ei und Milch wird fast immer etwas Gutes.','Mutige kombinieren Dinge, die sich noch nicht kennen.','Der Löffel ist sauber. Ziemlich.','Unbekannte Mischungen darfst du selbst benennen.'];
  const tagesrezept = () => { const l = Object.keys(REZEPTE), t = Zeit.tag(); return l.sort((a, b) => streu(a + t) - streu(b + t))[0]; };
  function kueche() {
    const n = Object.keys(D().ent).length, alle = Object.keys(REZEPTE).length, k = fuer && person(fuer);
    const kopf = `<div class="in_reiter">${[['topf','🍳 Kochen'],['buch',`📖 Rezeptbuch ${n}/${alle}`],['eigen',`✨ Erfindungen ${D().eigene.length}`]].map(([a, t]) => `<button data-tu="inKSeite" data-a="${a}" class="${seite === a ? 'an' : ''}">${t}</button>`).join('')}</div>`; let h = '';
    if (seite === 'topf') { const treffer = SCHLUESSEL.get([...topf].sort().join(' ')), r = treffer && bekannt(treffer.id) ? ALLES[treffer.id].name : ''; h = `<div class="in_kochen"><div class="in_topf"><div class="in_schuessel">${topf.length ? topf.map((z, i) => `<button data-tu="inKRaus" data-a="${i}" title="Wieder herausnehmen">${ZUTAT[z].bild}<small>${ZUTAT[z].name}</small></button>`).join('') : '<p>Leg zwei bis fünf Zutaten in die Schüssel.</p>'}</div><p class="mitte">${r ? '<b>Das wird: ' + esc(r) + '</b>' : esc(tipp || TIPPS[streu(Zeit.tag() + topf.length) % TIPPS.length])}</p><div class="reihe" style="justify-content:center"><button class="knopf wichtig" data-tu="inKLos" ${topf.length < 2 || kosten() > S.perlen ? 'disabled' : ''}>🍳 Loslegen (${kosten()} 🪙)</button>${topf.length ? '<button class="knopf hell" data-tu="inKLeer">Ausleeren</button>' : ''}</div></div><div class="in_regal">${Object.values(ZUTAT).map(z => `<button data-tu="inKRein" data-a="${z.id}" class="${topf.includes(z.id) ? 'an' : ''}"><i>${z.bild}</i>${z.name}<small>${z.preis} 🪙</small></button>`).join('')}</div></div>`; }
    if (seite === 'buch') { const heute = tagesrezept(); h = `<p>Entdecke Gerichte, indem du Zutaten kombinierst. Jeden Tag verrät das Buch ein Rezept.</p><div class="gitter">${Object.values(REZEPTE).sort((a, b) => bekannt(b.id) - bekannt(a.id)).map(r => { const da = bekannt(r.id), zeigen = da || r.id === heute, st = D().sterne[r.id] || 0; return `<button class="ding ${da ? '' : 'in_geheim'}" data-tu="inKRezept" data-a="${r.id}" ${zeigen ? '' : 'disabled'}><span class="bild">${da ? UI.bild(ALLES[r.id]) : r.id === heute ? '💡' : '❔'}</span>${zeigen ? esc(ALLES[r.id].name) : 'Noch unentdeckt'}<small>${zeigen ? r.z.map(z => ZUTAT[z].bild).join(' ') : r.z.length + ' Zutaten, eine davon: ' + ZUTAT[r.z[streu(r.id) % r.z.length]].name}</small>${st ? `<span class="merk" style="font-size:12px">${'⭐'.repeat(st)}</span>` : ''}</button>`; }).join('')}</div>`; }
    if (seite === 'eigen') h = D().eigene.length ? `<div class="gitter">${D().eigene.map(e => `<div class="ding"><span class="bild">${UI.bild(ALLES[e.id])}</span>${esc(e.n)}<small>${e.z.map(z => ZUTAT[z].bild).join(' ')}</small><div class="reihe eng" style="justify-content:center;margin-top:6px"><button class="knopf hell" data-tu="inKNoch" data-a="${e.id}">Kochen</button><button class="knopf hell" data-tu="inKWeg" data-a="${e.id}" aria-label="Vergessen">🗑️</button></div></div>`).join('')}</div>` : '<p>Noch keine eigene Erfindung. Misch einfach etwas, das in keinem Buch steht!</p>';
    UI.blatt('Küche' + (k ? ' bei ' + k.name : ''), kopf + h + (k ? `<p><button class="knopf hell" data-tu="besuch" data-a="${k.id}">Zurück</button></p>` : '')); if (seite === 'topf') $('#blatt .karte').classList.add('breit');
  }
  Object.assign(TU, { inKueche(id) { if (!S.leute.length) return UI.meldung('Erst muss jemand hier wohnen, der Hunger hat.', '🍽️'); fuer = id && person(id) ? id : null; topf = []; tipp = ''; seite = 'topf'; kueche(); }, inKSeite(s) { seite = s; kueche(); }, inKLeer() { topf = []; tipp = ''; kueche(); },
    inKRein(z) { const r = $('.in_regal')?.scrollTop || 0; if (topf.includes(z)) topf = topf.filter(x => x !== z); else if (topf.length < 5) topf.push(z); else return UI.meldung('Mehr passt nicht in die Schüssel.', '🥣'); tipp = ''; kueche(); $('.in_regal').scrollTop = r; }, inKRaus(i) { topf.splice(+i, 1); tipp = ''; kueche(); },
    inKRezept(id) { topf = [...REZEPTE[id].z]; seite = 'topf'; kueche(); }, inKNoch(id) { const e = D().eigene.find(e => e.id === id); if (e) { topf = [...e.z]; seite = 'topf'; kueche(); } },
    inKWeg(id) { UI.blatt('Rezept vergessen?', `<div class="mitte"><p>Möchtest du <b>${esc(ALLES[id]?.name || '')}</b> wirklich vergessen? Fertige Portionen im Beutel verschwinden mit.</p><div class="reihe"><button class="knopf hell" data-tu="inKSeite" data-a="eigen">Nein</button><button class="knopf wichtig" data-tu="inKWegJa" data-a="${id}">Ja, vergessen</button></div></div>`); }, inKWegJa(id) { D().eigene = D().eigene.filter(e => e.id !== id); delete S.beutel[id]; delete ALLES[id]; speichern(); seite = 'eigen'; kueche(); },
    inKLos() { if (topf.length < 2 || kosten() > S.perlen) return; geld(-kosten()); const z = [...topf].sort(), r = SCHLUESSEL.get(z.join(' ')); spiel(z, r); } });
  /* ---------- Mitmachspiel ---------- */
  const NAME = { s:['Schneiden','Tippe, wenn das Messer über einer Linie steht.'], r:['Rühren','Ziehe im Kreis. Halte das Tempo im grünen Feld.'], h:['Hitze halten','Halte gedrückt für mehr Feuer, lass los für weniger.'], w:['Wenden','Tippe, wenn es goldbraun ist.'], k:['Kneten','Tippe, wenn der Ring den Teig berührt.'], g:['Garnieren','Tippe schnell auf die leuchtenden Stellen.'] };
  let sp = null;
  const pfanne = () => { const g = gruppe(); Essbau.GEF.F(g); g.scale.setScalar(2.1); return g; }, topfbau = () => gruppe(dreh([[0,.06],[1.6,.06],[1.7,.2],[1.72,1.5],[1.8,1.54],[1.64,1.56],[1.6,.24],[0,.2]], ton('#4f8fa0'), 48), ...[-1, 1].map(s => { const r = reif(.3, .08, ton('#3a4a58'), s * 1.85, 1.15, 0, false); r.rotation.y = 0; return r; }));
  const SPIELE_K = {
    s(w) { const G = w.G; G.add(kiste(6.2, .26, 3.2, holz('#c1905a'), 0, .13, 0, .1)); const f = w.f, marken = [-1.5, -.75, 0, .75, 1.5], st = [...marken, 2.4].map((m, i) => { const von = i ? marken[i - 1] : -2.4, b = kiste(m - von - .02, .8, 1.15, matt(f[0]), (von + m) / 2, .68, 0, .12), in1 = kiste(m - von - .06, .6, .95, saft(f[1]), 0, 0, 0, .1); b.add(in1); G.add(b); return b; }), li = marken.map(m => { const q = kiste(.05, .03, 1.3, matt('fff'), m, 1.1, 0, .01); G.add(q); return q; }), me = gruppe(kiste(.05, 1, 1.9, M3.farbe('#d5dbe0', .3, { metalness:.7 }), 0, .5, 0, .02), kiste(.16, .24, 1.1, holz('#5a3a26'), 0, .9, 1.35, .05)); G.add(me); let x = 0, hieb = 0, um = 0; const ok = [];
      return { dauer:16, bild(z, dt) { um += dt * 1.15; x = Math.sin(um) * 2.1; hieb = Math.max(0, hieb - dt * 4); me.position.set(x, 1.5 - Math.sin(hieb * Math.PI) * 1.1, 0); st.forEach((b, i) => { const v = marken.filter((m, q) => ok[q] !== undefined && q < i).length - marken.filter((m, q) => ok[q] !== undefined && q >= i).length; b.userData.x ??= b.position.x; b.position.x += (b.userData.x + v * .06 - b.position.x) * .2; }); w.zeige(ok.filter(o => o !== undefined).length / 5); return ok.filter(o => o !== undefined).length === 5; }, tipp() { let b = -1; marken.forEach((m, i) => { if (ok[i] === undefined && (b < 0 || Math.abs(m - x) < Math.abs(marken[b] - x))) b = i; }); const d = Math.abs(marken[b] - x); hieb = 1; if (d < .42) { ok[b] = d < .16 ? 1 : .6; li[b].visible = false; w.lob(d < .16); } else { w.patzer++; w.lob(null); } }, note:() => ok.reduce((a, o) => a + (o || 0), 0) / 5 - w.patzer * .08 }; },
    r(w) { const G = w.G, t = topfbau(); G.add(t); const o = walze(1.6, 1.58, .1, saft(w.f[0]), 0, 1.2, 0, 44), kr = viele(new T.SphereGeometry(.13, 10, 8), matt('fff'), Array.from({ length:22 }, (_, i) => { const a = i * 2.4, r = Math.sqrt(i / 22) * 1.4; return [Math.cos(a) * r, 1.27, Math.sin(a) * r, .7 + rausch(i) * .6, 0, 0, 0, w.f[1 + i % 2]]; })), lo = gruppe(walze(.07, .07, 2.6, holz('#c99a62'), 0, 1.3, 0, 10), kugel(.3, holz('#c99a62'), 0, 0, 0, 1, .4, 1.2)); G.add(o, kr, lo); let v = 0, a = 0, gut = 0, alt = null;
      return { dauer:14, bild(z, dt) { v *= Math.exp(-dt * 1.7); a += v * dt; kr.rotation.y = -a * .7; lo.position.set(Math.cos(a) * .95, 1.15, Math.sin(a) * .95); lo.rotation.z = -.22 * Math.cos(a); lo.rotation.x = .22 * Math.sin(a); const p = klemm(Math.abs(v) / 13); w.zeiger(p, .42, .75); if (p > .42 && p < .75) gut += dt; w.zeige(gut / 4.5); return gut >= 4.5; }, zieh(e) { const q = w.winkel(e); if (alt !== null) { let d = q - alt; d = Math.atan2(Math.sin(d), Math.cos(d)); v = klemm(v + klemm(d, -.6, .6) * 1.9, -15, 15); } alt = q; }, tipp(e) { alt = w.winkel(e); v = klemm(v + 2.2, -15, 15); }, los() { alt = null; }, note:() => klemm(1.45 - w.zeit / 16) }; },
    h(w) { const G = w.G, pf = pfanne(); pf.position.y = .7; G.add(pf, walze(1.3, 1.5, .5, M3.farbe('#4a4a52', .7), 0, .25, 0)); const fl = Array.from({ length:12 }, (_, i) => { const k = Inhalte.kegel(.16, .6, new T.MeshBasicMaterial({ color:i % 2 ? '#ff9a2e' : '#ffd24a' }), Math.cos(i * .524) * 1.05, .7, Math.sin(i * .524) * 1.05, 8); G.add(k); return k; }), es = gruppe(); Essbau.INH.kurznudeln(es, w.f[0], w.f[1], { y:0, r:1.45 }, w.f[2]); es.position.y = .9; G.add(es); const da = Array.from({ length:8 }, (_, i) => { const q = kugel(.2, klar('ffffff', .4)); G.add(q); return q; }); let t = .3, gut = 0, von = .4, an = false;
      return { dauer:10, bild(z, dt) { t = klemm(t + (an ? .5 : -.42) * dt); von = .38 + Math.sin(w.zeit * .8) * .2; const inn = t > von && t < von + .26; if (inn) gut += dt; w.zeiger(t, von, von + .26); fl.forEach((f, i) => { f.scale.set(1, .3 + t * 1.6 + Math.sin(z * 14 + i) * .15, 1); }); es.position.y = .9 + (t > .85 ? Math.abs(Math.sin(z * 20)) * .1 : 0); da.forEach((q, i) => { const u = (z * .4 + i / 8) % 1; q.position.set(Math.cos(i * 2.4) * .8, 1.3 + u * 2, Math.sin(i * 2.4) * .6); q.scale.setScalar((.4 + u) * t); }); w.zeige(w.zeit / 8); return w.zeit > 8; }, tipp() { an = true; }, los() { an = false; }, note:() => gut / 5.6 }; },
    w(w) { const G = w.G, pf = pfanne(); pf.position.y = .3; G.add(pf); const c1 = new T.Color(hex(w.f[0])).lerp(new T.Color('#fff2cf'), .45), c2 = new T.Color('#c98236'), c3 = new T.Color('#2e1c12'), m1 = krume('f3e0b0').clone(), m2 = m1.clone(), k = gruppe(walze(1.15, 1.15, .13, m1, 0, .07, 0, 40), walze(1.15, 1.15, .13, m2, 0, -.07, 0, 40)); G.add(k); let t = 0, runde = 0, flug = 0; const n = []; w.frei.push(m1, m2); const f = (m, u) => m.color.copy(c1).lerp(c2, stufe(.15, .72, u)).lerp(c3, stufe(.82, 1.15, u));
      return { dauer:18, bild(z, dt) { if (flug > 0) { flug = Math.max(0, flug - dt * 1.35); const u = 1 - flug; k.position.y = .62 + Math.sin(u * Math.PI) * 2.6; k.rotation.x = (runde - 1 + u) * Math.PI; if (!flug && runde === 2) return true; } else { t += dt * (.2 + runde * .05); k.position.y = .62; k.rotation.x = runde * Math.PI; f(runde ? m1 : m2, t); w.zeiger(klemm(t / 1.15), .55, .74); if (t > 1.2) { n[runde] = 0; runde++; t = 0; flug = 1; w.lob(null); } } w.zeige((runde + klemm(t)) / 2); return false; }, tipp() { if (flug > 0 || runde > 1) return; const d = t / 1.15, g = d > .55 && d < .74 ? 1 : d > .42 && d < .86 ? .6 : .15; n[runde] = g; w.lob(g === 1 ? true : g > .5 ? false : null); runde++; t = 0; flug = 1; }, note:() => (n[0] + n[1]) / 2 }; },
    k(w) { const G = w.G; G.add(kiste(6, .2, 3.6, holz('#d2a877'), 0, .1, 0, .08)); const t = kugel(1.2, krume(w.teig ? 'efdcb2' : w.f[0]), 0, 1, 0, 1.1, .8, 1, 36), r = reif(1, .05, M3.farbe('#d9502f', .5), 0, .3, 0); G.add(t, r, viele(new T.SphereGeometry(.03, 5, 4), matt('fff'), Array.from({ length:60 }, (_, i) => [(rausch(i) - .5) * 5, .21, (rausch(i + 80) - .5) * 3]))); let u = 0, n = 0, dr = 0, sum = 0;
      return { dauer:16, bild(z, dt) { u += dt * (.72 + n * .05); if (u > 1.12) { u = 0; w.patzer++; } r.scale.setScalar(misch(3, 1.35, u)); dr = Math.max(0, dr - dt * 3); t.scale.set(1.1 + dr * .45, .8 - dr * .38, 1 + dr * .4); t.position.y = .2 + t.scale.y * 1.2 * .96; t.rotation.y += dt * dr; w.zeige(n / 6); return n >= 6; }, tipp() { const d = Math.abs(u - 1), g = d < .09 ? 1 : d < .22 ? .6 : 0; dr = 1; if (g) { sum += g; n++; } else w.patzer++; w.lob(g === 1 ? true : g ? false : null); u = 0; }, note:() => sum / 6 - w.patzer * .07 }; },
    g(w) { const G = w.G, te = gruppe(); Essbau.GEF.T(te); te.scale.setScalar(2.2); G.add(te); const es = gruppe(); Essbau.INH.haufen(es, w.f[0], null, { y:0, r:1.5 }); es.position.y = .25; G.add(es); const l = [], nachst = () => { if (l.length > 7) return; const a = rausch(l.length * 7 + w.saat) * TAU, d = .2 + rausch(l.length * 3 + w.saat + 5) * .85, p = kugel(.2, new T.MeshBasicMaterial({ color:'#ff4f97' }), Math.cos(a) * d * 1.2, .55 + Math.sqrt(Math.max(0, 1.9 - d * d)) * .5, Math.sin(a) * d); p.userData = { t:0 }; w.frei.push(p.material); G.add(p); l.push(p); }; let sum = 0; nachst();
      return { dauer:16, bild(z, dt) { const p = l.at(-1); if (!p.userData.weg) { p.userData.t += dt; p.scale.setScalar(1 + Math.sin(z * 10) * .15); if (p.userData.t > 1.5) { p.userData.weg = true; p.visible = false; } } if (p.userData.weg) { if (l.length >= 8) return true; nachst(); } w.zeige(l.length / 8); return false; }, tipp(e) { const p = l.at(-1), s = w.treffer(e, p.position); if (s < 60 && !p.userData.weg) { p.userData.weg = true; sum += p.userData.t < .9 ? 1 : .7; p.material = saft(w.f[1 + l.length % 2]); p.scale.setScalar(1); w.lob(p.userData.t < .9); } else w.lob(null); }, note:() => sum / 8 }; },
  };
  function spiel(z, r) {
    const s = r ? r.s : ['s','r', waehle(['h','w'])], f = [...z.map(i => ZUTAT[i].f), 'c98a4a', 'e2a05a', '6fae3f'].slice(0, 3); sp = { z, r, s, i:0, noten:[], f }; schritt();
  }
  function schritt() {
    const a = sp.s[sp.i], [name, was] = NAME[a]; sp.w?.ende(); UI.blatt(`Schritt ${sp.i + 1} von ${sp.s.length}: ${name}`, `<div class="in_kspiel"><canvas id="inKoch" aria-label="${was}"></canvas><div class="in_lob" id="inLob"></div><div class="in_mess"><i id="inFeld"></i><b id="inZeiger"></b></div></div><p class="mitte" style="margin:10px 0">${was}</p><div class="balken"><i id="inFort" style="width:0"></i></div>`, true); $('#blatt .karte').classList.add('hausblatt');
    const c = $('#inKoch'), m = Math.min(2, devicePixelRatio || 1); c.width = Math.max(300, Math.round(c.clientWidth * m)); c.height = Math.max(240, Math.round(c.clientHeight * m));
    const G = gruppe(), kam = { ka:null }, w = { G, teig:sp.z.includes('mehl'), f:sp.f, patzer:0, zeit:0, frei:[], saat:zufall(999), fertig:false, lob(g) { const e = $('#inLob'); if (e) { e.textContent = g === null ? waehle(['Hoppla!','Daneben!','Ups!']) : g ? waehle(['Perfekt!','Zack!','Meisterhaft!','Genau so!']) : waehle(['Gut!','Fast!','Geht doch!']); e.className = 'in_lob'; void e.offsetWidth; e.className = 'in_lob an ' + (g === null ? 'schlecht' : ''); } g === null ? Ton.piep(200, 0, .12, 'triangle', .08) : Ton.piep(g ? 880 : 620, 0, .1, 'sine', .1); }, zeige(p) { const e = $('#inFort'); if (e) e.style.width = klemm(p) * 100 + '%'; }, zeiger(p, a, b) { const m = $('.in_mess'); if (!m) return; m.style.display = 'block'; $('#inFeld').style.cssText = `left:${a * 100}%;width:${(b - a) * 100}%`; $('#inZeiger').style.left = p * 100 + '%'; }, winkel(e) { const q = c.getBoundingClientRect(); return Math.atan2(e.clientY - q.top - q.height * .55, e.clientX - q.left - q.width / 2); }, treffer(e, p) { const q = c.getBoundingClientRect(), v = p.clone().project(kam.ka); return Math.hypot((v.x + 1) / 2 * q.width + q.left - e.clientX, (1 - v.y) / 2 * q.height + q.top - e.clientY); }, ende() { if (this.zu) return; this.zu = true; this.frei.forEach(m => m.dispose()); } };
    G.add(M3.netz(new T.PlaneGeometry(60, 40).rotateX(-Math.PI / 2), M3.stoff('#e9d3ae'), 0, -.02, 0)); const g = SPIELE_K[a](w); sp.w = w; let z0 = 0;
    c.style.touchAction = 'none'; c.onpointerdown = e => { try { c.setPointerCapture(e.pointerId); } catch {} g.tipp?.(e); }; c.onpointermove = e => { if (e.buttons || e.pressure) g.zieh?.(e); }; c.onpointerup = c.onpointercancel = () => g.los?.();
    w.taste = an => { const q = c.getBoundingClientRect(), e = { clientX:q.left + q.width / 2, clientY:q.top + q.height / 2 }; an ? g.tipp?.(e) : g.los?.(); };
    Atelier.szene({ c, gruppe:G, eigen:true, raum(ka, li) { kam.ka = ka; const eng = c.width < c.height * 1.1; ka.position.set(0, 7.4, eng ? 13 : 8.8); ka.lookAt(0, .85, 0); li.position.set(-5, 11, 7); }, vor(z) { const dt = Math.min(.1, z - (z0 || z)); z0 = z; if (w.fertig) return; w.zeit += dt; if (g.bild(z, dt) || w.zeit > g.dauer) { w.fertig = true; const n = klemm(g.note() + .08); w.lob(n > .75 ? true : n > .4 ? false : null); setTimeout(() => { if (sp?.w !== w) return; sp.noten.push(n); sp.i++; sp.i < sp.s.length ? schritt() : ergebnisK(); }, 900); } }, ende() { w.ende(); M3.weg(G); } });
  }
  addEventListener('keydown', e => { if (e.key === ' ' && $('#inKoch') && sp?.w && !e.repeat) { e.preventDefault(); sp.w.taste(true); } }); addEventListener('keyup', e => { if (e.key === ' ' && $('#inKoch') && sp?.w) sp.w.taste(false); });
  const STERNTEXT = ['Nun ja. Man kann es essen. Theoretisch.','Schmeckt ganz ordentlich!','Richtig gut geworden!','Ein Meisterwerk! Sogar der Topf applaudiert.'];
  function ergebnisK() {
    const n = sp.noten.reduce((a, b) => a + b, 0) / sp.noten.length, st = n > .82 ? 3 : n > .55 ? 2 : n > .25 ? 1 : 0, d = D(); let id = sp.r?.id, neu = false, erst = false;
    if (id) { neu = !d.ent[id]; d.ent[id] = (d.ent[id] || 0) + 1; }
    else { const s = sp.z.join(' '); let e = d.eigene.find(e => e.z.join(' ') === s); if (!e) { if (d.eigene.length >= MAXE) d.eigene.pop(); const nr = d.nr = (d.nr % 90000) + 1, a = ZUTAT[sp.z[0]].name, b = ZUTAT[sp.z[1]].name; e = { id:'ik_' + nr, n:waehle([a + '-' + b + '-Topf', a + ' trifft ' + b, 'Wunder aus ' + a, b + '-Traum']).slice(0, 24), z:sp.z, f:streu(s) % FORMEN.length }; d.eigene.unshift(e); erst = true; } ALLES[e.id] = ding(e); id = e.id; }
    d.sterne[id] = Math.max(d.sterne[id] || 0, st); const menge = Math.max(1, st); geben(id, menge); if (neu) { geld(15); Chronik.neu('rekord', 'Neues Rezept entdeckt: ' + ALLES[id].name + '!', [], '🍳', true); } const f = fuer && person(fuer) || S.leute.find(k => k.ich); if (f) erleben(f, 6 + st * 4, 3); Haken.los('gekocht', id, st); speichern(); st > 1 ? Ton.stufe() : Ton.gut(); sp.w?.ende(); const z = sp.z; sp = null;
    const beinah = !SCHLUESSEL.get(z.join(' ')) && Object.values(REZEPTE).find(r => !d.ent[r.id] && r.z.length === z.length + 1 && z.every(x => r.z.includes(x))); tipp = beinah ? 'Hm, mit ' + ZUTAT[beinah.z.find(x => !z.includes(x))].name + ' dazu könnte daraus etwas Bekanntes werden.' : '';
    UI.blatt(neu ? 'Neues Rezept entdeckt!' : erst ? 'Eine eigene Erfindung!' : 'Fertig!', `<div class="mitte"><canvas id="inFertig" width="620" height="360" style="width:min(420px,100%);border-radius:20px;background:linear-gradient(#ffe9c2,#fff7e6)"></canvas><h3 style="margin:8px 0 0">${esc(ALLES[id].name)}</h3><p style="font-size:30px;margin:0">${'⭐'.repeat(st) || '💨'}</p><p>${STERNTEXT[st]} ${menge === 1 ? 'Eine Portion liegt' : menge + ' Portionen liegen'} im Beutel.${neu ? ' +15 🪙' : ''}</p>${erst ? `<p><label>Wie soll es heißen? <input type="text" id="inNameE" maxlength="24" value="${esc(ALLES[id].name)}" style="max-width:260px"></label></p>` : ''}${tipp ? `<p>💡 ${esc(tipp)}</p>` : ''}<div class="reihe">${fuer ? `<button class="knopf wichtig" data-tu="inKServ" data-a="${fuer}:${id}">🍽️ ${esc(person(fuer).name)} servieren</button>` : ''}<button class="knopf" data-tu="inKWeiter">Weiter kochen</button><button class="knopf hell" data-tu="zu">Fertig</button></div></div>`, true);
    const G = gruppe(), e = Essen.bau(id, 2.6); G.add(e); Atelier.szene({ c:$('#inFertig'), gruppe:G, eigen:true, vor(z) { e.rotation.y = z * .7; }, raum(ka, li) { ka.position.set(0, 4.4, 7.6); ka.lookAt(0, .62, 0); li.position.set(-4, 9, 6); }, ende:() => M3.weg(G) });
    const i = $('#inNameE'); if (i) i.onchange = () => { const q = D().eigene.find(q => q.id === id), t = i.value.replace(/\s+/g, ' ').trim().slice(0, 24); if (q && t) { q.n = t; ALLES[id] = ding(q); speichern(); } };
  }
  TU.inKServ = a => { const [id, i] = a.split(':'); TU.schenk(id + ':' + i); }; TU.inKWeiter = () => { topf = []; seite = 'topf'; kueche(); };
  Haken.auf('besuch', k => schlaeft(k) ? undefined : `<button class="knopf hell" data-tu="inKueche" data-a="${k.id}">🍳 Kochen</button>`);
  Menue.neu({ id:'kueche', bild:'🍳', name:'Küche', text:() => Object.keys(D().ent).length + ' von ' + Object.keys(REZEPTE).length + ' Rezepten', tu:() => TU.inKueche() });
  Stil('.in_kochen{display:grid;grid-template-columns:minmax(250px,1fr) minmax(0,1.5fr);gap:16px;height:calc(100% - 60px);min-height:0}.in_schuessel{min-height:210px;border-radius:26px 26px 120px 120px;background:radial-gradient(ellipse at 50% 0,#fff,#d8e9ec 70%);border:4px solid #b9d0d5;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;align-content:center;padding:16px 26px 34px;text-align:center}.in_schuessel button{border:0;background:#fff;border-radius:16px;padding:6px 10px;font-size:28px;line-height:1.1;box-shadow:0 2px 6px #0002}.in_schuessel small{display:block;font-size:12px}.in_regal{overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px;align-content:start;padding:3px}.in_regal button{border:2px solid var(--stoff2);background:#fff;border-radius:14px;padding:6px 2px;font-size:13px}.in_regal i{display:block;font:normal 27px/1.2 "Segoe UI Emoji",sans-serif}.in_regal small{display:block;opacity:.7}.in_regal .an{border-color:var(--beere);background:#fdeae4}.in_geheim .bild{filter:grayscale(.4)}.in_kspiel{position:relative;height:clamp(260px,52vh,520px);border-radius:20px;overflow:hidden;background:linear-gradient(#ffe2b0,#fff3da)}.in_kspiel canvas{width:100%;height:100%;display:block;cursor:pointer}.in_mess{display:none;position:absolute;left:8%;right:8%;top:14px;height:24px;border-radius:99px;background:#fffc;border:3px solid var(--tinte)}.in_mess i{position:absolute;top:0;bottom:0;background:#7cc75a;border-radius:99px}.in_mess b{position:absolute;top:-7px;width:8px;margin-left:-4px;height:32px;border-radius:5px;background:var(--beere)}.in_lob{position:absolute;left:0;right:0;top:32%;text-align:center;font-size:42px;color:#fff;text-shadow:0 3px 0 #1c8482,0 0 14px #0006;opacity:0;pointer-events:none}.in_lob.schlecht{text-shadow:0 3px 0 #a8371b,0 0 14px #0006}.in_lob.an{animation:inlob .8s}@keyframes inlob{0%{opacity:0;transform:scale(.5)}25%{opacity:1;transform:scale(1.15)}70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:translateY(-30px)}}@media(max-width:700px){.in_kochen{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr)}.in_schuessel{min-height:104px;padding:8px 14px 16px;border-radius:20px 20px 60px 60px}.in_schuessel button{font-size:21px;padding:4px 7px}.in_schuessel small{font-size:10px}.in_lob{font-size:30px}}');
  return { zutaten:ZUTAT, rezepte:REZEPTE, entdeckt:() => Object.keys(D().ent), _spiel:() => sp, _neu:() => schritt() };
})();

/* ==================== KLEIDUNG ====================
   Schichten je Person: kleid und hut wie bisher (k.kleid, k.hut), alle anderen in Modul 'kleider' (je[id].an = { jacke, unten, struempfe, schuhe, brille, schal, hand, tasche, schmuck }).
   Zum Zeichnen liegt eine Kopie in k.look.an, damit Vorschau, Bilder und Insel dieselben Sachen zeigen.
   Kleider.liste(slot), Kleider.zieh(k, id|null, slot), Kleider.outfit, Kleider.schrank(id), Kleider.laden(id?), Kleider.zufall(look, wieviel), Kleider.slots. */
const Naeh = (() => { // Stoffe, Schnitte und 3D-Teile
  const { T, V, TAU, misch, klemm, stufe, rausch, hex, einmal, leinwand, matt, saft, holz, krume, kugel, walze, kiste, kegel, reif, dreh, rohr, form, viele, gruppe, netz } = Inhalte, PI = Math.PI, ST = f => M3.stoff(hex(f)), L = 1.72;
  /* ---------- Muster als Kacheln ---------- */
  const N = 128, stern = (x, a, b, r, z = 5, i = .45) => { x.beginPath(); for (let q = 0; q < z * 2; q++) { const w = q * PI / z, d = q % 2 ? r * i : r; x.lineTo(a + Math.sin(w) * d, b - Math.cos(w) * d); } x.fill(); }, kr = (x, a, b, r) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }, herz = (x, a, b, r) => { x.beginPath(); x.moveTo(a, b + r); x.bezierCurveTo(a - r * 1.7, b - r * .2, a - r * .8, b - r * 1.3, a, b - r * .4); x.bezierCurveTo(a + r * .8, b - r * 1.3, a + r * 1.7, b - r * .2, a, b + r); x.fill(); }, blume = (x, a, b, r, m) => { for (let q = 0; q < 5; q++) kr(x, a + Math.cos(q * 1.257) * r * .62, b + Math.sin(q * 1.257) * r * .62, r * .48); const f = x.fillStyle; x.fillStyle = m; kr(x, a, b, r * .36); x.fillStyle = f; }, vier = f => { for (const [a, b] of [[32,32],[96,96]]) f(a, b); }, blatt = (x, a, b, r, w) => { x.save(); x.translate(a, b); x.rotate(w); x.beginPath(); x.moveTo(-r, 0); x.quadraticCurveTo(0, -r * .8, r, 0); x.quadraticCurveTo(0, r * .8, -r, 0); x.fill(); x.restore(); };
  const MUSTER = {
    uni() {}, quer(x) { x.fillRect(0, 0, N, 32); x.fillRect(0, 64, N, 32); }, fein(x) { for (let y = 0; y < N; y += 32) x.fillRect(0, y, N, 9); }, breit(x) { x.fillRect(0, 0, N, 64); }, laengs(x) { x.fillRect(0, 0, 32, N); x.fillRect(64, 0, 32, N); }, nadel(x) { for (let a = 0; a < N; a += 32) x.fillRect(a, 0, 4, N); },
    punkte(x) { for (let i = 0; i < 16; i++) kr(x, 16 + i % 4 * 32, 16 + (i >> 2) * 32, 7); }, tupfen(x) { vier((a, b) => kr(x, a, b, 21)); }, karo(x, g) { x.globalAlpha = .5; x.fillRect(0, 0, 48, N); x.fillRect(0, 0, N, 48); x.fillStyle = g; x.fillRect(84, 0, 8, N); x.fillRect(0, 84, N, 8); x.globalAlpha = 1; }, vichy(x) { x.globalAlpha = .55; for (let i = 0; i < 4; i += 2) { x.fillRect(i * 32, 0, 32, N); x.fillRect(0, i * 32, N, 32); } x.globalAlpha = 1; },
    rauten(x, g) { for (const [a, b, f] of [[32,64,0],[96,64,1],[64,0,1],[0,0,0],[64,128,1],[0,128,0],[128,0,0],[128,128,0]]) { if (f) x.fillStyle = g; x.beginPath(); x.moveTo(a, b - 60); x.lineTo(a + 30, b); x.lineTo(a, b + 60); x.lineTo(a - 30, b); x.fill(); } }, zickzack(x) { x.lineWidth = 15; for (const y of [-32, 32, 96]) { x.beginPath(); for (let i = 0; i <= 4; i++) x.lineTo(i * 32, y + (i % 2 ? 26 : 0) + 6); x.stroke(); } }, wellen(x) { x.lineWidth = 11; for (const y of [0, 42, 85, 128]) { x.beginPath(); for (let i = -4; i <= N + 4; i += 4) x.lineTo(i, y + Math.sin(i / N * TAU * 2) * 9); x.stroke(); } },
    herzen(x) { vier((a, b) => herz(x, a, b, 17)); }, sterne(x, g) { vier((a, b) => stern(x, a, b, 19)); x.fillStyle = g; stern(x, 96, 32, 10); stern(x, 32, 96, 10); }, blumen(x, g) { vier((a, b) => blume(x, a, b, 25, g)); }, streublumen(x, g) { for (let i = 0; i < 9; i++) blume(x, 20 + i % 3 * 43, 20 + (i / 3 | 0) * 43, 11, g); }, blaetter(x, g) { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? g : x.strokeStyle; blatt(x, 18 + i % 4 * 32, 32 + (i >> 2) * 64, 19, i * 1.1); } },
    kirschen(x, g) { vier((a, b) => { x.strokeStyle = g; x.lineWidth = 4; x.beginPath(); x.moveTo(a - 9, b + 6); x.quadraticCurveTo(a, b - 18, a + 9, b - 22); x.quadraticCurveTo(a + 8, b - 8, a + 11, b + 6); x.stroke(); kr(x, a - 10, b + 10, 10); kr(x, a + 11, b + 10, 10); }); }, zitronen(x, g) { vier((a, b) => { blatt(x, a, b, 24, .5); x.save(); x.fillStyle = g; blatt(x, a + 18, b - 14, 11, -.6); x.restore(); }); }, pilze(x, g) { vier((a, b) => { x.fillStyle = g; x.fillRect(a - 6, b, 12, 18); x.fillStyle = x.strokeStyle; x.beginPath(); x.arc(a, b + 2, 19, PI, 0); x.fill(); x.fillStyle = g; kr(x, a - 7, b - 6, 4); kr(x, a + 7, b - 8, 3); }); }, fische(x, g) { vier((a, b) => { blatt(x, a, b, 21, 0); x.beginPath(); x.moveTo(a + 15, b); x.lineTo(a + 29, b - 10); x.lineTo(a + 29, b + 10); x.fill(); x.fillStyle = g; kr(x, a - 11, b - 2, 3); x.fillStyle = x.strokeStyle; }); },
    wolken(x) { vier((a, b) => { kr(x, a - 13, b + 4, 11); kr(x, a, b - 3, 14); kr(x, a + 14, b + 4, 10); x.fillRect(a - 14, b + 4, 28, 11); }); }, monde(x, g) { vier((a, b) => { kr(x, a, b, 17); x.save(); x.fillStyle = x.shadowColor; x.restore(); x.globalCompositeOperation = 'destination-out'; kr(x, a + 9, b - 5, 14); x.globalCompositeOperation = 'destination-over'; x.globalCompositeOperation = 'source-over'; }); x.fillStyle = g; stern(x, 96, 32, 8); stern(x, 32, 96, 8); }, konfetti(x, g) { for (let i = 0; i < 30; i++) { x.save(); x.fillStyle = i % 2 ? g : x.strokeStyle; x.translate(8 + rausch(i) * 112, 8 + rausch(i + 40) * 112); x.rotate(i); x.fillRect(-6, -3, 12, 6); x.restore(); } }, dreiecke(x, g) { for (let i = 0; i < 8; i++) { const a = i % 4 * 32, b = (i >> 2) * 64; x.fillStyle = i % 3 ? x.strokeStyle : g; x.beginPath(); x.moveTo(a + 3, b + 52); x.lineTo(a + 29, b + 52); x.lineTo(a + 16, b + 14); x.fill(); } },
    schuppen(x) { x.lineWidth = 4; for (let r = 0; r < 5; r++) for (let i = -1; i < 5; i++) { x.beginPath(); x.arc(i * 32 + (r % 2 ? 16 : 0) + 16, r * 32 - 16, 16, 0, PI); x.stroke(); } }, zopf(x) { x.globalAlpha = .5; x.lineWidth = 9; for (const a of [32, 96]) for (let y = -32; y < N + 32; y += 32) { x.beginPath(); x.moveTo(a - 14, y); x.quadraticCurveTo(a + 14, y + 8, a + 14, y + 30); x.stroke(); x.beginPath(); x.moveTo(a + 14, y + 12); x.quadraticCurveTo(a - 12, y + 20, a - 14, y + 34); x.stroke(); } x.globalAlpha = .35; for (const a of [0, 60, 68, 124]) x.fillRect(a, 0, 4, N); x.globalAlpha = 1; }, rippe(x) { x.globalAlpha = .4; for (let a = 0; a < N; a += 16) x.fillRect(a, 0, 7, N); x.globalAlpha = 1; }, jeans(x, g) { x.globalAlpha = .16; for (let i = -N; i < N; i += 6) { x.lineWidth = 2; x.beginPath(); x.moveTo(i, 0); x.lineTo(i + N, N); x.stroke(); x.beginPath(); x.moveTo(i + N, 0); x.lineTo(i + N * 2, N); x.stroke(); } for (let i = 0; i < 260; i++) { x.fillStyle = i % 2 ? '#fff' : '#000'; x.fillRect(rausch(i) * N, rausch(i + 300) * N, 2, 5); } x.globalAlpha = 1; },
    fell(x) { x.globalAlpha = .5; x.lineWidth = 2; for (let i = 0; i < 330; i++) { x.strokeStyle = i % 2 ? x.fillStyle : '#ffffff'; const a = rausch(i) * N, b = rausch(i + 400) * N; for (const [p, q] of [[0,0],[N,0],[-N,0],[0,N],[0,-N]]) { x.beginPath(); x.moveTo(a + p, b + q); x.quadraticCurveTo(a + p + 3, b + q + 6, a + p + (rausch(i + 9) - .5) * 9, b + q + 13); x.stroke(); } } x.globalAlpha = 1; }, batik(x, g) { for (let r = 62; r > 4; r -= 8) { x.fillStyle = (r / 8 | 0) % 2 ? g : x.strokeStyle; x.globalAlpha = .6; stern(x, 64, 64, r, 9, .82); } x.globalAlpha = 1; }, flecken(x) { for (let i = 0; i < 9; i++) { const a = 22 + i % 3 * 42 + rausch(i) * 8, b = 22 + (i / 3 | 0) * 42 + rausch(i + 9) * 8; for (let q = 0; q < 5; q++) kr(x, a + Math.cos(q * 1.3 + i) * 7, b + Math.sin(q * 1.3 + i) * 6, 5 + rausch(i * 5 + q) * 5); } }, schach(x) { for (let i = 0; i < 8; i++) x.fillRect((i % 4) * 32 + 0, (i >> 2) * 64 + (i % 2) * 32, 32, 32); }, noten(x) { vier((a, b) => { x.beginPath(); x.ellipse(a - 8, b + 14, 10, 7, -.4, 0, 7); x.fill(); x.fillRect(a - 1, b - 20, 4, 34); x.beginPath(); x.moveTo(a + 1, b - 20); x.quadraticCurveTo(a + 20, b - 12, a + 14, b + 4); x.quadraticCurveTo(a + 13, b - 8, a + 1, b - 9); x.fill(); }); }, tropfen(x) { vier((a, b) => { x.beginPath(); x.moveTo(a, b - 22); x.quadraticCurveTo(a + 18, b + 4, a, b + 14); x.quadraticCurveTo(a - 18, b + 4, a, b - 22); x.fill(); }); }, federn(x, g) { vier((a, b) => { blatt(x, a, b, 24, 1.1); x.strokeStyle = g; x.lineWidth = 3; x.beginPath(); x.moveTo(a - 11, b - 21); x.lineTo(a + 13, b + 25); x.stroke(); x.strokeStyle = x.fillStyle; }); }, ziegel(x) { x.lineWidth = 4; for (let r = 0; r < 4; r++) { x.strokeRect(-2, r * 32, N + 4, 32); for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(i * 64 + (r % 2) * 32, r * 32); x.lineTo(i * 64 + (r % 2) * 32, r * 32 + 32); x.stroke(); } } }, regenbogen(x) { ['#e2574c','#f08a3c','#f2c53d','#7dbb4c','#35a3c9','#8059b8'].forEach((f, i) => { x.fillStyle = f; x.fillRect(0, i * N / 6, N, N / 6 + 1); }); }, zeitung(x) { x.globalAlpha = .6; for (let i = 0; i < 4; i++) { x.fillRect(i % 2 * 64 + 5, (i >> 1) * 64 + 6, 50, 9); for (let r = 0; r < 5; r++) x.fillRect(i % 2 * 64 + 5, (i >> 1) * 64 + 21 + r * 8, 32 + rausch(i * 5 + r) * 20, 3); } x.globalAlpha = 1; },
  };
  const tuch = (m, f1, f2, f3, wx = 5, wy = 2.4, seiten = false) => { if (!m || m === 'uni') return seiten ? M3.stoff(hex(f1), { side:T.DoubleSide }) : ST(f1); return einmal(['tuch', m, f1, f2, f3, wx, wy, seiten].join(), () => { const c = einmal(['mu', m, f1, f2, f3].join(), () => { const c = leinwand(N), x = c.getContext('2d'); x.fillStyle = hex(f1); x.fillRect(0, 0, N, N); const d = leinwand(N), y = d.getContext('2d'); y.fillStyle = y.strokeStyle = hex(f2 || 'fff'); MUSTER[m](y, hex(f3 || f1)); x.drawImage(d, 0, 0); return c; }), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(wx, wy); t.anisotropy = 4; return Inhalte.bildstoff(new T.MeshPhysicalMaterial({ map:t, roughness:.96, specularIntensity:.25, sheen:.5, sheenRoughness:.9, bumpMap:M3.stoff('#ffffff').bumpMap, bumpScale:m === 'zopf' || m === 'rippe' || m === 'fell' ? 2.4 : 1.1, side:seiten ? T.DoubleSide : T.FrontSide }), m === 'regenbogen' ? 'f2c53d' : f1); }); };
  /* ---------- Aufdrucke ---------- */
  const DRUCK = { sonne(x, f, g) { x.lineWidth = 7; for (let i = 0; i < 12; i++) { const w = i * TAU / 12; x.beginPath(); x.moveTo(64 + Math.cos(w) * 38, 64 + Math.sin(w) * 38); x.lineTo(64 + Math.cos(w) * 56, 64 + Math.sin(w) * 56); x.stroke(); } kr(x, 64, 64, 30); }, mond(x) { x.beginPath(); x.arc(64, 64, 44, .6, 5.1); x.quadraticCurveTo(46, 60, 100, 89); x.fill(); }, herz(x) { herz(x, 64, 62, 38); }, stern(x) { stern(x, 64, 66, 52); }, blume(x, f, g) { blume(x, 64, 64, 50, g); }, anker(x) { x.lineWidth = 9; x.beginPath(); x.arc(64, 26, 10, 0, 7); x.moveTo(64, 36); x.lineTo(64, 106); x.moveTo(42, 50); x.lineTo(86, 50); x.moveTo(22, 78); x.quadraticCurveTo(28, 108, 64, 108); x.quadraticCurveTo(100, 108, 106, 78); x.stroke(); }, fisch(x, f, g) { blatt(x, 56, 64, 44, 0); x.beginPath(); x.moveTo(88, 64); x.lineTo(118, 42); x.lineTo(118, 86); x.fill(); x.fillStyle = g; kr(x, 32, 59, 5); }, ente(x, f, g) { kr(x, 78, 42, 22); x.beginPath(); x.ellipse(56, 82, 42, 25, 0, 0, 7); x.fill(); x.fillStyle = g; blatt(x, 106, 47, 13, .1); x.fillStyle = '#222'; kr(x, 84, 37, 4); }, wolke(x) { kr(x, 38, 74, 22); kr(x, 64, 58, 29); kr(x, 92, 74, 20); x.fillRect(38, 72, 54, 22); }, pilz(x, f, g) { x.beginPath(); x.arc(64, 64, 46, PI, 0); x.fill(); x.fillStyle = g; x.fillRect(48, 64, 32, 42); kr(x, 46, 46, 8); kr(x, 78, 40, 9); kr(x, 94, 57, 6); }, gesicht(x, f, g) { kr(x, 64, 64, 50); x.fillStyle = x.strokeStyle = g; kr(x, 46, 52, 7); kr(x, 82, 52, 7); x.lineWidth = 7; x.beginPath(); x.arc(64, 64, 28, .35, 2.8); x.stroke(); }, boot(x, f, g) { x.beginPath(); x.moveTo(18, 82); x.lineTo(110, 82); x.lineTo(92, 108); x.lineTo(34, 108); x.fill(); x.fillStyle = g; x.beginPath(); x.moveTo(62, 14); x.lineTo(62, 74); x.lineTo(24, 74); x.fill(); x.beginPath(); x.moveTo(69, 24); x.lineTo(100, 74); x.lineTo(69, 74); x.fill(); }, kaktus(x, f, g) { x.lineCap = 'round'; x.lineWidth = 25; x.beginPath(); x.moveTo(64, 34); x.lineTo(64, 104); x.stroke(); x.lineWidth = 14; x.beginPath(); x.moveTo(64, 74); x.lineTo(32, 74); x.lineTo(32, 52); x.moveTo(64, 64); x.lineTo(96, 64); x.lineTo(96, 40); x.stroke(); x.fillStyle = g; blume(x, 64, 22, 14, '#fff'); }, note(x) { x.beginPath(); x.ellipse(44, 92, 22, 16, -.4, 0, 7); x.fill(); x.fillRect(58, 18, 8, 76); x.beginPath(); x.moveTo(62, 18); x.quadraticCurveTo(104, 34, 90, 72); x.quadraticCurveTo(88, 46, 62, 44); x.fill(); }, nummer(x, f, g, t) { x.font = '900 92px "Nunito","Trebuchet MS",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t || '7', 64, 70); }, moewe(x) { x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(14, 58); x.quadraticCurveTo(38, 34, 64, 68); x.quadraticCurveTo(90, 34, 114, 58); x.stroke(); }, turm(x, f, g) { x.beginPath(); x.moveTo(46, 112); x.lineTo(54, 40); x.lineTo(74, 40); x.lineTo(82, 112); x.fill(); x.fillStyle = g; x.fillRect(50, 60, 28, 13); x.fillRect(47, 86, 34, 13); x.fillRect(52, 24, 24, 14); x.beginPath(); x.moveTo(48, 24); x.lineTo(64, 10); x.lineTo(80, 24); x.fill(); }, ei(x, f, g) { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(64, 66, 50, 42, .3, 0, 7); x.fill(); x.fillStyle = f; kr(x, 60, 62, 21); }, kreis(x, f, g) { for (let r = 50; r > 8; r -= 16) { x.fillStyle = (r / 16 | 0) % 2 ? f : g; kr(x, 64, 64, r); } }, tatze(x) { x.beginPath(); x.ellipse(64, 82, 27, 22, 0, 0, 7); x.fill(); for (const [a, b] of [[28,52],[50,32],[78,32],[100,52]]) kr(x, a, b, 12); }, schloss(x, f, g) { x.fillRect(28, 58, 72, 52); x.lineWidth = 11; x.beginPath(); x.arc(64, 58, 24, PI, 0); x.stroke(); x.fillStyle = g; kr(x, 64, 78, 8); x.fillRect(60, 80, 8, 18); } };
  const druck = (art, f, g, t) => einmal(['druck', art, f, g, t].join(), () => { const c = leinwand(N), x = c.getContext('2d'); x.fillStyle = x.strokeStyle = hex(f); DRUCK[art](x, hex(f), hex(g || 'fff'), t); const q = new T.CanvasTexture(c); q.colorSpace = T.SRGBColorSpace; return Inhalte.bildstoff(new T.MeshStandardMaterial({ map:q, transparent:true, roughness:.95, polygonOffset:true, polygonOffsetFactor:-2, depthWrite:false }), f, true); });
  /* ---------- Körpermaß: Umriss des Rumpfes auf Höhe y über der Hüfte ---------- */
  function mass(l) { const { S, B, d, bd, Q } = M3.rumpfmass(l); return { S, B, d, bd, bx:B * .5, r(y) { if (y >= 1.8) return [.2, .2]; for (let i = 0; i < Q.length - 1; i++) if (y >= Q[i + 1][0]) { const t = stufe(0, 1, (Q[i][0] - y) / (Q[i][0] - Q[i + 1][0])) * .5 + (Q[i][0] - y) / (Q[i][0] - Q[i + 1][0]) * .5; return [misch(Q[i][1], Q[i + 1][1], t), misch(Q[i][2], Q[i + 1][2], t)]; } return [Q[7][1], Q[7][2]]; } }; }
  const uvHoch = m => { const p = m.geometry.attributes.position, u = m.geometry.attributes.uv; for (let i = 0; i < p.count; i++) u.setY(i, (p.getY(i) - L + 1.6) / 1.55); return m; }; // Muster überall gleich groß
  // Hülle um den Rumpf: von y1 bis y2 (über der Hüfte), Abstand, Ausstellung unten, vordere Öffnung (Winkel), Falten
  function huelle(M, y1, y2, ab, mat, o = {}) { const sp = o.spalt || 0, nu = o.nu || 44, nv = o.nv || Math.max(5, Math.round((y1 - y2) * 9)); const m = netz(M3.flaeche((u, v) => { const a = sp ? misch(-PI + 1e-4, PI, u) + 0 : (u - .5) * TAU, w = sp ? misch(sp, TAU - sp, u) : a, y = misch(y1, y2, v), [rx, rz] = M.r(Math.max(-.3, y)), f = (o.weit || 0) * stufe(o.ab ?? .3, y2, y) + (o.falten ? Math.sin(w * o.falten) * .045 * stufe(.2, y2, y) : 0); return V(Math.sin(w) * (rx + ab + f), L + y, Math.cos(w) * (rz + ab + f * .92)); }, nu, nv, !sp), mat); m.userData.rumpf = true; return uvHoch(m); }
  const vorn = (M, x, y, ab = .02) => { const [rx, rz] = M.r(y); return V(x, L + y, rz * Math.sqrt(Math.max(.02, 1 - (x / rx) ** 2)) + ab); };
  const flicken = (M, x, y, g, mat, ab = .012) => { const m = netz(M3.flaeche((u, v) => vorn(M, x + (u - .5) * g, y - (v - .5) * g, ab), 10, 10), mat); m.castShadow = false; m.renderOrder = 1; m.userData.rumpf = true; return m; };
  const knoepfe = (M, f, n = 4, x = 0, ab = .03) => { const g = viele(new T.CylinderGeometry(.036, .036, .025, 12), M3.farbe(hex(f), .5), Array.from({ length:n }, (_, i) => { const p = vorn(M, x, 1.32 - i * 1.15 / n, ab); return [p.x, p.y, p.z, 1, PI / 2]; })); g.userData.vorn = true; return g; };
  const band = (M, pts, r, mat) => rohr(pts.map(([x, y, a = .03]) => vorn(M, x, y, a)), r, mat, 14);
  function kragen(R, M, art, f, g) {
    const mat = M3.stoff(hex(f), { side:T.DoubleSide }), n = L + 1.78;
    if (art === 'hemd') for (const s of [-1, 1]) { const k = netz(M3.flaeche((u, v) => { const w = misch(.12, 2.9, u) * s, r = .24 + v * .13; return V(Math.sin(w) * r, n + .1 - v * .19 - (u < .2 ? (0.2 - u) * v * .7 : 0), Math.cos(w) * r + .02 + (u < .25 ? (.25 - u) * v * .34 : 0)); }, 14, 4), mat); R.add(k); }
    if (art === 'roll') { R.add(netz(new T.CylinderGeometry(.27, .3, .3, 28, 1, true), mat, 0, n + .1, 0), reif(.275, .045, mat, 0, n + .25, 0)); }
    if (art === 'bund') { const k = reif(.27, .055, mat, 0, n + .01, 0); R.add(k); }
    if (art === 'kapuze') { const k = netz(new T.SphereGeometry(.44, 24, 14, 0, TAU, 0, PI * .62), mat, 0, n - .13, -.3); k.scale.set(1.12, .72, .72); k.rotation.x = -2.35; R.add(k, reif(.3, .08, mat, 0, n - .02, .0)); for (const s of [-1, 1]) R.add(band(M, [[s * .13, 1.62, .06],[s * .15, 1.4, .05],[s * .14, 1.2, .05]], .018, ST(g || 'f7f4ea'))); }
    if (art === 'schal') R.add(reif(.34, .1, mat, 0, n - .02, .0)); if (art === 'ruesche') R.add(netz(M3.flaeche((u, v) => { const w = u * TAU, r = .24 + v * .2; return V(Math.sin(w) * r, n + .06 - v * .1 + Math.sin(w * 11) * .035 * v, Math.cos(w) * r); }, 90, 3, true), mat));
    if (art === 'matrose') { const k = netz(M3.flaeche((u, v) => { const w = misch(.35, TAU - .35, u), [rx, rz] = M.r(1.62), e = misch(.24, 1, v); return V(Math.sin(w) * misch(.24, rx * .92, v), n + .03 - v * (.22 + (Math.cos(w) < -.2 ? .28 : 0)), Math.cos(w) * misch(.24, rz + .08, v)); }, 40, 5), mat); R.add(k); }
    if (art === 'revers') for (const s of [-1, 1]) { const k = netz(M3.flaeche((u, v) => { const y = misch(1.74, .62, v), x = s * (misch(.2, .035, v) + u * .2 * Math.sin(Math.min(1, v * 1.6 + .22) * PI * .75)); return vorn(M, x, y, .035 + .012 * u + (o => o)(.0)); }, 6, 14), mat); k.userData.rumpf = true; R.add(k); }
    if (art === 'v') R.add(band(M, [[-.2, 1.72, .02],[-.1, 1.52, .03],[0, 1.36, .03],[.1, 1.52, .03],[.2, 1.72, .02]], .03, mat));
  }
  /* ---------- Arme und Beine ---------- */
  function aermel(P, M, art, mat, ab = 0) { // 0 ohne, 1 kurz, 2 lang, 3 Puff, 4 weit
    P.teile.arme.forEach((A, i) => { const s = i ? 1 : -1, U = A.unter, d = M.d + ab; if (art === 2 || art === 4 || art === 3) { if (art !== 3 || ab) { const w = art === 4 ? .13 : .05, u = netz(new T.CylinderGeometry(d + .05, d + (art === 4 ? w : .045), .78, 18), mat, 0, -.3, 0); U.add(u, kugel(d + .052, mat, 0, .06, 0, 1, 1, 1, 14)); if (art === 2) { const b = reif(d + .035, .022, mat, 0, -.69, 0); U.add(b); } } } if (art === 3) A.add(kugel(d + .17, mat, s * .02, -.18, 0, 1, 1.05, 1, 18)); if (ab) A.add(netz(new T.CapsuleGeometry(d + .062, .5, 6, 18), mat, 0, -.26, 0)); });
  }
  const hosenbein = (P, M, lang, r1, r2, mat, mehr) => P.teile.beine.forEach((b, i) => { const h = lang * (L - .16), k = netz(new T.CylinderGeometry(M.bd + r1, M.bd + r2, h, 22, 4), mat, 0, -h / 2, 0); b.add(k); mehr?.(b, i ? 1 : -1, h); });
  function rock(R, M, lang, weit, mat, falten = 9, tiefe = .035, oben = .14) { const m = netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, w = M.B * 1.1 + v * weit + Math.sin(a * falten) * tiefe * v; return V(Math.sin(a) * w, L + oben - v * lang, Math.cos(a) * w * .84); }, falten > 12 ? 120 : 72, 8, true), mat); m.userData.rumpf = true; R.add(uvHoch(m)); return m; }
  const huefte = (R, M, mat) => { const m = netz(M3.ringe([[L + .15, M.B * 1.115, .335 + M.B * .29], [L - .05, M.B * 1.135, .335 + M.B * .3], [L - .22, M.B * .85, .27]]), mat); m.userData.rumpf = true; R.add(uvHoch(m)); };
  return { MUSTER, DRUCK, tuch, druck, mass, huelle, vorn, flicken, knoepfe, band, kragen, aermel, hosenbein, rock, huefte, uvHoch, ST, L, stern, herz, blume, kr, blatt };
})();
// Kleidungsliste: id|Name|Preis|Schnitt|Muster|Farbe1|Farbe2|Farbe3|Zusätze|Merkmale
// Merkmale: Stil p sportlich, c schick, g gemütlich, v verspielt, n naturnah, f frech, b bunt · Anlass w warm, r Regen, h heiß, z Schlaf, a Arbeit, e Fest, q Quatsch
const KLEIDTEXT = {
oben:`o_wolke|Wolkenhemdchen|28|shirt|wolken|8ecae6|ffffff|||gv
o_kirsch|Kirschenshirt|28|shirt|kirschen|fbf3e2|d2243f|4f8f45||vb
o_anker|Hafenshirt|30|shirt|fein|fbfaf5|33507f||druck:anker:33507f|n
o_mond|Mondscheinshirt|32|shirt|uni|2f3a66|||druck:mond:f7dc86|gv
o_sieben|Trikot Nummer 7|34|shirt|uni|2f9e83|||druck:nummer:fbfaf5::7 saum:fbfaf5|p
o_drei|Trikot Nummer 33|34|shirt|breit|e2574c|fbf3e2||druck:nummer:2f3038::33|p
o_ente|Entenshirt|29|shirt|uni|bfe0ea|||druck:ente:f7c93e:f0852a|vf
o_grins|Grinseshirt|29|shirt|uni|f08a3c|||druck:gesicht:f7dc56:4a3320|fb
o_ei|Spiegeleishirt|31|shirt|uni|7fb3bd|||druck:ei:f5b01e|fq
o_kreis|Zielscheibe|27|shirt|uni|f4f1ea|||druck:kreis:e2574c:fbf3e2|f
o_batik|Batikstrudel|33|shirt|batik|8059b8|f2c53d|35a3c9||bn
o_zitrone|Zitronenbluse|34|shirt|zitronen|fdf8e4|f5d63a|6fae3f|kragen:hemd:fdf8e4 knoepfe:e8b04a|vb
o_segel|Segelhemd|36|shirt|quer|fbfaf5|3f68c2||kragen:matrose:3f68c2|cn
o_flug|Möwenshirt|28|shirt|uni|5f93b8|||druck:moewe:ffffff|n
o_turm|Leuchtturmshirt|30|shirt|uni|f4e3c0|||druck:turm:e2574c:ffffff|n
o_tatze|Tatzenshirt|29|shirt|uni|de8ba8|||druck:tatze:6b3a50|v
o_top|Schlichtes Trägertop|22|top|uni|f4f1ea||||ph
o_topstreif|Gestreiftes Top|24|top|quer|e2705a|fbf3e2|||ph
o_topgruen|Farntop|25|top|blaetter|dff0d0|4f8f45|8cc06a||nh
o_topsport|Lauftop|28|top|uni|2f3038|||streif:d8f03c|ph
o_lang|Langarm in Moos|32|lang|uni|6b8a4a||||n
o_langring|Rot-weißer Langarm|34|lang|quer|fbf3e2|c8323c||kragen:bund:c8323c|v
o_langstern|Sternenlangarm|35|lang|sterne|33406b|f7dc86|ffffff||v
o_langwelle|Wellenlangarm|35|lang|wellen|bfe3ea|2f7fa8|||n
o_langherz|Herzchenlangarm|35|lang|herzen|fdeef0|e0386a|||v
o_langfarn|Rippenshirt|31|lang|rippe|b0563c|7a3426|||g
o_pulli|Grobstrickpulli|46|pulli|zopf|efe2c8|b8a07a|||gw
o_pulliblau|Norddeichpulli|46|pulli|zopf|3f5f86|22344f|||gwn
o_pullischnee|Eisblumenpulli|52|pulli|streublumen|a83a44|ffffff|f2d9d0||gwe
o_pulliraute|Rautenpulli|48|pulli|rauten|5a7a5a|e8c86a|2f4a3a||cw
o_pullifell|Flauschpulli|54|pulli|fell|d9c2e6|a88cc0|||gwv
o_pullisenf|Senfpulli|42|pulli|uni|d8a02c|||druck:pilz:c8323c:fbf3e2|gw
o_rolli|Schwarzer Rolli|44|rolli|rippe|2f3038|4a4c58|||cw
o_rolliweiss|Cremerolli|44|rolli|rippe|f3ead6|cfc0a2|||cgw
o_kapuzi|Kapuzenpulli Grau|48|kapuzi|uni|9aa0aa|||tasche:868c96|gpw
o_kapuzirot|Kapuzenpulli Feuerball|50|kapuzi|uni|d2432b|||tasche:b0341f druck:sonne:f7c93e|gfw
o_kapuzifarb|Farbklecks-Kapuzi|52|kapuzi|konfetti|f4f1ea|e2574c|3f8fe0|tasche:e4dfd2|bfw
o_kapuziflieder|Flieder-Kapuzi|50|kapuzi|uni|b7a0d8|||tasche:9c84c0 druck:wolke:ffffff|gvw
o_hemd|Weißes Hemd|40|hemd|uni|fbfbf8|||knoepfe:cfd4da kragen:hemd:fbfbf8|ca
o_hemdblau|Himmelhemd|42|hemd|nadel|cfe2f4|6f93c0||knoepfe:ffffff kragen:hemd:cfe2f4|c
o_hemdkaro|Waldarbeiterhemd|42|hemd|karo|4f7a4a|e8d9a0|c8323c|knoepfe:f4ead0 kragen:hemd:4f7a4a tasche2:446a40|na
o_hemdjeans|Jeanshemd|45|hemd|jeans|5a7fa8|2f4a6b||knoepfe:e8c86a kragen:hemd:5a7fa8 tasche2:4a6c94|fn
o_hemdblume|Gartenhemd|44|hemdkurz|blumen|2f6b5a|f2a0b8|f7dc86|knoepfe:f7f4ea kragen:hemd:2f6b5a|bh
o_hemdfisch|Fischhemd|44|hemdkurz|fische|f7e6c4|2f7fa8|ffffff|knoepfe:2f7fa8 kragen:hemd:f7e6c4|bhf
o_hemdfeder|Papageienfederhemd|46|hemdkurz|federn|f08a3c|2f9e83|f7dc56|knoepfe:fbf3e2 kragen:hemd:f08a3c|bh
o_polo|Polohemd Minze|36|shirt|uni|a5d8c0|||kragen:hemd:fbfaf5 knoepfe3:fbfaf5|cp
o_weste|Hemd mit Strickweste|50|hemd|uni|f7f4ea|||weste:rauten:7a4a5a:d8b46a kragen:hemd:f7f4ea|cg
o_kleidpunkt|Tupfenkleid|52|kleid|tupfen|d2432b|fbf3e2||rock:1.0:.42 guertel:fbf3e2|vce
o_kleidsonne|Sommerkleid|50|traeger|streublumen|f7dc86|ffffff|e2705a|rock:1.05:.5|vh
o_kleidblau|Tintenkleid|58|kleid|uni|2f4a7f|||rock:1.35:.4 guertel:e8c86a kragen:ruesche:fbf3e2|ce
o_kleidwald|Waldrandkleid|55|kleidlang|blaetter|3f5a3a|8cb06a|c9a24a|rock:1.45:.42 guertel:7a5238|n
o_kleidstern|Abendsternkleid|85|traeger|sterne|2a2a4f|f7dc86|cfd4f4|rock:1.55:.55 guertel:f7dc86|ce
o_kleidrose|Rosenblattkleid|78|kleid|uni|e07a98|||rock:1.2:.62 lagen:f2a9bd:f9d3dd puff kragen:ruesche:f9d3dd|vce
o_kleidkaro|Karokleid|54|kleid|karo|3f6a8a|f4ead0|e2574c|rock:.95:.4 kragen:hemd:fbf3e2 knoepfe:fbf3e2|v
o_kleidpulli|Strickkleid|56|pulli|zopf|b86a4a|7a3c26||rock:.8:.14|gw
o_latzgruen|Gärtnerlatz|48|shirt|quer|fbf3e2|e2705a||latz:4f7a4a|na
o_latzgelb|Sonnenlatz|48|lang|uni|fbfaf5|||latz:e8b02c|vb
o_latzrosa|Rosa Latz|48|shirt|herzen|fbf3e2|e07a98||latz:e07a98|v
o_tunika|Leinentunika|44|lang|uni|e8dcc0|||rock:.62:.16 guertel:7a5238 kragen:v:7a5238|n
o_anzug|Nachtblauer Anzug|95|anzug|uni|2a3350|||hemd:fbfbf8:c8323c hose|ce
o_anzuggrau|Grauer Anzug mit Fliege|92|anzug|nadel|7a7f8a|969ba6||hemd:fbfbf8:4f7a4a:fliege hose|ca
o_anzugrosa|Rosa Anzug|98|anzug|uni|eaa0b4|||hemd:fbf3e2:7a3c5a hose|cfe
o_anzugkaro|Karierter Festanzug|105|anzug|karo|6b4a3a|c8a06a|2f3038|hemd:fbf3e2:d8a02c:fliege hose|ce
o_schlafstern|Sternenschlafanzug|40|lang|sterne|a8c4e8|ffffff|f7dc86|kragen:hemd:a8c4e8 knoepfe:ffffff hose|gz
o_schlafschaf|Schäfchenschlafanzug|42|lang|wolken|c8e0b8|ffffff||hose|gzv
o_nachthemd|Langes Nachthemd|36|lang|uni|f4eee4|||rock:1.35:.22 kragen:ruesche:ffffff|gz
o_bademantel|Kuschelbademantel|48|lang|fell|8ec4d8|5f9ab4||rock:.95:.14 kragen:revers:cfe8f0 guertel:cfe8f0 weit|gzw
o_overall|Blauer Overall|58|lang|uni|3f68a8|||reiss:e8e8e8 kragen:hemd:3f68a8 tasche2:34588f hose|a
o_maler|Maleroverall|56|lang|konfetti|f7f4ea|e2574c|3f8fe0|reiss:9aa0aa kragen:hemd:f7f4ea hose|af
o_koch|Kochjacke|60|lang|uni|fbfbf8|||doppel:2f3038 kragen:bund:fbfbf8|a
o_baeck|Bäckerkluft|50|shirt|vichy|fbfbf8|9ab4cc||schuerze:f7f4ea|a
o_post|Postjacke|58|lang|uni|e8b02c|||kragen:hemd:2f3a66 knoepfe:2f3a66 guertel:2f3a66|a
o_kittel|Laborkittel|55|lang|uni|fbfcfb|||rock:.75:.1 kragen:revers:fbfcfb knoepfe:cfd4da tasche2:eef1f1|ac
o_garten|Gärtnerschürze|46|lang|uni|c8a878|||schuerze:4f7a4a|an
o_rettung|Rettungsweste|52|shirt|uni|f7f4ea|||weste:uni:f0742a:f7f4ea band:e8e8e8|ap
o_streifenleuchte|Warnweste|40|lang|uni|5a6474|||weste:uni:d8f03c:d8f03c band:e8e8e8|a
o_fest|Glitzerjäckchen|88|lang|konfetti|e8c86a|fff6d8|c89a3c|kragen:revers:2f3038 hemd:2f3038:e8c86a:fliege|eb
o_regenbogen|Regenbogenpulli|50|pulli|regenbogen|ffffff||||bvw
o_noten|Notenhemd|44|hemd|noten|fbfaf5|2f3038||knoepfe:2f3038 kragen:hemd:2f3038|ce
o_zeitung|Zeitungshemd|38|hemdkurz|zeitung|f0eadc|4a4a4a||kragen:hemd:f0eadc|f
o_schach|Schachbrettpulli|46|pulli|schach|fbfaf5|2f3038|||fw
o_schuppe|Schuppenshirt|42|lang|schuppen|3f9a92|bfeade|||vq
o_kuh|Fleckenkuhpulli|44|pulli|flecken|fbfaf5|4a3a34|||qw
k_kaktus|Kaktuskostüm|70|kostuem|laengs|5f9a4a|4a7f3a||kaktus|q
k_pilz|Pilzkostüm|75|kostuem|uni|f3e6cc|||pilz|q
k_kaese|Käsekostüm|68|kostuem|uni|f5c23c|||kaese|q
k_wolke|Wolkenkostüm|72|kostuem|uni|ffffff|||wolke|qg
k_keks|Kekskostüm|66|kostuem|uni|c98a4a|||keks|q
k_kuerbis|Kürbiskostüm|74|kostuem|uni|ee8424|||kuerbis|q
k_teekanne|Teekannenkostüm|78|kostuem|blumen|e4eef2|4a7fb8|f7dc86|teekanne|qc
k_buch|Bücherregal-Kostüm|76|kostuem|uni|8a5a34|||regal|q
k_biene|Summkostüm|72|kostuem|breit|f5c23c|33302e||biene|qv
k_koralle|Korallenkostüm|74|kostuem|uni|f28a7a|||koralle|qb
k_post|Paketkostüm|60|kostuem|uni|cfa36a|||paket|q
k_socke|Einzelsocke|64|kostuem|quer|f4f1ea|e2574c||socke|qg`,
jacke:`j_jeans|Jeansjacke|62|jacke|jeans|4f78a4|26405f||kragen:hemd:4f78a4|f
j_leder|Glatte Motorradjacke|85|jacke|uni|2c2a30|||kragen:hemd:2c2a30 glatt|fw
j_strick|Strickjacke Kastanie|54|jacke|rippe|8a4a30|5f2e1c||knopf:e8d0a0|gw
j_strickgruen|Omas Strickjacke|52|jacke|zopf|7f9a6a|566f46||knopf:7a4a2a|gwn
j_daunen|Daunenjacke Beere|88|jacke|uni|8a2f56|||wulst kapuze|w
j_daunenblau|Daunenjacke Eisblau|88|jacke|uni|6fb0d0|||wulst kapuze|wp
j_mantel|Langer Wintermantel|110|mantel|uni|5a4a42|||kragen:revers knopf:d8b46a|cw
j_mantelrot|Roter Wollmantel|112|mantel|uni|b03038|||kragen:revers knopf:2f2a2c|cwe
j_regengelb|Gelber Regenmantel|58|mantel|uni|f2c230|||kapuze knopf:7a5b12 glatt|r
j_regenpunkt|Pfützenmantel|62|mantel|tupfen|3f8fb0|dff2f7||kapuze knopf:ffffff glatt|rv
j_regenklar|Durchsichtige Regenhaut|60|mantel|uni|cfe8f2|||kapuze klar|rf
j_weste|Steppweste|48|weste|uni|c86a2c|||wulst|nw
j_fellweste|Zottelweste|56|weste|fell|a8845c|6b4a2c|||nwf
j_umhang|Dunkler Umhang|66|umhang|uni|3a2f55||||ecw
j_umhangstern|Sternengucker-Umhang|80|umhang|sterne|243056|f7dc86|cfd4f4||eqw
j_poncho|Streifenponcho|58|poncho|breit|d8703a|f3dca8|||nwb
j_ponchoregen|Regenponcho|50|poncho|uni|5fae8a|||kapuze glatt|r
j_sport|Trainingsjacke|52|jacke|uni|2f5fb5|||streif:fbfbf8 reiss|p
j_blazer|Cremeblazer|76|jacke|uni|efe4cf|||kragen:revers knopf:b8945a|c
j_kimono|Wickeljacke mit Blumen|70|weitjacke|blumen|3f5a7a|f2a0b8|f7dc86||cb
j_schaffell|Kuscheljacke|82|jacke|uni|b8743a|||fellrand:f4ead6 kragen:schal:f4ead6|gw
j_huelle|Bettdecke mit Ärmeln|44|mantel|karo|b8cfe4|ffffff|7a9ac0||gzw`,
unten:`u_jeans|Blaue Jeans|38|lang|jeans|4a6f9c|2f4a6b||tasche|fn
u_jeansschwarz|Dunkle Jeans|40|lang|jeans|3a3d48|1f222a||tasche|cf
u_jeansloch|Löcherjeans|42|lang|jeans|7f9cbc|4a6788||loch|f
u_schlag|Schlaghose|44|schlag|jeans|5a6fa0|37486f|||bf
u_stoff|Stoffhose Sand|36|lang|uni|cdb58a||||cn
u_stoffgrau|Graue Bügelfalte|40|lang|nadel|6d727e|858a96|||ca
u_cord|Cordhose|42|lang|rippe|9a5a2c|6b3a1a|||gw
u_karo|Karohose|42|lang|karo|5a4a6a|d8c8a0|e2705a||fc
u_cargo|Taschenhose|44|lang|uni|7a7f56|||cargo|na
u_jogging|Jogginghose|32|jogging|uni|5f6674|||streif:ffffff|pg
u_joggingrot|Jogginghose Kirsche|32|jogging|uni|b83042|||streif:fbf3e2|pg
u_pluder|Pluderhose|40|pluder|uni|8059b8||||vb
u_pluderstern|Traumtänzerhose|44|pluder|monde|2f3a66|f7dc86|cfd4f4||gvz
u_schlaf|Schlafhose|28|jogging|karo|a8c4d8|ffffff|e2705a||gz
u_leg|Leggings|26|leg|uni|2f3038||||p
u_legbunt|Blitzbunte Leggings|32|leg|batik|e0386a|f7dc56|35a3c9||bp
u_legblatt|Dschungelleggings|32|leg|blaetter|24463c|5f9a5a|a8cf7a||np
u_kurz|Kurze Hose|26|kurz|uni|c9a86a|||tasche|h
u_kurzjeans|Kurze Jeans|30|kurz|jeans|6f93ba|44658a||tasche umschlag|fh
u_kurzsport|Sporthose|24|kurz|uni|d2432b|||streif:ffffff|ph
u_bade|Badehose mit Wellen|24|kurz|wellen|2f8fb8|dff2f7|||ph
u_badeblume|Badehose mit Blüten|26|kurz|blumen|f0705a|fbf3e2|f7dc56||bh
u_drei|Dreiviertelhose|32|drei|uni|7a8a6a||||n
u_mini|Kurzer Karorock|34|rock|karo|a83a44|2f3038|f4ead0|l:.62:.3:16|f
u_falten|Faltenrock|38|rock|uni|33507f|||l:.8:.36:22|c
u_tuell|Tüllrock|46|rock|uni|f2a9c4|||l:.75:.62:26 lagen:f9d3e0|ve
u_lang|Langer Blumenrock|44|rock|streublumen|4a5a7a|f2c9a0|e2705a|l:1.4:.45:9|n
u_langfest|Bodenlanger Festrock|68|rock|uni|6b2a4a|||l:1.52:.55:11|ce
u_wickel|Wickelrock|36|rock|blaetter|d8a02c|7a4a2c|b8742c|l:1.05:.2:4|nh
u_jeansrock|Jeansrock|36|rock|jeans|54789f|34516f||l:.7:.16:3|f
u_stufen|Stufenrock|42|rock|tupfen|fbf3e2|e2705a||l:1.1:.42:10 lagen:f3d9c0|v
u_schuppen|Wellenschwanzrock|52|rock|schuppen|2f9a92|bfeade||l:1.45:.02:3|q
u_kachel|Flickenhose|40|lang|dreiecke|f3dca8|e2574c|3f8a8a||bv`,
struempfe:`t_weiss|Weiße Socken|8|.3||fbfbf7||||p
t_ringel|Ringelsocken|10|.4|quer|fbf3e2|e2574c|||v
t_bunt|Regenbogensocken|14|.5|regenbogen|ffffff||||b
t_punkt|Tupfensocken|10|.4|tupfen|f2c53d|ffffff|||v
t_dick|Wollsocken|14|.45|zopf|d8c8b0|a08a6a|||gw
t_schwarz|Schwarze Socken|8|.35||2c2c33||||ca
t_knie|Kniestrümpfe|14|.85||f7f4ea||||c
t_knieblau|Gestreifte Kniestrümpfe|16|.85|fein|33507f|fbf3e2|||pf
t_herz|Herzchensocken|12|.45|herzen|fdeef0|e0386a|||v
t_strumpf|Dunkle Strumpfhose|18|1.5||3a3540||||cw
t_strumpfrot|Rote Strumpfhose|18|1.5||b8323c||||vw
t_strumpfringel|Ringelstrumpfhose|20|1.5|quer|4f3a6a|e8c86a|||vqw
t_strumpfstern|Sternenstrumpfhose|20|1.5|sterne|2f3a5f|f7dc86|ffffff||ve
t_stulpen|Tanzstulpen|15|-.7|rippe|e07a98|a84a68|||pbw`,
schuhe:`s_turn|Turnschuhe Weiß|34|turn||fbfbf7|3f8fe0|||p
s_turnrot|Turnschuhe Rakete|36|turn||d2432b|fbfbf7|||pf
s_turnschwarz|Nachtläufer|36|turn||2c2c33|d8f03c|||p
s_hoch|Hohe Leinenschuhe|38|hoch||3f7a9a|fbfbf7|||f
s_hochgelb|Hohe Sonnenschuhe|38|hoch||f2c53d|fbfbf7|||bv
s_halb|Halbschuhe Braun|44|halb||7a4a2a|3a2418|||ca
s_lack|Lackschuhe|52|halb||222026|111014||glanz|ce
s_schlupf|Schlupfschuhe|30|schlupf||b8a07a|e8dcc0|||g
s_ballerina|Ballerinas Rosa|32|ballerina||eaa0b4|d87a96|||vce
s_ballerinagold|Goldballerinas|46|ballerina||e2b84a|c89a30||glanz|e
s_sandale|Riemensandalen|28|sandale||8a5a34|c9a06a|||hn
s_sandaleblau|Strandlatschen|14|latsche||35a3c9|fbfbf7|||h
s_gummi|Gelbe Gummistiefel|32|stiefel:.62||f2c230|fbfbf7||glanz|r
s_gummipunkt|Tupfen-Gummistiefel|36|stiefel:.62|tupfen|3f8f8a|fbf3e2|||rv
s_gummifrosch|Froschstiefel|40|stiefel:.55||6fae3f|fbfbf7||frosch glanz|rq
s_stiefel|Schnürstiefel|54|stiefel:.5||6b4226|3a2418||schnur|nw
s_stiefelschwarz|Schwere Stiefel|58|stiefel:.6||26252b|15151a||schnur|fw
s_winter|Fellstiefel|60|stiefel:.6||a87a4a|f4ead6||fell|gw
s_reit|Hohe Lederstiefel|66|stiefel:.95||5a3422|2e1a10|||cn
s_puschel|Puschelpantoffeln|20|pantoffel||f2b8c8|ffffff||puschel|gz
s_pantoffel|Karopantoffeln|18|pantoffel|karo|7a3a3a|e8d0a0|2f3038||gz
s_hase|Hasenpantoffeln|26|pantoffel||f4f0ea|f2a9bd||hase|gzv
s_brot|Brotpantoffeln|28|pantoffel||c98a4a|f3dca8||brot|qz
s_clog|Gartenclogs|22|clog||5fae8a|3f8a6a|||na
s_holz|Holzschuhe|26|clog|holz|d8a868|b8844a|||n
s_flosse|Schwimmflossen|30|flosse||2f8fb8|1f6f98|||qh
s_ente|Entenfüße|34|flosse||f0852a|c8641a||ente|q
s_roll|Hüpfschuhe mit Federn|48|feder||e2574c|9aa0aa|||qp`,
brille:`b_sonne|Dunkle Sonnenbrille|28|eckig||222026|15151b|||hf
b_sonnerund|Runde Sonnenbrille|28|rund||c89a3c|3a2a1a|||hf
b_rund|Dünne runde Brille|24|rundfein||b8945a||||c
b_oval|Ovale Brille|24|oval||5a3a6a||||c
b_dick|Dicke Hornbrille|26|dick||3a2a22||||cq
b_rot|Rote Brille|26|eckig||c8323c||||vf
b_herz|Herzbrille|32|herz||e0386a|f07a98|||vbh
b_stern|Sternenbrille|34|stern||f2b82c|fbe08a|||ebv
b_blume|Blütenbrille|34|blume||f28aa4|f7dc86|||vn
b_sechs|Sechseckbrille|28|sechs||2f3038||||c
b_riesig|Riesenbrille|30|riesig||e8a03c||||q
b_schmal|Lesebrille|20|halb||8a5a34||||ca
b_monokel|Monokel|36|monokel||e2b84a||||cq
b_tauch|Taucherbrille|32|tauch||2f8fb8|8fd0ea|||hpq
b_ski|Schneebrille|36|ski||e2574c|f2a03a|||pw
b_klappe|Augenklappe|18|klappe||2a262c||||fq
b_nase|Brille mit Knollennase|24|nase||2f3038|f28a6a|||qe`,
schal:`c_rot|Roter Schal|22|schal|rippe|c8323c|8a1f2a|||gw
c_ringel|Langer Ringelschal|28|schallang|quer|3f6a8a|f3dca8|||gwv
c_grob|Dicker Strickschal|28|schal|zopf|e8dcc0|a8946a|||gw
c_karo|Karoschal|30|schal|karo|b8443c|2f3038|f4ead0||cw
c_tuch|Halstuch Rot|14|tuch|punkte|d2432b|ffffff|||nf
c_tuchblau|Halstuch Wellen|14|tuch|wellen|3f8fb0|ffffff|||n
c_seide|Seidentuch|32|tuch|streublumen|f7e0c8|c8649a|7fae8a||c
c_fliege|Rote Fliege|18|fliege||c8323c||||ce
c_fliegepunkt|Tupfenfliege|20|fliege|punkte|2f3a66|ffffff|||cv
c_fliegeriesig|Riesenfliege|26|fliegegross|tupfen|f2c53d|e2574c|||q
c_krawatte|Blaue Krawatte|24|krawatte|laengs|33507f|6f93c0|||ca
c_krawattefisch|Fischkrawatte|28|krawatte|fische|7fb3bd|f08a3c|ffffff||qa
c_laetz|Spaghettilätzchen|12|laetz||fbfbf7|c8402c|||q
c_blumen|Blütenkette|24|blumen||f28aa4|f7dc56|||bhe
c_spaghetti|Nudelschal|22|schal|wellen|f2dc8a|d8b04a|||qw`,
hand:`a_wolle|Wollhandschuhe|16|kurz|rippe|3f6a8a|28465e|||gw
a_faeust|Fäustlinge Rot|18|faust|streublumen|b8323c|ffffff|||gwv
a_faeustfell|Fellfäustlinge|22|faust|fell|b8946a|7a5a38|||gw
a_leder|Lederhandschuhe|28|kurz||5a3422||||cw
a_weiss|Weiße Handschuhe|24|lang||fbfbf8||||ce
a_garten|Gartenhandschuhe|14|kurz|tupfen|7fae5a|fbf3e2|||na
a_ofen|Topflappenhände|16|faust|vichy|fbfbf8|d2432b|||aq
a_spuel|Spülhandschuhe|10|lang||f2c53d||||aq
a_pfote|Pfotenhandschuhe|26|faust|fell|8a6a4a|5a4028||pfote|qgw`,
tasche:`r_schul|Bunter Rucksack|36|rucksack||e2574c|f2c53d|||v
r_wander|Wanderrucksack|48|rucksack||5a7a4a|8a5a34||rolle|n
r_klein|Mini-Rucksack|28|ruckklein||f2b8c8|d87a96|||v
r_schildkroete|Schildkrötenrucksack|44|panzer||6fae5a|3f7a3c|||q
r_fluegel|Libellenflügel|52|fluegel||bfe6f2|7fb3d8|||qev
r_fluegelblatt|Blattflügel|50|fluegel||8cc06a|4f8f45|||qnv
r_rakete|Pappdüsen|46|duesen||c8ced6|e2574c|||qp
r_umhaenge|Umhängetasche|34|umhaenge||8a5a34|5f3a20|||nc
r_post|Zustelltasche|36|umhaenge||e8b02c|2f3a66|||a
r_hand|Handtasche|38|hand||b83042|e2b84a|||c
r_handschwarz|Abendtasche|42|hand||2a262c|e2b84a|||ce
r_korb|Weidenkorb|26|korb||c9a06a|8a5a34|||n
r_bauch|Bauchtasche|24|bauch||35a3c9|f2c53d|||pf
r_gitarre|Gitarre auf dem Rücken|64|gitarre||c8823c|5a2f1a|||fc
r_kissen|Kopfkissen zum Mitnehmen|20|kissen||cfe2f4|ffffff|||gz
r_schirm|Schirm am Rücken|26|schirm||3f68c2|f7f4ea|||rc`,
schmuck:`x_kette|Goldkette|40|kette||e2b84a||||c
x_perlen|Perlenkette|46|perlen||fbf6ee||||ce
x_bunt|Bunte Holzperlen|18|perlen|bunt|e2574c|f2c53d|3f8fe0||vb
x_muschel|Muschelkette|22|muschel||fbeedd|e8b8a0|||nh
x_herz|Herzanhänger|34|anh:herz||e2b84a|e0386a|||v
x_stern|Sternanhänger|34|anh:stern||cfd4da|f7dc86|||v
x_schluessel|Schlüssel zu nichts|20|anh:schloss||b8945a|5a3a20|||fq
x_medaille|Medaille fürs Mitmachen|24|medaille||e2b84a|3f68c2|||pe
x_uhr|Armbanduhr|38|uhr||2f3038|fbfbf8|||ca
x_uhrbunt|Riesenarmbanduhr|30|uhrgross||f06a90|fbfbf8|||qf
x_reif|Drei Armreifen|28|reifen||e2b84a|d87a96|||bc
x_freund|Freundschaftsbänder|12|baender||e2574c|35a3c9|f2c53d||nv
x_ansteck|Anstecker Sonne|14|pin:sonne||f7c93e|fff3c8|||v
x_ansteckpilz|Anstecker Pilz|14|pin:pilz||d2432b|fbf3e2|||n
x_ansteckei|Anstecker Spiegelei|14|pin:ei||f5b01e|ffffff|||q
x_blume|Blume am Revers|16|blume||fbf3e2|f2c53d|||ce`,
hut:`kappe|Rote Kappe|26|kappe||d2432b|fbf3e2|||p
kappeblau|Kappe mit Welle|28|kappe||2f6fa8|fbfbf7||druck:moewe|pn
kapperueck|Kappe falsch herum|26|kappehinten||4a4f5a|d8f03c|||f
schirm|Sonnenblende|20|blende||fbfbf7|35a3c9|||ph
beanie|Graue Strickmütze|24|strick|rippe|8b8f9a|5f636e|||gw
bommel|Bommelmütze Rot|28|strick|rippe|c8323c|8a1f2a||bommel:fbf3e2|gwv
bommelblau|Eismütze|30|strick|streublumen|3f7fb0|ffffff|cfe8f4|bommel:ffffff|gw
ohrklappen|Ohrenklappenmütze|34|strick|zopf|a86a3a|6b3a1a||klappen bommel:f4ead6|wn
fell|Fellmütze|46|fell||8a6a4a|f4ead6|||w
schlafm|Zipfelmütze|18|zipfel|fein|a8c4e8|ffffff||bommel:ffffff|gzq
strohbreit|Breiter Sonnenhut|36|krempe:1.95||ecd49a|3f8a8a|||h
fischer|Anglerhut|28|fischer||7a8a5a|5a6a40|||nh
fischerbunt|Bunter Anglerhut|30|fischer|konfetti|fbf3e2|e2574c|3f8fe0||bf
filz|Filzhut|44|filz||5a4a42|2f2a2c|||c
filzgruen|Wanderhut mit Feder|46|filz||4f6a4a|2f4030||feder:e2574c|n
melone|Runder Schwarzer|48|melone||26252b|3a3a44|||c
westen|Weiter Weidehut|50|weide||b0804a|6b4226|||nf
regenhut|Regenhut|26|regenhut||f2c230|d8a41e|||r
barett|Barett|32|barett||b83042||||c
barettsenf|Malerbarett|32|barett||d8a02c||||c
kapitaen|Bootsführermütze|44|kapitaen||fbfbf7|2a3350|||ac
koch|Hohe Kochmütze|30|koch||fbfbf8||||a
schaffner|Schaffnermütze|38|schaffner||2f3a66|c8323c|||a
bauhelm|Weißer Bauhelm|38|bauhelm||f4f4ef|e2574c|||a
radhelm|Fahrradhelm|36|radhelm||35a3c9|2f3038|||p
feuer|Löschhelm|44|feuer||d2432b|e2b84a|||a
taucher|Taucherglocke|70|taucher||c89a4a|8fd0ea|||q
krone|Goldkrone|95|krone||e8b83a|c8323c|||ce
kroenchen|Blütenkrönchen|60|diadem||e2b84a|f28aa4|||ev
lorbeer|Blätterkranz|34|kranz:blatt||5f8f45|c9a24a|||ne
blumenkranz|Blumenkranz|32|kranz:blume||f28aa4|f7dc56|||nve
party|Partyhut|12|party|quer|f06a90|f7dc56||bommel:ffffff|e
partyblau|Tütenhut|10|party|sterne|3f68c2|f7dc86|ffffff||eq
stern|Spitzhut mit Sternen|52|spitz|sterne|3a2f66|f7dc86|cfd4f4||q
turban|Handtuchturban|16|turban||f4f1ea|cfe2f4|||gz
kopftuch|Kopftuch|18|kopftuch|punkte|d2432b|ffffff|||n
stirnband|Schweißband|14|stirn|quer|fbfbf7|e2574c|||p
stirnfeder|Stirnband mit Feder|24|stirn|zickzack|8a5a34|f2c53d||feder:3f8a8a|n
kopfhoerer|Kopfhörer|48|hoerer||2f3038|e2574c|||fp
hasen|Hasenohren|26|ohren:hase||f4f0ea|f2a9bd|||vq
katzen|Katzenohren|26|ohren:katze||3a3540|f2a9bd|||vq
baeren|Bärenohren|26|ohren:rund||8a5a34|d8b08a|||vg
fuechs|Fuchsohren|28|ohren:katze||d8703a|fbf3e2|||vn
maus|Mäuseohren|26|ohren:maus||9a9aa4|f2c4cc|||vq
hoerner|Kleine Hörner|28|ohren:horn||e8dcc0|b8a07a|||f
geweih|Astgeweih|34|ohren:ast||8a5a34|6b4226|||nw
fuehler|Wackelfühler|22|ohren:fuehler||f2c53d|e2574c|||q
schleifegross|Riesenschleife|30|schleife:1.5||e0386a||||v
schleifeblau|Blaue Schleife|22|schleife:.9|punkte|3f68c2|ffffff|||v
blueteohr|Blüte hinterm Ohr|14|bluete||f0587a|f7dc56|||hv
spangen|Bunte Haarspangen|10|spangen||e2574c|3f8fe0|f2c53d||v
reif|Samthaarreif|18|haarreif||3f2f55|e2b84a|||c
perlreif|Perlenreif|34|haarreif||fbf6ee|fbf6ee||perlen|ce
propeller|Propellerkappe|34|propeller||e2574c|3f8fe0|f2c53d||q
topfblume|Blumentopf|26|blumentopf||c8703a|6fae3f|f28aa4||qn
eimer|Sandeimer|18|eimer||35a3c9|f2c53d|||qh
nest|Vogelnest|32|nest||8a6a42|bfe0ea|||qn
fischhut|Fisch auf dem Kopf|30|fisch||7fa8c8|f7f4ea|||q
spiegelei|Spiegeleihut|24|spiegelei||fbfbf7|f5b01e|||q
tortehut|Tortenhut|36|torte||f7c0d0|fbf3e2|d2243f||qe
kaesehut|Käsehut|28|kaese||f5c23c|e0a424|||q
pilzhut|Pilzhut|34|pilz||d2432b|fbf3e2|||qn
kaktushut|Kaktushut|32|kaktus||5f9a4a|f28aa4|||q
wolkenhut|Eigene Wolke|38|wolke||ffffff|8fd0ea|||qr
turmhut|Leuchtturmhut|48|turm||e2574c|fbfbf7|||q
lampe|Lampenschirm|30|lampe||f3dca8|c8323c|||q
buch|Aufgeschlagenes Buch|22|buch||8a2f3a|fbf6e6|||qc
schirmhut|Regenschirmhut|34|schirmhut||e2574c|f7dc56|||rq
eishut|Umgefallenes Eis|26|eis||f28aa4|d99a4e|||qh
ente|Ente zum Aufsetzen|32|ente||f7d34a|f0852a|||q
topfkuchen|Kuchenhaube|24|gugel||c98a4a|fbf3e2|||q`,
};
const Schneider = (() => { // setzt Kleidungsstücke auf eine fertige Figur
  const { T, V, TAU, misch, klemm, stufe, rausch, hex, einmal, matt, saft, holz, krume, klar, kugel, walze, kiste, kegel, reif, dreh, rohr, form, viele, gruppe, netz, an } = Inhalte, { tuch, druck, mass, huelle, vorn, flicken, knoepfe, band, kragen, aermel, hosenbein, rock, huefte, uvHoch, ST, L } = Naeh, PI = Math.PI;
  const glanz = f => einmal('glanz' + f, () => new T.MeshPhysicalMaterial({ color:hex(f), roughness:.34, specularIntensity:.5, clearcoat:.35, clearcoatRoughness:.35, side:T.DoubleSide })), metall = f => M3.farbe(hex(f), .3, { metalness:.85 }), beid = f => M3.stoff(hex(f), { side:T.DoubleSide });
  const ex = i => i._ex ||= Object.fromEntries((i.zu || '').split(' ').filter(Boolean).map(z => { const [a, ...r] = z.split(':'); return [a, r]; }));
  const steif = (o, ...r) => { r.forEach(m => o.add(m)); return o; };
  /* ---------- Oberteile ---------- */
  function oben(P, k, i, M) {
    const R = P.teile.rumpf, l = k.look, E = ex(i), s = i.schnitt, mat = tuch(i.muster, i.f1, i.f2, i.f3), am = tuch(i.muster, i.f1, i.f2, i.f3, 2.4, 1.2), dick = s === 'pulli' || s === 'kapuzi' || E.weit; const H = M3.haut(l.haut);
    R.children[1].material = mat; if (i.muster !== 'uni') uvHoch(R.children[1]); R.children[2].material = am; const armlos = s === 'top' || s === 'traeger'; P.teile.arme.forEach(A => { A.children[0].material = armlos ? H : am; if (armlos) A.children[0].scale.set(.8, 1, .8); });
    if (armlos) { R.children[2].visible = false; const sch = netz(M3.flaeche((u, v) => { const w = (u - .5) * TAU, y = misch(1.79, 1.38, v), [rx, rz] = M.r(y); return V(Math.sin(w) * (rx + .006), L + y, Math.cos(w) * (rz + .006)); }, 48, 8, true), H); sch.userData.rumpf = true; R.add(sch); for (const x of [-1, 1]) { const q = M.S * .42 * x; R.add(rohr([vorn(M, q, 1.34, .02), vorn(M, q, 1.6, .02), V(q, L + 1.75, .02), V(q, L + 1.62, -M.r(1.6)[1] * .95), V(q, L + 1.36, -M.r(1.36)[1] - .0)], .04, mat, 24)); } }
    const lang = ['lang','pulli','rolli','kapuzi','hemd','kleidlang','anzug'].includes(s); if (lang) aermel(P, M, E.weit ? 4 : 2, am, dick ? .03 : 0); if (E.puff) aermel(P, M, 3, am);
    if (dick) R.add(huelle(M, 1.66, -.12, .045, mat), huelle(M, .02, -.2, .055, tuch('rippe', i.f1, i.f2 || i.f1, null, 7, 1)));
    else if (!E.rock && !E.latz && !E.hose && s !== 'traeger' && s !== 'kleid' && !armlos) R.add(huelle(M, .5, -.2, .025, mat, { weit:.02 }));
    if (s === 'rolli') kragen(R, M, 'roll', i.f1); if (s === 'pulli') kragen(R, M, 'bund', i.f1); if (s === 'kapuzi') kragen(R, M, 'kapuze', i.f1, 'f7f4ea');
    if (E.saum) { R.add(huelle(M, -.1, -.21, .034, ST(E.saum[0]))); P.teile.arme.forEach(A => { const q = reif(M.d + .057, .018, ST(E.saum[0]), 0, -.5, 0); A.add(q); }); }
    if (E.streif) R.add(...[-1, 1].map(x => band(M, [[x * M.S * .72, 1.5, .03],[x * M.B * .72, .9, .03],[x * M.B * .75, .3, .03],[x * M.B * .8, -.1, .04]], .035, ST(E.streif[0]))));
    if (E.rock) { rock(R, M, +E.rock[0], +E.rock[1], tuch(i.muster, i.f1, i.f2, i.f3, 7, 3, true), 9, .035, .34); if (E.lagen) E.lagen.forEach((f, n) => rock(R, M, +E.rock[0] * (.72 - n * .3) + .0, +E.rock[1] * (1.05 - n * .2) + .04, beid(f), 14, .05, .36)); }
    if (E.guertel) R.add(huelle(M, .42, .26, .05, ST(E.guertel[0]), { nv:2 }), an(kiste(.17, .15, .05, ST(E.guertel[0])), 0, L + .34, M.r(.34)[1] + .08));
    if (E.hose) hoseVon(P, k, { schnitt:s === 'lang' ? 'weit' : 'lang', muster:i.muster, f1:i.f1, f2:i.f2, f3:i.f3 }, M);
    if (E.latz) { const f = ST(E.latz[0]); R.add(huelle(M, .52, -.2, .04, f), flicken(M, 0, 1.0, .01, f)); const p = netz(M3.flaeche((u, v) => vorn(M, (u - .5) * M.B * 1.35, misch(1.28, .45, v), .04), 14, 10), f); p.userData.rumpf = true; R.add(p, flicken(M, 0, .82, .3, tuch('uni', dunkler(hex(E.latz[0]), .88)), .05)); for (const x of [-1, 1]) { R.add(rohr([vorn(M, x * M.B * .52, 1.24, .05), vorn(M, x * M.S * .52, 1.55, .05), V(x * M.S * .52, L + 1.76, -.02), V(x * M.S * .3, L + 1.4, -M.r(1.4)[1] - .03), V(0, L + .5, -M.r(.5)[1] - .04)], .05, f, 30)); const c = vorn(M, x * M.B * .52, 1.2, .075); R.add(kugel(.05, metall('e8c86a'), c.x, c.y, c.z, 1, 1, .5, 10)); } hoseVon(P, k, { schnitt:'lang', muster:'uni', f1:E.latz[0] }, M); }
    if (E.schuerze) { const f = beid(E.schuerze[0]), p = netz(M3.flaeche((u, v) => { const y = misch(1.3, -.75, v), b = misch(M.B * 1.05, M.B * 2, stufe(.2, .5, v)), q = vorn(M, (u - .5) * b, Math.max(-.2, y), .06 + v * .05); return V(q.x, L + y, q.z); }, 16, 20), f); p.userData.rumpf = true; R.add(p, huelle(M, .5, .4, .06, f, { nv:1 }), rohr([vorn(M, -.25, 1.28, .06), V(-.24, L + 1.74, .1), V(0, L + 1.84, -.22), V(.24, L + 1.74, .1), vorn(M, .25, 1.28, .06)], .025, f)); }
    if (E.weste) { const [m, a, b] = E.weste, f = tuch(m, a, b, null, 5, 2.4, true); R.add(huelle(M, 1.62, .02, .04, f, { spalt:m === 'rauten' ? .16 : .1 })); for (const x of [-1, 1]) R.add(band(M, [[x * .16, 1.62, .05],[x * .07, 1.2, .055],[x * .05, .6, .06],[x * .05, .05, .06]], .025, ST(b))); }
    if (E.band) for (const y of [.95, .5]) R.add(huelle(M, y + .06, y - .06, .055, einmal('reflex' + E.band[0], () => new T.MeshStandardMaterial({ color:hex(E.band[0]), roughness:.3, metalness:.4 })), { nv:1 }));
    if (E.hemd) { const [f, sch, art] = E.hemd, v = netz(M3.flaeche((u, w) => { const y = misch(1.74, .62, w), b = misch(.2, .015, w); return vorn(M, (u - .5) * 2 * b, y, .022); }, 8, 14), ST(f)); v.userData.rumpf = true; R.add(v); kragen(R, M, 'hemd', f); kragen(R, M, 'revers', dunkler(hex(i.f1), .85)); if (art === 'fliege') hals(P, k, { schnitt:'fliege', f1:sch }, M); else hals(P, k, { schnitt:'krawatte', f1:sch, kurz:true }, M); R.add(knoepfe(M, dunkler(hex(i.f1), .6), 2, .0, .05)); R.children.at(-1).position.y -= .74; aermel(P, M, 2, am, .02); }
    if (E.kragen) kragen(R, M, E.kragen[0], E.kragen[1]); if (E.knoepfe) R.add(knoepfe(M, E.knoepfe[0], 5, 0, dick ? .06 : .03)); if (E.knoepfe3) { const q = knoepfe(M, E.knoepfe3[0], 3); q.position.y = .1; q.scale.y = .92; R.add(q); }
    if (E.doppel) for (const x of [-.16, .16]) R.add(knoepfe(M, E.doppel[0], 4, x, .03)); if (E.reiss) R.add(band(M, [[0, 1.7, .025],[0, 1.2, .028],[0, .7, .03],[0, .1, .03]], .02, metall(E.reiss[0])));
    if (E.tasche) R.add(flicken(M, 0, .42, .56, ST(E.tasche[0]), dick ? .06 : .035)); if (E.tasche2) for (const x of [-1, 1]) R.add(flicken(M, x * M.S * .5, 1.18, .24, ST(E.tasche2[0]), .03));
    if (E.druck) R.add(flicken(M, 0, 1.1, .74, druck(...E.druck), dick ? .058 : .014)); if (s === 'kostuem') kostuem(P, k, i, M, E);
  }
  /* ---------- Selbst erfundene Kostüme: große Körperform samt Haube ---------- */
  function kostuem(P, k, i, M, E) {
    const R = P.teile.rumpf, bauch = (r, y, m, sx = 1, sy = 1, sz = .82) => { const q = kugel(r, m, 0, L + y, 0, sx, sy, sz, 40); R.add(q); return q; }, B = M.B, haube = gruppe(); aermel(P, M, 2, tuch(i.muster, i.f1, i.f2, i.f3, 2.4, 1.2), .02); const KO = P.kopfgruppe, km = Inhalte.kopfmass(k.look), W = Math.max(km.W, km.D) + .12; haube.position.set(0, km.H * .72, -.05);
    const st = (f, l) => R.add(viele(new T.ConeGeometry(.018, .14, 5), matt(f), l));
    ({ kaktus() { const m = tuch('laengs', i.f1, i.f2, null, 7, 1, true); bauch(B * 1.75, .72, m, 1, 1.32, .92); st('fbf3e2', Array.from({ length:44 }, (_, n) => { const y = -.8 + n / 27, w = n * 2.4, r = Math.sqrt(Math.max(0, 1 - y * y)) * B * 1.78; return [Math.sin(w) * r, L + .72 + y * B * 1.75 * 1.32, Math.cos(w) * r * .92, 1, PI / 2 * Math.cos(w), 0, -PI / 2 * Math.sin(w)]; })); haube.add(kugel(W * .9, m, 0, 0, 0, 1, .7, 1, 30), ...[0, 1, 2, 3, 4].map(n => kugel(.13, saft('f28aa4'), Math.cos(n * 1.257) * .14, W * .68, Math.sin(n * 1.257) * .14, 1, .5, 1, 10)), kugel(.09, saft('f7dc56'), 0, W * .72, 0)); },
      pilz() { bauch(B * 1.35, .55, krume('f3e6cc'), 1, 1.35, .9); hutbau(haube, { schnitt:'pilz', f1:'d2432b', f2:'fbf3e2' }, W * 1.35); haube.position.y += .02; }, kaese() { const q = kiste(B * 3, 1.75, B * 2, matt('f5c23c'), 0, L + .78, 0, .16); R.add(q); for (const [x, y, z, r] of [[-.4,.3,1,.17],[.3,.5,1,.13],[.1,-.35,1,.2],[-.5,-.4,1,.1],[.55,-.1,1,.12]]) R.add(kugel(r, matt('d99a24'), x * B * 1.6, L + .78 + y, B * z, 1, 1, .35, 14)); hutbau(haube, { schnitt:'kaese', f1:'f5c23c', f2:'d99a24' }, W); },
      wolke() { const m = einmal('wattew', () => new T.MeshStandardMaterial({ color:'#ffffff', roughness:1 })), q = viele(new T.IcosahedronGeometry(1, 2), m, Array.from({ length:26 }, (_, n) => { const y = 1 - (n + .5) / 13, w = n * 2.4, r = Math.sqrt(Math.max(0, 1 - y * y)); return [Math.cos(w) * r * B * 1.25, L + .72 + y * .85, Math.sin(w) * r * B * 1.05, .42 + rausch(n) * .16]; })); R.add(q); haube.add(viele(new T.IcosahedronGeometry(1, 2), m, Array.from({ length:12 }, (_, n) => [Math.cos(n * 2.4) * W * .66, .1 + rausch(n) * .25, Math.sin(n * 2.4) * W * .62 - .05, .3 + rausch(n + 4) * .1]))); for (let n = 0; n < 5; n++) R.add(kugel(.07, saft('8fd0ea'), -.5 + n * .25, L - .4 - (n % 2) * .2, .4, .8, 1.3, .8, 10)); },
      keks() { for (const z of [-1, 1]) { const q = walze(B * 2.15, B * 2.15, .24, krume(i.f1), 0, L + .8, z * (B * .92), 40); q.rotation.x = PI / 2; R.add(q); } R.add(viele(new T.SphereGeometry(.12, 9, 7), matt('4a2a1c'), Array.from({ length:15 }, (_, n) => { const w = n * 2.4, r = Math.sqrt(n / 15) * B * 1.85; return [Math.cos(w) * r, L + .8 + Math.sin(w) * r, B * .92 + .11, .8 + rausch(n) * .5]; }))); const h = walze(W * .75, W * .75, .16, krume(i.f1), 0, W * .5, 0, 30); h.rotation.z = .15; haube.add(h, ...[[.3,.1],[-.2,.3],[0,-.3],[-.4,-.1]].map(([x, z]) => kugel(.09, matt('4a2a1c'), x, W * .6 + x * .15, z, 1, 1, 1, 8))); },
      kuerbis() { for (let n = 0; n < 11; n++) { const w = n / 11 * TAU, q = kugel(B * 1.15, matt('ee8424'), Math.sin(w) * B * .8, L + .72, Math.cos(w) * B * .72, .62, 1.05, .62, 18); q.rotation.y = w; R.add(q); } haube.add(kegel(.2, .6, matt('5a7a34'), .05, W * .85, 0, 8), kugel(W * .82, matt('5a7a34'), 0, .05, -.02, 1, .62, 1, 24)); },
      teekanne() { const m = tuch(i.muster, i.f1, i.f2, i.f3, 6, 3, true); bauch(B * 1.8, .7, m, 1.05, 1.08, .92); const t = rohr([[B * 1.7, L + .5, 0],[B * 2.3, L + .7, 0],[B * 2.5, L + 1.25, 0],[B * 2.85, L + 1.4, 0]], .15, m, 24), h = reif(.42, .1, m, -B * 2.0, L + .75, 0, false); R.add(t, h); haube.add(kugel(W * .85, m, 0, 0, 0, 1, .55, 1, 30), kugel(.15, ST(i.f2), 0, W * .56, 0), reif(W * .84, .05, ST(i.f2), 0, .02, 0)); },
      regal() { const m = holz('8a5a34'), t = B * 1.05; R.add(kiste(B * 3.1, 2, .12, m, 0, L + .75, -t, .03), ...[-.18, .5, 1.18, 1.72].map(y => kiste(B * 3.1, .08, t * 2, m, 0, L + y, 0, .02)), ...[-1, 1].map(s => kiste(.09, 2, t * 2, m, s * B * 1.55, L + .76, 0, .02))); const F = ['e2574c','3f8fe0','f2c53d','6fae5a','8059b8','f4ead6','2f9e83']; for (const y of [-.12, .56, 1.24]) { let x = -B * 1.42, n = Math.round(y * 9 + 20); while (x < B * 1.4) { const b = .08 + rausch(n) * .09, h = .34 + rausch(n + 7) * (y > 1 ? .08 : .2); R.add(kiste(b, h, .4, matt(F[n % 7]), x + b / 2, L + y + h / 2 - .02, t - .24, .02)); x += b + .012; n += 3; } } hutbau(haube, { schnitt:'buch', f1:'8a2f3a', f2:'fbf6e6' }, W); },
      biene() { const m = tuch('breit', i.f1, i.f2, null, 3, 2.2, true); bauch(B * 1.55, .62, m, 1, 1.28, .95); R.add(kegel(.13, .4, matt('33302e'), 0, L + .2, -B * 1.7, 12)); R.children.at(-1).rotation.x = -PI / 2 - .4; ruecken(P, k, { schnitt:'fluegel', f1:'e6f4f8', f2:'b8d8e4' }, M, B * .75); hutbau(haube, { schnitt:'ohren:fuehler', f1:'33302e', f2:'f5c23c' }, W); }, koralle() { bauch(B * 1.4, .55, matt(i.f1), 1, 1.35, .9); const ast = (g, x, y, z, w, r, l, t) => { const e = [x + Math.sin(w) * l, y + Math.cos(w) * l * .95, z]; g.add(rohr([[x, y, z], [(x + e[0]) / 2 + .02, (y + e[1]) / 2, z + .02], e], r, matt(i.f1), 7), kugel(r * 1.15, matt('f7b0a0'), ...e, 1, 1, 1, 8)); if (t) for (const s of [-.6, .55]) ast(g, ...e, w + s, r * .75, l * .72, t - 1); }; for (const [x, w] of [[-B * 1.2, -.9], [B * 1.2, .9]]) ast(R, x, L + 1.1, -.1, w, .1, .42, 2); haube.add(kugel(W * .84, matt(i.f1), 0, 0, 0, 1, .6, 1, 24)); for (const w of [-.6, 0, .6]) ast(haube, Math.sin(w) * .3, W * .45, 0, w, .09, .38, 2); },
      paket() { R.add(kiste(B * 3.1, 1.85, B * 2.2, matt('cfa36a'), 0, L + .75, 0, .05), kiste(.22, 1.87, B * 2.22, matt('e8d2a4'), 0, L + .75, 0, .04), kiste(.62, .4, .02, matt('fbf8ee'), B * .8, L + 1.15, B * 1.1, .01), ...[0, 1, 2].map(n => kiste(.4 - n * .1, .035, .025, matt('6a6a70'), B * .8 - n * .05, L + 1.25 - n * .1, B * 1.11, .005))); haube.add(kiste(W * 1.7, .2, W * 1.6, matt('cfa36a'), 0, W * .5, 0, .04), kiste(.2, .21, W * 1.62, matt('e8d2a4'), 0, W * .5, 0, .03)); }, socke() { const m = tuch('quer', i.f1, i.f2, null, 1, 3.2, true); bauch(B * 1.45, .62, m, 1, 1.42, .92); const q = kugel(.5, m, 0, L - .62, .42, .95, .62, 1.35, 24); R.add(q); haube.add(walze(W * .92, W * .96, .7, tuch('rippe', 'e2574c', 'c23a30', null, 8, 1), 0, .22, 0, 40)); const r = reif(W * .9, .08, ST('e2574c'), 0, .57, 0); haube.add(r); },
    })[Object.keys(E).find(n => n !== 'kragen')]?.(); if (!k.hut) KO.add(haube);
  }
  /* ---------- Jacken ---------- */
  function jacke(P, k, i, M) {
    const R = P.teile.rumpf, E = ex(i), s = i.schnitt, ab = E.wulst ? .13 : .085, m = E.klar ? klar(i.f1, .38) : E.glatt ? glanz(i.f1) : tuch(i.muster, i.f1, i.f2, i.f3, 5, 2.4, true), am = E.klar || E.glatt ? m : tuch(i.muster, i.f1, i.f2, i.f3, 2.4, 1.2), rand = E.fellrand ? tuch('fell', E.fellrand[0], 'd8ceb4') : null;
    if (s === 'umhang' || s === 'poncho') { const po = s === 'poncho', y0 = 1.76, y1 = po ? .12 : -1.25; const q = netz(M3.flaeche((u, v) => { const w = po ? (u - .5) * TAU : misch(1.05, TAU - 1.05, u), r = v < .14 ? misch(.26, M.S + .16, Math.sin(v / .14 * PI / 2)) : M.S + .16 + (v - .14) * (po ? .42 : .55), f = Math.sin(w * 9) * .05 * v, y = v < .14 ? misch(y0, y0 - .2, v / .14) : misch(y0 - .2, y1, (v - .14) / .86) + (po ? Math.abs(Math.sin(w)) * .16 * v : 0); return V(Math.sin(w) * (r + f), L + y, Math.cos(w) * (r * .78 + f) + (po ? 0 : -.05)); }, 80, 22, po), m); q.userData.rumpf = false; R.add(q); if (!po) { kragen(R, M, 'bund', i.f1); R.add(kugel(.09, metall('e2b84a'), 0, L + 1.68, .33, 1, 1, .5, 12)); } else P.teile.arme.forEach(A => { A.userData.poncho = true; }); if (E.kapuze) kragen(R, M, 'kapuze', i.f1, i.f2 || 'ffffff'); return; }
    const lang = s === 'mantel' ? -.95 : -.18, sp = s === 'mantel' && E.knopf && (E.glatt || E.klar || E.kapuze) ? .03 : s === 'weitjacke' ? .2 : .34;
    R.add(huelle(M, 1.7, lang, ab, m, { spalt:sp, weit:s === 'mantel' ? .16 : .02, ab:.4, nv:s === 'mantel' ? 18 : 12 })); for (const x of [-1, 1]) { const p = []; for (let y = 1.7; y >= lang - .01; y -= .2) { const [rx, rz] = M.r(Math.max(-.3, y)), f = (s === 'mantel' ? .16 : .02) * stufe(.4, lang, y); p.push([x * Math.sin(sp) * (rx + ab + f), L + y, Math.cos(sp) * (rz + ab + f * .92)]); } R.add(rohr(p, E.fellrand ? .08 : .024, rand || (E.klar ? m : ST(dunkler(hex(i.f1), .8))), 30)); }
    if (E.wulst) for (let y = 1.42; y > -.1; y -= .27) { const [rx, rz] = M.r(y), p = []; for (let n = 0; n <= 30; n++) { const w = misch(sp + .05, TAU - sp - .05, n / 30); p.push([Math.sin(w) * (rx + ab), L + y, Math.cos(w) * (rz + ab)]); } R.add(rohr(p, .1, glanz(i.f1), 44)); }
    if (s !== 'weste') { aermel(P, M, s === 'weitjacke' ? 4 : 2, E.wulst ? glanz(i.f1) : am, E.wulst ? .075 : .045); if (E.wulst) P.teile.arme.forEach(A => { for (const y of [-.05, -.3, -.52]) A.add(reif(M.d + .09, .07, glanz(i.f1), 0, y, 0)); for (const y of [-.1, -.36, -.58]) A.unter.add(reif(M.d + .08, .065, glanz(i.f1), 0, y, 0)); }); if (rand) P.teile.arme.forEach(A => A.unter.add(reif(M.d + .08, .07, rand, 0, -.66, 0))); }
    if (E.kragen) kragen(R, M, E.kragen[0] === 'revers' ? 'hemd' : E.kragen[0], E.kragen[1] || dunkler(hex(i.f1), .9)); if (E.kapuze) kragen(R, M, 'kapuze', i.f1, 'ffffff'); if (E.knopf) R.add(knoepfe(M, E.knopf[0], s === 'mantel' ? 5 : 4, Math.sin(sp) * M.B + .05, ab + .03)); if (E.streif) P.teile.arme.forEach((A, n) => { const x = n ? 1 : -1; A.add(kiste(.02, .6, .08, ST(E.streif[0]), x * (M.d + .115), -.24, 0, .01)); A.unter.add(kiste(.02, .66, .08, ST(E.streif[0]), x * (M.d + .1), -.3, 0, .01)); });
  }
  /* ---------- Unten ---------- */
  function hoseWeg(P) { const R = P.teile.rumpf; R.userData.hose?.forEach(m => M3.weg(m)); R.userData.hose = []; P.teile.beine.forEach(b => { b.userData.hose?.forEach(m => M3.weg(m)); b.userData.hose = []; }); }
  function hoseVon(P, k, i, M) {
    hoseWeg(P); const R = P.teile.rumpf, E = i.zu ? ex(i) : {}, s = i.schnitt, m = tuch(i.muster, i.f1, i.f2, i.f3, 2.6, 2.4), g = tuch(i.muster, i.f1, i.f2, i.f3, 5, .8), n0 = R.children.length, v = P.teile.beine.map(b => b.children.length);
    if (s === 'rock') { const [l, w, f] = E.l; rock(R, M, +l + .14, +w, tuch(i.muster, i.f1, i.f2, i.f3, 7, 2.2, true), +f, +f > 12 ? .055 : .035); E.lagen?.forEach((c, n) => rock(R, M, (+l + .14) * (.68 - n * .3), +w * .9 + .05, beid(c), 14, .05, .16)); R.add(huelle(M, .2, .08, .05, ST(dunkler(hex(i.f1), .85)), { nv:1 })); }
    else { huefte(R, M, g); const B = { lang:[1, .1, .07], weit:[1, .13, .14], schlag:[1, .08, .2], kurz:[.5, .11, .14], drei:[.76, .1, .1], leg:[1.02, .025, .02], jogging:[.98, .12, .06], pluder:[.94, .2, .05] }[s] || [1, .1, .07]; hosenbein(P, M, ...B, m, (b, x, h) => { if (s === 'schlag') { const q = netz(new T.CylinderGeometry(M.bd + .09, M.bd + .24, .62, 22, 1, true), tuch(i.muster, i.f1, i.f2, i.f3, 2.6, 1, true), 0, -h + .28, 0); b.add(q); } if (s === 'jogging' || s === 'pluder') b.add(reif(M.bd + .06, .05, ST(dunkler(hex(i.f1), .85)), 0, -h + .02, 0)); if (s === 'pluder') b.add(kugel(M.bd + .2, m, 0, -h * .55, 0, 1, 1.9, 1, 20)); if (E.umschlag) b.add(netz(new T.CylinderGeometry(M.bd + .165, M.bd + .165, .13, 22), ST(dunkler(hex(i.f1), 1.25)), 0, -h + .06, 0)); if (E.streif) b.add(kiste(.02, h - .1, .08, ST(E.streif[0]), x * (M.bd + .12), -h / 2, 0, .01)); if (E.cargo) b.add(kiste(.08, .34, .3, ST(dunkler(hex(i.f1), .88)), x * (M.bd + .1), -.82, 0, .03), kiste(.1, .09, .32, ST(dunkler(hex(i.f1), .8)), x * (M.bd + .1), -.67, 0, .02)); if (E.loch) for (const y of [-.72, -1.02]) { const q = kugel(.11, M3.haut(k.look.haut), 0, y, M.bd + .045, 1.2, .5, .5, 12); b.add(q); } });
      if (E.tasche) for (const x of [-1, 1]) R.add(band(M, [[x * M.B * .55, .1, .06],[x * M.B * .75, -.02, .06],[x * M.B * .95, .02, .05]], .014, ST(i.f2 || dunkler(hex(i.f1), .7)))); R.add(huelle(M, .17, .07, .05, ST(dunkler(hex(i.f1), .82)), { nv:1 })); }
    R.userData.hose = R.children.slice(n0); P.teile.beine.forEach((b, n) => { b.userData.hose = b.children.slice(v[n]); });
  }
  function struempfe(P, k, i, M) { const h = +i.schnitt, m = i.muster ? tuch(i.muster, i.f1, i.f2, i.f3, 2, 1.2) : ST(i.f1), dick = i.muster === 'zopf' ? .035 : .02; P.teile.beine.forEach(b => { if (k.look.unten && !k.look.an?.unten && b.userData.hose?.length) M3.weg(b.userData.hose.pop()); const [y1, y2] = h < 0 ? [-L + .75, -L + .28] : h > 1.4 ? [-.05, -L + .12] : [-L + .12 + h, -L + .12]; b.add(netz(new T.CylinderGeometry(M.bd + dick, M.bd + dick, y1 - y2, 20), m, 0, (y1 + y2) / 2, 0)); if (h > 0 && h < 1.4) b.add(reif(M.bd + dick, .022, m, 0, y1, 0)); }); }
  function schuhe(P, k, i, M) {
    const [art, hoch] = i.schnitt.split(':'), E = ex(i), c = -L, m = i.muster === 'holz' ? holz(i.f1) : i.muster ? tuch(i.muster, i.f1, i.f2, i.f3, 2, 1) : E.glanz ? glanz(i.f1) : M3.farbe(hex(i.f1), .8), z2 = E.glanz ? glanz(i.f2) : M3.farbe(hex(i.f2 || i.f1), .8), sohle = (f, h = .09, b = .5, t = .8) => kiste(b, h, t, M3.farbe(hex(f), .85), 0, c + h / 2, .1, .04);
    P.teile.beine.forEach((b, n) => { const x = n ? 1 : -1; b.userData.schuh?.forEach(q => M3.weg(q)); const v = b.children.length, leib = (sy = .62, y = .15) => kugel(.29, m, 0, c + y + .015, .1, .87, sy * 1.03, 1.32, 20);
      ({ turn() { b.add(leib(), sohle('f2f0ea', .11), kiste(.04, .1, .36, z2, x * .195, c + .18, .06, .02), walze(M.bd + .035, M.bd + .05, .1, m, 0, c + .3, -.02, 18)); for (const q of [0, 1, 2]) b.add(kiste(.2, .022, .03, M3.farbe('#ffffff', .8), 0, c + .285 - q * .03, .13 + q * .08, .01)); }, hoch() { b.add(leib(), sohle('fbfbf7', .12), walze(M.bd + .05, M.bd + .055, .34, m, 0, c + .38, -.02, 20), kugel(.1, z2, 0, c + .13, .42, 1.6, .6, .7, 12)); for (const q of [0, 1, 2, 3]) b.add(kiste(.17, .022, .03, z2, 0, c + .28 + q * .08, M.bd + .035, .01)); }, halb() { b.add(leib(.54, .14), sohle(i.f2, .1), kiste(.38, .1, .22, M3.farbe(hex(i.f2), .8), 0, c + .06, -.18, .03), kugel(.06, z2, 0, c + .26, .18, 1.6, .4, 1, 10)); }, schlupf() { b.add(leib(.5, .13), sohle('f2ead8', .08), kugel(.13, z2, 0, c + .24, .12, 1.1, .35, 1, 12)); }, ballerina() { b.add(kugel(.24, m, 0, c + .1, .12, .8, .42, 1.5, 20), sohle(i.f2, .05, .36, .72), kugel(.045, z2, 0, c + .2, .3, 1.5, .8, .8, 8)); },
        sandale() { b.add(sohle(i.f2, .08), kugel(.2, M3.haut(k.look.haut), 0, c + .12, .12, .8, .4, 1.55, 14)); for (const q of [.0, .28]) b.add(rohr([[-.18, c + .09, q],[-.1, c + .23 - q * .2, q],[.1, c + .23 - q * .2, q],[.18, c + .09, q]], .035, m, 12)); b.add(reif(M.bd + .02, .03, m, 0, c + .3, 0)); }, latsche() { b.add(sohle(i.f2, .1), kugel(.2, M3.haut(k.look.haut), 0, c + .14, .12, .8, .4, 1.55, 14)); for (const x2 of [-1, 1]) b.add(rohr([[x2 * .18, c + .11, .04],[x2 * .1, c + .23, .18],[0, c + .19, .32]], .03, m, 8)); },
        stiefel() { const h = +hoch; b.add(leib(.66, .16), sohle(E.glanz || i.muster ? 'fbfbf7' : i.f2, .11), walze(M.bd + .15, M.bd + .125, h, m, 0, c + .22 + h / 2, -.01, 24)); if (E.fell) b.add(reif(M.bd + .14, .08, tuch('fell', i.f2, 'cfc0a4'), 0, c + .24 + h, 0)); else b.add(reif(M.bd + .15, .024, z2, 0, c + .22 + h, 0)); if (E.schnur) for (let q = 0; q < h * 9; q++) b.add(kiste(.16, .022, .03, z2, 0, c + .3 + q * .1, M.bd + .14, .01)); if (E.frosch) for (const s of [-1, 1]) b.add(kugel(.09, m, s * .1, c + .34, .3), kugel(.05, M3.farbe('#ffffff', .3), s * .1, c + .37, .37), kugel(.025, M3.farbe('#222222', .3), s * .1, c + .375, .415)); },
        pantoffel() { b.add(kugel(.26, m, 0, c + .13, .16, .92, .56, 1.42, 20), sohle('8a6a4a', .06, .42, .76)); if (E.puschel) b.add(kugel(.12, tuch('fell', i.f2, 'e8dfe4'), 0, c + .28, .34, 1, 1, 1, 12)); if (E.hase) for (const s of [-1, 1]) b.add(kugel(.07, m, s * .08, c + .36, .16, .7, 2.4, .5, 10), kugel(.025, M3.farbe('#2a2228', .4), s * .08, c + .22, .47)); if (E.hase) b.add(kugel(.035, saft(i.f2), 0, c + .17, .53)); if (E.brot) for (const q of [-.05, .15, .33]) b.add(rohr([[-.14, c + .24 - q * .1, q],[0, c + .3 - q * .16, q + .04],[.14, c + .24 - q * .1, q + .08]], .022, krume(i.f2), 8)); }, clog() { b.add(kugel(.27, m, 0, c + .14, .13, .86, .62, 1.52, 20), sohle(i.muster === 'holz' ? 'b8844a' : i.f2, .1), reif(M.bd + .06, .035, m, 0, c + .25, -.02)); if (i.muster !== 'holz') for (const [a, q] of [[-.07,.3],[.07,.3],[0,.38],[-.1,.2],[.1,.2]]) b.add(kugel(.022, z2, a, c + .29 - (q - .2) * .35, q + .02, 1, .5, 1, 6)); }, flosse() { const f = form(s => { s.moveTo(-.16, -.2); s.lineTo(-.4, .85); s.quadraticCurveTo(-.2, .78, -.13, .92); s.quadraticCurveTo(0, .8, .13, .92); s.quadraticCurveTo(.2, .78, .4, .85); s.lineTo(.16, -.2); s.closePath(); }, .05, m); f.rotation.x = PI / 2; f.position.set(0, c + .09, .1); b.add(f, kugel(.22, m, 0, c + .13, .08, .9, .55, 1.4, 16)); if (!E.ente) for (const s of [-1, 0, 1]) b.add(rohr([[s * .08, c + .11, .2],[s * .25, c + .1, .9]], .018, z2, 4)); }, feder() { b.add(leib(.6, .34), kiste(.4, .08, .76, M3.farbe('#f2f0ea', .8), 0, c + .24, .1, .03)); for (const z of [-.12, .28]) b.add(rohr(Array.from({ length:25 }, (_, q) => [Math.cos(q * 1.05) * .1, c + .02 + q * .0085, z + Math.sin(q * 1.05) * .1]), .016, metall(i.f2), 60)); } })[art]?.(); b.userData.schuh = b.children.slice(v); });
  }
  function hand(P, k, i, M) { const m = tuch(i.muster, i.f1, i.f2, i.f3, 1.6, 1.2), E = ex(i), s = i.schnitt; P.teile.arme.forEach((A, n) => { const x = n ? 1 : -1, U = A.unter, g = s === 'faust' ? 1.34 : 1.14; U.add(kugel(.225 * (s === 'faust' ? 1.2 : 1.09), m, 0, -.82, .02, .82, 1.04, .95, 16), kugel(.09 * (s === 'faust' ? 1.3 : 1.12), m, -x * .1, -.74, .17, .88, 1.48, .95, 10), netz(new T.CylinderGeometry(M.d + (s === 'lang' ? .055 : .04), M.d + .03, s === 'lang' ? .52 : .2, 16), m, 0, s === 'lang' ? -.44 : -.62, 0), reif(M.d + (s === 'lang' ? .06 : .05), .028, m, 0, s === 'lang' ? -.19 : -.53, 0)); if (E.pfote) for (const [y, z, r] of [[-.95,.2,.055],[-.88,.24,.05],[-.8,.24,.05]]) U.add(kugel(r, saft('e8a0a8'), -x * .06, y, z, .6, 1, 1, 8)); }); }
  /* ---------- Hals, Rücken, Schmuck ---------- */
  function hals(P, k, i, M) {
    const R = P.teile.rumpf, m = tuch(i.muster, i.f1, i.f2, i.f3, 6, 1), n = L + 1.8, s = i.schnitt, ab = P.userData.dick || 0, F = [.02 + ab, 1.62];
    const schleife = (g, y) => { const q = gruppe(...[-1, 1].map(x => kugel(.13 * g, m, x * .13 * g, 0, 0, 1, .72, .45, 14)), kugel(.055 * g, m, 0, 0, .03, 1, 1, 1, 10)); q.position.copy(vorn(M, 0, y, .07 + ab)); return q; };
    ({ schal() { R.add(reif(.36, .125, m, 0, n - .03, .02)); const e = kiste(.24, .95, .09, m, .2, L + 1.22, 0, .04); e.position.z = M.r(1.2)[1] + .1 + ab; e.rotation.set(-.08, .1, -.06); R.add(e, kiste(.25, .08, .1, m, .23, L + .75, M.r(.8)[1] + .12 + ab, .02)); }, schallang() { R.add(reif(.36, .115, m, 0, n - .03, .02)); for (const [x, l] of [[.2, 1.5], [-.16, 1.15]]) { const e = kiste(.24, l, .08, m, x, L + 1.6 - l / 2, 0, .04); e.position.z = M.r(1)[1] + .11 + ab; R.add(e); } }, tuch() { const q = netz(M3.flaeche((u, v) => { const a = (u - .5) * 2, y = misch(1.8, 1.8 - (1 - Math.abs(a)) * .52 - .08, v), w = a * 2.6; if (Math.abs(a) < .55) { const p = vorn(M, a * .62, y, .05 + ab); return V(p.x, L + y, Math.max(p.z, .2)); } return V(Math.sin(w) * .31, L + y, Math.cos(w) * .3); }, 40, 8), tuch(i.muster, i.f1, i.f2, i.f3, 4, 1.4, true)); R.add(q, reif(.3, .055, m, 0, n - .01, 0)); }, fliege() { R.add(schleife(1.05, 1.66)); }, fliegegross() { R.add(schleife(2.5, 1.55)); }, krawatte() { const p = netz(M3.flaeche((u, v) => { const b = v < .1 ? .06 : misch(.05, .13, v) * (v > .9 ? (1 - v) * 10 : 1); return vorn(M, (u - .5) * 2 * b, misch(1.68, i.kurz ? .72 : .5, v), .045 + ab); }, 6, 24), m); p.userData.rumpf = true; const q = vorn(M, 0, 1.66, .06 + ab); R.add(p, kugel(.075, m, q.x, q.y, q.z, 1, .9, .6, 12)); }, laetz() { const p = netz(M3.flaeche((u, v) => { const w = (u - .5) * 2, b = Math.sqrt(Math.max(0, 1 - (v * 1.8 - .8) ** 2)) * .5; return vorn(M, w * b, misch(1.74, .8, v), .05 + ab); }, 16, 14), beid(i.f1)); p.userData.rumpf = true; R.add(p, reif(.29, .03, ST(i.f1), 0, n, 0)); for (const [x, y, r] of [[-.12,1.2,.07],[.1,1.05,.09],[.2,1.35,.05],[-.2,.98,.04]]) { const q = vorn(M, x, y, .056 + ab); R.add(kugel(r, saft(i.f2), q.x, q.y, q.z, 1, 1, .15, 12)); } }, blumen() { for (let q = 0; q < 14; q++) { const w = q / 14 * TAU, y = 1.62 - Math.max(0, Math.cos(w)) * .42, p = Math.cos(w) > -.1 ? vorn(M, Math.sin(w) * .42, y, .08 + ab) : V(Math.sin(w) * .42, L + 1.72, Math.cos(w) * .32); R.add(bluete(.1, q % 2 ? i.f1 : i.f2, q % 2 ? i.f2 : 'ffffff', p)); } } })[s]?.();
  }
  function bluete(r, f, m, p) { const g = gruppe(viele(new T.SphereGeometry(1, 8, 6), saft(f), Array.from({ length:5 }, (_, q) => [Math.cos(q * 1.257) * r * .66, Math.sin(q * 1.257) * r * .66, 0, r * .52])), kugel(r * .4, saft(m), 0, 0, r * .3, 1, 1, .6, 8)); g.position.copy(p); g.lookAt(p.x * 3, p.y + .3, p.z * 3 + .01); return g; }
  function ruecken(P, k, i, M, plus = 0) {
    const R = P.teile.rumpf, s = i.schnitt, ab = (P.userData.dick || 0) + plus, z = -M.r(1)[1] - ab, m = M3.farbe(hex(i.f1), .85), n = M3.farbe(hex(i.f2 || i.f1), .8), gurte = f => { for (const x of [-1, 1]) R.add(rohr([V(x * M.S * .55, L + .55, z), V(x * M.S * .72, L + .6, 0), vorn(M, x * M.S * .6, .85, .05 + ab), vorn(M, x * M.S * .56, 1.4, .05 + ab), V(x * M.S * .56, L + 1.74 + ab * .5, 0), V(x * M.S * .5, L + 1.5, z)], .045, f, 30)); };
    ({ rucksack() { gurte(n); R.add(kiste(M.S * 1.75, 1.15, .55, m, 0, L + 1, z - .27, .16), kiste(M.S * 1.35, .5, .2, n, 0, L + .75, z - .6, .08), kiste(M.S * 1.7, .1, .57, n, 0, L + 1.42, z - .27, .04)); if (ex(i).rolle) { const q = walze(.18, .18, M.S * 1.9, ST('c8703a'), 0, L + 1.72, z - .28, 18); q.rotation.z = PI / 2; R.add(q); } }, ruckklein() { gurte(n); R.add(kiste(M.S * 1.2, .75, .38, m, 0, L + 1.15, z - .19, .14), kiste(M.S * .8, .3, .1, n, 0, L + 1, z - .4, .05), kugel(.06, metall('e2b84a'), 0, L + 1.32, z - .4)); }, panzer() { gurte(n); R.add(kugel(.72, m, 0, L + .95, z - .02, .95, 1.12, .62, 24), viele(new T.CylinderGeometry(.17, .2, .06, 6), n, [[0,0],[.33,.2],[-.33,.2],[.33,-.24],[-.33,-.24],[0,.45],[0,-.48]].map(([x, y]) => { const t = Math.sqrt(Math.max(.05, 1 - (x / .68) ** 2 - (y / .8) ** 2)); return [x, L + .95 + y, z - .02 - t * .45, 1, -PI / 2 + y * .7, 0, x * .9]; }))); }, fluegel() { const fm = klar(i.f1, .62), am = ST(i.f2); for (const x of [-1, 1]) for (const [y, g, w] of [[1.35, 1.5, .5], [.95, 1.05, -.35]]) { const f = form(q => { q.moveTo(0, 0); q.bezierCurveTo(g * .35, g * .5, g * .95, g * .45, g, .08); q.bezierCurveTo(g * .95, -g * .22, g * .35, -g * .15, 0, 0); }, .015, fm, .005), h = gruppe(f, rohr([[0,0,.02],[g * .5, g * .16, .02],[g * .95, .08, .02]], .018, am, 10), rohr([[0,0,.02],[g * .45, -.02, .02],[g * .8, -.04, .02]], .014, am, 10)); h.scale.x = x; h.position.set(x * .08, L + y, z - .06); h.rotation.set(0, x * .5, x * w); R.add(h); } }, duesen() { gurte(n); for (const x of [-1, 1]) R.add(walze(.2, .2, .95, m, x * .24, L + 1.05, z - .22, 22), kegel(.21, .35, n, x * .24, L + 1.7, z - .22, 22), walze(.13, .24, .2, n, x * .24, L + .48, z - .22, 20), kegel(.15, .5, matt('f7a83c'), x * .24, L + .16, z - .22, 12)); R.children.slice(-1); }, umhaenge() { const x = M.B * 1.35 + ab; R.add(rohr([V(x, L + .2, .1), vorn(M, M.S * .3, .8, .07 + ab), vorn(M, -M.S * .35, 1.45, .07 + ab), V(-M.S * .62, L + 1.76 + ab * .5, -.05), V(-M.S * .2, L + 1.2, z - .02), V(x, L + .2, -.12)], .045, n, 40), kiste(.3, .58, .72, m, x + .02, L - .04, .02, .1), kiste(.34, .34, .75, n, x + .02, L + .12, .02, .06)); }, hand() { const U = P.teile.arme[1].unter; U.add(kiste(.26, .44, .62, m, 0, -1.42, .02, .08), reif(.2, .028, n, 0, -1.16, .02, false), kugel(.05, metall(i.f2), .14, -1.28, .02)); U.children.at(-2).rotation.y = PI / 2; }, korb() { const U = P.teile.arme[1].unter, c = netz(new T.CylinderGeometry(.42, .32, .36, 22, 1, true), einmal('korb', () => { const q = tuch('schach', 'c9a06a', '9a7040', null, 6, 2, true); return q; }), 0, -1.38, .02); const h = reif(.36, .03, holz(i.f2), 0, -1.2, .02, false, PI); h.rotation.y = PI / 2; U.add(c, walze(.32, .32, .03, holz(i.f1), 0, -1.55, .02), h, kugel(.14, matt('d2432b'), .1, -1.22, .1), kugel(.14, matt('8cc43f'), -.12, -1.23, -.05), kugel(.13, matt('f2912a'), .05, -1.22, -.16)); }, bauch() { R.add(huelle(M, .3, .2, .06 + ab, n, { nv:1 })); const p = vorn(M, 0, .22, .12 + ab); R.add(kiste(.55, .3, .24, m, p.x, p.y, p.z, .09), kiste(.4, .03, .03, n, p.x, p.y + .04, p.z + .12, .01)); }, gitarre() { const g = gruppe(kugel(.42, m, 0, -.35, 0, 1, .95, .3, 24), kugel(.32, m, 0, .12, 0, 1, .9, .32, 22), kiste(.12, 1.1, .07, n, 0, .85, 0, .03), kiste(.2, .28, .08, n, 0, 1.5, 0, .04), walze(.13, .13, .02, matt('2a1a12'), 0, .02, -.105, 18)); g.children.at(-1).rotation.x = PI / 2; g.position.set(0, L + 1, z - .16); g.rotation.z = .55; R.add(g, rohr([V(-.6, L + 1.6, z - .1), V(-M.S * .6, L + 1.76, 0), vorn(M, 0, 1.1, .06 + ab), V(M.B * 1.05, L + .5, 0), V(.3, L + .6, z - .1)], .04, n, 30)); }, kissen() { R.add(kiste(1.15, .85, .36, tuch('streublumen', i.f1, i.f2, 'f2c53d', 2, 2), 0, L + 1, z - .2, .17)); gurte(ST('ffffff')); }, schirm() { const g = gruppe(kegel(.16, 1.3, ST(i.f1), 0, 0, 0, 10), walze(.025, .025, 1.9, holz('6b4426'), 0, .1, 0, 8), rohr([[0,1.02,0],[0,1.18,0],[.08,1.24,0],[.15,1.15,0]], .035, holz('6b4426'), 10)); g.children[0].rotation.x = PI; g.position.set(0, L + 1, z - .12); g.rotation.z = -.5; R.add(g); } })[s]?.();
  }
  function schmuck(P, k, i, M) {
    const R = P.teile.rumpf, [s, w] = i.schnitt.split(':'), ab = P.userData.dick || 0, kette = (tief, r, m) => { const p = []; for (let q = 0; q <= 24; q++) { const a = -PI * .5 + q / 24 * PI, x = Math.sin(a) * .3; p.push(vorn(M, x, 1.74 - Math.cos(a) * tief, .035 + ab)); } R.add(rohr(p, r, m, 40)); return vorn(M, 0, 1.74 - tief, .05 + ab); }, U = P.teile.arme[0].unter, U2 = P.teile.arme[1].unter;
    ({ kette() { kette(.42, .024, metall(i.f1)); }, perlen() { const l = [], F = [i.f1, i.f2 || i.f1, i.f3 || i.f1]; for (let q = 0; q <= 22; q++) { const a = -PI * .5 + q / 22 * PI, p = vorn(M, Math.sin(a) * .31, 1.76 - Math.cos(a) * .4, .05 + ab); l.push([p.x, p.y, p.z, i.muster ? .055 : .042, 0, 0, 0, F[q % 3]]); } R.add(viele(new T.SphereGeometry(1, 10, 8), M3.farbe('#ffffff', i.muster ? .7 : .25), l)); }, muschel() { const p = kette(.4, .014, ST('b8946a')); R.add(kugel(.1, matt(i.f1), p.x, p.y - .06, p.z, 1, 1, .45, 14)); for (const x of [-.14, .14]) { const q = vorn(M, x, 1.4, .05 + ab); R.add(kugel(.06, matt(i.f2), q.x, q.y, q.z, 1, 1, .5, 10)); } }, anh() { const p = kette(.5, .016, metall(i.f1)); const q = flach(w, i.f2, i.f1, .2); q.position.set(p.x, p.y - .08, p.z + .02); R.add(q); }, medaille() { for (const x of [-1, 1]) R.add(band(M, [[x * .2, 1.74, .04 + ab],[x * .1, 1.4, .045 + ab],[0, 1.08, .05 + ab]], .03, ST(i.f2))); const p = vorn(M, 0, .98, .06 + ab), q = walze(.15, .15, .04, metall(i.f1), p.x, p.y, p.z, 26); q.rotation.x = PI / 2; R.add(q, an(flach('stern', 'fff3c8', 'fff3c8', .14), p.x, p.y, p.z + .03)); }, uhr() { U.add(reif(M.d + .025, .03, M3.farbe(hex(i.f1), .7), 0, -.6, 0), kiste(.05, .13, .13, M3.farbe(hex(i.f2), .3), -(M.d + .035), -.6, 0, .03)); }, uhrgross() { U.add(reif(M.d + .04, .06, M3.farbe(hex(i.f1), .7), 0, -.52, 0), an(gruppe(walze(.2, .2, .08, M3.farbe(hex(i.f1), .6)), walze(.16, .16, .09, M3.farbe(hex(i.f2), .4)), kiste(.02, .1, .1, M3.farbe('#222222', .5), 0, .0, -.03, .005)), -(M.d + .07), -.52, 0)); U.children.at(-1).rotation.z = PI / 2; }, reifen() { for (const [y, f] of [[-.5, i.f1], [-.57, i.f2], [-.64, i.f1]]) U2.add(reif(M.d + .035, .018, metall(f), 0, y, 0)); }, baender() { for (const [y, f] of [[-.5, i.f1], [-.56, i.f2], [-.62, i.f3]]) U.add(reif(M.d + .02, .024, ST(f), 0, y, 0)); }, pin() { const p = vorn(M, M.S * .5, 1.35, .035 + ab), q = flach(w, i.f1, i.f2, .26); q.position.copy(p); q.rotation.y = .5; R.add(q); }, blume() { R.add(bluete(.13, i.f1, i.f2, vorn(M, M.S * .5, 1.36, .06 + ab))); } })[s]?.();
  }
  const flach = (w, f, g, r) => { const m = netz(new T.PlaneGeometry(r, r), druck(w, f, g)); m.castShadow = false; m.renderOrder = 2; const h = gruppe(m); h.userData.flach = true; return h; };
  /* ---------- Brillen ---------- */
  function brille(P, k, i, km) {
    const G = P.kopfgruppe, l = k.look, { ex:x0, ey:y0, r } = M3.gesichtsmass(l), z = km.vorn(x0, y0) + .11, R = r * 1.2 + .05, s = i.schnitt, m = M3.farbe(hex(i.f1), .35), dunkel = i.f2 && !['tauch','ski'].includes(s) ? klar(i.f2, .86) : klar('ffffff', .16), bx = Math.max(x0, R * 1.12 + .05), buegel = (y = y0 + .04) => { for (const q of [-1, 1]) G.add(rohr([[q * (bx + R * 1.05), y, z - .04],[q * (km.W + .08), y, .35],[q * (km.W + .06), .02, -.05]], .02, m, 14)); };
    const F = { eckig:q => { const w = R * 1.14, h = R * .84; q.moveTo(-w, h * .9); q.lineTo(w, h); q.quadraticCurveTo(w, -h * .9, w * .5, -h); q.lineTo(-w * .5, -h); q.quadraticCurveTo(-w, -h * .9, -w, h * .9); }, rund:q => q.absarc(0, 0, R, 0, TAU), oval:q => q.absellipse(0, 0, R * 1.18, R * .78, 0, TAU), herz:q => { const g = R * 1.15; q.moveTo(0, -g); q.bezierCurveTo(-g * 1.7, g * .1, -g * .8, g * 1.4, 0, g * .5); q.bezierCurveTo(g * .8, g * 1.4, g * 1.7, g * .1, 0, -g); }, stern:q => { for (let n = 0; n <= 10; n++) { const d = (n % 2 ? .62 : 1.45) * R, w = n * PI / 5; n ? q.lineTo(Math.sin(w) * d, Math.cos(w) * d) : q.moveTo(0, d); } }, blume:q => { for (let n = 0; n <= 60; n++) { const w = n / 60 * TAU, d = R * (1.02 + Math.abs(Math.sin(w * 2.5)) * .34); n ? q.lineTo(Math.cos(w) * d, Math.sin(w) * d) : q.moveTo(d, 0); } }, sechs:q => { for (let n = 0; n <= 6; n++) { const w = n * PI / 3; n ? q.lineTo(Math.cos(w) * R * 1.12, Math.sin(w) * R) : q.moveTo(R * 1.12, 0); } }, halb:q => { q.moveTo(-R * 1.1, 0); q.lineTo(R * 1.1, 0); q.absarc(0, 0, R * 1.1, 0, -PI, true); } }, glas = (f, x, dy, dick, g = 1, gl = dunkel) => { const sh = new T.Shape(); F[f](sh); const p = sh.getPoints(20).map(q => V(q.x * g, q.y * g, 0)), B = gruppe(netz(new T.TubeGeometry(new T.CatmullRomCurve3(p.slice(0, -1), true, 'catmullrom', .1), 90, dick, 8, true), m)), gm = netz(new T.ShapeGeometry(sh, 20), gl); gm.scale.setScalar(g); gm.castShadow = false; B.add(gm); B.position.set(x, y0 + dy, z); B.rotation.y = x * .3; G.add(B); }, steg = (d = .02) => { const q = bx - R; G.add(rohr([[-q, y0 + .03, z],[0, y0 + .07, z + .03],[q, y0 + .03, z]], d, m, 8)); };
    const paar = (f, d, g = 1) => { for (const q of [-1, 1]) glas(f, q * (f === 'stern' || f === 'blume' || f === 'herz' ? Math.max(bx, R * 1.4) : bx * (g > 1 ? 1.18 : 1)), 0, d, g); steg(d); buegel(); };
    if (F[s] && s !== 'halb') return paar(s, .024); ({ rundfein:() => paar('rund', .012), dick:() => paar('eckig', .045), riesig:() => paar('rund', .036, 1.45), halb() { for (const q of [-1, 1]) glas('halb', q * bx, -.1, .02); steg(.018); buegel(y0 - .08); }, monokel() { glas('rund', bx, 0, .022); G.add(rohr([[bx + R * .9, y0 - .1, z],[bx + .36, y0 - .5, z - .1],[km.W * .9, y0 - .95, .3]], .009, metall(i.f1), 14)); }, tauch() { const q = kiste(bx * 2 + R * 2.5, R * 2.7, .22, m, 0, y0 - .03, z - .02, .13), g = kiste(bx * 2 + R * 1.9, R * 2, .24, klar(i.f2, .5), 0, y0 - .02, z + .02, .1); G.add(q, g, reif(km.W + .1, .05, m, 0, y0 + .03, -.05)); G.children.at(-1).scale.y = 1.12; q.material = klar(i.f1, .95); }, ski() { const q = netz(M3.flaeche((u, v) => { const w = (u - .5) * 2.1, h = (v - .5) * R * 2.7; return V(Math.sin(w) * (km.W + .1), y0 - h, Math.cos(w) * (km.D + .16)); }, 30, 6), glanz(i.f2)); G.add(q, reif(km.W + .08, .07, ST(i.f1), 0, y0, 0)); G.children.at(-1).scale.y = 1.12; for (const e of [-1, 1]) G.add(rohr(Array.from({ length:9 }, (_, n) => { const w = (n / 8 - .5) * 2.1; return [Math.sin(w) * (km.W + .11), y0 + e * R * 1.35, Math.cos(w) * (km.D + .17)]; }), .035, m, 24)); }, klappe() { G.add(kugel(R * 1.25, ST(i.f1), bx, y0, z - .06, 1, 1.05, .32, 18), rohr([[-km.W * .75, .52, km.vorn(-km.W * .6, .5) - .02],[0, y0 + .32, km.vorn(0, y0 + .32, .02)],[bx, y0 + .1, z - .02],[km.W + .02, y0 - .18, .1]], .022, ST(i.f1), 20)); }, nase() { paar('rund', .032); G.add(kugel(.19, saft(i.f2), 0, M3.gesichtsmass(l).ny + .03, km.vorn(0, -.25) + .1, 1, .95, 1, 18)); for (const q of [-1, 1]) G.add(kugel(.13, tuch('fell', '4a3426', '2a1a12'), q * .12, -.42, km.vorn(.1, -.42) + .05, 1.3, .6, .6, 14)); } })[s]?.();
  }
  /* ---------- Hüte ---------- */
  function hutbau(X, i, R, km) {
    const [s, w] = i.schnitt.split(':'), E = i.zu ? ex(i) : {}, m = tuch(i.muster, i.f1, i.f2, i.f3, 5, 2), g2 = ST(i.f2 || i.f1), d2 = tuch(i.muster, i.f1, i.f2, i.f3, 5, 2, true), kup = (r, mt, h = 1, w2 = PI / 2) => { const q = netz(new T.SphereGeometry(r, 36, 18, 0, 7, 0, w2), mt); q.scale.y = h; return q; }, zyl = (a, b, h, mt, y = 0) => walze(a, b, h, mt, 0, y, 0, 40), ring = (r, d, mt, y = 0) => reif(r, d, mt, 0, y, 0), oben = R * .92, W = km ? km.W : R - .16, HO = km ? km.H * .5 : .45;
    const bommel = y => { if (E.bommel) X.add(kugel(.2, tuch('fell', E.bommel[0], 'd8d0c4'), 0, y, 0, 1, 1, 1, 16)); }, schirm = (z = 1, f = g2) => { const q = netz(new T.CylinderGeometry(R * .82, R * .82, .055, 36, 1, false, -PI / 2, PI), f, 0, .02, z * R * .55); if (z < 0) q.rotation.y = PI; q.rotation.x = z * .12; return q; }, krempe = (r, mt, y = 0, welle = 0, hoch = 0) => netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, q = misch(R * .96, r, v); return V(Math.sin(a) * q, y + Math.sin(a * 2 + 1.57) * welle * v + hoch * v * v, Math.cos(a) * q); }, 60, 6, true), mt), feder = (x, y, z, f, w2 = .4) => { const q = gruppe(kugel(.12, ST(f), 0, .32, 0, .8, 2.9, .3, 14), rohr([[0,0,0],[0,.62,0]], .012, matt('fbf3e2'), 4)); q.position.set(x, y, z); q.rotation.set(-.3, 0, w2); return q; }, blatt = (x, y, z, f, r, g = .16) => { const q = kugel(g, matt(f), x, y, z, 1.2, .4, .6, 10); q.rotation.y = r; return q; };
    ({ kappe() { X.add(kup(R, m, .92), kugel(.06, g2, 0, oben, 0), schirm(1)); if (E.druck) { const q = flach(E.druck[0], i.f2, i.f1, .5); q.position.set(0, .42, R * .93); q.rotation.x = -.42; X.add(q); } }, kappehinten() { X.add(kup(R, m, .92), kugel(.06, g2, 0, oben, 0), schirm(-1)); }, blende() { X.add(ring(R, .06, m, .05), schirm(1, klar(i.f2, .7))); }, strick() { X.add(kup(R * 1.02, m, 1.05), netz(new T.CylinderGeometry(R * 1.06, R * 1.06, .3, 40, 1), tuch('rippe', i.f1, i.f2, null, 9, 1), 0, .08, 0)); if (E.klappen) for (const x of [-1, 1]) X.add(kugel(.3, m, x * R * .97, -.32, .02, .35, 1.25, .95, 16), rohr([[x * R * .98, -.62, .02],[x * R * .95, -1.05, .1]], .035, g2, 6)); bommel(R * 1.12); }, fell() { X.add(kup(R * 1.02, tuch('uni', i.f1), .85), netz(new T.CylinderGeometry(R * 1.14, R * 1.1, .5, 40), tuch('fell', i.f2, 'b8a88c', null, 7, 1), 0, .12, 0)); for (const x of [-1, 1]) X.add(kugel(.32, tuch('fell', i.f2, 'b8a88c'), x * R * .98, -.3, 0, .4, 1.3, 1, 16)); }, zipfel() { X.add(ring(R * 1.0, .1, g2, .06)); const p = Array.from({ length:9 }, (_, n) => { const u = n / 8; return V(Math.sin(u * 1.9) * u * R * 1.25, .1 + Math.sin(u * 2.4) * 1.1, -u * .2); }), c = new T.CatmullRomCurve3(p); X.add(netz(M3.flaeche((u, v) => { const q = c.getPoint(v), a = u * TAU, r = R * .98 * (1 - v * .9); return V(q.x - Math.sin(a) * r * Math.cos(v * 1.6), q.y + Math.sin(a) * r * Math.sin(v * 1.6), q.z - Math.cos(a) * r); }, 32, 18, true), d2)); X.add(kugel(.17, tuch('fell', 'ffffff', 'd8d8d8'), p[8].x + .05, p[8].y - .1, p[8].z)); },
      krempe() { const f = einmal('stroh' + i.f1, () => { const q = tuch('schuppen', i.f1, dunkler(hex(i.f1), .85), null, 8, 4, true); return q; }); X.add(kup(R, f, .9), zyl(R * 1.01, R * 1.02, .2, g2, .1), krempe(R * +w, f, .02, .07)); }, fischer() { X.add(kup(R, m, .82), netz(new T.CylinderGeometry(R * 1.0, R * 1.03, .3, 40, 1, true), d2, 0, .05, 0), netz(new T.CylinderGeometry(R * 1.03, R * 1.45, .38, 40, 1, true), d2, 0, -.2, 0)); }, filz() { X.add(netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, h = v < .3 ? 1 : 1 - (v - .3) / .7, r = R * (v < .3 ? v / .3 * .86 : misch(.86, 1, (v - .3) / .7)), d = v < .35 ? -Math.exp(-(Math.sin(a) ** 2) * 9) * .16 * (1 - v / .35) : 0; return V(Math.sin(a) * r, .05 + h * .82 + d, Math.cos(a) * r); }, 48, 16, true), m), zyl(R * 1.01, R * 1.02, .2, g2, .13), krempe(R * 1.45, tuch('uni', i.f1, null, null, 1, 1, true), .03, .09)); if (E.feder) X.add(feder(R * .85, .1, .15, E.feder[0], -.35)); }, melone() { X.add(kup(R, m, 1), zyl(R * 1.01, R * 1.02, .16, g2, .08), krempe(R * 1.3, tuch('uni', i.f1, null, null, 1, 1, true), .02, 0, .12)); }, weide() { X.add(netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, h = v < .3 ? 1 : 1 - (v - .3) / .7, r = R * (v < .3 ? v / .3 * .8 : misch(.8, 1, (v - .3) / .7)); return V(Math.sin(a) * r, .05 + h * .95 - (v < .3 ? (1 - v / .3) * .2 : 0), Math.cos(a) * r); }, 48, 16, true), m), zyl(R * 1.02, R * 1.03, .12, g2, .1), netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, q = misch(R * .97, R * 1.8, v); return V(Math.sin(a) * q * (1 - v * .12 * Math.abs(Math.sin(a))), .03 + Math.sin(a) ** 2 * .5 * v * v, Math.cos(a) * q); }, 60, 8, true), tuch('uni', i.f1, null, null, 1, 1, true))); }, regenhut() { const f = glanz(i.f1); X.add(kup(R, f, .88), netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, b = Math.cos(a) < 0 ? 1.75 : 1.3, q = misch(R * .98, R * b, v); return V(Math.sin(a) * q, .04 - v * (Math.cos(a) < 0 ? .42 : .12), Math.cos(a) * q); }, 60, 6, true), f), ring(R * 1.0, .03, M3.farbe(hex(i.f2), .5), .06)); },
      barett() { const q = kugel(R * 1.2, m, .14, .28, -.05, 1, .34, 1, 34); q.rotation.z = -.14; X.add(q, ring(R * .98, .055, ST(dunkler(hex(i.f1), .8)), .06), rohr([[.18,.62,0],[.2,.8,0]], .03, m, 4)); }, kapitaen() { X.add(zyl(R * 1.16, R, .36, m, .32), zyl(R, R * 1.0, .24, g2, .06), kugel(R * 1.14, m, 0, .5, 0, 1, .16, 1, 30), schirm(1, glanz('1c1c22')), ring(R * 1.01, .02, metall('e2b84a'), .18), an(flach('anker', 'e2b84a', 'e2b84a', .32), 0, .34, R * 1.1)); }, koch() { X.add(zyl(R * 1.0, R * .98, .62, tuch('laengs', 'fbfbf8', 'eceeee', null, 5, 1), .28)); for (let q = 0; q < 7; q++) X.add(kugel(.42, m, Math.cos(q * .9) * R * .62, .82 + (q % 2) * .06, Math.sin(q * .9) * R * .62, 1, .85, 1, 18)); X.add(kugel(.5, m, 0, 1, 0, 1, .8, 1, 18)); }, schaffner() { X.add(zyl(R * 1.05, R, .62, m, .3), zyl(R * 1.06, R * 1.05, .06, g2, .6), ring(R * 1.01, .035, g2, .1), schirm(1, glanz('1c1c22')), an(flach('stern', 'e2b84a', 'e2b84a', .3), 0, .36, R * 1.05)); }, bauhelm() { const f = glanz(i.f1); X.add(kup(R * 1.05, f, .92), zyl(R * 1.22, R * 1.24, .06, f)); for (const x of [-.22, 0, .22]) { const q = netz(new T.TorusGeometry(R * 1.03, .06, 8, 30, PI), f, x, 0, 0); q.rotation.y = PI / 2; q.scale.y = .92; X.add(q); } X.add(an(flach('sonne', i.f2, i.f1, .3), 0, .42, R * .98)); }, radhelm() { X.add(kup(R * 1.06, glanz(i.f1), .86)); for (const x of [-.42, -.14, .14, .42]) for (const z of [-.45, .05, .5]) { const y = Math.sqrt(Math.max(.1, 1 - x * x - z * z)) * R * .9; const q = kugel(.13, M3.farbe(hex(i.f2), .8), x * R, y, z * R, .6, .3, 1.5, 10); X.add(q); } for (const x of [-1, 1]) X.add(rohr([[x * R, .02, 0],[x * R * .85, -.6, .15],[0, -1.35, .3]], .03, M3.farbe('#2f3038', .8), 16)); }, feuer() { const f = glanz(i.f1); X.add(kup(R * 1.04, f, .95), krempe(R * 1.4, f, .02, 0, .02)); const q = netz(new T.TorusGeometry(R * 1.02, .07, 8, 30, PI), metall(i.f2)); q.rotation.y = PI / 2; q.scale.y = .97; X.add(q, an(flach('schloss', i.f2, i.f1, .4), 0, .45, R * 1.0)); }, taucher() { const f = metall(i.f1); X.position.y -= HO; X.add(netz(new T.SphereGeometry(R * 1.42, 40, 26), klar(i.f1, 0.001)), netz(M3.flaeche((u, v) => { const a = misch(.62, TAU - .62, u), b = (v - .5) * PI * .96; return V(Math.sin(a) * Math.cos(b) * R * 1.42, -Math.sin(b) * R * 1.42, Math.cos(a) * Math.cos(b) * R * 1.42); }, 48, 24), einmal('tauchm' + i.f1, () => new T.MeshPhysicalMaterial({ color:hex(i.f1), roughness:.35, metalness:.75, side:T.DoubleSide })))); const fr = reif(R * .86, .1, f, 0, 0, R * 1.12, false); X.add(fr, kugel(R * .84, klar(i.f2, .28), 0, 0, R * 1.05, 1, 1, .35, 24), zyl(R * 1.05, R * 1.25, .22, f, -R * 1.25)); for (let q = 0; q < 8; q++) X.add(kugel(.05, f, Math.cos(q * .785) * R * .86, Math.sin(q * .785) * R * .86, R * 1.21)); },
      krone() { const f = M3.farbe(hex(i.f1), .28, { metalness:.8, side:T.DoubleSide }); X.add(netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, z = Math.pow(Math.abs(Math.sin(u * PI * 7)), .7); return V(Math.sin(a) * R * (1.02 + (1 - v) * .1), misch(.34 + z * .4, .02, v), Math.cos(a) * R * (1.02 + (1 - v) * .1)); }, 140, 6, true), f), kup(R * .96, tuch('uni', i.f2), .62), ring(R * 1.02, .05, metall(i.f1), .04)); for (let q = 0; q < 7; q++) { const a = (q + .5) / 7 * TAU - PI; X.add(kugel(.075, metall(i.f1), Math.sin(a) * R * 1.12, .78, Math.cos(a) * R * 1.12), kugel(.06, saft(q % 2 ? '3f8fe0' : i.f2), Math.sin(a) * R * 1.07, .2, Math.cos(a) * R * 1.07)); } }, diadem() { const f = metall(i.f1); X.add(ring(R * .98, .03, f, .16)); X.children.at(-1).rotation.x = PI / 2 - .12; for (let q = -4; q <= 4; q++) { const a = q * .24, h = .3 - Math.abs(q) * .05; X.add(walze(.012, .016, h, f, Math.sin(a) * R, .22 + h / 2, Math.cos(a) * R, 6), bluete(.09 - Math.abs(q) * .009, i.f2, 'fff3c8', V(Math.sin(a) * R, .24 + h, Math.cos(a) * R))); } }, kranz() { X.add(ring(R * .98, .035, matt('5a7a3a'), .1)); for (let q = 0; q < 18; q++) { const a = q / 18 * TAU, x = Math.sin(a) * R, z = Math.cos(a) * R; if (w === 'blume' && q % 2) X.add(bluete(.15, [i.f1, i.f2, 'ffffff'][q % 3], 'f7dc56', V(x, .14, z))); else X.add(blatt(x, .13 + (q % 3) * .04, z, w === 'blume' ? '6fae5a' : q % 4 ? i.f1 : i.f2, a + (q % 2 ? .9 : -.6))); } }, party() { const q = kegel(R * .62, 1.25, m, 0, .98, 0, 30); X.add(q, rohr([[-R * .55, .4, 0],[-R * .98, -.3, .1],[0, -1.35, .35],[R * .98, -.3, .1],[R * .55, .4, 0]], .012, matt('fbf3e2'), 30)); if (E.bommel) X.add(kugel(.13, tuch('fell', E.bommel[0], 'dddddd'), 0, 1.62, 0)); }, spitz() { const q = netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, r = R * .98 * v, h = (1 - v) * 1.9; return V(Math.sin(a) * r + (1 - v) ** 2 * .45, .05 + h, Math.cos(a) * r - (1 - v) ** 2 * .3); }, 40, 16, true), m); X.add(q, krempe(R * 1.6, d2, .03, .08), zyl(R * 1.0, R * 1.01, .16, ST('f7dc86'), .1)); },
      turban() { for (let q = 0; q < 6; q++) { const r = reif(R * (1 - q * .11), .2 - q * .012, q % 2 ? m : g2, 0, .1 + q * .15, 0); r.rotation.y = q * .1; r.rotation.x += Math.sin(q * 2) * .1; X.add(r); } X.add(kugel(.4, m, 0, .85, 0, 1, .6, 1, 18)); }, kopftuch() { X.add(kup(R * 1.0, m, .84)); const q = kugel(.13, m, 0, -.05, -R * 1.0, 1, 1, 1, 12); X.add(q, ...[-1, 1].map(x => { const e = kugel(.2, m, x * .2, -.32, -R * 1.02, .6, 1.4, .25, 12); e.rotation.z = x * .5; return e; })); }, stirn() { X.add(netz(new T.CylinderGeometry(R * 1.0, R * 1.0, .24, 44, 1, true), tuch(i.muster, i.f1, i.f2, i.f3, 9, 1, true), 0, .08, 0)); if (E.feder) X.add(feder(R * .82, .05, -R * .42, E.feder[0], -.2)); }, hoerer() { const b = netz(new T.TorusGeometry(R * 1.04, .06, 10, 40, PI), M3.farbe(hex(i.f1), .6), 0, -HO - .02, 0); b.scale.y = (HO * 2 + .12) / R; X.add(b); for (const x of [-1, 1]) { const q = walze(.3, .3, .2, M3.farbe(hex(i.f2), .6), x * (W + .15), -HO - .04, -.02, 26), p = walze(.26, .26, .12, M3.farbe('#3a3a42', .9), x * (W + .03), -HO - .04, -.02, 26); q.rotation.z = p.rotation.z = PI / 2; X.add(q, p); } },
      ohren() { const b = netz(new T.TorusGeometry(R * 1.0, .035, 8, 40, PI), M3.farbe(hex(i.f1), .8), 0, -.12, -.02); b.scale.y = (HO + .22) / R; X.add(b); const y = HO + .02, f = tuch('uni', i.f1), n = saft(i.f2); for (const x of [-1, 1]) { const o = gruppe(); ({ hase() { o.add(kugel(.17, f, 0, .5, 0, 1, 3, .5, 18), kugel(.1, n, 0, .5, .055, 1, 4, .4, 14)); o.rotation.z = -x * .22; }, katze() { const q = kegel(.26, .5, f, 0, .2, 0, 18), p = kegel(.17, .36, n, 0, .17, .07, 14); q.scale.z = .5; p.scale.z = .4; o.add(q, p); o.rotation.z = -x * .3; }, rund() { o.add(kugel(.25, f, 0, .14, 0, 1, 1, .55, 18), kugel(.15, n, 0, .14, .1, 1, 1, .4, 14)); }, maus() { o.add(kugel(.38, f, x * .08, .24, 0, 1, 1, .3, 22), kugel(.26, n, x * .08, .24, .07, 1, 1, .25, 18)); }, horn() { o.add(...[0, 1, 2, 3, 4].map(q => kugel(.13 - q * .022, matt(q % 2 ? i.f2 : i.f1), x * Math.sin(q * .35) * .22, q * .11, 0, 1, 1, 1, 12))); }, ast() { const h = holz(i.f1); o.add(rohr([[0,0,0],[x * .22,.4,0],[x * .3,.85,0]], .05, h, 12), rohr([[x * .2,.35,0],[x * .5,.5,.05],[x * .62,.75,.05]], .035, h, 10), rohr([[x * .26,.62,0],[x * .08,.85,.05]], .028, h, 6), blatt(x * .62, .78, .06, '6fae5a', .5, .08)); }, fuehler() { o.add(rohr([[0,0,0],[x * .1,.35,.05],[x * .28,.62,.12]], .025, matt(i.f1), 12), kugel(.12, saft(i.f2), x * .3, .68, .13)); } })[w](); const sp = w === 'maus' ? .62 : .46; o.position.set(x * W * sp, y - .1 - sp * sp * .18, -.02); X.add(o); } }, schleife() { const g = +w, q = gruppe(...[-1, 1].map(x => { const e = kugel(.3 * g, m, x * .3 * g, .02, 0, 1, .74, .42, 20); e.rotation.z = x * .2; return e; }), kugel(.11 * g, m, 0, 0, .05), ...[-1, 1].map(x => { const e = kugel(.13 * g, m, x * .16 * g, -.3 * g, .02, .8, 1.7, .25, 12); e.rotation.z = x * .4; return e; })); g > 1.2 ? q.position.set(0, HO + .1, .05) : (q.position.set(-W * .72, HO * .55, .3), q.rotation.set(0, -.5, .35)); X.add(q); }, bluete() { X.add(bluete(.24, i.f1, i.f2, V(W * .98, -HO * .55, .28)), blatt(W * .98, -HO * .8, .2, '5a9a45', .6)); }, spangen() { [[i.f1,-.6,.72],[i.f2,-.78,.45],[i.f3,.66,.62]].forEach(([f, x, y]) => { const z = km ? km.vorn(x * W, y * km.H * .95) : .5, q = kiste(.3, .08, .05, saft(f), x * W * 1.08, y * (HO * 2) - HO, z + .12, .03); q.rotation.set(-.4, x * .9, -x * .9); X.add(q); }); }, haarreif() { const b = netz(new T.TorusGeometry(1, .055, 10, 44, PI), E.perlen ? metall('d8b45a') : m, 0, -.14, 0); b.scale.set(W + .13, HO + .3, 1.4); X.add(b); if (E.perlen) for (let q = 1; q < 14; q++) { const a = q / 14 * PI; X.add(kugel(.075, M3.farbe('#fbf6ee', .25), Math.cos(a) * (W + .13), -.14 + Math.sin(a) * (HO + .3), .02)); } else X.add(kugel(.08, metall(i.f2), W * .62, HO * .72, .02)); },
      propeller() { for (let q = 0; q < 6; q++) X.add(netz(new T.SphereGeometry(R, 8, 14, q * TAU / 6, TAU / 6, 0, PI / 2), ST([i.f1, i.f2, i.f3][q % 3]))); X.add(walze(.03, .03, .3, metall('c8ced6'), 0, R + .1, 0, 8)); const p = gruppe(...[-1, 1].map(x => { const e = kugel(.28, saft(i.f1), x * .3, 0, 0, 1, .12, .35, 12); e.rotation.x = x * .4; return e; })); p.position.y = R + .24; p.name = 'dreher'; X.add(p, schirm(1, ST(i.f2))); }, blumentopf() { X.add(netz(new T.CylinderGeometry(R * 1.05, R * .82, .8, 36), matt(i.f1), 0, .42, 0), zyl(R * 1.14, R * 1.12, .2, matt(i.f1), .82), zyl(R * 1.0, R * 1.0, .05, krume('4a3020'), .92)); for (const [x, z, h] of [[0,0,.8],[-.3,.12,.5],[.3,-.1,.6]]) X.add(rohr([[x, .9, z],[x * 1.2, .9 + h * .6, z],[x * 1.4, .9 + h, z]], .035, matt(i.f2), 8), bluete(.19, x ? i.f3 : 'f7dc56', x ? 'f7dc56' : 'c8703a', V(x * 1.4, .95 + h, z + .02)), blatt(x * 1.2 + .1, 1.1, z, i.f2, x * 3)); }, eimer() { X.add(netz(new T.CylinderGeometry(R * .82, R * 1.04, 1.0, 36), saft(i.f1), 0, .46, 0), ring(R * 1.05, .05, saft(i.f1), 0), rohr([[-R * 1.02,.02,0],[-R * .8,-.2,R * .8],[0,-.3,R * 1.1],[R * .8,-.2,R * .8],[R * 1.02,.02,0]], .03, saft(i.f2), 24), an(flach('stern', i.f2, i.f2, .5), 0, .45, R * .95)); }, nest() { X.add(...Array.from({ length:14 }, (_, q) => { const r = reif(R * (.72 + rausch(q) * .22), .045, holz(q % 2 ? i.f1 : '6b4a2c'), (rausch(q + 5) - .5) * .1, .08 + rausch(q + 9) * .32, 0); r.rotation.x += (rausch(q + 3) - .5) * .4; r.rotation.y = (rausch(q + 13) - .5) * .4; return r; }), ...[[-.2,.1],[.2,.05],[0,-.2]].map(([x, z]) => kugel(.17, matt(i.f2), x, .4, z, 1, 1.25, 1, 14))); const v = gruppe(kugel(.2, tuch('uni', 'e2574c'), 0, 0, 0, 1, .9, 1.2, 16), kugel(.14, ST('e2574c'), 0, .2, .14), kegel(.05, .12, matt('f2b82c'), 0, .19, .32, 8), ...[-1, 1].map(x => kugel(.022, matt('222222'), x * .07, .24, .25))); v.children[2].rotation.x = PI / 2; v.position.set(.42, .62, .2); X.add(v); },
      fisch() { const o = gruppe(kugel(.55, saft(i.f1), 0, 0, 0, 1.6, .75, .6, 26), kugel(.5, saft(i.f2), 0, -.08, .03, 1.5, .62, .58, 22), ...[-1, 1].flatMap(x => [kugel(.1, matt('ffffff'), -.52, .12, x * .24), kugel(.05, matt('222222'), -.56, .13, x * .31)])), s = form(q => { q.moveTo(0, 0); q.lineTo(.5, .42); q.quadraticCurveTo(.34, 0, .5, -.42); q.closePath(); }, .06, saft(i.f1)); s.position.set(.75, 0, -.03); const f = form(q => { q.moveTo(-.3, 0); q.quadraticCurveTo(0, .4, .35, 0); q.closePath(); }, .05, saft(i.f1)); f.position.set(0, .36, -.02); o.add(s, f); o.position.set(0, .8, 0); o.rotation.y = .5; X.add(o); }, spiegelei() { const o = gruppe(); Essbau.INH.ei(o, i.f2, null, { y:0 }); o.children[0].position.set(0, .03, 0); o.children[1].position.set(0, .1, 0); o.remove(o.children[3], o.children[2]); o.scale.set(R * 2.3, 1.7, R * 2.3); o.position.y = .5; X.add(o); }, torte() { const o = gruppe(); Essbau.INH.torte(o, i.f1, i.f2, { y:0 }, i.f3); o.scale.setScalar(R * 1.25); o.position.y = .22; X.add(o, ...[-.2, .2, 0].map((x, q) => walze(.03, .03, .3, matt(['3f8fe0','f7dc56','6fae5a'][q]), x, 1.35, q === 2 ? .2 : -.1, 8))); }, kaese() { const o = gruppe(); Essbau.INH.kaese(o, i.f1, i.f2, { y:0 }); o.scale.set(R * 1.5, 1.5, R * 1.7); o.position.y = .2; X.add(o); }, pilz() { X.add(netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, r = Math.sin(Math.min(1, v * 1.12) * PI / 2) * R * 1.75, y = v < .86 ? Math.cos(v / .86 * PI / 2) * .95 + .02 : .02 - (v - .86) * .6; return V(Math.sin(a) * r, y, Math.cos(a) * r); }, 48, 20, true), matt(i.f1)), zyl(R * 1.68, R * .9, .08, matt(i.f2), -.02)); for (let q = 0; q < 13; q++) { const a = q * 2.4, v = .15 + q / 13 * .65, r = Math.sin(v * 1.12 * PI / 2) * R * 1.76, y = Math.cos(v / .86 * PI / 2) * .95 + .03; const t = kugel(.1 + rausch(q) * .1, matt(i.f2), Math.sin(a) * r, y, Math.cos(a) * r, 1, .35, 1, 12); t.lookAt(t.position.x * 2, y + 1.4, t.position.z * 2); t.rotateX(PI / 2); X.add(t); } }, kaktus() { const f = tuch('laengs', i.f1, dunkler(hex(i.f1), .8), null, 5, 1); X.add(netz(new T.CapsuleGeometry(R * .55, .6, 8, 20), f, 0, .72, 0), zyl(R * .98, R * .9, .34, matt('c8703a'), .12), zyl(R * 1.05, R * 1.05, .12, matt('c8703a'), .3), rohr([[R * .5,.7,0],[R * .95,.75,0],[R * .98,1.15,0]], .15, f, 14), kugel(.15, f, R * .98, 1.17, 0), rohr([[-R * .5,.9,0],[-R * .85,.92,0],[-R * .88,1.2,0]], .12, f, 14), kugel(.12, f, -R * .88, 1.22, 0), bluete(.2, i.f2, 'f7dc56', V(.05, 1.42, .12))); }, wolke() { X.add(viele(new T.IcosahedronGeometry(.42, 2), einmal('wattew', () => new T.MeshStandardMaterial({ color:'#ffffff', roughness:1 })), [[0,1.15,0,1],[-.5,1.05,0,.8],[.5,1.05,.05,.85],[.2,1.3,-.1,.8],[-.25,1.28,.05,.75],[.85,.98,0,.5],[-.85,.98,0,.5]]), ...[-.5, -.15, .2, .55].map((x, q) => kugel(.05, saft(i.f2), x, .62 - (q % 2) * .14, .1, .8, 1.5, .8, 10))); }, turm() { for (let q = 0; q < 5; q++) X.add(zyl(R * (.72 - q * .06), R * (.78 - q * .06), .32, matt(q % 2 ? i.f2 : i.f1), .2 + q * .32)); X.add(zyl(R * .62, R * .62, .06, matt('3a3f4a'), 1.68), zyl(R * .3, R * .3, .3, einmal('leuchtgelb', () => new T.MeshStandardMaterial({ color:'#ffe28a', emissive:'#ffc93c', emissiveIntensity:.8 })), 1.86), kegel(R * .44, .34, matt(i.f1), 0, 2.17, 0, 24), krempe(R * 1.4, tuch('uni', '3f8fb0', null, null, 1, 1, true), .04, .08)); }, lampe() { X.add(netz(new T.CylinderGeometry(R * .7, R * 1.45, 1.1, 40, 1, true), tuch('laengs', i.f1, dunkler(hex(i.f1), .93), null, 8, 1, true), 0, .35, 0), ring(R * 1.45, .045, ST(i.f2), -.2), ring(R * .7, .035, ST(i.f2), .9)); for (let q = 0; q < 24; q++) X.add(rohr([[Math.cos(q * .262) * R * 1.45, -.2, Math.sin(q * .262) * R * 1.45],[Math.cos(q * .262) * R * 1.45, -.38, Math.sin(q * .262) * R * 1.45]], .02, ST(i.f2), 2)); }, buch() { for (const x of [-1, 1]) { const q = gruppe(kiste(R * 1.1, .06, R * 1.7, matt(i.f1), x * R * .53, 0, 0, .02), kiste(R * 1.03, .1, R * 1.6, matt(i.f2), x * R * .5, -.07, 0, .02)); q.rotation.z = -x * .42; q.position.y = HO + .28; X.add(q); } }, schirmhut() { for (let q = 0; q < 8; q++) X.add(netz(M3.flaeche((u, v) => { const a = (q + u) / 8 * TAU, r = Math.sin(v * 1.25) * R * 2.05, y = 1.0 + Math.cos(v * 1.25) * .75 - (v > .9 ? Math.sin(u * PI) * -.08 : 0); return V(Math.sin(a) * r, y - .2, Math.cos(a) * r); }, 8, 8), beid(q % 2 ? i.f1 : i.f2))); X.add(walze(.03, .03, 1.1, metall('c8ced6'), 0, 1, 0, 8), ring(R * 1.0, .05, g2, .08), kugel(.06, metall('c8ced6'), 0, 1.58, 0)); }, eis() { X.add(kugel(R * .92, krume(i.f1), 0, .25, 0, 1, .62, 1, 28), viele(new T.SphereGeometry(.16, 10, 8), krume(i.f1), Array.from({ length:14 }, (_, q) => [Math.cos(q * .449) * R * .92, .06 - rausch(q) * .16, Math.sin(q * .449) * R * .92, .8 + rausch(q + 4) * .5]))); const o = gruppe(); Essbau.GEF.W(o); o.rotation.x = PI; o.rotation.z = .25; o.position.set(.25, 1.75, 0); o.scale.setScalar(.95); X.add(o); }, ente() { X.add(kugel(.62, matt(i.f1), 0, .52, -.05, 1, .75, 1.25, 26), kugel(.38, matt(i.f1), 0, 1.15, .42, 1, 1, 1, 22), kugel(.17, matt(i.f2), 0, 1.08, .82, 1.1, .45, 1.1, 14), kegel(.16, .35, matt(i.f1), 0, .8, -.85, 10), ...[-1, 1].flatMap(x => [kugel(.05, matt('222222'), x * .17, 1.25, .74), kugel(.3, matt('f0c038'), x * .55, .55, -.05, .3, .7, 1.2, 14)])); X.children.find(c => c.geometry?.type === 'ConeGeometry').rotation.x = -.8; }, gugel() { X.add(netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, p = v * PI, r = R * (.68 - Math.cos(p) * .38) * (1 + Math.sin(a * 12) * .04 * Math.sin(p)); return V(Math.sin(a) * r, .05 + Math.sin(p) * .75, Math.cos(a) * r); }, 120, 16, true), krume(i.f1)), netz(M3.flaeche((u, v) => { const a = (u - .5) * TAU, p = misch(.32, .72, v) * PI, r = R * (.68 - Math.cos(p) * .38) * 1.03; return V(Math.sin(a) * r, .07 + Math.sin(p) * .77 - Math.max(0, Math.sin(a * 9)) * .1 * v, Math.cos(a) * r); }, 100, 8, true), saft(i.f2))); } })[s]?.();
  }
  function hut(P, k, i, km) { const X = gruppe(); X.position.set(0, km.H * .5, -.04); X.name = 'hut'; hutbau(X, i, Math.max(km.W, km.D) + .2, km); P.kopfgruppe.add(X); P.hatHut = true; }
  return { oben, jacke, hose:hoseVon, hoseWeg, struempfe, schuhe, hand, hals, ruecken, schmuck, brille, hut, hutbau, ex };
})();
Inhalte.kopfmass = M3.kopfmass;
const Kleider = window.Kleider = (() => {
  const { T, Bild, gruppe, ohne, klemm } = Inhalte;
  const SLOTS = { oben:['👕','Oberteile'], jacke:['🧥','Jacken'], unten:['👖','Hosen und Röcke'], struempfe:['🧦','Strümpfe'], schuhe:['👟','Schuhe'], hut:['🎩','Hüte und Haare'], brille:['👓','Brillen'], schal:['🧣','Schals'], hand:['🧤','Handschuhe'], tasche:['🎒','Taschen'], schmuck:['📿','Schmuck'] }, EXTRA = Object.keys(SLOTS).filter(s => s !== 'oben' && s !== 'hut');
  const STIL = { p:'sportlich', c:'schick', g:'gemütlich', v:'verspielt', n:'naturnah', f:'frech', b:'bunt', q:'quatschig' }, L = Object.fromEntries(Object.keys(SLOTS).map(s => [s, []]));
  for (const [slot, text] of Object.entries(KLEIDTEXT)) for (const z of text.split('\n')) { const [i, name, preis, schnitt, muster, f1, f2, f3, zu, st] = z.split('|'), hut = slot === 'hut', id = (hut ? 'h_x' : 'in_') + i.replace('_', ''); ALLES[id] = { id, name, bild:SLOTS[slot][0], preis:+preis, art:hut ? 'hut' : 'kleid', slot, schnitt, f1:Inhalte.hex(f1), f2:f2 && Inhalte.hex(f2), f3:f3 && Inhalte.hex(f3), zu, st, stoff:muster }; Object.defineProperty(ALLES[id], 'muster', { value:undefined }); L[slot].push(id); if (hut) HUETE.push(ALLES[id]); }
  // Für Schneider heißt das Feld wieder "muster"; das Grundspiel sieht es nicht, weil es diese Muster nicht kennt
  const plan = {}, stueck = id => plan[id] ||= ALLES[id]?.slot ? { ...ALLES[id], muster:ALLES[id].stoff } : null;
  for (const i of [...KLEIDER, ...HUETE.slice(0, 7)]) { i.st = { ringel:'v', punkt:'vc', latz:'n', karo:'n', stern:'gv', blume:'vn', regen:'r', frack:'ce', zebra:'f', retter:'fb', h_topf:'q', h_zyl:'c', h_krone:'q', h_stroh:'h', h_muetze:'p', h_schleife:'v', h_helm:'a' }[i.id]; L[i.art === 'hut' ? 'hut' : 'oben'].unshift(i.id); }
  const slotVon = i => i.slot || (i.art === 'hut' ? 'hut' : i.art === 'kleid' ? 'oben' : null), nurOk = an => { const o = {}; if (an && typeof an === 'object') for (const s of EXTRA) if (typeof an[s] === 'string' && ALLES[an[s]]?.slot === s) o[s] = an[s]; return o; };
  /* ---------- Speicher ---------- */
  const idOk = i => i === null || i === undefined || typeof i === 'string' && /^\w{1,24}$/.test(i), anOk = a => a && typeof a === 'object' && !Array.isArray(a) && Object.entries(a).every(([s, i]) => EXTRA.includes(s) && idOk(i));
  Modul.neu('kleider', () => ({ je:{} }), d => d.je && typeof d.je === 'object' && !Array.isArray(d.je) && Object.entries(d.je).every(([id, j]) => /^k\d+$/.test(id) && anOk(j.an) && Array.isArray(j.out) && j.out.length <= 12 && j.out.every(o => typeof o.n === 'string' && o.n.length <= 20 && idOk(o.kleid) && idOk(o.hut) && anOk(o.an)) && typeof j.auto === 'boolean'));
  const D = k => Modul.von('kleider', k, () => ({ an:{}, out:[], auto:true }));
  /* ---------- Wetter und Anlass ---------- */
  const lage = () => { const w = window.Klima?.wetter?.() || '', st = Zeit.jetzt().getHours(), g = window.Klima?.grad?.() ?? 18; return { nass:['regen','gewitter','sturm'].includes(w), kalt:w === 'schnee' || g < 7, heiss:w === 'hitze' || g > 27, nacht:st >= 22 || st < 7, fest:!!window.Klima?.fest?.() }; };
  function passend(k) { // vorübergehende Kleidung aus dem eigenen Schrank
    const d = D(k), o = {}; if (!d.auto || k === Leben.ich()) return o; const l = lage(), w = l.nass ? 'r' : l.kalt ? 'w' : l.heiss ? 'h' : l.nacht ? 'z' : l.fest ? 'e' : ''; if (!w) return o;
    for (const i of k.schrank) { const e = ALLES[i], s = e && slotVon(e); if (!s || !e.st?.includes(w)) continue; if (w === 'w' && !['jacke','schal','hand','hut','schuhe'].includes(s)) continue; if (s === 'hut' || s === 'oben' ? false : !o[s] && !(ALLES[d.an[s]]?.st || '').includes(w)) o[s] = i; } if (w === 'h' || w === 'z') for (const s of ['jacke','schal','hand']) if (d.an[s] && ALLES[d.an[s]].st?.includes('w')) o[s] = null; return o;
  }
  function abgleich(k) { const an = nurOk({ ...D(k).an, ...passend(k) }), alt = JSON.stringify(k.look.an || {}), neu = JSON.stringify(an); if (neu === '{}') delete k.look.an; else k.look.an = an; return alt !== neu; }
  const alleNeu = () => { let n = false; for (const k of S.leute) n = abgleich(k) || n; if (n) Insel.laeufer(); };
  Haken.auf('start', () => { for (const k of S.leute) { const d = D(k); d.an = nurOk(d.an); if (ALLES[k.kleid]?.slot && ALLES[k.kleid].slot !== 'oben') k.kleid = null; } alleNeu(); }); let taktnr = 0; Haken.auf('takt', () => { if (++taktnr % 3 === 0) alleNeu(); for (const k of S.leute) { const e = ALLES[k.kleid]; if (e?.slot && e.slot !== 'oben') { k.kleid = null; zieh(k, e.id); } } });
  function zieh(k, id, slot) { const e = id && ALLES[id]; slot ||= e && slotVon(e); if (!slot) return; if (slot === 'oben') k.kleid = id; else if (slot === 'hut') k.hut = id; else { const d = D(k); if (id) d.an[slot] = id; else delete d.an[slot]; } abgleich(k); }
  const traegt = (k, id) => k.kleid === id || k.hut === id || D(k).an[slotVon(ALLES[id])] === id;
  function zufallAn(look, wieviel = .5) { const an = {}; for (const s of EXTRA) if (Math.random() < wieviel * ({ unten:1.4, schuhe:1.4, jacke:.5, struempfe:.8, brille:.25, schal:.3, hand:.1, tasche:.3, schmuck:.35 }[s])) an[s] = waehle(L[s].filter(i => !ALLES[i].st?.includes('q'))); if (Object.keys(an).length) look.an = an; return look; }
  /* ---------- Figur anziehen ---------- */
  const menschAlt = M3.mensch; M3.mensch = (k, laune) => { // Aussehen und Schichten einfließen lassen, bevor das Grundmodell entsteht
    const l = k.look, an = l.an, pl = typeof Aussehen !== 'undefined' && l.plus ? Aussehen.vorher(l) : null; if (!an?.brille && !pl) return menschAlt(k, laune); return menschAlt({ ...k, look:{ ...l, ...pl, ...(an?.brille && ALLES[an.brille]?.slot === 'brille' ? { brille:0 } : {}) } }, laune); };
  Haken.auf('mensch', (P, k, laune) => {
    const l = k.look, an = l.an || {}, S0 = Schneider, M = Naeh.mass(l), km = Inhalte.kopfmass(l), g = s => { const e = stueck(an[s]); return e && e.slot === s ? e : null; }, ob = stueck(k.kleid), hz = ALLES[k.kleid]?.hz, tu = (n, f) => { try { f(); } catch (e) { console.error('Kleidung ' + n, e); } };
    if (!ob && !hz && !Object.keys(an).length && !(k.hut && stueck(k.hut)) && !l.plus) return;
    if (!hz) { const R = P.teile.rumpf; R.userData.hose = R.children.slice(3); P.teile.beine.forEach(b => { b.userData.hose = b.children.slice(1, -2); b.userData.schuh = b.children.slice(-2); }); }
    if (ob && ob.slot === 'oben') { tu(ob.id, () => S0.oben(P, k, ob, M)); if (/pulli|kapuzi/.test(ob.schnitt)) P.userData.dick = .05; }
    const ganz = ob?.schnitt === 'kostuem', ho = g('unten'); if (ho && !hz && !(ob && /hose|latz/.test(ob.zu || ''))) tu(ho.id, () => S0.hose(P, k, ho, M));
    if (g('struempfe') && !hz) tu(an.struempfe, () => S0.struempfe(P, k, g('struempfe'), M)); if (g('schuhe') && !hz) tu(an.schuhe, () => S0.schuhe(P, k, g('schuhe'), M));
    if (g('jacke') && !ganz) { tu(an.jacke, () => S0.jacke(P, k, g('jacke'), M)); if (!/poncho|umhang/.test(g('jacke').schnitt)) P.userData.dick = .13; else if (g('jacke').schnitt === 'poncho') P.userData.dick = .3; }
    if (g('schal') && !ganz) tu(an.schal, () => S0.hals(P, k, g('schal'), M)); if (g('hand')) tu(an.hand, () => S0.hand(P, k, g('hand'), M)); if (g('tasche') && !ganz) tu(an.tasche, () => S0.ruecken(P, k, g('tasche'), M)); if (g('schmuck') && !ganz) tu(an.schmuck, () => S0.schmuck(P, k, g('schmuck'), M)); if (g('brille')) tu(an.brille, () => S0.brille(P, k, g('brille'), km));
    if (l.plus && typeof Aussehen !== 'undefined') tu('Aussehen', () => Aussehen.nachher(P, k, laune, km, M)); const h = stueck(k.hut); if (h) tu(h.id, () => S0.hut(P, k, h, km));
  });
  Haken.auf('bewege', (P, z) => { const d = P.userData.dreher ?? (P.userData.dreher = P.kopfgruppe?.getObjectByName('dreher') || false); if (d) d.rotation.y = z * 9; });
  // Bilder der Kleidungsstücke auf einer Schaufensterfigur
  const PUPPE = { kopf:0, haare:0, augen:0, wimpern:0, brauen:1, nase:5, mund:1, bart:0, brille:0, extra:0, schmuck:0, unten:0, kopfb:5, kopfl:5, augab:5, aughoch:5, auggr:4, augdreh:5, brhoch:5, brdreh:5, nasgr:3, nashoch:5, mundgr:4, mundhoch:5, groesse:5, breite:5, haut:'#e3d3c0', haar:'#b9a48c', auge:'#8a7a68', ober:'#f0ece2', hose:'#d9d3c6', schuhe:'#cfc8ba' };
  Bild.maler.kleid = id => { const e = ALLES[id], s = slotVon(e), P = M3.mensch({ look:{ ...PUPPE, ...(s === 'schuhe' || s === 'struempfe' ? { unten:1 } : {}), ...(EXTRA.includes(s) ? { an:{ [s]:id } } : {}) }, kleid:s === 'oben' ? id : null, hut:s === 'hut' ? id : null }), c = P.scale.y, [y, d, dr] = { oben:[2.65, 9.6, .3], jacke:[2.65, 9.6, .45], unten:[1.35, 7.4, .3], struempfe:[.75, 5, .4], schuhe:[.32, 3.5, .7], hut:[5.35, 6.6, .4], brille:[4.45, 4.2, .15], schal:[3.05, 5.6, .15], hand:[2.05, 6.4, .3], tasche:[2.6, 8.4, 2.6], schmuck:[3, 5.4, .2] }[s]; if (s === 'tasche' && /hand|korb|bauch|umh/.test(e.schnitt)) P.rotation.y = .6; else P.rotation.y = dr; P.teile.arme.forEach((A, i) => { A.rotation.z = (i ? 1 : -1) * (s === 'oben' || s === 'jacke' || s === 'hand' ? .42 : .2); }); if (s === 'schmuck' && /uhr|reif|baend/.test(e.schnitt)) { P.rotation.y = /reifen/.test(e.schnitt) ? .7 : -.7; const G = gruppe(P); return { gruppe:G, raum(ka, li) { const x = /reifen/.test(e.schnitt) ? .75 : -.75; ka.position.set(x, 2, 5); ka.lookAt(x, 1.75, 0); li.position.set(-4, 9, 8); } }; } const hoch = s === 'hut' && /turm|kerze|blumentopf|wolke|spitz|party|eis|zipfel/.test(e.schnitt || ''); return { gruppe:gruppe(P), raum(ka, li) { ka.position.set(0, y * c + .5, (d + (hoch ? 2.4 : 0)) * c); ka.lookAt(0, (y + (hoch ? .35 : 0)) * c, 0); li.position.set(-5, 11, 10); } }; };
  const bildAlt = UI.bild; UI.bild = function (i) { return i.slot || i.id?.startsWith?.('h_') && i.art === 'hut' && !i.hz ? Bild.html('kleid', i.id) : bildAlt.call(this, i); };
  /* ---------- Stilvorlieben ---------- */
  const stil = k => { const o = {}, w = k.wesen || {}; for (const r in STIL) o[r] = [-1.6,-1,-.5,0,0,.4,.9,1.3,1.9][streu((k.id || '') + k.name + 'stil' + r) % 9]; o.c += (w.ordnung - 2) * .3 || 0; o.q += (w.quatsch - 2) * .35 || 0; o.f += (w.mut - 2) * .25 || 0; o.p += (w.tempo - 2) * .25 || 0; o.g += (2 - w.tempo) * .2 || 0; return o; };
  const geschmackAlt = geschmack; geschmack = (k, i) => { if (k.geschmack && Number.isInteger(k.geschmack[i.id])) return k.geschmack[i.id]; const st = [...(i.st || '')].filter(x => STIL[x]); if (!i.slot || !st.length) return geschmackAlt(k, i); const v = stil(k), w = st.reduce((s, x) => s + v[x], 0) / st.length + ((streu(k.id + k.name + i.id) % 1000) / 1000 - .5) * 1.9; return w < -1.45 ? 0 : w < -.6 ? 1 : w < .6 ? 2 : w < 1.45 ? 3 : 4; };
  const mag = k => { const v = stil(k); return Object.keys(STIL).sort((a, b) => v[b] - v[a]).slice(0, 2); }, gesehen = k => Object.keys(k.geschmack || {}).filter(i => ALLES[i]?.slot).length;
  Haken.auf('akte', k => { const d = D(k), l = [k.kleid, k.hut, ...Object.values(d.an)].filter(i => ALLES[i]); return `<h3>Kleidung</h3><p>${gesehen(k) >= 3 ? 'Mag es ' + mag(k).map(x => STIL[x]).join(' und ') + '.' : 'Schenke noch ' + (3 - gesehen(k)) + ' Kleidungsstücke, um den Stil herauszufinden.'}</p><p>${l.map(i => esc(ALLES[i].name)).join(', ') || 'Trägt gerade die Sachen aus dem Koffer.'}</p>`; });
  /* ---------- Verschenken und Anziehen ---------- */
  const schenkAlt = TU.schenk; TU.schenk = a => { const [id, i] = a.split(':'), k = person(id), e = ALLES[i], s = e?.slot; if (!k || !s || s === 'oben' || s === 'hut') { schenkAlt(a); if (k) abgleich(k); return; } if (!S.beutel[i]) return; geben(i, -1); const g = geschmack(k, e), m = MEINUNG[g]; k.geschmack[i] = g; Haken.los('geschenk', k, e, g); const w = k.wunsch?.typ === 'kleid'; if (!k.schrank.includes(i)) k.schrank.push(i); if (g) zieh(k, i); const lohn = [3, 6, 10, 16, 30][g] + Math.round(e.preis * .4); geld(lohn); let auf = erleben(k, m.xp, m.f); if (w && g) auf = erfuellt(k, 20, 15) || auf; auf ? Ton.stufe() : g > 1 ? Ton.gut() : Ton.schlecht(); speichern(); TU.besuch(id, null, waehle(SAGT[g]) + ' +' + lohn + ' 🪙', m.laune); };
  const SAGT = [['Das ziehe ich nur im Dunkeln an.','Ist das ein Putzlappen? Nein? Oh.','Ich hänge es ganz hinten in den Schrank.'],['Danke. Es ist … aus Stoff.','Das kratzt schon beim Hinsehen.','Mal sehen, ob es im Regen eingeht.'],['Das kann man gut tragen!','Passt! Und hat sogar Nähte.','Schön praktisch. Danke!'],['Oh, wie toll! Ich drehe mich gleich mal!','Das ziehe ich sofort an!','Darin sehe ich aus wie ich, nur besser!'],['Ich ziehe das nie wieder aus!','Das ist mein neues Lieblingsstück!','Ich werde darin schlafen, essen und angeben!']];
  /* ---------- Kleiderschrank und Laden ---------- */
  let A = null; const wert = id => Math.max(1, Math.round(ALLES[id].preis * (angebot().has(id) ? .7 : 1))); let angT = '', angS = new Set(); const angebot = () => { const t = Zeit.tag(); if (t !== angT) { angT = t; angS = new Set(Object.values(L).flat().sort((a, b) => streu(a + t) - streu(b + t)).slice(0, 24)); } return angS; };
  const kopie = k => { const q = { look:structuredClone(k.look), kleid:k.kleid, hut:k.hut, kind:k.kind }; const an = nurOk(D(k).an); if (Object.keys(an).length) q.look.an = an; else delete q.look.an; return q; }, anhat = (q, s) => s === 'oben' ? q.kleid : s === 'hut' ? q.hut : q.look.an?.[s] || null, setze = (q, s, id) => { if (s === 'oben') q.kleid = id; else if (s === 'hut') q.hut = id; else { q.look.an ||= {}; if (id) q.look.an[s] = id; else delete q.look.an[s]; } };
  function schrank(id) { const k = person(id); if (!k) return; A = { k, laden:false, slot:'oben', q:kopie(k), filter:'' }; mal(); }
  function laden(id) { if (!S.leute.length) return; const k = person(id) || person(UI.offen) || Leben.ich(); A = { k, laden:true, slot:A?.laden ? A.slot : 'oben', q:kopie(k), filter:'' }; mal(); }
  const merk = s => ({ r:'☔', w:'❄️', h:'☀️', z:'🌙', a:'🛠️', e:'🎉' })[[...(s || '')].find(x => 'rwhzae'.includes(x))] || '';
  function waren() {
    const { k, slot, laden:la, q, filter } = A, hat = anhat(q, slot); let l = la ? L[slot].filter(i => !filter || (filter === 'ang' ? angebot().has(i) : ALLES[i].st?.includes(filter))) : [...new Set([...k.schrank.filter(i => ALLES[i] && slotVon(ALLES[i]) === slot), ...Object.keys(S.beutel).filter(i => ALLES[i] && ['kleid','hut'].includes(ALLES[i].art) && slotVon(ALLES[i]) === slot)])]; if (la) l.push(...Object.keys(ALLES).filter(i => ALLES[i].eigen && slotVon(ALLES[i]) === slot));
    return `<button class="ding ${hat ? '' : 'an'}" data-tu="inAnp" data-a=""><span class="bild">🚫</span>Nichts<small>ausziehen</small></button>` + l.map(i => { const e = ALLES[i], hatS = k.schrank.includes(i), n = S.beutel[i], p = wert(i); return `<button class="ding ${hat === i ? 'an' : ''}" data-tu="inAnp" data-a="${i}"><span class="bild">${UI.bild(e)}</span>${esc(e.name)}<small>${la ? (hatS ? 'im Schrank' : (p < e.preis ? `<s>${e.preis}</s> ` : '') + p + ' 🪙') : hatS ? hat === i ? 'angezogen' : 'im Schrank' : 'im Beutel × ' + n} ${merk(e.st)}</small>${k.geschmack[i] !== undefined ? `<span class="merk">${['🤢','😐','🙂','😋','💖'][k.geschmack[i]]}</span>` : ''}</button>`; }).join('') + (l.length || la ? '' : '<p style="grid-column:1/-1">Hier hängt noch nichts. Im Modeladen gibt es reichlich davon.</p>');
  }
  function knoepfeU() { const { k, laden:la, q } = A, neu = [q.kleid, q.hut, ...Object.values(q.look.an || {})].filter(i => i && !k.schrank.includes(i)), p = neu.filter(i => !S.beutel[i]).reduce((s, i) => s + wert(i), 0); return la ? `<button class="knopf wichtig" data-tu="inKaufA" ${!neu.length || p > S.perlen ? 'disabled' : ''}>🛍️ Kaufen${neu.length ? ` (${neu.length} für ${p} 🪙)` : ''}</button><button class="knopf hell" data-tu="inKaufB" ${neu.length !== 1 || p > S.perlen ? 'disabled' : ''}>In den Beutel</button>` : `<button class="knopf wichtig" data-tu="inTrag">Anziehen</button><button class="knopf hell" data-tu="inLaden" data-a="${k.id}" ${S.leute.length < 2 ? 'disabled' : ''}>🛍️ Zum Modeladen</button>`; }
  function mal(alt) {
    const { k, laden:la, slot } = A, d = D(k), roll = alt ? $('.in_waren')?.scrollTop || 0 : 0, rr = $('.in_mode .in_reiter')?.scrollLeft || 0, dr = A.v?.dreh || .3;
    UI.blatt(la ? 'Modeladen' : 'Kleiderschrank von ' + k.name, `<div class="in_mode"><div class="in_puppe"><canvas id="inMode" width="460" height="640" aria-label="Vorschau, zum Drehen ziehen"></canvas><div class="in_unter" id="inKn">${knoepfeU()}</div></div><div class="in_rechts">${la ? `<div class="reihe eng"><span>Anprobe für</span><select id="inWer" class="knopf hell">${S.leute.map(o => `<option value="${o.id}" ${o === k ? 'selected' : ''}>${esc(o.name)}</option>`).join('')}</select><span><b>${S.perlen} 🪙</b></span><select id="inFilter" class="knopf hell" aria-label="Stil wählen"><option value="">Alle Stile</option><option value="ang" ${A.filter === 'ang' ? 'selected' : ''}>Angebote</option>${Object.entries(STIL).map(([a, n]) => `<option value="${a}" ${A.filter === a ? 'selected' : ''}>${n}</option>`).join('')}<option value="r" ${A.filter === 'r' ? 'selected' : ''}>für Regen</option><option value="w" ${A.filter === 'w' ? 'selected' : ''}>für Kälte</option><option value="e" ${A.filter === 'e' ? 'selected' : ''}>für Feste</option></select></div>` : `<div class="reihe eng">${d.out.map((o, i) => `<button class="knopf hell" data-tu="inOut" data-a="${i}">👔 ${esc(o.n)}</button>`).join('')}<button class="knopf hell" data-tu="inOutNeu" ${d.out.length >= 12 ? 'disabled' : ''}>＋ Zusammenstellung merken</button>${d.out.length ? '<button class="knopf hell" data-tu="inOutListe">✏️</button>' : ''}<label class="knopf hell"><input type="checkbox" id="inAuto" ${d.auto ? 'checked' : ''}> passt sich dem Wetter an</label></div>`}<div class="in_reiter" style="margin:8px 0 6px">${Object.entries(SLOTS).map(([s, [b, n]]) => `<button data-tu="inSlot" data-a="${s}" class="${s === slot ? 'an' : ''}">${b} ${n}</button>`).join('')}</div><div class="gitter in_waren">${waren()}</div></div></div>${la && !UI.offen ? '' : `<p style="margin:8px 0 0"><button class="knopf hell" data-tu="besuch" data-a="${k.id}">Zurück zu ${esc(k.name)}</button></p>`}`);
    $('#blatt .karte').classList.add('breit'); if (alt) $('#blatt .karte').style.animation = 'none'; { const c = $('#inMode'), m = Math.min(2, devicePixelRatio || 1) * 1.3; c.width = Math.max(200, Math.round(c.clientWidth * m)); c.height = Math.max(240, Math.round(c.clientHeight * m)); } A.v = Atelier.vorschau($('#inMode'), A.q); A.v.nah = slot === 'hut' || slot === 'brille'; A.v.n = +A.v.nah; A.v.dreh = slot === 'tasche' ? 2.7 : dr > 2 ? .3 : dr; $('.in_waren').scrollTop = roll; $('.in_mode .in_reiter').scrollLeft = rr; const an = $('.in_mode .in_reiter .an'), b = $('.in_mode .in_reiter'); if (an && (an.offsetLeft < b.scrollLeft || an.offsetLeft + an.offsetWidth > b.scrollLeft + b.clientWidth)) b.scrollLeft = an.offsetLeft - 20;
    const w = $('#inWer'); if (w) w.onchange = () => laden(w.value); const f = $('#inFilter'); if (f) f.onchange = () => { A.filter = f.value; $('.in_waren').innerHTML = waren(); }; const au = $('#inAuto'); if (au) au.onchange = () => { d.auto = au.checked; abgleich(k); speichern(); };
  }
  Object.assign(TU, { inSlot(s) { A.slot = s; mal(); }, inLaden(id) { laden(id); }, inSchrank(id) { schrank(id); }, inAnp(id) { const q = A.q, s = A.slot; setze(q, s, id && anhat(q, s) !== id ? id : null); A.v.neu(); const r = $('.in_waren'), t = r.scrollTop; r.innerHTML = waren(); r.scrollTop = t; $('#inKn').innerHTML = knoepfeU(); },
    inTrag() { const { k, q } = A, beutel = [q.kleid, q.hut, ...Object.values(q.look.an || {})].filter(i => i && !k.schrank.includes(i)); uebernimm(k, q, beutel); if (beutel.length) { const i = beutel[0]; for (const x of beutel.slice(1)) { geben(x, -1); if (!k.schrank.includes(x)) k.schrank.push(x); k.geschmack[x] = geschmack(k, ALLES[x]); if (k.geschmack[x]) zieh(k, x); Haken.los('geschenk', k, ALLES[x], k.geschmack[x]); } return TU.schenk(k.id + ':' + i); } speichern(); Insel.laeufer(); TU.besuch(k.id, null, waehle(['Na, wie sehe ich aus?','Darin kann ich mich sehen lassen!','Sitzt, passt und hat Luft.','Jetzt noch ein Spiegel, der Komplimente macht.','So gehe ich heute vor die Tür!']), 'froh'); },
    inKaufA() { const { k, q } = A, neu = [q.kleid, q.hut, ...Object.values(q.look.an || {})].filter(i => i && !k.schrank.includes(i)), zahl = neu.filter(i => !S.beutel[i]), p = zahl.reduce((s, i) => s + wert(i), 0); if (!neu.length || p > S.perlen) return; geld(-p); for (const i of zahl) geben(i); A.laden = false; TU.inTrag(); }, inKaufB() { const { k, q } = A, i = [q.kleid, q.hut, ...Object.values(q.look.an || {})].find(i => i && !k.schrank.includes(i)); if (!i || wert(i) > S.perlen) return; geld(-wert(i)); geben(i); speichern(); UI.meldung(ALLES[i].name + ' liegt jetzt im Beutel.', '🎒'); mal(true); },
    inOut(i) { const { k } = A, o = D(k).out[+i]; if (!o) return; const da = x => x && ALLES[x] && k.schrank.includes(x) ? x : null; A.q.kleid = da(o.kleid); A.q.hut = da(o.hut); A.q.look.an = {}; for (const s in o.an) if (da(o.an[s])) A.q.look.an[s] = o.an[s]; mal(true); }, inOutNeu() { const q = A.q, d = D(A.k), nur = i => i && A.k.schrank.includes(i) ? i : null; d.out.push({ n:'Nummer ' + (d.out.length + 1), kleid:nur(q.kleid), hut:nur(q.hut), an:Object.fromEntries(Object.entries(q.look.an || {}).filter(([, i]) => nur(i))) }); speichern(); UI.meldung('Zusammenstellung gemerkt.', '👔'); mal(true); },
    inOutListe() { const d = D(A.k); UI.blatt('Zusammenstellungen', d.out.map((o, i) => `<div class="zeile"><span style="width:70px">${figur({ look:{ ...A.k.look, an:o.an }, kleid:o.kleid, hut:o.hut, kind:A.k.kind })}</span><input type="text" maxlength="20" value="${esc(o.n)}" data-out="${i}" aria-label="Name"><button class="knopf hell" data-tu="inOutWeg" data-a="${i}">🗑️</button></div>`).join('') + '<p><button class="knopf" data-tu="inOutZu">Fertig</button></p>'); document.querySelectorAll('[data-out]').forEach(e => { e.onchange = () => { const t = e.value.trim().slice(0, 20); if (t) d.out[+e.dataset.out].n = t; speichern(); }; }); }, inOutWeg(i) { D(A.k).out.splice(+i, 1); speichern(); TU.inOutListe(); }, inOutZu() { mal(); } });
  function uebernimm(k, q, ohneL) { const nur = i => i && !ohneL.includes(i) && ALLES[i] ? i : null; k.kleid = nur(q.kleid); k.hut = nur(q.hut); D(k).an = nurOk(Object.fromEntries(Object.entries(q.look.an || {}).filter(([, i]) => nur(i)))); abgleich(k); }
  const gibAlt = TU.gib; TU.gib = a => a.endsWith(':kleid') ? schrank(a.split(':')[0]) : gibAlt(a); const ortAlt = TU.ort; TU.ort = id => id === 'schneider' && S.leute.length >= ORTE.find(o => o.id === 'schneider').ab ? laden() : ortAlt(id);
  // Bewohner ändern: der Editor zeigt die eigenen Sachen ohne Wetterkleidung; eine neu gewählte Hose zählt
  const edA = TU.editor; TU.editor = id => { const k = id && person(id); if (k) { const an = nurOk(D(k).an); if (Object.keys(an).length) k.look.an = an; else delete k.look.an; } edA(id); }; const teA = TU.edTeil; TU.edTeil = a => { const l = UI.entwurf?.look; if (l?.an && a.startsWith('unten:')) delete l.an.unten; if (l?.an && a.startsWith('brille:')) delete l.an.brille; teA(a); }; const feA = TU.edFertig; TU.edFertig = () => { const e = UI.entwurf, da = e && new Set(S.leute.map(k => k.id)); feA(); if (!e || UI.entwurf) return; const k = e.id ? person(e.id) : S.leute.find(k => !da.has(k.id)); if (k) { D(k).an = nurOk(k.look.an); abgleich(k); Insel.laeufer(); speichern(); } };
  Haken.auf('einzug', k => { const v = stil(k), start = []; for (const s of ['oben','unten','schuhe','jacke','schal','hut']) { const l = L[s].filter(i => ALLES[i].slot && ALLES[i].preis < 62 && !ALLES[i].st?.includes('q')).sort((a, b) => [...ALLES[b].st].reduce((s, x) => s + (v[x] || 0), 0) - [...ALLES[a].st].reduce((s, x) => s + (v[x] || 0), 0)).slice(0, 12); start.push(waehle(l)); } for (const i of start) if (!k.schrank.includes(i)) k.schrank.push(i); });
  Stil('.in_mode{display:grid;grid-template-columns:minmax(210px,300px) minmax(0,1fr);gap:16px;height:calc(100% - 58px);min-height:0}.in_puppe{display:flex;flex-direction:column;gap:9px;min-height:0;background:linear-gradient(#cfeaf4,#f6ecd6);border-radius:20px;padding:10px}.in_puppe canvas{flex:1;min-height:0;width:100%;object-fit:contain;cursor:grab}.in_unter{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.in_unter .knopf{font-size:15px;padding:9px 13px}.in_rechts{display:flex;flex-direction:column;min-height:0;min-width:0}.in_waren{overflow:auto;align-content:start;flex:1;padding:10px 6px;grid-template-columns:repeat(auto-fill,minmax(112px,1fr))}.in_rechts .in_reiter{flex:none}.in_rechts .knopf{font-size:14px;padding:7px 11px}@media(max-width:700px){.in_mode{grid-template-columns:1fr;grid-template-rows:36% minmax(0,1fr);gap:8px}.in_puppe{flex-direction:row;padding:6px}.in_puppe canvas{width:52%;flex:none}.in_unter{flex-direction:column;flex:1}.in_waren{grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}}');
  return { liste:s => (L[s] || []).map(i => ALLES[i]), slots:SLOTS, stile:STIL, zieh, traegt, an:k => ({ oben:k.kleid, hut:k.hut, ...D(k).an }), schrank, laden, zufall:zufallAn, abgleich, passend, stil, wert, lage, outfit:(k, i) => { const o = D(k).out[i]; if (o) { uebernimm(k, { kleid:o.kleid, hut:o.hut, look:{ an:o.an } }, []); Insel.laeufer(); } }, _a:() => A };
})();

/* ==================== AUSSEHEN ====================
   Zusätze stehen in look.plus und reisen mit dem Aussehen mit: f Frisur (gilt nur, solange look.haare = fh bleibt), b Bart (bh), st Strähnenfarbe,
   li Lippen, ld Lider, wa Wangen (Farben), pu Sommersprossen, ma Bemalung mit Farbe mf, fo Körperform, ha Hautdetail. Aussehen.zufall(look) würfelt Zusätze. */
const Aussehen = window.Aussehen = (() => {
  const { T, V, TAU, misch, klemm, stufe, rausch, hex, einmal, leinwand, kugel, reif, rohr, netz, gruppe, matt, saft } = Inhalte, PI = Math.PI, HEX = /^#[0-9a-f]{6}$/i;
  const FRISUR = [['Stoppelkopf',[.5,-.35,.85,1.5,.012,60,.004,0,''],['glatt']],['Igel',[.5,-.35,.85,1.5,.03,20,.01,0,''],['stachel',64,.3,.085]],['Wuschelkopf',[.36,-.42,.9,1.5,.13,17,.03,.02,''],['wusch',70]],['Elfenschnitt',[.26,-.35,.8,1.4,.07,26,.016,0,'schraeg'],['zipfel']],['Topfschnitt',[.16,.02,1.6,2.4,.12,34,.008,0,'pony'],['glatt']],['Nach hinten gekämmt',[.62,-.42,.85,1.5,.05,34,.012,0,''],['glatt']],['Kurzer Mittelscheitel',[.42,-.3,.9,1.4,.12,22,.02,0,'mitte'],[]],['Hohe Tolle',[.56,-.3,.85,1.5,.035,30,.008,0,''],['tolle',.72,.8]],
    ['Seiten kurz, oben lang',[.5,-.3,.85,1.5,.018,60,.004,0,''],['deck',.24]],['Bürste',[.55,-.3,.85,1.5,.02,50,.005,0,''],['buerste']],['Kamm kurz',[.5,-.3,.85,1.5,.01,60,.003,0,''],['iro',.34,.13]],['Kamm hoch',[.5,-.3,.85,1.5,.01,60,.003,0,''],['iro',.78,.1]],['Glatter Bob',[.3,-.72,.75,1.1,.13,38,.008,0,'mitte'],['glatt']],['Bob mit Pony',[.17,-.66,.85,1.15,.14,32,.012,0,'pony'],[]],['Schräger Bob',[.3,-.62,.7,1.1,.14,34,.01,0,'asym'],['glatt']],['Kinnlange Wellen',[.42,-.85,.75,1.15,.19,16,.03,.06,'scheitel'],[]],
    ['Vorne kurz, hinten lang',[.4,-1.7,1.5,2.1,.12,24,.022,.02,''],[]],['Lang und glatt',[.56,-3.5,.75,1.15,.13,34,.012,0,'mitte'],[]],['Lange Wellen',[.46,-2.9,.8,1.15,.22,15,.034,.09,'scheitel'],[]],['Lang mit Pony',[.18,-2.5,.85,1.15,.15,28,.018,0,'pony'],[]],['Halb hochgesteckt',[.55,-2.3,.8,1.15,.14,26,.02,.02,''],['dutt',0,.86,-.42,.23]],['Hoher Pferdeschwanz',[.56,-.42,.85,1.5,.05,34,.014,0,''],['schwanz',0,.78,2.1,.27]],['Tiefer Pferdeschwanz',[.5,-.45,.85,1.5,.06,34,.014,0,'scheitel'],['schwanz',0,-.18,1.9,.22]],['Seitenschwanz',[.48,-.42,.85,1.5,.07,28,.016,0,'scheitel'],['seite',1.25,.2]],
    ['Zwei hohe Zöpfe',[.24,-.4,.9,1.4,.08,28,.014,0,'pony'],['hoch2',1.35,.2]],['Langer Flechtzopf',[.52,-.42,.85,1.5,.06,32,.016,0,''],['flecht',0,-.1,-1,2.4,.13]],['Flechtzopf über der Schulter',[.44,-.42,.85,1.5,.09,26,.02,0,'scheitel'],['flechtvorn']],['Vier Zöpfchen',[.42,-.4,.9,1.5,.05,30,.012,0,'mitte'],['vier']],['Zwei Dutts',[.4,-.42,.9,1.5,.06,30,.014,0,'mitte'],['dutt2']],['Riesendutt',[.56,-.42,.85,1.5,.05,34,.014,0,''],['dutt',0,1.12,-.12,.56]],['Tiefer Dutt',[.46,-.42,.85,1.5,.07,28,.014,0,'scheitel'],['dutt',0,-.2,-1.02,.32]],['Lockenpony',[.34,-.6,.85,1.3,.12,14,.02,0,''],['locken',420,.1,-.55,.17,.8]],
    ['Lockenturm',[.55,-.3,.85,1.5,.03,20,.004,0,''],['lockturm']],['Große Lockenmähne',[.4,-1.5,.8,1.2,.34,18,.03,.02,''],['locken',560,.3,-1.45,.21,1.4]],['Riesige Kugelkrause',[.42,-.55,.95,1.4,.62,40,.03,.02,''],['locken',760,.58,-.5,.17,.6]],['Zwei Krausbälle',[.45,-.42,.9,1.5,.04,40,.008,0,'mitte'],['puff2']],['Lange Filzzöpfe',[.5,-.4,.85,1.5,.05,24,.016,0,''],['rasta',44,-1.55,.09]],['Kurze Filzzöpfe',[.5,-.4,.85,1.5,.05,24,.016,0,''],['rasta',50,-.8,.095]],['Geflochtene Reihen',[.52,-.4,.85,1.5,.008,60,.002,0,''],['reihen']],['Locken mit Stirnband',[.5,-.5,.85,1.4,.16,20,.02,0,''],['locken',420,.14,-.45,.17,.7,'band']],
    ['Kranz mit Restlocke',[-.02,-.42,1.2,1.5,.05,24,.01,0,'kranz'],['restlocke']],['Drübergekämmt',[-.02,-.42,1.2,1.5,.05,24,.01,0,'kranz'],['drueber']]];
  const BART = [['Spitzbart'],['Langer Vollbart'],['Zwirbelbart'],['Walrossbart'],['Geflochtener Kinnbart'],['Backenbart mit Brücke'],['Seefahrerbart'],['Kinnfleck'],['Strichbart'],['Zweizipfelbart'],['Lockenbart'],['Zottelbart']];
  const LISTE = { f:['keine', ...FRISUR.map(f => f[0])], b:['keiner', ...BART.map(b => b[0])], pu:['keine','Nase und Wangen','Überall','Ein paar Muttermale','Schönheitsfleck','Fein und hell','Sonnennase','Zwei dunkle Punkte'], ma:['keine','Schmetterling','Regenbogenwange','Sternenbogen','Herzchen','Blumenranke','Schnurrhaare','Tigerstreifen','Hasennase','Pünktchenbogen','Fanstreifen','Sonnenauge','Wellen','Mond und Sterne','Augenband','Eisblumen','Kleeblatt'], fo:['normal','Kugelbauch','Breite Schultern','Zart','Birne','Kräftig','Sanduhr','Lange Beine','Große Hände und Füße'], ha:['keins','Helle Hautflecken','Lachfalten','Narbe an der Braue','Kratzer am Kinn','Müde Augen','Grübchen','Großes Muttermal','Brillenrand vom Urlaub'] };
  const NAMEN = { f:'Weitere Frisuren', b:'Weitere Bärte', pu:'Sommersprossen und Punkte', ma:'Gesichtsbemalung', fo:'Körperform', ha:'Haut', st:'Strähnen', li:'Lippenfarbe', ld:'Lidschatten', wa:'Wangenfarbe', mf:'Farbe der Bemalung' }, FARBEN = { st:['#f2c53d','#e2574c','#f06a90','#8059b8','#35a3c9','#6fbf73','#f4f1ea','#8c5a34'], li:['#c9434f','#e2708a','#a8324a','#7a2f4a','#d9713a','#5a3a6a','#c98a7a'], ld:['#7fb3d8','#a88cc8','#8cc79a','#e8a07a','#d9b04a','#5a5f7a','#e08ab0'], wa:['#e2533f','#f07a90','#d9713a','#b04a6a'], mf:['#e2574c','#f2c53d','#3f8fe0','#6fae3f','#8059b8','#f06a90','#2f3038','#ffffff'] };
  function sauber(p) { const o = {}; if (!p || typeof p !== 'object') return o; for (const [n, l] of Object.entries(LISTE)) if (Number.isInteger(p[n]) && p[n] > 0 && p[n] < l.length) o[n] = p[n]; for (const n of ['fh','bh']) if (Number.isInteger(p[n]) && p[n] >= 0 && p[n] < 40) o[n] = p[n]; for (const n in FARBEN) if (HEX.test(p[n] || '')) o[n] = p[n]; return o; }
  /* ---------- Haare ---------- */
  const haar = (f, st, wx = 3) => !st ? M3.haarstoff(f, wx) : einmal(['haar', M3.STIL, f, st, wx].join(), () => { const c = leinwand(256), x = c.getContext('2d'); x.fillStyle = f; x.fillRect(0, 0, 256, 256); x.fillStyle = st; for (const [a, b] of [[16,30],[104,22],[172,34]]) { x.beginPath(); x.moveTo(a, 0); x.lineTo(a + b, 0); x.lineTo(a + b * .8, 256); x.lineTo(a + b * .2, 256); x.fill(); } x.globalCompositeOperation = 'multiply'; x.drawImage(M3.zeichnung('haar', 1, 1).image, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(wx, 1); t.anisotropy = 4; t.colorSpace = T.SRGBColorSpace; const m = M3.cel(f, 'haar', { map:t, statt:true, side:T.DoubleSide }); return m; });
  function straehnen(liste, mat, seiten = 5) { const p = [], uv = [], ix = [], q = new T.Vector3(), b = new T.Vector3(), e = new T.Vector3(); for (const [pts, dick, platt = 1] of liste) { const o = p.length / 3, n = pts.length; for (let i = 0; i < n; i++) { const t = pts[Math.min(n - 1, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize(), aus = V(pts[i].x, pts[i].y * .4, pts[i].z).normalize(); q.crossVectors(t, aus).normalize(); b.crossVectors(q, t); for (let a = 0; a <= seiten; a++) { const w = a / seiten * TAU; e.copy(pts[i]).addScaledVector(q, Math.cos(w) * dick[i]).addScaledVector(b, Math.sin(w) * dick[i] * platt); p.push(e.x, e.y, e.z); uv.push(a / seiten * .22 + o * .013, i / n); } } for (let i = 0; i < n - 1; i++) for (let a = 0; a < seiten; a++) { const c = o + i * (seiten + 1) + a, f = c + seiten + 1; ix.push(c, c + 1, f, f, c + 1, f + 1); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return netz(g, mat); }
  const wurst = (p, r, mat) => M3.haar.wurst(p, r, mat, 12, 16), locke = (stellen, r, lang, mat) => M3.haar.ballen(stellen.map((p, i) => [p.x, p.y, p.z, r * 1.32 * (.85 + rausch(i + 9) * .32)]), mat);
  const geflecht = (kurve, r, n, mat) => { const k = new T.CatmullRomCurve3(kurve.map(q => V(...q))), F = k.computeFrenetFrames(n); return straehnen([0, 1, 2].map(q => { const pts = [], dick = []; for (let i = 0; i <= n; i++) { const u = i / n, w = u * n * .5 + q * 2.0944, g = r * (1 - u * .4); pts.push(k.getPointAt(u).addScaledVector(F.normals[i], Math.sin(w) * g).addScaledVector(F.binormals[i], Math.sin(w * 2) * g * .62)); dick.push(g * .95 * Math.min(1, u * 9 + .5)); } return [pts, dick]; }), mat, 7); };
  function frisur(nr, l, k, G, st) {
    const [, h0, teil] = FRISUR[nr - 1], lang = h0[1] < -1, h = [Math.max(h0[0], h0[8] === 'kranz' ? -.02 : /pony|schraeg/.test(h0[8]) ? .31 : .36), lang ? -1 - (-1 - h0[1]) * .56 : h0[1], h0[2] + .08, h0[3] + .02, h0[4] * .5, klemm(Math.round(h0[5] * .28), 4, 10), Math.min(.075, h0[6] * 2.4 + .012), h0[7] * .6, h0[8]], [f, b, a1, a2, vol, zahl, tiefe, welle, art] = h, lockig = /^(locken|lockturm|puff2)$/.test(teil[0]), mat = lockig ? M3.haarstoff(l.haar, 1, true) : haar(l.haar, st), fein = mat, K = k.H, gummi = M3.stoff(st ? hex(st) : '#e2574c'), linie = M3.haar.haarlinie(h), wuchs = M3.haar.wuchsVon(k);
    const verteilt = (n, plus, min) => { const p = []; for (let i = 0; i < n; i++) { const th = (i * 2.39996) % TAU - PI, t = 1 - (1 - min) * (i + .5) / n; if (t > linie(th) + .02) p.push(wuchs(t, th, plus)); } return p; };
    G.add(M3.haar.kappe(k, h, mat, /^(rasta|reihen|iro|deck|buerste|lockturm)$/.test(teil[0]) || nr === 1 ? { dick:.035 } : {}));
    const dutt = (x, y, z, r) => { G.add(kugel(r, mat, x, y, z, 1, .88, 1, 22)); const p = []; for (let i = 0; i < 3; i++) { const w0 = i * 1.257, q = [], d = []; for (let j = 0; j < 12; j++) { const u = j / 11, w = w0 + u * 3.4, e = (u - .5) * 2.4; q.push(V(x + Math.cos(w) * Math.cos(e) * r * 1.01, y + Math.sin(e) * r * .9, z + Math.sin(w) * Math.cos(e) * r * 1.01)); d.push(r * .2 * Math.sin(PI * (.08 + u * .84))); } p.push([q, d]); } G.add(straehnen(p, fein)); }, ab = (x, y, z, r) => { const g = reif(r, .045, gummi, x, y, z); return g; };
    ({ glatt() {}, wusch() { const l3 = [], nn = 40; for (let i = 0; i < nn; i++) { const th = (i * 2.39996) % TAU - PI, t = 1 - .75 * i / nn; if (t < linie(th) + .04) continue; const p = wuchs(t, th, vol * .8), r = p.clone().normalize().add(V((rausch(i) - .5) * 1.4, .5, (rausch(i + 5) - .5) * 1.2)).normalize(), e = p.clone().addScaledVector(r, .26 + rausch(i + 9) * .14); l3.push([[p, p.clone().lerp(e, .5).add(V(0, .03, 0)), e], [.13, .095, .004], .8]); } G.add(straehnen(l3, fein)); }, zipfel() { G.add(straehnen([-1, 1].flatMap(s => [0, 1].map(q => [[k.punkt(.1 - q * .1, s * 1.35, .06), k.punkt(-.12 - q * .1, s * 1.28, .06), k.punkt(-.36 - q * .06, s * 1.12, .03)], [.05, .05, .006], .5])), fein)); }, stachel() { const geo = [], [, n, lg, rd] = teil; for (let i = 0; i < n; i++) { const th = (i * 2.39996) % TAU - PI, t = 1 - 1.3 * i / n; if (t < linie(th) + .05) continue; const p = k.punkt(t, th, .02), r = p.clone().normalize().add(V(0, .3, 0)).normalize(); geo.push([[p, p.clone().addScaledVector(r, lg * .5), p.clone().addScaledVector(r, lg)], [rd, rd * .7, .003]]); } G.add(straehnen(geo, fein)); }, buerste() { G.add(netz(M3.flaeche((u, v) => { const a = u * TAU, r = Math.min(1, v * 1.9), y = v < .53 ? .3 : .3 * (1 - (v - .53) / .47); return V(Math.sin(a) * k.W * .74 * r * (1 + (v > .53 ? (v - .53) * .22 : 0)), K * .82 + y + Math.sin(a * 40) * .008, Math.cos(a) * k.D * .8 * r - .04); }, 80, 16, true), mat)); },
      tolle() { const [, hh, br] = teil; G.add(netz(M3.flaeche((u, v) => { const a = (.5 - u) * PI, z = v * PI, r = Math.sin(z); return V(Math.sin(a) * k.W * br * Math.pow(r, .5), K * .66 + Math.cos(a) * hh * r * (1.2 - v * .5) + Math.sin(a * 13) * .012, k.D * .95 - v * 1.4 * k.D); }, 40, 24), mat)); }, deck() { const l3 = []; for (let i = 0; i < 54; i++) { const z = 1 - i / 54 * 1.7, s = (rausch(i) - .3) * .5, p0 = V(-k.W * .55, 0, z * k.D * .75), t = .92; const pts = Array.from({ length:8 }, (_, q) => { const u = q / 7, x = misch(-k.W * .5, k.W * (.92 + rausch(i + 3) * .12), u), r = Math.sqrt(Math.max(.05, 1 - (x / (k.W * 1.08)) ** 2 - (z * .72) ** 2 * .9)); return V(x, K * r * .98 + teil[1] * Math.sin(PI * (.25 + u * .6)) * (1 - Math.abs(z) * .25) - (u > .85 ? .08 : 0), z * k.D * .82 + s * .1 * u); }); l3.push([pts, pts.map((_, q) => .075 * Math.sin(PI * (.12 + q / 7 * .8)) + .004), .55]); } G.add(straehnen(l3, fein)); }, iro() { const l3 = [], [, hh, br] = teil; for (let i = 0; i < 46; i++) { const w = -.55 + i / 45 * 2.5, y = Math.cos(w) * K, z = -Math.sin(w) * k.D * 1.08, p = V((rausch(i) - .5) * br, y, z), r = V((rausch(i + 4) - .5) * .12, Math.cos(w), -Math.sin(w)).normalize(), g = hh * (.72 + Math.sin(PI * i / 45) * .4); l3.push([[p, p.clone().addScaledVector(r, g * .55), p.clone().addScaledVector(r, g)], [.1, .085, .006], 1]); } G.add(straehnen(l3, fein, 6)); },
      dutt() { const [, x, y, z, r] = teil; dutt(x, y * K, z * (z < -.9 ? k.D * 1.08 : 1), r); G.add(ab(x, y * K - (y > .5 ? r * .72 : 0), z, r * .72)); }, dutt2() { for (const s of [-1, 1]) dutt(s * k.W * .68, K * .86, -.1, .27); }, schwanz() { const [, , y, lg, r] = teil, z = -k.D * (y > .4 ? .82 : 1.08), yy = y * K; G.add(kugel(r * .62, gummi, 0, yy, z), wurst([[0, yy, z * .95],[0, yy + (y > .4 ? .2 : -.02), z - .36],[0, yy - lg * .24, z - .52],[0, yy - lg * .52, z - .38],[.03, yy - lg * .74, z - .46]], [r * .5, r * 1.08, r * 1.2, r * .85, .02], mat)); }, seite() { const [, lg, r] = teil, x = k.W * .92; G.add(kugel(r * .7, gummi, x, -.1, .1), wurst([[x * .9, -.05, .1],[x + .24, -.02, .16],[x + .28, -lg * .4, .3],[x + .12, -lg * .78, .36]], [r * .6, r * 1.15, r * 1.1, .02], mat)); }, hoch2() { const [, lg, r] = teil; for (const s of [-1, 1]) { const x = s * k.W * .82, y = K * .62; G.add(kugel(r * .65, gummi, x, y, -.12), wurst([[x * .9, y, -.12],[x + s * .34, y + .16, -.12],[x + s * .52, y - lg * .45, -.05],[x + s * .36, y - lg * .86, .04]], [r * .5, r * 1.2, r * 1.15, .02], mat)); } },
      flecht() { const z = -k.D * 1.08; G.add(geflecht([[0,-.05,z],[0,-.45,z - .16],[0,-1.0,z - .16],[.04,-1.6,z - .22]], .17, 36, fein), kugel(.09, gummi, .04, -1.63, z - .22), kugel(.13, fein, .05, -1.76, z - .23, .8, 1.4, .8, 12)); }, flechtvorn() { G.add(geflecht([[k.W * .85,-.2,-.35],[k.W + .1,-.55,.1],[k.W * .88,-.95,.5],[k.W * .74,-1.45,.6]], .16, 34, fein), kugel(.085, gummi, k.W * .74, -1.48, .6), kugel(.12, fein, k.W * .74, -1.6, .6, .8, 1.4, .8, 12)); }, vier() { for (const [x, z, y] of [[-.72,.22,.72],[.72,.22,.72],[-.8,-.42,.5],[.8,-.42,.5]]) G.add(kugel(.08, gummi, x * k.W, y * K, z), wurst([[x * k.W, y * K, z],[x * (k.W + .3), y * K + .24, z * 1.1],[x * (k.W + .5), y * K + .1, z * 1.15]], [.07, .13, .012], mat)); }, locken() { const [, n, plus, min, r, lg, bd] = teil; if (plus > .4) G.add(locke(verteilt(70, plus * .45, min), r * 1.5, lg, fein)); G.add(locke(verteilt(Math.round(n * .3), plus, min), r, lg, fein)); if (bd) { const q = reif(1, .085, gummi, 0, K * .42, -.02); q.scale.set((k.W + .2) * .96, (k.D + .2) * .98, 1.5); q.rotation.x = PI / 2 - .12; G.add(q); } }, lockturm() { const p = []; for (let i = 0; i < 58; i++) { const u = i / 58, w = i * 2.4, r = (.42 - u * .1) * (.6 + rausch(i) * .5); p.push(V(Math.cos(w) * r, K * .82 + u * 1.05, Math.sin(w) * r - .05)); } G.add(locke(p, .17, .8, fein), kugel(.36, mat, 0, K + .3, -.05, 1, 1.5, 1, 18)); },
      puff2() { for (const s of [-1, 1]) { const m = V(s * (k.W * .92), K * .82, -.12), p = []; for (let i = 0; i < 46; i++) { const y = 1 - (i + .5) / 23, r = Math.sqrt(Math.max(0, 1 - y * y)), w = i * 2.4; p.push(V(m.x + Math.cos(w) * r * .34, m.y + y * .32, m.z + Math.sin(w) * r * .34)); } G.add(kugel(.32, mat, m.x, m.y, m.z, 1, .95, 1, 18), locke(p, .125, .5, fein), kugel(.12, gummi, m.x * .8, m.y * .86, m.z)); } }, rasta() { const [, n, bis, r] = teil, l3 = []; for (let i = 0; i < n; i++) { const th = (i * 2.39996) % TAU - PI, t0 = .96 - rausch(i) * .5, vorn = Math.abs(th) < .95, e = vorn ? linie(th) + .02 : bis - rausch(i + 40) * .35, s = 10, pts = [], dick = []; if (vorn && t0 < e + .1) continue; for (let q = 0; q < s; q++) { const u = q / (s - 1), t = misch(t0, e, u), z = vorn ? th : th + (rausch(i + 70) - .5) * .25 * u; pts.push(wuchs(Math.min(.985, t), z, .05 + r * .7 + Math.sin(u * 9 + i) * .02)); dick.push(r * (.8 + .22 * Math.sin(u * 30 + i)) * (1 - stufe(.88, 1.05, u) * .8)); } l3.push([pts, dick]); } G.add(straehnen(l3, fein, 7)); for (let i = 3; i < n; i += 9) { const p = l3[i]?.[0]; if (p) G.add(kugel(r * 1.35, saft(i % 2 ? 'f2c53d' : '35a3c9'), p[7].x, p[7].y, p[7].z, 1, .8, 1, 10)); } }, reihen() { const l3 = []; for (let i = -5; i <= 5; i++) { const pts = [], dick = []; for (let q = 0; q < 40; q++) { const w = -.72 + q / 39 * 2.75, x = Math.sin(i * .27) * k.W * (.96 + .05 * Math.sin(w)), r = Math.sqrt(Math.max(.03, 1 - (x / k.W) ** 2)); pts.push(V(x, Math.cos(w) * K * r + .015, -Math.sin(w) * k.D * 1.08 * r)); dick.push(.052 + .02 * Math.sin(q * 1.9)); } l3.push([pts, dick]); const e = pts.at(-1); l3.push([[e, e.clone().add(V(0, -.22, -.05)), e.clone().add(V(0, -.5, 0))], [.055, .05, .012]]); } G.add(straehnen(l3, fein, 6)); }, restlocke() { G.add(locke([V(-.06, K + .02, .1), V(.08, K + .03, .04), V(0, K + .04, -.08)], .2, 1.2, fein)); }, drueber() { const l3 = []; for (let i = 0; i < 9; i++) { const z = .42 - i * .1, pts = Array.from({ length:9 }, (_, q) => { const x = misch(-k.W * .97, k.W * .82, q / 8), r = Math.sqrt(Math.max(.04, 1 - (x / (k.W * 1.02)) ** 2 - z * z * .7)); return V(x, K * r + .02, z * k.D + (rausch(i) - .5) * .05 * q / 8); }); l3.push([pts, pts.map((_, q) => .034 * Math.sin(PI * (.2 + q / 8 * .74)) + .003), .5]); } G.add(straehnen(l3, fein)); } })[teil[0] || 'glatt']?.();
  }
  /* ---------- Bärte ---------- */
  function bart(nr, l, k, G) {
    const mat = haar(dunkler(l.haar, .92), null, 2), fein = mat, { my, mb } = M3.gesichtsmass(l), mt = my / k.H, auf = (x, y, p = .02) => V(x, my + y, k.vorn(x, my + y, p)), kinn = -k.H * .97;
    const schale = (o, u, br, plus) => G.add(M3.haar.bartschale(k, o, u, br, plus, mat)), schnurr = (d = 1, l2 = .1) => { for (const s of [-1, 1]) G.add(wurst([auf(s * .005, .085), auf(s * .1, .09, .035), auf(s * (mb + .06), .05, .03), auf(s * (mb + l2 + .04), .0, .012)], [.045 * d, .062 * d, .045 * d, .008], mat)); }, voll = p => schale(th => misch(mt - .1, -.05, stufe(.2, .95, Math.abs(th))), -.985, 1.42, p);
    const haengt = (n, br, lang, dick = .05, spitz = .4) => { const l3 = []; for (let i = 0; i < n; i++) { const u = (i + .5) / n * 2 - 1, th = u * br, p = k.punkt(-.62 - (1 - Math.abs(u)) * .3, th, .05), lg = lang * (1 - Math.abs(u) * .45) * (.85 + rausch(i) * .3); l3.push([[p, p.clone().add(V(-p.x * spitz * .3, -lg * .5, .06)), p.clone().add(V(-p.x * spitz, -lg, -.02))], [dick, dick, .004], .8]); } G.add(straehnen(l3, fein, 6)); };
    [() => { schale(th => mt - .13 - th * th * .3, -.985, .4, .1); G.add(wurst([[0, kinn + .12, k.D * .5],[0, kinn - .16, k.D * .62],[0, kinn - .46, k.D * .6]], [.17, .12, .008], mat)); schnurr(); }, () => { voll(.13); schnurr(1.1); haengt(20, 1.1, .85, .16); }, () => { for (const s of [-1, 1]) G.add(wurst([auf(0, .11), auf(s * .14, .1, .04), auf(s * (mb + .08), .07, .04), auf(s * (mb + .2), .17, .06), auf(s * (mb + .14), .25, .07), auf(s * (mb + .08), .2, .08)], [.04, .06, .042, .028, .018, .006], mat)); }, () => { const l3 = []; for (let i = 0; i < 26; i++) { const x = (i / 25 * 2 - 1) * (mb + .08); l3.push([[auf(x * .6, .16, .02), auf(x * .95, .07, .07), auf(x * 1.1, -.1 - (1 - Math.abs(i / 12.5 - 1)) * .02, .05)], [.05, .06, .008], .7]); } G.add(straehnen(l3, fein, 6)); }, () => { schale(th => mt - .13 - th * th * .3, -.985, .42, .1); G.add(geflecht([[0, kinn + .08, k.D * .55],[0, kinn - .2, k.D * .68],[0, kinn - .5, k.D * .66],[0, kinn - .8, k.D * .6]], .08, 30, fein), kugel(.06, saft('f2c53d'), 0, kinn - .82, k.D * .6)); schnurr(); }, () => { schnurr(1.2, .16); for (const s of [-1, 1]) { G.add(netz(M3.flaeche((a, v) => k.punkt(misch(.2, -.62, v), s * misch(.62 + .3 * (1 - v), 1.5, a), .012 + .08 * Math.sin(a * PI) * Math.sin(PI * Math.min(1, v + .15))), 14, 18), mat), wurst([auf(s * (mb + .08), .03, .02), k.punkt(-.42, s * .72, .05), k.punkt(-.36, s * .95, .06)], [.03, .055, .05], mat)); } }, () => { schale(th => misch(mt - .17, -.02, stufe(.12, .9, Math.abs(th))), -.985, 1.42, .13); haengt(14, 1, .24, .14, .1); }, () => schale(th => mt - .11 - th * th * 2, mt - .3, .17, .05), () => { for (const s of [-1, 1]) G.add(rohr([auf(s * .015, .085, .008), auf(s * mb * .6, .075, .008), auf(s * (mb + .05), .035, .006)], .015, fein, 10)); }, () => { voll(.1); schnurr(); for (const s of [-1, 1]) G.add(wurst([[s * .12, kinn + .14, k.D * .5],[s * .2, kinn - .14, k.D * .64],[s * .28, kinn - .52, k.D * .62]], [.16, .12, .008], mat)); }, () => { voll(.1); schnurr(1.1); const p = []; for (let i = 0; i < 62; i++) { const th = (rausch(i) * 2 - 1) * 1.3, o = misch(mt - .16, -.1, stufe(.2, .95, Math.abs(th))); p.push(k.punkt(misch(o, -.93, rausch(i + 200)), th, .1)); } G.add(locke(p, .1, .7, M3.haarstoff(dunkler(l.haar, .92), 1, true))); }, () => { voll(.12); schnurr(1.3, .2); haengt(26, 1.25, .5, .13, -.12); }][nr - 1]();
  }
  /* ---------- Bemalte Haut: hauchdünne Hülle vor dem Gesicht ---------- */
  const gesichter = new Map(), TH = 1.45, TO = .98, TU2 = -.95;
  function haut(l, p, k, G) {
    const N = 512, kenn = JSON.stringify([l.kopf, l.kopfb, l.kopfl, l.haut, l.augab, l.aughoch, l.auggr, l.mundhoch, l.mundgr, l.nashoch, p.li, p.ld, p.wa, p.pu, p.ma, p.mf, p.ha]); let m = gesichter.get(kenn);
    if (!m) {
      const c = leinwand(N), x = c.getContext('2d'), P = (a, b) => { const t = klemm(b / k.H, TU2, TO), th = k.winkel(a, b); return [(th / TH / 2 + .5) * N, (TO - t) / (TO - TU2) * N]; }, { ex, ey, r, ny, my, mb } = M3.gesichtsmass(l), S0 = N / (2 * TH * k.W);
      const kreis = (a, b, g, f, al = 1, sy = 1) => { const [u, v] = P(a, b); x.globalAlpha = al; x.fillStyle = f; x.beginPath(); x.ellipse(u, v, g * S0, g * S0 * sy, 0, 0, 7); x.fill(); x.globalAlpha = 1; }, weich = (a, b, g, f, al, sy = 1) => { const [u, v] = P(a, b); x.save(); x.translate(u, v); x.scale(1, sy); const q = x.createRadialGradient(0, 0, 0, 0, 0, g * S0); q.addColorStop(0, f); q.addColorStop(1, f + '00'); x.globalAlpha = al; x.fillStyle = q; x.beginPath(); x.arc(0, 0, g * S0, 0, 7); x.fill(); x.restore(); }, zug = (pts, f, d, al = 1) => { x.globalAlpha = al; x.strokeStyle = f; x.lineWidth = d * S0; x.lineCap = x.lineJoin = 'round'; x.beginPath(); const q = pts.map(([a, b]) => P(a, b)); x.moveTo(...q[0]); for (let i = 1; i < q.length - 1; i++) x.quadraticCurveTo(...q[i], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2); x.lineTo(...q.at(-1)); x.stroke(); x.globalAlpha = 1; }, fl = (pts, f, al = 1) => { x.globalAlpha = al; x.fillStyle = f; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(...P(a, b)) : x.moveTo(...P(a, b))); x.fill(); x.globalAlpha = 1; }, bei = (a, b, g, f) => { const [u, v] = P(a, b); x.save(); x.translate(u, v); x.scale(g * S0 / 32, g * S0 / 32); f(); x.restore(); }, beide = f => { f(-1); f(1); }, dk = dunkler(l.haut, .62), hell = dunkler(l.haut, 1.45), F = p.mf || FARBEN.mf[0], F2 = dunkler(F, 1.5);
      if (p.ha === 1) for (const [a, b, g] of [[-ex - .1, ey + .1, .19], [ex + .22, ey - .3, .15], [.05, my - .13, .15], [-.3, .5, .16], [-ex - .05, my + .08, .08]]) for (let i = 0; i < 9; i++) kreis(a + Math.cos(i * 1.9) * g * .5, b + Math.sin(i * 1.9) * g * .5, g * (.35 + rausch(i) * .3), dunkler(l.haut, 1.5), .8);
      if (p.ha === 2) beide(s => { for (const q of [0, 1, 2]) zug([[s * (ex + r * 1.5), ey - .02 + q * .035 - .03], [s * (ex + r * 2.3), ey + (q - 1) * .07]], dk, .014, .5); zug([[s * .2, ny - .02], [s * (mb + .12), my + .1], [s * (mb + .13), my - .05]], dk, .018, .4); }); if (p.ha === 3) zug([[ex + .02, ey + r + .3], [ex + .06, ey + r + .02]], dunkler(l.haut, 1.35), .03, .9); if (p.ha === 4) for (const q of [0, 1, 2]) zug([[mb + .02 + q * .06, my - .14], [mb + .1 + q * .06, my - .3]], '#a8323a', .014, .6);
      if (p.ha === 5) beide(s => weich(s * ex, ey - r * 1.15, r * 1.3, '#4a3a5a', .4, .55)); if (p.ha === 6) beide(s => zug([[s * (mb + .1), my + .09], [s * (mb + .13), my + .03], [s * (mb + .1), my - .03]], dk, .022, .55)); if (p.ha === 7) { kreis(.42 * k.W + .2, my + .28, .055, dunkler(l.haut, .45), .85, .8); } if (p.ha === 8) beide(s => { kreis(s * ex, ey, r * 1.75, hell, .55, .85); });
      if (p.pu === 1 || p.pu === 2 || p.pu === 5) { const n = p.pu === 2 ? 130 : p.pu === 5 ? 80 : 52; for (let i = 0; i < n; i++) { let a = (rausch(i + 3) * 2 - 1), b; if (p.pu === 2) { a *= k.W * .86; b = -.72 * k.H + rausch(i + 70) * k.H * 1.4; } else { a = Math.sign(a) * Math.pow(Math.abs(a), .75) * (ex + .3); b = ey - r - .06 - rausch(i + 70) * .24 + (1 - Math.abs(a) / .6) * .05; } if (Math.abs(a) > k.W * .9 || Math.abs(Math.abs(a) - ex) < r * 1.25 && Math.abs(b - ey) < r * 1.1) continue; kreis(a, b, .009 + rausch(i + 9) * (p.pu === 5 ? .006 : .011), dunkler(l.haut, p.pu === 5 ? .75 : .6), .75); } } if (p.pu === 3) for (const [a, b] of [[-.42, -.1], [.3, .42], [.46, my + .12]]) kreis(a, b, .022, '#3d231b', .95); if (p.pu === 4) kreis(-mb - .02, my + .13, .02, '#2a1814'); if (p.pu === 6) { weich(0, ny + .04, .24, '#e0503f', .65, .8); beide(s => weich(s * (ex + .1), ny + .02, .2, '#e0503f', .4)); } if (p.pu === 7) beide(s => kreis(s * (ex + .16), ey - r - .16, .024, '#3d231b'));
      if (p.wa) beide(s => weich(s * (ex + .14), ey - r - .18, .26, p.wa, .62, .8)); if (p.ld) beide(s => { weich(s * ex, ey + r * .75, r * 1.7, p.ld, .95, .72); zug([[s * (ex - r * 1.1), ey + r * .5], [s * ex, ey + r * 1.45], [s * (ex + r * 1.5), ey + r * .75]], p.ld, .045, .8); }); if (p.li) { const h = [2].includes(l.mund) ? 1.5 : 1; fl(Array.from({ length:33 }, (_, i) => { const u = i / 32 * TAU, a = Math.cos(u) * (mb + .025), b = Math.sin(u) > 0 ? Math.sin(u) * .07 * h * (1 - .28 * Math.exp(-((Math.cos(u)) ** 2) * 30)) : Math.sin(u) * .085 * (h > 1 ? 2.5 : 1); return [a, my + b]; }), p.li, .92); }
      const M = Naeh, w = '#ffffff'; ({ 1() { beide(s => { fl([[0, ey - .02], [s * .22, ey + .34], [s * .56, ey + .42], [s * .66, ey + .14], [s * .42, ey - .06], [s * .5, ey - .38], [s * .26, ey - .42], [0, ey - .08]], F, .85); zug([[0, ey], [s * .3, ey + .26], [s * .56, ey + .34], [s * .6, ey + .12], [s * .32, ey - .04], [s * .42, ey - .32], [s * .24, ey - .34], [0, ey - .06]], w, .025, .85); kreis(s * .5, ey + .28, .035, w); }); zug([[0, ey + .16], [0, ey - .22]], '#2a2228', .05); beide(s => zug([[0, ey + .16], [s * .06, ey + .3], [s * .13, ey + .34]], '#2a2228', .018)); }, 2() { ['#e2574c','#f08a3c','#f2c53d','#6fae3f','#3f8fe0','#8059b8'].forEach((f, i) => zug(Array.from({ length:9 }, (_, q) => { const u = q / 8 * PI; return [ex + .12 + Math.cos(u) * (.25 - i * .034), ey - r - .3 + Math.sin(u) * (.25 - i * .034)]; }), f, .036, .95)); beide(s => bei(ex + .12 + s * .16, ey - r - .32, .1, () => { x.fillStyle = w; M.kr(x, -8, 0, 13); M.kr(x, 8, 2, 12); M.kr(x, 0, -7, 12); })); }, 3() { for (let i = -3; i <= 3; i++) if (i) bei(i * .17, ey - r - .02 - (3 - Math.abs(i)) * .035, .085 + (Math.abs(i) - 1) * .014, () => { x.fillStyle = i % 2 ? F2 : F; M.stern(x, 0, 0, 32); }); }, 4() { beide(s => { bei(s * (ex + .13), ey - r - .17, .15, () => { x.fillStyle = F; M.herz(x, 0, 0, 24); }); bei(s * (ex + .34), ey - r - .02, .085, () => { x.fillStyle = F; M.herz(x, 0, 0, 24); }); }); }, 5() { zug([[ex + .32, ey - .5], [ex + .36, ey - .2], [ex + .3, ey + .12], [ex + .12, ey + .36], [-.05, .54]], '#5a9a45', .026); [[ex + .33, ey - .42, .09], [ex + .36, ey - .12, .11], [ex + .2, ey + .27, .1], [0, .52, .08]].forEach(([a, b, g], i) => bei(a, b, g, () => { x.fillStyle = i % 2 ? F2 : F; M.blume(x, 0, 0, 30, '#f7dc56'); })); }, 6() { beide(s => { for (const q of [-1, 0, 1]) zug([[s * .2, ny - .06 + q * .05], [s * .45, ny - .06 + q * .11], [s * .68, ny - .02 + q * .15]], '#2a2228', .017, .9); }); kreis(0, ny + .02, .1, '#2a2228', .9, .75); zug([[0, ny - .04], [0, my + .1]], '#2a2228', .016); }, 7() { beide(s => { for (const [y, g] of [[.38,.3],[.16,.22],[-.12,.26],[-.36,.24],[-.56,.18]]) { const a = k.W * k.prof(y / k.H) * .96; fl([[s * a, y + .05], [s * (a - g), y - .01], [s * a, y - .05]], '#2a2228', .88); } }); for (const q of [-1, 0, 1]) fl([[q * .16 - .03, .68], [q * .16 + .03, .68], [q * .1, .46]], '#2a2228', .88); beide(s => weich(s * .2, my + .12, .22, '#ffffff', .6)); }, 8() { fl([[-.09, ny + .05], [.09, ny + .05], [0, ny - .05]], '#f07a98'); zug([[0, ny - .04], [0, my + .1]], '#a84a68', .016); beide(s => { for (const q of [0, 1]) kreis(s * (.14 + q * .08), my + .12 + q * .03, .012, '#a84a68'); }); fl([[-.055, my - .03], [.055, my - .03], [.05, my - .15], [-.05, my - .15]], w); zug([[0, my - .03], [0, my - .14]], '#c8c0c0', .01); }, 9() { beide(s => { for (let i = 0; i < 7; i++) { const u = .3 + i * .4; kreis(s * (ex + Math.cos(u) * r * 2.4), ey + Math.sin(u) * r * 2.2, .026 - i * .0015, i % 2 ? F2 : F); } }); }, 10() { beide(s => { fl([[s * (ex - .06), ey - r - .1], [s * (ex + .26), ey - r - .07], [s * (ex + .26), ey - r - .14], [s * (ex - .06), ey - r - .17]], F); fl([[s * (ex - .06), ey - r - .18], [s * (ex + .26), ey - r - .15], [s * (ex + .26), ey - r - .22], [s * (ex - .06), ey - r - .25]], w); }); }, 11() { for (let i = 0; i < 12; i++) { const u = i * TAU / 12; zug([[ex + Math.cos(u) * r * 1.7, ey + Math.sin(u) * r * 1.6], [ex + Math.cos(u) * r * (i % 2 ? 2.4 : 2.9), ey + Math.sin(u) * r * (i % 2 ? 2.2 : 2.7)]], F, .034); } zug(Array.from({ length:17 }, (_, i) => [ex + Math.cos(i * PI / 8) * r * 1.55, ey + Math.sin(i * PI / 8) * r * 1.45]), F, .03); }, 12() { for (const q of [0, 1]) for (const s of [-1, 1]) zug(Array.from({ length:12 }, (_, i) => [s * (ex - .04 + i * .032), ey - r - .12 - q * .1 + Math.sin(i * 1.5) * .025]), q ? F2 : F, .028); }, 13() { bei(-ex - .19, ey - r - .12, .15, () => { x.fillStyle = F; x.beginPath(); x.arc(0, 0, 28, .6, 5.1); x.quadraticCurveTo(-8, 0, 23, 16); x.fill(); }); beide(s => { bei(ex + .12 + (s + 1) * .12, ey - r - .09, .075, () => { x.fillStyle = F2; M.stern(x, 0, 0, 30); }); bei(ex + .2 + s * .05, ey - r - .21, .05, () => { x.fillStyle = F; M.stern(x, 0, 0, 30); }); }); }, 14() { fl([[-k.W * .97, ey + .16], [0, ey + .12], [k.W * .97, ey + .16], [k.W * .97, ey - .14], [.12, ey - .18], [0, ey - .08], [-.12, ey - .18], [-k.W * .97, ey - .14]], F, .8); }, 15() { beide(s => { for (const [a, b, g] of [[ex + .22, ey + .16, .13], [ex + .3, ey - .2, .1]]) for (let i = 0; i < 6; i++) { const u = i * PI / 3; zug([[s * a, b], [s * a + Math.cos(u) * g, b + Math.sin(u) * g]], F2, .014, .95); for (const e of [-.5, .5]) zug([[s * a + Math.cos(u) * g * .6, b + Math.sin(u) * g * .6], [s * a + Math.cos(u + e) * g * .9, b + Math.sin(u + e) * g * .9]], w, .011, .95); } }); }, 16() { for (const u of [.8, 2.35, 3.9, 5.5]) bei(-ex - .14 + Math.cos(u) * .1, ey - r - .18 + Math.sin(u) * .1, .11, () => { x.rotate(-u + PI / 2 + PI); x.fillStyle = '#5a9a45'; M.herz(x, 0, 0, 24); }); zug([[-ex - .14, ey - r - .2], [-ex - .1, ey - r - .34]], '#4a8238', .022); } })[p.ma]?.();
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; m = M3.cel('#ffffff', 'gesicht', { map:t, durch:true, versatz:-2 }); gesichter.set(kenn, m); if (gesichter.size > 60) { const [q, alt] = gesichter.entries().next().value; alt.map.dispose(); alt.dispose(); gesichter.delete(q); }
    }
    const h = netz(M3.flaeche((u, v) => k.punkt(misch(TO, TU2, v), (u - .5) * 2 * TH, .004), 48, 40), m); h.castShadow = false; h.renderOrder = 1; G.add(h);
  }
  /* ---------- Körperformen ---------- */
  const FORM = { 1:[y => 1 + .34 * Math.exp(-((y - .5) ** 2) * 5), y => 1 + .85 * Math.exp(-((y - .5) ** 2) * 5), 1, 1], 2:[y => 1 + .24 * stufe(.6, 1.45, y), y => 1 + .14 * stufe(.6, 1.45, y), 1.18, 1], 3:[() => .86, () => .84, .82, .84], 4:[y => 1 + .3 * (1 - stufe(.1, .9, y)) - .06 * stufe(.9, 1.4, y), y => 1 + .3 * (1 - stufe(.1, .9, y)), .95, 1.2], 5:[y => 1.16 + .06 * stufe(.8, 1.4, y), () => 1.28, 1.42, 1.28], 6:[y => 1 - .16 * Math.exp(-((y - .85) ** 2) * 9) + .1 * Math.exp(-((y - .05) ** 2) * 6), y => 1 - .1 * Math.exp(-((y - .85) ** 2) * 9) + .12 * Math.exp(-((y - .05) ** 2) * 6), .92, 1.05], 7:[() => .95, () => .95, .92, .9], 8:[() => 1, () => 1, 1, 1] };
  function koerper(nr, P) {
    const [fx, fz, arm, bein] = FORM[nr], R = P.teile.rumpf, L = Naeh.L; R.children.forEach((m, i) => { if (!m.isMesh || i === 0) { if (!m.isMesh && m.position.y) { const y = m.position.y - L; m.position.x *= fx(y); m.position.z *= fz(y); } return; } if (m.position.lengthSq() > .01 || m.isInstancedMesh) { const y = m.position.y - L; if (m.isInstancedMesh) { m.scale.z = fz(.9); return; } m.position.x *= fx(y); m.position.z *= fz(y); if (m.geometry.type !== 'TorusGeometry') m.scale.x *= fx(y); return; } const p = m.geometry.attributes.position; for (let q = 0; q < p.count; q++) { const y = p.getY(q) - L; if (y > 1.72) continue; p.setX(q, p.getX(q) * fx(y)); p.setZ(q, p.getZ(q) * fz(y)); } p.needsUpdate = true; m.geometry.computeVertexNormals(); });
    P.teile.arme.forEach(A => { A.position.x *= fx(1.4); A.children.forEach(m => { if (m.isMesh) { m.scale.x *= arm; m.scale.z *= arm; } }); A.unter.children.forEach((m, i) => { if (m.isMesh) { m.scale.x *= Math.sqrt(arm); m.scale.z *= Math.sqrt(arm); } }); if (nr === 8) A.unter.children.slice(1, 3).forEach(m => m.scale.multiplyScalar(1.5)); }); P.teile.beine.forEach(b => { b.position.x *= fx(0); b.children.forEach(m => { if (m.isMesh && !b.userData.schuh?.includes(m)) { m.scale.x *= bein; m.scale.z *= bein; } }); if (nr === 8) b.userData.schuh?.forEach(m => { m.scale.multiplyScalar(1.35); m.position.y += .05; m.position.z *= 1.35; }); }); if (nr === 7) P.scale.y *= 1.07;
  }
  const gilt = l => { const p = l.plus && sauber(l.plus); if (p) { if (p.f && p.fh !== l.haare) delete p.f; if (p.b && p.bh !== l.bart) delete p.b; } return p; };
  const vorher = l => { const p = gilt(l), o = {}; if (p.f) o.haare = 0; if (p.b) o.bart = 0; return Object.keys(o).length ? { ...o, plus:{ ...p, fh:o.haare ?? p.fh, bh:o.bart ?? p.bh } } : null; };
  function nachher(P, k, laune, km, M) { const p = gilt(k.look); if (!p) return; const G = P.kopfgruppe; if (p.f) frisur(p.f, k.look, km, G, p.st); if (p.b) bart(p.b, k.look, km, G); if (p.st && !p.f) for (const m of G.children) if (m.material?.userData?.haar === k.look.haar && m.material.map) m.material = haar(k.look.haar, p.st); if (p.li || p.ld || p.wa || p.pu || p.ma || p.ha) haut(k.look, p, km, G); if (p.fo) koerper(p.fo, P); }
  Haken.auf('start', () => { for (const k of S.leute) if (k.look.plus) { const p = sauber(k.look.plus); if (Object.keys(p).length) k.look.plus = p; else delete k.look.plus; } });
  function zufall(l, w = .45) { const p = {}; if (Math.random() < w) { p.f = 1 + zufall1(FRISUR.length); p.fh = l.haare; } if (l.bart && Math.random() < .5) { p.b = 1 + zufall1(BART.length); p.bh = l.bart; } if (Math.random() < .12) p.st = waehle(FARBEN.st); if (Math.random() < .22) p.pu = 1 + zufall1(LISTE.pu.length - 1); if (Math.random() < .12) p.ha = 1 + zufall1(LISTE.ha.length - 1); if (Math.random() < .3) p.fo = 1 + zufall1(LISTE.fo.length - 1); if (Math.random() < .14) p.li = waehle(FARBEN.li); if (Object.keys(p).length) l.plus = p; return l; } const zufall1 = n => Math.floor(Math.random() * n);
  /* ---------- Im Editor ---------- */
  const feldAlt = edFeld; edFeld = f => { if (!f.startsWith('p:')) return feldAlt(f); const n = f.slice(2), l = UI.entwurf.look, p = l.plus || {}; if (FARBEN[n]) return `<div class="feld"><b>${NAMEN[n]}</b><div class="farben"><button data-tu="edPlus" data-a="${n}:" class="${p[n] ? '' : 'an'}" style="background:#fff" aria-label="ohne">🚫</button>${FARBEN[n].map((c, i) => `<button data-tu="edPlus" data-a="${n}:${c}" class="${p[n] === c ? 'an' : ''}" style="background:${c}" aria-label="${NAMEN[n]} ${i + 1}"></button>`).join('')}</div></div>`;
    const g = gilt(l) || {}, ganz = n === 'fo'; return `<div class="feld"><b>${NAMEN[n]}</b><div class="teile ${ganz ? 'ganz' : ''}">${LISTE[n].map((t, i) => (n === 'f' || n === 'b') && !i ? '' : `<button data-tu="edPlus" data-a="${n}:${i}" class="${(g[n] || 0) === i ? 'an' : ''}" title="${t}" aria-label="${t}">${figur({ look:{ ...l, plus:{ ...g, [n]:i, fh:l.haare, bh:l.bart } } }, '', !ganz)}<small style="display:block;font-size:11px;line-height:1.15">${t}</small></button>`).join('')}</div></div>`; };
  TU.edPlus = a => { const [n, w] = [a.slice(0, a.indexOf(':')), a.slice(a.indexOf(':') + 1)], l = UI.entwurf.look, p = { ...(gilt(l) || {}) }; if (FARBEN[n]) { if (w) p[n] = w; else delete p[n]; } else if (+w) { p[n] = p[n] === +w && (n === 'f' || n === 'b') ? 0 : +w; if (!p[n]) delete p[n]; if (n === 'f') p.fh = l.haare; if (n === 'b') p.bh = l.bart; if (n === 'ma' && !p.mf) p.mf = FARBEN.mf[0]; } else delete p[n]; l.plus = sauber(p); if (!Object.keys(l.plus).length) delete l.plus; malEditor(); };
  const teAlt = TU.edTeil; TU.edTeil = a => { const p = UI.entwurf?.look.plus; if (p && a.startsWith('haare:')) delete p.f; if (p && a.startsWith('bart:')) delete p.b; teAlt(a); }; const wuAlt = TU.edWuerfel; TU.edWuerfel = () => { wuAlt(); zufall(UI.entwurf.look); malEditor(); };
  REITER.haare[2] = ['f:haar','p:st','t:haare','p:f','t:bart','p:b']; REITER.extras = ['🎨','Schminke', ['t:brille','t:schmuck','p:li','p:ld','p:wa','p:pu','p:ma','p:mf','p:ha']]; REITER.koerper[2].splice(2, 0, 'p:fo');
  return { frisuren:FRISUR.map(f => f[0]), baerte:BART.map(b => b[0]), liste:LISTE, farben:FARBEN, sauber, vorher, nachher, zufall };
})();
{ // Teile einer fertigen Figur mit gleichem Stoff zu einem Netz bündeln: halbiert die Zeichenaufrufe je Mensch
  const T = THREE; Inhalte.buendeln = true;
  function buendle(eltern) {
    const nach = new Map(); for (const m of eltern.children) if (m.isMesh && !m.isInstancedMesh && !m.name && m.visible && !Array.isArray(m.material) && !m.children.length && m.geometry.attributes.uv && m.geometry.attributes.normal && !m.userData.klick) { const s = m.material.uuid + m.castShadow + m.renderOrder; (nach.get(s) || nach.set(s, []).get(s)).push(m); }
    for (const l of nach.values()) { if (l.length < 2) continue; let np = 0, ni = 0; for (const m of l) { const g = m.geometry; np += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; } const p = new Float32Array(np * 3), n = new Float32Array(np * 3), u = new Float32Array(np * 2), ix = np > 65535 ? new Uint32Array(ni) : new Uint16Array(ni), v = new T.Vector3(), nm = new T.Matrix3(); let o = 0, q = 0;
      for (const m of l) { m.updateMatrix(); nm.getNormalMatrix(m.matrix); const g = m.geometry, a = g.attributes.position, b = g.attributes.normal, c = g.attributes.uv, k = a.count, um = m.matrix.determinant() < 0; for (let i = 0; i < k; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m.matrix); p[(o + i) * 3] = v.x; p[(o + i) * 3 + 1] = v.y; p[(o + i) * 3 + 2] = v.z; v.fromBufferAttribute(b, i).applyMatrix3(nm).normalize(); n[(o + i) * 3] = v.x; n[(o + i) * 3 + 1] = v.y; n[(o + i) * 3 + 2] = v.z; u[(o + i) * 2] = c.getX(i); u[(o + i) * 2 + 1] = c.getY(i); } const ge = g.index ? g.index.array : null, z = ge ? ge.length : k; for (let i = 0; i < z; i += 3) { const x = [0, 1, 2].map(j => o + (ge ? ge[i + j] : i + j)); ix[q++] = x[0]; ix[q++] = um ? x[2] : x[1]; ix[q++] = um ? x[1] : x[2]; } o += k; }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(n, 3)); g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.setIndex(new T.BufferAttribute(ix, 1)); const e = l[0], m = new T.Mesh(g, e.material); m.castShadow = e.castShadow; m.receiveShadow = e.receiveShadow; m.renderOrder = e.renderOrder; const i0 = eltern.children.indexOf(e); for (const x of l) { x.geometry.dispose(); eltern.remove(x); } eltern.add(m); eltern.children.pop(); eltern.children.splice(Math.min(i0, eltern.children.length), 0, m); }
  }
  const DECKT = new Set('h_topf h_zyl h_krone h_stroh h_muetze h_helm kappe kappehinten strick fell zipfel krempe fischer filz melone weide regenhut barett kapitaen koch schaffner bauhelm radhelm feuer turban kopftuch spitz propeller blumentopf eimer pilz turm eis gugel lampe krone taucher'.split(' '));
  function unterHut(P, k) { // Haare, die durch den Hut stechen würden, anlegen
    const e = ALLES[k.hut], s = e?.schnitt?.split(':')[0] || k.hut; if (!DECKT.has(s)) return; const km = Inhalte.kopfmass(k.look), R = (Math.max(km.W, km.D) + .2) * (s === 'taucher' ? 1.34 : .955), y0 = s === 'taucher' ? 0 : km.H * .5 - .03, ab = s === 'taucher' ? -9 : y0; for (const m of P.kopfgruppe.children) { if (!m.isMesh || !m.material.userData?.haar) continue; const p = m.geometry.attributes.position; let neu = false; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) - y0, z = p.getZ(i) + .04; if (y + y0 < ab) continue; const d = Math.hypot(x, y, z); if (d > R) { const f = R / d; p.setXYZ(i, x * f, y * f + y0, z * f - .04); neu = true; } } if (neu) p.needsUpdate = true; }
  }
  M3.spaeter = true; // die Umrisse entstehen erst hier, nach allen Haken und nach dem Bündeln
  const alt = M3.mensch; M3.mensch = (k, laune) => { const P = alt(k, laune); if (k.hut) try { unterHut(P, k); } catch (e) { console.error('Hut', e); } P.traverse(o => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(M3.gezeichnet) : M3.gezeichnet(o.material); }); try { M3.umrisse(P); } catch (e) { console.error('Umriss', e); } if (Inhalte.buendeln) try { const { arme, beine, rumpf } = P.teile; for (const e of [P.kopfgruppe, rumpf, ...arme, ...arme.map(a => a.unter), ...beine, ...P.kopfgruppe.children.filter(c => c.isGroup)]) buendle(e); } catch (e) { console.error('Bündeln', e); } M3.fertigstellen(P, true); return P; };
}

/* ==================== TEXTE ====================
   Bausteine: {a} {b} Namen, {w} Inselwort, [ein akk ding] [der dat+ tier] (+ setzt ein Eigenschaftswort davor), [pl ding] Mehrzahl, [pld ding] Mehrzahl im Dativ,
   [ort] am Steg, [hin] zum Steg, [tun] Muscheln zählen, [zu] Muscheln zu zählen, [zeit], [zahl]. #1 merkt sich ein Wort: [ein akk ding#1] … [der nom #1], [er nom #1]. */
// Hauptwörter: Wort Geschlecht Mehrzahl (Artikel und Fälle macht Texte.wort)
const WORTSCHATZ = {
ding:'Regenschirm m Regenschirme,Gummistiefel m Gummistiefel,Teekanne f Teekannen,Kochlöffel m Kochlöffel,Knopf m Knöpfe,Koffer m Koffer,Leiter f Leitern,Türklinke f Türklinken,Wecker m Wecker,Gießkanne f Gießkannen,Matratze f Matratzen,Schublade f Schubladen,Trompete f Trompeten,Schraube f Schrauben,Kissen n Kissen,Handtuch n Handtücher,Eimer m Eimer,Kerze f Kerzen,Lampe f Lampen,Spiegel m Spiegel,Schlüssel m Schlüssel,Landkarte f Landkarten,Briefmarke f Briefmarken,Zahnbürste f Zahnbürsten,Hängematte f Hängematten,Schneekugel f Schneekugeln,Blumentopf m Blumentöpfe,Pfanne f Pfannen,Nudelsieb n Nudelsiebe,Korken m Korken,Kompass m Kompasse,Besen m Besen,Fahrradklingel f Fahrradklingeln,Schaukelstuhl m Schaukelstühle,Wollknäuel n Wollknäuel,Schatztruhe f Schatztruhen,Feder f Federn,Murmel f Murmeln,Seifenblase f Seifenblasen,Pflaster n Pflaster,Schnürsenkel m Schnürsenkel,Taschenlampe f Taschenlampen,Glocke f Glocken,Postkarte f Postkarten,Kuckucksuhr f Kuckucksuhren,Strickleiter f Strickleitern,Luftpumpe f Luftpumpen,Badewanne f Badewannen,Fußmatte f Fußmatten,Gartenzwerg m Gartenzwerge,Drachen m Drachen,Würfel m Würfel,Fernrohr n Fernrohre,Sessel m Sessel,Kiste f Kisten,Zirkel m Zirkel,Notizbuch n Notizbücher,Puppe f Puppen,Laterne f Laternen,Schaufel f Schaufeln,Anker m Anker,Flöte f Flöten,Vorhang m Vorhänge,Zahnrad n Zahnräder,Eierbecher m Eierbecher,Hut m Hüte,Rucksack m Rucksäcke,Pantoffel m Pantoffeln,Stein m Steine,Muschel f Muscheln,Teppich m Teppiche,Kaffeetasse f Kaffeetassen,Kleiderbügel m Kleiderbügel,Sieb n Siebe,Stempel m Stempel,Bilderrahmen m Bilderrahmen,Haarbürste f Haarbürsten,Klappstuhl m Klappstühle,Rassel f Rasseln,Käseglocke f Käseglocken',
tier:'Möwe f Möwen,Schnecke f Schnecken,Krabbe f Krabben,Igel m Igel,Ameise f Ameisen,Eule f Eulen,Frosch m Frösche,Ente f Enten,Seestern m Seesterne,Schildkröte f Schildkröten,Eichhörnchen n Eichhörnchen,Biene f Bienen,Maulwurf m Maulwürfe,Ziege f Ziegen,Qualle f Quallen,Huhn n Hühner,Marienkäfer m Marienkäfer,Spatz m Spatzen,Regenwurm m Regenwürmer,Hering m Heringe,Katze f Katzen,Grille f Grillen,Hase m Hasen,Tintenfisch m Tintenfische,Libelle f Libellen,Dachs m Dachse',
essen:'Pfannkuchen m Pfannkuchen,Gurke f Gurken,Keks m Kekse,Kartoffel f Kartoffeln,Käsebrot n Käsebrote,Zwiebel f Zwiebeln,Marmelade f Marmeladen,Suppe f Suppen,Brezel f Brezeln,Möhre f Möhren,Pudding m Puddinge,Radieschen n Radieschen,Torte f Torten,Nudel f Nudeln,Spiegelei n Spiegeleier,Birne f Birnen,Kürbis m Kürbisse,Waffel f Waffeln,Rübe f Rüben,Brötchen n Brötchen',
adj:'alt,rostig,winzig,riesig,geheimnisvoll,klebrig,krumm,fröhlich,beleidigt,wackelig,glitzernd,staubig,sprachlos,gestreift,verdächtig,flauschig,lauwarm,quietschend,vergesslich,wunderschön,seltsam,kaputt,unsichtbar,höflich,müde,frisch gebügelt,berühmt,schief,singend,verlegen,tropfend,prächtig,ziemlich alt,leicht beschädigt,streng riechend,besonders leise,gutmütig,nagelneu,mutig,zerknittert',
};
const WORTREIHE = {
ort:'am Steg|hinter dem Leuchtturm|im Kleiderschrank|unter dem Bett|auf dem Dach|am Strand|zwischen den Dünen|auf dem Dorfplatz|im Gemüsebeet|unter der Brücke|in der Badewanne|hinter der Hecke|am Brunnen|auf der Parkbank|im Treppenhaus|beim Bäcker|in der hintersten Ecke|unter einer Laterne|im Schilf|auf dem Hügel|neben dem Briefkasten|im Garten|hinter dem Vorhang|auf der Fensterbank|im Wald|in der Hängematte|am Ende des Weges|unter dem großen Baum',
hin:'zum Steg|hinter den Leuchtturm|in den Kleiderschrank|unter das Bett|auf das Dach|an den Strand|auf den Dorfplatz|ins Gemüsebeet|unter die Brücke|in die Badewanne|hinter die Hecke|zum Brunnen|in den Wald|auf den Hügel|zum Briefkasten|in den Garten|ans andere Ende der Insel|zum großen Baum',
tun:'Muscheln|zählen;Wolken|benennen;Wäsche|auf·hängen;Socken|sortieren;auf einem Bein|stehen;Briefe|schreiben;im Kreis|laufen;Steine|stapeln;rückwärts|sprechen;Suppe|kochen;Möwen|nach·machen;Löcher|graben;Murmeln|spielen;Tee|trinken;ein Lied|pfeifen;Knoten|üben;die Treppe|putzen;Pfützen|messen;Blumen|gießen;Kekse|verstecken;aus dem Fenster|gucken;Schatten|fangen;Pantoffeln|flicken;Kissen|auf·schütteln;Drachen|steigen lassen;Gurken|ein·legen;Sandburgen|bauen;Witze|erfinden;Gedichte|vor·lesen;auf dem Rücken|liegen;Knöpfe|an·nähen;Regentropfen|zählen;ein Baumhaus|planen;Pudding|kochen;Glühwürmchen|begrüßen;den Mond|an·starren;Treppen|rutschen;Landkarten|malen;mit einem Stein|reden;die Uhr|stellen;Marmelade|probieren;auf Zehenspitzen|gehen;Fenster|putzen;Seifenblasen|pusten;Schuhe|tauschen;Postkarten|sammeln;alte Lieder|summen;einen Handstand|versuchen',
zeit:'gestern|heute früh|vorhin|neulich nachts|letzten Dienstag|vor dem Frühstück|mitten in der Nacht|kurz nach dem Mittagessen|vor einer Woche|gerade eben|beim Zähneputzen|im letzten Sommer|an einem Montag|während des Gewitters',
zahl:'zwei|drei|vier|fünf|sechs|sieben|acht|neun|elf|zwölf|dreizehn|siebzehn|neunzehn|einundzwanzig|siebenunddreißig|hundert|hundertvier|tausend',
};
// Plauderei nach Lage. Schlüssel: Wesen (+ mehr rechts, - mehr links), Tageszeit, Wetter, Laune, Beziehung, Beruf
const PLAUDER = {
alle:`Ich habe [zeit] [ein akk+ ding] gefunden. Seitdem fühle ich mich reicher.
Wusstest du, dass man [pl ding] auch rückwärts benutzen kann?
Heute ist ein guter Tag, um [tun:zu].
Mir fehlt eigentlich nur noch [ein nom ding] zum Glück.
Ich glaube, [der nom+ tier] [ort] beobachtet mich.
Mein Plan für heute: erst [tun], dann ausruhen.
Wenn ich groß bin, werde ich Leuchtturm.
Ich habe von [ein dat ding] geträumt. Es war sehr höflich.
Manchmal sage ich „Guten Tag“ zu [ein dat ding]. Man weiß ja nie.
Weißt du, was hier fehlt? [ein nom+ ding]. Genau [ort].
Ich wollte [tun], aber dann kam [ein nom tier] vorbei.
Drei Dinge machen mich froh: Wind, Brot und [pl ding].
Ich spare auf [ein akk ding#1]. [der nom #1] kostet mehr, als man denkt.
Mein linker Schuh ist heute schneller als der rechte.
Ich habe [zahl] Schritte bis zum Strand gezählt. Dann habe ich mich verzählt.
Kennst du das, wenn man kurz [tun] will und plötzlich ist Abend?
[zeit] hat mir [ein nom tier] zugenickt. Ich habe zurückgenickt.
Ich habe ein Geräusch gehört. Es klang wie [ein nom+ ding].
Falls du [ein akk ding] suchst: Ich war es nicht.
Es riecht nach frischem Brot und einer guten Idee.
Ich übe gerade, [tun:zu]. Man sieht es mir nicht an, oder?
Diese Insel hat genau die richtige Größe. Man verläuft sich nur aus Versehen.
Ich habe [ein dat ding] einen Namen gegeben. Verrate ich aber nicht.
Wenn [ein nom tier#1] sprechen könnte, hätte [er nom #1] bestimmt viele Fragen.
Früher konnte ich [tun]. Heute kann ich es nur noch schöner.
Ich bin heute schon zweimal an mir selbst vorbeigelaufen. Spiegel sind praktisch.
[ein nom+ ding] stand heute [ort]. Ich habe nicht gefragt.
Mein Nachbar sagt, [pl tier] bringen Glück. Mein Nachbar ist [ein nom tier].
Manchmal stehe ich einfach nur da. Das ist mein Hobby.
Ich habe drei Fragen. Die zweite ist die beste.
Hast du schon einmal versucht, leise [tun:zu]?
Ich habe die Wolken heute sortiert. Links die dicken, rechts die eiligen.
Es gibt keinen falschen Zeitpunkt, um [tun:zu].
In meiner Tasche ist [ein nom ding]. In der anderen auch.
Ich habe beschlossen, ab morgen ordentlich zu niesen.
Wer hat eigentlich entschieden, dass Kissen eckig sind?
Ich habe [ein akk tier] überholt. Knapp, aber fair.
Meine Tante sagt immer: Wer [tun] kann, der kann alles.
Ich zähle bis zehn, wenn ich nervös bin. Bei elf wird es schön.
Heute früh war das Meer kurz weg. Es war nur Nebel.
Ich habe mir eine Schleife um den Finger gebunden. Wofür, steht auf einem Zettel. Wo der ist, weiß die Schleife.
Unter uns: [der nom ding] in meiner Küche hat Gefühle.
Ich würde gern einmal [hin] ziehen. Nur für ein Wochenende.
Der Tag hat mich angelächelt. Ich habe vorsichtig zurückgelächelt.
Ich habe ein neues Wort erfunden: Schlummerwatz. Es ist das Gefühl nach dem zweiten Mittagessen.
Wenn man lange genug wartet, wird aus jedem Loch eine Sitzgelegenheit.
Ich habe [ein akk+ ding] geerbt. Von mir selbst. Ich hatte es vergessen.
Neulich fiel mir etwas ein, und dann ist es wieder herausgefallen.
Am liebsten sitze ich [ort] und tue so, als wäre ich beschäftigt.
Ich habe heute noch nichts kaputt gemacht. Der Tag ist jung.
Man müsste öfter [tun]. Das hält die Knie geschmeidig.
Kennst du [der akk+ tier] vom Steg? Wir grüßen uns jetzt.
Ich habe eine Schwäche für [pl ding]. Und für Kuchen.
Pst! Hörst du das? Das ist Stille. Die gibt es hier umsonst.
Gestern hatte ich recht. Leider war niemand dabei.
Ich lerne gerade die Namen aller Steine. Der hier heißt Bernd.
Wer früh aufsteht, ist morgens müde. Das sagt einem keiner.
Ich habe [ein akk ding] repariert. Jetzt ist es zwei Dinge.
Mein Schatten war heute schneller zu Hause als ich.
Manche Tage schmecken nach Zitrone. Heute schmeckt nach Butterbrot.
Ich hätte gern einen Knopf, mit dem man Sonntag macht.
Es gibt [zahl] Arten zu winken. Ich beherrsche alle bis auf eine.
Ich habe das Gefühl, [ein nom ding] fehlt mir. Dabei hatte ich nie so etwas.
Der beste Platz der Insel ist [ort]. Bitte nicht weitersagen.
Schau nicht so. Ich wollte schon immer [tun].`,
wort:`Alle reden über {w}. Ich nicke dann immer wissend.
Ich habe {w} heute zum ersten Mal laut gesagt. Fühlte sich gut an.
Wenn man {w} dreimal flüstert, passiert nichts. Aber es klingt hübsch.
Wer hat eigentlich mit {w} angefangen?
Ich habe ein Bild von {w} gemalt. Es ist hauptsächlich blau.
Ohne {w} wäre die Insel nur halb so rund.
In meinem Tagebuch steht heute nur: {w}.
Meine Oma kannte noch das echte {w}.
Ich plane ein Fest für {w}. Mit Girlande.
Könnte man {w} auch einlegen? Ich frage für mich.
Sag mal {w} mit vollem Mund. Nein, lieber nicht.
Gestern hat jemand {w} an meine Tür geschrieben. Sehr ordentliche Schrift.
Ich habe geträumt, {w} wäre verboten. Ein schlimmer Traum.
Manchmal rufe ich {w} aufs Meer hinaus. Es kommt nur „W“ zurück.
Mein neues Lied handelt von {w} und [ein dat ding].
Hat {w} eigentlich eine Mehrzahl?
Wenn ich eine Straße hätte, würde sie {w} heißen.
{w}! Entschuldigung. Das musste kurz raus.
Man sagt, wer {w} versteht, versteht auch [pl tier].
Ich sammle jetzt alles über {w}. Bisher habe ich [ein akk ding].
Bei {w} werde ich immer ganz feierlich.
Findest du nicht auch, dass {w} nach Montag klingt?
Zwei Drittel meiner Gedanken sind {w}. Der Rest ist Käse.
Neulich hat mir [ein nom tier] etwas über {w} erzählt. Glaube ich jedenfalls.`,
'mut+':`Ich springe heute von irgendetwas herunter. Vorschläge?
Angst? Kenne ich nur vom Hörensagen.
Ich habe [ein dat+ tier] tief in die Augen geschaut. Ich habe gewonnen.
Zeig mir das höchste Ding der Insel. Ich will drauf.
Ich habe heute an drei Türen geklingelt und bin stehen geblieben.
Wer nicht wagt, der sitzt.
Gib mir [ein akk ding] und fünf Minuten. Das wird großartig.
Ich wollte schon immer im Dunkeln [tun]. Heute Nacht passiert es.
Ich habe die scharfe Soße ohne Brot probiert. Ohne Brot!
Wenn jemand fragt, wer als Erstes ins kalte Wasser geht: ich.
Ich rede einfach drauflos, dann höre ich, was ich denke.
Ein kleiner Sturm wäre jetzt genau richtig.
Ich habe das Schild „Bitte nicht“ gelesen. Ein guter Vorschlag, mehr nicht.
Heute sage ich allen die Wahrheit. Auch den Möwen.
Ich habe [ein akk ding] über den Fluss geworfen. Auf die andere Seite muss ich noch.
Narben sind Falten mit Geschichte.
Bühne frei! Ach so, das ist nur mein Wohnzimmer.
Ich bin nicht laut. Ich bin gut zu hören.`,
'mut-':`Könntest du vielleicht zuerst durch die Tür gehen?
Ich habe heute „Hallo“ geübt. Vor dem Spiegel. Er hat gegrüßt.
Ich wollte etwas sagen, aber dann war es schon Abend.
Bitte schau nicht hin, ich esse gerade.
[ein nom tier] hat mich angesehen. Ich bin nach Hause gegangen.
Ich mag Feste. Von draußen. Durchs Fenster.
Wenn viele Leute da sind, werde ich zu [ein dat ding].
Ich habe einen Zettel geschrieben, falls mir jemand eine Frage stellt.
Leise Leute hören die besten Geschichten.
Es war nur ein Blatt, aber es ist sehr plötzlich gefallen.
Ich winke lieber mit dem kleinen Finger. Das fällt nicht so auf.
Gestern habe ich fast mitgesungen.
Mein Mut wohnt im Schrank. Er kommt manchmal zum Lüften raus.
Darf ich mich hier hinstellen? Oder da? Ich gehe einfach wieder.
Ich bin nicht versteckt. Ich stehe nur zufällig [ort].
Meine Lieblingsfarbe ist unauffällig.
Ich habe heute jemandem widersprochen. Im Kopf. Aber deutlich!
Wenn ich rot werde, tu bitte so, als wäre Sonnenuntergang.`,
'tempo+':`Los, los, los! Wohin ist egal!
Ich habe heute schon gefrühstückt, geputzt und noch einmal gefrühstückt.
Stillsitzen kitzelt mich in den Beinen.
Ich war schon da, bevor ich losgegangen bin.
Bis du blinzelst, habe ich [ein akk ding] zweimal umgeräumt.
Schlafen ist nur schnelles Liegen.
Ich könnte jetzt [tun] und gleichzeitig [tun].
Warte nicht auf mich, ich bin längst vorne!
Mein Puls hat einen eigenen Rhythmus. Wollen wir tanzen?
Treppen gehe ich nur in Dreierschritten.
Fertig! Womit eigentlich?
Ich habe die Suppe im Laufen gegessen. Die Hälfte hat es geschafft.
Kurze Frage, kurze Antwort, kurze Pause, weiter geht es!
Neulich habe ich eine Schnecke überrundet. Viermal.
Ich rede schnell, damit mehr hineinpasst.
Wenn ich mich hinsetze, steht irgendetwas anderes auf.
Heute laufe ich einmal um die Insel. Und dann um den Leuchtturm. Und dann um dich.
Pausen sind Löcher im Tag.`,
'tempo-':`Ich komme gleich. Also heute. Vermutlich.
Wozu rennen? Der Stuhl läuft ja nicht weg.
Ich habe mir für heute vorgenommen, mir nichts vorzunehmen.
Eine gute Tasse Tee braucht genau so lange, wie sie braucht.
Ich habe [ein dat tier] beim Gehen zugesehen. Gute Technik.
Erst sitzen, dann denken, dann noch etwas sitzen.
Mein Lieblingssport ist Ausatmen.
Ich war kurz weg. Drei Stunden ungefähr.
Der Boden ist hier besonders bequem. Ich habe verglichen.
Ich mache alles mit Ruhe. Sogar Eile.
Wenn der Mittagsschlaf gut ist, wird es Abend.
Hetz mich nicht, ich blinzle gerade.
Ich habe angefangen, mir die Schuhe zu binden. Einer ist schon fertig.
Die Wolke da oben und ich haben dasselbe Tempo.
Ich gehe nicht langsam. Der Weg ist nur so schön.
Heute habe ich schon einmal fast aufgeräumt.
Frag mich das bitte nach dem Kuchen noch einmal.
Zeit ist genug da. Sie kommt ja ständig nach.`,
'ordnung+':`Meine Löffel liegen nach Größe. Meine Gabeln nach Charakter.
Ich habe eine Liste mit allen meinen Listen.
Könntest du bitte einen halben Schritt nach links gehen? Danke. Viel besser.
Der Sand am Strand war uneben. Ich habe angefangen, ihn glatt zu harken.
[pl ding] gehören in eine Schublade. In die dritte von oben.
Ich bügle auch Taschentücher. Und Servietten. Und einmal ein Butterbrotpapier.
Wer mein Handtuch falsch faltet, lernt mich kennen.
Fünf Minuten zu früh ist gerade noch pünktlich.
Ich habe meine Knöpfe beschriftet. Auf jedem steht „Knopf“.
Krümel sind auch nur Unordnung mit Geschmack.
Ich habe die Blumen im Beet durchgezählt. Eine fehlt. Ich ermittle.
Mein Wecker stellt sich nach mir.
Alles hat seinen Platz. Auch du. Ungefähr da.
Ich spüle das Geschirr vor dem Essen, dann ist es hinterher schon einmal sauber gewesen.
Ein gerader Stapel ist besser als jedes Gemälde.
Heute habe ich den Staub abgestaubt.
Ich falte meine Sorgen klein und lege sie ab. Unter S.
Bitte die Schuhe ausziehen. Die Meinung auch.`,
'ordnung-':`Ich finde alles sofort. Nur nicht das, was ich suche.
Auf meinem Stuhl liegt ein Berg. Er hat jetzt einen Gipfel.
Aufräumen heißt, dass man später nichts mehr wiederfindet.
Gestern habe ich im Bett [ein akk ding] entdeckt. Und Krümel. Wir kennen uns.
Ich trage heute zwei verschiedene Socken. Sie haben sich gewünscht, getrennt zu gehen.
Mein Boden ist auch nur ein sehr tiefes Regal.
Termine merke ich mir, indem ich sie vergesse und mich dann freue.
Da war ein Tisch in meiner Küche. Ich bin fast sicher.
Ich spüle nur, wenn der letzte Teller weint.
Wer Ordnung hält, ist nur zu faul zum Stolpern.
Mein System hat [zahl] Regeln. Sie liegen hier irgendwo.
Ich habe den Einkaufszettel eingekauft. Er war schon da.
In meiner Jackentasche war noch der Winter.
Der Knopf hier gehört zu nichts. Er ist frei.
Ich dachte, das wäre Kunst. Es war das Geschirr von Mittwoch.
Meine Zimmerpflanze hat sich selbst umgetopft. Aus Notwehr.
Verlegt ist nicht verloren. Verloren ist nicht weg. Weg ist, wenn es riecht.
Ich habe drei Türschlüssel und keine Ahnung.`,
'quatsch+':`Klopf klopf! Niemand da. Ich stehe ja hier.
Ich habe meiner Nase heute freigegeben. Sie läuft trotzdem.
Wenn du blinzelst, tausche ich ganz schnell mit [ein dat ding].
Ich bin heute offiziell [ein nom+ tier]. Bitte streicheln.
Hut ab! Oh, ich hatte gar keinen auf.
Ich habe die Schwerkraft ausgetrickst. Kurz. Dann kam der Boden.
Kannst du mit den Ohren wackeln? Ich kann mit deinen wackeln.
Mein Bauchnabel hat Geburtstag. Er wünscht sich Fusseln.
Achtung, hinter dir steht ein Witz! Zu spät, er ist weg.
Ich habe das Meer gekitzelt. Es hat Wellen gelacht.
Schnurrbart auf Knien! Das wollte ich schon den ganzen Tag sagen.
Wenn ich rückwärts gehe, werde ich dann jünger?
Ich habe [ein dat tier] einen Vertrag gegeben. Es war sehr professionell.
Heute rede ich nur in Großbuchstaben. HÖRST DU DEN UNTERSCHIED?
Ich habe eine Gurke mit Brille gesehen. Es war mein Spiegelbild von der Seite.
Darf ich vorstellen? Mein linker Ellbogen. Er spricht nicht viel.
Boing. Nichts weiter. Nur Boing.
Rate, was ich unter dem Hut habe. Richtig: noch mehr Kopf.`,
'quatsch-':`Ich habe über das Leben nachgedacht. Es fängt vorne an.
Man sollte nicht so viel kichern. Es bringt die Suppe durcheinander.
Ein gutes Gespräch braucht zwei Stühle und eine Pause.
Ich lese gerade ein Buch über Schrauben. Es ist fesselnd befestigt.
Lachen ist erlaubt, aber bitte in Zimmerlautstärke.
Ich habe drei Meinungen, und alle sind gut begründet.
Die meisten Probleme löst man mit Geduld. Den Rest mit [ein dat ding].
Heute habe ich [ein akk ding] sachlich betrachtet.
Ich mache keine Witze. Einmal habe ich einen gemacht. Er war ordentlich.
Wer lange schweigt, hat mehr Zeit zum Zuhören.
Das Meer ist vor allem nass. Mehr sage ich dazu nicht.
Zahlen beruhigen mich. Vierzehn zum Beispiel.
Ich halte einen Vortrag über Ruhe. Es wird sehr still.
Man muss nicht alles kommentieren. Dieser Satz ist die Ausnahme.
Ich nehme das Leben ernst. Einer muss es ja tun.
Bitte nicht kitzeln. Ich habe das schriftlich.
Vernunft ist wie Vollkornbrot. Man gewöhnt sich daran.
Meine Lieblingsfarbe ist Dunkelgrau. Hellgrau ist mir zu aufgedreht.`,
frueh:`Guten Morgen! Mein Kissen lässt schön grüßen.
Ich bin schon wach. Meine Augen kommen nach.
Der Tag ist noch ganz neu, man riecht es.
Ich habe das Frühstück angelächelt. Es hat gedampft.
Um diese Zeit gehört die Insel nur den Bäckern und den Schnecken.
Gähnen ist auch eine Art zu grüßen.
Ich habe den Sonnenaufgang gesehen. Er war pünktlich.
Vor dem ersten Schluck Tee bin ich nur eine Skizze.
Die Möwen haben heute im Chor gestritten.
Mein Traum war noch nicht fertig, da kam der Wecker.
Morgentau ist nur Regen, der sich Mühe gibt.
Ich habe mir den Pullover zweimal angezogen. Einmal davon richtig herum.
So früh habe ich noch gar keine Meinung.
Wer jetzt [tun] will, hat die beste Aussicht.
Meine Haare haben die Nacht woanders verbracht.
Pst, das Dorf schläft noch. Ich auch, glaube ich.`,
tag:`Mittagszeit! Mein Bauch hat die Glocke gehört.
Die Sonne steht hoch und ich stehe rum.
Um die Zeit ist mein Schatten nur noch ein Hut.
Heute läuft es rund. Ich bin zweimal im Kreis gelaufen.
Nach dem Essen werde ich weise. Und schwer.
Ich hatte einen Plan für den Nachmittag. Er hat sich hingelegt.
Die halbe Insel ist unterwegs. Die andere Hälfte sucht sie.
Auf dem Dorfplatz riecht es nach Kuchen. Zufall?
Ich könnte jetzt arbeiten oder [tun]. Schwere Entscheidung.
So ein Nachmittag dehnt sich wie Käse auf heißem Brot.
Gerade eben habe ich [ein akk tier] in den Feierabend verabschiedet.
Ich halte Mittagsschlaf im Stehen. Man merkt es kaum.
Der Tag ist halb voll. Oder halb leer. Auf jeden Fall halb.
Zwischen zwei und drei passiert auf der Insel am wenigsten. Ich schaue es mir gern an.`,
abend:`Der Himmel zieht gerade seinen roten Pullover an.
Abends klingen meine Schritte wichtiger.
Ich mache noch eine Runde, dann macht die Runde mich müde.
Die Laternen gehen an. Als hätte jemand die Sterne tiefer gehängt.
Was für ein Tag! Ich weiß schon nicht mehr, was alles passiert ist.
Abendbrot ist das schönste Wort des Tages.
Um diese Zeit erzählen die Grillen ihre langen Geschichten.
Ich habe dem Tag Tschüss gesagt. Er kommt morgen anders wieder.
Jetzt noch [tun] und dann ab ins Nest.
Meine Füße haben heute Überstunden gemacht.
Hörst du? Das Meer schlurft schon in Hausschuhen.
Abends werde ich immer ein bisschen feierlich und ein bisschen hungrig.
In den Fenstern brennt Licht. Das sieht aus wie ein Kalender mit Türchen.
Ich bleibe noch auf, bis der Mond mich erkennt.`,
nacht:`Um diese Zeit reden nur noch die Wellen und ich.
Der Mond hat mir zugezwinkert. Mit dem anderen Auge.
Ich kann nicht schlafen. Ich habe schon rückwärts bis minus drei gezählt.
Nachts sind alle Katzen grau und alle Kühlschränke hell.
Leise, sonst wacht der Leuchtturm auf.
Ich habe [zahl] Sterne gezählt. Einer war ein Glühwürmchen.
Im Dunkeln klingt mein Magen wie [ein nom+ tier].
Ich wollte nur ein Glas Wasser. Jetzt stehe ich hier und denke über Wasser nach.
Wenn alle schlafen, gehört die Insel den Igeln.
Mein Bett ruft. Ich lasse es noch zweimal klingeln.
Die Nacht hat Taschen. Da ist viel Zeug drin.
Ein Schatten hat gegähnt. Ich war es selbst.
Nachts fallen mir die besten Ideen ein. Sie sind morgens leider weg.
Psst. Die Blumen sind schon zu.`,
sonnig:`Die Sonne scheint mir direkt in die gute Laune.
Bei so einem Wetter lächelt sogar mein Briefkasten.
Ich habe Schatten dabei, falls jemand welchen braucht.
Meine Nase bekommt Sommersprossen. Ich höre sie ploppen.
Blauer Himmel, keine Ausreden.
Heute trocknet die Wäsche, bevor sie hängt.
So ein Licht! Sogar meine Socken sehen edel aus.
Ich lege mich gleich auf die Wiese und werde ein Blatt.
Wer bei Sonne drinnen sitzt, muss einen guten Kuchen haben.
Die Steine am Strand sind warm. Ich habe mich bei allen vorgestellt.`,
regen:`Es regnet! Endlich spricht der Himmel mit uns.
Meine Schuhe machen Quatsch. Wirklich, hör mal: Quatsch, quatsch.
Ich zähle Tropfen. Bei hundert fange ich wieder von vorn an.
Der Regen hat meinen Garten gegossen. Und mein Bett. Ich hatte das Fenster vergessen.
Eine Pfütze ist ein Spiegel, in den man springen darf.
Bei Regen riecht der Weg nach früher.
Ich bin nicht nass. Ich bin glänzend.
Mein Schirm und ich haben heute verschiedene Meinungen.
Trommelt der Regen oder ist das mein Magen?
[pl tier] finden dieses Wetter wunderbar. Ich frage sie jedes Mal.
Heute ist Suppenwetter. Von oben und von unten.
Unter dem Vordach lernt man die nettesten Leute kennen.`,
sturm:`Der Wind hat mir gerade eine neue Frisur geschenkt.
Halt mich fest, ich bin leichter, als ich aussehe!
Mein Hut ist auf Reisen. Er schreibt hoffentlich.
Bei diesem Wind braucht man keine Schritte, nur eine Richtung.
Die Wäsche fliegt heute ihre eigene Runde.
Ich habe gegen den Wind geredet. Der Satz kam zurück.
Der Leuchtturm wackelt nicht. Das bin ich.
Alles, was nicht festgebunden ist, macht heute Urlaub.
So ein Wetter! Sogar die Möwen gehen zu Fuß.
Das Meer ist schlecht gelaunt. Ich lasse ihm etwas Platz.`,
gewitter:`Huch! Der Himmel hat gehustet.
Zwischen Blitz und Donner halte ich immer die Luft an.
Ich habe keine Angst. Ich sitze nur zufällig unter dem Tisch.
Da oben rückt jemand Möbel.
Der Blitz war eben so hell, dass ich meine Gedanken gesehen habe.
Bei Gewitter schmeckt Kakao doppelt gut.
Eins, zwei, drei, vier … es ist noch weit weg. Oder ich zähle zu schnell.
Mein Haar steht hoch. Der Rest von mir sitzt.
Donner ist nur ein sehr lautes „Na und?“.`,
schnee:`Schnee! Die Insel hat sich ein frisches Laken gegönnt.
Meine Spuren sehen aus wie von [ein dat+ tier].
Ich habe eine Flocke gefangen. Sie war kurz angebunden.
Es ist so still, dass man die Kälte knirschen hört.
Meine Nase ist schon im Winterurlaub.
Ich baue einen Schneemann. Er soll mir zuhören.
Unter dem Schnee schläft der ganze Garten. Bitte leise treten.
Drei Paar Socken und trotzdem nur zwei Füße.
Mein Atem macht Wolken. Ich bin ein kleines Wetter.
Wer den ersten Schneeball wirft, muss den Kakao bezahlen.`,
nebel:`Wo bist du? Ach, direkt vor mir.
Der Nebel hat die Insel ausgeliehen. Er bringt sie bestimmt zurück.
Ich habe eben jemanden begrüßt. Es war eine Laterne.
Heute sieht man nur, was einen wirklich etwas angeht.
Im Nebel klingt alles wie ein Geheimnis. Sogar mein Schluckauf.
Ich gehe mit ausgestreckten Armen. Aus Vorsicht und aus Spaß.
Irgendwo tutet ein Schiff. Oder es ist meine Tante.
Man könnte den Nebel in Gläser füllen und als Suppe verkaufen.`,
hitze:`Ich schmelze. Bitte sammelt mich später ein.
Es ist so heiß, dass mein Schatten nach Schatten sucht.
Eis zählt heute als Getränk.
Ich habe meinen Kopf in den Brunnen gehalten. Sehr zu empfehlen.
Der Sand macht mir Beine. Ich hüpfe seit einer Stunde.
Bei der Hitze bewegt sich nur das Nötigste. Der Ventilator.
Meine Butter ist jetzt ein See.
Ich fächle mir mit einem Brief Luft zu. Endlich mal gute Post.
Sogar [pl tier] tragen heute nur das Nötigste.`,
regenbogen:`Ein Regenbogen! Jemand hat den Himmel ausgepackt.
Ich habe das Ende gesucht. Es ist [ort], aber es läuft weg.
Sieben Farben und keine passt zu meiner Hose.
Bei einem Regenbogen darf man sich etwas wünschen. Ich nehme noch einen.
Der ist ja fast so bunt wie meine Ausreden.
Schau schnell hin, sie bauen ihn gleich wieder ab!
Der Regenbogen hat heute die Kurve gut gekriegt.`,
sternschnuppen:`Da! Eine Sternschnuppe! Ich habe vor Schreck nichts gewünscht.
Der Himmel verliert Glitzer. Ich hole die Schaufel.
Wünsch dir was, aber sag es nur ganz leise.
Ich habe mir [ein akk ding] gewünscht. Jetzt ist es verraten.
Jede Schnuppe ist ein Stern, der es eilig hat.
Heute Nacht schlafe ich mit offenen Augen.
So viele Wünsche auf einmal. Ich mache mir eine Liste.`,
hunger:`Mein Bauch hat gerade einen ganzen Satz gesagt.
Ich habe [ein akk ding] angeschaut und an Pfannkuchen gedacht.
Hast du etwas zu essen? Oder etwas, das so ähnlich aussieht?
Ich höre den Kühlschrank rufen. Dabei habe ich gar keinen.
Noch zehn Minuten, dann knabbere ich am Türrahmen.
In meinem Magen wohnt jetzt ein Echo.
Alles sieht aus wie Brot. Sogar du, von der Seite.
Ich könnte [ein akk+ ding] essen, wenn genug Senf da wäre.
Meine Gabel hat schon Staub angesetzt.
Ein Krümel. Ich bitte nur um einen einzigen Krümel. Oder zwei Teller.
Ich habe den Duft vom Nachbarn gegessen. Zweimal.
Wenn du ein Magenknurren hörst: Das ist kein Hund.
Mir ist so leer, ich könnte schweben.
Ich habe von Suppe geträumt und mit dem Löffel am Kissen gerührt.
Man sagt, Hunger ist der beste Koch. Ich finde ihn sehr unfreundlich.`,
traurig:`Heute passt mir nicht einmal mein Lieblingspulli.
Ich habe die Mundwinkel gesucht. Sie liegen unten.
Kann mich bitte jemand kurz in eine Decke rollen?
Alles ist ein bisschen zu laut und ein bisschen zu grau.
Ich habe meinem Tee zugehört. Der versteht mich.
Mir ist heute nach Fensterbank.
Die Sonne scheint, aber irgendwie an mir vorbei.
Ich seufze nur. Das ist wie Atmen mit Verzierung.
Vielleicht hilft ein Keks. Oder eine Umarmung. Oder ein Keks in der Umarmung.
Mein Herz hat heute einen Stein im Schuh.
Ich schaue mir alte Postkarten an. Auf allen scheint die Sonne.
Sag etwas Nettes. Es darf auch erfunden sein.
Ich wäre jetzt gern [ein nom ding]. Die haben es leicht.
Es wird schon wieder. Morgen oder am Dienstag.
Setz dich zu mir. Wir müssen gar nichts sagen.
Ich habe so lange aufs Meer geguckt, bis es verlegen wurde.`,
froh:`Ich könnte die ganze Welt umarmen! Fange ich mit dir an?
Heute hat sogar mein Frühstück gelacht.
Ich platze gleich vor guter Laune. Bitte zwei Schritte zurück.
Alles gelingt mir! Sogar das Butterbrot ist auf der richtigen Seite gelandet.
Ich hüpfe innerlich. Und jetzt auch äußerlich.
Wenn Glück Krümel macht, bin ich voller Krümel.
Mein Herz spielt Trompete.
So müsste jeder Tag riechen!
Ich habe heute [zahl] Leute angelächelt. Alle haben zurückgelächelt. Auch [der nom tier].
Weißt du was? Ich habe einfach gar keinen Grund zum Meckern.
Ich singe schon den ganzen Tag denselben Ton. Er ist einfach so schön.
Hurra! Ich weiß nicht wofür, aber hurra!
Ich habe mir selbst auf die Schulter geklopft. Es hat gutgetan.
Heute könnte ich Bäume streicheln.
Die Sorgen haben Urlaub und ich habe die Schlüssel.`,
paar:`{b} hat mir heute das letzte Stück Kuchen gelassen. Das ist Liebe.
Wenn {b} lacht, vergesse ich, was ich sagen wollte. Was wollte ich sagen?
Ich habe {b} einen Stein geschenkt. Einen besonders runden.
Wir haben jetzt eine gemeinsame Tasse. Es wird viel verhandelt.
{b} schnarcht ganz leise. Wie ein zufriedener Teekessel.
Mit {b} ist sogar Abwaschen ein kleines Fest.
Ich habe den Namen von {b} in den Sand geschrieben. Dann kam eine Welle und hat ihn behalten.
Heute Abend gehen {b} und ich [ort] spazieren. Hand in Hand, falls es rutschig wird.
{b} kennt alle meine Macken beim Vornamen.
Ich übe gerade ein Lied für {b}. Die Nachbarn kennen es schon.
Wenn {b} nicht da ist, rede ich mit dem Stuhl. Er antwortet weniger nett.
Wir haben denselben Humor. Meistens lachen wir an verschiedenen Stellen.
{b} hat mir [ein akk ding] repariert. Ich bin ganz verliebt in die Schraube.
Manchmal schauen wir uns an und sagen gleichzeitig: Pfannkuchen.
Ich habe zwei Herzen gemalt. Eins sieht aus wie eine Kartoffel. Das ist meins.`,
freund:`{b} und ich haben heute um die Wette geschwiegen. Ich habe verloren.
Auf {b} kann man sich verlassen. Sogar drauf setzen, einmal, aus Versehen.
Ohne {b} wäre es hier halb so laut und halb so schön.
{b} hat mir ein Geheimnis erzählt. Ich weiß es schon nicht mehr. Bei mir ist es sicher!
Wir haben einen Handschlag erfunden, {b} und ich. Er dauert vier Minuten.
Wenn {b} kocht, bringe ich den Feuerlöscher mit. Aus Freundschaft.
{b} und ich wollen zusammen [tun]. Vielleicht schon morgen.
Gestern habe ich mit {b} so gelacht, dass wir uns hinlegen mussten.
{b} sagt immer genau das Richtige. Oder etwas Lustiges. Beides zählt.
Ich habe {b} meinen Lieblingsplatz gezeigt. Jetzt ist er doppelt so schön.
{b} leiht sich ständig meinen Kochlöffel. Und bringt ihn mit Kuchen zurück.
Echte Freunde sagen dir, wenn du Spinat zwischen den Zähnen hast. {b} hat es allen gesagt.
Mit {b} kann man sogar über [pl ding] stundenlang reden.
Wenn ich {b} sehe, winken meine Hände von allein.
Ich vertraue {b} alles an. Außer meinem Pudding.`,
streit:`Mit {b} rede ich nicht. Das kannst du {b} gern ausrichten.
{b} hat angefangen. Ich habe nur weitergemacht.
Ich bin überhaupt nicht wütend auf {b}. Ich stampfe immer so.
Wenn {b} zuerst Entschuldigung sagt, habe ich sofort verziehen. Seit gestern schon.
Ich habe den ganzen Weg lang gute Antworten für {b} geübt. Jetzt ist {b} nicht da.
Pah! {b}! Pah!
Eigentlich fehlt mir das Gequatsche von {b}. Aber psst.
Ich habe {b} von meiner Kuchenliste gestrichen. Mit Bleistift.
{b} hat meine Mütze beleidigt. Eine Mütze kann sich nicht wehren!
Streiten macht müde. Und hungrig. Und ein bisschen dumm.
Ich gucke weg, wenn {b} vorbeikommt. Aber mit einem Auge schiele ich.
Vielleicht war ich auch ein winziges bisschen schuld. Höchstens so viel.`,
verliebt:`In meinem Bauch üben Schmetterlinge Seiltanz.
Hat {b} etwas über mich gesagt? Nur so. Rein sachlich.
Ich habe {b} angelächelt und bin gegen eine Laterne gelaufen.
Ich schreibe Gedichte. Alles reimt sich plötzlich auf {b}.
Wenn {b} „Hallo“ sagt, klingt das wie ein ganzes Konzert.
Ich habe drei Blütenblätter gezupft: Ja, nein, Mittagessen.
Kannst du mal gucken, ob {b} guckt?
Ich kann seit Tagen nur noch halbe Sätze, weil ich dann immer an.
Mein Herz klopft so laut, dass jemand „Herein“ gerufen hat.
Ich habe {b} einen Keks aufgehoben. Seit einer Woche.
Ob {b} auch gern [tun] würde? Das wäre ein Zeichen.
Ich trage heute mein bestes Hemd. Zufällig. Falls {b} zufällig vorbeikommt.`,
allein:`Ich kenne hier noch nicht viele Leute. Der Baum da ist nett.
Mit wem könnte ich mich wohl anfreunden? Am besten mit jemandem, der [pl ding] mag.
Ich habe mich gestern selbst besucht. Ich war sogar zu Hause.
Ein zweiter Stuhl steht bereit. Er wartet auf jemanden.
Neue Leute sind wie neue Schuhe. Erst drückt es, dann läuft es.
Ich winke jedem, der vorbeikommt. Bisher haben zwei Bäume zurückgewinkt.
Man müsste jemanden zum Tee einladen. Jemanden mit eigener Tasse.
Ich habe mir eine Freundesliste gebastelt. Sie hat noch viel Platz.`,
kind:`Wenn ich groß bin, werde ich Bagger.
Ich bin schon fast so groß wie gestern!
Warum ist der Himmel oben?
Ich habe einen Zahn, der wackelt. Willst du mal? Nein, nicht anfassen!
Ich kann schon bis hundert zählen. Zwischen dreißig und achtzig muss ich raten.
Erwachsene sitzen so viel. Haben die alle müde Beine?
Ich habe einen Stock gefunden. Das ist der beste Stock der Welt.
Unter meinem Bett wohnt [ein nom+ tier#1]. Ich habe [er akk #1] Herr Müller genannt.
Ich will noch nicht schlafen, ich bin überhaupt nicht gähn.
Gemüse ist nur grün, weil es selbst nicht schmeckt.
Ich habe eine Höhle gebaut. Eintritt nur mit Keks.
Darf ich in die Pfütze? Ich frage nur, weil ich schon drin bin.
Ich kann schneller rennen als mein Schatten. Außer abends.
Guck mal, was ich kann! Nein, du musst richtig gucken!
Meine Lieblingszahl ist lila.
Ich habe meinem Essen ein Gesicht gemacht. Jetzt tut es mir leid.
Wann ist endlich später?
Ich weiß ein Geheimnis. Es hat mit Glitzer zu tun.
Wir haben Fangen gespielt. Ich war der Boden.
Kann man auf Wolken Trampolin springen? Wer darf das entscheiden?`,
ich:`Ach, {a}! Eben habe ich noch gut über dich geredet.
Ob {a} heute etwas Besonderes vorhat? Es sieht so aus.
{a} hat mir neulich geholfen. Das habe ich mir gemerkt.
Wenn {a} über den Dorfplatz geht, drehen sich sogar die Tauben um.
Ich glaube, {a} hat diese Insel ausgesucht, weil die beiden so gut zusammenpassen.
Sag {a} bitte, dass meine Tür offen ist. Sie klemmt nämlich.
{a} hat einen guten Blick für [pl ding].
Kennst du {a}? Ich habe da nur Gutes gehört. Meistens von {a}.
Ich habe {a} heute schon zweimal gesehen. Einmal davon war es ein Busch.
Was {a} hier alles auf die Beine stellt! Und die Beine sind auch schön.`,
haustier:`Mein Tier hat mich heute früh geweckt. Mit dem ganzen Körper.
Ich verstehe jedes Wort von meinem Tier. Es sagt meistens „Futter“.
Mein Tier und ich haben denselben Gang. Ich war zuerst da.
Heute hat mein Tier einen Schatten angebellt. Oder so etwas Ähnliches wie bellen.
Man räumt anders auf, wenn jemand zuguckt, der Fell hat.`,
hut:`Unter diesem Hut entstehen die besten Ideen. Sie kommen nur nicht raus.
Mein Hut sitzt. Ich stehe. Wir teilen uns die Arbeit.
Mit Hut bin ich gleich viel größer. Und wichtiger. Und wärmer.
Hast du meinen Hut gesehen? Ach, ich trage ihn ja noch.
Dieser Hut und ich haben schon einiges zusammen überstanden. Hauptsächlich Türrahmen.
Jemand hat meinen Hut gegrüßt. Mich nicht.`,
neu:`Ich bin noch neu hier. Wo ist oben?
Meine Kisten sind noch zu. In einer raschelt es.
Von meinem Fenster aus sehe ich das Meer. Wenn ich mich weit hinauslehne. Sehr weit.
Ich habe mich schon zweimal verlaufen. Es war beide Male schön.
Alle grüßen hier. Ich grüße vorsichtshalber auch die Laternen.
Mein neues Zuhause knarrt freundlich.`,
stolz:`Ich bin über mich hinausgewachsen. Zum Glück sind die Decken hoch.
Neulich hat mich jemand um Rat gefragt. Mich!
Ich habe so viel gelernt, dass ich schon wieder Platz schaffen muss.
Früher war ich schüchtern gegenüber [pld ding]. Vorbei!
Ich habe mir selbst eine Medaille gebastelt. Aus Käsepapier.
Man nennt mich jetzt „die Person, die weiß, wo der Eimer steht“.`,
fruehling:`Überall ploppen Knospen. Man muss nur leise genug sein.
Der Frühling hat angeklopft und gleich den halben Garten mitgebracht.
Ich habe Heuschnupfen und bin trotzdem begeistert. Hatschi!
Alles riecht nach Anfang.
Die Vögel üben schon wieder die Lieder vom letzten Jahr.
Ich säe Radieschen und Hoffnung.
Mein Wintermantel und ich haben uns heute getrennt.`,
sommer:`Der Sommer liegt auf der Insel wie eine dicke Katze.
Sand in den Schuhen, Salz im Haar, Eis am Kinn.
Um neun Uhr abends ist noch Nachmittag. Großartig!
Ich habe meine Zehen in jede einzelne Welle gehalten.
Meine Wassermelone hat heute Vorrang.
Barfuß merkt man erst, wie freundlich der Boden ist.
Im Sommer dauern Gespräche länger. Und Umwege auch.`,
herbst:`Die Blätter fallen. Ich habe versucht, sie wieder anzukleben.
Kastanien in der Tasche sind wie kleine Öfen.
Der Herbst malt mit allen Farben, die im Sommer übrig waren.
Es raschelt bei jedem Schritt. Heimlich schleichen fällt aus.
Kürbissuppe! Ich sage nur Kürbissuppe!
Ich habe einen Laubhaufen gebaut und bin sofort eingezogen.
Der Wind riecht nach Pilzen und Wollsocken.`,
winter:`Ich trage so viele Schichten, ich bin praktisch eine Zwiebel.
Meine Nase ist heute eine kleine rote Laterne.
Im Winter sind Decken die besten Freunde.
Der Kakao war heiß, meine Zunge ist es jetzt auch.
Es ist früh dunkel. Mehr Zeit für Kerzen!
Ich habe einen Eiszapfen gelutscht. Geschmacksrichtung: Dach.
Drinnen ist es am schönsten, wenn es draußen knackt.`,
};
// Berufe: der erste Teil des Schlüssels wird im Berufsnamen gesucht
const BERUFTEXT = {
'bäck|back':`Mein Tag beginnt, wenn die Eulen Feierabend machen.
Brot ist nur Mehl mit Selbstvertrauen.
Ich erkenne Leute daran, wie sie ihr Brötchen aufschneiden.
Heute ist mir ein Teig entwischt. Er kam bis zur Tür.
Wer mich umarmt, ist danach weiß.
Die krummen Hörnchen esse ich selbst. Aus Berufsehre.`,
'boot|schiff|fähr':`An Land schwankt mir der Boden zu wenig.
Ich kenne jede Welle beim Vornamen. Die große heißt Gudrun.
Heute hat ein Fahrgast den Anker streicheln wollen.
Backbord ist links. Ich habe es mir auf die Hand geschrieben. Auf die linke.
Die See war ruhig. Verdächtig ruhig.
Mein Boot hat einen eigenen Kopf. Er ist vorne.`,
'post|brief':`Ich kenne die Handschrift von jedem Menschen auf dieser Insel.
Heute hatte ich ein Paket, das getickt hat. Es war eine Uhr.
Ich lese keine Postkarten. Nur die Rückseiten. Aus Versehen.
Manche Briefe sind so schwer, da steckt bestimmt eine Wahrheit drin.
Der Hund am Tor und ich haben jetzt ein Abkommen.
Zustellen heißt nicht vollstellen. Ich habe den Unterschied gelernt.`,
'gärt|garten':`Meine Tomaten hören gern Musik. Die Gurken eher nicht.
Unkraut ist auch nur Kraut mit schlechtem Ruf.
Unter meinen Fingernägeln wächst schon Kresse.
Ich habe einer Rose heute die Meinung gesagt. Sie hat gestochen.
Regenwürmer sind meine fleißigsten Kollegen.
Gießen, warten, staunen. Mehr ist es nicht.`,
'leucht':`Zweihundert Stufen hoch, zweihundert runter. Und dann merke ich, dass die Brille oben liegt.
Nachts winke ich den Schiffen. Mit sehr viel Licht.
Von da oben sieht jeder Streit klein aus.
Die Lampe und ich sind beide am hellsten, wenn es dunkel ist.
Heute hat eine Möwe an die Scheibe geklopft. Sie wollte die Uhrzeit wissen.
Ich putze das Glas so lange, bis man den Morgen sieht.`,
'fris|haar':`Haare erzählen mir mehr als Leute.
Nur die Spitzen, sagen sie. Und dann weinen sie vor Glück.
Ich habe heute einen Wirbel besiegt. Es ging über drei Runden.
Meine Schere hat einen Namen. Bitte frag nicht welchen.
Unter dem Umhang sehen alle gleich aus. Das ist fast schon weise.
Ich fege jeden Abend genug Haare für einen kleinen Hund zusammen.`,
'report|zeitung':`Ist das eine Neuigkeit oder kann das in meinen Block?
Heute groß auf Seite eins: Es ist nichts passiert. Mit Foto!
Ich habe [ein akk tier] befragt. Kein Kommentar.
Eine gute Überschrift ist wie [ein nom ding]. Man stolpert drüber.
Meine Quelle ist geheim. Sie sitzt da drüben und isst Eis.
Mein Bleistift war heute schneller als die Wahrheit. Ich musste radieren.`,
'koch|köch':`Das Geheimnis ist Butter. Das andere Geheimnis ist mehr Butter.
Ich habe heute eine Zwiebel zum Weinen gebracht. Endlich mal andersherum.
Wer in meine Töpfe guckt, muss auch abwaschen.
Salz kann man nicht zurücknehmen. Manche Worte auch nicht.
Ich probiere nur. Den vierten Teller schon.
Die Suppe war so gut, dass der Löffel nicht herauswollte.`,
'lehr|schul':`Heute habe ich mehr gelernt als alle anderen.
Kreide im Haar ist mein Markenzeichen.
Es gibt keine dummen Fragen. Aber heute war es knapp.
Ich habe Augen im Hinterkopf. Eins davon ist kurzsichtig.
Zwei plus zwei ist vier. Darüber wurde heute lange abgestimmt.
Die Pausenglocke höre ich noch im Schlaf.`,
'tier':`Heute hat mir ein Huhn vertraut. Das war ein großer Moment.
Ich rieche nach Stall. Für manche bin ich dadurch unwiderstehlich.
Jedes Tier hat eine Stelle, an der es gern gekrault wird. Ich auch.
Die Ziege hat meinen Dienstplan gegessen. Ich habe jetzt frei.
Eine Schildkröte zu impfen, erfordert vor allem Zeit.
Tiere lügen nie. Nur beim Futter.`,
'erfind':`Ich habe etwas erfunden. Jetzt muss ich noch herausfinden, was.
Rauch ist ein gutes Zeichen. Meistens.
Mein selbstrührender Löffel hat heute gekündigt.
Beim dritten Knall kamen die Nachbarn.
Jede große Idee fängt mit einer angesengten Augenbraue an.
Ich brauche mehr Klebeband. Es gibt immer einen Grund für mehr Klebeband.`,
'handwerk|bau':`Dreimal gemessen, zweimal gesägt, einmal geflucht.
Das hält! Und wenn nicht, war es nur geliehen.
Jede schiefe Wand ist von irgendwo aus gerade.
Mein Hammer trifft immer. Nur nicht immer den Nagel.
Ich höre einem Dielenbrett an, was ihm fehlt.
Wer keine Schraube locker hat, braucht mich auch nicht.`,
'bade|rett':`Nicht vom Beckenrand! Ach so, das ist ja das Meer.
Ich habe heute eine Luftmatratze gerettet. Sie war sehr dankbar.
Sonnencreme ist mein Parfüm.
Ich habe das Wasser im Blick. Es bewegt sich verdächtig.
Einmal pfeifen heißt: raus. Zweimal heißt: Mir ist langweilig.
Wer schwimmen kann, hat das Meer schon halb zum Freund.`,
'detekt':`Interessant. Du hast heute Marmelade gegessen. Erdbeere.
Ich suche nach Spuren. Die hier ist von mir.
Alle sind verdächtig, bis der Kuchen wieder da ist.
Mein Fall: Wer hat [der akk ding] vom Dorfplatz bewegt?
Ich beobachte unauffällig. Deshalb der große Hut.
Die Lösung lag unter dem Sofa. Da liegt sie immer.`,
'musik|sing':`Ich habe einen Ohrwurm. Er zahlt keine Miete.
Heute klang sogar der Wasserhahn in Dur.
Üben, üben, üben. Die Nachbarn sagen: ziehen, ziehen, ziehen.
Pausen sind auch Noten. Die spiele ich am besten.
Mein Instrument ist verstimmt. Ich habe mich entschuldigt.
Applaus ist Regen für die Seele.`,
'künstl|gaukl|straße':`Heute lagen drei Taler und ein Knopf im Hut. Der Knopf war von Herzen.
Ich stehe eine Stunde still und nenne es Kunst.
Fünf Bälle gehen. Beim sechsten geht es rund.
Kinder sind das ehrlichste Publikum. Eins hat gegähnt.
Die Straße ist meine Bühne. Der Bordstein mein Rang.
Ich verbeuge mich auch, wenn keiner guckt. Zur Übung.`,
'':`Feierabend ist mein Lieblingswort mit zehn Buchstaben oder so.
Ich habe heute gearbeitet. Man sieht es am Seufzen.
Die Pause war wieder der erfolgreichste Teil des Tages.
Morgen muss ich wieder ran. Heute muss ich erst mal sitzen.
Man hat mich gelobt! Ich habe es mir aufgeschrieben.
Meine Arbeit macht sich nicht von allein. Ich habe lange gewartet, um das zu prüfen.`,
};
// Gespräche zu zweit: Zeilen mit "/" getrennt, A beginnt. ? am Anfang der Zeile gibt die Lage an (freund, fremd, paar, kind, alle)
const GESPRAECHE = {
alle:`Hast du schon gehört? [ein nom+ ding#1] steht [ort]./Wirklich? Seit wann?/Seit heute früh. Keiner weiß, warum./Dann gehört [er nom #1] jetzt der Insel.
Was machst du da?/Ich übe [tun]./Und? Klappt es?/Nein. Aber ich sehe gut dabei aus.
Weißt du, wie spät es ist?/Ungefähr heute./Danke, das hilft.
Du hast da etwas im Gesicht./Wo?/Überall. Es ist dein Lächeln./Jetzt werde ich rot. Das ist noch mehr im Gesicht.
Magst du [pl ding]?/Nur [ort]./Interessant. Ich nur im Winter.
Ich habe [zahl] Kekse gebacken./Und wo sind sie?/Das ist eine sehr persönliche Frage.
Riechst du das?/Was denn?/Nichts. Ist das nicht herrlich?
Kannst du ein Geheimnis behalten?/Natürlich!/Ich auch./…/Eben.
Wie geht es dir heute?/Geradeaus. Und dir?/Meistens links herum.
Guck mal, die Wolke da!/Sie sieht aus wie [ein nom ding]./Ich finde, wie [ein nom tier]./Sie sieht aus wie beide. Tüchtige Wolke.
Ich glaube, ich werde berühmt./Womit denn?/Das überlege ich mir noch./Sag Bescheid, ich klatsche dann.
Hast du [mein akk ding#1] gesehen?/Wie sieht [er nom #1] denn aus?/Wie immer. Nur gerade nicht da.
Warum trägst du [ein akk ding#1] herum?/Weil [er nom #1] allein nicht laufen kann./Leuchtet ein.
Ich gehe jetzt [tun]./Schon wieder?/Man wird nicht von allein gut./Stimmt. Ich drücke dir die Daumen.
Was würdest du auf eine einsame Insel mitnehmen?/Wir sind auf einer Insel./Ach ja. Und? Was hast du dabei?/[ein akk ding]. Leider.
Mir ist langweilig./Mir auch./Wollen wir uns zusammen langweilen?/Dann ist es ja nicht mehr langweilig./Mist.
Du, ich habe eine Idee!/Gefährlich oder klebrig?/Beides./Ich hole die Handschuhe.
Neulich habe ich [ein dat tier] die Hand geschüttelt./Und?/Sehr fester Druck.
Kannst du pfeifen?/Nur mit vollem Mund./Das ist keine Kunst./Das ist genau die Kunst.
Ich habe {w} geträumt./Schon wieder?/Diesmal in Farbe.
Hast du gut geschlafen?/Ich war nicht dabei./Wie meinst du das?/Ich hatte die Augen zu.
Was gibt es heute bei dir zu essen?/Überraschung./Was für eine?/Das wüsste ich auch gern.
Gestern bin ich in ein Loch gefallen./Schlimm?/Nein, nett. Es war noch jemand da.
Sag mal, bist du gewachsen?/Nein, ich stehe auf [ein dat ding]./Steht dir gut.
Zeigst du mir, wie man [tun] lernt?/Das kann man nicht zeigen. Das muss man essen./Was?/Entschuldige, ich habe Hunger.
Wollen wir tauschen?/Was denn?/Schuhe. Nur bis zum Abend./Links oder rechts?
Ich habe heute [ein akk tier] gerettet./Wovor?/Vor mir. Ich wäre fast draufgetreten.
Du redest mit [ein dat ding#1]?/[er nom #1] hat angefangen./Dann lasst euch nicht stören.
Weißt du, was ich an dieser Insel mag?/Das Meer?/Dass es rundherum ist. Man vergisst nie, wo es war.
Was hast du da in der Tasche?/Wind./Zeig mal!/Zu spät.
Ich kann nicht mehr./Was hast du denn gemacht?/Noch nichts. Aber ich habe es mir genau vorgestellt.
Hörst du das Rauschen?/Das ist das Meer./Ich dachte, das ist mein Kopf./Dann ist dein Kopf sehr groß und schön.
Heute ist mein Glückstag!/Warum?/Ich habe [zeit] beschlossen, dass er es ist.
Gibst du mir einen Rat?/Iss nie Suppe mit der Gabel./Ich meinte etwas Größeres./Iss nie Suppe mit einem Rechen.
Du siehst aus, als hättest du etwas angestellt./Ich? Nie! Welches Etwas denn?/Das mit [der dat ding]./Ach, DAS.
Ich werde morgen früh aufstehen./Das sagst du jeden Tag./Und jeden Morgen werde ich dabei besser im Liegen.
Kennst du den kürzesten Weg [hin]?/Ja./Und?/Er ist nicht der schönste.
Mein Nachbar übt Trompete./Schön?/Er hat sehr viel Luft.
Haben wir uns nicht schon einmal gesehen?/Gestern. Und heute früh. Und eben./Du kamst mir gleich bekannt vor.
Was machst du, wenn es regnet?/Nass werden./Und wenn die Sonne scheint?/Wieder trocken. Es ist ein Hobby.
Ich habe [ein akk+ ding#1] für dich./Für mich? Warum?/[er nom #1] passt nicht mehr in mein Haus./Ich bin gerührt.
Glaubst du, Fische haben Durst?/Sie müssten nur den Mund aufmachen./Genau das wundert mich ja.
Lass uns wetten!/Worum?/Um nichts./Ich setze doppelt so viel.
Du bist spät dran./Wir waren gar nicht verabredet./Umso schlimmer.
Ich habe das Licht angelassen./Wo?/In der Sonne./Das macht nichts, abends geht es von allein aus.
Weißt du, was mir Angst macht?/Was?/[pl ding], die lächeln./Danke. Jetzt mir auch.
Schau, meine neuen Schuhe!/Die sind ja verschieden./Ja, ich konnte mich nicht entscheiden. Du siehst das Ergebnis.
Darf ich mal deine Mütze aufsetzen?/Warum?/Ich möchte wissen, wie du denkst./Und?/Es zieht ein bisschen.
Erzähl mir etwas Schönes./Es gibt heute Kuchen./Und jetzt etwas Trauriges./Es gab heute Kuchen.
Ich habe meine Brille verloren./Du trägst gar keine Brille./Siehst du! So lange ist sie schon weg.
Wie viele Muscheln hast du gefunden?/[zahl]. Und eine, die behauptet, ein Stein zu sein./Man muss jedem eine Chance geben.
Mein Garten wächst nicht./Redest du mit den Pflanzen?/Ja, aber sie unterbrechen mich ständig.
Ich muss dir etwas beichten./Oh je./Ich habe deinen Pudding gegessen./Ich hatte gar keinen Pudding./Dann muss ich noch jemandem etwas beichten.
Hast du Pläne für später?/[tun]. Und du?/Dir dabei zusehen. Mit Decke.`,
freund:`Da bist du ja! Ich habe auf dich gewartet./Lange?/Seit eben./Dann habe ich mich ja beeilt.
Weißt du noch, damals am Strand?/Als du [ein akk ding#1] verloren hast?/Und du [er akk #1] gefunden hast. Mit dem Fuß./Das tat weh. Schön war es trotzdem.
Du bist der beste Mensch, den ich kenne./Du kennst [zahl] Leute./Ja, und ein paar davon sind richtig gut.
Handschlag?/Handschlag! Klatsch, Klatsch, Ellbogen, Drehung …/Du hast das Miauen vergessen./Miau.
Kommst du heute Abend rüber?/Was gibt es?/Mich. Und Reste./Ich bringe die Gabeln mit.
Ich habe dir etwas mitgebracht!/Einen Stein?/Einen besonderen Stein./Woran erkennt man das?/Ich habe ihn dir mitgebracht.
Bist du mir noch böse?/Wegen was?/Dann sage ich lieber nichts./Jetzt will ich es wissen!
Lass uns etwas Verrücktes machen./Gut. Ich esse heute den Nachtisch zuerst./Du bist nicht zu bremsen!
Wenn ich ein Tier wäre, was wäre ich?/[ein nom+ tier]./Und du?/Das Tier daneben.
Ich hatte heute so einen Tag./Welchen?/So einen, an dem man dich braucht./Hier bin ich. Kakao?
Du kennst mich zu gut./Ich weiß sogar, was du jetzt sagst./Käsekuchen./Siehst du. Das wusste ich nicht. Du bist großartig.
Warum lachst du?/Weil du lachst./Und warum lache ich?/Keine Ahnung, hör bloß nicht auf!
Wollen wir ein Lied erfinden?/Über {w}?/Worüber sonst!
Hilfst du mir beim Umräumen?/Schon wieder?/Der Stuhl wollte ans Fenster./Dann soll er doch gehen, er hat vier Beine.`,
fremd:`Guten Tag. Wir kennen uns noch nicht./Doch, ich habe dir gestern gewinkt./Das galt mir? Ich habe mich umgedreht!
Bist du neu hier?/Nein, ich stehe nur selten auf dieser Seite./Willkommen auf dieser Seite.
Schönes Wetter, oder?/Ja./…/Und der Boden ist auch gut./Sehr guter Boden.
Entschuldigung, ist dieser Platz noch frei?/Das ist eine Wiese./Also ja?
Ich heiße {a}./Angenehm. Ich weiß noch nicht genau, wie ich heute heiße. Meistens {b}.
Du kommst mir bekannt vor./Ich war neulich hinter einem Busch./Genau! Der Busch!
Magst du auch so gern [tun]?/Ich habe es noch nie probiert./Dann hast du noch alles vor dir. Beneidenswert.
Ist das dein Schatten?/Ja, warum?/Er hat mich zuerst gegrüßt. Netter Kerl.
Ich rede eigentlich nicht mit Fremden./Ich auch nicht./Gut, dass wir das besprochen haben.
Verzeihung, wo geht es hier [hin]?/Immer der Nase nach./Meine zeigt nach oben./Dann wird es ein längerer Ausflug.`,
paar:`Na, du?/Na, du!/Hast du mich vermisst?/Ich war doch nur kurz am Briefkasten./Trotzdem.
Was denkst du gerade?/An dich. Und ein bisschen an Käse./In dieser Reihenfolge?/Meistens.
Ich habe dir das weiche Kissen gelassen./Und ich dir die warme Seite vom Bett./Wir liegen beide falsch, oder?/Wunderbar falsch.
Schau, der Mond ist fast rund./Wie du nach dem Sonntagsessen./Und trotzdem guckst du hin./Immer.
Tanzt du mit mir?/Hier gibt es keine Musik./Ich summe./Du summst schief./Dann tanzen wir eben schief.
Wenn wir alt sind, sitzen wir genau hier./Mit [ein dat ding]?/Mit zwei. Damit es keinen Streit gibt.
Du hast mir gar nichts mitgebracht./Doch. Mich./Oh. Das nehme ich. Ohne Verpackung.
Gibst du mir deine Hand?/Beide?/Eine reicht. Mit der anderen halte ich den Kuchen.
Ich mag dein Lachen./Es klingt wie [ein nom+ tier]./Ich mag [pl tier].
Weißt du noch, was du zuerst zu mir gesagt hast?/„Vorsicht, Stufe“?/Es war sehr romantisch. Ich bin trotzdem gefallen.`,
kind:`Spielst du mit mir?/Was denn?/Du bist der Baum und ich bin das Wetter./Bitte nicht wieder Gewitter.
Wie alt bist du?/Alt genug./Wofür?/Für einen zweiten Keks.
Ich kann bis hundert zählen!/Zeig mal./Eins, zwei, hundert./Verblüffend schnell.
Warum haben Erwachsene Falten?/Vom Lachen./Dann war das aber ein guter Witz.
Ich habe ein Monster unter dem Bett./Ist es nett?/Es heißt Socke und hat Angst vor mir.
Kannst du mich hochheben?/Uff. Du bist ja schwer geworden!/Das sind die Ideen.
Wann bin ich groß?/Eines Morgens, ganz plötzlich./Dann stelle ich mir den Wecker.`,
};
// Streit: Grund als Meldung, dann der Wortwechsel
const STREITEREI = `{a} sagt, die Insel sei rund. {b} besteht auf eiförmig.|Rund!/Ei!/Rund!/EI!
{b} hat aus {as} Lieblingstasse getrunken.|Das war MEINE Tasse!/Da stand kein Name drauf!/Doch! Unten!
{a} findet, {b} atmet zu laut.|Kannst du leiser atmen?/Kannst du leiser hören?
{b} hat {as} Sandburg für einen Haufen gehalten.|Du bist in meinen Rittersaal getreten!/Welcher Rittersaal? Das ist Sand!
Beide wollten dieselbe Parkbank. Jetzt sitzt niemand.|Ich war zuerst da!/Mein Schatten war zuerst da!
{a} hat das Ende von {bs} Witz verraten.|Ich war gerade beim besten Teil!/Der beste Teil war, dass er vorbei ist.
{b} behauptet, Kartoffeln seien Obst.|Kartoffeln wachsen unter der Erde!/Schüchternes Obst!
Es geht um Knoblauch. Mehr will niemand sagen.|Einmal am Tag reicht!/Du meinst: einmal je Stunde!
{a} hat {b} beim Verstecken nicht gesucht.|Ich saß drei Stunden im Busch!/Du warst eben sehr gut.
{b} hat {as} Hut als Obstschale benutzt.|Da waren PFLAUMEN drin!/Sie standen ihm besser als dir!
{a} und {b} streiten, wer besser streiten kann.|Ich streite viel besser!/Eben nicht!/Siehst du, schwach!
{b} hat gegähnt, während {a} erzählt hat.|Langweile ich dich?/Nein, mein Mund wollte nur kurz raus.
{a} hat ungefragt {bs} Hecke geschnitten.|Das war ein Schwan!/Jetzt ist es eine Hecke.
Beim Kartenspiel lagen plötzlich fünf Könige auf dem Tisch.|Fünf Könige!/Vielleicht haben sie Besuch.
{b} hat {as} Frisur mit einem Besen verglichen.|Nimm das zurück!/Es war ein sehr schöner Besen!
{a} hat zu {b} „Na, auch schon wach?“ gesagt. Es war drei Uhr nachmittags.|Das war spitz!/Das war eine Uhrzeit!
Wer den letzten Keks genommen hat, bleibt unklar. Beide haben Krümel.|Du hast Krümel am Kinn!/Das sind Sommersprossen!
{b} pfeift seit Tagen dasselbe Lied.|Bitte ein anderes Lied!/Es gibt kein anderes Lied.
{a} hat {bs} Gummistiefel mit Pudding gefüllt. Aus Forschung.|Meine Socken sind Vanille!/Das Ergebnis ist also da!
{b} hat beim Wettlauf eine Abkürzung genommen.|Durchs Haus gilt nicht!/Die Tür stand offen!
{a} nennt {bs} Kunstwerk „einen Fleck“.|Das ist ein Sonnenuntergang!/Auf dem Teppich?
Es ging um die Frage, ob man Suppe isst oder trinkt.|Essen!/Trinken!/Mit einem LÖFFEL!/Ein kleiner Becher mit Stiel!
{b} hat {as} Geheimnis weitererzählt. Nur ein einziges Mal. Auf dem Dorfplatz.|Das war geheim!/Ich habe ganz leise gerufen!
{a} hat {bs} Regenschirm verliehen. An den Wind.|Wo ist mein Schirm?/Im Prinzip überall.`;
const VERSOEHNT = `Tut mir leid./Mir auch./Kuchen?/Kuchen.
Ich war ein Dickkopf./Und ich ein Stursack./Wir passen gut zusammen.
Ich habe dich vermisst./Es waren nur ein paar Stunden./Sehr lange Stunden.
Frieden?/Frieden. Aber ich hatte trotzdem ein bisschen recht./Und ich ein bisschen mehr.
Weißt du noch, worum es ging?/Nein./Ich auch nicht. Dann war es wohl nicht wichtig.
Umarmung?/Na gut. Aber eine lange!`;
const FLIRT = `Du hast da etwas im Haar./Was denn?/Sonnenlicht. Steht dir./Oh.
Bist du öfter hier?/Ich wohne hier./Was für ein Zufall. Ich auch.
Dein Lachen ist mir eben runtergefallen. Hier, bitte./Danke. Es war noch warm.
Ich wollte eigentlich etwas Kluges sagen./Und?/Dann hast du geguckt.
Wenn du ein Keks wärst, würde ich dich nicht essen./Das ist das Netteste, was mir je jemand gesagt hat.
Gehen wir ein Stück?/Wohin?/Egal. Hauptsache langsam.
Mein Herz hat gerade gestolpert./Hat es sich wehgetan?/Nein. Es ist weich gelandet.
Ich habe heute Nacht von dir geträumt./Was habe ich gemacht?/Du hast [ein akk ding] repariert. Sehr elegant.
Magst du Sterne?/Ja./Ich zeige dir meinen liebsten. Er steht gerade vor mir./Du bist rot geworden!/Das ist der Sonnenuntergang.
Ich habe zwei Eis gekauft. Aus Versehen./Und jetzt?/Jetzt wäre es schön, wenn du auch aus Versehen Hunger hättest.
Du riechst nach Regen und Brot./Ist das gut?/Das ist das Beste.
Kannst du mir helfen? Ich suche den Weg./Wohin denn?/Zu dir. Oh, schon da.`;
const KOMPLIMENTE = `{b}, du siehst heute aus wie ein guter Einfall.
Mit dir würde ich sogar einen Schrank aufbauen, {b}.
{b}, deine Stimme klingt wie warme Brötchen.
Wenn {b} einen Raum betritt, wird sogar die Lampe heller.
{b}, du hast die freundlichsten Augenbrauen der Insel.
{b}, niemand kann so schön [tun] wie du.
{b}, du bist wie der erste Schluck Kakao.
Deine Ideen, {b}, haben alle ein Fenster zum Meer.
{b}, bei dir fühlt man sich wie Freitagnachmittag.
Du hörst so gut zu, {b}, dass meine Wörter sich Mühe geben.
{b}, sogar Parkbänke freuen sich, wenn du dich setzt.
Man sollte dich auf Briefmarken drucken, {b}.
{b}, du lachst, als hättest du die Freude erfunden.
Neben {b} sieht sogar der Regen gepflegt aus.
{b}, du bist genau die richtige Menge Mensch.
Deine Geduld, {b}, reicht zweimal um die Insel.
{b}, wenn du ein Weg wärst, würde ich dich absichtlich lang gehen.
Ich mag, wie {b} die Dinge nicht kompliziert macht.
{b}, du hast heute Morgen bestimmt die Sonne geweckt.
Deine Schuhe haben Glück, {b}. Sie dürfen überallhin mit.
{b}, mit dir ist Schweigen fast so schön wie Reden.
Du riechst nach Abenteuer, {b}. Und nach Seife.
{b}, dein Humor hat Muskeln.
Wenn Freundlichkeit laut wäre, könnte man {b} bis zum Festland hören.
{b}, du bist der Grund, warum ich zwei Stühle habe.
Deine Suppe, {b}, hat mir neulich das Leben gerettet. Also den Dienstag.
{b}, du bist klüger als mein Wecker. Und der weiß immerhin, wie spät es ist.
Sogar deine Fehler haben Stil, {b}.
{b}, du leuchtest. Ist das neu oder habe ich endlich hingesehen?
Mit einem Menschen wie {b} braucht man kein Wetter.`;
const WITZE = `Was macht ein Leuchtturm im Urlaub?|Endlich mal das Licht aus.
Warum hat der Besen verschlafen?|Weil niemand ihn aufgekehrt hat.
Was sagt die Teekanne zur Tasse?|Du hast einen Sprung? Ich pfeife auf dem letzten Loch!
Warum nehmen Schnecken nie den Bus?|Sie sind lieber schon zu Hause.
Was ist die Lieblingsspeise der Laterne?|Hauptsache, leicht bekömmlich.
Warum war die Tomate beim Friseur so rot?|Der Salat hat sich vor ihr angezogen.
Warum sind Wolken schlechte Freunde?|Beim kleinsten Druck lassen sie alles fallen.
Wie nennt man eine Möwe mit Regenschirm?|Übervorsichtig.
Warum ging der Knopf zum Arzt?|Er fühlte sich so lose.
Was ist das Lieblingsspiel der Hefe?|Hochstapeln.
Warum lügt die Matratze nie?|Weil sie dauernd liegt. Moment … doch!
Was sagt das Meer zum Strand?|Nichts. Es winkt nur.
Warum können Gurken so gut warten?|Sie sind eingelegt für die Ewigkeit.
Was macht der Mond beim Zahnarzt?|Er lässt sich eine neue Sichel setzen.
Welcher Fisch kann nähen?|Der Zwirnhering.
Warum tragen Pilze so große Hüte?|Weil sie im Wald immer im Schirmstand stehen.
Warum hat die Waage nie gute Laune?|Alle treten auf ihr herum und dann ist sie schuld.
Warum hat die Uhr keine Freunde?|Sie tickt nicht richtig.
Was bekommt man, wenn man eine Kuh auf einen Hügel stellt?|Aussichtsmilch.
Wie begrüßen sich zwei Kerzen?|Na, auch ausgegangen?
Warum springt der Frosch ins Bett?|Die Decke war aus Seerosen.
Warum darf die Sieben nicht mitspielen?|Sie ist den anderen zu eckig.
Was sagt der Teig zum Backofen?|Bei dir gehe ich jedes Mal auf.
Warum darf der Igel nicht zum Ballonfest?|Er war letztes Jahr schon da.
Warum ist der Teppich so beliebt?|Er lässt sich nie hängen. Den Job macht der Vorhang.
Was ist unsichtbar und riecht nach Möhre?|Das, was der Hase eben gesagt hat.
Warum hat das Fenster aufgehört zu reden?|Man hat es dauernd zugemacht.
Was macht ein Schrank im Wald?|Er sucht seine Verwandten.
Wie fängt man eine Brise?|Mit einem Zug.
Warum steht die Leiter nie allein?|Sie braucht jemanden zum Anlehnen.
Warum streiten sich linke und rechte Schuhe nie?|Sie gehen sich nur abwechselnd voraus.
Warum hat die Zwiebel keine Lust auf Gesellschaft?|Am Ende weinen immer alle.
Was ist ein Schaf ohne Beine?|Eine Wolke mit Bodenhaftung.
Wie heißt der schnellste Pudding der Welt?|Weg.
Warum trinkt der Briefkasten keinen Kaffee?|Er hat schon genug eingeworfen.
Was machen zwei Pantoffeln am Abend?|Sie gehen zusammen aus. Dem Fuß.
Warum wollte der Kamm nicht mehr arbeiten?|Er hatte die Sache satt bis in die Haarspitzen.
Was macht eine Tür in der Tanzstunde?|Sie übt die Angel-Drehung.
Warum kann man Seen nicht vertrauen?|Sie sind nicht ganz dicht. Sie haben ein Ufer und trotzdem laufen sie über.
Was sagt der Sturm zur Palme?|Halt deine Nüsse fest, das wird kein gewöhnlicher Föhn.
Warum erzählt die Ebbe nie zu Ende?|Sie zieht sich immer vorher zurück.
Warum fahren Ameisen nie in den Urlaub?|Sie schaffen es nicht, alle Koffer zu tragen. Die Koffer sind Krümel, aber es sind viele.
Warum will die Gabel nicht ans Meer?|Sie hat Angst vor den Löffeln der Hasen. Und niemand hat ihr gesagt, dass die am Strand gar nicht wohnen.
Warum war der Käse so gut in Mathe?|Er kannte sich mit Löchern in der Rechnung aus.
Wie nennt man einen Hut, der nicht passt?|Eine Kopfsache.
Was macht der Nebel am Wochenende?|Er verzieht sich.
Warum ist die Schublade so eingebildet?|Alle ziehen an ihr.
Was sagt ein Stein, wenn er lacht?|Das hat mich jetzt erweicht.
Warum schläft das Kissen nie?|Es hat dauernd jemanden im Kopf. Nein, umgekehrt.
Was hat vier Beine und bleibt trotzdem sitzen?|Ein Stuhl. Er ist sehr geduldig.`;
const GERUECHTE = `Man munkelt, {a} habe [ein akk+ ding] im Keller. Dabei hat {a} gar keinen Keller.
Es heißt, {a} und {b} hätten sich zugezwinkert. Es könnte auch Sand gewesen sein.
Angeblich kann {a} mit [pld tier] sprechen. Die Tiere streiten es ab.
Jemand hat {a} [ort] tanzen sehen. Ohne Musik. Mit Hingabe.
Hast du gehört? {a} soll heimlich [tun].
Unter dem Dorfplatz liegt angeblich ein zweiter Dorfplatz. Für die Maulwürfe.
Man sagt, wer [ort] dreimal hüpft, findet [ein akk ding].
{a} hat angeblich [zahl] Paar Schuhe. Und trägt immer dieselben.
Der Leuchtturm soll früher ein sehr dünnes Haus gewesen sein.
Es wird erzählt, {b} habe {a} beim Armdrücken gewinnen lassen.
{a} soll neulich [ein dat tier] ein Lied gewidmet haben. Es hat vier Strophen.
Angeblich ist {w} gar nicht von hier.
Im Brunnen wohnt ein Echo, das andere Antworten gibt.
Man flüstert, {a} schnarche im Dreivierteltakt.
Der Bäcker soll ein Brötchen haben, das er nie verkauft. Es heißt Erwin.
Jemand hat [ort] [ein akk+ ding] vergraben. Jetzt suchen alle unauffällig.
{a} plant angeblich etwas Großes. Es hat mit Schnur zu tun.
Wusstest du, dass {b} einmal eine ganze Torte allein getragen hat? Bis zum Mund.
Nachts sollen die Gartenzwerge die Plätze tauschen.
Es heißt, {a} habe noch nie geniest. Man wartet gespannt.
Die Möwen treffen sich jeden Donnerstag. Keiner weiß, was sie beschließen.
{a} hat angeblich eine Karte von einem Schatz. Leider verkehrt herum.
{b} soll {a} sehr mögen. Aber ich habe nichts gesagt. Ich sage nur, wie es ist.
Man erzählt, das Meer sei gestern kurz stehen geblieben.
Angeblich gibt es [ort] eine Tür, die man nur rückwärts findet.
{a} hat neulich mit vollem Mund ein Geheimnis verraten. Leider hat es niemand verstanden.
Jemand stellt jede Nacht [ein akk ding] vor {bs} Tür. Romantisch oder unheimlich?
Der alte Baum soll zuhören. Deshalb fluche ich dort nur leise.
Es geht das Gerücht, dass es kein Gerücht gibt. Das glaube ich nicht.
{a} und {b} sollen zusammen [tun]. Regelmäßig!`;
const NACHRICHTEN = `Große Aufregung: {a} hat zwei gleiche Socken gefunden.
Der Dorfplatz ist wieder frei. {a} hatte dort ein sehr großes Handtuch ausgebreitet.
{a} stellt einen Rekord auf: elf Minuten auf einem Bein. Das andere war müde.
Das Fundbüro meldet: ein Hut, drei Knöpfe und ein halbes Lied.
{a} hat eine neue Wolkenform entdeckt. Sie heißt vorläufig „Dieter“.
Wegen Nebels wurde heute versehentlich dreimal derselbe Baum begrüßt.
{a} eröffnet eine Beschwerdestelle für verlorene Ausreden.
Auf dem Dach von {a} brütet eine Möwe. Bitte nur flüstern.
{a} gewinnt den Preis für den leisesten Applaus.
Der Brunnen war kurz verstopft. Es war ein Wunsch, der nicht durchpasste.
{a} und {b} haben einen Verein gegründet. Wofür, wird noch abgestimmt.
Heute wurde {w} dreizehnmal erwähnt. Das ist mehr als gestern.
{a} hat aus Versehen die eigene Überraschungsfeier vorbereitet.
Verkehrsmeldung: Vor dem Markt stockt eine Entenfamilie.
{a} sucht {as} zweiten Handschuh. Er soll freundlich, aber verschlossen sein.
Unbekannte haben den Dorfplatz gefegt. Die Insel ist beunruhigt.
{a} hat den ganzen Tag rückwärts gezählt und ist jetzt bei gestern.
Kulturecke: {as} Schattentheater war ein Erfolg. Bis eine Wolke kam.
Neue Regel am Steg: Wer angelt, muss den Fischen von seinem Tag erzählen.
{a} hat eine Melone großgezogen. Beide sind stolz.
Der Wetterbericht wurde vom Winde verweht. Es bleibt spannend.
{a} verlangt schriftlich mehr Sonntage pro Woche.
{b} hat {a} zum Lachen gebracht. Die Reparatur der Fensterscheibe läuft.
Sportnachricht: Beim Wettstarren zwischen {a} und einem Kürbis steht es unentschieden.
Eine Flaschenpost ist angekommen. Darin: noch eine Flasche.
{a} hat eine Bank gestrichen und sich dann draufgesetzt. Jetzt sind beide grün.
Der älteste Keks der Insel wurde heute feierlich nicht gegessen.
{a} hat ein Loch gegraben und es {b} geschenkt.
Anzeige: Tausche Regenschirm gegen besseres Wetter.
{a} übt für den Pfannkuchenwurf. Zwei hängen noch an der Laterne.
Die Turmuhr ging heute vor. {a} war deshalb schon morgen da.
Forscher bestätigen: Auf der Insel gibt es mehr Muscheln als Gründe zum Meckern.
{a} hat allen Bäumen einen guten Morgen gewünscht. Der vierte hat genickt.
Suchmeldung: gute Laune, zuletzt gesehen bei {b}.
{a} hat ein Buch zu Ende gelesen und ist jetzt traurig, dass keiner mehr anruft.
Wegen großer Nachfrage gibt es ab sofort auch links herum gerührten Tee.
{a} bietet Kurse im Nichtstun an. Der erste fiel aus. Mit vollem Erfolg.
Ein Drachen hat sich im Leuchtturm verfangen. Er möchte bleiben.
{a} und {b} haben beim Abendbrot die Weltlage gelöst. Leider ohne Mitschrift.
Lob des Tages: {a} hat die Schubkarre zurückgebracht. Nach vier Monaten.
Die Glocke läutete heute ohne Grund. Alle waren gerührt.
{a} hat eine Pfütze adoptiert. Sie heißt Olivia und braucht viel Schatten.
Am Strand wurde ein Fußabdruck mit sechs Zehen entdeckt. {a} schweigt.
{b} hat einen Kuchen fallen lassen. Die Ameisen sprechen von einem Wunder.
Der Bürgersteig vor {as} Haus wurde zum gemütlichsten der Insel gewählt.
{a} hat heute nichts gesagt, was man später bereuen könnte. Gratulation!
Gestern Abend sangen die Grillen so schön, dass {a} mitgezirpt hat.
Der Markt meldet: Die Gurken sind heute besonders gerade. Man ist skeptisch.
{a} hat die Leiter ausgeliehen und kommt seitdem nicht mehr herunter. Es gefällt da oben.
Zum dritten Mal in Folge wurde {b} für ein Möbelstück gehalten.`;
const GRUSS = { frueh:`Guten Morgen, {b}!|Schon wach, {b}? Respekt.|Moin, {b}. Der Tag ist noch warm vom Bett.|Morgen! Hast du auch noch Kissen im Gesicht?|Guten Morgen! Ich spreche ab zehn Uhr wieder ganze Sätze.|{b}! So früh und schon so senkrecht!|Einen frischen Morgen wünsche ich.|Na, hat der Hahn dich auch erwischt?`, tag:`Hallo, {b}!|Tag, {b}! Alles im Lot?|Da ist ja {b}! Genau die richtige Person.|Hallihallo!|Na, wen haben wir denn da? {b}!|Grüß dich, {b}. Du kommst wie gerufen.|He, {b}! Schön, dass du vorbeischlenderst.|Guten Tag! Ich habe gerade an dich gedacht. Oder an Brot.|Hallo, Nachbarschaft!|{b}! Lange nicht gesehen. Seit vorhin!`, abend:`Guten Abend, {b}!|Na, {b}, auch noch unterwegs?|Schönen Abend! Der Himmel hat sich schick gemacht.|{b}! Hast du den Sonnenuntergang bestellt?|Abend, {b}. Meine Füße sind schon zu Hause.|Guten Abend! Magst du auch noch ein bisschen nichts tun?|Da kommt ja {b} aus der Dämmerung!`, nacht:`Psst! Hallo, {b}.|{b}? Bist du es oder ein sehr guter Schatten?|Kannst du auch nicht schlafen?|Gute Nacht! Also gleich. Erst mal hallo.|Huch! Ach, {b}. Ich dachte, du wärst ein Busch.|Um diese Zeit trifft man nur die Guten.` };
const TSCHUESS = `Mach es gut, {b}!|Bis bald! Oder später!|Ich muss los. Mein Tee wird sonst einsam.|Tschüss! Grüß deine Zimmerpflanze.|Wir sehen uns! Die Insel ist ja klein.|Bis dann, {b}. Pass auf die Stufe auf!|Ich gehe jetzt dramatisch ab.|Auf Wiederschauen und Weitertanzen!|Lass dich nicht wegpusten!|So, genug geredet. Meine Zunge ist müde.|Tschüssi, du Wunderding.|Man winkt sich!`;
// Umschreibungen für die Wünsche des Grundspiels
const WUNSCHTEXT = {
essen:`Mein Magen spielt Schlagzeug. Hast du etwas zu essen?|Ich könnte ein ganzes Buffet umarmen. Mit dem Mund.|Gibt es hier irgendwo etwas Leckeres? Ich frage für meinen Bauch.|Ich habe solchen Hunger, dass ich schon Suppe höre.|Bitte etwas zu essen! Es darf auch mehr sein.|Mein Teller ist leer und schaut mich vorwurfsvoll an.|Ich war tapfer und habe seit einer Stunde nichts gegessen.|Wenn jetzt jemand mit Essen käme, wäre das ein sehr guter Mensch.|Ein Happen? Ein Häppchen? Ein Happenberg?`,
kleid:`Ich trage das schon so lange, dass es mich duzt. Hast du etwas Neues?|Mein Schrank gähnt. Bringst du ihm etwas mit?|Ich möchte mal wieder aussehen wie eine Überraschung.|An mir ist noch Platz für etwas Schönes.|Meine Sachen und ich brauchen eine Pause voneinander.|Etwas Neues zum Anziehen wäre fein. Es darf auch rascheln.|Der Spiegel hat heute geseufzt. Hilf mir!`,
deko:`Meine Wohnung hallt. Da muss etwas rein.|In der Ecke da fehlt etwas. Ich habe schon eine Topfpflanze gespielt.|Hier könnte es gemütlicher sein. Hast du eine Idee?|Mein Zimmer hat noch keine Meinung. Bringst du ihm eine mit?|Ich hätte gern etwas, das ich Besuch zeigen kann.|Die Wand guckt mich so leer an.`,
spiel:`Spiel mit mir! Ich verliere auch absichtlich. Vielleicht.|Mir ist so langweilig, dass ich schon die Dielen kenne.|Wie wäre es mit einem Spiel? Ich habe die Finger schon gewärmt.|Ich fordere dich heraus! Zu irgendwas!|Kurz mal spielen? Kurz ist bei mir dehnbar.|Ich brauche dringend Spaß. Ärztlich nicht bestätigt.`,
treffen:`Ich möchte etwas mit {b} unternehmen. Fragst du mal für mich?|{b} und ich, wir könnten doch mal … also zusammen … irgendwas!|Ob {b} heute Zeit hat? Ich traue mich nicht zu fragen.|Kannst du dafür sorgen, dass {b} zufällig vorbeikommt?|Allein macht es nur halb so viel Spaß. Holst du {b}?|Ich hätte gern Gesellschaft. Am liebsten von {b}.`,
frieden:`{b} und ich haben uns verkracht. Es fühlt sich an wie nasse Socken.|Ich will mich mit {b} vertragen, aber mein Stolz sitzt auf der Tür.|Kannst du zwischen mir und {b} vermitteln? Ich gucke solange weg.|Seit dem Streit mit {b} schmeckt alles nach Pappe.|{b} fehlt mir. Aber sag das nicht {b}. Doch, sag es.`,
herz:`Wenn {b} vorbeigeht, vergesse ich, wie Beine funktionieren. Was soll ich tun?|Ich muss {b} etwas Wichtiges sagen. Mein Herz drängelt schon.|{b} … ach, {b}. Soll ich es wagen?|Ich habe {b} so gern, dass es bis in die Ohren kribbelt.|Mein Bauch ist voller Schmetterlinge und alle heißen {b}.`,
};
// Zweiter Schwung: Persönlichkeitstypen, mehr Allgemeines, mehr Gespräche
const TYPENREDE = {
'Stille Seele':`Ich habe heute einer Kerze beim Brennen zugehört.
Wenn es ganz still ist, höre ich die Tapete.
Ein Blick aus dem Fenster ersetzt mir drei Gespräche.
Ich schreibe manchmal Briefe und schicke sie nicht ab. Sie wissen trotzdem Bescheid.
Mein liebster Platz ist der zwischen zwei Gedanken.
Ich sage wenig. Aber ich meine es lange.
Die leisen Tage sind mir die liebsten. Sie treten nicht so auf.
Ich habe eine Feder gefunden und ihr den Vortritt gelassen.`,
'Kichererbse':`Hihi. Entschuldige. Es ist nur … dein Knie sieht aus wie ein Gesicht. Hihihi!
Ich habe beim Zähneputzen gelacht. Jetzt hat der Spiegel Sommersprossen.
Kennst du das Wort „Gurkenhobel“? Ich bekomme mich nicht mehr ein!
Ich darf heute nichts Lustiges denken. Zu spät!
Leise kichern ist wie Brause im Bauch.
Jemand hat „Pups“ gesagt. Das war ich. Hihi.
Ich habe mich hinter einem Baum versteckt und mich durch Lachen verraten.
Wenn ich ernst gucken soll, denke ich an nasse Socken. Und dann lache ich.`,
'Feiner Denker':`Ich frage mich, ob der Schatten weiß, dass er immer Zweiter ist.
Jede Frage ist eine Tür. Manche klemmen.
Ich habe heute eine Meinung geändert. Sie sitzt jetzt viel besser.
Ist ein Loch eigentlich leer oder voll mit Nichts?
Man versteht die Dinge am besten, wenn man sie kurz in Ruhe lässt.
Ich ordne meine Gedanken nach Gewicht. Die schweren liegen unten.
Zwischen „bald“ und „gleich“ liegt eine ganze Welt.
Ich habe ein Buch über Geduld bestellt. Es dauert noch.`,
'Schelm mit Plan':`Schritt eins läuft bereits. Mehr darf ich nicht sagen.
Ich habe drei Pläne und eine sehr unschuldige Miene.
Falls morgen alle Türen quietschen: Das war lange vorbereitet.
Ich führe Buch über meine Streiche. Mit Register.
Der beste Witz ist der, der erst am Dienstag zündet.
Bitte setz dich nicht auf den linken Stuhl. Nur so ein Gefühl.
Unordnung muss man ordentlich vorbereiten.
Hast du auch das Gefühl, dass heute noch etwas Lustiges passiert? Ich schon. Um vier.`,
'Freigeist':`Ich gehe heute dahin, wo meine Schuhe hinzeigen.
Pläne sind wie Zäune. Von oben sehen sie hübsch aus.
Ich habe meine Uhr verschenkt. Jetzt ist immer die richtige Zeit.
Vielleicht wohne ich ab morgen in der Hängematte.
Regeln finde ich gut. Man kann so schön um sie herumtanzen.
Heute bin ich sechsmal abgebogen und nie falsch.
Ich male mir den Tag, wie er mir passt. Heute mit viel Gelb.
Wer weiß schon, was in einer Stunde ist? Ich lasse mich einladen.`,
'Wirbelwind':`Platz da, ich komme von allen Seiten!
Ich habe heute vier Sachen angefangen und fünf beendet!
Wo ich war, wackelt noch der Vorhang.
Mein Frühstück hat mich erst beim dritten Vorbeirennen erwischt.
Still? Ich? Das müssen wir noch mal üben. SCHNELL!
Ich habe aus Versehen das Sofa umgetanzt.
Heute ist so ein Tag zum Türenaufreißen und Hallo-Rufen!
Ich bin nicht chaotisch, ich bin überall gleichzeitig.`,
'Macher':`Gibt es etwas zu tun? Dann ist es jetzt erledigt.
Ich habe eine Liste. Sie hat Angst vor mir.
Reden ist gut, Hammer ist besser.
Bis zum Mittag habe ich zwei Regale gebaut. Für die Regale.
Wer etwas anfangen will, soll nicht so lange die Schuhe suchen.
Ein Problem? Zeig her. Aha. So. Fertig.
Ich gehe morgens mit dem Kopf voran in den Tag.
Man muss den Stier bei den Hörnern packen. Oder die Suppe beim Löffel.`,
'Showtalent':`Applaus bitte! Ich bin gerade aufgestanden!
Wenn ich eine Treppe hinuntergehe, ist das ein Auftritt.
Ich brauche kein Publikum. Aber schön, dass du da bist. Bleib!
Jeder Löffel ist ein Mikrofon, wenn man es ernst meint.
Ich habe drei Zugaben vorbereitet. Für das Frühstück.
Mein Schatten verlangt inzwischen eine eigene Garderobe.
Bitte keine Fotos! … Na gut. Von links.
Ich verbeuge mich vorsichtshalber schon mal.`,
};
PLAUDER.alle += `
Ich habe [ein dat+ tier] den Weg gezeigt. Es war der falsche, aber wir hatten Spaß.
Heute lerne ich ein neues Wort. Vorschläge bitte in den Briefkasten.
Meine Hände wollten gerade [tun], aber der Rest war dagegen.
Manchmal klopfe ich an meine eigene Tür, nur um hereingebeten zu werden.
Auf dem Dachboden steht [ein nom+ ding]. Wir reden nicht darüber.
Wenn man die Augen zumacht, klingt die Insel doppelt so groß.
Ich habe [zahl] Sommersprossen. Eine davon ist Marmelade.
Falls ich berühmt werde, bleibe ich trotzdem [ort] erreichbar.
Jemand müsste mal die Sterne abstauben.
Ich habe versucht, mir selbst eine Falle zu stellen. Ich habe es kommen sehen.
Der Weg [hin] ist heute länger als sonst. Oder ich bin kürzer.
Mein Tee ist kalt geworden, während ich über heißen Tee nachgedacht habe.
Hättest du kurz Zeit? Ich habe gerade zu viel davon.
Heute schmeckt die Luft nach [pld ding]. Nur ganz leicht.
Ich habe [ein akk ding] gegen [ein akk ding] getauscht. Beide Seiten sind verwirrt.
Meine Socken haben sich wieder vertragen. Es war ein langer Waschgang.
Es gibt Leute, die nie [tun]. Was machen die den ganzen Tag?
Wenn man einen Knoten lange genug ansieht, löst man sich selbst.
Ich habe eine Verabredung mit [ein dat ding]. Bitte nicht stören.
Ganz ehrlich: Ich bin nur wegen der Aussicht hier. Und wegen der Kekse.
Neulich war ich so leise, dass ich mich selbst überrascht habe.
Ich trainiere für den Winterschlaf. Man muss früh anfangen.
Man kann alles essen, wenn man es vorher Kuchen nennt.
Ich habe das Echo gefragt, wie es heißt. Es wollte wissen, wie es heißt.
Eines Tages baue ich [ein akk+ ding] aus Muscheln. Heute ist aber noch nicht eines Tages.
Meine Lieblingsstufe ist die dritte von unten. Sie knarrt am höflichsten.
Ich gehe nie ohne [ein akk ding] aus dem Haus. Man blamiert sich sonst.
Ich habe geübt, überrascht auszusehen. Pass auf: Oh!
Die Kekse waren schon so, als ich sie gegessen habe.
Hast du auch manchmal Heimweh nach gestern?
Die Insel hat Schluckauf. Oder ich gehe komisch.
Ich hatte eine Frage, aber die Antwort war schneller.
Wer hat an der Uhr gedreht? Ich, aber nur ein kleines Stück.
Ich freue mich schon auf etwas, das ich noch nicht kenne.
[ein nom+ tier] hat mir heute die Show gestohlen. Ich hatte gar keine.`;
PLAUDER.paar += `
{b} und ich zählen abends die Lichter auf dem Wasser. Wir kommen nie auf dieselbe Zahl.
Ich habe {b} gefragt, ob wir für immer [tun] wollen. Die Antwort war ein Kuss auf die Nase.
Wenn {b} kalte Füße hat, haben wir beide kalte Füße.
{b} hebt mir immer die knusprige Ecke auf.`;
PLAUDER.freund += `
{b} hat mir [ein akk+ ding] geschenkt. Ich verstehe es nicht, aber ich liebe es.
Wenn {b} erzählt, wird aus einem Einkauf ein Abenteuer.
{b} hat gestern bei mir übernachtet. Wir haben bis Mitternacht über {w} geredet.
Mit {b} kann ich schweigen, ohne dass es ruhig wird.`;
GESPRAECHE.alle += `
Darf ich dich etwas Persönliches fragen?/Nur zu./Wie viele Kissen hast du?/Das geht jetzt aber weit.
Ich habe den ganzen Morgen geübt, geheimnisvoll zu gucken./Und?/So./Hast du Bauchweh?
Weißt du, was ich nie verstehen werde?/[pl ding]?/Genau! Woher weißt du das?/Du redest im Schlaf. Am Tag.
Kommst du mit [hin]?/Was ist denn dort?/Bis jetzt noch niemand von uns./Überzeugt.
Ich glaube, ich habe mein Gedächtnis verlegt./Wo hattest du es zuletzt?/Wenn ich das wüsste!
Hier zieht es./Das ist der Wind./Sag ihm, er soll anklopfen.
Was ist dein größtes Talent?/Ich kann [tun], ohne hinzusehen./Zeig!/Jetzt nicht. Du guckst ja hin.
Es riecht nach Abenteuer./Das ist meine Suppe./Dann riecht deine Suppe nach Abenteuer. Darf ich mitkommen?
Kannst du mich mal kneifen?/Warum?/Ich will wissen, ob ich wach bin./Aua! Du solltest MICH kneifen lassen!/Hat aber funktioniert.
Du bist heute so leise./Ich spare./Worauf?/Auf ein großes HALLO./Huch!
Wie viele Finger halte ich hoch?/Drei./Falsch, das ist eine Gabel.
Ich habe ein Gedicht geschrieben./Lies vor!/„Ode an [ein akk ding].“ Ende./Kurz, aber es trifft.
Wo warst du gestern?/Hinter dem Haus./Den ganzen Tag?/Es ist ein sehr gutes Haus. Auch hinten.
Ich mache jetzt Sport./Wirklich?/Nein, aber sag es weiter.
Hast du Angst im Dunkeln?/Nein, nur vor Dingen, die auch Angst im Dunkeln haben./Warum?/Sie rennen dann in mich hinein.
Was ist da drin?/In der Kiste? Eine kleinere Kiste./Und in der?/Hoffnung. Und ein Knopf.
Darf ich vorstellen, das ist [mein nom ding]./Angenehm./Er freut sich. Innerlich.
Bei mir tropft der Wasserhahn./Schlimm?/Nein. Wir singen zusammen.
Wenn du eine Farbe wärst, welche?/Die von Butterbrot./Schöne warme Farbe./Und du?/Geringelt.
Ich zähle bis drei, dann sagen wir beide die Wahrheit. Eins, zwei …/Ich habe deinen Keks gegessen!/… drei. Ich deinen auch.
Ich kann [ein akk tier] nachmachen!/Zeig!/…/Das war sehr leise./Ja. Es schläft gerade.
Was hältst du von [pld ding]?/Abstand./Weise./Schmerzhaft gelernt.
Mein Horoskop sagt, ich treffe heute jemanden Wichtigen./Und? Schon getroffen?/Ich bin mir nicht sicher. Bist du wichtig?/Nur dienstags.
Du hast ja einen Handschuh an!/Der andere hat frei./Fairer Chef.
Riechst du an der Blume?/Nein, ich flüstere ihr etwas zu./Was denn?/Dass sie nicht so angeben soll.
Haben Steine Geburtstag?/Bestimmt. Aber sie sind sehr bescheiden./Dann singen wir heute für alle!
Kennst du ein Mittel gegen Schluckauf?/BUH!/Danke. Jetzt habe ich Herzklopfen./Mit Schluckauf?/Im Takt!
Warum stehst du auf der Bank?/Ich wollte mal größer denken./Und was siehst du?/Deinen Scheitel. Sehr ordentlich.
Ich habe ein schlechtes Gewissen./Gib es mir, ich habe noch Platz./Das würdest du tun?/Für dich ja. Aber es muss stubenrein sein.
Gehst du heute Abend zum Steg?/Vielleicht. Und du?/Vielleicht auch./Dann sehen wir uns vielleicht. Um sieben?/Um sieben.
Wie wird man eigentlich klug?/Man fragt viel./Und dann?/Dann vergisst man das meiste und tut so, als wäre es Absicht.
Ich habe Musik im Ohr./Welche?/So eine mit Trommeln./Das bin ich. Ich klopfe seit einer Minute an.`;
GESPRAECHE.freund += `
Ich habe dir einen Platz freigehalten./Auf einer leeren Wiese?/Man weiß ja nie, wer noch kommt.
Sag mir die Wahrheit: Steht mir das?/Es steht jedenfalls./Neben mir?/Mutig neben dir. Du siehst toll aus.
Was machen wir, wenn wir alt sind?/Dasselbe wie jetzt./Nur langsamer?/Noch langsamer? Dann rückwärts.
Ich habe deinen Geburtstag nicht vergessen!/Der ist erst in Monaten./Deshalb sage ich es ja jetzt. Falls ich ihn noch vergesse.
Wenn wir ein Boot hätten …/… würden wir es {w} nennen!/Zwei Köpfe, ein Unsinn.
Du hast mir gefehlt./Seit wann?/Seit du vorhin um die Ecke gegangen bist.`;
GESPRAECHE.paar += `
Kannst du mal gucken, ob ich da was im Auge habe?/Ja. Ein Funkeln./Das ist nur, weil du davor stehst.
Wir sind schon ein komisches Paar./Wieso?/Du isst den Rand und ich die Mitte./Eben. Passt genau.
Ich habe uns eine Hängematte aufgehängt./Hält sie zwei?/Wir werden es sanft herausfinden.`;
GESPRAECHE.kind += `
Ich bin heute ein Drache!/Spuckst du Feuer?/Nur Krümel./Dann bin ich in Sicherheit.
Warum ist das Meer salzig?/Weil die Fische so gern kochen./Aha. Das sage ich weiter.
Ich habe dir ein Bild gemalt./Wunderschön! Ist das ein Pferd?/Das bist du./… Sehr gut getroffen.
Ich verstecke mich und du suchst!/Gut. Eins, zwei …/Ich bin hinter dem Baum! Aber nicht gucken!`;
const Texte = window.Texte = (() => {
  const z = t => t.split('\n').map(x => x.trim()).filter(Boolean), W = {}, R = Object.fromEntries(Object.entries(WORTREIHE).map(([k, t]) => [k, t.split(k === 'tun' ? ';' : '|')]));
  for (const k of ['ding','tier','essen']) W[k] = WORTSCHATZ[k].split(',').map(e => { const t = e.trim().split(' '), i = t.length - 2; return { w:t.slice(0, i).join(' '), g:t[i], p:t[i + 1] }; }); const ADJ = WORTSCHATZ.adj.split(',').map(a => a.trim());
  /* ---------- Grammatik ---------- */
  const EIN = { m:{ nom:'', akk:'en', dat:'em' }, f:{ nom:'e', akk:'e', dat:'er' }, n:{ nom:'', akk:'', dat:'em' } }, DER = { m:{ nom:'der', akk:'den', dat:'dem' }, f:{ nom:'die', akk:'die', dat:'der' }, n:{ nom:'das', akk:'das', dat:'dem' } }, ER = { m:{ nom:'er', akk:'ihn', dat:'ihm' }, f:{ nom:'sie', akk:'sie', dat:'ihr' }, n:{ nom:'es', akk:'es', dat:'ihm' } };
  const ADJ_EIN = { m:{ nom:'er', akk:'en', dat:'en' }, f:{ nom:'e', akk:'e', dat:'en' }, n:{ nom:'es', akk:'es', dat:'en' } }, ADJ_DER = { m:{ nom:'e', akk:'en', dat:'en' }, f:{ nom:'e', akk:'e', dat:'en' }, n:{ nom:'e', akk:'e', dat:'en' } };
  const eigen = a => a.replace(/e$/, ''), wort = (art, fall, n, adj) => { const f = fall.slice(0, 3), best = art === 'der' || art === 'dies', a = art === 'der' ? DER[n.g][f] : art === 'dies' ? { m:{ nom:'dieser', akk:'diesen', dat:'diesem' }, f:{ nom:'diese', akk:'diese', dat:'dieser' }, n:{ nom:'dieses', akk:'dieses', dat:'diesem' } }[n.g][f] : art + EIN[n.g][f]; return a + ' ' + (adj ? eigen(adj) + (best ? ADJ_DER : ADJ_EIN)[n.g][f] + ' ' : '') + n.w; };
  const zu = t => { const [o, v] = t.split('|'); return o + ' ' + (v.includes('·') ? v.replace('·', 'zu') : v.includes(' ') ? v.replace(/ (\S+)$/, ' zu $1') : 'zu ' + v); }, tun = t => t.replace('|', ' ').replace('·', ''), genitiv = n => /[sßxz]$/i.test(n) ? n + '’' : n + 's', gross = t => t.replace(/(^|[.!?] |[.!?] „|\/|\|)([a-zäöü])/g, (_, a, b) => a + b.toUpperCase());
  function fuell(t, a, b, w) { // alle Platzhalter ersetzen
    const merke = {}; t = t.replace(/\[([^\]]+)\]/g, (_, s) => { let [i, nr] = s.split('#'); i = i.trim(); const p = i.split(' '); if (nr && !W[p[2]] && !p[2]) { const n = merke[nr]; return !n ? '' : p[0] === 'er' ? ER[n.g][p[1]] : wort(p[0], p[1], n); } if (p[0] === 'pl') return waehle(W[p[1]]).p; if (p[0] === 'pld') { const q = waehle(W[p[1]]).p; return /[ns]$/.test(q) ? q : q + 'n'; } if (R[i]) return i === 'tun' ? tun(waehle(R.tun)) : waehle(R[i]); if (i === 'tun:zu' || i === 'zu') return zu(waehle(R.tun)); const n = waehle(W[p[2]] || W.ding); if (nr) merke[nr] = n; return wort(p[0], p[1], n, p[1].endsWith('+') ? waehle(ADJ) : ''); });
    const an = a?.name || 'jemand', bn = b?.name || 'jemand'; return gross(t.replaceAll('{as}', genitiv(an)).replaceAll('{bs}', genitiv(bn)).replaceAll('{a}', an).replaceAll('{b}', bn).replaceAll('{n}', an).replaceAll('{w}', () => '„' + (w || waehle(S?.worte?.length ? S.worte : ['Käsefüße'])) + '“'));
  }
  /* ---------- Gedächtnis: die letzten Texte je Person kommen nicht wieder ---------- */
  const MERK = 40, zuletzt = []; Modul.neu('texte', () => ({ je:{} }), d => d.je && typeof d.je === 'object' && !Array.isArray(d.je) && Object.entries(d.je).every(([i, j]) => /^(k\d+|insel)$/.test(i) && Array.isArray(j.l) && j.l.length <= MERK && j.l.every(Number.isInteger)));
  function neu(liste, k) { if (!liste?.length) return null; const m = Modul.von('texte', k?.id || 'insel', () => ({ l:[] })), h = t => streu(t) % 1e6; let t; for (let i = 0; i < 16; i++) { t = waehle(liste); if (!m.l.includes(h(t)) && (i > 9 || !zuletzt.includes(h(t)))) break; } zuletzt.unshift(h(t)); zuletzt.length = Math.min(60, zuletzt.length); m.l.unshift(h(t)); m.l.length = Math.min(m.l.length, MERK, Math.max(1, m.l.length)); return t; }
  /* ---------- Listen aufbereiten ---------- */
  const P = Object.fromEntries(Object.entries(PLAUDER).map(([k, t]) => [k, z(t)])), B = Object.entries(BERUFTEXT).map(([k, t]) => [k ? new RegExp(k, 'i') : null, z(t)]), G = Object.fromEntries(Object.entries(GESPRAECHE).map(([k, t]) => [k, z(t)])), TY = Object.fromEntries(Object.entries(TYPENREDE).map(([k, t]) => [k, z(t)])), STR = z(STREITEREI).map(t => t.split('|')), VER = z(VERSOEHNT), FL = z(FLIRT), KO = z(KOMPLIMENTE), WI = z(WITZE), GE = z(GERUECHTE), NA = z(NACHRICHTEN), GR = Object.fromEntries(Object.entries(GRUSS).map(([k, t]) => [k, t.split('|')])), TS = TSCHUESS.split('|'), WU = Object.fromEntries(Object.entries(WUNSCHTEXT).map(([k, t]) => [k, t.split('|')]));
  const zeit = () => { const h = Zeit.jetzt().getHours(); return h >= 5 && h < 10 ? 'frueh' : h < 17 && h >= 10 ? 'tag' : h < 22 && h >= 17 ? 'abend' : 'nacht'; }, jahr = () => window.Klima?.jahreszeit?.() || ['winter','winter','fruehling','fruehling','fruehling','sommer','sommer','sommer','herbst','herbst','herbst','winter'][Zeit.jetzt().getMonth()];
  const beruf = k => { try { const b = window.Laufbahn?.beruf?.(k) ?? k.beruf; return typeof b === 'string' ? b : b?.name || b?.id || ''; } catch { return ''; } };
  function rede(k, art) { // ein Satz, der zur Lage passt
    const ich = S.leute.find(o => o.ich && o !== k), andere = S.leute.filter(o => o !== k), b = o => S.bez[paarId(k, o)], von = f => { const l = andere.filter(o => b(o) && f(b(o))); return l.length ? waehle(l) : null; }, los = [], dazu = (g, l, o) => { if (l?.length && g > 0) los.push([g, l, o]); }, q = k.wesen, pa = partner(k), fr = von(x => x.w >= 40 && !x.streit), st = von(x => x.streit), ve = !k.kind && k.romantik && !pa ? von(x => x.v > 40) : null, w = window.Klima?.wetter?.();
    if (art && P[art]) return fuell(neu(P[art], k), k, pa || fr || waehle(andere.length ? andere : [k]));
    dazu(24, P.alle); dazu(7, P.wort); dazu(9, TY[typVon(k)]); if (k.hunger > 75) dazu(60, P.hunger); if (k.freude < 25) dazu(60, P.traurig); if (k.freude > 80) dazu(14, P.froh); for (const e of ['mut','tempo','ordnung','quatsch']) if (q[e] !== 2) dazu(Math.abs(q[e] - 2) * 5, P[e + (q[e] > 2 ? '+' : '-')]);
    dazu(8, P[zeit()]); if (w) dazu(10, P[w === 'wolkig' || w === 'heiter' ? 'sonnig' : w === 'wind' ? 'sturm' : w]); dazu(4, P[{ fruehling:'fruehling', frühling:'fruehling' }[jahr()] || jahr()]); if (pa) dazu(12, P.paar, pa); if (fr) dazu(12, P.freund, fr); if (st) dazu(14, P.streit, st); if (ve) dazu(12, P.verliebt, ve); if (andere.length && !von(x => x.w >= 12)) dazu(12, P.allein); if (k.kind) dazu(32, P.kind); if (window.Tiere?.von?.(k)?.length) dazu(6, P.haustier); if (k.hut) dazu(4, P.hut); if (k.stufe === 1 && k.xp < 50) dazu(8, P.neu); if (k.stufe > 5) dazu(5, P.stolz);
    const be = beruf(k); if (be) dazu(14, (B.find(([r]) => r?.test(be)) || B.at(-1))[1]); if (ich) dazu(7, P.ich, 'ich'); if (andere.length > 1) dazu(6, GE, 'zwei'); dazu(3 + q.quatsch * 1.5, WI, 'witz'); if (typeof Essen !== 'undefined') dazu(4, Essen.hinweis(k));
    let g = Math.random() * los.reduce((s, x) => s + x[0], 0), x = los[0]; for (x of los) if ((g -= x[0]) <= 0) break; const t = neu(x[1], k); if (x[2] === 'witz') return t.replace('|', ' … '); if (x[2] === 'ich') return fuell(t, ich); if (x[2] === 'zwei') { const [a, c] = mischen(andere); return fuell(t, a, c); } return fuell(t, k, x[2] || null);
  }
  /* ---------- Gespräche zu zweit, Zeile für Zeile ---------- */
  function gespraech(a, b, was = 'plausch') {
    const zb = bez(a, b), kind = a.kind || b.kind; let t, fremd = false; if (was === 'streit') t = neu(STR, a)[1]; else if (was === 'versoehnt') t = neu(VER, a); else if (zb.paar && !kind) t = neu(G.paar, a); else if (!kind && zb.v > 45 && darfLieben(a, b) && Math.random() < .5) t = neu(FL, a); else { const l = kind && Math.random() < .5 ? G.kind : zb.w >= 40 && Math.random() < .5 ? G.freund : zb.w < 12 && Math.random() < .6 ? G.fremd : G.alle, x = Math.random(); if (l === G.alle && x < .16) { const [f, p] = neu(WI, a).split('|'); t = f + '/Keine Ahnung!/' + p + '/' + waehle(['Haha! Der war gut!','Ich brauche kurz einen Moment.','…','Hihihi!','Den erzähle ich weiter!']); } else if (l === G.alle && x < .3) { const o = mischen(S.leute.filter(o => o !== a && o !== b)); t = o.length > 1 ? fuell(neu(GE, a), o[0], o[1]) + '/' + waehle(['Nein!','Wirklich?','Das glaube ich erst, wenn ich es sehe.','Ich habe es ja geahnt.','Erzähl weiter!']) : neu(l, a); } else if (l === G.alle && x < .42 && !kind) t = neu(KO, a) + '/' + waehle(['Ach, hör auf. Nein, mach weiter!','Oh! Jetzt fehlen mir die Worte.','Das kommt in mein Tagebuch.','Du aber auch!','Danke. Ich lächle jetzt bis Donnerstag.']); else { t = neu(l, a); fremd = l === G.fremd; } }
    if (was === 'plausch' && !fremd && Math.random() < .3) t = neu(GR[zeit()], a) + '/' + t; return fuell(t, a, b).split('/').slice(0, 7);
  }
  const laufend = new Set(); function sprichVor(a, b, zeilen, erst = 900) {
    const X = Insel.x, g = i => X.gaeste[(i % 2 ? b : a).id], T0 = 2300, ende = erst + zeilen.length * T0; if (laufend.has(a.id) || laufend.has(b.id) || !g(0) || !g(1)) return; laufend.add(a.id); laufend.add(b.id);
    zeilen.forEach((t, i) => setTimeout(() => { const q = g(i); if (!q?.P || person((i % 2 ? b : a).id) === undefined || document.querySelector('#blatt:not([hidden])')) return; X.blase(q, t); if (Leben.modus() === 'ich') { const m = X.gaeste[Leben.ich()?.id]; if (m && Math.hypot(m.x - q.x, m.z - q.z) < 16) Ton.sprich(i % 2 ? b : a, t); } }, erst + i * T0));
    for (const zp of [4600, 7200, 10000, 13000]) if (zp < ende) setTimeout(() => { for (const i of [0, 1]) { const q = g(i), p = g(i + 1); if (q && p && !q.spieler && !q.zieh && !q.mit && !q.weg?.length && Math.hypot(q.x - p.x, q.z - p.z) < 6) { q.frei = Math.max(q.frei || 0, Date.now() + Math.min(3200, ende - zp)); q.blick = p; } } }, zp); setTimeout(() => { laufend.delete(a.id); laufend.delete(b.id); for (const i of [0, 1]) { const q = g(i); if (q && !q.mit) q.blick = null; } }, ende + 400);
  }
  Haken.auf('begegnung', (a, b, was) => { if (!was || !S.leute.includes(a) || !S.leute.includes(b)) return; const X = Insel.x; if (X.gaeste?.[a.id]?.spieler || X.gaeste?.[b.id]?.spieler) return; if (was !== 'streit' && Math.random() > .8) return; sprichVor(a, b, gespraech(a, b, was)); });
  Haken.auf('start', () => Haken.auf('plaudern', k => { if (!k.wesen || Math.random() < .07) return; if (Leben.modus?.() === 'ich' && Math.random() < .16) return fuell(neu(GR[zeit()], k), k, Leben.ich()); return rede(k); })); // ganz hinten in der Reihe, damit alle anderen zuerst dran sind
  /* ---------- Wünsche, Nachrichten und Fragen des Grundspiels bereichern ---------- */
  for (const t in WU) if (WUNSCH[t]) { const alt = WUNSCH[t].t; WUNSCH[t].t = k => { const l = WU[t], i = streu(k.id + t + Zeit.tag() + (k.stufe || 0) + Math.floor(k.xp || 0)) % (l.length + 1), o = k.wunsch?.wer && person(k.wunsch.wer); return i < l.length ? fuell(l[i], k, o) : alt(k); }; }
  const schlicht = t => !/\[|\{[ab]s\}/.test(t); MELDUNGEN.push(...NA.filter(schlicht)); STREIT.push(...STR.map(s => s[0]).filter(schlicht)); GESPRAECH.push('{a} und {b} einigen sich darauf, dass {w} wichtig ist.','{b} macht {a} eine Möwe nach. Sehr überzeugend.','{a} und {b} vergleichen ihre Schuhgrößen.','{a} erzählt {b} einen Traum. Er dauert länger als die Nacht.','{a} und {b} gucken in dieselbe Richtung und nicken.','{b} lacht über einen Witz, den {a} noch gar nicht erzählt hat.','{a} erklärt {b} die Wolken. {b} erklärt {a} den Boden.','{a} und {b} planen ein Fest für {w}.','{a} leiht {b} ein gutes Wort.','{b} und {a} üben, gleichzeitig „Ach so“ zu sagen.'); REDEN.schlaf.push('Pssst … ich zähle gerade Schafe … eins davon heißt Dieter … zzz','Nein … nicht die Leiter … die Suppe ist oben … chrrr','Hmmm … noch fünf Minuten … oder Jahre …','Zzz … ich habe das Meer eingepackt … wo ist der Deckel …','Pfffüüü … ja, Herr Leuchtturm … sofort …'); WORTFRAGEN.push('Was liegt ganz unten in deiner Schublade?','Wie würdest du eine neue Farbe nennen?','Was sollte es öfter regnen?','Welches Wort klingt lustiger, als es ist?','Was macht einen Montag schöner?','Wie heißt das Tier, das niemand kennt?','Was würdest du auf eine Fahne malen?','Was flüstert der Wind wohl den ganzen Tag?','Wovon bekommt man gute Laune?','Was gehört in eine perfekte Suppe?','Wie soll unser Inseltanz heißen?','Was findet man nur, wenn man nicht sucht?','Womit könnte man einen Riesen erschrecken?','Was sollte man nie bügeln?','Worauf freust du dich heimlich?','Wie nennt man das Geräusch, wenn Schnee fällt?','Was würdest du gern einmal umarmen?','Was ist besser als Pudding?');
  let mz = 0; Haken.auf('takt', () => { if (++mz % 50 !== 0 || S.leute.length < 2) return; const [a, b] = mischen(S.leute); melde(fuell(neu(NA, null), a, b), '📰'); });
  Haken.auf('versoehnt', (a, b) => setTimeout(() => sprichVor(a, b, gespraech(a, b, 'versoehnt')), 1500));
  const anzahl = () => { const n = o => Array.isArray(o) ? o.length : Object.values(o).reduce((s, x) => s + n(x), 0), reden = l => l.reduce((s, t) => s + (Array.isArray(t) ? t.join('/') : t).split(/[/|]/).length, 0); return { plaudern:n(P) + n(TY), berufe:B.reduce((s, b) => s + b[1].length, 0), gespraechszeilen:reden(Object.values(G).flat()) + reden(STR) + reden(VER) + reden(FL), witze:reden(WI), komplimente:KO.length, geruechte:GE.length, nachrichten:NA.length, gruesse:n(GR) + TS.length, wuensche:n(WU), wortschatz:n(W) + n(R) + ADJ.length, essen:ESSEN.filter(e => e.info).length + n(Essen.rede) }; };
  return { fuell, wort, rede, gespraech, sprichVor, neu, zeit, gruss:(a, b) => fuell(neu(GR[zeit()], a), a, b), tschuess:(a, b) => fuell(neu(TS, a), a, b), kompliment:(a, b) => fuell(neu(KO, a), a, b), witz:k => neu(WI, k).split('|'), geruecht:(a, b) => fuell(neu(GE, null), a, b), nachricht:(a, b) => fuell(neu(NA, null), a, b), genitiv, anzahl, listen:P };
})();

/* ==================== BEGEGNUNGEN ====================
   44 Zufallsbegegnungen für Leben.ART: Mitmachszenen der Bewohner, Fundstücke mit Auswahl, Fremde mit Anliegen. Begebenheiten.akt({...}) für eigene Szenen. */
const Begebenheiten = window.Begebenheiten = (() => {
  const { T, V, TAU, misch, klemm, stufe, rausch, matt, saft, holz, klar, krume, kugel, walze, kiste, kegel, reif, rohr, form, viele, an, gruppe, netz } = Inhalte, PI = Math.PI, X = Insel.x, ST = f => M3.stoff(Inhalte.hex(f)), gast = k => k && X.gaeste[k.id];
  const ROLLGARTEN = 25, sicher = (x, z, rand = 1.2) => { // begehbar, trocken, mit Luft ringsum, nicht im Rollgarten
    const q = X.PLATZ?.skatepark; if (q && Math.hypot(x - q[0], z - q[1]) < ROLLGARTEN) return false; if (Insel.sperren?.(x, z)) return false; if (!X.begehbar) return true; if (!X.begehbar(x, z, rand)) return false; for (let i = 0; i < 8; i++) if (!X.begehbar(x + Math.cos(i * .785) * rand, z + Math.sin(i * .785) * rand, .3)) return false; const y = X.boden ? X.boden(x, z, 99) : 0; return !X.boden || Math.abs(X.boden(x + rand, z, 99) - X.boden(x - rand, z, 99)) + Math.abs(X.boden(x, z + rand, 99) - X.boden(x, z - rand, 99)) < rand * 1.3; };
  const platz = (n, r = .5, rand = 1.4) => { const p = X.PLATZ?.[n] || [0, 6, 0, 10]; for (let i = 0; i < 90; i++) { const a = Math.random() * TAU, d = Math.sqrt(Math.random()) * p[3] * (i < 40 ? r : r + (i - 40) * .03), x = p[0] + Math.cos(a) * d, z = p[1] + Math.sin(a) * d; if (sicher(x, z, rand)) return [x, z]; } return n === 'dorfplatz' ? [p[0], p[1]] : platz('dorfplatz', .6, Math.min(rand, 2)); }, hoehe = (x, z) => X.boden ? X.boden(x, z, 99) : X.hoehe(x, z), weg = (g, x, z) => X.route ? X.route([g.x, g.z], [x, z]) : X.strecke(g, x, 1);
  const frei = () => S.leute.filter(k => { const g = gast(k); return g && g.P?.visible && !g.spieler && !g.mit && !g.zieh && !(window.Laufbahn?.imDienst?.(k)); });
  /* ---------- Szenen: Leute laufen zusammen und tun etwas ---------- */
  const pose = new Map(), szenen = new Set(); Haken.auf('bewege', (P, z) => { const p = pose.get(P.wer); if (p && gast({ id:P.wer })?.P === P) p(P, z); });
  const arm = (P, i, x, u = -.2, s = .15) => { const A = P.teile.arme[i]; A.rotation.x = x; A.unter.rotation.x = u; A.rotation.z = (i ? 1 : -1) * s; }, bein = (P, i, x) => { P.teile.beine[i].rotation.x = x; }, sitz = P => { P.position.y -= 1.35 * P.scale.y; bein(P, 0, -1.45); bein(P, 1, -1.45); };
  function akt(o) {
    const l = mischen(frei()).slice(0, o.max || 5); if (l.length < (o.min || 2) || szenen.size > 1) return null; const [cx, cz] = platz(o.platz || 'dorfplatz', o.rand ?? .3, o.frei ?? 5.5), y0 = hoehe(cx, cz), G = gruppe(), s = { l, cx, cz, G, t:-1, da:0, w:{}, ruf:mischen(o.ruf || []) }; szenen.add(s); G.position.set(cx, y0, cz); o.bau?.(G, l.length, s); X.szene.add(G);
    l.forEach((k, i) => { const g = gast(k), [dx, dz] = o.wo(i, l.length); g.weg = weg(g, cx + dx, cz + dz); g.vor = null; g.v = 7 + g.weg.length / 7; g.mit = g; g.an = () => { g.an = null; s.da++; g.blick = o.schau === 'vorn' ? { x:g.x, z:g.z + 9 } : { x:cx, z:cz + .01 }; }; }); s.von = performance.now();
    s.takt = (dt, z) => { if (s.t < 0) { if (s.da >= l.length || performance.now() - s.von > 26000) { s.t = 0; l.forEach((k, i) => { const g = gast(k); if (!g) return; if (g.weg.length) { const [dx, dz] = o.wo(i, l.length); g.x = cx + dx; g.z = cz + dz; g.weg = []; g.an = null; g.blick = { x:cx, z:cz + .01 }; } pose.set(k.id, (P, zz) => { if (s.t >= 0) o.pose?.(P, s.t, i, l.length, s, k, zz); }); if (s.ruf[i] && i < 3) setTimeout(() => { const q = gast(k); if (q) X.blase(q, Texte.fuell(s.ruf[i], k, l[(i + 1) % l.length])); }, 700 + i * 2100); }); o.los?.(s); } return; } s.t += dt; o.bild?.(s, dt, z); if (s.t > o.dauer) schluss(); };
    function schluss() { if (!szenen.delete(s)) return; l.forEach(k => { pose.delete(k.id); const g = gast(k); if (g) { g.mit = g.blick = null; g.an = null; g.tanz = false; g.frei = Date.now() + 1500; if (g.P) { g.P.rotation.x = g.P.rotation.z = 0; } } if (person(k.id)) erleben(k, 6, 9); }); M3.weg(G); const e = o.ende?.(l, s); if (e) UI.meldung(e, o.bildchen || '🎈'); speichern(); } s.schluss = schluss;
    return { t:Texte.fuell(waehle(o.t), l[0], l[1]), sofort:true };
  }
  Haken.auf('bild', (dt, z) => { for (const s of [...szenen]) try { if (s.l.some(k => !person(k.id) || !gast(k))) s.schluss(); else s.takt(dt, z); } catch (e) { console.error('Szene', e); szenen.delete(s); s.l.forEach(k => { pose.delete(k.id); const g = gast(k); if (g) g.mit = g.blick = null; }); } });
  const kreis = r => (i, n) => [Math.cos(i / n * TAU) * r, Math.sin(i / n * TAU) * r], reihe = d => (i, n) => [(i - (n - 1) / 2) * d, 0], hopp = (z, f = 8, h = .3) => Math.abs(Math.sin(z * f)) * h;
  const SZENE = {
    polonaise:{ platz:'fest', max:6, wo:kreis(5), dauer:20, t:['{a} fasst {b} an die Schultern. Es wird eine Polonaise!','Eine Polonaise zieht über den Platz. {a} ist die Lokomotive.'], ruf:['Tut tuuut!','Nicht so schnell!','Wer schiebt da?','Links herum! Nein, das andere Links!'], bild(s) { s.l.forEach((k, i) => { const g = gast(k), w = s.t * .55 - i * .46, r = 5.4 + Math.sin(s.t * .5) * 1; g.x = s.cx + Math.cos(w) * r; g.z = s.cz + Math.sin(w) * r; g.blick = { x:s.cx + Math.cos(w + .4) * r, z:s.cz + Math.sin(w + .4) * r }; }); }, pose(P, t, i, n, s, k, z) { arm(P, 0, i ? -1.35 : -2.4, -.1, .05); arm(P, 1, i ? -1.35 : -2.4 + Math.sin(z * 6) * .3, -.1, .05); bein(P, 0, Math.sin(z * 7 + i) * .5); bein(P, 1, -Math.sin(z * 7 + i) * .5); P.position.y += hopp(z, 7, .16); }, ende:l => 'Die Polonaise löst sich auf. Niemand weiß mehr, wer angefangen hat.' },
    ball:{ platz:'wiese', max:5, wo:kreis(5.6), dauer:20, t:['{a} hat einen Ball gefunden und wirft ihn {b} zu.','Auf der Wiese fliegt ein großer bunter Ball hin und her.'], ruf:['Hab ihn!','Zu mir, zu mir!','Den kriegst du nie!','Kopfball!'], bau(G, n, s) { const b = gruppe(...[0, 1, 2, 3, 4, 5].map(i => netz(new T.SphereGeometry(.62, 8, 16, i * PI / 3, PI / 3), saft(['e2574c','fdf6ee','3f8fe0','fdf6ee','f2c53d','fdf6ee'][i])))); G.add(b); s.w = { b, von:0, zu:1, u:0 }; }, bild(s, dt) { const w = s.w, n = s.l.length; w.u += dt * .8; if (w.u >= 1) { w.u = 0; w.von = w.zu; w.zu = (w.von + 1 + zufall(n - 1)) % n; Ton.piep(300, 0, .08, 'sine', .04, 180); } const p = i => { const a = i / n * TAU; return [Math.cos(a) * 4.9, Math.sin(a) * 4.9]; }, [a, c] = p(w.von), [d, e] = p(w.zu); w.b.position.set(misch(a, d, w.u), 2.6 + Math.sin(w.u * PI) * 3.2, misch(c, e, w.u)); w.b.rotation.set(w.u * 6, w.u * 4, 0); }, pose(P, t, i, n, s, k, z) { const w = s.w, faengt = w.zu === i, wirft = w.von === i && w.u < .3; arm(P, 0, faengt ? -1.7 : wirft ? -2.5 + w.u * 5 : -.4, -.5, .1); arm(P, 1, faengt ? -1.7 : wirft ? -2.5 + w.u * 5 : -.4, -.5, .1); if (faengt) P.position.y += Math.max(0, w.u - .7) * 1.6; } },
    picknick:{ platz:'wiese', max:5, wo:kreis(3.7), dauer:24, t:['{a} breitet eine Decke aus. {b} hat zufällig Kuchen dabei.','Ein Picknick! Es riecht nach Käse und Sommer.'], ruf:['Reichst du mir mal die Gurke?','Da ist eine Ameise in der Butter!','Noch jemand Kuchen?','So müsste jeder Tag sein.'], bau(G) { const d = netz(new T.CylinderGeometry(2.3, 2.3, .06, 40), Naeh.tuch('vichy', 'fbfbf8', 'd2432b', null, 8, 8), 0, .1, 0); d.material = Naeh.tuch('karo', 'fbfbf8', 'd2432b', 'f2c53d', 5, 5); G.add(d); ['torte','es_bkaesebrot','melone','es_dlimo','es_xpommes'].forEach((e, i) => { const q = Essen.bau(e, 1.1); q.position.set(Math.cos(i * 1.257) * 1.1, .13, Math.sin(i * 1.257) * 1.1); G.add(q); }); }, pose(P, t, i, n, s, k, z) { sitz(P); const u = Math.max(0, Math.sin(z * 1.3 + i * 2)); arm(P, 1, misch(-.6, -1.35, u), misch(-.5, -1.9, u), .05); arm(P, 0, -.5, -.6, .2); }, ende:l => { l.forEach(k => { k.hunger = Math.max(0, k.hunger - 25); }); return 'Alle sind satt. Die Ameisen räumen den Rest weg.'; } },
    chor:{ platz:'dorfplatz', max:6, wo:reihe(2.5), schau:'vorn', dauer:19, t:['{a} summt einen Ton. {b} summt mit. Plötzlich ist es ein Chor.','Auf dem Dorfplatz wird gesungen! Fast alle kennen fast denselben Text.'], ruf:['La la {w}!','Ein bisschen höher!','Das war mein Einsatz!','Und alle!'], los(s) { Ton.lied(s.l); }, pose(P, t, i, n, s, k, z) { const m = (i % 2 ? 1 : -1); arm(P, 0, -.7 + Math.sin(z * 3) * .15, -1.5, -.1); arm(P, 1, -.7 + Math.sin(z * 3) * .15, -1.5, -.1); P.teile.kopf.rotation.z = Math.sin(z * 3 + m) * .16; P.rotation.z = Math.sin(z * 1.5) * .05; P.teile.kopf.scale.y = 1 + Math.max(0, Math.sin(z * 6 + i)) * .04; }, bild(s, dt, z) { if (!s.w.n) { s.w.n = Array.from({ length:7 }, (_, i) => { const q = gruppe(kugel(.2, matt(['e2574c','3f8fe0','f2c53d','6fae3f'][i % 4]), 0, 0, 0, 1.2, .85, 1), walze(.03, .03, .8, matt('2f3038'), .2, .4, 0, 6)); s.G.add(q); return q; }); } s.w.n.forEach((q, i) => { const u = (z * .22 + i / 7) % 1; q.position.set((rausch(i) - .5) * 10, 5 + u * 4, Math.sin(z + i) * .6); q.scale.setScalar(Math.sin(u * PI)); }); } },
    turnen:{ platz:'strand', max:6, wo:reihe(2.8), schau:'vorn', dauer:22, t:['{a} ruft: Alle mitmachen! Und tatsächlich machen alle mit.','Morgenturnen am Strand, egal wie spät es ist.'], ruf:['Und strecken! Und seufzen!','Mein Rücken hat „Aua“ gesagt.','Ich bin ein Baum!','Ich bin ein müder Baum.'], pose(P, t, i, n, s, k, z) { const f = Math.floor(t / 4) % 5, u = Math.sin(t * PI / 2); if (f === 0) { arm(P, 0, 0, -.05, 1.5 + u * 1.2); arm(P, 1, 0, -.05, 1.5 + u * 1.2); } else if (f === 1) { arm(P, 0, 0, 0, 2.9); arm(P, 1, 0, 0, 2.9); bein(P, 1, -1.1); P.rotation.z = Math.sin(z * 2 + i) * .05; } else if (f === 2) { P.position.y += hopp(z, 6, .5); arm(P, 0, 0, 0, 1.4 + Math.cos(z * 12) * 1.1); arm(P, 1, 0, 0, 1.4 + Math.cos(z * 12) * 1.1); } else if (f === 3) { P.rotation.z = u * .22; arm(P, 0, 0, 0, 2.7); arm(P, 1, 0, 0, 2.7); } else { P.position.y -= (.5 + u * .3) * .5; arm(P, 0, -1.5, 0, .1); arm(P, 1, -1.5, 0, .1); bein(P, 0, -.5); bein(P, 1, .5); } } },
    seilziehen:{ platz:'sportplatz', max:6, min:2, wo:(i, n) => [(i % 2 ? 1 : -1) * (2.2 + Math.floor(i / 2) * 1.7), 0], dauer:17, t:['Seilziehen! {a} gegen {b}. Das Seil ist nervös.','{a} und {b} ziehen an beiden Enden eines Taus. Keiner erinnert sich, warum.'], ruf:['Hau ruck!','Zieht! Zieht!','Meine Schuhe rutschen!','Ich halte nur noch mich selbst fest!'], bau(G, n, s) { const q = rohr([[-7, 2.6, .35],[0, 2.5, .35],[7, 2.6, .35]], .11, Naeh.tuch('zopf', 'c9a06a', '8a5a34', null, 30, 1), 40), f = kiste(.5, .7, .06, ST('d2432b'), 0, 2.2, .35, .02); s.w.seil = gruppe(q, f); s.w.sieger = zufall(2) ? 1 : -1; G.add(s.w.seil); }, bild(s) { const e = s.t > 12 ? (s.t - 12) * .8 : 0; s.w.seil.position.x = Math.sin(s.t * 1.7) * .8 * (e ? .2 : 1) + s.w.sieger * Math.min(2.6, e); }, pose(P, t, i, n, s) { const m = i % 2 ? 1 : -1; P.rotation.y = -m * PI / 2; P.position.x += s.w.seil.position.x; const faellt = t > 14.5 && m !== s.w.sieger; P.rotation.z = 0; arm(P, 0, -1.45, -.35, .05); arm(P, 1, -1.45, -.35, .05); bein(P, 0, -.45); bein(P, 1, .3); if (faellt) { P.position.y -= .9; bein(P, 0, -1.4); bein(P, 1, -1.4); } else if (t > 14.5) { P.position.y += hopp(t, 7, .4); arm(P, 0, -2.8); arm(P, 1, -2.8); } }, ende:(l, s) => l.filter((k, i) => (i % 2 ? 1 : -1) === s.w.sieger).map(k => k.name).join(' und ') + ' gewinnt das Seilziehen!' },
    stopptanz:{ platz:'dorfplatz', max:6, wo:kreis(5), dauer:22, t:['Stopptanz! Wer wackelt, fliegt raus. {a} wackelt schon jetzt.','{b} pfeift, alle tanzen. {b} hört auf, alle erstarren.'], ruf:['Ich habe mich nicht bewegt!','Das war nur der Wind!','Nicht lachen, nicht lachen …','Meine Nase juckt!'], los(s) { Ton.lied(s.l); }, pose(P, t, i, n, s, k, z) { const f = t % 5.5, st = f > 3.4, q = st ? Math.floor(t / 5.5) * 5.5 + 3.4 + i : t + i; arm(P, 0, -1.4 + Math.sin(q * 5) * 1.1, -.7, .5); arm(P, 1, -1.4 - Math.sin(q * 5) * 1.1, -.7, .5); bein(P, 0, Math.sin(q * 5) * .5); bein(P, 1, -Math.sin(q * 5) * .5); P.rotation.z = Math.sin(q * 3) * .14; if (!st) P.position.y += hopp(t + i, 6, .3); else if ((i + Math.floor(t / 5.5)) % 4 === 0) P.rotation.z += Math.sin(z * 24) * .02; } },
    blasen:{ platz:'wiese', max:5, wo:(i, n) => i ? [Math.cos(i) * 3.4, Math.sin(i) * 3 + 1.5] : [0, -2.6], dauer:22, t:['{a} hat Seifenblasen dabei. Niemand über zwei Jahren kann widerstehen.','Schillernde Seifenblasen treiben über die Wiese. {b} jagt die dickste.'], ruf:['Die da gehört mir!','Plopp! Hihi!','Schau, da ist die ganze Insel drin!','Nicht anpusten!'], bau(G, n, s) { s.w.b = Array.from({ length:16 }, (_, i) => { const q = netz(new T.SphereGeometry(1, 18, 12), Inhalte.einmal('blase' + i % 3, () => new T.MeshPhysicalMaterial({ color:['#bfe8ff','#ffd0ee','#d8ffd6'][i % 3], transparent:true, opacity:.36, roughness:.05, clearcoat:1, depthWrite:false }))); q.castShadow = false; G.add(q); return q; }); }, bild(s, dt, z) { s.w.b.forEach((q, i) => { const u = (s.t * .13 + i / 16) % 1; q.position.set(Math.sin(i * 2.1 + s.t * .3) * 4 * u, 3.6 + u * 4.4 + Math.sin(z * 2 + i) * .2, -2 + u * 5 + Math.cos(i) * 1.4); q.scale.setScalar((.16 + rausch(i) * .36) * Math.min(1, u * 9) * (u > .97 ? 0 : 1)); }); }, pose(P, t, i, n, s, k, z) { if (!i) { arm(P, 1, -1.4, -1.7, -.15); arm(P, 0, -.7, -.9, .1); } else { P.position.y += Math.max(0, Math.sin(z * 4 + i * 2)) * .9; arm(P, 0, -2.6 + Math.sin(z * 8 + i) * .5, -.2, .2); arm(P, 1, -2.6 - Math.sin(z * 8 + i) * .5, -.2, .2); } } },
    kissen:{ platz:'dorfplatz', max:4, wo:kreis(2.9), dauer:18, t:['Kissenschlacht! {a} hat angefangen, {b} hat das größere Kissen.','Es schneit Federn. Nein, es ist eine Kissenschlacht.'], ruf:['Nimm das!','Volltreffer!','Mein Mund ist voller Federn!','Gnade! Oder Nachschlag!'], bau(G, n, s) { s.w.f = Array.from({ length:26 }, (_, i) => { const q = kugel(.13, ST('ffffff'), 0, 0, 0, 1, .2, .4, 8); G.add(q); return q; }); s.w.k = Array.from({ length:n }, (_, i) => { const q = kiste(1.1, .8, .34, ST(['8ecae6','f2b8c8','f7dc86','b7e0b0'][i % 4]), 0, 0, 0, .16); G.add(q); return q; }); }, bild(s, dt, z) { s.w.f.forEach((q, i) => { const u = (s.t * .28 + i / 26) % 1; q.position.set(Math.sin(i * 5.1 + u * 3) * 3, 6 - u * 5.7, Math.cos(i * 3.7 + u * 2) * 3); q.rotation.set(u * 9, i, u * 5); }); const v = new T.Vector3(); s.l.forEach((k, i) => { const P = gast(k).P, q = s.w.k[i]; v.set(0, -1, .1); P.teile.arme[1].unter.localToWorld(v); s.G.worldToLocal(v); q.position.copy(v); q.rotation.set(P.teile.arme[1].rotation.x, P.rotation.y, 0); }); }, pose(P, t, i, n, s, k, z) { const u = Math.max(0, Math.sin(z * 5 + i * 1.7)); arm(P, 1, misch(-2.9, -.7, u), -.2, .1); arm(P, 0, -1.1, -1.4, .2); P.position.y += hopp(z + i, 5, .18); P.rotation.z = Math.sin(z * 5 + i) * .08; } },
    niesen:{ platz:'dorfplatz', max:6, wo:kreis(4.4), dauer:14, t:['{a} muss niesen. Und dann {b}. Und dann alle.','Achtung, Niesalarm auf dem Dorfplatz!'], ruf:['Ha … ha … haaa …','Gesundheit!','Nicht schon wieder!','Danke! Ha … tschi!'], bau(G, n, s) { s.w.p = Array.from({ length:n }, () => { const q = gruppe(...[0, 1, 2].map(i => kugel(.2 + i * .07, klar('ffffff', .6)))); G.add(q); return q; }); }, bild(s) { const n = s.l.length; s.w.p.forEach((q, i) => { const u = ((s.t - i * .9) % (n * .9 + 1.6)) - 1; q.visible = u > 0 && u < .8; if (q.visible) { const a = i / n * TAU, r = 4.4 - .9 - u * 1.5; q.position.set(Math.cos(a) * r, 4.6, Math.sin(a) * r); q.children.forEach((c, j) => { c.position.set((j - 1) * .3 * (1 + u), j * .1, 0); c.scale.setScalar(.6 + u * 1.7); }); if (u < .05 && s.w.letzt !== i) { s.w.letzt = i; Ton.piep(700, 0, .16, 'sawtooth', .05, 180); } } }); }, pose(P, t, i, n) { const u = ((t - i * .9) % (n * .9 + 1.6)); if (u > 0 && u < 1) { P.teile.kopf.rotation.x = -.35 * u; arm(P, 1, -1.3, -2, -.2); } else if (u >= 1 && u < 1.6) { P.teile.kopf.rotation.x = .5; P.position.y += .25 * (1.6 - u); arm(P, 0, -.4, -.8, .4); arm(P, 1, -.4, -.8, .4); } }, ende:() => 'Alle haben ausgeniest. Der Dorfplatz ist jetzt sehr sauber.' },
    wolken:{ platz:'wiese', max:5, wo:(i, n) => [(i - (n - 1) / 2) * 2.6, (i % 2) * 1.2], dauer:22, t:['{a} und {b} liegen im Gras und raten Wolken.','Wolkengucken auf der Wiese. Eine sieht aus wie {w}.'], ruf:['Die da ist [ein nom ding]!','Eindeutig [ein nom tier].','Ich sehe nur Wolken. Schöne Wolken.','Die sieht aus wie {b}!','Pst, ich bin gerade Gras.'], schau:'vorn', pose(P, t, i, n, s, k, z) { P.rotation.x = -PI / 2; P.position.y += .55; arm(P, 0, -2.8, -1.7, .4); arm(P, 1, t % 6 < 2.5 && i % 2 === 0 ? -1.5 : -2.8, t % 6 < 2.5 && i % 2 === 0 ? -.1 : -1.7, .3); bein(P, 1, Math.sin(z * 1.2 + i) * .1 - .25); } },
    pyramide:{ platz:'strand', max:3, min:3, wo:i => [[-1.25, 0], [1.25, 0], [0, -1.6]][i], schau:'vorn', dauer:16, t:['{a} und {b} bauen einen Menschenturm. Was soll schon schiefgehen?'], ruf:['Nicht kitzeln!','Ich sehe das Meer!','Wer steht auf meinem Ohr?'], pose(P, t, i, n, s, k, z) { const f = t > 12.5, u = stufe(1, 3.5, t); if (i < 2) { arm(P, i, -.1, -.1, .5); arm(P, 1 - i, -2.6, -.4, -.05); P.rotation.z = Math.sin(z * 3) * .03; if (f) { P.position.y -= 1; bein(P, 0, -1.4); bein(P, 1, -1.4); } } else { const h = f ? misch(3.4, 0, stufe(12.5, 13.1, t)) : u * 3.4; P.position.y += h; P.position.z += u * 1.5; arm(P, 0, 0, 0, 1.6 + Math.sin(z * 6) * .3); arm(P, 1, 0, 0, 1.6 - Math.sin(z * 6) * .3); if (f && t > 13.1) sitz(P); } }, ende:() => 'Der Menschenturm stand volle neun Sekunden. Beinahe Weltklasse!' },
    feuer:{ platz:'strand', max:6, wo:kreis(4.1), dauer:26, t:['{a} macht ein Lagerfeuer. {b} erzählt eine Geschichte ohne Ende.','Es knistert am Strand. Jemand hat Stockbrot dabei.'], ruf:['Und dann ging die Tür von allein auf …','Mein Brot ist jetzt Kohle.','Riecht ihr das? Gemütlich!','Noch eine Geschichte!','Das Gespenst war ich selbst.'], bau(G, n, s) { for (let i = 0; i < 5; i++) { const q = walze(.14, .16, 1.7, holz('6d452c'), 0, .25, 0, 10); q.rotation.set(PI / 2 - .25, 0, i * 1.257); q.rotation.order = 'YXZ'; q.rotation.set(PI / 2 - .3, i * 1.257, 0); G.add(q); } for (let i = 0; i < 9; i++) { const q = kugel(.26, matt('8a8a88'), Math.cos(i * .698) * 1.15, .12, Math.sin(i * .698) * 1.15, 1, .7, 1, 10); G.add(q); } s.w.f = Array.from({ length:8 }, (_, i) => { const q = kegel(.3, 1.3, Inhalte.einmal('flamme' + i % 3, () => new T.MeshBasicMaterial({ color:['#ff8a2a','#ffc23c','#ff5a2a'][i % 3], transparent:true, opacity:.88 })), Math.cos(i * 2.4) * .34, .8, Math.sin(i * 2.4) * .34, 8); q.castShadow = false; G.add(q); return q; }); }, bild(s, dt, z) { s.w.f.forEach((q, i) => { const u = .75 + Math.sin(z * 11 + i * 2) * .22; q.scale.set(1, u * 1.25, 1); q.position.y = .3 + u * .7; }); }, pose(P, t, i, n, s, k, z) { sitz(P); arm(P, 1, -1.1 + Math.sin(z * 1.1 + i) * .08, -.25, .05); arm(P, 0, -.6, -.8, .1); P.teile.kopf.rotation.z = Math.sin(z * .8 + i) * .1; } },
    sack:{ platz:'sportplatz', max:4, wo:(i, n) => [-7, (i - (n - 1) / 2) * 2.4], dauer:16, t:['Sackhüpfen! {a} hat den schnellsten Sack.','{a} und {b} steigen in Kartoffelsäcke. Freiwillig.'], ruf:['Boing! Boing!','Ich habe keine Beine mehr!','Platz da!','Wo ist denn vorne?'], bau(G, n, s) { s.w.s = Array.from({ length:n }, () => { const q = netz(new T.CylinderGeometry(1, .85, 2, 20, 1, true), Naeh.tuch('fell', 'c9a878', '8a6a42', null, 3, 2, true)); G.add(q); return q; }); s.w.v = Array.from({ length:n }, () => .75 + Math.random() * .5); for (const x of [-8, 8]) G.add(walze(.09, .09, 3, holz('c9a06a'), x, 1.5, -4.6), walze(.09, .09, 3, holz('c9a06a'), x, 1.5, 4.6)); G.add(kiste(.1, .7, 9.2, Naeh.tuch('schach', 'ffffff', '2f3038', null, 9, 1), 8, 2.7, 0, .02)); s.w.x = Array(n).fill(0); }, bild(s, dt) { const n = s.l.length; s.l.forEach((k, i) => { if (s.t > 1) s.w.x[i] = Math.min(15, s.w.x[i] + dt * s.w.v[i] * 1.55 * (Math.abs(Math.sin(s.t * 5 + i)) + .2)); const g = gast(k); g.x = s.cx - 7 + s.w.x[i]; g.z = s.cz + (i - (n - 1) / 2) * 2.4; g.blick = { x:g.x + 9, z:g.z }; const y = s.w.x[i] >= 15 ? 0 : Math.abs(Math.sin(s.t * 5 + i)) * .9; s.w.s[i].position.set(g.x - s.cx, .95 + y, g.z - s.cz); if (s.w.x[i] >= 15 && !s.w.erst) s.w.erst = k; }); }, pose(P, t, i, n, s) { if (s.w.x[i] < 15) P.position.y += Math.abs(Math.sin(t * 5 + i)) * .9; else if (s.w.erst === s.l[i]) { P.position.y += hopp(t, 7, .3); } arm(P, 0, s.w.erst === s.l[i] ? -2.8 : -.5, -1, .15); arm(P, 1, s.w.erst === s.l[i] ? -2.8 : -.5, -1, .15); }, ende:(l, s) => { const k = s.w.erst || l[s.w.x.indexOf(Math.max(...s.w.x))]; erleben(k, 12, 14); return k.name + ' gewinnt das Sackhüpfen und behält den Sack!'; } },
    laufsteg:{ platz:'dorfplatz', max:4, wo:(i, n) => [-6 + 0 * i, (i - (n - 1) / 2) * 2], dauer:24, t:['Jemand hat einen roten Teppich ausgerollt. {a} muss einfach darüberlaufen.','Modenschau auf dem Dorfplatz! {b} hat extra die guten Socken an.'], ruf:['Und Drehung!','Diese Eleganz!','Ich bin wunderschön, danke.','Bitte die linke Seite knipsen.'], bau(G) { const q = kiste(15, .1, 2.6, ST('b0243a'), 0, .08, 0, .03); G.add(q); for (const x of [-7.3, 7.3]) for (const z of [-1.7, 1.7]) G.add(walze(.09, .13, 1.6, M3.farbe('#e2b84a', .3, { metalness:.8 }), x, .8, z), kugel(.16, M3.farbe('#e2b84a', .3, { metalness:.8 }), x, 1.7, z)); }, bild(s) { const n = s.l.length; s.l.forEach((k, i) => { const g = gast(k), u = (s.t - 1 - i * 4.5) / 9, x = u < 0 ? -6 : u < .5 ? misch(-6, 6, u * 2) : u < 1 ? misch(6, -6, u * 2 - 1) : -6; const lauf = u > 0 && u < 1; g.x = s.cx + x; g.z = s.cz + (lauf ? 0 : (i - (n - 1) / 2) * 2); g.blick = { x:g.x + (u > .5 && u < 1 ? -9 : 9), z:g.z }; }); }, pose(P, t, i, n, s, k, z) { const u = (t - 1 - i * 4.5) / 9; if (u > 0 && u < 1) { const dr = Math.abs(u - .5) < .09; if (dr) { P.rotation.y = (u - .41) / .18 * TAU; arm(P, 0, 0, -.4, 1.2); arm(P, 1, -2.7, -.2, .2); } else { bein(P, 0, Math.sin(z * 7) * .5); bein(P, 1, -Math.sin(z * 7) * .5); arm(P, 0, 0, -1.9, .75); arm(P, 1, 0, -1.9, .75); P.rotation.z = Math.sin(z * 7) * .06; } } else { const c = Math.sin(z * 12) * .16; arm(P, 0, -1.2, -.7, -.12 + c); arm(P, 1, -1.2, -.7, -.12 + c); } } },
    regentanz:{ platz:'fest', max:6, wo:kreis(4.4), dauer:18, t:['{a} und {b} führen einen Wettertanz auf. Für welches Wetter, bleibt offen.'], ruf:['Huga huga!','War das ein Tropfen?','Noch dreimal stampfen!','Ich glaube, es wirkt. Oder?'], los(s) { s.w.w = setInterval(() => Ton.piep(90, 0, .14, 'sine', .12, 55), 420); }, bild(s) { const n = s.l.length; s.l.forEach((k, i) => { const w = i / n * TAU + s.t * .5, g = gast(k); g.x = s.cx + Math.cos(w) * 4.4; g.z = s.cz + Math.sin(w) * 4.4; g.blick = { x:s.cx, z:s.cz }; }); }, pose(P, t, i, n, s, k, z) { const u = Math.floor(z * 2.4) % 2; bein(P, u, -.9); P.position.y += hopp(z, 7.5, .22); arm(P, 0, u ? -2.7 : -.9, -.6, .3); arm(P, 1, u ? -.9 : -2.7, -.6, .3); P.teile.kopf.rotation.x = u ? .25 : -.25; }, ende:(l, s) => { clearInterval(s.w.w); return waehle(['Es regnet nicht. Aber alle sind schön warm.','Eine Wolke ist stehen geblieben und hat zugeschaut.','Der Tanz hat gewirkt: Es ist genau das Wetter, das vorher schon war.']); } },
  };
  for (const n in SZENE) Leben.ART['in_' + n] = () => akt(SZENE[n]);
  /* ---------- Auswahl mit Folgen ---------- */
  let offen = null, dabei = []; function folge(w) { if (w.t) geld(w.t); if (w.i) geben(w.i); if (w.f) S.leute.forEach(k => { k.freude = klemm(k.freude + w.f, 0, 100); }); if (w.w && !S.worte.includes(w.w)) { S.worte.push(w.w); if (S.worte.length > 40) S.worte.shift(); } }
  const lohn = w => [w.t && '+' + w.t + ' 🪙', w.i && ALLES[w.i]?.name, w.f > 0 && 'gute Laune für alle', w.w && 'neues Inselwort: „' + w.w + '“'].filter(Boolean).join(' · ');
  function frage(titel, text, wahl, figurHtml = '') { offen = wahl; UI.blatt(titel, `<div class="mitte">${figurHtml}<p style="font-size:19px">${esc(text)}</p><div class="gitter in_wahl">${wahl.map((w, i) => `<button class="ding" data-tu="inWahl" data-a="${i}"><span class="bild">${w.b}</span>${esc(w.n)}</button>`).join('')}</div></div>`); }
  TU.inWahl = i => { const w = offen?.[+i]; if (!w) return; offen = null; const e = w.e.length > 1 && Array.isArray(w.e) ? waehle(w.e) : [w.e].flat()[0]; folge(e); (e.t || 0) + (e.i ? 20 : 0) + (e.f || 0) > 0 ? Ton.gut() : Ton.schlecht(); speichern(); UI.blatt(w.n, `<div class="mitte"><div style="font-size:64px">${e.b || w.b}</div><p style="font-size:19px">${esc(Texte.fuell(e.x, ...(dabei[0] && person(dabei[0].id) ? dabei : mischen(S.leute))))}</p><p><b>${esc(lohn(e))}</b></p><button class="knopf wichtig" data-tu="zu">Weiter</button></div>`); };
  const E = (x, o = {}) => ({ x, ...o }), W = (b, n, ...e) => ({ b, n, e });
  const FUND = {
    flasche:{ platz:'strand', t:'Am Strand liegt eine Flasche mit einem Zettel darin.', text:'🍾 Flaschenpost lesen', x:'Auf dem Zettel steht in krakeliger Schrift: „Hallo! Ich habe zu viele [pl ding]. Möchtest du etwas abhaben?“', bau:() => { const g = gruppe(Inhalte.dreh([[0,0],[.5,0],[.55,.1],[.55,1.2],[.2,1.6],[.2,2.1],[.26,2.12]], klar('7fc8a0', .5), 28), walze(.19, .16, .35, holz('c9a06a'), 0, 2.2, 0, 14), kiste(.5, .9, .12, matt('f7efd8'), 0, .7, 0, .04)); g.rotation.z = 1.2; g.position.y = .5; return gruppe(g); }, w:() => [W('✍️','Freundlich antworten',E('Du wirfst die Flasche zurück ins Meer. Kurz darauf schwappt ein Dankeschön an Land.',{ t:45 }),E('Die Antwort kommt sofort. Der Absender wohnt offenbar gleich nebenan.',{ i:'keks', t:15 })),W('🎁','Ja, gern etwas haben',E('In der nächsten Welle treibt ein Päckchen. Es ist nur ein bisschen feucht.',{ i:'d_ente' }),E('Es kommt eine zweite Flasche. Darin steckt eine dritte. In der dritten: ein Taler.',{ t:1 })),W('📌','Zettel aufhängen',E('Alle lesen ihn und freuen sich. Post für die ganze Insel!',{ f:6 }))] },
    koffer:{ platz:'hafen', t:'Am Hafen steht ein Koffer ganz allein herum.', text:'🧳 Koffer untersuchen', x:'Der Koffer brummt leise. Auf dem Anhänger steht nur: „Bitte nicht schütteln, ich denke nach.“', bau:() => gruppe(kiste(2.2, 1.5, .8, matt('9a5a34'), 0, .8, 0, .14), kiste(.18, 1.52, .84, matt('5a3420'), -.6, .8, 0, .03), kiste(.18, 1.52, .84, matt('5a3420'), .6, .8, 0, .03), reif(.3, .06, matt('5a3420'), 0, 1.62, 0, false, PI), kiste(.4, .28, .03, matt('f7efd8'), .2, .9, .42, .02)), w:() => [W('🔓','Vorsichtig öffnen',E('Im Koffer schläft ein Koffer. Du machst ihn leise wieder zu und findest einen Taler daneben. Oder dreißig.',{ t:30 }),E('Es war ein Wecker. Er bedankt sich mit lautem Klingeln.',{ t:5, f:2 })),W('🏠','Ins Fundbüro bringen',E('Eine Person mit sehr langem Schal holt ihn ab und schenkt dir ihren zweitbesten Hut.',{ i:'h_xfilz' })),W('🫳','Trotzdem schütteln',E('Der Koffer denkt jetzt über dich nach. Er wirkt enttäuscht.',{ f:-1 }))] },
    ei:{ platz:'wald', t:'Im Wald liegt ein Ei. Es ist so groß wie ein Sessel.', text:'🥚 Am Ei klopfen', x:'Es klopft zurück. Dreimal kurz, einmal lang.', bau:() => gruppe(kugel(1.2, matt('f3ead2'), 0, 1.5, 0, 1, 1.28, 1, 30), viele(new T.SphereGeometry(1, 8, 6), matt('9fc4b0'), Array.from({ length:22 }, (_, i) => { const y = 1 - i / 11, r = Math.sqrt(1 - y * y); return [Math.cos(i * 2.4) * r * 1.18, 1.5 + y * 1.52, Math.sin(i * 2.4) * r * 1.18, .09 + rausch(i) * .08]; }))), w:() => [W('🎵','Ein Lied vorsingen',E('Das Ei wippt im Takt und rollt zufrieden in den Schatten. Unter ihm lag ein kleiner Schatz.',{ t:60 })),W('🧣','Warm zudecken',E('Über Nacht schlüpft ein sehr flauschiges Nichts. Es riecht nach Vanille und macht alle froh.',{ f:8 })),W('🍳','An Frühstück denken',E('Das Ei hat deine Gedanken gelesen und ist weggerollt. Zurück bleibt etwas Rührei.',{ i:'es_kruehr' }))] },
    stein:{ platz:'berg', t:'Auf dem Berg summt ein Stein. In Moll.', text:'🪨 Dem Stein zuhören', x:'Der Stein summt eine traurige Melodie. Wie willst du ihn aufmuntern?', bau:() => { const q = netz(new T.DodecahedronGeometry(1.3, 1), krume('9a968c'), 0, 1, 0); q.scale.y = .8; return gruppe(q, kugel(.1, matt('2a2a2a'), -.35, 1.3, 1.12), kugel(.1, matt('2a2a2a'), .35, 1.3, 1.12), rohr([[-.3,.85,1.2],[0,.95,1.28],[.3,.85,1.2]], .04, matt('2a2a2a'), 8)); }, w:() => [W('🎶','Mitsummen',E('Zu zweit klingt es fast fröhlich. Der Stein wird warm und eine Goldader blitzt auf.',{ t:55 })),W('🤗','Umarmen',E('Er ist schwer gerührt. Vor allem schwer.',{ f:5, t:15 })),W('😂','Einen Witz erzählen',E('Der Stein lacht so sehr, dass ein Stück abbröckelt. Es sieht aus wie ein Pokal.',{ i:'d_pokal' }),E('Stille. Er kannte ihn schon.',{ t:3 }))] },
    ballons:{ platz:'aussicht', t:'Eine Traube Luftballons hängt am Geländer und zappelt.', text:'🎈 Ballons losmachen', x:'Acht Ballons an einer Schnur. Sie ziehen ganz schön!', bau:() => { const g = gruppe(kiste(.5, .4, .5, holz('8a5a34'), 0, .2, 0)); for (let i = 0; i < 8; i++) { const x = Math.cos(i * 2.4) * (.35 + i * .13), z = Math.sin(i * 2.4) * (.35 + i * .13), y = 4.4 + rausch(i) * 1.3; g.add(kugel(.52, saft(['e2574c','f2c53d','3f8fe0','6fae3f','8059b8','f06a90'][i % 6]), x, y, z, 1, 1.18, 1, 20), rohr([[0,.4,0],[x * .5, y * .5, z * .5],[x, y - .6, z]], .015, matt('f7f4ea'), 10)); } return g; }, w:() => [W('🎁','Verteilen',E('Jeder bekommt einen. {a} hebt kurz ab und landet im Gebüsch. Alle jubeln.',{ f:9 })),W('🪁','Selbst festhalten',E('Du schwebst einmal um den Leuchtturm und landest neben einem verlorenen Geldbeutel.',{ t:50 }),E('Es reicht nur für einen großen Hüpfer. Aber was für einer!',{ t:10, f:2 })),W('📍','Nachricht anhängen',E('Drei Tage später kommt Antwort: „Schöne Ballons! Hier, nehmt dieses Wort.“',{ w:'Schwebedings', t:20 }))] },
    karren:{ platz:'wiese', t:'Ein Karren ist umgekippt. Überall rollen Äpfel.', text:'🍎 Beim Einsammeln helfen', x:'{a} steht daneben und zählt laut: „Einer fehlt noch. Oder vierzig.“', bau:() => { const g = gruppe(kiste(2.6, 1, 1.6, holz('b8844a'), 0, 1.1, 0, .06), ...[-1, 1].map(s => { const r = reif(.75, .11, holz('6d452c'), .4, .9, s * .95, false); return r; }), viele(new T.SphereGeometry(.24, 14, 10), matt('d2342c'), Array.from({ length:17 }, (_, i) => [1.4 + rausch(i) * 3, .24, (rausch(i + 30) - .5) * 4, 1, i, i]))); g.children[0].rotation.z = .55; return g; }, w:() => [W('🧺','Alle aufsammeln',E('Fertig! Zum Dank darfst du den Fingerhut voll behalten. Es ist ein Riesenfingerhut.',{ i:'apfel', t:30 })),W('🥧','Kuchen vorschlagen',E('Aus den angestoßenen Äpfeln wird ein Kuchen für alle.',{ i:'es_tapfel', f:4 })),W('⚽','Damit kicken',E('Tor! Und Mus. Beides.',{ f:2 }))] },
    noten:{ platz:'fest', t:'Ein Notenblatt weht über den Festplatz.', text:'🎼 Notenblatt fangen', x:'Die Melodie hört mitten im Takt auf. Wie soll sie weitergehen?', bau:() => { const q = kiste(1.6, 2.1, .05, matt('fbf8ea'), 0, 0, 0, .02); for (let i = 0; i < 5; i++) q.add(kiste(1.3, .025, .06, matt('4a4a4a'), 0, .6 - i * .3, 0, .005)); for (let i = 0; i < 6; i++) q.add(kugel(.08, matt('2a2a2a'), -.5 + i * .2, .5 - rausch(i) * 1.1, .05, 1.2, .9, .4, 8)); q.rotation.set(-.5, .4, .2); return gruppe(q); }, dreh:true, w:() => [W('🥁','Mit einem Tusch',E('Rumms! Die ganze Insel klatscht. Jemand wirft Taler.',{ t:40, f:3 })),W('🎻','Ganz leise',E('Alle halten den Atem an. Selbst die Möwen. So schön war es noch nie.',{ f:8 })),W('🐸','Mit einem Quaken',E('Ungewöhnlich, aber der Teich ist begeistert. Es wird ein Ohrwurm.',{ w:'Quakwalzer', t:15 }))] },
    maulwurf:{ platz:'wiese', t:'Auf der Wiese wächst ein Hügel. Er bewegt sich.', text:'⛰️ In den Hügel rufen', x:'„Wer stört?“, brummt es von unten. „Ich grabe gerade nach Westen. Wo ist denn Westen?“', bau:() => gruppe(kegel(1.6, 1.2, krume('6b4a2c'), 0, .6, 0, 18), kugel(.55, Naeh.tuch('fell', '3a3440', '221e28'), 0, 1.35, .1), kugel(.13, saft('f0a0a8'), 0, 1.4, .66), ...[-1, 1].map(s => kugel(.16, saft('f0b8b0'), s * .5, 1.05, .5, 1.3, .6, .6, 10)), ...[-1, 1].map(s => reif(.15, .03, matt('2a2a2a'), s * .2, 1.55, .5, false))), w:() => [W('🌅','Da, wo die Sonne untergeht',E('„Ach, die ist auch hier?“ Er schenkt dir etwas, das er unterwegs gefunden hat.',{ t:48 })),W('👉','Einfach irgendwohin zeigen',E('Am Abend kommt er am Ausgangspunkt wieder heraus. „Rund! Die Erde ist rund!“',{ f:4, t:10 })),W('🗺️','Eine Karte malen',E('Er hält sie verkehrt herum, ist aber sehr gerührt.',{ t:30, i:'es_gkartoffel' }))] },
    postsack:{ platz:'dorfplatz', t:'Ein praller Postsack steht mitten auf dem Dorfplatz.', text:'📮 Post sortieren', x:'Die Briefe sind durcheinander. Einer ist nur mit „An die netteste Person“ beschriftet.', bau:() => gruppe(kugel(1.1, Naeh.tuch('uni', 'c8b48a'), 0, 1, 0, 1, 1.05, .9, 22), walze(.42, .7, .5, Naeh.tuch('uni', 'c8b48a'), 0, 2.1, 0), reif(.45, .07, matt('8a5a34'), 0, 2, 0), ...[0, 1, 2, 3].map(i => { const q = kiste(.8, .5, .04, matt(['fbf8ee','f2d9c0','d8e8f0','fbf8ee'][i]), -1 + i * .7, .3 + (i % 2) * .2, 1 + (i % 2) * .3, .02); q.rotation.set(-1.2, i, 0); return q; })), w:() => [W('💌','{a} geben',E('{a} wird knallrot und liest den Brief achtmal.',{ f:5, t:20 })),W('🪞','Selbst behalten',E('Drin steht: „Danke fürs Ehrlichsein.“ Hm. Und ein Taler.',{ t:1 })),W('📣','Laut vorlesen',E('Es ist ein Rezept für Pfannkuchen. Alle schreiben mit.',{ i:'es_tpfann', f:3 }))] },
    drachen:{ platz:'wald', t:'Hoch im Baum hängt ein bunter Flugdrachen fest.', text:'🪁 Drachen befreien', x:'Der Drachen flattert und sieht dich hilfesuchend an.', bau:() => { const q = gruppe(form(f => { f.moveTo(0, 1.3); f.lineTo(.9, .2); f.lineTo(0, -1.3); f.lineTo(-.9, .2); f.closePath(); }, .05, saft('e2574c')), kiste(.05, 2.6, .08, holz('8a5a34')), kiste(1.8, .05, .08, holz('8a5a34'), 0, .2, 0), rohr([[0,-1.3,0],[.4,-2.2,0],[-.2,-3,0],[.3,-3.8,0]], .03, matt('f2c53d'), 24), ...[0, 1, 2].map(i => kugel(.18, saft(['f2c53d','3f8fe0','6fae3f'][i]), [.4, -.2, .3][i], -2.2 - i * .8, 0, 1.4, .6, .3, 8))); q.position.y = 4.6; q.rotation.z = .3; return gruppe(q); }, w:() => [W('🪜','Leiter holen',E('Geschafft! {a} hält die Leiter und du die Luft an.',{ t:35, f:2 })),W('💨','Kräftig pusten',E('Der Wind hilft mit. Der Drachen dreht eine Ehrenrunde.',{ f:6 }),E('Du siehst jetzt Sternchen. Der Drachen hängt noch, aber eine Kastanie fiel herunter.',{ i:'es_xmarone' })),W('🐿️','Ein Eichhörnchen fragen',E('Es verlangt drei Nüsse, arbeitet aber sauber.',{ t:25 }))] },
    kompass:{ platz:'berg', t:'Ein Kompass liegt im Gras. Die Nadel zeigt auf dich.', text:'🧭 Kompass aufheben', x:'Egal, wohin du gehst: Die Nadel zeigt auf dich. Was bedeutet das?', bau:() => { const q = gruppe(walze(.9, .9, .22, M3.farbe('#d8a83a', .3, { metalness:.8 })), walze(.76, .76, .24, matt('fbf8ea')), (() => { const n = kegel(.12, .62, matt('d2342c'), 0, .16, .3, 4); n.rotation.x = PI / 2; return n; })(), (() => { const n = kegel(.12, .62, matt('4a5a6a'), 0, .16, -.3, 4); n.rotation.x = -PI / 2; return n; })()); q.rotation.x = .9; return gruppe(q); }, dreh:true, w:() => [W('🧍','Ich bin das Ziel!',E('Das tut gut. Du gehst den ganzen Tag ein bisschen gerader.',{ f:5 })),W('🔄','Dreimal drehen',E('Die Nadel wird schwindelig und zeigt auf eine alte Kiste.',{ t:65 }),E('Dir wird schwindelig. Die Nadel lacht.',{ t:5 })),W('🎁','Verschenken',E('{a} bekommt ihn. Jetzt zeigt er auf {a}. Rätselhaft!',{ f:4, t:15 }))] },
    kugelwelt:{ platz:'nebeninsel', t:'Auf der kleinen Insel steht eine Schneekugel. Darin steht eure Insel.', text:'🔮 In die Kugel schauen', x:'In der Kugel siehst du dich, wie du in eine Kugel schaust.', bau:() => gruppe(walze(1, 1.2, .5, holz('8a5a34'), 0, .25, 0, 30), kugel(1.15, klar('d8f0fa', .32), 0, 1.4, 0, 1, 1, 1, 30), kugel(.8, matt('7cc75a'), 0, .95, 0, 1, .35, 1), kegel(.16, .7, matt('3f8a4a'), .3, 1.5, .1, 8), walze(.08, .1, .8, matt('e2574c'), -.25, 1.5, 0, 10)), w:() => [W('👋','Winken',E('Die kleine Figur winkt zurück. Und über dir winkt … ach, lieber nicht hinsehen.',{ f:4, t:20 })),W('🌨️','Schütteln',E('Es wackelt! Kurz schneit es überall Glitzer.',{ f:7 })),W('🤫','Vorsichtig zudecken',E('Heute Nacht schläft die Insel besonders ruhig. Am Morgen liegen Taler vor der Tür.',{ t:50 }))] },
    schachtel:{ platz:'see', t:'Am See liegt eine Dose mit einem Zahlenschloss.', text:'🔢 Schloss knacken', x:'', bau:() => gruppe(kiste(1.5, 1, 1.1, matt('4a7a8a'), 0, .5, 0, .1), kiste(1.56, .14, 1.16, matt('e2b84a'), 0, .72, 0, .04), walze(.2, .2, .12, matt('e2b84a'), 0, .5, .6, 16)), tu() { const a = 2 + zufall(7), b = 2 + zufall(7), c = 1 + zufall(5), art = zufall(3), l = art === 0 ? a * b - c : art === 1 ? a + b * 2 : (a + b) * c, x = art === 0 ? `Auf dem Deckel steht: „${a} Möwen haben je ${b} Fische. ${c} fallen herunter. Wie viele bleiben?“` : art === 1 ? `Auf dem Deckel steht: „${a} Knöpfe und ${b} Paar Socken. Wie viele Dinge liegen da, wenn jede Socke zählt?“` : `Auf dem Deckel steht: „${a} rote und ${b} blaue Murmeln, und das ${c}-mal. Wie viele sind es?“`; const f = [...new Set([l, l + 1 + zufall(3), Math.max(1, l - 1 - zufall(3)), l + 5])].slice(0, 4); frage('Zahlenschloss', x, mischen(f).map(q => W('🔢', String(q), q === l ? E('Klick! Das Schloss springt auf. In der Dose klimpert es.', { t:70, b:'🔓' }) : E('Das Schloss schüttelt den Kopf. Eine Münze fällt trotzdem heraus. Aus Mitleid.', { t:4, b:'🔒' })))); } },
    tuer:{ platz:'aussicht', t:'Da steht eine Tür. Nur eine Tür. Ohne Haus.', text:'🚪 Anklopfen', x:'Du klopfst. Von der anderen Seite ruft jemand: „Komme gleich! Wer ist da?“', bau:() => gruppe(kiste(2.6, 5, .3, holz('8a5a34'), 0, 2.5, 0, .08), kiste(2.1, 4.5, .36, matt('3f8f8a'), 0, 2.35, 0, .06), kiste(1.5, 1.5, .4, matt('357a76'), 0, 3.4, 0, .04), kiste(1.5, 1.7, .4, matt('357a76'), 0, 1.4, 0, .04), kugel(.14, matt('e2b84a'), .8, 2.3, .28)), w:() => [W('🙋','„Ich!“',E('„Ich auch!“, ruft es begeistert. Unter der Tür kommt ein Umschlag durch.',{ t:40 })),W('🍕','„Essen ist da!“',E('Die Tür geht auf, eine Hand nimmt nichts entgegen und gibt dir Trinkgeld.',{ t:25, i:'pizza' })),W('🤐','Leise weggehen',E('Hinter dir geht die Tür auf und sagt: „Schade.“',{ f:-1, t:2 }))] },
  };
  for (const n in FUND) Leben.ART['in_f_' + n] = () => { const f = FUND[n], [x, z] = platz(f.platz, .55), G = f.bau(); return { G, x, z, dreh:f.dreh, text:f.text, t:f.t, tu() { if (f.tu) return f.tu(); const [a, b] = dabei = mischen(S.leute).slice(0, 2); const w = f.w().map(q => ({ ...q, n:Texte.fuell(q.n, a, b || a) })); frage(f.t.split('.')[0], Texte.fuell(f.x, a, b || a), w); } }; };
  /* ---------- Fremde mit Anliegen ---------- */
  const GAST = {
    zwiebel:{ n:'Zwetschge Zwick', k:'in_opost', h:'h_xwesten', an:{ tasche:'in_rkorb' }, platz:'hafen', b:'verkauft Zwiebeln und weint dabei herzlich', x:'„Drei Zwiebeln für einen guten Witz! Oder für eine ehrliche Träne. Was darf es sein?“', w:[W('😂','Witz erzählen',E('Schallendes Gelächter! „Den nehme ich mit aufs Festland!“',{ i:'es_gzwiebel', t:25 }),E('„Hm. Der war eher eine Träne wert.“',{ i:'es_gzwiebel' })),W('😢','Eine Träne geben',E('„So ein schönes Exemplar!“ Die Träne kommt in ein Fläschchen, du bekommst Suppe.',{ i:'es_szwiebel' })),W('👋','Nein danke',E('„Dann eben nicht!“ Eine Zwiebel rollt dir trotzdem hinterher.',{ i:'es_gzwiebel' }))] },
    karte:{ n:'Almut Atlas', k:'in_ohemdkaro', h:'h_xfilzgruen', an:{ tasche:'in_rwander', schuhe:'in_sstiefel' }, platz:'aussicht', b:'zeichnet eine Karte der Insel', x:'„Mir fehlt noch ein Name für die kleine Bucht dort drüben. Hast du einen Vorschlag?“', w:[W('🥄','Löffelbucht',E('„Sehr passend, sie ist ja auch rund!“ Der Name kommt sofort auf die Karte.',{ w:'Löffelbucht', t:35 })),W('😴','Gähnwasser',E('„Ich werde beim Schreiben schon ganz müde. Herrlich!“',{ w:'Gähnwasser', t:35 })),W('🧦','Verlorene Socke',E('„Endlich weiß man, wo sie sind!“',{ w:'Sockenbucht', t:35 }))] },
    wetter:{ n:'Isidor Isobar', k:'in_oanzuggrau', h:'h_xschirmhut', an:{ brille:'in_brund' }, platz:'berg', b:'sagt das Wetter von gestern voraus', x:'„Meine Vorhersagen für gestern stimmen immer. Möchten Sie auch eine?“', w:[W('🔮','Ja, für gestern',E('„Es war teilweise so, wie es war.“ Verblüffend genau!',{ t:20, f:3 })),W('☀️','Lieber für morgen',E('„Morgen? Das ist mir zu unsicher.“ Zum Trost gibt es einen Schirm.',{ i:'in_rschirm' })),W('🌈','Einen Regenbogen bestellen',E('„Lieferzeit ungewiss, Anzahlung zurück.“ Er drückt dir Taler in die Hand.',{ t:45 }))] },
    bote:{ n:'Balthasar Bummel', k:'in_opost', h:'h_xschaffner', an:{ tasche:'in_rpost' }, platz:'dorfplatz', b:'trägt seit neun Jahren denselben Brief aus', x:'„Hier steht nur: An den, der gern lacht. Wohnt der bei euch?“', w:[W('😄','Das ist {a}!',E('{a} öffnet den Brief. Darin steht ein einziges Wort: „Kicherknie“. Alle lachen bis zum Abend.',{ w:'Kicherknie', f:6 })),W('🙋','Das bin ich!',E('Du lachst zur Probe. Er nickt zufrieden und überreicht dir auch noch das Porto.',{ t:50 })),W('🤷','Hier lacht niemand',E('Hinter dir lacht jemand. Der Brief landet trotzdem in deinem Kasten.',{ t:15 }))] },
    knopf:{ n:'Knut Knopfloch', k:'in_ohemdblume', h:'h_xmelone', an:{ schmuck:'in_xbunt' }, platz:'fest', b:'sammelt Knöpfe und lässt dafür seine Jacke offen', x:'„Mir fehlt nur noch ein Knopf mit fünf Löchern. Hast du zufällig einen?“', w:[W('🧵','In den Taschen suchen',E('Tatsächlich! Du hattest ihn die ganze Zeit dabei. Er weint vor Freude.',{ t:70 }),E('Nur Krümel. Aber es sind schöne Krümel.',{ t:8 })),W('🍪','Einen Keks mit Löchern geben',E('„Fünf Löcher! Und so knusprig!“ Er näht ihn sofort an.',{ t:40 })),W('💡','Selbst Löcher bohren',E('„Dass ich darauf nicht gekommen bin!“ Er schenkt dir seine zweite Jacke.',{ i:'in_jstrick' }))] },
    luft:{ n:'Ricarda Riff', k:'in_olangfarn', h:'h_xstirnband', an:{ unten:'in_ujeansloch', tasche:'in_rgitarre' }, platz:'fest', b:'spielt Luftgitarre. Ohne Verstärker', x:'„Ich suche jemanden für die Luftband. Welches unsichtbare Instrument spielst du?“', w:[W('🥁','Lufttrommel',E('Die Luft bebt! Drei Möwen verlangen ein Autogramm.',{ t:45, f:3 })),W('🎹','Luftklavier',E('So leise wurde hier noch nie so schön gespielt.',{ f:7 })),W('📐','Luftdreieck',E('Ping! Der wichtigste Ton des Abends.',{ t:30, w:'Luftdreieck' }))] },
    schatten:{ n:'Mirabelle Dunkel', k:'in_orolli', h:'h_xbarett', an:{ jacke:'in_jumhang' }, platz:'dorfplatz', b:'schneidet Schatten aus Papier aus', x:'„Ich mache deinen Schatten schöner, als er ist. Wie soll er aussehen?“', w:[W('🦒','Mit langem Hals',E('Dein Schatten trägt den Kopf jetzt sehr hoch. Du auch.',{ f:4, t:15 })),W('👑','Mit Krone',E('Majestätisch! Die Papierkrone darfst du behalten.',{ i:'h_krone' })),W('🙂','Genau wie ich',E('„Das ist die schwerste Bestellung.“ Es wird ein kleines Meisterwerk.',{ i:'d_bild' }))] },
    tee:{ n:'Kamilla von Kanne', k:'in_okleidrose', h:'h_xblumenkranz', an:{ hand:'in_aweiss' }, platz:'cafe', b:'erkennt jeden Tee am Geräusch', x:'„Hören Sie genau hin. Welcher Tee ist das? Plitsch, plitsch, … ploff.“', w:[W('🍓','Früchtetee',E('„Oh, ein geschultes Ohr!“ Sie schenkt dir die ganze Kanne.',{ i:'es_dfrucht', t:30 })),W('🌿','Minze',E('„Minze klingt spitzer. Aber hübsch geraten.“',{ i:'es_dminz' })),W('💧','Das ist nur Wasser',E('„… Sie sind der erste Mensch, der das merkt.“ Ehrfürchtig verneigt sie sich.',{ t:60 }))] },
    raetsel:{ n:'Fragola Fuchs', k:'in_orolliweiss', h:'h_xstern', an:{ jacke:'in_jumhangstern' }, platz:'wald', b:'stellt Rätsel und kennt selbst nicht alle Antworten', x:'', tu() { const [f, r, ...x] = waehle(RAETSEL); frage('Fragola Fuchs', '„' + f + '“', mischen([r, ...x]).map(q => W('💭', q, q === r ? E('„Richtig! Wie hast du das gemacht?“ Sie schreibt sich die Lösung auf.', { t:55, b:'🦊' }) : E('„Vielleicht. Ich hatte ' + r + ' im Kopf.“ Ein Trostkeks wechselt den Besitzer.', { i:'keks', b:'🦊' })))); } },
    zwilling:{ n:'Hin und Her', k:'in_olangring', h:'h_xpropeller', an:{ struempfe:'in_tstrumpfringel' }, platz:'steg', b:'behauptet, zu zweit zu sein', x:'„Mein Zwilling steht direkt hinter mir. Kannst du ihn sehen?“', w:[W('👀','Ja, er winkt!',E('„Er winkt? Das macht er sonst nie!“ Tränen der Rührung. Und Taler.',{ t:45 })),W('🤨','Da ist niemand',E('„Dann ist er wieder schneller gewesen!“ Kopfschüttelnd geht es weiter. Eine Mütze bleibt liegen.',{ i:'h_xpropeller' })),W('🪞','Einen Spiegel holen',E('Endlich sehen sich die beiden wieder. Ein schöner Moment.',{ f:6 }))] },
    tauch:{ n:'Kapitänin Kork', k:'in_ooverall', h:'h_xtaucher', an:{ schuhe:'in_sflosse' }, platz:'strand', b:'kommt geradewegs aus dem Wasser', x:'„Da unten liegt etwas Glänzendes. Soll ich noch einmal hinunter? Es sind sehr nasse Meter.“', w:[W('🤿','Ja, bitte!',E('Blubb, blubb … Sie taucht mit einer Truhe auf. Darin: Taler und ein verlegener Krebs.',{ t:75 }),E('Es war nur ein Löffel. Aber ein sehr sauberer!',{ t:12 })),W('🍵','Erst mal aufwärmen',E('Sie trinkt Tee durch den Helm. Es dauert, aber es lohnt sich.',{ f:3, t:30 })),W('🐟','Die Fische grüßen',E('Sie richtet es aus. Am Abend springen drei Fische im Takt.',{ f:7 }))] },
    schnarch:{ n:'Otto Ohnmüd', k:'in_oschlafschaf', h:'h_xschlafm', an:{ tasche:'in_rkissen', schuhe:'in_spuschel' }, platz:'wiese', b:'verkauft ausgeschlafene Träume', x:'„Alles nur einmal geträumt! Welchen möchtest du?“', w:[W('🕊️','Den vom Fliegen',E('In der Nacht schwebst du über der Insel und siehst, wo jemand Taler verloren hat.',{ t:55 })),W('🍰','Den mit dem Kuchen',E('Du wachst mit Sahne am Kinn auf. Wie kommt die Torte neben das Bett?',{ i:'torte' })),W('🌀','Den ganz wirren',E('Alle auf der Insel träumen von Gurken mit Regenschirm. Am Morgen wird viel gelacht.',{ f:6, w:'Schirmgurke' }))] },
    maler:{ n:'Pina Pinsel', k:'in_omaler', h:'h_xbarettsenf', an:{ unten:'in_uschlag' }, platz:'see', b:'malt alles in der falschen Farbe', x:'„Welche Farbe hat für dich der Dienstag?“', w:[W('🟨','Gelb',E('„Genau! Butterbrotgelb!“ Das Bild ist noch feucht, aber es gehört dir.',{ i:'d_bild' })),W('🟦','Blau mit Punkten',E('„Endlich versteht mich jemand!“ Ihr tauscht Hüte und Taler.',{ t:40 })),W('⬜','Er ist durchsichtig',E('Sie starrt lange aufs Wasser. „Das muss ich malen.“ Es wird ein leeres Blatt, sehr teuer.',{ t:60 }))] },
    uhr:{ n:'Tillmann Tick', k:'in_oweste', h:'h_zyl', an:{ schmuck:'in_xuhrbunt', brille:'in_bmonokel' }, platz:'dorfplatz', b:'verschenkt übrig gebliebene Minuten', x:'„Ich habe noch fünf Minuten übrig. Wem soll ich sie geben?“', w:[W('🥞','Dem Frühstück',E('Heute dauert das Frühstück fünf Minuten länger. Es sind die besten.',{ f:7 })),W('🛌','Dem Mittagsschlaf',E('Fünf Minuten, die sich wie eine Stunde anfühlen. Alle wachen gleichzeitig auf.',{ f:7 })),W('💰','Ich tausche gegen Taler',E('„Zeit ist Geld“, seufzt er. „Leider kein besonders guter Kurs.“',{ t:35 }))] },
  };
  const RAETSEL = [['Ich bade jeden Tag in etwas anderem und komme abends doch nur in die Schublade.','Ein Kochlöffel','Eine Ente','Ein Bademeister'],['Ich zwinkere die ganze Nacht und bin trotzdem in niemanden verliebt.','Der Leuchtturm','Der Mond','Ein müder Hund'],['Jeder gibt mir die Hand, aber keiner fragt, wie es mir geht.','Die Türklinke','Der Bürgermeister','Der Kuchen'],['Ich habe einen langen Hals und weine über jede Blume.','Die Gießkanne','Ein Schwan','Ein Dichter'],['In mir wohnt jemand, der jede Stunde hinausschaut und nie spazieren geht.','Die Kuckucksuhr','Das Schneckenhaus','Der Ofen'],['Ich hänge den ganzen Tag herum, und alle lieben mich dafür.','Die Hängematte','Der Vorhang','Der Affe'],['Bei schönem Wetter stehe ich in der Ecke, bei schlechtem gehe ich aus.','Der Regenschirm','Der Besen','Die Lampe'],['Nachts höre ich die besten Ideen. Morgens verrate ich keine einzige.','Das Kissen','Die Eule','Der Wecker'],['Ich tanze nur, wenn mein Freund kräftig pustet.','Die Fahne','Die Suppe','Der Tanzbär'],['Ich habe immer das letzte Wort, aber nie ein eigenes.','Das Echo','Das Wörterbuch','Die Tante'],['Alle treten mich, und trotzdem begrüße ich jeden Besuch.','Die Fußmatte','Der Ball','Das Pedal'],['Man steckt mir Briefe in den Mund, und ich lese keinen davon.','Der Briefkasten','Die Ziege','Der Lehrer']];
  for (const n in GAST) Leben.ART['in_g_' + n] = () => { const f = GAST[n], l = zufallsLook(); l.unten = zufall(2); l.brille = 0; l.an = f.an; Aussehen.zufall(l, .5); if (f.an) l.an = { ...f.an }; const wer = { look:l, kleid:ALLES[f.k] ? f.k : null, hut:ALLES[f.h] ? f.h : null }, G = M3.mensch(wer), [x, z] = platz(f.platz, .45); return { G, mensch:true, x, z, text:'💬 ' + f.n + ' ansprechen', t:f.n + ' ist da: ' + f.b + '.', tu() { if (f.tu) return f.tu(); const [a, b] = dabei = mischen(S.leute).slice(0, 2); frage(f.n, f.x, f.w.map(q => ({ ...q, n:Texte.fuell(q.n, a, b || a) })), `<span style="display:inline-block;width:120px">${figur(wer, 'froh')}</span>`); } }; };
  Stil('.in_wahl{max-width:560px;margin:0 auto;grid-template-columns:repeat(auto-fit,minmax(140px,1fr))}');
  return { akt, szenen, SZENE, FUND, GAST, RAETSEL, platz, sicher, frage, W, E, arm, bein, sitz, anzahl:() => Object.keys(SZENE).length + Object.keys(FUND).length + Object.keys(GAST).length };
})();

/* ==================== WÜNSCHE ====================
   26 Wunscharten mit eigenem Ablauf (Typen in_…). Jede hat mehrere Umschreibungen; HILFE.in_… startet den Ablauf. */
(() => {
  const { T, V, TAU, misch, klemm, stufe, rausch, matt, saft, holz, kugel, walze, kiste, kegel, rohr, gruppe, viele, an, netz } = Inhalte, PI = Math.PI;
  const fertig = (k, gut, text, laune) => { if (!k || !person(k.id)) return TU.zu(); clearInterval(uhr); lauf = null; const taler = Math.round(10 + gut * 30), auf = k.wunsch ? erfuellt(k, taler, 18 + Math.round(gut * 20)) : false; auf ? Ton.stufe() : gut > .4 ? Ton.gut() : Ton.schlecht(); speichern(); TU.besuch(k.id, null, text + (taler ? ' +' + taler + ' 🪙' : ''), laune ?? (gut > .45 ? 'froh' : '')); };
  let lauf = null, uhr = 0; const f = (t, a, b) => Texte.fuell(t, a, b), bl = (titel, html, fest = true) => UI.blatt(titel, `<div class="mitte in_w">${html}</div>`, fest), kn = (tu, a, b, n, klein = '') => `<button class="ding" data-tu="${tu}" data-a="${a}"><span class="bild">${b}</span>${esc(n)}${klein ? `<small>${esc(klein)}</small>` : ''}</button>`, fig = (k, l = '', b = '') => `<span style="display:inline-block;width:120px">${figur(k, l, false, b)}</span>`, andere = k => S.leute.filter(o => o !== k), zurueck = k => `<p><button class="knopf hell" data-tu="besuch" data-a="${k.id}">Später</button></p>`;
  const neu = (typ, bild, knopf, t, start, hilfe, wann) => { const id = 'in_' + typ; WUNSCH[id] = { bild, knopf, t:k => { const i = streu(k.id + typ + Zeit.tag() + Math.floor(k.xp || 0)) % t.length, o = k.wunsch?.wer && person(k.wunsch.wer); return f(t[i], k, o).replaceAll('{x}', k.wunsch?.name || ''); }, neu:(k, w) => start ? start(k, w) : undefined }; HILFE[id] = (k, o) => { lauf = { k, o, id }; hilfe(k, o, k.wunsch); }; ARTEN[id] = wann || (() => true); }, ARTEN = {};
  TU.inWa = a => { const n = lauf; if (n?.antwort) n.antwort(a); };
  Haken.auf('wuensche', (k, l) => { const m = Object.keys(ARTEN).filter(t => ARTEN[t](k)); l.push(...mischen(m).slice(0, 3)); });
  Haken.auf('start', () => { clearInterval(uhr); lauf = null; });
  const wer = (k, w) => { const l = andere(k).filter(o => !bez(k, o).streit); if (!l.length) return false; w.wer = waehle(l).id; };
  /* 1 Frisur aussuchen */
  neu('frisur','💇','Beim Friseur beraten',['Ich brauche eine neue Frisur. Diese hier kennt mich schon zu gut.','Meine Haare machen, was sie wollen. Hilfst du mir, etwas Neues zu wollen?','Schnipp, schnapp! Such mir eine neue Frisur aus!','Ich möchte oben auf dem Kopf mal eine Überraschung.'], null, k => { const n = Aussehen.frisuren.length, l = mischen(Array.from({ length:n }, (_, i) => i + 1)).slice(0, 4); lauf.antwort = i => { const p = Aussehen.sauber(k.look.plus); if (i === 'ohne') return fertig(k, .3, 'Dann bleibt alles, wie es ist. Ich wollte nur mal gefragt werden.'); p.f = +i; p.fh = k.look.haare; k.look.plus = p; Insel.laeufer(); fertig(k, 1, waehle(['Oh! Bin das ich? Ich gefalle mir!','Mein Kopf fühlt sich drei Kilo fröhlicher an!','Jetzt muss ich nur noch jemanden treffen, der guckt!','Der Wind wird staunen!'])); }; bl('Neue Frisur für ' + esc(k.name), `<div class="gitter">${l.map(i => `<button class="ding" data-tu="inWa" data-a="${i}"><span style="display:block;height:112px">${figur({ look:{ ...k.look, plus:{ ...Aussehen.sauber(k.look.plus), f:i, fh:k.look.haare } }, kind:k.kind }, '', true).replace('class="figur"', 'class="figur" style="height:112px"')}</span>${Aussehen.frisuren[i - 1]}</button>`).join('')}</div><p><button class="knopf hell" data-tu="inWa" data-a="ohne">Alles so lassen</button></p>`); });
  /* 2 Passende Kleidung für einen Anlass */
  const ANLASS = [['Ich bin zum Tee eingeladen und will vornehm aussehen.','c'],['Heute will ich rennen, bis die Schuhe rauchen.','p'],['Ich möchte den ganzen Tag auf dem Sofa verbringen. Mit Stil.','g'],['Es soll regnen, sagt mein Knie.','r'],['Ich friere schon beim Drandenken.','w'],['Ich will, dass alle lachen, wenn sie mich sehen.','q'],['Ab an den Strand! Aber was zieht man da an?','h'],['Ich gehe in den Wald und will nicht auffallen. Nur den Pilzen.','n']];
  neu('anlass','👗','Etwas Passendes aussuchen',['Ich habe etwas vor, aber mein Schrank schweigt.','Was zieht man an, wenn man etwas Besonderes vorhat?','Du hast doch Geschmack. Leih ihn mir kurz!','Ich stehe seit einer Stunde vor dem Spiegel. Er hat auch keine Idee.'], null, k => { const [t, m] = waehle(ANLASS), alle = Object.keys(Kleider.slots).filter(s => s !== 'schmuck' && s !== 'struempfe').flatMap(s => Kleider.liste(s)).filter(i => i.st && !i.hz), r = waehle(alle.filter(i => i.st.includes(m))), l = mischen([r, ...mischen(alle.filter(i => !i.st.includes(m))).slice(0, 3)]); lauf.antwort = i => { const e = ALLES[i], gut = e.st.includes(m); if (gut) { if (!k.schrank.includes(i)) k.schrank.push(i); Kleider.zieh(k, i); Insel.laeufer(); } fertig(k, gut ? 1 : .2, gut ? 'Perfekt! Genau das habe ich gemeint. Das ziehe ich sofort an!' : 'Hm. Damit bleibe ich lieber im Haus. Aber nett, dass du es versucht hast.'); }; bl('Was passt?', `${fig(k)}<p style="font-size:19px">„${esc(t)}“</p><div class="gitter">${l.map(i => kn('inWa', i.id, UI.bild(i), i.name)).join('')}</div>`); });
  /* 3 Ein bestimmtes Gericht */
  neu('gericht','🍲','Bringen, was gewünscht ist',['In meinem Traum stand auf der Speisekarte nur eins: {x}!','Kochst du mir mein Traumessen? Es heißt „{x}“. Du darfst es auch kaufen. Ich merke es nicht.','Mein Bauch flüstert seit gestern nur ein Wort: {x}.','{x}! {x}! {x}! Entschuldigung, das kam von ganz unten.'], (k, w) => { const e = ALLES[waehle(Object.keys(Kueche.rezepte))]; w.ding = e.id; w.name = e.name; }, (k, o, w) => { const e = ALLES[w.ding]; if (!e) return fertig(k, .3, 'Ach, ich habe vergessen, was ich wollte.'); if (S.beutel[w.ding]) return TU.schenk(k.id + ':' + w.ding); const r = Kueche.rezepte[w.ding]; bl(k.name + ' wünscht sich: ' + e.name, `<div class="ding" style="width:170px;margin:auto"><span class="bild">${UI.bild(e)}</span>${esc(e.name)}<small>${esc(e.info || '')}</small></div>${r ? `<p>Dafür brauchst du: ${r.z.map(z => Kueche.zutaten[z].bild + ' ' + Kueche.zutaten[z].name).join(', ')}</p>` : ''}<div class="reihe"><button class="knopf wichtig" data-tu="inWkoch" data-a="${k.id}:${w.ding}">🍳 Selbst kochen</button><button class="knopf" data-tu="inWkauf" data-a="${k.id}:${w.ding}" ${S.perlen < Essen.preis(w.ding) ? 'disabled' : ''}>🛍️ Kaufen (${Essen.preis(w.ding)} 🪙)</button></div>${zurueck(k)}`); });
  TU.inWkoch = a => { const [id, i] = a.split(':'); TU.inKueche(id); TU.inKRezept(i); }; TU.inWkauf = a => { const [id, i] = a.split(':'), p = Essen.preis(i); if (S.perlen < p) return; geld(-p); geben(i); TU.schenk(id + ':' + i); };
  /* 4 Etwas mit einer Geschmacksrichtung */
  const RT = { s:'Süßes', l:'Salziges', u:'Saures', f:'Scharfes', b:'Bitteres', w:'Würziges', m:'Mildes', i:'Frisches' };
  neu('richtung','😋','Etwas Passendes geben',['Ich will etwas {x}! Jetzt sofort! Bitte!','Mein Mund hat sich etwas {x} bestellt.','Heute ist ein Tag für etwas {x}. Das sagt meine Zunge.','Hast du etwas {x} für mich? Ich träume schon mit offenem Mund.'], (k, w) => { const v = Essen.vorliebe(k), l = Object.keys(RT).filter(r => v[r] > -.5); w.ding = waehle(l.length ? l : ['s']); w.name = RT[w.ding]; }, (k, o, w) => { const l = Object.keys(S.beutel).map(i => ALLES[i]).filter(i => i?.art === 'essen' && i.gs?.includes(w.ding)); lauf.antwort = i => TU.schenk(k.id + ':' + i); bl('Etwas ' + RT[w.ding] + ' für ' + esc(k.name), (l.length ? `<div class="gitter">${l.map(i => kn('inWa', i.id, UI.bild(i), i.name, '× ' + S.beutel[i.id])).join('')}</div>` : '<p>Davon ist nichts im Beutel. Auf dem Markt kannst du nach Geschmack suchen.</p><button class="knopf" data-tu="ort" data-a="markt">Zum Inselmarkt</button>') + zurueck(k)); });
  Haken.auf('geschenk', (k, i, g) => { const w = k.wunsch; if (!w || i.art !== 'essen') return; const passt = w.typ === 'in_gericht' && w.ding === i.id || w.typ === 'in_richtung' && i.gs?.includes(w.ding); if (passt) setTimeout(() => { if (k.wunsch === w) { erfuellt(k, w.typ === 'in_gericht' ? 45 : 25, 30); UI.meldung(k.name + ': Genau das wollte ich!', '😋'); if (!$('#blatt').hidden && UI.offen === k.id) TU.besuch(k.id, null, 'Genau das wollte ich! Danke, danke, danke!', 'froh'); } }, 30); });
  /* 5 Verlorenes Ding auf der Insel suchen */
  const VERLOREN = [['Glücksknopf','🔘',() => gruppe(walze(.7, .7, .2, matt('e2574c')), ...[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].map(([x, z]) => walze(.08, .08, .22, matt('5a1f18'), x, 0, z, 10)))],['Haustürschlüssel','🔑',() => gruppe(Inhalte.reif(.35, .1, matt('e2b84a')), kiste(1, .14, .14, matt('e2b84a'), .8, 0, 0, .03), kiste(.14, .12, .4, matt('e2b84a'), 1.15, 0, .2, .02))],['Lieblingslöffel','🥄',() => gruppe(kugel(.35, matt('c8ced6'), -.5, 0, 0, 1.3, .3, 1), kiste(1.4, .1, .16, matt('c8ced6'), .5, .05, 0, .04))],['Notizbuch','📓',() => gruppe(kiste(1, .24, 1.3, matt('3f6a8a'), 0, 0, 0, .05), kiste(.94, .18, 1.26, matt('fbf8ee'), .06, 0, 0, .02))],['Teddybär','🧸',() => { const m = Naeh.tuch('fell', 'b8844a', '8a5a2c'); return gruppe(kugel(.5, m), kugel(.38, m, 0, .7, .05), ...[-1, 1].flatMap(s => [kugel(.14, m, s * .28, 1, 0), kugel(.2, m, s * .5, .1, .15), kugel(.22, m, s * .28, -.4, .3), kugel(.045, matt('222222'), s * .13, .77, .4)]), kugel(.12, matt('f0dcb8'), 0, .62, .38)); }],['Taschenuhr','⏱️',() => gruppe(walze(.6, .6, .18, matt('e2b84a')), walze(.5, .5, .2, matt('fbf8ee')), kiste(.05, .22, .35, matt('222222'), 0, 0, -.15, .01))]], SUCHORT = { dorfplatz:'auf dem Dorfplatz', strand:'am Strand', wiese:'auf der Wiese', wald:'im Wald', see:'am See', fest:'auf dem Festplatz', aussicht:'am Aussichtspunkt', hafen:'am Hafen' };
  let such = null; const suchWeg = () => { if (!such) return; such.marke?.remove(); M3.weg(such.G); such = null; };
  neu('suche','🔍','Suchen helfen',['Ich habe etwas verloren! Es heißt „{x}“ und ist mir sehr wichtig.','Hast du irgendwo „{x}“ gesehen? Ich hatte es eben noch. Gestern.','Hilfe! Ohne „{x}“ bin ich nur die Hälfte wert.','Ich war spazieren und jetzt fehlt mir „{x}“. Hilfst du mir suchen?'], (k, w) => { const i = zufall(VERLOREN.length); w.ding = i; w.name = VERLOREN[i][0]; w.ort = waehle(Object.keys(SUCHORT)); }, (k, o, w) => { const d = VERLOREN[w.ding] || VERLOREN[0]; bl('Wo ist es bloß?', `${fig(k, 'traurig')}<p style="font-size:19px">Gesucht: ${d[1]} <b>${d[0]}</b><br>„Zuletzt war ich ${SUCHORT[w.ort] || 'irgendwo'}.“</p><button class="knopf wichtig" data-tu="inWsuch" data-a="${k.id}">Losgehen und suchen</button>${zurueck(k)}`); }, () => !such);
  TU.inWsuch = id => { const k = person(id), w = k?.wunsch; if (w?.typ !== 'in_suche') return; suchWeg(); const X = Insel.x, [x, z] = Begebenheiten.platz(w.ort, .75), y = X.boden ? X.boden(x, z, 99) : X.hoehe(x, z), G = VERLOREN[w.ding][2](); G.position.set(x, y + .5, z); G.userData.klick = ['inWfund', id]; X.szene.add(G); such = { G, id, x, z, y, von:Date.now(), marke:null }; TU.zu(); UI.meldung('Such ' + SUCHORT[w.ort] + '. Klicke den Fund an oder lauf hin.', '🔍'); if (Leben.modus() === 'insel') Insel.blick(X.PLATZ?.[w.ort]?.[0] ?? x, X.PLATZ?.[w.ort]?.[1] ?? z, 95); };
  TU.inWfund = id => { const k = person(id); if (!such) return; suchWeg(); if (Leben.modus() !== 'insel') { if (k?.wunsch?.typ === 'in_suche') { erfuellt(k, 40, 35); UI.meldung('Gefunden! ' + k.name + ' tanzt vor Freude. +40 🪙', '🎉'); Ton.gut(); } return; } fertig(k, 1, waehle(['Da ist es ja! Ich lasse es nie wieder los. Also bis morgen.','Du hast es gefunden! Ich könnte dich dreimal umarmen!','Danke! Ich hatte schon einen Abschiedsbrief geschrieben.'])); };
  Haken.auf('bild', (dt, z) => { if (!such) return; const k = person(such.id); if (k?.wunsch?.typ !== 'in_suche') return suchWeg(); such.G.rotation.y = z * 1.4; such.G.position.y = such.y + .7 + Math.sin(z * 3) * .2; if (!such.marke && Date.now() - such.von > 25000) such.marke = Insel.x.marke(such.x, such.y + 3, such.z, '🔍', 'inWfund', such.id, 'ruf'); }); Haken.auf('aktionen', o => such && o.modus === 'ich' && o.d(such.x, such.z) < 4 ? { d:0, text:'🔍 ' + VERLOREN[person(such.id)?.wunsch?.ding || 0][0] + ' aufheben', tu:() => TU.inWfund(such.id) } : undefined);
  /* 6 Tanzschritte nachmachen */
  const SCHRITT = [['⬆️','Arme hoch'],['⬅️','Nach links'],['➡️','Nach rechts'],['🔄','Drehen']];
  neu('tanz','💃','Tanzschritte lernen',['Ich habe einen neuen Tanz erfunden! Lernst du ihn mit mir?','Meine Füße wollen etwas vorführen. Machst du mit?','Pass genau auf und tanz mir nach!','Der Boden hat Rhythmus. Komm, wir zeigen es ihm!'], null, k => { lauf.r = 0; lauf.folge = [zufall(4), zufall(4), zufall(4)]; const zeig = () => { const n = lauf; n.i = 0; n.zu = true; bl('Mach mir nach!', `${fig(k, 'froh', 'tanz')}<p id="inTz" style="font-size:64px;margin:0;height:90px">🎵</p><p>Runde ${n.r + 1} von 3</p><div class="reihe">${SCHRITT.map(([b, t], i) => `<button class="knopf hell" data-tu="inWa" data-a="${i}" aria-label="${t}" style="font-size:26px">${b}</button>`).join('')}</div>`); let j = 0; clearInterval(uhr); uhr = setInterval(() => { const e = $('#inTz'); if (!e || lauf !== n) return clearInterval(uhr); if (j < n.folge.length * 2) { const s = n.folge[j >> 1]; e.textContent = j % 2 ? '·' : SCHRITT[s][0]; if (!(j % 2)) Ton.piep([523, 392, 440, 659][s], 0, .18, 'triangle', .12); j++; } else { clearInterval(uhr); e.textContent = 'Du bist dran!'; e.style.fontSize = '30px'; n.zu = false; } }, 430); }; lauf.antwort = a => { const n = lauf; if (n.zu) return; const s = +a; Ton.piep([523, 392, 440, 659][s], 0, .18, 'triangle', .12); if (s !== n.folge[n.i]) return fertig(k, .15 + n.r * .25, 'Das war ein eigener Schritt! Auch schön. Fast noch schöner.'); if (++n.i === n.folge.length) { if (++n.r === 3) return fertig(k, 1, 'Wir sind ein Wahnsinnspaar! Also, tänzerisch gesehen.'); n.folge.push(zufall(4)); setTimeout(zeig, 500); } }; zeig(); });
  /* 7 Hütchenspiel */
  neu('huetchen','🎩','Aufpassen und raten',['Unter welchem Hut ist die Nuss? Ich bin blitzschnell!','Ich habe drei Hüte und eine Nuss. Und du hast keine Chance!','Willst du meinen besten Trick sehen? Nicht blinzeln!'], null, k => { bl('Wo ist die Nuss?', `<p>Schau genau hin!</p><div class="in_huete" id="inHu">${[0, 1, 2].map(i => `<button data-tu="inWa" data-a="${i}" style="left:${i * 33.3}%" aria-label="Hut ${i + 1}">🎩</button>`).join('')}<i id="inNuss" style="left:${33.3}%">🌰</i></div>`); const n = lauf, pos = [0, 1, 2]; n.nuss = 1; n.zu = true; let j = 0; clearInterval(uhr); setTimeout(() => { const e = $('#inNuss'); if (e) e.style.opacity = 0; uhr = setInterval(() => { const h = document.querySelectorAll('#inHu button'); if (!h.length || lauf !== n) return clearInterval(uhr); if (j++ > 7) { clearInterval(uhr); n.zu = false; return; } const [a, b] = mischen([0, 1, 2]); [pos[a], pos[b]] = [pos[b], pos[a]]; h[a].style.left = pos[a] * 33.3 + '%'; h[b].style.left = pos[b] * 33.3 + '%'; Ton.piep(500 + j * 30, 0, .05, 'sine', .05); }, 480); }, 1300); n.antwort = a => { if (n.zu) return; n.zu = true; const h = document.querySelectorAll('#inHu button'), e = $('#inNuss'), ok = +a === n.nuss; e.style.left = pos[n.nuss] * 33.3 + '%'; e.style.opacity = 1; h[+a].style.transform = 'translateY(-46px)'; setTimeout(() => fertig(k, ok ? 1 : .2, ok ? 'Unglaublich! Hast du Augen im Bauch?' : 'Hihi, reingefallen! Die Nuss war ganz woanders.'), 1300); }; });
  /* 8 Sternschnuppen oder Äpfel fangen */
  neu('fangen','🧺','Beim Fangen helfen',['Es fällt lauter Leckeres vom Baum! Hältst du den Korb?','Schnell, schnell! Da oben wackelt etwas!','Ich schüttle, du fängst. So machen Profis das!'], null, k => { bl('Fang auf!', `<p>Bewege den Korb. Zitronen lieber nicht! <b id="inFz">0</b> gefangen</p><canvas id="inFa" width="640" height="420" class="in_feld"></canvas>`); const c = $('#inFa'), x = c.getContext('2d'), n = lauf, D = ['🍎','🍐','🍒','🍋']; let kx = 320, l = [], z = 0, p = 0, t = 0, zuletzt = performance.now(); const setz = e => { const q = c.getBoundingClientRect(); kx = klemm((e.clientX - q.left) / q.width * 640, 40, 600); }; c.style.touchAction = 'none'; c.onpointermove = setz; c.onpointerdown = setz; const ta = e => { if (e.key === 'ArrowLeft') kx = klemm(kx - 40, 40, 600); if (e.key === 'ArrowRight') kx = klemm(kx + 40, 40, 600); }; addEventListener('keydown', ta); const bild = () => { if (!c.isConnected || lauf !== n) return removeEventListener('keydown', ta); const j = performance.now(), dt = Math.min(.05, (j - zuletzt) / 1000); zuletzt = j; t += dt; if ((z -= dt) < 0 && t < 18) { z = .55 - t * .012; l.push({ x:40 + zufall(560), y:-30, v:150 + t * 9, d:Math.random() < .24 ? 3 : zufall(3) }); } x.fillStyle = '#cdeaf6'; x.fillRect(0, 0, 640, 420); x.fillStyle = '#8fcf6a'; x.fillRect(0, 380, 640, 40); x.fillStyle = '#5a9a45'; for (let i = 0; i < 7; i++) { x.beginPath(); x.arc(i * 110, -6, 66, 0, 7); x.fill(); } x.textAlign = 'center'; x.font = '40px "Segoe UI Emoji"'; l = l.filter(o => { o.y += o.v * dt; x.fillText(D[o.d], o.x, o.y); if (o.y > 335 && o.y < 385 && Math.abs(o.x - kx) < 52) { p = Math.max(0, p + (o.d === 3 ? -2 : 1)); o.d === 3 ? Ton.schlecht() : Ton.piep(700 + p * 20, 0, .08, 'sine', .1); $('#inFz').textContent = p; return false; } return o.y < 430; }); x.font = '66px "Segoe UI Emoji"'; x.fillText('🧺', kx, 388); if (t > 20) { removeEventListener('keydown', ta); return fertig(k, klemm(p / 16), p > 11 ? 'So ein voller Korb! Wir machen Mus!' : p > 5 ? 'Gar nicht schlecht! Der Rest liegt eben auf der Wiese.' : 'Der Korb war wohl etwas schüchtern.'); } requestAnimationFrame(bild); }; bild(); });
  /* 9 Takt halten */
  const takt = (k, titel, text, bpm, schlaege, gute, schlechte) => { bl(titel, `${fig(k, titel.includes('Schlaf') ? 'schlaf' : 'froh')}<p>${text}</p><div class="in_takt"><i id="inTk"></i><b></b></div><p><button class="knopf wichtig" data-tu="inWa" data-a="x" style="font-size:24px">🥁 Jetzt!</button></p><p id="inTt" style="min-height:26px"></p>`); const n = lauf, T0 = 60000 / bpm, von = performance.now() + 900; let i = 0, p = 0; const getan = new Set(); n.antwort = () => { const j = Math.round((performance.now() - von) / T0), d = Math.abs(performance.now() - von - j * T0) / T0; if (j < 0 || getan.has(j)) return; getan.add(j); const q = d < .13 ? 1 : d < .25 ? .6 : 0; p += q; const e = $('#inTt'); if (e) e.textContent = q === 1 ? 'Genau im Takt!' : q ? 'Fast!' : 'Zu ' + (performance.now() - von < j * T0 ? 'früh' : 'spät') + '!'; Ton.piep(q ? 330 : 180, 0, .1, 'triangle', .14); }; const bild = () => { const e = $('#inTk'); if (!e || lauf !== n) return; const u = (performance.now() - von) / T0; e.style.left = 50 + Math.sin((u + .5) * PI) * 46 + '%'; if (Math.floor(u) !== i && u > 0) { i = Math.floor(u); Ton.piep(i % 4 ? 440 : 660, 0, .05, 'sine', .05); } if (u > schlaege + .6) return fertig(k, klemm(p / schlaege), p / schlaege > .6 ? gute : schlechte); requestAnimationFrame(bild); }; bild(); };
  neu('trommel','🥁','Den Takt halten',['Ich spiele die Flöte, du haust auf den Topf. Bereit?','Mir fehlt jemand, der den Takt hält. Meiner ist mir weggelaufen.','Wir gründen eine Band! Du bist das Bumm!'], null, k => takt(k, 'Topfkonzert', 'Drücke, wenn der Punkt in der Mitte ist.', 84, 14, 'Das war Musik! Ich habe Gänsehaut bis in die Socken!', 'Das war … sehr frei. Nennen wir es moderne Kunst.'));
  neu('wiegen','🎶','In den Schlaf wiegen',['Ich kann nicht einschlafen. Wiegst du die Hängematte?','Meine Augen sind müde, aber der Rest will feiern. Hilfst du?','Schaukelst du mich ein bisschen? Ganz gleichmäßig, bitte.'], null, k => takt(k, 'Schlafschaukel', 'Schubse sanft, immer wenn die Matte in der Mitte ist.', 44, 9, 'Chrrr … so schön … noch fünf Jahre …', 'Huch! Jetzt bin ich wacher als vorher. Aber es war lustig.'), () => { const h = Zeit.jetzt().getHours(); return h > 19 || h < 8; });
  /* 11 Porträt malen */
  neu('malen','🎨','Ein Porträt malen',['Malst du mich? Ich halte still. So still ich eben kann.','Ich möchte einmal als Kunstwerk an der Wand hängen.','Nimm den Pinsel! Und bitte meine schöne Seite. Sie ist hinten.'], null, k => { const F = ['#26323f','#d9502f','#f2c53d','#3f8fe0','#6fae3f','#f0b98a','#8a5a34','#ffffff']; let far = F[0], st = 0; const benutzt = new Set(); bl('Male ' + esc(k.name), `<div class="reihe" style="align-items:flex-start;flex-wrap:nowrap;justify-content:center">${fig(k, 'froh')}<canvas id="inMa" width="360" height="360" class="in_feld" style="max-width:min(360px,58vw)"></canvas></div><div class="farben" style="justify-content:center;margin:12px 0">${F.map((c, i) => `<button data-tu="inWa" data-a="${i}" style="background:${c}" aria-label="Farbe ${i + 1}"></button>`).join('')}</div><button class="knopf wichtig" data-tu="inWa" data-a="fertig">Fertig!</button>`); const c = $('#inMa'), x = c.getContext('2d'); x.fillStyle = '#fffaf0'; x.fillRect(0, 0, 360, 360); x.lineCap = x.lineJoin = 'round'; c.style.touchAction = 'none'; let alt = null; const p = e => { const q = c.getBoundingClientRect(); return [(e.clientX - q.left) / q.width * 360, (e.clientY - q.top) / q.height * 360]; }; c.onpointerdown = e => { try { c.setPointerCapture(e.pointerId); } catch {} alt = p(e); x.fillStyle = far; x.beginPath(); x.arc(...alt, 6, 0, 7); x.fill(); }; c.onpointermove = e => { if (!alt) return; const q = p(e); x.strokeStyle = far; x.lineWidth = 12; x.beginPath(); x.moveTo(...alt); x.lineTo(...q); x.stroke(); st += Math.hypot(q[0] - alt[0], q[1] - alt[1]); benutzt.add(far); alt = q; }; c.onpointerup = c.onpointercancel = () => alt = null; lauf.antwort = a => { if (a !== 'fertig') { far = F[+a]; document.querySelectorAll('.in_w .farben button').forEach((b, i) => b.classList.toggle('an', i === +a)); return; } if (st < 60) return UI.meldung('Da ist ja noch gar nichts drauf!', '🎨'); const g = klemm(st / 1800 * .6 + benutzt.size * .12); fertig(k, g, benutzt.size > 3 ? 'So bunt bin ich? Das hänge ich über mein Bett!' : st > 1500 ? 'Jede Linie bin ich! Besonders die krumme da.' : 'Ein Meisterwerk der Sparsamkeit! Ich erkenne mein Ohr. Oder ist das der Baum?'); }; });
  /* 12 Geschichte zusammensetzen */
  const GES = [['Es war einmal …',['[ein nom+ tier] mit einem Koffer','[ein nom+ ding] mit Sprachtalent','eine Köchin ohne Löffel','ein König, der lieber Gurken zählte']],['Da passierte es:',['Der Mond fiel in den Brunnen','Alle Schuhe liefen allein los','Es regnete Suppe','[ein nom ding] war plötzlich weg']],['Und am Ende …',['heirateten zwei Wolken','gab es Pfannkuchen für alle','war es doch nur der Wind','schliefen alle ein, sogar der Drache']]];
  neu('geschichte','📖','Eine Geschichte erzählen',['Erzählst du mir eine Geschichte? Mit Anfang, bitte.','Ich möchte etwas hören, das nie passiert ist!','Eine Geschichte! Und wehe, sie ist zu kurz!'], null, k => { lauf.teile = []; const runde = () => { const [t, l] = GES[lauf.teile.length]; lauf.l = l.map(x => { const s = f(x, k); return lauf.teile.length === 1 ? s : s[0].toLowerCase() + s.slice(1); }); bl('Eine Geschichte für ' + esc(k.name), `${fig(k)}<p style="font-size:19px"><b>${t}</b></p><div class="gitter">${lauf.l.map((x, i) => kn('inWa', i, ['🐉','🎩','🥄','👑'][i], x)).join('')}</div>`); }; lauf.antwort = i => { lauf.teile.push(lauf.l[+i]); if (lauf.teile.length < 3) return runde(); const [a, b, c] = lauf.teile; fertig(k, .7 + Math.random() * .3, `Es war einmal ${a}. ${b[0].toUpperCase() + b.slice(1)}. Und am Ende ${c}. … Wie schön! Noch mal von vorn!`); }; runde(); });
  /* 13 Rat geben */
  const RAT = [['Mein Nachbar singt nachts. Was soll ich tun?',['Mitsingen','quatsch',4],['Freundlich fragen','mut',2],['Ohrstöpsel basteln','ordnung',4]],['Ich habe zwei Einladungen am selben Abend!',['Zu beiden rennen','tempo',4],['Zu Hause bleiben','tempo',0],['Eine Liste machen','ordnung',4]],['Ich habe aus Versehen eine Vase zerbrochen.',['Sofort beichten','mut',4],['Scherben zu Kunst kleben','quatsch',4],['Sauber wegräumen','ordnung',4]],['Soll ich vom hohen Stein ins Wasser springen?',['Unbedingt!','mut',4],['Erst die Zehen eintauchen','mut',0],['Lieber ein Eis essen','tempo',0]],['Jemand hat meinen Witz nicht verstanden.',['Lauter erzählen','mut',4],['Einen neuen erfinden','quatsch',4],['Ihn sachlich erklären','quatsch',0]],['Mein Zimmer ist ein einziges Durcheinander.',['Alles sortieren','ordnung',4],['Ein Tuch darüberlegen','ordnung',0],['Es als Kunstwerk eröffnen','quatsch',4]]];
  neu('rat','💡','Einen guten Rat geben',['Ich muss mich entscheiden und mein Bauch sagt nur: Hunger. Was meinst du?','Du bist doch klug. Oder jedenfalls hier. Hilfst du mir?','Ich brauche einen Rat. Aber einen, der zu mir passt!'], null, k => { const [t, ...l] = waehle(RAT); lauf.antwort = i => { const [, w, z] = l[+i], d = Math.abs(k.wesen[w] - z); fertig(k, d < 2 ? 1 : d < 3 ? .5 : .15, d < 2 ? 'Das passt zu mir! Genau so mache ich es.' : d < 3 ? 'Hm. Könnte klappen. Ich schlafe eine Nacht darüber.' : 'Ich? Niemals! Aber danke fürs Mitdenken.'); }; bl(esc(k.name) + ' braucht Rat', `${fig(k)}<p style="font-size:19px">„${esc(t)}“</p><p><small>${typVon(k)} · Welcher Rat passt?</small></p><div class="gitter">${l.map((x, i) => kn('inWa', i, ['💬','🤔','🌟'][i], x[0])).join('')}</div>`); });
  /* 14 Brief schreiben */
  const BRIEF = [['Hallo {b},','Du wunderbares Wesen,','An die Person mit den schönsten Knien,'],['ich denke oft an [ein akk ding]. Und an dich.','weißt du noch, als wir [tun] wollten?','ohne dich ist die Insel nur halb so rund.'],['Komm bald vorbei! Es gibt Kuchen.','Dein größter Fan ohne Mütze','Bitte nicht aufessen, das ist ein Brief.']];
  neu('brief','✉️','Beim Schreiben helfen',['Ich möchte {b} einen Brief schreiben, aber mein Stift ist schüchtern.','Hilfst du mir bei einem Brief an {b}? Ich habe schon das Papier!','Wie fängt man einen Brief an {b} an? Und wie hört man wieder auf?'], wer, (k, o) => { lauf.teile = []; const runde = () => { lauf.l = BRIEF[lauf.teile.length].map(x => f(x, k, o)); bl('Brief an ' + esc(o.name), `<div class="in_brief">${lauf.teile.map(esc).join('<br>') || '…'}</div><div class="gitter" style="grid-template-columns:1fr">${lauf.l.map((x, i) => `<button class="knopf hell" data-tu="inWa" data-a="${i}">${esc(x)}</button>`).join('')}</div>`); }; lauf.antwort = i => { lauf.teile.push(lauf.l[+i]); if (lauf.teile.length < 3) return runde(); const z = bez(k, o); z.w = Math.min(100, z.w + 9); erleben(o, 8, 12); fertig(k, .9, o.name + ' hat zurückgeschrieben: „Dreimal gelesen, zweimal gelacht, einmal geschnieft!“'); }; runde(); }, k => andere(k).length > 0);
  /* 15 Kompliment überbringen */
  neu('lob','🌷','Ein Kompliment überbringen',['Kannst du {b} etwas Nettes von mir sagen? Ich werde sonst rot.','Ich finde {b} toll! Sag das bitte weiter. Aber unauffällig!','{b} hat heute ein Kompliment verdient. Hilfst du mir beim Aussuchen?'], wer, (k, o) => { const l = Array.from({ length:3 }, () => Texte.kompliment(k, o)); lauf.antwort = i => { const w = +i, z = bez(k, o), gut = streu(o.id + l[w]) % 10 < 8; z.w = Math.min(100, z.w + (gut ? 12 : 4)); if (gut && darfLieben(k, o)) z.v = Math.min(100, z.v + 6); erleben(o, 10, gut ? 16 : 5); fertig(k, gut ? 1 : .4, gut ? `Und? Was hat ${o.name} gesagt? … Wirklich? Hihihi!` : `${o.name} hat nur „Aha“ gesagt? Na ja. Das war bestimmt ein gerührtes Aha.`); }; bl('Was sagen wir ' + esc(o.name) + '?', `<div class="reihe">${fig(k)}${fig(o)}</div>${l.map((x, i) => `<p><button class="knopf hell" data-tu="inWa" data-a="${i}">„${esc(x)}“</button></p>`).join('')}`); }, k => andere(k).length > 0);
  /* 16 Rätsel lösen */
  neu('raetsel','🧩','Mitraten',['Ich habe ein Rätsel und keine Ahnung! Hilfst du mir?','Mir wurde etwas gefragt, und jetzt juckt mein Gehirn.','Wetten, dass du das nicht errätst? Ich nämlich auch nicht.'], null, k => { const [q, r, ...x] = waehle(Begebenheiten.RAETSEL), l = mischen([r, ...x]); lauf.antwort = i => { const ok = l[+i] === r; fertig(k, ok ? 1 : .2, ok ? r + '! Natürlich! Jetzt kann ich wieder schlafen.' : 'Hm, das passt nicht ganz. Ach, es ist: ' + r + '! Darauf muss man erst mal kommen.'); }; bl('Rätsel', `${fig(k)}<p style="font-size:20px">„${esc(q)}“</p><div class="reihe">${l.map((t, i) => `<button class="knopf" data-tu="inWa" data-a="${i}">${esc(t)}</button>`).join('')}</div>`); });
  /* 17 Murmeln schätzen */
  neu('schaetzen','🫙','Murmeln schätzen',['Wie viele Murmeln sind in meinem Glas? Ich habe mich dreimal verzählt.','Schätz mal! Ich sage auch nicht, ob ich es selbst weiß.','In meinem Glas wohnt eine geheime Zahl. Errätst du sie?'], null, k => { const n = 14 + zufall(40); bl('Wie viele Murmeln?', `<canvas id="inGl" width="420" height="420" class="in_feld" style="max-width:320px"></canvas><p><input type="range" id="inSr" min="5" max="70" value="30" style="width:min(320px,80%)"> <b id="inSz" style="font-size:24px">30</b></p><button class="knopf wichtig" data-tu="inWa" data-a="x">Das ist meine Zahl</button>`); const G = gruppe(), l = []; for (let i = 0; i < n; i++) { const e = Math.floor(i / 8), a = i * 2.4, r = Math.sqrt((i % 8 + .5) / 8) * .92; l.push([Math.cos(a) * r, .24 + e * .36, Math.sin(a) * r, 1, 0, 0, 0, ['e2574c','3f8fe0','f2c53d','6fae3f','8059b8','f06a90'][i % 6]]); } G.add(viele(new T.SphereGeometry(.22, 16, 12), saft('ffffff'), l), Inhalte.dreh([[0,0],[1.2,0],[1.25,.1],[1.25,3],[.95,3.35],[.95,3.6]], Inhalte.klar('d8f0fa', .22), 40), walze(1, 1, .25, holz('b8844a'), 0, 3.7, 0)); Atelier.szene({ c:$('#inGl'), gruppe:G, eigen:true, vor(z) { G.rotation.y = z * .3; }, raum(ka, li) { ka.position.set(0, 3.6, 11.4); ka.lookAt(0, 1.9, 0); li.position.set(-5, 10, 8); }, ende:() => M3.weg(G) }); $('#inSr').oninput = e => { $('#inSz').textContent = e.target.value; }; lauf.antwort = () => { const d = Math.abs(+$('#inSr').value - n); fertig(k, d < 2 ? 1 : klemm(.95 - d * .05), d === 0 ? 'Exakt! ' + n + ' Murmeln! Bist du eine Murmel?' : d < 6 ? 'Es sind ' + n + '. Das war richtig nah dran!' : 'Es sind ' + n + '. Aber deine Zahl war auch hübsch.'); }; });
  /* 18 Namen geben */
  const NAMLOS = ['Kaktus','Kieselstein','Schatten','Staubwedel','Schnupfen','Regenschirm','Sonnenhut'];
  neu('name','🏷️','Einen Namen ausdenken',['Mein {x} hat noch keinen Namen! So geht das nicht weiter.','Ich rufe immer „He, du!“ zu meinem Freund, dem Gegenstand. Es ist ein {x}. Wie soll er heißen?','Jedes Ding braucht einen Namen. Auch mein {x}.'], (k, w) => { w.name = waehle(NAMLOS); }, (k, o, w) => { bl('Wie soll er heißen?', `${fig(k)}<p>Gesucht: ein Name für <b>${esc(w.name)}</b></p><input type="text" id="inNa" maxlength="18" style="max-width:280px;text-align:center" placeholder="zum Beispiel Hubert"><p><button class="knopf wichtig" data-tu="inWa" data-a="x">So soll es sein</button></p>`); $('#inNa').focus(); lauf.antwort = () => { const t = $('#inNa').value.replace(/\s+/g, ' ').trim().slice(0, 18); if (!t) return UI.meldung('Ganz ohne Name geht es nicht.', '🏷️'); if (!S.worte.includes(t)) { S.worte.push(t); if (S.worte.length > 40) S.worte.shift(); } fertig(k, .9, `„${t}“! Er hat genickt! Mein ${w.name} heißt jetzt ${t} und das erzähle ich allen!`); }; });
  /* 19 Knöpfe ordnen */
  neu('ordnen','🔘','Sortieren helfen',['Meine Knöpfe sind durcheinander! Vom kleinsten zum größten, bitte!','Ich kann nicht denken, solange hier alles kreuz und quer liegt.','Hilfst du mir beim Sortieren? Es beruhigt ungemein.'], null, k => { const g = mischen([26, 36, 46, 56, 66, 78]), n = lauf; n.w = []; n.von = performance.now(); n.f = 0; const F = ['#e2574c','#3f8fe0','#f2c53d','#6fae3f','#8059b8','#f06a90']; bl('Vom kleinsten zum größten!', `<div class="reihe" style="min-height:120px;gap:18px">${g.map((s, i) => `<button class="in_knopf" data-tu="inWa" data-a="${i}" style="width:${s}px;height:${s}px;background:${F[i]}" aria-label="Knopf ${i + 1}">⁘</button>`).join('')}</div>`); const r = [...g].sort((a, b) => a - b); n.antwort = i => { const s = g[+i]; if (n.w.includes(s)) return; if (s !== r[n.w.length]) { n.f++; Ton.schlecht(); return; } n.w.push(s); document.querySelectorAll('.in_knopf')[+i].style.opacity = .25; Ton.piep(400 + n.w.length * 80, 0, .1, 'sine', .1); if (n.w.length === g.length) { const z = (performance.now() - n.von) / 1000; fertig(k, klemm(1.1 - n.f * .15 - Math.max(0, z - 6) * .03), n.f ? 'Fast ohne Umwege! Jetzt kann ich wieder atmen.' : 'Ordentlich, schnell, wunderschön! Ich bin gerührt.'); } }; }, k => k.wesen.ordnung > 1);
  /* 20 Schneckenrennen */
  neu('rennen','🐌','Auf eine Schnecke tippen',['Heute ist großes Schneckenrennen! Auf wen tippst du?','Vier Schnecken, ein Ziel, sehr viel Zeit. Rat mal, wer gewinnt!','Komm schnell, das Rennen ist gleich in einer Stunde vorbei!'], null, k => { const N = ['Blitz','Sause','Turbine','Gemach']; lauf.antwort = i => { const n = lauf; n.tipp = +i; n.antwort = null; bl('Los geht es!', `<p>Du feuerst <b>${N[n.tipp]}</b> an!</p><canvas id="inRe" width="760" height="330" class="in_feld"></canvas>`); const c = $('#inRe'), x = c.getContext('2d'), p = [0, 0, 0, 0], v = N.map(() => .8 + Math.random() * .5); let zl = performance.now(), ende = 0; const bild = () => { if (!c.isConnected || lauf !== n) return; const j = performance.now(), dt = Math.min(.05, (j - zl) / 1000); zl = j; x.fillStyle = '#9fd67a'; x.fillRect(0, 0, 760, 330); for (let q = 0; q < 4; q++) { x.fillStyle = q % 2 ? '#e8cf9a' : '#f0dcb0'; x.fillRect(0, 14 + q * 77, 760, 70); if (!ende) { p[q] += dt * v[q] * (50 + Math.sin(j / 380 + q * 9) * 42 + Math.random() * 30); if (p[q] > 630) { ende = j; n.sieger = q; } } x.save(); x.translate(70 + p[q], 62 + q * 77); x.scale(-1, 1); x.font = '46px "Segoe UI Emoji"'; x.textAlign = 'center'; x.fillText('🐌', 0, Math.sin(j / 200 + q) * 2); x.restore(); x.fillStyle = q === n.tipp ? '#d9502f' : '#26323f'; x.font = '700 15px sans-serif'; x.fillText(N[q], 12, 32 + q * 77); } for (let q = 0; q < 26; q++) { x.fillStyle = q % 2 ? '#222' : '#fff'; x.fillRect(716, q * 13, 13, 13); } if (ende && j - ende > 1500) { const ok = n.sieger === n.tipp; return fertig(k, ok ? 1 : .35, ok ? N[n.tipp] + ' hat gewonnen! Du hast ein Auge für Schnecken!' : N[n.sieger] + ' war schneller. Na ja. Schneller ist ein großes Wort.'); } requestAnimationFrame(bild); }; bild(); }; bl('Schneckenrennen', `${fig(k, 'froh')}<div class="gitter">${N.map((t, i) => kn('inWa', i, '🐌', t, ['schläft noch halb','hat gut gefrühstückt','glänzt verdächtig','kennt die Strecke'][i])).join('')}</div>`); });
  /* 21 Stein hüpfen lassen */
  neu('stein','🪨','Steine hüpfen lassen',['Wetten, mein Stein hüpft weiter als deiner?','Kannst du Steine übers Wasser springen lassen? Zeig mal!','Ich habe den flachsten Stein der Insel gefunden. Du darfst werfen!'], null, k => { bl('Steine hüpfen lassen', `${fig(k, 'froh')}<p>Stoppe den Zeiger so nah wie möglich an der Mitte.</p><div class="in_mess" style="display:block;position:relative;left:0;right:0;margin:20px auto;max-width:460px"><i style="left:42%;width:16%"></i><b id="inSt"></b></div><button class="knopf wichtig" data-tu="inWa" data-a="x">Werfen!</button><p id="inSp" style="font-size:30px;min-height:44px"></p>`); const n = lauf, von = performance.now(); let u = 0; const bild = () => { const e = $('#inSt'); if (!e || lauf !== n || n.zu) return; u = (Math.sin((performance.now() - von) / 330) + 1) / 2; e.style.left = u * 100 + '%'; requestAnimationFrame(bild); }; bild(); n.antwort = () => { if (n.zu) return; n.zu = true; const h = Math.max(1, Math.round(12 - Math.abs(u - .5) * 26)); let i = 0; uhr = setInterval(() => { const e = $('#inSp'); if (!e) return clearInterval(uhr); if (i++ < h) { e.textContent += '〰️'; Ton.piep(700 - i * 30, 0, .06, 'sine', .1); } else { clearInterval(uhr); fertig(k, klemm(h / 11), h + (h === 1 ? ' Hüpfer! ' : ' Hüpfer! ') + (h > 8 ? 'Der Stein ist vermutlich schon am Festland!' : h > 4 ? 'Ein eleganter Bogen!' : 'Plumps ist auch ein schönes Geräusch.')); } }, 190); }; });
  /* 22 Gäste einladen */
  neu('runde','🫖','Gäste aussuchen',['Ich möchte eine Teerunde geben. Wen lade ich ein?','Zwei Stühle sind frei! Wer passt gut an meinen Tisch?','Hilf mir bei der Gästeliste. Es sollen sich alle vertragen!'], null, k => { const l = mischen(andere(k)).slice(0, 6), n = lauf; n.w = []; const mal = () => bl('Teerunde bei ' + esc(k.name), `<p>Wähle zwei Gäste, die gut zusammenpassen.</p><div class="gitter">${l.map(o => `<button class="ding person ${n.w.includes(o.id) ? 'an' : ''}" data-tu="inWa" data-a="${o.id}">${figur(o)}${esc(o.name)}<small>${typVon(o)}</small></button>`).join('')}</div><p><button class="knopf wichtig" data-tu="inWa" data-a="los" ${n.w.length === 2 ? '' : 'disabled'}>Einladen!</button></p>`); n.antwort = a => { if (a !== 'los') { n.w = n.w.includes(a) ? n.w.filter(x => x !== a) : [...n.w, a].slice(-2); return mal(); } const [p, q] = n.w.map(person), z = bez(p, q), g = z.streit ? .1 : klemm((passt(p, q) + passt(k, p) + passt(k, q)) / 240); for (const [x, y] of [[k, p], [k, q], [p, q]]) if (!bez(x, y).streit) bez(x, y).w = Math.min(100, bez(x, y).w + Math.round(g * 9)); erleben(p, 8, g * 14); erleben(q, 8, g * 14); fertig(k, g, z.streit ? `Oh je. ${p.name} und ${q.name} haben sich die ganze Zeit mit Zuckerstücken beworfen.` : g > .65 ? `Wir haben gelacht, bis der Tee kalt war. ${p.name} und ${q.name} kommen wieder!` : 'Es war höflich. Sehr höflich. Man hörte die Löffel.'); }; mal(); }, k => andere(k).length > 2);
  /* 23 Gesichter nachmachen */
  const LAUN = { froh:'fröhlich', traurig:'traurig', wut:'wütend', verliebt:'verliebt', schlaf:'schläfrig' };
  neu('spiegel','🪞','Gefühle erraten',['Ich übe Gesichter! Errätst du, was ich gerade fühle?','Schau mich an! Was für ein Gesicht ist das?','Mein Spiegel sagt nichts. Sag du mir, wie ich gucke!'], null, k => { const n = lauf, l = mischen(Object.keys(LAUN)).slice(0, 4); n.r = 0; n.p = 0; const mal = () => { n.t = performance.now(); bl('Was fühle ich?', `<span style="display:inline-block;width:210px" id="inGe">${figur(k, l[n.r], true)}</span><div class="reihe">${Object.entries(LAUN).map(([a, t]) => `<button class="knopf hell" data-tu="inWa" data-a="${a}">${t}</button>`).join('')}</div>`); }; n.antwort = a => { if (a === l[n.r]) { n.p += performance.now() - n.t < 3500 ? 1 : .8; Ton.gut(); } else Ton.schlecht(); if (++n.r < 4) mal(); else fertig(k, n.p / 4, n.p > 3 ? 'Du liest in mir wie in einem Bilderbuch!' : n.p > 1.5 ? 'Meistens richtig! Mein Gesicht ist auch wirklich schwierig.' : 'Ich glaube, ich muss mehr üben. Oder du eine Brille putzen.'); }; mal(); });
  /* 24 Umarmung */
  neu('drueck','🤗','Umarmen',['Ich brauche eine Umarmung. Eine von den langen.','Kannst du mich mal drücken? Aber richtig, nicht so wie eine Tür.','Heute ist ein Umarmtag. Kommst du her?'], null, k => { bl('Umarmung', `${fig(k, 'traurig')}<p>Halte den Knopf gedrückt und lass los, wenn der Balken voll ist. Nicht zu fest!</p><div class="balken" style="max-width:360px;margin:12px auto"><i id="inUm" style="width:0;transition:none"></i></div><button class="knopf wichtig" id="inUk" style="font-size:22px">🤗 Drücken</button>`); const n = lauf, b = $('#inUk'); let von = 0; const bild = () => { const e = $('#inUm'); if (!e || lauf !== n) return; if (von) { const u = (performance.now() - von) / 2600; e.style.width = Math.min(100, u * 100) + '%'; e.style.background = u > 1.15 ? 'var(--rot)' : u > .85 ? '#6fb98f' : ''; } requestAnimationFrame(bild); }; const an = e => { e.preventDefault(); if (!von) von = performance.now(); }, aus = () => { if (!von || lauf !== n) return; const u = (performance.now() - von) / 2600; von = 0; if (u < .15) return; fertig(k, u > .85 && u < 1.2 ? 1 : u >= 1.2 ? .5 : .6, u >= 1.2 ? 'Uff! Meine Rippen sagen auch Danke!' : u > .85 ? 'Hach. Genau die richtige Länge. Jetzt ist alles wieder weich.' : 'Das war kurz. Aber herzlich!', u > .5 ? 'froh' : ''); }; b.onpointerdown = an; b.onpointerup = b.onpointerleave = aus; b.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) an(e); }; b.onkeyup = aus; bild(); }, k => k.freude < 70);
  /* 25 Lieblingsplatz zeigen */
  neu('ausflug','🚶','Zusammen losgehen',['Ich möchte dir einen Platz zeigen! Kommst du mit?','Lass uns irgendwohin gehen, wo man weit gucken kann.','Mir fällt die Decke auf den Kopf. Gehen wir raus?'], (k, w) => { w.ort = waehle(Object.keys(SUCHORT)); }, (k, o, w) => { const l = mischen(Object.keys(SUCHORT).filter(x => x !== w.ort)).slice(0, 2).concat(w.ort), T1 = { dorfplatz:'wo die meisten Füße vorbeikommen', strand:'wo der Boden zwischen den Zehen wohnt', wiese:'wo die Hummeln ihre Termine haben', wald:'wo es nach Pilzen und Geheimnis riecht', see:'wo das Wasser stehen bleibt und guckt', fest:'wo noch Konfetti vom letzten Mal liegt', aussicht:'wo man das Ende vom Himmel sieht', hafen:'wo die Seile knarren' }; lauf.antwort = a => { const ok = a === w.ort, X = Insel.x, g = X.gaeste[k.id], p = X.PLATZ?.[a]; if (ok && p && g && Leben.modus() === 'insel') { k.wunsch = null; Haken.los('erfuellt', k, { typ:'in_ausflug' }); geld(35); erleben(k, 30, 22); speichern(); TU.zu(); const [x, z] = Begebenheiten.platz(a, .4); g.weg = X.route ? X.route([g.x, g.z], [x, z]) : g.weg; g.v = 9 + g.weg.length / 8; g.mit = g; g.vor = null; g.an = () => { g.an = null; g.blick = { x, z:z + 9 }; X.blase(g, waehle(['Hier! Ist das nicht schön?','Atme mal ein. Riechst du das?','Das ist mein Platz. Jetzt auch deiner.'])); Ton.sprich(k, 'Hier! Ist das nicht schön?'); setTimeout(() => { g.mit = g.blick = null; g.frei = Date.now() + 4000; }, 6000); }; Insel.blick(p[0], p[1], 90); UI.meldung(k.name + ' läuft voraus. +35 🪙', '🚶'); return; } fertig(k, ok ? 1 : .25, ok ? 'Ja, genau dahin! War das schön! Meine Schuhe sind voller Glück und Sand.' : 'Da wollte ich eigentlich nicht hin. Aber der Weg war nett.'); }; bl('Wohin geht es?', `${fig(k, 'froh')}<p style="font-size:19px">„Dahin, ${T1[w.ort] || 'wo es schön ist'}!“</p><div class="reihe">${mischen(l).map(x => `<button class="knopf" data-tu="inWa" data-a="${x}">${{ dorfplatz:'Dorfplatz', strand:'Strand', wiese:'Wiese', wald:'Wald', see:'See', fest:'Festplatz', aussicht:'Aussicht', hafen:'Hafen' }[x]}</button>`).join('')}</div>`); });
  /* 26 Witze-Wettstreit */
  neu('witz','🤣','Einen Witz erzählen',['Bring mich zum Lachen! Ich wette, du schaffst es nicht.','Ich habe heute noch gar nicht gelacht. Das muss sich ändern!','Kennst du einen Witz? Einen, bei dem Milch aus der Nase kommt?'], null, k => { const l = Array.from({ length:3 }, () => Texte.witz(null)); lauf.antwort = i => { const [q, p] = l[+i], g = klemm(.35 + k.wesen.quatsch * .13 + (streu(k.id + q) % 40) / 100); bl('Pointe!', `<p style="font-size:20px">${esc(q)}</p><p style="font-size:24px"><b>${esc(p)}</b></p>${fig(k, g > .6 ? 'froh' : '', g > .6 ? 'hopp' : 'ja')}`); clearTimeout(uhr); uhr = setTimeout(() => fertig(k, g, g > .75 ? 'Hahaha! Ich kann nicht mehr! Mein Bauch!' : g > .5 ? 'Hihi. Der war gut. Den klaue ich.' : 'Hm. Ich lache dann heute Abend. Vielleicht.'), 2600); }; bl('Welcher Witz?', `${fig(k)}${l.map(([q], i) => `<p><button class="knopf hell" data-tu="inWa" data-a="${i}">${esc(q)}</button></p>`).join('')}`); });
  Stil('.in_w .in_feld{width:100%;max-width:760px;border-radius:18px;box-shadow:0 0 0 3px var(--naht);cursor:crosshair}.in_huete{position:relative;height:190px;max-width:440px;margin:auto}.in_huete button{position:absolute;bottom:18px;width:33.3%;border:0;background:none;font:normal 86px/1 "Segoe UI Emoji",sans-serif;transition:left .38s,transform .3s;z-index:2}.in_huete i{position:absolute;bottom:18px;width:33.3%;font:normal 40px/1 "Segoe UI Emoji",sans-serif;transition:opacity .3s}.in_takt{position:relative;height:44px;max-width:460px;margin:12px auto;border-radius:99px;background:var(--stoff2)}.in_takt b{position:absolute;left:50%;top:0;bottom:0;width:54px;margin-left:-27px;border-radius:99px;background:#7cc75a88}.in_takt i{position:absolute;top:7px;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:var(--beere);z-index:1}.in_brief{background:#fffaf0;border:2px dashed var(--naht);border-radius:14px;padding:16px;min-height:80px;margin-bottom:14px;font-size:18px;text-align:left}.in_knopf{border:0;border-radius:50%;box-shadow:inset 0 0 0 5px #0002,0 3px 0 #0003;color:#0005;font-size:22px;padding:0}.in_w .ding.person.an{border-color:var(--beere);background:#fdeae4}');
  Begebenheiten.wuensche = Object.keys(ARTEN);
})();
Inhalte.ladezeit = performance.now() - Inhalte.beginn; // Millisekunden für das Einlesen dieser Datei
