/* ================= Paukzettel: das Nötigste je Kapitel auf einer A4-Seite =================
   PAUK[n] = Gruppen [Titel, [Zeile, …]]. Zeile = {c: Stichwort links, a: Antwort rechts, t: Muster, k: 1 = kam in einer Altklausur vor, h: Merkhilfe unter dem Stichwort}. „ *“ am Ende eines Listenpunkts = nur dieser kam in einer Altklausur vor.
   Muster (immer gleich verwenden, die Form verrät schon die Art der Antwort):
     ohne t   ein Satzstück (a = Text)
     "seq"    Reihenfolge, Stufen, Schritte: nummeriert untereinander. a = ["Wort|Anker|Kern", …] (Kern optional)
     "stair"  wie seq, dazu treppenartig eingerückt, wenn jede Stufe auf der vorigen aufbaut
     "set"    Bestandteile ohne Reihenfolge: nebeneinander. a = ["Wort|Anker", …], 2 bis 4 Stück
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
  {c:"[[Weinert]], 3 Bestandteile", t:"set", a:["Wissen|verstehen","Fertigkeiten|können","Motivation, Emotion|wollen"]},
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
