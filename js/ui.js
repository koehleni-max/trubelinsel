'use strict';
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const $ = s => document.querySelector(s);
const TU = {}; // Knopf-Befehle: data-tu="name" data-a="wert"
const UI = {
  offen:null, entwurf:null,
  los() {
    const da = laden(); Modul.aufwachen(); const plus = nachholen(); Insel.los(); Haken.los('start'); this.merken(); this.kopf(); this.leiste();
    document.addEventListener('click', e => { const b = e.target.closest('[data-tu]'); if (!b || b.disabled) return; if (Insel.gezogen && b.closest('#sicht')) return; Ton.klick(); this.aufruf = [b.dataset.tu, b.dataset.a]; try { TU[b.dataset.tu](b.dataset.a, b); } finally { this.aufruf = null; } });
    addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#buehne').hidden) TU.buehneZu(); else if (!$('#blatt').hidden && S.leute.length) TU.zurueck(); } });
    $('#blatt').addEventListener('click', e => { if (e.target.id === 'blatt' && S.leute.length && !this.entwurf) TU.zu(); });
    addEventListener('pagehide', speichern);
    setInterval(() => { if (this.wartet.length) this.weiter(); }, 1000);
    setInterval(() => { takt(); if ($('#blatt').hidden) Insel.haeuser(); this.leiste(); }, 5000);
    if (!da || !S.leute.length) this.willkommen(); else if (plus) this.meldung('Während du weg warst, haben deine Bewohner ' + plus + ' Taler gesammelt.', '🪙');
  },
  willkommen() { this.blatt('Willkommen!', `<div class="mitte willkommen">${window.Einstieg?.bild?.('winkt') || '<div style="font-size:84px">🏝️</div>'}<p><b>Hallo! Ich bin Tassilo, und das ist meine Tasse.</b><br>Ringsherum liegt eine ganze Insel. Sie gehört dir, nur wohnt hier noch niemand.</p>
    <p><label>Wie soll deine Insel heißen?<br><input type="text" id="inselname" maxlength="16" value="${esc(S.name || 'Trubelinsel')}" style="max-width:260px;text-align:center"></label></p><p>Als Erstes ziehst <b>du selbst</b> ein. Aussuchen kannst du alles, vom Haarschopf bis zu den Schuhen.</p><button class="knopf wichtig" data-tu="anfang">Mich selbst erstellen</button><p><label class="efohne"><input type="checkbox" id="efohne"> Ich kenne mich aus, bitte ohne Rundgang</label></p></div>`, true); },
  kopf() { $('#kopf').innerHTML = `<div class="flicken titel">🏝️ ${esc(S.name || 'Trubelinsel')}</div><button class="flicken sagsuns" data-tu="rueckmeldung" aria-label="Sag’s uns: Idee oder Fehler melden" title="Idee oder Fehler melden">💬 <span>Sag’s uns</span></button><div class="flicken perlen">🪙 ${S.perlen}</div>`; },
  leiste() {
    const w = S.leute.filter(k => k.wunsch || k.belohnung).length, z = n => n ? `<span class="zahl">${n > 99 ? '99+' : n}</span>` : '';
    const h = [['leute','👥','Leute',w],['beutel','🎒','Beutel',0],['karte','🗺️','Karte',0],['post','📰','Neues',S.ungelesen || 0],['erleben','🎉','Erleben',Haken.sammle('erlebenZahl').reduce((a, b) => a + b, 0)],['werkstatt','🎨','Werkstatt',0],['mehr','⚙️','Mehr',0]].map(([t, b, n, a]) => `<button class="flicken l_${t}" data-tu="${t}"><i>${b}</i>${n}${z(a)}</button>`).join('');
    if (h !== this.leisteAlt) { this.leisteAlt = h; $('#leiste').innerHTML = h; }
  },
  /* Fenster. Besuchte Fenster merkt sich UI.weg, damit es überall ein "Zurück" gibt: nur Befehle aus NAV werden dafür noch einmal ausgeführt. */
  weg:[], tief:false, aufruf:null, NAV:['leute','beutel','post','mehr','erleben','erlebe','besuch','akte','karriere','kaZiel','karte','ort','werkstatt','pad','lbListe','lbBrett','lbBerufe','lbGeschichte'],
  merken() { for (const n of this.NAV) { const f = TU[n]; if (!f || f.gemerkt) continue; TU[n] = function (...x) { const alt = UI.aufruf; if (!alt || !UI.NAV.includes(alt[0])) UI.aufruf = [n, x[0]]; try { return f.apply(this, x); } finally { UI.aufruf = alt; } }; TU[n].gemerkt = true; } },
  blatt(titel, html, fest) {
    const b = $('#blatt'), W = this.weg, a = this.aufruf && this.NAV.includes(this.aufruf[0]) ? this.aufruf : null; if (b.hidden) { W.length = 0; this.tief = false; } else if (W.length && !this.tief) W[W.length - 1].y = $('#blatt .inhalt')?.scrollTop || 0;
    const da = W.findIndex(w => w.titel === titel || a && w.a[0] === a[0] && w.a[1] === a[1]); if (da >= 0) { W.length = da + 1; W[da].titel = titel; if (a) W[da].a = [...a]; this.tief = false; } else if (a && !fest) { W.push({ titel, a:[...a], y:0 }); this.tief = false; } else this.tief = true;
    const zur = !fest && W.length > (this.tief ? 0 : 1), neu = b.hidden;
    b.hidden = false; b.innerHTML = `<section class="karte ${neu ? '' : 'ruhig'}" role="dialog" aria-label="${esc(titel)}"><div class="innen"><div class="band">${zur ? '<button data-tu="zurueck" class="zurueck" aria-label="Zurück">‹</button>' : ''}<h2>${esc(titel)}</h2>${fest ? '' : '<button data-tu="zu" aria-label="Schließen">✕</button>'}</div><div class="inhalt">${html}</div></div></section>`; this.platz(); setTimeout(() => this.platz(), 260); if (window.ResizeObserver) { this.masz ||= new ResizeObserver(() => this.platz()); this.masz.disconnect(); this.masz.observe(b.firstElementChild); } b.firstElementChild.onanimationend = () => this.platz();
  },
  platz() { // Meldungen bei offenem Fenster in die Kopfzeile legen, wo sie nichts verdecken
    const m = $('#links'), h = $('#blatt .band h2'), z = $('#blatt .band [data-tu=zu]'), b = $('#blatt .band'); if (!m) return; if ($('#blatt').hidden || !h?.offsetWidth) return m.classList.remove('imband'); m.classList.add('imband'); if (innerWidth <= 700) { for (const [k, w] of [['--mx', '14px'], ['--my', innerHeight - 74 + 'px'], ['--mw', innerWidth - 28 + 'px'], ['--mh', '52px']]) m.style.setProperty(k, w); return; } // am Handy unten, sonst wäre der Fenstertitel weg
    const r = h.getBoundingClientRect(), q = b.getBoundingClientRect(), re = z ? z.getBoundingClientRect().left - 10 : q.right - 10; let li = r.right + 16; if (re - li < 230) li = q.left + 8; m.style.setProperty('--mx', li + 'px'); m.style.setProperty('--my', q.top + 'px'); m.style.setProperty('--mw', re - li + 'px'); m.style.setProperty('--mh', q.height + 'px');
  },
  /* Meldungen: höchstens drei zugleich, der Rest wartet. Gleiche werden gezählt, was zu lange wartet, steht unter "Neues". */
  wartet:[], zeigt:[],
  meldung(t, bild = '🐚', wichtig) {
    t = String(t); if (t.startsWith('Laufen: WASD') && window.Einstieg) { t = Einstieg.laufhilfe(); if (!t) return; } // aus leben3d.js, passend zu Tastatur, Touch oder Controller
    const neues = S.post[0]?.t === t; if (neues) S.ungelesen = (S.ungelesen || 0) + 1;
    if (window.Einstieg?.laeuft() && !this.aufruf && !wichtig && !/geschafft|^Entdeckt/.test(t)) { const st = /Trubelsteine versteckt/.test(t), kap = /^Ganz in deiner Nähe|möchte hier als/.test(t) || t.startsWith('Neues Kapitel') || t.startsWith('Hier gibt es viel'); if (neues || kap || st && this.steinDa) return neues ? undefined : this.ablegen({ t, bild }); if (st) this.steinDa = true; } // beim Rundgang nur Ziele und Entdeckungen, der Rest steht unter "Neues"
    const m = { t, bild, n:1, wichtig:wichtig ?? ['⭐','🎁','🏅','💍','👶','🎂','⚠️'].includes(bild), direkt:!!this.aufruf };
    this.zeigt = this.zeigt.filter(x => x.el.isConnected); const da = [...this.zeigt, ...this.wartet].find(x => x.t === t && x.bild === bild); if (da) { da.n++; if (da.el) { da.el.textContent = bild + ' ' + t + ' ×' + da.n; this.uhr(da); } return; }
    const n = this.hoechstens(); if (this.zeigt.length >= n && !(m.direkt && (n || !$('#blatt').hidden && $('#buehne').hidden))) { this.wartet.push(m); this.wartet.sort((a, b) => b.wichtig - a.wichtig); while (this.wartet.length > 5) this.ablegen(this.wartet.pop()); return; }
    while (this.zeigt.length >= Math.max(1, n)) this.fort(this.zeigt.find(x => !x.wichtig) || this.zeigt[0], true); this.zeig(m);
  },
  hoechstens:() => !$('#buehne').hidden ? 0 : !$('#blatt').hidden ? innerWidth <= 700 ? 0 : 1 : innerHeight <= 560 && $('#fuehrung .efkopf')?.offsetWidth ? 0 : innerWidth <= 700 || innerHeight <= 560 ? 2 : 3,
  zeig(m) { const d = m.el = document.createElement('div'); d.className = 'flicken' + (m.wichtig ? ' wichtig' : ''); d.textContent = m.bild + ' ' + m.t + (m.n > 1 ? ' ×' + m.n : ''); $('#meldungen').append(d); m.ab = Date.now(); this.zeigt.push(m); this.platz(); this.uhr(m); },
  uhr(m) { clearTimeout(m.uhr); m.uhr = setTimeout(() => this.fort(m), Math.min(9000, 3000 + m.t.length * 45) * (m.wichtig ? 1.4 : 1)); },
  fort(m, still) { clearTimeout(m.uhr); m.el?.remove(); const i = this.zeigt.indexOf(m); if (i >= 0) this.zeigt.splice(i, 1); if (!still) this.weiter(); },
  weiter() { this.zeigt = this.zeigt.filter(x => { if (x.el.isConnected) return true; clearTimeout(x.uhr); return false; }); while (this.zeigt.length > this.hoechstens()) { const m = this.zeigt.pop(); clearTimeout(m.uhr); m.el.remove(); if (Date.now() - m.ab > 1200) this.ablegen(m); else this.wartet.unshift(m); } // schon Gelesenes kommt nicht noch einmal
     while (this.wartet.length && this.zeigt.length < this.hoechstens()) this.zeig(this.wartet.shift()); },
  ablegen(m) { if (S.post.some(p => p.t === m.t)) return; S.post.unshift({ t:m.t, bild:m.bild, z:Date.now() }); S.post.length = Math.min(S.post.length, 40); S.ungelesen = (S.ungelesen || 0) + 1; },
  bild(i) { if (i.pixel) return `<img class="eigenbild" src="${Werkstatt.adresse(i)}" alt="">`; return i.art === 'kleid' ? `<svg class="stoffprobe" viewBox="14 94 92 50">${kleidung(i)}</svg>` : i.bild; },
  ding(i, tu, a, unten, extra = '', aus = false) { return `<button class="ding" data-tu="${tu}" data-a="${a}" ${aus ? 'disabled' : ''}><span class="bild">${this.bild(i)}</span>${esc(i.name)}<small>${unten}</small>${extra}</button>`; },
};
{ const l = document.createElement('div'); l.id = 'links'; document.body.append(l); l.append($('#meldungen')); } // linke Spalte: Führung, Ziel, Aufträge, Meldungen untereinander
window.UI = UI; // kern.js meldet sich hierüber
TU.anfang = () => { S.name = $('#inselname').value.trim() || 'Trubelinsel'; if ($('#efohne')?.checked) window.Einstieg?.aus(); UI.kopf(); TU.editor(); };
TU.zu = () => { UI.offen = null; UI.entwurf = null; UI.weg.length = 0; UI.tief = false; $('#blatt').hidden = true; $('#blatt').innerHTML = ''; UI.platz(); UI.weiter(); Insel.haeuser(); UI.leiste(); speichern(); };
TU.zurueck = () => { const W = UI.weg; if (!UI.tief) W.pop(); const o = W[W.length - 1]; if (!o) return TU.zu(); UI.tief = false; const y = o.y, alt = UI.aufruf; UI.aufruf = o.a; try { TU[o.a[0]](o.a[1]); } finally { UI.aufruf = alt; } const i = $('#blatt .inhalt'); if (i && y) i.scrollTop = y; };

/* ---------- Editor ---------- */
const REITER = {
  kopf:   ['🙂','Gesicht', ['f:haut','t:kopf','r:kopfb','r:kopfl','t:extra']],
  haare:  ['💇','Haare',   ['f:haar','t:haare','t:bart']],
  augen:  ['👁️','Augen',   ['f:auge','t:augen','r:augab','r:aughoch','r:auggr','r:augdreh','t:wimpern','t:brauen','r:brhoch','r:brdreh']],
  mitte:  ['👃','Nase & Mund', ['t:nase','r:nasgr','r:nashoch','t:mund','r:mundgr','r:mundhoch']],
  extras: ['👓','Extras',  ['t:brille','t:schmuck']],
  koerper:['👕','Körper',  ['r:groesse','r:breite','f:ober','t:unten','f:hose','f:schuhe']],
  wesen:  ['💬','Wesen',   []],
};
TU.editor = id => {
  const k = id && person(id);
  if (!k && S.leute.length >= MAX_LEUTE) return UI.meldung('Alle Häuser sind bewohnt!', '🏝️');
  UI.entwurf = k ? structuredClone(k) : { name:'', look:zufallsLook(), wesen:Object.fromEntries(WESEN.map(w => [w.id, 2])), kind:false, romantik:true, ich:!S.leute.some(k => k.ich), stimme:5 };
  UI.reiter = 'kopf'; UI.edDreh = null; malEditor(true);
};
function edFeld(f) {
  const e = UI.entwurf, l = e.look, [art, n] = f.split(':');
  if (art === 'r') return `<div class="feld quer"><label for="r_${n}">${REGLER[n]}</label><input type="range" id="r_${n}" data-regler="${n}" min="0" max="10" step=".5" value="${l[n]}"></div>`;
  if (art === 'f') return `<div class="feld"><b>${FARBFELD[n]}</b><div class="farben">${PALETTE[n].map((c, i) => `<button data-tu="edFarbe" data-a="${n}:${c}" class="${l[n] === c ? 'an' : ''}" style="background:${c}" aria-label="${FARBFELD[n]} ${i + 1}"></button>`).join('')}<label class="frei" title="Eigene Farbe">🎨<input type="color" data-farbe="${n}" value="${l[n]}" aria-label="${FARBFELD[n]} frei wählen"></label></div></div>`;
  const ganz = n === 'unten';
  return `<div class="feld"><b>${TEILNAMEN[n]}</b><div class="teile ${ganz ? 'ganz' : ''}">${Array.from({ length:TEILE[n] }, (_, i) => `<button data-tu="edTeil" data-a="${n}:${i}" class="${l[n] === i ? 'an' : ''}" aria-label="${TEILNAMEN[n]} ${i + 1}">${figur({ look:{ ...l, [n]:i } }, '', !ganz)}</button>`).join('')}</div></div>`;
}
function malEditor(oben) {
  const e = UI.entwurf, l = e.look, alt = oben ? 0 : $('.edfelder')?.scrollTop || 0;
  const wesen = `<div class="feld"><label><input type="checkbox" id="edIch" ${e.ich ? 'checked' : ''}> ⭐ Das bin ich</label></div><div class="feld"><label><input type="checkbox" id="edKind" ${e.kind ? 'checked' : ''}> ist ein Kind</label></div><div class="feld"><label><input type="checkbox" id="edRomantik" ${e.romantik && !e.kind ? 'checked' : ''} ${e.kind ? 'disabled' : ''}> kann sich verlieben</label></div>
    <div class="feld quer"><label for="edStimme">Stimme tief bis hoch</label><input type="range" id="edStimme" min="0" max="9" value="${e.stimme}"></div><div class="feld quer"><label for="edTempo">Sprechtempo</label><input type="range" id="edTempo" min="0" max="10" value="${e.sprechtempo ?? 5}"></div><div class="feld reihe"><button class="knopf hell" data-tu="edSprecher">🗣️ Andere Stimme</button><button class="knopf" data-tu="edProbe">▶ Anhören</button></div>
    ${WESEN.map(w => `<div class="feld wesen"><span>${w.links}</span><input type="range" data-wesen="${w.id}" min="0" max="4" value="${e.wesen[w.id]}" aria-label="${w.links} bis ${w.rechts}"><span>${w.rechts}</span></div>`).join('')}<p class="mitte">Persönlichkeit: <b id="edTyp">${typVon(e)}</b></p>`;
  UI.blatt(e.id ? 'Bewohner ändern' : 'Neuer Bewohner', `<div class="editor"><div class="vorschau"><canvas id="edBild" width="460" height="520" aria-label="Vorschau, zum Drehen ziehen"></canvas><small>↔ ziehen zum Drehen</small><input type="text" id="edName" maxlength="14" value="${esc(e.name)}" placeholder="Name" aria-label="Name"><button class="knopf hell" data-tu="edWuerfel">🎲 Zufall</button><button class="knopf wichtig" data-tu="edFertig">${e.id ? 'Speichern' : 'Einziehen!'}</button>${S.leute.length ? '<button class="knopf hell" data-tu="zu">Abbrechen</button>' : ''}</div>
    <div class="edrechts"><div class="reiter">${Object.entries(REITER).map(([r, [b, n]]) => `<button data-tu="edReiter" data-a="${r}" class="${UI.reiter === r ? 'an' : ''}"><i>${b}</i>${n}</button>`).join('')}</div><div class="edfelder">${UI.reiter === 'wesen' ? wesen : REITER[UI.reiter][2].map(edFeld).join('')}</div></div></div>`, true);
  $('#blatt .karte').classList.add('breit'); if (!oben) $('#blatt .karte').style.animation = 'none';
  $('.edfelder').scrollTop = alt; const a3 = Atelier.vorschau($('#edBild'), e), neu = () => a3.neu(), an = (q, ev, f) => { const x = $(q); if (x) x[ev] = f; };
  a3.nah = !['koerper','wesen'].includes(UI.reiter); a3.dreh = UI.edDreh?.dreh || 0; a3.n = UI.edDreh ? UI.edDreh.n : +a3.nah; UI.edDreh = a3;
  $('#edName').oninput = x => e.name = x.target.value;
  document.querySelectorAll('[data-regler]').forEach(r => { r.oninput = () => { l[r.dataset.regler] = +r.value; neu(); }; });
  document.querySelectorAll('[data-farbe]').forEach(r => { r.oninput = () => { l[r.dataset.farbe] = r.value; neu(); }; r.onchange = () => malEditor(); });
  document.querySelectorAll('[data-wesen]').forEach(r => r.oninput = () => { e.wesen[r.dataset.wesen] = +r.value; $('#edTyp').textContent = typVon(e); });
  an('#edStimme', 'onchange', x => { e.stimme = +x.target.value; Ton.sprich(e, 'Hallo, so klinge ich!'); }); an('#edTempo', 'onchange', x => { e.sprechtempo = +x.target.value; TU.edProbe(); }); an('#edIch', 'onchange', x => e.ich = x.target.checked);
  an('#edKind', 'onchange', x => { e.kind = x.target.checked; if (e.kind) e.romantik = false; malEditor(); }); an('#edRomantik', 'onchange', x => e.romantik = x.target.checked);
}
TU.edProbe = () => Ton.sprich(UI.entwurf, 'Hallo! So klinge ich. Gefällt dir das?'); TU.edSprecher = () => { const e = UI.entwurf; e.sprecher = ((e.sprecher || 0) + 1) % (window.Stimme?.bereit ? 4 : Math.max(1, Ton.stimmen().length)); if (Ton.stimmen().length < 2) e.stimme = (e.stimme + 3) % 10; malEditor(); TU.edProbe(); };
TU.edReiter = r => { UI.reiter = r; malEditor(); $('.edfelder').scrollTop = 0; };
TU.edWuerfel = () => { UI.entwurf.look = zufallsLook(); malEditor(); };
TU.edFarbe = a => { const [f, c] = a.split(':'); UI.entwurf.look[f] = c; malEditor(); };
TU.edTeil = a => { const [t, i] = a.split(':'); UI.entwurf.look[t] = +i; malEditor(); };
TU.edFertig = () => {
  const e = UI.entwurf; e.name = e.name.trim(); if (!e.name) { $('#edName').focus(); return UI.meldung('Dein Bewohner braucht noch einen Namen.', '🏷️'); }
  let k = e.id && person(e.id);
  if (k) { Object.assign(k, { name:e.name, look:e.look, wesen:e.wesen, kind:e.kind, romantik:e.romantik, stimme:e.stimme, sprecher:e.sprecher, sprechtempo:e.sprechtempo, ich:e.ich });
    if (!k.romantik) for (const o of S.leute) if (o !== k) { const z = bez(k, o); z.paar = false; z.v = 0; if (o.wunsch?.typ === 'herz' && o.wunsch.wer === k.id) o.wunsch = null; }
    if (!k.romantik && k.wunsch?.typ === 'herz') k.wunsch = null;
  } else k = neuerBewohner(e);
  if (k.ich) for (const o of S.leute) if (o !== k) o.ich = false;
  UI.entwurf = null; speichern(); Insel.haeuser(); Insel.laeufer(); Ton.gut(); TU.besuch(k.id);
};

/* ---------- Haus ---------- */
TU.besuch = (id, _, text, laune) => {
  const k = person(id); if (!k) return TU.zu(); UI.offen = id; const w = k.wunsch && WUNSCH[k.wunsch.typ];
  if (text === undefined) text = k.belohnung ? 'Ich bin gewachsen! Also innerlich.' : w ? w.t(k) : plaudern(k);
  laune = laune ?? (schlaeft(k) ? 'schlaf' : k.wunsch?.typ === 'frieden' || k.freude < 25 ? 'traurig' : k.wunsch?.typ === 'herz' ? 'verliebt' : '');
  const extra = Haken.sammle('besuch', k), oben = h => /wichtig|data-tu="steuern"/.test(h); UI.blatt('Bei ' + k.name, `<div class="zimmer"><canvas id="raum3d" width="1240" height="560"></canvas>
    <div class="sagt" id="sagt">${esc(text)}</div><button class="wer" data-tu="stups" data-a="${id}" aria-label="${esc(k.name)} anstupsen"></button></div>
    <div class="werte"><label>Laune<div class="balken"><i style="width:${k.freude}%"></i></div></label><label>Satt<div class="balken"><i style="width:${100 - k.hunger}%;background:#6fb98f"></i></div></label><label>Stufe ${k.stufe}<div class="balken"><i style="width:${k.xp}%;background:#9a80cf"></i></div></label></div>
    <div class="reihe">${k.belohnung ? `<button class="knopf wichtig" data-tu="lohn" data-a="${id}">🎁 Geschenk aussuchen</button>` : w ? `<button class="knopf wichtig" data-tu="helfen" data-a="${id}">${w.bild} ${w.knopf}</button>` : ''}
    ${schlaeft(k) ? '' : `<button class="knopf" data-tu="gib" data-a="${id}:essen">🍽️ Füttern</button><button class="knopf" data-tu="gib" data-a="${id}:kleid">👕 Anziehen</button><button class="knopf" data-tu="gib" data-a="${id}:deko">🪴 Möbel schenken</button>`}${extra.filter(oben).join('')}</div>
    <details class="nochmehr" ${UI.nochmehr ? 'open' : ''}><summary class="knopf hell">Noch mehr mit ${esc(k.name)}</summary><div class="reihe"><button class="knopf hell" data-tu="akte" data-a="${id}">📖 Steckbrief</button><button class="knopf hell" data-tu="hausbau" data-a="${id}">🔨 Haus bauen</button>${extra.filter(x => !oben(x)).join('')}</div></details>`); $('#blatt .nochmehr').ontoggle = e => { UI.nochmehr = e.target.open; };
  UI.zimmer = Atelier.zimmer($('#raum3d'), k, laune, schlaeft(k) ? 'schlaf' : laune === 'froh' ? 'hopp' : ''); if (laune === 'froh') setTimeout(() => { UI.zimmer.bewegt = 'ja'; }, 1300); $('#blatt .karte').classList.add('hausblatt');
  Ton.sprich(k, text);
};
function plaudern(k) { let t; for (let i = 0; i < 12; i++) { t = Haken.erster('plaudern', k) ?? plaudernKern(k); if (!S.vorlesen || !window.Stimme?.bereit || t === k.spruch || Stimme.kann(k, Ton.sprechtext(t))) break; } return t; } // lieber etwas sagen, das als Aufnahme da ist
function plaudernKern(k) {
  if (k.spruch && Math.random() < .25) return k.spruch; if (k.hunger > 75) return waehle(REDEN.hunger); if (k.freude < 25) return waehle(REDEN.traurig); if (partner(k) && Math.random() < .3) return waehle(REDEN.liebe);
  const ich = S.leute.find(o => o.ich && o !== k); if (ich && Math.random() < .2) return satz(waehle(['Ich habe vorhin {a} getroffen. Die Frisur sitzt!','{a} hat hier wohl das Sagen, oder?','Ob {a} heute noch vorbeikommt?']), ich);
  if (Math.random() < .3) return satz('Alle reden über {w}. Ich auch!'); const w = waehle(WESEN).id; return Math.random() < .5 && k.wesen[w] !== 2 ? REDEN[w][k.wesen[w] > 2 ? 0 : 1] : waehle(REDEN.hallo);
}
TU.stups = id => { const k = person(id); if (schlaeft(k)) return; const t = plaudern(k); $('#sagt').textContent = t; const q = UI.zimmer; q.bewegt = 'hopp'; setTimeout(() => { q.bewegt = 'ja'; }, 900); Ton.sprich(k, t); };
TU.akte = id => { const k = person(id), g = Object.entries(k.geschmack).filter(([i]) => ALLES[i]), liste = n => g.filter(x => x[1] === n).map(([i]) => esc(ALLES[i].name)).join(', ') || 'noch unbekannt';
  UI.blatt('Steckbrief: ' + k.name, `<p><b>Persönlichkeit:</b> ${typVon(k)}${k.ich ? ' · ⭐ Das bist du!' : ''}</p><p><b>Wesen:</b> ${WESEN.map(w => ['sehr ' + w.links, w.links, 'mal so, mal so', w.rechts, 'sehr ' + w.rechts][k.wesen[w.id]]).join(' · ')}</p><p><b>Leibspeise:</b> ${liste(4)}<br><b>Igitt:</b> ${liste(0)}</p><h3>Beziehungen</h3>${S.leute.filter(o => o !== k).map(o => { const [b, n] = stand(k, o); return `<div class="zeile">${figur(o, '', true)}<b style="width:120px">${esc(o.name)}</b><span style="width:150px">${b} ${n}</span><div class="balken"><i style="width:${bez(k, o).w}%"></i></div></div>`; }).join('') || '<p>Noch wohnt hier sonst niemand.</p>'}${Haken.sammle('akte', k).join('')}
  <p class="reihe" style="margin-top:18px"><button class="knopf hell" data-tu="besuch" data-a="${id}">Zurück</button><button class="knopf hell" data-tu="editor" data-a="${id}">✏️ Aussehen ändern</button><button class="knopf hell" data-tu="auszugFrage" data-a="${id}">⛵ Ausziehen lassen</button></p>`); };
TU.auszugFrage = id => UI.blatt('Wirklich ausziehen?', `<div class="mitte"><p><b>${esc(person(id).name)}</b> segelt dann für immer davon. Das lässt sich nicht rückgängig machen.</p><div class="reihe"><button class="knopf hell" data-tu="akte" data-a="${id}">Nein, bleib hier!</button><button class="knopf wichtig" data-tu="auszug" data-a="${id}">Ja, tschüss</button></div></div>`);
TU.auszug = id => { const n = person(id).name; Haken.los('auszug', person(id)); for (const m in S.m || {}) if (S.m[m]?.je) delete S.m[m].je[id]; S.leute = S.leute.filter(k => k.id !== id); for (const p in S.bez) if (p.split('|').includes(id)) delete S.bez[p]; for (const k of S.leute) if (k.wunsch?.wer === id) k.wunsch = null; melde(n + ' ist mit einem Boot davongesegelt.', '⛵'); TU.zu(); Insel.laeufer(); if (!S.leute.length) TU.editor(); };

/* ---------- Schenken ---------- */
TU.gib = a => {
  const [id, art] = a.split(':'), k = person(id), arten = art === 'kleid' ? ['kleid','hut'] : [art], l = Object.keys(S.beutel).map(i => ALLES[i]).filter(i => i && arten.includes(i.art)), eigen = art === 'kleid' ? k.schrank.map(i => ALLES[i]).filter(Boolean) : [];
  const laden = { essen:'markt', kleid:'schneider', deko:'troedel' }[art], o = ORTE.find(o => o.id === laden), auf = S.leute.length >= o.ab;
  UI.blatt({ essen:'Was gibt es zu essen?', kleid:'Was soll es sein?', deko:'Was kommt ins Haus?' }[art], `${l.length ? `<div class="gitter">${l.map(i => UI.ding(i, 'schenk', id + ':' + i.id, '× ' + S.beutel[i.id], `<span class="merk">${['🤢','😐','🙂','😋','💖'][k.geschmack[i.id]] || ''}</span>`)).join('')}</div>` : '<p>Davon ist nichts im Beutel.</p>'}
  ${eigen.length ? `<h3>Aus dem Schrank</h3><div class="gitter">${eigen.map(i => UI.ding(i, 'anziehen', id + ':' + i.id, k.kleid === i.id || k.hut === i.id ? 'ausziehen' : 'anziehen')).join('')}</div>` : ''}
  <p class="reihe" style="margin-top:18px"><button class="knopf hell" data-tu="besuch" data-a="${id}">Zurück</button>${auf ? `<button class="knopf" data-tu="ort" data-a="${laden}">Zum Laden: ${o.name}</button>` : `<span>${o.name} öffnet ab ${o.ab} Bewohnern.</span>`}</p>`);
};
TU.anziehen = a => { const [id, i] = a.split(':'), k = person(id), f = ALLES[i].art === 'hut' ? 'hut' : 'kleid'; k[f] = k[f] === i ? null : i; speichern(); TU.besuch(id, null, k[f] ? 'Na, wie sehe ich aus?' : 'Oh, das zieht ein bisschen.', 'froh'); };
TU.schenk = a => {
  const [id, i] = a.split(':'), k = person(id), item = ALLES[i]; if (!k || !S.beutel[i]) return; geben(i, -1);
  const g = geschmack(k, item), m = MEINUNG[g]; k.geschmack[i] = g; Haken.los('geschenk', k, item, g); const wunsch = k.wunsch?.typ === item.art || (item.art === 'hut' && k.wunsch?.typ === 'kleid');
  if (item.art === 'essen') k.hunger = Math.max(0, k.hunger - (g ? 45 : 8)); else if (item.art === 'deko') { k.deko.push(i); if (k.deko.length > 120) geben(k.deko.shift()); } else { if (!k.schrank.includes(i)) k.schrank.push(i); k[item.art === 'hut' ? 'hut' : 'kleid'] = i; }
  const lohn = [3, 6, 10, 16, 30][g] + (item.art === 'essen' ? 0 : Math.round(item.preis * .4)); geld(lohn); let auf = erleben(k, m.xp, m.f); if (wunsch && g) auf = erfuellt(k, 20, 15) || auf;
  auf ? Ton.stufe() : g > 1 ? Ton.gut() : Ton.schlecht(); speichern();
  TU.besuch(id, null, satz(item.art === 'essen' ? m.t : ['{n} würde das nie freiwillig nehmen.','{n} sagt höflich danke.','{n} nickt zufrieden.','{n} dreht sich im Kreis vor Freude!','{n} will das nie wieder hergeben!'][g], k) + ' +' + lohn + ' 🪙', m.laune);
};
TU.lohn = id => UI.blatt('Geschenk zum Aufstieg', `<div class="gitter"><button class="ding" data-tu="lohnNimm" data-a="${id}:spruch"><span class="bild">💬</span>Eigener Spruch<small>Du legst die Worte in den Mund</small></button><button class="ding" data-tu="lohnNimm" data-a="${id}:tapete"><span class="bild">🎨</span>Neue Tapete<small>Frischer Wind im Haus</small></button><button class="ding" data-tu="lohnNimm" data-a="${id}:geld"><span class="bild">🪙</span>80 Taler<small>Für die Reisekasse</small></button></div>`);
TU.lohnNimm = a => { const [id, was] = a.split(':'), k = person(id); if (!k.belohnung) return;
  if (was === 'spruch') return UI.blatt('Eigener Spruch', `<p>Was soll ${esc(k.name)} ab jetzt öfter sagen?</p><input type="text" id="spruch" maxlength="60" value="${esc(k.spruch)}"><p><button class="knopf wichtig" data-tu="spruchOk" data-a="${id}">Beibringen</button></p>`);
  k.belohnung--; if (was === 'geld') geld(80); else k.tapete = (k.tapete + 1 + zufall(TAPETEN.length - 1)) % TAPETEN.length; Ton.gut(); speichern(); TU.besuch(id, null, 'Danke! Das ist toll!', 'froh'); };
TU.spruchOk = id => { const k = person(id), t = $('#spruch').value.trim(); if (!t || !k.belohnung) return; k.spruch = t; k.belohnung--; speichern(); TU.besuch(id, null, t, 'froh'); };

/* ---------- Läden und Orte ---------- */
TU.ort = id => { const o = ORTE.find(o => o.id === id); if (S.leute.length < o.ab) return UI.meldung(o.name + ' öffnet, sobald ' + o.ab + ' Leute hier wohnen.', '🔒');
  if (Orte.extra[id]) return Orte.extra[id].tu(); if (id === 'herz') return TU.herz(); if (id === 'buehne') return TU.konzert();
  const alle = { markt:ESSEN, schneider:[...KLEIDER, ...HUETE], troedel:DEKO }[id], tag = Math.floor(Date.now() / 864e5), n = id === 'markt' ? 14 : 9;
  const l = [...alle].sort((a, b) => streu(a.id + tag) - streu(b.id + tag)).slice(0, n); const w = { markt:'essen', schneider:'kleid', troedel:'deko' }[id]; l.push(...Object.values(ALLES).filter(i => i.eigen && i.art === w));
  UI.blatt(o.name, `<p>Heute im Angebot. Morgen liegt hier etwas anderes. Du hast <b>${S.perlen} 🪙</b>.</p><div class="gitter">${l.map(i => UI.ding(i, 'kauf', id + ':' + i.id, i.preis + ' 🪙', S.beutel[i.id] ? `<span class="zahl">${S.beutel[i.id]}</span>` : '', S.perlen < i.preis)).join('')}</div>${UI.offen ? `<p><button class="knopf hell" data-tu="besuch" data-a="${UI.offen}">Zurück zum Haus</button></p>` : ''}`); };
TU.kauf = a => { const [ort, i] = a.split(':'), p = ALLES[i].preis; if (S.perlen < p) return; geld(-p); geben(i); speichern(); const s = $('#blatt .inhalt').scrollTop; TU.ort(ort); $('#blatt .inhalt').scrollTop = s; };
const auswahl = (id, bis) => `<select id="${id}" class="knopf hell">${S.leute.map((k, i) => `<option value="${k.id}" ${i === bis ? 'selected' : ''}>${esc(k.name)}</option>`).join('')}</select>`;
TU.herz = () => UI.blatt('Liebesturm', `<div class="mitte"><p>Das große Fernrohr sieht, wie gut zwei Leute zusammenpassen.</p><div class="reihe">${auswahl('hA', 0)} <span style="font-size:30px">💗</span> ${auswahl('hB', 1)}</div><p><button class="knopf wichtig" data-tu="messen">Nachsehen</button></p><div id="hErg"></div></div>`);
TU.messen = () => { const a = person($('#hA').value), b = person($('#hB').value); if (a === b) return $('#hErg').textContent = 'Mit sich selbst kommt ' + a.name + ' meistens gut aus.'; const p = passt(a, b); Ton.gut();
  $('#hErg').innerHTML = `<div class="reihe"><span style="width:120px">${figur(a)}</span><b style="font-size:46px">${p} %</b><span style="width:120px">${figur(b)}</span></div><p>${p > 80 ? 'Wie Topf und Deckel!' : p > 55 ? 'Das könnte richtig nett werden.' : p > 30 ? 'Mit etwas Geduld klappt das.' : 'Oh je. Da fliegen die Fetzen.'} Zurzeit: ${stand(a, b).join(' ')}</p>`; };
TU.leute = () => { UI.offen = null; UI.blatt('Alle Bewohner (' + S.leute.length + ' von ' + MAX_LEUTE + ')', `<div class="gitter">${S.leute.map(k => `<button class="ding person" data-tu="besuch" data-a="${k.id}">${figur(k, schlaeft(k) ? 'schlaf' : '')}${esc(k.name)}<small>Stufe ${k.stufe}</small><span class="merk">${k.belohnung ? '🎁' : k.wunsch ? WUNSCH[k.wunsch.typ].bild : ''}</span></button>`).join('')}${S.leute.length < MAX_LEUTE ? '<button class="ding person" data-tu="editor"><span class="bild" style="height:104px;line-height:104px">➕</span>Neu einziehen</button>' : ''}</div>`); };
TU.beutel = () => { const l = Object.keys(S.beutel).map(i => ALLES[i]).filter(Boolean); UI.blatt('Beutel', l.length ? `<p>Besuche jemanden, um etwas zu verschenken.</p><div class="gitter">${l.map(i => `<div class="ding"><span class="bild">${UI.bild(i)}</span>${esc(i.name)}<small>× ${S.beutel[i.id]}</small></div>`).join('')}</div>` : '<p>Der Beutel ist leer. Ab zum Inselmarkt!</p>') || $('#blatt .inhalt').insertAdjacentHTML('beforeend', '<p class="reihe"><button class="knopf" data-tu="ort" data-a="markt">🛍️ Zum Inselmarkt</button><button class="knopf hell" data-tu="leute">👥 Jemanden besuchen</button></p>'); };
TU.post = () => { S.ungelesen = 0; UI.leiste(); UI.blatt('Inselnachrichten', S.post.map(p => `<div class="zeile"><span style="font-size:28px">${esc(p.bild)}</span><span>${esc(p.t)}<br><small>${new Date(p.z).toLocaleString('de-DE', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' })} Uhr</small></span></div>`).join('') || '<p>Es rauscht nur.</p>'); };
TU.mehr = () => UI.blatt('Mehr', `<h3 style="margin-top:0">Ton</h3><div class="reihe"><button class="knopf" data-tu="tonAn">${S.ton ? '🔊 Ton an' : '🔇 Ton aus'}</button><button class="knopf" data-tu="stimmeArt">🗣️ Stimmen: ${S.vorlesen ? 'vorlesen' : 'Gebrabbel'}</button></div><h3>Spiel</h3><div class="reihe">${Haken.sammle('mehr').join('')}</div><h3>Inselwörter</h3><p>Darüber reden, träumen und singen deine Bewohner. Ein Klick löscht ein Wort.</p><div class="reihe">${S.worte.map((w, i) => `<button class="knopf hell" data-tu="wortWeg" data-a="${i}" ${S.worte.length < 2 ? 'disabled' : ''}>${esc(w)} ✕</button>`).join('')}</div>
  <h3>Spielstand</h3><div class="reihe"><button class="knopf hell" data-tu="sichern">💾 Als Datei sichern</button><label class="knopf hell">📂 Datei laden<input type="file" id="datei" accept=".json" hidden></label></div>`) || ($('#datei').onchange = async e => { try { const r = JSON.parse(await e.target.files[0].text()); if (!gueltig(r)) throw 0; S = einsetzen(r); speichern(); location.reload(); } catch { UI.meldung('Diese Datei ist kein Trubelinsel-Spielstand.', '⚠️'); } });
TU.tonAn = () => { S.ton = !S.ton; speichern(); TU.mehr(); }; TU.stimmeArt = () => { S.vorlesen = !S.vorlesen; speichern(); TU.mehr(); };
TU.wortWeg = i => { if (S.worte.length > 1) S.worte.splice(+i, 1); TU.mehr(); };
TU.sichern = () => { speichern(); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type:'application/json' })); a.download = 'trubelinsel-spielstand.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
TU.erleben = () => window.Einstieg?.erleben();
TU.erlebe = i => Menue.l[+i].tu();
