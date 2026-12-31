import type { CourseChapter } from "../courseContent";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 3 : sections 3.1 à 3.8 (C7 Intégrer des pages web). */
export const SECTIONS_3_A: CourseChapter["sections"] = [
  {
    title: "3.1 – C7 Intégrer des pages web : enjeux et fonctionnement du web",
    content: `<h3>Le CCP3 et la compétence C7</h3>
<p>Le troisième bloc du titre professionnel Concepteur designer UI (RNCP42140), « Réaliser, améliorer et animer des sites web », compte 24 heures dans cette formation. Il commence par la compétence <strong>C7 – Intégrer des pages web</strong>, à laquelle sont consacrées 10 heures. Intégrer, c'est transformer une maquette (souvent Figma) en pages affichées par un navigateur : HTML pour la structure, CSS pour la présentation, un peu de JavaScript pour l'interactivité. Le code produit doit être valide, accessible, rapide, maintenable et compatible avec les navigateurs du marché.</p>
<h3>Le fil rouge de la partie</h3>
<p>Inès, UI designer junior à l'Atelier Pixelune (studio fictif de Viry-Châtillon), a terminé la maquette Figma de la boutique en ligne de la Fromagerie Belcourt (commerce fictif de Juvisy-sur-Orge). Le gérant souhaite d'abord une <strong>page produit</strong> soignée pour le comté 24 mois, qui servira de modèle aux autres fiches. Toute cette partie suit son intégration.</p>
<h3>Client et serveur</h3>
<p>Le web repose sur un modèle <strong>client-serveur</strong>. Le navigateur (client) envoie une <strong>requête</strong> au serveur, ordinateur connecté en permanence chez un hébergeur ; celui-ci renvoie une <strong>réponse</strong> contenant le HTML, puis le navigateur demande la feuille de style, les images et les scripts.</p>
<h3>Le protocole HTTP</h3>
<p>Client et serveur communiquent avec le protocole <strong>HTTP</strong> (HyperText Transfer Protocol), dans sa version chiffrée <strong>HTTPS</strong>, aujourd'hui indispensable : les navigateurs signalent comme « non sécurisé » un site en HTTP simple, et toute page contenant un formulaire doit être chiffrée.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Notion</th><th>Exemple</th><th>Ce qu'il faut savoir</th></tr>
<tr><td>Méthode GET</td><td>Afficher la fiche du comté</td><td>Demande une ressource ; les paramètres apparaissent dans l'URL</td></tr>
<tr><td>Méthode POST</td><td>Envoyer le formulaire de contact</td><td>Transmet des données dans le corps de la requête</td></tr>
<tr><td>Code 200</td><td>OK</td><td>La ressource est renvoyée normalement</td></tr>
<tr><td>Code 404</td><td>Introuvable</td><td>Lien cassé ou fichier mal nommé : prévoir une page 404 utile</td></tr>
</table>
<p>Les outils de développement (F12, onglet « Réseau ») montrent chaque requête et son code : un 404 révèle souvent une faute de casse, car les serveurs Linux distinguent « Comte.jpg » de « comte.jpg ».</p>
<h3>Le DNS et le nom de domaine</h3>
<p>Les serveurs sont identifiés par une <strong>adresse IP</strong> (une suite de nombres). On utilise à la place un <strong>nom de domaine</strong>, réservé auprès d'un bureau d'enregistrement. Le <strong>DNS</strong> (Domain Name System) est l'annuaire qui traduit le nom en adresse IP. Enregistrements utiles : <strong>A</strong> (adresse IPv4), <strong>CNAME</strong> (alias, par exemple « www ») et <strong>MX</strong> (messagerie).</p>
<h3>L'hébergement</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Type</th><th>Principe</th><th>Pour qui</th></tr>
<tr><td>Mutualisé</td><td>Plusieurs sites partagent un serveur ; accès FTP/SFTP, PHP, base MySQL, souvent un panneau d'administration</td><td>Sites vitrines, WordPress de petite taille, comme celui de la fromagerie</td></tr>
<tr><td>Plateforme statique</td><td>Déploiement de fichiers HTML/CSS/JS depuis un dépôt Git, certificat automatique</td><td>Sites statiques, prototypes, pages d'atterrissage</td></tr>
</table>
<p>Critères de choix : localisation des données (RGPD), sauvegardes, HTTPS, accès SFTP, engagement environnemental (RGESN).</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>C7 (10 h) consiste à transformer une maquette en pages HTML/CSS/JS valides, accessibles et maintenables.</li>
<li>Le navigateur (client) envoie des requêtes HTTP au serveur, qui répond avec un code d'état (200, 404…).</li>
<li>Le DNS traduit le nom de domaine en adresse IP ; HTTPS est obligatoire, surtout avec un formulaire.</li>
<li>Le type d'hébergement dépend du projet : mutualisé pour un petit site, plateforme statique pour des pages HTML.</li>
</ul></div>`,
  },
  {
    title: "3.2 – HTML5 sémantique et formulaires accessibles",
    content: `<h3>Le rôle du HTML</h3>
<p>HTML décrit la <strong>nature</strong> des contenus : ceci est un titre, ceci une liste, ceci un bouton, ceci la navigation principale. Un lecteur d'écran ou un moteur de recherche lit la structure, pas l'apparence.</p>
<h3>Le squelette d'une page</h3>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="fr"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;
  &lt;title&gt;Comté 24 mois – Fromagerie Belcourt&lt;/title&gt;
  &lt;meta name="description" content="Comté AOP affiné 24 mois, à la coupe ou sous vide."&gt;
  &lt;link rel="stylesheet" href="css/styles.css"&gt;
  &lt;script src="js/main.js" defer&gt;&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
  ...
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>L'attribut <code>lang="fr"</code> donne la langue aux lecteurs d'écran ; <code>meta viewport</code> est indispensable au responsive ; le <code>title</code> est unique et pertinent ; <code>defer</code> charge le script sans bloquer l'affichage.</p>
<h3>Les balises de structure</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Balise</th><th>Rôle</th><th>Exemple Belcourt</th></tr>
<tr><td>header</td><td>En-tête de la page ou d'une section</td><td>Logo, recherche, accès au panier</td></tr>
<tr><td>nav</td><td>Bloc de navigation important</td><td>Menu : Fromages, Plateaux, Épicerie, La boutique</td></tr>
<tr><td>main</td><td>Contenu principal, unique dans la page</td><td>La fiche produit du comté</td></tr>
<tr><td>section</td><td>Regroupement thématique doté d'un titre</td><td>« Conseils de dégustation »</td></tr>
<tr><td>aside</td><td>Contenu complémentaire</td><td>« Se marie bien avec » : vin jaune, confiture de cerises noires</td></tr>
<tr><td>footer</td><td>Pied de page</td><td>Adresse, horaires, mentions légales, gestion des cookies</td></tr>
</table>
<h3>La hiérarchie des titres</h3>
<p>Une page comporte un seul <code>h1</code>, qui résume son sujet (« Comté AOP 24 mois »), puis des <code>h2</code> pour les grandes parties et des <code>h3</code> pour les sous-parties, sans sauter de niveau. Les utilisateurs de lecteurs d'écran naviguent de titre en titre. Le niveau d'un titre se choisit selon la structure, jamais selon la taille visuelle ; la taille se règle en CSS.</p>
<h3>Liens, boutons et listes</h3>
<p>Un <strong>lien</strong> (<code>a href</code>) mène vers une autre page ou une autre partie de la page. Un <strong>bouton</strong> (<code>button</code>) déclenche une action dans la page : ajouter au panier, ouvrir le menu, changer d'onglet. Utiliser une <code>div</code> cliquable à la place d'un bouton est l'une des erreurs les plus fréquentes : elle n'est ni atteignable au clavier ni annoncée comme bouton. L'intitulé d'un lien doit être compréhensible hors contexte : « Voir tous les fromages à pâte pressée cuite » plutôt que « Cliquez ici ».</p>
<h3>Images et alternatives</h3>
<p>Toute image porte un attribut <code>alt</code>. Si elle apporte une information, l'alternative la restitue de façon concise : <code>alt="Tranche de comté 24 mois, pâte jaune ambrée aux cristaux visibles"</code>. Si elle est décorative (motif, filet, illustration d'ambiance sans information), l'alternative est vide : <code>alt=""</code>, pour que le lecteur d'écran l'ignore. Une image-lien a pour alternative sa destination. Les attributs <code>width</code> et <code>height</code> évitent les décalages pendant le chargement.</p>
<h3>Les formulaires accessibles</h3>
<p>Voici le formulaire d'alerte de retour en stock de la fiche produit :</p>
<pre><code>&lt;form action="/alerte-stock" method="post" novalidate&gt;
  &lt;p&gt;Les champs marqués d'un astérisque (*) sont obligatoires.&lt;/p&gt;
  &lt;div class="champ"&gt;
    &lt;label for="email"&gt;Adresse e-mail * &lt;span class="aide"&gt;(exemple : nom@domaine.fr)&lt;/span&gt;&lt;/label&gt;
    &lt;input type="email" id="email" name="email" autocomplete="email" required
           aria-describedby="email-erreur"&gt;
    &lt;p id="email-erreur" class="erreur" hidden&gt;&lt;/p&gt;
  &lt;/div&gt;
  &lt;fieldset&gt;
    &lt;legend&gt;Format souhaité&lt;/legend&gt;
    &lt;input type="radio" id="coupe" name="format" value="coupe" checked&gt;
    &lt;label for="coupe"&gt;À la coupe&lt;/label&gt;
    &lt;input type="radio" id="sousvide" name="format" value="sousvide"&gt;
    &lt;label for="sousvide"&gt;Sous vide (250 g)&lt;/label&gt;
  &lt;/fieldset&gt;
  &lt;div class="champ"&gt;
    &lt;input type="checkbox" id="consentement" name="consentement" required&gt;
    &lt;label for="consentement"&gt;J'accepte que la Fromagerie Belcourt utilise mon adresse
    uniquement pour m'avertir du retour de ce produit *&lt;/label&gt;
  &lt;/div&gt;
  &lt;button type="submit"&gt;M'avertir du retour en stock&lt;/button&gt;
&lt;/form&gt;</code></pre>
<p>Les règles appliquées ici sont celles du RGAA 4.1 (thématique 11, « Formulaires ») et des WCAG 2.2 :</p>
<ul>
<li>chaque champ possède une <strong>étiquette visible</strong> reliée par <code>for</code> et <code>id</code> ; un simple texte indicatif (<code>placeholder</code>) ne remplace jamais l'étiquette, car il disparaît à la saisie ;</li>
<li>les champs obligatoires et la signification de l'astérisque sont indiqués ;</li>
<li>les boutons radio liés sont regroupés dans un <code>fieldset</code> avec une <code>legend</code> ;</li>
<li><code>autocomplete</code> permet le préremplissage ;</li>
<li>le message d'erreur sera textuel, placé près du champ et relié par <code>aria-describedby</code> (voir la section 3.5) ;</li>
<li>le bouton a un intitulé explicite, qui décrit l'action.</li>
</ul>
<p>RGPD : minimisation, finalité précisée, case jamais précochée. L'attribut <code>novalidate</code> remplace les bulles natives, peu accessibles, par une validation JavaScript maîtrisée ; le serveur revérifie toujours les données.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>HTML décrit la nature des contenus : header, nav, main, article, section, aside, footer.</li>
<li>Un seul h1, puis une hiérarchie de titres sans saut ; le niveau dépend de la structure, pas de la taille.</li>
<li>Lien pour naviguer, bouton pour agir ; jamais de div cliquable.</li>
<li>Toute image a un alt : descriptif si elle informe, vide si elle décore.</li>
<li>Chaque champ a une étiquette visible reliée, les obligatoires et formats sont indiqués, les groupes sont dans un fieldset.</li>
</ul></div>`,
  },
  {
    title: "3.3 – CSS : cascade, spécificité, modèle de boîte, unités et variables",
    content: `<h3>Écrire une règle CSS</h3>
<p>Une règle CSS associe un <strong>sélecteur</strong> (les éléments visés) à des <strong>déclarations</strong> (propriété et valeur). La feuille de style est un fichier externe lié dans le <code>head</code> ; on évite les styles écrits dans les attributs <code>style</code>, impossibles à maintenir.</p>
<pre><code>.fiche-produit h1 {
  font-family: var(--police-titre);
  font-size: 2rem;
  color: var(--couleur-texte);
}</code></pre>
<h3>Les sélecteurs à connaître</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Sélecteur</th><th>Cible</th></tr>
<tr><td>p</td><td>Tous les paragraphes (sélecteur de type)</td></tr>
<tr><td>.prix</td><td>Les éléments de classe « prix »</td></tr>
<tr><td>.carte p</td><td>Les paragraphes contenus dans une carte (descendant)</td></tr>
<tr><td>a:focus-visible</td><td>Un lien qui reçoit le focus clavier (pseudo-classe)</td></tr>
</table>
<h3>La cascade</h3>
<p>Plusieurs règles peuvent viser le même élément avec des valeurs différentes. Le navigateur tranche selon la <strong>cascade</strong>, dans cet ordre : d'abord l'origine et l'importance (les styles du navigateur, puis ceux de l'auteur ; une déclaration marquée <code>!important</code> passe devant), ensuite les <strong>couches</strong> déclarées avec <code>@layer</code> si on les utilise, puis la <strong>spécificité</strong> du sélecteur, enfin l'<strong>ordre d'apparition</strong> : à spécificité égale, la dernière règle écrite l'emporte. La couleur et la police sont <strong>héritées</strong> : on les définit une fois sur <code>body</code>.</p>
<h3>La spécificité</h3>
<p>La spécificité se lit comme un nombre à trois colonnes (A, B, C) : A compte les identifiants, B les classes, attributs et pseudo-classes, C les balises et pseudo-éléments. On compare colonne par colonne, de gauche à droite.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Sélecteur</th><th>Spécificité (A, B, C)</th></tr>
<tr><td>p</td><td>(0, 0, 1)</td></tr>
<tr><td>.prix</td><td>(0, 1, 0)</td></tr>
<tr><td>.fiche-produit .prix</td><td>(0, 2, 0)</td></tr>
<tr><td>#panier .compteur</td><td>(1, 1, 0)</td></tr>
</table>
<p>La bonne pratique consiste à garder une spécificité faible et homogène : styler avec des classes, éviter les identifiants et <code>!important</code>, ne pas imbriquer les sélecteurs sur plus de deux niveaux.</p>
<h3>Le modèle de boîte</h3>
<p>Chaque élément est une boîte composée, de l'intérieur vers l'extérieur, du <strong>contenu</strong>, de la <strong>marge intérieure</strong> (padding), de la <strong>bordure</strong> (border) et de la <strong>marge extérieure</strong> (margin). Par défaut, la largeur déclarée ne concerne que le contenu : une carte de 300 px avec 20 px de padding et 1 px de bordure occupe en réalité 342 px. On corrige ce comportement contre-intuitif dès le début de la feuille de style :</p>
<pre><code>*, *::before, *::after {
  box-sizing: border-box;
}</code></pre>
<p>Avec <code>border-box</code>, la largeur inclut padding et bordure, comme dans Figma. La propriété <code>display</code> change la nature de la boîte : <code>block</code>, <code>inline</code>, <code>flex</code>, <code>grid</code> ou <code>none</code> (masqué, y compris pour les lecteurs d'écran).</p>
<h3>Les unités</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Unité</th><th>Référence</th><th>Usage conseillé</th></tr>
<tr><td>px</td><td>Pixel CSS</td><td>Bordures, ombres, petits détails</td></tr>
<tr><td>rem</td><td>Taille de police de l'élément racine (16 px par défaut)</td><td>Tailles de texte, espacements : respecte le réglage de l'utilisateur</td></tr>
<tr><td>em</td><td>Taille de police de l'élément lui-même</td><td>Padding d'un bouton proportionnel à son texte</td></tr>
<tr><td>fr</td><td>Fraction de l'espace libre d'une grille</td><td>Colonnes CSS Grid</td></tr>
</table>
<p>Les tailles en <code>rem</code> suivent le réglage de texte de l'utilisateur (agrandissement à 200 % exigé par le RGAA). <code>clamp(1.75rem, 1.2rem + 2.5vw, 3rem)</code> donne un titre fluide borné.</p>
<h3>Les variables CSS (propriétés personnalisées)</h3>
<p>Les variables CSS stockent les valeurs du système de design : couleurs, polices, espacements, rayons. Elles se déclarent sur <code>:root</code> et se lisent avec <code>var()</code>. Inès reprend exactement les styles et variables définis dans la maquette Figma de Belcourt :</p>
<pre><code>:root {
  --couleur-creme: #fbf6ec;
  --couleur-croute: #8a5a2b;
  --couleur-texte: #2b2118;
  --couleur-accent: #2f5d3a;
  --police-titre: "Fraunces", Georgia, serif;
  --police-texte: "Inter", Arial, sans-serif;
  --espace-1: 0.5rem;
  --espace-2: 1rem;
  --espace-3: 1.5rem;
  --espace-4: 2.5rem;
  --rayon: 0.5rem;
}
body {
  margin: 0;
  background: var(--couleur-creme);
  color: var(--couleur-texte);
  font: 1rem/1.6 var(--police-texte);
}</code></pre>
<p>Si le gérant décide de foncer le vert de la marque, une seule ligne change. On garde les mêmes noms que dans Figma pour faciliter le dialogue avec les développeurs.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La cascade départage les règles : origine et importance, couches, spécificité, puis ordre d'écriture.</li>
<li>Spécificité (A, B, C) : identifiants, puis classes et pseudo-classes, puis balises ; on la garde faible avec des classes.</li>
<li>box-sizing: border-box rend les dimensions identiques à celles de la maquette.</li>
<li>rem pour le texte et les espacements (agrandissement à 200 %), clamp() pour une typographie fluide.</li>
<li>Les variables CSS reprennent les tokens du système de design de la maquette.</li>
</ul></div>`,
  },
  {
    title: "3.4 – Flexbox, Grid et responsive design",
    content: `<h3>Flexbox : aligner sur un axe</h3>
<p>Flexbox organise des éléments sur <strong>un axe</strong>, horizontal ou vertical. Idéal pour une navigation, des boutons, une icône et son texte. On l'active sur le parent :</p>
<pre><code>.entete {
  display: flex;
  align-items: center;            /* axe secondaire */
  justify-content: space-between; /* axe principal */
  gap: var(--espace-2);
  flex-wrap: wrap;
}
.recherche {
  flex: 1 1 16rem;              /* grandir, rétrécir, base de 16rem */
}</code></pre>
<p>Attention : <code>order</code> et <code>row-reverse</code> changent l'ordre visuel sans changer l'ordre de tabulation, ce que le RGAA sanctionne. Si l'ordre doit changer, on change le HTML.</p>
<h3>Grid : composer en deux dimensions</h3>
<p>CSS Grid gère <strong>lignes et colonnes à la fois</strong>. C'est l'outil des mises en page de page entière et des grilles de cartes. La fiche produit de Belcourt place la galerie photo à gauche et les informations d'achat à droite sur grand écran :</p>
<pre><code>.fiche-produit {
  display: grid;
  grid-template-columns: 1fr;   /* une colonne sur mobile */
  gap: var(--espace-4);
}
@media (min-width: 56rem) {
  .fiche-produit {
    grid-template-columns: 3fr 2fr;
    grid-template-areas:
      "galerie achat"
      "details details";
  }
  .galerie { grid-area: galerie; }
  .achat   { grid-area: achat; }
  .details { grid-area: details; }
}</code></pre>
<p>Grille de suggestions adaptative, sans media query :</p>
<pre><code>.suggestions {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
  gap: var(--espace-3);
}</code></pre>
<p>Retenez la règle pratique : <strong>Flexbox pour le contenu</strong> (un rang d'éléments dont la taille dépend du contenu), <strong>Grid pour la mise en page</strong> (une structure décidée à l'avance).</p>
<h3>Le responsive design et l'approche mobile first</h3>
<p>La plupart des visites se font depuis un téléphone : on écrit d'abord les styles du petit écran, puis on ajoute des media queries en <code>min-width</code>, exprimées en <code>rem</code> et placées là où le contenu « casse ». C'est l'approche <strong>mobile first</strong>.</p>
<pre><code>/* Base : mobile */
.menu { display: none; }
.bouton-menu { display: inline-flex; }

@media (min-width: 48rem) {
  .menu { display: flex; }
  .bouton-menu { display: none; }
}</code></pre>
<p><code>prefers-reduced-motion</code> respecte les personnes qui ont demandé à limiter les animations. Le critère WCAG 2.2 « Redistribution » (1.4.10) exige qu'un contenu reste utilisable dans une largeur de 320 px CSS sans défilement horizontal, ce qui correspond aussi à un zoom de 400 % sur un écran de bureau.</p>
<h3>Les container queries</h3>
<p>Une media query interroge la largeur de la <strong>fenêtre</strong>. Or un même composant peut être placé dans une colonne étroite ou large : la carte produit de Belcourt apparaît dans la grille de suggestions, mais aussi dans la colonne latérale « Se marie bien avec ». Les <strong>container queries</strong>, prises en charge par tous les navigateurs récents, adaptent le composant à la largeur de <strong>son conteneur</strong> :</p>
<pre><code>.zone-carte {
  container-type: inline-size;
  container-name: carte;
}
.carte { display: grid; gap: var(--espace-2); }

@container carte (min-width: 26rem) {
  .carte {
    grid-template-columns: 8rem 1fr;  /* image à gauche, texte à droite */
    align-items: center;
  }
}</code></pre>
<h3>Les images responsives</h3>
<p>Envoyer une photo de 2 400 px à un téléphone gaspille des données, ralentit l'affichage et consomme de l'énergie, ce que le RGESN invite à éviter. Deux mécanismes HTML règlent la question.</p>
<p><strong>srcset et sizes</strong> proposent plusieurs résolutions de la même image ; le navigateur choisit la plus adaptée à l'écran et à la densité de pixels :</p>
<pre><code>&lt;img src="img/comte-800.jpg"
     srcset="img/comte-480.jpg 480w, img/comte-800.jpg 800w, img/comte-1200.jpg 1200w"
     sizes="(min-width: 56rem) 55vw, 100vw"
     width="800" height="600"
     alt="Meule de comté 24 mois entamée, pâte jaune ambrée"
     loading="lazy" decoding="async"&gt;</code></pre>
<p>L'attribut <code>sizes</code> indique la largeur d'affichage prévue : 55 % de la fenêtre au-delà de 56 rem, toute la largeur en dessous. <strong>picture</strong> sert à proposer d'autres formats (AVIF, WebP) ou cadrages, avec un <code>img</code> final de repli qui porte l'alternative.</p>
<p>On n'applique pas <code>loading="lazy"</code> à l'image principale visible dès l'ouverture : elle doit au contraire se charger en priorité, car elle compte dans l'indicateur de performance LCP (Largest Contentful Paint) vu en C9.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Flexbox pour aligner sur un axe, Grid pour composer lignes et colonnes ; gap pour les espacements.</li>
<li>Ne jamais rendre l'ordre visuel incohérent avec l'ordre du HTML (order, row-reverse).</li>
<li>Mobile first : styles de base pour le téléphone, puis media queries en min-width exprimées en rem.</li>
<li>Les container queries adaptent un composant à son conteneur ; prefers-reduced-motion respecte l'utilisateur.</li>
<li>srcset/sizes pour les résolutions, picture pour les formats et cadrages, width/height pour éviter les décalages.</li>
</ul></div>`,
  },
  {
    title: "3.5 – Intégrer une maquette Figma et ajouter de l'interactivité en JavaScript",
    content: `<h3>Préparer l'intégration à partir de Figma</h3>
<p>Avant d'écrire une ligne, Inès analyse sa maquette :</p>
<ol>
<li><strong>Inventorier les styles</strong> : couleurs, styles de texte, espacements, rayons, ombres. Dans Figma, les « variables » et les « styles » partagés se convertissent directement en variables CSS (section 3.3).</li>
<li><strong>Repérer les composants</strong> : en-tête, bouton (et ses états), carte produit, sélecteur de quantité, onglets, pied de page.</li>
<li><strong>Lire les mises en page automatiques</strong> : un « auto layout » horizontal avec un espacement de 16 se traduit par <code>display: flex; gap: 1rem;</code> ; un « auto layout » vertical par <code>flex-direction: column</code>. Les contraintes « remplir le conteneur » ou « largeur fixe » correspondent à <code>flex: 1</code> ou à une largeur définie.</li>
<li><strong>Utiliser le mode Dev</strong> de Figma pour lire mesures et couleurs ; son CSS est un indice, jamais un code à copier (positions absolues, pixels).</li>
<li><strong>Exporter les médias</strong> : icônes et logo en SVG (vectoriels, légers, nets à toutes les tailles), photos en WebP ou AVIF, à plusieurs largeurs pour <code>srcset</code>. On nomme les fichiers en minuscules, sans espace ni accent : <code>comte-24-mois-800.webp</code>.</li>
<li><strong>Vérifier ce qui manque</strong> : états de survol et de focus, messages d'erreur, texte long, version mobile.</li>
</ol>
<h3>Les polices</h3>
<p>On héberge les polices sur son propre serveur (WOFF2) plutôt que chez un tiers, ce qui évite de lui transmettre l'adresse IP des visiteurs (RGPD).</p>
<h3>Le DOM, point d'entrée de JavaScript</h3>
<p>Quand le navigateur lit le HTML, il construit le <strong>DOM</strong> (Document Object Model) : un arbre d'objets représentant chaque élément. JavaScript lit et modifie cet arbre, ce qui change instantanément l'affichage. On n'y recourt que si HTML et CSS ne suffisent pas (un accordéon natif <code>details</code>/<code>summary</code> n'en a pas besoin).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Besoin</th><th>Instruction</th></tr>
<tr><td>Sélectionner un élément</td><td>document.querySelector('.bouton-menu')</td></tr>
<tr><td>Sélectionner plusieurs éléments</td><td>document.querySelectorAll('.onglet')</td></tr>
<tr><td>Ajouter, retirer, basculer une classe</td><td>element.classList.add('ouvert'), remove, toggle</td></tr>
<tr><td>Lire ou écrire un attribut</td><td>element.getAttribute('aria-expanded'), setAttribute</td></tr>
<tr><td>Réagir à un événement</td><td>element.addEventListener('click', fonction)</td></tr>
</table>
<p>On préfère <code>textContent</code> à <code>innerHTML</code>, qui interprète le HTML et expose à l'injection de code (XSS).</p>
<h3>Exemple 1 : le menu mobile</h3>
<pre><code>&lt;button class="bouton-menu" type="button" aria-expanded="false" aria-controls="menu-principal"&gt;
  Menu
&lt;/button&gt;
&lt;nav aria-label="Menu principal"&gt;
  &lt;ul id="menu-principal" class="menu"&gt; ... &lt;/ul&gt;
&lt;/nav&gt;</code></pre>
<pre><code>const boutonMenu = document.querySelector('.bouton-menu');
const menu = document.getElementById('menu-principal');

boutonMenu.addEventListener('click', function () {
  const ouvert = boutonMenu.getAttribute('aria-expanded') === 'true';
  boutonMenu.setAttribute('aria-expanded', String(!ouvert));
  menu.classList.toggle('ouvert');
});

document.addEventListener('keydown', function (evenement) {
  if (evenement.key === 'Escape' &amp;&amp; menu.classList.contains('ouvert')) {
    menu.classList.remove('ouvert');
    boutonMenu.setAttribute('aria-expanded', 'false');
    boutonMenu.focus();
  }
});</code></pre>
<p><code>aria-expanded</code> annonce l'état du menu ; Échap le referme et rend le focus au bouton.</p>
<h3>Exemple 2 : la validation du formulaire</h3>
<pre><code>const formulaire = document.querySelector('form');
const champEmail = document.getElementById('email');
const erreurEmail = document.getElementById('email-erreur');

formulaire.addEventListener('submit', function (evenement) {
  if (!champEmail.validity.valid) {
    evenement.preventDefault();
    erreurEmail.textContent = 'Erreur : saisissez une adresse e-mail au format nom@domaine.fr.';
    erreurEmail.hidden = false;
    champEmail.setAttribute('aria-invalid', 'true');
    champEmail.focus();
  } else {
    erreurEmail.hidden = true;
    champEmail.removeAttribute('aria-invalid');
  }
});</code></pre>
<p>Le message est textuel, commence par « Erreur », explique la correction, est relié au champ par <code>aria-describedby</code>, et le focus revient sur le champ (RGAA 11.10, WCAG 3.3.3).</p>
<h3>Bonnes pratiques JavaScript</h3>
<ul>
<li>Utiliser <code>const</code> ou <code>let</code>, jamais <code>var</code>.</li>
<li>Charger le script avec <code>defer</code> pour que le DOM soit prêt.</li>
<li>Garder le contenu essentiel accessible sans JavaScript (amélioration progressive) : le formulaire fonctionne même si le script échoue, le serveur valide.</li>
</ul>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Avant d'intégrer : inventorier styles et composants Figma, traduire l'auto layout en Flexbox, exporter SVG et WebP/AVIF.</li>
<li>Le code proposé par Figma est un indice, jamais un code à copier.</li>
<li>JavaScript agit sur le DOM : querySelector, classList, setAttribute, addEventListener, textContent.</li>
<li>Toute interaction met à jour son état ARIA (aria-expanded, aria-invalid) et reste utilisable au clavier.</li>
<li>Amélioration progressive : le contenu et les formulaires fonctionnent sans script.</li>
</ul></div>`,
  },
  {
    title: "3.6 – Accessibilité de l'intégration, validation W3C et compatibilité des navigateurs",
    content: `<h3>Le cadre réglementaire</h3>
<p>En France, le <strong>RGAA 4.1</strong> (référentiel général d'amélioration de l'accessibilité, publié par la DINUM) traduit les WCAG en 106 critères de contrôle répartis en 13 thématiques. Il s'impose aux services publics et aux grandes entreprises, avec une déclaration d'accessibilité obligatoire. Depuis le <strong>28 juin 2025</strong>, l'<strong>European Accessibility Act</strong>, transposé en droit français, étend l'obligation d'accessibilité à de nombreux services privés, dont le commerce électronique ; seules les microentreprises de services (moins de 10 salariés et chiffre d'affaires ou bilan annuel n'excédant pas 2 millions d'euros) en sont exemptées. La Fromagerie Belcourt en relève sans doute, mais Atelier Pixelune applique les mêmes règles à tous ses projets : une boutique accessible vend à davantage de clients. Les WCAG 2.2 (W3C, 2023) renforcent notamment la visibilité du focus et la taille des cibles.</p>
<h3>Les points de contrôle de l'intégrateur</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Thème RGAA</th><th>Exigence</th><th>Application à la fiche Belcourt</th></tr>
<tr><td>Couleurs (3)</td><td>Information non donnée par la seule couleur ; contrastes suffisants</td><td>« En stock » écrit en toutes lettres, pas seulement une pastille verte</td></tr>
<tr><td>Structuration (9)</td><td>Titres hiérarchisés, listes, régions (header, nav, main, footer)</td><td>Un h1, des h2 pour Description, Dégustation, Avis</td></tr>
<tr><td>Présentation (10)</td><td>Zoom à 200 %, focus visible, pas de défilement horizontal à 320 px</td><td>Contour de focus de 3 px ; tailles en rem</td></tr>
<tr><td>Formulaires (11)</td><td>Étiquettes, regroupements, erreurs textuelles, autocomplete</td><td>Formulaire d'alerte de la section 3.2</td></tr>
<tr><td>Navigation (12)</td><td>Lien d'évitement, tabulation cohérente, pas de piège clavier</td><td>« Aller au contenu » en premier lien</td></tr>
</table>
<h3>Les contrastes</h3>
<p>Le texte courant doit présenter un rapport de contraste d'au moins <strong>4,5:1</strong> avec son fond ; le texte de grande taille (24 px, ou 18,5 px en gras) et les composants d'interface (bordure d'un champ, icône seule, contour de focus) au moins <strong>3:1</strong>. Le brun #8a5a2b sur le fond crème #fbf6ec atteint environ 5,4:1 : il convient au texte courant. Le doré #c9a44c, à environ 2,2:1, est réservé au décor. Le contraste se vérifie dès la maquette.</p>
<h3>La navigation au clavier</h3>
<p>Testez la page avec Tab, Maj+Tab, Entrée, Espace, les flèches et Échap. Quatre règles :</p>
<ul>
<li>tout ce qui est cliquable est atteignable et activable au clavier ; les éléments natifs (a, button, input, select) le sont d'office ;</li>
<li>le <strong>focus est toujours visible</strong> : ne jamais écrire <code>outline: none</code> sans le remplacer. On utilise <code>:focus-visible</code> pour afficher un contour net à la navigation clavier sans gêner les clics souris ;</li>
<li>l'ordre de tabulation suit l'ordre logique de lecture ; on n'utilise pas de <code>tabindex</code> positif ;</li>
<li>un <strong>lien d'évitement</strong> en tête de page permet de sauter l'en-tête et le menu.</li>
</ul>
<pre><code>&lt;a class="lien-evitement" href="#contenu"&gt;Aller au contenu&lt;/a&gt;
...
&lt;main id="contenu"&gt;</code></pre>
<pre><code>.lien-evitement {
  position: absolute;
  left: 1rem;
  top: -4rem;
}
.lien-evitement:focus {
  top: 1rem;
}
:focus-visible {
  outline: 3px solid var(--couleur-accent);
  outline-offset: 2px;
}</code></pre>
<p>WCAG 2.2 : le focus ne doit pas être masqué par un bandeau fixe (2.4.11) et les cibles mesurent au moins 24 × 24 px (2.5.8).</p>
<h3>ARIA avec parcimonie</h3>
<p>ARIA complète la sémantique HTML pour les technologies d'assistance. Première règle du W3C : <strong>ne pas utiliser ARIA</strong> si un élément natif fait le travail ; un <code>button</code> vaut mieux qu'une <code>div role="button"</code>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Attribut</th><th>Usage légitime</th></tr>
<tr><td>aria-label</td><td>Nommer un bouton qui ne contient qu'une icône (« Fermer », « Ajouter au panier ») ou distinguer deux nav</td></tr>
<tr><td>aria-expanded</td><td>État ouvert/fermé d'un menu ou d'un accordéon</td></tr>
<tr><td>aria-describedby</td><td>Relier un champ à son aide ou à son message d'erreur</td></tr>
<tr><td>aria-live="polite"</td><td>Annoncer un changement : total mis à jour, « Produit ajouté au panier »</td></tr>
</table>
<h3>Tester l'accessibilité</h3>
<p>Les outils automatiques (Lighthouse, extensions d'audit) voient qu'un alt manque, pas qu'il est faux. Inès complète donc par un test au clavier, un zoom à 200 puis 400 %, une écoute avec un lecteur d'écran (NVDA, VoiceOver, TalkBack) et le parcours des critères RGAA.</p>
<h3>La validation W3C</h3>
<p>Le W3C met à disposition un <strong>validateur HTML</strong> (Nu Html Checker) et un <strong>validateur CSS</strong>. Ils signalent balises mal fermées, identifiants en double et imbrications fautives. Un code valide n'est pas forcément accessible, mais un code invalide est interprété différemment selon les navigateurs et les technologies d'assistance ; le RGAA exige un code valide (critère 8.2).</p>
<h3>La compatibilité des navigateurs</h3>
<p>Avant d'utiliser une propriété récente, on consulte MDN, « Can I use » et le repère « Baseline ». Deux techniques sécurisent le rendu :</p>
<ul>
<li><strong>la détection de fonctionnalité</strong> en CSS avec <code>@supports</code> : <code>@supports (container-type: inline-size) { ... }</code> ;</li>
<li><strong>les tests réels</strong> sur Chrome, Firefox, Safari et Edge, et sur au moins un Android et un iPhone.</li>
</ul>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>RGAA 4.1 : 106 critères ; European Accessibility Act applicable au commerce en ligne depuis le 28/06/2025 (microentreprises de services exemptées).</li>
<li>Contrastes : 4,5:1 pour le texte courant, 3:1 pour le grand texte et les composants d'interface.</li>
<li>Tout au clavier, focus toujours visible, lien d'évitement, ordre de tabulation logique, cibles d'au moins 24 px.</li>
<li>ARIA en dernier recours : d'abord le HTML natif.</li>
<li>Valider avec les outils du W3C et tester sur plusieurs navigateurs et vrais téléphones.</li>
</ul></div>`,
  },
  {
    title: "3.7 – Versionner avec Git et mettre en ligne par FTP/SFTP",
    content: `<h3>Pourquoi versionner</h3>
<p><strong>Git</strong> enregistre l'historique de chaque modification : revenir en arrière, comparer deux versions, travailler à plusieurs sans s'écraser. Des plateformes (GitHub, GitLab) hébergent une copie partagée du dépôt.</p>
<h3>Les notions de base</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Notion</th><th>Définition</th></tr>
<tr><td>Dépôt (repository)</td><td>Le dossier du projet suivi par Git, avec son historique</td></tr>
<tr><td>Commit</td><td>Un instantané enregistré, accompagné d'un message qui explique la modification</td></tr>
<tr><td>Branche</td><td>Une ligne de travail parallèle (par exemple pour une nouvelle fonctionnalité)</td></tr>
<tr><td>Dépôt distant (remote)</td><td>La copie partagée en ligne, souvent appelée « origin »</td></tr>
<tr><td>Push / pull</td><td>Envoyer ses commits vers le distant / récupérer ceux des autres</td></tr>
</table>
<h3>Les commandes essentielles</h3>
<pre><code>git init                         # transformer le dossier en dépôt
git status                       # voir les fichiers modifiés
git add comte-24-mois.html css/  # préparer des modifications
git commit -m "Ajoute la fiche produit du comté 24 mois"
git switch -c fiche-avis         # créer une branche et s'y placer
git merge fiche-avis             # intégrer la branche
git push -u origin main          # envoyer vers le dépôt distant
git pull                         # récupérer les modifications des collègues</code></pre>
<p>Bonnes pratiques : commits petits et fréquents, messages explicites à l'impératif (« Corrige le contraste du bouton »), aucun mot de passe versionné (fichier <code>.gitignore</code>).</p>
<h3>Mettre en ligne : FTP, FTPS et SFTP</h3>
<p>Sur un hébergement mutualisé, la mise en ligne consiste souvent à copier les fichiers du poste de travail vers le serveur. Trois protocoles coexistent :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Protocole</th><th>Sécurité</th><th>Port usuel</th><th>Recommandation</th></tr>
<tr><td>FTP</td><td>Identifiants et fichiers transmis en clair</td><td>21</td><td>À éviter : un mot de passe intercepté donne l'accès au site</td></tr>
<tr><td>FTPS</td><td>FTP chiffré par TLS</td><td>21 ou 990</td><td>Acceptable si SFTP n'est pas proposé</td></tr>
<tr><td>SFTP</td><td>Transfert chiffré via SSH</td><td>22</td><td>À privilégier</td></tr>
</table>
<p>Dans FileZilla, on crée un site en SFTP avec l'hôte, l'identifiant et le port fournis, puis on dépose les fichiers dans le dossier public (<code>www</code> ou <code>public_html</code>) ; la page d'accueil s'appelle <code>index.html</code>.</p>
<h3>La procédure de mise en ligne d'Inès</h3>
<ol>
<li>Commiter la version à publier.</li>
<li>Valider le HTML et le CSS, tester au clavier et sur mobile (section 3.6).</li>
<li>Transférer par SFTP, en respectant exactement l'arborescence et la casse des noms de fichiers.</li>
<li>Contrôler en ligne : HTTPS actif, aucune erreur 404 dans l'onglet Réseau, aucune erreur dans la console, affichage correct sur téléphone.</li>
</ol>
<p>Côté RGPD, si le site dépose des cookies de mesure d'audience ou de publicité, le bandeau de consentement conforme aux recommandations de la CNIL doit être opérationnel dès la mise en ligne (refuser doit être aussi simple qu'accepter) ; ce point sera détaillé en C8 et C9.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Git enregistre l'historique : add, commit, push, pull, branches ; commits petits et messages explicites.</li>
<li>Jamais de secret dans un dépôt : utiliser .gitignore.</li>
<li>SFTP (port 22, chiffré) plutôt que FTP en clair ; fichiers dans le dossier public, page d'accueil index.html.</li>
<li>Avant publication : commit, validation, tests ; après : contrôle HTTPS, 404, console, mobile.</li>
</ul></div>`,
  },
  {
    title: "3.8 – Exercice pratique corrigé : la page produit de la Fromagerie Belcourt",
    content: `<h3>L'énoncé</h3>
<p>Vous êtes à la place d'Inès. À partir de la maquette Figma de la Fromagerie Belcourt, vous devez intégrer la page produit « Comté AOP 24 mois ». Durée conseillée : 2 heures. Le contenu à intégrer est le suivant :</p>
<ul>
<li>un en-tête avec le logo (lien vers l'accueil), le menu principal (Fromages, Plateaux, Épicerie fine, La boutique) et un bouton Panier ;</li>
<li>un fil d'Ariane : Accueil &gt; Fromages &gt; Comté AOP 24 mois ;</li>
<li>la photo du fromage, le nom, le prix (4,90 € les 100 g), la mention « En stock », un sélecteur de quantité et le bouton « Ajouter au panier » ;</li>
<li>une description et une liste « Se marie bien avec » ;</li>
<li>un pied de page avec l'adresse de la boutique à Juvisy-sur-Orge et le lien vers les mentions légales.</li>
</ul>
<p>Contraintes : HTML5 sémantique, CSS externe avec variables, mobile first (deux colonnes à partir de 56 rem), images responsives, utilisable au clavier, contrastes conformes, code valide W3C. Rendez le HTML, le CSS et un court script de confirmation d'ajout au panier.</p>
<h3>Barème sur 20 points</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Structure sémantique : header, nav, main, footer, fil d'Ariane balisé, un seul h1, titres hiérarchisés</td><td>4</td></tr>
<tr><td>Image responsive avec srcset, sizes, width, height et alternative pertinente</td><td>2</td></tr>
<tr><td>Zone d'achat : prix, stock en texte, quantité étiquetée, vrai bouton</td><td>3</td></tr>
<tr><td>CSS : variables, box-sizing, unités relatives, spécificité maîtrisée</td><td>3</td></tr>
<tr><td>Mise en page responsive : mobile first, Grid ou Flexbox, aucun défilement horizontal à 320 px</td><td>3</td></tr>
<tr><td>Accessibilité : lien d'évitement, focus visible, contrastes, annonce du message par aria-live</td><td>3</td></tr>
<tr><td>JavaScript fonctionnel, sans erreur console, avec textContent</td><td>1</td></tr>
<tr><td>Validation W3C sans erreur et fichiers correctement nommés</td><td>1</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<h3>Corrigé : le HTML de la page</h3>
<pre><code>&lt;body&gt;
&lt;a class="lien-evitement" href="#contenu"&gt;Aller au contenu&lt;/a&gt;
&lt;header class="entete"&gt;
  &lt;a href="index.html"&gt;
    &lt;img src="img/logo-belcourt.svg" width="160" height="48" alt="Fromagerie Belcourt – accueil"&gt;
  &lt;/a&gt;
  &lt;nav aria-label="Menu principal"&gt;
    &lt;ul class="menu"&gt;
      &lt;li&gt;&lt;a href="fromages.html" aria-current="page"&gt;Fromages&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="plateaux.html"&gt;Plateaux&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="epicerie.html"&gt;Épicerie fine&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="boutique.html"&gt;La boutique&lt;/a&gt;&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/nav&gt;
  &lt;a class="bouton-panier" href="panier.html"&gt;Panier (&lt;span id="nb-articles"&gt;0&lt;/span&gt;)&lt;/a&gt;
&lt;/header&gt;

&lt;main id="contenu"&gt;
  &lt;nav aria-label="Fil d'Ariane"&gt;
    &lt;ol class="ariane"&gt;
      &lt;li&gt;&lt;a href="index.html"&gt;Accueil&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="fromages.html"&gt;Fromages&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a aria-current="page"&gt;Comté AOP 24 mois&lt;/a&gt;&lt;/li&gt;
    &lt;/ol&gt;
  &lt;/nav&gt;

  &lt;article class="fiche-produit"&gt;
    &lt;figure class="galerie"&gt;
      &lt;img src="img/comte-800.webp"
           srcset="img/comte-480.webp 480w, img/comte-800.webp 800w, img/comte-1200.webp 1200w"
           sizes="(min-width: 56rem) 55vw, 100vw"
           width="800" height="600" fetchpriority="high"
           alt="Morceau de comté 24 mois, pâte jaune ambrée parsemée de cristaux"&gt;
    &lt;/figure&gt;

    &lt;div class="achat"&gt;
      &lt;h1&gt;Comté AOP 24 mois&lt;/h1&gt;
      &lt;p class="prix"&gt;4,90 € &lt;span&gt;les 100 g&lt;/span&gt;&lt;/p&gt;
      &lt;p class="stock"&gt;En stock&lt;/p&gt;
      &lt;form class="ajout" action="panier.html" method="post"&gt;
        &lt;label for="quantite"&gt;Quantité (par 100 g)&lt;/label&gt;
        &lt;input type="number" id="quantite" name="quantite" value="2" min="1" max="20"&gt;
        &lt;button type="submit" class="bouton"&gt;Ajouter au panier&lt;/button&gt;
      &lt;/form&gt;
      &lt;p id="message-panier" class="message" aria-live="polite"&gt;&lt;/p&gt;
    &lt;/div&gt;

    &lt;div class="details"&gt;
      &lt;section&gt;
        &lt;h2&gt;Description&lt;/h2&gt;
        &lt;p&gt;Lait cru de vaches montbéliardes, affinage lent en cave pendant 24 mois.&lt;/p&gt;
      &lt;/section&gt;
      &lt;aside&gt;
        &lt;h2&gt;Se marie bien avec&lt;/h2&gt;
        &lt;ul&gt;
          &lt;li&gt;un vin jaune du Jura&lt;/li&gt;
          &lt;li&gt;une confiture de cerises noires&lt;/li&gt;
          &lt;li&gt;des noix fraîches&lt;/li&gt;
        &lt;/ul&gt;
      &lt;/aside&gt;
    &lt;/div&gt;
  &lt;/article&gt;
&lt;/main&gt;

&lt;footer class="pied"&gt;
  &lt;p&gt;Fromagerie Belcourt – Juvisy-sur-Orge&lt;/p&gt;
  &lt;a href="mentions-legales.html"&gt;Mentions légales&lt;/a&gt;
&lt;/footer&gt;
&lt;/body&gt;</code></pre>
<p>Points de vigilance : alternative du logo égale à sa destination ; deux <code>nav</code> distinguées par <code>aria-label</code> ; fil d'Ariane en liste ordonnée avec <code>aria-current</code> ; stock écrit en texte ; image principale chargée en priorité ; formulaire fonctionnel sans JavaScript.</p>
<h3>Corrigé : le CSS</h3>
<pre><code>*, *::before, *::after { box-sizing: border-box; }

/* Variables :root reprises de la section 3.3 */
body { margin: 0; background: var(--couleur-creme); color: var(--couleur-texte); }
img { max-width: 100%; height: auto; display: block; }

main { padding: var(--espace-2); max-width: 75rem; margin-inline: auto; }

.entete { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--espace-2); }
.menu, .ariane { display: flex; gap: var(--espace-2); list-style: none; padding: 0; }

.fiche-produit { display: grid; gap: var(--espace-4); }
.prix { font-size: 1.75rem; color: var(--couleur-croute); font-weight: 700; }
.stock { color: var(--couleur-accent); font-weight: 600; }

.bouton { min-height: 2.75rem; padding: 0.75em 1.5em; border: 0; border-radius: var(--rayon); background: var(--couleur-accent); color: #fff; font: inherit; }
:focus-visible { outline: 3px solid var(--couleur-accent); outline-offset: 2px; }

.lien-evitement { position: absolute; left: 1rem; top: -4rem; }
.lien-evitement:focus { top: 1rem; }

@media (min-width: 56rem) {
  .fiche-produit {
    grid-template-columns: 3fr 2fr;
    grid-template-areas: "galerie achat" "details details";
  }
  .galerie { grid-area: galerie; margin: 0; }
  .achat   { grid-area: achat; }
  .details { grid-area: details; }
}</code></pre>
<p>Le blanc sur le vert #2f5d3a atteint environ 7,6:1, le brun du prix environ 5,4:1 sur le crème ; le bouton mesure 2,75 rem (44 px) de haut. La règle <code>img { max-width: 100%; }</code> empêche toute image de déborder, ce qui garantit l'absence de défilement horizontal à 320 px.</p>
<h3>Corrigé : le JavaScript</h3>
<pre><code>const formulaireAjout = document.querySelector('.ajout');
const champQuantite = document.getElementById('quantite');
const message = document.getElementById('message-panier');
const compteur = document.getElementById('nb-articles');

formulaireAjout.addEventListener('submit', function (evenement) {
  evenement.preventDefault();
  const quantite = Number(champQuantite.value);
  if (quantite &lt; 1) {
    message.textContent = 'Erreur : choisissez une quantité d’au moins 100 g.';
    champQuantite.focus();
    return;
  }
  compteur.textContent = String(Number(compteur.textContent) + quantite);
  message.textContent = 'Produit ajouté au panier : ' + (quantite * 100) + ' g de comté 24 mois.';
});</code></pre>
<p>Le message, inséré avec <code>textContent</code> dans une zone <code>aria-live</code>, est annoncé sans déplacer le lecteur d'écran. Le texte est construit par simple concaténation avec <code>+</code>.</p>
<h3>Erreurs fréquentes et points retirés</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Erreur constatée</th><th>Critère touché</th><th>Retrait</th></tr>
<tr><td>Bouton réalisé avec une div</td><td>Zone d'achat et accessibilité</td><td>2 points</td></tr>
<tr><td>Stock indiqué par une pastille de couleur seule</td><td>Zone d'achat</td><td>1 point</td></tr>
<tr><td>outline: none sans remplacement</td><td>Accessibilité</td><td>1 point</td></tr>
<tr><td>Largeurs fixes en px provoquant un défilement horizontal sur mobile</td><td>Responsive</td><td>1 à 2 points</td></tr>
</table>
<p>Seuil de réussite conseillé : 12/20, avec au moins 2 points sur 3 au critère d'accessibilité. Le jury appréciera surtout votre capacité à justifier chaque choix (button, rem, aria-live).</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Une page produit réussie combine structure sémantique, image responsive, zone d'achat claire et vrai bouton.</li>
<li>Le CSS repose sur des variables, des unités relatives et une grille mobile first.</li>
<li>L'accessibilité se vérifie : lien d'évitement, focus visible, contrastes, annonces aria-live.</li>
<li>Le JavaScript reste court, utilise textContent et ne bloque pas le fonctionnement sans script.</li>
<li>Chaque choix technique doit pouvoir être justifié devant le jury.</li>
</ul></div>`,
  },
];
