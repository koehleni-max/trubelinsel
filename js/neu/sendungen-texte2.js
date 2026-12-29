'use strict';
// Die ausgeschriebenen Sendungen des Flunderfunks, Teil 2. Schreibweise siehe sendungen-texte.js. Eine Zahl als Zeichen steuert die Ware in der Werbung (0 weg, 1 da, 2 mit Preis).
// Folge mit drittem Eintrag: andere Besetzung.
window.SENDEPROGRAMM.push(
{ id:'spots', bild:'📢', name:'Noch mehr Zeug', unter:'Der große Werbeblock', farbe:'#c23f6e', buehne:'werbung', wer:['gast6','*'], rollen:['Verkauft alles','Echter Kunde, echt wahr'], folgen:[
['Der Unsichtbare Schrank', `0[0|traurig|gong]Kennen Sie das? Sie haben zu viel Zeug und zu wenig Schrank?
0[1|froh|trommel|total|🚪 Unsichtbarer Schrank]Dann brauchen Sie den Unsichtbaren Schrank! Er passt in jede Wohnung, denn er ist gar nicht da!
1[1|hopp|froh]Ich habe drei Stück! Ich laufe jeden Morgen dagegen! Jedenfalls glaube ich das!
0[2|blitz|🚪 Unsichtbarer Schrank]Nur neunundneunzig Taler! Der Aufbau ist kinderleicht, denn es gibt keinen!
O[2]Schrank nicht mit einem leeren Zimmer verwechseln. Oder doch, das ist egal.
0[0|traurig|gong]Und kennen Sie das auch? Ihr Toast fällt immer auf die falsche Seite?
0[1|froh|trommel|total|🍞 Doppelbutter]Dann nehmen Sie Doppelbutter! Butter für oben und unten! Jetzt ist jede Seite die falsche!
1[1|froh]Mein Toast schwebt seitdem in der Luft! Er kann sich nicht entscheiden!
0[2|blitz|🍞 Doppelbutter]Nur drei Taler! Und Sie bekommen den Lappen gratis dazu!
O[2]Bitte nicht in der Nähe von Teppichen essen. Oder von Tieren, die Teppiche tragen.`],
['Die Brille für hinten', `0[0|traurig|gong]Wer steht hinter Ihnen? Na? Sie wissen es nicht!
0[1|froh|trommel|total|👓 Die Hinterbrille]Mit der Hinterbrille sehen Sie endlich, wo Sie gerade herkommen!
1[1|froh|hopp]Ich habe damit meinen eigenen Rücken kennengelernt! Ein netter Kerl!
0[2|blitz|👓 Die Hinterbrille]Nur zwölf Taler! Und für vorne nehmen Sie einfach die Hände!
O[2]Beim Treppensteigen bitte entscheiden, in welche Richtung.
0[0|traurig|gong]Ihr Wecker klingelt? Jeden Morgen? Unverschämt!
0[1|froh|trommel|total|⏰ Der Leise Wecker]Dann kaufen Sie den Leisen Wecker! Er flüstert Ihnen zu, dass Sie liegen bleiben sollen!
1[1|schlaf]Ich habe ihn seit drei Wochen. Ist heute schon Dienstag?
0[2|blitz|⏰ Der Leise Wecker]Nur sieben Taler! Wer zuerst aufwacht, hat verloren!
O[2]Der Hersteller schläft noch und konnte nicht gefragt werden.`],
['Wasser zum Anziehen', `0[0|traurig|gong]Es ist heiß, Sie schwitzen, und Ihre Hose klebt am Stuhl?
0[1|froh|trommel|total|👖 Die Wasserhose]Hier kommt die Wasserhose! Die erste Hose, die man vor dem Anziehen einschenkt!
1[1|froh|hopp]Ich trage sie gerade! Bitte schauen Sie nicht nach unten!
0[2|blitz|👖 Die Wasserhose]Nur fünfzehn Taler pro Liter! Kurze Hosen gibt es als Schnapsglas!
O[2]Bei Frost wird die Hose sehr förmlich.
0[0|traurig|gong]Haben Sie auch zu Hause nur ganz gewöhnliche Luft?
0[1|froh|trommel|total|🫙 Festtagsluft]Dann gönnen Sie sich Festtagsluft! Einmal eingeatmet, schon sind Sie eingeladen!
1[1|verliebt]Ich rieche Kuchen, Kerzen und einen Onkel, der zu lange bleibt!
0[2|blitz|🫙 Festtagsluft]Nur vier Taler das Glas! Das Ausatmen kostet nichts extra!
O[2]Enthält einen Onkel. Der Onkel kann nicht zurückgegeben werden.`],
['Der Hund aus der Dose', `0[0|traurig|gong]Sie wünschen sich ein Haustier, aber Sie haben keine Lust auf ein Tier?
0[1|froh|trommel|total|🥫 Dosenhund]Dann öffnen Sie den Dosenhund! Einmal ziehen, und es bellt!
1[1|froh]Er hört aufs Wort! Das Wort ist Dosenöffner!
0[2|blitz|🥫 Dosenhund]Nur neun Taler! Die Katze gibt es auch, aber sie kommt nur heraus, wenn sie will!
O[2]Dosenhund kühl lagern, trocken streicheln und zweimal am Tag um den Tisch tragen.
0[0|traurig|gong]Sie haben den Namen Ihres Gegenübers vergessen? Wie peinlich, Dingsda!
0[1|froh|trommel|total|🍬 Namensbonbons]Jetzt gibt es Namensbonbons! Einfach lutschen, dann kann man sowieso nichts sagen!
1[1]Hmpf, hmpf. Ich meine: Hallo, Sie da!
0[2|blitz|🍬 Namensbonbons]Nur zwei Taler! Geschmacksrichtung: Ich komme gleich drauf!
O[2]Bitte nicht zwei Bonbons gleichzeitig. Dann vergisst man auch das Gegenüber.`],
['Die Treppe für unterwegs', `0[0|traurig|gong]Sie stehen auf einer Wiese und möchten höher stehen?
0[1|froh|trommel|total|🪜 Reisetreppe]Dann klappen Sie die Reisetreppe aus! Eine Stufe rauf, eine Stufe runter, und schon ist der Tag vorbei!
1[1|froh|hopp]Ich war oben! Die Aussicht war genauso, nur mit weniger Gras!
0[2|blitz|🪜 Reisetreppe]Nur dreißig Taler! Das Geländer müssen Sie sich denken!
O[2]Die zweite Stufe ist gegen Aufpreis erhältlich. Die dritte ist ein Gerücht.
0[0|traurig|gong]Ihre Suppe ist zu heiß? Und dann plötzlich zu kalt? Wer kennt das nicht!
0[1|froh|trommel|total|🥄 Der Rechtzeitig-Löffel]Der Rechtzeitig-Löffel ruft laut Jetzt, wenn die Suppe genau richtig ist!
1[1|blitz]Jetzt! Entschuldigung, das war ich. Ich wollte auch mal.
0[2|blitz|🥄 Der Rechtzeitig-Löffel]Nur sechs Taler! Die Gabel dazu sagt leider immer nur: Zu spät!
O[2]Löffel nicht zur Beerdigung mitnehmen.`],
['Falten für Anfänger', `0[0|traurig|gong]Sind Sie zu glatt? Glaubt Ihnen niemand, dass Sie etwas erlebt haben?
0[1|froh|trommel|total|🧴 Knittercreme]Hier ist die Knittercreme! Über Nacht sehen Sie aus wie ein sehr erfahrener Koffer!
1[1|froh]Seitdem bietet mir jeder einen Sitzplatz an! Sogar zu Hause!
0[2|blitz|🧴 Knittercreme]Nur elf Taler! Bügeln macht alles wieder gut!
O[2]Bügeln macht nicht alles wieder gut. Bitte bügeln Sie sich nicht.
0[0|traurig|gong]Sie winken jemandem zu, aber der hat gar nicht Sie gemeint?
0[1|froh|trommel|total|🧤 Der Rettungshandschuh]Mit dem Rettungshandschuh wird aus jedem falschen Winken eine Fliege, die Sie verscheuchen!
1[1|hopp]Weg! Weg da! Sehen Sie? Niemand hat etwas gemerkt!
0[2|blitz|🧤 Der Rettungshandschuh]Nur acht Taler! Die Fliege kostet extra, aber sie spielt sehr glaubwürdig!
O[2]Die Fliege ist eine ausgebildete Schauspielerin.`],
['Das Gerät, das nichts tut', `0[0|gong]Sie haben schon alles? Wirklich alles? Dann fehlt Ihnen genau das hier!
0[1|froh|trommel|total|🎛️ Das Gerät]Das Gerät! Es hat zwölf Knöpfe, drei Lampen und absolut keine Aufgabe!
1[1|froh]Ich drücke seit gestern! Einmal hat es fast gebrummt!
0[2|blitz|🎛️ Das Gerät]Nur fünfzig Taler! Und es geht niemals kaputt, denn woran sollte man das merken?
O[2]Bitte drücken Sie nicht den grünen Knopf. Wir wissen auch nicht, warum.
0[0|traurig|gong]Haben Sie den grünen Knopf gedrückt? Ich habe es gehört!
0[1|froh|trommel|total|🔴 Der Rückgängig-Knopf]Dann brauchen Sie den Rückgängig-Knopf! Er macht alles ungeschehen, außer den Kauf!
1[1|hopp]Ich habe ihn gedrückt! Jetzt habe ich wieder Hunger!
0[2|blitz|🔴 Der Rückgängig-Knopf]Nur hundert Taler! Drücken Sie, bevor Sie nachdenken!
O[2]Der Knopf ist aufgemalt. Der Hunger ist echt.`],
['Teppich mit Meinung', `0[0|traurig|gong]Ihr Teppich liegt nur so herum und trägt nichts zum Gespräch bei?
0[1|froh|trommel|total|🗣️ Der Plauderteppich]Dann rollen Sie den Plauderteppich aus! Er sagt Ihnen ehrlich, was er von Ihren Schuhen hält!
1[1|traurig]Er hat meine Socken ausgelacht. Aber er hatte recht.
0[2|blitz|🗣️ Der Plauderteppich]Nur vierzig Taler! Wer leise gehen will, muss sich vorher entschuldigen!
O[2]Den Teppich bitte nicht zusammen mit der Fußmatte halten. Die beiden sprechen nicht miteinander.
0[0|traurig|gong]Zu viel Geplapper zu Hause? Seit wann denn bloß?
0[1|froh|trommel|total|🤫 Pssst-Spray]Zum Glück gibt es Stillespray! Einmal sprühen, und sogar der Kühlschrank denkt nach!
1[1|froh]Und das Beste daran ist, dass ...
0[2|blitz|🤫 Pssst-Spray]Nur fünf Taler! Sehen Sie? Kein Wort zu viel!
O[2]Der Kunde spricht seit heute Morgen wieder. Leider über seinen Teppich.`],
['Der Kuchen zum Umhängen', `0[0|traurig|gong]Sie sind unterwegs, und weit und breit ist kein Kuchen? Schrecklich!
0[1|froh|trommel|total|🍰 Die Umhängetorte]Hier ist die Umhängetorte! Sieht aus wie eine Tasche, schmeckt aber viel besser!
1[1|froh]Ich habe mein Geld, meine Schlüssel und meinen Ausweis darin! Und ich habe alles aufgegessen!
0[2|blitz|🍰 Die Umhängetorte]Nur zehn Taler! Auch als Rucksack, dann aber nur für sehr gute Freunde!
O[2]Nicht für Tage über zwanzig Grad geeignet. Oder für Menschen mit Selbstbeherrschung.
0[0|traurig|gong]Und danach? Danach sitzt die Hose! Und zwar viel zu gut!
0[1|froh|trommel|total|👖 Die Mitdenkhose]Die Mitdenkhose wächst mit! Sie seufzt nur ganz leise dabei!
1[1]Meine hat heute schon zweimal geseufzt. Und einmal gelacht.
0[2|blitz|👖 Die Mitdenkhose]Nur zwanzig Taler! Der Knopf wird bereits nach Hause geschickt!
O[2]Die Hose sagt Ihrem Arzt nichts. Versprochen.`],
['Ein Freund aus Pappe', `0[0|traurig|gong]Alle sind beschäftigt, und Sie möchten so gern gewinnen?
0[1|froh|trommel|total|🧍 Papp-Paul]Dann spielen Sie mit Papp-Paul! Der einzige Gegner, der immer verliert und dabei lächelt!
1[1|traurig]Er hat mich beim Schach geschlagen. Ich verstehe es auch nicht.
0[2|blitz|🧍 Papp-Paul]Nur dreizehn Taler! Bei Regen wird er sehr nachgiebig!
O[2]Papp-Paul sucht selbst einen Freund. Er hat gestern wieder den ganzen Abend gelächelt.
0[0|froh|gong]Sie kennen Papp-Paul? Dann lernen Sie jetzt seine Schwester kennen!
0[1|froh|trommel|total|🧍 Papp-Paula]Papp-Paula! Sie steht einfach neben Ihnen und findet alles gut, was Sie sagen!
1[1|verliebt]Wir haben am selben Tag Geburtstag! Sie hat jedenfalls nicht widersprochen!
0[2|blitz|🧍 Papp-Paula]Nur vierzehn Taler! Zusammen kosten sie weniger, aber sie streiten im Karton!
O[2]Bitte stellen Sie die beiden nicht nebeneinander ans offene Fenster. Sie wollen immer schon mal weg.`],
['Regen für zu Hause', `0[0|traurig|gong]Draußen regnet es, und Sie sitzen drinnen im Trockenen? Wie langweilig!
0[1|froh|trommel|total|🌧️ Heimregen]Holen Sie sich Heimregen! Jetzt mit echter Pfütze und einem Hauch von November!
1[1|froh|hopp]Mein Wohnzimmer hat jetzt einen Fluss! Gestern kam ein Boot vorbei!
0[2|blitz|🌧️ Heimregen]Nur fünfundzwanzig Taler! Die Sonne kommt nächstes Jahr als Zubehör!
O[2]Vor dem Einschalten bitte Bücher, Betten und Großeltern hochstellen.
0[0|traurig|gong]Ist Ihnen jetzt alles nass geworden? Das konnte ja keiner ahnen!
0[1|froh|trommel|total|🧽 Der Durstige Schwamm]Der Durstige Schwamm trinkt alles aus! Pfützen, Teiche und das halbe Hafenbecken!
1[1]Er ist jetzt größer als mein Bett. Ich schlafe auf ihm. Es ist sehr gemütlich.
0[2|blitz|🧽 Der Durstige Schwamm]Nur achtzehn Taler! Niemals drücken! Hören Sie? Niemals!
O[2]Es wurde gedrückt. Wir unterbrechen die Sendung, bis jemand das Meer zurückbringt.`],
['Omas Geheimnis', `0[0|froh|gong]Es gibt Dinge, die kann nur eine Oma! Und jetzt auch Sie!
0[1|froh|trommel|total|👵 Oma in der Tube]Oma in der Tube! Einmal drücken, und Sie sagen automatisch: Kind, du musst mehr essen!
1[1|froh]Kind, zieh dir eine Jacke an! Oh! Es wirkt! Kind, hast du auch Taschentücher?
0[2|blitz|👵 Oma in der Tube]Nur sechs Taler! Und Sie finden sofort ein Bonbon in Ihrer Tasche!
O[2]Das Bonbon ist aus dem Jahr neunzehnhundertvierundsiebzig. Es ist noch gut.
0[0|traurig|gong]Aber was ist, wenn die Oma satt ist und Sie noch Kuchen übrig haben?
0[1|froh|trommel|total|📦 Die Endlosdose]Die Endlosdose! Da passt immer noch ein Stück hinein, auch wenn alle sagen: Ich kann nicht mehr!
1[1]Ich habe hineingerufen. Es kam eine Antwort. Sie wollte auch Kuchen.
0[2|blitz|📦 Die Endlosdose]Nur neunzehn Taler! Der Deckel ist irgendwo, wie bei allen Dosen!
O[2]Zu dieser Dose passt kein Deckel. Es hat noch nie ein Deckel zu irgendeiner Dose gepasst.`,['gast5','*']]]},
{ id:'kinder', bild:'🧸', name:'Mimis Welt', unter:'Hier erklärt ein Kind', farbe:'#e08a3a', buehne:'salon', wer:['gast10','gast11'], rollen:['Weiß alles','Weiß auch viel, aber anders'], folgen:[
['Was machen Erwachsene den ganzen Tag?', `0[total|gong|froh|💼 Erwachsene]Hallo! Ich bin Mimi! Heute erkläre ich euch, was Erwachsene den ganzen Tag machen!
0[]Morgens suchen sie ihre Schlüssel. Mittags suchen sie ihre Brille. Und abends sagen sie: Was für ein Tag!
1[]Stimmt genau. Wo ist eigentlich meine Brille?
0[]Auf deiner Nase, Kapitän Kork.
1[froh]Du bist ein Genie! Und was arbeiten sie?
0[]Sie schauen ganz ernst auf Papier. Und wenn das Papier fertig ist, holen sie neues Papier.
1[]Ich war mal auf einem Schiff aus Papier. Sehr kurz.
0[]Und wenn sie müde sind, trinken sie braunes Wasser und werden wieder an!
0[total|froh]Tschüss! Nächstes Mal erkläre ich euch, warum Tante Trudel ihre Zähne nachts allein lässt!`],
['Woher kommen die Wolken?', `0[total|gong|froh|☁️ Wolken]Hallo! Heute erkläre ich euch die Wolken! Die kommen aus der Wolkenfabrik!
1[]Ich dachte, die kommen aus meiner Pfeife.
0[]Nein, das ist nur Nebel mit Geschmack.
0[]Die weißen Wolken sind frisch gewaschen. Die grauen müssen noch in die Maschine.
1[]Und wenn es regnet?
0[]Dann werden sie ausgewrungen!
1[]Und das Gewitter?
0[blitz]Das ist, wenn jemand seinen Schlüssel in der Hosentasche vergessen hat! Dann poltert es in der Trommel!
1[froh]Fünfzig Jahre auf See, und das sagt mir keiner!
0[total|froh]Tschüss! Und bitte räumt eure Taschen aus!`],
['Mein erfundenes Tier', `0[total|gong|froh|🦄 Das Tier]Hallo! Heute stelle ich euch mein Tier vor! Es heißt Brummelwutz!
1[]So eins hatte ich mal an der Angel.
0[]Es hat sechs Beine, aber es läuft nur mit zweien. Die anderen vier sind für sonntags.
1[]Sparsames Tier. Und was frisst es?
0[]Hausaufgaben!
1[froh]Dann haben wir ja beide eins gehabt.
0[]Und wenn es sich freut, macht es das Licht aus!
1[blitz]Hoppla! Wer hat das Licht ausgemacht?
0[hopp|froh]Es freut sich! Es ist hier! Hallo, Brummelwutz!
1[total|puff]Irgendetwas hat gerade meinen Bart gestreichelt.`],
['Wie man richtig streitet', `0[total|gong|froh|😠 Streiten]Hallo! Heute lernen wir streiten! Kapitän Kork, sag etwas Falsches!
1[]Spinat ist lecker.
0[wut|blitz]Gar nicht! Siehst du? Es geht schon los!
1[]Und jetzt?
0[]Jetzt musst du die Arme verschränken und schnaufen. Und dann sagst du: Du bist nicht mehr mein Freund!
1[traurig]Aber das möchte ich gar nicht sagen.
0[]Das ist gut. Dann kommen wir gleich zu Teil zwei: Vertragen!
1[froh]Den Teil mag ich.
0[]Man gibt sich die Hand und teilt einen Keks. Das größere Stück bekommt, wer recht hatte. Also ich!
0[total|froh]Tschüss! Und streitet immer nur, wenn Kekse im Haus sind!`],
['Mein Plan für die Insel', `0[total|gong|froh|👑 Mimi regiert]Hallo! Ich habe beschlossen, dass ich ab morgen die Insel regiere!
1[]Jawohl! Endlich mal jemand mit Ahnung!
0[]Regel eins: Schlafenszeit ist, wenn man eingeschlafen ist!
1[]Vernünftig.
0[]Regel zwei: Pfützen müssen besprungen werden! Und zwar von allen! Auch von Herrn Grummel!
1[]Und die Steuern?
0[]Was sind Steuern?
1[]Damit lenkt man Schiffe.
0[]Dann kriegt jeder eins! Regel drei: Jeder kriegt ein Steuer!
0[total|froh|konfetti]Tschüss, liebes Volk! Und morgen ist wieder Dienstag, weil da Nudeln sind!`]]},
{ id:'weltraum', bild:'🚀', name:'Raumschiff Gurke', unter:'Unendlich weit, fast da', farbe:'#2a3f7a', buehne:'rakete', wer:['gast11','gast7','gast3'], rollen:['Kapitän','Steuerfrau','Drückt Knöpfe'], folgen:[
['Der falsche Knopf', `O[total|gong]Der Weltraum. Unendlich groß. Und nirgends ein Klo. Dies sind die Abenteuer des Raumschiffs Gurke.
0[🪐 Tag eins]Logbuch des Kapitäns: Wir sind seit einer Stunde unterwegs, und mir ist schon langweilig.
2[]Käpten, was macht dieser rote Knopf?
0[wut]Nicht drücken, Fransen!
2[blitz]Und was macht er, wenn ich ihn schon gedrückt habe?
1[]Käpten! Wir fliegen rückwärts! Und die Scheibenwischer sind an!
0[]Im Weltraum gibt es keinen Regen! Wozu haben wir Scheibenwischer?
2[froh]Für die Sternschnuppen, Käpten! Die schmieren so!
1[hopp|froh]Wir haben gerade unseren eigenen Start überholt!
0[total]Logbuch, Nachtrag: Wir sind jetzt seit minus einer Stunde unterwegs. Mir ist immer noch langweilig.`],
['Kontakt mit dem Gemüseplaneten', `O[total|gong]Der Weltraum. Unendlich dunkel. Jemand hat vergessen, den Mond aufzufüllen.
1[🥦 Ein fremder Planet]Käpten! Vor uns liegt ein grüner Planet! Er sieht aus wie Brokkoli!
0[]Funken Sie: Wir kommen in Frieden und ohne Soße!
2[]Sie antworten! Sie fragen, warum unser Schiff Gurke heißt!
0[]Ruhe jetzt. Ganz ruhig. Sagen Sie, es ist ein Familienname.
1[blitz]Sie sind beleidigt! Sie werfen mit Erbsen!
2[puff]Treffer! Die Kantine ist voll! Es gibt heute Eintopf!
0[froh]Danken Sie ihnen für das Mittagessen!
1[]Jetzt sind sie verwirrt. Sie haben aufgehört.
0[total|froh]Logbuch: Frieden geschlossen. Zwei Teller gegessen. Ein guter Tag für die Gurke.`],
['Die Schwerkraft ist kaputt', `O[total|gong]Der Weltraum. Oben ist unten, und unten ist Fransen.
2[🙃 Störung an Bord]Käpten! Die Schwerkraft ist ausgefallen! Meine Suppe schwebt!
0[]Dann essen Sie schneller, bevor sie abfliegt!
1[hopp]Juhu! Ich kann einen Salto! Ich kann neun Saltos! Ich kann nicht mehr aufhören!
0[]Fransen, reparieren Sie die Schwerkraft!
2[]Ich habe sie mal kurz aus- und wieder eingeschaltet.
2[puff|blitz]Aua. Sie geht wieder.
1[]Käpten, Sie sitzen auf dem Knopf für die Hupe.
0[]Ich weiß. Er ist als einziger warm.
0[total]Logbuch: Alles wieder unten. Bis auf die Suppe. Die Suppe hat jetzt ihr eigenes Leben.`],
['Das schwarze Loch', `O[total|gong]Der Weltraum. Manche Löcher sind schwarz. Andere sind in Fransens Socken.
1[blitz|⚫ Gefahr voraus]Käpten! Ein schwarzes Loch! Es verschluckt alles! Sterne! Licht! Unsere Anzahlung!
0[]Volle Kraft rückwärts!
2[]Käpten, da ist jemand drin! Er hängt Wäsche auf!
0[]Fragen Sie, ob er meine linken Socken hat!
2[]Er sagt, er hat alle linken Socken! Seit Anbeginn der Zeit!
1[froh]Dann ist hier die Lösung für das größte Rätsel des Universums!
0[verliebt]Und er gibt sie uns zurück?
2[]Er tauscht. Er möchte dafür einen Montag.
0[total|froh|konfetti]Geben Sie ihm alle! Logbuch: Keine Montage mehr. Warme Füße. Geschichte geschrieben.`],
['Post von der Erde', `O[total|gong]Der Weltraum. Vier Milliarden Kilometer von zu Hause entfernt. Und trotzdem klingelt es.
2[✉️ Der Postbote]Käpten, da ist ein Briefträger an der Luke! Er ist mit dem Fahrrad da!
0[]Lassen Sie ihn herein! Und bieten Sie ihm Luft an!
1[]Wir haben Post von der Flugleitung! Da steht: Haben Sie den Herd ausgemacht?
0[]Fransen?
2[traurig]Käpten?
1[blitz]Umdrehen! Alles umdrehen! Vier Milliarden Kilometer zurück!
0[]Wir waren doch fast da! Wo wollten wir eigentlich hin?
2[froh]Käpten! Entwarnung! Wir haben gar keinen Herd! Wir haben immer nur kalt gegessen!
0[total|froh]Logbuch: Wir haben den Postboten behalten. Er hat Kuchen dabei und kennt eine Abkürzung.`]]},
{ id:'maerchen', bild:'📖', name:'Märchen mit Loch', unter:'Vorlesen am Kamin', farbe:'#a0522d', buehne:'salon', wer:['gast5','gast10'], rollen:['Liest vor','Fragt nach'], folgen:[
['Die Prinzessin auf der Bohne', `0[total|gong|👑 Die Prinzessin]Es war einmal eine Prinzessin, die lag auf zwanzig Matratzen. Darunter lag eine Bohne.
1[]Warum lag da eine Bohne?
0[]Das war ein Test, mein Schatz.
1[]Und hat die Bohne bestanden?
0[]Die Bohne hat hervorragend geschlafen. Nur die Prinzessin ist heruntergefallen.
1[]Von zwanzig Matratzen? Warum hat sie denn keine Leiter?
0[]Weil der König alles Geld für Matratzen ausgegeben hatte.
1[froh]Dann soll er doch die Bohne einpflanzen! Dann kann sie an der Ranke hochklettern!
0[blitz]Kind, du hast gerade zwei Märchen repariert.
0[total|froh]Und wenn sie nicht heruntergefallen sind, dann klettern sie noch heute.`],
['Der Wolf und die sieben Termine', `0[total|gong|🐺 Der Wolf]Es war einmal ein Wolf, der klopfte an die Tür der sieben Geißlein.
1[]Hatte er einen Termin?
0[]Nein. Und genau da begann das Problem.
0[]Die Geißlein riefen: Du bist nicht unsere Mutter! Unsere Mutter ruft vorher an!
1[]Und dann hat er Kreide gegessen?
0[]Drei Stück. Mit Senf. Danach konnte er sehr schön schreiben, aber nicht mehr reden.
1[froh]Dann konnte er doch einen Brief schreiben!
0[]Das tat er. Darin stand: Ich wollte nur fragen, ob ihr mitspielt.
1[traurig]Oh. Der arme Wolf.
0[total|froh]Seitdem spielen sie jeden Freitag Karten. Der Wolf verliert immer. Er macht das mit Absicht.`],
['Rapunzel geht zum Friseur', `0[total|gong|💇 Rapunzel]Es war einmal ein Mädchen mit sehr, sehr langem Haar. Es wohnte ganz oben in einem Turm.
1[]Wie lange dauert da das Haarewaschen?
0[]Von Ostern bis Weihnachten.
0[]Eines Tages rief ein Prinz: Rapunzel, lass dein Haar herunter!
1[]Au! Das ziept doch!
0[wut]Das sagte sie auch! Und dann sagte sie: Nimm gefälligst die Treppe!
1[]Es gab eine Treppe?
0[]Natürlich. Gleich neben dem Aufzug. Es hatte nur nie jemand gefragt.
1[froh]Und haben sie geheiratet?
0[total|froh]Nein. Sie hat einen Friseurladen aufgemacht. Und der Prinz fegt dort bis heute.`],
['Der Froschkönig will nicht', `0[total|gong|🐸 Der Frosch]Es war einmal eine Königstochter, die küsste einen Frosch.
1[]Bäh! Hat sie vorher gefragt?
0[]Leider nicht. Und der Frosch wurde zu einem Prinzen.
1[froh]Hat er sich gefreut?
0[]Kein bisschen! Er rief: Ich hatte gleich einen Termin bei einer Fliege!
1[]Und jetzt passt er nicht mehr auf sein Seerosenblatt.
0[]Er saß trotzdem darauf. Es ging unter. Er auch. Er blieb aber höflich.
1[]Kann sie ihn nicht zurückküssen?
0[blitz]Das hat sie versucht. Jetzt sind sie beide Frösche.
0[total|froh]Und sie sind sehr glücklich. Man hört sie jeden Abend. Sie streiten, wer quakt.`],
['Hänsel, Gretel und die Bäckerin', `0[total|gong|🏠 Das Häuschen]Es waren einmal zwei Kinder, die fanden im Wald ein Haus aus Lebkuchen.
1[]Und was hat die Baubehörde dazu gesagt?
0[]Die war schon da. Sie hatte den Balkon gegessen.
0[]Eine alte Frau öffnete und rief: Knusper, knusper, wer knabbert an meinem Eigenheim?
1[]Das ist ja auch nicht nett von den Kindern!
0[]Genau! Ich hatte vier Wochen daran gebacken!
1[blitz]Du? Tante Trudel, warst du das?
0[]Äh. Ich meine natürlich: sie. Die Frau. Die sehr nette, missverstandene Frau.
1[]Darf ich mal bei dir ins Regenrohr beißen?
0[total|froh]Aber nur hinten. Vorne ist frisch gestrichen. Mit Zuckerguss.`]]},
{ id:'auktion', bild:'🔨', name:'Zum Ersten, zum Zweiten, zum Kaputten', unter:'Die Versteigerung', farbe:'#9a7a1f', buehne:'gericht', wer:['gast6','*','gast5'], rollen:['Auktionator','Bietet mit','Bietet dagegen'], folgen:[
['Ein halber Regenschirm', `0[total|gong|froh|☂️ Ein halber Regenschirm]Willkommen! Wir versteigern einen halben Regenschirm! Ideal, wenn es nur links regnet!
1[]Ich biete drei Taler!
2[]Vier! Ich habe zu Hause die andere Hälfte!
1[]Fünf! Und einen Knopf!
2[wut]Sechs! Und zwei Knöpfe! Und meinen Schwiegersohn!
0[blitz]Der Schwiegersohn ist geboten! Wer bietet mehr als einen Schwiegersohn?
1[]Ist er handwerklich begabt?
2[]Nein. Darum biete ich ihn ja.
0[trommel]Zum Ersten, zum Zweiten, und verkauft! Der Schirm geht nach links!
2[total|froh]Und ich bin den Schwiegersohn los! Was für ein Schnäppchen!`],
['Die Kiste ohne Schlüssel', `0[total|gong|froh|📦 Die geheime Kiste]Hier ist eine Kiste! Was ist drin? Keiner weiß es! Der Schlüssel liegt in der Kiste!
2[]Schütteln Sie mal!
0[puff]Es klappert! Es klirrt! Es sagt: Lassen Sie das!
1[blitz]Zwanzig Taler! Eine Kiste, die reden kann!
2[]Einundzwanzig! Mein Mann konnte auch reden, der war aber nicht so praktisch!
1[wut]Dreißig! Und ich lese ihr abends etwas vor!
2[verliebt]Ach, das ist aber lieb. Dann sollen Sie die Kiste haben.
0[trommel]Zum Ersten, zum Zweiten, verkauft! Und was sagen Sie jetzt, Kiste?
1[]Sie sagt, sie hätte lieber die Dame gehabt.
0[total|froh]Bezahlt wird vorne! Getröstet wird hinten!`],
['Der Stuhl eines Königs', `0[total|gong|froh|🪑 Der Königsstuhl]Auf diesem Stuhl saß einst ein König! Allerdings nur kurz! Es war ihm zu hart!
1[]Welcher König denn?
0[]Er wollte nicht erkannt werden. Er trug die Krone in der Tüte.
2[]Fünfzig Taler, wenn noch etwas Königliches daran klebt!
1[]Da klebt ein Kaugummi!
0[blitz]Ein königlicher Kaugummi! Das verdoppelt den Preis!
2[]Hundert!
1[]Den habe ich gerade erst dahin geklebt.
0[trommel]Zu spät! Verkauft! An die Dame mit dem feinen Gespür für Kaugummi!
2[total|froh]Erdbeere. Der Mann hatte Geschmack.`],
['Eine Minute Ruhe', `0[total|gong|froh|🤫 Eine Minute Ruhe]Heute etwas Besonderes! Wir versteigern eine Minute absolute Ruhe!
2[]Zehn Taler! Seit neunzehnhundertsechzig warte ich darauf!
1[]Elf! Mein Nachbar übt gerade Dudelsack!
2[]Zwölf! Meiner auch! Zusammen!
0[]Höre ich dreizehn? Ich höre dreizehn! Ich höre überhaupt sehr viel!
1[wut]Dreizehn, wenn Sie jetzt endlich still sind!
0[trommel]Verkauft! Die Minute beginnt genau jetzt!
2[]War es das schon?
1[traurig]Sie haben hineingeredet! Das war meine Minute!
0[total|froh]Umtausch ausgeschlossen! Als Nächstes: ein sehr lautes Huhn!`],
['Das Bild vom letzten Mal', `0[total|gong|froh|🖼️ Ein Gemälde]Dieses Gemälde zeigt diesen Raum, diese Auktion und Sie alle! Es wird gerade noch gemalt!
2[]Auf dem Bild biete ich vierzig Taler. Dann muss ich das wohl.
1[]Und ich biete auf dem Bild fünfzig. Na gut. Fünfzig!
2[]Auf dem Bild stehe ich gerade auf und tanze.
0[]Dann bitte!
2[tanz|froh]Meine Hüfte steht aber nicht auf dem Bild!
1[blitz]Oh! Auf dem Bild fällt gleich der Hammer herunter!
0[puff]Aua! Mein Fuß!
1[]Auf dem Bild haben Sie aber gelächelt.
0[total|trommel]Verkauft! An die Zukunft! Und bitte malen Sie mir ein Pflaster dazu!`]]},
{ id:'mode', bild:'👗', name:'Schick oder schief', unter:'Das Modemagazin', farbe:'#b04a9c', buehne:'gala2', wer:['gast12','*'], rollen:['Modekennerin','Laufsteg-Talent'], folgen:[
['Der Teppich-Trend', `0[total|gong|✨ Der Trend]Willkommen bei Schick oder schief. Der Trend der Woche heißt: Teppich.
1[]Ich trage einen Teppich. Er ist von meiner Tante. Sie sucht ihn schon.
0[]Drehen Sie sich einmal. Spüren Sie, wie der Raum gemütlicher wird?
1[tanz|froh]Auf mir hat eben jemand seine Schuhe abgetreten!
0[]Das ist das größte Lob, das Mode bekommen kann.
1[]Kann ich damit auch in den Regen?
0[]Mode kennt keinen Regen. Teppich leider schon.
1[traurig]Er wird jetzt schwerer. Und er riecht nach Hund.
0[trommel|🏷️ Das Urteil]Schick oder schief? Ich sage: schick. Aber bitte einmal im Jahr ausklopfen.
1[total|hopp|puff|froh]Hatschi! Ich bin wunderschön!`],
['Zwei verschiedene Schuhe', `0[total|gong|👟 Der Fehler]Guten Abend. Heute sprechen wir über Mut. Unten herum.
1[]Ich habe zwei verschiedene Schuhe an. Es war dunkel.
0[]Links ein Stiefel. Rechts ein Hausschuh. Ein Bein will wandern, das andere will bleiben.
1[froh]Genau so fühle ich mich jeden Morgen!
0[]Und was ist das für ein Geräusch beim Gehen?
1[]Das ist die Ente. Sie wohnt im Stiefel.
0[verliebt]Mode, die lebt. Und quakt. Ich bin gerührt.
1[]Sie beißt nur, wenn ich tanze.
0[trommel|🏷️ Das Urteil]Schick oder schief? Schief. Aber so schief, dass es wieder gerade ist.
1[total|tanz|blitz]Au! Ich habe getanzt!`],
['Der Hut, der alles kann', `0[total|gong|🎩 Der Hut]Guten Abend. Ein guter Hut verändert einen Menschen. Ein schlechter Hut verändert die ganze Straße.
1[]Meiner ist zwei Meter breit. Ich komme nur noch schräg durch Türen.
0[]Und was ist oben auf dem Hut?
1[froh]Ein Garten! Ein kleiner Teich! Und ein Gartenzwerg, der mich nicht mag!
0[]Wie fühlen Sie sich darunter?
1[]Es ist immer schattig. Neulich hat jemand auf mir gepicknickt.
0[]Mode soll verbinden. Und Decken ausbreiten.
1[]Der Hut hat jetzt eine eigene Postleitzahl.
0[trommel|🏷️ Das Urteil]Schick oder schief? Schick. Und im Obergeschoss ist noch etwas frei.
1[total|froh]Ich ziehe gern bei mir ein!`],
['Unsichtbare Mode', `0[total|gong|🫥 Die Kollektion]Heute sehen wir die unsichtbare Kollektion. Bitte schauen Sie ganz genau hin.
1[]Ich trage gerade einen unsichtbaren Mantel über meiner normalen Kleidung.
0[]Dieser Faltenwurf. Diese Knöpfe. Ich zähle neun.
1[]Es sind nur acht. Einer ist abgefallen. Vorsicht, nicht drauftreten!
0[]Wer hat ihn entworfen?
1[]Er stand auf einmal nicht da. Da habe ich ihn mitgenommen.
0[]Und wie wäscht man ihn?
1[froh]Man hängt ihn auf und sucht ihn dann den ganzen Tag!
0[trommel|🏷️ Das Urteil]Schick oder schief? Ich habe selten etwas so Schönes nicht gesehen.
1[total]Moment. Wo ist er? Ich hatte ihn doch eben noch an!`],
['Mode aus der Küche', `0[total|gong|🍝 Essbare Mode]Guten Abend. Heute ist Mode wieder geschmackvoll. Und zwar wirklich.
1[froh]Ich trage eine Kette aus Nudeln, einen Gürtel aus Lauch und Ohrringe aus Radieschen!
0[]Was sagt Ihr Umfeld dazu?
1[]Mein Umfeld kaut noch.
0[]Und dieser Schal? So lang. So warm. So käsig.
1[]Es ist ein sehr langes Stück Pizza. Ich friere nie und ich hungere nie!
0[verliebt]Endlich Mode, die man nicht aufbewahren muss.
1[]Mir fehlt jetzt aber ein Ohrring. War das der Kameramann?
0[trommel|🏷️ Das Urteil]Schick oder schief? Schick. Mit etwas mehr Salz an den Schultern.
1[total|hopp|froh]Guten Appetit! Aber bitte nur von links!`]]},
{ id:'reise', bild:'🧳', name:'Weg hier!', unter:'Das Reisemagazin', farbe:'#1f9aa8', buehne:'natur', wer:['gast0','gast11'], rollen:['Reist gern','War schon da'], folgen:[
['Die Insel der Schlafenden', `0[total|gong|froh|🏝️ Schnarchhausen]Hallo aus Schnarchhausen! Hier schläft seit elf Jahren das ganze Dorf!
1[]Ich war schon mal da. Ich habe nichts davon gemerkt.
0[]Das Hotel hat achtzig Betten und keine Rezeption. Man legt sich einfach irgendwo dazu.
1[]Das Frühstück gibt es am Abend. Des nächsten Jahres.
0[]Die Sehenswürdigkeit: ein Mann, der sich im Schlaf umdreht! Täglich um drei!
1[froh]Das ist großartig. Beim letzten Mal habe ich geklatscht. Das hätte ich nicht tun sollen.
0[blitz]Was ist passiert?
1[]Einer ist aufgewacht. Er war sehr enttäuscht.
0[schlaf|total]Ich setze mich nur mal kurz hin. Nur ganz kurz. Zurück ins ...`],
['Das Land, in dem alles klein ist', `0[total|gong|froh|🔍 Klitzeklein]Hallo aus Klitzeklein! Bitte treten Sie leise auf. Das hier unten ist die Hauptstadt!
1[]Ups. Ich glaube, ich stehe im Rathaus.
0[]Das ganze Land passt auf einen Tisch! Das Nachbarland ist der Stuhl!
1[]Ich habe hier zu Mittag gegessen. Vierhundert Portionen. Ich hatte noch Platz.
0[]Die Menschen sind sehr freundlich! Sie winken! Oder sie rufen um Hilfe, ich höre das so schlecht!
1[]Mir hat der König die Hand geschüttelt. Also den Fingernagel.
0[blitz]Achtung, da kommt eine Katze!
1[]Hier nennt man das: Weltuntergang mit Schnurrbart.
0[total|froh]Die Eintrittskarte kostet nichts! Man muss nur auf dem Heimweg die Schuhe ausklopfen!`],
['Der Berg nach unten', `0[total|gong|froh|⛰️ Der Unterberg]Hallo vom tiefsten Berg der Welt! Er geht nach unten!
1[]In meiner Jugend nannten wir das ein Loch.
0[]Der Gipfel liegt neunhundert Meter unter uns! Oben ist der Einstieg, unten die Aussicht!
1[]Die Aussicht ist dunkel. Aber sehr weit.
0[]Die Bergsteiger hier heißen Bergfaller!
1[froh]Der Rückweg ist anstrengend. Der Hinweg geht dafür sehr schnell.
0[]Ich rufe jetzt mal nach dem Echo! Hallo!
1[]Das Echo sagt: Schon wieder Sie.
0[total|froh]Packen Sie eine Lampe ein! Und jemanden, der oben das Seil hält! Kapitän? Wo ist das Seil?`],
['Urlaub im eigenen Wohnzimmer', `0[total|gong|froh|🛋️ Balkonien]Hallo aus Ihrem Wohnzimmer! Heute machen wir Urlaub zu Hause!
1[]Das Meer ist hier etwas kleiner. Es steht in einem Glas.
0[]Der Strand ist aus Krümeln! Und die Eingeborenen sitzen auf dem Sofa und wollen die Fernbedienung!
1[]Ich habe versucht, ihre Sprache zu lernen. Sie sagen nur: Geh mal aus dem Bild.
0[]Unternehmen Sie einen Ausflug in den Flur! Dort lebt der wilde Staubsauger!
1[blitz]Er hat geknurrt! Ich habe es gehört!
0[]Und abends geht die Sonne unter, sobald jemand den Schalter findet!
1[froh]Das war der schönste Urlaub seit Langem. Und nur ein Sonnenbrand. Vom Toaster.
0[total|froh]Schreiben Sie sich eine Karte! Sie kommt sofort an!`],
['Die Stadt ohne Türen', `0[total|gong|froh|🧱 Zugmauern]Hallo aus Zugmauern! In dieser Stadt hat man alle Türen vergessen!
1[]Schöne Häuser. Man kommt nur nicht hinein. Und die anderen nicht heraus.
0[]Man unterhält sich durch die Wand! Ich habe hier sehr nette Steine kennengelernt!
1[]Einmal im Jahr gibt es das Fest der offenen Tür. Es wird jedes Mal abgesagt.
0[]Ein Mann baut gerade ein Fenster ein! Die Leute stehen Schlange, um hineinzugucken!
1[froh]Was sieht man denn?
0[]Einen Mann, der herausguckt! Er freut sich so!
1[verliebt]Ich habe eine Tür dabei. Eine kleine. Für Notfälle.
0[total|blitz|konfetti]Kapitän Kork, Sie sind ab heute hier Bürgermeister!`]]},
{ id:'musik', bild:'🎸', name:'Bass und Blamage', unter:'Die Musiksendung', farbe:'#5a2f8a', buehne:'gala2', wer:['gast13','gast6'], rollen:['Musiker','Kann nicht singen, tut es'], folgen:[
['Das Lied vom Kühlschrank', `1[total|gong|applaus|froh]Musik! Glitzer! Und heute neu: ein Lied, das niemand bestellt hat!
0[🎵 Kühlschranklicht]Das Stück heißt Kühlschranklicht. Es geht um Liebe. Und um Käse.
0[tanz]Oh, du mein Kühlschranklicht, brennst du auch, wenn man dich nicht sieht? Ich weiß es nicht!
1[traurig]Das hat mich so berührt! Meiner brennt nämlich nicht mehr!
0[tanz]Oh, du mein Kühlschranklicht, ich habe Hunger, doch du sagst nur: Mach die Tür zu!
1[]Darf ich den Refrain mitsingen?
0[]Bitte nicht.
1[tanz|froh|blitz]Mach die Tür zu! Mach die Tür zu!
0[traurig]Jetzt ist die Milch sauer geworden.
1[total|applaus|froh]Ein Erfolg! Nächste Woche: Die Ballade vom Gefrierfach!`],
['Die leiseste Band der Welt', `1[total|gong|applaus|froh]Hier ist die Sendung, bei der sogar die Ohren aufstehen!
0[🎵 Die Leisen]Ich habe eine neue Band. Sie heißt Die Leisen. Wir spielen so leise, dass man uns nur sieht.
1[]Und wann geht es los?
0[]Wir sind schon beim dritten Lied.
1[verliebt]Ich habe Gänsehaut! Oder es zieht!
0[]Jetzt kommt das Schlagzeugsolo.
1[]Ich höre etwas!
0[]Das war dein Magen. Er war aber im Takt.
1[froh]Dann spiele ich mit! Mein Magen und ich, wir sind jetzt berühmt!
0[total|applaus]Danke. Das war unser lautestes Konzert.`],
['Der Hit mit nur einem Wort', `1[total|gong|applaus|froh]Er ist wieder da! Der Mann mit der Gitarre und ohne Plan!
0[🎵 Nudeln]Mein neuer Hit hat nur ein Wort. Dadurch kann ihn jeder mitsingen.
0[tanz]Nudeln! Nudeln! Nudeln, Nudeln, Nudeln!
1[tanz|froh]Nudeln! Ich kann es! Ich kann es auswendig!
0[]Jetzt kommt die traurige Strophe.
0[traurig]Nudeln.
1[traurig]Oh nein. Was ist mit ihnen passiert?
0[]Sie waren zu lange im Wasser.
1[]Und wie geht es aus?
0[total|konfetti|tanz|froh]Mit Soße!`],
['Das Instrument aus Müll', `1[total|gong|applaus|froh]Heute wird es laut, heute wird es seltsam, heute riecht es ein bisschen!
0[🎵 Die Eimerharfe]Ich habe ein Instrument gebaut. Aus einem Eimer, einem Rechen und einem alten Käsebrot.
1[]Und was macht das Käsebrot?
0[]Das ist mein Pausenbrot. Aber es hat sich gut eingefügt.
0[trommel]Hört ihr das? Das ist der Rechen. Und das da hinten ist der Hausmeister, er will den Eimer zurück.
1[froh]Spielen Sie etwas Romantisches!
0[puff]Das war romantisch.
1[]Es hat gequalmt!
0[]Ja. So ist die Liebe.
1[total|applaus|froh]Meine Damen und Herren, die Eimerharfe! Bitte lüften Sie jetzt!`],
['Der Wettbewerb der Ohrwürmer', `1[total|gong|applaus|froh]Willkommen zum großen Ohrwurm-Wettbewerb! Wer ihn hört, wird ihn nie wieder los!
0[🎵 Schubidu]Hier kommt meiner. Schubidu, der Schuh ist zu.
1[]Das ist doch gar nicht so schlimm.
0[]Warte ab.
1[]Schubidu, der Schuh ist zu. Oh nein.
0[froh]Siehst du?
1[traurig]Schubidu! Machen Sie das weg! Ich habe morgen eine Hochzeit!
0[]Es gibt nur ein Gegenmittel: einen anderen Ohrwurm. Dideldei, das Ei ist frei.
1[tanz]Schubidu, der Schuh ist zu, dideldei, das Ei ist frei!
0[total|froh|konfetti]Jetzt hat er beide. Gute Nacht, liebe Zuschauer. Und viel Glück.`]]},
{ id:'sterne', bild:'🔮', name:'Sterne ohne Gewähr', unter:'Das Horoskop', farbe:'#4a3f9a', buehne:'nacht', wer:['gast5','gast7'], rollen:['Sieht alles, außer ohne Brille','Will es sofort wissen'], folgen:[
['Die Woche der Gabel', `0[total|gong|🔮 Die Glaskugel]Ich schaue in die Kugel. Ich sehe Nebel. Ach, ich muss sie nur mal putzen.
1[]Was sagen die Sterne? Schnell! Ich platze gleich!
0[🐟 Hering]Der Hering bekommt heute Besuch. Er sollte nicht aufmachen. Es sind die anderen Heringe.
0[🍴 Gabel]Wer im Zeichen der Gabel geboren ist, hat diese Woche viel Pech mit Suppe.
1[traurig]Oh nein! Ich bin Gabel! Und heute ist Suppentag!
0[]Dann leihen Sie sich einen Löffel. Der Löffel ist gerade in der Liebe sehr erfolgreich.
1[verliebt]Kennt er mich schon?
0[🧦 Socke]Und die Socke findet endlich ihren Partner. Er war die ganze Zeit hinter dem Schrank.
0[total|froh]Alle Angaben ohne Gewähr. Die Sterne haben beim Sprechen genuschelt.`],
['Der Mond ist zu Besuch', `0[total|gong|🌕 Der Mond]Heute steht der Mond im dritten Haus. Er hat geklingelt, aber es war das falsche.
1[]Und was bedeutet das für mich?
0[]Sie werden heute einer Person begegnen, die genauso aussieht wie Sie.
1[blitz]Wo? Wann?
0[]Im Badezimmer. Um sieben.
0[🪑 Hocker]Wer im Zeichen des Hockers geboren ist, wird diese Woche oft gebraucht, aber selten bedankt.
0[🧅 Zwiebel]Die Zwiebel bringt alle zum Weinen, meint es aber nicht so.
1[]Und wer bekommt das viele Geld?
0[]Der Nachbar. Es ist immer der Nachbar.
1[total|froh|hopp]Dann ziehe ich sofort nebenan ein!`],
['Die Kugel hat Schluckauf', `0[total|gong|🔮 Störung]Meine Kugel hat heute Schluckauf. Sie sieht immer nur kurze Stückchen.
0[blitz]Ich sehe eine Reise! Und jetzt sehe ich ein Butterbrot!
1[]Eine Reise mit einem Butterbrot! Das passt ja!
0[blitz]Ich sehe einen großen, dunklen, gut aussehenden ...
1[verliebt]Ja? Ja?
0[]... Schrank.
1[]Hat er Humor?
0[blitz]Jetzt sehe ich Sie! Sie sind sehr alt! Und Sie sitzen neben mir!
1[]Das bin nicht ich, das ist Ihr Spiegelbild in der Kugel.
0[total]Donnerwetter. Ich habe mich gut gehalten.`],
['Glückszahlen', `0[total|gong|🍀 Glück]Heute verrate ich Ihre Glückszahlen. Bitte halten Sie einen Stift bereit. Und die Luft an.
1[]Ich halte! Ich halte!
0[]Die erste Zahl ist sieben. Die zweite Zahl ist rund. Die dritte Zahl möchte nicht genannt werden.
1[]Warum denn nicht?
0[]Sie hatte schlechte Erfahrungen mit einer Bruchrechnung.
0[🎲 Der Glückstag]Ihr Glückstag ist gestern. Schade, dass Sie nichts gemacht haben.
1[traurig]Ich habe den ganzen Tag Wäsche gefaltet!
0[]Dann war das Glück in der Wäsche. Haben Sie in die Taschen geschaut?
1[blitz|hopp|froh]Ein Taler! Da war wirklich ein Taler!
0[total|froh]Die Sterne lügen nie. Sie wundern sich nur manchmal selbst.`],
['Was die Teetasse verrät', `0[total|gong|🍵 Die Teetasse]Heute lesen wir im Teesatz. Trinken Sie aus und zeigen Sie mir den Boden.
1[]Fertig! Ich habe auch den Satz gegessen!
0[]Dann muss ich jetzt in Sie hineinschauen. Machen Sie mal Aaa.
1[]Aaa!
0[blitz]Ich sehe etwas! Ganz hinten! Etwas Dunkles kommt auf Sie zu!
1[traurig]Ist es ein Unglück?
0[]Nein, es ist das Mittagessen. Es ist schon auf dem Weg.
1[froh]Und danach?
0[]Danach sehe ich ein Nickerchen. Lang. Warm. Mit Decke.
1[total|froh]Das ist die schönste Zukunft, die ich je hatte!`]]},
{ id:'dating', bild:'💘', name:'Topf sucht Deckel', unter:'Die Kuppelshow', farbe:'#d23f5a', buehne:'sofa3', wer:['gast6','*','*'], rollen:['Verkuppelt alle','Topf','Deckel'], folgen:[
['Ein Abend mit Krümeln', `0[total|gong|applaus|froh]Willkommen bei Topf sucht Deckel! Heute knistert es! Das ist die Lampe, die ist gleich kaputt!
0[💘 Runde eins]Lieber Topf, was ist Ihnen bei einem Menschen wichtig?
1[]Dass er mich nicht unterbricht, wenn ich ...
2[]Mir auch!
0[blitz]Volltreffer! Und was ist Ihr größter Fehler?
2[]Ich esse im Bett Zwieback.
1[verliebt]Ich sammle Krümel!
0[konfetti]Hören Sie das? Das ist das Schicksal! Oder doch wieder die Lampe!
2[froh]Darf ich dir meinen Zwieback zeigen?
0[total|applaus|froh]Wir blenden jetzt aus! Aus Anstand! Und weil es so krümelt!`],
['Die stumme Verabredung', `0[total|gong|applaus|froh]Guten Abend, ihr einsamen Herzen und ihr anderen Organe!
0[💘 Runde eins]Heute schauen sich zwei Menschen in die Augen! Ohne zu lachen!
1[]Ich schaue.
2[]Ich schaue zurück.
1[]Du hast da etwas zwischen den Zähnen.
2[froh]Hihi. Das ist noch von gestern. Willst du auch?
0[blitz]Es wurde gelacht! Was für ein Funke! Wer lädt wen ein?
1[]Ich kann ein Gericht kochen. Es ist Wasser.
2[verliebt]Wasser ist mein Lieblingsessen!
0[total|applaus|froh]Ich habe schon Ehen aus weniger Wasser gesehen!`],
['Gegensätze', `0[total|gong|applaus|froh]Man sagt, Gegensätze ziehen sich an! Heute sehen wir, ob sie sich dabei helfen!
1[]Ich stehe um fünf Uhr auf.
2[]Um fünf Uhr gehe ich ins Bett.
0[froh]Perfekt! Sie brauchen nur eine Decke!
1[]Ich mag es ordentlich.
2[]Ich habe heute eine Gabel in meinem Schuh gefunden.
1[verliebt]Eine Gabel? Ich vermisse seit Monaten eine Gabel!
0[blitz]Ist es etwa dieselbe Gabel?
2[froh]Sie hat drei Zinken und ist traurig!
1[]Das ist sie! Das ist Gisela!
0[total|konfetti|applaus|froh]Zwei Menschen, eine Gabel! So schreibt nur das Leben! Oder ein Besteckkasten!`],
['Das Kompliment', `0[total|gong|applaus|froh]Heute üben wir Komplimente! Bitte nur gute, letztes Mal gab es Tränen!
0[💘 Komplimente]Lieber Topf, fangen Sie an!
1[]Deine Ohren sind auf beiden Seiten. Das gefällt mir.
2[verliebt]Danke. Du riechst wie ein Haus, in dem jemand gebacken hat. Vor einer Weile.
1[]Deine Stimme ist so schön, ich habe gar nicht zugehört.
2[]Deine Augen sind wie Pfützen. Man möchte hineinspringen.
0[blitz]Bitte nicht springen! Wir sind nicht versichert!
1[froh]Wollen wir zusammen eine Pfütze suchen?
2[]Ich habe die Gummistiefel schon an.
0[total|applaus|froh]Sie hüpfen davon! Ich brauche ein Taschentuch und einen Wischmopp!`],
['Rico sucht selbst', `0[total|gong|applaus|froh]Heute eine Überraschung! Der Topf bin ich! Das ist Rico Rakete, wie Sie ihn noch nie gesehen haben: allein!
1[]Und was machen dann wir hier?
0[]Sie beide sagen mir, wer zu mir passt!
2[]Vielleicht jemand, der nicht so gut hört.
1[froh]Oder ein großer Spiegel!
0[verliebt]Ein Spiegel! Haben Sie die Nummer?
2[]Vielleicht sollten Sie beim ersten Treffen auch mal eine Frage stellen.
0[]Eine Frage! Genial! Finden Sie mich toll?
1[]Eine andere Frage.
0[total|traurig]Wie geht es Ihnen? Oh. Das fühlt sich ja ganz warm an. Können wir das noch einmal machen?`]]},
{ id:'moewisch', bild:'🗣️', name:'Möwisch für Anfänger', unter:'Der Sprachkurs', farbe:'#3a8fb0', buehne:'labor', wer:['gast1','gast3'], rollen:['Sprachlehrer','Spielt die Möwe'], folgen:[
['Lektion eins: Begrüßen', `0[total|gong|🐦 Lektion eins]Guten Tag. Heute lernen Sie, eine Möwe höflich zu begrüßen.
1[]Kra!
0[]Das bedeutet: Guten Tag, haben Sie ein Brötchen?
1[]Kra kra!
0[]Das bedeutet: Guten Tag, das ist jetzt mein Brötchen.
0[📝 Aufgabe]Sprechen Sie mir bitte nach. Kra. Der Kopf geht dabei schräg nach hinten.
1[hopp|wut]Kra! Kra! Kra!
0[]Fiete, das war jetzt aber unhöflich.
1[froh]Entschuldigung, ich habe mich in der Rolle verloren. Darf ich das Brötchen trotzdem haben?
0[total]In der nächsten Woche lernen wir, wie man Nein sagt. Das versteht allerdings keine Möwe.`],
['Lektion zwei: Im Restaurant', `0[total|gong|🍽️ Lektion zwei]Guten Tag. Stellen Sie sich vor, Sie treffen eine Möwe im Restaurant.
1[]Kra. Kraaa. Kra?
0[]Sie fragt: Essen Sie das noch?
0[]Antworten Sie niemals mit einem Blick zur Seite. Das heißt auf Möwisch: Bitte sehr.
1[hopp|blitz]Kra!
0[traurig]Ich habe zur Seite geguckt. Mein Fischbrötchen ist weg.
1[]Mmh. Kra.
0[]Das bedeutet: Es fehlt etwas Zitrone.
1[froh]Ich spreche das richtig gut, oder?
0[total]Leider ja. Ich bestelle Ihnen jetzt einen Käfig. Ich meine: einen Kaffee.`],
['Lektion drei: Streiten', `0[total|gong|💢 Lektion drei]Guten Tag. Heute streiten wir auf Möwisch. Bitte entfernen Sie alle Tischdecken.
1[wut]Kra! Kra! Kraaa!
0[]Er sagt, mein Schnabel sei zu kurz.
0[wut]Kra! Kra kra! Kra!
1[traurig]Das war jetzt aber wirklich gemein, Knut.
0[]Was habe ich denn gesagt?
1[]Etwas über meine Mutter. Und einen Hering.
0[]Das tut mir sehr leid. Ich meinte eigentlich: Schönes Wetter heute.
0[📝 Merke]Achten Sie immer auf die Betonung. Ein falsches Kra, und Sie sind verlobt.
1[total|verliebt]Kra?`],
['Lektion vier: Telefonieren', `0[total|gong|☎️ Lektion vier]Guten Tag. Möwen telefonieren selten. Meistens, weil sie das Telefon gefressen haben.
1[]Ring, ring! Kra?
0[]Guten Tag, hier spricht Knopf. Spreche ich mit der Möwe vom dritten Laternenpfahl?
1[]Kra kra.
0[]Sie sagt, sie sei gerade nicht da.
1[]Kra kra kra, kra kra, kra kra kra kra.
0[]Sie sagt: Nein.
1[froh]Möwisch ist eine sehr genaue Sprache.
0[]Vielen Dank. Und auf Wiederkra.
1[total|blitz]Kra! Das heißt: Sie haben noch meinen Kugelschreiber!`],
['Lektion fünf: Die Prüfung', `0[total|gong|🎓 Die Prüfung]Guten Tag. Heute ist Prüfung. Bitte legen Sie alle Brötchen auf den Tisch.
1[]Warum denn die Brötchen?
0[]Das ist die Prüfung.
0[📝 Frage eins]Eine Möwe sitzt auf Ihrem Kopf. Was sagen Sie?
1[]Ich sage: Kra, bitte weiter links, da juckt es.
0[froh]Hervorragend. Und wenn es zwei Möwen sind?
1[]Dann sage ich gar nichts. Dann bin ich ein Nest.
0[konfetti|froh]Bestanden! Sie sind jetzt staatlich geprüfte Möwe!
1[hopp|froh]Kra! Ich meine: Danke!
0[total]Er fliegt gerade aus dem Fenster. Ich habe ihm noch gesagt, dass es nur ein Sprachkurs ist.`]]},
{ id:'fundbuero', bild:'🗃️', name:'Das Fundbüro', unter:'Hier findet man alles, nur nicht das', farbe:'#6f7a3a', buehne:'gericht', wer:['gast1','*','gast9'], rollen:['Verwaltet alles','Hat etwas verloren','Steht hinten in der Schlange'], folgen:[
['Verloren: der Faden', `0[total|gong|🗃️ Der Schalter]Guten Tag, hier ist das Fundbüro. Was haben Sie verloren?
1[]Den Faden.
0[]Welche Farbe hatte er?
1[]Das weiß ich nicht mehr. Ich war gerade mitten im Satz.
2[wut]Geht das da vorne auch schneller? Ich habe die Geduld verloren!
0[]Die Geduld wurde abgegeben. Allerdings von jemand anderem. Größe vierzig.
2[]Dann nehme ich die solange.
1[froh]Jetzt fällt es mir wieder ein! Ich wollte sagen, dass ...
0[]Bitte füllen Sie dafür dieses Formular aus.
1[total|traurig]Jetzt ist er wieder weg.`],
['Verloren: ein Elefant', `0[total|gong|🐘 Der Elefant]Guten Tag. Was haben Sie verloren?
1[]Einen Elefanten.
0[]Einen großen oder einen kleinen?
1[]Einen mittleren. Er heißt Uwe. Er ist sehr schüchtern.
0[]Ich habe hier drei Regenschirme, eine Trompete und einen Elefanten.
1[hopp|froh]Uwe!
2[]Das ist kein Elefant! Das bin ich! Ich hatte nur den Mantel über dem Kopf!
1[traurig]Sie haben aber die gleichen Ohren.
2[wut]Das ist ja wohl die Höhe!
0[total|blitz]Einen Moment bitte. Wer trompetet da im Hinterzimmer?`],
['Gefunden: ein Montag', `0[total|gong|📅 Der Montag]Guten Tag. Heute wurde bei uns ein Montag abgegeben. Vermisst ihn jemand?
1[]Ich nicht! Ich war gar nicht hier! Ich gehe wieder!
2[]Der gehört bestimmt der Frau von nebenan. Die schaut immer so.
0[]Er ist kaum benutzt. Nur am Vormittag etwas abgewetzt.
1[]Haben Sie auch Samstage?
0[]Samstage werden nie abgegeben. Die behalten die Leute einfach.
2[froh]Ich habe zu Hause noch zwei. Unter dem Bett. Für schlechte Zeiten.
0[wut]Das hätten Sie melden müssen!
1[verliebt]Darf ich Sie mal besuchen kommen? Am Samstag?
2[total]An welchem?`],
['Verloren: der Verstand', `0[total|gong|🧠 Der Verstand]Guten Tag. Was vermissen Sie?
1[]Meinen Verstand. Ich habe ihn zuletzt im Schlussverkauf gesehen.
0[]Beschreiben Sie ihn bitte.
1[]Klein. Freundlich. Er meldet sich meistens zu spät.
2[]So einen habe ich auch! Meiner meldet sich gar nicht!
0[]Hier wäre einer. Er ist aber schon sehr gebraucht. Er denkt nur noch an Kuchen.
1[froh|blitz]Das ist er! Hallo, mein Kleiner!
0[]Bitte hier unterschreiben, dass Sie bei Verstand sind.
1[]Ich kann nicht. Er sagt, ich soll nichts unterschreiben.
0[total|froh]Dann ist es wirklich Ihrer. Glückwunsch!`],
['Verloren: das Fundbüro', `0[total|gong|❓ Ein Notfall]Guten Tag. Heute habe ich selbst etwas verloren. Und zwar das Fundbüro.
1[]Aber Sie stehen doch darin.
0[]Das sagen alle. Aber wo genau ist darin?
2[wut]Ich warte hier seit neunzehnhundertsechsundachtzig! Ich gehe hier nicht weg!
0[froh]Dann ist es also dort, wo Sie stehen! Ich danke Ihnen!
1[]Und was machen wir jetzt mit dem Finderlohn?
2[]Den will ich! Ich habe schließlich hier gestanden!
0[]Der Finderlohn beträgt ein Fundbüro. Es gehört jetzt Ihnen.
2[traurig|blitz]Ich will das nicht! Das räumt ja nie jemand auf!
0[total|froh|konfetti]Ich habe frei! Zum ersten Mal habe ich etwas verloren und mich gefreut!`]]}
);
