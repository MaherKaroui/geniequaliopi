// ---------------------------------------------------------------------------
// « TP Enseignant de la conduite et de la sécurité routière (ECSR) » — questions ouvertes de
// positionnement et réponses HUMANISÉES de l'apprenti (100 % statique).
// Chaque réponse est écrite comme l'apprenti l'aurait rédigée : une phrase sur ce qu'il sait ou a
// vécu (A, qui porte le score) suivie d'une phrase sur ce qui lui manque ou ce qu'il compte faire (B).
// 5 × 4 = 20 combinaisons par question : 20 apprentis consécutifs d'une session n'ont jamais la
// même réponse à la même question, et le décalage change d'une question à l'autre.
// La civilité pilote les accords ({e} → e au féminin).
// ---------------------------------------------------------------------------

const normalize = (s: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** TP ECSR (hors VTC) : intitulé ou code RNCP35329 / RNCP41862. */
export function isECSRPositionnement(intitule?: string, code?: string): boolean {
  if (/35329|41862/.test(code || "") || /35329|41862/.test(intitule || "")) return true;
  const t = normalize(intitule || "");
  return /\becsr\b|enseignant de la conduite|moniteur auto-?ecole/.test(t);
}

function isFeminin(civilite?: string, prenom?: string): boolean {
  const c = (civilite || "").toLowerCase();
  if (c.startsWith("mme") || c.startsWith("madame") || c.startsWith("mlle")) return true;
  if (c.startsWith("m.") || c === "m" || c.startsWith("monsieur")) return false;
  const p = (prenom || "").trim().toLowerCase();
  return p.endsWith("a") || p.endsWith("e");
}

const accorder = (txt: string, fem: boolean) => txt.replace(/\{e\}/g, fem ? "e" : "");

/** Empreinte nom + prénom, utilisée quand le rang dans la session est inconnu. */
function seed(nom?: string, prenom?: string): number {
  const src = normalize(nom || "") + "|" + normalize(prenom || "");
  let h = 2166136261;
  for (let i = 0; i < src.length; i++) { h ^= src.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h) % 9973;
}

/** Permutation de 0..19 : pas premier avec 20, décalage propre à chaque question. */
const PAS = [3, 7, 9, 11, 13, 17, 19, 1, 21, 23];
const rang20 = (idx: number, q: number) => (((idx * PAS[q % PAS.length]) + q * 7) % 20 + 20) % 20;

type Partie = [string, number];
interface QuestionECSR { question: string; reponseAttendue: string; a: Partie[]; b: string[] }

// ---------------------------------------------------------------------------
// DÉBUT de formation : l'apprenti a un bac+2 et le permis B, mais n'a jamais enseigné.
// ---------------------------------------------------------------------------
const DEBUT: QuestionECSR[] = [
  {
    question: "Présentez votre parcours et expliquez pourquoi vous voulez devenir enseignant de la conduite.",
    reponseAttendue: "Je présente mon diplôme, mon expérience et ce qui me motive pour le métier.",
    a: [
      ["Après mon BTS, j'ai travaillé quatre ans dans la vente ; j'ai toujours aimé expliquer et accompagner les gens.", 0.5],
      ["J'ai fait une licence puis de l'animation auprès des jeunes ; transmettre, c'est ce qui me plaît le plus.", 0.5],
      ["J'ai le permis depuis longtemps et j'ai accompagné mon petit frère en conduite accompagnée, ça m'a donné envie.", 0.5],
      ["Je travaillais dans la logistique et je conduisais beaucoup ; je cherchais un métier plus humain.", 0.5],
      ["Mon moniteur m'avait marqué{e} quand j'ai passé le permis, je voudrais faire la même chose pour d'autres.", 0.5],
    ],
    b: [
      "Je sais que c'est un métier qui recrute et l'auto-école qui m'embauche a besoin de quelqu'un.",
      "Je n'ai jamais enseigné pour de vrai, c'est ce que je viens apprendre ici.",
      "J'ai un peu peur de la partie pédagogique, mais je suis motivé{e}.",
      "Mon objectif est d'avoir le titre et l'autorisation d'enseigner d'ici un an.",
    ],
  },
  {
    question: "Que savez-vous du REMC et de l'organisation de la formation au permis B ?",
    reponseAttendue: "REMC : référentiel pour l'éducation à une mobilité citoyenne, 4 compétences, livret d'apprentissage, évaluation de départ, ETG puis épreuve pratique.",
    a: [
      ["J'ai entendu parler du REMC mais je ne saurais pas dire ce qu'il y a dedans.", 0],
      ["Je sais qu'il y a une évaluation de départ, ensuite le code, puis les heures de conduite et l'examen.", 0.5],
      ["Le REMC, je crois que c'est le programme officiel, avec plusieurs compétences à valider dans un livret.", 0.5],
      ["Pour le permis il faut le code (l'ETG) puis la pratique, il faut au moins 20 heures de conduite.", 0.5],
      ["Je ne connais pas le terme REMC, je connais juste le déroulé que j'ai vécu comme élève.", 0],
    ],
    b: [
      "Je ne sais pas encore comment l'enseignant remplit le livret.",
      "Je ne connais pas les quatre compétences en détail.",
      "Je ne sais pas comment on décide qu'un élève est prêt pour l'examen.",
      "Il faudra que je le lise vraiment, je n'ai jamais eu le document en main.",
    ],
  },
  {
    question: "Comment prépareriez-vous la première leçon de conduite d'un élève débutant ?",
    reponseAttendue: "Accueil, évaluation de départ, objectifs simples (installation, commandes, démarrer et s'arrêter) sur un lieu calme, double commande, bilan avec l'élève.",
    a: [
      ["Je commencerais sur un parking pour l'installation au poste et les commandes, sans circulation.", 0.5],
      ["Je lui expliquerais d'abord le tableau de bord et les réglages, après on roulerait doucement.", 0.5],
      ["Je pense qu'il faut le mettre en confiance, parler un peu avant de démarrer.", 0.5],
      ["Je ne sais pas trop, je le ferais conduire un peu pour voir son niveau.", 0],
      ["Je préparerais un petit déroulé : installation, démarrer, s'arrêter, puis un bilan à la fin.", 0.5],
    ],
    b: [
      "Je ne sais pas encore combien de temps passer sur chaque étape.",
      "Je ne sais pas encore bien utiliser la double commande.",
      "Je ne sais pas comment noter ce qui a été vu.",
      "Je pense que j'irais trop vite au début.",
    ],
  },
  {
    question: "Comment animeriez-vous une séance collective de code de la route ?",
    reponseAttendue: "Thème et objectif annoncés, supports (vidéo, séries), questions aux élèves, corrections expliquées, participation de tous, synthèse.",
    a: [
      ["Je passerais une série de questions et je corrigerais avec eux en expliquant chaque réponse.", 0.5],
      ["Je ferais un thème par séance, par exemple les priorités, avec des exemples au tableau.", 0.5],
      ["Je laisserais les élèves répondre sur le boîtier et je reviendrais sur les erreurs.", 0.5],
      ["Je n'ai jamais parlé devant un groupe, je ne sais pas trop comment je m'y prendrais.", 0],
      ["Je pense qu'il faut faire participer les élèves au lieu de parler tout seul.", 0.5],
    ],
    b: [
      "Mon souci, c'est de gérer les élèves qui ne suivent pas.",
      "Je ne sais pas encore comment préparer un vrai déroulé de séance.",
      "J'ai besoin de revoir moi-même certaines règles avant de les expliquer.",
      "Je ne sais pas utiliser les outils en salle de l'auto-école.",
    ],
  },
  {
    question: "Comment sauriez-vous qu'un élève progresse en conduite ?",
    reponseAttendue: "Objectifs observables, grille ou livret, évaluation formative à chaque leçon, autoévaluation de l'élève, bilan régulier.",
    a: [
      ["S'il fait moins d'erreurs d'une leçon à l'autre et qu'on intervient moins sur la double commande.", 0.5],
      ["Je regarderais le livret pour voir les compétences validées.", 0.5],
      ["Je lui demanderais comment il se sent, s'il se trouve plus à l'aise.", 0.5],
      ["Quand il arrive à conduire seul sans qu'on lui dise quoi faire.", 0.5],
      ["Je ne sais pas vraiment, je me fierais à mon impression.", 0],
    ],
    b: [
      "Je ne connais pas encore les grilles d'évaluation utilisées en auto-école.",
      "Je ne saurais pas encore dire précisément ce qui manque à l'élève.",
      "Je ne sais pas faire la différence entre l'évaluation pendant la formation et celle de la fin.",
      "J'aimerais apprendre à faire un vrai bilan avec l'élève.",
    ],
  },
  {
    question: "Que savez-vous de l'apprentissage anticipé de la conduite (AAC) et de la conduite supervisée ?",
    reponseAttendue: "AAC dès 15 ans après la formation initiale, 3 000 km minimum, rendez-vous pédagogiques, rôle de l'accompagnateur ; conduite supervisée à partir de 18 ans, sans kilométrage minimum.",
    a: [
      ["L'AAC c'est la conduite accompagnée, dès 15 ans, avec un parent après les premières heures en auto-école.", 0.5],
      ["Je sais qu'il faut faire au moins 3 000 km avec l'accompagnateur.", 0.5],
      ["J'ai fait la conduite accompagnée moi-même, il y avait des rendez-vous avec le moniteur.", 0.5],
      ["Je confonds un peu les deux, je crois que la supervisée c'est pour les adultes.", 0],
      ["Je sais que la période probatoire est plus courte après l'AAC, deux ans au lieu de trois.", 0.5],
    ],
    b: [
      "Je ne sais pas ce que l'enseignant doit dire à l'accompagnateur.",
      "Je ne connais pas le contenu des rendez-vous pédagogiques.",
      "Je ne sais pas qui peut être accompagnateur.",
      "Je ne connais pas les démarches à faire avec l'assurance.",
    ],
  },
  {
    question: "Selon vous, quels sont les principaux facteurs d'accidents de la route ?",
    reponseAttendue: "Vitesse, alcool et stupéfiants, distracteurs (téléphone), fatigue, non-respect des priorités ; usagers vulnérables ; analyse de l'environnement.",
    a: [
      ["La vitesse et l'alcool surtout, et de plus en plus le téléphone.", 0.5],
      ["La fatigue et l'inattention, je le vois sur l'autoroute.", 0.5],
      ["Je dirais la vitesse, les stupéfiants et le fait de ne pas respecter les priorités.", 0.5],
      ["Les jeunes conducteurs qui manquent d'expérience et prennent des risques.", 0.5],
      ["Je pense que c'est surtout le manque de chance ou les autres conducteurs.", 0],
    ],
    b: [
      "Je ne connais pas les chiffres de la sécurité routière.",
      "Je ne sais pas encore comment en parler aux élèves sans leur faire peur.",
      "Je ne saurais pas expliquer pourquoi les deux-roues sont plus touchés.",
      "J'aimerais comprendre comment on apprend à repérer les dangers.",
    ],
  },
  {
    question: "Un élève stresse beaucoup et a déjà échoué à l'examen pratique : que feriez-vous ?",
    reponseAttendue: "Écoute, analyse des causes de l'échec, objectifs progressifs, mises en situation, techniques de gestion du stress, valorisation des progrès, examen blanc.",
    a: [
      ["Je parlerais avec lui pour comprendre ce qui s'est passé le jour de l'examen.", 0.5],
      ["Je le ferais rouler sur le parcours de l'examen pour qu'il s'habitue.", 0.5],
      ["Je le rassurerais et je lui dirais ce qu'il fait bien, pas seulement ses erreurs.", 0.5],
      ["Je lui conseillerais de reprendre des heures, je ne vois pas trop quoi faire d'autre.", 0],
      ["J'organiserais un examen blanc pour qu'il se mette en condition.", 0.5],
    ],
    b: [
      "Je ne connais pas de technique précise contre le stress.",
      "Je ne sais pas encore repérer ce qui bloque vraiment un élève.",
      "J'ai peur de ne pas trouver les bons mots.",
      "J'aimerais voir comment fait mon tuteur dans ce cas.",
    ],
  },
  {
    question: "Comment prépareriez-vous une action de sensibilisation à la sécurité routière, par exemple dans un lycée ou une entreprise ?",
    reponseAttendue: "Analyse de la demande et du public, objectif, thème (alcool, distracteurs, deux-roues), outils interactifs, déroulé minuté, évaluation de l'action.",
    a: [
      ["Je demanderais d'abord ce que l'établissement attend et à quel public on s'adresse.", 0.5],
      ["Je ferais un quiz et une vidéo sur le téléphone au volant, ça parle aux jeunes.", 0.5],
      ["Je préparerais un petit diaporama avec des chiffres et des cas concrets.", 0.5],
      ["Je n'en ai jamais vu, je ne sais pas comment ça se passe.", 0],
      ["Je pense qu'il faut faire réagir le public, avec des questions ou un simulateur.", 0.5],
    ],
    b: [
      "Je ne sais pas combien de temps doit durer ce type d'action.",
      "Je ne sais pas comment vérifier que le message est passé.",
      "Parler devant beaucoup de monde me stresse un peu.",
      "Je ne sais pas quels outils l'auto-école possède pour ça.",
    ],
  },
  {
    question: "Qu'attendez-vous de votre période en entreprise et de votre maître d'apprentissage ?",
    reponseAttendue: "J'attends de voir des leçons, d'être accompagné et de prendre progressivement des élèves en charge.",
    a: [
      ["J'aimerais d'abord assister à ses leçons et à ses séances de code pour voir comment il fait.", 0.5],
      ["Je voudrais qu'il me laisse prendre des élèves petit à petit, en restant à côté au début.", 0.5],
      ["J'attends des conseils concrets, surtout sur la façon de parler aux élèves.", 0.5],
      ["Je pense m'occuper aussi de l'accueil et du planning pour comprendre le fonctionnement de l'auto-école.", 0.5],
      ["J'espère qu'on fera des points réguliers pour voir où j'en suis.", 0.5],
    ],
    b: [
      "Je veux être prêt{e} pour le passage du titre.",
      "C'est la partie qui me motive le plus.",
      "Je sais qu'au début je ferai surtout de l'observation.",
      "L'équipe a l'air disponible, ça me rassure.",
    ],
  },
];

// ---------------------------------------------------------------------------
// FIN de formation : mêmes thèmes, réponses construites à partir de la pratique.
// ---------------------------------------------------------------------------
const FIN: QuestionECSR[] = [
  {
    question: "Faites le bilan de votre parcours : qu'avez-vous appris au CFA et en entreprise ?",
    reponseAttendue: "Je fais le bilan de ma progression sur les deux CCP et de mes missions en auto-école.",
    a: [
      ["Au début je ne faisais qu'observer ; aujourd'hui je prends seul{e} mes élèves en leçon de conduite et j'anime le code deux fois par semaine.", 1],
      ["J'ai surtout appris à préparer mes séances avec un objectif clair au lieu d'improviser.", 1],
      ["Le plus gros changement, c'est ma façon d'évaluer : je m'appuie sur le livret et je fais un bilan à chaque fin de leçon.", 1],
      ["J'ai pris confiance pour parler devant un groupe, ce qui me bloquait au départ.", 1],
      ["J'ai suivi une dizaine d'élèves jusqu'à l'examen avec mon tuteur, dont plusieurs reçus du premier coup.", 1],
    ],
    b: [
      "Il me reste à être plus à l'aise avec les élèves très anxieux.",
      "Mon dossier professionnel est terminé et relu par mon tuteur.",
      "Je dois encore gagner en rapidité pour remplir les documents administratifs.",
      "Je me sens prêt{e} pour le passage devant le jury.",
    ],
  },
  {
    question: "Expliquez le REMC et la façon dont vous l'utilisez avec vos élèves.",
    reponseAttendue: "Quatre compétences du REMC, livret d'apprentissage, évaluation formative, autoévaluation de l'élève.",
    a: [
      ["Le REMC fixe quatre compétences, de la maîtrise du véhicule à la conduite autonome et responsable ; je les suis dans le livret de chaque élève.", 1],
      ["Je pars de l'évaluation de départ, puis je valide les sous-compétences au fil des leçons avec l'élève.", 1],
      ["À la fin de chaque leçon, je demande à l'élève de s'autoévaluer avant de donner mon avis, comme le prévoit le REMC.", 1],
      ["J'utilise le livret pour fixer l'objectif de la leçon suivante, ça donne un fil à l'élève.", 1],
      ["Je connais les compétences, mais je dois encore relier plus souvent les séances de code au livret.", 0.5],
    ],
    b: [
      "Ça permet aussi de justifier auprès des parents pourquoi l'élève n'est pas encore présenté.",
      "C'est devenu un réflexe en fin de leçon.",
      "Mon tuteur contrôle les livrets une fois par mois.",
      "Les élèves voient mieux où ils en sont.",
    ],
  },
  {
    question: "Décrivez la préparation et le déroulé d'une leçon de conduite que vous avez animée.",
    reponseAttendue: "Objectif, itinéraire adapté, rappel, mise en pratique, intervention graduée, bilan et objectif suivant.",
    a: [
      ["Leçon sur les intersections : rappel en salle avec un schéma, puis un circuit choisi avec des priorités à droite, et un bilan sur le parking.", 1],
      ["Pour une élève qui calait souvent, j'ai fait une séance sur le démarrage en côte, d'abord sur parking puis en ville.", 1],
      ["J'annonce l'objectif au départ, je laisse l'élève faire et je n'utilise la double commande qu'en dernier recours.", 1],
      ["Insertion sur voie rapide : j'ai préparé l'itinéraire, expliqué la règle, fait trois passages puis un bilan.", 1],
      ["Je prépare mes leçons, mais je dépasse encore parfois le temps prévu pour le bilan.", 0.5],
    ],
    b: [
      "Je note tout dans le livret juste après.",
      "L'élève repart avec l'objectif de la leçon suivante.",
      "Mon tuteur a validé ce déroulé lors d'une observation.",
      "J'adapte l'itinéraire selon l'heure et la circulation.",
    ],
  },
  {
    question: "Comment animez-vous une séance collective de code de la route ?",
    reponseAttendue: "Thème, objectif, supports variés, interaction, correction expliquée, synthèse, suivi des résultats.",
    a: [
      ["Je choisis un thème par séance, je l'introduis avec un cas concret, puis on fait une série et on corrige ensemble.", 1],
      ["Je fais expliquer les réponses par les élèves eux-mêmes, ça marche mieux que si je parle seul{e}.", 1],
      ["J'alterne vidéo, questions et petits schémas au tableau pour garder l'attention.", 1],
      ["Je termine toujours par une synthèse de trois points à retenir.", 1],
      ["J'anime correctement, mais j'ai encore du mal avec les groupes de plus de quinze élèves.", 0.5],
    ],
    b: [
      "Je regarde les résultats des séries pour voir les thèmes à reprendre.",
      "Les élèves en difficulté, je les revois à part.",
      "J'en ai animé plus d'une trentaine pendant l'année.",
      "Ma tutrice m'a fait des retours écrits sur deux séances.",
    ],
  },
  {
    question: "Comment évaluez-vous la progression d'un élève et décidez-vous de le présenter à l'examen ?",
    reponseAttendue: "Évaluation formative continue, livret, autoévaluation, bilans, examen blanc, compétences du REMC acquises.",
    a: [
      ["Je m'appuie sur le livret : quand les quatre compétences sont acquises et l'examen blanc réussi, on en parle avec l'élève.", 1],
      ["Je fais un examen blanc dans les conditions réelles, avec la grille de l'inspecteur.", 1],
      ["Je fais la différence entre l'évaluation formative de chaque leçon et l'évaluation finale avant l'examen.", 1],
      ["Je compare ce que l'élève pense de lui et ce que j'observe, puis on décide ensemble.", 1],
      ["Je sais faire le bilan, mais je demande encore l'avis de mon tuteur avant de présenter un élève.", 0.5],
    ],
    b: [
      "Ça évite de présenter des élèves trop tôt.",
      "Les parents des jeunes élèves sont informés du bilan.",
      "J'ai eu un bon taux de réussite sur mes élèves présentés.",
      "Je garde une trace écrite de chaque bilan.",
    ],
  },
  {
    question: "Quel est votre rôle auprès d'un élève en AAC et de son accompagnateur ?",
    reponseAttendue: "Formation initiale, rendez-vous préalable avec l'accompagnateur, rendez-vous pédagogiques, conseils, 3 000 km, sécurité.",
    a: [
      ["Je fais le rendez-vous préalable avec l'accompagnateur pour lui expliquer son rôle et les points de vigilance.", 1],
      ["J'ai animé deux rendez-vous pédagogiques : on fait le point sur les kilomètres et sur les difficultés rencontrées.", 1],
      ["Je donne aux parents des consignes simples : pas de stress dans la voiture, des trajets variés, ne pas tout corriger.", 1],
      ["Je vérifie que l'élève a bien la formation initiale validée avant de partir en AAC.", 1],
      ["Je connais le dispositif, mais je n'ai pas encore eu beaucoup d'élèves en AAC.", 0.5],
    ],
    b: [
      "C'est souvent l'accompagnateur qui a le plus de questions.",
      "Je rappelle les 3 000 km minimum à chaque rendez-vous.",
      "Je note les observations dans le livret de l'élève.",
      "Ça aide les jeunes à arriver plus sereins à l'examen.",
    ],
  },
  {
    question: "Comment travaillez-vous la perception des risques avec vos élèves ?",
    reponseAttendue: "Analyse de l'environnement, conduite commentée, anticipation, usagers vulnérables, facteurs de risque (vitesse, alcool, distracteurs).",
    a: [
      ["J'utilise beaucoup la conduite commentée : l'élève dit à voix haute ce qu'il voit et ce qu'il prévoit.", 1],
      ["Je fais repérer les usagers vulnérables, piétons et deux-roues, avant chaque intersection.", 1],
      ["En salle, je montre des vidéos de situations à risque et on discute de ce qu'il fallait anticiper.", 1],
      ["J'insiste sur la vitesse adaptée et les distances de sécurité, je fais calculer la distance d'arrêt.", 1],
      ["Je le fais, mais je dois encore trouver comment aborder l'alcool sans faire la morale.", 0.5],
    ],
    b: [
      "Les élèves anticipent beaucoup mieux après quelques séances.",
      "Je relie toujours ça aux chiffres de la sécurité routière.",
      "C'est la partie qui manque le plus aux élèves au début.",
      "Je le travaille aussi en séance collective.",
    ],
  },
  {
    question: "Comment avez-vous accompagné un élève en difficulté ou très stressé ?",
    reponseAttendue: "Écoute, recherche des causes, objectifs progressifs, valorisation, adaptation des parcours, gestion du stress, examen blanc.",
    a: [
      ["Une élève avait échoué deux fois : on a repris le parcours de l'examen par petites étapes et elle a été reçue au troisième passage.", 1],
      ["J'ai d'abord écouté l'élève pour comprendre ce qui le bloquait, puis j'ai fixé des objectifs plus petits.", 1],
      ["J'ai utilisé la respiration avant de démarrer et j'ai valorisé chaque progrès.", 1],
      ["J'ai organisé deux examens blancs avec un autre enseignant pour qu'il s'habitue à quelqu'un d'inconnu.", 1],
      ["J'ai essayé plusieurs choses, mais j'ai dû demander de l'aide à mon tuteur pour un élève très anxieux.", 0.5],
    ],
    b: [
      "Je fais attention à ne pas surcharger la leçon.",
      "On a adapté le nombre d'heures avec la famille.",
      "Ça m'a appris à être patient{e}.",
      "J'en parle maintenant facilement avec les élèves dès le début.",
    ],
  },
  {
    question: "Présentez une action de sensibilisation à la sécurité routière que vous avez préparée et animée.",
    reponseAttendue: "Analyse de la demande, public, objectif, déroulé, outils interactifs, animation, évaluation et bilan.",
    a: [
      ["Dans un lycée, une séance d'une heure sur les distracteurs : quiz, vidéo, puis débat ; on a fini par un questionnaire.", 1],
      ["Pour une entreprise de livraison, j'ai préparé une séance sur la fatigue et la vitesse après un entretien avec le responsable.", 1],
      ["J'ai animé un atelier sur l'alcool avec des lunettes de simulation pour des apprentis d'un autre CFA.", 1],
      ["J'ai construit le déroulé minute par minute et j'ai fait évaluer l'action par le public à la fin.", 1],
      ["J'ai préparé et animé une action avec mon tuteur ; je ne l'ai pas encore fait seul{e}.", 0.5],
    ],
    b: [
      "Le bilan a été envoyé au demandeur.",
      "Les retours du questionnaire étaient bons.",
      "C'est cette action que je présente dans mon dossier professionnel.",
      "J'ai appris à adapter le vocabulaire au public.",
    ],
  },
  {
    question: "Quelles sont vos perspectives après l'obtention du titre ?",
    reponseAttendue: "Je présente mon projet après le titre : poste, autorisation d'enseigner, spécialisation.",
    a: [
      ["Mon auto-école souhaite me garder en CDI dès que j'aurai l'autorisation d'enseigner.", 1],
      ["Je veux rester dans l'auto-école quelques années, puis passer une mention deux-roues.", 1],
      ["Je voudrais développer les actions de sensibilisation en entreprise, ça m'a beaucoup plu.", 1],
      ["J'aimerais à terme passer le titre de formateur pour former d'autres enseignants.", 1],
      ["Je vais d'abord chercher un poste près de chez moi, je n'ai pas encore décidé où.", 0.5],
    ],
    b: [
      "Je ferai la demande d'autorisation à la préfecture dès les résultats.",
      "Mon tuteur m'encourage dans ce sens.",
      "Le secteur recrute, je ne suis pas inquiet{e}.",
      "Je continuerai à me tenir au courant des évolutions réglementaires.",
    ],
  },
];

export const ECSR_QUESTIONS_OUVERTES = {
  debut: DEBUT.map(({ question, reponseAttendue }) => ({ question, reponseAttendue })),
  fin: FIN.map(({ question, reponseAttendue }) => ({ question, reponseAttendue })),
};

/** Copie de l'apprenti : une réponse par question, différente pour chaque apprenti de la session. */
export function getECSRAutoAnswers(
  nom: string | undefined,
  prenom: string | undefined,
  civilite: string | undefined,
  isDebut: boolean,
  nbQuestions = 10,
  idx?: number,
): { reponses: string[]; scores: number[] } {
  const base = typeof idx === "number" && idx >= 0 ? idx : seed(nom, prenom);
  const fem = isFeminin(civilite, prenom);
  const bank = isDebut ? DEBUT : FIN;
  const reponses: string[] = [];
  const scores: number[] = [];
  for (let q = 0; q < nbQuestions; q++) {
    const item = bank[q % bank.length];
    const r = rang20(base, q + (isDebut ? 0 : 3));
    const [texte, score] = item.a[r % item.a.length];
    reponses.push(accorder(`${texte} ${item.b[Math.floor(r / item.a.length) % item.b.length]}`, fem));
    scores.push(score);
  }
  return { reponses, scores };
}
