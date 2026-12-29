'use strict';
// Grundgerüst für Erweiterungen in js/neu/. Beschreibung: werkzeug/BAUPLAN.md
const Haken = { l:{}, auf(n, f) { (this.l[n] ||= []).push(f); },
  los(n, ...a) { for (const f of this.l[n] || []) try { f(...a); } catch (e) { console.error('Haken ' + n, e); } },
  erster(n, ...a) { for (const f of this.l[n] || []) try { const r = f(...a); if (r !== undefined && r !== null) return r; } catch (e) { console.error('Haken ' + n, e); } },
  sammle(n, ...a) { const r = []; for (const f of this.l[n] || []) try { const x = f(...a); if (x !== undefined && x !== null) r.push(...[x].flat()); } catch (e) { console.error('Haken ' + n, e); } return r; } };
const Zeit = { test:null, jetzt() { return this.test ? new Date(this.test) : new Date(); }, tag() { const d = this.jetzt(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); } };
// Eigene Daten je Erweiterung in S.m[name]; ungültige Daten werden durch den Anfangsstand ersetzt
const Modul = { alle:{}, neu(n, anfang, gueltig = () => true) { this.alle[n] = { anfang, gueltig }; }, d(n) { return (S.m ||= {})[n] ||= this.alle[n].anfang(); },
  von(n, k, anfang = () => ({})) { const j = (this.d(n).je ||= {}); return j[k.id || k] ||= anfang(); },
  aufwachen() { if (!S.m || typeof S.m !== 'object' || Array.isArray(S.m)) S.m = {}; for (const n in this.alle) { let ok = false; try { ok = S.m[n] && typeof S.m[n] === 'object' && this.alle[n].gueltig(S.m[n]); } catch {} if (!ok && S.m[n]) try { console.warn('Daten ungültig: ' + n); sichern(JSON.stringify(S.m[n]), '-' + n); } catch {} if (!ok) S.m[n] =this.alle[n].anfang(); } for (const k of S.leute) if (k.wunsch && !WUNSCH[k.wunsch.typ] || k.wunsch?.wer && !person(k.wunsch.wer)) k.wunsch = null; } };
const Chronik = { neu(art, t, wer = [], bild = '📰', still = false) { const l = Modul.d('chronik').l; l.unshift({ art, t, wer:wer.map(k => k.id || k), bild, z:Date.now() }); l.length = Math.min(l.length, 200); if (!still) melde(t, bild); }, liste(art) { return Modul.d('chronik').l.filter(e => !art || e.art === art); } };
Modul.neu('chronik', () => ({ l:[] }), d => Array.isArray(d.l) && d.l.length <= 200 && d.l.every(e => typeof e.t === 'string' && typeof e.art === 'string' && typeof e.bild === 'string' && Array.isArray(e.wer) && Number.isFinite(e.z)));
Modul.neu('kern', () => ({ tag:'' }), d => typeof d.tag === 'string');
// Lohn für beliebig wiederholbare Runden: am selben Tag dreimal voll, dreimal halb, danach ein Fünftel
const rundenlohn = (id, n) => { if (!(n > 0)) return 0; const m = Modul.d('kern'), t = Zeit.tag(); if (!m.runden || typeof m.runden !== 'object' || m.runden.tag !== t) m.runden = { tag:t }; const r = m.runden[id] = (Number.isFinite(m.runden[id]) ? m.runden[id] : 0) + 1; if (r === 4 && !m.runden.hinweis) { m.runden.hinweis = 1; setTimeout(() => window.UI && UI.meldung('Das machst du heute schon zum vierten Mal. Ab jetzt gibt es dafür weniger Taler, morgen wieder den vollen Lohn.', '🪙'), 2500); } return Math.max(1, Math.round(n * (r < 4 ? 1 : r < 7 ? .5 : .2))); };
// Menü "Erleben"
const Menue = { l:[], neu(e) { this.l.push(e); } };
const Stil = css => { const s = document.createElement('style'); s.textContent = css; document.head.append(s); };
// Neue Orte auf der Insel
const Orte = { extra:{}, neu(o) { this.extra[o.id] = o; ORTE.push({ id:o.id, name:o.name, ab:o.ab || 0 }); Insel.x.LADEN[o.id] = [o.x, o.z, o.r || 0]; } };
Haken.auf('takt', () => { const m = Modul.d('kern'), t = Zeit.tag(); if (m.tag !== t) { m.tag = t; Haken.los('tag', t); } });
