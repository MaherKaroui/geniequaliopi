import type { CourseChapter } from "../courseContent";

export const EXC21_PARTIE1: CourseChapter[] = [
  {
    title: "Chapitre 1 – Organisation de la formation à distance, présentation de Distrilux et rappels essentiels d'Excel",
    description: "Découvrir l'organisation des trois jours de formation en classe virtuelle, les objectifs C1 à C5 et les modalités d'évaluation interne, faire connaissance avec Distrilux, l'entreprise fictive qui sert de fil rouge, puis consolider les bases indispensables à la suite du parcours : vocabulaire du classeur, références relatives, absolues et mixtes, noms définis, types de données, organisation d'une base exploitable et bonnes pratiques de construction d'un classeur fiable.",
    sections: [
      {
        title: "1.1 – Organisation de la formation, objectifs et modalités d'évaluation",
        content: `
<h3>La formation en bref</h3>
<p>La formation « Excel perfectionnement : fonctions avancées, tableaux croisés dynamiques et tableaux de bord – 21 h » s'adresse aux personnes qui utilisent déjà Excel au quotidien et qui veulent passer un cap : salariés, assistants, gestionnaires, comptables, commerciaux, managers, indépendants et demandeurs d'emploi. Elle poursuit un objectif simple : vous rendre capable de <strong>produire des classeurs fiables, rapides à mettre à jour et faciles à lire</strong>, qui répondent aux questions réelles de votre activité (Combien a-t-on vendu ? À qui ? Avec quelle marge ? Quel stock reste-t-il ?) sans ressaisie, sans copier-coller fragile et sans formules que personne n'ose plus toucher.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Contenu</th></tr>
<tr><td>Intitulé</td><td>Excel perfectionnement : fonctions avancées, tableaux croisés dynamiques et tableaux de bord – 21 h</td></tr>
<tr><td>Nature</td><td>Action de formation professionnelle continue, <strong>non certifiante</strong> : elle ne prépare à aucun diplôme, titre ou certificat enregistré et ne donne lieu à aucun examen officiel. Les acquis sont mesurés par une évaluation interne</td></tr>
<tr><td>Public visé</td><td>Salariés, assistants, gestionnaires, comptables, commerciaux, managers, indépendants et demandeurs d'emploi qui utilisent déjà Excel au quotidien</td></tr>
<tr><td>Prérequis</td><td>Utiliser Excel régulièrement : saisie, formules simples (SOMME, MOYENNE), mise en forme, tri et filtre. Un test de positionnement est réalisé avant l'entrée en formation</td></tr>
<tr><td>Logiciel</td><td>Microsoft 365 ou Excel 2021 (ou version plus récente), indispensable pour RECHERCHEX et les fonctions matricielles dynamiques ; les équivalents pour Excel 2016 à 2019 sont indiqués tout au long du support</td></tr>
<tr><td>Durée</td><td>21 heures, soit 3 jours de 7 heures (9 h – 12 h 30 et 13 h 30 – 17 h)</td></tr>
<tr><td>Session de référence</td><td>Du lundi 14 septembre 2026 au mercredi 16 septembre 2026</td></tr>
<tr><td>Modalité</td><td><strong>À distance</strong>, en classe virtuelle synchrone (Google Meet ou Zoom) : le formateur et les stagiaires sont connectés en même temps, avec partage d'écran ; les fichiers d'exercices Excel sont envoyés avant chaque journée ; émargement électronique par demi-journée</td></tr>
<tr><td>Effectif</td><td>De 1 à 8 stagiaires, pour que le formateur puisse regarder l'écran de chacun pendant les exercices</td></tr>
<tr><td>Délai d'accès</td><td>14 jours après validation de la préinscription et réception du dossier complet</td></tr>
<tr><td>Tarif</td><td>1 050,00 € net de taxe par stagiaire</td></tr>
<tr><td>Fil rouge</td><td>Distrilux, PME fictive de distribution de fournitures de bureau, présentée en section 1.4</td></tr>
<tr><td>Document remis</td><td>Attestation de fin de formation mentionnant les objectifs, la nature, la durée de l'action et les résultats de l'évaluation des acquis</td></tr>
</table>
<h3>Les objectifs de la formation</h3>
<p>À l'issue des trois jours, vous serez capable de :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Compétence</th><th>Intitulé</th><th>Ce que vous saurez faire concrètement</th></tr>
<tr><td>C1</td><td>Exploiter les fonctions avancées</td><td>Rechercher une information dans une autre table avec RECHERCHEX ou INDEX/EQUIV, écrire des tests logiques avec SI, SI.CONDITIONS, ET, OU, calculer des sommes, des nombres et des moyennes sous conditions (SOMME.SI.ENS, NB.SI.ENS, MOYENNE.SI.ENS), manipuler des textes et des dates, neutraliser les erreurs avec SIERREUR, maîtriser les références absolues et mixtes et les noms définis.</td></tr>
<tr><td>C2</td><td>Fiabiliser et préparer les données</td><td>Transformer une plage en tableau structuré, utiliser les références structurées, créer des listes déroulantes, mettre en évidence des anomalies par mise en forme conditionnelle, supprimer les doublons, nettoyer un export, utiliser FILTRE, TRIER et UNIQUE, importer et nettoyer des données avec Power Query.</td></tr>
<tr><td>C3</td><td>Analyser avec les tableaux croisés dynamiques</td><td>Construire un tableau croisé dynamique (TCD), regrouper des dates ou des tranches, afficher des pourcentages, ajouter des champs calculés, filtrer avec des segments et des chronologies, relier plusieurs tables dans le modèle de données et créer des graphiques croisés dynamiques.</td></tr>
<tr><td>C4</td><td>Construire un tableau de bord</td><td>Choisir des indicateurs (KPI) pertinents, les représenter avec des graphiques adaptés (combiné, cascade, graphiques sparkline), organiser une page lisible, connecter des segments à plusieurs TCD, protéger les feuilles et le classeur, partager et imprimer en PDF.</td></tr>
<tr><td>C5</td><td>Automatiser des tâches répétitives</td><td>Enregistrer une macro, choisir entre références absolues et relatives, enregistrer un classeur au format .xlsm, lire et modifier un code VBA simple, affecter une macro à un bouton, appliquer les règles de sécurité des macros.</td></tr>
</table>
<h3>Le déroulé des trois jours</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Jour</th><th>Matin (9 h – 12 h 30)</th><th>Après-midi (13 h 30 – 17 h)</th><th>Compétences travaillées</th></tr>
<tr><td>Jour 1 – lundi 14 septembre 2026</td><td>Accueil, tour de connexion, recueil des attentes, QCM de positionnement ; rappels essentiels ; fonctions de recherche (RECHERCHEX, INDEX/EQUIV) et fonctions logiques</td><td>Fonctions conditionnelles d'agrégation (SOMME.SI.ENS, NB.SI.ENS, MOYENNE.SI.ENS), fonctions texte, fonctions de date, gestion des erreurs</td><td>C1</td></tr>
<tr><td>Jour 2 – mardi 15 septembre 2026</td><td>Tableaux structurés, validation des données, mise en forme conditionnelle, FILTRE / TRIER / UNIQUE, introduction à Power Query</td><td>Tableaux croisés dynamiques et graphiques croisés dynamiques ; cas pratique intermédiaire</td><td>C2, C3</td></tr>
<tr><td>Jour 3 – mercredi 16 septembre 2026</td><td>Construction du tableau de bord Distrilux</td><td>Macros et première lecture du VBA ; évaluation finale (cas pratique), QCM de fin, bilan et questionnaire de satisfaction à chaud</td><td>C4, C5</td></tr>
</table>
<h3>Comment vos acquis sont évalués</h3>
<p>La formation n'étant pas certifiante, l'évaluation est <strong>interne</strong>. Elle a deux fonctions : vous permettre de mesurer votre progression et permettre à l'organisme de vérifier que les objectifs sont atteints. Elle se déroule en quatre temps.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Moment</th><th>Outil</th><th>Objet</th></tr>
<tr><td>Avant l'entrée</td><td>Test de positionnement en ligne</td><td>Vérifier les prérequis (formules simples, tri, filtre, mise en forme) et repérer vos points forts et vos besoins pour adapter les exemples</td></tr>
<tr><td>Jour 1, matin</td><td>QCM de positionnement (20 questions)</td><td>Établir un point de départ chiffré, comparé au QCM de fin pour mesurer la progression</td></tr>
<tr><td>En fin de chaque chapitre</td><td>Quiz corrigé et cas pratique corrigé</td><td>Évaluation formative : vous vérifiez vous-même ce qui est acquis et ce qui reste à retravailler ; le formateur contrôle les fichiers rendus</td></tr>
<tr><td>Jour 3, après-midi</td><td>Évaluation finale : cas pratique Distrilux noté sur une grille + QCM de fin (20 questions)</td><td>Mesurer l'atteinte des compétences C1 à C5 ; les résultats figurent sur l'attestation de fin de formation</td></tr>
</table>
<p>La grille de l'évaluation finale reprend les compétences C1 à C5. Pour chacune, le formateur indique « acquis », « en cours d'acquisition » ou « non acquis » au vu du fichier que vous déposez. Un résultat « en cours d'acquisition » n'a rien d'un échec : il vous indique précisément sur quoi travailler à votre retour au poste, avec l'aide-mémoire du chapitre 9.</p>
<blockquote><strong>À retenir</strong><br />Vous ne repartirez pas avec un diplôme mais avec une attestation de fin de formation, des fichiers d'exercices corrigés que vous pourrez réutiliser, ce support de cours et, surtout, des méthodes de travail directement applicables à vos propres classeurs.</blockquote>
`,
      },
      {
        title: "1.2 – Suivre une formation Excel à distance dans de bonnes conditions",
        content: `
<h3>La classe virtuelle synchrone</h3>
<p>Cette formation se déroule entièrement à distance, mais elle n'a rien d'un tutoriel vidéo que l'on regarde seul. Pendant les 21 heures, le formateur est connecté en même temps que vous, en visioconférence (Google Meet ou Zoom selon la session ; le lien est envoyé avec la convocation). Il montre chaque manipulation en partageant son écran, puis vous la refaites immédiatement sur votre propre poste. Quand vous bloquez, vous partagez à votre tour votre écran et le formateur vous guide en direct. C'est ce va-et-vient permanent entre démonstration et pratique qui fait l'efficacité d'une formation Excel.</p>
<h3>L'équipement recommandé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Recommandation</th><th>Pourquoi</th></tr>
<tr><td>Ordinateur</td><td>PC Windows ou Mac avec Excel installé (Microsoft 365 ou Excel 2021 et plus récent)</td><td>Excel pour le web ne propose pas toutes les fonctionnalités vues (Power Query, macros) ; une tablette ne suffit pas</td></tr>
<tr><td>Écran</td><td>Idéalement deux écrans, ou un écran large</td><td>Un écran pour la visioconférence et la démonstration du formateur, un autre pour votre classeur ; à défaut, on alterne avec Alt+Tab</td></tr>
<tr><td>Connexion</td><td>Connexion Internet stable, filaire si possible</td><td>Le partage d'écran consomme de la bande passante ; une coupure fait perdre le fil de la démonstration</td></tr>
<tr><td>Son</td><td>Casque avec micro</td><td>Évite l'écho et permet de poser ses questions sans gêner le groupe</td></tr>
<tr><td>Caméra</td><td>Webcam activée de préférence</td><td>Le formateur voit si vous êtes perdu ; l'échange est plus naturel</td></tr>
<tr><td>Fichiers</td><td>Fichiers d'exercices enregistrés dans un dossier dédié, par exemple « Formation Excel 2026 »</td><td>Vous les retrouvez rapidement ; vous ne travaillez jamais directement dans un fichier de votre entreprise</td></tr>
</table>
<h3>Les fichiers d'exercices</h3>
<p>La veille de chaque journée, vous recevez par courriel les fichiers d'exercices de la journée. Chaque fichier est fourni en deux versions : une version « exercice » (par exemple « J1_Distrilux_Recherche_exercice.xlsx ») et, à la fin de la journée, une version « corrigé ». Avant la séance, téléchargez-les, enregistrez-les dans votre dossier et ouvrez-les une première fois pour vérifier qu'ils s'affichent correctement. Si un message « Mode protégé » apparaît dans une barre jaune en haut de la fenêtre, cliquez sur « Activer la modification » : ce mode s'applique par défaut aux fichiers reçus par courriel.</p>
<h3>L'émargement électronique</h3>
<p>Comme pour toute formation, la présence doit être attestée. À distance, la feuille papier est remplacée par un <strong>émargement électronique par demi-journée</strong> : au début de chaque matinée et de chaque après-midi, vous recevez un lien (courriel ou SMS) qui vous permet de signer depuis votre ordinateur ou votre téléphone. Le formateur vérifie en parallèle votre présence dans la visioconférence. Pensez à signer dès la réception du lien : une demi-journée non signée ne peut pas être attestée.</p>
<h3>Les règles de fonctionnement du groupe</h3>
<ul>
<li>Se connecter cinq minutes avant le début de chaque demi-journée pour vérifier le son et l'image.</li>
<li>Couper son micro quand on ne parle pas ; le rallumer pour intervenir, ou utiliser la fonction « lever la main ».</li>
<li>Poser ses questions au fil de l'eau : dans Excel, une incompréhension non levée à 10 h bloque tout l'après-midi.</li>
<li>Utiliser la messagerie de la visioconférence pour coller une formule qui ne fonctionne pas : le formateur la lit plus facilement qu'à l'oral.</li>
<li>Prévenir le formateur en cas de coupure ou d'absence, même courte.</li>
<li>Respecter les pauses : une le matin, une l'après-midi, en plus de la pause déjeuner de 12 h 30 à 13 h 30.</li>
</ul>
<h3>Partager son écran sans risque</h3>
<p>Quand vous partagez votre écran, partagez de préférence <strong>la fenêtre Excel</strong> plutôt que l'écran entier : vos courriels, notifications et autres documents restent ainsi invisibles pour le groupe. Fermez les classeurs de votre entreprise qui contiennent des données confidentielles avant la séance. Toutes les données utilisées pendant la formation sont fictives.</p>
<h3>Accessibilité</h3>
<p>Si vous êtes en situation de handicap ou si vous avez un besoin particulier (agrandissement de l'affichage, sous-titrage, rythme adapté, pauses supplémentaires), signalez-le avant la session au référent handicap de l'organisme : des aménagements sont possibles, par exemple l'envoi des supports à l'avance, l'utilisation du zoom d'Excel (Affichage > Zoom) ou la réduction du nombre de stagiaires.</p>
<blockquote><strong>Bonne pratique :</strong> la veille du jour 1, faites un test complet : ouverture du lien de visioconférence, son, image, partage de la fenêtre Excel et ouverture d'un fichier d'exercice. Les cinq premières minutes de la formation seront ainsi consacrées à Excel et non à la technique.</blockquote>
`,
      },
      {
        title: "1.3 – Vérifier sa version d'Excel et se repérer dans l'interface",
        content: `
<h3>Pourquoi la version compte</h3>
<p>Excel évolue régulièrement. Plusieurs fonctions étudiées dans cette formation, notamment RECHERCHEX, FILTRE, TRIER et UNIQUE, n'existent que dans Microsoft 365 et dans Excel 2021 ou les versions plus récentes. Si vous les tapez dans Excel 2016, la cellule affiche l'erreur #NOM?, signe qu'Excel ne reconnaît pas le nom de la fonction. Il est donc indispensable de connaître sa version avant de commencer.</p>
<h3>Comment connaître sa version</h3>
<ol>
<li>Ouvrez Excel, puis cliquez sur <strong>Fichier > Compte</strong> (ou Fichier > Aide dans certaines versions).</li>
<li>Dans la partie droite, lisez la mention « Informations sur le produit » : « Microsoft 365 », « Excel 2021 », « Excel 2019 »…</li>
<li>Cliquez sur « À propos d'Excel » pour connaître le numéro de version précis.</li>
</ol>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction ou outil</th><th>Microsoft 365 / Excel 2021 et +</th><th>Excel 2019</th><th>Excel 2016</th><th>Solution de remplacement</th></tr>
<tr><td>RECHERCHEX</td><td>Oui</td><td>Non</td><td>Non</td><td>INDEX + EQUIV (section 2.4)</td></tr>
<tr><td>SI.CONDITIONS, SI.MULTIPLE</td><td>Oui</td><td>Oui</td><td>Non (sauf abonnement)</td><td>SI imbriqués (section 2.6)</td></tr>
<tr><td>CONCAT, JOINDRE.TEXTE</td><td>Oui</td><td>Oui</td><td>Non (sauf abonnement)</td><td>CONCATENER ou opérateur &amp;</td></tr>
<tr><td>FILTRE, TRIER, UNIQUE</td><td>Oui</td><td>Non</td><td>Non</td><td>Filtre avancé, tri manuel, suppression des doublons</td></tr>
<tr><td>Power Query</td><td>Oui (Données > Obtenir des données)</td><td>Oui</td><td>Oui</td><td>Complément Power Query pour Excel 2010-2013</td></tr>
<tr><td>Tableaux croisés dynamiques, segments</td><td>Oui</td><td>Oui</td><td>Oui</td><td>–</td></tr>
<tr><td>Macros VBA</td><td>Oui (version de bureau)</td><td>Oui</td><td>Oui</td><td>Excel pour le web n'exécute pas le VBA</td></tr>
</table>
<h3>Le vocabulaire de base, pour parler la même langue</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Terme</th><th>Définition</th></tr>
<tr><td>Classeur</td><td>Le fichier Excel (.xlsx, ou .xlsm s'il contient des macros)</td></tr>
<tr><td>Feuille</td><td>Un onglet du classeur ; un classeur peut en contenir plusieurs</td></tr>
<tr><td>Cellule</td><td>L'intersection d'une colonne (lettre) et d'une ligne (numéro) : B4</td></tr>
<tr><td>Plage</td><td>Un ensemble de cellules contiguës, noté par ses coins : A2:D50</td></tr>
<tr><td>Ruban</td><td>La barre d'onglets en haut de la fenêtre (Accueil, Insertion, Formules, Données…)</td></tr>
<tr><td>Barre de formule</td><td>La zone au-dessus des colonnes où s'affiche et se modifie le contenu réel de la cellule active</td></tr>
<tr><td>Zone Nom</td><td>La petite zone à gauche de la barre de formule, qui affiche l'adresse ou le nom de la cellule active ; on peut y taper une adresse pour s'y rendre</td></tr>
<tr><td>Poignée de recopie</td><td>Le petit carré en bas à droite de la sélection, que l'on tire (ou double-clique) pour recopier une formule</td></tr>
<tr><td>Argument</td><td>Une information transmise à une fonction, entre parenthèses, séparée des autres par un point-virgule</td></tr>
<tr><td>Barre d'état</td><td>La barre tout en bas de la fenêtre, qui affiche notamment la somme, la moyenne et le nombre des cellules sélectionnées</td></tr>
</table>
<h3>Le séparateur d'arguments et le séparateur décimal</h3>
<p>Dans une version française d'Excel, les arguments d'une fonction sont séparés par un <strong>point-virgule</strong> et les décimales par une <strong>virgule</strong> : on écrit =ARRONDI(B2*0,055;2) et non =ROUND(B2*0.055,2). Ce point est essentiel quand vous recopiez une formule trouvée sur un site anglophone : il faut traduire le nom de la fonction (VLOOKUP devient RECHERCHEV, IF devient SI, IFERROR devient SIERREUR) et remplacer les virgules par des points-virgules. Dans ce support, toutes les formules sont écrites en syntaxe française.</p>
<h3>Lire l'aide intégrée d'une fonction</h3>
<p>Quand vous tapez =RECHERCHEX( dans une cellule, une info-bulle apparaît sous la barre de formule et indique la liste des arguments ; l'argument en cours est en gras, les arguments facultatifs sont entre crochets. Pour une aide plus détaillée, cliquez sur le bouton <strong>fx</strong> à gauche de la barre de formule : l'assistant Fonction affiche un champ par argument, une description et un aperçu du résultat. C'est un excellent moyen de construire une formule complexe pas à pas.</p>
<h3>Raccourcis de navigation à connaître dès maintenant</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Raccourci</th><th>Action</th></tr>
<tr><td>Ctrl + flèche</td><td>Aller à la dernière cellule remplie dans la direction de la flèche</td></tr>
<tr><td>Ctrl + Maj + flèche</td><td>Sélectionner jusqu'à la dernière cellule remplie</td></tr>
<tr><td>Ctrl + Origine / Ctrl + Fin</td><td>Aller en A1 / aller à la dernière cellule utilisée de la feuille</td></tr>
<tr><td>Ctrl + Page suivante / Page précédente</td><td>Passer à la feuille suivante / précédente</td></tr>
<tr><td>F2</td><td>Modifier la cellule active (et voir les plages utilisées par la formule, en couleur)</td></tr>
<tr><td>F4</td><td>En modification de formule : faire basculer la référence entre relative, absolue et mixte (section 1.5)</td></tr>
<tr><td>Ctrl + Z / Ctrl + Y</td><td>Annuler / rétablir</td></tr>
<tr><td>Alt + =</td><td>Insérer une somme automatique</td></tr>
<tr><td>Ctrl + ;</td><td>Insérer la date du jour (valeur fixe)</td></tr>
<tr><td>Ctrl + L</td><td>Mettre sous forme de tableau (version française ; Ctrl + T dans certaines versions)</td></tr>
</table>
<blockquote><strong>Attention :</strong> si vous travaillez avec une version 2016 ou 2019, ne vous découragez pas. Chaque fois qu'une fonction récente est présentée, l'équivalent compatible est donné. Vous pourrez réaliser tous les exercices ; certaines formules seront simplement un peu plus longues.</blockquote>
`,
      },
      {
        title: "1.4 – Le fil rouge : Distrilux, distributeur de fournitures de bureau",
        content: `
<h3>Présentation de l'entreprise</h3>
<p>Tous les exemples et exercices de la formation s'appuient sur une même entreprise, <strong>Distrilux</strong>. Il s'agit d'une PME <strong>fictive</strong> : son nom, ses salariés, ses clients et ses chiffres ont été inventés pour la formation. Travailler sur une seule entreprise pendant trois jours présente un avantage majeur : vous connaissez rapidement les données, vous pouvez donc vous concentrer sur les méthodes Excel plutôt que sur la compréhension d'un nouveau fichier à chaque exercice.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Distrilux (données fictives)</th></tr>
<tr><td>Activité</td><td>Distribution de fournitures de bureau, de consommables informatiques et de petit mobilier aux entreprises, administrations et professions libérales</td></tr>
<tr><td>Implantation</td><td>Colombes (Hauts-de-Seine) : bureaux et entrepôt de 1 800 m²</td></tr>
<tr><td>Effectif</td><td>38 salariés : direction, administration des ventes, 6 commerciaux, comptabilité et contrôle de gestion, entrepôt et livraison</td></tr>
<tr><td>Clientèle</td><td>Environ 1 200 clients professionnels actifs en Île-de-France</td></tr>
<tr><td>Catalogue</td><td>Environ 2 400 références réparties en 5 familles</td></tr>
<tr><td>Chiffre d'affaires 2025</td><td>6,4 millions d'euros hors taxes</td></tr>
<tr><td>Système d'information</td><td>Un logiciel de gestion commerciale qui permet des exports en CSV ou en Excel ; tout le reporting est fait dans Excel</td></tr>
</table>
<h3>Les personnes que vous allez croiser</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Personne (fictive)</th><th>Fonction</th><th>Ce qu'elle attend d'Excel</th></tr>
<tr><td>Laurent MERCIER</td><td>Dirigeant</td><td>Un tableau de bord mensuel sur une page : chiffre d'affaires, marge, évolution, meilleurs clients</td></tr>
<tr><td>Claire FONTAINE</td><td>Contrôleuse de gestion</td><td>Des fichiers fiables, sans ressaisie, qui se mettent à jour en un clic quand elle colle le nouvel export</td></tr>
<tr><td>Samia HADDAD</td><td>Assistante d'administration des ventes</td><td>Retrouver rapidement le prix, le stock ou le commercial d'un client ; éviter les erreurs de saisie dans les bons de commande</td></tr>
<tr><td>Bruno LEGRAND</td><td>Responsable logistique</td><td>Repérer les produits sous le seuil de réapprovisionnement et les retards de livraison</td></tr>
<tr><td>Nadia BENALI, Julien ROCHE, Sophie LEMAIRE, Marc DUVAL, Inès CARON, Thomas PERRIN</td><td>Commerciaux</td><td>Suivre leurs ventes par rapport à leur objectif et calculer leur commission</td></tr>
</table>
<h3>Les tables de données de Distrilux</h3>
<p>Le classeur de travail « Distrilux_Base.xlsx » contient quatre feuilles de données, extraites du logiciel de gestion commerciale. Retenez bien leur structure : elle reviendra dans tous les chapitres.</p>
<h4>Feuille « Produits » (extrait)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Réf</th><th>Désignation</th><th>Famille</th><th>Prix HT</th><th>Coût d'achat</th><th>Stock</th><th>Seuil</th></tr>
<tr><td>P101</td><td>Ramette papier A4 80 g</td><td>Papier</td><td>4,20 €</td><td>2,60 €</td><td>3 850</td><td>1 000</td></tr>
<tr><td>P102</td><td>Ramette papier A3 80 g</td><td>Papier</td><td>8,90 €</td><td>5,40 €</td><td>420</td><td>200</td></tr>
<tr><td>S201</td><td>Stylos bille bleus (boîte de 50)</td><td>Écriture</td><td>12,50 €</td><td>6,90 €</td><td>310</td><td>100</td></tr>
<tr><td>S202</td><td>Surligneurs (lot de 4)</td><td>Écriture</td><td>3,80 €</td><td>1,70 €</td><td>85</td><td>150</td></tr>
<tr><td>C301</td><td>Classeur à levier dos 80 mm</td><td>Classement</td><td>2,95 €</td><td>1,35 €</td><td>1 240</td><td>400</td></tr>
<tr><td>C302</td><td>Chemises cartonnées (paquet de 100)</td><td>Classement</td><td>9,60 €</td><td>4,80 €</td><td>160</td><td>120</td></tr>
<tr><td>E401</td><td>Toner laser noir</td><td>Consommables informatiques</td><td>64,00 €</td><td>41,00 €</td><td>48</td><td>60</td></tr>
<tr><td>E402</td><td>Clé USB 32 Go</td><td>Consommables informatiques</td><td>7,50 €</td><td>3,90 €</td><td>530</td><td>150</td></tr>
<tr><td>M501</td><td>Fauteuil de bureau ergonomique</td><td>Mobilier</td><td>189,00 €</td><td>112,00 €</td><td>22</td><td>10</td></tr>
<tr><td>M502</td><td>Caisson mobile 3 tiroirs</td><td>Mobilier</td><td>145,00 €</td><td>86,00 €</td><td>9</td><td>10</td></tr>
</table>
<h4>Feuille « Clients » (extrait)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Code client</th><th>Raison sociale</th><th>Ville</th><th>Département</th><th>Catégorie</th><th>Commercial</th></tr>
<tr><td>CL0012</td><td>Cabinet Arvel Avocats</td><td>Nanterre</td><td>92</td><td>B</td><td>Nadia BENALI</td></tr>
<tr><td>CL0047</td><td>Mairie de Bois-Joli</td><td>Bois-Joli</td><td>95</td><td>A</td><td>Julien ROCHE</td></tr>
<tr><td>CL0103</td><td>Optima Conseil</td><td>Paris</td><td>75</td><td>A</td><td>Sophie LEMAIRE</td></tr>
<tr><td>CL0158</td><td>Clinique vétérinaire des Tilleuls</td><td>Rueil-Malmaison</td><td>92</td><td>C</td><td>Nadia BENALI</td></tr>
<tr><td>CL0221</td><td>Transports Valmont</td><td>Gennevilliers</td><td>92</td><td>B</td><td>Marc DUVAL</td></tr>
<tr><td>CL0264</td><td>Lycée Paul-Ardent</td><td>Versailles</td><td>78</td><td>A</td><td>Inès CARON</td></tr>
<tr><td>CL0310</td><td>Studio Lumen Architecture</td><td>Paris</td><td>75</td><td>C</td><td>Thomas PERRIN</td></tr>
</table>
<p>Les catégories correspondent au potentiel annuel du client : A (plus de 20 000 € d'achats par an), B (de 5 000 à 20 000 €), C (moins de 5 000 €).</p>
<h4>Feuille « Ventes » (extrait)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N° commande</th><th>Date</th><th>Code client</th><th>Réf</th><th>Quantité</th><th>Prix unitaire HT</th><th>Remise</th><th>Commercial</th></tr>
<tr><td>CMD-26-0412</td><td>02/03/2026</td><td>CL0047</td><td>P101</td><td>250</td><td>4,20 €</td><td>8 %</td><td>Julien ROCHE</td></tr>
<tr><td>CMD-26-0413</td><td>02/03/2026</td><td>CL0012</td><td>E401</td><td>6</td><td>64,00 €</td><td>0 %</td><td>Nadia BENALI</td></tr>
<tr><td>CMD-26-0414</td><td>03/03/2026</td><td>CL0103</td><td>M501</td><td>12</td><td>189,00 €</td><td>5 %</td><td>Sophie LEMAIRE</td></tr>
<tr><td>CMD-26-0415</td><td>03/03/2026</td><td>CL0264</td><td>C301</td><td>400</td><td>2,95 €</td><td>10 %</td><td>Inès CARON</td></tr>
<tr><td>CMD-26-0416</td><td>04/03/2026</td><td>CL0221</td><td>S201</td><td>15</td><td>12,50 €</td><td>3 %</td><td>Marc DUVAL</td></tr>
</table>
<p>La feuille « Ventes » complète compte environ 9 600 lignes pour l'année 2025 et le premier semestre 2026 : une ligne par produit commandé. C'est la table « de faits » qui sera analysée par les tableaux croisés dynamiques du chapitre 5.</p>
<h4>Feuille « Commerciaux »</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Commercial</th><th>Secteur</th><th>Objectif annuel 2026 (HT)</th></tr>
<tr><td>Nadia BENALI</td><td>Hauts-de-Seine Nord</td><td>1 050 000 €</td></tr>
<tr><td>Julien ROCHE</td><td>Val-d'Oise</td><td>980 000 €</td></tr>
<tr><td>Sophie LEMAIRE</td><td>Paris Ouest</td><td>1 200 000 €</td></tr>
<tr><td>Marc DUVAL</td><td>Hauts-de-Seine Sud</td><td>1 000 000 €</td></tr>
<tr><td>Inès CARON</td><td>Yvelines</td><td>1 100 000 €</td></tr>
<tr><td>Thomas PERRIN</td><td>Paris Est</td><td>1 120 000 €</td></tr>
</table>
<h3>Les problèmes actuels de Distrilux</h3>
<p>Claire FONTAINE, la contrôleuse de gestion, a dressé la liste des difficultés qu'elle rencontre chaque mois. Elles serviront de fil conducteur à la formation :</p>
<ol>
<li>Pour calculer le chiffre d'affaires par famille, elle recopie à la main la famille de chaque produit dans la feuille Ventes (chapitres 2 et 3).</li>
<li>Les formules RECHERCHEV du fichier de commissions renvoient des erreurs #N/A depuis que quelqu'un a inséré une colonne (chapitre 2).</li>
<li>Les noms de clients sont saisis de plusieurs façons (« OPTIMA CONSEIL », « Optima conseil », « Optima Conseil ») (chapitres 3 et 4).</li>
<li>Le rapport mensuel prend une journée entière : copier l'export, refaire les totaux, refaire les graphiques (chapitres 4 à 6).</li>
<li>Chaque mois, les mêmes mises en forme sont refaites à la main (chapitre 7).</li>
</ol>
<blockquote><strong>À retenir</strong><br />Distrilux et toutes ses données sont fictifs. Les situations décrites sont en revanche très courantes : si vous reconnaissez l'un de ces problèmes dans votre propre entreprise, notez-le, nous y reviendrons lors du bilan.</blockquote>
`,
      },
      {
        title: "1.5 – Références relatives, absolues et mixtes",
        content: `
<h3>Le principe de la recopie</h3>
<p>La force d'Excel est de pouvoir écrire une formule une seule fois puis de la recopier sur des centaines de lignes. Quand vous recopiez une formule, Excel <strong>adapte</strong> les références qu'elle contient : une formule =E2*F2 écrite en ligne 2 devient =E3*F3 en ligne 3, =E4*F4 en ligne 4, etc. Ce comportement par défaut s'appelle la <strong>référence relative</strong> : Excel ne retient pas « la cellule E2 » mais « la cellule située deux colonnes à gauche, sur la même ligne ».</p>
<h3>Le problème : une cellule qui ne doit pas bouger</h3>
<p>Dans la feuille Ventes, Claire veut calculer le montant TTC de chaque ligne. Le taux de TVA (20 %) est saisi une seule fois, dans la cellule L1. Elle écrit en M2 : =J2*(1+L1). Le résultat est juste en ligne 2. Mais après recopie, la ligne 3 contient =J3*(1+L2), la ligne 4 =J4*(1+L3)… Les cellules L2, L3 sont vides : Excel les considère comme nulles et le TTC devient égal au HT. L'erreur est silencieuse : aucun message, seulement des chiffres faux.</p>
<h3>La solution : la référence absolue</h3>
<p>Pour qu'une référence ne bouge pas lors de la recopie, on la « fige » avec le symbole dollar : <strong>$L$1</strong>. La formule correcte est =J2*(1+$L$1). Après recopie, toutes les lignes pointent vers L1.</p>
<p>Pour poser les dollars sans les taper : en mode modification de formule, placez le curseur sur la référence et appuyez sur <strong>F4</strong>. Chaque appui fait passer à l'état suivant :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Appui sur F4</th><th>Écriture</th><th>Type</th><th>Comportement à la recopie</th></tr>
<tr><td>Aucun</td><td>L1</td><td>Relative</td><td>La colonne et la ligne changent</td></tr>
<tr><td>1 fois</td><td>$L$1</td><td>Absolue</td><td>Rien ne change</td></tr>
<tr><td>2 fois</td><td>L$1</td><td>Mixte (ligne figée)</td><td>La colonne change, la ligne reste 1</td></tr>
<tr><td>3 fois</td><td>$L1</td><td>Mixte (colonne figée)</td><td>La colonne reste L, la ligne change</td></tr>
<tr><td>4 fois</td><td>L1</td><td>Relative</td><td>Retour à l'état initial</td></tr>
</table>
<p>Sur un ordinateur portable, la touche F4 peut nécessiter d'appuyer en même temps sur la touche Fn.</p>
<h3>La référence mixte : le tableau à double entrée</h3>
<p>La référence mixte est la plus subtile et la plus puissante. Exemple : Samia veut une grille des prix remisés. En colonne A (A3:A12), les prix des 10 produits ; en ligne 2 (B2:F2), les taux de remise 0 %, 3 %, 5 %, 8 %, 10 %. Elle veut remplir B3:F12 avec une seule formule.</p>
<ul>
<li>Le prix est toujours en colonne A, mais sa ligne varie : on fige la colonne, <strong>$A3</strong>.</li>
<li>Le taux est toujours en ligne 2, mais sa colonne varie : on fige la ligne, <strong>B$2</strong>.</li>
</ul>
<p>Formule en B3 : <strong>=$A3*(1-B$2)</strong>, puis recopie vers la droite et vers le bas. En F12, la formule devient =$A12*(1-F$2) : le prix de la ligne 12 avec la remise de la colonne F. Une seule formule remplit les 50 cellules.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Prix HT</th><th>0 %</th><th>3 %</th><th>5 %</th><th>8 %</th><th>10 %</th></tr>
<tr><td>4,20 €</td><td>4,20 €</td><td>4,07 €</td><td>3,99 €</td><td>3,86 €</td><td>3,78 €</td></tr>
<tr><td>12,50 €</td><td>12,50 €</td><td>12,13 €</td><td>11,88 €</td><td>11,50 €</td><td>11,25 €</td></tr>
<tr><td>64,00 €</td><td>64,00 €</td><td>62,08 €</td><td>60,80 €</td><td>58,88 €</td><td>57,60 €</td></tr>
<tr><td>189,00 €</td><td>189,00 €</td><td>183,33 €</td><td>179,55 €</td><td>173,88 €</td><td>170,10 €</td></tr>
</table>
<h3>Les références vers une autre feuille</h3>
<p>Une formule peut utiliser une cellule d'une autre feuille : le nom de la feuille est suivi d'un point d'exclamation, par exemple =Paramètres!B2. Si le nom de la feuille contient un espace ou un caractère spécial, Excel l'entoure d'apostrophes : ='Taux de TVA'!B2. Le plus simple est de ne jamais taper ces références : commencez la formule, cliquez sur l'onglet de la feuille, cliquez sur la cellule, et Excel écrit la référence pour vous. Les dollars s'ajoutent ensuite avec F4.</p>
<h3>Les plages complètes et la recopie rapide</h3>
<p>Pour recopier une formule jusqu'au bas d'une liste, double-cliquez sur la poignée de recopie : Excel s'arrête à la dernière ligne remplie de la colonne voisine. Attention : s'il y a une cellule vide dans la colonne voisine, la recopie s'arrête avant la fin. Vérifiez toujours la dernière ligne avec Ctrl + flèche bas. Autre méthode : sélectionnez la cellule de la formule et la plage de destination, puis Ctrl + D (recopier vers le bas) ou Ctrl + R (recopier vers la droite).</p>
<h3>Pièges fréquents</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Piège</th><th>Symptôme</th><th>Correction</th></tr>
<tr><td>Oublier le $ sur un paramètre</td><td>Résultats justes en première ligne, faux ensuite (souvent des zéros)</td><td>F2 sur une cellule du bas pour voir où pointe la formule ; ajouter $ avec F4</td></tr>
<tr><td>Mettre des $ partout « par sécurité »</td><td>Toutes les lignes affichent le même résultat que la première</td><td>Ne figer que ce qui ne doit pas bouger</td></tr>
<tr><td>Se tromper de référence mixte</td><td>Tableau à double entrée juste sur la première ligne ou la première colonne seulement</td><td>Se demander pour chaque référence : « Qu'est-ce qui doit rester fixe, la colonne ou la ligne ? »</td></tr>
<tr><td>Écrire le taux en dur dans la formule (=J2*1,2)</td><td>Le jour où le taux change, il faut retrouver toutes les formules</td><td>Placer les paramètres dans des cellules dédiées, idéalement nommées (section 1.6)</td></tr>
</table>
<blockquote><strong>Astuce :</strong> pour vérifier une formule recopiée, sélectionnez une cellule au milieu de la colonne et appuyez sur F2. Les plages utilisées s'encadrent en couleur dans la feuille : vous voyez immédiatement si la formule pointe au bon endroit. Appuyez sur Échap pour sortir sans rien modifier.</blockquote>
`,
      },
      {
        title: "1.6 – Nommer des cellules et des plages",
        content: `
<h3>Pourquoi nommer</h3>
<p>Comparez ces deux formules qui calculent la même chose :</p>
<ul>
<li>=J2*(1+Paramètres!$B$2)</li>
<li>=J2*(1+TauxTVA)</li>
</ul>
<p>La seconde se lit comme une phrase. Un <strong>nom défini</strong> est une étiquette que l'on attribue à une cellule, à une plage ou à une valeur constante. Un nom est toujours absolu : inutile d'ajouter des dollars. Il est utilisable dans toutes les feuilles du classeur, il rend les formules plus lisibles et il évite les erreurs de recopie.</p>
<h3>Trois façons de créer un nom</h3>
<h4>1. Par la Zone Nom (la plus rapide)</h4>
<ol>
<li>Sélectionnez la cellule B2 de la feuille Paramètres (le taux de TVA, 20 %).</li>
<li>Cliquez dans la Zone Nom, à gauche de la barre de formule (elle affiche « B2 »).</li>
<li>Tapez TauxTVA puis appuyez sur <strong>Entrée</strong>. Sans la touche Entrée, le nom n'est pas créé.</li>
</ol>
<h4>2. Par le menu Formules > Définir un nom</h4>
<p>La boîte de dialogue permet de préciser le nom, l'étendue (le classeur entier ou une seule feuille), un commentaire et la plage concernée (« Fait référence à »). C'est la méthode à privilégier pour documenter un nom.</p>
<h4>3. À partir des étiquettes : Formules > Créer à partir de la sélection</h4>
<p>Sélectionnez une plage avec ses titres, par exemple A1:B5 de la feuille Paramètres (colonne A : libellés, colonne B : valeurs), puis <strong>Formules > Créer à partir de la sélection</strong> (raccourci Ctrl + Maj + F3) et cochez « Colonne de gauche ». Excel crée d'un coup un nom par ligne, à partir des libellés. Les espaces sont remplacés par des tirets bas : « Taux TVA » devient Taux_TVA.</p>
<h3>Les règles de nommage</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Règle</th><th>Correct</th><th>Incorrect</th></tr>
<tr><td>Commencer par une lettre, un tiret bas ou une barre oblique inverse</td><td>TauxTVA, _Seuil</td><td>2026_Objectif</td></tr>
<tr><td>Pas d'espace</td><td>Taux_Remise</td><td>Taux Remise</td></tr>
<tr><td>Ne pas ressembler à une adresse de cellule</td><td>TVA_Normale</td><td>TVA1 (c'est une cellule de la colonne TVA), R1C1</td></tr>
<tr><td>255 caractères maximum, majuscules et minuscules non distinguées</td><td>ObjectifAnnuel</td><td>–</td></tr>
<tr><td>Unique dans son étendue</td><td>–</td><td>Deux noms « Seuil » au niveau du classeur</td></tr>
</table>
<p>Adoptez une convention et tenez-vous-y. Chez Distrilux, on décide par exemple : les paramètres commencent par une majuscule sans préfixe (TauxTVA, SeuilAlerte), les plages de données commencent par « pl_ » (pl_Produits), les tableaux structurés par « T_ » (T_Ventes, voir chapitre 4).</p>
<h3>Le Gestionnaire de noms</h3>
<p><strong>Formules > Gestionnaire de noms</strong> (raccourci Ctrl + F3) liste tous les noms du classeur, leur valeur, la plage à laquelle ils font référence, leur étendue et leur commentaire. On y modifie, supprime ou filtre les noms. Un nom dont la référence affiche #REF! pointe vers une zone supprimée : il faut le corriger ou le supprimer. Prenez l'habitude d'y jeter un œil quand vous héritez d'un classeur : des dizaines de noms obsolètes sont souvent le signe d'un fichier qui a été copié et recopié.</p>
<h3>Utiliser un nom dans une formule</h3>
<ul>
<li>En tapant le nom : dès les premières lettres, Excel le propose dans la liste de saisie semi-automatique (icône d'étiquette) ; appuyez sur Tab pour le valider.</li>
<li>Par <strong>Formules > Utiliser dans la formule</strong>, qui affiche la liste des noms.</li>
<li>Par F3 pendant la saisie d'une formule, qui ouvre la fenêtre « Coller un nom ».</li>
</ul>
<h3>Nommer une plage pour une recherche</h3>
<p>Un nom peut désigner une plage entière. Si l'on nomme pl_Ref la plage Produits!$A$2:$A$2401 et pl_Prix la plage Produits!$D$2:$D$2401, la recherche du prix d'un produit s'écrit =RECHERCHEX(D2;pl_Ref;pl_Prix). Limite importante : une plage nommée classique ne s'agrandit pas quand on ajoute des produits en ligne 2402. C'est pourquoi, au chapitre 4, nous lui préférerons les tableaux structurés, qui s'étendent automatiquement.</p>
<h3>Nommer une constante</h3>
<p>Un nom peut aussi contenir une valeur qui n'est stockée dans aucune cellule : dans Formules > Définir un nom, tapez Nom : TauxTVA et Fait référence à : =0,2. C'est pratique pour une valeur réellement fixe, mais moins transparent qu'une cellule visible dans une feuille Paramètres. Chez Distrilux, on préfère une feuille Paramètres visible, que tout le monde peut consulter.</p>
<blockquote><strong>Astuce :</strong> pour obtenir la liste de tous les noms avec leur référence directement dans une feuille (utile pour documenter un classeur), placez-vous dans une zone vide, appuyez sur F3 puis cliquez sur « Coller une liste ».</blockquote>
`,
      },
      {
        title: "1.7 – Types de données et bonnes pratiques d'un classeur fiable",
        content: `
<h3>Ce qu'Excel stocke vraiment dans une cellule</h3>
<p>Une cellule contient l'une de ces quatre choses : un <strong>nombre</strong>, un <strong>texte</strong>, une <strong>valeur logique</strong> (VRAI ou FAUX) ou une <strong>erreur</strong> (#N/A, #VALEUR!, #DIV/0!…). Une formule renvoie elle aussi l'un de ces quatre types. Ce que vous voyez à l'écran n'est que l'<strong>affichage</strong>, piloté par le format de cellule. Par défaut, Excel aligne les nombres à droite et les textes à gauche : c'est un premier indice précieux.</p>
<h3>Les dates sont des nombres</h3>
<p>Pour Excel, une date est un nombre entier : le nombre de jours écoulés depuis le 1er janvier 1900 (qui vaut 1). Le 14 septembre 2026 vaut 46279 ; le lendemain vaut 46280. Une heure est une fraction de jour : 12 h 00 vaut 0,5. C'est ce qui permet de calculer un écart entre deux dates par simple soustraction : =C2-B2 donne un nombre de jours. Si une date s'affiche sous forme de nombre (46279), il suffit de lui appliquer un format Date (Accueil > Nombre > Date courte). Inversement, si une soustraction de dates affiche une date bizarre comme « 14/01/1900 », c'est que le résultat (14 jours) a hérité d'un format Date : appliquez le format Standard.</p>
<h3>Le piège des nombres stockés comme du texte</h3>
<p>Les exports de logiciels de gestion produisent souvent des nombres ou des dates qu'Excel considère comme du texte : ils sont alignés à gauche, un petit triangle vert apparaît dans l'angle de la cellule, et la barre d'état n'affiche que « Nb » au lieu de « Somme » quand on les sélectionne. Conséquences : SOMME les ignore (le total est faux sans message d'erreur), les tris sont alphabétiques (« 100 » avant « 25 ») et les recherches échouent (le texte « 101 » n'est pas égal au nombre 101).</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Méthode de conversion</th><th>Comment faire</th><th>Quand l'utiliser</th></tr>
<tr><td>Le losange d'avertissement</td><td>Sélectionner les cellules, cliquer sur le losange jaune puis « Convertir en nombre »</td><td>Quelques dizaines de cellules</td></tr>
<tr><td>Convertir</td><td>Sélectionner la colonne, Données > Convertir, cliquer directement sur Terminer</td><td>Une colonne entière, très rapide, fonctionne aussi pour les dates au format jj/mm/aaaa</td></tr>
<tr><td>Collage spécial Multiplication</td><td>Copier une cellule contenant 1, sélectionner la plage, Collage spécial (Ctrl + Alt + V) > Multiplication</td><td>Plusieurs colonnes à la fois</td></tr>
<tr><td>Fonction CNUM</td><td>=CNUM(A2) dans une colonne voisine</td><td>Quand les données sont réimportées régulièrement (ou Power Query, chapitre 4)</td></tr>
</table>
<h3>Organiser une base de données exploitable</h3>
<p>Les fonctions de recherche, les tableaux croisés dynamiques et Power Query exigent tous une chose : des données <strong>organisées en liste</strong>. Chez Distrilux, la feuille Ventes respecte ces règles ; c'est ce qui permettra de l'analyser en quelques clics.</p>
<ol>
<li><strong>Une ligne d'en-têtes unique</strong>, en ligne 1, avec un titre explicite et différent par colonne. Pas de titres sur deux lignes, pas de cellules fusionnées.</li>
<li><strong>Une ligne = un enregistrement</strong> (une ligne de commande), <strong>une colonne = une information</strong> (la date, le client, la quantité).</li>
<li><strong>Un seul type de donnée par colonne</strong> : que des dates dans la colonne Date, que des nombres dans la colonne Quantité. Jamais « 12 boîtes » mais 12, avec l'unité dans l'en-tête.</li>
<li><strong>Pas de lignes ni de colonnes vides</strong> au milieu des données : Excel s'en sert pour détecter la fin de la liste.</li>
<li><strong>Pas de sous-totaux ni de lignes de total</strong> dans la liste : les totaux se calculent ailleurs (TCD, formules).</li>
<li><strong>Pas d'information portée par la couleur seule</strong> : une ligne surlignée en jaune « parce que le client a payé » est invisible pour les formules ; créez une colonne Statut.</li>
<li><strong>Des données « à plat »</strong> : pas un onglet par mois ou par commercial, mais une seule table avec une colonne Mois ou Commercial. Douze onglets mensuels obligent à écrire douze formules ; une seule table se filtre et se croise.</li>
</ol>
<h3>Séparer données, paramètres et restitutions</h3>
<p>Un classeur fiable sépare clairement trois types de feuilles :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type de feuille</th><th>Contenu chez Distrilux</th><th>Règle</th></tr>
<tr><td>Données</td><td>Ventes, Clients, Produits, Commerciaux</td><td>On colle ou on importe, on ne calcule pas de totaux, on ne met pas en forme à la main</td></tr>
<tr><td>Paramètres</td><td>Taux de TVA, barème de commissions, seuils, objectifs, liste des familles</td><td>Une valeur à un seul endroit, nommée, avec un libellé et une date de mise à jour</td></tr>
<tr><td>Restitutions</td><td>Calculs, TCD, tableau de bord</td><td>Uniquement des formules et des TCD qui lisent les données et les paramètres ; aucune saisie</td></tr>
</table>
<p>On ajoute souvent une feuille « Lisez-moi » en tête : objet du classeur, auteur, date de mise à jour, source des données, mode d'emploi de la mise à jour mensuelle. Les onglets peuvent être colorés par type (clic droit sur l'onglet > Couleur d'onglet) : bleu pour les données, orange pour les paramètres, vert pour les restitutions.</p>
<h3>Les colonnes calculées de la feuille Ventes</h3>
<p>Dans le fichier d'exercice, la feuille Ventes contient, à droite des colonnes extraites du logiciel (A à H), deux colonnes calculées : <strong>I « Montant brut HT »</strong> =E2*F2 (quantité × prix unitaire) et <strong>J « Montant net HT »</strong> =I2*(1-G2) (après remise). Pour la commande CMD-26-0412 : 250 × 4,20 = 1 050,00 € brut, puis 1 050,00 × (1 − 8 %) = 966,00 € net. Ces colonnes seront complétées au chapitre 2 par la famille et le coût d'achat de chaque produit, retrouvés par recherche.</p>
<h3>Dix bonnes pratiques de construction</h3>
<ol>
<li>Ne jamais écrire une valeur « en dur » dans une formule si elle peut changer (taux, seuil, objectif).</li>
<li>Une formule par colonne, identique de haut en bas : pas de ligne « corrigée à la main ».</li>
<li>Préférer plusieurs colonnes intermédiaires simples à une formule géante illisible.</li>
<li>Nommer les paramètres et les plages clés.</li>
<li>Éviter les cellules fusionnées dans les zones de données (utiliser « Centrer sur plusieurs colonnes » dans Format de cellule > Alignement pour les titres).</li>
<li>Garder les totaux de contrôle visibles : nombre de lignes, somme des montants, à comparer avec le logiciel source.</li>
<li>Enregistrer régulièrement et versionner (Distrilux_Reporting_2026-09_v2.xlsx), ou utiliser l'historique des versions de OneDrive ou SharePoint.</li>
<li>Documenter dans une feuille Lisez-moi et dans des commentaires (Révision > Nouvelle note).</li>
<li>Tester une formule sur un cas que l'on sait calculer de tête avant de la recopier.</li>
<li>Faire relire un classeur important par un collègue : quatre yeux valent mieux que deux.</li>
</ol>
<h3>Afficher les formules et repérer les incohérences</h3>
<p>Le menu <strong>Formules > Afficher les formules</strong> (raccourci Ctrl + \` sur un clavier QWERTY) remplace les résultats par les formules dans toute la feuille : une formule différente des autres saute aux yeux. Le menu <strong>Accueil > Rechercher et sélectionner > Atteindre (F5) > Cellules</strong> permet aussi de sélectionner d'un coup toutes les constantes ou toutes les formules d'une zone, pour vérifier qu'aucune valeur n'a été tapée à la place d'une formule.</p>
<blockquote><strong>À retenir</strong><br />Avant d'apprendre une seule fonction avancée, retenez ceci : 80 % des erreurs dans les classeurs viennent de données mal organisées (textes à la place de nombres, cellules fusionnées, totaux dans la liste) et de références mal figées, pas d'une mauvaise connaissance des fonctions.</blockquote>
`,
      },
      {
        title: "1.8 – Quiz de fin de chapitre",
        content: `
<p>Répondez aux questions, puis consultez le corrigé.</p>
<ol>
<li><strong>La formation « Excel perfectionnement : fonctions avancées, tableaux croisés dynamiques et tableaux de bord – 21 h » se conclut par :</strong><br />A. Une certification enregistrée au répertoire spécifique<br />B. Un diplôme d'État<br />C. Une attestation de fin de formation mentionnant les résultats de l'évaluation interne<br />D. Aucun document</li>
<li><strong>Pendant la classe virtuelle, la présence est attestée par :</strong><br />A. Une feuille papier envoyée par courrier à la fin de la formation<br />B. Un émargement électronique par demi-journée<br />C. Une simple déclaration sur l'honneur<br />D. Rien, la visioconférence suffit</li>
<li><strong>Vous tapez =RECHERCHEX(D2;A:A;B:B) et Excel affiche #NOM?. La cause la plus probable est :</strong><br />A. La valeur cherchée n'existe pas<br />B. Votre version d'Excel ne connaît pas la fonction RECHERCHEX<br />C. La colonne B est vide<br />D. Il manque des dollars</li>
<li><strong>Dans une version française d'Excel, les arguments d'une fonction sont séparés par :</strong><br />A. Une virgule<br />B. Un point<br />C. Un point-virgule<br />D. Un espace</li>
<li><strong>La formule =$A3*(1-B$2) est recopiée de B3 vers D7. Elle devient :</strong><br />A. =$A3*(1-D$2)<br />B. =$A7*(1-D$2)<br />C. =$A7*(1-B$2)<br />D. =$A3*(1-B$6)</li>
<li><strong>Vous appuyez deux fois sur F4 sur la référence L1 en cours de saisie. Vous obtenez :</strong><br />A. $L$1<br />B. L$1<br />C. $L1<br />D. L1</li>
<li><strong>Lequel de ces noms définis est valide ?</strong><br />A. Taux Remise<br />B. 2026_Objectif<br />C. TVA1<br />D. Taux_Remise</li>
<li><strong>Une colonne de quantités est alignée à gauche avec de petits triangles verts, et SOMME renvoie 0. Que se passe-t-il ?</strong><br />A. La colonne est protégée<br />B. Les nombres sont stockés comme du texte<br />C. Le calcul est en mode manuel<br />D. Les cellules sont fusionnées</li>
<li><strong>Pour suivre les ventes mensuelles, la meilleure organisation est :</strong><br />A. Un onglet par mois<br />B. Une seule table avec une colonne Date<br />C. Un classeur par mois<br />D. Une table par commercial, avec les mois en colonnes et des sous-totaux</li>
<li><strong>Quel raccourci ouvre le Gestionnaire de noms ?</strong><br />A. Ctrl + F3<br />B. Ctrl + L<br />C. F2<br />D. Alt + =</li>
</ol>
<h4>Corrigé</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>C</td><td>La formation est non certifiante : l'évaluation est interne et l'attestation précise les objectifs, la nature, la durée et les résultats de l'évaluation des acquis.</td></tr>
<tr><td>2</td><td>B</td><td>À distance, chaque demi-journée est signée électroniquement, en complément du contrôle de connexion par le formateur.</td></tr>
<tr><td>3</td><td>B</td><td>#NOM? signale un nom de fonction inconnu. RECHERCHEX n'existe qu'à partir d'Excel 2021 et dans Microsoft 365 ; si la valeur cherchée était absente, on obtiendrait #N/A.</td></tr>
<tr><td>4</td><td>C</td><td>Point-virgule pour séparer les arguments, virgule pour les décimales.</td></tr>
<tr><td>5</td><td>B</td><td>On descend de 4 lignes et on se décale de 2 colonnes : $A3 garde la colonne A mais sa ligne devient 7 ; B$2 garde la ligne 2 mais sa colonne devient D.</td></tr>
<tr><td>6</td><td>B</td><td>Premier appui : $L$1 ; deuxième : L$1 ; troisième : $L1 ; quatrième : retour à L1.</td></tr>
<tr><td>7</td><td>D</td><td>Pas d'espace (A), pas de chiffre au début (B), pas de nom ressemblant à une adresse de cellule (C : TVA1 est une cellule).</td></tr>
<tr><td>8</td><td>B</td><td>Alignement à gauche, triangle vert et somme nulle : les nombres sont du texte. On les convertit par Données > Convertir ou par le losange d'avertissement.</td></tr>
<tr><td>9</td><td>B</td><td>Des données à plat dans une seule table se filtrent, se croisent et se regroupent par mois dans un TCD ; les onglets mensuels multiplient les formules et les risques d'erreur.</td></tr>
<tr><td>10</td><td>A</td><td>Ctrl + F3 ouvre le Gestionnaire de noms ; Ctrl + Maj + F3 crée des noms à partir de la sélection.</td></tr>
</table>
`,
      },
      {
        title: "1.9 – Cas pratique : remettre d'aplomb le fichier de prix de Distrilux",
        content: `
<h3>Contexte</h3>
<p>Samia HADDAD utilise un fichier « Grille_tarifaire.xlsx » hérité de son prédécesseur pour préparer les devis. Claire FONTAINE lui signale plusieurs anomalies dans les devis envoyés le mois dernier. Voici l'état du fichier (feuille unique « Tarifs ») :</p>
<ul>
<li>En A1, le titre « GRILLE TARIFAIRE 2026 » est fusionné sur A1:H1 ; les en-têtes sont en ligne 3.</li>
<li>Colonne A : Réf ; colonne B : Désignation ; colonne C : Prix HT. Les prix ont été collés depuis un export : ils sont alignés à gauche et portent un triangle vert.</li>
<li>Colonne D : « Prix TTC » avec la formule =C4*1,2 en D4, recopiée jusqu'en D13.</li>
<li>Colonnes E à H : prix remisés à 3 %, 5 %, 8 % et 10 %. Les taux sont en E3:H3 (« 3 % », « 5 % »…). En E4, la formule est =C4*(1-E3), recopiée sur E4:H13.</li>
<li>Entre les lignes 8 et 9, une ligne vide sépare « Papier et écriture » de « Classement et mobilier ».</li>
<li>En C15, la formule =SOMME(C4:C13) affiche 0.</li>
</ul>
<h3>Consigne</h3>
<ol>
<li>Expliquez pourquoi le total de C15 affiche 0 et comment le corriger.</li>
<li>Expliquez pourquoi les prix remisés sont justes en ligne 4 et faux ensuite, puis donnez la formule correcte à écrire en E4.</li>
<li>Le taux de TVA est écrit « en dur » dans la colonne D. Proposez une organisation plus fiable et la formule correspondante.</li>
<li>Listez les autres défauts d'organisation du fichier et proposez une correction pour chacun.</li>
<li>Calculez le prix remisé à 8 % du toner E401 (64,00 € HT) et du fauteuil M501 (189,00 € HT), puis leur prix TTC après remise.</li>
</ol>
<h3>Corrigé détaillé</h3>
<h4>1. Le total à zéro</h4>
<p>Les prix ont été collés depuis un export et sont stockés comme du texte : la fonction SOMME ignore les cellules contenant du texte, d'où le total nul. Correction : sélectionner C4:C13 et cliquer sur le losange d'avertissement > « Convertir en nombre », ou sélectionner la colonne C puis Données > Convertir > Terminer. Le total se recalcule aussitôt. Vérification : en sélectionnant C4:C13, la barre d'état doit afficher « Somme » et non plus seulement « Nb ».</p>
<h4>2. Les prix remisés faux</h4>
<p>La formule =C4*(1-E3) utilise des références relatives. Recopiée vers le bas, elle devient =C5*(1-E4), puis =C6*(1-E5)… : le taux n'est plus lu en ligne 3 mais dans les cellules de prix remisés elles-mêmes, d'où des résultats absurdes. Recopiée vers la droite, elle devient =D4*(1-F3) : le prix n'est plus lu en colonne C mais dans la colonne D (prix TTC). Il faut une référence mixte : colonne C figée pour le prix, ligne 3 figée pour le taux.</p>
<blockquote>Formule correcte en E4 : =$C4*(1-E$3), recopiée sur E4:H13.</blockquote>
<h4>3. La TVA écrite en dur</h4>
<p>On crée une feuille Paramètres, avec en A2 le libellé « Taux de TVA » et en B2 la valeur 20 %, puis on nomme B2 TauxTVA (Zone Nom, ou Formules > Définir un nom). La formule de D4 devient =C4*(1+TauxTVA), recopiée jusqu'en D13. Si le taux change, une seule cellule est à modifier. On peut faire de même avec les taux de remise, en les plaçant dans la feuille Paramètres.</p>
<h4>4. Les autres défauts</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Défaut</th><th>Risque</th><th>Correction</th></tr>
<tr><td>Titre fusionné en A1:H1 et en-têtes en ligne 3</td><td>Les outils (tri, tableau structuré, TCD) détectent mal la zone de données</td><td>Supprimer la fusion (Centrer sur plusieurs colonnes si l'on tient au titre) ou placer le titre dans l'en-tête de page ; idéalement, en-têtes en ligne 1</td></tr>
<tr><td>Ligne vide entre les familles</td><td>Un tri ou un filtre ne prend en compte que la première partie de la liste ; la recopie par double-clic s'arrête à la ligne vide</td><td>Supprimer la ligne vide et ajouter une colonne Famille</td></tr>
<tr><td>Taux de remise saisis comme texte « 3 % » s'ils viennent d'un export</td><td>#VALEUR! ou calculs faux</td><td>Vérifier qu'il s'agit de nombres au format pourcentage (0,03 affiché 3 %)</td></tr>
<tr><td>Aucune date de mise à jour ni source</td><td>Utilisation d'un tarif périmé dans un devis</td><td>Ajouter une feuille Lisez-moi ou une cellule « Tarif en vigueur au … »</td></tr>
</table>
<h4>5. Les calculs</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Produit</th><th>Prix HT</th><th>Prix remisé 8 % HT</th><th>Prix remisé TTC</th></tr>
<tr><td>E401 Toner laser noir</td><td>64,00 €</td><td>64,00 × 0,92 = 58,88 €</td><td>58,88 × 1,2 = 70,66 € (70,656 arrondi)</td></tr>
<tr><td>M501 Fauteuil de bureau ergonomique</td><td>189,00 €</td><td>189,00 × 0,92 = 173,88 €</td><td>173,88 × 1,2 = 208,66 € (208,656 arrondi)</td></tr>
</table>
<p>Remarque : Excel affiche 70,66 € avec un format monétaire à deux décimales, mais garde 70,656 en mémoire. Pour un devis, on arrondit explicitement le résultat avec =ARRONDI(calcul;2), afin que la somme des lignes corresponde exactement au total facturé.</p>
<h3>Ce que le formateur évaluera</h3>
<p>Le formateur vérifiera que vous savez diagnostiquer un nombre stocké comme du texte, choisir le bon type de référence (relative, absolue, mixte), sortir un paramètre d'une formule pour le placer dans une cellule nommée et identifier les défauts d'organisation qui empêchent d'exploiter une liste. Ces critères préparent directement la compétence C1 et figurent dans la grille de l'évaluation finale du jour 3.</p>
`,
      },
    ],
  },
  {
    title: "Chapitre 2 – Fonctions de recherche et fonctions logiques (C1)",
    description: "Retrouver automatiquement une information dans une autre table avec RECHERCHEX et INDEX/EQUIV, comprendre les limites de RECHERCHEV pour savoir corriger les fichiers existants, utiliser les correspondances approximatives pour appliquer un barème, puis écrire des tests logiques fiables avec SI, ET, OU, NON, SI imbriqués, SI.CONDITIONS et SI.MULTIPLE, appliqués aux ventes, aux stocks et aux commissions de Distrilux.",
    sections: [
      {
        title: "2.1 – Pourquoi rechercher plutôt que recopier : RECHERCHEV et ses limites",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Comprendre le besoin : relier deux tables par une clé commune.</li>
<li>Lire et corriger une formule RECHERCHEV existante.</li>
<li>Connaître les quatre limites de RECHERCHEV qui justifient le passage à RECHERCHEX ou INDEX/EQUIV.</li>
</ul>
<h3>Le besoin : relier deux tables</h3>
<p>La feuille Ventes de Distrilux contient la référence du produit vendu (colonne D) mais pas sa famille ni son coût d'achat : ces informations sont dans la feuille Produits. Pour calculer le chiffre d'affaires par famille ou la marge, Claire FONTAINE recopiait jusqu'ici la famille à la main sur des centaines de lignes. Une fonction de recherche fait ce travail automatiquement : pour chaque ligne de vente, elle prend la référence, la cherche dans la table Produits et renvoie l'information demandée.</p>
<p>Le point commun entre les deux tables s'appelle la <strong>clé</strong> (ou identifiant) : ici, la référence produit. Une bonne clé est <strong>unique</strong> dans la table où l'on cherche (une référence n'apparaît qu'une fois dans Produits) et <strong>écrite exactement de la même façon</strong> dans les deux tables (pas d'espace parasite, même type de donnée).</p>
<h3>La syntaxe de RECHERCHEV</h3>
<p>RECHERCHEV (recherche verticale) est la fonction historique, présente dans toutes les versions d'Excel. Vous la rencontrerez dans la plupart des fichiers existants ; il faut donc savoir la lire.</p>
<blockquote>=RECHERCHEV(valeur_cherchée; table_matrice; no_index_col; [valeur_proche])</blockquote>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Argument</th><th>Rôle</th><th>Exemple Distrilux</th></tr>
<tr><td>valeur_cherchée</td><td>La clé que l'on cherche</td><td>D2 (la référence P101)</td></tr>
<tr><td>table_matrice</td><td>Le tableau où chercher ; la clé doit être dans sa <strong>première colonne</strong></td><td>Produits!$A$2:$G$2401</td></tr>
<tr><td>no_index_col</td><td>Le numéro de la colonne à renvoyer, compté à partir de la première colonne de la table</td><td>3 (la famille est la 3e colonne : A, B, C)</td></tr>
<tr><td>valeur_proche</td><td>FAUX (ou 0) pour une correspondance exacte ; VRAI (ou 1, ou omis) pour une correspondance approximative</td><td>FAUX</td></tr>
</table>
<p>Formule en K2 de la feuille Ventes, recopiée vers le bas : <strong>=RECHERCHEV(D2;Produits!$A$2:$G$2401;3;FAUX)</strong>. Pour P101, Excel parcourt la colonne A de Produits, trouve P101 en ligne 2 et renvoie la valeur de la 3e colonne : « Papier ».</p>
<h3>Les quatre limites de RECHERCHEV</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Limite</th><th>Conséquence concrète</th></tr>
<tr><td>1. La clé doit être dans la première colonne de la table</td><td>Impossible de chercher « à gauche » : si l'on connaît la désignation (colonne B) et que l'on veut la référence (colonne A), RECHERCHEV ne sait pas faire sans réorganiser la table</td></tr>
<tr><td>2. Le numéro de colonne est écrit en dur</td><td>Si quelqu'un insère une colonne « Fournisseur » entre Désignation et Famille dans la feuille Produits, la formule continue de renvoyer la 3e colonne… qui est désormais le fournisseur. Aucune erreur n'est signalée : les résultats sont simplement faux</td></tr>
<tr><td>3. Le quatrième argument est facultatif et vaut VRAI par défaut</td><td>Si on l'oublie, RECHERCHEV fait une recherche approximative : sur une liste non triée, elle renvoie des valeurs fausses au lieu d'un #N/A. C'est la source d'erreur la plus fréquente</td></tr>
<tr><td>4. Elle ne renvoie que la première correspondance, en cherchant de haut en bas</td><td>Impossible d'obtenir directement la dernière commande d'un client</td></tr>
</table>
<h3>Le cas vécu chez Distrilux</h3>
<p>C'est exactement ce qui est arrivé au fichier de commissions de Distrilux (problème n° 2 de la section 1.4). Les formules étaient du type =RECHERCHEV(A2;Commerciaux!$A$2:$C$7;3;FAUX) pour récupérer l'objectif annuel. Un collègue a inséré une colonne « Téléphone » entre Secteur et Objectif. Depuis, la 3e colonne est le téléphone : les calculs de taux de réalisation affichent #VALEUR! (on divise par un texte), et la feuille de synthèse, qui renvoie la colonne 2, continue à fonctionner : l'anomalie n'a été détectée que sur certaines feuilles.</p>
<h3>Corriger une RECHERCHEV sans tout réécrire</h3>
<p>Si vous devez conserver RECHERCHEV (classeur partagé avec des utilisateurs d'Excel 2016), rendez le numéro de colonne dynamique avec EQUIV, qui cherche la position d'un en-tête :</p>
<blockquote>=RECHERCHEV(D2;Produits!$A$1:$G$2401;EQUIV("Famille";Produits!$A$1:$G$1;0);FAUX)</blockquote>
<p>EQUIV renvoie la position de l'en-tête « Famille » dans la ligne d'en-têtes (ici 3). Si une colonne est insérée, la position devient 4 automatiquement. La table commence alors en ligne 1 pour que les en-têtes et les données soient alignés ; cela ne gêne pas la recherche puisque « P101 » n'est pas un en-tête.</p>
<h3>RECHERCHEH</h3>
<p>RECHERCHEH (recherche horizontale) fonctionne comme RECHERCHEV mais cherche dans la première <strong>ligne</strong> et renvoie la valeur d'une ligne donnée : =RECHERCHEH(valeur_cherchée; table_matrice; no_index_lig; [valeur_proche]). Elle souffre des mêmes limites. RECHERCHEX la remplace également.</p>
<blockquote><strong>À retenir</strong><br />Si vous écrivez encore RECHERCHEV, terminez-la toujours par FAUX (ou 0). Mais dès que votre version le permet, préférez RECHERCHEX : elle corrige les quatre limites d'un coup.</blockquote>
`,
      },
      {
        title: "2.2 – RECHERCHEX : la fonction de recherche moderne",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Écrire une RECHERCHEX simple en correspondance exacte.</li>
<li>Gérer proprement les valeurs non trouvées.</li>
<li>Rechercher vers la gauche et renvoyer plusieurs colonnes.</li>
</ul>
<h3>La syntaxe</h3>
<blockquote>=RECHERCHEX(valeur_cherchée; tableau_recherche; tableau_renvoyé; [si_non_trouvé]; [mode_correspondance]; [mode_recherche])</blockquote>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Argument</th><th>Obligatoire ?</th><th>Rôle</th></tr>
<tr><td>valeur_cherchée</td><td>Oui</td><td>La clé que l'on cherche</td></tr>
<tr><td>tableau_recherche</td><td>Oui</td><td>La colonne (ou la ligne) dans laquelle chercher la clé</td></tr>
<tr><td>tableau_renvoyé</td><td>Oui</td><td>La colonne (ou les colonnes) dont on veut la valeur ; elle doit avoir le même nombre de lignes que tableau_recherche</td></tr>
<tr><td>si_non_trouvé</td><td>Non</td><td>Ce qu'il faut afficher si la clé n'existe pas (sinon : #N/A)</td></tr>
<tr><td>mode_correspondance</td><td>Non</td><td>0 = exacte (par défaut) ; -1 = exacte ou valeur inférieure suivante ; 1 = exacte ou valeur supérieure suivante ; 2 = caractères génériques</td></tr>
<tr><td>mode_recherche</td><td>Non</td><td>1 = du premier au dernier (par défaut) ; -1 = du dernier au premier ; 2 et -2 = recherche dichotomique sur données triées</td></tr>
</table>
<p>Différence essentielle avec RECHERCHEV : on ne désigne pas une table et un numéro de colonne, mais <strong>deux colonnes distinctes</strong>, celle où l'on cherche et celle que l'on renvoie. L'insertion d'une colonne ne casse donc plus rien, et la colonne renvoyée peut se trouver à gauche de la colonne de recherche. Autre différence : la correspondance exacte est le mode par défaut.</p>
<h3>Pas à pas : ajouter la famille dans la feuille Ventes</h3>
<ol>
<li>Dans la feuille Ventes, cliquez en K1 et tapez l'en-tête « Famille ».</li>
<li>En K2, tapez =RECHERCHEX( puis cliquez sur D2 (la référence vendue) et tapez un point-virgule.</li>
<li>Cliquez sur l'onglet Produits, sélectionnez la plage A2:A2401 (Ctrl + Maj + flèche bas depuis A2), appuyez sur F4 pour la figer, tapez un point-virgule.</li>
<li>Sélectionnez C2:C2401 (la famille), F4, puis fermez la parenthèse et validez par Entrée.</li>
<li>Recopiez la formule vers le bas par un double-clic sur la poignée de recopie.</li>
</ol>
<blockquote>Résultat en K2 : =RECHERCHEX(D2;Produits!$A$2:$A$2401;Produits!$C$2:$C$2401) → « Papier »</blockquote>
<p>Avec les noms définis de la section 1.6 (pl_Ref et pl_Famille), la formule devient plus lisible : =RECHERCHEX(D2;pl_Ref;pl_Famille). De la même façon, la colonne L « Coût unitaire » s'écrit =RECHERCHEX(D2;Produits!$A$2:$A$2401;Produits!$E$2:$E$2401), et la colonne M « Marge » =J2-E2*L2. Pour la commande CMD-26-0412 : coût 250 × 2,60 = 650,00 €, marge 966,00 − 650,00 = 316,00 €.</p>
<h3>Gérer les valeurs introuvables</h3>
<p>Si une référence vendue n'existe pas dans la table Produits (produit supprimé du catalogue, faute de frappe), RECHERCHEX renvoie #N/A. Une seule erreur #N/A dans une colonne suffit à faire échouer toute somme de cette colonne. Le quatrième argument règle le problème :</p>
<blockquote>=RECHERCHEX(D2;pl_Ref;pl_Famille;"Réf inconnue")</blockquote>
<p>Choisissez un message explicite plutôt qu'une cellule vide ("") : un message permet de filtrer les lignes à corriger. Pour un résultat numérique (un prix), on peut renvoyer 0, mais attention : un prix nul passe inaperçu dans un total. Chez Distrilux, la règle est de renvoyer un texte pour les informations descriptives et de laisser #N/A apparaître pour les montants pendant la phase de contrôle, afin de ne rien masquer.</p>
<h3>Rechercher vers la gauche</h3>
<p>Samia connaît la désignation « Toner laser noir » et cherche la référence, située à gauche dans la table Produits. Avec RECHERCHEX, il suffit d'inverser les colonnes :</p>
<blockquote>=RECHERCHEX("Toner laser noir";Produits!$B$2:$B$2401;Produits!$A$2:$A$2401) → E401</blockquote>
<h3>Renvoyer plusieurs colonnes d'un coup</h3>
<p>Dans Microsoft 365 et Excel 2021, tableau_renvoyé peut contenir plusieurs colonnes adjacentes. Sur une fiche de consultation, Samia tape une référence en B2 et écrit en C2 :</p>
<blockquote>=RECHERCHEX(B2;Produits!$A$2:$A$2401;Produits!$B$2:$G$2401)</blockquote>
<p>Le résultat « déborde » sur six cellules, de C2 à H2 : désignation, famille, prix, coût, stock et seuil. C'est un <strong>tableau dynamique</strong> : une seule formule, écrite en C2, alimente toute la zone (les cellules D2 à H2 affichent la formule en gris dans la barre de formule). Si l'une de ces cellules n'est pas vide, la formule affiche #PROPAGATION! : il faut libérer la place.</p>
<h3>Les erreurs fréquentes</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Erreur</th><th>Cause probable</th><th>Solution</th></tr>
<tr><td>#N/A alors que la référence existe</td><td>Espace en trop (« P101 ») ou référence stockée comme texte d'un côté et comme nombre de l'autre (fréquent avec des codes numériques comme 10045)</td><td>Nettoyer avec SUPPRESPACE (chapitre 3) ; convertir les deux colonnes dans le même type</td></tr>
<tr><td>#VALEUR!</td><td>tableau_recherche et tableau_renvoyé n'ont pas la même taille (A2:A2401 et C2:C2400)</td><td>Sélectionner des plages de même hauteur, ou utiliser un tableau structuré (chapitre 4)</td></tr>
<tr><td>Résultats décalés après recopie</td><td>Plages non figées</td><td>F4 sur les deux plages</td></tr>
<tr><td>#PROPAGATION!</td><td>La zone de débordement d'un résultat multi-colonnes n'est pas vide</td><td>Vider les cellules concernées</td></tr>
<tr><td>#NOM?</td><td>Version d'Excel sans RECHERCHEX, ou faute de frappe dans le nom de la fonction</td><td>INDEX/EQUIV (section 2.4)</td></tr>
</table>
<blockquote><strong>Bonne pratique :</strong> après avoir recopié une recherche sur toute une colonne, filtrez la colonne et vérifiez qu'il n'y a ni #N/A ni « Réf inconnue ». Puis contrôlez deux ou trois lignes au hasard en allant voir la table source : c'est le meilleur moyen de détecter une plage mal choisie.</blockquote>
`,
      },
      {
        title: "2.3 – RECHERCHEX avancée : barèmes, caractères génériques, dernière occurrence et double recherche",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Appliquer un barème par tranches avec une correspondance approximative.</li>
<li>Rechercher une partie de texte avec les caractères génériques.</li>
<li>Trouver la dernière occurrence d'une valeur.</li>
<li>Croiser une ligne et une colonne (double recherche).</li>
</ul>
<h3>1. Appliquer un barème par tranches</h3>
<p>Les commerciaux de Distrilux touchent une commission dont le taux dépend de leur chiffre d'affaires mensuel net. Le barème est stocké dans la feuille Paramètres :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>E : Seuil (CA mensuel à partir de)</th><th>F : Taux de commission</th></tr>
<tr><td>0 €</td><td>2 %</td></tr>
<tr><td>20 000 €</td><td>3 %</td></tr>
<tr><td>50 000 €</td><td>4 %</td></tr>
<tr><td>100 000 €</td><td>5 %</td></tr>
</table>
<p>Un CA de 64 300 € n'existe pas dans la colonne des seuils : on veut la tranche dont le seuil est <strong>immédiatement inférieur ou égal</strong>, soit 50 000 € et donc 4 %. C'est le mode de correspondance -1 :</p>
<blockquote>=RECHERCHEX(B2;Paramètres!$E$2:$E$5;Paramètres!$F$2:$F$5;;-1)</blockquote>
<p>Remarquez les deux points-virgules consécutifs : le quatrième argument (si_non_trouvé) est laissé vide pour pouvoir renseigner le cinquième. Commission correspondante : =B2*C2, soit 64 300 × 4 % = 2 572,00 €.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Commercial</th><th>CA net de mars 2026</th><th>Taux trouvé</th><th>Commission</th></tr>
<tr><td>Nadia BENALI</td><td>64 300 €</td><td>4 %</td><td>2 572,00 €</td></tr>
<tr><td>Julien ROCHE</td><td>18 750 €</td><td>2 %</td><td>375,00 €</td></tr>
<tr><td>Sophie LEMAIRE</td><td>102 400 €</td><td>5 %</td><td>5 120,00 €</td></tr>
<tr><td>Marc DUVAL</td><td>50 000 €</td><td>4 %</td><td>2 000,00 €</td></tr>
</table>
<p>Pour Marc DUVAL, le CA est exactement égal au seuil : la correspondance exacte est prioritaire, le taux est 4 %. Avec RECHERCHEX, le barème n'a pas besoin d'être trié pour les modes -1 et 1 ; il est néanmoins recommandé de le garder trié par ordre croissant, pour la lisibilité et pour la compatibilité avec RECHERCHEV approximative (=RECHERCHEV(B2;Paramètres!$E$2:$F$5;2;VRAI)), qui, elle, exige un tri croissant.</p>
<p>Le mode 1 fonctionne à l'inverse : il prend la valeur exacte ou immédiatement supérieure. Il sert par exemple à choisir le plus petit carton d'expédition capable de contenir un volume donné.</p>
<h3>2. Rechercher avec des caractères génériques</h3>
<p>Le mode de correspondance 2 autorise les caractères génériques dans la valeur cherchée :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Caractère</th><th>Signification</th><th>Exemple</th></tr>
<tr><td>*</td><td>N'importe quelle suite de caractères (y compris aucune)</td><td>"*toner*" trouve « Toner laser noir » et « Kit toner couleur »</td></tr>
<tr><td>?</td><td>Exactement un caractère</td><td>"P10?" trouve P101, P102… mais pas P1010</td></tr>
<tr><td>~</td><td>Annule le caractère générique qui suit</td><td>"~*" cherche un véritable astérisque</td></tr>
</table>
<p>Samia ne se souvient que d'un morceau du nom d'un client, « Valmont ». Formule dans sa fiche de recherche (le mot tapé en B2) :</p>
<blockquote>=RECHERCHEX("*"&amp;B2&amp;"*";Clients!$B$2:$B$1201;Clients!$A$2:$A$1201;"Aucun client";2)</blockquote>
<p>L'opérateur &amp; colle les astérisques autour du mot saisi ; le résultat est CL0221 (Transports Valmont). Attention : seule la première correspondance est renvoyée. Pour obtenir toutes les correspondances, on utilisera la fonction FILTRE au chapitre 4.</p>
<h3>3. Trouver la dernière occurrence</h3>
<p>Bruno LEGRAND veut connaître la date de la <strong>dernière</strong> commande de chaque client. La feuille Ventes est triée par date croissante, donc la dernière commande d'un client est sa dernière apparition dans la liste. Le mode de recherche -1 parcourt la liste du bas vers le haut :</p>
<blockquote>=RECHERCHEX(A2;Ventes!$C$2:$C$9601;Ventes!$B$2:$B$9601;"Aucune commande";0;-1)</blockquote>
<p>Pour CL0047, la formule renvoie la date de la commande la plus récente. Appliquez un format Date à la cellule si un nombre s'affiche. En combinant avec la date du jour (chapitre 3), on obtient l'ancienneté de la dernière commande et on repère les clients « endormis ».</p>
<h3>4. La double recherche : croiser une ligne et une colonne</h3>
<p>Claire dispose d'une feuille « CA_Mensuel » : les commerciaux en lignes (A2:A7), les mois en colonnes (B1:M1 : Janv., Févr.…), les montants dans B2:M7. Elle veut une petite cellule de consultation : choisir un commercial en P1 et un mois en P2 et afficher le montant correspondant. On imbrique deux RECHERCHEX :</p>
<blockquote>=RECHERCHEX(P1;$A$2:$A$7;RECHERCHEX(P2;$B$1:$M$1;$B$2:$M$7))</blockquote>
<p>Lecture de l'intérieur vers l'extérieur : la RECHERCHEX intérieure cherche le mois dans la ligne d'en-têtes et renvoie <strong>toute la colonne</strong> de ce mois (par exemple B2:B7 pour Janv.). La RECHERCHEX extérieure cherche ensuite le commercial dans A2:A7 et renvoie la valeur correspondante dans cette colonne. C'est l'équivalent moderne d'INDEX/EQUIV/EQUIV, que nous verrons en section 2.4.</p>
<h3>5. Recherche sur plusieurs critères</h3>
<p>Le tarif de transport de Distrilux dépend de deux critères : la zone de livraison (1, 2 ou 3) et la tranche de poids. La table « Transport » contient une ligne par couple zone-tranche. Pour chercher sur deux critères à la fois, on concatène les critères dans la valeur cherchée et les colonnes dans le tableau de recherche :</p>
<blockquote>=RECHERCHEX(B2&amp;"|"&amp;C2;Transport!$A$2:$A$13&amp;"|"&amp;Transport!$B$2:$B$13;Transport!$C$2:$C$13;"Tarif absent")</blockquote>
<p>Le séparateur « | » évite les confusions (la zone 1 et la tranche 23 ne doivent pas être confondues avec la zone 12 et la tranche 3). Cette écriture utilise le calcul matriciel dynamique : elle fonctionne directement dans Microsoft 365 et Excel 2021. Une alternative plus simple à relire consiste à ajouter dans la table une colonne « Clé » =A2&amp;"|"&amp;B2 et à chercher dans cette colonne.</p>
<blockquote><strong>À retenir</strong><br />Mode de correspondance : 0 exact, -1 tranche inférieure (barèmes), 1 tranche supérieure, 2 caractères génériques. Mode de recherche : 1 du haut vers le bas, -1 du bas vers le haut (dernière occurrence).</blockquote>
`,
      },
      {
        title: "2.4 – INDEX et EQUIV : la combinaison universelle",
        content: `
<h3>Pourquoi apprendre INDEX/EQUIV en 2026</h3>
<p>RECHERCHEX est plus simple, mais INDEX/EQUIV reste indispensable pour trois raisons : elle fonctionne dans <strong>toutes les versions</strong> d'Excel (fichiers partagés avec des partenaires équipés d'Excel 2016) ; vous la rencontrerez dans de nombreux classeurs existants ; et la compréhension de chacune des deux fonctions est utile en soi (EQUIV pour trouver une position, INDEX pour lire une case).</p>
<h3>La fonction EQUIV : trouver une position</h3>
<blockquote>=EQUIV(valeur_cherchée; tableau_recherche; [type])</blockquote>
<p>EQUIV ne renvoie pas une valeur mais une <strong>position</strong> (un numéro). Le troisième argument vaut 0 pour une correspondance exacte ; s'il est omis, il vaut 1 (correspondance approximative sur une liste triée par ordre croissant), avec le même danger que le VRAI de RECHERCHEV. Écrivez donc toujours 0.</p>
<p>Exemple : =EQUIV("C301";Produits!$A$2:$A$2401;0) renvoie 5, car C301 est la 5e référence de la plage (P101, P102, S201, S202, C301).</p>
<h3>La fonction INDEX : lire une case</h3>
<blockquote>=INDEX(matrice; no_lig; [no_col])</blockquote>
<p>INDEX renvoie le contenu de la case située à l'intersection d'un numéro de ligne et d'un numéro de colonne dans une plage. =INDEX(Produits!$C$2:$C$2401;5) renvoie la 5e valeur de la colonne Famille : « Classement ». Sur une plage d'une seule colonne, le numéro de colonne est inutile.</p>
<h3>La combinaison : EQUIV trouve, INDEX lit</h3>
<p>En imbriquant EQUIV dans INDEX, on obtient une recherche complète :</p>
<blockquote>=INDEX(Produits!$C$2:$C$2401;EQUIV(D2;Produits!$A$2:$A$2401;0))</blockquote>
<p>Lecture : « Dans la colonne des familles, donne-moi la valeur située à la position où la référence D2 apparaît dans la colonne des références. » C'est exactement la même logique que RECHERCHEX, avec les mêmes avantages par rapport à RECHERCHEV : colonnes indépendantes (recherche à gauche possible), aucune casse lors de l'insertion d'une colonne.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Besoin</th><th>RECHERCHEX</th><th>INDEX/EQUIV</th></tr>
<tr><td>Famille d'un produit</td><td>=RECHERCHEX(D2;pl_Ref;pl_Famille)</td><td>=INDEX(pl_Famille;EQUIV(D2;pl_Ref;0))</td></tr>
<tr><td>Référence à partir de la désignation</td><td>=RECHERCHEX(B2;pl_Designation;pl_Ref)</td><td>=INDEX(pl_Ref;EQUIV(B2;pl_Designation;0))</td></tr>
<tr><td>Message si introuvable</td><td>4e argument : "Réf inconnue"</td><td>=SIERREUR(INDEX(...);"Réf inconnue")</td></tr>
<tr><td>Barème par tranches</td><td>mode_correspondance -1</td><td>EQUIV(...;1) sur un barème trié par ordre croissant</td></tr>
</table>
<h3>La double recherche avec INDEX/EQUIV/EQUIV</h3>
<p>Reprenons la feuille CA_Mensuel de la section 2.3 (commerciaux en A2:A7, mois en B1:M1, montants en B2:M7) :</p>
<blockquote>=INDEX($B$2:$M$7;EQUIV(P1;$A$2:$A$7;0);EQUIV(P2;$B$1:$M$1;0))</blockquote>
<p>Le premier EQUIV donne le numéro de ligne du commercial, le second le numéro de colonne du mois ; INDEX lit la case à leur intersection. Si P1 contient « Sophie LEMAIRE » (3e ligne) et P2 « Mars » (3e colonne), INDEX renvoie la case B2:M7 (3;3), soit D4.</p>
<h3>Barème par tranches avec INDEX/EQUIV</h3>
<p>Pour le taux de commission dans une version sans RECHERCHEX :</p>
<blockquote>=INDEX(Paramètres!$F$2:$F$5;EQUIV(B2;Paramètres!$E$2:$E$5;1))</blockquote>
<p>Avec le type 1, EQUIV renvoie la position de la plus grande valeur inférieure ou égale à B2. Condition impérative : les seuils doivent être triés par ordre croissant. Pour 64 300 €, EQUIV renvoie 3 (seuil 50 000 €) et INDEX renvoie 4 %.</p>
<h3>Décomposer pour comprendre et déboguer</h3>
<p>Quand une formule INDEX/EQUIV renvoie une erreur, isolez les morceaux :</p>
<ol>
<li>Dans une cellule voisine, tapez seulement l'EQUIV : s'il renvoie #N/A, la clé n'est pas trouvée (espace, type différent, faute de frappe).</li>
<li>S'il renvoie un nombre, vérifiez qu'il correspond à la bonne ligne en comptant dans la plage.</li>
<li>Vérifiez enfin que la plage d'INDEX commence à la <strong>même ligne</strong> que la plage d'EQUIV : A2:A2401 avec C2:C2401, et non C1:C2401, sinon tous les résultats sont décalés d'une ligne.</li>
</ol>
<p>Autre outil précieux : dans la barre de formule, sélectionnez à la souris la partie EQUIV(...) de la formule et appuyez sur <strong>F9</strong> : Excel affiche le résultat de ce morceau. Appuyez ensuite sur <strong>Échap</strong> (et surtout pas sur Entrée, qui remplacerait définitivement le morceau par son résultat). Le menu Formules > Évaluer la formule permet le même examen, étape par étape.</p>
<h3>EQUIVX</h3>
<p>Microsoft 365 et Excel 2021 proposent aussi EQUIVX, version modernisée d'EQUIV : =EQUIVX(valeur_cherchée; tableau_recherche; [mode_correspondance]; [mode_recherche]), avec la correspondance exacte par défaut et les mêmes modes que RECHERCHEX. INDEX/EQUIVX est utile quand on a besoin de la position elle-même, par exemple pour savoir à quel rang un client apparaît dans un classement.</p>
<blockquote><strong>Attention :</strong> l'erreur la plus fréquente avec INDEX/EQUIV est le décalage de plages (INDEX sur C1:C2401 et EQUIV sur A2:A2401). Le résultat n'est pas une erreur visible mais la valeur de la ligne précédente : contrôlez toujours une ligne à la main.</blockquote>
`,
      },
      {
        title: "2.5 – Les fonctions logiques : SI, ET, OU, NON",
        content: `
<h3>Objectifs de la section</h3>
<ul>
<li>Écrire un test logique correct avec les opérateurs de comparaison.</li>
<li>Utiliser SI pour afficher un résultat selon une condition.</li>
<li>Combiner plusieurs conditions avec ET, OU et NON.</li>
</ul>
<h3>Le test logique</h3>
<p>Un test logique est une expression qui renvoie VRAI ou FAUX. Il utilise les opérateurs de comparaison :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Opérateur</th><th>Signification</th><th>Exemple Distrilux</th><th>Résultat pour P101 (stock 3 850, seuil 1 000)</th></tr>
<tr><td>=</td><td>Égal à</td><td>=C2="Papier"</td><td>VRAI</td></tr>
<tr><td>&lt;&gt;</td><td>Différent de</td><td>=C2&lt;&gt;"Mobilier"</td><td>VRAI</td></tr>
<tr><td>&gt;</td><td>Strictement supérieur à</td><td>=F2&gt;G2</td><td>VRAI</td></tr>
<tr><td>&lt;</td><td>Strictement inférieur à</td><td>=F2&lt;G2</td><td>FAUX</td></tr>
<tr><td>&gt;=</td><td>Supérieur ou égal à</td><td>=F2&gt;=1000</td><td>VRAI</td></tr>
<tr><td>&lt;=</td><td>Inférieur ou égal à</td><td>=D2&lt;=5</td><td>VRAI (prix 4,20 €)</td></tr>
</table>
<p>Les comparaisons de texte ne distinguent pas les majuscules des minuscules : ="papier"="Papier" renvoie VRAI. Les textes s'écrivent entre guillemets droits ; les nombres sans guillemets ("1000" entre guillemets est un texte, différent du nombre 1000).</p>
<h3>La fonction SI</h3>
<blockquote>=SI(test_logique; [valeur_si_vrai]; [valeur_si_faux])</blockquote>
<p>Bruno veut une colonne « Alerte » dans la feuille Produits : « À commander » si le stock est inférieur au seuil, « OK » sinon.</p>
<blockquote>=SI(F2&lt;G2;"À commander";"OK")</blockquote>
<p>Résultats : S202 (stock 85, seuil 150) → À commander ; E401 (48 / 60) → À commander ; M502 (9 / 10) → À commander ; toutes les autres références de l'extrait → OK.</p>
<p>SI peut renvoyer un calcul plutôt qu'un texte. Quantité à commander pour revenir au double du seuil : =SI(F2&lt;G2;2*G2-F2;0). Pour S202 : 2 × 150 − 85 = 215 lots.</p>
<p>Pour laisser une cellule vide, on renvoie deux guillemets accolés : =SI(F2&lt;G2;"À commander";""). Attention : une cellule contenant "" n'est pas réellement vide pour Excel (NB.SI(plage;"") la compte, NBVAL aussi).</p>
<h3>La fonction ET : toutes les conditions</h3>
<blockquote>=ET(valeur_logique1; [valeur_logique2]; …)</blockquote>
<p>ET renvoie VRAI uniquement si <strong>toutes</strong> les conditions sont vraies. Distrilux offre la livraison express gratuite si la commande dépasse 500 € HT net <strong>et</strong> si le client est de catégorie A :</p>
<blockquote>=SI(ET(J2&gt;500;N2="A");"Express offert";"Tarif standard")</blockquote>
<p>(La colonne N contient la catégorie du client, retrouvée par RECHERCHEX dans la feuille Clients.)</p>
<h3>La fonction OU : au moins une condition</h3>
<blockquote>=OU(valeur_logique1; [valeur_logique2]; …)</blockquote>
<p>OU renvoie VRAI si <strong>au moins une</strong> condition est vraie. Une ligne de vente doit être vérifiée par Claire si la remise dépasse 10 % <strong>ou</strong> si la marge est négative :</p>
<blockquote>=SI(OU(G2&gt;10%;M2&lt;0);"À vérifier";"")</blockquote>
<p>Dans une formule française, 10% s'écrit indifféremment 10% ou 0,1.</p>
<h3>La fonction NON et la fonction OUX</h3>
<p>NON inverse un résultat logique : =NON(C2="Mobilier") équivaut à =C2&lt;&gt;"Mobilier". Elle est surtout utile avec des fonctions qui renvoient VRAI ou FAUX, comme ESTVIDE : =SI(NON(ESTVIDE(B2));"Renseigné";"Manquant").</p>
<p>OUX (« ou exclusif ») renvoie VRAI si un nombre impair de conditions sont vraies ; avec deux conditions, VRAI si l'une ou l'autre est vraie, mais pas les deux. Usage rare : contrôler qu'une ligne comporte soit un numéro de bon de commande, soit une mention « Sans BC », mais jamais les deux.</p>
<h3>Tableau de vérité</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Condition 1</th><th>Condition 2</th><th>ET</th><th>OU</th><th>OUX</th></tr>
<tr><td>VRAI</td><td>VRAI</td><td>VRAI</td><td>VRAI</td><td>FAUX</td></tr>
<tr><td>VRAI</td><td>FAUX</td><td>FAUX</td><td>VRAI</td><td>VRAI</td></tr>
<tr><td>FAUX</td><td>VRAI</td><td>FAUX</td><td>VRAI</td><td>VRAI</td></tr>
<tr><td>FAUX</td><td>FAUX</td><td>FAUX</td><td>FAUX</td><td>FAUX</td></tr>
</table>
<h3>Pièges fréquents</h3>
<ul>
<li><strong>Écrire « 500&lt;J2&lt;1000 »</strong> comme en mathématiques : Excel évalue d'abord 500&lt;J2 (VRAI ou FAUX), puis compare ce résultat à 1000. Il faut écrire =ET(J2&gt;500;J2&lt;1000).</li>
<li><strong>Oublier les guillemets</strong> autour d'un texte : =SI(C2=Papier;…) renvoie #NOM?, car Excel cherche un nom défini « Papier ».</li>
<li><strong>Bornes oubliées</strong> : « plus de 500 € » se traduit par &gt;500, « à partir de 500 € » par &gt;=500. Une commande de 500,00 € tout rond ne sera pas traitée de la même façon.</li>
<li><strong>Comparer à une valeur affichée arrondie</strong> : une cellule qui affiche 500 € peut contenir 499,996. Arrondissez le calcul avec ARRONDI si le seuil est critique.</li>
</ul>
<blockquote><strong>Astuce :</strong> avant d'écrire un SI complexe, écrivez le test seul dans une colonne de contrôle (=ET(J2&gt;500;N2="A")) et vérifiez les VRAI et FAUX ligne par ligne. Une fois le test validé, intégrez-le dans le SI.</blockquote>
`,
      },
      {
        title: "2.6 – SI imbriqués, SI.CONDITIONS et SI.MULTIPLE",
        content: `
<h3>Quand deux réponses ne suffisent pas</h3>
<p>SI ne propose que deux issues : vrai ou faux. Dès qu'il y a trois cas ou plus, il faut enchaîner les tests. Distrilux applique une remise de base selon le montant brut HT de la ligne de commande (colonne I) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Montant brut HT de la ligne</th><th>Remise de base</th></tr>
<tr><td>À partir de 5 000 €</td><td>10 %</td></tr>
<tr><td>À partir de 2 000 €</td><td>8 %</td></tr>
<tr><td>À partir de 500 €</td><td>5 %</td></tr>
<tr><td>À partir de 200 €</td><td>3 %</td></tr>
<tr><td>Moins de 200 €</td><td>0 %</td></tr>
</table>
<h3>Solution 1 : les SI imbriqués (toutes versions)</h3>
<p>On place un SI dans l'argument valeur_si_faux du SI précédent :</p>
<blockquote>=SI(I2&gt;=5000;10%;SI(I2&gt;=2000;8%;SI(I2&gt;=500;5%;SI(I2&gt;=200;3%;0))))</blockquote>
<p>Excel teste les conditions dans l'ordre et s'arrête à la première qui est vraie. L'<strong>ordre est donc décisif</strong> : on part du seuil le plus haut. Si l'on commençait par I2&gt;=200, une ligne de 6 000 € serait déjà « vraie » au premier test et recevrait 3 % au lieu de 10 %. Autre point de vigilance : il faut autant de parenthèses fermantes à la fin que de SI ouverts (ici quatre). Excel colore les paires de parenthèses pendant la saisie pour aider à les repérer.</p>
<p>Excel accepte jusqu'à 64 SI imbriqués, mais au-delà de trois ou quatre niveaux la formule devient illisible et difficile à maintenir.</p>
<h3>Solution 2 : SI.CONDITIONS (Excel 2019, 2021, Microsoft 365)</h3>
<blockquote>=SI.CONDITIONS(test_logique1; valeur_si_vrai1; [test_logique2; valeur_si_vrai2]; …)</blockquote>
<p>SI.CONDITIONS aligne les couples « test ; résultat » sans imbrication :</p>
<blockquote>=SI.CONDITIONS(I2&gt;=5000;10%;I2&gt;=2000;8%;I2&gt;=500;5%;I2&gt;=200;3%;VRAI;0)</blockquote>
<p>Le dernier couple VRAI;0 joue le rôle du « sinon » : VRAI est toujours vrai, donc si aucun test précédent n'a abouti, la formule renvoie 0. Sans ce dernier couple, une ligne de 150 € renverrait l'erreur #N/A, car SI.CONDITIONS ne prévoit pas de valeur par défaut. Comme pour les SI imbriqués, les tests sont évalués dans l'ordre : commencez par le seuil le plus élevé.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Commande</th><th>Montant brut HT</th><th>Remise de base</th><th>Montant net HT</th></tr>
<tr><td>CMD-26-0412 (250 ramettes A4)</td><td>1 050,00 €</td><td>5 %</td><td>997,50 €</td></tr>
<tr><td>CMD-26-0413 (6 toners)</td><td>384,00 €</td><td>3 %</td><td>372,48 €</td></tr>
<tr><td>CMD-26-0414 (12 fauteuils)</td><td>2 268,00 €</td><td>8 %</td><td>2 086,56 €</td></tr>
<tr><td>CMD-26-0415 (400 classeurs)</td><td>1 180,00 €</td><td>5 %</td><td>1 121,00 €</td></tr>
<tr><td>CMD-26-0416 (15 boîtes de stylos)</td><td>187,50 €</td><td>0 %</td><td>187,50 €</td></tr>
</table>
<p>Remarque : dans la feuille Ventes, la colonne G contient la remise réellement accordée par le commercial, qui peut différer de la remise de base (négociation, client de catégorie A). Comparer les deux colonnes est un excellent contrôle : =SI(G2&gt;P2;"Remise supérieure à la base";"") (la colonne P contenant la remise de base calculée).</p>
<h3>Solution 3 : un barème et une recherche (la plus maintenable)</h3>
<p>Pour un barème par tranches, la meilleure solution n'est souvent pas un SI : placez le barème dans la feuille Paramètres et utilisez RECHERCHEX en mode -1, comme pour les commissions (section 2.3) :</p>
<blockquote>=RECHERCHEX(I2;Paramètres!$H$2:$H$6;Paramètres!$I$2:$I$6;;-1)</blockquote>
<p>avec les seuils 0, 200, 500, 2 000, 5 000 en H2:H6 et les taux 0 %, 3 %, 5 %, 8 %, 10 % en I2:I6. Le jour où la direction change la politique de remise, on modifie le tableau, pas les formules. Règle pratique : <strong>un SI pour une logique, une table pour un barème</strong>.</p>
<h3>SI.MULTIPLE : choisir selon une valeur exacte</h3>
<blockquote>=SI.MULTIPLE(expression; valeur1; résultat1; [valeur2; résultat2]; …; [par_défaut])</blockquote>
<p>SI.MULTIPLE compare une seule expression à une liste de valeurs exactes. Elle est idéale pour traduire un code en libellé. Les conditions de paiement de Distrilux dépendent de la catégorie du client (colonne N) :</p>
<blockquote>=SI.MULTIPLE(N2;"A";"45 jours fin de mois";"B";"30 jours";"C";"À la commande";"Catégorie à vérifier")</blockquote>
<p>Le dernier argument, sans valeur associée, est la valeur par défaut : il s'applique si la catégorie est vide ou inconnue. SI.MULTIPLE ne sait pas tester des tranches (&gt;=, &lt;) : pour des seuils, utilisez SI.CONDITIONS ou un barème.</p>
<h3>Quelle fonction choisir ?</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Fonction conseillée</th></tr>
<tr><td>Deux issues</td><td>SI</td></tr>
<tr><td>Plusieurs conditions différentes (tests sur des colonnes différentes)</td><td>SI.CONDITIONS, ou SI imbriqués en Excel 2016</td></tr>
<tr><td>Un code à traduire en libellé (A, B, C)</td><td>SI.MULTIPLE ou table de correspondance + RECHERCHEX</td></tr>
<tr><td>Un barème par tranches susceptible d'évoluer</td><td>Table de paramètres + RECHERCHEX mode -1 (ou INDEX/EQUIV type 1)</td></tr>
<tr><td>Plusieurs conditions à réunir simultanément</td><td>SI + ET</td></tr>
<tr><td>Une condition parmi plusieurs suffit</td><td>SI + OU</td></tr>
</table>
<blockquote><strong>Astuce de lisibilité :</strong> dans la barre de formule, Alt + Entrée insère un retour à la ligne à l'intérieur d'une formule. Une SI.CONDITIONS écrite avec un couple test/résultat par ligne se relit beaucoup plus facilement. Agrandissez la barre de formule avec Ctrl + Maj + U.</blockquote>
`,
      },
      {
        title: "2.7 – Combiner recherche et logique : le bon de commande contrôlé",
        content: `
<h3>L'objectif</h3>
<p>Samia saisit chaque jour des dizaines de lignes de commande téléphoniques. Elle veut une feuille « Saisie » qui, à partir de deux informations tapées (le code client en B et la référence produit en C, la quantité en D), complète automatiquement le reste et signale les anomalies avant validation. C'est l'occasion de combiner tout ce qui précède.</p>
<h3>Les colonnes et leurs formules</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Colonne</th><th>Contenu</th><th>Formule en ligne 2</th></tr>
<tr><td>E</td><td>Client</td><td>=SI(B2="";"";RECHERCHEX(B2;Clients!$A$2:$A$1201;Clients!$B$2:$B$1201;"Client inconnu"))</td></tr>
<tr><td>F</td><td>Désignation</td><td>=SI(C2="";"";RECHERCHEX(C2;pl_Ref;pl_Designation;"Réf inconnue"))</td></tr>
<tr><td>G</td><td>Prix unitaire HT</td><td>=SI(C2="";"";RECHERCHEX(C2;pl_Ref;pl_Prix;0))</td></tr>
<tr><td>H</td><td>Montant brut HT</td><td>=SI(OU(C2="";D2="");"";D2*G2)</td></tr>
<tr><td>I</td><td>Remise de base</td><td>=SI(H2="";"";RECHERCHEX(H2;pl_Seuils;pl_Remises;;-1))</td></tr>
<tr><td>J</td><td>Montant net HT</td><td>=SI(H2="";"";ARRONDI(H2*(1-I2);2))</td></tr>
<tr><td>K</td><td>Stock disponible</td><td>=SI(C2="";"";RECHERCHEX(C2;pl_Ref;pl_Stock;0))</td></tr>
<tr><td>L</td><td>Contrôle</td><td>Voir ci-dessous</td></tr>
</table>
<p>Le test =SI(B2="";"";…) en tête de chaque formule évite d'afficher des messages d'erreur sur les lignes non encore saisies : la feuille reste propre.</p>
<h3>La colonne de contrôle</h3>
<p>La colonne L doit afficher le premier problème rencontré, par ordre de gravité :</p>
<blockquote>=SI.CONDITIONS(B2="";"";E2="Client inconnu";"Code client erroné";F2="Réf inconnue";"Référence erronée";D2&lt;=0;"Quantité invalide";D2&gt;K2;"Stock insuffisant";VRAI;"OK")</blockquote>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Saisie</th><th>Résultat de la colonne L</th><th>Explication</th></tr>
<tr><td>CL0103 / M501 / 12</td><td>OK</td><td>Client et référence trouvés, 12 fauteuils pour un stock de 22</td></tr>
<tr><td>CL0103 / M502 / 12</td><td>Stock insuffisant</td><td>Seulement 9 caissons en stock</td></tr>
<tr><td>CL9999 / P101 / 50</td><td>Code client erroné</td><td>Le code n'existe pas dans la feuille Clients</td></tr>
<tr><td>CL0047 / P1O1 / 50</td><td>Référence erronée</td><td>La lettre O a été tapée à la place du chiffre zéro</td></tr>
<tr><td>CL0047 / P101 / 0</td><td>Quantité invalide</td><td>Quantité nulle</td></tr>
</table>
<p>L'ordre des tests a été choisi pour que le message le plus utile apparaisse en premier : inutile de parler de stock si la référence n'existe pas. Au chapitre 4, cette colonne sera complétée par une mise en forme conditionnelle (ligne en rouge si L2 est différent de « OK ») et par des listes déroulantes qui empêcheront la plupart de ces erreurs à la source.</p>
<h3>Le récapitulatif de commande</h3>
<p>Sous le tableau de saisie, trois cellules résument la commande :</p>
<ul>
<li>Total net HT : =SOMME(J2:J30)</li>
<li>Nombre de lignes en anomalie : =NB.SI(L2:L30;"&lt;&gt;OK")-NB.SI(L2:L30;"") (on retire les lignes vides, qui contiennent "")</li>
<li>Statut de la commande : =SI(B33=0;"Commande prête à valider";"Corriger "&amp;B33&amp;" ligne(s)") (B33 contenant le nombre d'anomalies)</li>
</ul>
<p>Les fonctions NB.SI et SOMME.SI.ENS seront approfondies au chapitre 3.</p>
<h3>Version compatible Excel 2016</h3>
<p>Dans une version sans RECHERCHEX ni SI.CONDITIONS, la colonne F devient =SI(C2="";"";SIERREUR(INDEX(pl_Designation;EQUIV(C2;pl_Ref;0));"Réf inconnue")) et la colonne L s'écrit avec des SI imbriqués dans le même ordre de tests. Le résultat est identique ; seule la longueur des formules change.</p>
<blockquote><strong>Bonne pratique :</strong> testez une feuille de saisie avec des cas « pièges » volontaires (code inconnu, quantité nulle, référence avec une lettre O à la place d'un zéro, stock insuffisant) avant de la confier à un utilisateur. Une feuille qui n'a été testée qu'avec des données correctes n'a pas été testée.</blockquote>
`,
      },
      {
        title: "2.8 – Quiz de fin de chapitre",
        content: `
<p>Répondez aux questions, puis consultez le corrigé.</p>
<ol>
<li><strong>Quelle est la principale cause d'erreurs silencieuses avec RECHERCHEV ?</strong><br />A. Elle est trop lente<br />B. L'oubli du quatrième argument, qui déclenche une recherche approximative<br />C. Elle ne fonctionne qu'avec des nombres<br />D. Elle ne fonctionne pas entre deux feuilles</li>
<li><strong>Une colonne est insérée dans la table où pointe =RECHERCHEV(D2;Produits!$A$2:$G$2401;3;FAUX). Que se passe-t-il ?</strong><br />A. Excel corrige automatiquement le numéro de colonne<br />B. La formule renvoie #REF!<br />C. La formule renvoie la nouvelle 3e colonne, sans message d'erreur<br />D. La formule renvoie #N/A</li>
<li><strong>Dans =RECHERCHEX(D2;pl_Ref;pl_Famille;"Réf inconnue"), que se passe-t-il si D2 n'existe pas dans pl_Ref ?</strong><br />A. #N/A<br />B. La cellule affiche « Réf inconnue »<br />C. La première famille de la liste<br />D. 0</li>
<li><strong>Pour appliquer un barème de commission par tranches (seuils 0, 20 000, 50 000, 100 000), le mode de correspondance de RECHERCHEX est :</strong><br />A. 0<br />B. 1<br />C. -1<br />D. 2</li>
<li><strong>Pour trouver la date de la dernière commande d'un client dans une liste triée par date croissante, on utilise :</strong><br />A. mode_recherche = -1<br />B. mode_correspondance = 2<br />C. RECHERCHEV avec VRAI<br />D. EQUIV avec le type 1</li>
<li><strong>Que renvoie =EQUIV("C301";{"P101";"P102";"S201";"S202";"C301"};0) ?</strong><br />A. C301<br />B. 5<br />C. Classement<br />D. #N/A</li>
<li><strong>Pourquoi la formule =SI(I2&gt;=200;3%;SI(I2&gt;=500;5%;SI(I2&gt;=2000;8%;10%))) est-elle fausse ?</strong><br />A. Il manque des guillemets<br />B. Les tests sont dans le mauvais ordre : toute ligne de 200 € ou plus reçoit 3 %<br />C. SI ne peut pas renvoyer de pourcentage<br />D. On ne peut pas imbriquer plus de deux SI</li>
<li><strong>Dans SI.CONDITIONS, à quoi sert le dernier couple VRAI;0 ?</strong><br />A. À rien<br />B. À renvoyer une valeur par défaut si aucun test n'est vérifié, au lieu de #N/A<br />C. À forcer le recalcul<br />D. À inverser tous les tests</li>
<li><strong>Comment écrire « montant strictement compris entre 500 et 1 000 € » ?</strong><br />A. =500&lt;J2&lt;1000<br />B. =ET(J2&gt;500;J2&lt;1000)<br />C. =OU(J2&gt;500;J2&lt;1000)<br />D. =SI(J2&gt;500&lt;1000)</li>
<li><strong>Quelle fonction est la plus adaptée pour traduire le code catégorie A, B ou C en conditions de paiement ?</strong><br />A. SI.MULTIPLE<br />B. OUX<br />C. EQUIV<br />D. NON</li>
</ol>
<h4>Corrigé</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Sans FAUX, RECHERCHEV fait une recherche approximative et peut renvoyer une valeur fausse au lieu de #N/A sur une liste non triée.</td></tr>
<tr><td>2</td><td>C</td><td>Le numéro de colonne est écrit en dur : la formule renvoie désormais la colonne insérée. C'est pour cela qu'on préfère RECHERCHEX ou un numéro de colonne calculé par EQUIV.</td></tr>
<tr><td>3</td><td>B</td><td>Le quatrième argument de RECHERCHEX est la valeur renvoyée en cas d'absence.</td></tr>
<tr><td>4</td><td>C</td><td>Le mode -1 renvoie la correspondance exacte ou la valeur immédiatement inférieure : la tranche dont le seuil est atteint.</td></tr>
<tr><td>5</td><td>A</td><td>Le mode de recherche -1 parcourt la liste du dernier au premier élément.</td></tr>
<tr><td>6</td><td>B</td><td>EQUIV renvoie une position, pas une valeur : C301 est le 5e élément.</td></tr>
<tr><td>7</td><td>B</td><td>Excel s'arrête au premier test vrai. Il faut commencer par le seuil le plus élevé (5 000).</td></tr>
<tr><td>8</td><td>B</td><td>SI.CONDITIONS n'a pas de valeur par défaut ; le couple VRAI;valeur en tient lieu.</td></tr>
<tr><td>9</td><td>B</td><td>Les deux conditions doivent être vraies en même temps : ET. L'écriture A est évaluée de façon incorrecte par Excel.</td></tr>
<tr><td>10</td><td>A</td><td>SI.MULTIPLE compare une valeur à une liste de valeurs exactes et prévoit une valeur par défaut.</td></tr>
</table>
`,
      },
      {
        title: "2.9 – Cas pratique : calculer les commissions de mars 2026",
        content: `
<h3>Contexte</h3>
<p>Claire FONTAINE doit calculer les commissions de mars 2026 des six commerciaux. Elle dispose d'une feuille « Commissions_Mars » : colonne A le commercial, colonne B le chiffre d'affaires net HT de mars, colonne C la marge de mars. La feuille Commerciaux contient les objectifs annuels (section 1.4) et la feuille Paramètres le barème de commission (seuils en E2:E5, taux en F2:F5 : 0 € → 2 %, 20 000 € → 3 %, 50 000 € → 4 %, 100 000 € → 5 %).</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>A : Commercial</th><th>B : CA net mars</th><th>C : Marge mars</th></tr>
<tr><td>Nadia BENALI</td><td>64 300 €</td><td>20 900 €</td></tr>
<tr><td>Julien ROCHE</td><td>18 750 €</td><td>5 800 €</td></tr>
<tr><td>Sophie LEMAIRE</td><td>102 400 €</td><td>33 280 €</td></tr>
<tr><td>Marc DUVAL</td><td>50 000 €</td><td>14 000 €</td></tr>
<tr><td>Inès CARON</td><td>95 200 €</td><td>26 656 €</td></tr>
<tr><td>Thomas PERRIN</td><td>79 800 €</td><td>25 536 €</td></tr>
</table>
<h3>Consigne</h3>
<ol>
<li>En D, calculez l'objectif mensuel de chaque commercial (objectif annuel divisé par 12) en le recherchant dans la feuille Commerciaux.</li>
<li>En E, calculez le taux de réalisation (CA / objectif mensuel) ; en F, le taux de marge (marge / CA).</li>
<li>En G, affichez le statut : « Objectif atteint » à partir de 100 %, « Proche » à partir de 80 %, « En retard » en dessous.</li>
<li>En H, recherchez le taux de commission dans le barème ; en I, calculez la commission.</li>
<li>En J, calculez une prime de 300 € si l'objectif est atteint <strong>et</strong> si le taux de marge est d'au moins 30 % ; sinon 0.</li>
<li>Calculez le total à verser par commercial et pour l'équipe.</li>
<li>Réécrivez les formules de D et de H pour Excel 2016 (sans RECHERCHEX ni SI.CONDITIONS).</li>
</ol>
<h3>Corrigé détaillé</h3>
<h4>Les formules (ligne 2, à recopier jusqu'en ligne 7)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Colonne</th><th>Formule</th></tr>
<tr><td>D Objectif mensuel</td><td>=RECHERCHEX(A2;Commerciaux!$A$2:$A$7;Commerciaux!$C$2:$C$7;0)/12</td></tr>
<tr><td>E Réalisation</td><td>=B2/D2 (format Pourcentage, 2 décimales)</td></tr>
<tr><td>F Taux de marge</td><td>=C2/B2</td></tr>
<tr><td>G Statut</td><td>=SI.CONDITIONS(E2&gt;=1;"Objectif atteint";E2&gt;=0,8;"Proche";VRAI;"En retard")</td></tr>
<tr><td>H Taux de commission</td><td>=RECHERCHEX(B2;Paramètres!$E$2:$E$5;Paramètres!$F$2:$F$5;;-1)</td></tr>
<tr><td>I Commission</td><td>=ARRONDI(B2*H2;2)</td></tr>
<tr><td>J Prime</td><td>=SI(ET(E2&gt;=1;F2&gt;=30%);300;0)</td></tr>
<tr><td>K Total à verser</td><td>=I2+J2</td></tr>
</table>
<h4>Les résultats</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Commercial</th><th>Objectif mensuel</th><th>Réalisation</th><th>Taux de marge</th><th>Statut</th><th>Taux</th><th>Commission</th><th>Prime</th><th>Total</th></tr>
<tr><td>Nadia BENALI</td><td>87 500,00 €</td><td>73,49 %</td><td>32,50 %</td><td>En retard</td><td>4 %</td><td>2 572,00 €</td><td>0 €</td><td>2 572,00 €</td></tr>
<tr><td>Julien ROCHE</td><td>81 666,67 €</td><td>22,96 %</td><td>30,93 %</td><td>En retard</td><td>2 %</td><td>375,00 €</td><td>0 €</td><td>375,00 €</td></tr>
<tr><td>Sophie LEMAIRE</td><td>100 000,00 €</td><td>102,40 %</td><td>32,50 %</td><td>Objectif atteint</td><td>5 %</td><td>5 120,00 €</td><td>300 €</td><td>5 420,00 €</td></tr>
<tr><td>Marc DUVAL</td><td>83 333,33 €</td><td>60,00 %</td><td>28,00 %</td><td>En retard</td><td>4 %</td><td>2 000,00 €</td><td>0 €</td><td>2 000,00 €</td></tr>
<tr><td>Inès CARON</td><td>91 666,67 €</td><td>103,85 %</td><td>28,00 %</td><td>Objectif atteint</td><td>4 %</td><td>3 808,00 €</td><td>0 €</td><td>3 808,00 €</td></tr>
<tr><td>Thomas PERRIN</td><td>93 333,33 €</td><td>85,50 %</td><td>32,00 %</td><td>Proche</td><td>4 %</td><td>3 192,00 €</td><td>0 €</td><td>3 192,00 €</td></tr>
<tr><td><strong>Équipe</strong></td><td></td><td></td><td></td><td></td><td></td><td><strong>17 067,00 €</strong></td><td><strong>300 €</strong></td><td><strong>17 367,00 €</strong></td></tr>
</table>
<h4>Les points d'attention</h4>
<ul>
<li><strong>Marc DUVAL</strong> réalise exactement 50 000 € : la correspondance exacte est prioritaire en mode -1, son taux est bien 4 % et non 3 %.</li>
<li><strong>Inès CARON</strong> dépasse son objectif mais n'obtient pas la prime : son taux de marge (26 656 / 95 200 = 28,00 %) est inférieur à 30 %. C'est précisément le rôle de ET : les deux conditions doivent être réunies.</li>
<li><strong>Thomas PERRIN</strong> a un bon taux de marge (32 %) mais n'a pas atteint son objectif (85,50 %) : pas de prime, statut « Proche ».</li>
<li>Le statut utilise 1 et 0,8 et non 100 et 80 : un taux de réalisation affiché 102,40 % vaut 1,024 dans la cellule. Écrire E2&gt;=100 donnerait « En retard » à tout le monde.</li>
<li>La division par 12 est faite dans la formule de D ; si l'objectif mensuel n'était pas linéaire (saisonnalité de la rentrée), il faudrait une table d'objectifs par mois et une double recherche (section 2.3).</li>
</ul>
<h4>Version Excel 2016</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Colonne</th><th>Formule compatible</th></tr>
<tr><td>D</td><td>=INDEX(Commerciaux!$C$2:$C$7;EQUIV(A2;Commerciaux!$A$2:$A$7;0))/12</td></tr>
<tr><td>G</td><td>=SI(E2&gt;=1;"Objectif atteint";SI(E2&gt;=0,8;"Proche";"En retard"))</td></tr>
<tr><td>H</td><td>=INDEX(Paramètres!$F$2:$F$5;EQUIV(B2;Paramètres!$E$2:$E$5;1)) (seuils triés par ordre croissant)</td></tr>
</table>
<h3>Ce que le formateur évaluera</h3>
<p>Le formateur vérifiera dans votre fichier que les recherches sont en correspondance exacte pour les noms et approximative (mode -1 ou type 1) pour le barème, que les plages sont figées, que l'ordre des tests du statut est correct, que la prime combine bien deux conditions avec ET et que les totaux sont justes (17 367,00 € pour l'équipe). Ces critères relèvent de la compétence C1 et sont repris dans la grille de l'évaluation finale du jour 3.</p>
`,
      },
    ],
  },
];
