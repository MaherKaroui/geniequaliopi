/**
 * Preset complet « CAP Déménageur sur véhicule utilitaire léger (RNCP37895) – apprentissage 800 h »
 * — CAP de niveau 3 du ministère de l'Éducation nationale (code diplôme 50031119), parcours certifiants
 * depuis le 01/09/2023, échéance de l'enregistrement le 31/08/2028 ; diplôme défini par l'arrêté du
 * 10 juin 2010. Blocs RNCP37895BC01 à BC07 (BC08 langue vivante et BC09 mobilité facultatifs).
 * Préparé par apprentissage : 800 h sur 2 ans, 500 h au CFA en présentiel (Corbas) et 300 h à distance.
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - Formation 800 h découpée selon le référentiel et le règlement d'examen (EP1, EP2, EP3, EG1 à EG3, PSE)
 *  - AUCUN apprenti pré-importé ; le formateur déjà saisi dans le dossier est conservé
 *  - Pack contenu : analyse des besoins, 10 mises en situation corrigées (diagnostic puis BC01, BC02,
 *    BC03 et prévention) puis 7 QCM de 10 questions, un par bloc obligatoire (BC01 à BC07)
 *  - Pack évaluation : QCM de positionnement début / fin, cas intermédiaire, évaluation finale sur le modèle
 *    des épreuves professionnelles (EP1, EP2, EP3)
 *  - Pack veille (réglementaire / métier / technologique)
 * Fil rouge fictif : MÉRIDIA DÉMÉNAGEMENTS (Vénissieux, 18 salariés, garde-meubles à Saint-Priest) ;
 * clients et salariés fictifs. Les réponses propres à chaque apprenti sont produites par
 * `capDem37895Humanized.ts`.
 */
import type { FormationInfo, ReferentielAnalyse } from "@/types/qualiopi";
import type { AIContentPack, AIContentExercise } from "./aiContentPack";
import type { AIEvalPack, AIQCMQuestion } from "./aiEvalPack";
import type { AIVeillePack } from "./aiVeillePack";
import { setCachedContentPack } from "./aiContentPack";
import { setCachedPack as setCachedEvalPack } from "./aiEvalPack";
import { setCachedVeillePack } from "./aiVeillePack";
import { capdem37895Production, capdem37895SeanceCFA, capdem37895NoteExercice } from "./capDem37895Humanized";

// ---------------------------------------------------------------------------
// Référentiel officiel (fiche France Compétences RNCP37895, arrêté du 10 juin 2010)
// ---------------------------------------------------------------------------
export const REFERENTIEL_CAPDEM37895: ReferentielAnalyse = {
  code: "RNCP37895",
  type: "RNCP",
  intitule: "CAP - Déménageur sur véhicule utilitaire léger",
  niveau: 3,
  certificateur: "MINISTÈRE DE L'ÉDUCATION NATIONALE ET DE LA JEUNESSE",
  dateFinEnregistrement: "2028-08-31",
  actif: true,
  blocs: [
    { code: "RNCP37895BC01", intitule: "Analyse d'une situation professionnelle" },
    { code: "RNCP37895BC02", intitule: "Réalisation du déménagement" },
    { code: "RNCP37895BC03", intitule: "Conduite d'un véhicule et utilisation d'un chariot automoteur de catégorie 3" },
    { code: "RNCP37895BC04", intitule: "Français et Histoire-géographie-enseignement moral et civique" },
    { code: "RNCP37895BC05", intitule: "Mathématiques et physique-chimie" },
    { code: "RNCP37895BC06", intitule: "Éducation physique et sportive" },
    { code: "RNCP37895BC07", intitule: "Prévention-santé-environnement" },
    { code: "RNCP37895BC08", intitule: "Langue vivante (bloc facultatif)" },
    { code: "RNCP37895BC09", intitule: "Mobilité (bloc facultatif)" },
  ],
  prerequis: "Aucun prérequis fixé par la fiche RNCP37895 ; prérequis d'entrée définis par l'organisme (voir fiche formation).",
  publicVise: "Élèves, apprentis, salariés en formation continue, candidats individuels et candidats à la VAE.",
  codesRome: ["N1102"],
  metiers: ["Déménageur"],
  secteurs: [
    "Entreprises pratiquant le déménagement de particuliers et/ou d'entreprises",
    "Entreprises pratiquant la conservation des biens (garde-meubles et self-stockage)",
  ],
  modalitesEvaluation:
    "Règlement d'examen (arrêté du 10 juin 2010) : EP1 Analyse d'une situation professionnelle (UP1, coef. 3, CCF ou écrit ponctuel de 2 h) ; EP2 Réalisation du déménagement (UP2, coef. 10 dont 1 pour la prévention-santé-environnement, CCF ou pratique ponctuelle de 6 h dont 1 h de PSE) ; EP3 Réalisation d'activités spécifiques — utilisation d'un chariot automoteur de catégorie 3 et conduite d'un véhicule (UP3, coef. 4, CCF ou pratique ponctuelle de 1 h 25) ; EG1 Français et histoire-géographie-enseignement moral et civique (coef. 3) ; EG2 Mathématiques-physique-chimie (coef. 2) ; EG3 Éducation physique et sportive (coef. 1) ; langue vivante facultative (oral de 20 min). Les apprentis des CFA habilités sont évalués en contrôle en cours de formation (CCF). Diplôme obtenu avec une moyenne au moins égale à 10/20 ; blocs acquis conservés ; accès par la VAE.",
};

// ---------------------------------------------------------------------------
// Formation
// ---------------------------------------------------------------------------
export const FORMATION_CAPDEM37895: FormationInfo = {
  intitule: "CAP Déménageur sur véhicule utilitaire léger (RNCP37895) – apprentissage 800 h",
  codeRNCP: "RNCP37895",
  objectifs:
    "Formation certifiante.\nObjectif général : préparer par apprentissage le CAP « Déménageur sur véhicule utilitaire léger » (RNCP37895, niveau 3, code diplôme 50031119, ministère de l'Éducation nationale) pour réaliser, au sein d'une entreprise de déménagement et en sécurité, des déménagements de particuliers et d'entreprises avec un véhicule utilitaire léger (fourgon capitonné, éventuellement attelé d'une remorque ou d'un monte-meubles) : préparer sa mission, préparer et charger, transporter, livrer et emménager, terminer sa mission.\nÀ l'issue de la formation, l'apprenti(e) sera capable de :\n- BC01 — Analyser une situation professionnelle (EP1) : collecter et s'approprier les informations et les documents de la mission (devis, lettre de voiture, inventaire, déclaration de valeur), communiquer avec l'entreprise, s'assurer de la validité des documents et de la compatibilité véhicule / attelage / chargement (PTAC, charge utile, volume, permis), préparer le conditionnement, le démontage et le remontage, la manutention et le portage, déterminer et modifier l'itinéraire, respecter les temps de service, gérer une situation d'incident ou d'accident, identifier et localiser un dysfonctionnement.\n- BC02 — Réaliser le déménagement (EP2) : communiquer avec le client et les tiers, préparer le chargement, respecter les temps impartis, remettre en conformité, rassembler les matériels, l'outillage et les matériaux, prendre en charge les objets, le mobilier et les équipements (emballage, démontage), porter et manutentionner en appliquant les principes de sécurité physique et d'économie d'effort, gérer le chargement et l'arrimage du véhicule, organiser les activités sur site (livraison, emménagement, remontage), restituer le véhicule, la caisse mobile, le conteneur, les matériels et les matériaux, maîtriser les risques professionnels.\n- BC03 — Conduire un véhicule et utiliser un chariot automoteur de catégorie 3 (EP3) : prendre en charge un véhicule, une caisse mobile ou un conteneur, conduire le véhicule utilitaire léger en sécurité et de façon économe, utiliser un chariot élévateur en porte-à-faux de catégorie 3 au garde-meubles.\n- BC04 — Communiquer à l'écrit et à l'oral en français (compte rendu d'intervention, réserves, rendre compte d'une expérience professionnelle) et mobiliser les repères d'histoire-géographie et d'enseignement moral et civique.\n- BC05 — Résoudre des problèmes professionnels en mathématiques et en physique-chimie : volumes et cubage, masses et charge utile, proportionnalité, vitesse et durée de trajet, centre de gravité, frottements et freinage.\n- BC06 — Développer sa condition physique et construire durablement sa santé (éducation physique et sportive).\n- BC07 — Prévention-santé-environnement : analyser une situation professionnelle sous l'angle des risques, proposer des mesures de prévention, agir face à une situation d'urgence (sauveteur secouriste du travail), adopter des comportements responsables pour la santé et l'environnement.\n- Blocs facultatifs : BC08 langue vivante (niveau A2) et BC09 mobilité, sur demande de l'apprenti(e).",
  prerequis:
    "Aucun diplôme exigé par le référentiel. Avoir 16 ans au moins (15 ans en sortie de troisième) et au plus 29 ans révolus au début du contrat, sauf exceptions prévues par le Code du travail (personnes en situation de handicap notamment). Aptitude au port de charges et au travail physique vérifiée par le suivi médical de l'employeur. Permis B souhaité à l'entrée ou à obtenir au cours de la formation : il est indispensable pour conduire le véhicule utilitaire léger sur la voie publique et pour la partie conduite de l'épreuve EP3. Contrat d'apprentissage signé avec une entreprise de déménagement. Entretien et test de positionnement à l'entrée.",
  duree: "800 heures",
  dureeSaisiePrioritaire: true,
  modalites: "mixte",
  tarif:
    "Coût global de la formation : 25 000 € pour le parcours de 800 heures, pris en charge par l'OPCO de l'employeur selon le niveau de prise en charge (NPEC) du CAP RNCP37895 ; frais de premier équipement de l'apprenti : 500 €, pris en charge par l'OPCO. Aucun frais pour l'apprenti.",
  programme:
    "MODULE 0 — ACCUEIL, INTÉGRATION, MÉTHODOLOGIE DE L'ALTERNANCE ET POSITIONNEMENT (21 h, dont 7 h à distance)\nAccueil au CFA EVOLUTECH (Corbas), règlement intérieur, référent handicap et médiateur de l'apprentissage ; prise en main de la plateforme de formation à distance ; analyse des besoins, entretien et test de positionnement ; le CAP RNCP37895 : blocs de compétences, épreuves EP1, EP2, EP3 et enseignements généraux, contrôle en cours de formation ; livret d'apprentissage et rôle du maître d'apprentissage ; présentation du fil rouge MÉRIDIA DÉMÉNAGEMENTS (entreprise fictive). Mise en situation : diagnostic de départ.\n\nBLOC 1 — ANALYSE D'UNE SITUATION PROFESSIONNELLE (EP1)\n\nBC01 — Analyse d'une situation professionnelle (105 h, dont 60 h à distance)\nLes étapes d'un déménagement (visite technique, inventaire et cubage, devis, lettre de voiture, déclaration de valeur, conditions générales, prestations économique, standard et luxe) ; collecter et s'approprier les informations, communiquer avec l'exploitation ; documents du conducteur et du véhicule ; compatibilité véhicule / attelage / chargement (PTAC, poids à vide, charge utile, volume utile, remorque, monte-meubles, catégories de permis B, B96 et BE) ; préparer le conditionnement, le démontage et le remontage, la manutention et le portage ; déterminer et modifier l'itinéraire (gabarit, zones à faibles émissions, stationnement et autorisation d'occupation de la voirie) ; durée du travail et temps de service ; incidents, accidents, constat amiable, réserves et déclaration de sinistre ; identifier et localiser un dysfonctionnement. Mises en situation : préparer la mission d'un déménagement ; itinéraire, temps de service et incident.\n\nBLOC 2 — RÉALISATION DU DÉMÉNAGEMENT (EP2)\n\nBC02 — Réalisation du déménagement : préparation, conditionnement, chargement, livraison et emménagement (224 h, dont 40 h à distance)\nPréparation du chantier et protection des locaux ; matériels, outillage et matériaux d'emballage ; conditionnement par type d'objet (vaisselle, verrerie, tableaux, électroménager, informatique, mobilier fragile), marquage des colis ; démontage et remontage du mobilier ; prise en charge des objets, du mobilier et des équipements, inventaire ; plan de chargement, répartition des masses, calage et arrimage (sangles, barres, capiton ; principes de la norme NF EN 12195-1) ; déchargement, livraison et emménagement selon le plan du client ; remise en conformité des lieux ; restitution du véhicule, de la caisse mobile ou du conteneur, des matériels et des matériaux ; fin de mission : lettre de voiture, réserves, déclaration de fin de travail ; garde-meubles. Mises en situation : conditionnement et relation client ; plan de chargement et arrimage ; livraison, emménagement et fin de mission.\n\nBC02 — Maîtrise des risques professionnels : gestes et postures, PRAP, sauveteur secouriste du travail (35 h, dont 7 h à distance)\nTroubles musculosquelettiques et lombalgies ; réglementation de la manutention manuelle (articles R4541-1 et suivants du Code du travail) ; principes généraux de prévention ; démarche de prévention des risques liés à l'activité physique ; principes de sécurité physique et d'économie d'effort ; portage à plusieurs et dans les escaliers ; aides mécaniques (diable, chariot d'escalier, plateaux rouleurs, sangles de portage, monte-meubles) ; équipements de protection individuelle ; formation de sauveteur secouriste du travail. Mise en situation : porter-manutentionner des objets lourds en sécurité.\n\nBC02 — Relation client, qualité de service et RSE (30 h, dont 15 h à distance)\nAccueil et posture professionnelle, écoute et reformulation, information du client, gestion d'une réclamation, relations avec les tiers (voisins, gardien, syndic) ; état des lieux et satisfaction client ; responsabilité sociétale : cartons réutilisables, tri des déchets d'emballage, réemploi et dons de meubles, éco-conduite.\n\nBLOC 3 — CONDUITE D'UN VÉHICULE ET UTILISATION D'UN CHARIOT AUTOMOTEUR DE CATÉGORIE 3 (EP3)\n\nBC03 — Conduite d'un véhicule et utilisation d'un chariot automoteur de catégorie 3 (84 h, dont 14 h à distance)\nPrise en charge d'un véhicule, d'une caisse mobile ou d'un conteneur : vérifications, documents de bord, équipements de sécurité ; caractéristiques du fourgon capitonné (gabarit, porte-à-faux, angles morts) ; attelage et conduite avec remorque ; conduite préventive et économique en charge, manœuvres et stationnement en ville ; risque routier professionnel ; chariot élévateur en porte-à-faux de catégorie 3 (recommandation R489 de l'Assurance maladie) : stabilité, plaque de charge, vérifications de prise de poste, circulation, prise et dépose de charges en hauteur ; autorisation de conduite délivrée par l'employeur. Mises en situation : prise en charge et conduite du VUL avec remorque ; mise en stock au garde-meubles avec le chariot.\n\nENSEIGNEMENTS GÉNÉRAUX ET PRÉVENTION-SANTÉ-ENVIRONNEMENT\n\nBC07 — Prévention-santé-environnement (42 h, dont 25 h à distance)\nDémarches d'analyse (approche par le risque, par le travail, par l'accident) ; santé, sommeil, alimentation, addictions et conduite ; bruit, ambiances thermiques, travail en extérieur ; acteurs de la prévention ; agir face à une situation d'urgence ; consommation et budget ; environnement et développement durable. Mise en situation : analyse d'un accident et conduite à tenir.\n\nBC04 — Français et histoire-géographie-enseignement moral et civique (105 h, dont 60 h à distance)\nCommuniquer à l'oral et à l'écrit, compte rendu d'intervention, lettre de réserves, lire et comprendre des textes, rendre compte d'une expérience liée au métier ; repères historiques et géographiques (territoires, mobilités et réseaux de transport, région Auvergne-Rhône-Alpes) ; enseignement moral et civique.\n\nBC05 — Mathématiques et physique-chimie (84 h, dont 50 h à distance)\nProportionnalité, pourcentages, conversions, aires et volumes (cubage), masses et charge utile, vitesse moyenne et durée de trajet, coûts, statistiques ; masse et poids, centre de gravité et stabilité, leviers, frottements, énergie cinétique et distance de freinage.\n\nBC06 — Éducation physique et sportive (35 h, en présentiel)\nPréparation physique du déménageur, échauffement, endurance, renforcement musculaire, récupération ; activités physiques et sportives évaluées en CCF.\n\nPRÉPARATION À L'EXAMEN (35 h, dont 22 h à distance)\nSituations d'évaluation en CCF, épreuves blanches EP1 (écrit de 2 h), EP2 et EP3, révisions des enseignements généraux, bilan de parcours.",
  methodesEvaluation:
    "Analyse des besoins, entretien et test de positionnement à l'entrée (10 questions ouvertes + QCM de 10 questions) ; évaluations formatives : 10 mises en situation professionnelles corrigées (diagnostic de départ puis BC01, BC02, BC03 et prévention) et un QCM de 10 questions par bloc obligatoire (7 QCM, BC01 à BC07) ; exercices d'application à chaque semaine de formation ; cas pratique intermédiaire ; épreuves blanches EP1, EP2 et EP3 ; test de positionnement de fin. Le diplôme est évalué en contrôle en cours de formation (CCF) par le CFA habilité : situations d'évaluation organisées au CFA et en entreprise ; EP1 (coef. 3), EP2 (coef. 10 dont 1 pour la PSE), EP3 (coef. 4), EG1 français et histoire-géographie-EMC (coef. 3), EG2 mathématiques-physique-chimie (coef. 2), EG3 EPS (coef. 1), langue vivante facultative ; jury composé à parité d'enseignants et de professionnels ; diplôme obtenu avec une moyenne au moins égale à 10/20. Livret d'apprentissage, visites en entreprise et entretiens tripartites ; questionnaires de satisfaction à chaud et à froid.",
  moyensPedagogiques:
    "500 h en présentiel au CFA EVOLUTECH (23 rue des Hêtres, 69960 Corbas) : salle de cours, plateau technique de déménagement (mobilier, cartons et matériaux d'emballage, diables, chariots d'escalier, plateaux rouleurs, sangles de portage, couvertures), fourgon capitonné de 20 m³ avec rails et sangles d'arrimage, remorque, piste de manœuvre, chariot élévateur en porte-à-faux de catégorie 3, équipements de protection individuelle, mannequins et défibrillateur de formation pour le sauvetage secourisme du travail ; 300 h à distance sur la plateforme de formation (cours, vidéos, exercices, QCM en ligne, dépôts et corrections, classes virtuelles) avec assistance pédagogique et technique par mail et téléphone. Étude de cas fil rouge MÉRIDIA DÉMÉNAGEMENTS (entreprise fictive de déménagement à Vénissieux) avec dossiers réalistes : devis, inventaires, lettres de voiture, plans de chargement, itinéraires. Ressources officielles (Légifrance, INRS, Sécurité routière, service-public.fr, eduscol). Formateur référent : Adam BOUZAIANE. Livret d'apprentissage, entretiens de suivi avec l'apprenti(e) et le maître d'apprentissage, visites en entreprise. Référent handicap : adaptation des supports, des rythmes et des modalités d'évaluation, demande d'aménagement des épreuves.",
  publicVise:
    "Apprentis de 16 à 29 ans révolus (15 ans pour un jeune ayant terminé la classe de troisième ; sans limite d'âge pour les personnes en situation de handicap, les sportifs de haut niveau et les créateurs ou repreneurs d'entreprise) en contrat d'apprentissage dans une entreprise de déménagement. Formation accessible aux personnes en situation de handicap selon la compatibilité avec le port de charges : contacter le référent handicap pour étudier les adaptations.",
  delaiAcces:
    "Entrée après entretien, test de positionnement et signature du contrat d'apprentissage, au plus tard dans les 3 mois suivant le début d'exécution du contrat ; réponse à toute demande sous 48 heures ouvrées.",
  dateDebut: "2026-11-20",
  dateFin: "2028-10-16",
  lieu: "CFA EVOLUTECH, 23 rue des Hêtres, 69960 Corbas (présentiel) et plateforme de formation à distance",
  nombreParticipants: "12",
  formateur: "Adam BOUZAIANE",
  rythmeAlternance: "1 semaine en formation / 3 semaines en entreprise",
  typeAction: "apprentissage",
  referentiel: REFERENTIEL_CAPDEM37895,
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Comprendre l'organisation d'un déménagement, de la visite technique à la lettre de voiture, et lire un dossier de mission.",
  "Vérifier la compatibilité entre le véhicule, l'attelage et le chargement (PTAC, charge utile, volume, permis).",
  "Emballer et conditionner chaque type d'objet et démonter / remonter le mobilier sans dommage.",
  "Porter et manutentionner en sécurité en appliquant les principes d'économie d'effort et en utilisant les aides mécaniques.",
  "Établir un plan de chargement et arrimer correctement la charge dans un fourgon capitonné.",
  "Communiquer avec le client et les tiers, gérer une réserve ou une réclamation avec professionnalisme.",
  "Prendre en charge et conduire un véhicule utilitaire léger, avec ou sans remorque, en sécurité et de façon économe.",
  "Utiliser un chariot élévateur de catégorie 3 au garde-meubles dans le respect des règles de sécurité.",
  "Prévenir les risques professionnels et agir face à une situation d'urgence (sauveteur secouriste du travail).",
  "Consolider le français, les mathématiques appliquées au métier et se préparer aux épreuves du CAP en CCF.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins conduite avec chaque apprenti(e) avant l'entrée en formation (entretien d'admission, vérification des prérequis et de la situation au regard du permis B, test de positionnement, échange avec le maître d'apprentissage) fait apparaître un groupe aux profils variés — sortie de troisième ou de seconde, CAP ou baccalauréat professionnel dans un autre domaine, expériences de manutention, de livraison ou d'intérim, reconversion — accueilli dans des entreprises de déménagement de tailles différentes (déménagement de particuliers, transferts d'entreprises, garde-meubles). Trois besoins sont partagés par l'ensemble du groupe.</p>
<ul>
  <li><strong>Travailler en sécurité (BC02, BC07)</strong> : les gestes et postures, l'usage des aides à la manutention et l'arrimage sont pratiqués de façon empirique ; la prévention des troubles musculosquelettiques et du risque routier est prioritaire.</li>
  <li><strong>Analyser et préparer une mission (BC01)</strong> : la lecture des documents (devis, inventaire, lettre de voiture), le calcul des volumes et de la charge utile et le choix de l'itinéraire sont peu maîtrisés.</li>
  <li><strong>Conduire et communiquer (BC03, BC04)</strong> : le permis B est acquis ou en cours selon les apprentis ; la conduite d'un fourgon en charge, la relation avec le client et la rédaction de réserves demandent un entraînement guidé.</li>
</ul>
<p>Les apprentis attendent des démonstrations sur le plateau technique de Corbas, des corrections individualisées, des fiches réflexes utilisables sur les chantiers et une préparation concrète aux situations d'évaluation en CCF (EP1, EP2, EP3).</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Apprentis sans expérience</strong> : démonstrations pas à pas sur le plateau technique, travail en binôme avec un apprenti de deuxième année, fiches réflexes illustrées, progression du geste simple au chantier complet.</li>
  <li><strong>Apprentis déjà expérimentés</strong> : cas complexes (objets lourds, accès difficiles, monte-meubles, transferts d'entreprises), rôle de chef d'équipe pendant les ateliers.</li>
  <li><strong>Permis B</strong> : suivi de l'avancement du permis de chaque apprenti ; tant que le permis n'est pas obtenu, la conduite est travaillée sur piste fermée et en simulation, sans circulation sur la voie publique.</li>
  <li><strong>Formation à distance (300 h)</strong> : séquences courtes, vidéos, QCM avec correction immédiate, classes virtuelles de suivi, assistance technique ; prêt de matériel informatique sur demande.</li>
  <li><strong>Alternance</strong> : chaque semaine de formation se termine par une mission à réaliser en entreprise, validée avec le maître d'apprentissage dans le livret d'apprentissage.</li>
  <li><strong>Accessibilité et handicap</strong> : référent handicap présenté dès l'admission, étude de la compatibilité avec le port de charges avec le médecin du travail, supports adaptés, temps majoré pour les évaluations écrites, demande d'aménagement des épreuves.</li>
</ul>`;

/** 10 mises en situation (diagnostic de départ puis BC01, BC02, BC03 et prévention), corrigés formateur. */
export const CAPDEM37895_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — Diagnostic de départ : mon parcours, mon entreprise de déménagement et mes objectifs",
    consigne:
      "1. Présentez votre parcours (scolarité, diplômes, expériences, stages) et ce qui vous a conduit vers le métier de déménageur. 2. Présentez votre entreprise d'apprentissage : activité (particuliers, entreprises, garde-meubles), effectif, organisation (exploitation, chefs d'équipe), véhicules utilisés (volume, PTAC, remorque, monte-meubles), zone d'intervention. 3. Indiquez votre situation au regard du permis B (obtenu, en cours, date d'examen prévue). 4. Listez les tâches qui vous sont déjà confiées ou que vous avez observées. 5. Évaluez de 1 à 4 votre aisance sur les blocs BC01, BC02, BC03 et sur la prévention, puis concluez par 3 forces, 3 points de vigilance et 3 objectifs reliés aux épreuves EP1, EP2 et EP3.",
    reponseAttendue:
      "Parcours décrit de façon concrète et relié au projet professionnel.\nEntreprise présentée avec des données exactes : activité, effectif, organisation, flotte (fourgons capitonnés, volume en m³, PTAC de 3,5 t, remorque, monte-meubles), zone d'intervention ; l'apprenti distingue ce qu'il sait de ce qu'il doit encore vérifier auprès de son maître d'apprentissage.\nSituation au regard du permis B clairement indiquée, avec un calendrier réaliste : la conduite sur la voie publique et la partie conduite de l'épreuve EP3 l'exigent.\nTâches reliées aux blocs du référentiel (par exemple : lecture de la lettre de voiture = BC01, emballage, portage et chargement = BC02, prise en charge du véhicule = BC03, port des EPI = prévention).\nAutoévaluation cohérente avec l'expérience décrite.\nForces, points de vigilance et objectifs tirés des constats, datés et reliés aux épreuves (EP1 analyse écrite, EP2 réalisation du déménagement, EP3 conduite et chariot).\nBarème : parcours 3, entreprise 5, permis 2, tâches 4, autoévaluation et objectifs 6.",
    points: 20,
  },
  {
    titre: "Exercice 2 — BC01 : préparer la mission d'un déménagement et vérifier la compatibilité véhicule / chargement",
    consigne:
      "MÉRIDIA DÉMÉNAGEMENTS (entreprise fictive) déménage la famille DURAND d'un appartement de 4 pièces au 4e étage avec ascenseur (Lyon 3e) vers une maison à Annecy (accès par une allée de 40 m, étage sans ascenseur). Le dossier comprend : un devis en prestation standard (emballage du fragile par l'entreprise, le reste par le client), un inventaire de 31 m³ et une masse estimée de 2 900 kg, une déclaration de valeur, la lettre de voiture. Véhicules disponibles : fourgons capitonnés de 20 m³ (PTAC 3 500 kg, charge utile 1 050 kg), un fourgon de 12 m³ (PTAC 3 500 kg, charge utile 1 200 kg), une remorque bâchée de PTAC 750 kg (charge utile 520 kg). 1. Listez les informations à extraire de chaque document. 2. Proposez une composition de véhicules compatible avec le volume ET la masse, en justifiant par le calcul. 3. Indiquez la catégorie de permis exigée pour chaque véhicule et pour un fourgon attelé de la remorque. 4. Listez les documents à avoir à bord. 5. Établissez la liste du matériel et des matériaux à préparer (emballage, démontage, portage, arrimage).",
    reponseAttendue:
      "Informations : adresses, dates et horaires, accès (étage, ascenseur, distance de portage, stationnement), prestations à la charge de l'entreprise et du client, inventaire et volume, objets fragiles ou lourds, objets de valeur déclarés, montant de la déclaration de valeur, contacts du client, consignes particulières ; vérification de la cohérence entre devis, inventaire et lettre de voiture, questions à poser à l'exploitation en cas d'écart.\nComposition : il faut au moins 31 m³ et 2 900 kg de charge utile. Deux fourgons de 20 m³ + le fourgon de 12 m³ = 52 m³ et 1 050 + 1 050 + 1 200 = 3 300 kg ≥ 2 900 kg : compatible. Deux fourgons de 20 m³ seuls = 40 m³ mais 2 100 kg : volume suffisant, masse insuffisante. Un fourgon de 20 m³ + le 12 m³ + la remorque = 2 770 kg : insuffisant. Le volume ne suffit jamais à lui seul : la charge utile est contrôlée.\nPermis : tous les véhicules ont un PTAC de 3 500 kg, permis B ; une remorque de PTAC inférieur ou égal à 750 kg peut être attelée avec le permis B.\nDocuments : permis de conduire, certificat d'immatriculation, attestation d'assurance, constat amiable, lettre de voiture et dossier de mission, inventaire, coordonnées de l'exploitation ; documents de la remorque le cas échéant.\nMatériel : cartons standard et livres, caisses à vaisselle, penderies, papier bulle, papier de soie, couvertures, housses à matelas, adhésif et marqueurs ; caisse à outils et sachets pour la visserie ; diables, plateaux rouleurs, sangles de portage, chariot d'escalier ; sangles à cliquet et barres d'arrimage ; protections de sols et d'ascenseur ; EPI.\nBarème : informations 4, composition et calculs 6, permis 3, documents 3, matériel 4.",
    points: 20,
  },
  {
    titre: "Exercice 3 — BC01 : itinéraire, temps de service et gestion d'un incident",
    consigne:
      "Le 12 mars, l'équipe de MÉRIDIA DÉMÉNAGEMENTS doit livrer à Grenoble (104 km depuis le dépôt de Vénissieux) un mobilier chargé la veille. Départ prévu à 7 h 30, livraison attendue à 9 h 30. 1. Calculez la durée du trajet à une vitesse moyenne de 70 km/h et indiquez l'heure d'arrivée prévisible. 2. Listez les contraintes à vérifier avant de choisir l'itinéraire pour un fourgon de 20 m³ (hauteur, zones à faibles émissions, stationnement devant le domicile, horaires). 3. Un accident bloque l'autoroute : décrivez votre démarche pour modifier l'itinéraire et qui vous informez. 4. À la livraison, une commode présente un éclat sur le plateau : décrivez la conduite à tenir et la rédaction des réserves. 5. Rappelez les règles de durée du travail et de repos à respecter pour l'équipe sur cette journée.",
    reponseAttendue:
      "Durée : 104 / 70 = 1,486 h, soit environ 1 h 29 min ; départ 7 h 30, arrivée vers 8 h 59, avec une marge pour la circulation et le stationnement : l'horaire de 9 h 30 est tenable.\nContraintes : hauteur et gabarit du fourgon (ponts, parkings souterrains), zones à faibles émissions et vignette Crit'Air (règles en vigueur à vérifier auprès de la collectivité), rues étroites, autorisation de stationnement ou d'occupation de la voirie demandée à la mairie si nécessaire, horaires de livraison, péages et pauses.\nModification : s'arrêter en sécurité pour consulter le guidage, choisir un itinéraire adapté au gabarit, informer l'exploitation (Laura MOREL) qui prévient le client du nouvel horaire ; aucune manipulation du téléphone en conduisant.\nIncident : constater avec le client, photographier, ne pas contester ni promettre une indemnisation, noter des réserves précises et datées sur la lettre de voiture (objet, nature et emplacement du dommage), faire signer le client et le chef d'équipe, informer l'exploitation ; la déclaration de valeur et les conditions générales encadrent l'indemnisation.\nDurée du travail : durée légale de 35 h par semaine, repos quotidien d'au moins 11 heures consécutives, pauses, durées maximales prévues par le Code du travail et par les règles propres au transport routier (décret n° 83-40 du 26 janvier 1983 pour le personnel roulant) et la convention collective des transports routiers (IDCC 16) ; enregistrement des heures de chacun.\nBarème : calcul 4, contraintes 4, modification 4, incident et réserves 5, durée du travail 3.",
    points: 20,
  },
  {
    titre: "Exercice 4 — BC02 : relation client, protection des lieux et conditionnement",
    consigne:
      "Vous arrivez à 8 h chez Mme GARNIER (cliente fictive), appartement au 3e étage avec ascenseur à Villeurbanne, prestation luxe (emballage complet par l'entreprise). 1. Décrivez l'accueil de la cliente et les informations à échanger. 2. Listez les protections à mettre en place dans l'immeuble et le logement, et les tiers à prévenir. 3. Décrivez le conditionnement de : un service de vaisselle, 6 verres à pied, un écran plat sans carton d'origine, un miroir de 1,20 m, un lave-linge. 4. Expliquez comment marquer les cartons et suivre l'inventaire. 5. La cliente reproche à l'équipe d'être arrivée avec 15 minutes de retard : rédigez votre réponse orale.",
    reponseAttendue:
      "Accueil : se présenter (nom, entreprise, rôle), tenue propre, rappeler le déroulement de la journée, faire le tour du logement avec la cliente, repérer le fragile, les objets de valeur (que la cliente conserve avec elle), ce qui ne part pas, les consignes de destination ; vérifier l'accord avec la lettre de voiture.\nProtections : sols (moquette de protection, cartons à plat), portes et encadrements, rampes, cabine d'ascenseur (protections murales, réservation auprès du gardien ou du syndic), stationnement balisé ; information du gardien et courtoisie envers les voisins.\nConditionnement : assiettes emballées une à une et posées sur la tranche dans une caisse à vaisselle avec calage ; verres à pied enveloppés de papier de soie puis de papier bulle, debout, séparés par des croisillons ; écran plat protégé par du papier bulle et des coins, transporté debout, câbles dans un sachet étiqueté ; miroir protégé par des cornières et du papier bulle, croix d'adhésif, transporté debout dans une caisse ou une couverture ; lave-linge vidangé, tambour bloqué par les brides de transport, tuyaux attachés.\nMarquage : pièce de destination, contenu, « fragile » et « haut » ; numérotation reportée sur l'inventaire, contrôle au chargement et à la livraison.\nRéclamation : écouter sans interrompre, reconnaître le désagrément et s'excuser, expliquer simplement la cause sans accuser, rassurer sur l'organisation de la journée, informer l'exploitation ; rester calme et courtois.\nBarème : accueil 4, protections 4, conditionnement 6, marquage 3, réclamation 3.",
    points: 20,
  },
  {
    titre: "Exercice 5 — BC02 : porter-manutentionner en sécurité les objets lourds",
    consigne:
      "Chez M. et Mme PEREIRA (clients fictifs), 4e étage sans ascenseur à Lyon 7e, l'équipe de trois déménageurs doit descendre un réfrigérateur américain d'environ 110 kg, une armoire normande démontable et 40 cartons de livres. 1. Rappelez la réglementation du port de charges (articles R4541-1 et suivants du Code du travail). 2. Analysez les risques de la situation avec la démarche de prévention des risques liés à l'activité physique. 3. Proposez une organisation : démontage, aides mécaniques, nombre de porteurs, rôle de chacun, communication. 4. Décrivez les principes de sécurité physique et d'économie d'effort à appliquer dans l'escalier. 5. Proposez une alternative si l'escalier est trop étroit.",
    reponseAttendue:
      "Réglementation : l'employeur évite la manutention manuelle ou la limite par des moyens techniques et l'organisation ; un travailleur ne peut porter habituellement des charges supérieures à 55 kg qu'après avoir été reconnu apte par le médecin du travail, sans jamais dépasser 105 kg ; les femmes ne peuvent porter plus de 25 kg (article R4541-9) ; formation à la manutention et information sur les risques.\nAnalyse : masse et encombrement, prise difficile, escalier (marches, paliers, virages), visibilité réduite, fatigue liée à la répétition (40 cartons de livres), risque de chute, d'écrasement et de lombalgie ; observer la situation de travail, identifier les déterminants (objet, environnement, organisation), proposer des améliorations.\nOrganisation : démonter l'armoire, vider le réfrigérateur et le dégivrer, le transporter debout, sur un diable ou un chariot d'escalier sanglé, à au moins deux porteurs avec sangles de portage ; un chef de manœuvre annonce les mouvements ; cartons de livres de petite taille, limités en poids ; itinéraire dégagé et balisé ; pauses et rotation des tâches.\nPrincipes : dos droit, jambes fléchies, charge près du corps, prise solide, pieds écartés et stables, pivoter avec les pieds sans torsion du tronc, regarder où l'on met les pieds, porteur du bas en appui ; gants et chaussures de sécurité.\nAlternative : monte-meubles extérieur (mise en place selon la notice, périmètre de sécurité, autorisation d'occupation de la voirie) ou passage par une fenêtre avec un matériel adapté ; ne jamais improviser un levage.\nBarème : réglementation 4, analyse 4, organisation 5, principes 4, alternative 3.",
    points: 20,
  },
  {
    titre: "Exercice 6 — BC02 : établir le plan de chargement et arrimer la charge",
    consigne:
      "Vous chargez un fourgon capitonné de 20 m³ (charge utile 1 050 kg, longueur utile 4,3 m) avec : un lave-linge (70 kg), un réfrigérateur (75 kg), un canapé trois places (60 kg), un lit démonté et son matelas (55 kg), une table et 6 chaises (70 kg), un buffet (110 kg), 45 cartons (en moyenne 12 kg), des objets divers (100 kg). 1. Calculez la masse totale et vérifiez la charge utile. 2. Établissez l'ordre et le plan de chargement (schéma légendé ou description par zone). 3. Décrivez les moyens de calage et d'arrimage et le principe de l'arrimage par blocage ou par frottement. 4. Expliquez les risques d'une charge mal répartie ou mal arrimée sur la conduite. 5. Listez les vérifications à faire au premier arrêt.",
    reponseAttendue:
      "Masse : 70 + 75 + 60 + 55 + 70 + 110 + 45 × 12 + 100 = 1 080 kg > 1 050 kg : charge utile dépassée de 30 kg ; il faut retirer une partie des cartons (au moins 3 cartons de 12 kg) et les charger dans un autre véhicule. Ne jamais dépasser le PTAC.\nPlan : objets les plus lourds et les plus hauts contre la cloison avant et répartis entre les côtés (électroménager debout, buffet), centre de gravité bas et centré, puis meubles, matelas et canapé sur le côté, cartons lourds en bas et légers en haut en mur stable, fragile protégé et calé, objets à décharger en premier près des portes.\nArrimage : sangles à cliquet fixées sur les rails ou anneaux, barres de blocage, couvertures et capiton entre les objets, mur de cartons jointif ; blocage = la charge s'appuie contre la cloison ou d'autres objets sans espace vide ; frottement = la sangle plaque la charge sur le plancher pour augmenter l'adhérence ; le calcul du nombre de sangles relève de la norme NF EN 12195-1 ; sangles en bon état, étiquetées.\nRisques : surcharge et allongement de la distance de freinage, instabilité en virage et par vent latéral, déplacement de la charge au freinage, casse, blessure à l'ouverture des portes, sanction en cas de contrôle.\nVérifications : tension des sangles, absence de déplacement, ouverture prudente des portes, état des objets fragiles.\nBarème : calcul 5, plan 5, arrimage 5, risques 3, vérifications 2.",
    points: 20,
  },
  {
    titre: "Exercice 7 — BC02 : livraison, emménagement, restitution du véhicule et fin de mission",
    consigne:
      "Fin de la mission DURAND à Annecy. 1. Décrivez l'organisation de la livraison : stationnement, protections, répartition des rôles, placement du mobilier selon le plan de la cliente. 2. Listez les opérations de remontage et de remise en conformité des lieux. 3. Le client constate qu'un carton marqué « cuisine » est arrivé écrasé : rédigez les réserves. 4. Décrivez la fin de mission : signature de la lettre de voiture, déclaration de fin de travail, satisfaction client. 5. Décrivez la restitution du véhicule, des matériels et des matériaux au dépôt, et le traitement des déchets d'emballage.",
    reponseAttendue:
      "Livraison : stationnement au plus près, protections des sols et des passages, chef d'équipe qui oriente selon le plan de la cliente et le marquage des cartons, déchargement dans l'ordre inverse du chargement, contrôle de l'inventaire au fur et à mesure.\nRemontage et remise en conformité : remontage du mobilier démonté avec la visserie étiquetée, mise en place des meubles à l'emplacement demandé, rebranchement simple si prévu au devis, retrait des protections, nettoyage des zones de passage, contrôle de l'absence de dégâts dans l'immeuble.\nRéserves : rédigées sur la lettre de voiture au moment de la livraison, précises et datées (numéro du carton, contenu, nature du dommage : carton écrasé, vaisselle cassée ou non vérifiée), photos, signature du client et du chef d'équipe ; ne pas rédiger de formule vague ; information de l'exploitation.\nFin de mission : vérification de l'inventaire, signature de la lettre de voiture et de la déclaration de fin de travail, remise des documents, questionnaire de satisfaction, remerciements.\nRestitution : retour au dépôt, inventaire du matériel (diables, sangles, couvertures), signalement des anomalies, véhicule nettoyé et plein fait selon la consigne, fiche de retour renseignée ; cartons réutilisables récupérés, déchets triés (carton, plastique, papier) et déposés dans les filières prévues.\nBarème : livraison 4, remontage 4, réserves 5, fin de mission 4, restitution 3.",
    points: 20,
  },
  {
    titre: "Exercice 8 — BC03 : prendre en charge et conduire un fourgon attelé d'une remorque",
    consigne:
      "Vous prenez en charge au dépôt un fourgon capitonné de 20 m³ (PTAC 3 500 kg) et la remorque bâchée de PTAC 750 kg pour un déménagement à Saint-Étienne. 1. Décrivez le tour du véhicule et de la remorque (contrôles visuels et documents). 2. Vérifiez que votre permis B vous autorise à conduire cet ensemble et indiquez ce qui changerait avec une remorque de PTAC 1 200 kg. 3. Décrivez l'attelage et les contrôles avant le départ. 4. Expliquez les adaptations de conduite en charge et avec remorque (vitesse, distances, freinage, virages, vent, marche arrière). 5. Proposez cinq règles d'éco-conduite et trois règles de prévention du risque routier.",
    reponseAttendue:
      "Tour du véhicule : pneus (état, usure, pression), éclairage et signalisation, rétroviseurs, pare-brise et essuie-glaces, niveaux, carrosserie (dégâts déjà présents notés sur la fiche de prise en charge), porte arrière et hayon, équipements (gilet, triangle), propreté de la caisse, sangles et rails ; documents du véhicule et de la remorque, attestation d'assurance, constat amiable.\nPermis : avec le permis B, on peut atteler une remorque de PTAC inférieur ou égal à 750 kg : l'ensemble est autorisé. Avec une remorque de 1 200 kg, l'ensemble atteindrait 4 700 kg : au-delà de 3 500 kg et de 4 250 kg, ni le permis B ni la mention B96 ne suffisent, il faut le permis BE ; il faut aussi respecter la masse remorquable du fourgon indiquée sur le certificat d'immatriculation.\nAttelage : boule et tête d'attelage verrouillées, câble de rupture ou chaîne de sécurité, prise électrique branchée, essai des feux et clignotants, roue jockey relevée, frein de stationnement de la remorque desserré, charge de la remorque répartie et arrimée.\nConduite : vitesse adaptée et limitations applicables, distances de sécurité augmentées, freinage anticipé, virages pris plus larges, attention au vent latéral et aux dépassements, marche arrière lente avec guidage par un équipier, gabarit et hauteur.\nÉco-conduite et risque routier : anticiper, rouler à allure régulière, passer les rapports tôt, couper le moteur à l'arrêt prolongé, vérifier la pression des pneus, éviter la surcharge ; pas de téléphone tenu en main, aucun alcool ni stupéfiant, pauses contre la fatigue, ceinture pour tous les occupants.\nBarème : tour du véhicule 5, permis 4, attelage 3, conduite 5, éco-conduite et prévention 3.",
    points: 20,
  },
  {
    titre: "Exercice 9 — BC03 : utiliser le chariot élévateur de catégorie 3 au garde-meubles",
    consigne:
      "Au garde-meubles de Saint-Priest, vous devez ranger 4 caisses-palettes de garde-meubles (environ 450 kg chacune) sur le deuxième niveau d'un rayonnage à 2,20 m, avec le chariot élévateur frontal de capacité nominale 2 500 kg. 1. Indiquez la catégorie de ce chariot selon la recommandation R489 et ce qui vous autorise à le conduire. 2. Décrivez les vérifications de prise de poste. 3. Expliquez comment lire la plaque de charge et vérifier la stabilité. 4. Décrivez les étapes de la prise et de la dépose d'une caisse en hauteur. 5. Listez les règles de circulation et les interdictions.",
    reponseAttendue:
      "Catégorie : chariot élévateur en porte-à-faux de capacité inférieure ou égale à 6 000 kg = catégorie 3 de la recommandation R489 ; la conduite exige une autorisation de conduite délivrée par l'employeur (articles R4323-55 à R4323-57 du Code du travail) sur la base d'un examen d'aptitude par le médecin du travail, d'un contrôle des connaissances et du savoir-faire (le CACES en est le moyen recommandé) et de la connaissance des lieux et des instructions.\nPrise de poste : tour du chariot, fourches et tablier, chaînes et mât, roues, fuites, niveau de charge de la batterie ou de carburant, avertisseur, feux, freins, direction, ceinture ou système de retenue, commandes hydrauliques.\nPlaque de charge : la capacité diminue lorsque la hauteur de levée et la distance du centre de gravité de la charge augmentent ; vérifier que 450 kg à 2,20 m avec le centre de charge de la caisse est admissible ; charge bien engagée sur les fourches, centrée.\nÉtapes : approche lente, fourches à plat et écartées selon la caisse, engagement complet, légère levée, inclinaison du mât vers l'arrière, déplacement charge basse ; à la dépose : arrêt devant le rayonnage, mât vertical, levée à la hauteur, avance lente, dépose, retrait, descente des fourches avant de manœuvrer.\nCirculation : vitesse réduite, charge basse, regard dans le sens de la marche, marche arrière si la charge masque la vue, priorité aux piétons, avertisseur aux intersections ; interdictions : transporter une personne, lever une personne sans équipement prévu, circuler charge haute, stationner fourches levées, dépasser la capacité.\nBarème : catégorie et autorisation 4, prise de poste 4, plaque de charge 4, étapes 5, circulation 3.",
    points: 20,
  },
  {
    titre: "Exercice 10 — Prévention : analyser un accident, agir en sauveteur secouriste du travail et proposer des mesures",
    consigne:
      "Lors d'un déménagement, un déménageur de MÉRIDIA DÉMÉNAGEMENTS chute dans un escalier en portant un carton de livres de 25 kg : il se plaint du dos et saigne abondamment de l'avant-bras après s'être coupé sur une rampe métallique. 1. Décrivez la conduite à tenir immédiate selon la démarche du sauveteur secouriste du travail. 2. Indiquez les numéros d'urgence et le contenu du message d'alerte. 3. Analysez l'accident (faits, causes liées à l'individu, à la tâche, au matériel, au milieu). 4. Proposez des mesures de prévention en suivant les principes généraux de prévention. 5. Indiquez les obligations de l'employeur après l'accident et le lien avec le document unique.",
    reponseAttendue:
      "Conduite à tenir : protéger (sécuriser l'escalier, écarter le carton), examiner la victime (saignement abondant), secourir en comprimant la plaie directement avec la main protégée ou un pansement, allonger la victime, ne pas la déplacer en cas de douleur du dos sans nécessité, faire alerter les secours puis surveiller jusqu'à leur arrivée.\nAlerte : 15 (SAMU), 18 (pompiers), 112 (numéro d'urgence européen), 114 par SMS ou application pour les personnes ayant des difficultés à parler ou à entendre ; message : identité et numéro de rappel, adresse précise et accès, nature de l'accident, nombre et état des victimes, gestes réalisés ; raccrocher sur instruction.\nAnalyse : faits établis sans jugement ; causes possibles : carton trop lourd et visibilité réduite, escalier étroit et encombré, éclairage insuffisant, rampe saillante, chaussures, fatigue en fin de journée, rythme imposé, absence d'aide à la manutention.\nMesures : supprimer ou réduire le risque à la source (cartons de livres plus petits, aides à la manutention, monte-meubles), protections collectives (dégager et éclairer l'escalier, protéger la rampe), organisation (rotation, pauses, porteur guide), formation aux gestes et postures, EPI (gants, chaussures de sécurité).\nObligations : déclaration de l'accident du travail par l'employeur à la caisse primaire d'assurance maladie dans les 48 heures (hors dimanches et jours fériés) après en avoir été informé, remise de la feuille d'accident, analyse de l'accident et mise à jour du document unique d'évaluation des risques professionnels.\nBarème : conduite à tenir 5, alerte 3, analyse 5, mesures 5, obligations 2.",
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
  ["Le document qui accompagne le déménagement et sur lequel le client porte ses réserves est :", ["Le bon de commande du fournisseur", "La lettre de voiture", "Le certificat d'immatriculation", "La facture d'électricité"], 1],
  ["Le cubage d'un déménagement s'exprime en :", ["Mètres cubes", "Kilogrammes", "Mètres carrés", "Litres par 100 km"], 0],
  ["La charge utile d'un fourgon est :", ["Son volume intérieur", "Le PTAC plus le poids à vide", "La masse maximale de marchandises qu'il peut transporter", "La puissance du moteur"], 2],
  ["Avec le permis B, on peut conduire un véhicule dont le PTAC ne dépasse pas :", ["7 500 kg", "1 500 kg", "12 000 kg", "3 500 kg"], 3],
  ["Avec le permis B, une remorque peut toujours être attelée si son PTAC ne dépasse pas :", ["750 kg", "2 000 kg", "3 500 kg", "100 kg"], 0],
  ["La déclaration de valeur remplie par le client sert à :", ["Fixer l'heure d'arrivée", "Déterminer la limite d'indemnisation des biens en cas de dommage", "Choisir l'itinéraire", "Calculer le salaire de l'équipe"], 1],
  ["Pour stationner un fourgon sur la voie publique devant le domicile du client, il peut être nécessaire d'obtenir :", ["Une autorisation d'occupation de la voirie auprès de la mairie", "Un permis de construire", "Une carte grise provisoire", "L'accord du CSE"], 0],
  ["Le repos quotidien minimal d'un salarié est, en règle générale, de :", ["8 heures consécutives", "11 heures consécutives", "6 heures", "24 heures"], 1],
  ["En cas de dommage constaté à la livraison, les réserves doivent être :", ["Orales seulement", "Rédigées la semaine suivante", "Précises, datées et écrites sur la lettre de voiture", "Interdites"], 2],
  ["Un voyant rouge s'allume au tableau de bord pendant le trajet : il faut d'abord :", ["Continuer jusqu'au client", "Éteindre le voyant", "Accélérer pour arriver plus vite", "S'arrêter en sécurité, consulter la notice et prévenir l'exploitation"], 3],
];

const QCM_BC02: Q[] = [
  ["Les assiettes se rangent dans une caisse à vaisselle :", ["Posées à plat sans protection", "Emballées une à une et posées sur la tranche", "En vrac avec les couverts", "Dans un sac plastique"], 1],
  ["Un carton bien marqué indique :", ["La pièce de destination, le contenu et la mention fragile si besoin", "Le prix d'achat du contenu", "Le nom du déménageur", "Rien, pour la discrétion"], 0],
  ["Avant de transporter un lave-linge, il faut :", ["Le remplir d'eau", "Le coucher sur le côté", "Bloquer le tambour avec les brides de transport", "Retirer la porte"], 2],
  ["Dans un fourgon, les objets les plus lourds se placent :", ["Tout en haut", "Près des portes arrière", "Sur le siège passager", "Contre la cloison avant, centre de gravité bas"], 3],
  ["Une sangle à cliquet sert à :", ["Arrimer la charge sur les points d'ancrage", "Porter un carton à la main", "Remorquer le véhicule", "Fermer les cartons"], 0],
  ["Pour soulever une charge en sécurité, on garde :", ["Les jambes tendues et le dos rond", "Le dos droit, les jambes fléchies et la charge près du corps", "La charge à bout de bras", "Les pieds joints"], 1],
  ["Pour changer de direction en portant une charge, on :", ["Tourne le buste", "Lâche la charge", "Pivote avec les pieds sans torsion du tronc", "Saute"], 2],
  ["Le monte-meubles impose notamment :", ["De ne rien vérifier", "D'y faire monter un collègue", "De le régler à pleine vitesse", "Un périmètre de sécurité sous la zone de levage"], 3],
  ["À la fin de la mission, le client signe :", ["La lettre de voiture et la déclaration de fin de travail", "Le contrat de travail du chef d'équipe", "Le permis du conducteur", "Rien"], 0],
  ["Les cartons et emballages usagés sont :", ["Laissés chez le client sans accord", "Réutilisés quand c'est possible, sinon triés et déposés dans les filières prévues", "Brûlés sur place", "Jetés sur la voie publique"], 1],
];

const QCM_BC03: Q[] = [
  ["Avant de prendre la route, le tour du véhicule comprend notamment :", ["Le contrôle des pneus, de l'éclairage et des rétroviseurs", "Le lavage complet du moteur", "La vidange", "Le changement des plaquettes"], 0],
  ["Un fourgon chargé, par rapport à un fourgon vide :", ["Freine sur une distance plus courte", "Freine sur une distance plus longue", "Ne change rien au freinage", "N'a plus besoin de distance de sécurité"], 1],
  ["La mention B96 permet de conduire un ensemble véhicule et remorque jusqu'à :", ["3 000 kg", "10 000 kg", "4 250 kg", "750 kg"], 2],
  ["Pendant la conduite, l'usage d'un téléphone tenu en main est :", ["Autorisé à l'arrêt au feu rouge", "Autorisé en agglomération", "Autorisé sur autoroute", "Interdit"], 3],
  ["Une marche arrière avec un fourgon se fait de préférence :", ["Lentement, avec le guidage d'un équipier", "Rapidement pour gêner le moins possible", "Sans regarder les rétroviseurs", "Portes arrière ouvertes"], 0],
  ["Selon la recommandation R489, un chariot élévateur frontal en porte-à-faux de capacité inférieure ou égale à 6 000 kg relève de la catégorie :", ["1A", "3", "5", "7"], 1],
  ["Pour conduire un chariot élévateur, le salarié doit disposer :", ["D'un permis poids lourd", "D'un simple accord oral", "D'une autorisation de conduite délivrée par l'employeur", "D'aucun document"], 2],
  ["La capacité indiquée sur la plaque de charge d'un chariot :", ["Est la même quelle que soit la hauteur", "Augmente avec la hauteur", "Ne concerne que les pneus", "Diminue quand la hauteur de levée et le centre de charge augmentent"], 3],
  ["Un chariot élévateur circule :", ["Charge basse, mât incliné vers l'arrière", "Charge haute pour mieux voir", "Avec un passager sur les fourches", "Fourches levées à l'arrêt"], 0],
  ["L'éco-conduite consiste notamment à :", ["Rouler en surrégime", "Anticiper et garder une allure régulière", "Freiner au dernier moment", "Laisser tourner le moteur à l'arrêt prolongé"], 1],
];

const QCM_BC04: Q[] = [
  ["Un compte rendu d'intervention doit être :", ["Long et littéraire", "Écrit au conditionnel", "Factuel, daté, clair et organisé", "Rédigé en langage SMS"], 2],
  ["Reformuler la demande d'un client permet de :", ["Le faire attendre", "Changer sa demande", "Montrer qu'on ne l'écoute pas", "Vérifier qu'on l'a bien comprise"], 3],
  ["Dans une lettre de réserves, on évite :", ["Les formules vagues comme « sous réserve de déballage »", "La date", "La description du dommage", "La signature"], 0],
  ["Rendre compte d'une expérience professionnelle consiste à :", ["Donner son opinion sur ses collègues", "Décrire une situation vécue, ce qu'on a fait et ce qu'on en a appris", "Recopier une notice", "Lister ses loisirs"], 1],
  ["La laïcité garantit notamment :", ["L'obligation d'avoir une religion", "L'interdiction de toute religion", "La liberté de conscience et la neutralité de l'État", "Le droit de vote à 16 ans"], 2],
  ["La région où se situe la ville de Lyon est :", ["La Nouvelle-Aquitaine", "Les Hauts-de-France", "La Bretagne", "L'Auvergne-Rhône-Alpes"], 3],
  ["Refuser un service à une personne en raison de son origine constitue :", ["Une discrimination interdite par la loi", "Un droit du professionnel", "Une simple maladresse", "Une règle de politesse"], 0],
  ["Un réseau de transport est constitué :", ["Uniquement de voitures", "D'axes et de nœuds reliant des lieux", "D'un seul aéroport", "De zones piétonnes seulement"], 1],
  ["Pour lire efficacement une consigne écrite, on :", ["Lit seulement la dernière ligne", "Commence le travail sans lire", "Repère le verbe d'action et les données utiles", "Lit au hasard"], 2],
  ["Le vote est en France :", ["Obligatoire", "Réservé aux propriétaires", "Payant", "Un droit du citoyen, libre et secret"], 3],
];

const QCM_BC05: Q[] = [
  ["Un carton de 0,5 m × 0,4 m × 0,4 m a un volume de :", ["0,08 m³", "1,3 m³", "0,8 m³", "8 m³"], 0],
  ["Un trajet de 140 km à 70 km/h de moyenne dure :", ["1 h 40", "2 h", "1 h 20", "2 h 30"], 1],
  ["Une remise de 10 % sur un devis de 1 800 € donne :", ["1 790 €", "1 700 €", "1 620 €", "1 980 €"], 2],
  ["Le poids d'un objet de masse 50 kg (g = 9,8 N/kg) vaut environ :", ["50 N", "5 N", "9,8 N", "490 N"], 3],
  ["Pour rester stable, un chargement doit avoir son centre de gravité :", ["Bas et centré", "Le plus haut possible", "Près des portes", "Sur le côté droit uniquement"], 0],
  ["Quand la vitesse double, la distance de freinage est multipliée environ par :", ["2", "4", "1", "10"], 1],
  ["1 500 g correspondent à :", ["15 kg", "0,15 kg", "1,5 kg", "150 kg"], 2],
  ["Un diable utilise le principe :", ["De la flottaison", "De l'électricité statique", "Du magnétisme", "Du levier"], 3],
  ["Les frottements entre la charge et le plancher :", ["S'opposent au glissement de la charge", "Font glisser la charge", "N'existent pas dans un fourgon", "Augmentent la vitesse"], 0],
  ["Une consommation de 11 L aux 100 km sur 300 km représente :", ["11 L", "33 L", "30 L", "3,3 L"], 1],
];

const QCM_BC06: Q[] = [
  ["Un échauffement avant une journée de déménagement permet :", ["De fatiguer les muscles", "De remplacer les aides à la manutention", "De préparer le corps à l'effort et de limiter les blessures", "De supprimer les pauses"], 2],
  ["L'endurance se travaille par :", ["Des efforts très courts et maximaux uniquement", "L'immobilité", "Des étirements seuls", "Des efforts modérés et prolongés"], 3],
  ["Le gainage renforce surtout :", ["Les muscles de la sangle abdominale et du dos", "Les muscles des doigts", "La vue", "L'audition"], 0],
  ["Après l'effort, la récupération passe notamment par :", ["L'absence de sommeil", "L'hydratation, le sommeil et des étirements doux", "Un repas très riche juste avant de dormir", "Une nouvelle séance intense"], 1],
  ["Pendant l'effort physique, il est recommandé de :", ["Boire uniquement des sodas", "Ne pas boire", "Boire de l'eau régulièrement", "Boire de l'alcool"], 2],
  ["Une bonne préparation physique du déménageur vise :", ["La performance en compétition seulement", "Le seul développement des biceps", "L'esthétique", "La santé et la capacité à travailler durablement"], 3],
  ["S'organiser pour apprendre et s'entraîner en EPS signifie notamment :", ["Planifier ses séances et analyser ses résultats", "S'entraîner au hasard", "Copier les autres", "Éviter de se fixer des objectifs"], 0],
  ["La fréquence cardiaque :", ["Diminue pendant un effort", "Augmente pendant un effort", "Ne varie jamais", "Se mesure en kilogrammes"], 1],
  ["Pour limiter les douleurs du dos, il est utile de :", ["Rester assis toute la journée", "Porter toujours seul", "Renforcer les muscles du dos et des abdominaux", "Supprimer l'échauffement"], 2],
  ["Exercer sa responsabilité dans un engagement solidaire, c'est par exemple :", ["Gagner seul à tout prix", "Ignorer les règles", "Se moquer des autres", "Respecter les règles, aider et assurer la sécurité d'un partenaire"], 3],
];

const QCM_BC07: Q[] = [
  ["Le premier geste du sauveteur secouriste du travail est de :", ["Protéger", "Courir chercher une boisson", "Déplacer immédiatement la victime", "Filmer la scène"], 0],
  ["Le numéro d'urgence européen est :", ["17", "112", "3615", "36"], 1],
  ["Face à un saignement abondant, il faut :", ["Donner à boire", "Mettre la victime debout", "Comprimer la plaie", "Attendre sans rien faire"], 2],
  ["Le document unique d'évaluation des risques professionnels est établi par :", ["Le client", "Le médecin traitant", "La mairie", "L'employeur"], 3],
  ["Les principes généraux de prévention commencent par :", ["Éviter les risques", "Fournir des EPI", "Afficher des consignes", "Sanctionner les salariés"], 0],
  ["Les troubles musculosquelettiques touchent surtout :", ["La peau", "Les muscles, les tendons et les nerfs", "Les cheveux", "Les dents"], 1],
  ["Une exposition prolongée à un bruit intense peut provoquer :", ["Une meilleure audition", "Une perte de poids", "Une surdité", "Aucun effet"], 2],
  ["Conduire après avoir consommé du cannabis :", ["Est autorisé à petite dose", "Améliore les réflexes", "N'a aucun effet", "Est interdit et dangereux"], 3],
  ["En cas d'accident du travail, l'employeur le déclare à la CPAM dans un délai de :", ["48 heures, hors dimanches et jours fériés", "1 an", "6 mois", "Aucun délai"], 0],
  ["Trier les déchets d'emballage permet :", ["D'augmenter les déchets", "De favoriser leur recyclage et de préserver l'environnement", "De ne rien changer", "D'éviter de nettoyer"], 1],
];

export const CAPDEM37895_QCM_COMPETENCES: AIContentExercise[] = [
  qcmExercice("QCM BC01 — Analyse d'une situation professionnelle", QCM_BC01),
  qcmExercice("QCM BC02 — Réalisation du déménagement", QCM_BC02),
  qcmExercice("QCM BC03 — Conduite d'un véhicule et utilisation d'un chariot automoteur de catégorie 3", QCM_BC03),
  qcmExercice("QCM BC04 — Français et histoire-géographie-enseignement moral et civique", QCM_BC04),
  qcmExercice("QCM BC05 — Mathématiques et physique-chimie", QCM_BC05),
  qcmExercice("QCM BC06 — Éducation physique et sportive", QCM_BC06),
  qcmExercice("QCM BC07 — Prévention-santé-environnement", QCM_BC07),
];

/**
 * Ordre volontaire : les 10 mises en situation d'abord, alignées sur les 10 questions de positionnement ;
 * les 7 QCM ensuite.
 */
export const CAPDEM37895_EXERCICES_COMPLETS: AIContentExercise[] = [...CAPDEM37895_EXERCICES, ...CAPDEM37895_QCM_COMPETENCES];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « CAP Déménageur sur véhicule utilitaire léger – RNCP37895 »</strong> : organisation de l'apprentissage, blocs BC01 à BC07, modalités du CCF ; fil rouge MÉRIDIA DÉMÉNAGEMENTS (entreprise fictive) ; sujet blanc EP1 corrigé et glossaire.</li>
  <li><strong>Cahier d'exercices</strong> : test de positionnement, 10 mises en situation professionnelles (diagnostic, BC01, BC02, BC03 et prévention) ; <strong>corrigés formateur</strong> publiés après correction.</li>
  <li><strong>7 QCM de 10 questions</strong>, un par bloc obligatoire (BC01 à BC07), corrigés en séance.</li>
  <li><strong>Fiches réflexes chantier</strong> : check-list de prise en charge du véhicule, liste de matériel, conditionnement par type d'objet, principes de sécurité physique et d'économie d'effort, plan de chargement et arrimage, rédaction des réserves, conduite à tenir en cas d'accident.</li>
  <li><strong>Préparation à l'examen</strong> : situations d'évaluation en CCF, épreuve blanche EP1 (2 h), grilles d'observation EP2 et EP3.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Plateau technique du CFA (Corbas)</strong> : mobilier d'entraînement, matériaux d'emballage, diables, chariot d'escalier, plateaux rouleurs, sangles de portage, fourgon capitonné de 20 m³ avec rails d'arrimage, remorque, chariot élévateur de catégorie 3, EPI.</li>
  <li><strong>Plateforme de formation à distance</strong> : cours, vidéos, exercices, QCM en ligne, dépôts des travaux, classes virtuelles de suivi, messagerie avec le formateur.</li>
  <li><strong>Outils numériques</strong> : calculateur de volume, cartographie et guidage adapté aux véhicules utilitaires, tableur pour les calculs de charge et de coûts.</li>
  <li><strong>Livret d'apprentissage</strong> : missions en entreprise reliées aux blocs BC01 à BC03, visa du maître d'apprentissage, suivi des visites et des entretiens tripartites.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>France Compétences — fiche RNCP37895</strong> : <a href="https://www.francecompetences.fr/recherche/rncp/37895/">https://www.francecompetences.fr/recherche/rncp/37895/</a> — blocs de compétences, modalités d'évaluation et voies d'accès du CAP « Déménageur sur véhicule utilitaire léger ».</li>
  <li><strong>Légifrance</strong> : <a href="https://www.legifrance.gouv.fr/">https://www.legifrance.gouv.fr/</a> — Code du travail (manutention manuelle, équipements de travail, durée du travail), Code de la route, convention collective des transports routiers (IDCC 16).</li>
  <li><strong>INRS</strong> : <a href="https://www.inrs.fr/">https://www.inrs.fr/</a> — manutention manuelle, troubles musculosquelettiques, chariots automoteurs, risque routier.</li>
  <li><strong>Sécurité routière</strong> : <a href="https://www.securite-routiere.gouv.fr/">https://www.securite-routiere.gouv.fr/</a> — règles de conduite, permis, risque routier professionnel.</li>
  <li><strong>Service-public.fr</strong> : <a href="https://www.service-public.fr/">https://www.service-public.fr/</a> — permis de conduire et remorques, contrat d'apprentissage, déménagement.</li>
  <li><strong>Eduscol</strong> : <a href="https://eduscol.education.fr/">https://eduscol.education.fr/</a> — référentiels et ressources des CAP, prévention-santé-environnement.</li>
  <li><strong>Assurance maladie — risques professionnels</strong> : <a href="https://www.ameli.fr/">https://www.ameli.fr/</a> — prévention, accidents du travail, recommandation R489.</li>
</ul>`;

const CAPDEM37895_VIDEOS = [
  { title: "Le métier de déménageur", description: "Missions, conditions de travail et compétences.", url: "https://www.youtube.com/results?search_query=m%C3%A9tier+d%C3%A9m%C3%A9nageur" },
  { title: "Emballer la vaisselle et le fragile", description: "Techniques de conditionnement d'un déménagement.", url: "https://www.youtube.com/results?search_query=emballer+vaisselle+d%C3%A9m%C3%A9nagement+technique" },
  { title: "Gestes et postures en manutention", description: "Principes de sécurité physique et d'économie d'effort.", url: "https://www.youtube.com/results?search_query=gestes+et+postures+manutention+INRS" },
  { title: "Porter un meuble à deux dans un escalier", description: "Coordination, sangles de portage et sécurité.", url: "https://www.youtube.com/results?search_query=d%C3%A9m%C3%A9nageur+sangles+de+portage+escalier" },
  { title: "Charger et arrimer un utilitaire", description: "Plan de chargement, sangles et calage.", url: "https://www.youtube.com/results?search_query=arrimage+charge+v%C3%A9hicule+utilitaire" },
  { title: "Utiliser un monte-meubles", description: "Mise en place et règles de sécurité.", url: "https://www.youtube.com/results?search_query=monte-meubles+d%C3%A9m%C3%A9nagement+s%C3%A9curit%C3%A9" },
  { title: "Conduire un utilitaire en sécurité", description: "Gabarit, angles morts et conduite en charge.", url: "https://www.youtube.com/results?search_query=conduite+v%C3%A9hicule+utilitaire+s%C3%A9curit%C3%A9" },
  { title: "Atteler une remorque", description: "Vérifications et permis B, B96, BE.", url: "https://www.youtube.com/results?search_query=atteler+remorque+permis+B96" },
  { title: "Chariot élévateur de catégorie 3", description: "Stabilité, plaque de charge et circulation.", url: "https://www.youtube.com/results?search_query=chariot+%C3%A9l%C3%A9vateur+cat%C3%A9gorie+3+R489" },
  { title: "Sauveteur secouriste du travail", description: "Protéger, examiner, alerter, secourir.", url: "https://www.youtube.com/results?search_query=sauveteur+secouriste+du+travail+gestes" },
];

export const CAPDEM37895_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: CAPDEM37895_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: CAPDEM37895_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement début / fin
// ---------------------------------------------------------------------------
export const CAPDEM37895_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Un mètre cube correspond au volume d'un cube de :", options: ["1 m de côté", "10 cm de côté", "100 m de côté", "1 cm de côté"], correctIndex: 0 },
  { question: "Le permis qui permet de conduire une voiture ou un fourgon de 3,5 t au plus est :", options: ["Le permis A", "Le permis B", "Le permis C", "Le permis D"], correctIndex: 1 },
  { question: "Pour soulever un carton posé au sol, il vaut mieux :", options: ["Garder les jambes tendues", "Tourner le buste", "Plier les jambes et garder le dos droit", "Le tirer d'une main"], correctIndex: 2 },
  { question: "Pour emballer un verre, on utilise de préférence :", options: ["Du papier journal mouillé", "Aucun emballage", "Un sac de sport", "Du papier de soie ou du papier bulle"], correctIndex: 3 },
  { question: "Dans un camion, les objets les plus lourds se placent :", options: ["En bas", "En haut", "Sur le toit", "Sur le siège"], correctIndex: 0 },
  { question: "Les chaussures de sécurité sont :", options: ["Un accessoire de mode", "Un équipement de protection individuelle", "Interdites sur les chantiers", "Réservées au chef d'équipe"], correctIndex: 1 },
  { question: "En cas d'accident grave, on peut appeler :", options: ["Le 3615", "Le 36", "Le 15 ou le 112", "Le 0800"], correctIndex: 2 },
  { question: "Un client mécontent doit être :", options: ["Ignoré", "Interrompu", "Contredit", "Écouté calmement"], correctIndex: 3 },
  { question: "Une vitesse moyenne de 60 km/h permet de parcourir en une heure :", options: ["60 km", "6 km", "600 km", "1 km"], correctIndex: 0 },
  { question: "Tenir son téléphone en main en conduisant est :", options: ["Autorisé", "Interdit", "Conseillé", "Obligatoire"], correctIndex: 1 },
];

export const CAPDEM37895_QCM_FIN: AIQCMQuestion[] = [
  { question: "Un fourgon de PTAC 3 500 kg et de poids à vide 2 450 kg a une charge utile de :", options: ["5 950 kg", "3 500 kg", "1 050 kg", "2 450 kg"], correctIndex: 2 },
  { question: "Avec le permis B, l'attelage d'une remorque de PTAC 750 kg derrière un fourgon de PTAC 3 500 kg est :", options: ["Interdit", "Possible seulement avec le permis C", "Possible seulement avec le permis D", "Autorisé"], correctIndex: 3 },
  { question: "Selon l'article R4541-9 du Code du travail, un homme ne porte habituellement plus de 55 kg que :", options: ["S'il a été reconnu apte par le médecin du travail, sans dépasser 105 kg", "S'il le souhaite", "Le week-end", "Jamais, même avec un avis médical"], correctIndex: 0 },
  { question: "Le calcul des forces d'arrimage d'une charge sur un véhicule se réfère à la norme :", options: ["ISO 9001", "NF EN 12195-1", "NF C 15-100", "ISO 14001"], correctIndex: 1 },
  { question: "Les réserves à la livraison sont valables si elles sont :", options: ["Orales", "Générales, comme « sous réserve de déballage »", "Précises, datées, écrites et signées", "Envoyées un an plus tard"], correctIndex: 2 },
  { question: "La conduite d'un chariot élévateur de catégorie 3 exige :", options: ["Un permis poids lourd", "Rien de particulier", "L'accord du client", "Une autorisation de conduite de l'employeur"], correctIndex: 3 },
  { question: "L'épreuve EP2 du CAP « Réalisation du déménagement » a un coefficient de :", options: ["10, dont 1 pour la prévention-santé-environnement", "3", "4", "1"], correctIndex: 0 },
  { question: "L'épreuve EP3 porte sur :", options: ["Le français", "La conduite d'un véhicule et l'utilisation d'un chariot automoteur de catégorie 3", "Les mathématiques", "La langue vivante"], correctIndex: 1 },
  { question: "Le repos quotidien minimal d'un salarié est, en règle générale, de :", options: ["6 heures", "9 heures", "11 heures consécutives", "15 heures"], correctIndex: 2 },
  { question: "Le premier principe général de prévention est de :", options: ["Fournir des EPI", "Afficher les consignes", "Former les salariés", "Éviter les risques"], correctIndex: 3 },
];

export const CAPDEM37895_EVAL_PACK: AIEvalPack = {
  qcmDebut: CAPDEM37895_QCM_DEBUT,
  qcmFin: CAPDEM37895_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin de la première année) — le déménagement de M. et Mme LEROY, Villeurbanne vers Chambéry",
    contexte:
      "Cas fictif. MÉRIDIA DÉMÉNAGEMENTS déménage M. et Mme LEROY d'un appartement au 2e étage sans ascenseur à Villeurbanne vers une maison de plain-pied à Chambéry (environ 110 km). Inventaire : 24 m³, masse estimée 2 100 kg, dont un piano droit d'environ 230 kg et un congélateur coffre. Véhicules : deux fourgons capitonnés de 20 m³ (charge utile 1 050 kg chacun) et la remorque bâchée de PTAC 750 kg (charge utile 520 kg). Le client signale que la rue de départ est étroite et que le stationnement y est réglementé.",
    questions: [
      { question: "Les deux fourgons suffisent-ils ? Justifiez par le calcul et proposez une solution.", reponseAttendue: "Volume : 40 m³ ≥ 24 m³ ; masse : 2 × 1 050 = 2 100 kg, soit exactement la masse estimée, sans aucune marge : la charge utile serait atteinte et toute erreur d'estimation entraînerait une surcharge. Il faut ajouter la remorque (520 kg de charge utile, permis B suffisant car PTAC ≤ 750 kg) ou un troisième véhicule, et vérifier la masse remorquable du fourgon.", points: 5 },
      { question: "Quelles démarches et vérifications préparez-vous pour le stationnement et l'itinéraire ?", reponseAttendue: "Demande d'autorisation d'occupation de la voirie ou de stationnement auprès de la mairie, balisage, vérification de la largeur et des hauteurs, des zones à faibles émissions et des horaires, itinéraire adapté au gabarit, information du client et des voisins.", points: 5 },
      { question: "Comment organisez-vous la descente du piano et du congélateur ?", reponseAttendue: "Analyse de l'escalier, équipe d'au moins quatre porteurs pour le piano avec sangles de portage et chariot à piano ou diable adapté, protections, chef de manœuvre ; congélateur vidé et débranché, transporté debout, sanglé sur un diable ; principes de sécurité physique et d'économie d'effort, EPI.", points: 5 },
      { question: "Comment chargez-vous et arrimez-vous le piano dans le fourgon ?", reponseAttendue: "Piano debout, contre la cloison avant, au centre, sur une couverture, sanglé sur les rails par plusieurs sangles à cliquet, calé par des objets protégés, centre de gravité bas ; répartition des masses entre les véhicules ; contrôle des sangles au premier arrêt.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale — épreuves blanches sur le modèle des épreuves professionnelles EP1, EP2 et EP3 du CAP",
    exercices: [
      {
        titre: "Partie 1 — EP1 blanche : analyse d'une situation professionnelle (écrit de 2 h)",
        consigne: "À partir du dossier MÉRIDIA DÉMÉNAGEMENTS remis en début d'épreuve (devis, inventaire, lettre de voiture, plan d'accès, caractéristiques des véhicules), analysez la mission : informations à retenir, compatibilité véhicule / attelage / chargement, matériel et matériaux, itinéraire et temps de service, conduite à tenir face à un incident.",
        reponseAttendue: "Informations exactes et hiérarchisées, calculs de volume et de charge utile justes, catégories de permis exactes, liste de matériel complète, itinéraire adapté au gabarit et aux contraintes, conduite à tenir conforme ; réponses justifiées et rédigées clairement.",
        points: 20,
      },
      {
        titre: "Partie 2 — EP2 blanche : préparation, conditionnement et protection",
        consigne: "Sur le plateau technique, accueillez le client, protégez les lieux, conditionnez un lot d'objets fragiles et démontez un meuble, puis marquez les colis et renseignez l'inventaire.",
        reponseAttendue: "Communication professionnelle, protections adaptées, conditionnement conforme par type d'objet, démontage soigné avec visserie étiquetée, marquage et inventaire exacts, temps imparti respecté.",
        points: 20,
      },
      {
        titre: "Partie 3 — EP2 blanche : porter-manutentionner, charger et arrimer",
        consigne: "Organisez la manutention d'objets lourds et encombrants avec les aides mécaniques, puis chargez et arrimez le fourgon selon un plan de chargement justifié.",
        reponseAttendue: "Principes de sécurité physique et d'économie d'effort appliqués, aides mécaniques utilisées à bon escient, coordination de l'équipe, masses réparties, charge utile respectée, arrimage efficace et contrôlé, risques professionnels maîtrisés.",
        points: 20,
      },
      {
        titre: "Partie 4 — EP2 blanche : livraison, emménagement, fin de mission et restitution",
        consigne: "Déchargez, placez le mobilier selon le plan du client, remontez le meuble, remettez les lieux en conformité, rédigez des réserves sur un dommage simulé, faites signer la fin de mission et restituez le véhicule et le matériel.",
        reponseAttendue: "Placement conforme au plan, remontage complet, lieux remis en état, réserves précises et datées, documents de fin de mission renseignés, véhicule et matériel restitués et contrôlés, déchets triés.",
        points: 20,
      },
      {
        titre: "Partie 5 — EP3 blanche : conduite du véhicule",
        consigne: "Prenez en charge le fourgon (et la remorque le cas échéant), puis réalisez un parcours de conduite comprenant des manœuvres et une mise à quai ou un stationnement en créneau, sous le contrôle du formateur ; sur piste fermée tant que le permis B n'est pas obtenu.",
        reponseAttendue: "Contrôles de prise en charge complets, conduite sûre et économe, anticipation, respect du Code de la route, manœuvres maîtrisées avec guidage, gabarit respecté.",
        points: 20,
      },
      {
        titre: "Partie 6 — EP3 blanche : utilisation du chariot élévateur de catégorie 3",
        consigne: "Réalisez la prise de poste du chariot, puis la mise en stock et le déstockage de caisses-palettes de garde-meubles en hauteur, en respectant les règles de circulation.",
        reponseAttendue: "Vérifications de prise de poste, lecture correcte de la plaque de charge, prise et dépose sûres, circulation charge basse, respect des piétons et des interdictions, chariot rangé et sécurisé en fin d'utilisation.",
        points: 20,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pack veille
// ---------------------------------------------------------------------------
export const CAPDEM37895_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://www.francecompetences.fr/recherche/rncp/37895/",
      titreLien: "France Compétences — fiche RNCP37895",
      titre: "CAP Déménageur sur véhicule utilitaire léger : fiche active, échéance de l'enregistrement au 31/08/2028",
      date: "Janvier 2026",
      commentaire: "Vérification de la fiche RNCP37895 (niveau 3, code diplôme 50031119) : 7 blocs obligatoires (BC01 à BC07) et 2 blocs facultatifs (langue vivante, mobilité), modalités d'évaluation par CCF ou épreuves ponctuelles, correspondance totale avec l'ancienne fiche RNCP31455. L'échéance du 31/08/2028 couvre la session de référence qui se termine le 16/10/2028 pour les sessions d'examen de juin 2028.",
      exploitation: "Preuve : capture datée de la fiche. Action : contrôle à chaque rentrée de l'état de la fiche et information des apprentis sur le calendrier des CCF.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — Code du travail, manutention manuelle",
      titre: "Port de charges : articles R4541-1 à R4541-11 du Code du travail",
      date: "Février 2026",
      commentaire: "Relecture des obligations de l'employeur (éviter la manutention manuelle, aides mécaniques, information et formation) et des limites de l'article R4541-9 : au-delà de 55 kg seulement après reconnaissance d'aptitude par le médecin du travail, jamais plus de 105 kg ; 25 kg pour les femmes. Règles particulières pour les jeunes travailleurs de moins de 18 ans à vérifier pour les apprentis mineurs.",
      exploitation: "Preuve : fiche mémo datée. Action : mise à jour du chapitre sur le portage, de l'exercice 5 et du QCM BC02.",
    },
    {
      lien: "https://www.service-public.fr/",
      titreLien: "Service-public.fr — permis et remorque",
      titre: "Remorques : permis B, formation B96 et permis BE",
      date: "Mars 2026",
      commentaire: "Vérification des règles d'attelage : remorque de PTAC inférieur ou égal à 750 kg avec le permis B ; ensemble jusqu'à 3 500 kg avec le permis B ; mention B96 après une formation de 7 heures jusqu'à 4 250 kg ; permis BE au-delà. Ces règles conditionnent la composition des véhicules dans les exercices de compatibilité.",
      exploitation: "Preuve : extrait daté. Action : actualisation des exercices 2 et 8 et du QCM BC03.",
    },
    {
      lien: "https://www.grandlyon.com/",
      titreLien: "Métropole de Lyon — zone à faibles émissions",
      titre: "Zone à faibles émissions mobilité (ZFE-m) de la Métropole de Lyon : véhicules utilitaires et vignettes Crit'Air",
      date: "Avril 2026",
      commentaire: "Suivi des règles applicables aux véhicules utilitaires légers dans la ZFE de la Métropole de Lyon (périmètre, vignettes autorisées, dérogations) ; les règles évoluant, elles sont vérifiées sur le site de la Métropole avant chaque session et avant la préparation des itinéraires.",
      exploitation: "Preuve : note de veille datée. Action : mise à jour du chapitre sur l'itinéraire et de l'exercice 3.",
    },
    {
      lien: "https://www.education.gouv.fr/",
      titreLien: "Ministère de l'Éducation nationale",
      titre: "CAP : contrôle en cours de formation et enseignements généraux rénovés",
      date: "Mai 2026",
      commentaire: "Relecture du règlement d'examen du CAP Déménageur sur VUL (arrêté du 10 juin 2010 : EP1 coef. 3, EP2 coef. 10, EP3 coef. 4) et des textes de la rénovation des enseignements généraux du CAP (programme de prévention-santé-environnement du 3 avril 2019), pour l'organisation des situations d'évaluation en CCF.",
      exploitation: "Preuve : tableau de correspondance compétences / situations d'évaluation daté. Action : ajustement du calendrier des CCF et des grilles d'évaluation.",
    },
  ],
  metier: [
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — manutention manuelle et TMS",
      titre: "Prévention des troubles musculosquelettiques et aides à la manutention dans le déménagement",
      date: "Juin 2026",
      commentaire: "Veille sur les ressources de l'INRS consacrées à la manutention manuelle (démarche de prévention, aides mécaniques, organisation du travail) et à la prévention des lombalgies ; intégration des démarches d'analyse de l'activité physique dans les ateliers du plateau technique.",
      exploitation: "Preuve : journal de veille. Action : mise à jour des fiches réflexes « portage » et de l'exercice 5.",
    },
    {
      lien: "https://www.ameli.fr/",
      titreLien: "Assurance maladie — risques professionnels",
      titre: "Recommandation R489 : chariots automoteurs à conducteur porté et autorisation de conduite",
      date: "Juillet 2026",
      commentaire: "Rappel des catégories de chariots de la R489 (catégorie 3 : chariots élévateurs en porte-à-faux de capacité inférieure ou égale à 6 000 kg), du rôle du CACES comme moyen d'évaluation et de l'autorisation de conduite délivrée par l'employeur.",
      exploitation: "Preuve : extrait archivé. Action : actualisation du chapitre sur le chariot, de l'exercice 9 et du QCM BC03.",
    },
    {
      lien: "https://www.ecologie.gouv.fr/",
      titreLien: "Ministère de la Transition écologique",
      titre: "Réduction des déchets d'emballage et réemploi : enjeux pour le déménagement",
      date: "Août 2026",
      commentaire: "Veille sur la réduction et le tri des déchets d'emballage, le réemploi des cartons et des matériaux de protection, les filières de dons et de réemploi du mobilier, utiles à la démarche RSE de l'entreprise et aux échanges avec les clients.",
      exploitation: "Preuve : note de veille. Action : ajout d'une partie RSE dans l'exercice 7 et dans le module relation client.",
    },
  ],
  technologique: [
    {
      lien: "https://www.securite-routiere.gouv.fr/",
      titreLien: "Sécurité routière — risque routier professionnel",
      titre: "Risque routier professionnel : véhicules utilitaires légers, fatigue, téléphone et vitesse",
      date: "Septembre 2026",
      commentaire: "Suivi des campagnes et des recommandations de la Sécurité routière sur le risque routier au travail, première cause de mortalité au travail, et sur les véhicules utilitaires légers : vitesse, distances de sécurité, fatigue, téléphone, chargement.",
      exploitation: "Preuve : journal de veille. Action : mise à jour du chapitre sur la conduite et de l'exercice 8.",
    },
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — risque routier",
      titre: "Équipement et aménagement des véhicules utilitaires : arrimage, cloison de séparation, aides au chargement",
      date: "Octobre 2026",
      commentaire: "Veille sur l'équipement des utilitaires (cloison de séparation, points et rails d'arrimage, hayons, aides au chargement) et sur l'arrimage des charges selon la norme NF EN 12195-1, utile pour les démonstrations sur le fourgon du CFA.",
      exploitation: "Preuve : synthèse archivée. Action : mise à jour de la fiche réflexe « arrimage » et de l'exercice 6.",
    },
    {
      lien: "https://www.ademe.fr/",
      titreLien: "ADEME — éco-conduite",
      titre: "Éco-conduite et réduction des consommations des véhicules utilitaires",
      date: "Novembre 2026",
      commentaire: "Présentation aux apprentis des principes d'éco-conduite (anticipation, allure régulière, pression des pneus, charge maîtrisée) et des outils de suivi de consommation, en lien avec la démarche RSE de l'entreprise.",
      exploitation: "Preuve : journal de veille. Action : fiche méthode « éco-conduite » remise lors du module BC03.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Exercices CFA par matière (IND 11) : consigne de la mise en situation de la matière, copie de
// l'apprenti propre à son terrain et note variée.
// ---------------------------------------------------------------------------
export function getCAPDEM37895ExerciceCFA(
  matiereTitre: string,
  exInMatiere: number,
  stagiaireIdx: number,
  s: { civilite?: string; prenom?: string; entreprise?: string },
): { consigne: string; reponse: string; note: number; corrige?: string } | null {
  const seance = capdem37895SeanceCFA(matiereTitre, exInMatiere);
  if (!seance) return null;
  const ex = CAPDEM37895_EXERCICES[seance.miseEnSituation];
  return {
    consigne: `${seance.seance}. ${ex.titre}\n\n${ex.consigne}`,
    reponse: capdem37895Production(seance.miseEnSituation, stagiaireIdx, s, seance.miseEnSituation + exInMatiere),
    note: capdem37895NoteExercice(stagiaireIdx, seance.miseEnSituation * 5 + exInMatiere, false),
    corrige: ex.reponseAttendue,
  };
}

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedCAPDEM37895AICaches(f: FormationInfo = FORMATION_CAPDEM37895): void {
  try {
    setCachedContentPack(f, CAPDEM37895_CONTENT_PACK);
    setCachedEvalPack(f, CAPDEM37895_EVAL_PACK);
    setCachedVeillePack(f, CAPDEM37895_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
