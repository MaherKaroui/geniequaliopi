// ---------------------------------------------------------------------------
// « Négocier une solution technique et commerciale et consolider l'expérience client – Bloc 2 du
// titre professionnel Négociateur technico-commercial (RNCP39063) » — moteur de réponses HUMANISÉES
// 100 % statique (aucun appel IA / réseau).
// Chaque stagiaire reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par stagiaire (besoin, objectif, projet, attentes…), puis
//     parcours / diplôme, handicap et disponibilités tirés à part
//   • test de positionnement de DÉBUT (10 questions ouvertes, dans l'ordre des exercices 1 à 10,
//     12 variantes)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées, 12 variantes)
//   • mises en situation (copie du stagiaire, 8 productions par exercice + bilan personnel)
// Le choix suit le rang du stagiaire dans la session par une permutation (sinon l'empreinte du nom) :
// deux stagiaires d'un même groupe (jusqu'à la taille de la banque) n'ont jamais la même réponse.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// Les entreprises, les personnes et les chiffres cités dans les copies sont fictifs.
// ---------------------------------------------------------------------------

const normalize = (s: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour le bloc 2 du TP Négociateur technico-commercial (RNCP39063BC02) — choisi par l'INTITULÉ :
 * « bloc 2 » + « négociateur technico-commercial » (ou RNCP39063), ou le code de bloc RNCP39063BC02.
 * Le TP complet (RNCP39063 seul), le bloc 1 et les autres formations commerciales ne sont pas concernés.
 */
export function isNTCB2Formation(intitule?: string, code?: string): boolean {
  const c = normalize(code || "").replace(/\s/g, "");
  if (/^RNCP39063BC0?2$/.test(c)) return true;
  const t = normalize(intitule || "").toLowerCase().replace(/[‐‑–—]/g, "-");
  if (/rncp\s?39063\s?bc\s?0?2\b/.test(t)) return true;
  const bloc2 = /\bbloc\s*(?:n\s*[°o]?\s*)?0?2\b/.test(t);
  const ntc = /negociateur technico|technico-commercial|technico commercial|rncp\s?39063/.test(t);
  return bloc2 && ntc;
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function ntcb2Seed(nom?: string, prenom?: string): number {
  const src = normalize(nom) + "|" + normalize(prenom) + "|NTCB2";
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
 * {er} → ère (sinon er) ; {eur} → euse (sinon eur) ; {al} → ale (sinon al) ; {elle} → elle (sinon il)
 */
function accorder(txt: string, fem: boolean): string {
  return txt
    .replace(/\{er\}/g, fem ? "ère" : "er")
    .replace(/\{eur\}/g, fem ? "euse" : "eur")
    .replace(/\{\/rice\}/g, fem ? "rice" : "eur")
    .replace(/\{if\}/g, fem ? "ive" : "if")
    .replace(/\{al\}/g, fem ? "ale" : "al")
    .replace(/\{elle\}/g, fem ? "elle" : "il")
    .replace(/\{ne\}/g, fem ? "ne" : "")
    .replace(/\{le\}/g, fem ? "le" : "")
    .replace(/\{e\}/g, fem ? "e" : "");
}

const PAS = [1, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59];
const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));

/**
 * Rang dans une banque de n réponses : permutation de l'indice du stagiaire.
 * Pour n stagiaires consécutifs, les n rangs sont tous différents ; `sel` change le pas et le
 * décalage, ce qui décorrèle les questions (et les champs) entre eux.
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
  typeof idx === "number" && idx >= 0 ? idx : ntcb2Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation (exercices 1 à 10) :
// 1 présentation de l'entreprise, 2 analyse du besoin, 3 préparation de la négociation, 4 bilan,
// 5 réclamation et fidélisation, 6 chiffrage et proposition, 7 objections, prix et délais de paiement,
// 8 conclure et formaliser, 9 SWOT et plan d'actions, 10 optimisation de la relation client
// ---------------------------------------------------------------------------
export const NTCB2_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Quelle est votre expérience de la vente ou du conseil technique, et comment présenteriez-vous une entreprise à un nouveau client ?", reponseAttendue: "Expériences commerciales ou techniques concrètes, points forts et axes de progrès ; présentation structurée de l'entreprise : identité, offre, clients, preuves, différence, adaptée à l'interlocuteur." },
    { question: "Comment faites-vous pour comprendre le besoin réel d'un client professionnel avant de lui proposer une solution ?", reponseAttendue: "Préparation, identification du centre de décision, questionnement en entonnoir, questions ouvertes, écoute active, reformulation, motivations (SONCAS), formalisation dans un cahier des charges validé." },
    { question: "Comment préparez-vous une négociation commerciale ?", reponseAttendue: "Objectifs idéal, réaliste et plancher ; solution de repli (MESORE) des deux parties ; liste des concessions chiffrées et des contreparties ; profil des interlocuteurs ; plan d'entretien." },
    { question: "Comment suivez-vous vos résultats commerciaux et comment en rendez-vous compte ?", reponseAttendue: "Indicateurs (chiffre d'affaires, taux de réalisation, taux de transformation, panier moyen, marge), analyse des écarts et de leurs causes, actions correctives, compte rendu factuel et chiffré à la hiérarchie." },
    { question: "Comment réagissez-vous face à un client mécontent qui fait une réclamation ?", reponseAttendue: "Accuser réception, écouter et reformuler, vérifier les faits, analyser la cause, proposer une solution et un geste proportionné, informer les services, rappeler le client, tracer dans le CRM." },
    { question: "Comment calculez-vous une marge, un taux de marque et le prix d'une proposition commerciale ?", reponseAttendue: "Marge = prix de vente HT − coût ; taux de marge = marge / coût ; taux de marque = marge / prix de vente HT ; prix plancher ; TVA ; coût global et retour sur investissement ; structure de la proposition et conditions." },
    { question: "Que répondez-vous à un client qui dit « c'est trop cher » ou qui demande un paiement à 90 jours ?", reponseAttendue: "Accueillir, questionner, reformuler, répondre par la valeur et le coût global, ne jamais concéder sans contrepartie ; délai de paiement plafonné à 60 jours à compter de la date d'émission de la facture ou 45 jours fin de mois (Code de commerce, L441-10)." },
    { question: "Comment concluez-vous une vente et à quel moment le contrat est-il conclu ?", reponseAttendue: "Signaux d'achat, récapitulatif, question de conclusion, bon de commande ou rendez-vous de conclusion ; contrat formé par la rencontre d'une offre et d'une acceptation ; conditions générales ; signature électronique ; transmission interne." },
    { question: "Connaissez-vous la matrice SWOT ? Comment l'utiliseriez-vous pour ajuster votre activité ?", reponseAttendue: "Forces et faiblesses (internes), opportunités et menaces (externes), croisement en axes d'action, plan d'actions daté et mesurable, présentation argumentée." },
    { question: "Quels outils et quelles actions utilisez-vous pour fidéliser un client et suivre sa satisfaction ?", reponseAttendue: "CRM à jour, segmentation ABC, mesure de la satisfaction (NPS, CSAT), revues de compte, contrats de service, traitement des réclamations, respect du RGPD dans les fichiers clients." },
  ],
  fin: [
    { question: "Présentez Hydralis Équipements en deux minutes à un nouveau client et dites ce que vous avez appris sur votre propre image professionnelle.", reponseAttendue: "Pitch structuré (identité, offre, clients, preuves, différence, question d'ouverture), supports adaptés, image en visioconférence, déontologie (pas de dénigrement), points de progrès identifiés." },
    { question: "Expliquez comment vous avez analysé le besoin de Plastiques de l'Oise et rédigé le cahier des charges.", reponseAttendue: "Centre de décision (utilisatrice, acheteur, décideur), besoins exprimé, réel et latent, SONCAS par interlocuteur, questions ouvertes complémentaires, cahier des charges fonctionnel avec critères, niveaux et contraintes, validé par le client." },
    { question: "Comment avez-vous préparé la négociation avec Plastiques de l'Oise (objectifs, prix plancher, concessions) ?", reponseAttendue: "Calcul de la marge et du taux de marque, prix plancher, objectifs idéal / réaliste / plancher, MESORE des deux parties, concessions chiffrées contre contreparties, plan d'entretien." },
    { question: "Présentez le bilan de l'affaire et de votre trimestre : indicateurs, écarts et actions.", reponseAttendue: "Taux de réalisation, taux de transformation, panier moyen calculés juste ; écarts et causes ; actions correctives mesurables ; compte rendu factuel à la directrice commerciale." },
    { question: "Comment avez-vous traité la réclamation de Plastiques de l'Oise et consolidé la relation ?", reponseAttendue: "Accusé de réception, écoute, vérification des faits, réponse écrite, geste proportionné, traçabilité CRM avec données minimisées, actions de fidélisation et indicateurs (CSAT, délais d'intervention)." },
    { question: "Présentez le chiffrage et la structure de votre proposition technique et commerciale.", reponseAttendue: "Marges et taux par ligne et au total, montant TTC, économie annuelle et retour sur investissement, sommaire de la proposition, page conditions (validité de l'offre, paiement, pénalités, indemnité de 40 €, conditions générales de vente)." },
    { question: "Comment avez-vous traité les objections et la demande de paiement à 90 jours ?", reponseAttendue: "Méthode accueillir-questionner-reformuler-répondre-vérifier ; comparaison à périmètre égal et coût global ; concessions contre contreparties ; refus argumenté au-delà du plafond légal (L441-10) et échéancier proposé ; conclusion." },
    { question: "Comment avez-vous conclu et formalisé l'accord avec Plastiques de l'Oise ?", reponseAttendue: "Offre et acceptation (Code civil, 1113 et 1118), conditions générales contradictoires (1119), délais de paiement conformes, signature électronique (1366-1367, eIDAS), transmission à l'administration des ventes et au service technique, CRM à jour." },
    { question: "Présentez votre matrice SWOT et le plan d'actions que vous en tirez.", reponseAttendue: "Facteurs internes et externes bien distingués, croisement en quatre axes, plan d'actions avec cible, échéance et indicateur, réponses préparées aux questions du jury." },
    { question: "Présentez votre diaporama sur l'optimisation de la relation client : diagnostic, NPS, actions et données personnelles.", reponseAttendue: "NPS calculé et interprété, irritants et risques, cinq actions chiffrées avec indicateurs, CRM, règles RGPD (minimisation, durées de conservation, droit d'opposition), plan en 10 diapositives." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// Le score suit le contenu : 0 = ne sait pas ou se trompe, 0,5 = notion partielle, 1 = juste.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — expérience et présentation de l'entreprise
  [
    ["J'ai surtout travaillé en magasin ; pour présenter une entreprise, je dirais son nom et ce qu'elle vend.", 0.5],
    ["Je n'ai jamais vendu ; je présenterais l'entreprise en lisant sa plaquette.", 0],
    ["Technicien de maintenance pendant huit ans, je conseillais déjà les clients ; je commencerais par l'histoire de l'entreprise.", 0.5],
    ["Je vends des fournitures par téléphone ; je présente l'entreprise en citant nos marques et nos délais.", 0.5],
    ["Je ne sais pas trop, j'improviserais selon le client.", 0],
    ["J'ai fait un stage commercial ; je dirais qui nous sommes, ce que nous faisons et pour quels clients, sans vraiment de preuves.", 0.5],
    ["Je présenterais tous nos produits un par un pour que le client choisisse.", 0],
    ["Commercial{e} sédentaire depuis deux ans ; je présente l'entreprise, nos références clients et ce qui nous distingue, puis je pose une question au client.", 1],
    ["J'ai été vend{eur} en négoce de matériaux ; je parle surtout des prix et des promotions.", 0],
    ["Je n'ai pas d'expérience de vente ; j'ai l'habitude de parler en réunion d'équipe.", 0],
    ["Je présente l'entreprise par son ancienneté et son chiffre d'affaires, c'est ce qui rassure.", 0.5],
    ["Je préfère laisser le client parler, je présente l'entreprise seulement s'il le demande.", 0],
  ],
  // Q2 — comprendre le besoin
  [
    ["Je lui demande ce qu'il veut acheter et son budget.", 0.5],
    ["Je lui propose notre produit le plus vendu, il convient à la plupart des clients.", 0],
    ["Je pose des questions sur son installation et ses problèmes, mais je ne sais pas qui décide.", 0.5],
    ["Je ne sais pas, j'attends qu'il me dise ce dont il a besoin.", 0],
    ["J'écoute, je reformule et je vérifie qui intervient dans la décision avant de proposer quoi que ce soit.", 1],
    ["Je regarde ce qu'il a acheté avant et je propose la même chose.", 0],
    ["Je pose des questions fermées pour aller vite.", 0],
    ["Je visite le site et je note les problèmes techniques ; je ne rédige pas de cahier des charges.", 0.5],
    ["J'envoie un questionnaire par mail et je fais l'offre à partir des réponses.", 0.5],
    ["J'ai entendu parler de la méthode SONCAS, sans savoir l'appliquer.", 0.5],
    ["Je propose directement le prix le plus bas pour être sûr{e} de gagner.", 0],
    ["Je demande au client de m'envoyer son cahier des charges.", 0.5],
  ],
  // Q3 — préparer une négociation
  [
    ["Je ne prépare pas vraiment, je m'adapte pendant l'entretien.", 0],
    ["Je prépare mon prix et la remise maximale que je peux faire.", 0.5],
    ["Je relis l'offre et je prépare quelques arguments.", 0.5],
    ["Je ne connais pas les techniques de négociation.", 0],
    ["Je fixe un objectif et un prix minimum, et je liste ce que je peux céder et ce que je demande en échange.", 1],
    ["Je demande à mon responsable jusqu'où je peux descendre.", 0.5],
    ["Je prépare une remise de 10 % au cas où.", 0],
    ["Je cherche des informations sur la concurrence pour m'aligner.", 0.5],
    ["Je prépare un argumentaire, mais je n'ai jamais pensé aux contreparties.", 0.5],
    ["Je pense qu'il faut toujours accepter ce que demande le client pour le garder.", 0],
    ["Je prépare les documents techniques et je laisse le prix à mon responsable.", 0],
    ["Je fais une liste de questions à poser à l'acheteur.", 0.5],
  ],
  // Q4 — suivre ses résultats et rendre compte
  [
    ["Je regarde mon chiffre d'affaires en fin de mois.", 0.5],
    ["Je n'ai jamais eu d'objectifs chiffrés.", 0],
    ["Je fais un point oral avec mon responsable quand il le demande.", 0],
    ["Je suis mon chiffre d'affaires et mon nombre de visites dans un tableau, sans calculer de taux.", 0.5],
    ["Je ne sais pas ce qu'est un taux de transformation.", 0],
    ["Je compare mon réalisé à mon objectif et j'explique les écarts dans un compte rendu mensuel avec mes actions.", 1],
    ["Je remplis le CRM, mais je ne l'utilise pas pour analyser.", 0.5],
    ["Je compte mes commandes, c'est l'essentiel.", 0],
    ["Je fais un compte rendu après chaque visite, surtout pour la mémoire.", 0.5],
    ["Je préfère ne pas parler des mauvais résultats.", 0],
    ["Je connais le panier moyen, je le calcule parfois.", 0.5],
    ["Je n'ai pas encore travaillé avec des indicateurs.", 0],
  ],
  // Q5 — client mécontent
  [
    ["Je m'excuse et je lui propose une remise.", 0.5],
    ["Je lui explique que ce n'est pas de ma faute mais celle du service technique.", 0],
    ["Je l'écoute, je note et je transmets au service concerné.", 0.5],
    ["Je ne sais pas, je passerais la main à mon responsable.", 0],
    ["J'écoute sans l'interrompre, je reformule, je vérifie les faits et je reviens vers lui avec une solution dans un délai annoncé.", 1],
    ["J'attends qu'il se calme et je reprends la discussion plus tard.", 0],
    ["Je lui réponds par mail pour garder une trace.", 0.5],
    ["Je défends l'entreprise, le client exagère souvent.", 0],
    ["Je le rappelle le jour même et je propose un geste commercial.", 0.5],
    ["Je n'ai jamais eu à traiter une réclamation.", 0],
    ["Je note la réclamation dans un cahier pour suivre sa résolution.", 0.5],
    ["J'essaie de comprendre ce qui s'est passé, sans savoir quelle procédure suivre.", 0.5],
  ],
  // Q6 — marge, taux de marque, prix
  [
    ["La marge, c'est le prix de vente moins le prix d'achat ; le taux de marque, je ne sais pas.", 0.5],
    ["Je ne sais pas calculer une marge.", 0],
    ["Le taux de marque et le taux de marge, c'est la même chose.", 0],
    ["Je fais un prix en multipliant le prix d'achat par un coefficient donné par mon responsable.", 0.5],
    ["Je calcule le prix TTC en ajoutant 20 % ; le reste est fait par le logiciel.", 0.5],
    ["Je ne fais pas de prix, c'est le bureau d'études.", 0],
    ["Marge = prix de vente HT − coût ; taux de marque = marge / prix de vente HT ; je confonds parfois avec le taux de marge.", 0.5],
    ["Je calcule la marge, mais je ne sais pas faire de proposition écrite.", 0.5],
    ["Je fais le prix le plus bas possible pour être compétiti{if}.", 0],
    ["Je sais que la marge se calcule sur le HT, pas plus.", 0.5],
    ["Je ne connais pas le coût global ni le retour sur investissement.", 0],
    ["Je reprends les prix du catalogue et j'enlève la remise habituelle.", 0],
  ],
  // Q7 — « trop cher » et 90 jours
  [
    ["Je baisse un peu le prix pour ne pas perdre le client.", 0],
    ["Je lui demande par rapport à quoi c'est trop cher.", 0.5],
    ["J'accepte les 90 jours si le client est important.", 0],
    ["Je ne sais pas s'il existe une limite pour les délais de paiement.", 0],
    ["Je rappelle la qualité de notre produit.", 0.5],
    ["Je vérifie ce qu'il compare, je reformule et j'explique la valeur ; pour les 90 jours, je pense qu'il y a un plafond légal.", 1],
    ["Je transmets la demande à mon responsable.", 0],
    ["Je propose un paiement en plusieurs fois, sans connaître la loi.", 0.5],
    ["Je dis que je ne peux rien faire et je m'arrête là.", 0],
    ["Je m'aligne sur le concurrent s'il est moins cher.", 0],
    ["J'essaie de comprendre son budget avant de répondre.", 0.5],
    ["Je propose une remise en échange d'une commande plus importante.", 0.5],
  ],
  // Q8 — conclure et formaliser
  [
    ["J'attends que le client me dise qu'il est d'accord.", 0],
    ["Je lui envoie le devis et je le relance une semaine après.", 0.5],
    ["Je ne sais pas à quel moment le contrat existe juridiquement.", 0],
    ["Je lui demande s'il veut commander, mais j'ai peur de forcer.", 0.5],
    ["Je fais signer le bon de commande et je le transmets à l'administration des ventes.", 0.5],
    ["Le contrat existe quand le client paie.", 0],
    ["Je récapitule ce qui a été convenu, je pose la question de la commande et je fais signer le bon de commande.", 1],
    ["Je laisse le client revenir vers moi quand il est prêt.", 0],
    ["Je fais signer électroniquement, je crois que c'est valable.", 0.5],
    ["Je n'ai jamais conclu une vente seul{e}.", 0],
    ["J'envoie un mail de confirmation après l'accord oral.", 0.5],
    ["Je conclus en accordant une dernière remise.", 0],
  ],
  // Q9 — SWOT
  [
    ["Je ne connais pas la matrice SWOT.", 0],
    ["J'en ai entendu parler : forces, faiblesses, opportunités, menaces, sans l'avoir utilisée.", 0.5],
    ["C'est une analyse de la concurrence, je crois.", 0],
    ["Je l'ai faite à l'école ; je mélange encore facteurs internes et externes.", 0.5],
    ["Je n'en vois pas l'utilité pour un commercial.", 0],
    ["C'est un tableau des forces et faiblesses de l'entreprise et des opportunités et menaces du marché ; on en tire des actions.", 1],
    ["Je ne sais pas comment la présenter à un jury.", 0],
    ["Je l'utiliserais pour lister les points forts de nos produits.", 0.5],
    ["Je ne sais pas.", 0],
    ["Je sais la remplir mais pas en tirer un plan d'actions.", 0.5],
    ["C'est un outil de marketing réservé à la direction.", 0],
    ["J'en ai fait une pour mon projet de reconversion.", 0.5],
  ],
  // Q10 — fidéliser et suivre la satisfaction
  [
    ["Je rappelle les clients de temps en temps.", 0.5],
    ["Je ne connais pas d'outil particulier.", 0],
    ["J'utilise un tableau Excel avec mes clients ; je ne connais pas les CRM.", 0.5],
    ["Je fais des promotions pour les garder.", 0],
    ["Je ne sais pas ce qu'est le NPS.", 0],
    ["Le CRM me sert à noter mes rendez-vous ; la satisfaction, je la demande oralement.", 0.5],
    ["Je garde tous les contacts sur mon téléphone personnel.", 0],
    ["J'envoie une enquête de satisfaction après chaque intervention et je suis les résultats dans le CRM.", 1],
    ["Je fais confiance à la qualité du produit pour fidéliser.", 0],
    ["J'organise une visite annuelle chez les meilleurs clients.", 0.5],
    ["Je ne sais pas quelles données je peux garder sur les clients.", 0],
    ["Je fais une carte de vœux chaque année.", 0],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  // Q1 — présentation et image
  [
    ["Hydralis, 64 salariés à Villepinte, installe et entretient l'air comprimé des industriels ; preuve : astreinte en 4 heures ; différence : on raisonne en coût global. Puis je demande au client ses priorités.", 1],
    ["Je présente qui nous sommes, ce que nous apportons, pour qui, avec une référence chiffrée, puis je pose une question ouverte ; en visio, je soigne le cadre, le son et la ponctualité.", 1],
    ["J'ai appris à ne jamais dénigrer un concurrent et à appuyer chaque affirmation sur une preuve.", 1],
    ["Mon pitch tient maintenant en deux minutes ; je dois encore travailler ma voix en visioconférence.", 0.5],
    ["Je présente l'offre complète : compresseurs, sécheurs, réseaux, maintenance Sérénité et télésurveillance, avec deux références clients.", 1],
    ["Je sais présenter l'entreprise ; je dois encore adapter le discours à chaque interlocuteur.", 0.5],
    ["En visio, caméra à hauteur des yeux, lumière de face, partage d'écran préparé et nom affiché : c'est aussi l'image de l'entreprise.", 1],
    ["J'ouvre par l'enjeu du client, je présente Hydralis en trois phrases et je finis par une question.", 1],
    ["J'ai compris que la RSE doit être prouvée par des résultats, pas seulement annoncée.", 1],
    ["Je suis plus à l'aise, mais j'ai tendance à parler trop longtemps de l'entreprise.", 0.5],
    ["Ma présentation suit la trame qui, quoi, pour qui, preuves, différence ; je l'ai testée en sous-groupe.", 1],
    ["J'ai identifié mon point fort, l'expertise technique, et mon axe de progrès, la reformulation.", 1],
  ],
  // Q2 — besoin et cahier des charges
  [
    ["Utilisatrice : la responsable maintenance ; acheteur : le responsable achats ; décideur : le directeur général. Besoin réel : de l'air sans arrêt de production et moins cher à produire.", 1],
    ["J'ai distingué le besoin exprimé (changer les compresseurs), le besoin réel (fiabilité et coût d'exploitation) et le besoin latent (projet RSE, suivi à distance).", 1],
    ["SONCAS : sécurité et confort pour la maintenance, argent pour les achats, argent et orgueil pour le directeur général.", 1],
    ["Mon cahier des charges liste les fonctions, des critères mesurables et les contraintes ; il reste à le faire valider par écrit.", 0.5],
    ["J'ai ajouté des questions ouvertes sur le coût d'un arrêt de presse et sur le calendrier de décision.", 1],
    ["Je sais identifier le centre de décision ; je dois encore mieux chiffrer les critères.", 0.5],
    ["Cahier des charges : débit adapté à la demande variable, point de rosée, pression, disponibilité, intervention en 4 heures, budget d'environ 50 000 € HT, travaux en août.", 1],
    ["J'écoute, je reformule et je fais valider chaque point avant de passer au suivant.", 1],
    ["Le latent était la récupération de chaleur pour le comité RSE : je ne l'avais pas vu au départ.", 1],
    ["J'ai bien noté les besoins, mais j'ai oublié de demander les critères de choix des achats.", 0.5],
    ["Questionnement en entonnoir : d'abord large, puis précis, et reformulation à chaque étape.", 1],
    ["Je rédige le compte rendu de découverte le jour même et je l'envoie au client pour validation.", 1],
  ],
  // Q3 — préparer la négociation
  [
    ["Marge 13 920 €, taux de marque 30 % ; prix plancher à 25 % : 32 480 / 0,75 = 43 307 € HT. La demande de 12 % est hors zone.", 1],
    ["Objectifs : idéal 46 400 € avec option, réaliste environ 45 000 €, plancher 43 307 € ; MESORE : les autres affaires du pipeline.", 1],
    ["Chaque concession est chiffrée et liée à une contrepartie : extension de garantie contre contrat de maintenance, par exemple.", 1],
    ["J'ai préparé le plan d'entretien ; je dois encore travailler les concessions décroissantes.", 0.5],
    ["J'ai estimé la MESORE du client : l'offre d'AirTech ou la réparation des vieux compresseurs, coûteuse et risquée.", 1],
    ["Je sais calculer le prix plancher ; la liste des contreparties reste à enrichir.", 0.5],
    ["Ma fiche de préparation : objectifs, MESORE, zone d'accord, cinq concessions chiffrées, profil des trois interlocuteurs.", 1],
    ["Je refuse les 90 jours : le plafond légal est de 60 jours date de facture ou 45 jours fin de mois.", 1],
    ["J'ai prévu de faire venir le directeur général pour la conclusion.", 1],
    ["J'ai bien préparé mes arguments, moins les concessions.", 0.5],
    ["Zone d'accord : entre mon plancher de 43 307 € et le budget du client, environ 50 000 € HT.", 1],
    ["Je prépare aussi mes questions pour comprendre la demande de remise avant d'y répondre.", 1],
  ],
  // Q4 — bilan et compte rendu
  [
    ["Taux de réalisation : 152 300 / 180 000 = 84,6 % ; transformation : 6 / 14 = 42,9 % ; panier moyen : 25 383 € HT.", 1],
    ["L'écart vient surtout du manque de propositions : 14 pour 46 rendez-vous ; action : 6 propositions de plus le trimestre prochain.", 1],
    ["Mon compte rendu à la directrice commerciale : résultats, écarts, causes, actions, besoins et informations sur la concurrence.", 1],
    ["J'ai calculé les indicateurs ; l'analyse des causes reste à approfondir.", 0.5],
    ["Bilan de l'affaire PLO : valeur démontrée, concessions limitées, contrat de maintenance signé ; à améliorer : impliquer le décideur plus tôt.", 1],
    ["Je sais faire le compte rendu, mais je dois être plus concis{e}.", 0.5],
    ["Le taux de marque moyen à 27,4 % est sous l'objectif de 28 % : je limite les remises avec un tableau de contreparties.", 1],
    ["J'utilise le pipeline pondéré du CRM pour prévoir le trimestre suivant.", 1],
    ["Mes actions sont mesurables : qualification du budget et du décideur avant toute proposition.", 1],
    ["J'ai fait le bilan, mais je confonds encore taux de réalisation et taux de transformation.", 0.5],
    ["Je relance l'option récupération de chaleur chez PLO à l'automne : c'est dans mon plan d'actions.", 1],
    ["Je présente des chiffres, pas des impressions, et je propose toujours une action pour chaque écart.", 1],
  ],
  // Q5 — réclamation et fidélisation
  [
    ["Accusé de réception le jour même, écoute, vérification des faits dans le journal d'astreinte, réponse écrite et rappel du client.", 1],
    ["J'ai reconnu le dépassement du délai de 4 heures, expliqué la cause et annoncé un second technicien d'astreinte le week-end.", 1],
    ["Geste proportionné : une visite préventive offerte, validée par la direction.", 1],
    ["J'ai tracé la réclamation dans le CRM, sans commentaire subjectif et avec les seules données utiles.", 1],
    ["Je sais répondre au client ; le suivi des indicateurs reste à mettre en place.", 0.5],
    ["Actions : revue de compte semestrielle, enquête CSAT après chaque intervention, suivi du taux d'interventions sous 4 heures.", 1],
    ["Je me suis excusé{e}, mais j'ai oublié de rappeler le client pour vérifier sa satisfaction.", 0.5],
    ["Une réclamation bien traitée renforce la confiance : j'ai proposé un point téléphonique à la responsable maintenance.", 1],
    ["Je n'accorde pas de remise démesurée : elle dévaloriserait le contrat.", 1],
    ["J'ai informé le SAV et la direction et clôturé la réclamation après accord du client.", 1],
    ["Je traite mieux les réclamations, mais je dois gagner en rapidité.", 0.5],
    ["J'ai relié la réclamation à un indicateur de service pour éviter qu'elle se reproduise.", 1],
  ],
  // Q6 — chiffrage et proposition
  [
    ["Total : prix 46 400 €, coût 32 480 €, marge 13 920 €, taux de marge 42,9 %, taux de marque 30 % ; TTC 55 680 €.", 1],
    ["Économie : 30 000 kWh × 0,18 € + 4 000 € = 9 400 € par an ; retour sur investissement d'environ 4,9 ans.", 1],
    ["Sommaire : contexte, besoins, solution, bénéfices chiffrés, planning, offre financière, conditions, références.", 1],
    ["Page conditions : offre valable 60 jours, acompte, solde à 45 jours fin de mois, pénalités, indemnité de 40 €, conditions générales de vente jointes.", 1],
    ["Je calcule bien les marges ; la rédaction des conditions me demande encore de l'aide.", 0.5],
    ["Compresseur : marge 6 600 €, taux de marque 26,9 % ; réseau : marge 4 000 €, taux de marque 33,9 %.", 1],
    ["J'ai présenté le coût global sur 5 ans plutôt que le seul prix d'achat.", 1],
    ["Je confonds encore parfois taux de marge et taux de marque, mais je vérifie avec la formule.", 0.5],
    ["L'offre a un délai de validité : elle ne peut pas être retirée avant son terme.", 1],
    ["J'ai ajouté une synthèse d'une page pour le directeur général.", 1],
    ["Les hypothèses d'économie sont présentées comme des hypothèses, pas comme des promesses.", 1],
    ["Ma proposition est complète ; la mise en page reste à améliorer.", 0.5],
  ],
  // Q7 — objections, prix, délais de paiement
  [
    ["J'accueille, je questionne, je reformule, je réponds avec une preuve et je vérifie l'accord.", 1],
    ["AirTech moins cher : je compare à périmètre égal et en coût global sur 5 ans.", 1],
    ["90 jours : impossible, le plafond est de 60 jours date de facture ou 45 jours fin de mois ; je propose un échéancier.", 1],
    ["Je n'accorde rien sans contrepartie : remise de 2,8 % contre commande avant le 30 avril et acompte de 40 %.", 1],
    ["« Je dois en parler au directeur » : je propose un rendez-vous à trois avec une synthèse décisionnelle.", 1],
    ["Je traite bien l'objection prix ; je suis moins à l'aise avec l'objection délai.", 0.5],
    ["Je reste sous mon prix plancher de 43 307 €… non, au-dessus : je ne descends jamais sous le plancher.", 0.5],
    ["Réparer les vieux compresseurs : je chiffre le coût des pannes et de la surconsommation.", 1],
    ["J'ai conclu par un récapitulatif et une question alternative sur la date d'installation.", 1],
    ["J'ai cédé trop vite sur la formation offerte, sans demander de contrepartie.", 0.5],
    ["Je garde le silence après l'annonce du prix, puis je reviens sur la valeur.", 1],
    ["J'ai refusé la remise de 10 % en expliquant qu'elle passait sous le prix plancher.", 1],
  ],
  // Q8 — conclure et formaliser
  [
    ["Le contrat est formé par la rencontre de l'offre et de l'acceptation ; une acceptation modifiée vaut nouvelle offre.", 1],
    ["Si nos conditions générales et celles de l'acheteur se contredisent, les clauses incompatibles sont sans effet : je négocie des conditions particulières.", 1],
    ["60 jours fin de mois est hors plafond : je propose 45 jours fin de mois ou 60 jours date de facture.", 1],
    ["Signature électronique conforme à eIDAS : elle vaut signature manuscrite si elle identifie le signataire.", 1],
    ["Après la signature, je transmets à l'administration des ventes, au bureau technique et au SAV, et je mets le CRM à jour.", 1],
    ["Je sais conclure ; les règles des conditions générales contradictoires sont encore floues pour moi.", 0.5],
    ["J'envoie une confirmation de commande le jour même avec le planning d'installation.", 1],
    ["J'ai fait signer le bon de commande, mais j'ai oublié de joindre nos conditions générales de vente.", 0.5],
    ["Je vérifie les données de facturation (SIREN, adresse) pour la facture électronique.", 1],
    ["L'offre acceptée dans le délai de validité forme le contrat : je garde une trace écrite.", 1],
    ["Je comprends la formation du contrat, je dois revoir les délais de paiement.", 0.5],
    ["Je récapitule l'accord, je fais signer et je planifie la mise en service avec le client.", 1],
  ],
  // Q9 — SWOT et plan d'actions
  [
    ["Forces : maintenance, télésurveillance ; faiblesses : une seule personne commerciale ; opportunités : prix de l'énergie ; menaces : concurrent agressif.", 1],
    ["J'ai croisé la matrice : forces × opportunités = campagne d'audits énergétiques.", 1],
    ["Plan : 20 audits d'ici juin, 10 visites agroalimentaire, 12 contrats de maintenance, avec un indicateur pour chacun.", 1],
    ["Je distingue maintenant facteurs internes et externes ; le croisement reste à travailler.", 0.5],
    ["J'ai préparé les questions probables du jury : sources des données, priorité, mesure de l'efficacité.", 1],
    ["Ma SWOT est juste, mais mon plan d'actions manque d'échéances.", 0.5],
    ["Faiblesses × menaces : stock tampon des modèles les plus vendus et priorité aux comptes A.", 1],
    ["Je présente la SWOT en 10 minutes, puis je justifie chaque action par un chiffre.", 1],
    ["J'avais mis la hausse de l'énergie dans les forces : c'est une opportunité, externe.", 1],
    ["Ma SWOT est complète ; je dois être plus synthétique à l'oral.", 0.5],
    ["Chaque action a une cible, une échéance et un indicateur.", 1],
    ["J'ai relié la SWOT à mes écarts du trimestre pour expliquer mes choix.", 1],
  ],
  // Q10 — relation client, NPS, RGPD
  [
    ["NPS : 45 % de promoteurs − 21,7 % de détracteurs = + 23 ; correct, mais un client sur cinq est détracteur.", 1],
    ["Irritant principal : les délais d'intervention, 18 réclamations sur 31.", 1],
    ["Actions : astreinte renforcée, CSAT après intervention, revue annuelle des 62 clients A, mise à jour du CRM, renouvellement anticipé des contrats.", 1],
    ["RGPD : données nécessaires seulement, prospects conservés 3 ans au plus après le dernier contact, droit d'opposition.", 1],
    ["Mon diaporama a 10 diapositives ; la partie RGPD est encore légère.", 0.5],
    ["Je calcule le NPS, mais l'interprétation me demande encore de l'entraînement.", 0.5],
    ["Le CRM centralise l'historique, les réclamations et les échéances des contrats.", 1],
    ["Segmentation ABC : 62 clients A font 70 % du chiffre d'affaires, ils ont une revue de compte annuelle.", 1],
    ["J'ai chiffré chaque action avec un coût estimé et un indicateur de suivi.", 1],
    ["Mes actions sont bonnes, mais je n'ai pas encore d'indicateurs pour toutes.", 0.5],
    ["La prospection par mail entre professionnels est possible si elle concerne la profession, avec droit d'opposition.", 1],
    ["Je termine le diaporama par les bénéfices attendus pour le client et pour Hydralis.", 1],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début (choisis pour étaler les notes). */
const SEL_DEBUT = [44, 51, 39, 10, 4, 58, 45, 36, 47, 42];

export function getNTCB2AutoAnswers(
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
const NOTES_DEBUT_SUR_20 = [8, 11, 6, 12, 9, 5, 10, 7];
export function ntcb2NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function ntcb2BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((ntcb2NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/** Réponses au QCM de positionnement de début : exactement `ntcb2BonnesQcmDebut` bonnes réponses. */
export function ntcb2ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = ntcb2BonnesQcmDebut(n, idx, nom, prenom);
  const base = baseIndex(idx, nom, prenom);
  const justes = new Set<number>();
  for (let k = 0; justes.size < bonnes && k < n * 4; k++) justes.add(rang(base + k, 47, n));
  return questions.map((q, qi) => {
    if (justes.has(qi)) return q.correctIndex;
    const fausses = q.options.map((_, i) => i).filter(i => i !== q.correctIndex);
    return fausses[rang(base, qi + 3, fausses.length)];
  });
}

/** Notes des exercices : QCM sur 10 (5 à 10), mise en situation sur 5 (2,5 à 5). */
const NOTES_QCM_SUR_10 = [8, 6, 9, 7, 10, 5];
const NOTES_EXERCICE_SUR_5 = [4, 3, 4.5, 3.5, 5, 2.5];
export function ntcb2NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 29, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — un projet cohérent par stagiaire.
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
    besoin: "Passer d'un poste de technicien à un poste de technico-commercial et apprendre à négocier sans brader les prix.",
    objectif: "Je veux savoir préparer et conduire une négociation complète, avec un prix plancher et des contreparties.",
    projet: "Elle me permettra d'évoluer vers un poste de technico-commercial itinérant dans mon entreprise.",
    attentes: "L'entreprise attend un technico-commercial capable de négocier des affaires d'équipement en préservant la marge.",
    missions: "Visites des clients industriels, diagnostics techniques, propositions et suivi des affaires.",
    contribution: "Elle doit augmenter le nombre d'affaires signées sans dégrader le taux de marque.",
  },
  {
    besoin: "Rédiger des propositions techniques et commerciales chiffrées et convaincantes.",
    objectif: "Mon objectif est de construire une proposition complète : solution, marge, coût global et conditions.",
    projet: "Elle m'aidera à prendre en charge seul{e} les propositions de mon secteur.",
    attentes: "Nous attendons des propositions claires, justes dans leurs calculs et envoyées rapidement.",
    missions: "Chiffrage des affaires, rédaction des propositions, relances et présentation aux clients.",
    contribution: "Elle doit améliorer le taux de transformation de nos propositions.",
  },
  {
    besoin: "Valider le bloc 2 du titre professionnel Négociateur technico-commercial dans le cadre d'une reconversion.",
    objectif: "Je souhaite acquérir les compétences du bloc 2 et me préparer à ses épreuves.",
    projet: "Elle me permettra de postuler à des emplois de technico-commercial en vente aux entreprises.",
    attentes: "Les recruteurs attendent un candidat capable de négocier, de suivre ses résultats et de fidéliser ses clients.",
    missions: "Projet : vente de solutions techniques aux professionnels, suivi d'un portefeuille de clients.",
    contribution: "Elle doit sécuriser mon retour à l'emploi dans un métier commercial.",
  },
  {
    besoin: "Mieux découvrir le besoin réel des clients et identifier qui décide.",
    objectif: "Mon objectif est de conduire des entretiens de découverte structurés et de rédiger un cahier des charges validé.",
    projet: "Elle m'aidera à proposer des solutions mieux ciblées et à perdre moins d'affaires.",
    attentes: "L'entreprise attend des propositions qui répondent au besoin réel du client dès la première version.",
    missions: "Prise de besoins, visites techniques, relation avec les bureaux d'études et les acheteurs.",
    contribution: "Elle doit réduire le nombre de propositions refaites et raccourcir le cycle de vente.",
  },
  {
    besoin: "Traiter les objections sur le prix et défendre la valeur de nos solutions face à des concurrents moins chers.",
    objectif: "Je veux maîtriser le traitement des objections et l'argumentation en coût global.",
    projet: "Elle me permettra de gagner des affaires sans entrer dans une guerre des prix.",
    attentes: "Nous attendons un discours de valeur et une politique de remise maîtrisée.",
    missions: "Négociation avec les acheteurs, réponses aux appels d'offres privés, suivi des grands comptes.",
    contribution: "Elle doit limiter les remises accordées et protéger la marge.",
  },
  {
    besoin: "Suivre mes indicateurs commerciaux, analyser mes écarts et rendre compte à ma hiérarchie.",
    objectif: "Mon objectif est de construire un tableau de bord commercial et des comptes rendus chiffrés.",
    projet: "Elle m'aidera à piloter mon portefeuille avec des priorités claires.",
    attentes: "L'entreprise attend un reporting régulier, chiffré et des actions correctives proposées.",
    missions: "Gestion d'un portefeuille de clients, reporting mensuel, prévisions de ventes.",
    contribution: "Elle doit fiabiliser les prévisions et le suivi des objectifs.",
  },
  {
    besoin: "Fidéliser les clients sous contrat de service et mieux traiter les réclamations.",
    objectif: "Je souhaite mettre en place une démarche de relation client : CRM, satisfaction, revues de compte.",
    projet: "Elle me permettra de prendre en charge la relation avec les clients sous contrat.",
    attentes: "Nous attendons moins de contrats perdus et des réclamations traitées dans les délais.",
    missions: "Suivi des clients sous contrat, renouvellements, traitement des réclamations, ventes additionnelles.",
    contribution: "Elle doit améliorer le taux de renouvellement des contrats.",
  },
  {
    besoin: "Utiliser un CRM et respecter les règles de protection des données des clients.",
    objectif: "Mon objectif est d'exploiter un CRM à jour, conforme au RGPD, pour suivre mes clients et mes opportunités.",
    projet: "Elle m'aidera à organiser mon activité et à ne plus perdre d'opportunités.",
    attentes: "L'entreprise attend un CRM complet et fiable, sans données inutiles.",
    missions: "Saisie et suivi des opportunités, relances, campagnes vers les clients existants.",
    contribution: "Elle doit améliorer la qualité des données clients et le suivi des relances.",
  },
  {
    besoin: "Conclure plus vite et sécuriser juridiquement les accords (offre, conditions générales, délais de paiement).",
    objectif: "Je veux savoir conclure, formaliser l'accord et respecter les règles des délais de paiement.",
    projet: "Elle me permettra de réduire les affaires bloquées en fin de négociation.",
    attentes: "Nous attendons des commandes formalisées sans litige sur les conditions.",
    missions: "Négociation finale, rédaction des bons de commande, coordination avec l'administration des ventes.",
    contribution: "Elle doit réduire les litiges sur les conditions de paiement et de livraison.",
  },
  {
    besoin: "Présenter mon entreprise et mes solutions de façon professionnelle, y compris en visioconférence.",
    objectif: "Mon objectif est de construire un pitch d'entreprise et de soigner mon image professionnelle.",
    projet: "Elle m'aidera à obtenir plus de rendez-vous qualifiés.",
    attentes: "L'entreprise attend une image professionnelle et cohérente auprès des clients.",
    missions: "Premiers rendez-vous, présentations en visioconférence, salons professionnels.",
    contribution: "Elle doit renforcer l'image de l'entreprise auprès des nouveaux clients.",
  },
  {
    besoin: "Analyser mon secteur avec une matrice SWOT et ajuster mon plan d'actions commerciales.",
    objectif: "Je souhaite savoir construire et présenter une matrice SWOT et un plan d'actions.",
    projet: "Elle me permettra de défendre mes choix de ciblage auprès de ma direction.",
    attentes: "Nous attendons un plan d'actions commerciales argumenté et suivi.",
    missions: "Développement d'un secteur géographique, ciblage, organisation des tournées.",
    contribution: "Elle doit concentrer l'effort commercial sur les clients à fort potentiel.",
  },
  {
    besoin: "Reprendre un emploi commercial après une interruption et retrouver confiance en négociation.",
    objectif: "Je veux retrouver une méthode de vente complète, de la découverte à la fidélisation.",
    projet: "Elle m'aidera à reprendre un poste de technico-commercial sédentaire.",
    attentes: "L'employeur attend que {le_sal} soit opérationnel{le} rapidement sur la vente et le suivi des clients.",
    missions: "Accueil des demandes, devis, relances, suivi des clients par téléphone et visioconférence.",
    contribution: "Elle doit faciliter une prise de poste rapide et autonome.",
  },
];

function profilNTCB2(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

export function getNTCB2Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return accorder(profilNTCB2(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production écrite du stagiaire (exercices 1 à 10).
// La k-ième production de chaque banque suit le même terrain : un stagiaire garde le même secteur
// d'un exercice à l'autre (entreprises, personnes et chiffres FICTIFS) :
//   0 technico-commercial sédentaire, matériel électrique, Nantes · 1 ancien technicien de
//   maintenance en reconversion, Lyon · 2 commercial itinérant, outillage et EPI, Lille ·
//   3 chargé d'affaires junior en génie climatique, Toulouse · 4 commercial logiciel de gestion,
//   Bordeaux · 5 technico-commercial emballages industriels, Rouen · 6 reconversion depuis le négoce
//   de matériaux, Strasbourg · 7 travail sur le seul fil rouge Hydralis / PLO, Île-de-France
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 1 — BC02-1 diagnostic et présentation de l'entreprise
  [
    "Je suis technico-commercial{e} sédentaire chez un distributeur de matériel électrique à Nantes : devis, relances, conseil par téléphone. Forces : connaissance technique, réactivité ; à travailler : négociation et découverte. Pitch Hydralis : « Hydralis, 64 salariés à Villepinte, installe et entretient l'air comprimé des industriels ; astreinte en 4 heures ; nous faisons baisser votre facture d'énergie. Quelle est votre priorité aujourd'hui ? » En visio : fond neutre, lumière de face, partage d'écran préparé. Objectifs : calculer un taux de marque sans erreur, conduire une négociation complète.",
    "Ancien technicien de maintenance industrielle pendant neuf ans, je suis en reconversion. Je conseillais déjà les clients sur les pannes, sans jamais vendre. Pitch : identité d'Hydralis, offre complète, deux références fictives chiffrées, notre différence : le coût global. Je ne dénigre jamais AirTech : je compare objectivement. Objectifs : apprendre à chiffrer, à négocier et à présenter une SWOT au jury.",
    "Commercial{e} itinérant{e} en outillage et EPI pour l'industrie autour de Lille, je visite 25 clients par semaine. Je présente bien les produits, moins l'entreprise. Pitch Hydralis en deux minutes avec une preuve : « 38 sites industriels équipés dans l'Oise ». Supports : plaquette numérique, fiche Hydralis Connect, démonstration. Déontologie : pas de cadeau qui ressemble à une contrepartie. Objectif principal : défendre mon prix.",
    "Chargé{e} d'affaires junior en génie climatique à Toulouse depuis un an : chiffrages et visites techniques. Mon point fort : la technique ; mon point faible : la présentation orale. Pitch structuré : qui, quoi, pour qui, preuves, différence, question d'ouverture. En visioconférence, je me présente avec mon nom et ma fonction affichés et je vérifie le son avant. Objectifs : SWOT, compte rendu chiffré, négociation.",
    "Je vends un logiciel de gestion aux PME à Bordeaux, surtout en visioconférence. Je maîtrise la démonstration, moins les calculs de marge. Pitch Hydralis adapté à un directeur général : enjeu énergétique, résultat chiffré, contrat de service. Je refuse de critiquer un concurrent : je parle de nos preuves. Objectifs : chiffrer une proposition, traiter l'objection prix, mesurer le NPS.",
    "Technico-commercial{e} en emballages industriels à Rouen, je gère un portefeuille de 60 clients. Forces : suivi client et rigueur ; à travailler : la conclusion. Pitch Hydralis avec une référence agroalimentaire fictive et le contrat Sérénité comme preuve de sérieux. En visio : tenue professionnelle, caméra à hauteur des yeux. Objectifs : conclure plus vite, sécuriser les conditions de paiement.",
    "J'ai été vend{eur} pendant six ans dans le négoce de matériaux à Strasbourg ; je vise un poste de technico-commercial. Je connais la relation avec les artisans, pas encore la vente de projets. Pitch : je commence par l'enjeu du client, puis je présente Hydralis en trois phrases et une preuve. Déontologie : je n'annonce jamais un délai que je ne peux pas tenir. Objectifs : découverte, proposition écrite, SWOT.",
    "Je travaille sur le fil rouge Hydralis / Plastiques de l'Oise. Autodiagnostic : bonne écoute, peu d'expérience de la négociation. Pitch : « Hydralis Équipements, distributeur-installateur d'air comprimé à Villepinte, 64 salariés, accompagne les industriels d'Île-de-France et des Hauts-de-France ; astreinte en 4 heures, télésurveillance ; nous raisonnons en coût global. » Supports : plaquette, références, démonstration Hydralis Connect. Objectifs : maîtriser les calculs et la négociation.",
  ],
  // 2 — BC02-2 analyser le besoin et cahier des charges
  [
    "Centre de décision de PLO : Claire NGUYEN utilisatrice et prescriptrice, Thierry LAMBERT acheteur, Olivier BRUNEAU décideur. Besoin exprimé : remplacer les compresseurs ; réel : de l'air fiable et moins cher à produire ; latent : un projet présentable au comité RSE. SONCAS : sécurité pour la maintenance, argent pour les achats. Cahier des charges : débit variable, point de rosée, intervention en 4 h, budget 50 000 € HT, travaux en août. Transposé à mon secteur : même méthode pour un tableau électrique de chantier.",
    "J'ai distingué les trois niveaux de besoin et repéré le latent : la récupération de chaleur. Questions ajoutées : « Combien coûte une heure d'arrêt de presse ? », « Qui d'autre participera à la décision ? », « Quels critères comparerez-vous entre les offres ? ». Cahier des charges fonctionnel avec critères mesurables et flexibilité, envoyé pour validation écrite. Mon passé de technicien m'a aidé{e} pour le diagnostic des fuites.",
    "Pour l'acheteur, motivation argent et sécurité (il compare avec AirTech) ; pour la directrice technique, confort ; pour le directeur général, orgueil et argent. Cahier des charges : fonctions, critères, niveaux, contraintes d'accès et de calendrier. Transposition : chez mes clients en outillage, je découvre maintenant qui utilise, qui achète et qui décide avant tout devis.",
    "Cahier des charges rédigé avec les fonctions (produire, sécher, distribuer, surveiller, récupérer la chaleur) et des critères chiffrés (pression, débit, consommation spécifique, disponibilité). Cinq questions ouvertes, chacune avec son objectif. Transposition en génie climatique : même trame pour un remplacement de groupe froid.",
    "Je n'avais jamais formalisé de cahier des charges : je l'ai fait pour PLO, puis pour un client fictif de mon logiciel (fonctions de facturation, critères, contraintes de migration). Centre de décision et SONCAS identifiés pour chaque interlocuteur. Reformulation finale envoyée par mail pour validation.",
    "Besoin réel de PLO : garantir l'air comprimé sans arrêt et baisser le coût d'exploitation ; latent : suivre la consommation à distance. Questionnement en entonnoir, reformulation à chaque étape. Cahier des charges validé avec la responsable maintenance, critère de délai d'intervention ajouté. Transposition : cahier des charges pour une ligne d'emballage alimentaire.",
    "J'ai appris à ne plus proposer avant d'avoir compris. Pour PLO : centre de décision, besoins exprimé / réel / latent, SONCAS par personne, cahier des charges avec budget et contraintes. Transposé au négoce : un artisan qui demande « du placo » a en réalité un besoin d'isolation phonique.",
    "Analyse complète du compte rendu PLO : rôles des trois interlocuteurs et du comité RSE, besoins à trois niveaux, motivations SONCAS, cinq questions complémentaires (profil de consommation, coût d'arrêt, procédure de décision, accès au local, qualité d'air). Cahier des charges fonctionnel en tableau : fonction, critère, niveau, flexibilité.",
  ],
  // 3 — BC02-3 préparer la négociation
  [
    "Marge 13 920 € HT, taux de marque 30 % ; prix plancher à 25 % : 43 306,67 € HT. La demande de 12 % (5 568 €) est hors zone. Objectifs : idéal 46 400 € avec option, réaliste 45 000 €, plancher 43 307 €. Concessions : extension de garantie contre contrat Sérénité, formation offerte contre référence client. 90 jours refusés : plafond de l'article L441-10.",
    "J'ai calculé le prix plancher et préparé ma MESORE : les autres affaires de mon pipeline ; celle de PLO : l'offre d'AirTech ou la réparation, risquée. Tableau de cinq concessions chiffrées, chacune avec sa contrepartie. Plan d'entretien en huit étapes jusqu'à la conclusion avec le directeur général.",
    "Fiche de préparation : objectifs, zone d'accord entre 43 307 € et le budget d'environ 50 000 €, profil des trois interlocuteurs, concessions décroissantes. Je refuse les 90 jours et je propose acompte de 30 % puis solde à 45 jours fin de mois. Transposé à l'outillage : un prix plancher par famille de produits.",
    "Calculs vérifiés : 46 400 − 32 480 = 13 920 € ; 13 920 / 46 400 = 30 %. Plancher : 32 480 / 0,75. Concessions : télésurveillance offerte un an contre contrat 3 ans, remise de 3 % contre commande avant fin avril. Plan d'entretien et questions pour comprendre la demande de remise.",
    "Je n'avais jamais préparé de négociation par écrit. Ma fiche : objectifs, MESORE des deux parties, liste de concessions et contreparties, plan d'entretien. Je réponds aux 90 jours par le plafond légal et un échéancier. Transposition : négociation d'un abonnement logiciel sur 3 ans.",
    "Prix plancher calculé, remise maximale d'environ 6,7 %. Concessions chiffrées : formation des opérateurs (coût interne 450 €) contre visite de site et référence ; étalement de l'option contre engagement ferme. J'ai prévu un rendez-vous de conclusion avec le directeur général si l'acheteur ne peut pas décider.",
    "Objectifs : idéal, réaliste, plancher ; MESORE : continuer la prospection d'autres industriels ; MESORE du client : AirTech. Contreparties demandées pour chaque concession. Plan d'entretien : contact, rappel du besoin, valeur, objections, contreparties, récapitulatif, conclusion. Transposition au négoce : remise volume contre engagement annuel.",
    "Préparation complète de l'entretien avec PLO : calculs de marge, prix plancher, zone d'accord, MESORE, tableau de cinq concessions et contreparties, réponse de principe sur les 90 jours (plafond de 60 jours date de facture ou 45 jours fin de mois), plan d'entretien daté.",
  ],
  // 4 — BC02-4 bilan et compte rendu
  [
    "Bilan PLO : valeur démontrée, remise limitée à 2,8 % contre commande avant le 30 avril, contrat Sérénité signé. Trimestre : taux de réalisation 84,6 %, transformation 42,9 %, panier moyen 25 383 € HT. Écart : pas assez de propositions. Actions : 6 propositions de plus, qualification systématique du décideur. Compte rendu envoyé à la directrice commerciale.",
    "Indicateurs calculés : 152 300 / 180 000 = 84,6 % ; 6 / 14 = 42,9 % ; 152 300 / 6 = 25 383 €. Causes : cycle long sur les grands projets, remises qui tirent le taux de marque à 27,4 %. Actions mesurables avec échéance. Compte rendu de dix lignes, factuel.",
    "J'ai fait le bilan de l'affaire (ce qui a marché, ce qui a coûté) et du trimestre. Écart de 27 700 € expliqué par le faible taux de propositions (30 % des rendez-vous). Plan : ciblage des comptes A, relance de l'option récupération de chaleur. Transposition : mes propres indicateurs de tournée en outillage.",
    "Compte rendu à Sandrine VIDAL : résultats, écarts, causes, trois actions, besoin d'un argumentaire RSE, information sur les prix d'AirTech. Indicateurs justes. Transposition en génie climatique : suivi du taux de transformation de mes devis.",
    "Le bilan m'a montré l'intérêt du pipeline pondéré dans le CRM pour anticiper. Indicateurs calculés, écarts analysés, actions avec indicateur. Compte rendu rédigé comme pour ma future responsable.",
    "Bilan de l'affaire : impliquer le directeur général plus tôt aurait raccourci la décision. Indicateurs du trimestre calculés, taux de marque sous l'objectif. Actions : tableau de contreparties pour limiter les remises, 6 propositions supplémentaires. Transposition : mon portefeuille d'emballages.",
    "Je confondais taux de réalisation et taux de transformation : je les ai recalculés avec la formule. Analyse des écarts, trois actions, compte rendu chiffré. Transposition au négoce : suivi du panier moyen par client artisan.",
    "Bilan complet de l'affaire PLO et du trimestre de Lucas MOREL : indicateurs, analyse des causes, trois actions correctives mesurables, compte rendu d'activité de dix lignes adressé à la directrice commerciale (fictive).",
  ],
  // 5 — BC02-5 réclamation et fidélisation
  [
    "Méthode : accusé de réception le jour même, écoute, vérification dans le journal d'astreinte et Hydralis Connect, cause identifiée, solution et geste, information du SAV, rappel du client, clôture CRM. Réponse écrite à Claire NGUYEN : reconnaissance du dépassement des 4 heures, second technicien d'astreinte le week-end, visite préventive offerte. Indicateur : taux d'interventions sous 4 h.",
    "J'ai rédigé une réponse factuelle, sans excuse vague, avec un point téléphonique proposé. Geste validé par la direction : avoir sur l'échéance annuelle. Fiche réclamation dans le CRM avec les seules données utiles. Actions : revue de compte semestrielle, CSAT après intervention.",
    "Réclamation traitée en six étapes. Je n'accorde pas de remise démesurée. Données CRM minimisées : nom, fonction, coordonnées professionnelles. Transposition : réclamation d'un client sur une livraison d'EPI incomplète.",
    "Le plus important : reconnaître le manquement et annoncer une mesure corrective. Réponse écrite de dix lignes, geste proportionné, rappel à J+7 pour vérifier la satisfaction. Indicateurs : CSAT, délais d'astreinte, renouvellement du contrat.",
    "Je traite la réclamation comme une opportunité de montrer notre sérieux. Traçabilité CRM, information du SAV et de la direction, enquête de satisfaction après la nouvelle intervention. Transposition : incident de facturation dans mon logiciel.",
    "Réponse à la responsable maintenance, geste commercial prévu au contrat, fiche réclamation clôturée après accord. Actions de fidélisation : revue de compte, rapport mensuel Hydralis Connect, visite préventive. Transposition : client mécontent d'un retard de livraison d'emballages.",
    "J'ai appris à ne plus me justifier mais à reformuler. Étapes de traitement, réponse écrite, geste, CRM conforme au RGPD, trois actions avec indicateur. Transposition au négoce : litige sur une livraison de chantier.",
    "Traitement de la réclamation de PLO : méthode complète avec délais, réponse écrite, geste proportionné, traçabilité dans le CRM avec données minimisées, trois actions pour consolider l'expérience client et un indicateur pour chacune.",
  ],
  // 6 — BC02-2 chiffrer et rédiger la proposition
  [
    "Compresseur : marge 6 600 €, taux de marque 26,9 % ; sécheur : 1 250 €, 32,1 % ; réseau : 4 000 €, 33,9 % ; installation : 2 070 €, 33,4 %. Total : 13 920 €, taux de marge 42,9 %, taux de marque 30 %. TTC : 55 680 €. Économie 9 400 € par an, retour sur investissement en 4,9 ans. Page conditions avec validité de 60 jours et conditions générales de vente jointes.",
    "Tableau de chiffrage ligne par ligne vérifié deux fois. Coût global sur 5 ans présenté au lieu du seul prix. Sommaire en neuf parties et synthèse d'une page pour le directeur général. Conditions : acompte, solde à 45 jours fin de mois, pénalités, indemnité de 40 €.",
    "J'ai calculé taux de marge et taux de marque séparément pour ne plus les confondre. Proposition structurée : contexte, besoins, solution, bénéfices chiffrés, planning d'août, prix, conditions, références. Transposition : devis d'une dotation d'EPI annuelle avec coût global.",
    "Chiffrage juste, TTC calculé, hypothèses d'économie présentées comme telles. Page conditions conforme : délai de validité de l'offre, plafonds de paiement de l'article L441-10, garanties. Transposition : proposition de remplacement d'une centrale de traitement d'air.",
    "Le retour sur investissement de 4,9 ans est l'argument central pour le directeur général. Proposition rédigée avec une synthèse décisionnelle. Transposition : proposition d'abonnement logiciel avec gain de temps chiffré.",
    "Marges par ligne, total, TTC, économies et retour sur investissement calculés. Sommaire et conditions rédigés ; j'ai ajouté les références clients et les garanties. Transposition : proposition d'emballages réutilisables avec coût global.",
    "Je vérifie chaque calcul avec la formule : taux de marque = marge / prix de vente HT. Proposition complète, mise en page sobre. Transposition au négoce : chiffrage d'un lot de matériaux pour un artisan.",
    "Proposition technique et commerciale complète pour PLO : chiffrage par ligne et total (taux de marge 42,9 %, taux de marque 30 %), montant TTC de 55 680 €, coût global et retour sur investissement, sommaire et page conditions.",
  ],
  // 7 — BC02-3 objections, prix, délais de paiement
  [
    "AirTech 8 % moins cher : j'ai questionné sur le contenu de l'offre, puis comparé à périmètre égal et en coût global. 10 % de remise : refus, sous le prix plancher ; 2,8 % contre commande avant le 30 avril et acompte de 40 %. 90 jours : impossible au-delà du plafond légal, échéancier proposé. Conclusion : récapitulatif et rendez-vous avec le directeur général.",
    "Méthode appliquée à chaque objection : accueillir, questionner, reformuler, répondre, vérifier. Réparer les vieux compresseurs : coût des pannes et de la surconsommation chiffré. Délais : planning d'août détaillé. « Je dois en parler au directeur » : rendez-vous à trois proposé avec une synthèse.",
    "Je garde le silence après l'annonce du prix et je reviens sur la valeur. Concessions accordées uniquement contre contreparties. Délais de paiement : 60 jours date de facture ou 45 jours fin de mois au maximum. Transposition : objection prix d'un acheteur sur une commande d'outillage.",
    "Six réponses rédigées, chacune avec une preuve. Je ne cède pas la formation sans contrepartie. Conclusion par une question alternative sur la date d'installation. Transposition en génie climatique : objection sur le délai de mise en service.",
    "Le plus difficile pour moi était l'objection prix : je compare désormais en coût global. Refus argumenté des 90 jours. Conclusion et mail de confirmation le jour même. Transposition : objection « on a déjà un logiciel ».",
    "Traitement des objections avec la méthode, réponses chiffrées, contreparties demandées : contrat de maintenance 3 ans, acompte plus élevé, référence client. Conclusion récapitulative. Transposition : objection d'un client sur le prix des emballages.",
    "J'avais tendance à céder vite : j'ai appris à demander une contrepartie à chaque fois. Réponses aux six objections, refus du paiement à 90 jours avec la loi, conclusion. Transposition au négoce : demande de remise d'un artisan.",
    "Réponses rédigées aux six objections de Thierry LAMBERT (fictif), contreparties demandées pour chaque concession, refus argumenté du paiement à 90 jours (article L441-10 du Code de commerce) et conclusion de l'entretien.",
  ],
  // 8 — BC02-3 conclure et formaliser
  [
    "Contrat formé par la rencontre de l'offre et de l'acceptation (art. 1113) ; acceptation modifiée = nouvelle offre (art. 1118). Conditions générales contradictoires : clauses incompatibles sans effet (art. 1119), donc conditions particulières négociées. 60 jours fin de mois refusés, 45 jours fin de mois proposés. Signature électronique eIDAS. Transmission ADV, bureau technique, SAV, CRM.",
    "J'ai sécurisé l'accord par un bon de commande signé électroniquement, nos conditions générales de vente jointes et une confirmation écrite. Transmission interne avec le planning d'août et les accès au site.",
    "La partie juridique était nouvelle pour moi : offre, acceptation, conditions générales, délais de paiement. Bon de commande signé, données de facturation vérifiées pour la facture électronique. Transposition : commande annuelle d'EPI.",
    "Conclusion formalisée : récapitulatif, signature électronique, confirmation, transmission au bureau technique et au SAV. Conditions particulières écrites sur les pénalités. Transposition : commande d'une installation de climatisation.",
    "Je fais signer à distance avec une plateforme de signature électronique et j'envoie la confirmation de commande le jour même. Conditions générales négociées sur le paiement. Transposition : signature d'un contrat d'abonnement.",
    "Accord formalisé, clauses incompatibles traitées par des conditions particulières, paiement ramené dans le plafond légal, transmission interne complète. Transposition : contrat-cadre d'emballages.",
    "Je sais maintenant à quel moment le contrat existe et comment le sécuriser. Bon de commande, conditions générales, signature électronique, CRM à jour. Transposition au négoce : ouverture de compte d'un artisan.",
    "Réponses aux cinq questions de formalisation de l'accord avec PLO : formation du contrat, conditions générales contradictoires, délais de paiement conformes, signature électronique, transmission interne et mise à jour du CRM.",
  ],
  // 9 — BC02-4 SWOT et plan d'actions
  [
    "Forces : maintenance, télésurveillance, 38 clients actifs ; faiblesses : une seule personne commerciale, peu connue en agroalimentaire ; opportunités : prix de l'énergie, aides à l'efficacité énergétique ; menaces : AirTech, délais de livraison. Axes : audits énergétiques, vente du coût global, prescripteurs, stock tampon. Plan : 20 audits d'ici juin.",
    "SWOT construite en séparant facteurs internes et externes, puis croisée en quatre axes. Plan d'actions du semestre avec cible, échéance et indicateur. Questions du jury préparées : sources des données, priorité, mesure de l'efficacité.",
    "J'ai fait la SWOT d'Hydralis puis celle de mon secteur en outillage (forces : réactivité ; menace : vente en ligne). Plan d'actions avec indicateurs. Présentation de 10 minutes répétée en sous-groupe.",
    "Matrice SWOT et croisement ; je justifie chaque action par un chiffre. Transposition en génie climatique : opportunité des obligations de rénovation énergétique, menace de la pénurie de techniciens.",
    "SWOT d'Hydralis et de mon activité de vente de logiciels. Plan d'actions daté et mesurable. J'ai préparé mes réponses aux questions probables du jury.",
    "Facteurs internes et externes distingués, quatre axes d'action, plan du semestre. Transposition : SWOT de mon portefeuille d'emballages (opportunité : réglementation sur les emballages ; menace : concurrence étrangère).",
    "J'avais classé la hausse de l'énergie dans les forces : c'est une opportunité. SWOT corrigée, croisée, plan d'actions avec indicateurs. Transposition au négoce de matériaux en Alsace.",
    "Matrice SWOT complète du secteur de Lucas MOREL (Oise et Val-d'Oise), croisement en quatre axes, plan d'actions du semestre (action, cible, échéance, indicateur) et trois questions du jury avec réponses préparées.",
  ],
  // 10 — BC02-5 optimisation de la relation client (diaporama)
  [
    "NPS : 45 % − 21,7 % = + 23. Irritants : délais d'intervention (18 réclamations sur 31). Actions : astreinte renforcée, CSAT après intervention, revue annuelle des 62 clients A, mise à jour du CRM, renouvellement anticipé des contrats (9 % non renouvelés). RGPD : minimisation, 3 ans pour les prospects, droit d'opposition. Diaporama en 10 diapositives.",
    "Diagnostic chiffré, cinq actions avec coût estimé et indicateur, règles de protection des données dans le CRM. Plan du diaporama : contexte, état des lieux, parcours client, NPS, segmentation, actions, outils, données personnelles, indicateurs, conclusion.",
    "J'ai calculé le NPS et je l'ai interprété : un client sur cinq est détracteur. Actions priorisées sur les clients A. Transposition : enquête de satisfaction auprès de mes clients en outillage.",
    "Diaporama préparé pour l'épreuve, avec questions probables du jury. CRM : fiches complètes, réclamations tracées, échéances des contrats. Transposition : suivi des contrats d'entretien en génie climatique.",
    "Mon diaporama s'appuie sur des chiffres et finit par les bénéfices attendus. Prospection par mail entre professionnels possible si en rapport avec la profession, avec droit d'opposition. Transposition : taux d'attrition de mes abonnés logiciels.",
    "Diagnostic de la relation client, NPS, irritants, plan d'optimisation chiffré, règles RGPD. Transposition : revue de compte annuelle avec mes clients d'emballages.",
    "Je ne savais pas calculer un NPS : c'est fait et interprété. Actions de fidélisation chiffrées, CRM conforme au RGPD. Transposition : fidélisation des artisans au comptoir.",
    "Diaporama de 10 diapositives sur l'optimisation de la relation client d'Hydralis : NPS de + 23, diagnostic des irritants, cinq actions chiffrées avec indicateurs, CRM et règles RGPD.",
  ],
];

const BILANS_PERSONNELS = [
  "Ce travail m'a surtout appris à vérifier chaque chiffre avant de l'annoncer au client.",
  "Le plus difficile a été de tenir dans le temps imparti ; je reprendrai le cas à froid.",
  "La formatrice m'a fait deux remarques en visioconférence que j'ai intégrées.",
  "Cette partie servira directement pour l'évaluation finale du dernier jour.",
  "J'ai comparé ma production avec celle d'un autre stagiaire en sous-groupe, ce qui m'a fait corriger un oubli.",
  "La correction m'a permis de repérer une erreur de méthode que je ne referai plus.",
  "J'avais des doutes sur ce sujet en arrivant, je me sens maintenant capable de le refaire seul{e}.",
  "Je me suis appuyé{e} sur l'aide-mémoire du support de cours.",
  "Je n'ai pas eu le temps de soigner la présentation, mais le raisonnement est juste.",
  "J'ai posé une question dans la conversation pendant l'atelier, ce qui m'a évité une erreur.",
  "Je vais appliquer cette méthode dans mon emploi ou mon projet dès la fin de la formation.",
  "Je dois encore gagner en aisance à l'oral, mais la démarche est claire pour moi.",
];

/** Banque de la mise en situation à partir de son titre (« Exercice N »), sinon de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bExercice\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= EXERCICES_PRODUCTIONS.length) return n - 1;
  }
  const c = t.match(/\bBC02-([1-5])\b/);
  if (c) {
    const k = parseInt(c[1], 10);
    if (k === 1) return 0;
    if (k === 2) return /chiffr|propos|marge/i.test(t) ? 5 : 1;
    if (k === 3) return /objection|prix|paiement/i.test(t) ? 6 : /conclu|formalis/i.test(t) ? 7 : 2;
    if (k === 4) return /SWOT/i.test(t) ? 8 : 3;
    return /diaporama|optimis/i.test(t) ? 9 : 4;
  }
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickNTCB2ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isNTCB2Formation(intitule, code)) return null;
  // Les QCM ne reçoivent jamais de production écrite : leurs cases cochées viennent du générateur.
  if (/^\s*QCM\b/i.test(contexte || "")) return null;
  const fem = isFeminin(s.civilite, s.prenom);
  const bloc = blocExercice(contexte || "", exerciceIdx);
  const pool = EXERCICES_PRODUCTIONS[bloc];
  const production = pool[rang(stagiaireIdx, 3, pool.length)];
  const bilan = BILANS_PERSONNELS[rang(stagiaireIdx, bloc + 11, BILANS_PERSONNELS.length)];
  const entreprise = (s.entreprise || "").trim();
  const contexteEnt = entreprise && entreprise.toLowerCase() !== "entreprise"
    ? `J'ai rattaché l'exercice à la situation commerciale de ${entreprise}. `
    : "";
  return accorder(`${contexteEnt}${production} ${bilan}`, fem);
}

// ============================================================
// ÉVALUATION DES BESOINS — réponses humanisées, une par stagiaire
// ============================================================

const BESOINS_DIPLOMES = [
  "BTS Négociation et digitalisation de la relation client",
  "BTS Maintenance des systèmes, puis neuf ans de technicien de maintenance industrielle",
  "Baccalauréat STMG, puis six ans de vente en négoce de matériaux",
  "BTS Management commercial opérationnel",
  "DUT Génie thermique et énergie",
  "Licence professionnelle Commerce et distribution",
  "BTS Électrotechnique, puis quatre ans de conseil technique au comptoir",
  "Baccalauréat professionnel Métiers du commerce et de la vente",
  "BTS Conception et réalisation de systèmes automatiques",
  "Licence de sciences économiques, puis reconversion vers la vente",
  "Diplôme d'études supérieures obtenu à l'étranger, en cours de reconnaissance",
  "Aucun diplôme dans le domaine : douze ans d'expérience en logistique, puis responsable d'équipe",
  "BTS Technico-commercial, ancien intitulé du BTS Conseil et commercialisation de solutions techniques",
  "DUT Techniques de commercialisation",
  "Titre professionnel Conseiller relation client à distance",
  "Baccalauréat général, puis huit ans d'assistanat commercial",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir les cas pratiques la veille pour les lire avant la classe virtuelle.",
  "Non, aucune situation de handicap déclarée. Des pauses régulières loin de l'écran me conviennent.",
  "Non. Je porte des lunettes et j'apprécie que les documents partagés soient agrandis.",
  "Non, pas de handicap. Je suis peu à l'aise avec la visioconférence ; le test technique avant la session me rassure.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter le référent handicap à tout moment.",
  "Non. Je souhaite seulement disposer du support de cours en version numérique.",
  "Non, aucune situation de handicap. J'aurai un casque pour les jeux de rôle en sous-groupe.",
  "Non. Je préfère avoir les supports en PDF pour les annoter.",
  "Non, pas de besoin particulier. Le référent handicap m'a été présenté lors de l'entretien préalable.",
  "Non. Aucune situation de handicap ; je signalerai à la formatrice toute difficulté éventuelle.",
];

const BESOINS_DISPOS = [
  "Je suis disponible les neuf jours de formation, de <strong>09h00 à 13h00</strong> (le dernier jour jusqu'à 12h00), depuis mon domicile en classe virtuelle.",
  "Mon employeur a libéré les matinées de formation (<strong>09h00 – 13h00</strong>) et une salle au calme pour suivre la classe virtuelle.",
  "Je suis disponible toutes les matinées de <strong>09h00 à 13h00</strong> ; je consacrerai les après-midi à reprendre les cas pratiques.",
  "Je peux suivre l'intégralité des séances à distance, sur le créneau <strong>09h00 – 13h00</strong>, avec une connexion stable.",
  "Je suis disponible sur les deux semaines (<strong>09h00 – 13h00</strong>). Un collègue assure mes urgences pendant les séances.",
  "Disponibilité complète sur les neuf matinées (<strong>09h00 – 13h00</strong>). Je suivrai les séances depuis mon domicile, au calme.",
  "Chaque jour de formation, je suis disponible de <strong>09h00 à 13h00</strong> ; ma messagerie sera coupée pendant les séances.",
  "Je suis disponible de <strong>09h00 à 13h00</strong> ; mes rendez-vous de recherche d'emploi sont fixés l'après-midi.",
  "Je suivrai toutes les séances en classe virtuelle (<strong>09h00 – 13h00</strong>) et je prévois de refaire les exercices l'après-midi.",
  "Aucune contrainte sur le créneau <strong>09h00 – 13h00</strong> des deux semaines. J'ai vérifié la caméra, le micro et le partage d'écran.",
];

/** Réponses d'évaluation des besoins propres au bloc 2 du TP NTC, différentes pour chaque stagiaire. */
export function getNTCB2EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = ntcb2Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilNTCB2(idx, s.nom, s.prenom);
  const pick = (arr: string[], sel: number) => accorder(arr[rang(base, sel, arr.length)], fem);
  const ent = (txt: string) =>
    accorder(txt.replace(/\{le_sal\}/g, fem ? "la salariée" : "le salarié"), fem);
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
      : "Formation financée par le compte personnel de formation (bloc de compétences du titre RNCP39063), complété si besoin à titre personnel ou par France Travail selon la situation.",
    projetPro: ent(profil.projet),
    handicap: pick(BESOINS_HANDICAP, 6),
    // Les disponibilités suivent le nom du stagiaire : elles sont aussi lues hors de la session
    // (getDisponibilitesAnswer), sans rang, et doivent rester identiques partout.
    disponibilites: accorder(BESOINS_DISPOS[seed % BESOINS_DISPOS.length], fem),
  };
}
