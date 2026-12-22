/**
 * Preset complet « BAC PRO Métiers de la logistique (RNCP40687) – apprentissage 1350 h »
 * — baccalauréat professionnel de niveau 4 du ministère de l'Éducation nationale, spécialité créée par
 * l'arrêté du 8 janvier 2025 (NOR MENE2500780A) ; fiche RNCP40687 (parcours certifiants depuis le 01/09/2025,
 * échéance le 31/08/2030), qui remplace le Bac pro Logistique (RNCP38302) ; première session d'examen en 2028.
 * 4 blocs professionnels (BC01 à BC04) et 9 blocs d'enseignement général (BC05 à BC13).
 * Préparé par apprentissage : 1 350 h sur 2 ans, 2 semaines en formation / 3 semaines en entreprise,
 * au CFA (Corbas) avec une part à distance pour certains apprentis.
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - Formation 1 350 h découpée selon le référentiel (voir `programme`)
 *  - AUCUN organisme ni apprenti pré-importé ; le formateur déjà saisi dans le dossier est conservé
 *  - Pack contenu : analyse des besoins, 10 mises en situation corrigées (diagnostic puis BC01 à BC04)
 *    puis 6 QCM de 10 questions (BC01, BC02, BC03, BC04, économie-droit, PSE)
 *  - Pack évaluation : QCM de positionnement début / fin, cas intermédiaire, évaluation finale sur le modèle
 *    des épreuves professionnelles (E21, E22, E31, E32, E33)
 *  - Pack veille (réglementaire / métier / technologique)
 * Fil rouge fictif : ALPIDIS LOGISTIQUE, prestataire logistique multi-clients (Saint-Quentin-Fallavier, Isère,
 * 92 salariés) ; salariés, clients et transporteurs fictifs. Les réponses propres à chaque apprenti sont
 * produites par `mdl40687Humanized.ts`.
 */
import type { FormationInfo, ReferentielAnalyse } from "@/types/qualiopi";
import type { AIContentPack, AIContentExercise } from "./aiContentPack";
import type { AIEvalPack, AIQCMQuestion } from "./aiEvalPack";
import type { AIVeillePack } from "./aiVeillePack";
import { setCachedContentPack } from "./aiContentPack";
import { setCachedPack as setCachedEvalPack } from "./aiEvalPack";
import { setCachedVeillePack } from "./aiVeillePack";
import { mdl40687Production, mdl40687SeanceCFA, mdl40687NoteExercice, mdl40687ExerciceGeneral } from "./mdl40687Humanized";

// ---------------------------------------------------------------------------
// Référentiel officiel (fiche France Compétences RNCP40687 et référentiel annexé à l'arrêté du 8 janvier 2025)
// ---------------------------------------------------------------------------
export const REFERENTIEL_MDL40687: ReferentielAnalyse = {
  code: "RNCP40687",
  type: "RNCP",
  intitule: "BAC PRO - Métiers de la logistique",
  niveau: 4,
  certificateur: "MINISTERE DE L'EDUCATION NATIONALE ET DE LA JEUNESSE",
  dateFinEnregistrement: "2030-08-31",
  actif: true,
  blocs: [
    { code: "RNCP40687BC01", intitule: "Réalisation des opérations logistiques dans un environnement sécurisé" },
    { code: "RNCP40687BC02", intitule: "Mise en oeuvre coordonnée des activités logistiques pour la satisfaction du client" },
    { code: "RNCP40687BC03", intitule: "Contribution responsable à l'efficacité des activités logistiques d'une organisation" },
    { code: "RNCP40687BC04", intitule: "Conduite en sécurité d'engins de manutention" },
    { code: "RNCP40687BC05", intitule: "Économie – Droit" },
    { code: "RNCP40687BC06", intitule: "Mathématiques" },
    { code: "RNCP40687BC07", intitule: "Prévention – santé – environnement" },
    { code: "RNCP40687BC08", intitule: "Langue vivante A" },
    { code: "RNCP40687BC09", intitule: "Langue vivante B" },
    { code: "RNCP40687BC10", intitule: "Français" },
    { code: "RNCP40687BC11", intitule: "Histoire-Géographie – Enseignement moral et civique" },
    { code: "RNCP40687BC12", intitule: "Arts appliqués et cultures artistiques" },
    { code: "RNCP40687BC13", intitule: "Éducation physique et sportive" },
  ],
  prerequis: "Aucun prérequis fixé par la fiche RNCP40687 ; prérequis d'entrée définis par l'organisme (voir fiche formation).",
  publicVise: "Élèves, apprentis, stagiaires de la formation continue, candidats individuels et candidats à la VAE.",
  codesRome: ["N1103", "N1303"],
  metiers: [
    "Opérateur polyvalent en logistique",
    "Agent logisticien",
    "Magasinier",
    "Magasinier cariste",
    "Préparateur de commandes",
    "Réceptionnaire",
    "Chef d'équipe logistique (après expérience)",
    "Gestionnaire de stocks (après expérience)",
  ],
  secteurs: [
    "Entreposage et prestation de services logistiques, industrie, transport et messagerie, distribution, organisations publiques et non marchandes (hôpitaux, associations)",
  ],
  modalitesEvaluation:
    "Baccalauréat professionnel (règlement d'examen, annexe IV de l'arrêté du 8 janvier 2025) : E1 épreuve scientifique et technique (E11 économie-droit, E12 mathématiques, coef. 2) ; E2 analyse de situations professionnelles (E21 mise en œuvre coordonnée des activités logistiques pour la satisfaction du client, ponctuel pratique 1 h 40, coef. 4 ; E22 contribution responsable à l'efficacité des activités logistiques, ponctuel écrit 3 h, coef. 5) ; E3 pratiques professionnelles (E31 réalisation des opérations logistiques dans un environnement sécurisé, CCF ou ponctuel oral 40 min, coef. 4 ; E32 conduite en sécurité d'engins de manutention R489 catégories 1B, 3 et 5, CCF ou ponctuel écrit et pratique 4 h 40, coef. 2 ; E33 PSE, écrit 2 h, coef. 1) ; E4 langues vivantes A et B (coef. 2 + 2) ; E5 français (écrit 3 h, coef. 2,5) et histoire-géographie-EMC (écrit 2 h 30, coef. 2,5) ; E6 arts appliqués (coef. 1) ; E7 EPS (coef. 1) ; évaluation du projet (points d'écart à 10 × 2). Mode CCF ou ponctuel selon l'habilitation du CFA au CCF. Diplôme obtenu avec une moyenne générale d'au moins 10/20 ; unités capitalisables (attestation de bloc). Première session : 2028.",
};

// ---------------------------------------------------------------------------
// Formation
// ---------------------------------------------------------------------------
export const FORMATION_MDL40687: FormationInfo = {
  intitule: "BAC PRO Métiers de la logistique (RNCP40687) – apprentissage 1350 h",
  codeRNCP: "RNCP40687",
  objectifs:
    "Formation certifiante.\nObjectif général : préparer par apprentissage le baccalauréat professionnel spécialité « Métiers de la logistique » (RNCP40687, niveau 4, ministère de l'Éducation nationale, arrêté du 8 janvier 2025) pour réaliser en sécurité les opérations logistiques (réception, stockage, préparation de commandes, expédition), les coordonner au service du client, contribuer de façon responsable à l'efficacité de la logistique, conduire en sécurité les engins de manutention et, après une première expérience, animer une petite équipe.\nÀ l'issue de la formation, l'apprenti(e) sera capable de :\n- BC01 — Réaliser des opérations logistiques dans un environnement sécurisé : positionner les activités logistiques dans la supply chain ; mettre en œuvre les règles de sécurité dans le cadre de la prévention des risques et des dangers ; préparer l'action de réception ; traiter les opérations de réception des produits selon les procédures ; mettre en stock les produits ; gérer le suivi des stocks.\n- BC02 — Mettre en œuvre de façon coordonnée les activités logistiques pour la satisfaction du client : répondre à la demande des clients internes et/ou externes ; optimiser les préparations de commandes ; contribuer au processus de logistique industrielle ; organiser une tournée de livraison ; traiter les retours des supports de charge et/ou des contenants ; confier l'expédition à un prestataire de transport externe.\n- BC03 — Contribuer de manière responsable à l'efficacité des activités logistiques d'une organisation : adapter le processus logistique selon le type de produit ou de flux ; mettre en œuvre le processus de traçabilité dans la chaîne logistique ; proposer des axes d'amélioration de l'activité logistique dans le cadre d'une démarche de responsabilité sociétale des entreprises (RSE) ; coordonner une petite équipe logistique.\n- BC04 — Conduire en sécurité des engins de manutention : mettre en service, en sécurité, un engin adapté à la situation professionnelle ; conduire et manœuvrer un engin de manutention (catégories 1B, 3 et 5 de la recommandation R489) ; effectuer les opérations de fin de poste.\n- BC05 à BC13 — Enseignements généraux : économie-droit, mathématiques, prévention-santé-environnement, langues vivantes A (niveau B1+) et B (niveau A2+), français, histoire-géographie et enseignement moral et civique, arts appliqués et cultures artistiques, éducation physique et sportive.",
  prerequis:
    "Avoir de 16 à 29 ans révolus (sans limite d'âge pour les personnes en situation de handicap) ; titulaire d'un CAP du secteur (Opérateur/opératrice logistique, Conducteur livreur…) ou sortie de seconde professionnelle ou générale, avec positionnement réglementaire permettant un parcours en 2 ans ; aptitude médicale à la conduite d'engins de manutention ; contrat d'apprentissage signé avec une entreprise ayant une activité logistique. Entretien et test de positionnement à l'entrée.",
  duree: "1350 heures",
  dureeSaisiePrioritaire: true,
  modalites: "mixte",
  tarif:
    "Formation par apprentissage : coût global de la formation 23 000 € pris en charge par l'OPCO de l'employeur selon le niveau de prise en charge (NPEC) fixé pour le RNCP40687 ; frais de premier équipement de l'apprenti : 500 € ; aucun frais pour l'apprenti.",
  programme:
    "MODULE 0 — ACCUEIL, INTÉGRATION ET MÉTHODOLOGIE DE L'ALTERNANCE (35 h)\nAccueil au CFA, règlement intérieur, référent handicap et médiateur de l'apprentissage ; positionnement et analyse des besoins ; le baccalauréat professionnel Métiers de la logistique (RNCP40687) : blocs de compétences, règlement d'examen, CCF et épreuves ponctuelles, première session 2028 ; livret d'apprentissage, livret de compétences et rôle du maître d'apprentissage ; sécurité au CFA et en entreprise ; présentation du fil rouge ALPIDIS LOGISTIQUE. Mise en situation : diagnostic de départ.\n\nBC01 — RÉALISATION DES OPÉRATIONS LOGISTIQUES DANS UN ENVIRONNEMENT SÉCURISÉ (210 h)\nLa supply chain : flux physiques, d'information et financiers, acteurs, positionnement d'une activité ; organisation d'un entrepôt ; prévention des risques et des dangers : principes généraux de prévention, document unique, plan de circulation, protocole de sécurité de chargement et de déchargement, manutention manuelle et TMS, incendie, EPI ; préparer la réception (rendez-vous, quais, documents, moyens) ; traiter la réception (contrôles quantitatifs et qualitatifs, réserves sur la lettre de voiture et confirmation dans les 3 jours, litiges, saisie WMS, quarantaine) ; mettre en stock (adressage, codification, charges admissibles, FIFO / FEFO, implantation ABC) ; gérer le suivi des stocks (inventaires, écarts, valorisation au CMUP, stock de sécurité, point de commande, rotation, couverture). Mises en situation : réception d'un camion avec anomalies ; mise en stock et suivi des stocks ; analyse d'une situation à risque (dossier prévention de l'E31).\n\nBC02 — MISE EN ŒUVRE COORDONNÉE DES ACTIVITÉS LOGISTIQUES POUR LA SATISFACTION DU CLIENT (190 h)\nClients internes et externes, niveau de service, traitement des demandes et des réclamations ; préparation de commandes (méthodes, outils : terminal RF, voice picking, pick-to-light, goods-to-person), optimisation, contrôle et emballage ; logistique industrielle (approvisionnement bord de ligne, kanban, juste-à-temps, kitting) ; tournée de livraison (ordre de tournée et de chargement, charge utile, taux de remplissage, temps de conduite, coût) ; retours des supports de charge et des contenants (palettes, échange, bons, logistique inverse) ; expédition par un prestataire (choix du transporteur, lettre de voiture, CMR, Incoterms 2020, suivi et litiges). Mises en situation : vague de préparation e-commerce ; approvisionnement bord de ligne et retours de supports ; tournée de livraison et choix d'un messager.\n\nBC03 — CONTRIBUTION RESPONSABLE À L'EFFICACITÉ DES ACTIVITÉS LOGISTIQUES D'UNE ORGANISATION (170 h)\nAdapter le processus au type de produit (produits dangereux : ADR, CLP, FDS ; produits alimentaires : DLC, DDM, lots ; produits fragiles, lourds) et de flux (e-commerce, cross-docking, saisonnalité) ; traçabilité (GS1, GTIN, SSCC, étiquette GS1-128, RFID, rappel de lot, RappelConso) ; indicateurs et amélioration continue (PDCA, 5S, lean, Ishikawa, Pareto) ; démarche RSE (ISO 26000, emballages et loi AGEC, déchets, énergie, transport) ; coordonner une petite équipe (planning, calcul d'effectif, briefing, aléas, accueil des intérimaires, communication). Mises en situation : rappel de lot et stockage de produits dangereux ; proposition RSE chiffrée et organisation de l'équipe.\n\nPROJET ET PRÉPARATION AUX ÉPREUVES (35 h)\nÉvaluation du projet, livret de compétences et dossier prévention de l'E31, entraînements aux épreuves E21 (pratique 1 h 40) et E22 (écrit 3 h), sujets blancs corrigés, bilan de parcours.\n\nBC04 — CONDUITE EN SÉCURITÉ D'ENGINS DE MANUTENTION (70 h)\nRéglementation (formation, autorisation de conduite, aptitude médicale, recommandation R489, CACES, vérifications générales périodiques) ; technologie et stabilité des chariots, plaque et abaque de charge ; vérifications de prise de poste ; conduite et manœuvres des chariots de catégories 1B, 3 et 5 (circulation, gerbage et dégerbage, chargement des véhicules) ; opérations de fin de poste et charge des batteries ; préparation du QCM de 100 questions et des épreuves pratiques de l'E32. Mise en situation : prise de poste et lecture de la plaque de charge.\n\nENSEIGNEMENTS GÉNÉRAUX (640 h)\nÉconomie-droit (60 h) ; mathématiques (100 h) ; prévention-santé-environnement (50 h) ; langue vivante A — anglais (90 h) ; langue vivante B (60 h) ; français (110 h) ; histoire-géographie et enseignement moral et civique (80 h) ; arts appliqués et cultures artistiques (40 h) ; éducation physique et sportive (50 h). Chaque enseignement est relié à des situations logistiques (palettisation et calculs, anglais du quai, écrits professionnels, géographie des flux, prévention des TMS).",
  methodesEvaluation:
    "Analyse des besoins, entretien et test de positionnement à l'entrée (10 questions ouvertes + QCM 10 questions) ; évaluations formatives : 10 mises en situation professionnelles corrigées (diagnostic de départ puis BC01 à BC04) et 6 QCM de 10 questions (BC01, BC02, BC03, BC04, économie-droit, PSE) ; exercices d'application à chaque période au CFA ; cas pratique intermédiaire en fin de première année ; livret de compétences et dossier prévention de l'E31 ; épreuves blanches (E21 pratique 1 h 40, E22 écrit 3 h, QCM R489 de 100 questions) ; test de positionnement de fin. Examen du baccalauréat professionnel, première session 2028 : épreuves E1 à E7 selon le règlement d'examen de l'arrêté du 8 janvier 2025, en contrôle en cours de formation ou en épreuves ponctuelles selon l'habilitation du CFA ; évaluation du projet ; diplôme obtenu avec une moyenne générale d'au moins 10/20. Livret d'apprentissage et visites en entreprise ; questionnaires de satisfaction à chaud et à froid.",
  moyensPedagogiques:
    "Formation au CFA de Corbas (salles de cours, plateau technique logistique avec racks, quai, chariots et terminaux, zone de conduite pour les catégories 1B, 3 et 5 de la R489) et part à distance pour certains apprentis (plateforme pédagogique, classes virtuelles, dépôts de travaux, QCM en ligne) ; étude de cas fil rouge ALPIDIS LOGISTIQUE (entreprise fictive de prestation logistique, 92 salariés) avec dossiers documentaires réalistes ; outils : WMS de démonstration, terminaux radiofréquence, tableur, fiches de stock, check-lists de réception et de prise de poste, plans de chargement, grilles de calcul de tournée, modèles de lettre de voiture et de réserves ; ressources officielles (Éduscol, France Compétences, INRS, Légifrance, GS1 France, ADEME). Livret d'apprentissage tripartite, entretiens de suivi avec l'apprenti et le maître d'apprentissage, visites en entreprise. Référent handicap : adaptation des supports, des rythmes et des postes, demande d'aménagement des épreuves de l'examen.",
  publicVise:
    "Apprentis de 16 à 29 ans révolus (sans limite d'âge pour les personnes en situation de handicap, les sportifs de haut niveau et les créateurs ou repreneurs d'entreprise) en contrat d'apprentissage dans une entreprise ayant une activité logistique (prestataire logistique, industrie, distribution, transport, organisation publique). Formation accessible aux personnes en situation de handicap : contacter le référent handicap pour étudier les adaptations.",
  delaiAcces:
    "Entrée après entretien, test de positionnement et signature du contrat d'apprentissage, au plus tard dans les 3 mois suivant le début d'exécution du contrat ; réponse à toute demande sous 48 heures ouvrées.",
  dateDebut: "2026-11-20",
  dateFin: "2028-10-13",
  lieu: "EVOLUTECH CFA – 23 rue des Hêtres, 69960 Corbas (part à distance pour certains apprentis)",
  nombreParticipants: "12",
  formateur: "Adam BOUZAIANE",
  rythmeAlternance: "2 semaines en formation / 3 semaines en entreprise",
  typeAction: "apprentissage",
  referentiel: REFERENTIEL_MDL40687,
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Comprendre la supply chain et situer son activité et son entreprise dans la chaîne logistique.",
  "Appliquer les règles de prévention des risques en entrepôt et constituer le dossier prévention de l'E31.",
  "Maîtriser la réception : contrôles, réserves au transporteur, saisie dans le WMS.",
  "Ranger et suivre les stocks : adressage, inventaires, écarts, seuils de réapprovisionnement.",
  "Préparer des commandes de façon fiable et productive et répondre aux demandes des clients.",
  "Organiser une tournée, gérer les retours de supports et confier les expéditions à un transporteur.",
  "Adapter les procédures aux produits (dangereux, alimentaires, fragiles) et assurer la traçabilité des lots.",
  "Proposer des améliorations chiffrées dans une démarche RSE et coordonner une petite équipe.",
  "Conduire en sécurité les chariots des catégories 1B, 3 et 5 de la R489 et obtenir l'autorisation de conduite.",
  "Se préparer aux épreuves du baccalauréat professionnel (E21, E22, E31, E32) et aux enseignements généraux.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins conduite avec chaque apprenti(e) avant l'entrée en formation (entretien d'admission, vérification des prérequis, test de positionnement, échange avec le maître d'apprentissage) fait apparaître un groupe d'apprentis aux parcours variés — CAP Opérateur/opératrice logistique, seconde professionnelle ou générale, CAP d'autres secteurs, premières expériences en intérim ou en magasin — accueillis dans des entreprises différentes (prestataires logistiques, plateformes alimentaires, magasins industriels, entrepôts e-commerce, négoce, messagerie, logistique hospitalière). Trois besoins sont partagés par l'ensemble du groupe.</p>
<ul>
  <li><strong>Sécuriser les opérations (BC01, BC04)</strong> : la réception, la gestion des stocks et la conduite des chariots sont pratiquées en entreprise sans méthode formalisée ; les règles de prévention et les réserves au transporteur sont mal connues.</li>
  <li><strong>Servir le client et maîtriser les flux (BC02)</strong> : la préparation de commandes est connue, mais l'optimisation, les tournées et le choix des transporteurs le sont peu.</li>
  <li><strong>Contribuer à l'efficacité et à la responsabilité de la logistique (BC03)</strong> : la traçabilité, les produits dangereux, la démarche RSE et la coordination d'équipe sont découvertes en entreprise.</li>
</ul>
<p>Les apprentis attendent des méthodes directement utilisables en entreprise, des calculs maîtrisés, l'obtention des CACES R489 et une préparation concrète aux épreuves du baccalauréat professionnel (première session 2028).</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Apprentis sans expérience logistique</strong> : fiches méthode (réception, check-lists, calculs de stock), exercices progressifs du cas guidé au cas autonome, tutorat renforcé pendant les premières semaines au CFA.</li>
  <li><strong>Apprentis titulaires d'un CAP du secteur</strong> : cas complexes (tournées, produits dangereux, amélioration chiffrée), rôle de binôme pendant les ateliers sur le plateau technique.</li>
  <li><strong>Alternance</strong> : chaque période au CFA se termine par une mission à réaliser en entreprise, validée avec le maître d'apprentissage dans le livret d'apprentissage ; les productions alimentent le livret de compétences de l'E31.</li>
  <li><strong>Part à distance</strong> : séances courtes et interactives, supports disponibles à l'avance sur la plateforme, assistance technique, prêt d'ordinateur si besoin.</li>
  <li><strong>Conduite d'engins</strong> : progression sur le plateau technique (1B, puis 3, puis 5), vérification préalable de l'aptitude médicale, entraînement au QCM R489.</li>
  <li><strong>Accessibilité et handicap</strong> : référent handicap présenté dès l'admission, supports adaptés, temps majoré pour les évaluations internes, aménagement des postes, demande d'aménagement des épreuves de l'examen.</li>
</ul>`;

/** 10 mises en situation (diagnostic de départ puis BC01 à BC04), corrigés formateur. */
export const MDL40687_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — Diagnostic de départ : mon parcours, mon entreprise d'apprentissage et mes objectifs de logisticien(ne)",
    consigne:
      "1. Présentez votre parcours (diplômes, classes suivies, expériences, stages) et ce qui vous a conduit vers la logistique. 2. Présentez votre entreprise d'apprentissage : activité, effectif, produits et flux traités, clients, surface et organisation de l'entrepôt, équipements (chariots, terminaux, WMS), règles de sécurité. 3. Listez les missions qui vous sont déjà confiées ou que vous avez observées. 4. Évaluez de 1 à 4 votre aisance sur chacun des blocs BC01 à BC04. 5. Concluez par 3 forces, 3 points de vigilance et 3 objectifs pour la formation, reliés aux épreuves (livret de compétences et dossier prévention de l'E31, E21, E22, QCM et conduite de l'E32).",
    reponseAttendue:
      "Parcours décrit de façon concrète et relié au projet professionnel.\nEntreprise présentée avec des données exactes : activité, effectif, produits, flux, équipements, organisation ; l'apprenti distingue ce qu'il sait de ce qu'il doit encore vérifier auprès de son maître d'apprentissage.\nMissions reliées aux blocs du référentiel (réception et stockage = BC01 ; préparation, tournées, expéditions = BC02 ; traçabilité, amélioration, équipe = BC03 ; conduite des chariots = BC04).\nAutoévaluation cohérente avec l'expérience décrite.\nForces, points de vigilance et objectifs tirés des constats, datés et reliés aux épreuves (E31 en CCF ou ponctuel selon l'habilitation du CFA, E21 pratique 1 h 40, E22 écrit 3 h, E32 QCM de 100 questions et conduite des catégories 1B, 3 et 5).\nBarème : parcours 3, entreprise 5, missions 4, autoévaluation 4, conclusion 4.",
    points: 20,
  },
  {
    titre: "Exercice 2 — BC01 : préparer et traiter la réception d'un camion avec anomalies",
    consigne:
      "ALPIDIS LOGISTIQUE (entreprise fictive, Saint-Quentin-Fallavier) attend le 12 janvier 2027 à 7 h 30 un semi-remorque du transporteur TRANS-ISÈRE (fictif) pour son client BRICO-ALPES : 26 palettes annoncées sur l'avis d'expédition. Le camion arrive à 8 h. Au déchargement, vous comptez 25 palettes ; la palette n° 18 a un film déchiré et 4 cartons écrasés (référence BA-PT250) ; l'étiquette SSCC d'une palette de pots de peinture est illisible. 1. Décrivez la préparation de la réception (documents, quai, moyens humains et matériels, sécurité). 2. Décrivez les contrôles quantitatifs et qualitatifs. 3. Rédigez les réserves à porter sur la lettre de voiture et indiquez comment et dans quel délai les confirmer. 4. Expliquez le traitement dans le WMS (réception partielle, quarantaine, étiquette illisible). 5. Rédigez le message au client BRICO-ALPES.",
    reponseAttendue:
      "Préparation : vérification du rendez-vous et du planning des quais, avis d'expédition et commande, quai et niveleur libres, moyens (chariot, transpalette, réceptionnaire), consignes du protocole de sécurité (calage du camion, zone d'attente du conducteur, EPI).\nContrôles : quantitatif (nombre de palettes et de colis, rapprochement avec l'avis d'expédition et le bon de livraison, scan des SSCC) et qualitatif (état des emballages et des films, produits endommagés, étiquetage) en présence du conducteur ; retard de 30 minutes noté.\nRéserves : écrites sur la lettre de voiture, précises et motivées, datées et contresignées par le conducteur, par exemple « 25 palettes reçues sur 26 annoncées ; palette n° 18 : film déchiré, 4 cartons réf. BA-PT250 écrasés » ; la mention « sous réserve de déballage » n'a aucune valeur. Confirmation au transporteur par acte extrajudiciaire ou lettre recommandée dans les 3 jours, non compris les jours fériés, qui suivent la réception (article L133-3 du Code de commerce) ; photos et dossier de litige.\nWMS : réception partielle (25 palettes), 4 cartons en emplacement de quarantaine ou de litige, contrôle du contenu de la palette à l'étiquette illisible puis réétiquetage, aucun rangement de produit douteux.\nMessage au client : faits, quantités, photos, mesures prises, attente de ses instructions ; ton professionnel.\nBarème : préparation 4, contrôles 4, réserves et confirmation 6, WMS 3, message 3.",
    points: 20,
  },
  {
    titre: "Exercice 3 — BC01 : mettre en stock et suivre les stocks d'un article",
    consigne:
      "Article BRICO-ALPES « Perceuse sans fil BA-18V », suivi au coût moyen unitaire pondéré (CMUP) recalculé après chaque entrée. Stock au 1er mars : 240 unités à 42 €. Mouvements : 6 mars sortie de 120 ; 10 mars entrée de 360 à 45 € ; 18 mars sortie de 300. Inventaire tournant du 31 mars : 176 unités comptées. Consommation moyenne : 25 unités par jour ouvré ; délai de réapprovisionnement : 6 jours ouvrés ; stock de sécurité : 3 jours de consommation. 1. Établissez la fiche de stock valorisée. 2. Calculez et analysez l'écart d'inventaire (quantité, valeur, pourcentage). 3. Calculez le stock de sécurité et le point de commande ; faut-il commander ? 4. Calculez le stock moyen du mois, la rotation et la couverture. 5. Proposez l'emplacement de stockage et les règles de rangement de cet article (rotation A).",
    reponseAttendue:
      "Fiche de stock : stock initial 240 × 42 € = 10 080 € ; sortie du 6 mars 120 × 42 € = 5 040 €, reste 120 unités (5 040 €) ; entrée du 10 mars 360 × 45 € = 16 200 €, stock 480 unités pour 21 240 €, CMUP = 44,25 € ; sortie du 18 mars 300 × 44,25 € = 13 275 €, stock théorique 180 unités pour 7 965 €.\nÉcart : 176 − 180 = − 4 unités, soit − 177 € (4 × 44,25) et 2,2 % du stock théorique ; causes à rechercher (erreur de préparation ou de saisie, casse non déclarée, vol), recomptage contradictoire, correction validée par le responsable.\nSeuils : stock de sécurité = 25 × 3 = 75 unités ; point de commande = 25 × 6 + 75 = 225 unités ; le stock de 176 est inférieur : la commande doit être déclenchée immédiatement.\nIndicateurs : stock moyen = (240 + 176) / 2 = 208 ; sorties du mois 420 ; rotation = 420 / 208 ≈ 2 ; couverture = 176 / 25 ≈ 7 jours ouvrés.\nRangement : article A placé près de la zone de préparation et des quais, à hauteur ergonomique pour le picking, réserve en hauteur dans le respect de la plaque de charge du rack ; adressage scanné ; règle FIFO.\nBarème : fiche de stock 6, écart 4, seuils 4, indicateurs 3, rangement 3.",
    points: 20,
  },
  {
    titre: "Exercice 4 — BC01 : analyser une situation à risque et proposer des mesures de prévention",
    consigne:
      "En zone de réception d'ALPIDIS LOGISTIQUE, les piétons traversent l'allée des chariots pour rejoindre le bureau de quai ; des palettes sont posées en bout d'allée et masquent la visibilité ; la semaine dernière, un cariste a freiné brusquement pour éviter un réceptionnaire. Les préparateurs soulèvent par ailleurs des seaux de peinture de 25 kg, plusieurs dizaines de fois par poste. 1. Identifiez les dangers, les situations dangereuses et les dommages possibles (tableau). 2. Évaluez chaque risque (gravité × fréquence, échelle de 1 à 4) et hiérarchisez. 3. Proposez des mesures en suivant les principes généraux de prévention. 4. Indiquez les documents et règles de l'entreprise concernés. 5. Rédigez le plan d'un écrit réflexif de 300 mots pour le dossier prévention de l'E31.",
    reponseAttendue:
      "Tableau : chariot en mouvement / piéton qui traverse / heurt, écrasement ; palettes en bout d'allée / visibilité réduite / collision ; charge de 25 kg / ports répétés et torsions / lombalgie, TMS ; produits en hauteur mal filmés / chute d'objet / blessure.\nÉvaluation : collision engin-piéton gravité 4 × fréquence 3 = 12 ; TMS gravité 3 × fréquence 4 = 12 ; chute d'objet 3 × 2 = 6 ; priorité aux risques cotés 12.\nMesures selon les principes généraux de prévention (Code du travail, art. L4121-2) : éviter (déplacer l'accès au bureau de quai), combattre à la source (interdire le stockage en bout d'allée), adapter le travail (table élévatrice, prise à hauteur), protections collectives (allée piétonne protégée par barrières, marquage, miroir) avant les EPI (chaussures, gilet), consignes et formation.\nDocuments : document unique d'évaluation des risques (art. R4121-1) mis à jour, plan de circulation, protocole de sécurité de chargement et de déchargement, accueil sécurité, consignes de manutention.\nÉcrit réflexif : situation vécue, analyse, protocole appliqué ou amélioré, ce que l'apprenti en retient ; conforme aux attendus de la situation 2 de l'E31 (dossier de 10 pages au plus).\nBarème : identification 5, évaluation 4, mesures 6, documents 2, écrit réflexif 3.",
    points: 20,
  },
  {
    titre: "Exercice 5 — BC02 : organiser et optimiser une vague de préparation de commandes e-commerce",
    consigne:
      "Vague du matin pour CAPSANTÉ (client fictif, parapharmacie) : 480 commandes, 1 150 lignes, 6 préparateurs ; productivité observée en préparation par commande : 95 lignes par heure et par préparateur ; démarrage à 9 h, pause de 20 minutes ; enlèvement par le messager à 15 h. La veille, 9 erreurs ont été constatées sur 1 150 lignes. 1. Calculez le temps de préparation nécessaire et l'heure de fin prévisible : l'enlèvement est-il tenu ? 2. Une préparation par lot avec put-to-light augmenterait la productivité de 25 % : calculez le nouveau temps. 3. Calculez le taux d'erreur et proposez des contrôles. 4. Indiquez les règles d'emballage et de calage des produits. 5. Rédigez la réponse à une cliente qui a reçu un mauvais produit.",
    reponseAttendue:
      "Temps : 1 150 / 95 = 12,1 heures de préparation ; avec 6 préparateurs, 12,1 / 6 ≈ 2,02 h, soit environ 2 h 01 ; avec la pause, fin vers 11 h 21 : l'enlèvement de 15 h est largement tenu (planification à rebours : fin de l'emballage avant 14 h 30).\nPar lot : 95 × 1,25 = 118,75 lignes/h ; 1 150 / 118,75 ≈ 9,7 heures, soit environ 1 h 37 à 6 préparateurs ; gain ≈ 2,4 heures de travail par vague ; regroupement des petites commandes, parcours unique, tri par put-to-light.\nErreurs : 9 / 1 150 × 100 = 0,78 % ; contrôles : scan de l'emplacement et du produit, pesée du colis comparée au poids théorique, contrôle renforcé des références proches, analyse des causes (implantation, étiquetage).\nEmballage : carton adapté au volume, calage (papier, coussins), produits liquides fermés et protégés, étiquette transporteur lisible, bordereau.\nRéponse : excuses, solution (renvoi immédiat du bon produit, retour gratuit), explication sobre, ton professionnel ; recherche de la cause dans le WMS.\nBarème : temps et heure de fin 6, méthode par lot 4, erreurs et contrôles 4, emballage 3, réponse 3.",
    points: 20,
  },
  {
    titre: "Exercice 6 — BC02 : approvisionner une ligne de production et gérer les retours de supports",
    consigne:
      "1. MÉCAVALLÉE (client fictif, usine de Bourgoin-Jallieu) consomme 1 200 pièces d'une référence par jour, sur 8 heures de production, en bacs de 50 pièces ; le délai de réapprovisionnement d'un bac est de 4 heures et la sécurité retenue d'1 heure. Calculez le nombre de cartes kanban et expliquez le fonctionnement du flux tiré. 2. Organisez les tournées internes : 3 tournées par jour, combien de bacs par tournée ? 3. Semaine 12 : ALPIDIS a expédié 140 palettes Europe avec un transporteur ; il en a rendu 118, dont 9 cassées ou non conformes. Calculez le solde dû et sa valeur (valeur conventionnelle de 10 € par palette). 4. Décrivez le contrôle et le tri des palettes rendues et le rôle du bon d'échange. 5. Proposez une règle de gestion des bacs vides retournés par l'usine.",
    reponseAttendue:
      "Kanban : consommation horaire 1 200 / 8 = 150 pièces ; nombre de cartes = (150 × (4 + 1)) / 50 = 15 cartes ; la carte accompagne le bac plein, revient au magasin quand le bac est vide et déclenche son réapprovisionnement : on ne produit et ne livre que ce qui est consommé (flux tiré).\nTournées : 1 200 / 50 = 24 bacs par jour, soit 8 bacs par tournée (milk run à heures fixes).\nPalettes : 118 − 9 = 109 palettes acceptées ; solde dû = 140 − 109 = 31 palettes, soit 31 × 10 € = 310 €.\nContrôle : état des planches et des dés, marquages, propreté ; palettes cassées refusées et notées ; bon d'échange daté, signé par le conducteur, indiquant les quantités remises et rendues ; compte de palettes par transporteur mis à jour.\nBacs vides : comptage au retour, nettoyage, contrôle des étiquettes kanban, remise en circulation, signalement des bacs manquants.\nBarème : kanban 6, tournées 3, solde 4, contrôle et bon d'échange 4, bacs 3.",
    points: 20,
  },
  {
    titre: "Exercice 7 — BC02 : organiser une tournée de livraison et confier une expédition à un messager",
    consigne:
      "1. Tournée en compte propre avec un porteur de 19 t (capacité 18 palettes, charge utile suffisante) pour 4 magasins BRICO-ALPES : Villefontaine 3 palettes, Bourgoin-Jallieu 5, Voiron 4, Vienne 4 (7,2 t au total). Distances indicatives de l'exercice : départ – Villefontaine 10 km, Villefontaine – Bourgoin 12 km, Bourgoin – Voiron 50 km, Voiron – Vienne 90 km, Vienne – retour 35 km ; vitesse moyenne 60 km/h ; 30 minutes de déchargement par magasin. Calculez le taux de remplissage, la durée de la tournée et son coût (1,10 € par km et 35 € par heure de conducteur). 2. Indiquez l'ordre de chargement. 3. Vérifiez le respect des règles de temps de conduite. 4. CAPSANTÉ expédie 120 colis : offre A 6,20 € par colis (1,5 % de retards), offre B 180 € de forfait + 4,10 € par colis (2 % de retards), offre C 5,40 € par colis (6 % de retards). Choisissez et justifiez. 5. Listez les documents et les contrôles de l'expédition.",
    reponseAttendue:
      "Remplissage : 16 / 18 = 88,9 % ; distance totale 10 + 12 + 50 + 90 + 35 = 197 km ; conduite 197 / 60 ≈ 3,28 h ≈ 3 h 17 ; déchargements 4 × 30 min = 2 h ; durée totale ≈ 5 h 17 (arrondie à 5,25 h pour le coût) ; coût = 197 × 1,10 = 216,70 € + 5,25 × 35 = 183,75 €, soit environ 400,45 €.\nChargement dans l'ordre inverse des livraisons : Vienne au fond, puis Voiron, Bourgoin, Villefontaine à l'arrière ; répartition des charges, arrimage.\nTemps de conduite : conduite continue inférieure à 4 h 30, donc pas de pause obligatoire au titre de la conduite (règlement (CE) n° 561/2006 : 9 h par jour, pause de 45 min après 4 h 30) ; respect de la durée du travail.\nMessager : A = 120 × 6,20 = 744 € ; B = 180 + 120 × 4,10 = 672 € ; C = 120 × 5,40 = 648 € mais 6 % de retards, incompatible avec la promesse client ; choix de B (bon compromis prix et qualité) ; seuil d'intérêt de B face à A : 180 / 2,10 ≈ 86 colis.\nDocuments et contrôles : lettre de voiture, bordereau d'expédition, étiquettes transporteur, contrôle du nombre de colis remis, signature à l'enlèvement, suivi et preuve de livraison ; CMR et Incoterm pour l'international.\nBarème : calculs de tournée 6, chargement 3, temps de conduite 3, choix du messager 5, documents 3.",
    points: 20,
  },
  {
    titre: "Exercice 8 — BC03 : adapter le stockage aux produits dangereux et gérer un rappel de lot",
    consigne:
      "1. GOURMETS DU RHÔNE (client fictif, épicerie fine) demande le retrait du lot L26-1108 de biscuits aux amandes (allergène non mentionné sur l'étiquette). ALPIDIS a reçu 84 cartons de ce lot le 15 novembre ; 52 ont été expédiés vers 7 magasins ; 32 sont en stock, dont 6 en zone de picking. Décrivez les actions immédiates, la traçabilité aval et l'information du client. 2. Expliquez la différence entre DLC et DDM et la règle de sortie à appliquer. 3. CAPSANTÉ confie à ALPIDIS une nouvelle référence d'aérosols : précisez les informations à rechercher (étiquetage, fiche de données de sécurité) et les règles de stockage. 4. Expliquez le rôle des identifiants GS1 (GTIN, SSCC, numéro de lot) dans la traçabilité. 5. Proposez une amélioration de la procédure de rappel.",
    reponseAttendue:
      "Rappel : blocage immédiat du lot dans le WMS (statut bloqué, aucune préparation possible), retrait des 6 cartons du picking et regroupement des 32 cartons en zone de quarantaine identifiée ; traçabilité aval : liste des 52 cartons expédiés par magasin à partir des SSCC, des bons de livraison et de l'historique du WMS ; transmission immédiate au client, qui décide du rappel, informe les autorités et publie si nécessaire sur RappelConso ; organisation des retours et de la destruction selon ses instructions ; compte rendu horodaté.\nDLC (« à consommer jusqu'au ») : date impérative, produit non vendable après ; DDM (« à consommer de préférence avant ») : qualité optimale, produit consommable après ; sortie selon la règle FEFO (premier périmé, premier sorti).\nAérosols : pictogrammes de danger CLP, étiquetage de transport ADR (classe 2), fiche de données de sécurité (rubriques sur le stockage, la manipulation, les incompatibilités) ; stockage dans la cellule dédiée, à l'abri de la chaleur et des sources d'ignition, séparé des produits incompatibles et éloigné du local de charge des batteries ; consignes affichées ; respect des règles de l'installation classée.\nGS1 : GTIN = identification du produit ; SSCC = identification unique de l'unité logistique ; numéro de lot = identification d'une production ; enregistrés à la réception et à l'expédition, ils permettent la traçabilité amont et aval (un pas en amont, un pas en aval).\nAmélioration : exercice de rappel chronométré, saisie systématique des lots à la réception, éditions préparées dans le WMS, liste de contacts à jour.\nBarème : rappel 7, DLC-DDM 3, aérosols 4, GS1 3, amélioration 3.",
    points: 20,
  },
  {
    titre: "Exercice 9 — BC03 : proposer une amélioration RSE chiffrée et coordonner une petite équipe",
    consigne:
      "1. ALPIDIS filme 4 200 palettes par mois avec 280 g de film par palette, acheté 2,60 € le kg. Un film pré-étiré permettrait d'utiliser 150 g par palette, à 3,40 € le kg. Calculez la réduction de plastique (mensuelle et annuelle) et l'économie financière. 2. Présentez les autres conditions de réussite et les limites de cette proposition. 3. Lundi, l'équipe préparation doit traiter 2 400 lignes ; productivité de 100 lignes par heure ; poste de 7 heures de travail effectif. Calculez l'effectif nécessaire. 4. Un préparateur est absent : proposez une organisation et l'accueil d'un intérimaire. 5. Rédigez le contenu du briefing de prise de poste.",
    reponseAttendue:
      "Plastique : (280 − 150) × 4 200 = 546 000 g, soit 546 kg par mois et 6 552 kg ≈ 6,55 t par an. Coût actuel : 4 200 × 0,28 × 2,60 = 3 057,60 € par mois ; coût futur : 4 200 × 0,15 × 3,40 = 2 142,00 € par mois ; économie : 915,60 € par mois, soit 10 987,20 € par an.\nConditions et limites : test de stabilité des palettes sur une période d'essai, réglage de la filmeuse, formation des opérateurs, accord des clients, coût unitaire du film plus élevé ; démarche RSE (réduction des déchets plastiques, loi AGEC), suivi par un indicateur (grammes de film par palette).\nEffectif : 2 400 / 100 = 24 heures de préparation ; 24 / 7 ≈ 3,4, soit 4 préparateurs.\nAbsence : demande d'un intérimaire ou réaffectation d'un réceptionnaire après la vague de réception, priorisation des commandes selon les heures d'enlèvement ; accueil de l'intérimaire : visite, consignes de sécurité, EPI, binôme, vérification de son autorisation de conduite s'il doit conduire.\nBriefing : objectifs du jour, priorités et horaires d'enlèvement, consignes de sécurité, répartition des tâches, point sur les indicateurs de la veille, écoute des remarques ; communication claire et respectueuse.\nBarème : calculs RSE 6, conditions et limites 3, effectif 4, absence et accueil 4, briefing 3.",
    points: 20,
  },
  {
    titre: "Exercice 10 — BC04 : mise en service, lecture de la plaque de charge et fin de poste d'un chariot de catégorie 3",
    consigne:
      "Vous devez gerber au niveau 4 d'un rack (hauteur de levée 4 500 mm) une palette de 1 800 kg dont le centre de gravité est à 600 mm du talon des fourches, avec un chariot élévateur en porte-à-faux (catégorie 3 de la R489) d'ALPIDIS. Extrait de la plaque de charge : 2 500 kg à 500 mm jusqu'à 3 300 mm de levée ; 2 000 kg à 500 mm jusqu'à 4 500 mm ; 1 600 kg à 600 mm jusqu'à 4 500 mm. 1. Rappelez les conditions pour être autorisé(e) à conduire ce chariot. 2. Établissez la check-list des vérifications de prise de poste. 3. Lisez la plaque de charge : l'opération est-elle possible ? Que faites-vous ? 4. Rappelez les règles de circulation et de gerbage. 5. Décrivez les opérations de fin de poste et de charge de la batterie.",
    reponseAttendue:
      "Conditions : formation adéquate (Code du travail, art. R4323-55), autorisation de conduite délivrée par l'employeur (art. R4323-56, arrêté du 2 décembre 1998) fondée sur l'aptitude médicale, le contrôle des connaissances et du savoir-faire (CACES R489 catégorie 3 recommandé, valable 5 ans) et la connaissance des lieux et des instructions.\nPrise de poste : état général et propreté, pneumatiques, fourches, tablier, chaînes et mât, fuites, protège-conducteur, freins de service et de stationnement, direction, avertisseur et feux, ceinture, niveau de charge de la batterie ; tout défaut est signalé et le chariot n'est pas utilisé.\nPlaque : à 4 500 mm et 600 mm de centre de charge, la capacité est de 1 600 kg ; 1 800 kg dépasse cette capacité : opération refusée ; solution : stocker la palette à un niveau plus bas où la capacité est suffisante, ou fractionner la charge, en informant le chef d'équipe.\nCirculation et gerbage : vitesse adaptée, charge basse et mât incliné en arrière en circulation, marche arrière si la charge masque la vue, avertisseur aux intersections, priorité aux piétons, jamais de passager ; arrêt face au rack, levée à l'arrêt, contrôle de l'alignement et de la stabilité, dépose puis descente des fourches avant de repartir.\nFin de poste : stationnement sur l'emplacement prévu, hors des passages, fourches au sol, frein serré, clé retirée ; charge de la batterie dans le local dédié et ventilé, sans flamme ni étincelle, avec les EPI prévus ; signalement des anomalies ; vérifications générales périodiques semestrielles réalisées par une personne qualifiée.\nBarème : conditions 4, prise de poste 4, plaque de charge 5, circulation et gerbage 4, fin de poste 3.",
    points: 20,
  },
];

// ---------------------------------------------------------------------------
// QCM par bloc (10 questions chacun)
// Format lu par le générateur d'exercices : « 1) … A) …   B) …   C) …   D) … » + « 1-B  2-C … ».
// Aucune lettre A, B, C ou D suivie d'une parenthèse fermante dans les énoncés ni les options.
// ---------------------------------------------------------------------------
type Q = [question: string, options: [string, string, string, string], correct: 0 | 1 | 2 | 3];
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

const QCM_BC01: Q[] = [
  ["La supply chain regroupe :", ["Les seuls transports routiers", "L'ensemble des flux physiques, d'information et financiers du fournisseur au client final", "Le seul stockage en entrepôt", "La comptabilité de l'entreprise"], 1],
  ["Les réserves pour avarie sur une livraison doivent être écrites :", ["Sur la lettre de voiture, de façon précise et motivée", "Sur un post-it collé au colis", "Seulement par téléphone", "Uniquement si le conducteur est d'accord"], 0],
  ["La confirmation des réserves au transporteur se fait par lettre recommandée ou acte extrajudiciaire dans un délai de :", ["24 heures", "1 mois", "8 jours ouvrés", "3 jours, non compris les jours fériés"], 3],
  ["La mention « sous réserve de déballage » :", ["Suffit pour être indemnisé", "Est obligatoire", "N'a aucune valeur juridique", "Remplace la lettre de voiture"], 2],
  ["La règle FEFO signifie :", ["Premier entré, premier sorti", "Premier périmé, premier sorti", "Dernier entré, premier sorti", "Le plus lourd sort en premier"], 1],
  ["Avec une consommation de 25 unités par jour, un délai de réapprovisionnement de 6 jours et un stock de sécurité de 75 unités, le point de commande est de :", ["225 unités", "150 unités", "75 unités", "300 unités"], 0],
  ["Un inventaire tournant consiste à :", ["Compter tout le stock une fois par an", "Fermer l'entrepôt pour compter", "Compter une partie des références à intervalles réguliers tout au long de l'année", "Faire tourner les palettes dans les racks"], 2],
  ["Le document unique d'évaluation des risques professionnels :", ["Est facultatif", "Recense les risques et les actions de prévention de l'entreprise", "Concerne seulement les bureaux", "Est rédigé par le transporteur"], 1],
  ["Parmi les mesures de prévention, on privilégie d'abord :", ["Les équipements de protection individuelle", "Les sanctions", "Les affiches", "La suppression du risque et les protections collectives"], 3],
  ["Lors d'un déchargement, le protocole de sécurité organise :", ["Les relations entre l'entreprise d'accueil et le transporteur pour l'opération", "Les horaires de la cantine", "Le prix du transport", "Les congés des caristes"], 0],
];

const QCM_BC02: Q[] = [
  ["Une ligne de commande correspond à :", ["Un colis", "Une référence demandée avec sa quantité", "Une palette complète", "Un camion"], 1],
  ["Pour 1 150 lignes et une productivité de 95 lignes par heure, il faut environ :", ["5,2 heures de préparation", "9,5 heures de préparation", "12,1 heures de préparation", "21 heures de préparation"], 2],
  ["La préparation par lot consiste à :", ["Préparer une seule commande à la fois", "Préparer plusieurs commandes en un seul parcours puis les trier", "Préparer uniquement les palettes complètes", "Laisser le client préparer sa commande"], 1],
  ["Le principe « produit vers homme » désigne :", ["Un préparateur qui parcourt les allées", "Un client qui vient chercher sa commande", "Un livreur qui va chez le client", "Un système qui amène les produits au poste du préparateur"], 3],
  ["Un kanban sert à :", ["Déclencher le réapprovisionnement d'après la consommation réelle", "Facturer le client", "Calculer le salaire des caristes", "Étiqueter les colis e-commerce"], 0],
  ["Dans une tournée, le camion est chargé :", ["Dans l'ordre des livraisons", "Au hasard", "Dans l'ordre inverse des livraisons", "Par ordre alphabétique des clients"], 2],
  ["Le taux de remplissage d'un camion de 18 palettes chargé de 16 palettes est d'environ :", ["88,9 %", "16 %", "112 %", "50 %"], 0],
  ["Selon le règlement (CE) n° 561/2006, après 4 h 30 de conduite, le conducteur prend une pause d'au moins :", ["15 minutes", "45 minutes", "2 heures", "Aucune pause"], 1],
  ["Les dimensions de la palette Europe EPAL sont :", ["1 000 × 1 000 mm", "1 200 × 1 000 mm", "800 × 600 mm", "1 200 × 800 mm"], 3],
  ["Pour un transport routier international de marchandises, on utilise :", ["La lettre de voiture CMR", "Le bon de commande", "La facture d'électricité", "Le contrat de travail"], 0],
];

const QCM_BC03: Q[] = [
  ["La DDM indique :", ["Une date impérative au-delà de laquelle le produit est interdit", "Une date de qualité optimale, le produit restant consommable après", "La date de fabrication", "La date de livraison"], 1],
  ["Le SSCC est :", ["Le code d'un produit en magasin", "Le numéro de lot du fabricant", "L'identifiant unique d'une unité logistique, sur 18 chiffres", "Le numéro de la lettre de voiture"], 2],
  ["La traçabilité alimentaire repose notamment sur le principe :", ["« Un pas en amont, un pas en aval »", "« Premier arrivé, premier servi »", "« Zéro stock »", "« Juste à temps »"], 0],
  ["Pour stocker un produit dangereux, la première source d'information est :", ["Le bon de livraison", "La facture", "Le catalogue commercial", "La fiche de données de sécurité"], 3],
  ["En cas de rappel d'un lot, la première action dans l'entrepôt est :", ["Vendre rapidement le stock restant", "Bloquer le lot dans le WMS et l'isoler", "Attendre la fin du mois", "Détruire tout le stock de la référence"], 1],
  ["La norme ISO 26000 porte sur :", ["La responsabilité sociétale des organisations", "La conduite des chariots", "La comptabilité", "La sécurité incendie uniquement"], 0],
  ["Remplacer 280 g de film par 150 g par palette sur 4 200 palettes par mois économise :", ["130 kg par mois", "1 176 kg par mois", "546 kg par mois", "4 200 kg par mois"], 2],
  ["Le cycle PDCA signifie :", ["Prévoir, Dépenser, Compter, Arrêter", "Planifier, Dérouler, Contrôler, Améliorer (Plan, Do, Check, Act)", "Prix, Délai, Coût, Achat", "Palette, Demi-palette, Colis, Article"], 1],
  ["Pour 2 400 lignes à 100 lignes par heure et des postes de 7 heures, l'effectif nécessaire est de :", ["2 personnes", "3 personnes", "24 personnes", "4 personnes"], 3],
  ["Lors de l'accueil d'un intérimaire, le chef d'équipe :", ["Le laisse découvrir seul le site", "Lui présente les consignes de sécurité, son poste et un binôme", "Lui confie directement un chariot sans vérification", "Lui demande de venir le lendemain"], 1],
];

const QCM_BC04: Q[] = [
  ["Pour conduire un chariot élévateur, le salarié doit disposer :", ["D'un permis B", "D'une autorisation de conduite délivrée par l'employeur", "D'une simple carte d'accès", "D'aucun document"], 1],
  ["Le CACES de la recommandation R489 est valable :", ["5 ans", "1 an", "10 ans", "Toute la vie"], 0],
  ["La catégorie 5 de la R489 concerne :", ["Les transpalettes à conducteur porté", "Les chariots tous terrains", "Les chariots élévateurs à mât rétractable", "Les grues auxiliaires"], 2],
  ["La catégorie 3 de la R489 concerne :", ["Les gerbeurs", "Les chariots élévateurs en porte-à-faux de capacité inférieure ou égale à 6 000 kg", "Les chariots à mât rétractable", "Les nacelles"], 1],
  ["Les vérifications générales périodiques des chariots ont lieu :", ["Tous les 5 ans", "Une fois à l'achat seulement", "Tous les mois par le cariste", "Tous les 6 mois"], 3],
  ["La plaque de charge indique :", ["La capacité du chariot selon la hauteur de levée et le centre de charge", "Le prix du chariot", "La vitesse maximale", "Le nom du cariste"], 0],
  ["En circulation avec une charge, les fourches doivent être :", ["Levées au maximum", "Basses, mât incliné vers l'arrière", "Inclinées vers l'avant", "Écartées au maximum"], 1],
  ["Si la charge masque la vue vers l'avant, le cariste :", ["Accélère", "Lève la charge pour voir dessous", "Circule en marche arrière", "Demande à un piéton de monter sur le chariot"], 2],
  ["En fin de poste, le chariot est stationné :", ["Fourches levées devant une issue de secours", "En pente, moteur allumé", "Sur un passage piéton", "Fourches au sol, frein serré, clé retirée, sur l'emplacement prévu"], 3],
  ["Le QCM théorique de la sous-épreuve E32 comporte :", ["100 questions en deux parties de 1 h 15", "20 questions en 30 minutes", "Un oral de 10 minutes", "Une dissertation"], 0],
];

const QCM_ECODROIT: Q[] = [
  ["Un contrat est valable si les parties sont :", ["Mineures et non représentées", "Capables, consentantes, avec un contenu licite et certain", "D'accord oralement uniquement", "Inscrites au registre du commerce"], 1],
  ["Le contrat d'apprentissage est :", ["Un contrat de travail en alternance", "Un stage non rémunéré", "Un contrat de prestation de services", "Un contrat d'intérim"], 0],
  ["La durée légale du travail à temps plein est de :", ["39 heures par semaine", "40 heures par semaine", "35 heures par semaine", "32 heures par semaine"], 2],
  ["La durée quotidienne maximale de travail d'un salarié majeur est, en principe, de :", ["8 heures", "12 heures", "14 heures", "10 heures"], 3],
  ["Un prestataire logistique :", ["Réalise des opérations logistiques pour le compte de ses clients", "Fabrique les produits qu'il stocke", "Vend uniquement aux particuliers", "Est toujours une entreprise publique"], 0],
  ["Le donneur d'ordre est :", ["Le transporteur", "Le client qui confie une prestation", "Le salarié", "L'assureur"], 1],
  ["Le RGPD protège :", ["Les marques déposées", "Les palettes", "Les données personnelles", "Les prix des fournisseurs"], 2],
  ["Le comité social et économique est mis en place à partir de :", ["50 salariés", "300 salariés", "1 salarié", "11 salariés"], 3],
  ["Externaliser sa logistique, c'est :", ["La confier à un prestataire extérieur", "La supprimer", "La délocaliser obligatoirement à l'étranger", "La confier à ses clients"], 0],
  ["Dans l'épreuve E11, le candidat doit notamment :", ["Conduire un chariot", "Exploiter des documents et rédiger une réponse argumentée", "Préparer une commande", "Présenter un oral en anglais"], 1],
];

const QCM_PSE: Q[] = [
  ["Les TMS touchent principalement :", ["Les poumons", "Les muscles, tendons et nerfs des membres et du dos", "La peau uniquement", "Les yeux"], 1],
  ["Un accident du travail doit être déclaré par l'employeur à la caisse d'assurance maladie dans un délai de :", ["48 heures", "1 mois", "1 an", "Aucun délai"], 0],
  ["La démarche d'analyse en PSE commence par :", ["La sanction", "Le choix d'une solution", "L'observation de la situation et l'identification du problème", "Le calcul d'un coût"], 2],
  ["Face à un accident, l'ordre des actions est :", ["Secourir, protéger, alerter", "Alerter, secourir, protéger", "Ne rien faire", "Protéger, alerter, secourir"], 3],
  ["Le numéro d'urgence européen est :", ["112", "17", "3615", "118"], 0],
  ["Le travail en horaires décalés peut perturber :", ["La couleur des yeux", "Le rythme veille-sommeil et l'alimentation", "La taille", "Le groupe sanguin"], 1],
  ["Pour prévenir le risque chimique, on consulte :", ["Le planning", "Le bon de livraison", "L'étiquette CLP et la fiche de données de sécurité", "Le plan de chargement"], 2],
  ["Une protection collective contre le bruit est par exemple :", ["Des bouchons d'oreilles", "Un casque audio de musique", "Une pause café", "Un capotage de la machine bruyante"], 3],
  ["Trier les déchets de l'entrepôt permet surtout :", ["De les valoriser et de réduire leur impact environnemental", "D'augmenter les stocks", "De supprimer les transports", "D'éviter les inventaires"], 0],
  ["L'épreuve E33 de prévention-santé-environnement est :", ["Un oral de 10 minutes", "Une épreuve écrite de 2 heures", "Une épreuve pratique de conduite", "Un dossier de 30 pages"], 1],
];

export const MDL40687_QCM_COMPETENCES: AIContentExercise[] = [
  qcmExercice("QCM BC01 — Réalisation des opérations logistiques dans un environnement sécurisé", QCM_BC01),
  qcmExercice("QCM BC02 — Mise en œuvre coordonnée des activités logistiques pour la satisfaction du client", QCM_BC02),
  qcmExercice("QCM BC03 — Contribution responsable à l'efficacité des activités logistiques d'une organisation", QCM_BC03),
  qcmExercice("QCM BC04 — Conduite en sécurité d'engins de manutention", QCM_BC04),
  qcmExercice("QCM BC05 — Économie-droit appliqué à la logistique", QCM_ECODROIT),
  qcmExercice("QCM BC07 — Prévention-santé-environnement", QCM_PSE),
];

/**
 * Ordre volontaire : les 10 mises en situation d'abord (diagnostic puis BC01 à BC04), alignées sur les
 * 10 questions de positionnement ; les 6 QCM ensuite.
 */
export const MDL40687_EXERCICES_COMPLETS: AIContentExercise[] = [...MDL40687_EXERCICES, ...MDL40687_QCM_COMPETENCES];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « BAC PRO Métiers de la logistique – RNCP40687 »</strong> : blocs BC01 à BC04, enseignements généraux appliqués, règlement d'examen ; fil rouge ALPIDIS LOGISTIQUE (entreprise fictive) ; sujet blanc d'E22 corrigé et glossaire.</li>
  <li><strong>Cahier d'exercices</strong> : test de positionnement, 10 mises en situation professionnelles (diagnostic de départ puis BC01 à BC04) ; <strong>corrigés formateur</strong> publiés après correction.</li>
  <li><strong>6 QCM de 10 questions</strong> : BC01, BC02, BC03, BC04, économie-droit et prévention-santé-environnement.</li>
  <li><strong>Préparation aux épreuves</strong> : trames du livret de compétences et du dossier prévention de l'E31, sujets d'entraînement E21 et E22, QCM d'entraînement R489.</li>
  <li><strong>Modèles de documents</strong> : check-list de réception, modèle de réserves, fiche de stock, fiche d'inventaire, plan de chargement, calcul de tournée, bon d'échange de palettes, check-list de prise de poste du chariot, fiche de rappel de lot, planning d'équipe.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Plateau technique logistique du CFA</strong> : racks à palettes, quai, transpalettes, gerbeurs, chariots élévateurs en porte-à-faux et à mât rétractable, terminaux radiofréquence.</li>
  <li><strong>Plateforme pédagogique</strong> : supports, dépôts des exercices, QCM en ligne, classes virtuelles pour la part à distance, messagerie avec le formateur.</li>
  <li><strong>Outils numériques</strong> : WMS de démonstration, tableur (fiches de stock, indicateurs, calculs de tournée), générateur d'étiquettes GS1-128.</li>
  <li><strong>Livret d'apprentissage</strong> : missions en entreprise reliées aux blocs BC01 à BC04, visa du maître d'apprentissage, suivi des visites et des entretiens tripartites.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>France Compétences — fiche RNCP40687</strong> : <a href="https://www.francecompetences.fr/recherche/rncp/40687/">https://www.francecompetences.fr/recherche/rncp/40687/</a> — blocs de compétences, modalités d'évaluation, voies d'accès du « BAC PRO - Métiers de la logistique ».</li>
  <li><strong>Éduscol — référentiel du bac pro Métiers de la logistique</strong> : <a href="https://referentiels-professionnels.eduscol.education.fr/bac_pro_MDL.html">https://referentiels-professionnels.eduscol.education.fr/bac_pro_MDL.html</a> — arrêté du 8 janvier 2025 et référentiel annexé.</li>
  <li><strong>INRS</strong> : <a href="https://www.inrs.fr/">https://www.inrs.fr/</a> — chariots automoteurs, recommandation R489, manutention manuelle, logistique et entreposage.</li>
  <li><strong>Légifrance</strong> : <a href="https://www.legifrance.gouv.fr/">https://www.legifrance.gouv.fr/</a> — Code du travail, Code de commerce (article L133-3), arrêté du 2 décembre 1998.</li>
  <li><strong>GS1 France</strong> : <a href="https://www.gs1.fr/">https://www.gs1.fr/</a> — GTIN, SSCC, étiquette logistique GS1-128.</li>
  <li><strong>RappelConso</strong> : <a href="https://rappel.conso.gouv.fr/">https://rappel.conso.gouv.fr/</a> — rappels de produits.</li>
  <li><strong>ADEME</strong> : <a href="https://www.ademe.fr/">https://www.ademe.fr/</a> — transport et logistique décarbonés, économie circulaire.</li>
  <li><strong>CNAM – Ameli Risques professionnels</strong> : <a href="https://www.ameli.fr/entreprise/sante-travail">https://www.ameli.fr/entreprise/sante-travail</a> — recommandations, accidents du travail.</li>
</ul>`;

const MDL40687_VIDEOS = [
  { title: "Les métiers de la logistique", description: "Agent logisticien, magasinier, préparateur de commandes, chef d'équipe.", url: "https://www.youtube.com/results?search_query=m%C3%A9tiers+de+la+logistique+entrep%C3%B4t" },
  { title: "Bac pro Métiers de la logistique", description: "Présentation du diplôme et de la formation.", url: "https://www.youtube.com/results?search_query=bac+pro+m%C3%A9tiers+de+la+logistique" },
  { title: "La réception des marchandises et les réserves", description: "Contrôles et réserves sur la lettre de voiture.", url: "https://www.youtube.com/results?search_query=r%C3%A9ception+marchandises+r%C3%A9serves+lettre+de+voiture" },
  { title: "La gestion des stocks", description: "Inventaire, stock de sécurité, point de commande.", url: "https://www.youtube.com/results?search_query=gestion+des+stocks+point+de+commande+stock+de+s%C3%A9curit%C3%A9" },
  { title: "Les méthodes de préparation de commandes", description: "Picking, voice picking, pick-to-light.", url: "https://www.youtube.com/results?search_query=pr%C3%A9paration+de+commandes+picking+m%C3%A9thodes" },
  { title: "Le kanban et le juste-à-temps", description: "Approvisionnement bord de ligne en flux tiré.", url: "https://www.youtube.com/results?search_query=kanban+juste+%C3%A0+temps+logistique" },
  { title: "Les Incoterms 2020", description: "Les 11 règles et le transfert des risques.", url: "https://www.youtube.com/results?search_query=incoterms+2020+expliqu%C3%A9s" },
  { title: "La traçabilité GS1 et le SSCC", description: "Codes-barres, étiquette logistique.", url: "https://www.youtube.com/results?search_query=%C3%A9tiquette+logistique+GS1+SSCC" },
  { title: "Chariots élévateurs : la R489", description: "Catégories, CACES, autorisation de conduite.", url: "https://www.youtube.com/results?search_query=R489+CACES+cat%C3%A9gories+chariots" },
  { title: "Prévention des risques en entrepôt", description: "Circulation, manutention, TMS.", url: "https://www.youtube.com/results?search_query=pr%C3%A9vention+risques+entrep%C3%B4t+logistique+INRS" },
];

export const MDL40687_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: MDL40687_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: MDL40687_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement début / fin
// ---------------------------------------------------------------------------
export const MDL40687_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Un entrepôt sert principalement à :", options: ["Recevoir, stocker, préparer et expédier des marchandises", "Fabriquer des produits", "Vendre aux particuliers", "Réparer des camions"], correctIndex: 0 },
  { question: "Le document qui accompagne la marchandise pendant le transport est :", options: ["Le bulletin de paie", "La lettre de voiture", "Le contrat de travail", "Le devis"], correctIndex: 1 },
  { question: "La règle FIFO signifie :", options: ["Dernier entré, premier sorti", "Le plus léger sort en premier", "Premier entré, premier sorti", "Le plus cher sort en premier"], correctIndex: 2 },
  { question: "Un équipement de protection individuelle obligatoire en entrepôt est souvent :", options: ["Une cravate", "Un casque audio", "Des sandales", "Des chaussures de sécurité"], correctIndex: 3 },
  { question: "Préparer une commande consiste à :", options: ["Prélever les articles demandés en bonne quantité et les conditionner", "Commander au fournisseur", "Facturer le client", "Ranger les produits reçus"], correctIndex: 0 },
  { question: "Une palette Europe mesure :", options: ["1 000 × 1 000 mm", "1 200 × 800 mm", "600 × 400 mm", "2 000 × 1 000 mm"], correctIndex: 1 },
  { question: "Un code-barres sert à :", options: ["Décorer l'emballage", "Fixer le prix de vente", "Identifier un produit ou une unité logistique par lecture automatique", "Calculer le poids"], correctIndex: 2 },
  { question: "Trier le carton et le film plastique dans l'entrepôt permet :", options: ["D'augmenter les stocks", "De ralentir les expéditions", "De réduire les salaires", "De valoriser les déchets"], correctIndex: 3 },
  { question: "Pour conduire un chariot élévateur en entreprise, il faut notamment :", options: ["Une autorisation de conduite de l'employeur", "Être majeur et avoir le permis poids lourd", "Avoir 5 ans d'ancienneté", "Rien de particulier"], correctIndex: 0 },
  { question: "Un inventaire permet de :", options: ["Recruter un cariste", "Comparer le stock réel et le stock enregistré", "Choisir un transporteur", "Calculer une tournée"], correctIndex: 1 },
];

export const MDL40687_QCM_FIN: AIQCMQuestion[] = [
  { question: "Les réserves au transporteur se confirment dans un délai de :", options: ["24 heures", "8 jours", "3 jours, non compris les jours fériés", "1 mois"], correctIndex: 2 },
  { question: "Un stock moyen de 208 unités et 420 sorties dans le mois donnent une rotation mensuelle d'environ :", options: ["2", "0,5", "10", "208"], correctIndex: 0 },
  { question: "Une préparation « produit vers homme » utilise par exemple :", options: ["Une liste papier", "Des robots mobiles qui amènent les étagères au poste", "Un transpalette manuel", "Un camion porteur"], correctIndex: 1 },
  { question: "Dans une tournée de livraison, la palette du dernier client est chargée :", options: ["À l'arrière du camion", "Sur le toit", "Au milieu", "Au fond du camion"], correctIndex: 3 },
  { question: "Le SSCC identifie :", options: ["Une unité logistique de façon unique", "Un client", "Un transporteur", "Un salarié"], correctIndex: 0 },
  { question: "Un produit portant une DDM dépassée :", options: ["Est dangereux et interdit", "Doit être brûlé", "Peut rester consommable, sa qualité n'étant plus garantie de façon optimale", "Change de numéro de lot"], correctIndex: 2 },
  { question: "La catégorie de la R489 correspondant aux chariots à mât rétractable est la :", options: ["Catégorie 1A", "Catégorie 5", "Catégorie 3", "Catégorie 7"], correctIndex: 1 },
  { question: "La sous-épreuve E22 du baccalauréat professionnel Métiers de la logistique est :", options: ["Un oral de 20 minutes", "Une épreuve pratique de conduite", "Un QCM de 100 questions", "Une épreuve écrite de 3 heures"], correctIndex: 3 },
  { question: "La première session d'examen du baccalauréat professionnel Métiers de la logistique a lieu en :", options: ["2028", "2025", "2026", "2030"], correctIndex: 0 },
  { question: "Pour 24 heures de préparation et des postes de 7 heures, le chef d'équipe prévoit :", options: ["3 préparateurs", "4 préparateurs", "7 préparateurs", "24 préparateurs"], correctIndex: 1 },
];

export const MDL40687_EVAL_PACK: AIEvalPack = {
  qcmDebut: MDL40687_QCM_DEBUT,
  qcmFin: MDL40687_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin de première année) — réception, stockage et préparation chez ALPIDIS LOGISTIQUE",
    contexte:
      "Cas fictif. Lundi 6 décembre 2027, ALPIDIS LOGISTIQUE reçoit pour CAPSANTÉ 12 palettes de produits de parapharmacie, dont une palette de 48 cartons d'aérosols. À la réception, 2 cartons d'aérosols sont percés et le produit a coulé sur la palette. Le stock de la référence principale (gel douche 250 ml) était de 1 800 unités ; la consommation est de 300 unités par jour, le délai de réapprovisionnement de 4 jours et le stock de sécurité de 2 jours. L'après-midi, 640 lignes de commandes e-commerce sont à préparer à 80 lignes par heure.",
    questions: [
      { question: "Quelles actions menez-vous à la réception, notamment pour les aérosols endommagés ?", reponseAttendue: "Contrôle quantitatif et qualitatif en présence du conducteur ; réserves précises et motivées sur la lettre de voiture (2 cartons d'aérosols percés, produit répandu), contresignées ; confirmation sous 3 jours (art. L133-3 du Code de commerce) ; mise en sécurité : EPI, absorbant, aération, isolement des cartons en zone de rétention, consultation de la fiche de données de sécurité, élimination des déchets selon la filière prévue ; information du client et saisie de la réception partielle dans le WMS.", points: 5 },
      { question: "Où et comment stockez-vous les aérosols intacts ?", reponseAttendue: "Dans la cellule dédiée aux aérosols et produits inflammables, à l'abri de la chaleur et des sources d'ignition, séparés des produits incompatibles et éloignés du local de charge ; adressage dans le WMS, respect des consignes affichées et de la FDS ; étiquetage de danger vérifié.", points: 5 },
      { question: "Faut-il commander du gel douche ? Justifiez par le calcul.", reponseAttendue: "Stock de sécurité = 300 × 2 = 600 ; point de commande = 300 × 4 + 600 = 1 800 ; le stock de 1 800 atteint le point de commande : la commande doit être lancée immédiatement ; couverture = 1 800 / 300 = 6 jours.", points: 5 },
      { question: "Combien de préparateurs faut-il pour préparer les 640 lignes en 2 heures ?", reponseAttendue: "640 / 80 = 8 heures de préparation ; 8 / 2 = 4 préparateurs ; contrôle par scan et pesée, respect de l'heure d'enlèvement du messager.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale — épreuves blanches sur le modèle des épreuves professionnelles du baccalauréat (E21, E22, E31, E32, E33)",
    exercices: [
      {
        titre: "Partie 1 — Épreuve blanche E21 : mise en œuvre coordonnée des activités logistiques (pratique, 1 h 40)",
        consigne: "Sur le plateau technique du CFA, traitez la demande d'un client interne : préparation de 3 commandes (dont une urgente), contrôle et emballage, préparation d'une expédition confiée à un messager (étiquetage, lettre de voiture) et organisation du retour des supports.",
        reponseAttendue: "Demande comprise et priorisée, méthode de préparation adaptée, quantités et références exactes, contrôles réalisés, emballage conforme, documents de transport complets, supports comptés et tracés ; sécurité respectée. Critères : indicateurs de réussite du bloc 2.",
        points: 20,
      },
      {
        titre: "Partie 2 — Épreuve blanche E22 : contribution responsable à l'efficacité des activités logistiques (écrit, 3 h)",
        consigne: "À partir du dossier ALPIDIS LOGISTIQUE (plusieurs dossiers indépendants et une base documentaire), adaptez le processus à un nouveau produit, organisez la traçabilité d'un lot, proposez une amélioration RSE chiffrée et organisez le travail d'une petite équipe.",
        reponseAttendue: "Analyse juste des situations, calculs exacts, propositions argumentées et réalistes, respect de la réglementation (produits dangereux, traçabilité), prise en compte des enjeux RSE, planning et effectifs cohérents. Critères : indicateurs de réussite du bloc 3.",
        points: 20,
      },
      {
        titre: "Partie 3 — Épreuve blanche E31 : réception, stockage et prévention (dossier et oral)",
        consigne: "Présentez votre livret de compétences (bilans des scénarios de réception et de stockage) et votre dossier prévention des risques et dangers (10 pages au plus) ; répondez aux questions de la commission (oral de 40 minutes pour les candidats en épreuve ponctuelle).",
        reponseAttendue: "Activités de réception et de stockage maîtrisées et présentées avec précision, place dans la supply chain expliquée, situation à risque analysée (dangers, risques, mesures), écrit réflexif pertinent, communication claire. Critères : indicateurs de réussite du bloc 1.",
        points: 20,
      },
      {
        titre: "Partie 4 — Épreuve blanche E32 : conduite en sécurité des engins de manutention (QCM et conduite)",
        consigne: "Passez un QCM blanc de 100 questions (deux parties de 1 h 15) sur les connaissances de la R489, puis réalisez sur le plateau technique la mise en service, la conduite, le gerbage et les opérations de fin de poste avec les chariots des catégories 1B, 3 et 5.",
        reponseAttendue: "Score du QCM converti sur 20 (score / 5) ; vérifications de prise de poste complètes, lecture correcte de la plaque de charge, conduite et manœuvres sûres et précises, opérations de fin de poste conformes. Critères : indicateurs de réussite du bloc 4.",
        points: 20,
      },
      {
        titre: "Partie 5 — Épreuve blanche E33 : prévention-santé-environnement (écrit, 2 h)",
        consigne: "À partir d'une situation professionnelle en entrepôt (manutention répétée, travail en horaires décalés, risque chimique), appliquez la démarche d'analyse, expliquez les phénomènes en jeu et proposez des mesures de prévention argumentées.",
        reponseAttendue: "Démarche d'analyse complète, explications justes, solutions hiérarchisées (collectives avant individuelles), argumentation claire, vocabulaire adapté.",
        points: 20,
      },
      {
        titre: "Partie 6 — Bilan de parcours et présentation du projet",
        consigne: "Présentez en 15 minutes votre parcours d'apprentissage, vos missions en entreprise reliées aux blocs BC01 à BC04 et votre projet (évaluation du projet du baccalauréat professionnel).",
        reponseAttendue: "Vision juste des métiers de la logistique, exemples concrets tirés des missions, progression argumentée, projet professionnel et de poursuite d'études cohérent.",
        points: 20,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pack veille
// ---------------------------------------------------------------------------
export const MDL40687_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://referentiels-professionnels.eduscol.education.fr/bac_pro_MDL.html",
      titreLien: "Éduscol — bac pro Métiers de la logistique",
      titre: "Création du baccalauréat professionnel Métiers de la logistique : arrêté du 8 janvier 2025",
      date: "Janvier 2026",
      commentaire: "Lecture du référentiel annexé à l'arrêté du 8 janvier 2025 (NOR MENE2500780A) : 4 blocs professionnels, règlement d'examen (E1 à E7, coefficient total 29), première session en 2028, dernière session de l'ancien Bac pro Logistique en 2027.",
      exploitation: "Preuve : tableau de correspondance blocs / séquences daté. Action : programme de la formation, calendrier des épreuves blanches et informations aux apprentis mis à jour.",
    },
    {
      lien: "https://www.francecompetences.fr/recherche/rncp/40687/",
      titreLien: "France Compétences — fiche RNCP40687",
      titre: "Fiche RNCP40687 : enregistrement jusqu'au 31/08/2030, remplace la fiche RNCP38302",
      date: "Février 2026",
      commentaire: "Vérification des 13 blocs de compétences, des modalités d'évaluation par bloc (CCF ou ponctuel selon le statut du candidat) et des correspondances avec les blocs de l'ancien Bac pro Logistique pour les apprentis en reprise de parcours.",
      exploitation: "Preuve : capture datée de la fiche. Action : vérification à chaque session de l'état de la fiche et de l'habilitation du CFA au CCF.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — Code du travail",
      titre: "Conduite des équipements de travail mobiles : formation, autorisation de conduite et vérifications",
      date: "Mars 2026",
      commentaire: "Relecture des articles R4323-55 et R4323-56 du Code du travail, de l'arrêté du 2 décembre 1998 relatif à la formation à la conduite et de l'arrêté du 1er mars 2004 sur les vérifications générales périodiques ; rappel de la recommandation R489 de la CNAM et de la validité de 5 ans des CACES.",
      exploitation: "Preuve : fiche mémo datée. Action : mise à jour du chapitre BC04, de l'exercice 10 et du QCM BC04.",
    },
    {
      lien: "https://unece.org/transport/dangerous-goods",
      titreLien: "UNECE — ADR",
      titre: "Transport et stockage des marchandises dangereuses : édition en vigueur de l'ADR",
      date: "Avril 2026",
      commentaire: "Suivi de l'édition en vigueur de l'ADR (révisée tous les deux ans) et des règles d'étiquetage ; articulation avec l'étiquetage CLP et les fiches de données de sécurité pour le stockage des aérosols.",
      exploitation: "Preuve : note de veille datée. Action : actualisation du chapitre BC03 et de l'exercice 8.",
    },
    {
      lien: "https://www.ecologie.gouv.fr/",
      titreLien: "Ministère de la Transition écologique",
      titre: "Loi AGEC et emballages : réduction des plastiques à usage unique",
      date: "Mai 2026",
      commentaire: "Rappel des objectifs de la loi du 10 février 2020 relative à la lutte contre le gaspillage et à l'économie circulaire pour les emballages, et de leurs effets sur le filmage et le calage dans les entrepôts.",
      exploitation: "Preuve : extrait archivé. Action : mise à jour de l'exercice 9 (proposition RSE) et du QCM BC03.",
    },
  ],
  metier: [
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS",
      titre: "Logistique et entreposage : circulation, manutention et TMS",
      date: "Juin 2026",
      commentaire: "Relecture des dossiers de l'INRS sur les chariots automoteurs, la manutention manuelle et la prévention des troubles musculosquelettiques en préparation de commandes ; exemples de séparation des flux engins-piétons.",
      exploitation: "Preuve : journal de veille. Action : mise à jour du chapitre prévention (BC01) et des trames du dossier prévention de l'E31.",
    },
    {
      lien: "https://www.francetravail.fr/",
      titreLien: "France Travail",
      titre: "Fiches métiers N1103 et N1303 : magasinage, préparation de commandes et exploitation logistique",
      date: "Juillet 2026",
      commentaire: "Lecture des fiches ROME N1103 (magasinage et préparation de commandes) et N1303 (intervention technique d'exploitation logistique) : compétences attendues, conditions d'exercice, évolutions vers les postes de chef d'équipe.",
      exploitation: "Preuve : extraits archivés. Action : actualisation de la présentation des métiers au module d'accueil.",
    },
    {
      lien: "https://www.ademe.fr/",
      titreLien: "ADEME",
      titre: "Décarbonation du transport de marchandises et de l'entreposage",
      date: "Août 2026",
      commentaire: "Veille sur les leviers de réduction des émissions (remplissage des véhicules, mutualisation, report modal, cyclo-logistique en ville, sobriété énergétique des entrepôts) cités par la fiche RNCP40687.",
      exploitation: "Preuve : note de veille. Action : enrichissement du chapitre RSE et des sujets blancs de l'E22.",
    },
  ],
  technologique: [
    {
      lien: "https://www.gs1.fr/",
      titreLien: "GS1 France",
      titre: "Identification et traçabilité : GTIN, SSCC, étiquette logistique et RFID",
      date: "Septembre 2026",
      commentaire: "Mise à jour des exemples d'étiquette logistique GS1-128 et de SSCC utilisés sur le plateau technique ; suivi du déploiement des codes 2D.",
      exploitation: "Preuve : synthèse archivée. Action : mise à jour du chapitre traçabilité et de l'exercice 8.",
    },
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — robotique et cobotique",
      titre: "Automatisation des entrepôts : robots mobiles, systèmes « produit vers homme » et nouveaux risques",
      date: "Octobre 2026",
      commentaire: "Veille sur les robots mobiles autonomes, les navettes et les exosquelettes en préparation de commandes : gains de productivité, réduction des déplacements, nouveaux risques et règles de coactivité.",
      exploitation: "Preuve : note de veille. Action : ajout d'exemples dans le chapitre préparation de commandes (BC02).",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance",
      titre: "Données et outils numériques : WMS, terminaux et protection des données des salariés",
      date: "Octobre 2026",
      commentaire: "Point sur les outils de suivi de la productivité (terminaux, commande vocale) et sur les règles de protection des données personnelles des salariés (RGPD, information des salariés).",
      exploitation: "Preuve : journal de veille. Action : point de vigilance ajouté au chapitre coordination d'équipe.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Exercices CFA par matière (IND 11) : consigne de la mise en situation de la matière (ou de son application
// logistique pour les enseignements généraux), copie de l'apprenti propre à son terrain et note variée.
// ---------------------------------------------------------------------------
export function getMDL40687ExerciceCFA(
  matiereTitre: string,
  exInMatiere: number,
  stagiaireIdx: number,
  s: { civilite?: string; prenom?: string; entreprise?: string },
): { consigne: string; reponse: string; note: number; corrige?: string } | null {
  const seance = mdl40687SeanceCFA(matiereTitre, exInMatiere);
  if (seance) {
    const ex = MDL40687_EXERCICES[seance.miseEnSituation];
    return {
      consigne: `${seance.seance}. ${ex.titre}\n\n${ex.consigne}`,
      reponse: mdl40687Production(seance.miseEnSituation, stagiaireIdx, s, seance.miseEnSituation + exInMatiere),
      note: mdl40687NoteExercice(stagiaireIdx, seance.miseEnSituation * 5 + exInMatiere, false),
      corrige: ex.reponseAttendue,
    };
  }
  const gen = mdl40687ExerciceGeneral(matiereTitre, exInMatiere, stagiaireIdx, s);
  if (!gen) return null;
  return { ...gen, note: mdl40687NoteExercice(stagiaireIdx, 50 + exInMatiere * 3 + (matiereTitre || "").length, false) };
}

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedMDL40687AICaches(f: FormationInfo = FORMATION_MDL40687): void {
  try {
    setCachedContentPack(f, MDL40687_CONTENT_PACK);
    setCachedEvalPack(f, MDL40687_EVAL_PACK);
    setCachedVeillePack(f, MDL40687_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
