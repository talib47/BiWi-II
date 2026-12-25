/* ================= Paukzettel: das Nötigste je Kapitel auf einer A4-Seite =================
   PAUK[n]: g = Gruppen [Titel, [[Stichwort, Kern, klausur?], …]], x = Verwechslungsgefahr [a, b, klausur?].
   Regeln: Telegrammstil, Kern höchstens etwa 12 Wörter, keine ganzen Sätze, alles steht auch in der Lektion.
   klausur=1 (Stern): kam in einer Altklausur vor. Muss auf eine Seite passen, tools/pdf.py bricht sonst ab. */
const PAUK={};
const paukName=n=>pdfName(n).replace(".pdf","_Paukzettel.pdf");
PAUK[1]={g:[
 ["Lernziele",[
  ["Messbares Lernziel: 3 Teile","beobachtbares **Verhalten** · **Bedingungen** · **Maßstab**"],
  ["Bloom: 6 Stufen","**W**issen → **V**erständnis → **A**nwendung → **A**nalyse → **S**ynthese → **B**ewertung"]]],
 ["Kompetenz",[
  ["Weinert: 3 Bestandteile","Wissen · Fertigkeiten · Motivation und Emotionen"],
  ["KMK: 4 Kompetenzen","Sach- · Methoden- · Sozial- · Selbstkompetenz"],
  ["Seidel: Noticing / Reasoning","Wichtiges **bemerken** / mit Fachwissen **deuten**"]]],
 ["Ziele der Psychologie",[
  ["Gegenstand","menschliches **Erleben und Verhalten**"],
  ["Empirisch","Hypothese aufstellen, an der Realität prüfen"],
  ["1 Beschreiben (Deskription)","benennen, ordnen, Zusammenhänge zeigen"],
  ["2 Erklären (Explikation)","A bedingt B: **unabhängiger** → **abhängiger** Indikator",1],
  ["3 Vorhersagen (Prognose)","**Prädiktor** sagt **Kriterium** voraus"],
  ["4 Verändern (Intervention)","Korrektur · Förderung · Prävention"]]],
 ["Konstrukte",[
  ["Konstrukt","angenommene Eigenschaft, nicht direkt beobachtbar",1],
  ["Operationalisierung","Konstrukt → messbare Indikatoren",1],
  ["Lernmotivation: 7 Zeichen","Aufmerksamkeit · Anstrengung · Latenz · Persistenz · Präferenz · Verhaltenswahrscheinlichkeit · emotionaler Ausdruck",1],
  ["Bei hoher Motivation","Latenz **kurz**, alles andere hoch bzw. positiv",1]]]],
 x:[
  ["Kompetenz = Voraussetzung","Performanz = gezeigtes Handeln"],
  ["distal = Konstrukt, unsichtbar","proximal = Indikator, messbar",1],
  ["Trait = stabil","State = situationsabhängig",1],
  ["Korrektur = Negatives ausgleichen","Förderung = allgemein verbessern"],
  ["Beschreiben = hängt zusammen","Erklären = Ursache und Wirkung"]]};
