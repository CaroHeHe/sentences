# Satz-Baukasten Französisch

Ein Lernspiel für einfache französische Aussagesätze: Subjekt – Verb – Objekt, z. B. `Je mange une pomme.` oder `La fille parle avec la femme.`

Die Wörter werden als Bubbles angezeigt und per Drag & Drop (Maus, Touch, Stift) in die drei Felder gezogen. Ist der Satz korrekt, wird er in die Liste eingetragen.

## Dateien

| Datei | Inhalt |
| --- | --- |
| `satzspiel.html` | Hauptversion mit Rand-Stil, Einstellungen, Endungen-Hilfe |
| `satzspiel-kinder.html` | Kinderversion mit schwebenden Ballonen |
| `nomen.txt` | Nomen-Liste, Format `Deutsch=Französisch` (z. B. `Frau=la femme`) |
| `verben.txt` | Verb-Liste, Format `Deutsch=Französisch\|Gruppe\|Markierungen` (z. B. `essen=manger\|1\|spelling`) |
| `docs/anforderungen.md` | Alle Anforderungen und Entscheidungen |
| `docs/verb-markierungen.md` | Verbgruppen und Markierungen |
| `manifest.webmanifest`, `sw.js`, `icon.svg` | Installation als App und Offline-Betrieb (Hauptversion) |

## Starten

**Am Computer:** Doppelklick auf `satzspiel.html` oder `satzspiel-kinder.html`. Die eingebaute Standardliste wird dann verwendet.

**Mit eigenen Wortlisten oder auf dem Handy:** Die Dateien über einen Webserver öffnen, dann werden `nomen.txt` und `verben.txt` beim Start geladen. Beispiel im Projektordner:

```
python -m http.server 8000
```

Danach im Browser `http://localhost:8000/satzspiel.html` öffnen.

**Auf dem Handy:** Die Dateien müssen über HTTPS erreichbar sein, z. B. über GitHub Pages oder Netlify.
- iPhone (Safari): Teilen → „Zum Home-Bildschirm“.
- Android (Chrome): Menü → „App installieren“.

## Wortlisten anpassen

- Eine Zeile pro Eintrag, `#` leitet einen Kommentar ein.
- Nomen mit Artikel: `Frau=la femme`. Mehrzahl nur, wenn sie mit `|` angegeben wird: `Auge=l'œil|les yeux`. Ohne Angabe gibt es nur die Einzahl.
- Agens (Nomen, das im aktiven Satz Subjekt sein kann, z. B. Menschen, Tiere, Fabelwesen): Markierung `agens` im dritten Feld, das zweite Feld bleibt für die Mehrzahl leer: `Frau=la femme||agens`. Ohne Markierung gilt das Nomen nicht als Agens (z. B. `Brot=le pain`).
- Verben in der Grundform. Gruppe 1 (-er), 2 (-ir mit -iss-), 3 (unregelmäßig). Markierungen: `spelling`, `big4`.
- Präpositionsverben mit der Präposition dahinter: `sprechen mit=parler avec|1`.

Alle Details zu Spielregeln, Einstellungen und Prüfung stehen in `docs/anforderungen.md`.

## Entwicklung

- Die Spiellogik steht in beiden HTML-Dateien getrennt. Änderungen an der Logik müssen in beiden nachgezogen werden.
- Der Stand der Anforderungen wird in `docs/` gepflegt.
