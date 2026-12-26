/* ================= Offene Aufgaben automatisch bewerten (26.12., Muster BiWi II) =================
   Läuft ganz in der App, ohne KI und ohne Internet: Zu jeder Aufgabe steht in RUBRIK, woran ein Punkt des Erwartungshorizonts zu erkennen ist.
   Ergebnis ist eine Prognose, deshalb lässt sich jeder Punkt von Hand ändern.

   RUBRIK[id]={k:[…], f:[…]}
   k: je Punkt des Erwartungshorizonts (gleiche Reihenfolge und Anzahl wie KURZ.k) eine Liste von Gruppen „Anzeige: Muster“.
      Die erste Gruppe ist der Kern. Alle Gruppen da = voll, Kern und mindestens die Hälfte = halb, sonst 0. Die Gruppen müssen nah beieinander stehen.
      Muster: a|b = oder · Leerzeichen = beides im selben Satz · + = beides im selben Teilsatz · *x = irgendwo im Wort, sonst Wortanfang · NEG = Verneinung nötig · ^ vorn = in dieser Reihenfolge · !x = x darf im Satz nicht vorkommen
              ~x = Alltagswort: zählt halb, die App nennt den Fachbegriff · „#2 a/b|c/d“ = mindestens zwei verschiedene Ideen irgendwo im Text · „re:“ = regulärer Ausdruck
      Verneinte Treffer („nicht angeboren“) zählen beim Kern und bei Fehlern nicht. Kleine Tippfehler in langen Wörtern sind erlaubt.
   f: typische Fehler [Muster, Hinweis, betroffener Punkt oder -1]: werden rot, der betroffene Punkt zählt nicht (halb, wenn er sonst vollständig ist).
   Neue Aufgabe: Eintrag hier anlegen, danach `node tools/bewerten-test.js` (die Musterlösung muss volle Punkte bekommen). */
const RUBRIK={
"k1-1":{k:[
 ["hypothetisch bzw. angenommen: hypothe|angenommen|annahme|~gedacht|~ausgedacht|~theoretisch","Eigenschaft bzw. Merkmal: eigenschaft|merkmal"],
 ["nicht direkt beobachtbar: NEG *beobacht|unbeobacht|latent|~NEG sehen|~NEG sicht|~NEG *messen|~NEG messbar","distales Merkmal: distal"],
 ["Indikatoren (proximale Merkmale): indikator|proximal|~anzeichen|~hinweis","beobachtbar bzw. messbar: *beobacht|*messbar|gemessen|messen|sichtbar"],
 ["theoretisch oder empirisch begründet: theoret|theorie|empir|~forschung|~studien","Zusammenhang Indikator und Konstrukt: *zusammenh|beruh|basis|grundlage|*verbind|schließ|annahm|annimm"]],
 f:[["konstrukt+direkt+*beobacht|distal+direkt+*beobacht","Konstrukte sind gerade nicht direkt beobachtbar, nur ihre Indikatoren.",1],["indikator+NEG+*beobacht|proximal+NEG+*beobacht","Indikatoren (proximale Merkmale) sind beobachtbar bzw. messbar.",2],["konstrukt+proximal","Konstrukte sind distale Merkmale. Proximal sind die Indikatoren.",1]]},
"k1-2":{k:[
 ["Übersetzung: übersetz|überführ|überträg|übertrag|umsetz|~messbar mach|~messbar gemacht","psychologische Konstrukte: konstrukt|~merkmal|~eigenschaft|~begriff"],
 ["Indikatoren: indikator|~größen|~variable","beobachtbar bzw. messbar: *beobacht|messbar|gemessen|messen"],
 ["konkretes Beispiel: beispiel|bspw|z b|test|punktzahl|persistenz|fragebogen|anzahl","Bezug zur Messung: *beobacht|*mess|erfass|erhoben|erheb|operationalis|indikator|gezählt"]],f:[]},
"k1-3":{k:[
 ["erster Indikator: #1 persist/ausdauer/durchhalt|latenz/beginn/anfang/anfäng/fängt|anstreng/aufwand|aufmerks/konzentr|präferenz/vorzieh/freiwillig/wahl/wähl|emotion/freude/ausdruck/interess|melde/beteilig","Bezug zur Lernmotivation: motivation|motiviert|lernmotivation|erwart"],
 ["Effekt zum ersten Indikator: #1 länger/ausdauernd/durchhält/weiter+arbeit|schneller/früher/sofort/kurz|mehr+anstreng/stärker+anstreng/größer+anstreng|konzentrierter/aufmerksamer/seltener|häufiger/öfter/vorzieht/freiwillig|freude/positiv/fröhlich","als Erwartung zur Motivation: erwart|motivation|motiviert|vermut|annehm|nehme"],
 ["zweiter Indikator: #2 persist/ausdauer/durchhalt|latenz/beginn/anfang/anfäng/fängt|anstreng/aufwand|aufmerks/konzentr|präferenz/vorzieh/freiwillig/wahl/wähl|emotion/freude/ausdruck/interess|melde/beteilig","Bezug zur Lernmotivation: motivation|motiviert|lernmotivation|erwart"],
 ["Effekt zum zweiten Indikator: #2 länger/ausdauernd/durchhält/weiter+arbeit|schneller/früher/sofort/kurz|mehr+anstreng/stärker+anstreng/größer+anstreng|konzentrierter/aufmerksamer/seltener|häufiger/öfter/vorzieht/freiwillig|freude/positiv/fröhlich","als Erwartung zur Motivation: erwart|motivation|motiviert|vermut|annehm|nehme"],
 ["dritter Indikator: #3 persist/ausdauer/durchhalt|latenz/beginn/anfang/anfäng/fängt|anstreng/aufwand|aufmerks/konzentr|präferenz/vorzieh/freiwillig/wahl/wähl|emotion/freude/ausdruck/interess|melde/beteilig","Bezug zur Lernmotivation: motivation|motiviert|lernmotivation|erwart"],
 ["Effekt zum dritten Indikator: #3 länger/ausdauernd/durchhält/weiter+arbeit|schneller/früher/sofort/kurz|mehr+anstreng/stärker+anstreng/größer+anstreng|konzentrierter/aufmerksamer/seltener|häufiger/öfter/vorzieht/freiwillig|freude/positiv/fröhlich","als Erwartung formuliert: erwart|vermut|annehm|nehme"]],
 f:[["hoh+motivation+später|hoh+lernmotivation+später|hoh+lernmotivation+langsamer","Bei hoher Lernmotivation ist die Latenz kurz: Die Person beginnt früher.",-1]]},
"k1-4":{k:[
 ["Erklärungszugang für Verhalten: *erklär|~verstehen|~begründ","keine feste Eigenschaft: NEG fest|NEG eigenschaft|NEG ding|NEG unveränder|veränderbar|NEG angeboren|~NEG einfach"],
 ["Hypothese: hypothes|~vermutung|~annahme","Zuschreibung über eine Person: zuschreib|faul|unbegabt|unmotiviert|einschätz|urteil|etikett|label"],
 ["beobachtbare Indikatoren: indikator|operationalis|~anzeichen|~*beobacht","prüfen: *prüf|erfass|mess|erheb|*beobacht"],
 ["verschiedene theoretische Zugänge: verschieden+theor|unterschied+theor|mehrere+theor|verschieden+zugäng|unterschied+zugäng|~verschieden+*erklär","Vorsicht bei Urteilen: vorschnell|vorsicht|stigma|vorurteil|voreilig|NEG sofort"]],
 f:[["konstrukt+feste+eigenschaft|konstrukt+angeboren","Konstrukte sind Erklärungszugänge, keine festen Eigenschaften.",0]]},
"k8-1":{k:[
 ["Einfluss der Anlage steigt: anlage+steig|gen+steig|genet+steig|disposition+steig|erb+steig|anlage+nimm+zu|gen+nimm+zu|genet+nimm+zu|anlage+zunimm|genet+zunimm|anlage+größer|genet+größer|gen+größer|anlage+wächst|genet+wächst|anlage+stärker|genet+stärker|gen+stärker|anlage+wichtiger|genet+wichtiger|gen+wichtiger"],
 ["Einfluss der Umwelt sinkt: umwelt+sink|umwelt+nimm+ab|umwelt+abnimm|umwelt+geringer|umwelt+kleiner|umwelt+schwächer|umwelt+weniger|umwelt+fäll|umwelt+verlier|umwelt+ab+!häng|familie+sink|umwelt+unwichtiger"],
 ["Genotyp-Umwelt-Interaktion: genotyp umwelt|gen umwelt+interaktion|anlage umwelt+interaktion|gen+umwelt+interaktion|~gen+umwelt+wechselwirk|~anlage+umwelt+wechselwirk"],
 ["Umwelt selbst aussuchen: such+selbst|aussuch|such+aus|wähl+selbst|auswähl|wahl|gestalt+selbst|nische","aktive Interaktion: aktiv"],
 ["nimmt mit dem Alter zu: aktiv+zu|aktiv+steig|aktiv+wächst|aktiv+mehr|aktiv+bedeutung|aktiv+alter|aktiv später|aktiv älter|~älter selbst|~alter selbst","aktive Interaktion: aktiv"],
 ["Anlagen ausleben: ausleb|entfalt|auslebt|verwirklich|~anlage+pass|~genet+pass|~gen+pass"]],
 f:[["anlage+sink|genet+sink|gen+sink|genet+abnimm|anlage+abnimm|genet+nimm+ab|anlage+nimm+ab","Umgekehrt: Der Einfluss der Anlage steigt im Laufe des Lebens.",0],["umwelt+steig|umwelt+nimm+zu|umwelt+zunimm|umwelt+wächst","Umgekehrt: Der Einfluss der (geteilten) Umwelt sinkt.",1],["passiv+selbst+aus|passiv+nimm+zu|passiv+aussuch","Das ist die aktive Interaktion. Passiv heißt: Die Eltern schaffen die Umwelt.",3]]},
"k8-2":{k:[
 ["sprachfrei: sprachfrei|nonverbal|NEG sprach|sprachunabhäng|~bilder|~figur"],
 ["fluide Intelligenz: fluid|~schlussfolger|~logisch","kein erworbenes Wissen: NEG *wissen|kristall|NEG erworben|NEG vorwissen|unabhängig+*wissen|statt+*wissen"],
 ["Beispiel: matri|reihe|klassifi|cft|raven|son|zahlenreihe"]],
 f:[["erfass+kristall|mess+kristall|erheb+kristall","Bildungsunabhängige Tests erfassen fluide, nicht kristalline Intelligenz.",1],["wortschatz+geeignet|wortschatz+fair","Wortschatz ist erworbenes Wissen und damit bildungsabhängig.",1]]},
"k8-3":{k:[
 ["fluide als Denkfähigkeit: fluid *denk|fluid schlussfolger|fluid problemlös|fluid logi|fluid geschwindig|fluid schnell"],
 ["kristallin als Wissen: kristall *wissen|kristall wortschatz|kristall erfahrung|kristall gelernt"],
 ["fluide angeboren: angeboren|genet|vererbt|biolog","kristallin erworben: erworben|erlern|gelernt|erwerb|lernen"],
 ["fluide sinkt später: sink|nimmt+ab|abnimmt|fäll|lässt+nach|abbau|rückgang","Maximum im frühen Erwachsenenalter: maximum|höhepunkt|gipfel|früh+erwachs|jung+erwachs|peak|jugend"],
 ["kristallin stabil bzw. steigend: kristall stabil|kristall steig|kristall nimm+zu|kristall wächst|kristall zunimm|kristall bleibt|sie+bleibt+stabil|bleib+stabil|steigt+eher"],
 ["nicht unabhängig: NEG unabhäng|abhängig|hängen+zusammen|zusammenhäng|beeinfluss|korrel"],
 ["Investition: invest|~hilft+*wissen|~hilft+lernen|~leichter+*wissen","Theory of Cognitive Investment: investment|cognitive|theory|cattell"],
 ["Aufgabe zu fluide: matri|reihe|figur|raven|muster"],
 ["Aufgabe zu kristallin: analogi|wortschatz|allgemeinwissen|wissensfrag|vokabel"]],
 f:[["kristall+angeboren|fluid+erworben|fluid+erlernt","Vertauscht: Fluide gilt als angeboren, kristallin ist erworben.",2],["kristall+sink|kristall+nimm+ab|kristall+abnimm","Kristalline Intelligenz bleibt stabil oder steigt eher.",4],["fluid+steigt+alter|fluid+nimmt+alter+zu","Fluide Intelligenz sinkt nach dem frühen Erwachsenenalter.",3],["sind+unabhängig|völlig+unabhängig|beide+unabhängig","Beide sind nicht unabhängig: Fluide Fähigkeit wird in Wissen investiert.",5]]},
"k8-4":{k:[
 ["Messfehler: messfehler|messungenau|*fehlerbehaftet|~ungenau|~NEG genau|~NEG exakt|~schwank"],
 ["Konfidenzintervall: konfidenz|vertrauensintervall|~bereich+wert|~zwischen+und"],
 ["abhängig von der Definition des Tests: definition|definier|~verschieden+test|~anderer+test|~anderen+test","Test: test|intelligenz"],
 ["nur Ausschnitte: ausschnitt|teilbereich|teil+fähig|NEG alle+fähig|NEG gesamt|~NEG alles"],
 ["relativ stabil: stabil|konstant|~ändert+wenig|~verändert+wenig|~kaum+änder"],
 ["Range of Reaction: reaction|reaktionsnorm|gottesman|genotyp+bereich|gen+bereich|genet+bereich|~genet+rahmen|~gen+rahmen|~gene+rahmen"],
 ["Umwelt wirkt mit: umwelt","konkret: stimul|beschul|förder|schule|familie|unterricht|anreg"],
 ["nur ein Prädiktor: prädikt|vorhersag|schulerfolg|korrel|~motivation|~NEG allein"]],
 f:[["iq+unveränderlich|iq+festgelegt|genotyp+legt+genau","Der Genotyp legt nur einen Bereich fest, innerhalb davon wirkt die Umwelt.",5]]},
"k9-1":{k:[
 ["Verhaltenspotenzial: *potenzial|*potential|~NEG sichtbar","Performanz bzw. sichtbares Verhalten: performanz|verhaltensänder|sichtbar|gezeigt|verhalten"],
 ["Problem: reifung|ermüd|NEG sichtbar|NEG jede+verhaltens|NEG jedes+lernen|NEG gleich+zeig|latent"],
 ["dauerhaft und konsistent: dauerhaft|konsisten|~langfrist|~bleibend","über Situationen und Zeit: situation|zeit|stabil"],
 ["Problem: unklar|offen|frage|schwierig|ab+wann|wie+lange","gleichartige Situation bzw. Dauer: gleichartig|wie+lange|wie+dauerhaft|ab+wann|dauer|ähnlich"],
 ["erfahrungsbasiert: erfahrung","Gedächtnis: gedächtnis|gespeichert|speicher|verarbeit|~merken"],
 ["Abgrenzung zur Reifung: reifung","auch umweltabhängig: umwelt|abgrenz|unterscheid|trenn|visuell"]],
 f:[["reifung+ist+lernen|ermüdung+ist+lernen","Reifung und Ermüdung sind gerade kein Lernen.",1]]},
"k9-2":{k:[
 ["Habituation: habitu|~gewöhn","Reaktion schwächt sich ab: schwäch|abschwäch|geringer|nimm+ab|abnimm|weniger|sink|NEG mehr|NEG wahr|ausblend"],
 ["schwacher, regelmäßiger Reiz: schwach|regelmäßig|gleichmäßig|gleichförmig|leise|monoton|~harmlos","niedrige Erregung: niedrig+erreg|gering+erreg|erregungsniveau|entspannt|ruhig"],
 ["Sensitivierung: sensitiv|sensibilis|~empfindlich","Reaktion wird stärker: stärker|verstärk|zunimm|nimm+zu|steig|intensiv|erhöh"],
 ["hohes Erregungsniveau: hoh+erreg|erhöht+erreg|erregungsniveau+hoch|erregung+hoch|starke+erreg|~aufgeregt|~nervös|~stress|~anspann","Ursache Prüfung: prüfung|klassenarbeit|stress|test"],
 ["weniger stimulusspezifisch: stimulusspez|reizspez|unspezif|ander+geräusch|ander+reiz|~alles+stör"],
 ["Handlungsmöglichkeit: uhr+entfern|uhr+weg|uhr+abhäng|uhr+abnehm|störquelle|ruhig+atmosph|lärm|ohrstöpsel|gehörschutz|kopfhörer|stress+reduz|stress+senk|stressniveau|entspann|störgeräusch|atemüb"]],
 f:[["unterricht+sensitiv|unterricht+sensibilis","Im Unterricht ist es Habituation: Die Reaktion schwächt sich ab.",0],["klassenarbeit+habitu|prüfung+habitu","In der Klassenarbeit ist es Sensitivierung: Die Reaktion wird stärker.",2],["klassisch+kondition|operant+kondition","Gefragt sind nichtassoziative Prozesse (Habituation, Sensitivierung), keine Konditionierung.",-1]]},
"k11-1":{k:[
 ["negative Bestrafung: negativ+bestraf|negativ+straf|bestrafung+2|bestrafung+ii|typ+ii|~bestraf"],
 ["appetitive Konsequenz: appetitiv|angenehm|~positiv+konseq|~etwas+schön|~belohn","wird entnommen: entnomm|entzog|entzieh|entzug|entfern|weggenomm|genommen|wegfall|entfäll|wegnehm"],
 ["Training bzw. Spielen entzogen: training|trainier|fußball|spielen|mitspiel","Entzug durch den Trainer: entzieh|entzog|verbot|verbiet|sperr|darf+NEG|entzug|zwei+wochen|2+wochen|entnomm|nimmt|genommen"],
 ["Auftretenshäufigkeit sinkt: häufig+sink|auftret+sink|seltener|häufig+nimm+ab|häufig+abnimm|häufig+verring|wahrscheinlich+sink|häufig+gering|auftret+gering|~weniger|~hört+auf"],
 ["Michael schlägt nicht mehr: NEG schläg|NEG schlag|NEG ohrfeig|NEG zuschläg|NEG geschlag|NEG hau|unterläss|beherrsch"]],
 f:[["negativ+verstärk","Verwechslung: Verstärkung macht Verhalten häufiger. Hier wird es seltener, also Bestrafung.",0],["positiv+bestraf","Positiv hieße, dass etwas Unangenehmes hinzukommt. Hier wird etwas Angenehmes entzogen: negative Bestrafung.",0],["positiv+verstärk","Hier wird Verhalten seltener, also Bestrafung, nicht Verstärkung.",0],["aversiv+entnomm|aversiv+entfern|unangenehm+entfern|aversiv+dargeb|aversiv+hinzu","Entnommen wird eine appetitive (angenehme) Konsequenz.",1],["häufigkeit+steig|häufigkeit+zunimm|häufigkeit+nimm+zu","Bestrafung senkt die Auftretenshäufigkeit.",3]]},
"k11-2":{k:[
 ["Verhalten der Mutter: mutter+kauf|schmidt+kauf|kaufen|kauf","Fokus Mutter: mutter|schmidt"],
 ["negative Verstärkung: negativ+verstärk","Quengeln hört auf: hört+auf|aufhör|entfern|entfäll|wegfall|weg|endet|entnomm|ruhe|stopp|verschwind","aversiv: aversiv|unangenehm|~nerv|~stör"],
 ["Kaufen wird häufiger: kauf+häufig|kauf+wahrschein|kauf+sofort|kauf+früher|kauf+schon|kauf+schneller|kauf+eher|kauf+direkt|häufigkeit+steig"],
 ["Verhalten von Lina: quengel|wein|~schrei|~nerv","Fokus Lina: lina|tochter|kind"],
 ["positive Verstärkung: positiv+verstärk","Süßigkeit wird dargeboten: süßigkeit|appetitiv|angenehm","Darbietung: dargeb|bekomm|erhält|folgt|hinzu|gibt|darbiet|kriegt"],
 ["Quengeln wird häufiger: quengel+häufig|quengel+wieder|quengel+öfter|quengel+wahrschein|quengel+steig|gegenseitig|wechselseitig|beide+verstärk"]],
 f:[["mutter+positiv+verstärk|mutter+bestraf","Bei der Mutter hört etwas Unangenehmes auf: negative Verstärkung.",1],["lina+negativ+verstärk|tochter+negativ+verstärk|lina+bestraf","Lina bekommt etwas Angenehmes: positive Verstärkung.",4]]},
"k12-1":{k:[
 ["Konsequenzen für das Modell: modell+konsequenz|modell+belohn|modell+verstärk|modell+bestraf|stellvertret|modell erfolg","positiv: positiv|belohn|erfolg|verstärk|stellvertret"],
 ["Konsequenzen für den Beobachter selbst: beobachter+konsequenz|beobachter+belohn|beobachter+selbst|selbst+konsequenz|eigene+konsequenz|beobachter+verstärk|schüler+selbst+belohn"],
 ["Eigenschaften des Modells: #2 attraktiv/sympath/beliebt|ähnlich/gleichaltrig/ähnelt|status/ansehen/kompetent/prestige"],
 ["Fähigkeit des Beobachters: fähig|lage|ausführ|können|~schaffen|motorisch|kompetenz","Beobachter bzw. Lernende: beobachter|schüler|lernend|person"],
 ["Selbstwirksamkeit: selbstwirksam|~zutrau|~selbstvertrau|lerngeschicht"],
 ["zwei Konsequenzen für den Unterricht: #2 mitschüler/peer/tutor/ältere+schüler|lob/loben/sichtbar+verstärk/verstärken|gestuft/stufen/anpass/schwierigkeit/angemessen/differenz|vorbild/vormach/vorleb/demonstr/lehrkraft+modell/lehrer+modell|video/film|zutrau/ermutig"]],
 f:[["modell+unähnlich|modell+anders+sein","Je ähnlicher das Modell, desto eher wird sein Verhalten übernommen.",2]]},
"k2-1":{k:[
 ["Kurzzeitgedächtnis im modalen Modell: kurzzeit|kzg","kurze Zeit, wenig Kapazität: 20|7|sekund|gering+kapaz|begrenzt|klein|wenig|sieben"],
 ["passiver Speicher: passiv|~nur+speicher","aktive Manipulation fehlt: manipul|problemlös|bearbeit|verarbeit|aktiv"],
 ["einheitlicher Speicher: unitär|einheitlich|~einziger+speicher|~nur+einen","Dual-Task-Befunde: dual|doppelaufgab|interfer|NEG interfer|zwei+aufgaben|gleichzeitig"],
 ["phonologische Schleife: phonolog","räumlich-visueller Notizblock: notizblock|skizzenblock|sketchpad|visuell","Funktion: sprach|rehearsal|räumlich|verbal|wiederhol"],
 ["episodischer Puffer: episod","verbindet Informationen: multimodal|binding|verbind|verknüpf|integr|zusammenführ"],
 ["zentrale Exekutive: exekutiv","Steuerung: überwach|aufmerksam|ressourc|steuer|kontroll|koordin|verteil"]],
 f:[["phonolog+visuell+speicher|phonolog+bilder","Die phonologische Schleife hält sprachliche Information, der Notizblock visuell-räumliche.",3],["arbeitsgedächtnis+passiv","Passiv ist das Kurzzeitgedächtnis im modalen Modell. Das Arbeitsgedächtnis ist ein aktives System.",1]]},
"k3-1":{k:[
 ["Interferenz: interferenz","ähnliche Information stört: ähnlich|stör|überlager|behinder|blockier"],
 ["retroaktive Interferenz: retroaktiv|~rückwirk","Französisch stört Englisch: französisch","Englisch: englisch"],
 ["Cue-Competition bzw. Cue-Overload: cue|overload|competition|~hinweisreiz|~abrufreiz|~abruf+reiz","mehrere Spuren: spur|verknüpf|mehrere|zwei|verbund|blockier"],
 ["Kontextfluktuation: kontextfluk|kontextwechsel|kontext+*änder|kontext+anders|~kontext"],
 ["Spurenzerfall: spurenzerfall|spur+zerfall|zerfall|zerfäll|~verblass"]],
 f:[["proaktiv","Vertauscht: Das neue Französisch stört das alte Englisch, das ist retroaktiv. Proaktiv wäre umgekehrt.",1],["^englisch+stört+französisch|^englisch+französisch+stört","Hier stört das später gelernte Französisch das früher gelernte Englisch.",1]]},
"kk-k1":{k:[
 ["Lehrer als neutraler Reiz: lehrer+neutral|lehrer+ns|ns+lehrer|neutral+lehrer|lehrkraft+neutral|lehrer ns","mit Tadel (US) gekoppelt: tadel|us|unkondition|schimpf|bloßstell|kritik|anschrei","löst Angst (UR) aus: angst|ur|furcht"],
 ["Lehrer wird konditionierter Reiz: lehrer+kondition|lehrer+cs|cs+lehrer|kondition+lehrer|lehrkraft+kondition","löst Angst (CR) aus: angst|cr|furcht"],
 ["Zahlen mit dem Lehrer gekoppelt: zahlen+lehrer|mathe+lehrer|zahlen lehrer","Kopplung: gekoppelt|kopplung|gemeinsam|zusammen|verknüpf|assoziier|gepaart"],
 ["Zahlen lösen Angst aus: zahlen+angst|zahlen+cs|zahlen+cr|mathe+angst|zahlen+kondition|zahlen angst","als konditionierter Reiz: cs|kondition"],
 ["Konditionierung zweiter Ordnung: zweiter+ordnung|2+ordnung|höherer+ordnung","ohne US bzw. abgeschwächt: ohne|schwäch|schwächer|NEG tadel|NEG us"],
 ["Generalisierung: generalis|~überträgt|~ausweit","ähnliche Reize: ähnlich|prüfung|schule|ander|fächer"]],
 f:[["negativ+verstärk|positiv+verstärk|operant","Gefragt ist klassische Konditionierung (Reiz und Reiz), nicht operante (Verhalten und Konsequenz).",-1],["tadel+neutral|tadel+ns","Tadel ist der unkonditionierte Reiz (US), er löst von selbst Angst aus.",0],["zahlen+unkondition|zahlen+us","Zahlen sind anfangs neutral (NS) und werden zum konditionierten Reiz (CS).",3]]},
"k6-1":{k:[
 ["Gratifikationsaufschub: gratifikation|belohnungsaufschub|aufschub|aufschieb|~warten|~abwarten","langfristiges Ziel vor kurzfristiger Befriedigung: langfrist|kurzfrist|später"],
 ["Selbststeuerung umfasst beides: selbststeuer","Selbstregulation und Selbstkontrolle: #2 selbstregul|selbstkontroll"],
 ["Selbstregulation: selbstregul","Ziele bilden und aufrechterhalten: ziel"],
 ["Selbstkontrolle: selbstkontroll","Zielkonflikt: zielkonflikt|konflikt|alternative|versuch|inkongruent|widersteh"],
 ["Inhibition: inhibit|~hemm|~unterdrück","Impuls: impuls|essen|sofort|drang|reaktion"],
 ["Updating: updat|~arbeitsgedächtnis|~aktualis","Ziel präsent halten: ziel|arbeitsgedächtnis|präsent|aktuell|merken|erinner"],
 ["Shifting: shift|~flexib|~ablenk|~wechsel","anderer Handlungspfad: aufmerksam|ablenk|alternativ|ander|umlenk|wechsel"],
 ["Entwicklung im Vorschulalter: 3|dritt|sechst|vorschul|kindergarten|~früh+kind|~alter","Reifung bzw. Ko-Regulation: ko|koregul|reif|entwickl|erwachsen|eltern"]],
 f:[["selbstregul+unterdrück|selbstregul+impuls","Impulse im Zielkonflikt zu unterdrücken ist Selbstkontrolle. Selbstregulation heißt, passende Ziele zu bilden und zu halten.",2]]},
"k6-2":{k:[
 ["kaum sauber evaluiert: evalu|~belegt|~studien|~untersuch","Mangel daran: mangel|NEG|wenig|fehl|kaum"],
 ["Transfer: transfer|~übertrag","fraglich bzw. kaum belegt: fraglich|kaum|NEG|gering|wenig|fehl"],
 ["Computertraining ernüchternd: ernüchter|NEG wirksam|wenig+wirk|kaum+wirk|gering+effekt|kaum+effekt|~NEG bringen|~NEG bringt|~bring+wenig","kurz bzw. PC-basiert: computer|pc|kurz|sechs|wochen"],
 ["lebenspraktisch bzw. langfristig: lebensprakt|langfrist|alltag|dauerhaft","konkreter Zugang: rollenspiel|yoga|achtsam|sport|montessori|zweisprach|regel|spiel|tools|musik"],
 ["Tools of the Mind: tools|vygotsk|wygotsk","Merkmal: als|40|jahr|lehrkr|scaffold|spiel|verbalis"],
 ["Entwicklung spät und ungleichmäßig: reif+spät|spät|ungleich|inhomogen|unterschiedlich+entwick|reifen|~entwickl","daher langfristig: langfrist|dauerhaft|jahre|zu+kurz|wochen|früh"]],
 f:[["ferntransfer+belegt|transfer+gesichert|transfer+nachgewiesen","Transfer ist gerade das Problem: Nahtransfer fraglich, Ferntransfer kaum belegt.",1],["computertraining+wirksam|computertraining+sinnvoll|computertraining+effektiv","PC-basierte Kurztrainings zeigen ernüchternde Ergebnisse.",2]]},
"k5-1":{k:[
 ["drei Dimensionen nach Weiner: #3 lokation/internal/external/ort/lokus|stabil/variabel|kontrollier/unkontrollier/steuerbar"],
 ["Fähigkeit als Ursache: fähig|begab|dumm|talent","internal: internal|~innen|~in+ihr+selbst","stabil: stabil|~dauerhaft|~unveränder","unkontrollierbar: unkontrollier|NEG kontrollier|~NEG beeinfluss|~NEG änder"],
 ["Motivation sinkt: motivation+sink|motivation+zurück|motivation+nimm+ab|demotiv|erwartung+sink|motivation+gering|motivation+weniger|erfolgserwartung+niedrig|aufgeb|gibt+auf|hilflos","weil Anstrengung nicht lohnt: anstreng|unveränder|NEG lohn|NEG änder|dauerhaft|erwartung"],
 ["günstigere Attribution: variabel|kontrollierbar|veränderbar","z. B. Aufwand: aufwand|anstreng|übung|üben|engag|fleiß|vorbereit"],
 ["Anstrengung loben: lob+anstreng|anstreng+lob|feedback+anstreng|rückmeld+anstreng|lob+prozess|lob+vorgehen|feedbacktyp|anstrengung+statt","statt Begabung: begab|fähig|intelligenz|person|talent"],
 ["Information über Aufgabenschwierigkeit: aufgabenkomplex|aufgabenschwier|schwer+viele|viele+schwer|arbeit+schwer|aufgabe+schwer|schwierigkeit+aufgabe|komplex|klassendurchschnitt|viele+fünf"],
 ["Erwartung bzw. Selbstwirksamkeit stärken: selbstwirksam|erfolgserwartung|erwartungskomponente|~selbstvertrau|~zutrau|~ermutig","stärken: stärk|förder|steiger|erhöh|aufbau|höher|ermutig|soll|kann"]],
 f:[["dumm+external|fähigkeit+external","Fähigkeit liegt in der Person: internal.",1],["fähigkeit+variabel|dumm+variabel|begabung+variabel","Fähigkeit gilt nach Weiner als stabil.",1],["lob+intelligenz|lob+begabung|begabung+loben","Nach Dweck lieber Anstrengung und Vorgehen loben, nicht Begabung.",4]]},
"k5-2":{k:[
 ["drei Grundbedürfnisse: #3 autonom/selbstbestimmtheit|kompetenz|eingebunden/zugehörig/verbunden"],
 ["intrinsisch motivierend: intrins","wenn Bedürfnisse erfüllt sind: bedürf|erfüll|gerecht|befriedig"],
 ["externale bzw. extrinsische Regulation: external|extrins|fremdbestimm|~von+außen|~äußer","Belohnung bzw. Punkte: belohn|punkt"],
 ["Ziel wird verfehlt: widersprich|NEG dorthin|NEG antrieb|verdräng|untergräb|korrump|entfernt|NEG intrins|gegenteil|NEG selbstbestimm|kontraprod","Bezug auf eigenen Antrieb: antrieb|intrins|selbstbestimm"],
 ["Autonomie: autonom|~selbstbestimm|~frei","Wahl oder Mitbestimmung: wahl|wähl|mitbestimm|aussuch|entscheid|auswähl"],
 ["Kompetenz: kompetenz|~können|~erfolg","passende Schwierigkeit bzw. Fortschritt: schwierig|mittel|fortschritt|niveau|passend|erfolg|angemess|rückmeld"],
 ["soziale Eingebundenheit: eingebunden|zugehörig|~gemeinsam|~gemeinschaft","Umsetzung: *gruppe|austausch|partner|buchvorstell|vorstell|leseclub|lesekreis|zusammen|vorlesen|tandem"],
 ["Skinner et al.: skinner|wärme|struktur","fördert Engagement: engag|autonomieunter|wärme|struktur"]],
 f:[["punkt+intrins+fördert|belohn+intrins+steigert|belohn+macht+intrins|punktesystem+fördert+intrins","Belohnungen sind externale Regulation und führen eher weg von intrinsischer Motivation.",3]]},
"k4-1":{k:[
 ["Valenz: valenz|~angenehm"],["Arousal: arousal|~erregung|~aktivierung|~intensität"],
 ["negativ und positiv: negativ|unangenehm","positiv: positiv|angenehm"],
 ["niedrig und hoch: niedrig|gering|schwach","hoch: hoch|hoh|stark"],
 ["konkrete Emotion: wut|ärger|freude|angst|trauer|traurig|gelassen|entspann|langeweil|ekel|stolz|begeister|zufrieden|scham|überrasch|glück|euphor|panik|furcht","Valenz: valenz|positiv|negativ","Arousal: arousal|erreg|hoch|hoh|niedrig|gering"],
 ["Strategie zur Bewertung: umdeut|umbewert|neubewert|reappraisal|bewert+änder|herausforder|chance|gelegenheit|zuspr|zureden|selbstgespräch|positiv+denk|~ablenk|erinner+erfolg|umstruktur"],
 ["Strategie zur Erregung: atem|atmen|ausatm|muskel|entspannungs|meditat|yoga|joggen|sport|spazier|bewegung|~beruhig|autogen"]],
 f:[["valenz+intensität|valenz+erregung|valenz+körper","Vertauscht: Valenz ist die Qualität (positiv bis negativ), Arousal die Erregung.",0],["arousal+positiv+negativ","Arousal reicht von niedrig bis hoch, positiv bis negativ ist die Valenz.",3],["wut+positiv+valenz|angst+positiv+valenz|trauer+positiv+valenz","Diese Emotion hat eine negative Valenz.",4]]},
"k4-2":{k:[
 ["James-Lange: james|lange","Erregung kommt vor der Emotion: arousal|erreg|körper|physiolog","Gewahrwerden: gewahr|wahrnehm|wahrgenomm|nimmt|~merkt|~spürt|bemerk"],
 ["Angst, weil sie zittert: ^angst weil zitter|^angst weil herzklopf|angst+deshalb|angst+dadurch|angst+daher|angst+herzklopf|gewahrwerden+angst|wahrnehm+angst|^zittert angst !weil","Mira: mira|sie|herzklopf|zitter"],
 ["Schachter & Singer: schachter|singer|zwei+faktor","Bewertung nach der Erregung: bewert|apprais|label|interpret|kogniti|deut","Erregung: erreg|arousal|körper"],
 ["undifferenzierte Erregung: undifferenz|unspezif|NEG spezif|allein+NEG|NEG allein|~gleiche+erreg|~selbe+erreg","Bewertung macht die Emotion: bewert|apprais|label|deut|interpret"],
 ["Mira bewertet als bedrohlich: bedroh|gefahr|gefähr|blamier|blamage|~schlimm|~negativ","Bezug zum Referat: referat|situation|mira|vortrag|sie"],
 ["Erregung umdeuten: umdeut|umbewert|neubewert|umlabel|umetikett|vorfreude|anders+bewert|anders+deut|bewertung+änder|bewertung+veränder|anders+interpret|vorbereit|normal|energie","Ansatz bei der Bewertung: bewert|deut|interpret|label|erklär|erreg|herzklopf"],
 ["konkrete Hilfe der Lehrkraft: probelauf|üben|kleingruppe|erklär|ermutig|zuspr|zureden|sagen|sagt|gespräch|rückmeld|generalprobe|lob","Lehrkraft: lehrkraft|lehrer|sie|lehrerin"]],
 f:[["james+bewertung+erst|james+kognitiv+bewert","Bei James-Lange gibt es keinen Bewertungsschritt. Der gehört zu Schachter & Singer.",0],["^zittert weil angst !nicht","Nach James-Lange ist es umgekehrt: Sie hat Angst, weil sie zittert.",1]]},
"k10-1":{k:[
 ["Formel: re:(pr|prozentrang)?\\s*=?\\s*(cum\\s*f|kumulierte\\s+h[äa]ufigkeit|f\\s*cum)\\s*(\\/|:|÷|geteilt durch|durch)\\s*(n\\b|gesamt)[^.\\n]{0,20}(100|hundert)|100\\s*[·*x×]\\s*\\(?\\s*cum\\s*f\\s*[\\/:]\\s*n\\b"],
 ["Prozentrang: pr|prozentrang","gleich gut oder schlechter: schlechter|darunter|niedriger|NEG besser","Anteil: anteil|prozent|gleich"],
 ["cumf als kumulierte Häufigkeit: kumul|cumul|aufsummiert","Werte bis zum betrachteten Wert: bis|einschließ|anzahl|summe|gleich|darunter"],
 ["N als Gesamtzahl: n+gesamt|n+anzahl+aller|gesamtzahl|gesamtanzahl|stichprobengröße|n+alle|n+größe"],
 ["Umrechnung in Prozent: 100+prozent|prozent+umrech|multipli+prozent|100+umrech|mal+100+prozent|prozentangabe|hundert+prozent|100 prozentwert|100 prozentsatz"]],
 f:[["prozentrang+besser+abgeschnitten|pr+besser+abgeschnitten","Der Prozentrang nennt den Anteil, der gleich gut oder schlechter war, nicht besser.",1]]},
"k10-2":{k:[
 ["Tests unterscheiden sich: mittelwert|schwierig|schwer|leicht","in Mittelwert und Streuung: standardabweich|streu|varianz"],
 ["Rohwert bedeutet je Test etwas anderes: rohwert","nur relativ deutbar: NEG vergleich|ander+bedeut|unterschiedlich+bedeut|NEG aussag|interpretier|relativ|NEG gleich|kann+schwach"],
 ["Umrechnung in Standardwerte: z+wert|standardwert|z+transform|standardis|iq+skala|iq+wert|~umrech|t+wert|mittelwert+standardabweichung+teilen|re:z\\s*=\\s*\\(?\\s*x"],
 ["Vergleich mit der Referenzgruppe: referenzgruppe|normgruppe|normstichprobe|bezugsgruppe|~vergleichsgruppe","Position: position|abweich|niedrig|relativ|vergleich|über|unter|höchst"]],
 f:[["rohwert+direkt+vergleich|rohwerte+sind+vergleichbar|gleicher+rohwert+gleiche","Rohwerte aus verschiedenen Tests sind nicht direkt vergleichbar.",1]]},
"k10-3":{k:[
 ["Deckeneffekt: decken|ceiling"],
 ["keine Unterscheidung mehr möglich: NEG unterscheid|NEG differenz|NEG trenn|undifferenz|~fast+alle+aufgaben|~alles+lös|~alle+lös","oberer Bereich bzw. zu leicht: leicht|ober|extrem|spitze|hoh|stark"],
 ["Messfehler: messfehler|messungenau|~ungenau"],
 ["Ungenauigkeit im Extrembereich: extrem|rand|ober|hochbegab","ungenauer: ungenau|größer|unzuverläss|wenig|unsicher|höher"],
 ["Flynn-Effekt: flynn"],
 ["veraltete Normen: norm|~alte+test|~alter+test|~veraltet","überschätzen die Leistung: überschätz|~zu+hoch|~höher+iq|~besser+als"]],
 f:[["flynn+unterschätz|norm+unterschätz","Veraltete Normen überschätzen die Intelligenz.",5],["deckeneffekt+schwer","Beim Deckeneffekt ist der Test zu leicht, nicht zu schwer.",1],["bodeneffekt+hochbegab","Bei Hochbegabung ist es der Deckeneffekt. Der Bodeneffekt betrifft sehr schwache Leistungen.",0]]}
};

/* ---------- Text zerlegen: Sätze, Teilsätze, Wörter mit Positionen ---------- */
const BW_NEG=/^(nicht|kein|keine|keinen|keinem|keiner|keines|nie|niemals|ohne|weder|kaum)$/;
const BW_TEIL=/^(und|während|sondern|wohingegen|weil|wodurch|sodass|oder)$/;
const BW_ABK=/(?:\b(?:z|b|d|h|u|a|bzw|ca|vgl|etc|evtl|ggf|usw|al|nr|inkl|bspw|sog|s|o|dr|prof)|\d)$/i;
function bwParse(text){
  const S=[], add=(a,b)=>{ while(a<b&&/\s/.test(text[a])) a++; while(b>a&&/\s/.test(text[b-1])) b--; if(b>a) S.push({a,b,w:[]}); };
  let a=0;
  for(let i=0;i<text.length;i++){ const c=text[i];
    if(c==="\n"||c===";"){ add(a,i+(c===";"?1:0)); a=i+1; }
    else if(/[.!?]/.test(c)&&(i+1>=text.length||/\s/.test(text[i+1]))&&!(c==="."&&BW_ABK.test(text.slice(Math.max(a,i-6),i))&&i+1<text.length)){ add(a,i+1); a=i+1; } }
  add(a,text.length);
  S.forEach(s=>{ const t=text.slice(s.a,s.b), re=/[\p{L}\d]+/gu; let m, last=0, cl=0;
    while((m=re.exec(t))){ const w=m[0].toLowerCase(); if(/[,:()–→]/.test(t.slice(last,m.index))||BW_TEIL.test(w)) cl++; s.w.push({w,a:s.a+m.index,b:s.a+m.index+m[0].length,c:cl}); last=m.index+m[0].length; }
    /* verneint: Verneinung höchstens drei Wörter davor im selben Teilsatz („nicht nur“ verneint nicht) */
    s.w.forEach((x,i)=>{ for(let j=i-1;j>=Math.max(0,i-3);j--){ if(s.w[j].c!==x.c) break; if(BW_NEG.test(s.w[j].w)&&!(s.w[j+1]&&s.w[j+1].w==="nur")){ x.neg=true; break; } } }); });
  return S;
}
/* Tippfehler: ein Buchstabe Abweichung bei Wortstämmen ab 7 Zeichen, der erste Buchstabe muss stimmen */
function bwNah(w,s){ const n=s.length; if(n<7||w[0]!==s[0]) return false;
  for(const L of [n,n+1,n-1]){ const x=w.slice(0,L); if(x.length!==L) continue; let i=0; while(i<L&&i<n&&x[i]===s[i]) i++; let e=0; while(e<L-i&&e<n-i&&x[L-1-e]===s[n-1-e]) e++;
    const r=x.slice(i,L-e), q=s.slice(i,n-e); if(r.length<=1&&q.length<=1||r.length===2&&q.length===2&&r[0]===q[1]&&r[1]===q[0]) return true; }
  return false; }
const BW_KURZ=new Set(["n","z","t","pr","us","ns","cs","ur","cr","ko","ii","iq","als","ab","zu","auf","in","aus","an","us","son","alter","nur","gen","und","ein","7","3","20","2","40","100","sie","bis","b","typ","ort"]);
const BW_GANZ={gen:/^(gen|gene|genen|gens)$/, alter:/^(alter|alters)$/};
/* „umzudeuten“, „weggenommen“: Vorsilbe + zu/ge + Stamm wie „umdeuten“, „wegnommen“ behandeln */
const bwForm=w=>{ const m=w.match(/^(ab|auf|aus|um|an|ein|vor|weg|nach|mit|durch|her|hin|zu)(?:zu|ge)(\p{L}{3,})$/u); return m?m[1]+m[2]:""; };
function bwWort(w,s){ if(bwWort1(w,s)) return true; const f=bwForm(w); return !!f&&bwWort1(f,s); }
function bwWort1(w,s){ if(s[0]==="*") return w.includes(s.slice(1)); if(BW_KURZ.has(s)) return BW_GANZ[s]?BW_GANZ[s].test(w):w===s; return w.startsWith(s)||bwNah(w,s); }
/* Ein Muster (ohne | und ~) in einem Satz suchen: Trefferwörter oder null */
function bwMuster(s,pat,egal){
  if(pat.startsWith("re:")) return null;
  const folge=pat[0]==="^"; if(folge) pat=pat.slice(1);
  let weg=false; pat=pat.replace(/[ +]?!([^ +]+)/g,(m,x)=>{ if(s.w.some(w=>bwWort(w.w,x))) weg=true; return ""; }); if(weg) return null;
  const hits=[];
  for(const teil of pat.split(" ")){
    const toks=teil.split("+"), neg=toks.includes("NEG"), st=toks.filter(t=>t!=="NEG"); let ok=null;
    if(!st.length){ const i=s.w.findIndex(x=>BW_NEG.test(x.w)); if(i<0) return null; hits.push(s.w[i]); continue; }
    for(const c of [...new Set(s.w.map(x=>x.c))]){ const W=s.w.filter(x=>x.c===c), f=[]; let need=neg;
      for(const t of st){ const x=W.find(x=>!f.includes(x)&&bwWort(x.w,t)&&(egal||neg||pat.includes("NEG")||!x.neg)); if(!x){ f.length=0; break; } f.push(x); }
      if(f.length&&need&&!W.some(x=>BW_NEG.test(x.w))) f.length=0;
      if(f.length){ ok=f; if(neg) ok=ok.concat(W.filter(x=>BW_NEG.test(x.w))); break; } }
    if(!ok) return null; hits.push(...ok);
  }
  /* „NEG wort“: Das Wort selbst muss verneint sein (im selben Teilsatz) */
  if(/(^| )NEG /.test(pat)){ const c=hits.filter(x=>!BW_NEG.test(x.w)); if(!c.some(x=>x.neg||s.w.some(y=>y.c===x.c&&BW_NEG.test(y.w)))) return null; }
  if(folge&&hits.some((h,i)=>i&&h.a<hits[i-1].a)) return null;
  return hits;
}
function bwGruppe(S,g,text,egal,err){
  const i=g.indexOf(": "), name=g.slice(0,i); let p=g.slice(i+2), min=0; const H=new Map(); let lay=true;
  const put=(si,h,l)=>{ if(err.some(e=>e.si===si&&h.some(x=>x.a>=e.a&&x.b<=e.b))) return; /* aus einer falschen Aussage gibt es keine Punkte */ const e=H.get(si)||{h:[],lay:true}; e.h.push(...h.map(x=>({a:x.a,b:x.b,lay:l}))); if(!l) e.lay=false; H.set(si,e); };
  const reg=(src,l)=>{ const m=new RegExp(src,"iu").exec(text); if(m&&m[0].trim()){ const si=S.findIndex(s=>m.index<s.b); if(si>=0) put(si,[{a:m.index,b:m.index+m[0].length}],l); } };
  if(p.startsWith("re:")){ reg(p.slice(3),false); return {name,H,min:0}; }
  const cnt=p.match(/^#(\d) /);
  if(cnt){ min=+cnt[1]; p=p.slice(3); let n=0;
    for(const idee of p.split("|")){ let da=false; for(const alt of idee.split("/")) S.forEach((s,si)=>{ const h=bwMuster(s,alt,true); if(h){ da=true; put(si,h,false); } }); if(da) n++; }
    return {name,H:n>=min?H:new Map(),min,n}; }
  for(const alt0 of p.split(/\|(?!\\)/)){ if(alt0.startsWith("re:")){ reg(alt0.slice(3),false); continue; } const l=alt0[0]==="~", alt=l?alt0.slice(1):alt0; S.forEach((s,si)=>{ const h=bwMuster(s,alt,egal); if(h) put(si,h,l); }); }
  return {name,H,min:0};
}
/* Weiche Wörter: orange, mit Vorschlag */
const BW_WEICH=[[/\b(irgendwie|irgendwas|irgendwo|halt|quasi|sozusagen|eigentlich|ziemlich)\b/giu,"Füllwort, in der Klausur weglassen."],[/\b(Sachen|Dinge|Zeug|Kram)\b/giu,"Ungenau. Nenne, was genau gemeint ist."],[/\b(keine Ahnung|oder so|und so weiter|usw)\b/giu,"Klingt unsicher und bringt keinen Punkt."]];
const bwWorte=t=>(t.match(/[\p{L}\d]+/gu)||[]).length;

/* ---------- Bewerten ---------- */
function bewerte(x,text){
  const R=RUBRIK[x.id]; text=text||""; if(!R) return null;
  const S=bwParse(text);
  const err=[]; (R.f||[]).forEach(([p,msg,ci])=>S.forEach((s,si)=>{ if(s.w.some(w=>/^(statt|anstatt|anstelle|gegensatz|unterschied|verwechsel\p{L}*)$/u.test(w.w))) return; for(const alt of p.split("|")){ const h=bwMuster(s,alt); if(h){ const c=h[0].c, W=s.w.filter(w=>h.some(y=>y.c===w.c)); err.push({si,a:W[0].a,b:W[W.length-1].b,msg,ci}); break; } } }));
  const crit=R.k.map(gs=>{
    const G=gs.map((g,gi)=>bwGruppe(S,g,text,gi>0,err)); let best={n:0,hit:[],at:-1};
    const kern=G[0].H; for(const si of kern.keys()){ const hit=G.map((g,gi)=>{ if(!gi) return [si]; const near=[...g.H.keys()].filter(j=>g.min||(j>=si-1&&j<=si+2)).sort((p,q)=>Math.abs(p-si)-Math.abs(q-si)); return near.length?(g.min?near:[near[0]]):null; });
      const n=hit.filter(Boolean).length; if(n>best.n||(n===best.n&&best.at>=0&&G[0].H.get(best.at).lay&&!kern.get(si).lay)) best={n,hit,at:si}; }
    if(G[0].min&&best.n) best.hit[0]=[...G[0].H.keys()];
    const fehlt=G.filter((g,i)=>!best.hit[i]).map(g=>g.name), lay=[], marks=[], at=new Set();
    G.forEach((g,i)=>(best.hit[i]||[]).forEach(si=>{ const e=g.H.get(si); at.add(si); if(e.lay) lay.push(g.name); marks.push(...e.h.filter(m=>e.lay||!m.lay)); }));
    let v=best.n===G.length?1:best.n&&best.n/G.length>=.5?.5:0; if(v===1&&lay.length) v=.5;
    return {v,fehlt,lay:[...new Set(lay)],marks,at:[...at],kern:best.n>0};
  });
  err.forEach(e=>{ if(e.ci>=0){ const c=crit[e.ci]; c.v=c.v===1&&!c.err?.5:c.err?c.v:0; c.err=e.msg; /* sonst vollständig, aber mit Widerspruch: halb */ } });
  const soft=[]; BW_WEICH.forEach(([re,msg])=>{ for(const m of text.matchAll(re)) soft.push({a:m.index,b:m.index+m[0].length,msg}); });
  const sents=S.map((s,si)=>{ const cs=crit.map((c,j)=>({c,j})).filter(o=>o.c.at.includes(si)&&o.c.v>0), e=err.filter(o=>o.si===si), sf=soft.filter(o=>o.a>=s.a&&o.b<=s.b);
    const st=e.length?"bad":cs.some(o=>o.c.v===1)?"good":cs.length?"mid":s.w.length>=5?"none":""; return {a:s.a,b:s.b,st,cs:cs.map(o=>o.j),e:e.map(o=>o.msg),sf}; });
  /* am Thema vorbei? Gemeinsame Inhaltswörter mit Musterlösung und Erwartungshorizont */
  const V=new Set((x.m+" "+x.k.join(" ")).toLowerCase().match(/[\p{L}]{6,}/gu).map(w=>w.slice(0,6))), T=[...new Set((text.toLowerCase().match(/[\p{L}]{6,}/gu)||[]).map(w=>w.slice(0,6)))];
  const nah=T.length?T.filter(w=>V.has(w)).length/T.length:0;
  return {crit,err,soft,sents,worte:bwWorte(text),soll:bwWorte(x.m),nah};
}
const bwPkt=(v,pts)=>Math.round(v.reduce((s,a)=>s+Number(a||0),0)*pts/v.length*2)/2;
const bwZahl=p=>String(p).replace(".",",");

/* ---------- Rückmeldung in Worten ---------- */
function bwUrteil(q,B){ if(!B.worte) return ["Noch keine Antwort","bad"]; if(q===0&&B.nah<.2) return ["Das geht an der Frage vorbei","bad"];
  return q>=.9?["Sehr gut, fast alles da","good"]:q>=.7?["Gut, kleine Lücken","good"]:q>=.5?["Solide Hälfte, da geht mehr","mid"]:q>=.25?["Ein Anfang, wichtige Punkte fehlen","mid"]:["In der Klausur wäre das zu wenig","bad"]; }
function bwLaenge(q,B){ const r=B.worte/B.soll; if(!B.worte) return "";
  if(r<.2) return `Zu kurz: ${B.worte} Wörter. Die Musterlösung hat ${B.soll}. So bleiben Punkte liegen, auch wenn der Gedanke stimmt.`;
  if(r<.45) return q>=.8?`Kurz und trotzdem fast vollständig (${B.worte} Wörter).`:`Eher knapp: ${B.worte} Wörter, die Musterlösung hat ${B.soll}. Schreib zu jedem Begriff einen Satz Erklärung.`;
  if(r>1.7) return `Sehr lang: ${B.worte} Wörter, die Musterlösung hat ${B.soll}. In der Klausur kostet das Zeit für andere Aufgaben.`;
  return `Länge passt: ${B.worte} Wörter.`; }
/* Satz der Musterlösung, der einen Punkt erfüllt: derselbe Bewerter liest die Musterlösung */
const BW_MUSTER={};
function bwMusterSaetze(x){ if(!BW_MUSTER[x.id]){ const B=bewerte(x,x.m); BW_MUSTER[x.id]={B,s:B.crit.map((c,j)=>{ const at=c.at.slice().sort((a,b)=>a-b), z=i=>x.m.slice(B.sents[i].a,B.sents[i].b), voll=L=>bewerte(x,L.map(z).join("\n")).crit[j].v===1;
    for(const a of at) if(voll([a])) return [a]; for(const a of at) for(const b of at) if(a<b&&voll([a,b])) return [a,b]; return at.slice(0,3); })}; } return BW_MUSTER[x.id]; }
function bwBeispiel(x,j){ const M=bwMusterSaetze(x); return M.s[j].map((si,i,L)=>(i?(L[i-1]===si-1?" ":" … "):"")+x.m.slice(M.B.sents[si].a,M.B.sents[si].b)).join("").replace(/;$/,".").replace(/^(\d|[a-d])\)\s*/,""); }

/* ---------- Anzeige: markierter Text ---------- */
function bwMarkiert(B,text){
  const words=[]; B.crit.forEach(c=>{ if(c.v>0) c.marks.forEach(m=>words.push({a:m.a,b:m.b,k:m.lay?"w-mid":"w-good"})); }); B.soft.forEach(m=>words.push({a:m.a,b:m.b,k:"w-mid"})); B.err.forEach(m=>words.push({a:m.a,b:m.b,k:"w-bad"}));
  const rang={"w-good":1,"w-mid":2,"w-bad":3}, K=new Array(text.length).fill(""); words.forEach(w=>{ for(let i=w.a;i<w.b;i++) if((rang[w.k]||0)>(rang[K[i]]||0)) K[i]=w.k; });
  const lauf=(a,b)=>{ let h=""; for(let i=a;i<b;){ let j=i; while(j<b&&K[j]===K[i]) j++; const t=esc(text.slice(i,j)); h+=K[i]?`<mark class="${K[i]}">${t}</mark>`:t; i=j; } return h; };
  const sym={good:"✓",mid:"~",bad:"✗"}, wort={good:"zählt",mid:"zählt teilweise",bad:"Fehler",none:"bringt keinen Punkt"};
  let h="", p=0; B.sents.forEach((s,i)=>{ h+=esc(text.slice(p,s.a)); const st=s.st||(s.sf.length?"mid":""); h+=st?`<span class="bws ${st}" data-bs="${i}" role="button" tabindex="0" aria-label="${wort[st]}: ${esc(text.slice(s.a,s.b))}">${lauf(s.a,s.b)}${sym[st]?`<sup aria-hidden="true">${sym[st]}</sup>`:""}</span>`:lauf(s.a,s.b); p=s.b; });
  return h+esc(text.slice(p));
}
function bwNotiz(x,B,i){ const s=B.sents[i], L=[]; s.e.forEach(m=>L.push(`<b class="bad">Falsch:</b> ${m}`));
  s.cs.forEach(j=>{ const c=B.crit[j]; L.push(c.v===1?`<b class="good">Zählt:</b> ${x.k[j]}`:`<b class="mid">Teilweise:</b> ${x.k[j]}. ${c.err||bwLuecke(c)}`); });
  s.sf.forEach(f=>L.push(`<b class="mid">Wortwahl:</b> ${f.msg}`));
  if(!L.length) L.push("Hier hat die App keinen Punkt des Erwartungshorizonts erkannt. Als Überleitung in Ordnung, für Punkte fehlt ein Fachbegriff oder Bezug."); return L.map(l=>`<p>${l}</p>`).join(""); }
const bwLuecke=c=>[c.fehlt.length?`Es fehlt: ${c.fehlt.join("; ")}.`:"",c.lay.length?`Mit Fachbegriff statt Alltagswort: ${c.lay.join("; ")}.`:""].filter(Boolean).join(" ");
function bwPunkte(x,B,V,attr){
  return `<div class="bwk">${x.k.map((k,j)=>{ const c=B.crit[j], v=Number(V[j]||0), auto=v===c.v; return `<div class="bwr ${v===1?"good":v?"mid":"bad"}"><button type="button" class="bwt" ${attr(j)} aria-label="Bewertung ändern, jetzt ${v===1?"voll":v?"halb":"nicht erfüllt"}">${v===1?"✓":v?"½":"✗"}</button><div><p>${k}</p>${v<1?`<p class="small muted">${c.err?c.err:auto&&c.v?bwLuecke(c):auto?"Kommt in deiner Antwort nicht erkennbar vor.":"Von dir geändert."}</p><p class="bwex"><span>So könnte es stehen:</span> ${bwBeispiel(x,j)}</p>`:auto?"":`<p class="small muted">Von dir geändert.</p>`}</div></div>`; }).join("")}</div>`; }
function bwKopf(x,B,V,pts){
  const p=bwPkt(V,pts), q=p/pts, [u,cl]=bwUrteil(q,B), offen=x.k.map((k,j)=>({k,j,d:1-Number(V[j]||0)})).filter(o=>o.d>0), begr=[...new Set(B.crit.flatMap((c,j)=>Number(V[j]||0)<1?c.lay.concat(c.v?c.fehlt:[]):[]))].slice(0,4);
  const L=[bwLaenge(q,B)];
  if(B.err.length) L.push(`${B.err.length===1?"Ein Fehler ist":B.err.length+" Fehler sind"} rot markiert: ${B.err[0].msg}`);
  if(offen.length&&B.worte) L.push(`Am meisten bringt dir jetzt: ${offen.sort((a,b)=>b.d-a.d||a.j-b.j).slice(0,2).map(o=>`„${o.k.replace(/„/g,"‚").replace(/“/g,"‘")}“`).join(" und ")}.`);
  if(begr.length) L.push(`Genauer benennen: ${begr.join("; ")}.`);
  return `<div class="bwtop ${cl}"><p class="bwp"><b>${bwZahl(p)}</b> von ${pts} Punkten</p><h2>${u}</h2><div class="bwbar" aria-hidden="true"><i style="width:${Math.round(q*100)}%"></i></div>${L.filter(Boolean).map(l=>`<p>${l}</p>`).join("")}</div>`;
}
const bwLegende=`<p class="bwleg"><span class="good">✓ zählt</span><span class="mid">~ teilweise oder ungenau</span><span class="bad">✗ falsch</span><span class="none">kein Punkt erkannt</span></p>`;
function bwMusterHTML(x,V){ const M=bwMusterSaetze(x), f=new Set(); V.forEach((v,j)=>{ if(Number(v||0)<1) M.s[j].forEach(s=>f.add(s)); });
  if(!f.size) return solHTML(x.m); let h="", p=0; M.B.sents.forEach((s,i)=>{ const t=x.m.slice(s.a,s.b); h+=x.m.slice(p,s.a)+(f.has(i)?`<mark class="bwneu">${t}</mark>`:t); p=s.b; }); return `<p style="margin:0">${h+x.m.slice(p)}</p>`; }
/* Satz antippen: Erklärung direkt darunter */
function bwBind(box,x,B){ const n=box.querySelector(".bwnote"); box.querySelectorAll("[data-bs]").forEach(s=>{ const f=()=>{ const an=s.classList.contains("on"); box.querySelectorAll(".bws.on").forEach(y=>y.classList.remove("on")); if(an){ n.hidden=true; return; } s.classList.add("on"); n.innerHTML=bwNotiz(x,B,+s.dataset.bs); n.hidden=false; };
  s.onclick=f; s.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); e.stopPropagation(); f(); } }; }); }
const bwText=(B,t)=>`<div class="bwtext">${bwLegende}<div class="bwbody">${bwMarkiert(B,t)}</div><div class="bwnote" role="status" hidden></div><p class="small muted bwtip">Tippe auf einen Satz, dann steht hier, warum er so markiert ist.</p></div>`;
