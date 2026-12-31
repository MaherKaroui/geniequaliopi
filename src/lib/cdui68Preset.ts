/**
 * Preset complet « TP Concepteur designer UI – RNCP42140 – 68 h » — module de 68 heures préparant au titre
 * professionnel « Concepteur designer UI » (intitulé France Compétences : TP - Concepteur designer User Interface),
 * niveau 6, ministère du Travail, RNCP42140 (remplace RNCP35634, échu le 13/07/2026), codes ROME E1205 et E1104.
 * Organisme : ALLYS (SAS, 9 boulevard des Champs-Élysées, 91000 Évry-Courcouronnes ; président et formateur :
 * Adama MEITE ; Qualiopi CAPCERT CAP1814, actions de formation).
 * 68 heures EN PRÉSENTIEL sur 10 jours (10h00 – 13h00 et 14h00 – 18h00, 7 h par jour, dernier jour jusqu'à 16h00),
 * salle « Allys B », 3 rue de Ris, 91170 Viry-Châtillon ; 1 050 € net de taxe.
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - Référentiel RNCP42140 : 3 blocs (CCP) et 9 compétences, modalités d'évaluation du jury (fiche France Compétences)
 *  - 3 chapitres (un par CCP), une partie par compétence C1 à C9 ; fil rouge FICTIF : Inès, UI designer junior au
 *    studio « Atelier Pixelune » à Viry-Châtillon, et son client la « Fromagerie Belcourt » à Juvisy-sur-Orge
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : analyse des besoins, 10 mises en situation pratiques corrigées (une par compétence C1 à C9 et
 *    une transverse, grille + points) et 9 QCM de 10 questions (un par compétence), ALTERNÉS : jamais deux QCM à
 *    la suite, la liste commence par une mise en situation puis un QCM
 *  - Pack évaluation : QCM de positionnement de début (10 questions, corrigé expliqué), QCM de fin (10 questions),
 *    cas pratique intermédiaire (fin du CCP1, jour 5), évaluation finale blanche conforme aux modalités de la fiche
 *    (projet présenté par CCP, entretien technique, questionnaire professionnel, Dossier Professionnel)
 *  - Pack veille (réglementaire / métier / technologique)
 * Le support de cours est dans `cdui68/` ; les réponses propres à chaque stagiaire dans `cdui68Humanized.ts`.
 * Aucune donnée de satisfaction ni aucun taux de réussite n'est pré-rempli.
 */
import type { FormationInfo, OrganismeInfo, ReferentielAnalyse } from "@/types/qualiopi";
import type { AIContentPack, AIContentExercise } from "./aiContentPack";
import type { AIEvalPack, AIQCMQuestion } from "./aiEvalPack";
import type { AIVeillePack } from "./aiVeillePack";
import { setCachedContentPack } from "./aiContentPack";
import { setCachedPack as setCachedEvalPack } from "./aiEvalPack";
import { setCachedVeillePack } from "./aiVeillePack";
export { isCDUI68Formation } from "./cdui68Humanized";

// ---------------------------------------------------------------------------
// Organisme (données réelles)
// ---------------------------------------------------------------------------
export const ALLYS_ORG: OrganismeInfo = {
  nom: "ALLYS",
  siret: "931 140 222 00015",
  adresse: "9 boulevard des Champs-Élysées",
  codePostal: "91000",
  ville: "Évry-Courcouronnes",
  telephone: "",
  email: "",
  siteWeb: "",
  nda: "11911058491",
  dirigeant: "Adama MEITE",
  civiliteDirigeant: "M.",
  responsablePedagogique: "Adama MEITE",
  referentHandicap: "Adama MEITE",
  referentQualite: "Adama MEITE",
  poleAdministratif: "Adama MEITE",
  relationEntreprises: "",
  referentMobilite: "",
  domainesFormation: "Design graphique, design d'interface (UI), communication numérique et intégration web",
  typesActions: ["actions-formation"],
  certifications: "Qualiopi – actions de formation (CAPCERT, certificat CAP1814)",
  outilsUtilises:
    "Illustrator, Photoshop, Affinity, Inkscape, GIMP, Figma, Adobe XD, Sketch, After Effects, Animate, Premiere, Rush, InDesign, outils de réseaux sociaux, d'e-mailing et d'analytics, éditeurs de code, HTML, CSS, JavaScript, PHP, WordPress, FTP",
  version: "1",
  dateMaj: "2026-12-31",
  numeroCertificatQualiopi: "CAP1814",
  organismeCertificateur: "CAPCERT",
};

// ---------------------------------------------------------------------------
// Référentiel officiel (fiche France Compétences RNCP42140)
// ---------------------------------------------------------------------------
const MODALITES_JURY =
  "Le jury de professionnels, habilité par la DREETS, évalue le candidat à partir d'une mise en situation professionnelle ou de la présentation d'un projet réalisé en amont de la session, complétée d'un entretien technique et d'un questionnaire professionnel ; il s'appuie sur le Dossier Professionnel (DP) et sur les résultats des évaluations passées en cours de formation (ECF). Le titre est obtenu en totalité ou par certificats de compétences professionnelles (CCP, blocs).";

export const REFERENTIEL_CDUI68: ReferentielAnalyse = {
  code: "RNCP42140",
  type: "RNCP",
  intitule: "TP - Concepteur designer User Interface",
  niveau: 6,
  certificateur: "MINISTÈRE DU TRAVAIL DU PLEIN EMPLOI ET DE L'INSERTION",
  dateFinEnregistrement: "",
  actif: true,
  blocs: [
    { code: "RNCP42140BC01", intitule: "Concevoir les éléments graphiques d'une interface et de supports de communication" },
    { code: "RNCP42140BC02", intitule: "Contribuer à la gestion et au suivi d'un projet de communication numérique" },
    { code: "RNCP42140BC03", intitule: "Réaliser, améliorer et animer des sites web" },
  ],
  prerequis:
    "Prérequis d'entrée définis par l'organisme : bonne compréhension du français écrit et oral, bonne connaissance des outils bureautiques, capacité d'adaptation, compétences en communication et en design.",
  publicVise: "Étudiants, demandeurs d'emploi, jeunes et personnes en reconversion professionnelle.",
  codesRome: ["E1205", "E1104"],
  metiers: ["Concepteur designer UI", "Designer d'interface", "Webdesigner", "Designer graphique numérique"],
  secteurs: ["Agences de communication et studios de design", "Entreprises disposant d'un service communication ou numérique", "Activité indépendante"],
  modalitesEvaluation: MODALITES_JURY,
};

/** Compétences du référentiel, avec le volume horaire du module de 68 h. */
export const CDUI68_COMPETENCES: { code: string; ccp: 1 | 2 | 3; intitule: string; heures: number }[] = [
  { code: "C1", ccp: 1, intitule: "Réaliser des illustrations, des graphismes et des visuels", heures: 8 },
  { code: "C2", ccp: 1, intitule: "Concevoir des interfaces graphiques et des prototypes", heures: 9 },
  { code: "C3", ccp: 1, intitule: "Réaliser une animation pour différents supports de diffusion", heures: 6 },
  { code: "C4", ccp: 1, intitule: "Créer des supports de communication", heures: 7 },
  { code: "C5", ccp: 2, intitule: "Mettre en œuvre une stratégie webmarketing", heures: 8 },
  { code: "C6", ccp: 2, intitule: "Assurer une veille professionnelle et développer les compétences collectives de son équipe", heures: 6 },
  { code: "C7", ccp: 3, intitule: "Intégrer des pages web", heures: 10 },
  { code: "C8", ccp: 3, intitule: "Adapter des systèmes de gestion de contenus", heures: 7 },
  { code: "C9", ccp: 3, intitule: "Optimiser en continu un site web ou une interface", heures: 7 },
];

// ---------------------------------------------------------------------------
// Formation
// ---------------------------------------------------------------------------
export const FORMATION_CDUI68: FormationInfo = {
  intitule: "TP Concepteur designer UI – RNCP42140 – 68 h",
  codeRNCP: "RNCP42140",
  objectifs:
    "Formation professionnelle de 68 heures en présentiel préparant au titre professionnel « Concepteur designer UI » (intitulé France Compétences : TP - Concepteur designer User Interface), niveau 6, ministère du Travail, RNCP42140, qui remplace le RNCP35634 échu le 13/07/2026. Objectif général : concevoir les éléments graphiques d'une interface et des supports de communication, contribuer à un projet de communication numérique et réaliser, améliorer et animer des sites web, en vue de se présenter à l'examen du titre, en totalité ou par CCP.\nObjectifs pédagogiques — à l'issue de la formation, le stagiaire sera capable de :\n- C1 — Réaliser des illustrations, des graphismes et des visuels : dessin vectoriel et retouche d'images, choix des formats et des modes colorimétriques, respect d'une charte graphique et des droits d'auteur.\n- C2 — Concevoir des interfaces graphiques et des prototypes : parcours utilisateur, wireframes, maquettes, design system et prototype interactif, conformes aux règles d'accessibilité WCAG 2.2 et RGAA 4.1.\n- C3 — Réaliser une animation pour différents supports de diffusion : storyboard, animation et montage, formats d'export adaptés aux réseaux sociaux et au web, respect des préférences de réduction des animations.\n- C4 — Créer des supports de communication : mise en page imprimée et numérique, préparation des fichiers pour l'impression, hiérarchie de l'information et documents accessibles.\n- C5 — Mettre en œuvre une stratégie webmarketing : objectifs, cibles, canaux, référencement, réseaux sociaux, e-mailing et indicateurs de performance, dans le respect du RGPD et des recommandations de la CNIL sur les cookies.\n- C6 — Assurer une veille professionnelle et développer les compétences collectives de son équipe : dispositif de veille, sélection et partage de sources fiables, transmission des bonnes pratiques.\n- C7 — Intégrer des pages web : HTML sémantique, CSS responsive, JavaScript simple, accessibilité et validation du code.\n- C8 — Adapter des systèmes de gestion de contenus : installation, thème enfant, extensions, rôles, sécurité et sauvegardes d'un site WordPress, transfert par FTP sécurisé.\n- C9 — Optimiser en continu un site web ou une interface : performance, référencement naturel, accessibilité, éco-conception, tests utilisateurs et plan d'amélioration.",
  prerequis:
    "Bonne compréhension du français écrit et oral, bonne connaissance des outils bureautiques, capacité d'adaptation, compétences en communication et en design. Un entretien préalable et un test de positionnement vérifient le projet du candidat et l'adéquation de la formation à ce projet.",
  duree: "68 heures (10 jours : 9 × 7 h + 1 × 5 h)",
  dureeSaisiePrioritaire: true,
  // Journée type de 7 h : 10h00 – 13h00 et 14h00 – 18h00 ; le dernier jour se termine à 16h00.
  horairesSession: {
    blocs: [
      { label: "Matin", horaire: "10h00 – 13h00" },
      { label: "Après-midi", horaire: "14h00 – 18h00" },
    ],
    heuresParJour: 7,
    variable: true,
  },
  modalites: "presentiel",
  tarif: "1 050 € net de taxe par stagiaire (exonération de TVA)",
  programme:
    "Formation en présentiel, 10 jours de 7 h (10h00 – 13h00 et 14h00 – 18h00 ; le jour 10 se termine à 16h00), soit 68 heures, salle « Allys B », 3 rue de Ris, 91170 Viry-Châtillon. Fil rouge : Inès, UI designer junior au studio « Atelier Pixelune » à Viry-Châtillon, et son client la « Fromagerie Belcourt », commerce de Juvisy-sur-Orge qui lance sa boutique en ligne, une application de commande et ses réseaux sociaux (personnages et entreprises fictifs).\nCCP1 — Concevoir les éléments graphiques d'une interface et de supports de communication (RNCP42140BC01, 30 h)\nC1 — Réaliser des illustrations, des graphismes et des visuels (8 h) : jour 1, 10h00 – 13h00 et 14h00 – 18h00, et jour 2, 10h00 – 11h00 ; accueil, présentation de la formation, du titre professionnel, de l'examen et du fil rouge, QCM de positionnement ; image vectorielle et image matricielle ; dessin vectoriel avec Illustrator, Affinity ou Inkscape ; retouche non destructive avec Photoshop ou GIMP ; couleurs RVB et CMJN, résolution, formats SVG, PNG, JPEG et WebP ; charte graphique ; droits d'auteur et licences des images.\nC2 — Concevoir des interfaces graphiques et des prototypes (9 h) : jour 2, 11h00 – 13h00 et 14h00 – 18h00, et jour 3, 10h00 – 13h00 ; besoins et personas, parcours utilisateur, arborescence ; wireframes, maquettes et grilles ; design system et composants dans Figma, Adobe XD ou Sketch ; prototype interactif et test ; accessibilité : WCAG 2.2, RGAA 4.1, European Accessibility Act en vigueur depuis le 28/06/2025, contrastes, tailles des cibles, information non portée par la seule couleur.\nC3 — Réaliser une animation pour différents supports de diffusion (6 h) : jour 3, 14h00 – 18h00, et jour 4, 10h00 – 12h00 ; storyboard ; principes d'animation et courbes d'accélération ; animation avec After Effects ou Animate, montage avec Premiere ou Rush ; formats et ratios des réseaux sociaux, export MP4 ; sous-titres ; micro-interactions ; limites de clignotement et préférence de réduction des animations.\nC4 — Créer des supports de communication (7 h) : jour 4, 12h00 – 13h00 et 14h00 – 18h00, et jour 5, 10h00 – 12h00 ; hiérarchie visuelle et typographie ; mise en page avec InDesign ; préparation pour l'impression : CMJN, 300 ppp, fond perdu, PDF/X, bon à tirer ; supports numériques et PDF accessibles ; cas pratique intermédiaire sur le fil rouge, corrigé en groupe.\nCCP2 — Contribuer à la gestion et au suivi d'un projet de communication numérique (RNCP42140BC02, 14 h)\nC5 — Mettre en œuvre une stratégie webmarketing (8 h) : jour 5, 12h00 – 13h00 et 14h00 – 18h00, et jour 6, 10h00 – 13h00 ; objectifs SMART, cibles et personas ; ligne éditoriale et calendrier ; référencement naturel et payant ; réseaux sociaux ; e-mailing et consentement ; indicateurs de performance et outils d'analytics ; RGPD et recommandations de la CNIL sur les cookies.\nC6 — Assurer une veille professionnelle et développer les compétences collectives de son équipe (6 h) : jour 6, 14h00 – 18h00, et jour 7, 10h00 – 12h00 ; dispositif de veille : sources officielles, flux, alertes ; évaluation de la fiabilité d'une source ; synthèse et partage ; ateliers de transmission, documentation du design system, rétrospective.\nCCP3 — Réaliser, améliorer et animer des sites web (RNCP42140BC03, 24 h)\nC7 — Intégrer des pages web (10 h) : jour 7, 12h00 – 13h00 et 14h00 – 18h00, et jour 8, 10h00 – 13h00 et 14h00 – 16h00 ; HTML sémantique, CSS, mise en page Flexbox et Grid, responsive et mobile first ; formulaires accessibles ; JavaScript simple ; images optimisées ; validation du code ; éditeur de code et transfert FTP sécurisé.\nC8 — Adapter des systèmes de gestion de contenus (7 h) : jour 8, 16h00 – 18h00, et jour 9, 10h00 – 13h00 et 14h00 – 16h00 ; WordPress : installation, thème enfant, éditeur de blocs, extensions, boutique en ligne ; rôles et droits ; mises à jour, sécurité et sauvegardes ; bases de PHP ; formulaires et RGPD.\nC9 — Optimiser en continu un site web ou une interface (7 h) : jour 9, 16h00 – 18h00, et jour 10, 10h00 – 13h00 et 14h00 – 16h00 ; audit de performance et Core Web Vitals ; référencement naturel technique ; audit d'accessibilité ; éco-conception et RGESN ; tests utilisateurs et tests A/B ; plan d'amélioration continue ; évaluation finale blanche, préparation du Dossier Professionnel et de l'entretien technique ; QCM de fin, questionnaire de satisfaction à chaud et bilan de la formation.",
  methodesEvaluation:
    "Positionnement en ouverture : QCM de positionnement de 10 questions (une seule bonne réponse chacune, corrigé et expliqué), comparé au QCM de fin pour mesurer la progression, et 10 questions ouvertes de positionnement. Évaluations en cours de formation mêlant exercices pratiques et QCM : 10 mises en situation professionnelles corrigées (grille d'évaluation à points, barème sur 20), une par compétence C1 à C9 et une transverse, sur le fil rouge d'Inès, du studio « Atelier Pixelune » et de la « Fromagerie Belcourt » (personnages et entreprises fictifs), et un QCM corrigé de 10 questions par compétence (C1 à C9). Cas pratique intermédiaire en fin de CCP1 (jour 5). Évaluation finale blanche au jour 10, conforme aux modalités de la fiche RNCP42140 : présentation d'un projet par CCP, entretien technique et questionnaire professionnel, grille par compétence (acquis, en cours d'acquisition, non acquis) ; QCM de fin (10 questions) ; ces évaluations internes préparent l'examen et ne remplacent pas la décision du jury. Examen du titre professionnel (fiche RNCP42140) : jury de professionnels habilité par la DREETS ; mise en situation professionnelle ou présentation d'un projet réalisé en amont, entretien technique, questionnaire professionnel ; Dossier Professionnel (DP) ; résultats des évaluations passées en cours de formation (ECF) ; titre obtenu en totalité ou par CCP. Évaluation à chaud (questionnaire de satisfaction) et à froid. L'organisme remet à chaque stagiaire une attestation de fin de formation précisant les objectifs, la nature, la durée et les résultats de l'évaluation des acquis, ainsi qu'un certificat de réalisation.",
  moyensPedagogiques:
    "Formation en présentiel, salle « Allys B », 3 rue de Ris, 91170 Viry-Châtillon, sous la conduite du formateur Adama MEITE. Logiciels de dessin vectoriel et de retouche (Illustrator, Photoshop, Affinity, Inkscape, GIMP), de prototypage (Figma, Adobe XD, Sketch), d'animation et de montage (After Effects, Animate, Premiere, Rush), de mise en page (InDesign), outils de réseaux sociaux, d'e-mailing et d'analytics, éditeurs de code, HTML, CSS, JavaScript, PHP, CMS WordPress et client FTP. Méthodes actives : apports théoriques courts, démonstrations commentées, ateliers sur poste, mises en situation tirées du fil rouge d'Inès et de la « Fromagerie Belcourt » (personnages et entreprises fictifs), retours individualisés. Supports remis : support de cours en 3 chapitres (un par CCP) avec quiz, cas pratiques corrigés et grilles d'auto-évaluation, fiches méthodes, modèles de documents, trame du Dossier Professionnel. Ressources officielles : W3C, MDN, DINUM (RGAA 4.1), CNIL, Mission interministérielle numérique responsable (RGESN), France Compétences.",
  publicVise:
    "Étudiants, demandeurs d'emploi, jeunes et personnes en reconversion professionnelle souhaitant devenir concepteur designer UI. Accessibilité : formation ouverte aux personnes en situation de handicap ; le référent handicap de l'organisme, Adama MEITE, étudie avec chaque candidat, dès l'entretien préalable, les adaptations possibles (poste, rythme, supports, modalités d'évaluation) et, si besoin, oriente vers les partenaires spécialisés.",
  delaiAcces:
    "Entrée en formation après un entretien préalable et le test de positionnement, sous réserve de places disponibles ; le délai d'accès est confirmé au candidat lors de l'entretien. Particulier qui finance lui-même sa formation : contrat de formation professionnelle, délai de rétractation de 10 jours à compter de sa signature, aucun paiement avant l'expiration de ce délai (articles L6353-5 et L6353-6 du Code du travail). La convocation (adresse, horaires, matériel) est envoyée avant le premier jour.",
  dateDebut: "2027-03-01",
  dateFin: "2027-03-12",
  lieu: "Salle « Allys B » – 3 rue de Ris, 91170 Viry-Châtillon",
  nombreParticipants: "8",
  formateur: "MEITE Adama",
  referentiel: REFERENTIEL_CDUI68,
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Réaliser des illustrations vectorielles et retoucher des images en choisissant les bons formats, couleurs et résolutions.",
  "Concevoir le parcours, les wireframes, les maquettes et un prototype interactif d'une interface.",
  "Appliquer les règles d'accessibilité WCAG 2.2 et RGAA 4.1 dès la conception d'une interface.",
  "Réaliser une animation courte pour les réseaux sociaux et des micro-interactions d'interface.",
  "Mettre en page des supports imprimés et numériques et préparer les fichiers pour l'imprimeur.",
  "Construire une stratégie webmarketing chiffrée et suivre ses indicateurs dans le respect du RGPD.",
  "Organiser une veille professionnelle et transmettre les bonnes pratiques à une équipe.",
  "Intégrer des pages web en HTML sémantique et en CSS responsive.",
  "Adapter un site WordPress : thème enfant, extensions, rôles, sécurité et sauvegardes.",
  "Auditer et améliorer un site (performance, référencement, accessibilité, éco-conception) et préparer le Dossier Professionnel et l'examen.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins est conduite avant la formation (entretien préalable avec chaque candidat : projet professionnel, formation et expérience, pratique des logiciels de création et du web, besoins d'adaptation) puis à l'ouverture du jour 1 : QCM de positionnement de 10 questions (comparé au QCM de fin pour mesurer la progression), 10 questions ouvertes et tour de table. Les groupes réunissent le plus souvent des étudiants, des demandeurs d'emploi, des jeunes et des personnes en reconversion, avec des niveaux de départ très différents en graphisme et en intégration web.</p>
<ul>
  <li><strong>Éléments graphiques et interfaces (CCP1)</strong> : la pratique des logiciels est souvent autodidacte ; la formation structure la méthode (parcours, wireframes, design system) et l'accessibilité dès la conception.</li>
  <li><strong>Projet de communication numérique (CCP2)</strong> : objectifs mesurables, indicateurs, consentement et cookies sont rarement maîtrisés ; ce sont des points prioritaires.</li>
  <li><strong>Sites web (CCP3)</strong> : l'intégration HTML et CSS, l'administration de WordPress et l'optimisation continue demandent un entraînement sur poste, du code au site en ligne.</li>
</ul>
<p>Inès, UI designer junior au studio « Atelier Pixelune », et son client la « Fromagerie Belcourt » (personnages et entreprises fictifs) servent de point de départ à chaque mise en situation et au projet présenté lors de l'évaluation finale blanche.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Niveaux hétérogènes</strong> : fiches de prise en main des logiciels remises le jour 1, exercices à deux niveaux (base et approfondissement), binômes entre profils créatifs et profils techniques.</li>
  <li><strong>Projet fil rouge</strong> : chaque stagiaire construit pas à pas les livrables de la « Fromagerie Belcourt » (fictive), réutilisables pour le Dossier Professionnel et la présentation du projet à l'examen.</li>
  <li><strong>Préparation de l'examen</strong> : trame du Dossier Professionnel, entraînement à la présentation orale et à l'entretien technique, évaluations en cours de formation par CCP.</li>
  <li><strong>Accessibilité</strong> : référent handicap (Adama MEITE) présenté dès l'entretien préalable ; poste et affichage réglables, supports transmis à l'avance sur demande, temps majoré pour les évaluations, adaptations étudiées au cas par cas.</li>
</ul>`;

// ---------------------------------------------------------------------------
// Mises en situation professionnelles (10), corrigées avec grille et points
// ---------------------------------------------------------------------------
/** Grille commune : critères notés, total sur 20. */
const grille = (criteres: [string, number][]) =>
  `\nGrille d'évaluation (sur 20) : ${criteres.map(([c, p]) => `${c} — ${p} pts`).join(" ; ")}.`;

/** 10 mises en situation (C1 à C9 + transverse) sur le fil rouge d'Inès et de la « Fromagerie Belcourt » (fictifs). */
export const CDUI68_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — C1 : pictogrammes et visuel produit pour la Fromagerie Belcourt",
    consigne:
      "Inès, UI designer junior au studio « Atelier Pixelune », prépare les premiers éléments graphiques de la « Fromagerie Belcourt » (personnages et entreprises fictifs) : un jeu de 4 pictogrammes (vache, chèvre, brebis, coup de cœur) pour l'application de commande et un visuel produit à partir d'une photo de plateau de fromages prise au téléphone. Le gérant propose aussi d'utiliser une photo « trouvée sur internet ». 1. Avec quel type d'image et quel logiciel réalisez-vous les pictogrammes, et pourquoi ? 2. Décrivez une retouche non destructive de la photo du plateau. 3. Quels formats, modes colorimétriques et résolutions retenez-vous pour l'application, le site et l'impression ? 4. Que répondez-vous au sujet de la photo trouvée sur internet ?",
    reponseAttendue:
      "Pictogrammes : dessin vectoriel (Illustrator, Affinity Designer ou Inkscape), agrandissable sans perte, grille commune (par exemple 24 × 24 avec marges internes), épaisseur de trait et rayons identiques, couleurs de la charte ; export SVG optimisé pour l'application et le site ; chaque pictogramme informatif reçoit un nom accessible ou un texte alternatif.\nRetouche : calques de réglage (niveaux, courbes, balance des couleurs), masques de fusion, objet dynamique, recadrage sur un calque dupliqué ; le fichier source est conservé, aucune modification n'écrase les pixels d'origine.\nFormats : écran en RVB, sRGB ; WebP ou JPEG optimisé pour la photo du site, avec plusieurs tailles ; PNG ou SVG pour les éléments à transparence ; impression en CMJN, 300 ppp à la taille réelle, avec le profil fourni par l'imprimeur.\nPhoto trouvée : une image en ligne est protégée par le droit d'auteur ; sans licence ou autorisation écrite, elle ne peut pas être utilisée ; proposer une photo réalisée sur place ou une banque d'images sous licence adaptée, en notant la source et les conditions." +
      grille([["Choix vectoriel et cohérence des pictogrammes", 5], ["Retouche non destructive décrite", 5], ["Formats, couleurs et résolutions justes", 5], ["Droits d'auteur et alternative proposée", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 2 — C2 : du parcours au prototype de l'application de commande",
    consigne:
      "La « Fromagerie Belcourt » (fictive) veut une application de commande avec retrait en boutique. Cible principale : clients pressés de 30 à 55 ans qui commandent sur mobile la veille au soir. 1. Décrivez le parcours utilisateur principal, de l'ouverture de l'application à la confirmation du retrait. 2. Quels livrables produisez-vous, dans quel ordre, et à quoi sert chacun ? 3. Quels éléments mettez-vous dans le design system ? 4. Citez quatre règles d'accessibilité que votre maquette doit respecter, avec leur source.",
    reponseAttendue:
      "Parcours : accueil, recherche ou catégories, fiche produit, choix du poids ou de la quantité, panier, choix du créneau de retrait, identification ou commande sans compte, paiement, confirmation et rappel ; repérer les points de friction et réduire le nombre d'étapes.\nLivrables : persona et parcours, arborescence, wireframes basse fidélité pour valider la structure, maquettes haute fidélité sur une grille, prototype interactif dans Figma, Adobe XD ou Sketch pour tester le parcours avec 3 à 5 utilisateurs avant le développement, puis spécifications pour l'intégration.\nDesign system : couleurs et rôles, typographies et échelle, espacements, grille, composants avec variantes et états (bouton, champ, carte produit, onglet, message d'erreur), icônes, règles d'usage et d'accessibilité.\nAccessibilité : contraste du texte d'au moins 4,5:1 et 3:1 pour les grands textes et les composants (WCAG 2.2, critères 1.4.3 et 1.4.11) ; cibles d'au moins 24 × 24 pixels CSS (critère 2.5.8, niveau AA) ; information jamais portée par la seule couleur (1.4.1) ; libellés visibles des champs et messages d'erreur explicites ; ordre de focus logique ; RGAA 4.1 en France et European Accessibility Act en vigueur depuis le 28/06/2025 pour le commerce en ligne." +
      grille([["Parcours complet et sans friction", 5], ["Livrables dans l'ordre et justifiés", 5], ["Design system structuré", 4], ["Règles d'accessibilité exactes et sourcées", 6]]),
    points: 20,
  },
  {
    titre: "Exercice 3 — C3 : animation de lancement pour les réseaux sociaux",
    consigne:
      "Pour le lancement de la boutique en ligne de la « Fromagerie Belcourt » (fictive), Inès doit réaliser une animation de 10 secondes pour un format vertical de réseau social, et une micro-interaction « ajout au panier » pour l'application. 1. Présentez le storyboard de l'animation de 10 secondes. 2. Quels réglages d'export retenez-vous, et pourquoi ? 3. Quelles précautions prenez-vous pour la lecture sans son et l'accessibilité ? 4. Décrivez la micro-interaction et la façon de respecter les utilisateurs qui réduisent les animations.",
    reponseAttendue:
      "Storyboard : 4 à 6 vignettes avec durée, action, texte et son : accroche visuelle dès la première seconde, produit phare, message « commandez en ligne, retirez en boutique », logo et appel à l'action final ; rythme et transitions cohérents avec la charte.\nExport : format 9:16, 1080 × 1920, 25 ou 30 images par seconde, MP4 H.264, débit adapté, zone de sécurité pour les textes ; version 1:1 ou 4:5 pour le fil si besoin.\nAccessibilité : sous-titres ou textes incrustés car la vidéo est souvent lue sans son, contraste suffisant, aucun flash de plus de 3 fois par seconde (WCAG 2.3.1), texte de description dans la publication ; musique libre de droits ou sous licence.\nMicro-interaction : retour visuel court de 200 à 300 millisecondes (le produit glisse vers le panier, le compteur s'incrémente) avec une courbe ease-out ; message de confirmation annoncé aux technologies d'assistance ; animation désactivée ou réduite quand prefers-reduced-motion vaut reduce." +
      grille([["Storyboard structuré et minuté", 5], ["Réglages d'export justes", 5], ["Lecture sans son et accessibilité", 5], ["Micro-interaction et réduction des animations", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 4 — C4 : flyer imprimé et carte de fidélité",
    consigne:
      "La « Fromagerie Belcourt » (fictive) commande un flyer A5 recto verso annonçant la boutique en ligne et une carte de fidélité au format carte de visite, imprimés par un imprimeur en ligne, ainsi qu'une version numérique du flyer envoyée par e-mail. 1. Comment organisez-vous la hiérarchie de l'information du flyer ? 2. Quels réglages prévoyez-vous dans InDesign pour l'impression ? 3. Quels contrôles faites-vous avant d'envoyer les fichiers et de valider le bon à tirer ? 4. Comment rendez-vous la version numérique accessible ?",
    reponseAttendue:
      "Hiérarchie : un message principal, une image forte, des informations pratiques (adresse, horaires, adresse du site), un appel à l'action et un QR code ; deux familles typographiques au maximum, contraste suffisant, alignements sur une grille, espaces blancs.\nRéglages : document au format fini, fond perdu de 3 mm, marges de sécurité de 3 à 5 mm, images en CMJN à 300 ppp à la taille réelle, noirs et couleurs selon le profil de l'imprimeur, polices incorporées, export PDF/X.\nContrôles : orthographe et informations relues par le client, contrôle en amont du logiciel (polices, liens, résolution), aperçu des séparations, fonds perdus, traits de coupe, QR code testé ; bon à tirer signé par le client avant impression.\nVersion numérique : PDF balisé (titres, ordre de lecture, langue, textes alternatifs des images, liens explicites) ou contenu repris en HTML dans l'e-mail, avec une version texte ; poids du fichier réduit pour l'envoi." +
      grille([["Hiérarchie de l'information", 5], ["Réglages d'impression exacts", 6], ["Contrôles et bon à tirer", 4], ["Version numérique accessible", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 5 — C5 : plan webmarketing du lancement de la boutique en ligne",
    consigne:
      "La « Fromagerie Belcourt » (fictive) dispose d'un budget de 600 € sur trois mois pour lancer sa boutique en ligne. Elle compte 800 abonnés sur un réseau social et une liste de 300 adresses e-mail collectées en caisse sans formulaire de consentement. 1. Formulez deux objectifs SMART. 2. Choisissez les canaux et répartissez le budget en justifiant. 3. Que faites-vous de la liste de 300 adresses e-mail ? 4. Quels indicateurs suivez-vous et comment configurez-vous la mesure d'audience du site au regard des recommandations de la CNIL ?",
    reponseAttendue:
      "Objectifs SMART : par exemple 60 commandes en ligne par mois à la fin du troisième mois ; 25 % des commandes en ligne passées par des clients nouveaux à la fin du trimestre ; chaque objectif est précis, chiffré, atteignable, pertinent et daté.\nCanaux : référencement naturel local (fiche d'établissement, pages produits optimisées), réseaux sociaux avec calendrier éditorial, publicité locale ciblée avec un budget test, e-mailing aux clients consentants ; répartition argumentée, par exemple 350 € de publicité ciblée, 150 € de contenus photo et vidéo, 100 € d'outil d'e-mailing, et réallocation selon les résultats.\nListe e-mail : en B2C, la prospection par e-mail exige le consentement préalable ; une adresse collectée sans information ni consentement ne peut pas recevoir de prospection ; recueillir un consentement explicite (case non précochée en caisse et sur le site), informer, prévoir un lien de désinscription dans chaque message.\nIndicateurs : visites, taux de conversion, panier moyen, coût par commande, taux d'ouverture et de clic, abonnés gagnés ; mesure d'audience : bandeau cookies où refuser est aussi simple qu'accepter, et outil configuré selon les conditions d'exemption de la CNIL (finalité strictement limitée à la mesure d'audience, données anonymisées, durée limitée) ou soumis au consentement." +
      grille([["Objectifs SMART corrects", 4], ["Canaux et budget justifiés", 5], ["Consentement et e-mailing conformes", 6], ["Indicateurs et mesure d'audience conforme", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 6 — C6 : dispositif de veille et atelier de transmission au studio",
    consigne:
      "Au studio « Atelier Pixelune » (fictif), trois personnes travaillent sur les projets ; chacun suit l'actualité de son côté et les bonnes pratiques d'accessibilité ne sont pas partagées. La responsable demande à Inès d'organiser la veille de l'équipe et un premier atelier interne. 1. Proposez un dispositif de veille : thèmes, sources, outils, fréquence. 2. Comment vérifiez-vous la fiabilité d'une information avant de la partager ? 3. Comment partagez-vous la veille et la rendez-vous utile aux projets ? 4. Organisez un atelier d'une heure sur un sujet de votre choix pour développer les compétences de l'équipe.",
    reponseAttendue:
      "Dispositif : thèmes (accessibilité, design d'interface, web et performance, réglementation numérique, outils), sources officielles et reconnues (W3C, MDN, DINUM et RGAA, CNIL, Mission interministérielle numérique responsable, documentations des éditeurs), flux RSS dans un agrégateur, alertes, lettres d'information ; temps dédié chaque semaine.\nFiabilité : auteur et organisme identifiés, date de publication, source primaire consultée, recoupement avec une deuxième source, distinction entre information, opinion et publicité.\nPartage : synthèse courte et datée chaque semaine dans un outil partagé, classement par thème, lien vers la source, conséquence concrète pour les projets en cours (« à appliquer », « à surveiller ») ; respect du droit d'auteur, on cite et on résume sans recopier.\nAtelier : objectif mesurable (par exemple vérifier un contraste et les tailles de cibles d'une maquette), démonstration de 15 minutes, exercice en binôme sur une maquette réelle, mise en commun, fiche mémo ajoutée à la documentation du design system, évaluation de l'atelier et suivi lors de la rétrospective suivante." +
      grille([["Dispositif de veille complet", 5], ["Critères de fiabilité", 4], ["Partage utile aux projets", 5], ["Atelier structuré et évalué", 6]]),
    points: 20,
  },
  {
    titre: "Exercice 7 — C7 : intégrer la page produit responsive",
    consigne:
      "À partir de la maquette validée, Inès intègre la page produit « Comté 18 mois » de la boutique de la « Fromagerie Belcourt » (fictive) : en-tête avec navigation, photo, titre, prix, sélecteur de poids, bouton d'ajout au panier, description et pied de page. 1. Proposez la structure HTML sémantique de la page en citant les balises. 2. Comment réalisez-vous la mise en page responsive, du mobile au grand écran ? 3. Comment rendez-vous le sélecteur de poids et le bouton accessibles ? 4. Quels contrôles faites-vous avant la mise en ligne, et comment optimisez-vous la photo ?",
    reponseAttendue:
      "Structure : doctype, html avec l'attribut lang fr, head avec meta charset, meta viewport, title unique ; body avec header et nav, main contenant un seul h1 (nom du produit), figure et img avec un attribut alt descriptif, section de description avec h2, form pour l'ajout au panier, footer ; pas de div quand une balise sémantique existe.\nResponsive : approche mobile first, une colonne sur mobile puis grille à deux colonnes avec CSS Grid ou Flexbox au-delà d'un point de rupture défini par des media queries ; unités relatives (rem, pourcentages), images fluides avec max-width 100 %.\nAccessibilité : label associé au select ou boutons radio dans un fieldset avec legend, bouton natif button avec un texte explicite, focus visible, contraste suffisant, cible d'au moins 24 × 24 pixels CSS, message de confirmation annoncé.\nContrôles : validateur du W3C, test au clavier, test sur plusieurs tailles d'écran et navigateurs, lecture par un lecteur d'écran ; photo en WebP avec plusieurs tailles (srcset et sizes), dimensions width et height pour éviter les décalages, loading lazy pour les images hors du premier écran ; transfert par SFTP." +
      grille([["Structure HTML sémantique", 6], ["Mise en page responsive", 5], ["Composants accessibles", 5], ["Contrôles et optimisation de l'image", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 8 — C8 : adapter le site WordPress de la boutique",
    consigne:
      "La boutique en ligne de la « Fromagerie Belcourt » (fictive) tourne sous WordPress avec une extension de commerce. Le gérant a modifié directement les fichiers du thème, toutes les personnes du magasin utilisent le compte administrateur, aucune sauvegarde n'est programmée et les extensions n'ont pas été mises à jour depuis un an. 1. Comment personnalisez-vous l'apparence sans perdre les modifications aux mises à jour ? 2. Comment organisez-vous les comptes et les rôles ? 3. Quel plan de sécurité, de mise à jour et de sauvegarde proposez-vous ? 4. Comment ajoutez-vous un champ « affinage » aux fiches produits et un formulaire de contact conforme au RGPD ?",
    reponseAttendue:
      "Apparence : création d'un thème enfant (feuille de style et fichier functions.php propres), report des modifications du gérant dans ce thème enfant, personnalisation par l'éditeur de site ou de blocs quand le thème le permet ; transfert des fichiers par SFTP et test sur un site de préproduction.\nComptes : un compte nominatif par personne, rôle minimal nécessaire (gestionnaire de boutique, éditeur, auteur), un seul administrateur, mots de passe robustes et double authentification ; suppression des comptes inutiles.\nSécurité : sauvegarde complète des fichiers et de la base de données avant toute intervention, puis sauvegardes automatiques stockées hors du serveur et testées ; mises à jour du cœur, du thème et des extensions après test en préproduction ; suppression des extensions inutilisées, extensions issues de sources fiables, HTTPS, limitation des tentatives de connexion.\nChamp et formulaire : champ personnalisé (attribut de produit ou champ personnalisé) affiché dans le gabarit du thème enfant ; formulaire avec collecte minimale, mention d'information sur la finalité, le destinataire, la durée de conservation et les droits, case de consentement non précochée seulement si nécessaire, lien vers la politique de confidentialité." +
      grille([["Thème enfant et méthode de personnalisation", 5], ["Comptes et rôles au moindre privilège", 5], ["Plan de sécurité, mises à jour et sauvegardes", 6], ["Champ personnalisé et formulaire conforme", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 9 — C9 : audit et plan d'amélioration continue du site",
    consigne:
      "Trois mois après le lancement, le site de la « Fromagerie Belcourt » (fictive) obtient un temps d'affichage du plus grand élément de 4,2 s sur mobile, les pages produits ont toutes le même titre, un audit rapide relève des images sans alternative et des contrastes insuffisants, et 70 % des paniers sont abandonnés à l'étape du créneau de retrait. 1. Interprétez les résultats et classez les problèmes par priorité. 2. Proposez des actions de performance et d'éco-conception. 3. Proposez des actions de référencement et d'accessibilité. 4. Comment vérifiez-vous l'effet des améliorations sur l'abandon de panier ?",
    reponseAttendue:
      "Interprétation : LCP de 4,2 s, au-delà du seuil de 2,5 s considéré comme bon (Core Web Vitals, avec INP et CLS) ; titres identiques qui nuisent au référencement ; non-conformités d'accessibilité au regard du RGAA 4.1 et du European Accessibility Act ; abandon de panier élevé à une étape précise ; priorités selon l'impact sur les clients et l'effort, dans un tableau daté.\nPerformance et éco-conception : images compressées en WebP ou AVIF et dimensionnées, chargement différé hors du premier écran, préchargement de l'image principale, suppression des scripts et extensions inutiles, cache ; réduction du poids et du nombre de requêtes, en cohérence avec le RGESN.\nRéférencement et accessibilité : titre et meta description uniques par page, structure des titres, données structurées produit, sitemap suivi dans la Search Console ; textes alternatifs, contrastes corrigés dans le design system, audit RGAA plus complet et déclaration d'accessibilité.\nVérification : test utilisateur sur l'étape du créneau avec 5 clients, simplification proposée, test A/B entre l'ancienne et la nouvelle étape sur une durée suffisante, suivi du taux d'abandon et de conversion dans l'outil d'analytics, nouvelle mesure des Core Web Vitals ; bilan et prochaine itération." +
      grille([["Diagnostic et priorités", 5], ["Performance et éco-conception", 5], ["Référencement et accessibilité", 5], ["Mesure de l'effet et itération", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 10 — Transverse (C1 à C9) : présenter le projet Fromagerie Belcourt comme devant le jury",
    consigne:
      "Préparez la présentation orale de votre projet sur le fil rouge de la « Fromagerie Belcourt » (fictive), comme pour la présentation d'un projet réalisé en amont à l'examen du titre, puis répondez aux questions d'un jury simulé par le groupe. 1. Construisez le plan de votre présentation, du besoin du client aux résultats. 2. Choisissez pour chaque CCP les livrables que vous montrez et justifiez ce choix. 3. Décrivez comment vous rédigez une situation professionnelle du Dossier Professionnel. 4. Préparez vos réponses à trois questions probables de l'entretien technique.",
    reponseAttendue:
      "Plan : contexte et besoin du client, objectifs, cibles, démarche (recherche, conception, réalisation, test), livrables, résultats et indicateurs, difficultés rencontrées et solutions, bilan et perspectives ; respect du temps imparti, support clair et lisible.\nLivrables : CCP1 : pictogrammes, maquettes et prototype de l'application, animation, flyer ; CCP2 : plan webmarketing avec objectifs et indicateurs, dispositif de veille ; CCP3 : page intégrée, site WordPress adapté, audit et plan d'amélioration ; chaque livrable est relié à une compétence du référentiel.\nDossier Professionnel : pour chaque situation, contexte, objectif, moyens et outils, actions réalisées personnellement, résultats obtenus, analyse de ce qui serait amélioré ; écriture à la première personne, situations réelles ou réalisées en formation et signalées comme telles.\nEntretien technique : par exemple « Comment avez-vous vérifié l'accessibilité de votre maquette ? » (contrastes, cibles, focus, tests), « Pourquoi un thème enfant ? » (mises à jour sans perte), « Comment mesurez-vous le succès de la campagne ? » (indicateurs reliés aux objectifs SMART) ; réponses précises, vocabulaire professionnel, honnêteté sur les limites." +
      grille([["Plan et clarté de la présentation", 5], ["Livrables reliés aux compétences des trois CCP", 6], ["Situation du Dossier Professionnel bien rédigée", 4], ["Réponses de l'entretien technique", 5]]),
    points: 20,
  },
];

// ---------------------------------------------------------------------------
// QCM (10 questions chacun), un par compétence C1 à C9
// Format lu par le générateur d'exercices : « 1) … A) …   B) … » + « 1-B  2-C … ».
// Aucune parenthèse dans les énoncés et les options (le parseur lit « A) », « B) », « C) », « D) »).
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

const QCM_C1: Q[] = [
  ["Un logo qui doit être agrandi sans perte de qualité se réalise de préférence :", ["En image matricielle de petite taille", "En dessin vectoriel", "En capture d'écran", "En GIF animé"], 1],
  ["Le format le plus adapté pour une icône vectorielle affichée sur le web est :", ["BMP", "TIFF", "SVG", "PSD"], 2],
  ["Pour une photo affichée sur un site, on privilégie :", ["Un WebP ou un JPEG optimisé", "Un TIFF non compressé", "Un fichier EPS", "Un fichier natif Illustrator"], 0],
  ["Une image destinée à l'impression en qualité standard est préparée à :", ["72 ppp à la taille réelle", "36 ppp", "1 200 ppp obligatoirement", "300 ppp à la taille réelle"], 3],
  ["Un visuel destiné uniquement à l'écran est réalisé en mode :", ["CMJN", "RVB", "Niveaux de gris obligatoirement", "Bichromie"], 1],
  ["Une retouche non destructive dans Photoshop repose sur :", ["La gomme utilisée sur le calque d'origine", "L'aplatissement de l'image dès le début", "Les calques de réglage et les masques de fusion", "L'enregistrement en JPEG après chaque étape"], 2],
  ["Une photo trouvée sur un moteur de recherche :", ["Est protégée par le droit d'auteur et ne s'utilise qu'avec une licence ou une autorisation", "Est libre de droits par défaut", "Peut être utilisée si on la recadre", "Peut être utilisée si on cite le moteur de recherche"], 0],
  ["Une charte graphique définit notamment :", ["Les tarifs des produits", "Les horaires d'ouverture", "Le salaire du graphiste", "Les logos, couleurs, typographies et leurs règles d'usage"], 3],
  ["Selon les WCAG, le contraste minimal d'un texte de taille normale au niveau AA est de :", ["2:1", "3:1", "4,5:1", "10:1"], 2],
  ["Une image qui porte une information n'a pas besoin de texte alternatif.", VF, 1],
];

const QCM_C2: Q[] = [
  ["Un wireframe est :", ["Une maquette finale en couleurs", "Un schéma basse fidélité de la structure et de la hiérarchie d'un écran", "Un fichier de code HTML", "Une animation"], 1],
  ["Un prototype interactif sert surtout à :", ["Tester le parcours avec des utilisateurs avant le développement", "Imprimer la maquette", "Remplacer le cahier des charges", "Héberger le site"], 0],
  ["Un design system regroupe :", ["Les factures du projet", "Les mots de passe de l'équipe", "Les composants, styles et règles réutilisables d'un produit", "Uniquement le logo"], 2],
  ["Selon le critère 2.5.8 des WCAG 2.2, niveau AA, une cible cliquable mesure au moins :", ["10 × 10 pixels CSS", "100 × 100 pixels CSS", "Aucune taille n'est fixée", "24 × 24 pixels CSS, sauf exceptions"], 3],
  ["Un persona est :", ["Un client réel cité avec son nom", "Une représentation fictive d'un groupe d'utilisateurs, fondée sur des données", "Un logiciel de prototypage", "Une police de caractères"], 1],
  ["Une information ne doit jamais être transmise :", ["Par un texte", "Par une icône accompagnée d'un libellé", "Par la seule couleur", "Par un titre"], 2],
  ["Dans Figma, un composant principal modifié :", ["Met à jour ses instances dans les maquettes", "Supprime toutes les maquettes", "Ne change rien aux instances", "Doit être redessiné à chaque écran"], 0],
  ["Le European Accessibility Act s'applique à certains produits et services, dont le commerce en ligne, depuis le :", ["1er janvier 2020", "28 juin 2025", "31 décembre 2030", "Il ne s'applique pas en France"], 1],
  ["Concevoir en mobile first signifie :", ["Concevoir uniquement une application mobile", "Ignorer les grands écrans", "Commencer par la version ordinateur", "Concevoir d'abord pour les petits écrans puis enrichir pour les plus grands"], 3],
  ["Le RGAA est le référentiel français qui permet de vérifier la conformité d'un service numérique aux règles d'accessibilité.", VF, 0],
];

const QCM_C3: Q[] = [
  ["Un storyboard est :", ["Une suite de vignettes décrivant les plans, la durée et le déroulé d'une animation", "Le fichier vidéo final", "Une palette de couleurs", "Un tableau de facturation"], 0],
  ["La cadence courante d'une vidéo diffusée sur le web est de :", ["1 image par seconde", "500 images par seconde", "25 ou 30 images par seconde", "3 images par seconde"], 2],
  ["Le ratio adapté aux formats verticaux des réseaux sociaux est :", ["16:9", "9:16", "4:3", "21:9"], 1],
  ["Selon les WCAG, un contenu ne doit pas produire de flash plus de :", ["10 fois par seconde", "50 fois par seconde", "Aucune limite n'existe", "3 fois par seconde"], 3],
  ["La préférence prefers-reduced-motion permet :", ["D'accélérer toutes les animations", "De respecter le choix d'un utilisateur qui demande moins d'animations", "De couper le son", "D'agrandir le texte"], 1],
  ["Une courbe d'accélération ease-out :", ["Démarre vite puis ralentit en fin de mouvement", "Démarre lentement et finit vite", "Garde une vitesse constante", "Arrête l'animation"], 0],
  ["Le format d'export le plus compatible pour une vidéo publiée sur le web est :", ["AVI non compressé", "PSD", "MP4 encodé en H.264", "FLA"], 2],
  ["Les sous-titres d'une vidéo pour les réseaux sociaux sont utiles car :", ["Ils alourdissent la vidéo", "Ils remplacent le logo", "Ils sont interdits", "La vidéo est souvent lue sans son et ils servent l'accessibilité"], 3],
  ["Une micro-interaction est :", ["Une petite animation de retour à une action de l'utilisateur", "Une publicité de 30 secondes", "Un bug d'affichage", "Un format d'image"], 0],
  ["Une musique commerciale connue peut être utilisée librement dans une animation publicitaire.", VF, 1],
];

const QCM_C4: Q[] = [
  ["Le fond perdu demandé couramment par les imprimeurs est d'environ :", ["0 mm", "3 cm", "3 mm", "10 cm"], 2],
  ["Pour une impression en quadrichromie, le document est préparé en :", ["CMJN", "RVB", "Indexé", "Niveaux de gris obligatoirement"], 0],
  ["InDesign est avant tout un logiciel de :", ["Montage vidéo", "Mise en page", "Retouche photo", "Gestion de contenus web"], 1],
  ["Le format d'export PDF adapté à l'impression professionnelle est :", ["PDF basse résolution pour l'écran", "PDF protégé par mot de passe", "Une capture d'écran", "PDF/X"], 3],
  ["La hiérarchie visuelle consiste à :", ["Utiliser toutes les polices disponibles", "Organiser les éléments par ordre d'importance", "Placer le logo en petit en bas", "Supprimer les titres"], 1],
  ["Sur un même support, on limite généralement le nombre de familles typographiques à :", ["Deux ou trois", "Huit", "Une par paragraphe", "Aucune règle n'existe"], 0],
  ["Le bon à tirer est :", ["Un devis", "Une facture", "La validation finale du fichier par le client avant impression", "Un format de papier"], 2],
  ["Les marges de sécurité servent à :", ["Augmenter le prix", "Imprimer la couleur blanche", "Ajouter des traits de coupe dans le texte", "Garder les textes importants à l'abri de la coupe"], 3],
  ["Un PDF numérique accessible comporte notamment :", ["Une structure balisée, un ordre de lecture et des textes alternatifs", "Uniquement des images de texte", "Un mot de passe d'ouverture", "Une résolution de 1 200 ppp"], 0],
  ["Une image de 72 ppp agrandie trois fois convient à une impression de qualité.", VF, 1],
];

const QCM_C5: Q[] = [
  ["Un objectif SMART est :", ["Spécifique, mesurable, atteignable, réaliste et défini dans le temps", "Simple, moderne, audacieux, rapide et tendance", "Toujours exprimé en nombre d'abonnés", "Fixé sans échéance"], 0],
  ["Le SEO désigne :", ["La publicité payante sur les moteurs", "L'envoi de SMS", "Le référencement naturel", "La sécurité du serveur"], 2],
  ["Le SEA désigne :", ["Le référencement naturel", "Le référencement payant par annonces sur les moteurs de recherche", "Un format d'image", "Une norme d'accessibilité"], 1],
  ["En B2C, la prospection commerciale par e-mail suppose en principe :", ["Aucune formalité", "L'accord du fournisseur d'e-mailing seulement", "Un simple affichage en boutique", "Le consentement préalable du destinataire"], 3],
  ["Chaque e-mail commercial doit contenir :", ["Un moyen simple de se désinscrire", "Le chiffre d'affaires de l'entreprise", "Une pièce jointe", "Le mot de passe du client"], 0],
  ["Selon la CNIL, sur un bandeau cookies, refuser doit être :", ["Impossible", "Aussi simple qu'accepter", "Caché dans un menu", "Payant"], 1],
  ["Certains cookies de mesure d'audience peuvent être exemptés de consentement :", ["Toujours, quel que soit l'outil", "Jamais", "Sous des conditions strictes de finalité et de configuration", "Seulement le week-end"], 2],
  ["Le taux de conversion correspond :", ["Au nombre de pages du site", "Au nombre d'abonnés", "Au budget dépensé", "À la part des visiteurs qui réalisent l'action visée"], 3],
  ["Un KPI est :", ["Un indicateur clé de performance", "Un logiciel de dessin", "Un format de fichier", "Un type de cookie"], 0],
  ["Une ligne éditoriale définit les sujets, le ton, les formats et les cibles des publications.", VF, 0],
];

const QCM_C6: Q[] = [
  ["Un flux RSS permet :", ["De payer en ligne", "De s'abonner aux nouvelles publications d'un site", "De compresser une image", "De sauvegarder WordPress"], 1],
  ["L'organisme qui publie les standards du web, dont les WCAG, est :", ["Le W3C", "La CNIL", "L'INPI", "L'Urssaf"], 0],
  ["Une veille professionnelle est :", ["Une lecture au hasard des réseaux sociaux", "Une réunion annuelle", "Un processus organisé de collecte, de tri, d'analyse et de partage d'informations", "Un logiciel"], 2],
  ["Pour juger la fiabilité d'une source, on vérifie :", ["Le nombre de couleurs de la page", "La longueur du texte", "La présence de publicité", "L'auteur, la date, l'origine et le recoupement avec une autre source"], 3],
  ["Le RGAA est publié et tenu à jour par :", ["La DINUM", "Le W3C", "La DGCCRF", "Un éditeur de logiciels"], 0],
  ["Le référentiel français d'écoconception des services numériques est le :", ["RGPD", "RGESN", "RGAA", "RNCP"], 1],
  ["Pour développer les compétences collectives d'une équipe, on peut :", ["Garder les bonnes pratiques pour soi", "Supprimer la documentation", "Organiser des ateliers, des binômes et documenter les pratiques", "Interdire les questions"], 2],
  ["Une rétrospective d'équipe sert à :", ["Distribuer les primes", "Choisir le logo", "Remplacer les tests", "Analyser ce qui a fonctionné ou non et décider d'améliorations"], 3],
  ["Pour partager un article de veille, on :", ["Cite la source et en résume l'essentiel", "Recopie l'article entier sans source", "Modifie le nom de l'auteur", "Supprime la date"], 0],
  ["Une information trouvée sur un seul blog anonyme peut être partagée à l'équipe comme une règle certaine.", VF, 1],
];

const QCM_C7: Q[] = [
  ["La balise du titre principal d'une page est :", ["La balise p", "La balise h1", "La balise span", "La balise footer"], 1],
  ["L'attribut alt d'une image sert à :", ["Donner un texte alternatif à l'image", "Changer sa couleur", "La télécharger", "L'animer"], 0],
  ["Les media queries CSS servent à :", ["Interroger une base de données", "Envoyer des e-mails", "Adapter les styles selon les caractéristiques de l'écran", "Compresser le code"], 2],
  ["Flexbox et Grid sont :", ["Des CMS", "Des formats d'image", "Des balises HTML", "Des modules de mise en page CSS"], 3],
  ["Associer un label à chaque champ de formulaire permet :", ["De nommer le champ pour les technologies d'assistance et d'agrandir la zone cliquable", "D'accélérer le serveur", "De supprimer la validation", "De changer la police"], 0],
  ["La balise meta viewport sert à :", ["Définir la langue", "Contrôler l'affichage de la page sur les écrans mobiles", "Ajouter un favicon", "Charger JavaScript"], 1],
  ["L'attribut loading avec la valeur lazy sur une image permet :", ["De la flouter", "De la supprimer sur mobile", "De différer son chargement tant qu'elle n'est pas proche de l'écran", "De l'animer"], 2],
  ["L'élément HTML qui regroupe les liens de navigation principale est :", ["aside", "article", "figure", "nav"], 3],
  ["Pour vérifier la validité d'un code HTML, on utilise :", ["Le validateur du W3C", "Un logiciel de retouche", "Un client e-mail", "Un tableur"], 0],
  ["L'attribut lang de la balise html indique la langue de la page aux technologies d'assistance.", VF, 0],
];

const QCM_C8: Q[] = [
  ["Un CMS est :", ["Un format vidéo", "Un système de gestion de contenus", "Un langage de mise en page", "Un protocole de messagerie"], 1],
  ["Un thème enfant WordPress permet :", ["De personnaliser le site sans perdre les modifications lors des mises à jour du thème parent", "D'accélérer l'hébergement", "De supprimer la base de données", "D'éviter toute sauvegarde"], 0],
  ["L'extension la plus répandue pour créer une boutique sous WordPress est :", ["Gutenberg", "Akismet", "WooCommerce", "Jetpack"], 2],
  ["Pour les comptes utilisateurs, on applique le principe :", ["Tout le monde administrateur", "Un compte partagé par toute l'équipe", "Pas de mot de passe", "Du moindre privilège avec des comptes nominatifs"], 3],
  ["Une sauvegarde complète d'un site WordPress comprend :", ["Les fichiers et la base de données", "Uniquement les images", "Uniquement le thème", "Uniquement les articles"], 0],
  ["Par rapport au FTP, le SFTP :", ["Est plus lent sans avantage", "Chiffre les échanges entre le poste et le serveur", "Ne transfère que des images", "Ne fonctionne pas avec WordPress"], 1],
  ["Les mises à jour du cœur, des thèmes et des extensions :", ["Sont inutiles", "Se font uniquement tous les cinq ans", "Se font régulièrement, après une sauvegarde et un test", "Effacent toujours le site"], 2],
  ["Gutenberg est :", ["Une extension de sécurité", "Un hébergeur", "Un langage serveur", "L'éditeur de blocs de WordPress"], 3],
  ["Un formulaire de contact conforme au RGPD :", ["Collecte le minimum de données et informe la personne sur leur usage", "Demande la date de naissance par défaut", "Conserve les données sans limite", "Revend les adresses"], 0],
  ["WordPress est écrit principalement en PHP et stocke ses contenus dans une base de données.", VF, 0],
];

const QCM_C9: Q[] = [
  ["Le LCP est considéré comme bon lorsqu'il est inférieur ou égal à :", ["10 secondes", "2,5 secondes", "6 secondes", "0,01 seconde"], 1],
  ["Le CLS mesure :", ["La stabilité visuelle de la page pendant son chargement", "Le nombre de liens", "Le coût du serveur", "La couleur dominante"], 0],
  ["Depuis mars 2024, l'indicateur de réactivité des Core Web Vitals est :", ["Le FID", "Le TTFB", "L'INP", "Le DNS"], 2],
  ["Un test A/B consiste à :", ["Tester le site sur deux navigateurs", "Valider le code HTML", "Faire relire le site par deux personnes", "Comparer deux versions d'une page auprès de deux groupes d'utilisateurs"], 3],
  ["La balise title et la meta description d'une page servent surtout :", ["Au référencement et à l'affichage dans les résultats de recherche", "À la sécurité", "À la mise en page", "À l'impression"], 0],
  ["Le RGAA 4.1 s'appuie sur :", ["Le RGPD", "Les WCAG 2.1", "La norme ISO 9001", "Le Code de la route"], 1],
  ["Une démarche d'éco-conception d'un site vise notamment à :", ["Ajouter des vidéos en lecture automatique", "Multiplier les scripts", "Réduire le poids des pages et le nombre de requêtes", "Augmenter la taille des images"], 2],
  ["La Google Search Console permet de :", ["Créer des maquettes", "Retoucher des photos", "Gérer les mots de passe", "Suivre l'indexation et les performances du site dans la recherche"], 3],
  ["Un test utilisateur consiste à :", ["Observer des utilisateurs réels réaliser des tâches sur l'interface", "Demander son avis au développeur", "Lire le code source", "Compter les pages"], 0],
  ["Un audit fait une seule fois au lancement suffit à garder un site performant et accessible.", VF, 1],
];

const QCM = {
  C1: qcmExercice("QCM C1 — Réaliser des illustrations, des graphismes et des visuels", QCM_C1),
  C2: qcmExercice("QCM C2 — Concevoir des interfaces graphiques et des prototypes", QCM_C2),
  C3: qcmExercice("QCM C3 — Réaliser une animation pour différents supports de diffusion", QCM_C3),
  C4: qcmExercice("QCM C4 — Créer des supports de communication", QCM_C4),
  C5: qcmExercice("QCM C5 — Mettre en œuvre une stratégie webmarketing", QCM_C5),
  C6: qcmExercice("QCM C6 — Assurer une veille professionnelle et développer les compétences collectives", QCM_C6),
  C7: qcmExercice("QCM C7 — Intégrer des pages web", QCM_C7),
  C8: qcmExercice("QCM C8 — Adapter des systèmes de gestion de contenus", QCM_C8),
  C9: qcmExercice("QCM C9 — Optimiser en continu un site web ou une interface", QCM_C9),
};

/** Les 9 QCM de compétence, dans l'ordre C1 à C9. */
export const CDUI68_QCM_COMPETENCES: AIContentExercise[] = [QCM.C1, QCM.C2, QCM.C3, QCM.C4, QCM.C5, QCM.C6, QCM.C7, QCM.C8, QCM.C9];

/**
 * Ordre volontaire : évaluations ALTERNÉES, dans l'ordre des compétences — jamais deux QCM à la suite, la liste
 * commence par une mise en situation puis un QCM, et se termine par la mise en situation transverse. Les mises en
 * situation gardent leur numéro (« Exercice N »), qui pilote la banque de productions de `cdui68Humanized.ts`.
 */
const E = CDUI68_EXERCICES;
export const CDUI68_EXERCICES_COMPLETS: AIContentExercise[] = [
  E[0], QCM.C1, E[1], QCM.C2, E[2], QCM.C3, E[3], QCM.C4, E[4], QCM.C5,
  E[5], QCM.C6, E[6], QCM.C7, E[7], QCM.C8, E[8], QCM.C9, E[9],
];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « TP Concepteur designer UI – RNCP42140 – 68 h » (3 chapitres, un par CCP)</strong> : une partie par compétence C1 à C9, exemples tirés du fil rouge d'Inès et de la « Fromagerie Belcourt » (personnages et entreprises fictifs), quiz, cas pratiques corrigés avec barème et grilles d'auto-évaluation.</li>
  <li><strong>Fiches méthodes</strong> : préparation d'une image pour l'écran et pour l'impression, du parcours au prototype, check-list d'accessibilité d'une maquette, storyboard, préparation d'un PDF pour l'imprimeur, objectifs SMART et indicateurs, structure HTML sémantique, sécurisation d'un site WordPress, audit de performance.</li>
  <li><strong>Modèles de documents</strong> : trame de persona, gabarit de wireframe, modèle de plan webmarketing, tableau de veille partagé, plan d'amélioration continue, trame du Dossier Professionnel.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Salle « Allys B »</strong>, 3 rue de Ris, 91170 Viry-Châtillon : un poste de travail par stagiaire, vidéoprojection, connexion au réseau.</li>
  <li><strong>Création graphique</strong> : Illustrator, Photoshop, Affinity, Inkscape, GIMP ; <strong>prototypage</strong> : Figma, Adobe XD, Sketch ; <strong>animation et montage</strong> : After Effects, Animate, Premiere, Rush ; <strong>mise en page</strong> : InDesign.</li>
  <li><strong>Web</strong> : éditeur de code, HTML, CSS, JavaScript, PHP, WordPress, client FTP sécurisé ; outils de réseaux sociaux, d'e-mailing et d'analytics présentés de façon neutre.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>W3C — Web Content Accessibility Guidelines 2.2</strong> : <a href="https://www.w3.org/TR/WCAG22/">https://www.w3.org/TR/WCAG22/</a> — critères de succès, contrastes, tailles des cibles, animations.</li>
  <li><strong>DINUM — RGAA 4.1</strong> : <a href="https://accessibilite.numerique.gouv.fr/">https://accessibilite.numerique.gouv.fr/</a> — référentiel général d'amélioration de l'accessibilité, méthode d'audit.</li>
  <li><strong>MDN Web Docs</strong> : <a href="https://developer.mozilla.org/">https://developer.mozilla.org/</a> — documentation HTML, CSS et JavaScript.</li>
  <li><strong>CNIL</strong> : <a href="https://www.cnil.fr/">https://www.cnil.fr/</a> — cookies et traceurs, prospection commerciale par e-mail, RGPD.</li>
  <li><strong>Mission interministérielle numérique responsable — RGESN</strong> : <a href="https://ecoresponsable.numerique.gouv.fr/">https://ecoresponsable.numerique.gouv.fr/</a> — référentiel général d'écoconception de services numériques.</li>
  <li><strong>France Compétences — fiche RNCP42140</strong> : <a href="https://www.francecompetences.fr/recherche/rncp/42140/">https://www.francecompetences.fr/recherche/rncp/42140/</a> — blocs de compétences et modalités d'évaluation du titre.</li>
</ul>`;

/** Vidéos : uniquement des recherches YouTube, aucun identifiant de vidéo inventé. */
export const CDUI68_VIDEOS = [
  { title: "Dessin vectoriel : créer des pictogrammes", description: "Recherche YouTube : grille, tracés, export SVG.", url: "https://www.youtube.com/results?search_query=cr%C3%A9er+des+pictogrammes+vectoriels+illustrator" },
  { title: "Du wireframe au prototype dans Figma", description: "Recherche YouTube : wireframes, composants, variantes, prototype interactif.", url: "https://www.youtube.com/results?search_query=figma+wireframe+prototype+tutoriel" },
  { title: "Accessibilité numérique : WCAG et RGAA", description: "Recherche YouTube : contrastes, tailles des cibles, navigation au clavier.", url: "https://www.youtube.com/results?search_query=accessibilit%C3%A9+num%C3%A9rique+RGAA+WCAG" },
  { title: "Préparer un fichier pour l'imprimeur avec InDesign", description: "Recherche YouTube : fond perdu, CMJN, PDF/X.", url: "https://www.youtube.com/results?search_query=indesign+pr%C3%A9parer+fichier+impression+fond+perdu" },
  { title: "Intégration HTML et CSS responsive", description: "Recherche YouTube : HTML sémantique, Flexbox, Grid, media queries.", url: "https://www.youtube.com/results?search_query=int%C3%A9gration+html+css+responsive+flexbox+grid" },
  { title: "WordPress : créer un thème enfant et sécuriser son site", description: "Recherche YouTube : thème enfant, rôles, sauvegardes, mises à jour.", url: "https://www.youtube.com/results?search_query=wordpress+th%C3%A8me+enfant+s%C3%A9curit%C3%A9" },
  { title: "Core Web Vitals : LCP, INP et CLS", description: "Recherche YouTube : mesurer et améliorer la performance d'un site.", url: "https://www.youtube.com/results?search_query=core+web+vitals+LCP+INP+CLS" },
];

export const CDUI68_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: CDUI68_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: CDUI68_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement de début (10 questions, corrigé expliqué) et QCM de fin (10 questions)
// ---------------------------------------------------------------------------
export const CDUI68_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Pour un logo qui doit rester net à toutes les tailles, on utilise :", options: ["Une photo", "Un dessin vectoriel", "Une capture d'écran", "Un GIF"], correctIndex: 1 },
  { question: "Avant de dessiner les maquettes d'une application, on définit d'abord :", options: ["Les besoins des utilisateurs et le parcours", "La couleur du bouton d'achat", "Le nom de domaine", "Le prix de l'hébergement"], correctIndex: 0 },
  { question: "Un texte gris clair sur fond blanc pose surtout un problème :", options: ["De poids de fichier", "De droits d'auteur", "De contraste et donc d'accessibilité", "De référencement uniquement"], correctIndex: 2 },
  { question: "Une vidéo publiée sur un réseau social est souvent regardée :", options: ["Toujours avec le son", "Uniquement sur ordinateur", "En format imprimé", "Sans le son, d'où l'intérêt des sous-titres"], correctIndex: 3 },
  { question: "Un document destiné à l'imprimeur est généralement préparé en :", options: ["CMJN", "RVB", "Niveaux de gris obligatoirement", "Format GIF"], correctIndex: 0 },
  { question: "Envoyer une lettre d'information commerciale à des particuliers suppose :", options: ["Aucune formalité", "Leur consentement préalable", "Un envoi le dimanche", "Un fichier acheté"], correctIndex: 1 },
  { question: "Pour suivre l'actualité de son métier de façon organisée, on met en place :", options: ["Une lecture au hasard", "Une veille avec des sources fiables et un temps dédié", "Aucune méthode", "Un abonnement payant obligatoire"], correctIndex: 1 },
  { question: "Le langage qui structure le contenu d'une page web est :", options: ["Le CSS", "Le PHP uniquement", "Le JPEG", "Le HTML"], correctIndex: 3 },
  { question: "Sous WordPress, pour personnaliser un thème sans perdre ses modifications aux mises à jour, on crée :", options: ["Un thème enfant", "Un deuxième site", "Une nouvelle base de données", "Un compte administrateur de plus"], correctIndex: 0 },
  { question: "Pour savoir si un site s'affiche assez vite, on consulte notamment :", options: ["Le nombre de couleurs", "Le nombre de pages", "Des indicateurs de performance comme les Core Web Vitals", "La taille du logo"], correctIndex: 2 },
];

/** Explications du corrigé du positionnement, dans l'ordre des questions. */
export const CDUI68_QCM_DEBUT_EXPLICATIONS: string[] = [
  "Le dessin vectoriel décrit des formes par des tracés : il s'agrandit sans perte, contrairement à une image matricielle faite de pixels (chapitre 1, C1).",
  "La conception d'une interface part des besoins des utilisateurs, des personas et du parcours ; les choix graphiques viennent ensuite (chapitre 1, C2).",
  "Un contraste insuffisant gêne la lecture ; les WCAG demandent au moins 4,5:1 pour un texte de taille normale au niveau AA (chapitre 1, C1 et C2).",
  "Beaucoup de vidéos sont lues sans le son sur les réseaux sociaux : sous-titres et textes incrustés portent le message et servent l'accessibilité (chapitre 1, C3).",
  "L'impression en quadrichromie utilise les encres cyan, magenta, jaune et noir : les fichiers sont préparés en CMJN, à 300 ppp, avec fond perdu (chapitre 1, C4).",
  "En B2C, la prospection par e-mail suppose le consentement préalable du destinataire et un lien de désinscription dans chaque message (chapitre 2, C5).",
  "Une veille professionnelle est organisée : thèmes, sources fiables, outils, fréquence, synthèse et partage avec l'équipe (chapitre 2, C6).",
  "Le HTML structure le contenu, le CSS le met en forme et JavaScript ajoute des comportements (chapitre 3, C7).",
  "Le thème enfant hérite du thème parent et conserve les personnalisations lors des mises à jour (chapitre 3, C8).",
  "Les Core Web Vitals mesurent l'affichage, la réactivité et la stabilité visuelle d'une page ; ils guident l'optimisation continue (chapitre 3, C9).",
];

export const CDUI68_QCM_FIN: AIQCMQuestion[] = [
  { question: "Pour un pictogramme affiché sur le web, le format le plus adapté est :", options: ["BMP", "TIFF", "PSD", "SVG"], correctIndex: 3 },
  { question: "Le critère 2.5.8 des WCAG 2.2 fixe pour une cible cliquable une taille minimale de :", options: ["24 × 24 pixels CSS, sauf exceptions", "10 × 10 pixels CSS", "100 × 100 pixels CSS", "Aucune taille"], correctIndex: 0 },
  { question: "Une animation ne doit pas produire de flash plus de :", options: ["10 fois par seconde", "3 fois par seconde", "100 fois par seconde", "Aucune limite"], correctIndex: 1 },
  { question: "Le fond perdu d'un flyer correspond à :", options: ["La marge de sécurité intérieure", "Le papier gâché à l'impression", "Un débord de l'image au-delà du format fini, souvent 3 mm", "La couleur du fond"], correctIndex: 2 },
  { question: "Un objectif « 60 commandes en ligne par mois à la fin du trimestre » est :", options: ["Un objectif SMART", "Un persona", "Un indicateur de contraste", "Une ligne éditoriale"], correctIndex: 0 },
  { question: "Sur un bandeau cookies conforme aux recommandations de la CNIL, refuser est :", options: ["Impossible", "Payant", "Caché dans les mentions légales", "Aussi simple qu'accepter"], correctIndex: 3 },
  { question: "Pour juger la fiabilité d'une information de veille, on vérifie :", options: ["Le nombre de partages", "L'auteur, la date, la source primaire et un recoupement", "La couleur du site", "La longueur de l'article"], correctIndex: 1 },
  { question: "Le champ d'un formulaire est correctement nommé pour les technologies d'assistance grâce à :", options: ["Un label associé", "Un texte gris dans le champ uniquement", "Une icône seule", "Une couleur"], correctIndex: 0 },
  { question: "Sous WordPress, les comptes du personnel sont organisés selon :", options: ["Un compte administrateur partagé", "Aucun mot de passe", "Des comptes nominatifs au moindre privilège", "Un compte par jour"], correctIndex: 2 },
  { question: "Pour vérifier qu'une nouvelle étape de commande réduit l'abandon de panier, on réalise :", options: ["Un changement de logo", "Une impression", "Une sauvegarde", "Un test utilisateur puis un test A/B mesuré"], correctIndex: 3 },
];

export const CDUI68_EVAL_PACK: AIEvalPack = {
  qcmDebut: CDUI68_QCM_DEBUT,
  qcmFin: CDUI68_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin du CCP1, jour 5) — un premier livrable précipité pour la Fromagerie Belcourt, cas fictif",
    contexte:
      "Pressée par le gérant de la « Fromagerie Belcourt », Inès a livré en deux jours les premiers éléments graphiques (personnages et entreprises fictifs) : un logo redessiné en image matricielle de 400 pixels de large, une maquette d'écran d'accueil de l'application en texte gris clair sur fond crème, avec des boutons de 18 pixels de haut et des promotions signalées uniquement en rouge, une animation de 45 secondes avec une musique connue et sans sous-titres, et un flyer exporté en RVB à 72 ppp, sans fond perdu, envoyé directement à l'imprimeur sans bon à tirer.",
    questions: [
      { question: "Quelles erreurs relevez-vous sur le logo et la maquette, et comment les corrigez-vous ?", reponseAttendue: "Logo matriciel non agrandissable : le redessiner en vectoriel et l'exporter en SVG ; contraste du texte gris clair sur crème insuffisant : viser au moins 4,5:1 ; boutons de 18 pixels : cibles d'au moins 24 × 24 pixels CSS (WCAG 2.2, critère 2.5.8) ; promotions signalées par la seule couleur : ajouter un libellé ou une icône ; mettre à jour le design system.", points: 5 },
      { question: "Quels problèmes pose l'animation et que proposez-vous ?", reponseAttendue: "Durée trop longue pour un format de réseau social : 10 à 15 secondes avec accroche immédiate ; musique connue sans licence : musique libre de droits ou sous licence ; absence de sous-titres : sous-titres ou textes incrustés pour la lecture sans son et l'accessibilité ; export au bon ratio.", points: 5 },
      { question: "Le flyer pouvait-il partir chez l'imprimeur ? Justifiez et corrigez.", reponseAttendue: "Non : RVB au lieu de CMJN, 72 ppp au lieu de 300 ppp à la taille réelle, pas de fond perdu ni de marges de sécurité ; refaire les réglages dans InDesign, contrôle en amont, export PDF/X, bon à tirer signé par le client avant impression.", points: 5 },
      { question: "Comment auriez-vous organisé ce premier livrable pour éviter ces erreurs ?", reponseAttendue: "Recueil du besoin et planning réaliste ; wireframes puis maquettes validées par étapes ; design system avec règles d'accessibilité ; check-lists écran et impression ; relecture par un pair ; validation écrite du client à chaque étape ; traçabilité des sources et des licences.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale blanche (jour 10) — présentation du projet par CCP, entretien technique et questionnaire professionnel, conformes aux modalités de la fiche RNCP42140, grille des compétences C1 à C9",
    exercices: [
      {
        titre: "Partie 1 — Présentation du projet du CCP1 : éléments graphiques, interface, animation et supports (C1 à C4)",
        consigne: "Présentez les éléments graphiques réalisés pour la « Fromagerie Belcourt » (fictive) : pictogrammes et visuels, parcours, maquettes et prototype de l'application, animation, flyer ; justifiez vos choix graphiques, techniques et d'accessibilité.",
        reponseAttendue: "Livrables complets et cohérents avec la charte ; formats, couleurs et résolutions adaptés à chaque support ; parcours et prototype testés ; règles WCAG 2.2 et RGAA 4.1 appliquées et vérifiées ; animation au bon format, sous-titrée, respectant les limites de clignotement ; fichier d'impression conforme et bon à tirer ; droits d'auteur respectés.",
        points: 20,
      },
      {
        titre: "Partie 2 — Présentation du projet du CCP2 : stratégie webmarketing et veille (C5, C6)",
        consigne: "Présentez le plan webmarketing du lancement de la boutique en ligne et le dispositif de veille partagé de l'équipe ; expliquez comment vous mesurez les résultats et comment vous avez transmis une bonne pratique à l'équipe.",
        reponseAttendue: "Objectifs SMART, cibles, canaux et budget justifiés ; consentement, désinscription et cookies conformes au RGPD et aux recommandations de la CNIL ; indicateurs reliés aux objectifs et tableau de suivi ; veille organisée sur des sources fiables, synthèses datées et utiles aux projets ; atelier de transmission structuré et évalué.",
        points: 20,
      },
      {
        titre: "Partie 3 — Présentation du projet du CCP3 : intégration, CMS et optimisation (C7 à C9)",
        consigne: "Montrez la page produit intégrée, le site WordPress adapté et votre plan d'amélioration continue ; commentez le code, la configuration et les mesures réalisées.",
        reponseAttendue: "HTML sémantique valide, CSS responsive mobile first, composants accessibles, images optimisées ; thème enfant, rôles au moindre privilège, mises à jour, sauvegardes et transfert sécurisé ; formulaire conforme ; audit de performance, de référencement, d'accessibilité et d'éco-conception chiffré, priorités et mesure de l'effet des améliorations.",
        points: 20,
      },
      {
        titre: "Partie 4 — Entretien technique et questionnaire professionnel",
        consigne: "Répondez aux questions du jury simulé sur vos choix techniques et sur votre pratique, puis au questionnaire professionnel écrit portant sur les trois CCP.",
        reponseAttendue: "Réponses précises et argumentées, vocabulaire professionnel, capacité à expliquer une limite ou une erreur et la correction apportée ; questionnaire professionnel réussi sur les notions des trois CCP.",
        points: 20,
      },
      {
        titre: "Partie 5 — Dossier Professionnel",
        consigne: "Présentez une situation professionnelle rédigée pour votre Dossier Professionnel et expliquez à quelle compétence du référentiel elle se rattache.",
        reponseAttendue: "Situation décrite selon la trame : contexte, objectif, moyens, actions réalisées personnellement, résultats, analyse réflexive ; rattachement juste à une compétence C1 à C9 ; cohérence avec le projet présenté.",
        points: 20,
      },
    ],
    grille: [
      { critere: "CCP1 — C1 à C4 : éléments graphiques d'une interface et supports de communication", points: 35 },
      { critere: "CCP2 — C5 et C6 : projet de communication numérique", points: 20 },
      { critere: "CCP3 — C7 à C9 : réaliser, améliorer et animer des sites web", points: 30 },
      { critere: "Entretien technique, questionnaire professionnel et Dossier Professionnel", points: 15 },
    ],
  } as AIEvalPack["evaluationFinale"],
};

// ---------------------------------------------------------------------------
// Pack veille
// ---------------------------------------------------------------------------
export const CDUI68_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://accessibilite.numerique.gouv.fr/",
      titreLien: "DINUM — RGAA 4.1, référentiel général d'amélioration de l'accessibilité",
      titre: "Accessibilité des services numériques : critères du RGAA 4.1 et déclaration d'accessibilité",
      date: "Septembre 2026",
      commentaire: "Le RGAA 4.1, fondé sur les WCAG 2.1, décrit les critères et la méthode d'audit de l'accessibilité des services numériques en France. Les concepteurs d'interfaces doivent intégrer ces critères dès la maquette : contrastes, alternatives textuelles, navigation au clavier, formulaires.",
      exploitation: "Preuve : check-list d'accessibilité d'une maquette et exercice 2 datés (chapitre 1). Action : chaque maquette du fil rouge est vérifiée avec la check-list avant validation.",
    },
    {
      lien: "https://eur-lex.europa.eu/eli/dir/2019/882/oj",
      titreLien: "EUR-Lex — directive (UE) 2019/882 relative aux exigences en matière d'accessibilité des produits et services",
      titre: "European Accessibility Act : le commerce en ligne concerné depuis le 28 juin 2025",
      date: "Octobre 2026",
      commentaire: "La directive européenne sur l'accessibilité s'applique depuis le 28 juin 2025 à certains produits et services, dont le commerce électronique. Les sites de vente et les applications de commande doivent être conçus de façon accessible, ce qui concerne directement le travail du concepteur designer UI.",
      exploitation: "Preuve : encadré du chapitre 1 et QCM C2 datés. Action : l'accessibilité de l'application de commande du fil rouge est évaluée dans la grille de l'évaluation finale blanche.",
    },
    {
      lien: "https://www.cnil.fr/",
      titreLien: "CNIL — cookies et autres traceurs, prospection commerciale par courrier électronique",
      titre: "Bandeau cookies, mesure d'audience et consentement à la prospection par e-mail",
      date: "Novembre 2026",
      commentaire: "La CNIL rappelle que refuser les traceurs doit être aussi simple que les accepter, et précise les conditions dans lesquelles certains outils de mesure d'audience peuvent être exemptés de consentement. En B2C, la prospection par e-mail suppose le consentement préalable et un moyen simple de se désinscrire.",
      exploitation: "Preuve : exercice 5 et chapitre 2 datés. Action : le plan webmarketing du fil rouge comporte une partie conformité (consentement, désinscription, configuration de la mesure d'audience).",
    },
    {
      lien: "https://ecoresponsable.numerique.gouv.fr/",
      titreLien: "Mission interministérielle numérique responsable — RGESN",
      titre: "Référentiel général d'écoconception de services numériques : intégrer la sobriété dès la conception",
      date: "Septembre 2026",
      commentaire: "Le RGESN propose des critères d'écoconception couvrant la stratégie, l'interface, les contenus, le front-end et l'hébergement. Pour le designer UI, il se traduit par des parcours courts, des médias optimisés et des pages plus légères.",
      exploitation: "Preuve : exercice 9 et chapitre 3 datés. Action : l'audit du fil rouge comporte une rubrique éco-conception avec poids des pages et nombre de requêtes.",
    },
  ],
  metier: [
    {
      lien: "https://www.francecompetences.fr/recherche/rncp/42140/",
      titreLien: "France Compétences — fiche RNCP42140, TP - Concepteur designer User Interface",
      titre: "Titre professionnel Concepteur designer UI : nouvelle fiche RNCP42140 en remplacement du RNCP35634",
      date: "Juillet 2026",
      commentaire: "Le titre professionnel de niveau 6 est enregistré sous le numéro RNCP42140 et remplace le RNCP35634, échu le 13/07/2026. Il comprend trois blocs : éléments graphiques d'une interface et supports de communication, projet de communication numérique, réalisation, amélioration et animation de sites web.",
      exploitation: "Preuve : section 1.1 du support et programme de la formation datés. Action : programme, évaluations et préparation de l'examen alignés sur les trois blocs RNCP42140BC01 à BC03.",
    },
    {
      lien: "https://candidat.francetravail.fr/metierscope/fiche-metier/E1205",
      titreLien: "France Travail — fiche métier ROME E1205",
      titre: "Réalisation de contenus multimédias : compétences attendues des designers d'interfaces",
      date: "Octobre 2026",
      commentaire: "Les offres d'emploi associent de plus en plus la conception graphique, le prototypage, l'intégration web et la prise en compte de l'accessibilité. La capacité à présenter un portfolio et à expliquer ses choix devant un client reste déterminante.",
      exploitation: "Preuve : exercice 10 daté. Action : chaque stagiaire constitue un portfolio du fil rouge et s'entraîne à la présentation orale du projet.",
    },
  ],
  technologique: [
    {
      lien: "https://www.w3.org/TR/WCAG22/",
      titreLien: "W3C — Web Content Accessibility Guidelines 2.2",
      titre: "WCAG 2.2 : taille des cibles, focus visible et aide à la saisie",
      date: "Septembre 2026",
      commentaire: "Les WCAG 2.2 ajoutent notamment des critères sur la taille minimale des cibles, l'apparence du focus et l'authentification accessible. Ils sont désormais la référence pour concevoir des composants d'interface accessibles.",
      exploitation: "Preuve : QCM C2 et exercice 7 datés. Action : composants du design system du fil rouge contrôlés sur la taille des cibles et le focus visible.",
    },
    {
      lien: "https://web.dev/",
      titreLien: "web.dev — Core Web Vitals",
      titre: "INP, LCP et CLS : mesurer l'expérience réelle des utilisateurs",
      date: "Novembre 2026",
      commentaire: "Depuis mars 2024, l'INP remplace le FID comme indicateur de réactivité des Core Web Vitals, aux côtés du LCP et du CLS. Ces indicateurs orientent les priorités d'optimisation d'un site après sa mise en ligne.",
      exploitation: "Preuve : QCM C9 et exercice 9 datés. Action : mesure des Core Web Vitals du site du fil rouge avant et après les améliorations.",
    },
    {
      lien: "https://developer.mozilla.org/",
      titreLien: "MDN Web Docs — CSS et HTML",
      titre: "CSS moderne : Grid, requêtes de conteneur et préférence de réduction des animations",
      date: "Octobre 2026",
      commentaire: "Les navigateurs actuels prennent en charge CSS Grid, les requêtes de conteneur et la préférence prefers-reduced-motion, qui facilitent des interfaces responsives et respectueuses des utilisateurs sensibles aux animations.",
      exploitation: "Preuve : exercices 3 et 7 datés. Action : intégration de la page produit avec Grid et désactivation des animations quand l'utilisateur le demande.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedCDUI68AICaches(f: FormationInfo = FORMATION_CDUI68): void {
  try {
    setCachedContentPack(f, CDUI68_CONTENT_PACK);
    setCachedEvalPack(f, CDUI68_EVAL_PACK);
    setCachedVeillePack(f, CDUI68_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
