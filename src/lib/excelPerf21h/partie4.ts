import type { CourseChapter } from "../courseContent";

export const EXC21_PARTIE4: CourseChapter[] = [
  {
    title: "Chapitre 7 – Automatiser des tâches répétitives avec les macros et une première lecture du VBA (C5)",
    description:
      "Jour 3, début d'après-midi, en classe virtuelle (émargement électronique de la demi-journée). Repérer les tâches répétitives qui méritent une macro chez Distrilux, afficher l'onglet Développeur, enregistrer une macro en références absolues puis relatives, l'enregistrer dans un classeur .xlsm, l'exécuter depuis un bouton, un raccourci ou la barre d'accès rapide, comprendre la sécurité des macros, lire et modifier un code VBA simple dans l'éditeur, déboguer pas à pas et appliquer les bonnes pratiques. Quiz corrigé et cas pratique corrigé en fin de chapitre.",
    sections: [
      {
        title: "7.1 – Objectifs du chapitre et tâches à automatiser chez Distrilux",
        content: `<h3>Objectifs pédagogiques</h3>
<p>À l'issue de ce chapitre, vous serez capable de :</p>
<ul>
<li>repérer, dans votre travail, les tâches répétitives qui justifient une macro, et celles qui relèvent plutôt d'une formule, d'un tableau structuré ou de Power Query ;</li>
<li>afficher l'onglet <strong>Développeur</strong> et utiliser l'<strong>enregistreur de macros</strong> en références absolues et relatives ;</li>
<li>enregistrer un classeur contenant des macros au bon format (<strong>.xlsm</strong>) et choisir où stocker une macro (ce classeur ou le classeur de macros personnelles) ;</li>
<li>exécuter une macro depuis la boîte de dialogue, un raccourci clavier, un bouton placé sur la feuille ou la barre d'outils Accès rapide ;</li>
<li>comprendre les réglages de <strong>sécurité des macros</strong> et réagir correctement face à un fichier qui en contient ;</li>
<li>ouvrir l'éditeur Visual Basic, <strong>lire</strong> un code enregistré, le <strong>nettoyer</strong> et y apporter des modifications simples (texte d'un message, plage, nom de feuille, chemin d'export) ;</li>
<li>exécuter un code pas à pas pour comprendre ce qu'il fait et localiser une erreur.</li>
</ul>
<p>Ce chapitre ne fait pas de vous un développeur VBA : l'objectif de la compétence C5 est de savoir <strong>automatiser vos propres tâches simples</strong>, de manière sûre, et de comprendre suffisamment le code pour l'adapter ou dialoguer avec une personne plus experte.</p>
<h3>Qu'est-ce qu'une macro ?</h3>
<p>Une <strong>macro</strong> est une suite d'instructions enregistrée qu'Excel peut rejouer à la demande. Ces instructions sont écrites dans un langage de programmation, le <strong>VBA</strong> (<em>Visual Basic for Applications</em>), intégré à Excel et aux autres logiciels de bureau Microsoft sur ordinateur (Windows et Mac). Vous pouvez obtenir ce code de deux façons :</p>
<ul>
<li>en <strong>enregistrant</strong> vos manipulations : Excel traduit chaque clic et chaque saisie en lignes de VBA ;</li>
<li>en <strong>écrivant</strong> ou en <strong>modifiant</strong> directement le code dans l'éditeur Visual Basic.</li>
</ul>
<p>Dans la pratique, on combine les deux : on enregistre pour obtenir rapidement une base, puis on relit et on retouche le code.</p>
<blockquote><strong>Attention :</strong> les macros VBA ne fonctionnent pas dans Excel pour le web (navigateur) ni dans les applications mobiles. Un classeur .xlsm s'y ouvre, mais les macros ne s'exécutent pas. Pour automatiser dans Excel pour le web, Microsoft propose les <strong>Office Scripts</strong> (onglet Automatiser, selon les licences), qui reposent sur un autre langage. Ils sont évoqués en 7.7.</blockquote>
<h3>Les tâches répétitives de Distrilux</h3>
<p>Rappel du fil rouge : <strong>Distrilux</strong> est une PME <em>fictive</em> de distribution de fournitures de bureau installée à Colombes (38 salariés). Chaque lundi, le service administration des ventes reçoit un export brut du logiciel de gestion commerciale (fichier CSV) qu'il faut mettre en forme, contrôler, ajouter à la base des ventes et utiliser pour actualiser le tableau de bord. Voici l'inventaire réalisé avec l'équipe :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Tâche</th><th>Fréquence</th><th>Durée manuelle</th><th>Meilleur outil</th><th>Pourquoi</th></tr>
<tr><td>Mettre en forme l'export brut (en-têtes en gras, largeurs de colonnes, format des montants et des dates, volets figés)</td><td>Chaque lundi</td><td>10 min</td><td>Macro enregistrée</td><td>Suite de gestes toujours identiques, sans calcul</td></tr>
<tr><td>Nettoyer les libellés (espaces en trop, majuscules), supprimer les lignes vides, fusionner avec la table Clients</td><td>Chaque lundi</td><td>25 min</td><td>Power Query (chapitre 4)</td><td>Transformation de données reproductible, actualisable d'un clic, sans code</td></tr>
<tr><td>Calculer la marge, la remise, l'écart à l'objectif</td><td>En continu</td><td>—</td><td>Formules dans un tableau structuré</td><td>Les formules se recalculent seules et s'étendent aux nouvelles lignes</td></tr>
<tr><td>Actualiser toutes les requêtes et tous les TCD du tableau de bord</td><td>Chaque lundi</td><td>3 min</td><td>Bouton « Actualiser tout » ou petite macro</td><td>Une seule instruction VBA suffit</td></tr>
<tr><td>Exporter le tableau de bord en PDF daté et l'enregistrer dans le dossier partagé</td><td>Chaque lundi</td><td>5 min</td><td>Macro modifiée à la main</td><td>Le nom du fichier doit contenir la date : l'enregistreur ne sait pas le faire seul</td></tr>
<tr><td>Créer un onglet par commercial avec ses ventes</td><td>Chaque mois</td><td>40 min</td><td>Macro avec boucle, ou segment de TCD + « Afficher les pages de filtre du rapport »</td><td>Les TCD savent le faire sans code ; une macro n'est utile que si la mise en page est spécifique</td></tr>
</table>
<blockquote><strong>À retenir :</strong> avant d'écrire une macro, posez-vous la question : « une formule, un tableau structuré, un TCD ou Power Query ne le feraient-ils pas plus simplement ? ». La macro est l'outil des <strong>gestes répétitifs</strong> (mise en forme, impression, export, navigation, enchaînement d'actions), pas l'outil de calcul.</blockquote>
<h3>Le gain attendu</h3>
<p>Sur l'inventaire ci-dessus, les trois macros retenues (mise en forme, actualisation, export PDF) font gagner environ 18 minutes par semaine, soit près de 14 heures par an pour une seule personne. Le gain le plus important n'est pourtant pas le temps : c'est la <strong>régularité</strong>. Une macro fait toujours la même chose, dans le même ordre, sans oublier une étape, ce qui fiabilise le tableau de bord envoyé à la direction.</p>`,
      },
      {
        title: "7.2 – Préparer Excel : onglet Développeur, format .xlsm et sécurité des macros",
        content: `<h3>Afficher l'onglet Développeur</h3>
<p>L'onglet <strong>Développeur</strong> est masqué par défaut. Pour l'afficher (une seule fois, le réglage est conservé) :</p>
<ol>
<li><strong>Fichier > Options > Personnaliser le ruban</strong> ;</li>
<li>dans la liste de droite « Onglets principaux », cochez <strong>Développeur</strong> ;</li>
<li>cliquez sur <strong>OK</strong>.</li>
</ol>
<p>Sur Mac : <strong>Excel > Préférences > Ruban et barre d'outils</strong>, puis cochez Développeur. L'onglet regroupe notamment : <em>Visual Basic</em>, <em>Macros</em>, <em>Enregistrer une macro</em>, <em>Utiliser les références relatives</em>, <em>Sécurité des macros</em>, <em>Insérer</em> (contrôles de formulaire, dont le bouton).</p>
<h3>Choisir le bon format de fichier</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Extension</th><th>Nom</th><th>Macros</th><th>Usage</th></tr>
<tr><td>.xlsx</td><td>Classeur Excel</td><td>Non : les macros sont supprimées à l'enregistrement</td><td>Format standard, à privilégier quand il n'y a pas de code</td></tr>
<tr><td>.xlsm</td><td>Classeur Excel prenant en charge les macros</td><td>Oui</td><td>Format de travail d'un classeur automatisé</td></tr>
<tr><td>.xlsb</td><td>Classeur binaire Excel</td><td>Oui</td><td>Fichiers volumineux ; format du classeur de macros personnelles PERSONAL.XLSB</td></tr>
<tr><td>.xltm</td><td>Modèle Excel prenant en charge les macros</td><td>Oui</td><td>Modèle à partir duquel on crée de nouveaux classeurs</td></tr>
<tr><td>.xlam</td><td>Complément Excel</td><td>Oui</td><td>Diffuser des macros à plusieurs utilisateurs (usage avancé)</td></tr>
</table>
<p>Si vous enregistrez une macro dans un classeur .xlsx puis faites <strong>Fichier > Enregistrer</strong>, Excel affiche un message : « Les éléments suivants ne peuvent pas être enregistrés dans des classeurs sans macros : projet VB ». Si vous répondez <strong>Oui</strong>, le classeur est enregistré <strong>sans</strong> les macros, qui sont perdues. Répondez <strong>Non</strong>, puis choisissez dans <strong>Enregistrer sous</strong> le type « Classeur Excel (prenant en charge les macros) (*.xlsm) ».</p>
<blockquote><strong>Piège fréquent :</strong> renommer un fichier de .xlsx en .xlsm dans l'explorateur de fichiers ne le transforme pas. Excel refusera de l'ouvrir ou signalera que le format ne correspond pas à l'extension. Passez toujours par <strong>Enregistrer sous</strong>.</blockquote>
<h3>Comprendre la sécurité des macros</h3>
<p>Une macro peut tout faire sur votre poste : supprimer des fichiers, envoyer des données, télécharger un programme. Les macros sont donc un vecteur historique de logiciels malveillants, et Excel les encadre de plusieurs façons.</p>
<h4>Les paramètres des macros</h4>
<p><strong>Développeur > Sécurité des macros</strong> (ou <strong>Fichier > Options > Centre de gestion de la confidentialité > Paramètres du Centre de gestion de la confidentialité > Paramètres des macros</strong>) propose quatre niveaux :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Paramètre</th><th>Effet</th><th>Recommandation</th></tr>
<tr><td>Désactiver les macros VBA sans notification</td><td>Aucune macro ne s'exécute, sans message</td><td>Postes qui n'utilisent jamais de macros</td></tr>
<tr><td>Désactiver les macros VBA avec notification</td><td>Les macros sont bloquées ; une barre jaune « Avertissement de sécurité » permet de les activer pour un fichier de confiance</td><td><strong>Réglage par défaut, à conserver</strong></td></tr>
<tr><td>Désactiver les macros VBA à l'exception des macros signées numériquement</td><td>Seules les macros signées par un éditeur approuvé s'exécutent</td><td>Entreprises qui signent leurs macros</td></tr>
<tr><td>Activer les macros VBA (non recommandé)</td><td>Toutes les macros s'exécutent sans contrôle</td><td><strong>À proscrire</strong></td></tr>
</table>
<p>En entreprise, ces réglages sont souvent imposés par le service informatique (stratégies de groupe) : ils peuvent apparaître grisés. Ne cherchez pas à les contourner.</p>
<h4>Les fichiers venus d'Internet</h4>
<p>Depuis plusieurs années, Microsoft <strong>bloque par défaut les macros des fichiers provenant d'Internet</strong> (pièce jointe d'un courriel, téléchargement). Le fichier porte une marque de provenance, et Excel affiche une barre rouge « Risque de sécurité : Microsoft a bloqué l'exécution des macros, car la source de ce fichier n'est pas fiable ». Il n'y a alors pas de bouton « Activer le contenu ».</p>
<p>Si, et seulement si, le fichier vient d'une source sûre (le fichier d'exercices transmis par le formateur, un collègue identifié qui confirme l'envoi), vous pouvez le débloquer : fermez-le, faites un clic droit sur le fichier dans l'explorateur, <strong>Propriétés</strong>, onglet <strong>Général</strong>, cochez <strong>Débloquer</strong>, puis <strong>OK</strong>. Dans un environnement d'entreprise, la règle peut être différente : suivez la procédure de votre service informatique.</p>
<h4>Les emplacements approuvés et documents approuvés</h4>
<ul>
<li>Un <strong>emplacement approuvé</strong> est un dossier dont les fichiers s'ouvrent avec leurs macros actives, sans avertissement (<strong>Centre de gestion de la confidentialité > Emplacements approuvés</strong>). N'y ajoutez jamais un dossier de téléchargements ou un dossier partagé ouvert à tous.</li>
<li>Un <strong>document approuvé</strong> est un fichier pour lequel vous avez cliqué sur « Activer le contenu » : Excel s'en souvient et ne redemande plus.</li>
</ul>
<blockquote><strong>Règle de sécurité Distrilux :</strong> on n'active jamais les macros d'un fichier reçu par courriel sans en avoir vérifié l'origine par un autre canal (téléphone, messagerie interne). Une facture, un bon de commande ou un « relevé » au format .xlsm envoyé par un expéditeur inconnu est suspect par principe : on le signale au service informatique sans l'ouvrir.</blockquote>
<h3>Préparer le classeur d'exercices</h3>
<p>Pour la suite du chapitre, ouvrez le fichier <strong>Distrilux_J3_Macros.xlsx</strong> reçu avant la journée. Il contient :</p>
<ul>
<li>une feuille <strong>Export_brut</strong> : 312 lignes de ventes de la semaine 37 (colonnes : N° commande, Date, Code client, Client, Commercial, Référence, Désignation, Quantité, Prix unitaire HT, Montant HT), sans aucune mise en forme ;</li>
<li>une feuille <strong>Tableau_de_bord</strong> construite au chapitre 6 ;</li>
<li>une feuille <strong>Paramètres</strong> où figure, en B2, le chemin du dossier d'export PDF.</li>
</ul>
<p>Enregistrez-le immédiatement sous le nom <strong>Distrilux_J3_Macros.xlsm</strong> (<strong>Fichier > Enregistrer sous</strong>, type « Classeur Excel prenant en charge les macros »). Vous travaillerez désormais dans ce fichier.</p>`,
      },
      {
        title: "7.3 – Enregistrer une macro pas à pas : références absolues et relatives",
        content: `<h3>Préparer l'enregistrement</h3>
<p>L'enregistreur capture <strong>tout</strong> ce que vous faites, y compris les erreurs et les clics inutiles. Avant de lancer l'enregistrement :</p>
<ol>
<li>répétez la manipulation une fois « à blanc » et notez les étapes ;</li>
<li>placez-vous dans la situation de départ réelle (ici : export brut sans mise en forme, cellule A1 sélectionnée) ;</li>
<li>décidez si la macro doit agir sur des cellules <strong>fixes</strong> (références absolues) ou <strong>à partir de la cellule active</strong> (références relatives).</li>
</ol>
<h3>Exemple 1 : mettre en forme l'export brut (références absolues)</h3>
<p>Scénario enregistré, en partant de la feuille Export_brut :</p>
<ol>
<li><strong>Développeur > Enregistrer une macro</strong> ;</li>
<li>dans la boîte de dialogue :
<ul>
<li><strong>Nom de la macro</strong> : MiseEnFormeExport (pas d'espace, pas de tiret, commence par une lettre ; le tiret bas est accepté : Mise_En_Forme_Export) ;</li>
<li><strong>Touche de raccourci</strong> : Ctrl+Maj+M (tapez M majuscule dans la case ; évitez une lettre seule en minuscule, qui remplacerait un raccourci d'Excel tant que le classeur est ouvert) ;</li>
<li><strong>Enregistrer la macro dans</strong> : Ce classeur ;</li>
<li><strong>Description</strong> : « Met en forme l'export hebdomadaire des ventes (en-têtes, formats, largeurs, volets). Auteur : ADV, sept. 2026 » ;</li>
</ul></li>
<li>cliquez sur <strong>OK</strong> : l'enregistrement commence (le bouton devient « Arrêter l'enregistrement ») ;</li>
<li>sélectionnez A1:J1, mettez en gras, appliquez un remplissage bleu foncé et une police blanche ;</li>
<li>sélectionnez la colonne B et appliquez le format de date courte ;</li>
<li>sélectionnez les colonnes I:J et appliquez le format Comptabilité ou Nombre à deux décimales avec séparateur de milliers ;</li>
<li>sélectionnez les colonnes A:J et double-cliquez sur une limite de colonne pour l'ajustement automatique ;</li>
<li>cliquez sur A2 puis <strong>Affichage > Figer les volets > Figer les volets</strong> (la ligne 1 reste visible) ;</li>
<li>cliquez sur A1 ;</li>
<li><strong>Développeur > Arrêter l'enregistrement</strong>.</li>
</ol>
<p>Pour tester : copiez la feuille Export_brut d'origine (non mise en forme) depuis le fichier de secours, ou annulez la mise en forme, puis appuyez sur Ctrl+Maj+M. Toute la mise en forme se refait en une fraction de seconde.</p>
<blockquote><strong>Attention :</strong> une macro <strong>ne peut pas être annulée</strong> par Ctrl+Z. L'historique d'annulation est vidé à son exécution. Testez toujours vos macros sur une copie du fichier ou d'une feuille, et enregistrez le classeur avant de lancer une macro qui modifie ou supprime des données.</blockquote>
<h3>Le code produit par l'enregistreur</h3>
<p>Ouvrez l'éditeur (Alt+F11) et double-cliquez sur <strong>Module1</strong> dans l'explorateur de projets. Vous obtenez un code proche de celui-ci (les détails varient selon la version d'Excel) :</p>
<pre>Sub MiseEnFormeExport()
'
' MiseEnFormeExport Macro
' Met en forme l'export hebdomadaire des ventes (en-têtes, formats, largeurs, volets). Auteur : ADV, sept. 2026
'
' Touche de raccourci du clavier: Ctrl+Shift+M
'
    Range("A1:J1").Select
    Selection.Font.Bold = True
    With Selection.Interior
        .Pattern = xlSolid
        .PatternColorIndex = xlAutomatic
        .Color = 6299648
        .TintAndShade = 0
        .PatternTintAndShade = 0
    End With
    With Selection.Font
        .ThemeColor = xlThemeColorDark1
        .TintAndShade = 0
    End With
    Columns("B:B").Select
    Selection.NumberFormat = "m/d/yyyy"
    Columns("I:J").Select
    Selection.NumberFormat = "#,##0.00"
    Columns("A:J").Select
    Columns("A:J").EntireColumn.AutoFit
    Range("A2").Select
    ActiveWindow.FreezePanes = True
    Range("A1").Select
End Sub</pre>
<p>Quelques remarques de lecture :</p>
<ul>
<li>le code est écrit en <strong>anglais</strong> et avec les conventions américaines : le format de date apparaît en « m/d/yyyy » et le format de nombre en « #,##0.00 », mais Excel les affiche bien selon les paramètres régionaux français (14/09/2026 et 1 250,00) ;</li>
<li>les lignes qui commencent par une apostrophe sont des <strong>commentaires</strong> (en vert) : elles ne s'exécutent pas ;</li>
<li>l'enregistreur sélectionne avant d'agir (Select puis Selection) : c'est le reflet de vos clics, et c'est ce que l'on simplifiera en 7.5.</li>
</ul>
<h3>Exemple 2 : références relatives</h3>
<p>Par défaut, l'enregistreur note des adresses <strong>absolues</strong> : Range("A1:J1") désignera toujours A1:J1, quelle que soit la cellule active au lancement. Le bouton <strong>Développeur > Utiliser les références relatives</strong> change ce comportement : les déplacements sont notés <strong>par rapport à la cellule active</strong>.</p>
<p>Cas Distrilux : dans la liste des commandes, l'assistante veut, pour la commande sur laquelle elle se trouve, inscrire « À relancer » deux colonnes plus à droite et surligner la ligne en jaune. La position change à chaque fois : il faut des références relatives.</p>
<ol>
<li>sélectionnez une cellule de la colonne A (une commande) ;</li>
<li>activez <strong>Utiliser les références relatives</strong> (le bouton reste enfoncé), puis <strong>Enregistrer une macro</strong> (nom : MarquerARelancer, raccourci Ctrl+Maj+R) ;</li>
<li>sélectionnez la cellule située deux colonnes à droite, tapez « À relancer », validez ;</li>
<li>revenez sur la cellule de départ, sélectionnez les dix cellules de la ligne, appliquez un remplissage jaune ;</li>
<li>arrêtez l'enregistrement, puis désactivez le bouton des références relatives.</li>
</ol>
<p>Le code obtenu utilise <strong>Offset</strong> (décalage) :</p>
<pre>Sub MarquerARelancer()
    ActiveCell.Offset(0, 2).Range("A1").Select
    ActiveCell.FormulaR1C1 = "À relancer"
    ActiveCell.Offset(0, -2).Range("A1:J1").Select
    With Selection.Interior
        .Color = 65535
    End With
End Sub</pre>
<p><strong>Lecture</strong> : ActiveCell.Offset(0, 2) signifie « la cellule située 0 ligne plus bas et 2 colonnes plus à droite que la cellule active ». Le Range("A1") ou Range("A1:J1") qui suit est <strong>relatif</strong> à cette nouvelle position : il ne désigne pas la cellule A1 de la feuille. C'est une écriture déroutante, propre à l'enregistreur.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Mode</th><th>Code typique</th><th>Comportement</th><th>Quand l'utiliser</th></tr>
<tr><td>Références absolues (par défaut)</td><td>Range("C5").Select</td><td>Agit toujours sur C5</td><td>Mise en forme d'une structure fixe (en-têtes, colonnes connues)</td></tr>
<tr><td>Références relatives</td><td>ActiveCell.Offset(1, 0).Select</td><td>Agit à partir de la cellule active</td><td>Action à répéter « là où je suis » : marquer une ligne, insérer un bloc, descendre d'une ligne</td></tr>
</table>
<blockquote><strong>Piège fréquent :</strong> le bouton « Utiliser les références relatives » reste activé d'un enregistrement à l'autre. Vérifiez son état avant chaque enregistrement : c'est la première cause de macros qui « écrivent n'importe où ».</blockquote>
<h3>Ce que l'enregistreur ne sait pas faire</h3>
<ul>
<li><strong>Prendre des décisions</strong> : « si le montant dépasse 5 000 €, alors… » nécessite une instruction If écrite à la main ;</li>
<li><strong>Répéter</strong> un nombre variable de fois : « pour chaque commercial… » nécessite une boucle ;</li>
<li><strong>S'adapter à la taille des données</strong> : il note la plage exacte sélectionnée (par exemple A1:J313). La semaine suivante, avec 340 lignes, les 27 dernières seront ignorées. On corrige en utilisant la région courante, un tableau structuré ou le calcul de la dernière ligne (7.6) ;</li>
<li><strong>Construire un nom de fichier variable</strong> (date du jour, nom du commercial) ;</li>
<li><strong>Dialoguer avec l'utilisateur</strong> (message, question).</li>
</ul>
<p>C'est pour ces besoins qu'il faut savoir lire et retoucher le code.</p>`,
      },
      {
        title: "7.4 – Exécuter une macro : boîte de dialogue, raccourci, bouton, barre d'accès rapide et classeur de macros personnelles",
        content: `<h3>Les cinq façons de lancer une macro</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Méthode</th><th>Chemin</th><th>Avantage</th><th>Limite</th></tr>
<tr><td>Boîte de dialogue Macro</td><td><strong>Développeur > Macros</strong> ou <strong>Affichage > Macros > Afficher les macros</strong>, ou Alt+F8 ; sélectionner puis <strong>Exécuter</strong></td><td>Toujours disponible ; liste toutes les macros des classeurs ouverts</td><td>Peu pratique pour un utilisateur occasionnel</td></tr>
<tr><td>Raccourci clavier</td><td>Défini à l'enregistrement, ou <strong>Macros > sélectionner > Options</strong></td><td>Très rapide pour l'auteur</td><td>Invisible pour les autres utilisateurs ; risque de conflit avec un raccourci d'Excel</td></tr>
<tr><td>Bouton (contrôle de formulaire) ou forme</td><td><strong>Développeur > Insérer > Bouton (contrôle de formulaire)</strong> ou <strong>Insertion > Formes</strong>, puis <strong>Affecter une macro</strong></td><td>Visible, explicite, idéal pour un tableau de bord partagé</td><td>Lié au classeur ; à positionner hors des zones de données</td></tr>
<tr><td>Barre d'outils Accès rapide</td><td><strong>Fichier > Options > Barre d'outils Accès rapide</strong>, « Choisir les commandes dans : Macros »</td><td>Toujours visible, quel que soit l'onglet actif</td><td>Si le classeur source est fermé, Excel tente de l'ouvrir</td></tr>
<tr><td>Éditeur Visual Basic</td><td>Curseur dans la macro, puis F5 (exécuter) ou F8 (pas à pas)</td><td>Idéal pour tester et déboguer</td><td>Réservé à l'auteur</td></tr>
</table>
<h3>Créer un bouton sur le tableau de bord Distrilux</h3>
<ol>
<li>Allez sur la feuille <strong>Tableau_de_bord</strong> ;</li>
<li><strong>Développeur > Insérer > Contrôles de formulaire > Bouton</strong> (première icône) ;</li>
<li>tracez le bouton dans une zone libre, en haut à droite du tableau de bord ;</li>
<li>la fenêtre <strong>Affecter une macro</strong> s'ouvre : choisissez la macro (par exemple ActualiserTableauDeBord), puis <strong>OK</strong> ;</li>
<li>faites un clic droit sur le bouton, <strong>Modifier le texte</strong>, et tapez un libellé d'action explicite : « Actualiser les données » ;</li>
<li>clic droit, <strong>Format de contrôle > Propriétés</strong> : choisissez « Ne pas déplacer ou dimensionner avec les cellules » pour que le bouton ne se déforme pas quand on modifie les colonnes ; décochez « Imprimer l'objet » pour qu'il n'apparaisse pas dans le PDF.</li>
</ol>
<p>Variante plus esthétique : insérez une <strong>forme</strong> (<strong>Insertion > Formes > Rectangle à coins arrondis</strong>), mettez-la aux couleurs du tableau de bord, tapez le texte dedans, puis clic droit > <strong>Affecter une macro</strong>. Le comportement est identique.</p>
<blockquote><strong>Bonne pratique :</strong> le libellé d'un bouton décrit l'action et son effet (« Exporter le tableau de bord en PDF »), pas le nom technique de la macro (« Macro3 »). Ajoutez au besoin une note sous le bouton : « Pensez à enregistrer avant de cliquer ».</blockquote>
<h3>Ajouter une macro à la barre d'outils Accès rapide</h3>
<ol>
<li><strong>Fichier > Options > Barre d'outils Accès rapide</strong> ;</li>
<li>dans « Choisir les commandes dans les catégories suivantes », sélectionnez <strong>Macros</strong> ;</li>
<li>sélectionnez la macro, cliquez sur <strong>Ajouter</strong> ;</li>
<li>cliquez sur <strong>Modifier</strong> pour choisir une icône et un nom d'affichage ;</li>
<li>dans la liste déroulante en haut à droite, choisissez si la personnalisation s'applique à tous les documents ou seulement à ce classeur.</li>
</ol>
<h3>Le classeur de macros personnelles (PERSONAL.XLSB)</h3>
<p>Une macro enregistrée dans « Ce classeur » n'est disponible que lorsque ce classeur est ouvert. Pour une macro <strong>utile dans tous vos fichiers</strong> (par exemple : mettre en forme n'importe quel export, convertir des nombres stockés en texte, insérer la date et l'heure dans le pied de page), choisissez <strong>Classeur de macros personnelles</strong> dans la liste « Enregistrer la macro dans ».</p>
<ul>
<li>Excel crée alors un classeur caché <strong>PERSONAL.XLSB</strong>, ouvert automatiquement à chaque démarrage d'Excel ;</li>
<li>à la fermeture d'Excel, un message demande si vous voulez enregistrer les modifications du classeur de macros personnelles : répondez <strong>Oui</strong>, sinon la macro est perdue ;</li>
<li>pour le modifier : <strong>Affichage > Afficher</strong> (fenêtre masquée) ou directement dans l'éditeur Visual Basic (projet VBAProject (PERSONAL.XLSB)) ;</li>
<li>ces macros restent <strong>sur votre poste</strong> : un collègue qui ouvre votre fichier ne les a pas. Une macro destinée à un tableau de bord partagé doit donc être stockée dans le classeur lui-même.</li>
</ul>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Où stocker la macro ?</th><th>Choix</th></tr>
<tr><td>Elle ne sert que pour ce fichier (export du tableau de bord Distrilux)</td><td>Ce classeur (.xlsm)</td></tr>
<tr><td>Elle vous sert dans tous vos fichiers, à vous seul</td><td>Classeur de macros personnelles</td></tr>
<tr><td>Elle doit servir à plusieurs personnes sur plusieurs fichiers</td><td>Complément .xlam diffusé par le service informatique (hors programme)</td></tr>
</table>
<h3>Gérer les macros existantes</h3>
<p>La boîte de dialogue <strong>Macro</strong> (Alt+F8) permet aussi de :</p>
<ul>
<li><strong>Modifier</strong> : ouvre l'éditeur Visual Basic sur le code de la macro ;</li>
<li><strong>Supprimer</strong> : supprime la macro (impossible pour PERSONAL.XLSB tant qu'il est masqué : passez par l'éditeur) ;</li>
<li><strong>Options</strong> : modifier le raccourci et la description ;</li>
<li><strong>Pas à pas détaillé</strong> : exécuter ligne par ligne dans l'éditeur.</li>
</ul>
`,
      },
      {
        title: "7.5 – Lire le code VBA : l'éditeur, la structure d'une macro et le modèle objet",
        content: `<h3>L'éditeur Visual Basic (VBE)</h3>
<p>Ouvrez-le par <strong>Développeur > Visual Basic</strong> ou Alt+F11 (Alt+F11 à nouveau pour revenir à Excel). Les zones utiles :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Zone</th><th>Affichage</th><th>Rôle</th></tr>
<tr><td>Explorateur de projets</td><td>Ctrl+R ou Affichage > Explorateur de projets</td><td>Arborescence des classeurs ouverts : feuilles, ThisWorkbook, dossier Modules</td></tr>
<tr><td>Fenêtre Propriétés</td><td>F4</td><td>Propriétés de l'élément sélectionné (par exemple le nom d'un module)</td></tr>
<tr><td>Fenêtre de code</td><td>Double-clic sur un module</td><td>Le texte des macros</td></tr>
<tr><td>Fenêtre Exécution</td><td>Ctrl+G</td><td>Tester une instruction ou afficher une valeur (Debug.Print)</td></tr>
<tr><td>Fenêtre Variables locales</td><td>Affichage > Fenêtre Variables locales</td><td>Valeur des variables pendant le pas à pas</td></tr>
</table>
<p>Les macros enregistrées sont placées dans des <strong>modules standard</strong> (Module1, Module2…). Renommez-les pour vous y retrouver : sélectionnez le module, puis dans la fenêtre Propriétés modifiez (Name), par exemple <em>mod_Export</em>.</p>
<h3>La structure d'une macro</h3>
<pre>Sub NomDeLaMacro()
    ' Commentaire : ce que fait la macro
    instruction 1
    instruction 2
End Sub</pre>
<ul>
<li><strong>Sub</strong> … <strong>End Sub</strong> délimite une procédure. Le nom suit les règles des noms de macro (pas d'espace, commence par une lettre) ;</li>
<li>chaque ligne est une instruction, exécutée de haut en bas ;</li>
<li>l'apostrophe introduit un <strong>commentaire</strong> ;</li>
<li>une instruction trop longue peut être coupée par un espace suivi d'un tiret bas « _ » en fin de ligne ;</li>
<li>VBA ne distingue pas majuscules et minuscules dans les mots-clés : l'éditeur corrige d'ailleurs la casse automatiquement, ce qui est un bon indice qu'un mot est reconnu ;</li>
<li>une ligne affichée en <strong>rouge</strong> contient une erreur de syntaxe.</li>
</ul>
<h3>Le modèle objet : la phrase VBA</h3>
<p>VBA manipule des <strong>objets</strong> emboîtés les uns dans les autres, du plus grand au plus petit, séparés par des points :</p>
<pre>Application.Workbooks("Distrilux_J3_Macros.xlsm").Worksheets("Export_brut").Range("A1")</pre>
<p>On lit : « dans Excel, le classeur Distrilux_J3_Macros.xlsm, la feuille Export_brut, la cellule A1 ». Si l'on omet le début, VBA considère le classeur et la feuille <strong>actifs</strong>. Range("A1") seul désigne donc A1 de la feuille affichée au moment de l'exécution, ce qui peut réserver des surprises.</p>
<p>Sur un objet, on agit de deux manières :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Définition</th><th>Exemple</th><th>Lecture</th></tr>
<tr><td>Propriété</td><td>Une caractéristique, que l'on lit ou modifie (signe =)</td><td>Range("A1").Value = "Total"</td><td>« La valeur de A1 devient Total »</td></tr>
<tr><td>Propriété</td><td>—</td><td>Range("A1:J1").Font.Bold = True</td><td>« La police de A1:J1 passe en gras »</td></tr>
<tr><td>Méthode</td><td>Une action (pas de signe =)</td><td>Range("A2:J400").ClearContents</td><td>« Efface le contenu de A2:J400 »</td></tr>
<tr><td>Méthode avec arguments</td><td>Action paramétrée</td><td>Worksheets("Export_brut").Copy After:=Worksheets(3)</td><td>« Copie la feuille et place la copie après la 3<sup>e</sup> feuille »</td></tr>
</table>
<h3>Les objets les plus utiles</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Objet / écriture</th><th>Signification</th></tr>
<tr><td>ThisWorkbook</td><td>Le classeur qui contient la macro (plus sûr que ActiveWorkbook)</td></tr>
<tr><td>ActiveWorkbook, ActiveSheet, ActiveCell</td><td>Le classeur, la feuille, la cellule actifs au moment de l'exécution</td></tr>
<tr><td>Worksheets("Ventes") ou Sheets("Ventes")</td><td>La feuille nommée Ventes</td></tr>
<tr><td>Range("B2"), Range("A1:J1"), Range("TotalCA")</td><td>Une cellule, une plage, un nom défini</td></tr>
<tr><td>Cells(5, 3)</td><td>La cellule ligne 5, colonne 3, soit C5 (pratique dans les boucles)</td></tr>
<tr><td>Range("A1").CurrentRegion</td><td>La zone de données contiguë autour de A1 (équivalent de Ctrl+A dans un bloc de données)</td></tr>
<tr><td>Columns("B:B"), Rows(1)</td><td>Une colonne, une ligne entières</td></tr>
<tr><td>ActiveSheet.ListObjects("tbl_Ventes")</td><td>Le tableau structuré tbl_Ventes</td></tr>
<tr><td>ActiveSheet.PivotTables("TCD_CA")</td><td>Le tableau croisé dynamique TCD_CA</td></tr>
</table>
<h3>Simplifier le code de l'enregistreur</h3>
<p>Le code enregistré est verbeux : il sélectionne chaque plage avant d'agir et note des propriétés que vous n'avez pas modifiées. On peut presque toujours <strong>supprimer le couple Select / Selection</strong> et agir directement sur l'objet :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Code enregistré</th><th>Code simplifié</th></tr>
<tr><td>Range("A1:J1").Select<br>Selection.Font.Bold = True</td><td>Range("A1:J1").Font.Bold = True</td></tr>
<tr><td>Columns("B:B").Select<br>Selection.NumberFormat = "m/d/yyyy"</td><td>Columns("B").NumberFormat = "dd/mm/yyyy"</td></tr>
<tr><td>With Selection.Interior<br>.Pattern = xlSolid<br>.PatternColorIndex = xlAutomatic<br>.Color = 6299648<br>.TintAndShade = 0<br>.PatternTintAndShade = 0<br>End With</td><td>Range("A1:J1").Interior.Color = RGB(0, 32, 96)</td></tr>
</table>
<p>Version nettoyée et sécurisée de la macro MiseEnFormeExport :</p>
<pre>Sub MiseEnFormeExport()
    ' Met en forme l'export hebdomadaire des ventes, quelle que soit la feuille active
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Worksheets("Export_brut")

    With ws.Range("A1:J1")
        .Font.Bold = True
        .Font.Color = RGB(255, 255, 255)
        .Interior.Color = RGB(0, 32, 96)
    End With

    ws.Columns("B").NumberFormat = "dd/mm/yyyy"
    ws.Columns("H").NumberFormat = "0"
    ws.Columns("I:J").NumberFormat = "#,##0.00 €"
    ws.Columns("A:J").AutoFit

    ' Figer la première ligne (nécessite que la feuille soit affichée)
    ws.Activate
    ActiveWindow.FreezePanes = False
    ws.Range("A2").Select
    ActiveWindow.FreezePanes = True
    ws.Range("A1").Select
End Sub</pre>
<p>Points de lecture :</p>
<ul>
<li><strong>Dim ws As Worksheet</strong> déclare une variable objet ; <strong>Set ws = …</strong> lui affecte la feuille. On écrit ensuite ws.Range(…) au lieu de répéter le chemin complet ;</li>
<li><strong>With … End With</strong> évite de répéter l'objet : chaque ligne qui commence par un point s'applique à ws.Range("A1:J1") ;</li>
<li><strong>RGB(0, 32, 96)</strong> décrit une couleur par ses composantes rouge, vert, bleu (de 0 à 255), plus lisible que 6299648 ;</li>
<li>le symbole € dans le format de nombre fonctionne ; le format est écrit à l'américaine (virgule pour les milliers, point pour les décimales) et affiché à la française ;</li>
<li>figer les volets est l'une des rares actions qui exigent une sélection : on garde donc Select pour cette partie.</li>
</ul>
<blockquote><strong>À retenir :</strong> lire une macro, c'est lire des phrases « objet . propriété = valeur » ou « objet . méthode ». Repérez d'abord <strong>sur quoi</strong> la ligne agit (feuille, plage), puis <strong>ce qu'elle fait</strong>. Les propriétés inutiles notées par l'enregistreur peuvent être supprimées sans risque après test.</blockquote>
<h3>Trouver la signification d'un mot-clé</h3>
<ul>
<li>placez le curseur sur le mot (par exemple AutoFit) et appuyez sur <strong>F1</strong> : l'aide en ligne Microsoft (référence VBA pour Excel sur learn.microsoft.com) s'ouvre sur la page correspondante ;</li>
<li>tapez un objet suivi d'un point (ws.) : l'éditeur propose la liste des propriétés et méthodes disponibles (IntelliSense) ;</li>
<li>l'<strong>Explorateur d'objets</strong> (F2) liste tous les objets et leurs membres ;</li>
<li>l'enregistreur reste le meilleur dictionnaire : pour savoir comment s'écrit une action, enregistrez-la et lisez le code produit.</li>
</ul>`,
      },
      {
        title: "7.6 – Modifier un code simple : variables, messages, conditions, boucles, actualisation et export PDF",
        content: `<h3>Variables et types</h3>
<p>Une <strong>variable</strong> est une case mémoire nommée. On la déclare avec <strong>Dim</strong> :</p>
<pre>Dim nbLignes As Long         ' nombre entier (jusqu'à plus de 2 milliards)
Dim montant As Double        ' nombre décimal
Dim client As String         ' texte
Dim dateExport As Date       ' date
Dim ok As Boolean            ' Vrai / Faux (True / False)
Dim ws As Worksheet          ' objet feuille (affectation avec Set)
Dim cellule As Range         ' objet plage (affectation avec Set)</pre>
<p>Ajoutez <strong>Option Explicit</strong> tout en haut de chaque module (ou cochez <strong>Outils > Options > Déclaration des variables obligatoire</strong> dans l'éditeur) : VBA refusera alors toute variable non déclarée, ce qui détecte immédiatement les fautes de frappe (montnat au lieu de montant).</p>
<h3>Dialoguer avec l'utilisateur : MsgBox et InputBox</h3>
<pre>Sub Saluer()
    Dim prenom As String
    prenom = InputBox("Quel est votre prénom ?", "Distrilux")
    If prenom = "" Then Exit Sub
    MsgBox "Bonjour " &amp; prenom &amp; ", l'export peut commencer.", vbInformation, "Distrilux"
End Sub</pre>
<ul>
<li><strong>InputBox</strong> affiche une zone de saisie et renvoie le texte saisi (texte vide si l'on clique sur Annuler) ;</li>
<li><strong>MsgBox</strong> affiche un message ; le deuxième argument choisit l'icône et les boutons (vbInformation, vbExclamation, vbYesNo…) ;</li>
<li>le signe <strong>&amp;</strong> concatène du texte, comme dans une formule Excel.</li>
</ul>
<p>Demander une confirmation avant une action irréversible :</p>
<pre>If MsgBox("Effacer toutes les données de l'export ?", vbYesNo + vbQuestion, "Confirmation") = vbNo Then
    Exit Sub
End If</pre>
<h3>Prendre une décision : If … Then … Else</h3>
<pre>If Range("J2").Value &gt;= 5000 Then
    Range("K2").Value = "Grosse commande"
ElseIf Range("J2").Value &gt;= 1000 Then
    Range("K2").Value = "Commande moyenne"
Else
    Range("K2").Value = "Petite commande"
End If</pre>
<p>Les opérateurs de comparaison sont les mêmes que dans Excel : =, &lt;&gt; (différent), &lt;, &lt;=, &gt;, &gt;=. On combine les conditions avec <strong>And</strong> et <strong>Or</strong>.</p>
<h3>Répéter : les boucles</h3>
<h4>Pour chaque élément : For Each</h4>
<pre>Sub SignalerGrossesCommandes()
    Dim cellule As Range
    For Each cellule In Worksheets("Export_brut").Range("J2:J313")
        If cellule.Value &gt;= 5000 Then
            cellule.Interior.Color = RGB(255, 235, 156)
        End If
    Next cellule
End Sub</pre>
<p>Remarque : pour ce besoin précis, une <strong>mise en forme conditionnelle</strong> (chapitre 4) serait préférable, car elle se met à jour seule. L'exemple sert à comprendre la boucle.</p>
<h4>Un nombre de fois connu : For … Next</h4>
<pre>Dim i As Long
For i = 2 To 313
    Cells(i, 11).Value = Cells(i, 8).Value * Cells(i, 9).Value   ' K = H x I
Next i</pre>
<h4>Parcourir les feuilles du classeur</h4>
<pre>Dim ws As Worksheet
For Each ws In ThisWorkbook.Worksheets
    Debug.Print ws.Name      ' affiche le nom dans la fenêtre Exécution (Ctrl+G)
Next ws</pre>
<h3>S'adapter au nombre de lignes : la dernière ligne</h3>
<p>Le problème principal du code enregistré est la plage figée (J2:J313). La technique classique consiste à chercher la dernière ligne remplie d'une colonne, en partant du bas de la feuille et en remontant (comme Ctrl+Flèche haut) :</p>
<pre>Dim derniereLigne As Long
With Worksheets("Export_brut")
    derniereLigne = .Cells(.Rows.Count, "A").End(xlUp).Row
    .Range("J2:J" &amp; derniereLigne).NumberFormat = "#,##0.00 €"
End With</pre>
<p>Plus simple encore : si les données sont dans un <strong>tableau structuré</strong> (chapitre 4), on désigne directement sa zone de données, qui s'adapte toute seule :</p>
<pre>Worksheets("Ventes").ListObjects("tbl_Ventes").ListColumns("Montant HT").DataBodyRange.NumberFormat = "#,##0.00 €"</pre>
<blockquote><strong>Bonne pratique :</strong> structurer les données en tableau (Ctrl+L) avant d'automatiser est la meilleure façon d'obtenir des macros robustes : la plage, les noms de colonnes et les formules suivent automatiquement l'évolution des données.</blockquote>
<h3>Macro utile n° 1 : actualiser tout le tableau de bord</h3>
<pre>Sub ActualiserTableauDeBord()
    ' Actualise les requêtes Power Query, les connexions et les TCD du classeur
    ThisWorkbook.RefreshAll
    Application.CalculateUntilAsyncQueriesDone
    ThisWorkbook.Worksheets("Tableau_de_bord").Range("B2").Value = "Données actualisées le " &amp; Format(Now, "dd/mm/yyyy à hh:nn")
    MsgBox "Tableau de bord actualisé.", vbInformation, "Distrilux"
End Sub</pre>
<ul>
<li><strong>RefreshAll</strong> équivaut à <strong>Données > Actualiser tout</strong> (Ctrl+Alt+F5) ;</li>
<li><strong>CalculateUntilAsyncQueriesDone</strong> attend la fin des actualisations en arrière-plan avant de continuer. Si un TCD dépend d'une requête Power Query, désactivez par ailleurs l'actualisation en arrière-plan de la requête (<strong>Données > Requêtes et connexions</strong>, clic droit sur la requête, <strong>Propriétés</strong>, décocher « Activer l'actualisation en arrière-plan ») ; sinon le TCD risque d'être actualisé avant les données ;</li>
<li><strong>Format(Now, "dd/mm/yyyy à hh:nn")</strong> met en forme la date et l'heure du moment (en VBA, « nn » désigne les minutes ; un « à » en dehors des codes de format est recopié tel quel).</li>
</ul>
<h3>Macro utile n° 2 : exporter le tableau de bord en PDF daté</h3>
<p>Enregistrez d'abord l'export manuellement (<strong>Fichier > Exporter > Créer un document PDF/XPS</strong>) : l'enregistreur produit une ligne ExportAsFixedFormat avec un nom de fichier fixe. On la modifie pour construire le nom à partir de la date et du chemin saisi dans la feuille Paramètres :</p>
<pre>Sub ExporterTableauDeBordPDF()
    Dim dossier As String
    Dim nomFichier As String

    dossier = ThisWorkbook.Worksheets("Parametres").Range("B2").Value
    If Right(dossier, 1) &lt;&gt; "\\" Then dossier = dossier &amp; "\\"

    nomFichier = dossier &amp; "Distrilux_TDB_" &amp; Format(Date, "yyyy-mm-dd") &amp; ".pdf"

    ThisWorkbook.Worksheets("Tableau_de_bord").ExportAsFixedFormat _
        Type:=xlTypePDF, _
        Filename:=nomFichier, _
        Quality:=xlQualityStandard, _
        IncludeDocProperties:=True, _
        IgnorePrintAreas:=False, _
        OpenAfterPublish:=False

    MsgBox "PDF enregistré : " &amp; nomFichier, vbInformation, "Distrilux"
End Sub</pre>
<ul>
<li>le nom obtenu est par exemple <em>Distrilux_TDB_2026-09-16.pdf</em> : la date à l'envers (année-mois-jour) permet un tri chronologique dans l'explorateur ;</li>
<li><strong>IgnorePrintAreas:=False</strong> respecte la zone d'impression définie au chapitre 6 (<strong>Mise en page > Zone d'impression</strong>) ;</li>
<li>la ligne coupée par « _ » est une seule instruction ;</li>
<li>la feuille s'appelle ici « Parametres » sans accent dans le code : le nom écrit entre guillemets doit être <strong>strictement identique</strong> à celui de l'onglet. Un accent, un espace ou une majuscule différente provoque l'erreur 9 « L'indice n'appartient pas à la sélection ».</li>
</ul>
<h3>Macro utile n° 3 : enchaîner les étapes</h3>
<p>Une macro peut en appeler d'autres avec <strong>Call</strong> (ou simplement leur nom). On obtient un bouton unique pour la routine du lundi :</p>
<pre>Sub RoutineDuLundi()
    Application.ScreenUpdating = False   ' évite le scintillement de l'écran
    Call MiseEnFormeExport
    Call ActualiserTableauDeBord
    Call ExporterTableauDeBordPDF
    Application.ScreenUpdating = True
End Sub</pre>
<h3>Gérer une erreur simplement</h3>
<p>Si le dossier d'export n'existe pas, ExportAsFixedFormat provoque une erreur et VBA affiche une fenêtre technique. On peut intercepter l'erreur pour afficher un message compréhensible :</p>
<pre>Sub ExporterAvecControle()
    On Error GoTo Probleme
    Call ExporterTableauDeBordPDF
    Exit Sub
Probleme:
    MsgBox "L'export a échoué : vérifiez le dossier indiqué en Parametres!B2." &amp; vbCrLf &amp; _
           "Détail : " &amp; Err.Description, vbExclamation, "Distrilux"
End Sub</pre>
<blockquote><strong>Attention :</strong> n'utilisez pas <strong>On Error Resume Next</strong> pour « faire taire » les erreurs : la macro continue en ignorant les problèmes, et vous croyez à tort que tout s'est bien passé.</blockquote>
<h3>Déboguer : exécuter pas à pas</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Commande</th><th>Touche</th><th>Effet</th></tr>
<tr><td>Exécuter</td><td>F5</td><td>Lance la macro où se trouve le curseur</td></tr>
<tr><td>Pas à pas détaillé</td><td>F8</td><td>Exécute une ligne à la fois ; la ligne suivante est surlignée en jaune</td></tr>
<tr><td>Point d'arrêt</td><td>F9 (ou clic dans la marge grise)</td><td>La macro s'interrompt sur cette ligne (pastille rouge)</td></tr>
<tr><td>Réinitialiser</td><td>Bouton carré bleu ou Exécution > Réinitialiser</td><td>Arrête la macro en cours</td></tr>
<tr><td>Interrompre une macro qui ne s'arrête pas</td><td>Échap ou Ctrl+Pause</td><td>Met la macro en pause (utile en cas de boucle infinie)</td></tr>
<tr><td>Afficher une valeur</td><td>Survol de la variable avec la souris, ou Debug.Print</td><td>Affiche la valeur courante</td></tr>
</table>
<h3>Les messages d'erreur les plus fréquents</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Message</th><th>Cause probable</th><th>Correction</th></tr>
<tr><td>Erreur d'exécution 9 : l'indice n'appartient pas à la sélection</td><td>Nom de feuille ou de classeur mal orthographié, feuille renommée</td><td>Comparer le nom entre guillemets avec l'onglet</td></tr>
<tr><td>Erreur d'exécution 1004</td><td>Action impossible : plage invalide, feuille protégée, chemin inexistant</td><td>Vérifier la plage, ôter la protection, vérifier le dossier</td></tr>
<tr><td>Erreur d'exécution 13 : incompatibilité de type</td><td>Texte placé dans une variable numérique (par exemple une cellule contenant « n.c. »)</td><td>Contrôler les données, utiliser IsNumeric</td></tr>
<tr><td>Erreur d'exécution 91 : variable objet non définie</td><td>Oubli de Set devant l'affectation d'un objet</td><td>Écrire Set ws = …</td></tr>
<tr><td>Erreur de compilation : variable non définie</td><td>Option Explicit actif et variable non déclarée ou mal orthographiée</td><td>Déclarer avec Dim ou corriger la frappe</td></tr>
<tr><td>Erreur de compilation : Sub ou Function non définie</td><td>Appel d'une macro qui n'existe pas (faute de frappe, macro dans un autre classeur)</td><td>Vérifier le nom de la macro appelée</td></tr>
</table>`,
      },
      {
        title: "7.7 – Bonnes pratiques, protection et alternatives aux macros",
        content: `<h3>Dix bonnes pratiques</h3>
<ol>
<li><strong>Testez sur une copie</strong> : une macro ne s'annule pas ;</li>
<li><strong>Enregistrez le classeur avant d'exécuter</strong> une macro qui supprime ou remplace des données ;</li>
<li><strong>Nommez clairement</strong> macros et modules (ExporterTableauDeBordPDF plutôt que Macro3) ;</li>
<li><strong>Commentez</strong> : en tête de chaque macro, indiquez ce qu'elle fait, ses prérequis (feuille, dossier) et la date de dernière modification ;</li>
<li><strong>Désignez les feuilles explicitement</strong> (ThisWorkbook.Worksheets("Ventes")) plutôt que de compter sur la feuille active ;</li>
<li><strong>Évitez les plages figées</strong> : tableaux structurés, noms définis ou calcul de la dernière ligne ;</li>
<li><strong>Placez les paramètres dans une feuille</strong> (chemin d'export, destinataires, seuils) plutôt que dans le code : un utilisateur peut les modifier sans ouvrir l'éditeur ;</li>
<li><strong>Activez Option Explicit</strong> ;</li>
<li><strong>Conservez une version</strong> : avant toute modification importante, enregistrez une copie datée du fichier (Distrilux_TDB_v2_2026-09-16.xlsm) ;</li>
<li><strong>Documentez</strong> dans une feuille « Mode d'emploi » : à quoi sert chaque bouton, dans quel ordre, que faire en cas d'erreur.</li>
</ol>
<h3>Protéger le code et les feuilles</h3>
<ul>
<li><strong>Protéger le projet VBA</strong> : dans l'éditeur, <strong>Outils > Propriétés de VBAProject > Protection</strong>, cochez « Verrouiller le projet pour l'affichage » et saisissez un mot de passe. Le code n'est plus lisible sans mot de passe (protection dissuasive, pas inviolable). Conservez le mot de passe dans le gestionnaire de mots de passe de l'entreprise : s'il est perdu, plus personne ne peut maintenir la macro ;</li>
<li><strong>Feuille protégée</strong> (<strong>Révision > Protéger la feuille</strong>) : une macro qui écrit dans une feuille protégée déclenche l'erreur 1004. Soit on déprotège puis reprotège dans le code (ws.Unprotect "motdepasse" … ws.Protect "motdepasse"), soit on protège avec l'option UserInterfaceOnly:=True, qui laisse les macros modifier la feuille ; cette option doit être réappliquée à chaque ouverture du classeur ;</li>
<li><strong>Le mot de passe écrit en clair dans le code</strong> est lisible par quiconque ouvre l'éditeur : protégez alors aussi le projet VBA.</li>
</ul>
<h3>Partager un classeur avec macros</h3>
<ul>
<li>le destinataire doit utiliser Excel sur ordinateur (Windows ou Mac) ; les macros ne fonctionnent ni dans Excel pour le web ni sur mobile ;</li>
<li>un fichier .xlsm envoyé par courriel sera bloqué à l'ouverture (fichier provenant d'Internet) : privilégiez le dépôt dans le dossier partagé de l'entreprise (SharePoint, OneDrive, serveur), éventuellement déclaré comme emplacement approuvé par le service informatique ;</li>
<li>certaines instructions diffèrent sur Mac (chemins de fichiers avec « / », boîtes de dialogue) : testez sur les deux systèmes si nécessaire ;</li>
<li>si plusieurs personnes ouvrent le fichier en même temps (co-édition), les macros ne sont pas disponibles pour toutes : réservez le classeur automatisé à un « propriétaire » qui produit et diffuse le PDF.</li>
</ul>
<h3>Quand ne pas écrire de macro : les alternatives</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Besoin</th><th>Outil recommandé</th><th>Avantage par rapport à une macro</th></tr>
<tr><td>Importer, nettoyer, fusionner des fichiers chaque semaine</td><td>Power Query (<strong>Données > Obtenir des données</strong>)</td><td>Sans code, étapes visibles et modifiables, actualisation d'un clic, fonctionne sans activer de macros</td></tr>
<tr><td>Recalculer des indicateurs</td><td>Formules, tableaux structurés, fonctions matricielles dynamiques</td><td>Mise à jour automatique</td></tr>
<tr><td>Synthétiser et filtrer</td><td>TCD, segments, chronologies</td><td>Interactif, sans maintenance</td></tr>
<tr><td>Mettre en évidence des valeurs</td><td>Mise en forme conditionnelle</td><td>Se met à jour seule</td></tr>
<tr><td>Contrôler la saisie</td><td>Validation des données</td><td>Bloque l'erreur au moment de la saisie</td></tr>
<tr><td>Automatiser dans Excel pour le web</td><td>Office Scripts (onglet <strong>Automatiser</strong>, selon licence)</td><td>Fonctionne en ligne, s'enregistre comme les macros, langage TypeScript</td></tr>
<tr><td>Enchaîner des actions entre plusieurs applications (courriel, fichiers, Teams)</td><td>Power Automate</td><td>Déclencheurs (réception d'un courriel, heure fixe), flux planifiés</td></tr>
</table>
<blockquote><strong>À retenir :</strong> chez Distrilux, la routine du lundi combine les outils : <strong>Power Query</strong> importe et nettoie l'export, le <strong>tableau structuré</strong> calcule, les <strong>TCD</strong> synthétisent, et une <strong>macro de quelques lignes</strong> actualise le tout et produit le PDF daté. Chaque outil fait ce qu'il fait le mieux.</blockquote>
<h3>L'IA générative et le VBA</h3>
<p>Les assistants conversationnels (Copilot, ChatGPT, Gemini…) savent proposer du code VBA à partir d'une description. C'est utile pour obtenir une base, à trois conditions :</p>
<ul>
<li>ne jamais leur transmettre de données réelles (clients, chiffres) : décrivez seulement la structure (noms de feuilles et de colonnes) ;</li>
<li>relire le code proposé ligne par ligne avec les notions de ce chapitre, et refuser toute instruction que vous ne comprenez pas (suppression de fichiers, envoi de courriels, accès à Internet) ;</li>
<li>tester sur une copie, en pas à pas.</li>
</ul>`,
      },
      {
        title: "7.8 – Quiz de fin de chapitre et corrigé",
        content: `
<p>Répondez aux dix questions, puis consultez le corrigé. Une seule réponse est correcte par question.</p>

<h4>Question 1</h4>
<p>Vous avez enregistré une macro dans un classeur .xlsx. Que se passe-t-il si vous l'enregistrez en conservant ce format ?</p>
<ul>
<li>A. La macro est conservée mais désactivée</li>
<li>B. La macro est supprimée du fichier</li>
<li>C. Excel convertit automatiquement le fichier en .xlsm</li>
<li>D. La macro est copiée dans le classeur de macros personnelles</li>
</ul>

<h4>Question 2</h4>
<p>Quel réglage de sécurité des macros est recommandé pour un poste de travail standard ?</p>
<ul>
<li>A. Activer les macros VBA</li>
<li>B. Désactiver les macros VBA avec notification</li>
<li>C. Ajouter le dossier Téléchargements aux emplacements approuvés</li>
<li>D. Désactiver le Centre de gestion de la confidentialité</li>
</ul>

<h4>Question 3</h4>
<p>L'assistante veut une macro qui inscrit « À relancer » deux colonnes à droite de la cellule où elle se trouve, quelle que soit la ligne. Que doit-elle faire avant l'enregistrement ?</p>
<ul>
<li>A. Activer « Utiliser les références relatives »</li>
<li>B. Figer les volets</li>
<li>C. Enregistrer la macro dans le classeur de macros personnelles</li>
<li>D. Protéger la feuille</li>
</ul>

<h4>Question 4</h4>
<p>Juste après avoir exécuté une macro qui a effacé des données par erreur, vous appuyez sur Ctrl+Z. Que se passe-t-il ?</p>
<ul>
<li>A. Les données réapparaissent</li>
<li>B. Seule la dernière ligne de la macro est annulée</li>
<li>C. Rien : l'annulation n'est pas possible après une macro</li>
<li>D. Excel propose de restaurer la version précédente de la macro</li>
</ul>

<h4>Question 5</h4>
<p>Que fait l'instruction suivante ?</p>
<pre>Range("A1:J1").Font.Bold = True</pre>
<ul>
<li>A. Elle sélectionne la plage A1:J1</li>
<li>B. Elle met en gras la police des cellules A1 à J1</li>
<li>C. Elle vérifie si A1:J1 est en gras</li>
<li>D. Elle copie la mise en forme de A1 vers J1</li>
</ul>

<h4>Question 6</h4>
<p>Une macro doit être disponible dans tous vos fichiers Excel, sur votre poste uniquement. Où l'enregistrer ?</p>
<ul>
<li>A. Dans ce classeur</li>
<li>B. Dans un nouveau classeur</li>
<li>C. Dans le classeur de macros personnelles (PERSONAL.XLSB)</li>
<li>D. Dans la barre d'outils Accès rapide</li>
</ul>

<h4>Question 7</h4>
<p>Une macro affiche « Erreur d'exécution 9 : l'indice n'appartient pas à la sélection » sur la ligne Worksheets("Paramètres").Range("B2"). Quelle est la cause la plus probable ?</p>
<ul>
<li>A. La cellule B2 est vide</li>
<li>B. La feuille ne porte pas exactement le nom « Paramètres »</li>
<li>C. Les macros sont désactivées</li>
<li>D. Le classeur est au format .xlsm</li>
</ul>

<h4>Question 8</h4>
<p>Le code enregistré contient Range("A2:J313"). La semaine suivante, l'export compte 340 lignes. Quelle est la meilleure correction ?</p>
<ul>
<li>A. Remplacer 313 par 1000</li>
<li>B. Réenregistrer la macro chaque semaine</li>
<li>C. Calculer la dernière ligne ou travailler sur un tableau structuré</li>
<li>D. Supprimer les lignes au-delà de 313</li>
</ul>

<h4>Question 9</h4>
<p>Vous recevez d'un expéditeur inconnu un « relevé de commandes » au format .xlsm avec la mention « activez le contenu pour afficher les montants ». Que faites-vous ?</p>
<ul>
<li>A. Vous activez le contenu pour vérifier les montants</li>
<li>B. Vous débloquez le fichier dans ses propriétés</li>
<li>C. Vous ne l'ouvrez pas et vous le signalez au service informatique</li>
<li>D. Vous l'ouvrez dans Excel pour le web, où les macros sont sans danger</li>
</ul>

<h4>Question 10</h4>
<p>Chaque lundi, il faut importer trois fichiers CSV, supprimer les lignes vides, corriger les libellés et les assembler. Quel outil privilégier ?</p>
<ul>
<li>A. Une macro enregistrée</li>
<li>B. Power Query</li>
<li>C. Une mise en forme conditionnelle</li>
<li>D. Un bouton de contrôle de formulaire</li>
</ul>

<h3>Corrigé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Le format .xlsx ne peut pas contenir de code. Excel prévient, et si l'on confirme l'enregistrement au format .xlsx, le projet VBA est supprimé. Il faut choisir « Classeur Excel prenant en charge les macros (*.xlsm) ».</td></tr>
<tr><td>2</td><td>B</td><td>C'est le réglage par défaut : les macros sont bloquées, et l'utilisateur peut les activer en connaissance de cause pour un fichier de confiance. Activer toutes les macros ou approuver le dossier de téléchargements ouvre la porte aux fichiers malveillants.</td></tr>
<tr><td>3</td><td>A</td><td>Les références relatives enregistrent les déplacements par rapport à la cellule active (Offset), et non des adresses fixes.</td></tr>
<tr><td>4</td><td>C</td><td>L'exécution d'une macro vide l'historique d'annulation. D'où la règle : tester sur une copie et enregistrer avant d'exécuter.</td></tr>
<tr><td>5</td><td>B</td><td>On affecte la valeur True (vrai) à la propriété Bold de la police de la plage : le texte passe en gras. Aucune sélection n'est nécessaire.</td></tr>
<tr><td>6</td><td>C</td><td>PERSONAL.XLSB s'ouvre de manière masquée à chaque démarrage d'Excel : ses macros sont disponibles partout, mais seulement sur votre poste.</td></tr>
<tr><td>7</td><td>B</td><td>L'erreur 9 signale un élément introuvable dans une collection : feuille renommée, accent ou espace différent. Une cellule vide ne provoque pas d'erreur.</td></tr>
<tr><td>8</td><td>C</td><td>Remplacer par 1000 traite des lignes vides et échouera un jour ; la dernière ligne calculée (Cells(Rows.Count, "A").End(xlUp).Row) ou un tableau structuré s'adaptent automatiquement.</td></tr>
<tr><td>9</td><td>C</td><td>C'est le scénario typique d'un fichier malveillant. On ne l'ouvre pas, on ne débloque rien, et on alerte le service informatique.</td></tr>
<tr><td>10</td><td>B</td><td>Power Query est conçu pour importer, nettoyer et combiner des données de manière reproductible, sans code et sans activer de macros.</td></tr>
</table>
<p><strong>Interprétation</strong> : 8 à 10 bonnes réponses : notions acquises. 6 ou 7 : relisez les sections 7.2 (sécurité) et 7.3 (références relatives). Moins de 6 : refaites le cas pratique ci-dessous avec le formateur pendant le temps d'échange.</p>`,
      },
      {
        title: "7.9 – Cas pratique corrigé : la routine du lundi de Distrilux",
        content: `<h3>Énoncé</h3>
<p>Mme Leroy, responsable de l'administration des ventes de Distrilux (personnage fictif), vous confie la routine du lundi. Dans le classeur <strong>Distrilux_J3_Macros.xlsm</strong> :</p>
<ol>
<li><strong>Tâche 1</strong> – Enregistrez une macro <em>MiseEnFormeExport</em> qui met en forme la feuille Export_brut : en-têtes A1:J1 en gras, blanc sur fond bleu foncé, dates en jj/mm/aaaa, montants à deux décimales avec le symbole €, colonnes ajustées, première ligne figée ;</li>
<li><strong>Tâche 2</strong> – Nettoyez le code obtenu (suppression des Select inutiles, feuille désignée explicitement, commentaire d'en-tête) ;</li>
<li><strong>Tâche 3</strong> – Écrivez une macro <em>TotaliserExport</em> qui inscrit, deux lignes sous la dernière commande, en colonne I le texte « Total semaine » et en colonne J la somme des montants, quel que soit le nombre de lignes ;</li>
<li><strong>Tâche 4</strong> – Créez une macro <em>ExporterTableauDeBordPDF</em> qui enregistre la feuille Tableau_de_bord en PDF, sous le nom Distrilux_TDB_aaaa-mm-jj.pdf, dans le dossier indiqué en Parametres!B2 ;</li>
<li><strong>Tâche 5</strong> – Placez sur le tableau de bord un bouton « Exporter en PDF » relié à la macro, qui ne s'imprime pas ;</li>
<li><strong>Tâche 6</strong> – Rédigez en trois lignes, dans une feuille « Mode d'emploi », les consignes à destination de la personne qui vous remplacera pendant vos congés.</li>
</ol>
<p>Durée conseillée : 35 minutes. Travaillez sur une copie du fichier.</p>
<h3>Corrigé de la tâche 1</h3>
<p>Points de vigilance de l'enregistrement : vérifier que « Utiliser les références relatives » est <strong>désactivé</strong> (les en-têtes sont toujours en A1:J1), partir de la feuille Export_brut non mise en forme, nommer la macro sans espace, choisir « Ce classeur ». Le classeur est enregistré au format .xlsm.</p>
<h3>Corrigé de la tâche 2</h3>
<pre>Option Explicit

' ============================================================
' MiseEnFormeExport
' Rôle      : met en forme l'export hebdomadaire des ventes
' Prérequis : feuille "Export_brut", en-têtes en ligne 1 (A à J)
' Auteur    : ADV Distrilux - version du 16/09/2026
' ============================================================
Sub MiseEnFormeExport()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Worksheets("Export_brut")

    With ws.Range("A1:J1")
        .Font.Bold = True
        .Font.Color = RGB(255, 255, 255)
        .Interior.Color = RGB(0, 32, 96)
    End With

    ws.Columns("B").NumberFormat = "dd/mm/yyyy"
    ws.Columns("I:J").NumberFormat = "#,##0.00 €"
    ws.Columns("A:J").AutoFit

    ws.Activate
    ActiveWindow.FreezePanes = False
    ws.Range("A2").Select
    ActiveWindow.FreezePanes = True
    ws.Range("A1").Select
End Sub</pre>
<p><strong>Commentaire</strong> : ActiveWindow.FreezePanes = False avant de figer évite de cumuler un ancien figeage placé ailleurs. Le format « dd/mm/yyyy » est explicite ; le format enregistré « m/d/yyyy » aurait aussi fonctionné, car il correspond au format de date courte du système.</p>
<h3>Corrigé de la tâche 3</h3>
<pre>Sub TotaliserExport()
    ' Ajoute une ligne de total deux lignes sous la dernière commande
    Dim ws As Worksheet
    Dim derniereLigne As Long
    Dim ligneTotal As Long

    Set ws = ThisWorkbook.Worksheets("Export_brut")
    derniereLigne = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row
    ligneTotal = derniereLigne + 2

    ws.Cells(ligneTotal, "I").Value = "Total semaine"
    ws.Cells(ligneTotal, "J").Formula = "=SUM(J2:J" &amp; derniereLigne &amp; ")"
    ws.Range(ws.Cells(ligneTotal, "I"), ws.Cells(ligneTotal, "J")).Font.Bold = True
End Sub</pre>
<p><strong>Commentaires</strong> :</p>
<ul>
<li>la propriété <strong>Formula</strong> attend la formule <strong>en anglais</strong> avec la virgule comme séparateur (SUM et non SOMME). Excel l'affichera en français dans la cellule : =SOMME(J2:J313). Pour écrire en français, il existe la propriété <strong>FormulaLocal</strong> : ws.Cells(ligneTotal, "J").FormulaLocal = "=SOMME(J2:J" &amp; derniereLigne &amp; ")" ;</li>
<li>on pourrait calculer le total en VBA (Application.WorksheetFunction.Sum) et écrire une valeur fixe ; écrire une <strong>formule</strong> est préférable, car le total reste juste si une ligne est corrigée à la main ;</li>
<li>que se passe-t-il si la macro est lancée deux fois ? La dernière ligne est recherchée en colonne <strong>A</strong>, et la ligne de total n'a rien en colonne A. La macro réécrit donc au même endroit, sans doublon. C'est un bon réflexe de vérifier ce que produit une deuxième exécution.</li>
</ul>
<h3>Corrigé de la tâche 4</h3>
<pre>Sub ExporterTableauDeBordPDF()
    ' Exporte la feuille Tableau_de_bord en PDF daté
    ' Prérequis : chemin du dossier en Parametres!B2, zone d'impression définie
    Dim dossier As String
    Dim nomFichier As String

    dossier = ThisWorkbook.Worksheets("Parametres").Range("B2").Value
    If dossier = "" Then
        MsgBox "Renseignez le dossier d'export en Parametres!B2.", vbExclamation, "Distrilux"
        Exit Sub
    End If
    If Right(dossier, 1) &lt;&gt; Application.PathSeparator Then
        dossier = dossier &amp; Application.PathSeparator
    End If

    nomFichier = dossier &amp; "Distrilux_TDB_" &amp; Format(Date, "yyyy-mm-dd") &amp; ".pdf"

    On Error GoTo Probleme
    ThisWorkbook.Worksheets("Tableau_de_bord").ExportAsFixedFormat _
        Type:=xlTypePDF, Filename:=nomFichier, _
        Quality:=xlQualityStandard, IgnorePrintAreas:=False, _
        OpenAfterPublish:=False
    MsgBox "PDF enregistré : " &amp; nomFichier, vbInformation, "Distrilux"
    Exit Sub

Probleme:
    MsgBox "Export impossible. Vérifiez que le dossier existe et que vous avez les droits d'écriture." _
        &amp; vbCrLf &amp; "Détail : " &amp; Err.Description, vbExclamation, "Distrilux"
End Sub</pre>
<p><strong>Commentaires</strong> : <strong>Application.PathSeparator</strong> renvoie le séparateur de dossier du système (barre oblique inverse sous Windows, barre oblique sous Mac), ce qui rend la macro compatible avec les deux. Le contrôle de la cellule vide et la gestion d'erreur transforment un message technique en consigne compréhensible. Exécuté le mercredi 16 septembre 2026, le fichier produit s'appelle <em>Distrilux_TDB_2026-09-16.pdf</em>.</p>
<h3>Corrigé de la tâche 5</h3>
<ol>
<li><strong>Développeur > Insérer > Bouton (contrôle de formulaire)</strong>, tracer le bouton en haut à droite du tableau de bord, hors de la zone d'impression si possible ;</li>
<li>dans <strong>Affecter une macro</strong>, choisir ExporterTableauDeBordPDF ;</li>
<li>clic droit > <strong>Modifier le texte</strong> : « Exporter en PDF » ;</li>
<li>clic droit > <strong>Format de contrôle > Propriétés</strong> : « Ne pas déplacer ou dimensionner avec les cellules » et décocher « Imprimer l'objet ».</li>
</ol>
<p>Vérification : cliquer sur le bouton, ouvrir le PDF produit et constater que le bouton n'y figure pas.</p>
<h3>Corrigé de la tâche 6</h3>
<blockquote>Mode d'emploi – Routine du lundi (fichier Distrilux_J3_Macros.xlsm, à ouvrir depuis le dossier partagé ADV, puis « Activer le contenu »).<br>1. Coller l'export de la semaine dans la feuille Export_brut à partir de A1, puis Ctrl+Maj+M (mise en forme) et Alt+F8 > TotaliserExport.<br>2. Sur le tableau de bord, cliquer sur « Actualiser les données », contrôler la date affichée en B2, puis cliquer sur « Exporter en PDF ». En cas de message d'erreur, vérifier le dossier indiqué dans la feuille Parametres et prévenir Mme Leroy.</blockquote>
<h3>Grille d'autocorrection</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Acquis si…</th></tr>
<tr><td>Format et sécurité</td><td>Le fichier est un .xlsm ; les macros sont activées pour ce seul fichier, sans modifier le réglage global</td></tr>
<tr><td>Enregistrement</td><td>La macro reproduit la mise en forme sur un export vierge, sans erreur</td></tr>
<tr><td>Lecture et nettoyage</td><td>Plus de Select inutile ; la feuille est désignée explicitement ; un commentaire d'en-tête existe</td></tr>
<tr><td>Robustesse</td><td>Le total s'adapte au nombre de lignes ; le PDF porte la date du jour</td></tr>
<tr><td>Ergonomie</td><td>Le bouton porte un libellé d'action, ne s'imprime pas ; un mode d'emploi existe</td></tr>
</table>`,
      },
    ],
  },
  {
    title: "Chapitre 8 – Évaluation finale : cas pratique Distrilux complet, barème et corrigé détaillé",
    description:
      "Jour 3, fin d'après-midi, en classe virtuelle. Évaluation finale interne de la formation non certifiante : cas pratique individuel sur le classeur Distrilux couvrant les compétences C1 à C5 (formules avancées, préparation des données, tableaux croisés dynamiques, tableau de bord, macro), déroulé et règles à distance, sujet et données, barème sur 100 points avec seuils d'acquisition par compétence, corrigé détaillé avec formules et résultats attendus, erreurs fréquentes et lien avec l'attestation de fin de formation.",
    sections: [
      {
        title: "8.1 – Organisation de l'évaluation finale à distance",
        content: `<h3>Objectif</h3>
<p>L'évaluation finale vérifie que chaque stagiaire sait <strong>mobiliser les cinq compétences</strong> de la formation sur un cas complet. Elle n'aboutit à aucun diplôme ni titre : ses résultats, compétence par compétence, figurent sur l'<strong>attestation de fin de formation</strong> et alimentent votre plan de progression.</p>
<h3>Déroulé du mercredi 16 septembre 2026</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Horaire</th><th>Séquence</th><th>Modalité</th></tr>
<tr><td>13 h 30 – 14 h 50</td><td>C5 : macros et lecture du VBA (chapitre 7)</td><td>Classe virtuelle, partage d'écran</td></tr>
<tr><td>14 h 50 – 15 h 00</td><td>Lancement de l'évaluation : consignes, envoi du fichier Distrilux_Evaluation.xlsx par la messagerie de la classe virtuelle</td><td>Collectif</td></tr>
<tr><td>15 h 00 – 16 h 15</td><td>Cas pratique individuel (75 minutes)</td><td>Individuel, caméra active, formateur joignable par message privé</td></tr>
<tr><td>16 h 15 – 16 h 20</td><td>Dépôt du fichier rendu (NOM_Prenom_Distrilux.xlsm) dans l'espace de dépôt</td><td>Individuel</td></tr>
<tr><td>16 h 20 – 16 h 35</td><td>QCM de fin de formation (formulaire en ligne)</td><td>Individuel</td></tr>
<tr><td>16 h 35 – 16 h 50</td><td>Correction commentée, retours individuels</td><td>Collectif</td></tr>
<tr><td>16 h 50 – 17 h 00</td><td>Bilan de la formation, questionnaire de satisfaction à chaud, émargement électronique de la demi-journée</td><td>Individuel</td></tr>
</table>
<h3>Règles</h3>
<ul>
<li>documents autorisés : le support de cours, vos fichiers d'exercices, l'aide Microsoft (F1) ; l'IA générative n'est pas autorisée, l'évaluation porte sur votre propre maîtrise ;</li>
<li>le formateur répond aux questions de compréhension du sujet, pas aux questions de méthode ;</li>
<li>en cas de coupure de connexion, prévenez par téléphone au numéro indiqué dans la convocation ; le temps perdu est rattrapé ;</li>
<li>enregistrez votre fichier toutes les dix minutes, au format .xlsm dès que vous ajoutez la macro ;</li>
<li>les tâches sont indépendantes : si vous bloquez, passez à la suivante. Une colonne de secours (« Famille_secours ») est fournie pour que la tâche 3 reste faisable même si la tâche 1 n'est pas réussie.</li>
</ul>`,
      },
      {
        title: "8.2 – Le sujet et les données du cas Distrilux",
        content: `<h3>Contexte</h3>
<p>La direction de Distrilux (PME <em>fictive</em> de distribution de fournitures de bureau, Colombes, 38 salariés) prépare le comité de pilotage de septembre. Elle vous demande d'analyser les ventes de janvier à août 2026 et de livrer un tableau de bord actualisable. Toutes les données sont inventées.</p>
<h3>Le classeur Distrilux_Evaluation.xlsx</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Feuille</th><th>Contenu</th><th>Colonnes</th></tr>
<tr><td>Ventes</td><td>1 254 lignes (janvier à août 2026), plage non structurée</td><td>N° commande, Date, Code client, Code produit, Commercial, Quantité, Prix unitaire HT, Remise, Montant HT</td></tr>
<tr><td>Clients</td><td>186 clients</td><td>Code client, Raison sociale, Ville, Segment (PME, Grand compte, Administration)</td></tr>
<tr><td>Produits</td><td>240 références</td><td>Code produit, Désignation, Famille (Papeterie, Consommables, Informatique, Mobilier), Prix d'achat HT</td></tr>
<tr><td>Objectifs</td><td>4 commerciaux</td><td>Commercial, Secteur, Objectif annuel HT</td></tr>
<tr><td>Parametres</td><td>Dossier d'export en B2</td><td>—</td></tr>
</table>
<p>Objectifs annuels : Inès 780 000 €, Hugo 750 000 €, Clara 720 000 €, Malik 600 000 € (prénoms fictifs).</p>
<h3>Travail demandé</h3>
<h4>Tâche 1 – Formules avancées (C1, 20 points)</h4>
<ol>
<li>Après la préparation de la tâche 2, ajoutez au tableau des ventes les colonnes calculées : <strong>Famille</strong> (depuis Produits, « Inconnu » si absent), <strong>Segment</strong> (depuis Clients, avec INDEX/EQUIV), <strong>Marge</strong> (Montant HT moins Quantité × Prix d'achat HT), <strong>Taille</strong> (« Grande » à partir de 5 000 €, « Moyenne » à partir de 1 000 €, sinon « Petite »), <strong>Mois</strong> (au format aaaa-mm) et <strong>Échéance</strong> (paiement à la fin du mois suivant la commande) ;</li>
<li>dans une feuille Synthèse, calculez : le CA de Clara sur la famille Informatique auprès des grands comptes ; le nombre de commandes d'au moins 5 000 € ; le panier moyen des clients Administration ; le nombre de jours ouvrés entre le 1<sup>er</sup> juillet et le 31 août 2026 (jours fériés listés dans Parametres!D2:D3).</li>
</ol>
<h4>Tâche 2 – Fiabiliser les données (C2, 20 points)</h4>
<ol>
<li>Transformez les trois listes en tableaux structurés nommés tbl_Ventes, tbl_Clients, tbl_Produits ;</li>
<li>repérez et supprimez les commandes en double (même N° commande) ; indiquez leur nombre ;</li>
<li>corrigez les codes clients contenant des espaces superflus ;</li>
<li>ajoutez une validation des données sur la colonne Commercial (liste issue de la feuille Objectifs) ;</li>
<li>appliquez une mise en forme conditionnelle par formule qui colore en orange les lignes dont la remise dépasse 15 % ;</li>
<li>dans la feuille Synthèse, affichez avec une seule formule la liste triée, sans doublon, des clients ayant commandé en août.</li>
</ol>
<h4>Tâche 3 – Tableaux croisés dynamiques (C3, 20 points)</h4>
<ol>
<li>TCD 1 : CA par famille (lignes) et par trimestre (colonnes), avec le pourcentage du total général ;</li>
<li>TCD 2 : CA et marge par commercial, avec un champ calculé Taux de marge ;</li>
<li>ajoutez un segment Segment client et une chronologie sur la date, connectés aux deux TCD ;</li>
<li>créez un graphique croisé dynamique à partir du TCD 1.</li>
</ol>
<h4>Tâche 4 – Tableau de bord (C4, 20 points)</h4>
<ol>
<li>Sur une feuille Tableau_de_bord : quatre indicateurs (CA, taux de marge, nombre de commandes, panier moyen), un graphique combiné CA mensuel et objectif mensuel, un graphique réalisé/objectif par commercial, les segments connectés ;</li>
<li>mise en page : une page A4 paysage, titre, date de mise à jour, source des données ;</li>
<li>protégez la feuille en laissant les segments utilisables.</li>
</ol>
<h4>Tâche 5 – Automatiser (C5, 20 points)</h4>
<ol>
<li>Enregistrez le classeur au format .xlsm ;</li>
<li>créez une macro ActualiserEtExporter qui actualise toutes les données puis exporte le tableau de bord en PDF daté dans le dossier Parametres!B2 ;</li>
<li>reliez-la à un bouton sur le tableau de bord ; commentez le code.</li>
</ol>`,
      },
      {
        title: "8.3 – Le barème et les seuils d'acquisition",
        content: `<p>Le barème est communiqué avec le sujet. Chaque compétence est notée sur 20 points.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Compétence</th><th>Critère observable</th><th>Points</th></tr>
<tr><td rowspan="4">C1 Fonctions avancées</td><td>RECHERCHEX et INDEX/EQUIV corrects, avec gestion de l'absence</td><td>6</td></tr>
<tr><td>Marge et SI.CONDITIONS (ou SI imbriqués) justes</td><td>4</td></tr>
<tr><td>TEXTE, FIN.MOIS, NB.JOURS.OUVRES corrects</td><td>4</td></tr>
<tr><td>SOMME.SI.ENS, NB.SI.ENS, MOYENNE.SI.ENS justes, références adaptées</td><td>6</td></tr>
<tr><td rowspan="4">C2 Fiabiliser les données</td><td>Tableaux structurés nommés, références structurées utilisées</td><td>5</td></tr>
<tr><td>Doublons et espaces traités, nombre de doublons indiqué</td><td>5</td></tr>
<tr><td>Validation par liste et MFC par formule opérationnelles</td><td>5</td></tr>
<tr><td>Formule TRIER/UNIQUE/FILTRE correcte</td><td>5</td></tr>
<tr><td rowspan="4">C3 TCD</td><td>TCD 1 juste, regroupement par trimestre, % du total</td><td>6</td></tr>
<tr><td>TCD 2 avec champ calculé exact</td><td>5</td></tr>
<tr><td>Segment et chronologie connectés aux deux TCD</td><td>5</td></tr>
<tr><td>Graphique croisé dynamique pertinent</td><td>4</td></tr>
<tr><td rowspan="4">C4 Tableau de bord</td><td>Indicateurs justes et liés aux données</td><td>6</td></tr>
<tr><td>Graphiques adaptés (combiné, comparaison), lisibles</td><td>6</td></tr>
<tr><td>Mise en page A4 paysage, titre, date, source</td><td>4</td></tr>
<tr><td>Protection fonctionnelle (segments utilisables)</td><td>4</td></tr>
<tr><td rowspan="4">C5 Automatiser</td><td>Fichier .xlsm, macro présente</td><td>4</td></tr>
<tr><td>Actualisation et export PDF fonctionnels</td><td>8</td></tr>
<tr><td>Nom de fichier daté, dossier paramétré</td><td>4</td></tr>
<tr><td>Bouton et commentaires</td><td>4</td></tr>
<tr><td colspan="2"><strong>Total</strong></td><td><strong>100</strong></td></tr>
</table>
<h3>Seuils</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Note par compétence</th><th>Niveau porté sur l'attestation</th></tr>
<tr><td>16 à 20</td><td>Acquis (maîtrise)</td></tr>
<tr><td>12 à 15</td><td>Acquis</td></tr>
<tr><td>8 à 11</td><td>En cours d'acquisition</td></tr>
<tr><td>0 à 7</td><td>Non acquis</td></tr>
</table>
<p>Les objectifs de la formation sont considérés comme atteints lorsque le stagiaire obtient au moins 60 points sur 100 et au moins 12 sur 20 dans quatre compétences sur cinq. Le QCM de fin de formation (20 questions) est porté à titre complémentaire ; il permet de distinguer une erreur de connaissance d'une erreur de manipulation. Une compétence « en cours d'acquisition » donne lieu à une recommandation écrite (exercices ciblés, accompagnement à 30 jours).</p>`,
      },
      {
        title: "8.4 – Corrigé détaillé des tâches 1 et 2 (C1, C2)",
        content: `<h3>Tâche 2 en premier : préparer les données</h3>
<p>On commence logiquement par la tâche 2, car les formules de la tâche 1 utilisent les tableaux structurés.</p>
<ol>
<li><strong>Tableaux</strong> : cellule dans la liste, Ctrl+L, « Mon tableau comporte des en-têtes », puis <strong>Création de tableau > Nom du tableau</strong> : tbl_Ventes (de même tbl_Clients, tbl_Produits) ;</li>
<li><strong>Doublons</strong> : pour les repérer, ajoutez temporairement =NB.SI([N° commande];[@[N° commande]]) et filtrez les valeurs supérieures à 1 ; on trouve <strong>6 commandes en double</strong> (12 lignes). Pour les supprimer : <strong>Création de tableau > Supprimer les doublons</strong>, en cochant uniquement N° commande. Excel indique « 6 valeurs en double trouvées et supprimées ; 1 248 valeurs uniques conservées » ;</li>
<li><strong>Espaces</strong> : colonne temporaire =SUPPRESPACE([@[Code client]]), puis copier et <strong>Collage spécial > Valeurs</strong> sur la colonne d'origine, et suppression de la colonne temporaire ; 14 codes étaient concernés (sans correction, ils renvoient « Inconnu » ou #N/A dans les recherches) ;</li>
<li><strong>Validation</strong> : sélection de la colonne Commercial du tableau, <strong>Données > Validation des données > Liste</strong>, source =INDIRECT("tbl_Objectifs[Commercial]") si la feuille Objectifs est mise en tableau, ou un nom défini lst_Commerciaux ;</li>
<li><strong>MFC</strong> : sélection des données de tbl_Ventes (sans les en-têtes), <strong>Accueil > Mise en forme conditionnelle > Nouvelle règle > Utiliser une formule…</strong> : =$H2&gt;15% (H = Remise, ligne 2 = première ligne de données), format remplissage orange. Le $ devant la colonne seulement colore toute la ligne ;</li>
<li><strong>Liste des clients d'août</strong> : =TRIER(UNIQUE(FILTRE(tbl_Ventes[Code client];(tbl_Ventes[Date]&gt;=DATE(2026;8;1))*(tbl_Ventes[Date]&lt;=DATE(2026;8;31));"Aucun"))). Le résultat se répand automatiquement : 97 clients.</li>
</ol>
<h3>Tâche 1 : colonnes calculées</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Colonne</th><th>Formule attendue (première ligne, recopiée automatiquement)</th></tr>
<tr><td>Famille</td><td>=RECHERCHEX([@[Code produit]];tbl_Produits[Code produit];tbl_Produits[Famille];"Inconnu")</td></tr>
<tr><td>Segment</td><td>=SIERREUR(INDEX(tbl_Clients[Segment];EQUIV([@[Code client]];tbl_Clients[Code client];0));"Inconnu")</td></tr>
<tr><td>Marge</td><td>=[@[Montant HT]]-[@Quantité]*RECHERCHEX([@[Code produit]];tbl_Produits[Code produit];tbl_Produits[Prix d''achat HT])</td></tr>
<tr><td>Taille</td><td>=SI.CONDITIONS([@[Montant HT]]&gt;=5000;"Grande";[@[Montant HT]]&gt;=1000;"Moyenne";VRAI;"Petite")</td></tr>
<tr><td>Mois</td><td>=TEXTE([@Date];"aaaa-mm")</td></tr>
<tr><td>Échéance</td><td>=FIN.MOIS([@Date];1)</td></tr>
</table>
<p><strong>Points d'attention</strong> :</p>
<ul>
<li>dans une référence structurée, l'apostrophe d'un nom de colonne doit être précédée d'une autre apostrophe, qui sert de caractère d'échappement : tbl_Produits[Prix d''achat HT]. Excel l'ajoute automatiquement si vous cliquez sur la colonne au lieu de taper son nom : construisez donc la formule en cliquant dans le tableau ;</li>
<li>pour Taille, l'ordre des tests est essentiel : tester « &gt;=1000 » avant « &gt;=5000 » classerait toutes les grandes commandes en « Moyenne » ;</li>
<li>pour Échéance, appliquez le format date courte (la formule renvoie un numéro de série) ; une commande du 14/09/2026 a pour échéance le 31/10/2026 ;</li>
<li>équivalent pour Excel 2016-2019 : RECHERCHEX et SI.CONDITIONS n'existent pas dans Excel 2016 ; utilisez INDEX/EQUIV et des SI imbriqués.</li>
</ul>
<h3>Tâche 1 : feuille Synthèse</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Formule</th><th>Résultat attendu</th></tr>
<tr><td>CA de Clara, Informatique, grands comptes</td><td>=SOMME.SI.ENS(tbl_Ventes[Montant HT];tbl_Ventes[Commercial];"Clara";tbl_Ventes[Famille];"Informatique";tbl_Ventes[Segment];"Grand compte")</td><td>86 450,00 €</td></tr>
<tr><td>Nombre de commandes d'au moins 5 000 €</td><td>=NB.SI.ENS(tbl_Ventes[Montant HT];"&gt;=5000")</td><td>42</td></tr>
<tr><td>Panier moyen Administration</td><td>=MOYENNE.SI.ENS(tbl_Ventes[Montant HT];tbl_Ventes[Segment];"Administration")</td><td>1 736,20 €</td></tr>
<tr><td>Jours ouvrés du 01/07 au 31/08/2026</td><td>=NB.JOURS.OUVRES(DATE(2026;7;1);DATE(2026;8;31);Parametres!D2:D3)</td><td>43</td></tr>
</table>
<p>Vérification du dernier calcul : juillet 2026 compte 23 jours du lundi au vendredi, août 21, soit 44 ; le 14 juillet (mardi) est férié, le 15 août tombe un samedi et ne retire rien : 44 − 1 = <strong>43</strong>. Une réponse de 44 signale l'oubli de l'argument jours fériés.</p>
<p>Bonne pratique attendue : placer les critères (« Clara », « Informatique »…) dans des cellules et y faire référence, plutôt que de les écrire dans la formule ; cela rapporte la totalité des points du critère « références adaptées ».</p>`,
      },
      {
        title: "8.5 – Corrigé détaillé des tâches 3 à 5 (C3, C4, C5) et erreurs fréquentes",
        content: `<h3>Tâche 3 : tableaux croisés dynamiques</h3>
<p><strong>TCD 1</strong> : cellule dans tbl_Ventes, <strong>Insertion > Tableau croisé dynamique</strong>, nouvelle feuille. Famille en Lignes, Date en Colonnes (clic droit sur une date > <strong>Grouper</strong> > Trimestres et Années), Montant HT en Valeurs deux fois ; sur le second, <strong>Paramètres des champs de valeurs > Afficher les valeurs > % du total général</strong>. Résultats attendus :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille</th><th>CA janv.-août</th><th>% du total</th></tr>
<tr><td>Consommables</td><td>648 900 €</td><td>34,8 %</td></tr>
<tr><td>Papeterie</td><td>512 300 €</td><td>27,5 %</td></tr>
<tr><td>Informatique</td><td>455 800 €</td><td>24,5 %</td></tr>
<tr><td>Mobilier</td><td>245 400 €</td><td>13,2 %</td></tr>
<tr><td><strong>Total</strong></td><td><strong>1 862 400 €</strong></td><td><strong>100 %</strong></td></tr>
</table>
<p>Par trimestre : T1 683 600 €, T2 716 700 €, T3 (juillet et août seulement) 462 100 €.</p>
<p><strong>TCD 2</strong> : Commercial en Lignes, Montant HT et Marge en Valeurs. Champ calculé : <strong>Analyse du tableau croisé dynamique > Champs, éléments et jeux > Champ calculé</strong>, nom Taux de marge, formule =Marge/'Montant HT', format pourcentage. Taux global attendu : <strong>28,0 %</strong> (521 470 € de marge). Erreur fréquente : faire la moyenne des taux ligne à ligne, ce qui donne un résultat faux ; le champ calculé divise bien la somme des marges par la somme des montants.</p>
<p><strong>Segment et chronologie</strong> : <strong>Analyse du tableau croisé dynamique > Insérer un segment</strong> (Segment) et <strong>Insérer une chronologie</strong> (Date), puis sur chacun <strong>Connexions de rapport</strong> : cocher les deux TCD (ils doivent partager le même cache, ce qui est le cas s'ils sont créés à partir du même tableau).</p>
<p><strong>Graphique</strong> : TCD 1 sélectionné, <strong>Analyse du tableau croisé dynamique > Graphique croisé dynamique</strong>, histogramme groupé (comparaison des familles par trimestre).</p>
<h3>Tâche 4 : tableau de bord</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Formule possible</th><th>Valeur sans filtre</th></tr>
<tr><td>CA</td><td>=SOMME(tbl_Ventes[Montant HT]) ou LIREDONNEESTABCROISDYNAMIQUE</td><td>1 862 400 €</td></tr>
<tr><td>Taux de marge</td><td>=SOMME(tbl_Ventes[Marge])/SOMME(tbl_Ventes[Montant HT])</td><td>28,0 %</td></tr>
<tr><td>Nombre de commandes</td><td>=LIGNES(tbl_Ventes)</td><td>1 248</td></tr>
<tr><td>Panier moyen</td><td>=CA / nombre de commandes</td><td>1 492,31 €</td></tr>
</table>
<p>Pour que les indicateurs réagissent aux segments, on les lit dans un TCD de calcul (masqué ou placé sur une feuille technique) avec LIREDONNEESTABCROISDYNAMIQUE : les formules SOMME sur le tableau ne tiennent pas compte des segments.</p>
<p>Réalisé à fin août comparé à l'objectif proratisé (8/12) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Commercial</th><th>Réalisé</th><th>Objectif proratisé</th><th>Taux d'atteinte</th></tr>
<tr><td>Inès</td><td>538 200 €</td><td>520 000 €</td><td>103,5 %</td></tr>
<tr><td>Hugo</td><td>471 900 €</td><td>500 000 €</td><td>94,4 %</td></tr>
<tr><td>Clara</td><td>503 600 €</td><td>480 000 €</td><td>104,9 %</td></tr>
<tr><td>Malik</td><td>348 700 €</td><td>400 000 €</td><td>87,2 %</td></tr>
</table>
<p>Graphiques attendus : graphique <strong>combiné</strong> (<strong>Insertion > Graphiques recommandés > Tous les graphiques > Graphique combiné</strong>) avec le CA mensuel en histogramme et l'objectif mensuel (2 850 000 / 12 = 237 500 €) en courbe ; graphique à barres réalisé/objectif par commercial. Un graphique en secteurs à huit mois ou un graphique 3D sont pénalisés (lisibilité).</p>
<p>Mise en page : <strong>Mise en page > Orientation > Paysage</strong>, zone d'impression sur le tableau de bord, <strong>Ajuster > 1 page en largeur, 1 page en hauteur</strong> ; en-tête ou cellule titre, cellule « Mise à jour le », mention « Source : export gestion commerciale, janvier-août 2026 ».</p>
<p>Protection : la méthode attendue consiste à déverrouiller chaque segment et la chronologie (clic droit > <strong>Taille et propriétés > Propriétés</strong>, décocher « Verrouillé »), puis à protéger la feuille (<strong>Révision > Protéger la feuille</strong>) en cochant « Utiliser le tableau croisé dynamique et le graphique croisé dynamique ». Les segments restent cliquables, les formules et la mise en page sont protégées.</p>
<h3>Tâche 5 : macro</h3>
<pre>Option Explicit

Sub ActualiserEtExporter()
    ' Actualise toutes les données puis exporte le tableau de bord en PDF daté
    ' Prérequis : dossier d'export en Parametres!B2
    Dim ws As Worksheet
    Dim dossier As String

    Set ws = ThisWorkbook.Worksheets("Tableau_de_bord")
    ThisWorkbook.RefreshAll
    Application.CalculateUntilAsyncQueriesDone

    dossier = ThisWorkbook.Worksheets("Parametres").Range("B2").Value
    If Right(dossier, 1) &lt;&gt; Application.PathSeparator Then dossier = dossier &amp; Application.PathSeparator

    ws.ExportAsFixedFormat Type:=xlTypePDF, _
        Filename:=dossier &amp; "Distrilux_TDB_" &amp; Format(Date, "yyyy-mm-dd") &amp; ".pdf", _
        IgnorePrintAreas:=False, OpenAfterPublish:=False
    MsgBox "Tableau de bord actualisé et exporté.", vbInformation, "Distrilux"
End Sub</pre>
<p>Remarque : la feuille étant protégée, l'actualisation des TCD peut échouer (erreur 1004). Deux réponses valables : déprotéger en début de macro et reprotéger à la fin (ws.Unprotect / ws.Protect), ou protéger avec UserInterfaceOnly:=True. Le correcteur accorde les points si l'une des deux est présente ou si le stagiaire a identifié le problème en commentaire.</p>
<h3>Erreurs les plus fréquentes observées</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Erreur</th><th>Conséquence</th><th>Remède</th></tr>
<tr><td>Doublons supprimés sur toutes les colonnes au lieu du seul N° commande</td><td>Doublons conservés (une ligne diffère par la remise)</td><td>Cocher uniquement la clé</td></tr>
<tr><td>SI.CONDITIONS dans le mauvais ordre</td><td>Aucune « Grande » commande</td><td>Tester du seuil le plus haut au plus bas</td></tr>
<tr><td>Oubli des jours fériés</td><td>44 au lieu de 43</td><td>Troisième argument de NB.JOURS.OUVRES</td></tr>
<tr><td>Moyenne des taux de marge</td><td>Taux faussé</td><td>Champ calculé ou rapport des sommes</td></tr>
<tr><td>Segment non connecté au second TCD</td><td>Indicateurs incohérents</td><td>Connexions de rapport</td></tr>
<tr><td>Fichier rendu en .xlsx</td><td>Macro perdue, tâche 5 à 0</td><td>Enregistrer sous .xlsm</td></tr>
</table>
<p>Chaque stagiaire reçoit sa grille complétée, ses points par compétence et un commentaire personnalisé, repris dans l'attestation de fin de formation.</p>`,
      },
    ],
  },
  {
    title: "Chapitre 9 – Boîte à outils : aide-mémoire, raccourcis, glossaire, check-list et ressources",
    description:
      "Fiches de référence à conserver après la formation : aide-mémoire des fonctions vues en C1 et C2 avec leur syntaxe française et leur équivalent pour Excel 2016-2019, raccourcis clavier utiles, glossaire, check-list d'un classeur fiable et ressources officielles Microsoft Support pour continuer à progresser.",
    sections: [
      {
        title: "9.1 – Aide-mémoire des fonctions",
        content: `<p>Syntaxe française, séparateur « ; ». Les arguments entre crochets sont facultatifs.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Syntaxe</th><th>Exemple Distrilux</th><th>Excel 2016-2019</th></tr>
<tr><td>RECHERCHEX</td><td>RECHERCHEX(valeur_cherchée; tableau_recherche; tableau_renvoyé; [si_non_trouvé]; [mode_correspondance]; [mode_recherche])</td><td>=RECHERCHEX(D2;tbl_Produits[Code produit];tbl_Produits[Famille];"Inconnu")</td><td>INDEX/EQUIV</td></tr>
<tr><td>INDEX / EQUIV</td><td>INDEX(plage; EQUIV(valeur; plage_recherche; 0))</td><td>=INDEX(tbl_Clients[Segment];EQUIV(C2;tbl_Clients[Code client];0))</td><td>Disponible</td></tr>
<tr><td>RECHERCHEV</td><td>RECHERCHEV(valeur; table; n°_colonne; FAUX)</td><td>À réserver aux fichiers anciens ; la clé doit être en première colonne</td><td>Disponible</td></tr>
<tr><td>SI.CONDITIONS</td><td>SI.CONDITIONS(test1; valeur1; test2; valeur2; …)</td><td>=SI.CONDITIONS(J2&gt;=5000;"Grande";J2&gt;=1000;"Moyenne";VRAI;"Petite")</td><td>SI imbriqués (2019 : disponible)</td></tr>
<tr><td>ET / OU</td><td>ET(test1; test2; …) / OU(…)</td><td>=SI(ET(H2&gt;15%;J2&gt;1000);"À valider";"")</td><td>Disponible</td></tr>
<tr><td>SOMME.SI.ENS</td><td>SOMME.SI.ENS(plage_somme; plage_critères1; critère1; …)</td><td>=SOMME.SI.ENS(J:J;E:E;"Clara";L:L;"Informatique")</td><td>Disponible</td></tr>
<tr><td>NB.SI.ENS</td><td>NB.SI.ENS(plage_critères1; critère1; …)</td><td>=NB.SI.ENS(J:J;"&gt;=5000")</td><td>Disponible</td></tr>
<tr><td>MOYENNE.SI.ENS</td><td>MOYENNE.SI.ENS(plage_moyenne; plage_critères1; critère1; …)</td><td>=MOYENNE.SI.ENS(J:J;M:M;"Administration")</td><td>Disponible</td></tr>
<tr><td>SIERREUR</td><td>SIERREUR(valeur; valeur_si_erreur)</td><td>=SIERREUR(J2/F2;0)</td><td>Disponible</td></tr>
<tr><td>GAUCHE / DROITE / STXT</td><td>GAUCHE(texte; nb) / STXT(texte; début; nb)</td><td>=GAUCHE(C2;3) renvoie le préfixe du code client</td><td>Disponible</td></tr>
<tr><td>CONCAT / JOINDRE.TEXTE</td><td>JOINDRE.TEXTE(délimiteur; ignorer_vide; texte1; …)</td><td>=JOINDRE.TEXTE(" – ";VRAI;B2;C2)</td><td>CONCATENER ou &amp; (2019 : disponibles)</td></tr>
<tr><td>TEXTE</td><td>TEXTE(valeur; "format")</td><td>=TEXTE(B2;"aaaa-mm")</td><td>Disponible</td></tr>
<tr><td>SUPPRESPACE</td><td>SUPPRESPACE(texte)</td><td>=SUPPRESPACE(C2)</td><td>Disponible</td></tr>
<tr><td>AUJOURDHUI</td><td>AUJOURDHUI()</td><td>=AUJOURDHUI()-B2 (ancienneté d'une commande en jours)</td><td>Disponible</td></tr>
<tr><td>DATEDIF</td><td>DATEDIF(date_début; date_fin; "y" | "m" | "d")</td><td>=DATEDIF(E2;AUJOURDHUI();"m") (fonction non documentée dans l'assistant)</td><td>Disponible</td></tr>
<tr><td>NB.JOURS.OUVRES</td><td>NB.JOURS.OUVRES(date_début; date_fin; [jours_fériés])</td><td>=NB.JOURS.OUVRES(DATE(2026;7;1);DATE(2026;8;31);Parametres!D2:D3)</td><td>Disponible</td></tr>
<tr><td>FIN.MOIS</td><td>FIN.MOIS(date; nb_mois)</td><td>=FIN.MOIS(B2;1)</td><td>Disponible</td></tr>
<tr><td>FILTRE</td><td>FILTRE(tableau; inclure; [si_vide])</td><td>=FILTRE(tbl_Ventes;tbl_Ventes[Commercial]="Hugo";"Aucune")</td><td>Filtre avancé ou TCD</td></tr>
<tr><td>TRIER</td><td>TRIER(tableau; [index_tri]; [ordre_tri])</td><td>=TRIER(A2:B20;2;-1) (décroissant sur la 2<sup>e</sup> colonne)</td><td>Tri manuel</td></tr>
<tr><td>UNIQUE</td><td>UNIQUE(tableau; [par_col]; [exactement_une_fois])</td><td>=TRIER(UNIQUE(tbl_Ventes[Code client]))</td><td>Supprimer les doublons sur une copie</td></tr>
<tr><td>LIREDONNEESTABCROISDYNAMIQUE</td><td>Générée en cliquant dans un TCD depuis une formule</td><td>Indicateur du tableau de bord qui suit les segments</td><td>Disponible</td></tr>
</table>
<p>Références : A1 relative, $A$1 absolue, $A1 colonne figée, A$1 ligne figée ; F4 fait défiler les quatre formes pendant la saisie.</p>`,
      },
      {
        title: "9.2 – Raccourcis clavier utiles",
        content: `<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Raccourci</th><th>Action</th><th>Raccourci</th><th>Action</th></tr>
<tr><td>Ctrl+L</td><td>Mettre sous forme de tableau</td><td>Ctrl+Maj+L</td><td>Activer ou désactiver les filtres</td></tr>
<tr><td>F4</td><td>Changer le type de référence / répéter la dernière action</td><td>F2</td><td>Modifier la cellule active</td></tr>
<tr><td>Ctrl+Flèche</td><td>Aller au bout de la zone de données</td><td>Ctrl+Maj+Flèche</td><td>Sélectionner jusqu'au bout de la zone</td></tr>
<tr><td>Ctrl+Espace</td><td>Sélectionner la colonne</td><td>Maj+Espace</td><td>Sélectionner la ligne</td></tr>
<tr><td>Ctrl+1</td><td>Format de cellule</td><td>Alt+=</td><td>Somme automatique</td></tr>
<tr><td>Ctrl+;</td><td>Insérer la date du jour</td><td>Ctrl+E</td><td>Remplissage instantané</td></tr>
<tr><td>Ctrl+F3</td><td>Gestionnaire de noms</td><td>F9</td><td>Recalculer / évaluer une partie de formule dans la barre de formule</td></tr>
<tr><td>Alt+F1</td><td>Graphique sur la feuille</td><td>F11</td><td>Graphique sur une nouvelle feuille</td></tr>
<tr><td>Ctrl+Alt+F5</td><td>Actualiser tout</td><td>Alt+F5</td><td>Actualiser le TCD ou la requête sélectionnés</td></tr>
<tr><td>Alt+F8</td><td>Boîte de dialogue Macros</td><td>Alt+F11</td><td>Éditeur Visual Basic</td></tr>
<tr><td>F5 (éditeur)</td><td>Exécuter la macro</td><td>F8 (éditeur)</td><td>Pas à pas détaillé</td></tr>
<tr><td>Ctrl+Z / Ctrl+Y</td><td>Annuler / rétablir (sauf après une macro)</td><td>F12</td><td>Enregistrer sous</td></tr>
</table>
<p>Certains raccourcis varient selon la version, la langue d'Excel ou le clavier (Mac : Cmd au lieu de Ctrl dans la plupart des cas). Survolez un bouton du ruban : l'info-bulle indique son raccourci. La touche Alt seule affiche les lettres d'accès aux onglets du ruban.</p>`,
      },
      {
        title: "9.3 – Glossaire",
        content: `<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Terme</th><th>Définition</th></tr>
<tr><td>Tableau structuré</td><td>Plage convertie en tableau (Ctrl+L) : nom, en-têtes, extension automatique des formules et des mises en forme</td></tr>
<tr><td>Référence structurée</td><td>Désignation d'une colonne par son nom : tbl_Ventes[Montant HT], [@Quantité] pour la ligne courante</td></tr>
<tr><td>Nom défini</td><td>Nom donné à une cellule, une plage ou une constante (TauxTVA), géré par Ctrl+F3</td></tr>
<tr><td>Matrice dynamique / propagation</td><td>Formule qui renvoie plusieurs valeurs et les répand dans les cellules voisines ; erreur #PROPAGATION! si la zone est occupée</td></tr>
<tr><td>Power Query</td><td>Outil d'import et de transformation de données (Données > Obtenir des données) ; les étapes sont rejouées à chaque actualisation</td></tr>
<tr><td>TCD</td><td>Tableau croisé dynamique : synthèse interactive d'une source de données</td></tr>
<tr><td>Champ calculé</td><td>Champ d'un TCD calculé à partir des sommes d'autres champs</td></tr>
<tr><td>Segment / chronologie</td><td>Filtres visuels à boutons / à curseur de dates, connectables à plusieurs TCD</td></tr>
<tr><td>Modèle de données</td><td>Ensemble de tables reliées par des relations, utilisable dans un même TCD</td></tr>
<tr><td>KPI</td><td>Indicateur clé de performance : valeur suivie au regard d'un objectif</td></tr>
<tr><td>Sparkline</td><td>Mini-graphique tenant dans une cellule (Insertion > Graphiques sparkline)</td></tr>
<tr><td>Macro</td><td>Suite d'instructions VBA rejouable à la demande</td></tr>
<tr><td>VBA</td><td>Visual Basic for Applications, langage des macros d'Excel sur ordinateur</td></tr>
<tr><td>Module</td><td>Conteneur de code dans l'éditeur Visual Basic</td></tr>
<tr><td>Objet, propriété, méthode</td><td>Élément manipulé (Range), caractéristique (Value), action (ClearContents)</td></tr>
<tr><td>.xlsm</td><td>Format de classeur pouvant contenir des macros</td></tr>
<tr><td>PERSONAL.XLSB</td><td>Classeur masqué de macros personnelles, ouvert à chaque démarrage d'Excel</td></tr>
<tr><td>Emplacement approuvé</td><td>Dossier dont les fichiers s'ouvrent avec leurs macros actives</td></tr>
<tr><td>Office Scripts</td><td>Automatisation d'Excel pour le web, alternative en ligne aux macros VBA</td></tr>
</table>`,
      },
      {
        title: "9.4 – Check-list d'un classeur fiable",
        content: `<h3>Structure</h3>
<ul>
<li>une feuille par rôle : données, paramètres, calculs, restitution, mode d'emploi ;</li>
<li>données brutes en tableaux structurés nommés, une ligne par enregistrement, une information par colonne, aucune cellule fusionnée ni ligne vide ;</li>
<li>paramètres (taux, seuils, objectifs, chemins) dans une feuille dédiée, jamais écrits « en dur » dans les formules ou le code.</li>
</ul>
<h3>Formules</h3>
<ul>
<li>références absolues et mixtes vérifiées avant recopie ;</li>
<li>erreurs anticipées (SIERREUR, argument si_non_trouvé) sans masquer les vrais problèmes ;</li>
<li>contrôles de cohérence : le total du TCD égale le total de la source ; le nombre de lignes après nettoyage est expliqué ;</li>
<li>audit des formules utilisé sur les indicateurs clés (<strong>Formules > Repérer les antécédents</strong>, <strong>Évaluer la formule</strong>).</li>
</ul>
<h3>Données</h3>
<ul>
<li>validation des données sur les colonnes saisies à la main ;</li>
<li>doublons et espaces traités, types vérifiés (dates en dates, nombres en nombres) ;</li>
<li>source et date de mise à jour indiquées sur le tableau de bord.</li>
</ul>
<h3>Restitution et partage</h3>
<ul>
<li>graphiques adaptés au message, titres explicites, unités affichées ;</li>
<li>zone d'impression et mise en page vérifiées en aperçu ;</li>
<li>feuilles protégées, cellules de saisie déverrouillées ;</li>
<li>données personnelles limitées au strict nécessaire, accès au fichier restreint.</li>
</ul>
<h3>Automatisation</h3>
<ul>
<li>format .xlsm uniquement si le classeur contient du code ;</li>
<li>macros nommées, commentées, testées sur une copie ; Option Explicit ;</li>
<li>version datée conservée avant chaque modification importante ;</li>
<li>mode d'emploi à jour pour la personne qui vous remplace.</li>
</ul>`,
      },
      {
        title: "9.5 – Ressources officielles Microsoft Support pour continuer",
        content: `<p>Les pages d'aide de Microsoft sont gratuites, en français et tenues à jour. Accès : <strong>support.microsoft.com/fr-fr</strong>, rubrique Excel, ou touche F1 dans Excel ; recherchez les titres ci-dessous.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Thème</th><th>Page à rechercher sur Microsoft Support</th></tr>
<tr><td>Recherche</td><td>« Fonction RECHERCHEX », « Fonctions INDEX et EQUIV »</td></tr>
<tr><td>Conditions</td><td>« Fonction SI.CONDITIONS », « Fonction SOMME.SI.ENS »</td></tr>
<tr><td>Matrices dynamiques</td><td>« Formules matricielles dynamiques et comportement de tableau propagé », « Fonction FILTRE »</td></tr>
<tr><td>Tableaux</td><td>« Vue d'ensemble des tableaux Excel », « Utilisation de références structurées avec des tableaux Excel »</td></tr>
<tr><td>Power Query</td><td>« Aide de Power Query pour Excel »</td></tr>
<tr><td>TCD</td><td>« Créer un tableau croisé dynamique pour analyser des données de feuille de calcul », « Utiliser des segments pour filtrer des données »</td></tr>
<tr><td>Macros</td><td>« Démarrage rapide : créer une macro », « Activer ou désactiver des macros dans les fichiers Microsoft 365 », « Les macros provenant d'Internet sont bloquées par défaut dans Office »</td></tr>
<tr><td>Raccourcis</td><td>« Raccourcis clavier dans Excel »</td></tr>
</table>
<p>Pour le VBA, la documentation de référence (objets, propriétés, méthodes) se trouve sur <strong>learn.microsoft.com</strong>, section « Référence VBA pour Excel » ; elle s'ouvre aussi avec F1 depuis l'éditeur. La communauté <strong>Microsoft Community</strong> (answers.microsoft.com) permet de poser des questions.</p>
<blockquote><strong>Pour progresser</strong> : dans les quatre semaines qui suivent la formation, reprenez un fichier réel de votre travail et appliquez la check-list 9.4 : tableaux structurés, une recherche RECHERCHEX, un TCD avec segment et, si une tâche se répète, une macro de quelques lignes. Le questionnaire d'évaluation à froid vous demandera ce que vous avez mis en œuvre.</blockquote>`,
      },
    ],
  },
];
