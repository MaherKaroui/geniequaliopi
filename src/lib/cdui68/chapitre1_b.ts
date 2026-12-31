import type { CourseChapter } from "../courseContent";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 1 : sections 1.9 à 1.17 (compétence C2). */
export const SECTIONS_1_B: CourseChapter["sections"] = [
  {
    title: "1.9 – Concevoir une interface : UX et UI, recueil du besoin, personas et parcours utilisateur",
    content: `<h3>La compétence C2 dans le titre</h3>
<p>La compétence C2, « Concevoir des interfaces graphiques et des prototypes », occupe 9 heures de la formation. C'est le cœur du métier : transformer un besoin souvent flou en écrans précis, cohérents, accessibles et testés, que des développeurs pourront intégrer sans deviner. Devant le jury, votre démarche compte autant que le résultat.</p>
<p>Dans cette partie, nous suivons Inès, UI designer junior à l'Atelier Pixelune, qui conçoit l'application de commande de la Fromagerie Belcourt : le client doit pouvoir parcourir les fromages du moment, composer un panier, choisir un créneau de retrait en boutique à Juvisy-sur-Orge et payer en ligne.</p>
<h3>UX et UI : deux disciplines liées</h3>
<p>On confond souvent les deux termes. L'<strong>UX</strong> (<em>user experience</em>, expérience utilisateur) désigne l'ensemble de ce que ressent et vit une personne avant, pendant et après l'usage d'un produit : facilité, efficacité, confiance, satisfaction. La norme ISO 9241-210 la définit comme les perceptions et réactions d'une personne qui résultent de l'utilisation ou de l'anticipation de l'utilisation d'un système. L'<strong>UI</strong> (<em>user interface</em>, interface utilisateur) désigne la partie visible et manipulable : écrans, couleurs, typographie, icônes, boutons, champs, états, animations.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Aspect</th><th>UX</th><th>UI</th></tr>
<tr><td>Question centrale</td><td>Le produit répond-il au besoin, et le parcours est-il simple ?</td><td>L'écran est-il lisible, cohérent, attrayant et compréhensible ?</td></tr>
<tr><td>Livrables typiques</td><td>Entretiens, personas, parcours, arborescence, wireframes, rapports de tests</td><td>Maquettes haute fidélité, design system, prototypes, spécifications visuelles</td></tr>
<tr><td>Exemple Belcourt</td><td>Commander un plateau pour samedi en moins de trois minutes</td><td>Bouton « Ajouter au panier » bien visible, photo appétissante, prix lisible</td></tr>
</table>
<p>Une interface magnifique posée sur un mauvais parcours reste une mauvaise interface. La démarche recommandée est la <strong>conception centrée sur l'utilisateur</strong> (ISO 9241-210) : comprendre le contexte d'usage, spécifier les exigences, produire des solutions, les évaluer avec de vrais utilisateurs, puis recommencer.</p>
<h3>Le recueil du besoin</h3>
<p>Après la réunion de lancement (<em>kick-off</em>), le designer pose les bonnes questions avant de dessiner le moindre écran.</p>
<ul>
<li><strong>Objectifs du commanditaire</strong> : pourquoi cette application ? Pour la Fromagerie Belcourt, réduire l'attente en boutique le samedi matin, fidéliser les clients et vendre les plateaux de fêtes.</li>
<li><strong>Cibles</strong> : qui va l'utiliser, dans quelles conditions (sur le quai du RER, au bureau, en cuisine) et avec quel équipement ?</li>
<li><strong>Contraintes et contenus</strong> : budget, délais, charte, technologie, obligations légales (RGPD, accessibilité, vente à distance) ; qui fournit photos, prix et allergènes ?</li>
<li><strong>Critères de réussite</strong> : comment saura-t-on que le projet est réussi ? Par exemple 30 % des commandes du samedi passées par l'application au bout de six mois.</li>
</ul>
<p>Techniques de recueil : <strong>entretiens utilisateurs</strong> semi-directifs (5 à 8 personnes font souvent émerger les grands besoins), observation sur le terrain (Inès passe un samedi matin dans la file d'attente de la boutique), questionnaires, benchmark de la concurrence, analyse des données existantes. Toute collecte respecte le RGPD : information, consentement à l'enregistrement, conservation limitée, comptes rendus anonymisés.</p>
<h3>Les personas</h3>
<p>Un <strong>persona</strong> est un portrait d'utilisateur type construit à partir des données recueillies, non inventé au hasard. Il contient objectifs, frustrations, contexte d'usage et aisance numérique, sans détails décoratifs.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Persona</th><th>Profil</th><th>Objectifs</th><th>Frustrations</th><th>Contexte d'usage</th></tr>
<tr><td>Claire, 38 ans</td><td>Cadre, deux enfants, habite Juvisy, très à l'aise avec son smartphone</td><td>Commander le vendredi soir pour retirer le samedi sans attendre</td><td>Les files d'attente, les sites lents, la création de compte obligatoire</td><td>Smartphone, dans le RER, une main occupée</td></tr>
<tr><td>Gérard, 71 ans</td><td>Retraité, client fidèle depuis vingt ans, presbyte, utilise une tablette</td><td>Réserver un plateau pour Noël et recevoir des conseils</td><td>Les textes trop petits, les icônes sans libellé, les codes reçus par SMS</td><td>Tablette posée sur la table, avec ses lunettes</td></tr>
<tr><td>Samia, 29 ans</td><td>Organisatrice d'événements d'entreprise, utilise un lecteur d'écran à cause d'une déficience visuelle</td><td>Commander des plateaux pour 40 personnes avec facture</td><td>Les boutons non étiquetés, les carrousels automatiques, les captchas visuels</td><td>Ordinateur portable et smartphone avec lecteur d'écran</td></tr>
</table>
<p>Le persona de Samia rappelle dès le début que l'application doit fonctionner avec un lecteur d'écran, ce qui coûte bien moins cher à prévoir qu'à corriger.</p>
<h3>Le parcours utilisateur</h3>
<p>Le <strong>parcours utilisateur</strong> (<em>user journey map</em>) décrit étape par étape les actions, émotions et points de friction d'un persona qui poursuit un objectif.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape (Claire)</th><th>Action</th><th>Émotion</th><th>Point de friction</th><th>Opportunité de conception</th></tr>
<tr><td>Choix</td><td>Parcourt les fromages, lit les descriptions</td><td>Plaisir</td><td>Ne sait pas quelle quantité prévoir pour 6 personnes</td><td>Aide « Combien prévoir ? » (environ 100 à 150 g par personne pour un plateau)</td></tr>
<tr><td>Panier</td><td>Ajoute trois fromages</td><td>Satisfaction</td><td>Prix au poids difficile à comprendre</td><td>Prix estimé affiché, ajusté à la pesée en boutique</td></tr>
<tr><td>Créneau</td><td>Choisit un retrait samedi 10 h</td><td>Inquiétude</td><td>Peur que le créneau soit complet</td><td>Créneaux visibles avec disponibilité claire</td></tr>
<tr><td>Paiement</td><td>Paie sans créer de compte</td><td>Soulagement</td><td>Formulaire long</td><td>Commande en invité, champs réduits au strict nécessaire</td></tr>
</table>
<p>On complète par des <strong>user stories</strong> : « En tant que cliente pressée, je veux commander sans créer de compte afin de gagner du temps », chacune avec des critères d'acceptation vérifiables.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>L'UX concerne l'expérience globale et le parcours, l'UI concerne ce qui est visible et manipulable ; le designer UI doit maîtriser les deux.</li>
<li>On ne dessine rien avant d'avoir recueilli le besoin : objectifs, cibles, contraintes, contenus, critères de réussite.</li>
<li>Un persona repose sur des données réelles ; inclure dès le départ un persona en situation de handicap.</li>
<li>Le parcours utilisateur révèle les points de friction que l'interface doit résoudre.</li>
</ul></div>`,
  },
  {
    title: "1.10 – Architecture de l'information, tri par cartes, zoning et wireframes basse fidélité",
    content: `<h3>L'architecture de l'information</h3>
<p>L'<strong>architecture de l'information</strong> (AI) consiste à organiser, nommer et relier les contenus et les fonctionnalités pour que l'utilisateur trouve ce qu'il cherche sans effort. Elle comprend quatre systèmes : l'organisation (comment on regroupe les contenus), l'étiquetage (comment on les nomme), la navigation (comment on se déplace) et la recherche (comment on retrouve une information précise).</p>
<p>Le livrable principal est l'<strong>arborescence</strong> (ou plan du site, <em>sitemap</em>) : un schéma hiérarchique des écrans. Pour l'application Belcourt, Inès propose une première version :</p>
<ul>
<li><strong>Accueil</strong> : fromages du moment, plateaux, « Recommander ma dernière commande ».</li>
<li><strong>Catalogue</strong> : fromages par famille, crèmerie, épicerie fine, plateaux ; puis <strong>Fiche produit</strong>.</li>
<li><strong>Panier</strong>, <strong>Retrait</strong> (jour et créneau), <strong>Paiement</strong>, <strong>Confirmation</strong>.</li>
<li><strong>Mon compte</strong> (facultatif) et <strong>Infos boutique</strong> (horaires, contact, mentions légales, confidentialité, déclaration d'accessibilité).</li>
</ul>
<p>Une arborescence mobile reste <strong>peu profonde</strong> (une fiche produit en trois actions au plus) et la barre de navigation basse compte trois à cinq entrées : Accueil, Catalogue, Panier, Compte.</p>
<h3>L'étiquetage : parler la langue de l'utilisateur</h3>
<p>Le fromager parle de « pâtes pressées cuites » ; Claire cherche « comté » ou « fromages à raclette ». Inès ajoute donc des entrées d'usage (« Pour un plateau », « Pour la raclette »). Les boutons décrivent l'action et son résultat : « Payer 42,50 € » plutôt que « Continuer ».</p>
<h3>Le tri par cartes</h3>
<p>Comment savoir si la classification est compréhensible ? En la testant avec la méthode du <strong>tri par cartes</strong> (<em>card sorting</em>). On écrit chaque contenu sur une carte (physique ou dans un outil en ligne) et on demande à des participants de les regrouper.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Type</th><th>Principe</th><th>Quand l'utiliser</th></tr>
<tr><td>Tri ouvert</td><td>Les participants créent et nomment eux-mêmes les groupes</td><td>En début de projet, pour découvrir les modèles mentaux</td></tr>
<tr><td>Tri fermé</td><td>Les groupes sont imposés, les participants y rangent les cartes</td><td>Pour valider une arborescence déjà proposée</td></tr>
<tr><td>Tri hybride</td><td>Groupes proposés, mais possibilité d'en créer</td><td>Pour ajuster une proposition</td></tr>
</table>
<p>Inès mène un tri ouvert de 30 cartes avec 12 clients : 9 sur 12 regroupent « confiture de figues », « pain aux noix » et « miel » sous un libellé du type « Pour accompagner », et non « Épicerie fine ». Elle renomme la rubrique. Le <strong>tree testing</strong> fait l'inverse : on présente l'arborescence sans graphisme (« Où trouveriez-vous un fromage sans lactose ? ») et on mesure le taux de réussite.</p>
<h3>Le zoning</h3>
<p>Le <strong>zoning</strong> représente un écran par de simples blocs indiquant les grandes zones et leur importance, sans texte définitif, image ni couleur, pour discuter de la hiérarchie sans distraction visuelle.</p>
<p>Zoning de la fiche produit Belcourt (version mobile, de haut en bas) :</p>
<ol>
<li>Barre supérieure : retour, titre court, accès panier.</li>
<li>Zone visuelle : photo du fromage (environ 40 % de la hauteur de l'écran).</li>
<li>Zone d'identité : nom, région, type de lait, prix au kilo et prix estimé.</li>
<li>Zone de choix : sélection de la quantité (portions de 150, 250 ou 500 g).</li>
<li>Zone d'information : description, conseils de dégustation, allergènes.</li>
<li>Zone d'action fixe en bas de l'écran : bouton « Ajouter au panier » avec le prix.</li>
</ol>
<p>L'action principale est en bas : c'est la zone que le pouce atteint le plus facilement quand on tient le téléphone d'une main, comme Claire dans le RER.</p>
<h3>Les wireframes basse fidélité</h3>
<p>Le <strong>wireframe</strong> précise le zoning : il montre les vrais éléments d'interface (titres, champs, boutons, listes) en niveaux de gris. En <strong>basse fidélité</strong>, il se dessine sur papier ou rapidement dans Figma ou Balsamiq (15 à 30 minutes par écran) pour tester la structure et l'enchaînement, pas l'esthétique. Bonnes pratiques :</p>
<ul>
<li>des contenus réalistes plutôt que du « lorem ipsum » : « Saint-Nectaire fermier AOP » est bien plus long que « Produit 1 » ;</li>
<li>les <strong>états</strong> dès ce stade : chargement, erreur, créneau complet, panier vide ;</li>
<li>des écrans numérotés reliés par des flèches (<em>user flow</em>) et des annotations sur ce qui ne se voit pas.</li>
</ul>
<p>Lors d'un test papier de six wireframes avec trois clients, deux cherchent le créneau avant de remplir le panier : Inès ajoute « Retrait possible dès demain 9 h » en haut du catalogue.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>L'architecture de l'information organise, nomme et relie les contenus ; son livrable principal est l'arborescence.</li>
<li>Le tri par cartes (ouvert, fermé, hybride) et le tree testing vérifient que la classification correspond aux modèles mentaux des utilisateurs.</li>
<li>Zoning puis wireframe basse fidélité : on valide la structure avant l'esthétique.</li>
<li>Utiliser des contenus réalistes et dessiner tous les états (vide, chargement, erreur) dès les wireframes.</li>
</ul></div>`,
  },
  {
    title: "1.11 – Maquettes haute fidélité et design system : tokens, composants, variantes et auto-layout dans Figma",
    content: `<h3>Passer à la haute fidélité</h3>
<p>La <strong>maquette haute fidélité</strong> donne à l'interface son apparence finale (couleurs, typographies, photos, icônes, espacements, états), fidèle au pixel près à ce qui sera développé. Inès reprend la charte créée en C1 : vert sauge #2F5D50, crème #FBF6EC, ocre #B7791F, titres à empattements, textes en linéale lisible. Elle vérifie que le texte blanc sur vert sauge dépasse 7:1, au-delà du minimum de 4,5:1. Les principes de composition s'appliquent : <strong>hiérarchie</strong>, <strong>alignement</strong>, <strong>proximité</strong>, <strong>contraste</strong>, <strong>répétition</strong> et <strong>espace blanc</strong>.</p>
<h3>Pourquoi un design system</h3>
<p>Sur trente écrans dessinés à la main, on finit avec sept nuances de vert. Le <strong>design system</strong> est un ensemble documenté de règles, de valeurs et de composants réutilisables, partagé entre designers et développeurs (exemples publics : Système de design de l'État DSFR, Material Design). Il suit souvent l'<strong>atomic design</strong> de Brad Frost : atomes (bouton, champ), molécules (champ avec libellé et erreur), organismes (carte produit), gabarits, pages.</p>
<h3>Les design tokens</h3>
<p>Les <strong>design tokens</strong> sont les plus petites décisions de design stockées en variables : couleurs, tailles de police, espacements, rayons, ombres, durées. Trois niveaux :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Niveau</th><th>Rôle</th><th>Exemple Belcourt</th></tr>
<tr><td>Tokens primitifs (ou globaux)</td><td>Palette brute, sans signification d'usage</td><td>vert-700 = #2F5D50 ; ocre-600 = #B7791F ; espace-4 = 16 px</td></tr>
<tr><td>Tokens sémantiques</td><td>Rôle dans l'interface, pointent vers un primitif</td><td>couleur-action-principale = vert-700 ; couleur-texte-erreur = rouge-700</td></tr>
<tr><td>Tokens de composant</td><td>Valeurs propres à un composant</td><td>bouton-hauteur = 48 px ; bouton-rayon = 8 px</td></tr>
</table>
<p>Si Belcourt change son vert, une seule valeur est modifiée. Dans Figma, les tokens sont des <strong>variables</strong> regroupées en collections, avec plusieurs modes possibles (par exemple « fort contraste ») ; en CSS, des propriétés personnalisées :</p>
<pre><code>:root {
  --vert-700: #2F5D50;
  --couleur-action-principale: var(--vert-700);
  --espace-4: 16px;
  --bouton-hauteur: 48px;
}
.bouton-principal {
  background: var(--couleur-action-principale);
  min-height: var(--bouton-hauteur);
  padding: 0 var(--espace-4);
}</code></pre>
<p>Les espacements suivent une échelle de 4 ou 8 px (4, 8, 16, 24, 32, 48) et la typographie une échelle limitée (14, 16, 20, 24, 32 px), avec un texte courant d'au moins 16 px sur mobile.</p>
<h3>Les composants et leurs variantes dans Figma</h3>
<p>Un <strong>composant</strong> est un élément maître ; chaque <strong>instance</strong> hérite de ses modifications. Les déclinaisons forment un <strong>ensemble de variantes</strong> défini par des <strong>propriétés</strong>. Bouton Belcourt : « Type » (principal, secondaire, texte), « Taille » (48 ou 40 px), « État » (par défaut, survol, focus, pressé, désactivé, chargement), booléen « Icône », texte « Libellé ». On ne détache pas une instance : elle perdrait le lien avec le maître. L'état <strong>focus</strong> est indispensable à la navigation clavier (WCAG 2.2, critère 2.4.11, focus non masqué).</p>
<h3>L'auto-layout</h3>
<p>L'<strong>auto-layout</strong> fait d'un cadre une boîte flexible, comme Flexbox : empilement horizontal ou vertical, espacement, marges intérieures, alignement, et redimensionnement « Hug contents », « Fill container » ou « Fixed ». La carte produit Belcourt est en auto-layout vertical (espacement 8 px, marges 16 px) avec une ligne horizontale prix et bouton « + ». Si le nom devient « Saint-Nectaire fermier AOP affiné 8 semaines », la carte s'agrandit sans chevauchement : un composant robuste supporte contenus longs, traductions et texte agrandi.</p>
<h3>Documenter le design system</h3>
<p>Chaque composant reçoit une fiche : rôle, variantes, règles d'usage (« un seul bouton principal par écran »), comportement clavier, exigences d'accessibilité. La bibliothèque Figma est publiée et ses évolutions tracées.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La maquette haute fidélité est fidèle au pixel près à ce qui sera développé ; elle applique hiérarchie, alignement, proximité, contraste, répétition et espace blanc.</li>
<li>Les design tokens (primitifs, sémantiques, de composant) centralisent les décisions ; ils deviennent des variables Figma et des propriétés personnalisées CSS.</li>
<li>Composants, variantes et propriétés évitent les incohérences ; ne pas détacher les instances et toujours dessiner l'état focus.</li>
<li>L'auto-layout rend les composants robustes aux contenus longs ; un design system se documente.</li>
</ul></div>`,
  },
  {
    title: "1.12 – Grilles responsives, breakpoints et approche mobile first",
    content: `<h3>Pourquoi une grille</h3>
<p>Une <strong>grille</strong> est une structure invisible de colonnes, de gouttières et de marges sur laquelle on aligne les éléments. Elle assure la cohérence et facilite l'intégration (CSS Grid, Flexbox). Dans Figma, on applique une grille de mise en page (<em>layout grid</em>) enregistrée comme style. On distingue la grille de colonnes (mise en page générale), la grille modulaire (catalogues) et la grille de base de 4 ou 8 px (rythme vertical du texte).</p>
<h3>Les breakpoints</h3>
<p>Un <strong>breakpoint</strong> est une largeur à partir de laquelle la mise en page change. On le choisit selon le <strong>contenu</strong> (là où la mise en page se dégrade), pas selon des appareils précis. Configuration retenue pour Belcourt :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Plage de largeur</th><th>Colonnes</th><th>Gouttière</th><th>Marges</th><th>Catalogue Belcourt</th></tr>
<tr><td>Moins de 600 px (mobile)</td><td>4</td><td>16 px</td><td>16 px</td><td>1 carte produit par ligne (ou 2 en format compact)</td></tr>
<tr><td>600 à 1023 px (tablette)</td><td>8</td><td>24 px</td><td>32 px</td><td>2 à 3 cartes par ligne</td></tr>
<tr><td>1024 px et plus (ordinateur)</td><td>12</td><td>24 px</td><td>auto, largeur de contenu limitée à 1200 px</td><td>4 cartes par ligne, filtres en colonne latérale</td></tr>
</table>
<p>Les écrans clés sont conçus dans les trois tailles ; pour les autres, on documente le comportement attendu.</p>
<h3>L'approche mobile first</h3>
<p>Le <strong>mobile first</strong> consiste à concevoir d'abord pour le plus petit écran, puis à enrichir. Il oblige à <strong>prioriser</strong> l'essentiel, correspond aux usages d'un commerce de proximité (majorité de visites sur smartphone) et produit un code plus léger, conforme à l'éco-conception (RGESN). En CSS, il se traduit par des requêtes média en largeur minimale :</p>
<pre><code>.catalogue {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
@media (min-width: 600px) {
  .catalogue { grid-template-columns: repeat(2, 1fr); gap: 24px; }
}
@media (min-width: 1024px) {
  .catalogue { grid-template-columns: repeat(4, 1fr); }
}</code></pre>
<h3>Les contraintes propres au mobile</h3>
<ul>
<li><strong>Cibles tactiles</strong> : WCAG 2.2 exige au moins 24 × 24 px CSS (critère 2.5.8) ; Apple recommande 44 points, Google 48 dp. Inès retient 48 px pour les boutons.</li>
<li><strong>Zone du pouce et orientation</strong> : actions fréquentes en bas, actions destructrices hors de portée immédiate ; portrait et paysage (critère 1.3.4).</li>
<li><strong>Agrandissement</strong> : texte agrandi à 200 % (critère 1.4.4) et aucun défilement horizontal à 320 px (critère 1.4.10), la situation de Gérard sur sa tablette.</li>
<li><strong>Claviers adaptés</strong> et connexion variable : clavier numérique pour le téléphone (types de champ tel, email), états de chargement et images optimisées.</li>
</ul>
<p>Le <strong>responsive design</strong> (mise en page fluide avec points de rupture) se distingue de l'<strong>adaptive design</strong> (gabarits fixes). On y ajoute aujourd'hui des valeurs fluides (fonction CSS clamp) et des requêtes de conteneur : un composant comme la carte produit doit donc être pensé pour plusieurs largeurs, ce que l'on vérifie en étirant son cadre en auto-layout.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Une grille (colonnes, gouttières, marges) assure cohérence et facilité d'intégration ; 4, 8 et 12 colonnes selon la largeur.</li>
<li>Les breakpoints se choisissent selon le contenu, pas selon des appareils précis.</li>
<li>Mobile first : prioriser l'essentiel, puis enrichir ; approche cohérente avec l'éco-conception (RGESN).</li>
<li>Cibles tactiles d'au moins 24 px (WCAG 2.2), 44 à 48 px recommandés ; texte agrandi à 200 % et redistribution à 320 px sans perte.</li>
</ul></div>`,
  },
  {
    title: "1.13 – Ergonomie des interfaces : critères de Bastien et Scapin et heuristiques de Nielsen",
    content: `<h3>Des référentiels pour juger objectivement</h3>
<p>« J'aime » n'est pas un argument devant un client ou un jury. Le designer s'appuie sur des référentiels reconnus : les <strong>critères ergonomiques de Bastien et Scapin</strong> (INRIA, 1993) et les <strong>dix heuristiques de Jakob Nielsen</strong> (1994), qui servent à mener une <strong>évaluation heuristique</strong>.</p>
<h3>Les 8 critères de Bastien et Scapin</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Sous-critères principaux</th><th>Application à l'application Belcourt</th></tr>
<tr><td>1. Guidage</td><td>Incitation, groupement, feedback, lisibilité</td><td>Message « Comté ajouté au panier » ; texte courant à 16 px</td></tr>
<tr><td>2. Charge de travail</td><td>Brièveté, densité informationnelle</td><td>Commande en invité ; trois étapes au maximum</td></tr>
<tr><td>3. Contrôle explicite</td><td>Actions explicites, contrôle utilisateur</td><td>Paiement seulement après « Payer 42,50 € » ; pas de défilement automatique</td></tr>
<tr><td>4. Adaptabilité</td><td>Flexibilité, expérience de l'utilisateur</td><td>« Recommander ma dernière commande » pour les habitués</td></tr>
<tr><td>5. Gestion des erreurs</td><td>Protection, qualité des messages, correction</td><td>Créneaux complets désactivés ; message précis sous le champ ; saisie conservée</td></tr>
<tr><td>6. Homogénéité</td><td>Mêmes choix dans des contextes identiques</td><td>Bouton principal toujours vert et en bas</td></tr>
<tr><td>7. Signifiance des codes</td><td>Adéquation objet et représentation</td><td>Icône de corbeille accompagnée d'un libellé</td></tr>
<tr><td>8. Compatibilité</td><td>Accord avec les habitudes des utilisateurs</td><td>Prix en euros avec virgule ; dates jour/mois</td></tr>
</table>
<h3>Les 10 heuristiques de Nielsen</h3>
<ol>
<li><strong>Visibilité de l'état du système</strong> (indicateur « Étape 2 sur 3 », chargement pendant le paiement).</li>
<li><strong>Correspondance avec le monde réel</strong> (vocabulaire de l'utilisateur, ordre logique).</li>
<li><strong>Contrôle et liberté</strong> (sortie de secours, « Annuler » après une suppression).</li>
<li><strong>Cohérence et standards</strong> (conventions internes et des plateformes).</li>
<li><strong>Prévention des erreurs</strong> (calendrier limité aux jours d'ouverture).</li>
<li><strong>Reconnaissance plutôt que rappel</strong> (récapitulatif du panier visible au paiement).</li>
<li><strong>Flexibilité et efficacité</strong> (favoris, recommande en un geste).</li>
<li><strong>Esthétique et design minimaliste</strong>.</li>
<li><strong>Aider à reconnaître, diagnostiquer et corriger les erreurs</strong> (cause et solution en langage clair).</li>
<li><strong>Aide et documentation</strong> courte et contextuelle.</li>
</ol>
<h3>Mener une évaluation heuristique</h3>
<p>On choisit écrans et scénarios, 3 à 5 évaluateurs inspectent chacun seul, on consolide puis on note la gravité de 0 (pas un problème) à 4 (catastrophe à corriger avant mise en ligne), 3 signifiant problème majeur. Extrait du tableau d'Inès :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Écran</th><th>Problème constaté</th><th>Référence</th><th>Gravité</th><th>Recommandation</th></tr>
<tr><td>Panier</td><td>Suppression d'un article sans confirmation ni annulation</td><td>Nielsen 3 ; Bastien et Scapin 5</td><td>3</td><td>Message « Article retiré » avec bouton « Annuler » pendant quelques secondes</td></tr>
<tr><td>Créneau</td><td>Créneaux complets affichés comme les autres ; erreur seulement après validation</td><td>Nielsen 5</td><td>4</td><td>Désactiver visuellement et textuellement les créneaux complets (« Complet »)</td></tr>
<tr><td>Paiement</td><td>Message « Erreur 402 »</td><td>Nielsen 9</td><td>3</td><td>« Le paiement a été refusé par votre banque. Vérifiez les informations de la carte ou essayez une autre carte. »</td></tr>
</table>
<p>Rapide et peu coûteuse, l'évaluation heuristique complète les tests utilisateurs sans les remplacer. Trois lois utiles : <strong>Fitts</strong> (une cible grande et proche s'atteint plus vite), <strong>Hick</strong> (plus de choix, plus de temps de décision) et <strong>Jakob</strong> (les utilisateurs attendent que votre application fonctionne comme celles qu'ils connaissent).</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Les 8 critères de Bastien et Scapin et les 10 heuristiques de Nielsen permettent de justifier objectivement un choix de conception.</li>
<li>Une évaluation heuristique : plusieurs évaluateurs, inspection individuelle, consolidation, gravité de 0 à 4, recommandations.</li>
<li>Prévenir l'erreur vaut mieux que l'expliquer ; un message d'erreur donne la cause et la solution en langage clair.</li>
<li>L'évaluation par experts complète les tests utilisateurs sans les remplacer.</li>
</ul></div>`,
  },
  {
    title: "1.14 – L'accessibilité dès la conception : RGAA 4.1, WCAG 2.2 et European Accessibility Act",
    content: `<h3>Pourquoi dès la conception</h3>
<p>Le handicap concerne des millions de personnes en France, et bien d'autres le sont temporairement (bras dans le plâtre, soleil sur l'écran, avancée en âge). Une interface accessible fonctionne aussi avec lecteur d'écran, loupe, clavier ou commande vocale. La plupart des défauts (contrastes, tailles, ordre de lecture, libellés, états) se décident en conception : les corriger après le développement coûte bien plus cher.</p>
<h3>Le cadre normatif</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Texte</th><th>Nature</th><th>Ce qu'il faut savoir</th></tr>
<tr><td>WCAG 2.2</td><td>Recommandation internationale du W3C (octobre 2023)</td><td>Quatre principes (perceptible, utilisable, compréhensible, robuste), critères de niveaux A, AA et AAA ; le niveau AA est la référence réglementaire. Nouveaux critères dont 2.4.11 focus non masqué, 2.5.7 mouvements de glissement, 2.5.8 taille de cible minimale, 3.2.6 aide cohérente, 3.3.7 saisie redondante, 3.3.8 authentification accessible</td></tr>
<tr><td>RGAA 4.1</td><td>Référentiel général d'amélioration de l'accessibilité, publié par la DINUM</td><td>Méthode française de vérification : 106 critères répartis en 13 thématiques (images, cadres, couleurs, multimédia, tableaux, liens, scripts, éléments obligatoires, structuration, présentation, formulaires, navigation, consultation), alignés sur le niveau AA des WCAG</td></tr>
<tr><td>European Accessibility Act (directive UE 2019/882)</td><td>Directive européenne transposée en droit français</td><td>En vigueur depuis le 28 juin 2025 ; s'applique notamment au commerce électronique, aux services bancaires, au transport et aux livres numériques, y compris pour des entreprises privées. Les microentreprises de services (moins de 10 salariés et chiffre d'affaires ou bilan annuel n'excédant pas 2 millions d'euros) en sont exemptées</td></tr>
<tr><td>Loi du 11 février 2005 (article 47)</td><td>Droit français</td><td>Obligation d'accessibilité et de déclaration d'accessibilité pour les organismes concernés, sanctions en cas de manquement</td></tr>
</table>
<p>La Fromagerie Belcourt pourrait relever de l'exemption des microentreprises. Inès recommande pourtant le niveau AA : la clientèle âgée est nombreuse, le design system resservira pour des clients soumis à l'obligation, et le surcoût est négligeable quand l'accessibilité est prévue dès le départ.</p>
<h3>Les points à traiter dans les maquettes</h3>
<ul>
<li><strong>Contrastes</strong> : 4,5:1 minimum pour le texte courant, 3:1 pour le texte agrandi (à partir de 24 px, ou 18,66 px en gras) et pour les composants d'interface et éléments graphiques porteurs d'information (bordure d'un champ, icône seule). Vérifier avec un outil de calcul de contraste ou un module Figma dédié.</li>
<li><strong>Information non portée par la seule couleur</strong> : un créneau complet n'est pas seulement grisé, il porte le mot « Complet » ; un champ en erreur a une bordure rouge, une icône et un message texte.</li>
<li><strong>Tailles et espacements</strong> : texte courant à 16 px au minimum, cibles d'au moins 24 px (48 px recommandés), espace suffisant entre deux cibles.</li>
<li><strong>Focus visible</strong> : dessiner l'état focus de chaque composant interactif, avec un contour contrasté (par exemple 2 px ocre foncé séparé de 2 px du composant), jamais masqué par une barre fixe.</li>
<li><strong>Libellés</strong> : chaque champ a une étiquette visible et persistante (pas seulement un texte indicatif qui disparaît à la saisie) ; chaque bouton icône a un nom accessible annoté dans la maquette (« Retirer le Comté du panier »).</li>
<li><strong>Structure et alternatives</strong> : niveaux de titres, zones, ordre de tabulation, texte alternatif des images informatives (« Plateau de cinq fromages : comté, brie, chèvre, bleu, tomme »), images décoratives ignorées.</li>
<li><strong>Mouvements et animations</strong> : pas de carrousel automatique sans bouton pause ; respecter la préférence système de réduction des animations ; une alternative à tout geste de glissement (boutons « plus » et « moins » à côté d'un curseur de quantité, critère 2.5.7).</li>
<li><strong>Formulaires</strong> : regroupement logique, messages d'erreur précis, champs déjà renseignés non redemandés (critère 3.3.7), pas de test cognitif pour se connecter (critère 3.3.8 : copier-coller du mot de passe autorisé, gestionnaire de mots de passe accepté).</li>
<li><strong>Aide cohérente</strong> : le lien « Contacter la fromagerie » apparaît au même endroit sur tous les écrans (critère 3.2.6).</li>
</ul>
<h3>Les annotations d'accessibilité</h3>
<p>Un développeur ne peut pas deviner le nom accessible d'une icône. Inès ajoute sur une page Figma dédiée des <strong>annotations d'accessibilité</strong> : titres, rôles des composants, noms accessibles, textes alternatifs, ordre de tabulation, messages annoncés au lecteur d'écran. Traduction en code :</p>
<pre><code>&lt;button type="button" aria-label="Retirer le Comté 18 mois du panier"&gt;
  &lt;svg aria-hidden="true" focusable="false"&gt;...&lt;/svg&gt;
&lt;/button&gt;
&lt;p role="status"&gt;Comté ajouté au panier, 3 articles&lt;/p&gt;</code></pre>
<h3>Vérifier l'accessibilité</h3>
<p>On contrôle contrastes et tailles dans Figma, puis, une fois l'interface développée, on audite selon la méthode RGAA : outils automatiques (partiels) et surtout tests manuels avec lecteurs d'écran (NVDA, VoiceOver, TalkBack). Un service soumis à l'obligation publie une <strong>déclaration d'accessibilité</strong> (état de conformité, contenus non accessibles, contact).</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>L'accessibilité se décide en grande partie dans les maquettes : contrastes, tailles, focus, libellés, ordre de lecture, alternatives.</li>
<li>WCAG 2.2 niveau AA est la référence ; le RGAA 4.1 (106 critères, 13 thématiques) en est la méthode de vérification française.</li>
<li>L'European Accessibility Act s'applique depuis le 28 juin 2025 au commerce électronique, avec une exemption pour les microentreprises de services.</li>
<li>Les annotations d'accessibilité transmettent aux développeurs ce que la maquette seule ne montre pas.</li>
</ul></div>`,
  },
  {
    title: "1.15 – Prototypage interactif, tests utilisateurs, itérations et handoff aux développeurs",
    content: `<h3>Le prototype interactif</h3>
<p>Un <strong>prototype</strong> est une simulation cliquable du parcours, sans code. Dans le mode Prototype de Figma, chaque <strong>interaction</strong> associe un déclencheur (appui, survol, délai, touche), une action (naviguer, ouvrir une superposition, revenir, changer de variante) et une transition (instantanée, fondu, glissement, <em>smart animate</em>). Pour Belcourt, Inès utilise des <strong>composants interactifs</strong> (bouton, sélecteur de quantité), des <strong>superpositions</strong> (feuille « Choisir la quantité »), des éléments fixes au défilement, quelques <strong>variables</strong> (compteur de panier) et plusieurs <strong>flux</strong> (« Commande rapide », « Plateau de Noël »).</p>
<p>La fidélité dépend de la question posée : wireframes pour la structure, haute fidélité pour les visuels et les microcopies. Les transitions restent courtes (150 à 300 ms) et servent le sens, jamais la seule décoration.</p>
<h3>Les tests utilisateurs</h3>
<p>Le <strong>test d'utilisabilité</strong> observe de vrais utilisateurs réalisant des tâches. Selon Nielsen, cinq participants par profil repèrent l'essentiel des problèmes d'une itération : mieux vaut trois tests de cinq personnes qu'un test de quinze.</p>
<ol>
<li><strong>Objectifs</strong> : « Les clients trouvent-ils le choix du créneau ? Comprennent-ils le prix estimé ? »</li>
<li><strong>Participants</strong> issus des personas : deux clients pressés, deux clients âgés, une personne utilisant un lecteur d'écran.</li>
<li><strong>Scénarios</strong> en situation, sans les mots de l'interface : « Vous recevez six amis samedi soir. Prévoyez un plateau à récupérer en fin de matinée. »</li>
<li><strong>Séance</strong> : consentement RGPD, penser à voix haute, observer sans aider (en présence ou à distance, modéré ou non).</li>
<li><strong>Mesures</strong> : réussite, temps, erreurs, verbatims et questionnaire SUS (<em>System Usability Scale</em>, 10 questions, score sur 100, moyenne observée autour de 68).</li>
<li><strong>Analyse</strong> par fréquence et gravité, puis corrections.</li>
</ol>
<h3>Résultats du test Belcourt et itération</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Tâche</th><th>Réussite</th><th>Observation</th><th>Décision pour la version 2</th></tr>
<tr><td>Ajouter deux fromages au panier</td><td>5/5</td><td>Rapide ; deux personnes hésitent sur la quantité</td><td>Ajout d'une portion recommandée « Idéal pour 4 personnes »</td></tr>
<tr><td>Choisir un créneau samedi</td><td>3/5</td><td>Deux participants ne voient pas que le calendrier défile horizontalement</td><td>Liste verticale des jours avec créneaux visibles, sans glissement obligatoire</td></tr>
<tr><td>Comprendre le prix final</td><td>2/5</td><td>« Prix estimé » mal compris, peur de payer plus</td><td>Texte explicite : « Le montant exact est ajusté à la pesée, à 10 % près, et le surplus éventuel n'est jamais prélevé sans votre accord »</td></tr>
<tr><td>Payer (lecteur d'écran)</td><td>Échec</td><td>Le sélecteur de créneau n'annonce pas l'état sélectionné</td><td>Annotation : groupe de boutons radio avec état coché annoncé</td></tr>
</table>
<p>Score SUS de la version 1 : 64. Après corrections, cinq nouveaux participants réussissent tous le choix du créneau et le SUS monte à 79. C'est l'<strong>itération</strong> : concevoir, tester, corriger, retester, en traçant chaque décision, excellente matière pour le Dossier Professionnel.</p>
<h3>Le handoff aux développeurs</h3>
<p>Le <strong>handoff</strong> transmet la conception aux développeurs ; mal préparé, il crée des écarts et des allers-retours. Le mode Dev de Figma permet d'inspecter mesures, couleurs, variables, d'exporter les ressources et de repérer les sections « prêtes pour le développement ». Le dossier contient :</p>
<ul>
<li>les écrans finaux par parcours, en versions mobile, tablette et ordinateur ;</li>
<li>les composants et les tokens, nommés comme dans le code ;</li>
<li>tous les <strong>états</strong> : vide, chargement, erreur, succès, désactivé, focus, contenu long ;</li>
<li>les <strong>annotations</strong> de comportement et d'accessibilité ;</li>
<li>les ressources (icônes SVG, photos WebP ou AVIF compressées) et les microcopies définitives ;</li>
<li>le lien vers le prototype et les user stories.</li>
</ul>
<p>Le designer reste disponible pendant le développement et vérifie l'intégration (<em>design review</em>) : Inès tient un point hebdomadaire de 30 minutes avec le développeur.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le prototype (interactions, composants interactifs, superpositions, transitions) simule le parcours ; sa fidélité dépend de la question testée.</li>
<li>Cinq participants par profil et par itération suffisent souvent ; scénarios sans indice, penser à voix haute, mesures de réussite et score SUS.</li>
<li>Itérer : concevoir, tester, corriger, retester, et tracer chaque décision.</li>
<li>Le handoff transmet écrans, composants, tokens, états, annotations, ressources et microcopies ; le designer suit l'intégration jusqu'à la recette.</li>
</ul></div>`,
  },
  {
    title: "1.16 – Exercice pratique corrigé : l'application de commande de la Fromagerie Belcourt (sur 20 points)",
    content: `<h3>Contexte de l'exercice</h3>
<p>Fil rouge (fictif) : Inès vous associe à la conception de l'application de commande de la Fromagerie Belcourt. Brief : retrait en boutique du mardi au samedi, 9 h à 19 h, créneaux de 30 minutes limités à 8 commandes ; produits au poids (150, 250, 500 g) et plateaux à prix fixe ; paiement en ligne au prix estimé ; clientèle d'actifs pressés, de retraités fidèles et d'entreprises ; charte vert sauge, crème, ocre. La gérante souhaite « un grand carrousel automatique de photos » à l'accueil et « des créneaux en gris clair quand ils sont complets ». Durée conseillée : 3 heures, livrable illustré.</p>
<h3>Travail demandé et barème</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Consigne</th><th>Points</th></tr>
<tr><td>1</td><td>Rédigez un persona complémentaire (profil entreprise) et une user story avec trois critères d'acceptation</td><td>3</td></tr>
<tr><td>2</td><td>Proposez l'arborescence de l'application et le parcours de commande en écrans numérotés (user flow)</td><td>3</td></tr>
<tr><td>3</td><td>Décrivez le zoning mobile de l'écran « Choix du créneau » et justifiez la position de l'action principale</td><td>2</td></tr>
<tr><td>4</td><td>Définissez les tokens de couleur (primitifs et sémantiques) et le composant « Créneau » avec ses variantes</td><td>4</td></tr>
<tr><td>5</td><td>Répondez aux deux demandes de la gérante (carrousel automatique, créneaux complets en gris clair) en vous appuyant sur l'ergonomie et l'accessibilité</td><td>4</td></tr>
<tr><td>6</td><td>Préparez un protocole de test utilisateur (objectifs, participants, deux scénarios, mesures)</td><td>2</td></tr>
<tr><td>7</td><td>Listez le contenu du dossier de handoff pour l'écran « Choix du créneau »</td><td>2</td></tr>
<tr><td colspan="2"><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<h3>Corrigé</h3>
<h4>Question 1 – Persona et user story (3 points)</h4>
<p><strong>Persona</strong> (1 point) : Karim, 45 ans, assistant de direction (60 salariés, Orly), organise trois à quatre pots par an. Objectifs : plateaux pour 30 à 50 personnes, facture au nom de l'entreprise. Frustrations : devis par téléphone, pas de facture. Contexte : ordinateur de bureau, à l'aise avec le numérique.</p>
<p><strong>User story</strong> : « En tant qu'assistant de direction, je veux commander plusieurs plateaux et obtenir une facture au nom de mon entreprise afin de me faire rembourser sans démarche supplémentaire. » (1 point.)</p>
<p><strong>Critères d'acceptation</strong> (1 point pour trois critères vérifiables) :</p>
<ul>
<li>étant donné un panier, quand je coche « Commande pour une entreprise », alors les champs raison sociale et adresse de facturation apparaissent, et le numéro de TVA intracommunautaire en champ facultatif ;</li>
<li>quand le paiement est confirmé, alors je reçois par mail une facture au format PDF au nom de l'entreprise ;</li>
<li>quand la quantité dépasse 5 plateaux, alors un message m'invite à choisir un créneau au moins 48 heures à l'avance.</li>
</ul>
<h4>Question 2 – Arborescence et user flow (3 points)</h4>
<p>Arborescence (1,5 point) : Accueil ; Catalogue (familles, Plateaux, Pour accompagner) ; Fiche produit ; Panier ; Commande (Retrait, Coordonnées, Paiement, Confirmation) ; Compte facultatif ; Infos boutique (horaires, contact, mentions légales, confidentialité, accessibilité). Navigation basse à quatre entrées, trois niveaux au plus.</p>
<p>User flow (1,5 point) : É1 Accueil → É2 Catalogue → É3 Fiche produit → É4 Panier → É5 Créneau → É6 Coordonnées (invité ou connexion) → É7 Paiement → É8 Confirmation. Branches : panier vide, créneau devenu complet (proposition du suivant), paiement refusé (retour à É7, données conservées).</p>
<h4>Question 3 – Zoning de l'écran « Choix du créneau » (2 points)</h4>
<ol>
<li>En-tête : bouton retour, titre « Retrait en boutique », indicateur d'étape « Étape 1 sur 3 ».</li>
<li>Rappel : adresse de la boutique et récapitulatif du panier replié (montant estimé).</li>
<li>Choix du jour : liste des jours d'ouverture sur 7 jours, présentée en boutons larges.</li>
<li>Choix du créneau : grille de créneaux de 30 minutes pour le jour sélectionné, avec état disponible, sélectionné ou complet.</li>
<li>Information : « Votre commande sera prête et conservée au frais jusqu'à la fin du créneau. »</li>
<li>Barre d'action fixe en bas : « Continuer – retrait samedi 10 h 30 ».</li>
</ol>
<p>Justification (1 point) : l'action principale est en bas, dans la zone du pouce (loi de Fitts) ; son libellé rappelle le choix effectué (visibilité de l'état du système, Nielsen 1) ; elle reste désactivée avec une explication tant qu'aucun créneau n'est choisi (prévention des erreurs, Nielsen 5).</p>
<h4>Question 4 – Tokens et composant « Créneau » (4 points)</h4>
<p>Tokens primitifs (1 point) : vert-700 #2F5D50 ; vert-100 #E3EDE9 ; creme-50 #FBF6EC ; ocre-600 #B7791F ; ocre-800 #7A5014 ; gris-600 #5F6368 ; gris-200 #E2E2E2 ; blanc #FFFFFF.</p>
<p>Tokens sémantiques (1 point) : fond-page = creme-50 ; action-principale-fond = vert-700 ; action-principale-texte = blanc ; selection-fond = vert-700 ; disponible-bordure = vert-700 ; indisponible-fond = gris-200 ; indisponible-texte = gris-600 ; focus-contour = ocre-800.</p>
<p>Composant « Créneau » (2 points) : bouton en auto-layout horizontal, hauteur 48 px, largeur « Fill container » dans une grille de 3 colonnes sur mobile, rayon 8 px, marges 12 px. Propriétés :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Variante (État)</th><th>Apparence</th><th>Texte affiché et nom accessible</th></tr>
<tr><td>Disponible</td><td>Fond blanc, bordure 2 px vert-700, texte vert-700</td><td>« 10 h 30 » ; nom accessible « 10 h 30, disponible »</td></tr>
<tr><td>Sélectionné</td><td>Fond vert-700, texte blanc, icône coche</td><td>« 10 h 30 » ; état coché annoncé</td></tr>
<tr><td>Complet</td><td>Fond gris-200, texte gris-600 barré, mention « Complet »</td><td>« 11 h 00 – Complet » ; non sélectionnable, annoncé comme indisponible</td></tr>
<tr><td>Focus</td><td>Contour 2 px ocre-800 décalé de 2 px, en plus de l'état courant</td><td>Inchangé</td></tr>
</table>
<p>Le groupe de créneaux est annoté comme un groupe de boutons radio (un seul choix possible), avec un intitulé de groupe « Créneaux du samedi 14 ».</p>
<h4>Question 5 – Réponse aux demandes de la gérante (4 points)</h4>
<p><strong>Carrousel automatique (2 points)</strong> : déconseillé. Il retire le contrôle à l'utilisateur (Bastien et Scapin, contrôle explicite ; Nielsen 3), gêne les lecteurs lents et les utilisateurs de loupe, et WCAG 2.2 (critère 2.2.2) impose de pouvoir mettre en pause ou arrêter tout mouvement de plus de 5 secondes ; il alourdit aussi la page (éco-conception). Proposition : une photo unique de la sélection du moment, puis une rangée de cartes parcourue volontairement, avec boutons précédent et suivant en plus du glissement (critère 2.5.7). À défaut, un carrousel arrêté par défaut ou doté d'un bouton pause visible.</p>
<p><strong>Créneaux complets en gris clair (2 points)</strong> : un gris clair sur blanc descend souvent sous 4,5:1, illisible pour Gérard ; surtout, l'information ne doit pas reposer sur la seule couleur (WCAG 1.4.1, RGAA thématique Couleurs). Proposition : texte gris-600 sur fond gris-200 (contraste suffisant), mention « Complet », texte barré, état indisponible annoncé aux technologies d'assistance.</p>
<h4>Question 6 – Protocole de test (2 points)</h4>
<ul>
<li>Objectifs : choix du créneau sans aide, compréhension du prix estimé.</li>
<li>Participants : 2 actifs pressés, 2 clients de plus de 65 ans, 1 utilisateur de lecteur d'écran ; consentement écrit, données anonymisées.</li>
<li>Scénario 1 : « Vous recevez six amis samedi soir. Prévoyez un plateau à récupérer en fin de matinée. » Scénario 2 : « Retrouvez l'heure de retrait de votre commande d'hier. »</li>
<li>Mesures : réussite, temps, erreurs, verbatims, SUS ; seuil visé : 4 sur 5 par scénario et SUS d'au moins 75.</li>
</ul>
<h4>Question 7 – Dossier de handoff de l'écran « Choix du créneau » (2 points)</h4>
<ul>
<li>maquettes mobile, tablette et ordinateur « Prêt pour le développement » ; composant « Créneau », variantes et tokens ;</li>
<li>états : chargement, aucun créneau ce jour, créneau devenu complet, erreur réseau ;</li>
<li>annotations de comportement (barre fixe, libellé dynamique) et d'accessibilité (titre de niveau 1, groupe radio, noms accessibles, focus, message annoncé) ;</li>
<li>microcopies, lien vers le prototype et les user stories.</li>
</ul>
<p>Une note de 14 sur 20 ou plus indique une compétence C2 en bonne voie ; en dessous de 10, reprenez les sections 1.11 et 1.15.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Face à une demande du client contraire à l'ergonomie ou à l'accessibilité, on argumente avec des références nommées et on propose toujours une alternative.</li>
<li>Un composant n'est complet qu'avec tous ses états (disponible, sélectionné, indisponible, focus) et son nom accessible.</li>
<li>L'information ne repose jamais sur la seule couleur ; les contenus en mouvement doivent pouvoir être arrêtés.</li>
<li>Ce cas constitue une bonne base pour le projet présenté au jury et pour le Dossier Professionnel.</li>
</ul></div>`,
  },
];
