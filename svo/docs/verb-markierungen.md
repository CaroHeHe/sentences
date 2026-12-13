# Verb-Markierungen

Die Verb-Markierungen sind teilweise umgesetzt.

## 1. Die drei Hauptgruppen (Randfarbe)

- **Grün – 1. Gruppe (Verben auf -er):** Die regelmäßigsten und häufigsten Verben, z. B. parler, aimer, manger. Grün signalisiert: „Alles läuft nach Plan.“
- **Blau – 2. Gruppe (Verben auf -ir mit Stammerweiterung -iss-):** Regelmäßige Verben wie finir (nous finissons) oder choisir. Blau steht für eine klare, ruhige Struktur.
- **Rot – 3. Gruppe (unregelmäßige Verben):** Alle Verben auf -re, -oir, unregelmäßige Verben auf -ir (wie partir, venir) sowie aller. Rot ist die Signalfarbe: „Achtung, hier gibt es Ausnahmen!“

**Stand:** umgesetzt als dünner (1px) Rand in der Gruppenfarbe, keine Füllung.

## 2. Zusatz-Markierungen

- **Grün + gelber Marker (Besonderheiten bei -er):** Verben mit leichten Rechtschreibanpassungen, z. B. manger → nous mangeons, acheter → j'achète, appeler → j'appelle.
  - **Stand:** Markierung `spelling` gibt es. Umgesetzt als gelbe Unterstreichung. In der Liste bisher nur `manger`. `acheter` und `appeler` fehlen noch.
- **Rot + schwarzer Rahmen (Big Four und Modalverben):** être, avoir, aller, faire sowie pouvoir, vouloir, devoir, savoir.
  - **Stand:** Markierung `big4` gibt es. Umgesetzt als schwarzer Außenring. In der Liste bisher `faire`, `avoir`, `avoir besoin de`. `être`, `aller`, `pouvoir` und die übrigen fehlen noch.
- **Kleines „S“ oder Pfeil (reflexive Verben):** Verben mit se, z. B. se laver, se lever. Unabhängig von der Farbgruppe.
  - **Stand:** noch nicht umgesetzt. Die Liste hat keine reflexiven Verben. Dafür fehlen Konjugation mit me/te/se/nous/vous/se und die Elision von me/te/se.

## Stand der Verbliste

- Format: `Deutsch=Französisch|Gruppe|Markierungen`. Alle 28 Verben haben eine Gruppe.
- Die Verben werden mit Gruppe und Markierungen eingelesen und angezeigt.
- Hauptversion: Rand 1px in der Gruppenfarbe, `spelling` als 1px-Unterstreichung, `big4` als 1px-Ring.
- Kinderversion: Verben als gefärbte Ballone nach Gruppe. `spelling` ist dort noch 4px dick (offen).
- Die Hilfsknöpfe -er, -iss-ir und -re haben den Gruppenfarben entsprechend einen farbigen Rand (grün, blau, rot).
