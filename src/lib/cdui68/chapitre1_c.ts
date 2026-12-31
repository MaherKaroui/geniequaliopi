import type { CourseChapter } from "../courseContent";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 1 : sections 1.17 à 1.27 (compétence C3). */
export const SECTIONS_1_C: CourseChapter["sections"] = [
  {
    title: "1.17 – C3 : le rôle de l'animation dans le design d'interface et la communication",
    content: `<h3>Ce que recouvre la compétence C3</h3>
<p>La compétence C3 du CCP1, « Réaliser une animation pour différents supports de diffusion » (6 heures), demande de <strong>donner du mouvement</strong> à une interface, un logo, une bannière ou une courte vidéo, puis de le <strong>livrer dans le bon format</strong> pour chaque canal. Le jury attend un professionnel capable de justifier pourquoi, combien de temps et comment une chose bouge, et ce que cela coûte en poids, en accessibilité et en droits.</p>
<p>Dans le fil rouge, Inès (Atelier Pixelune) doit livrer pour la Fromagerie Belcourt un logo animé pour l'application, des micro-interactions dans le tunnel d'achat, une story Instagram d'ouverture de la boutique en ligne et une bannière animée pour la newsletter.</p>
<h3>Les quatre grandes familles d'animation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Famille</th><th>Définition</th><th>Exemple Fromagerie Belcourt</th></tr>
<tr><td>Motion design</td><td>Graphisme en mouvement : formes, typographies, logos et illustrations animés pour raconter ou signer une marque</td><td>Le logo (une meule stylisée) qui se dessine puis se remplit à l'ouverture de l'application</td></tr>
<tr><td>Micro-interactions</td><td>Petites animations fonctionnelles déclenchées par une action de l'utilisateur ; elles informent, confirment ou guident</td><td>Le bouton « Ajouter au panier » qui se transforme en coche, le compteur du panier qui rebondit légèrement</td></tr>
<tr><td>Vidéo pour les réseaux sociaux</td><td>Contenus courts, souvent verticaux, avec texte, sous-titres et musique</td><td>Story de 15 s pour l'ouverture de la boutique en ligne</td></tr>
<tr><td>Bannières animées</td><td>Formats courts, souvent en boucle, dans une page ou un e-mail</td><td>Bannière « Plateau de fêtes » de la newsletter</td></tr>
</table>
<h3>Pourquoi animer : les fonctions de l'animation</h3>
<p>Une animation ne se justifie jamais par le seul « effet waouh ». Elle remplit au moins l'une de ces fonctions :</p>
<ul>
<li><strong>Donner un retour</strong> : l'utilisateur sait que son action a été prise en compte ; sans retour, il appuie deux fois sur « Commander ».</li>
<li><strong>Expliquer une relation spatiale</strong> : un panneau qui glisse depuis la droite indique d'où il vient et où il repartira.</li>
<li><strong>Orienter l'attention</strong> vers une information nouvelle, comme le badge du panier.</li>
<li><strong>Faire patienter</strong> : indicateur de chargement ou squelette d'écran (skeleton).</li>
<li><strong>Exprimer la marque</strong> : une fromagerie artisanale n'a pas le rythme d'une banque en ligne.</li>
<li><strong>Raconter</strong> : en vidéo, porter un message en quelques secondes.</li>
</ul>
<h3>Les supports de diffusion et leurs contraintes</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Support</th><th>Format de livraison privilégié</th><th>Contraintes principales</th></tr>
<tr><td>Site web</td><td>CSS, SVG animé, Lottie, vidéo MP4 ou WebM courte</td><td>Poids, performance de rendu, préférence de mouvement réduit, contrôle par l'utilisateur</td></tr>
<tr><td>Application mobile</td><td>Lottie (JSON ou dotLottie), animations natives</td><td>Fluidité à 60 images par seconde, batterie, cohérence avec les conventions iOS et Android</td></tr>
<tr><td>Réseaux sociaux</td><td>Vidéo MP4 H.264 + AAC, ratio 9:16, 1:1 ou 4:5</td><td>Lecture souvent sans le son, zones de sécurité de l'interface de la plateforme, durée maximale</td></tr>
<tr><td>E-mailing</td><td>GIF animé (avec première image explicite)</td><td>Pas de vidéo ni de CSS animé fiable dans la plupart des clients de messagerie ; certains n'affichent que la première image</td></tr>
</table>
<p>L'animation n'est pas une couche ajoutée à la fin : elle se pense dès le prototype (états d'un bouton, passage de la liste à la fiche produit) et se documente dans le système de design sous forme de <strong>jetons de mouvement</strong> (motion tokens), quelques durées et courbes nommées présentées en section 1.18.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>C3 couvre quatre familles : motion design, micro-interactions, vidéo pour les réseaux sociaux, bannières animées.</li>
<li>Une animation se justifie par une fonction : retour, relation spatiale, attention, attente, identité ou récit.</li>
<li>Chaque support impose son format : CSS ou Lottie pour le web et l'application, MP4 pour les réseaux sociaux, GIF pour l'e-mail.</li>
<li>Le mouvement se conçoit dès le prototype et se documente en jetons de mouvement dans le système de design.</li>
</ul></div>`,
  },
  {
    title: "1.18 – Les 12 principes de l'animation, les courbes d'accélération et les durées",
    content: `<h3>Les 12 principes, de Disney à l'interface</h3>
<p>Les douze principes de l'animation ont été formalisés par Frank Thomas et Ollie Johnston, animateurs des studios Disney, dans <em>The Illusion of Life</em> (1981). Ils restent la base du vocabulaire du motion design, mais se dosent finement en interface.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Principe</th><th>Application en interface</th><th>Exemple Belcourt</th></tr>
<tr><td>1. Compression et étirement (squash and stretch)</td><td>Très léger écrasement d'un bouton pressé (échelle 0,96) pour simuler la matière</td><td>Le bouton « Commander » s'enfonce légèrement au toucher</td></tr>
<tr><td>2. Anticipation</td><td>Un élément recule d'un ou deux pixels avant de partir ; prépare l'œil</td><td>L'icône du panier se contracte avant de recevoir le produit</td></tr>
<tr><td>3. Mise en scène (staging)</td><td>Hiérarchiser : une seule animation principale à la fois, le reste reste calme</td><td>À l'ouverture, seul le logo bouge ; le fond reste fixe</td></tr>
<tr><td>4. Toute l'action d'un coup ou pose à pose</td><td>Travail par images clés dans After Effects ou dans les keyframes CSS</td><td>Trois poses clés pour le logo : trait, remplissage, nom</td></tr>
<tr><td>5. Continuité et chevauchement</td><td>Décalage (stagger) de 30 à 60 ms entre éléments d'une liste</td><td>Les cartes de fromages apparaissent l'une après l'autre</td></tr>
<tr><td>6. Ralentissement en début et en fin (slow in, slow out)</td><td>Les courbes d'accélération (easing) : jamais de mouvement linéaire pour un déplacement</td><td>Toutes les transitions utilisent les courbes du système de design</td></tr>
<tr><td>7. Trajectoires en arc</td><td>Déplacements courbes pour un objet qui « vole » d'un point à un autre</td><td>La miniature du fromage rejoint le panier en arc de cercle</td></tr>
<tr><td>8. Action secondaire</td><td>Petit détail d'accompagnement, sans détourner l'attention</td><td>Le compteur du panier change de chiffre pendant que l'icône rebondit</td></tr>
<tr><td>9. Rythme (timing)</td><td>Durées adaptées à la distance parcourue et à la taille de l'élément</td><td>Micro-interaction en 150 ms, ouverture de panneau en 300 ms</td></tr>
<tr><td>10. Exagération</td><td>À doser très faiblement ; réservé aux moments de célébration</td><td>Confirmation de commande avec un léger rebond de la coche</td></tr>
<tr><td>11. Dessin solide</td><td>Cohérence des ombres et de l'élévation</td><td>Au survol, seule l'élévation des cartes change</td></tr>
<tr><td>12. Charme (appeal)</td><td>Personnalité de la marque dans le mouvement : doux, précis, jamais agressif</td><td>Mouvements ronds et chaleureux, à l'image d'un commerce de quartier</td></tr>
</table>
<h3>Les courbes d'accélération (easing)</h3>
<p>Dans le monde réel, rien ne démarre ni ne s'arrête instantanément. Une animation linéaire (vitesse constante) paraît mécanique. Les courbes d'accélération décrivent comment la valeur animée évolue dans le temps. En CSS, elles s'écrivent avec des mots-clés ou avec la fonction <code>cubic-bezier(x1, y1, x2, y2)</code>, qui définit une courbe de Bézier par deux points de contrôle.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Courbe</th><th>Comportement</th><th>Usage recommandé</th></tr>
<tr><td>ease-out (décélération)</td><td>Démarre vite, finit lentement</td><td>Éléments qui <strong>entrent</strong> à l'écran ; la courbe la plus utilisée en interface</td></tr>
<tr><td>ease-in (accélération)</td><td>Démarre lentement, finit vite</td><td>Éléments qui <strong>sortent</strong> définitivement de l'écran : ils prennent de l'élan et disparaissent</td></tr>
<tr><td>ease-in-out</td><td>Lent, rapide, lent</td><td>Éléments qui <strong>se déplacent</strong> d'un point à un autre en restant visibles</td></tr>
<tr><td>linear</td><td>Vitesse constante</td><td>Rotations continues (indicateur de chargement), changements de couleur ou d'opacité très courts</td></tr>
<tr><td>Ressort (spring) ou rebond</td><td>Dépasse légèrement la cible puis revient</td><td>Moments de célébration, interfaces gestuelles ; à doser avec parcimonie</td></tr>
</table>
<p>Inès fixe trois courbes nommées dans le système de design de la Fromagerie Belcourt :</p>
<pre><code>:root {
  --ease-entree: cubic-bezier(0.2, 0, 0, 1);      /* décélération marquée */
  --ease-sortie: cubic-bezier(0.4, 0, 1, 1);      /* accélération */
  --ease-deplacement: cubic-bezier(0.4, 0, 0.2, 1); /* lent, rapide, lent */
  --duree-rapide: 150ms;
  --duree-standard: 250ms;
  --duree-lente: 400ms;
}</code></pre>
<p>Dans After Effects, on parle de lissage de vitesse (Easy Ease, touche F9) affiné dans l'éditeur de graphiques ; Figma propose les mêmes courbes et des ressorts dans ses transitions de prototype.</p>
<h3>Les durées recommandées</h3>
<p>La durée dépend de la distance parcourue, de la taille de l'élément et de l'appareil. Les valeurs ci-dessous sont des ordres de grandeur couramment admis dans les systèmes de design publics (Material Design de Google, Human Interface Guidelines d'Apple) et par les praticiens :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Type d'animation</th><th>Durée indicative</th></tr>
<tr><td>Retour immédiat (survol, pression, case cochée)</td><td>100 à 150 ms</td></tr>
<tr><td>Petite transition (menu déroulant, info-bulle, bascule)</td><td>150 à 250 ms</td></tr>
<tr><td>Transition moyenne (panneau latéral, fenêtre modale, changement d'écran mobile)</td><td>250 à 400 ms</td></tr>
<tr><td>Grande transition (plein écran sur tablette ou ordinateur)</td><td>400 à 500 ms</td></tr>
<tr><td>Animation de marque (logo d'ouverture)</td><td>1 à 3 s</td></tr>
<tr><td>Sortie d'un élément</td><td>Environ 20 à 30 % plus courte que l'entrée</td></tr>
</table>
<p>Exemple, la micro-interaction « Ajouter au panier » : le bouton s'enfonce (0–100 ms), une coche se dessine (100–250 ms), le compteur passe de 2 à 3 avec un léger rebond (250–400 ms), puis le bouton revient à l'état initial après 1,5 s. L'utilisateur n'est jamais bloqué pendant l'animation.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Les 12 principes (Thomas et Johnston, 1981) se dosent finement en interface : mise en scène, rythme et ralentissements sont les plus utiles.</li>
<li>Entrée en ease-out, sortie en ease-in, déplacement en ease-in-out ; le linéaire est réservé aux rotations et aux fondus très courts.</li>
<li>Repères de durée : 100–150 ms pour un retour, 150–250 ms pour une petite transition, 250–400 ms pour un panneau, rarement plus de 500 ms.</li>
<li>Durées et courbes se nomment en jetons pour rester cohérentes dans tout le produit.</li>
</ul></div>`,
  },
  {
    title: "1.19 – Préparer une animation : brief, storyboard et animatique",
    content: `<h3>Partir d'un brief d'animation</h3>
<p>Avant d'ouvrir After Effects ou Premiere, le designer rédige ou reçoit un <strong>brief d'animation</strong>. Il évite les allers-retours coûteux, car une animation est longue à modifier une fois produite. Un brief complet répond aux questions suivantes :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Réponse pour la story d'ouverture de la boutique Belcourt</th></tr>
<tr><td>Objectif</td><td>Annoncer l'ouverture de la boutique en ligne et générer des visites sur le site</td></tr>
<tr><td>Cible</td><td>Clients de la boutique de Juvisy-sur-Orge et habitants des communes voisines</td></tr>
<tr><td>Message unique</td><td>« Nos fromages affinés, maintenant livrés chez vous »</td></tr>
<tr><td>Appel à l'action</td><td>Lien vers la boutique (autocollant lien de la story)</td></tr>
<tr><td>Support et format</td><td>Story Instagram, 9:16, 1080 × 1920 px</td></tr>
<tr><td>Durée</td><td>15 secondes</td></tr>
<tr><td>Éléments fournis</td><td>Logo vectoriel, charte, photos produits, vidéo de la cave tournée au téléphone</td></tr>
<tr><td>Son</td><td>Musique d'ambiance sous licence, pas de voix ; le message doit être compris sans le son</td></tr>
<tr><td>Livraison</td><td>MP4 H.264, storyboard validé sous 48 heures, livraison à J+5</td></tr>
</table>
<h3>Le storyboard</h3>
<p>Le storyboard est une suite de vignettes qui décrit, plan par plan, ce que l'on verra et entendra : numéro et minutage du plan, visuel (cadrage, éléments, position du texte), mouvement, texte à l'écran, son et transition vers le plan suivant. Des formes simples et des flèches suffisent ; on le réalise sur papier, dans Figma (un cadre par plan) ou dans un tableur. Storyboard simplifié de la story Belcourt :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Plan</th><th>Minutage</th><th>Visuel et mouvement</th><th>Texte à l'écran</th><th>Transition</th></tr>
<tr><td>1</td><td>0,0–3,0 s</td><td>Vidéo de la cave d'affinage, léger zoom avant lent (effet Ken Burns, 100 % à 108 %)</td><td>« Chez Belcourt, on affine depuis 1998 » (texte fictif à valider avec le client)</td><td>Fondu enchaîné 10 images</td></tr>
<tr><td>2</td><td>3,0–7,0 s</td><td>Trois photos de fromages qui glissent de droite à gauche, décalées de 0,3 s</td><td>« Comté 24 mois, chèvre frais, brie de Meaux »</td><td>Glissement</td></tr>
<tr><td>3</td><td>7,0–11,0 s</td><td>Maquette de l'application sur un téléphone, le doigt ajoute un fromage au panier</td><td>« Commandez en 3 clics »</td><td>Masque circulaire</td></tr>
<tr><td>4</td><td>11,0–15,0 s</td><td>Logo animé (version courte) sur fond crème, puis appel à l'action</td><td>« Boutique en ligne ouverte – Lien ci-dessous »</td><td>Fin, dernière image tenue 1 s</td></tr>
</table>
<p>Remarque sur le fil rouge : la date « depuis 1998 » est un exemple pédagogique fictif ; dans un vrai projet, toute affirmation commerciale (ancienneté, origine, label, prix) doit être fournie et validée par le client.</p>
<h3>L'animatique</h3>
<p>L'animatique (animatic) monte les vignettes sur une ligne de temps, avec leur durée réelle, des mouvements sommaires et la musique provisoire. Ce brouillon animé, réalisé vite dans Premiere Rush ou After Effects, vérifie la durée totale (15 s, pas 18), le temps de lecture des textes, le rythme, la compréhension sans le son, et permet au client de valider la narration <strong>avant</strong> la production.</p>
<h3>La règle du temps de lecture</h3>
<p>Un texte incrusté doit rester à l'écran assez longtemps pour être lu deux fois par un lecteur moyen. Une règle pratique consiste à compter environ <strong>0,3 seconde par mot, avec un minimum de 1,5 à 2 secondes</strong> par carton de texte. Le carton « Comté 24 mois, chèvre frais, brie de Meaux » compte sept mots : il lui faut environ 2,1 secondes, d'où les 4 secondes du plan 2, qui laissent aussi le temps de voir les photos.</p>
<p>Inès fait valider par écrit le storyboard puis l'animatique et consigne les retours dans un tableau daté (version, demande, décision) : cette traçabilité protège le studio et sert de preuve de méthode dans le Dossier Professionnel.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le brief fixe objectif, cible, message unique, format, durée, son, contraintes et délais.</li>
<li>Le storyboard décrit chaque plan : minutage, visuel, mouvement, texte, son, transition.</li>
<li>L'animatique est un brouillon minuté qui valide rythme, durée et lisibilité avant la production.</li>
<li>Repère de lecture : environ 0,3 s par mot, au moins 1,5 à 2 s par carton ; le message doit passer sans le son.</li>
</ul></div>`,
  },
  {
    title: "1.20 – L'animation vectorielle : After Effects, Animate, Lottie et formats d'export",
    content: `<h3>Pourquoi le vectoriel</h3>
<p>Un logo, une icône ou une illustration en aplats se prête naturellement à l'animation vectorielle : les formes restent nettes à toutes les tailles, les fichiers sont légers et l'on peut modifier couleurs et textes sans tout refaire. L'animation vectorielle se prépare dans Illustrator (ou Affinity Designer, Inkscape), s'anime dans After Effects ou Animate, puis s'exporte selon le support.</p>
<h3>Préparer le fichier source dans Illustrator</h3>
<p>Avant d'importer le logo Belcourt dans After Effects, Inès place chaque élément à animer sur un <strong>calque distinct et nommé</strong> (« meule-contour », « meule-remplissage », « part », « texte-belcourt »), vectorise les textes ou vérifie la licence de la police, supprime points inutiles et groupes vides, fixe le plan de travail aux dimensions finales (512 × 512 px) et définit les couleurs en RVB.</p>
<h3>Animer dans After Effects</h3>
<p>Après import du fichier Illustrator en tant que composition (calques conservés), on convertit en général les calques en <strong>calques de forme</strong> (clic droit, Créer, Créer des formes à partir d'un calque vectoriel). Cela donne accès aux opérateurs utiles :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Outil</th><th>Effet obtenu</th><th>Usage pour le logo Belcourt</th></tr>
<tr><td>Transformations (position, échelle, rotation, opacité)</td><td>Mouvements de base par images clés</td><td>Apparition du texte « BELCOURT » par fondu et léger glissement vers le haut</td></tr>
<tr><td>Raccourcir les tracés (Trim Paths)</td><td>Le contour se dessine progressivement</td><td>Le contour de la meule se trace en 0,8 s</td></tr>
<tr><td>Masques et caches (track mattes)</td><td>Révéler ou cacher une zone</td><td>Le remplissage jaune monte de bas en haut dans la meule</td></tr>
<tr><td>Parentage (parenting)</td><td>Un calque suit les mouvements d'un autre</td><td>La part de fromage suit la meule puis s'en détache légèrement</td></tr>
<tr><td>Éditeur de graphiques</td><td>Réglage fin des courbes de vitesse</td><td>Arrivée douce de la part, sans à-coup</td></tr>
</table>
<p>Cadence : 30 ou 60 images par seconde pour l'interface, 25 pour la vidéo diffusée en Europe ; on la garde constante dans tout le projet. <strong>Animate</strong> (ex-Flash) reste utile pour l'image par image et les bannières HTML5 Canvas ou GIF.</p>
<h3>Lottie et dotLottie</h3>
<p><strong>Lottie</strong>, format ouvert publié à l'origine par Airbnb, décrit une animation vectorielle en <strong>JSON</strong>, exportée d'After Effects avec l'extension <strong>Bodymovin</strong> et lue sur le web (lottie-web), iOS, Android ou Flutter. <strong>dotLottie</strong> (.lottie) est une archive compressée, plus légère, pouvant regrouper plusieurs animations.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Avantages de Lottie</th><th>Limites à connaître</th></tr>
<tr><td>Léger pour des formes simples (quelques dizaines de Ko)</td><td>Beaucoup d'effets d'After Effects non pris en charge (flous, particules, certains modes de fusion)</td></tr>
<tr><td>Net à toutes les tailles, rendu vectoriel</td><td>Les expressions ne sont que partiellement interprétées selon le lecteur</td></tr>
<tr><td>Pilotable par code (lecture, pause, vitesse, segment)</td><td>Une animation complexe charge le processeur des téléphones modestes</td></tr>
<tr><td>Couleurs et textes modifiables sans tout réexporter</td><td>Les images matricielles intégrées alourdissent fortement le fichier</td></tr>
</table>
<p>Avant de livrer un Lottie, il faut le <strong>tester dans un lecteur réel</strong> (ce qu'affiche After Effects n'est pas toujours ce que rendra le lecteur) et prévoir une alternative statique (la dernière image) pour les utilisateurs qui réduisent les animations. Rive suit le même principe, avec des machines à états interactives.</p>
<h3>Choisir le format d'export : GIF, WebP, MP4 ou vectoriel</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Format</th><th>Points forts</th><th>Points faibles</th><th>Usage conseillé</th></tr>
<tr><td>GIF animé</td><td>Compatibilité quasi universelle, y compris dans les e-mails</td><td>256 couleurs maximum par image, transparence tout ou rien, fichiers très lourds pour la photo et la vidéo</td><td>Bannière d'e-mailing courte, aplats de couleur</td></tr>
<tr><td>WebP animé</td><td>Millions de couleurs, transparence progressive, beaucoup plus léger que le GIF</td><td>Peu ou pas affiché dans de nombreux clients de messagerie</td><td>Petites animations sur le web quand la vidéo n'est pas adaptée</td></tr>
<tr><td>MP4 (H.264) ou WebM (VP9, AV1)</td><td>Très bonne compression de la photo et de la vidéo ; souvent 5 à 10 fois plus léger qu'un GIF équivalent</td><td>Pas de transparence en H.264, pas lu dans les e-mails</td><td>Web et réseaux sociaux, animations photographiques</td></tr>
<tr><td>SVG animé ou CSS</td><td>Ultra-léger, net, accessible, pilotable par code</td><td>Limité aux formes et effets simples</td><td>Icônes, micro-interactions, logo simple</td></tr>
<tr><td>Lottie ou dotLottie</td><td>Vectoriel riche, multiplateforme</td><td>Nécessite un lecteur (bibliothèque JavaScript ou native)</td><td>Logo animé, illustrations animées d'application</td></tr>
</table>
<p>Sur le web, une vidéo sans son et en boucle, avec image d'attente et contrôles, remplace avantageusement un GIF :</p>
<pre><code>&lt;video autoplay muted loop playsinline controls
       poster="plateau-fetes.jpg" width="600" height="300"&gt;
  &lt;source src="plateau-fetes.webm" type="video/webm"&gt;
  &lt;source src="plateau-fetes.mp4" type="video/mp4"&gt;
&lt;/video&gt;</code></pre>
<p>Pour un GIF d'e-mailing, la <strong>première image doit porter seule le message</strong> : certaines versions de bureau d'Outlook n'affichent qu'elle.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Un fichier source propre (calques nommés, tracés nettoyés, dimensions finales) conditionne la qualité de l'animation.</li>
<li>After Effects : calques de forme, Trim Paths, masques, parentage et éditeur de graphiques sont les outils de base du logo animé.</li>
<li>Lottie (JSON) et dotLottie (.lottie) livrent un vectoriel animé léger, mais tous les effets ne sont pas pris en charge : tester dans un lecteur réel.</li>
<li>GIF pour l'e-mail, MP4 ou WebM pour la vidéo sur le web, CSS ou SVG pour les micro-interactions, Lottie pour les animations d'application.</li>
</ul></div>`,
  },
  {
    title: "1.21 – La vidéo : montage, sous-titres, formats, ratios, codecs et débits",
    content: `<h3>Premiere Pro et Premiere Rush</h3>
<p><strong>Premiere Pro</strong> est le logiciel de montage professionnel d'Adobe : multipiste, étalonnage (Lumetri Couleur), mixage audio, sous-titres, recadrage automatique (Reframe) d'une vidéo 16:9 en 9:16 ou 1:1. <strong>Premiere Rush</strong> est une version simplifiée pour le montage rapide et la publication directe sur les réseaux sociaux. Rush suffit pour une story simple ; Premiere Pro s'impose pour décliner plusieurs formats avec un habillage soigné.</p>
<h3>Les étapes d'un montage</h3>
<p><strong>Dérushage</strong> (trier et renommer les prises), <strong>création de la séquence</strong> aux bons paramètres (dimensions, cadence), <strong>bout à bout</strong> dans l'ordre du storyboard, <strong>montage fin</strong> (couper sur le mouvement ou le temps fort de la musique), <strong>habillage</strong> (textes, logo, transitions sobres : la coupe franche reste la plus utilisée), <strong>étalonnage</strong> (balance des blancs, exposition, tons chauds pour la cave), <strong>son</strong> (niveaux homogènes, fondus), <strong>sous-titres</strong>, puis <strong>export</strong> et <strong>vérification sur un vrai téléphone</strong>.</p>
<h3>Les sous-titres</h3>
<p>Beaucoup de vidéos sociales sont regardées sans le son : les sous-titres servent l'accessibilité et la compréhension de tous. On distingue :</p>
<ul>
<li>les <strong>sous-titres incrustés</strong> (« brûlés » dans l'image) : toujours visibles, mais non désactivables et non traduisibles ;</li>
<li>les <strong>sous-titres en fichier séparé</strong> (formats SRT ou WebVTT) : activables par l'utilisateur, modifiables, lisibles par les moteurs de recherche. Sur le web, ils s'ajoutent à la balise vidéo par une piste de type « captions ».</li>
</ul>
<p>La transcription automatique de Premiere Pro doit <strong>toujours être relue</strong> (noms de fromages, ponctuation). Les sous-titres pour personnes sourdes ou malentendantes signalent aussi les sons utiles (« [musique douce] »). Lisibilité : deux lignes au maximum, environ 35 à 42 caractères par ligne, bon contraste, hors des zones d'interface.</p>
<p>Exemple de fichier WebVTT pour une vidéo de présentation de la boutique :</p>
<pre><code>WEBVTT

00:00:00.000 --&gt; 00:00:03.000
Chez Belcourt, chaque fromage
est affiné dans notre cave.

00:00:03.000 --&gt; 00:00:07.000
[musique douce]
Comté 24 mois, chèvre frais, brie de Meaux.</code></pre>
<h3>Les formats et ratios</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Ratio</th><th>Dimensions usuelles</th><th>Usages</th></tr>
<tr><td>16:9 (paysage)</td><td>1920 × 1080 (Full HD), 3840 × 2160 (4K UHD)</td><td>YouTube, site web, écran en boutique horizontal, présentation</td></tr>
<tr><td>9:16 (vertical)</td><td>1080 × 1920</td><td>Stories et Reels Instagram, TikTok, YouTube Shorts, stories Facebook</td></tr>
<tr><td>1:1 (carré)</td><td>1080 × 1080</td><td>Publications dans les fils d'actualité, LinkedIn, Facebook</td></tr>
<tr><td>4:5 (portrait)</td><td>1080 × 1350</td><td>Publications Instagram dans le fil : occupe plus de hauteur que le carré</td></tr>
</table>
<p>Les spécifications des plateformes évoluent : on les vérifie dans leur aide officielle au moment de la production. En vertical, on respecte des <strong>zones de sécurité</strong> : le haut (barre de progression, nom du compte) et le bas (champ de réponse, légende) sont recouverts par l'interface ; on laisse libres environ 250 px en haut et en bas d'une image de 1920 px, et une soixantaine de pixels sur les côtés.</p>
<h3>Codecs, conteneurs et débits</h3>
<p>Le <strong>conteneur</strong> (MP4, MOV, WebM) est l'enveloppe du fichier ; le <strong>codec</strong> est la méthode de compression de l'image et du son à l'intérieur.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Codec</th><th>Caractéristiques</th><th>Usage</th></tr>
<tr><td>H.264 (AVC)</td><td>Compatibilité maximale, compression correcte</td><td>Choix par défaut pour les réseaux sociaux et le web (conteneur MP4)</td></tr>
<tr><td>H.265 (HEVC)</td><td>Environ moitié moins lourd que H.264 à qualité égale</td><td>Appareils Apple, 4K ; prise en charge inégale dans les navigateurs</td></tr>
<tr><td>ProRes</td><td>Peu compressé, qualité maximale, fichiers énormes</td><td>Fichier de travail ou d'archive (master), jamais pour la diffusion</td></tr>
<tr><td>AAC</td><td>Codec audio standard, 48 kHz, 128 à 320 kbit/s en stéréo</td><td>Piste audio des MP4</td></tr>
</table>
<p>Le <strong>débit</strong> (bitrate) fixe qualité et poids : poids en Mo ≈ débit total en Mbit/s × durée en s ÷ 8. Une story de 15 s à 8 Mbit/s (image) + 0,192 Mbit/s (son) pèse environ 15,4 Mo. On encode en débit variable (VBR) ; à titre indicatif, en 1080p H.264, 8 à 12 Mbit/s pour un envoi sur une plateforme (qui recompresse) et 2 à 5 Mbit/s pour une vidéo d'ambiance sur une page web.</p>
<p>Inès conserve un <strong>master</strong> de haute qualité et produit des exports de diffusion par canal, nommés explicitement (belcourt_story-ouverture_9x16_1080x1920_15s_v3.mp4).</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Montage : dérushage, bout à bout, montage fin, habillage, étalonnage, son, sous-titres, export, vérification sur téléphone.</li>
<li>Sous-titres relus et corrigés, deux lignes maximum, lisibles, hors des zones d'interface ; fichier SRT ou WebVTT quand c'est possible.</li>
<li>Ratios : 16:9 (1920 × 1080), 9:16 (1080 × 1920), 1:1 (1080 × 1080), 4:5 (1080 × 1350) ; respecter les zones de sécurité.</li>
<li>H.264 + AAC en MP4 pour la diffusion, master conservé à part ; poids ≈ débit × durée ÷ 8.</li>
</ul></div>`,
  },
  {
    title: "1.22 – Animer en CSS et en SVG : transitions et keyframes",
    content: `<h3>Pourquoi animer en code</h3>
<p>Pour les micro-interactions, le code est souvent le meilleur support : aucune bibliothèque, un poids quasi nul, une netteté parfaite et le respect automatique des préférences de l'utilisateur. Le designer UI doit savoir lire et écrire ces propriétés pour livrer des spécifications précises. Références : MDN Web Docs et les spécifications W3C CSS Transitions et CSS Animations.</p>
<h3>Les transitions CSS</h3>
<p>Une <strong>transition</strong> anime le passage d'un état à un autre (survol, focus, ajout d'une classe) : propriété, durée, courbe, délai.</p>
<pre><code>.bouton-commander {
  background-color: #7a2e1f;
  transform: scale(1);
  transition: background-color 150ms ease-out,
              transform 100ms ease-out;
}
.bouton-commander:hover,
.bouton-commander:focus-visible {
  background-color: #5c2217;
}
.bouton-commander:active {
  transform: scale(0.96); /* compression légère au toucher */
}</code></pre>
<p>On anime seulement les propriétés nécessaires (jamais « all ») et l'indicateur de focus reste toujours visible.</p>
<h3>Les animations par images clés (keyframes)</h3>
<p>Une <strong>animation CSS</strong> joue une séquence d'images clés déclarée avec @keyframes, sans dépendre d'un changement d'état.</p>
<pre><code>@keyframes rebond-panier {
  0%   { transform: scale(1); }
  40%  { transform: scale(1.18); }
  70%  { transform: scale(0.95); }
  100% { transform: scale(1); }
}
.compteur-panier.est-mis-a-jour {
  animation: rebond-panier 350ms cubic-bezier(0.2, 0, 0, 1) 1;
}</code></pre>
<p>Sous-propriétés utiles : animation-iteration-count (nombre ou infinite), animation-direction (alternate), animation-fill-mode (forwards pour garder l'état final) et animation-play-state (paused, pour un bouton de pause).</p>
<h3>Animer en restant fluide</h3>
<p>Pour tenir 60 images par seconde (environ 16 ms par image), on évite d'animer width, height, top, left ou margin, qui recalculent la mise en page, et l'on <strong>anime de préférence transform et opacity</strong>, pris en charge par la carte graphique. will-change reste exceptionnel, car chaque couche consomme de la mémoire.</p>
<h3>Animer un SVG</h3>
<p>Le SVG est un format vectoriel en texte : chaque forme est un élément que l'on peut cibler en CSS. L'effet de « tracé qui se dessine » repose sur deux propriétés du contour : stroke-dasharray (longueur des tirets) et stroke-dashoffset (décalage). En réglant un tiret aussi long que le tracé, puis en faisant passer le décalage de cette longueur à zéro, le trait semble se dessiner.</p>
<pre><code>&lt;svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"&gt;
  &lt;path class="coche" d="M4 12.5 L9.5 18 L20 6"
        fill="none" stroke="#2f6b3a" stroke-width="2.5"
        stroke-linecap="round" stroke-linejoin="round"/&gt;
&lt;/svg&gt;

.coche {
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: dessiner-coche 250ms cubic-bezier(0.2, 0, 0, 1) 100ms forwards;
}
@keyframes dessiner-coche {
  to { stroke-dashoffset: 0; }
}</code></pre>
<p>La longueur d'un tracé s'obtient avec getTotalLength(). Le SVG décoratif porte aria-hidden="true" ; l'information « Produit ajouté au panier » est annoncée par un texte dans une zone de statut (role="status").</p>
<h3>Déclencher une animation en JavaScript</h3>
<p>Pour rejouer le rebond à chaque ajout, l'API Web Animations du W3C anime l'élément directement :</p>
<pre><code>const compteur = document.querySelector('.compteur-panier');
const mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function signalerAjout(nombre) {
  compteur.textContent = String(nombre);
  if (mouvementReduit) return; // l'information passe sans animation
  compteur.animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }],
    { duration: 300, easing: 'cubic-bezier(0.2, 0, 0, 1)' }
  );
}</code></pre>
<p>Le texte du compteur change dans tous les cas : l'animation accompagne l'information, elle ne la porte jamais seule.</p>
<h3>Les animations liées au défilement et les transitions de vue</h3>
<p>Les animations pilotées par le défilement (animation-timeline avec scroll() ou view()) et l'API View Transitions ont une prise en charge variable selon les navigateurs : on les emploie en <strong>amélioration progressive</strong>, la page restant utilisable sans elles, après vérification de la compatibilité sur MDN.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Transition = passage d'un état à un autre (propriété, durée, courbe, délai) ; keyframes = séquence d'images clés autonome.</li>
<li>Animer transform et opacity, éviter width, top, left et la valeur all ; will-change avec parcimonie.</li>
<li>SVG : stroke-dasharray et stroke-dashoffset pour dessiner un tracé ; SVG décoratif masqué, information transmise par le texte.</li>
<li>Les fonctions récentes (défilement, View Transitions) s'emploient en amélioration progressive.</li>
</ul></div>`,
  },
  {
    title: "1.23 – Accessibilité, éco-conception et droits sur les médias",
    content: `<h3>Le mouvement peut rendre malade</h3>
<p>Pour certains utilisateurs, le mouvement est un obstacle : vertiges et nausées chez les personnes ayant des troubles vestibulaires (parallaxe, zooms), gêne pour les personnes ayant un trouble de l'attention, risque de crise pour les personnes épileptiques photosensibles, information perdue pour les personnes aveugles si elle passe par l'animation seule. L'accessibilité est une obligation : loi du 11 février 2005 et RGAA 4.1, et depuis le 28 juin 2025 l'<strong>European Accessibility Act</strong> (directive (UE) 2019/882), transposé en droit français, qui couvre notamment le commerce électronique, avec une exemption pour les microentreprises de services (moins de 10 salariés et 2 millions d'euros de chiffre d'affaires ou de bilan) à vérifier au cas par cas. Inès applique de toute façon les bonnes pratiques.</p>
<h3>Les critères WCAG 2.2 à connaître</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère WCAG 2.2</th><th>Niveau</th><th>Exigence</th><th>Application</th></tr>
<tr><td>2.2.2 Mettre en pause, arrêter, masquer</td><td>A</td><td>Un contenu en mouvement, clignotant ou défilant qui démarre automatiquement, dure plus de 5 s et côtoie d'autres contenus doit pouvoir être mis en pause, arrêté ou masqué</td><td>Carrousel et bannière vidéo en boucle : bouton « Pause » accessible au clavier</td></tr>
<tr><td>2.3.1 Pas plus de trois flashs ou sous le seuil critique</td><td>A</td><td>Aucun contenu ne flashe plus de trois fois par seconde, sauf si le flash reste sous les seuils généraux et de flash rouge</td><td>Pas d'effet stroboscopique dans la story, même pour « dynamiser »</td></tr>
<tr><td>2.3.2 Trois flashs</td><td>AAA</td><td>Aucun contenu ne flashe plus de trois fois par seconde, sans exception de seuil</td><td>Règle simple à adopter pour tous les projets</td></tr>
<tr><td>2.3.3 Animation résultant d'une interaction</td><td>AAA</td><td>Les animations de mouvement déclenchées par une interaction peuvent être désactivées, sauf si elles sont essentielles</td><td>Respect de prefers-reduced-motion pour les effets de parallaxe et de transition</td></tr>
<tr><td>1.2.2 Sous-titres (pré-enregistrés)</td><td>A</td><td>Les contenus audio des médias synchronisés sont sous-titrés</td><td>Toute vidéo avec voix ou son porteur de sens est sous-titrée</td></tr>
<tr><td>1.4.2 Contrôle du son</td><td>A</td><td>Un son qui démarre automatiquement plus de 3 secondes peut être arrêté ou son volume réglé indépendamment</td><td>Les vidéos du site démarrent sans le son</td></tr>
</table>
<p>Dans le RGAA 4.1, on retrouve ces exigences dans la thématique 4 (multimédia) et dans les critères 13.7 (flashs) et 13.8 (contenu en mouvement contrôlable).</p>
<h3>Respecter prefers-reduced-motion</h3>
<p>Les systèmes d'exploitation proposent un réglage « Réduire les animations » (macOS et iOS), « Supprimer les animations » (Android) ou « Afficher les animations dans Windows » désactivé. Les navigateurs exposent ce choix par la requête média <strong>prefers-reduced-motion</strong>. Réduire ne veut pas dire tout supprimer : on remplace les déplacements, zooms et parallaxes par des fondus courts ou un changement d'état instantané, et l'on conserve les retours d'information.</p>
<pre><code>@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .logo-ouverture { display: none; }        /* version animée masquée */
  .logo-statique  { display: block; }       /* dernière image affichée */
}</code></pre>
<p>Cette réinitialisation globale est un filet de sécurité ; le plus soigné est de n'ajouter le mouvement que sous « prefers-reduced-motion: no-preference ». Pour Lottie, on lit la préférence en JavaScript et on affiche la dernière image.</p>
<h3>Éco-concevoir les animations</h3>
<p>Le <strong>Référentiel général d'écoconception de services numériques (RGESN)</strong>, publié par l'Arcep et l'Arcom avec l'ADEME, la DINUM et la CNIL (version 2024), invite notamment à limiter la lecture automatique des vidéos et à réduire le poids des médias. Bonnes pratiques :</p>
<ul>
<li>vérifier d'abord que l'animation est utile ; une image fixe suffit souvent ;</li>
<li>pas de lecture automatique des vidéos lourdes : image d'attente et preload="none" ;</li>
<li>CSS, SVG ou Lottie léger plutôt qu'une vidéo pour un logo ; MP4 ou WebM plutôt qu'un GIF lourd ;</li>
<li>adapter la définition au cadre d'affichage et raccourcir les boucles ;</li>
<li>éviter les animations infinies, qui sollicitent processeur et batterie ;</li>
<li>mesurer le poids avant et après (onglet Réseau des outils de développement).</li>
</ul>
<h3>Les droits sur les musiques, les polices et les images</h3>
<p>Le Code de la propriété intellectuelle protège toute œuvre originale dès sa création : l'utiliser sans autorisation expose à une action en contrefaçon, et les plateformes peuvent couper le son ou supprimer la publication.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Ce qu'il faut vérifier</th><th>Solutions</th></tr>
<tr><td>Musique</td><td>Droits d'auteur (souvent gérés par la Sacem) et droits voisins. « Libre de droits » signifie « licence payée une fois », pas « gratuite pour tout usage ».</td><td>Banque sous licence commerciale (par exemple Adobe Stock), Creative Commons compatible (attention aux clauses NC et ND), composition sur commande avec cession écrite. Les bibliothèques intégrées aux réseaux sociaux sont limitées à leur plateforme et souvent restreintes pour les comptes professionnels.</td></tr>
<tr><td>Polices</td><td>La licence distingue souvent bureau, web, application et vidéo : une police achetée pour l'impression n'est pas forcément autorisée en vidéo</td><td>Lire la licence (EULA) ; la SIL Open Font License (la plupart des Google Fonts) autorise l'usage commercial et l'incorporation</td></tr>
<tr><td>Images et vidéos</td><td>Droit d'auteur du photographe, droit à l'image des personnes filmées</td><td>Garantie écrite du client, banques sous licence, autorisation écrite des personnes filmées</td></tr>
</table>
<p>Inès tient un <strong>registre des droits</strong> (élément, source, licence, usages, durée, preuve), remis au client avec les fichiers.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>WCAG 2.2 : 2.2.2 (pause au-delà de 5 s), 2.3.1 et 2.3.2 (pas plus de trois flashs par seconde), 2.3.3 (animations d'interaction désactivables) ; sous-titres (1.2.2) et contrôle du son (1.4.2).</li>
<li>prefers-reduced-motion : remplacer les mouvements par des fondus ou des états fixes, sans perdre l'information.</li>
<li>Éco-conception (RGESN) : animation utile, légère, courte, sans lecture automatique des vidéos lourdes.</li>
<li>Musique, polices, images : vérifier chaque licence et tenir un registre des droits.</li>
</ul></div>`,
  },
  {
    title: "1.24 – Exercice pratique corrigé : logo animé et story Instagram de la Fromagerie Belcourt",
    content: `<h3>Énoncé</h3>
<p>La Fromagerie Belcourt (client fictif) ouvre sa boutique en ligne. Vous disposez du logo vectoriel (meule stylisée avec une part détachée, « BELCOURT », « Fromagerie – Juvisy-sur-Orge »), de la charte (rouge brique #7a2e1f, crème #f6efe2, jaune #e8b04a, vert #2f6b3a ; police sous SIL Open Font License), de photos et d'une vidéo verticale de la cave.</p>
<p><strong>Livrable A</strong> : logo animé pour l'ouverture de l'application et l'en-tête du site. <strong>Livrable B</strong> : story Instagram annonçant l'ouverture de la boutique en ligne.</p>
<p>Travail demandé :</p>
<ol>
<li>Décrire l'animation du logo : étapes, minutage, courbes d'accélération et principes d'animation utilisés. (4 points)</li>
<li>Choisir et justifier les formats de livraison du logo pour l'application, le site et la signature de la story. (3 points)</li>
<li>Établir le storyboard de la story : plans, minutage, textes, transitions. (4 points)</li>
<li>Donner les spécifications d'export de la story : dimensions, ratio, cadence, codec, débit, poids estimé, zones de sécurité. (3 points)</li>
<li>Lister les mesures d'accessibilité prises pour les deux livrables. (3 points)</li>
<li>Indiquer les mesures d'éco-conception et la gestion des droits. (3 points)</li>
</ol>
<h3>Corrigé</h3>
<h4>1. Animation du logo (4 points)</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Minutage</th><th>Mouvement</th><th>Courbe et principe</th></tr>
<tr><td>1</td><td>0–600 ms</td><td>Le contour de la meule se dessine (Trim Paths de 0 à 100 %)</td><td>ease-in-out ; pose à pose</td></tr>
<tr><td>2</td><td>400–900 ms</td><td>Le remplissage jaune monte de bas en haut par masque (chevauchement de 200 ms avec l'étape 1)</td><td>ease-out ; continuité et chevauchement</td></tr>
<tr><td>3</td><td>900–1 300 ms</td><td>La part recule de 2 px puis se détache de 8 px en arc et pivote de 6°</td><td>anticipation, trajectoire en arc, léger dépassement (ressort doux)</td></tr>
<tr><td>4</td><td>1 100–1 600 ms</td><td>« BELCOURT » apparaît en fondu et monte de 12 px ; la mention suit 100 ms plus tard</td><td>ease-out ; décalage (stagger), action secondaire</td></tr>
<tr><td>5</td><td>1 600–2 000 ms</td><td>Pose finale tenue ; dans l'application, transition vers l'accueil en fondu de 250 ms</td><td>mise en scène : un seul élément actif à la fois</td></tr>
</table>
<p>Durée totale : 2 s, jouée au premier lancement de la journée seulement, sans jamais retarder le chargement réel. Une version courte de 1 s (étapes 2 et 4) signe la fin de la story.</p>
<p>Barème : étapes cohérentes et minutées (1,5 pt) ; courbes adaptées entrée/déplacement (1 pt) ; au moins trois principes correctement nommés et appliqués (1 pt) ; durée totale justifiée et non bloquante (0,5 pt).</p>
<h4>2. Formats de livraison du logo (3 points)</h4>
<ul>
<li><strong>Application</strong> : dotLottie exporté avec Bodymovin, sans effet non pris en charge, testé sur iOS et Android, moins de 50 Ko ; dernière image en SVG pour le mode réduit.</li>
<li><strong>Site</strong> : SVG inline animé en CSS (stroke-dashoffset, opacity, transform), quelques kilo-octets, sans bibliothèque.</li>
<li><strong>Story</strong> : version courte rendue en ProRes avec couche alpha, incrustée au montage puis compressée en H.264.</li>
</ul>
<p>Barème : un format adapté par support (3 × 0,75 pt) ; justification (poids, netteté, compatibilité) et version statique prévue (0,75 pt).</p>
<h4>3. Storyboard de la story (4 points)</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Plan</th><th>Minutage</th><th>Image et mouvement</th><th>Texte à l'écran</th><th>Transition</th></tr>
<tr><td>1</td><td>0–3 s</td><td>Cave d'affinage, zoom lent de 100 à 108 %, étalonnage chaud</td><td>« Affinés dans notre cave »</td><td>Fondu enchaîné 0,4 s</td></tr>
<tr><td>2</td><td>3–7 s</td><td>Trois fromages glissent l'un après l'autre (décalage 0,3 s, ease-out)</td><td>« Comté 24 mois · Chèvre frais · Brie de Meaux »</td><td>Glissement vers la gauche</td></tr>
<tr><td>3</td><td>7–11 s</td><td>Maquette de l'application : ajout au panier, coche et rebond du compteur</td><td>« Commandez en 3 clics »</td><td>Masque circulaire depuis le bouton</td></tr>
<tr><td>4</td><td>11–15 s</td><td>Signature : logo animé court sur fond crème, puis appel à l'action, dernière seconde tenue fixe</td><td>« La boutique en ligne est ouverte » + autocollant lien</td><td>Fin</td></tr>
</table>
<p>Chaque carton respecte le temps de lecture et le message passe sans le son.</p>
<p>Barème : quatre plans cohérents avec le message unique (1,5 pt) ; minutage total exact de 15 s (1 pt) ; textes courts et lisibles avec temps de lecture respecté (1 pt) ; transitions sobres et justifiées (0,5 pt).</p>
<h4>4. Spécifications d'export (3 points)</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Paramètre</th><th>Valeur</th></tr>
<tr><td>Ratio et dimensions</td><td>9:16, 1080 × 1920 px, pixels carrés</td></tr>
<tr><td>Cadence</td><td>30 images par seconde (identique du tournage à l'export) ; 25 acceptable si les rushes sont en 25</td></tr>
<tr><td>Conteneur et codecs</td><td>MP4, vidéo H.264, audio AAC 48 kHz stéréo 192 kbit/s</td></tr>
<tr><td>Débit</td><td>VBR deux passes, cible 8 Mbit/s</td></tr>
<tr><td>Poids estimé</td><td>(8 + 0,192) × 15 ÷ 8 ≈ 15,4 Mo</td></tr>
<tr><td>Zones de sécurité</td><td>Textes et logo dans la zone centrale ; environ 250 px libres en haut et en bas, environ 60 px sur les côtés</td></tr>
<tr><td>Nommage</td><td>belcourt_story-ouverture_9x16_1080x1920_15s_v1.mp4 ; master ProRes archivé</td></tr>
</table>
<p>Barème : dimensions et ratio (0,75 pt) ; codec et conteneur (0,75 pt) ; débit et calcul du poids (0,75 pt) ; zones de sécurité (0,75 pt).</p>
<h4>5. Accessibilité (3 points)</h4>
<ul>
<li>Moins de trois flashs par seconde (WCAG 2.3.1 et 2.3.2, RGAA 13.7).</li>
<li>Logo : prefers-reduced-motion respecté (pose finale directe), moins de 5 s sans répétition (WCAG 2.2.2), nom de la marque exposé en texte accessible.</li>
<li>Story : textes à fort contraste (crème sur rouge brique), deux lignes au maximum, message compréhensible sans le son, sons utiles sous-titrés (WCAG 1.2.2).</li>
<li>Vidéo réutilisée sur le site : sans le son, bouton pause, sous-titres WebVTT (WCAG 1.4.2).</li>
</ul>
<p>Barème : flashs (0,75 pt) ; mouvement réduit et durée (0,75 pt) ; lisibilité et contraste des textes (0,75 pt) ; sous-titres ou compréhension sans le son (0,75 pt).</p>
<h4>6. Éco-conception et droits (3 points)</h4>
<ul>
<li>Éco-conception (RGESN) : logo en SVG/CSS ou Lottie léger, joué une fois ; pas de vidéo en lecture automatique sur l'accueil, image d'attente et preload="none" ; poids mesurés et notés.</li>
<li>Droits : musique sous licence commerciale couvrant les réseaux sociaux ; police sous SIL Open Font License vérifiée ; photos fournies avec garantie écrite du client ; autorisation écrite du fromager filmé ; registre des droits remis au client.</li>
</ul>
<p>Barème : au moins trois mesures d'éco-conception pertinentes (1,5 pt) ; droits musique, police et images traités avec preuve (1,5 pt).</p>
<p>Total : 20 points (seuil de réussite conseillé : 12/20). Erreurs fréquentes : logo animé de 5 s rejoué à chaque ouverture, textes sous le champ de réponse, export 16:9 recadré par la plateforme, musique sans licence, oubli de la version sans mouvement. Réalisés, ces livrables peuvent illustrer la compétence C3 dans le Dossier Professionnel.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Un logo animé réussi est court (environ 2 s), non bloquant, construit sur des principes nommés et décliné en version statique.</li>
<li>Chaque support a son format : Lottie pour l'application, SVG/CSS pour le site, MP4 H.264 9:16 pour la story.</li>
<li>Le storyboard minuté et le calcul du poids rendent la production vérifiable et défendable devant le jury.</li>
<li>Accessibilité, éco-conception et droits font partie intégrante du livrable, pas d'une relecture finale.</li>
</ul></div>`,
  },
];
