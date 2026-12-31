# Bildungswissenschaften II – Lern-App (Psychologie, Heine)

Vor jeder Arbeit `CLAUDE.md` lesen (Claude-Brücke: gemeinsame Regeln, Aufbau, Bausteine aller Apps, Logbuch).

Live: https://talib47.github.io/BiWi-II/

Modul BiWi II (UDE, Lehramt GyGe), Vorlesung „Psychologie im Lehramt“ bei Prof. Heine (Mi 8.15–11.45) mit vier Schwerpunkten:
Einführung in die Psychologie, Lehr-/Lernpsychologie, Pädagogisch-psychologische Diagnostik, Inklusion. Klausur: 17.02.2027, zwischen 10:00 und 18:30 Uhr (Gruppe etwa eine Woche vorher), PC Hall, Aufgaben laut Heine wie bisher.

Eine Datei (`index.html`, Vanilla-JS, kein Framework), gebaut aus den Modulen in `src/`:

```
python3 build.py      # erzeugt index.html neu
python3 tools/pdf.py  # danach: Theorie je Kapitel als PDF in pdf/ (nur geänderte)
```

## Klausurformat (Altklausur WiSe 24/25)

Vier Teile à 30 Punkte (120): Einführung, Lehr-Lernpsychologie, Diagnostik, Inklusion.
Jeder Teil: Kreuzaufgaben (drei Aussagen wahr/falsch, je richtiges Kreuz 1 P., alle drei richtig +1 Zusatzpunkt, keine Minuspunkte), danach eine offene Aufgabe (Fallbeispiel, Rechnung, Grafik; Teil 4: Fallanalyse nach ICD-10 F81, 14 P.).
Muster der Kreuzaufgaben: etwa die Hälfte der Aussagen wahr, oft nur eine von drei, selten alle oder keine; falsche Aussagen sind knapp daneben (vertauschte Begriffe, umgedrehte Richtung, „nur“/„jede“/„unabhängig“). Kein „Alle/Keine der genannten“. Bearbeitungszeit unbekannt.

## Aufbau von `src/`

| Datei | Inhalt |
|---|---|
| `head.html` | Kopf, Icons, Manifest, Bandfarbe BiWi II (`--accent`, `--plate-top`, `--plate-bot`, `--numeral` „II“), Grund-CSS, Knopf „Aa“ |
| `design.css` | Gemeinsames Design aller Apps („Die Reihe“, wortgleich): Farben hell/dunkel, Newsreader-Titel, Platte „Heute“, Tableiste aus Glas mit Symbolen, Knopf „Aa“, Lernkarte mit Stapel. `build.py` setzt sie in `head.html` ein. Schrift in `fonts/` (SIL OFL) |
| `core.js` | Speicher (`localStorage`), Geräte-Abgleich über GitHub, Hilfsfunktionen, `judge()` |
| `format.js` | Textformat aus Wirtschaft II: leise Klammern, Formelboxen, Beispielboxen (`bsp`), Kopierhilfe |
| `content.js` | Kapitelliste nach Heines vier Schwerpunkten (`teil` = Klausurteil), Kapitel 16 Normwerte |
| `content1.js`, `content2.js` | Kapitel 1 (Psychologie als Wissenschaft) und 9 (Lernen, nicht-assoziatives Lernen), je mit Karten, Kreuz- und offenen Aufgaben |
| `content3.js`, `content4.js`, `content5.js` | Kapitel 11 (Operante Konditionierung), 12 (Lernen am Modell), 2 (Gedächtnis), 3 (Vergessen und Abruf), 10 (Klassische Konditionierung) aus Sitzung 3–5 |
| `content7.js` | Kapitel 6 (Exekutive Funktionen und Selbststeuerung) aus Sitzung 6 |
| `content8.js` | Kapitel 5 (Motivation) aus Sitzung 7 (Input 4) und Sitzung 8 |
| `content9.js` | Kapitel 4 (Emotion) aus Sitzung 9, dazu Ergänzungen zu Kapitel 5 (SMART, Klausuraufgabe 24/25) |
| `content10.js` | Kapitel 8 (Intelligenz, Klausurteil 3) aus Sitzung 10, mit den Grafikaufgaben Plomin, Interaktionstypen, gf/gc |
| `dreh.js` | Verdrehte Aussagen: Begriffspaare mit Bild, Trick und Zwillingssätzen (wahr/vertauscht), Verknüpfung zu Klausuraussagen |
| `content6.js` | Klausurschärfung (17.11.): Kreuzaufgaben nach dem Muster 24/25 (eine, keine oder alle Aussagen wahr), Verbindungsfragen `xv-…`, Karten zu Bild- und Grafikfolien als Ergänzung (`erg:true`) |
| `cardinfo.js` | Kontextzeile (Vorderseite) und dezente i-Infos (Rückseite) je Karte |
| `diag.js` | Rechentrainer Diagnostik: z-Wert, Abweichungs-IQ, Normskalen, Normalverteilung, Prozentrang, Testvergleich |
| `gfx.js` | SVG-Grafiken (Normalverteilung) |
| `views.js` | Lernpfad, Kapitel, Lektionen mit „Verstehe ich nicht“, Karten mit Wiederholungsplan (Antwort tippen, wischen: links nicht sicher, rechts sicher, eine Karte zurück), Grafiken, Üben, Statistik |
| `export.js` | „Theorie mitnehmen“ auf der Kapitelseite: PDF (aus `pdf/`, erzeugt von `tools/pdf.py`) ; für NotebookLM eine PDF mit allen Kapiteln und ein kurzer Auftrag zum Kopieren (`nlmText`, unter 500 Zeichen) |
| `pauk.js` | Paukzettel je Kapitel (`PAUK[n]`): das Nötigste auf einer A4-Seite, bisher nur Kapitel 1 als Muster |
| `kreuz.js` | Kreuzaufgaben im Klausurformat, mit Wiederholungsplan, Rückmeldung je Aussage und Markierung „geraten“ (zählt nicht als gewusst) |
| `symbols.js` | Zeichen der Diagnostik-Statistik: Karten in beide Richtungen und Lexikon |
| `recall.js` | Verständnisfragen: erst abrufen, dann Auswahl; Rückmeldung je falscher Option (`w`); eigener Wiederholungsplan (`state.qbox`) |
| `who.js` | Zuordnen: Beispiele dem richtigen Begriff zuordnen (Lernformen, operante Konsequenzen, Gedächtnissysteme, Vergessen, exekutive Kontrolle, Phasen nach Pintrich) |
| `session.js` | Tägliche Einheit „Heute“ mit Schrittleiste; folgt den begonnenen Kapiteln (`kapSet`, `nextLesson`, `paceN`) |
| `plan.js` | Klausurtermin (Vorgabe 17.02.2027), Probeklausur-Plan, Schwachstellen |
| `bewerten.js` | Automatische Bewertung der offenen Aufgaben: Kriterien (`RUBRIK`), Punkteprognose, Markierungen |
| `exam.js` | Offene Aufgaben (Schreiben, Rückmeldung, Überarbeiten) und Probeklausur mit Timer |
| `task.js`, `start.js` | Aufgabenansicht (vorgerechnet, geführt, frei), Start, Zoom, Token aus dem Link |
| `ansicht.css` | Ruhige Ansicht (seit 31.12., in allen Apps wortgleich): keine Trennung im Wort, feste Spalten, grüne Beispiele, Aufklapper `.tief`, Abbildungen `.fg`. Wird nach `design.css` eingesetzt |
| `fig.js` | Baukasten für die Abbildungen (`FG`, in Lektionen `{{fig:name}}`, auf Karten `CARD_FIG`), `nbx` für feste Leerzeichen |
| `dump.js` | „Alles aufschreiben“: 5 Minuten freies Abrufen je Kapitel, dann Abgleich mit den Lektionen |

## Geräte-Abgleich

- Fortschritt liegt als `fortschritt.json` im Zweig `fortschritt` dieses Repos.
- Gerät verbinden: `https://talib47.github.io/BiWi-II/#t=<GitHub-Schlüssel>` einmal öffnen.
- Eigene Schlüssel: `bw2-lernapp-v1`, `bw2-gh-token`, `bw2-zoom`.

## Stand der Inhalte

Grundlage: Folien Heine WiSe 26/27, Lehrbuch Urhahne/Dresel/Fischer (2019, im Projekt), Altklausuren (WiSe 17/18, 18/19, 22/23, 24/25), Fragenkatalog „Fragen Heine“. Studentische Unterlagen nur nach Prüfung.
Die Kapitelnummern in dieser Datei und in `CLAUDE.md` sind die internen Schlüssel `n`. Die App zeigt `no` (1–12, Reihenfolge der Vorlesung, siehe `CHAPTERS` in `content.js`).
Fertig: Kapitel 1 und 9 (Sitzungen 1–2), Kapitel 2, 3, 10, 11 und 12 (Sitzungen 3–5), Kapitel 6 (Sitzung 6), Kapitel 5 (Sitzungen 7–9), Kapitel 4 (Sitzung 9), Kapitel 8 (Sitzung 10) sowie Kapitel 16 (Normwerte). Übrige Themen stehen im Lernpfad ohne Nummer unter „Kommt noch“.

## Updates

`build.py` schreibt neben `index.html` auch `version.txt` (Prüfsumme des Inhalts). Die App vergleicht beim Start und beim Zurückkehren ihre Version damit (`src/update.html`): beim Start lädt sie neu, mitten in einer Übung erscheint ein Hinweis zum Antippen. Deshalb immer über `build.py` bauen und `version.txt` mit hochladen.


## Offline

`sw.js` speichert die App-Dateien im Gerät, die App startet auch ohne Internet (Netz höchstens 3 Sekunden, sonst die gespeicherte Kopie). Registrierung am Ende von `src/start.js`. Alle Apps teilen sich `talib47.github.io`: Jede App löscht nur Caches mit eigenem Präfix. Der Lernstand liegt immer zuerst im Gerät und wird abgeglichen, sobald wieder Internet da ist (neuerer Stand gewinnt als Ganzes).
