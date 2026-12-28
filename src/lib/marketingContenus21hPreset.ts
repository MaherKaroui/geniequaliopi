/**
 * Preset « Développer son activité professionnelle grâce au marketing de contenus et aux réseaux sociaux » – 21 h
 * (KASSIOPEE FORMATION) — 3 jours de 7 h en présentiel (salle de formation à Argenteuil), avec classe virtuelle
 * Google Meet / Zoom et plateforme e-learning en appui.
 * Aucun numéro de certification n'est repris dans le contenu : les données du dossier sont incohérentes
 * (code saisi et mention du programme différents) ; on parle seulement de « la certification visée » et de la
 * préparation du cas pratique présenté au jury.
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - 5 modules, compétences C1 à C5 ; fil rouge FICTIF : Léa, photographe indépendante dans le Val-d'Oise, et sa
 *    marque « Léa Lumière Photo » (personnage et nom fictifs), ses clients et ses chiffres fictifs
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : 10 mises en situation corrigées (2 par compétence, grille de correction en points) et
 *    5 QCM de 10 questions (un par compétence), ALTERNÉS : 2 mises en situation puis un QCM
 *  - Pack évaluation : QCM de positionnement de début (10 questions, corrigé expliqué), QCM de fin (10 questions),
 *    cas pratique intermédiaire (fin du jour 2), évaluation finale interne (jour 3)
 *  - Pack veille (réglementaire / métier / technologique)
 * Le support de cours existe déjà (chapitres webmarketing) et n'est pas modifié ici ; les réponses propres à
 * chaque stagiaire sont dans `marketingContenus21hHumanized.ts`. L'évaluation des besoins reste celle de
 * `kassiopeeBesoins.ts`. Aucune donnée de satisfaction ni aucun taux de réussite n'est pré-rempli.
 */
import type { FormationInfo } from "@/types/qualiopi";
import type { AIContentPack, AIContentExercise } from "./aiContentPack";
import type { AIEvalPack, AIQCMQuestion } from "./aiEvalPack";
import type { AIVeillePack } from "./aiVeillePack";
import { setCachedContentPack } from "./aiContentPack";
import { setCachedPack as setCachedEvalPack } from "./aiEvalPack";
import { setCachedVeillePack } from "./aiVeillePack";

// ---------------------------------------------------------------------------
// Formation (valeur par défaut de l'amorçage des caches ; non inscrite dans SAMPLE_FORMATIONS)
// ---------------------------------------------------------------------------
export const FORMATION_MCR21: FormationInfo = {
  intitule: "Développer son activité professionnelle grâce au marketing de contenus et aux réseaux sociaux",
  codeRNCP: "",
  objectifs:
    "Objectif général : développer son activité professionnelle grâce au marketing de contenus et aux réseaux sociaux, de l'analyse du marché jusqu'à la transformation de sa communauté en clients, de façon responsable et conforme à la réglementation, et préparer le cas pratique présenté au jury de la certification visée.\nÀ l'issue de la formation, le stagiaire sera capable de :\n- C1 — Analyser son marché et la concurrence avec des outils classiques et d'IA, puis définir son positionnement.\n- C2 — Construire une image de marque cohérente et une stratégie de communication digitale, en s'appuyant sur l'IA générative.\n- C3 — Créer des contenus multiformats accessibles et concevoir une communication responsable, inclusive et durable.\n- C4 — Utiliser les algorithmes pour faire grandir sa communauté, et mesurer ses résultats avec les KPI pour réajuster sa stratégie.\n- C5 — Transformer sa communauté en clients dans le respect des données personnelles (RGPD), et concevoir une campagne d'influence ou de publicité éthique.",
  prerequis:
    "Avoir un projet de création ou de développement d'activité. Disposer d'un ordinateur, d'une connexion Internet, d'un micro et d'une caméra.",
  duree: "21 heures (3 jours de 7 h)",
  dureeSaisiePrioritaire: true,
  modalites: "presentiel",
  tarif: "",
  programme:
    "JOUR 1 — Module 1 (4 h) puis début du module 2 (3 h)\nModule 1 — Marché, concurrence et positionnement (C1, 4 h) : accueil, présentation du fil rouge (Léa, photographe indépendante, et sa marque « Léa Lumière Photo », personnage et nom fictifs) et QCM de positionnement ; étude de marché et de la demande ; analyse de la concurrence avec des outils classiques (recherches, avis clients, observation des comptes) et des outils d'IA, en vérifiant leurs résultats ; persona ; proposition de valeur et positionnement.\nModule 2 — Image de marque et stratégie éditoriale (C2, 4 h) : identité visuelle et ton de la marque ; ligne éditoriale et piliers de contenus ; choix des réseaux selon la cible ; calendrier de publication ; e-réputation et réponse aux avis ; l'IA générative pour trouver des idées et reformuler, toujours relue et validée.\nJOUR 2 — Fin du module 2 (1 h), module 3 (5 h), début du module 4 (1 h)\nModule 3 — Créer des contenus multiformats accessibles (C3, 5 h) : photo, vidéo courte, texte et visuels ; textes alternatifs, sous-titres, contrastes, écriture claire ; communication responsable et inclusive, sans stéréotypes ni allégations trompeuses ; sobriété numérique ; usage éthique de l'IA générative : droits d'auteur, droit à l'image, transparence, vérification.\nModule 4 — Algorithmes, référencement et croissance de la communauté (C4, 4 h) : fonctionnement des algorithmes des réseaux ; être trouvé : mots-clés, profil optimisé, fiche d'établissement, référencement local ; recycler ses contenus ; animer et modérer sa communauté ; cas pratique intermédiaire.\nJOUR 3 — Fin du module 4 (3 h) puis module 5 (4 h)\nModule 4 (suite et fin) : KPI : portée, impressions, taux d'engagement, clics, abonnés, conversions ; tableau de bord ; réajustement de la stratégie.\nModule 5 — De la communauté au client (C5, 4 h) : parcours du prospect et conversion : appel à l'action, page de contact, offre ; RGPD : information, consentement, prospection, durées de conservation ; campagne d'influence ou publicité éthique : loi n° 2023-451 du 9 juin 2023 sur l'influence commerciale, mention « publicité » ou « collaboration commerciale », contrat écrit, ciblage responsable ; préparation du cas pratique présenté au jury ; évaluation finale ; bilan de la formation.",
  methodesEvaluation:
    "Positionnement en ouverture : QCM de 10 questions (corrigé et expliqué), comparé au QCM de fin pour mesurer la progression, et 10 questions ouvertes ; 10 mises en situation corrigées sur le fil rouge de Léa et de « Léa Lumière Photo » (personnage et nom fictifs), puis sur le projet de chaque stagiaire, avec une grille de correction en points ; un QCM corrigé de 10 questions par compétence (C1 à C5), alterné avec les mises en situation ; cas pratique intermédiaire en fin de jour 2 ; évaluation finale interne le jour 3 (présentation de la stratégie du stagiaire et QCM). Évaluation à chaud (questionnaire de satisfaction) et évaluation à froid. La préparation du cas pratique présenté au jury de la certification visée suit les modalités publiées par le certificateur. L'organisme remet un certificat de réalisation et une attestation de fin de formation.",
  moyensPedagogiques:
    "Formation en présentiel en salle de formation, avec une classe virtuelle (Google Meet ou Zoom) possible et la plateforme e-learning de KASSIOPEE FORMATION. Méthodes actives : apports courts illustrés, démonstrations sur les réseaux sociaux et les outils de création, mises en situation sur le fil rouge de Léa, photographe indépendante, et de sa marque « Léa Lumière Photo » (personnage et nom fictifs), transposition au projet de chaque stagiaire, QCM corrigés, travail en sous-groupes. Outils présentés de façon neutre : réseaux sociaux (Instagram, Facebook, LinkedIn, TikTok, YouTube), outils de programmation des publications, Canva, outils d'IA générative, fiche d'établissement Google, statistiques des plateformes. Ressources officielles : CNIL, Légifrance, ministère de l'Économie, accessibilité numérique.",
  publicVise:
    "Auto-entrepreneurs, freelances, professions libérales, artisans, commerçants, créateurs d'entreprise et dirigeants de TPE. Accessibilité : formation ouverte aux personnes en situation de handicap ; la référente handicap de l'organisme étudie avec chaque stagiaire les adaptations utiles.",
  delaiAcces:
    "Inscription sous réserve de places disponibles, de l'entretien préalable et de la signature de la convention ou du contrat de formation. En financement CPF, un délai légal minimum de 11 jours ouvrés s'applique entre la validation du dossier et l'entrée en formation.",
  dateDebut: "2026-10-05",
  dateFin: "2026-10-07",
  lieu: "Salle de formation – 95100 ARGENTEUIL",
  nombreParticipants: "8",
  formateur: "BEN-TOUMA Ilhame",
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu) — le questionnaire individuel reste celui de kassiopeeBesoins.ts
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Connaître son marché, ses clients et ses concurrents avant de communiquer.",
  "Définir un positionnement clair et une proposition de valeur qui distinguent son activité.",
  "Construire une image de marque cohérente : identité visuelle, ton, ligne éditoriale.",
  "Organiser ses publications avec un calendrier réaliste et gérer son e-réputation.",
  "Créer des contenus photo, vidéo et texte accessibles à tous, de façon responsable.",
  "Utiliser l'IA générative avec méthode et dans le respect des droits et de la transparence.",
  "Comprendre les algorithmes et le référencement pour être trouvé et faire grandir sa communauté.",
  "Mesurer ses résultats avec des KPI et réajuster sa stratégie.",
  "Transformer ses abonnés en clients en respectant le RGPD.",
  "Concevoir une campagne d'influence ou de publicité éthique et préparer le cas pratique présenté au jury.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins est conduite avant la formation (questionnaire individuel et entretien préalable : projet de création ou de développement d'activité, équipement — ordinateur, Internet, micro, caméra) puis à l'ouverture du premier jour : QCM de positionnement de 10 questions sur les notions clés des cinq compétences (comparé au QCM de fin pour mesurer la progression), 10 questions ouvertes et tour de table sur l'activité, la clientèle et les réseaux déjà utilisés. Les stagiaires sont des auto-entrepreneurs, freelances, professions libérales, artisans, commerçants, créateurs d'entreprise ou dirigeants de TPE.</p>
<ul>
  <li><strong>Marché et image de marque (C1, C2)</strong> : beaucoup publient sans avoir défini leur cible ni leur positionnement ; la formation part de l'étude du marché avant toute création de contenu.</li>
  <li><strong>Contenus et communauté (C3, C4)</strong> : l'accessibilité, la communication responsable et la lecture des statistiques sont souvent découvertes en formation ; les exercices partent des chiffres fictifs de Léa, puis du projet de chacun.</li>
  <li><strong>Conversion et éthique (C5)</strong> : le RGPD et les règles de l'influence commerciale sont rarement connus ; ce sont des obligations pour tout professionnel qui prospecte ou fait appel à un influenceur.</li>
</ul>
<p>Léa, photographe indépendante dans le Val-d'Oise, et sa marque « Léa Lumière Photo » (personnage et nom fictifs) servent de point de départ à chaque mise en situation, avant la transposition au projet réel de chaque stagiaire.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Projet de chaque stagiaire</strong> : chaque mise en situation est transposée à l'activité réelle ou en projet du stagiaire (offre, clientèle, réseaux utilisés).</li>
  <li><strong>Niveaux hétérogènes</strong> : démonstrations pas à pas pour les débutants, défis complémentaires pour les stagiaires déjà à l'aise avec les réseaux sociaux.</li>
  <li><strong>Mélange des modalités d'évaluation</strong> : mises en situation corrigées avec grille de points et QCM de compétence en alternance.</li>
  <li><strong>Préparation du cas pratique</strong> : chaque stagiaire construit sa stratégie au fil des trois jours et l'entraîne à l'oral le jour 3.</li>
  <li><strong>Accessibilité</strong> : référente handicap présentée au démarrage ; supports transmis à l'avance sur demande, adaptations étudiées au cas par cas.</li>
</ul>`;

/**
 * 10 mises en situation (2 par compétence), dans l'ordre alterné des modules : C1, C2, C3, C4, C5 puis à nouveau
 * C1 à C5. Fil rouge FICTIF : Léa et « Léa Lumière Photo ». Grille de correction sur 20 points.
 */
export const MCR21_EXERCICES: AIContentExercise[] = [
  {
    titre: "Mise en situation 1 — C1 : analyser le marché et la concurrence de « Léa Lumière Photo »",
    consigne:
      "Contexte (fictif) : Léa, 34 ans, photographe indépendante dans le Val-d'Oise, propose des reportages de mariage, des portraits et des photos pour les entreprises. Elle a peu de demandes en dehors de la saison des mariages. 1. Listez les sources d'information classiques que vous utiliseriez pour étudier son marché (demande, saisonnalité, prix pratiqués). 2. Analysez trois concurrents fictifs à partir d'une grille : offre, prix affichés, réseaux utilisés, fréquence de publication, avis clients, points forts et points faibles. 3. Expliquez comment un outil d'IA générative peut aider à synthétiser des avis clients ou des commentaires publics, et les vérifications indispensables. 4. Construisez une matrice forces, faiblesses, opportunités, menaces pour l'activité de Léa.",
    reponseAttendue:
      "Sources classiques : recherches sur les moteurs et les réseaux (mots-clés « photographe mariage Val-d'Oise », « photo corporate »), observation des comptes et des sites concurrents, avis clients publics, annuaires professionnels, données publiques sur la création d'entreprise et le secteur, échanges avec des clients et des partenaires (salles de réception, wedding planners) ; saisonnalité observée sur les tendances de recherche.\nGrille concurrentielle : pour chaque concurrent, offre (types de prestations, formules), prix lorsqu'ils sont affichés, réseaux et fréquence, style visuel, avis (nombre, note, thèmes récurrents), points forts et faibles ; conclusion sur les espaces libres du marché, par exemple la photo d'entreprise pour les TPE locales hors saison.\nIA générative : regrouper des avis par thèmes, proposer une première synthèse ou une grille ; vérifications : ne fournir que des données publiques ou anonymisées, contrôler chaque affirmation à la source, se méfier des inventions de l'outil, garder la décision humaine.\nMatrice : forces (qualité artistique, proximité, réactivité), faiblesses (faible visibilité hors saison, dépendance au bouche-à-oreille), opportunités (besoin de contenus visuels des TPE, portraits professionnels pour LinkedIn), menaces (concurrence de photographes à bas prix, banques d'images et images générées).\nGrille de correction (20 points) : sources pertinentes et variées (4) ; grille concurrentielle complète sur trois concurrents (6) ; usage de l'IA et vérifications (4) ; matrice cohérente et exploitable (4) ; clarté de la présentation (2).",
    points: 20,
  },
  {
    titre: "Mise en situation 2 — C2 : construire l'image de marque et la ligne éditoriale",
    consigne:
      "Léa veut que sa communication soit reconnaissable et cohérente sur tous ses supports. 1. Rédigez sa plateforme de marque en quelques lignes : mission, valeurs, promesse, ton. 2. Définissez son identité visuelle : couleurs, typographies, style des photos, logo, en tenant compte de la lisibilité. 3. Proposez quatre piliers de contenus et un exemple de publication pour chacun. 4. Choisissez deux réseaux sociaux en justifiant le choix par la cible. 5. Expliquez comment utiliser l'IA générative pour trouver des idées d'accroches et ce que Léa doit vérifier avant de publier.",
    reponseAttendue:
      "Plateforme de marque : mission (raconter les moments importants des particuliers et l'activité des entreprises locales en images), valeurs (authenticité, bienveillance, exigence), promesse (des photos naturelles, livrées dans les délais annoncés), ton (chaleureux, simple, professionnel).\nIdentité visuelle : deux ou trois couleurs avec un contraste suffisant pour les textes, une typographie lisible, un style de photo constant (lumière naturelle, couleurs douces), logo simple utilisable en petit format ; charte réunie dans un document de référence.\nPiliers de contenus : coulisses (préparation d'une séance), conseils (« trois idées pour réussir son portrait professionnel »), réalisations avec l'accord des clients, témoignages ; un exemple de publication pour chacun.\nRéseaux : Instagram pour les mariages et portraits (contenu visuel, clientèle de particuliers), LinkedIn pour la photo d'entreprise (décideurs de TPE) ; le choix suit la cible et le temps disponible.\nIA générative : proposer des idées d'accroches ou de légendes, reformuler ; Léa relit, adapte au ton de la marque, vérifie l'exactitude et l'absence de reprise de contenus protégés, ne saisit pas de données personnelles de clients.\nGrille de correction (20 points) : plateforme de marque cohérente (4) ; identité visuelle lisible et justifiée (4) ; quatre piliers avec exemples (4) ; choix des réseaux argumenté (4) ; usage encadré de l'IA (4).",
    points: 20,
  },
  {
    titre: "Mise en situation 3 — C3 : créer une publication multiformat accessible",
    consigne:
      "Léa prépare un carrousel de cinq images « Préparer son portrait professionnel » et une vidéo courte de 30 secondes sur une séance en studio. 1. Rédigez le texte de la première image et la légende de la publication. 2. Rédigez le texte alternatif de la première image. 3. Donnez quatre règles pour que le carrousel soit lisible par tous (contrastes, taille, écriture, émojis, mots-dièse). 4. Expliquez comment rendre la vidéo accessible. 5. Proposez une adaptation du même contenu en article court pour son site.",
    reponseAttendue:
      "Première image : titre court et lisible, par exemple « Portrait pro : 5 conseils avant la séance » ; légende : accroche, résumé des conseils, appel à l'action (« Écrivez-moi pour réserver votre séance »), quelques mots-dièse pertinents placés en fin de texte.\nTexte alternatif : décrire l'information utile, par exemple « Carrousel, image 1 : titre Portrait pro, 5 conseils avant la séance, sur fond beige, photo d'une femme souriante en veste bleue » ; sans commencer par « image de ».\nRègles : contraste suffisant entre le texte et le fond, police assez grande et sans effet, phrases courtes et mots simples, information jamais donnée seulement par la couleur, émojis peu nombreux et placés en fin de phrase, mots-dièse avec une majuscule à chaque mot pour être lus correctement par les lecteurs d'écran.\nVidéo : sous-titres fidèles et synchronisés, texte à l'écran contrasté, description des informations visuelles importantes dans la légende ou une transcription, pas de clignotements rapides.\nArticle : reprendre les conseils en texte structuré (titres, liste), ajouter des exemples et un lien vers la prise de rendez-vous ; un même contenu décliné en plusieurs formats.\nGrille de correction (20 points) : texte et légende clairs avec appel à l'action (4) ; texte alternatif utile (4) ; règles d'accessibilité justes (4) ; accessibilité de la vidéo (4) ; déclinaison en article (4).",
    points: 20,
  },
  {
    titre: "Mise en situation 4 — C4 : comprendre les algorithmes et être trouvé",
    consigne:
      "Les publications de Léa touchent surtout ses abonnés actuels et elle n'apparaît pas quand on cherche un photographe près d'Argenteuil. 1. Expliquez simplement les signaux que les algorithmes des réseaux sociaux prennent en compte. 2. Proposez cinq actions pour améliorer la portée de ses publications sans acheter d'abonnés ni d'interactions. 3. Optimisez son profil : nom, présentation, mots-clés, lien, zone géographique. 4. Expliquez l'intérêt d'une fiche d'établissement Google et des avis clients pour le référencement local. 5. Proposez un plan pour recycler un même contenu sur trois formats.",
    reponseAttendue:
      "Signaux : intérêt suscité (commentaires, partages, enregistrements, temps de visionnage), relation avec le compte, régularité, pertinence du sujet pour la personne, format privilégié par la plateforme ; les règles évoluent et ne sont pas publiées en détail : on teste et on mesure.\nActions : publier régulièrement aux moments où la communauté est active, privilégier des contenus utiles qui donnent envie d'enregistrer ou de partager, répondre rapidement aux commentaires, utiliser les formats mis en avant (vidéo courte, carrousel), collaborer avec des partenaires locaux ; jamais d'achat d'abonnés, qui fausse les statistiques et peut entraîner des sanctions des plateformes.\nProfil : nom avec l'activité (« Léa Lumière Photo – photographe Val-d'Oise »), présentation claire de l'offre, mots-clés recherchés, zone d'intervention, lien vers le site ou la prise de rendez-vous, coordonnées.\nFiche d'établissement : apparaître dans les recherches locales et sur les cartes, afficher horaires, zone, photos, recueillir des avis ; répondre à chaque avis, positif ou négatif, de façon courtoise.\nRecyclage : une séance photo devient une vidéo courte de coulisses, un carrousel de conseils et un article ou une infolettre ; on adapte le texte et le format à chaque réseau.\nGrille de correction (20 points) : signaux expliqués (4) ; actions éthiques et réalistes (4) ; profil optimisé (4) ; référencement local et avis (4) ; plan de recyclage (4).",
    points: 20,
  },
  {
    titre: "Mise en situation 5 — C5 : transformer ses abonnés en clients dans le respect du RGPD",
    consigne:
      "Léa reçoit des messages de personnes intéressées mais peu de réservations. Elle veut créer un guide gratuit « Réussir ses photos de mariage » en échange de l'adresse électronique, puis envoyer une infolettre. 1. Décrivez le parcours du prospect, de la découverte à la réservation. 2. Rédigez deux appels à l'action. 3. Indiquez les informations à donner sur le formulaire de collecte et la règle de consentement pour l'infolettre. 4. Fixez une durée de conservation raisonnable pour les prospects et expliquez les droits des personnes. 5. Proposez deux indicateurs pour mesurer la conversion.",
    reponseAttendue:
      "Parcours : découverte (publication, recherche locale, recommandation), intérêt (profil, réalisations, avis), considération (guide gratuit, échange par message, devis), réservation (contrat, acompte), fidélisation et recommandation.\nAppels à l'action : « Téléchargez le guide gratuit », « Réservez un appel de 15 minutes pour parler de votre projet » : verbe d'action, bénéfice clair, lien direct.\nFormulaire : ne demander que les données nécessaires (prénom, adresse électronique), informer de l'identité du responsable, de la finalité, de la durée de conservation et des droits, avec un lien vers la politique de confidentialité ; pour l'infolettre envoyée à des particuliers, consentement préalable par une case non pré-cochée, distinct du téléchargement si l'envoi du guide n'implique pas l'abonnement ; lien de désinscription dans chaque message.\nConservation et droits : par exemple trois ans à compter du dernier contact pour un prospect, comme le recommande la CNIL, puis suppression ; droits d'accès, de rectification, d'effacement, d'opposition à la prospection, et réclamation possible auprès de la CNIL.\nIndicateurs : taux de conversion des visiteurs en inscrits (inscrits divisés par visites de la page), taux de transformation des demandes en réservations, taux d'ouverture et de clic de l'infolettre.\nGrille de correction (20 points) : parcours complet (4) ; appels à l'action efficaces (3) ; information et consentement conformes (6) ; conservation et droits (4) ; indicateurs pertinents (3).",
    points: 20,
  },
  {
    titre: "Mise en situation 6 — C1 : définir le positionnement et la proposition de valeur",
    consigne:
      "À partir de l'analyse de la mise en situation 1, Léa doit choisir où concentrer ses efforts. 1. Décrivez deux personas (un particulier, une entreprise) : situation, besoins, freins, réseaux utilisés. 2. Rédigez sa proposition de valeur en une phrase. 3. Formulez son positionnement : pour qui, quoi, en quoi c'est différent, preuve. 4. Un outil d'IA a proposé un chiffre sur « le nombre de mariages dans le Val-d'Oise » sans source : que fait-elle ? 5. Déduisez trois décisions concrètes pour sa communication.",
    reponseAttendue:
      "Personas : Camille et Thomas, futurs mariés de 30 ans, cherchent un photographe naturel et rassurant, craignent un budget trop élevé, s'informent sur Instagram et Pinterest ; Karim, dirigeant d'une TPE du bâtiment, a besoin de photos de chantier et d'équipe pour son site et LinkedIn, manque de temps, veut un tarif clair.\nProposition de valeur : « Des photos naturelles qui racontent vos moments importants et l'activité de votre entreprise, livrées rapidement par une photographe proche de chez vous. »\nPositionnement : pour les couples et les TPE du Val-d'Oise ; photographie de reportage et portraits ; différence : style naturel, proximité, délais de livraison annoncés ; preuves : avis clients, portfolio, exemples avant et après.\nChiffre sans source : ne pas le publier, rechercher la donnée auprès d'une source officielle (par exemple les statistiques publiques de l'état civil) ou y renoncer ; l'IA peut produire des informations fausses présentées avec assurance.\nDécisions : développer l'offre entreprise hors saison avec une page dédiée, publier sur LinkedIn chaque semaine, mettre en avant les avis et les délais dans tous les contenus.\nGrille de correction (20 points) : personas réalistes (4) ; proposition de valeur claire (4) ; positionnement différenciant et prouvé (5) ; vérification de l'information produite par l'IA (4) ; décisions concrètes (3).",
    points: 20,
  },
  {
    titre: "Mise en situation 7 — C2 : calendrier de publication et e-réputation",
    consigne:
      "Léa dispose de trois heures par semaine pour sa communication. 1. Construisez un calendrier de publication sur quatre semaines : réseaux, jours, formats, piliers de contenus. 2. Indiquez les outils qui l'aident à programmer et à créer. 3. Une cliente publie un avis négatif : « Photos livrées avec deux semaines de retard, aucune nouvelle. » Rédigez la réponse publique. 4. Donnez trois règles de veille et de gestion de l'e-réputation.",
    reponseAttendue:
      "Calendrier : deux publications par semaine sur Instagram (une vidéo courte, un carrousel) et une sur LinkedIn ; piliers alternés (coulisses, conseils, réalisations avec accord, témoignages) ; dates, heures, format, texte et visuel notés dans un tableau partagé ; une plage de création groupée chaque semaine pour tenir dans les trois heures.\nOutils : outils de programmation des plateformes ou outil tiers, Canva pour les visuels, banque de modèles à la charte, IA générative pour les premières idées relues par Léa.\nRéponse à l'avis : remercier la cliente, reconnaître le retard sans se justifier longuement, présenter des excuses, expliquer la mesure prise (information systématique en cas de retard), proposer d'échanger en privé ; ton calme et professionnel, sans donnée personnelle dans la réponse publique.\nRègles : surveiller régulièrement les mentions et les avis, répondre à tous les avis dans un délai court, ne jamais publier de faux avis ni en acheter (pratique commerciale trompeuse), utiliser les critiques pour améliorer le service.\nGrille de correction (20 points) : calendrier réaliste et varié (6) ; outils adaptés (3) ; réponse à l'avis courtoise et constructive (6) ; règles d'e-réputation conformes (5).",
    points: 20,
  },
  {
    titre: "Mise en situation 8 — C3 : communication responsable, inclusive et usage éthique de l'IA générative",
    consigne:
      "Léa prépare une campagne « Portraits pour tous » et hésite sur plusieurs choix. 1. Elle voudrait écrire « séances photo écoresponsables, zéro impact » : qu'en pensez-vous ? 2. Proposez trois règles pour une communication inclusive dans ses textes et ses images. 3. Elle souhaite publier les photos d'une cliente et de son enfant : quelles précautions ? 4. Elle génère un décor avec un outil d'IA pour un visuel publicitaire : quelles précautions et quelle transparence ? 5. Donnez deux gestes de sobriété numérique pour ses contenus.",
    reponseAttendue:
      "Allégation : « zéro impact » est une affirmation absolue impossible à prouver ; les allégations environnementales vagues ou non justifiées peuvent constituer une pratique commerciale trompeuse ; préférer une information précise et vérifiable (déplacements en transports en commun, galeries en ligne plutôt qu'impressions systématiques).\nCommunication inclusive : représenter une diversité de personnes sans stéréotypes, écrire des textes clairs et simples, éviter les expressions excluantes, rendre chaque contenu accessible (textes alternatifs, sous-titres, contrastes).\nPhotos de personnes : autorisation écrite et précise de la cliente pour la diffusion de son image (supports, durée), autorisation des deux titulaires de l'autorité parentale pour l'enfant, possibilité de retrait, aucune information permettant de localiser l'enfant.\nIA générative : vérifier les conditions d'utilisation de l'outil et les droits sur l'image produite, ne pas imiter le style ou l'œuvre d'un auteur identifiable ni le visage d'une personne réelle sans accord, signaler qu'un visuel a été créé ou modifié par IA lorsque cela peut tromper le public ou que la réglementation l'exige, ne pas présenter un décor généré comme une photo réelle de séance.\nSobriété : compresser les images et vidéos, éviter les publications sans valeur ajoutée, supprimer les fichiers inutiles, privilégier des formats légers.\nGrille de correction (20 points) : analyse de l'allégation (4) ; règles d'inclusion (4) ; droit à l'image et enfant (5) ; usage éthique et transparent de l'IA (5) ; sobriété numérique (2).",
    points: 20,
  },
  {
    titre: "Mise en situation 9 — C4 : mesurer ses résultats avec les KPI et réajuster",
    consigne:
      "Données fictives du mois de Léa sur Instagram : publication A, vidéo courte de coulisses : portée 4 000 comptes, 280 interactions, 40 clics vers le site ; publication B, carrousel de conseils : portée 1 500 comptes, 180 interactions, 30 clics ; publication C, photo de réalisation : portée 1 000 comptes, 50 interactions, 5 clics. Le site a reçu 150 visites depuis Instagram et 6 demandes de devis. 1. Calculez le taux d'engagement de chaque publication (interactions divisées par portée). 2. Calculez le taux de clic de chaque publication (clics divisés par portée). 3. Calculez le taux de conversion des visites venant d'Instagram en demandes de devis. 4. Interprétez les résultats. 5. Proposez trois ajustements pour le mois suivant et le tableau de bord qu'elle doit suivre.",
    reponseAttendue:
      "Taux d'engagement : A = 280 / 4 000 = 7 pour cent ; B = 180 / 1 500 = 12 pour cent ; C = 50 / 1 000 = 5 pour cent.\nTaux de clic : A = 40 / 4 000 = 1 pour cent ; B = 30 / 1 500 = 2 pour cent ; C = 5 / 1 000 = 0,5 pour cent.\nConversion : 6 / 150 = 4 pour cent des visites venant d'Instagram deviennent des demandes de devis.\nInterprétation : la vidéo de coulisses touche le plus de personnes (portée) ; le carrousel de conseils suscite le plus d'engagement et de clics : il attire une audience intéressée ; la simple photo de réalisation performe moins. Un seul mois de données reste fragile : comparer sur plusieurs mois.\nAjustements : publier davantage de carrousels de conseils avec un appel à l'action vers la page de devis, utiliser les vidéos de coulisses pour attirer de nouveaux comptes en ajoutant un lien ou une incitation claire, accompagner les photos de réalisation d'un témoignage client.\nTableau de bord mensuel : portée, taux d'engagement, abonnés gagnés, clics, visites du site, demandes de devis, réservations, avec un objectif pour chaque indicateur.\nGrille de correction (20 points) : taux d'engagement justes (4) ; taux de clic justes (4) ; taux de conversion juste (3) ; interprétation nuancée (4) ; ajustements et tableau de bord (5).",
    points: 20,
  },
  {
    titre: "Mise en situation 10 — C5 : concevoir une campagne d'influence ou de publicité éthique",
    consigne:
      "Léa veut s'associer à une créatrice de contenus locale qui organise des mariages, et lancer une publicité payante sur les réseaux sociaux avec un budget de 200 € (données fictives). 1. Rédigez le brief de la collaboration : objectif, message, livrables, calendrier, rémunération ou contrepartie. 2. Quelles obligations la loi n° 2023-451 du 9 juin 2023 sur l'influence commerciale impose-t-elle pour signaler la collaboration ? 3. Indiquez les clauses essentielles du contrat écrit. 4. Paramétrez la publicité : objectif, ciblage responsable, message, indicateurs, en respectant les données personnelles. 5. Présentez en cinq minutes cette campagne comme dans le cas pratique présenté au jury.",
    reponseAttendue:
      "Brief : objectif (faire connaître l'offre mariage auprès de futurs mariés du département), message (photos naturelles et proximité), livrables (une vidéo courte et deux stories), calendrier, contrepartie (rémunération ou séance offerte), règles de marque, validation avant publication.\nObligations : la loi n° 2023-451 du 9 juin 2023 impose d'indiquer clairement, de manière lisible et identifiable, le caractère commercial du contenu par la mention « publicité » ou « collaboration commerciale », pendant toute la durée du contenu ; elle encadre aussi les images retouchées ou produites par IA (mentions prévues par le texte) et interdit la promotion de certains produits et services ; l'annonceur doit vérifier que le contenu respecte ces règles.\nContrat écrit : identité des parties, objet et livrables, rémunération ou avantages en nature, droits d'utilisation des contenus, obligation de mention de la collaboration, respect de la réglementation, durée et conditions de résiliation.\nPublicité : objectif (demandes de devis), ciblage par zone géographique et centres d'intérêt liés au mariage, sans ciblage fondé sur des données sensibles, message honnête et visuel identifié comme sponsorisé, page d'arrivée avec formulaire conforme au RGPD ; indicateurs : coût par clic, demandes de devis, coût par demande.\nPrésentation : contexte et objectif, cible, dispositif, conformité (mention, contrat, RGPD), budget et indicateurs, résultats attendus et ajustements prévus, dans le temps imparti.\nGrille de correction (20 points) : brief complet (4) ; obligations de la loi sur l'influence commerciale (4) ; clauses du contrat (4) ; publicité ciblée de façon responsable et mesurée (4) ; présentation claire et argumentée (4).",
    points: 20,
  },
];

// ---------------------------------------------------------------------------
// QCM par compétence (10 questions de 4 options chacun)
// Format lu par le générateur d'exercices : « 1) … A) …   B) … » + « 1-B  2-C … ».
// Aucune lettre majuscule A, B, C ou D suivie d'une parenthèse fermante dans les énoncés et les options.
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

const QCM_C1: Q[] = [
  ["Quel est le premier objectif d'une étude de marché pour une petite activité ?", ["Choisir la couleur du logo", "Comprendre la demande, les clients et la concurrence avant d'agir", "Acheter des abonnés", "Rédiger les conditions générales de vente"], 1],
  ["Qu'est-ce qu'un persona ?", ["Le portrait type d'un client cible, construit à partir de données réelles", "Le pseudonyme du dirigeant", "Un concurrent direct", "Un logiciel de statistiques"], 0],
  ["Que permet une matrice forces, faiblesses, opportunités, menaces ?", ["Calculer un taux d'engagement", "Programmer des publications", "Faire le point sur la situation interne et l'environnement de l'activité", "Remplacer le business plan"], 2],
  ["Quelle source permet d'observer gratuitement la concurrence ?", ["Les comptes, sites et avis publics des concurrents", "Les mots de passe des concurrents", "Les fichiers clients achetés", "Les messages privés des concurrents"], 0],
  ["Un outil d'IA générative donne un chiffre de marché sans source. Que faire ?", ["Le publier tel quel", "Le vérifier auprès d'une source fiable ou ne pas l'utiliser", "L'arrondir", "Le présenter comme une estimation officielle"], 1],
  ["Quelle donnée ne faut-il pas saisir dans un outil d'IA générative grand public ?", ["Une question générale sur le marketing", "Un exemple fictif", "Un plan de publication sans nom", "Les données personnelles identifiables de ses clients"], 3],
  ["La proposition de valeur exprime :", ["Le prix le plus bas du marché", "Le bénéfice principal apporté au client et ce qui distingue l'offre", "La liste des réseaux utilisés", "Le chiffre d'affaires visé"], 1],
  ["Se positionner, c'est :", ["Copier le leader du marché", "Être présent sur tous les réseaux", "Choisir une cible et une place distincte dans l'esprit des clients", "Baisser ses prix en permanence"], 2],
  ["Quel outil gratuit aide à repérer la saisonnalité des recherches sur un sujet ?", ["Un outil de tendances des recherches en ligne", "Un logiciel de comptabilité", "Un client de messagerie", "Un traitement de texte"], 0],
  ["Pourquoi analyser les avis clients des concurrents ?", ["Pour les copier sur son propre site", "Pour leur répondre à leur place", "Pour repérer les attentes et les insatisfactions du marché", "Pour obtenir leurs coordonnées"], 2],
];

const QCM_C2: Q[] = [
  ["Que regroupe la plateforme de marque ?", ["Les identifiants des réseaux sociaux", "La mission, les valeurs, la promesse et le ton de la marque", "Les tarifs", "La liste des fournisseurs"], 1],
  ["Une ligne éditoriale définit :", ["Les sujets, le ton et les formats des contenus publiés", "Le budget publicitaire uniquement", "Le nombre d'abonnés à atteindre", "Le contrat avec un influenceur"], 0],
  ["À quoi sert un calendrier de publication ?", ["À calculer la TVA", "À répondre aux avis", "À planifier à l'avance les sujets, formats, dates et réseaux", "À stocker les photos"], 2],
  ["Comment choisir ses réseaux sociaux ?", ["Être présent partout dès le départ", "Choisir le réseau à la mode", "Suivre le choix des concurrents sans analyse", "Selon la cible, l'offre et le temps disponible"], 3],
  ["Qu'appelle-t-on l'e-réputation ?", ["L'image d'une personne ou d'une marque telle qu'elle apparaît en ligne", "Le classement d'un site dans les moteurs de recherche uniquement", "La note de crédit de l'entreprise", "Le nombre de publications"], 0],
  ["Face à un avis négatif, la meilleure réponse est :", ["Le supprimer ou l'ignorer", "Répondre publiquement avec calme, reconnaître le problème et proposer une solution", "Accuser le client", "Publier de faux avis positifs"], 1],
  ["Publier de faux avis clients constitue :", ["Une bonne pratique de lancement", "Une obligation légale", "Une pratique commerciale trompeuse interdite", "Une technique de référencement recommandée"], 2],
  ["Comment utiliser l'IA générative pour sa stratégie éditoriale ?", ["Publier ses textes sans relecture", "Lui confier ses données clients", "La laisser décider seule de la stratégie", "Chercher des idées et reformuler, puis relire, vérifier et adapter au ton de la marque"], 3],
  ["Une identité visuelle cohérente repose notamment sur :", ["Des couleurs, typographies et styles d'images constants sur tous les supports", "Un nouveau logo chaque mois", "Des couleurs différentes sur chaque réseau", "Des textes en image uniquement"], 0],
  ["Quel élément rend un texte de marque plus facile à lire pour tous ?", ["Des phrases très longues", "Un vocabulaire technique non expliqué", "Des phrases courtes et des mots simples", "Des majuscules partout"], 2],
];

const QCM_C3: Q[] = [
  ["À quoi sert le texte alternatif d'une image publiée ?", ["À protéger l'image contre la copie", "À décrire l'information de l'image aux personnes qui ne la voient pas", "À augmenter la portée payante", "À changer le format de l'image"], 1],
  ["Une vidéo courte est accessible lorsqu'elle :", ["Comporte des sous-titres fidèles et synchronisés", "Démarre avec le son très fort", "Contient beaucoup de clignotements", "N'a aucun texte"], 0],
  ["Comment écrire des mots-dièse lisibles par les lecteurs d'écran ?", ["Tout en minuscules collées", "Avec des émojis au milieu", "En mettant une majuscule au début de chaque mot", "En les répétant plusieurs fois"], 2],
  ["Pourquoi ne pas transmettre une information uniquement par la couleur ?", ["Parce que les couleurs sont payantes", "Parce que les réseaux l'interdisent", "Parce que cela ralentit la publication", "Parce que certaines personnes ne distinguent pas les couleurs"], 3],
  ["Une allégation comme « zéro impact sur la planète » est :", ["Absolue, difficile à prouver et susceptible d'être trompeuse", "Toujours autorisée", "Recommandée par la réglementation", "Obligatoire pour les indépendants"], 0],
  ["Avant de publier la photo d'un client reconnaissable, il faut :", ["Rien, la photo appartient au photographe", "Son autorisation écrite précisant l'usage de son image", "Seulement flouter l'arrière-plan", "Prévenir après la publication"], 1],
  ["Une communication inclusive consiste notamment à :", ["Ne représenter qu'un seul type de client", "Utiliser des stéréotypes pour être compris vite", "Représenter la diversité des personnes sans stéréotypes et rendre ses contenus accessibles", "Écrire avec un jargon spécialisé"], 2],
  ["Avant d'utiliser une image produite par IA générative dans une publicité, il faut :", ["La présenter comme une photo réelle", "Imiter le visage d'une personne connue", "Supprimer toute mention", "Vérifier les droits d'utilisation et être transparent lorsque l'image peut tromper le public"], 3],
  ["Quel geste relève de la sobriété numérique ?", ["Compresser ses images et vidéos avant publication", "Publier dix fois par jour le même contenu", "Conserver tous ses fichiers en plusieurs copies inutiles", "Utiliser uniquement des vidéos très longues"], 0],
  ["Décliner un même contenu en vidéo, carrousel et article permet :", ["De tromper l'algorithme", "De toucher des publics différents en adaptant le format à chaque réseau", "D'éviter de citer ses sources", "De supprimer les sous-titres"], 1],
];

const QCM_C4: Q[] = [
  ["Qu'est-ce que la portée d'une publication ?", ["Le nombre de commentaires", "Le nombre de comptes différents qui ont vu la publication", "Le nombre de publications du mois", "Le budget publicitaire"], 1],
  ["Comment calculer le taux d'engagement utilisé dans la formation ?", ["Interactions divisées par portée", "Abonnés divisés par publications", "Clics divisés par ventes", "Portée divisée par abonnés"], 0],
  ["Une publication touche 2 000 comptes et obtient 100 interactions. Son taux d'engagement est de :", ["2 pour cent", "20 pour cent", "5 pour cent", "50 pour cent"], 2],
  ["Quel signal aide généralement une publication à être davantage diffusée par l'algorithme ?", ["L'achat d'abonnés", "La publication d'un texte vide", "La suppression des commentaires", "Les interactions de qualité : commentaires, partages, enregistrements"], 3],
  ["Pourquoi ne pas acheter d'abonnés ?", ["Cela fausse les statistiques et peut être sanctionné par les plateformes", "C'est obligatoire pour les nouveaux comptes", "Cela améliore toujours les ventes", "Cela remplace la ligne éditoriale"], 0],
  ["À quoi sert une fiche d'établissement en ligne pour une activité locale ?", ["À stocker ses factures", "À apparaître dans les recherches locales et sur les cartes avec ses avis", "À programmer ses publications", "À envoyer des infolettres"], 1],
  ["Recycler un contenu consiste à :", ["Le supprimer après une semaine", "Le copier chez un concurrent", "Le réutiliser sous d'autres formats ou à d'autres moments en l'adaptant", "Le republier tel quel chaque jour"], 2],
  ["Animer sa communauté, c'est notamment :", ["Bloquer toutes les questions", "Publier sans jamais répondre", "Désactiver les commentaires", "Répondre aux commentaires et aux messages et susciter les échanges"], 3],
  ["Un KPI est :", ["Un indicateur clé qui mesure l'atteinte d'un objectif", "Un réseau social professionnel", "Un format de vidéo", "Un mot-dièse"], 0],
  ["Après un mois de mesures, la bonne démarche est de :", ["Tout arrêter si les chiffres sont bas", "Analyser les indicateurs, comparer à l'objectif et réajuster la stratégie", "Changer de réseau chaque semaine", "Ignorer les statistiques"], 1],
];

const QCM_C5: Q[] = [
  ["Qu'est-ce qu'un appel à l'action ?", ["Une invitation claire à faire une action précise, comme réserver ou télécharger", "Un appel téléphonique non sollicité", "Une publicité imposée", "Un commentaire négatif"], 0],
  ["Pour envoyer une infolettre commerciale à des particuliers, il faut en principe :", ["Acheter un fichier d'adresses", "Leur consentement préalable et un lien de désinscription dans chaque message", "Une simple adresse trouvée sur un réseau social", "L'accord de la plateforme uniquement"], 1],
  ["Quel texte européen protège les données personnelles des prospects et clients ?", ["La loi sur l'influence commerciale", "Le code de la route", "Le règlement général sur la protection des données, ou RGPD", "Le code du travail"], 2],
  ["Une case de consentement conforme est :", ["Pré-cochée par défaut", "Cachée dans les conditions générales", "Obligatoire pour télécharger tout contenu", "Non pré-cochée, claire et propre à la finalité"], 3],
  ["Quelle autorité française contrôle l'application du RGPD ?", ["La CNIL", "L'Arcom uniquement", "La Banque de France", "La chambre des métiers"], 0],
  ["La loi n° 2023-451 du 9 juin 2023 impose à un contenu d'influence commerciale :", ["Aucune mention particulière", "La mention claire « publicité » ou « collaboration commerciale »", "Un logo de la marque uniquement", "Une mention en fin de vidéo seulement si l'influenceur le souhaite"], 1],
  ["Une collaboration avec un influenceur rémunéré doit reposer sur :", ["Un accord oral", "Un simple message privé", "Un contrat écrit précisant notamment l'objet, la rémunération et les obligations légales", "Aucun document"], 2],
  ["Un ciblage publicitaire responsable évite :", ["De choisir une zone géographique", "De définir un objectif", "De mesurer les résultats", "De cibler à partir de données sensibles comme la santé ou les opinions"], 3],
  ["Combien de temps conserver les données d'un prospect qui ne répond plus, selon les recommandations de la CNIL ?", ["Trois ans à compter du dernier contact", "Sans limite", "Une semaine", "Cinquante ans"], 0],
  ["Quel indicateur mesure la transformation de la communauté en clients ?", ["Le nombre de mots-dièse", "Le taux de conversion des demandes ou visites en ventes", "La taille du logo", "Le nombre de publications"], 1],
];

export const MCR21_QCM_COMPETENCES: AIContentExercise[] = [
  qcmExercice("QCM C1 — Marché, concurrence et positionnement", QCM_C1),
  qcmExercice("QCM C2 — Image de marque, stratégie éditoriale et e-réputation", QCM_C2),
  qcmExercice("QCM C3 — Contenus multiformats accessibles et communication responsable", QCM_C3),
  qcmExercice("QCM C4 — Algorithmes, communauté et KPI", QCM_C4),
  qcmExercice("QCM C5 — Conversion, RGPD et influence éthique", QCM_C5),
];

/**
 * Mélange voulu de mises en situation et de QCM : deux mises en situation puis un QCM, cinq fois
 * (MS1, MS2, QCM C1, MS3, MS4, QCM C2, MS5, MS6, QCM C3, MS7, MS8, QCM C4, MS9, MS10, QCM C5).
 * Chaque QCM de compétence arrive après la première mise en situation de cette compétence.
 * Les copies de `marketingContenus21hHumanized.ts` sont choisies d'après le titre.
 */
export const MCR21_EXERCICES_COMPLETS: AIContentExercise[] = (() => {
  const out: AIContentExercise[] = [];
  MCR21_QCM_COMPETENCES.forEach((qcm, i) => {
    const a = MCR21_EXERCICES[i * 2];
    const b = MCR21_EXERCICES[i * 2 + 1];
    if (a) out.push(a);
    if (b) out.push(b);
    out.push(qcm);
  });
  return out;
})();

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Développer son activité professionnelle grâce au marketing de contenus et aux réseaux sociaux »</strong> : cours détaillé, exemples tirés du fil rouge de Léa et de « Léa Lumière Photo » (personnage et nom fictifs), encadrés « À retenir », quiz et cas pratiques corrigés.</li>
  <li><strong>Plateforme e-learning de KASSIOPEE FORMATION</strong> : support de cours, fiches à retenir, QCM d'entraînement, modèles de documents.</li>
  <li><strong>Modèles de documents</strong> : grille d'analyse concurrentielle, matrice forces, faiblesses, opportunités, menaces, fiche persona, plateforme de marque, calendrier de publication, check-list d'accessibilité des contenus, tableau de bord des KPI, modèle de formulaire de collecte conforme au RGPD, trame de brief et de contrat de collaboration commerciale.</li>
  <li><strong>Fiches de travail des mises en situation</strong> et trame de préparation du cas pratique présenté au jury.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Salle de formation</strong> équipée (vidéoprojecteur, connexion Internet) ; classe virtuelle Google Meet ou Zoom lorsque c'est prévu.</li>
  <li><strong>Réseaux sociaux et outils</strong> présentés de façon neutre : Instagram, Facebook, LinkedIn, TikTok, YouTube, outils de programmation des publications, Canva, outils d'IA générative, fiche d'établissement Google, statistiques des plateformes.</li>
  <li><strong>Matériel du stagiaire</strong> : ordinateur, connexion Internet, micro et caméra ; smartphone utile pour les prises de vue.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>CNIL</strong> : <a href="https://www.cnil.fr/fr/reglement-europeen-protection-donnees">https://www.cnil.fr/fr/reglement-europeen-protection-donnees</a> — RGPD, prospection commerciale, durées de conservation, cookies.</li>
  <li><strong>Légifrance</strong> : <a href="https://www.legifrance.gouv.fr/">https://www.legifrance.gouv.fr/</a> — loi n° 2023-451 du 9 juin 2023 visant à encadrer l'influence commerciale et à lutter contre les dérives des influenceurs sur les réseaux sociaux.</li>
  <li><strong>Ministère de l'Économie</strong> : <a href="https://www.economie.gouv.fr/">https://www.economie.gouv.fr/</a> — influence commerciale, pratiques commerciales trompeuses, avis en ligne.</li>
  <li><strong>Accessibilité numérique</strong> : <a href="https://accessibilite.numerique.gouv.fr/">https://accessibilite.numerique.gouv.fr/</a> — RGAA et bonnes pratiques de contenu.</li>
  <li><strong>Entreprendre.service-public.fr</strong> : <a href="https://entreprendre.service-public.fr/">https://entreprendre.service-public.fr/</a> — obligations des professionnels, création et développement d'activité.</li>
</ul>`;

/**
 * Vidéos : uniquement des recherches YouTube déjà utilisées ailleurs dans le dépôt (preset webmarketing).
 * Aucune vidéo précise imposée, aucun identifiant inventé.
 */
export const MCR21_VIDEOS = [
  { title: "Construire un persona marketing", description: "Partir des données clients pour décrire la cible.", url: "https://www.youtube.com/results?search_query=construire+persona+marketing" },
  { title: "Stratégie social media pour TPE", description: "Choisir ses réseaux et sa ligne éditoriale.", url: "https://www.youtube.com/results?search_query=strat%C3%A9gie+r%C3%A9seaux+sociaux+TPE" },
  { title: "Fixer des objectifs SMART en webmarketing", description: "Relier objectifs, indicateurs et échéances.", url: "https://www.youtube.com/results?search_query=objectifs+SMART+webmarketing" },
  { title: "Accessibilité numérique : les bases", description: "RGAA, WCAG et bonnes pratiques de contenu.", url: "https://www.youtube.com/results?search_query=accessibilit%C3%A9+num%C3%A9rique+RGAA+bases" },
  { title: "Optimiser sa fiche Google Business Profile", description: "Référencement local et avis clients.", url: "https://www.youtube.com/results?search_query=optimiser+fiche+google+business+profile" },
  { title: "Les leviers d'acquisition digitale", description: "Réseaux sociaux, référencement, emailing : avantages et limites.", url: "https://www.youtube.com/results?search_query=leviers+acquisition+digitale+TPE" },
];

export const MCR21_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: MCR21_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: MCR21_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement de début (10 questions, corrigé expliqué) et QCM de fin (10 questions)
// ---------------------------------------------------------------------------
export const MCR21_POSITIONNEMENT_TITRE = "Positionnement — vos repères de départ en marketing de contenus et réseaux sociaux";
export const MCR21_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Qu'est-ce qu'un persona en marketing ?", options: ["Un concurrent", "Le portrait type d'un client cible", "Un logiciel de création", "Un mot-dièse"], correctIndex: 1 },
  { question: "Que permet une analyse de la concurrence ?", options: ["Repérer les offres, prix et points forts des concurrents pour se distinguer", "Copier les publications des concurrents", "Obtenir leurs fichiers clients", "Fixer la TVA"], correctIndex: 0 },
  { question: "Que définit une ligne éditoriale ?", options: ["Le budget publicitaire", "Le contrat d'un influenceur", "Les sujets, le ton et les formats des contenus", "Le nombre d'abonnés"], correctIndex: 2 },
  { question: "Comment répondre à un avis client négatif ?", options: ["Le supprimer", "L'ignorer", "Accuser le client", "Avec calme, en reconnaissant le problème et en proposant une solution"], correctIndex: 3 },
  { question: "À quoi sert le texte alternatif d'une image ?", options: ["À décrire l'image aux personnes qui ne la voient pas", "À protéger l'image", "À augmenter le budget", "À changer sa couleur"], correctIndex: 0 },
  { question: "Avant de publier la photo d'un client reconnaissable, il faut :", options: ["Le prévenir après publication", "Son autorisation écrite", "Flouter le décor seulement", "Rien de particulier"], correctIndex: 1 },
  { question: "Comment calculer le taux d'engagement utilisé dans la formation ?", options: ["Abonnés divisés par publications", "Clics divisés par ventes", "Interactions divisées par portée", "Portée divisée par abonnés"], correctIndex: 2 },
  { question: "Qu'est-ce qu'un KPI ?", options: ["Un réseau social", "Un format de vidéo", "Un mot-dièse", "Un indicateur clé de performance"], correctIndex: 3 },
  { question: "Quel règlement européen protège les données personnelles des prospects ?", options: ["Le RGPD", "La loi sur l'influence commerciale", "Le code de la consommation", "Le code du travail"], correctIndex: 0 },
  { question: "Quelle mention doit signaler un contenu d'influence commerciale ?", options: ["« Merci »", "« Publicité » ou « collaboration commerciale »", "« Nouveau »", "Aucune mention"], correctIndex: 1 },
];

/** Explications du corrigé du positionnement, dans l'ordre des questions. */
export const MCR21_QCM_DEBUT_EXPLICATIONS: string[] = [
  "Le persona décrit un client type (situation, besoins, freins, habitudes) à partir de données réelles ; il guide le choix des messages et des réseaux (module 1).",
  "L'analyse de la concurrence sert à repérer les offres, les prix, les styles de communication et les avis, pour trouver un positionnement distinct (module 1).",
  "La ligne éditoriale fixe les sujets, le ton et les formats ; elle rend la communication cohérente et reconnaissable (module 2).",
  "Une réponse calme et constructive à un avis négatif rassure les futurs clients ; supprimer ou acheter des avis est trompeur (module 2).",
  "Le texte alternatif décrit l'information utile de l'image pour les personnes aveugles ou malvoyantes qui utilisent un lecteur d'écran (module 3).",
  "L'image d'une personne est protégée : sa diffusion suppose son autorisation, de préférence écrite et précise sur les usages (module 3).",
  "Dans la formation, le taux d'engagement rapporte les interactions (mentions j'aime, commentaires, partages, enregistrements) à la portée de la publication (module 4).",
  "Un KPI, indicateur clé de performance, mesure l'atteinte d'un objectif : portée, engagement, clics, demandes de devis, ventes (module 4).",
  "Le RGPD (règlement UE 2016/679) encadre la collecte et l'usage des données personnelles ; la CNIL en contrôle l'application (module 5).",
  "La loi n° 2023-451 du 9 juin 2023 impose d'indiquer clairement « publicité » ou « collaboration commerciale » sur les contenus d'influence commerciale (module 5).",
];

export const MCR21_QCM_FIN: AIQCMQuestion[] = [
  { question: "Que permet une matrice forces, faiblesses, opportunités, menaces ?", options: ["Programmer ses publications", "Faire le point sur sa situation interne et son environnement", "Calculer un taux de clic", "Rédiger un contrat"], correctIndex: 1 },
  { question: "Un outil d'IA générative donne un chiffre sans source. Que faites-vous ?", options: ["Je le vérifie auprès d'une source fiable ou je ne l'utilise pas", "Je le publie", "Je l'arrondis", "Je le présente comme officiel"], correctIndex: 0 },
  { question: "Que regroupe la plateforme de marque ?", options: ["Les mots de passe", "Les tarifs", "La mission, les valeurs, la promesse et le ton", "La liste des abonnés"], correctIndex: 2 },
  { question: "Publier de faux avis clients est :", options: ["Recommandé au lancement", "Obligatoire", "Sans conséquence", "Une pratique commerciale trompeuse interdite"], correctIndex: 3 },
  { question: "Comment écrire un mot-dièse lisible par un lecteur d'écran ?", options: ["Tout en minuscules collées", "Avec une majuscule au début de chaque mot", "Avec des émojis au milieu", "En le répétant"], correctIndex: 1 },
  { question: "Une publication touche 4 000 comptes et obtient 280 interactions. Quel est son taux d'engagement ?", options: ["7 pour cent", "14 pour cent", "28 pour cent", "0,7 pour cent"], correctIndex: 0 },
  { question: "Pourquoi ne pas acheter d'abonnés ?", options: ["C'est trop cher", "C'est obligatoire", "Cela fausse les statistiques et peut être sanctionné par les plateformes", "Cela améliore toujours les ventes"], correctIndex: 2 },
  { question: "Une case de consentement à l'infolettre conforme est :", options: ["Pré-cochée", "Cachée dans les conditions générales", "Obligatoire pour accéder au site", "Non pré-cochée et claire sur la finalité"], correctIndex: 3 },
  { question: "Combien de temps conserver les données d'un prospect inactif, selon les recommandations de la CNIL ?", options: ["Sans limite", "Trois ans à compter du dernier contact", "Une semaine", "Dix ans"], correctIndex: 1 },
  { question: "Quelle loi encadre l'influence commerciale sur les réseaux sociaux ?", options: ["La loi n° 2023-451 du 9 juin 2023", "La loi de 1901 sur les associations", "Le code de la route", "La loi sur l'eau"], correctIndex: 0 },
];

export const MCR21_EVAL_PACK: AIEvalPack = {
  qcmDebut: MCR21_QCM_DEBUT,
  qcmFin: MCR21_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin du jour 2) — la communication de Léa avant son relancement, cas fictif",
    contexte:
      "Léa (« Léa Lumière Photo », personnage et nom fictifs) publie quand elle a le temps, sans ligne éditoriale. Ses visuels comportent des textes gris clair sur fond blanc, ses vidéos n'ont pas de sous-titres et ses images n'ont pas de texte alternatif. Elle a publié la photo d'un couple de clients sans leur demander. Elle envisage d'écrire « séances zéro impact » et d'acheter 1 000 abonnés pour paraître plus crédible.",
    questions: [
      { question: "Quels éléments de positionnement et de ligne éditoriale lui manquent, et que proposez-vous ?", reponseAttendue: "Cible et persona définis, proposition de valeur, piliers de contenus, ton, calendrier de publication réaliste ; choix des réseaux selon la cible.", points: 5 },
      { question: "Quels défauts d'accessibilité relevez-vous et comment les corriger ?", reponseAttendue: "Contraste insuffisant à renforcer, sous-titres à ajouter aux vidéos, textes alternatifs à rédiger, information jamais donnée seulement par la couleur, mots-dièse avec majuscules.", points: 5 },
      { question: "Quels risques juridiques ou éthiques identifiez-vous ?", reponseAttendue: "Diffusion de l'image des clients sans autorisation : demander un accord écrit ou retirer la photo ; allégation « zéro impact » absolue et invérifiable, susceptible d'être trompeuse ; achat d'abonnés qui fausse les statistiques et contrevient aux règles des plateformes.", points: 5 },
      { question: "Quels indicateurs lui conseillez-vous de suivre après les corrections ?", reponseAttendue: "Portée, taux d'engagement, abonnés gagnés, clics vers le site, demandes de devis et réservations, suivis chaque mois dans un tableau de bord avec des objectifs.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale interne (jour 3) — présentation de la stratégie du stagiaire et QCM, grille d'acquisition des compétences C1 à C5",
    exercices: [
      {
        titre: "Partie 1 — Marché, concurrence et positionnement (C1)",
        consigne: "Présentez l'analyse du marché et de trois concurrents de votre activité, en précisant les outils utilisés, dont un outil d'IA, et la façon dont vous avez vérifié les résultats ; formulez votre positionnement.",
        reponseAttendue: "Sources variées et vérifiées ; grille concurrentielle complète ; matrice forces, faiblesses, opportunités, menaces ; persona ; positionnement clair et différenciant.",
        points: 20,
      },
      {
        titre: "Partie 2 — Image de marque et stratégie éditoriale (C2)",
        consigne: "Présentez votre plateforme de marque, votre identité visuelle, votre ligne éditoriale et votre calendrier de publication sur un mois, puis votre règle de réponse aux avis.",
        reponseAttendue: "Plateforme de marque cohérente ; identité visuelle lisible ; piliers de contenus ; calendrier réaliste et daté ; réponses aux avis courtoises et constructives ; usage de l'IA générative encadré.",
        points: 20,
      },
      {
        titre: "Partie 3 — Contenus multiformats accessibles et responsables (C3)",
        consigne: "Présentez une publication réalisée pendant la formation, sous deux formats, et montrez comment elle respecte l'accessibilité, le droit à l'image et une communication responsable et inclusive.",
        reponseAttendue: "Contenu clair avec appel à l'action ; texte alternatif, sous-titres, contrastes ; autorisations nécessaires ; absence d'allégation trompeuse ; transparence sur l'usage de l'IA lorsque nécessaire.",
        points: 20,
      },
      {
        titre: "Partie 4 — Algorithmes, communauté et KPI (C4)",
        consigne: "Interprétez le tableau de statistiques fictif remis par la formatrice : calculez le taux d'engagement et le taux de clic de chaque publication, puis proposez trois ajustements.",
        reponseAttendue: "Calculs justes ; interprétation nuancée ; ajustements argumentés ; tableau de bord avec objectifs.",
        points: 20,
      },
      {
        titre: "Partie 5 — Conversion, RGPD et campagne éthique (C5)",
        consigne: "Présentez votre parcours de conversion, votre formulaire de collecte et votre projet de campagne d'influence ou de publicité, comme dans le cas pratique présenté au jury ; un QCM de 10 questions complète cette partie.",
        reponseAttendue: "Parcours et appels à l'action ; information et consentement conformes au RGPD ; mention « publicité » ou « collaboration commerciale » et contrat écrit ; ciblage responsable ; indicateurs de conversion.",
        points: 20,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pack veille
// ---------------------------------------------------------------------------
export const MCR21_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — loi n° 2023-451 du 9 juin 2023 sur l'influence commerciale",
      titre: "Encadrement de l'influence commerciale sur les réseaux sociaux",
      date: "Octobre 2026",
      commentaire: "La loi n° 2023-451 du 9 juin 2023 visant à encadrer l'influence commerciale et à lutter contre les dérives des influenceurs sur les réseaux sociaux impose notamment la mention claire « publicité » ou « collaboration commerciale », encadre les images retouchées ou produites par IA, interdit la promotion de certains produits et services et prévoit un contrat écrit dans certaines situations. Le texte a été modifié depuis son adoption : la version en vigueur est consultée sur Légifrance avant chaque session.",
      exploitation: "Preuve : module 5 et mise en situation 10 datés. Action : relecture de la version consolidée de la loi avant chaque session et mise à jour de la trame de brief et de contrat.",
    },
    {
      lien: "https://www.cnil.fr/fr/reglement-europeen-protection-donnees",
      titreLien: "CNIL — RGPD, prospection commerciale et durées de conservation",
      titre: "RGPD : information, consentement à la prospection et conservation des données des prospects",
      date: "Octobre 2026",
      commentaire: "Le RGPD (règlement UE 2016/679) et la loi Informatique et Libertés encadrent la collecte des données des prospects : information des personnes, consentement préalable pour la prospection électronique des particuliers, lien de désinscription, conservation limitée (la CNIL recommande trois ans à compter du dernier contact pour un prospect).",
      exploitation: "Preuve : modèle de formulaire de collecte mis à jour dans les ressources. Action : vérification des recommandations de la CNIL avant chaque session.",
    },
    {
      lien: "https://accessibilite.numerique.gouv.fr/",
      titreLien: "Accessibilité numérique — RGAA et European Accessibility Act (directive 2019/882)",
      titre: "Accessibilité des contenus numériques",
      date: "Septembre 2026",
      commentaire: "La directive européenne 2019/882 s'applique depuis le 28 juin 2025 à certains produits et services, dont le commerce électronique, avec une exemption des microentreprises de services. Le RGAA sert de référence pour les bonnes pratiques : textes alternatifs, sous-titres, contrastes, écriture claire, applicables aussi aux publications sur les réseaux sociaux.",
      exploitation: "Preuve : check-list d'accessibilité des contenus et mises en situation 3 et 8. Action : chaque stagiaire vérifie sa situation et applique la check-list à ses publications.",
    },
    {
      lien: "https://eur-lex.europa.eu/",
      titreLien: "EUR-Lex — règlement (UE) 2024/1689 sur l'intelligence artificielle",
      titre: "Transparence des contenus générés par IA",
      date: "Novembre 2026",
      commentaire: "Le règlement européen sur l'intelligence artificielle prévoit, à son article 50, des obligations de transparence, notamment pour signaler les hypertrucages et certains contenus générés ou manipulés par IA, avec une application prévue à partir du 2 août 2026. Le calendrier et les lignes directrices peuvent évoluer : ils sont vérifiés avant chaque session.",
      exploitation: "Preuve : partie « usage éthique de l'IA générative » du module 3. Action : vérification du calendrier d'application et des lignes directrices de la Commission européenne avant chaque session.",
    },
  ],
  metier: [
    {
      lien: "https://www.economie.gouv.fr/",
      titreLien: "Ministère de l'Économie — influence commerciale et pratiques commerciales",
      titre: "Pratiques commerciales en ligne : influence, avis clients, allégations",
      date: "Octobre 2026",
      commentaire: "Les pages officielles rappellent les règles de l'influence commerciale, l'interdiction des faux avis et des pratiques commerciales trompeuses, et les précautions sur les allégations environnementales. Elles servent de référence pour les mises en situation sur l'e-réputation, la communication responsable et la campagne d'influence.",
      exploitation: "Preuve : mises en situation 7, 8 et 10. Action : mise à jour des corrigés en cas d'évolution.",
    },
    {
      lien: "https://entreprendre.service-public.fr/",
      titreLien: "Entreprendre.service-public.fr — développer son activité",
      titre: "Obligations et démarches des indépendants et des TPE",
      date: "Septembre 2026",
      commentaire: "Les fiches officielles présentent les obligations des professionnels (mentions, information du client, protection des données) utiles aux stagiaires qui créent ou développent leur activité ; le support y renvoie plutôt que de figer des seuils qui évoluent.",
      exploitation: "Preuve : liens cités dans les ressources complémentaires. Action : vérification des fiches avant chaque session.",
    },
  ],
  technologique: [
    {
      lien: "https://accessibilite.numerique.gouv.fr/",
      titreLien: "Accessibilité numérique — bonnes pratiques de contenu",
      titre: "Fonctions d'accessibilité des réseaux sociaux",
      date: "Août 2026",
      commentaire: "Les réseaux sociaux proposent des champs de texte alternatif et des sous-titres automatiques dont les emplacements et la qualité changent régulièrement ; les sous-titres automatiques doivent être relus. Les démonstrations sont refaites avant chaque session sur les versions en cours.",
      exploitation: "Preuve : check-list d'accessibilité datée. Action : vérification des fonctions sur chaque réseau présenté avant la session.",
    },
    {
      lien: "https://www.cnil.fr/fr/intelligence-artificielle",
      titreLien: "CNIL — intelligence artificielle",
      titre: "Outils d'IA générative et protection des données",
      date: "Novembre 2026",
      commentaire: "Les outils d'IA générative évoluent très vite (fonctions, conditions d'utilisation, réutilisation des données saisies). La formation rappelle de ne pas y saisir de données personnelles de clients, de vérifier les droits sur les contenus produits et de contrôler chaque information.",
      exploitation: "Preuve : mises en situation 1, 2, 6 et 8. Action : mise à jour de la fiche « usage responsable de l'IA générative » avant chaque session.",
    },
    {
      lien: "https://www.economie.gouv.fr/",
      titreLien: "Ministère de l'Économie — numérique et TPE",
      titre: "Évolution des algorithmes et des formats des plateformes",
      date: "Septembre 2026",
      commentaire: "Les plateformes modifient régulièrement la mise en avant des formats (vidéo courte, carrousel) et leurs statistiques. La formation enseigne une méthode durable : tester, mesurer avec des KPI, réajuster, plutôt que des « astuces » figées.",
      exploitation: "Preuve : module 4 et mise en situation 9. Action : actualisation des exemples de statistiques avant chaque session.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedMCR21AICaches(f: FormationInfo = FORMATION_MCR21): void {
  try {
    setCachedContentPack(f, MCR21_CONTENT_PACK);
    setCachedEvalPack(f, MCR21_EVAL_PACK);
    setCachedVeillePack(f, MCR21_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
