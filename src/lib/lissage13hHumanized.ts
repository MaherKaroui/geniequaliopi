// ---------------------------------------------------------------------------
// « Réaliser un lissage brésilien » — 13 h (SYA HAIR, Ris-Orangis) — moteur de réponses HUMANISÉES.
// Action de formation non certifiante : 13 h en présentiel, 2 journées de 6 h 30, en salle et sur modèles.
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
// Nadia, le salon « Maison Kalia » et les clientes Awa, Sarah, Clémence, Yasmine et Lina, cités dans les copies,
// sont FICTIFS (fil rouge du support de cours).
// ---------------------------------------------------------------------------

const normalize = (s?: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour la formation « Réaliser un lissage brésilien » (13 h, non certifiante) : intitulé qui contient
 * « lissage brésilien ». Accents, casse et tirets indifférents. Jamais quand un code de répertoire est saisi
 * ou cité dans l'intitulé (formation certifiante distincte).
 * À tester AVANT les règles génériques « coiffure », « esthétique », « beauté ».
 */
export function isLIS13Formation(intitule?: string, code?: string): boolean {
  const c = (code || "").toUpperCase().replace(/\s/g, "");
  if (/^R[N]CP\d|^R[S]\d/.test(c)) return false;
  const t = normalize(intitule).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9']+/g, " ").trim();
  if (!t) return false;
  if (/\b(rs ?\d{3,4}|r[n]cp ?\d+)\b/.test(t)) return false;
  return /\blissages? bresiliens?\b/.test(t);
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function lis13Seed(nom?: string, prenom?: string): number {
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
  typeof idx === "number" && idx >= 0 ? idx : lis13Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// accueil et diagnostic, contre-indications, produit conforme, poste sûr, préparation de la chevelure,
// application et temps de pose, séchage et passage du fer, rinçage et contrôle du résultat,
// conseils / suivi / traçabilité, gestion d'un incident
// ---------------------------------------------------------------------------
export const LIS13_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Comment accueillez-vous une cliente qui demande un lissage, et que regardez-vous sur ses cheveux ?", reponseAttendue: "Demande et résultat attendu, historique technique, routine de soins ; diagnostic : nature, porosité, élasticité, densité, état du cuir chevelu ; explication de ce que permet un lissage brésilien." },
    { question: "Dans quels cas ne faut-il pas réaliser de lissage, selon vous ?", reponseAttendue: "Cuir chevelu lésé ou irrité, allergie connue, cheveux très abîmés, technique chimique récente à vérifier selon le fabricant, grossesse ou allaitement, pathologie respiratoire, traitement en cours : report et orientation médicale, sans diagnostic." },
    { question: "Comment savez-vous si un produit de lissage est sûr et conforme ?", reponseAttendue: "Étiquetage en français, personne responsable, liste des ingrédients, numéro de lot, fiche de données de sécurité ; vigilance sur le formaldéhyde, ses libérateurs et l'acide glyoxylique ; refus des produits d'origine douteuse." },
    { question: "Comment préparez-vous votre poste avant un lissage ?", reponseAttendue: "Ventilation ou aspiration, gants nitrile, protection des yeux et de la peau, matériel propre dans l'ordre du protocole, fer à température réglable et contrôlée." },
    { question: "Comment préparez-vous les cheveux avant d'appliquer le produit ?", reponseAttendue: "Shampoing clarifiant, séchage selon la notice, séparation en sections régulières, test de mèche et test de tolérance selon la notice." },
    { question: "Comment appliquez-vous le produit de lissage, et combien de temps le laissez-vous poser ?", reponseAttendue: "Mèche par mèche, régulièrement, sans toucher le cuir chevelu, excédent retiré ; temps de pose de la notice, minuté." },
    { question: "Comment passez-vous le fer, et à quelle température ?", reponseAttendue: "Cheveux séchés selon la notice, fines mèches, tension régulière, nombre de passages de la notice ; température selon la notice et la nature du cheveu, en général entre 180 et 230 °C." },
    { question: "Que faites-vous après le passage du fer, et comment jugez-vous le résultat ?", reponseAttendue: "Rinçage, masque ou délai selon la notice du produit ; mise en forme ; contrôle : lissé, discipliné, brillant, sans casse, cuir chevelu sans rougeur." },
    { question: "Quels conseils donnez-vous après un lissage, et que notez-vous sur la fiche cliente ?", reponseAttendue: "Délais et soins selon le produit, gestes à éviter, conseils écrits ; fiche : produit, lot, température, temps de pose, observations ; prochain rendez-vous." },
    { question: "Que faites-vous si une cliente a les yeux qui piquent pendant le lissage ?", reponseAttendue: "Arrêt, aération, cliente éloignée des vapeurs, rinçage des yeux, orientation médicale si la gêne persiste, incident noté avec le lot, cosmétovigilance." },
  ],
  fin: [
    { question: "Comment conduisez-vous désormais l'accueil et le diagnostic avant un lissage ?", reponseAttendue: "Analyse de la demande, historique technique daté, tests de porosité et d'élasticité, densité, cuir chevelu observé, résultat réaliste expliqué et validé." },
    { question: "Comment repérez-vous et gérez-vous les contre-indications ?", reponseAttendue: "Questionnaire de santé, contre-indications vérifiées à chaque rendez-vous, report ou refus, orientation médicale sans diagnostic, décision notée sur la fiche." },
    { question: "Quels contrôles faites-vous avant d'utiliser un produit de lissage ?", reponseAttendue: "Étiquette en français, personne responsable, ingrédients, lot, fiche de données de sécurité, absence de formaldéhyde et de libérateurs, vigilance sur l'acide glyoxylique." },
    { question: "Quelles mesures de sécurité appliquez-vous à votre poste ?", reponseAttendue: "Ventilation ou aspiration, gants nitrile, protection des yeux et de la peau, fer à température affichée, hygiène du matériel, document unique." },
    { question: "Comment préparez-vous la chevelure avant l'application ?", reponseAttendue: "Shampoing clarifiant, séchage selon la notice, sections régulières adaptées à la densité, test de mèche interprété." },
    { question: "Comment réalisez-vous l'application et le temps de pose ?", reponseAttendue: "Fines mèches, produit réparti au pinceau et au peigne, cuir chevelu préservé, peau protégée, minuteur selon la notice." },
    { question: "Comment adaptez-vous le séchage et le passage du fer au cheveu ?", reponseAttendue: "Séchage complet si la notice le prévoit, température adaptée à la nature du cheveu, fines mèches, passages de la notice, vapeurs maîtrisées." },
    { question: "Comment terminez-vous la prestation et contrôlez-vous le résultat ?", reponseAttendue: "Suite du protocole selon le produit, mise en forme, contrôle du lissé, de la brillance, de l'absence de casse, validation au miroir." },
    { question: "Comment assurez-vous les conseils, le suivi et la traçabilité ?", reponseAttendue: "Conseils écrits propres au produit, gestes à éviter, fiche de traçabilité complète, données protégées, prochain rendez-vous." },
    { question: "Comment réagissez-vous face à un incident ?", reponseAttendue: "Mise en sécurité immédiate, conseils sans diagnostic, orientation médicale, fiche d'incident avec lot, flacon conservé, déclaration possible à l'ANSM." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// 0 = ne sait pas ou se trompe, 0,5 = notion partielle. Aucune réponse à 1 au début.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — accueil et diagnostic
  [
    ["Je demande quel résultat elle veut et je commence.", 0],
    ["Je demande si elle a fait une couleur récemment.", 0.5],
    ["Je regarde surtout la longueur des cheveux.", 0],
    ["Je touche les cheveux pour voir s'ils sont secs ou abîmés.", 0.5],
    ["Je promets des cheveux raides, c'est ce que les clientes veulent.", 0],
    ["Je regarde si les pointes sont cassantes.", 0.5],
    ["Je ne fais pas vraiment de diagnostic.", 0],
    ["Je lui demande comment elle coiffe ses cheveux d'habitude.", 0.5],
    ["Je choisis le produit selon le prix.", 0],
    ["Je sais qu'il faut regarder le cuir chevelu, sans savoir quoi chercher.", 0.5],
    ["Le diagnostic, c'est pour les colorations, pas pour les lissages.", 0],
    ["J'ai entendu parler de la porosité, sans savoir la tester.", 0.5],
  ],
  // Q2 — contre-indications
  [
    ["Je ne connais pas de contre-indication au lissage.", 0],
    ["Je ne ferais pas de lissage sur un cuir chevelu qui saigne.", 0.5],
    ["Si la cliente insiste, je fais le lissage quand même.", 0],
    ["Je demande si elle est allergique à quelque chose.", 0.5],
    ["La grossesse ne change rien pour un lissage.", 0],
    ["Je pense qu'il faut faire attention après une décoloration.", 0.5],
    ["Je ne pose jamais de questions sur la santé, ce n'est pas mon métier.", 0],
    ["Je sais qu'une femme enceinte doit demander l'avis de son médecin.", 0.5],
    ["L'asthme n'a rien à voir avec la coiffure.", 0],
    ["Je reporterais si les cheveux sont très abîmés.", 0.5],
    ["Je fais un lissage sur tous les types de cheveux sans exception.", 0],
    ["Je sais qu'il y a des risques, sans pouvoir les citer.", 0.5],
  ],
  // Q3 — produit conforme
  [
    ["Je prends le produit le moins cher sur internet.", 0],
    ["Je regarde s'il est écrit « sans formol ».", 0.5],
    ["Si les autres coiffeuses l'utilisent, c'est qu'il est bien.", 0],
    ["Je lis l'étiquette avant de l'utiliser.", 0.5],
    ["Je ne sais pas ce qu'est une fiche de données de sécurité.", 0],
    ["Je sais que le formol est dangereux.", 0.5],
    ["L'étiquette en anglais, ce n'est pas un problème.", 0],
    ["J'achète chez un fournisseur que je connais.", 0.5],
    ["Je ne regarde jamais la composition.", 0],
    ["Je vérifie la date de péremption.", 0.5],
    ["Un produit professionnel est forcément sûr.", 0],
    ["J'ai entendu parler de produits retirés de la vente, sans connaître les détails.", 0.5],
  ],
  // Q4 — poste sûr
  [
    ["Je ferme la fenêtre pour que la cliente n'ait pas froid.", 0],
    ["J'ouvre la fenêtre quand l'odeur est forte.", 0.5],
    ["Je ne mets pas de gants, je sens mieux les cheveux.", 0],
    ["Je mets des gants pour appliquer le produit.", 0.5],
    ["Je règle toujours mon fer au maximum.", 0],
    ["Je sais qu'il faut régler la température du fer.", 0.5],
    ["Mon fer n'a pas d'affichage, je règle au toucher.", 0],
    ["Je prépare mon matériel avant que la cliente arrive.", 0.5],
    ["La sécurité, c'est surtout de ne pas se brûler.", 0],
    ["Je mets une cape et une serviette à la cliente.", 0.5],
    ["Je n'ai jamais pensé à la ventilation.", 0],
    ["Je nettoie mes peignes entre deux clientes.", 0.5],
  ],
  // Q5 — préparation de la chevelure
  [
    ["Je mets le produit sur cheveux secs non lavés.", 0],
    ["Je fais un shampoing avant le lissage.", 0.5],
    ["Je mets un après-shampoing pour démêler avant le produit.", 0],
    ["Je sépare les cheveux en quelques parties.", 0.5],
    ["Je ne sais pas ce qu'est un shampoing clarifiant.", 0],
    ["Je sèche un peu les cheveux avant de commencer.", 0.5],
    ["Un test de mèche, c'est une perte de temps.", 0],
    ["J'ai déjà vu une coiffeuse tester sur une mèche.", 0.5],
    ["Je travaille sur toute la tête d'un coup.", 0],
    ["Je commence par la nuque.", 0.5],
    ["Je ne fais aucune préparation particulière.", 0],
    ["Je démêle bien avant de séparer.", 0.5],
  ],
  // Q6 — application et temps de pose
  [
    ["J'applique au ras des racines pour que ça tienne mieux.", 0],
    ["J'applique mèche par mèche.", 0.5],
    ["Je laisse poser plus longtemps pour un meilleur résultat.", 0],
    ["Je regarde la notice pour le temps de pose.", 0.5],
    ["Je mets beaucoup de produit pour être sûr{e} que tout est couvert.", 0],
    ["J'évite de mettre du produit sur la peau.", 0.5],
    ["Le temps de pose, c'est à peu près vingt minutes pour tous.", 0],
    ["J'utilise un minuteur.", 0.5],
    ["J'applique avec les mains, sans pinceau.", 0],
    ["Je peigne pour répartir le produit.", 0.5],
    ["Je ne sais pas combien de temps laisser poser.", 0],
    ["Je fais attention aux pointes abîmées.", 0.5],
  ],
  // Q7 — séchage et fer
  [
    ["Je passe le fer sur cheveux mouillés pour gagner du temps.", 0],
    ["Je sèche les cheveux avant le fer.", 0.5],
    ["Je prends de grosses mèches pour aller plus vite.", 0],
    ["Je prends des petites mèches.", 0.5],
    ["Je mets le fer à fond sur tous les cheveux.", 0],
    ["Je baisse la température sur les cheveux fins.", 0.5],
    ["Je passe le fer une dizaine de fois sur chaque mèche, au hasard.", 0],
    ["Je fais plusieurs passages par mèche.", 0.5],
    ["La fumée pendant le fer est normale, je n'y fais pas attention.", 0],
    ["Je fais attention à ne pas toucher le cuir chevelu.", 0.5],
    ["Je ne connais pas la bonne température.", 0],
    ["Je pense qu'il faut aller de la racine vers les pointes.", 0.5],
  ],
  // Q8 — rinçage et contrôle
  [
    ["Je rince toujours tout de suite, pour tous les produits.", 0],
    ["Je mets un masque à la fin.", 0.5],
    ["Si c'est raide, c'est réussi.", 0],
    ["Je regarde si les cheveux brillent.", 0.5],
    ["Je ne sais pas s'il faut rincer ou non.", 0],
    ["Je fais un brushing pour finir.", 0.5],
    ["Je ne contrôle rien, la cliente regarde dans le miroir.", 0],
    ["Je vérifie qu'il n'y a pas de mèche oubliée.", 0.5],
    ["Je fais pareil avec tous les produits.", 0],
    ["Je pense que ça dépend de la marque.", 0.5],
    ["Un peu de casse, c'est normal après un lissage.", 0],
    ["Je demande à la cliente si elle est contente.", 0.5],
  ],
  // Q9 — conseils et traçabilité
  [
    ["Je ne donne pas de conseils particuliers.", 0],
    ["Je lui dis de ne pas laver ses cheveux tout de suite.", 0.5],
    ["Elle peut faire ce qu'elle veut le lendemain.", 0],
    ["Je conseille un shampoing doux.", 0.5],
    ["Je ne note rien, je me souviens de mes clientes.", 0],
    ["Je note la date du lissage dans mon agenda.", 0.5],
    ["Je ne connais pas les numéros de lot.", 0],
    ["Je garde le nom du produit utilisé.", 0.5],
    ["Je dis de revenir quand elle veut.", 0],
    ["Je lui conseille de ne pas attacher ses cheveux.", 0.5],
    ["Les conseils, c'est à l'oral, ça suffit.", 0],
    ["Je propose un rendez-vous quelques mois après.", 0.5],
  ],
  // Q10 — incident
  [
    ["Je continue, ça passe toujours au bout de quelques minutes.", 0],
    ["J'ouvre la fenêtre.", 0.5],
    ["Je ferme les yeux de la cliente avec une serviette et je continue.", 0],
    ["J'arrête le fer un moment.", 0.5],
    ["Je ne sais pas quoi faire dans ce cas.", 0],
    ["Je lui donne de l'eau à boire.", 0.5],
    ["Je lui dis que c'est normal avec ce produit.", 0],
    ["Je lui conseille de voir un médecin si ça continue.", 0.5],
    ["Je ne note pas les incidents.", 0],
    ["Je lui rince les yeux à l'eau.", 0.5],
    ["Je mets plus de produit pour finir plus vite.", 0],
    ["Je sais qu'on peut signaler un problème de produit, sans savoir à qui.", 0.5],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  [
    ["J'analyse la demande, puis je teste la porosité et l'élasticité avant de proposer quoi que ce soit.", 1],
    ["Je note l'historique technique avec les dates : couleur, décoloration, défrisage, anciens lissages.", 1],
    ["J'explique qu'un lissage brésilien discipline et réduit le volume, sans remplacer un défrisage.", 1],
    ["J'observe le cuir chevelu avant tout : rougeurs, lésions, irritation.", 1],
    ["J'évalue la densité pour choisir la taille de mes sections.", 0.5],
    ["Je présente un résultat réaliste selon la nature du cheveu et je le fais valider.", 1],
    ["Je demande la routine de soins et les coiffages habituels.", 0.5],
    ["Je fais un test de mèche quand j'ai un doute sur la résistance du cheveu.", 1],
    ["Je pose une question ouverte sur un éventuel besoin d'adaptation.", 0.5],
    ["Je remplis la fiche diagnostic avec la cliente.", 0.5],
    ["Je vérifie l'état des pointes et je propose une coupe si besoin.", 0.5],
    ["Je ne promets jamais des cheveux raides sur des cheveux crépus.", 1],
  ],
  [
    ["Je fais remplir un questionnaire de santé et je vérifie chaque contre-indication.", 1],
    ["Grossesse, allaitement, asthme ou traitement : pas de lissage sans avis médical.", 1],
    ["Cuir chevelu irrité ou lésé : je reporte et j'oriente vers un médecin.", 1],
    ["Après une décoloration récente, je vérifie la compatibilité selon le fabricant et je teste une mèche.", 1],
    ["Je ne pose pas de diagnostic, j'oriente simplement vers un médecin.", 1],
    ["Je note ma décision et sa raison sur la fiche.", 0.5],
    ["Je refuse avec bienveillance et je propose un soin à la place.", 0.5],
    ["Je vérifie les contre-indications à chaque rendez-vous.", 1],
    ["Je demande les allergies connues et les réactions passées.", 0.5],
    ["Sur des cheveux très abîmés, je propose d'abord des soins.", 0.5],
    ["Je recueille le consentement pour les données de santé.", 0.5],
    ["Je reporte tant que j'ai un doute.", 0.5],
  ],
  [
    ["Je vérifie l'étiquette en français, la personne responsable et le numéro de lot.", 1],
    ["Je lis la liste des ingrédients : pas de formaldéhyde ni de libérateur comme le méthylène glycol.", 1],
    ["Je demande la fiche de données de sécurité avant le premier usage.", 1],
    ["Je refuse les produits sans étiquetage français ou d'origine douteuse.", 1],
    ["Je reste en veille sur l'acide glyoxylique et les alertes de l'ANSM.", 1],
    ["Je me méfie des mentions « 0 % formol » et je lis la composition.", 0.5],
    ["J'achète auprès d'un fournisseur identifié.", 0.5],
    ["Je choisis le produit selon le diagnostic du cheveu.", 0.5],
    ["Je note la date d'ouverture sur le flacon.", 0.5],
    ["Je lis la notice en entier avant le premier lissage.", 0.5],
    ["Je garde les fiches de données de sécurité au salon.", 0.5],
    ["Je vérifie le pH et les précautions indiquées sur la notice.", 0.5],
  ],
  [
    ["Je mets en marche la ventilation ou l'aspiration avant d'ouvrir le produit.", 1],
    ["Je porte des gants nitrile et je protège mes yeux selon la fiche de données de sécurité.", 1],
    ["J'utilise un fer à température affichée et je le règle selon la notice.", 1],
    ["Je protège la peau du front, de la nuque et des oreilles de la cliente.", 1],
    ["Je dispose le matériel dans l'ordre du protocole.", 0.5],
    ["J'éloigne le poste de lissage des autres clientes.", 0.5],
    ["Je nettoie et désinfecte peignes et pinces entre chaque cliente.", 0.5],
    ["Le risque chimique du lissage est inscrit dans mon document unique.", 1],
    ["Je vérifie le cordon et les plaques du fer.", 0.5],
    ["Je dirige les vapeurs loin des visages.", 0.5],
    ["Je prépare un minuteur pour chaque étape.", 0.5],
    ["Je garde la notice et la fiche de sécurité sur le poste.", 0.5],
  ],
  [
    ["Je fais un shampoing clarifiant pour enlever les résidus de soins et de silicones.", 1],
    ["Je sèche selon la notice avant l'application.", 1],
    ["Je sépare en quatre zones puis en fines sections régulières.", 1],
    ["Je fais un test de mèche avant de traiter toute la tête.", 1],
    ["Je fais des sections plus fines quand la chevelure est dense.", 0.5],
    ["Je n'utilise pas d'après-shampoing si la notice l'exclut.", 0.5],
    ["Je masse le cuir chevelu sans frotter pendant le shampoing.", 0.5],
    ["Je commence par la nuque et je remonte.", 0.5],
    ["Je réalise le test de tolérance prévu par la notice.", 1],
    ["Je démêle soigneusement avant de séparer.", 0.5],
    ["Si la mèche test casse, je ne fais pas le lissage.", 1],
    ["Je garde les sections bien fixées avec des pinces.", 0.5],
  ],
  [
    ["J'applique mèche par mèche, au pinceau, de façon régulière.", 1],
    ["Je laisse quelques millimètres sans produit près du cuir chevelu.", 1],
    ["Je retire l'excédent au peigne pour que rien ne coule.", 1],
    ["Je lance le minuteur et je respecte le temps de la notice.", 1],
    ["Dépasser le temps de pose ne fait pas mieux tenir, ça abîme.", 1],
    ["Je protège la peau du front et de la nuque.", 0.5],
    ["Je travaille avec des gants nitrile du début à la fin.", 0.5],
    ["Je vérifie la répartition sur toute la tête.", 0.5],
    ["J'adapte la quantité aux pointes abîmées.", 0.5],
    ["Je suis l'ordre des sections.", 0.5],
    ["Je peigne chaque mèche pour répartir le produit.", 0.5],
    ["Je contrôle qu'aucune mèche n'est oubliée.", 0.5],
  ],
  [
    ["Je sèche complètement avant le fer si la notice le demande.", 1],
    ["Je règle la température selon la notice et la nature du cheveu.", 1],
    ["Je baisse la température sur des cheveux fins ou décolorés.", 1],
    ["Je passe le fer sur de fines mèches, avec les passages de la notice.", 1],
    ["Je ne touche jamais le cuir chevelu avec le fer.", 0.5],
    ["Je garde une tension régulière, de la racine vers les pointes.", 0.5],
    ["Je fais une pause si la cliente signale une gêne.", 1],
    ["La ventilation reste en marche pendant tout le passage du fer.", 1],
    ["Je ne m'attarde pas sur les pointes fragiles.", 0.5],
    ["Je travaille de la nuque vers le haut.", 0.5],
    ["Je contrôle l'affichage du fer pendant la prestation.", 0.5],
    ["Je garde la cliente le visage éloigné des vapeurs.", 0.5],
  ],
  [
    ["Je suis la notice du produit : rinçage et masque, ou délai avant le premier shampoing.", 1],
    ["Je ne mélange jamais les protocoles de deux produits.", 1],
    ["Je contrôle le lissé, la brillance, la souplesse et l'absence de casse.", 1],
    ["Je vérifie le cuir chevelu à la fin.", 0.5],
    ["Je présente le résultat au miroir et je le fais valider.", 0.5],
    ["Je fais la mise en forme finale à température modérée.", 0.5],
    ["Je repère les zones oubliées avant que la cliente parte.", 0.5],
    ["J'annonce la durée de la prestation avant de commencer.", 0.5],
    ["Je chronomètre chaque étape.", 0.5],
    ["J'applique le masque prévu avec son temps de pose.", 1],
    ["Je rince à l'eau tiède sans shampoing si la notice le prévoit.", 1],
    ["Je note le résultat sur la fiche.", 0.5],
  ],
  [
    ["Je remets des conseils écrits propres au produit utilisé.", 1],
    ["Je donne le délai avant le premier shampoing et avant d'attacher les cheveux.", 1],
    ["Je note le produit, le lot, la température et le temps de pose.", 1],
    ["Je liste les gestes à éviter : élastiques serrés, shampoings clarifiants répétés.", 1],
    ["Je propose un appel ou un rendez-vous de contrôle.", 0.5],
    ["Je fixe le prochain lissage selon la tenue annoncée et l'état du cheveu.", 1],
    ["Ma fiche est protégée et conservée pendant une durée définie.", 0.5],
    ["Je vérifie que la cliente a compris les conseils.", 0.5],
    ["Je conseille le shampoing doux recommandé par le fabricant.", 0.5],
    ["Je laisse mes coordonnées pour toute question.", 0.5],
    ["Je note le résultat du test de mèche.", 0.5],
    ["Je garde une trace des conseils remis.", 0.5],
  ],
  [
    ["J'arrête le fer, j'aère et j'éloigne la cliente des vapeurs.", 1],
    ["Je rince les yeux à l'eau claire si besoin et j'oriente vers un médecin si ça persiste.", 1],
    ["En cas de difficulté à respirer, j'appelle le 15.", 1],
    ["Je note l'incident avec l'heure, les symptômes et le numéro de lot.", 1],
    ["Je conserve le flacon et je le mets de côté.", 0.5],
    ["Un effet indésirable grave peut être déclaré à l'ANSM.", 1],
    ["Je ne pose aucun diagnostic.", 0.5],
    ["Au téléphone, je conseille de rincer, de ne pas gratter et de consulter.", 1],
    ["J'informe la personne responsable du produit.", 0.5],
    ["Je revois mon protocole après l'incident.", 0.5],
    ["Je rassure la cliente sans minimiser.", 0.5],
    ["Je propose de la revoir après l'avis du médecin.", 0.5],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début. */
const SEL_DEBUT = [54, 51, 45, 45, 4, 8, 57, 36, 47, 13];

export function getLIS13AutoAnswers(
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
export function lis13NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function lis13BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((lis13NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/** Réponses au QCM de positionnement de début : exactement `lis13BonnesQcmDebut` bonnes réponses. */
export function lis13ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = lis13BonnesQcmDebut(n, idx, nom, prenom);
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
export function lis13NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — une situation cohérente par stagiaire (coiffeurs, professionnels de la beauté,
// personnes en reconversion : la formation n'a aucun prérequis).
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
    besoin: "Ajouter le lissage brésilien à la carte du salon de coiffure où {le_sal} travaille.",
    objectif: "Je veux réaliser un lissage brésilien complet en sécurité, du diagnostic aux conseils.",
    projet: "La formation me permettra de proposer les lissages au salon dès le mois prochain.",
    attentes: "Il est attendu que {le_sal} réalise des lissages sûrs, avec une fiche cliente complète.",
    missions: "Coupes, couleurs, brushings et conseil auprès de la clientèle du salon.",
    contribution: "Elle doit élargir la carte de prestations du salon.",
  },
  {
    besoin: "Sécuriser une pratique du lissage apprise seul{e} sur internet.",
    objectif: "Mon objectif est de corriger mes gestes et de comprendre les dangers des produits.",
    projet: "Elle rassurera mes clientes et me donnera un protocole fiable.",
    attentes: "Il est attendu que {le_sal} applique un protocole conforme à la notice, de l'accueil au suivi.",
    missions: "Lissages et brushings à domicile pour une petite clientèle.",
    contribution: "Elle doit garantir la sécurité de mes clientes et la mienne.",
  },
  {
    besoin: "Proposer des lissages adaptés aux cheveux frisés et crépus dans son activité de coiffure afro.",
    objectif: "Je souhaite maîtriser le diagnostic des cheveux texturés et expliquer un résultat réaliste.",
    projet: "Elle m'aidera à proposer une alternative au défrisage pour les clientes qui le souhaitent.",
    attentes: "Il est attendu que {le_sal} réalise un diagnostic précis de la porosité et de l'élasticité.",
    missions: "Tresses, soins et coiffages de cheveux texturés en salon.",
    contribution: "Elle doit répondre à une demande fréquente de la clientèle.",
  },
  {
    besoin: "Se reconvertir dans la coiffure en commençant par une prestation technique recherchée.",
    objectif: "Mon objectif est d'apprendre un lissage brésilien complet et les règles de sécurité.",
    projet: "Elle est une première étape de mon projet de reconversion dans la beauté.",
    attentes: "Il est attendu que {le_sal} acquière les gestes de base et les réflexes de sécurité.",
    missions: "Activité salariée hors du secteur de la beauté, projet de reconversion.",
    contribution: "Elle doit me permettre de tester le métier et de démarrer une activité.",
  },
  {
    besoin: "Créer une activité indépendante de coiffure à domicile avec une offre de lissage.",
    objectif: "Je veux savoir choisir un produit conforme et préparer un poste sûr même à domicile.",
    projet: "Elle m'aidera à lancer mon activité de coiffure à domicile en micro-entreprise.",
    attentes: "Il est attendu que {le_sal} organise la ventilation et la sécurité chez ses clientes.",
    missions: "Coiffeu{/se} salarié{e} en salon, projet d'installation à domicile.",
    contribution: "Elle doit rendre mon offre plus complète dès l'installation.",
  },
  {
    besoin: "Remplacer les produits de lissage utilisés au salon par des produits conformes.",
    objectif: "Mon objectif est de savoir lire une étiquette et une fiche de données de sécurité.",
    projet: "Elle me permettra de revoir les achats de produits du salon.",
    attentes: "Il est attendu que {le_sal} sélectionne uniquement des produits conformes et documentés.",
    missions: "Gérant{e} de salon, achats de produits, prestations techniques.",
    contribution: "Elle doit sécuriser les pratiques de tout le salon.",
  },
  {
    besoin: "Ajouter le lissage à son activité d'esthéticien{ne} pour une clientèle déjà fidèle.",
    objectif: "Je souhaite apprendre le protocole complet et les conseils d'entretien.",
    projet: "Elle me permettra de proposer un nouveau service à mes clientes.",
    attentes: "Il est attendu que {le_sal} réalise un lissage régulier et donne des conseils précis.",
    missions: "Soins du visage et du corps, épilations, conseil en institut.",
    contribution: "Elle doit diversifier mon chiffre d'affaires.",
  },
  {
    besoin: "Maîtriser la température du fer et le passage par fines mèches sur cheveux fragilisés.",
    objectif: "Mon objectif est d'adapter le protocole aux cheveux colorés et décolorés.",
    projet: "Elle m'aidera à éviter la casse chez mes clientes colorées.",
    attentes: "Il est attendu que {le_sal} adapte température et passages à la nature du cheveu.",
    missions: "Coloriste en salon, prestations de couleur et de mèches.",
    contribution: "Elle doit réduire les incidents et les retours de clientes.",
  },
  {
    besoin: "Former son œil au diagnostic du cheveu en tant que responsable de salon.",
    objectif: "Je veux structurer la fiche diagnostic et la traçabilité pour toute l'équipe.",
    projet: "Elle m'aidera à harmoniser les pratiques de lissage du salon.",
    attentes: "Il est attendu que {le_sal} transmette un protocole commun à l'équipe.",
    missions: "Encadrement de l'équipe, gestion du salon, prestations techniques.",
    contribution: "Elle doit améliorer la régularité des prestations.",
  },
  {
    besoin: "Reprendre une activité de coiffure après une interruption, avec des pratiques à jour.",
    objectif: "Mon objectif est d'actualiser mes connaissances sur les produits et la sécurité.",
    projet: "Elle me permettra de reprendre mon activité en confiance.",
    attentes: "Il est attendu que {le_sal} applique les règles actuelles de sécurité et de traçabilité.",
    missions: "Coiffeu{/se} en reprise d'activité.",
    contribution: "Elle doit faciliter mon retour auprès de la clientèle.",
  },
  {
    besoin: "Savoir réagir à un incident après plusieurs réactions de clientes lors de lissages.",
    objectif: "Je souhaite connaître les contre-indications et la conduite à tenir en cas d'incident.",
    projet: "Elle m'aidera à sécuriser mes prestations et à rassurer mes clientes.",
    attentes: "Il est attendu que {le_sal} repère les contre-indications et trace chaque prestation.",
    missions: "Lissages et soins techniques en salon.",
    contribution: "Elle doit éviter de nouveaux incidents.",
  },
  {
    besoin: "Rendre ses prestations de lissage accessibles à toutes les clientes, y compris en situation de handicap.",
    objectif: "Mon objectif est d'adapter l'accueil et les conseils écrits, tout en sécurisant le lissage.",
    projet: "Elle m'aidera à accueillir une clientèle plus large.",
    attentes: "Il est attendu que {le_sal} adapte l'accueil et remette des conseils accessibles.",
    missions: "Coiffure mixte en salon, accueil et conseil.",
    contribution: "Elle doit élargir et fidéliser ma clientèle.",
  },
];

/** Profil du stagiaire : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilLIS13(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

function entAccords(txt: string, fem: boolean): string {
  return accorder(txt.replace(/\{le_sal\}/g, fem ? "la stagiaire" : "le stagiaire"), fem);
}

export function getLIS13Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return entAccords(profilLIS13(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production du stagiaire sur les cas des clientes de Nadia puis sur modèle
// Indices : 0 accueil et diagnostic (Awa), 1 contre-indications (Clémence, Yasmine), 2 produit conforme,
//           3 poste sûr, 4 préparation de la chevelure (Sarah), 5 application et temps de pose,
//           6 séchage et fer (Lina), 7 rinçage et contrôle, 8 conseils et traçabilité, 9 incident ;
//           8 productions par banque.
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Accueil et diagnostic (Awa)
  [
    "Pour Awa, j'ai commencé par sa demande et son historique : coloration il y a trois mois, aucun défrisage. Le test de porosité montre un cheveu qui boit l'eau très vite ; je lui ai expliqué que le lissage réduira le volume sans rendre ses cheveux raides comme un défrisage.",
    "J'ai étiré un cheveu mouillé d'Awa : il revient bien, l'élasticité est bonne. Sa densité est forte, donc je prévois des sections fines et plus de temps. Je lui ai annoncé un résultat discipliné, pas totalement raide.",
    "Avant, je promettais des cheveux raides à tout le monde. Avec Awa, j'ai appris à présenter un résultat réaliste et à le faire valider sur la fiche.",
    "J'ai observé le cuir chevelu d'Awa raie par raie : pas de rougeur ni de lésion. J'ai noté sa coiffure habituelle, les tresses, et la date de sa couleur.",
    "Ma fiche diagnostic pour Awa : cheveux frisés à crépus, poreux, denses, élasticité correcte, cuir chevelu sain. Je propose un test de mèche avant le lissage complet.",
    "J'ai demandé à Awa sa routine : shampoing une fois par semaine, beaucoup de soins gras. J'en ai déduit qu'un shampoing clarifiant soigné sera indispensable.",
    "Awa voulait l'effet d'un défrisage ; je lui ai montré des photos de vrais lissages sur cheveux texturés pour qu'elle voie le résultat possible.",
    "Avec Awa, j'ai posé une question ouverte sur ses besoins d'installation et vérifié ses allergies et sa santé respiratoire avant de parler du produit.",
  ],
  // 1 — Contre-indications (Clémence, Yasmine)
  [
    "Pour Clémence, décoloration il y a dix jours et cuir chevelu rouge : pas de lissage aujourd'hui, je lui ai conseillé de voir un médecin si les rougeurs restent. Pour Yasmine, enceinte et asthmatique, je ne pratique pas sans avis médical.",
    "J'ai expliqué à Yasmine que je préférais attendre l'avis de son médecin, sans parler de maladie ; je lui ai proposé un soin hydratant à la place.",
    "Clémence insistait ; j'ai refusé gentiment en lui expliquant que c'était pour la santé de son cuir chevelu, et j'ai noté la raison sur sa fiche.",
    "Je ne pensais pas à l'asthme ; ce cas m'a montré que les vapeurs du fer peuvent gêner une cliente asthmatique, donc pas de lissage pour Yasmine sans avis médical.",
    "Pour Clémence, je vérifierai la compatibilité avec sa décoloration selon la notice et je ferai un test de mèche au prochain rendez-vous.",
    "J'ai rempli la fiche des deux clientes avec la date, la décision et le motif, après avoir recueilli leur consentement pour les informations de santé.",
    "Je n'ai posé aucun diagnostic : j'ai simplement décrit ce que je voyais et conseillé à Clémence de consulter si ça persiste.",
    "À la place du lissage, j'ai proposé un brushing et une coupe des pointes abîmées à Clémence, et un rendez-vous de diagnostic plus tard.",
  ],
  // 2 — Produit conforme
  [
    "J'ai refusé le produit « 0 % formol » : étiquette en anglais seulement, pas de numéro de lot, et du methylene glycol dans la composition, qui dégage du formaldéhyde au fer.",
    "J'ai appris à chercher la personne responsable, la liste des ingrédients et le lot sur l'étiquette ; le produit proposé à Nadia n'avait rien de tout ça.",
    "J'ai demandé la fiche de données de sécurité au fournisseur ; sans ce document, je ne peux pas connaître les dangers ni les protections à prévoir.",
    "Je croyais que « sans formol » voulait dire sans danger ; maintenant je lis la composition à chaque nouvel achat.",
    "J'ai comparé deux étiquettes : seul le produit étiqueté en français avec lot et personne responsable est utilisable.",
    "Pour ce produit, j'aurais aussi vérifié la présence d'acide glyoxylique, puisque des alertes existent à son sujet.",
    "Je garde désormais les fiches de données de sécurité de mes produits dans un classeur au salon.",
    "J'achète uniquement chez un fournisseur identifié et je note la date d'ouverture sur chaque flacon.",
  ],
  // 3 — Poste sûr
  [
    "Pour Sarah, j'ai installé le poste loin des autres clientes, aéré la pièce et mis l'aspiration en marche avant d'ouvrir le produit.",
    "J'ai porté des gants nitrile et une protection des yeux, et protégé le front, la nuque et les oreilles de Sarah.",
    "Mon fer n'affiche pas la température : j'ai compris qu'il faut un fer réglable et affiché pour respecter la notice.",
    "J'ai disposé le matériel dans l'ordre : shampoing clarifiant, peigne, pinces, bol et pinceau, minuteur, sèche-cheveux, fer.",
    "Je fermais la fenêtre l'hiver ; maintenant je prévois une ventilation même quand il fait froid.",
    "J'ai réglé le fer selon la notice pour les cheveux de Sarah, dans la fourchette indiquée par le fabricant.",
    "J'ai nettoyé et désinfecté peignes et pinces, puis vérifié le cordon et les plaques du fer avant de commencer.",
    "J'ai ajouté le risque chimique du lissage dans le document unique du salon, comme vu en formation.",
  ],
  // 4 — Préparation de la chevelure (Sarah)
  [
    "Pour Sarah, j'ai fait un shampoing clarifiant en massant sans frotter, puis j'ai séché selon la notice avant de séparer en quatre zones.",
    "J'ai fait des sections fines et régulières en partant de la nuque ; c'était plus long mais l'application était plus facile.",
    "Je mettais de l'après-shampoing avant le produit ; j'ai compris que ça peut gêner la pénétration.",
    "J'ai testé une mèche à la nuque : pas de casse, résultat correct, donc j'ai continué sur toute la tête.",
    "J'ai bien démêlé avant de séparer et j'ai fixé chaque zone avec des pinces.",
    "Le test de tolérance prévu par la notice a été fait avant ; je l'ai noté sur la fiche de Sarah.",
    "J'ai fait deux shampoings clarifiants, comme le prévoit la notice de ce produit.",
    "Sur tête malléable, mes sections n'étaient pas régulières ; sur le modèle, j'ai pris le temps de les refaire.",
  ],
  // 5 — Application et temps de pose
  [
    "J'ai appliqué le produit mèche par mèche au pinceau, en laissant quelques millimètres sans produit près du cuir chevelu de Sarah.",
    "J'ai expliqué à ma voisine qu'au ras des racines, le produit irrite et qu'au fer il dégage plus de vapeurs.",
    "J'ai retiré l'excédent au peigne pour que rien ne coule sur le front ou la nuque.",
    "J'ai lancé le minuteur à la fin de l'application et respecté le temps de la notice, sans rajouter dix minutes.",
    "Je mettais trop de produit ; maintenant je dose juste ce qu'il faut pour couvrir la mèche.",
    "J'ai suivi l'ordre des sections et vérifié qu'aucune mèche n'était oubliée.",
    "J'ai mis moins de produit sur les pointes abîmées de Sarah, comme le prévoit la notice.",
    "J'ai gardé mes gants nitrile du début à la fin et protégé la peau de Sarah.",
  ],
  // 6 — Séchage et fer (Lina)
  [
    "Pour Lina, j'ai séché complètement à température modérée, puis réglé le fer plus bas que pour des cheveux épais, dans la fourchette de la notice.",
    "J'ai passé le fer sur de fines mèches, de la racine vers les pointes, avec le nombre de passages indiqué.",
    "Je passais le fer sur cheveux encore humides ; j'ai compris que ça fait de la vapeur et abîme le cheveu.",
    "Avec les mèches décolorées de Lina, je ne me suis pas attardé{e} sur les pointes.",
    "Lina a eu les yeux qui piquaient ; j'ai fait une pause et vérifié l'aspiration avant de reprendre.",
    "Pour le passage du fer, j'ai travaillé de la nuque vers le haut en gardant une tension régulière.",
    "J'ai contrôlé l'affichage du fer pendant toute la prestation de Lina.",
    "J'ai installé Lina le visage éloigné des vapeurs, ventilation en marche.",
  ],
  // 7 — Rinçage et contrôle
  [
    "Pour Sarah, j'ai suivi la notice : rinçage à l'eau tiède sans shampoing, masque avec son temps de pose, puis mise en forme.",
    "J'ai appris qu'un autre produit peut prévoir un délai avant le premier shampoing ; je ne mélange plus les protocoles.",
    "Mon contrôle : lissé, brillance, souplesse, pas de casse, cuir chevelu sans rougeur ; j'ai montré le résultat au miroir.",
    "J'ai repéré une mèche oubliée derrière l'oreille et je l'ai reprise.",
    "La prestation a duré plus longtemps que prévu ; j'ai appris à annoncer la durée avant de commencer.",
    "J'ai fait la mise en forme finale à température modérée, comme l'indique la notice.",
    "Du shampoing au contrôle final, j'ai chronométré chaque étape pour mieux gérer mon temps la prochaine fois.",
    "J'ai noté le résultat et la durée sur la fiche de Sarah.",
  ],
  // 8 — Conseils et traçabilité
  [
    "J'ai remis à Sarah une fiche conseils : délai avant le premier shampoing, pas d'élastique serré, shampoing doux recommandé par le fabricant.",
    "Sur sa fiche, j'ai noté le produit, la référence, le numéro de lot, la température du fer et le temps de pose.",
    "Je ne notais jamais le lot ; maintenant je sais que c'est indispensable en cas de réaction.",
    "J'ai proposé un appel de contrôle quelques jours après et un prochain lissage selon la tenue annoncée.",
    "J'ai listé les gestes à éviter : pinces, barrettes, shampoings clarifiants répétés.",
    "J'ai vérifié que Sarah avait compris en lui demandant de me redire les consignes.",
    "Ma fiche cliente est protégée par un mot de passe, avec une durée de conservation définie.",
    "J'ai laissé mes coordonnées pour que Sarah puisse me poser ses questions.",
  ],
  // 9 — Incident
  [
    "Pour Awa, j'ai arrêté le fer, aéré, éloigné sa tête des vapeurs et rincé ses yeux à l'eau claire ; si la gêne continue, elle consulte un médecin.",
    "Au téléphone, j'ai conseillé à Lina de rincer, de ne pas gratter, de ne rien appliquer d'autre et de consulter rapidement.",
    "J'ai rempli une fiche d'incident avec l'heure, les symptômes décrits et le numéro de lot, et j'ai mis le flacon de côté.",
    "Je ne savais pas qu'on pouvait déclarer un effet indésirable grave à l'ANSM ; je l'ai noté dans mon protocole.",
    "J'ai rassuré Awa sans minimiser et sans poser de diagnostic.",
    "J'ai informé la personne responsable du produit après l'incident de Lina.",
    "Si Awa avait eu du mal à respirer, j'aurais appelé le 15.",
    "Après ces incidents, j'ai revu la ventilation de mon poste et la température de mon fer.",
  ],
];

const BILANS_PERSONNELS = [
  "Cette mise en situation m'a appris à justifier chaque choix par la sécurité de la cliente.",
  "Le plus difficile a été de tenir le temps ; je vais m'entraîner encore sur tête malléable.",
  "J'ai comparé mon travail avec celui d'une autre personne du groupe, ce qui m'a fait corriger un oubli.",
  "Je vais appliquer cette méthode dès mes prochaines clientes.",
  "La correction de la formatrice m'a permis de repérer une erreur que je faisais sans le savoir.",
  "J'avais des doutes sur ce point en arrivant, je me sens maintenant capable de l'expliquer.",
  "Je me suis appuyé{e} sur la fiche technique remise en formation.",
  "Je n'ai pas eu le temps de tout détailler, mais l'essentiel est là.",
  "J'ai posé une question à la formatrice pendant la pratique, ce qui m'a évité une erreur.",
  "Je vais relire la notice de mes produits en rentrant.",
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
  if (/incident/i.test(t)) return 9;
  if (/conseil|tra[çc]abilit|suivi/i.test(t)) return 8;
  if (/rin[çc]age|masque|finition/i.test(t)) return 7;
  if (/\bfer\b|s[ée]ch/i.test(t)) return 6;
  if (/appli|temps de pose/i.test(t)) return 5;
  if (/shampoing|s[ée]paration/i.test(t)) return 4;
  if (/poste/i.test(t)) return 3;
  if (/produit|conforme/i.test(t)) return 2;
  if (/contre-indication/i.test(t)) return 1;
  if (/accueil|diagnostic/i.test(t)) return 0;
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickLIS13ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isLIS13Formation(intitule, code)) return null;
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
  "CAP Métiers de la coiffure",
  "BP Coiffure",
  "Aucun diplôme dans la coiffure : reconversion après un emploi dans le commerce",
  "CAP Esthétique, cosmétique, parfumerie",
  "Baccalauréat professionnel Métiers de la coiffure",
  "BM Coiffure",
  "CAP Métiers de la coiffure, puis plusieurs années d'expérience en salon",
  "Aucun diplôme : pratique de la coiffure à domicile depuis deux ans",
  "Baccalauréat général, sans diplôme dans la coiffure",
  "BP Coiffure, puis gérance d'un salon",
  "BTS Métiers de l'esthétique, de la cosmétique et de la parfumerie",
  "CAP Métiers de la coiffure obtenu récemment",
  "Aucun diplôme dans la coiffure : expérience en coiffure afro et tresses",
  "Titre professionnel dans le secteur du commerce, projet de reconversion dans la beauté",
  "Brevet des collèges, expérience en salon comme assistant{e}",
  "CAP Métiers de la coiffure, puis activité de coiffeu{/se} indépendant{e}",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir les fiches techniques à l'avance.",
  "Non, aucune situation de handicap déclarée. Un tabouret réglable me convient pour la pratique.",
  "Non. Je porte des lunettes, ce qui ne pose pas de difficulté.",
  "Non, pas de handicap. J'apprécie les pauses régulières pendant les journées de pratique.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter la référente handicap à tout moment.",
  "Non. Je lis plus lentement : j'apprécie de disposer des supports à la fin de chaque journée.",
  "Non, aucune situation de handicap. Je préfère pratiquer rapidement sur modèle.",
  "Non. Je préfère avoir les fiches techniques imprimées pour les annoter.",
  "Non, pas de besoin particulier. La référente handicap m'a été présentée lors de l'entretien téléphonique.",
  "Non. Aucune situation de handicap ; je signalerai à la formatrice toute difficulté éventuelle.",
];

const BESOINS_DISPOS = [
  "Je suis disponible pour les 2 journées de 6 h 30 en présentiel, à Ris-Orangis.",
  "J'ai bloqué les 2 journées de formation en salle et je prévois un modèle pour la pratique.",
  "Je suis disponible pour les 2 journées, de 9h00 à 16h30, sur place à Ris-Orangis.",
  "Je peux suivre les 2 journées en présentiel sans contrainte particulière.",
  "Je suis disponible pour les 2 journées ; j'ai décalé mes rendez-vous clientes.",
  "Disponibilité complète pour les 2 journées en salle. J'ai bien reçu la convocation.",
  "Pour les 2 journées, je suis disponible ; j'ai organisé la garde de mes enfants.",
  "Je suis disponible pour les 2 journées et je préviendrai l'organisme en cas d'imprévu.",
  "Je suivrai les 2 journées en présentiel et je m'entraînerai sur tête malléable le soir.",
  "Aucune contrainte pour les 2 journées de formation : j'ai posé des congés.",
];

const BESOINS_BUDGET = [
  "Financement personnel : je règle moi-même les 1 229 €, en plusieurs fois.",
  "Financement personnel (1 229 €), prévu dans le budget de lancement de mon activité.",
  "Prise en charge par mon employeur : 1 229 €.",
  "Financement personnel : 1 229 €, après le délai de rétractation.",
  "Demande de prise en charge en cours auprès du fonds de formation dont je relève ; à défaut, financement personnel (1 229 €).",
  "Financement par le salon qui m'emploie (1 229 €).",
];

/** Réponses d'évaluation des besoins propres à la formation « Réaliser un lissage brésilien », différentes pour chaque stagiaire. */
export function getLIS13EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = lis13Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilLIS13(idx, s.nom, s.prenom);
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
