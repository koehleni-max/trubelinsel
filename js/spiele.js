'use strict';
// Was passiert, wenn man einen Wunsch erfüllt: Treffen, Versöhnen, Liebe, Träume, Minispiele, Konzert.
TU.helfen = id => { const k = person(id), w = k.wunsch; if (!w) return TU.besuch(id);
  if (['essen','kleid','deko'].includes(w.typ)) return TU.gib(id + ':' + w.typ);
  if (w.typ === 'spiel') return (SPIELE[w.spiel] || schatten)(id);
  if (w.typ === 'traum') return traum(id); HILFE[w.typ](k, w.wer && person(w.wer)); };
const ergebnis = (titel, k, o, text, l1, l2) => UI.blatt(titel, `<div class="mitte"><div class="reihe"><span style="width:130px">${figur(k, l1)}</span><span style="width:130px">${figur(o, l2 ?? l1)}</span></div><p style="font-size:20px">${esc(text)}</p><button class="knopf wichtig" data-tu="besuch" data-a="${k.id}">Weiter</button></div>`);
const wahl = (k, liste, tu) => `<div class="gitter">${liste.map(([a, b, n]) => `<button class="ding" data-tu="${tu}" data-a="${k.id}:${a}"><span class="bild">${b}</span>${n}</button>`).join('')}</div>`;
const HILFE = {
  wort(k) { UI.blatt(k.name + ' fragt', `<div class="mitte"><span style="display:inline-block;width:110px">${figur(k)}</span><p style="font-size:20px">${WORTFRAGEN[k.wunsch.frage] || WORTFRAGEN[0]}</p><input type="text" id="wort" maxlength="24" style="max-width:340px" placeholder="Ein Wort oder zwei"><p><button class="knopf wichtig" data-tu="wortOk" data-a="${k.id}">Sagen</button></p></div>`); $('#wort').focus(); },
  treffen(k, o) { UI.blatt('Was machen die beiden?', wahl(k, [['drachen','🪁','Drachen steigen lassen'],['angeln','🎣','Socken angeln'],['tee','🫖','Tee trinken'],['burg','🏖️','Sandburg bauen']], 'treffenOk')); },
  frieden(k, o) { UI.blatt('Wie vertragen sie sich?', `<p>${esc(k.name)} und ${esc(o.name)} reden nicht mehr miteinander.</p>` + wahl(k, [['sorry','🙇','Ehrlich entschuldigen'],['keks','🍪','Mit einem Keks'],['witz','🤡','Mit einem Witz']], 'friedenOk')); },
  herz(k, o) { UI.blatt('Wie soll ' + k.name + ' es sagen?', `<p>${esc(k.name)} ist in ${esc(o.name)} verknallt. Überlege, was zu <b>${esc(k.name)}</b> passt!</p>` + wahl(k, [...GESTAENDNIS.map(g => [g.id, g.bild, g.name]), ['warten','⏳','Lieber noch warten']], 'herzOk')); },
};
TU.wortOk = id => { const t = $('#wort').value.trim(), k = person(id); if (!t || !k.wunsch) return; if (!S.worte.includes(t)) S.worte.push(t); if (S.worte.length > 40) S.worte.shift(); erfuellt(k) ? Ton.stufe() : Ton.gut(); TU.besuch(id, null, '„' + t + '“! Das erzähle ich sofort allen!', 'froh'); };
TU.treffenOk = a => { const [id, was] = a.split(':'), k = person(id); if (k.wunsch?.typ !== 'treffen') return; const o = person(k.wunsch.wer), z = bez(k, o), p = passt(k, o), gut = Math.random() * 100 < p + 25; z.w = Math.min(100, z.w + (gut ? 16 : 5)); if (gut && darfLieben(k, o)) z.v = Math.min(100, z.v + p / 5);
  erleben(o, 15, gut ? 12 : 2); erfuellt(k); gut ? Ton.gut() : Ton.schlecht(); const T = { drachen:['Der Drachen fliegt bis zum Mond. Fast.','Der Drachen hängt jetzt im Baum.'], angeln:['Drei Socken gefangen, zwei davon passen zusammen!','Nur ein nasser Schuh. Und beide wollten ihn nicht.'], tee:['Sie schlürfen um die Wette und kichern.','Es wurde sehr still. Der Tee war kalt.'], burg:['Die Burg hat elf Türme und einen Aufzug!','Eine Welle war schneller.'] }[was];
  ergebnis('Ein Nachmittag zu zweit', k, o, T[gut ? 0 : 1] + ' Jetzt: ' + stand(k, o)[1] + '.', gut ? 'froh' : ''); };
TU.friedenOk = a => { const [id, was] = a.split(':'), k = person(id); if (k.wunsch?.typ !== 'frieden') return; const o = person(k.wunsch.wer), z = bez(k, o), ch = { sorry:.65, keks:.6, witz:.25 + o.wesen.quatsch * .16 }[was];
  if (was === 'keks') { if (!S.beutel.keks) return UI.meldung('Dafür brauchst du einen Tröstekeks im Beutel.', '🍪'); geben('keks', -1); }
  if (Math.random() < ch) { z.streit = false; Haken.los('versoehnt', k, o); z.w = Math.min(100, z.w + 10); erleben(o, 10, 25); erfuellt(k, 35, 35); Ton.gut(); melde(k.name + ' und ' + o.name + ' haben sich vertragen.', '🕊️'); ergebnis('Alles wieder gut!', k, o, 'Eine lange Umarmung. Beide müssen ein bisschen schniefen.', 'froh'); } else { Ton.schlecht(); ergebnis('Noch nicht …', k, o, o.name + ' schmollt weiter. Versuch es noch einmal!', 'traurig', 'wut'); } };
TU.herzOk = a => { const [id, was] = a.split(':'), k = person(id); if (k.wunsch?.typ !== 'herz') return; const o = person(k.wunsch.wer), z = bez(k, o);
  if (was === 'warten' || !darfLieben(k, o)) { k.wunsch = null; z.v = 25; speichern(); return TU.besuch(id, null, 'Gut. Ich warte noch ein bisschen.'); }
  const ch = .15 + passt(k, o) / 200 + GESTAENDNIS.find(g => g.id === was).mag(k) * .1;
  if (Math.random() < ch) { z.paar = true; Haken.los('paar', k, o); z.w = Math.min(100, z.w + 15); erleben(o, 30, 40); erfuellt(k, 80, 50); Ton.stufe(); melde(k.name + ' und ' + o.name + ' sind jetzt ein Paar!', '💞'); ergebnis('Ja!', k, o, o.name + ' mag ' + k.name + ' auch. Über der Insel steigt ein Feuerwerk auf.', 'verliebt'); }
  else { z.v = 10; k.wunsch = null; k.freude = Math.max(5, k.freude - 35); speichern(); Ton.schlecht(); ergebnis('Oh nein …', k, o, o.name + ' möchte lieber befreundet bleiben.', 'traurig', ''); } };

/* ---------- Träume ---------- */
function traum(id) { if (Haken.erster('traum', id)) return;
  const k = person(id), o = S.leute.length > 1 ? waehle(S.leute.filter(x => x !== k)) : null, t = waehle(TRAEUME), b = $('#buehne'); b.hidden = false; b.className = 'traum';
  const fig = (w, g, l, u, i) => `<span class="teil" style="width:${g}px;left:${l}%;top:${u}%;animation-delay:-${i}s">${figur(w)}</span>`, wer = o || k;
  b.innerHTML = Array.from({ length:7 }, (_, i) => `<span class="teil" style="left:${5 + i * 14}%;top:${8 + (i * 37) % 55}%;animation-delay:-${i * .8}s">${t.d[i % t.d.length]}</span>`).join('') + (t.viele ? Array.from({ length:6 }, (_, i) => fig(wer, 64, 10 + i * 14, 50, i * .5)).join('') : fig(wer, t.riese ? 250 : 120, 58, t.riese ? 6 : 28, 2)) + fig(k, t.riese ? 60 : 140, 27, 28, 0)
    + `<div class="flicken text">💤 ${esc(satz(t.t, k, o))}<p style="margin:12px 0 0"><button class="knopf wichtig" data-tu="traumEnde" data-a="${id}">Aufwecken</button></p></div>`; Ton.lied([k]);
}
TU.traumEnde = id => { const k = person(id), i = waehle([...ESSEN, ...DEKO.slice(0, 4)]); Ton.ctx?.close().catch(() => {}); Ton.ctx = null; $('#buehne').hidden = true; $('#buehne').innerHTML = ''; if (k.wunsch?.typ !== 'traum') return; geben(i.id); k.freude = Math.min(100, k.freude + 5); erfuellt(k, 15, 25); TU.besuch(id, null, 'Uff! Ich habe geträumt … und dabei lag ' + i.name + ' unterm Kissen. Für dich!', 'froh'); };
TU.buehneZu = () => { const t = $('#buehne [data-tu=traumEnde]'); if (t) return TU.traumEnde(t.dataset.a); clearTimeout(TU.uhr); $('#buehne').hidden = true; $('#buehne').innerHTML = ''; Ton.ctx?.close().catch(() => {}); Ton.ctx = null; };

/* ---------- Konzert ---------- */
TU.konzert = () => UI.blatt('Inselbühne', `<div class="mitte"><p>Wer steht heute auf der Bühne? Bis zu vier Bewohner können mitsingen. Jedes Lied ist neu und handelt von euren Inselwörtern.</p><div class="reihe">${S.leute.map((k, i) => `<label class="knopf hell"><input type="checkbox" class="band" value="${k.id}" ${i < 3 ? 'checked' : ''}> ${esc(k.name)}</label>`).join('')}</div><p><button class="knopf wichtig" data-tu="singen">🎶 Vorhang auf!</button></p></div>`);
TU.singen = () => {
  const g = [...document.querySelectorAll('.band:checked')].slice(0, 4).map(x => person(x.value)); if (!g.length) return UI.meldung('Mindestens eine Person muss singen.', '🎤');
  $('#blatt').hidden = true; const b = $('#buehne'); b.hidden = false; b.className = 'konzert'; const w = () => waehle(S.worte), zeilen = [`Oh ${w()}, du wackelst so schön`, `Die Möwe brummt, wir bleiben stehn`, `Heut tanzt ${w()} mit ${w()}`, `Und ${waehle(g).name} pfeift ein Stück dazu`];
  b.innerHTML = g.map((k, i) => `<span class="saenger" style="width:${Math.min(150, innerWidth / 6)}px;left:${(i + 1) * 100 / (g.length + 1)}%;margin-left:-${Math.min(75, innerWidth / 12)}px;animation-delay:-${i * .12}s">${figur(k, 'froh', false, 'tanz')}</span>`).join('') + `<div class="flicken text"><span id="zeile">♪</span><p style="margin:10px 0 0"><button class="knopf hell" data-tu="buehneZu">Beenden</button></p></div>`;
  const dauer = Ton.lied(g) || 15; let n = 0; const weiter = () => { if (n < 4) { $('#zeile').textContent = '♪ ' + zeilen[n++] + ' ♪'; TU.uhr = setTimeout(weiter, dauer * 250); } else { const neu = Date.now() - (S.konzert || 0) > 6e5; if (neu) { S.konzert = Date.now(); geld(40); g.forEach(k => erleben(k, 12, 12)); } $('#zeile').textContent = neu ? 'Applaus! +40 🪙' : 'Applaus! (Taler gibt es alle 10 Minuten.)'; speichern(); } }; weiter();
};

/* ---------- Minispiele ---------- */
function mischen(l) { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = zufall(i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; }
let Sp = null; const SPIELE = { schatten:id => schatten(id), paare:id => paare(id) }; // Spiele, die sich Bewohner wünschen
function schatten(id) { Sp = { id, runde:0, gut:0 }; schattenRunde(); }
function schattenRunde() { const l = mischen([...ESSEN, ...DEKO.slice(0, 12), ...HUETE]).slice(0, 4), r = waehle(l); Sp.r = r.id; Sp.zu = false;
  UI.blatt('Schattenraten', `<div class="mitte"><p>Runde ${Sp.runde + 1} von 3: Was ist das?</p><div class="schatten" id="sch">${r.bild}</div><div class="reihe">${l.map(i => `<button class="knopf hell" data-tu="rate" data-a="${i.id}">${i.name}</button>`).join('')}</div></div>`, true); }
TU.rate = (a, b) => { if (!Sp || Sp.zu) return; Sp.zu = true; const ok = a === Sp.r; if (ok) Sp.gut++; b.classList.remove('hell'); b.style.background = ok ? '' : '#c9503f'; $('#sch').classList.add('klar'); ok ? Ton.gut() : Ton.schlecht(); setTimeout(() => ++Sp.runde < 3 ? schattenRunde() : spielEnde(Sp.gut * 15, Sp.gut + ' von 3 erraten!', Sp.gut > 1), 1300); };
function paare(id) { const b = mischen(ESSEN).slice(0, 6).map(i => i.bild); Sp = { id, feld:mischen([...b, ...b]), offen:[], weg:[], zuege:0 }; UI.blatt('Paare finden', `<div class="mitte"><p>Finde alle sechs Paare. Züge: <b id="zuege">0</b></p><div class="memory">${Sp.feld.map((_, i) => `<button data-tu="decke" data-a="${i}" aria-label="Karte ${i + 1}"></button>`).join('')}</div></div>`, true); }
TU.decke = (i, b) => { i = +i; if (Sp.offen.length > 1 || Sp.offen.includes(i) || Sp.weg.includes(i)) return; b.textContent = Sp.feld[i]; b.classList.add('offen'); Sp.offen.push(i); if (Sp.offen.length < 2) return;
  $('#zuege').textContent = ++Sp.zuege; const [x, y] = Sp.offen; if (Sp.feld[x] === Sp.feld[y]) { Sp.weg.push(x, y); Sp.offen = []; Ton.gut(); if (Sp.weg.length === 12) setTimeout(() => spielEnde(Math.max(15, 70 - Sp.zuege * 2), 'Geschafft in ' + Sp.zuege + ' Zügen!', true), 700); }
  else setTimeout(() => { for (const n of [x, y]) { const c = document.querySelectorAll('.memory button')[n]; c.textContent = ''; c.classList.remove('offen'); } Sp.offen = []; }, 850); };
function spielEnde(perlen, text, gut) { const id = Sp.id, k = person(id); Sp = null; if (k.wunsch?.typ === 'spiel') erfuellt(k, perlen, gut ? 35 : 20) ? Ton.stufe() : Ton.gut(); TU.besuch(id, null, text + ' +' + perlen + ' 🪙', gut ? 'froh' : ''); }
