/**
 * Preset complet « Communiquer en français dans les secteurs du social et du médico-social (niveau B1) (RS6674) »
 * — action de formation (AF) de 21 heures, 3 jours de 7 h, 100 % à distance en classe virtuelle
 * (Google Meet / Zoom) avec plateforme e-learning, 8 participants au plus, 2 000 € par stagiaire.
 * Préparation à la certification du Répertoire spécifique RS6674 (certificateur MYCENES CONSEIL,
 * enregistrée le 27/06/2024 ; fiche arrivée à échéance, dernière délivrance possible le 27/12/2027) :
 * C1 compréhension écrite (E1), C2 expression écrite (E2) et champ lexical / grammaire (E3),
 * C3 compréhension orale (E4), C4 expression orale (E5).
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - 5 modules (un chapitre de support par module, dossier `fle6674/`) ; fil rouge FICTIF : la Résidence
 *    « Les Glycines » (EHPAD fictif à Montreuil), le service d'aide à domicile fictif « Domicile Services Est »,
 *    Amina (AES), Joseph (aide à domicile), Mme Lefèvre, M. Benali et sa fille, Mme Royer, M. Garnier, Mme Colin
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : analyse des besoins, 10 mises en situation corrigées (grille + points) et 5 QCM de
 *    10 questions (un par module : C1, C2 écrit, C2 lexique et grammaire, C3, C4), présentés EN ALTERNANCE
 *    (mise en situation, QCM, mise en situation, QCM…) : les évaluations d'un stagiaire ne sont jamais
 *    uniquement des QCM ni uniquement des exercices
 *  - Pack évaluation : QCM de positionnement de début (A2 / B1, corrigé expliqué), QCM de fin, cas pratique
 *    intermédiaire (fin du jour 2), évaluation finale (jour 3) en 4 parties avec grille : compréhension
 *    écrite, expression écrite, compréhension orale, expression orale
 *  - Pack veille (réglementaire / métier / pédagogique et technologique), textes réels uniquement
 * Les réponses propres à chaque stagiaire sont dans `fle6674Humanized.ts`.
 */
import type { FormationInfo } from "@/types/qualiopi";
import type { AIContentPack, AIContentExercise } from "./aiContentPack";
import type { AIEvalPack, AIQCMQuestion } from "./aiEvalPack";
import type { AIVeillePack } from "./aiVeillePack";
import { setCachedContentPack } from "./aiContentPack";
import { setCachedPack as setCachedEvalPack } from "./aiEvalPack";
import { setCachedVeillePack } from "./aiVeillePack";

export const FLE6674_INTITULE =
  "Communiquer en français dans les secteurs du social et du médico-social (niveau B1) (RS6674)";

// ---------------------------------------------------------------------------
// Formation
// ---------------------------------------------------------------------------
export const FORMATION_FLE6674: FormationInfo = {
  intitule: FLE6674_INTITULE,
  codeRNCP: "RS6674",
  objectifs:
    "Action de formation de 21 heures, 100 % à distance, préparant à la certification « Communiquer en français dans les secteurs du social et du médico-social (niveau B1) » (Répertoire spécifique RS6674, certificateur MYCENES CONSEIL). Objectif général : communiquer à l'oral et à l'écrit en français, au niveau B1 du Cadre européen commun de référence pour les langues (utilisateur indépendant), dans les situations professionnelles du social et du médico-social : lire les documents de travail, écrire des transmissions et des messages, comprendre les échanges en direct, au téléphone et en visio, parler avec les usagers, les familles et l'équipe.\nÀ l'issue de la formation, le bénéficiaire sera capable de :\n- C1 — Lire les documents du secteur (planning, fiche de liaison, protocole, consignes, transmissions) et y trouver l'information utile, en s'appuyant sur le vocabulaire professionnel, les abréviations et les syntaxes raccourcies.\n- C2 — Écrire des transmissions, des comptes rendus et des messages professionnels, planifier ou gérer un rendez-vous et retranscrire une information à caractère social, avec le vocabulaire et la grammaire du secteur.\n- C2 — Utiliser la grammaire et le lexique du quotidien professionnel : temps, pronoms, accords, prépositions, mots de liaison, expressions téléphoniques et empathiques ; vocabulaire du corps, de la santé et de la vie quotidienne.\n- C3 — Comprendre à l'oral, en direct, au téléphone et en visio, en s'adaptant aux niveaux de langage, aux vitesses d'élocution et aux accents, et utiliser les informations comprises.\n- C4 — Parler au travail : poser des questions et obtenir des renseignements, répondre, expliquer, rendre compte, argumenter pour convaincre, de façon claire et respectueuse.",
  prerequis:
    "Exercer ou souhaiter exercer un métier du social ou du médico-social. Niveau A2 du CECRL en français (test de positionnement linguistique à l'entrée). Disposer d'un ordinateur ou d'une tablette avec connexion Internet, micro et caméra ; savoir rejoindre une visioconférence (une prise en main est proposée avant la première journée).",
  duree: "21 heures (3 jours de 7 h)",
  dureeSaisiePrioritaire: true,
  modalites: "distanciel",
  tarif: "2 000,00 €",
  programme:
    "Formation 100 % à distance en classe virtuelle (Google Meet / Zoom), animée en direct par la formatrice, de 9h00 à 12h30 et de 13h30 à 17h00, complétée par la plateforme e-learning de l'organisme ; groupe de 8 participants au plus. Fil rouge : la Résidence « Les Glycines », EHPAD de Montreuil, et le service d'aide à domicile « Domicile Services Est » (lieux et personnages fictifs).\nJOUR 1 (7 h)\nModule 1 — Lire les documents du secteur (C1, 4 h) : 9h00 – 12h30 et 13h30 – 14h00 ; accueil, présentation de la formation, de la certification RS6674 et de ses 5 épreuves, QCM de positionnement A2 / B1 et questions ouvertes ; stratégies de lecture ; planning d'intervention, fiche de tâches, fiche et cahier de liaison, transmissions, protocoles (hygiène des mains, prévention des chutes et des fausses routes), consignes et prescriptions (lire sans interpréter, alerter) ; abréviations, sigles et syntaxes raccourcies ; repérer l'information utile.\nModule 2 — Écrire au travail (C2, 1re partie, 3 h) : 14h00 – 17h00 ; règles de l'écrit professionnel (faits, objectivité, discrétion, secret professionnel) ; transmission écrite ciblée (données, actions, résultats) ; cahier de liaison à domicile.\nJOUR 2 (7 h)\nModule 2 — Écrire au travail (C2, suite, 1 h) : 9h00 – 10h00 ; compte rendu d'intervention, fiche d'événement indésirable, courriel et SMS professionnels ; planifier ou gérer un rendez-vous (80 mots) ; retranscrire une information à caractère social (200 mots).\nModule 3 — Grammaire et lexique utiles au quotidien professionnel (C2, 4 h) : 10h00 – 12h30 et 13h30 – 15h00 ; temps du récit et du compte rendu (présent, passé composé, imparfait, futur), pronoms, accords, prépositions, comparatifs, verbes modaux, conditionnel de politesse, gérondif, voix passive ; mots du corps, de la santé, des soins, des repas, de la mobilité et de la vie quotidienne ; sigles institutionnels ; expressions téléphoniques et empathiques, mots de liaison.\nModule 4 — Comprendre à l'oral (C3, 1re partie, 2 h) : 15h00 – 17h00 ; stratégies d'écoute et prise de notes ; transmissions orales à la relève ; consignes de l'infirmière ; cas pratique intermédiaire (16h00 – 17h00), corrigé en groupe.\nJOUR 3 (7 h)\nModule 4 — Comprendre à l'oral (C3, suite, 2 h) : 9h00 – 11h00 ; téléphone et visio, réunion d'équipe ; comprendre l'usager (douleur, émotions) ; niveaux de langage, vitesses d'élocution et accents.\nModule 5 — Parler au travail (C4, 5 h) : 11h00 – 12h30 et 13h30 – 17h00 ; se présenter, accueillir, poser des questions et obtenir des renseignements, expliquer, rendre compte, téléphoner à une famille, signaler une situation, mener un entretien avec un usager, argumenter pour convaincre ; entraînement aux 5 épreuves de la certification (E1 à E5) ; évaluation finale (15h30 – 17h00) : compréhension et expression orales et écrites, grille d'évaluation ; test de fin, questionnaire de satisfaction à chaud et bilan.",
  methodesEvaluation:
    "1. Positionnement à l'entrée : QCM de positionnement de 10 questions (niveaux A2 et B1, corrigé expliqué), comparé au test de fin pour mesurer la progression, et 10 questions ouvertes.\n2. En cours de formation, en alternance : 10 mises en situation professionnelles corrigées avec grille et barème (lecture d'un planning et d'un protocole, transmission ciblée, cahier de liaison, message de rendez-vous, compréhension d'une relève et d'un appel, appel à une famille, signalement, entretien avec un usager) et 5 QCM corrigés de 10 questions (compréhension écrite, expression écrite, lexique et grammaire, compréhension orale, expression orale) ; cas pratique intermédiaire en fin de jour 2.\n3. Évaluation finale au jour 3 : compréhension écrite, expression écrite, compréhension orale et expression orale, notée avec une grille sur 100 points (acquis / en cours d'acquisition / non acquis) ; test de fin (QCM de 10 questions).\n4. Certification RS6674 (MYCENES CONSEIL), passée auprès du certificateur selon son règlement : 5 épreuves — E1 compréhension écrite, E2 expression écrite, E3 champ lexical et grammaire, E4 compréhension orale, E5 expression orale. Fiche RS6674 arrivée à échéance : dernière délivrance possible le 27/12/2027.\n5. Questionnaire de satisfaction à chaud et à froid ; attestation de fin de formation et certificat de réalisation.",
  moyensPedagogiques:
    "Classe virtuelle (Google Meet / Zoom) animée en direct par la formatrice, avec partage d'écran, tableau blanc, salles de sous-groupes et conversation écrite ; plateforme e-learning de l'organisme (leçons, quiz, glossaire du secteur, enregistrements audio, outils de langue) ; support de cours en 5 chapitres (un par module) avec vocabulaire, grammaire en contexte, quiz et cas pratiques corrigés ; documents de travail fictifs du secteur (plannings, transmissions, protocoles, cahier de liaison) ; jeux de rôle et simulations d'appels ; ressources publiques gratuites (TV5Monde Apprendre le français, RFI Savoirs, CNSA, Légifrance). Assistance pédagogique et technique par mail et par téléphone pendant toute la formation.",
  publicVise:
    "Professionnels étrangers, en poste ou futurs, du social et du médico-social dont le français n'est pas la langue maternelle : aides à domicile, auxiliaires et assistants de vie, aides-soignants, accompagnants éducatifs et sociaux, agents de service, gardes d'enfants, secrétaires médicaux et médico-sociaux, assistants médico-administratifs. Accessibilité : formation ouverte aux personnes en situation de handicap ; le référent handicap étudie avec chaque participant les adaptations utiles (supports, rythme, outils de la classe virtuelle, modalités d'évaluation).",
  delaiAcces: "14 jours après validation de la préinscription et réception du dossier complet",
  dateDebut: "2027-02-08",
  dateFin: "2027-02-10",
  lieu: "Google Meet / Zoom",
  nombreParticipants: "8",
  formateur: "Catherine Dubois",
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Lire un planning d'intervention, une fiche de tâches et une fiche de liaison et y trouver rapidement l'information utile.",
  "Comprendre un protocole et des consignes écrites, avec leurs abréviations et leurs phrases raccourcies, et savoir alerter en cas de doute.",
  "Rédiger une transmission écrite ciblée, objective et datée, sans jugement et dans le respect du secret professionnel.",
  "Écrire dans le cahier de liaison à domicile et rédiger un message pour fixer, déplacer ou annuler un rendez-vous.",
  "Utiliser les temps du passé, les pronoms, les accords et les prépositions sans erreur gênante ; enrichir le vocabulaire du corps, de la santé et de la vie quotidienne.",
  "Comprendre les transmissions orales à la relève et les consignes de l'infirmière, en direct et en visio.",
  "Comprendre un appel téléphonique d'une famille ou d'un professionnel, noter et vérifier les informations.",
  "Téléphoner à une famille, rendre compte à l'oral et signaler une situation préoccupante à la bonne personne.",
  "Mener un entretien avec un usager : poser des questions, respecter ses choix et argumenter avec bienveillance pour le convaincre.",
  "Se préparer aux 5 épreuves de la certification RS6674 (E1 à E5) et atteindre le niveau B1.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins est conduite avant la formation (entretien préalable : métier exercé ou visé, structure, durée de présence en France, usages du français au travail, difficultés ressenties, équipement pour la classe virtuelle) puis à l'ouverture du jour 1 : QCM de positionnement de 10 questions de niveau A2 et B1 (comparé au QCM de fin), 10 questions ouvertes de positionnement et tour de table oral. Les participants sont le plus souvent en poste (EHPAD, aide à domicile, foyers, crèches, secrétariats médicaux) ou en projet d'insertion dans le secteur ; leur niveau d'entrée se situe entre A2 et B1.</p>
<ul>
  <li><strong>Compréhension (C1, C3)</strong> : les documents de travail sont souvent compris « en gros » ; les abréviations, les phrases raccourcies, le téléphone et les accents gênent. La formation travaille le repérage de l'information utile et les stratégies pour faire répéter et vérifier.</li>
  <li><strong>Expression écrite (C2)</strong> : les transmissions sont trop courtes ou mêlent faits et jugements ; les erreurs portent sur les temps du passé, les accords et les homophones. La formation donne des modèles (transmission ciblée, cahier de liaison, message de rendez-vous) et une méthode de relecture.</li>
  <li><strong>Expression orale (C4)</strong> : les participants comprennent mieux qu'ils ne parlent ; ils hésitent à appeler une famille ou à signaler une situation. Les jeux de rôle en sous-groupes et l'entraînement à l'épreuve E5 (obtenir des renseignements, argumenter pour convaincre) donnent des formules sûres.</li>
</ul>
<p>Le fil rouge de la Résidence « Les Glycines » et de « Domicile Services Est » (Amina, Joseph, Mme Lefèvre, M. Benali et sa fille ; personnages et lieux fictifs) sert de point de départ à chaque mise en situation.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Niveaux mélangés A2 / B1</strong> : consignes reformulées oralement et par écrit, glossaire du secteur disponible sur la plateforme, sous-groupes de niveau pour les jeux de rôle, productions attendues adaptées (phrases simples pour les A2, enchaînement argumenté pour les B1).</li>
  <li><strong>Classe virtuelle</strong> : prise en main de l'outil de visioconférence avant le jour 1, casque avec micro conseillé, pauses régulières, documents partagés à l'écran et déposés sur la plateforme, conversation écrite utilisée pour vérifier la compréhension.</li>
  <li><strong>Préparation à la certification</strong> : chaque module se termine par un entraînement au format de l'épreuve correspondante (E1 à E5) ; conseils de gestion du temps ; évaluation finale au jour 3 sur les quatre activités langagières.</li>
  <li><strong>Accessibilité</strong> : référent handicap présenté au démarrage ; supports agrandis ou transmis à l'avance, sous-titres de la plateforme, temps supplémentaire et adaptations étudiées au cas par cas.</li>
</ul>`;

// ---------------------------------------------------------------------------
// Mises en situation (10), corrigées avec grille et barème sur 20 points
// ---------------------------------------------------------------------------
/** 10 mises en situation (modules 1 à 5) sur le fil rouge fictif des Glycines et de Domicile Services Est. */
export const FLE6674_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — C1 : lire le planning de Joseph et la fiche de liaison de M. Benali",
    consigne:
      "Document 1 — Planning de Joseph, aide à domicile chez Domicile Services Est (personnages et service fictifs), mardi : « 8h00-9h00 M. BENALI R. — aide lever + toilette, PDJ, vérif. prise ttt (pilulier prép. par IDE) ; 9h15-10h15 Mme ROUX — courses + entretien logt ; 10h30-11h30 M. BENALI R. — aide prépa repas (régime diabétique, pas de sucre ajouté) ; 14h00-15h00 Mme DIALLO — accomp. RDV kiné (taxi réservé 13h45) ; 15h30-16h30 réunion équipe au bureau. » Document 2 — Fiche de liaison de M. Benali, lundi 18h : « Mme Benali (fille) passera mardi vers 11h. M. a refusé le dîner. Glycémie contrôlée par l'IDE : RAS. Penser à noter la quantité bue. » 1. Combien de fois Joseph intervient-il chez M. Benali mardi, à quelles heures et pour quelles tâches ? 2. Que signifient « PDJ », « ttt », « IDE », « RAS », « logt » ? 3. Qui prépare le pilulier ? Que doit faire Joseph avec les médicaments ? 4. Quelles informations de la fiche de liaison Joseph doit-il prendre en compte mardi ? 5. À 13h40, le taxi de Mme Diallo n'est pas là. Que fait Joseph ?",
    reponseAttendue:
      "Corrigé : 1. Deux fois : de 8h00 à 9h00 (aide au lever, toilette, petit déjeuner, vérification de la prise du traitement) et de 10h30 à 11h30 (aide à la préparation du repas, régime diabétique sans sucre ajouté). 2. PDJ = petit déjeuner ; ttt = traitement ; IDE = infirmier(ère) diplômé(e) d'État ; RAS = rien à signaler ; logt = logement. 3. Le pilulier est préparé par l'infirmière (IDE) ; Joseph vérifie seulement que M. Benali a pris ses médicaments, il ne les prépare pas, ne les modifie pas et ne donne pas d'autre médicament ; s'il y a un oubli ou un doute, il le note et alerte. 4. La fille de M. Benali passe vers 11h, pendant la deuxième intervention ; M. Benali a refusé le dîner la veille : surveiller le petit déjeuner et le repas, le noter ; noter la quantité bue. 5. Il appelle la compagnie de taxi ou son responsable de secteur pour signaler le retard et prévient le cabinet de kinésithérapie si le rendez-vous risque d'être manqué ; il ne prend pas de décision seul hors de son rôle.\nGrille (20 points) : Q1 interventions, heures et tâches exactes : 5 pts ; Q2 cinq abréviations : 5 pts (un par abréviation) ; Q3 rôle de chacun et limite de son rôle : 4 pts ; Q4 deux informations utiles et leur conséquence : 3 pts ; Q5 réaction adaptée et personne alertée : 3 pts. Acquis à partir de 14 points ; en cours d'acquisition de 10 à 13,5 ; non acquis en dessous de 10.",
    points: 20,
  },
  {
    titre: "Exercice 2 — C1 : comprendre le protocole « prévention des chutes » de la Résidence Les Glycines",
    consigne:
      "Extrait du protocole (Résidence « Les Glycines », EHPAD fictif) : « Objet : prévenir les chutes des résidents. Personnel concerné : AS, AES, ASH, IDE. 1. Le soir, vérifier que la sonnette, les lunettes et l'aide technique (canne, déambulateur) sont à portée de main. 2. Laisser une veilleuse allumée si le résident le souhaite. 3. Ne jamais relever seul(e) un résident tombé : sécuriser, rassurer, appeler l'IDE ou l'IDE d'astreinte. 4. Après toute chute : remplir la fiche de déclaration de chute dans le logiciel de soins avant la fin du service. 5. Informer la famille : rôle du cadre de santé ou de l'IDE. » Amina, AES (personnage fictif), trouve Mme Lefèvre assise par terre près de son lit à 6h10. 1. Quel est l'objectif de ce protocole et qui est concerné ? 2. Relevez trois actions de prévention à faire le soir. 3. Que doit faire Amina et que ne doit-elle pas faire ? Classez dans l'ordre. 4. Qui informe la famille ? 5. Quel écrit Amina doit-elle remplir, où et avant quand ?",
    reponseAttendue:
      "Corrigé : 1. Prévenir les chutes des résidents ; aides-soignants, accompagnants éducatifs et sociaux, agents de service hospitaliers et infirmiers. 2. Sonnette à portée de main ; lunettes et aide technique (canne, déambulateur) à portée de main ; veilleuse allumée si la résidente le souhaite. 3. Ordre : sécuriser la situation (ne pas la laisser seule, la couvrir, éloigner ce qui gêne), rassurer Mme Lefèvre, appeler l'infirmière ou l'infirmière d'astreinte ; elle ne doit jamais la relever seule. 4. Le cadre de santé ou l'infirmière, pas Amina. 5. La fiche de déclaration de chute, dans le logiciel de soins, avant la fin de son service.\nGrille (20 points) : Q1 objectif et personnel : 3 pts ; Q2 trois actions : 3 pts ; Q3 actions dans le bon ordre : 6 pts, interdiction comprise : 2 pts ; Q4 bonne personne : 2 pts ; Q5 écrit, lieu et délai : 4 pts. Acquis à partir de 14 points.",
    points: 20,
  },
  {
    titre: "Exercice 3 — C2 : rédiger une transmission écrite ciblée après la chute de Mme Lefèvre",
    consigne:
      "Voici la transmission écrite par un collègue : « Mme Lefèvre est tombée cette nuit, elle est toujours comme ça, elle veut pas écouter. Elle va bien je pense. » 1. Relevez ce qui ne va pas dans cette transmission (jugement, imprécision, registre). 2. Rédigez une transmission ciblée (cible, données, actions, résultats) à partir des faits suivants : 6h10, Mme Lefèvre trouvée assise par terre près de son lit ; elle dit qu'elle voulait aller aux toilettes sans sonner ; douleur au poignet droit, « 4 sur 10 » ; Amina a sécurisé, rassuré et appelé Mme Royer, infirmière ; Mme Royer a examiné la résidente et l'a relevée avec Amina à 6h25 ; poignet surveillé, glace ; fiche de chute remplie. 3. Ajoutez une phrase « à surveiller » pour l'équipe de jour. (80 à 120 mots)",
    reponseAttendue:
      "Corrigé : 1. Jugement de valeur (« elle est toujours comme ça », « elle veut pas écouter »), registre familier (« veut pas »), aucune heure ni circonstance, interprétation non vérifiée (« elle va bien je pense »), pas d'action ni de résultat, pas de signature.\n2. Modèle : « 08/02 – 6h10 – Cible : chute. Données : Mme Lefèvre trouvée assise par terre près de son lit. Elle dit qu'elle voulait aller aux toilettes sans sonner. Elle se plaint du poignet droit, douleur évaluée à 4/10. Actions : sécurisation, réassurance, appel de l'infirmière (Mme Royer). Examen par l'infirmière, relevée à 6h25 par l'infirmière et l'AES. Glace sur le poignet. Fiche de chute remplie. Résultats : résidente installée au lit, calme. 3. À surveiller : douleur et gonflement du poignet droit ; rappeler l'usage de la sonnette. Amina, AES. »\nGrille (20 points) : critique de la transmission : 4 pts ; cible et données datées et factuelles : 5 pts ; actions dans l'ordre : 4 pts ; résultat et « à surveiller » : 3 pts ; correction de la langue (passé composé, accords, ponctuation) : 3 pts ; signature et fonction : 1 pt. Acquis à partir de 14 points.",
    points: 20,
  },
  {
    titre: "Exercice 4 — C2 : écrire dans le cahier de liaison et déplacer un rendez-vous",
    consigne:
      "Joseph intervient chez M. Benali (personnage fictif). Aujourd'hui : M. Benali a pris son petit déjeuner en entier ; il a bu deux verres d'eau ; il a refusé la douche, il a accepté une toilette au lavabo ; il a dit qu'il avait mal aux pieds. Par ailleurs, le rendez-vous chez le pédicure-podologue prévu jeudi 11 février à 10h est impossible (Joseph est en formation) : le cabinet propose vendredi 12 février à 14h30. 1. Écrivez le message du jour dans le cahier de liaison (lu par la famille, l'infirmière et les autres intervenants). 2. Rédigez le message (au moins 80 mots) à Mme Nadia Benali, sa fille, pour l'informer du changement de rendez-vous et lui demander de confirmer. 3. Dites ce que vous n'écrivez pas dans le cahier de liaison et pourquoi.",
    reponseAttendue:
      "Corrigé : 1. Modèle : « Mardi 09/02, 8h-9h, Joseph (Domicile Services Est). M. Benali a pris tout son petit déjeuner et a bu deux verres d'eau. Il a refusé la douche : toilette au lavabo acceptée. Il dit avoir mal aux pieds : information transmise à mon responsable de secteur pour l'infirmière. Joseph. »\n2. Modèle (≈ 90 mots) : « Bonjour Madame Benali, je suis Joseph, l'aide à domicile de votre père. Le rendez-vous chez le pédicure-podologue prévu le jeudi 11 février à 10h ne peut pas être maintenu. Le cabinet propose un nouveau rendez-vous le vendredi 12 février à 14h30. Votre père est d'accord. Pouvez-vous me confirmer que cet horaire vous convient, ou appeler le cabinet si vous préférez une autre date ? Je resterai disponible par l'intermédiaire de Domicile Services Est. Merci beaucoup. Cordialement, Joseph, aide à domicile. »\n3. Pas de jugement sur la personne, pas d'information médicale détaillée ou confidentielle qui ne concerne pas les intervenants (secret professionnel, discrétion), pas de diagnostic (« il a une infection »), pas d'abréviation incompréhensible pour la famille.\nGrille (20 points) : cahier de liaison daté, factuel, complet : 6 pts ; message de rendez-vous ≥ 80 mots avec date et heure exactes, demande de confirmation, formules de politesse : 8 pts ; limites de l'écrit (secret, discrétion) : 3 pts ; correction de la langue : 3 pts. Acquis à partir de 14 points.",
    points: 20,
  },
  {
    titre: "Exercice 5 — C2 : corriger et réécrire une transmission (temps, accords, pronoms, prépositions)",
    consigne:
      "Corrigez puis réécrivez cette transmission de Joseph : « Hier je suis arrivé chez M. Benali a 8h. Il était fatiguer et il a pas voulu se lever. Je lui ai aidé pour la toilette. Sa fille a téléphoner, je lui ai dit que son père va bien. Il a mangé que la moitier du repas, il a bu un verre de l'eau. Je suis parti a 9h et j'ai fermé la porte avec les clés dans la boîte. » 1. Soulignez et corrigez au moins 8 erreurs (orthographe, temps, accords, pronoms, prépositions, négation, registre). 2. Réécrivez la transmission en français correct et professionnel. 3. Expliquez la différence entre « je lui ai aidé » et « je l'ai aidé ».",
    reponseAttendue:
      "Corrigé : 1. « a 8h » → « à 8h » ; « fatiguer » → « fatigué » ; « il a pas voulu » → « il n'a pas voulu » ; « je lui ai aidé » → « je l'ai aidé » ; « a téléphoner » → « a téléphoné » ; « son père va bien » → au discours rapporté et sans jugement médical : « que son père était fatigué » ; « il a mangé que » → « il n'a mangé que » ; « moitier » → « moitié » ; « un verre de l'eau » → « un verre d'eau » ; « parti a 9h » → « parti à 9h » ; « avec les clés dans la boîte » → « j'ai remis les clés dans la boîte à clés ».\n2. Modèle : « 08/02, 8h-9h. Je suis arrivé chez M. Benali à 8h. Il était fatigué et il n'a pas voulu se lever tout de suite. Je l'ai aidé pour la toilette au lit. Sa fille a téléphoné : je lui ai dit que son père était fatigué et qu'il avait refusé de se lever. Il n'a mangé que la moitié de son petit déjeuner et il a bu un verre d'eau. Je suis parti à 9h ; j'ai fermé la porte et remis les clés dans la boîte à clés. Joseph. »\n3. « Aider quelqu'un » se construit sans préposition : le pronom est COD (« je l'ai aidé ») ; « lui » s'utilise avec les verbes construits avec « à » (« je lui ai dit », « je lui ai téléphoné »).\nGrille (20 points) : 8 erreurs ou plus corrigées : 8 pts (un point par erreur) ; réécriture correcte, factuelle et complète : 8 pts ; explication du pronom : 4 pts. Acquis à partir de 14 points.",
    points: 20,
  },
  {
    titre: "Exercice 6 — C3 : comprendre la relève orale de l'après-midi à la Résidence Les Glycines",
    consigne:
      "Script lu par la formatrice (relève de 14h, Mme Royer, infirmière coordinatrice, personnage fictif) : « Alors, pour la chambre 12, Mme Lefèvre : elle a chuté ce matin à 6h10, poignet droit douloureux, la radio est prévue demain à 9h30, l'ambulance passe à 9h. Elle a peu mangé à midi, il faut lui proposer à boire toutes les heures et noter. Elle a demandé à voir sa nièce, qui vient vers 17h. Chambre 8, M. Durand : il est sorti de l'hôpital hier, il doit rester au fauteuil cet après-midi, pas de marche seul. Et je vous rappelle la réunion de projet personnalisé de Mme Lefèvre, jeudi à 14h, en visio avec Mme Colin, la psychologue. » 1. Prenez des notes dans une grille : résident, information, action à faire, heure. 2. À quelle heure part l'ambulance et pour quoi ? 3. Que doit faire l'équipe pour Mme Lefèvre cet après-midi ? 4. Qu'est-ce qui est interdit pour M. Durand ? 5. Quand et comment a lieu la réunion de projet personnalisé ? 6. Écrivez une phrase pour faire répéter une information mal comprise.",
    reponseAttendue:
      "Corrigé : 1. Grille : chambre 12, Mme Lefèvre — chute à 6h10, poignet droit douloureux ; radio demain 9h30, ambulance 9h ; peu mangé : proposer à boire toutes les heures et noter ; visite de sa nièce vers 17h. Chambre 8, M. Durand — sorti de l'hôpital hier ; au fauteuil cet après-midi, pas de marche seul. Réunion de projet personnalisé de Mme Lefèvre : jeudi 14h, en visio, avec la psychologue. 2. L'ambulance passe à 9h demain pour une radio (du poignet) à 9h30. 3. Proposer à boire toutes les heures, noter les quantités bues, surveiller le poignet, accueillir la nièce vers 17h. 4. Marcher seul ; il reste au fauteuil. 5. Jeudi à 14h, en visioconférence, avec Mme Colin. 6. Exemples : « Excusez-moi, vous pouvez répéter l'heure de l'ambulance, s'il vous plaît ? » ; « Si j'ai bien compris, l'ambulance passe à 9h, c'est bien ça ? »\nGrille (20 points) : prise de notes complète et organisée : 6 pts ; Q2 : 3 pts ; Q3 : 4 pts ; Q4 : 2 pts ; Q5 : 3 pts ; Q6 formule polie et précise : 2 pts. Acquis à partir de 14 points.",
    points: 20,
  },
  {
    titre: "Exercice 7 — C3 : comprendre un appel de la fille de M. Benali et transmettre le message",
    consigne:
      "Script lu par la formatrice (appel reçu au bureau de Domicile Services Est, personnages fictifs) : « Bonjour, Nadia Benali, la fille de M. Rachid Benali. Je vous appelle parce que mon père m'a dit qu'il avait mal aux pieds depuis trois jours, et ce matin il avait une petite plaie au talon gauche. Je ne sais pas si l'infirmière est au courant. Et autre chose : la semaine prochaine, je pars du lundi 15 au vendredi 19, donc je ne pourrai pas faire ses courses, est-ce que vous pouvez ajouter une intervention le mercredi ? Vous pouvez me rappeler au zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit, plutôt après 18 heures. Merci. » 1. Qui appelle, pour qui et pour quelles raisons (deux demandes) ? 2. Quelle information concerne la santé de M. Benali et à qui faut-il la transmettre en priorité ? 3. Notez les dates d'absence et la demande d'intervention. 4. Notez le numéro et l'horaire de rappel. 5. Rédigez le message que vous laissez à votre responsable de secteur.",
    reponseAttendue:
      "Corrigé : 1. Mme Nadia Benali, la fille de M. Rachid Benali ; elle signale une douleur aux pieds et une plaie au talon gauche, et demande une intervention supplémentaire pour les courses. 2. Douleur aux pieds depuis trois jours et petite plaie au talon gauche (personne diabétique) : à transmettre sans attendre au responsable de secteur pour l'infirmière ; l'aide à domicile ne soigne pas la plaie et ne pose pas de diagnostic. 3. Absente du lundi 15 au vendredi 19 ; demande d'ajouter une intervention (courses) le mercredi 17. 4. 06 12 34 56 78, à rappeler plutôt après 18h. 5. Modèle : « Message du 09/02, 10h20 : appel de Mme Nadia Benali, fille de M. Rachid Benali. 1) Urgent : son père a mal aux pieds depuis trois jours et a une petite plaie au talon gauche ; elle ne sait pas si l'infirmière est informée. 2) Elle est absente du 15 au 19 février et demande une intervention pour les courses le mercredi 17. À rappeler au 06 12 34 56 78 après 18h. Joseph. »\nGrille (20 points) : identité et deux demandes : 4 pts ; information de santé, priorité et destinataire : 5 pts ; dates exactes : 3 pts ; numéro et horaire exacts : 3 pts ; message clair et complet : 5 pts. Acquis à partir de 14 points.",
    points: 20,
  },
  {
    titre: "Exercice 8 — C4 : appeler la famille de Mme Lefèvre pour un rendez-vous (jeu de rôle)",
    consigne:
      "Jeu de rôle en sous-groupe (classe virtuelle) : M. Garnier, cadre de santé (personnage fictif), a informé la famille de la chute. Il vous demande d'appeler la nièce de Mme Lefèvre pour fixer avec elle un rendez-vous de projet personnalisé (jeudi 14h en visio, ou vendredi 10h à la résidence) et lui demander si elle a des photos ou des objets que sa tante aimerait avoir dans sa chambre. 1. Préparez l'appel : formules pour vous présenter, objet de l'appel, questions. 2. Jouez l'appel (3 minutes) avec un autre participant qui joue la nièce. 3. Que répondez-vous si la nièce vous demande des détails médicaux sur la chute ? 4. Laissez un message sur le répondeur (30 secondes) si personne ne répond.",
    reponseAttendue:
      "Corrigé (éléments attendus) : 1. « Bonjour Madame, je suis Amina, accompagnante éducative et sociale à la Résidence Les Glycines. Je vous appelle de la part de M. Garnier, le cadre de santé, au sujet du projet personnalisé de votre tante, Mme Lefèvre. Est-ce que vous avez quelques minutes ? » ; questions : « Préférez-vous jeudi à 14h en visio ou vendredi à 10h à la résidence ? », « Est-ce que votre tante aimerait avoir des photos ou des objets personnels dans sa chambre ? ». 2. Interaction : écoute, reformulation (« Donc, vous préférez vendredi à 10h, c'est bien ça ? »), confirmation de la date, remerciements, formule de fin. 3. « Je comprends votre inquiétude. Pour les informations médicales, c'est l'infirmière ou le cadre de santé qui peut vous répondre ; je lui transmets votre demande et il vous rappelle aujourd'hui. » (respect du rôle et du secret professionnel). 4. Message : identité, structure, objet, numéro et horaires pour rappeler, sans information médicale.\nGrille (20 points) : présentation et objet clairs : 4 pts ; questions pertinentes et bien formées : 4 pts ; reformulation et confirmation : 3 pts ; réponse adaptée sur les informations médicales : 4 pts ; message de répondeur complet : 3 pts ; prononciation et politesse : 2 pts. Acquis à partir de 14 points.",
    points: 20,
  },
  {
    titre: "Exercice 9 — C4 : signaler une situation préoccupante à son responsable (oral puis écrit)",
    consigne:
      "Joseph (personnage fictif) arrive chez M. Benali à 8h. Il remarque : le réfrigérateur est presque vide, M. Benali porte les mêmes vêtements que la veille, il a un bleu sur l'avant-bras, il dit « je ne veux pas en parler » et il semble avoir peur quand on parle de son voisin qui garde une copie de ses clés. 1. Distinguez les faits observés, les paroles de M. Benali et les hypothèses. 2. À qui Joseph doit-il parler, quand et comment ? 3. Préparez et jouez le compte rendu oral (2 minutes) au responsable de secteur. 4. Rédigez le signalement écrit interne (faits datés, paroles entre guillemets, sans accusation). 5. Quel numéro national peut-on appeler pour parler d'une situation de maltraitance d'une personne âgée ?",
    reponseAttendue:
      "Corrigé : 1. Faits : réfrigérateur presque vide, mêmes vêtements que la veille, bleu sur l'avant-bras. Paroles : « je ne veux pas en parler ». Observation de comportement : semble avoir peur quand on parle du voisin. Hypothèses (à ne pas écrire comme des faits) : négligence, maltraitance, problème financier. 2. Au responsable de secteur, le jour même, sans attendre la fin de la tournée, par téléphone puis par écrit ; il ne mène pas d'enquête et n'accuse personne. 3. Compte rendu : « Bonjour, c'est Joseph. Je suis chez M. Benali. Je vous appelle parce que je suis inquiet. J'ai constaté ce matin que… Il m'a dit : « je ne veux pas en parler ». Je pense qu'il faut que l'infirmière et la famille soient informées selon la procédure. Qu'est-ce que je dois faire maintenant ? » 4. Écrit : date, heure, lieu, faits observés, paroles rapportées entre guillemets, actions (responsable informé à telle heure), signature ; aucun jugement, aucun nom accusé. 5. Le 3977, numéro national contre la maltraitance des personnes âgées et des adultes en situation de handicap.\nGrille (20 points) : tri faits / paroles / hypothèses : 5 pts ; bon destinataire et délai : 3 pts ; compte rendu oral structuré et clair : 5 pts ; écrit factuel et neutre : 5 pts ; numéro 3977 : 2 pts. Acquis à partir de 14 points.",
    points: 20,
  },
  {
    titre: "Exercice 10 — C4 : entretien avec Mme Lefèvre qui refuse la douche (argumenter pour convaincre)",
    consigne:
      "Jeu de rôle (format proche de l'épreuve E5) : Mme Lefèvre (personnage fictif) refuse sa douche depuis trois jours. Elle dit : « J'ai froid, et puis je ne veux pas qu'on me voie toute nue. » Section A (5 min) : posez des questions pour comprendre ses raisons et ses habitudes (heure, température, aide souhaitée, homme ou femme pour l'aide). Section B (10 min) : argumentez avec bienveillance pour lui proposer une solution acceptable, en respectant son droit de refuser. 1. Préparez cinq questions variées (ouvertes, fermées). 2. Préparez trois arguments et deux propositions. 3. Jouez l'entretien avec un participant. 4. Que faites-vous si elle refuse encore à la fin ?",
    reponseAttendue:
      "Corrigé (éléments attendus) : 1. « À quelle heure préférez-vous faire votre toilette ? », « Qu'est-ce qui vous dérange le plus : le froid ou la présence d'une personne ? », « Avant, chez vous, vous preniez plutôt un bain ou une douche ? », « Préférez-vous qu'une femme vous aide ? », « Est-ce que vous voulez faire vous-même certains gestes ? ». 2. Arguments : se sentir fraîche et à l'aise, protéger la peau, préparer la visite de sa nièce ; propositions : chauffer la salle de bains avant, garder une serviette sur les épaules, la laisser faire seule une partie, changer d'heure, proposer une toilette au lavabo à la place. Expressions : « Je comprends que… », « Est-ce que vous seriez d'accord si… ? », « Qu'en pensez-vous ? ». 3. Écoute, reformulation, ton calme, vouvoiement, pas de pression. 4. Elle a le droit de refuser : respecter son choix, proposer une autre solution ou un autre moment, le noter dans les transmissions et en parler à l'infirmière ; c'est l'équipe qui recherche une solution, dans le respect de sa dignité, de son intimité et de son consentement (article L311-3 du Code de l'action sociale et des familles).\nGrille (20 points) : questions variées et bien formées : 5 pts ; écoute et reformulation : 3 pts ; arguments et propositions adaptés : 5 pts ; respect du refus, du consentement et de l'intimité : 4 pts ; correction et aisance de l'oral : 3 pts. Acquis à partir de 14 points.",
    points: 20,
  },
];

// ---------------------------------------------------------------------------
// QCM (10 questions chacun), un par module
// Format lu par le générateur d'exercices : « 1) … A) …   B) … » + « 1-B  2-C … ».
// Aucune parenthèse dans les énoncés et les options (le parseur s'en sert pour les lettres).
// ---------------------------------------------------------------------------
type Q = [question: string, options: string[], correct: number];
const LETTRES = ["A", "B", "C", "D"] as const;

function qcmExercice(titre: string, questions: Q[]): AIContentExercise {
  const consigne =
    `Cochez la bonne réponse pour chacune des ${questions.length} questions :\n\n` +
    questions
      .map(([q, opts], i) => `${i + 1}) ${q}\n  ${opts.map((o, oi) => `${LETTRES[oi]}) ${o}`).join("   ")}`)
      .join("\n\n");
  const reponseAttendue = questions.map(([, , c], i) => `${i + 1}-${LETTRES[c]}`).join("  ");
  return { titre, consigne, reponseAttendue, points: questions.length };
}

const VF = ["Vrai", "Faux"];

const QCM_M1: Q[] = [
  ["Sur un planning, « 8h00-9h00 aide lever + toilette » veut dire :", ["La toilette commence à 9h", "L'intervention dure une heure et comprend l'aide au lever et la toilette", "La personne se lève seule", "Il faut arriver à 9h"], 1],
  ["L'abréviation « RAS » signifie :", ["Rien à signaler", "Rendez-vous à suivre", "Repas à servir", "Retour au service"], 0],
  ["« IDE » désigne :", ["Une aide à domicile", "Un médecin", "Un infirmier ou une infirmière diplômé d'État", "Un agent de service"], 2],
  ["Dans un protocole, la phrase « Ne jamais relever seul un résident tombé » est :", ["Un conseil facultatif", "Une information sur l'horaire", "Une question", "Une interdiction à respecter"], 3],
  ["Pour trouver vite l'heure d'un rendez-vous dans un document, on fait d'abord :", ["Une lecture de repérage des chiffres et des heures", "Une lecture lente de chaque mot", "Une traduction de tout le texte", "Une copie du document"], 0],
  ["« ttt » dans une transmission signifie :", ["Téléphone", "Traitement", "Toilette", "Transfert"], 1],
  ["Le pilulier est préparé par l'infirmière. L'aide à domicile :", ["Change les doses si la personne a mal", "Ajoute un médicament de la pharmacie", "Vérifie la prise et alerte en cas d'oubli ou de doute", "Jette les médicaments oubliés"], 2],
  ["Dans « Régime diabétique, pas de sucre ajouté », l'information utile pour le repas est :", ["L'heure du repas", "Le nom du médecin", "Le prix des courses", "Ne pas ajouter de sucre"], 3],
  ["Une note de service sert à :", ["Informer le personnel d'une règle ou d'un changement", "Remplacer le contrat de travail", "Écrire à la famille", "Donner un diagnostic"], 0],
  ["Vrai ou faux : une fiche de liaison peut être lue par plusieurs intervenants et par la famille.", VF, 0],
];

const QCM_M2: Q[] = [
  ["Une transmission écrite professionnelle doit être :", ["Longue et personnelle", "Datée, factuelle et signée", "Écrite au crayon à papier", "Écrite seulement le lendemain"], 1],
  ["Quelle phrase est un fait observé ?", ["Il a bu deux verres d'eau à 10h", "Il est paresseux", "Elle exagère toujours", "Il fait exprès de refuser"], 0],
  ["Dans la méthode « données, actions, résultats », le résultat décrit :", ["Le nom du résident", "La date de la réunion", "L'effet de l'action réalisée", "Le prix du matériel"], 2],
  ["Pour proposer un nouveau rendez-vous, on écrit plutôt :", ["Vous venez vendredi", "Venez vendredi sinon tant pis", "Rendez-vous annulé", "Pourriez-vous venir vendredi 12 février à 14h30 ?"], 3],
  ["Dans un courriel professionnel, la formule de fin correcte est :", ["Cordialement", "Bisous", "Salut", "À plus"], 0],
  ["Le cahier de liaison à domicile ne doit pas contenir :", ["L'heure de l'intervention", "Un jugement sur la personne ou sa famille", "Les tâches réalisées", "La signature de l'intervenant"], 1],
  ["Choisissez la phrase correcte :", ["Elle est tombé hier soir", "Elle a tombée hier soir", "Elle est tombée hier soir", "Elle tombé hier soir"], 2],
  ["Une fiche d'événement indésirable est remplie :", ["Seulement si la famille le demande", "Une semaine plus tard", "Jamais par écrit", "Après un incident, selon la procédure, le plus vite possible"], 3],
  ["Pour respecter le secret professionnel à l'écrit, on note :", ["Les seules informations utiles à la prise en charge, pour les personnes concernées", "Tout ce que l'on a entendu", "Les informations sur les voisins", "Ses opinions personnelles"], 0],
  ["Vrai ou faux : « Il a refusé le repas » est plus professionnel que « Il a encore fait son difficile ».", VF, 0],
];

const QCM_M3: Q[] = [
  ["Complétez : « Hier, Mme Lefèvre ... sa radio. »", ["fait", "a fait", "faisait demain", "fera"], 1],
  ["Complétez : « J'ai aidé M. Benali, je ... ai aidé à se lever. »", ["l'", "lui", "leur", "y"], 0],
  ["Complétez : « Je ... ai téléphoné ce matin » en parlant de la fille de M. Benali :", ["la", "le", "lui", "en"], 2],
  ["Quel mot désigne une aide technique pour marcher ?", ["Le pilulier", "La sonnette", "La protection", "Le déambulateur"], 3],
  ["« Pourriez-vous rappeler après 18h ? » est :", ["Une demande polie au conditionnel", "Un ordre", "Une phrase au passé", "Une phrase familière"], 0],
  ["Complétez : « Elle a mal ... genou droit. »", ["à le", "au", "du", "en"], 1],
  ["Quel mot de liaison exprime la cause ?", ["Cependant", "Ensuite", "Parce que", "Enfin"], 2],
  ["« En marchant, il s'est tordu la cheville. » « En marchant » est :", ["Un passé composé", "Un imparfait", "Un futur", "Un gérondif"], 3],
  ["Une phrase empathique adaptée est :", ["Je comprends que ce soit difficile pour vous", "Ce n'est pas mon problème", "Dépêchez-vous", "Vous exagérez"], 0],
  ["Vrai ou faux : on écrit « Les résidents sont sortis » avec un accord du participe passé.", VF, 0],
];

const QCM_M4: Q[] = [
  ["Pendant une relève orale, pour ne rien oublier, on :", ["Écoute sans rien noter", "Prend des notes avec une grille résident, information, action, heure", "Parle en même temps", "Attend le lendemain"], 1],
  ["Vous n'avez pas compris une heure au téléphone. Vous dites :", ["Pardon, vous pouvez répéter l'heure, s'il vous plaît ?", "Quoi ?", "C'est pas grave", "Je raccroche"], 0],
  ["« Si j'ai bien compris, l'ambulance passe à 9h » sert à :", ["Changer l'heure", "Contredire l'infirmière", "Vérifier une information en la reformulant", "Terminer l'appel"], 2],
  ["« Il a pas mangé, il était crevé » est dans un registre :", ["Soutenu", "Technique", "Administratif", "Familier"], 3],
  ["Un résident dit : « J'ai le cœur gros aujourd'hui. » Il exprime :", ["De la tristesse", "Une douleur au cœur certaine", "De la colère", "De la faim"], 0],
  ["Au téléphone, « zéro six, douze, trente-quatre » s'écrit :", ["06 21 43", "06 12 34", "60 12 34", "06 12 43"], 1],
  ["En visio, si le son est coupé, vous écrivez dans la conversation :", ["Rien", "Au revoir", "Je ne vous entends plus, pouvez-vous répéter ?", "Je pars"], 2],
  ["Une information sur la santé d'un usager entendue au téléphone doit être :", ["Gardée pour soi", "Racontée aux autres usagers", "Oubliée", "Transmise à la personne responsable selon la procédure"], 3],
  ["« Il faut lui proposer à boire toutes les heures » est :", ["Une consigne à appliquer et à noter", "Une suggestion sans importance", "Une question", "Une information sur la famille"], 0],
  ["Vrai ou faux : demander de répéter montre que l'on est attentif à la bonne information.", VF, 0],
];

const QCM_M5: Q[] = [
  ["Pour obtenir un renseignement, la question la plus ouverte est :", ["Vous voulez une douche ?", "Comment préférez-vous faire votre toilette ?", "Douche ou pas ?", "C'est oui ?"], 1],
  ["Pour se présenter à un usager, on dit :", ["Bonjour Madame, je m'appelle Amina, je suis accompagnante éducative et sociale", "Salut, c'est moi", "On va faire la toilette", "Je suis là pour vous"], 0],
  ["Un usager refuse un soin. Vous :", ["Insistez jusqu'à ce qu'il accepte", "Faites le soin quand même", "Respectez son refus, proposez une autre solution et le notez", "Ne dites rien à l'équipe"], 2],
  ["Pour argumenter avec bienveillance, on commence par :", ["Donner un ordre", "Menacer", "Couper la parole", "Écouter et reformuler ce que dit la personne"], 3],
  ["La famille vous demande des détails médicaux. Vous répondez :", ["Je transmets votre demande à l'infirmière ou au cadre qui vous rappellera", "Je donne le diagnostic", "Je lis le dossier médical", "Je raccroche"], 0],
  ["Pour signaler une situation préoccupante, vous informez :", ["Les voisins", "Votre responsable, le jour même, avec des faits précis", "Personne", "Les réseaux sociaux"], 1],
  ["Quelle expression sert à donner son opinion ?", ["Il est 10h", "Je suis arrivé", "À mon avis", "Au revoir"], 2],
  ["« Est-ce que vous seriez d'accord si on chauffait la salle de bains avant ? » est :", ["Un ordre", "Une plainte", "Une information médicale", "Une proposition polie"], 3],
  ["Le numéro national contre la maltraitance des personnes âgées et des adultes en situation de handicap est le :", ["3977", "15", "112", "119"], 0],
  ["Vrai ou faux : dans l'épreuve E5, la section B demande d'argumenter pour convaincre.", VF, 0],
];

export const FLE6674_QCM_COMPETENCES: AIContentExercise[] = [
  qcmExercice("QCM C1 — Compréhension écrite : lire les documents du secteur", QCM_M1),
  qcmExercice("QCM C2 — Expression écrite : écrire au travail", QCM_M2),
  qcmExercice("QCM C2 — Lexique et grammaire du quotidien professionnel (épreuve E3)", QCM_M3),
  qcmExercice("QCM C3 — Compréhension orale : comprendre en direct, au téléphone et en visio", QCM_M4),
  qcmExercice("QCM C4 — Expression orale : parler au travail", QCM_M5),
];

/**
 * Ordre volontaire, EN ALTERNANCE : mise en situation 1, QCM C1, mise en situation 2, QCM C2,
 * mise en situation 3, QCM lexique et grammaire, mise en situation 4, QCM C3, mise en situation 5,
 * QCM C4, puis les mises en situation 6 à 10. Le générateur prend une évaluation par journée
 * (3 journées : mise en situation, QCM, mise en situation) : jamais uniquement des QCM, jamais
 * uniquement des exercices. Les copies de `fle6674Humanized.ts` sont choisies d'après le titre.
 */
export const FLE6674_EXERCICES_COMPLETS: AIContentExercise[] = (() => {
  const out: AIContentExercise[] = [];
  FLE6674_EXERCICES.forEach((ex, i) => {
    out.push(ex);
    if (FLE6674_QCM_COMPETENCES[i]) out.push(FLE6674_QCM_COMPETENCES[i]);
  });
  return out;
})();

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Communiquer en français dans les secteurs du social et du médico-social (niveau B1) » (5 chapitres, un par module)</strong> : cours détaillé, documents de travail fictifs du secteur, vocabulaire en tableaux, grammaire en contexte, encadrés « À retenir », quiz et cas pratiques corrigés, entraînement au format des épreuves E1 à E5.</li>
  <li><strong>Fiches outils</strong> : stratégies de lecture, liste des abréviations et sigles du secteur, modèle de transmission ciblée (données, actions, résultats), modèle de message de rendez-vous, grille de prise de notes pour la relève, formules pour faire répéter et reformuler, formules pour argumenter.</li>
  <li><strong>Glossaire du secteur</strong> sur la plateforme e-learning : corps et santé, soins et confort, repas, mobilité et aides techniques, émotions, structures et professions, avec exemples.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Classe virtuelle</strong> (Google Meet / Zoom) : partage d'écran, tableau blanc, salles de sous-groupes pour les jeux de rôle, conversation écrite, sous-titres.</li>
  <li><strong>Plateforme e-learning de l'organisme</strong> : leçons, quiz autocorrigés, enregistrements audio des scripts de compréhension orale, dépôt des productions écrites.</li>
  <li><strong>Équipement du participant</strong> : ordinateur ou tablette, connexion Internet, micro et caméra (casque conseillé).</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>TV5Monde — Apprendre le français</strong> : <a href="https://apprendre.tv5monde.com/fr">https://apprendre.tv5monde.com/fr</a> — exercices gratuits par niveau du CECRL (A2, B1), compréhension orale et écrite.</li>
  <li><strong>RFI Savoirs — Apprendre et enseigner le français</strong> : <a href="https://savoirs.rfi.fr/fr/apprendre-enseigner">https://savoirs.rfi.fr/fr/apprendre-enseigner</a> — « Journal en français facile » et exercices d'écoute.</li>
  <li><strong>CNSA — Caisse nationale de solidarité pour l'autonomie</strong> : <a href="https://www.cnsa.fr/">https://www.cnsa.fr/</a> — informations sur l'autonomie des personnes âgées et des personnes handicapées ; portail <a href="https://www.pour-les-personnes-agees.gouv.fr/">pour-les-personnes-agees.gouv.fr</a>.</li>
  <li><strong>Légifrance</strong> : <a href="https://www.legifrance.gouv.fr/">https://www.legifrance.gouv.fr/</a> — loi n° 2002-2 du 2 janvier 2002, Code de l'action sociale et des familles (articles L311-3, L311-4, L119-1), Code de la santé publique (article L1110-4).</li>
  <li><strong>Conseil de l'Europe — CECRL</strong> : <a href="https://www.coe.int/fr/web/common-european-framework-reference-languages">https://www.coe.int/fr/web/common-european-framework-reference-languages</a> — descripteurs des niveaux A2 et B1.</li>
  <li><strong>France Compétences — fiche RS6674</strong> : <a href="https://www.francecompetences.fr/recherche/rs/6674/">https://www.francecompetences.fr/recherche/rs/6674/</a> — compétences attestées et modalités d'évaluation.</li>
</ul>`;

/** Vidéos : uniquement des recherches YouTube, aucune vidéo précise ni identifiant inventé. */
export const FLE6674_VIDEOS = [
  { title: "Vocabulaire du soin et de l'aide à la personne en français", description: "Recherche YouTube : vocabulaire de l'aide-soignant et de l'aide à domicile, français langue étrangère.", url: "https://www.youtube.com/results?search_query=vocabulaire+aide+soignant+FLE" },
  { title: "Les transmissions ciblées : données, actions, résultats", description: "Recherche YouTube : méthode des transmissions ciblées en établissement de soins.", url: "https://www.youtube.com/results?search_query=transmissions+cibl%C3%A9es+donn%C3%A9es+actions+r%C3%A9sultats" },
  { title: "Téléphoner en français dans un contexte professionnel", description: "Recherche YouTube : formules pour téléphoner, faire répéter, épeler, laisser un message.", url: "https://www.youtube.com/results?search_query=t%C3%A9l%C3%A9phoner+en+fran%C3%A7ais+FLE+professionnel" },
  { title: "Passé composé ou imparfait : raconter un fait", description: "Recherche YouTube : passé composé et imparfait, niveau A2 et B1.", url: "https://www.youtube.com/results?search_query=pass%C3%A9+compos%C3%A9+imparfait+FLE+B1" },
  { title: "La bientraitance des personnes âgées", description: "Recherche YouTube : bientraitance, respect, dignité en établissement et à domicile.", url: "https://www.youtube.com/results?search_query=bientraitance+personnes+%C3%A2g%C3%A9es+EHPAD" },
  { title: "Argumenter à l'oral au niveau B1", description: "Recherche YouTube : donner son opinion, argumenter, convaincre, niveau B1.", url: "https://www.youtube.com/results?search_query=argumenter+oral+FLE+B1" },
];

export const FLE6674_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: FLE6674_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: FLE6674_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — positionnement de début (A2 / B1, corrigé expliqué) et QCM de fin
// ---------------------------------------------------------------------------
export const FLE6674_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "A2 — « Mme Lefèvre ... 87 ans. »", options: ["est", "a", "fait", "va"], correctIndex: 1 },
  { question: "A2 — Sur un planning, « 14h00-15h00 » indique :", options: ["Une intervention d'une heure, de 14h à 15h", "Deux rendez-vous", "Une pause de 15 minutes", "Une date"], correctIndex: 0 },
  { question: "A2 — Le contraire de « Il a bien dormi » est :", options: ["Il dort bien", "Il a dormi bien", "Il a mal dormi", "Il va dormir"], correctIndex: 2 },
  { question: "A2 — Pour demander poliment, on dit :", options: ["Donne-moi le dossier", "Le dossier, vite", "Je veux le dossier", "Pourriez-vous me donner le dossier, s'il vous plaît ?"], correctIndex: 3 },
  { question: "A2 / B1 — « Hier, il ... à 7h. »", options: ["s'est levé", "se lève", "se lèvera", "se levait demain"], correctIndex: 0 },
  { question: "A2 / B1 — L'abréviation « RAS » dans une transmission signifie :", options: ["Repas à servir", "Rien à signaler", "Rendez-vous annulé", "Retour au service"], correctIndex: 1 },
  { question: "B1 — Quelle phrase est factuelle ?", options: ["Elle est de mauvaise humeur exprès", "Il est fainéant", "Elle a refusé son repas à midi", "Il ne fait aucun effort"], correctIndex: 2 },
  { question: "B1 — « Je ... ai expliqué le soin » en parlant de M. Benali :", options: ["l'", "le", "les", "lui"], correctIndex: 3 },
  { question: "B1 — Au téléphone, vous n'avez pas compris le nom. Vous dites :", options: ["Pouvez-vous l'épeler, s'il vous plaît ?", "Quoi ?", "C'est pas grave", "Rappelez demain"], correctIndex: 0 },
  { question: "B1 — Une usagère refuse un soin. La meilleure réponse est :", options: ["Vous n'avez pas le choix", "Je comprends ; qu'est-ce qui vous gêne ? On peut le faire autrement ou plus tard", "Je le fais quand même", "Je vais le dire à votre famille"], correctIndex: 1 },
];

/** Explications du corrigé du positionnement, dans l'ordre des questions. */
export const FLE6674_QCM_DEBUT_EXPLICATIONS: string[] = [
  "L'âge s'exprime avec le verbe « avoir » : « elle a 87 ans » (chapitre 3).",
  "« 14h00-15h00 » indique le début et la fin d'une intervention d'une heure (chapitre 1, lecture du planning).",
  "« Bien » s'oppose à « mal » ; au passé composé, l'adverbe se place entre l'auxiliaire et le participe : « il a mal dormi » (chapitre 3).",
  "Le conditionnel de politesse « pourriez-vous » et « s'il vous plaît » rendent la demande polie (chapitres 3 et 5).",
  "« Hier » demande un temps du passé ; « se lever » se conjugue avec « être » : « il s'est levé » (chapitre 3).",
  "« RAS » = rien à signaler, abréviation courante des transmissions (chapitre 1).",
  "Une transmission décrit des faits observables et datés, sans jugement : « elle a refusé son repas à midi » (chapitre 2).",
  "« Expliquer quelque chose à quelqu'un » : le pronom complément indirect est « lui » (chapitre 3).",
  "Faire épeler un nom est la façon la plus sûre de bien le noter au téléphone (chapitre 4).",
  "L'usager a le droit de refuser : on écoute, on cherche ce qui le gêne et on propose une autre solution, puis on le note et on informe l'équipe (chapitre 5).",
];

export const FLE6674_QCM_FIN: AIQCMQuestion[] = [
  { question: "Dans un protocole, « Ne jamais relever seul un résident tombé » signifie :", options: ["Relever le résident rapidement", "Sécuriser, rassurer et appeler l'infirmière sans relever seul le résident", "Attendre la fin du service", "Appeler la famille d'abord"], correctIndex: 1 },
  { question: "Quelle transmission est correcte ?", options: ["08/02, 12h30 : M. Benali a mangé la moitié de son repas et a bu un verre d'eau. Joseph", "Il a encore rien mangé, comme d'hab", "Repas bof", "Il exagère avec la nourriture"], correctIndex: 0 },
  { question: "« Je ... ai aidée à s'habiller » en parlant de Mme Lefèvre :", options: ["lui", "leur", "l'", "y"], correctIndex: 2 },
  { question: "Pour déplacer un rendez-vous par écrit, il faut indiquer :", options: ["Seulement le nouveau jour", "Le prix de la consultation", "Le diagnostic", "L'ancien et le nouveau rendez-vous, puis demander une confirmation"], correctIndex: 3 },
  { question: "« Hier, quand je suis arrivé, il ... encore. »", options: ["dormait", "dort", "dormira", "a dormi demain"], correctIndex: 0 },
  { question: "Pendant la relève, l'infirmière dit : « pas de marche seul pour M. Durand ». Vous comprenez :", options: ["Il peut marcher seul", "Il ne doit pas marcher sans aide", "Il doit marcher toute la journée", "Il sort de l'établissement"], correctIndex: 1 },
  { question: "« Il en a marre » appartient au registre :", options: ["Soutenu", "Technique", "Familier", "Administratif"], correctIndex: 2 },
  { question: "Pour vérifier une information comprise au téléphone, vous dites :", options: ["D'accord, au revoir", "C'est bon", "Je verrai", "Si j'ai bien compris, vous partez du 15 au 19 février, c'est bien ça ?"], correctIndex: 3 },
  { question: "Pour argumenter avec bienveillance auprès d'une résidente, vous dites :", options: ["Je comprends ; est-ce que vous seriez d'accord si on essayait plus tard ?", "Vous devez obéir", "Si vous refusez, je pars", "Les autres le font, alors vous aussi"], correctIndex: 0 },
  { question: "Le secret professionnel et le partage d'informations entre professionnels sont encadrés notamment par :", options: ["Le Code de la route", "L'article L1110-4 du Code de la santé publique", "Le règlement intérieur de la cantine", "Aucun texte"], correctIndex: 1 },
];

export const FLE6674_EVAL_PACK: AIEvalPack = {
  qcmDebut: FLE6674_QCM_DEBUT,
  qcmFin: FLE6674_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin du jour 2) — une matinée chez M. Benali, cas fictif",
    contexte:
      "Joseph, aide à domicile chez Domicile Services Est (personnage et service fictifs), intervient chez M. Benali de 8h à 9h. Dans le cahier de liaison, l'infirmière a écrit : « Glycémie OK. Surveiller les pieds (diabète) ; signaler toute plaie. Hydratation : 1,5 L/j si possible. » À son arrivée, M. Benali dit qu'il a mal au talon gauche ; Joseph voit une petite rougeur. Le téléphone sonne : c'est la pharmacie qui veut confirmer la livraison de jeudi « entre quatorze et quinze heures ». M. Benali a bu un verre d'eau et refuse le deuxième.",
    questions: [
      { question: "Compréhension écrite : expliquez la consigne de l'infirmière en trois phrases simples (sans abréviation).", reponseAttendue: "La glycémie, c'est-à-dire le taux de sucre dans le sang, est normale. Il faut surveiller les pieds de M. Benali, car il est diabétique, et signaler toute plaie. Il faudrait qu'il boive un litre et demi d'eau par jour si possible.", points: 5 },
      { question: "Expression écrite : rédigez la transmission du jour dans le cahier de liaison (60 à 80 mots).", reponseAttendue: "Date, heure, signature ; faits : douleur au talon gauche signalée par M. Benali, petite rougeur observée ; un verre d'eau bu, deuxième verre refusé ; livraison de la pharmacie confirmée jeudi entre 14h et 15h ; action : information transmise au responsable de secteur pour l'infirmière ; aucun diagnostic, aucun jugement.", points: 5 },
      { question: "Compréhension orale : notez l'information de la pharmacie et la façon de la vérifier.", reponseAttendue: "Livraison jeudi entre 14h et 15h ; vérification par reformulation : « Si j'ai bien compris, vous livrez jeudi entre 14 heures et 15 heures, c'est bien ça ? » ; information notée dans le cahier de liaison.", points: 5 },
      { question: "Expression orale : que dites-vous à M. Benali pour l'encourager à boire, et à qui signalez-vous la rougeur ?", reponseAttendue: "Écoute et proposition, sans forcer : « Je comprends que vous n'ayez pas soif. Est-ce que vous préférez de l'eau fraîche, une tisane ou un peu plus tard ? Boire vous aide à vous sentir mieux. » ; la rougeur est signalée le jour même au responsable de secteur, qui informe l'infirmière ; Joseph ne soigne pas la plaie.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale (jour 3) — compréhension et expression écrites et orales, grille sur 100 points",
    exercices: [
      {
        titre: "Partie 1 — Compréhension écrite : lire un protocole et une transmission (C1, 25 points)",
        consigne: "Lisez l'extrait du protocole « prévention des fausses routes » de la Résidence Les Glycines (fictive) et la transmission du matin de Mme Lefèvre, puis répondez aux 10 questions de repérage (personnes concernées, consignes, interdictions, horaires, abréviations, action à faire).",
        reponseAttendue: "Grille : informations exactes repérées (10 questions × 2 points = 20 points) ; abréviations correctement expliquées (5 points). Acquis à partir de 18 / 25 ; en cours d'acquisition de 13 à 17 ; non acquis en dessous de 13.",
        points: 25,
      },
      {
        titre: "Partie 2 — Expression écrite : transmission ciblée et message de rendez-vous (C2, 25 points)",
        consigne: "À partir d'une situation fictive (refus du repas, rendez-vous de kinésithérapie à déplacer), rédigez une transmission ciblée (données, actions, résultats) puis un message d'au moins 80 mots pour proposer un nouveau rendez-vous à la famille.",
        reponseAttendue: "Grille : transmission datée, factuelle, structurée, signée (10 points) ; message de rendez-vous ≥ 80 mots avec dates et heures exactes, demande de confirmation et formules de politesse (10 points) ; correction de la langue : temps du passé, accords, pronoms, homophones (5 points). Acquis à partir de 18 / 25.",
        points: 25,
      },
      {
        titre: "Partie 3 — Compréhension orale : relève et appel téléphonique (C3, 25 points)",
        consigne: "Écoutez deux scripts lus par la formatrice : une relève orale (trois résidents) et un appel d'une famille. Complétez la grille de prise de notes, puis répondez aux questions (heures, consignes, demandes, personne à prévenir).",
        reponseAttendue: "Grille : prise de notes complète et organisée (10 points) ; réponses exactes aux questions (10 points) ; information transmise à la bonne personne (5 points). Acquis à partir de 18 / 25.",
        points: 25,
      },
      {
        titre: "Partie 4 — Expression orale : obtenir des renseignements et argumenter pour convaincre (C4, 25 points)",
        consigne: "Face à face en visio avec la formatrice (10 minutes) : section A, posez des questions à un résident qui arrive pour connaître ses habitudes de vie ; section B, convainquez avec bienveillance une résidente de participer à une activité ou de boire davantage, en respectant son choix.",
        reponseAttendue: "Grille : questions variées et correctes (6 points) ; écoute et reformulation (4 points) ; arguments adaptés, propositions, respect du consentement (8 points) ; correction grammaticale et lexique du secteur (4 points) ; aisance, prononciation, politesse (3 points). Acquis à partir de 18 / 25. Résultat global : acquis à partir de 70 / 100 avec au moins 13 / 25 dans chaque partie.",
        points: 25,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pack veille — réglementaire / métier / pédagogique et technologique (textes réels uniquement)
// ---------------------------------------------------------------------------
export const FLE6674_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000215460",
      titreLien: "Légifrance — loi n° 2002-2 du 2 janvier 2002 rénovant l'action sociale et médico-sociale",
      titre: "Droits des usagers des établissements et services sociaux et médico-sociaux",
      date: "Octobre 2026",
      commentaire: "La loi n° 2002-2 du 2 janvier 2002 a placé l'usager au centre de l'accompagnement. L'article L311-3 du Code de l'action sociale et des familles garantit notamment le respect de la dignité, de l'intégrité, de la vie privée, de l'intimité et de la sécurité, le libre choix des prestations, la recherche du consentement éclairé, la confidentialité des informations et l'accès à l'information. L'article L311-4 prévoit le livret d'accueil, la charte des droits et libertés et le contrat de séjour ou le document individuel de prise en charge.",
      exploitation: "Preuve : chapitre 5 (entretien avec un usager) et exercice 10 datés. Action : les droits de l'usager sont travaillés à l'oral (refus de soin, consentement, intimité) et dans les transmissions écrites.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072665/",
      titreLien: "Légifrance — Code de la santé publique, article L1110-4 ; Code pénal, articles 226-13 et 226-14",
      titre: "Secret professionnel et partage d'informations entre professionnels",
      date: "Octobre 2026",
      commentaire: "L'article L1110-4 du Code de la santé publique fixe le droit au respect de la vie privée et au secret des informations, et encadre l'échange et le partage d'informations entre professionnels qui participent à la prise en charge. La violation du secret professionnel est punie par l'article 226-13 du Code pénal ; l'article 226-14 prévoit les cas où la révélation est permise, notamment pour signaler des privations ou des sévices.",
      exploitation: "Preuve : chapitre 2 (écrits professionnels) et exercices 4 et 8. Action : chaque participant apprend ce qu'il écrit, ce qu'il n'écrit pas et à qui il transmet ; réponse type aux familles qui demandent des informations médicales.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006074069/",
      titreLien: "Légifrance — loi n° 2022-140 du 7 février 2022 (article L119-1 du Code de l'action sociale et des familles)",
      titre: "Définition légale de la maltraitance et signalement",
      date: "Novembre 2026",
      commentaire: "La loi n° 2022-140 du 7 février 2022 a introduit dans le Code de l'action sociale et des familles une définition de la maltraitance (article L119-1) : geste, parole, action ou défaut d'action qui compromet ou porte atteinte au développement, aux droits, aux besoins fondamentaux ou à la santé d'une personne en situation de vulnérabilité. Le 3977 est le numéro national d'écoute pour les situations de maltraitance des personnes âgées et des adultes en situation de handicap.",
      exploitation: "Preuve : chapitre 5 (signaler une situation préoccupante) et exercice 9. Action : distinguer faits, paroles et hypothèses ; rendre compte le jour même à son responsable ; numéro 3977 rappelé.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — arrêté du 8 septembre 2003 relatif à la charte des droits et libertés de la personne accueillie",
      titre: "Charte des droits et libertés de la personne accueillie",
      date: "Novembre 2026",
      commentaire: "La charte, remise avec le livret d'accueil, énonce notamment le principe de non-discrimination, le droit à une prise en charge adaptée, le droit à l'information, le libre choix, le consentement éclairé et la participation de la personne, le droit à la renonciation, le respect des liens familiaux, de la dignité et de l'intimité.",
      exploitation: "Preuve : chapitre 1 (documents du secteur) et chapitre 5. Action : lecture guidée de la charte en compréhension écrite ; vocabulaire des droits utilisé dans les jeux de rôle.",
    },
    {
      lien: "https://www.francecompetences.fr/recherche/rs/6674/",
      titreLien: "France Compétences — fiche RS6674",
      titre: "Certification RS6674 : compétences attestées, épreuves et date limite de délivrance",
      date: "Décembre 2026",
      commentaire: "La fiche RS6674 « Communiquer en français dans les secteurs du social et du médico-social (niveau B1) » (certificateur MYCENES CONSEIL, enregistrée le 27/06/2024) est arrivée à échéance ; la dernière délivrance possible est fixée au 27/12/2027. Les épreuves portent sur la compréhension écrite (E1), l'expression écrite (E2), le champ lexical et la grammaire (E3), la compréhension orale (E4) et l'expression orale (E5).",
      exploitation: "Preuve : programme et méthodes d'évaluation de la formation. Action : statut de la fiche vérifié avant chaque session et indiqué aux participants ; inscription à la certification planifiée avant la date limite de délivrance.",
    },
  ],
  metier: [
    {
      lien: "https://www.cnsa.fr/",
      titreLien: "CNSA — Caisse nationale de solidarité pour l'autonomie",
      titre: "Métiers de l'accompagnement des personnes âgées et des personnes handicapées",
      date: "Octobre 2026",
      commentaire: "La CNSA publie des informations sur les politiques de l'autonomie et sur les professionnels qui accompagnent les personnes âgées et les personnes en situation de handicap, à domicile et en établissement. Le portail public pour-les-personnes-agees.gouv.fr présente aux familles les aides (APA) et les structures (EHPAD, services à domicile).",
      exploitation: "Preuve : chapitre 3 (sigles institutionnels : APA, PCH, MDPH, EHPAD, SAAD, SSIAD). Action : les participants lisent une page du portail en compréhension écrite et expliquent une aide à une famille à l'oral.",
    },
    {
      lien: "https://candidat.francetravail.fr/metierscope/fiche-metier/K1302",
      titreLien: "France Travail — fiche métier « Assistance auprès d'adultes » (ROME K1302)",
      titre: "Activités de l'aide à domicile et de l'auxiliaire de vie : besoins de communication",
      date: "Novembre 2026",
      commentaire: "La fiche décrit les activités d'assistance auprès d'adultes : aide aux actes de la vie quotidienne, entretien du logement, courses, repas, accompagnement dans les sorties, transmission d'informations à l'entourage et à l'équipe. Ces activités demandent de lire un planning et des consignes, d'écrire dans un cahier de liaison et de communiquer avec la personne et sa famille.",
      exploitation: "Preuve : exercices 1, 4 et 7 (Joseph, aide à domicile). Action : situations de communication tirées des activités de la fiche métier pour l'entretien préalable et les jeux de rôle.",
    },
    {
      lien: "https://www.has-sante.fr/",
      titreLien: "HAS — recommandation « La bientraitance : définition et repères pour la mise en œuvre » (ANESM, 2008)",
      titre: "Bientraitance : une communication respectueuse au quotidien",
      date: "Novembre 2026",
      commentaire: "Cette recommandation, publiée par l'ANESM en 2008 et aujourd'hui diffusée par la HAS, décrit la bientraitance comme une culture du respect de la personne et de son histoire, de sa dignité et de sa singularité. La manière de parler à la personne, de l'informer et de rechercher son accord est au cœur de cette démarche.",
      exploitation: "Preuve : chapitre 5 (accueil, entretien, argumentation) et grille de l'exercice 10. Action : formules de politesse, vouvoiement, explications et recherche d'accord travaillées en jeu de rôle.",
    },
  ],
  technologique: [
    {
      lien: "https://www.coe.int/fr/web/common-european-framework-reference-languages",
      titreLien: "Conseil de l'Europe — CECRL et volume complémentaire (2020)",
      titre: "Descripteurs du niveau B1 : médiation et interaction en ligne",
      date: "Septembre 2026",
      commentaire: "Le volume complémentaire du CECRL publié par le Conseil de l'Europe en 2020 précise les descripteurs des niveaux A2 et B1 et ajoute des échelles pour la médiation et l'interaction en ligne. Ces descripteurs servent à formuler les objectifs, le positionnement et les grilles d'évaluation de la formation.",
      exploitation: "Preuve : QCM de positionnement A2 / B1 et grilles de l'évaluation finale. Action : descripteurs B1 repris dans le chapitre 1 et dans les grilles d'évaluation de l'oral.",
    },
    {
      lien: "https://apprendre.tv5monde.com/fr",
      titreLien: "TV5Monde — Apprendre le français",
      titre: "Ressources gratuites par niveau pour l'entraînement entre les séances",
      date: "Octobre 2026",
      commentaire: "TV5Monde propose des exercices gratuits classés par niveau du CECRL, à partir de vidéos et de documents authentiques, pour travailler la compréhension orale et écrite.",
      exploitation: "Preuve : ressources complémentaires de la formation. Action : parcours d'entraînement A2 et B1 conseillé à chaque participant selon son positionnement.",
    },
    {
      lien: "https://savoirs.rfi.fr/fr/apprendre-enseigner",
      titreLien: "RFI Savoirs — Apprendre et enseigner le français",
      titre: "Écouter l'actualité en français facile pour s'habituer aux voix et aux accents",
      date: "Novembre 2026",
      commentaire: "RFI Savoirs met à disposition le « Journal en français facile » et des exercices d'écoute : un entraînement quotidien court aide à s'habituer aux vitesses d'élocution et aux accents, compétence évaluée dans l'épreuve E4.",
      exploitation: "Preuve : chapitre 4 (comprendre à l'oral). Action : écoute quotidienne conseillée entre les séances ; script et questions utilisés en ouverture du jour 3.",
    },
    {
      lien: "https://www.cnil.fr/",
      titreLien: "CNIL — classes virtuelles et données personnelles",
      titre: "Classe virtuelle : enregistrement, image et données des participants",
      date: "Décembre 2026",
      commentaire: "En classe virtuelle, l'enregistrement d'une séance, l'image et la voix des participants et les productions déposées sur une plateforme sont des données personnelles : les participants sont informés, et les jeux de rôle tirés de situations professionnelles n'utilisent jamais les noms réels d'usagers.",
      exploitation: "Preuve : règles de la classe virtuelle présentées au jour 1. Action : personnages fictifs dans tous les exercices ; aucun enregistrement sans information préalable des participants.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedFLE6674AICaches(f: FormationInfo = FORMATION_FLE6674): void {
  try {
    setCachedContentPack(f, FLE6674_CONTENT_PACK);
    setCachedEvalPack(f, FLE6674_EVAL_PACK);
    setCachedVeillePack(f, FLE6674_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
