'use strict';
// "Sag’s uns": Idee, Gefällt mir nicht, Fehler melden. Geht per POST an "rueckmeldung"; was nicht ankommt, wartet im Browser und wird später von selbst verschickt.
const Rueckmeldung = (() => {
  const ORT = 'trubelinsel-rueckmeldung', LAENGE = 1000, KURZ = 3, WARTEN = 30, $id = i => document.getElementById(i);
  const ART = {
    idee:{ bild:'💡', name:'Idee', frage:'Was würde das Spiel besser machen?', dank:'Danke! Deine Idee ist angekommen.' },
    doof:{ bild:'👎', name:'Gefällt mir nicht', frage:'Was stört dich?', dank:'Danke! Deine Meinung ist angekommen.' },
    fehler:{ bild:'🐞', name:'Fehler melden', frage:'Was ist passiert? Was hast du gerade gemacht?', dank:'Danke! Deine Fehlermeldung ist angekommen.' } };
  /* ---------- Was im Browser aufgehoben wird: wartende Meldungen und angefangene Texte ---------- */
  const text = (t, n) => typeof t === 'string' ? t.slice(0, n) : '', neueId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join('');
  let ersatz = null; // falls der Browser nichts speichern lässt
  function lies() { let r = ersatz; if (!r) try { r = JSON.parse(localStorage.getItem(ORT)); } catch {} const d = { wartet:[], entwurf:{} };
    if (Array.isArray(r?.wartet)) d.wartet = r.wartet.filter(m => m && Object.hasOwn(ART, m.art) && typeof m.text === 'string' && typeof m.id === 'string' && m.id).slice(0, WARTEN).map(m => ({ art:m.art, text:text(m.text, LAENGE), wo:text(m.wo, 200), dazu:text(m.dazu, 600), id:text(m.id, 40) }));
    for (const a in ART) { const e = r?.entwurf?.[a]; if (e && typeof e.text === 'string' && typeof e.id === 'string') d.entwurf[a] = { text:text(e.text, LAENGE), id:text(e.id, 40), weg:text(e.weg, LAENGE) }; } return d; }
  function merke(d) { try { localStorage.setItem(ORT, JSON.stringify(d)); ersatz = null; return true; } catch { ersatz = d; return false; } }
  function aendere(f) { const d = lies(); f(d); return merke(d); }
  /* ---------- Was mitgeschickt wird: Ort und Gerät, keine Namen, kein Spielstand ---------- */
  const pannen = [], panne = t => { t = String(t).replace(/\s+/g, ' ').slice(0, 110); if (pannen[pannen.length - 1] !== t) pannen.push(t); if (pannen.length > 4) pannen.shift(); };
  addEventListener('error', e => { if (e.message) panne(e.message + ' ' + String(e.filename || '').split(/[?#]/)[0].split('/').pop() + ':' + (e.lineno || '')); }); addEventListener('unhandledrejection', e => panne('Promise: ' + (e.reason?.message || e.reason)));
  { const alt = console.error; console.error = (...x) => { try { panne(x.map(y => y?.message || y).join(' ')); } catch {} alt.apply(console, x); }; }
  let bilder = 0, letztes = 0; Haken.auf('bild', () => { const t = performance.now(), d = t - letztes; letztes = t; if (d > 0 && d < 1000) bilder = bilder ? bilder + (1000 / d - bilder) * .04 : 1000 / d; });
  const stand = () => typeof S !== 'undefined' && S && Array.isArray(S.leute) && !$id('hauptmenue') ? S : null;
  // Bewohner heißen oft wie echte Kinder: ihre Namen und der Inselname werden aus den Angaben gestrichen
  function ohneNamen(t) { const s = stand(); if (!s) return t; for (const n of [...s.leute.map(k => k.name), s.name === 'Trubelinsel' ? '' : s.name].filter(n => n && String(n).length > 1).sort((a, b) => b.length - a.length)) t = t.replace(new RegExp('(?<![\\p{L}\\p{N}])' + String(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=s?(?![\\p{L}\\p{N}]))', 'giu'), '…'); return t; }
  function wo() { const s = stand(); if (!s) return 'Hauptmenü'; const l = []; try {
      const m = Leben.modus(), X = Insel.x, g = X.gaeste?.[Leben.ich()?.id], in_ = m === 'innen' ? Leben.innen()?.b : null; l.push(s.modus === 'sandbox' ? 'Sandbox' : 'Karriere');
      if (in_) l.push('innen: ' + (ORTE.find(o => o.id === in_.id)?.name || (in_.art === 'ort' ? in_.id : 'Wohnung')));
      const p = m === 'insel' ? X.ziel : m === 'innen' ? null : g; if (p) { let b = null, d = 1e9; for (const n in X.PLATZ || {}) { const q = X.PLATZ[n], e = Math.hypot(q[0] - p.x, q[1] - p.z); if (e < d) { d = e; b = n; } } l.push((m === 'insel' ? 'Inselansicht' : 'zu Fuß oder unterwegs') + ' bei ' + b + ' (' + [p.x, p.y, p.z].filter(Number.isFinite).map(Math.round).join(', ') + ')'); }
      const f = window.Fahrzeug?.faehrt; if (f) l.push('Fahrzeug: ' + f.e.name + (Fahrzeug.SPIEL.leihe ? ' (Probefahrt)' : '')); if (window.Bahn?.faehrt) l.push('fährt Bahn');
      const b = $id('buehne'); if (b && !b.hidden) l.push('Spiel: ' + (b.querySelector('h1,h2,h3')?.textContent || '?').trim().slice(0, 50));
    } catch (e) { l.push('Ort unklar'); } return ohneNamen(l.join(' · ')).slice(0, 200); }
  function fassung() { let z = 0; for (const s of document.querySelectorAll('script[src*="?v="]')) { const n = parseInt(s.src.split('?v=')[1], 36); if (n > z && n < 1e14) z = n; } return z ? new Date(z).toISOString().slice(0, 16).replace('T', ' ') : 'lokal'; }
  function dazu(art) { const l = ['Fassung ' + fassung(), innerWidth + 'x' + innerHeight + ' @' + (Math.round(devicePixelRatio * 10) / 10), bilder ? Math.round(bilder) + ' Bilder/s' : 'Bilder/s unbekannt', (matchMedia('(pointer:coarse)').matches ? 'Touch' : 'Maus') + (window.Pad?.an ? ' + Controller' : ''), navigator.userAgent.slice(0, 190)]; if (art === 'fehler') l.push('Fehler: ' + (pannen.length ? pannen.slice().reverse().join(' | ') : 'keine')); return ohneNamen(l.join(' · ')).slice(0, 600); }
  /* ---------- Verschicken ---------- */
  async function schick(m) { // 'ok' | 'nein' (Server will den Text nicht) | 'viele' | 'server' | 'netz'
    try { const r = await fetch('rueckmeldung', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ art:m.art, text:m.text, wo:m.wo, dazu:m.dazu, id:m.id, ...(window.PROBE || window.RM_PROBE ? { probe:true } : {}) }), cache:'no-store', signal:AbortSignal.timeout(12000) });
      if (r.status === 200) return (await r.json().catch(() => null))?.ok === 1 ? 'ok' : 'server'; return r.status === 400 ? 'nein' : r.status === 429 ? 'viele' : 'server'; } catch { return 'netz'; } }
  let traegt = false, pause = 0;
  async function nachsenden() { if (traegt || sendet || Date.now() < pause) return; traegt = true; let gut = 0, weg = 0; try { for (let i = 0; i < WARTEN; i++) { const m = lies().wartet[0]; if (!m) break; const r = await schick(m); if (r !== 'ok' && r !== 'nein') { pause = Date.now() + (r === 'viele' ? 600000 : 50000); break; } r === 'ok' ? gut++ : weg++; aendere(d => { d.wartet = d.wartet.filter(x => x.id !== m.id); }); } } finally { traegt = false; }
    if (gut) sage(gut > 1 ? gut + ' aufgehobene Nachrichten sind jetzt angekommen. Danke!' : 'Deine aufgehobene Nachricht ist jetzt angekommen. Danke!'); if (weg) sage('Eine aufgehobene Nachricht konnte leider nicht angenommen werden.', '📭'); }
  const sage = (t, b = '💌') => { if (stand()) UI.meldung(t, b); };
  setTimeout(nachsenden, 9000); setInterval(nachsenden, 60000); addEventListener('online', () => { pause = 0; nachsenden(); });
  /* ---------- Blatt: im Spiel als Fenster, im Hauptmenü auf der Menükarte ---------- */
  const menue = () => document.querySelector('#hauptmenue .hmkarte'), k = (tu, a, t, klasse = '') => `<button class="knopf ${klasse}" data-${menue() ? 'hm' : 'tu'}="${tu}" data-a="${a}">${t}</button>`;
  function zeig(titel, html) { const m = menue(); if (m) m.innerHTML = `<h2>${titel}</h2><div class="rm">${html}</div>`; else UI.blatt(titel, `<div class="rm">${html}</div>`); }
  let ort = '', sendet = false, art = null;
  function wahl() { art = null; ort = wo(); const n = lies().wartet.length;
    zeig('Sag’s uns', `<p>Was möchtest du uns erzählen?</p><div class="rmwahl">${Object.entries(ART).map(([a, x]) => k('rmArt', a, `<i>${x.bild}</i><span>${x.name}<small>${x.frage}</small></span>`, 'rm_' + a)).join('')}</div>${n ? `<p class="rmklein">📮 ${n === 1 ? 'Eine Nachricht wartet' : n + ' Nachrichten warten'} noch hier auf dem Gerät und ${n === 1 ? 'wird' : 'werden'} später von selbst verschickt.</p>` : ''}${menue() ? k('start', '', '← Zurück', 'hell') : ''}`); }
  function feld(a) { if (!Object.hasOwn(ART, a)) return wahl(); if (!art && !ort) ort = wo(); art = a; const x = ART[a];
    zeig(x.bild + ' ' + x.name, `<label class="rmfrage" for="rmtext">${x.frage}</label><textarea id="rmtext" maxlength="${LAENGE}" rows="5" autocomplete="off"></textarea><div class="rmzeile"><span id="rmhinweis" role="status"></span><span id="rmzahl"></span></div><div class="reihe">${k('rmSenden', a, 'Abschicken', 'wichtig')}${k('rueckmeldung', '', 'Zurück', 'hell')}</div><p class="rmklein">Bitte keine echten Namen oder Adressen reinschreiben. Mitgeschickt wird, wo du gerade bist und welches Gerät du nutzt.</p>`);
    const t = $id('rmtext'), zahl = () => { $id('rmzahl').textContent = t.value.length + ' von ' + LAENGE; }; t.value = lies().entwurf[a]?.text || ''; zahl();
    t.addEventListener('input', () => { zahl(); $id('rmhinweis').textContent = ''; aendere(d => { if (t.value) d.entwurf[a] = { ...(d.entwurf[a] || { id:neueId(), weg:'' }), text:t.value }; else delete d.entwurf[a]; }); });
    if (!matchMedia('(pointer:coarse)').matches && !window.Pad?.an) t.focus({ preventScroll:true }); knopfAn(); }
  function knopfAn() { const b = document.querySelector('.rm [data-tu=rmSenden],.rm [data-hm=rmSenden]'); if (b) { b.disabled = sendet; b.textContent = sendet ? 'Wird verschickt …' : 'Abschicken'; } const t = $id('rmtext'); if (t) t.readOnly = sendet; }
  async function senden(a) { const t = $id('rmtext'); if (!t || sendet || !Object.hasOwn(ART, a)) return; const roh = t.value, rein = roh.trim(), hin = z => { const h = $id('rmhinweis'); if (h) h.textContent = z; else sage(z, '📭'); }; if (rein.length < KURZ) { hin('Schreib bitte noch ein bisschen mehr.'); t.focus(); return; }
    let e; aendere(d => { e = d.entwurf[a] || { id:neueId(), weg:'' }; if (e.weg && e.weg !== rein) e.id = neueId(); e.text = roh; e.weg = rein; d.entwurf[a] = e; }); // gleicher Text behält seine Nummer, dann zählt doppeltes Senden nur einmal
    const m = { art:a, text:rein, wo:ort, dazu:dazu(a), id:e.id }; sendet = true; knopfAn(); hin(''); let r; try { r = await schick(m); } finally { sendet = false; } const hier = art === a && $id('rmtext') === t; if (hier) knopfAn();
    if (r === 'nein') return hin('Der Text wurde nicht angenommen. Schreib ihn bitte ein bisschen anders.');
    if (r === 'ok') { aendere(d => { delete d.entwurf[a]; }); hier ? fertig('💌', ART[a].dank) : sage(ART[a].dank); nachsenden(); return; }
    const grund = r === 'netz' ? 'Gerade gibt es keine Verbindung.' : r === 'viele' ? 'Gerade kommen zu viele Nachrichten auf einmal an.' : 'Unser Briefkasten klemmt gerade.'; let voll = false; pause = Date.now() + (r === 'viele' ? 600000 : 50000);
    const behalten = aendere(d => { if (d.wartet.some(x => x.id === m.id)) { delete d.entwurf[a]; return; } if (d.wartet.length >= WARTEN) { voll = true; return; } d.wartet.push(m); delete d.entwurf[a]; });
    if (voll) return hin(grund + ' Es warten schon ' + WARTEN + ' Nachrichten. Dein Text bleibt hier stehen, versuch es später noch einmal.');
    const satz = grund + (behalten ? ' Dein Text ist noch nicht angekommen. Er ist auf diesem Gerät aufgehoben und wird später von selbst verschickt.' : ' Dein Text ist noch nicht angekommen. Lass das Spiel offen, dann versuchen wir es gleich noch einmal.'); hier ? fertig('📮', satz) : sage(satz, '📮'); }
  function fertig(b, t) { art = null; ort = ''; const m = menue(); zeig('Sag’s uns', `<div class="mitte"><div class="rmgross" aria-hidden="true">${b}</div><p id="rmfertig" role="status"></p><div class="reihe">${m ? k('start', '', 'Fertig', 'wichtig') : k('zu', '', 'Fertig', 'wichtig')}${k('rueckmeldung', '', 'Noch etwas sagen', 'hell')}</div></div>`); $id('rmfertig').textContent = t; }
  /* Beim Tippen darf keine Taste das Spiel steuern, Escape schließt immer ganz. Loslassen geht durch, sonst liefe die Figur weiter. */
  addEventListener('keydown', e => { if (!document.querySelector('.rm') || $id('padtasten')) return; if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); return menue() ? Hauptmenue.TUE.start() : TU.zu(); } if (e.target.id === 'rmtext') e.stopImmediatePropagation(); }, true);
  TU.rueckmeldung = () => wahl(); TU.rmArt = a => feld(a); TU.rmSenden = a => { senden(a); }; UI.NAV.push('rueckmeldung', 'rmArt');
  Object.assign(Hauptmenue.TUE, { rueckmeldung:wahl, rmArt:feld, rmSenden:a => { senden(a); } });
  Haken.auf('mehr', () => '<button class="knopf" data-tu="rueckmeldung">💬 Sag’s uns: Idee oder Fehler</button>');
  Stil(`#kopf .sagsuns{margin-left:auto;font-size:17px;white-space:nowrap;background:var(--senf);color:var(--tinte);cursor:pointer}#kopf .titel{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#kopf .perlen{flex:none}@media(max-width:700px){#kopf .sagsuns span{display:none}#kopf .sagsuns{min-width:44px}}
    .rm{display:grid;gap:14px;max-width:640px;margin:0 auto;width:100%}.rm p{margin:0}.rmwahl{display:grid;gap:14px}.rmwahl .knopf{display:flex;gap:16px;align-items:center;text-align:left;font-size:20px;padding:15px 20px;min-height:76px}.rmwahl i{font:normal 34px/1 "Segoe UI Emoji",sans-serif;flex:none}.rmwahl small{display:block;font-size:15px;font-weight:400;opacity:.95}.rmfrage{font-size:19px;font-weight:700}
    #rmtext{width:100%;box-sizing:border-box;min-height:120px;resize:vertical;border:2px solid var(--naht);border-radius:14px;padding:10px 13px;background:#fff;color:var(--tinte);font:inherit;font-size:17px;line-height:1.4;user-select:text}#rmtext:focus{outline:3px solid var(--moos);outline-offset:1px}#rmtext[readonly]{opacity:.6}.rmzeile{display:flex;gap:12px;justify-content:space-between;font-size:15px;margin-top:-6px}#rmhinweis{color:var(--beere2);font-weight:700}#rmzahl{white-space:nowrap;margin-left:auto;font-variant-numeric:tabular-nums}.rmklein{font-size:15px;opacity:.85}.rmgross{font-size:64px;line-height:1.3}#rmfertig{font-size:19px;margin:6px 0 20px}`);
  return { wo, dazu, ohneNamen, lies, nachsenden:() => { pause = 0; return nachsenden(); }, ORT };
})();
window.Rueckmeldung = Rueckmeldung;
