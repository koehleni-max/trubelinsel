'use strict';
// Die ausgeschriebenen Sendungen des Flunderfunks, Teil 1. Alles selbst erfunden. medien.js liest SENDEPROGRAMM ein.
// Eine Zeile = ein Satz: Person[Zeichen|Zeichen]Text. Person: 0,1,2 = Reihenfolge in "wer", O = Stimme aus dem Off.
// Zeichen: Laune (froh traurig wut schlaf verliebt), Bewegung (tanz hopp), Klang (gong puff blitz ...), Kamera (total) oder Bild mit Text ("🧦 Der Fall").
// wer: feste Leute vom Sender (gast0 ...) oder * = ein Bewohner. Sätze ohne Namen von Bewohnern und ohne Bausteine, denn alles ist fest aufgenommen.
window.SENDEPROGRAMM = [
{ id:'krimi', bild:'🕵️', name:'Die Kralle ermittelt', unter:'Der Inselkrimi', farbe:'#3a3f63', buehne:'nacht', wer:['gast8','gast3','*'], rollen:['Kommissarin','Assistent','Tatverdächtig'], folgen:[
['Der Fall der halben Socke', `0[gong|total|🧦 Der Fall der halben Socke]Es war eine dunkle Nacht. Jemand hatte vergessen, das Licht anzumachen.
1[🔦 Der Tatort]Chefin, hier liegt eine Socke. Aber nur die vordere Hälfte!
0[]Interessant. Dann suchen wir jemanden mit einem sehr kalten Hinterfuß.
1[]Soll ich das aufschreiben? Ich habe leider nur Knete dabei.
0[wut|blitz|🔎 Das Verhör]Sie da! Wo waren Sie gestern zwischen Suppe und Nachtisch?
2[traurig]Ich war beim Hauptgang! Ich schwöre es bei meiner Gabel!
0[]Und warum hüpfen Sie dann die ganze Zeit auf einem Bein?
2[]Weil es Spaß macht. Und weil das andere friert.
0[froh|trommel]Fall gelöst! Die Socke war gar nicht halb. Sie war nur schüchtern.
1[froh|applaus|total]Unglaublich, Chefin! Ich forme Ihnen dafür einen Orden. Aus Knete.`],
['Wer hat den Kuchen angeschaut?', `0[gong|total|🍰 Der Kuchen-Fall]Ein Kuchen. Ein Raum. Und ein Blick, der viel zu lange dauerte.
1[]Chefin, der Kuchen ist noch ganz da. Es fehlt überhaupt nichts.
0[]Genau das macht mich misstrauisch, Fransen. Niemand lässt einen Kuchen in Ruhe.
1[🔎 Spurensuche]Ich habe Fingerabdrücke gefunden! Oh. Das sind meine. Und das ist Sahne.
0[wut|blitz]Sie dort hinten! Haben Sie diesen Kuchen angeschaut?
2[]Nur ganz kurz! Er hat aber zuerst geguckt!
0[]Beschreiben Sie den Kuchen.
2[verliebt]Rund. Freundlich. Mit einer Kirsche, die alles versteht.
0[trommel]Das ist kein Verbrechen. Das ist Liebe. Sie dürfen gehen, der Kuchen bleibt.
1[froh|total]Chefin, der Kuchen ist jetzt weg. Ich weiß nicht, warum meine Backen so voll sind.`],
['Der Mann, der niemand war', `0[gong|total|👤 Ein Schatten]Jemand hat angerufen und nichts gesagt. Ich habe zurückgeschwiegen. Drei Stunden lang.
1[]Vielleicht war es nur der Wind, Chefin.
0[]Der Wind hat eine andere Vorwahl, Fransen.
1[🧥 Verdächtiger Mantel]Da steht ein Mantel! Ohne Mensch darin! Oder ist das ein Kleiderständer?
0[wut|blitz]Hände hoch, Kleiderständer! Er gehorcht. Er hat sogar sechs davon oben.
2[]Entschuldigung, das ist mein Mantel. Ich wollte nur mal kurz ohne ihn sein.
0[]Haben Sie bei mir angerufen und geschwiegen?
2[]Ja. Ich hatte die Pizzeria gewählt und mich dann nicht getraut.
0[froh|trommel]Der Fall ist klar. Eine große Pizza mit Pilzen, für alle hier.
1[froh|hopp|total]Das ist mein Lieblingsfall. Können wir ihn morgen noch einmal lösen?`],
['Das Rätsel vom nassen Teppich', `0[gong|total|💧 Der nasse Teppich]Der Teppich im Rathaus ist nass. Niemand weint so viel. Oder doch?
1[]Ich habe den Teppich verhört. Er blieb flach.
0[]Gute Arbeit. Flache Antworten sind auch Antworten.
1[🔎 Eine Spur]Hier führen nasse Fußspuren zur Tür. Und hier wieder zurück. Und hier tanzen sie!
0[blitz]Ein Täter mit Rhythmus. Holen Sie mir sofort jemanden mit Rhythmus!
2[tanz]Ich habe nur meine Pflanze gegossen! Und dabei Musik gehört!
0[]Es steht aber gar keine Pflanze im Rathaus.
2[traurig]Ich weiß. Das habe ich nach der vierten Kanne auch gemerkt.
0[trommel]Dann hat der Teppich jetzt eben ein Recht darauf, zu wachsen.
1[froh|total]Er blüht schon, Chefin! Ach nein, das ist mein Pausenbrot.`],
['Die Kralle macht Urlaub', `0[gong|total|🏖️ Urlaub]Heute ermittle ich nicht. Heute liege ich. Das ist auch eine Art von Fall.
1[]Chefin, Ihr Liegestuhl ist verschwunden!
0[]Fransen, ich liege darauf.
1[froh]Gefunden! Das war mein erster eigener Fall!
0[]Herzlichen Glückwunsch. Und jetzt finden Sie bitte die Stille.
2[]Hallo! Verkaufen Sie hier Eis? Ich suche seit zwei Stunden jemanden mit Eis.
0[blitz|🍦 Ein neuer Fall]Zwei Stunden? Das klingt nach einem Fall. Fransen, mein Hut!
2[]Ich nehme auch Erdbeere, wenn der Täter keine Schokolade hat.
1[🔎 Heiße Spur]Chefin, die Spur ist kalt! Eiskalt! Und sie tropft!
0[froh|trommel|total]Fall gelöst, Eis gefunden, Urlaub vorbei. Das war der schönste Vormittag meines Lebens.`]]},
{ id:'soap', bild:'💋', name:'Sturm im Wasserglas', unter:'Die Serie, die nie aufhört', farbe:'#9b3d6b', buehne:'salon', wer:['gast7','gast13','gast5'], rollen:['Baronin Rosalinde','Graf Ferdinand','Die Großtante'], folgen:[
['Folge tausendvier: Der Brief', `O[total|gong]Was bisher geschah: Alles. Und zwar gleichzeitig.
0[traurig|💌 Der Brief]Ferdinand! Dieser Brief ist nicht von dir! Er enthält ganze Sätze!
1[]Rosalinde, ich kann alles erklären. Aber ich habe vergessen, was.
0[wut|blitz]Du liebst eine andere! Gib es zu! Ist es die Lampe?
1[verliebt]Sie hat mir so viele Stunden erhellt.
2[blitz|👵 Die Großtante]Haltet ein! Ich bin gar nicht eure Großtante! Ich bin eure Kleintante!
0[]Nein! Das ändert überhaupt nichts, aber ich falle trotzdem in Ohnmacht!
1[]Warte, ich falle mit. Nach links ist noch Platz.
O[trommel|total]Wer hebt die beiden wieder auf? Und wer bezahlt die Lampe? Morgen mehr!`],
['Folge tausendfünf: Der Zwilling', `O[total|gong]Was bisher geschah: Ferdinand lag auf dem Boden. Er liegt dort immer noch gern.
1[👥 Der Zwilling]Rosalinde, ich bin nicht Ferdinand. Ich bin sein Zwilling, Ferdinand.
0[]Ihr heißt beide Ferdinand?
1[]Unsere Eltern hatten nur ein Namensschild.
0[verliebt]Dann liebe ich euch beide! Einen vormittags und einen nach dem Essen.
2[wut|blitz]Unsinn! Es gibt gar keinen Zwilling. Er hat nur den Scheitel gewechselt!
1[traurig]Es war ein sehr großer Schritt für mich, Tante.
0[]Der andere Scheitel hat mich viel besser verstanden.
O[trommel|total]Kehrt der Scheitel zurück? Und was sagt der Friseur? Morgen mehr!`],
['Folge tausendsechs: Die Hochzeit', `O[total|gong]Was bisher geschah: Es wurde geheiratet. Fast. Beinahe. Also nicht.
0[froh|💒 Die Hochzeit]Heute ist der schönste Tag meines Lebens! Genau wie die letzten elf Male.
1[]Ja, ich will! Entschuldigung, war das schon die Frage?
2[blitz|wut]Ich erhebe Einspruch! Der Bräutigam hat mein Gebiss an!
1[]Ich dachte, das gehört zum Anzug.
0[traurig]Ferdinand, ich kann keinen Mann heiraten, der besser kaut als ich.
1[]Dann lass uns wenigstens die Torte heiraten.
2[froh]Endlich ein vernünftiger Vorschlag. Ich nehme die obere Etage.
O[trommel|total]Sagt die Torte Ja? Oder schweigt sie wie immer? Morgen mehr!`],
['Folge tausendsieben: Das Gedächtnis', `O[total|gong]Was bisher geschah: Das wüssten wir auch gern. Alle haben ihr Gedächtnis verloren.
0[]Wer bin ich? Und warum trage ich so viel Glitzer?
1[]Ich weiß es nicht. Aber Sie kommen mir teuer vor.
0[verliebt|❤️ Liebe auf den zweiten ersten Blick]Fremder, ich glaube, ich könnte Sie lieben. Haben wir uns schon einmal angeschrien?
1[verliebt]Ihre Stimme! Sie klingt wie eine Tür, die ich kenne!
2[wut|blitz]Ihr seid verheiratet, geschieden, verlobt und schuldet mir neun Taler!
0[traurig]Jetzt fällt mir alles wieder ein. Schade. Es war gerade so ruhig.
1[]An die neun Taler kann ich mich leider nicht erinnern.
O[trommel|total]Findet Ferdinand seinen Geldbeutel? Oder seinen Mut? Morgen mehr!`],
['Folge tausendacht: Das Erbe', `O[total|gong]Was bisher geschah: Die Großtante ist reich. Niemand hatte vorher gefragt.
2[💰 Das Erbe]Meine Lieben, ich vererbe euch das Kostbarste, was ich besitze.
0[froh]Das Schloss! Die Juwelen! Den Teich mit den arroganten Schwänen!
2[]Mein Rezept für lauwarmen Kohl.
1[traurig]Und das Schloss?
2[]Das Schloss gehört dem Kohl. Er hat dort sehr viel gelitten.
0[wut|blitz]Ich habe achthundert Folgen lang höflich an deinem Tee genippt!
2[froh]Das war kein Tee. Das war der Kohl.
O[trommel|total]Wird jemals wieder jemand trinken? Morgen mehr!`]]},
{ id:'tiere', bild:'🐾', name:'Flosse, Feder, Fell', unter:'Die Tierdokumentation', farbe:'#4c8a4a', buehne:'natur', wer:['gast11','*'], rollen:['Tierfilmer','Spielt alle Tiere'], folgen:[
['Die gemeine Möwe', `O[total|gong|🐦 Die gemeine Möwe]Langsam erwacht die Küste. Und mit ihr das gefährlichste Tier der Welt: die Möwe mit Hunger.
0[]Wir müssen jetzt ganz leise sein. Sie hört jedes Brötchen im Umkreis von drei Dörfern.
1[hopp]Kra! Kra! Das ist meins! Und das auch!
O[]Ein junges Männchen verteidigt seinen Mülleimer. Er ist Hausbesitzer und sehr stolz.
0[]Ich nähere mich jetzt mit einem Keks. Falls ich nicht zurückkomme, sagen Sie dem Keks, ich habe ihn geliebt.
1[wut|blitz]Kra! Ich will keinen Keks! Ich will deinen Hut!
0[traurig]Sie hat den Hut genommen. Er war von meiner Mutter. Beide waren mir zu groß.
O[total]Und so zieht die Möwe weiter. Neuer Hut, neues Leben.`],
['Der Mensch am Morgen', `O[total|gong|🛏️ Der Mensch am Morgen]Heute beobachten wir ein scheues Säugetier. Den Menschen, kurz nach dem Aufstehen.
1[schlaf]Noch fünf Minuten. Oder Jahre.
0[]Sehen Sie die Haare? Damit wirkt er auf Feinde viel größer.
O[]Nun beginnt die Suche nach Kaffee. Dabei stößt er Laute aus, die niemand versteht. Auch er nicht.
1[]Wo ist die Tasse? Ach, in der Hand. Wessen Hand ist das?
0[]Bitte jetzt auf keinen Fall eine Frage stellen. In diesem Zustand beißt er.
1[froh|hopp]Kaffee! Ich kann wieder sehen! Guten Morgen, Welt!
O[total]Die Verwandlung ist geschehen. In sechzehn Stunden beginnt alles von vorn.`],
['Die Schnecke auf der Flucht', `O[total|gong|🐌 Die Schnecke]Eine Verfolgungsjagd in der freien Natur. Bitte nehmen Sie sich etwas Zeit. Etwa bis Donnerstag.
0[]Sie rast los! Jedenfalls sagt das mein Kalender.
1[]Ich bin eine Schnecke und ich bin sehr spät dran!
O[]Was treibt sie an? Ein Salatblatt. Es liegt dreißig Zentimeter entfernt. Sie hat heute Morgen gepackt.
0[]Oh nein, ein Hindernis! Ein Kieselstein! Ich kann nicht hinsehen. Ich gehe solange essen.
1[]Ich bin außen herum! Es war wunderschön! Ich habe Postkarten geschrieben!
0[froh|applaus]Sie hat es geschafft! Und das Salatblatt ist in der Zwischenzeit Kompott geworden.
O[total]Geduld ist eine Tugend. Hunger auch.`],
['Das Balzverhalten der Krabbe', `O[total|gong|🦀 Die verliebte Krabbe]Es ist Frühling. Die Krabbe spürt ein Kribbeln in den Scheren.
1[tanz|verliebt]Schau mal, ich kann seitwärts! Und jetzt andersherum seitwärts!
0[]Ein beeindruckender Tanz. Ich habe damit damals meine Schwiegermutter überzeugt.
O[]Das Weibchen zeigt sich unbeeindruckt. Es ist nämlich eine Konservendose.
1[traurig]Sie sagt nie etwas. Aber sie glänzt so schön, wenn sie schweigt.
0[]Soll ich es ihm sagen? Ich glaube, ich sage es ihm nicht.
1[froh]Wir ziehen zusammen! Sie hat schon den Deckel offen!
O[total|applaus]Wahre Liebe fragt nicht nach dem Haltbarkeitsdatum.`],
['Das Faultier, das keins war', `O[total|gong|🦥 Seltene Aufnahmen]Seit elf Tagen beobachten wir dieses Wesen auf dem Sofa. Es hat sich noch nicht bewegt.
0[]Ich dachte erst, es sei ein Faultier. Dann hat es nach der Fernbedienung gefragt.
1[schlaf]Kannst du mal kurz? Die liegt da. Nein, weiter links. Da, bei dir.
O[]Das Tier lebt in enger Gemeinschaft mit einer Wolldecke. Fachleute wissen nicht mehr, wo es aufhört.
0[]Ich versuche es jetzt mit dem Lockruf. Achtung: Essen ist fertig!
1[hopp|blitz|froh]Wo? Was? Bin schon da! Gibt es Nachschlag?
0[]Schneller als ein Gepard! Ich habe nur noch die Decke gefilmt.
O[total]Die Natur steckt voller Wunder. Und das Sofa voller Krümel.`]]},
{ id:'kummer', bild:'🛋️', name:'Frag Doktor Sanft', unter:'Die Kummerstunde', farbe:'#7a8fc4', buehne:'sofa', wer:['gast12','*'], rollen:['Seelendoktorin','Hat Kummer'], folgen:[
['Die Pflanze antwortet nicht', `0[total|gong]Willkommen in der Kummerstunde. Atmen Sie ein. Und dann bitte auch wieder aus.
1[traurig|🪴 Das Problem]Meine Zimmerpflanze redet nicht mehr mit mir, Frau Doktor.
0[]Hat sie denn früher mit Ihnen geredet?
1[]Nein. Aber jetzt redet sie irgendwie anders nicht.
0[]Das nennt man vorwurfsvolles Blattschweigen. Wann haben Sie sie zuletzt gegossen?
1[]Gießen? Ich dachte, die macht das selbst. Sie ist doch schon groß.
0[💡 Der Rat]Schenken Sie ihr Wasser und ein ehrliches Kompliment. Zum Beispiel: Du hast heute ein schönes Grün.
1[froh]Das sage ich ihr! Und mir auch, vor dem Spiegel!
0[total]Und Ihnen zu Hause sage ich: Sie haben heute auch ein schönes Grün.`],
['Ich habe Angst vor Montag', `0[total|gong]Willkommen. Machen Sie es sich bequem. Nein, nicht auf mir.
1[traurig|📅 Das Problem]Ich habe Angst vor Montag. Er kommt jede Woche! Er weiß, wo ich wohne!
0[]Haben Sie schon einmal versucht, nicht zu Hause zu sein?
1[]Ja. Dann war er bei meiner Tante. Und bei allen anderen auch.
0[]Stellen Sie sich den Montag einmal ohne Hose vor.
1[froh]Hihi! Er hat Unterwäsche mit Punkten an!
0[]Sehen Sie? Er ist auch nur ein Tag. Vielleicht hat er selbst Angst vor Ihnen.
1[]Dann bringe ich ihm nächste Woche einen Kakao mit.
0[total|💡 Der Rat]Merken Sie sich: Wer den Montag umarmt, erwischt den Dienstag von hinten.`],
['Mein Spiegelbild ist gemein', `0[total|gong]Willkommen in der Kummerstunde. Das Sofa ist weich, die Fragen sind es auch.
1[traurig|🪞 Das Problem]Mein Spiegelbild macht mir alles nach! Jeden Morgen! Sogar das Gähnen!
0[]Und was fühlen Sie dabei?
1[wut]Ich fühle mich beobachtet! Von mir!
0[]Haben Sie schon einmal versucht, schneller zu sein als Ihr Spiegelbild?
1[hopp|blitz]Ha! Ho! Ha! Nein, es ist richtig gut!
0[]Vielleicht bewundert es Sie einfach. Nicht jeder findet morgens jemanden, der genauso aussieht.
1[verliebt]So habe ich das noch nie gesehen. Eigentlich hat es ja auch schöne Augen.
0[total|💡 Der Rat]Winken Sie Ihrem Spiegelbild. Es winkt zurück. Das können nicht viele von ihren Nachbarn sagen.`],
['Ich kann nicht Nein sagen', `0[total|gong]Willkommen. Heute geht es um ein sehr kurzes Wort.
1[traurig|🙅 Das Problem]Ich kann nicht Nein sagen. Darum habe ich jetzt vier Ziegen und einen Tanzkurs.
0[]Üben wir das. Möchten Sie eine fünfte Ziege?
1[]Äh. Ist es denn eine nette Ziege?
0[]Denken Sie an das kleine Wort.
1[]N... n... na gut, her damit!
0[blitz|🐐 Fortschritt]Das war schon fast ein Nein. Es fing mit dem richtigen Buchstaben an.
1[froh]Kann ich nächste Woche wiederkommen und die Woche danach und immer?
0[]Nein. Sehen Sie, so geht das.
0[total|💡 Der Rat]Und falls jemand vier Ziegen möchte: Sagen Sie bitte einfach Ja.`],
['Ich bin heimlich ein Held', `0[total|gong]Willkommen. Hier dürfen Sie alles sagen. Nur eine Fernsehkamera hört mit.
1[🦸 Das Geheimnis]Frau Doktor, nachts bin ich ein Superheld. Aber niemand hat es bisher gemerkt.
0[]Welche Kräfte haben Sie denn?
1[froh]Ich kann im Dunkeln unsichtbar werden! Und ich schließe fremde Kühlschränke, wenn sie offen stehen!
0[]Das ist sehr edel. Tragen Sie dabei einen Umhang?
1[traurig]Ein Badetuch. Es ist nass geworden. Seitdem fliege ich nicht mehr so gut.
0[]Ein Held ist, wer sein Badetuch aufhängt und es morgen wieder versucht.
1[hopp|froh]Danke, Frau Doktor! Ihr Kühlschrank steht übrigens offen!
0[total|💡 Der Rat]Retten Sie heute jemanden. Fangen Sie klein an. Zum Beispiel mit einem Joghurt.`]]},
{ id:'wissen', bild:'🧪', name:'Blubb erklärt die Welt', unter:'Wissenschaft zum Weglaufen', farbe:'#2f8f8a', buehne:'labor', wer:['gast4','gast10'], rollen:['Professor für fast alles','Stellt die Fragen'], folgen:[
['Warum ist das Meer nass?', `0[total|gong|🌊 Warum ist das Meer nass?]Guten Tag! Ich bin Professor Blubb und ich habe heute schon zweimal recht gehabt!
1[]Herr Professor, warum ist das Meer nass?
0[]Eine hervorragende Frage! Das Meer war früher trocken. Dann hat jemand den Fischen etwas zu trinken gegeben.
1[]Und warum ist es salzig?
0[]Weil die Fische beim Kochen keinen Deckel benutzen!
1[]Meine Lehrerin sagt etwas ganz anderes.
0[blitz|🧪 Der Versuch]Ihre Lehrerin war nicht dabei! Und jetzt gieße ich dieses Meer in jenes Glas!
0[puff]Hoppla. Es hat zurückgegossen.
1[froh]Jetzt sind Sie das Meer, Herr Professor!
0[total|froh]Und damit wäre bewiesen: Nass ist, wer dicht genug dabeisteht!`],
['Wie funktioniert Schwerkraft?', `0[total|gong|🍎 Die Schwerkraft]Heute klären wir, warum Marmeladenbrote immer auf die leckere Seite fallen.
1[]Weil sie die leckere Seite selbst probieren wollen?
0[]Unterbrich mich nicht mit richtigen Antworten, Mimi!
0[🧪 Der Versuch]Ich lasse jetzt dieses Brot fallen. Drei, zwei, eins!
1[]Es klebt an der Decke.
0[]Aha! Das Brot hat die Schwerkraft nicht verstanden. Das passiert auch Studenten.
1[]Und wenn es wieder herunterkommt?
0[puff|blitz]Au! Danke für die Frage.
1[froh]Die Marmelade steht Ihnen gut, Herr Professor.
0[total|froh]Merke: Was oben klebt, hat unten noch etwas vor!`],
['Gibt es Außerirdische?', `0[total|gong|👽 Gibt es Außerirdische?]Seit dreißig Jahren sende ich Nachrichten ins Weltall. Gestern kam eine Antwort!
1[froh]Was stand denn drin?
0[]Da stand: Bitte hören Sie auf, uns anzurufen.
1[]Dann gibt es sie ja wirklich!
0[]Ja! Und sie haben Manieren! Ich habe sofort zurückgeschrieben. Vierhundert Seiten.
1[]Vielleicht mögen sie lieber Bilder. Ich habe ihnen eine Kuh gemalt.
0[blitz|📡 Neue Nachricht]Es piept! Es piept! Sie schreiben: Mehr von der Kuh!
1[hopp|froh]Ich bin eine berühmte Weltraumkünstlerin!
0[total|traurig]Dreißig Jahre Forschung. Und dann gewinnt eine Kuh mit fünf Beinen.`],
['Die Zeitmaschine', `0[total|gong|⏰ Die Zeitmaschine]Mimi, sieh nur! Ich habe eine Zeitmaschine gebaut! Sie reist in die Zukunft!
1[]Wie schnell denn?
0[]Eine Sekunde pro Sekunde! Sie ist eben noch ein Vorführmodell.
1[]Dann bin ich ja selbst eine Zeitmaschine!
0[]Bitte sag das nicht so laut. Ich habe dafür das Haus verkauft.
0[puff|🧪 Der Versuch]Ich drehe jetzt am roten Knopf. Achtung, Geschichte!
1[]Es ist jetzt drei Sekunden später, Herr Professor.
0[froh|konfetti]Es funktioniert! Und ich bin kaum gealtert!
1[]Können wir in die Zeit reisen, in der es Mittagessen gibt?
0[total]Steig ein. Wir sind in zwanzig Minuten da.`],
['Woraus besteht Pudding?', `0[total|gong|🍮 Das Pudding-Rätsel]Pudding! Ist er fest? Ist er flüssig? Ist noch welcher da?
1[]Er wackelt. Vielleicht friert er.
0[]Oder er lacht über uns. Die Wissenschaft ist gespalten. Genau wie dieser Pudding.
1[]Sie haben ein Loch hineingegessen.
0[]Ich habe eine Probe entnommen! Mit dem Mund! Das ist ein sehr genaues Messgerät!
0[🧪 Der Versuch]Jetzt stelle ich ihm eine Frage. Pudding, wie alt bist du?
1[]Er hat zweimal gewackelt.
0[blitz]Zwei! Er kann rechnen! Wir dürfen ihn niemals wieder essen!
1[]Zu spät, Herr Professor.
0[total|traurig]Er war der klügste Assistent, den ich je hatte. Und der leckerste.`]]},
{ id:'grusel', bild:'👻', name:'Gänsehaut um halb acht', unter:'Schaurige Geschichten', farbe:'#4b2f63', buehne:'nacht', wer:['gast5','gast3'], rollen:['Erzählt im Dunkeln','Hält das Licht'], folgen:[
['Das Klopfen an der Tür', `0[total|gong|🚪 Das Klopfen]Rückt näher, meine Lieben. Heute erzähle ich euch von einem Klopfen. Mitten in der Nacht.
1[traurig]Muss ich dabei sein, Frau Trudel? Ich halte doch nur die Lampe.
0[]Es klopfte einmal. Es klopfte zweimal. Dann klopfte es vorsichtshalber noch einmal.
1[traurig]Die Lampe zittert. Ich bin das nicht. Doch, ich bin das.
0[blitz]Ich öffnete die Tür, ganz langsam. Und da stand er. Bleich. Stumm. Mit leeren Augen.
1[]Ein Gespenst?
0[]Der Paketbote. Ich war nämlich seit drei Tagen nicht zu Hause gewesen.
1[]Und was war im Paket?
0[blitz|📦 Das Paket]Noch ein Klopfen!
1[hopp|puff|total]Ich möchte bitte wieder in die Tageslicht-Abteilung!`],
['Der Keller ohne Treppe', `0[total|gong|🕯️ Der Keller]In meinem Haus gibt es einen Keller. Aber es gibt keine Treppe, die hinunterführt.
1[]Und woher wissen Sie dann, dass es einen Keller gibt?
0[]Weil er manchmal heraufkommt.
1[traurig]Das ist jetzt aber wirklich nicht nett von dem Keller.
0[]Er bringt immer Marmelade mit. Jahrgang siebenundvierzig. Erdbeere. Ohne Etikett.
1[]Und haben Sie die gegessen?
0[blitz]Nein, mein Junge. Du. Heute Mittag. Auf dem Brötchen.
1[traurig|puff]Ich dachte noch, die Erdbeeren gucken so.
0[total]Und die Moral: Iss nie etwas, das älter ist als du und dich duzt.`],
['Das Gespenst mit Schnupfen', `0[total|gong|🤧 Das Gespenst]Im alten Leuchtturm spukt ein Gespenst. Aber es hat leider Schnupfen.
1[]Kann ein Gespenst denn Schnupfen haben?
0[]Oh ja. Es fliegt durch die Wand und die Nase bleibt draußen.
1[]Und wie gruselt es dann?
0[]Es ruft nicht Buh. Es ruft Hatschi. Und dann sagt es Entschuldigung.
1[froh]Das klingt eigentlich ganz lieb.
0[blitz]Das sagten die anderen auch. Bis sie das Taschentuch waschen mussten!
1[puff|hopp]Aaah! Das ist ja furchtbar! Ich kriege nie wieder ein Taschentuch in die Hand!
0[total]Gute Nacht, ihr Lieben. Und wenn es heute Nacht niest: Sagt bitte Gesundheit.`],
['Die Puppe im Schrank', `0[total|gong|🪆 Die Puppe]Auf dem Dachboden steht ein Schrank. In dem Schrank sitzt eine Puppe. Sie blinzelt.
1[traurig]Puppen blinzeln nicht. Bitte sagen Sie, dass Puppen nicht blinzeln.
0[]Diese schon. Jeden Dienstag. Und mittwochs hat sie frei.
1[]Heute ist doch hoffentlich nicht Dienstag?
0[]Eines Abends hörte ich ihre Stimme. Leise. Kalt. Sie sagte vier Worte.
1[]Welche vier Worte?
0[blitz]Hast du mal Haarspray?
1[]Und? Hatten Sie?
0[]Natürlich. Seitdem sind wir befreundet. Sie macht mir jetzt immer die Dauerwelle.
1[froh|total]Ach so! Die sieht übrigens toll aus. Moment. Wer sitzt da hinter Ihnen?`],
['Die Suppe, die zurückschaute', `0[total|gong|🍲 Die Suppe]Es war ein kalter Abend. Ich kochte eine Suppe. Und die Suppe kochte vor Wut.
1[]Vielleicht war nur der Herd zu heiß.
0[]Ich beugte mich über den Topf. Zwei Augen schauten mich an. Groß. Rund. Fettig.
1[]Das waren bestimmt Fettaugen, Frau Trudel.
0[blitz]Das dachte ich auch. Bis sie gezwinkert haben!
1[traurig]Ich esse ab heute nur noch Brot. Brot hat keine Augen.
0[]Bist du sicher? Hast du ihm schon einmal in den Kasten geschaut? Bei Nacht?
1[puff|hopp]Frau Trudel, ich kündige! Und ich nehme das Licht mit!
0[total|froh]Er kommt immer wieder. Die Gutenachtgeschichten hier sind einfach zu gut.`]]},
{ id:'gericht', bild:'⚖️', name:'Das hohe Muschelgericht', unter:'Hier wird geurteilt', farbe:'#7a4a2a', buehne:'gericht', wer:['gast9','*','gast1'], rollen:['Richter','Angeklagt','Verteidiger'], folgen:[
['Der Prozess um das letzte Brötchen', `0[total|gong|🥖 Das letzte Brötchen]Ruhe im Saal! Auch die Ruhe selbst soll bitte leiser sein!
2[]Hohes Gericht, meine Akte ist leer. Aber sie ist sehr ordentlich leer.
0[wut]Sie haben das letzte Brötchen genommen! Was sagen Sie dazu?
1[]Es lag so allein da. Ich wollte ihm nur Gesellschaft leisten.
0[]Und wo ist das Brötchen jetzt?
1[froh]Es ist bei mir. Tief in meinem Inneren.
2[]Einspruch! Ich habe auch Hunger!
0[trommel|📜 Das Urteil]Das Urteil: Zwei Wochen Frühstück machen! Für das ganze Gericht!
1[traurig]Gibt es wenigstens Marmelade im Gefängnis?
0[total]Die Sitzung ist geschlossen. Und das nächste Brötchen gehört mir!`],
['Der gestohlene Mittagsschlaf', `0[total|gong|😴 Der Mittagsschlaf]Ich eröffne die Verhandlung. Und zwar schlecht gelaunt, denn mir fehlt mein Mittagsschlaf!
2[]Hohes Gericht, genau darum geht es ja. Jemand hat gestern Trompete geübt.
1[]Das war keine Trompete! Das war mein Gesang!
0[wut|blitz]Das macht es schlimmer!
2[]Darf ich zur Verteidigung sagen: Ein Ton war beinahe richtig.
1[froh]Der mittlere! Den habe ich extra lange geübt!
0[]Singen Sie ihn vor. Aber wehe, er gefällt mir.
1[hopp|trommel]Laaaa!
0[📜 Das Urteil]Schrecklich. Freispruch! Unter der Bedingung, dass Sie das nie wieder tun.
0[total|schlaf]Und jetzt Ruhe. Das Gericht zieht sich zurück. Unter eine Decke.`],
['Die Möwe als Zeugin', `0[total|gong|🐦 Die Zeugin]Heute sagt eine Möwe aus. Bitte halten Sie Ihre Pausenbrote fest.
2[]Die Zeugin hat geschworen, die Wahrheit zu sagen. Sie hat dabei meinen Schlips gefressen.
0[]Angeklagt sind Sie wegen Fütterns bei vollem Bewusstsein!
1[]Sie hat mich so angeguckt! Mit beiden Augen! Nacheinander!
0[]Zeugin Möwe, stimmt das?
2[]Sie sagt: Kra. Das heißt entweder Ja oder Pommes.
0[wut]Im Zweifel für die Pommes!
1[froh]Heißt das, ich bin frei?
0[trommel|📜 Das Urteil]Das heißt, Sie holen jetzt Pommes. Für alle. Die Möwe bekommt die große Portion.
2[total]Kra. Entschuldigung. Das war ich.`],
['Nachbar gegen Gartenzwerg', `0[total|gong|🧙 Der Zwerg]Der Fall: Ein Gartenzwerg schaut seit Wochen böse über den Zaun.
1[]Der guckt nicht böse! Der hat nur eine Brille nötig!
2[]Hohes Gericht, mein Mandant ist der Zwerg. Er möchte schweigen. Das kann er sehr gut.
0[]Herr Zwerg, haben Sie böse geguckt? Er schweigt. Das ist frech!
1[]Zu mir ist er immer nett. Er hält jede Nacht die Laterne.
0[wut|blitz]Jetzt schaut er mich an! Haben Sie das gesehen? Genau so!
2[]Er kann nicht anders, Hohes Gericht. Er ist aus Gips.
0[trommel|📜 Das Urteil]Das Urteil: Der Zwerg wird umgedreht! Dann schaut er in den anderen Garten!
1[traurig]Da wohnen aber Sie, Herr Richter.
0[total|wut]Ich gehe in Berufung! Gegen mich selbst!`],
['Der Fall Schlussverkauf', `0[total|gong|🛍️ Der Schlussverkauf]Zwei Personen, eine Hose. Das kann nicht gut gehen. Das passt schon von den Beinen her nicht.
1[]Ich hatte sie zuerst! Ich hatte schon ein Bein drin!
2[]Der Gegner ebenfalls. Es war das andere Bein.
0[]Und dann?
1[]Dann sind wir damit nach Hause gelaufen. Wir waren richtig schnell!
2[]Sie haben sogar beim Dreibeinlauf gewonnen, Hohes Gericht.
0[]Und wer hat den Pokal?
1[froh]Den haben wir geteilt. Ich habe die Henkel.
0[trommel|📜 Das Urteil]Das Urteil: Diese Hose hat zwei Menschen zusammengebracht. Ich verurteile alle anderen Hosen zum Neid!
2[total|froh]Das war das schönste Urteil, das ich je verloren habe.`]]},
{ id:'meckern', bild:'😤', name:'Grummel meckert', unter:'Die schlechte Laune der Woche', farbe:'#8a5a3a', buehne:'studio', wer:['gast9','gast7'], rollen:['Ist dagegen','Ist dafür'], folgen:[
['Heute: Türen', `0[total|gong|wut|🚪 Türen]Guten Abend. Obwohl, was heißt hier gut? Heute rege ich mich über Türen auf.
1[froh]Oh, ich liebe Türen! Man weiß nie, was dahinter ist!
0[]Dahinter ist immer noch eine Tür! Und auf jeder steht Drücken, und dann muss man ziehen!
1[]Vielleicht mögen die Türen Sie einfach.
0[wut]Eine hat mir gestern die Hand gegeben. Mit der Klinke. Ungefragt!
1[]Und Drehtüren? Die sind doch lustig!
0[]Ich war vierzig Minuten in einer Drehtür! Ich habe dort eine Familie kennengelernt!
1[froh]Das klingt eigentlich sehr schön.
0[total|traurig]Ja. Wir schreiben uns noch. Trotzdem: Türen, pfui!`],
['Heute: Gute Laune', `0[total|gong|wut|😀 Gute Laune]Heute rege ich mich auf über gute Laune. Alle haben sie, keiner hat gefragt.
1[froh|hopp]Ich habe heute extra viel dabei! Möchten Sie etwas ab?
0[wut]Behalten Sie das bei sich! Das ist bestimmt ansteckend!
1[]Lächeln Sie doch mal. Nur links. Zum Ausprobieren.
0[]Links habe ich seit neunzehnhundertachtzig nicht mehr benutzt.
1[blitz]Da! Da hat etwas gezuckt!
0[]Das war mein Backenzahn!
1[froh]Er hat gelächelt! Ihr Backenzahn hat gute Laune!
0[total|froh]Hören Sie sofort auf. Es kitzelt. Hihi. Verflixt. Wir müssen das rausschneiden!`],
['Heute: Das Wetter', `0[total|gong|wut|🌤️ Das Wetter]Das Wetter! Mal ist es so, mal ist es anders. Kann es sich bitte entscheiden?
1[]Heute scheint doch die Sonne!
0[]Ja, mir direkt ins Gesicht! Als hätte sie nichts Besseres zu tun!
1[]Und wenn es regnet?
0[wut]Dann wird alles nass! Sogar der Regen selbst!
1[]Und Schnee?
0[]Schnee ist Regen, der sich für etwas Besseres hält!
1[froh]Und welches Wetter hätten Sie gern?
0[]Keins. Ich hätte gern einfach mal gar kein Wetter.
1[blitz|total]Dann bleiben Sie doch drinnen! Ach, das machen Sie ja schon seit neun Jahren.`],
['Heute: Kissen', `0[total|gong|wut|🛏️ Kissen]Früher gab es ein Kissen. Eines! Heute liegen vierzehn auf dem Sofa und ich sitze auf dem Boden!
1[]Kissen sind doch gemütlich!
0[]Für wen? Für die Kissen! Die haben es weich! Nämlich auf den anderen Kissen!
1[]Haben Sie schon mal eine Kissenschlacht gemacht?
0[]Ich habe noch nie eine angefangen.
1[hopp|puff]Dann mache ich das jetzt!
0[wut|blitz]Haben Sie mich gerade mit einem Kissen beworfen? Im Fernsehen?
1[froh]Ja! Und wie war es?
0[]Weich. Unverschämt weich.
0[total|hopp|froh]Geben Sie mir auch eins. Ich muss mich ganz dringend weiter beschweren!`],
['Heute: Diese Sendung', `0[total|gong|wut|📺 Diese Sendung]Heute rege ich mich auf über diese Sendung! Wer schaut sich so etwas an?
1[]Ganz viele! Wir haben neun Briefe bekommen!
0[]Neun! Und in wie vielen steht, dass ich aufhören soll?
1[froh]In keinem! In allen steht, dass Sie lustig sind!
0[wut|blitz]Lustig? Ich? Das ist eine Beleidigung! Ich meine das alles ernst!
1[]Eine Dame schreibt, sie hat sich Ihr Gesicht auf eine Tasse drucken lassen.
0[]Schaut es böse?
1[]Sehr böse. Der Kaffee wird davon ganz schnell kalt.
0[total|froh]Hm. Fragen Sie die Dame, ob sie noch eine Tasse hat. Für einen Freund. Der bin ich.`]]},
{ id:'talk', bild:'🎤', name:'Rakete fragt nach', unter:'Die große Plauderstunde', farbe:'#d0572f', buehne:'sofa', wer:['gast6','*'], rollen:['Talkmaster','Unser Stargast'], folgen:[
['Ein Gast mit Rekord', `0[total|gong|applaus|froh]Guten Abend! Hier ist Rico Rakete, und meine Zähne sind heute wieder früher angekommen als ich!
0[⭐ Der Stargast]Unser Gast hält einen Weltrekord! Erzählen Sie, welchen!
1[froh]Ich habe am längsten nicht gewusst, dass ich einen Weltrekord halte!
0[]Fantastisch! Wie haben Sie sich darauf vorbereitet?
1[]Gar nicht. Ich glaube, das war der Trick.
0[]Und was machen Sie jetzt, wo Sie es wissen?
1[traurig]Jetzt ist der Rekord leider vorbei. Seit gerade eben. Danke auch.
0[]Das tut mir leid! Als Trost bekommen Sie ein Bild von mir!
1[]Haben Sie auch eins ohne Sie?
0[total|froh|applaus]Ein wunderbarer Gast! Ich habe kein Wort davon persönlich genommen!`],
['Das Buch ohne Buchstaben', `0[total|gong|applaus|froh]Willkommen bei Rakete fragt nach! Heute wird es klug, bitte schnallen Sie sich an!
0[📖 Der Bestseller]Sie haben ein Buch geschrieben! Es hat dreihundert leere Seiten!
1[froh]Ja! Man kann es sofort auslesen. Sogar von hinten.
0[]Worum geht es denn?
1[]Um nichts. Aber sehr ausführlich.
0[]Ich habe beim zweiten Kapitel geweint!
1[]Da hatte ich vergessen, eine Seite leer zu lassen. Da stand meine Einkaufsliste.
0[]Zwei Eier und Butter! So ehrlich, so roh!
1[]Der zweite Teil kommt im Herbst. Da ist auch der Umschlag leer.
0[total|froh|applaus]Kaufen Sie dieses Buch! Oder nehmen Sie einfach irgendein Stück Papier!`],
['Berühmt für einen Tag', `0[total|gong|applaus|froh]Guten Abend! Ich habe mich heute extra selbst eingeladen!
0[⭐ Der Stargast]Bei mir sitzt ein echter Star! Seit wann sind Sie berühmt?
1[]Seit etwa vier Minuten. Seit Sie das gesagt haben.
0[]Und hat der Ruhm Sie verändert?
1[wut]Ja! Ich trinke ab sofort nur noch Wasser, das vorher angeklopft hat!
0[]Eine Diva! Herrlich! Haben Sie Tipps für junge Talente?
1[]Immer in die Kamera gucken. Welche ist das eigentlich? Hallo, Lampe!
0[]Das ist die Topfpflanze.
1[verliebt]Sie hat sehr viel Ausstrahlung. Ist sie auch berühmt?
0[total|froh|applaus]Leider mehr als ich! Gute Nacht, liebe Topfpflanze und liebe Zuschauer!`],
['Der Gast sagt nichts', `0[total|gong|applaus|froh]Hallo, hallo, hallo! Das waren schon drei gute Gründe, dranzubleiben!
0[🤐 Ein stiller Gast]Unser Gast heute ist berühmt dafür, dass man nichts aus ihm herausbekommt! Stimmt das?
1[]Dazu möchte ich nichts sagen.
0[]Großartig! Und warum nicht?
1[]Das verrate ich nicht.
0[]Haben Sie etwa ein Geheimnis?
1[]Ja. Aber es ist so geheim, dass ich es selbst vergessen habe.
0[blitz]Eine Enthüllung! Live in meiner Sendung! Wo ist der Trommelwirbel?
1[trommel|froh]Der war gut. Dazu möchte ich gern etwas sagen. Aber jetzt ist die Zeit um.
0[total|froh|applaus]So viel hat noch nie jemand nicht erzählt!`],
['Rico interviewt sich selbst', `0[total|gong|applaus|froh]Unser Gast hat sich verlaufen! Darum interviewe ich heute den besten Mann, den ich kenne: mich!
0[]Rico, warum sind Sie so wunderbar?
0[froh]Eine tolle Frage, Rico. Sie sehen übrigens blendend aus.
0[]Danke, Rico. Sie auch. Haben Sie Schwächen?
0[traurig]Ja. Ich unterbreche mich stän...
0[]Interessant! Und was sagen Ihre Freunde?
1[]Hallo? Bin ich hier richtig beim Zahnarzt?
0[blitz|froh]Unser Gast ist da! Setzen Sie sich, ich bin fast fertig mit mir!
1[]Ich komme dann später wieder. Machen Sie ruhig weit auf.
0[total|froh|applaus]Das war Rakete fragt Rakete! Ich danke mir für das Gespräch!`]]},
{ id:'werken', bild:'🔨', name:'Hammer, Nagel, Aua', unter:'Heimwerken für Mutige', farbe:'#c47a2c', buehne:'labor', wer:['gast2','gast3'], rollen:['Handwerkerin','Hält fest'], folgen:[
['Wir bauen ein Regal', `0[total|gong|📚 Das Regal]Moin! Heute bauen wir ein Regal. Sie brauchen Holz, Schrauben und jemanden, den Sie anschreien können.
1[froh]Das bin ich!
0[]Zuerst die Anleitung. Die legen wir unter das kurze Bein, dann wackelt nichts.
1[]Hier sind noch vierzig Schrauben übrig, Berta.
0[]Übrige Schrauben sind ein Geschenk des Regals. Stecken wir ein.
1[]Soll das so schief sein?
0[]Das Regal ist gerade. Das Haus ist schief!
1[puff|traurig]Jetzt ist es umgefallen.
0[froh]Nein, jetzt ist es ein Bodenregal! Da kommt man viel besser dran!
0[total|hopp]Bis zum nächsten Mal! Und zählen Sie bitte Ihre Finger!`],
['Der tropfende Wasserhahn', `0[total|gong|🚰 Der Wasserhahn]Moin! Der Wasserhahn tropft. Viele rufen jetzt einen Fachmann. Wir nicht. Wir kennen keinen.
1[]Was soll ich halten?
0[]Den Mund. Und den Eimer.
0[blitz]Erst drehen wir links. Dann rechts. Dann entschuldigen wir uns beim Wasserhahn.
1[]Es tropft jetzt nicht mehr!
0[froh]Siehst du!
1[puff|traurig]Es spritzt. Berta, es spritzt! Aus der Lampe!
0[]Das ist normal. Das Wasser möchte auch mal nach oben.
1[]Können wir schwimmen?
0[total|froh]Fertig! Sie haben jetzt keinen tropfenden Wasserhahn mehr. Sie haben ein Schwimmbad!`],
['Tapezieren für Anfänger', `0[total|gong|🧻 Die Tapete]Moin! Heute wird tapeziert. Der Kleister ist angerührt und die Pfannkuchen auch. Bitte nicht verwechseln.
1[]Zu spät. Der Kleister war aber lecker.
0[]Dann rede heute möglichst viel, bevor du zuklebst.
0[]Die Bahn kommt gerade an die Wand. Und glatt streichen!
1[]Berta, unter der Tapete ist eine Beule.
0[]Das ist eine Luftblase.
1[blitz]Sie bewegt sich. Und sie sagt Miau.
0[froh]Dann bekommt sie ein kleines Fenster. Das ist jetzt eine Katzenwohnung!
1[]Meine Lippen kleben langsam zusammen.
0[total|froh]Herrlich, diese Ruhe. Bis zum nächsten Mal!`],
['Der Stuhl mit fünf Beinen', `0[total|gong|🪑 Der Stuhl]Moin! Der Stuhl wackelt. Also sägen wir ein kleines Stück vom langen Bein ab.
1[]Jetzt wackelt er zur anderen Seite.
0[]Dann sägen wir dort auch ein Stück ab.
1[]Und jetzt wieder hier.
0[]Und noch ein Stück. Und noch ein Stück. Nur Geduld!
1[]Berta, das ist jetzt ein Brett.
0[froh]Ein Brett, das nicht wackelt! Auftrag erfüllt!
1[]Und worauf soll ich jetzt sitzen?
0[blitz]Auf den Beinen. Wir haben ja genug kleine Stücke davon.
0[total|froh]Merke: Was nicht mehr da ist, kann auch nicht wackeln!`],
['Wir hängen ein Bild auf', `0[total|gong|🖼️ Das Bild]Moin! Ein Bild aufhängen, das dauert zwei Minuten. Wir haben den ganzen Tag eingeplant.
1[]Ich halte den Nagel. Aber bitte triff den Nagel.
0[]Schau weg. Ich mache es auch.
0[puff]So. Drin. Also, der Hammer. Der Hammer ist in der Wand.
1[]Ich kann den Nachbarn sehen. Er winkt.
0[froh]Wink zurück! Und frag ihn, ob er einen Nagel hat.
1[]Er sagt, sein Bild ist gerade heruntergefallen.
0[]Dann hängen wir unser Bild vor das Loch. Von beiden Seiten schön!
1[]Es ist ein Bild von einem Loch.
0[total|froh]Das nennt man Kunst am Bau. Und jetzt Mittagspause!`]]},
{ id:'verkehr', bild:'🚦', name:'Stau auf dem Steg', unter:'Der Verkehrsfunk', farbe:'#2f7ac4', buehne:'studio', wer:['gast7','gast1'], rollen:['Kennt jede Kurve','Kennt jede Regel'], folgen:[
['Stau durch eine Ente', `0[total|gong|froh|🦆 Stau]Achtung, Achtung! Auf dem Hauptweg gibt es drei Meter Stau!
1[]Ursache ist eine Ente. Sie überquert den Weg. Und zwar längs.
0[]Bitte umfahren Sie die Ente weiträumig über das Festland!
1[]Laut Vorschrift hat Vorfahrt, wer am lautesten quakt.
0[blitz]Gerade kommt eine neue Meldung! Die Ente hat angehalten! Sie telefoniert!
1[]Das ist während der Überquerung streng verboten.
0[]Der Stau ist jetzt dreieinhalb Meter lang! Zwei Leute haben schon geheiratet!
1[]Ich wünsche dem Paar alles Gute und eine freie Kreuzung.
0[total|froh]Fahren Sie vorsichtig! Oder gehen Sie, es hat ja kaum jemand ein Auto!`],
['Der Falschgeher', `0[total|gong|froh|⚠️ Falschgeher]Achtung! Auf dem Strandweg kommt Ihnen ein Spaziergänger entgegen!
1[]Bitte gehen Sie rechts, grüßen Sie nicht und überholen Sie niemanden!
0[]Wir haben jetzt einen Anrufer! Er sagt, ein Falschgeher? Hunderte!
1[]Das ist dann wohl der Falschgeher.
0[blitz]Er geht rückwärts! Er sieht gar nicht, wohin er kommt!
1[]Dafür sieht er sehr genau, wo er war. Das ist vorbildlich.
0[froh]Er ist jetzt sicher zu Hause angekommen! Beim Nachbarn!
1[]Der Nachbar meldet keinen Schaden. Nur einen neuen Mitbewohner.
0[total|froh]Das war der Verkehr! Bleiben Sie auf dem Weg, sonst bleibt der Weg ohne Sie!`],
['Die neue Ampel', `0[total|gong|froh|🚦 Die Ampel]Die Insel hat ihre erste Ampel! Und alle sind hingefahren, um sie anzuschauen!
1[]Seitdem ist dort Stau. Vorher war dort Wiese.
0[]Die Ampel hat vier Farben! Rot, gelb, grün und kariert!
1[]Bei kariert müssen Sie anhalten, losfahren und eine Decke ausbreiten.
0[blitz]Jetzt ist sie lila! Knut, was heißt lila?
1[]Das steht nicht in meinem Buch. Ich muss mich kurz hinlegen.
0[]Lila heißt bestimmt Tanzen! Auf der Kreuzung tanzen alle!
1[tanz]Regel ist Regel.
0[total|froh|tanz]Fahren Sie, tanzen Sie, breiten Sie Decken aus! Das war der Verkehr!`],
['Parkplatznot', `0[total|gong|froh|🅿️ Parkplatznot]Es gibt auf der ganzen Insel nur noch einen freien Parkplatz!
1[]Es gibt allerdings auch nur einen Parkplatz.
0[]Um ihn streiten sich gerade ein Bollerwagen, ein Tretroller und ein Sofa!
1[]Das Sofa parkt ohne gültigen Schein. Ich habe schon einen Zettel geschrieben.
0[blitz]Das Sofa bewegt sich nicht! Es ist einfach zu gemütlich!
1[]Ich habe mich zur Kontrolle hineingesetzt. Ich bin eingeschlafen. Dienstlich.
0[froh]Jetzt sitzen alle drei Fahrer auf dem Sofa und essen Kuchen!
1[]Damit ist der Parkplatz offiziell ein Wohnzimmer.
0[total|froh]Wenn Sie parken wollen, bringen Sie bitte Kuchen mit!`],
['Die Umleitung', `0[total|gong|froh|↪️ Die Umleitung]Wegen einer Baustelle gibt es heute eine Umleitung!
1[]Sie führt links herum, rechts herum, einmal um den Brunnen und dann zur Baustelle.
0[]Von dort folgt man wieder der Umleitung! Manche sind seit Montag unterwegs!
1[]Einige haben sich angefreundet. Es gibt bereits einen Verein und eine Fahne.
0[blitz]Eben höre ich: Die Baustelle ist fertig! Man baute dort ein Schild!
1[]Auf dem Schild steht: Umleitung aufgehoben.
0[]Und wo stellt man das Schild jetzt auf?
1[]Dafür braucht es natürlich eine Baustelle.
0[total|froh]Das war der Verkehr! Wir melden uns, sobald jemand irgendwo ankommt!`]]},
{ id:'fitness', bild:'🤸', name:'Schwitz dich spitz', unter:'Turnen vor dem Fernseher', farbe:'#d8487a', buehne:'natur', wer:['gast7','gast9'], rollen:['Turnt vor','Turnt nach. Vielleicht'], folgen:[
['Übung eins: Aufstehen', `0[total|gong|hopp|froh|🤸 Übung eins]Hallo, ihr müden Muskeln! Heute lernen wir die schwerste Übung der Welt: Aufstehen!
1[]Ich bin dagegen.
0[]Erst das linke Bein! Dann das rechte Bein! Wer noch mehr Beine hat, bitte der Reihe nach!
1[]Ich habe zwei. Beide haben heute frei.
0[hopp]Und strecken! Und atmen! Und so tun, als wäre man eine Giraffe!
1[]Ich bin eine Giraffe, die nach Hause möchte.
0[froh]Super, Herbert! Sie haben die Augenbraue gehoben! Das zählt doppelt!
1[]Das war keine Übung. Das war Empörung.
0[total|tanz|froh]Und eins und zwei und Pause! Ihr seid alle jetzt schon viel spitzer!`],
['Übung zwei: Bauch', `0[total|gong|hopp|froh|💪 Übung zwei]Hallo, ihr lieben Bäuche! Heute seid ihr dran!
1[]Mein Bauch ist gerade beschäftigt. Er verdaut.
0[]Wir ziehen den Bauch ein! Und halten! Und halten! Und weiter halten!
1[]Wo soll er denn hin? Da hinten ist doch der Rücken.
0[]Stellt euch vor, eine Biene landet auf eurem Bauchnabel!
1[wut|blitz|hopp]Wo? Weg da! Wo ist sie? Nimm sie weg!
0[froh]Wahnsinn, Herbert! So schnell hat noch nie jemand geturnt!
1[]War da jetzt eine Biene?
0[]Nein! Aber dafür sind sechzig Kalorien weg!
1[total|traurig]Ich möchte sie bitte zurück. Es waren meine.`],
['Übung drei: Yoga', `0[total|gong|froh|🧘 Übung drei]Heute machen wir Yoga! Dazu verknoten wir uns und tun so, als wäre das Absicht!
1[]Ich bin schon verknotet. Seit dem Aufwachen.
0[]Wir beginnen mit dem schlafenden Hering! Ganz flach! Ganz still!
1[schlaf]Der gefällt mir. Den nehme ich.
0[]Dann die erschrockene Brezel! Arme überkreuz, Beine überkreuz, Augen auch!
1[blitz]Hilfe! Wem gehört dieser Fuß?
0[]Und zuletzt der glückliche Klappstuhl!
1[puff|traurig]Es hat geknackt. Ich glaube, ich bin jetzt offen.
0[froh]Sehr schön! Ganz tief in den Klappstuhl hineinatmen!
0[total|froh]Morgen lernen wir dann, wie man wieder herauskommt!`],
['Übung vier: Laufen', `0[total|gong|hopp|froh|🏃 Übung vier]Heute laufen wir! Und zwar auf der Stelle, dann verlaufen wir uns nicht!
1[]Wenn ich auf der Stelle laufe, kann ich auch auf der Stelle sitzen.
0[]Stellt euch vor, hinter euch ist ein Löwe!
1[]Stellt euch vor, hinter mir ist ein Sessel.
0[]Und vor euch liegt ein riesiger Kuchen!
1[hopp|blitz]Was für ein Kuchen?
0[]Schokolade! Mit Sahne! Er rollt gerade den Berg hinunter!
1[tanz|froh]Halt! Bleib stehen! Ich komme!
0[froh]Er läuft! Herbert läuft! Holt die Kamera! Ach, die ist ja schon da!
1[total|traurig]Da war gar kein Kuchen. Ich rede nie wieder mit dir.`],
['Übung fünf: Entspannen', `0[total|gong|froh|😌 Übung fünf]Heute entspannen wir! Aber richtig! Und zwar sofort! Eins, zwei, zack!
1[]Endlich eine Sendung für mich.
0[]Wird dein linker Arm schon schwer?
1[]Der war schon immer schwer. Der trägt die Uhr.
0[]Du liegst auf einer Wolke! Du hörst das Meer! Du hörst eine Möwe!
1[wut]Die hat mein Brötchen! Mach die Möwe weg!
0[]Die Möwe ist weg! Jetzt ist da nur noch Ruhe.
1[schlaf]So ist es gut.
0[]Herbert? Herbert! Er schläft! Er hat die Übung geschafft!
0[total|schlaf]Dann schlafe ich jetzt auch ganz schnell! Erste!`]]},
{ id:'kunst', bild:'🎨', name:'Kunst oder Krempel oder Käse', unter:'Das Kulturmagazin', farbe:'#6a5a9c', buehne:'salon', wer:['gast1','gast5'], rollen:['Kunstkenner','Hat noch mehr davon im Keller'], folgen:[
['Der graue Fleck', `0[total|gong|🎨 Der graue Fleck]Guten Abend. Wir sehen heute ein Meisterwerk. Es heißt: Der graue Fleck.
1[]Das ist ein Fleck, junger Mann. Da stand mein Kaffee.
0[]Dieser Mut zur Leere! Diese Einsamkeit am Rand!
1[]Am Rand war der Keks.
0[verliebt]Der fehlende Keks! Das Fehlen selbst wird hier zum Keks!
1[]Ich kann Ihnen noch mehr davon machen. Mit Milch oder ohne?
0[blitz|💰 Der Wert]Ich biete neuntausend Taler!
1[froh]Für zehntausend spucke ich noch einmal drüber und wische nach.
0[total]Die Künstlerin arbeitet live vor Publikum. Was für ein Abend.`],
['Die Vase der tausend Scherben', `0[total|gong|🏺 Die Vase]Wir zeigen heute eine Vase. Sie ist dreitausend Jahre alt und stand immer sicher.
1[]Darf ich sie mal halten?
0[]Auf gar keinen Fall.
1[puff]Hoppla.
0[traurig]Das war die einzige ihrer Art.
1[froh]Jetzt sind es viele! Schauen Sie, die hier sieht aus wie ein Huhn!
0[]Moment. Dieses Huhn. Diese Kante. Diese Wut!
1[]Ich hatte fettige Finger, das war keine Wut.
0[verliebt|💡 Neuer Titel]Ich nenne es: Huhn mit fettigen Fingern. Es ist viel besser als vorher!
1[total|froh]Ich hätte da zu Hause noch Geschirr für Sie.`],
['Das Theaterstück ohne Schauspieler', `0[total|gong|🎭 Das Theater]Im Inseltheater lief gestern ein Stück. Der Vorhang ging auf, und es kam niemand.
1[]Ich war da! Ich habe geweint!
0[]Vor Rührung?
1[]Nein, mein Bonbon war sauer.
0[]Nach zwei Stunden Stille fiel im Hintergrund ein Besen um. Ein Höhepunkt!
1[froh]Der Besen war gut. Den kenne ich, der spielt auch in meiner Küche.
0[]Am Ende stand das Publikum auf und verbeugte sich vor sich selbst.
1[]Ich habe mir sogar Blumen zugeworfen. Mit Topf.
0[total]Ich vergebe fünf Sterne und einen Besen.`],
['Das Gemälde schaut zurück', `0[total|gong|🖼️ Das Porträt]Dieses Bild ist berühmt, weil die Augen dem Betrachter folgen.
1[]Bei mir folgen sie dem Kuchen.
0[]Gehen Sie bitte einmal nach links. Und jetzt nach rechts.
1[]Jetzt ist mir schwindelig. Und dem Bild auch.
0[]Das Bild ist vom Meister selbst gemalt. Er benutzte dafür nur seinen linken Ellbogen.
1[]So sieht es auch aus.
0[blitz]Es hat gerade die Augenbraue gehoben!
1[froh]Das ist kein Bild, das ist das Fenster. Da steht mein Nachbar. Hallo, Günter!
0[total|traurig]Ich habe Günter letzte Woche für viertausend Taler verkauft.`],
['Musik für Kochtöpfe', `0[total|gong|🎼 Das Konzert]Heute hören wir ein Konzert für drei Kochtöpfe und einen Deckel.
1[froh]Ich spiele den großen Topf. Ich habe vorher noch schnell Kartoffeln darin gemacht.
0[]Man schmeckt es förmlich in den tiefen Tönen.
1[trommel]Und jetzt mein Solo! Das ist der Teil, in dem der Deckel wegrollt!
0[verliebt]Er rollt! Er rollt immer noch! Was für ein langer Atem!
1[]Er ist jetzt draußen. Er rollt zum Hafen.
0[]Das Werk verlässt den Raum! Es sucht das Meer!
1[]Hoffentlich bringt er Fisch mit.
0[total|applaus]Das Konzert endet, wenn der Deckel umfällt. Wir rechnen mit Freitag.`]]}
];
