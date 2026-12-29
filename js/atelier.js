'use strict';
// Rendert Figuren für die Oberfläche. figur() gibt weiter HTML zurück: ein <canvas>, das danach in 3D gefüllt wird.
const Atelier = (() => {
  const auftraege = new Map(), bilder = new Map(), schlange = []; let nr = 0, R = null, szene, kamera, licht, live = [];
  function start() {
    if (R) return; R = new THREE.WebGLRenderer({ antialias:true, alpha:true, preserveDrawingBuffer:true }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NeutralToneMapping;
    szene = new THREE.Scene(); kamera = new THREE.PerspectiveCamera(24, 1, .1, 200); szene.add(new THREE.HemisphereLight('#eef7ff', '#d8c3a0', 2)); licht = new THREE.DirectionalLight('#fff0d8', 2.7); licht.castShadow = true; licht.shadow.mapSize.set(2048, 2048); licht.shadow.normalBias = .03; licht.shadow.radius = 5; Object.assign(licht.shadow.camera, { left:-11, right:11, top:12, bottom:-6, near:.1, far:60 }); szene.add(licht, licht.target);
  }
  function rahmen(P, a) { // Kameraausschnitt je Auftrag
    const s = P.scale.y; if (a.kopf) { const y = (P.kopfhoehe - .02) * s; kamera.position.set(0, y + .15, 11.6 * s); kamera.lookAt(0, y - .02, 0); } else { kamera.position.set(0, 3.7, 17.5); kamera.lookAt(0, 3.05, 0); }
    licht.position.set(-5, 11, 10);
  }
  // Neue Oberflächen erst im Hintergrund übersetzen lassen, dann malen: sonst steht das Spiel beim ersten Bildnis bis zu einer halben Sekunde
  const warm = new WeakSet(); function bereit(a) {
    if (a.warm) return true; start(); if (!a.seit) { a.seit = performance.now(); const o = a.gruppe || a.P; a.raum ? a.raum(kamera, licht) : rahmen(a.P, a); szene.add(o); try { R.compile(szene, kamera); } catch {} o.removeFromParent(); }
    if (performance.now() - a.seit < 2500) { const t = performance.now(); for (const p of R.info.programs || []) { if (warm.has(p)) continue; if (!p.isReady()) return false; p.getUniforms(); warm.add(p); if (performance.now() - t > 4) return false; } } return a.warm = true; }
  function male(a, c) {
    start(); const b = c.width, h = c.height; if (R.domElement.width !== b || R.domElement.height !== h) R.setSize(b, h, false); kamera.aspect = b / h; kamera.updateProjectionMatrix();
    a.raum ? a.raum(kamera, licht) : rahmen(a.P, a); szene.add(a.gruppe || a.P); R.render(szene, kamera); (a.gruppe || a.P).removeFromParent(); const x = c.getContext('2d'); x.clearRect(0, 0, b, h); x.drawImage(R.domElement, 0, 0, b, h);
  }
  const kennung = (k, laune, kopf) => JSON.stringify([k.look, k.kleid, k.hut, k.kind, laune, kopf]);
  function figur(k, laune = '', kopf = false, bewegt = '') {
    const id = 'at' + (++nr); auftraege.set(id, { k:structuredClone({ look:k.look, kleid:k.kleid, hut:k.hut, kind:k.kind }), laune, kopf, bewegt }); return `<canvas class="figur" data-at="${id}" width="${kopf ? 200 : 260}" height="${kopf ? 200 : 440}" aria-hidden="true"></canvas>`;
  }
  function finde() { // neue Leinwände einsammeln
    for (const c of document.querySelectorAll('canvas[data-at]')) { const a = auftraege.get(c.dataset.at); if (!a) continue; c.removeAttribute('data-at'); if (a.bewegt) { a.P = M3.mensch(a.k, a.laune); a.c = c; live.push(a); } else { a.c = c; a.b = c.width; a.h = c.height; const m = Math.min(2, devicePixelRatio || 1), u = c.clientWidth, v = c.clientHeight; if (u > 8 && v > 8 && u * m < a.b * .8) { c.width = Math.round(u * m); c.height = Math.round(v * m); if (Math.abs(c.clientWidth - u) > 1 || Math.abs(c.clientHeight - v) > 1) { c.width = a.b; c.height = a.h; } } schlange.push(a); /* so groß wie auf dem Schirm, sonst verkleinert der Browser grob und die Ränder werden zackig */ } } auftraege.clear();
  }
  function bild(a) { const s = kennung(a.k, a.laune, a.kopf); let q = bilder.get(s); if (!q) { a.P ||= M3.mensch(a.k, a.laune); if (!bereit(a)) return false; M3.bewege(a.P, 1.3 - a.P.phase, a.laune === 'schlaf' ? 'schlaf' : ''); q = document.createElement('canvas'); q.width = a.b; q.height = a.h; male(a, q); M3.weg(a.P); bilder.set(s, q); if (bilder.size > 260) bilder.delete(bilder.keys().next().value); } else if (a.P) M3.weg(a.P); const x = a.c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(q, 0, 0, a.c.width, a.c.height); return true; }
  function takt(z) { // einmal je Bild
    const t0 = performance.now(); while (schlange.length && performance.now() - t0 < 12) { const a = schlange[0]; if (a.c.isConnected) { if (!bild(a)) break; } else if (a.P) M3.weg(a.P); schlange.shift(); }
    live = live.filter(a => { if (a.c.isConnected) return true; if (a.P) M3.weg(a.P); a.ende?.(); return false; });
    for (const a of live) { if (a.P && !a.eigen) M3.bewege(a.P, z, a.bewegt === 'ja' ? '' : a.bewegt); a.vor?.(z); if (bereit(a)) male(a, a.c); }
  }
  new MutationObserver(finde).observe(document.documentElement, { childList:true, subtree:true });
  // Lebende Vorschau im Editor: drehbar, mit Nahaufnahme
  function vorschau(c, k) {
    const a = { c, k, P:M3.mensch(k), dreh:0, nah:true, n:1, bewegt:'ja', raum(ka, li) { a.n += ((a.nah ? 1 : 0) - a.n) * .12; const s = a.P.scale.y, y = a.P.kopfhoehe * s, m = (p, q) => p + (q - p) * a.n; ka.position.set(0, m(3.9, y + .1), m(19.5, 11.4)); ka.lookAt(0, m(3.1, y - .1), 0); li.position.set(-5, 11, 10); a.P.rotation.y = a.dreh; } };
    a.neu = () => { M3.weg(a.P); const p = a.P.phase; a.P = M3.mensch(a.k); a.P.phase = p; }; let x = null; c.style.touchAction = 'none'; c.onpointerdown = e => { x = e.clientX; c.setPointerCapture(e.pointerId); }; c.onpointermove = e => { if (x !== null) { a.dreh += (e.clientX - x) * .012; x = e.clientX; } }; c.onpointerup = c.onpointercancel = () => x = null; live.push(a); return a;
  }
  const raeume = new Map();
  function zimmer(c, k, laune, bewegt) {
    const m = Math.min(2, devicePixelRatio || 1); c.width = Math.max(300, Math.round(c.clientWidth * m)); c.height = Math.max(200, Math.round(c.clientHeight * m));
    const s = JSON.stringify([k.tapete, k.deko, k.stellen]); let Z = raeume.get(s); if (!Z) { Z = Insel.hausraum(k); raeume.set(s, Z); if (raeume.size > 4) { const [q, alt] = raeume.entries().next().value; raeume.delete(q); alt.removeFromParent(); } }
    const G = new THREE.Group(), P = M3.mensch(k, laune); P.position.set(0, .05, 1.5); G.add(Z, P); const a = { c, P, gruppe:G, bewegt:bewegt || 'ja', raum(ka, li) { ka.position.set(0, 5.6, 23.5); ka.lookAt(0, 4.1, 0); li.position.set(-5, 13, 12); } }; live.push(a); return a;
  }
  return { figur, takt, vorschau, zimmer, szene:a => { live.push(a); return a; }, live:() => live };
})();
const figur = Atelier.figur;
