'use strict';
// Orte der großen Insel: anmelden, in der Nähe bauen, in der Ferne freigeben. Beschreibung: werkzeug/BAUPLAN3.md
const Gross = (() => {
  const T = THREE, X = Insel.x, G = Gelaende, ORTE_ = [], FERN = 1100; let naechste = 0;
  const gitter = new Map(), schl = (x, z) => Math.floor(x / 32) * 4096 + Math.floor(z / 32); // Sperren je 32-m-Feld
  function rein(s) { const w = s.w + 2; for (let a = Math.floor((s.x - w) / 32); a <= Math.floor((s.x + w) / 32); a++) for (let b = Math.floor((s.z - w) / 32); b <= Math.floor((s.z + w) / 32); b++) { const k = a * 4096 + b; if (!gitter.has(k)) gitter.set(k, []); gitter.get(k).push(s); } }
  const sperrt = (x, z, r = 0) => { const l = gitter.get(schl(x, z)); if (!l) return false; for (const s of l) { const dx = x - s.x, dz = z - s.z; if (s.rad !== undefined) { if (dx * dx + dz * dz < (s.rad + r) ** 2) return s; } else if (Math.abs(dx * s.c - dz * s.s) < s.b + r && Math.abs(dx * s.s + dz * s.c) < s.t + r) return s; } return false; };
  function neu(o) {
    o.r ||= 0; o.weit ||= 360; const c = Math.cos(o.r), s = Math.sin(o.r); o.y ??= G.hoehe(o.x, o.z); o.gruppe = null; o.ferne = null;
    o.welt = (u, v) => [o.x + u * c + v * s, o.z - u * s + v * c]; o.lokal = (x, z) => [(x - o.x) * c - (z - o.z) * s, (x - o.x) * s + (z - o.z) * c];
    for (const q of o.sperre || []) { const [x, z] = o.welt(q.x, q.z), r = o.r + (q.r || 0); rein(q.rad !== undefined ? { x, z, rad:q.rad, w:q.rad } : { x, z, b:q.b, t:q.t, c:Math.cos(r), s:Math.sin(r), w:Math.hypot(q.b, q.t) }); }
    for (const f of o.flaechen || []) { const [x, z] = o.welt(f.x, f.z), h = f.hoehe; X.flaeche({ x, z, r:o.r + (f.r || 0), b:f.b, t:f.t, hoehe:typeof h === 'function' ? (a, b) => o.y + h(a, b) : () => o.y + (h ?? 0) }); }
    o.treffs = (o.treffs || []).map(t => { const [x, z] = o.welt(t.x, t.z); return { ...t, x, z, dreh:o.r + (t.dreh || 0), ort:o.id, wer:null }; });
    ORTE_.push(o); return o;
  }
  /* Unbewegtes zu einem Netz verschmelzen: Farbe und Stoff wandern in die Punkte (js/gross/stoffe.js). Altes einfaches Material wird dabei aufgewertet.
     mesh.userData: stoff:'putz' legt den Stoff fest, roh:true lässt die Form, stoffwahl:{metall,rau} */
  function schmelze(W) {
    W.updateMatrixWorld(true); const um = W.matrixWorld.clone().invert(), topf = [null, null], weg = [], m4 = new T.Matrix4(), im = new T.Matrix4(), sm = new T.Matrix4(), c = new T.Vector3(); let nr = 0;
    const taugt = o => o.isMesh && !Array.isArray(o.material) && o.geometry?.attributes.position && !o.isSkinnedMesh && !o.material.transparent && !o.material.map && !o.material.isShaderMaterial && !(o.material.emissiveIntensity > 0 && o.material.emissive?.getHex());
    const geh = o => { if (o.userData.frei || !o.visible) return; if (taugt(o) && !o.material.userData.feld) {
      const mat = o.material, sd = mat.userData, z = mat.side === T.DoubleSide ? 1 : 0, S = topf[z] ||= new Stoffe.Sammler(), G0 = o.geometry; S.schatten ||= o.castShadow; const eigen = sd.stoffe ? sd.stoff : o.userData.stoff, roh = o.userData.roh || !!G0.attributes.uvm;
      for (let e = 0, E = o.isInstancedMesh ? o.count : 1; e < E; e++) { m4.multiplyMatrices(um, o.matrixWorld); if (o.isInstancedMesh) { o.getMatrixAt(e, im); m4.multiply(im); }
        const q = m4.elements, sx = Math.hypot(q[0], q[1], q[2]), sy = Math.hypot(q[4], q[5], q[6]), sz = Math.hypot(q[8], q[9], q[10]); let geo = G0; const besser = !roh && !mat.vertexColors && sx > 1e-4 && sy > 1e-4 && sz > 1e-4 ? Stoffe.feiner(G0, sx, sy, sz) : null;
        const stf = eigen || Stoffe.rate(mat, !/Box|Cyl|Extr|Plane/.test(G0.type)), w = o.userData.stoffwahl || {}, basis = Stoffe.wert(stf).l[3];
        if (besser) { geo = besser.g; m4.multiply(sm.makeTranslation(besser.mitte.x, besser.mitte.y, besser.mitte.z)); if (besser.fest) m4.multiply(sm.makeScale(1 / sx, 1 / sy, 1 / sz)); }
        const mal = o.isInstancedMesh && o.instanceColor ? [o.instanceColor.getX(e), o.instanceColor.getY(e), o.instanceColor.getZ(e)] : null; nr++;
        S.dazu(geo, m4, mat.color || '#ffffff', { stoff:stf, metall:w.metall ?? (sd.stoffe ? sd.metall : (mat.metalness ?? 0) > .05 ? mat.metalness : undefined), rau:w.rau ?? (sd.stoffe ? sd.rau : Math.max(.45, Math.min(1.35, (mat.roughness ?? .9) / basis))), schnee:sd.schnee, zufall:nr * .61803 % 1, farben:mat.vertexColors && G0.attributes.color || null, mal, unten:0 }); }
      weg.push(o); }
      for (const k of o.children.slice()) geh(k); };
    for (const k of W.children.slice()) geh(k);
    for (const o of weg) { if (o.children.length) { const e = new T.Group(); e.position.copy(o.position); e.quaternion.copy(o.quaternion); e.scale.copy(o.scale); e.name = o.name; for (const k of o.children.slice()) e.add(k); o.parent.add(e); } o.removeFromParent(); if (!o.geometry.userData.geteilt) o.geometry.dispose(); }
    /* fertige Netze aus Form.werk (gleiches Material) mit hineinnehmen */
    const fertig = []; W.traverse(o => { if (o.isMesh && o.material.userData?.feld && o.visible) { for (let p = o; p && p !== W; p = p.parent) if (p.userData.frei || !p.visible) return; fertig.push(o); } });
    for (const o of fertig) { const z = o.material.side === T.DoubleSide ? 1 : 0; if (!topf[z] && fertig.filter(q => (q.material.side === T.DoubleSide ? 1 : 0) === z).length < 2) continue; const Z = topf[z] ||= new Stoffe.Sammler(), g = o.geometry, s = Z.p.length / 3, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, F = g.attributes.color, L = g.attributes.schicht, nm = new T.Matrix3(); Z.schatten ||= o.castShadow; m4.multiplyMatrices(um, o.matrixWorld); nm.getNormalMatrix(m4);
      for (let i = 0; i < P.count; i++) { c.fromBufferAttribute(P, i).applyMatrix4(m4); Z.p.push(c.x, c.y, c.z); c.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); Z.n.push(c.x, c.y, c.z); Z.u.push(U.getX(i), U.getY(i)); Z.f.push(F.getX(i), F.getY(i), F.getZ(i)); Z.s.push(L.getX(i), L.getY(i), L.getZ(i), L.getW(i)); } Z.dreiecke(g.index, P.count, s, m4.determinant() < 0); o.removeFromParent(); g.dispose(); }
    topf.forEach((S, z) => { const o = S?.netz(z); if (o) W.add(o); });
    return W;
  }
  const frei = g => { g.removeFromParent(); g.traverse(o => { if (o.isMesh || o.isPoints || o.isLine || o.isSprite) { if (o.geometry && !o.geometry.userData.geteilt) o.geometry.dispose(); o.dispose?.(); } }); };
  /* Bewegte Serien (InstancedMesh) schalten das Weglassen außerhalb des Bildes gern ab. Hier bekommen sie eine großzügige Kugel um den ganzen Ort, damit ein Ort hinter der Kamera nichts kostet. Ausnahme: userData.immer = true */
  const kasten = new T.Box3(), kugel = new T.Sphere(), rueck = new T.Matrix4();
  function huellen(g) {
    const l = []; g.updateMatrixWorld(true); kasten.makeEmpty(); g.traverse(q => { if (q.isInstancedMesh && !q.frustumCulled) { if (!q.userData.immer) l.push(q); } else if (q.isMesh) kasten.expandByObject(q); });
    if (!l.length || kasten.isEmpty()) return; kasten.getBoundingSphere(kugel); if (!(kugel.radius < 400)) return; kugel.radius = Math.max(kugel.radius * 1.15, 20) + 15; for (const q of l) { q.boundingSphere = kugel.clone().applyMatrix4(rueck.copy(q.matrixWorld).invert()); q.frustumCulled = true; }
  }
  function stelle(o, g) { g.position.set(o.x, o.y, o.z); g.rotation.y = o.r; g.traverse(q => { if (!q.userData.frei && !q.userData.beweglich) { q.updateMatrix(); } }); X.szene.add(g); huellen(g); Haken.los('ortGebaut', g); return g; } // ortGebaut: Wettergewand anlegen, bevor übersetzt wird
  const kd = o => { const p = X.kamera.position; return Math.hypot(p.x - o.x, p.y - o.y, p.z - o.z); }, nah = (x, z, m) => { const p = X.kamera?.position; return !!p && Math.hypot(p.x - x, p.z - z) < m; };
  let fehlend = null; const versuche = (o, f) => { try { return f(); } catch (e) { if (!o.kaputt) { o.kaputt = true; console.error('Ort ' + o.id, e); } return null; } };
  function schau(zeit) { // höchstens ein Bau je Aufruf, nächster zuerst
    if (!X.szene || typeof S === 'undefined' || !S) return; const F = Gross.faktor; let best = null, bd = 1e9;
    for (const o of ORTE_) { const d = o.abstand = kd(o), w = o.weit * F; if (o.gruppe && d > w * 1.15 + 20) { versuche(o, () => o.weg?.(o.gruppe)); frei(o.gruppe); o.gruppe = null; } if (!o.gruppe && !o.kaputt && d < w && d < bd) { best = o; bd = d; } if (o.fern && !o.kaputtFern) { const an = (!o.gruppe || o.wartet === o.gruppe) && d < FERN * F; if (an && !o.gruppe && !o.ferne && d < FERN * F) { const g = versuche(o, () => o.fern()); if (g) o.ferne = stelle(o, g); else o.kaputtFern = true; } if (o.ferne) { o.ferne.visible = an; if (an) o.ferne.scale.y = Math.max(.02, Math.min(1, (FERN * F - d) / 130)); /* wächst im Dunst über die letzten 130 aus dem Boden, statt aufzuspringen */ if (d > FERN * F * 1.3) { frei(o.ferne); o.ferne = null; } } } }
    if (best) { const g = versuche(best, () => best.bau()); if (g) { best.gruppe = stelle(best, g); if (!vorwaermen(best, g) && best.ferne) best.ferne.visible = false; } }
  }
  /* Neue Oberflächen erst im Hintergrund übersetzen lassen und den Ort dann zeigen: sonst steht das Bild 0,1 bis 0,4 s still. So lange bleibt die Fernfassung stehen */
  function vorwaermen(o, g) {
    const R = X.renderer; if (!R?.compileAsync || !window.Grafik?.start.fertig || !g.visible) return false; g.visible = false; o.wartet = g; let da = false;
    const zeig = () => { if (da) return; da = true; g.visible = true; if (o.wartet !== g) return; o.wartet = null; if (o.gruppe === g && o.ferne) o.ferne.visible = false; };
    setTimeout(zeig, 1500); try { R.compileAsync(g, X.kamera, X.szene).then(zeig, zeig); } catch { zeig(); } return true;
  }
  const ich = () => { if (Leben.modus() !== 'ich') return null; const k = Leben.ich(), g = k && X.gaeste[k.id]; return g ? { x:g.x, z:g.z, y:g.y, g, k } : null; };
  /* Entdecken: Plätze und Gegenden */
  Modul.neu('gross', () => ({ orte:[], gegend:['heimat'] }), d => Array.isArray(d.orte) && d.orte.length < 300 && d.orte.every(o => typeof o === 'string' && o.length < 40) && Array.isArray(d.gegend) && d.gegend.length < 40 && d.gegend.every(o => typeof o === 'string' && o.length < 40));
  const D = () => Modul.d('gross'); let jetzt = 'heimat', ez = 0;
  const entdeckt = id => S.modus === 'sandbox' || D().orte.includes(id) || id === 'dorfplatz';
  function finde(z) { if (z < ez) return; ez = z + .5; const p = ich(); if (!p) return; const q = G.gegend(p.x, p.z); if (q && q !== jetzt && q !== 'meer') { jetzt = q; const neu = !D().gegend.includes(q); if (neu) { D().gegend.push(q); speichern(); } Haken.los('gegend', q, neu); }
    for (const n in X.PLATZ) { const e = X.PLATZ[n], a = X.ZIEL[n] || e; if (D().orte.includes(n) || Math.hypot(p.x - a[0], p.z - a[1]) > (X.ZIEL[n] ? 16 : e[3] + 4)) continue; D().orte.push(n); speichern(); Haken.los('entdeckt', n); } }
  Haken.auf('bild', (dt, z) => { if (Leben.modus() === 'innen') return; if (z > naechste || naechste - z > 5) { naechste = z + (Gross.eilig ? 0 : .12); schau(z); } for (const o of ORTE_) if (o.gruppe && o.takt && !o.kaputt) versuche(o, () => o.takt(dt, z, o.gruppe)); finde(z); });
  Haken.auf('aktionen', m => { if (m.modus !== 'ich') return null; const l = []; for (const o of ORTE_) { if (!o.aktionen || Math.abs(o.x - m.x) > (o.nah || 90) || Math.abs(o.z - m.z) > (o.nah || 90)) continue; const [u, v] = o.lokal(m.x, m.z), r = versuche(o, () => o.aktionen((a, b) => Math.hypot(a - u, b - v), m)); if (r) for (const a of r) if (a) l.push(a); } return l; });
  return { neu, schmelze, sperrt, liste:ORTE_, faktor:1, nah, ich, entdeckt, gegend:() => jetzt, reise:(x, z) => Leben.reise(x, z), treffs:() => ORTE_.flatMap(o => o.treffs), alleBauen() { for (let i = 0; i < 400; i++) schau(0); }, frei };
})();
window.Gross = Gross;
