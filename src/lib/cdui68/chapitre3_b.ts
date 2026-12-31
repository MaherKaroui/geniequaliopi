import type { CourseChapter } from "../courseContent";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 3 : sections 3.9 à 3.17 (C8 Adapter des systèmes de gestion de contenus). */
export const SECTIONS_3_B: CourseChapter["sections"] = [
  {
    title: "3.9 – Le rôle d'un CMS et le panorama des solutions",
    content: `<h3>Ce que couvre la compétence C8</h3>
<p>La compétence C8 du titre professionnel Concepteur designer UI (RNCP42140, bloc CCP3) s'intitule « Adapter des systèmes de gestion de contenus ». Elle compte 7 heures dans cette formation. Le mot important est <strong>adapter</strong> : on n'attend pas du designer UI qu'il développe un CMS, mais qu'il sache en choisir un, l'installer, le configurer, lui donner l'apparence de la maquette validée, l'enrichir avec des extensions maîtrisées, le sécuriser et, pour finir, rendre le client autonome pour publier ses contenus. Devant le jury, il faut pouvoir expliquer chaque choix.</p>
<h3>Qu'est-ce qu'un CMS ?</h3>
<p>Un CMS (<em>Content Management System</em>, système de gestion de contenus) est une application web qui sépare trois choses que l'on mélangeait autrefois dans des fichiers HTML écrits à la main :</p>
<ul>
<li><strong>le contenu</strong> : textes, images, produits, articles, stockés dans une base de données ;</li>
<li><strong>la présentation</strong> : le thème, c'est-à-dire les gabarits, les feuilles de style et les composants qui mettent ce contenu en forme ;</li>
<li><strong>la gestion</strong> : une interface d'administration (le « back-office ») qui permet à une personne sans compétence technique de créer, modifier, planifier et dépublier du contenu, avec des droits différents selon son rôle.</li>
</ul>
<p>Quand un visiteur demande la page « Nos fromages », le serveur exécute le CMS (souvent en PHP), interroge la base (MySQL ou MariaDB), assemble contenu et gabarits, puis renvoie une page HTML.</p>
<h3>Panorama des principales solutions</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Solution</th><th>Type</th><th>Points forts</th><th>Limites</th><th>Cas d'usage typique</th></tr>
<tr><td>WordPress</td><td>Open source (licence GPL), auto-hébergé, en PHP et MySQL/MariaDB</td><td>Écosystème immense de thèmes et d'extensions, éditeur de blocs, communauté francophone, WooCommerce pour la vente</td><td>Maintenance et sécurité à la charge du propriétaire ; qualité très inégale des extensions</td><td>Sites vitrines, blogs, petites et moyennes boutiques, sites associatifs</td></tr>
<tr><td>Drupal</td><td>Open source, auto-hébergé, en PHP</td><td>Gestion fine des types de contenus, des droits et du multilingue, très robuste pour les gros sites</td><td>Courbe d'apprentissage plus raide, besoin d'un développeur</td><td>Sites institutionnels, universités, collectivités, portails à forte volumétrie</td></tr>
<tr><td>Shopify</td><td>Solution hébergée en abonnement (SaaS), propriétaire</td><td>Boutique opérationnelle très vite, paiement, hébergement et sécurité gérés</td><td>Abonnement mensuel et commissions selon le plan, personnalisation limitée au langage de gabarits Liquid, dépendance à l'éditeur</td><td>E-commerce pur, marchands qui ne veulent pas gérer de serveur</td></tr>
<tr><td>Webflow</td><td>Solution hébergée (SaaS), propriétaire</td><td>Conception visuelle très proche du CSS réel, animations, appréciée des designers</td><td>Coût par site, export limité, fonctions e-commerce moins riches</td><td>Sites marketing et portfolios très soignés graphiquement</td></tr>
<tr><td>CMS headless (Strapi, Contentful, Sanity, Directus…)</td><td>Back-office seul, contenu livré par une API (REST ou GraphQL)</td><td>Un même contenu alimente site, application mobile et bornes ; liberté totale du front-end</td><td>Exige un développeur front-end (React, Vue, Astro…) ; pas de thème « clé en main »</td><td>Projets multicanaux, applications, sites à très forte exigence de performance</td></tr>
</table>
<h3>Choisir : la grille de décision d'Inès</h3>
<p>Rappel du fil rouge (fictif) : Inès, UI designer junior à l'Atelier Pixelune à Viry-Châtillon, accompagne la Fromagerie Belcourt de Juvisy-sur-Orge, qui lance sa boutique en ligne. Avant de proposer un outil, Inès pose cinq questions au gérant :</p>
<ol>
<li><strong>Qui publiera ?</strong> Le gérant et une vendeuse, sans compétence technique.</li>
<li><strong>Que faut-il vendre ?</strong> Une soixantaine de fromages, des plateaux, des coffrets cadeaux, avec retrait en boutique et livraison locale.</li>
<li><strong>Quel budget récurrent ?</strong> Limité : le gérant préfère payer un hébergement et un contrat de maintenance plutôt qu'un abonnement avec commissions.</li>
<li><strong>Quelle évolution ?</strong> Un blog de recettes, une newsletter, peut-être l'application plus tard.</li>
<li><strong>Qui maintiendra ?</strong> L'Atelier Pixelune, dans le cadre d'un contrat annuel.</li>
</ol>
<p>Conclusion argumentée d'Inès : <strong>WordPress avec WooCommerce</strong>, hébergé dans l'Union européenne. Shopify aurait été défendable sans contrat de maintenance ; le headless est écarté pour l'instant, mais l'API REST de WordPress laisse la porte ouverte à l'application. C'est ce raisonnement que le jury attend.</p>
<h4>À retenir</h4>
<ul>
<li>Un CMS sépare contenu (base de données), présentation (thème) et gestion (back-office avec rôles).</li>
<li>WordPress domine les sites vitrines et petites boutiques ; Drupal vise les gros sites structurés ; Shopify et Webflow sont des services hébergés en abonnement ; le headless sert le multicanal.</li>
<li>Le choix se justifie par les besoins : qui publie, quoi vendre, quel budget récurrent, quelle évolution, qui maintient.</li>
</ul>`,
  },
  {
    title: "3.10 – Installer WordPress : hébergement, base de données, PHP et SFTP",
    content: `<h3>Les briques techniques nécessaires</h3>
<p>WordPress est une application PHP qui stocke ses données dans une base MySQL ou MariaDB et qui est servie par un serveur web (Apache ou Nginx le plus souvent). La documentation officielle de WordPress.org recommande à ce jour une version récente et maintenue de PHP (8.3 ou plus), MySQL 8.0 ou plus, ou MariaDB 10.6 ou plus, ainsi que la prise en charge de HTTPS. Avant de signer avec un hébergeur, on vérifie donc dans sa documentation les versions proposées et la possibilité d'en changer depuis le panneau de contrôle.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Brique</th><th>Rôle</th><th>Point de vigilance</th></tr>
<tr><td>Hébergement</td><td>Serveur qui exécute PHP et héberge les fichiers</td><td>Localisation des données dans l'UE (RGPD), sauvegardes incluses, certificat TLS gratuit</td></tr>
<tr><td>PHP</td><td>Langage dans lequel WordPress est écrit</td><td>Version maintenue ; une version en fin de vie ne reçoit plus de correctifs de sécurité</td></tr>
<tr><td>MySQL / MariaDB</td><td>Base qui stocke articles, pages, produits, commandes, réglages</td><td>Identifiant dédié, mot de passe long, accès limité au serveur local</td></tr>
<tr><td>SFTP / SSH</td><td>Transfert sécurisé de fichiers et accès en ligne de commande</td><td>Préférer SFTP au FTP simple, qui transmet les mots de passe en clair</td></tr>
<tr><td>Certificat TLS (HTTPS)</td><td>Chiffre les échanges entre le visiteur et le serveur</td><td>Obligatoire en pratique pour une boutique (paiement, comptes clients)</td></tr>
</table>
<h3>Installation pas à pas (installation manuelle)</h3>
<ol>
<li><strong>Créer la base de données</strong> dans le panneau de l'hébergeur : un nom de base, un utilisateur dédié, un mot de passe généré de plus de 20 caractères. On note aussi l'hôte (souvent « localhost »).</li>
<li><strong>Télécharger WordPress</strong> sur wordpress.org (version française) puis <strong>transférer les fichiers en SFTP</strong> (FileZilla, WinSCP, port 22) dans le dossier racine du site.</li>
<li><strong>Lancer l'installateur</strong> en ouvrant l'adresse du site dans le navigateur. WordPress demande le nom de la base, l'utilisateur, le mot de passe, l'hôte et le <strong>préfixe des tables</strong> (on peut remplacer « wp_ » par un préfixe personnalisé, par exemple « blc7_ »).</li>
<li><strong>Créer le compte administrateur</strong> : un identifiant qui n'est ni « admin » ni le nom du site, un mot de passe fort, une adresse e-mail professionnelle du client.</li>
<li><strong>Régler les fondamentaux</strong> : langue française, fuseau horaire Europe/Paris, format de date, structure des permaliens « Titre de la publication », adresse du site en https.</li>
</ol>
<h3>Le fichier wp-config.php</h3>
<p>L'installateur génère le fichier <strong>wp-config.php</strong> à la racine. Il contient les identifiants de la base et les clés de sécurité. Quelques constantes utiles à connaître :</p>
<pre><code>&lt;?php
define( 'DB_NAME', 'belcourt_prod' );
define( 'DB_USER', 'belcourt_user' );
define( 'DB_PASSWORD', 'mot-de-passe-long-genere' );
define( 'DB_HOST', 'localhost' );

// Interdit la modification des fichiers PHP depuis le back-office
define( 'DISALLOW_FILE_EDIT', true );

// Mode débogage : true en développement, false en production
define( 'WP_DEBUG', false );

// Type d'environnement : local, development, staging ou production
define( 'WP_ENVIRONMENT_TYPE', 'production' );

$table_prefix = 'blc7_';
</code></pre>
<h3>Trois environnements</h3>
<p>Un projet professionnel distingue trois environnements :</p>
<ul>
<li><strong>Local</strong> : sur le poste d'Inès (Local, DDEV ou XAMPP), pour construire sans risque.</li>
<li><strong>Préproduction</strong> : copie protégée par mot de passe et non indexée, où le client valide.</li>
<li><strong>Production</strong> : le site public, où l'on ne fait jamais d'essai.</li>
</ul>
<h4>À retenir</h4>
<ul>
<li>WordPress repose sur PHP, MySQL ou MariaDB, un serveur web et HTTPS ; on vérifie les versions maintenues avant de choisir l'hébergeur.</li>
<li>On transfère les fichiers en SFTP (port 22), jamais en FTP simple ; on évite l'identifiant « admin » et le préfixe « wp_ » par défaut.</li>
<li>wp-config.php est sensible : DISALLOW_FILE_EDIT à true, WP_DEBUG à false en production.</li>
<li>Local, préproduction, production : on ne teste jamais directement sur le site public.</li>
</ul>`,
  },
  {
    title: "3.11 – Thèmes, thème enfant, éditeur de blocs et Full Site Editing",
    content: `<h3>Le thème : la couche de présentation</h3>
<p>Le thème détermine l'apparence du site : gabarits de pages, typographies, couleurs, espacements, en-tête, pied de page. On peut changer de thème sans perdre les contenus, puisqu'ils restent en base. Deux familles coexistent aujourd'hui :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Thème classique</th><th>Thème de blocs (block theme)</th></tr>
<tr><td>Gabarits écrits en PHP (header.php, footer.php, single.php…)</td><td>Gabarits écrits en HTML de blocs dans les dossiers « templates » et « parts »</td></tr>
<tr><td>Réglages par l'outil de personnalisation (Customizer) et des pages d'options</td><td>Réglages globaux dans le fichier <strong>theme.json</strong> et dans l'éditeur de site</td></tr>
<tr><td>Modification de l'en-tête ou du pied de page : par le code</td><td>Modification visuelle dans l'éditeur de site</td></tr>
<tr><td>Exemples : de nombreux thèmes commerciaux historiques</td><td>Exemples : les thèmes par défaut récents comme Twenty Twenty-Four et Twenty Twenty-Five</td></tr>
</table>
<h3>Pourquoi un thème enfant</h3>
<p>Si l'on modifie directement les fichiers d'un thème, la prochaine mise à jour du thème écrase tout. La solution est le <strong>thème enfant</strong> : un petit thème qui déclare un thème parent, hérite de tout ce qu'il contient et ne surcharge que ce qui change. Le thème parent continue de recevoir ses correctifs de sécurité. Le thème enfant minimal contient un fichier style.css avec un en-tête :</p>
<pre><code>/*
Theme Name:   Belcourt
Theme URI:    https://www.exemple-belcourt.fr
Description:  Thème enfant de la Fromagerie Belcourt
Author:       Atelier Pixelune
Template:     twentytwentyfive
Version:      1.0.0
Text Domain:  belcourt
*/
</code></pre>
<p>La ligne <strong>Template</strong> porte le nom du dossier du thème parent ; c'est elle qui crée l'héritage. Pour un thème enfant d'un thème de blocs, on ajoute un fichier <strong>theme.json</strong> qui surcharge les réglages du parent. Pour un thème classique, on charge en plus la feuille de style dans functions.php (voir section 3.13).</p>
<h3>Reporter les design tokens dans theme.json</h3>
<p>Le fichier theme.json est la traduction directe d'un système de design. Extrait pour la fromagerie :</p>
<pre><code>{
  "version": 3,
  "settings": {
    "color": {
      "palette": [
        { "slug": "creme",   "color": "#FBF6EC", "name": "Crème" },
        { "slug": "affinage","color": "#7A4E1D", "name": "Brun affinage" },
        { "slug": "encre",   "color": "#1F1A14", "name": "Encre" }
      ]
    },
    "typography": {
      "fontFamilies": [
        { "slug": "titre", "name": "Titres", "fontFamily": "Fraunces, Georgia, serif" }
      ]
    },
    "spacing": { "units": [ "px", "rem", "%" ] }
  }
}
</code></pre>
<p>Chaque couleur devient une variable CSS (--wp--preset--color--affinage) et le client ne peut choisir que les couleurs de la charte. Inès vérifie un contraste d'au moins 4,5:1 pour le texte courant (WCAG 2.2, critère 1.4.3, repris par le RGAA 4.1).</p>
<h3>L'éditeur de blocs Gutenberg</h3>
<p>Depuis WordPress 5.0, le contenu se compose de <strong>blocs</strong> : paragraphe, titre, image, galerie, colonnes, bouton, groupe, requête de publications, etc. Chaque bloc a ses réglages (typographie, couleur, espacement) limités par theme.json. Quelques bonnes pratiques à transmettre :</p>
<ul>
<li>respecter la hiérarchie des titres (un seul H1, puis H2, H3 sans sauter de niveau) : c'est un critère RGAA et un signal de référencement ;</li>
<li>renseigner le texte alternatif de chaque image informative, et le laisser vide pour une image décorative ;</li>
</ul>
<h3>Full Site Editing : modèles, parties et compositions</h3>
<p>Avec un thème de blocs, l'<strong>éditeur de site</strong> (menu Apparence, Éditeur) permet de modifier visuellement tout le site, et plus seulement le contenu des pages. On y manipule :</p>
<ul>
<li><strong>les modèles</strong> (templates) : la mise en page d'un type de page, par exemple « Page », « Article unique », « Archive », « Produit unique » pour WooCommerce, « 404 » ;</li>
<li><strong>les parties de modèle</strong> (template parts) : en-tête et pied de page, réutilisés par tous les modèles ;</li>
<li><strong>les compositions</strong> (patterns) : des assemblages de blocs prêts à l'emploi, par exemple « Bandeau fromage du mois » ou « Trois engagements de la fromagerie ». Une composition <strong>synchronisée</strong> se met à jour partout où elle est utilisée ; une composition non synchronisée sert de point de départ modifiable ;</li>
<li><strong>les styles</strong> : palette, typographies et variations de style globales, qui écrivent dans theme.json.</li>
</ul>
<p>Chez Belcourt, Inès transforme les composants de la maquette en compositions (« Héros saisonnier », « Fromage du mois » synchronisée, « Bandeau retrait en boutique », « Inscription à la newsletter ») et les enregistre dans le dossier « patterns » du thème enfant, pour qu'elles soient versionnées avec le code.</p>
<h4>À retenir</h4>
<ul>
<li>On ne modifie jamais un thème parent : on crée un thème enfant (ligne Template dans style.css).</li>
<li>theme.json traduit les design tokens de la maquette et limite les choix du client à la charte.</li>
<li>Full Site Editing : modèles, parties de modèle, compositions (synchronisées ou non) et styles globaux.</li>
<li>Gutenberg impose de bonnes habitudes de structure : hiérarchie des titres, textes alternatifs, blocs de mise en page.</li>
</ul>`,
  },
  {
    title: "3.12 – Extensions essentielles, risques associés et WooCommerce",
    content: `<p>Une extension (plugin) ajoute une fonctionnalité sans modifier le cœur de WordPress. C'est la grande force du CMS et sa principale faiblesse : chaque extension est du code exécuté sur le serveur avec les mêmes droits que WordPress, et la grande majorité des vulnérabilités publiées concernent des extensions et des thèmes, pas le cœur.</p>
<h3>Grille d'évaluation avant installation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Ce qu'on vérifie</th><th>Signal d'alerte</th></tr>
<tr><td>Provenance</td><td>Répertoire officiel ou éditeur reconnu</td><td>Fichier ZIP « nulled » ou téléchargé sur un site inconnu</td></tr>
<tr><td>Maintenance</td><td>Date de dernière mise à jour, compatibilité avec la version installée</td><td>Pas de mise à jour depuis plus d'un an</td></tr>
<tr><td>Adoption</td><td>Nombre d'installations actives, notes, réponses du support</td><td>Questions de sécurité restées sans réponse</td></tr>
<tr><td>Périmètre</td><td>L'extension fait une chose et la fait bien</td><td>Extension « tout-en-un » qui ajoute 40 fonctions dont 2 utiles</td></tr>
<tr><td>Impact</td><td>Poids des scripts chargés, requêtes ajoutées, test en préproduction</td><td>Scripts chargés sur toutes les pages alors qu'ils ne servent qu'à une</td></tr>
<tr><td>Données personnelles</td><td>Quelles données elle collecte, où elles partent, si un consentement est requis</td><td>Envoi de données vers des serveurs hors UE sans information</td></tr>
</table>
<p>Règle d'Inès : <strong>chaque extension doit répondre à un besoin écrit dans le cahier des charges</strong>. Une extension désactivée mais présente reste un risque : on la supprime.</p>
<h3>Socle d'extensions recommandé pour un site vitrine ou une petite boutique</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Besoin</th><th>Exemples d'extensions répandues</th><th>Remarque</th></tr>
<tr><td>Sauvegardes</td><td>UpdraftPlus, ou sauvegarde de l'hébergeur</td><td>Stockage hors du serveur, restauration testée</td></tr>
<tr><td>Sécurité</td><td>Wordfence, Solid Security, ou équivalent</td><td>Pare-feu applicatif, limitation des tentatives de connexion, 2FA</td></tr>
<tr><td>Référencement</td><td>Yoast SEO, Rank Math, SEOPress</td><td>Une seule extension de référencement, jamais deux</td></tr>
<tr><td>Cache et performance</td><td>Cache de l'hébergeur, WP Super Cache, LiteSpeed Cache, WP Rocket</td><td>Exclure panier, commande et compte client du cache</td></tr>
<tr><td>Consentement cookies</td><td>Complianz, CookieYes, tarteaucitron.js</td><td>Bouton « Tout refuser » aussi visible que « Tout accepter »</td></tr>
</table>
<h3>Les risques concrets</h3>
<ul>
<li><strong>Faille de sécurité</strong> : injection SQL, script intersite (XSS), élévation de privilèges, téléversement de fichiers malveillants.</li>
<li><strong>Conflit</strong> entre deux extensions qui modifient le même comportement.</li>
<li><strong>Dégradation des performances</strong> : scripts, polices et requêtes ajoutés sur toutes les pages.</li>
<li><strong>Dépendance</strong> : contenus enfermés dans des codes courts propriétaires.</li>
<li><strong>Abandon</strong> : plus aucun correctif de sécurité.</li>
</ul>
<h3>WooCommerce : la boutique sous WordPress</h3>
<p>WooCommerce est l'extension e-commerce gratuite et open source la plus utilisée avec WordPress. Elle ajoute des types de contenus (produits, commandes, coupons), un panier, un tunnel de commande, des comptes clients, la gestion des stocks, des taxes et de la livraison, ainsi que des rapports. Les versions récentes stockent les commandes dans des tables dédiées (HPOS, <em>High-Performance Order Storage</em>) et proposent un panier et une page de commande construits en blocs, cohérents avec l'éditeur de site.</p>
<h4>Les réglages clés pour la Fromagerie Belcourt</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Réglage</th><th>Choix retenu</th><th>Justification</th></tr>
<tr><td>Pays et devise</td><td>France, euro</td><td>Clientèle locale</td></tr>
<tr><td>Types de produits</td><td>Produits simples (bûche de chèvre) et produits variables (Comté vendu à 250 g, 500 g, 1 kg)</td><td>Le poids est une variation avec son propre prix et son propre stock</td></tr>
<tr><td>Attributs filtrables</td><td>Lait (cru, pasteurisé), région, affinage</td><td>Filtres utiles pour l'utilisateur, testés en tri de cartes</td></tr>
<tr><td>Taxes</td><td>Prix saisis TTC, TVA au taux réduit applicable aux produits alimentaires (5,5 %) ; taux à faire valider par l'expert-comptable pour les coffrets mixtes</td><td>Le designer ne tranche pas une question fiscale : il prévoit le réglage et fait valider</td></tr>
<tr><td>Livraison</td><td>Zone 1 : retrait en boutique gratuit ; zone 2 : livraison réfrigérée dans un rayon défini autour de Juvisy-sur-Orge ; pas d'expédition nationale au lancement</td><td>Chaîne du froid maîtrisable seulement en local</td></tr>
<tr><td>Paiement</td><td>Prestataire de paiement par carte conforme à l'authentification forte (DSP2), paiement sur place au retrait</td><td>Aucune donnée de carte ne transite ni n'est stockée sur le site</td></tr>
</table>
<h4>Fiche produit : ce qu'impose un produit alimentaire</h4>
<p>Pour la vente à distance de denrées alimentaires, le règlement européen INCO (n° 1169/2011) impose de fournir avant l'achat les informations obligatoires (dénomination, liste des ingrédients, allergènes mis en évidence, quantité nette, conditions de conservation, nom de l'exploitant…), à l'exception de la date de durabilité qui doit être indiquée à la livraison. Inès prévoit donc dans le modèle « Produit unique » un onglet « Composition, allergènes et conservation » que la vendeuse renseigne pour chaque fromage, et un rappel visible « lait cru » lorsque c'est le cas. Concrètement, l'allergène lait est mis en évidence en gras dans la liste des ingrédients.</p>
<h4>À retenir</h4>
<ul>
<li>Chaque extension est du code exécuté avec tous les droits : provenance, maintenance, périmètre et données personnelles se vérifient avant installation.</li>
<li>Une extension inutile se supprime, elle ne se contente pas d'être désactivée.</li>
<li>WooCommerce gère produits simples et variables, stocks, taxes, zones de livraison, paiement et comptes clients ; les choix fiscaux se font valider.</li>
<li>Un produit alimentaire vendu en ligne doit afficher ses informations obligatoires, dont les allergènes, avant l'achat.</li>
</ul>`,
  },
  {
    title: "3.13 – Personnaliser en CSS et en PHP : functions.php et hooks",
    content: `<p>Ordre de préférence : réglage natif (styles globaux, theme.json, options WooCommerce), puis CSS du thème enfant, puis PHP en dernier recours, dans le thème enfant ou une petite extension propre au site.</p>
<h3>Personnaliser en CSS</h3>
<p>Le CSS du thème enfant s'appuie sur les variables générées par theme.json, ce qui garantit la cohérence avec la charte :</p>
<pre><code>/* Carte produit WooCommerce */
.wc-block-grid__product,
.wp-block-post.product {
  background: var(--wp--preset--color--creme);
  border: 1px solid var(--wp--preset--color--affinage);
  border-radius: 8px;
  padding: 1rem;
}

/* Focus clavier toujours visible (WCAG 2.2, critère 2.4.7) */
a:focus-visible,
button:focus-visible {
  outline: 3px solid var(--wp--preset--color--affinage);
  outline-offset: 2px;
}

</code></pre>
<p>On évite « !important » en série et l'on inspecte la page avec les outils de développement pour cibler la bonne classe.</p>
<h3>Le fichier functions.php</h3>
<p>Le fichier functions.php du thème est chargé à chaque affichage de page. Il sert à déclarer des fonctionnalités du thème, à charger les feuilles de style et les scripts, et à brancher du code sur les <strong>hooks</strong>. Dans un thème enfant, il s'ajoute à celui du parent (il ne le remplace pas). Exemple minimal pour un thème enfant d'un thème classique, qui charge la feuille du parent puis celle de l'enfant :</p>
<pre><code>&lt;?php
/**
 * Thème enfant Belcourt : chargement des styles.
 */
add_action( 'wp_enqueue_scripts', 'belcourt_charger_styles' );

function belcourt_charger_styles() {
    wp_enqueue_style(
        'parent-style',
        get_template_directory_uri() . '/style.css'
    );
    wp_enqueue_style(
        'belcourt-style',
        get_stylesheet_uri(),
        array( 'parent-style' ),
        wp_get_theme()-&gt;get( 'Version' )
    );
}
</code></pre>
<p>On préfixe toutes les fonctions (« belcourt_ ») pour éviter les collisions, et l'on travaille en local puis en SFTP : une erreur de syntaxe dans ce fichier rend tout le site inaccessible.</p>
<h3>Comprendre les hooks : actions et filtres</h3>
<p>WordPress et WooCommerce sont parsemés de points d'accroche, les <strong>hooks</strong>, qui permettent d'intervenir sans modifier leur code source. Il en existe deux sortes :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th></th><th>Action</th><th>Filtre</th></tr>
<tr><td>Principe</td><td>« À ce moment-là, exécute aussi ma fonction »</td><td>« Avant d'utiliser cette valeur, passe-la dans ma fonction »</td></tr>
<tr><td>Fonction pour s'y brancher</td><td>add_action( 'nom_du_hook', 'ma_fonction', priorité )</td><td>add_filter( 'nom_du_hook', 'ma_fonction', priorité, nombre_arguments )</td></tr>
<tr><td>Ce que fait ma fonction</td><td>Affiche ou exécute quelque chose ; ne renvoie rien</td><td>Reçoit une valeur, la modifie et la <strong>renvoie obligatoirement</strong></td></tr>
<tr><td>Exemples de hooks</td><td>wp_enqueue_scripts, init, wp_footer, woocommerce_single_product_summary</td><td>the_title, excerpt_length, woocommerce_product_tabs</td></tr>
</table>
<p>La <strong>priorité</strong> (10 par défaut) règle l'ordre d'exécution : plus le nombre est petit, plus la fonction passe tôt. Sur la fiche produit WooCommerce, le titre est affiché à la priorité 5, le prix à 10, l'extrait à 20, le bouton d'ajout au panier à 30 : une fonction branchée à 25 s'insère donc entre l'extrait et le bouton.</p>
<h3>Exemple 1 : une action sur la fiche produit</h3>
<p>Le gérant souhaite un rappel sur chaque fromage au lait cru. On suppose un attribut produit « lait » dont la valeur est « cru ».</p>
<pre><code>&lt;?php
add_action( 'woocommerce_single_product_summary', 'belcourt_mention_lait_cru', 25 );

function belcourt_mention_lait_cru() {
    global $product;
    if ( ! $product ) {
        return;
    }
    $lait = $product-&gt;get_attribute( 'pa_lait' );
    if ( stripos( $lait, 'cru' ) !== false ) {
        echo '&lt;p class="belcourt-alerte"&gt;'
            . esc_html__( 'Fromage au lait cru : déconseillé aux femmes enceintes, aux jeunes enfants et aux personnes fragiles.', 'belcourt' )
            . '&lt;/p&gt;';
    }
}
</code></pre>
<p>La fonction esc_html__ traduit la chaîne et en échappe le contenu : on échappe <strong>toujours</strong> ce que l'on affiche (esc_html, esc_attr, esc_url selon le contexte). C'est la première protection contre les failles XSS.</p>
<h3>Exemple 2 : un filtre sur les onglets produit</h3>
<p>On ajoute l'onglet « Composition, allergènes et conservation » prévu en section 3.12, alimenté par un champ personnalisé du produit.</p>
<pre><code>&lt;?php
add_filter( 'woocommerce_product_tabs', 'belcourt_onglet_conservation' );

function belcourt_onglet_conservation( $onglets ) {
    $onglets['conservation'] = array(
        'title'    =&gt; __( 'Composition, allergènes et conservation', 'belcourt' ),
        'priority' =&gt; 15,
        'callback' =&gt; 'belcourt_contenu_conservation',
    );
    return $onglets; // un filtre renvoie toujours la valeur
}

function belcourt_contenu_conservation() {
    $texte = get_post_meta( get_the_ID(), 'belcourt_conservation', true );
    echo wp_kses_post( wpautop( $texte ) );
}
</code></pre>
<h4>À retenir</h4>
<ul>
<li>Réglage natif d'abord, CSS du thème enfant ensuite, PHP en dernier recours.</li>
<li>Action = exécuter quelque chose à un moment donné ; filtre = recevoir, modifier et renvoyer une valeur.</li>
<li>add_action et add_filter acceptent une priorité (10 par défaut) qui place le code dans l'ordre d'affichage.</li>
<li>On échappe tout ce que l'on affiche et on préfixe tout ce que l'on déclare.</li>
</ul>`,
  },
  {
    title: "3.14 – Rôles et droits, sécurité et performance",
    content: `<h3>Les rôles des utilisateurs</h3>
<p>WordPress attribue à chaque compte un <strong>rôle</strong>, c'est-à-dire un ensemble de capacités (publier, modifier les publications des autres, installer des extensions…). Le principe à appliquer est celui du <strong>moindre privilège</strong> : chacun reçoit le rôle le plus faible qui lui permet de faire son travail.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rôle</th><th>Capacités principales</th><th>Attribution chez Belcourt</th></tr>
<tr><td>Administrateur</td><td>Tout : réglages, extensions, thèmes, utilisateurs</td><td>Inès (Atelier Pixelune) et le gérant, chacun avec son propre compte nominatif</td></tr>
<tr><td>Éditeur</td><td>Publie et modifie tous les contenus, y compris ceux des autres, modère les commentaires</td><td>Personne pour l'instant</td></tr>
<tr><td>Auteur</td><td>Publie et modifie ses propres articles, téléverse des médias</td><td>Le fromager qui rédige les recettes du blog</td></tr>
<tr><td>Contributeur</td><td>Rédige ses articles mais ne peut pas les publier</td><td>Un stagiaire, dont les textes sont relus</td></tr>
<tr><td>Gestionnaire de boutique (WooCommerce)</td><td>Gère produits, commandes, coupons et rapports, sans accès aux réglages techniques du site</td><td>La vendeuse qui prépare les commandes</td></tr>
<tr><td>Client (WooCommerce)</td><td>Accède à son compte, ses commandes et ses adresses</td><td>Les clients qui créent un compte</td></tr>
</table>
<h3>Sécurité : les mesures indispensables</h3>
<h4>1. Mises à jour</h4>
<p>Les versions mineures du cœur s'installent automatiquement. Les extensions simples et bien maintenues peuvent se mettre à jour seules ; WooCommerce, le thème et tout ce qui touche au paiement se testent d'abord en préproduction. On consulte chaque semaine l'outil « Santé du site ».</p>
<h4>2. Sauvegardes</h4>
<p>Règle <strong>3-2-1</strong> : trois copies, deux supports, une hors du serveur ; base de données et fichiers (wp-content) ; quotidienne pour une boutique ; restauration testée chaque trimestre en préproduction.</p>
<h4>3. Mots de passe et authentification</h4>
<ul>
<li>mots de passe longs et uniques, générés et stockés dans un gestionnaire de mots de passe, conformément aux recommandations de la CNIL et de l'ANSSI ;</li>
<li><strong>double authentification (2FA)</strong> obligatoire pour tous les comptes administrateur et gestionnaire de boutique, par application d'authentification (codes temporaires TOTP) ou clé de sécurité, plutôt que par SMS ;</li>
<li>limitation des tentatives de connexion et blocage temporaire après échecs répétés ;</li>
<li>identifiants de connexion différents du nom affiché publiquement sur les articles.</li>
</ul>
<h4>4. Durcissement et incident</h4>
<p>HTTPS forcé, édition des fichiers désactivée, pare-feu applicatif, extensions inutilisées supprimées. En cas de violation de données clients présentant un risque, la fromagerie, responsable de traitement, la notifie à la CNIL dans les 72 heures (article 33 du RGPD).</p>
<h3>Performance : un site rapide est un site qui vend</h3>
<p>La performance influence la conversion, le référencement (Core Web Vitals : LCP, INP, CLS) et l'empreinte environnementale (RGESN).</p>
<h4>Le cache</h4>
<ul>
<li><strong>Cache de page</strong> : le HTML de chaque page est généré une fois puis servi tel quel aux visiteurs suivants, sans relancer PHP ni la base. Les pages panier, commande et « mon compte » doivent en être exclues, car elles sont propres à chaque client.</li>
<li><strong>Cache navigateur</strong> et <strong>CDN</strong> : les fichiers statiques (images, CSS, JS, polices) sont conservés par le navigateur ou servis depuis un réseau de serveurs proches du visiteur.</li>
</ul>
<h4>Les images</h4>
<ul>
<li>redimensionner avant téléversement (pas de photo de 6 000 pixels pour une carte de 400) ;</li>
<li>utiliser des formats modernes : WordPress accepte le WebP et, dans les versions récentes, l'AVIF, nettement plus légers que le JPEG à qualité comparable ;</li>
<li>laisser WordPress générer ses tailles intermédiaires et les attributs srcset et sizes, pour que le navigateur choisisse la bonne image selon l'écran ;</li>
<li>conserver le chargement différé (loading="lazy", natif depuis WordPress 5.5) pour les images sous la ligne de flottaison, mais pas pour l'image principale de la page, qui conditionne le LCP ;</li>
<li>toujours indiquer largeur et hauteur pour éviter les décalages de mise en page (CLS).</li>
</ul>
<h4>À retenir</h4>
<ul>
<li>Moindre privilège : un compte nominatif par personne, le rôle le plus faible suffisant ; la vendeuse est gestionnaire de boutique, pas administratrice.</li>
<li>Sécurité = mises à jour, sauvegardes 3-2-1 testées, mots de passe forts, 2FA et pare-feu.</li>
<li>Performance = cache (en excluant panier, commande et compte), images redimensionnées en WebP ou AVIF, peu de polices, mesures avant et après.</li>
</ul>`,
  },
  {
    title: "3.15 – RGPD, mentions légales et formation du client à l'administration",
    content: `<p>Dès qu'il collecte un e-mail, une adresse ou une adresse IP, le site traite des données personnelles : la fromagerie est <strong>responsable de traitement</strong>, l'agence et l'hébergeur sont <strong>sous-traitants</strong> (article 28 du RGPD). Le designer conçoit un site qui collecte le minimum et informe clairement.</p>
<h3>Les pages légales à prévoir dans l'arborescence</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Page</th><th>Contenu</th><th>Fondement</th></tr>
<tr><td>Mentions légales</td><td>Dénomination sociale, forme, capital, adresse du siège, numéro RCS ou RM, numéro de TVA intracommunautaire, directeur de la publication, coordonnées (e-mail, téléphone), nom, adresse et téléphone de l'hébergeur</td><td>Loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN), article 6</td></tr>
<tr><td>Politique de confidentialité</td><td>Données collectées, finalités, base légale, durées de conservation, destinataires, transferts hors UE éventuels, droits des personnes et moyen de les exercer, droit de réclamation auprès de la CNIL</td><td>RGPD, articles 12 à 14</td></tr>
<tr><td>Gestion des cookies</td><td>Liste des traceurs, finalités, possibilité de modifier son choix à tout moment</td><td>Article 82 de la loi Informatique et Libertés, lignes directrices et recommandation de la CNIL</td></tr>
<tr><td>Conditions générales de vente</td><td>Prix, modalités de commande, de paiement, de livraison et de retrait, droit de rétractation et ses exceptions, garanties légales, médiateur de la consommation</td><td>Code de la consommation</td></tr>
<tr><td>Déclaration d'accessibilité</td><td>État de conformité, contenus non accessibles, moyen de contact</td><td>RGAA ; obligation selon la taille de l'entreprise (voir ci-dessous)</td></tr>
</table>
<p>Les modèles de politique de confidentialité fournis par WordPress et WooCommerce sont des points de départ : le client, responsable, valide le texte final ; le designer prévoit les emplacements et les liens en pied de page.</p>
<h3>Spécificités d'une boutique de fromages</h3>
<ul>
<li><strong>Rétractation</strong> : en principe, le consommateur dispose de 14 jours pour se rétracter d'un achat à distance (article L221-18 du Code de la consommation). Ce droit ne s'applique pas aux biens susceptibles de se détériorer ou de se périmer rapidement (article L221-28). Les CGV doivent l'indiquer clairement, et la fiche produit peut le rappeler.</li>
<li><strong>Médiation</strong> : tout professionnel vendant à des consommateurs doit leur permettre de recourir gratuitement à un médiateur de la consommation et indiquer ses coordonnées.</li>
</ul>
<h3>Cookies et traceurs</h3>
<p>Les cookies strictement nécessaires (panier, session, sécurité, mémorisation du choix de consentement) sont exemptés de consentement. Les traceurs de mesure d'audience peuvent l'être s'ils respectent les conditions de la CNIL (finalité strictement limitée, données anonymisées, pas de recoupement). Tous les autres (publicité, réseaux sociaux, vidéos intégrées, pixels de suivi) exigent un consentement préalable. Les règles de la CNIL à appliquer dans la bannière :</p>
<ul>
<li>refuser doit être aussi simple qu'accepter : un bouton « Tout refuser » au même niveau et de même apparence que « Tout accepter » ;</li>
<li>aucun traceur soumis à consentement ne se dépose avant le choix ;</li>
<li>le choix peut être modifié à tout moment (lien « Gérer les cookies » en pied de page) ;</li>
<li>la CNIL recommande de conserver le choix pendant une durée limitée, de l'ordre de six mois, avant de redemander.</li>
</ul>
<h3>L'accessibilité, une obligation qui progresse</h3>
<p>Depuis le 28 juin 2025, l'European Accessibility Act, transposé en droit français, impose l'accessibilité à de nombreux services de commerce électronique. Les microentreprises prestataires de services (moins de 10 salariés et chiffre d'affaires ou bilan annuel n'excédant pas 2 millions d'euros) en sont exemptées. La Fromagerie Belcourt relève probablement de cette exemption, à vérifier avec le gérant. Inès conçoit néanmoins selon le RGAA 4.1 : c'est peu coûteux dès la maquette et la clientèle âgée en profite directement.</p>
<h3>Former le client à l'administration</h3>
<p>Un site sous CMS n'est réussi que si le client sait le faire vivre. La formation fait partie de la livraison et du devis.</p>
<h4>Préparer la formation</h4>
<ul>
<li>identifier les tâches réelles de chaque personne (commandes et stocks pour la vendeuse, recettes pour le fromager, mises en avant et ventes pour le gérant) ;</li>
<li>simplifier le back-office et préparer des modèles de fiche produit et d'article ;</li>
<li>organiser la séance sur la préproduction ou avec des contenus de test, pour que l'erreur soit sans conséquence.</li>
</ul>
<h4>Déroulé d'une séance de deux heures chez Belcourt</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Durée</th><th>Thème</th><th>Mise en pratique</th></tr>
<tr><td>15 min</td><td>Se connecter avec la 2FA, découvrir le tableau de bord, savoir où trouver l'aide</td><td>Chaque participant se connecte sur son propre compte</td></tr>
<tr><td>30 min</td><td>Créer et modifier un produit : photo, prix, variations de poids, stock, allergènes</td><td>Créer la « Tomme de brebis » de test</td></tr>
<tr><td>25 min</td><td>Traiter une commande : statuts, préparation, retrait, remboursement</td><td>Passer une commande test puis la faire avancer jusqu'à « Terminée »</td></tr>
<tr><td>25 min</td><td>Publier un article de recette avec les compositions, le texte alternatif et la hiérarchie des titres</td><td>Publier « Fondue savoyarde au Beaufort »</td></tr>
<tr><td>15 min</td><td>Ce qu'il ne faut pas faire : installer une extension, changer de thème, supprimer un compte ; qui appeler</td><td>Questions et réponses</td></tr>
<tr><td>10 min</td><td>Bilan : quiz oral, remise du guide par tâches illustré et date du suivi à un mois</td><td>Chacun refait seul une tâche de son choix</td></tr>
</table>
<h4>À retenir</h4>
<ul>
<li>Pages obligatoires : mentions légales (LCEN), politique de confidentialité (RGPD), gestion des cookies (CNIL), CGV avec rétractation et médiateur pour une boutique.</li>
<li>Bannière cookies : refuser aussi simple qu'accepter, rien avant le choix, choix modifiable à tout moment.</li>
<li>Minimisation des données dans les formulaires ; commande sans création de compte obligatoire.</li>
<li>La formation du client se prépare par tâche et par rôle, se fait sur des données de test et se prolonge par un guide par tâches et un suivi à un mois.</li>
</ul>`,
  },
  {
    title: "3.16 – Exercice pratique corrigé : la boutique WooCommerce de la Fromagerie Belcourt (sur 20 points)",
    content: `<h3>Énoncé</h3>
<p>Le gérant de la Fromagerie Belcourt (client fictif du fil rouge) valide la maquette Figma de la boutique conçue par Inès. Vous êtes chargé(e), à sa place, de préparer la mise en œuvre sous WordPress et WooCommerce. Données fournies :</p>
<ul>
<li>60 références : fromages au détail (vendus à 250 g, 500 g ou 1 kg), plateaux composés, coffrets cadeaux, quelques produits d'épicerie fine ;</li>
<li>retrait en boutique à Juvisy-sur-Orge et livraison réfrigérée locale uniquement ;</li>
<li>trois personnes utiliseront le back-office : le gérant, une vendeuse qui prépare les commandes, un fromager qui rédigera des recettes ;</li>
<li>la maquette utilise une palette crème, brun affinage et encre, une police de titre à empattements et une police de texte sans empattement ;</li>
<li>le gérant souhaite « mettre des boutons de partage Facebook, une carte Google Maps et une vidéo YouTube de l'affinage sur l'accueil ».</li>
</ul>
<p>Travail demandé (à rendre sous forme de note technique illustrée) :</p>
<ol>
<li>Décrivez l'environnement d'hébergement et les étapes d'installation, avec les précautions de sécurité initiales. (3 points)</li>
<li>Indiquez comment vous adaptez le thème à la maquette sans perdre vos modifications lors des mises à jour, et listez les compositions que vous créez. (3 points)</li>
<li>Paramétrez WooCommerce : types de produits, catégories et attributs, livraison, paiement, informations obligatoires des fiches. (4 points)</li>
<li>Écrivez le code PHP qui ajoute, sur chaque fiche produit, une mention « Commande à retirer ou livrer sous 48 h » entre l'extrait et le bouton d'ajout au panier. Expliquez le rôle du hook et de la priorité. (3 points)</li>
<li>Attribuez les rôles et définissez la politique de sécurité et de sauvegarde. (3 points)</li>
<li>Répondez à la demande du gérant concernant Facebook, Google Maps et YouTube, et listez les pages légales à prévoir. (2 points)</li>
<li>Proposez le plan de la séance de formation du client. (2 points)</li>
</ol>
<h3>Corrigé</h3>
<h4>1. Hébergement et installation (3 points)</h4>
<p>Hébergement mutualisé de qualité ou WordPress managé, données situées dans l'UE, domaine et contrat au nom du client, certificat TLS, PHP en version maintenue (8.3 ou plus), MySQL 8.0 ou MariaDB 10.6 ou plus. Étapes : base avec utilisateur dédié, WordPress téléchargé sur wordpress.org, transfert en SFTP (port 22), préfixe de tables personnalisé, administrateur nominatif sans identifiant « admin », réglages (langue, fuseau, permaliens, https), indexation désactivée jusqu'à l'ouverture. Dans wp-config.php : DISALLOW_FILE_EDIT à true, WP_DEBUG à false. Travail en local, validation en préproduction protégée, mise en production ensuite.</p>
<p><em>Barème : hébergement et versions justifiés (1) ; étapes dans l'ordre avec SFTP (1) ; au moins trois précautions de sécurité initiales (1).</em></p>
<h4>2. Thème et compositions (3 points)</h4>
<p>Thème de blocs léger et accessible (par exemple Twenty Twenty-Five) avec un <strong>thème enfant</strong> « Belcourt » : style.css avec la ligne Template: twentytwentyfive, theme.json reportant la palette (crème, brun affinage, encre), les deux familles typographiques et l'échelle d'espacement de la maquette, contrastes vérifiés à 4,5:1 minimum. Le thème parent reste intact et peut être mis à jour. Compositions : héros saisonnier, fromage du mois (synchronisée), bandeau retrait et livraison, témoignage, inscription newsletter, encart recette.</p>
<p><em>Barème : thème enfant avec la ligne Template et sa justification (1) ; theme.json et tokens (1) ; au moins quatre compositions pertinentes dont une synchronisée identifiée (1).</em></p>
<h4>3. Paramétrage WooCommerce (4 points)</h4>
<ul>
<li>Produits <strong>variables</strong> pour les fromages au détail (attribut « poids » : 250 g, 500 g, 1 kg, chaque variation avec prix et stock), produits <strong>simples</strong> pour les plateaux, coffrets et l'épicerie.</li>
<li>Catégories : vache, chèvre, brebis, plateaux, coffrets, épicerie fine. Attributs filtrables : lait (cru, pasteurisé), région, durée d'affinage.</li>
<li>Livraison : zone « retrait en boutique » gratuite ; zone « livraison réfrigérée » limitée à une liste de codes postaux proches avec forfait et minimum de commande ; aucune autre zone au lancement.</li>
<li>Paiement : prestataire de paiement par carte conforme à l'authentification forte, aucune donnée de carte stockée sur le site ; paiement au retrait possible. Commande sans compte autorisée.</li>
<li>Taxes : prix TTC, TVA au taux réduit de 5,5 % pour les denrées alimentaires, coffrets mixtes à faire valider par l'expert-comptable.</li>
<li>Fiches : informations obligatoires du règlement INCO avant achat (dénomination, ingrédients, <strong>allergènes mis en évidence</strong>, quantité nette, conservation, exploitant), mention « lait cru » le cas échéant, photos avec texte alternatif.</li>
</ul>
<p><em>Barème : produits variables et simples correctement affectés (1) ; catégories et attributs (0,5) ; zones de livraison cohérentes avec la chaîne du froid (1) ; paiement et taxes (0,5) ; informations alimentaires obligatoires dont les allergènes (1).</em></p>
<h4>4. Code PHP (3 points)</h4>
<pre><code>&lt;?php
add_action( 'woocommerce_single_product_summary', 'belcourt_delai_retrait', 25 );

function belcourt_delai_retrait() {
    echo '&lt;p class="belcourt-delai"&gt;'
        . esc_html__( 'Commande à retirer ou livrer sous 48 h.', 'belcourt' )
        . '&lt;/p&gt;';
}
</code></pre>
<p>Explication attendue : woocommerce_single_product_summary est une <strong>action</strong> où WooCommerce branche le titre (5), le prix (10), l'extrait (20) et le bouton (30) ; la priorité 25 place la mention entre l'extrait et le bouton. Le code va dans le functions.php du thème enfant, la fonction est préfixée, le texte échappé. Un filtre ne convient pas : on affiche un contenu, on ne modifie pas une valeur.</p>
<p><em>Barème : code fonctionnel avec add_action et le bon hook (1) ; priorité 25 justifiée par l'ordre des éléments (1) ; emplacement dans le thème enfant, préfixe et échappement (1).</em></p>
<h4>5. Rôles, sécurité, sauvegardes (3 points)</h4>
<p>Rôles : gérant administrateur (compte nominatif), Inès administratrice pour la maintenance, vendeuse <strong>gestionnaire de boutique</strong>, fromager <strong>auteur</strong>. Sécurité : 2FA obligatoire pour administrateurs et gestionnaire de boutique, mots de passe générés dans un gestionnaire, limitation des tentatives de connexion, pare-feu applicatif, extensions limitées au nécessaire et inutilisées supprimées, HTTPS forcé. Mises à jour testées en préproduction pour WooCommerce et le thème. Sauvegardes quotidiennes (base et fichiers), hors du serveur, conservées 30 jours, restauration testée chaque trimestre.</p>
<p><em>Barème : rôles conformes au moindre privilège (1) ; 2FA et mesures de sécurité (1) ; sauvegardes complètes, externalisées et testées (1).</em></p>
<h4>6. Demande du gérant et pages légales (2 points)</h4>
<p>Les boutons de partage officiels des réseaux sociaux, la carte Google Maps et la vidéo YouTube intégrées déposent des traceurs ou transmettent des données à des tiers dès l'affichage : ils nécessitent un consentement préalable. Solutions : liens de partage simples sans script tiers ; image statique de la carte avec lien vers l'itinéraire ; vidéo en « clic pour charger » avec vignette locale, plus sobre (RGESN) ; bannière avec « Tout refuser » aussi visible que « Tout accepter ». Pages : mentions légales (LCEN), politique de confidentialité (RGPD), gestion des cookies, CGV mentionnant l'exception au droit de rétractation pour les denrées périssables et le médiateur de la consommation, et une déclaration d'accessibilité recommandée.</p>
<p><em>Barème : analyse du consentement et alternatives proposées (1) ; liste des pages légales avec l'exception de rétractation (1).</em></p>
<h4>7. Formation du client (2 points)</h4>
<p>Séance de deux heures sur la préproduction, par tâche et par rôle : connexion 2FA, création d'un fromage avec variations et allergènes, commande test traitée jusqu'à « Terminée », publication d'une recette, interdits et contacts. Supports : guide par tâches, vidéos courtes, fiche de passation, suivi à un mois.</p>
<p><em>Barème : déroulé centré sur les tâches réelles de chaque rôle (1) ; supports et suivi (1).</em></p>
<h4>À retenir</h4>
<ul>
<li>Une mise en œuvre de CMS se juge sur l'ensemble de la chaîne : hébergement, thème enfant, paramétrage métier, code propre, sécurité, conformité et autonomie du client.</li>
<li>Toute intégration de service tiers (réseaux sociaux, cartes, vidéos) pose la question du consentement avant d'être une question de design.</li>
<li>Savoir expliquer un hook, sa priorité et l'emplacement du code est un attendu fréquent de l'entretien technique.</li>
</ul>`,
  },
];
