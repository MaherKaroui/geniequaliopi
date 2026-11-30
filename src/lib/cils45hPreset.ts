/**
 * Preset complet « Réaliser une extension de cils, un rehaussement de cils et de sourcils » — formation
 * CERTIFIANTE préparant à la certification inscrite au Répertoire spécifique sous le code RS7814
 * (certificateur : INSTITUT LAUGIER, SIRET 44065952200054 ; fiche publiée au JO/BO le 31/10/2024, qui remplace
 * la fiche RS6861 « Extension ou rehaussement de cils »). NSF 336 ; Formacode 42052.
 * Évaluation certificative (fiche) : 1) présentation professionnelle à l'oral devant le jury, suivie d'un
 * entretien ; 2) mises en situation professionnelles : épreuve pratique devant le jury de réalisation d'une
 * prestation d'extension de cils, de dépose d'extension de cils et de rehaussement de cils et de sourcils ;
 * 3) mise en situation professionnelle : apport de conseils au client à la suite de la prestation.
 * Jury (formation continue) : un représentant du certificateur n'ayant pas formé les candidats et deux
 * professionnels de l'extension et du rehaussement en activité (2 ans d'expérience minimum), externes au
 * certificateur. Aucun barème ni durée d'épreuve publiés : renvoi au règlement du certificateur.
 * 45 heures EN PRÉSENTIEL : 6 journées de 7 h 30 (9h00 – 12h30 et 13h30 – 17h30), en salle équipée et sur
 * modèles, au 3 place du Général Leclerc, 93380 Pierrefitte-sur-Seine ; groupe de 4 stagiaires au plus ;
 * 2 870 € net de taxe ; formateur EL MAHDALI Moustafa.
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - 7 chapitres, compétences C1 à C7 ; fil rouge FICTIF : Samia, esthéticienne indépendante qui ouvre
 *    l'espace regard « Studio Iris » à Saint-Denis, et ses clientes fictives Claire, Mélanie, Aïcha et Julie
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : analyse des besoins, 10 mises en situation pratiques corrigées et 7 QCM de 10 questions
 *    (un par compétence)
 *  - Pack évaluation : QCM de positionnement de début (10 questions, corrigé expliqué), QCM de fin
 *    (10 questions), cas pratique intermédiaire (fin du jour 4), évaluation finale interne (jour 6) calquée sur
 *    les trois épreuves du certificateur
 *  - Pack veille (réglementaire / métier / technologique), point de vue 2025
 * Le support de cours (7 chapitres) est dans `cils45h/` ; les réponses propres à chaque stagiaire dans
 * `cils45hHumanized.ts`. Aucune donnée de satisfaction ni aucun taux de réussite n'est pré-rempli.
 */
import type { FormationInfo } from "@/types/qualiopi";
import type { AIContentPack, AIContentExercise } from "./aiContentPack";
import type { AIEvalPack, AIQCMQuestion } from "./aiEvalPack";
import type { AIVeillePack } from "./aiVeillePack";
import { setCachedContentPack } from "./aiContentPack";
import { setCachedPack as setCachedEvalPack } from "./aiEvalPack";
import { setCachedVeillePack } from "./aiVeillePack";

// ---------------------------------------------------------------------------
// Formation
// ---------------------------------------------------------------------------
export const FORMATION_CIL45: FormationInfo = {
  intitule: "Réaliser une extension de cils, un rehaussement de cils et de sourcils",
  codeRNCP: "RS7814",
  objectifs:
    "Formation certifiante préparant à la certification « Réaliser une extension de cils, un rehaussement de cils et de sourcils », enregistrée au Répertoire spécifique sous le code RS7814 (certificateur : INSTITUT LAUGIER). Objectif général : accompagner une cliente dans son souhait d'intensification du regard, réaliser en sécurité une extension de cils, une dépose d'extensions et un rehaussement de cils et de sourcils, conseiller la cliente après la prestation, et se préparer aux trois épreuves de la certification.\nÀ l'issue de la formation, le stagiaire sera capable de :\n- C1 — Accompagner le client dans son souhait d'intensification du regard (extension, rehaussement de cils et/ou de sourcils) en prenant en compte une éventuelle situation de handicap, ses attentes, son mode de vie et ses loisirs, la morphologie de ses yeux, la typologie de son regard, la qualité de ses cils et sourcils, ses antécédents médicaux et les contre-indications, à l'aide d'outils numériques de recueil et de suivi utilisés dans le respect du RGPD, afin de s'assurer de la faisabilité, de la sécurité et de la qualité du rendu.\n- C2 — Présenter la ou les solutions techniques retenues en détaillant les étapes de la prestation la plus adaptée, à l'aide d'un book photo, d'une application de simulation ou de supports visuels interactifs, afin de valider avec le client la prestation et le résultat attendu.\n- C3 — Préparer le plateau technique avec du matériel et des produits conformes et adaptés, selon un protocole de préparation respectant l'hygiène et la sécurité, en prévenant les risques liés aux produits et aux outils, en disposant le matériel de façon ergonomique dans l'ordre chronologique de la prestation, en privilégiant des produits écoresponsables et un usage raisonné des consommables, et en vérifiant la conformité CE et les dates de péremption.\n- C4 — Réaliser la prestation d'extension de cils (phase préparatoire et phase d'intensification) : hygiène, nettoyage et brossage, isolation des cils en maintenant la paupière inférieure fixe, chronologie de pose, juste dose de colle, choix du volume, de la courbure, de la longueur et du nombre d'extensions selon l'œil et la paupière, techniques cil à cil et volume russe, usage raisonné des matières.\n- C5 — Effectuer la dépose d'extensions de cils en identifiant le type de pose et la colle utilisée, en protégeant la zone oculaire et les cils naturels, avec une technique et un dissolvant adaptés qui n'agressent pas les cils, dans un usage raisonné des produits.\n- C6 — Réaliser le rehaussement de cils et/ou de sourcils (browlift) : phase préparatoire et phase d'application, nettoyage, brossage et positionnement, pads et lotions pour les cils, uniquement des lotions dédiées pour les sourcils, respect des temps d'application et de fixation, rendu identique et harmonieux sur les deux yeux et les deux sourcils.\n- C7 — Apporter au client, après la prestation, des conseils d'entretien et de prévention des mauvaises pratiques, par des informations accessibles et inclusives.",
  prerequis:
    "Être professionnel de la beauté avec un projet professionnel solide en lien avec le référentiel, ou exercer dans l'esthétique et la beauté (esthéticien praticien, coiffeur, conseiller beauté, formateur en esthétisme, professionnel d'institut, visagiste, maquilleur) : avoir une expérience professionnelle dans au moins l'un de ces métiers ou, à défaut, être titulaire d'une certification professionnelle en esthétique (notamment CAP esthétique ou coiffure). Un entretien préalable vérifie le parcours, le projet professionnel et les prérequis.",
  duree: "45 heures (6 journées de 7 h 30)",
  dureeSaisiePrioritaire: true,
  modalites: "presentiel",
  tarif: "2 870 € net de taxe par stagiaire (TVA non applicable, article 261-4-4° du CGI)",
  programme:
    "Formation en présentiel, 6 journées de 7 h 30 (9h00 – 12h30 et 13h30 – 17h30), en salle équipée et sur modèles, au 3 place du Général Leclerc, 93380 Pierrefitte-sur-Seine ; groupe de 4 stagiaires au plus. Fil rouge : Samia, esthéticienne indépendante qui ouvre l'espace regard « Studio Iris » à Saint-Denis, et ses clientes Claire, Mélanie, Aïcha et Julie (personnages et lieu fictifs).\nJOUR 1 — Lundi 2 juin 2025 (7 h 30)\nModule 1 — Accompagner la cliente dans son souhait d'intensification du regard (C1, 6 h) : 9h00 – 12h30 et 13h30 – 16h00 ; accueil, présentation de la certification et de ses trois épreuves, QCM de positionnement ; accueil de la cliente, y compris en situation de handicap ; recueil des attentes, du mode de vie et des loisirs (sport, piscine, lentilles de contact, maquillage) ; morphologie des yeux et typologie du regard (yeux tombants, ronds, en amande, rapprochés, écartés) ; qualité des cils et des sourcils, cycle du cil ; antécédents médicaux et contre-indications : refus ou orientation vers un médecin ; fiche cliente numérique et RGPD (consentement, données de santé, durée de conservation) ; faisabilité, sécurité et qualité du rendu.\nModule 2 — Présenter la solution technique retenue (C2, début, 1 h 30) : 16h00 – 17h30 ; extension, rehaussement ou les deux ; book photo et supports visuels.\nJOUR 2 — Mardi 3 juin 2025 (7 h 30)\nModule 2 — Présenter la solution technique retenue (C2, suite, 2 h 30) : 9h00 – 11h30 ; mapping et effets (naturel, œil de biche, œil de chat, poupée) ; application de simulation ; étapes détaillées de la prestation, durée, prix affiché et entretien ; validation du résultat attendu avec la cliente.\nModule 3 — Préparer le plateau technique (C3, 5 h) : 11h30 – 12h30 et 13h30 – 17h30 ; matériel et produits conformes : pinces, extensions, colles cyanoacrylates, primer, patchs, dissolvant, lotions de rehaussement ; étiquetage cosmétique, conformité CE des outils et dates de péremption ; hygiène, nettoyage et désinfection ; prévention des risques : vapeurs de colle, ventilation, température et hygrométrie de la pièce, fiche de données de sécurité ; disposition ergonomique dans l'ordre chronologique ; produits écoresponsables et usage raisonné des consommables.\nJOUR 3 — Mercredi 4 juin 2025 (7 h 30)\nModule 4 — Réaliser la prestation d'extension de cils (C4, 1re partie, 7 h 30) : phase préparatoire (installation de la cliente, nettoyage et brossage, patchs, paupière inférieure fixe) ; isolation des cils ; chronologie de pose ; juste dose de colle ; choix de la courbure, de la longueur, de l'épaisseur et du nombre d'extensions selon l'œil et la paupière ; pose cil à cil sur tête d'entraînement puis sur modèle.\nJOUR 4 — Jeudi 5 juin 2025 (7 h 30)\nModule 4 — Réaliser la prestation d'extension de cils (C4, suite, 6 h 30) : 9h00 – 12h30 et 13h30 – 16h30 ; technique du volume russe : confection des bouquets, poids supporté par le cil naturel ; pose volume sur modèle ; contrôle du rendu et usage raisonné des matières ; cas pratique intermédiaire.\nModule 5 — Effectuer la dépose d'extensions de cils (C5, début, 1 h) : 16h30 – 17h30 ; identifier le type de pose et la colle utilisée ; choisir le dissolvant (gel, crème ou liquide).\nJOUR 5 — Vendredi 6 juin 2025 (7 h 30)\nModule 5 — Effectuer la dépose d'extensions de cils (C5, suite, 2 h) : 9h00 – 11h00 ; protection de la zone oculaire et des cils naturels ; dépose sur modèle sans agresser les cils ; usage raisonné des produits.\nModule 6 — Réaliser le rehaussement de cils et de sourcils (C6, 1re partie, 5 h 30) : 11h00 – 12h30 et 13h30 – 17h30 ; phase préparatoire ; nettoyage, brossage et positionnement ; choix des pads ; lotions de rehaussement des cils, temps d'application et de fixation ; rehaussement de cils sur modèle.\nJOUR 6 — Mardi 10 juin 2025 (7 h 30)\nModule 6 — Réaliser le rehaussement de cils et de sourcils (C6, suite, 3 h 30) : 9h00 – 12h30 ; rehaussement de sourcils (browlift) avec des lotions exclusivement dédiées aux sourcils ; rendu identique et harmonieux sur les deux yeux et les deux sourcils ; prestation sur modèle.\nModule 7 — Conseiller la cliente après la prestation et préparer la certification (C7, 4 h) : 13h30 – 17h30 ; conseils d'entretien et mauvaises pratiques à éviter ; informations accessibles et inclusives (fiche conseils en langage clair, gros caractères, échange écrit) ; préparation des trois épreuves ; évaluation finale ; bilan de la formation.",
  methodesEvaluation:
    "Positionnement en ouverture : QCM de positionnement de 10 questions (une seule bonne réponse chacune, corrigé et expliqué), comparé au QCM de fin pour mesurer la progression, et 10 questions ouvertes de positionnement ; 10 mises en situation pratiques corrigées, sur tête d'entraînement puis sur modèle, à partir du fil rouge de Samia et de l'espace regard « Studio Iris » (personnage et lieu fictifs) ; un QCM corrigé de 10 questions par compétence (C1 à C7) ; cas pratique intermédiaire en fin de jour 4 ; évaluation finale interne au jour 6, calquée sur les trois épreuves ; test de positionnement de fin. Évaluation à chaud (questionnaire de satisfaction en fin de formation) et évaluation à froid. Certification RS7814 délivrée par INSTITUT LAUGIER à l'issue de trois épreuves : 1) présentation professionnelle à l'oral devant le jury, suivie d'un entretien ; 2) mises en situation professionnelles : épreuve pratique devant le jury de réalisation d'une prestation d'extension de cils, de dépose d'extension de cils et de rehaussement de cils et de sourcils ; 3) mise en situation professionnelle : apport de conseils au client à la suite de la prestation. Jury : un représentant du certificateur n'ayant pas formé les candidats et deux professionnels de l'extension et du rehaussement en activité, justifiant d'au moins 2 ans d'expérience, externes au certificateur. Les modalités de notation et de délivrance sont celles du certificateur. L'organisme remet un certificat de réalisation et une attestation de fin de formation.",
  moyensPedagogiques:
    "Formation en présentiel, dans une salle de formation équipée et ventilée : un poste de pose par stagiaire, lits ou fauteuils de soin réglables, lampes loupes, tabourets réglables, chariots, têtes d'entraînement, hygromètre et thermomètre ; matériel et produits fournis : pinces droites et courbes, extensions de différentes courbures, longueurs et épaisseurs, colles, primer, patchs hydrogel, rubans adhésifs médicaux, dissolvants, kits de rehaussement de cils et lotions dédiées aux sourcils, pads, produits de nettoyage et de désinfection, consommables à usage unique. Pratique sur modèles vivants volontaires (fiche cliente et consentement), sous la supervision du formateur. Méthodes actives : démonstrations commentées, ateliers sur tête d'entraînement puis sur modèle, mises en situation tirées du fil rouge de Samia et de l'espace regard « Studio Iris » (personnage et lieu fictifs), retours individualisés, photos avant et après avec l'accord des modèles. Supports remis : support de cours en 7 chapitres, fiches techniques, modèle de fiche cliente, mappings, check-list du plateau technique, fiches conseils. Ressources officielles : fiche France Compétences RS7814, règlement (CE) n° 1223/2009, ANSM, CNIL, Légifrance.",
  publicVise:
    "Professionnels de la beauté ayant un projet professionnel solide en lien avec le référentiel, ou exerçant dans l'esthétique et la beauté : esthéticiens praticiens, coiffeurs, conseillers beauté, formateurs en esthétisme, professionnels d'institut, visagistes, maquilleurs. Accessibilité : formation ouverte aux personnes en situation de handicap ; le référent handicap de l'organisme (le dirigeant) étudie avec chaque stagiaire, au cas par cas, les adaptations utiles (poste de pose, rythme, supports) et l'information sur les aménagements d'épreuves à demander au certificateur.",
  delaiAcces:
    "Inscription sous réserve de places disponibles (4 stagiaires au plus), de l'entretien préalable et de la signature de la convention ou du contrat de formation. En financement CPF, un délai légal minimum de 11 jours ouvrés s'applique entre la validation du dossier et l'entrée en formation. La convocation (adresse, horaires, tenue et modèles à prévoir) est envoyée avant le premier jour.",
  dateDebut: "2025-06-02",
  dateFin: "2025-06-10",
  lieu: "3 place du Général Leclerc, 93380 Pierrefitte-sur-Seine",
  nombreParticipants: "4",
  formateur: "EL MAHDALI Moustafa",
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Accueillir la cliente, recueillir ses attentes, son mode de vie et ses loisirs, y compris en situation de handicap.",
  "Analyser la morphologie des yeux, la typologie du regard et la qualité des cils et des sourcils.",
  "Repérer les antécédents médicaux et les contre-indications, savoir refuser ou orienter vers un médecin.",
  "Tenir une fiche cliente numérique conforme au RGPD, notamment pour les données de santé.",
  "Présenter la solution retenue avec un book photo, une application de simulation ou des supports visuels, et la faire valider.",
  "Préparer un plateau technique conforme, hygiénique, ergonomique et écoresponsable ; maîtriser les risques liés aux colles.",
  "Réaliser une extension de cils cil à cil et en volume russe : isolation, juste dose de colle, choix de la courbure, de la longueur et de l'épaisseur.",
  "Effectuer une dépose d'extensions sans agresser les cils naturels.",
  "Réaliser un rehaussement de cils et un rehaussement de sourcils au rendu symétrique, en respectant les temps de pose.",
  "Conseiller la cliente après la prestation par des informations accessibles ; se préparer aux trois épreuves de la certification.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins est conduite avant la formation (entretien préalable avec chaque candidat, vérification du parcours dans les métiers de la beauté ou d'une certification en esthétique ou en coiffure, et du projet professionnel) puis à l'ouverture du jour 1 : QCM de positionnement de 10 questions sur les notions clés des sept compétences (comparé au QCM de fin pour mesurer la progression), 10 questions ouvertes de positionnement et tour de table sur l'expérience de chacun (soins du regard déjà pratiqués, clientèle, projet d'installation).</p>
<ul>
  <li><strong>Diagnostic et conseil (C1, C2)</strong> : le diagnostic du regard et les contre-indications sont souvent abordés de façon intuitive ; la formation structure la fiche cliente, le mapping et la présentation de la prestation.</li>
  <li><strong>Gestes techniques (C3 à C6)</strong> : l'isolation, la juste dose de colle, le volume russe et la maîtrise des temps de pose du rehaussement demandent un entraînement progressif, d'abord sur tête d'entraînement puis sur modèle.</li>
  <li><strong>Sécurité et conseils (C3, C7)</strong> : les risques liés aux colles cyanoacrylates, la cosmétovigilance et la qualité des conseils après la prestation sont des points d'attention majeurs de la certification.</li>
</ul>
<p>Samia, esthéticienne indépendante qui ouvre l'espace regard « Studio Iris » à Saint-Denis, et ses clientes Claire, Mélanie, Aïcha et Julie (personnages et lieu fictifs) servent de point de départ à chaque mise en situation, avant la pratique sur modèle.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Progression du geste</strong> : chaque technique est d'abord démontrée, puis travaillée sur tête d'entraînement avant la pratique sur modèle ; le formateur ajuste le rythme selon l'aisance de chacun.</li>
  <li><strong>Petit groupe</strong> : 4 stagiaires au plus, un poste de pose chacun, corrections individuelles pendant la pose.</li>
  <li><strong>Préparation aux épreuves</strong> : présentation professionnelle à l'oral répétée, prestations chronométrées sur modèle, entraînement aux conseils après la prestation.</li>
  <li><strong>Accessibilité</strong> : référent handicap (le dirigeant) présenté au démarrage ; poste de pose et assise réglables, supports transmis à l'avance sur demande, adaptations étudiées au cas par cas ; information sur les aménagements d'épreuves à demander au certificateur.</li>
</ul>`;

// ---------------------------------------------------------------------------
// Mises en situation pratiques (10), corrigées
// ---------------------------------------------------------------------------
/** 10 mises en situation (C1 à C7) sur le fil rouge de Samia et de ses clientes (fictives), corrigés formateur. */
export const CIL45_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — C1 : diagnostic du regard et fiche cliente de Claire",
    consigne:
      "Claire, 46 ans, cliente du « Studio Iris » de Samia (personnages et lieu fictifs), souhaite « ouvrir son regard ». Elle a les yeux légèrement tombants, des cils fins, clairsemés et assez courts, porte des lunettes, nage deux fois par semaine et se maquille peu. 1. Listez les informations à recueillir pendant l'accueil (attentes, mode de vie, loisirs, situation de handicap éventuelle). 2. Décrivez la morphologie de ses yeux et la qualité de ses cils, et ce que vous en déduisez pour la prestation. 3. Citez les questions à poser sur ses antécédents médicaux et les contre-indications. 4. Concluez sur la faisabilité, la sécurité et la qualité du rendu possible.",
    reponseAttendue:
      "Accueil : présentation, écoute des attentes (effet souhaité, naturel ou plus intense), mode de vie et loisirs (piscine, sport, port de lunettes, maquillage, temps disponible pour l'entretien), budget, question ouverte sur un éventuel besoin d'adaptation (installation, communication), sans présumer d'aucune situation.\nMorphologie : yeux tombants, regard qui s'affaisse au coin externe ; cils fins et clairsemés, cycle du cil à prendre en compte. Conséquences : extensions légères (épaisseur fine), courbure relevée au coin externe, longueurs modérées, effet qui remonte l'extérieur de l'œil sans l'alourdir ; un rehaussement de cils est une alternative si Claire préfère un entretien minimal.\nAntécédents et contre-indications : infection ou inflammation oculaire en cours, allergie connue aux colles ou aux cosmétiques, chirurgie ou soin récent des yeux, traitement en cours pouvant fragiliser les cils, chute de cils, port de lentilles, sensibilité oculaire ; en cas de doute ou de contre-indication, pas de prestation et orientation vers un médecin.\nConclusion : prestation faisable en sécurité si aucune contre-indication, en adaptant le poids des extensions à des cils fins ; la piscine fréquente impose des conseils d'entretien précis ; fiche cliente complétée et signée.",
    points: 20,
  },
  {
    titre: "Exercice 2 — C1 : contre-indications, lentilles de contact et fiche cliente numérique conforme au RGPD",
    consigne:
      "Mélanie, 29 ans (personnage fictif), porte des lentilles de contact et dit avoir « les yeux sensibles, qui piquent parfois ». Elle souhaite une extension de cils pour son mariage. Samia utilise une application de fiches clientes sur sa tablette. 1. Que faites-vous des lentilles avant la prestation ? 2. Quelles questions posez-vous sur la sensibilité de ses yeux et dans quels cas refusez-vous ou orientez-vous vers un médecin ? 3. Quelles données notez-vous dans la fiche cliente numérique et comment respecter le RGPD pour ces données de santé ? 4. Quelle précaution proposez-vous avant la prestation définitive ?",
    reponseAttendue:
      "Lentilles : la cliente les retire avant la prestation et ne les remet qu'après la fin de la pose, une fois les vapeurs de colle dissipées ; prévoir un étui et du produit d'entretien.\nQuestions : yeux rouges, larmoyants ou irrités en ce moment, allergie connue, réaction lors d'une précédente prestation, traitement ophtalmologique, infection récente ; en cas d'irritation, d'infection ou d'inflammation en cours ou de doute, pas de prestation et orientation vers un médecin ; pas de diagnostic posé par la professionnelle.\nFiche cliente : identité et coordonnées, attentes, données strictement utiles (contre-indications, allergies, port de lentilles), produits utilisés et numéros de lot, date et type de prestation, photos avec accord ; RGPD : information de la cliente et consentement explicite pour les données de santé, minimisation, accès protégé à la tablette, durée de conservation définie, droit d'accès et de suppression.\nPrécaution : test de tolérance préalable selon les recommandations du fabricant, colle adaptée aux yeux sensibles, pose yeux bien fermés, ventilation et éloignement des vapeurs ; rendez-vous d'essai à distance du mariage pour vérifier la tolérance.",
    points: 20,
  },
  {
    titre: "Exercice 3 — C2 : présenter la solution technique et faire valider le résultat attendu",
    consigne:
      "Après le diagnostic, Claire hésite entre un effet « naturel » et un effet « plus de volume » et ne sait pas si elle préfère une extension ou un rehaussement. 1. Présentez les deux prestations possibles, leurs avantages, leurs limites et leur entretien. 2. Proposez un mapping adapté à ses yeux tombants et expliquez-le avec un book photo ou une application de simulation. 3. Détaillez les étapes de la prestation retenue, sa durée indicative et son prix affiché. 4. Comment vous assurez-vous que Claire valide le résultat attendu ?",
    reponseAttendue:
      "Extension : effet de longueur et de densité, choix précis de la courbure et du volume ; entretien régulier et retouches, précautions à la piscine. Rehaussement : courbe et redresse les cils naturels sans ajout, entretien minimal, effet limité à la longueur naturelle des cils. Pour des cils fins et courts, l'extension apporte plus de densité, le rehaussement reste plus naturel.\nMapping : longueurs progressives, plus longues vers le coin externe, avec une courbure plus relevée à l'extérieur pour remonter le regard (effet œil de chat léger), sans allonger vers le bas ; présentation sur photos avant et après de regards proches ou sur une application de simulation, en précisant que le rendu final dépend de ses cils naturels.\nÉtapes : installation, nettoyage et brossage, patchs, isolation, pose selon le mapping, séchage, contrôle et brossage final, conseils ; durée indicative annoncée, prix affiché et remis avant la prestation, retouches expliquées.\nValidation : reformulation de l'effet choisi, mapping dessiné sur le patch ou sur la fiche et montré au miroir, accord de la cliente noté sur la fiche cliente avant de commencer.",
    points: 20,
  },
  {
    titre: "Exercice 4 — C3 : préparer le plateau technique conforme, sûr et écoresponsable",
    consigne:
      "Samia prépare son poste pour la pose de Claire. Il fait chaud et humide dans le studio. 1. Listez le matériel et les produits nécessaires, dans l'ordre chronologique de la prestation. 2. Indiquez les vérifications de conformité à faire sur les produits et les outils. 3. Décrivez le protocole d'hygiène avant, pendant et après la prestation. 4. Quels risques présente la colle cyanoacrylate et comment les prévenir, compte tenu de la température et de l'hygrométrie ? 5. Proposez trois gestes écoresponsables.",
    reponseAttendue:
      "Matériel dans l'ordre : produit nettoyant et brosse, patchs, ruban adhésif médical, pinces d'isolation et de pose désinfectées, extensions classées par courbure et longueur, palette ou pierre à colle, colle, primer si prévu, brossettes, ventilateur ou soufflette, miroir, poubelle à pédale ; disposition ergonomique du côté de la main qui travaille.\nConformité : étiquetage des produits cosmétiques (liste des ingrédients, numéro de lot, personne responsable, durée d'utilisation après ouverture), date de péremption et date d'ouverture notées sur le flacon, marquage CE des appareils concernés, fiche de données de sécurité de la colle disponible.\nHygiène : lavage des mains, surfaces nettoyées et désinfectées, linge propre ou protection à usage unique sur le lit, outils nettoyés puis désinfectés entre chaque cliente, consommables jetés après usage, cheveux attachés.\nColle : vapeurs irritantes pour les yeux et les voies respiratoires, risque d'allergie ; prévention : pièce ventilée, petite goutte renouvelée régulièrement, flacon refermé, cliente yeux fermés, conservation selon le fabricant ; la température et l'hygrométrie modifient la vitesse de séchage : contrôler l'hygromètre et adapter la colle ou les conditions de la pièce.\nÉcoresponsabilité : brossettes et consommables utilisés avec mesure, produits rechargeables ou à emballage réduit quand c'est possible, juste dose de colle et de dissolvant, tri des déchets.",
    points: 20,
  },
  {
    titre: "Exercice 5 — C4 : réaliser la pose cil à cil de Claire",
    consigne:
      "Claire a validé un effet naturel qui ouvre le regard. Ses cils naturels sont fins. 1. Décrivez la phase préparatoire, de l'installation de la cliente à la pose des patchs. 2. Expliquez comment isoler un cil en gardant la paupière inférieure fixe. 3. Indiquez la chronologie de pose et la juste dose de colle. 4. Justifiez le choix de la courbure, de la longueur, de l'épaisseur et du nombre d'extensions. 5. Comment contrôlez-vous la qualité du rendu à la fin ?",
    reponseAttendue:
      "Phase préparatoire : cliente installée confortablement, tête maintenue, démaquillage et nettoyage des cils avec un produit adapté, brossage, séchage, patchs posés sous les cils inférieurs sans toucher l'œil, ruban si besoin pour dégager la paupière, yeux fermés pendant toute la pose.\nIsolation : la pince d'isolation écarte le cil naturel de ses voisins, la paupière inférieure reste fixe grâce au patch, l'extension est posée sur un seul cil, à environ un millimètre de la paupière, sans jamais toucher la peau.\nChronologie et colle : pose répartie sur l'œil (coins, milieu, puis remplissage) pour éviter de coller les cils entre eux et laisser sécher ; tremper seulement la base de l'extension dans une petite goutte renouvelée, sans surplus.\nChoix : courbure relevée au coin externe, longueurs progressives selon le mapping, épaisseur fine adaptée à des cils fins, longueur proportionnée au cil naturel ; une extension par cil sain et mature, aucun cil trop court ou trop fragile chargé.\nContrôle : aucun cil collé à un autre, symétrie des deux yeux, ligne régulière, brossage, retrait délicat des patchs, miroir et validation avec la cliente, fiche cliente mise à jour (extensions et colle utilisées).",
    points: 20,
  },
  {
    titre: "Exercice 6 — C4 : volume russe adapté aux yeux sensibles de Mélanie",
    consigne:
      "Pour son mariage, Mélanie souhaite plus de densité. Ses cils naturels sont de bonne qualité ; ses yeux sont sensibles et elle a retiré ses lentilles. 1. Expliquez le principe du volume russe et la confection d'un bouquet. 2. Comment choisissez-vous l'épaisseur et le nombre d'extensions par bouquet pour ne pas surcharger le cil naturel ? 3. Quelles précautions prenez-vous pour ses yeux sensibles ? 4. Comment faites-vous un usage raisonné des matières ?",
    reponseAttendue:
      "Volume russe : plusieurs extensions très fines assemblées en éventail, posées sur un seul cil naturel ; bouquet confectionné à la pince, base fine et régulière, éventail équilibré.\nChoix : plus l'extension est fine, plus le nombre d'extensions par bouquet peut augmenter ; le poids total doit rester supportable par le cil naturel, selon sa force et sa longueur ; jamais de bouquet sur un cil fin ou en début de pousse.\nYeux sensibles : patchs et produits bien tolérés, pose yeux bien fermés, colle adaptée aux yeux sensibles, goutte renouvelée sans excès, ventilation douce pour éloigner les vapeurs, pauses si l'œil larmoie ; arrêt de la prestation en cas de réaction et orientation vers un médecin si elle persiste ; lentilles remises seulement après la fin de la prestation.\nUsage raisonné : extensions prélevées au fur et à mesure, petite quantité de colle, pinces réutilisables désinfectées, consommables à usage unique limités au nécessaire.",
    points: 20,
  },
  {
    titre: "Exercice 7 — C5 : dépose des extensions de Julie et communication adaptée",
    consigne:
      "Julie, malentendante (personnage fictif), arrive avec des extensions posées dans un autre institut, en partie décollées. Elle souhaite une dépose avant un futur rehaussement. Elle lit sur les lèvres et demande que la communication soit adaptée. 1. Comment adaptez-vous la communication avant et pendant la prestation, yeux fermés ? 2. Comment identifiez-vous le type de pose et la colle utilisée ? 3. Décrivez la protection de la zone oculaire et la technique de dépose. 4. Que vérifiez-vous et que notez-vous à la fin ?",
    reponseAttendue:
      "Communication : face à face, bien éclairée, sans masque si possible, phrases courtes, consignes écrites ou montrées sur la tablette avant de commencer ; signaux convenus à l'avance pendant que les yeux sont fermés (toucher léger sur l'épaule pour prévenir, main levée pour demander une pause).\nIdentification : observation du type de pose (cil à cil ou volume), de l'état des cils naturels et de la colle (résidus, tenue) ; questions à la cliente sur la date de la pose ; la fiche de l'autre institut n'étant pas disponible, choix d'un dissolvant compatible avec les colles cyanoacrylates.\nProtection et technique : patchs sur la paupière inférieure, yeux fermés, dissolvant en gel ou en crème appliqué uniquement sur la base des extensions avec une microbrosse, sans couler vers l'œil, temps de pose respecté, extensions glissées doucement sans tirer ; aucun cil naturel arraché.\nFin : nettoyage des résidus de dissolvant, vérification de l'état des cils naturels, conseils de repos des cils avant un rehaussement si nécessaire, fiche cliente mise à jour ; usage raisonné du dissolvant.",
    points: 20,
  },
  {
    titre: "Exercice 8 — C6 : rehaussement de cils de Julie",
    consigne:
      "Quelques semaines après la dépose, Julie revient pour un rehaussement de cils (lash lift). Ses cils naturels sont droits et de longueur moyenne. 1. Décrivez la phase préparatoire. 2. Comment choisissez-vous la taille des pads et positionnez-vous les cils ? 3. Expliquez l'application des lotions et le respect des temps d'application et de fixation. 4. Comment obtenez-vous un rendu identique sur les deux yeux ?",
    reponseAttendue:
      "Phase préparatoire : vérification des contre-indications et du délai depuis la dépose, consignes rappelées par écrit à Julie, nettoyage et dégraissage des cils, patchs sous les cils inférieurs.\nPads et positionnement : taille de pad choisie selon la longueur des cils et l'effet souhaité, pad posé près de la ligne de cils, cils brossés et relevés un à un sur le pad, sans croisement.\nLotions : première lotion pour assouplir, puis lotion de fixation, appliquées uniquement sur la zone prévue sans toucher la racine de trop près ni l'œil, temps d'application et de fixation respectés selon la notice du fabricant et la nature des cils ; retrait avec soin, nettoyage, soin nourrissant si prévu.\nSymétrie : mêmes pads et même placement des deux côtés, temps de pose suivis avec un minuteur pour chaque œil, contrôle visuel comparé à la fin ; rendu harmonieux validé au miroir avec Julie, fiche cliente complétée.",
    points: 20,
  },
  {
    titre: "Exercice 9 — C6 : rehaussement de sourcils d'Aïcha (browlift)",
    consigne:
      "Aïcha, 34 ans (personnage fictif), a des sourcils épais et indisciplinés qui retombent. Elle souhaite un effet « sourcils brossés vers le haut ». 1. Quelles vérifications faites-vous avant la prestation ? 2. Quels produits utilisez-vous pour les sourcils, et pourquoi ? 3. Décrivez le nettoyage, le brossage et le positionnement des poils. 4. Comment garantissez-vous un rendu harmonieux et identique sur les deux sourcils ?",
    reponseAttendue:
      "Vérifications : contre-indications (irritation, lésion, soin ou traitement récent de la zone, allergie connue), test de tolérance selon les recommandations du fabricant, attentes et forme souhaitée validées avec Aïcha.\nProduits : uniquement des lotions dédiées au rehaussement des sourcils, jamais les lotions prévues pour les cils, car la peau et le poil des sourcils n'ont pas les mêmes besoins ; respect de la notice et des temps de pose.\nGestes : nettoyage et dégraissage de la zone, protection de la peau si prévu, brossage des poils vers le haut et dans la direction choisie, positionnement régulier avant application de la lotion, puis de la fixation, temps respectés, retrait et soin.\nHarmonie : même direction et même temps de pose des deux côtés, contrôle face au miroir et de profil, finition (épilation éventuelle des poils hors ligne avec l'accord de la cliente), validation par Aïcha et fiche cliente mise à jour.",
    points: 20,
  },
  {
    titre: "Exercice 10 — C7 : conseils après la prestation, accessibles et inclusifs",
    consigne:
      "Samia veut remettre des conseils clairs à Claire (extension de cils, nage deux fois par semaine), à Aïcha (rehaussement de sourcils) et à Julie (malentendante, rehaussement de cils). 1. Rédigez les conseils d'entretien des extensions pour Claire. 2. Listez les mauvaises pratiques à éviter après un rehaussement. 3. Proposez un support de conseils accessible et inclusif. 4. Que conseillez-vous à une cliente qui constate une irritation après la prestation ?",
    reponseAttendue:
      "Extensions : ne pas mouiller les cils pendant le délai indiqué après la pose, éviter vapeur et sauna au début, brosser les cils chaque jour avec une brossette propre, nettoyer avec un produit sans huile adapté, sécher sans frotter, pas de mascara waterproof ni de démaquillant huileux sur les extensions, ne pas arracher les extensions, retouche selon le rythme de pousse ; après la piscine, rincer à l'eau claire et sécher en tamponnant.\nRehaussement : ne pas mouiller ni maquiller la zone pendant le délai indiqué, ne pas frotter, éviter vapeur et sauna au début, pas de recourbe-cils, soin nourrissant ensuite.\nSupport accessible : fiche en langage clair, phrases courtes, gros caractères et bon contraste, pictogrammes, version numérique lisible par un lecteur d'écran ; conseils écrits remis à Julie en plus de l'oral, face à face ; possibilité de reposer ses questions par message.\nIrritation : rincer à l'eau claire, ne pas frotter, contacter le studio ; si la gêne persiste ou s'aggrave, consulter un médecin ; la professionnelle note l'incident et, en cas d'effet indésirable grave, le déclare dans le cadre de la cosmétovigilance.",
    points: 20,
  },
];

// ---------------------------------------------------------------------------
// QCM (10 questions chacun), un par compétence
// Format lu par le générateur d'exercices : « 1) … A) …   B) … » + « 1-B  2-C … ».
// Aucune parenthèse fermante après A, B, C ou D dans les énoncés et les options (le parseur s'en servirait).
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
  ["Pendant l'accueil, la première étape avec une nouvelle cliente est :", ["Commencer la pose sans attendre", "Écouter ses attentes et recueillir son mode de vie et ses loisirs", "Lui proposer la prestation la plus chère", "Lui demander de remplir seule la fiche"], 1],
  ["Une cliente a les yeux rouges et irrités le jour du rendez-vous. La professionnelle :", ["Reporte la prestation et l'oriente vers un médecin si la gêne persiste", "Pose les extensions plus vite", "Utilise davantage de colle", "Pose seulement un œil"], 0],
  ["Pour des yeux tombants, l'effet le plus adapté cherche plutôt à :", ["Allonger les cils vers le bas", "Charger fortement le coin interne", "Remonter le coin externe sans alourdir le regard", "Utiliser les extensions les plus épaisses"], 2],
  ["Le port de lentilles de contact implique :", ["De garder les lentilles pendant la pose", "De refuser toujours la prestation", "De poser uniquement des extensions courtes", "De retirer les lentilles avant la prestation et de les remettre après"], 3],
  ["Une donnée sur une allergie notée dans la fiche cliente est :", ["Une donnée de santé, protégée par le RGPD", "Une donnée publique", "Une donnée commerciale à partager", "Une donnée sans importance"], 0],
  ["Pour enregistrer des données de santé dans la fiche cliente numérique, il faut notamment :", ["Les publier sur les réseaux sociaux", "Informer la cliente et recueillir son consentement explicite", "Les conserver sans limite de durée", "Les transmettre aux autres instituts"], 1],
  ["Un cil naturel très fin et court :", ["Supporte une extension épaisse", "Doit recevoir le bouquet le plus fourni", "Ne doit pas être surchargé", "N'a aucune importance pour le choix"], 2],
  ["Face à une cliente en fauteuil roulant, la professionnelle :", ["Annule le rendez-vous", "S'adresse uniquement à son accompagnant", "Refuse toute adaptation", "Lui demande quelle installation lui convient et adapte le poste"], 3],
  ["En cas de doute sur une contre-indication médicale, la professionnelle :", ["Ne réalise pas la prestation et conseille de consulter un médecin", "Pose un diagnostic médical", "Réalise la prestation à moitié", "Demande l'avis d'une autre cliente"], 0],
  ["Vrai ou faux : la piscine et le sport fréquents sont des informations utiles pour choisir la prestation et les conseils.", VF, 0],
];

const QCM_C2: Q[] = [
  ["Le mapping sert à :", ["Facturer la prestation", "Planifier les longueurs et les courbures sur chaque zone de l'œil", "Choisir la couleur du vernis", "Remplacer la fiche cliente"], 1],
  ["Un book photo permet surtout :", ["De montrer des rendus concrets pour aider la cliente à choisir", "De promettre un résultat identique pour toutes", "D'éviter de parler des étapes", "De remplacer le diagnostic"], 0],
  ["Une application de simulation doit être présentée comme :", ["Un résultat garanti", "Un document contractuel", "Une aide visuelle, le rendu final dépendant des cils naturels", "Une obligation légale"], 2],
  ["Pour un effet naturel, la professionnelle privilégie :", ["Les extensions les plus longues", "Le volume le plus fourni", "Une seule longueur sur tout l'œil", "Des longueurs proches de celles des cils naturels"], 3],
  ["Avant de commencer, la cliente doit avoir validé :", ["L'effet attendu, les étapes, la durée et le prix", "Seulement la couleur des patchs", "Le nom de la marque de colle", "Rien, elle découvre le résultat"], 0],
  ["Le rehaussement de cils, comparé à l'extension :", ["Ajoute des cils artificiels", "Courbe les cils naturels sans ajout et demande peu d'entretien", "Dure toute la vie", "Ne demande aucun diagnostic"], 1],
  ["Le prix de la prestation doit être :", ["Annoncé après la prestation", "Différent selon l'humeur", "Affiché et communiqué avant la prestation", "Caché sur la fiche"], 2],
  ["L'effet « œil de chat » consiste à :", ["Placer les plus longues extensions au centre", "Poser uniquement sur la paupière inférieure", "Utiliser une seule longueur", "Allonger progressivement vers le coin externe"], 3],
  ["Si la cliente demande un effet impossible avec ses cils naturels, la professionnelle :", ["Explique les limites et propose une solution sûre et réaliste", "Réalise quand même l'effet demandé", "Refuse sans explication", "Surcharge les cils pour s'en approcher"], 0],
  ["Vrai ou faux : dessiner le mapping sur le patch aide la cliente à visualiser le résultat avant la pose.", VF, 0],
];

const QCM_C3: Q[] = [
  ["Sur l'étiquette d'un produit cosmétique, on doit notamment trouver :", ["Le prénom du vendeur", "La liste des ingrédients et le numéro de lot", "Le prix de revente conseillé", "Le nom de la cliente"], 1],
  ["Le pictogramme du pot ouvert indique :", ["La durée d'utilisation après ouverture", "Le prix du produit", "Le pays de fabrication", "La température de la pièce"], 0],
  ["Les vapeurs de colle cyanoacrylate peuvent :", ["Améliorer la vue", "Être sans aucun effet", "Irriter les yeux et les voies respiratoires", "Remplacer le primer"], 2],
  ["Pour limiter l'exposition aux vapeurs de colle, on :", ["Ferme toutes les fenêtres", "Pose une grosse goutte pour la journée", "Laisse le flacon ouvert", "Ventile la pièce et utilise une petite goutte renouvelée"], 3],
  ["L'hygrométrie et la température de la pièce influencent :", ["La vitesse de séchage de la colle", "La couleur des extensions", "Le prix de la prestation", "La longueur des cils naturels"], 0],
  ["Entre deux clientes, les pinces doivent être :", ["Simplement essuyées", "Nettoyées puis désinfectées", "Rangées sans traitement", "Prêtées à une collègue"], 1],
  ["La disposition ergonomique du plateau consiste à :", ["Ranger le matériel au hasard", "Mettre la colle hors de portée", "Placer le matériel dans l'ordre chronologique de la prestation", "Tout poser sur le visage de la cliente"], 2],
  ["Un produit dont la date de péremption est dépassée :", ["Peut être utilisé s'il sent bon", "Se mélange avec un produit neuf", "Se dilue avec de l'eau", "Ne doit pas être utilisé"], 3],
  ["La fiche de données de sécurité de la colle informe sur :", ["Les dangers, la manipulation et le stockage du produit", "Le prix de vente", "Les horaires d'ouverture", "Les tendances de la saison"], 0],
  ["Vrai ou faux : utiliser les consommables avec mesure et trier les déchets fait partie d'une démarche écoresponsable.", VF, 0],
];

const QCM_C4: Q[] = [
  ["L'isolation d'un cil consiste à :", ["Coller plusieurs cils ensemble", "Séparer un seul cil naturel de ses voisins pour y poser l'extension", "Couper le cil naturel", "Brosser les sourcils"], 1],
  ["L'extension se pose :", ["À environ un millimètre de la paupière, sans toucher la peau", "Directement sur la peau", "Sur plusieurs cils à la fois", "Sur la paupière inférieure"], 0],
  ["La juste dose de colle, c'est :", ["Tremper toute l'extension", "Une goutte pour toute la journée", "Seulement la base de l'extension, sans surplus", "Ajouter de la colle sur la paupière"], 2],
  ["Pendant toute la pose, la cliente :", ["Garde les yeux ouverts", "Regarde vers le haut", "Porte ses lentilles", "Garde les yeux fermés"], 3],
  ["La technique du volume russe consiste à :", ["Poser un bouquet de plusieurs extensions très fines sur un seul cil naturel", "Poser une extension épaisse sur chaque cil", "Coller une bande de faux cils", "Teinter les cils"], 0],
  ["Plus les extensions d'un bouquet sont fines :", ["Moins on peut en mettre", "Plus on peut en assembler sans surcharger le cil", "Plus le bouquet est lourd", "Plus il faut de colle"], 1],
  ["Pourquoi répartir la pose sur l'ensemble de l'œil plutôt que de poser cil après cil dans l'ordre ?", ["Pour aller plus vite à la caisse", "Pour utiliser plus de colle", "Pour laisser sécher et éviter de coller les cils entre eux", "Ce n'est jamais utile"], 2],
  ["Le patch posé sous les cils inférieurs sert à :", ["Teinter la peau", "Coller les cils du bas", "Remplacer la colle", "Protéger et maintenir la paupière inférieure fixe"], 3],
  ["À la fin de la pose, la professionnelle vérifie d'abord :", ["Qu'aucun cil n'est collé à un autre et que les deux yeux sont symétriques", "Le prix du flacon de colle", "La couleur des patchs", "L'heure du prochain rendez-vous seulement"], 0],
  ["Vrai ou faux : une extension trop lourde pour le cil naturel peut l'abîmer et provoquer sa chute prématurée.", VF, 0],
];

const QCM_C5: Q[] = [
  ["Avant une dépose, la professionnelle identifie :", ["Le parfum de la cliente", "Le type de pose et la colle utilisée", "La couleur des yeux", "La marque de mascara"], 1],
  ["Le dissolvant s'applique :", ["Sur la base des extensions, sans couler vers l'œil", "Directement dans l'œil", "Sur toute la paupière", "Sur les sourcils"], 0],
  ["Pendant la dépose, la cliente :", ["Garde les yeux ouverts", "Peut remettre ses lentilles", "Garde les yeux fermés, paupière inférieure protégée", "Se lève pour se regarder"], 2],
  ["Une extension qui résiste encore après le temps de pose du dissolvant :", ["Est arrachée", "Est coupée au ras de la paupière", "Est laissée définitivement", "Reçoit à nouveau du dissolvant, sans tirer"], 3],
  ["Un dissolvant en gel ou en crème est souvent préféré car :", ["Il coule moins et se contrôle mieux près de l'œil", "Il colore les cils", "Il ne demande aucune protection", "Il remplace le nettoyage"], 0],
  ["Après la dépose, la professionnelle :", ["Laisse les résidus de dissolvant", "Nettoie les cils et vérifie l'état des cils naturels", "Pose immédiatement une nouvelle colle sans nettoyage", "Frotte les paupières"], 1],
  ["Une dépose bien réalisée :", ["Arrache quelques cils naturels", "Dure le moins de temps possible quoi qu'il arrive", "Retire les extensions sans agresser les cils naturels", "Se fait sans patch"], 2],
  ["L'usage raisonné du dissolvant consiste à :", ["Vider le flacon", "En mettre sur tout le visage", "Le mélanger avec la colle", "N'en appliquer que la quantité nécessaire, au bon endroit"], 3],
  ["Si la cliente ressent une brûlure pendant la dépose, la professionnelle :", ["Arrête, rince à l'eau claire et l'oriente vers un médecin si la gêne persiste", "Continue plus vite", "Ajoute du dissolvant", "Demande d'ouvrir les yeux"], 0],
  ["Vrai ou faux : une pose réalisée dans un autre institut peut être déposée après observation et choix d'un dissolvant adapté.", VF, 0],
];

const QCM_C6: Q[] = [
  ["Le rehaussement de cils, ou lash lift, consiste à :", ["Ajouter des extensions", "Courber et relever les cils naturels à l'aide de pads et de lotions", "Teinter seulement les sourcils", "Couper les cils"], 1],
  ["La taille du pad se choisit selon :", ["La longueur des cils et l'effet souhaité", "La couleur des yeux", "Le prix de la prestation", "L'âge de la cliente"], 0],
  ["Pour les sourcils, la professionnelle utilise :", ["Les lotions des cils", "N'importe quel produit capillaire", "Uniquement des lotions dédiées aux sourcils", "Du dissolvant"], 2],
  ["Le temps d'application des lotions dépend :", ["De l'humeur de la professionnelle", "Du temps restant avant la pause", "D'un temps unique pour tout le monde", "De la notice du fabricant et de la nature des poils"], 3],
  ["Avant d'appliquer la lotion, les cils sont :", ["Nettoyés, brossés et positionnés un à un sur le pad", "Mouillés à l'eau chaude", "Recourbés au fer", "Laissés maquillés"], 0],
  ["La deuxième lotion d'un rehaussement sert à :", ["Démaquiller", "Fixer la nouvelle forme du poil", "Colorer la peau", "Retirer les pads"], 1],
  ["Pour un rendu identique sur les deux yeux, on veille à :", ["Changer de pad d'un œil à l'autre", "Laisser poser plus longtemps un seul côté", "Utiliser les mêmes pads, le même placement et les mêmes temps de pose", "Travailler sans minuteur"], 2],
  ["Le browlift vise à :", ["Épiler entièrement les sourcils", "Allonger les cils", "Poser des extensions sur les sourcils", "Discipliner et redresser les poils des sourcils"], 3],
  ["Un temps de pose trop long peut :", ["Fragiliser ou abîmer les poils", "Améliorer toujours le résultat", "Raccourcir la prestation", "Remplacer la fixation"], 0],
  ["Vrai ou faux : une lésion ou une irritation de la zone des sourcils est une contre-indication au rehaussement.", VF, 0],
];

const QCM_C7: Q[] = [
  ["Après une extension de cils, la cliente est invitée à :", ["Utiliser un démaquillant huileux", "Brosser ses cils chaque jour avec une brossette propre", "Arracher les extensions qui bougent", "Dormir avec ses lentilles"], 1],
  ["Pendant le délai indiqué après la pose, la cliente évite :", ["De mouiller les cils et la vapeur", "De se regarder dans un miroir", "De parler", "De marcher"], 0],
  ["Un mascara waterproof sur des extensions :", ["Est recommandé", "Prolonge la tenue", "Est déconseillé", "Remplace le brossage"], 2],
  ["Après un rehaussement de cils, la cliente évite au début :", ["De boire de l'eau", "De sortir", "D'utiliser une brossette", "De mouiller les cils et d'utiliser un recourbe-cils"], 3],
  ["Un support de conseils accessible est rédigé :", ["En langage clair, avec des phrases courtes et de gros caractères", "En petits caractères gris", "Avec des abréviations techniques", "Uniquement à l'oral"], 0],
  ["Pour une cliente malentendante, la professionnelle :", ["Parle plus fort en tournant la tête", "Remet les conseils par écrit et parle face à elle", "Supprime les conseils", "Passe par une autre cliente"], 1],
  ["La fréquence des retouches dépend surtout :", ["De la couleur des extensions", "Du prix de la pose", "Du cycle de pousse des cils naturels", "De la saison"], 2],
  ["Si une irritation persiste après la prestation, la professionnelle conseille :", ["D'attendre plusieurs semaines sans rien faire", "D'ajouter de la colle", "De frotter l'œil", "De consulter un médecin"], 3],
  ["Un effet indésirable grave lié à un produit cosmétique :", ["Relève de la cosmétovigilance et peut être déclaré à l'ANSM", "Ne concerne jamais l'esthéticienne", "Se règle en offrant une prestation", "Doit être caché"], 0],
  ["Vrai ou faux : des conseils clairs après la prestation contribuent à la tenue du résultat et à la sécurité de la cliente.", VF, 0],
];

export const CIL45_QCM_COMPETENCES: AIContentExercise[] = [
  qcmExercice("QCM C1 — Accompagner la cliente dans son souhait d'intensification du regard", QCM_C1),
  qcmExercice("QCM C2 — Présenter la solution technique retenue", QCM_C2),
  qcmExercice("QCM C3 — Préparer le plateau technique", QCM_C3),
  qcmExercice("QCM C4 — Réaliser la prestation d'extension de cils", QCM_C4),
  qcmExercice("QCM C5 — Effectuer la dépose d'extensions de cils", QCM_C5),
  qcmExercice("QCM C6 — Réaliser le rehaussement de cils et de sourcils", QCM_C6),
  qcmExercice("QCM C7 — Conseiller la cliente après la prestation", QCM_C7),
];

/**
 * Ordre volontaire : les 10 mises en situation d'abord (C1 à C7), alignées sur les 10 questions de
 * positionnement et sur les copies de `cils45hHumanized.ts` ; les 7 QCM ensuite.
 */
export const CIL45_EXERCICES_COMPLETS: AIContentExercise[] = [...CIL45_EXERCICES, ...CIL45_QCM_COMPETENCES];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Réaliser une extension de cils, un rehaussement de cils et de sourcils » (7 chapitres, un par compétence C1 à C7)</strong> : cours détaillé, tableaux, schémas commentés, exemples tirés du fil rouge de Samia et de l'espace regard « Studio Iris » (personnage et lieu fictifs), encadrés « À retenir », quiz et cas pratiques corrigés.</li>
  <li><strong>Fiches techniques</strong> : diagnostic du regard, mappings (naturel, œil de biche, œil de chat, poupée), tableau des courbures, longueurs et épaisseurs, protocole de pose cil à cil et volume russe, protocole de dépose, protocole de rehaussement de cils et de sourcils.</li>
  <li><strong>Modèles de documents</strong> : fiche cliente avec questionnaire de contre-indications et consentement, check-list du plateau technique, fiche de traçabilité des produits, fiches conseils après extension et après rehaussement en langage clair.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Salle de formation équipée</strong> : un poste de pose par stagiaire, lits ou fauteuils de soin réglables, lampes loupes, tabourets réglables, ventilation, hygromètre et thermomètre.</li>
  <li><strong>Matériel et produits</strong> présentés de façon neutre : pinces, extensions de différentes courbures, longueurs et épaisseurs, colles, primer, patchs, dissolvants, kits de rehaussement de cils, lotions dédiées aux sourcils, pads, produits d'hygiène et consommables.</li>
  <li><strong>Outils numériques</strong> : tablette avec application de fiches clientes, book photo numérique et application de simulation du regard, présentés comme aides visuelles.</li>
  <li><strong>Modèles</strong> : têtes d'entraînement, puis modèles vivants volontaires pour la pratique.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>France Compétences — fiche RS7814</strong> : <a href="https://www.francecompetences.fr/recherche/rs/7814/">https://www.francecompetences.fr/recherche/rs/7814/</a> — compétences attestées, modalités d'évaluation, certificateur.</li>
  <li><strong>EUR-Lex — règlement (CE) n° 1223/2009 relatif aux produits cosmétiques</strong> : <a href="https://eur-lex.europa.eu/eli/reg/2009/1223/oj">https://eur-lex.europa.eu/eli/reg/2009/1223/oj</a> — étiquetage, personne responsable, effets indésirables graves.</li>
  <li><strong>ANSM — cosmétovigilance</strong> : <a href="https://ansm.sante.fr/">https://ansm.sante.fr/</a> — déclaration des effets indésirables liés aux produits cosmétiques.</li>
  <li><strong>CNIL</strong> : <a href="https://www.cnil.fr/">https://www.cnil.fr/</a> — RGPD, données de santé, fichiers clients.</li>
  <li><strong>Légifrance</strong> : <a href="https://www.legifrance.gouv.fr/">https://www.legifrance.gouv.fr/</a> — loi n° 96-603 du 5 juillet 1996 (qualification professionnelle), code de la consommation (information sur les prix).</li>
  <li><strong>Entreprendre.service-public.fr</strong> : <a href="https://entreprendre.service-public.fr/">https://entreprendre.service-public.fr/</a> — activités d'esthétique, accessibilité des établissements recevant du public.</li>
</ul>`;

/**
 * Vidéos : uniquement des recherches YouTube (comme les autres presets beauté, par exemple la prothésie
 * ongulaire). Aucune vidéo précise imposée, aucun identifiant inventé.
 */
export const CIL45_VIDEOS = [
  { title: "Diagnostic du regard et mapping des extensions de cils", description: "Recherche YouTube : morphologie des yeux, choix des longueurs et des courbures.", url: "https://www.youtube.com/results?search_query=mapping+extension+de+cils+morphologie+yeux" },
  { title: "Isolation et pose cil à cil", description: "Recherche YouTube : isolation du cil naturel, juste dose de colle, pose à distance de la paupière.", url: "https://www.youtube.com/results?search_query=extension+de+cils+cil+%C3%A0+cil+isolation+tutoriel" },
  { title: "Confection des bouquets en volume russe", description: "Recherche YouTube : éventail régulier, base fine, poids adapté au cil naturel.", url: "https://www.youtube.com/results?search_query=volume+russe+bouquet+extension+de+cils+tutoriel" },
  { title: "Dépose d'extensions de cils en sécurité", description: "Recherche YouTube : protection de l'œil, dissolvant en gel ou en crème.", url: "https://www.youtube.com/results?search_query=d%C3%A9pose+extension+de+cils+dissolvant+tutoriel" },
  { title: "Rehaussement de cils étape par étape", description: "Recherche YouTube : choix du pad, positionnement des cils, temps de pose.", url: "https://www.youtube.com/results?search_query=rehaussement+de+cils+lash+lift+%C3%A9tapes" },
  { title: "Rehaussement de sourcils (browlift)", description: "Recherche YouTube : brossage, lotions dédiées aux sourcils, symétrie.", url: "https://www.youtube.com/results?search_query=rehaussement+de+sourcils+browlift+tutoriel" },
];

export const CIL45_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: CIL45_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: CIL45_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement de début (10 questions, corrigé expliqué) et QCM de fin (10 questions)
// ---------------------------------------------------------------------------
export const CIL45_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Avant toute prestation sur le regard, la professionnelle doit d'abord :", options: ["Choisir les extensions les plus longues", "Recueillir les attentes de la cliente et vérifier les contre-indications", "Annoncer le prix après la pose", "Commencer par la dépose"], correctIndex: 1 },
  { question: "Une infection oculaire en cours est :", options: ["Une contre-indication : pas de prestation, orientation vers un médecin", "Sans importance pour une extension", "Une indication de volume russe", "Un motif pour utiliser plus de colle"], correctIndex: 0 },
  { question: "Le mapping des extensions de cils sert à :", options: ["Calculer le prix", "Teinter les cils", "Planifier les longueurs et les courbures selon l'œil", "Remplacer le diagnostic"], correctIndex: 2 },
  { question: "Les colles utilisées pour les extensions de cils sont en général à base de :", options: ["Silicone", "Cire d'abeille", "Eau", "Cyanoacrylate"], correctIndex: 3 },
  { question: "Pendant la pose d'extensions, l'extension est collée :", options: ["Sur un seul cil naturel, sans toucher la peau", "Sur la paupière", "Sur plusieurs cils à la fois", "Sur le sourcil"], correctIndex: 0 },
  { question: "La technique du volume russe consiste à poser :", options: ["Une bande de faux cils", "Un bouquet de plusieurs extensions très fines sur un seul cil", "Une teinture sur les cils", "Une extension épaisse sur chaque cil"], correctIndex: 1 },
  { question: "Pour déposer des extensions de cils, on utilise :", options: ["Une pince pour les arracher", "De l'eau chaude", "Un dissolvant adapté appliqué sur la base des extensions", "Un démaquillant huileux sur l'œil ouvert"], correctIndex: 2 },
  { question: "Le rehaussement de cils, ou lash lift :", options: ["Ajoute des cils artificiels", "Est définitif", "Se fait sans aucun produit", "Courbe et relève les cils naturels avec des pads et des lotions"], correctIndex: 3 },
  { question: "Pour un rehaussement de sourcils, la professionnelle utilise :", options: ["Uniquement des lotions dédiées aux sourcils", "Les lotions prévues pour les cils", "Du dissolvant à colle", "De la colle"], correctIndex: 0 },
  { question: "Après une extension de cils, il est conseillé à la cliente :", options: ["D'utiliser un mascara waterproof", "De brosser ses cils chaque jour et de ne pas les frotter", "D'arracher les extensions qui bougent", "De ne jamais revenir pour une retouche"], correctIndex: 1 },
];

/** Explications du corrigé du positionnement, dans l'ordre des questions. */
export const CIL45_QCM_DEBUT_EXPLICATIONS: string[] = [
  "L'accueil commence par l'écoute des attentes, du mode de vie et la vérification des antécédents et contre-indications : c'est la condition de la sécurité et de la qualité du rendu (chapitre 1).",
  "Infection, inflammation ou irritation oculaire en cours : la prestation n'est pas réalisée et la cliente est orientée vers un médecin ; la professionnelle ne pose pas de diagnostic médical (chapitre 1).",
  "Le mapping répartit les longueurs et les courbures sur chaque zone de l'œil pour obtenir l'effet validé avec la cliente (chapitre 2).",
  "Les colles pour extensions de cils sont à base de cyanoacrylate : leurs vapeurs sont irritantes, d'où la ventilation, la petite goutte renouvelée et les yeux fermés (chapitre 3).",
  "Chaque extension est posée sur un seul cil naturel isolé, à environ un millimètre de la paupière, sans toucher la peau (chapitre 4).",
  "Le volume russe assemble plusieurs extensions très fines en éventail sur un seul cil naturel, sans dépasser le poids qu'il peut supporter (chapitre 4).",
  "La dépose se fait yeux fermés, paupière inférieure protégée, avec un dissolvant adapté appliqué sur la base des extensions, sans tirer ni arracher (chapitre 5).",
  "Le rehaussement de cils courbe et relève les cils naturels à l'aide de pads et de lotions, avec des temps de pose à respecter ; il ne dure que le temps du cycle du cil (chapitre 6).",
  "Pour les sourcils, seules des lotions dédiées aux sourcils sont utilisées ; les lotions des cils ne sont pas adaptées (chapitre 6).",
  "Brossage quotidien, pas de frottement, pas de produit huileux ni de mascara waterproof sur les extensions, retouches régulières (chapitre 7).",
];

export const CIL45_QCM_FIN: AIQCMQuestion[] = [
  { question: "Une donnée sur une allergie notée dans la fiche cliente numérique :", options: ["Est une donnée de santé, à recueillir avec le consentement explicite de la cliente", "Peut être partagée librement", "Doit être conservée sans limite de durée", "N'a pas besoin d'être protégée"], correctIndex: 0 },
  { question: "Pour des yeux tombants, on cherche plutôt à :", options: ["Allonger vers le bas", "Charger le coin interne", "Remonter le coin externe sans alourdir le regard", "Poser les extensions les plus épaisses"], correctIndex: 2 },
  { question: "Une application de simulation du regard est présentée à la cliente comme :", options: ["Un résultat garanti", "Une aide visuelle, le rendu dépendant de ses cils naturels", "Un contrat", "Une obligation"], correctIndex: 1 },
  { question: "L'hygrométrie et la température de la pièce influencent surtout :", options: ["La couleur des extensions", "Le prix", "La longueur des cils", "La vitesse de séchage de la colle"], correctIndex: 3 },
  { question: "Le règlement européen qui encadre les produits cosmétiques est le :", options: ["Règlement (CE) n° 1223/2009", "Règlement sur les jouets", "Code de la route", "Règlement sur les dispositifs médicaux uniquement"], correctIndex: 0 },
  { question: "Plus les extensions d'un bouquet de volume russe sont fines :", options: ["Moins on peut en assembler", "Plus il faut de colle", "Plus on peut en assembler sans surcharger le cil naturel", "Plus le bouquet est lourd"], correctIndex: 2 },
  { question: "Pendant une dépose, le dissolvant :", options: ["S'applique dans l'œil", "S'applique sur la base des extensions, sans couler vers l'œil", "Remplace les patchs", "S'utilise yeux ouverts"], correctIndex: 1 },
  { question: "Pour un rehaussement identique sur les deux yeux, on veille à :", options: ["Changer de pad d'un côté", "Laisser poser plus longtemps un œil", "Travailler sans minuteur", "Utiliser les mêmes pads, le même placement et les mêmes temps de pose"], correctIndex: 3 },
  { question: "Un effet indésirable grave lié à un produit cosmétique relève :", options: ["De la cosmétovigilance, avec déclaration possible à l'ANSM", "Du seul choix de la cliente", "D'aucune démarche", "Du code de la route"], correctIndex: 0 },
  { question: "Quelles sont les trois épreuves de la certification RS7814 ?", options: ["Un QCM, un mémoire et un stage", "Une présentation professionnelle orale suivie d'un entretien, une épreuve pratique d'extension, de dépose et de rehaussement, et une mise en situation de conseils au client", "Un écrit de chimie, un oral d'anglais et un dossier", "Un test de dessin et deux entretiens"], correctIndex: 1 },
];

export const CIL45_EVAL_PACK: AIEvalPack = {
  qcmDebut: CIL45_QCM_DEBUT,
  qcmFin: CIL45_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin du jour 4) — la première semaine du « Studio Iris », cas fictif",
    contexte:
      "Samia vient d'ouvrir l'espace regard « Studio Iris » à Saint-Denis (personnage et lieu fictifs). Un jour de forte chaleur, la pièce, peu ventilée, est très humide. Elle reçoit une cliente pressée qui veut « le plus de volume possible » pour le soir même ; ses cils naturels sont fins et courts. Samia n'a pas fait remplir de fiche cliente et a laissé le flacon de colle ouvert sur le chariot. Sa colle a été ouverte il y a plusieurs semaines, sans date d'ouverture notée.",
    questions: [
      { question: "Quelles informations manquent avant de commencer, et comment les recueillir ?", reponseAttendue: "Fiche cliente : attentes, mode de vie, port de lentilles, antécédents, allergies, contre-indications, consentement ; recueil à l'oral puis sur la fiche numérique, avec information et consentement explicite pour les données de santé, conformément au RGPD ; refus ou orientation vers un médecin en cas de contre-indication.", points: 5 },
      { question: "Le volume demandé est-il réalisable sur ces cils ? Que proposez-vous à la cliente ?", reponseAttendue: "Non en l'état : des cils fins et courts ne supportent pas des bouquets fournis ni des extensions lourdes ; proposition d'un effet léger, extensions fines et longueurs proportionnées, ou d'un rehaussement ; explication avec le book photo ou la simulation, validation du résultat attendu, du temps et du prix.", points: 5 },
      { question: "Quels risques présente la situation du plateau technique, et que corrigez-vous ?", reponseAttendue: "Vapeurs de colle cyanoacrylate irritantes, flacon ouvert, pièce non ventilée, hygrométrie et température qui modifient le séchage, colle sans date d'ouverture : ventiler, refermer le flacon, petite goutte renouvelée, contrôle de l'hygromètre, colle dont la durée d'utilisation après ouverture est connue, fiche de données de sécurité disponible.", points: 5 },
      { question: "Comment organisez-vous la pose pour qu'elle soit sûre et de qualité malgré l'urgence ?", reponseAttendue: "Phase préparatoire complète (nettoyage, brossage, patchs, paupière inférieure fixe), isolation soignée, juste dose de colle, chronologie répartie sur l'œil, contrôle des cils collés et de la symétrie ; ne pas sacrifier la sécurité au temps : adapter la prestation au temps disponible et le dire à la cliente.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale interne (jour 6) — calquée sur les trois épreuves du certificateur, grille d'acquisition des compétences C1 à C7",
    exercices: [
      {
        titre: "Partie 1 — Épreuve 1 : présentation professionnelle à l'oral suivie d'un entretien (C1, C2)",
        consigne: "Présentez votre parcours, votre projet professionnel et la façon dont vous accompagnez une cliente, du diagnostic du regard à la validation de la prestation, puis répondez aux questions du formateur, qui joue le rôle du jury.",
        reponseAttendue: "Présentation claire et structurée ; diagnostic complet (attentes, mode de vie, morphologie, qualité des cils et des sourcils, contre-indications, situation de handicap) ; fiche cliente conforme au RGPD ; solution présentée avec un support visuel et validée. Grille : acquis si le diagnostic et la présentation sont complets et sûrs ; en cours d'acquisition si un élément manque ; non acquis si une contre-indication est ignorée.",
        points: 20,
      },
      {
        titre: "Partie 2 — Épreuve 2 : préparation du plateau et prestation d'extension de cils sur modèle (C3, C4)",
        consigne: "Préparez votre plateau technique puis réalisez sur modèle une prestation d'extension de cils (cil à cil ou volume russe) selon le mapping validé avec la cliente.",
        reponseAttendue: "Plateau conforme, propre et ordonné ; produits vérifiés (étiquetage, péremption) ; ventilation ; phase préparatoire complète ; isolation, juste dose de colle, chronologie de pose ; choix de courbure, longueur, épaisseur et nombre adapté ; aucun cil collé, rendu symétrique. Grille : acquis, en cours d'acquisition ou non acquis selon la sécurité, la technique et le rendu.",
        points: 20,
      },
      {
        titre: "Partie 3 — Épreuve 2 : dépose d'extensions de cils sur modèle (C5)",
        consigne: "Réalisez sur modèle la dépose d'une pose d'extensions, en commentant vos choix (type de pose, colle, dissolvant, protection).",
        reponseAttendue: "Identification du type de pose et de la colle ; protection de la zone oculaire ; dissolvant adapté appliqué sur la base des extensions ; aucun cil naturel arraché ; nettoyage final ; usage raisonné du produit. Grille : acquis, en cours d'acquisition ou non acquis selon la sécurité et le respect des cils naturels.",
        points: 20,
      },
      {
        titre: "Partie 4 — Épreuve 2 : rehaussement de cils et de sourcils sur modèle (C6)",
        consigne: "Réalisez sur modèle un rehaussement de cils puis un rehaussement de sourcils, en respectant les temps d'application et de fixation.",
        reponseAttendue: "Phase préparatoire ; pads choisis et cils positionnés sans croisement ; lotions dédiées pour les sourcils ; temps d'application et de fixation respectés ; rendu identique et harmonieux sur les deux yeux et les deux sourcils. Grille : acquis, en cours d'acquisition ou non acquis selon la maîtrise des produits et la symétrie.",
        points: 20,
      },
      {
        titre: "Partie 5 — Épreuve 3 : conseils à la cliente après la prestation (C7)",
        consigne: "À la fin de la prestation, donnez à la cliente (jouée par le formateur) les conseils d'entretien et les mauvaises pratiques à éviter, et remettez-lui un support accessible.",
        reponseAttendue: "Conseils complets et adaptés à la prestation et au mode de vie ; mauvaises pratiques citées ; conduite à tenir en cas d'irritation ; support en langage clair, lisible et inclusif ; vérification de la compréhension. Grille : acquis, en cours d'acquisition ou non acquis selon la précision et l'accessibilité des conseils.",
        points: 20,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pack veille (point de vue 2025)
// ---------------------------------------------------------------------------
export const CIL45_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://www.francecompetences.fr/recherche/rs/7814/",
      titreLien: "France Compétences — fiche RS7814 « Réaliser une extension de cils, un rehaussement de cils et de sourcils »",
      titre: "Publication de la fiche RS7814 au JO/BO le 31/10/2024, en remplacement de la fiche RS6861",
      date: "Mars 2025",
      commentaire: "La certification « Réaliser une extension de cils, un rehaussement de cils et de sourcils » (certificateur : INSTITUT LAUGIER) est enregistrée au Répertoire spécifique sous le code RS7814 ; publiée le 31/10/2024, elle remplace la fiche RS6861 « Extension ou rehaussement de cils ». Elle compte sept compétences, dont la dépose d'extensions et le rehaussement de sourcils, et trois épreuves devant un jury.",
      exploitation: "Preuve : capture datée de la fiche classée au dossier qualité. Action : programme, supports et évaluation finale alignés sur les sept compétences et les trois épreuves ; information des stagiaires sur la certification visée ; vérification de la fiche avant chaque session.",
    },
    {
      lien: "https://eur-lex.europa.eu/eli/reg/2009/1223/oj",
      titreLien: "EUR-Lex — règlement (CE) n° 1223/2009 relatif aux produits cosmétiques",
      titre: "Produits cosmétiques : étiquetage, personne responsable et effets indésirables graves",
      date: "Avril 2025",
      commentaire: "Les colles, dissolvants et lotions de rehaussement utilisés sont des produits cosmétiques soumis au règlement (CE) n° 1223/2009 : étiquetage en français, liste des ingrédients, numéro de lot, durée d'utilisation après ouverture ou date de durabilité minimale, personne responsable identifiée. Les effets indésirables graves relèvent de la cosmétovigilance et sont déclarés à l'ANSM.",
      exploitation: "Preuve : check-list du plateau technique et fiche de traçabilité des produits (chapitre 3). Action : vérification de l'étiquetage et des dates à chaque préparation ; consigne de déclaration des effets indésirables graves rappelée en jour 6.",
    },
    {
      lien: "https://ansm.sante.fr/",
      titreLien: "ANSM — cosmétovigilance",
      titre: "Déclarer un effet indésirable lié à un produit cosmétique",
      date: "Avril 2025",
      commentaire: "L'ANSM recueille les déclarations d'effets indésirables liés aux produits cosmétiques, notamment les réactions oculaires ou cutanées après l'usage de colles ou de lotions. La professionnelle note l'incident, conserve le numéro de lot du produit et oriente la cliente vers un médecin si nécessaire.",
      exploitation: "Preuve : encadré du chapitre 7 et QCM C7 datés. Action : modèle de fiche d'incident remis aux stagiaires ; lien de déclaration vérifié avant chaque session.",
    },
    {
      lien: "https://www.cnil.fr/",
      titreLien: "CNIL — fichiers clients et données de santé",
      titre: "Fiche cliente numérique et RGPD : consentement, minimisation, durée de conservation",
      date: "Mai 2025",
      commentaire: "Les informations sur les allergies, les traitements ou les contre-indications sont des données de santé : leur traitement suppose l'information de la cliente et, en institut, son consentement explicite ; seules les données utiles sont collectées, l'accès est protégé et une durée de conservation est fixée. La cliente peut exercer ses droits d'accès et de suppression.",
      exploitation: "Preuve : modèle de fiche cliente avec mention d'information et case de consentement (chapitre 1). Action : vérification des applications de fiches clientes utilisées par les stagiaires.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — loi n° 96-603 du 5 juillet 1996 et code de la consommation",
      titre: "Qualification professionnelle pour les soins esthétiques et information du client sur les prix",
      date: "Mai 2025",
      commentaire: "La loi n° 96-603 du 5 juillet 1996 encadre la qualification professionnelle requise pour exercer certaines activités, dont les soins esthétiques ; le code de la consommation impose l'information du client sur les prix avant la prestation. L'accueil des personnes en situation de handicap et l'accessibilité de l'établissement font aussi partie des obligations du professionnel.",
      exploitation: "Preuve : encadrés des chapitres 1 et 2. Action : chaque stagiaire vérifie sa situation au regard de la qualification requise pour son projet ; affichage des prix intégré à la présentation de la prestation.",
    },
  ],
  metier: [
    {
      lien: "https://www.francecompetences.fr/recherche/rs/7814/",
      titreLien: "France Compétences — référentiel RS7814",
      titre: "Tendances de la prestation regard : effets naturels, rehaussement de cils et rehaussement de sourcils",
      date: "Mars 2025",
      commentaire: "Les clientes demandent de plus en plus des effets naturels et personnalisés, et des prestations à l'entretien réduit comme le rehaussement de cils et le rehaussement de sourcils. Le référentiel RS7814 intègre ces évolutions : dépose sûre des extensions, rehaussement de sourcils avec des lotions dédiées, conseils accessibles et inclusifs.",
      exploitation: "Preuve : book photo et mappings mis à jour (chapitre 2). Action : démonstrations d'effets naturels et de rehaussement de sourcils intégrées aux jours 5 et 6.",
    },
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — prévention des risques chimiques",
      titre: "Colles cyanoacrylates : vapeurs irritantes, ventilation et fiche de données de sécurité",
      date: "Avril 2025",
      commentaire: "Les colles à base de cyanoacrylate dégagent des vapeurs irritantes pour les yeux et les voies respiratoires et peuvent provoquer des allergies chez la cliente comme chez la professionnelle. La ventilation de la pièce, la petite goutte renouvelée, le flacon refermé, le contrôle de la température et de l'hygrométrie et la lecture de la fiche de données de sécurité sont les premières mesures de prévention.",
      exploitation: "Preuve : check-list du plateau technique et exercice 4 datés. Action : hygromètre et thermomètre installés sur chaque poste ; fiches de données de sécurité des colles mises à disposition dans la salle.",
    },
    {
      lien: "https://entreprendre.service-public.fr/",
      titreLien: "Entreprendre.service-public.fr — accessibilité des établissements recevant du public",
      titre: "Accueillir toutes les clientes : accessibilité et communication adaptée",
      date: "Mai 2025",
      commentaire: "Un institut ou un espace regard qui reçoit du public doit être accessible et adapter l'accueil des personnes en situation de handicap. Pour les prestations du regard, la communication pendant que les yeux sont fermés et la remise de conseils écrits en langage clair sont des adaptations simples et utiles.",
      exploitation: "Preuve : fiches conseils en langage clair et exercices 7 et 10. Action : signaux convenus et supports écrits intégrés au protocole de chaque prestation.",
    },
  ],
  technologique: [
    {
      lien: "https://www.cnil.fr/",
      titreLien: "CNIL — outils numériques de gestion des clients",
      titre: "Applications de fiches clientes, prise de rendez-vous en ligne et photos avant et après",
      date: "Mai 2025",
      commentaire: "Les applications de fiches clientes et de prise de rendez-vous facilitent le suivi des prestations et des retouches. Elles doivent respecter le RGPD : données de santé protégées, photos prises et diffusées seulement avec l'accord écrit de la cliente, comptes protégés par mot de passe.",
      exploitation: "Preuve : modèle de fiche cliente numérique et formulaire d'accord pour les photos (chapitre 1). Action : paramétrage des outils des stagiaires vérifié en jour 1.",
    },
    {
      lien: "https://www.francecompetences.fr/recherche/rs/7814/",
      titreLien: "France Compétences — référentiel RS7814 (C2)",
      titre: "Applications de simulation du regard et supports visuels interactifs",
      date: "Avril 2025",
      commentaire: "Le référentiel cite le book photo, les applications de simulation et les supports visuels interactifs pour présenter la prestation. Ces outils aident la cliente à visualiser l'effet, à condition de rappeler que le rendu dépend de ses cils naturels et qu'il ne s'agit pas d'une garantie de résultat.",
      exploitation: "Preuve : chapitre 2 et exercice 3 datés. Action : démonstration d'une application de simulation présentée de façon neutre ; consigne de présentation honnête du résultat.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedCIL45AICaches(f: FormationInfo = FORMATION_CIL45): void {
  try {
    setCachedContentPack(f, CIL45_CONTENT_PACK);
    setCachedEvalPack(f, CIL45_EVAL_PACK);
    setCachedVeillePack(f, CIL45_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
