// ---------------------------------------------------------------------------
// « BAC PRO Métiers de la logistique (RNCP40687) – apprentissage 1350 h » — moteur de réponses HUMANISÉES
// Baccalauréat professionnel de niveau 4 (ministère de l'Éducation nationale, arrêté du 8 janvier 2025),
// 4 blocs professionnels (BC01 à BC04) et 9 blocs d'enseignement général (BC05 à BC13),
// préparé par apprentissage en 1 350 h sur 2 ans (2 semaines en formation / 3 semaines en entreprise).
// 100 % statique (aucun appel IA / réseau).
// Chaque apprenti reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par apprenti (besoin, objectif, projet, attentes de l'entreprise…),
//     puis parcours / diplôme, handicap et disponibilités tirés à part
//   • test de positionnement de DÉBUT (10 questions ouvertes, dans l'ordre des 10 mises en situation)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées)
//   • mises en situation (copie de l'apprenti, 8 productions par exercice + bilan personnel)
//   • exercices CFA par matière et missions en entreprise reliées aux blocs
// Le choix suit le rang de l'apprenti dans la session par une permutation : deux apprentis d'un même
// groupe (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// Fil rouge fictif : ALPIDIS LOGISTIQUE (Saint-Quentin-Fallavier, prestataire logistique, 92 salariés) ;
// salariés, clients et entreprises d'accueil cités sont fictifs.
// ---------------------------------------------------------------------------

const normalize = (s: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour la formation exemple « BAC PRO Métiers de la logistique (RNCP40687) » : l'intitulé ou le code
 * contient « 40687 », ou l'intitulé est exactement celui du diplôme (« BAC PRO Métiers de la logistique »),
 * tel que l'envoient IZILearn / CRM LMS. L'ancien Bac pro Logistique (RNCP38302) n'est pas concerné.
 */
export function isMDL40687Formation(intitule?: string, code?: string): boolean {
  if (/40687/.test(intitule || "") || /40687/.test(code || "")) return true;
  const t = normalize(intitule || "").replace(/[–—-]/g, " ").replace(/\s+/g, " ").trim();
  return /^(BAC PRO|BACCALAUREAT PROFESSIONNEL)( SPECIALITE)? METIERS DE LA LOGISTIQUE$/.test(t);
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function mdl40687Seed(nom?: string, prenom?: string): number {
  const src = normalize(nom || "") + "|" + normalize(prenom || "");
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

/**
 * {e} → e au féminin ; {le} → le ; {/rice} → rice (sinon eur) ; {if} → ive (sinon if) ;
 * {er} → ère (sinon er) ; {eur} → euse (sinon eur) ; {eux} → euse (sinon eux)
 */
function accorder(txt: string, fem: boolean): string {
  return txt
    .replace(/\{fe\}/g, fem ? "fe" : "")
    .replace(/\{r\}/g, fem ? "se" : "r")
    .replace(/\{er\}/g, fem ? "ère" : "er")
    .replace(/\{eur\}/g, fem ? "euse" : "eur")
    .replace(/\{eux\}/g, fem ? "euse" : "eux")
    .replace(/\{\/rice\}/g, fem ? "rice" : "eur")
    .replace(/\{if\}/g, fem ? "ive" : "if")
    .replace(/\{le\}/g, fem ? "le" : "")
    .replace(/\{e\}/g, fem ? "e" : "");
}

const PAS = [1, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59];
const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));

/**
 * Rang dans une banque de n réponses : permutation de l'indice de l'apprenti.
 * Pour n apprentis consécutifs, les n rangs sont tous différents ; `sel` change le pas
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
  typeof idx === "number" && idx >= 0 ? idx : mdl40687Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// 1 diagnostic, 2 BC01 réception, 3 BC01 stocks, 4 BC01 prévention des risques,
// 5 BC02 préparation de commandes, 6 BC02 logistique industrielle et retours de supports,
// 7 BC02 tournée et expédition, 8 BC03 produits et traçabilité, 9 BC03 RSE et équipe, 10 BC04 engins
// ---------------------------------------------------------------------------
export const MDL40687_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Quel est votre parcours et que connaissez-vous déjà de l'activité logistique de votre entreprise d'apprentissage ?", reponseAttendue: "Diplôme ou classe précédente, expériences (stages, emplois saisonniers), activité et taille de l'entreprise d'accueil, produits et flux traités, équipements (chariots, terminaux, WMS), premières missions confiées, motivations pour les métiers de la logistique." },
    { question: "Comment se déroule la réception d'une livraison et que faire si la marchandise arrive abîmée ou incomplète ?", reponseAttendue: "Rendez-vous et quai préparés, contrôle des documents (bon de livraison, lettre de voiture), contrôle quantitatif et qualitatif en présence du conducteur, réserves précises et motivées sur la lettre de voiture, confirmation au transporteur dans les 3 jours (hors jours fériés), saisie dans le WMS, mise en quarantaine des produits litigieux, information du client." },
    { question: "Comment range-t-on les produits dans un entrepôt et comment sait-on combien il en reste ?", reponseAttendue: "Adressage des emplacements (fixe ou dynamique), règles FIFO / FEFO, respect des charges admissibles des racks, implantation selon la rotation (ABC) ; inventaire permanent dans le WMS, inventaires tournants ou annuels, analyse des écarts, stock de sécurité et point de commande." },
    { question: "Quels sont les principaux risques dans un entrepôt et comment s'en protéger ?", reponseAttendue: "Collisions engins-piétons, chutes de plain-pied et de hauteur, chutes d'objets, TMS et manutention manuelle, incendie, charge des batteries, produits dangereux ; document unique, plan de circulation, protocole de sécurité chargement-déchargement, protections collectives avant individuelles, EPI (chaussures de sécurité, gilet haute visibilité, gants), formation et consignes." },
    { question: "Comment prépare-t-on une commande et comment éviter les erreurs ?", reponseAttendue: "Bon ou liste de préparation, terminal RF ou commande vocale, parcours optimisé, prélèvement des bonnes références et quantités, contrôle par scan ou pesée, emballage et calage, étiquetage ; méthodes par commande, par lot, par zone ; indicateurs de productivité (lignes par heure) et de taux d'erreur." },
    { question: "Que savez-vous de l'approvisionnement d'une ligne de production et de la gestion des palettes et contenants vides ?", reponseAttendue: "Flux tendus, juste-à-temps, kanban, livraison bord de ligne et tournées internes ; gestion des retours de supports : palettes Europe et échange, bons d'échange, contrôle et tri des palettes, bacs et rolls, comptes de supports par client ou transporteur." },
    { question: "Comment organiseriez-vous une livraison chez plusieurs clients et comment choisir un transporteur ?", reponseAttendue: "Ordre de tournée, créneaux, chargement dans l'ordre inverse des livraisons, plan de chargement, charge utile et volume, temps de conduite ; comparaison des offres (prix, délai, qualité de service), documents de transport (lettre de voiture), étiquetage, suivi et gestion des litiges." },
    { question: "Pourquoi adapter le stockage selon le type de produit et à quoi sert la traçabilité ?", reponseAttendue: "Produits dangereux (étiquettes, FDS, stockage séparé), produits alimentaires (DLC, DDM, lots), produits fragiles ou lourds ; traçabilité amont et aval par numéros de lot, codes-barres GS1 et SSCC, enregistrements dans le WMS, pour retrouver et bloquer un lot en cas de rappel." },
    { question: "Comment un entrepôt peut-il réduire son impact environnemental, et que fait un chef d'équipe ?", reponseAttendue: "Réduction des emballages et du film, tri et valorisation des déchets, économies d'énergie (éclairage LED, chauffage), optimisation du remplissage des camions ; le chef d'équipe planifie les tâches et les effectifs, transmet les consignes, gère les aléas, accompagne les nouveaux et veille à la sécurité et aux délais." },
    { question: "Que faut-il pour conduire un chariot élévateur dans l'entreprise ?", reponseAttendue: "Formation adaptée, aptitude médicale, autorisation de conduite délivrée par l'employeur (le CACES R489 de la bonne catégorie en est le moyen recommandé), connaissance des lieux ; vérifications de prise de poste, respect de la plaque de charge, règles de circulation, opérations de fin de poste." },
  ],
  fin: [
    { question: "Présentez votre diagnostic de départ et votre progression au CFA et en entreprise.", reponseAttendue: "Situation de départ, missions confiées, progression sur les blocs BC01 à BC04, éléments du livret de compétences et du dossier prévention, résultats aux évaluations, axes à travailler avant les épreuves de la session 2028." },
    { question: "Décrivez la procédure de réception que vous appliquez, y compris en cas d'anomalie.", reponseAttendue: "Préparation (rendez-vous, quai, documents, moyens), contrôles quantitatifs et qualitatifs, réserves précises et motivées sur la lettre de voiture signées par le conducteur, confirmation dans les 3 jours (art. L133-3 du Code de commerce), saisie WMS, quarantaine, information du client." },
    { question: "Comment assurez-vous la mise en stock et le suivi des stocks ?", reponseAttendue: "Adressage, règles FIFO / FEFO, respect des charges, implantation ABC ; fiche de stock et valorisation au CMUP, inventaire tournant, analyse des écarts, stock de sécurité, point de commande, rotation et couverture." },
    { question: "Présentez une situation à risque que vous avez analysée et les mesures proposées.", reponseAttendue: "Danger, situation dangereuse, dommage possible, évaluation (gravité × fréquence), mesures selon les principes généraux de prévention (supprimer, protéger collectivement, puis individuellement, former), lien avec le document unique et le plan de circulation." },
    { question: "Comment optimisez-vous la préparation de commandes ?", reponseAttendue: "Choix de la méthode (par commande, par lot, par zone, par vague), implantation selon la rotation, parcours, outils (terminal RF, voice picking, put-to-light), réapprovisionnement des emplacements, contrôle et emballage ; calcul du temps et des effectifs, productivité et taux d'erreur." },
    { question: "Expliquez l'approvisionnement bord de ligne et la gestion des supports de charge.", reponseAttendue: "Kanban (calcul du nombre de cartes), tournées internes, juste-à-temps, kitting ; compte de palettes et de contenants, bons d'échange, tri des supports non conformes, solde et valorisation." },
    { question: "Comment organisez-vous une tournée et confiez-vous une expédition à un transporteur ?", reponseAttendue: "Ordre de tournée et de chargement, taux de remplissage, temps de conduite et de travail, coût de la tournée ; comparaison chiffrée d'offres de transport, documents (lettre de voiture, CMR à l'international), Incoterms, suivi et réserves." },
    { question: "Comment adaptez-vous le processus aux produits et comment gérez-vous un rappel de lot ?", reponseAttendue: "Règles propres aux produits dangereux (ADR, CLP, FDS, cellule dédiée), aux produits alimentaires (DDM, lots), aux produits fragiles ; blocage du lot dans le WMS, traçabilité aval par SSCC et bons de livraison, information du client, retours et destruction selon ses consignes." },
    { question: "Présentez une proposition d'amélioration RSE et votre rôle dans la coordination d'une équipe.", reponseAttendue: "Constat chiffré, proposition (emballages, énergie, déchets, transport), gains environnementaux et financiers, présentation à la hiérarchie ; planning et calcul des effectifs selon la charge, briefing, gestion des aléas, accueil et accompagnement, respect des délais." },
    { question: "Décrivez votre pratique de la conduite en sécurité des chariots.", reponseAttendue: "Autorisation de conduite, CACES R489 des catégories 1B, 3 et 5, vérifications de prise de poste, lecture de la plaque de charge, règles de circulation et de gerbage, fin de poste et charge des batteries, préparation du QCM et des épreuves pratiques de l'E32." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// 0 = ne sait pas ou se trompe, 0,5 = notion partielle, 1 = juste.
// Une réponse à 1 dans deux questions seulement (réception et préparation de commandes) : au plus 6 / 10.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — diagnostic de départ
  [
    ["Je sors d'une seconde professionnelle ; je ne connais pas encore l'entrepôt où je vais travailler.", 0],
    ["J'ai un CAP Opérateur/opératrice logistique ; dans mon entreprise, on reçoit des palettes de pièces automobiles et on prépare des commandes pour des garages.", 0.5],
    ["J'ai travaillé deux étés comme préparat{/rice} de commandes en intérim ; je scannais les colis avec un terminal.", 0.5],
    ["Pour moi, la logistique c'est surtout porter des cartons, je n'en sais pas plus.", 0],
    ["Mon entreprise est une plateforme alimentaire avec des quais et des chariots ; je ne sais pas encore quel logiciel elle utilise.", 0.5],
    ["Je viens de la vente en magasin ; j'ai choisi la logistique pour bouger, mais je ne connais pas le métier.", 0],
    ["J'ai fait un stage de troisième dans un entrepôt e-commerce, j'ai vu des robots qui déplacent des étagères.", 0.5],
    ["Je ne sais pas ce qu'est un WMS.", 0],
    ["J'ai un CAP agricole ; je conduis des tracteurs mais jamais de chariot élévateur.", 0],
    ["Mon entreprise est un grossiste en matériaux ; le magasinier m'a montré la cour de stockage et le pont-bascule.", 0.5],
    ["Je pense que le logisticien conduit des camions, c'est ce que je veux faire.", 0],
    ["J'ai un bac général et j'ai travaillé six mois dans un drive ; je préparais les commandes des clients avec une liste.", 0.5],
  ],
  // Q2 — BC01 : réception
  [
    ["On décharge le camion et on range directement, le reste c'est le bureau qui s'en occupe.", 0],
    ["Je crois qu'on compte les palettes avant de signer le bon du chauffeur.", 0.5],
    ["Si un carton est abîmé, on le jette et on ne dit rien.", 0],
    ["On compare le bon de livraison avec la commande, je ne sais pas ce qu'on fait ensuite.", 0.5],
    ["On prépare le quai et les documents, on contrôle le nombre de colis et leur état devant le chauffeur, on écrit des réserves précises sur la lettre de voiture en cas de problème, on les confirme au transporteur dans les 3 jours, puis on saisit la réception et on isole les produits abîmés.", 1],
    ["Le chauffeur décide si la livraison est bonne ou pas.", 0],
    ["Je sais qu'on peut écrire « sous réserve de déballage », je pensais que ça suffisait.", 0],
    ["On scanne les étiquettes des palettes pour les entrer dans le logiciel.", 0.5],
    ["Je ne sais pas ce qu'est une lettre de voiture.", 0],
    ["Je sais qu'il faut prendre des photos des colis abîmés, sans savoir à qui les envoyer.", 0.5],
    ["Une livraison incomplète n'est pas grave, le reste arrivera plus tard.", 0],
    ["Je crois qu'il existe un délai pour se plaindre au transporteur, je ne sais pas lequel.", 0.5],
  ],
  // Q3 — BC01 : stockage et suivi des stocks
  [
    ["On range les produits là où il y a de la place.", 0],
    ["Chaque emplacement a une adresse avec l'allée, la colonne et le niveau, je crois.", 0.5],
    ["Je ne sais pas ce qu'est un inventaire.", 0],
    ["On compte tout une fois par an, c'est l'inventaire.", 0.5],
    ["Les produits les plus vendus doivent être rangés tout en haut.", 0],
    ["Je sais qu'il faut sortir en premier les produits arrivés en premier.", 0.5],
    ["Le stock se voit sur l'ordinateur, il n'y a pas besoin de compter.", 0],
    ["Je crois qu'il faut garder un peu de stock en plus au cas où.", 0.5],
    ["On peut mettre n'importe quelle charge sur un rack s'il tient debout.", 0],
    ["J'ai déjà vu des étiquettes code-barres sur les emplacements des racks.", 0.5],
    ["Je ne sais pas ce que veut dire FIFO.", 0],
    ["Je sais qu'on peut trouver des écarts entre le stock réel et le logiciel, sans savoir pourquoi.", 0.5],
  ],
  // Q4 — BC01 : prévention des risques
  [
    ["Il suffit de faire attention, il n'y a pas vraiment de risque.", 0],
    ["Il faut porter des chaussures de sécurité et un gilet jaune.", 0.5],
    ["Les piétons peuvent passer partout s'ils regardent bien.", 0],
    ["Je sais qu'il faut plier les jambes pour soulever un carton.", 0.5],
    ["Je ne connais pas le document unique.", 0],
    ["Le principal danger, ce sont les chariots qui roulent près des gens.", 0.5],
    ["Les gants suffisent pour éviter tous les accidents.", 0],
    ["Il y a des extincteurs et un plan d'évacuation affiché, je l'ai vu en arrivant.", 0.5],
    ["Le mal de dos fait partie du métier, on ne peut rien y faire.", 0],
    ["Je crois que les allées piétonnes sont marquées au sol.", 0.5],
    ["La sécurité, c'est le travail du chef, pas le mien.", 0],
    ["Je sais qu'il existe une formation de sauveteur secouriste du travail.", 0.5],
  ],
  // Q5 — BC02 : préparation de commandes
  [
    ["On prend les produits dans l'ordre qu'on veut, du moment que tout est dans le carton.", 0],
    ["On suit une liste ou un terminal qui indique l'emplacement et la quantité à prélever.", 0.5],
    ["Je ne sais pas ce qu'est le picking.", 0],
    ["Le préparateur suit le parcours indiqué par le terminal, scanne l'emplacement et le produit, prélève la quantité demandée, contrôle la commande (scan ou pesée), puis emballe, cale et étiquette le colis ; on mesure le nombre de lignes par heure et le taux d'erreur.", 1],
    ["Plus on va vite, mieux c'est, les erreurs seront corrigées par le client.", 0],
    ["Je sais qu'il existe une préparation à la voix avec un casque.", 0.5],
    ["On remplit le carton au maximum, peu importe le calage.", 0],
    ["On vérifie la commande à la fin en recomptant les articles.", 0.5],
    ["Je ne sais pas ce qu'est une ligne de commande.", 0],
    ["J'ai entendu parler de robots qui apportent les produits au préparateur.", 0.5],
    ["Toutes les commandes se préparent de la même façon, quelle que soit l'entreprise.", 0],
    ["Je crois qu'on peut préparer plusieurs commandes en même temps avec un chariot à plusieurs bacs.", 0.5],
  ],
  // Q6 — BC02 : logistique industrielle et supports
  [
    ["Je ne sais pas ce qu'est un kanban.", 0],
    ["Une usine a besoin que les pièces arrivent au bon moment sur la chaîne.", 0.5],
    ["Les palettes vides sont jetées après la livraison.", 0],
    ["Je sais qu'il existe des palettes Europe qu'on échange avec le transporteur.", 0.5],
    ["Le juste-à-temps veut dire qu'on livre en retard.", 0],
    ["Je crois qu'on note sur un papier les palettes rendues par le chauffeur.", 0.5],
    ["Les bacs vides restent chez le client, ce n'est pas notre problème.", 0],
    ["J'ai vu un magasinier livrer des bacs de pièces le long d'une ligne de montage.", 0.5],
    ["Je ne sais pas comment on approvisionne une usine.", 0],
    ["Une palette cassée doit être triée et ne pas être renvoyée au client.", 0.5],
    ["Toutes les palettes ont la même taille.", 0],
    ["Je pense qu'une carte sur le bac sert à redemander des pièces quand il est vide.", 0.5],
  ],
  // Q7 — BC02 : tournée et expédition
  [
    ["On charge le camion dans l'ordre où les palettes arrivent sur le quai.", 0],
    ["Il faut regarder le poids et le nombre de palettes que peut prendre le camion.", 0.5],
    ["Je ne sais pas comment on choisit un transporteur.", 0],
    ["Le chauffeur peut rouler autant d'heures qu'il veut s'il n'est pas fatigué.", 0],
    ["On compare le prix de plusieurs transporteurs.", 0.5],
    ["Je sais qu'il faut un document de transport qui accompagne la marchandise.", 0.5],
    ["L'ordre de livraison n'a pas d'importance.", 0],
    ["Je crois qu'on met au fond du camion ce qu'on livre en dernier.", 0.5],
    ["Je ne connais pas la lettre de voiture.", 0],
    ["J'ai vu des étiquettes de transporteur collées sur les colis avant leur départ.", 0.5],
    ["Un colis perdu n'est jamais remboursé.", 0],
    ["Je pense qu'on peut suivre un colis sur internet avec son numéro.", 0.5],
  ],
  // Q8 — BC03 : produits et traçabilité
  [
    ["Tous les produits se stockent de la même manière.", 0],
    ["Les produits alimentaires ont des dates à surveiller.", 0.5],
    ["Je ne sais pas ce qu'est un produit dangereux.", 0],
    ["Je sais qu'il y a des étiquettes en forme de losange sur certains produits.", 0.5],
    ["La traçabilité, c'est de suivre les camions avec un GPS.", 0],
    ["Je crois que chaque lot a un numéro pour savoir d'où il vient.", 0.5],
    ["On peut stocker les aérosols à côté du local de charge.", 0],
    ["Le code-barres sert à identifier le produit quand on le scanne.", 0.5],
    ["Je ne sais pas ce qu'est un rappel de produit.", 0],
    ["J'ai entendu parler de DLC et de DDM sans connaître la différence.", 0.5],
    ["Si un lot est mauvais, on le vend quand même s'il est encore emballé.", 0],
    ["Je pense que le logiciel garde l'historique des entrées et sorties.", 0.5],
  ],
  // Q9 — BC03 : RSE et équipe
  [
    ["L'environnement, ce n'est pas le travail de l'entrepôt.", 0],
    ["On peut trier les cartons et le plastique pour les recycler.", 0.5],
    ["Je ne sais pas ce que veut dire RSE.", 0],
    ["Le chef d'équipe donne les ordres et ne travaille pas.", 0],
    ["Je sais qu'il faut éteindre les lumières des zones vides.", 0.5],
    ["Un chef d'équipe organise le travail et répartit les tâches.", 0.5],
    ["Plus on met de film sur une palette, mieux c'est.", 0],
    ["Je crois qu'un camion plein pollue moins par colis qu'un camion à moitié vide.", 0.5],
    ["Je ne sais pas comment on accueille un nouveau dans une équipe.", 0],
    ["Le chef doit prévenir l'équipe des changements avant le début du poste.", 0.5],
    ["Un retard ne pose pas de problème si le travail est bien fait.", 0],
    ["Je pense qu'on peut réutiliser des cartons pour les retours.", 0.5],
  ],
  // Q10 — BC04 : engins de manutention
  [
    ["N'importe qui peut conduire un chariot s'il fait attention.", 0],
    ["Il faut un CACES pour conduire un chariot élévateur.", 0.5],
    ["Je ne sais pas ce qu'est une plaque de charge.", 0],
    ["On peut lever une palette en roulant pour gagner du temps.", 0],
    ["Je sais qu'il faut vérifier le chariot avant de l'utiliser.", 0.5],
    ["Je crois qu'il y a plusieurs catégories de CACES selon les chariots.", 0.5],
    ["On transporte la charge en hauteur pour mieux voir devant.", 0],
    ["Il faut porter la ceinture de sécurité quand le chariot en a une.", 0.5],
    ["Je ne sais pas comment on recharge un chariot électrique.", 0],
    ["J'ai conduit un transpalette électrique pendant mon stage.", 0.5],
    ["Le CACES est valable toute la vie.", 0],
    ["Je pense qu'à la fin du poste on pose les fourches au sol.", 0.5],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  // Q1 — diagnostic et progression
  [
    ["Au départ je ne savais que préparer des colis ; aujourd'hui je réceptionne seul{e}, je fais les inventaires tournants et je conduis les chariots des catégories 1B, 3 et 5. Il me reste à progresser sur l'organisation des tournées.", 1],
    ["Mon diagnostic montrait de bonnes bases pratiques mais peu de méthode ; mon livret de compétences contient maintenant des bilans de scénarios pour chaque activité du bloc 1.", 1],
    ["Ma progression la plus nette concerne la réception : je rédige des réserves précises et je les confirme au transporteur dans les délais.", 1],
    ["Je sais situer mon niveau sur chaque bloc ; la coordination d'équipe reste mon point faible, je ne l'ai pratiquée que pendant les remplacements.", 0.5],
    ["J'ai relié mes missions en entreprise aux quatre blocs professionnels : réception, stocks, préparation, expédition, traçabilité et conduite des engins.", 1],
    ["J'ai appris à chiffrer mes propositions : temps de préparation, effectifs, coûts de transport et économies d'emballage.", 1],
    ["Je suis plus rigour{eux} sur la sécurité ; il me reste à mieux rédiger mes écrits pour l'épreuve E22.", 0.5],
    ["Mon dossier prévention est terminé et mes deux QCM blancs de la R489 sont au-dessus de 80 points sur 100.", 1],
    ["Je réponds maintenant aux demandes des clients internes en vérifiant d'abord le stock dans le WMS.", 1],
    ["Ma maîtresse d'apprentissage me confie la préparation des expéditions du jour et le contrôle des documents de transport.", 1],
    ["Je maîtrise mieux le tableur pour les indicateurs, même si les tableaux croisés me demandent encore de l'aide.", 0.5],
    ["Mon objectif de départ était d'obtenir mes CACES ; je les ai obtenus et j'ai découvert que j'aimais aussi la gestion des stocks.", 1],
  ],
  // Q2 — réception
  [
    ["Je vérifie le rendez-vous, le quai et les documents avant l'arrivée du camion, puis je contrôle le nombre de palettes et leur état en présence du conducteur.", 1],
    ["En cas d'avarie, j'écris des réserves précises et motivées sur la lettre de voiture : nombre de colis, nature du dommage, références, et je les fais contresigner par le conducteur.", 1],
    ["Je confirme les réserves au transporteur par lettre recommandée dans les 3 jours, jours fériés non compris, comme le prévoit l'article L133-3 du Code de commerce.", 1],
    ["Je saisis la réception dans le WMS, je mets les produits litigieux en quarantaine et je préviens le client avec des photos.", 1],
    ["Je sais que la mention « sous réserve de déballage » n'a aucune valeur ; je décris le dommage constaté.", 1],
    ["Je contrôle les étiquettes SSCC et je scanne chaque palette pour rapprocher la livraison de l'avis d'expédition.", 1],
    ["Pour une palette manquante, je note l'écart sur la lettre de voiture et je fais une réception partielle dans le WMS.", 1],
    ["Je vérifie aussi la température ou les dates des produits sensibles avant d'accepter la livraison.", 1],
    ["J'applique bien la procédure, mais je dois encore gagner en rapidité sur les gros arrivages.", 0.5],
    ["J'ouvre un dossier de litige avec les photos, la lettre de voiture et le courrier de confirmation.", 1],
    ["Je prépare le planning des quais à partir des rendez-vous pris par les transporteurs.", 1],
    ["J'utilise une check-list de réception pour ne rien oublier, du contrôle des scellés jusqu'à la mise en stock.", 1],
  ],
  // Q3 — stockage et suivi des stocks
  [
    ["J'utilise l'adressage dynamique du WMS et je respecte la plaque de charge de chaque niveau de rack.", 1],
    ["Je range les produits à forte rotation près des quais et des zones de préparation, selon l'analyse ABC.", 1],
    ["Je fais sortir les produits datés selon la règle FEFO et les autres selon la règle FIFO.", 1],
    ["Je valorise les sorties au coût moyen unitaire pondéré recalculé après chaque entrée.", 1],
    ["Je réalise des inventaires tournants, j'analyse les écarts et je fais valider les corrections.", 1],
    ["Je calcule le point de commande : consommation pendant le délai de réapprovisionnement plus le stock de sécurité.", 1],
    ["Je suis la rotation et la couverture des stocks pour repérer les produits dormants.", 1],
    ["Je contrôle l'état des racks et je signale tout montant endommagé.", 1],
    ["Je sais faire une fiche de stock, mais le calcul du coût moyen me demande encore de la vigilance.", 0.5],
    ["J'ai proposé une nouvelle implantation de la zone de picking après une analyse des sorties.", 1],
    ["Je vérifie la concordance entre le stock physique et le stock informatique à chaque anomalie de préparation.", 1],
    ["J'utilise la formule de Wilson pour comparer des quantités à commander.", 1],
  ],
  // Q4 — prévention des risques
  [
    ["J'ai analysé le croisement des piétons et des chariots en zone de réception : risque de collision grave, mesures de séparation des flux et marquage au sol.", 1],
    ["J'applique les principes généraux de prévention : supprimer le risque, puis protéger collectivement avant de protéger individuellement.", 1],
    ["J'ai proposé un poste de travail à hauteur pour éviter le port répété de seaux de 25 kg.", 1],
    ["J'ai relu le document unique et j'ai repéré les risques de mon secteur.", 1],
    ["Je connais le protocole de sécurité pour le chargement et le déchargement des transporteurs.", 1],
    ["Je porte mes EPI et je rappelle les consignes aux intérimaires.", 1],
    ["Mon dossier prévention décrit une situation vécue et un écrit réflexif de plus de 300 mots.", 1],
    ["Je signale les situations dangereuses à mon chef d'équipe et je propose des solutions.", 1],
    ["Je repère les risques, mais je dois encore mieux les hiérarchiser.", 0.5],
    ["Je vérifie que les issues de secours et les extincteurs restent dégagés.", 1],
    ["Je respecte les règles du local de charge des batteries : ventilation, interdiction de fumer, EPI.", 1],
    ["J'ai suivi la formation de sauveteur secouriste du travail.", 1],
  ],
  // Q5 — préparation de commandes
  [
    ["Pour la vague e-commerce, je calcule le nombre d'heures de préparation à partir des lignes et de la productivité, puis l'effectif nécessaire.", 1],
    ["Je propose une préparation par lot avec un chariot multi-bacs pour les petites commandes.", 1],
    ["Je contrôle chaque colis par pesée et par scan avant la fermeture.", 1],
    ["J'ai réorganisé les emplacements de picking selon les ventes pour réduire les déplacements.", 1],
    ["Je suis la productivité en lignes par heure et le taux d'erreur de l'équipe.", 1],
    ["Je réapprovisionne les emplacements de picking avant la vague pour éviter les ruptures.", 1],
    ["J'adapte l'emballage et le calage aux produits fragiles.", 1],
    ["Je réponds aux réclamations des clients en recherchant l'origine de l'erreur dans le WMS.", 1],
    ["Je prépare bien, mais je dois encore apprendre à organiser les vagues.", 0.5],
    ["Je respecte l'heure limite de départ du transporteur en planifiant la préparation à rebours.", 1],
    ["J'utilise le terminal radiofréquence et je sais traiter une rupture en cours de préparation.", 1],
    ["J'ai comparé la préparation par commande et par zone sur un même volume de lignes.", 1],
  ],
  // Q6 — logistique industrielle et supports
  [
    ["Je calcule le nombre de cartes kanban à partir de la consommation, du délai de réapprovisionnement, de la sécurité et de la contenance du bac.", 1],
    ["J'approvisionne la ligne par une tournée interne à heures fixes.", 1],
    ["Je tiens le compte des palettes Europe par transporteur avec des bons d'échange signés.", 1],
    ["Je trie les palettes rendues et je refuse celles qui ne sont pas conformes.", 1],
    ["Je calcule le solde de palettes dû et je le transmets à ma responsable.", 1],
    ["Je prépare des kits de pièces pour un poste de montage.", 1],
    ["Je gère les retours de bacs vides et je les fais nettoyer avant réutilisation.", 1],
    ["Je sais pourquoi le flux tiré limite les stocks sur la ligne.", 1],
    ["Je connais le kanban, mais je dois encore m'entraîner au calcul du nombre de cartes.", 0.5],
    ["J'ai mis en place un tableau des supports en circulation chez chaque client.", 1],
    ["Je signale à l'usine toute rupture d'approvisionnement avant qu'elle n'arrête la ligne.", 1],
    ["J'enregistre les retours de contenants dans le WMS pour garder un stock juste.", 1],
  ],
  // Q7 — tournée et expédition
  [
    ["Je charge le camion dans l'ordre inverse des livraisons et je vérifie la charge utile et le nombre de palettes.", 1],
    ["Je calcule le taux de remplissage et le coût de la tournée à partir des kilomètres et des heures.", 1],
    ["Je vérifie que la tournée respecte les temps de conduite et les pauses du conducteur.", 1],
    ["Je compare les offres de messagerie sur le prix, le délai et le taux de retard.", 1],
    ["Je prépare la lettre de voiture et les étiquettes avant l'enlèvement.", 1],
    ["Je sais qu'à l'international on utilise la lettre de voiture CMR.", 1],
    ["Je suis les expéditions et je traite les litiges avec le transporteur.", 1],
    ["Je connais les principaux Incoterms et leur effet sur le transfert des risques.", 1],
    ["Je sais organiser une tournée, mais le choix d'un transporteur me demande encore l'avis de ma tutrice.", 0.5],
    ["Je fais signer une preuve de livraison électronique à chaque client.", 1],
    ["Je regroupe les expéditions pour remplir les camions et réduire les kilomètres à vide.", 1],
    ["Je vérifie le poids et les dimensions des colis pour éviter les surfacturations.", 1],
  ],
  // Q8 — produits et traçabilité
  [
    ["Je stocke les aérosols dans la cellule dédiée, avec la fiche de données de sécurité et les étiquettes de danger.", 1],
    ["Je contrôle la DDM à la réception et j'applique la règle FEFO.", 1],
    ["Je bloque un lot dans le WMS dès l'alerte et je retrouve ses destinataires grâce aux SSCC.", 1],
    ["Je connais la différence entre la DLC, date limite impérative, et la DDM, date de préférence.", 1],
    ["J'utilise les codes GS1 : GTIN pour le produit, SSCC pour la palette.", 1],
    ["Je sépare les produits incompatibles selon leurs pictogrammes de danger.", 1],
    ["Je prépare la liste des livraisons concernées par un rappel pour le client.", 1],
    ["J'adapte la manutention aux produits fragiles ou lourds.", 1],
    ["Je connais la traçabilité, mais je dois encore apprendre les règles de l'ADR.", 0.5],
    ["J'enregistre les numéros de lot à la réception pour garantir la traçabilité amont.", 1],
    ["Je mets en quarantaine les produits retournés jusqu'à la décision du client.", 1],
    ["J'ai participé à un exercice de rappel de lot chronométré.", 1],
  ],
  // Q9 — RSE et équipe
  [
    ["J'ai proposé un film étirable plus fin : moins de plastique et une économie chiffrée sur l'année.", 1],
    ["Je trie les déchets de l'entrepôt : carton, film, bois, déchets dangereux.", 1],
    ["Je calcule l'effectif nécessaire à partir de la charge de travail et de la productivité.", 1],
    ["Je fais le briefing de début de poste avec les consignes et les priorités.", 1],
    ["J'accueille les intérimaires avec une visite de sécurité et un binôme.", 1],
    ["Je gère les aléas : absence, camion en retard, pic de commandes.", 1],
    ["J'ai présenté une proposition d'amélioration à ma responsable avec les gains attendus.", 1],
    ["Je réutilise les cartons en bon état pour les retours.", 1],
    ["Je sais proposer des améliorations, mais je dois encore prendre confiance pour animer l'équipe.", 0.5],
    ["Je suis les indicateurs de l'équipe et je les affiche chaque semaine.", 1],
    ["J'écoute les remarques de l'équipe pour améliorer les postes de travail.", 1],
    ["J'ai proposé de regrouper des livraisons pour mieux remplir les camions.", 1],
  ],
  // Q10 — engins de manutention
  [
    ["Je possède l'autorisation de conduite de mon employeur, fondée sur mon aptitude médicale et mes CACES R489.", 1],
    ["Je fais la vérification de prise de poste : freins, klaxon, fourches, chaînes, niveau de charge, fuites.", 1],
    ["Je lis la plaque de charge avant chaque levée en hauteur.", 1],
    ["Je circule fourches basses, à vitesse adaptée, et en marche arrière quand la charge masque la vue.", 1],
    ["En fin de poste, je gare le chariot, fourches au sol, et je le mets en charge dans le local prévu.", 1],
    ["Je signale toute anomalie et je n'utilise pas un chariot défectueux.", 1],
    ["Je connais les catégories 1B, 3 et 5 de la R489 et je me prépare au QCM de 100 questions.", 1],
    ["Je respecte les règles de gerbage en rack et je vérifie la stabilité de la palette.", 1],
    ["Je conduis correctement, mais je dois encore réviser les questions sur la stabilité.", 0.5],
    ["Je porte la ceinture et je ne transporte jamais de passager.", 1],
    ["Je sais que les chariots font l'objet de vérifications générales périodiques tous les 6 mois.", 1],
    ["Je refuse une charge supérieure à la capacité indiquée pour la hauteur demandée.", 1],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début (choisis pour étaler les notes). */
const SEL_DEBUT = [19, 34, 51, 34, 44, 29, 50, 1, 15, 48];

export function getMDL40687AutoAnswers(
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
 * 8 apprentis consécutifs (rang dans la session, sinon empreinte du nom).
 */
const NOTES_DEBUT_SUR_20 = [10, 7, 12, 8, 5, 11, 6, 9];
export function mdl40687NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function mdl40687BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((mdl40687NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/**
 * Réponses au QCM de positionnement de début : exactement le nombre de bonnes réponses de
 * `mdl40687BonnesQcmDebut`, les autres sur une option fausse (déterministe).
 */
export function mdl40687ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = mdl40687BonnesQcmDebut(n, idx, nom, prenom);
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
 * Notes des exercices, différentes d'un apprenti à l'autre pour un même exercice :
 * QCM sur 10 (5 à 10), mise en situation sur 5 (2,5 à 5).
 */
const NOTES_QCM_SUR_10 = [8, 6, 9, 7, 10, 5];
const NOTES_EXERCICE_SUR_5 = [4, 3, 4.5, 3.5, 5, 2.5];
export function mdl40687NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — un projet cohérent par apprenti : besoin principal (analyse des besoins),
// objectif et projet (partie apprenti), attentes, missions et contribution (partie entreprise).
// Public : apprentis de 16 à 29 ans en contrat d'apprentissage dans une entreprise ayant une activité
// logistique ; financement par l'OPCO de l'employeur (NPEC du RNCP40687).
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
    besoin: "Acquérir une méthode de réception fiable pour contrôler les livraisons et rédiger des réserves valables auprès des transporteurs.",
    objectif: "Je veux obtenir le bac pro Métiers de la logistique et devenir réceptionnaire autonome sur les quais.",
    projet: "Il me permettra d'être embauché{e} comme agent logisticien puis de devenir chef{fe} de quai.",
    attentes: "L'entreprise attend que {le_sal} contrôle les arrivages, signale les anomalies et saisisse les réceptions sans erreur.",
    missions: "Préparation des rendez-vous transporteurs, contrôle quantitatif et qualitatif des livraisons, saisie des réceptions dans le WMS.",
    contribution: "La formation doit réduire les litiges non indemnisés avec les transporteurs sur une plateforme multi-clients.",
  },
  {
    besoin: "Maîtriser la gestion des stocks : adressage, inventaires tournants, analyse des écarts et réapprovisionnement.",
    objectif: "Je veux devenir gestionnaire de stocks après mon bac pro.",
    projet: "Il m'ouvrira un poste de gestionnaire de stocks ou d'approvisionneu{r} dans l'industrie.",
    attentes: "L'entreprise attend un suivi rigoureux des inventaires tournants et une explication de chaque écart.",
    missions: "Inventaires tournants, mise à jour des emplacements, suivi des stocks de sécurité et des produits dormants.",
    contribution: "Elle doit fiabiliser le stock d'un magasin central de pièces détachées et limiter les ruptures.",
  },
  {
    besoin: "Obtenir les CACES R489 des catégories 1B, 3 et 5 et conduire les chariots en toute sécurité.",
    objectif: "Je veux devenir magasini{er} cariste qualifié{e} et être polyvalent{e} sur tous les engins du site.",
    projet: "Il me permettra de tenir un poste de cariste en rack de grande hauteur.",
    attentes: "L'entreprise attend que {le_sal} conduise en sécurité, respecte les plaques de charge et réalise les vérifications de prise de poste.",
    missions: "Mise en stock en hauteur au chariot à mât rétractable, déchargement des camions au chariot frontal, gerbage.",
    contribution: "La formation doit compléter l'équipe de caristes d'un entrepôt qui stocke en racks de 7 niveaux.",
  },
  {
    besoin: "Optimiser la préparation de commandes e-commerce : méthode, productivité, contrôle qualité et emballage.",
    objectif: "Je veux devenir chef{fe} d'équipe préparation dans un entrepôt e-commerce.",
    projet: "Il m'aidera à évoluer vers l'encadrement d'une équipe de préparateurs.",
    attentes: "L'entreprise attend une préparation sans erreur et le respect des heures limites de départ des transporteurs.",
    missions: "Préparation des vagues de commandes, contrôle par pesée, emballage, gestion des ruptures en cours de préparation.",
    contribution: "Elle doit réduire le taux d'erreur de préparation d'un site qui expédie plusieurs milliers de colis par jour.",
  },
  {
    besoin: "Comprendre l'approvisionnement des lignes de production en flux tendu et la gestion des contenants.",
    objectif: "Je veux travailler en logistique industrielle, au plus près des lignes de montage.",
    projet: "Il me permettra de devenir agent d'approvisionnement bord de ligne puis approvisionneu{r}.",
    attentes: "L'entreprise attend que {le_sal} approvisionne les postes sans rupture et gère les retours de bacs vides.",
    missions: "Tournées internes d'approvisionnement, gestion des cartes kanban, préparation de kits, retours de contenants.",
    contribution: "La formation doit sécuriser l'approvisionnement de deux lignes d'assemblage d'un équipementier.",
  },
  {
    besoin: "Savoir organiser une tournée de livraison et confier les expéditions à des transporteurs au meilleur rapport qualité-prix.",
    objectif: "Je veux devenir responsable des expéditions d'un dépôt de distribution.",
    projet: "Il m'ouvrira un poste d'agent d'exploitation ou de chef{fe} de quai expédition.",
    attentes: "L'entreprise attend des chargements conformes, des documents de transport complets et un suivi des litiges.",
    missions: "Plans de chargement, préparation des lettres de voiture, réservation des enlèvements, suivi des livraisons.",
    contribution: "Elle doit améliorer le taux de remplissage des camions et le respect des créneaux de livraison.",
  },
  {
    besoin: "Connaître les règles de stockage des produits dangereux et des produits alimentaires, et maîtriser la traçabilité des lots.",
    objectif: "Je veux devenir agent qualité en logistique.",
    projet: "Il m'aidera à évoluer vers un poste de référent{e} qualité et traçabilité.",
    attentes: "L'entreprise attend que {le_sal} respecte les règles de stockage, enregistre les lots et sache bloquer un lot rappelé.",
    missions: "Contrôle des dates et des lots à la réception, suivi de la cellule produits dangereux, exercices de rappel.",
    contribution: "La formation doit fiabiliser la traçabilité d'un entrepôt qui stocke des produits d'épicerie et d'hygiène.",
  },
  {
    besoin: "Apprendre à coordonner une petite équipe : planning, consignes, gestion des aléas et accueil des intérimaires.",
    objectif: "Je veux devenir chef{fe} d'équipe logistique dans les deux ans suivant mon diplôme.",
    projet: "Il me permettra d'encadrer une équipe de 4 à 10 personnes.",
    attentes: "L'entreprise attend que {le_sal} remplace ponctuellement le chef d'équipe pour les briefings et l'organisation des tâches.",
    missions: "Briefing de prise de poste, répartition des tâches, accueil sécurité des intérimaires, suivi des indicateurs d'équipe.",
    contribution: "Elle doit préparer la relève des chefs d'équipe d'un prestataire logistique en croissance.",
  },
  {
    besoin: "Proposer des améliorations chiffrées de l'activité dans une démarche RSE : emballages, déchets, énergie, transport.",
    objectif: "Je veux contribuer à rendre la logistique plus responsable et poursuivre en BTS Gestion des transports et logistique associée.",
    projet: "Il m'ouvrira l'accès au BTS en alternance.",
    attentes: "L'entreprise attend des propositions concrètes et chiffrées pour réduire les déchets et le film plastique.",
    missions: "Suivi des déchets et du tri, mesure de la consommation de film, propositions d'amélioration.",
    contribution: "La formation doit soutenir la démarche environnementale du site et ses engagements auprès des clients.",
  },
  {
    besoin: "Acquérir les bases de la prévention des risques en entrepôt et constituer mon dossier prévention pour l'épreuve E31.",
    objectif: "Je veux travailler en sécurité et devenir relais sécurité de mon équipe.",
    projet: "Il m'aidera à évoluer vers un poste d'animat{/rice} sécurité en logistique.",
    attentes: "L'entreprise attend le respect strict des règles de circulation et des EPI et la remontée des situations dangereuses.",
    missions: "Participation aux visites de sécurité, mise à jour du marquage au sol, accueil sécurité des nouveaux arrivants.",
    contribution: "Elle doit faire baisser le nombre de presque-accidents entre chariots et piétons.",
  },
  {
    besoin: "Gérer les retours : retours clients e-commerce, retours de palettes et de contenants, tri et remise en stock.",
    objectif: "Je veux me spécialiser dans la logistique des retours.",
    projet: "Il me permettra de devenir responsable d'une petite cellule retours.",
    attentes: "L'entreprise attend un traitement des retours sous 48 heures et un compte de palettes à jour.",
    missions: "Contrôle des colis retournés, décision de remise en stock ou de destruction, gestion du parc de palettes.",
    contribution: "La formation doit réduire les délais de remboursement des clients et les pertes de palettes.",
  },
  {
    besoin: "Utiliser les outils numériques de l'entrepôt : WMS, terminaux radiofréquence, tableur pour les indicateurs.",
    objectif: "Je veux être à l'aise avec les outils numériques et les automatismes de la logistique.",
    projet: "Il m'aidera à devenir super-utilisat{/rice} du WMS de mon site.",
    attentes: "L'entreprise attend que {le_sal} utilise correctement le WMS et produise les indicateurs hebdomadaires.",
    missions: "Saisies WMS, éditions des listes de préparation, tableau des indicateurs de productivité et d'erreurs.",
    contribution: "Elle doit accompagner le déploiement d'un nouveau WMS et de terminaux à commande vocale.",
  },
];

/** Profil de l'apprenti : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilMDL40687(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

const remplirProfil = (txt: string, fem: boolean) =>
  accorder(
    txt
      .replace(/\{le_sal\}/g, fem ? "l'apprentie" : "l'apprenti"),
    fem,
  );

export function getMDL40687Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return remplirProfil(profilMDL40687(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production écrite de l'apprenti (fil rouge ALPIDIS LOGISTIQUE)
// Indices : 0 diagnostic, 1 BC01 réception, 2 BC01 stocks, 3 BC01 prévention, 4 BC02 préparation,
//           5 BC02 logistique industrielle et supports, 6 BC02 tournée et expédition,
//           7 BC03 produits et traçabilité, 8 BC03 RSE et équipe, 9 BC04 engins ; 8 productions par banque.
// La k-ième production de chaque banque suit le même terrain (entreprise d'accueil fictive) :
//   0 prestataire logistique multi-clients, Saint-Priest (180 salariés) · 1 plateforme alimentaire, Corbas (250)
//   2 magasin central de pièces automobiles, Vénissieux (120) · 3 entrepôt e-commerce textile, Meyzieu (140)
//   4 négoce de matériaux, Villeurbanne (60) · 5 magasin central d'un hôpital, Lyon
//   6 messagerie, Chaponnay (90) · 7 distributeur de produits d'hygiène, Genas (75)
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Diagnostic de départ
  [
    "Après une seconde professionnelle Métiers de la logistique, je suis apprenti{e} chez un prestataire logistique multi-clients à Saint-Priest (180 salariés, 40 000 emplacements palettes, WMS et terminaux RF). On m'a confié la réception des colis et l'étiquetage. Autoévaluation : BC01 2/4, BC02 2/4, BC03 1/4, BC04 1/4. Forces : rapidité, aisance avec le terminal. Vigilance : réserves au transporteur, écrits, conduite des chariots. Objectifs : réceptionner seul{e} d'ici trois mois, obtenir mes CACES 1B, 3 et 5, commencer mon livret de compétences pour l'E31.",
    "Titulaire d'un CAP Opérateur/opératrice logistique, je suis apprenti{e} sur une plateforme alimentaire à Corbas (250 salariés, produits secs et frais, préparation pour des supermarchés). Je prépare les commandes au transpalette électrique. Autoévaluation : BC01 2/4, BC02 3/4, BC03 1/4, BC04 2/4. Forces : préparation, connaissance des produits. Vigilance : dates (DLC, DDM), traçabilité, calculs de stock. Objectifs : maîtriser la règle FEFO, réussir l'E22, devenir chef{fe} d'équipe préparation.",
    "Je suis apprenti{e} au magasin central d'un distributeur de pièces automobiles à Vénissieux (120 salariés, 18 000 références, livraisons de garages deux fois par jour). Je sors d'une seconde générale. Je fais du rangement et des inventaires tournants. Autoévaluation : BC01 2/4, BC02 1/4, BC03 1/4, BC04 1/4. Forces : rigueur, goût des chiffres. Vigilance : sécurité, vocabulaire du métier. Objectifs : comprendre l'adressage et les écarts d'inventaire, réussir le QCM R489, construire mon dossier prévention.",
    "Après un bac pro commerce non terminé, je suis apprenti{e} dans un entrepôt e-commerce de prêt-à-porter à Meyzieu (140 salariés, robots mobiles qui apportent les étagères aux préparateurs). Je travaille au poste de préparation et aux retours clients. Autoévaluation : BC01 1/4, BC02 2/4, BC03 2/4, BC04 1/4. Forces : outils numériques, emballage. Vigilance : réception, gestion des stocks. Objectifs : comprendre tout le processus, de la réception à l'expédition, et améliorer le traitement des retours.",
    "Je suis apprenti{e} chez un négociant en matériaux de construction à Villeurbanne (60 salariés, cour de stockage, chariots frontaux, camions grue). J'ai un CAP Maçon et je me réoriente. Je prépare les commandes des artisans et je charge les camions. Autoévaluation : BC01 2/4, BC02 2/4, BC03 1/4, BC04 2/4. Forces : produits lourds, conduite. Vigilance : écrits, informatique. Objectifs : obtenir le CACES 3, organiser les tournées, réussir l'E21.",
    "Je suis apprenti{e} au magasin central d'un hôpital à Lyon (fournitures hôtelières et dispositifs non stériles, livraisons des services en chariots). J'ai un bac pro ASSP. Je prépare les dotations des services. Autoévaluation : BC01 2/4, BC02 2/4, BC03 2/4, BC04 1/4. Forces : sens du service, rigueur sur les dates. Vigilance : conduite d'engins, calculs. Objectifs : maîtriser la gestion des stocks et des lots, réussir les CACES, découvrir la logistique hospitalière.",
    "Je suis apprenti{e} dans une agence de messagerie à Chaponnay (90 salariés, tri de colis la nuit, 30 tournées le matin). Je sors d'une seconde professionnelle. Je travaille au quai de tri et je charge les véhicules. Autoévaluation : BC01 1/4, BC02 2/4, BC03 1/4, BC04 1/4. Forces : rapidité, travail en équipe. Vigilance : stockage, prévention des TMS. Objectifs : organiser les tournées, comprendre les documents de transport, préparer l'E22.",
    "Je suis apprenti{e} chez un distributeur de produits d'hygiène à Genas (75 salariés, aérosols et produits d'entretien, livraisons à des collectivités). J'ai un CAP Employé de commerce multi-spécialités. Je fais la mise en stock et le contrôle des retours. Autoévaluation : BC01 2/4, BC02 1/4, BC03 2/4, BC04 1/4. Forces : attention aux étiquettes. Vigilance : réglementation des produits dangereux, tableur. Objectifs : maîtriser le stockage des produits dangereux, réussir mes CACES, devenir agent qualité.",
  ],
  // 1 — BC01 : réception du camion BRICO-ALPES
  [
    "Préparation : rendez-vous vérifié à 7 h 30, quai 4 libéré, avis d'expédition imprimé, chariot frontal et transpalette disponibles. Arrivée à 8 h, retard noté. Contrôle : 25 palettes présentes sur 26 annoncées ; palette 18 au film déchiré avec 4 cartons écrasés ; palette de peinture à l'étiquette SSCC illisible. Réserves écrites sur la lettre de voiture : « 1 palette manquante sur 26 annoncées ; palette n° 18 film déchiré, 4 cartons écrasés réf. BA-PT250 », signées par le conducteur. Confirmation par lettre recommandée dans les 3 jours. Réception partielle dans le WMS, cartons écrasés en quarantaine, SSCC ressaisi après contrôle du contenu, mail au client avec photos.",
    "J'ai d'abord vérifié la lettre de voiture et compté les palettes : 25 au lieu de 26. J'ai fait les réserves en présence du conducteur, en précisant la palette manquante et les 4 cartons écrasés, avec photos datées. J'ai refusé d'écrire « sous réserve de déballage », qui ne vaut rien. Le courrier recommandé au transporteur est parti le lendemain. Dans le WMS, réception de 25 palettes, 4 cartons en emplacement de litige. Dans mon entreprise de Corbas, la même procédure s'applique avec en plus un contrôle de température.",
    "Ma check-list : 1) rendez-vous et quai ; 2) scellés et documents ; 3) comptage des palettes ; 4) état des emballages ; 5) réserves ; 6) saisie et rangement. Anomalies : palette manquante, avarie sur 4 cartons, étiquette illisible. Réserves précises signées, confirmation sous 3 jours (article L133-3 du Code de commerce). Message à BRICO-ALPES : écart et avarie, photos, numéro de litige, produits isolés en attente de sa décision. À Vénissieux, nous recevons surtout des colis, mais les réserves se rédigent de la même façon.",
    "J'ai organisé la réception comme un chantier : moyens, documents, sécurité (cales, éclairage du camion, gilet). Contrôle quantitatif par scan des SSCC : 25 lus, 1 illisible contrôlé à la main. Contrôle qualitatif : 4 cartons écrasés. Réserves détaillées et signées ; lettre recommandée au transporteur ; quarantaine ; mail au client. J'ai oublié au départ de noter l'heure d'arrivée réelle, ma correction l'ajoute pour la facturation de l'attente.",
    "Réception d'un camion de matériaux dans mon entreprise de Villeurbanne et du camion BRICO-ALPES de l'exercice : même méthode. Avant : rendez-vous, quai, chariot vérifié. Pendant : comptage, état, étiquettes. Après : réserves motivées sur la lettre de voiture, confirmation dans les 3 jours hors jours fériés, saisie partielle, isolement des produits abîmés et information du client. J'ai rappelé que le conducteur doit rester dans la zone d'attente prévue par le protocole de sécurité.",
    "J'ai rédigé les réserves au présent et avec des chiffres : « 25 palettes reçues sur 26, palette n° 18 : film déchiré, 4 cartons écrasés, contenu à vérifier ». Le conducteur a signé. J'ai mis les 4 cartons en quarantaine et ressaisi l'étiquette SSCC illisible après vérification du contenu. À l'hôpital, nous recevons des palettes de fournitures : je vais appliquer la même rigueur sur les réserves.",
    "Méthode : préparer, contrôler, réserver, confirmer, enregistrer, informer. Points clés : réserves écrites sur la lettre de voiture et pas sur une feuille à part ; confirmation recommandée sous 3 jours ; photos ; quarantaine ; réception partielle. J'ai calculé le retard du transporteur (30 minutes) pour l'indicateur de ponctualité. Dans mon agence de messagerie, je fais déjà le contrôle des scellés des semi-remorques.",
    "Mon compte rendu de réception : rendez-vous 7 h 30, arrivée 8 h ; 25 palettes sur 26 ; avarie palette 18 (4 cartons) ; SSCC illisible palette de peinture. Actions : réserves signées, recommandé envoyé, WMS mis à jour, produits isolés, client prévenu. Pour la peinture, j'ai aussi vérifié que l'emballage ne fuyait pas, car certaines peintures sont inflammables, comme les aérosols que nous stockons à Genas.",
  ],
  // 2 — BC01 : mise en stock et suivi des stocks
  [
    "Fiche de stock au CMUP : stock initial 240 × 42 € = 10 080 € ; sortie du 6 mars 120 × 42 € ; stock 120 (5 040 €) ; entrée du 10 mars 360 × 45 € = 16 200 € ; stock 480 pour 21 240 €, CMUP 44,25 € ; sortie du 18 mars 300 × 44,25 € = 13 275 € ; stock théorique 180 pour 7 965 €. Inventaire : 176 comptés, écart − 4 (− 177 €, 2,2 %). Stock de sécurité 75, point de commande 225 : commande à déclencher. Rotation 420 / 208 ≈ 2 ; couverture ≈ 7 jours.",
    "J'ai d'abord recalculé le coût moyen après l'entrée du 10 mars : 21 240 / 480 = 44,25 €. La sortie du 18 mars vaut donc 13 275 €. Écart d'inventaire de 4 perceuses : causes possibles, erreur de préparation, casse non déclarée ou vol ; recomptage, contrôle des dernières préparations. Point de commande = 25 × 6 + 75 = 225 : le stock de 176 est en dessous, je propose de commander aujourd'hui. À Corbas, le WMS calcule ces seuils, mais je sais maintenant les vérifier.",
    "Mes résultats : CMUP 44,25 € ; stock final théorique 180 unités pour 7 965 € ; écart − 4 unités, soit − 177 € ; stock de sécurité 3 jours × 25 = 75 ; point de commande 225 ; stock moyen (240 + 176) / 2 = 208 ; rotation mensuelle 2 ; couverture 176 / 25 ≈ 7 jours ouvrés. Implantation : la perceuse est un article A, je la place au niveau 0 près de la zone de préparation. À Vénissieux, j'applique le même raisonnement aux références de freinage.",
    "J'ai construit la fiche de stock sur tableur avec les colonnes date, entrée, sortie, stock, CMUP et valeur. Une erreur au départ : j'avais valorisé la sortie du 18 mars à 45 € ; corrigé à 44,25 €. Inventaire tournant : écart de 4 unités, 2,2 % du stock théorique, au-dessus de la tolérance de 1 % du client : analyse obligatoire. Proposition : recomptage contradictoire et contrôle des emplacements voisins.",
    "Calculs justes : valeur du stock théorique 7 965 € ; écart − 177 €. Le stock de 176 est sous le point de commande de 225 ; avec une consommation de 25 par jour, il reste environ 7 jours, le délai fournisseur étant de 6 jours : il faut commander tout de suite. Chez mon négociant de matériaux, l'inventaire tournant porte sur les sacs de ciment, avec le même calcul de point de commande.",
    "Mise en stock : adressage dynamique proposé par le WMS, contrôle de la plaque de charge du rack, scan de l'emplacement. Suivi : fiche CMUP, inventaire, écart expliqué, seuils. J'ai ajouté une remarque : un écart récurrent sur un article de valeur justifie un emplacement sécurisé. Au magasin de l'hôpital, nous faisons des inventaires tournants chaque semaine sur les produits les plus consommés.",
    "J'ai calculé le stock de sécurité (75), le point de commande (225) et la quantité économique avec la formule de Wilson pour comparer avec la commande habituelle. Rotation ≈ 2 par mois, couverture ≈ 7 jours. L'écart d'inventaire de − 4 a été saisi après validation de la cheffe d'équipe. Dans mon agence de messagerie, il y a peu de stock, mais je fais l'inventaire des fournitures d'emballage.",
    "Ma fiche de stock et mes indicateurs sont justes. J'ai présenté l'écart d'inventaire avec sa valeur et ses causes probables, puis proposé une commande immédiate. À Genas, les produits ont des dates : je respecte la règle FEFO et je contrôle les écarts par numéro de lot.",
  ],
  // 3 — BC01 : prévention des risques
  [
    "Dangers repérés : croisement des piétons et des chariots devant le bureau de quai ; palettes en bout d'allée qui masquent la visibilité ; port répété de seaux de 25 kg. Évaluation : collision G4 × F3 = 12, priorité 1 ; TMS G3 × F4 = 12, priorité 1 ; chute d'objet G3 × F2 = 6. Mesures : cheminement piéton protégé par barrières, passage piéton au sol, miroir, interdiction de stocker en bout d'allée, table élévatrice pour les seaux. EPI en complément. Mon écrit réflexif porte sur le passage piéton que nous avons créé à Saint-Priest.",
    "J'ai suivi les principes généraux de prévention : éviter le risque (déplacer l'entrée du bureau de quai), le combattre à la source (dégager les bouts d'allée), adapter le travail à l'homme (poste à hauteur pour les seaux), protéger collectivement (barrières, marquage) avant individuellement (gilet, chaussures). Le document unique doit être mis à jour. À Corbas, le risque principal est le froid dans les chambres froides.",
    "Tableau danger, situation, dommage : chariot en mouvement, piéton qui traverse, écrasement ; charge lourde, port répété, lombalgie ; palette mal filmée en hauteur, chute de colis, blessure à la tête. Mesures classées : suppression, protection collective, organisation, formation, EPI. Mon dossier prévention présente un presque-accident de mon magasin de Vénissieux, avec l'analyse et le protocole amélioré.",
    "Je propose une séparation physique des flux, un plan de circulation affiché, une règle de priorité et un rappel au briefing. Pour les seaux, une aide à la manutention et une rotation des postes. J'ai cité la limite de port de charges et la norme qui recommande 25 kg. Dans l'entrepôt e-commerce de Meyzieu, les robots ont réduit les déplacements à pied, mais les gestes répétitifs restent un risque.",
    "Évaluation gravité × fréquence sur 4 niveaux, puis plan d'actions avec responsable et délai. J'ai rappelé le protocole de sécurité avec les transporteurs pour le chargement et le déchargement. Dans la cour de matériaux de Villeurbanne, la circulation des camions grue et des chariots est le danger principal : j'en ai fait le sujet de mon dossier prévention.",
    "Mon analyse insiste sur les TMS : port des seaux, torsions, gestes répétés. Mesures : table élévatrice, réduction du poids unitaire avec le client, formation gestes et postures, échauffement en début de poste. Pour la circulation, barrières et miroirs. Au magasin de l'hôpital, je pousse des chariots lourds dans les couloirs : j'ai proposé des chariots motorisés.",
    "J'ai traité la situation comme dans l'épreuve : description (plus de 300 mots), dangers et risques, mesures, puis écrit réflexif sur un protocole amélioré. J'ai ajouté le risque incendie lié aux palettes de peinture. Dans mon agence de messagerie, le risque principal est la coactivité sur le quai de tri la nuit.",
    "Mesures retenues : allée piétonne protégée, interdiction de stocker en bout d'allée, aide à la manutention, consignes dans l'accueil sécurité. J'ai également rappelé les règles du local de charge des batteries. À Genas, la cellule des aérosols impose des règles supplémentaires : pas de source d'ignition, rétention, consignes affichées.",
  ],
  // 4 — BC02 : préparation de commandes
  [
    "Charge : 1 150 lignes ÷ 95 lignes/h = 12,1 heures de préparation ; avec 6 préparateurs, environ 2 h 01, soit une fin vers 11 h 21 avec la pause de 20 minutes : l'heure limite de 15 h est tenue. Préparation par lot avec put-to-light : 95 × 1,25 = 118,75 lignes/h, soit 9,7 heures et 1 h 37 avec 6 préparateurs. Taux d'erreur : 9 ÷ 1 150 = 0,78 %. Contrôle par pesée et scan, calage adapté. Réponse au client : excuses, renvoi immédiat, cause identifiée.",
    "J'ai comparé la préparation par commande et par lot. Par lot, les petites commandes de 2 ou 3 lignes sont regroupées sur un chariot multi-bacs : moins de déplacements, productivité + 25 %. Erreurs : 0,78 %, au-dessus de l'objectif de 0,5 % : je propose un contrôle par pesée systématique. Sur la plateforme de Corbas, nous préparons par vague selon les heures de départ des camions.",
    "Mes calculs : 12,1 heures de travail pour la vague ; avec 6 personnes, 2 heures environ. J'ai aussi proposé de réimplanter les 50 références les plus demandées près de la zone d'emballage (analyse ABC), ce qui raccourcit le parcours. Réclamation : je retrouve la commande dans le WMS, je vérifie l'emplacement et le préparateur, je propose un renvoi.",
    "À Meyzieu, les robots apportent les étagères au préparateur : c'est le principe « produit vers homme ». Pour CAPSANTÉ, j'ai proposé un lot avec put-to-light. Calculs : 12,1 h en méthode actuelle, 9,7 h avec la nouvelle méthode, gain de 2,4 heures de travail par vague. Contrôle qualité : pesée, scan, photo du colis pour les réclamations.",
    "J'ai organisé la vague à rebours depuis l'heure de départ du transporteur : enlèvement 15 h, fin de l'emballage 14 h 30, préparation terminée au plus tard à 14 h. Avec 6 préparateurs, la vague est finie bien avant. Taux d'erreur 0,78 %. Chez mon négociant, les commandes sont des produits lourds : la préparation se fait au chariot, avec une attention particulière au calage.",
    "Points de ma copie : méthode choisie et justifiée, calcul du temps et de l'effectif, indicateurs (productivité, taux d'erreur), contrôles et emballage, réponse écrite au client. J'ai oublié au début la pause dans le calcul de l'heure de fin ; corrigé. Au magasin de l'hôpital, la préparation des dotations des services suit un parcours fixe.",
    "J'ai proposé la commande vocale pour garder les mains libres et les yeux sur les produits. Calculs : 12,1 heures ; 2 h 01 à 6 ; taux d'erreur 0,78 %. Dans mon agence de messagerie, nous ne préparons pas de commandes, mais le tri des colis demande la même rigueur de contrôle par scan.",
    "Vague bien dimensionnée, erreurs analysées : 6 erreurs de quantité, 3 erreurs de référence. Proposition : séparer les références qui se ressemblent dans la zone de picking et contrôler par pesée. À Genas, je prépare des commandes de produits d'entretien avec des pictogrammes de danger : je vérifie l'emballage des produits liquides.",
  ],
  // 5 — BC02 : logistique industrielle et retours de supports
  [
    "Kanban : 1 200 pièces par jour sur 8 h, soit 150 pièces par heure ; (150 × (4 + 1)) ÷ 50 = 15 cartes. Tournées internes : 24 bacs par jour, 3 tournées de 8 bacs. Palettes : 140 Europe expédiées, 118 rendues dont 9 refusées, 109 acceptées ; solde dû 31 palettes, soit 310 € à la valeur convenue de 10 €. Bon d'échange signé, compte transporteur mis à jour.",
    "J'ai expliqué le flux tiré : la carte kanban revient quand le bac est vide et déclenche le réapprovisionnement. Calcul : 15 cartes. Pour les palettes, j'ai trié les 118 rendues : 9 cassées ou non conformes, refusées et notées sur le bon d'échange. Solde de 31 palettes à réclamer. Sur la plateforme de Corbas, nous gérons aussi des bacs plastiques consignés.",
    "Mon magasin de pièces approvisionne déjà des garages, pas une ligne de production ; l'exercice m'a fait découvrir le bord de ligne. Résultats : 15 cartes, 3 tournées de 8 bacs, solde de 31 palettes valorisé 310 €. J'ai proposé un tableau des supports par transporteur mis à jour chaque jour.",
    "Calculs justes ; j'ai ajouté le kitting : préparer en magasin un kit de toutes les pièces d'un poste, pour éviter les erreurs de montage. Retours : contrôle des palettes selon les critères de l'EPAL (planches, dés, marquage), tri, refus motivé. À Meyzieu, les retours sont surtout des colis de clients e-commerce, contrôlés article par article.",
    "J'ai calculé 15 cartes kanban et proposé un milk run à heures fixes. Pour les palettes, le solde est de 31 ; sans bon d'échange signé, l'entreprise perd ses palettes. Chez mon négociant de matériaux, les palettes consignées sont facturées aux artisans et remboursées au retour : même logique de compte.",
    "Ma copie présente le calcul du nombre de cartes, la tournée interne et la gestion des contenants vides : retour, nettoyage, remise en circulation. Palettes : 31 dues. Au magasin de l'hôpital, les armoires de dotation des services fonctionnent comme un double bac : quand un bac est vide, il est réapprovisionné.",
    "J'ai comparé flux poussé et flux tiré. Résultats : 15 cartes, 24 bacs par jour, solde de 31 palettes. Proposition : compter les palettes à chaque enlèvement en présence du conducteur. Dans mon agence de messagerie, les rolls de tri sont comptés chaque matin.",
    "Calculs : 150 pièces par heure, 15 cartes ; 109 palettes acceptées, 31 dues, 310 €. J'ai signalé qu'une palette cassée ne doit pas être réexpédiée pour des raisons de sécurité. À Genas, les retours de produits dangereux abîmés suivent une procédure spéciale avec rétention.",
  ],
  // 6 — BC02 : tournée et expédition
  [
    "Tournée : départ Saint-Quentin-Fallavier, Villefontaine (3 palettes), Bourgoin-Jallieu (5), Voiron (4), Vienne (4), retour ; 16 palettes sur 18, taux de remplissage 88,9 % ; 7,2 t, sous la charge utile. Chargement inverse : Vienne au fond, Villefontaine à l'arrière. 197 km à 60 km/h ≈ 3 h 17 de conduite, 4 déchargements de 30 min, total ≈ 5 h 15. Coût : 197 × 1,10 = 216,70 € + 5,25 × 35 = 183,75 €, soit 400,45 €. Messager retenu pour CAPSANTÉ : offre B (672 €), moins chère que A (744 €) et plus fiable que C.",
    "J'ai d'abord vérifié la capacité : 16 palettes sur 18 et 7,2 tonnes. Ordre de chargement inverse de l'ordre de livraison. Temps de conduite inférieur à 4 h 30, pas de pause obligatoire liée à la conduite, mais la durée de travail est contrôlée. Coût de la tournée 400,45 €. Expédition CAPSANTÉ : A = 120 × 6,20 = 744 € ; B = 180 + 120 × 4,10 = 672 € ; C a le prix le plus bas mais 6 % de retards : je retiens B. À Corbas, les tournées sont planifiées par un logiciel.",
    "Mes calculs : taux de remplissage 88,9 %, durée 5 h 15, coût 400,45 €. Documents : lettre de voiture, bons de livraison par magasin, preuve de livraison signée. Pour l'expédition, comparaison prix-délai-qualité, étiquetage des 120 colis, lettre de voiture du messager. Je livre des garages à Vénissieux avec des utilitaires : même principe d'ordre de tournée.",
    "Tournée et chargement bien organisés. J'ai ajouté le plan de chargement dessiné en tableau, avec la répartition des charges pour la stabilité. Messagerie : B retenu (672 €, 2 % de retard). À Meyzieu, les colis e-commerce partent avec trois transporteurs selon la destination et le service choisi par le client.",
    "J'ai organisé la tournée en tenant compte des créneaux des magasins. Les camions de mon négociant livrent les chantiers avec une grue : l'ordre de livraison dépend aussi des horaires d'ouverture. Coût de la tournée 400,45 € ; expédition par l'offre B. J'ai rappelé l'intérêt de déclarer la valeur pour les colis de forte valeur.",
    "Ma copie présente la tournée, le calcul du coût et le choix du transporteur. Erreur corrigée : j'avais d'abord chargé les palettes dans l'ordre des livraisons. Au magasin de l'hôpital, les livraisons des services se font par tournées de chariots avec des horaires fixes.",
    "Dans mon agence de messagerie, j'ai l'habitude du chargement inverse et des preuves de livraison électroniques. Calculs : 88,9 %, 5 h 15, 400,45 € ; offre B à 672 €. J'ai aussi rappelé les règles des temps de conduite et de pause des conducteurs.",
    "Tournée complète, coût juste, choix argumenté. J'ai ajouté que pour un envoi à l'étranger il faudrait une lettre de voiture CMR et préciser l'Incoterm. À Genas, les livraisons aux collectivités demandent un rendez-vous et un bon de livraison signé.",
  ],
  // 7 — BC03 : produits dangereux et traçabilité
  [
    "Rappel du lot L26-1108 : blocage immédiat dans le WMS des 32 cartons restants (dont 6 en picking), affichage « lot bloqué » sur les emplacements. Traçabilité aval : 52 cartons expédiés vers 7 magasins, retrouvés par les SSCC et les bons de livraison. Liste transmise à GOURMETS DU RHÔNE, qui gère le rappel et la publication sur RappelConso. Aérosols CAPSANTÉ : stockage dans la cellule fermée, FDS consultée, étiquettes de danger vérifiées, séparation des produits incompatibles.",
    "J'ai appliqué la procédure en 5 étapes : bloquer, tracer, informer, récupérer, clôturer. 84 cartons reçus le 15 novembre, 52 expédiés, 32 en stock. Pour les aérosols, je n'ai pas cité de seuil ICPE : je me suis appuyé{e} sur les consignes du site et la fiche de données de sécurité. À Corbas, nous faisons un exercice de rappel deux fois par an.",
    "Traçabilité amont : numéro de lot saisi à la réception ; aval : SSCC des palettes expédiées. J'ai retrouvé les 7 magasins livrés et le nombre de cartons par magasin. Pour les aérosols, stockage séparé, à l'abri de la chaleur. Dans mon magasin de pièces, la traçabilité se fait par numéro de série pour certaines pièces de sécurité.",
    "Mon rapport : lot bloqué en 10 minutes, liste aval complète, information du client avec l'heure. Les retours des magasins sont stockés en zone de quarantaine identifiée. À Meyzieu, les rappels sont rares ; nous avons surtout des retours de clients, contrôlés avant remise en stock.",
    "J'ai expliqué la différence DLC / DDM : les produits de GOURMETS DU RHÔNE ont une DDM. Pour le rappel, la date n'est pas le critère : c'est le numéro de lot. Aérosols : classe 2 de l'ADR, pictogrammes, cellule dédiée. Chez mon négociant, certains produits (colles, solvants) ont aussi des FDS que j'ai appris à lire.",
    "Procédure de rappel suivie, liste des destinataires exacte. J'ai proposé un exercice de rappel chronométré chaque trimestre. Au magasin de l'hôpital, les lots de certains produits sont enregistrés pour pouvoir les retirer rapidement.",
    "Bloquer le lot, retrouver les expéditions, prévenir le client et organiser les retours : tout est fait. Je rappelle que c'est le client propriétaire de la marchandise qui décide du rappel et de sa publication. Dans mon agence de messagerie, nous transportons des colis de produits dangereux en quantités limitées, avec un marquage spécial.",
    "Aérosols : cellule fermée, éloignés du local de charge, consignes affichées. Rappel : 32 cartons bloqués, 52 tracés, 7 magasins. À Genas, je suis la cellule des produits dangereux : j'ai vérifié que les étiquettes correspondent aux FDS.",
  ],
  // 8 — BC03 : RSE et coordination d'équipe
  [
    "Proposition RSE : film pré-étiré de 150 g par palette au lieu de 280 g. 4 200 palettes par mois : 546 kg de film en moins par mois, 6,55 t par an. Coût : 4 200 × 0,28 × 2,60 = 3 057,60 € contre 4 200 × 0,15 × 3,40 = 2 142 € par mois ; économie 915,60 € par mois, 10 987,20 € par an. Équipe : 2 400 lignes ÷ 100 lignes/h = 24 heures ; 24 ÷ 7 = 3,4, donc 4 préparateurs. Une absence : appel d'un intérimaire, accueil sécurité et binôme.",
    "J'ai présenté la proposition à ma responsable avec un tableau avant / après et un test sur une semaine. Pour l'équipe, j'ai fait le planning du lundi et le briefing : priorités, sécurité, objectifs. À Corbas, nous trions déjà le film et le carton ; j'ai proposé d'ajouter le tri du bois des palettes cassées.",
    "Calculs : 546 kg de film économisés par mois, 915,60 € d'économie. Besoin : 4 préparateurs. Gestion de l'aléa : si un camion arrive en retard, je décale la réception et j'affecte un réceptionnaire à la préparation. Dans mon magasin, l'équipe est de 6 personnes : j'ai fait le briefing deux fois en remplacement.",
    "J'ai relié ma proposition à la démarche RSE : réduction des déchets plastiques, économie, sécurité des palettes vérifiée par un test de stabilité. Équipe : 24 heures de préparation, 4 personnes. Accueil de l'intérimaire : visite, consignes, EPI, binôme le premier jour. À Meyzieu, l'entrepôt a remplacé le calage plastique par du papier.",
    "Ma copie chiffre les gains et présente les limites : coût unitaire du film plus élevé, formation des opérateurs, réglage de la filmeuse. Planning : 4 préparateurs. Chez mon négociant, j'ai proposé de réutiliser les palettes en bon état plutôt que de les jeter.",
    "Équipe coordonnée : planning, briefing, suivi de l'avancement à 10 h et 14 h, point de fin de poste. Gains RSE calculés. Au magasin de l'hôpital, j'ai proposé de réduire les emballages des livraisons internes en utilisant des bacs réutilisables.",
    "Proposition argumentée et chiffrée, 6,55 tonnes de film en moins par an. Besoin en effectif : 3,4, arrondi à 4. Dans mon agence de messagerie, l'optimisation du remplissage des véhicules est le premier levier de réduction des émissions.",
    "J'ai organisé l'équipe autour des priorités clients et de la sécurité. Proposition RSE : film plus fin et tri des déchets dangereux (aérosols percés) dans des contenants adaptés, comme à Genas.",
  ],
  // 9 — BC04 : conduite des engins
  [
    "Prise de poste : état général, pneumatiques, fourches et chaînes, mât, fuites, freins de service et de stationnement, avertisseur, feux, ceinture, niveau de charge de la batterie ; anomalie = chariot consigné et signalé. Plaque de charge : à 4 500 mm et 600 mm de centre de charge, capacité 1 600 kg ; la palette de 1 800 kg ne peut pas être stockée au niveau demandé : je refuse et je propose un niveau plus bas, où la capacité est suffisante. Fin de poste : fourches au sol, frein serré, clé retirée, mise en charge au local.",
    "Autorisation de conduite : aptitude médicale, contrôle des connaissances et du savoir-faire (CACES R489 recommandé), connaissance des lieux et des consignes. J'ai lu la plaque de charge : 1 800 kg à 600 mm au-delà de la capacité à 4 500 mm, donc refus. À Corbas, je conduis surtout le gerbeur 1B et le transpalette électrique.",
    "Ma check-list compte 15 points. Lecture de la plaque : la capacité diminue quand la hauteur et le centre de charge augmentent. Pour 1 800 kg à 600 mm, il faut rester à 3 300 mm ou moins selon la plaque. J'ai révisé les catégories : 1B gerbeur, 3 frontal en porte-à-faux, 5 mât rétractable.",
    "J'ai décrit les règles de circulation : vitesse adaptée, fourches basses, marche arrière si la charge masque la vue, klaxon aux intersections, jamais de passager. Plaque de charge : refus de la levée à 4 500 mm. À Meyzieu, les chariots circulent dans des zones séparées des robots.",
    "Le chariot frontal est mon engin quotidien chez mon négociant (catégorie 3). J'ai rappelé la stabilité : triangle de stabilité, risque de renversement en virage avec la charge haute. Refus de la levée demandée, solution proposée au niveau 2.",
    "Fin de poste : stationnement sur l'emplacement prévu, fourches au sol, mât légèrement incliné vers l'avant, frein serré, clé retirée ; charge des batteries dans le local ventilé, sans flamme, avec les EPI. Plaque : refus. Au magasin de l'hôpital, j'utilise un transpalette électrique à conducteur porté.",
    "J'ai préparé le QCM R489 avec des questions sur la stabilité et les abaques. Vérifications générales périodiques tous les 6 mois, inscrites au registre. Plaque de charge bien lue. Dans mon agence de messagerie, les chariots servent au déchargement des semi-remorques sur quai niveleur.",
    "Prise de poste, lecture de plaque, refus argumenté, fin de poste : tout est conforme. J'ai ajouté que le cariste doit vérifier l'état de la palette et la stabilité de la charge avant le gerbage. À Genas, le local de charge est éloigné de la cellule des aérosols.",
  ],
];

const BILANS_PERSONNELS = [
  "Ce travail m'a appris à vérifier mes calculs avant de conclure.",
  "Le plus difficile a été de respecter le temps imparti ; je m'entraînerai encore en conditions d'examen.",
  "J'ai montré ma production à ma maîtresse ou mon maître d'apprentissage, qui m'a fait deux remarques que j'ai intégrées.",
  "Cette mise en situation alimente directement mon livret de compétences.",
  "J'ai comparé mon travail avec celui d'un autre apprenti, ce qui m'a fait corriger un oubli.",
  "La correction du formateur m'a permis de repérer une erreur de méthode que je ne referai plus.",
  "J'avais des doutes sur ce sujet en arrivant ; je me sens maintenant capable de le refaire seul{e}.",
  "Je me suis appuyé{e} sur les fiches méthode du cours, que je réutilise dans mon entreprise.",
  "Je n'ai pas eu le temps de tout mettre au propre, mais la démarche est complète.",
  "J'ai posé une question pendant la séance, ce qui m'a évité de partir dans la mauvaise direction.",
  "Je vais appliquer cette méthode dès ma prochaine période en entreprise.",
  "Je dois encore gagner en rapidité, mais la démarche est claire pour moi.",
];

/** Banque de la mise en situation à partir de son titre (ou de sa consigne), sinon de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bExercice\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= EXERCICES_PRODUCTIONS.length) return n - 1;
  }
  if (/diagnostic de d[ée]part/i.test(t)) return 0;
  const c = t.match(/\bBC0?([1-4])\b/);
  if (c) return [1, 4, 7, 9][parseInt(c[1], 10) - 1];
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

/** Production de l'apprenti pour la mise en situation `bloc` (0 à 9), avec son bilan personnel. */
export function mdl40687Production(
  bloc: number,
  stagiaireIdx: number,
  s: { civilite?: string; prenom?: string; entreprise?: string },
  bilanSel = bloc,
): string {
  const fem = isFeminin(s.civilite, s.prenom);
  const pool = EXERCICES_PRODUCTIONS[((bloc % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length];
  // Même décalage pour toutes les banques : un apprenti garde le même terrain d'un exercice à l'autre,
  // et sur un groupe de 8 apprentis les 8 productions d'un même exercice sont toutes différentes.
  const production = pool[rang(stagiaireIdx, 3, pool.length)];
  const bilan = BILANS_PERSONNELS[rang(stagiaireIdx, bilanSel + 11, BILANS_PERSONNELS.length)];
  const entreprise = (s.entreprise || "").trim();
  const contexteEnt = entreprise && entreprise.toLowerCase() !== "entreprise"
    ? `J'ai aussi relié l'exercice à mes missions chez ${entreprise}. `
    : "";
  return accorder(`${contexteEnt}${production} ${bilan}`, fem);
}

export function pickMDL40687ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isMDL40687Formation(intitule, code)) return null;
  return mdl40687Production(blocExercice(contexte || "", exerciceIdx), stagiaireIdx, s);
}

// ---------------------------------------------------------------------------
// Exercices CFA par matière (5 par matière du référentiel) : chaque matière professionnelle renvoie aux
// mises en situation de son bloc ; chaque matière d'enseignement général a son application logistique.
// ---------------------------------------------------------------------------
const SEANCES_CFA = [
  "Séance 1/5 — production initiale au CFA",
  "Séance 2/5 — reprise après la correction collective",
  "Séance 3/5 — application aux données de votre entreprise d'accueil",
  "Séance 4/5 — préparation de l'épreuve (CCF ou épreuve ponctuelle)",
  "Séance 5/5 — entraînement en temps limité, conditions d'examen",
];

/** Mises en situation (indices 0 à 9) travaillées dans une matière professionnelle, null sinon. */
export function mdl40687MisesEnSituationMatiere(matiereTitre: string): number[] | null {
  const t = (matiereTitre || "").toLowerCase().replace(/’/g, "'");
  if (/accueil, int[ée]gration|m[ée]thodologie de l'alternance/.test(t)) return [0];
  if (/projet et pr[ée]paration aux [ée]preuves/.test(t)) return [1, 4, 7, 8, 9];
  if (/r[ée]alisation des op[ée]rations logistiques/.test(t)) return [1, 2, 3];
  if (/mise en (œ|oe)uvre coordonn[ée]e/.test(t)) return [4, 5, 6];
  if (/contribution responsable/.test(t)) return [7, 8];
  if (/conduite en s[ée]curit[ée] d'engins/.test(t)) return [9];
  return null;
}

/** Séance d'exercice CFA n° `exInMatiere` (0 à 4) d'une matière professionnelle : mise en situation et libellé. */
export function mdl40687SeanceCFA(matiereTitre: string, exInMatiere: number): { miseEnSituation: number; seance: string } | null {
  const mes = mdl40687MisesEnSituationMatiere(matiereTitre);
  if (!mes) return null;
  const k = ((exInMatiere % 5) + 5) % 5;
  // Exercices 1, 3 et 5 = mises en situation (2 et 4 = QCM) : les trois séances pratiques prennent des
  // mises en situation différentes quand la matière en a plusieurs.
  const p = Math.floor(k / 2);
  const idx = mes.length <= 3 ? p % mes.length : Math.round((p * (mes.length - 1)) / 2);
  return { miseEnSituation: mes[idx], seance: SEANCES_CFA[k] };
}

/** Matières d'enseignement général : consigne appliquée à la logistique et 4 copies types. */
const MATIERES_GENERALES: [RegExp, string, string[]][] = [
  [
    /[ée]conomie.?droit/i,
    "Économie-droit appliqué à la logistique. À partir d'un extrait de contrat de prestation logistique entre ALPIDIS LOGISTIQUE (entreprise fictive) et son client BRICO-ALPES et d'un article de presse sur le développement des entrepôts en Auvergne-Rhône-Alpes : 1. identifiez les parties, l'objet et les obligations principales du contrat ; 2. expliquez ce qu'est un prestataire logistique et pourquoi une entreprise externalise sa logistique ; 3. rédigez une réponse argumentée de 15 lignes à la question « l'externalisation est-elle toujours avantageuse ? ».",
    [
      "Les parties sont ALPIDIS, prestataire, et BRICO-ALPES, donneur d'ordre ; l'objet est le stockage et la préparation des commandes des magasins. ALPIDIS doit conserver les marchandises et respecter les délais ; BRICO-ALPES doit payer le prix et transmettre ses prévisions. L'externalisation permet de se concentrer sur son métier et de partager les coûts, mais elle crée une dépendance et demande un contrôle de la qualité de service.",
      "J'ai repéré dans le contrat les indicateurs de qualité (taux de service, délai) et les pénalités. Mon argumentation : l'externalisation est avantageuse pour une entreprise aux volumes saisonniers, moins pour une entreprise dont la logistique est un avantage concurrentiel. J'ai utilisé le vocabulaire du cours : prestataire, donneur d'ordre, obligation de moyens et de résultat.",
      "Mon entreprise d'apprentissage travaille pour plusieurs clients : c'est un prestataire. J'ai expliqué les avantages (souplesse, mutualisation des moyens) et les limites (perte de savoir-faire, coût du contrôle). Réponse structurée en introduction, deux parties et conclusion.",
      "J'ai analysé l'article : les entrepôts se développent près des axes autoroutiers et des grandes agglomérations. Le contrat fixe les responsabilités en cas de perte ou d'avarie. Conclusion nuancée : l'externalisation est un choix stratégique qui dépend des volumes, des compétences et des coûts.",
    ],
  ],
  [
    /math[ée]matiques/i,
    "Mathématiques appliquées à la logistique. 1. Un carton mesure 40 × 30 × 25 cm : combien de cartons par couche sur une palette Europe de 1 200 × 800 mm, et combien de couches pour une hauteur de charge de 1,50 m ? 2. Les sorties mensuelles d'un article sont 320, 280, 350, 410, 300 et 340 unités : calculez la moyenne, la médiane et l'étendue. 3. Deux transporteurs proposent 180 € + 4,10 € par colis et 6,20 € par colis : à partir de combien de colis le premier est-il moins cher ?",
    [
      "1. Carton posé à plat (40 × 30 cm) sur une palette de 120 × 80 cm : avec 40 cm sur la longueur, 3 × 2 = 6 cartons ; avec 30 cm sur la longueur, 4 × 2 = 8 cartons : je retiens 8 cartons par couche ; 150 ÷ 25 = 6 couches, soit 48 cartons. 2. Moyenne 2 000 ÷ 6 ≈ 333,3 ; médiane 330 ; étendue 130. 3. 180 + 4,10 x < 6,20 x donne x > 85,7 : à partir de 86 colis.",
      "J'ai fait un schéma de la couche : 8 cartons de 40 × 30 cm orientés avec 30 cm sur la longueur de 1 200 mm. 6 couches de 25 cm pour 1,50 m : 48 cartons. Statistiques : moyenne 2 000 ÷ 6 ≈ 333 ; valeurs triées 280, 300, 320, 340, 350, 410, donc médiane (320 + 340) ÷ 2 = 330 ; étendue 130. Seuil de rentabilité : 86 colis.",
      "Résultats : 8 cartons par couche, 6 couches, 48 cartons par palette ; moyenne ≈ 333,3, médiane 330, étendue 410 − 280 = 130 ; égalité des deux tarifs à 85,7 colis, donc l'offre avec forfait devient intéressante à partir de 86 colis. J'ai tracé les deux droites sur le tableur pour vérifier.",
      "J'ai résolu l'inéquation 180 + 4,10 x < 6,20 x : 2,10 x > 180, x > 85,71. Pour la palette, j'ai comparé les deux orientations et retenu celle qui donne 8 cartons. J'ai vérifié que la hauteur totale reste sous la limite fixée par le client.",
    ],
  ],
  [
    /pr[ée]vention.?sant[ée].?environnement/i,
    "Prévention-santé-environnement. Situation : un préparateur de commandes d'ALPIDIS LOGISTIQUE (entreprise fictive) travaille en équipe du matin (5 h – 12 h), soulève environ 3 tonnes de colis par poste et se plaint de douleurs au bas du dos. 1. Identifiez le problème et ses causes à l'aide de la démarche d'analyse. 2. Expliquez le mécanisme d'apparition d'une lombalgie. 3. Proposez des mesures de prévention collectives et individuelles. 4. Donnez deux conseils d'hygiène de vie liés au travail en horaires décalés.",
    [
      "Problème : douleurs lombaires liées à la manutention répétée. Causes : poids cumulé, gestes en torsion, rythme, fatigue liée au lever très matinal. La lombalgie vient d'une sollicitation excessive des disques et des muscles du dos. Mesures : aides à la manutention, hauteur de prise adaptée, rotation des postes, formation gestes et postures ; échauffement. Conseils : sommeil régulier, petit-déjeuner avant le poste.",
      "J'ai appliqué la démarche : situation, problème, causes, effets, solutions. J'ai proposé une table élévatrice et un chariot à hauteur variable, puis la rotation des postes. Hygiène de vie : coucher à heure fixe, hydratation, activité physique.",
      "Mon analyse distingue les facteurs liés à la tâche, au matériel et à l'organisation. Prévention collective d'abord, puis individuelle. J'ai cité les principes généraux de prévention et le rôle du médecin du travail.",
      "Réponse structurée, vocabulaire juste : TMS, lombalgie, charge cumulée. Propositions : réduire le poids des colis avec le client, aides mécaniques, pauses, échauffement. Horaires décalés : siestes courtes, repas équilibrés.",
    ],
  ],
  [
    /langue vivante a|anglais/i,
    "Anglais professionnel (LVA, niveau B1+). 1. Lisez un bon de livraison rédigé en anglais (« delivery note ») et relevez : expéditeur, destinataire, nombre de colis, poids, références. 2. Rédigez en anglais un courriel de 8 lignes à un transporteur étranger pour signaler 2 colis endommagés et demander une solution. 3. Préparez 5 phrases utiles en anglais pour guider un chauffeur étranger sur le quai.",
    [
      "Delivery note : shipper GreenTools Ltd, consignee ALPIDIS LOGISTIQUE, 12 cartons, gross weight 340 kg. Email : « Dear Sir or Madam, we received your delivery this morning. Two cartons were damaged. We wrote reservations on the CMR. Could you please contact us to find a solution? Best regards. » Phrases : « Please go to dock number 4 », « Switch off the engine », « Please wait in the drivers' room ».",
      "J'ai relevé toutes les informations du delivery note. Mon email utilise le présent et le prétérit : « two pallets were damaged », « we have attached photos ». Phrases de quai : « Can I see the CMR, please? », « Please put on your safety vest ».",
      "Courriel poli et structuré : salutation, constat, pièces jointes, demande, formule de fin. Vocabulaire : pallet, carton, damaged, missing, dock, forklift. Je dois encore travailler la prononciation pour l'oral de l'E41.",
      "J'ai appris les mots du quai : loading bay, dock leveller, wheel chocks. Email clair, phrases courtes. Je m'entraîne avec les chauffeurs étrangers qui livrent mon entreprise.",
    ],
  ],
  [
    /langue vivante b|espagnol/i,
    "Langue vivante B (niveau A2+). 1. Présentez oralement en 2 minutes votre entreprise d'apprentissage et votre poste. 2. Comprenez un message vocal d'un chauffeur annonçant son retard et notez l'heure d'arrivée et la raison. 3. Rédigez 5 consignes de sécurité simples pour un chauffeur étranger sur le quai.",
    [
      "Présentation : nom de l'entreprise, activité, effectif, mes tâches (réception, préparation). Message compris : retard d'une heure à cause d'un bouchon. Consignes : se garer au quai indiqué, couper le moteur, porter le gilet, attendre en salle chauffeurs, rendre les clés.",
      "J'ai préparé ma présentation avec des phrases simples au présent. J'ai noté l'heure annoncée et le motif (panne). Consignes écrites à l'impératif.",
      "Présentation fluide avec quelques hésitations. Compréhension : l'essentiel noté. Consignes de sécurité correctes avec le vocabulaire du quai.",
      "J'ai utilisé le vocabulaire vu en cours : el muelle, la carretilla, el palé. Je dois progresser à l'oral.",
    ],
  ],
  [
    /fran[cç]ais/i,
    "Français. 1. Rédigez le compte rendu d'un incident survenu en zone de réception (une palette tombée d'un rack, sans blessé) à destination du responsable d'exploitation : faits, causes possibles, mesures immédiates, propositions. 2. Lisez un texte sur l'évolution des métiers de la logistique et donnez votre point de vue argumenté en 20 lignes.",
    [
      "Compte rendu : date, heure, lieu, personnes présentes, faits décrits objectivement, mesures immédiates (zone balisée, palette évacuée), causes possibles (palette mal positionnée, film insuffisant), propositions (contrôle des palettes avant gerbage). Argumentation : l'automatisation change les métiers mais ne supprime pas le besoin de compétences humaines.",
      "J'ai séparé les faits de mes hypothèses, comme demandé. Style neutre et phrases courtes. Mon point de vue : les robots réduisent la pénibilité mais demandent de nouvelles compétences numériques.",
      "Compte rendu clair, structuré par titres. Argumentation en deux parties avec exemples tirés de mon entreprise. J'ai relu l'orthographe avant de rendre.",
      "Mon compte rendu respecte l'ordre chronologique. Point de vue nuancé, connecteurs logiques variés. Je dois encore enrichir mon vocabulaire.",
    ],
  ],
  [
    /histoire.?g[ée]ographie|enseignement moral/i,
    "Histoire-géographie et EMC. 1. À partir d'une carte des axes de transport d'Auvergne-Rhône-Alpes, expliquez pourquoi le nord-Isère et l'est lyonnais concentrent de nombreux entrepôts. 2. Montrez en 10 lignes comment la mondialisation transforme les flux de marchandises. 3. EMC : expliquez en quoi l'égalité de traitement des salariés est une valeur de la République appliquée au travail.",
    [
      "Le nord-Isère et l'est lyonnais sont au croisement d'autoroutes, de voies ferrées et proches du Rhône et de l'aéroport : position de carrefour entre le nord de l'Europe et la Méditerranée. La mondialisation multiplie les flux par conteneurs et les plateformes. Égalité : pas de discrimination à l'embauche ni dans le travail.",
      "J'ai décrit la carte : axes autoroutiers, corridor rhodanien, plateformes multimodales. Mondialisation : délocalisation de la production, conteneurisation, ports. EMC : principe d'égalité et lois contre les discriminations.",
      "Réponse organisée avec des repères spatiaux précis. J'ai relié la géographie des entrepôts à mon trajet quotidien vers mon entreprise.",
      "Mon texte utilise les notions de flux, d'axe et de plateforme. En EMC, j'ai cité la devise de la République et des exemples concrets d'égalité au travail.",
    ],
  ],
  [
    /arts appliqu[ée]s/i,
    "Arts appliqués et cultures artistiques. Concevez la signalétique d'une zone de préparation de commandes : repérage des allées, affichage des consignes de sécurité, pictogrammes. 1. Analysez deux exemples de signalétique existante. 2. Proposez trois croquis légendés. 3. Justifiez vos choix de couleurs, de formes et de lisibilité.",
    [
      "Analyse : un panneau lisible de loin, un autre trop chargé. Mes croquis : numéros d'allée en grands caractères, pictogrammes normalisés, code couleur par zone. Justification : contraste fort, peu de texte, respect des couleurs de sécurité.",
      "J'ai proposé une signalétique suspendue pour les allées et un marquage au sol pour les piétons. Couleurs choisies selon la signalisation de sécurité. Présentation orale de mes croquis.",
      "Mes trois croquis montrent la zone vue de dessus, un panneau d'allée et une affiche de consignes. Lisibilité vérifiée à 10 mètres.",
      "J'ai pris des photos de la signalétique de mon entreprise pour l'analyse. Proposition simple, cohérente et facile à réaliser.",
    ],
  ],
  [
    /[ée]ducation physique|sportive/i,
    "Éducation physique et sportive. Construisez un échauffement de 10 minutes adapté à une prise de poste en préparation de commandes, réalisez-le avec un groupe et expliquez son intérêt pour la prévention des TMS.",
    [
      "Échauffement : mobilisation des articulations (cou, épaules, poignets, hanches), étirements doux, montée progressive du cardio. Intérêt : préparer les muscles et réduire le risque de blessure. J'ai guidé le groupe en comptant les répétitions.",
      "J'ai construit l'échauffement en trois phases et je l'ai adapté aux gestes du métier : flexions, rotations contrôlées. Le groupe a suivi sans difficulté.",
      "Ma séance a duré 10 minutes, avec des consignes de sécurité claires. J'ai expliqué le lien avec les TMS et la récupération.",
      "J'ai proposé de faire cet échauffement chaque matin dans mon entreprise, comme le fait déjà une équipe de préparation.",
    ],
  ],
];

/** Exercice CFA d'une matière d'enseignement général : consigne et copie propre à l'apprenti, null si inconnue. */
export function mdl40687ExerciceGeneral(
  matiereTitre: string,
  exInMatiere: number,
  stagiaireIdx: number,
  s: { civilite?: string; prenom?: string; entreprise?: string },
): { consigne: string; reponse: string } | null {
  const m = MATIERES_GENERALES.find(([re]) => re.test(matiereTitre || ""));
  if (!m) return null;
  const fem = isFeminin(s.civilite, s.prenom);
  const k = ((exInMatiere % 5) + 5) % 5;
  const copie = m[2][rang(stagiaireIdx, 5 + k, m[2].length)];
  const bilan = BILANS_PERSONNELS[rang(stagiaireIdx, 17 + k, BILANS_PERSONNELS.length)];
  const entreprise = (s.entreprise || "").trim();
  const contexteEnt = entreprise && entreprise.toLowerCase() !== "entreprise" ? ` Exemples tirés de mes missions chez ${entreprise}.` : "";
  return {
    consigne: `${SEANCES_CFA[k]}. ${m[1]}`,
    reponse: accorder(`${copie}${contexteEnt} ${bilan}`, fem),
  };
}

// ---------------------------------------------------------------------------
// Missions confiées en entreprise, reliées aux compétences des blocs (tableau IND 13)
// ---------------------------------------------------------------------------
const MISSIONS_ENTREPRISE: [RegExp, string][] = [
  [/supply chain/i, "Décrire la place de son entreprise dans la chaîne logistique (fournisseurs, clients, transporteurs, flux d'information) et la présenter dans un schéma commenté"],
  [/r[èe]gles de s[ée]curit[ée]|pr[ée]vention des risques/i, "Appliquer les consignes de sécurité du site, repérer et signaler les situations dangereuses, participer à une visite de sécurité et préparer le dossier prévention de l'E31"],
  [/pr[ée]parer l'action de r[ée]ception/i, "Préparer les réceptions du jour : rendez-vous transporteurs, planning des quais, documents et moyens de manutention"],
  [/traiter les op[ée]rations de r[ée]ception/i, "Réceptionner les livraisons : contrôles quantitatifs et qualitatifs, réserves sur la lettre de voiture, saisie dans le WMS"],
  [/mettre en stock/i, "Ranger les produits selon l'adressage du WMS, en respectant les charges admissibles des racks et les règles FIFO / FEFO"],
  [/suivi des stocks/i, "Réaliser des inventaires tournants, analyser les écarts et suivre les seuils de réapprovisionnement"],
  [/r[ée]pondre [àa] la demande des clients/i, "Traiter les demandes des clients internes et externes : disponibilité, délais, réclamations simples"],
  [/optimiser les pr[ée]parations/i, "Préparer des commandes avec le terminal RF ou la commande vocale, contrôler, emballer et proposer des améliorations de méthode"],
  [/logistique industrielle/i, "Approvisionner les postes ou les lignes de production (kanban, tournées internes, kits) et signaler les risques de rupture"],
  [/tourn[ée]e de livraison/i, "Préparer une tournée de livraison : ordre de tournée, plan et ordre de chargement, documents de livraison"],
  [/retours des supports|contenants/i, "Gérer les retours de palettes et de contenants : comptage, tri, bons d'échange, compte par transporteur ou par client"],
  [/prestataire de transport/i, "Préparer les expéditions confiées aux transporteurs : réservation, étiquetage, lettre de voiture, suivi et litiges"],
  [/adapter le processus logistique/i, "Appliquer les règles propres aux produits traités (dangereux, alimentaires, fragiles, lourds) et aux flux (e-commerce, cross-docking)"],
  [/tra[çc]abilit[ée]/i, "Enregistrer les lots et les SSCC, participer à un exercice de rappel de lot et au blocage des produits concernés"],
  [/responsabilit[ée] soci[ée]tale|RSE/i, "Mesurer une consommation (film, carton, énergie, déchets) et proposer une amélioration chiffrée dans une démarche RSE"],
  [/coordonner une petite [ée]quipe/i, "Participer à la coordination de l'équipe : briefing, répartition des tâches, accueil des intérimaires, suivi des indicateurs"],
  [/mettre en service/i, "Réaliser les vérifications de prise de poste du chariot et signaler toute anomalie"],
  [/conduire un engin/i, "Conduire les chariots du site (catégories 1B, 3 et 5 de la R489) dans le respect du plan de circulation, sous autorisation de conduite"],
  [/man(œ|oe)uvrer un engin/i, "Gerber et dégerber des palettes en rack et charger ou décharger des véhicules en respectant la plaque de charge"],
  [/fin de poste/i, "Réaliser les opérations de fin de poste : stationnement, mise en charge des batteries, compte rendu d'anomalie"],
];

/** Mission en entreprise correspondant à une compétence du RNCP40687, null si la compétence n'est pas reconnue. */
export function mdl40687MissionEntreprise(competence: string): string | null {
  const c = (competence || "").replace(/’/g, "'");
  const m = MISSIONS_ENTREPRISE.find(([re]) => re.test(c));
  return m ? m[1] : null;
}

// ============================================================
// ÉVALUATION DES BESOINS — réponses humanisées, une par apprenti
// ============================================================

const BESOINS_DIPLOMES = [
  "CAP Opérateur/opératrice logistique",
  "Seconde professionnelle Métiers de la logistique et du transport",
  "CAP Opérateur/opératrice logistique, puis un an d'intérim en préparation de commandes",
  "Seconde générale et technologique",
  "CAP Employé de commerce multi-spécialités",
  "Première professionnelle Logistique, parcours interrompu",
  "CAP Conducteur livreur de marchandises",
  "Seconde professionnelle Métiers de la relation client",
  "CAP Maçon, puis réorientation vers la logistique",
  "Baccalauréat professionnel Accompagnement, soins et services à la personne non obtenu, puis emploi en magasin",
  "CAP Équipier polyvalent du commerce",
  "Diplôme étranger de fin d'études secondaires, reconnu en France, et six mois d'emploi en entrepôt",
  "CAP Agricole, puis un an comme manutentionnaire",
  "Seconde professionnelle, puis deux saisons comme préparat{/rice} de commandes",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir les supports à l'avance pour les lire avant les séances.",
  "Non, aucune situation de handicap déclarée. Des pauses régulières pendant les journées au CFA me conviennent.",
  "Non. Je porte des lunettes ; des supports avec une police assez grande m'aident pour le travail sur écran.",
  "Oui, je suis dyslexique : un temps majoré pour les évaluations écrites et les supports en PDF me sont utiles ; une demande d'aménagement des épreuves du bac sera faite.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter le référent handicap à tout moment.",
  "Non. Je souhaite seulement disposer des diaporamas pour revoir certaines séances.",
  "Oui, une RQTH pour un problème au genou : la conduite des chariots est compatible selon le médecin, mais j'évite le port de charges lourdes répété.",
  "Non. Je préfère avoir les supports en PDF pour les annoter.",
  "Non, pas de besoin particulier. Le référent handicap m'a été présenté lors de l'entretien d'admission.",
  "Non. Aucune situation de handicap ; je signalerai au formateur toute difficulté éventuelle.",
];

const BESOINS_DISPOS = [
  "Je suivrai le rythme prévu au contrat : deux semaines en formation au CFA de Corbas, de <strong>08h30 à 12h00</strong> et de <strong>13h00 à 16h30</strong>, puis trois semaines en entreprise.",
  "Mon employeur a validé le calendrier d'alternance ; je suis disponible toutes les semaines de formation, au CFA ou à distance, sur les créneaux <strong>08h30 – 12h00</strong> / <strong>13h00 – 16h30</strong>.",
  "Pendant les semaines de formation, je viens au CFA en transport en commun ; je suis disponible de <strong>08h30 à 12h00</strong> et de <strong>13h00 à 16h30</strong>.",
  "Je suis disponible sur l'ensemble des semaines de formation (<strong>08h30 – 12h00</strong> / <strong>13h00 – 16h30</strong>) ; pour les séances à distance, je dispose d'un ordinateur et d'une connexion stable.",
  "Je suivrai les séances à distance depuis une salle mise à disposition par mon entreprise, et les séances au CFA aux horaires <strong>08h30 – 12h00</strong> et <strong>13h00 – 16h30</strong>.",
  "Le rythme deux semaines en formation, trois semaines en entreprise me convient ; je n'ai pas de contrainte sur les créneaux <strong>08h30 – 12h00</strong> / <strong>13h00 – 16h30</strong>.",
  "Je suis disponible toutes les semaines de formation de <strong>08h30 à 12h00</strong> et de <strong>13h00 à 16h30</strong>. Je travaille en équipe du matin en entreprise, ce qui ne gêne pas les semaines au CFA.",
  "Je viendrai au CFA aux horaires prévus (<strong>08h30 – 12h00</strong> / <strong>13h00 – 16h30</strong>) et je prévois du travail personnel le soir pour mon livret de compétences.",
  "Aucune contrainte pendant les semaines de formation (<strong>08h30 – 12h00</strong> / <strong>13h00 – 16h30</strong>) ; mon entreprise a intégré le calendrier dans le planning des équipes.",
  "Je suis disponible sur les semaines de formation ; je souhaite un ordinateur prêté par le CFA pour les séances à distance. Horaires : <strong>08h30 – 12h00</strong> et <strong>13h00 – 16h30</strong>.",
];

/** Réponses d'évaluation des besoins propres au RNCP40687, différentes pour chaque apprenti. */
export function getMDL40687EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = mdl40687Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilMDL40687(idx, s.nom, s.prenom);
  const pick = (arr: string[], sel: number) => accorder(arr[rang(base, sel, arr.length)], fem);
  const ent = (txt: string) => remplirProfil(txt, fem);
  const civilite = s.civilite === "Mme" ? "Madame" : s.civilite === "M." ? "Monsieur" : (s.civilite || "Madame");

  return {
    civilite,
    raisonSociale: hasEntreprise ? (s.entreprise as string) : "/",
    attentes: ent(profil.attentes),
    missions: ent(profil.missions),
    contribution: ent(profil.contribution),
    diplome: pick(BESOINS_DIPLOMES, 4),
    objectif: ent(profil.objectif),
    budget: hasEntreprise
      ? "Contrat d'apprentissage : formation prise en charge par l'OPCO de mon employeur selon le niveau de prise en charge du RNCP40687, sans aucun frais pour moi."
      : "Contrat d'apprentissage en cours de signature : la formation sera prise en charge par l'OPCO de l'employeur selon le niveau de prise en charge du RNCP40687, sans frais pour moi.",
    projetPro: ent(profil.projet),
    handicap: pick(BESOINS_HANDICAP, 6),
    // Les disponibilités suivent le nom de l'apprenti : elles sont aussi lues hors de la session
    // (getDisponibilitesAnswer), sans rang, et doivent rester identiques partout.
    disponibilites: accorder(BESOINS_DISPOS[seed % BESOINS_DISPOS.length], fem),
  };
}
