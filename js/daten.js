'use strict';
// Alle Inhalte des Spiels. Neue Sachen einfach in die Listen eintragen.
const WESEN = [
  { id:'mut',     links:'schüchtern', rechts:'draufgängerisch' },
  { id:'tempo',   links:'gemütlich',  rechts:'zappelig' },
  { id:'ordnung', links:'chaotisch',  rechts:'ordentlich' },
  { id:'quatsch', links:'ernst',      rechts:'albern' },
];
const ESSEN = [
  ['brot','Knusperbrot','🍞',6],['kaese','Lochkäse','🧀',8],['apfel','Roter Apfel','🍎',5],['suppe','Topfsuppe','🍲',12],
  ['nudel','Nudelnest','🍝',14],['pizza','Pizzaecke','🍕',13],['brezel','Riesenbrezel','🥨',7],['ei','Spiegelei','🍳',8],
  ['fisch','Bratfisch','🐟',15],['salat','Wiesensalat','🥗',9],['pilz','Waldpilz','🍄',10],['chili','Drachenschote','🌶️',9],
  ['honig','Honigtopf','🍯',12],['torte','Festtorte','🍰',18],['donut','Kringel','🍩',9],['eis','Eisberg-Eis','🍨',11],
  ['melone','Melone','🍉',10],['zitrone','Saure Zitrone','🍋',4],['kakao','Heißer Kakao','☕',8],['popcorn','Popcorn','🍿',7],
  ['knoblauch','Knoblauchknolle','🧄',4],['avocado','Avocado','🥑',11],['keks','Tröstekeks','🍪',6],['kohl','Lauwarmer Kohl','🥬',3],
].map(([id,name,bild,preis]) => ({ id, name, bild, preis, art:'essen' }));
const KLEIDER = [
  ['ringel','Ringelpulli','streifen','#d9574f','#fff3dc',30],['punkt','Punktekleid','punkte','#3f8f8a','#fbe6a2',34],
  ['latz','Latzhose','latz','#4c6cab','#f0b659',38],['karo','Holzfällerhemd','karo','#b0483f','#3b2f3f',36],
  ['stern','Sternenkutte','sterne','#40366f','#f7d774',55],['blume','Blumenkittel','blumen','#f3b8c6','#c4557f',42],
  ['regen','Regenmantel','knoepfe','#f2c230','#7a5b12',45],['frack','Feiner Frack','frack','#2f2b3a','#ffffff',80],
  ['zebra','Zebrazipfel','zickzack','#f6f1e7','#37313f',48],['retter','Heldenanzug','blitz','#c8342f','#ffd84a',90],
].map(([id,name,muster,f1,f2,preis]) => ({ id, name, muster, f1, f2, preis, art:'kleid' }));
const HUETE = [
  ['topf','Kochtopf','🍲',28],['zyl','Zylinder','🎩',60],['krone','Pappkrone','👑',75],['stroh','Strohhut','👒',32],
  ['muetze','Schirmmütze','🧢',26],['schleife','Schleife','🎀',22],['helm','Baustellenhelm','⛑️',40],
].map(([id,name,bild,preis]) => ({ id:'h_'+id, name, bild, preis, art:'hut' }));
const DEKO = [
  ['pflanze','Zimmerpflanze','🪴',25],['lampe','Leselampe','🛋️',45],['uhr','Kuckucksuhr','🕰️',50],['bild','Schiefes Gemälde','🖼️',40],
  ['gitarre','Gitarre','🎸',65],['globus','Globus','🌍',48],['roboter','Blechroboter','🤖',85],['aqua','Goldfisch','🐠',55],
  ['trommel','Trommel','🥁',52],['fernrohr','Fernrohr','🔭',78],['ente','Badeente','🦆',18],['pokal','Pokal für nichts','🏆',95],
].map(([id,name,bild,preis]) => ({ id:'d_'+id, name, bild, preis, art:'deko' }));
const ALLES = {}; [...ESSEN, ...KLEIDER, ...HUETE, ...DEKO].forEach(i => ALLES[i.id] = i);
const TAPETEN = [['#f3d9b8','#e8c59b'],['#cfe3d4','#b5d2bd'],['#d9d2ea','#c4b9de'],['#f4c9c0','#e9b0a5'],['#bfdbe4','#a4c8d5'],['#4a4270','#5a5185']];

// ab: so viele Bewohner werden gebraucht
const ORTE = [
  { id:'markt',  name:'Inselmarkt',   ab:0, x:470,  y:432, bild:'markt'  },
  { id:'schneider', name:'Modeladen', ab:2, x:800, y:392, bild:'schneider' },
  { id:'troedel',name:'Möbelhaus',    ab:3, x:1130, y:432, bild:'troedel' },
  { id:'herz',   name:'Liebesturm',     ab:3, x:640,  y:398, bild:'herz'   },
  { id:'buehne', name:'Inselbühne', ab:4, x:965,  y:398, bild:'buehne' },
];
const HUETTEN = [[330,560],[490,600],[650,570],[810,605],[970,570],[1130,600],[1285,555],[410,700],[580,715],[745,722],[910,720],[1075,712]];

const REDEN = {
  hallo:['Na du!','Schön, dass du da bist!','Ich hab gerade an gar nichts gedacht. Herrlich.','Heute riecht das Meer nach Pfannkuchen.','Schau mal, ich kann stehen!'],
  mut:['Ich trau mich heute was. Nur was?','Ich bin mal lieber leise.'],
  tempo:['Sitzen? Nie gehört!','Eile ist was für Möwen.'],
  ordnung:['Ich habe meine Krümel nach Größe sortiert.','Mein Chaos hat System. Glaube ich.'],
  quatsch:['Wenn ich zwinkere, klingt es innen wie ein Gong.','Ich habe eine Liste ernster Dinge. Sie ist lang.'],
  hunger:['Mein Bauch schreibt Beschwerdebriefe.','Ich habe gerade ein Kissen angeknabbert.'],
  traurig:['Heute ist alles ein bisschen grau.','Lass mich kurz ein Häufchen sein.'],
  schlaf:['Zzz … nein, das ist mein Käse … zzz','Chrrr … püüüh …'],
  liebe:['Mein Bauch macht Purzelbäume.','Alles riecht heute nach Himbeere.'],
};
const MEINUNG = [
  { t:'{n} spuckt es im hohen Bogen aus!', xp:4,  f:-14, laune:'wut' },
  { t:'{n} kaut lange und schweigt.',      xp:10, f:2,   laune:'traurig' },
  { t:'{n} findet das ganz ordentlich.',   xp:18, f:10,  laune:'froh' },
  { t:'{n} hüpft vor Freude!',             xp:28, f:20,  laune:'froh' },
  { t:'{n} schwebt kurz. Das ist die Leibspeise!', xp:48, f:36, laune:'verliebt' },
];
const TRAEUME = [
  { t:'{a} ist eine Teekanne und wird von {b} sehr höflich ausgegossen.', d:['🫖','☁️','🥄'] },
  { t:'Tausend kleine {b} marschieren vorbei. {a} soll alle beim Namen nennen.', d:['🥁','🚩','👣'], viele:1 },
  { t:'{a} hält eine Rede über {w}. Das Publikum besteht nur aus Gurken.', d:['🥒','🥒','🎤'] },
  { t:'Die Treppe hört nicht auf. Oben sitzt {b} und verkauft {w}.', d:['🪜','🌙','🏷️'] },
  { t:'{a} hat das Meer verschluckt und muss jetzt ganz still stehen.', d:['🌊','🐡','⛵'] },
  { t:'Der Mond klingelt. Er möchte sich {w} ausleihen.', d:['🌝','🔔','⭐'] },
  { t:'{b} ist auf einmal riesig und trägt {a} als Brosche.', d:['🏔️','✨','🪡'], riese:1 },
];
const MELDUNGEN = [
  '{a} erklärt {w} zum offiziellen Inselthema. Niemand widerspricht.',
  'Rätselhafte Fußspuren am Strand: {a} trug die Schuhe verkehrt herum.',
  '{a} und {b} starren um die Wette. Ein Ende ist nicht in Sicht.',
  'Kräftiger Windstoß! {a} findet den Hut erst auf dem Dach wieder.',
  'Umfrage: Neun von zehn Leuten mögen {w}. Der zehnte ist {a}.',
  '{a} eröffnet ein Museum für {w}. Eintritt: ein Keks.',
];
const GESPRAECH = ['{a} redet mit {b} über {w}.','{a} zeigt {b} einen besonderen Stein.','{a} und {b} lachen über {w}.','{b} hört {a} zu. Es geht schon wieder um {w}.'];
const STREIT = ['{a} und {b} streiten, ob {w} ein Gemüse ist.','{b} hat {a} beim Winken übersehen. Jetzt herrscht Eiszeit.'];
const WORTFRAGEN = ['Worüber reden eigentlich alle gerade?','Was ist das Schönste auf der Welt?','Was darf in keinem Rucksack fehlen?','Wovor sollte man sich in Acht nehmen?'];
const GESTAENDNIS = [
  { id:'leise', name:'Leise am Strand',       bild:'🐚', mag:k => 4 - k.wesen.mut },
  { id:'laut',  name:'Laut vom Leuchtturm',   bild:'📣', mag:k => k.wesen.mut },
  { id:'witz',  name:'Mit Fischkostüm',       bild:'🐟', mag:k => k.wesen.quatsch },
];
// Persönlichkeit aus Mut, Ordnung und Quatsch
const TYPEN = ['Stille Seele','Kichererbse','Feiner Denker','Schelm mit Plan','Freigeist','Wirbelwind','Macher','Showtalent'];
const typVon = k => TYPEN[(k.wesen.mut > 2 ? 4 : 0) + (k.wesen.ordnung > 2 ? 2 : 0) + (k.wesen.quatsch > 2 ? 1 : 0)];
