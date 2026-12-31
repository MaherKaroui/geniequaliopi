import type { CourseChapter } from "../courseContent";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 3 : sections 3.17 à 3.31 (C9, quiz, cas pratique, auto-évaluation CCP3, préparation de l'examen). */
export const SECTIONS_3_C: CourseChapter["sections"] = [
  {
    title: "3.17 – Mesurer la performance : Core Web Vitals, Lighthouse et PageSpeed Insights",
    content: `<h3>Optimiser en continu</h3>
<p>La compétence C9 prolonge l'intégration (C7) et l'adaptation du CMS (C8) : un site n'est jamais terminé le jour de sa mise en ligne. Contenus, extensions, usages et règles évoluent. Le concepteur designer UI mesure, analyse, propose, met en œuvre puis vérifie l'effet de ses corrections, à partir de <strong>mesures objectives</strong> et non d'impressions.</p>
<p>Fil rouge : la boutique en ligne de la Fromagerie Belcourt, intégrée par Inès chez Atelier Pixelune, est en ligne depuis trois mois. La gérante trouve que « le site rame sur le téléphone ». Inès doit transformer cette impression en diagnostic chiffré.</p>
<h3>Les Core Web Vitals</h3>
<p>Ces trois indicateurs définis par Google mesurent l'expérience vécue. Ils sont évalués au <strong>75e centile</strong> des visites réelles.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Indicateur</th><th>Ce qu'il mesure</th><th>Bon</th><th>Mauvais</th></tr>
<tr><td><strong>LCP</strong> – Largest Contentful Paint</td><td>Affichage du plus grand élément visible (image d'accroche, titre) : vitesse de chargement perçue</td><td>≤ 2,5 s</td><td>&gt; 4 s</td></tr>
<tr><td><strong>INP</strong> – Interaction to Next Paint</td><td>Délai entre une interaction et l'affichage suivant, sur toute la visite : réactivité. Il a remplacé le FID en mars 2024</td><td>≤ 200 ms</td><td>&gt; 500 ms</td></tr>
<tr><td><strong>CLS</strong> – Cumulative Layout Shift</td><td>Décalages inattendus de mise en page : stabilité visuelle</td><td>≤ 0,1</td><td>&gt; 0,25</td></tr>
</table>
<p>Entre les deux seuils, l'indicateur est « à améliorer ». D'autres mesures aident au diagnostic : <strong>TTFB</strong> (temps de réponse du serveur), <strong>FCP</strong> (premier affichage de contenu), <strong>TBT</strong> (temps de blocage du fil principal, mesuré en laboratoire et corrélé à l'INP).</p>
<h3>Laboratoire et terrain</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th></th><th>Laboratoire</th><th>Terrain</th></tr>
<tr><td>Origine</td><td>Test simulé sur un appareil et un réseau définis</td><td>Visites réelles d'utilisateurs de Chrome, rapport CrUX sur 28 jours glissants</td></tr>
<tr><td>Outils</td><td>Lighthouse (Chrome DevTools), WebPageTest, onglet Performance</td><td>PageSpeed Insights (partie haute), Search Console (Signaux Web essentiels)</td></tr>
<tr><td>Intérêt</td><td>Reproductible, détaille les causes, teste une correction avant mise en ligne</td><td>Reflète la réalité, compte pour l'utilisateur et le référencement</td></tr>
</table>
<p><strong>Lighthouse</strong> produit quatre scores sur 100 : Performance, Accessibilité, Bonnes pratiques, SEO, avec des « opportunités » chiffrées. <strong>PageSpeed Insights</strong> affiche les données de terrain (si le trafic suffit) puis un rapport Lighthouse, en mobile et ordinateur. Bonnes pratiques : navigation privée sans extensions, trois à cinq mesures (médiane), pages types (accueil, liste, fiche produit, panier), version <strong>mobile</strong> d'abord, résultats consignés avant et après chaque correction.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Symptôme</th><th>Causes fréquentes</th></tr>
<tr><td>LCP élevé</td><td>Image d'accroche lourde ou chargée en différé, serveur lent, CSS et scripts bloquants, police qui retarde le titre</td></tr>
<tr><td>INP élevé</td><td>JavaScript lourd au clic, tâches longues (plus de 50 ms), scripts tiers (chat, publicité), extensions mal optimisées</td></tr>
<tr><td>CLS élevé</td><td>Images sans dimensions, bandeau inséré au-dessus du contenu, police de remplacement de taille différente</td></tr>
</table>
<p><strong>Exemple.</strong> Fiche « Comté 24 mois », PageSpeed Insights mobile : LCP 4,6 s, INP 280 ms, CLS 0,22, score Performance 41. L'élément LCP est une photo JPEG de 2,1 Mo chargée en lazy loading ; le CLS vient d'un bandeau « Livraison offerte dès 60 € » inséré après chargement ; l'INP est dégradé par un carrousel et un widget de chat.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>LCP ≤ 2,5 s, INP ≤ 200 ms (depuis mars 2024), CLS ≤ 0,1, au 75e centile.</li>
<li>Laboratoire pour diagnostiquer, terrain pour constater ; mobile d'abord, plusieurs mesures, suivi avant et après.</li>
</ul></div>`,
  },
  {
    title: "3.18 – Optimiser les images, les polices et le chargement",
    content: `<h3>Les images</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Action</th><th>Explication</th></tr>
<tr><td>Format</td><td>Photographie en <strong>AVIF</strong> ou <strong>WebP</strong> (JPEG en repli) ; logos et pictogrammes en <strong>SVG</strong></td></tr>
<tr><td>Taille et compression</td><td>Jamais 3 000 pixels pour un affichage de 600 ; qualité 70 à 80 % souvent suffisante, contrôlée à l'œil</td></tr>
<tr><td>Images adaptatives</td><td><strong>srcset</strong> et <strong>sizes</strong>, ou <strong>picture</strong>, pour laisser le navigateur choisir</td></tr>
<tr><td>Espace réservé</td><td><strong>width</strong> et <strong>height</strong> (ou aspect-ratio) contre le CLS</td></tr>
<tr><td>Chargement</td><td><strong>loading="lazy"</strong> sous la ligne de flottaison, jamais pour l'image LCP, qui reçoit <strong>fetchpriority="high"</strong></td></tr>
</table>
<pre><code>&lt;picture&gt;
  &lt;source type="image/avif" srcset="comte-480.avif 480w, comte-800.avif 800w"
    sizes="(max-width: 768px) 100vw, 50vw"&gt;
  &lt;img src="comte-800.jpg" width="800" height="600"
    alt="Meule de comté 24 mois entamée, pâte jaune paille"
    fetchpriority="high" decoding="async"&gt;
&lt;/picture&gt;</code></pre>
<p>La performance ne sacrifie jamais l'accessibilité : alternative pertinente, alt vide pour une image décorative.</p>
<h3>Les polices</h3>
<ul>
<li>Peu de familles et de graisses ; une <strong>police variable</strong> remplace plusieurs fichiers.</li>
<li>Format <strong>WOFF2</strong>, sous-ensemble limité aux caractères utiles (latin et accents).</li>
<li><strong>font-display: swap</strong> pour afficher le texte tout de suite ; préchargement de la police critique.</li>
<li><strong>Auto-hébergement</strong> plutôt qu'un service tiers : une connexion en moins, et pas de transmission de l'adresse IP des visiteurs à un tiers, point relevé par une juridiction allemande en 2022 au regard du RGPD.</li>
</ul>
<h3>CSS, JavaScript et cache</h3>
<ul>
<li>Minification et compression serveur (Brotli ou gzip) ; CSS critique en ligne, reste différé.</li>
<li>Scripts en <strong>defer</strong> ou <strong>async</strong> ; code inutilisé repéré avec l'onglet Coverage ; extensions de CMS qui chargent leurs fichiers partout désactivées.</li>
<li>Scripts tiers (chat, carte, vidéo) chargés au clic (façade) ou seulement sur la page utile.</li>
<li>En-tête Cache-Control long pour les fichiers versionnés ; extension de cache de pages dans WordPress ; CDN si le public est dispersé.</li>
</ul>
<p><strong>Exemple.</strong> Inès remplace la photo de 2,1 Mo par une version AVIF de 95 Ko, retire le lazy loading de l'image LCP, passe de trois familles Google Fonts en six graisses à deux polices variables auto-hébergées, et ne charge le chat qu'au clic sur « Nous écrire ». En laboratoire : LCP 2,1 s, TBT divisé par trois, score 86.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Images : AVIF ou WebP, bonne taille, srcset, dimensions, lazy loading sauf l'image LCP.</li>
<li>Polices : WOFF2, peu de graisses, swap, préchargement, auto-hébergement ; scripts différés et tiers à la demande.</li>
</ul></div>`,
  },
  {
    title: "3.19 – SEO technique : balises, données structurées, sitemap et robots.txt",
    content: `<p>Le référencement naturel repose sur le contenu, la popularité et la <strong>technique</strong> : la capacité des moteurs à explorer, comprendre et indexer les pages. Cette dernière dépend directement de l'intégration.</p>
<h3>Les balises essentielles</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Bonne pratique</th><th>Exemple</th></tr>
<tr><td><strong>title</strong></td><td>Unique, descriptif, environ 50 à 60 caractères</td><td>Comté 24 mois AOP – Fromagerie Belcourt, Juvisy-sur-Orge</td></tr>
<tr><td><strong>meta description</strong></td><td>Unique, incitative, environ 150 caractères ; agit sur le taux de clic</td><td>Comté affiné 24 mois, coupe à la demande, retrait à Juvisy.</td></tr>
<tr><td><strong>h1</strong> et hiérarchie</td><td>Un h1, puis h2, h3 sans sauter de niveau</td><td>h1 « Comté 24 mois », h2 « Conservation »</td></tr>
<tr><td>URL</td><td>Courte, lisible, mots séparés par des tirets</td><td>/fromages/comte-24-mois</td></tr>
<tr><td><strong>canonical</strong></td><td>Adresse de référence d'un contenu accessible par plusieurs URL</td><td>Pages filtrées ou triées</td></tr>
<tr><td>meta <strong>robots</strong></td><td>noindex sur panier, compte, recherche interne</td><td>/panier</td></tr>
<tr><td>lang, Open Graph</td><td>html lang="fr" ; aperçu maîtrisé lors des partages</td><td>og:image du plateau</td></tr>
</table>
<h3>Les données structurées</h3>
<p>Elles décrivent le contenu avec le vocabulaire <strong>schema.org</strong>, au format <strong>JSON-LD</strong> recommandé par Google, et peuvent produire des résultats enrichis (prix, disponibilité, fil d'Ariane), sans garantie. Types utiles : Product et Offer, LocalBusiness, BreadcrumbList.</p>
<pre><code>&lt;script type="application/ld+json"&gt;
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Comté 24 mois AOP",
  "offers": { "@type": "Offer", "price": "8.90",
    "priceCurrency": "EUR", "availability": "https://schema.org/InStock" }
}
&lt;/script&gt;</code></pre>
<p>Le balisage doit correspondre au contenu visible (jamais d'avis ou de prix absents de la page) et se vérifie avec le test des résultats enrichis de Google ou le validateur schema.org.</p>
<h3>Sitemap et robots.txt</h3>
<p>Le <strong>sitemap.xml</strong> liste les URL canoniques, accessibles et indexables ; il est généré automatiquement (WordPress en produit un nativement) et déclaré dans <strong>Google Search Console</strong> et dans le robots.txt.</p>
<p>Le <strong>robots.txt</strong>, à la racine, indique les zones à ne pas <strong>explorer</strong>. Il n'empêche pas à coup sûr l'<strong>indexation</strong> (une page bloquée peut apparaître si des liens y mènent ; on utilise alors noindex sur une page explorable) et n'est pas une protection, car il est public.</p>
<pre><code>User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
Disallow: /panier/

Sitemap: https://www.exemple-fromagerie.fr/sitemap_index.xml</code></pre>
<p>Erreur classique : laisser en production « Disallow: / » ou l'option WordPress « Demander aux moteurs de recherche de ne pas indexer ce site », cochées pendant le développement. Autres points : redirections 301 quand une URL change, pas de liens vers des pages 404, HTTPS et une seule version du domaine, contenu identique sur mobile (indexation mobile), suivi des erreurs dans Search Console.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Title et description uniques, h1 unique, URL lisibles, canonical, noindex sur les pages privées.</li>
<li>JSON-LD schema.org fidèle au contenu ; sitemap déclaré ; robots.txt bloque l'exploration, pas l'indexation.</li>
</ul></div>`,
  },
  {
    title: "3.20 – Auditer l'accessibilité avec le RGAA et publier une déclaration d'accessibilité",
    content: `<h3>Le cadre</h3>
<p>Le <strong>RGAA 4.1</strong>, publié par la DINUM, est la méthode française de vérification des <strong>WCAG</strong> du W3C : <strong>106 critères</strong> en <strong>13 thématiques</strong> (images, cadres, couleurs, multimédia, tableaux, liens, scripts, éléments obligatoires, structuration, présentation, formulaires, navigation, consultation). Depuis le <strong>28 juin 2025</strong>, l'<strong>European Accessibility Act</strong> (directive (UE) 2019/882), transposé notamment par la loi n° 2023-171 et le décret n° 2023-931, étend l'obligation à de nombreux services privés, dont le commerce électronique. Les <strong>microentreprises</strong> de services (moins de 10 salariés et au plus 2 millions d'euros de chiffre d'affaires ou de bilan) en sont exemptées. La Fromagerie Belcourt en relève probablement ; Inès recommande pourtant le RGAA : une boutique accessible sert aussi les seniors et les utilisateurs sur mobile, et l'entreprise peut grandir.</p>
<h3>Mener un audit</h3>
<ol>
<li><strong>Échantillon</strong> : accueil, contact, mentions légales, page d'accessibilité, pages types (liste, fiche produit) et toutes les étapes d'un processus (panier, commande).</li>
<li><strong>Environnement de test</strong> : par exemple NVDA avec Firefox, VoiceOver avec Safari sur iOS, TalkBack sur Android.</li>
<li><strong>Tests</strong> de chaque critère sur chaque page : conforme, non conforme, non applicable.</li>
<li><strong>Taux de conformité</strong> = critères conformes / (conformes + non conformes) ; un critère est non conforme s'il échoue sur une seule page.</li>
<li><strong>Rapport</strong> : non-conformités localisées, corrections recommandées, priorités.</li>
</ol>
<p>Les outils automatiques (Lighthouse, axe DevTools, WAVE) repèrent contrastes, alternatives absentes, champs sans étiquette, mais ne jugent ni la pertinence d'une alternative ni l'ordre de tabulation. <strong>Un score Lighthouse de 100 ne signifie pas un site conforme.</strong> Tests manuels indispensables : clavier seul, zoom à 200 %, largeur de 320 pixels CSS, lecteur d'écran.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Non-conformité fréquente</th><th>Correction</th></tr>
<tr><td>Photos produits sans alternative pertinente</td><td>Alternative décrivant le produit ; alt vide si décoratif</td></tr>
<tr><td>Texte gris clair sur fond crème</td><td>Contraste d'au moins 4,5:1 (3:1 pour le grand texte et les composants d'interface)</td></tr>
<tr><td>Promotion signalée par la seule couleur rouge</td><td>Mention textuelle ou ancien prix barré annoncé</td></tr>
<tr><td>Bouton « + » sans nom accessible</td><td>Texte masqué visuellement ou aria-label « Augmenter la quantité »</td></tr>
<tr><td>Erreurs de formulaire en rouge seulement</td><td>Label relié, message explicite associé au champ, format attendu indiqué</td></tr>
<tr><td>Menu inaccessible au clavier, focus invisible</td><td>Composant utilisable au clavier, état annoncé, focus visible</td></tr>
</table>
<h3>La déclaration d'accessibilité</h3>
<p>Pour les organismes soumis à l'obligation, elle est accessible depuis toutes les pages et la mention « Accessibilité : non / partiellement / totalement conforme » figure dès l'accueil. Elle indique :</p>
<ul>
<li>l'<strong>état de conformité</strong> : totalement conforme (100 %), partiellement conforme (au moins 50 %), non conforme (moins de 50 % ou pas d'audit) ;</li>
<li>les résultats des tests (taux, date, environnement, pages vérifiées) ;</li>
<li>les <strong>contenus non accessibles</strong> (non-conformités, dérogations pour charge disproportionnée justifiée) ;</li>
<li>un <strong>contact</strong> pour signaler un défaut et obtenir une alternative ;</li>
<li>les <strong>voies de recours</strong>, dont le Défenseur des droits.</li>
</ul>
<p>La DINUM met à disposition un modèle et un générateur de déclaration.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>RGAA 4.1 : 106 critères, 13 thématiques ; échantillon, environnement de test, taux de conformité.</li>
<li>Outils automatiques insuffisants : clavier, zoom, lecteur d'écran.</li>
<li>Déclaration : état (100 %, au moins 50 %, moins de 50 %), contenus non accessibles, contact, recours ; EAA depuis le 28/06/2025, microentreprises de services exemptées.</li>
</ul></div>`,
  },
  {
    title: "3.21 – Éco-concevoir : RGESN et EcoIndex",
    content: `<p>Une grande part de l'empreinte du numérique vient de la <strong>fabrication des terminaux</strong>. Un site lourd use la batterie, consomme des données et pousse au renouvellement des appareils. L'<strong>éco-conception</strong> réduit ces impacts dès la conception, en questionnant d'abord l'utilité de chaque fonctionnalité. La loi du 15 novembre 2021 dite REEN a prévu un référentiel national.</p>
<h3>Le RGESN</h3>
<p>Le <strong>Référentiel général d'écoconception de services numériques</strong>, version 2024 publiée par l'Arcep et l'Arcom avec la DINUM, l'ADEME, la CNIL et l'Inria, compte <strong>78 critères</strong> en <strong>9 familles</strong> : stratégie, spécifications, architecture, UX/UI, contenus, frontend, backend, hébergement, algorithmie. Il prévoit une <strong>déclaration d'écoconception</strong>. Son application est volontaire pour la plupart des acteurs privés.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Famille</th><th>Questions pour le designer</th></tr>
<tr><td>Stratégie, spécifications</td><td>Chaque fonction répond-elle à un besoin ? Le service marche-t-il sur un terminal ancien et une connexion lente ?</td></tr>
<tr><td>UX/UI</td><td>Parcours le plus court ? Pas de défilement infini, de vidéo en lecture automatique, d'animation décorative lourde ? Composants réutilisés ?</td></tr>
<tr><td>Contenus</td><td>Médias compressés et adaptés ; vidéo en qualité réduite par défaut ; documents allégés</td></tr>
<tr><td>Frontend, hébergement</td><td>Poids et requêtes suivis, cache, scripts tiers limités ; hébergeur aux engagements publiés</td></tr>
</table>
<h3>L'EcoIndex</h3>
<p>Issu du collectif Green IT, l'<strong>EcoIndex</strong> note une page de 0 à 100 et de <strong>A à G</strong> à partir de la <strong>complexité du DOM</strong>, du <strong>nombre de requêtes</strong> et du <strong>poids transféré</strong>, et estime émissions de gaz à effet de serre et consommation d'eau par page vue. C'est un indicateur <strong>comparatif</strong>, pour suivre une tendance, pas un bilan carbone.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Page « Nos fromages »</th><th>Avant</th><th>Après</th></tr>
<tr><td>Éléments du DOM / requêtes / poids</td><td>2 350 / 112 / 6,8 Mo</td><td>980 / 38 / 1,1 Mo</td></tr>
<tr><td>EcoIndex</td><td>E</td><td>B</td></tr>
</table>
<p>Gains obtenus par Inès : vidéo d'ambiance automatique remplacée par une photo et un bouton « Voir la vidéo », pagination au lieu du défilement infini, images converties, deux extensions inutilisées supprimées, constructeur de pages lourd remplacé par des blocs natifs.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>RGESN 2024 : 78 critères, 9 familles, déclaration d'écoconception.</li>
<li>EcoIndex A à G : DOM, requêtes, poids ; sobriété, performance et accessibilité se renforcent.</li>
</ul></div>`,
  },
  {
    title: "3.22 – Analyser l'audience dans le respect du RGPD, tests A/B et retours utilisateurs",
    content: `<h3>Indicateurs et outils</h3>
<p>On définit d'abord des <strong>KPI</strong> reliés aux objectifs : taux de conversion, abandon de panier, panier moyen, sources de trafic, pages d'entrée, recherches internes sans résultat.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Outil</th><th>Principe</th><th>Point RGPD</th></tr>
<tr><td><strong>GA4</strong></td><td>Événements (page_view, add_to_cart, purchase), entonnoirs, acquisition</td><td>Consentement préalable ; transferts hors UE, objets de mises en demeure de la CNIL en 2022, encadrés depuis juillet 2023 par le cadre UE–États-Unis pour les entreprises certifiées</td></tr>
<tr><td><strong>Matomo</strong></td><td>Outil libre, auto-hébergeable</td><td>Configurable pour l'exemption de consentement de la CNIL</td></tr>
<tr><td><strong>Cartes de chaleur</strong>, enregistrements de sessions</td><td>Clics, défilement, parcours réels</td><td>Généralement soumis au consentement ; masquer les saisies</td></tr>
<tr><td><strong>Search Console</strong></td><td>Requêtes, clics, indexation</td><td>Aucun traceur chez le visiteur</td></tr>
</table>
<h3>Consentement : les règles de la CNIL</h3>
<p>L'article 82 de la loi Informatique et Libertés impose le <strong>consentement préalable</strong> pour les traceurs non indispensables. Selon les lignes directrices et la recommandation de la CNIL : refuser doit être <strong>aussi simple qu'accepter</strong> (« Tout refuser » au même niveau que « Tout accepter ») ; aucun traceur soumis au consentement avant le choix ; poursuivre la navigation ne vaut pas accord ; choix modifiable à tout moment ; nouvelle sollicitation après environ 6 mois considérée comme une bonne pratique.</p>
<p><strong>Exemption</strong> pour la mesure d'audience, à conditions strictes : finalité limitée à la mesure pour le seul éditeur, statistiques anonymes, pas de recoupement ni de transmission à des tiers, traceurs de <strong>13 mois</strong> au plus, données conservées <strong>25 mois</strong> au plus, information et droit d'opposition.</p>
<p>Le bandeau est une interface : accessible au clavier et au lecteur d'écran, contrasté, sans masquer tout l'écran mobile, sans provoquer de CLS, sans « dark pattern » (refus caché, case précochée).</p>
<h3>Les tests A/B</h3>
<p>Deux versions (A actuelle, B variante) sont présentées aléatoirement à deux groupes. Méthode :</p>
<ol>
<li><strong>Hypothèse</strong> fondée sur une observation : « La carte de chaleur montre que 70 % des visiteurs mobiles ne voient pas le bouton "Ajouter au panier" ; placé sous le prix, il augmentera le taux d'ajout. »</li>
<li><strong>Une seule variable</strong> modifiée ; <strong>indicateur</strong> fixé à l'avance.</li>
<li><strong>Échantillon et durée</strong> suffisants, au moins une ou deux semaines complètes.</li>
<li><strong>Pas d'arrêt anticipé</strong> ; résultat significatif (niveau de confiance visé couramment : 95 %).</li>
<li><strong>Décision documentée</strong>.</li>
</ol>
<p>Sur un petit site comme celui de la Fromagerie, le trafic suffit rarement : on privilégie les tests utilisateurs et l'on vérifie que l'outil de test ne dégrade pas le CLS.</p>
<h3>Recueillir les retours</h3>
<ul>
<li><strong>Tests utilisateurs</strong> : observer cinq personnes de la cible réaliser une tâche (« commander 300 g de comté pour un retrait samedi ») révèle la plupart des problèmes majeurs.</li>
<li><strong>Questionnaires</strong> : échelle SUS (10 questions, score sur 100), question de recommandation (NPS).</li>
<li><strong>Retours spontanés</strong> : avis, contact, remarques en boutique ; données internes (questions fréquentes, recherches sans résultat).</li>
</ul>
<p>Ces retours sont des données personnelles : minimisation, information, anonymisation des verbatims.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>KPI d'abord ; GA4, Matomo, cartes de chaleur et Search Console se complètent.</li>
<li>Consentement préalable, refus aussi simple ; exemption CNIL possible (13 mois, 25 mois).</li>
<li>A/B : hypothèse, une variable, durée suffisante ; tests utilisateurs et questionnaires en complément.</li>
</ul></div>`,
  },
  {
    title: "3.23 – Sécuriser et maintenir le site",
    content: `<h3>HTTPS et en-têtes de sécurité</h3>
<p><strong>HTTPS</strong> (TLS) chiffre les échanges, protège identifiants et commandes et rassure le visiteur. Vérifier : certificat renouvelé automatiquement (Let's Encrypt chez la plupart des hébergeurs), redirection 301 de HTTP vers HTTPS, absence de <strong>contenu mixte</strong> (ressources appelées en HTTP, à remplacer dans la base du CMS), TLS 1.2 et 1.3 seulement.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>En-tête</th><th>Rôle</th></tr>
<tr><td><strong>Strict-Transport-Security</strong> (HSTS)</td><td>Impose HTTPS au navigateur pour une durée donnée</td></tr>
<tr><td><strong>Content-Security-Policy</strong></td><td>Sources autorisées pour scripts, styles, images ; limite les injections (XSS) ; déployée d'abord en mode rapport</td></tr>
<tr><td><strong>X-Content-Type-Options: nosniff</strong></td><td>Empêche d'exécuter un fichier sous un type deviné</td></tr>
<tr><td><strong>frame-ancestors</strong> (CSP)</td><td>Interdit l'affichage du site dans un cadre étranger</td></tr>
<tr><td><strong>Referrer-Policy</strong>, <strong>Permissions-Policy</strong></td><td>Limitent les informations transmises et les fonctions du navigateur (caméra, micro)</td></tr>
</table>
<pre><code>&lt;IfModule mod_headers.c&gt;
  Header always set Strict-Transport-Security "max-age=31536000"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Content-Security-Policy-Report-Only "default-src 'self'; frame-ancestors 'self'"
&lt;/IfModule&gt;</code></pre>
<p>Contrôle avec DevTools ou Mozilla HTTP Observatory ; références : ANSSI, MDN.</p>
<h3>Sécurité d'un WordPress</h3>
<ul>
<li><strong>Mises à jour</strong> du cœur, du thème et des extensions : la plupart des compromissions exploitent une extension vulnérable.</li>
<li>Extensions maintenues et utiles seulement ; thèmes inutilisés supprimés.</li>
<li>Comptes nominatifs, rôles minimaux, mots de passe robustes, <strong>double authentification</strong> des administrateurs.</li>
<li>Limitation des tentatives de connexion, édition de fichiers désactivée, transferts en <strong>SFTP</strong>.</li>
</ul>
<h3>Sauvegardes et maintenance</h3>
<p>Règle <strong>3-2-1</strong> : trois copies, deux supports, une hors site ; base de données et fichiers sauvegardés automatiquement ; <strong>restauration testée</strong>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Maintenance</th><th>Exemples</th></tr>
<tr><td>Corrective</td><td>Bug, lien cassé, non-conformité d'accessibilité, dès détection</td></tr>
<tr><td>Préventive</td><td>Mises à jour, sauvegardes, certificat et nom de domaine, contrôle des formulaires</td></tr>
<tr><td>Évolutive</td><td>Nouvelle fonction, nouvelle catégorie de produits</td></tr>
<tr><td>Veille</td><td>Mesures mensuelles, Search Console, alertes de sécurité, évolution des règles</td></tr>
</table>
<p>Toute intervention passe d'abord par une <strong>préproduction</strong> et est consignée dans un journal des modifications ; une surveillance de disponibilité alerte en cas de panne.</p>
<p><strong>Exemple.</strong> Inès trouve quatre extensions jamais mises à jour (dont une vulnérable), un compte administrateur partagé et des sauvegardes stockées sur le même serveur. Elle propose une maintenance mensuelle : mises à jour testées en préproduction, comptes « Gestionnaire de boutique » nominatifs, double authentification, sauvegarde quotidienne externalisée, test de restauration trimestriel.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>HTTPS, 301, pas de contenu mixte ; HSTS, CSP progressive, nosniff, frame-ancestors.</li>
<li>Mises à jour, comptes nominatifs, double authentification, SFTP ; sauvegardes 3-2-1 testées ; préproduction d'abord.</li>
</ul></div>`,
  },
  {
    title: "3.24 – Construire un plan d'amélioration continue (exercice corrigé sur 20)",
    content: `<h3>La boucle PDCA</h3>
<p><strong>Planifier</strong> (mesurer, diagnostiquer, fixer objectifs et actions), <strong>Réaliser</strong> (préproduction puis production), <strong>Vérifier</strong> (mesurer de nouveau), <strong>Agir</strong> (généraliser, corriger, relancer). On priorise avec une matrice <strong>impact–effort</strong> ; obligations légales et failles de sécurité passent en tête. Chaque action a un objectif <strong>SMART</strong>, un indicateur, une valeur de départ, une cible, un responsable et une échéance, puis une revue avec le client.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Action (chiffres fictifs)</th><th>Indicateur</th><th>Départ → cible</th><th>Échéance</th></tr>
<tr><td>Bandeau de consentement conforme</td><td>Traceurs avant choix</td><td>3 → 0</td><td>Semaine 1</td></tr>
<tr><td>Optimiser les images produits</td><td>LCP mobile terrain</td><td>4,6 s → ≤ 2,5 s</td><td>Mois 1</td></tr>
<tr><td>Contrastes et étiquettes de formulaire</td><td>Taux RGAA</td><td>48 % → 75 %</td><td>Mois 2</td></tr>
</table>
<h3>Exercice (sur 20 points)</h3>
<p><strong>Énoncé.</strong> Page « Plateaux de fromages » : (1) mobile : LCP 5,1 s, INP 180 ms, CLS 0,31 ; (2) image d'accroche PNG de 3,4 Mo en loading="lazy" ; (3) vignettes sans width ni height ; (4) quatre graisses d'une police appelées chez un service tiers ; (5) title « Accueil » sur toutes les pages ; (6) robots.txt « Disallow: / » ; (7) bandeau avec « J'accepte » seul, GA4 chargé avant tout choix ; (8) promotion signalée par la seule couleur rouge ; (9) ni HSTS ni CSP.</p>
<p><strong>Consignes.</strong> a) Qualifiez chaque Core Web Vital (3 pts). b) Reliez les constats 2 à 4 aux indicateurs et corrigez-les (5 pts). c) Gravité et correction des constats 5 et 6 (4 pts). d) Corrigez le constat 7 en citant les règles (4 pts). e) Corrigez 8 et 9 (2 pts). f) Classez les constats en trois priorités (2 pts).</p>
<h4>Corrigé</h4>
<p><strong>a)</strong> LCP 5,1 s mauvais (&gt; 4 s) ; INP 180 ms bon ; CLS 0,31 mauvais (&gt; 0,25). 1 point chacun.</p>
<p><strong>b)</strong> 2 → LCP : AVIF ou WebP à la bonne taille avec srcset, retrait du lazy loading, fetchpriority="high" (2 pts). 3 → CLS : width et height ou aspect-ratio (1,5 pt). 4 → LCP, CLS et protection des données : deux graisses ou police variable, WOFF2 auto-hébergé, swap, préchargement (1,5 pt).</p>
<p><strong>c)</strong> 6 : critique, tout le site est interdit d'exploration ; supprimer la ligne, n'exclure que les zones privées, déclarer le sitemap, contrôler dans Search Console (2 pts). 5 : un title identique nuit au SEO et à l'accessibilité (repérage des onglets, lecteur d'écran) ; title unique, par exemple « Plateaux de fromages à composer – Fromagerie Belcourt » (2 pts).</p>
<p><strong>d)</strong> Aucun traceur soumis au consentement avant le choix (1) ; « Tout refuser » aussi simple que « Tout accepter » et choix modifiable (1) ; GA4 chargé après acceptation ou mesure exemptée configurée selon la CNIL (1) ; références : article 82 de la loi Informatique et Libertés, lignes directrices et recommandation de la CNIL (1).</p>
<p><strong>e)</strong> 8 : ancien prix barré et mention « Prix réduit » restituée, l'information ne reposant pas sur la seule couleur (1). 9 : HSTS, CSP en mode rapport d'abord, nosniff (1).</p>
<p><strong>f)</strong> Priorité 1 : 6, 7 (invisibilité, non-conformité légale) et 2 (gain rapide et fort). Priorité 2 : 3, 4, 5, 8. Priorité 3 : 9, à déployer prudemment ; un classement en priorité 2 est accepté s'il est justifié (2 pts).</p>
<p><strong>Lecture</strong> : 16 et plus, C9 maîtrisée sur l'exercice ; 12 à 15, à consolider ; moins de 12, reprendre les sections 3.17 à 3.26.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>PDCA : mesurer, prioriser, agir, vérifier, recommencer.</li>
<li>Légal, sécurité et blocages complets d'abord ; chaque action a indicateur, cible, responsable, échéance.</li>
</ul></div>`,
  },
  {
    title: "3.25 – Quiz du chapitre 3",
    content: `<p>Quinze questions (C7 à C9), une seule bonne réponse. Répondez sans le cours, puis consultez le corrigé.</p>
<p><strong>1 (C7).</strong> Quel élément convient pour la navigation principale ?<br>A. div class="menu" – B. nav – C. section – D. aside</p>
<p><strong>2 (C7).</strong> Le « mobile first » en CSS consiste à :<br>A. styler pour ordinateur puis annuler avec max-width – B. écrire les styles de base pour petit écran puis les enrichir avec min-width – C. créer un site mobile séparé – D. masquer les contenus secondaires sur mobile</p>
<p><strong>3 (C7).</strong> Pour une grille de fiches produits en lignes et colonnes :<br>A. float – B. position: absolute – C. CSS Grid – D. un tableau HTML</p>
<p><strong>4 (C7).</strong> Un bouton ne contenant qu'une icône de loupe doit :<br>A. rester sans texte – B. avoir un nom accessible (texte masqué visuellement ou aria-label « Rechercher ») – C. recevoir seulement un title – D. devenir une image de fond CSS</p>
<p><strong>5 (C8).</strong> On personnalise un thème WordPress par un thème enfant pour :<br>A. accélérer le site – B. ne pas perdre les modifications lors des mises à jour du parent – C. contourner une interdiction – D. améliorer le SEO</p>
<p><strong>6 (C8).</strong> Une vendeuse qui rédige les actualités sans toucher aux réglages reçoit le rôle :<br>A. Administrateur – B. Auteur ou Éditeur – C. Abonné – D. Super administrateur</p>
<p><strong>7 (C8).</strong> Pour transférer les fichiers d'un thème vers le serveur :<br>A. FTP non chiffré – B. SFTP – C. courriel – D. éditeur de fichiers en production</p>
<p><strong>8 (C8).</strong> Avant d'installer une extension sur la boutique en production :<br>A. l'installer directement – B. vérifier maintenance et compatibilité, sauvegarder, tester en préproduction – C. désactiver toutes les autres – D. supprimer le thème enfant</p>
<p><strong>9 (C9).</strong> Seuil « bon » de l'INP :<br>A. 100 ms – B. 200 ms – C. 2,5 s – D. 0,1</p>
<p><strong>10 (C9).</strong> Lighthouse et les données CrUX de PageSpeed Insights :<br>A. c'est la même chose – B. laboratoire simulé contre visites réelles – C. Lighthouse ne mesure que le SEO – D. CrUX ne concerne que l'ordinateur</p>
<p><strong>11 (C9).</strong> Pratique erronée pour l'image d'accroche :<br>A. AVIF – B. width et height – C. loading="lazy" – D. fetchpriority="high"</p>
<p><strong>12 (C9).</strong> Le robots.txt :<br>A. empêche à coup sûr l'indexation – B. protège les pages privées – C. indique les zones à ne pas explorer, sans garantir la non-indexation – D. remplace le sitemap</p>
<p><strong>13 (C9).</strong> Audit RGAA : 60 critères conformes, 20 non conformes, le reste non applicable. État ?<br>A. totalement conforme – B. partiellement conforme (75 %) – C. non conforme – D. indéterminable</p>
<p><strong>14 (C9).</strong> Conforme aux recommandations de la CNIL :<br>A. continuer à naviguer vaut accord – B. refus dans un second écran en petit lien – C. refuser aussi simple qu'accepter, aucun traceur soumis au consentement avant le choix – D. cartes de chaleur toujours exemptées</p>
<p><strong>15 (C9).</strong> L'EcoIndex repose sur :<br>A. le score Lighthouse et l'audience – B. DOM, nombre de requêtes et poids de la page – C. la consommation mesurée du serveur – D. le taux de conversion</p>
<h3>Corrigé</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>N°</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>nav porte la sémantique de navigation, exploitée par les technologies d'assistance.</td></tr>
<tr><td>2</td><td>B</td><td>On part du petit écran et l'on enrichit avec min-width ; masquer prive d'informations.</td></tr>
<tr><td>3</td><td>C</td><td>Grid gère deux dimensions ; le tableau est réservé aux données tabulaires.</td></tr>
<tr><td>4</td><td>B</td><td>Le RGAA exige un nom accessible ; title seul n'est pas restitué de façon fiable.</td></tr>
<tr><td>5</td><td>B</td><td>Le thème enfant conserve les personnalisations après mise à jour du parent.</td></tr>
<tr><td>6</td><td>B</td><td>Moindre privilège : Auteur pour ses contenus, Éditeur pour ceux des autres.</td></tr>
<tr><td>7</td><td>B</td><td>SFTP chiffre identifiants et fichiers.</td></tr>
<tr><td>8</td><td>B</td><td>Sauvegarde et préproduction permettent de revenir en arrière.</td></tr>
<tr><td>9</td><td>B</td><td>200 ms ; 2,5 s concerne le LCP, 0,1 le CLS.</td></tr>
<tr><td>10</td><td>B</td><td>Laboratoire reproductible, terrain sur 28 jours au 75e centile.</td></tr>
<tr><td>11</td><td>C</td><td>Le lazy loading retarde l'image LCP.</td></tr>
<tr><td>12</td><td>C</td><td>On exclut avec noindex et l'on protège par authentification.</td></tr>
<tr><td>13</td><td>B</td><td>60 / 80 = 75 % : au moins 50 % sans atteindre 100 %.</td></tr>
<tr><td>14</td><td>C</td><td>Consentement préalable et refus aussi simple ; cartes de chaleur en général soumises au consentement.</td></tr>
<tr><td>15</td><td>B</td><td>Note de A à G, indicateur comparatif.</td></tr>
</table>
<p><strong>Barème</strong> : 13 à 15, acquis ; 10 à 12, à consolider ; 9 ou moins, reprendre le chapitre avant le cas pratique.</p>`,
  },
  {
    title: "3.26 – Cas pratique du chapitre 3 : audit et plan d'optimisation du site de la Fromagerie Belcourt",
    content: `<h3>Énoncé</h3>
<p><em>Entreprises et personnes fictives.</em> Six mois après la mise en ligne, la gérante demande à Atelier Pixelune un audit de la boutique (WordPress avec extension de commerce) et un plan trimestriel. Constats d'Inès :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Domaine</th><th>Constats</th></tr>
<tr><td>Performance (fiche produit, mobile)</td><td>LCP terrain 4,4 s ; INP 340 ms ; CLS 0,19 ; photos JPEG de 1,5 à 3 Mo ; carrousel JavaScript ; chat chargé partout ; aucun cache</td></tr>
<tr><td>SEO</td><td>Option « ne pas indexer ce site » cochée ; pas de sitemap déclaré ; meta descriptions vides ; URL /?p=152</td></tr>
<tr><td>Accessibilité (10 pages)</td><td>Taux RGAA 42 % ; boutons de quantité sans nom ; contraste des prix 2,8:1 ; erreurs du formulaire en rouge seulement ; pas de page d'accessibilité</td></tr>
<tr><td>Éco-conception</td><td>Accueil 7,2 Mo, 128 requêtes, EcoIndex F, vidéo de fond automatique</td></tr>
<tr><td>Audience et RGPD</td><td>GA4 et pixel publicitaire chargés à l'arrivée ; bandeau « OK » seul ; 68 % d'abandon de panier ; clients en boutique : « frais de livraison découverts à la fin »</td></tr>
<tr><td>Sécurité</td><td>Contenu mixte ; 6 extensions non mises à jour ; compte « admin » partagé ; sauvegarde hebdomadaire sur le même serveur, jamais restaurée</td></tr>
</table>
<h3>Consignes</h3>
<ol>
<li>Diagnostic par domaine : problèmes, gravité, conséquences.</li>
<li>Corrections de performance (au moins quatre).</li>
<li>Corrections SEO et accessibilité, position sur la déclaration d'accessibilité.</li>
<li>Mise en conformité de la mesure d'audience et action sur le parcours d'achat, avec méthode de vérification.</li>
<li>Sécurité et maintenance.</li>
<li>Plan trimestriel priorisé avec indicateurs, cibles, échéances.</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. Diagnostic.</strong> SEO <strong>critique</strong> : boutique quasi invisible dans les moteurs. RGPD <strong>critique</strong> : traceurs sans consentement, pas de refus, risque de sanction de la CNIL. Sécurité <strong>élevée</strong> : extensions vulnérables, compte partagé, restauration incertaine, contenu mixte. Performance <strong>élevée</strong> : LCP et INP dégradés sur mobile, abandons. Accessibilité <strong>élevée</strong> : 42 %, non conforme ; des clients ne peuvent ni choisir une quantité ni corriger le formulaire ; exemption probable au titre des microentreprises, mais ventes perdues. Éco-conception <strong>moyenne</strong> : accueil très lourd. Parcours : 68 % d'abandon, cause probable confirmée par les retours (frais tardifs).</p>
<p><strong>2. Performance.</strong> Photos en AVIF ou WebP avec srcset et dimensions, image principale sans lazy loading et en fetchpriority="high" ; extension de cache, compression, cache navigateur ; carrousel remplacé par une image fixe ; chat chargé au clic ; cause du CLS identifiée et espace réservé ; mesures avant et après, puis suivi du terrain sur 28 jours.</p>
<p><strong>3. SEO et accessibilité.</strong> Décocher l'option, vérifier le robots.txt, permaliens lisibles avec redirections 301, sitemap déclaré dans Search Console, title et descriptions uniques, JSON-LD Product et LocalBusiness vérifiés. Nom accessible des boutons, contraste porté à 4,5:1, étiquettes et messages d'erreur explicites reliés aux champs, clavier et focus, alternatives des photos. Nouvel audit ensuite ; publier une page d'accessibilité honnête avec un contact est une bonne pratique, et la déclaration complète devient obligatoire si l'entreprise entre dans le champ de l'European Accessibility Act.</p>
<p><strong>4. Audience et parcours.</strong> Bandeau « Tout accepter » et « Tout refuser » au même niveau, choix par finalité, lien de gestion permanent ; GA4 et pixel chargés seulement après consentement, ou Matomo configuré pour l'exemption de la CNIL (le pixel reste soumis au consentement). Frais de livraison et seuil de gratuité affichés dès la fiche produit et le mini-panier ; vérification par un test utilisateurs à cinq clients puis suivi de l'abandon sur un mois, l'A/B test n'étant utile que si le trafic le permet.</p>
<p><strong>5. Sécurité et maintenance.</strong> Mises à jour après sauvegarde et préproduction, extensions inutiles supprimées ; comptes nominatifs, rôle Gestionnaire de boutique, double authentification ; contenu mixte corrigé, HSTS et CSP en mode rapport ; sauvegardes quotidiennes externalisées (3-2-1) avec restauration testée ; contrat de maintenance et journal des modifications.</p>
<p><strong>6. Plan trimestriel.</strong></p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Priorité</th><th>Action</th><th>Indicateur : départ → cible</th><th>Échéance</th></tr>
<tr><td>1</td><td>Rétablir l'indexation, sitemap</td><td>Pages produits indexées : quasi nulles → toutes</td><td>Semaine 1</td></tr>
<tr><td>1</td><td>Consentement et traceurs conditionnels</td><td>Traceurs avant choix : 2 → 0</td><td>Semaine 1</td></tr>
<tr><td>1</td><td>Mises à jour, comptes, sauvegardes externes</td><td>Extensions à jour : 0/6 → 6/6 ; restauration testée</td><td>Semaine 2</td></tr>
<tr><td>2</td><td>Images, cache, carrousel, chat</td><td>LCP 4,4 s → ≤ 2,5 s ; INP 340 → ≤ 200 ms</td><td>Mois 1</td></tr>
<tr><td>2</td><td>Frais de livraison visibles tôt</td><td>Abandon de panier : 68 % → 55 %</td><td>Mois 2</td></tr>
<tr><td>2</td><td>Corrections RGAA prioritaires</td><td>Taux : 42 % → 75 %</td><td>Mois 2</td></tr>
<tr><td>3</td><td>Allègement de l'accueil, vidéo à la demande</td><td>EcoIndex : F → C ou mieux</td><td>Mois 3</td></tr>
</table>
<h3>Barème (sur 20 points)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Diagnostic complet, gravités justifiées, conséquences</td><td>4</td></tr>
<tr><td>Performance : corrections et mesure avant et après</td><td>3</td></tr>
<tr><td>SEO technique</td><td>2</td></tr>
<tr><td>Accessibilité et position juste sur la déclaration et l'EAA</td><td>3</td></tr>
<tr><td>Conformité RGPD de la mesure d'audience</td><td>2</td></tr>
<tr><td>Parcours d'achat et vérification adaptée au trafic</td><td>2</td></tr>
<tr><td>Sécurité et maintenance</td><td>2</td></tr>
<tr><td>Plan priorisé, indicateurs, cibles, échéances</td><td>2</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<p><strong>Lecture</strong> : 16 et plus, CCP3 bien préparé ; 12 à 15, à consolider ; moins de 12, reprendre les sections 3.17 à 3.27. Oublier l'indexation bloquée ou les traceurs sans consentement est une erreur majeure, signalée quel que soit le total.</p>`,
  },
  {
    title: "3.27 – Grille d'auto-évaluation du CCP3",
    content: `<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Compétence</th><th>Je sais…</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>C7</td><td>intégrer une maquette en HTML sémantique et CSS adaptatif (Flexbox, Grid), en mobile first</td><td></td><td></td><td></td></tr>
<tr><td>C7</td><td>intégrer des composants accessibles conformes au RGAA et ajouter des interactions JavaScript</td><td></td><td></td><td></td></tr>
<tr><td>C8</td><td>installer et adapter un CMS (thème enfant, extensions, rôles), travailler en préproduction et en SFTP</td><td></td><td></td><td></td></tr>
<tr><td>C8</td><td>former un client à la gestion de ses contenus</td><td></td><td></td><td></td></tr>
<tr><td>C9</td><td>mesurer et interpréter les Core Web Vitals ; optimiser images, polices et scripts</td><td></td><td></td><td></td></tr>
<tr><td>C9</td><td>contrôler le SEO technique (balises, données structurées, sitemap, robots.txt)</td><td></td><td></td><td></td></tr>
<tr><td>C9</td><td>mener un audit RGAA et rédiger une déclaration d'accessibilité</td><td></td><td></td><td></td></tr>
<tr><td>C9</td><td>appliquer le RGESN et suivre l'EcoIndex</td><td></td><td></td><td></td></tr>
<tr><td>C9</td><td>mettre en place une mesure d'audience conforme au RGPD, conduire un test A/B, recueillir des retours</td><td></td><td></td><td></td></tr>
<tr><td>C9</td><td>sécuriser un site, organiser sa maintenance et construire un plan d'amélioration continue</td><td></td><td></td><td></td></tr>
</table>
<p>Pour chaque ligne « Acquis », vérifiez que vous pouvez montrer une preuve (capture, code, rapport, tableau de suivi) : elle servira au Dossier Professionnel et devant le jury.</p>`,
  },
  {
    title: "3.28 – Préparer l'examen du titre",
    content: `<h3>Les modalités</h3>
<p>Le titre professionnel <strong>Concepteur designer UI</strong> (RNCP42140, niveau 6) est délivré par le ministère du Travail après une session devant un <strong>jury de professionnels</strong> habilité par la DREETS. Le jury s'appuie sur : une <strong>mise en situation professionnelle</strong> ou la <strong>présentation d'un projet réalisé en amont</strong>, un <strong>entretien technique</strong>, un <strong>questionnaire professionnel</strong>, le <strong>Dossier Professionnel</strong> (DP) et les résultats des <strong>évaluations passées en cours de formation</strong> (ECF). Le titre s'obtient en totalité ou par <strong>CCP</strong> (CCP1, CCP2, CCP3). Durées et ordre des épreuves sont fixés par le référentiel d'évaluation et figurent sur la convocation ; ALLYS vous les communique avant la session.</p>
<h3>Le Dossier Professionnel</h3>
<p>Rédigé par le candidat sur le modèle du ministère, il présente pour chaque activité type des <strong>exemples concrets</strong> de pratique, avec une déclaration sur l'honneur. Le jury le consulte et s'y réfère.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Conseil</th></tr>
<tr><td>Contexte</td><td>Client, besoin, contraintes (budget, délai, cible, charte, normes)</td></tr>
<tr><td>Tâches</td><td>Première personne, verbes d'action ; distinguer votre part de celle de l'équipe</td></tr>
<tr><td>Moyens</td><td>Logiciels (Figma, Illustrator, After Effects, InDesign, WordPress…), méthodes, référentiels (RGAA, RGESN, CNIL)</td></tr>
<tr><td>Résultats</td><td>Mesurés et honnêtes (« LCP de 4,6 s à 2,2 s ») ; ce qui n'a pas marché et ce que vous en avez appris</td></tr>
</table>
<p>Le fil rouge sert d'entraînement, mais le DP présente <strong>vos</strong> réalisations réelles, sans recopier le cours, données clients anonymisées.</p>
<h3>La présentation du projet</h3>
<ol>
<li>Contexte, cibles, objectifs mesurables.</li>
<li>CCP1 : charte, illustrations, maquettes et prototype, animation, supports, choix justifiés.</li>
<li>CCP2 : planning, stratégie webmarketing, indicateurs, veille, travail d'équipe.</li>
<li>CCP3 : intégration, CMS, accessibilité, performance, SEO, éco-conception, RGPD, mesures avant et après.</li>
<li>Bilan : résultats, difficultés, améliorations possibles.</li>
</ol>
<p>Se chronométrer, prévoir un support lisible et accessible, et une solution hors connexion (vidéo de démonstration, captures).</p>
<h3>Entretien technique et questionnaire professionnel</h3>
<p>Le jury vérifie que vous savez justifier vos choix : « Pourquoi ce format d'image ? », « Comment avez-vous vérifié le contraste ? », « Comment avez-vous corrigé ce CLS ? », « Comment recueillez-vous le consentement ? ». Répondre par un exemple du projet, citer la règle, reconnaître une limite plutôt qu'improviser. Pour le questionnaire : relire les « À retenir », refaire les quiz, réviser vocabulaire, sigles et seuils (RGAA 4.1, WCAG 2.2, RGESN, CNIL, European Accessibility Act).</p>
<h3>ECF et jour de l'examen</h3>
<p>Les ECF se déroulent pendant la formation ; traitez les exercices notés sur 20 et les cas pratiques sans le cours, puis comparez au corrigé. Le jour J : convocation, pièce d'identité, DP, présentation sur deux supports, arrivée en avance, plan annoncé, gestion du temps. En cas de validation partielle, les CCP obtenus sont acquis et les CCP manquants peuvent être présentés ultérieurement.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Jury habilité par la DREETS : mise en situation ou projet réalisé en amont, entretien technique, questionnaire professionnel, DP, ECF ; titre en totalité ou par CCP.</li>
<li>DP : vos réalisations, contexte, moyens, résultats mesurés.</li>
<li>Justifier chaque choix par une règle ou une mesure, sur les trois CCP.</li>
</ul></div>`,
  },
];
