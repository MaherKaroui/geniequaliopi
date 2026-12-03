import type { CourseChapter } from "../courseContent";

export const EXC21_PARTIE2: CourseChapter[] = [
  {
    title: "Chapitre 3 – Fonctions conditionnelles, texte, dates, gestion des erreurs et audit des formules (C1)",
    description:
      "Compléter la maîtrise des fonctions avancées d'Excel : agréger des données selon plusieurs critères (SOMME.SI.ENS, NB.SI.ENS, MOYENNE.SI.ENS, MAX.SI.ENS), découper, nettoyer et assembler du texte (GAUCHE, DROITE, STXT, CONCAT, JOINDRE.TEXTE, TEXTE), calculer sur des dates (AUJOURDHUI, DATEDIF, NB.JOURS.OUVRES, FIN.MOIS), neutraliser proprement les erreurs (SIERREUR, SI.NON.DISP) et auditer une formule complexe (antécédents, dépendants, Évaluer la formule, Fenêtre Espion). Exemples chiffrés sur les fichiers de la PME fictive Distrilux. Durée indicative : une demi-journée (jour 1, après-midi). Module C1 du programme, suite du chapitre 2.",
    sections: [
      {
        title: "3.1 – Agréger selon plusieurs critères : SOMME.SI.ENS, NB.SI.ENS, MOYENNE.SI.ENS, MAX.SI.ENS et MIN.SI.ENS",
        content: `
<h3>Objectifs pédagogiques de la section</h3>
<ul>
<li>Choisir la bonne fonction d'agrégation conditionnelle selon la question posée (combien ? combien au total ? en moyenne ? au maximum ?).</li>
<li>Écrire sans erreur la syntaxe française de SOMME.SI.ENS, NB.SI.ENS, MOYENNE.SI.ENS, MAX.SI.ENS et MIN.SI.ENS, avec le séparateur « ; ».</li>
<li>Exprimer des critères variés : texte exact, caractères génériques, comparaisons numériques, bornes de dates, critères placés dans des cellules.</li>
<li>Construire un tableau de synthèse « à double entrée » recopiable grâce aux références mixtes.</li>
</ul>

<h3>Rappel du fil rouge Distrilux</h3>
<p>Distrilux est une PME <em>fictive</em> de distribution de fournitures de bureau installée à Colombes (Hauts-de-Seine), qui emploie 38 salariés. Elle vend du papier, des articles d'écriture, du classement, des consommables informatiques et du petit mobilier à des entreprises, des cabinets, des collectivités et des écoles. Karine, contrôleuse de gestion, tient le fichier des ventes ; Marc, responsable commercial, encadre quatre commerciaux (Nadia, Lucas, Émilie et Romain) répartis sur quatre secteurs : Île-de-France Ouest, Île-de-France Est, Normandie et Hauts-de-France. Toutes les données de ce chapitre sont inventées pour le cours.</p>
<p>Le classeur <strong>Distrilux_Ventes_2026.xlsx</strong>, envoyé avant la journée, contient un tableau structuré nommé <strong>Ventes</strong> d'environ 2 400 lignes (une ligne par ligne de facture) avec les colonnes suivantes :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Colonne</th><th>Contenu</th><th>Exemple</th></tr>
<tr><td>N_Facture</td><td>Numéro de facture</td><td>FA-2026-01458</td></tr>
<tr><td>Date</td><td>Date de facturation</td><td>12/03/2026</td></tr>
<tr><td>Code_Client</td><td>Identifiant du client</td><td>CL0412</td></tr>
<tr><td>Client</td><td>Raison sociale (fictive)</td><td>Cabinet Morvan Associés</td></tr>
<tr><td>Commercial</td><td>Prénom du commercial</td><td>Nadia</td></tr>
<tr><td>Secteur</td><td>Secteur géographique</td><td>Île-de-France Ouest</td></tr>
<tr><td>Catégorie</td><td>Famille de produits</td><td>Papeterie</td></tr>
<tr><td>Ref_Article</td><td>Référence article</td><td>PAP-A4-80-500</td></tr>
<tr><td>Quantité</td><td>Nombre d'unités</td><td>40</td></tr>
<tr><td>PU_HT</td><td>Prix unitaire hors taxes</td><td>4,35</td></tr>
<tr><td>Montant_HT</td><td>Quantité × PU_HT</td><td>174,00</td></tr>
<tr><td>Statut</td><td>Payée, En attente, Litige</td><td>Payée</td></tr>
</table>
<p>Pour que les formules restent lisibles dans ce support, les exemples utilisent soit les références structurées du tableau (Ventes[Montant_HT]), soit des plages classiques (K2:K2401). Les deux écritures donnent le même résultat ; le chapitre 4 explique pourquoi les références structurées sont préférables.</p>

<h3>Les cinq fonctions et leur syntaxe française</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question posée</th><th>Fonction</th><th>Syntaxe</th></tr>
<tr><td>Combien de lignes respectent les critères ?</td><td>NB.SI.ENS</td><td>=NB.SI.ENS(plage_critères1; critère1; [plage_critères2; critère2]; …)</td></tr>
<tr><td>Quel total pour les lignes qui respectent les critères ?</td><td>SOMME.SI.ENS</td><td>=SOMME.SI.ENS(plage_somme; plage_critères1; critère1; [plage_critères2; critère2]; …)</td></tr>
<tr><td>Quelle moyenne ?</td><td>MOYENNE.SI.ENS</td><td>=MOYENNE.SI.ENS(plage_moyenne; plage_critères1; critère1; …)</td></tr>
<tr><td>Quelle valeur la plus élevée ?</td><td>MAX.SI.ENS</td><td>=MAX.SI.ENS(plage_max; plage_critères1; critère1; …)</td></tr>
<tr><td>Quelle valeur la plus faible ?</td><td>MIN.SI.ENS</td><td>=MIN.SI.ENS(plage_min; plage_critères1; critère1; …)</td></tr>
</table>
<p>Deux remarques essentielles :</p>
<ul>
<li>Dans SOMME.SI.ENS, MOYENNE.SI.ENS, MAX.SI.ENS et MIN.SI.ENS, la plage à calculer vient <strong>en premier</strong>. C'est l'inverse de l'ancienne fonction SOMME.SI(plage; critère; [plage_somme]), où la plage à additionner vient en dernier. Cette inversion est la première source d'erreur chez les utilisateurs qui passent de SOMME.SI à SOMME.SI.ENS.</li>
<li>Toutes les plages doivent avoir <strong>exactement la même taille</strong> (même nombre de lignes). Si la plage de somme va de K2 à K2401 et une plage de critères de F2 à F2400, Excel renvoie l'erreur #VALEUR!. Avec un tableau structuré, ce risque disparaît : chaque colonne a toujours la même hauteur.</li>
</ul>
<p>Les critères sont combinés par un <strong>ET</strong> logique : une ligne n'est comptée que si elle respecte tous les critères à la fois. Nous verrons plus loin comment obtenir un OU.</p>
<p>Compatibilité : SOMME.SI.ENS, NB.SI.ENS et MOYENNE.SI.ENS existent depuis Excel 2007 ; MAX.SI.ENS et MIN.SI.ENS sont apparues avec Excel 2019 et Microsoft 365. Sous Excel 2016, on les remplace par une formule matricielle (=MAX(SI((F2:F2401="Normandie");K2:K2401)) validée par Ctrl+Maj+Entrée) ou par un tableau croisé dynamique (chapitre 5).</p>

<h3>Exemples pas à pas sur Distrilux</h3>
<h4>Exemple 1 – Chiffre d'affaires d'un secteur</h4>
<p>Marc veut le chiffre d'affaires hors taxes du secteur Normandie sur l'ensemble du fichier :</p>
<p><code>=SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Secteur]; "Normandie")</code></p>
<p>Résultat dans le fichier d'exercice : <strong>186 412,50 €</strong>. Le critère texte est placé entre guillemets droits ; la casse n'a pas d'importance (« normandie » donne le même résultat), mais une espace parasite en fin de cellule (« Normandie␣ ») suffit à exclure la ligne. D'où l'importance du nettoyage vu en section 3.2 et au chapitre 4.</p>

<h4>Exemple 2 – Deux critères : secteur et catégorie</h4>
<p><code>=SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Secteur]; "Normandie"; Ventes[Catégorie]; "Papeterie")</code></p>
<p>Résultat : <strong>58 204,80 €</strong>. Chaque couple « plage de critères ; critère » s'ajoute à la suite. On peut aller jusqu'à 127 couples, mais au-delà de quatre ou cinq critères, un tableau croisé dynamique devient souvent plus lisible.</p>

<h4>Exemple 3 – Critère numérique avec opérateur de comparaison</h4>
<p>Combien de lignes de facture dépassent 1 000 € HT ?</p>
<p><code>=NB.SI.ENS(Ventes[Montant_HT]; "&gt;1000")</code></p>
<p>L'opérateur et la valeur sont écrits ensemble, <strong>entre guillemets</strong>. Les opérateurs disponibles sont « = », « &lt;&gt; » (différent de), « &gt; », « &gt;= », « &lt; » et « &lt;= ». Résultat : 214 lignes.</p>

<h4>Exemple 4 – Critère placé dans une cellule (bonne pratique)</h4>
<p>Écrire « Normandie » ou « 1000 » en dur dans la formule oblige à la modifier pour chaque nouvelle question. Il est bien préférable de placer les critères dans des cellules de paramètres. Supposons que la cellule B1 contienne le secteur choisi et B2 le seuil de montant :</p>
<p><code>=NB.SI.ENS(Ventes[Secteur]; B1; Ventes[Montant_HT]; "&gt;="&amp;B2)</code></p>
<p>Quand le critère contient un opérateur, on <strong>concatène</strong> l'opérateur (entre guillemets) avec la cellule grâce à l'esperluette « &amp; ». Écrire "&gt;=B2" serait une erreur classique : Excel chercherait les montants supérieurs ou égaux au texte « B2 » et renverrait 0.</p>

<h4>Exemple 5 – Bornes de dates : un mois donné</h4>
<p>Chiffre d'affaires de mars 2026, avec la date de début du mois en E1 (01/03/2026) :</p>
<p><code>=SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Date]; "&gt;="&amp;E1; Ventes[Date]; "&lt;="&amp;FIN.MOIS(E1; 0))</code></p>
<p>La même colonne Date est utilisée deux fois, une fois pour la borne basse, une fois pour la borne haute. FIN.MOIS(E1; 0) renvoie le dernier jour du mois de E1 (31/03/2026) ; cette fonction est détaillée en section 3.3. Résultat : <strong>97 318,40 €</strong>.</p>
<blockquote><strong>Piège fréquent.</strong> Si la colonne Date contient des dates <em>avec heures</em> (par exemple 31/03/2026 15:42, issues d'un export de logiciel), le critère "&lt;="&amp;FIN.MOIS(E1;0) exclut les ventes du 31 mars après minuit. La parade la plus sûre consiste à écrire la borne haute comme « strictement inférieur au premier jour du mois suivant » : "&lt;"&amp;FIN.MOIS(E1; 0)+1.</blockquote>

<h4>Exemple 6 – Caractères génériques</h4>
<p>Les critères texte acceptent deux caractères génériques : l'astérisque « * » (n'importe quelle suite de caractères) et le point d'interrogation « ? » (un seul caractère). Pour totaliser toutes les références de ramettes A4, qui commencent toutes par « PAP-A4 » :</p>
<p><code>=SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Ref_Article]; "PAP-A4*")</code></p>
<p>Pour compter les clients dont la raison sociale contient le mot « mairie », où qu'il soit : <code>=NB.SI.ENS(Ventes[Client]; "*mairie*")</code>. Pour chercher un véritable astérisque ou point d'interrogation, on le précède d'un tilde : "~*".</p>

<h4>Exemple 7 – Cellules vides et non vides</h4>
<ul>
<li>Lignes dont le statut est vide : <code>=NB.SI.ENS(Ventes[Statut]; "")</code></li>
<li>Lignes dont le statut est renseigné : <code>=NB.SI.ENS(Ventes[Statut]; "&lt;&gt;")</code></li>
<li>Lignes de factures non payées (tout sauf « Payée ») : <code>=NB.SI.ENS(Ventes[Statut]; "&lt;&gt;Payée")</code> — attention, ce critère compte aussi les statuts vides.</li>
</ul>

<h4>Exemple 8 – Moyenne et maximum conditionnels</h4>
<p>Panier moyen par ligne de facture pour Lucas : <code>=MOYENNE.SI.ENS(Ventes[Montant_HT]; Ventes[Commercial]; "Lucas")</code> → 412,37 €.</p>
<p>Plus grosse ligne de facture de Lucas en consommables informatiques : <code>=MAX.SI.ENS(Ventes[Montant_HT]; Ventes[Commercial]; "Lucas"; Ventes[Catégorie]; "Consommables informatiques")</code> → 3 845,00 €.</p>
<p>Si aucune ligne ne correspond, MOYENNE.SI.ENS renvoie #DIV/0! (division par zéro ligne), alors que MAX.SI.ENS renvoie 0. Ce comportement différent doit être connu avant d'interpréter un tableau de bord : un 0 n'est pas forcément un vrai résultat.</p>

<h3>Construire un tableau de synthèse à double entrée</h3>
<p>Karine prépare chaque mois une synthèse du chiffre d'affaires par secteur (en lignes) et par catégorie (en colonnes). Plutôt que d'écrire vingt formules différentes, elle écrit <strong>une seule formule</strong> en B5, puis la recopie dans tout le tableau.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
<tr><td>4</td><td>Secteur</td><td>Papeterie</td><td>Écriture</td><td>Classement</td><td>Consommables informatiques</td><td>Mobilier</td></tr>
<tr><td>5</td><td>Île-de-France Ouest</td><td>formule</td><td>…</td><td>…</td><td>…</td><td>…</td></tr>
<tr><td>6</td><td>Île-de-France Est</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td></tr>
<tr><td>7</td><td>Normandie</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td></tr>
<tr><td>8</td><td>Hauts-de-France</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td></tr>
</table>
<p>Formule en B5 :</p>
<p><code>=SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Secteur]; $A5; Ventes[Catégorie]; B$4)</code></p>
<p>La référence <strong>$A5</strong> bloque la colonne A (le secteur est toujours lu en colonne A) mais laisse la ligne varier ; la référence <strong>B$4</strong> bloque la ligne 4 (la catégorie est toujours lue en ligne 4) mais laisse la colonne varier. C'est l'application directe des références mixtes vues au chapitre 1 : la touche <strong>F4</strong>, appuyée plusieurs fois sur une référence en cours de saisie, fait défiler A5 → $A$5 → A$5 → $A5.</p>
<blockquote><strong>Attention avec les références structurées.</strong> Quand on recopie vers la droite une formule contenant Ventes[Montant_HT], Excel décale la colonne référencée (Ventes[Montant_HT] devient Ventes[Statut]…) si l'on utilise la poignée de recopie. Deux parades : recopier par Ctrl+C / Ctrl+V (qui ne décale pas), ou figer la colonne avec la syntaxe Ventes[[Montant_HT]:[Montant_HT]]. Pour un tableau de synthèse, beaucoup d'utilisateurs préfèrent la copie par Ctrl+C / Ctrl+V.</blockquote>

<h3>Obtenir un OU entre plusieurs critères</h3>
<p>Les critères de SOMME.SI.ENS sont toujours combinés par un ET. Pour obtenir le chiffre d'affaires de Normandie <em>ou</em> des Hauts-de-France, trois solutions existent :</p>
<ol>
<li><strong>Additionner deux formules</strong> : =SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Secteur]; "Normandie") + SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Secteur]; "Hauts-de-France"). Simple et lisible.</li>
<li><strong>Passer une constante matricielle</strong> et l'englober dans SOMME : =SOMME(SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Secteur]; {"Normandie";"Hauts-de-France"})). SOMME.SI.ENS calcule un résultat par élément de la liste, SOMME les additionne. Le séparateur des éléments d'une constante matricielle dépend des paramètres régionaux : si Excel refuse la saisie, placez plutôt la liste des secteurs dans une plage de cellules (par exemple H2:H3) et utilisez cette plage comme critère.</li>
<li><strong>Utiliser SOMMEPROD</strong> avec des conditions additionnées : =SOMMEPROD(Ventes[Montant_HT] * ((Ventes[Secteur]="Normandie") + (Ventes[Secteur]="Hauts-de-France"))). Les comparaisons renvoient VRAI ou FAUX, convertis en 1 ou 0 par le calcul ; l'addition joue le rôle du OU, la multiplication celui du ET.</li>
</ol>
<p>Attention : la troisième méthode compterait deux fois une ligne qui respecterait les deux conditions d'un OU portant sur des colonnes différentes (par exemple « secteur Normandie OU catégorie Mobilier »). Dans ce cas, on encadre la somme des conditions par un test : ((cond1)+(cond2)&gt;0).</p>

<h3>Tableau récapitulatif des critères</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Besoin</th><th>Critère à écrire</th></tr>
<tr><td>Égal à un texte</td><td>"Papeterie" ou une cellule (B1)</td></tr>
<tr><td>Différent d'un texte</td><td>"&lt;&gt;Papeterie" ou "&lt;&gt;"&amp;B1</td></tr>
<tr><td>Commence par</td><td>"PAP*" ou B1&amp;"*"</td></tr>
<tr><td>Contient</td><td>"*mairie*" ou "*"&amp;B1&amp;"*"</td></tr>
<tr><td>Supérieur ou égal à un nombre</td><td>"&gt;=1000" ou "&gt;="&amp;B2</td></tr>
<tr><td>Entre deux dates</td><td>deux couples sur la même colonne : "&gt;="&amp;E1 et "&lt;"&amp;E2</td></tr>
<tr><td>Cellule vide</td><td>""</td></tr>
<tr><td>Cellule non vide</td><td>"&lt;&gt;"</td></tr>
<tr><td>Date antérieure à aujourd'hui</td><td>"&lt;"&amp;AUJOURDHUI()</td></tr>
</table>

<h3>Pièges fréquents</h3>
<ul>
<li>Inverser l'ordre des arguments en passant de SOMME.SI à SOMME.SI.ENS.</li>
<li>Utiliser des plages de tailles différentes (erreur #VALEUR!).</li>
<li>Écrire "&gt;=B2" au lieu de "&gt;="&amp;B2.</li>
<li>Comparer des nombres stockés en texte (codes postaux, montants importés) à des nombres : le critère "&gt;1000" ignore les cellules au format texte. Le nettoyage préalable (CNUM, Convertir, Power Query) est indispensable.</li>
<li>Oublier que MOYENNE.SI.ENS renvoie #DIV/0! quand aucune ligne ne correspond : à encadrer par SIERREUR (section 3.4).</li>
<li>Confondre NB.SI.ENS, qui compte des <em>lignes</em>, avec le nombre de <em>clients</em> distincts : un client présent sur dix lignes est compté dix fois. Pour compter des valeurs distinctes, on utilisera NB(UNIQUE(…)) ou NBVAL(UNIQUE(…)) (chapitre 4) ou l'option « Nombre distinct » d'un TCD basé sur le modèle de données (chapitre 5).</li>
</ul>

<blockquote><strong>À retenir.</strong> NB.SI.ENS compte, SOMME.SI.ENS additionne, MOYENNE.SI.ENS fait la moyenne, MAX.SI.ENS et MIN.SI.ENS cherchent les extrêmes ; la plage à calculer vient en premier, les critères vont par couples et se combinent en ET. Placez vos critères dans des cellules, concaténez l'opérateur avec « &amp; », figez vos références avec F4 et préférez les colonnes d'un tableau structuré pour garantir des plages de même taille.</blockquote>
`,
      },
      {
        title: "3.2 – Les fonctions texte : découper, nettoyer, assembler et mettre en forme",
        content: `
<h3>Objectifs pédagogiques de la section</h3>
<ul>
<li>Extraire une partie d'un texte avec GAUCHE, DROITE et STXT, en combinaison avec NBCAR, TROUVE ou CHERCHE.</li>
<li>Nettoyer des données importées : espaces superflus, casse incohérente, caractères parasites, nombres stockés en texte.</li>
<li>Assembler des textes avec « &amp; », CONCAT et JOINDRE.TEXTE ; mettre en forme un nombre ou une date dans un texte avec TEXTE.</li>
<li>Connaître les fonctions récentes de Microsoft 365 (TEXTE.AVANT, TEXTE.APRES) et le Remplissage instantané.</li>
</ul>

<h3>Pourquoi les fonctions texte sont indispensables</h3>
<p>Les données d'une PME arrivent rarement propres. Chez Distrilux, l'export du logiciel de gestion commerciale produit des références articles composites (« PAP-A4-80-500 » : famille, format, grammage, conditionnement), des noms de clients saisis tantôt en majuscules, tantôt en minuscules, des codes postaux devenus des nombres (le 08 des Ardennes s'affiche « 8000 » au lieu de « 08000 ») et des espaces invisibles en fin de cellule. Avant toute analyse, il faut découper, nettoyer et normaliser. Les fonctions texte font ce travail en formule ; Power Query (chapitre 4) le fait de manière automatisée et reproductible.</p>

<h3>Les fonctions d'extraction</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Syntaxe</th><th>Rôle</th><th>Exemple Distrilux</th><th>Résultat</th></tr>
<tr><td>GAUCHE</td><td>=GAUCHE(texte; [no_car])</td><td>Renvoie les premiers caractères</td><td>=GAUCHE("PAP-A4-80-500"; 3)</td><td>PAP</td></tr>
<tr><td>DROITE</td><td>=DROITE(texte; [no_car])</td><td>Renvoie les derniers caractères</td><td>=DROITE("PAP-A4-80-500"; 3)</td><td>500</td></tr>
<tr><td>STXT</td><td>=STXT(texte; no_départ; no_car)</td><td>Renvoie des caractères au milieu</td><td>=STXT("PAP-A4-80-500"; 5; 2)</td><td>A4</td></tr>
<tr><td>NBCAR</td><td>=NBCAR(texte)</td><td>Compte les caractères (espaces compris)</td><td>=NBCAR("PAP-A4-80-500")</td><td>13</td></tr>
<tr><td>TROUVE</td><td>=TROUVE(texte_cherché; texte; [no_départ])</td><td>Position d'un texte, sensible à la casse, sans caractères génériques</td><td>=TROUVE("-"; "PAP-A4-80-500")</td><td>4</td></tr>
<tr><td>CHERCHE</td><td>=CHERCHE(texte_cherché; texte; [no_départ])</td><td>Position d'un texte, insensible à la casse, accepte * et ?</td><td>=CHERCHE("a4"; "PAP-A4-80-500")</td><td>5</td></tr>
</table>
<p>Si le texte cherché n'est pas trouvé, TROUVE et CHERCHE renvoient l'erreur #VALEUR!. On l'exploite souvent pour tester la présence d'un mot : =ESTNUM(CHERCHE("mairie"; D2)) renvoie VRAI si la cellule D2 contient « mairie », FAUX sinon.</p>

<h4>Extraire une partie de longueur variable</h4>
<p>Le principe est toujours le même : trouver la position d'un séparateur, puis s'en servir comme longueur ou comme point de départ. Les codes clients de l'ancien logiciel ont la forme « CL0412/NORM » (code, barre oblique, abréviation du secteur), mais le code n'a pas toujours quatre chiffres.</p>
<ul>
<li>Partie avant la barre oblique : <code>=GAUCHE(A2; TROUVE("/"; A2) - 1)</code> → CL0412</li>
<li>Partie après la barre oblique : <code>=STXT(A2; TROUVE("/"; A2) + 1; 100)</code> → NORM. Le troisième argument (100) est volontairement plus grand que nécessaire : STXT s'arrête à la fin du texte.</li>
<li>Variante avec DROITE : <code>=DROITE(A2; NBCAR(A2) - TROUVE("/"; A2))</code> → NORM.</li>
</ul>
<p>Pour la référence « PAP-A4-80-500 », extraire le grammage (entre le deuxième et le troisième tiret) demande de chercher le deuxième tiret, en partant juste après le premier : <code>=TROUVE("-"; A2; TROUVE("-"; A2) + 1)</code> renvoie 7. Ce type d'imbrication devient vite illisible : c'est précisément là que TEXTE.AVANT et TEXTE.APRES, ou Power Query, apportent un gain.</p>

<h4>Les fonctions récentes de Microsoft 365 : TEXTE.AVANT, TEXTE.APRES, FRACTIONNER.TEXTE</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Syntaxe simplifiée</th><th>Exemple</th><th>Résultat</th></tr>
<tr><td>TEXTE.AVANT</td><td>=TEXTE.AVANT(texte; délimiteur; [no_instance])</td><td>=TEXTE.AVANT("PAP-A4-80-500"; "-")</td><td>PAP</td></tr>
<tr><td>TEXTE.APRES</td><td>=TEXTE.APRES(texte; délimiteur; [no_instance])</td><td>=TEXTE.APRES("PAP-A4-80-500"; "-"; 3)</td><td>500</td></tr>
<tr><td>FRACTIONNER.TEXTE</td><td>=FRACTIONNER.TEXTE(texte; délimiteur_col)</td><td>=FRACTIONNER.TEXTE("PAP-A4-80-500"; "-")</td><td>PAP | A4 | 80 | 500 sur quatre cellules</td></tr>
</table>
<p>Pour obtenir le grammage : =TEXTE.APRES(TEXTE.AVANT(A2; "-"; 3); "-"; 2) → 80. Ces fonctions ne sont disponibles que dans Microsoft 365 (et Excel pour le web). Sous Excel 2016 à 2021, on combine STXT et TROUVE, on utilise <strong>Données &gt; Convertir</strong> (assistant de conversion, délimiteur « - ») ou Power Query.</p>

<h3>Les fonctions de nettoyage</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Syntaxe</th><th>Effet</th><th>Exemple</th></tr>
<tr><td>SUPPRESPACE</td><td>=SUPPRESPACE(texte)</td><td>Supprime les espaces en début et en fin, et réduit les espaces multiples internes à une seule</td><td>"␣␣Cabinet␣␣Morvan␣" → "Cabinet Morvan"</td></tr>
<tr><td>EPURAGE</td><td>=EPURAGE(texte)</td><td>Supprime les caractères non imprimables (sauts de ligne, codes de contrôle)</td><td>Texte collé depuis un mail ou un PDF</td></tr>
<tr><td>MAJUSCULE</td><td>=MAJUSCULE(texte)</td><td>Tout en majuscules</td><td>"dupont" → "DUPONT"</td></tr>
<tr><td>MINUSCULE</td><td>=MINUSCULE(texte)</td><td>Tout en minuscules</td><td>"NADIA" → "nadia"</td></tr>
<tr><td>NOMPROPRE</td><td>=NOMPROPRE(texte)</td><td>Majuscule à l'initiale de chaque mot</td><td>"mairie de bezons" → "Mairie De Bezons"</td></tr>
<tr><td>SUBSTITUE</td><td>=SUBSTITUE(texte; ancien_texte; nouveau_texte; [no_position])</td><td>Remplace un texte par un autre</td><td>=SUBSTITUE(A2; "-"; "") → "PAPA480500"</td></tr>
<tr><td>REMPLACER</td><td>=REMPLACER(ancien_texte; no_départ; no_car; nouveau_texte)</td><td>Remplace à une position donnée</td><td>=REMPLACER("FA-2025-01458"; 4; 4; "2026")</td></tr>
<tr><td>CNUM</td><td>=CNUM(texte)</td><td>Convertit un texte qui ressemble à un nombre en nombre</td><td>"1 250,00" → 1250</td></tr>
<tr><td>CODE / CAR</td><td>=CODE(texte) ; =CAR(nombre)</td><td>Code d'un caractère ; caractère d'un code</td><td>=CAR(10) = saut de ligne</td></tr>
</table>

<h4>L'espace insécable, un piège classique</h4>
<p>Les données copiées depuis une page web ou certains logiciels contiennent des <strong>espaces insécables</strong> (code 160), que SUPPRESPACE ne supprime pas. Symptôme : NBCAR renvoie un caractère de plus que prévu et la recherche RECHERCHEX échoue malgré un affichage identique. La parade : <code>=SUPPRESPACE(SUBSTITUE(A2; CAR(160); " "))</code>, qui remplace d'abord l'espace insécable par une espace normale, puis nettoie.</p>

<h4>Les nombres stockés en texte</h4>
<p>Un petit triangle vert dans le coin supérieur gauche d'une cellule signale souvent un nombre stocké en texte. Il est aligné à gauche, il est ignoré par SOMME et il ne répond pas aux critères numériques. Plusieurs méthodes permettent de le convertir :</p>
<ul>
<li>Sélectionner les cellules, cliquer sur le losange d'avertissement, puis <strong>Convertir en nombre</strong>.</li>
<li>Utiliser <strong>Données &gt; Convertir</strong>, puis Terminer directement : Excel réinterprète le contenu.</li>
<li>Utiliser la formule =CNUM(A2), ou l'astuce =A2*1, puis coller les valeurs.</li>
<li>Pour des montants au format anglo-saxon (« 1,250.00 »), utiliser =VALEURNOMBRE(A2; "."; ",") qui précise le séparateur décimal et celui des milliers.</li>
</ul>
<p>Inversement, un code postal ou un numéro SIRET ne doit pas être un nombre : on le saisit en texte (format Texte, ou apostrophe initiale) pour conserver les zéros de tête. Pour reconstituer un code postal à cinq chiffres à partir d'un nombre : =TEXTE(A2; "00000") → 8000 devient « 08000 ».</p>

<h3>Assembler des textes</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Méthode</th><th>Syntaxe</th><th>Exemple</th><th>Résultat</th></tr>
<tr><td>Esperluette</td><td>=texte1 &amp; texte2</td><td>=B2 &amp; " – " &amp; C2</td><td>CL0412 – Cabinet Morvan Associés</td></tr>
<tr><td>CONCAT</td><td>=CONCAT(texte1; [texte2]; …)</td><td>=CONCAT(B2; " – "; C2)</td><td>Idem ; accepte aussi des plages entières</td></tr>
<tr><td>JOINDRE.TEXTE</td><td>=JOINDRE.TEXTE(délimiteur; ignorer_vide; texte1; …)</td><td>=JOINDRE.TEXTE(", "; VRAI; E2:E6)</td><td>Nadia, Lucas, Émilie, Romain</td></tr>
</table>
<p>CONCAT remplace l'ancienne fonction CONCATENER (toujours reconnue pour compatibilité). CONCAT et JOINDRE.TEXTE existent depuis Excel 2019 ; sous Excel 2016 sans abonnement, on utilise l'esperluette.</p>
<p>JOINDRE.TEXTE est particulièrement utile combinée avec FILTRE (chapitre 4) : la liste des clients en litige d'un commercial, séparés par des virgules, tient dans une seule cellule :</p>
<p><code>=JOINDRE.TEXTE(", "; VRAI; UNIQUE(FILTRE(Ventes[Client]; (Ventes[Commercial]="Lucas") * (Ventes[Statut]="Litige"); "aucun")))</code></p>

<h3>La fonction TEXTE : formater un nombre ou une date dans une phrase</h3>
<p>Quand on assemble un texte et un nombre, Excel perd la mise en forme : ="CA de mars : " &amp; B5 affiche « CA de mars : 97318,4 ». La fonction <strong>TEXTE(valeur; format_texte)</strong> applique un format, avec les codes de format <strong>français</strong> :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Formule</th><th>Résultat</th></tr>
<tr><td>=TEXTE(97318,4; "# ##0,00 €")</td><td>97 318,40 €</td></tr>
<tr><td>=TEXTE(0,1234; "0,0 %")</td><td>12,3 %</td></tr>
<tr><td>=TEXTE(DATE(2026;3;12); "jj/mm/aaaa")</td><td>12/03/2026</td></tr>
<tr><td>=TEXTE(DATE(2026;3;12); "jjjj jj mmmm aaaa")</td><td>jeudi 12 mars 2026</td></tr>
<tr><td>=TEXTE(DATE(2026;3;12); "mmm-aa")</td><td>mars-26</td></tr>
<tr><td>=TEXTE(8000; "00000")</td><td>08000</td></tr>
</table>
<p>Exemple de titre dynamique pour le tableau de bord : <code>="Chiffre d'affaires de " &amp; TEXTE(E1; "mmmm aaaa") &amp; " : " &amp; TEXTE(B5; "# ##0 €")</code> → « Chiffre d'affaires de mars 2026 : 97 318 € ».</p>
<blockquote><strong>Attention.</strong> Les codes de format dépendent de la langue d'Excel : « aaaa » et « jj » en français, « yyyy » et « dd » en anglais. Un classeur partagé avec un collègue utilisant Excel en anglais peut afficher des résultats incorrects pour TEXTE. Pour un classeur international, préférez une mise en forme de cellule (Ctrl+1) plutôt que TEXTE. Par ailleurs, TEXTE renvoie du texte : le résultat n'est plus utilisable dans un calcul.</blockquote>

<h3>Le Remplissage instantané (Ctrl+E)</h3>
<p>Pour des transformations ponctuelles, Excel sait deviner un motif à partir d'un ou deux exemples. Dans une colonne vide à côté des références, tapez « PAP » en face de « PAP-A4-80-500 », puis « ECR » en face de « ECR-STY-BL-50 », puis appuyez sur <strong>Ctrl+E</strong> (ou <strong>Données &gt; Remplissage instantané</strong>). Excel complète toute la colonne.</p>
<p>Limites : le résultat est une <strong>valeur figée</strong>, non une formule. Si les données sources changent, rien n'est mis à jour. Vérifiez toujours quelques lignes atypiques, car Excel peut deviner un motif différent de celui que vous aviez en tête. Pour un traitement qui se répète chaque mois, préférez une formule ou Power Query.</p>

<h3>Exemple complet : normaliser le fichier clients</h3>
<p>Le fichier clients de Distrilux contient, en colonne B, des raisons sociales saisies de manière hétérogène. Karine crée une colonne de travail :</p>
<p><code>=NOMPROPRE(SUPPRESPACE(SUBSTITUE(B2; CAR(160); " ")))</code></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Saisie d'origine</th><th>Après nettoyage</th><th>Commentaire</th></tr>
<tr><td>␣CABINET MORVAN ASSOCIES␣␣</td><td>Cabinet Morvan Associes</td><td>Les accents absents à l'origine ne sont pas restitués</td></tr>
<tr><td>mairie de  bezons</td><td>Mairie De Bezons</td><td>NOMPROPRE met une capitale à « De » : correction manuelle ou SUBSTITUE(…; " De "; " de ")</td></tr>
<tr><td>Ecole Jules-Ferry</td><td>Ecole Jules-Ferry</td><td>Inchangé</td></tr>
<tr><td>SARL l'atelier bleu</td><td>Sarl L'Atelier Bleu</td><td>NOMPROPRE considère l'apostrophe comme un séparateur de mots</td></tr>
</table>
<p>Une fois la colonne vérifiée, elle copie la colonne et la colle en valeurs (<strong>Accueil &gt; Coller &gt; Coller des valeurs</strong>, ou Ctrl+Maj+V dans les versions récentes de Microsoft 365) à la place de la colonne d'origine, puis supprime la colonne de travail.</p>

<blockquote><strong>À retenir.</strong> GAUCHE, DROITE et STXT extraient ; TROUVE (sensible à la casse) et CHERCHE (insensible) localisent ; SUPPRESPACE, EPURAGE, SUBSTITUE et CNUM nettoient ; l'esperluette, CONCAT et JOINDRE.TEXTE assemblent ; TEXTE met en forme un nombre ou une date dans une phrase, avec les codes français (jj, mm, aaaa). Le Remplissage instantané dépanne pour un besoin ponctuel ; pour un traitement récurrent, préférez une formule ou Power Query.</blockquote>
`,
      },
      {
        title: "3.3 – Les fonctions de dates : échéances, anciennetés et jours ouvrés",
        content: `
<h3>Objectifs pédagogiques de la section</h3>
<ul>
<li>Comprendre comment Excel stocke une date (un numéro de série) et en tirer parti dans les calculs.</li>
<li>Utiliser AUJOURDHUI, DATE, ANNEE, MOIS, JOUR et JOURSEM pour construire ou décomposer une date.</li>
<li>Calculer une ancienneté ou un retard avec DATEDIF, des délais en jours ouvrés avec NB.JOURS.OUVRES et SERIE.JOUR.OUVRE, des échéances avec FIN.MOIS et MOIS.DECALER.</li>
</ul>

<h3>Une date est un nombre</h3>
<p>Pour Excel, une date est un nombre entier : le nombre de jours écoulés depuis le 1<sup>er</sup> janvier 1900 (qui vaut 1). Le 14 septembre 2026 vaut ainsi 46279. Une heure est une fraction de jour : 12:00 vaut 0,5. Conséquences pratiques : on peut soustraire deux dates pour obtenir un nombre de jours, ajouter 30 à une date pour obtenir une date 30 jours plus tard, et trier ou filtrer des dates comme des nombres. Si une cellule affiche 46279 au lieu d'une date, il suffit de lui appliquer un format Date (Ctrl+1 &gt; Nombre &gt; Date). À l'inverse, une « date » alignée à gauche est souvent un texte : elle ne participera à aucun calcul et doit être convertie (Données &gt; Convertir, ou Power Query).</p>

<h3>Les fonctions de base</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Syntaxe</th><th>Exemple</th><th>Résultat</th></tr>
<tr><td>AUJOURDHUI</td><td>=AUJOURDHUI()</td><td>Date du jour, recalculée à chaque ouverture</td><td>14/09/2026</td></tr>
<tr><td>MAINTENANT</td><td>=MAINTENANT()</td><td>Date et heure</td><td>14/09/2026 09:12</td></tr>
<tr><td>DATE</td><td>=DATE(année; mois; jour)</td><td>=DATE(2026; 9; 14)</td><td>14/09/2026</td></tr>
<tr><td>ANNEE, MOIS, JOUR</td><td>=ANNEE(date)</td><td>=MOIS("12/03/2026"*1)</td><td>3</td></tr>
<tr><td>JOURSEM</td><td>=JOURSEM(date; [type_retour])</td><td>=JOURSEM(DATE(2026;9;14); 2)</td><td>1 (lundi)</td></tr>
<tr><td>NO.SEMAINE.ISO</td><td>=NO.SEMAINE.ISO(date)</td><td>=NO.SEMAINE.ISO(DATE(2026;9;14))</td><td>38</td></tr>
</table>
<p>Pour JOURSEM, utilisez toujours le type de retour <strong>2</strong> en France : lundi = 1 … dimanche = 7. Sans ce paramètre, Excel applique la convention américaine (dimanche = 1). Le raccourci <strong>Ctrl+;</strong> insère la date du jour sous forme de valeur figée, contrairement à AUJOURDHUI(), qui change chaque jour.</p>
<p>La fonction DATE est très tolérante : =DATE(2026; 13; 1) renvoie le 01/01/2027 et =DATE(2026; 3; 0) le dernier jour de février 2026. Elle permet aussi de reconstituer une date à partir d'un texte d'export du type « 20260312 » : =DATE(GAUCHE(A2;4); STXT(A2;5;2); DROITE(A2;2)).</p>

<h3>Échéances : FIN.MOIS et MOIS.DECALER</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Syntaxe</th><th>Exemple (date de facture 12/03/2026 en B2)</th><th>Résultat</th></tr>
<tr><td>FIN.MOIS</td><td>=FIN.MOIS(date_départ; mois)</td><td>=FIN.MOIS(B2; 0)</td><td>31/03/2026</td></tr>
<tr><td>FIN.MOIS</td><td>idem</td><td>=FIN.MOIS(B2; 1)</td><td>30/04/2026</td></tr>
<tr><td>MOIS.DECALER</td><td>=MOIS.DECALER(date_départ; mois)</td><td>=MOIS.DECALER(B2; 2)</td><td>12/05/2026</td></tr>
<tr><td>Premier jour du mois</td><td>=FIN.MOIS(date; -1) + 1</td><td>=FIN.MOIS(B2; -1) + 1</td><td>01/03/2026</td></tr>
</table>
<p>Les conditions de paiement de Distrilux sont de 45 jours fin de mois pour les entreprises et de 30 jours date de facture pour les collectivités. Dans la colonne Échéance du fichier des factures :</p>
<ul>
<li>45 jours fin de mois (méthode usuelle : on ajoute 45 jours, puis on va à la fin du mois) : <code>=FIN.MOIS(B2 + 45; 0)</code> → pour une facture du 12/03/2026 : 30/04/2026.</li>
<li>30 jours date de facture : <code>=B2 + 30</code> → 11/04/2026.</li>
<li>Selon le type de client en colonne D : <code>=SI(D2="Collectivité"; B2 + 30; FIN.MOIS(B2 + 45; 0))</code>.</li>
</ul>
<p>Le mode de calcul exact des délais de paiement « 45 jours fin de mois » fait l'objet de deux pratiques admises ; il doit correspondre à ce qui est écrit dans les conditions générales de vente de l'entreprise. Excel calcule, mais c'est l'entreprise qui définit la règle.</p>

<h3>Calculer un retard ou une ancienneté</h3>
<p>Le retard de paiement d'une facture non réglée, en jours, s'obtient par simple soustraction : <code>=AUJOURDHUI() - E2</code>, où E2 contient l'échéance. On le neutralise lorsque la facture est payée ou pas encore échue : <code>=SI(ET(F2&lt;&gt;"Payée"; AUJOURDHUI() &gt; E2); AUJOURDHUI() - E2; 0)</code>. Pensez à appliquer le format Standard au résultat : Excel affiche parfois une date (par exemple 15/01/1900) au lieu d'un nombre de jours.</p>
<h4>DATEDIF</h4>
<p>DATEDIF calcule l'écart entre deux dates en années, mois ou jours complets. C'est une fonction « cachée » : elle fonctionne dans toutes les versions mais n'apparaît ni dans l'assistant de fonctions ni dans l'infobulle de saisie. Il faut donc connaître sa syntaxe :</p>
<p><code>=DATEDIF(date_début; date_fin; unité)</code></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Unité</th><th>Renvoie</th><th>Exemple : du 03/02/2019 au 14/09/2026</th></tr>
<tr><td>"y"</td><td>Années complètes</td><td>7</td></tr>
<tr><td>"m"</td><td>Mois complets</td><td>91</td></tr>
<tr><td>"d"</td><td>Jours</td><td>2780</td></tr>
<tr><td>"ym"</td><td>Mois restants après les années complètes</td><td>7</td></tr>
<tr><td>"md"</td><td>Jours restants après les mois complets</td><td>11</td></tr>
</table>
<p>Ancienneté d'un client depuis sa première commande : <code>=DATEDIF(C2; AUJOURDHUI(); "y") &amp; " an(s) et " &amp; DATEDIF(C2; AUJOURDHUI(); "ym") &amp; " mois"</code> → « 7 an(s) et 7 mois ». La date de début doit être antérieure à la date de fin, sinon DATEDIF renvoie #NOMBRE!. Microsoft déconseille l'unité "md", qui peut donner des résultats incohérents en fin de mois.</p>

<h3>Les jours ouvrés : NB.JOURS.OUVRES et SERIE.JOUR.OUVRE</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Syntaxe</th><th>Rôle</th></tr>
<tr><td>NB.JOURS.OUVRES</td><td>=NB.JOURS.OUVRES(date_départ; date_fin; [jours_fériés])</td><td>Nombre de jours du lundi au vendredi entre deux dates, bornes incluses, jours fériés exclus</td></tr>
<tr><td>SERIE.JOUR.OUVRE</td><td>=SERIE.JOUR.OUVRE(date_départ; nb_jours; [jours_fériés])</td><td>Date obtenue en ajoutant un nombre de jours ouvrés</td></tr>
<tr><td>NB.JOURS.OUVRES.INTL</td><td>=NB.JOURS.OUVRES.INTL(date_départ; date_fin; [week-end]; [jours_fériés])</td><td>Idem avec un week-end paramétrable (par exemple 11 = dimanche seul)</td></tr>
<tr><td>SERIE.JOUR.OUVRE.INTL</td><td>=SERIE.JOUR.OUVRE.INTL(date_départ; nb_jours; [week-end]; [jours_fériés])</td><td>Idem pour une date d'arrivée</td></tr>
</table>
<p>Distrilux s'engage à livrer en 2 jours ouvrés. Karine a créé une feuille Paramètres contenant la liste des jours fériés 2026 dans une plage nommée <strong>Feries</strong> (1<sup>er</sup> janvier, lundi de Pâques 6 avril, 1<sup>er</sup> mai, 8 mai, jeudi de l'Ascension 14 mai, lundi de Pentecôte 25 mai, 14 juillet, 15 août, 1<sup>er</sup> novembre, 11 novembre, 25 décembre).</p>
<ul>
<li>Date de livraison promise pour une commande passée le jeudi 7 mai 2026 : <code>=SERIE.JOUR.OUVRE(B2; 2; Feries)</code> → mardi 12 mai 2026 (le vendredi 8 mai est férié : les deux jours ouvrés sont le lundi 11 et le mardi 12).</li>
<li>Délai réel de livraison en jours ouvrés, de la commande (B2) à la livraison (C2), sans compter le jour de commande : <code>=NB.JOURS.OUVRES(B2; C2; Feries) - 1</code>.</li>
<li>Nombre de jours ouvrés de septembre 2026 : <code>=NB.JOURS.OUVRES(DATE(2026;9;1); FIN.MOIS(DATE(2026;9;1);0); Feries)</code> → 22.</li>
</ul>
<blockquote><strong>Piège fréquent.</strong> NB.JOURS.OUVRES compte les deux bornes : du lundi au lundi suivant, le résultat est 6 et non 5. Selon la question (« combien de jours de délai ? » ou « combien de jours travaillés dans la période ? »), il faut ou non retirer 1. Écrivez la règle retenue dans une note à côté du tableau.</blockquote>

<blockquote><strong>À retenir.</strong> Une date est un nombre : on peut l'additionner, la soustraire, la comparer. AUJOURDHUI est dynamique, Ctrl+; est figé. FIN.MOIS et MOIS.DECALER calculent des échéances, DATEDIF des anciennetés (fonction cachée, unités "y", "m", "d", "ym"), NB.JOURS.OUVRES et SERIE.JOUR.OUVRE des délais en jours ouvrés avec une liste de jours fériés nommée. JOURSEM s'utilise avec le type 2 en France.</blockquote>
`,
      },
      {
        title: "3.4 – Gérer les erreurs : SIERREUR, SI.NON.DISP et les fonctions EST",
        content: `
<h3>Objectifs pédagogiques de la section</h3>
<ul>
<li>Identifier la cause d'une valeur d'erreur Excel à partir de son code.</li>
<li>Neutraliser une erreur attendue avec SIERREUR ou SI.NON.DISP, sans masquer les erreurs anormales.</li>
<li>Tester une situation avec ESTERREUR, ESTNA, ESTVIDE, ESTNUM, ESTTEXTE.</li>
</ul>

<h3>Les codes d'erreur et leur signification</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Code</th><th>Signification</th><th>Cause typique chez Distrilux</th></tr>
<tr><td>#N/A</td><td>Valeur non disponible</td><td>RECHERCHEX ne trouve pas la référence article (référence nouvelle, espace parasite, texte au lieu de nombre)</td></tr>
<tr><td>#DIV/0!</td><td>Division par zéro</td><td>Taux de marge sur une ligne à chiffre d'affaires nul ; MOYENNE.SI.ENS sans ligne correspondante</td></tr>
<tr><td>#VALEUR!</td><td>Type de donnée incorrect</td><td>Multiplier un texte (« 40 u. ») par un prix ; plages de tailles différentes dans SOMME.SI.ENS ; TROUVE qui ne trouve pas</td></tr>
<tr><td>#REF!</td><td>Référence invalide</td><td>Colonne ou feuille supprimée alors qu'une formule y faisait référence</td></tr>
<tr><td>#NOM?</td><td>Nom inconnu</td><td>Fonction mal orthographiée (SOMME.SI.ENSS), nom défini inexistant, texte sans guillemets, fonction 365 ouverte dans une version ancienne</td></tr>
<tr><td>#NOMBRE!</td><td>Nombre impossible</td><td>DATEDIF avec date de début postérieure à la date de fin</td></tr>
<tr><td>#NUL!</td><td>Intersection vide</td><td>Espace au lieu de « ; » entre deux plages</td></tr>
<tr><td>#PROPAGATION!</td><td>Le résultat d'une formule matricielle dynamique ne peut pas s'étendre</td><td>Cellule non vide sur le chemin du résultat de FILTRE ou UNIQUE (chapitre 4)</td></tr>
<tr><td>#CALC!</td><td>Calcul impossible sur un tableau</td><td>FILTRE sans résultat et sans troisième argument</td></tr>
<tr><td>##########</td><td>Ce n'est pas une erreur</td><td>Colonne trop étroite, ou date négative</td></tr>
</table>

<h3>SIERREUR et SI.NON.DISP</h3>
<p><code>=SIERREUR(valeur; valeur_si_erreur)</code> renvoie le résultat de la formule s'il est correct et la valeur de remplacement en cas d'erreur, quelle qu'elle soit. <code>=SI.NON.DISP(valeur; valeur_si_na)</code> (depuis Excel 2013) ne remplace que l'erreur #N/A et laisse apparaître toutes les autres.</p>
<ul>
<li>Taux de marge protégé : <code>=SIERREUR(G2/F2; "")</code> affiche une cellule vide si F2 vaut 0.</li>
<li>Recherche du libellé article avec message explicite : <code>=SI.NON.DISP(RECHERCHEX(H2; Articles[Ref]; Articles[Libellé]); "Référence inconnue")</code>.</li>
<li>Avec RECHERCHEX, on peut aussi utiliser son quatrième argument [si_non_trouvé] : <code>=RECHERCHEX(H2; Articles[Ref]; Articles[Libellé]; "Référence inconnue")</code>. C'est la solution la plus lisible sous Microsoft 365 et Excel 2021.</li>
</ul>
<blockquote><strong>Le danger de SIERREUR.</strong> SIERREUR masque <em>toutes</em> les erreurs, y compris celles qui révèlent un vrai problème : une colonne supprimée (#REF!), une fonction mal écrite (#NOM?), une donnée mal typée (#VALEUR!). Un tableau de bord rempli de zéros « propres » peut cacher des formules cassées. Règle pratique : utilisez SI.NON.DISP ou l'argument si_non_trouvé pour les recherches, et réservez SIERREUR aux erreurs que vous avez anticipées (une division par zéro, par exemple). Ne l'ajoutez qu'une fois la formule testée et validée.</blockquote>
<p>Autre bonne pratique : remplacer l'erreur par une valeur qui reste visible et compréhensible (« Référence inconnue », « à vérifier ») plutôt que par 0, qui fausserait les totaux et les moyennes sans que personne ne s'en aperçoive.</p>

<h3>Les fonctions de test EST</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Renvoie VRAI si…</th><th>Usage</th></tr>
<tr><td>ESTERREUR(valeur)</td><td>la valeur est une erreur, quelle qu'elle soit</td><td>Compter les erreurs : =SOMMEPROD(--ESTERREUR(K2:K2401))</td></tr>
<tr><td>ESTNA(valeur)</td><td>la valeur est #N/A</td><td>Repérer les références introuvables</td></tr>
<tr><td>ESTVIDE(valeur)</td><td>la cellule est vide</td><td>Contrôle de saisie : =SI(ESTVIDE(C2); "Date manquante"; "")</td></tr>
<tr><td>ESTNUM(valeur)</td><td>la valeur est un nombre</td><td>Détecter les nombres stockés en texte : =NB(K2:K2401) comparé à =NBVAL(K2:K2401)</td></tr>
<tr><td>ESTTEXTE(valeur)</td><td>la valeur est du texte</td><td>Idem</td></tr>
</table>
<p>Le double signe moins « -- » convertit VRAI/FAUX en 1/0, ce qui permet de les additionner. Une ligne de contrôle placée en haut de chaque feuille de calcul (« Nombre d'erreurs : 0 ») est un excellent garde-fou, que nous réutiliserons dans le tableau de bord du chapitre 6.</p>

<blockquote><strong>À retenir.</strong> Lisez le code d'erreur avant de le masquer : il indique la cause. SI.NON.DISP (ou l'argument si_non_trouvé de RECHERCHEX) pour les recherches, SIERREUR pour une erreur anticipée, jamais pour cacher une formule défaillante ; préférez un message explicite à un zéro, et ajoutez une cellule de contrôle qui compte les erreurs.</blockquote>
`,
      },
      {
        title: "3.5 – Auditer et comprendre une formule complexe",
        content: `
<h3>Objectifs pédagogiques de la section</h3>
<ul>
<li>Utiliser les outils du groupe <strong>Formules &gt; Audit de formules</strong> pour comprendre un classeur hérité.</li>
<li>Décomposer une formule imbriquée avec « Évaluer la formule » et la touche F9.</li>
<li>Rendre une formule lisible : sauts de ligne, noms définis, fonction LET.</li>
</ul>

<h3>Les outils de l'onglet Formules</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Commande</th><th>Chemin</th><th>Utilité</th></tr>
<tr><td>Repérer les antécédents</td><td>Formules &gt; Repérer les antécédents</td><td>Flèches bleues vers les cellules utilisées par la formule sélectionnée ; une icône de feuille signale un antécédent situé sur une autre feuille</td></tr>
<tr><td>Repérer les dépendants</td><td>Formules &gt; Repérer les dépendants</td><td>Flèches vers les cellules qui utilisent la cellule sélectionnée : à vérifier <em>avant</em> de supprimer ou modifier une cellule</td></tr>
<tr><td>Supprimer les flèches</td><td>Formules &gt; Supprimer les flèches</td><td>Efface les flèches d'audit</td></tr>
<tr><td>Afficher les formules</td><td>Formules &gt; Afficher les formules</td><td>Affiche les formules à la place des résultats dans toute la feuille</td></tr>
<tr><td>Vérification des erreurs</td><td>Formules &gt; Vérification des erreurs</td><td>Parcourt les cellules signalées (triangle vert) une à une</td></tr>
<tr><td>Évaluer la formule</td><td>Formules &gt; Évaluer la formule</td><td>Calcule la formule étape par étape, en soulignant la partie évaluée</td></tr>
<tr><td>Fenêtre Espion</td><td>Formules &gt; Fenêtre Espion</td><td>Surveille la valeur de cellules clés situées sur d'autres feuilles pendant qu'on modifie les données</td></tr>
<tr><td>Gestionnaire de noms</td><td>Formules &gt; Gestionnaire de noms (Ctrl+F3)</td><td>Liste, modifie et supprime les noms définis ; repère les noms en erreur #REF!</td></tr>
</table>
<p>Raccourcis utiles : <strong>Ctrl+[</strong> sélectionne les antécédents directs de la cellule active, <strong>F2</strong> passe en mode édition et colore chaque référence de la formule avec le cadre correspondant dans la feuille, <strong>F5 &gt; Cellules</strong> (Atteindre &gt; Cellules) permet de sélectionner d'un coup toutes les cellules contenant des formules, des constantes ou des erreurs.</p>

<h3>Décomposer une formule avec Évaluer la formule et F9</h3>
<p>Karine hérite d'une formule écrite par son prédécesseur dans la feuille Primes :</p>
<p><code>=SI(SOMME.SI.ENS(Ventes[Montant_HT];Ventes[Commercial];A5;Ventes[Statut];"Payée")&gt;Objectifs!C5;(SOMME.SI.ENS(Ventes[Montant_HT];Ventes[Commercial];A5;Ventes[Statut];"Payée")-Objectifs!C5)*3%;0)</code></p>
<p>Elle sélectionne la cellule, puis <strong>Formules &gt; Évaluer la formule</strong>. À chaque clic sur <strong>Évaluer</strong>, Excel remplace la partie soulignée par son résultat : le premier SOMME.SI.ENS devient 168 240,50, Objectifs!C5 devient 150 000, la comparaison devient VRAI, puis le calcul de la prime donne 547,22. Le bouton <strong>Pas à pas détaillé</strong> entre dans une référence pour montrer sa propre formule.</p>
<p>Autre technique : en mode édition (F2), sélectionner à la souris une partie de la formule, par exemple Objectifs!C5, puis appuyer sur <strong>F9</strong> affiche sa valeur. Appuyez ensuite impérativement sur <strong>Échap</strong> : si vous validez par Entrée, la partie évaluée est remplacée définitivement par sa valeur et la formule perd son lien avec la cellule.</p>

<h3>Rendre une formule lisible</h3>
<ul>
<li><strong>Sauts de ligne dans la barre de formule</strong> : Alt+Entrée pendant la saisie, puis élargir la barre de formule (Ctrl+Maj+U). Les sauts de ligne n'ont aucun effet sur le calcul.</li>
<li><strong>Noms définis</strong> (vus au chapitre 1) : Objectifs!C5 devient Objectif_Nadia, le taux de 3 % devient Taux_Prime (Formules &gt; Définir un nom). Si le taux change, une seule cellule est à modifier.</li>
<li><strong>La fonction LET</strong> (Microsoft 365 et Excel 2021) attribue un nom à un calcul intermédiaire à l'intérieur de la formule : <code>=LET(nom1; valeur1; [nom2; valeur2]; …; calcul)</code>. Le calcul n'est effectué qu'une fois, ce qui accélère aussi le classeur.</li>
</ul>
<p>La formule de prime réécrite :</p>
<p><code>=LET(ca; SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Commercial]; A5; Ventes[Statut]; "Payée"); objectif; Objectifs!C5; SI(ca &gt; objectif; (ca - objectif) * Taux_Prime; 0))</code></p>
<p>Le SOMME.SI.ENS n'est plus écrit deux fois, et la logique se lit presque comme une phrase : « si le chiffre d'affaires dépasse l'objectif, prime = dépassement × taux ». Sous Excel 2016-2019, sans LET, on obtient la même lisibilité avec une colonne intermédiaire « CA payé ».</p>

<h3>Check-list d'audit d'un classeur hérité</h3>
<ol>
<li>Afficher les formules (Formules &gt; Afficher les formules) et repérer les valeurs saisies en dur au milieu de colonnes de formules.</li>
<li>Rechercher les erreurs : Atteindre &gt; Cellules &gt; Formules, en ne cochant que « Erreurs ».</li>
<li>Ouvrir le Gestionnaire de noms et supprimer les noms en #REF! ou inutilisés.</li>
<li>Vérifier les liaisons externes : <strong>Données &gt; Modifier les liens</strong> (ou « Liens du classeur » dans Microsoft 365).</li>
<li>Évaluer pas à pas les deux ou trois formules qui alimentent les résultats clés.</li>
<li>Placer les cellules clés dans la Fenêtre Espion et modifier une donnée test pour vérifier que les résultats réagissent comme prévu.</li>
</ol>

<blockquote><strong>À retenir.</strong> Avant de modifier un classeur hérité, auditez-le : antécédents et dépendants, affichage des formules, vérification des erreurs, Gestionnaire de noms, liaisons externes. Évaluer la formule et F9 (suivi d'Échap) décomposent une formule imbriquée ; les sauts de ligne, les noms définis et LET la rendent lisible pour vous et pour vos collègues.</blockquote>
`,
      },
      {
        title: "3.6 – Quiz de fin de chapitre",
        content: `
<p>Pour chaque question, une seule réponse est correcte. Le corrigé figure après chaque question.</p>

<h4>Question 1 – Quelle formule calcule le chiffre d'affaires HT de Nadia sur la catégorie Papeterie ?</h4>
<ol type="A">
<li>=SOMME.SI.ENS(Ventes[Commercial]; "Nadia"; Ventes[Catégorie]; "Papeterie"; Ventes[Montant_HT])</li>
<li>=SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Commercial]; "Nadia"; Ventes[Catégorie]; "Papeterie")</li>
<li>=SOMME.SI(Ventes[Montant_HT]; "Nadia"; "Papeterie")</li>
<li>=NB.SI.ENS(Ventes[Montant_HT]; Ventes[Commercial]; "Nadia"; Ventes[Catégorie]; "Papeterie")</li>
</ol>
<p><strong>Réponse : B.</strong> Dans SOMME.SI.ENS, la plage à additionner vient en premier, suivie des couples plage de critères ; critère. NB.SI.ENS compte des lignes et n'a pas de plage de somme.</p>

<h4>Question 2 – La cellule B2 contient le seuil 500. Quel critère compte les lignes dont le montant est supérieur ou égal à ce seuil ?</h4>
<ol type="A">
<li>"&gt;=B2"</li>
<li>&gt;=B2</li>
<li>"&gt;="&amp;B2</li>
<li>"B2&gt;="</li>
</ol>
<p><strong>Réponse : C.</strong> L'opérateur est écrit entre guillemets et concaténé avec la cellule par « &amp; ». Avec "&gt;=B2", Excel compare au texte « B2 ».</p>

<h4>Question 3 – Une formule SOMME.SI.ENS renvoie #VALEUR!. Quelle est la cause la plus probable ?</h4>
<ol type="A">
<li>Un critère est écrit en minuscules</li>
<li>Les plages n'ont pas toutes le même nombre de lignes</li>
<li>Aucune ligne ne correspond aux critères</li>
<li>La plage de somme contient des cellules vides</li>
</ol>
<p><strong>Réponse : B.</strong> Les critères ne sont pas sensibles à la casse, une absence de correspondance donne 0 et les cellules vides sont ignorées. Des plages de tailles différentes provoquent #VALEUR! ; les colonnes d'un tableau structuré évitent ce problème.</p>

<h4>Question 4 – La cellule A2 contient « CL0412/NORM ». Quelle formule renvoie « CL0412 » quelle que soit la longueur du code ?</h4>
<ol type="A">
<li>=GAUCHE(A2; 6)</li>
<li>=GAUCHE(A2; TROUVE("/"; A2) - 1)</li>
<li>=STXT(A2; TROUVE("/"; A2); 6)</li>
<li>=DROITE(A2; TROUVE("/"; A2))</li>
</ol>
<p><strong>Réponse : B.</strong> TROUVE renvoie la position de la barre oblique (7) ; on prend les caractères situés avant, soit 6. La réponse A ne fonctionne que si le code a toujours six caractères.</p>

<h4>Question 5 – Une recherche échoue sur une raison sociale qui semble identique dans les deux tableaux. SUPPRESPACE ne règle rien. Que tester en priorité ?</h4>
<ol type="A">
<li>La présence d'un espace insécable (CAR(160)), à remplacer avec SUBSTITUE avant SUPPRESPACE</li>
<li>La police de caractères des deux cellules</li>
<li>La largeur de la colonne</li>
<li>Le format de cellule Standard</li>
</ol>
<p><strong>Réponse : A.</strong> SUPPRESPACE ne supprime pas l'espace insécable des données copiées depuis le web ou certains logiciels. NBCAR permet de détecter le caractère en trop.</p>

<h4>Question 6 – Quel résultat donne =TEXTE(DATE(2026;9;14); "jjjj jj mmmm aaaa") dans un Excel en français ?</h4>
<ol type="A">
<li>14/09/2026</li>
<li>lundi 14 septembre 2026</li>
<li>2026-09-14</li>
<li>#VALEUR!</li>
</ol>
<p><strong>Réponse : B.</strong> « jjjj » donne le nom du jour, « mmmm » le nom du mois en toutes lettres, « aaaa » l'année sur quatre chiffres. Le résultat est un texte.</p>

<h4>Question 7 – Une facture est datée du 12/03/2026 en B2. Quelle formule donne l'échéance « 45 jours fin de mois » selon la méthode retenue par Distrilux (ajouter 45 jours puis aller en fin de mois) ?</h4>
<ol type="A">
<li>=B2 + 45</li>
<li>=FIN.MOIS(B2; 0) + 45</li>
<li>=FIN.MOIS(B2 + 45; 0)</li>
<li>=MOIS.DECALER(B2; 45)</li>
</ol>
<p><strong>Réponse : C.</strong> On ajoute 45 jours (26/04/2026) puis FIN.MOIS(…; 0) renvoie le dernier jour de ce mois : 30/04/2026. La réponse B correspond à l'autre pratique (fin de mois puis 45 jours) ; la réponse D décalerait de 45 mois.</p>

<h4>Question 8 – Pourquoi DATEDIF n'apparaît-il pas dans la liste des fonctions proposées pendant la saisie ?</h4>
<ol type="A">
<li>Parce qu'il n'existe que dans Microsoft 365</li>
<li>Parce que c'est une fonction conservée pour compatibilité, non documentée dans l'assistant, mais utilisable dans toutes les versions</li>
<li>Parce qu'il faut activer un complément</li>
<li>Parce qu'il a été remplacé par NB.JOURS.OUVRES</li>
</ol>
<p><strong>Réponse : B.</strong> DATEDIF fonctionne mais doit être saisi « de mémoire » : =DATEDIF(date_début; date_fin; "y").</p>

<h4>Question 9 – Pour afficher « Référence inconnue » quand RECHERCHEX ne trouve pas une référence, tout en laissant visibles les autres erreurs, que choisissez-vous ?</h4>
<ol type="A">
<li>=SIERREUR(RECHERCHEX(…); 0)</li>
<li>L'argument si_non_trouvé de RECHERCHEX, ou SI.NON.DISP</li>
<li>=ESTERREUR(RECHERCHEX(…))</li>
<li>Une mise en forme conditionnelle qui écrit le texte en blanc</li>
</ol>
<p><strong>Réponse : B.</strong> Ces deux solutions ne traitent que l'absence de résultat (#N/A). SIERREUR masquerait aussi un #REF! ou un #NOM? révélant une formule cassée, et un 0 fausserait les totaux.</p>

<h4>Question 10 – Vous sélectionnez une partie d'une formule en mode édition et appuyez sur F9. Que devez-vous faire ensuite pour ne pas abîmer la formule ?</h4>
<ol type="A">
<li>Appuyer sur Entrée</li>
<li>Appuyer sur Échap</li>
<li>Appuyer sur F4</li>
<li>Enregistrer le classeur</li>
</ol>
<p><strong>Réponse : B.</strong> F9 remplace la partie sélectionnée par sa valeur ; valider par Entrée rendrait ce remplacement définitif. Échap annule la modification.</p>
`,
      },
      {
        title: "3.7 – Cas pratique corrigé : le suivi des encaissements de Distrilux",
        content: `
<h3>Contexte (fictif)</h3>
<p>Marc, responsable commercial de Distrilux, veut chaque lundi un point sur les factures et les relances. Karine dispose du tableau structuré <strong>Factures</strong> (feuille Factures, une ligne par facture) et d'une feuille Paramètres. Les données sont fictives.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Colonne</th><th>Contenu</th><th>Exemple</th></tr>
<tr><td>N_Facture</td><td>Texte</td><td>FA-2026-01458</td></tr>
<tr><td>Date_Facture</td><td>Date</td><td>12/03/2026</td></tr>
<tr><td>Code_Client</td><td>Texte, parfois suivi d'un suffixe « /SECTEUR » issu de l'ancien logiciel</td><td>CL0412/NORM</td></tr>
<tr><td>Client</td><td>Raison sociale, saisie hétérogène</td><td>␣cabinet MORVAN associés</td></tr>
<tr><td>Type_Client</td><td>Entreprise ou Collectivité</td><td>Entreprise</td></tr>
<tr><td>Commercial</td><td>Prénom</td><td>Nadia</td></tr>
<tr><td>Montant_TTC</td><td>Nombre</td><td>2 088,00</td></tr>
<tr><td>Statut</td><td>Payée, En attente, Litige</td><td>En attente</td></tr>
</table>
<p>La feuille Paramètres contient la date d'analyse en B1 (nommée <strong>Date_Analyse</strong>, égale au lundi 14/09/2026 pour l'exercice), la liste des jours fériés nommée <strong>Feries</strong> et le délai de relance en B3 (nommé <strong>Delai_Relance</strong>, 10 jours).</p>

<h3>Consigne</h3>
<ol>
<li>Ajouter au tableau une colonne <strong>Code</strong> qui ne garde que le code client (sans le suffixe), et une colonne <strong>Client_Propre</strong> qui normalise la raison sociale.</li>
<li>Ajouter une colonne <strong>Échéance</strong> : 30 jours date de facture pour les collectivités, 45 jours fin de mois (ajouter 45 jours puis fin de mois) pour les entreprises.</li>
<li>Ajouter une colonne <strong>Retard_Jours</strong> : nombre de jours de retard à la date d'analyse pour les factures non payées et échues, 0 sinon.</li>
<li>Ajouter une colonne <strong>Date_Relance</strong> : la relance part 10 jours ouvrés après l'échéance, jours fériés exclus.</li>
<li>Dans une feuille Synthèse, calculer par commercial : le nombre de factures en retard, le montant total en retard, le retard moyen et le plus gros montant en retard.</li>
<li>Écrire un titre dynamique « Point encaissements au lundi 14 septembre 2026 – 37 factures en retard pour 48 615 € ».</li>
<li>Indiquer comment vous vérifiez que le classeur ne contient pas d'erreur masquée.</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Colonnes Code et Client_Propre</h4>
<p>Code : le suffixe n'est pas toujours présent ; une formule GAUCHE/TROUVE seule renverrait #VALEUR! sur les codes sans barre oblique. On combine avec SIERREUR, car l'erreur est ici anticipée et maîtrisée :</p>
<p><code>=SIERREUR(GAUCHE([@Code_Client]; TROUVE("/"; [@Code_Client]) - 1); [@Code_Client])</code></p>
<p>Sous Microsoft 365, alternative plus lisible : <code>=TEXTE.AVANT([@Code_Client]; "/"; ; ; ; [@Code_Client])</code>, dont le dernier argument (si_non_trouvé) renvoie le code entier en l'absence de barre oblique.</p>
<p>Client_Propre : <code>=NOMPROPRE(SUPPRESPACE(SUBSTITUE([@Client]; CAR(160); " ")))</code> → « Cabinet Morvan Associés ». Les colonnes calculées d'un tableau structuré se recopient automatiquement sur toutes les lignes.</p>

<h4>2. Colonne Échéance</h4>
<p><code>=SI([@Type_Client]="Collectivité"; [@Date_Facture] + 30; FIN.MOIS([@Date_Facture] + 45; 0))</code></p>
<p>Contrôle sur deux lignes : une facture entreprise du 12/03/2026 → 30/04/2026 ; une facture collectivité du 12/03/2026 → 11/04/2026. Appliquer le format Date courte à la colonne.</p>

<h4>3. Colonne Retard_Jours</h4>
<p><code>=SI(ET([@Statut]&lt;&gt;"Payée"; Date_Analyse &gt; [@Échéance]); Date_Analyse - [@Échéance]; 0)</code></p>
<p>On utilise Date_Analyse plutôt qu'AUJOURDHUI() : le point du lundi reste reproductible et l'on peut le recalculer pour une date passée. Appliquer le format Standard à la colonne (sinon Excel peut afficher une date).</p>

<h4>4. Colonne Date_Relance</h4>
<p><code>=SERIE.JOUR.OUVRE([@Échéance]; 10; Feries)</code></p>
<p>Pour une échéance au 30/04/2026 (jeudi), le décompte des 10 jours ouvrés saute trois jours fériés : le vendredi 1<sup>er</sup> mai, le vendredi 8 mai et le jeudi 14 mai (Ascension). Les jours retenus sont les 4, 5, 6, 7, 11, 12, 13, 15, 18 et 19 mai : la relance part le <strong>mardi 19 mai 2026</strong>, contre le jeudi 14 mai si l'on avait oublié la liste des jours fériés. Ce cas illustre l'intérêt d'une liste de jours fériés complète et à jour.</p>

<h4>5. Synthèse par commercial</h4>
<p>Les prénoms sont en A5:A8, les en-têtes en ligne 4. Formules de la ligne 5 (Nadia), recopiées vers le bas :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Formule</th></tr>
<tr><td>Nb factures en retard</td><td>=NB.SI.ENS(Factures[Commercial]; $A5; Factures[Retard_Jours]; "&gt;0")</td></tr>
<tr><td>Montant en retard</td><td>=SOMME.SI.ENS(Factures[Montant_TTC]; Factures[Commercial]; $A5; Factures[Retard_Jours]; "&gt;0")</td></tr>
<tr><td>Retard moyen (jours)</td><td>=SIERREUR(MOYENNE.SI.ENS(Factures[Retard_Jours]; Factures[Commercial]; $A5; Factures[Retard_Jours]; "&gt;0"); "–")</td></tr>
<tr><td>Plus gros montant en retard</td><td>=MAX.SI.ENS(Factures[Montant_TTC]; Factures[Commercial]; $A5; Factures[Retard_Jours]; "&gt;0")</td></tr>
</table>
<p>Résultats attendus sur le fichier d'exercice :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Commercial</th><th>Nb en retard</th><th>Montant en retard</th><th>Retard moyen</th><th>Plus gros montant</th></tr>
<tr><td>Nadia</td><td>8</td><td>9 842,40 €</td><td>21,4 j</td><td>3 120,00 €</td></tr>
<tr><td>Lucas</td><td>14</td><td>19 506,00 €</td><td>34,8 j</td><td>4 614,00 €</td></tr>
<tr><td>Émilie</td><td>6</td><td>7 015,20 €</td><td>12,7 j</td><td>2 286,00 €</td></tr>
<tr><td>Romain</td><td>9</td><td>12 251,40 €</td><td>27,1 j</td><td>3 978,00 €</td></tr>
<tr><td><strong>Total</strong></td><td><strong>37</strong></td><td><strong>48 615,00 €</strong></td><td></td><td></td></tr>
</table>
<p>SIERREUR est justifié sur la moyenne, car un commercial sans facture en retard provoquerait un #DIV/0! attendu. On affiche « – » plutôt que 0, qui laisserait croire à un retard moyen nul calculé.</p>

<h4>6. Titre dynamique</h4>
<p><code>="Point encaissements au " &amp; TEXTE(Date_Analyse; "jjjj j mmmm aaaa") &amp; " – " &amp; B9 &amp; " factures en retard pour " &amp; TEXTE(C9; "# ##0 €")</code></p>
<p>où B9 et C9 sont les totaux de la synthèse. Le code « j » (un seul j) affiche le jour sans zéro de tête.</p>

<h4>7. Contrôle des erreurs masquées</h4>
<ul>
<li>Cellule de contrôle en haut de la feuille Factures : <code>=SOMMEPROD(--ESTERREUR(Factures[Échéance])) + SOMMEPROD(--ESTERREUR(Factures[Retard_Jours]))</code>, qui doit valoir 0.</li>
<li>Vérification que le total des montants en retard de la synthèse est égal à <code>=SOMME.SI.ENS(Factures[Montant_TTC]; Factures[Retard_Jours]; "&gt;0")</code> : si un commercial est mal orthographié dans le tableau (« Nadia␣ »), les deux totaux divergent.</li>
<li>Évaluation pas à pas (Formules &gt; Évaluer la formule) d'une ligne de facture entreprise et d'une ligne collectivité.</li>
<li>Limiter SIERREUR aux deux cas anticipés (code sans suffixe, moyenne sans ligne) et le documenter dans une note.</li>
</ul>

<h4>Erreurs fréquentes relevées lors de la correction</h4>
<ul>
<li>Utiliser AUJOURDHUI() dans Retard_Jours : les résultats changent chaque jour et ne correspondent plus au point présenté le lundi.</li>
<li>Écrire FIN.MOIS([@Date_Facture]; 0) + 45, qui applique l'autre méthode de calcul (fin de mois puis 45 jours) et décale certaines échéances.</li>
<li>Compter les factures en retard avec NB.SI.ENS(Factures[Statut]; "&lt;&gt;Payée"), qui inclut les factures non échues.</li>
<li>Entourer toute la formule de Code d'un SIERREUR renvoyant "" : les codes sans suffixe disparaissent.</li>
<li>Oublier le format Standard sur Retard_Jours et lire « 21/01/1900 » au lieu de 21 jours.</li>
</ul>

<blockquote><strong>À retenir.</strong> Un suivi fiable combine des colonnes calculées simples (nettoyage, échéance, retard, relance), des paramètres nommés (date d'analyse, jours fériés, délai), une synthèse par SOMME.SI.ENS et NB.SI.ENS recopiable grâce aux références mixtes, et des contrôles qui prouvent l'absence d'erreur masquée.</blockquote>
`,
      },
    ],
  },
  {
    title: "Chapitre 4 – Fiabiliser et préparer les données (C2)",
    description:
      "Transformer des listes de données fragiles en sources fiables pour l'analyse : tableaux structurés et références structurées, validation des données et listes déroulantes, mise en forme conditionnelle avancée par formule, repérage et suppression des doublons, fonctions matricielles dynamiques FILTRE, TRIER et UNIQUE, puis introduction à Power Query pour importer, nettoyer, fusionner et actualiser des données en quelques clics. Équivalents indiqués pour Excel 2016-2019. Exemples sur les fichiers ventes, clients et stock de la PME fictive Distrilux. Durée indicative : une demi-journée (jour 2, matin). Module C2 du programme.",
    sections: [
      {
        title: "4.1 – Les tableaux structurés et les références structurées",
        content: `
<h3>Objectifs pédagogiques de la section</h3>
<ul>
<li>Convertir une plage de données en tableau structuré et le nommer.</li>
<li>Exploiter les avantages du tableau : extension automatique, colonnes calculées, ligne de total, filtres, styles.</li>
<li>Lire et écrire les références structurées ([@Colonne], Tableau[Colonne], Tableau[#Tout]).</li>
</ul>

<h3>Les règles d'une bonne liste de données</h3>
<p>Avant même de créer un tableau, la liste doit respecter quelques règles simples, que l'on retrouvera pour les tableaux croisés dynamiques et Power Query :</p>
<ul>
<li>une seule ligne d'en-têtes, avec des intitulés uniques et explicites (pas de cellules fusionnées) ;</li>
<li>une ligne par enregistrement (une ligne de facture, un client, un article) et une colonne par information ;</li>
<li>aucune ligne ni colonne entièrement vide au milieu des données ;</li>
<li>pas de sous-totaux intercalés ni de lignes de titre répétées ;</li>
<li>un seul type de donnée par colonne (que des dates, que des nombres, que du texte) ;</li>
<li>pas d'information portée uniquement par la couleur (une cellule jaune pour « urgent » est invisible pour une formule : on ajoute une colonne Priorité).</li>
</ul>

<h3>Créer un tableau structuré</h3>
<ol>
<li>Cliquez dans n'importe quelle cellule de la liste.</li>
<li>Appuyez sur <strong>Ctrl+L</strong> (ou Ctrl+T), ou utilisez <strong>Insertion &gt; Tableau</strong>, ou encore <strong>Accueil &gt; Mettre sous forme de tableau</strong> pour choisir un style.</li>
<li>Vérifiez la plage proposée et cochez <strong>Mon tableau comporte des en-têtes</strong>.</li>
<li>Dans l'onglet contextuel <strong>Création de tableau</strong> (« Création » dans les versions 2016-2019), remplacez le nom par défaut (Tableau1) par un nom parlant, sans espace : <strong>Ventes</strong>, <strong>Clients</strong>, <strong>Articles</strong>, <strong>Stock</strong>.</li>
</ol>
<p>Nommer ses tableaux n'est pas un détail : la formule =SOMME(Ventes[Montant_HT]) se comprend immédiatement, alors que =SOMME(Tableau7[Colonne11]) oblige à aller vérifier.</p>

<h3>Ce que le tableau apporte</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonctionnalité</th><th>Description</th><th>Bénéfice chez Distrilux</th></tr>
<tr><td>Extension automatique</td><td>Une ligne saisie ou collée sous le tableau en fait partie</td><td>Les ventes du mois ajoutées sont automatiquement prises en compte par les formules, les TCD (après actualisation) et les graphiques</td></tr>
<tr><td>Colonnes calculées</td><td>Une formule saisie dans une cellule se recopie sur toute la colonne</td><td>Plus d'oubli de recopie en bas de liste</td></tr>
<tr><td>Ligne de total</td><td>Création de tableau &gt; Ligne Total (Ctrl+Maj+T)</td><td>Totaux qui ne tiennent compte que des lignes visibles quand on filtre</td></tr>
<tr><td>En-têtes figés</td><td>En faisant défiler, les en-têtes remplacent les lettres de colonnes</td><td>Lecture confortable de 2 400 lignes</td></tr>
<tr><td>Filtres et segments</td><td>Boutons de filtre ; Création de tableau &gt; Insérer un segment</td><td>Filtrer par commercial d'un clic</td></tr>
<tr><td>Styles et lignes à bandes</td><td>Mise en forme automatique et homogène</td><td>Plus besoin de mettre en forme à la main</td></tr>
<tr><td>Source dynamique</td><td>Le nom du tableau sert de source aux TCD, graphiques, validations et à Power Query</td><td>Plus jamais de plage A1:L2400 à étendre à la main</td></tr>
</table>
<p>La ligne de total utilise la fonction <strong>SOUS.TOTAL</strong> : =SOUS.TOTAL(109; [Montant_HT]). Le code 109 correspond à une somme qui ignore les lignes masquées ; 101 donne la moyenne, 103 le nombre de valeurs non vides, 104 le maximum. C'est pourquoi le total suit les filtres.</p>

<h3>Les références structurées</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Écriture</th><th>Désigne</th><th>Exemple</th></tr>
<tr><td>Ventes[Montant_HT]</td><td>Toutes les données de la colonne (sans en-tête ni total)</td><td>=SOMME(Ventes[Montant_HT])</td></tr>
<tr><td>[@Quantité]</td><td>La valeur de la colonne sur la même ligne (dans le tableau)</td><td>=[@Quantité]*[@PU_HT]</td></tr>
<tr><td>Ventes[@Quantité]</td><td>Idem, depuis une cellule située hors du tableau mais sur la même ligne</td><td>Rarement utile</td></tr>
<tr><td>Ventes[#Tout]</td><td>Tout le tableau, en-têtes et total compris</td><td>Source d'une RECHERCHEX ou d'un graphique</td></tr>
<tr><td>Ventes[#Données]</td><td>Toutes les données, sans en-têtes ni total</td><td>=LIGNES(Ventes[#Données])</td></tr>
<tr><td>Ventes[#En-têtes]</td><td>La ligne d'en-têtes</td><td>Liste des colonnes</td></tr>
<tr><td>Ventes[[Date]:[Secteur]]</td><td>Une plage de colonnes contiguës</td><td>=FILTRE(Ventes[[Date]:[Secteur]]; …)</td></tr>
<tr><td>Ventes[[#Totaux];[Montant_HT]]</td><td>La cellule de total d'une colonne</td><td>Reprendre le total dans une synthèse</td></tr>
</table>
<p>Inutile de mémoriser cette syntaxe : en cliquant sur les cellules d'un tableau pendant la saisie d'une formule, Excel écrit lui-même la référence structurée. Pour retrouver la notation classique (A2:A2400), on peut désactiver l'option dans <strong>Fichier &gt; Options &gt; Formules &gt; Utiliser les noms de tableaux dans les formules</strong>, mais ce n'est pas recommandé.</p>
<p>Exemple : dans le tableau Ventes, la colonne Montant_HT est une colonne calculée =[@Quantité]*[@PU_HT]. Karine ajoute une colonne Mois avec =TEXTE([@Date]; "aaaa-mm") : la formule se propage instantanément aux 2 400 lignes. Si elle saisit par erreur une valeur au milieu de la colonne, Excel signale l'incohérence par un petit triangle vert (« formule de colonne calculée incohérente »).</p>

<h3>Limites et précautions</h3>
<ul>
<li>Un tableau structuré ne peut pas contenir de cellules fusionnées et ses en-têtes sont toujours du texte (une année saisie en en-tête devient « 2026 » texte).</li>
<li>Pour revenir à une plage simple : <strong>Création de tableau &gt; Convertir en plage</strong>. Les références structurées des formules sont alors converties en références classiques.</li>
<li>Deux tableaux ne doivent pas se toucher : laissez au moins une colonne vide entre eux, ou mieux, une feuille par tableau source.</li>
</ul>

<blockquote><strong>À retenir.</strong> Une liste propre (une ligne d'en-têtes, une ligne par enregistrement, pas de lignes vides ni de cellules fusionnées) convertie en tableau structuré par Ctrl+L et nommée devient une source fiable : elle s'étend seule, recopie ses formules, totalise les lignes filtrées et alimente proprement formules, TCD, graphiques et Power Query.</blockquote>
`,
      },
      {
        title: "4.2 – La validation des données et les listes déroulantes",
        content: `
<h3>Objectifs pédagogiques de la section</h3>
<ul>
<li>Restreindre la saisie à des valeurs autorisées : liste, nombres, dates, longueur de texte, formule personnalisée.</li>
<li>Créer des listes déroulantes alimentées par un tableau de référence, qui s'enrichissent automatiquement.</li>
<li>Rédiger des messages de saisie et d'erreur utiles ; retrouver les données non valides.</li>
</ul>

<h3>Pourquoi valider la saisie ?</h3>
<p>Chez Distrilux, la colonne Secteur du fichier de prospection contenait, avant la formation, onze variantes pour quatre secteurs : « Normandie », « normandie », « Normandie␣ », « NORM », « Rouen »… Résultat : un SOMME.SI.ENS sur « Normandie » sous-estimait le secteur de 18 %. La validation des données empêche ce problème à la source. C'est toujours moins coûteux que de nettoyer après coup.</p>

<h3>Créer une liste déroulante pas à pas</h3>
<ol>
<li>Créez la liste de référence dans une feuille Paramètres et convertissez-la en tableau structuré nommé <strong>Ref_Secteurs</strong> (une colonne Secteur, quatre lignes).</li>
<li>Sélectionnez les cellules à contrôler (par exemple la colonne Secteur du tableau Prospects).</li>
<li>Choisissez <strong>Données &gt; Validation des données</strong> (groupe Outils de données).</li>
<li>Onglet <strong>Options</strong> : Autoriser = <strong>Liste</strong> ; laissez cochée « Liste déroulante dans la cellule ».</li>
<li>Source : la boîte Source n'accepte pas directement une référence structurée. Deux solutions : écrire <code>=INDIRECT("Ref_Secteurs[Secteur]")</code>, ou définir un nom (Formules &gt; Définir un nom : Liste_Secteurs, faisant référence à =Ref_Secteurs[Secteur]) et écrire <code>=Liste_Secteurs</code>. Dans les deux cas, la liste suivra automatiquement l'ajout d'un nouveau secteur dans le tableau de référence.</li>
<li>Onglet <strong>Message de saisie</strong> : titre « Secteur », message « Choisissez le secteur dans la liste ».</li>
<li>Onglet <strong>Alerte d'erreur</strong> : style <strong>Arrêt</strong>, message « Secteur inconnu. Utilisez la liste déroulante ou demandez l'ajout du secteur à Karine. »</li>
</ol>
<p>Pour une liste très courte et stable, on peut taper les valeurs directement dans la boîte Source, séparées par des points-virgules : <code>Payée;En attente;Litige</code>.</p>

<h3>Les trois styles d'alerte</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Style</th><th>Comportement</th><th>Usage conseillé</th></tr>
<tr><td>Arrêt</td><td>La saisie non conforme est refusée</td><td>Données de référence (secteur, catégorie, statut)</td></tr>
<tr><td>Avertissement</td><td>L'utilisateur peut confirmer la saisie après un message</td><td>Valeurs inhabituelles mais possibles (remise supérieure à 15 %)</td></tr>
<tr><td>Informations</td><td>Simple message, la saisie est acceptée</td><td>Rappel d'une règle</td></tr>
</table>

<h3>Les autres critères de validation</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Autoriser</th><th>Paramétrage</th><th>Exemple Distrilux</th></tr>
<tr><td>Nombre entier</td><td>comprise entre 1 et 9999</td><td>Quantité commandée</td></tr>
<tr><td>Décimal</td><td>comprise entre 0 et 0,25</td><td>Taux de remise (au plus 25 %)</td></tr>
<tr><td>Date</td><td>supérieure ou égale à =DATE(2026;1;1)</td><td>Date de commande de l'exercice</td></tr>
<tr><td>Longueur du texte</td><td>égale à 14</td><td>Numéro SIRET</td></tr>
<tr><td>Personnalisé</td><td>formule renvoyant VRAI ou FAUX</td><td>Voir ci-dessous</td></tr>
</table>
<h4>Exemples de validations personnalisées</h4>
<ul>
<li>Interdire les doublons de code client dans la colonne A (cellules A2:A500 sélectionnées, A2 active) : <code>=NB.SI($A$2:$A$500; A2)=1</code>.</li>
<li>Imposer un code commençant par « CL » suivi de quatre caractères : <code>=ET(GAUCHE(A2; 2)="CL"; NBCAR(A2)=6)</code>.</li>
<li>N'autoriser une date de livraison que si elle est postérieure à la date de commande en B2 : <code>=C2&gt;=B2</code>.</li>
<li>Rendre la saisie d'un motif obligatoire quand le statut est « Litige » : sur la colonne Motif, <code>=OU($H2&lt;&gt;"Litige"; NBCAR(I2)&gt;0)</code>, en décochant « Ignorer si vide ».</li>
</ul>
<p>La formule est écrite pour la cellule active de la sélection, avec des références relatives : Excel l'adapte aux autres cellules, exactement comme une mise en forme conditionnelle.</p>

<h3>Listes déroulantes dépendantes</h3>
<p>Marc souhaite que, dans le bon de commande, la liste des articles ne propose que les articles de la catégorie choisie en B4. Deux méthodes existent :</p>
<ul>
<li><strong>Microsoft 365 / Excel 2021</strong> : dans une zone de calcul (par exemple la feuille Paramètres, cellule F2), écrivez <code>=TRIER(FILTRE(Articles[Libellé]; Articles[Catégorie]=Bon!B4))</code>. Le résultat se propage sur autant de lignes que nécessaire. Dans la validation de la cellule Article, Source : <code>=Paramètres!$F$2#</code>. Le symbole « # » désigne toute la plage propagée, quelle que soit sa taille.</li>
<li><strong>Excel 2016-2019</strong> : créez une plage nommée par catégorie (Papeterie, Ecriture, Classement…), dont le nom reprend exactement la catégorie, sans espace ni accent, puis Source : <code>=INDIRECT(SUBSTITUE(B4; " "; "_"))</code>. Méthode plus fragile : un nom mal orthographié vide la liste.</li>
</ul>

<h3>Limites de la validation et contrôle a posteriori</h3>
<ul>
<li>La validation n'agit que sur la <strong>saisie</strong> : un copier-coller depuis un autre fichier l'écrase (on colle aussi la règle de la source, ou l'absence de règle). D'où l'intérêt de coller en valeurs (Ctrl+Maj+V ou Collage spécial &gt; Valeurs).</li>
<li>Les données saisies avant la création de la règle ne sont pas contrôlées. Pour les repérer : <strong>Données &gt; Validation des données &gt; Entourer les données non valides</strong>. Excel trace un cercle rouge autour de chaque cellule non conforme ; « Effacer les cercles de validation » les retire.</li>
<li>Pour retrouver toutes les cellules dotées d'une validation : <strong>Accueil &gt; Rechercher et sélectionner &gt; Validation des données</strong>.</li>
</ul>

<blockquote><strong>À retenir.</strong> Données &gt; Validation des données : une liste déroulante alimentée par un tableau de référence (via INDIRECT ou un nom défini), des bornes numériques et de dates, des formules personnalisées, un message de saisie et une alerte « Arrêt » pour les données de référence. Vérifiez l'existant avec « Entourer les données non valides » et méfiez-vous des copier-coller qui contournent les règles.</blockquote>
`,
      },
      {
        title: "4.3 – Mise en forme conditionnelle avancée, doublons et nettoyage",
        content: `
<h3>Objectifs pédagogiques de la section</h3>
<ul>
<li>Créer une règle de mise en forme conditionnelle (MFC) fondée sur une formule, appliquée à une ligne entière.</li>
<li>Gérer l'ordre et la portée des règles dans le Gestionnaire de règles.</li>
<li>Repérer puis supprimer les doublons en connaissant les risques ; appliquer une méthode de nettoyage systématique.</li>
</ul>

<h3>Les règles prédéfinies, en bref</h3>
<p><strong>Accueil &gt; Mise en forme conditionnelle</strong> propose des règles prêtes à l'emploi : Règles de mise en surbrillance des cellules (supérieur à, entre, texte qui contient, date se produisant, valeurs en double), Règles des valeurs plus/moins élevées (10 premiers, au-dessus de la moyenne), Barres de données, Nuances de couleurs et Jeux d'icônes. Elles conviennent quand la condition porte sur la cellule elle-même. Dès que la condition porte sur une <strong>autre</strong> cellule, ou qu'on veut colorer toute une ligne, il faut une formule.</p>

<h3>Créer une règle avec une formule</h3>
<p>Objectif : dans le tableau Factures (colonnes A à H, données en lignes 2 à 600), colorer en rouge clair toute la ligne des factures non payées dont l'échéance (colonne F) est dépassée.</p>
<ol>
<li>Sélectionnez la zone A2:H600, en commençant par A2 (la cellule active doit être sur la première ligne de données).</li>
<li><strong>Accueil &gt; Mise en forme conditionnelle &gt; Nouvelle règle</strong>.</li>
<li>Choisissez <strong>Utiliser une formule pour déterminer pour quelles cellules le format sera appliqué</strong>.</li>
<li>Saisissez : <code>=ET($H2&lt;&gt;"Payée"; $F2&lt;AUJOURDHUI())</code></li>
<li>Cliquez sur <strong>Format</strong>, onglet Remplissage, choisissez un rouge clair, puis validez.</li>
</ol>
<p>La formule est écrite <strong>pour la première ligne</strong> de la sélection et doit renvoyer VRAI ou FAUX. Le dollar devant la lettre de colonne ($H2, $F2) est indispensable : quand Excel évalue la règle pour la cellule D2, il doit toujours lire les colonnes H et F, mais sur la ligne 2. Sans le dollar, la cellule D2 testerait K2 et I2, et seules quelques cellules seraient colorées. Avec un dollar devant le chiffre ($H$2), toutes les lignes testeraient la ligne 2 : tout le tableau serait coloré, ou rien.</p>

<h3>Exemples de formules de MFC chez Distrilux</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Besoin</th><th>Plage</th><th>Formule</th></tr>
<tr><td>Ligne entière des litiges</td><td>A2:H600</td><td>=$H2="Litige"</td></tr>
<tr><td>Échéance dans les 7 prochains jours</td><td>F2:F600</td><td>=ET($F2&gt;=AUJOURDHUI(); $F2&lt;=AUJOURDHUI()+7)</td></tr>
<tr><td>Stock sous le seuil de réapprovisionnement (colonne E = seuil)</td><td>A2:F300 (Stock)</td><td>=$D2&lt;$E2</td></tr>
<tr><td>Une ligne sur deux (lecture facilitée hors tableau structuré)</td><td>A2:H600</td><td>=MOD(LIGNE(); 2)=0</td></tr>
<tr><td>Client cité plusieurs fois</td><td>B2:B600</td><td>=NB.SI($B$2:$B$600; $B2)&gt;1</td></tr>
<tr><td>Le commercial choisi dans la cellule de paramètre K1</td><td>A2:H600</td><td>=$E2=$K$1</td></tr>
<tr><td>Week-end dans une liste de dates</td><td>B2:B600</td><td>=JOURSEM($B2; 2)&gt;5</td></tr>
</table>
<p>Le dernier exemple de la ligne « commercial choisi » combine une référence mixte ($E2, colonne figée) et une référence absolue ($K$1, cellule de paramètre unique) : c'est le principe d'une mise en surbrillance interactive, que l'on réutilisera dans le tableau de bord.</p>

<h3>Le Gestionnaire de règles</h3>
<p><strong>Accueil &gt; Mise en forme conditionnelle &gt; Gérer les règles</strong> affiche les règles de la sélection ou de toute la feuille (liste « Afficher les règles de mise en forme pour »). On y modifie la formule, la plage « S'applique à » et l'ordre des règles. Les règles sont évaluées de haut en bas ; si deux règles s'appliquent avec des formats contradictoires, la règle la plus haute l'emporte. La case <strong>Interrompre si vrai</strong> empêche l'application des règles suivantes.</p>
<blockquote><strong>Piège fréquent.</strong> À force de copier-coller et d'insérer des lignes, une feuille finit par contenir des dizaines de règles fragmentées (« S'applique à : =$A$2:$H$45;$A$47:$H$120… »), qui ralentissent le classeur. Faites régulièrement le ménage dans le Gestionnaire de règles, et appliquez vos règles à des tableaux structurés : la plage s'étend avec le tableau.</blockquote>
<p>Bonnes pratiques de lisibilité : trois couleurs au maximum, une légende si le code couleur n'est pas évident, et jamais d'information portée <em>uniquement</em> par la couleur (pensez aux daltoniens et aux impressions en noir et blanc) : la couleur souligne une information qui existe aussi dans une colonne.</p>

<h3>Repérer et supprimer les doublons</h3>
<h4>Repérer</h4>
<ul>
<li>Règle rapide : sélectionnez la colonne, puis <strong>Accueil &gt; Mise en forme conditionnelle &gt; Règles de mise en surbrillance des cellules &gt; Valeurs en double</strong>.</li>
<li>Doublon sur plusieurs colonnes (même client et même date et même montant) : colonne de contrôle <code>=NB.SI.ENS([Code_Client]; [@Code_Client]; [Date]; [@Date]; [Montant_HT]; [@Montant_HT])</code> ; toute valeur supérieure à 1 signale un doublon potentiel.</li>
<li>Compter les valeurs distinctes : <code>=NBVAL(UNIQUE(Ventes[Code_Client]))</code> sous Microsoft 365 (section 4.4).</li>
</ul>
<h4>Supprimer</h4>
<p><strong>Données &gt; Supprimer les doublons</strong> (ou Création de tableau &gt; Supprimer les doublons) : cochez les colonnes qui définissent un doublon, puis validez. Excel indique le nombre de lignes supprimées et conserve la <strong>première occurrence</strong>.</p>
<blockquote><strong>Attention : opération destructive.</strong> Supprimer les doublons efface définitivement les lignes (seule l'annulation immédiate par Ctrl+Z permet de revenir en arrière). Travaillez sur une copie et réfléchissez aux colonnes à cocher : deux lignes de facture identiques (même client, même article, même quantité, même jour) peuvent être deux commandes réelles. Chez Distrilux, le critère de doublon fiable est le couple N_Facture + Ref_Article ; supprimer sur Client + Date aurait fait disparaître 312 lignes de ventes réelles.</blockquote>

<h3>Une méthode de nettoyage en sept points</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Problème</th><th>Outil</th></tr>
<tr><td>1</td><td>Lignes et colonnes vides, sous-totaux, titres répétés</td><td>Filtre sur une colonne obligatoire &gt; (Vides), puis suppression des lignes ; Atteindre &gt; Cellules &gt; Cellules vides</td></tr>
<tr><td>2</td><td>Espaces superflus, caractères parasites</td><td>SUPPRESPACE, SUBSTITUE(…; CAR(160); " "), Ctrl+H</td></tr>
<tr><td>3</td><td>Casse incohérente</td><td>MAJUSCULE, NOMPROPRE</td></tr>
<tr><td>4</td><td>Nombres et dates stockés en texte</td><td>Convertir en nombre, Données &gt; Convertir, CNUM, DATE</td></tr>
<tr><td>5</td><td>Colonne à éclater (code/secteur, nom prénom)</td><td>Données &gt; Convertir (délimiteur), TEXTE.AVANT, Ctrl+E</td></tr>
<tr><td>6</td><td>Variantes d'une même valeur (« NORM », « Normandie »)</td><td>Filtre pour lister les valeurs, Ctrl+H ou table de correspondance avec RECHERCHEX</td></tr>
<tr><td>7</td><td>Doublons</td><td>Repérage par NB.SI.ENS, puis Supprimer les doublons sur une copie</td></tr>
</table>
<p>Quand ce nettoyage doit être refait chaque mois sur un nouvel export, toutes ces étapes peuvent être enregistrées une fois pour toutes dans Power Query (section 4.5).</p>

<blockquote><strong>À retenir.</strong> Une MFC par formule s'écrit pour la première ligne de la sélection, avec un dollar devant la colonne testée pour colorer des lignes entières. Gérez l'ordre et la portée des règles, limitez les couleurs. Repérez les doublons avant de les supprimer, sur une copie, avec des critères qui définissent réellement un doublon. Nettoyez dans un ordre méthodique, et automatisez ce qui se répète.</blockquote>
`,
      },
      {
        title: "4.4 – Les fonctions matricielles dynamiques : FILTRE, TRIER, TRIERPAR et UNIQUE",
        content: `
<h3>Objectifs pédagogiques de la section</h3>
<ul>
<li>Comprendre la propagation d'un résultat matriciel (plage propagée, opérateur #, erreur #PROPAGATION!).</li>
<li>Extraire des lignes selon un ou plusieurs critères avec FILTRE, trier avec TRIER et TRIERPAR, dédoublonner avec UNIQUE.</li>
<li>Combiner ces fonctions pour produire des listes et des classements qui se mettent à jour seuls.</li>
</ul>

<h3>La propagation</h3>
<p>Dans Microsoft 365 et Excel 2021, une formule peut renvoyer plusieurs valeurs : le résultat « se propage » dans les cellules voisines, entouré d'un cadre bleu. Seule la première cellule contient la formule ; les autres affichent la formule en gris dans la barre de formule. Pour désigner toute la plage propagée depuis une autre formule, on ajoute <strong>#</strong> à la première cellule : =NBVAL(F2#). Si une cellule non vide bloque le chemin, Excel affiche <strong>#PROPAGATION!</strong> : il suffit de vider la zone. Une formule propagée ne peut pas être placée à l'intérieur d'un tableau structuré.</p>

<h3>Syntaxe</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Syntaxe</th><th>Rôle</th></tr>
<tr><td>FILTRE</td><td>=FILTRE(tableau; inclure; [si_vide])</td><td>Renvoie les lignes pour lesquelles le test « inclure » vaut VRAI</td></tr>
<tr><td>TRIER</td><td>=TRIER(tableau; [index_tri]; [ordre_tri]; [par_col])</td><td>Trie selon la n-ième colonne ; ordre 1 = croissant, -1 = décroissant</td></tr>
<tr><td>TRIERPAR</td><td>=TRIERPAR(tableau; par_tableau1; [ordre_tri1]; …)</td><td>Trie selon une ou plusieurs colonnes désignées par leur plage</td></tr>
<tr><td>UNIQUE</td><td>=UNIQUE(tableau; [par_col]; [une_seule_fois])</td><td>Liste les valeurs distinctes ; avec une_seule_fois = VRAI, seulement celles qui n'apparaissent qu'une fois</td></tr>
</table>

<h3>Exemples sur Distrilux</h3>
<ul>
<li>Toutes les ventes de Romain : <code>=FILTRE(Ventes; Ventes[Commercial]="Romain"; "Aucune vente")</code>. Le troisième argument évite l'erreur #CALC! si aucune ligne ne correspond.</li>
<li>Critère dans une cellule et deux conditions en ET (multiplication) : <code>=FILTRE(Ventes[[Date]:[Montant_HT]]; (Ventes[Commercial]=K1) * (Ventes[Montant_HT]&gt;=1000); "Aucune")</code>.</li>
<li>Deux conditions en OU (addition) : <code>=FILTRE(Ventes; (Ventes[Secteur]="Normandie") + (Ventes[Secteur]="Hauts-de-France"))</code>.</li>
<li>Liste triée des clients distincts : <code>=TRIER(UNIQUE(Ventes[Client]))</code> ; leur nombre : <code>=NBVAL(UNIQUE(Ventes[Client]))</code> → 287.</li>
<li>Les 10 plus grosses lignes de facture du mois : <code>=PRENDRE(TRIERPAR(Ventes[[N_Facture]:[Montant_HT]]; Ventes[Montant_HT]; -1); 10)</code> (PRENDRE est une fonction Microsoft 365 ; sous Excel 2021, on combine INDEX, SEQUENCE et TRIERPAR ou, plus simplement, un TCD avec filtre « 10 premiers »).</li>
<li>Synthèse dynamique : en J2 <code>=TRIER(UNIQUE(Ventes[Secteur]))</code>, puis en K2 <code>=SOMME.SI.ENS(Ventes[Montant_HT]; Ventes[Secteur]; J2#)</code> : SOMME.SI.ENS reçoit la plage propagée et renvoie un total par secteur, lui-même propagé. Si un cinquième secteur apparaît, la synthèse s'allonge seule.</li>
</ul>
<p>Le résultat de FILTRE ne reprend pas les en-têtes : placez-les au-dessus (=Ventes[#En-têtes] fonctionne aussi). Les formats de date et de nombre ne sont pas non plus copiés : formatez les colonnes de destination.</p>

<h3>Et sous Excel 2016-2019 ?</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Besoin</th><th>Fonction 365 / 2021</th><th>Équivalent 2016-2019</th></tr>
<tr><td>Extraire des lignes</td><td>FILTRE</td><td>Filtre automatique puis copie des lignes visibles ; Données &gt; Avancé (filtre avancé avec zone de critères et extraction vers un autre emplacement)</td></tr>
<tr><td>Trier</td><td>TRIER, TRIERPAR</td><td>Données &gt; Trier (tri statique, à refaire)</td></tr>
<tr><td>Valeurs distinctes</td><td>UNIQUE</td><td>Filtre avancé « Extraction sans doublon », Supprimer les doublons sur une copie, TCD</td></tr>
<tr><td>Résultat dynamique</td><td>Propagation automatique</td><td>Power Query (actualisable) ou TCD</td></tr>
</table>
<p>Un classeur contenant FILTRE ouvert dans Excel 2016 affiche les derniers résultats calculés, mais toute modification provoque #NOM?. Si vos collègues n'ont pas tous Microsoft 365, réservez ces fonctions aux fichiers personnels ou passez par Power Query.</p>

<blockquote><strong>À retenir.</strong> FILTRE extrait (ET = multiplication, OU = addition, toujours un argument si_vide), TRIER et TRIERPAR classent, UNIQUE dédoublonne ; les résultats se propagent et se désignent avec #. Ces fonctions remplacent des manipulations manuelles par des listes vivantes, à condition que tous les utilisateurs disposent de Microsoft 365 ou d'Excel 2021.</blockquote>
`,
      },
      {
        title: "4.5 – Introduction à Power Query : importer, nettoyer, fusionner, actualiser",
        content: `
<h3>Objectifs pédagogiques de la section</h3>
<ul>
<li>Importer des données (classeur, CSV, dossier, tableau du classeur) avec Données &gt; Obtenir des données.</li>
<li>Appliquer les transformations courantes dans l'éditeur Power Query et lire les étapes appliquées.</li>
<li>Fusionner deux requêtes, ajouter des fichiers mensuels, charger et actualiser le résultat.</li>
</ul>

<h3>Le principe</h3>
<p>Power Query est un outil de préparation de données intégré à Excel depuis la version 2016 (complément gratuit pour 2010 et 2013). Il <strong>enregistre chaque transformation</strong> sous forme d'étape : le nettoyage fait une fois est rejoué automatiquement à chaque actualisation. La source n'est jamais modifiée. Chez Distrilux, l'export mensuel du logiciel de gestion (CSV, séparateur point-virgule) demandait à Karine une heure de retraitement manuel ; avec Power Query, il suffit de déposer le nouveau fichier et de cliquer sur Actualiser.</p>

<h3>Importer</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Source</th><th>Chemin</th></tr>
<tr><td>Fichier CSV ou texte</td><td>Données &gt; Obtenir des données &gt; À partir d'un fichier &gt; À partir d'un fichier texte/CSV</td></tr>
<tr><td>Autre classeur Excel</td><td>Données &gt; Obtenir des données &gt; À partir d'un fichier &gt; À partir d'un classeur</td></tr>
<tr><td>Tous les fichiers d'un dossier</td><td>Données &gt; Obtenir des données &gt; À partir d'un fichier &gt; À partir d'un dossier</td></tr>
<tr><td>Tableau du classeur courant</td><td>Données &gt; À partir d'un tableau ou d'une plage (« À partir de Tableau/Plage » selon les versions)</td></tr>
</table>
<p>Pour un CSV, l'aperçu permet de vérifier l'origine du fichier (encodage, par exemple « 65001 : Unicode (UTF-8) » pour que les accents s'affichent correctement) et le délimiteur. Cliquez sur <strong>Transformer les données</strong> pour ouvrir l'éditeur, plutôt que Charger directement. Sous Excel 2016, le menu s'appelle Données &gt; Nouvelle requête.</p>

<h3>L'éditeur et les transformations courantes</h3>
<p>L'éditeur affiche un aperçu des données, le ruban des transformations et, à droite, le volet <strong>Paramètres d'une requête</strong> avec la liste des <strong>Étapes appliquées</strong>. Cliquer sur une étape montre les données à ce stade ; la croix supprime une étape. Toutes les transformations s'appliquent à la colonne entière.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Besoin</th><th>Commande</th></tr>
<tr><td>Utiliser la première ligne comme en-têtes</td><td>Accueil &gt; Utiliser la première ligne pour les en-têtes</td></tr>
<tr><td>Supprimer des colonnes inutiles</td><td>Sélection, puis Accueil &gt; Supprimer les colonnes (ou « Supprimer les autres colonnes »)</td></tr>
<tr><td>Supprimer lignes vides ou lignes du haut</td><td>Accueil &gt; Réduire les lignes &gt; Supprimer les lignes</td></tr>
<tr><td>Définir le type (date, nombre décimal, texte)</td><td>Icône à gauche de l'en-tête, ou Transformer &gt; Type de données ; « Utilisation des paramètres régionaux » pour un format anglo-saxon</td></tr>
<tr><td>Supprimer les espaces, mettre en forme la casse</td><td>Transformer &gt; Format &gt; Supprimer les espaces / Nettoyer / Mettre en majuscules chaque mot</td></tr>
<tr><td>Remplacer des valeurs (« NORM » par « Normandie »)</td><td>Transformer &gt; Remplacer les valeurs</td></tr>
<tr><td>Éclater une colonne</td><td>Transformer &gt; Fractionner la colonne &gt; Par délimiteur</td></tr>
<tr><td>Filtrer des lignes</td><td>Bouton de filtre de l'en-tête de colonne</td></tr>
<tr><td>Supprimer les doublons</td><td>Accueil &gt; Supprimer les lignes &gt; Supprimer les doublons</td></tr>
<tr><td>Ajouter une colonne calculée</td><td>Ajouter une colonne &gt; Colonne personnalisée, ou Colonne à partir d'exemples</td></tr>
<tr><td>Transformer des colonnes de mois en lignes</td><td>Transformer &gt; Dépivoter les colonnes (libellé « Supprimer le tableau croisé dynamique des colonnes » dans certaines versions)</td></tr>
</table>

<h3>Fusionner et ajouter des requêtes</h3>
<ul>
<li><strong>Fusionner des requêtes</strong> (Accueil &gt; Fusionner des requêtes) joint deux tables sur une colonne commune, comme une RECHERCHEX : par exemple, ajouter aux ventes le secteur et le type de chaque client à partir de la requête Clients, sur Code_Client. On choisit le type de jointure : <strong>Externe gauche</strong> (toutes les lignes de la première table, les correspondances de la seconde, le cas usuel), Interne (seulement les lignes présentes des deux côtés), <strong>Anti gauche</strong> (lignes de la première table sans correspondance, idéal pour trouver les codes clients inconnus). On développe ensuite la colonne de table obtenue (icône à deux flèches) en ne cochant que les colonnes utiles.</li>
<li><strong>Ajouter des requêtes</strong> (Accueil &gt; Ajouter des requêtes) empile des tables de même structure, par exemple les exports de janvier, février et mars. Pour un nombre de fichiers croissant, la source « À partir d'un dossier » suivie de <strong>Combiner et transformer</strong> empile automatiquement tous les fichiers du dossier.</li>
</ul>

<h3>Charger et actualiser</h3>
<p><strong>Accueil &gt; Fermer et charger</strong> crée un tableau structuré dans une nouvelle feuille ; <strong>Fermer et charger dans…</strong> permet de choisir « Ne créer qu'une connexion » (pour une requête intermédiaire) ou d'ajouter les données au modèle de données (TCD multi-tables, chapitre 5). Pour mettre à jour : <strong>Données &gt; Actualiser tout</strong> (Ctrl+Alt+F5), ou clic droit sur le tableau &gt; Actualiser. Le volet <strong>Données &gt; Requêtes et connexions</strong> liste les requêtes ; un double clic rouvre l'éditeur.</p>
<blockquote><strong>Pièges fréquents.</strong> Ne saisissez rien à la main dans un tableau chargé par Power Query : l'actualisation l'écraserait (ajoutez plutôt une colonne dans la requête). Si un fichier source est déplacé ou renommé, l'actualisation échoue : modifiez le chemin dans Données &gt; Obtenir des données &gt; Paramètres de la source de données. Si un en-tête de colonne change dans l'export, l'étape « Type modifié » échoue : vérifiez les étapes après chaque évolution du logiciel source.</blockquote>

<blockquote><strong>À retenir.</strong> Données &gt; Obtenir des données importe ; l'éditeur Power Query nettoie en étapes rejouables (types, espaces, remplacements, fractionnement, doublons, dépivotage) ; Fusionner joint deux tables, Ajouter les empile ; Fermer et charger crée un tableau que l'on met à jour par Actualiser tout. Un nettoyage fait une fois n'est plus jamais refait à la main.</blockquote>
`,
      },
      {
        title: "4.6 – Quiz de fin de chapitre",
        content: `
<p>Pour chaque question, une seule réponse est correcte. Le corrigé figure après chaque question.</p>

<h4>Question 1 – Quel raccourci convertit une plage en tableau structuré ?</h4>
<ol type="A"><li>Ctrl+E</li><li>Ctrl+L</li><li>Ctrl+Maj+L</li><li>Alt+F1</li></ol>
<p><strong>Réponse : B.</strong> Ctrl+L (ou Ctrl+T). Ctrl+Maj+L active les filtres, Ctrl+E lance le Remplissage instantané, Alt+F1 crée un graphique.</p>

<h4>Question 2 – Dans le tableau Ventes, que désigne [@Quantité] ?</h4>
<ol type="A"><li>Toute la colonne Quantité</li><li>La valeur de Quantité sur la même ligne</li><li>Le total de la colonne</li><li>L'en-tête de la colonne</li></ol>
<p><strong>Réponse : B.</strong> Le @ signifie « cette ligne ». Ventes[Quantité] désigne toute la colonne.</p>

<h4>Question 3 – Pourquoi la ligne de total d'un tableau utilise-t-elle SOUS.TOTAL(109; …) ?</h4>
<ol type="A"><li>Pour arrondir le résultat</li><li>Pour ne totaliser que les lignes visibles quand on filtre</li><li>Pour exclure les doublons</li><li>Pour compatibilité avec Excel 2016</li></ol>
<p><strong>Réponse : B.</strong> Le code 109 calcule une somme en ignorant les lignes masquées.</p>

<h4>Question 4 – Vous voulez une liste déroulante alimentée par le tableau Ref_Secteurs. Que saisissez-vous dans la Source de la validation ?</h4>
<ol type="A"><li>Ref_Secteurs[Secteur]</li><li>=INDIRECT("Ref_Secteurs[Secteur]") ou un nom défini pointant sur cette colonne</li><li>=Ref_Secteurs</li><li>Normandie;Hauts-de-France uniquement</li></ol>
<p><strong>Réponse : B.</strong> La boîte Source n'accepte pas directement la référence structurée ; INDIRECT ou un nom défini contournent la limite et la liste suit l'ajout de valeurs.</p>

<h4>Question 5 – Des données ont été saisies avant la création d'une règle de validation. Comment repérer celles qui ne la respectent pas ?</h4>
<ol type="A"><li>Elles sont signalées automatiquement en rouge</li><li>Données &gt; Validation des données &gt; Entourer les données non valides</li><li>Formules &gt; Repérer les antécédents</li><li>Ce n'est pas possible</li></ol>
<p><strong>Réponse : B.</strong> La validation ne contrôle que les nouvelles saisies ; cette commande entoure en rouge les valeurs existantes non conformes.</p>

<h4>Question 6 – Pour colorer toute la ligne des litiges (statut en colonne H) dans la plage A2:H600, quelle formule de MFC écrire ?</h4>
<ol type="A"><li>=H2="Litige"</li><li>=$H$2="Litige"</li><li>=$H2="Litige"</li><li>=H$2="Litige"</li></ol>
<p><strong>Réponse : C.</strong> La colonne est figée (toutes les cellules de la ligne lisent la colonne H), la ligne reste relative (chaque ligne lit son propre statut).</p>

<h4>Question 7 – Avant d'utiliser Données &gt; Supprimer les doublons sur le fichier des ventes, quelle précaution est essentielle ?</h4>
<ol type="A"><li>Trier par montant</li><li>Travailler sur une copie et cocher les colonnes qui définissent réellement un doublon (N_Facture + Ref_Article)</li><li>Cocher toutes les colonnes sauf une</li><li>Supprimer d'abord la ligne d'en-têtes</li></ol>
<p><strong>Réponse : B.</strong> L'opération est destructive et un mauvais choix de colonnes supprime des ventes réelles.</p>

<h4>Question 8 – Quelle formule renvoie les ventes de Normandie supérieures à 1 000 € ?</h4>
<ol type="A"><li>=FILTRE(Ventes; (Ventes[Secteur]="Normandie") + (Ventes[Montant_HT]&gt;1000))</li><li>=FILTRE(Ventes; (Ventes[Secteur]="Normandie") * (Ventes[Montant_HT]&gt;1000); "Aucune")</li><li>=FILTRE(Ventes; ET(Ventes[Secteur]="Normandie"; Ventes[Montant_HT]&gt;1000))</li><li>=TRIER(Ventes; "Normandie"; 1000)</li></ol>
<p><strong>Réponse : B.</strong> Dans FILTRE, le ET s'écrit par une multiplication ; la fonction ET renverrait une seule valeur pour tout le tableau. L'addition correspond au OU.</p>

<h4>Question 9 – Une formule UNIQUE affiche #PROPAGATION!. Que faire ?</h4>
<ol type="A"><li>Valider par Ctrl+Maj+Entrée</li><li>Vider les cellules qui bloquent la zone où le résultat doit s'étendre</li><li>Ajouter SIERREUR</li><li>Convertir la zone en tableau structuré</li></ol>
<p><strong>Réponse : B.</strong> Le résultat ne peut pas se propager sur des cellules non vides ; une formule propagée ne peut pas non plus se trouver dans un tableau structuré.</p>

<h4>Question 10 – Dans Power Query, quel type de fusion liste les ventes dont le code client est absent du fichier Clients ?</h4>
<ol type="A"><li>Externe gauche</li><li>Interne</li><li>Anti gauche</li><li>Externe entière</li></ol>
<p><strong>Réponse : C.</strong> La jointure anti gauche ne conserve que les lignes de la première table sans correspondance dans la seconde.</p>
`,
      },
      {
        title: "4.7 – Cas pratique corrigé : fiabiliser le fichier de stock de Distrilux",
        content: `
<h3>Contexte (fictif)</h3>
<p>Chaque lundi, le magasinier de Distrilux exporte l'état du stock en CSV (Stock_AAAA-MM-JJ.csv, séparateur « ; », UTF-8) et l'enregistre dans le dossier partagé Exports_Stock. L'export contient : Ref (parfois avec des espaces), Libellé (casse variable), Categorie_Code (PAP, ECR, CLA, INF, MOB), Qte_Stock (nombres en texte), Seuil_Reappro, Fournisseur. La feuille Paramètres contient le tableau Ref_Categories (Code, Catégorie) et le tableau Fournisseurs (Fournisseur, Délai_Jours). Marc veut un fichier qui se met à jour seul et qui signale les ruptures.</p>

<h3>Consigne</h3>
<ol>
<li>Importer le dernier export avec Power Query et le nettoyer (en-têtes, espaces, casse, types).</li>
<li>Remplacer le code catégorie par le libellé, et ajouter le délai fournisseur.</li>
<li>Charger le résultat dans un tableau nommé Stock, ajouter une colonne Alerte.</li>
<li>Colorer les lignes en rupture (stock nul) en rouge et les lignes sous le seuil en orange.</li>
<li>Dans une feuille Réappro, afficher la liste triée des articles sous le seuil et la liste des fournisseurs concernés.</li>
<li>Ajouter une liste déroulante de fournisseur dans le bon de commande.</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Import et nettoyage</h4>
<ol>
<li>Données &gt; Obtenir des données &gt; À partir d'un fichier &gt; À partir d'un fichier texte/CSV, choisir le fichier, vérifier Origine = UTF-8 et Délimiteur = Point-virgule, puis <strong>Transformer les données</strong>.</li>
<li>Vérifier que la première ligne est utilisée comme en-têtes.</li>
<li>Colonnes Ref et Libellé : Transformer &gt; Format &gt; Supprimer les espaces, puis Nettoyer ; Libellé : Format &gt; Mettre en majuscules chaque mot ; Ref : Format &gt; MAJUSCULES.</li>
<li>Types : Ref, Libellé, Categorie_Code, Fournisseur en Texte ; Qte_Stock et Seuil_Reappro en Nombre entier.</li>
<li>Filtrer la colonne Ref pour exclure les valeurs null (lignes vides de fin d'export), puis Accueil &gt; Supprimer les lignes &gt; Supprimer les doublons sur Ref.</li>
</ol>
<p>Pour toujours prendre le dernier export : source « À partir d'un dossier » sur Exports_Stock, tri décroissant sur Date created, Accueil &gt; Conserver les lignes &gt; Conserver les premières lignes (1), puis clic sur le contenu binaire.</p>

<h4>2. Fusions</h4>
<ul>
<li>Charger Ref_Categories et Fournisseurs en « connexion uniquement » (Données &gt; À partir d'un tableau ou d'une plage, puis Fermer et charger dans… &gt; Ne créer qu'une connexion).</li>
<li>Accueil &gt; Fusionner des requêtes : Stock.Categorie_Code ↔ Ref_Categories.Code, jointure Externe gauche ; développer seulement Catégorie, puis supprimer Categorie_Code.</li>
<li>Même opération avec Fournisseurs sur la colonne Fournisseur ; développer Délai_Jours.</li>
<li>Contrôle : une fusion Anti gauche sur Fournisseurs doit renvoyer 0 ligne ; sinon, un fournisseur de l'export est absent du tableau de référence.</li>
</ul>

<h4>3. Chargement et colonne Alerte</h4>
<p>Fermer et charger dans un tableau, renommé <strong>Stock</strong>. La colonne Alerte est de préférence créée dans Power Query (Ajouter une colonne &gt; Colonne conditionnelle) pour survivre aux actualisations. Si elle est ajoutée dans Excel, à droite du tableau chargé, elle est conservée lors de l'actualisation : <code>=SI([@Qte_Stock]=0; "Rupture"; SI([@Qte_Stock]&lt;[@Seuil_Reappro]; "Sous le seuil"; "OK"))</code>.</p>

<h4>4. Mises en forme conditionnelles</h4>
<p>Plage = tout le tableau Stock, cellule active sur la première ligne de données (ligne 2), deux règles par formule :</p>
<ul>
<li>Règle 1 (rouge, Interrompre si vrai) : <code>=$D2=0</code>, où D est la colonne Qte_Stock.</li>
<li>Règle 2 (orange) : <code>=$D2&lt;$E2</code>, où E est Seuil_Reappro.</li>
</ul>
<p>La règle « Rupture » est placée en premier dans le Gestionnaire de règles, car une rupture est aussi « sous le seuil ».</p>

<h4>5. Feuille Réappro</h4>
<ul>
<li>Articles sous le seuil, du plus faible stock au plus élevé : <code>=TRIERPAR(FILTRE(Stock[[Ref]:[Seuil_Reappro]]; Stock[Qte_Stock]&lt;Stock[Seuil_Reappro]; "Aucun article sous le seuil"); FILTRE(Stock[Qte_Stock]; Stock[Qte_Stock]&lt;Stock[Seuil_Reappro]); 1)</code>. Variante plus simple : <code>=TRIER(FILTRE(…); 4; 1)</code> si Qte_Stock est la 4<sup>e</sup> colonne extraite.</li>
<li>Fournisseurs concernés : <code>=TRIER(UNIQUE(FILTRE(Stock[Fournisseur]; Stock[Qte_Stock]&lt;Stock[Seuil_Reappro])))</code>.</li>
<li>Nombre de ruptures : <code>=NB.SI.ENS(Stock[Qte_Stock]; 0)</code>. Sur le fichier d'exercice : 7 ruptures et 23 articles sous le seuil, chez 6 fournisseurs.</li>
</ul>
<p>Sous Excel 2016-2019 : un TCD sur Stock filtré sur Alerte, ou une requête Power Query supplémentaire filtrée et triée.</p>

<h4>6. Liste déroulante fournisseur</h4>
<p>Données &gt; Validation des données &gt; Liste, Source : <code>=INDIRECT("Fournisseurs[Fournisseur]")</code>, alerte Arrêt. Le nouveau fournisseur ajouté au tableau apparaît automatiquement.</p>

<h4>Erreurs fréquentes relevées lors de la correction</h4>
<ul>
<li>Choisir Charger au lieu de Transformer : les données arrivent non nettoyées.</li>
<li>Laisser Qte_Stock en texte : la comparaison au seuil donne des résultats faux.</li>
<li>Fusion en jointure Interne : les articles sans fournisseur connu disparaissent sans alerte.</li>
<li>MFC écrite sans dollar ($D2) : seule une colonne se colore.</li>
<li>Saisir des corrections à la main dans le tableau Stock : elles sont perdues à l'actualisation suivante.</li>
</ul>

<blockquote><strong>À retenir.</strong> Power Query importe et nettoie une fois pour toutes, les fusions enrichissent les données à partir de tableaux de référence, le tableau Stock alimente des MFC par formule, des listes FILTRE/TRIER/UNIQUE et des listes déroulantes qui se mettent à jour seules : chaque lundi, il suffit de cliquer sur Données &gt; Actualiser tout.</blockquote>
`,
      },
    ],
  },
];
