# Ausspracheregeln Französisch

Grundlage für die Übung `aussprache.html` und für die Anwendung auf neue Wörter und Texte.

Die Regeln gelten für die **Wortform**. Wörter werden nicht in Gruppen einsortiert. Die Übung wendet alle Regeln auf jedes Wort in `woerter.txt` an. Ausnahmen stehen in `ausnahmen.txt`.

Die Regeln sind in vier Gruppen geordnet:

1. Stumme Buchstaben
2. é als Endung
3. Aussprache einzelner Buchstaben
4. Aussprache von Buchstabenkombinationen

---

## 1. Stumme Buchstaben

### Stummer Endkonsonant

Endkonsonanten bleiben meist stumm, wenn sie am Wortende stehen und kein Vokal folgt.

- Typisch stumm am Wortende: **-d, -p, -s, -t, -x, -z** (salut, grand, trop, nez, prix)
- Plural **-s** oder **-x** alleinstehend: in der Regel nicht gesprochen (chats, chevaux)
- Stehen mehrere Endkonsonanten aus d, p, s, t, x, z am Schluss, sind **alle** stumm (z. B. chats, amis: -ts stumm; grands: -ds stumm).

**Anwendung:** Endet das Wort auf d, p, s, t, x oder z, ist der Endkonsonant stumm, außer das Wort steht in den Ausnahmen (Wert `spoken`).

### Endung -es

- **e und s sind stumm** (livres, amies, tables).

**Anwendung:** Endet das Wort auf -es (und ist länger als drei Buchstaben), sind e und s grau.

### Stummes e am Wortende

- Normales **e** am Wortende ist stumm (table, porte, je parle, il parle). Es sorgt oft dafür, dass der Konsonant davor hörbar wird.
- Vor einem Vokal fällt es oft weg (Elision: l’ami, j’ai).

**Anwendung:** Endet das Wort auf e (und ist länger als zwei Buchstaben), ist das e grau. Ausnahmen sind die einsilbigen Wörtchen le, je, me, te, se, que (siehe Gruppe 3) und Wörter mit Ausnahme-Eintrag.

### Stummes e in der Wortmitte

- **Wortinneres:** Ein e im Wortinneren kann nur stumm sein, wenn es am Ende einer Silbe steht (sa|me|di → „sam’di“). Die Silbentrennung entscheidet darüber, nicht nur die Lage zwischen Konsonanten.
- **Geschlossene Silbe:** Ein e in einer geschlossenen Silbe (die Silbe endet auf einen Konsonanten) ist kein stummes e (vert, perte, herbe). Es bleibt e.
- **Drei-Konsonanten-Regel (loi des trois consonnes):** Ein e am Silbenende in der Wortmitte wird nicht stumm, wenn es sonst eine Häufung von 3 oder mehr Konsonanten ergäbe. In geschlossener Silbe gilt diese Regel nicht, dort ist das e ohnehin kein stummes e (vert). Die Regel sagt nur, dass das e nicht stumm wird. Wie es ausgesprochen wird, bestimmt eine andere Regel. Die Buchstabengruppe ch zählt dabei als ein Konsonant, ebenso doppelte Konsonanten (tt, nn, mm, ll).

### Stummes h am Anfang

- Ein **h am Wortanfang** ist stumm (homme, heure, hôtel, hiver). Es wird grau gefärbt.
- Das gilt auch für das h aspiré (haut). Es verhindert nur Elision und Bindung, ist aber trotzdem stumm.

### Auslaut c nach Nasal

- Das **c** am Wortende wird **gesprochen**.
- **Ausnahme:** Folgt auf das c ein Nasal (Vokal plus n oder m: an, am, en, em, in, im, on, om, un, um), z. B. banc, blanc, franc, ist das **c stumm**. Der Nasal davor wird im Schild genannt.

**Anwendung:** Endet das Wort auf c: Steht davor n oder m? Ja → c stumm, Nasal unterstreichen. Nein → c gesprochen.

### Stummes u (gu, qu)

- Das **u** nach g und vor e oder i ist stumm. Es dient nur dazu, das g hart wie ein deutsches g (Garten) klingen zu lassen (guerre, guitare, guide, guichet).
- Das **u** nach q ist stumm (qui, quand, question, quatre). Siehe Gruppe 4.

### Stummes i bei -il und -ill-

- Nach Vokal wird das **i** vor dem l stumm (soleil, travailler, feuille). Siehe Gruppe 4.

### Stummes t bei huit

- **huit** (acht): das t wird gesprochen, wenn das Wort allein steht oder vor einem Wort mit Vokal (Liaison, z. B. huit ans). Sonst bleibt das t stumm.
- Die Übung prüft nur einzelne Wörter. Die Liaison vor einem Vokal kann sie deshalb nicht selbst erkennen; der Hinweis steht im Grund des Schilds.

---

## 2. é als Endung

### Infinitiv auf -er

- Das **-r** ist meist nicht gesprochen.
- Das **-er** klingt wie **é**.

**Anwendung:** Jedes Wort auf -er gilt als Infinitiv (parler, manger, aimer), außer es steht in den Ausnahmen mit dem Wert `nomen`. Dann sind e und r grau, über dem e schwebt ein é.

### Nomen und Adjektive auf -er

- Nomen und Adjektive auf -er werden in der Regel wie é gesprochen: boulanger (Bäcker), papier (Papier), premier (erster), dernier (letzter), léger (leicht).

### Einsilbige Wörter und Ausnahmen auf -er

- Einsilbige Wörter auf -er: das er wird ausgesprochen (allgemeine Regel): la mer (das Meer), le fer (das Eisen), cher (teuer/lieb), hier (gestern), fier (stolz).
- Nomen mit -ver oder -fer am Ende: das er wird gesprochen (l’hiver, l’enfer).
- Verben auf -ver oder -fer (trouver, sauver, lever) bleiben bei é: das r ist stumm. Sie stehen in einer Liste, die Nomen von Verben trennt.
- Einige weitere Wörter: amer (bitter), le cancer (Krebs), le revolver (Revolver), le pullover (Pullover, direkter Anglizismus).
- Diese Wörter stehen in der Ausnahmeliste mit Wert `nomen`. Das er wird gesprochen, sie bekommen keinen é-Rahmen.

### Endung -ez

- **z ist stumm**, das **e klingt wie é** (nez, chez, parlez).

**Anwendung:** Endet das Wort auf -ez, ist z grau, das e klingt wie é. Über dem e schwebt ein é.

---

## 3. Aussprache einzelner Buchstaben

### u als ü

- Ein **u** wird als **ü** gesprochen (sud, bus, public, salut).
- **Ausnahme:** u in den Lauten **ou, eu, au** und **u nach q** wird nicht als ü gesprochen (tout, deux, chaud, quand). Siehe Gruppe 4.
- **Nasal:** u in un und um ist Teil des Nasals (ä(ng)), kein ü (un, parfum, lundi).

**Anwendung:** Im Wort jedes u prüfen. Steht davor o, e, a oder q, kein ü. Sonst ü. Über dem u schwebt ein ü.

### c vor e, i, y und ç

- **c vor e, é, è, ê, ë, i, î, ï, y** klingt weich wie **s** (difficile, cerise, citron). Die Übung zeigt die Annotation s (weich) nur über dem c; der Vokal danach liegt außerhalb des Rahmens.
- **c vor a, o, u und Konsonant** klingt hart wie **k** (carte, café, classe, clair). Die Übung zeigt die Annotation k (hart).
- **ç** steht nur vor a, o, u und klingt **s** (leçon, français). Ohne Cedille wäre c vor a, o, u ein **k** (garçon wäre sonst gar-kon).

### ng am Wortende

- **ng am Wortende** klingt wie ŋ (wie in Ring): parking, camping, meeting. Eigene Regel, kein Nasal.

### y zwischen Vokalen

- **ay** führt zu aij, ai wird zu ä/e → **ej** (payer, rayer, essayer). Die Übung zeigt die Annotation ej über dem Rahmen aus a und y.
- **oy** führt zu oij, oi wird zu ua → **uaj** (voyage, joyeux, noyau). Die Übung zeigt die Annotation uaj.
- **uy** führt zu uij, ui wird zu üi → **üij** (appuyer, bruyant, ennuyer). Die Übung zeigt die Annotation üij.
- **Andere y zwischen zwei Vokalen** werden als **i + j** gedacht: das erste i gehört zum Vokal davor, das zweite klingt wie deutsches j vor dem folgenden Vokal.

### g vor e, i, y

- **g vor e, é, è, ê, i, y** klingt weich wie **sch** (voyage, rouge, génial). Die Übung zeigt die Annotation sch (weich).
- **geo und gea:** Das g klingt weich wie sch, das e wird nicht ausgesprochen (pigeon: Taube; nous mangeons: wir essen).
- **ga, go, gu:** das g klingt hart wie deutsch g (gare, gorge, gros). Die Übung zeigt die Annotation g (hart).
- **gue:** das u wird nicht ausgesprochen, das g klingt hart, das e wird nicht ausgesprochen (langue, fatigue).
- **gu vor e oder i:** das g bleibt hart, das u ist stumm (siehe Gruppe 4).

### v als w

- **v** wird wie deutsch **w** gesprochen (wie in Wasser): vous, avec, vrai.

**Anwendung:** Jedes v bekommt die Annotation w.

### Vokale am Wortende

- **a, i, o, u, y** werden am Wortende deutlich gesprochen (ça, ici, moto, menu).
- **é** wird als **e** gesprochen (café, été, élève). Die Übung zeigt die Annotation e über dem é.
- **è** am Wortende wird gesprochen (marché, père).

### e als ö oder e

- **Grundregel:** Ein gesprochenes e wird in der Regel als ö ausgesprochen (Schwa [ə]).
- **Ausnahme geschlossene Silbe:** Steht das e in einer geschlossenen Silbe (die Silbe endet auf einen Konsonanten), bleibt es ein e. Die Übung zeigt dann die Annotation e.
- **Einsilbige Wörtchen:** le (der), je (ich), me (mich/mir), te (dich/dir), se (sich), que (dass/was), ce (dieser), de (von), ne (nicht) sprechen das e als ö (kurzes Schwa [ə]).

**Anwendung:** Die Übung zeigt bei einem gesprochenen e in offener Silbe die Annotation ö, in geschlossener Silbe die Annotation e.

### c am Wortende

- Das **c** am Wortende wird gesprochen, außer es folgt ein Nasal (siehe Gruppe 1).

---

## 4. Aussprache von Buchstabenkombinationen

### ch

- **ch: sch** (normal) [ʃ], besonders wenn ein Vokal folgt (chat, chaud, chocolat, chercher).
- **ch: k** [k] bei griechischen Wörtern, oder wenn l, n oder r nach ch folgt (chronologie, technique, chœur).
- **tch: tsch** [tʃ]: die Gruppe tch wird immer als tsch gesprochen (match, tchèque, tchat).
- **ch: tsch** [tʃ], sonst fast nur bei Fremdwörtern (sandwich, caoutchouc).

**Anwendung:** Standardmäßig: vor l, n, r → k; nach t (tch) → tsch; sonst sch. Abweichungen stehen in den Ausnahmen (Werte `sch`, `k`, `tsch`). Der Laut steht als kleiner Text über dem ch.

### Nasalvokale

- **[ɑ̃]** geschrieben an, am, en, em (blanc, temps, enfant).
- **[ɔ̃]** geschrieben on, om (bon, nom).
- **[ɛ̃]** geschrieben in, im, ain, aim, ein, eim (vin, pain, plein).
- **[œ̃]** geschrieben un, um (brun, lundi). In weiten Teilen Frankreichs klingt das heute wie [ɛ̃]. Viele zählen deshalb nur drei Nasalvokale. In der Westschweiz oder in Belgien wird der Unterschied teils noch gehört.

**Wann ein Vokal nasal gesprochen wird:**

- **Nasal:** Ein Vokal vor n oder m wird nasal, wenn das n oder m das Wortende bildet oder direkt vor einem anderen Konsonanten steht (außer n oder m). Das n oder m wird dann nicht als eigener Konsonant gesprochen.
- **Oral:** Sobald nach dem n oder m ein Vokal steht (wie das e in une, ami), gibt es keinen Nasal. Der Vokal davor bleibt oral und das n bzw. m wird mitgesprochen. Dasselbe gilt bei doppeltem nn / mm (bonne).
- **Vor p und b:** Statt n schreibt man vor p oder b meist m (temps, pompier).

**Anwendung:** Steht vor einem n oder m ein Vokal, und folgt auf das n oder m das Wortende oder ein anderer Konsonant (nicht n/m), ist der Vokal nasal und das n oder m stumm. Die Schilder nennen den Nasal („Nasalvokal: an“). Folgt ein Vokal oder nn/mm, bleibt der Vokal oral.

**Laut über dem Nasal (ng):**

- **o(ng):** on, om (bon, nom, lion, pompier)
- **a(ng):** an, am, en, em (blanc, chambre, enfant, temps)
- **ä(ng):** in, im, ain, aim, ein, eim, yn, ym, en nach i, é, y (vin, pain, faim, plein, bien)
- **ä(ng):** un, um (un, parfum)

**Kein Nasal:**

- bei doppeltem nn oder mm: der Vokal davor bleibt offen (bonne, femmes, homme, donner). Das gilt als allgemeine Regel, nicht als Ausnahme.
- wenn ein Selbstlaut (a, e, i, o, u) auf das n oder m folgt (ami)
- wenn Vokal und n oder m in getrennten Silben stehen (ami, a|mi)

### Reine Vokalkombinationen

Diese Buchstabenpaare werden immer gleich gesprochen. Sie werden als Gruppe mit Rahmen und schwebendem Laut angezeigt.

- **ou**: wird als u gesprochen (wie in Buch).
- **au** und **eau**: werden als geschlossenes o gesprochen (wie in Boot).
- **ai** und **ei**: werden als offenes ä gesprochen (wie in Bär). Bei **ai** steht die Annotation „ä/e“. Vor n oder m gilt der Nasal-Hinweis.
- **eu**, **œu** und **oeu**: werden als ö gesprochen (wie in schön, Hölle, bœuf).
- **oi**: wird als oa gesprochen (wie in Koala).
- **ui**: wird als üi gesprochen. Das u gehört zu ui und bekommt kein eigenes ü. Nach g oder q und vor l gilt das nicht (siehe unten).

### gu und qu

- **gu** vor e oder i: das u ist stumm, das g wird hart (guerre, guitare, guide, guichet). Rahmen mit schwebendem g.
- **qu**: wird als hartes **k** gesprochen, das u ist stumm (qui, quand, question, quatre). Rahmen mit der Annotation „k (hart)“.

### l mouillé

- **-il** und **-ill-** nach Vokal (a, e, o, u): das l wird nicht als l gesprochen, sondern als j. Der Vokal davor behält seinen Klang (soleil: so-lej; travailler: tra-wa-je; feuille: föj).
- **-ille** nach Konsonant: wie ein langes i mit weichem j am Ende (fille: fij; famille: fa-mij).
- **Bei oil** wird zuerst oi zu oa/ua verschmolzen. Danach gibt es kein il mehr, das l bleibt normal (toile, toilette, poil). Ausnahme: oeil (oei wird ö + j, das l wird j).
- **Ausnahmen** (normales l): ville, mille, tranquille (-ille nach Konsonant, aber normal). Sie stehen in der Ausnahmeliste mit dem Hinweis „Ausnahme vom l mouillé“. Bei fil und il gibt es keinen Vokal davor, deshalb ist das l dort normal und keine Ausnahme.

---

## Regionale Aussprache: einsilbige Wörter auf -p

- Bei vielen einsilbigen Wörtern auf **-p** wird das p gesprochen, besonders im Süden Frankreichs (z. B. cap).
- Offen: ob andere einsilbige Wörter auf -p (z. B. trop, loup) ebenfalls als gesprochen gelten sollen.

---

## Ausnahmen

Datei `aussprache/ausnahmen.txt`, Format `wort|wert|Begründung`. Jede Ausnahme braucht eine Begründung (dritte Spalte).

- `spoken` / `silent`: Endkonsonant wird gesprochen / ist stumm (überschreibt die Regel für den Endkonsonanten)
- `sch` / `k` / `tsch`: Laut des ch (überschreibt die Regel für ch)
- `nomen`: Wort auf -er wird als er gesprochen (kein é)
- `lnormal`: normales l, Ausnahme vom l mouillé (ville, mille, tranquille)
- `vokal:e=a`: ein Buchstabe wird als anderer Laut gesprochen (femme, femmes: e wird a)
- `nasal:<laut>`: der Nasal wird anders als nach der Regel benannt, z. B. `nasal:a(ng)` für client (en nach i sonst ä(ng))
- `stumm:<buchstaben>`: diese Buchstaben sind im Wort stumm, z. B. `stumm:l` für fils. Die Werte lassen sich mit + verbinden, z. B. `stumm:l+spoken` (fils: l stumm, s gesprochen)

**Hinweis Zahlwörter:** Zahlwörter haben oft eine andere Aussprache der Endung als die Regel vorsieht. Bei neuen Zahlwörtern deshalb die Endung gezielt prüfen und gegebenenfalls in die Ausnahmenliste aufnehmen. Beispiele: huit (t gesprochen), sept (p stumm, t gesprochen).

Bisher eingetragen: cap (Okzitanisch, p gesprochen), bus (modernes Lehrwort, s gesprochen), sud (d gesprochen, aus dem Altenglischen entlehnt), fils (l stumm, s gesprochen, historisch vereinfacht), huit (t gesprochen, Liaison), sept (p stumm, t gesprochen, Zahl sieben); orchestre, psychologue, chœur (ch = k, altgriechisch); sandwich, match, caoutchouc (ch = tsch); femme, femmes (e wird a); Wörter auf -er mit Ausnahme (siehe Gruppe 2).

Offen: weitere Ausnahmenlisten des Projekts.

---

## Silbentrennung (Heuristik)

- Jeder Vokallaut ist ein Silbenkern. Nebeneinanderstehende Vokale bilden nur dann einen Laut, wenn es ein bekanntes Paar ist (ai, au, ei, eu, ou, oi, oy, ui, eau, œu). Ein i vor e, é, è, ê ist ein Gleitvokal und kein eigener Silbenkern (pied, pièce, lièvre). Auch -ion ist eine Gleitsilbe: das i gehört zum o (ques|tion). Sonst ist jeder Vokal eine eigene Silbe (ré|us|sir, po|è|me).
- Ein stummes e am Wortende zählt nicht als Vokal und bildet keine Silbe (table, chose, bonne, langue). Die Vorsilbe bleibt einsilbig.
- Ein u nach g vor e, i oder y ist stumm (gu, gui): es zählt nicht als Vokal (langue, guerre). Ein u nach q ist ebenfalls stumm.
- Stummes -es bildet keine Silbe (femmes). Endungen -er und -ez bleiben mit e als Silbenkern (par|ler, par|lez).
- Zwischen zwei Kernen: bei einem Konsonanten geht er zur nächsten Silbe (a|mis). Bei zwei Konsonanten wird getrennt (man|ger), außer die Gruppe ist pl, bl, cl, fl, gl, pr, br, cr, dr, fr, gr, tr, vr oder ch, ph, th, gn (pu|blic).
- Bei drei Konsonanten bleibt der letzte bei der nächsten Silbe (sand|wich).
- Doppelkonsonanten werden getrennt (ten|nis, cel|lule, ré|us|sir). Folgt kein Vokal mehr, bleibt er bei der Vorsilbe (bonne, ville).
- ï und ë trennen die Vokale auch in Sprechsilben (ha|ïr, No|ël, hé|ro|ïne).
- Die Trennung ist eine Näherung. Genauer sind Trennmuster-Bibliotheken (z. B. Hyphenopoly.js oder Pyphen), die nicht eingebaut sind.
- Anzeige: senkrechter Strich | zwischen den Silben.
- Jeder Vokallaut ist in einer eigenen Silbe. Ein stummes e am Wortende zählt nicht.

---

## Vorgehen bei neuen Wörtern oder Texten

1. Wortende prüfen: -er (Gruppe 2), -ez (Gruppe 2), -es (Gruppe 1), c (Gruppe 1), d/p/s/t/x/z (Gruppe 1), e (Gruppe 1 und 3).
2. Buchstabenkombinationen prüfen (Gruppe 4): ch, Nasale, ou, au, ai, ei, eu, oi, ui, gu, qu, il/ill.
3. Einzelne Buchstaben prüfen (Gruppe 3): u als ü, v als w, e als ö oder e.
4. Ausnahmen prüfen (`ausnahmen.txt`).
5. Ergebnis darstellen: grau = stumm, Nasal vor stummem c (Schild), é über e (-er, -ez), ü über u, Laut über ch und Kombinationen. Gesprochene Buchstaben bleiben schwarz.
6. Bei Endungen, die keine Regel haben (z. B. auf e, r, l, f), gibt es nichts zu färben.
