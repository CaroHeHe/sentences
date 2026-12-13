# Anforderungen: Satz-Baukasten Französisch (Lernspiel 1)

Stand: 2026-12-12. Es gibt zwei Oberflächen mit derselben Spiellogik:

- **`satzspiel.html`**: Hauptversion (Standard-Oberfläche, Rand-Stil).
- **`satzspiel-kinder.html`**: zweite Version für Kinder (schwebende Ballone, bunte Farben, Einstellungen im Fenster).

Die Wortlisten liegen in `nomen.txt` und `verben.txt`. Zu den Verb-Markierungen siehe `verb-markierungen.md`.

## Zweck

Ein Kind übt einfache französische Aussagesätze (Subjekt – Verb – Objekt), z. B. `Je mange une pomme.` oder `La fille parle avec la femme.`

## Spielablauf

- Bubbles zeigen Subjekte, Verben und Objekte. Subjekte und Objekte: gleich viele (Standard **10**, einstellbar). **Verben: doppelt so viele** wie Subjekte (also 20).
- **Unbenutzte austauschen** (Hauptversion) bzw. **Neue Ballone** (Kinderversion): ersetzt alle Bubbles im Pool, die gerade in keinem Feld liegen.
- Es gibt **3 Eingabefelder**: Subjekt, Verb, Objekt.
- **Wo ein Bubble hineinpasst:**
  - Nomen mit Agens-Markierung können ins **Subjekt-** oder ins **Objekt-Feld**. Nomen ohne Agens nur ins **Objekt-Feld**. Die Einteilung in Subjekt- und Objekt-Reihe dient nur der Anzeige bei getrennter Darstellung und dem Antippen.
  - Pronomen (je, tu, il, …) nur ins **Subjekt-Feld**.
  - Verben nur ins **Verb-Feld**.
  - Antippen legt ein Wort ins erste passende freie Feld.
- Bubbles werden per **Drag & Drop** in die Felder gezogen. Das funktioniert mit Maus, Touch und Stift.
- Wörter lassen sich aus den Feldern wieder herausziehen (zurück in den Pool). Wird ein belegtes Feld überschrieben, geht das alte Wort zurück in den Pool.
- Sind alle Felder gefüllt, wird der Satz geprüft:
  - **Richtig:** Der Satz kommt in die Liste „Richtige Sätze“, die Felder leeren sich, und es erscheinen neue Bubbles an den freien Stellen.
    - Ist die Einstellung „Richtigen Satz kurz zeigen“ an, erscheint der Satz vorher kurz groß in einem Dialog. Er verschwindet nach **3 Sekunden** oder bei Klick darauf (auch Esc). Danach wird der Satz eingetragen.
  - **Falsch:** Neben den Feldern erscheint ein rotes ✕. Die Wörter bleiben in den Feldern.
- Der Satz beginnt mit Großbuchstaben und endet mit einem Punkt.
- Zum Start wird eine Liste mit zufälligen Wörtern und Verben verwendet.

## Prüfregeln

- Das Verb muss zur Person des Subjekts passen. Verglichen wird der angezeigte Text mit der richtigen Konjugation (z. B. `mets` passt zu je und tu, weil beide gleich geschrieben werden).
- Jedes Nomen hat seine Person (Einzahl = 3. Person, Mehrzahl = 6. Person). Das gilt auch, wenn es als Objekt-Nomen im Subjekt-Feld liegt.
- **Elision:**
  - `je` + Vokal- oder h-Verb ist **falsch** (z. B. `je aime`). Richtig ist `j'aime`.
  - `j'` + Verb mit Konsonant ist **falsch** (z. B. `j' mange`).
- Das Objekt wird nur auf Vorhandensein geprüft, nicht grammatisch.

## Subjekte

- **Nomen** mit Artikel und Agens-Markierung, z. B. `la femme`, `l'homme`. Gemischt: Einzahl oder Mehrzahl, zufällig, aber nur wenn eine Mehrzahl in der Liste steht. Sonst nur Einzahl. Es gibt dafür keine Einstellung.
- **Nominativpronomen:** je, tu, il, elle, on, nous, vous, ils, elles.
- **j'** ist ein eigenes Subjekt-Bubble (Übersetzung „ich“). Es steht für „je“ vor Vokal oder stummem h.
- Pronomen lassen sich in den Einstellungen ein- und ausschalten.

## Verben

- **Passende Verben:** Zu jedem Subjekt im Pool liegt mindestens ein konjugiertes Verb, das passt. Das wird beim Anlegen des Spielfelds, beim Austauschen und nach einem richtigen Satz sichergestellt. Während des Ziehens kann ein passendes Verb natürlich ins Feld gezogen werden.
- Verben werden **zufällig konjugiert** angezeigt (alle sechs Personen).
- Regelmäßige Verben auf -er, -ir (mit -iss-) und -re werden automatisch gebildet. Unregelmäßige Verben stehen in einer Tabelle im Programm (être, avoir, aller, faire, prendre, venir, voir, vouloir, pouvoir, savoir, dire, lire, écrire, mettre, boire, partir, sortir, dormir).
- **Präpositionsverben** (z. B. `parler avec`, `penser à`, `avoir besoin de`) werden als ein Bubble angezeigt, mit der Präposition dahinter.
- **Einstellung:** „Verben mit Präposition“ ein- oder ausschaltbar. Standard: ein.
- **Gruppe und Markierungen** stehen in der Verbliste (siehe unten). Sie werden ausgelesen und in der Darstellung verwendet (siehe Verb-Darstellung).

## Anzeige: Hauptversion (`satzspiel.html`)

- **Getrennt oder gemischt** (Einstellung „Subjekt, Verb und Objekt gemischt anzeigen“):
  - Aus (Standard): drei Reihen Subjekt, Verb, Objekt.
  - An: alle Bubbles in einer Reihe, zufällige Reihenfolge. Die Reihenfolge bleibt beim Neuzeichnen stabil und ändert sich nur, wenn ein Wort ersetzt wird.
- **Subjekt und Objekt:** nur dünner grauer Rand (1px), keine Füllung.
- **Verb:** nur dünner Rand (1px) in der Gruppenfarbe, keine Füllung.
  - Gruppe 1 (-er): grün. Gruppe 2 (-ir mit -iss-): blau. Gruppe 3 (unregelmäßig): rot.
  - Markierung `spelling`: gelbe Unterstreichung, 1px.
  - Markierung `big4`: schwarzer Außenring, 1px.
- **Deutsche Übersetzung** (Einstellung):
  - „in der Bubble“ (Standard): klein unter dem französischen Wort.
  - „als Tooltip (beim Hover)“: nur das französische Wort sichtbar, Übersetzung beim Überfahren mit der Maus.
    - Subjekt und Objekt zeigen im Tooltip die deutsche Übersetzung.
    - Verben zeigen im Tooltip immer den französischen Infinitiv (z. B. `manger`, `parler avec`). Das gilt auch im Modus „in der Bubble“.
    - Zusätzlich die Option „Im Tooltip bei Verben auch die Übersetzung des Infinitivs“ (Standard an, wirkt nur im Tooltip-Modus): dann `manger = essen`.
    - Auf Touch-Geräten gibt es keinen Hover, dort zeigt der Tooltip nichts.

## Hilfsknöpfe Endungen

- Eine senkrechte Spalte **rechts neben dem gesamten Spielbereich** (Wörter, Eingabefelder, Liste, Einstellungen). Sie bleibt beim Scrollen sichtbar. Auf schmalen Bildschirmen (unter 700px) rutscht sie unter den Spielbereich.
- Drei Knöpfe: **-er**, **-iss-ir**, **-re**. Die Ränder von **-er** (grün) und **-iss-ir** (blau) zeigen den Verbtyp. **-re** hat keinen farbigen Rand (neutraler Knopf).
- Jeder Knopf zeigt in einem Tooltip die Standardendungen des Verbtyps mit einem Beispiel (parler, finir, attendre). Der Tooltip öffnet sich nach links.
- Anzeige bei Hover mit der Maus, bei Klick oder Tipp auf Touch-Geräten. Ein Klick außerhalb schließt den Tooltip.

## Einstellungen

- Anzahl Subjekte und Objekte (Standard 10). Verben sind immer doppelt so viele.
- Pronomen als Subjekt: ein/aus
- Verben mit Präposition: ein/aus
- Deutsche Übersetzung: in der Bubble / als Tooltip (beim Hover)
- Im Tooltip bei Verben auch die Übersetzung des Infinitivs: ein/aus
- Subjekt, Verb und Objekt gemischt anzeigen: ein/aus
- Richtigen Satz vor dem Eintragen kurz zeigen: ein/aus (Standard aus)
- Feldbezeichnungen (Subjekt/Verb/Objekt): ein/aus
- Die Einstellungen werden im Browser gespeichert (localStorage).
- Nomen mit Mehrzahl in der Liste erscheinen gemischt in Ein- und Mehrzahl. Nomen ohne Mehrzahl erscheinen nur in der Einzahl.

## Kinderversion (`satzspiel-kinder.html`)

- Die Wörter sind **Ballone**, die langsam auf und ab schweben. Jeder Ballon hat eine eigene Geschwindigkeit und Phase.
- Farben als Füllung: Subjekt blau, Objekt orange, Verb nach Gruppe (grün, lila, rot). Markierungen: gelbe Unterstreichung bei `spelling`, dunkler Rahmen bei `big4`.
- Reihen heißen „Wer?“, „Tut was?“, „Was?“. Die Eingabekästchen tragen dieselben Namen.
- Einstellungen in einem Fenster hinter dem ⚙️-Knopf oben rechts. Dieselben Optionen wie in der Hauptversion, dazu „Alle Ballone gemischt schweben lassen“.
- Die Hilfsknöpfe stehen in der Spalte rechts, mit farbigem Rand nach Verbtyp.
- Richtige Sätze erscheinen als grüne Kärtchen mit Stern.
- Der Dialog für den richtigen Satz heißt „Super!“ und schließt nach 3 Sekunden oder bei Klick.
- Die Kinderversion hat keine eigene Logik. Änderungen an der Spiellogik müssen in beiden Dateien nachgezogen werden.

## Verbliste und Wortlisten

- **Nomen** (`nomen.txt`): `Deutsch=Französisch|Plural|Markierungen`, mit Artikel, z. B. `Frau=la femme`. Mehrzahl nur, wenn explizit mit `|` angegeben (`Auge=l'œil|les yeux`). Ohne Angabe nur Einzahl.
  - Markierung `agens` (kommagetrennt, optional): das Nomen ist ein Agens, also kann es im aktiven Satz Subjekt sein. Gemeint sind handelnde Wesen: Menschen, Menschengruppen, Tiere, Fabelwesen, Roboter. Ohne Markierung kein Agens. Naturkräfte (Sonne, Wind), Fahrzeuge und Gegenstände sind kein Agens. Format: `Frau=la femme||agens` (Plural leer, weil keine Mehrzahl).
  - Im Spiel: Subjekte kommen nur aus Pronomen oder Agens-Nomen. Nomen ohne Markierung erscheinen nur als Objekt. Gibt es in einer Liste keine Agens-Nomen, gibt es nur Pronomen als Subjekt.
- **Verben** (`verben.txt`): `Deutsch=Französisch|Gruppe|Markierungen`, z. B. `essen=manger|1|spelling`, `sprechen mit=parler avec|1`.
  - Gruppe: 1 (-er), 2 (-ir mit -iss-), 3 (unregelmäßig, -re, -oir, aller). Optional.
  - Markierungen (kommagetrennt, optional): `spelling`, `big4`.
  - Zeilen mit `#` sind Kommentare.
- **Standardlisten:** nomen.txt (ca. 158 Nomen mit Alltag, Essen, Körper, Stadt, Zeit, Menschen) und verben.txt (ca. 122 Verben, darunter die häufigsten). Die eingebauten Listen in den HTML-Dateien sind identisch.
- **Sets** (sets.json): Kapitel 1-3 für Verben und Nomen, sowie zwei lustige Sets (Lustig 1: Tiere, Essen, Fantasie; Lustig 2: Alltag und Chaos) in fun/.
- Die Dateien werden beim Start geladen, wenn die Seite über einen Webserver läuft. Sonst greift die eingebaute Standardliste, die identisch ist. Über die Einstellungen lassen sich Listen per Dateiauswahl laden.
- Reflexive Verben (`se laver`) sind noch nicht unterstützt und nicht in der Liste.

## Technik

- Je eine HTML-Datei ohne externe Abhängigkeiten. Läuft lokal im Browser.
- Drag & Drop über Pointer Events, damit es auch auf Tablets funktioniert.

## Offen / später

- Reflexive Verben (`se`), siehe `verb-markierungen.md`.
- Mehr Verben, z. B. `acheter` und `appeler` mit Rechtschreibmarkierung.
- Kinderversion: Unterstreichung bei `spelling` noch 4px (Hauptversion 1px). Entscheidung offen.
- Gemeinsame Spiellogik in einer Datei auslagern, damit beide Versionen nicht auseinanderlaufen.
