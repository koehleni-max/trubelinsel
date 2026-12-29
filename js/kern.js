'use strict';
// Spielstand, Wünsche, Beziehungen, Zeitablauf. Keine Anzeige hier drin.
let PLATZ = 'trubelinsel-1'; const MAX_LEUTE = HUETTEN.length;
let S = null;
const WELTFASSUNG = 2; // 1 (oder fehlend) = kleine Insel bis Dezember 2026, 2 = weite Insel (alle Weltkoordinaten mal 1,7)
const neuerStand = () => ({ v:1, weltfassung:WELTFASSUNG, modus:'karriere', name:'', perlen:150, leute:[], bez:{}, beutel:{ brot:2, apfel:2, keks:1 }, post:[], worte:['Käsefüße','Donnerwetter','Pantoffeln'], ton:true, vorlesen:true, zuletzt:Date.now(), nr:1 });
function speichern() { S.zuletzt = Date.now(); try { localStorage.setItem(PLATZ, JSON.stringify(S)); speichern.voll = false; } catch (e) { console.warn('Speichern ging nicht', e); if (!speichern.voll && window.UI) { speichern.voll = true; UI.meldung('Dein Spielstand passt gerade nicht in den Speicher des Browsers. Sichere ihn unter „Mehr“ als Datei.', '⚠️'); } } }
// Was sich nicht laden lässt, wird nie überschrieben, sondern unter trubelinsel-sicherung-… aufgehoben
function sichern(text, teil = '') { try { localStorage.setItem('trubelinsel-sicherung-' + PLATZ.replace(/^trubelinsel-/, '') + teil, text); } catch (e) { console.warn('Sicherung ging nicht', e); } }
const einsetzen = r => Object.assign(neuerStand(), { weltfassung:1 }, r); // ein Stand ohne Merker stammt aus der alten Welt
// Vollständige Kopie eines Stands aus der alten Welt. Schreibt nur auf leere Plätze, liest zurück und vergleicht. Liefert den Schlüssel, sonst null.
function aufheben(text) {
  const grund = 'trubelinsel-altewelt-' + PLATZ.replace(/^trubelinsel-/, ''); aufheben.neu = false;
  for (let i = 1; i <= 30; i++) { const k = grund + (i > 1 ? '-' + i : ''); try { const da = localStorage.getItem(k); if (da === text) return k; if (da !== null) continue; localStorage.setItem(k, text); aufheben.neu = true; if (localStorage.getItem(k) === text) return k; localStorage.removeItem(k); return null; } catch (e) { console.warn('Kopie ging nicht', e); return null; } }
  return null;
}
// Einmal je Stand: Kopie ablegen, dann alles Gespeicherte in die weite Insel umrücken. Ohne Platz für die Kopie reist die alte Lage im Stand selbst mit (S.altlage),
// beides wird in einem Zug geschrieben: Entweder steht danach alles da, oder der alte Stand liegt unberührt auf seinem Platz.
function umzugWelt(roh) {
  if (!window.Weltumzug || S.weltfassung >= WELTFASSUNG) return; const k = aufheben(roh), eben = aufheben.neu, alt = JSON.parse(roh); Weltumzug.ruecke(S, alt); S.weltfassung = WELTFASSUNG;
  const passt = () => { try { localStorage.setItem(PLATZ, JSON.stringify(S)); return true; } catch { return false; } };
  if (k && passt()) return; if (k && eben) try { localStorage.removeItem(k); } catch {}
  if (!k || eben) S.altlage = Weltumzug.lage(alt); passt(); // nicht speichern(): das stellte S.zuletzt auf jetzt, und nachholen() zahlte nichts mehr für die Abwesenheit. Passt es nicht, warnt das nächste speichern()
}
function laden() {
  let roh = null;
  try { roh = localStorage.getItem(PLATZ); const r = JSON.parse(roh); if (gueltig(r)) { S = einsetzen(r); if (S.modus !== 'sandbox') S.modus = 'karriere'; umzugWelt(roh); return true; }
    if (roh) { sichern(roh); const h = heilen(r); roh = null; if (h) { localStorage.setItem(PLATZ, JSON.stringify(h)); if (laden()) { sage('Dein Spielstand hatte eine Macke und wurde repariert. Schau am besten kurz nach, ob alles da ist.'); return true; } } sage('Dieser Spielstand ließ sich nicht öffnen. Eine Kopie davon ist aufgehoben.'); } } catch (e) { console.warn('Spielstand unlesbar', e); }
  if (roh) sichern(roh); S = neuerStand(); return false;
}
const HEXF = /^#[0-9a-f]{6}$/i, sage = t => setTimeout(() => window.UI && UI.meldung(t, '🩹'), 3500);
// Einzelne falsche Werte ersetzen oder weglassen, damit der Rest des Spielstands bleibt. Liefert null, wenn es nicht reicht.
function heilen(r) { try {
  if (!r || r.v !== 1 || !Array.isArray(r.leute)) return null; const n = neuerStand(), z = (o, k, w) => { if (!Number.isFinite(o[k])) o[k] = w; };
  z(r, 'perlen', n.perlen); for (const f of ['post', 'worte']) if (!Array.isArray(r[f])) r[f] = n[f]; for (const f of ['bez', 'beutel']) if (!r[f] || typeof r[f] !== 'object') r[f] = f === 'bez' ? {} : n[f];
  if (r.eigen !== undefined) r.eigen = Array.isArray(r.eigen) ? r.eigen.filter(e => !window.eigenGueltig || eigenGueltig({ eigen:[e] })) : [];
  const gut = q => { try { return !window.bauGueltig || !!bauGueltig({ leute:[], ...q }); } catch { return false; } };
  if (r.bauten !== undefined) r.bauten = Array.isArray(r.bauten) ? r.bauten.filter(b => gut({ bauten:[b] })) : [];
  r.leute = r.leute.filter(k => k && typeof k === 'object' && /^k\d+$/.test(k.id)); for (const k of r.leute) {
    if (typeof k.name !== 'string') k.name = 'Namenlos'; for (const [f, w] of [['hunger', 35], ['freude', 55], ['xp', 0], ['stufe', 1], ['tapete', 0], ['stimme', 1]]) z(k, f, w); for (const f of ['deko', 'schrank']) if (!Array.isArray(k[f])) k[f] = [];
    if (!k.wesen || typeof k.wesen !== 'object') k.wesen = {}; for (const w of WESEN) z(k.wesen, w.id, 2);
    const l = zufallsLook(); if (!k.look || typeof k.look !== 'object') k.look = l; for (const f in FARBFELD) if (!HEXF.test(k.look[f])) k.look[f] = l[f]; for (const t in TEILE) if (!(Number.isInteger(k.look[t]) && k.look[t] >= 0 && k.look[t] < TEILE[t])) k.look[t] = l[t]; for (const t in REGLER) z(k.look, t, l[t]);
    if (k.stellen !== undefined) k.stellen = Array.isArray(k.stellen) ? k.stellen.filter(s => gut({ leute:[{ stellen:[s] }] })) : []; if (k.haus && !gut({ leute:[{ haus:k.haus }] })) delete k.haus;
  }
  return gueltig(r) ? r : null;
} catch (e) { console.warn('Heilen ging nicht', e); return null; } }
function gueltig(r) { // auch für eingelesene Dateien: nur saubere Werte durchlassen
  return !!r && r.v === 1 && Array.isArray(r.leute) && (!window.eigenGueltig || eigenGueltig(r)) && (!window.bauGueltig || bauGueltig(r)) && Array.isArray(r.leute) && r.leute.length <= MAX_LEUTE && Array.isArray(r.post) && Array.isArray(r.worte) && !!r.bez && !!r.beutel && Number.isFinite(r.perlen)
    && r.leute.every(k => /^k\d+$/.test(k.id) && typeof k.name === 'string' && k.look && Object.keys(FARBFELD).every(f => HEXF.test(k.look[f]))
      && Object.keys(TEILE).every(t => Number.isInteger(k.look[t]) && k.look[t] >= 0 && k.look[t] < TEILE[t]) && Object.keys(REGLER).every(t => Number.isFinite(k.look[t]))
      && k.wesen && WESEN.every(w => Number.isFinite(k.wesen[w.id])) && Array.isArray(k.deko) && Array.isArray(k.schrank) && ['hunger','freude','xp','stufe','tapete','stimme'].every(z => Number.isFinite(k[z])));
}
const person = id => S.leute.find(k => k.id === id);
function streu(t) { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); return (h ^ h >>> 15) >>> 0; }
const satz = (t, a, b, w) => t.replaceAll('{n}', a ? a.name || 'jemand' : '').replaceAll('{a}', a ? a.name || 'jemand' : '').replaceAll('{b}', b ? b.name || 'jemand' : 'eine Möwe').replaceAll('{w}', '„' + (w || waehle(S.worte)) + '“');
function neuerBewohner(e) {
  const k = { id:'k' + S.nr++, name:e.name, look:e.look, wesen:e.wesen, kind:!!e.kind, ich:!!e.ich, romantik:!!e.romantik && !e.kind, stimme:e.stimme, sprecher:e.sprecher || 0, sprechtempo:e.sprechtempo ?? 5,
    hunger:35, freude:55, xp:0, stufe:1, kleid:null, hut:null, schrank:[], deko:[], tapete:zufall(5), geschmack:{}, spruch:'', wunsch:null };
  S.leute.push(k); k.wunsch = { typ:'essen' }; melde(k.name + ' ist auf die Insel gezogen!', '🏠'); Haken.los('einzug', k); speichern(); return k;
}
function melde(t, bild = '📰') { S.post.unshift({ t, bild, z:Date.now() }); S.post.length = Math.min(S.post.length, 40); if (window.UI) UI.meldung(t, bild); }
function geben(id, n = 1) { S.beutel[id] = (S.beutel[id] || 0) + n; if (S.beutel[id] <= 0) delete S.beutel[id]; }
function geld(n) { S.perlen = Math.max(0, S.perlen + n); if (window.UI) UI.kopf(); }

/* ---------- Geschmack ---------- */
function geschmack(k, item) { const h = streu(k.id + k.name + item.id) % 100; return h < 11 ? 0 : h < 30 ? 1 : h < 64 ? 2 : h < 90 ? 3 : 4; }
function erleben(k, xp, freude) {
  k.freude = Math.max(0, Math.min(100, k.freude + freude)); k.xp += xp;
  if (k.xp >= 100) { k.xp -= 100; k.stufe++; k.belohnung = (k.belohnung || 0) + 1; return true; }
  return false;
}

/* ---------- Beziehungen ---------- */
const paarId = (a, b) => [a.id, b.id].sort().join('|');
function bez(a, b) { return S.bez[paarId(a, b)] || (S.bez[paarId(a, b)] = { w:0, v:0, streit:false, paar:false }); }
function passt(a, b) {
  const diff = WESEN.reduce((s, w) => s + Math.abs(a.wesen[w.id] - b.wesen[w.id]), 0);
  return Math.max(3, Math.min(99, 92 - diff * 5 + streu(paarId(a, b)) % 23 - 11));
}
function stand(a, b) {
  const z = bez(a, b);
  if (z.streit) return ['💢','zerstritten']; if (z.paar) return ['💞','ein Paar'];
  if (z.w >= 75) return ['🌟','unzertrennlich']; if (z.w >= 40) return ['😊','befreundet']; if (z.w >= 12) return ['👋','bekannt'];
  return ['❔','fremd'];
}
const partner = k => S.leute.find(o => o !== k && S.bez[paarId(k, o)]?.paar);
const darfLieben = (a, b) => !window.Familie?.verwandt?.(a, b) && !a.kind && !b.kind && a.romantik && b.romantik && !partner(a) && !partner(b);
function begegnung(a, b) { const was = Haken.erster('begegnungStatt', a, b) ?? begegnungKern(a, b); Haken.los('begegnung', a, b, was); return was; }
function begegnungKern(a, b) {
  const z = bez(a, b), p = passt(a, b);
  if (z.streit) return null;
  const krach = S.leute.filter(k => k.wunsch?.typ === 'frieden').length;
  if (z.w > 15 && !['frieden','traum'].includes(a.wunsch?.typ) && krach < Math.max(1, S.leute.length / 4) && Math.random() < .035) { z.streit = true; z.w = Math.max(5, z.w - 12); a.wunsch = { typ:'frieden', wer:b.id }; a.freude = Math.max(5, a.freude - 20); b.freude = Math.max(5, b.freude - 20); melde(satz(waehle(STREIT), a, b), '💢'); return 'streit'; }
  const vor = stand(a, b)[1]; z.w = Math.min(100, z.w + 3 + p / 14);
  const nach = stand(a, b)[1];
  if (vor !== nach && nach !== 'bekannt') melde(a.name + ' und ' + b.name + ' sind jetzt ' + nach + '!', '🤝');
  if (darfLieben(a, b) && z.w > 40) { z.v = Math.min(100, z.v + p / 8); if (z.v > 45 && !a.wunsch) { a.wunsch = { typ:'herz', wer:b.id }; melde(a.name + ' schaut dauernd aus dem Fenster und seufzt.', '💗'); } }
  return z.paar ? 'liebe' : 'plausch';
}

/* ---------- Wünsche ---------- */
const nachts = () => { const h = new Date().getHours(); return h >= 22 || h < 7; };
const schlaeft = k => !!k.wunsch && k.wunsch.typ === 'traum';
function neuerWunsch(k) {
  const andere = S.leute.filter(o => o !== k), l = [];
  if (k.hunger > 55) l.push('essen','essen','essen');
  l.push('essen','spiel','wort','traum'); if (nachts()) l.push('traum','traum');
  if (S.leute.length >= 2) l.push('kleid'); if (S.leute.length >= 3) l.push('deko'); if (andere.length) l.push('treffen','treffen');
  Haken.los('wuensche', k, l); const typ = waehle(l), w = { typ }; if (WUNSCH[typ].neu?.(k, w) === false) return;
  if (typ === 'treffen') { const o = andere.filter(o => !bez(k, o).streit); if (!o.length) return; w.wer = waehle(o).id; }
  if (typ === 'wort') w.frage = zufall(WORTFRAGEN.length);
  if (typ === 'spiel') w.spiel = waehle(Object.keys(SPIELE));
  k.wunsch = w;
}
const WUNSCH = {
  essen:   { bild:'🍽️', t:() => 'Ich habe Hunger! Hast du was Leckeres?', knopf:'Etwas zu essen geben' },
  kleid:   { bild:'🧵', t:() => 'Ich bräuchte mal was Neues zum Anziehen.', knopf:'Kleidung schenken' },
  deko:    { bild:'🪑', t:() => 'In meinem Haus fehlt noch irgendwas.', knopf:'Etwas aufstellen' },
  treffen: { bild:'👋', t:k => 'Ich würde gern was mit ' + person(k.wunsch.wer).name + ' machen. Hilfst du mir?', knopf:'Treffen einfädeln' },
  frieden: { bild:'💢', t:k => 'Ich habe Krach mit ' + person(k.wunsch.wer).name + '. Das drückt im Bauch.', knopf:'Beim Vertragen helfen' },
  herz:    { bild:'💗', t:k => 'Ich glaube, ich mag ' + person(k.wunsch.wer).name + ' sehr. Soll ich es sagen?', knopf:'Liebesrat geben' },
  spiel:   { bild:'🎲', t:() => 'Mir ist langweilig. Spielst du mit mir?', knopf:'Mitspielen' },
  wort:    { bild:'💬', t:k => WORTFRAGEN[k.wunsch.frage] || WORTFRAGEN[0], knopf:'Antworten' },
  traum:   { bild:'💤', t:() => waehle(REDEN.schlaf), knopf:'In den Traum gucken' },
};
function erfuellt(k, perlen = 25, xp = 30) { const alt = k.wunsch; k.wunsch = null; Haken.los('erfuellt', k, alt); geld(perlen); const auf = erleben(k, xp, 15); speichern(); return auf; }

/* ---------- Zeit ---------- */
let schlag = 0;
function takt() { if (!S.leute.length) return; taktKern(); Haken.los('takt'); }
function taktKern() { // alle 5 Sekunden
  if (!S.leute.length) return; schlag++;
  for (const k of S.leute) { k.hunger = Math.min(100, k.hunger + .35); if (k.hunger > 85) k.freude = Math.max(10, k.freude - .4); }
  if (schlag % 3 === 0) {
    const offen = S.leute.filter(k => k.wunsch).length, frei = S.leute.filter(k => !k.wunsch);
    if (frei.length && offen < Math.max(2, S.leute.length * .6) && Math.random() < .5) neuerWunsch(waehle(frei));
  }
  if (schlag % 60 === 0) melde(satz(waehle(MELDUNGEN), waehle(S.leute), S.leute.length > 1 ? waehle(S.leute.slice(1)) : null), '📰');
  if (schlag % 4 === 0) speichern();
}
function nachholen() { // was geschah, während das Spiel zu war
  const std = Math.min(24, Math.max(0, (Date.now() - S.zuletzt) / 36e5)); if (std < .2 || !S.leute.length) return 0;
  for (const k of S.leute) { k.hunger = Math.min(100, k.hunger + std * 9); if (!k.wunsch && Math.random() < .3 + std / 8) neuerWunsch(k); }
  if (S.leute.length > 1) for (let i = 0; i < Math.min(8, std * 1.5); i++) { const a = waehle(S.leute); begegnung(a, waehle(S.leute.filter(o => o !== a))); }
  const p = Math.round(std * 4 * S.leute.length); geld(p); speichern(); return p;
}
