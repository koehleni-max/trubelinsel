'use strict';
// Auswahl und Farben für Menschen. look = Auswahlteile (Zahl), Regler (0-10) und Farben (#rrggbb).
const TEILE = { kopf:6, haare:18, augen:8, wimpern:3, brauen:6, nase:7, mund:8, bart:7, brille:6, extra:6, schmuck:3, unten:3 };
const TEILNAMEN = { kopf:'Kopfform', haare:'Frisur', augen:'Augenform', wimpern:'Wimpern', brauen:'Augenbrauen', nase:'Nase', mund:'Mund', bart:'Bart', brille:'Brille', extra:'Besonderes', schmuck:'Ohrringe', unten:'Hose oder Rock' };
const REGLER = { kopfb:'Kopfbreite', kopfl:'Kopflänge', augab:'Augenabstand', aughoch:'Augenhöhe', auggr:'Augengröße', augdreh:'Augenneigung', brhoch:'Brauenhöhe', brdreh:'Brauenneigung', nasgr:'Nasengröße', nashoch:'Nasenhöhe', mundgr:'Mundbreite', mundhoch:'Mundhöhe', groesse:'Körpergröße', breite:'Körperbau' };
const FARBFELD = { haut:'Hautton', haar:'Haarfarbe', auge:'Augenfarbe', ober:'Lieblingsfarbe', hose:'Farbe unten', schuhe:'Schuhe' };
const PALETTE = {
  haut:['#fbe3d1','#f6d0b1','#eebd95','#e0a578','#c98b5e','#ad7046','#8d5636','#6e412a','#52301f','#3b2219'],
  haar:['#1f1a1c','#3a2820','#5a3a26','#80532f','#a8743c','#d1a052','#ecd08a','#b5482a','#d9713a','#8c8c93','#e4e2df','#3f6fc4','#c4508f','#3f9a72'],
  auge:['#4a2f20','#7a5230','#5f7d3a','#3f8a6a','#3f7fb8','#7a93a8','#6a5aa0','#22202a'],
  ober:['#e2574c','#f08a3c','#f2c53d','#7dbb4c','#2f9e83','#35a3c9','#3f68c2','#8059b8','#de6d9f','#f4f1ea','#8b8f9a','#2f3038'],
};
PALETTE.hose = ['#35507f','#22283a','#6d7584','#c9b18a','#7a5238','#a33f3f','#4c7a4a','#e9e6df']; PALETTE.schuhe = ['#f4f4f2','#2a2a30','#b8443c','#7a4d30','#3f68c2','#e0b13f'];
const zufall = n => Math.floor(Math.random() * n);
const waehle = l => l[zufall(l.length)];
function dunkler(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  return '#' + [n>>16, n>>8&255, n&255].map(c => Math.max(0, Math.min(255, Math.round(f>1 ? c+(255-c)*(f-1) : c*f))).toString(16).padStart(2,'0')).join('');
}
function zufallsLook() {
  const l = {}; for (const t in TEILE) l[t] = zufall(TEILE[t]); for (const r in REGLER) l[r] = 3 + zufall(5); for (const f in FARBFELD) l[f] = waehle(PALETTE[f]);
  l.haar = PALETTE.haar[zufall(11)]; l.bart = Math.random() < .7 ? 0 : l.bart; l.brille = Math.random() < .65 ? 0 : l.brille; l.extra = Math.random() < .5 ? 0 : l.extra; l.schmuck = Math.random() < .6 ? 0 : l.schmuck; return l;
}
// Stoffprobe für Laden und Beutel
function kleidung(i) {
  let z = `<rect y="90" width="120" height="66" fill="${i.f1}"/>`; const f = `fill="${i.f2}"`;
  if (i.muster === 'streifen') for (let y=100;y<150;y+=12) z += `<rect y="${y}" width="120" height="5.5" ${f}/>`;
  if (i.muster === 'punkte') for (let a=0;a<24;a++) z += `<circle cx="${20+a%6*16+(a/6|0)%2*8}" cy="${102+(a/6|0)*13}" r="3" ${f}/>`;
  if (i.muster === 'karo') for (let a=0;a<8;a++) z += `<path d="M${15+a*13} 90V150M0 ${98+a*12}H120" stroke="${i.f2}" stroke-width="4" opacity=".45"/>`;
  if (i.muster === 'latz') z += `<path d="M0 118H120V156H0Z" ${f} opacity=".9"/><rect x="47" y="106" width="26" height="20" rx="3" ${f}/><path d="M49 108L44 92M71 108L76 92" stroke="${i.f2}" stroke-width="4.5"/>`;
  if (i.muster === 'knoepfe') z += `<path d="M60 92V150" stroke="${i.f2}" stroke-width="1.6"/>${[104,116,128,140].map(y=>`<circle cx="65" cy="${y}" r="2.2" ${f}/>`).join('')}`;
  if (i.muster === 'frack') z += `<path d="M48 92L60 122L72 92Z" ${f}/><path d="M60 98l-7 -4v8ZM60 98l7 -4v8Z" fill="#b8344a"/>`;
  if (i.muster === 'zickzack') for (let y=101;y<150;y+=12) z += `<path d="M10 ${y}${' l8 6 l8 -6'.repeat(7)}" fill="none" stroke="${i.f2}" stroke-width="3.5"/>`;
  if (i.muster === 'blitz') z += `<path d="M64 99L50 119H59L55 134L72 113H62Z" ${f}/>`;
  if (i.muster === 'sterne') for (const [x,y] of [[42,108],[60,118],[78,107],[46,131],[74,131],[26,112],[94,112]]) z += `<path d="M${x} ${y-5}l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6Z" ${f}/>`;
  if (i.muster === 'blumen') for (const [x,y] of [[42,107],[60,117],[78,106],[47,131],[74,131],[26,112],[94,112]]) z += [0,1,2,3,4].map(a=>`<circle cx="${(x+Math.cos(a*1.257)*3.4).toFixed(1)}" cy="${(y+Math.sin(a*1.257)*3.4).toFixed(1)}" r="2.3" ${f}/>`).join('') + `<circle cx="${x}" cy="${y}" r="1.9" fill="#fff"/>`;
  return z;
}
