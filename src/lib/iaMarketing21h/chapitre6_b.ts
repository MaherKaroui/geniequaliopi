import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 6.4 à 6.7. */
export const SECTIONS_6_B: CourseChapter["sections"] = [
  {
    title: "6.4 – Analyser ses performances avec l'IA, en contrôlant les chiffres",
    content: `<h3>Ce que l'IA fait bien, et ce qu'elle fait mal</h3>
<p>Un assistant d'IA conversationnelle (ChatGPT, Claude, Gemini, Le Chat de Mistral, Copilot…) est un excellent partenaire d'analyse : il trie un tableau de cinquante publications en quelques secondes, repère des points communs que vous n'auriez pas vus, reformule une tendance en langage simple et propose des pistes d'action. Mais il présente trois faiblesses qu'il faut connaître :</p>
<ul>
<li><strong>Les erreurs de calcul</strong> : un modèle de langage prédit du texte ; il peut se tromper dans une division ou une moyenne, surtout sans outil de calcul activé.</li>
<li><strong>Les « hallucinations »</strong> : il peut inventer une donnée absente, une explication ou une statistique sectorielle, avec beaucoup d'assurance.</li>
<li><strong>Les raisonnements trop rapides</strong> : il présente volontiers une simple coïncidence comme une cause.</li>
</ul>
<p>La règle est donc la même qu'aux modules précédents : <strong>l'IA propose, vous vérifiez, vous décidez</strong>.</p>
<h3>Préparer des données propres</h3>
<ol>
<li>Exportez une période suffisante : <strong>un à trois mois</strong>, ou au moins une vingtaine de publications.</li>
<li>Une ligne par publication, avec des colonnes homogènes : date, jour, heure, réseau, format (vidéo courte, carrousel, photo, texte), thème, accroche, portée, interactions, enregistrements, clics, conversions, temps de production.</li>
<li>Retirez toute donnée personnelle : pas de noms d'abonnés, pas de commentaires nominatifs, pas d'adresses de prospects. L'IA n'a besoin que de <strong>chiffres agrégés</strong>.</li>
<li>Vérifiez les paramètres de votre outil d'IA : désactivez si possible l'utilisation de vos conversations pour l'entraînement du modèle, et préférez une offre professionnelle si vous traitez régulièrement des données de l'entreprise.</li>
</ol>
<h3>Un prompt d'analyse structuré</h3>
<p>Reprenez la méthode de rédaction des prompts vue au Module 2 : audience, intention claire, contexte, limites, format attendu, exemples et données exploitables.</p>
<p><strong>Exemple pour Vélos Brindille :</strong></p>
<p><em>« Tu es analyste marketing pour une TPE. Contexte : Vélos Brindille, atelier de réparation et de vente de vélos d'occasion à Montreuil, publie sur Instagram pour obtenir des réservations d'entretien de particuliers. Voici le tableau de mes 26 publications de février et mars (colonnes : date, format, thème, accroche, portée, interactions, enregistrements, clics vers la réservation, réservations attribuées). Tâches : 1) calcule pour chaque publication le taux d'engagement (interactions / portée × 100) et le taux de clic (clics / portée × 100) ; 2) classe les cinq publications les plus performantes et les cinq moins performantes au regard des clics et des réservations, pas seulement de l'engagement ; 3) indique les points communs de chaque groupe (format, thème, jour, type d'accroche) en citant les dates des publications concernées ; 4) propose trois hypothèses à tester le mois prochain, une variable par test. Limites : n'invente aucune donnée ; si une information manque, dis-le ; signale quand un écart repose sur trop peu de cas pour conclure. Format : un tableau, puis dix lignes de synthèse au maximum. »</em></p>
<p>Ce prompt oblige l'IA à <strong>montrer son calcul</strong>, à <strong>citer ses sources</strong> (les dates des publications) et à <strong>signaler ses incertitudes</strong>. Ce sont trois garde-fous contre les hallucinations.</p>
<h3>La grille de contrôle des chiffres</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Contrôle</th><th>Comment faire</th><th>Ce que l'on évite</th></tr>
<tr><td>Recalcul manuel</td><td>Refaites à la main ou au tableur au moins deux taux, dont celui de la publication classée première</td><td>Un classement faux à cause d'une division erronée</td></tr>
<tr><td>Totaux</td><td>Comparez la somme des réservations donnée par l'IA avec celle de votre tableau</td><td>Des lignes oubliées ou dupliquées</td></tr>
<tr><td>Citations</td><td>Vérifiez que les publications citées existent et ont bien les caractéristiques annoncées</td><td>Une conclusion bâtie sur une donnée inventée</td></tr>
<tr><td>Périodes</td><td>Assurez-vous que les périodes comparées sont de même durée et comparables (vacances, météo, jours fériés)</td><td>Une « baisse » qui n'est qu'un effet de saison</td></tr>
<tr><td>Taille de l'échantillon</td><td>Méfiez-vous des conclusions tirées de deux ou trois publications</td><td>Prendre le hasard pour une tendance</td></tr>
<tr><td>Corrélation ou cause</td><td>Cherchez une autre explication possible (budget publicitaire, événement local, publication partagée par un compte influent)</td><td>Attribuer au format ce qui revient à un autre facteur</td></tr>
<tr><td>Sources externes</td><td>Toute statistique sectorielle citée par l'IA doit être retrouvée dans une source identifiable, sinon elle est écartée</td><td>Diffuser un chiffre inventé</td></tr>
</table>
<h4>Exemple de contrôle</h4>
<p>L'IA affirme : « Le carrousel du 12 mars a un taux d'engagement de 9,8 %. » Votre tableau indique 147 interactions pour une portée de 1 860. Calcul : 147 / 1 860 × 100 = 7,9 %. L'IA s'est trompée. Vous corrigez la ligne et vous lui demandez de refaire le classement en utilisant <strong>vos</strong> taux, calculés au tableur. Bonne pratique : calculez les taux dans le tableur avant l'envoi, et demandez à l'IA d'interpréter plutôt que de calculer.</p>
<h3>Lire les résultats : performants, à ajuster, à arrêter</h3>
<ul>
<li><strong>Contenus performants</strong> (au regard de l'objectif, pas seulement des « j'aime ») : on les <strong>décline</strong> (même thème dans un autre format), on les <strong>recycle</strong> (Module 4) et on en fait le modèle des prochains.</li>
<li><strong>Contenus à ajuster</strong> : bonne visibilité mais peu de clics, ou beaucoup de clics mais peu de conversions. On change <strong>une seule variable</strong> (accroche, appel à l'action ou CTA – de l'anglais <em>call to action</em> –, format, heure) avant de juger le sujet.</li>
<li><strong>Contenus à arrêter</strong> : un format qui reste faible après plusieurs essais et qui coûte beaucoup de temps de production.</li>
<li><strong>Contenus utiles sans objectif de performance</strong> : horaires de fermeture, information pratique. Ils servent la relation client ; on ne les juge pas sur la conversion.</li>
</ul>
<h3>Analyser les commentaires et les messages</h3>
<p>L'IA aide aussi à analyser le <strong>qualitatif</strong> : questions fréquentes, objections, mots employés par vos clients. Copiez les commentaires d'un mois <strong>sans les noms des auteurs</strong>, puis demandez : « Regroupe ces commentaires par thème, indique la fréquence de chaque thème et les questions qui reviennent, et propose trois sujets de contenus qui y répondent. » Pour Vélos Brindille, on découvrira peut-être que la question « combien coûte une révision ? » revient sans cesse : c'est un sujet de contenu et un frein à lever sur la page de réservation.</p>
<h3>Sobriété</h3>
<p>Chaque requête à une IA générative consomme de l'énergie et de l'eau dans les centres de données. Regroupez vos analyses une fois par mois, réutilisez vos prompts enregistrés et n'utilisez pas un modèle puissant pour une addition que votre tableur fait mieux.</p>
<h3>À retenir</h3>
<ul>
<li>Données agrégées, sans données personnelles ; taux calculés au tableur.</li>
<li>Un prompt qui demande le calcul, les citations et les incertitudes.</li>
<li>Toujours recalculer, vérifier les périodes, se méfier des petits nombres et des fausses causes.</li>
<li>Trois issues : décliner ce qui marche, ajuster une variable, arrêter ce qui coûte sans rapporter.</li>
</ul>`,
  },
  {
    title: "6.5 – Tests A/B et boucle d'amélioration continue",
    content: `<h3>Le principe du test A/B</h3>
<p>Un <strong>test A/B</strong> compare deux versions d'un même élément qui ne diffèrent que par <strong>une seule variable</strong> : la version A (référence) et la version B (variante). On mesure laquelle atteint le mieux l'objectif. Si l'on change deux choses à la fois (l'accroche <em>et</em> l'image), on ne sait plus laquelle explique le résultat.</p>
<h3>Ce que l'on peut tester</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Variable testée</th><th>KPI de jugement</th></tr>
<tr><td>Publication</td><td>Accroche (question ou chiffre), première image, format (carrousel ou vidéo courte), heure de publication</td><td>Taux d'engagement, enregistrements, clics</td></tr>
<tr><td>Appel à l'action (CTA)</td><td>« Réservez votre révision » ou « Voir les créneaux de la semaine »</td><td>Clics vers la page de réservation</td></tr>
<tr><td>Page de réservation ou landing page</td><td>Titre, position du bouton, présence du prix indicatif, nombre de champs du formulaire</td><td>Taux de conversion de la page</td></tr>
<tr><td>Courriel</td><td>Objet, expéditeur (« Karim de Vélos Brindille » ou « Vélos Brindille »)</td><td>Taux de clic</td></tr>
<tr><td>Publicité</td><td>Visuel, texte, audience</td><td>Coût par clic, coût par prospect</td></tr>
</table>
<h3>Comment mener un test quand on est une TPE</h3>
<p>Les grandes entreprises disposent d'outils qui montrent automatiquement la version A à la moitié des visiteurs et la version B à l'autre moitié, avec un calcul statistique. Certains de ces outils existent pour vous : les régies publicitaires des réseaux proposent des tests A/B intégrés, les outils d'envoi de courriels testent deux objets sur une partie de la liste, certains créateurs de sites testent deux versions de page. Pour les publications organiques, on procède plus simplement :</p>
<ul>
<li><strong>Test en alternance</strong> : pendant quatre semaines, publiez en alternance des contenus de type A et de type B, sur le même thème, aux mêmes jours et heures. Comparez les moyennes.</li>
<li><strong>Test avant/après</strong> : sur une page web, comparez quatre semaines avec la version A et quatre semaines avec la version B, en notant tout événement extérieur.</li>
</ul>
<h4>Les règles de prudence</h4>
<ul>
<li><strong>Une variable à la fois.</strong></li>
<li><strong>Une durée suffisante</strong> : au moins deux à quatre semaines, ou plusieurs publications par version.</li>
<li><strong>Des conditions comparables</strong> : mêmes jours, même saison, pas de publicité sur une seule des versions.</li>
<li><strong>Un critère de décision fixé avant</strong> : « la version B sera retenue si elle obtient nettement plus de clics sur la période ».</li>
<li><strong>Une conclusion modeste</strong> : avec de petits volumes, un écart faible peut être dû au hasard. Si l'écart est minime, on considère le test comme non concluant et l'on garde la version la plus simple à produire.</li>
</ul>
<h3>La boucle d'amélioration continue : le cycle PDCA</h3>
<p>Le pilotage s'inscrit dans une boucle bien connue des démarches qualité : la <strong>roue de Deming</strong>, ou cycle <strong>PDCA</strong>, des initiales anglaises de quatre étapes :</p>
<ol>
<li><strong>Planifier</strong> (<em>Plan</em>) : partir d'un constat du tableau de bord, formuler une hypothèse, choisir la variable, le KPI de jugement et la durée.</li>
<li><strong>Réaliser</strong> (<em>Do</em>) : mener le test ou l'action prévue, sans changer les règles en cours de route.</li>
<li><strong>Vérifier</strong> (<em>Check</em>) : mesurer avec les KPI du tableau de bord, contrôler les chiffres, comparer à la référence.</li>
<li><strong>Agir</strong> (<em>Act</em>) : généraliser ce qui fonctionne, abandonner ce qui ne fonctionne pas, puis repartir sur une nouvelle hypothèse.</li>
</ol>
<p>Chaque tour de roue est noté dans l'onglet « Tests et décisions » du tableau de bord. Au bout de six mois, vous disposez d'un recueil de règles <strong>vérifiées pour votre public</strong>, bien plus utile que les conseils généraux lus en ligne.</p>
<h3>Exemple : un cycle PDCA chez Vélos Brindille</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Contenu</th></tr>
<tr><td>Constat</td><td>En mars, les clics vers la réservation augmentent de 27 % mais le taux de conversion de la page baisse (9,3 % puis 8,8 %). 78 % des visites se font sur mobile.</td></tr>
<tr><td>Planifier</td><td>Hypothèse : afficher un prix indicatif (« révision à partir de… », selon la grille tarifaire de l'atelier) et le bouton de réservation dès le haut de la page sur mobile augmentera le taux de conversion. Variable : haut de page. KPI : taux de conversion de la page. Durée : 4 semaines contre les 4 semaines précédentes. Critère : retenir la nouvelle version si le taux dépasse nettement 10 %.</td></tr>
<tr><td>Réaliser</td><td>Modification de la page le 1er avril ; aucun autre changement sur la page ; les publications continuent au même rythme.</td></tr>
<tr><td>Vérifier</td><td>Taux de conversion en avril : 11,6 % (chiffre fictif). Contrôle : nombre de visiteurs comparable, pas de campagne publicitaire, avril reste une période de forte demande, ce qui invite à confirmer en mai.</td></tr>
<tr><td>Agir</td><td>Version conservée ; confirmation en mai. Nouvelle hypothèse : un CTA « Voir les créneaux de la semaine » génère plus de clics que « Réservez ».</td></tr>
</table>
<h3>À retenir</h3>
<ul>
<li>Un test A/B compare deux versions qui ne diffèrent que par une variable.</li>
<li>Pour les publications organiques, on teste en alternance ou en avant/après, avec prudence.</li>
<li>Le critère de décision est fixé avant le test.</li>
<li>PDCA : planifier, réaliser, vérifier, agir ; chaque cycle est documenté.</li>
</ul>`,
  },
  {
    title: "6.6 – Mettre en place une veille active",
    content: `<h3>Pourquoi une veille « active »</h3>
<p>La <strong>veille</strong> consiste à surveiller de façon organisée ce qui se passe dans votre environnement pour en tirer des décisions. Elle est <strong>active</strong> quand elle est planifiée, outillée, régulière et qu'elle débouche sur des actions : un nouveau sujet de contenu, un format à essayer, une règle à appliquer, une offre à ajuster. Lire son fil d'actualité au hasard n'est pas de la veille. Votre analyse de l'environnement du Module 1 était une photographie ; la veille en est le film.</p>
<h3>Quatre domaines à surveiller</h3>
<h4>1. La veille sectorielle et de tendances</h4>
<ul>
<li>Évolution de votre marché : pour Vélos Brindille, la pratique du vélo en Île-de-France, les aides à l'achat, le forfait mobilités durables pour les salariés, les aménagements cyclables à Montreuil.</li>
<li>Tendances de contenus : formats et sujets qui montent sur vos réseaux, recherches populaires liées à votre activité (outils de tendances de recherche comme Google Trends).</li>
<li>Questions de vos clients : commentaires, avis, forums, groupes locaux.</li>
</ul>
<h4>2. La veille concurrentielle</h4>
<ul>
<li>Les trois à cinq concurrents identifiés au Module 1 : nouveaux formats, nouvelles offres, prix affichés, fréquence de publication, contenus qui suscitent le plus de réactions, questions et critiques dans leurs commentaires et avis.</li>
<li>Des comptes inspirants hors de votre secteur ou de votre ville, pour les idées de formats.</li>
<li>Les bibliothèques publicitaires publiques des réseaux, qui montrent les publicités actives d'une page (Bibliothèque publicitaire de Meta, par exemple).</li>
</ul>
<p>Règle d'éthique et de droit : <strong>on s'inspire, on ne copie pas</strong>. Reprendre le texte, la photo ou la vidéo d'un concurrent porte atteinte à ses droits d'auteur (Code de la propriété intellectuelle) et peut constituer un acte de concurrence déloyale ou parasitaire. Observez les tendances, puis créez vos propres contenus.</p>
<h4>3. La veille réglementaire</h4>
<p>Le cadre change vite, et le Module 3 vous a montré qu'il s'applique aux TPE. Points à suivre :</p>
<ul>
<li><strong>Règlement européen sur l'IA</strong> (AI Act, règlement UE 2024/1689) : entré en vigueur le 1er août 2024, il s'applique par étapes. Les pratiques interdites et l'obligation de maîtrise de l'IA (article 4) s'appliquent depuis le 2 février 2025, les obligations des fournisseurs de modèles d'IA à usage général depuis le 2 août 2025, la plupart des autres dispositions, dont les obligations de transparence de l'article 50 (contenus générés ou manipulés, hypertrucages), depuis le 2 août 2026 ; certaines obligations relatives aux systèmes à haut risque suivent jusqu'en août 2027. Suivez les lignes directrices et codes de bonne pratique publiés par la Commission, ainsi que les éventuels ajustements de calendrier (paquet « omnibus numérique » proposé par la Commission en novembre 2025).</li>
<li><strong>Données personnelles</strong> : RGPD (règlement UE 2016/679), loi Informatique et Libertés, recommandations et sanctions de la CNIL (prospection commerciale, traceurs, IA).</li>
<li><strong>Plateformes</strong> : règlement sur les services numériques (DSA, règlement UE 2022/2065) et conditions d'utilisation de chaque réseau, notamment sur l'étiquetage des contenus générés par IA.</li>
<li><strong>Consommation</strong> : règles sur les avis en ligne et sur l'influence commerciale (loi n° 2023-451 du 9 juin 2023), pratiques commerciales trompeuses, contrôles de la DGCCRF.</li>
</ul>
<p>Sources fiables : sites de la CNIL, de la DGCCRF, Légifrance, EUR-Lex, site de la Commission européenne (Bureau européen de l'IA), lettres d'information des organisations professionnelles et des chambres consulaires (CCI, CMA).</p>
<h4>4. La veille algorithmique et technologique</h4>
<ul>
<li><strong>Annonces officielles des plateformes</strong> : centres d'aide, blogs et comptes dédiés aux créateurs et aux professionnels, pages de transparence qui expliquent les systèmes de recommandation (le DSA impose aux très grandes plateformes d'expliquer leurs principaux paramètres de recommandation).</li>
<li><strong>Nouveautés des outils d'IA</strong> : nouvelles fonctions, nouvelles conditions d'utilisation (droits sur les contenus générés, utilisation de vos données), changements de prix.</li>
<li><strong>Prudence</strong> : beaucoup de « secrets de l'algorithme » circulent sans preuve. Privilégiez les sources officielles et <strong>vos propres tests</strong>.</li>
</ul>
<h3>Les outils de collecte</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Outil</th><th>Exemples</th><th>Usage</th></tr>
<tr><td>Alertes par mots-clés</td><td>Google Alerts, Talkwalker Alerts</td><td>Recevoir par courriel les nouvelles pages contenant « Vélos Brindille », « réparation vélo Montreuil », le nom des concurrents</td></tr>
<tr><td>Lecteur de flux RSS</td><td>Feedly, Inoreader, NetNewsWire</td><td>Le <strong>RSS</strong> (<em>Really Simple Syndication</em>) est un format qui permet de recevoir dans un seul outil les nouveaux articles de sites choisis : CNIL, blogs officiels des plateformes, presse spécialisée vélo, presse locale</td></tr>
<tr><td>Outils d'écoute sociale</td><td>Mention, Brand24, Agorapulse (offres payantes)</td><td>Suivre les mentions de la marque et de mots-clés sur les réseaux</td></tr>
<tr><td>Listes et abonnements</td><td>Listes privées de comptes, notifications, lettres d'information</td><td>Suivre les concurrents et les sources clés sans dépendre du fil d'actualité</td></tr>
<tr><td>Outil de capture</td><td>Tableur, Notion, outil de prise de notes</td><td>Stocker chaque élément utile avec sa date, sa source, son lien et l'action envisagée</td></tr>
<tr><td>Assistant d'IA</td><td>Assistant conversationnel, avec recherche web activée ou non</td><td>Résumer, classer, extraire les implications ; jamais comme source unique</td></tr>
</table>
<h3>La synthèse de veille assistée par l'IA</h3>
<p>Une fois par semaine, collez dans l'assistant les titres, extraits et liens collectés, puis utilisez un prompt de ce type :</p>
<p><em>« Voici les éléments de veille collectés cette semaine pour Vélos Brindille, atelier de réparation et de vente de vélos d'occasion à Montreuil, qui vise les particuliers et les entreprises voisines. Chaque élément comporte sa source et son lien. Résume en dix lignes maximum ce qui est utile pour l'atelier, classe chaque point en « à agir », « à surveiller » ou « sans intérêt », indique la source de chaque point et signale ce qui doit être vérifié dans le texte d'origine. N'ajoute aucune information qui ne figure pas dans les éléments fournis. »</em></p>
<p>Ensuite, <strong>ouvrez la source</strong> de chaque point classé « à agir » avant de décider. Un résumé d'IA peut déformer une règle juridique ou dater mal une annonce.</p>
<h3>L'organisation hebdomadaire : 30 minutes</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Moment</th><th>Action</th><th>Durée</th></tr>
<tr><td>Au fil de la semaine</td><td>Les alertes et flux s'accumulent ; vous capturez d'un clic ce qui paraît utile</td><td>Quelques minutes</td></tr>
<tr><td>Vendredi, 9h00</td><td>Tri des alertes et du lecteur RSS ; tour des comptes concurrents</td><td>15 min</td></tr>
<tr><td>Vendredi, 9h15</td><td>Synthèse assistée par l'IA et vérification des sources « à agir »</td><td>10 min</td></tr>
<tr><td>Vendredi, 9h25</td><td>Décision : une idée de contenu ajoutée au calendrier éditorial, une action réglementaire éventuelle, une idée de test</td><td>5 min</td></tr>
<tr><td>Une fois par mois</td><td>Revue des sources : supprimer celles qui n'apportent rien, en ajouter une</td><td>10 min</td></tr>
</table>
<h3>À retenir</h3>
<ul>
<li>Quatre domaines : secteur et tendances, concurrents, réglementation, algorithmes et outils.</li>
<li>Alertes, flux RSS et listes collectent ; l'IA résume ; vous vérifiez la source.</li>
<li>On s'inspire des concurrents, on ne copie pas.</li>
<li>30 minutes par semaine, terminées par au moins une décision.</li>
</ul>`,
  },
  {
    title: "6.7 – Construire son plan d'action à 90 jours",
    content: `<h3>Passer de la formation à la pratique</h3>
<p>La formation se termine ; votre stratégie de contenus, elle, commence vraiment. Un <strong>plan d'action à 90 jours</strong> transforme les productions des six modules en un programme réaliste, découpé en trois mois. Pourquoi 90 jours ? C'est assez long pour mesurer des tendances et mener deux ou trois tests, assez court pour rester concret.</p>
<h3>Les principes</h3>
<ul>
<li><strong>Peu d'objectifs</strong> : deux ou trois, ceux de votre tableau de bord.</li>
<li><strong>Des actions datées</strong> et attribuées (qui fait quoi, même si « qui » est toujours vous).</li>
<li><strong>Un temps disponible réaliste</strong> : partez des heures que vous pouvez vraiment consacrer chaque semaine.</li>
<li><strong>Des points d'étape</strong> : un rituel mensuel du tableau de bord et un bilan au 90e jour.</li>
<li><strong>De la conformité dès le départ</strong> : mentions légales, politique de confidentialité, consentements, transparence sur les contenus générés par IA lorsque c'est requis.</li>
</ul>
<h3>Exemple : le plan à 90 jours de Vélos Brindille</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Période</th><th>Priorité</th><th>Actions</th><th>Indicateur de réussite</th></tr>
<tr><td>Mois 1 (jours 1 à 30) – Fondations</td><td>Mesurer correctement</td><td>Créer le tableau de bord (tableur, 4 blocs) ; ajouter des liens UTM partout ; poser la question « Comment nous avez-vous connus ? » à chaque réservation ; vérifier la conformité du bandeau de cookies et du formulaire du guide B2B ; installer les alertes et le lecteur RSS ; enregistrer les prompts d'analyse et de veille</td><td>Tableau de bord rempli pour le mois 1 ; 100 % des liens suivis</td></tr>
<tr><td>Mois 2 (jours 31 à 60) – Tester</td><td>Améliorer la conversion</td><td>Test A/B du haut de la page de réservation sur mobile ; série de 4 vidéos courtes « diagnostic en 30 secondes » recyclées en carrousels ; 2 publications par semaine sur le profil LinkedIn de Karim pour le B2B ; relance par courriel des personnes ayant téléchargé le guide, avec leur consentement</td><td>Taux de conversion de la page supérieur à 10 % ; 2 rendez-vous B2B</td></tr>
<tr><td>Mois 3 (jours 61 à 90) – Consolider</td><td>Généraliser ce qui marche</td><td>Généraliser la version gagnante ; arrêter le format le moins rentable en temps ; second test (CTA) ; témoignage d'une première entreprise abonnée, avec son accord écrit ; bilan des 90 jours avec l'IA, chiffres contrôlés</td><td>55 réservations dans le mois ; 1 à 2 abonnements B2B signés ; temps de communication sous 4 h par semaine</td></tr>
</table>
<p>Les cibles restent des <strong>objectifs</strong>, pas des promesses : le bilan dira ce qui a été atteint, et pourquoi.</p>
<h3>Le bilan du 90e jour</h3>
<ol>
<li>Comparer chaque KPI principal à sa cible et à la situation de départ.</li>
<li>Relire l'onglet « Tests et décisions » : quelles règles ont été confirmées ?</li>
<li>Relire la veille du trimestre : quels changements de l'environnement faut-il intégrer ?</li>
<li>Faire rédiger par l'IA une première synthèse à partir des chiffres agrégés, puis la corriger.</li>
<li>Ajuster les objectifs et écrire le plan des 90 jours suivants.</li>
</ol>
<h3>Une trame de prompt pour le bilan</h3>
<p><em>« Voici le tableau de bord de Vélos Brindille sur trois mois (KPI, cibles, réalisé, commentaires) et la liste des tests menés avec leurs résultats. Rédige un bilan en trois parties : ce qui a progressé, ce qui n'a pas progressé, ce que nous avons appris. Propose ensuite trois priorités pour le trimestre suivant, chacune reliée à un chiffre du tableau. Cite les chiffres utilisés, n'en invente aucun et signale les conclusions fragiles. »</em></p>
<h3>À retenir</h3>
<ul>
<li>Trois mois : mesurer, tester, consolider.</li>
<li>Des actions datées, compatibles avec le temps disponible.</li>
<li>Un bilan chiffré et contrôlé au 90e jour, qui lance le plan suivant.</li>
</ul>`,
  },
];
