// ---------------------------------------------------------------------------
// « Extension de cils et rehaussement de cils et de sourcils – 30 h » — moteur de réponses HUMANISÉES
// Formation non certifiante (SM BEAUTY, formatrice SHAIEK Myriam) : 30 h en présentiel, 4 journées de 7 h 30,
// au 76 avenue des Champs-Élysées, 75008 Paris, en salle équipée et sur modèles. Stagiaires : particuliers
// à leurs frais (reconversion, création d'activité, complément de prestations, professionnels de la beauté).
// Évaluation finale interne au jour 4, attestation de fin de formation.
// 100 % statique (aucun appel IA / réseau).
// Chaque stagiaire reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par stagiaire (besoin, objectif, projet, attentes…), puis parcours /
//     diplôme, handicap et disponibilités tirés à part
//   • test de positionnement de DÉBUT (10 questions ouvertes, dans l'ordre des 10 mises en situation, 12 variantes)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées, 12 variantes)
//   • productions des 10 mises en situation (8 variantes par mise en situation) et notes des QCM
//     (le générateur coche les réponses propres au stagiaire ; aucun corrigé n'est recopié)
// Le choix suit le rang du stagiaire dans la session par une permutation : deux stagiaires
// d'un même groupe (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// Samia, le « Studio Iris » et les clientes Claire, Mélanie, Aïcha et Julie, cités dans les copies,
// sont FICTIFS (fil rouge du support de cours).
// ---------------------------------------------------------------------------

const normalize = (s?: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour la formation NON CERTIFIANTE « Extension de cils et rehaussement de cils et de sourcils – 30 h ».
 * Vrai si l'intitulé contient à la fois « extension(s) de cils », « rehaussement » et « 30 h ».
 * Accents, casse et tirets indifférents. Jamais quand un code RNCP / RS est saisi ou cité (dont RS7814, la
 * formation certifiante de 45 h), ni pour les autres formations d'esthétique, de maquillage ou d'ongles.
 * À tester AVANT `isCIL45Formation` et les règles génériques « esthétique », « maquillage », « beauté ».
 */
export function isCIL30Formation(intitule?: string, code?: string): boolean {
  const c = (code || "").toUpperCase().replace(/\s/g, "");
  if (/^R[N]CP\d|^R[S]\d/.test(c)) return false;
  const t = normalize(intitule).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9']+/g, " ").trim();
  if (!t) return false;
  if (/\b(rs ?\d{3,4}|r[n]cp ?\d+)\b/.test(t)) return false;
  return /\bextensions? de cils\b/.test(t) && /\brehaussement\b/.test(t) && /\b30 ?h\b/.test(t);
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function cil30Seed(nom?: string, prenom?: string): number {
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
 * Pour n stagiaires consécutifs, les n rangs sont tous différents ; `sel` change le pas
 * et le décalage, ce qui décorrèle les questions (et les champs) entre eux.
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
  typeof idx === "number" && idx >= 0 ? idx : cil30Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// diagnostic du regard, contre-indications et fiche cliente, présentation de la solution, plateau technique,
// pose cil à cil, volume russe, dépose, rehaussement de cils, rehaussement de sourcils, conseils
// ---------------------------------------------------------------------------
export const CIL30_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Comment accueillez-vous une cliente qui souhaite intensifier son regard, et qu'observez-vous ?", reponseAttendue: "Écoute des attentes, du mode de vie et des loisirs, question ouverte sur un éventuel besoin d'adaptation ; observation de la morphologie des yeux, de la typologie du regard et de la qualité des cils et des sourcils ; conclusion sur la faisabilité, la sécurité et la qualité du rendu." },
    { question: "Quelles contre-indications connaissez-vous, et comment conservez-vous les informations sur vos clientes ?", reponseAttendue: "Infection, inflammation ou irritation oculaire, allergie connue, soin ou chirurgie récente, lentilles à retirer ; refus ou orientation vers un médecin ; fiche cliente avec consentement explicite pour les données de santé, minimisation, accès protégé et durée de conservation, conformément au RGPD." },
    { question: "Comment présentez-vous une prestation du regard à une cliente avant de commencer ?", reponseAttendue: "Présentation des solutions possibles (extension, rehaussement) avec leurs limites et leur entretien ; mapping expliqué avec un book photo ou une application de simulation ; étapes, durée et prix affiché ; validation du résultat attendu avant de commencer." },
    { question: "Comment préparez-vous votre poste de travail avant une prestation ?", reponseAttendue: "Matériel et produits conformes (étiquetage, péremption, marquage CE), disposés dans l'ordre chronologique ; hygiène et désinfection ; ventilation, température et hygrométrie contrôlées pour la colle cyanoacrylate ; fiche de données de sécurité ; consommables utilisés avec mesure." },
    { question: "Que savez-vous de la pose d'extensions de cils cil à cil ?", reponseAttendue: "Phase préparatoire (nettoyage, brossage, patchs, paupière inférieure fixe), isolation d'un cil, juste dose de colle, pose à distance de la paupière, chronologie répartie sur l'œil, choix de courbure, longueur, épaisseur et nombre selon l'œil et le cil naturel, contrôle du rendu." },
    { question: "Que savez-vous de la technique du volume russe ?", reponseAttendue: "Bouquets de plusieurs extensions très fines posés sur un seul cil naturel ; épaisseur et nombre adaptés au poids que le cil peut supporter ; précautions pour les yeux sensibles ; usage raisonné des matières." },
    { question: "Comment retireriez-vous des extensions de cils posées par une autre professionnelle ?", reponseAttendue: "Identification du type de pose et de la colle, protection de la zone oculaire, yeux fermés, dissolvant adapté appliqué sur la base des extensions, sans tirer ni arracher ; nettoyage et vérification des cils naturels ; communication adaptée si besoin." },
    { question: "Que savez-vous du rehaussement de cils ?", reponseAttendue: "Phase préparatoire, pads choisis selon la longueur des cils, cils brossés et positionnés, lotion puis fixation avec des temps d'application et de fixation respectés, rendu identique sur les deux yeux." },
    { question: "Que savez-vous du rehaussement de sourcils (browlift) ?", reponseAttendue: "Vérification des contre-indications, uniquement des lotions dédiées aux sourcils, nettoyage, brossage et positionnement des poils, temps de pose respectés, rendu harmonieux et identique sur les deux sourcils." },
    { question: "Quels conseils donnez-vous à une cliente après une prestation du regard ?", reponseAttendue: "Ne pas mouiller ni frotter pendant le délai indiqué, brossage quotidien, pas de produit huileux ni de mascara waterproof sur les extensions, retouches selon la pousse ; conduite à tenir en cas d'irritation ; conseils écrits en langage clair, accessibles à toutes les clientes." },
  ],
  fin: [
    { question: "Comment conduisez-vous désormais le diagnostic du regard d'une nouvelle cliente ?", reponseAttendue: "Accueil et écoute des attentes, mode de vie, loisirs, besoin d'adaptation éventuel ; morphologie des yeux, typologie du regard, qualité des cils et des sourcils ; antécédents et contre-indications ; conclusion sur la faisabilité, la sécurité et la qualité du rendu." },
    { question: "Comment gérez-vous les contre-indications et la fiche cliente numérique ?", reponseAttendue: "Questions systématiques sur les yeux, les allergies, les traitements et les lentilles ; refus ou orientation vers un médecin en cas de doute ; fiche numérique avec information, consentement explicite, données utiles seulement, accès protégé et durée de conservation." },
    { question: "Comment présentez-vous la solution retenue et la faites-vous valider ?", reponseAttendue: "Mapping adapté à l'œil, présenté avec un book photo ou une simulation donnée comme aide visuelle ; étapes, durée, prix affiché, entretien ; reformulation et accord de la cliente noté avant de commencer." },
    { question: "Comment préparez-vous votre plateau technique en sécurité ?", reponseAttendue: "Produits vérifiés (étiquetage, numéro de lot, durée après ouverture, péremption), outils désinfectés, marquage CE ; matériel dans l'ordre chronologique ; ventilation, hygromètre, petite goutte de colle renouvelée, flacon refermé ; gestes écoresponsables." },
    { question: "Comment réalisez-vous une pose cil à cil ?", reponseAttendue: "Nettoyage, brossage, patchs ; isolation avec la paupière inférieure fixe ; juste dose de colle ; pose à environ un millimètre de la paupière ; chronologie répartie ; courbure, longueur et épaisseur selon le mapping et le cil naturel ; contrôle des cils collés et de la symétrie." },
    { question: "Comment réalisez-vous un volume russe sans abîmer les cils naturels ?", reponseAttendue: "Bouquets réguliers à base fine ; épaisseur et nombre d'extensions choisis selon la force du cil naturel ; aucun bouquet sur un cil fin ou en début de pousse ; précautions pour les yeux sensibles ; usage raisonné des matières." },
    { question: "Comment effectuez-vous une dépose d'extensions ?", reponseAttendue: "Identification de la pose et de la colle ; patchs et yeux fermés ; dissolvant en gel ou en crème sur la base des extensions ; temps de pose respecté, extensions glissées sans tirer ; nettoyage et contrôle des cils naturels ; usage raisonné du dissolvant." },
    { question: "Comment réalisez-vous un rehaussement de cils au rendu identique sur les deux yeux ?", reponseAttendue: "Préparation et dégraissage ; pads choisis selon la longueur des cils ; cils positionnés un à un ; lotion puis fixation avec des temps respectés selon la notice ; même placement et même minutage des deux côtés ; contrôle final." },
    { question: "Comment réalisez-vous un rehaussement de sourcils harmonieux ?", reponseAttendue: "Contre-indications vérifiées ; lotions dédiées aux sourcils uniquement ; nettoyage, brossage et positionnement des poils ; temps de pose respectés ; même direction et même temps des deux côtés ; validation par la cliente." },
    { question: "Quels conseils remettez-vous à la cliente après la prestation, et sous quelle forme ?", reponseAttendue: "Conseils d'entretien et mauvaises pratiques propres à la prestation et au mode de vie ; conduite à tenir en cas d'irritation et cosmétovigilance ; fiche en langage clair, gros caractères, version numérique accessible, échange face à face et par écrit si besoin." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// Le score suit le contenu : 0 = ne sait pas ou se trompe, 0,5 = notion partielle.
// Aucune réponse à 1 au début : au plus 5 / 10.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — diagnostic du regard
  [
    ["Je demande à la cliente ce qu'elle veut et je commence la pose.", 0],
    ["Je regarde si elle a les yeux plutôt ronds ou en amande.", 0.5],
    ["Je propose toujours le même effet, il plaît à tout le monde.", 0],
    ["Je lui demande si elle a déjà eu des extensions.", 0.5],
    ["Je n'ai jamais fait de diagnostic du regard.", 0],
    ["J'observe ses cils pour voir s'ils sont fins ou épais.", 0.5],
    ["Je choisis l'effet qui est à la mode en ce moment.", 0],
    ["Je lui demande si elle fait du sport ou de la piscine.", 0.5],
    ["Je regarde surtout son maquillage.", 0],
    ["Je pense qu'il faut adapter l'effet à la forme de l'œil, sans savoir comment.", 0.5],
    ["Je ne sais pas ce qu'est la typologie du regard.", 0],
    ["Je lui demande quel temps elle a le matin pour se préparer.", 0.5],
  ],
  // Q2 — contre-indications et fiche cliente
  [
    ["Je ne connais pas de contre-indication.", 0],
    ["Je ne travaille pas sur un œil rouge ou infecté.", 0.5],
    ["Je garde les informations des clientes dans un cahier ouvert sur le comptoir.", 0],
    ["Je demande si la cliente a des allergies.", 0.5],
    ["Les lentilles peuvent rester pendant la pose, je crois.", 0],
    ["Je pense qu'il faut retirer les lentilles avant.", 0.5],
    ["Je note tout sur mon téléphone personnel, sans mot de passe.", 0],
    ["Je fais remplir une fiche aux nouvelles clientes au salon.", 0.5],
    ["Je n'ai jamais entendu parler du RGPD.", 0],
    ["Je sais qu'il faut protéger les données des clientes, sans connaître les règles.", 0.5],
    ["Si la cliente insiste, je fais la prestation même si son œil pique.", 0],
    ["En cas de doute, je lui conseillerais de voir un médecin.", 0.5],
  ],
  // Q3 — présenter la prestation
  [
    ["Je commence directement, la cliente verra le résultat.", 0],
    ["Je lui montre des photos de mes anciennes prestations.", 0.5],
    ["Je donne le prix à la fin.", 0],
    ["J'explique la durée de la prestation.", 0.5],
    ["Je ne sais pas ce qu'est un mapping.", 0],
    ["Je lui demande si elle veut un effet naturel ou plus intense.", 0.5],
    ["Je promets que le résultat sera exactement comme sur la photo.", 0],
    ["Je lui explique la différence entre extension et rehaussement.", 0.5],
    ["Je laisse la cliente choisir seule sur Internet.", 0],
    ["J'ai déjà vu une application de simulation, sans l'utiliser.", 0.5],
    ["Je ne parle pas de l'entretien, elle se renseignera.", 0],
    ["Je lui montre le prix affiché avant de commencer.", 0.5],
  ],
  // Q4 — plateau technique
  [
    ["Je pose mon matériel au fur et à mesure, sans ordre précis.", 0],
    ["Je désinfecte mes pinces entre deux clientes.", 0.5],
    ["Je laisse le flacon de colle ouvert, c'est plus pratique.", 0],
    ["Je regarde la date de péremption des produits.", 0.5],
    ["Je n'ai jamais lu d'étiquette de produit cosmétique.", 0],
    ["J'aère la pièce quand l'odeur de colle est forte.", 0.5],
    ["Je réutilise les brossettes d'une cliente à l'autre.", 0],
    ["Je prépare tout avant l'arrivée de la cliente.", 0.5],
    ["Je ne connais pas la fiche de données de sécurité.", 0],
    ["Je sais que la chaleur change le séchage de la colle.", 0.5],
    ["Je mets beaucoup de colle pour que ça tienne mieux.", 0],
    ["Je trie mes déchets et j'évite de gaspiller les consommables.", 0.5],
  ],
  // Q5 — pose cil à cil
  [
    ["Je colle les extensions sur plusieurs cils pour aller plus vite.", 0],
    ["Je sais qu'il faut poser une extension par cil.", 0.5],
    ["Je mets l'extension directement sur la paupière.", 0],
    ["J'ai déjà posé des faux cils en bande.", 0.5],
    ["Je ne sais pas ce qu'est l'isolation.", 0],
    ["Je pense qu'il faut séparer le cil avec une pince.", 0.5],
    ["La cliente peut garder les yeux ouverts.", 0],
    ["Je mettrais des patchs sous les yeux.", 0.5],
    ["Je choisis toujours les extensions les plus longues.", 0],
    ["Je sais qu'il existe plusieurs courbures d'extensions.", 0.5],
    ["Je ne sais pas comment se fait une pose.", 0],
    ["Je nettoierais les cils avant de commencer.", 0.5],
  ],
  // Q6 — volume russe
  [
    ["C'est une pose avec des cils très épais.", 0],
    ["Je crois qu'on pose plusieurs extensions fines sur un cil.", 0.5],
    ["Je ne connais pas cette technique.", 0],
    ["J'ai vu des vidéos de bouquets en éventail.", 0.5],
    ["Plus on met d'extensions, mieux c'est.", 0],
    ["Je pense que ce n'est pas possible sur tous les cils.", 0.5],
    ["C'est la même chose que le cil à cil.", 0],
    ["Il faut des extensions plus fines que pour le cil à cil.", 0.5],
    ["Je ferais du volume à toutes les clientes.", 0],
    ["Je sais que le volume donne plus de densité.", 0.5],
    ["Je n'ai aucune idée du poids que supporte un cil.", 0],
    ["J'imagine que c'est plus long à réaliser.", 0.5],
  ],
  // Q7 — dépose
  [
    ["Je tire doucement sur les extensions.", 0],
    ["Je sais qu'il existe un produit pour retirer la colle.", 0.5],
    ["J'utilise du démaquillant huileux sur l'œil ouvert.", 0],
    ["Je protégerais l'œil avec un patch.", 0.5],
    ["Je refuse toujours les poses faites ailleurs.", 0],
    ["Je demanderais à la cliente quand la pose a été faite.", 0.5],
    ["Je coupe les extensions au ras des cils.", 0],
    ["Je pense qu'il faut que la cliente garde les yeux fermés.", 0.5],
    ["Je n'ai jamais vu de dépose.", 0],
    ["J'appliquerais le produit avec une microbrosse.", 0.5],
    ["J'attends que les extensions tombent toutes seules.", 0],
    ["Je nettoierais les cils après la dépose.", 0.5],
  ],
  // Q8 — rehaussement de cils
  [
    ["C'est une pose d'extensions plus courtes.", 0],
    ["On recourbe les cils naturels avec un produit.", 0.5],
    ["Je ne connais pas le rehaussement de cils.", 0],
    ["Je sais qu'on utilise des petits coussinets en silicone.", 0.5],
    ["C'est définitif.", 0],
    ["Il y a plusieurs lotions à appliquer, je crois.", 0.5],
    ["Je laisserais poser le produit le plus longtemps possible.", 0],
    ["Il faut respecter un temps de pose.", 0.5],
    ["C'est la même chose qu'un recourbe-cils.", 0],
    ["J'ai déjà vu un lash lift en institut.", 0.5],
    ["On peut le faire sur un œil irrité.", 0],
    ["Le résultat dure quelques semaines.", 0.5],
  ],
  // Q9 — rehaussement de sourcils
  [
    ["Je ne connais pas le browlift.", 0],
    ["On brosse les sourcils vers le haut et on les fixe.", 0.5],
    ["J'utiliserais les mêmes lotions que pour les cils.", 0],
    ["Je fais déjà des épilations et des restructurations de sourcils.", 0.5],
    ["Je pense que c'est une teinture.", 0],
    ["Je sais qu'il existe des lotions spéciales pour les sourcils.", 0.5],
    ["Je ferais un seul sourcil pour tester.", 0],
    ["Il faut que les deux sourcils soient identiques.", 0.5],
    ["Je mettrais de la colle pour tenir les poils.", 0],
    ["J'ai vu cette prestation sur les réseaux sociaux.", 0.5],
    ["On peut le faire sur une peau irritée.", 0],
    ["Je vérifierais d'abord que la peau est saine.", 0.5],
  ],
  // Q10 — conseils après la prestation
  [
    ["Je ne donne pas de conseils particuliers.", 0],
    ["Je dis de ne pas mouiller les cils le premier jour.", 0.5],
    ["Je conseille un mascara waterproof pour que ça tienne.", 0],
    ["Je conseille de brosser les cils.", 0.5],
    ["La cliente peut se démaquiller avec de l'huile.", 0],
    ["Je lui dis de revenir pour une retouche.", 0.5],
    ["Je donne les conseils oralement, très vite, à la fin.", 0],
    ["Je dis de ne pas frotter les yeux.", 0.5],
    ["Si l'œil pique, ce n'est pas grave.", 0],
    ["En cas d'irritation, je lui dirais de me rappeler.", 0.5],
    ["Je n'ai pas de fiche de conseils.", 0],
    ["J'écris parfois les conseils sur une carte de rendez-vous.", 0.5],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  [
    ["J'écoute les attentes, le mode de vie et les loisirs avant d'observer le regard.", 1],
    ["J'analyse la morphologie des yeux et la typologie du regard pour choisir l'effet.", 1],
    ["J'évalue la qualité des cils et des sourcils avant de proposer une prestation.", 1],
    ["Je demande toujours si la cliente a besoin d'une adaptation pour son installation.", 1],
    ["Pour des yeux tombants, je relève le coin externe sans alourdir le regard.", 1],
    ["Je note sur la fiche si la cliente nage ou fait du sport.", 0.5],
    ["Je conclus sur la faisabilité, la sécurité et la qualité du rendu.", 1],
    ["Je compare les deux yeux, qui ne sont pas toujours identiques.", 0.5],
    ["J'ai appris à repérer des yeux rapprochés ou écartés.", 0.5],
    ["Je ne promets rien avant d'avoir vu les cils naturels.", 0.5],
    ["Je tiens compte du port de lunettes dans le choix des longueurs.", 0.5],
    ["Je reformule les attentes de la cliente avant de proposer.", 1],
  ],
  [
    ["Je pose les questions sur les yeux, les allergies, les traitements et les lentilles à chaque nouvelle cliente.", 1],
    ["En cas d'œil irrité ou de doute, je ne fais pas la prestation et j'oriente vers un médecin.", 1],
    ["La cliente retire ses lentilles avant la pose et les remet après.", 1],
    ["Ma fiche cliente numérique comporte une case de consentement pour les données de santé.", 1],
    ["Je ne note que les informations utiles à la prestation.", 1],
    ["Ma tablette est protégée par un mot de passe.", 0.5],
    ["J'ai fixé une durée de conservation pour mes fiches clientes.", 0.5],
    ["Je ne pose pas de diagnostic médical, ce n'est pas mon rôle.", 0.5],
    ["Je propose un test de tolérance selon les recommandations du fabricant.", 1],
    ["Je note les numéros de lot des produits utilisés.", 0.5],
    ["La cliente peut demander la suppression de sa fiche.", 0.5],
    ["Je relis la fiche avec la cliente avant de commencer.", 0.5],
  ],
  [
    ["Je dessine le mapping sur le patch et je le montre au miroir.", 1],
    ["Je présente l'extension et le rehaussement avec leurs limites et leur entretien.", 1],
    ["J'utilise un book photo pour montrer des regards proches de celui de la cliente.", 1],
    ["Je présente la simulation comme une aide, pas comme une garantie.", 1],
    ["J'annonce les étapes, la durée et le prix affiché avant de commencer.", 1],
    ["Je note l'accord de la cliente sur la fiche.", 0.5],
    ["J'explique les retouches et leur rythme.", 0.5],
    ["Si l'effet demandé est irréaliste, je propose une solution sûre.", 1],
    ["Je reformule l'effet choisi avant la pose.", 0.5],
    ["J'ai préparé des mappings types : naturel, œil de biche, œil de chat.", 0.5],
    ["Je laisse la cliente poser ses questions avant de valider.", 0.5],
    ["Je montre des photos avant et après prises avec l'accord des clientes.", 0.5],
  ],
  [
    ["Mon matériel est disposé dans l'ordre chronologique de la prestation.", 1],
    ["Je vérifie l'étiquetage, le numéro de lot et la date de péremption.", 1],
    ["Je note la date d'ouverture sur le flacon de colle.", 1],
    ["J'aère la pièce et je contrôle l'hygromètre avant chaque pose.", 1],
    ["Je dépose une petite goutte de colle et je la renouvelle régulièrement.", 1],
    ["Mes pinces sont nettoyées puis désinfectées entre chaque cliente.", 1],
    ["J'ai la fiche de données de sécurité de ma colle.", 0.5],
    ["Je referme le flacon de colle après chaque prélèvement.", 0.5],
    ["J'utilise les consommables avec mesure et je trie les déchets.", 0.5],
    ["Je vérifie le marquage CE de ma lampe loupe.", 0.5],
    ["Je règle le lit et la lampe avant l'arrivée de la cliente.", 0.5],
    ["Je préfère les produits rechargeables quand c'est possible.", 0.5],
  ],
  [
    ["J'isole chaque cil avec la paupière inférieure maintenue par le patch.", 1],
    ["Je pose l'extension à environ un millimètre de la paupière.", 1],
    ["Je ne trempe que la base de l'extension dans la colle.", 1],
    ["Je répartis la pose sur l'œil pour laisser sécher.", 1],
    ["Je choisis l'épaisseur selon la force du cil naturel.", 1],
    ["Je vérifie qu'aucun cil n'est collé à un autre à la fin.", 1],
    ["Je suis le mapping validé avec la cliente.", 0.5],
    ["Je brosse les cils avant et après la pose.", 0.5],
    ["Je contrôle la symétrie des deux yeux.", 0.5],
    ["Je ne charge pas les cils trop courts.", 0.5],
    ["Je nettoie bien les cils avant de commencer.", 0.5],
    ["La cliente garde les yeux fermés pendant toute la pose.", 0.5],
  ],
  [
    ["Je confectionne des bouquets réguliers avec une base fine.", 1],
    ["Plus l'extension est fine, plus je peux en assembler.", 1],
    ["Je ne pose jamais de bouquet sur un cil fin ou en début de pousse.", 1],
    ["J'adapte la colle et la ventilation pour les yeux sensibles.", 1],
    ["Je calcule le volume selon le poids que le cil peut supporter.", 1],
    ["Je prélève les extensions au fur et à mesure pour ne pas gaspiller.", 0.5],
    ["J'ai gagné en régularité dans mes éventails.", 0.5],
    ["Je fais des pauses si l'œil de la cliente larmoie.", 0.5],
    ["Je propose un volume léger plutôt qu'un effet trop chargé.", 0.5],
    ["Je contrôle la base de chaque bouquet avant de le poser.", 0.5],
    ["Je m'entraîne sur tête avant de travailler sur modèle.", 0.5],
    ["Je vérifie la tenue du bouquet sans tirer sur le cil.", 0.5],
  ],
  [
    ["J'identifie le type de pose et la colle avant de commencer la dépose.", 1],
    ["J'applique le dissolvant en gel sur la base des extensions, yeux fermés.", 1],
    ["Je protège la paupière inférieure avec un patch.", 1],
    ["Je fais glisser les extensions sans tirer sur les cils naturels.", 1],
    ["Je nettoie les résidus de dissolvant à la fin.", 1],
    ["Je vérifie l'état des cils naturels après la dépose.", 0.5],
    ["Je n'utilise que la quantité de dissolvant nécessaire.", 0.5],
    ["Je conviens de signaux avec la cliente pendant que ses yeux sont fermés.", 0.5],
    ["Si une extension résiste, je remets du dissolvant au lieu de tirer.", 1],
    ["Je note la dépose sur la fiche cliente.", 0.5],
    ["Je propose un temps de repos des cils si besoin.", 0.5],
    ["Je dépose aussi les poses faites ailleurs, après observation.", 0.5],
  ],
  [
    ["Je choisis la taille du pad selon la longueur des cils.", 1],
    ["Je positionne les cils un à un sur le pad, sans croisement.", 1],
    ["Je respecte les temps de pose de la notice avec un minuteur.", 1],
    ["J'applique la lotion puis la fixation, sans toucher l'œil.", 1],
    ["Je fais les deux yeux avec les mêmes pads et le même placement.", 1],
    ["Je dégraisse les cils avant de commencer.", 0.5],
    ["Je contrôle le rendu des deux yeux côte à côte.", 0.5],
    ["J'adapte le temps de pose à la nature des cils.", 1],
    ["J'applique un soin nourrissant à la fin si prévu.", 0.5],
    ["Je vérifie le délai depuis une éventuelle dépose.", 0.5],
    ["Je remets les consignes par écrit avant de commencer.", 0.5],
    ["Je retire les produits avec soin, sans frotter.", 0.5],
  ],
  [
    ["J'utilise uniquement des lotions dédiées aux sourcils.", 1],
    ["Je brosse et positionne les poils dans la direction choisie avant la lotion.", 1],
    ["Je respecte le même temps de pose pour les deux sourcils.", 1],
    ["Je vérifie l'absence d'irritation ou de lésion avant le browlift.", 1],
    ["Je contrôle la symétrie de face et de profil.", 1],
    ["Je fais valider la forme par la cliente avant de commencer.", 0.5],
    ["J'épile les poils hors ligne avec l'accord de la cliente.", 0.5],
    ["Je dégraisse la zone avant d'appliquer la lotion.", 0.5],
    ["Je propose un test de tolérance selon la notice.", 0.5],
    ["Je n'utilise jamais les lotions des cils sur les sourcils.", 1],
    ["J'applique un soin à la fin.", 0.5],
    ["Je note le temps de pose utilisé sur la fiche cliente.", 0.5],
  ],
  [
    ["Je remets une fiche conseils en langage clair, en gros caractères.", 1],
    ["J'explique de ne pas mouiller ni frotter les cils pendant le délai indiqué.", 1],
    ["Je déconseille le mascara waterproof et les produits huileux sur les extensions.", 1],
    ["Je conseille de rincer à l'eau claire et de consulter un médecin si l'irritation persiste.", 1],
    ["Pour une cliente malentendante, je parle face à elle et je donne les conseils par écrit.", 1],
    ["J'explique le rythme des retouches selon la pousse des cils.", 0.5],
    ["Je sais qu'un effet indésirable grave se déclare en cosmétovigilance.", 0.5],
    ["Ma fiche conseils existe aussi en version numérique lisible.", 0.5],
    ["Je vérifie que la cliente a bien compris les conseils.", 0.5],
    ["Je conseille de brosser les cils chaque jour avec une brossette propre.", 0.5],
    ["J'adapte les conseils au mode de vie, par exemple la piscine.", 1],
    ["Je laisse mon contact pour toute question après la prestation.", 0.5],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début (choisis pour étaler les notes). */
const SEL_DEBUT = [54, 51, 45, 45, 4, 8, 57, 36, 47, 13];

export function getCIL30AutoAnswers(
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

/**
 * Note du QCM de positionnement de DÉBUT, sur 20 : jamais au-dessus de 12, et différente pour
 * 8 stagiaires consécutifs (rang dans la session, sinon empreinte du nom).
 */
const NOTES_DEBUT_SUR_20 = [10, 7, 12, 8, 5, 11, 6, 9];
export function cil30NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function cil30BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((cil30NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/**
 * Réponses au QCM de positionnement de début : exactement le nombre de bonnes réponses de
 * `cil30BonnesQcmDebut`, les autres sur une option fausse (déterministe).
 */
export function cil30ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = cil30BonnesQcmDebut(n, idx, nom, prenom);
  const base = baseIndex(idx, nom, prenom);
  const justes = new Set<number>();
  for (let k = 0; justes.size < bonnes && k < n * 4; k++) justes.add(rang(base + k, 47, n));
  return questions.map((q, qi) => {
    if (justes.has(qi)) return q.correctIndex;
    const fausses = q.options.map((_, i) => i).filter(i => i !== q.correctIndex);
    return fausses[rang(base, qi + 3, fausses.length)];
  });
}

/**
 * Notes des QCM par compétence (10 questions : 6 à 10 bonnes réponses) et des mises en situation (sur 5),
 * différentes d'un stagiaire à l'autre pour un même exercice.
 */
const NOTES_QCM_SUR_10 = [8, 7, 9, 6, 10];
const NOTES_EXERCICE_SUR_5 = [4, 3, 4.5, 3.5, 5, 2.5];
export function cil30NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — une situation cohérente par stagiaire : besoin principal (analyse des besoins),
// objectif et projet (partie stagiaire), attentes, missions et contribution (activité actuelle ou visée).
// Profils de particuliers finançant eux-mêmes leur formation : reconversion, création d'activité,
// complément de prestations, professionnels de la beauté.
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
    besoin: "Ajouter les extensions de cils aux soins proposés dans l'institut où {le_sal} exerce comme esthéticien{ne}.",
    objectif: "Je veux maîtriser la pose cil à cil et le volume russe en toute sécurité.",
    projet: "Elle me permettra de proposer les extensions de cils à mes clientes dès la rentrée.",
    attentes: "Il est attendu que {le_sal} réalise des poses d'extensions de cils sûres et régulières.",
    missions: "Soins du visage et du corps, épilations, accueil et conseil des clientes.",
    contribution: "Elle doit élargir mes prestations et fidéliser ma clientèle.",
  },
  {
    besoin: "Développer une activité de prestations du regard à domicile, en complément de son activité d'esthéticien{ne} indépendant{e}.",
    objectif: "Mon objectif est de proposer l'extension, la dépose et le rehaussement de cils avec un matériel conforme.",
    projet: "Elle m'aidera à augmenter mon chiffre d'affaires avec des prestations régulières.",
    attentes: "Il est attendu que {le_sal} organise un plateau technique mobile conforme aux règles d'hygiène.",
    missions: "Prestations esthétiques à domicile, gestion de la clientèle et des rendez-vous.",
    contribution: "Elle doit diversifier mon activité et créer des rendez-vous de retouche réguliers.",
  },
  {
    besoin: "Compléter ses prestations de coiffure par le rehaussement de cils et de sourcils.",
    objectif: "Je souhaite proposer le rehaussement de cils et le browlift à la clientèle de mon salon de coiffure.",
    projet: "Elle me permettra de créer un petit espace regard au sein du salon.",
    attentes: "Il est attendu que {le_sal} réalise des rehaussements de cils et de sourcils au rendu symétrique.",
    missions: "Coupes, colorations, coiffages, conseil en image auprès de la clientèle du salon.",
    contribution: "Elle doit apporter une nouvelle prestation très demandée à ma carte.",
  },
  {
    besoin: "Compléter son activité de maquilleu{/se} par les prestations du regard.",
    objectif: "Mon objectif est d'ajouter les extensions et les rehaussements à ma carte de prestations.",
    projet: "Elle m'aidera à proposer une offre complète aux mariées et aux clientes événementielles.",
    attentes: "Il est attendu que {le_sal} propose des prestations du regard adaptées à chaque morphologie.",
    missions: "Maquillage événementiel et mariage, conseil en image.",
    contribution: "Elle doit élargir l'offre proposée à mes clientes de l'activité événementielle.",
  },
  {
    besoin: "Sécuriser sa pratique de l'extension de cils, apprise seul{e} avec des vidéos, avant de la proposer à des clientes.",
    objectif: "Je veux corriger mes gestes et connaître les règles d'hygiène et de sécurité des colles.",
    projet: "Elle me permettra de travailler avec un protocole sûr et de rassurer mes futures clientes.",
    attentes: "Il est attendu que {le_sal} applique un protocole sûr, de l'accueil de la cliente aux conseils après la pose.",
    missions: "Poses d'extensions de cils pour mon entourage, entraînement sur tête.",
    contribution: "Elle doit garantir la sécurité des clientes et la qualité de mes prestations.",
  },
  {
    besoin: "Créer sa propre activité de prestations du regard, en micro-entreprise, après plusieurs années comme esthéticien{ne} salarié{e}.",
    objectif: "Mon objectif est de maîtriser toutes les prestations du regard avant de me lancer.",
    projet: "Elle m'aidera à ouvrir mon activité à domicile puis en cabine dans les prochains mois.",
    attentes: "Il est attendu que {le_sal} maîtrise l'extension, la dépose et le rehaussement avant son installation.",
    missions: "Soins esthétiques en institut, conseil et vente de produits.",
    contribution: "Elle doit préparer la création d'une activité viable.",
  },
  {
    besoin: "Proposer la dépose et le rehaussement aux clientes qui portent des extensions posées ailleurs.",
    objectif: "Je souhaite maîtriser la dépose sans abîmer les cils et proposer une alternative naturelle.",
    projet: "Elle me permettra de répondre aux demandes de clientes que je refuse aujourd'hui.",
    attentes: "Il est attendu que {le_sal} réalise des déposes sûres et propose des rehaussements.",
    missions: "Soins du visage, épilations, conseil beauté.",
    contribution: "Elle doit éviter de perdre des clientes faute de prestation adaptée.",
  },
  {
    besoin: "Se reconvertir vers les prestations du regard après une expérience de conseill{/ère} beauté en parfumerie.",
    objectif: "Mon objectif est d'apprendre les gestes techniques et le diagnostic du regard.",
    projet: "Elle m'aidera à lancer une activité de prestations du regard à domicile.",
    attentes: "Il est attendu que {le_sal} réalise des prestations du regard sûres, de la préparation aux conseils.",
    missions: "Conseil et vente de produits de beauté, démonstrations de maquillage.",
    contribution: "Elle doit me permettre de passer du conseil à la prestation.",
  },
  {
    besoin: "Rendre ses prestations du regard accessibles et mieux conseiller ses clientes après la pose.",
    objectif: "Je veux améliorer mes conseils après la prestation et les rendre clairs pour toutes les clientes.",
    projet: "Elle me permettra de réduire les retours pour cils abîmés et de mieux fidéliser.",
    attentes: "Il est attendu que {le_sal} remette des conseils écrits clairs et adaptés à chaque cliente.",
    missions: "Prestations esthétiques, suivi des clientes, gestion des rendez-vous de retouche.",
    contribution: "Elle doit améliorer la satisfaction et la fidélité de mes clientes.",
  },
  {
    besoin: "Se reconvertir dans la beauté du regard après plusieurs années dans un emploi administratif.",
    objectif: "Mon objectif est d'acquérir des gestes sûrs et une méthode complète avant de me lancer.",
    projet: "Elle m'aidera à démarrer une activité d'extension de cils à domicile, en complément de mon emploi au début.",
    attentes: "Il est attendu que {le_sal} réalise des prestations du regard conformes et régulières.",
    missions: "Emploi administratif actuel ; prestations du regard visées à domicile.",
    contribution: "Elle doit me permettre de construire progressivement une nouvelle activité.",
  },
  {
    besoin: "Se spécialiser dans la beauté du regard après l'obtention d'un CAP esthétique.",
    objectif: "Je souhaite me spécialiser dans les prestations du regard, très demandées.",
    projet: "Elle me permettra de proposer une carte regard complète et de trouver mes premières clientes.",
    attentes: "Il est attendu que {le_sal} réalise des prestations du regard conformes et régulières.",
    missions: "Soins esthétiques de base, accueil des clientes.",
    contribution: "Elle doit faciliter mon installation dans un métier en demande.",
  },
  {
    besoin: "Ajouter le rehaussement de sourcils à ses prestations de restructuration des sourcils.",
    objectif: "Mon objectif est de maîtriser le browlift avec des lotions dédiées et un rendu symétrique.",
    projet: "Elle m'aidera à proposer une carte complète autour des sourcils et des cils.",
    attentes: "Il est attendu que {le_sal} réalise des rehaussements de sourcils sûrs et harmonieux.",
    missions: "Épilations, restructurations de sourcils, teintures, conseil.",
    contribution: "Elle doit valoriser mon expertise des sourcils.",
  },
];

/** Profil du stagiaire : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilCIL30(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

function entAccords(txt: string, fem: boolean): string {
  return accorder(txt.replace(/\{le_sal\}/g, fem ? "la stagiaire" : "le stagiaire"), fem);
}

export function getCIL30Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return entAccords(profilCIL30(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production du stagiaire sur le cas des clientes de Samia puis sur modèle
// Indices : 0 diagnostic du regard, 1 contre-indications et fiche cliente, 2 présentation de la solution,
//           3 plateau technique, 4 pose cil à cil, 5 volume russe, 6 dépose, 7 rehaussement de cils,
//           8 rehaussement de sourcils, 9 conseils ; 8 productions par banque.
// La k-ième production de chaque banque suit le même stagiaire fictif : un stagiaire garde le même
// parcours d'un exercice à l'autre.
//   0 esthéticien·ne en institut · 1 esthéticien·ne indépendant·e à domicile · 2 coiffeur·se
//   3 maquilleur·se · 4 praticien·ne qui pose déjà sans formation · 5 futur·e créat·eur·rice d'un espace regard
//   6 conseiller·ère beauté · 7 titulaire d'un CAP esthétique en reconversion
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Diagnostic du regard
  [
    "Pour Claire, j'ai noté des yeux légèrement tombants et des cils fins et clairsemés. J'ai proposé des extensions légères, avec une courbure plus relevée au coin externe, et noté la piscine sur la fiche cliente.",
    "À domicile, je fais le diagnostic du regard à la lumière du jour. Pour Claire, j'ai conclu qu'une pose légère était faisable en sécurité, à condition de bien expliquer l'entretien après la piscine.",
    "Au salon, je regardais surtout la coiffure ; pour Claire, j'ai appris à observer la morphologie des yeux et la qualité des cils. J'ai aussi proposé le rehaussement comme alternative.",
    "En maquillage, je corrige les yeux tombants avec un trait relevé : j'ai retrouvé la même logique pour le diagnostic de Claire, avec des longueurs progressives vers l'extérieur.",
    "Je posais sans vraiment faire de diagnostic. Pour Claire, j'ai suivi toutes les étapes : attentes, mode de vie, morphologie, cils, antécédents, puis conclusion sur la faisabilité.",
    "Pour mon futur espace regard, j'ai créé ma grille de diagnostic. Le cas de Claire m'a montré qu'un regard tombant ne doit pas être alourdi par des extensions trop longues au centre.",
    "J'ai l'habitude de conseiller les clientes en parfumerie ; pour Claire, j'ai d'abord écouté ses attentes et sa routine, puis observé ses cils fins avant de proposer un effet naturel.",
    "Grâce au diagnostic du regard de Claire, j'ai compris que la qualité des cils décide du poids possible des extensions. J'ai rempli ma première fiche de diagnostic complète.",
  ],
  // 1 — Contre-indications et fiche cliente
  [
    "Pour Mélanie, j'ai demandé de retirer ses lentilles avant la pose et de les remettre après. Ses yeux piquant parfois, j'ai prévu un test de tolérance et noté son consentement sur la fiche cliente.",
    "Ma fiche cliente numérique est sur une tablette protégée par un mot de passe ; je n'y note que les données utiles, avec le consentement de la cliente pour les contre-indications.",
    "Au salon, nous avions des fiches papier sans règle de conservation ; j'ai fixé une durée de conservation et ajouté une mention d'information sur le RGPD.",
    "Je ne demandais pas les antécédents avant un maquillage ; avec Mélanie, j'ai posé les questions sur les yeux, les allergies et les traitements, et j'aurais refusé en cas d'irritation.",
    "J'ai découvert que les allergies sont des données de santé : ma fiche cliente comporte désormais une case de consentement et je note les numéros de lot des produits.",
    "Pour mon espace regard, j'ai choisi une application de fiches clientes avec accès protégé. En cas de doute sur une contre-indication, j'oriente vers un médecin, sans poser de diagnostic.",
    "En parfumerie, je ne gardais aucune donnée ; j'ai appris à recueillir seulement l'utile, avec le consentement de la cliente, et à respecter son droit de suppression.",
    "Avec le cas de Mélanie, j'ai compris qu'un œil qui pique le jour du rendez-vous impose de reporter la prestation. J'ai rempli le questionnaire de contre-indications sans rien oublier.",
  ],
  // 2 — Présentation de la solution
  [
    "J'ai présenté à Claire l'extension et le rehaussement avec leurs limites. J'ai dessiné le mapping sur le patch et noté son accord, le prix et la durée avant de commencer.",
    "À domicile, je montre le book photo sur ma tablette. Pour Claire, j'ai choisi un mapping œil de chat léger et expliqué le rythme des retouches.",
    "J'ai utilisé l'application de simulation en précisant à Claire que le rendu dépend de ses cils naturels. Elle a choisi l'effet naturel.",
    "Comme pour un maquillage de mariée, j'ai validé le résultat attendu avec Claire avant la pose : effet, étapes, durée et prix affiché.",
    "Avant, je commençais sans rien expliquer ; maintenant je présente les étapes et l'entretien, et je fais valider le mapping au miroir.",
    "Pour mon espace regard, j'ai préparé des mappings types et un affichage des prix. Avec Claire, j'ai reformulé l'effet choisi avant de commencer.",
    "J'ai présenté les deux prestations à Claire comme je présente un produit : avantages, limites, entretien, puis j'ai vérifié qu'elle avait tout compris.",
    "J'ai suivi la trame de présentation fournie : solutions possibles, mapping, étapes, durée, prix, validation. Claire a validé un effet naturel qui ouvre le regard.",
  ],
  // 3 — Plateau technique
  [
    "J'ai disposé mon plateau dans l'ordre de la pose, vérifié l'étiquetage et la date d'ouverture de la colle, aéré la pièce et contrôlé l'hygromètre avant de commencer.",
    "Mon plateau mobile tient dans une mallette ordonnée ; je désinfecte mes pinces entre chaque cliente et je refuse de travailler dans une pièce sans aération.",
    "Je ne connaissais pas les risques des colles cyanoacrylates ; j'ai lu la fiche de données de sécurité et je referme le flacon après chaque prélèvement.",
    "J'ai appliqué au plateau de pose la rigueur de ma mallette de maquillage : produits vérifiés, consommables à usage unique, tri des déchets.",
    "Je laissais ma goutte de colle toute la journée ; maintenant j'en dépose une petite et je la renouvelle, et je règle la ventilation selon la température.",
    "Pour mon espace regard, j'ai prévu un hygromètre, une ventilation et des produits rechargeables. Ma check-list du plateau est prête.",
    "Je vérifiais déjà les dates des produits en parfumerie ; j'ai ajouté la vérification du marquage CE de la lampe et du numéro de lot de la colle.",
    "J'ai préparé mon premier plateau complet avec la check-list : hygiène, conformité des produits, ordre chronologique, usage raisonné des consommables.",
  ],
  // 4 — Pose cil à cil
  [
    "Sur mon modèle, j'ai isolé chaque cil avec la paupière inférieure maintenue par le patch, trempé seulement la base de l'extension et posé à environ un millimètre de la paupière.",
    "Ma pose cil à cil sur modèle a pris plus de temps que prévu, mais aucun cil n'était collé. J'ai réparti la pose sur l'œil pour laisser sécher.",
    "L'isolation a été le plus difficile pour moi au début ; après la tête d'entraînement, j'ai réussi une pose régulière sur modèle.",
    "Mon œil de maquilleu{/se} m'aide pour la symétrie de la pose ; j'ai choisi des longueurs progressives et une courbure plus relevée au coin externe, comme pour Claire.",
    "Je corrigeais rarement ma juste dose de colle ; maintenant je ne trempe que la base et je contrôle les cils collés à la fin.",
    "J'ai posé un effet naturel sur mon modèle en respectant le mapping validé, puis contrôlé la symétrie des deux yeux au miroir.",
    "J'ai appris le geste d'isolation sur tête d'entraînement puis sur modèle ; j'ai choisi une épaisseur fine adaptée à des cils fins.",
    "Ma première pose cil à cil complète est régulière ; la formatrice m'a conseillé de mieux espacer l'extension de la paupière au coin interne.",
  ],
  // 5 — Volume russe
  [
    "J'ai confectionné des bouquets réguliers à base fine et adapté le nombre d'extensions au poids que supportent les cils de mon modèle.",
    "Pour un volume sur des yeux sensibles comme ceux de Mélanie, je prévois une colle adaptée, une ventilation douce et des pauses si l'œil larmoie.",
    "Mes premiers éventails étaient irréguliers ; à force de répéter sur tête, j'ai obtenu des bouquets équilibrés.",
    "Pour les mariées, je propose maintenant un volume léger plutôt qu'un effet trop chargé, en respectant les cils naturels.",
    "Je posais des bouquets sur tous les cils ; j'ai appris à ne jamais en poser sur un cil fin ou en début de pousse.",
    "J'ai calculé le volume de mon modèle selon la force de ses cils et prélevé les extensions au fur et à mesure.",
    "J'ai compris que plus l'extension est fine, plus je peux en assembler : mon volume russe reste léger pour le cil naturel.",
    "Le volume russe demande de la patience : j'ai réussi mes bouquets sur un œil, je continuerai à m'entraîner sur tête.",
  ],
  // 6 — Dépose
  [
    "Pour Julie, j'ai parlé face à elle et convenu de signaux avant de commencer. J'ai appliqué le dissolvant en gel sur la base des extensions, yeux fermés, sans tirer.",
    "À domicile, je reçois souvent des poses faites ailleurs : j'observe la pose et la colle, je protège l'œil et je dépose avec un dissolvant en crème.",
    "J'ai découvert la dépose : patchs, yeux fermés, dissolvant appliqué à la microbrosse, puis nettoyage et contrôle des cils naturels.",
    "Comme en maquillage, j'adapte ma communication : pour Julie, j'ai écrit les consignes sur la tablette avant de commencer la dépose.",
    "Je tirais sur les extensions qui résistaient ; maintenant je remets du dissolvant et j'attends le temps de pose.",
    "Pour mon espace regard, j'ai écrit un protocole de dépose avec les signaux convenus pour les clientes malentendantes.",
    "J'ai réalisé ma première dépose sur modèle sans arracher de cil naturel, en n'utilisant que la quantité de dissolvant nécessaire.",
    "La dépose m'a montré l'importance de nettoyer les résidus et de vérifier l'état des cils naturels avant toute nouvelle prestation.",
  ],
  // 7 — Rehaussement de cils
  [
    "Pour Julie, j'ai choisi la taille de pad selon la longueur de ses cils, positionné les cils un à un, puis respecté les temps de pose avec un minuteur.",
    "Le rehaussement est simple à proposer à domicile : j'ai suivi la notice et fait les deux yeux avec le même placement.",
    "Au salon, le rehaussement de cils sera ma première prestation regard : j'ai réussi un rendu identique sur les deux yeux de mon modèle.",
    "Pour mes clientes de mariage, je propose le rehaussement quand elles veulent un effet naturel ; j'ai remis les consignes par écrit à Julie.",
    "Je laissais poser les lotions de rehaussement trop longtemps ; j'adapte maintenant le temps de pose à la nature des cils, selon la notice.",
    "J'ai vérifié le délai depuis la dépose de Julie avant de commencer, puis dégraissé les cils et posé les pads.",
    "Le positionnement des cils sur le pad demande de la précision : j'ai repris un œil pour qu'aucun cil ne se croise.",
    "Mon premier rehaussement de cils est réussi : les deux yeux sont identiques et le modèle est satisfait.",
  ],
  // 8 — Rehaussement de sourcils
  [
    "Pour Aïcha, j'ai vérifié l'absence d'irritation, utilisé uniquement des lotions dédiées aux sourcils et contrôlé la symétrie de face et de profil.",
    "À domicile, je propose le browlift avec un kit dédié aux sourcils ; j'ai respecté le même temps de pose des deux côtés.",
    "J'ai appris à brosser et positionner les poils avant la lotion ; le rendu d'Aïcha est harmonieux.",
    "Le browlift complète bien mes maquillages : j'ai validé avec Aïcha la direction des poils avant de commencer.",
    "Je pensais utiliser la même lotion que pour les cils ; j'ai compris pourquoi il faut des lotions dédiées aux sourcils.",
    "Pour mon espace regard, le rehaussement de sourcils fera partie de la carte ; j'ai noté le temps de pose sur la fiche d'Aïcha.",
    "J'ai épilé les poils hors ligne avec l'accord d'Aïcha après le browlift, pour une finition nette.",
    "Mon premier rehaussement de sourcils est symétrique ; je dois encore gagner en rapidité pour le positionnement des poils.",
  ],
  // 9 — Conseils
  [
    "J'ai rédigé une fiche conseils en langage clair pour Claire : ne pas mouiller les cils pendant le délai indiqué, brosser chaque jour, rincer à l'eau claire après la piscine.",
    "Je laisse à chaque cliente une fiche conseils en gros caractères et mon contact ; pour Julie, je donne les conseils face à elle et par écrit.",
    "J'ai ajouté à mes conseils les mauvaises pratiques à éviter après un rehaussement : mouiller, frotter, utiliser un recourbe-cils trop tôt.",
    "En cas d'irritation, je conseille de rincer à l'eau claire et de consulter un médecin si la gêne persiste ; je note l'incident.",
    "Je donnais les conseils très vite à la fin ; maintenant je vérifie que la cliente a compris et je lui remets un support écrit.",
    "Ma fiche conseils existe aussi en version numérique lisible par un lecteur d'écran, pour être accessible à toutes les clientes.",
    "J'adapte les conseils au mode de vie : pour Claire, la piscine ; pour Aïcha, pas de maquillage des sourcils pendant le délai indiqué.",
    "Je sais maintenant qu'un effet indésirable grave relève de la cosmétovigilance ; je l'ai ajouté à ma fiche conseils.",
  ],
];

const BILANS_PERSONNELS = [
  "Cette mise en situation m'a appris à justifier chaque choix par la sécurité de la cliente.",
  "Le plus difficile a été de tenir le temps ; je vais m'entraîner encore sur tête.",
  "J'ai comparé mon travail avec celui d'une autre stagiaire, ce qui m'a fait corriger un oubli.",
  "Je vais appliquer cette méthode dès mes prochaines clientes.",
  "La correction de la formatrice m'a permis de repérer une erreur que je faisais sans le savoir.",
  "J'avais des doutes sur ce point en arrivant, je me sens maintenant capable de l'expliquer.",
  "Je me suis appuyé{e} sur la fiche technique remise en formation.",
  "Je n'ai pas eu le temps de tout détailler, mais l'essentiel est là.",
  "J'ai posé une question à la formatrice pendant la pratique, ce qui m'a évité une erreur.",
  "Je vais retravailler ce point avant l'évaluation finale du dernier jour.",
  "Je dois encore gagner en assurance, mais je connais les étapes.",
  "Les retours de mon modèle m'ont aidé{e} à ajuster ma façon de faire.",
];

/** Banque de la mise en situation à partir de son titre (ou de sa consigne), sinon de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bExercice\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= EXERCICES_PRODUCTIONS.length) return n - 1;
  }
  if (/conseil/i.test(t)) return 9;
  if (/sourcil|browlift/i.test(t)) return 8;
  if (/rehaussement/i.test(t)) return 7;
  if (/d[ée]pose/i.test(t)) return 6;
  if (/volume/i.test(t)) return 5;
  if (/cil [àa] cil|pose/i.test(t)) return 4;
  if (/plateau/i.test(t)) return 3;
  if (/pr[ée]senter|solution/i.test(t)) return 2;
  if (/contre-indication|fiche cliente/i.test(t)) return 1;
  if (/diagnostic/i.test(t)) return 0;
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickCIL30ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isCIL30Formation(intitule, code)) return null;
  const fem = isFeminin(s.civilite, s.prenom);
  const bloc = blocExercice(contexte || "", exerciceIdx);

  // Production tirée par permutation du rang du stagiaire, avec le même décalage pour toutes les
  // banques : un stagiaire garde le même parcours d'un exercice à l'autre, et sur un groupe de
  // 8 stagiaires les 8 productions d'un même exercice sont toutes différentes. Le bilan personnel
  // change d'un exercice à l'autre. L'entreprise du stagiaire est citée quand elle est renseignée.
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
  "Aucun diplôme en esthétique : plusieurs années d'expérience comme maquilleu{/se} professionnel{le}",
  "CAP Esthétique, puis expérience en institut",
  "Aucun diplôme en esthétique : expérience de conseill{/ère} beauté en parfumerie",
  "CAP Métiers de la coiffure, puis expérience en salon",
  "Baccalauréat général, puis plusieurs années dans un emploi administratif (reconversion)",
  "BTS Métiers de l'esthétique, puis poste de responsable d'institut",
  "Formation de maquillage professionnel, puis activité de maquillage événementiel",
  "CAP Esthétique obtenu récemment",
  "BTS Management commercial opérationnel, puis emploi dans la vente (reconversion)",
  "BP Esthétique, puis activité d'esthéticien{ne} indépendant{e}",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir les fiches techniques à l'avance pour les lire avant chaque journée.",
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
  "Je suis disponible pour les 4 journées consécutives de 7 h 30 en présentiel, à Paris 8e.",
  "J'ai bloqué les 4 journées consécutives de formation en salle et je prévois un modèle pour les journées de pratique.",
  "Je suis disponible pour les 4 journées consécutives, de 9h00 à 17h30, sur place avenue des Champs-Élysées.",
  "Je peux suivre les 4 journées consécutives en présentiel sans contrainte particulière.",
  "Je suis disponible pour les 4 journées consécutives ; j'ai décalé mes rendez-vous clientes.",
  "Disponibilité complète pour les 4 journées consécutives en salle. J'ai bien reçu la convocation.",
  "Pour les 4 journées consécutives de 7 h 30, je suis disponible ; j'ai organisé la garde de mes enfants.",
  "Je suis disponible pour les 4 journées consécutives et je préviendrai la formatrice en cas d'imprévu.",
  "Je suivrai les 4 journées consécutives en présentiel et je m'entraînerai sur tête le soir.",
  "Aucune contrainte pour les 4 journées consécutives de formation : j'ai posé des congés pour la semaine.",
];

const BESOINS_BUDGET = [
  "Financement personnel : je règle moi-même les 1 444 € de la formation.",
  "Financement personnel (1 444 €), avec un paiement échelonné convenu avec l'organisme.",
  "Je finance la formation sur mes économies, en un seul règlement de 1 444 €.",
  "Financement personnel de 1 444 €, réglé en plusieurs fois.",
  "Je prends en charge la formation à titre personnel (1 444 €) : c'est un investissement pour mon projet.",
  "Financement personnel (1 444 €), prévu dans le budget de lancement de mon activité.",
];

/** Réponses d'évaluation des besoins propres à la formation « extension de cils, rehaussement de cils et de sourcils », différentes pour chaque stagiaire. */
export function getCIL30EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = cil30Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilCIL30(idx, s.nom, s.prenom);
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
    budget: hasEntreprise
      ? "Financement personnel (1 444 €), réglé sur les fonds propres de mon activité."
      : pick(BESOINS_BUDGET, 8),
    projetPro: entAccords(profil.projet, fem),
    handicap: pick(BESOINS_HANDICAP, 6),
    // Les disponibilités suivent le nom du stagiaire : elles sont aussi lues hors de la session
    // (getDisponibilitesAnswer), sans rang, et doivent rester identiques partout.
    disponibilites: accorder(BESOINS_DISPOS[seed % BESOINS_DISPOS.length], fem),
  };
}
