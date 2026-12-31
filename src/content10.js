/* ================= Kapitel 8: Intelligenz (Klausurteil 3, Diagnostik) =================
   Grundlage: Folien Sitzung 10 WiSe 26/27 (Folien 3–31). Heine führt die Sitzung unter „Ψ-Diagnostik“, und in der Klausur 24/25
   stand Intelligenz in Teil 3 (Aufgabe 2); deshalb gehört das Kapitel zu Teil 3.
   Klausur WiSe 22/23: Aufgabe 3 (Testfairness) und 4 (Anlage und Umwelt nach Plomin). IQ-Formeln und Normalverteilung: Kapitel 16.
   Lehrbuch Urhahne/Dresel/Fischer (2019) Kap. 9 nur als lit. Deutungen von Bild- und Grafikfolien sind als Ergänzung markiert. */
LESSONS[8]=[
{id:"8-1", t:"Was Intelligenz ist und warum sie zählt", html:`
<p>Nach 100 Jahren systematischer Forschung gibt es <b>keine allgemeingültige Definition</b>. Heine stellt drei Versuche nebeneinander:</p>
<table class="kvq"><tr><th>Boring (Experimentalpsychologe)</th><td>Intelligenz ist das, was ein <b>Intelligenztest misst</b></td></tr>
<tr><th>Piaget (Entwicklungspsychologe)</th><td>Intelligenz ist <b>adaptives Denken und Handeln</b></td></tr>
<tr><th>Sternberg (Pädagogischer Psychologe)</th><td>mentale Fähigkeiten, um sich an die <b>Umwelt anzupassen</b>, sie <b>auszuwählen</b> und zu <b>formen</b></td></tr></table>
<p><b>Warum relevant?</b> Intelligenz ist ein guter <b>Prädiktor</b> dafür, wie gut diese Anpassung gelingt. Der IQ korreliert mit:</p>
<table class="kvq"><tr><th>Schulerfolg allgemein</th><td class="nw">r ≈ .40</td></tr>
<tr><th>Erfolg bei Leistungstests</th><td class="nw">r ≈ .50</td></tr>
<tr><th>Performanz im Job</th><td class="nw">r ≈ .50</td></tr>
<tr><th class="nw">Einkommen</th><td>unabhängig vom <b>Ausbildungsniveau</b></td></tr></table>
<div class="ergbox"><b>IQ und Wochenlohn</b><p><span class="erg">Ergänzung</span> Das Balkendiagramm zeigt den Wochenlohn nach IQ-Fünftel für drei Abschlüsse. In <b>jeder</b> Abschlussgruppe verdienen Personen mit höherem IQ mehr. Das ist mit „unabhängig vom Ausbildungsniveau“ gemeint.</p></div>
<p class="small muted">Folien 5–6 (Sitzung 10)</p>`,
check:[
 {q:"Wie definiert Piaget Intelligenz?", o:["Als das, was ein Intelligenztest misst","Als adaptives Denken und Handeln","Als Anpassen, Auswählen und Formen der Umwelt","Als Erfolg in Schule und Beruf"], a:1, ex:"Piaget, Entwicklungspsychologe: adaptives Denken und Handeln.", w:["Das ist Borings Definition.",null,"Das ist die Definition von Sternberg.","Damit hängt der IQ zusammen, es ist aber keine Definition."]},
 {q:"Wie hoch korreliert der IQ laut Folie mit dem allgemeinen Schulerfolg?", o:["r ≈ .10","r ≈ .90","r ≈ .70","r ≈ .40"], a:3, ex:"Schulerfolg ≈ .40, Leistungstests und Job-Performanz ≈ .50.", w:["Das wäre fast kein Zusammenhang.","So hoch ist der Zusammenhang nicht; andere Faktoren zählen auch.","Zu hoch; auch Leistungstests liegen nur bei etwa .50.",null]}
]},
{id:"8-2", t:"Von Binet bis Wechsler", html:`
<p><b>Alfred Binet</b> gilt als Urvater der psychometrischen Intelligenzmessung. 1904 beauftragte ihn das französische Bildungsministerium mit einem Test, der Kinder mit <b>spezifischem (schulischem) Förderbedarf</b> findet. Daraus wurde der <b>Stanford-Binet-Test</b> (heute SB5, letzte Normierung 2000).</p>
<p><b>Revolutionär: das „mentale Alter“</b></p>
<ul><li>Je Altersstufe gibt es ein Set typischerweise lösbarer Aufgaben.</li>
<li><b>Intelligenzgrundalter</b>: das Level, auf dem das Kind <b>alle</b> Aufgaben löst.</li>
<li>Dazu kommen <b>Monatsanteile</b> für gelöste Aufgaben auf höheren Alterslevels.</li></ul>
<p>Damit wurde Intelligenz erstmals mit einem <b>Entwicklungskonzept</b> operationalisiert.</p>
<table class="kvq"><tr><th>Klassischer IQ (Stern, 1912)</th><td>Intelligenzalter / Lebensalter × 100</td></tr>
<tr><th>Abweichungs-IQ (Wechsler, 1939)</th><td><b>keine altersspezifischen Aufgaben</b>, sondern Items für alle Altersgruppen mit breitem Schwierigkeitsbereich; beschreibt die Person im Verhältnis zu einer <b>repräsentativen Gruppe</b></td></tr></table>
<p>Unabhängig von der Bezugsgruppe wird deren Mittelwert immer auf <b>IQ 100</b> festgelegt (SD = 15). In der Standardverteilung liegen <b>68,3 %</b> innerhalb von μ ± 1σ, <b>95,4 %</b> innerhalb von μ ± 2σ und <b>99,7 %</b> innerhalb von μ ± 3σ.</p>
<div class="merk"><b>Zum Rechnen</b>z-Wert, IQ und Prozentrang übst du im Kapitel „Normwerte und Standardisierung“. Dort steht 68,26 % statt 68,3 %; das ist derselbe Wert, nur anders gerundet.</div>
<p class="small muted">Folien 7–9 (Sitzung 10)</p>`,
check:[
 {q:"Was war an Binets Test revolutionär?", o:["Der Vergleich mit einer repräsentativen Gruppe","Das Konzept des mentalen Alters","Der auf 100 festgelegte Mittelwert","Dieselben Aufgaben für alle Altersgruppen"], a:1, ex:"Mentales Alter: Intelligenz wird über typische Leistungen je Altersstufe erfasst.", w:["Das ist Wechslers Abweichungs-IQ.",null,"Auch das gehört zum Abweichungs-IQ (Wechsler, 1939).","Binet nutzte altersspezifische Aufgaben."]},
 {q:"Was bestimmt das Intelligenzgrundalter eines Kindes?", o:["Das höchste Level mit mindestens einer gelösten Aufgabe","Der Mittelwert aller gelösten Aufgaben","Das Level, auf dem es alle Aufgaben löst","Das Lebensalter geteilt durch 100"], a:2, ex:"Alle Aufgaben des Levels richtig; Aufgaben darüber geben Monatsanteile dazu.", w:["Einzelne gelöste Aufgaben höherer Level zählen nur als Monatsanteile.","Es geht um Altersstufen, nicht um einen Durchschnitt.",null,"Das ist keine der Formeln; bei Stern wird durch das Lebensalter geteilt."]},
 {q:"Was kennzeichnet den Abweichungs-IQ nach Wechsler?", o:["Items für alle Altersgruppen und Vergleich mit einer Bezugsgruppe","Eigene Aufgaben je Altersstufe und Berechnung aus dem Intelligenzalter, also ein Quotient","Ein Mittelwert, der je nach Bezugsgruppe wechselt","Ein Verzicht auf Normstichproben"], a:0, ex:"Breites Schwierigkeitsspektrum, Mittelwert immer 100, SD 15.", w:[null,"Das beschreibt Binet und Stern.","Der Mittelwert ist immer auf 100 festgelegt.","Gerade die repräsentative Gruppe ist der Maßstab."]}
]},
{id:"8-3", t:"Eine Intelligenz oder viele? Spearman und Thurstone", html:`
<p><b>Die Grundfrage</b> seit über 100 Jahren: Ist Intelligenz eine <b>einheitliche Eigenschaft</b> oder ein <b>Set unterschiedlicher Komponenten</b>?</p>
<p><b>Spearman (1904), Generalfaktorenmodell:</b> Es gibt ein <b>allgemeines und angeborenes Intelligenzniveau</b>, den <b>g-Faktor</b>. Problem: Testaufgaben korrelieren nicht perfekt. Deshalb stehen neben g voneinander unabhängige <b>bereichs- bzw. aufgabenspezifische Faktoren</b> (s), die Leistungen in mathematischen, verbalen oder räumlichen Aufgaben mitbestimmen.</p>
<p><b>Thurstone (1938), sieben Primärfaktoren:</b> Aus Korrelationen zwischen Teilaufgaben (nach Extraktion des g-Anteils) schließt er auf <b>unabhängige primäre Fähigkeiten</b>:</p>
<ol><li>räumlich-visuelle Verarbeitungskapazität (space)</li><li>Gedächtnis (memory)</li><li>schlussfolgerndes Denken (reasoning)</li><li>Auffassungsgeschwindigkeit (perceptual speed)</li><li>Rechenfähigkeit (numbers)</li><li>Sprachverständnis (verbal comprehension)</li><li>Wortflüssigkeit (word fluency)</li></ol>
{{fig:gfaktor}}
<div class="merk"><b>Kritik im Spiegel</b>Spearman: Die Aufgaben korrelieren zu <b>wenig</b> für einen einzigen Faktor. Thurstone: Die Primärfaktoren korrelieren zu <b>hoch</b>, um wirklich unabhängig zu sein.</div>
<p class="small muted">Folien 10–11 (Sitzung 10)</p>`,
check:[
 {q:"Was versteht Spearman unter dem g-Faktor?", o:["Das gesammelte Wissen einer Person","Das allgemeine, angeborene Intelligenzniveau","Die Fähigkeit in einem einzelnen Aufgabenbereich wie Rechnen","Den Mittelwert aus sieben Primärfaktoren"], a:1, ex:"g wirkt bei allen Aufgaben, daneben stehen spezifische Faktoren s.", w:["g ist für Spearman angeboren. Wissen wird erworben.",null,"Das sind die spezifischen Faktoren s.","Die Primärfaktoren stammen von Thurstone."]},
 {q:"Welches Problem hat Thurstones Modell laut Folie?", o:["Die Primärfaktoren korrelieren hoch miteinander","Es kennt keinen Faktor für sprachliche Leistungen","Die Testaufgaben korrelieren gar nicht miteinander","Es lässt sich nur bei Kindern anwenden"], a:0, ex:"Hohe Korrelation zwischen den Primärfaktoren widerspricht ihrer Unabhängigkeit.", w:[null,"Sprachverständnis und Wortflüssigkeit sind enthalten.","Nicht perfekte Korrelation ist das Problem bei Spearman.","Davon ist auf der Folie keine Rede."]}
]},
{id:"8-4", t:"Fluide und kristalline Intelligenz", html:`
<p><b>Cattell (1957)</b> unterscheidet zwei Komponenten allgemeiner Intelligenz:</p>
<table class="kvq"><tr><th></th><th><b>fluide (gf)</b></th><th><b>kristallin (gc)</b></th></tr>
<tr><th class="nw">Was</th><td>generelle Denkfähigkeit, Verarbeitungsgeschwindigkeit, Problemlösen, Schlussfolgern</td><td>erworbenes Wissen, Wortschatz, gesammelte Erfahrungen</td></tr>
<tr><th class="nw">Herkunft</th><td><b>angeboren</b></td><td><b>erworben</b></td></tr>
<tr><th class="nw">Verlauf</th><td>Maximum im <b>frühen Erwachsenenalter</b>, dann sinkend</td><td><b>stabil</b> über das Erwachsenenalter, eher steigend</td></tr>
<tr><th class="nw">Aufgabe</th><td>Matrizen ergänzen</td><td>verbale Analogien</td></tr></table>
<p><b>Beide sind nicht unabhängig.</b> Die <b>Theory of Cognitive Investment</b> (Cattell, 1971; Ackerman, 1996) erklärt warum: Fluide Fähigkeit wird in Lernen <b>investiert</b>, daraus wächst kristallines Wissen.</p>
{{fig:gfgc}}
<div class="merk"><b>So stand es in der Klausur WiSe 24/25</b><p class="mi">„Nach Cattell (1971) ist die Entwicklung der kristallinen Intelligenz unabhängig von der fluiden Intelligenz.“ → falsch.</p></div>
<div class="ergbox"><b>Berufswissen steigt am längsten</b><p><span class="erg">Ergänzung</span> Die Folie zeigt zusätzlich berufliches Wissen und Hobbywissen, die noch später ansteigen. Dass gf bei älteren Menschen sinkt, wird also zum Teil durch Wissen ausgeglichen.</p></div>
<p class="small muted">Folien 12–14 (Sitzung 10)</p>`,
check:[
 {q:"Welche Aufgabe erfasst vor allem fluide Intelligenz?", o:["Eine Matrize mit Figuren ergänzen","Die Bedeutung eines Fremdworts erklären","Die Hauptstadt eines Landes nennen","Ein Sprichwort deuten"], a:0, ex:"Matrizen verlangen Schlussfolgern ohne Vorwissen.", w:[null,"Wortschatz ist kristallin.","Weltwissen ist kristallin.","Sprichwörter setzen erworbene Erfahrung voraus."]},
 {q:"Was besagt die Theory of Cognitive Investment?", o:["Kristalline Intelligenz ist angeboren und bestimmt die fluide","Beide Komponenten entwickeln sich völlig unabhängig voneinander","Fluide Fähigkeit fließt in den Wissenserwerb ein","Beide erreichen ihr Maximum im frühen Erwachsenenalter"], a:2, ex:"gf wird investiert, gc entsteht. Deshalb sind beide nicht unabhängig.", w:["Vertauscht: gf gilt als angeboren, gc als erworben.","Genau das bestreitet die Theorie (Klausur 24/25: falsch).",null,"Das gilt nur für die fluide Intelligenz."]}
]},
{id:"8-5", t:"Struktur und Hierarchie: Jäger und Carroll", html:`
<p><b>Berliner Intelligenzstrukturmodell (Jäger, 1982):</b> Allgemeine Intelligenz setzt sich aus <b>sieben Fähigkeitsbereichen</b> zusammen, geordnet nach zwei Gesichtspunkten.</p>
<table class="kvq"><tr><th class="nw">4 Operationen</th><td>Bearbeitungsgeschwindigkeit (B), Gedächtnis (G), Einfallsreichtum (E), Verarbeitungskapazität (K)</td></tr>
<tr><th class="nw">3 Inhalte</th><td>figural-bildhaft (F), verbal (V), numerisch (N)</td></tr></table>
{{fig:jaeger}}
<p>Jede Leistung liegt im <b>Kreuzungspunkt</b> einer Operation mit einem Inhalt:</p>
<ul><li><b>verbale Verarbeitungskapazität</b> → verbale Analogien</li><li><b>numerische Gedächtnisleistung</b> → Zahlenlisten reproduzieren</li></ul>
<p>Auf dem Modell baut der <b>Berliner Intelligenzstrukturtest</b> (BIS, Jäger et al., 1997) auf.</p>
<p><b>Three-Stratum-Theory (Carroll, 1993):</b> Moderne <b>hierarchische Modelle</b> verbinden die Ansätze.</p>
<table class="kvq"><tr><th class="nw">Schicht 1</th><td><b>allgemeine Intelligenz</b> („g“)</td></tr>
<tr><th class="nw">Schicht 2</th><td><b>8 breite Intelligenzfaktoren</b>, z. B. fluide und kristalline Intelligenz, Gedächtnis, Verarbeitungsgeschwindigkeit</td></tr>
<tr><th class="nw">Schicht 3</th><td><b>69 spezifische Einzelfähigkeiten</b></td></tr></table>
{{fig:strata}}
<div class="litbox"><b>Zählung im Lehrbuch</b><p><span class="lit">Lehrbuch</span> Urhahne/Dresel/Fischer zählen andersherum: Dort sind die etwa 70 engen Faktoren die erste und g die dritte Schicht. Für die Klausur gilt Heines Zählung von oben.</p></div>
<p class="small muted">Folien 15–16, 31 (Sitzung 10)</p>`,
check:[
 {q:"Welche Operation gehört zum Berliner Modell?", o:["Verbales Denken","Numerisches Denken","Figural-bildhaftes Denken","Einfallsreichtum"], a:3, ex:"Operationen: Bearbeitungsgeschwindigkeit, Gedächtnis, Einfallsreichtum, Verarbeitungskapazität.", w:["Verbal ist ein Inhalt.","Numerisch ist ein Inhalt.","Figural-bildhaft ist ein Inhalt.",null]},
 {q:"Was steht bei Carroll in der Darstellung der Folie auf Schicht 2?", o:["Die allgemeine Intelligenz g","69 spezifische Einzelfähigkeiten","Acht breite Intelligenzfaktoren","Die sieben Primärfaktoren nach Thurstone"], a:2, ex:"Schicht 1: g; Schicht 2: 8 breite Faktoren; Schicht 3: 69 Einzelfähigkeiten.", w:["g steht auf Schicht 1.","Das ist Schicht 3.",null,"Thurstone hat ein eigenes, älteres Modell."]}
]},
{id:"8-6", t:"Alternative Modelle: Sternberg und Gardner", html:`
<p><b>Klassische Theorien</b> haben engere Fähigkeiten im Fokus (logisch, sprachlich, numerisch). <b>Alternative Ansätze</b> gehen von einem <b>breiteren Spektrum</b> an Domänen (Gardner) oder von der <b>Interaktion mit der Umwelt</b> (Sternberg) aus.</p>
<p><b>Sternberg (1999), triarchisches Modell</b> der Fähigkeiten für eine <b>erfolgreiche Lebensbewältigung</b>:</p>
<table class="kvq"><tr><th>Kontextbezogene Anwendungskomponente</th><td>sich an Situationen anpassen, Umwelten auswählen und formen</td></tr>
<tr><th>Erfahrungskomponente</th><td>Umgang mit Neuem, Automatisierung</td></tr>
<tr><th>Informationsverarbeitung</th><td>Wissenserwerb, Strategien, Metakognition</td></tr></table>
<p><b>Gardner (1983), multiple Intelligenzen:</b> weiter gefasst und <b>voneinander unabhängig</b>:</p>
<ol><li>sprachlich-linguistisch</li><li>logisch-mathematisch</li><li>bildlich-räumlich</li><li>musikalisch-rhythmisch</li><li>körperlich-kinästhetisch („so far, so good“)</li><li>naturalistisch</li><li>interpersonal (soziale Intelligenz)</li><li>intrapersonell</li><li>existenziell</li></ol>
<div class="ergbox"><b>Kritik an Gardner</b><p><span class="erg">Ergänzung</span> Lernziel der Sitzung ist, die <b>Probleme</b> alternativer Modelle zu erläutern. Auf der Folie steht dazu nur ein Emoji mit explodierendem Kopf, die Erklärung kam wohl mündlich. Naheliegende Punkte: Die behauptete Unabhängigkeit widerspricht den Korrelationen zwischen kognitiven Leistungen, viele Bereiche sind eher Begabungen oder Persönlichkeitsmerkmale, und es fehlen etablierte Tests. Der Begriff Intelligenz verliert so an Trennschärfe.</p></div>
<p class="small muted">Folien 17–19 (Sitzung 10)</p>`,
check:[
 {q:"Wodurch unterscheidet sich Gardners Modell von Spearmans?", o:["Gardner nimmt unabhängige Intelligenzen an","Gardner geht von einem angeborenen Generalfaktor aus, Spearman nicht","Gardner beschränkt sich auf logische und sprachliche Fähigkeiten","Gardner misst Intelligenz über das mentale Alter"], a:0, ex:"Multiple Intelligenzen: weiter gefasst und unabhängig voneinander.", w:[null,"Vertauscht: Der g-Faktor stammt von Spearman.","Das ist der engere Fokus der klassischen Theorien.","Das mentale Alter stammt von Binet."]},
 {q:"Welche Komponente gehört zu Sternbergs triarchischem Modell?", o:["Die naturalistische Komponente","Die kristalline Komponente","Die Erfahrungskomponente","Die Schnelligkeitskomponente"], a:2, ex:"Kontextbezogene Anwendung, Erfahrung und Informationsverarbeitung.", w:["Naturalistisch ist eine von Gardners Intelligenzen.","Kristallin stammt von Cattell.",null,"Bearbeitungsgeschwindigkeit steht im Berliner Modell."]}
]},
{id:"8-7", t:"Anlage und Umwelt: Plomin und Gottesman", html:`
<p><b>Fakten:</b> Intelligenz ist eine der <b>stabilsten Personeneigenschaften</b>. Ab dem Schulalter bis ins hohe Erwachsenenalter ändert sich der IQ kaum. Zwillings- und Adoptionsstudien zeigen: Etwa <b>50 % der IQ-Variation zwischen Personen</b> sind <b>hereditär</b> (erblich).</p>
<div class="merk"><b>Vorsicht, Falle</b>50 % der <b>Unterschiede zwischen Personen</b> sind erblich, nicht „50 % der Intelligenz eines Menschen“.</div>
<p><b>Gottesman (1963), Range-of-Reaction-Prinzip:</b> Der <b>Genotyp</b> legt Merkmale nicht rigide fest. Er bestimmt einen <b>Bereich möglicher Erscheinungsformen</b>, innerhalb dessen sich der <b>Phänotyp</b> in Interaktion mit der Umwelt entwickelt.</p>
<p><b>Plomin et al. (2008):</b> Adoptierte Kinder ähneln mit zunehmendem Alter ihren <b>biologischen Eltern</b> immer mehr. Der Einfluss der <b>Anlage steigt</b>, der Einfluss der <b>geteilten Umwelt sinkt</b>.</p>
{{fig:plomin}}
<p><b>Warum? Plomin (1997)</b> unterscheidet drei Typen der <b>Genotyp-Umwelt-Interaktion</b>:</p>
<table class="kvq"><tr><th class="nw">passiv</th><td>Kinder, die von ihren biologischen Eltern erzogen werden, erfahren deren Umwelt</td></tr>
<tr><th class="nw">evokativ</th><td>Die genetische Ausstattung beeinflusst die Umwelt <b>über das Verhalten</b> des Kindes</td></tr>
<tr><th class="nw">aktiv</th><td>Die genetische Ausstattung beeinflusst, <b>welche Umwelt</b> sich das Individuum aussucht</td></tr></table>
{{fig:interakt}}
<p>Der Einfluss der <b>aktiven</b> Interaktion <b>steigt im Laufe des Lebens</b>, weil das Individuum seine genetische Ausstattung zunehmend „ausleben“ kann.</p>
<div class="merk"><b>So stand es in den Klausuren</b><p class="mi">WiSe 22/23 (6 Punkte): zwei Kurven nach Plomin beschriften und den Verlauf erklären. WiSe 24/25: „Die Bedeutung aktiver Gen-Umwelt-Interaktion … nimmt im Laufe des Lebens stetig ab.“ → falsch.</p></div>
<div class="ergbox"><b>Verlauf der drei Typen und Reaktionsbereiche</b><p><span class="erg">Ergänzung</span> Grafiken: <b>Passive</b> Interaktion nimmt mit dem Alter ab, <b>evokative</b> bleibt gleich, <b>aktive</b> nimmt zu. Bei Gottesman haben Freddie, Tony und Juan verschiedene Reaktionsbereiche; in anregender Umwelt gehen ihre IQ-Werte am weitesten auseinander, und derselbe IQ kann aus verschiedenen Genotypen entstehen. Die Tabelle auf Folie 20 zeigt: Je älter ein Kind bei der ersten Messung, desto höher die Korrelation mit dem IQ mit 18 (4 Jahre: .42, 8 Jahre: .70, 12 Jahre: .76).</p></div>
<p class="small muted">Folien 20–23 (Sitzung 10)</p>`,
check:[
 {q:"Wie verändern sich die Einflüsse auf die Intelligenz nach Plomin et al. (2008)?", o:["Anlage sinkt, geteilte Umwelt steigt","Anlage steigt, geteilte Umwelt sinkt","Beide Einflüsse steigen im Laufe des Lebens gleich stark","Beide bleiben ab dem Schulalter gleich"], a:1, ex:"Adoptierte Kinder ähneln mit dem Alter zunehmend den biologischen Eltern.", w:["Genau vertauscht.",null,"Der Einfluss geteilter Umwelt geht im Erwachsenenalter gegen null.","Der IQ ist stabil, die Einflussanteile verschieben sich aber."]},
 {q:"Ein lebhaftes Baby wird häufiger angesprochen als ein ruhiges. Welche Interaktion ist das?", o:["Passive Interaktion","Aktive Interaktion","Evokative Interaktion","Keine, das ist reine Umwelt"], a:2, ex:"Das Verhalten des Kindes ruft bestimmte Reaktionen der Umwelt hervor.", w:["Passiv: Das Kind erfährt die Umwelt, die die biologischen Eltern schaffen.","Aktiv: Das Individuum sucht sich selbst eine Umwelt aus.",null,"Der Auslöser ist das genetisch mitbedingte Verhalten des Kindes."]},
 {q:"Was besagt das Range-of-Reaction-Prinzip?", o:["Der Phänotyp ist durch den Genotyp eindeutig festgelegt","Der Genotyp legt einen Bereich fest, nicht einen Wert","Reaktionszeiten nehmen mit dem Alter zu","Die Umwelt verändert den Genotyp im Lauf der Kindheit"], a:1, ex:"Gottesman (1963): Bereich möglicher Erscheinungsformen, konkret wird er durch die Umwelt.", w:["Gerade nicht: nicht rigide festgelegt.",null,"Reaktion meint hier die Reaktion des Genotyps auf Umwelten.","Die Umwelt formt den Phänotyp, nicht den Genotyp."]}
]},
{id:"8-8", t:"Umwelt, Risiken, Förderung und Geschlecht", html:`
<p><b>Frühkindlicher, v. a. familiärer Kontext</b> (Bradley et al., 2001) beeinflusst die IQ-Entwicklung bis ins Schulalter. Günstig sind:</p>
<ul><li>hohe <b>Responsivität</b> der Erziehungspersonen</li><li>geringe <b>Rigidität</b> des Erziehungsstils</li><li>viel <b>intellektuelle Stimulation</b></li></ul>
<p>Auch <b>institutionalisierte Beschulung</b> „macht Kinder schlauer“, laut Heine „möglichst ohne Ferien ;)“.</p>
<p><b>Risikofaktoren</b> wirken <b>additiv</b> und hängen v. a. mit niedrigem <b>sozio-ökonomischem Status</b> der Eltern zusammen (Sameroff, 1993): Arbeitslosigkeit, niedriges Bildungsniveau, Haushaltsgröße, alleinerziehendes Elternteil, dazu die Persönlichkeit der Erziehungsperson (psychische Erkrankung, negativ-kontrollierend).</p>
<p><b>Intervention:</b> In den USA gibt es seit den 1960ern Frühförderung für sozio-ökonomisch unterprivilegierte Familien. <b>Head-Start</b> (ca. 25 Mio. Kinder) beeinflusst <b>Schulerfolg, Schulabschlüsse, Delinquenz und beruflichen Erfolg</b> von Kindern und Eltern. Ein weiteres Beispiel ist das <b>Carolina Abecedarian Project</b>.</p>
<div class="ergbox"><b>Was die Grafiken zeigen</b><p><span class="erg">Ergänzung</span> Grafiken: Der IQ sinkt von etwa 115 ohne Risikofaktor auf unter 90 bei vier und mehr. Beim Förderprogramm liegen die Mathewerte der geförderten Gruppe bis ins junge Erwachsenenalter über der Kontrollgruppe. Bei der Beschulung springt die Leistung jeweils beim Wechsel in die nächste Klassenstufe.</p></div>
<p><b>Geschlecht:</b></p>
<ul><li>Intelligenztests sind über die <b>Normierung</b> so angelegt, dass sie Geschlechterunterschiede <b>minimieren</b>.</li>
<li><b>Keine Unterschiede bzgl. g</b>; Werte von Jungen/Männern <b>variieren ggf. stärker</b>.</li>
<li>Gefundene Unterschiede gehen primär auf <b>verbale vs. räumlich-visuelle</b> Verarbeitung zurück (Halpern et al., 2007).</li>
<li>Im numerischen Bereich gibt es <b>länderspezifische Unterschiede</b> in beide Richtungen (Lindberg et al., 2010): z. B. Mädchen besser in Russland, Bahrain und Mexiko, Jungen besser in der Schweiz und Holland.</li></ul>
<p class="small muted">Folien 24–27 (Sitzung 10)</p>`,
check:[
 {q:"Wie wirken Risikofaktoren für die Intelligenzentwicklung?", o:["Sie heben sich gegenseitig auf","Nur der stärkste Faktor zählt","Sie wirken nur im Erwachsenenalter","Sie summieren sich"], a:3, ex:"Risikofaktoren wirken additiv: Je mehr, desto niedriger im Mittel der IQ.", w:["Sie verstärken sich in der Summe.","Entscheidend ist die Anzahl.","Untersucht wurden Kinder (4- und 13-Jährige).",null]},
 {q:"Was gilt laut Folie für Geschlechterunterschiede in der Intelligenz?", o:["Männer haben im Mittel einen höheren g-Wert","Bei g gibt es keine Unterschiede","Frauen variieren in ihren IQ-Werten stärker als Männer","Jungen sind in allen Ländern besser in Mathematik"], a:1, ex:"Kein Unterschied bei g, aber in einzelnen Tests.", w:["Keine Unterschiede bzgl. g.",null,"Umgekehrt: Die Werte von Jungen/Männern variieren ggf. stärker.","In Russland, Bahrain oder Mexiko sind Mädchen besser."]},
 {q:"Welches Erziehungsverhalten fördert laut Bradley et al. (2001) die IQ-Entwicklung?", o:["Hohe Responsivität","Hohe Rigidität","Negativ-kontrollierendes Verhalten","Wenig Anregung, damit das Kind selbst sucht"], a:0, ex:"Responsiv, wenig rigide, viel intellektuelle Stimulation.", w:[null,"Ein geringer Grad an Rigidität ist günstig.","Das ist ein Risikofaktor (Sameroff).","Günstig ist ein hoher Grad intellektueller Stimulation."]}
]},
{id:"8-9", t:"Wie man Intelligenz misst", html:`
<p>Etablierte Intelligenztests sind der <b>Goldstandard</b>. Trotzdem gibt es <b>Einschränkungen</b>:</p>
<ul><li>Höchste Genauigkeit im <b>mittleren Bereich</b>; außen <b>Boden- und Deckeneffekte</b>, dort braucht es spezielle Tests.</li>
<li><b>Messfehler</b>, deshalb Angabe von <b>Konfidenzintervallen</b>.</li>
<li>Je nach zugrundeliegender <b>Intelligenzdefinition</b> ggf. unterschiedliches Ergebnis.</li>
<li>Nur <b>Ausschnitte</b> des Spektrums kognitiver Fähigkeiten.</li></ul>
<p><b>Statusdiagnostik vs. Lerntestkonzept:</b> Klassische Tests erfassen den aktuellen Stand. Lerntests nutzen klassische Items, geben aber <b>Feedback und Lernhilfen</b>. Sie sind <b>nur ergänzend</b> gedacht.</p>
<table class="kvq"><tr><th></th><th><b>eine Dimension</b></th><th><b>mehrere Dimensionen</b></th></tr>
<tr><th class="nw">Was</th><td>v. a. <b>fluide Intelligenz</b></td><td>mehrere Bereiche nach mehrdimensionalen Modellen</td></tr>
<tr><th class="nw">Sprache</th><td><b>sprachfrei</b>, bildungsunabhängig</td><td>sprachfrei <b>plus</b> sprachbasiert</td></tr>
<tr><th class="nw">Aufwand</th><td>ökonomisch, gleichförmige Items (Akzeptanz? Motivation?)</td><td>aufwändig, Skalen mit Skalenwerten und <b>g-Score</b></td></tr>
<tr><th class="nw">Aufgaben</th><td>Klassifikation, Reihen fortsetzen, Matrizen</td><td>verbales Verständnis, arithmetische Aufgaben, räumliches Denken</td></tr>
<tr><th class="nw">Tests</th><td>CFT, Raven-Matrizen (CPM, SPM, APM), SON-R</td><td>KFT, HAWIK, AID-2, IST 2000 R, BIS</td></tr></table>
<div class="merk"><b>So stand es in der Klausur WiSe 22/23 (3 Punkte)</b><p class="mi">„Wodurch zeichnen sich diagnostische Zugänge aus, die es ermöglichen, die Intelligenz von Personen bildungsunabhängig zu erheben?“ → sprachfreie Aufgaben zur fluiden Intelligenz, z. B. Matrizen.</p></div>
<div class="ergbox"><b>Konfidenzintervall und Reliabilität</b><p><span class="erg">Ergänzung</span> Die Skizze zu den Konfidenzintervallen zeigt: Je höher die Reliabilität eines Tests (.95 statt .75), desto schmaler das Intervall um den Testwert.</p></div>
<p class="small muted">Folien 28–31 (Sitzung 10)</p>`,
check:[
 {q:"Warum gibt man bei Intelligenztests Konfidenzintervalle an?", o:["Weil sich Intelligenz täglich ändert","Weil jede Messung fehlerbehaftet ist","Weil der Mittelwert je Bezugsgruppe wechselt","Weil sprachfreie Tests keinen Einzelwert liefern"], a:1, ex:"Der wahre Wert liegt mit bestimmter Wahrscheinlichkeit im Intervall um den Testwert.", w:["Intelligenz gilt als sehr stabil.",null,"Der Mittelwert ist immer 100.","Auch sprachfreie Tests liefern einen Wert."]},
 {q:"Welcher Test eignet sich, um Intelligenz möglichst bildungsunabhängig zu erfassen?", o:["Ein Wortschatztest","Ein Test mit verbalen Analogien","Ein Test mit Textaufgaben aus dem Unterricht","Ein Matrizentest"], a:3, ex:"Sprachfrei, fluide Intelligenz: z. B. Raven-Matrizen oder CFT.", w:["Wortschatz ist erworben (kristallin).","Verbale Analogien setzen Sprache voraus.","Das setzt schulisches Wissen voraus.",null]},
 {q:"Was unterscheidet das Lerntestkonzept von reiner Statusdiagnostik?", o:["Es gibt Feedback und Lernhilfen","Es ersetzt die klassischen Intelligenztests vollständig","Es verzichtet auf klassische Test-Items","Es erfasst ausschließlich Vorwissen"], a:0, ex:"Klassische Items, aber mit Feedback und Lernhilfen; nur ergänzend.", w:[null,"Nur ergänzend, etablierte Tests bleiben Goldstandard.","Klassische Items werden verwendet.","Es geht um den Lernzuwachs, nicht um Vorwissen."]}
]}
];

CARDS[8]=[
 {id:"c8-01", f:"Drei Definitionsversuche von Intelligenz", b:"1. Boring: das, was ein Intelligenztest misst\n2. Piaget: adaptives Denken und Handeln\n3. Sternberg: Fähigkeiten, um sich der Umwelt anzupassen, sie auszuwählen und zu formen"},
 {id:"c8-02", f:"Womit korreliert der IQ? Vier Bereiche", b:"1. Schulerfolg: r ≈ .40\n2. Leistungstests: r ≈ .50\n3. Performanz im Job: r ≈ .50\n4. Einkommen: unabhängig vom Ausbildungsniveau"},
 {id:"c8-03", f:"Was war Binets Auftrag von 1904?", b:"Das **französische Bildungsministerium** wollte einen **Test**, der Kinder mit **spezifischem schulischem Förderbedarf identifiziert**. Daraus entstand später der **Stanford-Binet-Test**."},
 {id:"c8-04", f:"Wie bestimmte Binet das mentale Alter (Intelligenzgrundalter)?", b:"Das **Grundalter** ist das Level, auf dem **alle Aufgaben gelöst** werden. Dazu kommen **Monatsanteile** für gelöste Aufgaben höherer Level.\nBeispiel: Ein Kind löst alles für 8-Jährige und einen Teil für 9-Jährige: 8 Jahre plus einige Monate."},
 {id:"c8-05", f:"Klassischer IQ und Abweichungs-IQ", b:"Klassisch, Stern (1912): Intelligenzalter / Lebensalter × 100\nAbweichung, Wechsler (1939): Position im Verhältnis zu einer repräsentativen Gruppe, Mittelwert 100, SD 15"},
 {id:"c8-06", f:"Welche Aufgaben nutzt Wechsler im Unterschied zu Binet?", b:"Binet: altersspezifische Aufgaben\nWechsler: Items für alle Altersgruppen mit breitem Schwierigkeitsbereich"},
 {id:"c8-07", f:"IQ-Verteilung: Anteile in ±1, ±2 und ±3 Standardabweichungen", b:"1. μ ± 1σ (85–115): 68,3 %\n2. μ ± 2σ (70–130): 95,4 %\n3. μ ± 3σ (55–145): 99,7 %"},
 {id:"c8-08", f:"Was ist die Grundfrage psychometrischer Intelligenzkonzepte?", b:"Ist Intelligenz eine **einheitliche Eigenschaft** oder ein **Set unterschiedlicher Komponenten**?"},
 {id:"c8-09", f:"Spearman (1904), Generalfaktorenmodell: Was sind g und s?", b:"g: allgemeines, angeborenes Intelligenzniveau\ns: unabhängige bereichs- bzw. aufgabenspezifische Faktoren\nMerke: s braucht es, weil Testaufgaben nicht perfekt korrelieren."},
 {id:"c8-10", f:"Thurstone (1938): sieben Primärfaktoren", b:"1. räumlich-visuelle Verarbeitung\n2. Gedächtnis\n3. schlussfolgerndes Denken\n4. Auffassungsgeschwindigkeit\n5. Rechenfähigkeit\n6. Sprachverständnis\n7. Wortflüssigkeit"},
 {id:"c8-11", f:"Was ist das Problem an Thurstones Modell?", b:"Die Primärfaktoren **korrelieren hoch miteinander**, sind also **nicht so unabhängig** wie angenommen.\nBeispiel: Wer gut schlussfolgert, rechnet meist auch gut."},
 {id:"c8-12", f:"Was ist fluide Intelligenz (gf)?", b:"Die **generelle Denkfähigkeit**: Verarbeitungsgeschwindigkeit, Problemlösen, Schlussfolgern. Sie ist **angeboren**, erreicht ihr **Maximum im frühen Erwachsenenalter** und sinkt dann.\nBeispiel: Matrizenaufgabe."},
 {id:"c8-13", f:"Was ist kristalline Intelligenz (gc)?", b:"**Erworbenes** Wissen, Wortschatz und Erfahrungen. Sie bleibt über das Erwachsenenalter **stabil, eher steigend**.\nBeispiel: verbale Analogie „Blatt zu Baum wie Haar zu …?“"},
 {id:"c8-14", f:"Was besagt die Theory of Cognitive Investment? (Cattell, 1971; Ackerman, 1996)", b:"**Fluide Fähigkeit wird in Wissenserwerb investiert**, daraus entsteht **kristalline Intelligenz**. gf und gc sind also **nicht unabhängig**.\nBeispiel: Wer schnell begreift, sammelt beim Lesen auch mehr Wissen."},
 {id:"c8-15", f:"Berliner Modell (Jäger, 1982): vier Operationen", b:"1. Bearbeitungsgeschwindigkeit\n2. Gedächtnis\n3. Einfallsreichtum\n4. Verarbeitungskapazität"},
 {id:"c8-16", f:"Berliner Modell (Jäger, 1982): drei Inhalte", b:"1. figural-bildhaft\n2. verbal\n3. numerisch"},
 {id:"c8-17", f:"Berliner Modell: Wie kommt eine konkrete Leistung zustande?", b:"Durch die **Kreuzung von einer Operation mit einem Inhalt**.\nBeispiel: verbale Analogien (verbal × Verarbeitungskapazität), Zahlenlisten reproduzieren (numerisch × Gedächtnis)"},
 {id:"c8-18", f:"Three-Stratum-Theory (Carroll, 1993): drei Schichten laut Folie", b:"1. Schicht 1: allgemeine Intelligenz g\n2. Schicht 2: 8 breite Faktoren\n3. Schicht 3: 69 spezifische Einzelfähigkeiten"},
 {id:"c8-19", f:"Klassische und alternative Intelligenzmodelle", b:"1. Klassisch: engere Fähigkeiten (logisch, sprachlich, numerisch)\n2. Gardner: breiteres Spektrum an Domänen\n3. Sternberg: Interaktion mit der Umwelt"},
 {id:"c8-20", f:"Sternbergs (1999) triarchisches Modell: drei Komponenten", b:"1. kontextbezogene Anwendungskomponente\n2. Erfahrungskomponente\n3. Informationsverarbeitung (Wissenserwerb, Strategien, Metakognition)"},
 {id:"c8-21", f:"Gardner (1983): Intelligenzen 1 bis 5", b:"1. sprachlich-linguistisch\n2. logisch-mathematisch\n3. bildlich-räumlich\n4. musikalisch-rhythmisch\n5. körperlich-kinästhetisch"},
 {id:"c8-22", f:"Gardner (1983): Intelligenzen 6 bis 9", b:"6. naturalistisch\n7. interpersonal (andere verstehen)\n8. intrapersonell (sich selbst verstehen)\n9. existenziell (Fragen des Daseins)"},
 {id:"c8-23", erg:true, f:"Drei mögliche Kritikpunkte an Gardners Modell", b:"1. Behauptete Unabhängigkeit passt nicht zu den Korrelationen kognitiver Leistungen\n2. Manche Bereiche sind eher Begabung oder Persönlichkeit\n3. Keine etablierten Tests"},
 {id:"c8-24", f:"Wie stabil ist Intelligenz?", b:"Sie ist eine der **stabilsten Personeneigenschaften**: Ab dem **Schulalter** bis ins hohe Erwachsenenalter ändert sich der IQ kaum."},
 {id:"c8-25", f:"Was heißt „ca. 50 % der IQ-Variation sind hereditär“?", b:"Etwa die Hälfte der **Unterschiede zwischen Personen** ist erblich bedingt. Belege sind **Zwillings- und Adoptionsstudien**.\nMerke: Es heißt nicht, dass die Hälfte der Intelligenz einer Person vererbt ist."},
 {id:"c8-26", f:"Range-of-Reaction-Prinzip (Gottesman, 1963): Genotyp und Phänotyp", b:"Genotyp: legt einen Bereich möglicher Erscheinungsformen fest, nicht rigide\nPhänotyp: entwickelt sich darin in Interaktion mit der Umwelt\nBeispiel: Zwei Geschwister mit ähnlicher Anlage: Wer mehr gefördert wird, landet weiter oben in seinem Bereich."},
 {id:"c8-27", f:"Plomin et al. (2008): Wie ändert sich der Einfluss im Lebenslauf?", b:"Anlage: steigt\nGeteilte Umwelt: sinkt\nMerke: Beleg: Adoptierte Kinder ähneln mit dem Alter zunehmend den biologischen Eltern."},
 {id:"c8-28", f:"Plomin: Warum steigt der genetische Einfluss mit dem Alter?", b:"Die **aktive Genotyp-Umwelt-Interaktion nimmt zu**: Man wählt seine Umwelt immer mehr selbst und kann die genetische Ausstattung „**ausleben**“.\nBeispiel: Als Jugendliche entscheidest du selbst: Schachclub, Band oder Fußball."},
 {id:"c8-29", f:"Drei Typen der Genotyp-Umwelt-Interaktion (Plomin, 1997)", b:"1. Passiv: Kind erfährt die Umwelt der biologischen Eltern\n2. Evokativ: Verhalten des Kindes ruft Reaktionen der Umwelt hervor\n3. Aktiv: Individuum sucht sich seine Umwelt aus\nBeispiel: Ein Kind geht von sich aus in die Bücherei (aktiv)."},
 {id:"c8-30", erg:true, f:"Verlauf der drei Interaktionstypen mit dem Alter", b:"1. Passiv: sinkt\n2. Evokativ: bleibt gleich\n3. Aktiv: steigt"},
 {id:"c8-31", f:"Drei günstige Merkmale des familiären Kontexts (Bradley et al., 2001)", b:"1. hohe Responsivität\n2. geringe Rigidität des Erziehungsstils\n3. hohe intellektuelle Stimulation"},
 {id:"c8-32", f:"Risikofaktoren (Sameroff, 1993): Womit hängen sie zusammen, wie wirken sie?", b:"Sie hängen v. a. mit **niedrigem sozio-ökonomischem Status der Eltern** zusammen und wirken **additiv**.\nBeispiel: Drei Risikofaktoren zusammen belasten mehr als einer."},
 {id:"c8-33", f:"Fünf Risikofaktoren für die Intelligenzentwicklung", b:"1. Arbeitslosigkeit der Eltern\n2. niedriges Bildungsniveau\n3. Haushaltsgröße\n4. alleinerziehendes Elternteil\n5. Persönlichkeit der Erziehungsperson (psychische Erkrankung, negativ-kontrollierend)"},
 {id:"c8-34", f:"Head-Start: Was ist das, und auf welche vier Bereiche wirkt es?", b:"1. Schulerfolg\n2. Schulabschlüsse\n3. Delinquenz\n4. beruflicher Erfolg\nMerke: Head-Start ist US-Frühförderung für sozio-ökonomisch unterprivilegierte Familien, seit den 1960ern."},
 {id:"c8-35", f:"Geschlecht und Intelligenz: Was gilt bei g und bei der Streuung?", b:"g: keine Unterschiede\nStreuung: Werte von Jungen/Männern variieren ggf. stärker"},
 {id:"c8-36", f:"Warum zeigen Intelligenztests kaum Geschlechterunterschiede?", b:"Sie sind **über die Normierung so angelegt**, dass sie Geschlechterunterschiede **minimieren**."},
 {id:"c8-37", f:"Worauf gehen gefundene Geschlechterunterschiede zurück?", b:"Halpern et al. (2007): verbale vs. räumlich-visuelle Verarbeitung\nLindberg et al. (2010): bei numerischer Verarbeitung länderspezifisch, in beide Richtungen"},
 {id:"c8-38", f:"Vier Einschränkungen von Intelligenztests", b:"1. am genauesten nur im mittleren Bereich (Boden-/Deckeneffekte)\n2. Messfehler, daher Konfidenzintervalle\n3. Ergebnis hängt von der Intelligenzdefinition ab\n4. nur Ausschnitte kognitiver Fähigkeiten"},
 {id:"c8-39", f:"Was ist ein Konfidenzintervall?", b:"Der **Bereich um den Testwert**, in dem der **wahre Wert mit bestimmter Wahrscheinlichkeit** liegt. Man braucht es, weil Tests mit **Messfehlern** behaftet sind.\nBeispiel: IQ 105, Intervall 99 bis 111."},
 {id:"c8-40", f:"Statusdiagnostik und Lerntestkonzept", b:"Statusdiagnostik: erfasst den aktuellen Stand\nLerntest: klassische Items plus Feedback und Lernhilfen, nur ergänzend"},
 {id:"c8-41", f:"Eindimensionale Intelligenztests: Was erfassen sie, was spricht dafür und dagegen?", b:"1. Erfassen: v. a. fluide Intelligenz, mit Klassifikation, Reihen, Matrizen\n2. Vorteil: sprachfrei (bildungsunabhängig), ökonomisch\n3. Nachteil: gleichförmige Items (Akzeptanz, Motivation)"},
 {id:"c8-42", f:"Mehrdimensionale Intelligenztests: Was kennzeichnet sie?", b:"1. Erfassen: mehrere Fähigkeitsbereiche\n2. Items: sprachfrei plus sprachbasiert\n3. Ergebnis: Skalenwerte und g-Score\n4. Nachteil: aufwändig"},
 {id:"c8-43", f:"Drei Testfamilien, die fluide Intelligenz erfassen", b:"1. CFT (Grundintelligenztests)\n2. Raven-Matrizentests (CPM, SPM, APM)\n3. SON-R (nonverbal)"},
 {id:"c8-44", f:"Fünf Tests für mehrere Intelligenzdimensionen", b:"1. KFT\n2. HAWIK (Hamburg-Wechsler)\n3. AID-2\n4. IST 2000 R\n5. BIS"},
 {id:"c8-45", f:"Wie erhebt man Intelligenz bildungsunabhängig?", b:"Mit **sprachfreien Aufgaben**, die **fluide statt kristalline Intelligenz** erfassen und **ohne schulisches Vorwissen** lösbar sind.\nBeispiel: Matrizen oder Reihen fortsetzen."}
];
Object.assign(CARD_INFO,{
 "c8-01":"Boring: auf der Folie „Bohring“ geschrieben.",
 "c8-02":"r: Korrelation, von −1 bis +1. Werte um .50 gelten in der Psychologie als stark.",
 "c8-12":"Eselsbrücke: fluide wie flüssig, also beweglich.",
 "c8-13":"Eselsbrücke: kristallin wie auskristallisiert, also festes Wissen.",
 "c8-18":"Lehrbuch: zählt andersherum, g ist dort die dritte Schicht. Stratum: lateinisch für Schicht.",
 "c8-20":"Triarchisch: dreiteilig; auf der Folie „Triachisches“ geschrieben.",
 "c8-25":"Hereditär: erblich.",
 "c8-26":"Genotyp: genetische Ausstattung.\nPhänotyp: das ausgeprägte, beobachtbare Merkmal.",
 "c8-29":"Evokativ: hervorrufend.",
 "c8-31":"Responsivität: feinfühlig und prompt auf das Kind reagieren.\nRigidität: Starrheit."
});
Object.assign(CARD_CTX,{
 "c8-01":"Keine allgemeingültige Definition","c8-02":"Warum Intelligenz relevant ist","c8-03":"Beginn der Intelligenzmessung","c8-04":"Beginn der Intelligenzmessung","c8-05":"Zwei Arten, den IQ zu bestimmen",
 "c8-06":"Zwei Testlogiken","c8-07":"Standard-IQ-Verteilung","c8-08":"Strukturmodelle","c8-09":"Ein Faktor","c8-10":"Mehrere Faktoren",
 "c8-11":"Kritik","c8-12":"Cattell (1957)","c8-13":"Cattell (1957)","c8-14":"Klausur 24/25","c8-15":"Berliner Intelligenzstrukturmodell",
 "c8-16":"Berliner Intelligenzstrukturmodell","c8-17":"Berliner Intelligenzstrukturmodell","c8-18":"Hierarchisches Modell","c8-19":"Zwei Blickrichtungen","c8-20":"Alternatives Modell",
 "c8-21":"Multiple Intelligenzen","c8-22":"Multiple Intelligenzen","c8-23":"Ergänzung · Lernziel der Sitzung","c8-24":"Entwicklung","c8-25":"Anlage",
 "c8-26":"Anlage und Umwelt","c8-27":"Klausur 22/23","c8-28":"Klausuren 22/23 und 24/25","c8-29":"Anlage und Umwelt","c8-30":"Ergänzung · Grafik Shaffer & Kipp",
 "c8-31":"Umwelt","c8-32":"Umwelt","c8-33":"Umwelt","c8-34":"Intervention","c8-35":"Geschlecht",
 "c8-36":"Geschlecht","c8-37":"Geschlecht","c8-38":"Intelligenzmessung","c8-39":"Intelligenzmessung","c8-40":"Intelligenzmessung",
 "c8-41":"Testverfahren","c8-42":"Testverfahren","c8-43":"Testverfahren","c8-44":"Testverfahren","c8-45":"Klausur 22/23"
});

KREUZ.push(
 {id:"x8-01", ch:8, stem:"In Bezug auf menschliche Intelligenz gilt:", klausur:"WiSe 24/25", s:[
  ["Nach Cattell (1971) ist die Entwicklung der kristallinen Intelligenz unabhängig von der fluiden Intelligenz.", false, "Theory of Cognitive Investment: Fluide Intelligenz fließt in den Wissenserwerb ein."],
  ["Geschlechtsspezifische Normen sichern die Testfairness von Intelligenztests ab.", true, "Folie 27: Tests sind <b>via Normierung</b> so angelegt, dass sie Geschlechterunterschiede minimieren. Im Klausurfoto sind beide Kästchen angekreuzt, eine offizielle Lösung liegt nicht vor."],
  ["Die Bedeutung aktiver Gen-Umwelt-Interaktion für die Intelligenzentwicklung des Menschen nimmt im Laufe des Lebens stetig ab.", false, "Sie nimmt <b>zu</b>, weil man seine Umwelt zunehmend selbst wählt (Plomin, 1997)."]]},
 {id:"x8-02", ch:8, stem:"Für Definition und Relevanz von Intelligenz gilt:", s:[
  ["Nach über 100 Jahren Forschung liegt eine allgemeingültige Definition vor.", false, "Laut Folie gerade <b>nicht</b>."],
  ["Der IQ hängt mit dem Einkommen nur über den Bildungsabschluss zusammen.", false, "Der Zusammenhang besteht <b>unabhängig</b> vom Ausbildungsniveau."],
  ["Sternbergs Definition schließt ein, dass Menschen ihre Umwelt auch auswählen und formen.", true, "Anpassen, auswählen und formen."]]},
 {id:"x8-03", ch:8, stem:"Für Binets Ansatz gilt:", s:[
  ["Sein Test sollte Kinder mit besonderer Hochbegabung finden.", false, "Er sollte Kinder mit <b>Förderbedarf</b> identifizieren."],
  ["Das Intelligenzgrundalter entspricht dem Level, auf dem alle Aufgaben gelöst werden.", true, "Aufgaben höherer Level geben Monatsanteile dazu."],
  ["Er operationalisiert Intelligenz mit Hilfe eines Entwicklungskonzepts.", true, "Mentales Alter."]]},
 {id:"x8-04", ch:8, stem:"Für den Intelligenzquotienten gilt:", s:[
  ["Beim Abweichungs-IQ bearbeitet jede Altersgruppe eigene, altersspezifische Aufgaben.", false, "Bei Wechsler werden Items für <b>alle</b> Altersgruppen eingesetzt."],
  ["Der Mittelwert des Abweichungs-IQ hängt von der Bezugsgruppe ab.", false, "Er wird immer auf <b>100</b> festgelegt."],
  ["Etwa 95 % der Werte liegen zwischen IQ 70 und 130.", true, "μ ± 2σ: 95,4 %."]]},
 {id:"x8-05", ch:8, stem:"Für Spearmans Modell gilt:", s:[
  ["Der g-Faktor gilt als angeborenes, allgemeines Intelligenzniveau.", true, "Generalfaktorenmodell."],
  ["Die spezifischen Faktoren sind voneinander unabhängig.", true, "Sie bestimmen Leistungen in einzelnen Bereichen mit."],
  ["Spezifische Faktoren braucht das Modell, weil Testaufgaben perfekt korrelieren.", false, "Weil sie <b>nicht perfekt</b> korrelieren."]]},
 {id:"x8-06", ch:8, stem:"Für Thurstones Primärfaktoren gilt:", s:[
  ["Schlussfolgerndes Denken und Wortflüssigkeit gehören zu den sieben Faktoren.", true, "Reasoning und word fluency."],
  ["Kreativität und Motivation gehören zu den sieben Faktoren.", false, "Beides kommt in der Liste nicht vor."],
  ["Ein Problem des Modells ist, dass die Faktoren kaum miteinander korrelieren.", false, "Problem ist die <b>hohe</b> Korrelation."]]},
 {id:"x8-07", ch:8, stem:"Für fluide und kristalline Intelligenz gilt:", s:[
  ["Fluide Intelligenz erreicht ihr Maximum im späten Erwachsenenalter.", false, "Im <b>frühen</b> Erwachsenenalter, danach sinkt sie."],
  ["Wortschatz zählt zur kristallinen Intelligenz.", true, "Erworbenes Wissen."],
  ["Verarbeitungsgeschwindigkeit zählt zur kristallinen Intelligenz.", false, "Sie gehört zur <b>fluiden</b> Intelligenz."]]},
 {id:"x8-08", ch:8, stem:"Für das Berliner Intelligenzstrukturmodell gilt:", s:[
  ["Es unterscheidet vier Operationen und drei Inhalte.", true, "Zusammen sieben Fähigkeitsbereiche."],
  ["Einfallsreichtum ist ein Inhaltsbereich.", false, "Einfallsreichtum ist eine <b>Operation</b>."],
  ["Eine Leistung wie das Merken von Zahlenlisten verbindet eine Operation mit einem Inhalt.", true, "Gedächtnis × numerisch."]]},
 {id:"x8-09", ch:8, stem:"Für die Three-Stratum-Theory (Carroll, 1993) gilt nach Heines Darstellung:", s:[
  ["Sie lehnt einen Generalfaktor ab.", false, "g steht auf Schicht 1."],
  ["Schicht 2 besteht aus 69 spezifischen Einzelfähigkeiten.", false, "Das ist Schicht <b>3</b>; Schicht 2 enthält 8 breite Faktoren."],
  ["Sie integriert ältere Ansätze in einem hierarchischen Modell.", true, "So auf Folie 16."]]},
 {id:"x8-10", ch:8, stem:"Für alternative Intelligenzmodelle gilt:", s:[
  ["Gardner nimmt an, dass seine Intelligenzen voneinander unabhängig sind.", true, "Multiple Intelligenzen."],
  ["Interpersonale Intelligenz meint das Verstehen der eigenen Gefühle.", false, "Das ist <b>intra</b>personelle Intelligenz; interpersonal meint das Verstehen anderer."],
  ["Sternbergs Modell zielt auf Fähigkeiten für eine erfolgreiche Lebensbewältigung.", true, "Triarchisches Modell (1999)."]]},
 {id:"x8-11", ch:8, stem:"Für Stabilität und Erblichkeit der Intelligenz gilt:", s:[
  ["Der IQ ändert sich ab dem Schulalter nur noch wenig.", true, "Eine der stabilsten Personeneigenschaften."],
  ["Etwa die Hälfte der Intelligenz jedes einzelnen Menschen ist angeboren.", false, "Die 50 % beziehen sich auf <b>Unterschiede zwischen Personen</b>."],
  ["Belege für den Einfluss der Anlage stammen v. a. aus Zwillings- und Adoptionsstudien.", true, "So auf Folie 20."]]},
 {id:"x8-12", ch:8, stem:"Für das Zusammenspiel von Genotyp und Umwelt gilt:", s:[
  ["Nach Gottesman (1963) legt der Genotyp den Phänotyp eindeutig fest.", false, "Er bestimmt nur einen <b>Bereich</b> möglicher Erscheinungsformen."],
  ["Mit dem Alter ähneln Adoptivkinder zunehmend ihren Adoptiveltern.", false, "Sie ähneln zunehmend den <b>biologischen</b> Eltern (Plomin et al., 2008)."],
  ["Der Einfluss der geteilten Umwelt steigt bis ins Erwachsenenalter.", false, "Er <b>sinkt</b>, der Einfluss der Anlage steigt."]]},
 {id:"x8-13", ch:8, stem:"Für die Typen der Genotyp-Umwelt-Interaktion nach Plomin (1997) gilt:", s:[
  ["Wählt ein Jugendlicher seine Freunde und Hobbys selbst, ist das eine aktive Interaktion.", true, "Er sucht sich seine Umwelt aus."],
  ["Bei der evokativen Interaktion beeinflusst das Kind seine Umwelt durch sein Verhalten.", true, "Es ruft Reaktionen hervor."],
  ["Bei der passiven Interaktion wählt das Kind eine Umwelt, die zu seinen Genen passt.", false, "Passiv heißt: Es erfährt die Umwelt seiner biologischen Eltern, ohne zu wählen."]]},
 {id:"x8-14", ch:8, stem:"Für Umwelteinflüsse auf die Intelligenzentwicklung gilt:", s:[
  ["Eine hohe Rigidität des Erziehungsstils wirkt sich positiv aus.", false, "Günstig ist eine <b>geringe</b> Rigidität."],
  ["Risikofaktoren wirken additiv.", true, "Mehr Risiken, niedrigerer IQ."],
  ["Der Besuch einer Schule wirkt sich auf die Intelligenzentwicklung nicht aus.", false, "Institutionalisierte Beschulung „macht Kinder schlauer“."]]},
 {id:"x8-15", ch:8, stem:"Für Frühinterventionen wie Head-Start gilt:", s:[
  ["Sie richten sich an Kinder sozio-ökonomisch unterprivilegierter Familien.", true, "In den USA seit den 1960er-Jahren."],
  ["Sie wirken sich auf Schulabschlüsse und Delinquenz aus.", true, "Dazu auf Schulerfolg und beruflichen Erfolg."],
  ["Sie können auch den beruflichen Erfolg der Eltern beeinflussen.", true, "Folie 26: „von Kids und Eltern“."]]},
 {id:"x8-16", ch:8, stem:"Für Geschlechterunterschiede in der Intelligenz gilt:", s:[
  ["Bezüglich der allgemeinen Intelligenz g bestehen keine Unterschiede.", true, "Generell gilt: keine Unterschiede bzgl. g."],
  ["Die IQ-Werte von Mädchen und Frauen streuen stärker als die von Jungen und Männern.", false, "Umgekehrt: Werte von <b>Jungen/Männern</b> variieren ggf. stärker."],
  ["Unterschiede in der Mathematikleistung fallen in allen Ländern gleich aus.", false, "Sie sind <b>länderspezifisch</b> (Lindberg et al., 2010)."]]},
 {id:"x8-17", ch:8, stem:"Für die Genauigkeit von Intelligenztests gilt:", s:[
  ["Sie messen in den Extrembereichen am genauesten.", false, "Am genauesten im <b>mittleren</b> Bereich; außen Boden- und Deckeneffekte."],
  ["Wegen des Messfehlers werden Konfidenzintervalle angegeben.", true, "Der Messfehler ist im mittleren Bereich geringer."],
  ["Zwei etablierte Tests können für dieselbe Person verschiedene Ergebnisse liefern.", true, "Je nach zugrundeliegender Intelligenzdefinition."]]},
 {id:"x8-18", ch:8, stem:"Für Testverfahren gilt:", s:[
  ["Sprachfreie Tests erfassen vor allem kristalline Intelligenz.", false, "Sie erfassen vor allem <b>fluide</b> Intelligenz."],
  ["Mehrdimensionale Tests enthalten ausschließlich sprachbasierte Aufgaben.", false, "Sprachfrei <b>plus</b> sprachbasiert."],
  ["Matrizentests gelten als vergleichsweise bildungsunabhängig.", true, "Sprachfrei und ohne Schulwissen lösbar."]]},
 {id:"x8-19", ch:8, stem:"Für das Lerntestkonzept gilt:", s:[
  ["Es soll etablierte Intelligenztests ersetzen.", false, "Es ist <b>nur ergänzend</b> gedacht."],
  ["Die Testpersonen erhalten Feedback und Lernhilfen.", true, "Das unterscheidet es von reiner Statusdiagnostik."],
  ["Es kommt ohne klassische Test-Items aus.", false, "Klassische Test-Items werden verwendet."]]},
 {id:"x8-20", ch:8, erg:true, stem:"Zu den Grafiken der Sitzung gilt:", s:[
  ["Der Einfluss passiver Genotyp-Umwelt-Interaktion nimmt mit dem Alter ab.", true, "Fallende Kurve in der Grafik nach Shaffer & Kipp."],
  ["Derselbe IQ kann nach Gottesman aus verschiedenen Genotypen in verschiedenen Umwelten entstehen.", true, "Die Reaktionsbereiche überlappen sich."],
  ["Ein mit vier Jahren gemessener IQ sagt den IQ mit 18 besser vorher als ein mit zwölf Jahren gemessener.", false, "Umgekehrt: .42 gegenüber .76."]]}
);

KURZ.push(
 {id:"k8-1", ch:8, pts:6, klausur:"WiSe 22/23, Aufgabe 4",
  q:"Laut Plomin et al. (2008) verändert sich im Laufe des Lebens das relative Gewicht des Einflusses von genetischer Disposition („Anlage“) und Umwelt auf die Intelligenzentwicklung. Beschreiben Sie beide Verläufe und erläutern Sie kurz, warum dies laut Plomin so ist.",
  k:["Einfluss der Anlage steigt im Laufe des Lebens","Einfluss der (geteilten) Umwelt sinkt","Erklärung über Genotyp-Umwelt-Interaktion","Aktive Interaktion: Individuum sucht sich seine Umwelt selbst aus","Aktive Interaktion nimmt mit dem Alter zu","Genetische Ausstattung kann zunehmend „ausgelebt“ werden"],
  m:"Der Einfluss der genetischen Anlage steigt im Laufe des Lebens, der Einfluss der geteilten Umwelt, also etwa der Familie, sinkt. Das zeigt sich daran, dass adoptierte Kinder mit zunehmendem Alter ihren biologischen Eltern immer ähnlicher werden. Plomin erklärt das mit der Genotyp-Umwelt-Interaktion. Kleine Kinder erleben vor allem die Umwelt, die ihre Eltern schaffen (passive Interaktion). Mit dem Alter gewinnt die aktive Interaktion an Bedeutung: Das Individuum sucht sich Freunde, Hobbys und Lernumgebungen selbst aus, und diese Wahl wird von der genetischen Ausstattung beeinflusst. So kann es seine Anlagen zunehmend ausleben, und deren Einfluss auf die Intelligenz wächst."},
 {id:"k8-2", ch:8, pts:3, klausur:"WiSe 22/23, Aufgabe 3",
  q:"Testfairness: Wodurch zeichnen sich diagnostische Zugänge aus, die es ermöglichen, die Intelligenz von Personen bildungsunabhängig zu erheben?",
  k:["Sprachfreie Aufgaben","Erfassung fluider Intelligenz (nicht erworbenes, kristallines Wissen)","Beispiel genannt: Matrizen, Reihen fortsetzen, Klassifikation bzw. CFT, Raven, SON-R"],
  m:"Solche Zugänge arbeiten mit sprachfreien Aufgaben, die ohne schulisches Wissen lösbar sind. Sie erfassen vor allem fluide Intelligenz, also schlussfolgerndes Denken und Problemlösen, und nicht erworbenes Wissen wie den Wortschatz (kristalline Intelligenz). Typisch sind Matrizenaufgaben, das Fortsetzen von Reihen oder Klassifikationen mit Figuren, wie sie etwa die Raven-Matrizen oder der CFT nutzen. Dadurch werden Personen mit geringeren Bildungschancen oder Sprachkenntnissen weniger benachteiligt."},
 {id:"k8-3", ch:8, pts:10,
  q:"Erläutern Sie die Unterscheidung von fluider und kristalliner Intelligenz nach Cattell (Inhalt, Herkunft, Verlauf über die Lebensspanne) und begründen Sie, ob beide unabhängig voneinander sind. Nennen Sie je eine typische Testaufgabe.",
  k:["Fluide: generelle Denkfähigkeit, Schlussfolgern, Geschwindigkeit","Kristallin: erworbenes Wissen, Wortschatz, Erfahrung","Fluide angeboren, kristallin erworben","Fluide: Maximum im frühen Erwachsenenalter, dann sinkend","Kristallin: stabil bzw. eher steigend","Nicht unabhängig","Theory of Cognitive Investment: fluide Fähigkeit wird in Wissenserwerb investiert","Aufgabe fluide: z. B. Matrizen","Aufgabe kristallin: z. B. verbale Analogien, Wortschatz"],
  m:"Fluide Intelligenz umfasst die generelle Denkfähigkeit, also schlussfolgerndes Denken, Problemlösen und Verarbeitungsgeschwindigkeit. Sie gilt als angeboren, erreicht ihr Maximum im frühen Erwachsenenalter und sinkt danach. Kristalline Intelligenz umfasst erworbenes Wissen, Wortschatz und Erfahrungen; sie bleibt über das Erwachsenenalter stabil und steigt eher noch an. Beide sind nicht unabhängig voneinander. Nach der Theory of Cognitive Investment (Cattell, 1971; Ackerman, 1996) wird fluide Fähigkeit in Lernen investiert, und daraus entsteht kristallines Wissen. Wer schnell und gut schlussfolgern kann, erwirbt unter gleichen Bedingungen leichter Wissen. Fluide Intelligenz erfasst man zum Beispiel mit Matrizenaufgaben, kristalline mit verbalen Analogien oder Wortschatzaufgaben."},
 {id:"k8-4", ch:8, pts:10,
  q:"Eine Kollegin sagt über einen Schüler: „Der IQ-Test sagt 104, also ist er genau durchschnittlich begabt, und daran ändert sich nichts mehr.“ Nehmen Sie mit Bezug auf Grenzen der Intelligenzmessung und auf Anlage und Umwelt Stellung.",
  k:["Messfehler: Ein Testwert ist kein exakter Wert","Konfidenzintervall angeben","Ergebnis hängt von der Intelligenzdefinition des Tests ab","Test erfasst nur Ausschnitte kognitiver Fähigkeiten","Richtig daran: IQ ist ab dem Schulalter relativ stabil","Range-of-Reaction: Genotyp legt nur einen Bereich fest","Umwelt wirkt mit, z. B. Stimulation, Beschulung, Förderung","IQ ist nur ein Prädiktor (Schulerfolg r ≈ .40)"],
  m:"Die Aussage ist in mehreren Punkten zu einfach. Jeder Test ist mit Messfehlern behaftet, deshalb gibt man ein Konfidenzintervall an; der wahre Wert kann einige Punkte über oder unter 104 liegen. Außerdem hängt das Ergebnis davon ab, welche Definition von Intelligenz dem Test zugrunde liegt, und jeder Test erfasst nur Ausschnitte der kognitiven Fähigkeiten. Richtig ist, dass 104 im durchschnittlichen Bereich liegt und der IQ ab dem Schulalter vergleichsweise stabil ist. Festgelegt ist er aber nicht: Nach dem Range-of-Reaction-Prinzip von Gottesman bestimmt der Genotyp nur einen Bereich möglicher Ausprägungen, und innerhalb davon wirkt die Umwelt mit, etwa durch intellektuelle Stimulation, Beschulung und Förderung. Schließlich ist der IQ nur ein Prädiktor neben anderen: Mit dem Schulerfolg korreliert er mit etwa .40, sodass etwa Motivation und Lernstrategien ebenfalls zählen."}
);
OPEN.push({id:"o8-k1", ch:8, kind:"kurz", k:"k8-1", pts:10, title:"Anlage und Umwelt nach Plomin"});
OPEN.push({id:"o8-k3", ch:8, kind:"kurz", k:"k8-3", pts:10, title:"Fluide und kristalline Intelligenz"});
OPEN.push({id:"o8-k4", ch:8, kind:"kurz", k:"k8-4", pts:10, title:"Grenzen der Intelligenzmessung"});

/* Grafiken: Plomin (Werte ungefähr nach Folie 22), gf/gc (Folie 14), Interaktionstypen (Folie 23) */
const axes8=(y,x)=>ln(48,40,48,240,"ax")+ln(48,240,384,240,"ax")+tx(48,26,y,"","start",12)+tx(384,288,x,"","end",12);
GFX.plomin={
 base:()=>{ const X=i=>76+i*70, Y=v=>240-190*v, P=a=>a.map((v,i)=>(i?"L":"M")+X(i)+","+Y(v).toFixed(1)).join("");
  return axes8("Einfluss auf Intelligenz","Alter in Jahren")+["4–6","6–12","12–16","16–20","Erw."].map((t,i)=>tx(X(i),260,t,"","middle",11)).join("")
   +`<path class="base" d="${P([.42,.54,.5,.57,.9])}"/><path class="base dash" d="${P([.37,.28,.34,.27,.01])}"/>`; },
 sol:()=>tx(300,82,"Anlage","st","end",15)+tx(180,214,"geteilte Umwelt","st","middle",15)
};
GFX.gfgc={
 base:()=>axes8("Leistungsniveau","Alter")+[["Jugend",92],["früh",178],["mittel",264],["spät",350]].map(([t,x])=>tx(x,260,t,"","middle",11)).join("")
  +`<path class="base dash" d="M60,228 C105,200 125,92 178,84 C240,80 300,130 366,172"/><path class="base" d="M60,232 C130,225 165,125 235,102 C285,88 330,88 366,86"/>`,
 sol:()=>tx(130,74,"fluide (gf)","st","middle",14)+tx(320,72,"kristallin (gc)","st","middle",14)
};
GFX.gui={
 base:()=>axes8("Einfluss","Alter")+tx(60,260,"Kindheit","","start",11)+tx(360,260,"Erwachsen","","end",11)
  +`<path class="base" d="M60,60 C130,140 230,205 366,226"/><path class="ax dash" d="M60,140 L366,140"/><path class="base dash" d="M60,226 C180,205 280,130 366,60"/>`,
 sol:()=>tx(84,66,"passiv","st","start",15)+tx(366,158,"evokativ","st","end",15)+tx(330,66,"aktiv","st","end",15)
};
GRAPHS[8]=[
 {id:"plomin", t:"Anlage und Umwelt nach Plomin", klausur:"WiSe 22/23", task:"Beschrifte die zwei Kurven und erkläre in einem Satz, warum die obere steigt.",
  check:["Steigende Kurve: Einfluss der Anlage (genetische Disposition)","Fallende Kurve: Einfluss der (geteilten) Umwelt","Erklärung: aktive Genotyp-Umwelt-Interaktion nimmt zu"]},
 {id:"gui", t:"Drei Typen der Genotyp-Umwelt-Interaktion", task:"Beschrifte die drei Kurven: Welcher Interaktionstyp verläuft so?",
  check:["Fallend: passive Interaktion","Gleichbleibend: evokative Interaktion","Steigend: aktive Interaktion"]},
 {id:"gfgc", t:"Fluide und kristalline Intelligenz im Lebenslauf", task:"Beschrifte die zwei Kurven.",
  check:["Gestrichelt, Gipfel im frühen Erwachsenenalter, dann sinkend: fluide Intelligenz (gf)","Durchgezogen, bleibt hoch: kristalline Intelligenz (gc)"]}
];

UPLOADS.push({no:10, added:"2026-12-24", known:true, items:[{k:"Folien", t:"Sitzung 10: Intelligenz (32 Folien)", ok:true}]});
