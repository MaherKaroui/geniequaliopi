// ---------------------------------------------------------------------------
// « Développer son activité professionnelle grâce au marketing de contenus et aux réseaux sociaux » – 21 h
// (KASSIOPEE FORMATION) — moteur de réponses HUMANISÉES. 3 jours de 7 h en présentiel.
// 100 % statique (aucun appel IA / réseau).
// Chaque stagiaire reçoit des réponses DIFFÉRENTES et cohérentes :
//   • test de positionnement de DÉBUT (10 questions ouvertes, dans l'ordre des 10 mises en situation, 12 variantes)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées, 12 variantes)
//   • QCM de positionnement de début : nombre de bonnes réponses propre au stagiaire
//   • mises en situation (copie du stagiaire, 8 productions par mise en situation + bilan personnel) ;
//     les QCM de compétence sont cochés par le générateur, sans production rédigée
// Le choix suit le rang du stagiaire dans la session par une permutation : deux stagiaires
// d'un même groupe (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// L'évaluation des besoins n'est PAS ici : elle reste celle de kassiopeeBesoins.ts.
// Léa et sa marque « Léa Lumière Photo », citées dans les copies, sont FICTIVES (fil rouge des mises en situation).
// ---------------------------------------------------------------------------

const normalize = (s?: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour la formation « Développer son activité professionnelle grâce au marketing de contenus et aux
 * réseaux sociaux » : l'intitulé normalisé (accents, casse, apostrophes, ponctuation et espaces finaux
 * indifférents) commence par « developper son activite professionnelle grace au marketing de contenus ».
 * Jamais par le code seul : l'ancien exemple « Développer son activité avec le webmarketing » partage le
 * code saisi et garde son contenu ; jamais pour le webmarketing 14 h ni l'e-boutique 21 h.
 */
export function isMCR21Formation(intitule?: string, code?: string): boolean {
  void code;
  const t = normalize(intitule).toLowerCase().replace(/[’‘`´']/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
  return t.startsWith("developper son activite professionnelle grace au marketing de contenus");
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function mcr21Seed(nom?: string, prenom?: string): number {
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

/** {e} → e au féminin ; {le} → le ; {ne} → ne ; {/rice} → rice (sinon eur) */
function accorder(txt: string, fem: boolean): string {
  return txt
    .replace(/\{\/rice\}/g, fem ? "rice" : "eur")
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
  typeof idx === "number" && idx >= 0 ? idx : mcr21Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// marché et concurrence, image de marque, contenu accessible, algorithmes et référencement, conversion et RGPD,
// positionnement, calendrier et e-réputation, communication responsable et IA, KPI, influence et publicité éthique
// ---------------------------------------------------------------------------
export const MCR21_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Comment étudieriez-vous votre marché et vos concurrents avant de communiquer ?", reponseAttendue: "Sources classiques (recherches, comptes et sites concurrents, avis publics, échanges avec des clients) et outils d'IA dont les résultats sont vérifiés ; grille concurrentielle et matrice forces, faiblesses, opportunités, menaces." },
    { question: "Qu'est-ce qui rend une marque reconnaissable sur les réseaux sociaux ?", reponseAttendue: "Plateforme de marque (mission, valeurs, promesse, ton), identité visuelle constante et lisible, ligne éditoriale avec des piliers de contenus, réseaux choisis selon la cible." },
    { question: "Comment rendriez-vous une publication lisible par tous, y compris les personnes en situation de handicap ?", reponseAttendue: "Texte alternatif utile, sous-titres, contrastes suffisants, écriture claire, information jamais donnée seulement par la couleur, mots-dièse avec majuscules, déclinaison en plusieurs formats." },
    { question: "Comment feriez-vous pour que de nouveaux clients vous trouvent en ligne ?", reponseAttendue: "Comprendre les signaux des algorithmes, publier régulièrement des contenus utiles, optimiser son profil avec des mots-clés, fiche d'établissement et avis pour le référencement local, recyclage des contenus." },
    { question: "Comment transformeriez-vous vos abonnés en clients ?", reponseAttendue: "Parcours du prospect, appels à l'action clairs, offre ou contenu d'appel, formulaire conforme au RGPD (information, consentement non pré-coché, désinscription, durée de conservation), indicateurs de conversion." },
    { question: "Comment définiriez-vous ce qui distingue votre offre de celle des concurrents ?", reponseAttendue: "Personas, proposition de valeur en une phrase, positionnement (pour qui, quoi, différence, preuves), vérification des informations produites par l'IA, décisions de communication." },
    { question: "Comment organiseriez-vous vos publications et réagiriez-vous à un avis négatif ?", reponseAttendue: "Calendrier de publication réaliste (réseaux, jours, formats, piliers), outils de programmation et de création ; réponse publique calme, excuses, solution, échange en privé ; jamais de faux avis." },
    { question: "Que savez-vous d'une communication responsable et d'un usage éthique de l'IA générative ?", reponseAttendue: "Pas d'allégations vagues ou invérifiables, représentation inclusive, autorisation écrite pour l'image des personnes, droits sur les contenus générés, transparence lorsque l'IA peut tromper, sobriété numérique." },
    { question: "Comment sauriez-vous si vos publications fonctionnent ?", reponseAttendue: "KPI : portée, taux d'engagement (interactions divisées par portée), taux de clic, abonnés gagnés, demandes de devis, conversion ; tableau de bord mensuel et réajustements." },
    { question: "Que savez-vous des règles d'une collaboration avec un influenceur ou d'une publicité en ligne ?", reponseAttendue: "Loi n° 2023-451 du 9 juin 2023 : mention « publicité » ou « collaboration commerciale », contrat écrit, produits interdits ; ciblage responsable sans données sensibles ; indicateurs de coût et de résultats." },
  ],
  fin: [
    { question: "Comment avez-vous analysé votre marché et votre concurrence ?", reponseAttendue: "Sources variées et vérifiées, grille concurrentielle sur trois concurrents, usage encadré d'un outil d'IA, matrice forces, faiblesses, opportunités, menaces exploitée." },
    { question: "Quelle image de marque et quelle ligne éditoriale avez-vous construites ?", reponseAttendue: "Plateforme de marque, identité visuelle lisible, piliers de contenus avec exemples, réseaux choisis selon la cible, IA générative utilisée pour les idées puis relue." },
    { question: "Comment rendez-vous vos contenus accessibles ?", reponseAttendue: "Textes alternatifs, sous-titres relus, contrastes, écriture claire, mots-dièse avec majuscules, information non portée par la seule couleur, déclinaison multiformat." },
    { question: "Quelles actions menez-vous pour que l'on vous trouve et pour faire grandir votre communauté ?", reponseAttendue: "Profil optimisé avec mots-clés et zone, fiche d'établissement et avis, régularité, formats mis en avant, réponses aux commentaires, recyclage des contenus, aucun achat d'abonnés." },
    { question: "Quel parcours de conversion et quelles règles RGPD avez-vous mis en place ?", reponseAttendue: "Parcours du prospect, appels à l'action, formulaire minimal avec information, consentement non pré-coché, désinscription, conservation limitée, droits des personnes, indicateurs de conversion." },
    { question: "Quel positionnement avez-vous retenu pour votre activité ?", reponseAttendue: "Personas, proposition de valeur en une phrase, positionnement différenciant et prouvé, informations vérifiées, décisions concrètes de communication." },
    { question: "Comment organisez-vous vos publications et votre e-réputation ?", reponseAttendue: "Calendrier daté sur un mois, outils de programmation, plage de création, veille des mentions, réponse à chaque avis, refus des faux avis." },
    { question: "Comment garantissez-vous une communication responsable et un usage éthique de l'IA ?", reponseAttendue: "Allégations précises et vérifiables, inclusion, autorisations écrites pour l'image, droits des contenus générés, transparence sur l'IA, gestes de sobriété numérique." },
    { question: "Quels KPI suivez-vous et comment réajustez-vous votre stratégie ?", reponseAttendue: "Portée, taux d'engagement, taux de clic, conversion en demandes de devis, tableau de bord avec objectifs, analyse sur plusieurs mois et ajustements argumentés." },
    { question: "Comment avez-vous conçu votre campagne d'influence ou de publicité éthique ?", reponseAttendue: "Brief, mention « publicité » ou « collaboration commerciale » selon la loi n° 2023-451, contrat écrit, ciblage responsable, page d'arrivée conforme au RGPD, indicateurs et présentation argumentée au jury." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// Le score suit le contenu : 0 = ne sait pas ou se trompe, 0,5 = notion partielle. Au plus 5 / 10.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — marché et concurrence
  [
    ["Je regarderais ce que font les autres sur Instagram, sans méthode particulière.", 0.5],
    ["Je n'ai pas besoin d'étudier le marché, je connais mon métier.", 0],
    ["Je lirais les avis des clients de mes concurrents.", 0.5],
    ["Je ne sais pas comment on fait une étude de marché.", 0],
    ["Je demanderais à une IA de me faire l'étude, sans vérifier.", 0],
    ["Je comparerais les prix affichés par deux ou trois concurrents.", 0.5],
    ["J'ai entendu parler d'une matrice avec les forces et les faiblesses, sans l'avoir faite.", 0.5],
    ["Je copierais le concurrent qui a le plus d'abonnés.", 0],
    ["Je ferais des recherches sur Google avec le nom de mon métier et de ma ville.", 0.5],
    ["Les concurrents ne m'intéressent pas.", 0],
    ["Je demanderais à quelques clients ce qu'ils attendent.", 0.5],
    ["Je publierais d'abord et je verrais ensuite.", 0],
  ],
  // Q2 — image de marque
  [
    ["Un joli logo, je pense que ça suffit.", 0.5],
    ["Je ne sais pas ce qu'est une image de marque.", 0],
    ["Toujours utiliser les mêmes couleurs.", 0.5],
    ["Changer de style à chaque publication pour surprendre.", 0],
    ["Avoir un ton reconnaissable dans les textes.", 0.5],
    ["Publier beaucoup, peu importe le sujet.", 0],
    ["Je crois qu'il faut savoir à qui on s'adresse.", 0.5],
    ["Être présent{e} sur tous les réseaux.", 0],
    ["Des photos de qualité avec le même style.", 0.5],
    ["Ce n'est utile que pour les grandes marques.", 0],
    ["Je ferais des modèles sur Canva pour garder la même présentation.", 0.5],
    ["Je n'y ai jamais réfléchi.", 0],
  ],
  // Q3 — contenu accessible
  [
    ["Je n'y ai jamais pensé.", 0],
    ["Écrire assez gros et bien contrasté, je pense.", 0.5],
    ["L'accessibilité concerne seulement les bâtiments.", 0],
    ["Mettre des sous-titres sur les vidéos.", 0.5],
    ["Mes clients n'ont pas de handicap, ce n'est pas utile.", 0],
    ["Je sais qu'on peut ajouter une description aux images sur certains réseaux.", 0.5],
    ["Je mettrais tout le texte dans l'image, c'est plus joli.", 0],
    ["Faire des phrases simples.", 0.5],
    ["Ajouter beaucoup d'émojis pour rendre le texte vivant.", 0],
    ["Je crois que les personnes aveugles utilisent un logiciel qui lit les textes.", 0.5],
    ["C'est le travail de la plateforme, pas le mien.", 0],
    ["Ne pas utiliser seulement la couleur pour donner une information.", 0.5],
  ],
  // Q4 — algorithmes et référencement
  [
    ["Il faut publier souvent, je crois.", 0.5],
    ["Acheter des abonnés pour paraître plus crédible.", 0],
    ["Utiliser des mots-dièse.", 0.5],
    ["Je ne sais pas comment fonctionnent les algorithmes.", 0],
    ["Avoir une fiche Google, j'en ai entendu parler.", 0.5],
    ["Attendre que les clients me trouvent tout seuls.", 0],
    ["Répondre aux commentaires, ça aide peut-être.", 0.5],
    ["Mettre trente mots-dièse sans rapport avec le sujet.", 0],
    ["Demander des avis à mes clients.", 0.5],
    ["Le référencement ne concerne que les sites internet.", 0],
    ["Faire des vidéos courtes, il paraît qu'elles sont mises en avant.", 0.5],
    ["Je compte uniquement sur le bouche-à-oreille.", 0],
  ],
  // Q5 — conversion et RGPD
  [
    ["Mettre mon numéro de téléphone dans le profil.", 0.5],
    ["Envoyer des messages privés à tout le monde.", 0],
    ["Proposer une petite offre de découverte.", 0.5],
    ["Je ne sais pas.", 0],
    ["Récupérer les adresses des abonnés pour leur envoyer de la publicité.", 0],
    ["Faire un lien vers mon site ou ma prise de rendez-vous.", 0.5],
    ["Je sais qu'il existe le RGPD, sans connaître les règles.", 0.5],
    ["Acheter un fichier d'adresses électroniques.", 0],
    ["Demander l'accord avant d'envoyer une infolettre, je crois.", 0.5],
    ["Les abonnés deviennent clients tout seuls.", 0],
    ["Inviter clairement à réserver à la fin des publications.", 0.5],
    ["Je garderais les contacts sans limite de durée.", 0],
  ],
  // Q6 — positionnement
  [
    ["Je suis moins cher que les autres, je crois, mais je ne sais pas.", 0],
    ["Ma qualité de travail, je pense.", 0.5],
    ["Je ne sais pas ce qui me distingue.", 0],
    ["Ma proximité avec les clients.", 0.5],
    ["Je fais la même chose que tout le monde.", 0],
    ["Mon expérience dans le métier.", 0.5],
    ["Je vise tout le monde, comme ça je ne rate personne.", 0],
    ["Je voudrais me spécialiser sur un type de clients.", 0.5],
    ["Je baisserais mes prix pour gagner des clients.", 0],
    ["Les avis de mes clients montrent ce qu'ils apprécient.", 0.5],
    ["Je n'ai jamais entendu parler de proposition de valeur.", 0],
    ["Mon style personnel, mais je ne sais pas l'expliquer.", 0.5],
  ],
  // Q7 — calendrier et e-réputation
  [
    ["Je publie quand j'ai le temps.", 0],
    ["Il faudrait prévoir ses publications à l'avance.", 0.5],
    ["Je supprimerais l'avis négatif.", 0],
    ["Je répondrais poliment à l'avis.", 0.5],
    ["Je ne sais pas organiser mes publications.", 0],
    ["Je noterais mes idées de publications dans un carnet.", 0.5],
    ["Je demanderais à des amis de laisser de bons avis pour compenser.", 0],
    ["Je prendrais contact avec le client pour comprendre.", 0.5],
    ["Je répondrais à l'avis pour dire que le client a tort.", 0],
    ["On peut programmer des publications, je crois.", 0.5],
    ["Je n'ai jamais reçu d'avis, donc pas de problème.", 0],
    ["Je publierais au moins une fois par semaine.", 0.5],
  ],
  // Q8 — communication responsable et IA
  [
    ["Je n'en sais rien.", 0],
    ["Il ne faut pas mentir dans ses publicités.", 0.5],
    ["L'IA peut faire tout mon travail sans contrôle.", 0],
    ["Je crois qu'il faut demander l'accord avant de publier la photo de quelqu'un.", 0.5],
    ["Je peux publier toutes les images trouvées sur Internet.", 0],
    ["L'IA invente parfois des choses, il faut vérifier.", 0.5],
    ["Écrire « écologique » attire toujours des clients.", 0],
    ["Représenter des personnes différentes dans ses visuels.", 0.5],
    ["Je n'ai pas besoin de dire qu'une image est faite par IA.", 0],
    ["Je n'utiliserais pas l'IA pour copier le style d'un autre créateur.", 0.5],
    ["La communication responsable, c'est pour les grandes entreprises.", 0],
    ["Éviter de publier pour rien, je pense.", 0.5],
  ],
  // Q9 — KPI
  [
    ["Je regarde le nombre de mentions j'aime.", 0.5],
    ["Je ne sais pas mesurer.", 0],
    ["Je compte mes abonnés chaque mois.", 0.5],
    ["Si mes amis aiment, c'est que ça marche.", 0],
    ["Je regarde combien de personnes ont vu la publication.", 0.5],
    ["Les statistiques, c'est trop compliqué pour moi.", 0],
    ["J'ai vu qu'il existe des statistiques dans l'application, sans les utiliser.", 0.5],
    ["Je me fie à mon intuition.", 0],
    ["Je compte les demandes de devis qui arrivent.", 0.5],
    ["Je ne pense pas que ce soit utile au début.", 0],
    ["J'ai entendu parler du taux d'engagement, sans savoir le calculer.", 0.5],
    ["Je regarde seulement mon chiffre d'affaires en fin d'année.", 0],
  ],
  // Q10 — influence et publicité éthique
  [
    ["Je ne connais pas les règles.", 0],
    ["Il faut dire que c'est une publicité, je crois.", 0.5],
    ["Je paierais un influenceur sans contrat, c'est plus simple.", 0],
    ["Il existe une loi récente sur les influenceurs.", 0.5],
    ["Je ne dirais pas que c'est sponsorisé, sinon personne ne regarde.", 0],
    ["Je ferais une publicité ciblée sur ma région.", 0.5],
    ["Je ciblerais les gens selon leur santé ou leurs opinions.", 0],
    ["Il faudrait un accord écrit avec l'influenceur.", 0.5],
    ["La publicité en ligne, je n'y connais rien.", 0],
    ["Je fixerais un petit budget pour tester.", 0.5],
    ["Tout est permis sur les réseaux sociaux.", 0],
    ["Je choisirais un influenceur proche de mes valeurs.", 0.5],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  [
    ["J'ai analysé trois concurrents avec une grille : offre, prix, réseaux, avis, points forts et faibles.", 1],
    ["J'ai utilisé une IA pour regrouper des avis publics par thèmes, puis j'ai vérifié chaque point à la source.", 1],
    ["Ma matrice forces, faiblesses, opportunités, menaces m'a montré une opportunité hors saison.", 1],
    ["J'ai croisé recherches en ligne, avis publics et échanges avec mes clients.", 1],
    ["J'ai repéré la saisonnalité de la demande avec un outil de tendances des recherches.", 0.5],
    ["Je ne saisis aucune donnée personnelle de client dans les outils d'IA.", 1],
    ["J'ai observé la fréquence de publication et le style des concurrents.", 0.5],
    ["J'ai noté les insatisfactions récurrentes dans les avis des concurrents.", 1],
    ["Mon analyse tient sur une page, avec mes conclusions.", 0.5],
    ["J'ai identifié deux espaces libres sur mon marché local.", 0.5],
    ["Je refais cette analyse tous les six mois.", 0.5],
    ["J'ai distingué concurrents directs et indirects.", 1],
  ],
  [
    ["Ma plateforme de marque : mission, valeurs, promesse et ton, en cinq lignes.", 1],
    ["Mon identité visuelle : deux couleurs contrastées, une typographie lisible et un style de photo constant.", 1],
    ["J'ai quatre piliers de contenus : coulisses, conseils, réalisations et témoignages.", 1],
    ["J'ai choisi Instagram et LinkedIn selon mes deux cibles.", 1],
    ["L'IA me propose des idées d'accroches que je relis et adapte à mon ton.", 1],
    ["Mes modèles Canva respectent ma charte graphique.", 0.5],
    ["Mon ton est chaleureux et professionnel sur tous les supports.", 0.5],
    ["Ma charte est réunie dans un document de référence.", 0.5],
    ["Mon logo reste lisible en petit format.", 0.5],
    ["Chaque publication correspond à un pilier de ma ligne éditoriale.", 1],
    ["J'ai renoncé aux réseaux où ma cible n'est pas présente.", 1],
    ["Je vérifie l'exactitude de tout texte proposé par une IA.", 0.5],
  ],
  [
    ["Chaque image a un texte alternatif qui décrit l'information utile.", 1],
    ["Mes vidéos ont des sous-titres que je relis.", 1],
    ["Mes mots-dièse ont une majuscule à chaque mot.", 1],
    ["J'ai renforcé les contrastes de mes visuels.", 1],
    ["L'information n'est jamais donnée seulement par la couleur.", 1],
    ["J'écris des phrases courtes avec des mots simples.", 0.5],
    ["Je place les émojis en fin de phrase et j'en mets peu.", 0.5],
    ["Je décline mes conseils en carrousel, vidéo courte et article.", 1],
    ["J'évite les clignotements rapides dans mes vidéos.", 0.5],
    ["Mes appels à l'action sont écrits en texte, pas seulement dans l'image.", 0.5],
    ["Je décris dans la légende les informations visuelles importantes.", 0.5],
    ["J'utilise la check-list d'accessibilité avant chaque publication.", 1],
  ],
  [
    ["Mon profil indique mon activité, ma zone, des mots-clés et un lien de réservation.", 1],
    ["J'ai créé ma fiche d'établissement et je réponds à chaque avis.", 1],
    ["Je privilégie les contenus utiles qui donnent envie d'enregistrer et de partager.", 1],
    ["Je réponds aux commentaires dans la journée.", 1],
    ["Je n'achète ni abonnés ni interactions.", 1],
    ["Je recycle chaque séance en vidéo courte, carrousel et infolettre.", 1],
    ["Je publie aux moments où ma communauté est active.", 0.5],
    ["J'utilise les formats mis en avant par chaque réseau.", 0.5],
    ["Je collabore avec des partenaires locaux pour toucher de nouveaux comptes.", 0.5],
    ["Je sais que les algorithmes changent : je teste et je mesure.", 0.5],
    ["Mes mots-dièse sont peu nombreux et en lien avec le sujet.", 0.5],
    ["Je demande un avis à chaque client satisfait.", 0.5],
  ],
  [
    ["Mon parcours va de la découverte à la réservation, avec un appel à l'action à chaque étape.", 1],
    ["Mon formulaire ne demande que le prénom et l'adresse électronique.", 1],
    ["La case de consentement à l'infolettre n'est pas pré-cochée.", 1],
    ["Chaque infolettre contient un lien de désinscription.", 1],
    ["Je conserve les données des prospects inactifs trois ans au plus, puis je les supprime.", 1],
    ["Ma politique de confidentialité explique les droits et comment les exercer.", 1],
    ["Mon guide gratuit sert de contenu d'appel.", 0.5],
    ["Je suis le taux de conversion des visites en inscrits.", 0.5],
    ["Je n'achète aucun fichier d'adresses.", 0.5],
    ["Mes appels à l'action commencent par un verbe et annoncent le bénéfice.", 0.5],
    ["Je sais que la CNIL contrôle l'application du RGPD.", 0.5],
    ["Je mesure combien de demandes deviennent des réservations.", 1],
  ],
  [
    ["J'ai deux personas construits à partir de vrais échanges avec mes clients.", 1],
    ["Ma proposition de valeur tient en une phrase claire.", 1],
    ["Mon positionnement précise pour qui, quoi, ma différence et mes preuves.", 1],
    ["Je ne publie aucun chiffre sans source vérifiée.", 1],
    ["J'ai choisi de me spécialiser sur une clientèle précise.", 0.5],
    ["Mes avis clients servent de preuves dans mes contenus.", 0.5],
    ["J'ai renoncé à viser tout le monde.", 0.5],
    ["Ma différence est visible dès ma présentation de profil.", 1],
    ["J'en ai déduit trois décisions concrètes pour ma communication.", 1],
    ["Mes personas indiquent les freins de mes clients.", 0.5],
    ["Je ne me positionne pas sur le prix le plus bas.", 0.5],
    ["J'ai testé ma proposition de valeur auprès de trois clients.", 0.5],
  ],
  [
    ["Mon calendrier sur un mois indique réseau, jour, format et pilier.", 1],
    ["Je programme mes publications et je crée en une plage groupée chaque semaine.", 1],
    ["J'ai répondu à un avis négatif avec des excuses et une solution.", 1],
    ["Je ne publie jamais de faux avis : c'est une pratique trompeuse.", 1],
    ["Je surveille mes mentions et mes avis chaque semaine.", 1],
    ["Je publie deux fois par semaine, c'est tenable pour moi.", 0.5],
    ["Je propose un échange en privé après ma réponse publique.", 0.5],
    ["Mes réponses publiques ne contiennent aucune donnée personnelle.", 1],
    ["Je garde une banque de modèles à ma charte.", 0.5],
    ["J'utilise les critiques pour améliorer mon service.", 0.5],
    ["Mon calendrier tient dans un tableau partagé.", 0.5],
    ["J'alterne les formats d'une semaine à l'autre.", 0.5],
  ],
  [
    ["Je n'écris plus d'allégation absolue comme « zéro impact ».", 1],
    ["J'ai une autorisation écrite pour chaque personne photographiée.", 1],
    ["Pour un enfant, je demande l'accord des deux parents.", 1],
    ["Je vérifie les droits d'utilisation des images produites par IA.", 1],
    ["Je signale qu'un visuel est généré par IA lorsqu'il pourrait tromper.", 1],
    ["Je représente une diversité de personnes sans stéréotypes.", 0.5],
    ["Je compresse mes images et vidéos avant de les publier.", 0.5],
    ["Je n'imite pas le style d'un auteur identifiable avec l'IA.", 1],
    ["Mes informations environnementales sont précises et vérifiables.", 0.5],
    ["Je supprime les fichiers inutiles de mes espaces de stockage.", 0.5],
    ["Je relis tout texte généré avant de le publier.", 0.5],
    ["Je ne présente pas un décor généré comme une vraie photo.", 0.5],
  ],
  [
    ["Taux d'engagement = interactions divisées par portée ; je le calcule pour chaque publication.", 1],
    ["Taux de clic = clics divisés par portée.", 1],
    ["Je suis la conversion des visites en demandes de devis.", 1],
    ["Mon tableau de bord mensuel a un objectif par indicateur.", 1],
    ["Mes carrousels de conseils engagent plus : j'en publie davantage.", 1],
    ["Je compare sur plusieurs mois avant de conclure.", 0.5],
    ["Je suis les abonnés gagnés, pas seulement le total.", 0.5],
    ["Je relie chaque KPI à un objectif.", 1],
    ["Je note mes ajustements et leurs effets.", 0.5],
    ["Je regarde les statistiques de chaque réseau chaque mois.", 0.5],
    ["La portée seule ne suffit pas : je regarde aussi les clics.", 0.5],
    ["J'ai arrêté un format qui ne donnait aucun résultat.", 0.5],
  ],
  [
    ["Mes contenus de collaboration portent la mention « collaboration commerciale », selon la loi de 2023.", 1],
    ["J'ai un contrat écrit avec la créatrice de contenus.", 1],
    ["Mon brief précise objectif, message, livrables, calendrier et contrepartie.", 1],
    ["Ma publicité est ciblée par zone et centres d'intérêt, sans données sensibles.", 1],
    ["Ma page d'arrivée a un formulaire conforme au RGPD.", 1],
    ["Je suis le coût par demande de devis de ma campagne.", 1],
    ["Je valide les contenus avant publication.", 0.5],
    ["J'ai prévu les droits d'utilisation des contenus dans le contrat.", 0.5],
    ["Je présente ma campagne en cinq minutes pour le jury.", 0.5],
    ["Je choisis des partenaires cohérents avec mes valeurs.", 0.5],
    ["La mention reste visible pendant toute la vidéo.", 0.5],
    ["Mon message publicitaire est honnête et vérifiable.", 0.5],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début (choisis pour étaler les notes). */
const SEL_DEBUT = [54, 51, 45, 45, 4, 8, 57, 36, 47, 13];

export function getMCR21AutoAnswers(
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
export function mcr21NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function mcr21BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((mcr21NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/**
 * Réponses au QCM de positionnement de début : exactement le nombre de bonnes réponses de
 * `mcr21BonnesQcmDebut`, les autres sur une option fausse (déterministe).
 */
export function mcr21ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = mcr21BonnesQcmDebut(n, idx, nom, prenom);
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
 * Notes des exercices, différentes d'un stagiaire à l'autre pour un même exercice :
 * QCM de compétence (10 questions : 6 à 10 bonnes réponses), mise en situation sur 5 (2,5 à 5).
 */
const NOTES_QCM_SUR_10 = [8, 7, 9, 6, 10];
const NOTES_EXERCICE_SUR_5 = [4, 3, 4.5, 3.5, 5, 2.5];
export function mcr21NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Mises en situation — production du stagiaire sur le cas de Léa puis sur son propre projet
// Indices : 0 marché et concurrence, 1 image de marque, 2 publication accessible, 3 algorithmes et
//           référencement, 4 conversion et RGPD, 5 positionnement, 6 calendrier et e-réputation,
//           7 communication responsable et IA, 8 KPI, 9 influence et publicité éthique ; 8 productions par banque.
// La k-ième production de chaque banque suit le même stagiaire fictif : un stagiaire garde le même
// parcours d'un exercice à l'autre.
//   0 auto-entrepreneur·e de services · 1 artisan·e · 2 commerçant·e · 3 profession libérale
//   4 créat·eur·rice d'entreprise · 5 dirigeant·e de TPE · 6 freelance · 7 débutant·e sur les réseaux sociaux
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Marché et concurrence
  [
    "J'ai repris la grille utilisée pour Léa et analysé trois concurrents de mon activité de services : offre, prix affichés, réseaux, avis. La concurrence locale publie peu sur LinkedIn : c'est une opportunité pour moi.",
    "Pour mon atelier, j'ai lu les avis des concurrents : les clients regrettent souvent des délais flous. J'en ai fait une force dans ma matrice forces, faiblesses, opportunités, menaces.",
    "J'ai observé les comptes de quatre commerces concurrents proches du mien et noté leur fréquence de publication. J'ai demandé à une IA de regrouper les avis publics par thèmes, puis j'ai vérifié chaque point.",
    "Dans ma profession libérale, la concurrence se joue sur la confiance : j'ai comparé les présentations et les avis de trois confrères pour mon analyse de marché.",
    "Mon entreprise n'existe pas encore : j'ai interrogé six futurs clients et étudié les concurrents en ligne pour vérifier la demande. Ma matrice montre une menace forte sur les prix.",
    "Pour ma TPE, j'ai distingué concurrents directs et indirects. L'outil d'IA m'a donné une synthèse utile, mais un chiffre était faux : je l'ai retiré de mon analyse.",
    "En freelance, mes concurrents sont nationaux : j'ai analysé leurs portfolios et leurs tarifs affichés, et repéré une niche peu servie.",
    "Je n'avais jamais fait d'étude de marché. Avec la grille fournie, j'ai analysé deux concurrents et listé ce que leurs clients apprécient.",
  ],
  // 1 — Image de marque et ligne éditoriale
  [
    "Ma plateforme de marque tient en cinq lignes : mission, valeurs, promesse et ton chaleureux. J'ai choisi LinkedIn et Instagram selon mes deux cibles.",
    "Pour mon atelier, mon identité visuelle reprend les couleurs de mes matériaux, avec un contraste suffisant pour les textes. Mes piliers : fabrication, conseils, réalisations, avis.",
    "Mon commerce a maintenant une ligne éditoriale : nouveautés, coulisses, conseils et événements de quartier. Mes modèles Canva gardent la même présentation.",
    "Pour ma profession libérale, j'ai défini un ton rassurant et pédagogue, et des piliers de contenus centrés sur les questions fréquentes de mes clients.",
    "Ma future marque a un nom, une promesse et deux couleurs. L'IA m'a proposé des idées d'accroches que j'ai réécrites à mon ton.",
    "J'ai rédigé la charte de ma TPE pour que mes salariés publient de façon cohérente : couleurs, typographie, style des photos, ton.",
    "En freelance, mon image de marque, c'est mon style : j'ai fixé un style de visuels constant et une ligne éditoriale sur mes compétences.",
    "J'ai découvert ce qu'est une ligne éditoriale ; j'ai choisi un seul réseau pour commencer et trois piliers de contenus simples.",
  ],
  // 2 — Publication multiformat accessible
  [
    "J'ai rédigé le texte alternatif de mon visuel en décrivant l'information utile, et mis une majuscule à chaque mot de mes mots-dièse.",
    "Ma vidéo de fabrication a des sous-titres que j'ai relus, et le texte à l'écran est bien contrasté : elle est plus accessible.",
    "Pour mon commerce, j'ai décliné une promotion en carrousel, vidéo courte et article, chaque format avec un texte alternatif ou des sous-titres.",
    "Mes conseils sont écrits avec des phrases courtes et des mots simples ; l'information n'est jamais donnée seulement par la couleur, pour l'accessibilité.",
    "J'ai refait mon premier carrousel : contraste renforcé, police plus grande, texte alternatif utile sur chaque image.",
    "Pour ma TPE, j'ai créé une check-list d'accessibilité que l'équipe applique avant chaque publication : texte alternatif, sous-titres, contrastes.",
    "Ma vidéo courte a des sous-titres et une légende qui décrit les informations visuelles importantes.",
    "C'était ma première publication accessible : texte alternatif, sous-titres automatiques relus, peu d'émojis placés en fin de phrase.",
  ],
  // 3 — Algorithmes et référencement
  [
    "J'ai optimisé mon profil avec mon activité, ma zone et des mots-clés, et ajouté un lien de réservation. Je réponds aux commentaires dans la journée.",
    "J'ai créé la fiche d'établissement de mon atelier et je demande un avis à chaque client satisfait, pour mon référencement local.",
    "Pour mon commerce, je recycle chaque arrivage en vidéo courte, carrousel et infolettre ; les algorithmes mettent en avant les contenus enregistrés et partagés.",
    "J'ai compris que l'algorithme valorise les échanges : je pose une question à la fin de mes publications et je réponds à chaque commentaire.",
    "Je ne vais pas acheter d'abonnés : j'ai prévu des collaborations avec des partenaires locaux pour faire grandir ma communauté.",
    "Pour ma TPE, j'ai ajouté des mots-clés recherchés dans la présentation du profil et dans la fiche d'établissement.",
    "En freelance, je publie aux moments où ma communauté est active et j'utilise les formats mis en avant par l'algorithme de chaque réseau.",
    "J'ai appris à remplir mon profil correctement et à utiliser quelques mots-dièse en lien avec le sujet.",
  ],
  // 4 — Conversion et RGPD
  [
    "Mon parcours du prospect va de la découverte à la réservation ; mon formulaire ne demande que le prénom et l'adresse électronique, avec l'information prévue par le RGPD.",
    "Pour mon atelier, la case de consentement à l'infolettre n'est pas pré-cochée et chaque envoi contient un lien de désinscription.",
    "J'ai ajouté des appels à l'action clairs à mes publications : « Réservez votre article », « Venez nous voir en boutique ».",
    "Dans ma profession libérale, je conserve les données des prospects inactifs trois ans au plus, puis je les supprime, comme le recommande la CNIL.",
    "Mon guide gratuit servira de contenu d'appel ; ma politique de confidentialité explique les droits des personnes et le RGPD.",
    "Pour ma TPE, j'ai supprimé un fichier d'adresses acheté par le passé : la prospection des particuliers demande leur consentement.",
    "Je suis maintenant la conversion des demandes en devis signés, et mes appels à l'action commencent par un verbe.",
    "J'ai créé mon premier formulaire de contact avec les mentions d'information et un appel à l'action simple.",
  ],
  // 5 — Positionnement et proposition de valeur
  [
    "J'ai construit deux personas à partir de vrais échanges, puis rédigé ma proposition de valeur en une phrase.",
    "Pour mon atelier, mon positionnement : pour qui, quoi, ma différence (fabrication locale) et mes preuves (avis, photos de réalisations).",
    "Mon commerce ne se positionne plus sur le prix : ma proposition de valeur met en avant le conseil et la proximité.",
    "Dans ma profession libérale, je me spécialise sur une clientèle précise ; mon positionnement est visible dès la présentation de mon profil.",
    "L'IA m'avait donné un chiffre sur mon marché sans source : je ne l'ai pas gardé dans mon positionnement, faute de vérification.",
    "Pour ma TPE, la proposition de valeur a été validée avec l'équipe ; j'en ai déduit trois décisions de communication.",
    "En freelance, mes personas décrivent les freins de mes clients, et ma proposition de valeur y répond directement.",
    "J'ai découvert la notion de positionnement : j'ai choisi une cible principale au lieu de viser tout le monde.",
  ],
  // 6 — Calendrier de publication et e-réputation
  [
    "Mon calendrier de publication sur un mois indique réseau, jour, format et pilier ; je crée tout en une plage groupée chaque semaine.",
    "Pour mon atelier, j'ai répondu à un avis négatif avec des excuses, une solution et une proposition d'échange en privé.",
    "Je programme les publications de mon commerce à l'avance et je surveille les avis chaque semaine pour mon e-réputation.",
    "Dans ma profession libérale, ma réponse publique aux avis ne contient aucune donnée personnelle ; je reste factuel{le} et courtois{e}.",
    "Mon calendrier de lancement prévoit deux publications par semaine, c'est tenable avec mon temps disponible.",
    "Pour ma TPE, j'ai fixé une règle : chaque avis reçoit une réponse sous 48 heures, et nous n'achetons jamais de faux avis.",
    "En freelance, j'ai organisé un calendrier de publication qui alterne coulisses, conseils et réalisations.",
    "C'était mon premier calendrier de publication ; j'ai aussi rédigé une réponse type pour les avis négatifs.",
  ],
  // 7 — Communication responsable et IA générative
  [
    "J'ai remplacé « zéro impact » par une information précise et vérifiable : une communication responsable évite les allégations absolues.",
    "Pour mon atelier, j'ai une autorisation écrite de chaque personne photographiée avant de publier son image.",
    "Mon commerce représente désormais une diversité de clients dans ses visuels, sans stéréotypes : c'est une communication inclusive.",
    "Dans ma profession libérale, je n'utilise l'IA générative que pour des idées ; je vérifie chaque information et les droits des images produites.",
    "Je signalerai qu'un visuel est généré par IA lorsqu'il pourrait tromper le public, et je n'imiterai pas le style d'un auteur identifiable.",
    "Pour ma TPE, nous compressons les vidéos et supprimons les fichiers inutiles : deux gestes de sobriété numérique.",
    "En freelance, j'ai vérifié les conditions d'utilisation de l'outil d'IA avant d'utiliser une image générée dans un projet client.",
    "J'ai appris qu'il faut l'accord écrit des personnes pour publier leur image, et l'accord des parents pour un enfant.",
  ],
  // 8 — KPI
  [
    "J'ai calculé le taux d'engagement de chaque publication de Léa : 7, 12 et 5 pour cent ; le carrousel de conseils engage le plus.",
    "Pour mon atelier, mon tableau de bord mensuel suit portée, taux d'engagement, clics et demandes de devis, avec un objectif pour chacun.",
    "Le taux de clic de mes publications de commerce reste faible : j'ai ajouté un appel à l'action plus clair et je mesure à nouveau le mois suivant.",
    "Dans ma profession libérale, je suis la conversion des visites en demandes de rendez-vous ; un mois de données ne suffit pas, je compare sur trois mois.",
    "J'ai appris à calculer le taux d'engagement : interactions divisées par portée. Mon tableau de bord est prêt pour le lancement.",
    "Pour ma TPE, les KPI montrent que les vidéos de coulisses ont la meilleure portée mais un faible taux de clic : nous ajoutons un lien vers la page de devis.",
    "En freelance, je relie chaque KPI à un objectif et je note mes ajustements et leurs effets.",
    "J'ai découvert les statistiques de mon compte et calculé mon premier taux d'engagement.",
  ],
  // 9 — Influence et publicité éthique
  [
    "Mon brief de collaboration précise objectif, message, livrables, calendrier et contrepartie ; la mention « collaboration commerciale » est obligatoire depuis la loi du 9 juin 2023.",
    "Pour mon atelier, j'ai prévu un contrat écrit avec la créatrice de contenus, avec les droits d'utilisation et la mention « publicité ».",
    "La publicité de mon commerce est ciblée par zone et centres d'intérêt, sans données sensibles ; je suis le coût par clic et par vente.",
    "Dans ma profession libérale, je vérifie les règles propres à mon métier avant toute publicité, et mon message reste honnête et vérifiable.",
    "Ma campagne de lancement associe une créatrice de contenus locale et une petite publicité ; je l'ai présentée en cinq minutes comme pour le jury.",
    "Pour ma TPE, la page d'arrivée de la publicité a un formulaire conforme au RGPD et nous suivons le coût par demande de devis.",
    "En freelance, je choisis des partenaires d'influence cohérents avec mes valeurs, et la collaboration est signalée pendant toute la vidéo.",
    "J'ai découvert les règles de l'influence commerciale : mention « publicité » ou « collaboration commerciale » et contrat écrit.",
  ],
];

const BILANS_PERSONNELS = [
  "Cette mise en situation m'a appris à justifier mes choix avec des faits vérifiés.",
  "Le plus difficile a été de tout faire dans le temps imparti ; je reprends l'exercice sur la plateforme e-learning.",
  "J'ai comparé ma réponse avec celle d'un autre stagiaire en sous-groupe, ce qui m'a fait corriger un oubli.",
  "Je vais appliquer cette méthode à ma propre activité dès la semaine prochaine.",
  "Le corrigé de la formatrice m'a permis de repérer une erreur que je faisais sans le savoir.",
  "J'avais des doutes sur ce sujet en arrivant, je me sens maintenant capable de l'expliquer.",
  "Je me suis appuyé{e} sur le modèle fourni, que je vais adapter à mon projet.",
  "Je n'ai pas eu le temps de tout détailler, mais l'essentiel est là.",
  "J'ai posé une question à la formatrice pendant l'exercice, ce qui m'a évité une erreur.",
  "Je vais retravailler ce point avec les QCM d'entraînement avant le cas pratique.",
  "Je dois encore revoir quelques notions, mais je sais où trouver les textes officiels.",
  "J'ai repris mes notes le soir pour compléter ma réponse.",
];

/** Banque de la mise en situation à partir de son titre (ou de sa consigne), sinon de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bMise en situation\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= EXERCICES_PRODUCTIONS.length) return n - 1;
  }
  if (/influence|publicit[ée]/i.test(t)) return 9;
  if (/KPI|engagement|r[ée]sultats/i.test(t)) return 8;
  if (/responsable|inclusi|IA g[ée]n[ée]rative/i.test(t)) return 7;
  if (/calendrier|e-r[ée]putation|avis/i.test(t)) return 6;
  if (/positionnement|proposition de valeur/i.test(t)) return 5;
  if (/RGPD|clients|conversion/i.test(t)) return 4;
  if (/algorithme|trouv[ée]|r[ée]f[ée]rencement/i.test(t)) return 3;
  if (/accessible|multiformat/i.test(t)) return 2;
  if (/marque|[ée]ditoriale/i.test(t)) return 1;
  if (/march[ée]|concurrence/i.test(t)) return 0;
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickMCR21ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isMCR21Formation(intitule, code)) return null;
  // Les QCM de compétence sont cochés par le générateur : aucune production rédigée.
  if (/^\s*QCM\b/i.test(contexte || "")) return null;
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
    ? `J'ai transposé la mise en situation à mon activité, au sein de ${entreprise}. `
    : "";
  return accorder(`${contexteEnt}${production} ${bilan}`, fem);
}
