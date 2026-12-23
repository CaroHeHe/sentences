// Sprachsilben und Aussprache (Vorlesen) für die Aussprache-Übungen.
// Sprechsilben: Algorithmus aus dem französischen Lesetraining.
// Vorlesen: Sprachausgabe des Browsers (fr-FR).

const keinStummesEnde = [
  "avec", "est", "et", "sept", "huit", "neuf", "bus", "fils",
  "ours", "comment", "souvent", "vraiment", "mer", "fer", "hier"
];
const liaisonWoerter = [
  "les", "des", "ces", "mes", "tes", "ses", "nos", "vos", "leurs",
  "un", "mon", "ton", "son", "en", "on", "nous", "vous", "ils",
  "elles", "très", "plus", "moins", "tout", "petit", "grand"
];
const vokale = "aeiouyàâäéèêëîïôöùûüÿœæ";
const untrennbar = [
  "bl", "br", "cl", "cr", "dr", "fl", "fr", "gl", "gr",
  "pl", "pr", "tr", "vr", "ch", "ph", "gn", "th", "qu", "gu"
];
const istVokal = (c) => vokale.includes(c.toLowerCase());

function zerlegeInSprechsilben(wort) {
  if (wort.length <= 2) return [wort];
  let silben = [];
  let aktuell = "";
  let i = 0;

  while (i < wort.length) {
    aktuell += wort[i];
    if (istVokal(wort[i])) {
      while (i + 1 < wort.length && istVokal(wort[i + 1])) {
        const paar = (wort[i] + wort[i + 1]).toLowerCase();
        if (["ée", "aé", "éo", "éa", "réu"].includes(paar)) break;
        i++;
        aktuell += wort[i];
      }
      let kStart = i + 1;
      let kEnde = kStart;
      while (kEnde < wort.length && !istVokal(wort[kEnde])) {
        kEnde++;
      }
      const kons = wort.slice(kStart, kEnde);

      if (kEnde >= wort.length) {
        silben.push(aktuell + kons);
        aktuell = "";
        break;
      }

      const kLow = kons.toLowerCase();
      if (kons.length <= 1 || (kons.length === 2 && (kLow[0] === kLow[1] || untrennbar.includes(kLow)))) {
        silben.push(aktuell);
        aktuell = "";
      } else if (kons.length >= 3 && untrennbar.includes(kLow.slice(-2))) {
        const bl = kons.slice(0, -2);
        aktuell += bl;
        i += bl.length;
        silben.push(aktuell);
        aktuell = "";
      } else {
        aktuell += kons[0];
        i++;
        silben.push(aktuell);
        aktuell = "";
      }
    }
    i++;
  }
  if (aktuell) silben.push(aktuell);

  // Stummes "e" im Wortinneren (e caduc) zusammenziehen (z.B. pè-le-rin -> pèle-rin)
  let sprech = [];
  for (let s = 0; s < silben.length; s++) {
    if (
      s > 0 &&
      s < silben.length - 1 &&
      /^(ch|ph|gn|th|qu|gu|[bcdfghjklmnpqrstvwxz])e$/i.test(silben[s]) &&
      istVokal(sprech[sprech.length - 1].slice(-1))
    ) {
      sprech[sprech.length - 1] += silben[s].slice(0, -1) + "\u200B" + silben[s].slice(-1);
    } else {
      sprech.push(silben[s]);
    }
  }

  // Stummes Endungs-e an vorherige Sprechsilbe anhängen
  if (sprech.length > 1 && /^[bcdfghjklmnpqrstvwxz]*e(s|nt)?$/i.test(sprech[sprech.length - 1])) {
    sprech[sprech.length - 2] += sprech.pop();
  }
  return sprech;
}

function vorlesen(t) {
  if (!("speechSynthesis" in window) || !t) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "fr-FR";
  u.rate = 0.85;
  window.speechSynthesis.speak(u);
}

// Sprechsilben als Schnitt-Positionen im Wort (für drawWordInto / analyze)
function sprechCuts(w) {
  const silben = zerlegeInSprechsilben(w).map(s => s.replace(/\u200B/g, ''));
  const cuts = [];
  let p = 0;
  silben.forEach((s, i) => { p += s.length; if (i < silben.length - 1) cuts.push(p); });
  return cuts;
}
