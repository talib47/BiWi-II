/* ================= Paukzettel: das Nötigste je Kapitel auf einer A4-Seite =================
   PAUK[n] = Gruppen [Titel, [Zeile, …]]. Zeile = {c: Stichwort links, a: Antwort rechts, t: Muster, k: 1 = kam in einer Altklausur vor, h: Merkhilfe unter dem Stichwort}. „ *“ am Ende eines Listenpunkts = nur dieser kam in einer Altklausur vor.
   Muster (immer gleich verwenden, die Form verrät schon die Art der Antwort):
     ohne t   ein Satzstück (a = Text)
     "seq"    Reihenfolge, Stufen, Schritte: nummeriert untereinander. a = ["Wort|Anker|Kern", …] (Kern optional)
     "stair"  wie seq, dazu treppenartig eingerückt, wenn jede Stufe auf der vorigen aufbaut
     "set"    Bestandteile ohne Reihenfolge: nebeneinander. a = ["Wort|Anker", …], 2 bis 4 Stück
     "tab"    Zuordnung ohne Reihenfolge: a = ["Wort|Erklärung|Zusatz", …] (Zusatz optional)
     "list"   kurze Aufzählung ab 5 Punkten, zweispaltig mit Punkten: a = ["Wort", …]
     "dir"    Merkmale mit Richtung: a = ["↑ …", "↓ …"], Ausnahme steht abgesetzt zuletzt
     "pair"   Gegensatz: c = "A ↔ B", a = ["zu A", "zu B"]
   [[Name]] = Forscher oder Institution, wird dezent farbig. **…** nur für das eine Schlüsselwort.
   Regeln: Telegrammstil, alles steht auch in der Lektion. Muss auf eine Seite passen, tools/pdf.py bricht sonst ab. */
const PAUK={};
const paukName=n=>pdfName(n).replace(".pdf","_Paukzettel.pdf");
PAUK[1]=[
 ["Lernziele",[
  {c:"Gutes Lernziel, 3 Teile", t:"set", a:["Verhalten|was sieht man?","Bedingung|womit, wie lange?","Maßstab|ab wann geschafft?"]},
  {c:"[[Bloom]], 6 Stufen", t:"stair", a:["Wissen|nennen","Verständnis|erklären","Anwendung|berechnen","Analyse|zerlegen","Synthese|entwerfen","Bewertung|beurteilen"], h:"Wer viel arbeitet, analysiert später besser."}]],
 ["Kompetenz",[
  {c:"[[Weinert]], 3 Bestandteile", t:"set", a:["Wissen|verstehen","Fertigkeiten|können","Motivation|wollen, Emotion"]},
  {c:"[[KMK]], 4 Kompetenzen", t:"set", a:["Sach-|Fachwissen","Methoden-|Transfer","Sozial-|Perspektive","Selbst-|Verantwortung"]},
  {c:"[[Seidel]], 2 Schritte", t:"seq", a:["Noticing|bemerken","Reasoning|deuten"]}]],
 ["Ziele der Psychologie",[
  {c:"Gegenstand", a:"menschliches **Erleben** und **Verhalten**"},
  {c:"Empirisch", a:"Hypothese an der Realität prüfen"},
  {c:"4 Ziele", t:"seq", a:["beschreiben|Deskription|A hängt mit B zusammen","erklären|Explikation|unabhängig → abhängig *","vorhersagen|Prognose|Prädiktor → Kriterium","verändern|Intervention|Korrektur, Förderung, Prävention"]}]],
 ["Konstrukte",[
  {c:"Konstrukt", k:1, a:"angenommene Eigenschaft, nicht direkt beobachtbar"},
  {c:"Operationalisierung", k:1, a:"Konstrukt → messbare Indikatoren"},
  {c:"Hohe Lernmotivation, 7&nbsp;Indikatoren", k:1, t:"dir", a:["↑ Aufmerksamkeit","↑ Anstrengung","↑ Persistenz","↑ Präferenz","↑ Verhaltenswahrscheinlichkeit","↑ emotionaler Ausdruck","↓ Latenz|fängt sofort an"]}]],
 ["Nicht verwechseln",[
  {c:"Kompetenz ↔ Performanz", t:"pair", a:["Voraussetzung","gezeigtes Handeln"]},
  {c:"distal ↔ proximal", k:1, t:"pair", a:["Konstrukt, unsichtbar","Indikator, messbar"]},
  {c:"Trait ↔ State", k:1, t:"pair", a:["stabil","je nach Situation"]},
  {c:"Korrektur ↔ Förderung", t:"pair", a:["Negatives ausgleichen","allgemein verbessern"]}]]
];
PAUK[9]=[
 ["Lernbegriff",[
  {c:"Lernen, 3 Merkmale", t:"set", a:["Veränderung|Verhalten, Potenzial","Erfahrung|nicht Reifung","dauerhaft|und konsistent"]},
  {c:"Kein Lernen", k:1, t:"set", a:["Reifung|langfristig","Ermüdung|kurzfristig"]},
  {c:"Sieht man es sofort?", k:1, a:"Nein, oft erst nur als **Verhaltenspotenzial**"}]],
 ["Arten",[
  {c:"Nichtassoziativ", a:"**ein** Reiz, oft wiederholt, nichts wird verknüpft"},
  {c:"Assoziativ, 2 Formen", t:"tab", a:["klassisch|Reiz → Reiz","operant|Verhalten → Konsequenz"]},
  {c:"3 Reflexe", t:"tab", a:["Eigenreflex|Kniesehne|nicht veränderbar","Fremdreflex|Lidschluss|veränderbar","komplexer Reflex|Schreck|veränderbar"]}]],
 ["Habituation",[
  {c:"Was", a:"Reaktion wird **schwächer**, z. B. Uhrticken"},
  {c:"Hängt ab von, 4", t:"set", a:["Intensität|schwach: gut","Regelmaß|des Reizes","Intervall|Abstand","Erregung|Arousal"]},
  {c:"Spontanerholung", a:"nach einer Pause ist die Reaktion teils zurück"},
  {c:"Dishabituation", k:1, a:"neuer Reiz → volle Reaktion (stimulusspezifisch)"}]],
 ["Sensitivierung",[
  {c:"Was", a:"Reaktion wird **stärker**, schon nach wenigen Malen"},
  {c:"2 Auslöser", k:1, t:"set", a:["starker Reiz|hohe Intensität","hohe Erregung|Arousal"]},
  {c:"Schule", a:"Lärm und Prüfungsstress fördern sie: für Ruhe sorgen", h:"Schniefen: im Alltag egal, in der Klausur unerträglich."}]],
 ["Nicht verwechseln",[
  {c:"Habituation<br>↔ Sensitivierung", k:1, t:"pair", a:["schwacher Reiz, ruhig,<br>nur dieser Reiz","starker Reiz, erregt,<br>auch andere Reize"]},
  {c:"Reifung ↔ Lernen", t:"pair", a:["meist ohne Erfahrung","durch Erfahrung"]},
  {c:"Potenzial ↔ Performanz", t:"pair", a:["gelernt, unsichtbar","gezeigtes Verhalten"]}]]
];
PAUK[10]=[
 ["Begriffe",[
  {c:"5 Kürzel, [[Pawlow]]", t:"tab", a:["US|unkonditionierter Reiz|Futter","UR|unkonditionierte Reaktion|Speichel auf Futter","NS|neutraler Reiz|Ton vorher","CS|konditionierter Reiz|Ton nachher","CR|konditionierte Reaktion|Speichel auf Ton"], h:"U = von Natur aus, C = gelernt. S = Reiz, R = Reaktion."}]],
 ["Ablauf",[
  {c:"3 Schritte", t:"seq", a:["vorher|Ton → nichts","Lernen|Ton + Futter, mehrfach","nachher|Ton → Speichel"]},
  {c:"Reihenfolge", a:"erst CS, dann US: Der CS **kündigt an**"},
  {c:"2 Typen", t:"tab", a:["appetitiv|Futter, Pawlows Hund","aversiv|lauter Ton + Ratte → Angst, „Little Albert“"]}]],
 ["Verlauf",[
  {c:"Extinktion", a:"CS immer wieder **ohne US** → CR schwindet"},
  {c:"Spontanerholung", a:"CR flackert nach einer Ruhephase wieder auf"},
  {c:"Generalisierung", k:1, a:"ähnliche Reize lösen die CR auch aus"},
  {c:"Diskrimination", a:"zweiter Reiz zeigt: Der US bleibt aus"}]],
 ["Stärke",[
  {c:"[[Pawlow]], 3 Parameter", t:"seq", a:["Kontiguität|zeitliche Nähe","Intensität|starker US → starke CR *","Häufigkeit|Ausnahme: Geschmacksaversion, 1 Mal reicht"]},
  {c:"[[Rescorla]], Kontingenz", a:"Sagt der CS den US **zuverlässig** vorher?"}]],
 ["2. Ordnung",[
  {c:"Prinzip", k:1, a:"neuer Reiz + CS → CR, **ganz ohne US**"},
  {c:"Matheangst", t:"seq", a:["Lehrer + Tadel|→ Angst vor dem Lehrer","Zahlen + Lehrer|→ Angst vor Zahlen"]}]],
 ["Nicht verwechseln",[
  {c:"Kontiguität ↔ Kontingenz", t:"pair", a:["zeitlich nah","zuverlässig"]},
  {c:"NS ↔ CS", t:"pair", a:["derselbe Reiz vorher","derselbe Reiz nachher"]},
  {c:"klassisch ↔ operant", t:"pair", a:["Reiz + Reiz","Verhalten + Konsequenz"]}]]
];
PAUK[11]=[
 ["Basis",[
  {c:"[[Thorndike]]", a:"**Trial and Error**: probieren, bis zufällig etwas klappt. Latenz sinkt"},
  {c:"Gesetz der Wirkung", a:"Die **Folgen** bestimmen, wie oft wir etwas tun"}]],
 ["Konsequenzen",[
  {c:"2 Fragen, [[Skinner]]", t:"tab", a:["positiv, negativ?|kommt oder geht etwas?","Verstärkung, Bestrafung?|öfter oder seltener?"]},
  {c:"4 Konsequenzen", k:1, t:"tab", a:["positive Verstärkung|+ Angenehmes|↑ gute Note","negative Verstärkung|− Unangenehmes|↑ Lärm verlassen","positive Bestrafung|+ Unangenehmes|↓ Ärger bekommen","negative Bestrafung|− Angenehmes|↓ Trainingsverbot *"], h:"Positiv heißt plus, nicht gut."}]],
 ["Verstärkung",[
  {c:"3 Verstärker", t:"set", a:["primär|Hunger, Durst","sekundär|Geld, Token","sozial|Lob, Zuwendung"]},
  {c:"Jedes Mal (CRF)", a:"schnell gelernt, schnell gelöscht"},
  {c:"Nur manchmal", a:"**hält länger**, partieller Verstärkungseffekt"},
  {c:"4 Pläne", t:"tab", a:["feste Quote|jede x-te Reaktion|hoch, dann Pause","variable Quote|etwa jede x-te|hoch, gleichmäßig","festes Intervall|erste nach x Minuten|moderat, Bögen","variables Intervall|im Schnitt alle x Min.|moderat, gleichmäßig"]},
  {c:"Lernkurve, 4 Faktoren", t:"set", a:["Kontiguität|sofort","Kontingenz|regelmäßig","Motivation|Hunger?","Verstärker|wie stark?"]}]],
 ["Bestrafung",[
  {c:"Probleme", a:"lehrt nichts Erwünschtes, Bestrafer wird gemieden, Aggression"},
  {c:"Wenn doch, 5 Regeln", t:"list", a:["sofort","jedes Mal","von Anfang an stark","mit Erklärung","Erwünschtes verstärken"]},
  {c:"[[Seligman]]", a:"**erlernte Hilflosigkeit**: Mein Verhalten ändert nichts"}]],
 ["Nicht verwechseln",[
  {c:"negative Verstärkung<br>↔ Bestrafung", k:1, t:"pair", a:["Verhalten öfter","Verhalten seltener"]},
  {c:"Quote ↔ Intervall", t:"pair", a:["nach Anzahl","nach Zeit"]},
  {c:"Mutter ↔ Lina", t:"pair", a:["kauft, Quengeln endet:<br>negative Verstärkung","quengelt, Süßes kommt:<br>positive Verstärkung"]}]]
];
PAUK[12]=[
 ["Grundlagen",[
  {c:"[[Bandura]]", a:"Wir lernen zuerst im **sozialen Kontext**, nicht allein"},
  {c:"Beobachtungslernen", a:"neue **Verhaltenskopie**, nachdem man ein Modell gesehen hat"},
  {c:"Bewusst?", k:1, a:"muss es nicht sein, weder dem Modell noch dem Beobachter"}]],
 ["Modelle",[
  {c:"4 Arten", t:"tab", a:["real|jemand macht es vor, mit Konsequenz","symbolisch-verbal|jemand beschreibt, wie es geht","symbolisch-bildhaft|ein Film oder Medium zeigt es","imaginär|ein vorgestelltes Vorbild"]}]],
 ["Übernahme",[
  {c:"5 Bedingungen", t:"tab", a:["Folgen für das Modell|je positiver, desto eher *","Folgen für mich|je positiver, desto eher wiederholt","Modell|attraktiv und mir ähnlich","Fähigkeit|ich muss es ausführen können","Lerngeschichte|Erfahrung mit Nachmachen"]},
  {c:"Bobo-Doll-Studien", a:"Aggression gesehen, Aggression nachgemacht"}]],
 ["Selbstwirksamkeit",[
  {c:"Was", k:1, a:"mein eigenes Urteil: **„Ich schaffe das“**"},
  {c:"Was zählt", a:"die Einschätzung, nicht das tatsächliche Können"},
  {c:"Folge", a:"positiv → Lernen wird wahrscheinlicher"},
  {c:"Schule", a:"Ein ähnlicher Mitschüler wirkt oft besser als die Lehrkraft"}]],
 ["Abgrenzung",[
  {c:"2 einfachere Formen", t:"tab", a:["Verhaltensansteckung|gähnen, lachen, fliehen","Aufmerksamkeitslenkung|Zeigegeste"]},
  {c:"Gemeinsam", a:"meist nur **kurzfristig**, nichts Neues wird gelernt"}]],
 ["Nicht verwechseln",[
  {c:"Kopie ↔ Ansteckung", t:"pair", a:["neu und bleibt","instinktiv und kurz"]},
  {c:"verbal ↔ bildhaft", t:"pair", a:["beschrieben","im Medium gezeigt"]},
  {c:"Können ↔ Erwartung", k:1, t:"pair", a:["was ich kann","was ich mir zutraue"]}]]
];
PAUK[2]=[
 ["Drei Speicher",[
  {c:"3 Prozesse", t:"set", a:["enkodieren|aufnehmen","speichern|behalten","abrufen|hervorholen"]},
  {c:"[[Atkinson & Shiffrin]]", t:"seq", a:["sensorisch|unter 1 s|Zerfall","kurzzeitig|Sekunden|Interferenz, Verdrängung","langzeitig|beliebig|Interferenz oder Zerfall"]},
  {c:"Kurzzeitgedächtnis", k:1, a:"7 ± 2 Einheiten, 20 Sekunden, mit **Rehearsal** länger"},
  {c:"Chunking", k:1, a:"bündeln, braucht Vorwissen aus dem Langzeitgedächtnis"}]],
 ["Langzeit",[
  {c:"Explizit, sagbar", k:1, t:"set", a:["episodisch|Erlebtes","semantisch|Weltwissen"]},
  {c:"Implizit, unbewusst", t:"set", a:["prozedural|Fertigkeiten *","Priming|Wahrnehmung","Konditionierung|und Habituation"]},
  {c:"[[Collins & Loftus]]", k:1, a:"**nicht-hierarchisches** Netz, Aktivierung breitet sich aus"},
  {c:"Fertigkeit, 3 Phasen", t:"seq", a:["kognitiv|volle Aufmerksamkeit","assoziativ|durch Üben automatischer","autonom|schnell, ohne Aufmerksamkeit"]}]],
 ["Kontext",[
  {c:"Regel", a:"Abruf klappt am besten, wenn alles ist **wie beim Lernen**"},
  {c:"3 Arten", t:"set", a:["Umgebung|gleicher Raum","Körper|gleicher Zustand","Stimmung|gleiches Gefühl"]}]],
 ["Arbeitsgedächtnis",[
  {c:"[[Baddeley & Hitch]], 4 Teile", t:"tab", a:["phonologische Schleife|Sprache","räumlich-visueller Notizblock|Bilder, Räume","episodischer Puffer|verbindet alles","zentrale Exekutive|steuert Aufmerksamkeit"]},
  {c:"Dual-Task", k:1, a:"Bild und Sprache zugleich stören sich **kaum**"}]],
 ["Nicht verwechseln",[
  {c:"Kurzzeit- ↔ Arbeitsged.", t:"pair", a:["hält passiv fest","verarbeitet aktiv"]},
  {c:"episodisch ↔ semantisch", t:"pair", a:["erlebt: wann, wo, wie","gewusst: Fakten"]},
  {c:"Tiefschlaf ↔ REM", t:"pair", a:["1. Nachthälfte, Fakten","2. Nachthälfte, Fertigkeiten"]}]]
];
PAUK[3]=[
 ["Enkodierung",[
  {c:"Verarbeitungstiefe", k:1, a:"je **tiefer** (Bedeutung), desto besser erinnert"},
  {c:"Hilft außerdem, 3", t:"set", a:["Passung|lernen wie abrufen","Vorwissen|anknüpfen","Verteilen|statt massiert"]},
  {c:"Konstruktiv", k:1, a:"Gedächtnis ist **keine Kopie**, z. B. Augenzeugen"},
  {c:"Schemata, Skripte", a:"lenken, was wir aufnehmen und wie wir es rekonstruieren"}]],
 ["Behalten",[
  {c:"Verlauf", a:"2 bis 3 Jahre Abfall, danach stabil („permastore“)"},
  {c:"Abruf festigt", a:"aber man erinnert oft die **letzte Erinnerung**, nicht das Original"}]],
 ["Abruf",[
  {c:"7 Faktoren", t:"tab", a:["Aufmerksamkeit|Cue überhaupt beachten","Relevanz|Cue passt zum Inhalt","Verknüpfung|Cue und Inhalt stark verbunden","Anzahl|mehrere Cues zusammen","Spur|Inhalt stark genug gespeichert","Strategie|wie beim Lernen","Modus|aktives Schema lenkt den Blick"], h:"Cue = Schlüsselreiz, der die Erinnerung auslöst."}]],
 ["Vergessen",[
  {c:"5 Ursachen", t:"tab", a:["Spurenzerfall|Spur verblasst, kaum prüfbar","Kontextfluktuation|Cues gehen verloren *","Interferenz|Ähnliches stört","Cue-Competition|Inhalte am selben Cue blockieren sich","Cue-Overload|zu viele Inhalte an einem Cue *"]},
  {c:"Abrufinduziert", a:"Einen Teil abrufen erschwert den Rest"}]],
 ["Nicht verwechseln",[
  {c:"proaktiv ↔ retroaktiv", k:1, t:"pair", a:["Altes stört Neues","Neues stört Altes"]},
  {c:"viele Cues ↔ ein Cue", k:1, t:"pair", a:["für einen Inhalt: hilft","für viele Inhalte: schadet"]},
  {c:"Zerfall ↔ Interferenz", t:"pair", a:["Spur wird schwächer","Ähnliches kommt dazwischen"]}]]
];
PAUK[6]=[
 ["Exekutiv",[
  {c:"Was", a:"steuern andere Denkprozesse, für ein **Ziel**"},
  {c:"[[Phineas Gage]], 6 Folgen", t:"list", a:["impulsiv","unflexibel","plant schlecht","überwacht Ziele nicht","kein Dual-Tasking","missachtet Regeln"]}]],
 ["Drei Aspekte",[
  {c:"[[Miyake & Friedman]]", t:"tab", a:["Updating|Arbeitsgedächtnis aktualisieren|n-back","Inhibition|Impuls unterdrücken|stop-signal","Shifting|flexibel wechseln|global-local"]},
  {c:"Unity and Diversity", a:"trennbar, aber korreliert. Vermutete Basis: Inhibition"},
  {c:"Wisconsin-Test (WCST)", a:"fordert alle drei, misst **Perseveration**"}]],
 ["Entwicklung",[
  {c:"Reihenfolge", t:"seq", a:["Inhibition|reif mit 11 bis 12","Shifting, Updating|etwa mit 15","Planen, Dual-Tasking|noch später"], h:"Der präfrontale Kortex reift zuletzt."},
  {c:"Förderung", a:"**lange und im Alltag**: Rollenspiel, Yoga, Gruppensport, Montessori. Kurze PC-Trainings bringen wenig"}]],
 ["Selbststeuerung",[
  {c:"[[Mischel]], Marshmallow", a:"**Belohnung aufschieben** für ein größeres Ziel"},
  {c:"Hauptphase", a:"3 bis 6 Jahre, mit Hilfe von Bezugspersonen"},
  {c:"Sagt vorher", a:"Schulleistung, Partnerschaft, Substanzmissbrauch"}]],
 ["Lernmodelle",[
  {c:"[[Pintrich]], 4 Phasen", t:"set", a:["1 Planung","2 Monitoring","3 Kontrolle","4 Reflexion"]},
  {c:"[[Boekaerts]], 3 Schalen", t:"seq", a:["innen|Strategien","Mitte|Lernprozess steuern","außen|Ziele und Ressourcen"]},
  {c:"[[Landmann & Schmitz]]", t:"set", a:["präaktional|planen","aktional|lernen","postaktional|bewerten"]}]],
 ["Nicht verwechseln",[
  {c:"Selbstregulation<br>↔ Selbstkontrolle", t:"pair", a:["sich nach eigenen<br>Zielen ausrichten","im Konflikt der<br>Versuchung widerstehen"]},
  {c:"Inhibition ↔ Shifting", t:"pair", a:["bremsen","umschalten"]},
  {c:"n-back ↔ stop-signal", t:"pair", a:["Updating","Inhibition"]}]]
];
PAUK[5]=[
 ["Grundlagen",[
  {c:"3 Parameter", t:"set", a:["Richtung|wohin?","Intensität|wie stark?","Dauer|wie lange?"]},
  {c:"[[Viteles]]", a:"Leistung = Motivation **×** Fähigkeit − Einschränkungen"},
  {c:"[[Maslow]], 5 Stufen", t:"stair", a:["Körper|Nahrung, Wasser","Sicherheit|Ordnung, Schutz","Zugehörigkeit|Liebe","Selbstwert|Erfolg, Achtung","Selbstverwirklichung|eigenes Potenzial"]},
  {c:"[[Adams]], Equity", a:"Aufwand und Ertrag im Vergleich: ungleich → Spannung"}]],
 ["Erwartung, Wert",[
  {c:"[[Atkinson]]", k:1, a:"**mittelschwere** Aufgaben motivieren am meisten"},
  {c:"[[Vroom]]", a:"dazu Instrumentalität: Führt mein Verhalten zum Ziel?"},
  {c:"[[Eccles]], 4 Werte", t:"set", a:["Interesse|macht Spaß","Wichtigkeit|für mich","Nutzen|für später","Kosten|Aufwand"]}]],
 ["Selbstbestimmung",[
  {c:"[[Deci & Ryan]]", t:"set", a:["Autonomie|selbst handeln","Kompetenz|es können","Eingebundenheit|dazugehören"]},
  {c:"Kontinuum, 6 Stufen", t:"seq", a:["Amotivation|kein Wert","external|Belohnung, Strafe","introjiziert|„ich sollte“","identifiziert|„es ist wichtig“","integriert|„es passt zu mir“","intrinsisch|Freude an der Tätigkeit"], h:"Ab Stufe 4 selbstbestimmt."}]],
 ["Attribution",[
  {c:"[[Weiner]], 3 Dimensionen", t:"set", a:["Ort|internal, external","Stabilität|stabil, variabel","Kontrolle|ja, nein"]},
  {c:"Loben", k:1, a:"**Anstrengung** loben, nicht Begabung"},
  {c:"Self-Handicapping", a:"sich vorher selbst behindern, um den Selbstwert zu schützen"}]],
 ["Nicht verwechseln",[
  {c:"intrinsisch<br>↔ extrinsisch", k:1, t:"pair", a:["Tätigkeit selbst","Ergebnis danach"]},
  {c:"Push ↔ Pull", t:"pair", a:["innerer Antrieb","äußerer Anreiz"]},
  {c:"[[Dweck]] Aufgabe ↔ Ego", t:"pair", a:["Können entwickeln","Können zeigen"]}]]
];
PAUK[4]=[
 ["Grundlagen",[
  {c:"Emotion", a:"Reaktion auf einen Reiz, drängt zum **Handeln**"},
  {c:"3 Ebenen", t:"set", a:["Körper|Mimik, Herzschlag","Verhalten|Handlungsdrang","Kognition|Erleben, Bewertung"]}]],
 ["Ordnen",[
  {c:"[[Ekman]], 6 Basisemotionen", t:"list", a:["Freude","Trauer","Wut","Furcht","Ekel","Überraschung"]},
  {c:"Basisemotion, 5 Kriterien", a:"universell in Auslöser, Ausdruck und Körper; auch bei Primaten; rasch, kurz, unwillkürlich"},
  {c:"[[Russell]], Circumplex", k:1, t:"set", a:["Valenz|negativ bis positiv","Arousal|niedrig bis hoch"]},
  {c:"Emotionen verorten", k:1, t:"tab", a:["Angst, Wut|negativ|hoch","Freude|positiv|hoch","Trauer|negativ|niedrig","Ruhe|positiv|niedrig"]}]],
 ["Entstehung",[
  {c:"3 Theorien", t:"tab", a:["James-Lange|Körper → Emotion","Schachter & Singer|Erregung + Bewertung → Emotion","Tomkins|Mimik → Emotion (Bleistiftstudie)"], h:"„Ich habe Angst, weil ich zittere.“"}]],
 ["Regulation",[
  {c:"4 Ansatzpunkte", t:"set", a:["Erleben|Angst, Wut","Gedanken|Bewertung","Körper|Herzrasen","Verhalten|Vermeidung"]},
  {c:"Prüfungsangst", k:1, t:"tab", a:["Valenz|umdeuten: Chance statt Bedrohung","Arousal|langsam ausatmen, Muskeln entspannen"]},
  {c:"Entwicklung, 3 Muster", t:"seq", a:["außen → innen|erst Bezugsperson, dann selbst","tun → denken|erst weggehen, dann umdeuten","angemessener|Kontrollierbares erkennen"]}]],
 ["Nicht verwechseln",[
  {c:"Emotion ↔ Stimmung", t:"pair", a:["Auslöser, stark, kurz","diffus, schwach, lang"]},
  {c:"Seeking ↔ Avoidance", t:"pair", a:["Angenehmes suchen","Unangenehmes meiden"]},
  {c:"Sympath. ↔ Parasymp.", t:"pair", a:["aktiviert","beruhigt"]}]]
];
PAUK[8]=[
 ["IQ",[
  {c:"[[Binet]]", a:"**mentales Alter**: Aufgaben je Altersstufe"},
  {c:"[[Stern]]", a:"IQ = Intelligenzalter / Lebensalter × 100"},
  {c:"[[Wechsler]]", a:"Vergleich mit der Gruppe: Mittelwert **100**, SD **15**"}]],
 ["Modelle",[
  {c:"Wer sagt was?", t:"tab", a:["Spearman|ein g-Faktor, dazu spezifische Faktoren","Thurstone|7 unabhängige Primärfaktoren","Cattell|fluide und kristallin","Jäger|4 Operationen × 3 Inhalte","Carroll|3 Schichten: g, 8 breite, 69 spezifische","Sternberg|Kontext, Erfahrung, Verarbeitung","Gardner|9 unabhängige Intelligenzen"]},
  {c:"[[Thurstone]], 7 Faktoren", t:"list", a:["Raum","Gedächtnis","Schlussfolgern","Auffassungstempo","Rechnen","Sprachverständnis","Wortflüssigkeit"]},
  {c:"[[Cattell]], Investment", k:1, a:"Fluide wird **investiert**, daraus wächst Wissen"}]],
 ["Anlage, Umwelt",[
  {c:"Erblich", a:"50 % der **Unterschiede** zwischen Personen"},
  {c:"[[Gottesman]]", a:"Gene geben den Bereich vor, die Umwelt den Wert darin"},
  {c:"[[Plomin]], mit dem Alter", k:1, t:"dir", a:["↑ Einfluss der Anlage","↓ Einfluss der geteilten Umwelt"]},
  {c:"3 Interaktionen", t:"tab", a:["passiv|Eltern geben Gene und Umwelt","evokativ|Kind löst Reaktionen aus","aktiv|sucht sich Umwelt selbst, nimmt zu *"]},
  {c:"Umwelt", a:"Zuwendung und Anregung helfen, Risiken **addieren** sich"}]],
 ["Testen",[
  {c:"Bildungsunabhängig", k:1, a:"**sprachfrei**, fluide: Matrizen, Reihen (CFT, Raven)"},
  {c:"Grenzen", a:"ungenau an den Rändern, Messfehler → Konfidenzintervall"}]],
 ["Nicht verwechseln",[
  {c:"fluide ↔ kristallin", t:"pair", a:["angeboren, sinkt später","erworben, bleibt stabil"]},
  {c:"Status- ↔ Lerntest", t:"pair", a:["aktueller Stand","mit Feedback und Hilfe"]},
  {c:"Jäger ↔ Carroll", t:"pair", a:["Operation × Inhalt","Schichten, g ganz oben"]}]]
];
PAUK[16]=[
 ["Grundlagen",[
  {c:"Rohwert", a:"sagt allein nichts, braucht eine **Normstichprobe**"},
  {c:"2 Kennwerte", t:"set", a:["Mittelwert μ|Mitte","Standardabweichung σ|Streuung"]}]],
 ["Formeln",[
  {c:"z-Wert", k:1, a:"**z = (x − μ) / σ**"},
  {c:"IQ", k:1, a:"**IQ = 100 + 15 · z**"},
  {c:"T-Wert, C-Wert", t:"set", a:["T = 50 + 10 · z","C = 5 + 2 · z"]},
  {c:"Prozentrang", k:1, a:"**PR = cumf / N · 100**"}]],
 ["Rechenwege",[
  {c:"IQ berechnen", k:1, t:"seq", a:["ablesen|x = 500, μ = 460, σ = 50","z-Wert|40 / 50 = 0,8","IQ|100 + 15 · 0,8 = 112"]},
  {c:"PR berechnen", k:1, t:"seq", a:["sortieren|alle Werte nach Größe","zählen|cumf: Werte bis einschließlich x","teilen|9 / 12 · 100 = 75"]}]],
 ["Einordnen",[
  {c:"IQ, 5 Bereiche", t:"tab", a:["unter 70|2,27 %|weit unterdurchschnittlich","70 bis 85|13,59 %|unterdurchschnittlich","85 bis 115|68,26 %|durchschnittlich","115 bis 130|13,59 %|überdurchschnittlich","über 130|2,27 %|weit überdurchschnittlich"]},
  {c:"Umrechnen", t:"tab", a:["z = −2|IQ 70, T 30|PR 2,3","z = −1|IQ 85, T 40|PR 15,9","z = 0|IQ 100, T 50|PR 50","z = +1|IQ 115, T 60|PR 84,1","z = +2|IQ 130, T 70|PR 97,7"]}]],
 ["Probleme",[
  {c:"Am oberen Rand, 3", t:"tab", a:["Deckeneffekt|Test zu leicht, unterscheidet nicht mehr","Messfehler|größer, weil wenige Aufgaben","Flynn-Effekt|alte Normen überschätzen"]}]],
 ["Nicht verwechseln",[
  {c:"z-Wert ↔ Prozentrang", t:"pair", a:["Abstand zum Mittelwert","Anteil gleich gut<br>oder schlechter"]},
  {c:"PR 75 ↔ PR 25", t:"pair", a:["25 % sind besser","75 % sind besser"]},
  {c:"Rohwert ↔ Standardwert", t:"pair", a:["nur im selben Test","über Tests vergleichbar"]}]]
];
