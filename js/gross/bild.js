'use strict';
// Bild: Zugaben fürs Auge. Das Grundlicht (Himmel, Meer, Tonwerte, Dunst) steht in insel3d.js.
// 1. Laternenschein: weicher warmer Kreis auf dem Boden und ein Lichthof um jede Laterne in der Nähe, zusammen zwei Zeichenaufrufe, in jeder Grafikstufe
// 2. Nachbearbeitung nur in "schön": Lampen, Fenster und Sonne strahlen sanft über, die Bildecken werden etwas dunkler
// Weitere Lichter: Bild.lampe(x, y, z, stärke = 1, farbe = '#ffb45c') -> { x, y, z, st, weg() }; y ist die Höhe des Lichts in der Welt
const Bild = (() => {
  const T = THREE, X = Insel.x, MAX = 72, eigene = []; let boden = null, hof = null, naechste = 0, an = 0; const wahl = [];

  /* ---------- 1. Laternenschein ---------- */
  const EBENE = () => { const g = new T.InstancedBufferGeometry(), q = new T.PlaneGeometry(2, 2); g.setIndex(q.index); g.setAttribute('position', q.attributes.position); g.setAttribute('ort', new T.InstancedBufferAttribute(new Float32Array(MAX * 4), 4)); g.setAttribute('farb', new T.InstancedBufferAttribute(new Float32Array(MAX * 4), 4)); g.setAttribute('kipp', new T.InstancedBufferAttribute(new Float32Array(MAX * 3), 3)); g.instanceCount = 0; return g; };
  function bau() {
    const g = EBENE(), U = { an:{ value:0 }, zeit:{ value:0 }, weit:{ value:260 } }, gem = { transparent:true, depthWrite:false, blending:T.CustomBlending, blendSrc:T.OneFactor, blendDst:T.OneFactor, blendSrcAlpha:T.ZeroFactor, blendDstAlpha:T.OneFactor, toneMapped:false, fog:false, uniforms:U };
    // ort: x, y (Licht), z, Bodenhöhe; farb: Farbe, Stärke; kipp: Neigung des Bodens, Halbmesser des Scheins
    boden = new T.Mesh(g, new T.ShaderMaterial({ ...gem, side:T.DoubleSide, polygonOffset:true, polygonOffsetFactor:-6, polygonOffsetUnits:-6, vertexShader:'uniform float weit;attribute vec4 ort,farb;attribute vec3 kipp;varying vec2 u;varying vec4 f;void main(){u=position.xy;float r=kipp.z;vec3 p=vec3(ort.x+u.x*r,ort.w+.1+(kipp.x*u.x+kipp.y*u.y)*r,ort.z+u.y*r);f=farb;f.a*=1.-smoothstep(weit*.6,weit,distance(p,cameraPosition));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
      fragmentShader:'uniform float an;varying vec2 u;varying vec4 f;void main(){float d=length(u);if(d>1.)discard;float a=1.-d;a=a*a*(3.-2.*a);gl_FragColor=vec4(f.rgb*a*a*f.a*an*.20,1.);}' }));
    hof = new T.Mesh(g, new T.ShaderMaterial({ ...gem, vertexShader:'uniform float weit,zeit;attribute vec4 ort,farb;varying vec2 u;varying vec4 f;void main(){u=position.xy;vec4 q=viewMatrix*vec4(ort.xyz,1.);float d=length(q.xyz);float r=2.6+d*.012;q.xyz*=max(.2,1.-1.1/max(d,1.));q.xy+=u*r;f=farb;f.a*=(1.-smoothstep(weit,weit*2.2,d))*(.96+.04*sin(zeit*2.3+ort.x*7.));gl_Position=projectionMatrix*q;}',
      fragmentShader:'uniform float an;varying vec2 u;varying vec4 f;void main(){float d=length(u);if(d>1.)discard;float a=1.-d;gl_FragColor=vec4((f.rgb*a*a*a*.62+vec3(1.,.93,.78)*smoothstep(.16,.0,d)*.4)*f.a*an,1.);}' }));
    for (const o of [boden, hof]) { o.frustumCulled = false; o.raycast = () => {}; o.userData.klAus = o.userData.grafikFrei = true; o.name = 'licht-schein'; X.szene.add(o); } boden.renderOrder = 1.6; hof.renderOrder = 4;
  }
  const farbe = new T.Color(), roh = f => { const k = farbe.set(f).getHex(); return [(k >> 16) / 255, (k >> 8 & 255) / 255, (k & 255) / 255]; }, WARM = [1, .66, .30];
  /* Lampen der großen Orte: aus den leuchtenden Netzen ('lampenlicht' aus form.js, 'lampen' aus therme.js) abgelesen, je Ort einmal. Birnen dicht beieinander zählen als eine Lampe, Lichterketten als schwaches Licht alle 6 m */
  const ausOrt = new WeakMap(), P0 = new T.Vector3(); function ablesen(g) {
    let l = ausOrt.get(g); if (l) return l; ausOrt.set(g, l = []); const hf = []; g.updateMatrixWorld(true); g.traverse(m => { if (!m.isMesh || m.isInstancedMesh || m.name !== 'lampenlicht' && m.name !== 'lampen') return; const p = m.geometry.attributes.position, feld = new Map();
      for (let i = 0; i < p.count; i++) { P0.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); const { x, y, z } = P0, a = Math.floor(x), b = Math.floor(z); let h = null; for (let u = -1; u < 2 && !h; u++) for (let v = -1; v < 2 && !h; v++) for (const q of feld.get((a + u) * 8192 + b + v) || []) if (Math.abs(q.x - x) < .8 && Math.abs(q.z - z) < .8 && Math.abs(q.y - y) < 1.3) { h = q; break; }
        if (!h) { h = { x, y, z, a:[x, y, z], b:[x, y, z] }; const k = a * 8192 + b; if (!feld.has(k)) feld.set(k, []); feld.get(k).push(h); hf.push(h); } h.a[0] = Math.min(h.a[0], x); h.a[1] = Math.min(h.a[1], y); h.a[2] = Math.min(h.a[2], z); h.b[0] = Math.max(h.b[0], x); h.b[1] = Math.max(h.b[1], y); h.b[2] = Math.max(h.b[2], z); } });
    for (const h of hf) h.gr = Math.hypot(h.b[0] - h.a[0], h.b[1] - h.a[1], h.b[2] - h.a[2]); hf.sort((a, b) => b.gr - a.gr); for (const h of hf) { const x = (h.a[0] + h.b[0]) / 2, y = (h.a[1] + h.b[1]) / 2, z = (h.a[2] + h.b[2]) / 2, klein = h.gr < .75, weit = klein ? 6 : 4.5; if (l.some(q => Math.hypot(q.x - x, q.z - z) < weit)) continue; const b = X.boden(x, z, y); if (y - b > 16) continue; l.push({ x, y, z, st:klein ? .4 : Math.min(1.1, .55 + h.gr * .3), f:WARM, b:b + .2 }); } return l; }
  function orte(x, z, r) { const o = []; for (const n of window.Gross?.liste || []) { if (!n.gruppe?.visible || Math.hypot(n.x - x, n.z - z) > r + 90) continue; for (const q of ablesen(n.gruppe)) if ((q.x - x) ** 2 + (q.z - z) ** 2 < r * r && !eigene.some(e => Math.abs(e.x - q.x) + Math.abs(e.z - q.z) < 2.5)) o.push(q); } return o; }
  const nahe = (x, z, r) => [...eigene.filter(q => (q.x - x) ** 2 + (q.z - z) ** 2 < r * r), ...orte(x, z, r)]; // für die vier echten Lichter in insel3d.js
  function sammle() { // einmal je Sekunde: die nächsten Laternen
    const p = X.ist, oben = Leben.modus() !== 'ich', r = oben ? Math.min(420, 90 + p.d) : 170, H = X.LICHTH || 8.8; wahl.length = 0;
    for (const e of Natur.wuchsBei?.(p.x, p.z, r, 'laterne') || []) wahl.push([(e[0] - p.x) ** 2 + (e[2] - p.z) ** 2, e[0], e[1] + H * (e[4] || 1), e[2], 1, WARM, e[1]]);
    for (const l of eigene) { const d = (l.x - p.x) ** 2 + (l.z - p.z) ** 2; if (d < r * r) wahl.push([d, l.x, l.y, l.z, l.st, l.f, X.boden(l.x, l.z, l.y) + .14, 13.5]); }
    for (const l of orte(p.x, p.z, r)) wahl.push([(l.x - p.x) ** 2 + (l.z - p.z) ** 2, l.x, l.y, l.z, l.st, l.f, l.b, 11]);
    wahl.sort((a, b) => a[0] - b[0]); const n = Math.min(MAX, wahl.length), A = boden.geometry.attributes, h = X.hoehe;
    for (let i = 0; i < n; i++) { const [, x, y, z, st, f, b, weit = 9.5] = wahl[i]; A.ort.setXYZW(i, x, y, z, b); A.farb.setXYZW(i, f[0], f[1], f[2], st); const kx = (h(x + 3, z) - h(x - 3, z)) / 6, kz = (h(x, z + 3) - h(x, z - 3)) / 6; A.kipp.setXYZ(i, Math.max(-.5, Math.min(.5, kx)), Math.max(-.5, Math.min(.5, kz)), weit); }
    for (const k in A) if (A[k].isInstancedBufferAttribute) A[k].needsUpdate = true; boden.geometry.instanceCount = n;
  }
  const S = Gelaende.stufe;
  Haken.auf('licht', n => { an = S(.2, .7, n); });
  Haken.auf('bild', (dt, z) => {
    if (Leben.modus() === 'innen') return; if (!boden) { if (an < .01) return; bau(); }
    const da = an > .01 && !(X.ist.d > 900 && Leben.modus() !== 'ich'); boden.visible = hof.visible = da; if (!da) return; const U = boden.material.uniforms; U.an.value = an; U.zeit.value = z % 1000; U.weit.value = Leben.modus() === 'ich' ? 170 : 200 + X.ist.d * 1.4; if (z > naechste || naechste - z > 5) { naechste = z + .7; sammle(); } });
  function lampe(x, y, z, st = 1, f = '#ffb45c') { const l = { x, y, z, st, f:roh(f), weg() { const i = eigene.indexOf(l); if (i >= 0) eigene.splice(i, 1); naechste = 0; } }; eigene.push(l); naechste = 0; return l; }

  /* ---------- 2. Nachbearbeitung: das fertige Bild wird abgelesen, verkleinert, weichgezeichnet und wieder daraufgelegt ---------- */
  let P = null; const gr = new T.Vector2(), messe = { ms:0 };
  const VS = 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
  function bauNach() {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const m = (u, f, o = {}) => new T.ShaderMaterial({ uniforms:u, vertexShader:VS, fragmentShader:'varying vec2 u;uniform sampler2D b;uniform vec2 p;' + f, depthTest:false, depthWrite:false, toneMapped:false, ...o }), n = () => ({ b:{ value:null }, p:{ value:new T.Vector2() } });
    const netz = new T.Mesh(g); netz.frustumCulled = false; const s = new T.Scene(); s.add(netz); s.matrixWorldAutoUpdate = false;
    P = { netz, s, k:new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), foto:null, z:[], b:0, h:0,
      hell:m({ ...n(), ab:{ value:.7 } }, 'uniform float ab;vec3 q(vec2 o){vec3 c=texture2D(b,u+o*p).rgb;float h=max(c.r,max(c.g,c.b));return c*smoothstep(ab,ab+.16,h);}void main(){gl_FragColor=vec4((q(vec2(-1.))+q(vec2(1.,-1.))+q(vec2(-1.,1.))+q(vec2(1.)))*.25,1.);}'),
      klein:m(n(), 'void main(){gl_FragColor=(texture2D(b,u+vec2(-1.)*p)+texture2D(b,u+vec2(1.,-1.)*p)+texture2D(b,u+vec2(-1.,1.)*p)+texture2D(b,u+p))*.25;}'),
      gross:m(n(), 'void main(){vec4 c=texture2D(b,u)*4.;c+=(texture2D(b,u+vec2(p.x,0.))+texture2D(b,u-vec2(p.x,0.))+texture2D(b,u+vec2(0.,p.y))+texture2D(b,u-vec2(0.,p.y)))*2.;c+=texture2D(b,u+p)+texture2D(b,u-p)+texture2D(b,u+vec2(p.x,-p.y))+texture2D(b,u+vec2(-p.x,p.y));gl_FragColor=c/16.;}', { transparent:true, blending:T.CustomBlending, blendSrc:T.OneFactor, blendDst:T.OneFactor }),
      ende:m({ ...n(), kraft:{ value:.3 }, rand:{ value:.2 } }, 'uniform float kraft,rand;void main(){vec2 d=(u-.5)*vec2(1.05,.95);float v=1.-rand*smoothstep(.16,.62,dot(d,d)*1.25);vec3 c=texture2D(b,u).rgb*kraft;c=c/(1.+c*.6);gl_FragColor=vec4(c*v,v*(1.-.95*max(c.r,max(c.g,c.b))));}', { transparent:true, blending:T.CustomBlending, blendSrc:T.OneFactor, blendDst:T.SrcAlphaFactor, blendSrcAlpha:T.ZeroFactor, blendDstAlpha:T.OneFactor }) };
  }
  function groesse(b, h) { P.b = b; P.h = h; P.foto?.dispose(); P.foto = new T.FramebufferTexture(b, h); P.foto.minFilter = P.foto.magFilter = T.LinearFilter; P.foto.generateMipmaps = false; for (const z of P.z) z.dispose(); P.z.length = 0; for (let i = 0, t = 4; i < 5; i++, t *= 2) P.z.push(new T.WebGLRenderTarget(Math.max(2, Math.ceil(b / t)), Math.max(2, Math.ceil(h / t)), { type:T.HalfFloatType, depthBuffer:false, minFilter:T.LinearFilter, magFilter:T.LinearFilter })); }
  function nach(R, kamera, innen) {
    if (window.Grafik?.stufe !== 'schoen' || !Grafik.start.fertig || Bild.aus) return; const t0 = performance.now(); if (!P) bauNach(); R.getDrawingBufferSize(gr); if (gr.x < 8 || gr.y < 8) return; if (P.b !== gr.x || P.h !== gr.y) groesse(gr.x, gr.y);
    const reset = R.info.autoReset, klar = R.autoClear, sch = R.shadowMap.autoUpdate, ziel = R.getRenderTarget(); R.info.autoReset = false; R.autoClear = false; R.shadowMap.autoUpdate = false;
    const mal = (m, von, b, h, nach) => { m.uniforms.b.value = von; m.uniforms.p.value.set(1 / b, 1 / h); P.netz.material = m; R.setRenderTarget(nach); R.render(P.s, P.k); };
    try { R.copyFramebufferToTexture(P.foto); P.hell.uniforms.ab.value = innen ? .86 : .94 - .06 * an; mal(P.hell, P.foto, P.b, P.h, P.z[0]); for (let i = 1; i < 5; i++) mal(P.klein, P.z[i - 1].texture, P.z[i - 1].width, P.z[i - 1].height, P.z[i]); for (let i = 4; i > 0; i--) mal(P.gross, P.z[i].texture, P.z[i].width, P.z[i].height, P.z[i - 1]);
      P.ende.uniforms.kraft.value = innen ? .05 : .05 + .075 * an; P.ende.uniforms.rand.value = innen ? .12 : .20; mal(P.ende, P.z[0].texture, P.z[0].width, P.z[0].height, ziel); }
    finally { R.setRenderTarget(ziel); R.info.autoReset = reset; R.autoClear = klar; R.shadowMap.autoUpdate = sch; } messe.ms += (performance.now() - t0 - messe.ms) * .05;
  }
  return { nach, lampe, orte, nahe, aus:false, messe, get lampen() { return boden ? boden.geometry.instanceCount : 0; } };
})();
window.Bild = Bild;
