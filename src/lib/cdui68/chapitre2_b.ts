import type { CourseChapter } from "../courseContent";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 2 : sections 2.9 à 2.18 (C6, quiz, cas pratique et grille d'auto-évaluation du CCP2). */
export const SECTIONS_2_B: CourseChapter["sections"] = [
  {
    title: "2.9 – C6 : pourquoi faire de la veille, et les quatre types de veille",
    content: `<h3>Ce que demande la compétence C6</h3>
<p>La compétence C6 du bloc CCP2 s'intitule <strong>« Assurer une veille professionnelle et développer les compétences collectives de son équipe »</strong> (6 heures dans cette formation). Un designer qui ne se tient pas informé décroche vite, car outils, normes et usages changent chaque année ; un designer qui garde ses découvertes pour lui fait perdre du temps à son équipe. Le jury attend donc que vous sachiez organiser une veille méthodique et la transmettre (revues, ateliers, documentation, mentorat) dans un projet conduit avec des méthodes collaboratives.</p>
<h3>Le cycle de la veille</h3>
<p>La <strong>veille</strong> est une activité <em>organisée et continue</em> de collecte, de tri, d'analyse et de diffusion d'informations utiles à une décision. Elle se distingue de la curiosité spontanée (sans méthode ni trace) et de la recherche ponctuelle (qui s'arrête une fois le besoin satisfait). Elle suit cinq étapes : <strong>définir</strong> les questions, <strong>collecter</strong>, <strong>trier et analyser</strong>, <strong>capitaliser</strong>, <strong>diffuser et exploiter</strong> ; puis on ajuste le périmètre.</p>
<h3>Les quatre types de veille du designer UI</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Type</th><th>Ce qu'on surveille</th><th>Exemple de question</th></tr>
<tr><td><strong>Technologique</strong></td><td>Logiciels de conception, nouvelles fonctions HTML et CSS, compatibilité des navigateurs, CMS, outils d'IA générative</td><td>Telle propriété CSS est-elle utilisable sur tous les navigateurs ciblés ?</td></tr>
<tr><td><strong>Concurrentielle</strong></td><td>Sites, applications, réseaux sociaux et campagnes des concurrents du client ; offres des studios concurrents</td><td>Comment les autres fromageries en ligne présentent-elles la livraison ?</td></tr>
<tr><td><strong>Réglementaire</strong></td><td>Accessibilité, données personnelles, cookies, commerce électronique, droit d'auteur, éco-conception</td><td>Quelles obligations l'European Accessibility Act impose-t-il à une boutique en ligne ?</td></tr>
<tr><td><strong>Design</strong></td><td>Tendances graphiques, typographie, motion design, systèmes de design publics, recherches en ergonomie</td><td>Quelles recommandations récentes sur la taille des cibles tactiles ?</td></tr>
</table>
<h3>Les repères réglementaires à suivre en priorité</h3>
<ul>
<li><strong>Accessibilité</strong> : le RGAA 4.1 publié par la DINUM, fondé sur les WCAG du W3C ; les WCAG 2.2 (octobre 2023) ajoutent des critères sur la taille minimale des cibles, le focus non masqué, les alternatives au glisser-déposer et l'authentification accessible ; l'<strong>European Accessibility Act</strong> (directive (UE) 2019/882), applicable depuis le <strong>28 juin 2025</strong>, étend les obligations à de nombreux services privés, dont le commerce électronique.</li>
<li><strong>Données personnelles</strong> : le RGPD et les recommandations de la CNIL sur les cookies et traceurs (consentement préalable, refus aussi simple que l'acceptation).</li>
<li><strong>Éco-conception</strong> : le RGESN, publié par l'Arcep et l'Arcom avec la DINUM, l'ADEME et la CNIL.</li>
</ul>
<h3>Exemple du fil rouge</h3>
<p>Au lancement du projet Fromagerie Belcourt, Inès fixe quatre questions avec la directrice de l'Atelier Pixelune : quelles fonctions de Figma peuvent accélérer le design system de la boutique (technologique) ; comment trois fromageries et deux épiceries fines présentent leurs commandes en ligne (concurrentielle) ; quelles obligations d'accessibilité et de consentement s'appliquent à une petite boutique en ligne (réglementaire) ; quelles tendances graphiques de l'artisanat alimentaire restent lisibles et accessibles (design).</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>C6 associe une veille méthodique et le développement des compétences collectives de l'équipe.</li>
<li>Cycle : définir, collecter, trier et analyser, capitaliser, diffuser et exploiter.</li>
<li>Quatre types : technologique, concurrentielle, réglementaire, design.</li>
<li>Socle réglementaire : RGAA 4.1, WCAG 2.2, European Accessibility Act (28/06/2025), RGPD et traceurs, RGESN.</li>
</ul></div>`,
  },
  {
    title: "2.10 – Sources fiables, vérification de l'information et outils de veille",
    content: `<h3>Hiérarchiser les sources</h3>
<ul>
<li><strong>Sources primaires</strong>, qui produisent l'information : textes officiels (Légifrance, EUR-Lex), recommandations du W3C, référentiels de la DINUM, de la CNIL, de l'Arcep ou de l'Arcom, notes de version des éditeurs, documentation officielle (MDN Web Docs).</li>
<li><strong>Sources secondaires</strong>, qui expliquent : blogs spécialisés, études d'ergonomie (Nielsen Norman Group), conférences, podcasts.</li>
<li><strong>Sources tertiaires</strong>, qui résument : fils de réseaux sociaux, agrégateurs, vidéos courtes.</li>
</ul>
<p>Règle pratique : une information qui va changer une maquette, un devis ou un conseil au client est <strong>remontée jusqu'à sa source primaire</strong>. Un message annonçant « nouvelle obligation pour tous les sites » n'est qu'un signal.</p>
<h3>Vérifier une information en six questions</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Ce que l'on vérifie</th></tr>
<tr><td>Qui parle ?</td><td>Auteur identifié, compétence, éventuel intérêt commercial</td></tr>
<tr><td>Quand ?</td><td>Date de publication et de mise à jour ; un article de 2019 ignore les WCAG 2.2</td></tr>
<tr><td>D'où vient l'information ?</td><td>Sources citées, lien vers le texte officiel</td></tr>
<tr><td>Est-ce confirmé ailleurs ?</td><td>Recoupement avec une source indépendante, de préférence primaire</td></tr>
<tr><td>Le contexte est-il le même ?</td><td>Droit français ou étranger, site public ou privé, version du logiciel</td></tr>
<tr><td>Fait ou opinion ?</td><td>Constat mesuré avec méthode, ou simple avis</td></tr>
</table>
<p>La même grille s'applique aux réponses d'une IA générative : une réponse plausible n'est pas une source, et ses références peuvent être inexactes. On ne transmet jamais au client une affirmation réglementaire non vérifiée.</p>
<h3>Les outils de collecte</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Outil</th><th>Principe et exemples</th><th>Bon usage</th></tr>
<tr><td>Agrégateur RSS</td><td>Rassemble les nouveaux articles des sites suivis (Feedly, Inoreader, NetNewsWire)</td><td>Dossiers par type de veille ; lecture à heure fixe</td></tr>
<tr><td>Alertes</td><td>Message quand un mot-clé apparaît (Google Alerts, Talkwalker Alerts)</td><td>Expressions précises entre guillemets ; envoi groupé</td></tr>
<tr><td>Lettres d'information</td><td>Sélection éditoriale par courriel (organismes publics, médias spécialisés)</td><td>Dossier dédié ; désabonnement de ce qui n'est jamais lu</td></tr>
<tr><td>Communautés</td><td>Groupes professionnels, forums, rencontres locales, conférences</td><td>Repérer les questions récurrentes, citer ses sources</td></tr>
<tr><td>Réseaux sociaux</td><td>Comptes de professionnels et d'organismes</td><td>Listes thématiques plutôt que fil général</td></tr>
<tr><td>Surveillance de pages et marque-pages partagés</td><td>Détection des modifications d'une page ; liens étiquetés en équipe (Raindrop)</td><td>Suivre la page livraison d'un concurrent ; étiquettes communes</td></tr>
</table>
<h3>Proposer son propre flux RSS</h3>
<p>Le carnet de veille de l'Atelier Pixelune peut publier un flux RSS 2.0 (domaine fictif) :</p>
<pre><code>&lt;rss version="2.0"&gt;
  &lt;channel&gt;
    &lt;title&gt;Carnet de veille – Atelier Pixelune&lt;/title&gt;
    &lt;link&gt;https://exemple.fr/veille&lt;/link&gt;
    &lt;description&gt;Sélection commentée en design UI&lt;/description&gt;
    &lt;item&gt;
      &lt;title&gt;Cibles tactiles : ce que change WCAG 2.2&lt;/title&gt;
      &lt;link&gt;https://exemple.fr/veille/cibles&lt;/link&gt;
    &lt;/item&gt;
  &lt;/channel&gt;
&lt;/rss&gt;</code></pre>
<p>Dans l'en-tête HTML, <code>&lt;link rel="alternate" type="application/rss+xml" href="/veille/flux.xml"&gt;</code> permet aux agrégateurs de le découvrir.</p>
<h3>La veille en anglais</h3>
<p>Spécifications du W3C, notes de version et études d'ergonomie paraissent d'abord en anglais. Conseils : tenir un <strong>glossaire</strong> (<em>contrast ratio</em> : rapport de contraste ; <em>focus indicator</em> : indicateur de focus ; <em>target size</em> : taille de cible ; <em>design tokens</em> : jetons de design ; <em>release notes</em> : notes de version ; <em>deprecated</em> : obsolète ; <em>breaking change</em> : changement incompatible) ; lire d'abord titre, résumé et intertitres ; contrôler les termes techniques d'une traduction automatique (<em>success criterion</em> se traduit « critère de succès ») ; privilégier les traductions autorisées des normes.</p>
<h3>Exemple du fil rouge</h3>
<p>Inès crée quatre dossiers dans son agrégateur : « Outils » (notes de version de Figma et WordPress, MDN), « Réglementation » (CNIL, DINUM, Arcep et Arcom), « Design » (Nielsen Norman Group, système de design de l'État) et « Concurrence » (cinq commerces). Elle ajoute deux alertes : « European Accessibility Act commerce » et le nom du principal concurrent. Lecture : 20 minutes chaque matin ; analyse : une heure le vendredi.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Remonter à la source primaire avant toute décision.</li>
<li>Vérifier : qui, quand, d'où, recoupement, contexte, fait ou opinion ; idem pour l'IA générative.</li>
<li>Outils : agrégateur RSS, alertes, lettres, communautés, listes thématiques, surveillance de pages, marque-pages partagés.</li>
<li>Veille en anglais : glossaire, lecture sélective, vérification des termes techniques.</li>
</ul></div>`,
  },
  {
    title: "2.11 – Organiser et capitaliser la veille : fiches et base de connaissances",
    content: `<h3>Organiser son temps de veille</h3>
<p>Une veille non conservée se perd : on relit trois fois le même article et un collègue refait la même recherche. <strong>Capitaliser</strong>, c'est transformer une lecture en connaissance réutilisable : résumée, classée, datée, reliée à une décision. Pour que la veille résiste à la production :</p>
<ul>
<li>la <strong>planifier</strong> : 15 à 30 minutes par jour, ou deux créneaux d'une heure par semaine, inscrits dans l'agenda ;</li>
<li>trier en trois piles : « à lire maintenant » (utile au projet), « plus tard », « à ignorer » ;</li>
<li>limiter les sources : quinze sources lues valent mieux que deux cents flux jamais ouverts ;</li>
<li>faire un <strong>bilan trimestriel</strong> des sources et des sujets.</li>
</ul>
<h3>La fiche de veille</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Contenu attendu</th></tr>
<tr><td>Titre</td><td>Un constat : « WCAG 2.2 : cibles d'au moins 24 × 24 pixels CSS »</td></tr>
<tr><td>Type</td><td>Technologique, concurrentielle, réglementaire ou design</td></tr>
<tr><td>Source</td><td>Nom, auteur, date de publication et de consultation ; source primaire si possible</td></tr>
<tr><td>Fiabilité</td><td>Source officielle, spécialisée ou avis ; recoupement effectué</td></tr>
<tr><td>Résumé</td><td>Trois à cinq phrases reformulées</td></tr>
<tr><td>Impact et action</td><td>Ce qui change (composant, devis, conseil client) ; action, responsable, échéance</td></tr>
<tr><td>Mots-clés et statut</td><td>Étiquettes communes ; auteur ; statut : à discuter, validée, appliquée, obsolète</td></tr>
</table>
<p>Le résumé respecte le <strong>droit d'auteur</strong> : on reformule, on cite brièvement entre guillemets avec la source, on ne recopie pas un article entier et on ne réutilise pas les visuels d'autrui dans un livrable sans autorisation.</p>
<h3>La base de connaissances</h3>
<p>Les fiches sont rassemblées dans un wiki ou un espace collaboratif (Notion, Confluence), une base légère (Airtable) ou un dossier partagé bien organisé. Cinq règles : une <strong>structure stable</strong> par type de veille puis par thème ; des <strong>étiquettes communes</strong> ; un <strong>modèle de fiche unique</strong> ; une <strong>date et un statut</strong> sur chaque fiche (les fiches obsolètes sont marquées, pas effacées sans trace) ; un <strong>responsable</strong> qui fait le tri chaque mois. La base ne contient pas de données personnelles inutiles (coordonnées ou captures de comptes clients) et ses droits d'accès sont maîtrisés.</p>
<h3>Le lien avec le design system</h3>
<p>Quand la veille modifie le design system (composants, jetons, règles d'usage), la fiche sert de justification dans le journal des modifications : « boutons d'icône portés à 44 × 44 pixels – voir fiche n° 12 ». Un nouvel arrivant comprend ainsi pourquoi la règle existe.</p>
<h3>Exemple du fil rouge : une fiche d'Inès</h3>
<p><strong>Titre</strong> : « Boutique en ligne : obligations d'accessibilité depuis le 28 juin 2025 ». <strong>Type</strong> : réglementaire. <strong>Source</strong> : directive (UE) 2019/882 sur EUR-Lex et sa transposition sur Légifrance. <strong>Résumé</strong> : le commerce électronique est couvert ; les microentreprises de services (moins de 10 personnes et chiffre d'affaires ou bilan annuel n'excédant pas 2 millions d'euros) sont exemptées. <strong>Impact</strong> : la fromagerie, quatre personnes, relève probablement de l'exemption ; le studio recommande malgré tout une conception conforme au RGAA, pour ses clients âgés et pour anticiper sa croissance. <strong>Action</strong> : ligne « audit d'accessibilité simplifié » au devis ; situation juridique exacte à faire confirmer par le conseil de la cliente. <strong>Statut</strong> : à discuter.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Capitaliser : résumer, classer, dater, relier à une action.</li>
<li>Fiche de veille : titre-constat, type, source datée, fiabilité, résumé reformulé, impact et action, mots-clés, statut.</li>
<li>Base de connaissances : structure stable, étiquettes communes, modèle unique, statuts, un responsable.</li>
<li>Droit d'auteur et données personnelles respectés ; le design system renvoie aux fiches qui justifient ses décisions.</li>
</ul></div>`,
  },
  {
    title: "2.12 – Partager avec l'équipe : revues de design, ateliers, mentorat, documentation",
    content: `<h3>Les compétences collectives</h3>
<p>Les <strong>compétences collectives</strong> sont ce que l'équipe sait faire ensemble mieux que chacun séparément : vocabulaire commun, règles partagées, composants réutilisés, capacité à se relire. Le designer UI y contribue par quatre leviers.</p>
<h3>La revue de design</h3>
<p>Séance où l'on présente une maquette ou un prototype à des pairs avant de poursuivre. Ce n'est ni une validation client, ni un jugement sur la personne.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Bonne pratique</th></tr>
<tr><td>Préparation</td><td>Objectif de l'écran, public, contraintes et <strong>type de retour attendu</strong> (« la hiérarchie de l'information, pas les couleurs »)</td></tr>
<tr><td>Présentation</td><td>Cinq minutes au plus, parcours montré dans l'ordre réel</td></tr>
<tr><td>Retours</td><td>Questions de compréhension d'abord ; puis retours factuels liés aux utilisateurs : « Sur mobile, le bouton Ajouter au panier passe sous la ligne de flottaison » plutôt que « je n'aime pas »</td></tr>
<tr><td>Synthèse</td><td>Le présentateur reformule, choisit ce qu'il retient et note les actions</td></tr>
</table>
<p>Chaque revue comprend une <strong>vérification d'accessibilité</strong> rapide : contraste (4,5:1 pour le texte courant selon les WCAG), ordre de tabulation, focus visible, taille des cibles, alternatives textuelles, information non portée par la seule couleur. La veille réglementaire devient ainsi une habitude d'équipe.</p>
<h3>L'atelier interne</h3>
<p>Il transmet une compétence par la pratique : 45 à 90 minutes, un objectif unique, une démonstration, un exercice pour chacun, une mise en commun. Exemples : « Variables de couleur et mode sombre dans Figma », « Tester une page au clavier et au lecteur d'écran », « Appliquer trois critères du RGESN ». Le support et le corrigé rejoignent la base de connaissances. Formats plus légers : le déjeuner-conférence et la <strong>revue de veille</strong> (chacun présente une fiche en trois minutes).</p>
<h3>Le mentorat et le binômage</h3>
<p>Le <strong>mentorat</strong> associe une personne expérimentée et une débutante sur plusieurs semaines, avec des objectifs écrits, des rendez-vous réguliers et un droit à l'erreur ; le mentor pose des questions plutôt que de faire à la place. Le <strong>binômage</strong> (travail à deux sur un même fichier) transmet gestes et raisonnements difficiles à documenter. Le mentorat peut être inversé : une junior à l'aise avec un nouvel outil le présente à un senior.</p>
<h3>Documenter le design system</h3>
<p>La documentation permet à chacun d'utiliser un composant sans interroger son auteur. Pour chaque composant :</p>
<ul>
<li><strong>nom et fonction</strong> (« Bouton principal : action la plus importante, un seul par écran ») ;</li>
<li><strong>variantes et états</strong> : normal, survol, focus, actif, désactivé, chargement, erreur ;</li>
<li><strong>règles d'usage</strong> « à faire / à ne pas faire » illustrées ;</li>
<li><strong>jetons</strong> : couleurs, typographie, espacements, rayons ;</li>
<li><strong>accessibilité</strong> : contraste, intitulé accessible, clavier, taille de cible ;</li>
<li><strong>journal des modifications</strong> : version, date, motif.</li>
</ul>
<p>Outils : bibliothèque partagée de Figma, outils dédiés (zeroheight, Supernova), Storybook côté développement. Le système de design de l'État (DSFR), Material Design ou les Human Interface Guidelines d'Apple sont de bons modèles de structure.</p>
<h3>Exemple du fil rouge</h3>
<p>Inès anime un atelier d'une heure : « Construire le bouton de la Fromagerie Belcourt ». Chacun crée les états du bouton et vérifie le contraste du libellé blanc sur le vert olive de la charte (5,2:1, conforme). En revue, le développeur remarque que le focus n'est signalé que par un changement de teinte : l'équipe ajoute un contour contrasté de 2 pixels et publie la version 1.3 de la documentation (« focus visible renforcé, WCAG 2.2 »).</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Quatre leviers : revue de design, atelier, mentorat ou binômage, documentation.</li>
<li>Revue : type de retour annoncé, retours factuels, vérification d'accessibilité, synthèse et actions.</li>
<li>Atelier : un objectif, une démonstration, une pratique, une mise en commun, un support conservé.</li>
<li>Composant documenté : fonction, états, règles d'usage, jetons, accessibilité, journal des modifications.</li>
</ul></div>`,
  },
  {
    title: "2.13 – Méthodes agiles et outils collaboratifs",
    content: `<h3>Pourquoi l'agilité</h3>
<p>Dans un projet numérique, le client découvre ses besoins en voyant les maquettes et les tests révèlent des problèmes imprévus. Les <strong>méthodes agiles</strong>, issues du Manifeste agile (2001), y répondent par des cycles courts, des livraisons fréquentes, la collaboration avec le client et l'adaptation au changement. Le modèle <strong>en cascade</strong> (analyse, conception, réalisation, tests, livraison en phases complètes) convient aux projets très stables mais découvre les erreurs tard. Beaucoup de studios combinent un cadrage initial solide et une réalisation en cycles courts.</p>
<h3>Scrum</h3>
<p>Cadre décrit dans le Scrum Guide de Ken Schwaber et Jeff Sutherland (version de novembre 2020).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Description</th></tr>
<tr><td>Sprint</td><td>Cycle fixe d'un mois au plus (souvent deux semaines) qui produit un incrément utilisable</td></tr>
<tr><td>Rôles</td><td>Product Owner (valeur du produit, ordre du backlog), Scrum Master (garant du cadre, lève les obstacles), développeurs (toute l'équipe de réalisation, designer compris)</td></tr>
<tr><td>Artefacts</td><td>Product Backlog (liste ordonnée de tout ce qui pourrait être fait), Sprint Backlog (éléments retenus et plan), incrément</td></tr>
<tr><td>Événements</td><td>Planification du sprint ; mêlée quotidienne de 15 minutes au plus ; revue de sprint avec les parties prenantes ; rétrospective</td></tr>
</table>
<p>Un <strong>récit utilisateur</strong> s'écrit : « En tant que [utilisateur], je veux [action] afin de [bénéfice] », avec des <strong>critères d'acceptation</strong>. Exemple : « En tant que cliente, je veux réserver un plateau de fromages pour un retrait en boutique afin de ne pas attendre le samedi. » Critères : choix du créneau, récapitulatif, confirmation par courriel, parcours utilisable au clavier. La <strong>définition de terminé</strong> fixe les conditions communes de fin ; pour un écran : maquette revue, tous les états, contrastes vérifiés, version mobile, textes définitifs, documentation à jour.</p>
<h3>Kanban</h3>
<p>Kanban organise le flux sur un tableau en colonnes (« À faire », « En cours », « En revue », « Terminé »). Principes : visualiser le travail, <strong>limiter le travail en cours</strong> (par exemple trois cartes « En cours » par personne), mesurer le flux (délai de réalisation), rendre les règles explicites. Sans sprint, il convient aux demandes continues : maintenance d'un site, visuels pour les réseaux sociaux.</p>
<h3>La rétrospective</h3>
<ol>
<li><strong>Ouverture</strong> : on parle des situations et des méthodes, pas des personnes.</li>
<li><strong>Faits</strong> : chronologie du sprint, chiffres disponibles.</li>
<li><strong>Analyse</strong> : « Ce qui a marché / Ce qui a posé problème / Ce que l'on essaie », ou « Commencer / Arrêter / Continuer ».</li>
<li><strong>Décision</strong> : une à trois actions, chacune avec un responsable.</li>
<li><strong>Clôture</strong> : vérification des actions de la rétrospective précédente.</li>
</ol>
<h3>Les outils collaboratifs</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Besoin</th><th>Outils courants</th><th>Vigilance</th></tr>
<tr><td>Conception partagée</td><td>Figma, FigJam, Miro</td><td>Lecture seule pour le client, édition pour l'équipe</td></tr>
<tr><td>Suivi des tâches</td><td>Trello, Jira, Asana, GitHub Projects, Notion</td><td>Un seul outil de référence</td></tr>
<tr><td>Communication</td><td>Slack, Microsoft Teams, visioconférence</td><td>Décisions reportées dans l'outil de suivi</td></tr>
<tr><td>Documents et code</td><td>Google Workspace, Microsoft 365, Git, GitLab</td><td>Versions nommées, dossier de référence unique</td></tr>
</table>
<p>Un outil en ligne engage les <strong>données personnelles</strong> : lieu d'hébergement, contrat de sous-traitance, accès. Les maquettes utilisent des données fictives. Par sobriété, on évite les fichiers lourds en double et on archive les projets terminés.</p>
<h3>Exemple du fil rouge</h3>
<p>Le projet Fromagerie Belcourt avance en sprints de deux semaines. La gérante est Product Owner, aidée par la cheffe de projet du studio ; Inès et le développeur réalisent. La colonne « En revue de design » est limitée à deux cartes. En rétrospective du sprint 2, l'équipe constate que les textes de la fromagerie arrivent trop tard : ils seront demandés en début de sprint et « textes définitifs » entre dans la définition de terminé.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Agile : cycles courts, livraisons fréquentes, collaboration client, adaptation.</li>
<li>Scrum : sprint d'un mois au plus, trois rôles, backlogs, quatre événements ; récits utilisateurs, critères d'acceptation, définition de terminé.</li>
<li>Kanban : tableau visuel, limite du travail en cours, flux mesuré, règles explicites.</li>
<li>Outils : un outil de référence par besoin, droits maîtrisés, données fictives.</li>
</ul></div>`,
  },
  {
    title: "2.14 – Gestion de projet, communication avec le client et exercice corrigé",
    content: `<h3>Planning et diagramme de Gantt</h3>
<p>Un projet se définit par son <strong>périmètre</strong>, son <strong>délai</strong> et son <strong>budget</strong> : modifier l'un oblige à revoir les autres. La qualité, et notamment l'accessibilité, n'est pas une variable d'ajustement. On construit le planning en quatre étapes : <strong>découper</strong> en lots et tâches ; <strong>estimer</strong> chaque durée avec une marge pour les allers-retours ; <strong>ordonner</strong> selon les dépendances (pas d'intégration avant validation de la maquette) ; <strong>placer des jalons</strong> de validation. Le <strong>diagramme de Gantt</strong> représente les tâches en barres sur une échelle de temps, avec dépendances et jalons (losanges). Le <strong>chemin critique</strong> est la suite de tâches dont la durée totale fixe la date de fin : tout retard sur l'une d'elles retarde le projet. Outils : tableur, GanttProject, vues chronologiques de Notion ou Jira.</p>
<h3>Le suivi</h3>
<ul>
<li><strong>Tableau de bord</strong> hebdomadaire : tâches prévues, réalisées, en retard ; jalons ; risques.</li>
<li><strong>Indicateurs</strong> : tâches terminées, temps passé comparé au temps vendu, allers-retours par maquette.</li>
<li><strong>Registre des risques</strong> : probabilité, impact, parade, responsable.</li>
<li><strong>Demandes de modification</strong> : notées, chiffrées, acceptées ou refusées par écrit.</li>
</ul>
<h3>La communication avec le client</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Moment</th><th>Pratique recommandée</th></tr>
<tr><td>Lancement</td><td>Objectifs, interlocuteurs, circuit de validation, planning, outils partagés</td></tr>
<tr><td>Pendant le projet</td><td>Point régulier ; compte rendu écrit sous 24 heures : décisions, actions, responsables, échéances</td></tr>
<tr><td>Présentation de maquettes</td><td>Rappeler l'objectif et l'utilisateur, montrer le parcours, justifier les choix par les besoins et les règles</td></tr>
<tr><td>Validation et désaccord</td><td>Validation écrite à chaque jalon ; en cas de désaccord, reformuler le besoin, proposer des options argumentées, informer par écrit si une obligation légale est en jeu</td></tr>
<tr><td>Fin de projet</td><td>Livraison des fichiers, guide d'utilisation, formation du client si prévue, bilan</td></tr>
</table>
<p>Le vocabulaire s'adapte : on parle à la gérante de « clients qui abandonnent leur panier » ou de « personnes malvoyantes qui ne pourront pas lire ce texte », pas de « critère 3.2 du RGAA » sans explication.</p>
<h3>Exercice corrigé – noté sur 20</h3>
<p><strong>Énoncé.</strong> Tâches de la boutique de la Fromagerie Belcourt : A. Cadrage (2 jours) ; B. Veille concurrentielle et réglementaire (3 j, après A) ; C. Arborescence et maquettes fil de fer (4 j, après A) ; D. Charte de l'interface (3 j, après B) ; E. Maquettes haute fidélité et prototype (5 j, après C et D) ; F. Tests utilisateurs (2 j, après E) ; G. Intégration WordPress (8 j, après F) ; H. Recette et contrôle d'accessibilité (3 j, après G).</p>
<ol>
<li>Calculez la date de fin au plus tôt (jours ouvrés, début au jour 1) et le chemin critique. (6 points)</li>
<li>Placez trois jalons de validation et indiquez qui valide. (3 points)</li>
<li>Au jour 9, la gérante demande un module d'abonnement « boîte à fromages ». Rédigez la réponse écrite d'Inès. (5 points)</li>
<li>Proposez deux actions de partage des compétences pendant le projet. (3 points)</li>
<li>Rédigez le titre et l'action d'une fiche de veille issue de B. (3 points)</li>
</ol>
<p><strong>Corrigé.</strong></p>
<p><strong>1.</strong> A : jours 1–2 ; B : 3–5 ; C : 3–6 ; D : 6–8 ; E attend C (fin jour 6) et D (fin jour 8), donc jours 9–13 ; F : 14–15 ; G : 16–23 ; H : 24–26. <strong>Fin au jour 26.</strong> Chemin critique <strong>A – B – D – E – F – G – H</strong> (2 + 3 + 3 + 5 + 2 + 8 + 3 = 26). C a une marge de 2 jours. Barème : enchaînement 3, date de fin 1, chemin critique 1, marge de C 1.</p>
<p><strong>2.</strong> Fin du jour 2 : cadrage validé par la gérante ; fin du jour 13 : maquettes et prototype validés par la gérante après revue interne ; fin du jour 26 : recette validée avant mise en ligne. Un jalon charte au jour 8 est accepté. Barème : 1 point par jalon avec son valideur.</p>
<p><strong>3.</strong> « Bonjour Madame, merci pour cette idée, qui peut fidéliser vos clients. Ce module ne fait pas partie du périmètre validé le [date] : il demande un paiement récurrent, une gestion des abonnés et des pages supplémentaires, soit environ 6 jours de travail, et décalerait d'autant la mise en ligne. Deux options : 1) livrer la boutique à la date prévue puis réaliser l'abonnement en seconde phase, sur devis complémentaire ; 2) l'intégrer maintenant, avec un nouveau planning et un devis modificatif. Pouvez-vous nous indiquer votre choix par courriel ? Bien cordialement, Inès, Atelier Pixelune. » Barème : courtoisie (1), rappel du périmètre (1), impact en délai et coût (1), options claires (1), validation écrite demandée (1).</p>
<p><strong>4.</strong> Par exemple : revue de design en fin de E avec vérification d'accessibilité ; atelier sur les composants de la boutique dans le design system ; binôme designer-développeur au début de G ; rétrospective de fin de projet. Barème : 1,5 point par action décrite.</p>
<p><strong>5.</strong> Titre : « Les fromageries concurrentes affichent conservation et livraison réfrigérée avant le panier » ; action : « Ajouter un bloc Livraison et conservation aux fiches produits, maquette en E, responsable Inès ». Barème : titre-constat (1), source ou type précisé (1), action avec responsable (1).</p>
<p><strong>Lecture</strong> : 16 et plus, acquis ; 12 à 15, à consolider ; moins de 12, reprendre les sections 2.11 à 2.15.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Périmètre, délai, budget sont liés ; l'accessibilité n'est pas une variable d'ajustement.</li>
<li>Planning : découper, estimer, ordonner, jalonner ; le chemin critique fixe la date de fin.</li>
<li>Suivi : tableau de bord, indicateurs, risques, demandes de modification chiffrées et validées par écrit.</li>
<li>Client : lancement, points réguliers, comptes rendus, validations écrites, vocabulaire adapté.</li>
</ul></div>`,
  },
  {
    title: "2.15 – Quiz du chapitre 2",
    content: `<p>Quinze questions sur C5 (stratégie webmarketing) et C6 (veille et compétences collectives). Une seule bonne réponse par question. Le corrigé est présenté séparément, à la fin.</p>
<h4>Question 1</h4>
<p>Quel objectif est SMART ?</p>
<p>A. Être plus visible sur Internet<br>B. Obtenir 60 commandes en ligne par mois d'ici le 30 juin, mesurées dans le tableau de bord de la boutique<br>C. Avoir le plus beau site du quartier<br>D. Publier souvent sur les réseaux sociaux</p>
<h4>Question 2</h4>
<p>Quelle action relève de la phase de conversion ?</p>
<p>A. Un article de blog sur l'histoire du comté<br>B. Une publication sponsorisée qui fait découvrir la fromagerie<br>C. La commande et le paiement sur la boutique en ligne<br>D. Une lettre envoyée trois mois après l'achat</p>
<h4>Question 3</h4>
<p>Quelle différence entre SEO et SEA ?</p>
<p>A. Aucune<br>B. Le SEO travaille la position dans les résultats non payants ; le SEA achète des annonces, le plus souvent au clic<br>C. Le SEO ne concerne que les réseaux sociaux<br>D. Le SEA garantit la première place gratuite</p>
<h4>Question 4</h4>
<p>Selon la CNIL, comment présenter le refus des cookies soumis au consentement ?</p>
<p>A. Dans une page de paramètres secondaire<br>B. Aussi simple que l'acceptation, par exemple un bouton « Tout refuser » au même niveau que « Tout accepter »<br>C. Inutile si un bandeau informe l'utilisateur<br>D. Poursuivre la navigation vaut consentement</p>
<h4>Question 5</h4>
<p>Pour envoyer une lettre commerciale à des particuliers qui ne sont pas clients, il faut :</p>
<p>A. Rien, l'adresse est publique<br>B. Leur consentement préalable et un lien de désinscription dans chaque envoi<br>C. Acheter un fichier d'adresses<br>D. Une case pré-cochée</p>
<h4>Question 6</h4>
<p>4 000 visites et 120 commandes dans le mois donnent un taux de conversion de :</p>
<p>A. 0,3 %<br>B. 3 %<br>C. 12 %<br>D. 33 %</p>
<h4>Question 7</h4>
<p>Un test A/B consiste à :</p>
<p>A. Présenter deux versions d'un élément à deux groupes comparables et comparer un indicateur fixé à l'avance<br>B. Demander l'avis de deux collègues<br>C. Tester le site sur deux navigateurs<br>D. Changer plusieurs éléments à la fois puis observer les ventes</p>
<h4>Question 8</h4>
<p>À quoi sert un persona ?</p>
<p>A. À remplacer les tests utilisateurs<br>B. À représenter un segment de clients, ses besoins, freins et canaux, pour orienter messages et choix de conception<br>C. À désigner un influenceur<br>D. À fixer les prix</p>
<h4>Question 9</h4>
<p>Quelle est une source primaire en accessibilité numérique ?</p>
<p>A. Un fil de réseau social<br>B. Le RGAA 4.1 de la DINUM et les WCAG 2.2 du W3C<br>C. Une vidéo « les 5 règles de l'accessibilité »<br>D. Une liste de liens d'un agrégateur</p>
<h4>Question 10</h4>
<p>Quel outil rassemble automatiquement les nouveaux articles de nombreux sites ?</p>
<p>A. Un gestionnaire de mots de passe<br>B. Un agrégateur de flux RSS<br>C. Un logiciel de retouche<br>D. Un client FTP</p>
<h4>Question 11</h4>
<p>Quelle rubrique est indispensable dans une fiche de veille ?</p>
<p>A. La copie intégrale de l'article<br>B. La source datée, l'impact pour l'équipe et une action proposée<br>C. Un avis personnel sans référence<br>D. Les coordonnées des clients concernés</p>
<h4>Question 12</h4>
<p>Depuis quand l'European Accessibility Act s'applique-t-il au commerce électronique ?</p>
<p>A. 25 mai 2018<br>B. 28 juin 2025<br>C. 1er janvier 2030<br>D. Il ne vise que les sites publics</p>
<h4>Question 13</h4>
<p>Quel événement Scrum sert à améliorer la façon de travailler de l'équipe ?</p>
<p>A. La planification du sprint<br>B. La mêlée quotidienne<br>C. La rétrospective<br>D. La revue de sprint</p>
<h4>Question 14</h4>
<p>Quel principe caractérise Kanban ?</p>
<p>A. Des sprints obligatoires de quatre semaines<br>B. La limitation du travail en cours et la visualisation du flux<br>C. L'absence de règles<br>D. Un chef qui attribue toutes les tâches chaque matin</p>
<h4>Question 15</h4>
<p>En revue de design, quel retour est le plus utile ?</p>
<p>A. « Je n'aime pas ce vert. »<br>B. « C'est bien, rien à dire. »<br>C. « Sur mobile, le bouton Commander est sous la ligne de flottaison et son libellé blanc sur beige n'atteint pas 4,5:1. »<br>D. « Refais tout, ce n'est pas moderne. »</p>
<h3>Corrigé du quiz</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Spécifique, mesurable, atteignable, réaliste, daté : chiffre, échéance et outil de mesure sont précisés.</td></tr>
<tr><td>2</td><td>C</td><td>La conversion est l'action attendue, ici la commande ; A et B relèvent de la découverte, D de la fidélisation.</td></tr>
<tr><td>3</td><td>B</td><td>Le SEO repose sur la technique, le contenu et la popularité ; le SEA achète des annonces. Aucun ne garantit une position gratuite.</td></tr>
<tr><td>4</td><td>B</td><td>La CNIL exige un consentement préalable et un refus aussi simple que l'acceptation ; poursuivre la navigation ne vaut pas accord. Les traceurs strictement nécessaires, ou de mesure d'audience exemptée sous conditions, n'exigent pas de consentement.</td></tr>
<tr><td>5</td><td>B</td><td>La prospection par courriel des particuliers suppose leur consentement préalable (sauf produits analogues pour des clients informés et mis en mesure de s'opposer) et un moyen simple de se désinscrire. Une case pré-cochée n'est pas un consentement.</td></tr>
<tr><td>6</td><td>B</td><td>120 ÷ 4 000 × 100 = 3 %.</td></tr>
<tr><td>7</td><td>A</td><td>Une seule variable modifiée, des groupes comparables, un indicateur et une durée fixés à l'avance.</td></tr>
<tr><td>8</td><td>B</td><td>Le persona, fondé sur des données réelles, oriente messages, canaux et interface ; il ne remplace pas les tests.</td></tr>
<tr><td>9</td><td>B</td><td>Ce sont les référentiels eux-mêmes ; les autres sources résument et doivent être recoupées.</td></tr>
<tr><td>10</td><td>B</td><td>L'agrégateur lit les flux RSS ou Atom et présente les nouveautés au même endroit.</td></tr>
<tr><td>11</td><td>B</td><td>La fiche sert à décider. Copier un article pose un problème de droit d'auteur ; les données clients n'y ont pas leur place.</td></tr>
<tr><td>12</td><td>B</td><td>La directive (UE) 2019/882 s'applique depuis le 28 juin 2025, avec une exemption pour les microentreprises de services. Le 25 mai 2018 est la date d'application du RGPD.</td></tr>
<tr><td>13</td><td>C</td><td>La rétrospective porte sur le fonctionnement de l'équipe ; la revue de sprint sur le produit.</td></tr>
<tr><td>14</td><td>B</td><td>Kanban visualise et mesure le flux, limite le travail en cours, rend les règles explicites ; il n'impose pas de sprint.</td></tr>
<tr><td>15</td><td>C</td><td>Retour factuel, situé, lié à l'utilisateur et à une règle vérifiable (4,5:1 pour le texte courant selon les WCAG).</td></tr>
</table>
<p><strong>Lecture du résultat</strong> : 13 à 15, acquis ; 10 à 12, à consolider ; 9 ou moins, reprendre le chapitre 2 avant le cas pratique.</p>`,
  },
  {
    title: "2.16 – Cas pratique du chapitre 2",
    content: `<h3>Énoncé</h3>
<p><em>Organismes et personnages fictifs.</em> La Fromagerie Belcourt (Juvisy-sur-Orge, une gérante et trois salariés) ouvre dans deux mois sa boutique en ligne (retrait en magasin et livraison réfrigérée dans un rayon de 15 km), une application de commande et des comptes sur les réseaux sociaux. Budget marketing des six premiers mois : 3 000 euros, hors temps de l'équipe. Clientèle surtout locale : familles, actifs qui rentrent de Paris en RER, personnes âgées fidèles, quelques restaurants. La gérante veut « se faire connaître au-delà du quartier » et vendre des plateaux pour les fêtes. Elle possède 600 adresses électroniques recueillies au comptoir sans mention particulière. Deux fromageries concurrentes livrent déjà dans le secteur.</p>
<p>À l'Atelier Pixelune, la directrice demande à Inès, en plus du plan webmarketing, un dispositif de veille pour le studio et la montée en compétence de l'équipe (un développeur, une cheffe de projet) sur l'accessibilité, que personne ne maîtrise vraiment.</p>
<h3>Consignes</h3>
<ol>
<li>Rédigez deux objectifs SMART à six mois et un persona principal.</li>
<li>Proposez un plan d'actions webmarketing : canaux, actions, calendrier, budget.</li>
<li>Définissez les indicateurs et les outils de mesure, conformes aux règles de la CNIL sur les traceurs.</li>
<li>Que faire des 600 adresses ? Justifiez.</li>
<li>Concevez le dispositif de veille du studio : sujets, sources, outils, rythme, capitalisation.</li>
<li>Proposez un plan de montée en compétence sur l'accessibilité intégré à l'organisation agile.</li>
</ol>
<h3>Corrigé</h3>
<h4>1. Objectifs et persona</h4>
<p>« Atteindre 80 commandes en ligne par mois au 30 juin, mesurées dans le tableau de bord de la boutique. » « Réunir 400 abonnés consentants à la lettre d'information d'ici le 30 juin, avec au moins 30 % d'ouverture. » <strong>Persona</strong> : « Claire, 38 ans, cadre à Paris, habite Juvisy-sur-Orge, deux enfants ; rentre en RER après la fermeture ; reçoit souvent et cherche des plateaux prêts pour le week-end. Freins : peur que les fromages arrivent abîmés, manque de temps. Canaux : Instagram, recherche sur mobile, courriel. Attente : commander sur son téléphone en trois minutes. » Un persona secondaire (client âgé qui a besoin d'une interface très lisible, restaurateur) est un plus.</p>
<h4>2. Plan d'actions</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Canal</th><th>Actions et calendrier</th><th>Budget</th></tr>
<tr><td>Référencement naturel et local</td><td>Fiche d'établissement Google complète, textes produits originaux (origine, affinage, conservation), page « Plateaux pour vos fêtes », site rapide et accessible ; avant l'ouverture puis chaque mois</td><td>0 €</td></tr>
<tr><td>Réseaux sociaux</td><td>Instagram et Facebook, deux publications par semaine (coulisses, fromage du mois), textes alternatifs et sous-titres ; calendrier éditorial mensuel</td><td>900 € de publicité locale autour des fêtes</td></tr>
<tr><td>Référencement payant</td><td>Annonces « plateau de fromages Juvisy », « fromagerie livraison Essonne », zone de 15 km ; novembre-décembre puis avant Pâques</td><td>1 200 €</td></tr>
<tr><td>Courrier électronique</td><td>Lettre mensuelle aux abonnés consentants ; courriels de confirmation et de suivi de commande</td><td>180 € d'outil d'envoi</td></tr>
<tr><td>Boutique et partenariats</td><td>Carte avec code QR vers l'application, inscription à la lettre sur tablette avec consentement explicite ; dégustations avec le caviste et la boulangerie voisins, présence au marché</td><td>300 € d'impression, 420 € de dégustations</td></tr>
</table>
<p>Total : 3 000 euros.</p>
<h4>3. Indicateurs et mesure</h4>
<p>Indicateurs : visites, taux de conversion, panier moyen, abandon de panier, part des commandes sur mobile, abonnés, taux d'ouverture et de clic, coût par commande des annonces, avis clients. Outils : mesure d'audience configurée pour l'exemption de consentement prévue par la CNIL lorsque c'est possible (finalité limitée à la mesure, données non recoupées, conservation limitée), sinon soumise au consentement ; tableau de bord de la boutique ; statistiques d'envoi et des réseaux sociaux. Bandeau : « Tout accepter » et « Tout refuser » au même niveau et de même apparence, choix par finalité, aucun traceur publicitaire avant consentement, retrait possible à tout moment. Revue mensuelle des chiffres avec la gérante.</p>
<h4>4. Les 600 adresses</h4>
<p>Elles ont été recueillies sans information ni consentement. Même la règle des produits analogues pour les clients existants suppose qu'ils aient été informés et mis en mesure de s'opposer lors de la collecte, ce qui n'a pas été fait. Solution prudente : ne pas les intégrer à la lettre ; au plus un message unique et sobre invitant à s'inscrire volontairement, avec identification de l'expéditeur et lien d'opposition ; inscription proposée en boutique et sur le site. Les adresses non réinscrites ne servent pas à la prospection et leur conservation est réexaminée.</p>
<h4>5. Dispositif de veille</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Proposition</th></tr>
<tr><td>Sujets</td><td>Technologique : WordPress, extension de boutique, Figma. Concurrentielle : deux fromageries et trois épiceries fines (offre, livraison, prix, réseaux). Réglementaire : CNIL, RGAA 4.1, WCAG 2.2, European Accessibility Act, RGESN. Design : systèmes de design publics, études d'ergonomie du commerce en ligne.</td></tr>
<tr><td>Sources</td><td>Primaires d'abord : CNIL, DINUM, W3C, Légifrance, EUR-Lex, Arcep et Arcom, notes de version, MDN ; puis Nielsen Norman Group et médias spécialisés ; pages des concurrents.</td></tr>
<tr><td>Outils et rythme</td><td>Agrégateur RSS partagé en quatre dossiers, alertes (noms des concurrents, « European Accessibility Act »), surveillance des pages livraison des concurrents ; 20 minutes de lecture par jour, revue de veille de 15 minutes chaque vendredi, bilan trimestriel.</td></tr>
<tr><td>Capitalisation et vérification</td><td>Fiches au modèle commun dans la base de connaissances, datées et étiquetées ; renvoi dans le journal du design system ; synthèse vulgarisée pour la gérante ; toute information réglementaire vérifiée à la source, les points incertains signalés comme à faire confirmer par son conseil.</td></tr>
</table>
<h4>6. Montée en compétence sur l'accessibilité</h4>
<ul>
<li><strong>Sprint 1</strong> : atelier d'une heure sur le RGAA 4.1 et les WCAG 2.2 ; chacun teste une page concurrente au clavier.</li>
<li><strong>Définition de terminé</strong> enrichie : contrastes, focus visible, cibles d'au moins 24 × 24 pixels CSS, libellés de formulaire, textes alternatifs, navigation au clavier.</li>
<li><strong>Revue de design</strong> à chaque sprint avec une liste de contrôle de dix points ; <strong>binôme</strong> designer-développeur pour les composants accessibles.</li>
<li><strong>Documentation</strong> : rubrique accessibilité pour chaque composant ; <strong>rétrospective</strong> avec un point accessibilité, et mini-audit en fin de projet.</li>
</ul>
<h3>Barème sur 20 points</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Deux objectifs SMART complets</td><td>2</td></tr>
<tr><td>Persona fondé sur l'énoncé (besoins, freins, canaux)</td><td>2</td></tr>
<tr><td>Plan d'actions adapté à un commerce local, calendrier, budget respecté</td><td>3</td></tr>
<tr><td>Indicateurs et outils ; bandeau conforme aux recommandations de la CNIL</td><td>3</td></tr>
<tr><td>Traitement correct des 600 adresses</td><td>2</td></tr>
<tr><td>Veille : quatre types, sources primaires, outils, rythme</td><td>3</td></tr>
<tr><td>Capitalisation et vérification</td><td>2</td></tr>
<tr><td>Montée en compétence intégrée à l'organisation agile</td><td>3</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<p><strong>Lecture</strong> : 16 et plus, CCP2 acquis pour ce cas ; 12 à 15, à consolider ; moins de 12, reprendre C5 et C6. Une erreur grave (lettre envoyée aux 600 adresses, bandeau sans refus équivalent, information réglementaire non vérifiée transmise au client) rend le cas non acquis.</p>`,
  },
  {
    title: "2.17 – Grille d'auto-évaluation du CCP2",
    content: `<p>Faites le point sur le CCP2 « Contribuer à la gestion et au suivi d'un projet de communication numérique ». Cochez une case par ligne ; pour chaque critère « à consolider » ou « non acquis », notez la section à relire et une action datée. Le jury peut vous interroger sur ces points pendant l'entretien technique, et votre Dossier Professionnel doit les illustrer par des situations réelles.</p>
<h3>C5 – Mettre en œuvre une stratégie webmarketing</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>J'analyse la situation d'un client (cible, concurrence, forces et faiblesses)</td><td></td><td></td><td></td></tr>
<tr><td>Je formule des objectifs SMART et je construis un persona à partir de données</td><td></td><td></td><td></td></tr>
<tr><td>Je choisis les canaux adaptés et je bâtis un calendrier éditorial</td><td></td><td></td><td></td></tr>
<tr><td>Je définis et je calcule des indicateurs (conversion, panier moyen, ouverture, clic)</td><td></td><td></td><td></td></tr>
<tr><td>Je conçois un bandeau de consentement conforme aux recommandations de la CNIL</td><td></td><td></td><td></td></tr>
<tr><td>J'applique le RGPD à la collecte d'adresses et à la prospection par courriel</td><td></td><td></td><td></td></tr>
</table>
<h3>C6 – Veille professionnelle et compétences collectives</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>Je distingue les veilles technologique, concurrentielle, réglementaire et design</td><td></td><td></td><td></td></tr>
<tr><td>J'identifie les sources primaires et je vérifie une information avant de l'utiliser</td><td></td><td></td><td></td></tr>
<tr><td>Je configure un agrégateur RSS, des alertes et une sélection de lettres et de communautés</td><td></td><td></td><td></td></tr>
<tr><td>Je lis une documentation technique en anglais et j'en extrais l'essentiel</td><td></td><td></td><td></td></tr>
<tr><td>Je rédige une fiche de veille et j'alimente une base de connaissances</td><td></td><td></td><td></td></tr>
<tr><td>J'anime une revue de design et je formule des retours factuels</td><td></td><td></td><td></td></tr>
<tr><td>J'anime un atelier interne et j'accompagne un collègue en mentorat ou en binôme</td><td></td><td></td><td></td></tr>
<tr><td>Je documente un composant du design system</td><td></td><td></td><td></td></tr>
<tr><td>Je connais Scrum et Kanban et je participe à une rétrospective</td><td></td><td></td><td></td></tr>
<tr><td>Je rédige un récit utilisateur, ses critères d'acceptation et une définition de terminé</td><td></td><td></td><td></td></tr>
<tr><td>Je construis un planning et j'identifie le chemin critique d'un Gantt</td><td></td><td></td><td></td></tr>
<tr><td>Je communique avec un client : compte rendu, validation écrite, demande hors périmètre</td><td></td><td></td><td></td></tr>
</table>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le CCP2 réunit la stratégie webmarketing (C5) et la veille avec le développement des compétences collectives (C6).</li>
<li>Chaque critère non acquis donne lieu à une action datée.</li>
<li>À l'entretien technique, sachez présenter votre dispositif de veille, une fiche et la décision d'équipe qu'elle a justifiée.</li>
</ul></div>`,
  },
];
