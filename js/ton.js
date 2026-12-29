'use strict';
// Alle Klänge werden live erzeugt, es gibt keine Tondateien.
const Ton = {
  ctx:null,
  start() { if (!S?.ton) return null; try { this.ctx = this.ctx || new AudioContext(); if (this.ctx.state === 'closed') this.ctx = new AudioContext(); if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); } catch (e) { return null; } return this.ctx; },
  piep(f, wann = 0, dauer = .12, art = 'triangle', laut = .12, f2 = f) {
    const c = this.start(); if (!c) return; const t = c.currentTime + wann, o = c.createOscillator(), g = c.createGain();
    o.type = art; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + dauer);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(laut, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dauer);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dauer + .02);
  },
  klick() { this.piep(420, 0, .07, 'sine', .1, 620); },
  gut() { [523, 659, 880].forEach((f, i) => this.piep(f, i * .08, .2)); },
  schlecht() { this.piep(240, 0, .28, 'triangle', .12, 130); },
  stufe() { [392, 494, 587, 784, 988].forEach((f, i) => this.piep(f, i * .1, .3)); },
  stimmen() { return (window.speechSynthesis?.getVoices() || []).filter(v => v.lang.startsWith('de')); },
  // Vorlesen mit einer Stimme des Rechners oder eigene Kunststimme
  // Was wirklich gesprochen wird: keine Münzbeträge und Bildzeichen, ganze Zahlen als Wort (sonst liest der Rechner "eins sechs")
  zahlwort(n) {
    const E = ['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'], Z = ['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'], vorn = x => x === 1 ? 'ein' : this.zahlwort(x);
    if (n < 20) return E[n]; if (n < 100) return (n % 10 ? vorn(n % 10) + 'und' : '') + Z[n / 10 | 0]; if (n < 1000) return vorn(n / 100 | 0) + 'hundert' + (n % 100 ? this.zahlwort(n % 100) : '');
    return vorn(n / 1000 | 0) + 'tausend' + (n % 1000 ? this.zahlwort(n % 1000) : '');
  },
  sprechtext(text) {
    return String(text ?? '').replace(/[+\-−–]?\s*\d[\d.]*\s*🪙/gu, ' ').replace(/[+−]\s*\d+\s*Münzen?/g, ' ').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D♪♫✔★]/gu, ' ')
      .replace(/(?<![\d.,:])\d{1,6}(?![\d:]|[.,]\d|\.\s*(?:Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez))/g, z => this.zahlwort(+z)).replace(/(?<!\p{L})(?:ch+r{2,}|z{2,}|pf{2,}ü*t?|b?r{3,}|p?ü{2,}h)(?!\p{L})[.!]*/giu, ' ').replace(/\s+/g, ' ').replace(/ ([.,!?…])/g, '$1').replace(/^[\s.,…]+(?=[\s\S]*\p{L})|(?<=…)[\s…]+$/gu, '').trim(); // Schnarchen und Pusten steht nur in der Blase: Stimmen buchstabieren es sonst
  },
  sprich(k, text) {
    text = this.sprechtext(text); if (!/[\p{L}\d]/u.test(text)) return; if (k.name && text.startsWith(k.name + ' ') && /^[a-zäöü]/.test(text.slice(k.name.length + 1)) && !/^(hier|mein Name)\b/.test(text.slice(k.name.length + 1))) return; // Beschreibung über die Person, nichts Gesagtes
    if (!S.ton) return; const h = 105 + k.stimme * 26;
    window.Stimme?.halt(); if (S.vorlesen && window.Stimme?.bereit) { if (Stimme.kann(k, text)) { if (window.speechSynthesis?.speaking) speechSynthesis.cancel(); if (this.redet) try { this.redet.stop(); } catch {} Stimme.sprich(k, text); return; } Stimme.fehlt(k, text); } const alle = this.stimmen(), st = alle[(k.sprecher || 0) % (alle.length || 1)];
    if (S.vorlesen && st) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = st; u.lang = 'de-DE'; u.pitch = Math.min(2, .2 + k.stimme * .18); u.rate = .7 + (k.sprechtempo ?? 5) * .08; speechSynthesis.speak(u); return; }
    // Eigene Kunststimme: Summton durch zwei Mundfilter, je Vokal anders geformt
    const c = this.start(); if (!c) return; if (this.redet) try { this.redet.stop(); } catch {} const V = { a:[800, 1250], e:[480, 1950], i:[300, 2300], o:[480, 850], u:[320, 700], ä:[650, 1750], ö:[450, 1500], ü:[310, 1700] }, silben = text.toLowerCase().match(/[aeiouäöü]+|[^aeiouäöü\s]+|\s+/g)?.slice(0, 46) || [], o = c.createOscillator(), aus = c.createGain(), f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(), m = 1.28 - .045 * (9 - k.stimme), T = .115 - (k.sprechtempo ?? 5) * .0065;
    o.type = 'sawtooth'; f1.type = f2.type = 'bandpass'; f1.Q.value = 5; f2.Q.value = 8; aus.gain.value = 0; o.connect(f1).connect(aus); o.connect(f2).connect(aus); aus.connect(c.destination); let t = c.currentTime + .02; const ganz = silben.length, frage = text.trim().endsWith('?');
    silben.forEach((s, i) => { if (/^\s/.test(s)) { aus.gain.linearRampToValueAtTime(0, t); t += T * .55; return; } const v = V[s[0]], hoch = h * (1 + Math.sin(i * 1.9 + k.stimme) * .1 + (frage ? .3 * (i / ganz) ** 3 : -.12 * i / ganz)); o.frequency.linearRampToValueAtTime(hoch, t + T * .4); if (v) { f1.frequency.linearRampToValueAtTime(v[0] * m, t + T * .3); f2.frequency.linearRampToValueAtTime(v[1] * m, t + T * .3); aus.gain.linearRampToValueAtTime(.42, t + T * .3); t += T * Math.min(1.7, .8 + s.length * .3); } else { aus.gain.linearRampToValueAtTime(/[lmnrwj]/.test(s) ? .2 : .03, t + T * .25); t += T * .55; } });
    aus.gain.linearRampToValueAtTime(0, t + .05); o.start(); o.stop(t + .08); this.redet = o;
  },
  // Eigene, jedes Mal neu gewürfelte Melodie. Gibt die Länge in Sekunden zurück.
  lied(gruppe) {
    const leiter = [0, 2, 4, 7, 9, 12], grund = 196 * 2 ** (zufall(6) / 12), folge = [0, 5, 3, 4], motiv = Array.from({ length:8 }, () => zufall(6)), T = .24;
    for (let takt = 0; takt < 8; takt++) {
      const b = grund * 2 ** ([0, 9, 5, 7][folge.indexOf(folge[takt % 4])] / 12) / 2; this.piep(b, takt * 8 * T, T * 3, 'triangle', .13); this.piep(b * 1.5, (takt * 8 + 4) * T, T * 3, 'triangle', .1);
      motiv.forEach((m, i) => { if ((i + takt) % 5 === 4) return; const s = gruppe[(takt >> 1) % gruppe.length], f = grund * 2 ** ((leiter[(m + (takt % 4 === 3 ? 1 : 0)) % 6]) / 12) * (s.stimme > 5 ? 2 : 1); this.piep(f, (takt * 8 + i) * T, T * .9, 'square', .035, f * 1.01); });
    }
    return 64 * T;
  },
};
