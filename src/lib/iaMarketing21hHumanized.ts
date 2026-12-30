// ---------------------------------------------------------------------------
// « Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de contenus »
// — RS7439, 21 h (ACADEMIA, Bagneux) — moteur de réponses HUMANISÉES.
// Action de formation certifiante : 21 h 100 % à distance, 3 journées de 7 h en classes virtuelles.
// 100 % statique (aucun appel IA / réseau). Chaque stagiaire reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par stagiaire (besoin, objectif, projet, attentes…), puis diplôme,
//     handicap, financement et disponibilités tirés à part (aucun prix : le tarif figure sur le devis)
//   • test de positionnement de DÉBUT (12 questions ouvertes, dans l'ordre des 12 mises en situation, 12 variantes)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées, 12 variantes)
//   • productions des 12 mises en situation (8 variantes par mise en situation) et notes des QCM
//     (le générateur coche les réponses propres au stagiaire ; aucun corrigé n'est recopié)
// Le choix suit le rang du stagiaire dans la session par une permutation : deux stagiaires d'un même groupe
// (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// Karim BENALI et « Vélos Brindille », cités dans les copies, sont FICTIFS (fil rouge du support de cours).
// ---------------------------------------------------------------------------

const normalize = (s?: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/** Intitulé de la fiche RS7439, normalisé (sans accents, apostrophes ni ponctuation). */
const INTITULE_IAMC21 = "developper son activite professionnelle avec l intelligence artificielle dans son marketing de contenus";

/**
 * Vrai pour la formation RS7439 « Développer son activité professionnelle avec l'intelligence artificielle dans son
 * marketing de contenus » : intitulé qui contient cette phrase (accents, casse, apostrophes et ponctuation
 * indifférents, suffixes « – 21 h » ou « (RS7439) » admis), ou code RS7439 saisi / cité dans l'intitulé.
 * Ne capte JAMAIS « … grâce au marketing de contenus et aux réseaux sociaux » (MCR21) ni le webmarketing.
 * À tester AVANT les règles génériques « intelligence artificielle », « marketing », « digital ».
 */
export function isIAMC21Formation(intitule?: string, code?: string): boolean {
  const c = (code || "").toUpperCase().replace(/\s/g, "");
  if (c === "RS7439") return true;
  const t = normalize(intitule).toLowerCase().replace(/[’‘`´']/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
  if (!t) return false;
  if (/\brs ?7439\b/.test(t)) return true;
  // Un autre code de répertoire saisi : formation distincte.
  if (/^R[N]CP\d|^R[S]\d/.test(c)) return false;
  return t.includes(INTITULE_IAMC21);
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function iamc21Seed(nom?: string, prenom?: string): number {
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

/** {e} → e au féminin ; {le} → le ; {ne} → ne ; {/rice} → rice (sinon eur) ; {/se} → se (sinon r) */
function accorder(txt: string, fem: boolean): string {
  return txt
    .replace(/\{\/rice\}/g, fem ? "rice" : "eur")
    .replace(/\{\/se\}/g, fem ? "se" : "r")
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
  typeof idx === "number" && idx >= 0 ? idx : iamc21Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 12 mises en situation :
// audit et veille, persona et objectifs, rédaction avec l'IA, vidéo et visuels, RGPD et outils d'IA,
// conformité d'une campagne, calendrier éditorial, recyclage et avis, lead magnet et landing page,
// prospection et social selling, KPI, test A/B et veille
// ---------------------------------------------------------------------------
export const IAMC21_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Comment utilisez-vous aujourd'hui l'IA pour analyser votre présence en ligne et vos concurrents ?", reponseAttendue: "Prompt structuré (contexte, rôle, tâche, format, contraintes) ; vérification humaine des résultats ; veille concurrentielle sourcée et datée ; SWOT." },
    { question: "Comment définissez-vous votre client cible et vos objectifs de communication ?", reponseAttendue: "Persona construit à partir de données réelles, proposition de valeur, positionnement, objectifs SMART, choix argumenté des réseaux sociaux." },
    { question: "Comment rédigez-vous vos publications, et quelle place donnez-vous à l'IA ?", reponseAttendue: "Prompt précis, relecture et correction humaines, ton de la marque, adaptation à chaque réseau, appel à l'action, accessibilité." },
    { question: "Comment créez-vous vos visuels et vos vidéos, et comment favorisez-vous leur diffusion ?", reponseAttendue: "Accroche, format vertical, sous-titres, publication aux heures d'activité ; transparence sur les visuels générés ; pas d'engagement artificiel." },
    { question: "Quelles précautions prenez-vous avec les données de vos clients et les outils d'IA ?", reponseAttendue: "Minimisation, base légale, information, durée de conservation, droits ; pas de données personnelles dans un outil sans garanties ; contrats avec les prestataires." },
    { question: "Quelles règles connaissez-vous sur les images, les avis clients et les contenus générés par l'IA ?", reponseAttendue: "Autorisation de droit à l'image ; avis authentiques ; mention des contenus générés (règlement (UE) 2024/1689) ; mentions de l'influence commerciale (loi du 9 juin 2023) ; droit d'auteur." },
    { question: "Comment organisez-vous vos publications dans le temps ?", reponseAttendue: "Piliers de contenu, calendrier éditorial, fréquence réaliste, production par lots, programmation, relecture." },
    { question: "Comment réagissez-vous aux commentaires et aux avis, et réutilisez-vous vos contenus ?", reponseAttendue: "Réponse empathique et factuelle relue, modération selon une charte ; recyclage adapté au format et au réseau." },
    { question: "Comment transformez-vous vos abonnés en contacts commerciaux ?", reponseAttendue: "Lead magnet, landing page avec formulaire conforme et appel à l'action unique, diffusion adaptée aux algorithmes." },
    { question: "Comment prospectez-vous en ligne ?", reponseAttendue: "Séquence de messages progressive, désinscription, règles B2B et B2C, social selling sur LinkedIn, IA en appui avec relecture." },
    { question: "Quels indicateurs suivez-vous pour mesurer vos résultats ?", reponseAttendue: "KPI reliés aux objectifs : portée, taux d'engagement, taux de conversion, rendez-vous, ventes ; calculs vérifiés, tableau de bord." },
    { question: "Comment améliorez-vous votre stratégie et suivez-vous les évolutions ?", reponseAttendue: "Tests A/B à une variable, veille réglementaire, métier et technologique sourcée et datée, plan d'amélioration continue." },
  ],
  fin: [
    { question: "Comment conduisez-vous désormais l'analyse de votre environnement avec l'IA ?", reponseAttendue: "Prompt structuré, résultats vérifiés à la source, veille concurrentielle datée, SWOT et PESTEL." },
    { question: "Comment construisez-vous votre persona, votre positionnement et vos objectifs ?", reponseAttendue: "Persona fondé sur des données réelles, proposition de valeur, objectifs SMART, réseaux choisis selon la cible." },
    { question: "Comment produisez-vous un texte avec l'IA ?", reponseAttendue: "Prompt complet, relecture, vérification, adaptation au réseau, appel à l'action, accessibilité." },
    { question: "Comment produisez-vous un visuel ou une vidéo de façon éthique et efficace ?", reponseAttendue: "Accroche, format, sous-titres, mention des contenus générés, pas de faux avant / après." },
    { question: "Comment protégez-vous les données personnelles dans votre marketing ?", reponseAttendue: "Minimisation, information, base légale, conservation limitée, prestataires encadrés, aucune donnée sensible dans les outils d'IA." },
    { question: "Comment vérifiez-vous la conformité d'une campagne ?", reponseAttendue: "Check-list : droit à l'image, avis authentiques, transparence IA, droit d'auteur, mentions d'influence, RGPD." },
    { question: "Comment tenez-vous un rythme de publication régulier ?", reponseAttendue: "Piliers, calendrier mensuel, production par lots, programmation, temps de réponse réservé." },
    { question: "Comment animez-vous votre communauté au quotidien ?", reponseAttendue: "Questions, sondages, réponses relues, avis traités, charte, recyclage des contenus performants." },
    { question: "Comment générez-vous des prospects depuis vos réseaux ?", reponseAttendue: "Lead magnet adapté, landing page conforme, CTA unique, diffusion native, mesure de la conversion." },
    { question: "Comment menez-vous votre prospection en ligne ?", reponseAttendue: "Séquence progressive, désinscription, consentement B2C, opposition B2B, social selling, IA relue." },
    { question: "Comment pilotez-vous vos résultats ?", reponseAttendue: "Tableau de bord de KPI reliés aux objectifs, calculs justes, analyse assistée vérifiée, décisions." },
    { question: "Comment organisez-vous l'amélioration continue et la veille ?", reponseAttendue: "Tests A/B, veille datée sur sources officielles, plan d'actions mensuel, revue des KPI." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 12 questions × 12 variantes [réponse, score]
// 0 = ne sait pas ou se trompe, 0,5 = notion partielle. Aucune réponse à 1 au début.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — audit et veille avec l'IA
  [
    ["Je demande à l'IA « analyse mes concurrents » et je garde ce qu'elle dit.", 0],
    ["Je regarde de temps en temps les comptes de mes concurrents.", 0.5],
    ["Je n'ai jamais utilisé l'IA pour ça.", 0],
    ["Je compare mes abonnés avec ceux des autres, sans méthode.", 0.5],
    ["Je fais confiance aux chiffres de l'IA, elle a accès à tout.", 0],
    ["J'ai déjà fait une SWOT à l'école, pas pour mon activité.", 0.5],
    ["Je ne sais pas ce qu'est une veille concurrentielle.", 0],
    ["Je lis les avis Google de mes concurrents.", 0.5],
    ["L'analyse, je n'ai pas le temps, je publie directement.", 0],
    ["Je sais que l'IA peut se tromper, sans savoir comment vérifier.", 0.5],
    ["Je demande à un ami ce qu'il pense de ma page.", 0],
    ["J'utilise l'IA pour résumer des articles, pas encore pour mon marché.", 0.5],
  ],
  // Q2 — persona et objectifs
  [
    ["Mon client, c'est tout le monde.", 0],
    ["Je sais à peu près qui achète chez moi.", 0.5],
    ["Mon objectif, c'est d'avoir plus d'abonnés.", 0],
    ["J'ai une idée de l'âge et du métier de mes clients.", 0.5],
    ["Je n'ai pas d'objectif chiffré.", 0],
    ["J'ai entendu parler du persona sans en avoir fait.", 0.5],
    ["Je suis sur tous les réseaux pour ne rien rater.", 0],
    ["Je choisis Instagram parce que c'est là que je suis à l'aise.", 0.5],
    ["Je ne vois pas l'intérêt d'un positionnement pour une petite activité.", 0],
    ["Je veux plus de clients d'ici l'été, sans savoir combien.", 0.5],
    ["Je copie le positionnement d'un concurrent qui marche.", 0],
    ["Je sais ce qui me différencie, mais je ne l'ai jamais écrit.", 0.5],
  ],
  // Q3 — rédaction avec l'IA
  [
    ["Je demande « écris un post » et je publie.", 0],
    ["Je corrige un peu le texte de l'IA avant de publier.", 0.5],
    ["Je n'utilise pas l'IA, j'écris tout moi-même au dernier moment.", 0],
    ["Je donne le sujet et le ton à l'IA.", 0.5],
    ["Je mets beaucoup d'emojis pour que ça plaise.", 0],
    ["J'ajoute un lien vers mon site à la fin.", 0.5],
    ["Le même texte sur tous les réseaux, c'est plus simple.", 0],
    ["Je relis l'orthographe.", 0.5],
    ["Je publie en anglais pour faire plus professionnel.", 0],
    ["Je raccourcis le texte pour Instagram.", 0.5],
    ["Je ne sais pas ce qu'est un appel à l'action.", 0],
    ["J'ai déjà demandé à l'IA plusieurs versions d'un même post.", 0.5],
  ],
  // Q4 — visuels et vidéos
  [
    ["Je prends des images sur internet.", 0],
    ["Je fais des photos avec mon téléphone.", 0.5],
    ["Je ne fais pas de vidéo, ça ne marche pas pour moi.", 0],
    ["J'utilise des modèles de visuels déjà prêts.", 0.5],
    ["Une image faite par l'IA, je la présente comme une vraie photo.", 0],
    ["Je sais que les vidéos courtes sont mises en avant.", 0.5],
    ["Je ne mets jamais de sous-titres.", 0],
    ["Je mets parfois du texte sur mes vidéos.", 0.5],
    ["J'ai acheté des abonnés pour lancer mon compte.", 0],
    ["Je filme en vertical pour les réseaux.", 0.5],
    ["Je publie quand j'ai le temps, peu importe l'heure.", 0],
    ["J'ai essayé un outil d'IA pour retoucher une photo.", 0.5],
  ],
  // Q5 — RGPD et outils d'IA
  [
    ["Je colle mes fichiers clients dans l'IA pour gagner du temps.", 0],
    ["Je sais qu'il faut protéger les données des clients.", 0.5],
    ["Le RGPD, c'est pour les grandes entreprises.", 0],
    ["J'ai une case à cocher sur mon formulaire.", 0.5],
    ["Je garde tous les contacts pour toujours.", 0],
    ["Je ne donne pas les numéros de mes clients à n'importe qui.", 0.5],
    ["Je ne sais pas ce qu'est une base légale.", 0],
    ["J'ai entendu parler de la CNIL.", 0.5],
    ["Les données sur internet sont publiques, donc libres.", 0],
    ["Je sais qu'on peut demander la suppression de ses données.", 0.5],
    ["Je n'ai jamais lu les conditions de l'outil d'IA que j'utilise.", 0],
    ["Je fais attention à ne pas mettre de mots de passe dans l'IA.", 0.5],
  ],
  // Q6 — conformité d'une campagne
  [
    ["Je publie les photos de mes clients s'ils sont contents.", 0],
    ["Je demande oralement à mes clients avant de les prendre en photo.", 0.5],
    ["Un faux avis positif de temps en temps, ce n'est pas grave.", 0],
    ["Je sais qu'il ne faut pas inventer d'avis.", 0.5],
    ["Je ne connais pas de règles sur l'IA.", 0],
    ["J'ai entendu parler d'une loi européenne sur l'IA.", 0.5],
    ["Une collaboration avec une influenceuse n'a pas besoin d'être signalée.", 0],
    ["Je crois qu'il faut indiquer « partenariat » sur les posts payés.", 0.5],
    ["Les images de l'IA m'appartiennent toujours.", 0],
    ["Je sais qu'on ne peut pas utiliser n'importe quelle musique.", 0.5],
    ["Je supprime les avis négatifs quand je peux.", 0],
    ["Je réponds aux avis, même négatifs.", 0.5],
  ],
  // Q7 — calendrier éditorial
  [
    ["Je publie quand j'ai une idée.", 0],
    ["J'essaie de publier une fois par semaine.", 0.5],
    ["Je n'ai pas de calendrier.", 0],
    ["Je note quelques idées sur mon téléphone.", 0.5],
    ["Je publie beaucoup en janvier puis j'arrête.", 0],
    ["Je prépare parfois deux posts d'avance.", 0.5],
    ["Le calendrier, c'est pour les agences.", 0],
    ["Je pense aux temps forts comme les soldes.", 0.5],
    ["Je publie tous les jours, même sans rien à dire.", 0],
    ["J'ai déjà programmé une publication.", 0.5],
    ["Je n'ai jamais pensé à mes thèmes de publication.", 0],
    ["Je sais qu'il faut être régulier, sans y arriver.", 0.5],
  ],
  // Q8 — recyclage et avis
  [
    ["Je ne réponds pas aux commentaires.", 0],
    ["Je réponds aux commentaires positifs.", 0.5],
    ["Je supprime les critiques.", 0],
    ["Je remercie les clients qui laissent un avis.", 0.5],
    ["Je republie le même post tous les mois.", 0],
    ["J'ai déjà repartagé un ancien post en story.", 0.5],
    ["Je réponds sèchement aux avis injustes.", 0],
    ["Je réponds en privé quand un client est mécontent.", 0.5],
    ["Une fois publié, un contenu est terminé.", 0],
    ["Je réutilise mes photos sur plusieurs réseaux.", 0.5],
    ["Je n'ai pas de règles pour les commentaires.", 0],
    ["Je bloque les messages insultants.", 0.5],
  ],
  // Q9 — lead magnet et landing page
  [
    ["Je mets « contactez-moi » et j'attends.", 0],
    ["J'ai un formulaire de contact sur mon site.", 0.5],
    ["Je ne sais pas ce qu'est un lead magnet.", 0],
    ["J'ai déjà proposé une remise en échange d'un courriel.", 0.5],
    ["Mon lien en bio renvoie vers la page d'accueil.", 0],
    ["Je sais qu'une page dédiée convertit mieux.", 0.5],
    ["Je demande beaucoup d'informations dans mon formulaire.", 0],
    ["J'ai entendu parler de landing page.", 0.5],
    ["Je n'ai pas de site, je n'en ai pas besoin.", 0],
    ["Je mets un bouton de réservation sur ma fiche Google.", 0.5],
    ["Les abonnés deviennent clients tout seuls.", 0],
    ["J'ai déjà fait un jeu-concours pour récolter des contacts.", 0.5],
  ],
  // Q10 — prospection et social selling
  [
    ["J'envoie le même message à tous mes contacts LinkedIn.", 0],
    ["Je contacte des entreprises sur LinkedIn de temps en temps.", 0.5],
    ["J'achète des fichiers d'adresses.", 0],
    ["Je mets un lien de désinscription dans mes newsletters.", 0.5],
    ["Je relance tous les jours jusqu'à ce qu'on me réponde.", 0],
    ["Je personnalise un peu mes messages.", 0.5],
    ["Je ne prospecte pas, ça fait vendeur.", 0],
    ["Je sais qu'on ne peut pas écrire à n'importe qui sans accord.", 0.5],
    ["J'utilise un robot pour envoyer des centaines d'invitations.", 0],
    ["J'ai un profil LinkedIn à jour.", 0.5],
    ["Je ne connais pas les règles de la prospection.", 0],
    ["J'ai déjà demandé à l'IA de m'aider à écrire un message de relance.", 0.5],
  ],
  // Q11 — KPI
  [
    ["Je regarde surtout le nombre d'abonnés.", 0],
    ["Je regarde les « j'aime » de mes publications.", 0.5],
    ["Je ne regarde pas les statistiques.", 0],
    ["Je sais où trouver les statistiques de mon compte.", 0.5],
    ["Un post avec beaucoup de vues, c'est forcément des ventes.", 0],
    ["Je compte les messages reçus après une publication.", 0.5],
    ["Je ne sais pas ce qu'est un taux d'engagement.", 0],
    ["J'ai entendu parler de KPI.", 0.5],
    ["Les chiffres, ce n'est pas pour moi.", 0],
    ["Je note mes ventes du mois.", 0.5],
    ["Je compare mes chiffres avec ceux des grandes marques.", 0],
    ["Je regarde quelle publication a le mieux marché.", 0.5],
  ],
  // Q12 — test A/B et veille
  [
    ["Je change tout quand ça ne marche pas.", 0],
    ["J'essaie parfois deux styles de publication.", 0.5],
    ["Je ne fais pas de veille.", 0],
    ["Je suis quelques comptes de conseils marketing.", 0.5],
    ["Je crois tout ce que je lis sur les réseaux.", 0],
    ["Je lis une newsletter sur le digital.", 0.5],
    ["Je ne sais pas ce qu'est un test A/B.", 0],
    ["Je regarde les nouveautés des outils d'IA.", 0.5],
    ["Les règles changent trop vite, je ne suis pas.", 0],
    ["Je me renseigne quand un client me pose une question.", 0.5],
    ["Je garde la même stratégie depuis des années.", 0],
    ["Je fais un point sur mes réseaux de temps en temps.", 0.5],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 12 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  [
    ["Je rédige un prompt avec le contexte, le rôle, la tâche, le format et les contraintes, puis je vérifie chaque information.", 1],
    ["J'audite mes réseaux, ma fiche Google et mon site, et je contrôle moi-même les chiffres donnés par l'IA.", 1],
    ["Je relève les offres et les avis de trois concurrents, avec la source et la date.", 1],
    ["Je fais une SWOT de mon activité à partir de données vérifiées.", 1],
    ["Je demande à l'IA une synthèse à partir de mes propres relevés.", 0.5],
    ["Je signale à l'IA de ne pas inventer de chiffres.", 0.5],
    ["Je ne mets aucune donnée de client dans le prompt.", 1],
    ["Je complète par une analyse PESTEL de mon secteur.", 0.5],
    ["Je compare les réponses de deux outils d'IA.", 0.5],
    ["Je refais ma veille concurrentielle chaque trimestre.", 1],
    ["Je garde la trace de mes prompts et des vérifications faites.", 0.5],
    ["Je sais repérer une hallucination et je reviens à la source.", 1],
  ],
  [
    ["Je construis mon persona avec l'IA puis je le confronte à de vrais clients.", 1],
    ["Je rédige ma proposition de valeur en trois phrases claires.", 1],
    ["Je fixe des objectifs SMART à trois mois, chiffrés et datés.", 1],
    ["Je choisis mes réseaux selon ma cible et mon temps disponible.", 1],
    ["Je distingue ma cible de particuliers et ma cible d'entreprises.", 0.5],
    ["Je relie chaque objectif à un indicateur.", 1],
    ["J'écris mon positionnement face aux concurrents.", 0.5],
    ["Je mets à jour mon persona chaque année.", 0.5],
    ["Je limite mes réseaux à deux ou trois pour rester régulier{e}.", 1],
    ["Je mentionne les freins et les besoins de mon persona.", 0.5],
    ["Je vérifie que mes objectifs sont atteignables.", 0.5],
    ["Je présente mon positionnement en une phrase à mes clients.", 0.5],
  ],
  [
    ["Je donne à l'IA un prompt complet, puis je relis, je corrige et j'adapte au ton de ma marque.", 1],
    ["J'adapte la longueur et le style à chaque réseau.", 1],
    ["Je termine chaque publication par un appel à l'action clair.", 1],
    ["J'ajoute un texte alternatif à chaque image.", 1],
    ["Je vérifie chaque affirmation technique avant de publier.", 1],
    ["J'écris les hashtags avec une majuscule à chaque mot.", 0.5],
    ["Je limite les emojis et je n'y mets pas le sens du message.", 0.5],
    ["Je demande plusieurs variantes et je choisis la plus juste.", 0.5],
    ["J'utilise un langage clair et inclusif.", 0.5],
    ["Je garde la responsabilité du texte publié, même s'il vient de l'IA.", 1],
    ["J'évite les anglicismes inutiles.", 0.5],
    ["Je relis mes textes à voix haute.", 0.5],
  ],
  [
    ["Je mets une accroche dans les trois premières secondes et je filme en vertical.", 1],
    ["Je sous-titre toutes mes vidéos et je relis les sous-titres.", 1],
    ["Je signale clairement qu'un visuel est généré par l'IA.", 1],
    ["Je ne fais jamais de faux avant / après.", 1],
    ["Je publie aux heures où ma communauté est active.", 0.5],
    ["J'utilise des musiques libres de droits.", 0.5],
    ["Je vérifie les conditions d'utilisation de l'outil d'image.", 0.5],
    ["Je représente des clients variés, sans stéréotypes.", 0.5],
    ["Je réponds vite aux commentaires de mes vidéos.", 0.5],
    ["Je n'achète ni abonnés ni interactions.", 1],
    ["Je garde des vidéos courtes pour favoriser le visionnage complet.", 0.5],
    ["J'évite les effets clignotants.", 0.5],
  ],
  [
    ["Je ne colle plus aucune donnée de client dans un outil d'IA sans garanties.", 1],
    ["Mon formulaire collecte seulement l'utile, avec une mention d'information complète.", 1],
    ["J'ai fixé une durée de conservation de mes contacts.", 1],
    ["Je sais répondre à une demande d'accès ou de suppression dans le mois.", 1],
    ["Je vérifie le contrat et l'hébergement de mes prestataires.", 0.5],
    ["Je tiens un registre simple de mes traitements.", 0.5],
    ["Je pseudonymise les données avant de les analyser avec l'IA.", 1],
    ["Je règle l'outil d'IA pour qu'il ne réutilise pas mes conversations.", 0.5],
    ["Je choisis la base légale de chaque traitement.", 0.5],
    ["Je consulte les recommandations de la CNIL.", 0.5],
    ["J'informe mes clients de l'usage de leurs données.", 0.5],
    ["Je limite l'accès à mon fichier clients.", 0.5],
  ],
  [
    ["Je fais signer une autorisation de droit à l'image avant toute publication.", 1],
    ["Je ne publie que des avis authentiques et j'indique s'ils sont contrôlés.", 1],
    ["Je mentionne l'usage de l'IA sur mes visuels générés.", 1],
    ["J'exige la mention « Collaboration commerciale » dans mes partenariats.", 1],
    ["Je vérifie que mes visuels ne reprennent pas une œuvre protégée.", 0.5],
    ["Je connais le calendrier du règlement européen sur l'IA.", 0.5],
    ["J'utilise une check-list avant chaque campagne.", 1],
    ["Je signe un contrat écrit avec les créateurs de contenu.", 0.5],
    ["Je ne supprime plus les avis négatifs.", 0.5],
    ["J'indique « Image virtuelle » quand l'image vient de l'IA.", 0.5],
    ["Je date ma check-list et je la mets à jour.", 0.5],
    ["Je vérifie les droits de la musique utilisée.", 0.5],
  ],
  [
    ["J'ai quatre piliers de contenu et un calendrier mensuel.", 1],
    ["Je produis mes contenus par lots une fois par semaine.", 1],
    ["Je programme mes publications et je garde du temps pour répondre.", 1],
    ["Je demande à l'IA des idées que je valide ensuite.", 0.5],
    ["Je publie trois fois par semaine, un rythme que je peux tenir.", 1],
    ["J'intègre les temps forts de mon activité.", 0.5],
    ["J'indique un objectif pour chaque publication.", 0.5],
    ["J'ajuste mon calendrier chaque mois selon les résultats.", 1],
    ["Je relis tout avant la programmation.", 0.5],
    ["J'alterne les formats sur la semaine.", 0.5],
    ["Je garde une réserve de contenus d'avance.", 0.5],
    ["Je partage le calendrier avec mon équipe.", 0.5],
  ],
  [
    ["Je réponds aux avis de façon empathique et factuelle, avec une solution.", 1],
    ["Je fais relire et personnalise les réponses proposées par l'IA.", 1],
    ["J'ai publié une charte de communauté et je modère selon ses règles.", 1],
    ["Je décline un contenu performant en vidéo, en article et en post.", 1],
    ["Je pose des questions et je lance des sondages.", 0.5],
    ["Je republie les photos de clients avec leur accord.", 0.5],
    ["Je mets à jour les contenus recyclés.", 0.5],
    ["Je passe en privé pour régler un problème.", 0.5],
    ["Je ne réponds jamais à chaud.", 0.5],
    ["Je remercie chaque client qui laisse un avis.", 0.5],
    ["Je signale les contenus haineux à la plateforme.", 0.5],
    ["Je réponds dans la journée.", 0.5],
  ],
  [
    ["J'ai créé un guide offert en échange d'un courriel professionnel.", 1],
    ["Ma landing page a un seul appel à l'action et un formulaire court.", 1],
    ["Mon formulaire renvoie vers la politique de confidentialité.", 1],
    ["Je mesure le taux de conversion de ma page.", 1],
    ["Je diffuse le lien de ma page dans mes publications et ma signature.", 0.5],
    ["Je soigne la version mobile de la page.", 0.5],
    ["J'ai testé deux appels à l'action différents.", 0.5],
    ["Je place des témoignages autorisés sur la page.", 0.5],
    ["J'adapte le lead magnet à ma cible.", 0.5],
    ["Je vérifie le contenu du guide rédigé avec l'IA.", 0.5],
    ["Je publie un extrait du guide en carrousel.", 0.5],
    ["Je relie la page à un objectif SMART.", 0.5],
  ],
  [
    ["J'envoie une séquence de trois courriels utiles avant la proposition commerciale.", 1],
    ["Chaque message contient un lien de désinscription et mon identité.", 1],
    ["Je demande le consentement des particuliers avant de les prospecter.", 1],
    ["Sur LinkedIn, j'apporte de la valeur avant de proposer un rendez-vous.", 1],
    ["Je personnalise mes invitations.", 0.5],
    ["L'IA m'aide à rédiger, mais j'envoie et je relis moi-même.", 1],
    ["Je n'automatise pas en masse.", 0.5],
    ["J'ai optimisé mon profil LinkedIn.", 0.5],
    ["Je respecte l'opposition des professionnels.", 0.5],
    ["Je relance avec un contenu nouveau.", 0.5],
    ["Je suis les réponses dans un tableau.", 0.5],
    ["Je m'arrête après trois relances sans réponse.", 0.5],
  ],
  [
    ["Je suis six KPI reliés à mes objectifs dans un tableau de bord.", 1],
    ["Je calcule le taux d'engagement par rapport aux impressions.", 1],
    ["Je calcule le taux de conversion de ma landing page.", 1],
    ["Je vérifie les calculs proposés par l'IA.", 1],
    ["Je regarde les rendez-vous et les ventes, pas seulement les abonnés.", 0.5],
    ["Je retire les données personnelles avant l'analyse.", 0.5],
    ["Je fais le point chaque mois.", 0.5],
    ["Je sais qu'une corrélation n'est pas une cause.", 0.5],
    ["Je fixe une valeur cible pour chaque KPI.", 0.5],
    ["Je décide d'une action après chaque bilan.", 0.5],
    ["Je compare avec mes propres mois précédents.", 0.5],
    ["Je partage le tableau de bord avec mon associé{e}.", 0.5],
  ],
  [
    ["Je fais des tests A/B en ne changeant qu'une seule variable.", 1],
    ["Je tiens une fiche de veille datée, avec la source et l'action décidée.", 1],
    ["Je suis la CNIL, EUR-Lex et les annonces officielles des plateformes.", 1],
    ["J'ai un plan d'amélioration sur trois mois.", 1],
    ["Je consacre 30 minutes par semaine à la veille.", 0.5],
    ["L'IA résume mes lectures, mais je reviens à la source.", 0.5],
    ["J'attends un volume suffisant avant de conclure un test.", 0.5],
    ["Je surveille l'évolution du règlement sur l'IA.", 0.5],
    ["Je note ce que je change et pourquoi.", 0.5],
    ["Je teste un nouvel outil par trimestre.", 0.5],
    ["Je revois mes objectifs chaque trimestre.", 0.5],
    ["Je partage ma veille avec d'autres indépendants.", 0.5],
  ],
];

/** Décalages de permutation des 12 questions ouvertes de début. */
const SEL_DEBUT = [54, 51, 45, 45, 4, 8, 57, 36, 47, 13, 22, 39];

export function getIAMC21AutoAnswers(
  nom: string | undefined,
  prenom: string | undefined,
  civilite: string | undefined,
  isDebut: boolean,
  nbQuestions = 12,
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

/** Note du QCM de positionnement de DÉBUT, sur 20 : jamais au-dessus de 13, différente pour 8 stagiaires consécutifs.
 *  Le test de positionnement à l'inscription exige au moins 10/20 : les notes en ouverture restent proches de ce seuil. */
const NOTES_DEBUT_SUR_20 = [10, 12, 11, 13, 10, 12, 11, 10];
export function iamc21NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 5 à 6). */
export function iamc21BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((iamc21NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/** Réponses au QCM de positionnement de début : exactement `iamc21BonnesQcmDebut` bonnes réponses. */
export function iamc21ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = iamc21BonnesQcmDebut(n, idx, nom, prenom);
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
export function iamc21NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — une situation cohérente par stagiaire (indépendants, dirigeants et professionnels de TPE
// en charge du marketing de contenus, conformément au public et aux prérequis de la fiche RS7439).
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
    besoin: "Structurer l'usage de l'IA pour produire plus vite les contenus de son activité d'artisan.",
    objectif: "Je veux rédiger des prompts efficaces et vérifier ce que l'IA produit avant de publier.",
    projet: "La formation me permettra de publier régulièrement sans y passer mes soirées.",
    attentes: "Il est attendu que {le_sal} produise des contenus fiables avec l'IA, relus et adaptés à chaque réseau.",
    missions: "Gestion de l'atelier, relation client et publication sur Instagram et Facebook.",
    contribution: "Elle doit augmenter les demandes de devis reçues par les réseaux sociaux.",
  },
  {
    besoin: "Définir une stratégie de contenus pour son cabinet de conseil, publié jusqu'ici sans plan.",
    objectif: "Mon objectif est de construire un persona, des objectifs SMART et un calendrier éditorial.",
    projet: "Elle m'aidera à me positionner sur LinkedIn auprès des dirigeants de PME.",
    attentes: "Il est attendu que {le_sal} présente une stratégie de contenus claire, reliée à des objectifs mesurables.",
    missions: "Consultant{e} indépendant{e}, prospection et accompagnement de clients.",
    contribution: "Elle doit générer des rendez-vous qualifiés.",
  },
  {
    besoin: "Sécuriser l'usage de l'IA dans la boutique au regard du RGPD et du règlement européen sur l'IA.",
    objectif: "Je souhaite savoir quelles données je peux confier à un outil d'IA et quelles mentions afficher.",
    projet: "Elle me permettra de rassurer mes clientes et de mettre mon site en conformité.",
    attentes: "Il est attendu que {le_sal} applique une check-list de conformité à chaque campagne.",
    missions: "Gérant{e} d'une boutique de prêt-à-porter, vente en ligne et en magasin.",
    contribution: "Elle doit éviter les risques juridiques liés à mes publications.",
  },
  {
    besoin: "Animer une communauté locale avec régularité malgré un emploi du temps chargé.",
    objectif: "Mon objectif est de tenir un calendrier de publication et de recycler mes contenus.",
    projet: "Elle m'aidera à garder le lien avec mes clients toute l'année.",
    attentes: "Il est attendu que {le_sal} publie de façon régulière et réponde aux avis de manière professionnelle.",
    missions: "Restaurat{/rice} et dirigeant{e} d'une petite équipe de cinq personnes.",
    contribution: "Elle doit fidéliser la clientèle et améliorer la note de ma fiche Google.",
  },
  {
    besoin: "Transformer ses abonnés en prospects pour une offre de coaching en ligne.",
    objectif: "Je veux créer un lead magnet, une landing page et une séquence de messages conformes.",
    projet: "Elle me permettra de remplir mes sessions de coaching sans publicité payante.",
    attentes: "Il est attendu que {le_sal} mette en place un parcours d'acquisition mesurable.",
    missions: "Coach indépendant{e}, animation d'ateliers en ligne.",
    contribution: "Elle doit augmenter le nombre d'inscriptions à mes programmes.",
  },
  {
    besoin: "Piloter ses actions de communication avec des indicateurs plutôt qu'au ressenti.",
    objectif: "Mon objectif est de construire un tableau de bord de KPI et de mener des tests A/B.",
    projet: "Elle m'aidera à concentrer mon temps sur les actions qui rapportent.",
    attentes: "Il est attendu que {le_sal} présente chaque mois un bilan chiffré et des décisions.",
    missions: "Responsable marketing et communication d'une TPE de services.",
    contribution: "Elle doit améliorer le retour sur le temps investi dans les réseaux.",
  },
  {
    besoin: "Créer des visuels et des vidéos courtes avec l'IA pour une activité de photographe.",
    objectif: "Je souhaite produire des vidéos courtes efficaces en restant transparent{e} sur l'usage de l'IA.",
    projet: "Elle me permettra de montrer mon travail sur les formats vidéo mis en avant par les plateformes.",
    attentes: "Il est attendu que {le_sal} produise des contenus visuels engageants, accessibles et éthiques.",
    missions: "Photographe indépendant{e}, mariages et portraits d'entreprise.",
    contribution: "Elle doit attirer de nouveaux clients professionnels.",
  },
  {
    besoin: "Développer une clientèle d'entreprises grâce au social selling sur LinkedIn.",
    objectif: "Mon objectif est de prospecter sur LinkedIn sans automatisation abusive et dans le respect des règles.",
    projet: "Elle m'aidera à décrocher mes premiers contrats avec des entreprises.",
    attentes: "Il est attendu que {le_sal} mène une démarche de social selling structurée et conforme.",
    missions: "Fondat{/rice} d'une petite entreprise de nettoyage professionnel.",
    contribution: "Elle doit diversifier la clientèle vers les entreprises.",
  },
  {
    besoin: "Analyser ses concurrents et repositionner son offre avec l'aide de l'IA.",
    objectif: "Je veux mener une veille concurrentielle sourcée et redéfinir ma proposition de valeur.",
    projet: "Elle me permettra de me distinguer des enseignes installées dans ma ville.",
    attentes: "Il est attendu que {le_sal} présente un diagnostic concurrentiel vérifié et un positionnement argumenté.",
    missions: "Dirigeant{e} d'un commerce de proximité, achats et communication.",
    contribution: "Elle doit renforcer l'attractivité du commerce face à la concurrence.",
  },
  {
    besoin: "Rendre ses contenus accessibles et inclusifs pour toucher une clientèle plus large.",
    objectif: "Mon objectif est d'appliquer les bonnes pratiques d'accessibilité à toutes mes publications.",
    projet: "Elle m'aidera à adapter mes contenus aux personnes en situation de handicap.",
    attentes: "Il est attendu que {le_sal} publie des contenus accessibles : textes alternatifs, sous-titres, langage clair.",
    missions: "Gérant{e} d'une agence de voyages de proximité.",
    contribution: "Elle doit élargir l'audience de mes contenus.",
  },
  {
    besoin: "Obtenir la certification RS7439 pour valoriser ses compétences en marketing de contenus avec l'IA.",
    objectif: "Je souhaite me préparer à l'étude de cas et à la soutenance orale de la certification.",
    projet: "Elle me permettra de proposer des prestations de contenus à d'autres TPE.",
    attentes: "Il est attendu que {le_sal} réussisse les épreuves et applique la méthode à ses clients.",
    missions: "Assistant{e} indépendant{e}, gestion administrative et communication de TPE.",
    contribution: "Elle doit crédibiliser une nouvelle offre de services.",
  },
  {
    besoin: "Relancer la présence en ligne de son entreprise après une baisse d'activité.",
    objectif: "Mon objectif est de reprendre une stratégie de contenus complète, de l'analyse au pilotage.",
    projet: "Elle m'aidera à retrouver des demandes régulières par les canaux en ligne.",
    attentes: "Il est attendu que {le_sal} redéfinisse ses objectifs, son calendrier et ses indicateurs.",
    missions: "Dirigeant{e} d'une entreprise de rénovation de deux salariés.",
    contribution: "Elle doit relancer les demandes de devis.",
  },
];

/** Profil du stagiaire : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilIAMC21(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

function entAccords(txt: string, fem: boolean): string {
  return accorder(txt.replace(/\{le_sal\}/g, fem ? "la stagiaire" : "le stagiaire"), fem);
}

export function getIAMC21Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return entAccords(profilIAMC21(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production du stagiaire sur le fil rouge de « Vélos Brindille » puis sur son activité
// Indices : 0 audit et veille, 1 persona et objectifs, 2 carrousel et post LinkedIn, 3 vidéo et visuel IA,
//           4 formulaire et RGPD, 5 check-list de conformité, 6 calendrier éditorial, 7 recyclage et avis,
//           8 lead magnet et landing page, 9 séquence et social selling, 10 KPI, 11 test A/B et veille ;
//           8 productions par banque.
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Audit digital et veille concurrentielle
  [
    "Pour Vélos Brindille, mon prompt précisait le contexte de l'atelier, le rôle de consultant, un tableau forces / faiblesses et la consigne de ne pas inventer de chiffres. J'ai ensuite vérifié moi-même la fréquence des publications et la note Google.",
    "L'IA annonçait un nombre précis d'ateliers vélo à Montreuil ; je n'ai pas trouvé de source, donc je l'ai retiré. Ma SWOT met en avant le réemploi et la proximité, et la faiblesse du site non mis à jour.",
    "J'ai relevé trois concurrents : leurs offres, leurs prix affichés et leurs avis, avec la date de relevé. L'IA m'a ensuite aidé{e} à faire la synthèse à partir de ces données.",
    "Avant, je demandais juste « analyse mes concurrents ». Avec Karim, j'ai appris à donner un rôle, un format et des contraintes, et le résultat est beaucoup plus exploitable.",
    "Mon audit couvre Instagram, Facebook, la fiche Google et le site ; j'ai noté que les avis n'ont jamais de réponse, ce qui devient une priorité.",
    "Dans la SWOT, j'ai mis en opportunité les entreprises voisines et la mobilité douce, et en menace la saisonnalité et les grandes enseignes.",
    "Je n'ai mis aucune donnée de client dans le prompt, seulement des informations générales sur l'atelier.",
    "J'ai comparé les réponses de deux assistants d'IA ; elles divergeaient sur les tendances du marché, ce qui m'a convaincu{e} de toujours revenir à la source.",
  ],
  // 1 — Persona, positionnement et objectifs SMART
  [
    "Mon persona pour l'offre entreprises est une responsable RH d'une PME de 40 salariés, qui veut encourager le vélo sans se charger de l'organisation. Je l'ai fait valider par Karim à partir de vrais échanges.",
    "Proposition de valeur : un atelier de proximité qui entretient les vélos des salariés à un rythme convenu. Positionnement : local, réemploi, service, face aux grandes enseignes.",
    "Mes objectifs SMART : 5 rendez-vous de présentation avec des entreprises à moins de 3 km d'ici fin mai, et 150 abonnés sur la page LinkedIn en trois mois.",
    "J'ai choisi LinkedIn pour les entreprises et la fiche Google pour la proximité ; Instagram reste pour les particuliers, sans ouvrir de nouveau réseau.",
    "L'IA m'a proposé un persona très détaillé mais inventé ; j'ai gardé la structure et je l'ai complété avec les informations réelles de Karim.",
    "J'ai listé les freins du persona : le coût, le temps et la peur d'un service compliqué, et j'ai adapté le message en conséquence.",
    "Mon premier objectif n'avait pas d'échéance ; je l'ai réécrit pour qu'il soit mesurable et daté.",
    "Pour mon activité, j'ai transposé la méthode : un persona principal, trois phrases de positionnement et deux objectifs à trois mois.",
  ],
  // 2 — Carrousel Instagram et post LinkedIn
  [
    "Mon prompt demandait six diapositives : une accroche, les 5 signes et un appel à l'action pour réserver. J'ai corrigé un signe technique faux proposé par l'IA après vérification avec Karim.",
    "Pour LinkedIn, j'ai réécrit le message du point de vue de l'employeur : moins de vélos en panne, des salariés qui continuent à venir à vélo. Appel à l'action : prendre un rendez-vous de présentation.",
    "J'ai ajouté un texte alternatif à chaque diapositive et vérifié les contrastes ; les hashtags ont une majuscule à chaque mot.",
    "Le texte de l'IA était trop enthousiaste et plein d'emojis ; j'ai gardé un ton simple et chaleureux, au vouvoiement, comme la marque.",
    "J'ai demandé trois variantes d'accroche et choisi la plus concrète : « Votre vélo grince ? Voici 5 signes à ne pas ignorer. »",
    "Pour l'inclusion, j'ai demandé des illustrations montrant des cyclistes variés, de tous âges.",
    "J'ai raccourci le post LinkedIn et mis le bénéfice principal dès la première ligne.",
    "J'ai appliqué la même méthode à ma propre activité : un carrousel conseil et un post orienté client.",
  ],
  // 3 — Vidéo courte et visuel généré
  [
    "Mon script de 30 secondes : vélo rouillé et question à l'écran, puis les étapes de la révision, le résultat et « Réservez en ligne ». Tout est filmé dans l'atelier, en vertical.",
    "Pour l'algorithme, j'ai prévu une accroche dans les trois premières secondes, des sous-titres et une publication en fin d'après-midi, quand la communauté est active.",
    "Le visuel généré par l'IA porte la mention « image générée par IA » ; je ne le présente pas comme une photo de l'atelier.",
    "J'avais pensé à un avant / après retouché ; j'ai compris que ce serait trompeur, donc j'ai filmé une vraie révision.",
    "J'ai relu les sous-titres automatiques, qui avaient mal compris « dérailleur ».",
    "J'ai choisi une musique libre de droits et vérifié les conditions de l'outil de création.",
    "Pour la publicité locale, j'ai préféré une vraie photo de l'atelier au visuel généré, plus crédible.",
    "Je réponds aux commentaires dans l'heure qui suit la publication pour soutenir la diffusion.",
  ],
  // 4 — Formulaire de devis et RGPD
  [
    "Mon formulaire demande seulement le nom de l'entreprise, le contact, son courriel professionnel, le nombre de cyclistes et un message ; la mention d'information indique la finalité, la durée et les droits.",
    "J'ai fixé une conservation de trois ans après le dernier contact pour les prospects, et prévu une adresse pour exercer ses droits.",
    "Coller la liste des contacts dans l'assistant d'IA n'est pas une bonne idée : j'ai retiré les noms et gardé seulement le type d'entreprise pour rédiger les relances.",
    "J'ai vérifié que l'outil d'emailing propose un contrat de sous-traitance et héberge les données dans l'Union européenne.",
    "Je ne connaissais pas la notion de base légale ; pour le devis, ce sont les mesures précontractuelles demandées par la personne.",
    "J'ai ajouté le traitement « demandes de devis » au registre de Karim.",
    "Dans l'outil d'IA, j'ai désactivé la réutilisation des conversations pour l'entraînement.",
    "J'ai prévu un lien vers la politique de confidentialité sous le bouton d'envoi.",
  ],
  // 5 — Check-list de conformité d'une campagne
  [
    "Pour la photo du client, Karim fait signer une autorisation qui précise les réseaux, l'usage et la durée. Le visuel IA porte une mention claire, et la créatrice affiche « Collaboration commerciale ».",
    "Ma check-list : autorisation d'image, avis authentiques, mention IA, droits des œuvres, mention d'influence, RGPD des participants ; elle est datée.",
    "Je croyais qu'on pouvait publier les avis qu'on préfère ; j'ai appris qu'il faut indiquer s'ils sont contrôlés et ne jamais en inventer.",
    "Pour le visuel, j'ai noté que les obligations de transparence de l'article 50 du règlement européen sur l'IA s'appliquent à partir d'août 2026.",
    "Le contrat avec la créatrice précise les mentions obligatoires et interdit les allégations non vérifiées.",
    "J'ai vérifié que le visuel ne reprenait pas une œuvre ou une marque protégée.",
    "Si l'image est retouchée par l'IA, la créatrice doit indiquer « Image virtuelle » ou « Image retouchée » selon le cas.",
    "J'ai transposé la check-list à ma prochaine campagne et je la relirai avant chaque publication.",
  ],
  // 6 — Calendrier éditorial
  [
    "Mes quatre piliers pour Vélos Brindille : conseils d'entretien, coulisses de l'atelier, vélos disponibles, offre entreprises. Trois publications par semaine, ce que Karim peut tenir.",
    "Le prompt donnait les piliers, les réseaux, le rythme et les temps forts du printemps ; j'ai demandé des idées à valider, pas des faits.",
    "Dans mon calendrier, chaque semaine compte un carrousel conseil, une vidéo de l'atelier et un post LinkedIn, avec un objectif pour chacun.",
    "Karim produira par lots le lundi matin et programmera tout ; il garde vingt minutes par jour pour répondre.",
    "J'ai prévu une semaine témoignage avec un client qui a donné son accord écrit.",
    "Je publiais tous les jours puis plus rien ; le calendrier m'a montré qu'un rythme plus bas mais régulier vaut mieux.",
    "L'IA proposait des journées mondiales sans rapport avec le vélo ; je les ai retirées.",
    "J'ai fait le même calendrier pour mon activité sur un mois, avec trois piliers.",
  ],
  // 7 — Recyclage et réponses aux avis
  [
    "J'ai décliné le carrousel en vidéo courte, en post LinkedIn pour les employeurs et en fiche conseil sur le site.",
    "Ma réponse à l'avis : merci, nous comprenons votre agacement, le délai était dû à une pièce en commande ; vous pouvez désormais réserver en ligne et recevoir un SMS d'avancement. Karim.",
    "J'ai demandé à l'IA trois propositions de réponse sans donner le nom du client, puis j'ai vérifié le délai réel et personnalisé le texte.",
    "Le commentaire insultant a été masqué selon la charte de communauté, et signalé à la plateforme.",
    "Je supprimais les critiques ; maintenant je réponds publiquement et je propose de poursuivre en privé.",
    "J'ai mis à jour les informations du carrousel avant de le recycler.",
    "J'ai rédigé une charte de communauté courte, épinglée sur la page.",
    "Pour mon activité, j'ai repris un ancien article qui avait bien marché et je l'ai transformé en carrousel.",
  ],
  // 8 — Lead magnet et landing page
  [
    "Mon lead magnet : un guide « Encourager le vélo dans votre entreprise », avec une check-list d'entretien et la présentation de l'abonnement ; l'IA m'a aidé{e} à le structurer et j'ai vérifié chaque conseil.",
    "Ma landing page : titre orienté bénéfice, trois avantages, un témoignage autorisé, un formulaire de trois champs et un seul bouton « Recevoir le guide ».",
    "J'ai testé trois CTA : « Recevoir le guide », « Je télécharge le guide gratuit » et « Planifier un diagnostic » ; je garde le premier en attendant le test A/B.",
    "Pour la diffusion, j'ai prévu des posts LinkedIn natifs, un carrousel extrait du guide et un lien sur la fiche Google.",
    "Le formulaire renvoie vers la politique de confidentialité, avec une mention d'information sous le bouton.",
    "J'ai vérifié l'affichage de la page sur téléphone, où arrive la majorité des visites.",
    "Mon premier formulaire avait huit champs ; je l'ai réduit à trois pour ne pas décourager.",
    "Pour mon activité, j'ai imaginé un lead magnet sous forme de check-list d'une page.",
  ],
  // 9 — Séquence de messages et social selling
  [
    "Ma séquence : le guide le jour même, un conseil et un témoignage à J+7, une proposition de rendez-vous à J+14 ; chaque courriel a un lien de désinscription.",
    "Auprès des professionnels, Karim informe et permet de s'opposer simplement ; auprès des particuliers, il faut leur consentement préalable.",
    "Sur LinkedIn : profil optimisé, un post utile par semaine, des commentaires sincères chez les prospects, puis une invitation personnalisée.",
    "L'IA m'aide à rédiger des variantes de messages, mais Karim les relit et les envoie lui-même, sans robot.",
    "J'envoyais le même message à tous ; j'ai appris à personnaliser à partir d'informations professionnelles publiques.",
    "J'ai suivi les réponses dans un tableau pour relancer au bon moment.",
    "Après trois messages sans réponse, j'arrête la séquence pour ne pas importuner.",
    "J'ai transposé la séquence à mon offre, avec un premier message qui apporte un conseil utile.",
  ],
  // 10 — KPI et tableau de bord
  [
    "Mes calculs : Instagram 310 sur 9 600, soit environ 3,2 % ; LinkedIn 95 sur 2 100, environ 4,5 % ; landing page 32 sur 640, soit 5 %.",
    "Mon tableau de bord suit la portée, l'engagement par réseau, les abonnés LinkedIn, la conversion de la page, les rendez-vous et les abonnements, avec une cible pour chacun.",
    "L'IA a fait une erreur de calcul sur le taux de conversion ; je l'ai corrigée en refaisant le calcul moi-même.",
    "Ma décision pour avril : renforcer LinkedIn, qui engage mieux les entreprises, et relancer les rendez-vous non signés.",
    "J'ai retiré toutes les données personnelles avant de donner les statistiques à l'IA.",
    "Deux abonnements sur six rendez-vous, cela fait environ 33 % : la présentation fonctionne, il faut plus de rendez-vous.",
    "Je regardais seulement les abonnés ; maintenant je relie chaque indicateur à un objectif.",
    "J'ai construit le même tableau pour mon activité avec les chiffres de mon dernier mois.",
  ],
  // 11 — Test A/B et veille active
  [
    "Mon test A/B ne change que le titre de la landing page ; je compare le taux de conversion sur deux périodes comparables avant de décider.",
    "Ma veille : CNIL, EUR-Lex et DGCCRF pour la réglementation, les annonces des plateformes pour les algorithmes, les nouveautés des outils d'IA ; trente minutes par semaine.",
    "Ma fiche de veille note la source, la date, l'information et l'action décidée.",
    "L'IA me résume les articles, mais je vérifie toujours dans le texte officiel avant d'agir.",
    "Mon plan sur trois mois : test du titre, nouveau format vidéo, puis bilan des KPI et ajustement des objectifs.",
    "J'ai attendu d'avoir assez de visites avant de conclure, sinon le résultat ne veut rien dire.",
    "J'ai programmé des alertes sur le règlement européen sur l'IA pour suivre son calendrier.",
    "Pour mon activité, j'ai lancé un premier test sur l'accroche de mes publications.",
  ],
];

const BILANS_PERSONNELS = [
  "Cette mise en situation m'a appris à justifier chaque choix par les données et par la cible.",
  "Le plus difficile a été de vérifier ce que proposait l'IA ; je vais garder ce réflexe.",
  "J'ai comparé mon travail avec celui d'une autre personne du groupe, ce qui m'a fait corriger un oubli.",
  "Je vais appliquer cette méthode dès la semaine prochaine dans mon activité.",
  "La correction du formateur m'a permis de repérer une erreur que je faisais sans le savoir.",
  "J'avais des doutes sur ce point en arrivant, je me sens maintenant capable de l'expliquer.",
  "Je me suis appuyé{e} sur la fiche méthode remise en formation.",
  "Je n'ai pas eu le temps de tout détailler, mais l'essentiel est là.",
  "J'ai posé une question au formateur pendant la classe virtuelle, ce qui m'a évité une erreur.",
  "Je vais relire les conditions d'utilisation de mes outils d'IA en rentrant.",
  "Je dois encore gagner en rapidité, mais je connais les étapes.",
  "Ce travail me servira directement pour l'étude de cas de la certification.",
];

/** Banque de la mise en situation à partir de son titre (« Exercice N »), sinon de son contenu ou de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bExercice\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= EXERCICES_PRODUCTIONS.length) return n - 1;
  }
  if (/test A\/B|veille/i.test(t)) return 11;
  if (/KPI|tableau de bord/i.test(t)) return 10;
  if (/social selling|s[ée]quence|prospection/i.test(t)) return 9;
  if (/lead magnet|landing/i.test(t)) return 8;
  if (/recycl|avis|commentaire/i.test(t)) return 7;
  if (/calendrier/i.test(t)) return 6;
  if (/check-list|AI Act|droit à l'image|influence/i.test(t)) return 5;
  if (/RGPD|formulaire|donn[ée]es/i.test(t)) return 4;
  if (/vid[ée]o|visuel/i.test(t)) return 3;
  if (/carrousel|r[ée]diger|post/i.test(t)) return 2;
  if (/persona|SMART|positionnement/i.test(t)) return 1;
  if (/audit|concurren/i.test(t)) return 0;
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickIAMC21ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isIAMC21Formation(intitule, code)) return null;
  // Un QCM de compétence n'a pas de production rédigée : le générateur coche les réponses du stagiaire.
  if (/^QCM\b/i.test((contexte || "").trim())) return null;
  const fem = isFeminin(s.civilite, s.prenom);
  const bloc = blocExercice(contexte || "", exerciceIdx);
  const pool = EXERCICES_PRODUCTIONS[bloc];
  const production = pool[rang(stagiaireIdx, 3, pool.length)];
  const bilan = BILANS_PERSONNELS[rang(stagiaireIdx, bloc + 11, BILANS_PERSONNELS.length)];
  const entreprise = (s.entreprise || "").trim();
  const contexteEnt = entreprise && entreprise.toLowerCase() !== "entreprise"
    ? `J'ai ensuite transposé la mise en situation à l'activité de ${entreprise}. `
    : "";
  return accorder(`${contexteEnt}${production} ${bilan}`, fem);
}

// ============================================================
// ÉVALUATION DES BESOINS — réponses humanisées, une par stagiaire
// ============================================================

const BESOINS_DIPLOMES = [
  "BTS Management commercial opérationnel",
  "Licence professionnelle Métiers du commerce électronique",
  "Baccalauréat professionnel Métiers du commerce et de la vente, puis création d'entreprise",
  "CAP dans l'artisanat, puis plusieurs années à la tête de mon entreprise",
  "Master en communication",
  "BTS Communication",
  "Aucun diplôme dans le marketing : expérience de dirigeant{e} de TPE depuis six ans",
  "Licence en économie et gestion",
  "Diplôme d'école de commerce",
  "Baccalauréat général, puis autoformation au marketing digital",
  "BTS Négociation et digitalisation de la relation client",
  "Titre professionnel Assistant{e} de direction",
  "DUT Techniques de commercialisation",
  "Brevet professionnel dans la restauration, puis gérance d'un établissement",
  "Licence en arts appliqués",
  "Diplôme d'ingénieur, reconverti{e} dans le conseil indépendant",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir les supports avant chaque classe virtuelle.",
  "Non, aucune situation de handicap déclarée. J'apprécie les pauses régulières devant l'écran.",
  "Non. Je porte des lunettes et j'agrandis l'affichage, ce qui ne pose pas de difficulté.",
  "Non, pas de handicap. Le sous-titrage automatique de la classe virtuelle m'aide à suivre.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter le référent handicap à tout moment.",
  "Non. Je lis plus lentement : j'apprécie de disposer des supports à la fin de chaque journée.",
  "Non, aucune situation de handicap. Je préfère alterner théorie et exercices pratiques.",
  "Non. Je préfère avoir les fiches méthodes au format PDF pour les annoter.",
  "Non, pas de besoin particulier. Le référent handicap m'a été présenté lors de l'entretien.",
  "Non. Aucune situation de handicap ; je signalerai au formateur toute difficulté éventuelle.",
];

const BESOINS_DISPOS = [
  "Je suis disponible pour les 3 journées de 7 h à distance, en classe virtuelle.",
  "J'ai bloqué les 3 journées de formation à distance et testé ma connexion à l'avance.",
  "Je suis disponible pour les 3 journées, de 9h00 à 17h00, depuis mon bureau.",
  "Je peux suivre les 3 journées à distance sans contrainte particulière.",
  "Je suis disponible pour les 3 journées ; j'ai décalé mes rendez-vous clients.",
  "Disponibilité complète pour les 3 journées en classe virtuelle. J'ai bien reçu la convocation et le lien de connexion.",
  "Pour les 3 journées, je suis disponible ; j'ai organisé la garde de mes enfants.",
  "Je suis disponible pour les 3 journées et je préviendrai l'organisme en cas d'imprévu.",
  "Je suivrai les 3 journées à distance depuis un espace calme, caméra et micro allumés.",
  "Aucune contrainte pour les 3 journées de formation : j'ai fermé mon activité ces jours-là.",
];

const BESOINS_BUDGET = [
  "Financement par mon compte personnel de formation (CPF), selon le montant indiqué sur le devis.",
  "Financement CPF, complété si nécessaire par un financement personnel ; le tarif figure sur le devis.",
  "Prise en charge par mon entreprise, sur la base du devis de l'organisme.",
  "Financement CPF ; j'ai bien noté le délai de 11 jours ouvrés avant l'entrée en formation.",
  "Demande de prise en charge en cours auprès du fonds d'assurance formation dont je relève ; à défaut, CPF.",
  "Financement personnel, selon le contrat de formation, après le délai de rétractation.",
];

/** Réponses d'évaluation des besoins propres à la formation RS7439, différentes pour chaque stagiaire. */
export function getIAMC21EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = iamc21Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilIAMC21(idx, s.nom, s.prenom);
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
