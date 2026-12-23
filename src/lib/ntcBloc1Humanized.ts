// ---------------------------------------------------------------------------
// « Élaborer une stratégie de prospection et la mettre en œuvre – Bloc 1 du titre professionnel
// Négociateur technico-commercial (RNCP39063) » — moteur de réponses HUMANISÉES
// 100 % statique (aucun appel IA / réseau).
// Chaque stagiaire reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par stagiaire (besoin, objectif, projet, attentes de
//     l'employeur…), puis parcours / diplôme, handicap et disponibilités tirés à part
//   • test de positionnement de DÉBUT (10 questions ouvertes : diagnostic puis C1 à C4, 12 variantes)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées, 12 variantes)
//   • mises en situation (copie du stagiaire, 8 productions par exercice + bilan personnel)
// Le choix suit le rang du stagiaire dans la session par une permutation : deux stagiaires
// d'un même groupe (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// Le tirage est déterministe : mêmes nom, prénom et rang → mêmes réponses à chaque export.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// Les entreprises, les fichiers et les chiffres cités dans les copies sont fictifs.
// ---------------------------------------------------------------------------

const normalize = (s: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/** Intitulé normalisé : minuscules, sans accents, ligatures dépliées, ponctuation réduite à des espaces. */
const titreNormalise = (s?: string) =>
  normalize(s || "").toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/[^a-z0-9]+/g, " ").trim();

/**
 * Vrai pour le BLOC 1 du titre professionnel Négociateur technico-commercial (RNCP39063BC01) :
 * « Élaborer une stratégie de prospection et la mettre en œuvre ».
 * Aiguillage par INTITULÉ, à placer AVANT toute règle par code RNCP39063 ou par mot « négociateur » :
 *  - l'intitulé commence par « Élaborer une stratégie de prospection (et la mettre en œuvre) », ou
 *  - il cite le « bloc 1 » (ou BC01) ET le titre Négociateur technico-commercial / le code RNCP39063.
 * Jamais vrai pour le TP NTC complet, gabarit des dossiers CFA,, pour le bloc 2 (« Négocier une solution technique
 * et commerciale… ») ni pour les autres blocs : le code seul ne suffit pas.
 */
export function isNTCB1Formation(intitule?: string, code?: string): boolean {
  const t = titreNormalise(intitule);
  if (/^RNCP39063BC0?1$/.test(normalize(code || "").replace(/\s/g, "")) && !/\bbloc ?(2|3|4|5|6|7|8|9|10)\b/.test(t)) return true;
  if (!t) return false;
  if (/\bbloc ?(2|3|4|5|6|7|8|9|10)\b|\bbc ?0?[2-9]\b|negocier une solution technique/.test(t)) return false;
  if (/^elaborer une strategie de prospection\b/.test(t)) return true;
  const bloc1 = /\bbloc ?1\b|\bbc ?0?1\b/.test(t);
  const ntc = /negociateur technico|\bntc\b|rncp ?39063/.test(t) || /39063/.test((code || "").replace(/\s/g, ""));
  return bloc1 && ntc;
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function ntcb1Seed(nom?: string, prenom?: string): number {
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

/**
 * {e} → e au féminin ; {ne} → ne ; {le} → le ; {/rice} → rice (sinon eur) ; {if} → ive (sinon if) ;
 * {er} → ère (sinon er) ; {eur} → euse (sinon eur) ; {eux} → euse (sinon eux) ; {x} → le / la ;
 * {un} → une / un
 */
function accorder(txt: string, fem: boolean): string {
  return txt
    .replace(/\{er\}/g, fem ? "ère" : "er")
    .replace(/\{eur\}/g, fem ? "euse" : "eur")
    .replace(/\{eux\}/g, fem ? "euse" : "eux")
    .replace(/\{\/rice\}/g, fem ? "rice" : "eur")
    .replace(/\{if\}/g, fem ? "ive" : "if")
    .replace(/\{ne\}/g, fem ? "ne" : "")
    .replace(/\{le\}/g, fem ? "le" : "")
    .replace(/\{un\}/g, fem ? "une" : "un")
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
  typeof idx === "number" && idx >= 0 ? idx : ntcb1Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// diagnostic, C1 dispositif de veille, C1 SWOT, C2 segmentation et objectifs, C2 plan d'actions et
// diaporama, C3 fichier et RGPD, C3 appel téléphonique, C3 multicanal, C4 tableau de bord,
// C4 écarts et actions correctives
// ---------------------------------------------------------------------------
export const NTCB1_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Décrivez le secteur ou le marché que vous prospectez (ou souhaitez prospecter) et votre pratique actuelle de la prospection.", reponseAttendue: "Zone, type de clients, nombre de cibles, offre ; canaux utilisés, temps consacré, outils (tableur, CRM), résultats connus ; difficultés concrètes." },
    { question: "Comment vous tenez-vous informé(e) de votre marché, de vos clients et de vos concurrents ?", reponseAttendue: "Veille organisée : axes (marché, clients, concurrents, technologique, réglementaire), sources variées et fiables, outils d'alerte, fréquence, fiche de veille, diffusion et exploitation." },
    { question: "Connaissez-vous la matrice SWOT ? Comment l'utiliseriez-vous pour préparer une prospection ?", reponseAttendue: "Forces et faiblesses internes, opportunités et menaces externes, classement juste, SWOT croisée, axes stratégiques tirés de l'analyse." },
    { question: "Comment choisissez-vous les entreprises à prospecter en priorité et comment fixez-vous vos objectifs ?", reponseAttendue: "Segmentation (activité, taille, potentiel, accessibilité), ciblage et priorisation, objectifs SMART calculés par l'entonnoir inversé." },
    { question: "Qu'est-ce qu'un plan d'actions commerciales et que doit-il contenir ?", reponseAttendue: "Cible, objectifs chiffrés, actions et canaux, responsables, échéances, budget, planning, organisation du secteur, indicateurs ; présentation en diaporama de 10 à 12 diapositives." },
    { question: "Comment constituez-vous un fichier de prospection et quelles règles devez-vous respecter ?", reponseAttendue: "Sources licites, fiche prospect minimale, qualification et scoring dans le CRM ; RGPD (intérêt légitime, information, opposition, conservation 3 ans), loi Informatique et libertés, règles de la prospection électronique." },
    { question: "Comment se déroule pour vous un appel de prospection téléphonique ?", reponseAttendue: "Préparation, barrage du standard, accroche orientée bénéfice, découverte, traitement des objections, prise de rendez-vous par alternative, confirmation écrite, saisie CRM." },
    { question: "Quels autres canaux de prospection utilisez-vous ou connaissez-vous (e-mail, réseaux sociaux, salons) ?", reponseAttendue: "E-mail B2B conforme (identité, opposition), séquence multicanale, social selling, salons et journées de démonstration, prescripteurs, usage prudent de l'IA générative." },
    { question: "Comment mesurez-vous les résultats de votre prospection ?", reponseAttendue: "Tableau de bord : appels, joignabilité, rendez-vous, devis, commandes, CA, coût par rendez-vous, coût d'acquisition, taux d'atteinte ; objectifs, réalisés et écarts ; visualisation en entonnoir." },
    { question: "Que faites-vous quand vos résultats sont inférieurs à vos objectifs ?", reponseAttendue: "Repérer l'étape qui décroche, analyser les causes, proposer des actions correctives priorisées avec responsable, échéance et indicateur, suivre leur effet, rendre compte à la hiérarchie." },
  ],
  fin: [
    { question: "Présentez le diagnostic de votre secteur et de vos pratiques de prospection, et les priorités que vous en tirez.", reponseAttendue: "Secteur chiffré, pratiques décrites honnêtement, difficultés reliées à leurs causes, forces, points de vigilance et priorités reliés à C1, C2, C3 et C4." },
    { question: "Présentez le dispositif de veille que vous avez organisé : axes, sources, outils, fiche de veille et exploitation.", reponseAttendue: "Cinq axes avec leur question, au moins huit sources variées, outils et fréquence, fiche de veille complète, diffusion à l'équipe, limites légales et vérification des sources." },
    { question: "Présentez votre matrice SWOT, la SWOT croisée et les axes stratégiques que vous en avez tirés.", reponseAttendue: "Facteurs internes et externes bien classés, croisements argumentés, trois axes reliés aux constats, réponses préparées aux questions du jury." },
    { question: "Expliquez votre segmentation, votre cible prioritaire et le calcul de vos objectifs par l'entonnoir inversé.", reponseAttendue: "Critères pertinents, cible justifiée, calcul des devis, rendez-vous, personnes à joindre et appels à partir des taux, objectifs SMART, faisabilité en temps." },
    { question: "Présentez votre plan d'actions commerciales et le plan de votre diaporama.", reponseAttendue: "Actions multicanales avec cible, objectif, responsable, date et coût, budget et coût par rendez-vous, planning, organisation du secteur, indicateurs, diaporama de 10 à 12 diapositives." },
    { question: "Comment avez-vous constitué, qualifié et mis en conformité votre fichier de prospection ?", reponseAttendue: "Fiche prospect et qualification, données non nécessaires supprimées, base légale, information et opposition, conservation 3 ans, règles de l'e-mail B2B." },
    { question: "Présentez votre script d'appel et la façon dont vous traitez les principales objections.", reponseAttendue: "Barrage, accroche de moins de 30 secondes, questions de découverte, réponses aux objections, conclusion par alternative, confirmation, saisie CRM." },
    { question: "Présentez votre séquence de prospection multicanale (e-mail, réseau social professionnel, événement).", reponseAttendue: "E-mail personnalisé et conforme, séquence datée, social selling, journée de démonstration, IA générative utilisée avec précaution et transparence." },
    { question: "Présentez votre tableau de bord de prospection et les indicateurs que vous avez calculés.", reponseAttendue: "Taux de l'entonnoir, panier moyen, coût par rendez-vous, coût d'acquisition, taux d'atteinte, écarts en valeur et en %, alertes, visualisations, synthèse." },
    { question: "Quels écarts avez-vous analysés, quelles actions correctives proposez-vous et comment en rendez-vous compte ?", reponseAttendue: "Étape qui décroche et impact chiffré, causes analysées, quatre actions priorisées avec responsable, échéance et indicateur, suivi en cycle d'amélioration, compte rendu factuel." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// Le score suit le contenu : 0 = ne sait pas ou se trompe, 0,5 = notion partielle, 1 = juste.
// Une réponse à 1 dans deux questions seulement (diagnostic et appel téléphonique) : au plus 6 / 10.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — diagnostic
  [
    ["Je prospecte surtout par téléphone, sans vraiment compter le temps passé, sur une zone qui couvre deux départements.", 0.5],
    ["Je n'ai pas encore de secteur : je cherche un poste de technico-commercial{e} après une reconversion.", 0],
    ["Mon secteur compte environ 200 entreprises ; j'y consacre une demi-journée par semaine, avec un fichier sous tableur et environ 4 rendez-vous par mois.", 1],
    ["Je vends des solutions d'impression aux PME de ma région ; je prospecte quand j'ai un trou dans mon agenda.", 0.5],
    ["Je ne sais pas combien de clients potentiels il y a sur ma zone.", 0],
    ["Je suis technicien{ne} de maintenance et je passe des affaires au commercial ; je n'ai jamais prospecté moi-même.", 0],
    ["Je relance surtout d'anciens clients par e-mail ; mes résultats ne sont pas suivis.", 0.5],
    ["Ma zone : trois départements, environ 350 cibles, 6 heures de prospection par semaine, un CRM mal renseigné, 10 % des appels donnent un rendez-vous.", 1],
    ["Je travaille en boutique, je n'ai pas d'expérience de la prospection en entreprise.", 0],
    ["Je prospecte les artisans de mon secteur en passant les voir sans rendez-vous.", 0.5],
    ["J'aide mon responsable à préparer ses tournées, mais je ne prospecte pas.", 0],
    ["Je prospecte un peu sur les salons, sans méthode particulière.", 0.5],
  ],
  // Q2 — veille
  [
    ["Je regarde de temps en temps les sites des concurrents.", 0.5],
    ["Je ne fais pas de veille.", 0],
    ["Je lis une revue professionnelle et j'écoute ce que disent les clients, mais je ne note rien.", 0.5],
    ["C'est mon responsable qui s'occupe de ça.", 0],
    ["Je suis quelques entreprises sur un réseau social professionnel.", 0.5],
    ["Je me renseigne sur internet quand j'ai un rendez-vous.", 0.5],
    ["Je ne sais pas ce que veut dire veille commerciale.", 0],
    ["Je vais sur un salon par an et je ramasse les documentations des concurrents.", 0.5],
    ["Les clients me parlent parfois des prix de la concurrence.", 0.5],
    ["Je n'ai pas le temps de faire de la veille.", 0],
    ["J'ai une alerte sur le nom de mon principal concurrent, c'est tout.", 0.5],
    ["Je lis la presse locale pour repérer les entreprises qui s'installent.", 0.5],
  ],
  // Q3 — SWOT
  [
    ["J'en ai entendu parler, ce sont les forces et les faiblesses.", 0.5],
    ["Je ne connais pas.", 0],
    ["C'est un tableau avec forces, faiblesses, opportunités et menaces, mais je confonds parfois ce qui est interne et externe.", 0.5],
    ["C'est un logiciel de gestion commerciale.", 0],
    ["Je l'ai vue en cours il y a longtemps, je ne saurais plus la faire.", 0],
    ["On y met ses forces et celles des concurrents.", 0.5],
    ["C'est une méthode de vente au téléphone.", 0],
    ["Je sais la remplir mais je ne vois pas comment en tirer des actions.", 0.5],
    ["C'est un diagnostic de l'entreprise et de son environnement.", 0.5],
    ["Je pense que c'est une analyse financière.", 0],
    ["J'en ai fait une pour un dossier, sans savoir si elle était juste.", 0.5],
    ["Aucune idée.", 0],
  ],
  // Q4 — segmentation et objectifs
  [
    ["Je commence par les entreprises les plus proches.", 0],
    ["Je choisis les plus grosses entreprises, elles ont plus de budget.", 0.5],
    ["Mes objectifs me sont donnés par mon responsable en chiffre d'affaires, je ne les décompose pas.", 0.5],
    ["Je prospecte tout le monde, au fur et à mesure du fichier.", 0],
    ["Je trie par activité et par taille, mais sans calcul d'objectifs.", 0.5],
    ["Je ne sais pas comment fixer un objectif de prospection.", 0],
    ["J'essaie de faire un certain nombre d'appels par jour, sans lien avec les ventes à faire.", 0.5],
    ["Je vise les entreprises qui ressemblent à nos meilleurs clients.", 0.5],
    ["Je suis les entreprises que me donne mon responsable.", 0],
    ["Je me fixe d'obtenir 3 rendez-vous par semaine, sans savoir si c'est suffisant.", 0.5],
    ["Je ne me fixe pas d'objectifs.", 0],
    ["Je priorise les entreprises qui ont déjà acheté chez nous il y a quelques années.", 0.5],
  ],
  // Q5 — plan d'actions
  [
    ["C'est la liste des choses à faire pour vendre.", 0.5],
    ["Je ne sais pas.", 0],
    ["Un document avec des objectifs et des actions, peut-être un budget.", 0.5],
    ["C'est le planning des congés de l'équipe commerciale.", 0],
    ["Je n'en ai jamais fait, c'est la direction qui décide.", 0],
    ["Un plan avec les salons et les e-mailings de l'année.", 0.5],
    ["Un tableau des clients à visiter.", 0.5],
    ["C'est un document de la comptabilité.", 0],
    ["Des actions datées avec un responsable, je crois.", 0.5],
    ["Je n'ai jamais présenté de plan à un responsable.", 0],
    ["Un document qui dit combien on doit vendre.", 0.5],
    ["Une présentation avec des diapositives pour la direction.", 0.5],
  ],
  // Q6 — fichier et RGPD
  [
    ["Je prends les contacts sur internet et je les mets dans un tableur.", 0.5],
    ["Je ne sais pas quelles règles s'appliquent.", 0],
    ["J'ai entendu parler du RGPD, mais je ne sais pas ce que ça change pour la prospection entre entreprises.", 0.5],
    ["On peut tout garder, ce sont des entreprises.", 0],
    ["J'achète des fichiers, je pense que c'est autorisé.", 0],
    ["Il faut demander l'accord des gens avant de les appeler, je crois, même en entreprise.", 0.5],
    ["Je note tout ce que je sais sur les contacts, même personnel, pour créer du lien.", 0],
    ["J'utilise le CRM de l'entreprise, mais je ne remplis pas tous les champs.", 0.5],
    ["Il faut mettre un lien de désinscription dans les e-mails.", 0.5],
    ["Je n'ai pas de fichier, je pars de l'annuaire.", 0.5],
    ["Le RGPD ne concerne que les particuliers.", 0],
    ["Je garde les contacts tant qu'ils peuvent servir.", 0],
  ],
  // Q7 — appel téléphonique
  [
    ["Je me présente, je présente nos produits et je propose un devis.", 0.5],
    ["Je n'aime pas appeler, je préfère l'e-mail.", 0],
    ["Je demande le responsable, je me présente, je pose quelques questions et je propose un rendez-vous à deux dates précises.", 1],
    ["J'improvise selon la personne.", 0],
    ["J'ai un petit texte que je lis, mais quand on me dit « pas le temps » je raccroche.", 0.5],
    ["Je n'en ai jamais fait.", 0],
    ["Je passe le standard en disant que c'est personnel.", 0],
    ["Je prépare la fiche du prospect, j'accroche sur un bénéfice et je vise un rendez-vous ; je confirme ensuite par e-mail.", 1],
    ["J'essaie de vendre directement au téléphone.", 0],
    ["Je demande si je peux envoyer une documentation.", 0.5],
    ["Je parle beaucoup du produit pour convaincre.", 0.5],
    ["Je rappelle plusieurs fois jusqu'à avoir quelqu'un, sans noter les appels.", 0.5],
  ],
  // Q8 — multicanal
  [
    ["J'envoie le même e-mail à tous mes contacts.", 0.5],
    ["Je n'utilise que le téléphone.", 0],
    ["J'ai un profil sur un réseau social professionnel, mais je ne m'en sers pas pour prospecter.", 0.5],
    ["Les salons, c'est surtout pour voir les concurrents.", 0.5],
    ["Je ne connais pas d'autres canaux.", 0],
    ["J'utilise parfois une IA pour écrire mes e-mails, sans les relire beaucoup.", 0],
    ["Je fais des tournées et je dépose des plaquettes.", 0.5],
    ["Je demande des recommandations à mes clients satisfaits.", 0.5],
    ["Je publie de temps en temps des photos de chantiers.", 0.5],
    ["Le courrier papier, ça ne sert plus à rien.", 0],
    ["Je ne sais pas ce qu'est le social selling.", 0],
    ["J'envoie des SMS aux clients pour les promotions.", 0],
  ],
  // Q9 — mesurer
  [
    ["Je regarde mon chiffre d'affaires à la fin du mois.", 0.5],
    ["Je ne mesure rien.", 0],
    ["Je compte mes rendez-vous de la semaine.", 0.5],
    ["Mon responsable a un tableau, je ne le vois pas.", 0],
    ["Je note mes appels sur un cahier.", 0.5],
    ["Je ne connais pas les taux de transformation.", 0],
    ["Je sais combien de devis j'ai faits, pas combien ont été signés.", 0.5],
    ["Le CRM fait des statistiques mais je ne les regarde pas.", 0.5],
    ["Je compare au mois précédent, à peu près.", 0.5],
    ["Je n'ai pas d'objectifs, donc rien à mesurer.", 0],
    ["Je ne sais pas ce qu'est un tableau de bord.", 0],
    ["Je calcule mes commissions, c'est tout.", 0.5],
  ],
  // Q10 — écarts et actions correctives
  [
    ["J'appelle plus.", 0.5],
    ["Je ne sais pas.", 0],
    ["J'en parle avec mon responsable, qui décide.", 0.5],
    ["J'attends le mois suivant, ça finit par revenir.", 0],
    ["Je baisse les prix.", 0],
    ["Je cherche ce qui n'a pas marché, sans méthode particulière.", 0.5],
    ["Je change de secteur.", 0],
    ["Je relance les devis en attente.", 0.5],
    ["Je fais plus de tournées.", 0.5],
    ["C'est souvent la faute du marché, on n'y peut rien.", 0],
    ["Je demande des conseils à un collègue plus expérimenté.", 0.5],
    ["Je travaille plus tard le soir.", 0],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  // Q1 — diagnostic
  [
    ["Mon secteur : 310 établissements agroalimentaires, 22 clients, soit 7 % de pénétration. Mes priorités : veille structurée, plan d'actions chiffré, deux sessions d'appels par semaine.", 1],
    ["J'ai décrit ma zone avec ses 200 cibles et mes résultats : 10 % des appels donnent un rendez-vous ; ma priorité est le script et la qualification du fichier.", 1],
    ["Mon diagnostic montre que je prospecte sans objectif ; je vais désormais partir de l'entonnoir inversé.", 1],
    ["Forces : connaissance technique ; vigilance : appréhension du téléphone et CRM peu renseigné ; priorités : script, CRM, tableau de bord.", 1],
    ["Je sais maintenant décrire mon secteur et mes pratiques ; il me reste à mesurer plus précisément mon temps de prospection.", 0.5],
    ["Mes trois priorités sont reliées au bloc : veille (C1), plan d'actions (C2), prospection téléphonique (C3).", 1],
    ["J'ai identifié deux difficultés et leurs causes : pas de fichier qualifié, pas de suivi des relances.", 1],
    ["Comme je suis en reconversion, j'ai fait le diagnostic sur le cas Valvéo et sur le secteur que je vise.", 1],
    ["Ma pratique se limitait aux salons ; mon diagnostic m'a montré l'intérêt d'une prospection régulière et multicanale.", 1],
    ["J'ai chiffré le temps que je consacre à la prospection : 3 heures par semaine, à porter à 5.", 1],
    ["Mon diagnostic est fait mais mes priorités restent un peu générales.", 0.5],
    ["J'ai relié chaque difficulté à une compétence du bloc et à une action de la formation.", 1],
  ],
  // Q2 — veille
  [
    ["Cinq axes : marché, clients, concurrents, technologique, réglementaire ; sources : presse professionnelle, salons, BOAMP, sites des concurrents, réseau social professionnel, remontées terrain ; fiche de veille hebdomadaire.", 1],
    ["J'ai mis des alertes sur mes concurrents et mes clients, un agrégateur de flux, et je consacre 30 minutes par semaine à la collecte.", 1],
    ["Ma fiche de veille : date, source, fait, fiabilité, analyse, action proposée, destinataires.", 1],
    ["Je partage la veille en réunion commerciale et je l'exploite dans ma SWOT et mon argumentaire.", 1],
    ["Je vérifie chaque information avant de la diffuser et je n'utilise que des sources licites.", 1],
    ["J'utilise l'IA pour résumer des articles, mais je contrôle toujours la source.", 1],
    ["Ma veille est organisée, il me reste à tenir la fréquence dans la durée.", 0.5],
    ["Je suis les avis d'appels publics pour les collectivités, c'est une nouvelle source pour moi.", 1],
    ["Chaque axe répond à une question : par exemple, qui investit dans la réduction d'eau sur mon secteur ?", 1],
    ["Je note les remontées des clients dans le CRM, dans un champ veille.", 1],
    ["J'ai listé huit sources, mais je n'ai pas encore choisi d'outil d'alerte.", 0.5],
    ["Ma veille alimente directement le ciblage du plan d'actions.", 1],
  ],
  // Q3 — SWOT
  [
    ["Forces et faiblesses sont internes, opportunités et menaces externes ; le prix plus élevé est une faiblesse, pas une menace.", 1],
    ["J'ai croisé les forces avec les opportunités pour mettre en avant les économies d'eau et le SAV.", 1],
    ["Ma SWOT croisée donne trois axes : cibler les gros consommateurs d'eau, argumenter le coût global, créer des références locales.", 1],
    ["J'ai préparé les questions du jury : pourquoi ce classement, quelle source, quelle action découle de chaque menace.", 1],
    ["Je sais construire la SWOT ; les croisements me demandent encore un peu de temps.", 0.5],
    ["Les délais longs d'un concurrent sont une opportunité pour nous, c'est un facteur externe.", 1],
    ["Chaque élément de ma SWOT est sourcé par une fiche de veille.", 1],
    ["J'ai relié chaque menace à une action du plan, par exemple une offre de financement face aux budgets contraints.", 1],
    ["Ma SWOT tient sur une page, avec quatre à six éléments par case.", 1],
    ["J'ai corrigé ma première SWOT où j'avais mis la concurrence dans les faiblesses.", 1],
    ["Je sais la présenter, mais j'hésite encore sur certains classements.", 0.5],
    ["La SWOT sert à décider : j'en ai tiré mes cibles et mon argumentaire.", 1],
  ],
  // Q4 — segmentation et objectifs
  [
    ["Pour 4 ventes avec 33 % de signature, il faut 12 devis, puis 35 rendez-vous réalisés, 41 rendez-vous, environ 293 personnes jointes et 533 appels.", 1],
    ["Mes critères : activité, taille, consommation d'eau, équipement, accessibilité ; cible prioritaire : plus de 20 salariés dans les filières laitière et conserverie.", 1],
    ["Mon objectif SMART : 41 rendez-vous qualifiés entre le 1er avril et le 30 juin 2027.", 1],
    ["J'ai vérifié la faisabilité : environ 4 heures d'appels par semaine sur le trimestre.", 1],
    ["J'utilise la matrice potentiel et accessibilité pour prioriser mes cibles.", 1],
    ["J'arrondis toujours au supérieur dans l'entonnoir inversé.", 1],
    ["Je sais calculer l'entonnoir ; la segmentation de mon propre secteur reste à affiner.", 0.5],
    ["J'ai segmenté mon secteur en trois groupes et je commence par celui qui a le plus fort potentiel.", 1],
    ["Mes objectifs sont maintenant reliés aux ventes à réaliser et non plus à un nombre d'appels arbitraire.", 1],
    ["Je fixe aussi des objectifs intermédiaires par mois pour pouvoir corriger à temps.", 1],
    ["J'ai trouvé mes taux historiques dans le CRM pour faire le calcul.", 1],
    ["J'ai écrit mes objectifs, mais le délai n'est pas encore précisé pour tous.", 0.5],
  ],
  // Q5 — plan d'actions
  [
    ["Mon plan : appels deux fois par semaine, séquence d'e-mails, réseau social, journée de démonstration, webinaire, recommandations clients.", 1],
    ["Budget de 6 500 €, soit environ 159 € par rendez-vous et 1 625 € par vente.", 1],
    ["Planning sur 13 semaines : fichier en semaine 1, appels dès la semaine 2, démonstration en semaine 6, webinaire en semaine 8.", 1],
    ["Mon diaporama compte 11 diapositives, avec un message clé par diapositive et une demande de validation à la fin.", 1],
    ["J'organise mon secteur par zones : prospection téléphonique le lundi et le mardi matin, tournées regroupées, reporting le vendredi.", 1],
    ["Chaque action a une cible, un objectif, un responsable, une date et un coût.", 1],
    ["Mon plan est complet mais le budget dépasse un peu l'enveloppe, je dois arbitrer.", 0.5],
    ["J'ai prévu les indicateurs de suivi dès la conception du plan.", 1],
    ["J'ai construit le rétroplanning à partir de la date du salon régional.", 1],
    ["J'ai présenté mon plan en sous-groupe, on m'a conseillé de réduire le texte des diapositives.", 1],
    ["Mon plan combine des actions rapides et des actions de notoriété.", 1],
    ["Mon diaporama est prêt, il me manque encore la diapositive sur les risques.", 0.5],
  ],
  // Q6 — fichier et RGPD
  [
    ["Fiche prospect minimale, qualification par le besoin, le budget, le décideur et le calendrier, score dans le CRM.", 1],
    ["J'ai supprimé les dates de naissance et les commentaires personnels : ce n'est pas nécessaire (minimisation).", 1],
    ["En B2B, la prospection repose sur l'intérêt légitime : j'informe la personne et je respecte son opposition.", 1],
    ["Les prospects sans contact depuis plus de 3 ans sont supprimés, selon le référentiel de la CNIL.", 1],
    ["Mes e-mails indiquent l'identité de l'entreprise et proposent un lien pour ne plus être contacté.", 1],
    ["J'enregistre chaque opposition dans le CRM pour ne plus solliciter la personne.", 1],
    ["Je vérifie l'origine des fichiers achetés et l'information donnée aux personnes.", 1],
    ["Je sais que le démarchage téléphonique des particuliers demande maintenant leur consentement préalable.", 1],
    ["J'ai nettoyé mon fichier, il me reste à fixer une date de purge annuelle.", 0.5],
    ["Je n'utilise plus d'outil qui trouve des numéros personnels sans savoir d'où ils viennent.", 1],
    ["Je connais les règles principales, mais je confonds encore B2B et B2C pour les SMS.", 0.5],
    ["Mon fichier est qualifié : statut, source, prochaine action, historique.", 1],
  ],
  // Q7 — appel
  [
    ["Je me présente clairement au standard, je demande le nom et la fonction du bon interlocuteur et le meilleur moment pour l'appeler.", 1],
    ["Mon accroche dure moins de 30 secondes et parle d'un bénéfice : réduire l'eau de lavage.", 1],
    ["À « envoyez-moi une documentation », je réponds oui en demandant ce qui l'intéresse et je fixe un nouveau contact.", 1],
    ["Je conclus par une alternative : mardi 14 h ou jeudi 10 h, puis je confirme par e-mail avec une invitation.", 1],
    ["Je ne parle pas du prix au téléphone, je propose de chiffrer le retour sur investissement en rendez-vous.", 1],
    ["Après l'appel, je saisis tout dans le CRM : besoin, objections, rendez-vous, prochaine action.", 1],
    ["Je suis plus à l'aise, mais l'objection « on a déjà un fournisseur » me met encore en difficulté.", 0.5],
    ["Je prépare 4 questions de découverte avant chaque session d'appels.", 1],
    ["J'ai obtenu 3 rendez-vous sur 10 appels pendant la simulation.", 1],
    ["J'écoute plus que je ne parle et je reformule avant de proposer le rendez-vous.", 1],
    ["Je laisse un message vocal court avec mon nom, l'objet et un créneau de rappel.", 1],
    ["Mon script est prêt, j'ai encore tendance à aller trop vite dans l'accroche.", 0.5],
  ],
  // Q8 — multicanal
  [
    ["Séquence : e-mail à J0, appel à J3, invitation sur le réseau social à J7, e-mail avec un cas client à J15.", 1],
    ["Mon e-mail : objet précis, accroche liée à l'activité du prospect, bénéfice, preuve, un seul appel à l'action, lien d'opposition.", 1],
    ["J'ai refait mon profil professionnel pour qu'il parle aux responsables de production.", 1],
    ["J'organise une journée de démonstration chez un client pilote, avec relance sous 48 heures.", 1],
    ["J'utilise l'IA pour préparer des variantes d'e-mails, sans y mettre de données personnelles et en vérifiant tout.", 1],
    ["Je publie un contenu utile par semaine plutôt que des promotions.", 1],
    ["Je combine les canaux, mais ma séquence n'est pas encore datée précisément.", 0.5],
    ["Je demande systématiquement une recommandation à mes clients satisfaits.", 1],
    ["J'arrête la séquence dès qu'une personne dit qu'elle ne veut plus être contactée.", 1],
    ["J'informe la personne quand un message ou un assistant est produit par une IA.", 1],
    ["Je personnalise chaque message sur le réseau social, jamais de texte automatique.", 1],
    ["J'ai écrit mon e-mail, il est encore un peu long.", 0.5],
  ],
  // Q9 — tableau de bord
  [
    ["Joignabilité 55 %, prise de rendez-vous 14,3 %, réalisation 82,9 %, devis 38,2 %, signature 30,8 %.", 1],
    ["Coût par rendez-vous réalisé : 7 200 / 34, environ 212 € ; coût d'acquisition par client : 1 800 €.", 1],
    ["Taux d'atteinte du chiffre d'affaires : 74 000 / 92 500 = 80 %.", 1],
    ["Mon tableau de bord affiche objectif, réalisé, écart en valeur et en %, avec une alerte en couleur.", 1],
    ["J'utilise un entonnoir de conversion et un histogramme objectif / réalisé.", 1],
    ["Je mets à jour mon tableau chaque vendredi à partir du CRM.", 1],
    ["Je sais calculer les taux ; je dois encore travailler la présentation graphique.", 0.5],
    ["Panier moyen : 74 000 / 4 = 18 500 € HT.", 1],
    ["Ma synthèse en cinq lignes met en avant l'étape qui décroche.", 1],
    ["J'ai distingué les indicateurs d'activité, de résultat et de rentabilité.", 1],
    ["Mon tableau est juste mais trop chargé, je vais garder six indicateurs.", 0.5],
    ["Le budget dépassé de 10,8 % apparaît en rouge dans mon tableau.", 1],
  ],
  // Q10 — actions correctives
  [
    ["L'étape qui décroche est la signature ; une vente manque, soit 18 500 € HT.", 1],
    ["Causes : comparaison sur le prix d'achat, retour sur investissement non chiffré, relances tardives.", 1],
    ["Actions : chiffrer le retour sur investissement dans chaque devis, relancer à J+3 et J+10, confirmer les rendez-vous à J−2.", 1],
    ["Chaque action a un responsable, une échéance et un indicateur, et je la suis en revue hebdomadaire.", 1],
    ["J'applique le cycle planifier, faire, vérifier, agir sur un mois avant de généraliser.", 1],
    ["Mon compte rendu : résultats, écarts, causes, actions, demandes à la direction.", 1],
    ["J'ai trouvé les causes, mais mes actions ne sont pas encore priorisées.", 0.5],
    ["J'ai utilisé les 5 pourquoi pour comprendre les rendez-vous non honorés.", 1],
    ["Je regroupe mes tournées par zone pour réduire les frais de déplacement.", 1],
    ["À l'oral, je présente trois messages clés et des chiffres vérifiés.", 1],
    ["Je priorise par impact et effort : d'abord les actions rapides à fort effet.", 1],
    ["Mes actions sont réalistes, il me manque l'indicateur de suivi pour l'une d'elles.", 0.5],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début (étalent les notes). */
const SEL_DEBUT = [48, 51, 45, 10, 4, 58, 45, 36, 47, 42];

export function getNTCB1AutoAnswers(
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
const NOTES_DEBUT_SUR_20 = [8, 12, 6, 10, 4, 11, 7, 9];
export function ntcb1NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function ntcb1BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((ntcb1NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/**
 * Réponses au QCM de positionnement de début : exactement le nombre de bonnes réponses de
 * `ntcb1BonnesQcmDebut`, les autres sur une option fausse (déterministe).
 */
export function ntcb1ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = ntcb1BonnesQcmDebut(n, idx, nom, prenom);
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
 * QCM sur 10 (5 à 10), mise en situation sur 5 (2,5 à 5).
 */
const NOTES_QCM_SUR_10 = [7, 9, 6, 8, 10, 5];
const NOTES_EXERCICE_SUR_5 = [3.5, 4.5, 3, 4, 5, 2.5];
export function ntcb1NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — un projet cohérent par stagiaire : besoin principal (analyse des besoins),
// objectif et projet (partie stagiaire), attentes, missions et contribution (partie entreprise).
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
    besoin: "Structurer une prospection téléphonique régulière et obtenir davantage de rendez-vous qualifiés.",
    objectif: "Je veux maîtriser un script d'appel, le traitement des objections et la prise de rendez-vous.",
    projet: "Cette formation me permettra de valider le bloc 1 puis de préparer le titre complet de négociateur technico-commercial.",
    attentes: "L'entreprise attend un flux régulier de rendez-vous qualifiés sur le secteur confié.",
    missions: "Prospection téléphonique, prise de rendez-vous, visites clients, suivi des devis.",
    contribution: "Elle doit augmenter le nombre de nouveaux clients sur le secteur.",
  },
  {
    besoin: "Passer d'un poste de technicien{ne} de maintenance à un poste de technico-commercial{e}.",
    objectif: "Mon objectif est d'acquérir les méthodes de prospection et de plan d'actions qui me manquent.",
    projet: "Elle m'aidera à évoluer dans mon entreprise vers la vente de solutions techniques.",
    attentes: "L'entreprise attend que {x_sal} transforme sa connaissance technique en opportunités commerciales.",
    missions: "Maintenance chez les clients, repérage des besoins, transmission des affaires, premières propositions.",
    contribution: "Elle doit permettre de détecter plus d'affaires lors des interventions techniques.",
  },
  {
    besoin: "Construire un plan d'actions commerciales chiffré et le présenter à ma direction.",
    objectif: "Je souhaite savoir fixer des objectifs, choisir les actions, établir un budget et un planning.",
    projet: "Elle me permettra de prendre en charge un secteur de manière autonome.",
    attentes: "Nous attendons un plan d'actions trimestriel argumenté et suivi.",
    missions: "Gestion d'un secteur géographique, prospection, développement du portefeuille.",
    contribution: "Elle doit rendre la démarche commerciale du secteur plus lisible et plus efficace.",
  },
  {
    besoin: "Retrouver un emploi de commercial{e} B2B après une reconversion et faire reconnaître mes compétences.",
    objectif: "Mon objectif est de valider le bloc 1 du titre professionnel pour rassurer les recruteurs.",
    projet: "Elle m'aidera à décrocher un poste de technico-commercial{e} dans l'industrie ou le bâtiment.",
    attentes: "Le futur employeur attend une personne capable de prospecter et de rendre compte de son activité.",
    missions: "Recherche d'emploi, préparation de candidatures, entretiens de recrutement.",
    contribution: "Elle doit faciliter un retour rapide à l'emploi.",
  },
  {
    besoin: "Organiser une veille commerciale et concurrentielle utile, sans y passer trop de temps.",
    objectif: "Je veux mettre en place des sources, des alertes et une fiche de veille partagée avec l'équipe.",
    projet: "Elle me permettra d'argumenter face à des concurrents plus connus que nous.",
    attentes: "L'entreprise attend des informations fiables sur le marché et les concurrents, partagées régulièrement.",
    missions: "Suivi des comptes, veille sur les appels d'offres, préparation des rendez-vous.",
    contribution: "Elle doit améliorer le taux de réussite des propositions face à la concurrence.",
  },
  {
    besoin: "Constituer et qualifier un fichier de prospection conforme au RGPD dans notre nouveau CRM.",
    objectif: "Mon objectif est de construire un fichier propre, qualifié et conforme, et de bien utiliser le CRM.",
    projet: "Elle m'aidera à devenir {un} {ref} du CRM dans le service commercial.",
    attentes: "Nous attendons un fichier fiable et des données clients conformes à la réglementation.",
    missions: "Administration des ventes, mise à jour du fichier, préparation des campagnes.",
    contribution: "Elle doit sécuriser nos données et améliorer le ciblage des campagnes.",
  },
  {
    besoin: "Mesurer les résultats de ma prospection et savoir quoi corriger quand je n'atteins pas mes objectifs.",
    objectif: "Je souhaite construire un tableau de bord et analyser mes écarts pour agir rapidement.",
    projet: "Elle me permettra de piloter mon activité et de défendre mes résultats en réunion.",
    attentes: "L'entreprise attend un reporting mensuel fiable et des actions correctives argumentées.",
    missions: "Prospection, suivi des devis, reporting à la direction commerciale.",
    contribution: "Elle doit améliorer le taux de transformation des devis.",
  },
  {
    besoin: "Prospecter de nouveaux secteurs avec le téléphone, l'e-mail et les réseaux sociaux professionnels.",
    objectif: "Mon objectif est de bâtir une séquence de prospection multicanale conforme et efficace.",
    projet: "Elle m'aidera à ouvrir une nouvelle zone géographique pour l'entreprise.",
    attentes: "Nous attendons l'ouverture d'un nouveau secteur avec des premiers clients dans l'année.",
    missions: "Développement commercial, prospection multicanale, salons professionnels.",
    contribution: "Elle doit élargir la clientèle au-delà de la zone historique.",
  },
  {
    besoin: "Préparer les épreuves du bloc 1 : étude de cas, diaporama, simulation d'appel et entretien sur la SWOT.",
    objectif: "Je veux m'entraîner aux épreuves dans des conditions proches de l'examen.",
    projet: "Elle me permettra de capitaliser le bloc 1 et de poursuivre avec le bloc 2.",
    attentes: "L'entreprise attend la validation du bloc et une montée en compétence visible sur le terrain.",
    missions: "Prospection et suivi d'un portefeuille de clients professionnels.",
    contribution: "Elle doit professionnaliser l'équipe commerciale.",
  },
  {
    besoin: "Dépasser l'appréhension du téléphone et savoir répondre aux objections.",
    objectif: "Mon objectif est de prendre confiance grâce à une méthode d'appel et à l'entraînement.",
    projet: "Elle m'aidera à consacrer chaque semaine des plages fixes à la prospection.",
    attentes: "Nous attendons davantage d'appels de prospection et une meilleure prise de rendez-vous.",
    missions: "Prospection sédentaire, prise de rendez-vous pour les commerciaux terrain.",
    contribution: "Elle doit remplir les agendas des commerciaux terrain.",
  },
  {
    besoin: "Organiser mon secteur, mes tournées et mon agenda pour gagner du temps utile.",
    objectif: "Je souhaite planifier mes tournées par zone et équilibrer prospection et visites.",
    projet: "Elle me permettra de voir plus de clients avec moins de kilomètres.",
    attentes: "L'entreprise attend une meilleure couverture du secteur et des frais de déplacement maîtrisés.",
    missions: "Tournées clients, prospection terrain, démonstrations de matériel.",
    contribution: "Elle doit réduire les frais de déplacement et augmenter le nombre de visites.",
  },
  {
    besoin: "Lancer un nouveau produit technique auprès d'une cible qui ne nous connaît pas.",
    objectif: "Mon objectif est de construire la cible, l'argumentaire et le plan de prospection du lancement.",
    projet: "Elle m'aidera à réussir le lancement et à créer des références clients.",
    attentes: "Nous attendons les premières ventes du nouveau produit dans les six mois.",
    missions: "Lancement de produits, démonstrations, prospection de nouveaux marchés.",
    contribution: "Elle doit sécuriser le lancement commercial du produit.",
  },
  {
    besoin: "Répondre aux marchés publics et prospecter les collectivités de mon secteur.",
    objectif: "Je veux intégrer la veille des avis d'appels publics et la prospection des collectivités à mon plan.",
    projet: "Elle me permettra de diversifier le portefeuille vers les acheteurs publics.",
    attentes: "L'entreprise attend une veille des marchés publics et des réponses mieux ciblées.",
    missions: "Veille des avis de marchés, prospection des services techniques, préparation des réponses.",
    contribution: "Elle doit augmenter la part du chiffre d'affaires réalisée avec les collectivités.",
  },
  {
    besoin: "Professionnaliser mon activité de commercial{e} indépendant{e} en prospection B2B.",
    objectif: "Mon objectif est de bâtir un plan de prospection et un tableau de bord pour mon activité.",
    projet: "Elle m'aidera à sécuriser mon chiffre d'affaires et à trouver de nouveaux mandants.",
    attentes: "Mes mandants attendent un reporting régulier et des résultats mesurables.",
    missions: "Prospection pour le compte de fabricants, visites, remontée des commandes.",
    contribution: "Elle doit augmenter le nombre de clients actifs de mon portefeuille.",
  },
  {
    besoin: "Utiliser le social selling et l'IA générative pour prospecter sans enfreindre les règles.",
    objectif: "Je souhaite optimiser mon profil, ma présence et mes messages, et utiliser l'IA avec prudence.",
    projet: "Elle me permettra de générer des contacts qualifiés en complément du téléphone.",
    attentes: "L'entreprise attend une présence professionnelle en ligne qui génère des contacts.",
    missions: "Prospection digitale, animation du réseau, prise de rendez-vous.",
    contribution: "Elle doit apporter des contacts entrants qualifiés à l'équipe.",
  },
  {
    besoin: "Rendre compte de mon activité à ma hiérarchie de façon claire et chiffrée.",
    objectif: "Mon objectif est de rédiger des comptes rendus factuels et de présenter mes résultats à l'oral.",
    projet: "Elle m'aidera à être reconnu{e} pour mon travail et à évoluer vers des comptes plus importants.",
    attentes: "Nous attendons des comptes rendus d'activité réguliers, chiffrés et orientés vers les décisions.",
    missions: "Prospection, suivi d'affaires, comptes rendus de visites, réunions commerciales.",
    contribution: "Elle doit améliorer la qualité des décisions commerciales.",
  },
];

/** Profil du stagiaire : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilNTCB1(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

export function getNTCB1Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return accorder(profilNTCB1(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production écrite du stagiaire (fil rouge Valvéo ou terrain du stagiaire)
// Indices : 0 diagnostic, 1 C1 dispositif de veille, 2 C1 SWOT, 3 C2 segmentation et objectifs,
//           4 C2 plan d'actions et diaporama, 5 C3 fichier et RGPD, 6 C3 appel et objections,
//           7 C3 multicanal, 8 C4 tableau de bord, 9 C4 écarts et actions correctives ;
//           8 productions par banque.
// La k-ième production de chaque banque suit le même terrain : un stagiaire le garde d'un
// exercice à l'autre (entreprises, fichiers et chiffres fictifs).
//   0 commercial sédentaire, fournitures industrielles, Clermont-Ferrand
//   1 technicien de maintenance en évolution, froid pour les commerces, Montpellier
//   2 assistant commercial, emballages carton, Angers
//   3 demandeur d'emploi, ancien vendeur en grande surface de bricolage, Dijon
//   4 commercial itinérant, solutions d'impression, Reims
//   5 en reconversion, ancien conducteur de travaux, isolation, Tours
//   6 chargé d'affaires junior, automatismes industriels, Grenoble
//   7 fil rouge Valvéo Industrie (Drôme, Ardèche, sud Isère)
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Diagnostic de départ
  [
    "Je suis commercial{e} sédentaire chez un distributeur fictif de fournitures industrielles (roulements, transmissions) à Clermont-Ferrand. Mon secteur : Puy-de-Dôme et Allier, environ 420 ateliers et usines, 140 clients actifs. Je m'informe par les remontées des clients et le site d'un concurrent. Je prospecte 3 heures par semaine par téléphone, avec un tableur ; environ 2 rendez-vous par mois pour les commerciaux terrain. Difficultés : fichier jamais mis à jour, pas de suivi des rappels. Forces : connaissance des produits, aisance au téléphone, réactivité. Vigilance : fichier, objectifs, suivi. Priorités : qualifier le fichier dans le CRM (C3), fixer des objectifs chiffrés (C2), suivre mes taux (C4).",
    "Je suis technicien{ne} de maintenance pour une entreprise fictive de froid pour les commerces à Montpellier et je dois évoluer vers la vente. Secteur visé : commerces alimentaires et restaurants de l'Hérault, environ 900 établissements. Ma veille se limite à ce que je vois chez les clients. Je ne prospecte pas : je transmets des affaires à l'équipe de vente, environ une par mois. Difficultés : je ne sais pas comment aborder un prospect, et je n'ai aucun outil. Forces : crédibilité technique, relation de confiance avec les clients. Vigilance : appréhension du téléphone, organisation. Priorités : script d'appel (C3), plan d'actions (C2), veille sur les nouveaux fluides frigorigènes (C1).",
    "Je suis assistant{e} commercial{e} chez un fabricant fictif d'emballages carton à Angers. Notre zone : Pays de la Loire, environ 600 PME industrielles et logistiques, 180 clients. Je surveille les salons et les catalogues des concurrents. Je prospecte peu : des e-mailings deux fois par an, sans mesurer les résultats. Difficultés : fichier acheté il y a quatre ans, contacts qui ne répondent plus, aucune analyse des retours. Forces : rigueur, connaissance des clients, maîtrise du tableur. Vigilance : conformité du fichier, ciblage. Priorités : mettre le fichier en conformité (C3), segmenter (C2), construire un tableau de bord (C4).",
    "Je suis demand{eur} d'emploi, ancien{ne} vend{eur} en grande surface de bricolage à Dijon, et je vise un poste de technico-commercial{e} en matériaux. Secteur visé : artisans et entreprises du bâtiment de Côte-d'Or, environ 1 500 entreprises. Je n'ai jamais prospecté en entreprise ; je me renseigne sur les fournisseurs que je connaissais en magasin. Difficultés : pas d'expérience de l'appel sortant, pas de méthode d'organisation. Forces : connaissance des produits, sens du service, contact facile. Vigilance : légitimité face à des professionnels, méthode. Priorités : comprendre le métier et le bloc (C1 à C4), m'entraîner au téléphone (C3), construire un plan d'actions sur le cas Valvéo (C2).",
    "Je suis commercial{e} itinérant{e} pour une entreprise fictive de solutions d'impression et de gestion documentaire à Reims. Mon secteur : Marne et Ardennes, environ 2 000 entreprises de plus de 10 salariés, 160 clients. Veille : sites des concurrents et retours des clients. Je prospecte en porte-à-porte et par téléphone, environ 5 heures par semaine, avec le CRM de l'entreprise que je renseigne mal. Difficultés : beaucoup de déplacements pour peu de rendez-vous, objections sur le prix. Forces : expérience terrain, aisance relationnelle. Vigilance : organisation des tournées, saisie CRM. Priorités : organiser mon secteur (C2), mieux traiter les objections (C3), mesurer mes taux (C4).",
    "Je suis en reconversion, ancien{ne} conduct{/rice} de travaux, et je vise la vente de solutions d'isolation aux entreprises du bâtiment autour de Tours. Secteur visé : Indre-et-Loire, environ 800 entreprises du second œuvre. Je connais les chantiers et les produits, pas la prospection. Je me tiens informé{e} par la presse du bâtiment. Difficultés : je ne sais pas constituer un fichier ni écrire un e-mail de prospection. Forces : connaissance technique, réseau d'artisans, sens de l'organisation. Vigilance : rédaction, règles du RGPD. Priorités : fichier et cadre juridique (C3), veille réglementaire sur la rénovation énergétique (C1), plan d'actions (C2).",
    "Je suis chargé{e} d'affaires junior chez un intégrateur fictif d'automatismes industriels à Grenoble. Mon secteur : Isère et Savoie, environ 350 sites industriels, 45 clients. Ma veille : salons et quelques alertes sur les projets d'investissement. Je prospecte surtout sur recommandation et un peu sur un réseau social professionnel ; je n'ai pas de plan d'actions. Difficultés : cycles de vente longs, difficulté à joindre les décideurs. Forces : expertise technique, capacité d'analyse. Vigilance : régularité de la prospection, reporting. Priorités : SWOT et veille (C1), plan d'actions et objectifs (C2), tableau de bord (C4).",
    "Je travaille sur le cas Valvéo Industrie (entreprise fictive) dans le rôle de Léa ROUSSEL : secteur Drôme, Ardèche et sud Isère, 310 établissements agroalimentaires de plus de 10 salariés, 22 clients actifs (7 % de pénétration), lancement de FiltraCompact à 18 500 € HT. La veille actuelle se limite aux remontées de l'équipe ; la prospection n'est pas planifiée et le fichier n'est pas qualifié. Difficultés : faible notoriété face à trois concurrents, prix supérieur à l'importé. Forces : SAV reconnu, produit innovant. Vigilance : ciblage, budget. Priorités : SWOT du secteur (C1), plan d'actions chiffré (C2), script et fichier conforme (C3), tableau de bord (C4).",
  ],
  // 1 — C1 dispositif de veille
  [
    "Veille pour mon secteur de fournitures industrielles : axes marché (investissements des usines d'Auvergne), clients (agrandissements, changements de responsables maintenance), concurrents (prix et promotions de deux distributeurs), technologique (roulements connectés), réglementaire (règles de prospection). Sources : presse économique régionale, chambre de commerce, sites et catalogues des concurrents, réseau social professionnel, remontées des commerciaux terrain, appels du service client, salon régional de la maintenance, registres publics d'entreprises. Outils : alertes sur mots-clés, champ veille dans le CRM, 30 minutes le lundi. Fiche : date, source, fait, fiabilité, analyse, action. Diffusion en réunion du vendredi.",
    "Veille pour le froid pour les commerces : axes marché (ouvertures de commerces alimentaires), clients (rénovations de magasins), concurrents (offres de maintenance), technologique (nouveaux fluides et meubles à faible consommation), réglementaire (obligations sur les fluides frigorigènes et règles de prospection). Sources : presse professionnelle du froid, salon professionnel, fédération du commerce alimentaire, annonces de permis de construire, sites des concurrents, réseau social professionnel, observations lors de mes interventions, questions des clients. Outils : agrégateur de flux, fiche de veille dans le CRM. Je vérifie chaque information auprès de deux sources.",
    "Veille pour l'emballage carton : axes marché (croissance du commerce en ligne régional), clients (nouveaux entrepôts), concurrents (prix, délais, offres recyclées), technologique (emballages ajustés automatiquement), réglementaire (obligations sur les emballages et prospection électronique). Sources : presse logistique, salon de l'emballage, fédération professionnelle, avis d'implantation dans la presse régionale, sites des concurrents, réseau social professionnel, retours de l'ADV, registres publics. Outils : alertes, tableur partagé, synthèse mensuelle diffusée à l'équipe. Je ne récupère aucune information par des moyens douteux.",
    "Veille construite sur le secteur que je vise, les matériaux du bâtiment en Côte-d'Or : axes marché (rénovation énergétique), clients (artisans qui recrutent), concurrents (négoces et grandes surfaces professionnelles), technologique (nouveaux isolants), réglementaire (aides à la rénovation et règles de prospection). Sources : presse du bâtiment, fédération départementale, chambre de métiers, sites des négoces, salon régional, réseau social professionnel, annonces de chantiers publics, échanges avec d'anciens clients artisans. Outils : alertes et fiche de veille. Je relis tout résumé produit par une IA avant de l'utiliser.",
    "Veille pour l'impression et la gestion documentaire : axes marché (dématérialisation des PME), clients (déménagements, fusions), concurrents (offres de location, prix à la page), technologique (gestion électronique des documents, sécurité), réglementaire (facturation électronique entre entreprises, prospection). Sources : presse informatique, salon régional des entreprises, chambre de commerce, sites des concurrents, réseau social professionnel, appels d'offres publics, remontées des techniciens, avis des clients. Outils : alertes, CRM, réunion mensuelle. Fiche de veille avec action proposée et suite donnée.",
    "Veille pour l'isolation en Touraine : axes marché (volume de rénovation), clients (entreprises du second œuvre qui se développent), concurrents (distributeurs et fabricants), technologique (isolants biosourcés), réglementaire (règles de la rénovation énergétique et de la prospection). Sources : presse du bâtiment, fédérations, salon professionnel, données publiques sur les entreprises, sites des concurrents, réseau social professionnel, artisans de mon réseau, avis de marchés des collectivités. Outils : alertes, tableur, fiche hebdomadaire. Je diffuse une synthèse au responsable commercial.",
    "Veille pour les automatismes : axes marché (projets d'investissement industriel en Isère et Savoie), clients (extensions d'usines), concurrents (intégrateurs locaux et nationaux), technologique (cybersécurité industrielle, maintenance prédictive), réglementaire (sécurité des machines et prospection). Sources : presse industrielle, salon de l'industrie, agence régionale de développement, annonces d'investissement, sites des concurrents, réseau social professionnel, BOAMP pour les régies, remontées des automaticiens. Outils : alertes, agrégateur, champ veille du CRM, revue mensuelle avec le directeur technique.",
    "Valvéo, secteur Drôme-Ardèche-sud Isère : axes marché (investissements eau et énergie des industries agroalimentaires), clients (sites qui agrandissent ou ont des problèmes de rejets), concurrents (Hydrotec Process, Flowline Distribution, Pumpex Services), technologique (filtration, capteurs connectés), réglementaire (réutilisation des eaux, règles de prospection). Sources : presse agroalimentaire et de l'eau, salon régional, fédération des IAA, chambre de commerce, BOAMP, sites et catalogues des concurrents, réseau social professionnel, comptes rendus de visite, questions des clients à l'ADV. Outils : alertes, agrégateur, champ veille dans le CRM, 30 minutes par semaine. Fiche : date, source, fait, fiabilité, analyse, action, destinataires.",
  ],
  // 2 — C1 SWOT
  [
    "SWOT de mon distributeur de fournitures industrielles. Forces : stock local, livraison en 24 heures, conseil technique. Faiblesses : faible présence sur l'Allier, site internet peu à jour. Opportunités : relocalisation de quelques ateliers, besoin de réduire les arrêts machines. Menaces : vente en ligne à prix bas, budgets de maintenance serrés. Croisements : stock et délai face aux arrêts machines ; conseil face au prix en ligne. Axes : cibler les ateliers à forte cadence, argumenter le coût d'un arrêt, développer l'Allier. Question du jury préparée : pourquoi le site internet est-il une faiblesse ? Parce que c'est interne et que cela freine la prise de contact.",
    "SWOT de mon entreprise de froid pour les commerces. Forces : techniciens réactifs, contrats de maintenance. Faiblesses : pas de commercial dédié aux nouveaux clients, notoriété faible auprès des restaurants. Opportunités : rénovation des commerces, nouvelles exigences sur les fluides. Menaces : grands groupes nationaux, hausse des prix de l'énergie qui freine les investissements. Croisements : réactivité et rénovation ; contrats de maintenance pour fidéliser face aux grands groupes. Axes : prospecter les commerces en rénovation, vendre l'économie d'énergie, s'appuyer sur nos interventions pour détecter les projets.",
    "SWOT de mon fabricant d'emballages. Forces : fabrication locale, délais courts, petites séries. Faiblesses : prix plus élevés que les grands groupes, fichier non qualifié. Opportunités : commerce en ligne régional, demande d'emballages recyclés. Menaces : importations à bas prix, hausse du prix du papier. Croisements : délais courts et commerce en ligne ; petites séries recyclées face aux importations. Axes : cibler les entrepôts et vendeurs en ligne, mettre en avant le recyclé, requalifier le fichier. J'ai corrigé une erreur : le prix plus élevé est une faiblesse, pas une menace.",
    "SWOT réalisée sur le cas Valvéo, puisque je n'ai pas encore d'entreprise. Forces : SAV reconnu, FiltraCompact innovant, expertise. Faiblesses : 22 clients seulement sur 310 cibles, prix 15 % au-dessus de l'importé. Opportunités : volonté des IAA de réduire l'eau, délais de 14 semaines chez Hydrotec. Menaces : budgets contraints, implantation de Pumpex en maintenance, prix bas de Flowline. Croisements et axes : cibler les gros consommateurs d'eau, argumenter le coût global, créer des références locales. Je me suis entraîné{e} à justifier chaque classement à l'oral.",
    "SWOT de mon entreprise d'impression. Forces : techniciens locaux, offres de location complètes. Faiblesses : image d'entreprise du papier, CRM mal renseigné. Opportunités : facturation électronique entre entreprises, sécurisation des documents. Menaces : fournisseurs en ligne, baisse des volumes d'impression. Croisements : techniciens locaux et dématérialisation ; offre sécurisée face aux fournisseurs en ligne. Axes : vendre la gestion documentaire, cibler les PME de plus de 20 salariés, améliorer la saisie CRM. Questions du jury préparées sur la menace de la baisse des volumes.",
    "SWOT pour une offre d'isolation en Touraine. Forces : connaissance technique, réseau d'artisans, produits biosourcés. Faiblesses : marque peu connue, pas d'équipe de prospection. Opportunités : rénovation énergétique, recherche de matériaux durables. Menaces : évolutions fréquentes des aides, concurrence des grands distributeurs. Croisements : réseau d'artisans et rénovation ; produits biosourcés face aux grands distributeurs. Axes : prospecter les artisans qualifiés en rénovation, organiser des démonstrations, suivre de près la réglementation.",
    "SWOT de mon intégrateur d'automatismes. Forces : expertise, références dans l'agroalimentaire. Faiblesses : petite équipe, délais de réponse aux demandes. Opportunités : modernisation des usines, besoin de maintenance prédictive. Menaces : manque de techniciens sur le marché, cycles d'investissement longs. Croisements : références et modernisation ; expertise face aux cycles longs grâce à des diagnostics courts. Axes : proposer des audits d'une journée, cibler les usines qui investissent, renforcer la veille des projets. Chaque élément est relié à une fiche de veille.",
    "Matrice SWOT de Valvéo sur le secteur. Forces : qualité du SAV, conception propre, FiltraCompact. Faiblesses : 7 % de pénétration, prix supérieur de 15 % à Flowline, équipe réduite. Opportunités : réduction de la consommation d'eau recherchée, délais de 14 semaines chez Hydrotec. Menaces : budgets contraints, Pumpex implanté localement, prix bas de Flowline. Croisements : forces et opportunités, économies d'eau et SAV ; forces et menaces, coût global ; faiblesses et opportunités, démonstrations et références ; faiblesses et menaces, partenariat ou financement. Axes : cibler les filières laitière et conserverie, chiffrer le retour sur investissement, créer des sites pilotes.",
  ],
  // 3 — C2 segmentation et objectifs
  [
    "Segmentation de mes 420 cibles : activité (mécanique, agroalimentaire, plasturgie), taille, parc de machines, distance. Cible prioritaire : usines de plus de 50 salariés à forte cadence. Objectif : 3 ventes de contrats d'approvisionnement ; avec 30 % de signature, 10 devis ; avec 40 % de devis, 25 rendez-vous ; avec 12 % de rendez-vous, 209 personnes jointes ; avec 55 % de joignabilité, 380 appels. Objectif SMART : 25 rendez-vous auprès des usines de plus de 50 salariés du Puy-de-Dôme d'ici le 30 juin. Faisabilité : 380 appels à 6 minutes, 38 heures, soit 3 heures par semaine.",
    "Segmentation des commerces de l'Hérault : type (supérette, boucherie, restaurant), surface, âge des équipements, distance de notre agence. Cible prioritaire : supérettes et boucheries de plus de 10 ans d'équipement. Entonnoir inversé pour 5 ventes : 15 devis, 38 rendez-vous réalisés, 45 rendez-vous, 300 personnes jointes, 500 appels. Objectifs SMART : 45 rendez-vous d'ici fin septembre, 15 devis, 5 ventes. Je profite aussi de mes interventions pour repérer 2 projets par mois.",
    "Segmentation de 600 PME : activité (logistique, vente en ligne, agroalimentaire), effectif, volumes d'expédition estimés, client ou ancien client. Cible : entrepôts et vendeurs en ligne de 20 à 200 salariés. Pour 6 nouveaux clients avec 35 % de signature : 18 devis ; 40 % des rendez-vous en devis : 45 rendez-vous ; 15 % de rendez-vous : 300 joints ; 50 % de joignabilité : 600 appels, à répartir entre moi et un commercial. Objectifs SMART datés au trimestre.",
    "Sur le cas Valvéo : segmentation par filière, taille et consommation d'eau ; cible prioritaire les sites de plus de 20 salariés laitiers, fromagers, conserveries et boissons. Pour 4 ventes avec 33 % de signature : 12,1, donc 13 devis par prudence ; 35 % des rendez-vous réalisés donnent un devis : 35 rendez-vous réalisés ; 85 % honorés : 41 rendez-vous ; 14 % des joints : 293 personnes ; 55 % de joignabilité : 533 appels. Objectifs SMART : 41 rendez-vous du 1er avril au 30 juin 2027, 12 devis, 4 commandes. Faisabilité : environ 4 heures d'appels par semaine.",
    "Segmentation de mes 2 000 entreprises : effectif, activité à fort volume documentaire (cabinets, santé, transport), équipement en location ou non, échéance du contrat actuel. Cible : entreprises de 20 à 100 salariés dont le contrat arrive à échéance dans l'année. Objectif : 8 ventes ; signature 30 %, 27 devis ; devis 45 %, 60 rendez-vous ; prise de rendez-vous 15 %, 400 joints ; joignabilité 50 %, 800 appels sur le semestre. Objectifs SMART semestriels, avec un point mensuel.",
    "Segmentation des 800 entreprises du second œuvre : métier (plaquistes, menuisiers, entreprises générales), taille, activité en rénovation, qualification professionnelle. Cible : entreprises de 5 à 30 salariés spécialisées en rénovation. Objectif de 10 comptes ouverts ; 40 % de conversion des devis, 25 devis ; 50 % des rendez-vous en devis, 50 rendez-vous ; 20 % de prise de rendez-vous, 250 joints ; 60 % de joignabilité, 417 appels. Objectifs SMART à six mois.",
    "Segmentation de 350 sites industriels : filière, taille, niveau d'automatisation, projets connus. Cible : sites agroalimentaires et pharmaceutiques de plus de 100 salariés avec un projet de modernisation. Objectif : 3 affaires ; 25 % de signature, 12 offres ; 50 % des rendez-vous en offre, 24 rendez-vous ; 10 % de prise de rendez-vous, 240 joints ; 40 % de joignabilité, 600 appels, complétés par des recommandations. Objectifs SMART annuels découpés par trimestre.",
    "Valvéo : critères activité, taille, consommation d'eau, âge des installations, accessibilité, statut client. Cible prioritaire : 92 sites de plus de 20 salariés des filières laitière, fromagère, conserverie et boissons. Entonnoir inversé : 4 ventes / 0,33 = 12,1 devis ; 12 / 0,35 = 34,3, soit 35 rendez-vous réalisés ; 35 / 0,85 = 41,2, soit 41 à 42 rendez-vous ; 41 / 0,14 = 293 joints ; 293 / 0,55 = 533 appels. Objectifs SMART datés du 1er avril au 30 juin 2027. Faisabilité : 533 × 6 minutes = 53 heures, environ 4 heures par semaine.",
  ],
  // 4 — C2 plan d'actions et diaporama
  [
    "Plan d'actions du trimestre : 2 sessions d'appels de 1 h 30 par semaine, e-mail de présentation du service de stock dédié, visite d'usine avec un fournisseur partenaire, relance des anciens clients. Budget 3 000 € (déplacements, documentation, événement) : 120 € par rendez-vous. Planning sur 12 semaines. Indicateurs : appels, rendez-vous, devis, ventes. Diaporama de 10 diapositives : contexte, SWOT, cible, objectifs, entonnoir, actions, planning, budget, indicateurs, demande de validation.",
    "Plan d'actions : appels le mardi et le jeudi matin, repérage des projets pendant mes interventions, e-mail aux commerces en rénovation, journée portes ouvertes à l'agence avec démonstration de vitrines basse consommation. Budget 2 500 €, soit 56 € par rendez-vous. Planning trimestriel et organisation par zones (Montpellier, littoral, arrière-pays). Indicateurs de suivi prévus. Diaporama de 11 diapositives avec un message clé chacune.",
    "Plan d'actions : requalification du fichier en semaine 1, séquence de 3 e-mails, appels de relance par moi-même, présence au salon de la logistique, envoi d'échantillons recyclés aux 30 meilleures cibles. Budget 5 000 € dont 2 400 € pour le salon : 111 € par rendez-vous. Planning Gantt. Indicateurs : taux d'ouverture, rendez-vous, devis, commandes. Diaporama de 12 diapositives présenté à ma responsable.",
    "Plan d'actions sur le cas Valvéo : sessions d'appels deux fois par semaine, séquence de 3 e-mails, réseau social professionnel, journée de démonstration sur un site pilote, webinaire, recommandations des 22 clients. Budget 6 500 € HT : 159 € par rendez-vous, 1 625 € par vente. Planning de 13 semaines, organisation par zones. Diaporama de 11 diapositives : titre, contexte, SWOT, cible, objectifs, entonnoir, actions, planning, budget, indicateurs, validation.",
    "Plan d'actions du semestre : tournées regroupées par zone (Reims, Épernay, Charleville), appels de prise de rendez-vous le lundi, e-mail sur la facturation électronique, petit-déjeuner d'information chez un client, offre d'audit documentaire gratuit. Budget 4 000 € : 67 € par rendez-vous. Planning et organisation de l'agenda : prospection le lundi, rendez-vous du mardi au jeudi, reporting le vendredi. Diaporama de 10 diapositives.",
    "Plan d'actions de lancement : présentation aux artisans de mon réseau, démonstrations sur chantier, e-mail aux entreprises de rénovation, présence au salon régional du bâtiment, partenariat avec un négoce. Budget 3 500 € : 70 € par rendez-vous. Rétroplanning à partir de la date du salon. Indicateurs : rendez-vous, devis, comptes ouverts. Diaporama de 11 diapositives, plan validé en sous-groupe.",
    "Plan d'actions annuel découpé par trimestre : veille des projets, audits d'une journée, webinaire sur la maintenance prédictive, présence au salon de l'industrie, prospection ciblée des directeurs techniques sur un réseau social professionnel. Budget 8 000 € : 333 € par rendez-vous, cohérent avec la taille des affaires. Planning, responsables et indicateurs. Diaporama de 12 diapositives pour le directeur.",
    "Plan d'actions Valvéo T2 2027 : appels (2 × 2 h par semaine), séquence d'e-mails avec désinscription, prise de contact sur un réseau social, journée de démonstration en semaine 6 (2 400 €), webinaire en semaine 8 (600 €), outil d'e-mailing (300 €), documentation (1 200 €), déplacements (2 000 €) : 6 500 € HT. Coût par rendez-vous 159 €, par vente 1 625 €, soit 8,8 % du CA visé. Organisation : lundi et mardi matin appels, tournées par zone, vendredi CRM. Diaporama de 11 diapositives avec demande de validation.",
  ],
  // 5 — C3 fichier et RGPD
  [
    "Fiche prospect dans le CRM : raison sociale, SIRET, activité, effectif, parc de machines, interlocuteurs et fonctions, coordonnées professionnelles, source, statut, score, prochaine action. J'ai supprimé les numéros de portable personnels et les commentaires sans rapport avec l'activité. Base légale : intérêt légitime en B2B, information au premier contact, opposition enregistrée. Purge des contacts sans échange depuis plus de 3 ans. E-mails avec identité de l'entreprise et lien de désinscription.",
    "Fichier des commerces : nom, adresse, type, surface, équipement et âge, interlocuteur, téléphone professionnel, source. Je n'enregistre aucune information sur la vie privée des commerçants. Pour les petits commerçants, je vérifie qu'il s'agit bien de leur activité professionnelle. Information et opposition au premier appel, mention dans le CRM. Conservation limitée à 3 ans sans contact. Qualification par le besoin, le budget, le décideur et le calendrier.",
    "Mise en conformité du fichier acheté : vérification de l'origine et de l'information donnée aux personnes, suppression des contacts de plus de 3 ans sans échange, suppression des dates de naissance et d'une colonne de commentaires personnels, adresses génériques conservées. Base légale : intérêt légitime, opposition simple. E-mails avec lien de désinscription et identité de l'émetteur. Scoring en trois niveaux et statut dans le CRM.",
    "Sur le fichier Valvéo transmis : fiche avec raison sociale, SIRET, activité, effectif, consommation d'eau estimée, interlocuteurs et fonctions, coordonnées professionnelles, source, statut, score, prochaine action. Supprimés : dates de naissance et commentaire sur la vie privée (minimisation). Base légale : intérêt légitime (article 6.1.f), information (articles 13 et 14), opposition (article 21). Contacts de 2022 sans échange supprimés (3 ans au maximum). E-mails B2B en rapport avec la profession, avec identité et lien d'opposition.",
    "Fiche prospect dans notre CRM : entreprise, effectif, équipement d'impression actuel, échéance du contrat, interlocuteur et fonction, coordonnées professionnelles, source, statut. J'ai fusionné les doublons et supprimé les commentaires personnels de mes collègues. Base légale : intérêt légitime ; chaque e-mail indique qui nous sommes et permet de se désinscrire. Les oppositions sont cochées dans le CRM. Purge annuelle des prospects inactifs depuis 3 ans.",
    "Constitution du fichier à partir de données publiques sur les entreprises, de mon réseau et d'un salon. Fiche : entreprise, métier, taille, activité en rénovation, interlocuteur, coordonnées professionnelles, source. Pas de numéro personnel ni d'information privée. Information au premier contact et droit d'opposition. Je sais que les particuliers ne peuvent plus être démarchés par téléphone sans consentement préalable, mais ma cible est professionnelle.",
    "Fichier des sites industriels : société, site, effectif, filière, projets connus, organigramme simplifié (directeur technique, responsable maintenance), coordonnées professionnelles, source. Qualification par la méthode budget, autorité, besoin, calendrier. Suppression des données non nécessaires, conservation 3 ans sans contact. Vérification de l'origine des données d'un outil d'enrichissement avant tout import.",
    "Fichier Valvéo nettoyé et qualifié : 310 fiches, statut (suspect, prospect, piste qualifiée, opportunité), score de 1 à 3 selon la consommation d'eau et la taille, source indiquée. Données supprimées : dates de naissance, commentaires subjectifs. Contacts sans échange depuis plus de 3 ans supprimés. Information et lien d'opposition dans chaque e-mail, oppositions enregistrées dans le CRM. Base légale : intérêt légitime ; loi Informatique et libertés et RGPD.",
  ],
  // 6 — C3 appel et objections
  [
    "Standard : « Bonjour, prénom nom, distributeur de fournitures industrielles à Clermont-Ferrand. Qui s'occupe des achats de maintenance chez vous ? » Accroche : « Nous livrons en 24 heures les pièces qui évitent les arrêts de ligne ; je souhaitais savoir comment vous gérez vos urgences aujourd'hui. » Objections traitées : pas le temps (créneau de 15 minutes), documentation (je cible l'envoi et je rappelle), fournisseur (comparaison sans engagement), prix (coût d'un arrêt), six mois (date précise). Conclusion : mardi 10 h ou jeudi 15 h, confirmation par e-mail, saisie CRM.",
    "Standard : je demande le gérant ou le responsable du magasin et le meilleur moment pour l'appeler. Accroche : « Les vitrines de plus de 10 ans consomment souvent beaucoup ; je vous propose un diagnostic gratuit de votre installation. » Découverte : âge des équipements, pannes récentes, projets. Objections : fournisseur en place (je valorise et propose un second avis), prix (économies d'énergie), pas le temps (passage lors d'une intervention dans le quartier). Conclusion par alternative et SMS de confirmation professionnel.",
    "Standard : présentation claire et demande du responsable logistique. Accroche : « Nous fabriquons à Angers des emballages ajustés en petites séries livrés en 5 jours. » Questions : volumes, formats, problèmes de casse, délais actuels. Objections : déjà un fournisseur (comparatif sur un format), trop cher (coût de la casse et du transport), documentation (envoi d'échantillons ciblés et rappel daté), rappelez plus tard (date fixée). Rendez-vous proposé en visioconférence ou sur site, confirmé par invitation.",
    "Script sur le cas Valvéo, Fromagerie des Monts du Vercors : standard, « Léa ROUSSEL, Valvéo Industrie à Saint-Priest ; pourriez-vous m'indiquer qui est responsable de la production ? » Accroche : « Nous aidons les fromageries à réduire leur eau de lavage ; selon le fabricant, de 30 à 40 %, à vérifier chez vous. » Quatre questions de découverte. Objections : pas le temps, documentation, fournisseur, prix, six mois, toutes traitées sans insister. Conclusion : mardi 14 h ou jeudi 10 h, e-mail de confirmation, CRM.",
    "Script : standard (je demande le responsable administratif et financier), accroche sur la facturation électronique entre entreprises et la sécurité des documents, découverte (volumes, contrat actuel, échéance), objections (contrat en cours : je note l'échéance et propose un audit avant renouvellement ; prix : coût total à la page ; pas le temps : 20 minutes en visioconférence). Conclusion : deux créneaux, reformulation, invitation agenda, saisie CRM avec l'échéance du contrat.",
    "Script pour les artisans : appel tôt le matin ou en fin de journée, présentation simple, accroche « un isolant biosourcé qui se pose plus vite sur les chantiers de rénovation ». Découverte : types de chantiers, produits utilisés, problèmes rencontrés. Objections : « j'ai mon négoce » (je ne remplace pas le négoce, je propose une démonstration sur chantier), « c'est plus cher » (temps de pose), « pas le temps » (passage sur chantier de 15 minutes). Conclusion par alternative et confirmation.",
    "Script pour les directeurs techniques : standard avec demande du nom du directeur technique et de son assistante ; accroche sur un audit d'une journée qui identifie les causes d'arrêts ; découverte (taux de disponibilité, projets, budget, calendrier). Objections : « nous avons notre intégrateur » (second regard sur un point précis), « pas de budget cette année » (préparer le budget de l'an prochain), « envoyez une documentation » (cas client ciblé). Conclusion : rendez-vous de 45 minutes, confirmation écrite.",
    "Script Valvéo complet : présentation conforme au standard, accroche de 25 secondes sur les économies d'eau, découverte (volume, équipement, projets, décideur), réponses aux cinq objections : pas le temps, documentation, fournisseur, prix (pas de prix au téléphone, retour sur investissement en rendez-vous), six mois (comprendre la raison et fixer une date). Conclusion par alternative, reformulation du besoin, confirmation par e-mail avec invitation, saisie CRM du besoin, des objections, du rendez-vous et de la prochaine action.",
  ],
  // 7 — C3 multicanal
  [
    "E-mail : objet « Arrêts de ligne : vos pièces en 24 heures », accroche sur l'activité de l'usine, bénéfice, référence d'un client du même secteur, un seul appel à l'action (15 minutes au téléphone), signature complète, lien de désinscription. Séquence : J0 e-mail, J3 appel, J7 invitation sur un réseau social, J15 e-mail avec une fiche conseil. Profil professionnel refait. Journée « maintenance » avec un fournisseur. IA utilisée pour proposer des objets d'e-mail, jamais avec des données de clients.",
    "E-mail aux commerces en rénovation : objet personnalisé, bénéfice sur la consommation d'énergie, preuve par un commerce voisin équipé, appel à l'action (diagnostic gratuit), lien pour ne plus recevoir de messages. Séquence sur 15 jours avec appel et visite lors d'une intervention. Réseau social peu utilisé par ma cible : je privilégie les recommandations. Journée portes ouvertes à l'agence avec démonstration.",
    "E-mail : objet « Vos emballages ajustés en 5 jours », accroche sur la croissance du commerce en ligne, bénéfice (moins de casse et de vide), preuve (échantillon), appel à l'action, désinscription. Séquence : e-mail, appel, envoi d'échantillon, e-mail de relance. Profil professionnel orienté logistique, publication d'un cas client par mois. Salon de la logistique avec prise de rendez-vous préalable. IA pour des variantes de textes, relues et vérifiées.",
    "Sur le cas Valvéo : e-mail à la Laiterie du Haut-Vivarais, objet « Eau de lavage : réduire votre consommation », accroche liée à son activité, bénéfice prudemment chiffré, démonstration proposée, créneau de 20 minutes, identité de Valvéo et lien d'opposition. Séquence : J0 e-mail, J3 appel, J7 réseau social, J15 cas client. Journée de démonstration chez un client pilote. IA : aucune donnée personnelle saisie, faits vérifiés, transparence si un assistant répond.",
    "E-mail sur la facturation électronique : objet clair, accroche sur l'échéance réglementaire pour les entreprises, bénéfice (gain de temps, sécurité), preuve (client équipé), appel à l'action (audit gratuit), lien de désinscription. Séquence de 4 contacts sur 3 semaines. Profil professionnel avec des publications sur la dématérialisation. Petit-déjeuner d'information chez un client. Arrêt immédiat de la séquence en cas d'opposition.",
    "E-mail aux entreprises de rénovation : objet court, bénéfice du temps de pose, photo de chantier d'un artisan partenaire avec son accord, proposition de démonstration sur chantier, mentions de l'émetteur et lien d'opposition. Séquence avec appel et passage sur chantier. Présence sur un réseau social professionnel avec des conseils de pose. Salon régional du bâtiment avec rendez-vous pris à l'avance.",
    "E-mail aux directeurs techniques : objet « Disponibilité de vos lignes : un audit d'une journée », accroche sur un projet repéré dans la presse, référence dans la même filière, appel à l'action, désinscription. Séquence : e-mail, message personnalisé sur un réseau social, appel, webinaire sur la maintenance prédictive. Profil d'expert, publications techniques. IA pour résumer la veille, avec vérification des sources.",
    "Séquence Valvéo : J0 e-mail personnalisé et conforme, J3 appel en référence à l'e-mail, J7 invitation personnalisée sur un réseau social professionnel, J15 e-mail avec un cas client et invitation à la journée de démonstration. Social selling : profil orienté eau et filtration, réseau de responsables production, qualité et maintenance, contenu utile chaque semaine. Journée de démonstration : invitation 4 semaines avant, déroulé, relance sous 48 heures. IA : variantes de messages relues, aucune donnée de prospect dans un outil non validé.",
  ],
  // 8 — C4 tableau de bord
  [
    "Mon trimestre : 380 appels, 205 joints (54 %), 22 rendez-vous (10,7 % des joints), 19 réalisés (86 %), 8 devis (42 %), 2 ventes (25 %). Objectif : 3 ventes, atteinte 67 %. Coût : 3 300 € pour 3 000 € prévus, 174 € par rendez-vous réalisé, 1 650 € par client. Tableau : objectif, réalisé, écart en valeur et en %, alerte. Entonnoir de conversion et histogramme. Synthèse : l'amont tient, la prise de rendez-vous et la signature sont à travailler.",
    "Mes indicateurs sur le trimestre : 480 appels, 300 joints (62,5 %), 40 rendez-vous (13,3 %), 36 réalisés (90 %), 14 devis (38,9 %), 4 ventes (28,6 %) pour 5 visées (80 %). Coût 2 500 €, 69 € par rendez-vous réalisé. Panier moyen 9 500 €. Tableau avec code couleur et entonnoir. Commentaire : bonne joignabilité grâce aux appels du matin, signature en dessous de l'objectif.",
    "Tableau de bord : 600 appels, 290 joints (48,3 %), 41 rendez-vous (14,1 %), 33 réalisés (80,5 %), 14 devis (42,4 %), 5 commandes (35,7 %) pour 6 visées. Taux d'atteinte 83 %. Coût 5 400 € pour 5 000 €, 164 € par rendez-vous réalisé, 1 080 € par client. Visualisations : entonnoir, jauge. Synthèse en 5 lignes à ma responsable, avec le dépassement de budget en rouge.",
    "Sur le cas Valvéo : joignabilité 286 / 520 = 55 % ; rendez-vous 41 / 286 = 14,3 % ; réalisation 34 / 41 = 82,9 % ; devis 13 / 34 = 38,2 % ; signature 4 / 13 = 30,8 %. Panier moyen 18 500 € HT ; coût par rendez-vous réalisé 211,8 € ; coût d'acquisition 1 800 € ; atteinte 80 %. Tableau : ventes −1 (−20 %), CA −18 500 € (−20 %), budget +700 € (+10,8 %). Entonnoir et histogramme objectif / réalisé.",
    "Semestre : 800 appels, 400 joints (50 %), 58 rendez-vous (14,5 %), 50 réalisés (86,2 %), 22 devis (44 %), 7 ventes (31,8 %) pour 8 visées, atteinte 87,5 %. Coût 4 300 € pour 4 000 €, 86 € par rendez-vous réalisé. Tableau mis à jour chaque vendredi depuis le CRM. Visualisation par zone pour comparer Reims, Épernay et Charleville. Synthèse : Charleville sous-performe, déplacements coûteux.",
    "Tableau de bord des six premiers mois : 420 appels, 250 joints (59,5 %), 52 rendez-vous (20,8 %), 47 réalisés (90,4 %), 23 devis (48,9 %), 9 comptes ouverts (39,1 %) pour 10 visés. Coût 3 700 €, 79 € par rendez-vous réalisé, 411 € par compte. Histogramme objectif / réalisé et entonnoir. Commentaire : très bons résultats en démonstration sur chantier.",
    "Indicateurs annuels : 600 appels, 230 joints (38,3 %), 21 rendez-vous (9,1 %), 20 réalisés (95 %), 10 offres (50 %), 2 affaires (20 %) pour 3 visées. Atteinte 67 %. Coût 8 600 €, 430 € par rendez-vous réalisé, 4 300 € par affaire. Le cycle moyen de 7 mois apparaît dans le tableau. Visualisations : entonnoir et suivi mensuel. Synthèse : difficulté à joindre les décideurs.",
    "Tableau de bord Valvéo T1 2027 complet : appels 520, joints 286 (55 %), rendez-vous 41 pour 41 (100 %), réalisés 34 (82,9 %), devis 13 pour 12 (+8,3 %), commandes 4 pour 5 (−20 %), CA 74 000 € pour 92 500 € (80 %), budget 7 200 € pour 6 500 € (+10,8 %), coût par rendez-vous réalisé 211,8 €, coût d'acquisition 1 800 €. Alertes sur les ventes, le CA et le budget. Synthèse : l'amont est conforme, la perte se joue à la signature.",
  ],
  // 9 — C4 écarts et actions correctives
  [
    "Écarts : une vente manquante et un taux de rendez-vous faible (10,7 %). Causes par les 5 pourquoi : accroche trop centrée sur le produit, appels l'après-midi quand les responsables sont en atelier. Actions : nouvelle accroche sur le coût d'un arrêt (impact fort, effort faible), appels de 8 h à 10 h, relance des devis à J+3, visite d'usine commune avec un fournisseur. Responsables, échéances et indicateurs fixés. Compte rendu à mon responsable avec trois messages clés.",
    "Écarts : signature à 28,6 % pour 33 % visés. Causes : devis envoyés sans visite, absence de chiffrage des économies d'énergie. Actions : devis remis en main propre avec calcul d'économies, relance à J+5, offre de maintenance incluse la première année, suivi mensuel. Cycle planifier, faire, vérifier, agir sur deux mois. Compte rendu écrit et oral au gérant.",
    "Écarts : 5 commandes pour 6, budget dépassé de 8 %. Causes : salon coûteux pour peu de rendez-vous, échantillons envoyés sans rappel. Actions : rendez-vous pris avant le salon, rappel systématique 3 jours après l'échantillon, recentrage sur les vendeurs en ligne, réduction des envois non ciblés. Priorisation impact et effort, indicateurs suivis chaque semaine. Compte rendu chiffré à ma responsable.",
    "Sur le cas Valvéo : décrochage à la signature (30,8 %) et 17 % de rendez-vous non honorés ; impact 18 500 € HT et 4 contrats de maintenance. Causes : comparaison sur le prix d'achat, retour sur investissement non chiffré, relances tardives, rendez-vous pris trop tôt. Actions : chiffrer le retour sur investissement, relancer à J+3 et J+10, confirmer à J−2, regrouper les tournées, étudier une offre de financement. Suivi hebdomadaire et compte rendu à Claire FONTANEL.",
    "Écarts : Charleville sous-performe et coûte cher en déplacements. Causes : tournées mal regroupées, prospects trop petits. Actions : premiers rendez-vous en visioconférence pour Charleville, tournées d'une journée complète, ciblage des entreprises de plus de 20 salariés, test d'un e-mail sur la facturation électronique. Indicateurs : coût par rendez-vous, taux de devis. Compte rendu mensuel.",
    "Écarts : un compte manquant sur dix. Causes : relances oubliées après les démonstrations. Actions : relance programmée dans le CRM à J+2 et J+7 après chaque démonstration, fiche récapitulative remise à l'artisan, partenariat renforcé avec le négoce. Mise en œuvre immédiate et revue toutes les deux semaines. Compte rendu au responsable commercial.",
    "Écarts : joignabilité faible (38 %) et cycle long. Causes : appels au standard aux mauvais horaires, absence de contacts directs. Actions : prise de contact par recommandation et réseau social avant l'appel, appels en début de matinée, audits d'une journée pour raccourcir le cycle, webinaire trimestriel. Priorisées par impact et effort, avec indicateurs. Compte rendu au directeur avec demande de budget.",
    "Analyse Valvéo : l'amont de l'entonnoir est conforme, la perte se joue à la signature et aux rendez-vous non honorés ; frais de déplacement au-dessus du prévu. Actions priorisées : retour sur investissement chiffré dans chaque devis, relance à J+3 et J+10, confirmation des rendez-vous à J−2 et rappel la veille, regroupement des tournées et visioconférence pour les premiers rendez-vous éloignés. Mise en œuvre en cycle planifier, faire, vérifier, agir, revue hebdomadaire. Compte rendu : résultats, écarts, causes, actions, demandes.",
  ],
];

const BILANS_PERSONNELS = [
  "Ce travail m'a surtout appris à chiffrer avant de décider.",
  "Le plus difficile a été de tenir dans le temps imparti ; je reprendrai le document pour mon portfolio d'épreuve.",
  "J'ai présenté ma production en classe virtuelle et intégré les deux remarques de la formatrice.",
  "Cette production servira directement pour l'évaluation finale.",
  "J'ai comparé mon travail avec celui d'un autre stagiaire en sous-groupe, ce qui m'a fait corriger un oubli.",
  "La correction m'a permis de repérer une erreur de classement que je ne referai plus.",
  "J'avais des doutes sur ce sujet en arrivant, je me sens maintenant capable de le refaire seul{e}.",
  "Je me suis appuyé{e} sur le modèle fourni dans la boîte à outils du support.",
  "Je n'ai pas eu le temps de soigner la mise en forme, mais le fond est complet.",
  "J'ai posé une question dans la conversation pendant la classe virtuelle, ce qui m'a évité de partir dans la mauvaise direction.",
  "Je vais appliquer cette méthode dès la semaine prochaine sur mon secteur.",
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
  const c = t.match(/\bC([1-4])\b/);
  if (c) {
    const k = parseInt(c[1], 10);
    if (k === 1) return /SWOT|concurren/i.test(t) ? 2 : 1;
    if (k === 2) return /diaporama|budget|plan d'actions/i.test(t) && !/segment|objectif/i.test(t) ? 4 : 3;
    if (k === 3) return /t[ée]l[ée]phon|objection|script/i.test(t) ? 6 : /e-mail|multicanal|r[ée]seau|salon/i.test(t) ? 7 : 5;
    return /correcti|[ée]cart/i.test(t) ? 9 : 8;
  }
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickNTCB1ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isNTCB1Formation(intitule, code)) return null;
  const fem = isFeminin(s.civilite, s.prenom);
  const bloc = blocExercice(contexte || "", exerciceIdx);

  // Production tirée par permutation du rang du stagiaire, avec le même décalage pour toutes les
  // banques : un stagiaire garde le même terrain d'un exercice à l'autre, et sur un groupe de
  // 8 stagiaires les 8 productions d'un même exercice sont toutes différentes. Le bilan personnel
  // change d'un exercice à l'autre. L'entreprise du stagiaire est citée quand elle est renseignée.
  const pool = EXERCICES_PRODUCTIONS[bloc];
  const production = pool[rang(stagiaireIdx, 3, pool.length)];
  const bilan = BILANS_PERSONNELS[rang(stagiaireIdx, bloc + 11, BILANS_PERSONNELS.length)];
  const entreprise = (s.entreprise || "").trim();
  const contexteEnt = entreprise && entreprise.toLowerCase() !== "entreprise"
    ? `J'ai rattaché l'exercice à la situation de ${entreprise}. `
    : "";
  return accorder(`${contexteEnt}${production} ${bilan}`, fem);
}

// ============================================================
// ÉVALUATION DES BESOINS — réponses humanisées, une par stagiaire
// ============================================================

const BESOINS_DIPLOMES = [
  "BTS Négociation et digitalisation de la relation client",
  "BTS Management commercial opérationnel",
  "Baccalauréat professionnel Métiers du commerce et de la vente",
  "BTS Maintenance des systèmes, puis huit ans de maintenance industrielle",
  "Baccalauréat STMG, puis cinq ans de vente en magasin",
  "DUT Techniques de commercialisation",
  "BTS Conception et réalisation de systèmes automatiques",
  "Licence professionnelle Commerce et distribution",
  "Baccalauréat professionnel Technicien du froid et du conditionnement d'air",
  "BTS Bâtiment, puis dix ans de conduite de travaux",
  "Baccalauréat général, puis six ans d'assistanat commercial",
  "Titre professionnel Vendeur conseil en magasin",
  "BTS Support à l'action managériale",
  "Licence d'économie et gestion",
  "Aucun diplôme dans le domaine : douze ans d'expérience en atelier, puis chef d'équipe",
  "Diplôme d'études supérieures obtenu à l'étranger, en cours de reconnaissance",
  "BTS Électrotechnique",
  "Licence professionnelle Technico-commercial",
  "Baccalauréat technologique STI2D, puis technicien de maintenance",
  "Titre professionnel Conseiller relation client à distance",
  "BTS Gestion de la PME",
  "Master en sciences de gestion, reconversion vers la vente",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir les supports avant chaque classe virtuelle.",
  "Non, aucune situation de handicap déclarée. Des pauses régulières loin de l'écran me conviennent.",
  "Non. Je porte un appareil auditif léger ; un micro-casque et les sous-titres de la visioconférence me suffisent.",
  "Non, pas de handicap. Je suis peu à l'aise avec la visioconférence ; le test technique avant la session me rassure.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter le référent handicap à tout moment.",
  "Non. Je souhaite seulement disposer des modèles en version numérique pour les réutiliser.",
  "Non, aucune situation de handicap. J'ai un seul écran, je m'organiserai pour alterner la visioconférence et mes documents.",
  "Non. Je préfère avoir les supports en PDF pour les annoter.",
  "Non, pas de besoin particulier. Le référent handicap m'a été présenté lors de l'entretien préalable.",
  "Non. Aucune situation de handicap ; je signalerai au formateur toute difficulté éventuelle.",
];

const BESOINS_DISPOS = [
  "Je suis disponible pour les 10 classes virtuelles sur les trois semaines, de <strong>09h00 à 12h30</strong>, et je réserve les après-midi nécessaires au travail sur la plateforme.",
  "Mon employeur a libéré les matinées des classes virtuelles (<strong>09h00 – 12h30</strong>) pendant trois semaines, et une salle au calme pour les suivre.",
  "Je suis disponible les matinées de formation des trois semaines (<strong>09h00 – 12h30</strong>) et je prévois deux heures par semaine pour les travaux en ligne.",
  "Je peux suivre l'intégralité des classes virtuelles sur les trois semaines, de <strong>09h00 à 12h30</strong>, avec une connexion stable.",
  "Je suis disponible sur les trois semaines (<strong>09h00 – 12h30</strong> les jours de classe virtuelle). Un collègue assure mes appels urgents pendant les séances.",
  "Disponibilité complète sur les trois semaines (<strong>09h00 – 12h30</strong>). Je suivrai les classes virtuelles depuis mon domicile, au calme.",
  "Les jours de classe virtuelle des trois semaines, je suis disponible de <strong>09h00 à 12h30</strong> ; ma messagerie sera coupée pendant les séances.",
  "Je suis disponible de <strong>09h00 à 12h30</strong> pour les classes virtuelles des trois semaines ; je travaillerai les exercices en fin de journée.",
  "Je suivrai les classes virtuelles sur trois semaines (<strong>09h00 – 12h30</strong>) et je prévois de refaire les simulations d'appels avec un proche.",
  "Aucune contrainte sur les matinées (<strong>09h00 – 12h30</strong>) des trois semaines. J'ai vérifié la caméra, le micro et le partage d'écran.",
];

/** Réponses d'évaluation des besoins propres au bloc 1 NTC, différentes pour chaque stagiaire. */
export function getNTCB1EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = ntcb1Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilNTCB1(idx, s.nom, s.prenom);
  const pick = (arr: string[], sel: number) => accorder(arr[rang(base, sel, arr.length)], fem);
  const ent = (txt: string) =>
    accorder(
      txt
        .replace(/\{ref\}/g, fem ? "référente" : "référent")
        .replace(/\{x_sal\}/g, fem ? "la salariée" : "le salarié"),
      fem,
    );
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
      ? "Formation financée par l'employeur au titre du plan de développement des compétences, avec une prise en charge possible par son OPCO selon ses critères."
      : "Formation financée par le compte personnel de formation, à titre personnel ou avec une aide de France Travail selon la situation de la personne.",
    projetPro: ent(profil.projet),
    handicap: pick(BESOINS_HANDICAP, 6),
    // Les disponibilités suivent le nom du stagiaire : elles sont aussi lues hors de la session
    // (getDisponibilitesAnswer), sans rang, et doivent rester identiques partout.
    disponibilites: accorder(BESOINS_DISPOS[seed % BESOINS_DISPOS.length], fem),
  };
}
