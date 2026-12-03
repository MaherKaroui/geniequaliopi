// ---------------------------------------------------------------------------
// « Excel perfectionnement : fonctions avancées, tableaux croisés dynamiques et tableaux de bord – 21 h »
// — moteur de réponses HUMANISÉES
// Formation professionnelle non certifiante : évaluation interne + attestation de fin de formation.
// 100 % statique (aucun appel IA / réseau).
// Chaque stagiaire reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par stagiaire (besoin, objectif, projet, attentes de
//     l'employeur…), puis parcours / diplôme, handicap et disponibilités tirés à part
//   • test de positionnement de DÉBUT (10 questions ouvertes : diagnostic puis C1 à C5, 12 variantes)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées, 12 variantes)
//   • mises en situation (copie du stagiaire, 8 productions par exercice + bilan personnel)
// Le choix suit le rang du stagiaire dans la session par une permutation : deux stagiaires
// d'un même groupe (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// Les entreprises, les fichiers et les chiffres cités dans les copies sont fictifs.
// ---------------------------------------------------------------------------

const normalize = (s: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour la formation exemple « Excel perfectionnement : fonctions avancées, tableaux croisés
 * dynamiques et tableaux de bord – 21 h ». L'intitulé normalisé (minuscules, sans accents) doit
 * contenir « excel » et « perfectionnement » ou « tableaux croises dynamiques ». L'ancien exemple
 * « Excel Professionnel – Niveau Avancé » et la bureautique générale ne sont pas concernés.
 */
export function isEXC21Formation(intitule?: string, code?: string): boolean {
  void code;
  const t = normalize(intitule || "").toLowerCase();
  if (!/\bexcel\b/.test(t)) return false;
  return t.includes("perfectionnement") || t.includes("tableaux croises dynamiques");
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function exc21Seed(nom?: string, prenom?: string): number {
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

/**
 * {e} → e au féminin ; {ne} → ne ; {le} → le ; {/rice} → rice (sinon eur) ; {if} → ive (sinon if) ;
 * {er} → ère (sinon er) ; {eur} → euse (sinon eur) ; {eux} → euse (sinon eux)
 */
function accorder(txt: string, fem: boolean): string {
  return txt
    .replace(/\{er\}/g, fem ? "ère" : "er")
    .replace(/\{eur\}/g, fem ? "euse" : "eur")
    .replace(/\{eux\}/g, fem ? "euse" : "eux")
    .replace(/\{\/rice\}/g, fem ? "rice" : "eur")
    .replace(/\{if\}/g, fem ? "ive" : "if")
    .replace(/\{ne\}/g, fem ? "ne" : "")
    .replace(/\{le\}/g, fem ? "le" : "")
    .replace(/\{e\}/g, fem ? "e" : "");
}

const PAS = [1, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59];
const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));

/**
 * Rang dans une banque de n réponses : permutation de l'indice du stagiaire.
 * Pour n stagiaires consécutifs, les n rangs sont tous différents ; `sel` change le pas
 * et le décalage, ce qui décorrèle les questions (et les champs) entre eux.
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
  typeof idx === "number" && idx >= 0 ? idx : exc21Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// diagnostic, C1 recherche et logique, C1 conditions, texte et dates, C2 fiabiliser les données,
// C2 FILTRE / TRIER / UNIQUE et Power Query, C3 tableau croisé dynamique, C3 segments et modèle de
// données, C4 construire le tableau de bord, C4 protéger et diffuser, C5 macros
// ---------------------------------------------------------------------------
export const EXC21_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Quels fichiers Excel utilisez-vous au quotidien, combien de temps y passez-vous et quelles difficultés rencontrez-vous ?", reponseAttendue: "Fichiers principaux et temps estimé (suivi des ventes, relances, reporting, stocks), version d'Excel utilisée, fonctions maîtrisées ou non, difficultés concrètes (erreurs, doublons, copier-coller, lenteur), données personnelles présentes dans les fichiers." },
    { question: "Comment retrouvez-vous une information d'un tableau à l'autre, par exemple le nom d'un client à partir de son code ?", reponseAttendue: "Fonction de recherche plutôt que copier-coller : RECHERCHEX (ou RECHERCHEV en correspondance exacte, ou INDEX/EQUIV) ; gestion des valeurs absentes ; références absolues ou tableaux structurés pour recopier la formule sans erreur." },
    { question: "Comment calculez-vous un total selon plusieurs critères, ou une date d'échéance, dans Excel ?", reponseAttendue: "SOMME.SI.ENS, NB.SI.ENS ou MOYENNE.SI.ENS avec des critères en références mixtes ; fonctions de dates (FIN.MOIS, AUJOURDHUI, NB.JOURS.OUVRES, DATEDIF) ; fonctions texte pour découper ou assembler ; SIERREUR après analyse de l'erreur." },
    { question: "Comment évitez-vous les erreurs de saisie et les doublons dans un fichier partagé ?", reponseAttendue: "Tableau structuré (Ctrl+L), listes déroulantes et contrôles par la validation des données, mise en forme conditionnelle pour signaler les anomalies, suppression des doublons sur une copie, nettoyage des textes ; minimisation des données personnelles." },
    { question: "Comment regroupez-vous des données venant de plusieurs fichiers ou exports, et connaissez-vous FILTRE, TRIER ou Power Query ?", reponseAttendue: "Power Query pour importer, nettoyer, combiner et actualiser des exports de façon reproductible ; FILTRE, TRIER et UNIQUE pour extraire dynamiquement ; équivalents pour les anciennes versions d'Excel." },
    { question: "Avez-vous déjà utilisé un tableau croisé dynamique ? Pour quoi faire ?", reponseAttendue: "Source propre en liste ou en tableau structuré, Insertion > Tableau croisé dynamique, champs en lignes, colonnes et valeurs, regroupements par dates ou par tranches, pourcentages, actualisation après modification." },
    { question: "Comment filtrez-vous ou croisez-vous une analyse sur plusieurs tables, par exemple ventes, clients et articles ?", reponseAttendue: "Segments et chronologies pour filtrer ; modèle de données et relations entre les tables pour un tableau croisé multi-tables ; champ calculé ; graphique croisé dynamique." },
    { question: "Comment présentez-vous vos chiffres à votre responsable ou à vos clients ?", reponseAttendue: "Tableau de bord d'une page : quelques indicateurs clés avec objectif et écart, graphiques adaptés (combiné, cascade, sparklines), segments connectés, mise en page sobre, date de mise à jour." },
    { question: "Comment protégez-vous et partagez-vous un classeur contenant des formules ou des données personnelles ?", reponseAttendue: "Protection de la feuille avec cellules de saisie déverrouillées, protection de la structure du classeur, chiffrement par mot de passe si nécessaire, partage avec des droits adaptés, données personnelles limitées au nécessaire, export PDF pour la diffusion." },
    { question: "Avez-vous déjà utilisé une macro, et comment automatiseriez-vous une tâche que vous refaites chaque semaine ?", reponseAttendue: "Enregistreur de macros dans l'onglet Développeur, références relatives, classeur .xlsm, lecture du code VBA, bouton, test sur une copie, prudence avec les macros de provenance inconnue." },
  ],
  fin: [
    { question: "Présentez le diagnostic de vos fichiers et de vos pratiques Excel, et les priorités que vous en tirez.", reponseAttendue: "Huit fichiers et temps estimés, fonctions classées par niveau de maîtrise, deux problèmes récurrents et leurs causes, données personnelles repérées et mode de partage, 3 forces, 3 points de vigilance et 3 priorités reliées aux compétences C1 à C5." },
    { question: "Expliquez comment vous reliez deux tables avec RECHERCHEX ou INDEX/EQUIV, et les limites de RECHERCHEV.", reponseAttendue: "RECHERCHEX(valeur;plage cherchée;plage renvoyée;si non trouvé) en correspondance exacte ; INDEX/EQUIV avec 0 pour les versions anciennes ; limites de RECHERCHEV : colonne de recherche en premier, numéro de colonne en dur, correspondance approximative par défaut." },
    { question: "Comment utilisez-vous SOMME.SI.ENS, les fonctions texte et les fonctions de dates dans votre suivi ?", reponseAttendue: "SOMME.SI.ENS, NB.SI.ENS et MOYENNE.SI.ENS avec références mixtes et total de contrôle ; GAUCHE, STXT, JOINDRE.TEXTE, TEXTE ; FIN.MOIS, AUJOURDHUI, NB.JOURS.OUVRES, DATEDIF ; SIERREUR et audit des formules." },
    { question: "Comment fiabilisez-vous un fichier partagé : tableau structuré, validation des données, mise en forme conditionnelle, doublons ?", reponseAttendue: "Tableau structuré nommé et références structurées, listes déroulantes et contrôles de saisie avec messages, mise en forme conditionnelle à formule sur la ligne, doublons traités sur une copie, textes nettoyés, colonnes de données personnelles inutiles supprimées." },
    { question: "Comment extrayez-vous des données avec FILTRE, TRIER, UNIQUE et consolidez-vous des exports avec Power Query ?", reponseAttendue: "TRIER(FILTRE(…)) et UNIQUE avec plage de déversement libre ; Power Query : à partir d'un dossier, types, colonnes inutiles supprimées, fusion avec une table de référence, chargement, Actualiser tout ; équivalents pour Excel 2016-2019." },
    { question: "Comment construisez-vous et lisez-vous un tableau croisé dynamique (regroupements, pourcentages) ?", reponseAttendue: "Source en tableau structuré, champs en lignes, colonnes et valeurs, dates groupées par mois et trimestres, tranches, % du total, filtre des premiers éléments, actualisation, analyse chiffrée vérifiée." },
    { question: "Comment utilisez-vous les segments, les chronologies et le modèle de données dans vos analyses ?", reponseAttendue: "Segments et chronologie reliés, tables ajoutées au modèle de données avec relations sur les codes, champ calculé ou mesure, graphique croisé dynamique lisible, LIREDONNEESTABCROISDYNAMIQUE pour réutiliser une valeur." },
    { question: "Quels indicateurs et quels graphiques retenez-vous pour votre tableau de bord, et pourquoi ?", reponseAttendue: "Cinq à six indicateurs avec formule, source, objectif et seuil ; graphique combiné avec axe secondaire, cascade, sparklines ; segments connectés ; feuilles Données, Calculs et Tableau de bord séparées ; mise en page lisible." },
    { question: "Comment avez-vous protégé, partagé et exporté votre tableau de bord, et que contrôlez-vous avant de le diffuser ?", reponseAttendue: "Cellules de saisie déverrouillées puis feuille protégée, structure du classeur protégée, chiffrement si nécessaire, partage avec droits adaptés, aucune liste nominative inutile, PDF d'une page, check-list avant diffusion." },
    { question: "Présentez la macro que vous avez enregistrée et les règles de sécurité que vous appliquez.", reponseAttendue: "Onglet Développeur, macro nommée, références relatives, classeur .xlsm, code lu et modifié dans l'éditeur Visual Basic, bouton, test sur une copie ; macros des fichiers d'internet bloquées par défaut, provenance vérifiée, emplacements approuvés." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// Le score suit le contenu : 0 = ne sait pas ou se trompe, 0,5 = notion partielle, 1 = juste.
// Une seule réponse à 1 dans deux questions seulement, C1 recherche et C2 Power Query : au plus 6 / 10.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — diagnostic des fichiers et des pratiques
  [
    ["J'utilise surtout un fichier de suivi des commandes, mais je n'ai jamais compté le temps que j'y passe.", 0],
    ["J'ai trois fichiers principaux : commandes, relances et reporting ; j'y passe environ six heures par semaine, surtout à copier-coller.", 0.5],
    ["Mon reporting mensuel me prend une journée ; je recopie les chiffres d'un export dans un tableau, et je découvre parfois des erreurs après l'envoi.", 0.5],
    ["Excel me sert surtout à faire des listes ; je ne vois pas trop de difficulté particulière.", 0],
    ["Je tiens le tableau des stocks et celui des livraisons ; mes difficultés : les doublons et les formules qui ne suivent pas quand j'ajoute des lignes.", 0.5],
    ["Je ne sais pas exactement quelle version d'Excel j'ai, ni combien de fichiers j'utilise.", 0],
    ["J'utilise une dizaine de classeurs partagés avec mes collègues ; le plus pénible, ce sont les erreurs #N/A et les fichiers trop lourds.", 0.5],
    ["Je fais tout dans un seul grand fichier avec beaucoup d'onglets, je n'ai pas de problème.", 0],
    ["J'ai un peu perdu l'habitude depuis mon dernier poste ; je me souviens des sommes et des tris, pas beaucoup plus.", 0],
    ["Mes fichiers contiennent les coordonnées des clients ; je les envoie en pièce jointe, et je passe environ quatre heures par semaine sur les relances.", 0.5],
    ["Je préfère demander à un collègue quand un fichier pose problème.", 0],
    ["Je suis les heures et les absences de l'équipe dans Excel ; la saisie est longue et je crains de faire des erreurs de calcul.", 0.5],
  ],
  // Q2 — C1 recherche et logique
  [
    ["Je cherche le code avec Ctrl+F et je recopie le nom à la main.", 0],
    ["Je copie les deux tableaux côte à côte et je trie pour qu'ils soient dans le même ordre.", 0],
    ["J'utilise RECHERCHEV, mais j'ai souvent des #N/A sans comprendre pourquoi.", 0.5],
    ["Je ne connais pas de fonction pour ça.", 0],
    ["RECHERCHEV avec le numéro de la colonne ; quand on ajoute une colonne, la formule ne renvoie plus la bonne information.", 0.5],
    ["Un collègue m'a montré RECHERCHEV, je sais m'en servir en recopiant son exemple.", 0.5],
    ["J'ai entendu parler de RECHERCHEX, mais je ne l'ai jamais utilisée ; je fais des RECHERCHEV.", 0.5],
    ["J'utilise RECHERCHEV avec FAUX en dernier argument pour avoir une correspondance exacte, et les $ pour figer la plage quand je recopie.", 1],
    ["Je fais un filtre sur le code, puis je regarde la ligne.", 0],
    ["Je sais qu'il existe une fonction de recherche ; je l'ai utilisée en formation il y a longtemps, sans la pratiquer.", 0.5],
    ["Je mets une formule SI pour chaque code possible.", 0],
    ["Je fusionne les deux fichiers à la main avant de travailler.", 0],
  ],
  // Q3 — C1 conditions, texte et dates
  [
    ["J'utilise SOMME.SI pour un critère ; pour deux critères, je filtre puis je regarde la somme en bas de l'écran.", 0.5],
    ["Je filtre et j'additionne à la calculatrice.", 0],
    ["Pour les échéances, je compte les jours sur un calendrier.", 0],
    ["Je ne sais pas faire de total par critère.", 0],
    ["Je fais un tableau croisé quand c'est possible ; pour les dates, je fais date plus 30 sans tenir compte de la fin de mois.", 0.5],
    ["J'ajoute une colonne avec des 1 et des 0 pour repérer les lignes, puis je fais des sommes.", 0],
    ["Je connais NB.SI pour compter ; j'ai vu qu'il existe une version à plusieurs critères, sans l'avoir utilisée.", 0.5],
    ["Je recopie les dates d'échéance données par le logiciel de facturation.", 0],
    ["J'ai déjà utilisé SOMME.SI.ENS une fois avec un modèle ; pour les dates, j'utilise AUJOURDHUI.", 0.5],
    ["Je fais des sous-totaux à la main après un tri.", 0],
    ["Je demande ces calculs au service comptable.", 0],
    ["J'utilise SOMME.SI sur une colonne et je calcule le retard avec AUJOURDHUI moins la date, mais je ne gère pas les jours ouvrés.", 0.5],
  ],
  // Q4 — C2 fiabiliser les données
  [
    ["Je relis le fichier de temps en temps.", 0],
    ["Je compte sur chacun pour faire attention.", 0],
    ["J'ai mis une liste déroulante dans une colonne en suivant un tutoriel, mais pas ailleurs.", 0.5],
    ["Je ne sais pas comment éviter les doublons.", 0],
    ["Je trie par nom pour repérer les doublons et je supprime les lignes à la main ; je connais la validation des données de nom.", 0.5],
    ["Je mets les cellules importantes en couleur pour que les gens fassent attention.", 0],
    ["J'utilise la mise en forme conditionnelle « valeurs en double » pour repérer les doublons.", 0.5],
    ["J'ai utilisé « Supprimer les doublons » dans l'onglet Données, une fois, sans copie de sauvegarde.", 0.5],
    ["Mes collègues ont des listes déroulantes dans leur fichier ; je sais en remplir une, pas en créer.", 0.5],
    ["Je refais le fichier quand il est trop abîmé.", 0],
    ["Je bloque toute la feuille avec un mot de passe.", 0.5],
    ["Je ne partage pas mes fichiers, donc je ne me pose pas la question.", 0],
  ],
  // Q5 — C2 FILTRE, TRIER, UNIQUE et Power Query
  [
    ["Je copie-colle les exports les uns sous les autres.", 0],
    ["Je copie les exports dans un même onglet ; j'ai entendu parler de Power Query sans savoir à quoi il sert.", 0.5],
    ["J'utilise le filtre automatique et je copie le résultat ailleurs ; je ne connais pas FILTRE.", 0.5],
    ["Je ne connais aucune de ces fonctions.", 0],
    ["J'utilise Power Query pour importer les exports mensuels d'un dossier : les colonnes sont nettoyées une fois, puis je fais Actualiser tout chaque mois.", 1],
    ["Je demande un export déjà complet au service informatique.", 0],
    ["Je retape les chiffres importants.", 0],
    ["J'ai vu UNIQUE dans une vidéo pour sortir une liste sans doublon ; je l'ai testé une fois.", 0.5],
    ["Je travaille avec une ancienne version d'Excel, je pense que ces fonctions n'existent pas.", 0],
    ["J'ai déjà ouvert Power Query par erreur ; je sais que cela sert à transformer des données, sans plus.", 0.5],
    ["J'utilise des liaisons entre classeurs, mais elles se cassent souvent.", 0],
    ["Je combine les fichiers avec RECHERCHEV dans tous les sens.", 0],
  ],
  // Q6 — C3 tableau croisé dynamique
  [
    ["J'en ai fait un pendant une formation, pour avoir le total par client ; je ne sais plus l'actualiser.", 0.5],
    ["Oui, j'utilise un tableau croisé préparé par mon responsable, je change seulement les filtres.", 0.5],
    ["Non, je ne sais pas ce que c'est.", 0],
    ["J'ai essayé, mais le résultat ne voulait rien dire, j'ai abandonné.", 0],
    ["Oui, pour le chiffre d'affaires par commercial ; je ne sais pas grouper les dates par mois.", 0.5],
    ["Je fais mes synthèses avec des sous-totaux, c'est plus sûr.", 0],
    ["Non, je préfère faire mes tableaux moi-même.", 0],
    ["J'en fais pour compter des lignes ; je ne sais pas pourquoi il compte au lieu d'additionner parfois.", 0.5],
    ["J'en ai entendu parler, cela fait des graphiques je crois.", 0],
    ["J'en crée un de temps en temps depuis Insertion, en glissant les champs ; je ne maîtrise pas les pourcentages.", 0.5],
    ["Mon fichier a des cellules fusionnées, le tableau croisé ne marche pas dessus.", 0],
    ["Pas encore ; c'est justement ce que j'attends de la formation.", 0],
  ],
  // Q7 — C3 segments, chronologies, modèle de données
  [
    ["Je fais une RECHERCHEV pour tout rassembler dans une seule table, puis un filtre.", 0],
    ["J'utilise les filtres du tableau croisé ; je ne connais pas les segments.", 0.5],
    ["Je ne travaille qu'avec une seule table.", 0],
    ["J'ai vu des boutons de filtre dans un tableau de bord d'un collègue, ce sont peut-être des segments.", 0.5],
    ["J'ajoute un segment par Insertion pour filtrer par commercial ; je ne sais pas relier plusieurs tables.", 0.5],
    ["Je copie chaque table dans un onglet différent et je compare à l'œil.", 0],
    ["J'ai entendu parler du modèle de données, sans savoir l'utiliser.", 0.5],
    ["Je ne sais pas.", 0],
    ["Je mets des filtres automatiques sur chaque tableau et je les règle un par un.", 0.5],
    ["Je fais un graphique par table.", 0],
    ["Je demande à l'informatique un fichier qui contient déjà tout.", 0],
    ["J'utilise un filtre par date sur mes ventes ; je ne connais pas la chronologie.", 0.5],
  ],
  // Q8 — C4 tableau de bord
  [
    ["J'envoie le fichier complet, chacun regarde ce qui l'intéresse.", 0],
    ["Je copie les totaux dans un mail.", 0],
    ["Je fais un graphique en secteurs avec toutes les catégories.", 0],
    ["Je prépare un onglet de synthèse avec quelques totaux et un graphique en histogramme.", 0.5],
    ["J'ai un onglet récapitulatif avec le chiffre d'affaires du mois et l'objectif, sans graphique.", 0.5],
    ["Je fais un tableau avec des couleurs pour attirer l'attention, et un graphique par indicateur.", 0.5],
    ["Je ne présente pas de chiffres dans mon poste actuel.", 0],
    ["Je prépare une page avec trois indicateurs et l'écart à l'objectif, mais la mise à jour est manuelle.", 0.5],
    ["J'imprime les tableaux bruts.", 0],
    ["J'utilise un modèle de reporting de l'entreprise que je complète chaque mois.", 0.5],
    ["Je fais des graphiques en 3D, c'est plus joli.", 0],
    ["Je fais une présentation PowerPoint en recopiant les chiffres.", 0],
  ],
  // Q9 — C4 protéger et diffuser
  [
    ["Je ne protège pas mes fichiers.", 0],
    ["Je mets parfois un mot de passe à l'ouverture, mais je ne sais pas protéger seulement les formules.", 0.5],
    ["Je masque les colonnes sensibles avant d'envoyer.", 0],
    ["Je protège la feuille entière, du coup personne ne peut plus saisir.", 0.5],
    ["Je l'envoie en PDF quand je ne veux pas qu'on le modifie.", 0],
    ["Je partage le fichier dans un dossier commun avec des droits en lecture pour certains collègues.", 0.5],
    ["J'envoie le fichier par mail à toute l'équipe.", 0],
    ["Je ne savais pas qu'il fallait faire attention aux données personnelles dans un fichier Excel.", 0],
    ["Je mets un mot de passe à l'ouverture et je supprime les colonnes de téléphones avant envoi.", 0.5],
    ["Je mets les formules en police blanche pour qu'on ne les voie pas.", 0],
    ["C'est l'informatique qui gère la sécurité.", 0],
    ["J'utilise Révision > Protéger la feuille ; je ne sais pas laisser certaines cellules modifiables.", 0.5],
  ],
  // Q10 — C5 macros
  [
    ["Je n'ai jamais utilisé de macro.", 0],
    ["Un collègue a créé une macro que je lance avec un bouton ; je ne sais pas comment elle fonctionne.", 0.5],
    ["Je refais la même mise en forme chaque semaine, je n'ai pas d'autre solution.", 0],
    ["J'ai essayé l'enregistreur de macros une fois, mais je ne trouvais plus la macro après avoir enregistré le fichier.", 0.5],
    ["Je sais que les macros s'enregistrent dans l'onglet Développeur, que j'ai déjà affiché.", 0.5],
    ["Les macros, c'est de la programmation, ce n'est pas pour moi.", 0],
    ["J'ai déjà vu le message « Activer le contenu » et j'ai cliqué ; je sais qu'il y a des macros dans certains fichiers.", 0.5],
    ["J'utilise la reproduction de la mise en forme et des styles pour gagner du temps.", 0.5],
    ["J'ai entendu parler de VBA ; je n'ai jamais ouvert l'éditeur, mais j'ai compris qu'on peut enregistrer des actions.", 0.5],
    ["J'active toujours les macros sans regarder, sinon le fichier ne marche pas.", 0],
    ["Je ne connais pas.", 0],
    ["Je copie la mise en forme d'un ancien fichier dans le nouveau.", 0],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  // Q1 — diagnostic
  [
    ["Mon diagnostic : six heures par semaine sur trois fichiers, surtout du copier-coller. Mes priorités : RECHERCHEX à la place des recopies, Power Query pour les exports, un tableau croisé pour le reporting.", 1],
    ["J'ai listé mes huit fichiers avec leur temps ; trois ressortent : le reporting mensuel, les relances et le suivi des stocks.", 1],
    ["J'ai repéré que mon fichier clients contenait des dates de naissance inutiles et partait en pièce jointe : c'est mon premier point de vigilance.", 1],
    ["Je sais maintenant décrire mes fichiers et leurs défauts ; il me reste à chiffrer plus précisément le temps passé sur chacun.", 0.5],
    ["Forces : rigueur et connaissance des données ; vigilance : formules recopiées sans $, doublons ; priorités : tableaux structurés, SOMME.SI.ENS, tableau de bord.", 1],
    ["Mes deux problèmes récurrents venaient de RECHERCHEV en correspondance approximative et de plages qui n'incluaient pas les nouvelles lignes.", 1],
    ["J'ai classé mes fonctions en trois niveaux et vérifié ma version : Microsoft 365, donc RECHERCHEX et FILTRE sont disponibles.", 1],
    ["Mon reporting passe de quatre heures à une heure si j'automatise la consolidation et la mise en forme ; ce sont mes deux priorités.", 1],
    ["Je retiens surtout qu'il faut fiabiliser avant d'analyser ; mes priorités restent à hiérarchiser.", 0.5],
    ["Diagnostic fait sur mes fichiers de paie et d'absences : données de salariés sensibles, partage à limiter, contrôles de saisie à ajouter.", 1],
    ["J'ai identifié mes difficultés, mais je dois encore relier chaque priorité à une compétence précise.", 0.5],
    ["Trois priorités pour mon retour au travail : un tableau croisé par mois, des listes déroulantes dans le fichier partagé, une macro pour la mise en forme.", 1],
  ],
  // Q2 — RECHERCHEX, INDEX/EQUIV
  [
    ["=RECHERCHEX([@[Code client]];T_Clients[Code client];T_Clients[Raison sociale];\"Client inconnu\") : correspondance exacte par défaut, et un message clair si le code manque.", 1],
    ["J'utilise INDEX/EQUIV avec 0 pour la correspondance exacte, car mon entreprise a encore Excel 2016 ; RECHERCHEX n'y existe pas.", 1],
    ["RECHERCHEX cherche dans n'importe quelle colonne ; avec RECHERCHEV, la colonne cherchée devait être la première du tableau.", 1],
    ["RECHERCHEV a trois limites : recherche seulement vers la droite, numéro de colonne écrit en dur, correspondance approximative si on oublie FAUX.", 1],
    ["Je ramène le prix avec RECHERCHEX puis je multiplie par la quantité ; je vérifie trois lignes à la main.", 1],
    ["Je sais utiliser RECHERCHEX ; INDEX/EQUIV me demande encore de regarder l'aide-mémoire.", 0.5],
    ["Mes formules utilisent des références structurées, donc la recopie ne décale plus les plages.", 1],
    ["Avec SI.CONDITIONS et ET, j'attribue la remise : la condition la plus restrictive est placée en premier.", 1],
    ["Je comprends l'intérêt de RECHERCHEX ; je confonds encore parfois la plage cherchée et la plage renvoyée.", 0.5],
    ["J'ai remplacé dans mon fichier toutes les RECHERCHEV par des RECHERCHEX, avec « À vérifier » quand le code est absent.", 1],
    ["J'utilise un nom défini Taux_remise au lieu de $J$1, la formule est plus lisible.", 0.5],
    ["INDEX renvoie la valeur à une position, EQUIV trouve cette position : ensemble, ils remplacent RECHERCHEV sans ses limites.", 1],
  ],
  // Q3 — SOMME.SI.ENS, texte, dates
  [
    ["=SOMME.SI.ENS(T_Ventes[Montant HT];T_Ventes[Commercial];$A5;T_Ventes[Mois];B$4) recopiée sur tout le tableau grâce aux références mixtes, avec un total de contrôle.", 1],
    ["J'utilise NB.SI.ENS pour le nombre de commandes et MOYENNE.SI.ENS pour le panier moyen par commercial.", 1],
    ["Échéance à 30 jours fin de mois : =FIN.MOIS(date+30;0) ; retard : =MAX(0;AUJOURDHUI()-échéance).", 1],
    ["Je calcule les délais de livraison avec NB.JOURS.OUVRES et une plage nommée des jours fériés.", 1],
    ["J'extrais le code postal avec STXT et le département avec GAUCHE ; je construis un identifiant avec JOINDRE.TEXTE.", 1],
    ["Je sais faire SOMME.SI.ENS ; les fonctions texte me demandent encore de l'entraînement.", 0.5],
    ["J'affiche le mois en lettres avec TEXTE(date;\"mmmm aaaa\") pour mes titres de rapports.", 1],
    ["J'utilise SIERREUR seulement après avoir compris l'erreur, et Évaluer la formule pour comprendre un résultat bizarre.", 1],
    ["Les dates restent mon point faible : je mélange encore FIN.MOIS et MOIS.DECALER.", 0.5],
    ["Je calcule l'ancienneté des salariés en mois avec DATEDIF et les heures par service avec SOMME.SI.ENS.", 1],
    ["J'ai compris le principe des critères multiples ; je dois revoir les références mixtes pour recopier sans erreur.", 0.5],
    ["Mon tableau de relances calcule seul les jours de retard et colore les factures à relancer.", 1],
  ],
  // Q4 — fiabiliser : tableau structuré, validation, MFC, doublons
  [
    ["Ctrl+L, tableau nommé T_Clients : les formules et la mise en forme suivent les nouvelles lignes automatiquement.", 1],
    ["J'ai créé des listes déroulantes par la validation des données à partir d'un onglet Listes, avec un message d'erreur clair.", 1],
    ["Ma règle de mise en forme conditionnelle =$H2<MOIS.DECALER(AUJOURDHUI();-6) colore toute la ligne des clients inactifs.", 1],
    ["Je repère les doublons avec la mise en forme conditionnelle, je fusionne les informations utiles, puis je supprime les doublons sur une copie.", 1],
    ["J'ai supprimé la colonne des dates de naissance : elle n'avait aucune utilité commerciale, c'est la minimisation du RGPD.", 1],
    ["J'utilise SUPPRESPACE et NOMPROPRE pour nettoyer les noms de villes avant de supprimer les doublons.", 0.5],
    ["Je sais créer une liste déroulante ; la mise en forme conditionnelle avec formule me demande encore de l'aide.", 0.5],
    ["Contrôle de saisie sur les dates (postérieures à 2015) et sur les quantités (nombres entiers positifs).", 1],
    ["Les références structurées comme T_Ventes[Montant] rendent mes formules lisibles et ne se décalent plus.", 1],
    ["J'ai compris le tableau structuré ; je n'ai pas encore appliqué la validation à mon propre fichier.", 0.5],
    ["Je garde les données des prospects trois ans au plus après leur dernier contact, comme le recommande la CNIL.", 1],
    ["Fichier partagé fiabilisé : listes déroulantes, contrôles de saisie, alertes en couleur, et un onglet Listes protégé.", 1],
  ],
  // Q5 — FILTRE, TRIER, UNIQUE, Power Query
  [
    ["=TRIER(FILTRE(T_Ventes;T_Ventes[Région]=B1;\"Aucune vente\");7;-1) : la liste se met à jour seule quand je change la région.", 1],
    ["Power Query, à partir d'un dossier : je combine les 12 exports, je corrige les types et je supprime les colonnes inutiles ; chaque mois, Actualiser tout.", 1],
    ["J'ai fusionné la requête des ventes avec la table des clients sur le code client, en jointure externe gauche.", 1],
    ["UNIQUE me donne la liste des commerciaux sans doublon, et NBVAL(UNIQUE(…)) le nombre de clients distincts.", 1],
    ["L'erreur #PROPAGATION! venait d'une cellule déjà remplie sous ma formule ; j'ai libéré la plage.", 1],
    ["Je maîtrise FILTRE et TRIER ; Power Query me paraît encore impressionnant, je referai l'exercice.", 0.5],
    ["Sur Excel 2016 au travail, j'utiliserai Power Query sous Données > Récupérer et transformer, et le filtre avancé à la place de FILTRE.", 1],
    ["Les étapes appliquées de Power Query gardent l'historique de mes transformations : je peux corriger une étape sans tout refaire.", 1],
    ["J'ai compris le principe de Power Query, mais je n'ai pas encore réussi la fusion seul{e}.", 0.5],
    ["Mon export mensuel passe de quarante minutes de copier-coller à une actualisation de quelques secondes.", 1],
    ["J'utilise FILTRE avec un troisième argument pour éviter l'erreur quand rien n'est trouvé.", 0.5],
    ["Je dépose le nouveau fichier CSV dans le dossier source, j'actualise, et le tableau croisé qui en dépend suit.", 1],
  ],
  // Q6 — tableau croisé dynamique
  [
    ["Insertion > Tableau croisé dynamique depuis T_Ventes : famille en lignes, date en colonnes groupée par trimestres, montant HT en valeurs.", 1],
    ["J'affiche chaque famille en % du total général pour voir son poids, puis l'évolution d'un trimestre à l'autre.", 1],
    ["J'ai groupé les montants de commande par tranches de 500 € pour voir la répartition des paniers.", 1],
    ["Le filtre « 10 premiers » réglé sur 5 m'isole les meilleurs commerciaux, triés par ordre décroissant.", 1],
    ["Je n'oublie plus d'actualiser le tableau croisé après avoir modifié les données sources.", 1],
    ["Je sais créer un tableau croisé ; les pourcentages me demandent encore de réfléchir au bon mode d'affichage.", 0.5],
    ["Un champ texte en valeurs est compté et non additionné : c'est pour ça que mes anciens tableaux affichaient des nombres de lignes.", 1],
    ["Je vérifie toujours un total du tableau croisé avec SOMME.SI.ENS avant de le présenter.", 1],
    ["J'ai construit le tableau croisé, mais l'analyse écrite reste à améliorer.", 0.5],
    ["Mon analyse : le papier pèse 34 % du chiffre d'affaires et les consommables progressent de 12 % au troisième trimestre.", 1],
    ["J'utilise les tableaux croisés pour les absences par service et par mois, avec les dates groupées.", 1],
    ["Je sais grouper par mois ; le groupement par tranches est encore fragile chez moi.", 0.5],
  ],
  // Q7 — segments, chronologies, modèle de données
  [
    ["J'ai ajouté un segment Commercial et une chronologie sur la date : la direction filtre elle-même.", 1],
    ["Modèle de données : T_Ventes reliée à T_Clients et à T_Articles par les codes, plus besoin de RECHERCHEX pour analyser par ville.", 1],
    ["Champ calculé Marge et taux de marge affiché en pourcentage ; dans le modèle de données, je créerais plutôt une mesure.", 1],
    ["Graphique croisé dynamique en barres, boutons de champ masqués, titre explicite.", 1],
    ["LIREDONNEESTABCROISDYNAMIQUE me permet de reprendre une valeur du tableau croisé dans mon tableau de bord sans qu'elle bouge.", 1],
    ["J'utilise les segments sans difficulté ; les relations du modèle de données me demandent encore de l'aide.", 0.5],
    ["J'ai relié un segment Mois à deux tableaux croisés par les connexions de rapport.", 1],
    ["La chronologie me permet de comparer un trimestre à l'autre d'un simple glissement.", 0.5],
    ["J'ai compris le modèle de données ; je dois encore pratiquer la création des relations.", 0.5],
    ["Dans la vue des relations, je vérifie que chaque lien part de la table des ventes vers la table de référence.", 1],
    ["Je connais les segments ; je confonds encore segment et filtre de rapport.", 0.5],
    ["Mon analyse multi-tables croise la ville du client et la famille d'articles sans aucune colonne recopiée.", 1],
  ],
  // Q8 — tableau de bord
  [
    ["Six indicateurs : CA du mois et écart à l'objectif, CA cumulé, taux de marge, panier moyen, clients actifs, livraisons en retard.", 1],
    ["Graphique combiné : CA et objectif en histogramme, taux de marge en courbe sur l'axe secondaire.", 1],
    ["Un graphique en cascade montre le passage du chiffre d'affaires brut à la marge, remise par remise.", 1],
    ["Des sparklines par commercial montrent la tendance sur douze mois avec le point haut et le point bas.", 1],
    ["Mes feuilles Données, Calculs et Tableau de bord sont séparées : aucune saisie dans la restitution.", 1],
    ["Segments Mois et Commercial reliés à tous les tableaux croisés par les connexions de rapport.", 0.5],
    ["J'ai retenu quatre indicateurs pour mon service ; il me manque encore les seuils d'alerte.", 0.5],
    ["Mise en page : chiffres clés en haut, quatre couleurs au plus, date de mise à jour automatique.", 1],
    ["J'ai supprimé les graphiques en 3D et les secteurs à dix parts de mon ancien reporting.", 1],
    ["Mon tableau de bord est lisible ; je dois encore justifier le calcul de chaque indicateur.", 0.5],
    ["Indicateurs RH : taux d'absentéisme, heures supplémentaires, effectif, avec un objectif pour chacun.", 1],
    ["Chaque indicateur a une formule, une source, une fréquence et un seuil ; l'écart à l'objectif s'affiche en couleur.", 1],
  ],
  // Q9 — protéger, partager, exporter
  [
    ["Cellules de saisie déverrouillées, puis Révision > Protéger la feuille en autorisant les segments.", 1],
    ["Protéger le classeur verrouille la structure ; le chiffrement par mot de passe empêche l'ouverture : ce n'est pas la même chose.", 1],
    ["Partage sur SharePoint : lecture seule pour les commerciaux, modification pour la contrôleuse de gestion.", 1],
    ["La version diffusée ne contient plus la liste nominative des clients : seulement les synthèses utiles.", 1],
    ["Zone d'impression, paysage, ajusté à une page, puis export PDF avec la date dans l'en-tête.", 1],
    ["Ma check-list : sources actualisées, totaux de contrôle, aucune erreur #REF!, filtres réinitialisés, date de mise à jour.", 1],
    ["Je sais protéger une feuille ; je dois encore vérifier les options pour laisser les segments utilisables.", 0.5],
    ["Le fichier part par lien vers un dossier à accès restreint, plus jamais en pièce jointe à toute l'équipe.", 0.5],
    ["Je protège la feuille et le classeur, et je conserve les mots de passe dans le coffre-fort de l'entreprise.", 1],
    ["J'exporte en PDF ; la protection reste à mettre en place dans mon fichier réel.", 0.5],
    ["Données de salariés : fichier chiffré, accès limité au service RH, aucune donnée nominative dans le tableau de bord.", 1],
    ["Je contrôle huit points avant chaque diffusion, dont les données personnelles limitées au nécessaire.", 1],
  ],
  // Q10 — macros
  [
    ["J'ai enregistré la macro MiseEnFormeExport avec les références relatives et un bouton : vingt minutes gagnées chaque mois.", 1],
    ["Classeur enregistré en .xlsm, sinon le code VBA est perdu.", 1],
    ["Dans l'éditeur Visual Basic, j'ai lu le code entre Sub et End Sub et modifié la couleur des en-têtes.", 1],
    ["Je teste toujours une macro sur une copie, car Ctrl+Z ne l'annule pas.", 1],
    ["Les macros des fichiers venant d'internet sont bloquées par défaut : je ne débloque qu'un fichier de provenance sûre.", 1],
    ["J'ai ajouté des commentaires avec une apostrophe pour que mes collègues comprennent chaque étape.", 1],
    ["J'ai réussi à enregistrer la macro ; la lecture du code VBA me demande encore de l'entraînement.", 0.5],
    ["J'ai stocké une macro de mise en forme dans le classeur de macros personnelles pour l'utiliser partout.", 0.5],
    ["Range(\"A1\").Value écrit dans une cellule, Selection.Font.Bold met en gras : je comprends les lignes principales.", 1],
    ["Je sais lancer et enregistrer une macro ; l'affectation à un bouton reste à refaire.", 0.5],
    ["Je n'active jamais les macros d'une pièce jointe inattendue, même si le fichier semble venir d'un client.", 1],
    ["Ma macro supprime deux colonnes, met les en-têtes en forme, trie et ajoute le total ; je l'ai testée sur trois exports.", 1],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début (choisis pour étaler les notes). */
const SEL_DEBUT = [48, 51, 45, 10, 4, 58, 45, 36, 47, 42];

export function getEXC21AutoAnswers(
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

  // Au début, chaque question a son propre décalage de permutation (SEL_DEBUT) : les réponses
  // restent toutes différentes à la même question, et la note varie d'un stagiaire à l'autre
  // (8 stagiaires consécutifs : 8 notes différentes, jamais au-dessus de 6 / 10).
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

/**
 * Note du QCM de positionnement de DÉBUT, sur 20 : jamais au-dessus de 12, et différente pour
 * 8 stagiaires consécutifs (rang dans la session, sinon empreinte du nom).
 */
const NOTES_DEBUT_SUR_20 = [10, 7, 12, 8, 5, 11, 6, 9];
export function exc21NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6, soit 4 à 12/20). */
export function exc21BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((exc21NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/**
 * Réponses au QCM de positionnement de début : exactement le nombre de bonnes réponses de
 * `exc21BonnesQcmDebut`, les autres sur une option fausse (déterministe).
 */
export function exc21ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = exc21BonnesQcmDebut(n, idx, nom, prenom);
  const base = baseIndex(idx, nom, prenom);
  const justes = new Set<number>();
  for (let k = 0; justes.size < bonnes && k < n * 4; k++) justes.add(rang(base + k, 47, n));
  return questions.map((q, qi) => {
    if (justes.has(qi)) return q.correctIndex;
    const fausses = q.options.map((_, i) => i).filter(i => i !== q.correctIndex);
    return fausses[rang(base, qi + 3, fausses.length)];
  });
}

/**
 * Notes des exercices, différentes d'un stagiaire à l'autre pour un même exercice :
 * QCM sur 10 (5 à 10), mise en situation sur 5 (2,5 à 5).
 */
const NOTES_QCM_SUR_10 = [8, 6, 9, 7, 10, 5];
const NOTES_EXERCICE_SUR_5 = [4, 3, 4.5, 3.5, 5, 2.5];
export function exc21NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — un projet cohérent par stagiaire : besoin principal (analyse des besoins),
// objectif et projet (partie stagiaire), attentes, missions et contribution (partie entreprise).
// Le besoin principal, l'objectif et les attentes de l'employeur portent sur le même sujet.
// Métiers : assistants, gestionnaires, comptables, contrôleurs de gestion, commerciaux, managers,
// responsables logistiques, ressources humaines.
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
    besoin: "Relier les fichiers de commandes, de clients et d'articles sans copier-coller ni erreur #N/A.",
    objectif: "Je veux maîtriser RECHERCHEX et INDEX/EQUIV pour rapprocher mes tableaux de façon fiable.",
    projet: "Elle me permettra de prendre en charge le suivi complet des commandes de mon secteur.",
    attentes: "L'entreprise attend des fichiers de suivi des commandes justes, sans ressaisie ni erreur de rapprochement.",
    missions: "Saisie et suivi des commandes, relation avec les clients, mise à jour des tableaux de suivi.",
    contribution: "Elle doit réduire les erreurs de facturation liées aux mauvais rapprochements de codes.",
  },
  {
    besoin: "Produire le reporting mensuel des ventes en une heure au lieu d'une journée.",
    objectif: "Mon objectif est de construire un reporting mensuel à partir de tableaux croisés dynamiques qui s'actualisent.",
    projet: "Elle m'aidera à libérer du temps pour l'analyse plutôt que pour la recopie des chiffres.",
    attentes: "Nous attendons un reporting mensuel fiable, livré dans les trois premiers jours du mois.",
    missions: "Consolidation des ventes, reporting mensuel, suivi des objectifs commerciaux.",
    contribution: "Elle doit accélérer la remontée des chiffres vers la direction.",
  },
  {
    besoin: "Suivre les échéances de paiement et les retards des clients sans calcul à la main.",
    objectif: "Je souhaite automatiser le calcul des échéances, des retards et des relances avec les fonctions de dates.",
    projet: "Elle me permettra de mieux tenir le poste clients et de relancer au bon moment.",
    attentes: "L'entreprise attend un suivi des encours clients à jour et des relances déclenchées à temps.",
    missions: "Comptabilité clients, lettrage, relances, suivi de la trésorerie.",
    contribution: "Elle doit réduire le délai moyen de paiement des clients.",
  },
  {
    besoin: "Fiabiliser un fichier clients partagé par plusieurs personnes : listes déroulantes, doublons, contrôles de saisie.",
    objectif: "Mon objectif est de rendre notre fichier partagé fiable grâce aux tableaux structurés et à la validation des données.",
    projet: "Elle m'aidera à devenir {un} {ref} des fichiers partagés de mon service.",
    attentes: "Nous attendons un fichier clients propre, sans doublon, avec des saisies homogènes.",
    missions: "Gestion de la base clients, administration des ventes, mise à jour des fiches.",
    contribution: "Elle doit fiabiliser les envois commerciaux et les analyses par segment.",
  },
  {
    besoin: "Consolider chaque mois les exports du logiciel de gestion sans tout refaire à la main.",
    objectif: "Je veux mettre en place une requête Power Query qui combine et nettoie nos exports mensuels.",
    projet: "Elle me permettra de prendre en charge la préparation des données pour tout le service.",
    attentes: "L'entreprise attend une consolidation mensuelle des données rapide, reproductible et sans erreur.",
    missions: "Extraction des données du logiciel de gestion, préparation des fichiers de suivi, contrôle des chiffres.",
    contribution: "Elle doit supprimer plusieurs heures de copier-coller chaque mois.",
  },
  {
    besoin: "Analyser rapidement plusieurs milliers de lignes de ventes par client, produit et période.",
    objectif: "Mon objectif est d'utiliser les tableaux croisés dynamiques avec segments et chronologies pour mes analyses.",
    projet: "Elle m'aidera à proposer des analyses à mon responsable au lieu de simples listes.",
    attentes: "Nous attendons des analyses des ventes par segment et par période, disponibles rapidement.",
    missions: "Suivi du portefeuille clients, analyse des ventes, préparation des revues commerciales.",
    contribution: "Elle doit aider l'équipe à cibler les clients et les produits à relancer.",
  },
  {
    besoin: "Construire un tableau de bord d'une page pour la direction, à jour et lisible.",
    objectif: "Je souhaite construire un tableau de bord avec des indicateurs clés, des graphiques adaptés et des segments.",
    projet: "Elle me permettra de prendre en charge le pilotage chiffré de mon service.",
    attentes: "L'entreprise attend un tableau de bord mensuel compréhensible en un coup d'œil.",
    missions: "Contrôle de gestion, suivi budgétaire, préparation des comités de direction.",
    contribution: "Elle doit améliorer la qualité des décisions prises en comité de direction.",
  },
  {
    besoin: "Automatiser les mises en forme répétitives des exports hebdomadaires.",
    objectif: "Mon objectif est d'enregistrer des macros simples, sûres et documentées pour les tâches répétitives.",
    projet: "Elle m'aidera à consacrer mon temps à l'analyse plutôt qu'à la mise en forme.",
    attentes: "Nous attendons un gain de temps mesurable sur les tâches répétitives, sans prise de risque sur la sécurité.",
    missions: "Préparation des rapports hebdomadaires, diffusion aux équipes, archivage.",
    contribution: "Elle doit libérer environ une heure par semaine sur la préparation des rapports.",
  },
  {
    besoin: "Suivre les stocks, les ruptures et les délais de livraison avec des indicateurs fiables.",
    objectif: "Je veux construire un suivi des stocks avec alertes visuelles et un tableau de bord logistique.",
    projet: "Elle me permettra d'anticiper les ruptures au lieu de les subir.",
    attentes: "L'entreprise attend un suivi des stocks fiable, avec des alertes sur les articles en rupture.",
    missions: "Gestion des stocks, réceptions, préparation des commandes, suivi des transporteurs.",
    contribution: "Elle doit réduire les ruptures de stock et les retards de livraison.",
  },
  {
    besoin: "Exploiter les données des salariés (heures, absences, effectifs) en protégeant les données personnelles.",
    objectif: "Mon objectif est de produire des indicateurs RH fiables tout en limitant l'accès aux données nominatives.",
    projet: "Elle m'aidera à fournir à la direction des indicateurs sociaux réguliers.",
    attentes: "Nous attendons des indicateurs RH fiables et des fichiers de salariés correctement protégés.",
    missions: "Administration du personnel, suivi des absences et des heures, préparation des éléments variables.",
    contribution: "Elle doit sécuriser les données des salariés et objectiver le suivi de l'absentéisme.",
  },
  {
    besoin: "Reprendre confiance avec Excel avant une reprise de poste en gestion administrative.",
    objectif: "Je souhaite remettre à niveau et approfondir ma pratique d'Excel pour être opérationnel{le} dès ma reprise de poste.",
    projet: "Elle me permettra de répondre aux offres d'emploi qui demandent la maîtrise des tableaux croisés dynamiques.",
    attentes: "L'entreprise attend que {le_sal} utilise de façon autonome les fichiers de gestion dès son arrivée.",
    missions: "Gestion administrative, suivi des dossiers, tableaux de suivi et reporting simple.",
    contribution: "Elle doit faciliter une prise de poste rapide et autonome.",
  },
  {
    besoin: "Calculer et suivre les objectifs et les commissions de l'équipe de vente.",
    objectif: "Mon objectif est d'automatiser le calcul des objectifs atteints et des commissions avec SOMME.SI.ENS et SI.CONDITIONS.",
    projet: "Elle m'aidera à présenter chaque mois des résultats incontestables à l'équipe.",
    attentes: "Nous attendons un calcul des commissions juste, transparent et vérifiable.",
    missions: "Animation de l'équipe de vente, suivi des objectifs, calcul des primes, revues individuelles.",
    contribution: "Elle doit éviter les contestations sur les primes et motiver l'équipe.",
  },
  {
    besoin: "Préparer et suivre le budget de mon service avec des écarts clairement expliqués.",
    objectif: "Je veux construire un suivi budgétaire avec écarts, graphiques en cascade et protection des formules.",
    projet: "Elle me permettra de défendre mon budget avec des chiffres solides.",
    attentes: "L'entreprise attend un suivi budgétaire mensuel avec des écarts expliqués.",
    missions: "Gestion du budget du service, engagement des dépenses, suivi des fournisseurs.",
    contribution: "Elle doit renforcer la maîtrise des dépenses du service.",
  },
  {
    besoin: "Partager des classeurs avec des collègues sans que les formules soient cassées.",
    objectif: "Mon objectif est de protéger mes feuilles et mes classeurs tout en laissant la saisie possible là où il faut.",
    projet: "Elle m'aidera à diffuser des modèles fiables à toute l'équipe.",
    attentes: "Nous attendons des modèles de fichiers partagés protégés, que personne ne peut abîmer.",
    missions: "Coordination administrative, modèles de documents, suivi des dossiers partagés.",
    contribution: "Elle doit réduire le temps perdu à réparer des fichiers abîmés.",
  },
  {
    besoin: "Analyser les achats et les fournisseurs pour préparer les négociations annuelles.",
    objectif: "Je souhaite analyser les volumes et les prix d'achat par fournisseur avec des tableaux croisés multi-tables.",
    projet: "Elle me permettra d'arriver en négociation avec des analyses chiffrées.",
    attentes: "L'entreprise attend des analyses d'achats par fournisseur et par famille pour les négociations.",
    missions: "Achats, consultation des fournisseurs, suivi des prix et des volumes, négociation annuelle.",
    contribution: "Elle doit améliorer les conditions d'achat obtenues.",
  },
  {
    besoin: "Gagner du temps sur la gestion de mon activité d'indépendant : devis, factures, suivi des encaissements.",
    objectif: "Mon objectif est de construire un classeur de gestion qui calcule seul mes échéances et mon chiffre d'affaires.",
    projet: "Elle m'aidera à piloter mon activité avec un tableau de bord simple.",
    attentes: "Mes clients attendent des documents exacts et un suivi rigoureux des factures.",
    missions: "Prestations de conseil, devis, facturation, suivi des encaissements, gestion de l'activité.",
    contribution: "Elle doit réduire le temps administratif au profit des missions facturables.",
  },
];

/** Profil du stagiaire : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilEXC21(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

export function getEXC21Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return accorder(profilEXC21(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production écrite du stagiaire (fil rouge Distrilux ou fichier réel anonymisé)
// Indices : 0 diagnostic, 1 C1 recherche et logique, 2 C1 conditions, texte et dates,
//           3 C2 fiabiliser les données, 4 C2 FILTRE / TRIER / UNIQUE et Power Query,
//           5 C3 tableau croisé dynamique, 6 C3 segments, modèle de données et graphique,
//           7 C4 construire le tableau de bord, 8 C4 protéger et diffuser, 9 C5 macros ;
//           8 productions par banque.
// La k-ième production de chaque banque suit le même poste et la même structure : un stagiaire
// garde le même terrain d'un exercice à l'autre (entreprises, fichiers et chiffres fictifs).
//   0 assistant commercial, matériel électrique, Nantes · 1 comptable, cabinet comptable, Lyon
//   2 contrôleur de gestion, agroalimentaire, Rennes · 3 commercial itinérant, fournitures industrielles, Lille
//   4 responsable logistique, entrepôt de vente en ligne, Orléans · 5 gestionnaire RH, association, Toulouse
//   6 consultant indépendant en organisation, Bordeaux · 7 demandeur d'emploi, ancien assistant de gestion, Strasbourg
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Diagnostic de départ
  [
    "Mon poste : assistant{e} {commercial_e} dans une PME de matériel électrique de Nantes, 45 salariés. Mes fichiers : suivi des commandes (3 h par semaine), relances (1 h 30), tableau des devis (2 h), reporting du service des ventes (4 h par mois). Je maîtrise SOMME, les tris et les filtres ; je connais RECHERCHEV de nom ; je n'ai jamais utilisé Power Query ni de macro. Problèmes : des #N/A dans le suivi des commandes et des doublons de clients. Données : noms, téléphones et mails des acheteurs, fichier envoyé en pièce jointe. Forces : rigueur, connaissance des clients, réactivité. Vigilance : copier-coller, doublons, partage du fichier. Mes priorités : RECHERCHEX, listes déroulantes, tableau croisé pour le reporting.",
    "Je suis comptable dans un cabinet d'expertise comptable de Lyon. Mes fichiers : suivi des encours clients (4 h par semaine), tableaux de révision (5 h), échéancier des déclarations (1 h). Je maîtrise SOMME.SI et les références absolues ; je connais les tableaux croisés de nom. Problèmes : des dates d'échéance calculées à la main et des formules recopiées qui décalent les plages. Données : coordonnées des dirigeants clients et données financières confidentielles. Forces : précision, habitude des contrôles. Vigilance : dates, confidentialité, versions de fichiers. Mes priorités : fonctions de dates, SOMME.SI.ENS, protection des classeurs.",
    "Contrôl{eur} de gestion dans une entreprise agroalimentaire près de Rennes, 120 salariés. Mes fichiers : reporting mensuel (une journée par mois), suivi budgétaire (3 h par semaine), analyse des marges par produit (2 h). Je maîtrise RECHERCHEV et les tableaux croisés simples ; je ne connais pas Power Query. Problèmes : consolidation des exports du logiciel de gestion à la main, chiffres corrigés après diffusion. Données : peu de données personnelles, mais des marges confidentielles. Forces : analyse, maîtrise des chiffres. Vigilance : temps de consolidation, erreurs de copie. Mes priorités : Power Query, modèle de données, tableau de bord pour le comité de direction.",
    "Commercial{e} itinérant{e} pour un distributeur de fournitures industrielles de Lille. Mes fichiers : portefeuille clients (2 h par semaine), suivi de mes objectifs (1 h), préparation des tournées (2 h). Je maîtrise la saisie et les filtres ; les formules me freinent. Problèmes : je ne sais pas calculer mon chiffre d'affaires par client et par mois sans tout additionner à la main. Données : coordonnées de mes interlocuteurs, que je garde aussi sur mon téléphone. Forces : connaissance du terrain, sens du client. Vigilance : formules, fichiers à jour, données des contacts. Mes priorités : SOMME.SI.ENS, tableau croisé de mon portefeuille, segments.",
    "Responsable logistique d'un entrepôt de vente en ligne près d'Orléans, 30 salariés. Mes fichiers : état des stocks (4 h par semaine), suivi des transporteurs (2 h), planning des préparateurs (2 h). Je maîtrise les formules simples et la mise en forme conditionnelle de base. Problèmes : ruptures repérées trop tard et fichier des stocks trop lourd. Données : noms et horaires des préparateurs. Forces : organisation, réactivité. Vigilance : alertes de stock, fiabilité des saisies, accès au planning. Mes priorités : mise en forme conditionnelle à formule, tableau de bord logistique, macro de mise en forme.",
    "Gestionnaire des ressources humaines dans une association médico-sociale de Toulouse, 85 salariés. Mes fichiers : suivi des absences (3 h par semaine), heures et éléments variables (3 h), effectifs (1 h par mois). Je maîtrise les formules simples et les tris ; je n'ai jamais fait de tableau croisé. Problèmes : saisies hétérogènes, calculs d'ancienneté faux. Données : données personnelles et parfois de santé des salariés, très sensibles. Forces : rigueur, discrétion. Vigilance : RGPD, partage, protection des fichiers. Mes priorités : validation des données, DATEDIF, protection et chiffrement.",
    "Je suis consultant{e} indépendant{e} en organisation à Bordeaux. Mes fichiers : devis et factures (2 h par semaine), suivi des encaissements (1 h), temps passé par mission (1 h). Je maîtrise les bases ; je n'utilise ni tableau croisé ni macro. Problèmes : je découvre les factures impayées trop tard et je recopie mes temps à la main. Données : coordonnées de mes clients et montants de mes missions. Forces : autonomie, sens de l'organisation. Vigilance : relances, sauvegarde, confidentialité. Mes priorités : échéances automatiques, tableau de bord de mon activité, macro de facturation.",
    "Je suis demand{eur} d'emploi, ancien{ne} assistant{e} de gestion à Strasbourg, et je prépare une reprise de poste. Mes fichiers dans mon dernier emploi : suivi des fournisseurs, tableaux de bord simples, relances. Je maîtrise la saisie, les sommes et les tris ; j'ai oublié RECHERCHEV. Problèmes passés : beaucoup de copier-coller et des erreurs de recopie. Données : je travaillerai sur des fichiers fictifs et anonymisés pendant la formation. Forces : motivation, méthode. Vigilance : remise à niveau, vitesse. Mes priorités : fonctions de recherche, tableaux croisés, tableau de bord pour mes candidatures.",
  ],
  // 1 — C1 recherche et logique
  [
    "Dans le suivi des commandes, j'ai remplacé la recopie par =RECHERCHEX([@[Code client]];T_Clients[Code client];T_Clients[Raison sociale];\"Client inconnu\") ; douze codes absents sont apparus, je les ai corrigés dans le fichier clients. La famille de l'article vient d'INDEX/EQUIV. Remise : SI.CONDITIONS avec ET pour les grands comptes, taux dans des noms définis.",
    "J'ai relié la balance âgée au fichier des dossiers clients avec RECHERCHEX ; pour un collègue resté sur Excel 2016, j'ai écrit la version INDEX/EQUIV avec 0. Limites de RECHERCHEV notées : colonne de recherche en premier, numéro de colonne en dur, approximatif par défaut. Classement des retards avec SI.CONDITIONS en trois niveaux.",
    "Sur le fichier Distrilux, montant HT = quantité × prix ramené par RECHERCHEX ; contrôle sur cinq lignes recalculées. J'ai appliqué la même méthode à mes coûts de revient par produit : RECHERCHEX dans la table des nomenclatures, INDEX/EQUIV pour la famille. Remise et taux de marge cible en références absolues.",
    "Mon portefeuille ramène maintenant la ville et le segment de chaque client par RECHERCHEX, avec « À vérifier » si le code manque. La remise suit SI.CONDITIONS : 5 % si au moins 1 000 € et grand compte, 3 % si au moins 1 000 € ou administration. J'ai compris pourquoi l'ordre des conditions compte.",
    "J'ai relié les mouvements de stock à la table des articles avec RECHERCHEX (désignation, emplacement, seuil de réapprovisionnement). Avec SI.CONDITIONS, chaque article reçoit un statut : rupture, sous le seuil ou normal. INDEX/EQUIV m'a servi pour retrouver le transporteur d'une commande à partir de son numéro.",
    "J'ai rapproché le fichier des absences du fichier du personnel par le matricule avec RECHERCHEX : service et date d'entrée ramenés sans recopie. SI.CONDITIONS classe les absences par durée. Aucune donnée de santé n'est reprise dans le fichier d'analyse, seulement le motif codé.",
    "Dans mon suivi de facturation, RECHERCHEX ramène le taux journalier et le délai de paiement propres à chaque client. La règle de remise fidélité est écrite avec SI.CONDITIONS, ET et OU, et les taux sont dans des noms définis pour pouvoir les changer sans toucher aux formules.",
    "Sur le fichier Distrilux, j'ai écrit les deux versions : RECHERCHEX pour la raison sociale, INDEX/EQUIV pour la famille d'article. J'avais oublié FAUX dans une ancienne RECHERCHEV : le résultat était faux sans aucune erreur visible, c'est la limite qui m'a le plus marqué{e}. Remise calculée avec SI.CONDITIONS.",
  ],
  // 2 — C1 conditions, texte et dates
  [
    "Tableau de synthèse par commercial et par mois : =SOMME.SI.ENS(T_Ventes[Montant HT];T_Ventes[Commercial];$A5;T_Ventes[Mois];B$4), nombre de commandes avec NB.SI.ENS, panier moyen avec MOYENNE.SI.ENS ; le total de contrôle tombe juste. Code postal extrait avec STXT, identifiant de commande construit avec JOINDRE.TEXTE.",
    "Échéancier clients : =FIN.MOIS(date+30;0) pour les paiements à 30 jours fin de mois, retard =MAX(0;AUJOURDHUI()-échéance), encours par client avec SOMME.SI.ENS sur le statut « non lettré ». Mois en lettres avec TEXTE pour les courriers de relance. SIERREUR seulement après avoir trouvé la cause des erreurs.",
    "Marge par famille et par mois avec SOMME.SI.ENS, nombre de références vendues avec NB.SI.ENS. Les codes produits du logiciel mélangent famille et numéro : GAUCHE extrait la famille, DROITE le numéro. Délais fournisseurs en jours ouvrés avec NB.JOURS.OUVRES et la plage nommée Feries. Audit d'une formule fausse avec Évaluer la formule.",
    "Mon chiffre d'affaires par client et par trimestre est calculé avec SOMME.SI.ENS et des références mixtes que je recopie sans erreur. Je compte mes visites avec NB.SI.ENS. Pour la préparation des tournées, le département est extrait du code postal avec GAUCHE.",
    "Délai de livraison réel en jours ouvrés avec NB.JOURS.OUVRES ; quantités expédiées par transporteur et par semaine avec SOMME.SI.ENS ; nombre de colis en retard avec NB.SI.ENS. Les numéros de suivi sont découpés avec STXT pour retrouver le code du transporteur.",
    "Heures d'absence par service et par mois avec SOMME.SI.ENS, nombre d'arrêts avec NB.SI.ENS, ancienneté en années avec DATEDIF. Identifiant anonyme construit avec CONCAT à partir du service et du matricule pour les analyses diffusées.",
    "Mon suivi calcule seul l'échéance de chaque facture avec FIN.MOIS, le retard avec AUJOURDHUI et le chiffre d'affaires encaissé par trimestre avec SOMME.SI.ENS. TEXTE affiche le mois de facturation en lettres dans mes relances.",
    "Sur le fichier Distrilux : SOMME.SI.ENS, NB.SI.ENS et MOYENNE.SI.ENS par commercial et par mois, échéance avec FIN.MOIS, retard avec AUJOURDHUI, livraison en jours ouvrés. J'ai mis du temps sur les références mixtes, mais mon tableau se recopie maintenant sans erreur.",
  ],
  // 3 — C2 fiabiliser les données
  [
    "Fichier clients transformé en tableau T_Clients (Ctrl+L) ; listes déroulantes Segment et Région par la validation des données, alerte d'erreur rédigée ; règle de mise en forme =$H2<MOIS.DECALER(AUJOURDHUI();-6) sur toute la ligne. 37 doublons fusionnés puis supprimés sur une copie. Colonne des dates de naissance supprimée : aucune utilité commerciale.",
    "Tableau structuré pour les dossiers clients ; validation des données sur les dates d'exercice et sur les types de mission ; mise en forme conditionnelle pour les dossiers dont la déclaration approche. Doublons repérés par la mise en forme puis supprimés. Les données des dirigeants ne sortent plus du cabinet sans chiffrement.",
    "Tables des ventes et des produits converties en tableaux structurés, références structurées dans toutes les formules ; validation des données sur les codes de famille par liste ; mise en forme conditionnelle des marges sous le seuil. Nettoyage des libellés avec SUPPRESPACE avant la suppression des doublons.",
    "Mon portefeuille est un tableau structuré ; validation des données avec liste pour le statut du client (prospect, actif, inactif) ; les clients sans visite depuis trois mois se colorent. Les prospects sans contact depuis plus de trois ans seront supprimés, comme le recommande la CNIL.",
    "Tableau structuré des stocks ; validation des données : quantités en nombres entiers positifs, emplacement choisi dans une liste ; mise en forme conditionnelle qui colore toute la ligne quand le stock passe sous le seuil. Doublons de références fusionnés sur une copie.",
    "Fichier des absences en tableau structuré ; validation des données avec liste des motifs codés et contrôle des dates ; mise en forme conditionnelle des absences longues. Minimisation : aucune information de santé détaillée, seulement le motif codé ; fichier stocké dans un dossier réservé au service RH.",
    "Mon suivi de facturation est un tableau structuré ; validation des données sur le mode de règlement et sur les dates ; les factures échues se colorent automatiquement. Je conserve les données de mes prospects trois ans au plus après le dernier contact.",
    "Sur le fichier clients Distrilux : tableau structuré, deux listes déroulantes par la validation des données, contrôle des dates, ligne colorée pour les clients inactifs, doublons supprimés sur une copie, villes nettoyées avec NOMPROPRE. J'ai expliqué pourquoi la date de naissance des contacts doit disparaître.",
  ],
  // 4 — C2 FILTRE, TRIER, UNIQUE et Power Query
  [
    "Extraction des ventes de la région choisie : =TRIER(FILTRE(T_Ventes;T_Ventes[Région]=B1;\"Aucune vente\");7;-1). Liste des commerciaux avec TRIER(UNIQUE(…)). Power Query : 12 exports combinés à partir d'un dossier, types corrigés, fusion avec T_Clients ; le mois suivant, Actualiser tout.",
    "Power Query combine les exports mensuels du logiciel comptable, supprime les colonnes inutiles et fusionne avec la liste des dossiers ; une actualisation remplace une demi-journée de copier-coller. FILTRE me sort les dossiers en retard d'un collaborateur. Au cabinet, deux postes sont sur Excel 2019 : filtre avancé pour eux.",
    "Requête Power Query sur le dossier des exports du logiciel de gestion : types de données, valeurs vides remplacées, fusion avec la table des produits, chargement dans un tableau. UNIQUE et NBVAL comptent les clients distincts du mois. Les étapes appliquées documentent toute la préparation.",
    "FILTRE me donne en une formule la liste de mes clients d'un département, triée par chiffre d'affaires avec TRIER. Power Query : j'ai combiné les trois exports trimestriels de mes ventes, puis actualisé après l'ajout du troisième fichier.",
    "Power Query combine les fichiers quotidiens des transporteurs déposés dans un dossier, corrige les dates et fusionne avec les commandes. FILTRE extrait les colis en retard du jour, TRIER les classe par date promise. Une #PROPAGATION! venait d'un titre placé sous la formule.",
    "Power Query regroupe les exports mensuels du logiciel de gestion du temps ; je supprime à l'import les colonnes nominatives inutiles à l'analyse. UNIQUE liste les services, FILTRE extrait les absences d'un service choisi.",
    "Power Query combine mes relevés bancaires exportés chaque mois et les rapproche de mes factures par le numéro. FILTRE affiche les factures impayées d'un client choisi dans une liste, TRIER les classe par ancienneté.",
    "Sur le fichier Distrilux : TRIER(FILTRE(…)) pour la région choisie, UNIQUE pour les commerciaux, puis Power Query pour combiner les 12 exports et fusionner avec les clients. J'ai refait la fusion deux fois avant de choisir la bonne jointure, mais l'actualisation fonctionne.",
  ],
  // 5 — C3 tableau croisé dynamique
  [
    "Tableau croisé dynamique depuis T_Ventes : famille en lignes, trimestres en colonnes, montant HT en valeurs. Affichage en % du total : le papier pèse 34 %. Dates groupées par mois et trimestres, montants groupés par tranches de 500 €. Top 5 des commerciaux avec le filtre des dix premiers. Totaux vérifiés avec SOMME.SI.ENS.",
    "Tableau croisé des honoraires par type de mission et par trimestre, en % du total ; regroupement des factures par tranches de montant. J'ai compris pourquoi mon ancien tableau croisé comptait au lieu d'additionner : la colonne était en texte.",
    "Tableau croisé de la marge par famille et par mois, avec différence en % par rapport au mois précédent ; regroupement des prix de vente par tranches. Contrôle du total par SOMME.SI.ENS avant diffusion, actualisation documentée.",
    "Tableau croisé de mon portefeuille : chiffre d'affaires par client et par trimestre, part de chaque client dans mon total, top 10 de mes clients. J'ai vu que trois clients font 40 % de mon chiffre d'affaires.",
    "Tableau croisé des expéditions par transporteur et par semaine, délai moyen en valeurs, regroupement des délais par tranches de deux jours. Le taux de colis en retard s'affiche en % du total de chaque transporteur.",
    "Tableau croisé des jours d'absence par service et par mois, dates groupées, affichage en % du total du service. Aucune colonne nominative n'est placée dans le tableau croisé diffusé.",
    "Tableau croisé de mon chiffre d'affaires par client et par trimestre, part de chaque mission dans le total, regroupement des factures par tranches de 1 000 €. Je l'actualise après chaque nouvelle facture.",
    "Sur le fichier Distrilux : tableau croisé dynamique par famille et par trimestre, dates groupées, tranches de 500 €, pourcentages du total, top 5. Analyse écrite en cinq lignes avec deux chiffres vérifiés.",
  ],
  // 6 — C3 segments, chronologie, modèle de données
  [
    "Segments Commercial et Segment client, chronologie sur la date. Modèle de données : T_Ventes reliée à T_Clients et T_Articles par les codes, analyse par ville et par famille sans aucune RECHERCHEX. Champ calculé Marge et graphique croisé dynamique en barres.",
    "Segment Collaborateur et chronologie sur la date de clôture pour filtrer les dossiers ; modèle de données reliant les factures et les dossiers. LIREDONNEESTABCROISDYNAMIQUE reprend l'encours total dans ma note mensuelle.",
    "Modèle de données avec trois tables (ventes, produits, clients) et relations vérifiées dans la vue diagramme ; mesure de taux de marge ; segments Famille et Région ; chronologie. Graphique croisé dynamique combiné pour le comité.",
    "Segment Département et chronologie sur mes trimestres : je prépare mes tournées en deux clics. Modèle de données reliant mes ventes à la fiche client ; graphique croisé dynamique de mes dix premiers clients.",
    "Segments Transporteur et Entrepôt, chronologie sur la date d'expédition ; modèle de données reliant expéditions, commandes et articles ; graphique croisé dynamique des retards par transporteur.",
    "Segments Service et Motif codé, chronologie sur les mois ; modèle de données reliant absences et effectifs par service, sans données nominatives. Graphique croisé dynamique du taux d'absence par service.",
    "Segment Client et chronologie sur l'année ; modèle de données reliant factures et missions ; champ calculé du taux journalier moyen ; graphique croisé dynamique de mon chiffre d'affaires mensuel.",
    "Sur le fichier Distrilux : deux segments et une chronologie, trois tables reliées dans le modèle de données, champ calculé Marge, graphique croisé dynamique. Les relations m'ont demandé de l'aide, mais je sais maintenant les vérifier.",
  ],
  // 7 — C4 construire le tableau de bord
  [
    "Tableau de bord commercial d'une page : six indicateurs (CA du mois et écart à l'objectif, CA cumulé, taux de marge, panier moyen, clients actifs, livraisons en retard), graphique combiné CA et taux de marge, cascade du CA brut à la marge, sparklines par commercial, segments connectés.",
    "Tableau de bord du cabinet : indicateurs d'encours clients, délai moyen de paiement, honoraires facturés par rapport au budget ; graphique combiné et sparklines par collaborateur ; feuilles Données, Calculs et Tableau de bord séparées.",
    "Tableau de bord du comité de direction : indicateurs de chiffre d'affaires, marge, écart budgétaire ; graphique en cascade de l'écart au budget ; segments Mois et Famille reliés à tous les tableaux croisés ; date de mise à jour automatique.",
    "Mon tableau de bord personnel : indicateurs de chiffre d'affaires par rapport à l'objectif, nombre de visites, taux de transformation des devis ; sparklines par client ; une page lisible sur ma tablette.",
    "Tableau de bord logistique : indicateurs de taux de service, ruptures, délai moyen de livraison, colis en retard par transporteur ; alertes visuelles par mise en forme conditionnelle ; graphique combiné volumes et taux de retard.",
    "Tableau de bord RH : indicateurs d'absentéisme, d'effectif et d'heures supplémentaires par service, avec objectif et seuil d'alerte ; graphique combiné ; aucune donnée nominative sur la page.",
    "Tableau de bord de mon activité : indicateurs de chiffre d'affaires facturé et encaissé, factures en retard, taux d'occupation ; graphique en cascade du chiffre d'affaires au résultat ; une page mise à jour chaque mois.",
    "Sur le fichier Distrilux : cinq indicateurs justifiés, graphique combiné avec axe secondaire, cascade, sparklines, segments connectés, mise en page en Z. Je présenterai ce tableau de bord dans mes entretiens d'embauche comme exemple de réalisation.",
  ],
  // 8 — C4 protéger et diffuser
  [
    "Cellules de saisie des objectifs déverrouillées, feuille protégée en laissant les segments utilisables, structure du classeur protégée. Diffusion par lien SharePoint en lecture seule pour les commerciaux ; la liste nominative des acheteurs ne figure plus dans la version diffusée. Export PDF d'une page.",
    "Feuilles de calcul protégées, classeur chiffré par mot de passe car il contient des données financières des clients ; diffusion de la seule synthèse en PDF. Check-list de huit points avant chaque envoi au client.",
    "Feuille Tableau de bord protégée, cellules d'hypothèses budgétaires seules modifiables ; structure du classeur protégée ; partage en lecture seule pour le comité et en modification pour moi seul{e}. Export PDF paysage d'une page.",
    "Mon fichier de portefeuille est protégé : seules les colonnes de saisie de visite sont modifiables. Je l'envoie à mon responsable en PDF, sans les coordonnées des contacts. Le classeur est chiffré sur mon ordinateur portable.",
    "Planning des préparateurs protégé, seules les cellules d'affectation modifiables ; tableau de bord logistique diffusé en PDF chaque lundi ; dossier partagé en lecture seule pour les chefs d'équipe.",
    "Fichier des absences chiffré par mot de passe et rangé dans un dossier réservé au service RH ; tableau de bord diffusé sans aucune donnée nominative ; feuilles protégées pour éviter toute modification des formules.",
    "Mon classeur de gestion est chiffré et sauvegardé chaque semaine ; les feuilles de calcul sont protégées ; mes clients reçoivent uniquement des factures en PDF.",
    "Sur le fichier Distrilux : cellules de saisie déverrouillées, feuille protégée avec segments utilisables, structure protégée, export PDF d'une page avec la date. J'ai rédigé la check-list « classeur fiable » en huit points.",
  ],
  // 9 — C5 macros
  [
    "Macro MiseEnFormeExport enregistrée avec les références relatives : suppression de deux colonnes, en-têtes en gras sur fond bleu, format monétaire, tri, total. Classeur en .xlsm, code commenté dans l'éditeur Visual Basic, bouton sur la feuille. Testée sur une copie : vingt minutes gagnées chaque mois.",
    "Macro qui met en forme l'export de la balance âgée et ajoute les totaux ; classeur .xlsm ; j'ai lu le code et changé le format des montants. Je n'active jamais les macros d'une pièce jointe inattendue, même si elle semble venir d'un client.",
    "Macro de préparation du reporting : mise en forme, actualisation de tous les tableaux croisés, export PDF. Code lu et modifié dans l'éditeur Visual Basic, commentaires ajoutés ; classeur .xlsm rangé dans un emplacement approuvé.",
    "Macro simple qui trie mon portefeuille et colore les clients à relancer ; bouton sur la feuille ; classeur .xlsm. J'ai compris pourquoi les macros des fichiers téléchargés sont bloquées par défaut.",
    "Macro qui met en forme l'état des stocks du matin et imprime la liste des ruptures ; références relatives pour s'adapter au nombre de lignes ; testée sur une copie avant utilisation.",
    "Macro de mise en forme de l'export des absences, enregistrée dans un classeur .xlsm du service RH ; bouton documenté ; test sur une copie. Je vérifie toujours la provenance d'un fichier avant d'activer son contenu.",
    "Macro qui prépare ma facture mensuelle : copie du modèle, numérotation, mise en forme ; classeur .xlsm ; une ligne du code modifiée pour changer la couleur du titre.",
    "Sur le fichier Distrilux : macro MiseEnFormeExport enregistrée, classeur .xlsm, couleur modifiée dans le code, bouton affecté, test sur un nouvel export. Lire le code VBA me paraissait impossible ; j'en comprends maintenant les lignes principales.",
  ],
];

const BILANS_PERSONNELS = [
  "Ce travail m'a surtout appris à vérifier chaque total avant de le diffuser.",
  "Le plus difficile a été de tenir dans le temps de l'atelier ; je reprendrai le fichier au bureau.",
  "J'ai partagé mon écran avec le formateur, qui m'a fait deux remarques que j'ai intégrées.",
  "Cette partie servira directement pour le cas pratique final du jour 3.",
  "J'ai comparé mon fichier avec celui d'un autre stagiaire en salle de sous-groupe, ce qui m'a fait corriger un oubli.",
  "La correction du formateur m'a permis de repérer une erreur de référence que je ne referai plus.",
  "J'avais des doutes sur ce sujet en arrivant, je me sens maintenant capable de le refaire seul{e}.",
  "Je me suis appuyé{e} sur l'aide-mémoire fourni, que je garderai à côté de mon écran.",
  "Je n'ai pas eu le temps de finaliser la mise en forme, mais les formules sont justes.",
  "J'ai posé une question dans la conversation pendant l'atelier, ce qui m'a évité de partir dans la mauvaise direction.",
  "Je vais appliquer cette méthode dès mon retour sur mes propres fichiers.",
  "Je dois encore gagner en rapidité, mais la démarche est claire pour moi.",
];

/** Banque de la mise en situation à partir de son titre (ou de sa consigne), sinon de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bExercice\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= EXERCICES_PRODUCTIONS.length) return n - 1;
  }
  const c = t.match(/\bC([1-5])\b/);
  if (/diagnostic de d[ée]part/i.test(t)) return 0;
  if (c) {
    const k = parseInt(c[1], 10);
    if (k === 1) return /texte|date|conditionnel|SOMME\.SI/i.test(t) ? 2 : 1;
    if (k === 2) return /FILTRE|Power Query|extrai|consolid/i.test(t) ? 4 : 3;
    if (k === 3) return /segment|chronologie|mod[èe]le de donn[ée]es|graphique/i.test(t) ? 6 : 5;
    if (k === 4) return /prot[ée]g|partag|diffus/i.test(t) ? 8 : 7;
    return 9;
  }
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickEXC21ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isEXC21Formation(intitule, code)) return null;
  const fem = isFeminin(s.civilite, s.prenom);
  const bloc = blocExercice(contexte || "", exerciceIdx);

  // Production tirée par permutation du rang du stagiaire, avec le même décalage pour toutes les
  // banques : un stagiaire garde le même terrain d'un exercice à l'autre, et sur un groupe de
  // 8 stagiaires les 8 productions d'un même exercice sont toutes différentes. Le bilan personnel
  // change d'un exercice à l'autre. L'entreprise du stagiaire est citée quand elle est renseignée.
  const pool = EXERCICES_PRODUCTIONS[bloc];
  const production = pool[rang(stagiaireIdx, 3, pool.length)].replace(/\{commercial_e\}/g, fem ? "commerciale" : "commercial");
  const bilan = BILANS_PERSONNELS[rang(stagiaireIdx, bloc + 11, BILANS_PERSONNELS.length)];
  const entreprise = (s.entreprise || "").trim();
  const contexteEnt = entreprise && entreprise.toLowerCase() !== "entreprise"
    ? `J'ai rattaché l'exercice aux fichiers de ${entreprise}. `
    : "";
  return accorder(`${contexteEnt}${production} ${bilan}`, fem);
}

// ============================================================
// ÉVALUATION DES BESOINS — réponses humanisées, une par stagiaire
// ============================================================

const BESOINS_DIPLOMES = [
  "BTS Négociation et digitalisation de la relation client",
  "BTS Support à l'action managériale ; assistant{e} de direction depuis 2017",
  "BTS Comptabilité et gestion, puis six ans en cabinet d'expertise comptable",
  "Baccalauréat STMG, puis huit ans d'administration des ventes",
  "DUT Gestion logistique et transport",
  "Licence professionnelle Métiers de la gestion et de la comptabilité",
  "BTS Gestion de la PME",
  "Master Contrôle de gestion et audit organisationnel",
  "Baccalauréat professionnel Assistance à la gestion des organisations et de leurs activités",
  "BTS Management commercial opérationnel",
  "Licence de gestion des ressources humaines",
  "Baccalauréat général, puis dix ans de gestion administrative en entreprise",
  "DUT Techniques de commercialisation",
  "Diplôme d'école de commerce, spécialité achats",
  "Baccalauréat professionnel Commerce",
  "DCG (diplôme de comptabilité et de gestion)",
  "BTS Assistant de gestion de PME-PMI, ancien intitulé du BTS Gestion de la PME",
  "Master en sciences de gestion",
  "Aucun diplôme dans le domaine : quinze ans d'expérience en entrepôt, puis responsable d'équipe",
  "Diplôme d'études supérieures obtenu à l'étranger, en cours de reconnaissance",
  "Licence d'économie, puis reconversion dans le conseil en organisation",
  "BTS Transport et prestations logistiques",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir les fichiers d'exercices la veille pour les ouvrir avant la classe virtuelle.",
  "Non, aucune situation de handicap déclarée. Des pauses régulières loin de l'écran me conviennent.",
  "Non. Je porte des lunettes et j'apprécie que le formateur zoome sur les formules quand il partage son écran.",
  "Non, pas de handicap. Je suis peu à l'aise avec la visioconférence ; le test technique avant la session me rassure.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter le référent handicap à tout moment.",
  "Non. Je souhaite seulement disposer de l'aide-mémoire en version numérique pour le relire.",
  "Non, aucune situation de handicap. J'ai un seul écran, je m'organiserai pour alterner la visioconférence et Excel.",
  "Non. Je préfère avoir les supports en PDF pour les annoter.",
  "Non, pas de besoin particulier. Le référent handicap m'a été présenté lors de l'entretien préalable.",
  "Non. Aucune situation de handicap ; je signalerai au formateur toute difficulté éventuelle.",
];

const BESOINS_DISPOS = [
  "Je suis disponible les trois jours de formation, sur les plages <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong>, depuis mon poste de travail en classe virtuelle.",
  "Mon employeur a libéré les trois journées dans mon planning (<strong>09h00 – 12h30</strong> / <strong>13h30 – 17h00</strong>) et une salle au calme pour suivre la classe virtuelle.",
  "Je suis disponible les trois jours de <strong>09h00 à 12h30</strong> et de <strong>13h30 à 17h00</strong>. J'aurai sous la main un de mes fichiers, anonymisé, pour les exercices.",
  "Je peux suivre l'intégralité des trois journées à distance, sur les créneaux <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong>, avec une connexion stable.",
  "Je suis disponible les trois jours (<strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong>). Un collègue assure mes urgences pendant la formation.",
  "Disponibilité complète sur les trois journées (<strong>09h00 – 12h30</strong> / <strong>13h30 – 17h00</strong>). Je suivrai la classe virtuelle depuis mon domicile, au calme.",
  "Les trois jours de formation, je suis disponible de <strong>09h00 à 12h30</strong> et de <strong>13h30 à 17h00</strong> ; ma messagerie sera coupée pendant les séances.",
  "Je suis disponible sur les plages <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong> les trois jours. Je dois seulement me déconnecter à 16h45 le mardi, ce que j'ai signalé au formateur.",
  "Je suivrai les trois journées en classe virtuelle (<strong>09h00 – 12h30</strong> / <strong>13h30 – 17h00</strong>) et je prévois de refaire les exercices le soir.",
  "Aucune contrainte sur les créneaux <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong> des trois jours. J'ai vérifié la caméra, le micro et le partage d'écran.",
];

/** Réponses d'évaluation des besoins propres à la formation « Excel perfectionnement – 21 h », différentes pour chaque stagiaire. */
export function getEXC21EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = exc21Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilEXC21(idx, s.nom, s.prenom);
  const pick = (arr: string[], sel: number) => accorder(arr[rang(base, sel, arr.length)], fem);
  const ent = (txt: string) =>
    accorder(
      txt
        .replace(/\{un\}/g, fem ? "une" : "un")
        .replace(/\{ref\}/g, fem ? "référente" : "référent")
        .replace(/\{le_sal\}/g, fem ? "la salariée" : "le salarié"),
      fem,
    );
  const civilite = s.civilite === "Mme" ? "Madame" : s.civilite === "M." ? "Monsieur" : (s.civilite || "Madame");

  return {
    civilite,
    raisonSociale: hasEntreprise ? (s.entreprise as string) : "/",
    attentes: ent(profil.attentes),
    missions: ent(profil.missions),
    contribution: ent(profil.contribution),
    diplome: pick(BESOINS_DIPLOMES, 4),
    objectif: ent(profil.objectif),
    budget: hasEntreprise
      ? "Formation financée par l'employeur au titre du plan de développement des compétences, avec une prise en charge possible par son OPCO selon ses critères."
      : "Formation financée à titre personnel, ou avec une aide de France Travail selon la situation de la personne.",
    projetPro: ent(profil.projet),
    handicap: pick(BESOINS_HANDICAP, 6),
    // Les disponibilités suivent le nom du stagiaire : elles sont aussi lues hors de la session
    // (getDisponibilitesAnswer), sans rang, et doivent rester identiques partout.
    disponibilites: accorder(BESOINS_DISPOS[seed % BESOINS_DISPOS.length], fem),
  };
}
