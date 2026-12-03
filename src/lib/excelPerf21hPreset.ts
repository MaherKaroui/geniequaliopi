/**
 * Preset complet « Excel perfectionnement : fonctions avancées, tableaux croisés dynamiques et tableaux
 * de bord – 21 h » — formation professionnelle continue NON certifiante (catégorie « autres formations
 * professionnelles » du BPF) : salariés, indépendants et demandeurs d'emploi qui utilisent déjà Excel,
 * à distance en classe virtuelle synchrone (Google Meet / Zoom).
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - Formation 21 h (3 jours de 7 h) : J1 accueil, positionnement, C1 fonctions de recherche et logiques
 *    puis fonctions conditionnelles, texte et dates ; J2 C2 fiabiliser et préparer les données puis C3
 *    tableaux croisés dynamiques et cas intermédiaire ; J3 C4 tableau de bord, C5 macros, évaluation
 *    finale et bilan
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : analyse des besoins, 10 mises en situation corrigées (diagnostic de départ puis
 *    C1 à C5) et 5 QCM de 10 questions, un par compétence
 *  - Pack évaluation : QCM de positionnement début / fin, cas intermédiaire, évaluation finale
 *    interne (cas pratique complet observé avec grille + QCM de fin)
 *  - Pack veille (réglementaire / métier / technologique)
 * Fil rouge : Distrilux, PME FICTIVE de distribution de fournitures de bureau (Colombes, 38 salariés) ;
 * toutes ses données sont inventées. Syntaxe des fonctions en français, séparateur « ; ».
 * Les réponses propres à chaque stagiaire sont dans `excelPerf21hHumanized.ts`.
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
export const FORMATION_EXC21: FormationInfo = {
  intitule: "Excel perfectionnement : fonctions avancées, tableaux croisés dynamiques et tableaux de bord – 21 h",
  codeRNCP: "",
  objectifs:
    "Formation professionnelle non certifiante. Objectif général : exploiter Excel au-delà des usages courants pour fiabiliser ses fichiers, analyser rapidement de grands volumes de données, construire des tableaux de bord lisibles et automatiser les tâches répétitives, en gagnant du temps et en limitant les erreurs.\nÀ l'issue de la formation, le/la stagiaire sera capable de :\n- C1 — Exploiter les fonctions avancées : RECHERCHEX, INDEX/EQUIV, SI imbriqués et SI.CONDITIONS, ET/OU, SOMME.SI.ENS, NB.SI.ENS, MOYENNE.SI.ENS, fonctions texte (GAUCHE, DROITE, STXT, CONCAT, JOINDRE.TEXTE, TEXTE), fonctions de date (AUJOURDHUI, DATEDIF, NB.JOURS.OUVRES, FIN.MOIS), SIERREUR, références absolues et mixtes, noms définis.\n- C2 — Fiabiliser et préparer les données : tableaux structurés (Ctrl+L) et références structurées, validation des données et listes déroulantes, mise en forme conditionnelle avancée avec formules, doublons et nettoyage, fonctions matricielles dynamiques (FILTRE, TRIER, UNIQUE), introduction à Power Query (importer, nettoyer, fusionner, actualiser), protection des données personnelles présentes dans les fichiers.\n- C3 — Analyser avec les tableaux croisés dynamiques : création, champs calculés, regroupements (dates, tranches), affichage en pourcentage, segments et chronologies, tableaux croisés multi-tables (modèle de données, relations), graphiques croisés dynamiques.\n- C4 — Construire un tableau de bord : indicateurs clés (KPI), graphiques adaptés (combiné, cascade, sparklines), mise en page, segments connectés, protection des feuilles et du classeur, partage, impression et export PDF.\n- C5 — Automatiser des tâches répétitives : enregistreur de macros, références relatives, classeur .xlsm, lecture et modification d'un code VBA simple, bouton de macro, sécurité des macros, bonnes pratiques.",
  prerequis:
    "Utiliser Excel régulièrement : saisie, formules simples (SOMME, MOYENNE), mise en forme, tri et filtre. Test de positionnement avant l'entrée en formation. Disposer d'un ordinateur avec Microsoft 365 ou Excel 2021 (ou plus récent) pour RECHERCHEX et les fonctions matricielles dynamiques — les équivalents pour Excel 2016-2019 sont indiqués à chaque séquence —, d'une connexion internet stable, d'une webcam, d'un micro et si possible d'un second écran.",
  duree: "21 heures (3 jours de 7 h)",
  modalites: "distanciel",
  tarif: "1 050,00 €",
  programme:
    "JOUR 1 — lundi 14 septembre 2026 — ACCUEIL ET POSITIONNEMENT · C1 : FONCTIONS DE RECHERCHE ET LOGIQUES · C1 : FONCTIONS CONDITIONNELLES, TEXTE ET DATES (7 h)\nMatin : accueil en classe virtuelle, test de la connexion et du partage d'écran, présentation des objectifs et du déroulé, recueil des attentes, QCM de positionnement. Présentation du fil rouge Distrilux (PME fictive de distribution de fournitures de bureau). Rappels essentiels : références relatives, absolues et mixtes, noms définis, bonnes pratiques d'un classeur. C1 : RECHERCHEX, INDEX/EQUIV, RECHERCHEV et ses limites ; fonctions logiques SI, SI imbriqués, SI.CONDITIONS, ET, OU. Mises en situation : diagnostic de ses fichiers et de ses pratiques ; relier les tables Ventes, Clients et Articles de Distrilux.\nAprès-midi : C1 : SOMME.SI.ENS, NB.SI.ENS, MOYENNE.SI.ENS ; fonctions texte (GAUCHE, DROITE, STXT, CONCAT, JOINDRE.TEXTE, TEXTE) ; fonctions de date (AUJOURDHUI, DATEDIF, NB.JOURS.OUVRES, FIN.MOIS) ; SIERREUR ; audit des formules. Mise en situation : suivi des ventes et des échéances de paiement.\n\nJOUR 2 — mardi 15 septembre 2026 — C2 : FIABILISER ET PRÉPARER LES DONNÉES · C3 : TABLEAUX CROISÉS DYNAMIQUES (7 h)\nMatin : C2 : tableaux structurés (Ctrl+L) et références structurées ; validation des données et listes déroulantes ; mise en forme conditionnelle avec formules ; doublons et nettoyage ; données personnelles dans les fichiers (minimisation, durée de conservation, partage) ; FILTRE, TRIER, UNIQUE ; introduction à Power Query (importer un dossier d'exports, nettoyer, fusionner, actualiser). Mises en situation : fiabiliser le fichier clients ; consolider les exports mensuels des ventes.\nAprès-midi : C3 : création d'un tableau croisé dynamique, regroupements par dates et par tranches, affichage en pourcentage, champs calculés, segments et chronologies, modèle de données et relations, graphiques croisés dynamiques. Mises en situation : analyser les ventes de Distrilux ; tableau croisé multi-tables. Cas pratique intermédiaire.\n\nJOUR 3 — mercredi 16 septembre 2026 — C4 : TABLEAU DE BORD · C5 : MACROS · ÉVALUATION FINALE (7 h)\nMatin : C4 : choix des indicateurs clés, graphiques adaptés (combiné, cascade, sparklines), mise en page, segments connectés, protection des feuilles et du classeur, partage, impression et export PDF. Mises en situation : construire le tableau de bord commercial de Distrilux ; le protéger et le diffuser.\nAprès-midi : C5 : onglet Développeur, enregistreur de macros, références relatives, classeur .xlsm, lecture et modification d'un code VBA simple, bouton de macro, sécurité des macros. Mise en situation : automatiser la mise en forme du rapport mensuel. Évaluation finale interne (cas pratique Distrilux complet observé avec grille + QCM de fin), bilan, plan d'action individuel et questionnaire de satisfaction à chaud.",
  methodesEvaluation:
    "Analyse des besoins et test de positionnement à l'entrée (10 questions ouvertes + QCM 10 questions), mises en situation tout au long de la formation (10 mises en situation corrigées : diagnostic de départ puis C1 à C5), un quiz de 10 questions par compétence, cas pratique intermédiaire à la fin du jour 2, test de positionnement de fin (10 questions ouvertes + QCM 10 questions). Évaluation finale interne le jour 3 : cas pratique Distrilux complet réalisé sur fichier et observé par le formateur en partage d'écran, avec grille d'évaluation par compétence (formules justes et robustes, données fiabilisées, analyses croisées, tableau de bord lisible et protégé, macro fonctionnelle) et QCM de fin. Formation non certifiante : attestation de fin de formation mentionnant les objectifs, la nature, la durée et les résultats de l'évaluation des acquis. Questionnaires de satisfaction à chaud et à froid.",
  moyensPedagogiques:
    "Formation à distance en classe virtuelle synchrone (Google Meet ou Zoom) : le formateur partage son écran pour chaque démonstration, chaque stagiaire partage le sien pendant les ateliers pour être guidé pas à pas ; salles de sous-groupes pour les travaux en binôme. Fichiers d'exercices Excel (.xlsx et .xlsm) et consignes envoyés par mail avant chaque journée, corrigés transmis après chaque séquence ; support de cours numérique avec quiz et cas pratiques corrigés, aide-mémoire des fonctions et des raccourcis. Assistance technique (connexion, son, partage d'écran) et pédagogique assurée par le formateur pendant toute la session et par mail entre les journées. Fil rouge Distrilux (entreprise fictive, données inventées) puis transposition sur un fichier du stagiaire, préalablement anonymisé. Émargement électronique par demi-journée et relevé des temps de connexion. Groupe de 1 à 8 personnes.",
  publicVise:
    "Salariés, assistants, gestionnaires, comptables, commerciaux, managers, indépendants et demandeurs d'emploi qui utilisent déjà Excel au quotidien et veulent fiabiliser leurs fichiers, analyser leurs données et construire des tableaux de bord. Formation accessible aux personnes en situation de handicap après échange avec le référent handicap (adaptation des supports, du rythme et des outils de visioconférence).",
  delaiAcces: "14 jours après validation de la préinscription et réception du dossier complet, sous réserve de places disponibles.",
  dateDebut: "2026-09-14",
  dateFin: "2026-09-16",
  lieu: "Google Meet / Zoom",
  nombreParticipants: "8",
  formateur: "",
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Retrouver une information d'une table à l'autre sans erreur #N/A ni copier-coller manuel (RECHERCHEX, INDEX/EQUIV).",
  "Écrire des formules conditionnelles fiables (SI.CONDITIONS, SOMME.SI.ENS, NB.SI.ENS) au lieu de calculs faits à la main.",
  "Manipuler des textes et des dates (codes, noms, échéances, jours ouvrés) sans ressaisie.",
  "Fiabiliser des fichiers partagés : listes déroulantes, contrôles de saisie, doublons, données propres.",
  "Consolider chaque mois des exports de logiciels métier sans tout refaire à la main (Power Query).",
  "Analyser rapidement plusieurs milliers de lignes de ventes avec des tableaux croisés dynamiques.",
  "Construire un tableau de bord lisible, à jour et compréhensible par la direction.",
  "Protéger les formules et les données d'un classeur partagé, et savoir quelles données personnelles y conserver.",
  "Automatiser des mises en forme et des tâches répétitives avec une macro simple et sûre.",
  "Gagner du temps sur les reportings mensuels et réduire les erreurs de calcul.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins conduite avec chaque stagiaire (entretien préalable, test de positionnement, inventaire des fichiers Excel utilisés au poste) fait apparaître un groupe d'utilisateurs réguliers d'Excel aux profils variés : assistants commerciaux et administratifs, gestionnaires, comptables, contrôleurs de gestion, commerciaux, managers, indépendants et demandeurs d'emploi qui préparent une reprise de poste. Tous savent saisir, mettre en forme, trier et utiliser SOMME ou MOYENNE ; peu utilisent les fonctions de recherche, les tableaux croisés dynamiques ou Power Query. Trois besoins sont partagés par la quasi-totalité du groupe.</p>
<ul>
  <li><strong>Fiabiliser les calculs et les fichiers (C1, C2)</strong> : formules recopiées sans références absolues, RECHERCHEV qui renvoie des erreurs, saisies libres qui créent des doublons et des orthographes différentes, fichiers clients contenant des colonnes de données personnelles inutiles.</li>
  <li><strong>Analyser plus vite (C3)</strong> : les synthèses mensuelles sont refaites à la main par copier-coller et SOMME ; les tableaux croisés dynamiques sont connus de nom mais peu ou mal utilisés.</li>
  <li><strong>Restituer et automatiser (C4, C5)</strong> : les reportings sont longs à produire, peu lisibles et non protégés ; les mêmes mises en forme sont refaites chaque semaine.</li>
</ul>
<p>Les employeurs attendent des fichiers fiables, des reportings plus rapides et des chiffres justes ; les stagiaires souhaitent repartir avec des modèles prêts à l'emploi, un aide-mémoire des fonctions et un fichier de leur poste amélioré pendant la formation.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Fichiers réels anonymisés</strong> : les mises en situation sont réalisées sur le fil rouge Distrilux (entreprise fictive) puis transposées sur un fichier du stagiaire, préalablement anonymisé (aucun nom, téléphone, mail ni montant confidentiel) ; elles alimentent l'évaluation finale du jour 3.</li>
  <li><strong>Versions d'Excel</strong> : vérification de la version de chacun avant la session ; pour Excel 2016-2019, équivalents systématiquement montrés (INDEX/EQUIV au lieu de RECHERCHEX, filtre avancé au lieu de FILTRE, SI imbriqués au lieu de SI.CONDITIONS).</li>
  <li><strong>Distanciel</strong> : test technique de 15 minutes avant la session, fichiers envoyés la veille de chaque journée, pauses de 10 minutes toutes les 90 minutes, partage d'écran du stagiaire pour l'aider pas à pas, salles de sous-groupes pour les binômes.</li>
  <li><strong>Niveaux hétérogènes</strong> : exercices « socle » et « pour aller plus loin » dans chaque fichier ; binôme d'entraide dans les sous-groupes.</li>
  <li><strong>Profils métiers</strong> : exemples comptables (échéances, lettrage, relances), commerciaux (portefeuille, objectifs) et logistiques (stock, ruptures) choisis selon les postes du groupe.</li>
  <li><strong>Accessibilité</strong> : référent handicap présenté au démarrage, supports remis à l'avance et en version numérique, zoom d'affichage et contraste élevé, sous-titres de la visioconférence activables, temps majoré pour les exercices.</li>
</ul>`;

/** 10 mises en situation (diagnostic de départ puis C1 à C5), corrigés formateur. */
export const EXC21_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — Diagnostic de départ : mes fichiers Excel et mes pratiques",
    consigne:
      "Pour votre poste (ou, à défaut, celui de Nadia, assistante commerciale chez Distrilux, PME fictive de distribution de fournitures de bureau de 38 salariés à Colombes) : 1. Listez les 8 fichiers Excel que vous utilisez le plus, leur rôle, leur fréquence de mise à jour et le temps passé chaque semaine. 2. Indiquez les fonctions que vous maîtrisez, celles que vous connaissez de nom et celles que vous n'avez jamais utilisées (RECHERCHEX, SOMME.SI.ENS, tableaux croisés dynamiques, Power Query, macros). 3. Décrivez deux problèmes récurrents (erreurs #N/A, doublons, copier-coller, fichiers trop lourds, chiffres faux découverts trop tard) et leur cause probable. 4. Indiquez quelles données personnelles contiennent vos fichiers, avec qui ils sont partagés et comment. 5. Concluez par 3 forces, 3 points de vigilance et 3 priorités pour les trois jours.",
    reponseAttendue:
      "Fichiers listés de façon concrète avec un temps réaliste (ex. : suivi des commandes 3 h, relances clients 1 h 30, reporting mensuel 4 h, tableau des stocks 2 h par semaine).\nFonctions classées honnêtement en trois niveaux ; version d'Excel précisée (Microsoft 365, 2021, 2019 ou 2016).\nProblèmes reliés à une cause identifiable : référence relative recopiée, RECHERCHEV en correspondance approximative, saisie libre sans liste, plage de formule qui n'inclut pas les nouvelles lignes, données collées en texte.\nDonnées personnelles repérées (noms, téléphones, mails, adresses de contacts, éventuellement données de salariés) ; mode de partage décrit (pièce jointe, dossier partagé, clé USB, messagerie) et risques identifiés.\nForces, points de vigilance et priorités tirés des constats et reliés aux compétences C1 à C5.\nBarème : fichiers 5, fonctions 4, problèmes 3, données 4, conclusion 4.",
    points: 20,
  },
  {
    titre: "Exercice 2 — C1 : relier les tables avec RECHERCHEX et INDEX/EQUIV",
    consigne:
      "Le fichier Distrilux_Ventes.xlsx contient trois tables : T_Ventes (N° commande, Date, Code client, Code article, Quantité, Commercial ; 14 200 lignes), T_Clients (Code client, Raison sociale, Ville, Segment) et T_Articles (Code article, Désignation, Famille, Prix unitaire HT). 1. Dans T_Ventes, ramenez la raison sociale du client avec RECHERCHEX, en affichant « Client inconnu » si le code n'existe pas. 2. Ramenez la famille de l'article avec INDEX/EQUIV. 3. Expliquez les trois limites de RECHERCHEV qui ont produit des erreurs dans l'ancien fichier. 4. Calculez le montant HT de chaque ligne (quantité × prix unitaire retrouvé). 5. Avec SI.CONDITIONS, ET et OU, attribuez une remise : 5 % si le montant HT est d'au moins 1 000 € et que le client est « Grand compte », 3 % si le montant est d'au moins 1 000 € ou que le client est « Administration », 0 % sinon. Utilisez des références absolues ou un nom défini pour le taux.",
    reponseAttendue:
      "1. =RECHERCHEX([@[Code client]];T_Clients[Code client];T_Clients[Raison sociale];\"Client inconnu\") — correspondance exacte par défaut, recherche possible dans n'importe quelle colonne.\n2. =INDEX(T_Articles[Famille];EQUIV([@[Code article]];T_Articles[Code article];0)) — le 0 d'EQUIV impose la correspondance exacte ; équivalent compatible avec Excel 2016-2019.\n3. Limites de RECHERCHEV : la valeur cherchée doit être dans la première colonne (pas de recherche « à gauche ») ; le numéro de colonne est écrit en dur et devient faux quand on insère une colonne ; le dernier argument omis vaut VRAI, donc une correspondance approximative qui renvoie un résultat faux sans erreur visible.\n4. =[@Quantité]*RECHERCHEX([@[Code article]];T_Articles[Code article];T_Articles[Prix unitaire HT]) ; contrôle par un échantillon recalculé à la main.\n5. =SI.CONDITIONS(ET([@[Montant HT]]>=1000;[@Segment]=\"Grand compte\");Taux_GC;OU([@[Montant HT]]>=1000;[@Segment]=\"Administration\");Taux_Std;VRAI;0) avec des noms définis Taux_GC (5 %) et Taux_Std (3 %) ou des références absolues $J$1 et $J$2 ; ordre des conditions justifié (la plus restrictive d'abord).\nBarème : RECHERCHEX 5, INDEX/EQUIV 4, limites 3, montant 3, remise 5.",
    points: 20,
  },
  {
    titre: "Exercice 3 — C1 : suivre les ventes et les échéances avec les fonctions conditionnelles, texte et dates",
    consigne:
      "Toujours sur le fichier Distrilux : 1. Construisez un tableau de synthèse du chiffre d'affaires HT par commercial (en lignes) et par mois (en colonnes) avec SOMME.SI.ENS, puis le nombre de commandes avec NB.SI.ENS et le panier moyen avec MOYENNE.SI.ENS. 2. À partir de la colonne Adresse « 12 rue des Vignes 92700 Colombes », extrayez le code postal et le département. 3. Créez un identifiant de commande « COL-2026-00458 » à partir de la ville, de l'année de la date et du numéro de commande, et affichez le mois en lettres (« septembre 2026 »). 4. Les factures sont payables à 30 jours fin de mois : calculez la date d'échéance, le nombre de jours de retard au jour du calcul et le délai de livraison en jours ouvrés (jours fériés dans une plage nommée Feries). 5. Masquez les erreurs restantes avec SIERREUR et expliquez comment auditer une formule qui renvoie un résultat inattendu.",
    reponseAttendue:
      "1. =SOMME.SI.ENS(T_Ventes[Montant HT];T_Ventes[Commercial];$A5;T_Ventes[Mois];B$4) recopiée sur tout le tableau grâce aux références mixtes ($A5 fige la colonne, B$4 fige la ligne) ; =NB.SI.ENS(T_Ventes[Commercial];$A5;T_Ventes[Mois];B$4) ; =MOYENNE.SI.ENS(T_Ventes[Montant HT];T_Ventes[Commercial];$A5;T_Ventes[Mois];B$4) ; total de contrôle égal à la SOMME de la colonne Montant HT.\n2. Code postal : =STXT(A2;CHERCHE(\"92\";A2);5) ou, plus robuste, extraction des 5 chiffres avant la ville ; département : =GAUCHE(code postal;2).\n3. =JOINDRE.TEXTE(\"-\";VRAI;MAJUSCULE(GAUCHE([@Ville];3));ANNEE([@Date]);TEXTE([@[N° commande]];\"00000\")) ou CONCAT ; mois : =TEXTE([@Date];\"mmmm aaaa\").\n4. Échéance : =FIN.MOIS([@[Date facture]]+30;0) ; retard : =MAX(0;AUJOURDHUI()-[@Échéance]) ; délai : =NB.JOURS.OUVRES([@[Date commande]];[@[Date livraison]];Feries) ; DATEDIF cité pour une ancienneté en mois ou en années.\n5. =SIERREUR(formule;\"\") uniquement après avoir compris l'erreur ; audit : Formules > Évaluer la formule, Repérer les antécédents, Afficher les formules (Ctrl+$), vérification des formats (nombre stocké en texte).\nBarème : agrégations 6, texte 4, dates 6, SIERREUR et audit 4.",
    points: 20,
  },
  {
    titre: "Exercice 4 — C2 : fiabiliser le fichier clients (tableau structuré, validation, mise en forme conditionnelle, doublons)",
    consigne:
      "Le fichier clients de Distrilux (1 850 lignes) est saisi par quatre personnes : villes écrites de plusieurs façons, segments libres, doublons, colonnes ajoutées au fil du temps (dont la date de naissance des contacts et un commentaire libre). 1. Transformez la plage en tableau structuré nommé T_Clients et expliquez ce que cela change pour les formules et les nouvelles lignes. 2. Créez les listes déroulantes Segment et Région à partir d'une feuille Listes, et un contrôle de saisie sur la date de première commande (date postérieure au 1er janvier 2015) avec message d'erreur. 3. Avec une mise en forme conditionnelle utilisant une formule, colorez toute la ligne des clients sans commande depuis plus de 6 mois. 4. Repérez puis supprimez les doublons sans perdre d'information, et nettoyez les textes. 5. Indiquez quelles colonnes de données personnelles doivent être supprimées ou limitées, pendant combien de temps conserver les données des prospects et comment partager le fichier.",
    reponseAttendue:
      "1. Ctrl+L (ou Insertion > Tableau), case « Mon tableau comporte des en-têtes », nom T_Clients dans Création de tableau ; les formules utilisent des références structurées (T_Clients[Ville]) qui s'étendent automatiquement aux nouvelles lignes, la mise en forme et les formules se propagent, les tableaux croisés et les listes suivent la taille réelle.\n2. Données > Validation des données > Liste, source =Listes!$A$2:$A$6 ou un tableau T_Segments ; validation Date « supérieure ou égale à » 01/01/2015, message de saisie et alerte d'erreur rédigés.\n3. Sélection de tout le tableau, Mise en forme conditionnelle > Nouvelle règle > Utiliser une formule : =$H2<MOIS.DECALER(AUJOURDHUI();-6) avec la colonne figée par $ et la ligne libre.\n4. Mise en forme conditionnelle « Valeurs en double » pour repérer, tri, fusion manuelle des informations utiles, puis Données > Supprimer les doublons sur Raison sociale + Code postal, sur une copie du fichier ; nettoyage avec SUPPRESPACE, NOMPROPRE, Rechercher et remplacer, Convertir.\n5. RGPD et recommandations de la CNIL : minimisation, la date de naissance des contacts et les commentaires subjectifs n'ont pas de raison d'être dans un fichier commercial et sont supprimés ; données des prospects conservées 3 ans au plus à compter du dernier contact émanant du prospect (référentiel de la CNIL sur la gestion commerciale) ; partage par un dossier à accès restreint plutôt que par pièce jointe, mot de passe ou chiffrement en cas d'envoi.\nBarème : tableau structuré 4, validation 4, mise en forme conditionnelle 4, doublons et nettoyage 4, données personnelles 4.",
    points: 20,
  },
  {
    titre: "Exercice 5 — C2 : extraire avec FILTRE, TRIER, UNIQUE et consolider les exports avec Power Query",
    consigne:
      "1. Sur une feuille Extraction, affichez avec une seule formule les ventes de la région choisie dans une liste déroulante (cellule B1), triées par montant décroissant. 2. Affichez la liste des commerciaux sans doublon, triée par ordre alphabétique, et le nombre de clients distincts du mois. 3. Expliquez l'erreur #PROPAGATION! et comment la corriger. 4. Le logiciel de gestion de Distrilux produit chaque mois un export CSV des ventes (12 fichiers dans un dossier). Avec Power Query, combinez les 12 fichiers, corrigez les types (dates, nombres), supprimez les colonnes inutiles, remplacez les codes vides, fusionnez avec la table des clients, chargez le résultat dans un tableau et montrez comment ajouter le mois suivant. 5. Indiquez les équivalents pour Excel 2016-2019.",
    reponseAttendue:
      "1. =TRIER(FILTRE(T_Ventes;T_Ventes[Région]=B1;\"Aucune vente\");7;-1) : FILTRE extrait les lignes, le troisième argument évite l'erreur #CALC! si rien n'est trouvé, TRIER trie sur la 7e colonne (montant) en ordre décroissant ; le résultat se déverse et se met à jour seul.\n2. =TRIER(UNIQUE(T_Ventes[Commercial])) ; clients distincts : =NBVAL(UNIQUE(FILTRE(T_Ventes[Code client];T_Ventes[Mois]=B2))).\n3. #PROPAGATION! : la plage où le résultat doit se déverser contient déjà une valeur ou des cellules fusionnées ; on libère la plage ou on déplace la formule ; on ne place pas une formule matricielle dynamique dans un tableau structuré.\n4. Données > Obtenir des données > À partir d'un fichier > À partir d'un dossier > Combiner et transformer ; dans l'éditeur Power Query : types de données, Supprimer les colonnes, Remplacer les valeurs, Fusionner des requêtes avec T_Clients sur Code client (jointure externe gauche), Fermer et charger dans un tableau ; chaque étape est enregistrée dans Étapes appliquées ; le mois suivant, on dépose le nouveau CSV dans le dossier puis Données > Actualiser tout.\n5. Excel 2016-2019 : filtre avancé ou tableau croisé pour extraire, Données > Supprimer les doublons sur une copie, Power Query présent sous Données > Récupérer et transformer (2016) ; Excel 2010-2013 : complément Power Query à installer.\nBarème : FILTRE et TRIER 5, UNIQUE 3, erreur 2, Power Query 8, équivalents 2.",
    points: 20,
  },
  {
    titre: "Exercice 6 — C3 : analyser les ventes avec un tableau croisé dynamique",
    consigne:
      "À partir de T_Ventes (complétée du montant HT, de la famille et du segment) : 1. Créez un tableau croisé dynamique sur une nouvelle feuille donnant le chiffre d'affaires HT par famille d'articles (lignes) et par trimestre (colonnes). 2. Regroupez les dates par trimestres et par mois, puis les montants de commande par tranches de 500 €. 3. Affichez la part de chaque famille dans le total, puis l'évolution d'un trimestre à l'autre. 4. Isolez les 5 meilleurs commerciaux et triez-les. 5. Rédigez en 5 lignes l'analyse que vous présenteriez à Olivier BERTIN, directeur commercial (fictif), avec deux chiffres clés vérifiés.",
    reponseAttendue:
      "1. Clic dans T_Ventes > Insertion > Tableau croisé dynamique > Nouvelle feuille de calcul ; Famille en Lignes, Date en Colonnes, Montant HT en Valeurs (Somme) ; format monétaire appliqué par Paramètres des champs de valeurs > Format de nombre.\n2. Clic droit sur une date > Grouper > Mois et Trimestres ; montant de commande placé en Lignes puis Grouper de 0 à 5 000 par 500.\n3. Afficher les valeurs > % du total général (ou % du total de la ligne) ; Différence en % par rapport au trimestre précédent.\n4. Filtre des étiquettes de ligne > Filtres s'appliquant aux valeurs > 10 premiers… réglé sur 5 ; tri décroissant sur la somme.\n5. Analyse exacte et courte : par exemple « Le papier représente 34 % du CA HT ; les consommables d'impression progressent de 12 % au 3e trimestre » ; chiffres contrôlés par un total recalculé avec SOMME.SI.ENS ; rappel d'actualiser après modification des données (Analyse du tableau croisé dynamique > Actualiser).\nBarème : création 5, regroupements 4, pourcentages 4, top 5 3, analyse 4.",
    points: 20,
  },
  {
    titre: "Exercice 7 — C3 : segments, chronologie, modèle de données et graphique croisé dynamique",
    consigne:
      "1. Ajoutez au tableau croisé de l'exercice 6 un segment Commercial, un segment Segment client et une chronologie sur la date. 2. Sans RECHERCHEX préalable, construisez un tableau croisé multi-tables : ajoutez T_Ventes, T_Clients et T_Articles au modèle de données, créez les relations et analysez le chiffre d'affaires par ville et par famille. 3. Créez un champ calculé Marge (montant HT moins coût d'achat) et le taux de marge. 4. Créez un graphique croisé dynamique adapté et rendez-le lisible. 5. Expliquez à quoi sert LIREDONNEESTABCROISDYNAMIQUE et pourquoi un tableau croisé ne se met pas à jour seul.",
    reponseAttendue:
      "1. Analyse du tableau croisé dynamique > Insérer un segment (Commercial, Segment) et Insérer une chronologie (Date) ; style et taille harmonisés ; effacement des filtres expliqué.\n2. Insertion > Tableau croisé dynamique, case « Ajouter ces données au modèle de données », puis Données > Relations (ou vue diagramme) : T_Ventes[Code client] vers T_Clients[Code client], T_Ventes[Code article] vers T_Articles[Code article] ; champs pris dans les trois tables depuis la liste « Tous » ; aucune colonne recopiée par formule.\n3. Champ calculé (Analyse > Champs, éléments et jeux > Champ calculé) : =Montant_HT-Cout_achat ; taux de marge = Marge / Montant HT, affiché en pourcentage ; limite rappelée : dans un modèle de données, on crée plutôt une mesure.\n4. Graphique croisé dynamique en histogramme groupé ou barres (comparaison de catégories), titre explicite, étiquettes, boutons de champ masqués, couleurs sobres.\n5. LIREDONNEESTABCROISDYNAMIQUE extrait une valeur du tableau croisé de façon stable, même si sa disposition change ; le tableau croisé lit un cache : il faut Actualiser (ou Actualiser tout) après modification des sources, ou cocher l'actualisation à l'ouverture du fichier.\nBarème : segments et chronologie 4, modèle de données 6, champ calculé 4, graphique 3, explications 3.",
    points: 20,
  },
  {
    titre: "Exercice 8 — C4 : construire le tableau de bord commercial de Distrilux",
    consigne:
      "Claire LEMAIRE, dirigeante (fictive) de Distrilux, veut un tableau de bord mensuel sur un seul écran. 1. Choisissez 6 indicateurs clés et justifiez-les (calcul, source, fréquence, objectif). 2. Construisez une feuille Calculs (tableaux croisés et formules) et une feuille Tableau de bord séparées. 3. Choisissez et réalisez les graphiques : CA mensuel comparé à l'objectif avec le taux de marge, passage du CA brut à la marge nette en cascade, tendance par commercial en sparklines. 4. Reliez un segment Mois et un segment Commercial à tous les tableaux croisés. 5. Soignez la mise en page : zones, titres, couleurs, alertes visuelles, date de mise à jour.",
    reponseAttendue:
      "1. Indicateurs argumentés, par exemple : CA HT du mois et écart à l'objectif, CA cumulé de l'année, taux de marge, panier moyen, nombre de clients actifs, taux de livraisons en retard ou nombre de ruptures de stock ; pour chacun : formule, source, fréquence, cible et seuil d'alerte.\n2. Feuilles Données, Calculs et Tableau de bord séparées ; indicateurs alimentés par LIREDONNEESTABCROISDYNAMIQUE ou SOMME.SI.ENS ; aucune saisie dans la feuille de restitution.\n3. Graphique combiné (histogramme du CA et de l'objectif, courbe du taux de marge sur axe secondaire) ; graphique en cascade (Insertion > Graphique en cascade) du CA brut aux remises, coût d'achat et marge ; sparklines (Insertion > Graphiques sparkline > Courbes) avec point haut et point bas.\n4. Segment > Connexions de rapport : tous les tableaux croisés construits sur la même source cochés ; vérification que les indicateurs changent ensemble.\n5. Lecture en Z, trois à cinq couleurs, chiffres clés en grand, mise en forme conditionnelle (icônes ou couleur) sur les écarts, quadrillage masqué, titre et date de mise à jour automatique ; pas de graphique 3D ni de secteur à plus de 5 parts.\nBarème : indicateurs 5, structure 3, graphiques 6, segments connectés 3, mise en page 3.",
    points: 20,
  },
  {
    titre: "Exercice 9 — C4 : protéger, partager et diffuser le tableau de bord",
    consigne:
      "Le tableau de bord sera consulté par la direction et les six commerciaux ; seule Sophie, contrôleuse de gestion (fictive), mettra à jour les données. 1. Protégez la feuille Tableau de bord en laissant les segments utilisables et la feuille Objectifs en ne laissant modifiables que les cellules de saisie. 2. Protégez la structure du classeur et expliquez la différence avec le chiffrement par mot de passe. 3. Choisissez un mode de partage adapté (dossier partagé, OneDrive ou SharePoint, droits de lecture et de modification) et indiquez ce qui ne doit pas figurer dans la version diffusée. 4. Préparez l'impression et l'export PDF sur une page A4 paysage. 5. Rédigez la check-list « classeur fiable » en 8 points à vérifier avant chaque diffusion.",
    reponseAttendue:
      "1. Déverrouillage des cellules de saisie (Format de cellule > Protection > décocher Verrouillée), puis Révision > Protéger la feuille, en cochant « Utiliser les tableaux croisés dynamiques » et « Modifier les objets » si nécessaire pour les segments ; mot de passe conservé par le responsable du fichier.\n2. Révision > Protéger le classeur (structure) empêche d'ajouter, supprimer, masquer ou renommer des feuilles ; Fichier > Informations > Protéger le classeur > Chiffrer avec mot de passe empêche l'ouverture du fichier ; la protection de feuille n'est pas une mesure de sécurité forte.\n3. Dossier partagé ou SharePoint avec lecture seule pour les commerciaux et modification pour la contrôleuse de gestion ; version diffusée sans liste nominative de clients ni données personnelles inutiles (minimisation), sans onglet de calcul masqué contenant des données sensibles ; lien de partage limité aux personnes de l'entreprise.\n4. Mise en page > Zone d'impression, Orientation paysage, Ajuster à 1 page en largeur et en hauteur, en-tête avec titre et date, Fichier > Exporter > Créer un document PDF.\n5. Check-list : sources actualisées, totaux de contrôle justes, aucune erreur #N/A ou #REF!, filtres et segments réinitialisés, date de mise à jour, cellules de saisie seules modifiables, données personnelles limitées au nécessaire, version enregistrée et nommée.\nBarème : protection des feuilles 5, structure et chiffrement 4, partage et données 4, impression et PDF 3, check-list 4.",
    points: 20,
  },
  {
    titre: "Exercice 10 — C5 : automatiser la mise en forme du rapport mensuel avec une macro",
    consigne:
      "Chaque mois, Nadia reçoit un export brut qu'elle met en forme à la main en 20 minutes : suppression de deux colonnes, en-têtes en gras sur fond bleu, largeur des colonnes, format monétaire, tri par montant, ligne de total. 1. Affichez l'onglet Développeur et enregistrez la macro MiseEnFormeExport en utilisant les références relatives là où c'est utile. 2. Enregistrez le classeur au bon format et expliquez pourquoi. 3. Ouvrez le code dans l'éditeur Visual Basic, commentez trois lignes et modifiez la couleur du fond des en-têtes directement dans le code. 4. Affectez la macro à un bouton et testez-la sur un nouvel export. 5. Expliquez les règles de sécurité des macros et les bonnes pratiques à respecter dans l'entreprise.",
    reponseAttendue:
      "1. Fichier > Options > Personnaliser le ruban > cocher Développeur ; Développeur > Enregistrer une macro, nom MiseEnFormeExport (sans espace), description renseignée, stockage dans Ce classeur ; « Utiliser les références relatives » activé pour les actions à rejouer depuis la cellule active, désactivé pour les cellules fixes ; Arrêter l'enregistrement.\n2. Classeur prenant en charge les macros (.xlsm) : un .xlsx ne conserve pas le code VBA ; le Classeur de macros personnelles est cité pour une macro utilisable dans tous les fichiers.\n3. Alt+F11, module Module1 : Sub MiseEnFormeExport() … End Sub ; lecture de Columns(\"C:D\").Delete, Range(\"A1\").Select, Selection.Font.Bold = True, With Selection.Interior … .Color … End With ; commentaires précédés d'une apostrophe ; couleur modifiée par .Color = RGB(31, 78, 121), le séparateur des arguments étant la virgule en VBA.\n4. Développeur > Insérer > Bouton (contrôle de formulaire) ou forme avec Affecter une macro ; test sur une copie d'un nouvel export, rappel que Ctrl+Z n'annule pas une macro.\n5. Sécurité : Microsoft 365 bloque par défaut les macros des fichiers provenant d'internet ; activation uniquement pour des fichiers de provenance sûre ; paramètres du Centre de gestion de la confidentialité, emplacements approuvés ; jamais d'activation pour une pièce jointe inattendue (risque de logiciel malveillant). Bonnes pratiques : tester sur une copie, nommer et commenter, conserver une version sans macro, documenter le rôle du bouton.\nBarème : enregistrement 5, format 2, lecture et modification du code 6, bouton et test 3, sécurité et bonnes pratiques 4.",
    points: 20,
  },
];

// ---------------------------------------------------------------------------
// QCM par compétence (10 questions chacun)
// Format lu par le générateur d'exercices : « 1) … A) …   B) …   C) …   D) … » + « 1-B  2-C … ».
// Aucune parenthèse fermante après A, B, C ou D dans les énoncés (le parseur s'en servirait).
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

const QCM_C1: Q[] = [
  ["Par rapport à RECHERCHEV, RECHERCHEX :", ["Ne fonctionne qu'avec des nombres", "Cherche dans n'importe quelle colonne et fait une correspondance exacte par défaut", "Existe dans toutes les versions d'Excel depuis 2007", "N'accepte qu'une colonne de résultat"], 1],
  ["Dans =RECHERCHEV(F2;$A$2:$D$200;3;FAUX), l'argument FAUX impose :", ["Une correspondance exacte", "Une recherche approximative", "Un tri décroissant", "Une recherche de droite à gauche"], 0],
  ["La combinaison INDEX/EQUIV sert à :", ["Additionner deux colonnes", "Trier un tableau", "Renvoyer la valeur située à la position trouvée par EQUIV", "Supprimer les doublons"], 2],
  ["Pour figer à la fois la ligne et la colonne d'une référence recopiée, on écrit :", ["B2", "B$2", "$B2", "$B$2"], 3],
  ["=SI.CONDITIONS(B2>=50000;\"Or\";B2>=20000;\"Argent\";VRAI;\"Bronze\") renvoie, pour B2 = 32 000 :", ["Argent", "Or", "Bronze", "#N/A"], 0],
  ["=SOMME.SI.ENS(T_Ventes[Montant];T_Ventes[Région];\"Nord\";T_Ventes[Mois];\"Mars\") additionne :", ["Toutes les ventes", "Les montants des ventes du Nord réalisées en mars", "Les ventes du Nord ou celles de mars", "Le nombre de ventes du Nord"], 1],
  ["La fonction SIERREUR permet de :", ["Corriger automatiquement une formule", "Supprimer la cellule en erreur", "Remplacer un résultat d'erreur par une valeur choisie", "Masquer la colonne"], 2],
  ["Pour compter les jours ouvrés entre deux dates en excluant les jours fériés, on utilise :", ["AUJOURDHUI", "DATEDIF", "FIN.MOIS", "NB.JOURS.OUVRES"], 3],
  ["=JOINDRE.TEXTE(\" - \";VRAI;A2:C2) :", ["Assemble les textes de A2 à C2 avec un séparateur en ignorant les cellules vides", "Compte les caractères de A2 à C2", "Coupe le texte en trois", "Convertit le texte en nombre"], 0],
  ["Un nom défini créé dans Formules > Gestionnaire de noms sert à :", ["Renommer le fichier", "Désigner une cellule ou une plage par un nom lisible dans les formules", "Protéger la feuille", "Enregistrer une macro"], 1],
];

const QCM_C2: Q[] = [
  ["Le raccourci Ctrl+L appliqué à une plage de données permet de :", ["L'imprimer", "La convertir en tableau structuré", "La trier", "La verrouiller"], 1],
  ["Un tableau structuré s'agrandit automatiquement :", ["Quand on saisit une nouvelle ligne juste en dessous", "Seulement après une macro", "Jamais", "Seulement si on le renomme"], 0],
  ["Une référence structurée s'écrit par exemple :", ["$B$2:$B$500", "Feuil1!B2", "T_Ventes[Montant]", "B:B"], 2],
  ["Pour imposer une liste de régions dans une colonne, on utilise :", ["La mise en forme conditionnelle", "Le filtre automatique", "Le collage spécial", "Données > Validation des données > Liste"], 3],
  ["Une règle de mise en forme conditionnelle =$F2<AUJOURDHUI() appliquée à tout le tableau colore :", ["Les lignes dont la date de la colonne F est dépassée", "Toute la feuille", "Seulement la cellule F2", "Les cellules vides"], 0],
  ["=UNIQUE(T_Ventes[Client]) renvoie :", ["Le premier client de la liste", "La liste des clients sans doublon, déversée dans les cellules voisines", "Le nombre de clients", "Une erreur si un client apparaît deux fois"], 1],
  ["L'erreur #PROPAGATION! signale :", ["Une division par zéro", "Une référence supprimée", "Que la plage où le résultat doit se déverser n'est pas vide", "Un nom de fonction inconnu"], 2],
  ["Power Query sert principalement à :", ["Créer des graphiques", "Écrire des macros VBA", "Protéger un classeur", "Importer, nettoyer, transformer et combiner des données de façon reproductible"], 3],
  ["Après l'ajout d'un nouveau fichier dans le dossier source, on met à jour une requête Power Query par :", ["Données > Actualiser tout", "Ctrl+Z", "Fichier > Imprimer", "Une nouvelle saisie manuelle"], 0],
  ["Un fichier clients contient la date de naissance des contacts sans utilité commerciale. Selon le principe de minimisation du RGPD, on :", ["La conserve au cas où", "Supprime cette colonne", "La met en couleur", "La déplace dans un onglet masqué"], 1],
];

const QCM_C3: Q[] = [
  ["Avant de créer un tableau croisé dynamique, la source doit être :", ["Composée de cellules fusionnées", "Une liste avec une ligne d'en-têtes, sans ligne ni colonne vide", "Triée par ordre alphabétique", "Protégée par mot de passe"], 1],
  ["On crée un tableau croisé dynamique par :", ["Insertion > Tableau croisé dynamique", "Accueil > Coller", "Révision > Protéger la feuille", "Affichage > Zoom"], 0],
  ["Un champ texte placé dans la zone Valeurs est par défaut :", ["Additionné", "Ignoré", "Compté", "Moyenné"], 2],
  ["Pour afficher chaque région en pourcentage du total, on choisit :", ["Trier de A à Z", "Une mise en forme conditionnelle", "Un champ calculé", "Afficher les valeurs > % du total général"], 3],
  ["Grouper un champ Date dans un tableau croisé permet d'analyser :", ["Par mois, trimestre ou année", "Par couleur de cellule", "Par auteur du fichier", "Par taille de police"], 0],
  ["Un segment sert à :", ["Supprimer des données", "Filtrer un tableau croisé par des boutons cliquables", "Calculer une moyenne", "Changer la source"], 1],
  ["Une chronologie filtre un tableau croisé :", ["Par client", "Par montant", "Par période, sur un champ date", "Par commercial uniquement"], 2],
  ["Après modification des données sources, le tableau croisé se met à jour :", ["Automatiquement à chaque saisie", "Jamais", "Seulement à la fermeture du fichier", "Avec Analyse du tableau croisé dynamique > Actualiser"], 3],
  ["Ajouter plusieurs tables au modèle de données et les relier par un champ commun permet :", ["Un tableau croisé multi-tables sans RECHERCHEX préalable", "De supprimer les doublons", "D'imprimer plus vite", "De protéger les données"], 0],
  ["Un champ calculé dans un tableau croisé :", ["Modifie les données sources", "Crée un calcul à partir d'autres champs du tableau croisé", "Supprime un champ", "Trie les valeurs"], 1],
];

const QCM_C4: Q[] = [
  ["Un indicateur clé pertinent pour la direction de Distrilux est :", ["La couleur du logo", "Le chiffre d'affaires du mois comparé à l'objectif", "Le nombre de feuilles du classeur", "La taille du fichier"], 1],
  ["Pour montrer le chiffre d'affaires et le taux de marge sur un même graphique, on choisit :", ["Un graphique combiné avec axe secondaire", "Un secteur", "Un nuage de points", "Un radar"], 0],
  ["Un graphique en cascade montre :", ["Une répartition en parts", "Une corrélation entre deux variables", "Le passage d'une valeur de départ à une valeur finale par variations successives", "Une carte géographique"], 2],
  ["Les graphiques sparkline sont :", ["Des images importées", "Des graphiques en 3D", "Des tableaux croisés", "De petits graphiques placés dans une cellule pour montrer une tendance"], 3],
  ["Pour qu'un segment filtre plusieurs tableaux croisés d'un tableau de bord, on utilise :", ["Connexions de rapport", "Un copier-coller du segment", "Une macro obligatoire", "Le gestionnaire de noms"], 0],
  ["Un graphique en secteurs est adapté :", ["À une évolution sur 24 mois", "À la répartition d'un total en quelques parts", "À la comparaison de 15 commerciaux", "À une corrélation"], 1],
  ["Protéger la feuille d'un tableau de bord sert à :", ["Chiffrer le fichier", "Empêcher l'ouverture du fichier", "Empêcher la modification des cellules verrouillées et des formules", "Accélérer les calculs"], 2],
  ["Pour empêcher l'ouverture d'un classeur sans mot de passe, on utilise :", ["Révision > Protéger la feuille", "Le masquage des feuilles", "Une police blanche", "Fichier > Informations > Protéger le classeur > Chiffrer avec mot de passe"], 3],
  ["Avant d'exporter un tableau de bord en PDF, on règle d'abord :", ["La zone d'impression et la mise en page", "La validation des données", "Les macros", "Les noms définis"], 0],
  ["Un bon tableau de bord tient en principe :", ["Sur dix onglets", "Sur un écran ou une page, avec quelques indicateurs essentiels", "Dans un seul graphique en 3D", "Dans la feuille des données brutes"], 1],
];

const QCM_C5: Q[] = [
  ["Pour enregistrer une macro, on affiche l'onglet :", ["Insertion", "Développeur", "Mise en page", "Données"], 1],
  ["Un classeur contenant des macros s'enregistre au format :", [".xlsm", ".xlsx", ".csv", ".pdf"], 0],
  ["L'option « Utiliser les références relatives » permet :", ["D'accélérer la macro", "De chiffrer le code", "De rejouer les actions à partir de la cellule active", "De supprimer la macro"], 2],
  ["Le code d'une macro enregistrée se lit dans :", ["Le gestionnaire de noms", "Power Query", "La barre d'état", "L'éditeur Visual Basic, ouvert par Alt+F11"], 3],
  ["En VBA, l'instruction Range(\"A1\").Value = \"Total\" :", ["Écrit Total dans la cellule A1", "Efface la cellule A1", "Sélectionne la feuille Total", "Trie la colonne A"], 0],
  ["Une macro contenue dans un fichier téléchargé depuis internet est par défaut, dans Microsoft 365 :", ["Exécutée sans avertissement", "Bloquée, avec un bandeau de risque de sécurité", "Convertie en formule", "Supprimée du fichier"], 1],
  ["Avant d'activer les macros d'un fichier, on vérifie surtout :", ["Sa taille", "Sa couleur", "Sa provenance et son expéditeur", "Le nombre d'onglets"], 2],
  ["Pour lancer une macro d'un clic, on peut :", ["La renommer", "La copier dans Word", "Masquer la feuille", "L'affecter à un bouton ou à une forme"], 3],
  ["Une macro ne s'annule pas avec Ctrl+Z ; on la teste donc :", ["Sur une copie du fichier", "Jamais", "Calcul désactivé", "Après avoir supprimé les données"], 0],
  ["Un nom de macro conforme aux bonnes pratiques est :", ["Macro1", "MiseEnFormeExport, explicite et sans espace", "Mise en forme export, avec des espaces", "123"], 1],
];

export const EXC21_QCM_COMPETENCES: AIContentExercise[] = [
  qcmExercice("QCM C1 — Exploiter les fonctions avancées", QCM_C1),
  qcmExercice("QCM C2 — Fiabiliser et préparer les données", QCM_C2),
  qcmExercice("QCM C3 — Analyser avec les tableaux croisés dynamiques", QCM_C3),
  qcmExercice("QCM C4 — Construire un tableau de bord", QCM_C4),
  qcmExercice("QCM C5 — Automatiser des tâches répétitives", QCM_C5),
];

/**
 * Ordre volontaire : les 10 mises en situation d'abord (diagnostic puis C1 à C5), alignées sur les
 * 10 questions de positionnement et sur les copies de `excelPerf21hHumanized.ts` ; les 5 QCM ensuite.
 */
export const EXC21_EXERCICES_COMPLETS: AIContentExercise[] = [...EXC21_EXERCICES, ...EXC21_QCM_COMPETENCES];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Excel perfectionnement : fonctions avancées, tableaux croisés dynamiques et tableaux de bord »</strong> : organisation de la formation à distance, compétences C1 à C5 et évaluation finale ; quiz et cas pratiques corrigés pour chaque chapitre ; fil rouge Distrilux (entreprise fictive).</li>
  <li><strong>Fichiers d'exercices</strong> envoyés avant chaque journée (Distrilux_Ventes.xlsx, Distrilux_Clients.xlsx, dossier d'exports CSV, Distrilux_Rapport.xlsm) et <strong>fichiers corrigés</strong> transmis après chaque séquence.</li>
  <li><strong>Cahier d'exercices</strong> : test de positionnement, 10 mises en situation (diagnostic de départ puis C1 à C5) ; <strong>corrigés formateur</strong> remis après correction.</li>
  <li><strong>5 QCM de 10 questions</strong>, un par compétence (C1 à C5), corrigés en séance.</li>
  <li><strong>Grille d'évaluation du cas pratique final</strong> et grille d'autoévaluation, critères par compétence.</li>
  <li><strong>Aide-mémoire</strong> : fonctions avancées en français avec leur syntaxe, raccourcis clavier, check-list d'un classeur fiable, équivalents pour Excel 2016-2019, plan d'action individuel à 30, 60 et 90 jours.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Classe virtuelle</strong> : Google Meet ou Zoom (lien envoyé avec la convocation), partage d'écran du formateur et des stagiaires, salles de sous-groupes, conversation écrite pour les questions.</li>
  <li><strong>Poste du stagiaire</strong> : ordinateur avec Microsoft 365 ou Excel 2021 (ou plus récent), connexion internet stable, webcam, micro-casque, second écran conseillé ; équivalents fournis pour Excel 2016-2019.</li>
  <li><strong>Fonctions travaillées</strong> : RECHERCHEX, INDEX/EQUIV, SI.CONDITIONS, SOMME.SI.ENS, FILTRE, TRIER, UNIQUE, Power Query, tableaux croisés dynamiques et modèle de données, graphiques combinés, en cascade et sparklines, enregistreur de macros et éditeur Visual Basic.</li>
  <li><strong>Jeux de données fictifs</strong> : 14 200 lignes de ventes, 1 850 clients, 2 400 articles et 12 exports mensuels de Distrilux, sans aucune donnée réelle.</li>
  <li><strong>Émargement électronique</strong> par demi-journée et relevé des temps de connexion.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>Microsoft Support — Excel</strong> : <a href="https://support.microsoft.com/fr-fr/excel">https://support.microsoft.com/fr-fr/excel</a> — aide officielle, fiches des fonctions en français, tutoriels.</li>
  <li><strong>Microsoft Support — fonction RECHERCHEX</strong> : <a href="https://support.microsoft.com/fr-fr/office/fonction-recherchex-b7fd680e-6d10-43e6-84f9-88eae8bf5929">https://support.microsoft.com/fr-fr/office/fonction-recherchex-b7fd680e-6d10-43e6-84f9-88eae8bf5929</a> — syntaxe, arguments et exemples.</li>
  <li><strong>Microsoft Learn — documentation Power Query</strong> : <a href="https://learn.microsoft.com/fr-fr/power-query/">https://learn.microsoft.com/fr-fr/power-query/</a> — connecteurs, transformations, fusion de requêtes.</li>
  <li><strong>Microsoft Learn — macros bloquées dans les fichiers provenant d'internet</strong> : <a href="https://learn.microsoft.com/fr-fr/microsoft-365-apps/security/internet-macros-blocked">https://learn.microsoft.com/fr-fr/microsoft-365-apps/security/internet-macros-blocked</a> — comportement par défaut et conduite à tenir.</li>
  <li><strong>CNIL — RGPD : passer à l'action</strong> : <a href="https://www.cnil.fr/fr/rgpd-passer-a-laction">https://www.cnil.fr/fr/rgpd-passer-a-laction</a> — minimisation, durées de conservation et sécurité des fichiers contenant des données personnelles.</li>
  <li><strong>Cybermalveillance.gouv.fr</strong> : <a href="https://www.cybermalveillance.gouv.fr/">https://www.cybermalveillance.gouv.fr/</a> — pièces jointes piégées et bonnes pratiques de sécurité.</li>
</ul>`;

const EXC21_VIDEOS = [
  { title: "RECHERCHEX : la fonction de recherche d'Excel", description: "Remplacer RECHERCHEV, chercher à gauche, gérer les valeurs absentes.", url: "https://www.youtube.com/results?search_query=RECHERCHEX+Excel+tutoriel+fran%C3%A7ais" },
  { title: "INDEX et EQUIV expliqués", description: "La combinaison compatible avec toutes les versions d'Excel.", url: "https://www.youtube.com/results?search_query=INDEX+EQUIV+Excel+fran%C3%A7ais" },
  { title: "SOMME.SI.ENS et NB.SI.ENS", description: "Agréger selon plusieurs critères.", url: "https://www.youtube.com/results?search_query=SOMME.SI.ENS+NB.SI.ENS+Excel" },
  { title: "Tableaux structurés dans Excel", description: "Ctrl+L, références structurées et plages qui s'étendent seules.", url: "https://www.youtube.com/results?search_query=tableau+structur%C3%A9+Excel+Ctrl+L+r%C3%A9f%C3%A9rences+structur%C3%A9es" },
  { title: "FILTRE, TRIER et UNIQUE", description: "Les fonctions matricielles dynamiques de Microsoft 365.", url: "https://www.youtube.com/results?search_query=Excel+FILTRE+TRIER+UNIQUE+fonctions+dynamiques" },
  { title: "Débuter avec Power Query", description: "Combiner les fichiers d'un dossier et actualiser.", url: "https://www.youtube.com/results?search_query=Power+Query+Excel+combiner+fichiers+dossier+d%C3%A9butant" },
  { title: "Tableaux croisés dynamiques pas à pas", description: "Création, regroupements, pourcentages, segments et chronologies.", url: "https://www.youtube.com/results?search_query=tableau+crois%C3%A9+dynamique+Excel+segments+chronologie" },
  { title: "Construire un tableau de bord dans Excel", description: "Indicateurs, graphiques combinés et segments connectés.", url: "https://www.youtube.com/results?search_query=tableau+de+bord+Excel+segments+connect%C3%A9s+KPI" },
  { title: "Enregistrer une macro dans Excel", description: "Onglet Développeur, références relatives et bouton.", url: "https://www.youtube.com/results?search_query=enregistrer+une+macro+Excel+r%C3%A9f%C3%A9rences+relatives" },
  { title: "Aide officielle Excel", description: "Fiches des fonctions et tutoriels Microsoft Support.", url: "https://support.microsoft.com/fr-fr/excel" },
];

export const EXC21_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: EXC21_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: EXC21_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement début / fin
// ---------------------------------------------------------------------------
export const EXC21_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Dans Excel, une formule commence par :", options: ["=", "#", "@", "!"], correctIndex: 0 },
  { question: "=SOMME(B2:B10) calcule :", options: ["La moyenne de B2 à B10", "Le total des cellules B2 à B10", "Le nombre de cellules de B2 à B10", "Le maximum de B2 à B10"], correctIndex: 1 },
  { question: "Pour trier un tableau par montant décroissant, on utilise :", options: ["Révision > Orthographe", "Insertion > Image", "Données > Trier", "Fichier > Imprimer"], correctIndex: 2 },
  { question: "Le symbole $ dans $B$2 :", options: ["Affiche un montant en dollars", "Supprime la cellule", "Masque la valeur", "Fige la référence lors de la recopie de la formule"], correctIndex: 3 },
  { question: "RECHERCHEX ou RECHERCHEV servent à :", options: ["Retrouver une information dans un tableau à partir d'une valeur connue", "Faire une somme", "Insérer une image", "Mettre un texte en gras"], correctIndex: 0 },
  { question: "Un tableau croisé dynamique permet de :", options: ["Dessiner un plan", "Synthétiser et analyser rapidement une liste de données", "Écrire un courrier", "Envoyer un mail"], correctIndex: 1 },
  { question: "La mise en forme conditionnelle :", options: ["Change la police par défaut", "Supprime des lignes", "Colore automatiquement des cellules selon une règle", "Protège la feuille"], correctIndex: 2 },
  { question: "Un tableau de bord sert à :", options: ["Stocker toutes les données brutes", "Remplacer la comptabilité", "Imprimer des factures", "Suivre quelques indicateurs clés d'un coup d'œil"], correctIndex: 3 },
  { question: "Une macro est :", options: ["Une suite d'actions enregistrées que l'on peut rejouer", "Un type de graphique", "Un format de cellule", "Un format de date"], correctIndex: 0 },
  { question: "Un fichier Excel contenant les noms et téléphones des clients :", options: ["Peut être envoyé à tout le monde", "Contient des données personnelles à protéger au titre du RGPD", "N'est soumis à aucune règle", "Doit être imprimé chaque semaine"], correctIndex: 1 },
];

export const EXC21_QCM_FIN: AIQCMQuestion[] = [
  { question: "Pour ramener le nom d'un client à partir de son code, la formule la plus robuste est :", options: ["=RECHERCHEX(F2;T_Clients[Code];T_Clients[Nom];\"Inconnu\")", "=SOMME(F2)", "=NB(T_Clients[Code])", "=CONCAT(F2)"], correctIndex: 0 },
  { question: "SOMME.SI.ENS additionne :", options: ["Toutes les cellules d'une plage", "Les valeurs qui respectent tous les critères indiqués", "Les valeurs d'un seul critère au choix", "Les cellules colorées"], correctIndex: 1 },
  { question: "Une liste déroulante se crée par :", options: ["Insertion > Liste", "Accueil > Fusionner", "Données > Validation des données", "Affichage > Figer les volets"], correctIndex: 2 },
  { question: "=TRIER(FILTRE(T_Ventes;T_Ventes[Région]=\"Nord\");4;-1) :", options: ["Supprime les ventes du Nord", "Compte les ventes du Nord", "Trie toute la feuille", "Extrait les ventes du Nord, triées sur la 4e colonne en ordre décroissant"], correctIndex: 3 },
  { question: "Pour afficher le chiffre d'affaires par trimestre dans un tableau croisé, on :", options: ["Groupe le champ Date par trimestres", "Ajoute une colonne saisie à la main", "Utilise RECHERCHEV", "Trie le tableau croisé"], correctIndex: 0 },
  { question: "Un segment relié à plusieurs tableaux croisés par les connexions de rapport :", options: ["Ne filtre que le premier", "Filtre tous les tableaux croisés reliés", "Supprime les filtres", "Crée une macro"], correctIndex: 1 },
  { question: "Pour montrer l'écart entre chiffre d'affaires réalisé et objectif mois par mois, on choisit plutôt :", options: ["Un secteur en 3D", "Un nuage de points", "Un histogramme groupé ou un graphique combiné", "Un radar"], correctIndex: 2 },
  { question: "Révision > Protéger la feuille :", options: ["Chiffre le fichier", "Empêche l'ouverture du fichier", "Supprime les formules", "Empêche la modification des cellules verrouillées"], correctIndex: 3 },
  { question: "Un classeur contenant des macros s'enregistre en :", options: [".xlsm", ".xlsx", ".docx", ".csv"], correctIndex: 0 },
  { question: "Avant d'activer les macros d'un fichier reçu par mail, on :", options: ["Les active sans regarder", "Vérifie la provenance et ne les active que si la source est sûre", "Transfère le fichier aux collègues", "Renomme le fichier"], correctIndex: 1 },
];

export const EXC21_EVAL_PACK: AIEvalPack = {
  qcmDebut: EXC21_QCM_DEBUT,
  qcmFin: EXC21_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin du jour 2) — les ventes du troisième trimestre de Distrilux",
    contexte:
      "Cas fictif. Olivier BERTIN, directeur commercial de Distrilux, reçoit trois exports CSV (juillet, août, septembre) et le fichier clients. Il veut savoir quels segments de clientèle et quelles familles d'articles ont porté le chiffre d'affaires du trimestre, sans erreur de rapprochement et sans exposer de données personnelles inutiles.",
    questions: [
      { question: "Comment consolidez-vous les trois exports de façon reproductible ?", reponseAttendue: "Power Query : Données > Obtenir des données > À partir d'un dossier, combinaison des trois fichiers, types de données corrigés, colonnes inutiles supprimées, chargement dans un tableau ; le trimestre suivant, il suffit de déposer les nouveaux fichiers et d'actualiser.", points: 5 },
      { question: "Comment rattachez-vous le segment de chaque client à ses ventes, et que faites-vous des codes absents ?", reponseAttendue: "Fusion des requêtes sur le code client dans Power Query, ou =RECHERCHEX([@[Code client]];T_Clients[Code client];T_Clients[Segment];\"À vérifier\") ; les codes absents sont listés avec FILTRE et corrigés à la source, jamais masqués par SIERREUR sans analyse.", points: 5 },
      { question: "Quel tableau croisé construisez-vous pour répondre à la question du directeur ?", reponseAttendue: "Segment en lignes, famille en colonnes, somme du montant HT en valeurs, affichage en % du total général, date groupée par mois, segment ou chronologie pour filtrer ; totaux contrôlés par SOMME.SI.ENS.", points: 5 },
      { question: "Quelles données retirez-vous avant d'envoyer le fichier au directeur, et comment l'envoyez-vous ?", reponseAttendue: "Les noms, téléphones et mails des contacts ne sont pas nécessaires à l'analyse : ils sont retirés au titre de la minimisation prévue par le RGPD ; envoi par lien vers un dossier partagé à accès restreint ou fichier chiffré par mot de passe, avec la seule synthèse utile.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale interne — cas pratique Distrilux complet observé avec grille et QCM de fin (jour 3)",
    exercices: [
      {
        titre: "Partie 1 — Formules de recherche, conditions et dates (C1)",
        consigne: "Dans le fichier d'évaluation (fictif), complétez la table des commandes : raison sociale et segment du client, prix et montant HT, remise selon les règles données, date d'échéance à 30 jours fin de mois et retard de paiement.",
        reponseAttendue: "RECHERCHEX ou INDEX/EQUIV avec gestion des codes absents, SI.CONDITIONS avec ET/OU dans le bon ordre, références absolues ou noms définis pour les taux, FIN.MOIS et AUJOURDHUI justes, totaux de contrôle concordants. Critères de la grille : exactitude, robustesse à la recopie, lisibilité.",
        points: 20,
      },
      {
        titre: "Partie 2 — Données fiabilisées et préparées (C2)",
        consigne: "Transformez les données en tableaux structurés, ajoutez les listes déroulantes et les contrôles de saisie demandés, signalez les retards par une mise en forme conditionnelle, supprimez les doublons et intégrez l'export du mois avec Power Query.",
        reponseAttendue: "Tableaux nommés, références structurées, validations avec messages, règle de mise en forme à formule appliquée à la ligne, doublons traités sur une copie, requête Power Query actualisable, colonnes de données personnelles inutiles supprimées. Critères de la grille : fiabilité, reproductibilité, conformité.",
        points: 20,
      },
      {
        titre: "Partie 3 — Analyse par tableaux croisés dynamiques (C3)",
        consigne: "Construisez les tableaux croisés qui répondent aux trois questions de la direction (chiffre d'affaires par famille et par trimestre, part de chaque segment, meilleurs commerciaux) et un graphique croisé dynamique.",
        reponseAttendue: "Tableaux croisés justes, dates groupées, pourcentages adaptés, filtre des premiers éléments, segments ou chronologie, modèle de données si plusieurs tables, graphique lisible, analyse écrite chiffrée et vérifiée. Critères de la grille : pertinence, exactitude, interprétation.",
        points: 20,
      },
      {
        titre: "Partie 4 — Tableau de bord protégé et diffusable (C4)",
        consigne: "Assemblez un tableau de bord d'une page : 5 à 6 indicateurs, graphiques adaptés, segments connectés, protection, mise en page et export PDF.",
        reponseAttendue: "Indicateurs justifiés et calculés depuis la feuille de calculs, graphique combiné ou en cascade bien choisi, sparklines, segments reliés par les connexions de rapport, feuilles protégées avec cellules de saisie déverrouillées, PDF d'une page avec date de mise à jour. Critères de la grille : lisibilité, cohérence, sécurité.",
        points: 20,
      },
      {
        titre: "Partie 5 — Macro de mise en forme, puis QCM de fin (C5)",
        consigne: "Enregistrez une macro qui met en forme l'export mensuel, enregistrez le classeur au bon format, modifiez une instruction dans l'éditeur Visual Basic, affectez la macro à un bouton et expliquez les règles de sécurité ; répondez ensuite au QCM de fin.",
        reponseAttendue: "Macro nommée et fonctionnelle sur un nouvel export, références relatives utilisées à bon escient, classeur .xlsm, instruction modifiée et commentée, bouton opérationnel, règles de sécurité exactes (provenance, macros d'internet bloquées par défaut, test sur une copie). Critères de la grille : fonctionnement, compréhension du code, prudence.",
        points: 20,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pack veille
// ---------------------------------------------------------------------------
export const EXC21_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://www.cnil.fr/fr/rgpd-passer-a-laction",
      titreLien: "CNIL — RGPD : passer à l'action",
      titre: "Données personnelles dans les fichiers Excel : minimisation, durée de conservation et sécurité",
      date: "Juillet 2026",
      commentaire: "Les fichiers clients, prospects et salariés tenus sous Excel sont des traitements de données personnelles : seules les données nécessaires à la finalité sont conservées, pendant une durée définie, et l'accès au fichier est limité. Les fiches pratiques de la CNIL servent de référence pour les colonnes à supprimer et le partage des classeurs.",
      exploitation: "Preuve : fiche mémo datée archivée au dossier Qualiopi. Action : mise à jour de l'exercice 4 (fichier clients) et de la question 4 du cas pratique intermédiaire.",
    },
    {
      lien: "https://www.cnil.fr/fr/reglement-europeen-protection-donnees",
      titreLien: "CNIL — le règlement général sur la protection des données",
      titre: "Rappel des principes du RGPD applicables aux tableaux de suivi et aux tableaux de bord diffusés",
      date: "Juin 2026",
      commentaire: "Le règlement (UE) 2016/679 impose une finalité déterminée, la minimisation, l'exactitude, une durée de conservation limitée et la sécurité des données. Un tableau de bord diffusé à toute une équipe ne doit pas contenir de liste nominative inutile.",
      exploitation: "Preuve : note de veille datée. Action : actualisation de l'exercice 9 (diffusion du tableau de bord) et de la check-list « classeur fiable ».",
    },
    {
      lien: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      titreLien: "EUR-Lex — règlement (UE) 2016/679",
      titre: "Texte officiel du RGPD : article 5 (principes) et article 32 (sécurité du traitement)",
      date: "Mai 2026",
      commentaire: "Lecture des articles cités en formation pour justifier la protection et le chiffrement des classeurs contenant des données personnelles, ainsi que la suppression des colonnes inutiles.",
      exploitation: "Preuve : extrait archivé. Action : mise à jour du chapitre 4 du support (protection des données dans les fichiers).",
    },
    {
      lien: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072050/",
      titreLien: "Légifrance — Code du travail",
      titre: "Formation à distance : article D6313-3-1 (assistance technique et pédagogique, évaluations) et article L6353-1 (attestation de fin de formation)",
      date: "Avril 2026",
      commentaire: "La formation ouverte ou à distance suppose une assistance technique et pédagogique, une information sur les activités à réaliser et leur durée, et des évaluations qui jalonnent ou concluent l'action ; l'attestation remise en fin de formation mentionne les objectifs, la nature, la durée et les résultats de l'évaluation des acquis.",
      exploitation: "Preuve : note de veille datée. Action : vérification du protocole de classe virtuelle (test technique, émargement électronique par demi-journée, relevé de connexion) et du modèle d'attestation.",
    },
  ],
  metier: [
    {
      lien: "https://www.francetravail.fr/",
      titreLien: "France Travail",
      titre: "Excel dans les offres d'emploi d'assistant, de gestionnaire et de comptable",
      date: "Août 2026",
      commentaire: "Relevé des compétences Excel demandées dans les offres d'emploi administratives, comptables et commerciales : tableaux croisés dynamiques, fonctions de recherche et tableaux de bord reviennent le plus souvent.",
      exploitation: "Preuve : extraction datée. Action : ajustement des exemples métiers du chapitre 1 et des objectifs du plan d'action individuel.",
    },
    {
      lien: "https://www.apec.fr/",
      titreLien: "Apec",
      titre: "Fonctions support et contrôle de gestion : outils de reporting attendus des cadres",
      date: "Juillet 2026",
      commentaire: "Fiches métiers et études sur le contrôle de gestion et les fonctions support : Excel reste l'outil de base du reporting, souvent associé à Power Query et à des outils de visualisation.",
      exploitation: "Preuve : note de veille. Action : enrichissement des indicateurs proposés dans l'exercice 8.",
    },
    {
      lien: "https://www.francenum.gouv.fr/",
      titreLien: "France Num",
      titre: "Piloter son activité avec des tableaux de bord : guides pour les TPE/PME",
      date: "Juin 2026",
      commentaire: "Guides publics sur le pilotage par indicateurs et la numérisation de la gestion des TPE/PME, utilisés pour les exemples d'indicateurs et la démarche de choix des KPI.",
      exploitation: "Preuve : extrait daté. Action : actualisation de la séquence « choisir ses indicateurs » du jour 3.",
    },
    {
      lien: "https://pix.fr/",
      titreLien: "Pix",
      titre: "Cadre de référence des compétences numériques : traitement de données dans un tableur",
      date: "Mai 2026",
      commentaire: "Le service public Pix décrit les compétences numériques de référence, dont le traitement de données dans un tableur ; il sert de repère pour situer le niveau des stagiaires au positionnement.",
      exploitation: "Preuve : synthèse archivée. Action : ajustement des questions du QCM de positionnement de début.",
    },
  ],
  technologique: [
    {
      lien: "https://learn.microsoft.com/fr-fr/microsoft-365-apps/security/internet-macros-blocked",
      titreLien: "Microsoft Learn — macros bloquées par défaut",
      titre: "Les macros VBA des fichiers provenant d'internet sont bloquées par défaut dans Microsoft 365",
      date: "Août 2026",
      commentaire: "Un fichier téléchargé ou reçu en pièce jointe porte une marque d'origine internet ; ses macros sont bloquées avec un bandeau de risque de sécurité. La conduite à tenir (vérifier la provenance, emplacements approuvés) est enseignée au chapitre 7.",
      exploitation: "Preuve : journal de veille. Action : mise à jour de l'exercice 10 et du QCM C5.",
    },
    {
      lien: "https://learn.microsoft.com/fr-fr/lifecycle/end-of-support/end-of-support-2025",
      titreLien: "Microsoft Learn — fin de support 2025",
      titre: "Fin du support d'Office 2016 et d'Office 2019 le 14 octobre 2025",
      date: "Juillet 2026",
      commentaire: "Ces versions ne reçoivent plus de mises à jour de sécurité ; les stagiaires qui les utilisent encore sont informés, et les équivalents des fonctions récentes (RECHERCHEX, FILTRE) restent montrés tant que ces versions sont présentes en entreprise.",
      exploitation: "Preuve : note de veille. Action : mise à jour du test technique préalable et de la fiche des équivalents Excel 2016-2019.",
    },
    {
      lien: "https://learn.microsoft.com/fr-fr/power-query/",
      titreLien: "Microsoft Learn — Power Query",
      titre: "Évolutions des connecteurs et des transformations de Power Query",
      date: "Juin 2026",
      commentaire: "Suivi de la documentation officielle : nouveaux connecteurs, profilage des colonnes, fusion de requêtes ; les démonstrations du jour 2 sont alignées sur l'interface actuelle.",
      exploitation: "Preuve : synthèse archivée. Action : mise à jour des captures et des étapes de l'exercice 5.",
    },
    {
      lien: "https://support.microsoft.com/fr-fr/excel",
      titreLien: "Microsoft Support — Excel",
      titre: "Nouveautés d'Excel dans Microsoft 365 : Copilot, Python dans Excel, fonctions récentes",
      date: "Septembre 2026",
      commentaire: "Veille sur les fonctions récemment ajoutées à Excel pour Microsoft 365 et sur l'assistant Copilot ; elles sont présentées comme des ouvertures, en rappelant que les formules et les analyses proposées doivent être vérifiées.",
      exploitation: "Preuve : journal de veille. Action : actualisation de la boîte à outils du chapitre 9.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedEXC21AICaches(f: FormationInfo = FORMATION_EXC21): void {
  try {
    setCachedContentPack(f, EXC21_CONTENT_PACK);
    setCachedEvalPack(f, EXC21_EVAL_PACK);
    setCachedVeillePack(f, EXC21_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
