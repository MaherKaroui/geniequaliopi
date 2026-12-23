// ---------------------------------------------------------------------------
// « Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils (RS7650) » — moteur de
// réponses HUMANISÉES. Action de formation certifiante (FORMA-SOUM, Paris 15e) : 21 h en présentiel,
// 3 journées de 7 h, en salle équipée et sur modèles. 100 % statique (aucun appel IA / réseau).
// Chaque stagiaire reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par stagiaire (besoin, objectif, projet, attentes…), puis diplôme,
//     handicap, budget et disponibilités tirés à part
//   • test de positionnement de DÉBUT (10 questions ouvertes, dans l'ordre des 10 mises en situation, 12 variantes)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées, 12 variantes)
//   • productions des 10 mises en situation (8 variantes par mise en situation) et notes des QCM
//     (le générateur coche les réponses propres au stagiaire ; aucun corrigé n'est recopié)
// Le choix suit le rang du stagiaire dans la session par une permutation : deux stagiaires d'un même groupe
// (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// Inès, « L'Atelier Prunelle » et les clientes Nora, Camille, Sophie, Léa et Mme Duval, cités dans les copies,
// sont FICTIFS (fil rouge du support de cours).
// ---------------------------------------------------------------------------

const normalize = (s?: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour la formation certifiante « Mettre en valeur le regard par la pose d'extensions et le rehaussement
 * de cils (RS7650) » : code RS7650 saisi, ou intitulé qui cite RS7650 ou « mettre en valeur le regard ».
 * Accents, casse et tirets indifférents. Jamais quand un AUTRE code RNCP / RS est saisi ou cité (RS7814, RS7121…),
 * ni pour les formations cils 30 h / 45 h ou les autres formations d'esthétique.
 * À tester AVANT `isCIL30Formation`, `isCIL45Formation` et les règles génériques « esthétique », « beauté ».
 */
export function isCIL21Formation(intitule?: string, code?: string): boolean {
  const c = (code || "").toUpperCase().replace(/\s/g, "");
  if (c === "RS7650") return true;
  if (/^R[N]CP\d|^R[S]\d/.test(c)) return false;
  const t = normalize(intitule).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9']+/g, " ").trim();
  if (!t) return false;
  if (/\brs ?7650\b/.test(t)) return true;
  if (/\b(rs ?\d{3,4}|r[n]cp ?\d+)\b/.test(t)) return false;
  return /\bmettre en valeur le regard\b/.test(t) && /\bcils?\b/.test(t);
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function cil21Seed(nom?: string, prenom?: string): number {
  const src = normalize(nom) + "|" + normalize(prenom);
  let h = 2166136261;
  for (let i = 0; i < src.length; i++) {
    h ^= src.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function isFeminin(civilite?: string, prenom?: string): boolean {
  const c = (civilite || "").toLowerCase();
  if (c.startsWith("mme") || c.startsWith("madame") || c.startsWith("mlle")) return true;
  if (c.startsWith("m.") || c === "m" || c.startsWith("monsieur")) return false;
  const p = (prenom || "").trim().toLowerCase();
  return p.endsWith("a") || p.endsWith("e");
}

/** {e} → e au féminin ; {le} → le ; {ne} → ne ; {/rice} → rice (sinon eur) ; {/se} → se (sinon r) ; {/ère} → ère (sinon er) */
function accorder(txt: string, fem: boolean): string {
  return txt
    .replace(/\{\/rice\}/g, fem ? "rice" : "eur")
    .replace(/\{\/se\}/g, fem ? "se" : "r")
    .replace(/\{\/ère\}/g, fem ? "ère" : "er")
    .replace(/\{le\}/g, fem ? "le" : "")
    .replace(/\{ne\}/g, fem ? "ne" : "")
    .replace(/\{e\}/g, fem ? "e" : "");
}

const PAS = [1, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59];
const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));

/**
 * Rang dans une banque de n réponses : permutation de l'indice du stagiaire.
 * Pour n stagiaires consécutifs, les n rangs sont tous différents ; `sel` change le pas et le décalage.
 */
function rang(idx: number, sel: number, n: number): number {
  if (n <= 1) return 0;
  let pas = PAS[sel % PAS.length] % n || 1;
  while (pgcd(pas, n) !== 1) pas++;
  const r = (idx * pas + sel * 7 + Math.floor(sel / 3)) % n;
  return (r + n) % n;
}

/** Indice de travail : le rang dans la session s'il est connu, sinon l'empreinte nom + prénom. */
const baseIndex = (idx: number | undefined, nom?: string, prenom?: string) =>
  typeof idx === "number" && idx >= 0 ? idx : cil21Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// entretien et contre-indications, hygiène du poste, mapping, protocole de rehaussement, rehaussement et
// teinture, rehaussement adapté (handicap), pose cil à cil, contrôle qualité, traçabilité, conseils et retouches
// ---------------------------------------------------------------------------
export const CIL21_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Comment menez-vous l'entretien avec une nouvelle cliente, et quelles contre-indications connaissez-vous ?", reponseAttendue: "Attentes, mode de vie, loisirs, lunettes ou lentilles, antécédents et réactions ; contre-indications oculaires (infection, inflammation, chirurgie récente), allergies connues (colles, latex) ; report et orientation vers un médecin en cas de doute." },
    { question: "Comment préparez-vous votre poste de travail sur le plan de l'hygiène ?", reponseAttendue: "Hygiène des mains, surfaces nettoyées puis désinfectées, pinces nettoyées puis désinfectées, consommables à usage unique, produits vérifiés, ventilation, température et hygrométrie contrôlées." },
    { question: "Comment choisissez-vous les longueurs et les courbures des extensions selon le regard ?", reponseAttendue: "Diagnostic de la forme de l'œil et du cil naturel ; mapping par zones ; longueur et épaisseur proportionnées au cil naturel ; effet validé avec la cliente." },
    { question: "Comment adaptez-vous un rehaussement de cils à une cliente ?", reponseAttendue: "Taille du pad selon la longueur des cils et l'effet souhaité, produits et temps de pose selon la notice et la nature des cils, test préalable, lentilles retirées." },
    { question: "Que savez-vous du déroulement d'un rehaussement de cils et d'une teinture ?", reponseAttendue: "Préparation, pad, positionnement des cils, lotion de mise en forme puis de fixation avec temps minutés, teinture à usage professionnel après test préalable, soin, symétrie des deux yeux." },
    { question: "Comment accueilleriez-vous une cliente malentendante pour une prestation yeux fermés ?", reponseAttendue: "Face à face, consignes écrites, signaux convenus pendant que les yeux sont fermés, conseils remis par écrit en langage clair." },
    { question: "Que savez-vous de la pose d'extensions cil à cil ?", reponseAttendue: "Nettoyage, patchs, yeux fermés, isolation, juste dose de colle, pose sur un seul cil à distance de la paupière, chronologie selon le mapping, contrôle des cils collés." },
    { question: "À quoi reconnaissez-vous une pose d'extensions réussie ?", reponseAttendue: "Aucun cil collé, adhérence solide, distance de la paupière respectée, densité et ligne régulières, symétrie des deux yeux, aucune surcharge du cil naturel." },
    { question: "Quelles informations notez-vous après une prestation, et pourquoi ?", reponseAttendue: "Fiche cliente : prestation, produits et numéros de lot, contre-indications vérifiées, consentement, observations ; traçabilité en cas d'effet indésirable, cosmétovigilance, respect du RGPD." },
    { question: "Quels conseils donnez-vous après une pose d'extensions ou un rehaussement ?", reponseAttendue: "Délai sans eau ni vapeur selon la notice, brossage quotidien, pas de produit huileux ni de frottement, conduite à tenir en cas d'irritation, retouches toutes les 2 à 4 semaines environ." },
  ],
  fin: [
    { question: "Comment conduisez-vous désormais l'entretien et le repérage des contre-indications ?", reponseAttendue: "Entretien structuré, questionnaire de santé, contre-indications oculaires et allergiques, décision tracée, report et orientation médicale sans diagnostic." },
    { question: "Quel protocole d'hygiène appliquez-vous à votre poste et à votre matériel ?", reponseAttendue: "Friction hydroalcoolique, surfaces et pinces nettoyées puis désinfectées avec temps de contact respecté, usage unique, contrôle des produits, ventilation et hygrométrie." },
    { question: "Comment concevez-vous un mapping personnalisé ?", reponseAttendue: "Forme de l'œil, typologie du regard et cil naturel analysés ; longueurs, courbures et épaisseurs par zone ; présentation honnête et validation par la cliente." },
    { question: "Comment construisez-vous un protocole de rehaussement adapté ?", reponseAttendue: "Pad selon la longueur des cils, produits et temps selon la notice et la nature des cils, test préalable, protocole tracé et validé." },
    { question: "Comment réalisez-vous un rehaussement avec teinture en toute sécurité ?", reponseAttendue: "Préparation, pad, cils positionnés un à un, lotions minutées sans contact avec la peau, teinture après test, rinçage et avis médical en cas d'incident, symétrie." },
    { question: "Comment adaptez-vous une prestation à une cliente en situation de handicap ?", reponseAttendue: "Question ouverte sur ses besoins, communication adaptée, signaux convenus, installation adaptée, supports accessibles." },
    { question: "Comment réalisez-vous une pose cil à cil conforme ?", reponseAttendue: "Phase préparatoire complète, isolation, juste dose de colle, adhérence à 0,5 à 1 mm de la paupière, chronologie alternée selon le mapping, contrôle final." },
    { question: "Comment contrôlez-vous et corrigez-vous le résultat d'une pose ?", reponseAttendue: "Séparation des cils collés, extensions mal placées reposées, symétrie vérifiée et complétée, critères d'homogénéité." },
    { question: "Comment assurez-vous la traçabilité et le suivi de vos prestations ?", reponseAttendue: "Fiche cliente et registre des produits (lots, dates d'ouverture), incidents notés et déclarés si graves, données de santé protégées selon le RGPD." },
    { question: "Quels conseils et quel suivi proposez-vous après la prestation ?", reponseAttendue: "Conseils personnalisés selon la prestation et le mode de vie, mauvaises pratiques, conduite en cas d'irritation, retouche planifiée selon la pousse, support accessible." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// 0 = ne sait pas ou se trompe, 0,5 = notion partielle. Aucune réponse à 1 au début.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — entretien et contre-indications
  [
    ["Je demande l'effet souhaité et je commence la pose.", 0],
    ["Je demande si la cliente a déjà eu une réaction avec une colle.", 0.5],
    ["Je ne connais pas vraiment de contre-indication.", 0],
    ["Je ne travaille pas sur un œil rouge.", 0.5],
    ["Si la cliente insiste, je pose quand même.", 0],
    ["Je demande si elle porte des lentilles.", 0.5],
    ["Je pense qu'une allergie se voit tout de suite, donc je ne pose pas de question.", 0],
    ["Je sais qu'il faut parfois envoyer la cliente chez le médecin, sans savoir quand.", 0.5],
    ["Je fais confiance à la cliente, elle sait ce qu'elle veut.", 0],
    ["Je demande si elle a des allergies connues.", 0.5],
    ["Je n'ai jamais fait remplir de questionnaire de santé.", 0],
    ["Je lui demande si elle fait du sport ou de la piscine.", 0.5],
  ],
  // Q2 — hygiène du poste
  [
    ["Je passe un coup de lingette sur la table en fin de journée.", 0],
    ["Je me lave les mains avant chaque cliente.", 0.5],
    ["Je rince mes pinces à l'eau.", 0],
    ["Je jette les micro-brosses après chaque cliente.", 0.5],
    ["Je réutilise les patchs s'ils sont propres.", 0],
    ["Je passe mes pinces à l'alcool entre deux clientes.", 0.5],
    ["Je ne sais pas ce qu'est un temps de contact.", 0],
    ["J'aère la pièce quand l'odeur de colle est forte.", 0.5],
    ["Je garde le même flacon de colle tant qu'il en reste.", 0],
    ["Je change la protection du lit à chaque cliente.", 0.5],
    ["L'hygiène, c'est surtout d'avoir une tenue propre.", 0],
    ["Je sais qu'il existe des désinfectants spécifiques, sans les connaître.", 0.5],
  ],
  // Q3 — mapping
  [
    ["Je pose la même longueur partout, c'est plus simple.", 0],
    ["Je mets plus long vers l'extérieur pour étirer le regard.", 0.5],
    ["Je choisis toujours les extensions les plus longues, les clientes aiment ça.", 0],
    ["Je regarde si les yeux sont ronds ou en amande.", 0.5],
    ["Je ne connais pas le mot mapping.", 0],
    ["Je sais qu'il existe plusieurs courbures, sans savoir laquelle choisir.", 0.5],
    ["Je choisis l'effet à la mode.", 0],
    ["J'évite les extensions trop lourdes sur des cils fins.", 0.5],
    ["Je copie une photo que la cliente m'apporte.", 0],
    ["Je dessine parfois les longueurs sur le patch.", 0.5],
    ["La forme de l'œil n'a pas d'importance pour moi.", 0],
    ["Je pense qu'il faut adapter les longueurs aux cils naturels.", 0.5],
  ],
  // Q4 — protocole de rehaussement
  [
    ["J'utilise toujours la même taille de pad.", 0],
    ["Je prends un pad plus grand pour des cils longs.", 0.5],
    ["Je ne sais pas ce qu'est un pad.", 0],
    ["Je lis la notice pour les temps de pose.", 0.5],
    ["Je laisse poser plus longtemps pour que ça tienne mieux.", 0],
    ["Je sais qu'il faut retirer les lentilles avant.", 0.5],
    ["Je n'ai jamais fait de rehaussement.", 0],
    ["Je pense que les cils fins demandent moins de temps.", 0.5],
    ["Le temps de pose est le même pour tout le monde.", 0],
    ["J'ai entendu parler d'un test avant la prestation.", 0.5],
    ["Je choisis le pad selon la couleur des yeux.", 0],
    ["Je demande à la cliente l'effet qu'elle veut avant de choisir le pad.", 0.5],
  ],
  // Q5 — rehaussement et teinture
  [
    ["Je mets la lotion sur toute la paupière pour gagner du temps.", 0],
    ["Je sais qu'il y a deux lotions à appliquer l'une après l'autre.", 0.5],
    ["Je colore les cils avec une coloration pour cheveux.", 0],
    ["Je sais qu'il faut un test avant une teinture.", 0.5],
    ["Je ne sais pas comment se déroule un rehaussement.", 0],
    ["Je mets un minuteur pour les temps de pose.", 0.5],
    ["Si ça pique, j'attends la fin du temps de pose.", 0],
    ["Je fais attention à ce que le produit ne coule pas dans l'œil.", 0.5],
    ["J'applique la teinture sans protéger la peau.", 0],
    ["Je relève les cils sur le pad avant la lotion.", 0.5],
    ["Je fais un œil puis l'autre, sans comparer.", 0],
    ["Je sais que les deux yeux doivent avoir le même rendu.", 0.5],
  ],
  // Q6 — cliente malentendante
  [
    ["Je parle plus fort.", 0],
    ["Je lui parle face à face pour qu'elle lise sur mes lèvres.", 0.5],
    ["Je m'adresse à la personne qui l'accompagne.", 0],
    ["J'écris les consignes avant de commencer.", 0.5],
    ["Je ne sais pas comment faire quand ses yeux sont fermés.", 0],
    ["Je pourrais lui toucher l'épaule pour la prévenir.", 0.5],
    ["Je préfère refuser la prestation.", 0],
    ["Je lui donnerais les conseils par écrit.", 0.5],
    ["Je fais comme pour les autres clientes.", 0],
    ["Je lui demanderais comment elle préfère communiquer.", 0.5],
    ["Je n'ai jamais pensé à ce cas.", 0],
    ["Je parlerais lentement, sans masque.", 0.5],
  ],
  // Q7 — pose cil à cil
  [
    ["Je colle l'extension sur deux ou trois cils pour qu'elle tienne mieux.", 0],
    ["Je sais qu'il faut poser une extension par cil.", 0.5],
    ["Je mets beaucoup de colle pour que ça tienne.", 0],
    ["Je sépare les cils avec une pince avant de poser.", 0.5],
    ["Je pose les yeux ouverts pour voir le résultat.", 0],
    ["Je mets des patchs sous les yeux.", 0.5],
    ["Je colle l'extension au ras de la paupière.", 0],
    ["Je sais qu'il ne faut pas toucher la peau.", 0.5],
    ["Je n'ai jamais posé d'extensions.", 0],
    ["Je ne trempe que le bout de l'extension dans la colle.", 0.5],
    ["Je pose un œil entier puis l'autre, sans m'arrêter.", 0],
    ["Je me suis entraîné{e} sur une tête, sans méthode précise.", 0.5],
  ],
  // Q8 — contrôle qualité
  [
    ["Si c'est joli de loin, c'est réussi.", 0],
    ["Je vérifie qu'aucun cil n'est collé à un autre.", 0.5],
    ["Je ne contrôle pas, la cliente regarde dans le miroir.", 0],
    ["Je compare les deux yeux à la fin.", 0.5],
    ["Des cils collés ensemble, ce n'est pas grave.", 0],
    ["Je brosse les extensions pour voir si elles tiennent.", 0.5],
    ["Je ne sais pas comment corriger une extension mal posée.", 0],
    ["Je regarde si la ligne de cils est régulière.", 0.5],
    ["Si un œil est plus fourni, je laisse comme ça.", 0],
    ["Je vérifie que les extensions ne touchent pas la paupière.", 0.5],
    ["Je n'ai pas de méthode de contrôle.", 0],
    ["Je demande l'avis de la cliente avant qu'elle parte.", 0.5],
  ],
  // Q9 — traçabilité
  [
    ["Je ne note rien, je me souviens de mes clientes.", 0],
    ["Je note la date et la prestation dans un carnet.", 0.5],
    ["Je garde les fiches dans un tiroir ouvert.", 0],
    ["Je note les allergies quand la cliente m'en parle.", 0.5],
    ["Je ne connais pas les numéros de lot.", 0],
    ["Je garde le nom de la colle utilisée.", 0.5],
    ["Je mets les photos des clientes sur mes réseaux sans demander.", 0],
    ["Je sais qu'il faut protéger les données des clientes.", 0.5],
    ["Je ne sais pas ce qu'est la cosmétovigilance.", 0],
    ["Je demande l'accord avant de prendre une photo.", 0.5],
    ["Mes fiches sont sur mon téléphone sans mot de passe.", 0],
    ["J'ai entendu parler du RGPD, sans connaître les règles.", 0.5],
  ],
  // Q10 — conseils et retouches
  [
    ["Je dis à la cliente de revenir quand elle veut.", 0],
    ["Je conseille de ne pas mouiller les cils le premier jour.", 0.5],
    ["Le mascara waterproof va très bien sur les extensions.", 0],
    ["Je conseille de brosser les cils.", 0.5],
    ["Je ne donne pas de conseils, ce n'est pas utile.", 0],
    ["Je propose une retouche après quelques semaines.", 0.5],
    ["Si ça gratte, la cliente peut retirer les extensions elle-même.", 0],
    ["Je conseille de ne pas frotter les yeux.", 0.5],
    ["Je ne sais pas pourquoi il faut des retouches.", 0],
    ["J'écris parfois les conseils sur une carte.", 0.5],
    ["Un démaquillant huileux ne pose pas de problème.", 0],
    ["En cas d'irritation, je dirais à la cliente de me rappeler.", 0.5],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  [
    ["Je mène l'entretien avant d'installer la cliente : attentes, mode de vie, lunettes ou lentilles, antécédents.", 1],
    ["Je fais remplir un questionnaire de santé et je vérifie chaque contre-indication.", 1],
    ["En cas de réaction à une pose précédente, je reporte et j'oriente vers un médecin.", 1],
    ["Je ne pose jamais sur un œil infecté, irrité ou opéré récemment.", 1],
    ["Je ne pose pas de diagnostic : je reporte et je conseille un avis médical.", 1],
    ["Je demande toujours les allergies connues, y compris au latex.", 0.5],
    ["Je note ma décision et sa raison sur la fiche cliente.", 1],
    ["Je choisis la technique selon les attentes, les cils et les contre-indications.", 1],
    ["Je repère la sécheresse oculaire et les traitements qui fragilisent les cils.", 0.5],
    ["Je sais refuser avec bienveillance en proposant une alternative.", 0.5],
    ["Je pose une question ouverte sur un besoin d'adaptation.", 0.5],
    ["Je vérifie les contre-indications à chaque rendez-vous, pas seulement le premier.", 1],
  ],
  [
    ["Je fais une friction hydroalcoolique avant et après chaque cliente.", 1],
    ["Je nettoie puis je désinfecte mes pinces en respectant le temps de contact.", 1],
    ["Je désinfecte les surfaces et je change la protection du lit à chaque cliente.", 1],
    ["Patchs, micro-brosses et goupillons sont à usage unique.", 1],
    ["Je vérifie l'étiquetage, le lot et la date d'ouverture de chaque produit.", 1],
    ["Je contrôle l'hygromètre et j'aère la cabine avant de poser.", 1],
    ["Je dispose le matériel dans l'ordre chronologique de la pose.", 0.5],
    ["Je range les pinces désinfectées dans une boîte propre et fermée.", 0.5],
    ["Je garde la fiche de données de sécurité de la colle sur le poste.", 0.5],
    ["Je referme le flacon de colle après chaque prélèvement.", 0.5],
    ["Cheveux attachés, ongles courts, aucun bijou aux mains.", 0.5],
    ["Je trie les déchets et je jette les consommables après chaque cliente.", 0.5],
  ],
  [
    ["J'analyse la forme de l'œil et le cil naturel avant de dessiner le mapping.", 1],
    ["Pour des yeux tombants, je relève le coin externe sans alourdir.", 1],
    ["Pour des yeux rapprochés, j'évite d'allonger le coin interne.", 1],
    ["Je choisis longueur et épaisseur selon ce que le cil naturel peut porter.", 1],
    ["Je dessine le mapping sur le patch et je le montre au miroir.", 1],
    ["Je présente les photos comme des exemples, pas comme une garantie.", 0.5],
    ["Je tiens compte des lunettes dans le choix des longueurs.", 0.5],
    ["Je fais valider l'effet, la durée et le prix avant de commencer.", 1],
    ["Je travaille par zones avec des transitions régulières.", 0.5],
    ["Je choisis la courbure selon la direction du cil naturel.", 0.5],
    ["J'explique à la cliente les limites de ses cils.", 0.5],
    ["Je note le mapping sur la fiche pour la retouche.", 0.5],
  ],
  [
    ["Je choisis la taille du pad selon la longueur des cils et l'effet souhaité.", 1],
    ["J'adapte les temps de pose à la nature des cils, selon la notice.", 1],
    ["Je raccourcis les temps sur des cils fins ou fragilisés.", 1],
    ["Je fais un test préalable selon la notice avant le rehaussement et la teinture.", 1],
    ["Je fais retirer les lentilles et je les fais remettre à la fin.", 0.5],
    ["Je note sur le protocole la taille du pad, les produits et les temps.", 1],
    ["Je fais valider le protocole par la cliente.", 0.5],
    ["Un pad trop petit frise trop, un pad trop grand relève à peine.", 1],
    ["Je vérifie le délai depuis une éventuelle dépose d'extensions.", 0.5],
    ["Je choisis des lotions adaptées aux cils sensibles quand la gamme le permet.", 0.5],
    ["Je reporte si le test préalable n'est pas concluant.", 0.5],
    ["Je demande l'effet souhaité avant de choisir le pad.", 0.5],
  ],
  [
    ["Je positionne les cils un à un sur le pad, sans croisement.", 1],
    ["J'applique la lotion de mise en forme puis la lotion de fixation, minutées.", 1],
    ["Je n'applique aucun produit au contact de la peau ou de la muqueuse.", 1],
    ["J'utilise une teinture réservée à l'usage professionnel, après test.", 1],
    ["Même pad, même placement et mêmes temps pour les deux yeux.", 1],
    ["Si du produit entre dans l'œil, j'arrête et je rince abondamment.", 1],
    ["Je termine par un soin nourrissant.", 0.5],
    ["Je compare les deux yeux à la fin.", 0.5],
    ["Je dégraisse les cils avant de poser le pad.", 0.5],
    ["Je décale l'application d'un œil à l'autre pour garder les mêmes temps.", 0.5],
    ["Je note les temps réels sur la fiche.", 0.5],
    ["Je retire chaque lotion soigneusement avant la suivante.", 0.5],
  ],
  [
    ["Je parle face à la cliente et je lui remets les consignes par écrit.", 1],
    ["Je convient avec elle de signaux pour les moments où ses yeux sont fermés.", 1],
    ["Je lui demande comment elle préfère communiquer.", 1],
    ["Je retire mon masque quand c'est possible pour la lecture labiale.", 0.5],
    ["Je donne les conseils en langage clair et en gros caractères.", 1],
    ["J'adapte l'installation si besoin.", 0.5],
    ["Je vérifie qu'elle a compris avant de commencer.", 0.5],
    ["Je lui laisse la possibilité de poser ses questions par message.", 0.5],
    ["Je préviens d'un toucher léger avant chaque étape.", 1],
    ["Je sais que je peux m'appuyer sur le référent handicap.", 0.5],
    ["Je prévois un peu plus de temps pour le rendez-vous.", 0.5],
    ["Je m'adresse à elle, pas à son accompagnant.", 0.5],
  ],
  [
    ["J'isole chaque cil avant de poser l'extension.", 1],
    ["Je trempe seulement la base de l'extension, sans surplus de colle.", 1],
    ["Je pose à environ 0,5 à 1 mm de la paupière, sans toucher la peau.", 1],
    ["J'alterne les zones et les yeux pour laisser polymériser.", 1],
    ["Patchs posés sans toucher la muqueuse, yeux fermés pendant toute la pose.", 1],
    ["Je renouvelle régulièrement la goutte de colle.", 0.5],
    ["Je suis le mapping validé avec des repères par zone.", 0.5],
    ["Je ne pose jamais sur un cil trop court ou trop fin.", 1],
    ["Je dégraisse les cils avant de commencer.", 0.5],
    ["Je tiens l'extension au tiers de sa longueur pour bien la placer.", 0.5],
    ["Je règle la lampe et ma posture avant de commencer.", 0.5],
    ["Je contrôle l'hygrométrie avant d'ouvrir la colle.", 0.5],
  ],
  [
    ["Je sépare les cils collés et je repose l'extension si besoin.", 1],
    ["Je reprends une extension posée trop près de la paupière.", 1],
    ["Je compare la densité des deux yeux et je complète le moins fourni.", 1],
    ["Je vérifie l'adhérence de chaque extension au goupillon.", 0.5],
    ["Je contrôle la régularité de la ligne et des transitions.", 1],
    ["Je fais un contrôle intermédiaire à mi-pose.", 0.5],
    ["Je retire une extension avec un peu de dissolvant appliqué localement.", 0.5],
    ["Je fais valider le résultat au miroir.", 0.5],
    ["Je vérifie qu'aucune extension ne dépasse de la ligne.", 0.5],
    ["Je contrôle la direction des extensions.", 0.5],
    ["Je note les corrections sur la fiche pour la prochaine fois.", 0.5],
    ["Je contrôle que le cil naturel n'est pas surchargé.", 1],
  ],
  [
    ["Je note les produits et leurs numéros de lot sur la fiche cliente.", 1],
    ["Je tiens un registre avec les dates d'ouverture des produits.", 1],
    ["Je recueille le consentement explicite pour les données de santé.", 1],
    ["Un effet indésirable grave se déclare en cosmétovigilance.", 1],
    ["Mes fiches sont protégées par un mot de passe.", 0.5],
    ["J'ai fixé une durée de conservation des fiches.", 0.5],
    ["Je demande un accord distinct avant de publier une photo.", 1],
    ["Je note tout incident avec la date et les conseils donnés.", 0.5],
    ["Je ne garde que les données utiles à la prestation.", 0.5],
    ["Je note les temps de pose réels du rehaussement.", 0.5],
    ["Je sais retrouver le produit utilisé pour chaque cliente.", 1],
    ["La cliente peut demander la suppression de ses données.", 0.5],
  ],
  [
    ["Je personnalise les conseils selon la prestation et le mode de vie.", 1],
    ["Je planifie la retouche toutes les 2 à 4 semaines environ selon la pousse.", 1],
    ["Je liste les mauvaises pratiques : frotter, huiles, mascara waterproof.", 1],
    ["En cas d'irritation : rincer, ne pas frotter, consulter un médecin si ça persiste.", 1],
    ["Je remets une fiche conseils en langage clair.", 0.5],
    ["Pour une nageuse, je conseille de rincer et de sécher en tamponnant.", 1],
    ["Après un rehaussement, pas d'eau ni de maquillage pendant le délai indiqué.", 0.5],
    ["Je vérifie que la cliente a compris les conseils.", 0.5],
    ["J'explique pourquoi les cils tombent avec leurs extensions.", 0.5],
    ["Je laisse mon contact pour toute question.", 0.5],
    ["Je conseille de brosser les cils chaque jour avec une brossette propre.", 0.5],
    ["Je propose le prochain rendez-vous avant le départ de la cliente.", 0.5],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début. */
const SEL_DEBUT = [54, 51, 45, 45, 4, 8, 57, 36, 47, 13];

export function getCIL21AutoAnswers(
  nom: string | undefined,
  prenom: string | undefined,
  civilite: string | undefined,
  isDebut: boolean,
  nbQuestions = 10,
  idx?: number,
): { reponses: string[]; scores: number[] } {
  const base = baseIndex(idx, nom, prenom);
  const fem = isFeminin(civilite, prenom);
  const bank = isDebut ? DEBUT : FIN;
  const reponses: string[] = [];
  const scores: number[] = [];
  for (let q = 0; q < nbQuestions; q++) {
    const pool = bank[q % bank.length];
    const sel = isDebut ? SEL_DEBUT[q % SEL_DEBUT.length] : q + 5;
    const [txt, score] = pool[rang(base, sel, pool.length)];
    reponses.push(accorder(txt, fem));
    scores.push(score);
  }
  return { reponses, scores };
}

/** Note du QCM de positionnement de DÉBUT, sur 20 : jamais au-dessus de 12, différente pour 8 stagiaires consécutifs. */
const NOTES_DEBUT_SUR_20 = [10, 7, 12, 8, 5, 11, 6, 9];
export function cil21NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function cil21BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((cil21NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/** Réponses au QCM de positionnement de début : exactement `cil21BonnesQcmDebut` bonnes réponses. */
export function cil21ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = cil21BonnesQcmDebut(n, idx, nom, prenom);
  const base = baseIndex(idx, nom, prenom);
  const justes = new Set<number>();
  for (let k = 0; justes.size < bonnes && k < n * 4; k++) justes.add(rang(base + k, 47, n));
  return questions.map((q, qi) => {
    if (justes.has(qi)) return q.correctIndex;
    const fausses = q.options.map((_, i) => i).filter(i => i !== q.correctIndex);
    return fausses[rang(base, qi + 3, fausses.length)];
  });
}

/** Notes des QCM (10 questions : 6 à 10) et des mises en situation (sur 5), différentes d'un stagiaire à l'autre. */
const NOTES_QCM_SUR_10 = [8, 7, 9, 6, 10];
const NOTES_EXERCICE_SUR_5 = [4, 3, 4.5, 3.5, 5, 2.5];
export function cil21NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — une situation cohérente par stagiaire (professionnels de l'esthétique, de la coiffure
// ou du bien-être, conformément aux prérequis de la fiche RS7650).
// ---------------------------------------------------------------------------
interface ProfilBesoin {
  besoin: string;
  objectif: string;
  projet: string;
  attentes: string;
  missions: string;
  contribution: string;
}

const PROFILS: ProfilBesoin[] = [
  {
    besoin: "Ajouter la pose d'extensions de cils cil à cil à la carte de l'institut où {le_sal} exerce comme esthéticien{ne}.",
    objectif: "Je veux poser des extensions cil à cil en sécurité et obtenir la certification RS7650.",
    projet: "La certification me permettra de proposer les extensions de cils dans mon institut dès le mois prochain.",
    attentes: "Il est attendu que {le_sal} réalise des poses régulières et sûres, avec une fiche cliente complète.",
    missions: "Soins du visage et du corps, épilations, accueil et conseil des clientes en institut.",
    contribution: "Elle doit élargir la carte de prestations et fidéliser la clientèle.",
  },
  {
    besoin: "Proposer le rehaussement et la teinture de cils dans son salon de coiffure.",
    objectif: "Mon objectif est de maîtriser le rehaussement de cils, le choix du pad et les temps de pose.",
    projet: "Elle m'aidera à créer un petit espace regard dans mon salon.",
    attentes: "Il est attendu que {le_sal} réalise des rehaussements symétriques et sans incident.",
    missions: "Coupes, couleurs, coiffages et conseil en image auprès de la clientèle du salon.",
    contribution: "Elle doit apporter une prestation complémentaire très demandée.",
  },
  {
    besoin: "Sécuriser une pratique de l'extension de cils apprise seul{e}, avant de la développer.",
    objectif: "Je veux corriger mes gestes d'isolation et connaître les règles d'hygiène et de sécurité des colles.",
    projet: "La certification rassurera mes clientes et me donnera un protocole fiable.",
    attentes: "Il est attendu que {le_sal} applique un protocole sûr, de l'entretien au suivi.",
    missions: "Poses d'extensions de cils à domicile pour une petite clientèle.",
    contribution: "Elle doit garantir la sécurité des clientes et la qualité de mes poses.",
  },
  {
    besoin: "Créer une activité indépendante de prestations du regard après plusieurs années en institut.",
    objectif: "Mon objectif est de maîtriser la pose cil à cil et le rehaussement avant de m'installer.",
    projet: "Elle m'aidera à ouvrir ma cabine regard en micro-entreprise dans les prochains mois.",
    attentes: "Il est attendu que {le_sal} maîtrise les deux prestations de la certification avant son installation.",
    missions: "Soins esthétiques en institut, vente de produits, gestion des rendez-vous.",
    contribution: "Elle doit préparer une installation viable avec une carte regard complète.",
  },
  {
    besoin: "Compléter ses prestations de restructuration des sourcils par le rehaussement de cils.",
    objectif: "Je souhaite proposer un rehaussement de cils avec teinture, en sécurité.",
    projet: "Elle me permettra d'offrir une prestation regard complète à mes clientes.",
    attentes: "Il est attendu que {le_sal} réalise des rehaussements adaptés à chaque type de cils.",
    missions: "Épilations, restructurations et teintures de sourcils, conseil.",
    contribution: "Elle doit valoriser mon expertise du regard.",
  },
  {
    besoin: "Proposer la pose d'extensions à une clientèle de mariées et d'événements.",
    objectif: "Mon objectif est de réaliser des poses naturelles et régulières, adaptées à chaque regard.",
    projet: "Elle m'aidera à proposer une offre beauté complète pour les mariages.",
    attentes: "Il est attendu que {le_sal} propose des effets personnalisés et un suivi après la prestation.",
    missions: "Maquillage événementiel et mariage, conseil en image.",
    contribution: "Elle doit élargir l'offre proposée à ma clientèle événementielle.",
  },
  {
    besoin: "Se spécialiser dans les prestations du regard après l'obtention d'un CAP esthétique.",
    objectif: "Je souhaite acquérir une spécialité recherchée et une certification reconnue.",
    projet: "Elle me permettra de trouver un poste en institut spécialisé dans le regard.",
    attentes: "Il est attendu que {le_sal} réalise des poses et des rehaussements conformes au protocole.",
    missions: "Soins esthétiques de base, accueil des clientes.",
    contribution: "Elle doit faciliter mon embauche dans un institut spécialisé.",
  },
  {
    besoin: "Mieux gérer la traçabilité et le suivi de ses clientes en prestations du regard.",
    objectif: "Mon objectif est de structurer ma fiche cliente, la traçabilité des produits et mes conseils.",
    projet: "Elle m'aidera à réduire les incidents et les retours de clientes.",
    attentes: "Il est attendu que {le_sal} tienne une fiche cliente et un registre des produits complets.",
    missions: "Prestations du regard en institut, suivi des clientes, gestion des stocks de produits.",
    contribution: "Elle doit sécuriser l'activité et améliorer la satisfaction des clientes.",
  },
  {
    besoin: "Ajouter le regard à son activité de praticien{ne} en bien-être.",
    objectif: "Je souhaite proposer le rehaussement de cils et une pose cil à cil naturelle.",
    projet: "Elle me permettra de diversifier mon activité de soins.",
    attentes: "Il est attendu que {le_sal} applique les règles d'hygiène et de sécurité propres au regard.",
    missions: "Soins de bien-être, accueil et conseil de la clientèle.",
    contribution: "Elle doit diversifier mon chiffre d'affaires.",
  },
  {
    besoin: "Former son œil au diagnostic du regard et au mapping, en tant que responsable d'institut.",
    objectif: "Mon objectif est de maîtriser le mapping pour encadrer les poses de l'équipe.",
    projet: "Elle m'aidera à harmoniser les pratiques de l'institut.",
    attentes: "Il est attendu que {le_sal} transmette un protocole commun à l'équipe.",
    missions: "Gestion de l'institut, encadrement de l'équipe, soins esthétiques.",
    contribution: "Elle doit améliorer la qualité et la régularité des prestations de l'institut.",
  },
  {
    besoin: "Reprendre les prestations du regard après une interruption d'activité.",
    objectif: "Je veux actualiser mes connaissances en hygiène, en produits et en techniques.",
    projet: "Elle me permettra de reprendre mon activité avec des pratiques à jour.",
    attentes: "Il est attendu que {le_sal} applique les protocoles actuels d'hygiène et de traçabilité.",
    missions: "Esthéticien{ne} en reprise d'activité, prestations à domicile.",
    contribution: "Elle doit me permettre de relancer mon activité en confiance.",
  },
  {
    besoin: "Rendre ses prestations du regard accessibles à toutes les clientes, y compris en situation de handicap.",
    objectif: "Je souhaite adapter ma communication et mes conseils, tout en sécurisant mes poses.",
    projet: "Elle m'aidera à accueillir une clientèle plus large.",
    attentes: "Il est attendu que {le_sal} adapte l'accueil et remette des conseils accessibles.",
    missions: "Prestations esthétiques en institut, accueil et conseil.",
    contribution: "Elle doit élargir et fidéliser ma clientèle.",
  },
];

/** Profil du stagiaire : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilCIL21(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

function entAccords(txt: string, fem: boolean): string {
  return accorder(txt.replace(/\{le_sal\}/g, fem ? "la stagiaire" : "le stagiaire"), fem);
}

export function getCIL21Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return entAccords(profilCIL21(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production du stagiaire sur les cas des clientes d'Inès puis sur modèle
// Indices : 0 entretien et contre-indications, 1 hygiène du poste, 2 mapping, 3 protocole de rehaussement,
//           4 rehaussement et teinture, 5 rehaussement adapté (Mme Duval), 6 pose cil à cil, 7 contrôle qualité,
//           8 traçabilité et incident, 9 conseils et retouches ; 8 productions par banque.
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Entretien et contre-indications
  [
    "Pour Léa, la réaction après sa dernière pose m'a fait reporter la prestation : je lui ai conseillé de consulter un médecin et j'ai noté ma décision sur sa fiche. Pour Nora, j'ai vérifié les contre-indications et proposé une pose cil à cil légère.",
    "J'ai mené l'entretien de Nora assise face à elle : lunettes, mode de vie, attentes. Aucune contre-indication, donc pose cil à cil avec des extensions fines. Léa, elle, repart sans prestation et avec le conseil de voir un médecin.",
    "Au salon, je posais sans questionnaire ; cette fois, j'ai repéré grâce à l'entretien que Léa avait probablement réagi à une colle. J'ai reporté et je lui ai expliqué que c'était pour sa sécurité.",
    "J'ai suivi le questionnaire de santé point par point avec Nora : yeux, allergies, traitements, chirurgie. Pour Léa, je n'ai pas cherché à deviner la cause : report et avis médical.",
    "Léa voulait absolument sa pose ; j'ai refusé avec bienveillance et proposé de revenir après l'avis de son médecin. Pour Nora, j'ai choisi l'extension plutôt que le rehaussement car elle veut plus de densité.",
    "J'ai appris à ne jamais poser de diagnostic : pour Léa, j'ai simplement noté les paupières gonflées après la dernière pose et je l'ai orientée vers un médecin. Nora a eu un entretien complet.",
    "Avec Nora, j'ai posé une question ouverte sur ses besoins d'installation, puis j'ai vérifié les allergies au latex à cause des patchs. Pour Léa, prestation reportée.",
    "Mon diagnostic de Nora : yeux légèrement tombants, cils fins, pas de contre-indication ; pose légère validée. Pour Léa, j'ai tracé le refus et la raison sur la fiche cliente.",
  ],
  // 1 — Hygiène du poste
  [
    "J'ai vidé la poubelle, nettoyé puis désinfecté les surfaces, et traité les pinces de la veille : nettoyage, désinfection avec le temps de contact, boîte fermée. Ensuite seulement j'ai disposé le matériel dans l'ordre de la pose.",
    "La cabine était trop sèche : j'ai relevé l'hygromètre et attendu de revenir dans la plage de la notice avant d'ouvrir la colle. Les pinces de la veille sont passées au protocole complet de désinfection.",
    "J'ai commencé par l'hygiène des mains et la tenue, puis la désinfection du poste. Je vérifie maintenant le lot et la date d'ouverture de chaque produit.",
    "Je rinçais seulement mes pinces ; j'ai appris à les nettoyer puis à les désinfecter en respectant le temps de contact du produit.",
    "Mon poste est prêt dans l'ordre chronologique, avec des consommables à usage unique et la fiche de données de sécurité de la colle à portée de main.",
    "J'ai changé la protection du lit, aéré la cabine et contrôlé la température avant la pose. Les pinces non traitées de la veille sont reparties en désinfection.",
    "J'ai fait ma check-list d'ouverture : mains, surfaces, pinces, produits, ambiance. Il me manquait l'habitude de noter la date d'ouverture de la colle.",
    "J'ai organisé mon chariot du côté de ma main qui travaille et prévu une boîte fermée pour les pinces désinfectées.",
  ],
  // 2 — Mapping
  [
    "Pour Nora, j'ai dessiné un mapping avec des longueurs progressives vers le coin externe et une courbure plus relevée à l'extérieur, en restant proche de ses cils naturels à cause des lunettes.",
    "J'ai d'abord mesuré les cils naturels de Nora, autour de 7 à 8 mm, puis choisi des extensions fines sans dépasser nettement cette longueur.",
    "Le mapping de Nora remonte le coin externe sans charger le centre ; je le lui ai montré sur le patch avant de commencer.",
    "Je choisissais toujours le même effet ; avec Nora, j'ai adapté longueurs et courbures à ses yeux tombants et à ses cils fins.",
    "J'ai présenté le mapping à Nora avec des photos de vraies poses, en précisant que le résultat dépend de ses cils. Elle a validé la durée et le prix.",
    "Pour ne pas surcharger les cils fins de Nora, j'ai réduit l'épaisseur et gardé des longueurs modérées.",
    "J'ai travaillé par zones avec des transitions régulières et noté le mapping sur la fiche cliente pour la retouche.",
    "Le diagnostic de Nora m'a montré qu'un effet trop long au centre aurait accentué la chute du regard ; j'ai donc relevé l'extérieur.",
  ],
  // 3 — Protocole de rehaussement
  [
    "Pour Camille, j'ai choisi un pad moyen adapté à ses cils d'environ 9 mm et noté un temps de pose raccourci selon la notice, car ses yeux sont sensibles.",
    "J'ai fait retirer ses lentilles à Camille et prévu un test préalable avant le rehaussement et la teinture.",
    "J'utilisais toujours le même pad ; pour Camille, j'ai comparé la longueur de ses cils aux tailles disponibles avant de choisir.",
    "Mon protocole pour Camille indique la taille du pad, les produits avec leurs lots, les temps prévus et le résultat du test.",
    "Comme Camille a les cils droits et clairs, j'ai proposé un rehaussement avec teinture, validé avec elle après le test.",
    "J'ai expliqué à Camille pourquoi un pad trop petit friserait trop ses cils ; elle a choisi un effet naturel.",
    "Pour Camille, j'ai choisi des lotions adaptées aux cils sensibles et vérifié qu'aucune contre-indication n'avait changé depuis le test.",
    "Le protocole de Camille est noté et signé ; je sais maintenant adapter les temps à la nature des cils.",
  ],
  // 4 — Rehaussement et teinture
  [
    "J'ai positionné les cils de Camille un à un sur le pad, appliqué la lotion de mise en forme puis la fixation avec un minuteur pour chaque œil, et la teinture après le test.",
    "Les deux yeux de Camille ont eu le même pad, le même placement et les mêmes temps ; le résultat est symétrique.",
    "J'ai fait attention à ne pas appliquer la lotion trop près de la racine ni sur la peau ; Camille n'a ressenti aucune gêne.",
    "J'ai décalé l'application d'un œil à l'autre pour respecter exactement les temps ; c'était le plus difficile.",
    "Si Camille avait senti une brûlure, j'aurais arrêté, retiré le produit et rincé abondamment, puis noté l'incident avec les lots.",
    "Le brossage des cils sur le pad m'a demandé de la précision ; j'ai repris un œil pour qu'aucun cil ne se croise.",
    "J'ai terminé par un soin nourrissant et noté les temps réels sur la fiche de Camille.",
    "Mon premier rehaussement avec teinture sur modèle est régulier ; la teinture a été choisie avec le modèle.",
  ],
  // 5 — Rehaussement adapté (Mme Duval)
  [
    "Avec Mme Duval, j'ai parlé face à face, sans masque, et écrit les étapes sur une feuille avant de commencer ; nous avons convenu d'un toucher sur l'épaule pour la prévenir.",
    "Ses cils étant fins et fragilisés, j'ai choisi un effet doux et des temps raccourcis selon la notice, sans teinture.",
    "J'ai vérifié ses traitements et l'absence de sécheresse oculaire importante avant d'accepter la prestation.",
    "Je lui ai remis les conseils en gros caractères et je les ai relus avec elle, face à face.",
    "Nous avons convenu qu'elle lève la main pour demander une pause ; elle s'est sentie en confiance.",
    "Pour Mme Duval, j'ai choisi le pad selon la longueur réelle de ses cils et terminé par un soin nourrissant.",
    "Je lui ai laissé la possibilité de me poser ses questions par message écrit après la prestation.",
    "J'ai prévu un rendez-vous plus long pour prendre le temps d'expliquer chaque étape par écrit.",
  ],
  // 6 — Pose cil à cil
  [
    "Pour Nora, j'ai posé les patchs sans toucher la muqueuse, isolé chaque cil et trempé seulement la base de l'extension, à environ 1 mm de la paupière.",
    "J'ai alterné les zones et les deux yeux pour laisser polymériser ; aucun cil n'est resté collé.",
    "L'isolation a été difficile au début ; après la tête d'entraînement, ma pose sur modèle est régulière.",
    "Je mettais trop de colle ; maintenant je renouvelle une petite goutte et je ne trempe que la base.",
    "J'ai suivi le mapping de Nora avec des repères aux coins et au centre, puis j'ai rempli zone par zone.",
    "J'ai laissé de côté les cils trop courts et trop fins, comme prévu dans le protocole.",
    "Ma pose complète sur modèle a pris un peu plus de 2 h 30 ; je dois gagner en rapidité pour l'épreuve.",
    "J'ai contrôlé l'hygromètre avant d'ouvrir la colle et réglé la lampe et ma posture avant de commencer.",
  ],
  // 7 — Contrôle qualité
  [
    "Pour Sophie, j'ai séparé les trois cils collés à la pince, repris l'extension trop proche de la paupière et complété l'œil le moins fourni.",
    "J'ai appris à faire un contrôle intermédiaire à mi-pose : j'aurais repéré plus tôt l'asymétrie.",
    "Le mapping de Sophie n'allongeait pas le coin interne, ce qui convient à ses yeux rapprochés.",
    "J'ai retiré une extension mal placée avec un peu de dissolvant appliqué localement, puis je l'ai reposée.",
    "Mes critères de contrôle : aucun cil collé, distance respectée, ligne régulière, deux yeux symétriques.",
    "J'ai vérifié l'adhérence de chaque extension au goupillon avant de retirer les patchs.",
    "J'ai donné à Sophie les conseils piscine : rincer à l'eau claire et sécher en tamponnant.",
    "Je compte maintenant mes repères par zone pour garder la même densité sur les deux yeux.",
  ],
  // 8 — Traçabilité et incident
  [
    "J'ai conseillé à Sophie de ne pas frotter, de rincer à l'eau claire et de consulter rapidement un médecin, sans poser de diagnostic.",
    "Grâce à la fiche, j'ai retrouvé la colle et les patchs utilisés avec leurs numéros de lot ; j'ai mis ce lot de côté.",
    "J'ai noté l'incident avec la date, les symptômes et mes conseils ; s'il est grave, il sera déclaré en cosmétovigilance.",
    "Ma fiche cliente contenait le consentement pour les données de santé ; elle est protégée par un mot de passe.",
    "Je ne notais pas les lots ; ce cas m'a montré qu'on ne peut rien retrouver sans eux.",
    "J'ai proposé à Sophie une dépose si son médecin l'estime utile, et aucune nouvelle pose sans son avis.",
    "Mon registre des produits indique maintenant la date d'ouverture et la durée d'utilisation après ouverture.",
    "J'ai fixé une durée de conservation pour mes fiches et expliqué à Sophie ses droits sur ses données.",
  ],
  // 9 — Conseils et retouches
  [
    "J'ai rédigé trois fiches : Nora (lunettes, brossage), Sophie (piscine, rinçage et séchage en tamponnant), Camille (pas d'eau ni de maquillage pendant le délai indiqué).",
    "J'ai expliqué que les cils tombent avec leurs extensions et proposé une retouche toutes les 2 à 4 semaines environ.",
    "Ma fiche conseils est en langage clair, en gros caractères, avec des pictogrammes, et je vérifie que la cliente a compris.",
    "J'ai listé les mauvaises pratiques : frotter, arracher, huiles, mascara waterproof, vapeur dans les premières heures.",
    "En cas d'irritation, j'ai écrit sur la fiche : rincer, ne pas frotter, me prévenir et consulter un médecin si ça persiste.",
    "Je propose le prochain rendez-vous avant le départ de la cliente, selon sa pousse et son mode de vie.",
    "Pour Camille, j'ai conseillé de manipuler ses lentilles avec des mains propres et de ne pas utiliser de recourbe-cils.",
    "J'ai laissé mon contact sur chaque fiche pour que les clientes puissent poser leurs questions.",
  ],
];

const BILANS_PERSONNELS = [
  "Cette mise en situation m'a appris à justifier chaque choix par la sécurité de la cliente.",
  "Le plus difficile a été de tenir le temps ; je vais m'entraîner encore sur tête.",
  "J'ai comparé mon travail avec celui d'une autre personne du groupe, ce qui m'a fait corriger un oubli.",
  "Je vais appliquer cette méthode dès mes prochaines clientes.",
  "La correction de la formatrice m'a permis de repérer une erreur que je faisais sans le savoir.",
  "J'avais des doutes sur ce point en arrivant, je me sens maintenant capable de l'expliquer.",
  "Je me suis appuyé{e} sur la fiche technique remise en formation.",
  "Je n'ai pas eu le temps de tout détailler, mais l'essentiel est là.",
  "J'ai posé une question à la formatrice pendant la pratique, ce qui m'a évité une erreur.",
  "Je vais retravailler ce point avant les épreuves de certification.",
  "Je dois encore gagner en assurance, mais je connais les étapes.",
  "Les retours de mon modèle m'ont aidé{e} à ajuster ma façon de faire.",
];

/** Banque de la mise en situation à partir de son titre (« Exercice N »), sinon de son contenu ou de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bExercice\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= EXERCICES_PRODUCTIONS.length) return n - 1;
  }
  if (/conseil|retouche/i.test(t)) return 9;
  if (/tra[çc]abilit|incident/i.test(t)) return 8;
  if (/contr[ôo]le|qualit/i.test(t)) return 7;
  if (/cil [àa] cil/i.test(t)) return 6;
  if (/malentendant|handicap/i.test(t)) return 5;
  if (/teinture/i.test(t)) return 4;
  if (/rehaussement/i.test(t)) return 3;
  if (/mapping/i.test(t)) return 2;
  if (/hygi[èe]ne|poste/i.test(t)) return 1;
  if (/contre-indication|entretien/i.test(t)) return 0;
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickCIL21ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isCIL21Formation(intitule, code)) return null;
  // Un QCM de compétence n'a pas de production rédigée : le générateur coche les réponses du stagiaire.
  if (/^QCM\b/i.test((contexte || "").trim())) return null;
  const fem = isFeminin(s.civilite, s.prenom);
  const bloc = blocExercice(contexte || "", exerciceIdx);
  const pool = EXERCICES_PRODUCTIONS[bloc];
  const production = pool[rang(stagiaireIdx, 3, pool.length)];
  const bilan = BILANS_PERSONNELS[rang(stagiaireIdx, bloc + 11, BILANS_PERSONNELS.length)];
  const entreprise = (s.entreprise || "").trim();
  const contexteEnt = entreprise && entreprise.toLowerCase() !== "entreprise"
    ? `J'ai transposé la mise en situation à ma pratique, au sein de ${entreprise}. `
    : "";
  return accorder(`${contexteEnt}${production} ${bilan}`, fem);
}

// ============================================================
// ÉVALUATION DES BESOINS — réponses humanisées, une par stagiaire
// ============================================================

const BESOINS_DIPLOMES = [
  "CAP Esthétique, cosmétique, parfumerie",
  "BP Esthétique, cosmétique, parfumerie",
  "BTS Métiers de l'esthétique, de la cosmétique et de la parfumerie",
  "CAP Métiers de la coiffure",
  "BP Coiffure",
  "Baccalauréat professionnel Esthétique, cosmétique, parfumerie",
  "BM Esthéticien{ne}-cosméticien{ne}",
  "CAP Esthétique, puis plusieurs années d'expérience en institut",
  "Aucun diplôme en esthétique : plus d'un an d'expérience comme praticien{ne} en bien-être",
  "CAP Métiers de la coiffure, puis expérience en salon",
  "BTS Métiers de l'esthétique, puis poste de responsable d'institut",
  "Baccalauréat professionnel Métiers de la coiffure",
  "CAP Esthétique obtenu récemment",
  "Aucun diplôme en esthétique : deux ans d'expérience en prestations du regard à domicile",
  "BP Esthétique, puis activité d'esthéticien{ne} indépendant{e}",
  "Aucun diplôme en esthétique : plus d'un an d'expérience comme maquilleu{/se} professionnel{le}",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir les fiches techniques à l'avance.",
  "Non, aucune situation de handicap déclarée. Un tabouret réglable me convient pour les longues poses.",
  "Non. Je porte des lunettes : la lampe loupe me sera utile.",
  "Non, pas de handicap. J'apprécie les pauses régulières pendant les journées de pratique.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter le référent handicap à tout moment.",
  "Non. Je lis plus lentement : j'apprécie de disposer des supports à la fin de chaque journée.",
  "Non, aucune situation de handicap. Je préfère pratiquer rapidement sur modèle.",
  "Non. Je préfère avoir les fiches techniques imprimées pour les annoter.",
  "Non, pas de besoin particulier. Le référent handicap m'a été présenté avant la formation.",
  "Non. Aucune situation de handicap ; je signalerai à la formatrice toute difficulté éventuelle.",
];

const BESOINS_DISPOS = [
  "Je suis disponible pour les 3 journées de 7 h en présentiel, rue de la Croix Nivert.",
  "J'ai bloqué les 3 journées de formation en salle et je prévois un modèle pour la pratique.",
  "Je suis disponible pour les 3 journées, de 9h00 à 17h00, sur place à Paris 15e.",
  "Je peux suivre les 3 journées en présentiel sans contrainte particulière.",
  "Je suis disponible pour les 3 journées ; j'ai décalé mes rendez-vous clientes.",
  "Disponibilité complète pour les 3 journées en salle. J'ai bien reçu la convocation.",
  "Pour les 3 journées de 7 h, je suis disponible ; j'ai organisé la garde de mes enfants.",
  "Je suis disponible pour les 3 journées et je préviendrai l'organisme en cas d'imprévu.",
  "Je suivrai les 3 journées en présentiel et je m'entraînerai sur tête le soir.",
  "Aucune contrainte pour les 3 journées de formation : j'ai posé des congés.",
];

const BESOINS_BUDGET = [
  "Financement par mon compte personnel de formation (CPF) : 1 300 €.",
  "Mobilisation de mon CPF pour la totalité de la formation (1 300 €).",
  "CPF : mes droits couvrent les 1 300 € de la formation.",
  "Financement personnel : je règle moi-même les 1 300 €, en plusieurs fois.",
  "CPF pour l'essentiel, complété à titre personnel.",
  "Financement personnel (1 300 €), prévu dans le budget de lancement de mon activité.",
];

/** Réponses d'évaluation des besoins propres à la formation RS7650, différentes pour chaque stagiaire. */
export function getCIL21EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = cil21Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilCIL21(idx, s.nom, s.prenom);
  const pick = (arr: string[], sel: number) => accorder(arr[rang(base, sel, arr.length)], fem);
  const civilite = s.civilite === "Mme" ? "Madame" : s.civilite === "M." ? "Monsieur" : (s.civilite || "Madame");

  return {
    civilite,
    raisonSociale: hasEntreprise ? (s.entreprise as string) : "/",
    attentes: entAccords(profil.attentes, fem),
    missions: entAccords(profil.missions, fem),
    contribution: entAccords(profil.contribution, fem),
    diplome: pick(BESOINS_DIPLOMES, 4),
    objectif: entAccords(profil.objectif, fem),
    budget: pick(BESOINS_BUDGET, 8),
    projetPro: entAccords(profil.projet, fem),
    handicap: pick(BESOINS_HANDICAP, 6),
    // Les disponibilités suivent le nom du stagiaire : elles sont aussi lues hors de la session, sans rang.
    disponibilites: accorder(BESOINS_DISPOS[seed % BESOINS_DISPOS.length], fem),
  };
}
