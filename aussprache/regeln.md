# Ausspracheregeln Französisch

Grundlage für die Übung `aussprache.html` und für die Anwendung auf neue Wörter und Texte.

Die Regeln gelten für die **Wortform**. Wörter werden nicht in Gruppen einsortiert. Die Übung wendet alle Regeln auf jedes Wort in `woerter.txt` an. Ausnahmen stehen in `ausnahmen.txt`.

## Regel 1: Stummer Endkonsonant

Endkonsonanten bleiben meist stumm, wenn sie am Wortende stehen und kein Vokal folgt.

- Typisch stumm am Wortende: **-d, -p, -s, -t, -x, -z** (salut, grand, trop, nez, prix)
- Plural **-s** oder **-x** alleinstehend: in der Regel nicht gesprochen (chats, chevaux)
- Stehen mehrere Endkonsonanten aus d, p, s, t, x, z am Schluss, sind **alle** stumm (z. B. chats, amis: -ts stumm; grands: -ds stumm).

**Anwendung:** Endet das Wort auf d, p, s, t, x oder z, ist der Endkonsonant stumm, außer das Wort steht in den Ausnahmen (Wert `spoken`).

## Regel 2: Endung -es

- **e und s sind stumm** (livres, amies, tables).

**Anwendung:** Endet das Wort auf -es (und ist länger als drei Buchstaben), sind e und s grau.

## Regel 3: Endung -ez

- **z ist stumm**, das **e klingt wie é** (nez, chez, parlez).

**Anwendung:** Endet das Wort auf -ez, ist z grau, das e klingt wie é. Über dem e schwebt ein é.

## Regel 4: Infinitiv auf -er

- Das **-r** ist meist nicht gesprochen.
- Das **-er** klingt wie **é**.

**Anwendung:** Jedes Wort auf -er gilt als Infinitiv, außer es steht in den Ausnahmen mit dem Wert `nomen` (z. B. Nomen wie dîner oder boulanger). Dann sind e und r grau, über dem e schwebt ein é.

## Regel 4b: -er bei Nomen, Adjektiven und einsilbigen Wörtern

- Nur die Infinitive auf -er klingen wie é (parler, manger, aimer).
- Nomen und Adjektive auf -er werden in der Regel wie é gesprochen: boulanger (Bäcker), papier (Papier), premier (erster), dernier (letzter), léger (leicht).
- Einsilbige Wörter: das er wird ausgesprochen: la mer (das Meer), le fer (das Eisen), cher (teuer/lieb), hier (gestern), fier (stolz).
- Wörter mit -ver oder -fer am Ende: l’hiver (der Winter), l’enfer (die Hölle).
- Einige weitere Nomen und Adjektive: amer (bitter), le cancer (Krebs), le revolver (Revolver), le pullover (Pullover). Das Wort endet auf -er und wird als er gesprochen.
- Diese Wörter stehen in der Ausnahmeliste mit Wert nomen. Sie bekommen keinen é-Rahmen.

## Regel 5: Auslaut c

- Das **c** am Wortende wird **gesprochen**.
- **Ausnahme:** Folgt auf das c ein Nasal (n oder m), ist das **c stumm**.: Vokal plus n oder m (an, am, en, em, in, im, on, om, un, um), z. B. banc, blanc, franc.

**Anwendung:** Endet das Wort auf c: Steht davor n oder m? Ja → c stumm, Nasal unterstreichen. Nein → c gesprochen.

## Regel 6: u als ü

- Ein **u** wird als **ü** gesprochen (sud, bus, public, salut).
- **Ausnahme:** u in den Lauten **ou, eu, au** und **u nach q** wird nicht als ü gesprochen (tout, deux, chaud, quand).
- **Nasal:** u in un und um ist Teil des Nasals (ä(ng)), kein ü (un, parfum, lundi).

**Anwendung:** Im Wort jedes u prüfen. Steht davor o, e, a oder q, kein ü. Sonst ü. Über dem u schwebt ein ü.

## Regel 7: Laut ch

- **ch: sch** (normal) [ʃ], besonders wenn ein Vokal folgt (chat, chaud, chocolat, chercher).
- **ch: k** [k] bei griechischen Wörtern, oder wenn l, n oder r nach ch folgt (chronologie, technique, chœur).
- **ch: tsch** [tʃ], fast nur bei Fremdwörtern (sandwich, match, caoutchouc).

**Anwendung:** Standardmäßig: vor l, n, r → k; nach t (tch) → tsch; sonst sch. Abweichungen stehen in den Ausnahmen (Werte `sch`, `k`, `tsch`). Der Laut steht als kleiner Text über dem c.

## Regel 8: Vokale am Wortende

- **a, i, o, u, y** werden am Wortende deutlich gesprochen (ça, ici, moto, menu).
- **Vokalverbindungen** klingen am Ende klar: au/eau (o), ai (ä/e), oi (wa), ou (u) (bateau, vrai, trois, bijou).
- **Nasal am Ende:** an/en, in/ain/ein, on, un (ohne folgenden Vokal) werden nasal gesprochen (pain, lion).
- **é** (oft auch è) am Wortende wird gesprochen (café, marché).

## Regel 9: Stummes e am Wortende

- **Grundregel:** Ein gesprochenes e wird in der Regel als ö ausgesprochen (Schwa [ə]).
- **Ausnahme geschlossene Silbe:** Steht das e in einer geschlossenen Silbe (die Silbe endet auf einen Konsonanten), bleibt es ein e. Die Übung zeigt dann die Annotation e.
- Normales **e** am Wortende ist stumm (table, porte, je parle, il parle). Es sorgt oft dafür, dass der Konsonant davor hörbar wird.
- **e als ö:** Einsilbige Wörtchen **le** (der), **je** (ich), **me** (mich/mir), **te** (dich/dir), **se** (sich), **que** (dass/was) sprechen das e als ö (kurzes Schwa [ə]).
- Vor einem Vokal fällt es oft weg (Elision: l’ami, j’ai).
- **Wortinneres:** Zwischen Konsonanten fällt das e im schnellen Sprechen oft weg, sofern keine zu schwere Konsonantenhäufung entsteht (samedi → „sam’di“).
- **Drei-Konsonanten-Regel (loi des trois consonnes):** Ein eigentlich stummes e in der Wortmitte wird nicht stumm, wenn es sonst eine Häufung von 3 oder mehr Konsonanten ergäbe. Die Regel sagt nur, dass das e nicht stumm wird. Wie es ausgesprochen wird, bestimmt eine andere Regel. Die Buchstabengruppe ch zählt dabei als ein Konsonant, ebenso doppelte Konsonanten (tt, nn, mm, ll).

## Regel 10: Nasalvokale

- **[ɑ̃]** geschrieben an, am, en, em (blanc, temps, enfant).
- **[ɔ̃]** geschrieben on, om (bon, nom).
- **[ɛ̃]** geschrieben in, im, ain, aim, ein, eim (vin, pain, plein).
- **[œ̃]** geschrieben un, um (brun, lundi). In weiten Teilen Frankreichs klingt das heute wie [ɛ̃]. Viele zählen deshalb nur drei Nasalvokale. In der Westschweiz oder in Belgien wird der Unterschied teils noch gehört.

**Wann ein Vokal nasal gesprochen wird:**

- **Nasal:** Ein Vokal vor n oder m wird nasal, wenn das n oder m das Wortende bildet oder direkt vor einem anderen Konsonanten steht (außer n oder m). Das n oder m wird dann nicht als eigener Konsonant gesprochen.
- **Oral:** Folgt auf n oder m ein Vokal oder doppeltes nn / mm, bleibt der Vokal oral und das n bzw. m wird mitgesprochen (bonne, ami).
- **Vor p und b:** Statt n schreibt man vor p oder b meist m (temps, pompier).

**Anwendung:** Steht vor einem n oder m ein Vokal, und folgt auf das n oder m das Wortende oder ein anderer Konsonant (nicht n/m), ist der Vokal nasal und das n oder m stumm. Die Schilder nennen den Nasal („Nasalvokal: an“). Folgt ein Vokal oder nn/mm, bleibt der Vokal oral.

## Regel 11: Stummes h am Anfang

- Ein **h am Wortanfang** ist stumm (homme, heure, hôtel, hiver). Es wird grau gefärbt.
- Das gilt auch für das h aspiré (haut). Es verhindert nur Elision und Bindung, ist aber trotzdem stumm.

**Lautangabe über dem Nasal (ng):**

- **o(ng):** on, om (bon, nom, lion, pompier)
- **a(ng):** an, am, en, em (blanc, chambre, enfant, temps)
- **ä(ng):** in, im, ain, aim, ein, eim, yn, ym, en nach i, é, y (vin, pain, faim, plein, bien)
- **ä(ng):** un, um (un, parfum)

**Kein Nasal:**

- bei doppeltem nn oder mm (bonne)
- wenn ein Selbstlaut (a, e, i, o, u) auf das n oder m folgt (ami)
- wenn Vokal und n oder m in getrennten Silben stehen (ami, a|mi)

## Regel 12: gu vor e oder i

- Das **u** vor **e** oder **i** ist stumm. Es dient nur dazu, das g hart wie ein deutsches g (Garten) klingen zu lassen (guerre, guitare, guide, guichet).

**Anwendung:** Steht u nach g und vor e oder i, ist das u grau. Es bekommt kein ü.

## Zahl huit

- **huit** (acht): das t wird gesprochen, wenn das Wort allein steht oder vor einem Wort mit Vokal (Liaison, z. B. huit ans). Sonst bleibt das t stumm.
- Die Übung prüft nur einzelne Wörter. Die Liaison vor einem Vokal kann sie deshalb nicht selbst erkennen; der Hinweis steht im Grund des Schilds.

## Regel 15: l mouillé

- **-il** und **-ill-** nach Vokal (a, e, o, u): das l wird nicht als l gesprochen, sondern als j. Der Vokal davor behält seinen Klang (soleil: so-lej; travailler: tra-wa-je; feuille: föj).
- **-ille** nach Konsonant: wie ein langes i mit weichem j am Ende (fille: fij; famille: fa-mij).
- **Ausnahmen** (normales l): ville, mille, tranquille, fil, il. Sie stehen in der Ausnahmeliste mit dem Hinweis „Ausnahme vom l mouillé“.

## Reine Vokalkombinationen

Diese Buchstabenpaare werden immer gleich gesprochen. Sie werden als Gruppe mit Rahmen und schwebendem Laut angezeigt.

- **ou**: wird als u gesprochen (wie in Buch).
- **au** und **eau**: werden als geschlossenes o gesprochen (wie in Boot).
- **ai** und **ei**: werden als offenes ä gesprochen (wie in Bär). Vor n oder m gilt der Nasal-Hinweis (Regel 10).
- **eu**, **œu** und **oeu**: werden als ö gesprochen (wie in schön, Hölle, bœuf).
- **oi**: wird als oa gesprochen (wie in Koala).
- **ui**: wird als üi gesprochen. Das u gehört zu ui und bekommt kein eigenes ü. Nach g und vor e oder i ist das u stumm (siehe Regel 12).

## Regionale Aussprache: einsilbige Wörter auf -p

- Bei vielen einsilbigen Wörtern auf **-p** wird das p gesprochen, besonders im Süden Frankreichs (z. B. cap).
- Offen: ob andere einsilbige Wörter auf -p (z. B. trop, loup) ebenfalls als gesprochen gelten sollen.

## Ausnahmen

Datei `aussprache/ausnahmen.txt`, Format `wort|wert`:

- `spoken` / `silent`: Endkonsonant wird gesprochen / ist stumm (überschreibt Regel 1)
- `sch` / `k` / `tsch`: Laut des ch (überschreibt Regel 7)
- `nomen`: Wort auf -er ist kein Infinitiv (überschreibt Regel 4)
- `stumm:<buchstaben>`: diese Buchstaben sind im Wort stumm, z. B. `stumm:l` für fils. Die Werte lassen sich mit + verbinden, z. B. `stumm:l+spoken` (fils: l stumm, s gesprochen)

Jede Ausnahme braucht eine Begründung (dritte Spalte).

Bisher eingetragen: cap (Okzitanisch, p gesprochen), bus (modernes Lehrwort, s gesprochen), sud (d gesprochen, aus dem Altenglischen entlehnt), fils (l stumm, s gesprochen, historisch vereinfacht); orchestre, psychologue, chœur (ch = k, altgriechisch); sandwich, match, caoutchouc (ch = tsch).

Offen: weitere Ausnahmenlisten des Projekts.

## Silbentrennung (Heuristik)

- Jede Vokalgruppe ist ein Silbenkern (ai, eau, ou, eu zählen als eine Gruppe).
- Ein stummes e am Wortende und stummes -es bildet keine Silbe (table, femmes). Endungen -er und -ez bleiben mit e als Silbenkern (par|ler, par|lez).
- Zwischen zwei Kernen: bei einem Konsonanten geht er zur nächsten Silbe (a|mis). Bei zwei Konsonanten wird getrennt (man|ger), außer die Gruppe ist pl, bl, cl, fl, gl, pr, br, cr, dr, fr, gr, tr, vr oder ch, ph, th, gn (pu|blic).
- Bei drei Konsonanten bleibt der letzte bei der nächsten Silbe (sand|wich).
- Die Trennung ist eine Näherung. Genauer sind Trennmuster-Bibliotheken (z. B. Hyphenopoly.js oder Pyphen), die nicht eingebaut sind.
- Anzeige: senkrechter Strich | zwischen den Silben.

## Vorgehen bei neuen Wörtern oder Texten

1. Wortende prüfen: -er (Regel 4), -ez (Regel 3), -es (Regel 2), c (Regel 5), d/p/s/t/x/z (Regel 1).
2. u prüfen (Regel 6), ch prüfen (Regel 7).
3. Ausnahmen prüfen (`ausnahmen.txt`).
4. Ergebnis darstellen: grau = stumm, Nasal vor stummem c (Schild), é über e (-er, -ez), ü über u, Laut über ch. Gesprochene Buchstaben bleiben schwarz.
5. Bei Endungen, die keine Regel haben (z. B. auf e, r, l, f), gibt es nichts zu färben.
