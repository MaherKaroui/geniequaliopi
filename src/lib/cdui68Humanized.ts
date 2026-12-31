// ---------------------------------------------------------------------------
// « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS, Viry-Châtillon) — moteur de réponses HUMANISÉES.
// Module de 68 h en présentiel sur 10 jours préparant au titre professionnel Concepteur designer UI (niveau 6).
// 100 % statique (aucun appel IA / réseau). Chaque stagiaire reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par stagiaire (besoin, objectif, projet, attentes…), puis diplôme,
//     handicap, budget et disponibilités tirés à part
//   • test de positionnement de DÉBUT (10 questions ouvertes, dans l'ordre des 10 mises en situation, 12 variantes)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées, 12 variantes)
//   • productions des 10 mises en situation (8 variantes par mise en situation) et notes des QCM
//     (le générateur coche les réponses propres au stagiaire ; aucun corrigé n'est recopié)
// Le choix suit le rang du stagiaire dans la session par une permutation : deux stagiaires d'un même groupe
// (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// Inès, le studio « Atelier Pixelune » et la « Fromagerie Belcourt », cités dans les copies, sont FICTIFS
// (fil rouge du support de cours).
// ---------------------------------------------------------------------------

const normalize = (s?: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour le titre professionnel « Concepteur designer UI » (TP - Concepteur designer User Interface) :
 *  - code RNCP42140 saisi ou cité dans l'intitulé ;
 *  - ancien code RNCP35634 (échu le 13/07/2026) seulement si l'intitulé mentionne « designer UI » ou
 *    « User Interface » (le code 35634 désigne une autre certification dans certaines bases) ;
 *  - intitulé seul, tel que l'envoient IZILearn / CRM LMS : « Concepteur designer UI » ou « … User Interface ».
 * Accents, casse et tirets indifférents. À tester AVANT les règles génériques « design », « infographie », « web ».
 */
export function isCDUI68Formation(intitule?: string, code?: string): boolean {
  const t = normalize(intitule).replace(/[’‘`´]/g, "'").replace(/[–—-]/g, " ").replace(/\s+/g, " ");
  const c = (code || "").toUpperCase().replace(/\s/g, "");
  const mentionUI = /\bDESIGNER (UI|USER INTERFACE)\b/.test(t);
  if (/\bRNCP ?42140\b/.test(t) || c === "RNCP42140") return true;
  if ((/\bRNCP ?35634\b/.test(t) || c === "RNCP35634") && mentionUI) return true;
  return mentionUI && /\bCONCEPTEUR\b/.test(t) && c === "";
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function cdui68Seed(nom?: string, prenom?: string): number {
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

/** {e} → e au féminin ; {le} → le ; {ne} → ne ; {/se} → se (sinon r) ; {/ère} → ère (sinon er) */
function accorder(txt: string, fem: boolean): string {
  return txt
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
  typeof idx === "number" && idx >= 0 ? idx : cdui68Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// visuels (C1), interface et prototype (C2), animation (C3), supports imprimés (C4), webmarketing (C5),
// veille et équipe (C6), intégration (C7), CMS (C8), optimisation (C9), présentation du projet (transverse)
// ---------------------------------------------------------------------------
export const CDUI68_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Comment réalisez-vous un pictogramme ou un visuel, et comment choisissez-vous son format ?", reponseAttendue: "Dessin vectoriel pour les pictogrammes et logos, retouche non destructive pour les photos ; RVB pour l'écran, CMJN et 300 ppp pour l'impression ; SVG, WebP, JPEG ou PNG selon l'usage ; droits d'auteur vérifiés." },
    { question: "Comment concevez-vous l'interface d'une application, de l'idée au prototype ?", reponseAttendue: "Besoins et personas, parcours, arborescence, wireframes, maquettes sur une grille, design system, prototype interactif testé avec des utilisateurs ; règles d'accessibilité WCAG 2.2 et RGAA 4.1." },
    { question: "Comment préparez-vous une courte animation pour un réseau social ?", reponseAttendue: "Storyboard minuté, animation et montage, format vertical 9:16, export MP4 H.264, sous-titres pour la lecture sans son, pas de flash de plus de 3 fois par seconde, musique sous licence." },
    { question: "Que vérifiez-vous avant d'envoyer un flyer à l'imprimeur ?", reponseAttendue: "CMJN, 300 ppp à la taille réelle, fond perdu de 3 mm, marges de sécurité, polices incorporées, export PDF/X, relecture et bon à tirer signé par le client." },
    { question: "Comment construiriez-vous la stratégie webmarketing du lancement d'une boutique en ligne ?", reponseAttendue: "Objectifs SMART, cibles, canaux et budget, calendrier éditorial, référencement, réseaux sociaux, e-mailing avec consentement, indicateurs de performance et mesure d'audience conforme aux recommandations de la CNIL." },
    { question: "Comment faites-vous votre veille professionnelle et comment partagez-vous ce que vous apprenez ?", reponseAttendue: "Thèmes et sources fiables (W3C, MDN, DINUM, CNIL), flux et alertes, temps dédié, vérification de la fiabilité, synthèse datée partagée, ateliers et documentation pour l'équipe." },
    { question: "Comment intégrez-vous une page web à partir d'une maquette ?", reponseAttendue: "HTML sémantique, CSS responsive mobile first avec Flexbox ou Grid et media queries, formulaires accessibles, images optimisées, validation W3C, tests au clavier et sur plusieurs écrans." },
    { question: "Que savez-vous faire avec un CMS comme WordPress ?", reponseAttendue: "Installation, thème enfant, éditeur de blocs, extensions, rôles au moindre privilège, mises à jour, sauvegardes des fichiers et de la base, transfert SFTP, formulaires conformes au RGPD." },
    { question: "Comment savez-vous si un site fonctionne bien, et comment l'améliorez-vous ?", reponseAttendue: "Core Web Vitals, audit de référencement, d'accessibilité et d'éco-conception, analytics, tests utilisateurs et tests A/B, plan d'amélioration priorisé et mesure de l'effet." },
    { question: "Comment présenteriez-vous un de vos projets devant un jury ou un client ?", reponseAttendue: "Contexte et besoin, objectifs, démarche, livrables reliés aux compétences, résultats et indicateurs, difficultés et solutions, bilan ; réponses précises à l'entretien technique." },
  ],
  fin: [
    { question: "Comment réalisez-vous désormais les illustrations et les visuels d'un projet ?", reponseAttendue: "Vectoriel pour les pictogrammes, retouche non destructive, formats et couleurs adaptés à chaque support, charte respectée, licences vérifiées et sources notées." },
    { question: "Quelle démarche suivez-vous pour concevoir une interface et son prototype ?", reponseAttendue: "Personas, parcours, wireframes, maquettes, design system, prototype testé, contrastes, tailles des cibles et information non portée par la seule couleur." },
    { question: "Comment réalisez-vous une animation adaptée à son support de diffusion ?", reponseAttendue: "Storyboard, rythme, ratio et export adaptés, sous-titres, limites de clignotement, préférence de réduction des animations pour les micro-interactions." },
    { question: "Comment préparez-vous un support de communication imprimé et sa version numérique ?", reponseAttendue: "Hiérarchie de l'information, réglages d'impression complets, contrôle en amont, bon à tirer, PDF balisé ou version HTML accessible." },
    { question: "Comment pilotez-vous une stratégie webmarketing ?", reponseAttendue: "Objectifs SMART, canaux et budget justifiés, consentement et désinscription, cookies conformes, indicateurs suivis et ajustements." },
    { question: "Comment organisez-vous la veille et la montée en compétences de l'équipe ?", reponseAttendue: "Sources fiables, fréquence, synthèse partagée et datée, ateliers évalués, documentation du design system, rétrospectives." },
    { question: "Comment intégrez-vous une page web de qualité ?", reponseAttendue: "Structure sémantique, responsive mobile first, composants accessibles, images optimisées, validation et tests avant mise en ligne." },
    { question: "Comment adaptez-vous et sécurisez-vous un site WordPress ?", reponseAttendue: "Thème enfant, champs personnalisés, rôles nominatifs au moindre privilège, sauvegardes testées, mises à jour en préproduction, SFTP, formulaires conformes." },
    { question: "Comment menez-vous l'optimisation continue d'un site ?", reponseAttendue: "Mesures de départ, priorités selon l'impact, actions de performance, de référencement, d'accessibilité et d'éco-conception, tests, nouvelle mesure et itération." },
    { question: "Comment préparez-vous l'examen du titre professionnel ?", reponseAttendue: "Projet présenté par CCP avec livrables reliés aux compétences, Dossier Professionnel rédigé selon la trame, entraînement à l'entretien technique et au questionnaire professionnel." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// 0 = ne sait pas ou se trompe, 0,5 = notion partielle. Aucune réponse à 1 au début.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — visuels
  [
    ["Je dessine dans Photoshop et j'enregistre en JPEG pour tout.", 0],
    ["Je sais qu'un logo se fait plutôt en vectoriel, sans bien savoir pourquoi.", 0.5],
    ["Je prends des images sur internet, elles sont libres.", 0],
    ["J'utilise Canva, je n'ai jamais choisi de format moi-même.", 0],
    ["Je connais le PNG pour la transparence et le JPEG pour les photos.", 0.5],
    ["Je n'ai jamais réalisé de pictogramme.", 0],
    ["J'ai déjà utilisé Illustrator en cours, surtout l'outil plume.", 0.5],
    ["Je mets la même image partout, écran ou impression.", 0],
    ["Je sais qu'il y a une différence entre RVB et CMJN, sans savoir laquelle choisir.", 0.5],
    ["Je retouche directement sur la photo d'origine.", 0],
    ["J'ai entendu parler du SVG pour le web.", 0.5],
    ["Je ne sais pas ce qu'est une charte graphique.", 0],
  ],
  // Q2 — interface et prototype
  [
    ["Je commence directement par les couleurs et le logo.", 0],
    ["Je fais un croquis sur papier avant de dessiner l'écran.", 0.5],
    ["Je copie une application que j'aime bien.", 0],
    ["Je connais Figma de nom.", 0.5],
    ["Je ne connais pas la différence entre wireframe et maquette.", 0],
    ["Je pense aux utilisateurs, mais sans méthode précise.", 0.5],
    ["Le prototype, c'est le site terminé.", 0],
    ["J'ai déjà fait des écrans dans Adobe XD pour un projet d'école.", 0.5],
    ["L'accessibilité, je ne vois pas trop ce que c'est.", 0],
    ["Je sais qu'il faut que les textes soient lisibles, sans connaître de règle.", 0.5],
    ["Je dessine un seul écran, ça suffit pour montrer l'idée.", 0],
    ["J'ai entendu parler des personas en marketing.", 0.5],
  ],
  // Q3 — animation
  [
    ["Je filme avec mon téléphone et je publie directement.", 0],
    ["J'utilise CapCut pour monter des vidéos courtes.", 0.5],
    ["Je n'ai jamais fait d'animation.", 0],
    ["Je mets une musique à la mode, tout le monde le fait.", 0],
    ["Je sais qu'il faut un format vertical pour les stories.", 0.5],
    ["Je ne sais pas ce qu'est un storyboard.", 0],
    ["J'ai déjà animé un logo dans After Effects en suivant un tutoriel.", 0.5],
    ["Plus la vidéo est longue, mieux c'est.", 0],
    ["J'ajoute parfois du texte sur mes vidéos.", 0.5],
    ["J'exporte dans le format proposé par défaut, sans regarder.", 0],
    ["Je sais qu'on regarde souvent les vidéos sans le son.", 0.5],
    ["Je ne vois pas à quoi servent les animations dans une application.", 0],
  ],
  // Q4 — impression
  [
    ["J'envoie le fichier Word à l'imprimeur.", 0],
    ["Je vérifie l'orthographe avant d'envoyer.", 0.5],
    ["Je ne sais pas ce qu'est un fond perdu.", 0],
    ["J'enregistre en PNG et ça part.", 0],
    ["Je sais qu'il faut une bonne résolution pour imprimer.", 0.5],
    ["L'imprimeur s'occupe de tout, ce n'est pas mon rôle.", 0],
    ["J'ai déjà entendu parler du CMJN pour l'impression.", 0.5],
    ["Je n'ai jamais utilisé InDesign.", 0],
    ["Je demande au client de valider avant, par e-mail.", 0.5],
    ["Je mets le texte jusqu'au bord, ça fait plus de place.", 0],
    ["Je sais qu'il faut exporter en PDF, sans connaître les réglages.", 0.5],
    ["Je ne sais pas ce qu'est un bon à tirer.", 0],
  ],
  // Q5 — webmarketing
  [
    ["Je publie tous les jours sur les réseaux, ça suffit.", 0],
    ["Je fixerais un objectif de ventes, sans savoir le chiffrer.", 0.5],
    ["J'achète un fichier d'adresses e-mail.", 0],
    ["Je ne connais pas les termes SEO et SEA.", 0],
    ["Je sais que le référencement compte pour être trouvé sur Google.", 0.5],
    ["Le marketing, ce n'est pas le travail du designer.", 0],
    ["Je regarderais le nombre de likes pour savoir si ça marche.", 0.5],
    ["Je mets un bandeau cookies avec seulement « Accepter ».", 0],
    ["J'ai déjà utilisé Instagram pour une association.", 0.5],
    ["Je dépense tout le budget en publicité dès le premier jour.", 0],
    ["Je sais qu'il faut demander l'accord avant d'envoyer des e-mails, sans connaître les règles.", 0.5],
    ["Je ne sais pas ce qu'est un indicateur de performance.", 0],
  ],
  // Q6 — veille et équipe
  [
    ["Je regarde des vidéos quand j'ai le temps.", 0],
    ["Je suis quelques comptes de designers sur les réseaux.", 0.5],
    ["Je ne fais pas de veille.", 0],
    ["Je crois ce que je lis sur le premier site trouvé.", 0],
    ["Je lis parfois des articles sur les tendances du design.", 0.5],
    ["Je garde mes astuces pour moi.", 0],
    ["Je partage des liens à mes amis de promotion.", 0.5],
    ["Je ne connais pas le W3C.", 0],
    ["Je note les sites intéressants dans mes favoris.", 0.5],
    ["Une source, c'est une source, elles se valent toutes.", 0],
    ["Je suis abonné{e} à une lettre d'information sur le web.", 0.5],
    ["Je n'ai jamais animé d'atelier.", 0],
  ],
  // Q7 — intégration
  [
    ["Je ne sais pas coder.", 0],
    ["J'ai fait un peu de HTML et de CSS au lycée.", 0.5],
    ["J'utilise uniquement un constructeur de pages en glisser-déposer.", 0],
    ["Je mets tout dans des div.", 0],
    ["Je sais qu'une page doit s'adapter au téléphone.", 0.5],
    ["Le CSS, je ne sais pas à quoi ça sert.", 0],
    ["J'ai déjà suivi un tutoriel sur Flexbox.", 0.5],
    ["Je ne vérifie jamais mon code.", 0],
    ["Je connais les balises de titre h1, h2.", 0.5],
    ["Les images, je les mets en très grande taille pour la qualité.", 0],
    ["Je sais qu'il faut un texte alternatif sur les images, sans plus.", 0.5],
    ["Je copie du code trouvé sans le comprendre.", 0],
  ],
  // Q8 — CMS
  [
    ["Je n'ai jamais utilisé WordPress.", 0],
    ["J'ai déjà publié des articles sur un blog WordPress.", 0.5],
    ["Je modifie directement les fichiers du thème.", 0],
    ["Tout le monde utilise le même compte administrateur, c'est plus simple.", 0],
    ["Je sais installer une extension.", 0.5],
    ["Les mises à jour cassent le site, donc je ne les fais pas.", 0],
    ["J'ai entendu parler de WooCommerce pour les boutiques.", 0.5],
    ["Je ne sais pas ce qu'est une sauvegarde de base de données.", 0],
    ["Je sais changer de thème depuis le tableau de bord.", 0.5],
    ["Je ne connais pas le FTP.", 0],
    ["J'ai déjà créé une page avec l'éditeur de blocs.", 0.5],
    ["Le PHP, je ne sais pas ce que c'est.", 0],
  ],
  // Q9 — optimisation
  [
    ["Si le site s'affiche chez moi, c'est qu'il marche.", 0],
    ["Je regarde si le site est lent sur mon téléphone.", 0.5],
    ["Je ne connais aucun outil d'audit.", 0],
    ["Un site terminé n'a plus besoin d'être modifié.", 0],
    ["J'ai déjà entendu parler de Google Analytics.", 0.5],
    ["Je ne sais pas ce que sont les Core Web Vitals.", 0],
    ["Je sais que des images trop lourdes ralentissent un site.", 0.5],
    ["L'accessibilité, ça ne concerne que peu de personnes.", 0],
    ["Je demanderais l'avis de quelques amis sur le site.", 0.5],
    ["Le référencement, on le fait une fois et c'est fini.", 0],
    ["J'ai déjà lancé PageSpeed Insights une fois.", 0.5],
    ["Je ne connais pas l'éco-conception.", 0],
  ],
  // Q10 — présentation du projet
  [
    ["Je montre mes écrans sans expliquer.", 0],
    ["Je raconterais le projet dans l'ordre où je l'ai fait.", 0.5],
    ["Je ne sais pas ce qu'est un Dossier Professionnel.", 0],
    ["Je suis très mal à l'aise à l'oral.", 0],
    ["Je préparerais un diaporama avec mes réalisations.", 0.5],
    ["Le jury n'a pas besoin de connaître mes choix.", 0],
    ["J'expliquerais le besoin du client avant de montrer le résultat.", 0.5],
    ["Je n'ai jamais présenté de projet.", 0],
    ["J'ai déjà présenté un projet en groupe à l'école.", 0.5],
    ["Je réponds aux questions au hasard.", 0],
    ["Je sais qu'il faut un portfolio, je n'en ai pas encore.", 0.5],
    ["Je ne connais pas le déroulement de l'examen du titre.", 0],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  [
    ["Pictogrammes en vectoriel sur une grille commune, export SVG ; photos retouchées avec des calques de réglage et des masques.", 1],
    ["Je choisis RVB et WebP pour l'écran, CMJN et 300 ppp pour l'impression.", 1],
    ["Je vérifie la licence de chaque image et je note la source.", 1],
    ["Je travaille en non destructif et je garde toujours le fichier source.", 1],
    ["Je respecte la charte : couleurs, typographies, règles du logo.", 0.5],
    ["J'exporte plusieurs tailles d'image pour le site.", 0.5],
    ["Je fais attention au contraste des textes sur mes visuels.", 0.5],
    ["Pour un logo, toujours du vectoriel, puis des déclinaisons.", 1],
    ["Je donne un texte alternatif aux images qui portent une information.", 1],
    ["Je compare mon visuel sur écran et sur une épreuve imprimée.", 0.5],
    ["J'harmonise l'épaisseur des traits et les rayons de mes pictogrammes.", 1],
    ["Je refuse les images trouvées sur internet sans licence.", 0.5],
  ],
  [
    ["Je pars des personas et du parcours, puis wireframes, maquettes et prototype testé.", 1],
    ["Je construis un design system avec composants, variantes et états.", 1],
    ["Je vérifie les contrastes, les tailles des cibles et le focus.", 1],
    ["Je teste le prototype avec quelques utilisateurs avant le développement.", 1],
    ["Je ne transmets jamais une information par la seule couleur.", 1],
    ["Je travaille sur une grille et en mobile first.", 0.5],
    ["Je fais valider les wireframes avant de passer aux couleurs.", 0.5],
    ["Je documente les règles d'usage des composants.", 0.5],
    ["Je réduis le nombre d'étapes du parcours de commande.", 0.5],
    ["Je m'appuie sur les WCAG 2.2 et le RGAA 4.1.", 1],
    ["J'anticipe les messages d'erreur et les états vides.", 0.5],
    ["Je prépare des spécifications claires pour l'intégration.", 0.5],
  ],
  [
    ["Storyboard minuté, format 9:16, export MP4 H.264 et sous-titres.", 1],
    ["J'évite les flashs et je respecte prefers-reduced-motion.", 1],
    ["J'utilise une musique libre de droits ou sous licence.", 1],
    ["Je place une accroche dès la première seconde.", 0.5],
    ["Mes micro-interactions durent environ 200 à 300 millisecondes.", 1],
    ["Je garde les textes dans la zone de sécurité du format.", 0.5],
    ["Je décline la vidéo en plusieurs ratios selon le réseau.", 0.5],
    ["J'utilise des courbes ease-out pour des mouvements naturels.", 0.5],
    ["Je fais court : 10 à 15 secondes pour une publication.", 0.5],
    ["J'ajoute une description textuelle à la publication.", 0.5],
    ["Je vérifie le rendu sur téléphone avant de publier.", 0.5],
    ["Je relis le storyboard avec le client avant d'animer.", 0.5],
  ],
  [
    ["CMJN, 300 ppp, fond perdu de 3 mm, marges de sécurité et export PDF/X.", 1],
    ["Je fais signer le bon à tirer avant toute impression.", 1],
    ["Je hiérarchise : un message principal, une image forte, un appel à l'action.", 1],
    ["Je lance le contrôle en amont d'InDesign avant l'export.", 0.5],
    ["Je limite le support à deux familles typographiques.", 0.5],
    ["Je fais une version PDF balisée pour l'envoi par e-mail.", 1],
    ["Je teste le QR code avant l'envoi à l'imprimeur.", 0.5],
    ["Je demande le profil colorimétrique de l'imprimeur.", 0.5],
    ["J'incorpore les polices et je vérifie les liens des images.", 0.5],
    ["Je fais relire les informations pratiques par le client.", 0.5],
    ["Je réduis le poids de la version numérique.", 0.5],
    ["Je vérifie les traits de coupe et les fonds perdus à l'aperçu.", 0.5],
  ],
  [
    ["Objectifs SMART, canaux choisis selon la cible, budget réparti puis réajusté.", 1],
    ["Je n'envoie des e-mails commerciaux qu'aux personnes qui ont consenti, avec un lien de désinscription.", 1],
    ["Mon bandeau cookies permet de refuser aussi facilement que d'accepter.", 1],
    ["Je suis le taux de conversion, le panier moyen et le coût par commande.", 1],
    ["Je prépare un calendrier éditorial pour les réseaux sociaux.", 0.5],
    ["J'optimise les pages produits pour le référencement local.", 0.5],
    ["Je configure la mesure d'audience selon les conditions de la CNIL.", 1],
    ["Je teste une petite campagne avant d'augmenter le budget.", 0.5],
    ["Je relie chaque indicateur à un objectif.", 0.5],
    ["Je définis une ligne éditoriale avec le client.", 0.5],
    ["Je fais un point mensuel sur les résultats.", 0.5],
    ["Je collecte les adresses avec une case non précochée.", 0.5],
  ],
  [
    ["Veille organisée : sources officielles, flux RSS, une heure par semaine.", 1],
    ["Je vérifie l'auteur, la date et je recoupe avant de partager.", 1],
    ["Je partage une synthèse datée avec le lien et la conséquence pour nos projets.", 1],
    ["J'ai animé un atelier sur les contrastes avec un exercice en binôme.", 1],
    ["Je documente les bonnes pratiques dans le design system.", 0.5],
    ["Je suis le W3C, MDN, la DINUM et la CNIL.", 0.5],
    ["Je cite les sources et je résume sans recopier.", 0.5],
    ["Je propose une rétrospective après chaque projet.", 0.5],
    ["Je classe ma veille par thème dans un outil partagé.", 0.5],
    ["J'évalue l'atelier et je fais un suivi.", 0.5],
    ["Je distingue information, opinion et publicité.", 0.5],
    ["Je propose des binômes pour transmettre une compétence.", 0.5],
  ],
  [
    ["HTML sémantique avec un seul h1, CSS mobile first avec Grid et media queries.", 1],
    ["Je relie chaque champ à son label et j'utilise de vrais boutons.", 1],
    ["J'optimise les images avec srcset, WebP et chargement différé.", 1],
    ["Je valide le code avec le validateur du W3C.", 0.5],
    ["Je teste la page au clavier et avec un lecteur d'écran.", 1],
    ["J'indique la langue de la page et un titre unique.", 0.5],
    ["Je précise la largeur et la hauteur des images pour éviter les décalages.", 0.5],
    ["Je teste sur plusieurs navigateurs et tailles d'écran.", 0.5],
    ["Je transfère les fichiers par SFTP.", 0.5],
    ["J'utilise des unités relatives pour les textes.", 0.5],
    ["Je garde un focus visible sur tous les éléments interactifs.", 0.5],
    ["J'organise mes fichiers CSS par composants.", 0.5],
  ],
  [
    ["Thème enfant pour personnaliser, jamais de modification du thème parent.", 1],
    ["Un compte nominatif par personne, au moindre privilège.", 1],
    ["Sauvegarde des fichiers et de la base avant chaque mise à jour, testée.", 1],
    ["Je fais les mises à jour d'abord en préproduction.", 0.5],
    ["Je supprime les extensions inutilisées.", 0.5],
    ["Je transfère les fichiers par SFTP, jamais en FTP simple.", 0.5],
    ["J'ajoute des champs personnalisés aux produits et je les affiche dans le thème enfant.", 1],
    ["Mon formulaire collecte le minimum et informe la personne.", 0.5],
    ["J'active la double authentification pour l'administrateur.", 0.5],
    ["Je choisis des extensions issues de sources fiables.", 0.5],
    ["Je configure les rôles de la boutique pour le personnel.", 0.5],
    ["Je stocke les sauvegardes hors du serveur.", 0.5],
  ],
  [
    ["Je mesure les Core Web Vitals, je priorise et je mesure à nouveau après correction.", 1],
    ["J'allège les images et les scripts, dans l'esprit du RGESN.", 1],
    ["Titres et descriptions uniques, suivi dans la Search Console.", 1],
    ["Je corrige les non-conformités d'accessibilité relevées à l'audit.", 0.5],
    ["Je teste les étapes difficiles avec des utilisateurs, puis un test A/B.", 1],
    ["Je tiens un plan d'amélioration daté.", 0.5],
    ["Je suis le taux d'abandon de panier dans l'analytics.", 0.5],
    ["Je réduis le nombre de requêtes par page.", 0.5],
    ["Je vise un LCP de 2,5 s au plus.", 0.5],
    ["Je reprends l'audit à chaque grande évolution du site.", 0.5],
    ["Je classe les problèmes selon leur impact et leur effort.", 0.5],
    ["Je présente les résultats au client chaque mois.", 0.5],
  ],
  [
    ["Je présente le besoin, la démarche, les livrables par CCP et les résultats.", 1],
    ["Chaque livrable est relié à une compétence du référentiel.", 1],
    ["J'ai rédigé mes situations du Dossier Professionnel selon la trame.", 1],
    ["Je me suis entraîné{e} à l'entretien technique avec le groupe.", 0.5],
    ["Je sais expliquer mes erreurs et ce que j'ai corrigé.", 0.5],
    ["Je respecte le temps de présentation.", 0.5],
    ["Mon portfolio reprend le projet Fromagerie Belcourt.", 0.5],
    ["Je prépare des réponses aux questions probables du jury.", 0.5],
    ["J'utilise le vocabulaire professionnel du référentiel.", 0.5],
    ["Je connais le déroulement de l'examen et le rôle des ECF.", 1],
    ["Je montre les mesures qui prouvent les résultats.", 0.5],
    ["Je conclus par un bilan et des perspectives.", 0.5],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début. */
const SEL_DEBUT = [54, 51, 45, 45, 4, 8, 57, 36, 47, 13];

export function getCDUI68AutoAnswers(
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
export function cdui68NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function cdui68BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((cdui68NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/** Réponses au QCM de positionnement de début : exactement `cdui68BonnesQcmDebut` bonnes réponses. */
export function cdui68ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = cdui68BonnesQcmDebut(n, idx, nom, prenom);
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
export function cdui68NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — une situation cohérente par stagiaire (étudiants, demandeurs d'emploi, jeunes,
// personnes en reconversion : public de la formation).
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
    besoin: "Obtenir le titre professionnel Concepteur designer UI après des études en arts appliqués.",
    objectif: "Je veux maîtriser la conception d'interfaces et le prototypage, de la recherche utilisateur au prototype testé.",
    projet: "La formation me permettra de candidater à des postes de designer d'interface en agence.",
    attentes: "Il est attendu que {le_sta} conçoive des interfaces accessibles et présente un projet complet au jury.",
    missions: "Étudiant{e} en fin de cursus d'arts appliqués, projets graphiques scolaires.",
    contribution: "Elle doit compléter ma formation par les compétences web et webmarketing.",
  },
  {
    besoin: "Se reconvertir dans le design numérique après plusieurs années dans le commerce.",
    objectif: "Mon objectif est d'acquérir une méthode complète, du visuel au site en ligne.",
    projet: "Elle est la première étape de ma reconversion vers un métier créatif.",
    attentes: "Il est attendu que {le_sta} acquière les bases des logiciels et une démarche professionnelle.",
    missions: "Vendeu{/se} en magasin, projet de reconversion dans le design.",
    contribution: "Elle doit me permettre de changer de métier et de constituer un portfolio.",
  },
  {
    besoin: "Retrouver un emploi dans la communication en actualisant ses compétences numériques.",
    objectif: "Je souhaite maîtriser l'intégration web et l'administration de WordPress.",
    projet: "Elle m'aidera à répondre aux offres qui demandent des compétences web.",
    attentes: "Il est attendu que {le_sta} intègre des pages et gère un site WordPress en sécurité.",
    missions: "Demandeu{/se} d'emploi, ancien{ne} assistant{e} de communication.",
    contribution: "Elle doit rendre mon profil plus complet pour les recruteurs.",
  },
  {
    besoin: "Structurer une pratique autodidacte du graphisme.",
    objectif: "Mon objectif est de travailler avec méthode : formats, chartes, droits d'auteur, préparation des fichiers.",
    projet: "Elle me permettra de proposer mes services à de petites entreprises.",
    attentes: "Il est attendu que {le_sta} livre des fichiers conformes pour l'écran et l'impression.",
    missions: "Graphiste autodidacte, réalisations pour des associations.",
    contribution: "Elle doit professionnaliser mes livrables.",
  },
  {
    besoin: "Préparer une activité indépendante de designer d'interface.",
    objectif: "Je veux savoir conduire un projet client de bout en bout, jusqu'à l'optimisation du site.",
    projet: "Elle m'aidera à lancer mon activité en micro-entreprise.",
    attentes: "Il est attendu que {le_sta} conduise un projet complet et mesure ses résultats.",
    missions: "Projet de création d'activité dans le design numérique.",
    contribution: "Elle doit me donner une offre de services crédible.",
  },
  {
    besoin: "Comprendre l'accessibilité numérique, devenue obligatoire pour de nombreux services en ligne.",
    objectif: "Mon objectif est d'appliquer les WCAG 2.2 et le RGAA 4.1 dès la maquette.",
    projet: "Elle me permettra de me spécialiser dans la conception accessible.",
    attentes: "Il est attendu que {le_sta} vérifie l'accessibilité de chaque interface conçue.",
    missions: "Jeune diplômé{e} en communication visuelle.",
    contribution: "Elle doit me donner une compétence recherchée par les employeurs.",
  },
  {
    besoin: "Ajouter les compétences webmarketing à une pratique du design graphique.",
    objectif: "Je souhaite construire une stratégie webmarketing et suivre ses indicateurs.",
    projet: "Elle m'aidera à accompagner mes clients au-delà du graphisme.",
    attentes: "Il est attendu que {le_sta} relie ses créations à des objectifs mesurables.",
    missions: "Graphiste en agence de communication.",
    contribution: "Elle doit élargir mes missions dans l'agence.",
  },
  {
    besoin: "Passer de l'impression au numérique après une expérience en imprimerie.",
    objectif: "Mon objectif est de concevoir des interfaces et des animations pour le web.",
    projet: "Elle me permettra d'évoluer vers un poste de designer numérique.",
    attentes: "Il est attendu que {le_sta} transpose sa maîtrise du print aux interfaces numériques.",
    missions: "Salarié{e} en prépresse dans une imprimerie.",
    contribution: "Elle doit faciliter mon évolution professionnelle.",
  },
  {
    besoin: "Valider par un titre professionnel une expérience de webdesign sans diplôme.",
    objectif: "Je veux formaliser mes pratiques et préparer le Dossier Professionnel.",
    projet: "Elle m'aidera à obtenir le titre et à évoluer dans mon entreprise.",
    attentes: "Il est attendu que {le_sta} rédige son Dossier Professionnel et présente un projet structuré.",
    missions: "Webdesigner sans diplôme dans une petite entreprise.",
    contribution: "Elle doit reconnaître officiellement mes compétences.",
  },
  {
    besoin: "S'orienter vers les métiers du numérique après le baccalauréat.",
    objectif: "Mon objectif est de découvrir et pratiquer toutes les facettes du design d'interface.",
    projet: "Elle me permettra de confirmer mon orientation et de trouver une alternance.",
    attentes: "Il est attendu que {le_sta} acquière les bases et construise un premier portfolio.",
    missions: "Jeune bacheli{/ère} en recherche d'orientation.",
    contribution: "Elle doit m'ouvrir les portes d'un premier emploi ou d'une alternance.",
  },
  {
    besoin: "Créer et animer le site et les réseaux sociaux d'une petite structure.",
    objectif: "Je souhaite savoir intégrer, adapter un CMS et animer une communication numérique.",
    projet: "Elle m'aidera à reprendre la communication numérique de ma structure.",
    attentes: "Il est attendu que {le_sta} gère le site et les publications de façon autonome.",
    missions: "Chargé{e} de communication bénévole dans une association.",
    contribution: "Elle doit rendre la structure plus visible en ligne.",
  },
  {
    besoin: "Concevoir des interfaces utilisables par toutes et tous, y compris les personnes en situation de handicap.",
    objectif: "Mon objectif est de tester mes maquettes avec des utilisateurs et d'en corriger les défauts.",
    projet: "Elle m'aidera à travailler sur des services numériques publics ou de santé.",
    attentes: "Il est attendu que {le_sta} mène des tests utilisateurs et améliore ses interfaces.",
    missions: "Demandeu{/se} d'emploi diplômé{e} en design produit.",
    contribution: "Elle doit orienter mon projet vers la conception centrée utilisateur.",
  },
];

/** Profil du stagiaire : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilCDUI68(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

function entAccords(txt: string, fem: boolean): string {
  return accorder(txt.replace(/\{le_sta\}/g, fem ? "la stagiaire" : "le stagiaire"), fem);
}

export function getCDUI68Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return entAccords(profilCDUI68(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production du stagiaire sur le fil rouge de la Fromagerie Belcourt
// Indices : 0 visuels (C1), 1 interface et prototype (C2), 2 animation (C3), 3 flyer et carte (C4),
//           4 webmarketing (C5), 5 veille et atelier (C6), 6 intégration (C7), 7 WordPress (C8),
//           8 audit et optimisation (C9), 9 présentation du projet (transverse) ; 8 productions par banque.
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Visuels (C1)
  [
    "J'ai dessiné les quatre pictogrammes de la Fromagerie Belcourt dans Illustrator, sur une grille de 24 × 24, avec la même épaisseur de trait, puis exporté en SVG.",
    "Pour la photo du plateau, j'ai travaillé avec des calques de réglage et un masque, sans toucher aux pixels d'origine ; le fichier source est conservé.",
    "J'ai prévu un WebP en trois tailles pour le site et une version CMJN à 300 ppp pour le flyer.",
    "La photo « trouvée sur internet » n'avait pas de licence : j'ai proposé au gérant une séance photo en boutique.",
    "Mes pictogrammes vache, chèvre et brebis gardent les mêmes rayons d'angle ; le coup de cœur reprend la couleur d'accent de la charte.",
    "J'ai utilisé Inkscape pour les pictogrammes et GIMP pour la retouche, avec des calques séparés pour chaque correction.",
    "J'ai vérifié le contraste du texte posé sur le visuel produit et ajouté un voile sombre pour atteindre 4,5:1.",
    "J'ai noté la source et la licence de chaque image dans un tableau joint aux fichiers livrés.",
  ],
  // 1 — Interface et prototype (C2)
  [
    "J'ai décrit le parcours de commande de la Fromagerie Belcourt en sept étapes, de l'accueil à la confirmation du créneau de retrait.",
    "J'ai fait les wireframes en basse fidélité, validés avec le gérant, avant de passer aux maquettes sur une grille de quatre colonnes.",
    "Mon design system contient les couleurs, l'échelle typographique, les espacements et les composants bouton, carte produit et champ avec leurs états.",
    "J'ai testé le prototype Figma avec quatre personnes du groupe : l'étape du choix du poids posait problème, je l'ai simplifiée.",
    "J'ai agrandi les boutons à 44 pixels de haut et ajouté un libellé « Promo » en plus de la couleur rouge.",
    "J'ai vérifié tous les contrastes de la maquette avec un outil de contrôle et corrigé le gris des textes secondaires.",
    "J'ai prévu une commande sans compte pour les clients pressés, ce qui retire deux écrans du parcours.",
    "J'ai documenté les messages d'erreur du formulaire de paiement, explicites et placés sous chaque champ.",
  ],
  // 2 — Animation (C3)
  [
    "Mon storyboard compte cinq vignettes : plateau de fromages, gros plan sur le comté, message « commandez, retirez en boutique », logo, appel à l'action.",
    "J'ai exporté l'animation en 1080 × 1920, 30 images par seconde, en MP4 H.264, avec les textes dans la zone de sécurité.",
    "J'ai incrusté tous les messages en texte, car la vidéo sera souvent lue sans le son.",
    "J'ai choisi une musique libre de droits et noté sa licence dans le dossier du projet.",
    "Pour l'ajout au panier, le produit glisse vers l'icône du panier en 250 millisecondes avec une courbe ease-out.",
    "Quand l'utilisateur demande moins d'animations, la micro-interaction est remplacée par un simple changement du compteur.",
    "Dans mon animation, j'ai vérifié qu'aucun effet ne clignote plus de trois fois par seconde.",
    "J'ai fait une version carrée de l'animation pour le fil d'actualité en plus de la version verticale.",
  ],
  // 3 — Flyer et carte (C4)
  [
    "J'ai mis en page le flyer A5 dans InDesign avec 3 mm de fond perdu et 5 mm de marges de sécurité, puis exporté en PDF/X.",
    "Hiérarchie du flyer : le message « La Fromagerie Belcourt en ligne », une photo, les informations pratiques et un QR code testé.",
    "J'ai converti les images en CMJN à 300 ppp à la taille réelle et incorporé les polices.",
    "Le contrôle en amont signalait une image à 150 ppp ; je l'ai remplacée avant l'export.",
    "Le gérant a signé le bon à tirer après relecture des horaires et de l'adresse du site.",
    "Pour la version e-mail, j'ai exporté un PDF balisé avec les textes alternatifs et l'ordre de lecture vérifié.",
    "J'ai limité le flyer à deux familles typographiques et aligné tous les blocs sur une grille.",
    "Pour la carte de fidélité, j'ai prévu des cases de tampon assez grandes et un contraste suffisant.",
  ],
  // 4 — Webmarketing (C5)
  [
    "Mes objectifs SMART : 60 commandes en ligne par mois à la fin du troisième mois et 25 % de nouveaux clients.",
    "J'ai réparti les 600 € : 350 € de publicité locale ciblée, 150 € de contenus photo et vidéo, 100 € d'outil d'e-mailing.",
    "La liste de 300 adresses collectées sans consentement ne peut pas servir à la prospection ; j'ai proposé une case non précochée en caisse et sur le site.",
    "Chaque e-mail contiendra un lien de désinscription, et le bandeau cookies permet de refuser aussi facilement que d'accepter.",
    "Je suis le taux de conversion, le panier moyen et le coût par commande dans un tableau mensuel.",
    "J'ai prévu un calendrier éditorial de trois publications par semaine sur le réseau social de la fromagerie.",
    "J'ai optimisé les fiches produits et la fiche d'établissement pour le référencement local à Juvisy-sur-Orge.",
    "La mesure d'audience est configurée selon les conditions d'exemption de la CNIL ; sinon elle passe par le consentement.",
  ],
  // 5 — Veille et atelier (C6)
  [
    "J'ai proposé à l'Atelier Pixelune une veille sur cinq thèmes avec des flux RSS du W3C, de MDN, de la DINUM et de la CNIL.",
    "Avant de partager une information, je vérifie l'auteur, la date et je cherche la source primaire.",
    "Chaque vendredi, je publie une synthèse de cinq lignes dans l'outil partagé de l'équipe, avec la conséquence pour nos projets.",
    "J'ai animé un atelier d'une heure sur les contrastes : démonstration, exercice en binôme sur une vraie maquette, fiche mémo.",
    "J'ai ajouté la fiche mémo de l'atelier dans la documentation du design system.",
    "J'ai classé la veille en « à appliquer » et « à surveiller » pour que l'équipe s'en serve vraiment.",
    "À la rétrospective suivante, l'équipe a décidé de vérifier les contrastes avant chaque envoi de maquette.",
    "Je cite toujours la source et je résume, sans recopier l'article.",
  ],
  // 6 — Intégration (C7)
  [
    "J'ai structuré la page du comté 18 mois avec header, nav, main, un seul h1, une figure pour la photo et un footer.",
    "La page est en une colonne sur mobile, puis en grille de deux colonnes avec CSS Grid à partir de 768 pixels.",
    "Le choix du poids est un groupe de boutons radio dans un fieldset avec une légende, et le bouton d'ajout est un vrai bouton.",
    "La photo est en WebP avec srcset, avec largeur et hauteur indiquées pour éviter les décalages.",
    "Le validateur du W3C a relevé un attribut en double ; je l'ai corrigé avant la mise en ligne.",
    "J'ai testé la page au clavier : le focus est visible sur chaque élément et l'ordre est logique.",
    "J'ai transféré les fichiers par SFTP et vérifié l'affichage sur trois navigateurs.",
    "Le message « ajouté au panier » est annoncé aux lecteurs d'écran grâce à une zone dédiée.",
  ],
  // 7 — WordPress (C8)
  [
    "J'ai créé un thème enfant et y ai reporté les modifications que le gérant avait faites dans le thème parent.",
    "Chaque personne de la fromagerie a maintenant son compte, avec le rôle de gestionnaire de boutique ou d'éditeur ; un seul administrateur.",
    "Avant toute intervention, j'ai sauvegardé les fichiers et la base de données, puis programmé des sauvegardes automatiques hors du serveur.",
    "J'ai mis à jour le cœur, le thème et les extensions d'abord sur une copie de préproduction.",
    "J'ai ajouté le champ « affinage » aux fiches produits et je l'affiche dans le gabarit du thème enfant.",
    "Le formulaire de contact ne demande que le nom, l'e-mail et le message, avec une mention d'information RGPD.",
    "J'ai supprimé quatre extensions inutilisées et activé la double authentification pour l'administrateur.",
    "Je n'utilise plus que le SFTP pour transférer les fichiers du thème enfant.",
  ],
  // 8 — Audit et optimisation (C9)
  [
    "Le LCP de 4,2 s dépasse le seuil de 2,5 s : j'ai compressé l'image principale en WebP et je l'ai préchargée.",
    "J'ai donné un titre et une description uniques à chaque page produit et suivi l'indexation dans la Search Console.",
    "J'ai ajouté les textes alternatifs manquants et corrigé les contrastes directement dans le design system.",
    "J'ai observé cinq clients sur l'étape du créneau de retrait, puis lancé un test A/B avec une version simplifiée.",
    "Mon tableau de priorités classe chaque problème selon son impact sur les clients et l'effort demandé.",
    "J'ai supprimé deux scripts inutiles et réduit le poids moyen des pages, comme le recommande le RGESN.",
    "Après les corrections, j'ai mesuré à nouveau les Core Web Vitals et le taux d'abandon de panier.",
    "J'ai prévu un nouvel audit d'accessibilité plus complet et la publication d'une déclaration d'accessibilité.",
  ],
  // 9 — Présentation du projet (transverse)
  [
    "Mon plan : besoin de la Fromagerie Belcourt, objectifs, démarche, livrables par CCP, résultats, difficultés, bilan.",
    "Pour le CCP1, je montre les pictogrammes, le prototype et le flyer ; pour le CCP2, le plan webmarketing ; pour le CCP3, la page intégrée et l'audit.",
    "J'ai rédigé une situation du Dossier Professionnel sur l'intégration de la page produit : contexte, actions, résultats, ce que j'améliorerais.",
    "J'ai préparé une réponse à la question sur l'accessibilité : contrastes vérifiés, cibles agrandies, tests au clavier.",
    "Le jury simulé m'a demandé pourquoi un thème enfant ; j'ai expliqué la conservation des modifications aux mises à jour.",
    "J'ai chronométré ma présentation pour rester dans le temps prévu.",
    "J'ai relié chaque livrable à une compétence du référentiel sur une diapositive de synthèse.",
    "J'ai reconnu une limite de mon projet, l'absence de test A/B réel, et expliqué comment je le mènerais.",
  ],
];

const BILANS_PERSONNELS = [
  "Cette mise en situation m'a appris à justifier chaque choix par le besoin de l'utilisateur.",
  "Le plus difficile a été de tenir le temps ; je vais m'entraîner encore sur ce type de livrable.",
  "J'ai comparé mon travail avec celui d'une autre personne du groupe, ce qui m'a fait corriger un oubli.",
  "Je vais réutiliser ce livrable dans mon portfolio et dans mon Dossier Professionnel.",
  "La correction du formateur m'a permis de repérer une erreur que je faisais sans le savoir.",
  "J'avais des doutes sur ce point en arrivant, je me sens maintenant capable de l'expliquer.",
  "Je me suis appuyé{e} sur la fiche méthode remise en formation.",
  "Je n'ai pas eu le temps de tout détailler, mais l'essentiel est là.",
  "J'ai posé une question au formateur pendant l'atelier, ce qui m'a évité une erreur.",
  "Je vais relire la documentation officielle sur ce sujet.",
  "Je dois encore gagner en rapidité, mais je connais les étapes.",
  "Les retours du groupe m'ont aidé{e} à améliorer mon livrable.",
];

/** Banque de la mise en situation à partir de son titre (« Exercice N »), sinon de son contenu ou de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bExercice\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= EXERCICES_PRODUCTIONS.length) return n - 1;
  }
  if (/jury|transverse|dossier professionnel/i.test(t)) return 9;
  if (/audit|optimis/i.test(t)) return 8;
  if (/wordpress|cms|gestion de contenus/i.test(t)) return 7;
  if (/int[ée]gr|html|responsive/i.test(t)) return 6;
  if (/veille|atelier/i.test(t)) return 5;
  if (/webmarketing|marketing/i.test(t)) return 4;
  if (/flyer|impression|support/i.test(t)) return 3;
  if (/anima/i.test(t)) return 2;
  if (/interface|prototype|maquette/i.test(t)) return 1;
  if (/pictogramme|visuel|illustration/i.test(t)) return 0;
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickCDUI68ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isCDUI68Formation(intitule, code)) return null;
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
  "Baccalauréat général",
  "Baccalauréat technologique STD2A (sciences et technologies du design et des arts appliqués)",
  "BTS Communication",
  "Licence d'arts plastiques",
  "DN MADe mention graphisme",
  "BUT Métiers du multimédia et de l'internet",
  "Titre professionnel Infographiste metteur en page",
  "Baccalauréat professionnel dans le secteur du commerce",
  "Aucun diplôme : graphisme pratiqué en autodidacte depuis trois ans",
  "Licence de langues étrangères appliquées",
  "BTS Négociation et digitalisation de la relation client",
  "CAP Signalétique et décors graphiques",
  "Licence d'informatique, non terminée",
  "Baccalauréat technologique STMG",
  "Master en communication",
  "Diplôme étranger de niveau licence en design graphique",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir les supports à l'avance.",
  "Non, aucune situation de handicap déclarée. Un écran de grande taille me convient pour travailler.",
  "Non. Je porte des lunettes, ce qui ne pose pas de difficulté.",
  "Non, pas de handicap. J'apprécie les pauses régulières pendant les journées sur écran.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter le référent handicap à tout moment.",
  "Non. Je lis plus lentement : j'apprécie de disposer des supports à la fin de chaque journée.",
  "Non, aucune situation de handicap. Je préfère pratiquer rapidement sur poste.",
  "Non. Je préfère avoir les fiches méthodes imprimées pour les annoter.",
  "Non, pas de besoin particulier. Le référent handicap m'a été présenté lors de l'entretien préalable.",
  "Non. Aucune situation de handicap ; je signalerai au formateur toute difficulté éventuelle.",
];

const BESOINS_DISPOS = [
  "Je suis disponible pour les 10 journées en présentiel, à Viry-Châtillon.",
  "J'ai bloqué les 10 journées de formation en salle, de 10h00 à 18h00.",
  "Je suis disponible pour les 10 journées, sur place à Viry-Châtillon.",
  "Je peux suivre les 10 journées en présentiel sans contrainte particulière.",
  "Je suis disponible pour les 10 journées ; j'ai décalé mes autres engagements.",
  "Disponibilité complète pour les 10 journées en salle. J'ai bien reçu la convocation.",
  "Pour les 10 journées, je suis disponible ; j'ai organisé la garde de mes enfants.",
  "Je suis disponible pour les 10 journées et je préviendrai l'organisme en cas d'imprévu.",
  "Je suivrai les 10 journées en présentiel et je travaillerai mon projet le soir.",
  "Aucune contrainte pour les 10 journées de formation.",
];

const BESOINS_BUDGET = [
  "Financement personnel : je règle moi-même les 1 050 €, en plusieurs fois.",
  "Financement personnel (1 050 €), après le délai de rétractation.",
  "Demande d'aide individuelle à la formation en cours auprès de France Travail ; à défaut, financement personnel (1 050 €).",
  "Financement personnel : 1 050 €, prévu dans mon budget de reconversion.",
  "Prise en charge par mon employeur : 1 050 €.",
  "Financement familial : 1 050 €.",
];

/** Réponses d'évaluation des besoins propres à la formation « TP Concepteur designer UI – 68 h », différentes pour chaque stagiaire. */
export function getCDUI68EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = cdui68Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilCDUI68(idx, s.nom, s.prenom);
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
