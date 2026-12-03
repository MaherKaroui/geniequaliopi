import type { CourseChapter } from "../courseContent";

export const EXC21_PARTIE3: CourseChapter[] = [
  {
    title: "Chapitre 5 – Analyser avec les tableaux croisés dynamiques et les graphiques croisés (C3)",
    description:
      "Préparer une source de données exploitable et créer un tableau croisé dynamique (TCD) ; paramétrer la synthèse des valeurs, les formats et l'affichage en pourcentage, en écart ou en cumul ; regrouper des dates et des montants par tranches ; trier et filtrer ; créer des champs calculés et extraire le détail d'un résultat ; piloter plusieurs TCD avec des segments et des chronologies ; actualiser sans erreur et faire évoluer la source ; croiser plusieurs tables grâce au modèle de données et aux relations ; construire des graphiques croisés dynamiques. Durée indicative : 3 h 30 (après-midi du jour 2, mardi 15 septembre 2026). Fil rouge : Distrilux, PME fictive de distribution de fournitures de bureau à Colombes (38 salariés). Toutes les données sont inventées.",
    sections: [
      {
        title: "5.1 – Préparer la source et créer son premier tableau croisé dynamique",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Comprendre à quoi sert un tableau croisé dynamique et dans quels cas il remplace avantageusement des formules.</li>
<li>Vérifier qu'une source de données respecte les règles indispensables à un TCD fiable.</li>
<li>Créer un TCD à partir d'un tableau structuré, dans une nouvelle feuille.</li>
<li>Utiliser le volet « Champs de tableau croisé dynamique » et ses quatre zones : Filtres, Colonnes, Lignes, Valeurs.</li>
</ul>

<h3>1. Ce qu'est un tableau croisé dynamique</h3>
<p>Un tableau croisé dynamique est un <strong>outil de synthèse</strong> : à partir d'une liste de plusieurs milliers de lignes, il calcule en quelques clics des totaux, des moyennes ou des nombres d'enregistrements, ventilés selon un ou plusieurs critères (région, mois, famille de produits, commercial…). On dit qu'il est « croisé » parce qu'il croise deux axes d'analyse, l'un en lignes et l'autre en colonnes, et « dynamique » parce que l'on peut réorganiser la synthèse à tout moment par glisser-déposer, sans écrire une seule formule.</p>
<p>Chez Distrilux, le service commercial tient la table <strong>T_Ventes</strong> : une ligne par article facturé. Pour le premier semestre 2026, elle compte 9 846 lignes correspondant à 4 128 factures. Répondre à la question « Quel chiffre d'affaires par région et par famille de produits ? » avec des formules demanderait une vingtaine de SOMME.SI.ENS ; avec un TCD, la réponse est obtenue en moins d'une minute, et elle se met à jour lorsque de nouvelles ventes sont ajoutées.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Besoin</th><th>Formules (SOMME.SI.ENS, NB.SI.ENS…)</th><th>Tableau croisé dynamique</th></tr>
<tr><td>Synthèse exploratoire, questions qui changent</td><td>Lent : il faut réécrire les formules à chaque question</td><td>Idéal : on déplace les champs</td></tr>
<tr><td>Rapport figé, mise en page imposée au pixel près</td><td>Idéal : chaque cellule est maîtrisée</td><td>Possible, mais la forme bouge à l'actualisation</td></tr>
<tr><td>Volumes importants (plus de 100 000 lignes)</td><td>Le classeur peut ralentir</td><td>Rapide, surtout avec le modèle de données</td></tr>
<tr><td>Pourcentages, cumuls, écarts d'une période à l'autre</td><td>Formules à construire et à vérifier</td><td>Options intégrées (« Afficher les valeurs »)</td></tr>
<tr><td>Accès au détail d'un chiffre</td><td>Il faut filtrer la source</td><td>Double-clic sur la valeur</td></tr>
</table>

<h3>2. Les règles d'or de la source de données</h3>
<p>La qualité d'un TCD dépend entièrement de celle de sa source. Le chapitre 4 a montré comment fiabiliser les données ; voici la liste de contrôle à appliquer systématiquement avant de créer un TCD.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Règle</th><th>Pourquoi</th><th>Exemple de défaut chez Distrilux</th></tr>
<tr><td>Une ligne d'en-têtes unique, chaque colonne avec un titre différent</td><td>Les en-têtes deviennent les noms des champs</td><td>Deux colonnes nommées « Montant » : Excel les renomme « Montant » et « Montant2 », source de confusion</td></tr>
<tr><td>Une ligne = un enregistrement (format « base de données »)</td><td>Le TCD agrège des lignes</td><td>Un fichier avec une colonne par mois (janvier, février…) : il faut le « dépivoter » dans Power Query</td></tr>
<tr><td>Pas de lignes ni de colonnes vides, pas de cellules fusionnées</td><td>La plage détectée s'arrête à la première ligne vide</td><td>Une ligne vide laissée entre les ventes de mars et d'avril : les ventes d'avril à juin disparaissent du TCD</td></tr>
<tr><td>Pas de sous-totaux ni de total dans la source</td><td>Ils seraient comptés deux fois</td><td>Une ligne « Total mars » en bas de chaque mois double le chiffre d'affaires</td></tr>
<tr><td>Un type de données homogène par colonne</td><td>Une date saisie comme texte ne se regroupe pas par mois</td><td>« 03/02/2026 » importé comme texte, aligné à gauche</td></tr>
<tr><td>Des libellés cohérents</td><td>« IDF », « Ile-de-France » et « Île-de-France » forment trois lignes distinctes</td><td>Corriger avec Rechercher et remplacer ou une liste déroulante (validation des données)</td></tr>
</table>
<p>La meilleure pratique consiste à transformer la source en <strong>tableau structuré</strong> (sélectionner une cellule de la liste, puis <strong>Ctrl+L</strong> ou <strong>Insertion &gt; Tableau</strong>) et à lui donner un nom explicite dans <strong>Création de tableau &gt; Nom du tableau</strong> : ici <strong>T_Ventes</strong>. Un TCD construit sur un tableau structuré intègre automatiquement les nouvelles lignes à l'actualisation, alors qu'un TCD construit sur une plage fixe (par exemple $A$1:$M$9847) les ignore.</p>

<h3>3. La table T_Ventes de Distrilux</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Colonne</th><th>Type</th><th>Exemple</th></tr>
<tr><td>N° facture</td><td>Texte</td><td>FA-2026-01873</td></tr>
<tr><td>Date</td><td>Date</td><td>12/03/2026</td></tr>
<tr><td>Code client</td><td>Texte</td><td>CL0457</td></tr>
<tr><td>Client</td><td>Texte</td><td>Cabinet Morand Expertise</td></tr>
<tr><td>Commercial</td><td>Texte</td><td>Léa FONTAINE</td></tr>
<tr><td>Région</td><td>Texte</td><td>Île-de-France</td></tr>
<tr><td>Famille</td><td>Texte</td><td>Consommables informatiques</td></tr>
<tr><td>Article</td><td>Texte</td><td>Cartouche toner noir TX-450</td></tr>
<tr><td>Quantité</td><td>Nombre entier</td><td>6</td></tr>
<tr><td>PU HT</td><td>Monétaire</td><td>58,90 €</td></tr>
<tr><td>CA HT</td><td>Monétaire (=[@Quantité]*[@[PU HT]])</td><td>353,40 €</td></tr>
<tr><td>Coût d'achat</td><td>Monétaire</td><td>275,65 €</td></tr>
<tr><td>Marge</td><td>Monétaire (=[@[CA HT]]-[@[Coût d''achat]])</td><td>77,75 €</td></tr>
</table>
<p>Remarque sur la dernière formule : dans une référence structurée, l'apostrophe d'un nom de colonne doit être doublée ou précédée d'une apostrophe d'échappement ; Excel l'écrit automatiquement si vous cliquez sur la cellule au lieu de taper son nom. Pour éviter ce désagrément, de nombreux classeurs nomment la colonne « Cout achat ».</p>

<h3>4. Créer le TCD pas à pas</h3>
<ol>
<li>Cliquez dans une cellule quelconque du tableau T_Ventes (inutile de tout sélectionner).</li>
<li>Choisissez <strong>Insertion &gt; Tableau croisé dynamique</strong>. Dans Microsoft 365, le bouton propose un menu : choisissez <strong>À partir d'un tableau ou d'une plage</strong>.</li>
<li>Dans la boîte de dialogue, vérifiez que le champ « Tableau/Plage » indique <strong>T_Ventes</strong> (et non une adresse de plage).</li>
<li>Choisissez <strong>Nouvelle feuille de calcul</strong>, puis <strong>OK</strong>. Laissez décochée, pour l'instant, la case « Ajouter ces données au modèle de données » (elle sera vue en section 5.7).</li>
<li>Une feuille apparaît avec une zone de TCD vide à gauche et, à droite, le volet <strong>Champs de tableau croisé dynamique</strong>. Renommez immédiatement la feuille (double-clic sur l'onglet) : <strong>TCD_Familles</strong>.</li>
<li>Cochez ou faites glisser le champ <strong>Famille</strong> dans la zone <strong>Lignes</strong>, puis le champ <strong>CA HT</strong> dans la zone <strong>Valeurs</strong>.</li>
</ol>
<p>Le résultat obtenu pour le premier semestre 2026 est le suivant (données fictives) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étiquettes de lignes</th><th>Somme de CA HT</th></tr>
<tr><td>Classement</td><td>236 400 €</td></tr>
<tr><td>Consommables informatiques</td><td>527 300 €</td></tr>
<tr><td>Écriture</td><td>158 900 €</td></tr>
<tr><td>Mobilier</td><td>315 800 €</td></tr>
<tr><td>Papeterie</td><td>412 600 €</td></tr>
<tr><td><strong>Total général</strong></td><td><strong>1 651 000 €</strong></td></tr>
</table>

<h3>5. Les quatre zones du volet Champs</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Zone</th><th>Rôle</th><th>Exemple Distrilux</th></tr>
<tr><td>Lignes</td><td>Chaque élément distinct du champ devient une ligne</td><td>Famille, puis Article pour détailler</td></tr>
<tr><td>Colonnes</td><td>Chaque élément distinct devient une colonne</td><td>Région (4 colonnes)</td></tr>
<tr><td>Valeurs</td><td>Champs numériques à synthétiser (somme, nombre, moyenne…)</td><td>CA HT, Marge, Quantité</td></tr>
<tr><td>Filtres</td><td>Filtre global appliqué à tout le TCD, affiché au-dessus</td><td>Commercial, pour isoler les ventes d'une personne</td></tr>
</table>
<p>Faites glisser <strong>Région</strong> dans la zone Colonnes : le TCD devient un tableau à double entrée de 5 lignes sur 4 colonnes, avec les totaux en bas et à droite. Pour retirer un champ, décochez-le ou faites-le glisser hors du volet. Si le volet disparaît, cliquez dans le TCD puis sur <strong>Analyse du tableau croisé dynamique &gt; Afficher &gt; Liste des champs</strong>.</p>
<p>Lorsque plusieurs champs sont placés dans la même zone, leur ordre compte : Famille puis Article donne un plan « Famille &gt; Articles de la famille » ; Article puis Famille n'a pas de sens. Le bouton <strong>Différer la mise à jour de la disposition</strong>, en bas du volet, permet de préparer plusieurs déplacements sur de gros volumes et de ne recalculer qu'en cliquant sur <strong>Mettre à jour</strong>.</p>

<h3>6. Équivalences selon la version d'Excel</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Microsoft 365 / Excel 2021 et plus récent</th><th>Excel 2016 – 2019</th></tr>
<tr><td>Onglet contextuel « Analyse du tableau croisé dynamique »</td><td>Onglet « Analyse » (« Options » dans Excel 2010)</td></tr>
<tr><td>Onglet contextuel « Création »</td><td>Onglet « Création »</td></tr>
<tr><td>Insertion &gt; Tableau croisé dynamique &gt; À partir d'un tableau ou d'une plage</td><td>Insertion &gt; Tableau croisé dynamique (boîte de dialogue directe)</td></tr>
<tr><td>Volet Champs avec recherche de champ</td><td>Identique</td></tr>
</table>

<h3>Pièges fréquents</h3>
<ul>
<li>Créer le TCD sur la même feuille que la source : en s'agrandissant, il peut écraser des données ou être bloqué par elles (« Un rapport de tableau croisé dynamique ne peut pas chevaucher un autre rapport… »).</li>
<li>Oublier de vérifier la plage proposée : si une ligne vide coupe la source, une partie des données est ignorée sans message d'erreur.</li>
<li>Modifier une valeur directement dans le TCD : c'est impossible ; on corrige la source, puis on actualise.</li>
</ul>
<blockquote><strong>À retenir :</strong> un TCD fiable repose sur une source au format base de données, transformée en tableau structuré nommé. On le crée par Insertion &gt; Tableau croisé dynamique, sur une nouvelle feuille, puis on organise les champs dans les zones Lignes, Colonnes, Valeurs et Filtres.</blockquote>
`,
      },
      {
        title: "5.2 – Paramétrer les valeurs : synthèse, formats, pourcentages, écarts et disposition",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Changer la fonction de synthèse d'une valeur (somme, nombre, moyenne, maximum…).</li>
<li>Appliquer un format de nombre durable aux valeurs d'un TCD.</li>
<li>Afficher les valeurs en pourcentage du total, en écart, en cumul ou en rang.</li>
<li>Choisir une disposition de rapport lisible et maîtriser les sous-totaux et totaux.</li>
</ul>

<h3>1. Les paramètres des champs de valeurs</h3>
<p>Par défaut, Excel additionne les champs numériques et compte les champs texte. Si une seule cellule de la colonne CA HT est vide ou contient du texte, Excel propose « Nombre de CA HT » au lieu de « Somme de CA HT » : c'est un signal d'alerte sur la qualité de la source.</p>
<p>Pour modifier le calcul : cliquez sur une valeur du TCD, puis <strong>Analyse du tableau croisé dynamique &gt; Paramètres de champs</strong> (ou clic droit sur une valeur &gt; <strong>Paramètres des champs de valeurs</strong>, ou encore clic sur le champ dans la zone Valeurs du volet &gt; Paramètres des champs de valeurs). La boîte de dialogue comporte deux onglets.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Onglet « Synthèse des valeurs par »</th><th>Usage chez Distrilux</th></tr>
<tr><td>Somme</td><td>CA HT, marge, quantités vendues</td></tr>
<tr><td>Nombre</td><td>Nombre de lignes de facture (attention : pas le nombre de factures)</td></tr>
<tr><td>Moyenne</td><td>Prix unitaire moyen d'un article</td></tr>
<tr><td>Max / Min</td><td>Plus grosse ligne de commande, plus petit prix pratiqué</td></tr>
<tr><td>Produit, Chiffres, Écart type, Variance</td><td>Usages statistiques plus rares</td></tr>
<tr><td>Nombre distinct</td><td>Nombre de clients actifs ou de factures : disponible seulement si le TCD utilise le modèle de données (section 5.7)</td></tr>
</table>
<p>Renommez le champ dans la zone « Nom personnalisé » : « CA HT (€) » plutôt que « Somme de CA HT ». Un nom personnalisé ne peut pas être identique au nom d'un champ de la source : « CA HT » est refusé, mais « CA HT » suivi d'une espace ou « CA HT (€) » sont acceptés.</p>

<h3>2. Un format de nombre qui résiste aux actualisations</h3>
<p>Ne mettez pas en forme les cellules du TCD avec Accueil &gt; Nombre : le format serait perdu lorsque la structure change. Utilisez le bouton <strong>Format de nombre</strong> en bas de la boîte « Paramètres des champs de valeurs » et choisissez par exemple <strong>Nombre, 0 décimale, séparateur de milliers</strong>, ou un format personnalisé <strong># ##0 €</strong>. Le format est alors attaché au champ et suit tous ses déplacements.</p>

<h3>3. Afficher les valeurs autrement</h3>
<p>Le second onglet, <strong>Afficher les valeurs</strong>, transforme les montants sans formule. On peut aussi y accéder par clic droit sur une valeur &gt; <strong>Afficher les valeurs</strong>.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Option</th><th>Ce qu'elle calcule</th><th>Question de gestion</th></tr>
<tr><td>% du total général</td><td>Part de chaque cellule dans le total du TCD</td><td>Quel poids pèse chaque famille dans le CA ?</td></tr>
<tr><td>% du total de la colonne</td><td>Part de chaque ligne dans sa colonne</td><td>Dans chaque région, quelle est la répartition par famille ?</td></tr>
<tr><td>% du total de la ligne</td><td>Part de chaque colonne dans sa ligne</td><td>Le mobilier se vend-il surtout en Île-de-France ?</td></tr>
<tr><td>% du total du parent</td><td>Part dans le niveau supérieur d'un plan</td><td>Quel poids pèse chaque article dans sa famille ?</td></tr>
<tr><td>Différence par rapport</td><td>Écart en valeur avec un élément de base (élément précédent, année précédente…)</td><td>De combien le CA a-t-il progressé d'un mois sur l'autre ?</td></tr>
<tr><td>Différence en % par rapport</td><td>Écart en pourcentage avec l'élément de base</td><td>Quelle progression par rapport à 2025 ?</td></tr>
<tr><td>Résultat cumulé par</td><td>Cumul progressif selon un champ (souvent le mois)</td><td>Où en est le CA cumulé depuis janvier ?</td></tr>
<tr><td>Rang du plus petit au plus grand / du plus grand au plus petit</td><td>Classement</td><td>Quel est le rang de chaque commercial ?</td></tr>
<tr><td>Index</td><td>Importance relative d'une cellule dans le tableau</td><td>Analyse statistique, rarement utile en gestion</td></tr>
</table>
<p><strong>Exemple chiffré.</strong> Placez une deuxième fois CA HT dans la zone Valeurs (on peut y mettre le même champ plusieurs fois), renommez-le « Part du CA » et choisissez <strong>% du total général</strong>. On obtient :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille</th><th>CA HT (€)</th><th>Part du CA</th></tr>
<tr><td>Consommables informatiques</td><td>527 300</td><td>31,94 %</td></tr>
<tr><td>Papeterie</td><td>412 600</td><td>24,99 %</td></tr>
<tr><td>Mobilier</td><td>315 800</td><td>19,13 %</td></tr>
<tr><td>Classement</td><td>236 400</td><td>14,32 %</td></tr>
<tr><td>Écriture</td><td>158 900</td><td>9,62 %</td></tr>
<tr><td><strong>Total général</strong></td><td><strong>1 651 000</strong></td><td><strong>100,00 %</strong></td></tr>
</table>
<p>Pour trier les familles comme ci-dessus, clic droit sur un montant &gt; <strong>Trier &gt; Trier du plus grand au plus petit</strong>.</p>
<p><strong>Différence en % par rapport.</strong> Avec le champ Date regroupé par Années et Mois (section 5.3), Années en colonnes et Mois en lignes, choisissez <strong>Différence en % par rapport</strong>, champ de base <strong>Années</strong>, élément de base <strong>(précédent)</strong>. La colonne 2025 reste vide (pas d'année précédente) et la colonne 2026 affiche les progressions : janvier +5,23 %, février +7,66 %, mars +6,67 %, avril +3,17 %, mai +7,00 %, juin +8,37 %, total du semestre +6,38 % (1 651 000 € contre 1 552 000 €).</p>
<p><strong>Résultat cumulé par.</strong> Avec les mois en lignes, choisissez <strong>Résultat cumulé par</strong>, champ de base <strong>Mois</strong> : 251 400 € en janvier, 514 200 € à fin février, 803 800 € à fin mars, 1 074 100 € à fin avril, 1 343 000 € à fin mai et 1 651 000 € à fin juin.</p>

<h3>4. Disposition du rapport, sous-totaux et totaux</h3>
<p>L'onglet <strong>Création</strong> regroupe les réglages d'apparence :</p>
<ul>
<li><strong>Création &gt; Disposition du rapport</strong> : « Afficher sous forme compactée » (par défaut, tous les champs de lignes dans une seule colonne en retrait), « Afficher en mode Plan » ou « Afficher sous forme tabulaire » (une colonne par champ, la plus lisible pour un tableau qui sera copié ou imprimé). Dans le même menu, <strong>Répéter toutes les étiquettes d'éléments</strong> remplit les cellules vides de la première colonne, ce qui facilite un copier-coller vers une autre feuille.</li>
<li><strong>Création &gt; Sous-totaux</strong> : ne pas afficher, afficher en bas ou en haut du groupe.</li>
<li><strong>Création &gt; Totaux généraux</strong> : activés ou désactivés pour les lignes et les colonnes.</li>
<li><strong>Création &gt; Lignes vides</strong> : insérer une ligne vide après chaque élément pour aérer.</li>
<li><strong>Création &gt; Styles de tableau croisé dynamique</strong> et cases « Lignes à bandes » : choisir un style sobre, cohérent avec la charte de l'entreprise.</li>
</ul>
<p>Deux options utiles se trouvent dans <strong>Analyse du tableau croisé dynamique &gt; Tableau croisé dynamique &gt; Options</strong> : dans l'onglet <strong>Disposition et mise en forme</strong>, décochez « Ajuster automatiquement la largeur des colonnes lors de la mise à jour » (sinon vos largeurs sont perdues à chaque actualisation) et renseignez « Pour les cellules vides, afficher : 0 » ; dans l'onglet <strong>Totaux et filtres</strong>, cochez si besoin « Autoriser plusieurs filtres par champ ». Les en-têtes « Étiquettes de lignes » se remplacent en tapant directement un nouveau texte dans la cellule (par exemple « Famille »).</p>

<h3>Raccourcis et gestes utiles</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Geste</th><th>Effet</th></tr>
<tr><td>Double-clic sur un en-tête de champ de valeurs</td><td>Ouvre les paramètres du champ de valeurs</td></tr>
<tr><td>Clic droit sur une valeur &gt; Synthétiser les valeurs par</td><td>Change la fonction sans ouvrir la boîte complète</td></tr>
<tr><td>Alt+F5</td><td>Actualise le TCD actif</td></tr>
<tr><td>Ctrl+Alt+F5</td><td>Actualise toutes les connexions et tous les TCD du classeur</td></tr>
<tr><td>Ctrl+A dans le TCD puis Suppr</td><td>Efface tout le TCD (utile pour repartir de zéro)</td></tr>
</table>

<h3>Pièges fréquents</h3>
<ul>
<li>Confondre « Nombre » et nombre de factures : « Nombre de N° facture » compte les lignes (9 846), pas les factures (4 128). Pour les factures, il faut le <strong>Nombre distinct</strong> avec le modèle de données.</li>
<li>Faire la moyenne d'un taux : la « Moyenne de taux de marge » de chaque ligne ne donne pas le taux de marge global. Il faut diviser la somme des marges par la somme des CA (champ calculé, section 5.4).</li>
<li>Formater les cellules au lieu du champ : le format disparaît dès que le TCD est réorganisé.</li>
</ul>
<blockquote><strong>À retenir :</strong> les Paramètres des champs de valeurs règlent la synthèse, le nom et le format ; l'onglet Afficher les valeurs donne parts, écarts, cumuls et rangs sans formule ; l'onglet Création règle la disposition, les sous-totaux et les totaux.</blockquote>
`,
      },
      {
        title: "5.3 – Regrouper, trier et filtrer : dates, tranches, groupes manuels, filtres de valeurs",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Regrouper un champ date par années, trimestres, mois ou jours.</li>
<li>Regrouper un champ numérique par tranches régulières.</li>
<li>Créer des groupes manuels d'éléments texte.</li>
<li>Trier et filtrer un TCD par étiquettes, par valeurs et par « 10 premiers ».</li>
<li>Utiliser la zone Filtres et générer une feuille par élément.</li>
</ul>

<h3>1. Regrouper des dates</h3>
<p>Dans Microsoft 365, lorsqu'un champ date est placé en Lignes ou en Colonnes, Excel le regroupe automatiquement (Années, Trimestres, Mois) et crée des champs supplémentaires dans le volet. Si ce n'est pas le cas, ou pour changer le regroupement :</p>
<ol>
<li>Cliquez sur une date du TCD.</li>
<li>Choisissez <strong>Analyse du tableau croisé dynamique &gt; Grouper &gt; Grouper la sélection</strong> (ou clic droit &gt; <strong>Grouper</strong>).</li>
<li>Dans la boîte « Grouper », sélectionnez par exemple <strong>Mois</strong> et <strong>Années</strong> (Ctrl+clic pour plusieurs niveaux). Sélectionner « Mois » seul mélangerait janvier 2025 et janvier 2026 dans une même ligne.</li>
<li>Validez par <strong>OK</strong>.</li>
</ol>
<p>Pour un regroupement par semaine, choisissez uniquement <strong>Jours</strong> et indiquez 7 dans « Nombre de jours », en commençant à un lundi (par exemple le 05/01/2026). Pour annuler un regroupement : <strong>Analyse du tableau croisé dynamique &gt; Grouper &gt; Dissocier</strong>.</p>
<p><strong>Message « Impossible de grouper cette sélection » :</strong> il signale presque toujours une cellule vide ou une date stockée en texte dans la colonne source. Filtrez la colonne Date de T_Ventes pour repérer les valeurs alignées à gauche ou les cellules vides, corrigez-les, actualisez et recommencez.</p>
<p>La désactivation du regroupement automatique se fait dans <strong>Fichier &gt; Options &gt; Données</strong>, case « Désactiver le regroupement automatique des colonnes de date/heure dans les tableaux croisés dynamiques ». Dans Excel 2016, le regroupement automatique existe déjà ; dans Excel 2013 et antérieur, il faut toujours grouper manuellement.</p>

<h3>2. Regrouper des nombres par tranches</h3>
<p>La direction commerciale de Distrilux souhaite connaître la répartition des factures par montant. On crée d'abord, dans la source, une table T_Factures (une ligne par facture, obtenue par Power Query ou par un premier TCD), puis on place le champ <strong>Montant facture</strong> en Lignes et le champ <strong>N° facture</strong> en Valeurs (Nombre).</p>
<ol>
<li>Clic droit sur un montant en Lignes &gt; <strong>Grouper</strong>.</li>
<li>Saisissez <strong>Début : 0</strong>, <strong>Fin : 2000</strong>, <strong>Par : 250</strong>.</li>
<li>Validez : Excel crée les tranches « 0-249,99 », « 250-499,99 », etc., et une tranche « &gt;2000 » pour les montants supérieurs.</li>
</ol>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Tranche de montant (€ HT)</th><th>Nombre de factures</th><th>% du total</th></tr>
<tr><td>0 – 249,99</td><td>1 486</td><td>36,0 %</td></tr>
<tr><td>250 – 499,99</td><td>1 362</td><td>33,0 %</td></tr>
<tr><td>500 – 749,99</td><td>619</td><td>15,0 %</td></tr>
<tr><td>750 – 999,99</td><td>289</td><td>7,0 %</td></tr>
<tr><td>1 000 – 1 999,99 (quatre tranches cumulées)</td><td>248</td><td>6,0 %</td></tr>
<tr><td>&gt; 2 000</td><td>124</td><td>3,0 %</td></tr>
<tr><td><strong>Total</strong></td><td><strong>4 128</strong></td><td><strong>100,0 %</strong></td></tr>
</table>
<p>Lecture : 69 % des factures font moins de 500 € HT, alors que le panier moyen est d'environ 400 € (1 651 000 € / 4 128 factures = 399,95 €). Les frais de livraison gratuits à partir de 150 € ont donc un impact fort sur la rentabilité des petites commandes : c'est le genre de constat qu'un regroupement fait apparaître immédiatement.</p>

<h3>3. Créer des groupes manuels</h3>
<p>Distrilux distingue deux secteurs commerciaux : « Paris et petite couronne » et « Grand Ouest et Nord ». Ce découpage n'existe pas dans la source. On peut le construire dans le TCD :</p>
<ol>
<li>Placez Région en Lignes.</li>
<li>Sélectionnez les étiquettes Hauts-de-France, Normandie et Centre-Val de Loire (Ctrl+clic).</li>
<li>Clic droit &gt; <strong>Grouper</strong> : Excel crée « Groupe1 » et un nouveau champ « Région2 ».</li>
<li>Cliquez sur la cellule « Groupe1 » et tapez « Régions hors IDF » ; renommez de même l'autre groupe.</li>
<li>Renommez le champ « Région2 » en « Secteur » par <strong>Analyse du tableau croisé dynamique &gt; Champ actif</strong>.</li>
</ol>
<p>Résultat : secteur Île-de-France 742 950 € (45 %), secteur Régions hors IDF 908 050 € (55 %). Limite : ces groupes ne vivent que dans ce TCD (et ceux qui partagent le même cache). Si le découpage est durable, il vaut mieux ajouter une colonne « Secteur » à la source ou une table de correspondance reliée (section 5.7).</p>

<h3>4. Trier</h3>
<ul>
<li><strong>Tri par valeurs :</strong> clic droit sur un montant &gt; Trier &gt; Trier du plus grand au plus petit. Le tri est mémorisé et réappliqué à chaque actualisation.</li>
<li><strong>Tri par étiquettes :</strong> flèche du filtre de l'en-tête de ligne &gt; Trier de A à Z.</li>
<li><strong>Tri manuel :</strong> sélectionnez une étiquette, puis pointez sa bordure et faites-la glisser, ou tapez le nom d'un élément existant à la place d'un autre : Excel les permute.</li>
<li><strong>Ordre personnalisé :</strong> les listes définies dans Fichier &gt; Options &gt; Options avancées &gt; Modifier les listes personnalisées (par exemple Nord, Est, Sud, Ouest) sont utilisées pour le tri des TCD si l'option « Utiliser les listes personnalisées lors du tri » est cochée dans les Options du TCD, onglet Totaux et filtres.</li>
</ul>

<h3>5. Filtrer</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type de filtre</th><th>Accès</th><th>Exemple Distrilux</th></tr>
<tr><td>Cases à cocher</td><td>Flèche de l'en-tête de ligne ou de colonne</td><td>Exclure la famille Mobilier</td></tr>
<tr><td>Filtre s'appliquant aux étiquettes</td><td>Flèche &gt; Filtres s'appliquant aux étiquettes &gt; Commence par, Contient…</td><td>Articles contenant « toner »</td></tr>
<tr><td>Filtre s'appliquant aux valeurs</td><td>Flèche &gt; Filtres s'appliquant aux valeurs &gt; Supérieur à…</td><td>Clients dont le CA dépasse 10 000 €</td></tr>
<tr><td>10 premiers</td><td>Flèche &gt; Filtres s'appliquant aux valeurs &gt; 10 premiers</td><td>Les 10 meilleurs clients, ou les 20 % d'articles qui font le plus de CA (« Pourcentage »)</td></tr>
<tr><td>Filtre de dates</td><td>Flèche &gt; Filtres chronologiques &gt; Ce trimestre, Entre…</td><td>Ventes du deuxième trimestre</td></tr>
<tr><td>Filtre de rapport</td><td>Champ placé dans la zone Filtres</td><td>Commercial = Samir HADDAD</td></tr>
</table>
<p><strong>Attention au « 10 premiers » :</strong> il filtre selon le total du champ, en tenant compte des autres filtres actifs. Un « Top 10 des clients » sur un TCD déjà filtré sur la Normandie donne les dix meilleurs clients normands, pas les dix meilleurs clients de l'entreprise.</p>
<p>Pour supprimer tous les filtres : <strong>Analyse du tableau croisé dynamique &gt; Actions &gt; Effacer &gt; Effacer les filtres</strong>.</p>

<h3>6. Une feuille par commercial : « Afficher les pages de filtre du rapport »</h3>
<p>Placez Commercial dans la zone Filtres, puis choisissez <strong>Analyse du tableau croisé dynamique &gt; Tableau croisé dynamique &gt; Options (flèche) &gt; Afficher les pages de filtre du rapport</strong>. Excel crée automatiquement une feuille par commercial (« Claire VASSEUR », « Julien ROCHE », « Léa FONTAINE », « Samir HADDAD »), chacune contenant le TCD filtré. C'est pratique pour préparer un envoi individuel, à condition de supprimer les autres feuilles avant de transmettre un fichier : un TCD contient toutes les données de sa source dans son cache, et un double-clic suffirait à faire réapparaître les ventes des collègues.</p>

<h3>Pièges fréquents</h3>
<ul>
<li>Grouper uniquement par Mois sur plusieurs années : les mois de 2025 et 2026 sont additionnés.</li>
<li>Croire qu'un filtre de rapport protège la confidentialité : les données restent dans le cache du TCD.</li>
<li>Laisser un filtre actif sans le voir : l'icône d'entonnoir sur l'en-tête signale un filtre ; vérifiez toujours le total général par rapport à un total connu.</li>
</ul>
<blockquote><strong>À retenir :</strong> Grouper permet de passer des dates aux mois et trimestres, des montants aux tranches et des éléments isolés à des catégories ; les filtres par valeurs et « 10 premiers » isolent l'essentiel ; un filtre ne retire jamais les données du fichier.</blockquote>
`,
      },
      {
        title: "5.4 – Champs calculés, éléments calculés, extraction du détail et LIREDONNEESTABCROISDYNAMIQUE",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Créer un champ calculé (taux de marge, prix moyen) correct sur tous les niveaux de synthèse.</li>
<li>Connaître les limites des éléments calculés.</li>
<li>Afficher le détail des lignes qui composent une valeur.</li>
<li>Récupérer une valeur de TCD dans une formule avec LIREDONNEESTABCROISDYNAMIQUE.</li>
</ul>

<h3>1. Le champ calculé</h3>
<p>Un <strong>champ calculé</strong> est une nouvelle colonne virtuelle du TCD, définie par une formule portant sur d'autres champs. Sa particularité est essentielle : Excel calcule la formule <strong>sur les sommes</strong> des champs, à chaque niveau (ligne, sous-total, total). C'est exactement ce qu'il faut pour un taux de marge.</p>
<ol>
<li>Cliquez dans le TCD.</li>
<li>Choisissez <strong>Analyse du tableau croisé dynamique &gt; Calculs &gt; Champs, éléments et jeux &gt; Champ calculé</strong>.</li>
<li>Nom : <strong>Taux de marge</strong>.</li>
<li>Formule : effacez le 0, puis double-cliquez sur <strong>Marge</strong> dans la liste, tapez <strong>/</strong>, double-cliquez sur <strong>CA HT</strong>. La formule devient =Marge/'CA HT'.</li>
<li>Cliquez sur <strong>Ajouter</strong>, puis <strong>OK</strong>. Le champ « Somme de Taux de marge » apparaît dans les valeurs ; appliquez le format Pourcentage avec une décimale via Paramètres des champs de valeurs &gt; Format de nombre, et renommez-le « Taux de marge  » (avec une espace finale, car le nom est déjà pris).</li>
</ol>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille</th><th>CA HT (€)</th><th>Marge (€)</th><th>Taux de marge</th></tr>
<tr><td>Classement</td><td>236 400</td><td>85 104</td><td>36,0 %</td></tr>
<tr><td>Consommables informatiques</td><td>527 300</td><td>116 006</td><td>22,0 %</td></tr>
<tr><td>Écriture</td><td>158 900</td><td>60 382</td><td>38,0 %</td></tr>
<tr><td>Mobilier</td><td>315 800</td><td>88 424</td><td>28,0 %</td></tr>
<tr><td>Papeterie</td><td>412 600</td><td>140 284</td><td>34,0 %</td></tr>
<tr><td><strong>Total général</strong></td><td><strong>1 651 000</strong></td><td><strong>490 200</strong></td><td><strong>29,7 %</strong></td></tr>
</table>
<p>Le taux global de 29,7 % est bien 490 200 / 1 651 000. Si l'on avait ajouté dans la source une colonne « Taux » ligne par ligne et demandé sa moyenne dans le TCD, on aurait obtenu la moyenne simple des taux des 9 846 lignes, qui donne le même poids à une ligne de 3 € et à une ligne de 3 000 € : un résultat faux, souvent éloigné de plusieurs points.</p>
<p><strong>Limites du champ calculé :</strong> la formule ne peut utiliser que des champs de la source et des constantes (pas de référence de cellule, pas de nom défini) ; elle porte toujours sur les sommes, même si le champ est affiché en moyenne ou en nombre ; un champ calculé =Quantité*'PU HT' donnerait la somme des quantités multipliée par la somme des prix unitaires, ce qui n'a aucun sens. Règle simple : un champ calculé n'est fiable que pour des rapports (divisions) ou des additions/soustractions de montants. Pour modifier ou supprimer un champ calculé, rouvrez la même boîte, choisissez-le dans la liste « Nom », puis <strong>Modifier</strong> ou <strong>Supprimer</strong>.</p>
<p>Les champs calculés sont indisponibles lorsque le TCD repose sur le modèle de données : on utilise alors des <strong>mesures</strong> (section 5.7).</p>

<h3>2. L'élément calculé</h3>
<p>Un <strong>élément calculé</strong> ajoute un élément fictif à l'intérieur d'un champ, par exemple un élément « Papeterie et Écriture » dans le champ Famille, égal à Papeterie + Écriture. Il se crée par <strong>Champs, éléments et jeux &gt; Élément calculé</strong>, après avoir cliqué sur une étiquette du champ concerné. Il est rarement recommandé : il fausse le total général (les familles concernées sont comptées deux fois), il est incompatible avec le regroupement et il ralentit le TCD. Préférez un groupe manuel (section 5.3) ou une colonne dans la source.</p>

<h3>3. Afficher le détail d'une valeur</h3>
<p>Le contrôleur de gestion de Distrilux s'étonne du chiffre de la famille Mobilier en Normandie : 62 180 €. Un <strong>double-clic</strong> sur cette cellule crée une nouvelle feuille contenant toutes les lignes de T_Ventes qui composent ce montant, sous forme de tableau. On constate que trois lignes de mars correspondent à une seule commande de 34 fauteuils pour un même client, ce qui explique le pic.</p>
<p>Bonnes pratiques : renommez la feuille obtenue (« Détail_Mobilier_Normandie ») ou supprimez-la après l'analyse ; ne corrigez rien dans cette feuille, car elle est une copie et non la source. Si le double-clic ne fait rien, l'option est désactivée dans <strong>Options du TCD &gt; Données &gt; Activer l'affichage des détails</strong> (elle est parfois désactivée volontairement avant diffusion).</p>

<h3>4. Récupérer une valeur de TCD dans une formule</h3>
<p>Si vous tapez = dans une cellule hors du TCD puis cliquez sur une valeur du TCD, Excel n'écrit pas =B7 mais une formule <strong>LIREDONNEESTABCROISDYNAMIQUE</strong>. Cette fonction va chercher une valeur par ses étiquettes et non par sa position : elle reste juste quand le TCD change de taille ou est trié.</p>
<p><strong>Syntaxe :</strong> =LIREDONNEESTABCROISDYNAMIQUE(champ_données ; tableau_croisé_dyn ; [champ1 ; élément1] ; [champ2 ; élément2] ; …)</p>
<ul>
<li><strong>champ_données</strong> : nom du champ de valeurs, entre guillemets, tel qu'affiché (« CA HT (€) »).</li>
<li><strong>tableau_croisé_dyn</strong> : n'importe quelle cellule du TCD, en général la première ($A$3).</li>
<li><strong>champ / élément</strong> : couples précisant la cellule voulue.</li>
</ul>
<p><strong>Exemples Distrilux :</strong></p>
<ul>
<li>=LIREDONNEESTABCROISDYNAMIQUE("CA HT (€)";TCD_Familles!$A$3;"Famille";"Mobilier") renvoie 315 800.</li>
<li>=LIREDONNEESTABCROISDYNAMIQUE("CA HT (€)";TCD_Familles!$A$3) renvoie le total général, 1 651 000.</li>
<li>=LIREDONNEESTABCROISDYNAMIQUE("CA HT (€)";TCD_Familles!$A$3;"Famille";$B12;"Région";C$11) : en remplaçant les éléments par des références de cellules, la formule devient recopiable dans un tableau de restitution personnalisé, ce qui sera la base du tableau de bord du chapitre 6.</li>
</ul>
<p>Si l'élément demandé n'est pas visible dans le TCD (filtré, ou champ absent de la disposition), la fonction renvoie #REF!. On l'encadre alors avec SIERREUR : =SIERREUR(LIREDONNEESTABCROISDYNAMIQUE(…);0). Pour un champ de dates groupé par mois, l'élément s'écrit sous forme de nombre de mois (1 à 12) dans un champ « Mois », ou comme le libellé affiché : testez en cliquant sur la cellule pour qu'Excel génère la syntaxe exacte.</p>
<p>Si vous préférez des références classiques (=B7), désactivez la génération automatique : <strong>Analyse du tableau croisé dynamique &gt; Tableau croisé dynamique &gt; Options (flèche) &gt; Générer GetPivotData</strong> (case à décocher). Ce choix est déconseillé pour un tableau de bord, car une référence classique pointe sur une autre valeur dès que le TCD bouge.</p>

<h3>Pièges fréquents</h3>
<ul>
<li>Calculer un prix moyen avec un champ calculé ='CA HT'/Quantité sur des familles hétérogènes : le résultat est juste mathématiquement, mais il mélange des rames de papier et des fauteuils ; présentez-le au niveau de l'article.</li>
<li>Utiliser un élément calculé puis lire le total général : il est faussé.</li>
<li>Diffuser un TCD sans savoir que le double-clic révèle toutes les lignes de la source.</li>
</ul>
<blockquote><strong>À retenir :</strong> un champ calculé travaille sur les sommes, ce qui le rend idéal pour les taux ; le double-clic sur une valeur affiche le détail ; LIREDONNEESTABCROISDYNAMIQUE extrait une valeur par ses étiquettes et alimente des tableaux de restitution stables.</blockquote>
`,
      },
      {
        title: "5.5 – Segments et chronologies : filtrer plusieurs TCD d'un clic",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Insérer un segment et une chronologie dans un TCD.</li>
<li>Paramétrer leur apparence et leur comportement.</li>
<li>Connecter un même segment à plusieurs TCD.</li>
<li>Comprendre la notion de cache partagé, condition de cette connexion.</li>
</ul>

<h3>1. Le segment, un filtre visuel</h3>
<p>Un <strong>segment</strong> est un panneau de boutons qui filtre un ou plusieurs TCD. Il affiche en permanence les éléments sélectionnés, ce qui évite l'erreur classique du filtre oublié. Pour en créer un :</p>
<ol>
<li>Cliquez dans le TCD.</li>
<li>Choisissez <strong>Analyse du tableau croisé dynamique &gt; Insérer un segment</strong>.</li>
<li>Cochez les champs souhaités, par exemple <strong>Région</strong> et <strong>Commercial</strong>, puis <strong>OK</strong>.</li>
<li>Deux segments apparaissent. Cliquez sur « Normandie » : le TCD n'affiche plus que les ventes normandes. Ctrl+clic ajoute un élément à la sélection ; le bouton <strong>Sélection multiple</strong> (icône de liste cochée en haut du segment, ou Alt+S) permet de cocher plusieurs éléments par simples clics ; le bouton <strong>Effacer le filtre</strong> (entonnoir barré, ou Alt+C) réaffiche tout.</li>
</ol>
<p>Les segments fonctionnent aussi sur les tableaux structurés : <strong>Création de tableau &gt; Insérer un segment</strong> filtre directement T_Ventes, ce qui est pratique pour les utilisateurs peu à l'aise avec les filtres automatiques.</p>

<h3>2. Mettre en forme un segment</h3>
<p>Lorsqu'un segment est sélectionné, l'onglet contextuel <strong>Segment</strong> apparaît :</p>
<ul>
<li><strong>Légende du segment</strong> : le titre affiché (« Choisir une région »).</li>
<li><strong>Paramètres des segments</strong> : tri des éléments, masquage des éléments sans données (« Masquer les éléments sans données »), affichage des éléments supprimés de la source.</li>
<li><strong>Boutons &gt; Colonnes</strong> : nombre de colonnes de boutons (4 pour les régions, présentées en ligne au-dessus d'un tableau de bord), hauteur et largeur des boutons.</li>
<li><strong>Styles de segments</strong> : choisissez un style sobre ; on peut dupliquer un style (clic droit &gt; Dupliquer) pour l'adapter aux couleurs de Distrilux.</li>
<li><strong>Taille</strong> et <strong>Organiser &gt; Aligner</strong> : pour aligner proprement plusieurs segments.</li>
</ul>

<h3>3. La chronologie, un segment pour les dates</h3>
<p>La <strong>chronologie</strong> est un segment spécialisé pour un champ de type date. Elle affiche une frise que l'on peut parcourir par années, trimestres, mois ou jours.</p>
<ol>
<li>Cliquez dans le TCD.</li>
<li>Choisissez <strong>Analyse du tableau croisé dynamique &gt; Insérer une chronologie</strong>.</li>
<li>Cochez <strong>Date</strong> puis <strong>OK</strong>.</li>
<li>Dans la chronologie, choisissez le niveau <strong>MOIS</strong> (liste en haut à droite), puis cliquez sur janvier 2026 et faites glisser jusqu'à mars 2026 : le TCD affiche le premier trimestre 2026.</li>
</ol>
<p>Si le bouton « Insérer une chronologie » est grisé ou si aucun champ n'est proposé, la colonne Date de la source contient du texte ou des cellules vides. Les chronologies existent depuis Excel 2013 ; elles sont disponibles dans toutes les versions visées par la formation.</p>

<h3>4. Connecter un segment à plusieurs TCD</h3>
<p>Le tableau de bord de Distrilux comportera plusieurs TCD : CA par famille, CA mensuel, classement des commerciaux. L'objectif est qu'un clic sur « Normandie » filtre les trois. La procédure :</p>
<ol>
<li>Créez les TCD à partir de la même source (T_Ventes). Le plus sûr est de copier-coller le premier TCD (Ctrl+C sur le TCD entier, Ctrl+V ailleurs) puis de changer ses champs : la copie partage le même <strong>cache</strong>.</li>
<li>Nommez chaque TCD : <strong>Analyse du tableau croisé dynamique &gt; Tableau croisé dynamique &gt; Nom du tableau croisé dynamique</strong> (TCD_Familles, TCD_Mois, TCD_Commerciaux). Les noms explicites facilitent l'étape suivante.</li>
<li>Sélectionnez le segment Région, puis <strong>Segment &gt; Connexions de rapport</strong> (ou clic droit sur le segment &gt; Connexions de rapport).</li>
<li>Cochez les trois TCD, puis <strong>OK</strong>.</li>
</ol>
<p>Depuis un TCD, le chemin inverse existe : <strong>Analyse du tableau croisé dynamique &gt; Connexions de filtre</strong> liste les segments et chronologies que l'on peut relier à ce TCD.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Connexion possible ?</th><th>Explication</th></tr>
<tr><td>TCD créés sur le même tableau T_Ventes</td><td>Oui</td><td>Excel 2016 et plus récents partagent automatiquement le cache des TCD créés sur la même source</td></tr>
<tr><td>TCD copié-collé à partir d'un autre</td><td>Oui</td><td>Même cache par construction</td></tr>
<tr><td>TCD sur T_Ventes et TCD sur T_Stock</td><td>Non (sauf modèle de données)</td><td>Caches différents ; avec le modèle de données et des relations, un segment d'une table de dimension peut filtrer les deux (section 5.7)</td></tr>
<tr><td>TCD créé avec l'option « Ajouter au modèle de données » et TCD classique</td><td>Non</td><td>L'un utilise le modèle, l'autre un cache classique</td></tr>
</table>

<h3>5. Exemple chiffré</h3>
<p>Avec le segment Région sur « Île-de-France » connecté aux trois TCD, on lit : CA HT 742 950 € (45 % du total), dont Consommables informatiques 238 360 € ; meilleur mois juin avec 138 600 € ; Léa FONTAINE et Julien ROCHE, qui couvrent cette région, représentent l'essentiel du CA. Un clic sur « Effacer le filtre » ramène les trois TCD au total de 1 651 000 €.</p>

<h3>6. Segments et taille des colonnes</h3>
<p>Lorsqu'un segment filtre un TCD, celui-ci change de largeur et de hauteur. Pour éviter qu'un TCD en recouvre un autre (message « Un rapport de tableau croisé dynamique ne peut pas chevaucher un autre rapport »), placez les TCD d'analyse sur une feuille technique, côte à côte avec plusieurs colonnes vides entre eux, ou les uns sous les autres avec suffisamment de lignes de marge. Le tableau de bord, lui, affichera des graphiques et des formules LIREDONNEESTABCROISDYNAMIQUE (chapitre 6).</p>

<h3>Pièges fréquents</h3>
<ul>
<li>Oublier de connecter un TCD : il continue d'afficher le total national alors que les autres sont filtrés. Vérifiez les connexions de rapport après chaque ajout de TCD.</li>
<li>Supprimer un segment en pensant retirer le filtre : le filtre disparaît avec lui, mais les autres filtres posés directement dans le TCD restent actifs.</li>
<li>Multiplier les segments : au-delà de quatre ou cinq, l'utilisateur ne sait plus ce qui est filtré ; préférez quelques segments bien choisis.</li>
</ul>
<blockquote><strong>À retenir :</strong> Analyse du tableau croisé dynamique &gt; Insérer un segment (ou Insérer une chronologie pour les dates) crée des filtres visibles et faciles à utiliser ; Segment &gt; Connexions de rapport relie un segment à tous les TCD qui partagent le même cache.</blockquote>
`,
      },
      {
        title: "5.6 – Actualiser, faire évoluer la source et maîtriser les options",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Actualiser un ou plusieurs TCD et automatiser l'actualisation à l'ouverture.</li>
<li>Modifier la source d'un TCD et comprendre le rôle du cache.</li>
<li>Éviter les erreurs classiques après l'ajout de données.</li>
</ul>

<h3>1. Un TCD ne se recalcule pas tout seul</h3>
<p>Contrairement à une formule, un TCD ne se met pas à jour lorsque la source change. Il travaille sur une copie des données, le <strong>cache</strong>, constituée au moment de la création ou de la dernière actualisation. Après chaque modification de T_Ventes, il faut donc actualiser :</p>
<ul>
<li><strong>Analyse du tableau croisé dynamique &gt; Actualiser</strong> (Alt+F5) pour le TCD actif et tous ceux qui partagent son cache ;</li>
<li><strong>Analyse du tableau croisé dynamique &gt; Actualiser &gt; Tout actualiser</strong> (Ctrl+Alt+F5), ou <strong>Données &gt; Actualiser tout</strong>, pour tous les TCD et toutes les requêtes Power Query du classeur.</li>
</ul>
<p>Pour que le classeur soit toujours à jour à l'ouverture : <strong>Options du tableau croisé dynamique &gt; Données &gt; Actualiser les données lors de l'ouverture du fichier</strong>. Dans le même onglet, la liste « Nombre d'éléments à retenir par champ » réglée sur <strong>Aucun</strong> évite que d'anciens éléments supprimés de la source (un commercial parti, une région fusionnée) continuent d'apparaître dans les filtres et les segments.</p>

<h3>2. Modifier la source</h3>
<p>Si le TCD a été construit sur une plage fixe, les lignes ajoutées sous la plage sont ignorées. Deux solutions :</p>
<ol>
<li>La bonne : transformer la plage en tableau structuré (Ctrl+L), puis <strong>Analyse du tableau croisé dynamique &gt; Changer la source de données</strong> et taper le nom du tableau, <strong>T_Ventes</strong>, à la place de l'adresse.</li>
<li>La provisoire : étendre la plage dans la même boîte de dialogue. Il faudra recommencer au prochain ajout.</li>
</ol>
<p>Lorsque la source provient d'une requête Power Query (chapitre 4), l'enchaînement est : actualiser la requête, puis les TCD. <strong>Données &gt; Actualiser tout</strong> fait les deux, dans l'ordre, si les requêtes ne sont pas configurées en actualisation en arrière-plan (Données &gt; Requêtes et connexions &gt; clic droit sur la requête &gt; Propriétés &gt; décocher « Activer l'actualisation en arrière-plan »).</p>

<h3>3. Tableau de diagnostic</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Symptôme</th><th>Cause probable</th><th>Solution</th></tr>
<tr><td>Les ventes de juillet n'apparaissent pas</td><td>TCD non actualisé ou source en plage fixe</td><td>Alt+F5 ; vérifier la source (Changer la source de données)</td></tr>
<tr><td>« Le nom du champ de tableau croisé dynamique n'est pas valide »</td><td>Une colonne de la source n'a pas d'en-tête</td><td>Donner un titre à chaque colonne</td></tr>
<tr><td>Un champ a disparu du TCD après actualisation</td><td>L'en-tête de la colonne a été renommé dans la source</td><td>Replacer le champ renommé dans la disposition</td></tr>
<tr><td>Une valeur « (vide) » apparaît</td><td>Cellules vides dans la source</td><td>Compléter la source, ou filtrer « (vide) » en connaissance de cause</td></tr>
<tr><td>Le fichier a fortement grossi</td><td>Plusieurs caches identiques</td><td>Recréer les TCD par copier-coller du premier</td></tr>
<tr><td>Les largeurs de colonnes changent à chaque actualisation</td><td>Option d'ajustement automatique active</td><td>Options &gt; Disposition et mise en forme &gt; décocher l'ajustement automatique</td></tr>
</table>

<h3>4. Options utiles avant diffusion</h3>
<ul>
<li><strong>Options &gt; Données &gt; Enregistrer les données sources avec le fichier</strong> : décocher réduit la taille si la source est dans le même classeur, mais impose une actualisation avant toute manipulation.</li>
<li><strong>Options &gt; Données &gt; Activer l'affichage des détails</strong> : décocher empêche le double-clic de révéler les lignes sources (la protection reste faible : un utilisateur averti peut réactiver l'option).</li>
<li><strong>Options &gt; Totaux et filtres &gt; Inclure les éléments filtrés dans les totaux</strong> : disponible pour les TCD fondés sur le modèle de données.</li>
<li><strong>Options &gt; Texte de remplacement</strong> : un titre et une description pour l'accessibilité.</li>
</ul>
<blockquote><strong>À retenir :</strong> un TCD lit un cache qu'il faut actualiser (Alt+F5, Ctrl+Alt+F5) ; une source sous forme de tableau structuré absorbe les nouvelles lignes ; le cache contient toutes les données, même filtrées.</blockquote>
`,
      },
      {
        title: "5.7 – Croiser plusieurs tables : modèle de données, relations et nombre distinct",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Comprendre pourquoi le modèle de données évite de multiplier les RECHERCHEX dans la source.</li>
<li>Ajouter des tables au modèle de données et créer des relations.</li>
<li>Construire un TCD multi-tables et utiliser le nombre distinct.</li>
<li>Découvrir les mesures (Power Pivot) sans entrer dans le langage DAX en détail.</li>
</ul>

<h3>1. Le problème à résoudre</h3>
<p>Distrilux dispose de trois tableaux structurés : <strong>T_Ventes</strong> (lignes de facture, avec le code client et le commercial), <strong>T_Clients</strong> (code client, raison sociale, secteur d'activité, taille, ville) et <strong>T_Objectifs</strong> (commercial, objectif semestriel). Pour analyser le CA par secteur d'activité des clients, la méthode du chapitre 2 consiste à ajouter dans T_Ventes une colonne =RECHERCHEX([@[Code client]];T_Clients[Code client];T_Clients[Secteur]). Cela fonctionne, mais alourdit la source et duplique l'information sur 9 846 lignes. Le <strong>modèle de données</strong> permet de laisser chaque table à sa place et de les relier par leurs colonnes communes.</p>

<h3>2. Ajouter les tables et créer les relations</h3>
<ol>
<li>Vérifiez que chaque table est un tableau structuré nommé et que la colonne de liaison a le même type des deux côtés (Code client en texte dans les deux tables, sans espace parasite).</li>
<li>Dans T_Clients, chaque code client doit être <strong>unique</strong> : c'est le côté « un » de la relation ; dans T_Ventes, il se répète : c'est le côté « plusieurs ».</li>
<li>Choisissez <strong>Données &gt; Relations</strong> (le bouton est dans le groupe Outils de données ; s'il est grisé, ajoutez d'abord une table au modèle en créant un TCD avec la case « Ajouter ces données au modèle de données »).</li>
<li>Cliquez sur <strong>Nouveau</strong> : Table <strong>T_Ventes</strong>, Colonne (étrangère) <strong>Code client</strong> ; Table associée <strong>T_Clients</strong>, Colonne associée (principale) <strong>Code client</strong>. Validez.</li>
<li>Répétez pour T_Ventes[Commercial] et T_Objectifs[Commercial].</li>
</ol>
<p>Avec le complément <strong>Power Pivot</strong> (Microsoft 365 et Excel 2016-2021 dans la plupart des éditions professionnelles ; activation par Fichier &gt; Options &gt; Compléments &gt; Gérer : Compléments COM &gt; Microsoft Power Pivot for Excel), la <strong>vue de diagramme</strong> (Power Pivot &gt; Gérer &gt; Vue de diagramme) permet de dessiner les relations en faisant glisser une colonne sur l'autre.</p>

<h3>3. Le TCD multi-tables</h3>
<ol>
<li>Choisissez <strong>Insertion &gt; Tableau croisé dynamique &gt; À partir du modèle de données</strong> (ou, dans Excel 2016-2019, Insertion &gt; Tableau croisé dynamique, puis « Utiliser le modèle de données de ce classeur »).</li>
<li>Le volet Champs affiche l'onglet <strong>Tous</strong> avec les trois tables. Placez T_Clients[Secteur] en Lignes et T_Ventes[CA HT] en Valeurs.</li>
<li>Si Excel affiche « Des relations entre les tables peuvent être nécessaires », la relation manque ou est mal orientée : revenez à Données &gt; Relations.</li>
</ol>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Secteur du client</th><th>CA HT (€)</th><th>Nombre distinct de clients</th><th>CA moyen par client (€)</th></tr>
<tr><td>Cabinets (expertise, avocats, architectes)</td><td>478 790</td><td>196</td><td>2 443</td></tr>
<tr><td>Établissements d'enseignement</td><td>363 220</td><td>94</td><td>3 864</td></tr>
<tr><td>Commerce et artisanat</td><td>297 180</td><td>173</td><td>1 718</td></tr>
<tr><td>Collectivités et associations</td><td>214 630</td><td>61</td><td>3 519</td></tr>
<tr><td>Industrie et logistique</td><td>297 180</td><td>88</td><td>3 377</td></tr>
<tr><td><strong>Total</strong></td><td><strong>1 651 000</strong></td><td><strong>612</strong></td><td><strong>2 698</strong></td></tr>
</table>
<p>La colonne « Nombre distinct de clients » s'obtient par Paramètres des champs de valeurs &gt; Synthèse des valeurs par &gt; <strong>Nombre distinct</strong>, appliqué à T_Ventes[Code client]. Cette option n'existe que dans un TCD fondé sur le modèle de données. Le « CA moyen par client » ne peut pas être un champ calculé (indisponible dans ce type de TCD) : on crée une <strong>mesure</strong>.</p>

<h3>4. Une première mesure</h3>
<p>Une mesure est une formule de synthèse écrite en langage DAX et stockée dans le modèle. Clic droit sur la table T_Ventes dans le volet Champs &gt; <strong>Ajouter une mesure</strong> (ou Power Pivot &gt; Mesures &gt; Nouvelle mesure) :</p>
<ul>
<li>Nom : <strong>CA par client</strong> ;</li>
<li>Formule : =DIVIDE(SUM(T_Ventes[CA HT]);DISTINCTCOUNT(T_Ventes[Code client])) ;</li>
<li>Format : Nombre décimal, 0 décimale, séparateur de milliers.</li>
</ul>
<p>Les fonctions DAX gardent leurs noms anglais même dans un Excel en français, mais le séparateur d'arguments suit les paramètres régionaux (point-virgule en France). DIVIDE renvoie une valeur vide au lieu d'une erreur en cas de division par zéro. Le taux de marge se crée de la même manière : =DIVIDE(SUM(T_Ventes[Marge]);SUM(T_Ventes[CA HT])).</p>

<h3>5. Avantages et précautions</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Avantages</th><th>Précautions</th></tr>
<tr><td>Plus de RECHERCHEX dans la source</td><td>Les relations exigent des clés propres et uniques côté « un »</td></tr>
<tr><td>Nombre distinct et mesures</td><td>Champs calculés, éléments calculés et groupes manuels limités ou indisponibles</td></tr>
<tr><td>Volumes de plusieurs millions de lignes</td><td>Segments partagés uniquement entre TCD du modèle</td></tr>
<tr><td>Un segment sur T_Clients[Secteur] filtre les TCD bâtis sur plusieurs tables</td><td>Le regroupement des dates est moins souple : une table de calendrier est recommandée pour des analyses temporelles avancées</td></tr>
</table>
<blockquote><strong>À retenir :</strong> le modèle de données relie des tables par Données &gt; Relations ; un TCD « À partir du modèle de données » croise ces tables, offre le nombre distinct et utilise des mesures DAX à la place des champs calculés.</blockquote>
`,
      },
      {
        title: "5.8 – Les graphiques croisés dynamiques",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Créer un graphique croisé dynamique à partir d'un TCD existant ou directement depuis la source.</li>
<li>Choisir le type de graphique adapté à la question posée.</li>
<li>Nettoyer l'affichage (boutons de champ, titres, étiquettes) pour un usage en tableau de bord.</li>
</ul>

<h3>1. Créer le graphique</h3>
<p>Un <strong>graphique croisé dynamique</strong> est lié à un TCD : il en reprend exactement les données, les filtres et les regroupements. Toute modification de l'un se répercute sur l'autre.</p>
<ul>
<li>À partir d'un TCD existant : cliquez dans le TCD, puis <strong>Analyse du tableau croisé dynamique &gt; Graphique croisé dynamique</strong>, choisissez le type, <strong>OK</strong>.</li>
<li>Directement depuis la source : cliquez dans T_Ventes, puis <strong>Insertion &gt; Graphique croisé dynamique</strong> (menu « Graphique croisé dynamique » du groupe Graphiques). Excel crée le TCD et le graphique en même temps.</li>
</ul>
<p>Les zones du volet changent de nom lorsque le graphique est sélectionné : <strong>Axe (catégories)</strong> correspond aux Lignes, <strong>Légende (série)</strong> aux Colonnes.</p>

<h3>2. Choisir le bon type</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Type recommandé</th><th>Disposition du TCD</th></tr>
<tr><td>Comment évolue le CA mois par mois ?</td><td>Courbe ou histogramme groupé</td><td>Mois en Lignes, CA en Valeurs</td></tr>
<tr><td>2026 fait-il mieux que 2025 chaque mois ?</td><td>Histogramme groupé (deux séries) ou courbes</td><td>Mois en Lignes, Années en Colonnes</td></tr>
<tr><td>Quel commercial vend le plus ?</td><td>Barres horizontales triées</td><td>Commercial en Lignes, tri décroissant</td></tr>
<tr><td>Quelle répartition par famille ?</td><td>Barres triées ; secteur seulement si 5 parts au plus</td><td>Famille en Lignes, % du total</td></tr>
<tr><td>Quelle composition du CA de chaque région ?</td><td>Histogramme empilé (ou empilé 100 %)</td><td>Région en Lignes, Famille en Colonnes</td></tr>
</table>
<p>Les graphiques en cascade, en entonnoir, en compartimentage (treemap) et en rayons de soleil <strong>ne sont pas disponibles en graphique croisé dynamique</strong> : pour une cascade, on utilise un graphique classique alimenté par des formules (chapitre 6).</p>

<h3>3. Exemple : CA mensuel 2025 et 2026</h3>
<p>À partir d'un TCD Mois en Lignes, Années en Colonnes, filtré sur le premier semestre, on insère un <strong>histogramme groupé</strong>. Le graphique affiche douze barres (six mois, deux années). Valeurs lues : janvier 238 900 € puis 251 400 €, février 244 100 € puis 262 800 €, mars 271 500 € puis 289 600 €, avril 262 000 € puis 270 300 €, mai 251 300 € puis 268 900 €, juin 284 200 € puis 308 000 €. Chaque mois de 2026 dépasse le mois correspondant de 2025.</p>

<h3>4. Mettre en forme pour un tableau de bord</h3>
<ul>
<li><strong>Masquer les boutons de champ</strong> : <strong>Analyse du graphique croisé dynamique &gt; Boutons de champ &gt; Masquer tout</strong>. Les filtres se feront par les segments.</li>
<li><strong>Titre explicite</strong> : un titre qui donne le message (« CA mensuel : 2026 au-dessus de 2025 chaque mois ») plutôt que « Total ». Le titre peut être lié à une cellule : sélectionnez le titre, tapez = dans la barre de formule puis cliquez sur la cellule.</li>
<li><strong>Étiquettes de données</strong> : bouton « + » à droite du graphique &gt; Étiquettes de données, avec un format court (# ##0 « k€ » via un format personnalisé # ##0 &quot; k€&quot; appliqué à des milliers, ou en affichant les valeurs en milliers dans le TCD).</li>
<li><strong>Axe vertical</strong> : commencer à zéro pour un histogramme (sinon les écarts sont visuellement exagérés).</li>
<li><strong>Couleurs</strong> : gris pour l'année de référence, couleur d'accent pour l'année en cours.</li>
<li><strong>Modèle</strong> : clic droit sur le graphique &gt; <strong>Enregistrer en tant que modèle</strong>, pour réutiliser la mise en forme (Insertion &gt; Graphiques recommandés &gt; Tous les graphiques &gt; Modèles).</li>
</ul>
<p>Les segments connectés au TCD filtrent aussi le graphique. Un graphique croisé dynamique ne peut pas être « détaché » de son TCD tout en restant dynamique ; si vous supprimez le TCD, le graphique devient un graphique statique.</p>

<h3>Pièges fréquents</h3>
<ul>
<li>Un secteur avec quinze parts : illisible, préférez des barres triées.</li>
<li>Un graphique dont les barres changent d'ordre après actualisation : posez un tri dans le TCD.</li>
<li>Des TCD et graphiques superposés sur la même feuille : placez les TCD sur une feuille technique et les graphiques sur la feuille de restitution.</li>
</ul>
<blockquote><strong>À retenir :</strong> Analyse du tableau croisé dynamique &gt; Graphique croisé dynamique crée un graphique lié au TCD ; on choisit le type selon la question, on masque les boutons de champ et on laisse les segments piloter l'ensemble.</blockquote>
`,
      },
      {
        title: "5.9 – Quiz de fin de chapitre",
        content: `
<p>Répondez aux dix questions, puis consultez le corrigé. Une seule réponse est correcte par question.</p>

<h4>Question 1</h4>
<p>Quelle source convient le mieux à un TCD ?</p>
<ul>
<li>A. Une plage avec une colonne par mois et une ligne de total en bas</li>
<li>B. Un tableau structuré nommé, une ligne par enregistrement, des en-têtes uniques</li>
<li>C. Une plage avec des cellules fusionnées pour les titres de groupes</li>
<li>D. Plusieurs plages séparées par des lignes vides, une par mois</li>
</ul>

<h4>Question 2</h4>
<p>Vous avez ajouté les ventes de juillet à T_Ventes. Le TCD ne les montre pas. Que faites-vous d'abord ?</p>
<ul>
<li>A. Recréer le TCD</li>
<li>B. Actualiser (Alt+F5)</li>
<li>C. Saisir les montants de juillet dans le TCD</li>
<li>D. Fermer et rouvrir Excel</li>
</ul>

<h4>Question 3</h4>
<p>Pour afficher la part de chaque famille dans le CA total, vous utilisez :</p>
<ul>
<li>A. Afficher les valeurs &gt; % du total général</li>
<li>B. Synthèse des valeurs par &gt; Moyenne</li>
<li>C. Un élément calculé</li>
<li>D. Un filtre « 10 premiers »</li>
</ul>

<h4>Question 4</h4>
<p>Vous regroupez le champ Date par « Mois » uniquement, alors que la source couvre 2025 et 2026. Que se passe-t-il ?</p>
<ul>
<li>A. Excel refuse le regroupement</li>
<li>B. Les mois des deux années sont additionnés dans une même ligne</li>
<li>C. Excel crée automatiquement 24 lignes</li>
<li>D. Seule l'année la plus récente est affichée</li>
</ul>

<h4>Question 5</h4>
<p>Pourquoi un champ calculé =Marge/'CA HT' donne-t-il un taux de marge juste sur la ligne « Total général » ?</p>
<ul>
<li>A. Parce qu'il calcule la moyenne des taux de chaque ligne</li>
<li>B. Parce qu'il divise la somme des marges par la somme des CA à chaque niveau</li>
<li>C. Parce qu'il est arrondi automatiquement</li>
<li>D. Il ne donne pas un résultat juste sur le total</li>
</ul>

<h4>Question 6</h4>
<p>Que produit un double-clic sur une valeur d'un TCD ?</p>
<ul>
<li>A. La valeur passe en mode modification</li>
<li>B. Une nouvelle feuille contenant les lignes sources qui composent cette valeur</li>
<li>C. Le TCD est supprimé</li>
<li>D. Un graphique est créé</li>
</ul>

<h4>Question 7</h4>
<p>Un segment « Région » ne filtre que l'un de vos trois TCD. Quelle commande utilisez-vous ?</p>
<ul>
<li>A. Segment &gt; Connexions de rapport</li>
<li>B. Données &gt; Relations</li>
<li>C. Création &gt; Disposition du rapport</li>
<li>D. Révision &gt; Protéger la feuille</li>
</ul>

<h4>Question 8</h4>
<p>Vous voulez compter le nombre de clients différents ayant acheté au premier semestre. Quelle condition est nécessaire ?</p>
<ul>
<li>A. Aucune, la synthèse « Nombre » suffit</li>
<li>B. Le TCD doit être fondé sur le modèle de données pour proposer « Nombre distinct »</li>
<li>C. Il faut trier la source par client</li>
<li>D. Il faut un graphique croisé dynamique</li>
</ul>

<h4>Question 9</h4>
<p>Que renvoie =LIREDONNEESTABCROISDYNAMIQUE("CA HT (€)";$A$3;"Famille";"Mobilier") si la famille Mobilier est filtrée (masquée) dans le TCD ?</p>
<ul>
<li>A. 0</li>
<li>B. Le CA du mobilier malgré le filtre</li>
<li>C. L'erreur #REF!</li>
<li>D. Le total général</li>
</ul>

<h4>Question 10</h4>
<p>Quel type de graphique n'est pas disponible en graphique croisé dynamique ?</p>
<ul>
<li>A. Histogramme groupé</li>
<li>B. Courbe</li>
<li>C. Cascade</li>
<li>D. Barres empilées</li>
</ul>

<h3>Corrigé et explications</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Le format base de données en tableau structuré garantit des champs clairs et l'intégration automatique des nouvelles lignes ; totaux, fusions et lignes vides faussent ou coupent la source.</td></tr>
<tr><td>2</td><td>B</td><td>Le TCD lit un cache : il faut l'actualiser. Si la source est une plage fixe, il faudra en plus changer la source de données.</td></tr>
<tr><td>3</td><td>A</td><td>« % du total général » calcule la part de chaque valeur dans le total du TCD, sans formule.</td></tr>
<tr><td>4</td><td>B</td><td>Il faut sélectionner Mois et Années dans la boîte Grouper pour distinguer janvier 2025 de janvier 2026.</td></tr>
<tr><td>5</td><td>B</td><td>Un champ calculé opère sur les sommes : 490 200 / 1 651 000 = 29,7 %, ce qui est le vrai taux global, contrairement à une moyenne de taux.</td></tr>
<tr><td>6</td><td>B</td><td>C'est l'extraction du détail ; la feuille créée est une copie, à ne pas corriger.</td></tr>
<tr><td>7</td><td>A</td><td>Connexions de rapport relie un segment aux TCD qui partagent le même cache. Données &gt; Relations concerne le modèle de données.</td></tr>
<tr><td>8</td><td>B</td><td>« Nombre » compte des lignes ; « Nombre distinct » n'est proposé que si le TCD utilise le modèle de données.</td></tr>
<tr><td>9</td><td>C</td><td>La fonction ne lit que ce qui est visible dans le TCD ; on l'encadre avec SIERREUR si ce cas peut se produire.</td></tr>
<tr><td>10</td><td>C</td><td>Cascade, entonnoir, compartimentage et rayons de soleil ne sont pas proposés pour les graphiques croisés ; on les construit à partir de formules.</td></tr>
</table>
<p><strong>Barème indicatif :</strong> 9 ou 10 bonnes réponses : notions maîtrisées ; 6 à 8 : relire les sections correspondant aux erreurs ; moins de 6 : reprendre le chapitre avant le cas pratique.</p>
`,
      },
      {
        title: "5.10 – Cas pratique : analyser les ventes du premier semestre 2026 de Distrilux",
        content: `
<h3>Consigne</h3>
<p>Inès CARON, contrôleuse de gestion de <strong>Distrilux</strong> (PME fictive de 38 salariés à Colombes), prépare le comité de direction de juillet. Elle vous transmet le classeur <strong>Distrilux_Ventes_S1.xlsx</strong> (fichier d'exercice envoyé avant la journée) contenant T_Ventes (2025 et premier semestre 2026), T_Clients et T_Objectifs. Toutes les données sont fictives.</p>
<p><strong>Travail demandé (45 minutes) :</strong></p>
<ol>
<li>Contrôlez la source et corrigez les trois anomalies volontairement glissées dans T_Ventes.</li>
<li>Créez un TCD « CA et marge par famille » pour le premier semestre 2026, avec le taux de marge par famille et au total.</li>
<li>Créez un TCD « Évolution mensuelle » comparant 2025 et 2026, avec l'écart en pourcentage.</li>
<li>Créez un TCD « Commerciaux » avec le CA, l'objectif et le taux d'atteinte de chacun.</li>
<li>Ajoutez un segment Région et une chronologie connectés aux trois TCD.</li>
<li>Insérez un graphique croisé dynamique pour l'évolution mensuelle.</li>
<li>Rédigez trois constats chiffrés pour le comité de direction.</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Contrôle de la source</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Anomalie</th><th>Détection</th><th>Correction</th></tr>
<tr><td>Une ligne vide en ligne 5 213</td><td>Ctrl+Flèche bas s'arrête avant la fin ; le TCD affiche un total trop faible</td><td>Supprimer la ligne vide (clic droit &gt; Supprimer &gt; Lignes du tableau)</td></tr>
<tr><td>12 dates saisies en texte (« 03.04.2026 »)</td><td>Filtre de la colonne Date : les valeurs texte apparaissent à part ; le regroupement par mois échoue</td><td>Rechercher « . » et remplacer par « / » sur la colonne, ou Données &gt; Convertir</td></tr>
<tr><td>« Ile de France » sans accent sur 37 lignes</td><td>Le segment Région affiche cinq boutons au lieu de quatre</td><td>Rechercher et remplacer, puis validation des données par liste</td></tr>
</table>
<p>Contrôle de cohérence après correction : le total de la colonne CA HT pour le premier semestre 2026 (barre d'état après filtre, ou =SOMME.SI.ENS(T_Ventes[CA HT];T_Ventes[Date];"&gt;="&amp;DATE(2026;1;1);T_Ventes[Date];"&lt;="&amp;DATE(2026;6;30))) doit être égal à 1 651 000 €.</p>

<h4>2. TCD « CA et marge par famille »</h4>
<p>Insertion &gt; Tableau croisé dynamique &gt; À partir d'un tableau ou d'une plage, source T_Ventes, nouvelle feuille « TCD ». Famille en Lignes, CA HT et Marge en Valeurs (format # ##0 €), champ calculé Taux de marge =Marge/'CA HT' au format 0,0 %, tri décroissant sur le CA, nom du TCD : TCD_Familles. Résultat : Consommables informatiques 527 300 € (22,0 %), Papeterie 412 600 € (34,0 %), Mobilier 315 800 € (28,0 %), Classement 236 400 € (36,0 %), Écriture 158 900 € (38,0 %) ; total 1 651 000 €, marge 490 200 €, taux 29,7 %.</p>

<h4>3. TCD « Évolution mensuelle »</h4>
<p>Copier-coller TCD_Familles plus bas (même cache), puis : Date en Lignes, groupée par Mois et Années ; Années en Colonnes ; CA HT deux fois en Valeurs, la seconde affichée en <strong>Différence en % par rapport</strong> &gt; Années &gt; (précédent). Nom : TCD_Mois.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Mois</th><th>CA 2025 (€)</th><th>CA 2026 (€)</th><th>Écart</th></tr>
<tr><td>Janvier</td><td>238 900</td><td>251 400</td><td>+5,2 %</td></tr>
<tr><td>Février</td><td>244 100</td><td>262 800</td><td>+7,7 %</td></tr>
<tr><td>Mars</td><td>271 500</td><td>289 600</td><td>+6,7 %</td></tr>
<tr><td>Avril</td><td>262 000</td><td>270 300</td><td>+3,2 %</td></tr>
<tr><td>Mai</td><td>251 300</td><td>268 900</td><td>+7,0 %</td></tr>
<tr><td>Juin</td><td>284 200</td><td>308 000</td><td>+8,4 %</td></tr>
<tr><td><strong>Semestre</strong></td><td><strong>1 552 000</strong></td><td><strong>1 651 000</strong></td><td><strong>+6,4 %</strong></td></tr>
</table>

<h4>4. TCD « Commerciaux »</h4>
<p>T_Objectifs étant une autre table, deux méthodes sont acceptées : (a) TCD classique Commercial / CA HT, puis à côté une colonne Objectif obtenue par RECHERCHEX et une colonne Taux d'atteinte = CA / Objectif ; (b) TCD à partir du modèle de données avec la relation T_Ventes[Commercial] – T_Objectifs[Commercial] et une mesure =DIVIDE(SUM(T_Ventes[CA HT]);SUM(T_Objectifs[Objectif S1])). Attention : avec la méthode (b), la chronologie et les segments doivent aussi être créés sur des TCD du modèle de données pour être connectés.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Commercial</th><th>CA HT S1 2026 (€)</th><th>Objectif S1 (€)</th><th>Taux d'atteinte</th></tr>
<tr><td>Léa FONTAINE</td><td>498 300</td><td>480 000</td><td>103,8 %</td></tr>
<tr><td>Julien ROCHE</td><td>421 700</td><td>450 000</td><td>93,7 %</td></tr>
<tr><td>Samir HADDAD</td><td>389 400</td><td>380 000</td><td>102,5 %</td></tr>
<tr><td>Claire VASSEUR</td><td>341 600</td><td>360 000</td><td>94,9 %</td></tr>
<tr><td><strong>Total</strong></td><td><strong>1 651 000</strong></td><td><strong>1 670 000</strong></td><td><strong>98,9 %</strong></td></tr>
</table>

<h4>5. Segment et chronologie</h4>
<p>Dans TCD_Familles : Analyse du tableau croisé dynamique &gt; Insérer un segment &gt; Région ; puis Analyse du tableau croisé dynamique &gt; Insérer une chronologie &gt; Date. Pour chacun : Connexions de rapport &gt; cocher TCD_Familles, TCD_Mois et TCD_Commerciaux (méthode a). Test : chronologie sur avril-juin 2026 et segment « Normandie » ; les trois TCD changent ; effacer les deux filtres ramène le total à 1 651 000 €. Remarque : la chronologie filtre aussi TCD_Mois ; pour garder la comparaison 2025/2026, on ne connecte pas la chronologie à TCD_Mois, ou on la règle sur une plage couvrant les deux années.</p>

<h4>6. Graphique croisé dynamique</h4>
<p>Cliquez dans TCD_Mois, retirez provisoirement le champ d'écart en %, puis Analyse du tableau croisé dynamique &gt; Graphique croisé dynamique &gt; Histogramme groupé. Boutons de champ masqués, titre « CA mensuel : chaque mois de 2026 au-dessus de 2025 », 2025 en gris, 2026 en couleur d'accent, axe à partir de zéro.</p>

<h4>7. Constats pour le comité de direction</h4>
<ul>
<li>Le CA du premier semestre 2026 atteint 1 651 000 € HT, en hausse de 6,4 % sur 2025 (+99 000 €), avec une progression chaque mois, la plus forte en juin (+8,4 %).</li>
<li>Les consommables informatiques sont la première famille (31,9 % du CA) mais la moins rentable (22,0 % de marge) ; la marge globale est de 29,7 %.</li>
<li>L'objectif semestriel est atteint à 98,9 % : deux commerciaux dépassent leur objectif (Léa FONTAINE 103,8 %, Samir HADDAD 102,5 %), deux restent en dessous (Julien ROCHE 93,7 %, Claire VASSEUR 94,9 %) ; il manque 19 000 € à l'équipe.</li>
</ul>
<blockquote><strong>À retenir :</strong> une analyse par TCD se mène toujours dans le même ordre : contrôler la source, construire les TCD sur un cache commun, vérifier les totaux par un calcul indépendant, relier les segments, puis formuler des constats chiffrés.</blockquote>
`,
      },
    ],
  },
  {
    title: "Chapitre 6 – Construire un tableau de bord (C4)",
    description:
      "Définir la finalité, le public et les indicateurs (KPI) d'un tableau de bord ; organiser le classeur en feuilles Données, Calculs, Paramètres et Tableau de bord ; calculer les indicateurs de façon fiable (LIREDONNEESTABCROISDYNAMIQUE, SOMME.SI.ENS, SIERREUR, noms définis) ; choisir les graphiques adaptés et construire un graphique combiné, une cascade et des sparklines ; mettre en page des cartes d'indicateurs et des segments connectés ; protéger les feuilles et la structure du classeur ; partager, imprimer et exporter en PDF. Durée indicative : 3 h 30 (matinée du jour 3, mercredi 16 septembre 2026). Fil rouge : le tableau de bord commercial mensuel de Distrilux. Toutes les données sont fictives.",
    sections: [
      {
        title: "6.1 – Concevoir le tableau de bord : finalité, indicateurs et architecture du classeur",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Distinguer un tableau de bord d'un simple rapport chiffré.</li>
<li>Choisir un nombre limité d'indicateurs utiles à la décision.</li>
<li>Dessiner une maquette avant d'ouvrir Excel.</li>
<li>Organiser le classeur en couches séparées : données, calculs, paramètres, restitution.</li>
</ul>

<h3>1. Un outil de pilotage, pas un catalogue de chiffres</h3>
<p>Un tableau de bord répond à une question simple : <strong>sommes-nous sur la bonne trajectoire, et où faut-il agir ?</strong> Il tient sur un écran ou une page, se lit en moins d'une minute, compare chaque résultat à une référence (objectif, période précédente) et signale les écarts. Chez Distrilux, le directeur commercial, Marc DELORME, veut un tableau mensuel pour le comité de direction du premier lundi de chaque mois.</p>
<p>Avant toute construction, répondez par écrit à cinq questions : <strong>pour qui</strong> (comité de direction), <strong>pour quelle décision</strong> (réorienter l'effort commercial, revoir les prix), <strong>à quelle fréquence</strong> (mensuelle), <strong>avec quelles données</strong> (T_Ventes, T_Objectifs, T_Stock), <strong>sur quel support</strong> (écran partagé en réunion et PDF archivé).</p>

<h3>2. Choisir les indicateurs</h3>
<p>Un bon indicateur est <strong>pertinent</strong> (lié à un objectif), <strong>mesurable</strong> à partir de données disponibles, <strong>comparé</strong> à une référence et <strong>actionnable</strong> (quelqu'un peut agir dessus). Limitez-vous à cinq à sept indicateurs principaux.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur (KPI)</th><th>Calcul</th><th>Référence</th><th>Valeur S1 2026</th></tr>
<tr><td>Chiffre d'affaires HT</td><td>Somme de CA HT sur la période</td><td>Objectif et N-1</td><td>1 651 000 €</td></tr>
<tr><td>Taux d'atteinte de l'objectif</td><td>CA / Objectif</td><td>100 %</td><td>98,9 %</td></tr>
<tr><td>Évolution sur N-1</td><td>CA N / CA N-1 – 1</td><td>Objectif de croissance : +5 %</td><td>+6,4 %</td></tr>
<tr><td>Taux de marge brute</td><td>Marge / CA HT</td><td>Objectif : 30 %</td><td>29,7 %</td></tr>
<tr><td>Panier moyen</td><td>CA HT / nombre de factures</td><td>N-1 : 386 €</td><td>400 €</td></tr>
<tr><td>Clients actifs</td><td>Nombre distinct de codes clients</td><td>N-1 : 589</td><td>612</td></tr>
<tr><td>Taux de rupture de stock</td><td>Lignes de commande non livrables / lignes commandées</td><td>Seuil : 3 %</td><td>3,2 %</td></tr>
</table>

<h3>3. Dessiner la maquette</h3>
<p>Sur une feuille de papier ou une diapositive, placez les éléments selon le sens de lecture (de haut en bas, de gauche à droite) : en haut, le titre, la période et les segments ; juste dessous, une ligne de <strong>cartes d'indicateurs</strong> (une valeur, une comparaison, un signal) ; au milieu, le graphique principal (évolution mensuelle) ; en bas, les analyses de détail (familles, commerciaux, régions). Faites valider la maquette par le destinataire : modifier un dessin coûte cinq minutes, modifier un classeur terminé coûte une demi-journée.</p>

<h3>4. L'architecture du classeur</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Feuille</th><th>Contenu</th><th>Qui la modifie ?</th></tr>
<tr><td>Données</td><td>Tableaux structurés T_Ventes, T_Clients, T_Objectifs, T_Stock (ou requêtes Power Query)</td><td>Le gestionnaire du tableau de bord, chaque mois</td></tr>
<tr><td>Paramètres</td><td>Mois de clôture, objectifs annuels, seuils d'alerte (cellules nommées)</td><td>Le contrôleur de gestion</td></tr>
<tr><td>TCD</td><td>Tableaux croisés dynamiques techniques, nommés, sur un cache commun</td><td>Personne (actualisation seulement)</td></tr>
<tr><td>Calculs</td><td>Indicateurs calculés par formules, une ligne par KPI</td><td>Personne après validation</td></tr>
<tr><td>Tableau de bord</td><td>Cartes, graphiques, segments ; aucune saisie</td><td>Personne : feuille protégée</td></tr>
<tr><td>Notice</td><td>Mode d'emploi, définitions des indicateurs, procédure mensuelle, historique des versions</td><td>Le gestionnaire</td></tr>
</table>
<p>Cette séparation a trois avantages : les données peuvent être remplacées sans casser la restitution ; les calculs sont vérifiables ligne à ligne ; la feuille de restitution peut être protégée intégralement. Nommez les feuilles sans espaces ni accents superflus (TDB, Calculs, Param) pour simplifier les formules.</p>

<h3>Pièges fréquents</h3>
<ul>
<li>Vouloir tout montrer : vingt indicateurs sur une page diluent les alertes importantes.</li>
<li>Afficher un chiffre sans référence : « 1 651 000 € » ne dit pas si c'est bien ou mal.</li>
<li>Mélanger saisie, calculs et restitution sur une même feuille : la moindre insertion de ligne casse le tableau.</li>
</ul>
<blockquote><strong>À retenir :</strong> un tableau de bord se conçoit avant de se construire : destinataire, décisions, cinq à sept KPI comparés à une référence, une maquette validée, puis un classeur en couches séparées.</blockquote>
`,
      },
      {
        title: "6.2 – Calculer les indicateurs de façon fiable",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Centraliser les paramètres dans des cellules nommées.</li>
<li>Calculer les KPI sur une feuille Calculs à l'aide de LIREDONNEESTABCROISDYNAMIQUE ou de SOMME.SI.ENS.</li>
<li>Protéger les calculs des erreurs (SIERREUR, divisions par zéro).</li>
<li>Préparer les textes de comparaison et les signaux d'alerte.</li>
</ul>

<h3>1. Les paramètres nommés</h3>
<p>Sur la feuille Param, saisissez les valeurs de pilotage et nommez chaque cellule par la <strong>Zone Nom</strong> (à gauche de la barre de formule) ou par <strong>Formules &gt; Définir un nom</strong> :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Cellule</th><th>Nom</th><th>Valeur</th></tr>
<tr><td>B2</td><td>Mois_Fin</td><td>30/06/2026</td></tr>
<tr><td>B3</td><td>Mois_Debut</td><td>=DATE(ANNEE(Mois_Fin);1;1), soit 01/01/2026</td></tr>
<tr><td>B4</td><td>Seuil_Marge</td><td>30 %</td></tr>
<tr><td>B5</td><td>Seuil_Rupture</td><td>3 %</td></tr>
<tr><td>B6</td><td>Objectif_Croissance</td><td>5 %</td></tr>
</table>
<p>La fin de la période de l'année précédente s'obtient par =MOIS.DECALER(Mois_Fin;-12) et le dernier jour d'un mois par =FIN.MOIS(date;0). Chaque mois, seule la cellule Mois_Fin change : tout le tableau de bord suit.</p>

<h3>2. Deux méthodes de calcul</h3>
<p><strong>Méthode A – à partir des TCD techniques.</strong> Les TCD de la feuille TCD sont filtrés par les segments ; LIREDONNEESTABCROISDYNAMIQUE en extrait les valeurs. Avantage : le tableau de bord devient interactif (un clic sur « Normandie » met à jour les cartes).</p>
<ul>
<li>CA de la période : =LIREDONNEESTABCROISDYNAMIQUE("CA HT (€)";TCD!$A$3) → 1 651 000</li>
<li>Marge : =LIREDONNEESTABCROISDYNAMIQUE("Marge (€)";TCD!$A$3) → 490 200</li>
</ul>
<p><strong>Méthode B – formules sur les tableaux structurés.</strong> Plus stable pour des indicateurs qui ne doivent pas dépendre des segments (par exemple l'année N-1) :</p>
<ul>
<li>CA N : =SOMME.SI.ENS(T_Ventes[CA HT];T_Ventes[Date];"&gt;="&amp;Mois_Debut;T_Ventes[Date];"&lt;="&amp;Mois_Fin) → 1 651 000</li>
<li>CA N-1 : =SOMME.SI.ENS(T_Ventes[CA HT];T_Ventes[Date];"&gt;="&amp;MOIS.DECALER(Mois_Debut;-12);T_Ventes[Date];"&lt;="&amp;MOIS.DECALER(Mois_Fin;-12)) → 1 552 000</li>
<li>Nombre de factures : =NBVAL(UNIQUE(FILTRE(T_Ventes[N° facture];(T_Ventes[Date]&gt;=Mois_Debut)*(T_Ventes[Date]&lt;=Mois_Fin)))) → 4 128 (FILTRE et UNIQUE nécessitent Microsoft 365 ou Excel 2021 ; avec Excel 2016-2019, utilisez un TCD sur le modèle de données et le nombre distinct). NBVAL est utilisé car les numéros de facture sont du texte (« FA-2026-01873 »).</li>
</ul>
<p>Les deux méthodes peuvent coexister : la méthode B sert aussi de <strong>contrôle</strong> de la méthode A lorsque aucun segment n'est actif (les deux CA doivent être égaux).</p>

<h3>3. La feuille Calculs</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>KPI</th><th>Valeur (cellule C)</th><th>Référence (D)</th><th>Écart (E)</th><th>Signal (F)</th></tr>
<tr><td>CA HT</td><td>1 651 000</td><td>Objectif 1 670 000</td><td>=SIERREUR(C4/D4;"")-1 → –1,1 %</td><td>=SI(C4&gt;=D4;1;SI(C4&gt;=0,95*D4;0;-1)) → 0</td></tr>
<tr><td>Évolution N-1</td><td>=SIERREUR(C4/CA_N1-1;"") → +6,4 %</td><td>5 %</td><td>+1,4 point</td><td>1</td></tr>
<tr><td>Taux de marge</td><td>=SIERREUR(C6/C4;"") → 29,7 %</td><td>Seuil_Marge 30 %</td><td>–0,3 point</td><td>0</td></tr>
<tr><td>Panier moyen</td><td>=SIERREUR(C4/C8;"") → 399,95 €</td><td>386 €</td><td>+3,6 %</td><td>1</td></tr>
<tr><td>Taux de rupture</td><td>3,2 %</td><td>Seuil_Rupture 3 %</td><td>+0,2 point</td><td>-1</td></tr>
</table>
<p>La colonne Signal code l'état : 1 = favorable, 0 = à surveiller, –1 = défavorable. Ce code alimentera un jeu d'icônes en mise en forme conditionnelle (section 6.4). Pour un indicateur où « moins c'est mieux » (rupture de stock), inversez la logique : =SI(C9&lt;=D9;1;-1).</p>

<h3>4. Des textes de comparaison automatiques</h3>
<p>Une carte d'indicateur affiche souvent une phrase courte : « +6,4 % vs S1 2025 ». Construisez-la avec TEXTE :</p>
<p>=TEXTE(E5;"+0,0 %;-0,0 %")&amp;" vs S1 "&amp;ANNEE(Mois_Fin)-1</p>
<p>Le format en deux sections (positif ; négatif) affiche le signe dans les deux cas. Pour un montant en milliers d'euros : =TEXTE(C4/1000;"# ##0")&amp;" k€" donne « 1 651 k€ ». Pour le titre : ="Tableau de bord commercial – cumul au "&amp;TEXTE(Mois_Fin;"jj mmmm aaaa") donne « … cumul au 30 juin 2026 ».</p>

<h3>Pièges fréquents</h3>
<ul>
<li>Des montants saisis « en dur » dans la feuille Calculs : ils ne se mettent pas à jour. Toute valeur doit venir d'une formule ou d'un paramètre nommé.</li>
<li>Une division par zéro (#DIV/0!) le premier jour du mois : SIERREUR évite l'affichage d'erreurs sur le tableau de bord, mais vérifiez qu'elle ne masque pas une vraie anomalie.</li>
<li>Comparer un cumul à fin juin 2026 avec l'année 2025 complète : la référence doit couvrir la même période.</li>
</ul>
<blockquote><strong>À retenir :</strong> paramètres nommés, calculs regroupés sur une feuille dédiée, comparaison systématique à une référence, signal codé et protection contre les erreurs : c'est la colonne vertébrale d'un tableau de bord fiable.</blockquote>
`,
      },
      {
        title: "6.3 – Choisir et construire les graphiques : combiné, cascade et sparklines",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Associer chaque message à un type de graphique.</li>
<li>Construire un graphique combiné avec axe secondaire.</li>
<li>Construire un graphique en cascade pour expliquer un écart.</li>
<li>Insérer des sparklines pour montrer des tendances dans des cellules.</li>
</ul>

<h3>1. Un message, un graphique</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Message à faire passer</th><th>Graphique adapté</th><th>À éviter</th></tr>
<tr><td>Évolution dans le temps</td><td>Courbe, histogramme</td><td>Secteur</td></tr>
<tr><td>Comparaison de catégories</td><td>Barres horizontales triées</td><td>Effets 3D</td></tr>
<tr><td>Réalisé comparé à l'objectif</td><td>Histogramme + courbe (combiné), barres avec repère</td><td>Deux secteurs côte à côte</td></tr>
<tr><td>Deux grandeurs d'échelles différentes (montant et taux)</td><td>Graphique combiné avec axe secondaire</td><td>Deux séries sur le même axe</td></tr>
<tr><td>Explication d'un écart entre deux totaux</td><td>Cascade</td><td>Tableau de chiffres seul</td></tr>
<tr><td>Tendance de nombreuses lignes</td><td>Sparklines</td><td>Un graphique par ligne</td></tr>
</table>

<h3>2. Le graphique combiné : CA mensuel et taux de marge</h3>
<p>Préparez sur la feuille Calculs une petite table : Mois (janvier à juin), CA 2026 (251 400 ; 262 800 ; 289 600 ; 270 300 ; 268 900 ; 308 000) et Taux de marge (29,1 % ; 29,9 % ; 30,4 % ; 29,2 % ; 29,6 % ; 29,8 %).</p>
<ol>
<li>Sélectionnez la table, en-têtes compris.</li>
<li>Choisissez <strong>Insertion &gt; Insérer un graphique combiné &gt; Histogramme groupé – Courbe sur l'axe secondaire</strong>.</li>
<li>Si Excel n'a pas placé la bonne série sur l'axe secondaire : clic droit sur le graphique &gt; <strong>Modifier le type de graphique</strong> &gt; Graphique combiné : CA 2026 en Histogramme groupé, Taux de marge en Courbe avec la case <strong>Axe secondaire</strong> cochée.</li>
<li>Réglez l'axe secondaire de 25 % à 35 % (clic droit sur l'axe &gt; Mise en forme de l'axe &gt; Limites) et ajoutez un titre d'axe pour chacun.</li>
</ol>
<p>Lecture : le mois le plus fort en CA (juin) n'est pas le plus rentable (mars, 30,4 %). Indiquez toujours l'unité de chaque axe : un axe secondaire non légendé est une source d'erreur de lecture.</p>

<h3>3. La cascade : expliquer la progression de 99 000 €</h3>
<p>Le comité veut comprendre d'où vient la hausse du CA entre S1 2025 et S1 2026. Table à préparer :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Montant (€)</th></tr>
<tr><td>CA S1 2025</td><td>1 552 000</td></tr>
<tr><td>Papeterie</td><td>+12 400</td></tr>
<tr><td>Classement</td><td>–8 600</td></tr>
<tr><td>Écriture</td><td>+3 100</td></tr>
<tr><td>Consommables informatiques</td><td>+71 300</td></tr>
<tr><td>Mobilier</td><td>+20 800</td></tr>
<tr><td>CA S1 2026</td><td>1 651 000</td></tr>
</table>
<ol>
<li>Sélectionnez la table, puis <strong>Insertion &gt; Insérer un graphique en cascade, en entonnoir, boursier, en surface ou en radar &gt; Cascade</strong> (disponible depuis Excel 2016).</li>
<li>Cliquez deux fois (deux clics séparés) sur la barre « CA S1 2026 » pour la sélectionner seule, puis clic droit &gt; <strong>Définir comme total</strong>. Faites de même pour « CA S1 2025 » si elle flotte.</li>
<li>Mettez en forme : hausses en vert, baisses en rouge, totaux en gris (clic sur l'entrée de légende correspondante &gt; Remplissage) ; supprimez la légende si les couleurs sont expliquées dans le titre.</li>
</ol>
<p>Contrôle : 1 552 000 + 12 400 – 8 600 + 3 100 + 71 300 + 20 800 = 1 651 000. Message : les consommables informatiques expliquent 72 % de la progression (71 300 / 99 000). La cascade ne peut pas être un graphique croisé dynamique : alimentez sa table par des formules (SOMME.SI.ENS ou LIREDONNEESTABCROISDYNAMIQUE) pour qu'elle se mette à jour.</p>

<h3>4. Les sparklines : une tendance dans une cellule</h3>
<p>Sur la feuille TDB, un tableau liste les quatre commerciaux avec leur CA mensuel de janvier à juin (colonnes C à H). Pour ajouter une mini-courbe par commercial :</p>
<ol>
<li>Sélectionnez la plage de destination I5:I8.</li>
<li>Choisissez <strong>Insertion &gt; Graphiques sparkline &gt; Courbe</strong>.</li>
<li>Plage de données : C5:H8. Validez.</li>
<li>Dans l'onglet <strong>Sparkline</strong> : cochez <strong>Point haut</strong> et <strong>Point bas</strong> ; dans <strong>Axe</strong>, choisissez « Même valeur pour tous les graphiques sparkline » (minimum et maximum) pour que les courbes soient comparables entre elles.</li>
</ol>
<p>Les types <strong>Histogramme</strong> et <strong>Positif/Négatif</strong> existent aussi ; le second est idéal pour les écarts mensuels à l'objectif. Pour supprimer des sparklines, Suppr ne suffit pas : <strong>Sparkline &gt; Effacer</strong>.</p>

<h3>5. Règles de lisibilité</h3>
<ul>
<li>Pas de 3D, pas d'ombres, pas de dégradés : ils déforment les proportions.</li>
<li>Une couleur d'accent pour le message, du gris pour le contexte.</li>
<li>Un titre qui énonce le constat ; des étiquettes de données à la place d'un quadrillage chargé.</li>
<li>Des couleurs qui restent lisibles pour les personnes daltoniennes : évitez d'opposer seulement rouge et vert, ajoutez un signe (+/–) ou une icône.</li>
</ul>
<blockquote><strong>À retenir :</strong> le type de graphique découle du message ; le graphique combiné réunit montant et taux grâce à l'axe secondaire, la cascade explique un écart et les sparklines montrent des tendances dans des cellules.</blockquote>
`,
      },
      {
        title: "6.4 – Mettre en page et rendre le tableau de bord interactif",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Construire des cartes d'indicateurs liées aux calculs.</li>
<li>Signaler les écarts par une mise en forme conditionnelle.</li>
<li>Connecter les segments et la chronologie à tous les éléments du tableau de bord.</li>
</ul>

<h3>1. Préparer la feuille TDB</h3>
<ul>
<li>Masquez le quadrillage et les en-têtes : <strong>Affichage &gt; Afficher</strong>, décochez Quadrillage et En-têtes.</li>
<li>Réglez des colonnes étroites et régulières (largeur 2 à 3) pour disposer une grille souple ; zoom à 100 %.</li>
<li>Titre en A1, dynamique, lié à la feuille Calculs ; segments et chronologie sur la ligne suivante.</li>
<li>Trois couleurs au maximum, issues de la charte de Distrilux, plus le gris.</li>
</ul>

<h3>2. Les cartes d'indicateurs</h3>
<ol>
<li>Dessinez un rectangle arrondi : <strong>Insertion &gt; Illustrations &gt; Formes &gt; Rectangle : coins arrondis</strong>, remplissage blanc, contour gris clair.</li>
<li>Au-dessus, insérez une zone de texte pour le libellé (« Chiffre d'affaires HT »).</li>
<li>Insérez une seconde zone de texte, sélectionnez sa bordure, tapez <strong>=Calculs!C4</strong> dans la barre de formule puis Entrée : la zone affiche la valeur et se mettra à jour. Une forme ne reprend que le texte affiché de la cellule : mettez en forme la cellule source (ou utilisez une cellule texte construite avec TEXTE).</li>
<li>Ajoutez une troisième zone liée à la phrase de comparaison (« +6,4 % vs S1 2025 »).</li>
<li>Groupez les éléments (sélection avec Maj+clic, puis <strong>Format de forme &gt; Grouper</strong>) et dupliquez la carte pour les autres KPI (Ctrl+D), en modifiant les liaisons.</li>
</ol>
<p>Variante plus simple et plus robuste : des cellules fusionnées « visuellement » par <strong>Format de cellule &gt; Alignement &gt; Centré sur plusieurs colonnes</strong>, avec bordures et grande police. Elle supporte mieux l'impression et la mise en forme conditionnelle.</p>

<h3>3. Signaler les écarts</h3>
<p>Sur les cellules de signal (–1, 0, 1), appliquez <strong>Accueil &gt; Mise en forme conditionnelle &gt; Jeux d'icônes</strong>, puis <strong>Gérer les règles &gt; Modifier la règle</strong> : flèche verte si la valeur est &gt;= 1 (type Nombre), flèche jaune si &gt;= 0, flèche rouge sinon, et cochez <strong>Afficher l'icône uniquement</strong>. Pour une valeur en pourcentage, une règle par formule (par exemple =$C$6&lt;Seuil_Marge, remplissage orangé) met en évidence le taux de marge sous le seuil. Une barre de données sur les taux d'atteinte des commerciaux (Accueil &gt; Mise en forme conditionnelle &gt; Barres de données) donne une lecture immédiate du classement.</p>

<h3>4. L'interactivité</h3>
<ul>
<li>Insérez le segment Région et la chronologie Date depuis un TCD technique (Analyse du tableau croisé dynamique &gt; Insérer un segment / Insérer une chronologie), coupez-les (Ctrl+X) et collez-les sur la feuille TDB : ils restent liés.</li>
<li>Reliez-les à tous les TCD techniques par <strong>Segment &gt; Connexions de rapport</strong> ; les graphiques croisés et les formules LIREDONNEESTABCROISDYNAMIQUE suivent.</li>
<li>Pour les éléments calculés par SOMME.SI.ENS (méthode B), le segment n'a pas d'effet : signalez-le sur la carte (« toutes régions ») ou basez l'indicateur sur un TCD.</li>
<li>Alternative sans segment : une liste déroulante (<strong>Données &gt; Validation des données &gt; Liste</strong>, source =UNIQUE(T_Ventes[Région]) placée sur Param) utilisée comme critère dans les SOMME.SI.ENS, avec « Toutes » traité par =SI(Region_Choisie="Toutes";"*";Region_Choisie).</li>
</ul>
<blockquote><strong>À retenir :</strong> feuille sans quadrillage, cartes liées aux cellules de calcul, icônes et couleurs réservées aux écarts, segments connectés à tous les TCD : le tableau de bord se lit d'un coup d'œil et se filtre d'un clic.</blockquote>
`,
      },
      {
        title: "6.5 – Protéger, partager, imprimer et exporter en PDF",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Protéger les feuilles tout en laissant les segments utilisables.</li>
<li>Protéger la structure du classeur.</li>
<li>Partager le fichier et produire une version PDF propre.</li>
</ul>

<h3>1. Protéger la feuille de restitution</h3>
<ol>
<li>Sur la feuille TDB, sélectionnez chaque segment et la chronologie, clic droit &gt; <strong>Taille et propriétés</strong> &gt; Propriétés : décochez <strong>Verrouillé</strong>.</li>
<li>Choisissez <strong>Révision &gt; Protéger la feuille</strong>, saisissez un mot de passe (facultatif), et dans la liste « Autoriser tous les utilisateurs de cette feuille à », cochez <strong>Utiliser les tableaux croisés dynamiques et les graphiques croisés dynamiques</strong> en plus de la sélection des cellules.</li>
<li>Pour la feuille Param, déverrouillez d'abord les seules cellules de saisie (<strong>Format de cellule &gt; Protection</strong>, décochez Verrouillée), puis protégez la feuille.</li>
</ol>
<p>Limite importante : un TCD situé sur une feuille protégée ne peut pas être actualisé. Placez donc les TCD sur une feuille TCD non protégée mais masquée, ou ôtez la protection le temps de l'actualisation mensuelle.</p>

<h3>2. Protéger le classeur</h3>
<ul>
<li><strong>Révision &gt; Protéger le classeur</strong> (structure) : empêche d'insérer, supprimer, renommer, déplacer ou afficher les feuilles masquées.</li>
<li><strong>Fichier &gt; Informations &gt; Protéger le classeur &gt; Chiffrer avec mot de passe</strong> : empêche l'ouverture sans mot de passe. Un mot de passe perdu ne peut pas être récupéré : conservez-le dans le gestionnaire de mots de passe de l'entreprise.</li>
<li>La protection des feuilles est une protection contre les erreurs, pas une sécurité : un utilisateur déterminé peut la contourner. Les données confidentielles doivent être retirées du fichier, pas seulement masquées.</li>
</ul>

<h3>3. Partager</h3>
<p>Enregistrez le classeur sur OneDrive ou SharePoint, puis <strong>Fichier &gt; Partager</strong> (ou le bouton Partager en haut à droite) : choisissez « Peut afficher » pour le comité de direction et « Peut modifier » pour le seul gestionnaire. La co-édition est possible, mais l'actualisation des TCD et des requêtes reste une opération à confier à une seule personne. Pour un envoi externe, préférez un PDF : il ne contient pas le cache des TCD.</p>

<h3>4. Imprimer et exporter en PDF</h3>
<ol>
<li>Sélectionnez la zone du tableau de bord, puis <strong>Mise en page &gt; Zone d'impression &gt; Définir</strong>.</li>
<li><strong>Mise en page &gt; Orientation &gt; Paysage</strong> ; <strong>Mise en page &gt; Mise à l'échelle</strong> : Largeur 1 page, Hauteur 1 page.</li>
<li><strong>Mise en page &gt; Marges &gt; Étroites</strong>, centrage horizontal dans Marges personnalisées.</li>
<li>Ajoutez un pied de page (Insertion &gt; En-tête/Pied de page) : nom du fichier, date d'impression, mention « Document interne Distrilux ».</li>
<li>Vérifiez l'aperçu (<strong>Ctrl+P</strong>), puis <strong>Fichier &gt; Exporter &gt; Créer un document PDF/XPS</strong> ; nommez le fichier avec la période : TDB_Commercial_2026-06.pdf.</li>
</ol>
<blockquote><strong>À retenir :</strong> déverrouiller les segments avant de protéger la feuille, laisser les TCD actualisables, protéger la structure du classeur, partager en lecture seule et diffuser un PDF d'une page en paysage.</blockquote>
`,
      },
      {
        title: "6.6 – Quiz de fin de chapitre",
        content: `
<p>Répondez aux huit questions, puis consultez le corrigé. Une seule réponse est correcte par question.</p>

<h4>Question 1</h4>
<p>Combien d'indicateurs principaux un tableau de bord de direction devrait-il idéalement afficher ?</p>
<ul>
<li>A. Un seul</li>
<li>B. Cinq à sept, chacun comparé à une référence</li>
<li>C. Au moins vingt pour ne rien oublier</li>
<li>D. Tous ceux que la source permet de calculer</li>
</ul>

<h4>Question 2</h4>
<p>Pourquoi séparer les feuilles Données, Calculs et Tableau de bord ?</p>
<ul>
<li>A. Pour réduire la taille du fichier</li>
<li>B. Pour remplacer les données sans casser la restitution, vérifier les calculs et protéger l'affichage</li>
<li>C. Parce qu'Excel l'impose</li>
<li>D. Pour pouvoir imprimer chaque feuille séparément</li>
</ul>

<h4>Question 3</h4>
<p>Quel graphique choisir pour montrer le CA mensuel et le taux de marge sur un même visuel ?</p>
<ul>
<li>A. Un secteur</li>
<li>B. Un graphique combiné histogramme et courbe sur l'axe secondaire</li>
<li>C. Une cascade</li>
<li>D. Deux histogrammes empilés</li>
</ul>

<h4>Question 4</h4>
<p>Dans une cascade, la dernière barre « CA S1 2026 » flotte au lieu de partir de zéro. Que faites-vous ?</p>
<ul>
<li>A. Clic droit sur cette barre &gt; Définir comme total</li>
<li>B. Supprimer la barre</li>
<li>C. Changer l'axe vertical</li>
<li>D. Transformer le graphique en courbe</li>
</ul>

<h4>Question 5</h4>
<p>Comment rendre des sparklines comparables entre plusieurs commerciaux ?</p>
<ul>
<li>A. Les colorer différemment</li>
<li>B. Choisir dans Sparkline &gt; Axe « Même valeur pour tous les graphiques sparkline »</li>
<li>C. Les transformer en histogrammes</li>
<li>D. Agrandir la hauteur des lignes</li>
</ul>

<h4>Question 6</h4>
<p>Une zone de texte doit afficher le CA calculé en Calculs!C4. Que tapez-vous dans la barre de formule, la zone étant sélectionnée ?</p>
<ul>
<li>A. CA</li>
<li>B. =Calculs!C4</li>
<li>C. =SOMME(Calculs!C4)</li>
<li>D. Rien, il faut copier la valeur</li>
</ul>

<h4>Question 7</h4>
<p>Après protection de la feuille TDB, les segments ne réagissent plus. Quelle est la cause la plus probable ?</p>
<ul>
<li>A. Les segments sont restés verrouillés et l'option d'utilisation des TCD n'a pas été cochée</li>
<li>B. Le fichier n'est pas enregistré sur OneDrive</li>
<li>C. Le quadrillage est masqué</li>
<li>D. La zone d'impression est mal définie</li>
</ul>

<h4>Question 8</h4>
<p>Pourquoi diffuser un PDF plutôt que le classeur à un partenaire extérieur ?</p>
<ul>
<li>A. Le PDF est plus coloré</li>
<li>B. Le classeur contient le cache des TCD, donc toutes les lignes de vente, même filtrées ou masquées</li>
<li>C. Excel ne peut pas être ouvert hors de l'entreprise</li>
<li>D. Le PDF se met à jour automatiquement</li>
</ul>

<h3>Corrigé et explications</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Peu d'indicateurs, tous comparés à un objectif ou à N-1, rendent les alertes visibles.</td></tr>
<tr><td>2</td><td>B</td><td>Les couches séparées rendent le classeur maintenable, vérifiable et protégeable.</td></tr>
<tr><td>3</td><td>B</td><td>Montant et taux n'ont pas la même échelle : l'axe secondaire est indispensable.</td></tr>
<tr><td>4</td><td>A</td><td>« Définir comme total » ancre la barre à zéro ; à faire pour la barre de départ et la barre d'arrivée.</td></tr>
<tr><td>5</td><td>B</td><td>Par défaut, chaque sparkline a sa propre échelle : deux courbes identiques peuvent représenter des montants très différents.</td></tr>
<tr><td>6</td><td>B</td><td>Une forme liée affiche le contenu d'une seule cellule ; on ne peut pas y écrire de calcul.</td></tr>
<tr><td>7</td><td>A</td><td>Il faut décocher « Verrouillé » dans les propriétés du segment et autoriser l'utilisation des TCD lors de la protection.</td></tr>
<tr><td>8</td><td>B</td><td>Un double-clic sur un TCD ou l'affichage des feuilles masquées révèlerait les données détaillées.</td></tr>
</table>
<p><strong>Barème indicatif :</strong> 7 ou 8 bonnes réponses : notions maîtrisées ; 5 ou 6 : relire les sections correspondant aux erreurs ; moins de 5 : reprendre le chapitre avant le cas pratique.</p>
`,
      },
      {
        title: "6.7 – Cas pratique : le tableau de bord commercial mensuel de Distrilux",
        content: `
<h3>Consigne</h3>
<p>Marc DELORME, directeur commercial de <strong>Distrilux</strong> (entreprise fictive), veut présenter au comité de direction un tableau de bord d'une page au 30 juin 2026. Vous partez du classeur réalisé au cas pratique du chapitre 5 (T_Ventes, T_Objectifs et les trois TCD).</p>
<p><strong>Travail demandé (1 h 15) :</strong></p>
<ol>
<li>Créez les feuilles Param, Calculs et TDB ; nommez les paramètres.</li>
<li>Calculez cinq KPI avec leur référence, leur écart et leur signal.</li>
<li>Construisez quatre cartes d'indicateurs, un graphique combiné, une cascade de la progression et des sparklines par commercial.</li>
<li>Connectez le segment Région et la chronologie à l'ensemble.</li>
<li>Protégez la feuille TDB en laissant les segments utilisables, puis exportez un PDF d'une page.</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Paramètres</h4>
<p>Param!B2 = 30/06/2026 nommée Mois_Fin ; Mois_Debut =DATE(ANNEE(Mois_Fin);1;1) ; Seuil_Marge 30 % ; Seuil_Rupture 3 % ; Objectif_Croissance 5 %.</p>

<h4>2. Indicateurs attendus</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>KPI</th><th>Valeur</th><th>Référence</th><th>Écart</th><th>Signal</th></tr>
<tr><td>CA HT</td><td>1 651 000 €</td><td>Objectif 1 670 000 €</td><td>–1,1 %</td><td>0 (à surveiller)</td></tr>
<tr><td>Évolution N-1</td><td>+6,4 %</td><td>+5 %</td><td>+1,4 point</td><td>1</td></tr>
<tr><td>Taux de marge</td><td>29,7 %</td><td>30 %</td><td>–0,3 point</td><td>0</td></tr>
<tr><td>Panier moyen</td><td>399,95 €</td><td>386 €</td><td>+3,6 %</td><td>1</td></tr>
<tr><td>Taux de rupture</td><td>3,2 %</td><td>3 %</td><td>+0,2 point</td><td>–1</td></tr>
</table>
<p>Contrôle : le CA calculé par SOMME.SI.ENS et celui lu par LIREDONNEESTABCROISDYNAMIQUE, sans filtre, sont égaux à 1 651 000 €.</p>

<h4>3. Visuels</h4>
<ul>
<li>Cartes : CA (« 1 651 k€ – 98,9 % de l'objectif »), évolution (« +6,4 % vs S1 2025 »), marge (« 29,7 % – seuil 30 % », fond orangé), rupture (« 3,2 % – seuil 3 % », icône rouge).</li>
<li>Graphique combiné : Insertion &gt; Insérer un graphique combiné &gt; Histogramme groupé – Courbe sur l'axe secondaire, CA mensuel 2026 et taux de marge, axe secondaire 25 % à 35 %.</li>
<li>Cascade : 1 552 000 → +12 400 / –8 600 / +3 100 / +71 300 / +20 800 → 1 651 000, barres de début et de fin définies comme totaux ; titre « Les consommables expliquent 72 % de la hausse ».</li>
<li>Sparklines : Insertion &gt; Graphiques sparkline &gt; Courbe sur les CA mensuels des quatre commerciaux, points haut et bas, axe commun ; barres de données sur les taux d'atteinte (Léa FONTAINE 103,8 %, Samir HADDAD 102,5 %, Claire VASSEUR 94,9 %, Julien ROCHE 93,7 %).</li>
</ul>

<h4>4. Interactivité</h4>
<p>Segment Région et chronologie déplacés sur TDB, reliés aux trois TCD par Segment &gt; Connexions de rapport. Test : « Île-de-France » affiche un CA de 742 950 € sur les cartes issues des TCD ; les indicateurs N-1 calculés par SOMME.SI.ENS portent la mention « toutes régions ».</p>

<h4>5. Protection et PDF</h4>
<p>Segments et chronologie : Taille et propriétés &gt; Verrouillé décoché ; Révision &gt; Protéger la feuille avec « Utiliser les tableaux croisés dynamiques et les graphiques croisés dynamiques » coché ; feuille TCD masquée et non protégée ; Révision &gt; Protéger le classeur (structure). Zone d'impression définie, paysage, 1 page en largeur et en hauteur, puis Fichier &gt; Exporter &gt; Créer un document PDF/XPS : TDB_Commercial_2026-06.pdf.</p>

<h4>Message de synthèse au comité</h4>
<p>« Au 30 juin 2026, le CA atteint 1 651 k€ (+6,4 % sur un an, 98,9 % de l'objectif). La croissance vient surtout des consommables informatiques, notre famille la moins rentable : le taux de marge glisse à 29,7 %, sous le seuil de 30 %. Deux actions proposées : revoir les remises sur les consommables et accompagner les deux commerciaux sous objectif ; le taux de rupture (3,2 %) sera suivi avec la logistique. »</p>
<blockquote><strong>À retenir :</strong> un tableau de bord réussi enchaîne paramètres, calculs contrôlés, visuels choisis selon le message, filtres connectés, protection et diffusion en PDF, puis se conclut par un message de décision.</blockquote>
`,
      },
    ],
  },
];
