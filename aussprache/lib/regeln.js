// Aussprache-Regeln und Anzeige (Bibliothek)

/* ---------- Daten ---------- */
const WORDS = ["grand","froid","pied","chaud","tard","sud","nid","trop","beaucoup","loup","champ","sirop","salut","petit","chat","tout","fils","mois","gros","bas","prix","deux","vieux","heureux","nez","riz","chez","assez","cap","chats","amis","livres","maisons","chevaux","bijoux","genoux","bus","amies","petites","tables","femmes","parler","manger","aimer","habiter","chanter","donner","travailler","écouter","regarder","chercher","parlez","aimez","avec","sac","lac","tabac","public","bac","sec","banc","blanc","franc","chocolat","orchestre","technique","chronologie","psychologue","chœur","sandwich","match","caoutchouc","homme","heure","hôtel","hiver","haut","pain","lion","vin","plein","brun","lundi","bon","nom","temps","enfant","bonne","ami","pompier","chien","mon","chambre","bien","faim","guerre","guitare","guide","guichet","fatigue","bateau","eau","maison","vrai","faire","mais","soeur","toi","roi","trois","boire","lui","nuit","huit","puis","mer","fer","cher","hier","fier","enfer","amer","cancer","revolver","papier","premier","dernier","léger","boulanger","pullover","femme","ville","mille","tranquille","fil","il","soleil","feuille","fille","famille","qui","quand","question","quatre","avoir","être","aller","venir","voir","dire","savoir","pouvoir","vouloir","prendre","mettre","partir","sortir","dormir","lire","écrire","ouvrir","fermer","acheter","vendre","jouer","penser","croire","comprendre","apprendre","attendre","entendre","répondre","demander","montrer","appeler","marcher","courir","monter","tomber","rester","arriver","changer","finir","réussir","choisir","nager","danser","étudier","école","crayon","porte","fenêtre","rue","voiture","train","avion","gare","pays","monde","jour","semaine","année","matin","soir","minute","moment","argent","main","tête","yeux","bouche","corps","cœur","jambe","dos","lait","fromage","viande","poisson","pomme","poire","fraise","orange","banane","légume","fruit","soupe","gâteau","café","thé","restaurant","cuisine","amour","père","mère","frère","mari","garçon","bébé","parent","beau","belle","nouveau","jeune","mauvais","méchant","gentil","triste","content","fatigué","malade","rapide","lent","facile","difficile","loin","près","ici","là","demain","toujours","jamais","souvent","parfois","très","peu","mal","oui","non","merci","bonjour","bonsoir","pardon","sans","pour","dans","sur","sous","entre","devant","derrière","contre","pendant","depuis","avant","après","ou","et","donc","car","ni","que","comment","pourquoi","où","quel","ce","cette","ces","ma","mes","ta","ton","son","sa","ses","notre","votre","leur","un","une","cinq","six","sept","dix","cent","seul","autre","même","rien","personne","quelque","chaque","plusieurs","couleur","rouge","bleu","vert","jaune","noir","gris","ciel","lune","étoile","montagne","forêt","arbre","fleur","herbe","oiseau","mouche","souris","vache","mouton","cochon","lapin","poule","animal","salle","bureau","entrée","sortie","toilette","lit","chaise","canapé","parc","marché","magasin","banque","poste","travail","je","te","me","se","le","la","les","des","de","du","voyage","génial","pigeon","mangeons","mangez","nageons","bougie","géant","girafe","gilet","gorge","gomme","gauche","goût","gazon","garage","bagage","plage","image","âge","voyager","général","gymnase","gymnastique","géographie","gelée","geste","glace","gant","gouvernement","langue","payer","moyen","noyau","joyeux","essayer","royal","citoyen","employer","appuyer","ennuyer","essuyer","bruyant","ennuyeux","rayer","cerise","citron","français","leçon","ceci","cirque","recevoir","simple","carte","copain","comme","couteau","culture","clair","crème","client","actif","avocat","paille","taille","bouteille","bataille","oreille","bouillon","maille","pareil","parking","camping","meeting","week","week-end","seine","smoking","footing","jogging","marketing","dancing","parlent","mangent","donnent","regardent","jouent","habitent"];
const TRANS = {"grand":"groß","froid":"kalt","pied":"Fuß","chaud":"warm, heiß","tard":"spät","sud":"Süden","nid":"Nest","trop":"zu, zu viel","beaucoup":"viel","loup":"Wolf","champ":"Feld","sirop":"Sirup","salut":"hallo, tschüss","petit":"klein","chat":"Katze","tout":"alles, ganz","fils":"Sohn, Faden","mois":"Monat","gros":"dick, groß","bas":"niedrig, Strumpf","prix":"Preis","deux":"zwei","vieux":"alt","heureux":"glücklich","nez":"Nase","riz":"Reis","chez":"bei, zu Hause bei","assez":"genug, ziemlich","cap":"Kap","chats":"Katzen","amis":"Freunde","livres":"Bücher","maisons":"Häuser","chevaux":"Pferde","bijoux":"Schmuck","genoux":"Knie","bus":"Bus","amies":"Freundinnen","petites":"kleine (Pl., f.)","tables":"Tische","femmes":"Frauen","parler":"sprechen","manger":"essen","aimer":"lieben, mögen","habiter":"wohnen","chanter":"singen","donner":"geben","travailler":"arbeiten","écouter":"zuhören","regarder":"anschauen","chercher":"suchen","parlez":"sprecht, sprechen Sie","aimez":"liebt, mögt","avec":"mit","sac":"Tasche","lac":"See","tabac":"Tabak","public":"Publikum, öffentlich","bac":"Fähre, Abitur","sec":"trocken","banc":"Bank","blanc":"weiß","franc":"frei, Franken","chocolat":"Schokolade","orchestre":"Orchester","technique":"Technik, technisch","chronologie":"Chronologie","psychologue":"Psychologe","chœur":"Chor","sandwich":"Sandwich","match":"Spiel, Match","caoutchouc":"Kautschuk, Gummi","homme":"Mann","heure":"Stunde, Uhr","hôtel":"Hotel","hiver":"Winter","haut":"hoch","pain":"Brot","lion":"Löwe","vin":"Wein","plein":"voll","brun":"braun","lundi":"Montag","bon":"gut","nom":"Name","temps":"Zeit, Wetter","enfant":"Kind","bonne":"gute (f.), Dienstmädchen","ami":"Freund","pompier":"Feuerwehrmann","chien":"Hund","mon":"mein","chambre":"Zimmer","bien":"gut, gut so","faim":"Hunger","guerre":"Krieg","guitare":"Gitarre","guide":"Führer, Reiseführer","guichet":"Schalter","fatigue":"Müdigkeit","bateau":"Boot, Schiff","eau":"Wasser","maison":"Haus","vrai":"wahr, echt","faire":"machen, tun","mais":"aber","soeur":"Schwester","toi":"du (betont)","roi":"König","trois":"drei","boire":"trinken","lui":"ihm, ihn, er (betont)","nuit":"Nacht","huit":"acht","puis":"dann","mer":"Meer","fer":"Eisen","cher":"teuer, lieb","hier":"gestern","fier":"stolz","enfer":"Hölle","amer":"bitter","cancer":"Krebs","revolver":"Revolver","papier":"Papier","premier":"erster","dernier":"letzter","léger":"leicht","boulanger":"Bäcker","pullover":"Pullover","femme":"Frau, Ehefrau","ville":"Stadt","mille":"tausend","tranquille":"ruhig","fil":"Faden","il":"er","soleil":"Sonne","feuille":"Blatt","fille":"Mädchen, Tochter","famille":"Familie","qui":"wer, der, die, welcher","quand":"wann, wenn","question":"Frage","quatre":"vier","avoir":"haben","être":"sein","aller":"gehen","venir":"kommen","voir":"sehen","dire":"sagen","savoir":"wissen","pouvoir":"können","vouloir":"wollen","prendre":"nehmen","mettre":"setzen, stellen","partir":"abreisen, weggehen","sortir":"hinausgehen","dormir":"schlafen","lire":"lesen","écrire":"schreiben","ouvrir":"öffnen","fermer":"schließen","acheter":"kaufen","vendre":"verkaufen","jouer":"spielen","penser":"denken","croire":"glauben","comprendre":"verstehen","apprendre":"lernen","attendre":"warten","entendre":"hören","répondre":"antworten","demander":"fragen","montrer":"zeigen","appeler":"rufen","marcher":"gehen, laufen","courir":"laufen, rennen","monter":"steigen, hinaufgehen","tomber":"fallen","rester":"bleiben","arriver":"ankommen","changer":"wechseln","finir":"beenden","réussir":"gelingen","choisir":"wählen","nager":"schwimmen","danser":"tanzen","étudier":"studieren","école":"Schule","crayon":"Bleistift","porte":"Tür","fenêtre":"Fenster","rue":"Straße","voiture":"Auto","train":"Zug","avion":"Flugzeug","gare":"Bahnhof","pays":"Land","monde":"Welt","jour":"Tag","semaine":"Woche","année":"Jahr","matin":"Morgen","soir":"Abend","minute":"Minute","moment":"Moment","argent":"Geld","main":"Hand","tête":"Kopf","yeux":"Augen","bouche":"Mund","corps":"Körper","cœur":"Herz","jambe":"Bein","dos":"Rücken","lait":"Milch","fromage":"Käse","viande":"Fleisch","poisson":"Fisch","pomme":"Apfel","poire":"Birne","fraise":"Erdbeere","orange":"Orange, Apfelsine","banane":"Banane","légume":"Gemüse","fruit":"Frucht, Obst","soupe":"Suppe","gâteau":"Kuchen","café":"Kaffee","thé":"Tee","restaurant":"Restaurant","cuisine":"Küche","amour":"Liebe","père":"Vater","mère":"Mutter","frère":"Bruder","mari":"Ehemann","garçon":"Junge","bébé":"Baby","parent":"Elternteil","beau":"schön","belle":"schön (f.)","nouveau":"neu","jeune":"jung","mauvais":"schlecht","méchant":"böse","gentil":"nett","triste":"traurig","content":"zufrieden","fatigué":"müde","malade":"krank","rapide":"schnell","lent":"langsam","facile":"leicht, einfach","difficile":"schwer","loin":"weit","près":"nahe","ici":"hier","là":"dort","demain":"morgen","toujours":"immer","jamais":"nie","souvent":"oft","parfois":"manchmal","très":"sehr","peu":"wenig","mal":"schlecht, Übel","oui":"ja","non":"nein","merci":"danke","bonjour":"guten Tag","bonsoir":"guten Abend","pardon":"Entschuldigung","sans":"ohne","pour":"für","dans":"in","sur":"auf","sous":"unter","entre":"zwischen","devant":"vor, vorne","derrière":"hinter","contre":"gegen","pendant":"während","depuis":"seit","avant":"vor (zeitlich)","après":"nach","ou":"oder","et":"und","donc":"also","car":"denn","ni":"weder","que":"dass, was","comment":"wie","pourquoi":"warum","où":"wo","quel":"welcher","ce":"dieser","cette":"diese","ces":"diese","ma":"meine","mes":"meine","ta":"deine","ton":"dein","son":"sein, ihr","sa":"seine, ihre","ses":"seine, ihre","notre":"unser","votre":"euer, Ihr","leur":"ihr","un":"ein","une":"eine","cinq":"fünf","six":"sechs","sept":"sieben","dix":"zehn","cent":"hundert","seul":"allein","autre":"andere","même":"selbe","rien":"nichts","personne":"niemand","quelque":"etwas","chaque":"jede","plusieurs":"mehrere","couleur":"Farbe","rouge":"rot","bleu":"blau","vert":"grün","jaune":"gelb","noir":"schwarz","gris":"grau","ciel":"Himmel","lune":"Mond","étoile":"Stern","montagne":"Berg","forêt":"Wald","arbre":"Baum","fleur":"Blume","herbe":"Gras","oiseau":"Vogel","mouche":"Fliege","souris":"Maus","vache":"Kuh","mouton":"Schaf","cochon":"Schwein","lapin":"Kaninchen","poule":"Huhn","animal":"Tier","salle":"Raum, Saal","bureau":"Büro","entrée":"Eingang","sortie":"Ausgang","toilette":"Toilette","lit":"Bett","chaise":"Stuhl","canapé":"Sofa","parc":"Park","marché":"Markt","magasin":"Laden","banque":"Bank","poste":"Post","travail":"Arbeit","je":"ich","te":"dich, dir","me":"mich, mir","se":"sich","le":"der, die, das (ihn, es)","la":"die, das (sie, es)","les":"die (Pl.)","des":"von den, einige (Pl.)","de":"von, aus","du":"von dem, des","voyage":"Reise","génial":"genial, großartig","pigeon":"Taube","mangeons":"wir essen","mangez":"ihr esst","nageons":"wir schwimmen","bougie":"Kerze","géant":"Riese","girafe":"Giraffe","gilet":"Weste","gorge":"Kehle, Schlucht","gomme":"Radiergummi","gauche":"links","goût":"Geschmack","gazon":"Rasen","garage":"Garage","bagage":"Gepäck","plage":"Strand","image":"Bild","âge":"Alter","voyager":"reisen","général":"allgemein","gymnase":"Turnhalle","gymnastique":"Gymnastik","géographie":"Geografie","gelée":"Gelee","geste":"Geste","glace":"Eis","gant":"Handschuh","gouvernement":"Regierung","langue":"Sprache, Zunge","payer":"bezahlen","moyen":"mittel","noyau":"Kern","joyeux":"fröhlich","essayer":"versuchen","royal":"königlich","citoyen":"Bürger","employer":"benutzen","appuyer":"stützen, drücken","ennuyer":"langweilen","essuyer":"abwischen","bruyant":"laut","ennuyeux":"langweilig","rayer":"kratzen, linieren","cerise":"Kirsche","citron":"Zitrone","français":"französisch","leçon":"Lektion","ceci":"dies","cirque":"Zirkus","recevoir":"erhalten","simple":"einfach","carte":"Karte","copain":"Kumpel","comme":"wie","couteau":"Messer","culture":"Kultur","clair":"klar","crème":"Sahne, Creme","client":"Kunde","actif":"aktiv","avocat":"Anwalt","paille":"Stroh","taille":"Größe, Taille","bouteille":"Flasche","bataille":"Schlacht","oreille":"Ohr","bouillon":"Brühe","maille":"Masche","pareil":"gleich, ähnlich","parking":"Parkplatz","camping":"Campingplatz","meeting":"Treffen","week":"Woche","week-end":"Wochenende","seine":"Seine (Fluss in Paris)","smoking":"Smoking","footing":"Joggen","jogging":"Jogging","marketing":"Marketing","dancing":"Tanzen","parlent":"sie sprechen","mangent":"sie essen","donnent":"sie geben","regardent":"sie schauen","jouent":"sie spielen","habitent":"sie wohnen"};   // Übersetzungen, oben rechts angezeigt
const EXC = {"cap":"spoken","bus":"spoken","sud":"spoken","fils":"spoken","huit":"spoken","sept":"spoken","week-end":"spoken"};          // Endkonsonant: spoken/silent
const CH_EXC = {"orchestre":"k","psychologue":"k","chœur":"k","sandwich":"tsch","match":"tsch","caoutchouc":"tsch"};     // Laut ch: sch/k/tsch
const NOMEN = ["amer","cancer","revolver","pullover"];      // -er-Wörter, die kein Infinitiv sind
const LETTERS = {"fils":"l","sept":"p"};
const REASON = {"cap":"stammt aus dem Okzitanischen (Süden Frankreichs)","bus":"modernes Lehrwort","sud":"aus einer germanischen Sprache (Altenglisch) entlehnt","orchestre":"altgriechisch","psychologue":"altgriechisch","chœur":"altgriechisch","sandwich":"Fremdwort aus dem Englischen","match":"Fremdwort aus dem Englischen","caoutchouc":"Fremdwort aus dem Quechua","fils":"Aussprache historisch vereinfacht, Schreibweise blieb","sept":"Zahl sieben: p stumm, t wird gesprochen","huit":"Zahl acht: t wird gesprochen, wenn es allein steht oder vor einem Vokal (Liaison)","amer":"Adjektiv","cancer":"Nomen","revolver":"Nomen aus dem Englischen: e wird e gesprochen, nicht ö","femme":"a aus dem Altfranzösischen (fame), Schreibweise mit e","pullover":"direkter Anglizismus","femmes":"a aus dem Altfranzösischen (fame), Schreibweise mit e","ville":"Ausnahme vom l mouillé","mille":"Ausnahme vom l mouillé","tranquille":"Ausnahme vom l mouillé","marketing":"Anglizismus aus dem Englischen: e wird e gesprochen, nicht ö","meeting":"Anglizismus aus dem Englischen","week":"Anglizismus aus dem Englischen","week-end":"Anglizismus aus dem Englischen (week-end): e bleibt e, kein Nasal, d wird gesprochen","seine":"Name (Fluss Seine)"};
const ORAL = ["week-end"];   // kein Nasal: das en bleibt e (week-end)
const VOKAL = {"revolver":{"from":"e","to":"e"},"femme":{"from":"e","to":"a"},"femmes":{"from":"e","to":"a"},"marketing":{"from":"e","to":"e"},"meeting":{"from":"ee","to":"i"},"week":{"from":"ee","to":"i"},"week-end":{"from":"ee","to":"i"},"seine":{"from":"ei","to":"e"}};
const LNORMAL = ["ville","mille","tranquille"];
const EINS_E = ['le', 'je', 'me', 'te', 'se', 'que', 'ce', 'de', 'ne'];  // einsilbige Wörtchen: e wird als ö gesprochen  // Ausnahme vom l mouillé: normales l     // Ausnahme: ein Buchstabe wird anders gesprochen (z. B. e wie a)      // Wörter mit mm/nn: Vokal davor bleibt oral    // Begründung je Ausnahme  // Buchstaben, die im Wort stumm sind (z. B. l in fils)

/* ---------- Regeln ----------
   Die Regeln werden nur über die Wortform angewendet. Ergebnis:
   st: je Buchstabe 'silent', 'spoken', 'nasal' oder null
   kinds: welche Regeln gelten (inf, stumm, es, ez, c, ch)
   ch: Positionen des ch mit Laut
   rules: Text für die Anzeige */
const VOW = 'aeiouyàâäéèêëîïôöùûüœ';
// Positionen eines Apostrophs im Wort (c'est): dort beginnt ein neues Wortstück
let curApos = [];
let liaisonOn = false;
let hideArrowNums = false;   // im Text: Nummern der Pfeile ausblenden
// Infinitive auf -ver/-fer sind Verben: -er wird é (keine Nomen-Regel)
const INF_VERFER = ['trouver', 'sauver', 'arriver', 'prouver', 'retrouver', 'éprouver', 'approuver', 'couver', 'lever', 'relever', 'élever', 'enlever', 'achever', 'rêver', 'crever', 'observer', 'conserver', 'préserver', 'réserver', 'énerver', 'dériver', 'graver', 'étouffer', 'coiffer'];
const ENT_NICHT_VERB = ['moment', 'argent', 'parent', 'content', 'lent', 'souvent', 'comment', 'cent', 'client', 'gouvernement', 'accent', 'talent', 'président', 'présent', 'student', 'absent', 'récent', 'fréquent', 'évident', 'différent', 'intelligent', 'excellent', 'urgent'];
// Wortarten aus dem Satzkontext (Tagger); nur beim Satz gesetzt: Map Wort -> 'verb' | 'nomen' | 'andere'
let POS_HINT = null;

function analyze(word) {
  const w = word.toLowerCase();
  const n = w.length;
  const last = n - 1;
  // -ment (Adverbien wie vraiment, Nomen wie moment) ist nie eine Verbendung -ent
  const entVerb = n >= 5 && w.endsWith('ent') && (POS_HINT ? POS_HINT.get(w) === 'verb' : (!w.endsWith('ment') && !ENT_NICHT_VERB.includes(w)));
  // Verbendung -ent (ils parlent): ent ist stumm, dann greift die Regel für den Endkonsonanten t nicht
  const st = Array(n).fill(null);
  const kinds = [];
  const rules = [];
  const nasals = [];
  const gus = [];
  const ous = [];
  const aus = [];
  const ais = [];
  const eus = [];
  const ees = [];   // -er / -ez: Rahmen mit é
  const vokals = []; // Ausnahme: Buchstabe wird als anderer Laut gesprochen
  const ois = [];
  const uis = [];
  const qus = [];
  const ex = EXC[w];
  const oralEx = ORAL.includes(w);

  // Stummes h am Wortanfang
  if (w[0] === 'h') {
    st[0] = 'silent';
    kinds.push('h');
    rules.push({ pos: 0, text: 'Stummes h am Anfang' });
  }

  // Endung -ver / -fer (Nomen): er wird gesprochen
  const verFer = /(ver|fer)$/.test(w) && n > 3 && (POS_HINT ? POS_HINT.get(w) === 'nomen' : !INF_VERFER.includes(w));
  const erArrows = [];
  const einsilbig = w.endsWith('er') && (w.replace(/y/g, 'j').match(/[aeiouàâäéèêëîïôöùûüœ]+/g) || []).length === 1;
  if (w.endsWith('er') && (NOMEN.includes(w) || verFer || einsilbig)) {
    vokals.push({ from: last - 1, to: last, text: 'er' });   // Rahmen mit Annotation er
    // Pfeil vom f/v zum er (-ver, -fer)
    if (verFer && !REASON[w]) erArrows.push({ c: last - 1, v: last - 2, erArrow: true });
    kinds.push('nomen');
    rules.push({ pos: last - 1, text: REASON[w] ? 'Ausnahme: er gesprochen (' + REASON[w] + ')' : (einsilbig ? 'Einsilbiges Wort: er gesprochen' : 'Endung -ver/-fer: er gesprochen') });
  } else if (w.endsWith('er') && n > 2) {
    ees.push({ from: last - 1, to: last });   // -er bleibt schwarz, Rahmen mit é
    kinds.push('inf'); rules.push({ pos: last - 1, text: 'Endung -er: er wie é, r stumm' });
  } else if (w.endsWith('ez')) {
    ees.push({ from: last - 1, to: last });   // -ez bleibt schwarz, Rahmen mit é
    kinds.push('ez'); rules.push({ pos: last - 1, text: 'Endung -ez: ez wie é, z stumm' });
  } else if (w.endsWith('es') && n > 3) {
    st[last - 1] = 'silent';
    st[last] = 'silent';
    kinds.push('es'); rules.push({ pos: last - 1, text: 'Endung -es: stumm' });
  } else if (w.endsWith('c')) {
    const nasal = /[nm]/.test(w[last - 1] || '');
    st[last] = nasal ? 'silent' : 'spoken';
    kinds.push('c');
    if (nasal) {
      st[last - 1] = 'nasal';
      if (last >= 2 && VOW.includes(w[last - 2])) st[last - 2] = 'nasal';
      rules.push({ pos: VOW.includes(w[last - 2] || '') ? last - 2 : last - 1, text: 'Auslaut c nach Nasal: stumm' });
    } else rules.push({ pos: last, text: 'Auslaut c: gesprochen' });
  } else if ('dpstxz'.includes(w[last]) && !(entVerb && EXC[w] !== 'spoken')) {
    // Alle Endkonsonanten d, p, s, t, x, z am Schluss sind stumm (z. B. -ts in chats)
    // Ausnahme "spoken": der Endkonsonant wird gesprochen, dann gilt die Regel nicht
    if (ex !== 'spoken' && !w.endsWith('ez')) {
      let j = last;
      while (j >= 0 && 'dpstxz'.includes(w[j])) { st[j] = 'silent'; j--; }
      const end = w.slice(j + 1);
      kinds.push('stumm');
      rules.push({ pos: j + 1, text: (end.length > 1 ? 'Stumme Endkonsonanten: -' : 'Stummer Endkonsonant: -') + end });
    }
  }

  // Verbendung -ent (ils parlent, ils mangent): ent ist stumm. Nomen und Adjektive mit -ent stehen in einer Liste.
  if (entVerb && ex !== 'spoken') {
    st[n - 3] = 'silent';
    st[n - 2] = 'silent';
    st[n - 1] = 'silent';
    kinds.push('stumm', 'entverb');
    rules.push({ pos: n - 3, text: 'Verbendung -ent: stumm (ils parlent)' });
  }

  // Inneres e zwischen Konsonanten: ö, wenn Weglassen 3+ Konsonanten ergäbe; sonst stumm, wenn Vokal davor und danach (samedi)
  const isC = c => c !== undefined && !VOW.includes(c);
  if (!VOKAL[w] && !EINS_E.includes(w)) {
    for (let k = 1; k < n - 1; k++) {
      if (w[k] !== 'e' || st[k]) continue;
      if (!isC(w[k - 1]) || !isC(w[k + 1])) continue;
      // Endungen -er, -es, -ez sind schon geregelt
      if (k === n - 2 && /(er|es|ez)$/.test(w)) continue;
      // Konsonantenhäufung: ch zählt als ein Konsonant, doppelte Konsonanten (tt, nn, mm, ll ...) ebenfalls
      const units = s => { let c = 0; for (let i = 0; i < s.length;) { if (s.substr(i, 2) === 'ch' || s[i] === s[i + 1]) i += 2; else i += 1; c++; } return c; };
      // Zählt die Konsonantengruppe um das e herum; andere e in der Gruppe zählen nicht mit (sie könnten auch wegfallen)
      let bs = k - 1; while (bs >= 0 && (isC(w[bs]) || w[bs] === 'e')) bs--;
      // Das e vor der Endung -er (vorletzter Buchstabe) zählt nicht als wegfallend
      let ae = k + 1; while (ae < n && (isC(w[ae]) || (w[ae] === 'e' && ae < n - 2))) ae++;
      // Ein schon stummes e zählt nicht als Laut: die Konsonanten davor rücken zusammen
      const before = units(w.slice(bs + 1, k).replace(/e/g, ''));
      const after = units(w.slice(k + 1, ae).replace(/e/g, ''));
      // Die Drei-Konsonanten-Regel gilt nur für ein e, das sonst stumm wäre (Silbenende). In geschlossener Silbe ist es kein stummes e.
      if (before + after >= 3 && syllableCuts(w).includes(k + 1)) {
        kinds.push('drei');
        rules.push({ pos: k, text: 'Drei-Konsonanten-Regel: e wird nicht stumm (sonst 3+ Konsonanten)' });
        // Das e wird gesprochen; die Silbe entscheidet über den Laut: geschlossen = e (res|tau|rant), offen = ö (re|ce|voir)
        const ncD = syllableCuts(w).find(c => c > k);
        const closedD = ncD === undefined || ncD > k + 1;
        vokals.push({ from: k, to: k, text: closedD ? 'e' : 'ö' });
        kinds.push('schwa');
        rules.push({ pos: k, text: closedD ? 'e in geschlossener Silbe bleibt e' : 'e in offener Silbe: ö oder stumm' });
        continue;
      }
      // Vokal vor und nach der Konsonantengruppe (ch zählt als eine Gruppe mit c und h)
      // Ein stummes e im Wortinneren steht am Ende einer Silbe (eine Silbengrenze folgt direkt darauf)
      const endsSyllable = syllableCuts(w).includes(k + 1);
      if (endsSyllable && bs >= 0 && ae < n && VOW.includes(w[bs]) && VOW.includes(w[ae])) {
        st[k] = 'silent';
        kinds.push('stumm', 'estumm');
        rules.push({ pos: k, text: 'Wortinneres: e stumm (Silbenende, schneller Sprechfluss)' });
      }
    }
  }
  // et (und): e wird é gesprochen, t stumm
  if (w === 'et') {
    vokals.push({ from: 0, to: 0, text: 'é' });
    kinds.push('et');
    rules.push({ pos: 0, text: 'et (und): e wird é gesprochen' });
  }
  // e als ö: einsilbige Wörtchen (le, je, me, te, se, que)
  if (EINS_E.includes(w)) {
    const p = w.lastIndexOf('e');
    vokals.push({ from: p, to: p, text: 'ö' });
    kinds.push('schwa');
    rules.push({ pos: p, text: 'Einsilbiges Wort: e wie ö' });
    rules.push({ pos: p, text: 'e in offener Silbe: ö oder stumm' });
  }
  // Regel 9: unbetontes e am Wortende ist stumm (einsilbige Wörtchen bleiben gesprochen)
  if (w.endsWith('e') && n > 2 && !EINS_E.includes(w)) {
    st[last] = 'silent';
    kinds.push('stumm', 'estumm');
    rules.push({ pos: last, text: 'Stummes e am Wortende' });
  }

  // Buchstaben-Ausnahme: diese Buchstaben sind im Wort stumm
  if (LETTERS[w]) {
    for (let k = 0; k < n; k++) {
      if (LETTERS[w].includes(w[k])) st[k] = 'silent';
    }
    // Hat das Wort auch eine Endungs-Ausnahme, steht beides in einer Regel (unten)
    if (!((ex === 'spoken' || ex === 'silent') && n > 0)) rules.push({ pos: w.indexOf(LETTERS[w][0]), text: 'Ausnahme: ' + LETTERS[w].split('').join(', ') + ' stumm (' + REASON[w] + ')' });
  }

  // Ausnahme für den Endkonsonanten
  if ((ex === 'spoken' || ex === 'silent') && n > 0) {
    st[last] = ex;
    rules.push({ pos: last, text: 'Ausnahme: ' + (LETTERS[w] ? LETTERS[w].split('').join(', ') + ' stumm, ' : '') + 'Endung ' + (ex === 'spoken' ? 'gesprochen' : 'stumm') + ' (' + REASON[w] + ')' });
  }

  // ch: sch, k (vor l, n, r) oder tsch (tch); Ausnahmen überschreiben
  const ch = [];
  for (let k = 0; k < n - 1; k++) {
    if (w[k] === 'c' && w[k + 1] === 'h') {
      let laut;
      if (k > 0 && w[k - 1] === 't') laut = 'tsch';
      else if (/[lnr]/.test(w[k + 2] || '')) laut = 'k';
      else laut = 'sch';
      if (CH_EXC[w]) laut = CH_EXC[w];
      const chText = CH_EXC[w] ? ' (Ausnahme: ' + REASON[w] + ')' : '';
      ch.push({ k, laut });
      kinds.push('ch');
      const CH_TEXT = {
        sch: 'ch: sch (normal)',
        k: 'ch: k (griechische Wörter, oder l, n, r nach ch)',
        tsch: 'ch: tsch (fast nur bei Fremdwörtern)'
      };
      const tchText = laut === 'tsch' && k > 0 && w[k - 1] === 't' ? 'tch wird tsch gesprochen' : CH_TEXT[laut];
      rules.push({ pos: k, text: tchText + chText });
    }
  }

  // Nasalvokal: Vokal vor n oder m, wenn n/m am Wortende steht oder vor einem anderen Konsonanten.
  // Folgt ein Vokal oder nn/mm, bleibt der Vokal oral.
  // l mouillé (Regel 15): -il / -ill- nach Vokal: i stumm, ll wird j. -ille nach Konsonant: ij.
  if (!LNORMAL.includes(w)) {
    for (let k = 1; k < n - 1; k++) {
      if (w[k] !== 'i' || w[k + 1] !== 'l') continue;
      if (curApos.includes(k)) continue;   // il nach Apostroph (qu'il, l'il): Wortanfang, l normal
      const lEnd = w[k + 2] === 'l' ? k + 2 : k + 1;
      // oi wird oa gesprochen: das l nach oi bleibt normal (toile, toilette, poil)
      if (w[k - 1] === 'o') {
        rules.push({ pos: k - 1, text: 'oil: oi wird zuerst oa/ua, kein il mehr, l bleibt normal' });
      }
      if (VOW.includes(w[k - 1]) && w[k - 1] !== 'o') {
        st[k] = 'silent';
        vokals.push({ from: k, to: lEnd, text: 'j' });
        kinds.push('lmouille');
        rules.push({ pos: k + 1, text: 'l mouillé: ' + (lEnd > k + 1 ? 'll' : 'l') + ' wird j, i stumm' });
      } else if (lEnd === k + 2 && w.endsWith('ille') && k + 2 === n - 2) {
        vokals.push({ from: k, to: lEnd, text: 'ij' });
        kinds.push('lmouille');
        rules.push({ pos: k, text: 'l mouillé: -ille wie ij' });
      }
    }
  }
  if (LNORMAL.includes(w)) {
    const p = w.indexOf('l');
    kinds.push('lnormal');
    rules.push({ pos: p, text: 'Ausnahme: l normal (' + REASON[w] + ')' });
  }
  if (VOKAL[w]) {
    const p = w.indexOf(VOKAL[w].from);   // erster Treffer: e vor mm
    if (p >= 0) {
      vokals.push({ from: p, to: p + VOKAL[w].from.length - 1, text: VOKAL[w].to });
      kinds.push('vokal');
      rules.push({ pos: p, text: 'Ausnahme: ' + VOKAL[w].from + ' wird ' + VOKAL[w].to + ' gesprochen (' + REASON[w] + ')' });
    }
  }
  // Regel: Vokal vor nn oder mm bleibt offen, kein Nasal (bonne, femmes, homme, donner)
  const nnArrows = [];
  for (let k = 1; k < n - 1; k++) {
    // Ausnahme: Vorsilbe en/em + n/m (ennuyer, emmener): die Vorsilbe bleibt nasal, das doppelte n/m zählt als ein Laut
    if (k === 1 && w[0] === 'e' && (w[k] === 'n' || w[k] === 'm') && w.length > 4) {
      nasals.push({ from: 0, to: 1, hint: 'a(ng)', eNasal: true });
      st[0] = 'nasal';
      st[1] = 'nasal';
      kinds.push('nasal', 'enpre');
      rules.push({ pos: 0, text: 'Nasale: Ausnahme nn/mm aufgehoben wegen Vorsilbe' });
      continue;
    }
    if ((w[k] === 'n' || w[k] === 'm') && w[k + 1] === w[k] && VOW.includes(w[k - 1])) {
      kinds.push('oral');
      rules.push({ pos: k - 1, text: 'Vokal offen, kein Nasal wegen ' + w[k] + w[k] });
      nnArrows.push({ c: k - 1, v: k, v2: k + 1 });
    }
  }
  // ng am Wortende: ŋ wie in Ring (parking, camping). Der Vokal davor bleibt offen, kein Nasal.
  const ngEnd = n >= 3 && w.endsWith('ng') && VOW.includes(w[n - 3]);
  if (ngEnd) {
    vokals.push({ from: n - 2, to: n - 1, text: 'ŋ (ng)' });
    kinds.push('ng');
    rules.push({ pos: n - 2, text: 'ng am Wortende: ŋ (wie in Ring)' });
  }
  // gn wird wie spanisches ñ gesprochen (montagne, signe): Rahmen über gn mit Annotation ñ
  for (let k = 0; k < n - 1; k++) {
    if (w[k] === 'g' && w[k + 1] === 'n') {
      vokals.push({ from: k, to: k + 1, text: 'ñ' });
      kinds.push('gn');
      rules.push({ pos: k, text: 'gn wird ñ (wie spanisch ñ)' });
      k += 1;
    }
  }
  const cutsHere = syllableCuts(w);
  for (let k = 1; k < n; k++) {
    if (w[k] !== 'n' && w[k] !== 'm') continue;
    if (ngEnd && k === n - 2) continue;
    // Bei stummem -ent (ils parlent) kein Nasal
    if (entVerb && ex !== 'spoken' && k >= n - 3) continue;
    // Wörter in ORAL haben keinen Nasal (weekend: das en bleibt e)
    if (oralEx) continue;
    const next = w[k + 1];
    const endsHere = k === n - 1;
    const nextVowel = next !== undefined && /[aeiouyàâäéèêëîïôöùûüœ]/.test(next);
    const beforeCons = next !== undefined && !nextVowel && next !== 'n' && next !== 'm';
    // n/m direkt vor einem Vokal: kein Nasal (une, ami, animal)
    if (!endsHere && nextVowel && VOW.includes(w[k - 1])) {
      rules.push({ pos: k, text: 'keine Nasale: Vokal nach n/m (une, ami)' });
      nnArrows.push({ c: k, v: k, toCut: k, straight: true });
      continue;
    }
    if (!(endsHere || beforeCons)) continue;
    if (!VOW.includes(w[k - 1])) continue;
    // n/m in einer neuen Silbe: Vokal bleibt oral (z. B. ami)
    if (cutsHere.includes(k)) continue;
    // Vokalbeginn: ai, ei (ain, ein, aim, eim) gehören zum Nasal
    let s0 = k - 1;
    if (w[k - 1] === 'i' && k >= 2 && 'ae'.includes(w[k - 2])) s0 = k - 2;
    for (let j = s0; j < k; j++) st[j] = 'nasal';
    st[k] = 'nasal';   // n/m bleibt schwarz
    const group = w.slice(s0, k + 1);
    kinds.push('nasal');
    rules.push({ pos: s0, text: 'Nasalvokal: ' + group });
    nasals.push({ from: s0, to: k, hint: nasalHint(w, s0, k), eNasal: w[s0] === 'e' });
  }

  // ui wird als üi gesprochen; das u gehört dann zu ui (kein eigenes ü). Stummes u (gu) bleibt aus.
  for (let k = 0; k < n - 1; k++) {
    if (w.substr(k, 2) === 'ui' && !(k > 0 && (w[k - 1] === 'g' || w[k - 1] === 'q')) && w[k + 2] !== 'l' && st[k] !== 'nasal') {
      uis.push({ from: k, to: k + 1 });
      kinds.push('ui');
      rules.push({ pos: k, text: 'ui wird üi' });
      k += 1;
    }
  }

  // oi wird als oa gesprochen (wie in Koala)
  for (let k = 0; k < n - 1; k++) {
    if (w.substr(k, 2) === 'oi') {
      ois.push({ from: k, to: k + 1 });
      kinds.push('oi');
      rules.push({ pos: k, text: 'oi wird oa (wie in Koala)' });
      k += 1;
    }
  }

  // eu, œu und oeu werden als ö gesprochen (wie in schön, Hölle, bœuf)
  for (let k = 0; k < n - 1; k++) {
    if (w.substr(k, 3) === 'oeu') {
      eus.push({ from: k, to: k + 2 });
      kinds.push('eu');
      rules.push({ pos: k, text: 'oeu wird ö (wie in bœuf)' });
      k += 2;
      continue;
    }
    const pair = w.substr(k, 2);
    if (pair === 'eu' || pair === 'œu') {
      eus.push({ from: k, to: k + 1 });
      kinds.push('eu');
      rules.push({ pos: k, text: 'eu/œu wird ö (wie in schön)' });
      k += 1;
    }
  }

  // ai und ei werden als offenes ä gesprochen (wie in Bär); Nasale (ain, ein) bleiben beim Nasal-Hinweis
  for (let k = 0; k < n - 1; k++) {
    const pair = w.substr(k, 2);
    // ei vor l mouillé (bouteille, soleil): nur das e wird als e gesprochen, das i und die ll regelt der l-mouillé-Hinweis
    if (pair === 'ei' && w[k + 2] === 'l' && st[k] !== 'nasal' && st[k + 1] !== 'nasal') {
      vokals.push({ from: k, to: k, text: 'e' });
      kinds.push('vokal');
      rules.push({ pos: k, text: 'ei vor l mouillé: e wird wie e gesprochen' });
      continue;
    }
    if ((pair === 'ai' || pair === 'ei' || pair === 'aî') && !VOKAL[w] && st[k] !== 'nasal' && st[k + 1] !== 'nasal' && w[k + 2] !== 'l') {
      ais.push({ from: k, to: k + 1 });
      kinds.push('ai');
      rules.push({ pos: k, text: 'ai/ei wird offenes ä (wie in Bär)' });
      k += 1;
    }
  }

  // au und eau werden als geschlossenes o gesprochen: Rahmen mit schwebendem o
  for (let k = 0; k < n; ) {
    if (w.substr(k, 3) === 'eau') { aus.push({ from: k, to: k + 2 }); kinds.push('au'); rules.push({ pos: k, text: 'eau/au wird o gesprochen (wie in Boot)' }); k += 3; }
    else if (w.substr(k, 2) === 'au') { aus.push({ from: k, to: k + 1 }); kinds.push('au'); rules.push({ pos: k, text: 'eau/au wird o gesprochen (wie in Boot)' }); k += 2; }
    else k++;
  }

  // ou wird als u gesprochen: Rahmen um ou mit schwebendem u
  for (let k = 0; k < n - 1; k++) {
    if (w[k] === 'o' && w[k + 1] === 'u') {
      ous.push({ from: k, to: k + 1 });
      kinds.push('ou');
      rules.push({ pos: k, text: 'ou wird u gesprochen (wie in Buch)' });
    }
  }

  // qu wird als hartes k gesprochen; das u ist stumm
  for (let k = 1; k < n; k++) {
    if (w[k - 1] === 'q' && w[k] === 'u') {
      st[k] = 'silent';
      qus.push({ from: k - 1, to: k });
      kinds.push('qu');
      rules.push({ pos: k - 1, text: 'qu wird k, u stumm' });
    }
  }

  // gu vor e oder i: das u ist stumm und macht das g hart (Garten)
  for (let k = 1; k < n - 1; k++) {
    if (w[k] === 'u' && w[k - 1] === 'g' && 'eiéèêy'.includes(w[k + 1])) {
      st[k] = 'silent';
      kinds.push('gu');
      gus.push({ from: k - 1, to: k });
      rules.push({ pos: k, text: 'gu vor e/i: u stumm (g hart)' });
    }
  }

  // u als ü, außer in ou, eu, au und nach q
  const uPos = [];
  for (let k = 0; k < n; k++) {
    // u im Nasal (un, um) ist kein ü
    if (w[k] === 'u' && st[k] !== 'nasal' && st[k] !== 'silent' && w[k + 1] !== 'i' && w[k + 1] !== 'y' && !(k > 0 && 'oeaqœ'.includes(w[k - 1]))) uPos.push(k);
  }
  if (uPos.length) { rules.push({ pos: uPos[0], text: 'u als ü' }); kinds.push('ue'); }

  const csoftArrows = [];
  // Regeln in der Reihenfolge ihres Auftretens im Wort
  // ga, go, gu: g klingt hart wie deutsch g. gue: g hart, e wird nicht ausgesprochen.
  for (let k = 0; k < n - 1; k++) {
    if (w[k] !== 'g') continue;
    const nx = w[k + 1];
    if ('aou'.includes(nx) && !(nx === 'u' && 'eiéèêy'.includes(w[k + 2] || '') && w[k + 2])) {
      vokals.push({ from: k, to: k, text: 'g (hart)' });
      kinds.push('ghard');
      rules.push({ pos: k, text: 'ga/go/gu: g wie deutsch g' });
      csoftArrows.push({ c: k, v: k + 1, gArrow: true });
    }
    if (nx === 'u' && w[k + 2] === 'e') {
      // u ist stumm; das e ist nicht zwingend stumm (guerre) und wird von den anderen Regeln bestimmt
      st[k + 1] = 'silent';
      kinds.push('gu');
      rules.push({ pos: k + 1, text: 'gue: u stumm, g hart' });
    }
  }
  // c vor e, é, è, ê, ë, i, î, ï, y klingt weich wie s (ç immer s)
  for (let k = 0; k < n; k++) {
    if (w[k] === 'ç') {
      vokals.push({ from: k, to: k, text: 's (weich)' });
      kinds.push('csoft');
      rules.push({ pos: k, text: 'ç wird s (weich), vor a/o/u. Ohne Cedille wäre es k' });
    } else if (w[k] === 'c' && k < n - 1 && 'eéèêëiîïy'.includes(w[k + 1])) {
      const nx = w[k + 1];
      vokals.push({ from: k, to: k, text: 's (weich)' });
      kinds.push('csoft');
      rules.push({ pos: k, text: 'c vor e/i/y: s (weich)' });
      csoftArrows.push({ c: k, v: k + 1 });
    } else if (w[k] === 'c' && k < n - 1 && 'aouâôûàùlrt'.includes(w[k + 1])) {
      vokals.push({ from: k, to: k, text: 'c!' });
      kinds.push('chard');
      rules.push({ pos: k, text: 'c vor a/o/u/Konsonant: k (hart)' });
      csoftArrows.push({ c: k, v: k + 1 });
    }
  }
  // y zwischen zwei Vokalen: i + j (das erste i gehört zum Vokal davor, das zweite klingt wie j)
  const VOWEL_RE = /[aeiouyàâäéèêëîïôöùûüœ]/;
  for (let k = 1; k < n - 1; k++) {
    // ay/oy/uy vor einer stummen Endung (pays: s ist stumm) zählt wie am Wortende: der Diphthong bleibt
    const silentTail = k + 1 < n && /^[dpstxz]+$/.test(w.slice(k + 1));
    if (w[k] === 'y' && VOWEL_RE.test(w[k - 1]) && (VOWEL_RE.test(w[k + 1]) || (silentTail && 'aou'.includes(w[k - 1])))) {
      const AY = { a: 'ej', o: 'uaj', u: 'üij' };
      const AYCHAIN = { a: 'ay führt zu aij, ai wird zu ä/e → ej', o: 'oy führt zu oij, oi wird zu ua → uaj', u: 'uy führt zu uij, ui wird zu üi → üij' };
      if (AY[w[k - 1]]) {
        vokals.push({ from: k - 1, to: k, text: AY[w[k - 1]] });
        kinds.push('yij');
        rules.push({ pos: k - 1, text: AYCHAIN[w[k - 1]] });
      } else {
        vokals.push({ from: k, to: k, text: 'i + j' });
        kinds.push('yij');
        rules.push({ pos: k, text: 'y zwischen Vokalen: i + j' });
      }
    }
  }
  // g vor e, é, è, ê, i, y klingt weich wie sch. Bei ge + a/o (geo, gea) ist das e stumm.
  const gHide = [];
  for (let k = 0; k < n - 1; k++) {
    if (w[k] !== 'g') continue;
    const nx = w[k + 1];
    if ('eéèêëiîïy'.includes(nx)) {
      vokals.push({ from: k, to: k, text: 'sch (weich)' });
      gHide.push(k + 1);   // e/i/y steht außerhalb der Box
      csoftArrows.push({ c: k, v: k + 1, gArrow: true });
      kinds.push('gsoft');
      rules.push({ pos: k, text: 'g vor e/i/y: sch (weich)' });
      if (nx === 'e' && (w[k + 2] === 'a' || w[k + 2] === 'o')) {
        st[k + 1] = 'silent';
        rules.push({ pos: k + 1, text: 'ge vor a/o: e stumm' });
      }
    }
  }
  // é wird als e gesprochen
  for (let k = 0; k < n; k++) {
    if (w[k] === 'é' || w[k] === 'è' || w[k] === 'ê') {
      // é wird e gesprochen, è und ê werden ä gesprochen
      const laut = w[k] === 'é' ? 'e' : 'ä';
      vokals.push({ from: k, to: k, text: w[k] === 'é' ? 'e' : 'e[ä]' });
      kinds.push('acute');
      rules.push({ pos: k, text: w[k] + ' wird e/' + laut + ' gesprochen' });
      // Am Wortende -ès: ohne den Akzent wäre das es stumm
      if (w.endsWith('ès') && k === n - 2) rules.push({ pos: k, text: '-ès am Ende: sonst e stumm' });
      // In offener Silbe wäre der Vokal sonst ö; der Akzent macht ihn zu e (é) bzw. ä (è, ê)
      if (syllableCuts(w).includes(k + 1)) rules.push({ pos: k, text: w[k] + ' in offener Silbe: ' + laut + ' statt ö' });
    }
  }
  // v wird wie deutsch w gesprochen (wie in Wasser)
  for (let k = 0; k < n; k++) {
    if (w[k] === 'v') {
      vokals.push({ from: k, to: k, text: 'w' });
      kinds.push('v');
      rules.push({ pos: k, text: 'v wie deutsch w (Wasser)' });
    }
  }
  // Grundregel: gesprochenes e in offener Silbe = ö, in geschlossener Silbe = e (nur einfache e, keine anderen Hinweise)
  {
    const covered = new Set();
    const mark = (from, to) => { for (let j = from; j <= to; j++) covered.add(j); };
    [...vokals, ...ees, ...eus, ...ais, ...aus, ...ous, ...ois, ...uis, ...gus].forEach(x => mark(x.from, x.to));
    nasals.forEach(x => mark(x.from, x.to));
    const cutsE = syllableCuts(w);
    const isCons = c => c !== undefined && !VOW.includes(c);
    // e am Wortanfang vor Konsonant (essuyer, elle, école): offen = ö, geschlossen = e
    if (n >= 3 && w[0] === 'e' && !st[0] && !covered.has(0) && isCons(w[1])) {
      const ncI = cutsE.find(c => c > 0);
      const closedI = ncI === undefined || ncI > 1;
      vokals.push({ from: 0, to: 0, text: closedI ? 'e' : 'ö' });
      kinds.push('schwa');
      rules.push({ pos: 0, text: closedI ? 'e in geschlossener Silbe bleibt e' : 'e in offener Silbe: ö oder stumm' });
    }
    for (let k = 1; k < n - 1; k++) {
      if (w[k] !== 'e' || st[k] || covered.has(k)) continue;
      // Vokal davor (ie in pied) ist erlaubt: das e steht dann trotzdem in einer Silbe, die von der Grundregel bestimmt wird
      if (VOW.includes(w[k + 1])) continue;
      // Vorrang: die Drei-Konsonanten-Regel bestimmt dieses e, die Silbenregel wird dann nicht angezeigt
      if (rules.some(r => r.pos === k && r.text.startsWith('Drei-Konsonanten'))) continue;
      if (!isCons(w[k + 1])) continue;
      const nextCut = cutsE.find(c => c > k);
      const closed = nextCut === undefined ? true : nextCut > k + 1;
      vokals.push({ from: k, to: k, text: closed ? 'e' : 'ö' });
      kinds.push('schwa');
      rules.push({ pos: k, text: closed ? 'e in geschlossener Silbe bleibt e' : 'e in offener Silbe: ö oder stumm' });
    }
  }
  // Nasal geht vor: ein e, das zu einem Nasal (en, em) gehört, ist kein eigenes e. Drei-Konsonanten- und Silbenregel entfallen dafür (parent)
  nasals.forEach(x => {
    if (w[x.from] !== 'e') return;
    for (let i = vokals.length - 1; i >= 0; i--) if (vokals[i].from >= x.from && vokals[i].to <= x.to && vokals[i].text !== 'a(ng)') vokals.splice(i, 1);
    for (let i = rules.length - 1; i >= 0; i--) if (rules[i].pos >= x.from && rules[i].pos <= x.to && /^Drei-Konsonanten|Silbe/.test(rules[i].text)) rules.splice(i, 1);
  });
  // Einsilbige Wörter mit e (je, le, est): für die Regelauswahl "e in einsilbigen Wörtern"
  if (syllableCuts(w).length === 0 && /[eéèêë]/.test(w)) kinds.push('einsilbig');
  // Alle Pfeile nummerieren (von links nach rechts) und dieselbe Nummer vor die Regel setzen
  const SUP = ['¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
  const arrowList = csoftArrows.concat(nnArrows, erArrows).sort((x, y) => x.c - y.c);
  arrowList.forEach((ar, i) => {
    ar.num = i < SUP.length ? SUP[i] : String(i + 1);
    rules.forEach(r => {
      if (r.pos === ar.c && /^(c |ç|ga\/go|g vor|Vokal offen|keine Nasale|Endung -ver)/.test(r.text)) r.text = ar.num + ' ' + r.text;
    });
  });
  // Liaison (nur im Satz, obligatorische Fälle): der Endkonsonant wird gesprochen
  if (liaisonOn && n > 1 && st[last] === 'silent' && 'dpstxz'.includes(w[last])) {
    st[last] = 'spoken';
    for (let i = rules.length - 1; i >= 0; i--) if (rules[i].pos === last && /^Stumm/.test(rules[i].text)) rules.splice(i, 1);
    rules.push({ pos: last, text: 'Liaison nach ' + liaisonOn + ': ' + w[last] + ' wird vor Vokal gesprochen' });
  } else if (liaisonOn && n > 1 && st[last] === 'nasal' && 'nm'.includes(w[last])) {
    // Nasal-Liaison (un, mon, en): das n wird gesprochen, der Vokal davor ist nicht mehr nasal
    st[last] = 'spoken';
    for (let j = 0; j < last; j++) if (st[j] === 'nasal') st[j] = null;
    for (let i = nasals.length - 1; i >= 0; i--) if (nasals[i].to === last) nasals.splice(i, 1);
    for (let i = rules.length - 1; i >= 0; i--) if (/^Nasal/.test(rules[i].text) && rules[i].pos < last) rules.splice(i, 1);
    rules.push({ pos: last, text: 'Liaison nach ' + liaisonOn + ': ' + w[last] + ' wird vor Vokal gesprochen' });
  }
  const ordered = rules.slice().sort((x, y) => x.pos - y.pos).map(r => r.text);
  return { st, kinds, ch, uPos, nasals, gus, ous, aus, ais, eus, ois, uis, ees, vokals, qus, csoftArrows: csoftArrows.concat(nnArrows, erArrows), ruleList: rules, rules: ordered.filter((x, i) => ordered.indexOf(x) === i) };
}

/* ---------- Nasale: Lautangabe über dem Nasalvokal ----------
   o(ng): on, om | a(ng): an, am, en, em | ä(ng): in, im, ain, aim, ein, eim, yn, ym, en nach i/é/y | ä(ng): un, um */
function nasalHint(w, s0, k) {
  const g = w.slice(s0, k + 1);
  // Ausnahme zur Regel "en nach i = ä(ng)": client wird klijɑ̃ gesprochen
  if (w === 'client') return 'a(ng)';
  if (g === 'on' || g === 'om') return 'o(ng)';
  if (g === 'un' || g === 'um') return 'ä(ng)';
  if (['in', 'im', 'ain', 'aim', 'ein', 'eim', 'yn', 'ym'].includes(g)) return 'ä(ng)';
  if (g === 'en' || g === 'em') return s0 > 0 && 'iéy'.includes(w[s0 - 1]) ? 'ä(ng)' : 'a(ng)';
  if (g === 'an' || g === 'am') return 'a(ng)';
  return '';
}

/* ---------- Silben ----------
   Heuristik: Vokalgruppen sind Silbenkerne. Ein stummes e am Wortende (und stummes es) bildet keine Silbe.
   Zwischen zwei Kernen: ein Konsonant geht zur nächsten Silbe; bei zwei oder mehr Konsonanten
   bleibt der letzte Konsonant (oder die Gruppe pl, bl, cl, fl, gl, pr, br, cr, dr, fr, gr, tr, vr, ch, ph, th, gn)
   bei der nächsten Silbe. Gibt die Start-Positionen einer neuen Silbe zurück. */
// Vokalpaare, die zusammen einen Laut bilden (eau: e+a+u, dazu die Paare unten)
const DIPH = ['ai', 'ei', 'au', 'eu', 'ou', 'oi', 'oy', 'ui', 'ie', 'ay', 'ey', 'œu'];
function DIPH_OK(w, e) {
  if (w.substr(e, 3) === 'eau') return true;
  if (w.substr(e - 2, 3) === 'eau' && e - 2 >= 0) return true;
  // i vor e, é, è, ê ist ein Gleitvokal (pièce, lièvre, pied): kein eigener Silbenkern
  if (w[e] === 'i' && e + 1 < w.length && 'eéèêë'.includes(w[e + 1])) return true;
  // -ion ist eine Gleitsilbe: das i gehört zum o (question = ques|tion)
  if (w.substr(e, 2) === 'io' && w[e + 2] === 'n') return true;
  return DIPH.includes(w.substr(e, 2));
}
function syllableCuts(w) {
  const n = w.length;
  // gu vor e/i/y: das u ist stumm (langue, guerre) und zählt nicht als Vokal
  // Verbendung -ent (ils répètent): das e ist stumm und zählt nicht als Vokal
  const verbEnt = n >= 5 && w.endsWith('ent') && (POS_HINT ? POS_HINT.get(w) === 'verb' : (!w.endsWith('ment') && !ENT_NICHT_VERB.includes(w)));
  const isV = k => !(verbEnt && k === n - 3) && 'aeiouyàâéèêëîïôùûœ'.includes(w[k]) && !(w[k] === 'u' && k > 0 && (w[k - 1] === 'q' || (w[k - 1] === 'g' && (k + 1 < n && 'eiéèêy'.includes(w[k + 1])))));
  // Stummes e am Wortende zählt nicht als Vokal
  const lim = w.endsWith('e') && n > 2 ? n - 1 : n;
  const isVk = k => k < lim && isV(k);
  const groups = [];
  for (let k = 0; k < n; ) {
    // y gilt als doppeltes i: hinter dem y endet die Silbe (pay|er, voy|age, joy|eux)
    // Nur bekannte Buchstabenpaare sind ein Laut (ai, ou, eu, eau ...). Zwei Vokale wie é + u sind zwei Laute.
    if (isVk(k)) { let e = k; while (e + 1 < n && isVk(e + 1) && w[e] !== 'y' && DIPH_OK(w, e)) e++; groups.push([k, e]); k = e + 1; }
    else k++;
  }
  // Stummes -es bildet keine Silbe (femmes); das stumme e am Wortende ist schon ausgenommen
  if (groups.length > 1 && w.endsWith('es') && n > 3 && groups[groups.length - 1][0] === n - 2) groups.pop();
  const cluster = /^[pbcdfgtv][lr]$|^(ch|ph|th|gn)$/;
  const cuts = [];
  for (let g = 0; g < groups.length - 1; g++) {
    const a = groups[g][1] + 1, b = groups[g + 1][0];
    // Ein stummes u in der Lücke gehört zum g oder q davor (gu, qu): es zählt nicht als Konsonant
    const C = w.slice(a, b).replace(/u/g, "");
    let cut;
    if (C.length === 0) cut = b;
    else if (C.length === 1) cut = a;
    else if (C.length === 2) cut = cluster.test(C) ? a : a + 1;
    else cut = cluster.test(C.slice(-2)) ? b - 2 : b - 1;
    cuts.push(cut);
  }
  // n/m direkt vor einem gesprochenen Vokal gehört zur nächsten Silbe (ami: a|mi). Ein stummes e am Ende zählt nicht (ruine, une)
  for (let k = 1; k < n - 1; k++) {
    if ((w[k] === 'n' || w[k] === 'm') && isVk(k - 1) && isVk(k + 1) && !cuts.includes(k)) cuts.push(k);
  }
  return cuts.sort((x, y) => x - y);
}

/* ---------- Anzeige ---------- */
function drawArrows(el, arrows) {
  el.querySelectorAll('svg.arrows').forEach(s => s.remove());
  if (!arrows.length) return;
  const base = el.getBoundingClientRect();
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'arrows');
  svg.setAttribute('width', base.width);
  svg.setAttribute('height', base.height);
  svg.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;overflow:visible;color:var(--text)';
  svg.innerHTML = '<defs><marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 z" fill="currentColor"/></marker></defs>';
  arrows.forEach(({ c, v, v2, num, toCut, straight, erArrow }) => {
    const cs = toCut !== undefined ? el.querySelector('.sep[data-cut="' + toCut + '"]') : el.querySelector('[data-i="' + c + '"]');
    const vs = el.querySelector('[data-i="' + v + '"]');
    if (!cs || !vs) return;
    const rc = cs.getBoundingClientRect();
    let rv = vs.getBoundingClientRect();
    if (v2 !== undefined) {
      const vs2 = el.querySelector('[data-i="' + v2 + '"]');
      if (vs2) {
        const r2 = vs2.getBoundingClientRect();
        const left = Math.min(rv.left, r2.left), right = Math.max(rv.right, r2.right);
        rv = { left, width: right - left, bottom: Math.max(rv.bottom, r2.bottom) };
      }
    }
    const x1 = rc.left + rc.width / 2 - base.left;
    const y1 = rc.bottom - base.top + 6;
    const x2 = rv.left + rv.width / 2 - base.left;
    const y2 = rv.bottom - base.top + 6;
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', straight ? 'M ' + x2 + ' ' + y2 + ' L ' + x1 + ' ' + y1 : 'M ' + x2 + ' ' + y2 + ' Q ' + (x1 + x2) / 2 + ' ' + (Math.max(y1, y2) + 34) + ' ' + x1 + ' ' + y1);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.6');
    path.setAttribute('marker-end', 'url(#arrowhead)');
    svg.appendChild(path);
    if (num && !hideArrowNums) {
      const lb = document.createElementNS(ns, 'text');
      lb.setAttribute('x', straight ? (x1 + x2) / 2 - 4 : (x1 + x2) / 2 + 6);
      // Pfeil zum er: Nummer unter dem Bogen, damit sie nicht vom Rahmen des er verdeckt wird
      lb.setAttribute('y', straight ? Math.max(y1, y2) + 17 : erArrow ? Math.max(y1, y2) + 34 + 16 : (Math.max(y1, y2) + 34) / 2 + (y1 + y2) / 4 + 2);
      lb.setAttribute('font-size', '18');
      lb.setAttribute('font-weight', 'bold');
      lb.setAttribute('fill', 'currentColor');
      lb.textContent = num;
      svg.appendChild(lb);
    }
  });
  el.appendChild(svg);
}

function drawWordInto(el, w, tip, apos = [], opts = {}) {
  const O = Object.assign({ group: 'all', onlyRule: false, style: 'frame' }, opts);
  curApos = apos;
  const a = analyze(w);
  // Hinweistexte als Tooltip (nur bei Sätzen): Regeln nach Position
  const tipMap = new Map();
  if (tip) a.ruleList.forEach(r => { if (!tipMap.has(r.pos)) tipMap.set(r.pos, []); const arr = tipMap.get(r.pos); if (!arr.includes(r.text)) arr.push(r.text); });
  const tipAt = (from, to) => { const out = []; for (let j = from; j <= to; j++) (tipMap.get(j) || []).forEach(x => { if (!out.includes(x)) out.push(x); }); return out.join('\n'); };
  const cuts = syllableCuts(w);
  // Hinweise: jeder bekommt eine Gruppe aus Buchstaben, über der er mittig schwebt
  const hints = [];
  a.ees.forEach(x => hints.push({ from: x.from, to: x.to, text: 'é -> e', cls: 'acc acc-ee', combo: true }));
  a.vokals.forEach(x => hints.push({ from: x.from, to: x.to, text: x.text, cls: 'acc acc-vokal', combo: true }));
  a.ch.forEach(c => hints.push({ from: c.k, to: c.k + 1, text: c.laut, cls: 'acc acc-ch', combo: true }));
  a.nasals.forEach(x => hints.push({ from: x.from, to: x.to, text: x.hint, cls: 'acc acc-nasal', combo: true, eNasal: !!x.eNasal }));
  a.uPos.forEach(k => hints.push({ from: k, to: k, text: 'ü', cls: 'acc acc-ue', combo: true }));
  // gu vor e/i: Rahmen um gu mit schwebendem g
  a.gus.forEach(x => hints.push({ from: x.from, to: x.to, text: 'g', cls: 'acc acc-gu', combo: true }));
  // ou: Rahmen mit schwebendem u
  a.ous.forEach(x => hints.push({ from: x.from, to: x.to, text: 'u', cls: 'acc acc-ou', combo: true }));
  // au / eau: Rahmen mit schwebendem o
  a.aus.forEach(x => hints.push({ from: x.from, to: x.to, text: 'o', cls: 'acc acc-au', combo: true }));
  // ai / ei: Rahmen mit schwebendem ä
  a.ais.forEach(x => hints.push({ from: x.from, to: x.to, text: ['ai', 'aî'].includes(w.substr(x.from, 2)) ? 'e' : 'e[ä]', cls: 'acc acc-ai', combo: true }));
  // eu / œu: Rahmen mit schwebendem ö
  a.eus.forEach(x => hints.push({ from: x.from, to: x.to, text: 'ö', cls: 'acc acc-eu', combo: true }));
  // oi: Rahmen mit schwebendem oa
  a.ois.forEach(x => hints.push({ from: x.from, to: x.to, text: 'ua', cls: 'acc acc-oi', combo: true }));
  // ui: Rahmen mit schwebendem üi
  a.uis.forEach(x => hints.push({ from: x.from, to: x.to, text: 'üi', cls: 'acc acc-ui', combo: true }));
  a.qus.forEach(x => hints.push({ from: x.from, to: x.to, text: 'k!', cls: 'acc acc-qu', combo: true }));
  // Überlappende Annotationen (z. B. c weich + Nasal oder é) werden zu einem Rahmen zusammengefasst
  const grp = O.group;
  const onlyRule = O.onlyRule && grp !== 'all';
  const inGrp = h => hintGroup(h) === grp || ((grp === 'e' || grp === 'e1') && isEHint(h)) || (grp === 'inf' && (h.cls || '').includes('acc-ee'))
    || (grp === 'kombi' && ((h.cls || '').includes('acc-ch') || ['j', 'ij', 'ej', 'uaj', 'üij'].includes(h.text)));
  // Alle Regeln werden berechnet; überlappende Annotationen werden zu einem Rahmen zusammengefasst
  const merged = [];
  hints.slice().sort((x, y) => x.from - y.from).forEach(h => {
    const last = merged[merged.length - 1];
    if (last && h.combo && last.combo && h.from <= last.to) {
      last.to = Math.max(last.to, h.to);
      last.members.push(h);
    } else merged.push({ from: h.from, to: h.to, text: h.text, cls: h.cls, combo: h.combo, members: [h] });
  });
  // Anzeige: ch mit sch wird sch!, g mit sch (weich) wird sch (nur Anzeige, die Erkennung bleibt)
  const disp = m => m.cls && m.cls.includes('acc-ch') && m.text === 'sch' ? 'sch!' : m.text === 'sch (weich)' ? 'sch' : m.text;
  const textOf = ms => { const out = []; ms.forEach(m => { const t = disp(m); if (t && !out.includes(t)) out.push(t); }); if (out.includes('üi') && out.includes('ä(ng)')) return 'u-ä(ng)'; return out.join(' / '); };
  let shown = merged.map(m => { m.text = textOf(m.members); return m; });
  // Nur diese Regel: Boxen anderer Regeln ausblenden, Rest bleibt wie berechnet
  if (onlyRule) {
    shown = shown.map(m => {
      const ms = m.members.filter(inGrp);
      if (!ms.length) return null;
      return { from: Math.min(...ms.map(x => x.from)), to: Math.max(...ms.map(x => x.to)), text: textOf(ms), cls: ms[0].cls, combo: ms[0].combo };
    }).filter(Boolean);
  }
  const merged2 = shown;
  const startAt = new Map();
  merged2.forEach(h => { if (!startAt.has(h.from)) startAt.set(h.from, h); });

  const letter = (idx, parent) => {
    const span = document.createElement('span');
    span.textContent = (opts.display || w)[idx]; // Anzeige mit Groß-/Kleinschreibung des Textes
    if (tip) { const tt = tipAt(idx, idx); if (tt) span.title = tt; }
    span.dataset.i = idx;
    if (a.st[idx]) span.className = a.st[idx];
    parent.appendChild(span);
  };
  let k = 0;
  while (k < w.length) {
    if (apos.includes(k) && k > 0) {
      const ap = document.createElement('span');
      ap.className = 'punct';
      ap.textContent = "'";
      el.appendChild(ap);
    }
    if (cuts.includes(k) && k > 0) {
      const sep = document.createElement('span');
      sep.className = 'sep';
      sep.textContent = '|';
      sep.dataset.cut = k;
      el.appendChild(sep);
    }
    const h = startAt.get(k);
    if (h) {
      const wrap = document.createElement('span');
      wrap.className = 'hg' + (h.combo ? ' combo ' + O.style : '');
      if (h.combo && h.text) wrap.setAttribute('data-label', h.text === 's (weich)' ? 's' : h.text); // Breite der Box nach der Anzeige
      if (tip) { const tt = tipAt(h.from, h.to); if (tt) wrap.title = tt; }
      for (let j = h.from; j <= h.to; j++) letter(j, wrap);
      if (h.text) {
        const acc = document.createElement('span');
        acc.className = h.cls;
        acc.textContent = h.text === 's (weich)' ? 's' : h.text; // nur die Anzeige
        wrap.appendChild(acc);
      }
      el.appendChild(wrap);
      k = h.to + 1;
    } else {
      letter(k, el);
      k++;
    }
  }
  const arrowsShown = !onlyRule ? a.csoftArrows : a.csoftArrows.filter(x => x.erArrow ? grp === 'e' : x.gArrow ? grp === 'g' : (x.v2 !== undefined || x.toCut !== undefined) ? grp === 'nasal' : ['c-weich', 'c-hart'].includes(grp));
  drawArrows(el, arrowsShown);
  return a.rules;
}

// Schilder unter dem Wort (bei Sätzen: mit dem Wort davor)
function showRules(list, box) {
  box.textContent = '';
  if (!list.length) {
    const none = document.createElement('span');
    none.className = 'chip';
    none.textContent = 'Keine Regel angewendet';
    box.appendChild(none);
  }
  list.forEach(r => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = r;
    box.appendChild(chip);
  });
}

// Ganzer Satz: jedes Wort wird mit denselben Optionen gezeichnet
// Obligatorische Liaison (nur diese Fälle): Artikel/Begleiter + Nomen, Pronomen + Verb,
// vorangestellte Adjektive + Nomen, einsilbige Präpositionen/Adverbien, feste Wendungen
const LIAISON_DET = ['les', 'des', 'mes', 'tes', 'ses', 'ces', 'nos', 'vos', 'leurs', 'aux', 'un', 'mon', 'ton', 'son', 'certains', 'quelques', 'plusieurs'];
const LIAISON_PRON = ['nous', 'vous', 'ils', 'elles'];
const LIAISON_ADJ = ['petit', 'grand', 'beaux', 'vieux', 'gros', 'mauvais', 'nouveaux', 'bon', 'bons'];
const LIAISON_PREP = ['en', 'dans', 'sous', 'sans', 'chez', 'dès', 'vers', 'devant', 'avant', 'durant', 'pendant', 'hors', 'très', 'plus', 'moins', 'pas', 'jamais', 'toujours', 'assez', 'trop', 'beaucoup', 'tout', 'tant', 'fort', 'plutôt', 'quand', 'comment'];
const LIAISON_FIXED = [['tout', 'à'], ['temps', 'en']];
const VOKAL_START = /^[aeiouyàâäéèêëîïôöùûüœ]/i;

// Gibt die Art der Liaison zurück (für die Regelanzeige) oder '' wenn keine obligatorische Liaison
function liaisonContext(a, b) {
  if (!VOKAL_START.test(b)) return '';
  if (LIAISON_DET.includes(a)) return 'Artikel/Begleiter';
  if (LIAISON_PRON.includes(a)) return 'Personalpronomen';
  if (LIAISON_ADJ.includes(a)) return 'Adjektiv';
  if (LIAISON_PREP.includes(a)) return 'Präposition/Adverb';
  if (LIAISON_FIXED.some(([x, y]) => x === a && y === b)) return 'feste Wendung';
  return '';
}

// Satz: jedes Wort wird mit denselben Optionen gezeichnet, obligatorische Liaisons mit nummerierten Pfeilen.
// el: Container (Klasse "word"), opts wie bei drawWordInto
function renderSentence(s, el, opts = {}) {
  hideArrowNums = true;
  el.textContent = '';
  el.classList.add('sentence');
  const WORD_RE = /^[a-zA-ZàâäçéèêëîïôöùûüœÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŒ]+(?:['’-][a-zA-ZàâäçéèêëîïôöùûüœÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŒ]+)*$/;
  const LIAISON_SUP = ['¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
  const tokens = s.match(/[a-zA-ZàâäçéèêëîïôöùûüœÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŒ]+(?:['’-][a-zA-ZàâäçéèêëîïôöùûüœÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŒ]+)*|\s+|[^\sa-zA-ZàâäçéèêëîïôöùûüœÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŒ]/g) || [];
  const spans = [];
  const liaisons = [];
  tokens.forEach((tok, ti) => {
    const span = document.createElement('span');
    spans.push(span);
    if (/^\s+$/.test(tok)) {
      // Leerzeichen: nur mit opts.keepSpaces sichtbar (Eingabefeld), sonst übersprungen
      if (opts.keepSpaces) { span.className = 'space'; span.textContent = tok; el.appendChild(span); }
      return;
    }
    if (WORD_RE.test(tok)) {
      span.className = 'sw';
      el.appendChild(span);
      const apos = [];
      let cnt = 0;
      for (const ch of tok) { if (ch === "'" || ch === '’') apos.push(cnt); else cnt++; }
      const lw = tok.replace(/['’]/g, '').toLowerCase();
      // Liaison: nächstes Wort (ohne Apostroph) und Kontext prüfen
      let j = ti + 1;
      while (j < tokens.length && /^\s+$/.test(tokens[j])) j++;
      const nxt = tokens[j];
      const nw = nxt !== undefined && WORD_RE.test(nxt) ? nxt.replace(/['’]/g, '').toLowerCase() : undefined;
      const last = lw.length - 1;
      let isLiaison = false;
      const kind = nw !== undefined && last > 0 ? liaisonContext(lw, nw) : '';
      if (kind) {
        const base = analyze(lw);
        const lc = lw[last];
        isLiaison = (base.st[last] === 'silent' && 'dpstxz'.includes(lc)) || (base.st[last] === 'nasal' && 'nm'.includes(lc));
      }
      liaisonOn = isLiaison ? kind : false;
      drawWordInto(span, lw, true, apos, { ...opts, display: tok.replace(/['’]/g, '') });
      liaisonOn = false;
      if (isLiaison) liaisons.push({ from: span, k: last, to: j, sup: LIAISON_SUP });
    } else {
      span.className = 'punct';
      span.textContent = tok;
      el.appendChild(span);
    }
  });
  // Liaison-Pfeile: vom gesprochenen Endkonsonanten zum Vokal des nächsten Wortes
  el.querySelectorAll('svg.liaison').forEach(x => x.remove());
  if (liaisons.length) {
    const base = el.getBoundingClientRect();
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'liaison');
    svg.setAttribute('width', base.width);
    svg.setAttribute('height', base.height);
    svg.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;overflow:visible;color:var(--text)';
    svg.innerHTML = '<defs><marker id="liaisonhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 z" fill="currentColor"/></marker></defs>';
    let num = 0;
    liaisons.forEach(li => {
      const c = li.from.querySelector('[data-i="' + li.k + '"]');
      const v = spans[li.to] && spans[li.to].querySelector('[data-i="0"]');
      if (!c || !v) return;
      const rc = c.getBoundingClientRect();
      const rv = v.getBoundingClientRect();
      const x1 = rc.left + rc.width / 2 - base.left;
      const y1 = rc.bottom - base.top + 6;
      const x2 = rv.left + rv.width / 2 - base.left;
      const y2 = rv.bottom - base.top + 6;
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', 'M ' + x1 + ' ' + y1 + ' Q ' + (x1 + x2) / 2 + ' ' + (Math.max(y1, y2) + 34) + ' ' + x2 + ' ' + y2);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'currentColor');
      path.setAttribute('stroke-width', '1.6');
      path.setAttribute('marker-end', 'url(#liaisonhead)');
      svg.appendChild(path);
      const lb = document.createElementNS(ns, 'text');
      lb.setAttribute('x', (x1 + x2) / 2 + 6);
      lb.setAttribute('y', Math.max(y1, y2) + 34 + 14);
      lb.setAttribute('font-size', '18');
      lb.setAttribute('font-weight', 'bold');
      lb.setAttribute('fill', 'currentColor');
      lb.textContent = hideArrowNums ? '' : (li.sup[num] || String(num + 1));
      svg.appendChild(lb);
      num++;
    });
    el.appendChild(svg);
  }
}
