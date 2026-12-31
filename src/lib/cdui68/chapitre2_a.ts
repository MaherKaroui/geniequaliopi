import type { CourseChapter } from "../courseContent";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 2 : sections 2.1 à 2.8. */
export const SECTIONS_2_A: CourseChapter["sections"] = [
  {
    title: "2.1 – C5 : mettre en œuvre une stratégie webmarketing, le diagnostic de départ",
    content: `<h3>Ce que recouvre la compétence C5</h3>
<p>Le chapitre 2 correspond au deuxième certificat de compétences professionnelles du titre, le <strong>CCP2 / BC02 – Contribuer à la gestion et au suivi d'un projet de communication numérique</strong>. Il compte 14 heures, dont <strong>8 heures pour la compétence C5 « Mettre en œuvre une stratégie webmarketing »</strong> et 6 heures pour la compétence C6, traitée dans la partie suivante.</p>
<p>Le designer UI conçoit souvent la page d'une campagne, les visuels publicitaires, le gabarit d'une newsletter, la bannière de cookies ou le tableau de bord présenté au client : sans comprendre la stratégie, il dessine des interfaces qui ne servent aucun objectif. C5 attend que vous sachiez analyser une situation, fixer des objectifs mesurables, choisir et planifier les leviers, respecter le cadre légal et mesurer les résultats.</p>
<h3>Le fil rouge de ce chapitre</h3>
<p>Inès, UI designer junior à l'Atelier Pixelune (studio fictif de Viry-Châtillon), accompagne la Fromagerie Belcourt (client fictif de Juvisy-sur-Orge). Après la création de l'identité graphique et des maquettes vues au chapitre 1, la fromagerie veut <strong>lancer sa boutique en ligne</strong> : commande sur internet avec retrait en magasin (« click and collect ») et livraison locale dans un rayon de 15 km, plateaux de fromages pour les fêtes et les entreprises, abonnement mensuel « La boîte du mois ». Le gérant, M. Belcourt, dispose d'un budget limité et d'une page Facebook peu active. Inès doit l'aider à poser une stratégie réaliste.</p>
<h3>Étape 1 : le diagnostic interne et externe</h3>
<p>Toute stratégie commence par un état des lieux. Le <strong>diagnostic interne</strong> porte sur ce que l'entreprise maîtrise : savoir-faire, moyens humains, techniques et financiers, image, clients, outils numériques existants. Le <strong>diagnostic externe</strong> porte sur le marché, la concurrence, les tendances et la réglementation ; on peut le structurer avec la grille <strong>PESTEL</strong> (politique, économique, socioculturel, technologique, écologique, légal).</p>
<h3>Étape 2 : la matrice SWOT</h3>
<p>La matrice SWOT (en français <strong>FFOM</strong> : forces, faiblesses, opportunités, menaces) croise ces deux diagnostics. Forces et faiblesses sont <strong>internes</strong> (l'entreprise peut agir dessus) ; opportunités et menaces sont <strong>externes</strong> (elle doit s'y adapter). « La concurrence est forte » est donc une menace, pas une faiblesse.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Forces (internes, positives)</th><th>Faiblesses (internes, négatives)</th></tr>
<tr><td>Fromager affineur reconnu, 40 références au lait cru, conseils personnalisés ; clientèle fidèle ; avis clients très positifs en boutique ; nouvelle identité visuelle réalisée par l'Atelier Pixelune</td><td>Aucune boutique en ligne ; page Facebook publiée deux fois par an ; pas de fichier clients exploitable (pas de consentement recueilli) ; une seule personne disponible pour le numérique, quelques heures par semaine ; budget publicitaire faible</td></tr>
<tr><th>Opportunités (externes, positives)</th><th>Menaces (externes, négatives)</th></tr>
<tr><td>Habitude prise du retrait en magasin et de la commande locale ; demande de plateaux pour les fêtes et pour les entreprises du secteur ; intérêt pour les produits de terroir et les circuits courts ; recherches locales sur mobile (« fromagerie près de moi »)</td><td>Rayons fromage à la coupe des grandes surfaces ; plateformes de livraison nationales ; produits périssables qui compliquent la livraison ; hausse des coûts d'emballage isotherme ; exigences légales sur les données personnelles</td></tr>
</table>
<p>La SWOT doit déboucher sur des <strong>orientations</strong> en croisant les cases : l'expertise de l'affineur (force) mise en avant pour capter les recherches locales (opportunité) ; un fichier clients constitué avec consentement lors des commandes en ligne ; le conseil personnalisé, absent en grande surface, comme argument face à la concurrence (menace).</p>
<h3>Étape 3 : l'analyse concurrentielle</h3>
<p>L'analyse concurrentielle compare l'entreprise à ses <strong>concurrents directs</strong> (autres fromageries) et <strong>indirects</strong> (grandes surfaces, sites nationaux). On observe uniquement ce qui est public : site, offre, prix, livraison, réseaux sociaux, avis Google, position sur les requêtes locales ; jamais de collecte de données sur leurs clients ni de fausse identité.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Fromagerie Belcourt</th><th>Concurrent A (fromagerie voisine, fictive)</th><th>Concurrent B (site national, fictif)</th></tr>
<tr><td>Boutique en ligne</td><td>Non (projet)</td><td>Oui, catalogue limité</td><td>Oui, 300 références</td></tr>
<tr><td>Fiche Google Business Profile</td><td>Existante, non optimisée</td><td>Complète, 120 avis</td><td>Sans objet</td></tr>
<tr><td>Point différenciant</td><td>Affinage maison, conseil</td><td>Prix bas</td><td>Choix, rapidité</td></tr>
</table>
<p>De cette grille, Inès tire un <strong>positionnement</strong> : « la fromagerie d'affineur du Nord-Essonne, qui conseille et livre local ». Ce positionnement guidera le ton des messages, les visuels et les mots-clés.</p>
<h4>À retenir</h4>
<ul>
<li>C5 vaut 8 heures dans le CCP2 ; le designer UI y conçoit les supports au service d'objectifs mesurables.</li>
<li>Le diagnostic distingue l'interne (forces, faiblesses) et l'externe (opportunités, menaces).</li>
<li>Une SWOT doit déboucher sur des orientations, pas rester une liste.</li>
<li>L'analyse concurrentielle s'appuie sur des informations publiques et aboutit à un positionnement clair.</li>
</ul>`,
  },
  {
    title: "2.2 – Objectifs SMART, cibles, personas et tunnel de conversion (AARRR)",
    content: `<h3>Des objectifs SMART</h3>
<p>Un objectif mal formulé ne peut pas être mesuré, donc ne peut pas être atteint ni manqué : on ne sait jamais si la campagne a fonctionné. La méthode <strong>SMART</strong> impose cinq qualités : être <strong>S</strong>pécifique, <strong>M</strong>esurable, <strong>A</strong>tteignable, <strong>R</strong>éaliste et <strong>T</strong>emporellement défini.</p>
<p>Exemple : « Être plus visibles sur internet » n'est pas SMART. La version SMART devient : « Obtenir <strong>150 commandes en ligne</strong> entre le 1er mars et le 31 mai, mesurées dans le back-office, avec un panier moyen d'au moins 35 € ». Objectif secondaire : « Recueillir 400 inscriptions à la newsletter avec consentement d'ici au 31 mai ».</p>
<h3>Cibles et personas</h3>
<p>La <strong>cible</strong> est le groupe que l'on veut toucher (âge, zone, comportement, besoins). Le <strong>persona</strong> en est un portrait fictif mais réaliste, construit à partir de données observées (entretiens, ventes, questions en boutique). Il aide à trancher : « Claire comprendrait-elle ce bouton ? ». Sans données, il devient un stéréotype : on indique ses sources.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Persona 1 : Claire, 38 ans</th><th>Persona 2 : Karim, 45 ans</th></tr>
<tr><td>Situation</td><td>Cadre, deux enfants, habite Juvisy, travaille à Paris</td><td>Responsable des services généraux d'une PME de Massy</td></tr>
<tr><td>Besoin</td><td>Commander le soir sur mobile et retirer le samedi sans attendre</td><td>Plateaux pour les pots de l'entreprise, facture, livraison à heure fixe</td></tr>
<tr><td>Message clé</td><td>« Le conseil du fromager, même en ligne »</td><td>« Des plateaux sur mesure livrés à l'heure, avec facture »</td></tr>
<tr><td>Sources</td><td>Questions fréquentes notées en boutique, 12 entretiens courts</td><td>Demandes reçues par téléphone sur un an</td></tr>
</table>
<p>Intégrez aussi dans vos personas des situations de handicap ou de contrainte : lecteur d'écran, zoom important, connexion lente, ancien téléphone.</p>
<h3>Le tunnel de conversion et le modèle AARRR</h3>
<p>Le <strong>tunnel de conversion</strong> (ou entonnoir) décrit les étapes que franchit une personne entre la découverte de la marque et l'action attendue. À chaque étape, une partie des visiteurs abandonne ; le travail du webmarketeur et du designer est de réduire ces pertes. Le modèle <strong>AARRR</strong>, proposé par l'investisseur Dave McClure et souvent appelé « métriques pirates », découpe le parcours en cinq étapes :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Question</th><th>Exemple Fromagerie Belcourt</th><th>Indicateur</th></tr>
<tr><td>Acquisition</td><td>Comment les visiteurs arrivent-ils ?</td><td>Recherche Google locale, publication Instagram, annonce</td><td>Visites par source, coût par visite</td></tr>
<tr><td>Activation</td><td>Vivent-ils une première expérience satisfaisante ?</td><td>Consultation d'une fiche produit, ajout au panier, inscription à la newsletter</td><td>Taux d'ajout au panier, taux d'inscription</td></tr>
<tr><td>Rétention</td><td>Reviennent-ils ?</td><td>Deuxième commande dans les 60 jours, abonnement « La boîte du mois »</td><td>Taux de réachat, taux de désabonnement</td></tr>
<tr><td>Recommandation (Referral)</td><td>En parlent-ils ?</td><td>Avis Google, partage d'une recette, parrainage</td><td>Nombre d'avis, commandes issues du parrainage</td></tr>
<tr><td>Revenu</td><td>Génèrent-ils du chiffre d'affaires ?</td><td>Commande payée, panier moyen</td><td>Chiffre d'affaires, panier moyen, marge</td></tr>
</table>
<p>Le designer UI agit à chaque étape : clarté de la page d'atterrissage (acquisition vers activation), simplicité du tunnel de commande (activation vers revenu), qualité de l'e-mail de confirmation et de l'espace client (rétention), facilité pour laisser un avis (recommandation).</p>
<p>Exemple : sur 4 000 visites mensuelles, 320 ajouts au panier mais seulement 80 paiements, soit un taux de conversion global de <strong>2 %</strong> et 75 % d'abandons entre le panier et le paiement. Plutôt que d'acheter plus de visites, Inès corrige d'abord cette étape : création de compte facultative, créneau de retrait et frais de livraison visibles dès le panier, formulaire accessible (étiquettes visibles, erreurs explicites). Avec 40 % de passage au lieu de 25 %, la boutique obtiendrait 128 commandes sans publicité supplémentaire.</p>
<h4>À retenir</h4>
<ul>
<li>Un objectif SMART est spécifique, mesurable, atteignable, réaliste et daté.</li>
<li>Un persona repose sur des données observées et sert à trancher des choix de contenu et d'interface.</li>
<li>AARRR : acquisition, activation, rétention, recommandation, revenu.</li>
<li>Avant d'acheter du trafic, on corrige l'étape du tunnel qui perd le plus de visiteurs.</li>
</ul>`,
  },
  {
    title: "2.3 – Plan de communication numérique et calendrier éditorial",
    content: `<h3>Du diagnostic au plan d'action</h3>
<p>Le <strong>plan de communication numérique</strong> rassemble dans un document unique : les objectifs, les cibles, le positionnement et le message, les leviers retenus, le calendrier, le budget, les responsabilités et les indicateurs de suivi. C'est le document que le client valide et que l'équipe consulte chaque semaine. Il doit tenir en quelques pages lisibles ; un plan de 60 pages que personne n'ouvre ne sert à rien.</p>
<h4>Le modèle POEM : médias payants, détenus et gagnés</h4>
<p>Pour choisir les leviers, on classe les canaux en trois familles : les <strong>médias détenus</strong> (owned : boutique en ligne, newsletter, compte Instagram, fiche Google), peu coûteux mais exigeants en régularité ; les <strong>médias payants</strong> (paid : Google Ads, publicités Meta, partenariat rémunéré), rapides mais qui s'arrêtent avec le budget ; les <strong>médias gagnés</strong> (earned : avis clients, article du journal local, partages), très crédibles mais peu maîtrisables.</p>
<p>Pour une petite entreprise, la priorité va aux médias détenus et au référencement local, peu coûteux et durables ; le payant sert à lancer, le gagné à rassurer.</p>
<h3>Le rétroplanning de lancement</h3>
<p>Le <strong>rétroplanning</strong> part de la date clé et remonte le temps. La boutique de la Fromagerie Belcourt ouvre le 1er mars :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Échéance</th><th>Action</th><th>Responsable</th></tr>
<tr><td>J-21</td><td>Optimisation de la fiche Google Business Profile, bannière cookies et mentions légales en place</td><td>Atelier Pixelune</td></tr>
<tr><td>J-14</td><td>Recette (tests) du tunnel de commande sur mobile et ordinateur, test d'accessibilité</td><td>Atelier Pixelune</td></tr>
<tr><td>J</td><td>Ouverture, e-mail de lancement aux inscrits, campagne Google Ads locale</td><td>Inès</td></tr>
<tr><td>J+15</td><td>Premier bilan chiffré et ajustements</td><td>Inès, M. Belcourt</td></tr>
</table>
<h3>Le calendrier éditorial</h3>
<p>Le <strong>calendrier éditorial</strong> planifie les contenus à publier : date, canal, thème, format, objectif, responsable, statut (idée, en rédaction, à valider, programmé, publié). Il évite les périodes vides puis les rafales de publications, et permet d'anticiper les temps forts : fêtes de fin d'année, Chandeleur, saison des raclettes, fête des pères, rentrée, jours fériés. Il s'organise en <strong>piliers de contenu</strong>, c'est-à-dire en grands thèmes récurrents.</p>
<ul>
<li><strong>Savoir-faire</strong> : vidéo courte de la cave d'affinage (acquisition).</li>
<li><strong>Conseil</strong> : carrousel « Composer un plateau pour 6 personnes » (activation).</li>
<li><strong>Produit</strong> : le fromage de la semaine, avec lien vers sa fiche (revenu).</li>
<li><strong>Communauté</strong> : recette d'une cliente publiée avec son accord écrit (recommandation).</li>
</ul>
<p>Chaque contenu suit la charte graphique, porte un texte alternatif (images) ou des sous-titres (vidéos), évite le texte important intégré seulement dans l'image, reste léger (recommandation du RGESN) et respecte le droit à l'image et les droits d'auteur.</p>
<h4>À retenir</h4>
<ul>
<li>Le plan de communication réunit objectifs, cibles, message, leviers, calendrier, budget, organisation, conformité et suivi.</li>
<li>Médias détenus, payants et gagnés se complètent ; une petite entreprise commence par les médias détenus et le local.</li>
<li>Le rétroplanning part de la date de lancement ; le calendrier éditorial s'organise en piliers de contenu.</li>
<li>Chaque contenu est accessible (texte alternatif, sous-titres) et léger.</li>
</ul>`,
  },
  {
    title: "2.4 – Le référencement naturel (SEO) : technique, contenu, netlinking et SEO local",
    content: `<h3>Comment fonctionne un moteur de recherche</h3>
<p>Le <strong>référencement naturel</strong> (SEO) améliore la position d'un site dans les résultats non payants. Le moteur <strong>explore</strong> les pages en suivant les liens, les <strong>indexe</strong>, puis les <strong>classe</strong> selon leur pertinence, leur qualité et l'expérience proposée. Le SEO repose sur la technique, le contenu et la popularité ; pour un commerce s'ajoute le <strong>SEO local</strong>.</p>
<h3>Pilier 1 : le SEO technique</h3>
<ul>
<li><strong>Exploration et indexation</strong> : robots.txt qui ne bloque pas les pages utiles, plan du site XML déclaré dans la Google Search Console, URL stables, redirections 301, balise canonical contre les doublons.</li>
<li><strong>HTTPS</strong> obligatoire, a fortiori pour une boutique en ligne.</li>
<li><strong>Compatibilité mobile</strong> : Google indexe en priorité la version mobile des pages. La boutique doit donc être pleinement utilisable sur téléphone.</li>
<li><strong>Performance et Core Web Vitals</strong> : Google utilise trois indicateurs d'expérience. Le LCP (Largest Contentful Paint, affichage du plus grand élément) doit rester sous 2,5 secondes ; l'INP (Interaction to Next Paint, réactivité aux interactions, qui a remplacé le FID en mars 2024) sous 200 millisecondes ; le CLS (Cumulative Layout Shift, stabilité visuelle) sous 0,1. Le designer y contribue directement : images compressées et dimensionnées, attributs width et height pour réserver la place, polices limitées, pas de carrousel lourd en haut de page.</li>
<li><strong>Structure sémantique</strong> : un seul titre h1 par page, une hiérarchie logique de titres, des liens explicites. Ces règles servent aussi l'accessibilité (RGAA 4.1, WCAG 2.2) : un site accessible est souvent mieux compris par les robots.</li>
<li><strong>Données structurées</strong> : un balisage schema.org au format JSON-LD aide le moteur à comprendre qu'une page décrit un produit, un commerce, une recette.</li>
</ul>
<h3>Pilier 2 : le contenu</h3>
<p>Le contenu répond à l'<strong>intention de recherche</strong> : informationnelle (« comment conserver un fromage au lait cru »), navigationnelle (« Fromagerie Belcourt horaires »), commerciale (« meilleur plateau de fromages pour un mariage ») ou transactionnelle (« commander plateau fromages Juvisy »). Les mots-clés partent des questions des clients, complétées par le planificateur de mots-clés de Google Ads ; on vise souvent la <strong>longue traîne</strong>, plus précise et moins concurrentielle.</p>
<ul>
<li><strong>Balise title</strong> (environ 55 à 60 caractères) : « Comté 24 mois affiné en cave – Fromagerie Belcourt Juvisy ».</li>
<li><strong>Meta description</strong> (environ 150 caractères) : elle ne classe pas directement la page mais influence le taux de clic.</li>
<li><strong>Un seul h1</strong>, un texte original (origine, goût, conservation, accords), des images nommées et décrites, des liens internes vers les pages liées.</li>
</ul>
<p>Google valorise les contenus <strong>utiles et fiables</strong>, écrits pour les personnes, et l'expérience, l'expertise, l'autorité et la fiabilité (E-E-A-T) : un article de l'affineur sur la conservation vaut mieux qu'un texte générique. Bourrage de mots-clés et contenus copiés ou produits en masse sans relecture sont à proscrire.</p>
<h3>Pilier 3 : la popularité et le netlinking</h3>
<p>Les <strong>liens entrants</strong> (backlinks) sont un signal de confiance : la qualité et la cohérence thématique comptent plus que la quantité. Pistes légitimes : annuaire des commerçants de la ville, office de tourisme, journal local, producteurs partenaires. L'achat de liens enfreint les règles anti-spam de Google et expose à une pénalité.</p>
<h3>Pilier 4 : le SEO local et Google Business Profile</h3>
<p>Pour « fromagerie près de moi » ou « fromager Juvisy », Google affiche des résultats locaux avec une carte, classés selon la <strong>pertinence</strong>, la <strong>distance</strong> et la <strong>notoriété</strong> (avis, liens, citations). La <strong>fiche Google Business Profile</strong> est l'outil central :</p>
<ul>
<li>nom exact de l'enseigne, sans ajout de mots-clés (le bourrage du nom est interdit par les consignes de Google) ;</li>
<li>catégorie principale précise (« Fromagerie ») et catégories secondaires pertinentes ;</li>
<li>adresse, téléphone, horaires à jour, y compris les horaires exceptionnels des jours fériés ;</li>
<li>lien vers la boutique en ligne et, si disponible, attributs « retrait en magasin » et « livraison » ;</li>
<li>réponse polie à <strong>tous</strong> les avis, positifs comme négatifs, sans révéler d'informations personnelles sur le client.</li>
</ul>
<p>La <strong>cohérence NAP</strong> (Name, Address, Phone) est essentielle : nom, adresse et téléphone doivent être identiques sur le site, la fiche Google, les annuaires et les réseaux sociaux. Concernant les avis, le droit français (article L111-7-2 du Code de la consommation) impose aux sites qui publient des avis d'indiquer s'ils sont contrôlés. Il est interdit de rédiger de faux avis, d'en acheter ou d'en faire écrire par des proches : c'est une pratique commerciale trompeuse.</p>
<h4>À retenir</h4>
<ul>
<li>Le SEO repose sur la technique, le contenu, la popularité, et pour un commerce sur le référencement local.</li>
<li>Core Web Vitals : LCP inférieur à 2,5 s, INP inférieur à 200 ms, CLS inférieur à 0,1 ; le designer en est largement responsable.</li>
<li>Un contenu répond à une intention de recherche et s'appuie sur une expertise réelle.</li>
<li>Google Business Profile complet, NAP cohérent, réponses à tous les avis, jamais de faux avis.</li>
</ul>`,
  },
  {
    title: "2.5 – Le référencement payant (SEA), les réseaux sociaux et la publicité sociale",
    content: `<h3>Le SEA : principe de Google Ads</h3>
<p>Le <strong>SEA</strong> (Search Engine Advertising) consiste à acheter des emplacements dans les résultats des moteurs. Sur Google Ads, l'annonceur choisit des <strong>mots-clés</strong>, rédige des annonces et fixe un budget quotidien ; à chaque recherche, une <strong>enchère</strong> a lieu. La position dépend du <strong>classement de l'annonce</strong> (Ad Rank) : enchère, qualité de l'annonce et de la page de destination, contexte de la recherche, éléments ajoutés (liens annexes, lieu, appel). On paie en général au clic (<strong>CPC</strong>).</p>
<p>Le <strong>niveau de qualité</strong> (Quality Score, de 1 à 10) combine taux de clic attendu, pertinence de l'annonce et expérience sur la page de destination. Une page lente ou hors sujet le dégrade : on paie plus cher pour une moins bonne position. Le designer agit donc directement sur le coût de la campagne.</p>
<p>Un compte s'organise en <strong>campagnes</strong> (objectif, budget, zone, stratégie d'enchères : par exemple « Recherche – Click and collect – 15 km autour de Juvisy »), divisées en <strong>groupes d'annonces</strong> thématiques (« Plateaux de fromages », « Fromagerie locale ») qui réunissent des mots-clés proches, des annonces et une page de destination dédiée.</p>
<h4>Les types de correspondance des mots-clés</h4>
<ul>
<li><strong>Requête large</strong> : l'annonce peut s'afficher pour des recherches liées au sens du mot-clé ; large portée, moins de contrôle.</li>
<li><strong>Expression exacte</strong> (mot-clé entre guillemets) : la recherche doit inclure le sens du mot-clé.</li>
<li><strong>Mot-clé exact</strong> (entre crochets) : la recherche doit avoir le même sens que le mot-clé.</li>
<li><strong>Mots-clés à exclure</strong> (négatifs) : empêchent l'affichage sur des recherches inutiles, par exemple « recette », « gratuit », « emploi », « fabrication industrielle ».</li>
</ul>
<h4>Les stratégies d'enchères</h4>
<p>En <strong>CPC manuel</strong>, l'annonceur fixe lui-même le maximum par clic, ce qui convient pour démarrer avec un petit budget. Les stratégies automatiques confient le réglage à Google : <strong>Maximiser les clics</strong> (trafic), <strong>Maximiser les conversions</strong>, <strong>CPA cible</strong> (coût moyen par acquisition visé) et <strong>ROAS cible</strong> (retour sur dépenses publicitaires visé).</p>
<p>Les stratégies automatiques ont besoin de données de conversion : Inès commence en CPC manuel ou en « Maximiser les clics » plafonné, puis passe à « Maximiser les conversions » quand assez de commandes sont enregistrées. Ce suivi dépend du consentement aux cookies (section 2.7) ; depuis mars 2024, Google impose le mode Consentement v2 aux annonceurs qui ciblent l'Espace économique européen.</p>
<h4>Rédiger une annonce responsive</h4>
<p>L'annonce responsive sur le Réseau de Recherche accepte jusqu'à 15 titres de 30 caractères et 4 descriptions de 90 caractères ; Google combine les éléments. Exemples :</p>
<ul>
<li>Titres : « Fromagerie Belcourt Juvisy » ; « Plateaux de fromages sur mesure » ; « Retrait en 2 h en boutique » ; « Affinage dans notre cave ».</li>
<li>Description : « Commandez en ligne vos fromages affinés par notre fromager. Retrait à Juvisy ou livraison locale. »</li>
</ul>
<p>Chaque promesse doit être vraie et vérifiable (délai de retrait réellement tenu, zone de livraison réelle) : une annonce trompeuse est une pratique commerciale trompeuse au sens du Code de la consommation. La page de destination reprend le message de l'annonce et propose une action unique et visible.</p>
<h3>Les réseaux sociaux</h3>
<p>Chaque réseau a son public, ses formats et ses usages. On ne publie pas partout : on choisit les réseaux où se trouvent les personas et que l'équipe peut animer régulièrement.</p>
<p>Pour la fromagerie : <strong>Instagram</strong> (savoir-faire et produits en vidéos verticales et carrousels, persona Claire), <strong>Facebook</strong> (communauté locale, événements en boutique) et <strong>LinkedIn</strong> (offre plateaux entreprises via le profil du gérant, persona Karim).</p>
<p>L'<strong>animation de communauté</strong> comprend la publication, la réponse aux messages, la modération et la veille. Un commentaire négatif appelle une réponse factuelle et courtoise, puis une proposition d'échanger en privé.</p>
<h3>La publicité sociale (social ads)</h3>
<p>Les régies publicitaires des réseaux (par exemple le gestionnaire de publicités de Meta pour Facebook et Instagram) permettent de diffuser des contenus sponsorisés auprès d'un public choisi selon la zone, l'âge, les centres d'intérêt déduits ou la ressemblance avec des clients existants. On choisit d'abord l'objectif de la campagne (notoriété, trafic, interactions, prospects, ventes), puis l'audience, les emplacements, le budget et les créations.</p>
<ul>
<li>Le ciblage par données sensibles (santé, religion, orientation, opinions) est interdit ou fortement restreint par les régies et par le RGPD ; le Règlement sur les services numériques (DSA) interdit en outre aux très grandes plateformes la publicité ciblée fondée sur le profilage des mineurs et sur les données sensibles.</li>
<li>Le pixel de suivi ou l'API de conversions d'une régie ne doit collecter de données qu'après le consentement de l'internaute.</li>
<li>Toute publicité doit être identifiable comme telle (article 20 de la LCEN) : les plateformes ajoutent la mention « Sponsorisé ».</li>
</ul>
<h4>À retenir</h4>
<ul>
<li>Le classement d'une annonce Google dépend de l'enchère, de la qualité, du contexte et des éléments ajoutés ; la page d'atterrissage pèse sur le coût.</li>
<li>Types de correspondance et mots-clés à exclure contrôlent la diffusion ; les enchères automatiques exigent un suivi des conversions fiable.</li>
<li>On choisit les réseaux selon les personas et la capacité d'animation.</li>
<li>Publicité identifiable, pixel soumis au consentement, aucun ciblage sur des données sensibles.</li>
</ul>`,
  },
  {
    title: "2.6 – L'e-mailing et le marketing d'influence : efficacité et cadre légal",
    content: `<h3>L'e-mailing, un média détenu très rentable</h3>
<p>L'e-mail est un levier majeur de <strong>rétention</strong>, indépendant des algorithmes. Les <strong>e-mails transactionnels</strong> (confirmation de commande, avis de retrait) sont nécessaires au contrat ; les <strong>e-mails marketing</strong> (newsletter, promotions) relèvent de la prospection et du consentement.</p>
<h3>Le consentement : RGPD et LCEN</h3>
<p>La loi pour la confiance dans l'économie numérique (<strong>LCEN</strong>) du 21 juin 2004 a introduit dans le Code des postes et des communications électroniques l'<strong>article L34-5</strong>, qui encadre la prospection par voie électronique. Combiné au RGPD, il fixe les règles suivantes :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Situation</th><th>Règle</th><th>Exemple Fromagerie Belcourt</th></tr>
<tr><td>Prospection d'un particulier (B2C)</td><td>Consentement préalable, libre, spécifique, éclairé et univoque (opt-in) ; case non précochée</td><td>Case « J'accepte de recevoir la newsletter de la Fromagerie Belcourt (une à deux fois par mois) » non cochée par défaut</td></tr>
<tr><td>Client existant, produits ou services analogues</td><td>Exception : prospection possible sans consentement préalable si le client a été informé et pouvait s'y opposer simplement lors de la collecte, et à chaque message</td><td>Un client qui a commandé un plateau peut recevoir l'offre plateaux de Noël, s'il a pu refuser lors de la commande</td></tr>
<tr><td>Prospection d'un professionnel (B2B)</td><td>Information préalable et droit d'opposition ; le message doit concerner la profession de la personne</td><td>Offre plateaux entreprises envoyée à l'adresse professionnelle d'un responsable des services généraux</td></tr>
</table>
<p>Le formulaire informe la personne (article 13 du RGPD : responsable, finalité, durée de conservation, droits, réclamation auprès de la CNIL) par une mention courte et un lien vers la politique de confidentialité. La CNIL recommande de supprimer les données d'un prospect inactif <strong>trois ans</strong> après son dernier contact. L'entreprise doit pouvoir <strong>prouver</strong> le consentement (date, formulaire, texte affiché).</p>
<p>Sont interdits : l'achat ou la location d'un fichier d'adresses de particuliers sans consentement valable à la prospection par le nouvel expéditeur, la case précochée, le consentement « forcé » (inscription à la newsletter imposée pour passer commande), le jeu concours dont la participation vaut inscription sans case distincte.</p>
<h3>La désinscription</h3>
<p>Le lien de désinscription doit être visible, fonctionner en un ou deux clics, sans obligation de se connecter ni de justifier son choix, et la demande doit être prise en compte rapidement. Depuis février 2024, Gmail et Yahoo exigent en outre des expéditeurs en grand volume une désinscription en un clic.</p>
<h3>La délivrabilité</h3>
<p>La <strong>délivrabilité</strong> est la capacité d'un e-mail à arriver en boîte de réception et non dans les indésirables. Elle repose sur :</p>
<ul>
<li>l'<strong>authentification du domaine</strong> : enregistrements DNS SPF (serveurs autorisés), DKIM (signature) et DMARC (politique en cas d'échec) ;</li>
<li>la <strong>réputation</strong> : n'écrire qu'aux personnes qui l'ont demandé, retirer les adresses invalides et les inactifs ;</li>
<li>le <strong>contenu</strong> : objet honnête, équilibre texte et images, version texte.</li>
</ul>
<p>Exemple d'enregistrements DNS (le domaine et le service d'envoi sont fictifs ; les valeurs exactes sont fournies par le prestataire d'e-mailing) :</p>
<pre><code>fromagerie-belcourt.fr.        TXT  "v=spf1 include:_spf.prestataire-exemple.fr ~all"
_dmarc.fromagerie-belcourt.fr. TXT  "v=DMARC1; p=none; rua=mailto:dmarc@fromagerie-belcourt.fr"</code></pre>
<h3>Concevoir une newsletter accessible</h3>
<p>Le designer prévoit un objet court et concret, une colonne lisible sur mobile, du vrai texte HTML plutôt qu'une grande image (bloquée par certaines messageries et illisible par un lecteur d'écran), un texte alternatif pour chaque image, un contraste d'au moins 4,5 pour 1, des liens explicites (« Voir les plateaux de mars » plutôt que « Cliquez ici »), un bouton d'action principal unique, des images légères (écoconception) et des liens suivis par paramètres UTM (utm_source=newsletter, utm_medium=email, utm_campaign=mars) pour mesurer leur effet.</p>
<h3>Le marketing d'influence et la loi du 9 juin 2023</h3>
<p>La <strong>loi n° 2023-451 du 9 juin 2023</strong> encadre l'influence commerciale. L'influenceur y est défini comme une personne qui, contre rémunération ou avantage en nature (produits offerts), mobilise sa notoriété pour promouvoir des biens ou services. Principales règles :</p>
<ul>
<li><strong>transparence</strong> : mention « Publicité » ou « Collaboration commerciale » claire et visible pendant toute la promotion ;</li>
<li><strong>images</strong> : mention « Image retouchée » (silhouette ou visage retouché) ou « Image virtuelle » (généré, notamment par IA) ;</li>
<li><strong>contrat écrit</strong> obligatoire au-delà d'un montant fixé par décret ; <strong>responsabilité solidaire</strong> de l'annonceur, de l'agence et de l'influenceur ;</li>
<li><strong>promotions interdites ou encadrées</strong> : chirurgie et médecine esthétiques, abstention thérapeutique, produits de nicotine, certains produits financiers, vente d'animaux ; l'alcool reste soumis à la loi Évin ;</li>
<li><strong>contrôles</strong> de la DGCCRF et sanctions pénales.</li>
</ul>
<p>Application : Inès propose un partenariat avec une créatrice de contenu culinaire de l'Essonne (fictive), rémunérée et recevant une boîte de fromages. Le contrat écrit fixe le contenu, les dates, la mention « Collaboration commerciale » visible pendant toute la vidéo et les droits de réutilisation. Un accord avec un vin imposerait de respecter la loi Évin ; Inès recommande plutôt un accord avec un pain ou des fruits locaux. Le certificat de l'influence responsable de l'ARPP est un gage de sérieux chez un créateur.</p>
<h4>À retenir</h4>
<ul>
<li>Prospection B2C par e-mail : consentement préalable, sauf exception des clients existants pour des produits analogues ; B2B : information et droit d'opposition.</li>
<li>Désinscription simple, gratuite, dans chaque message ; preuve du consentement conservée.</li>
<li>Délivrabilité : SPF, DKIM, DMARC, liste propre, contenu honnête.</li>
<li>Influence : mention « Publicité » ou « Collaboration commerciale », contrat écrit, produits interdits, responsabilité solidaire.</li>
</ul>`,
  },
  {
    title: "2.7 – Mesurer : KPI, tableau de bord, Google Analytics 4, Matomo, cookies et budget",
    content: `<h3>Des indicateurs clés de performance (KPI)</h3>
<p>Un <strong>KPI</strong> (Key Performance Indicator) est un indicateur directement relié à un objectif SMART. On évite les <strong>indicateurs de vanité</strong> (nombre d'abonnés, mentions « J'aime ») lorsqu'ils ne disent rien des ventes : 5 000 abonnés qui n'achètent jamais valent moins que 300 abonnés locaux qui commandent. Principaux KPI webmarketing et leurs formules :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>KPI</th><th>Formule</th><th>Exemple</th></tr>
<tr><td>Taux de clic (CTR)</td><td>Clics / impressions x 100</td><td>120 clics / 4 000 impressions = 3 %</td></tr>
<tr><td>Taux de conversion</td><td>Conversions / sessions x 100</td><td>80 commandes / 4 000 sessions = 2 %</td></tr>
<tr><td>Coût par acquisition (CPA)</td><td>Dépense / conversions</td><td>300 € / 25 commandes = 12 €</td></tr>
<tr><td>Panier moyen</td><td>Chiffre d'affaires / nombre de commandes</td><td>3 200 € / 80 = 40 €</td></tr>
<tr><td>ROAS</td><td>Chiffre d'affaires attribué / dépense publicitaire</td><td>1 200 € / 300 € = 4</td></tr>
</table>
<p>Attention : un ROAS de 4 signifie 4 € de chiffre d'affaires pour 1 € de publicité, pas 4 € de bénéfice. Si la marge brute est de 35 %, 1 200 € de chiffre d'affaires dégagent 420 € de marge, soit 120 € après les 300 € de publicité. Il faut toujours raisonner en marge.</p>
<h3>Les outils de mesure</h3>
<p><strong>Google Analytics 4 (GA4)</strong> repose sur un modèle d'<strong>événements</strong> : chaque interaction (page vue, défilement, clic, ajout au panier, achat) est un événement, et les événements importants sont marqués comme conversions (appelées « événements clés »). Pour une boutique, on utilise les événements recommandés de commerce électronique : view_item, add_to_cart, begin_checkout, purchase.</p>
<p><strong>Matomo</strong> est une solution libre, hébergeable en Europe. Correctement configuré, il peut bénéficier de l'<strong>exemption de consentement</strong> de la CNIL pour la mesure d'audience : finalité limitée à la fréquentation pour l'éditeur, pas de recoupement ni de transmission à des tiers, IP anonymisée, traceurs de 13 mois au plus, données conservées 25 mois au plus. GA4, qui transmet les données à Google, nécessite en principe le <strong>consentement</strong> préalable.</p>
<h3>La bannière de cookies conforme aux règles de la CNIL</h3>
<p>L'article 82 de la loi Informatique et Libertés impose le consentement préalable avant de déposer ou lire des traceurs non essentiels (publicité, mesure d'audience non exemptée, partage sur les réseaux sociaux). La CNIL a précisé les règles dans ses lignes directrices et sa recommandation du 17 septembre 2020. Le designer UI conçoit la bannière ; il doit donc connaître ces exigences :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Exigence</th><th>Traduction dans l'interface</th></tr>
<tr><td>Refuser aussi facilement qu'accepter</td><td>Un bouton « Tout refuser » au même niveau et de même apparence que « Tout accepter », dès le premier écran</td></tr>
<tr><td>Consentement préalable</td><td>Aucun traceur soumis à consentement déposé avant le clic ; poursuivre la navigation ne vaut pas accord</td></tr>
<tr><td>Consentement éclairé et spécifique</td><td>Finalités décrites simplement, possibilité de choisir finalité par finalité, liste des partenaires accessible</td></tr>
<tr><td>Pas de cases précochées ni de design trompeur</td><td>Pas de couleur vive sur « Accepter » et de lien gris pâle pour « Refuser », pas de fermeture qui vaudrait acceptation</td></tr>
<tr><td>Retrait aussi simple que le don</td><td>Lien « Gérer mes cookies » accessible en permanence, par exemple en pied de page</td></tr>
<tr><td>Durée</td><td>Choix conservé une durée raisonnable (la CNIL recommande de le redemander après environ six mois)</td></tr>
<tr><td>Accessibilité</td><td>Bannière utilisable au clavier, focus visible, lisible par un lecteur d'écran, contraste suffisant, ne bloque pas l'accès au lien vers la politique de confidentialité</td></tr>
</table>
<p>La CNIL a lourdement sanctionné des acteurs dont le refus était plus compliqué que l'acceptation. Inès vérifie aussi, avec les outils de développement du navigateur, qu'aucun traceur publicitaire n'est déposé après « Tout refuser ».</p>
<h3>Le tableau de bord</h3>
<p>Le <strong>tableau de bord</strong> rassemble sur une page les KPI utiles à la décision. Il rappelle l'objectif, compare le réalisé à la cible, utilise des graphiques simples (courbes pour l'évolution, barres pour comparer les canaux) et ne fait jamais reposer une alerte sur la seule couleur (critère d'accessibilité).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>KPI (mars)</th><th>Cible</th><th>Réalisé</th><th>Écart</th><th>Décision</th></tr>
<tr><td>Commandes en ligne</td><td>50</td><td>42</td><td>-16 %</td><td>Corriger l'étape panier, relance e-mail des paniers abandonnés pour les clients ayant consenti</td></tr>
<tr><td>Panier moyen</td><td>35 €</td><td>41 €</td><td>+17 %</td><td>Maintenir la mise en avant des plateaux</td></tr>
<tr><td>CPA Google Ads</td><td>12 €</td><td>17 €</td><td>+42 %</td><td>Ajouter des mots-clés à exclure, améliorer la page plateaux</td></tr>
</table>
<h3>Construire le budget</h3>
<p>Le budget distingue les <strong>dépenses média</strong>, les <strong>outils</strong> (e-mailing, gestion du consentement, boutique), la <strong>production</strong> (photos, vidéos, influence) et le <strong>temps</strong>. On le construit à partir de l'objectif : 25 commandes Google Ads avec un CPA cible de 12 € demandent environ 300 € par mois. On garde 10 à 15 % de réserve pour les tests et on suit la saisonnalité (fêtes de fin d'année).</p>
<h4>À retenir</h4>
<ul>
<li>Un KPI est relié à un objectif ; on raisonne en marge, pas seulement en chiffre d'affaires.</li>
<li>GA4 mesure des événements ; Matomo bien configuré peut être exempté de consentement selon la CNIL, GA4 en principe non.</li>
<li>Bannière de cookies : refuser aussi simple qu'accepter, rien avant le choix, retrait possible à tout moment, interface accessible.</li>
<li>Le tableau de bord compare réalisé et cible et conduit à des décisions ; le budget couvre média, outils, production et temps.</li>
</ul>`,
  },
  {
    title: "2.8 – Exercice pratique corrigé : lancer la boutique en ligne de la Fromagerie Belcourt (sur 20 points)",
    content: `<h3>Énoncé</h3>
<p>Vous êtes Inès, UI designer à l'Atelier Pixelune. La Fromagerie Belcourt (Juvisy-sur-Orge) ouvre sa boutique en ligne le 1er mars : retrait en magasin et livraison dans un rayon de 15 km, plateaux de fromages, abonnement « La boîte du mois ». Données disponibles :</p>
<ul>
<li>budget publicitaire total de 1 200 € pour mars, avril et mai ; panier moyen attendu de 40 € ; marge brute moyenne de 35 % ;</li>
<li>18 avis Google (note 4,7), une page Facebook de 600 abonnés publiée deux fois par an, pas de compte Instagram actif ;</li>
<li>environ 900 clients par mois en boutique, aucun fichier e-mail ;</li>
<li>une personne en boutique peut consacrer 3 heures par semaine au numérique ;</li>
<li>le gérant voudrait « acheter un fichier de 10 000 adresses e-mail de l'Essonne pour annoncer l'ouverture » et « mettre un grand bouton Accepter sur les cookies et un petit lien pour le reste, comme tout le monde ».</li>
</ul>
<p>Travail demandé :</p>
<ol>
<li>Rédigez une matrice SWOT de deux éléments par case. (3 points)</li>
<li>Formulez deux objectifs SMART. (2 points)</li>
<li>Choisissez trois leviers prioritaires et justifiez-les au regard des moyens. (3 points)</li>
<li>Proposez une répartition du budget de 1 200 € et calculez le nombre de commandes nécessaire pour que la publicité soit couverte par la marge. (3 points)</li>
<li>Répondez au gérant sur ses deux demandes en citant les règles applicables. (4 points)</li>
<li>Proposez cinq KPI pour le tableau de bord, reliés aux étapes AARRR. (3 points)</li>
<li>Présentez trois actions de SEO local. (2 points)</li>
</ol>
<h3>Corrigé</h3>
<h4>1. SWOT (3 points)</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Forces</th><th>Faiblesses</th></tr>
<tr><td>Savoir-faire d'affineur et conseil ; bonne réputation (note 4,7) et 900 clients par mois en boutique</td><td>Aucun fichier e-mail ni présence sociale active ; 3 heures par semaine seulement pour le numérique</td></tr>
<tr><th>Opportunités</th><th>Menaces</th></tr>
<tr><td>Habitude du retrait en magasin et des achats locaux ; demande de plateaux pour les fêtes et les entreprises</td><td>Grandes surfaces et sites nationaux ; produits périssables et coût de la livraison</td></tr>
</table>
<p>Barème : 0,75 point par case correcte, à condition que l'élément soit bien classé (interne ou externe). Une menace placée en faiblesse ne rapporte rien.</p>
<h4>2. Objectifs SMART (2 points)</h4>
<ul>
<li>« Enregistrer 150 commandes en ligne entre le 1er mars et le 31 mai, mesurées dans le back-office, avec un panier moyen d'au moins 40 €. »</li>
<li>« Recueillir 400 inscriptions à la newsletter avec consentement d'ici au 31 mai, grâce au formulaire du site et au QR code en caisse. »</li>
</ul>
<p>Barème : 1 point par objectif complet (chiffre, indicateur, outil ou source, échéance, cohérence avec les moyens). 0,5 point si un élément manque.</p>
<h4>3. Trois leviers prioritaires (3 points)</h4>
<ul>
<li><strong>SEO local et Google Business Profile</strong> : gratuit, durable, cible exactement les recherches « fromagerie Juvisy » ; la bonne note existante est un atout à faire fructifier.</li>
<li><strong>E-mailing construit à partir de la clientèle en boutique</strong> : 900 clients par mois sont un vivier ; un QR code et une offre de bienvenue permettent de recueillir des consentements valables. C'est le levier de rétention le moins cher.</li>
<li><strong>Google Ads local de recherche</strong> : capte une demande existante (« plateau fromage Juvisy ») avec un petit budget maîtrisé et mesurable, surtout pour lancer la boutique.</li>
</ul>
<p>Instagram peut venir en complément à faible fréquence (une publication par semaine), mais avec 3 heures hebdomadaires, multiplier les réseaux serait irréaliste. Barème : 1 point par levier pertinent et justifié par les moyens ou les cibles.</p>
<h4>4. Budget et seuil de rentabilité publicitaire (3 points)</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Poste</th><th>Montant</th><th>Justification</th></tr>
<tr><td>Google Ads recherche locale</td><td>600 €</td><td>200 € par mois, renforcé si le CPA est bon</td></tr>
<tr><td>Publicité Meta de lancement</td><td>250 €</td><td>Notoriété locale lors de l'ouverture et avant la fête des pères</td></tr>
<tr><td>Partenariat avec une créatrice de contenu locale</td><td>200 €</td><td>Avec contrat et mention « Collaboration commerciale »</td></tr>
<tr><td>Réserve pour tests et ajustements</td><td>150 €</td><td>12,5 % du budget</td></tr>
<tr><td><strong>Total</strong></td><td><strong>1 200 €</strong></td><td></td></tr>
</table>
<p>Calcul : chaque commande dégage en moyenne 40 € x 35 % = <strong>14 € de marge brute</strong>. Pour couvrir 1 200 € de publicité, il faut 1 200 / 14 = 85,7, soit <strong>86 commandes</strong> attribuables aux actions payantes sur la période. Le CPA maximal acceptable pour ne pas perdre d'argent sur la première commande est donc de 14 €. Ce raisonnement est prudent : un client qui recommande ou s'abonne rapporte davantage (valeur vie client), ce qui peut justifier un CPA un peu plus élevé, à condition de mesurer le réachat.</p>
<p>Barème : 1 point pour une répartition cohérente qui totalise 1 200 €, 1 point pour la marge par commande, 1 point pour le nombre de commandes et l'interprétation du CPA maximal.</p>
<h4>5. Réponse au gérant (4 points)</h4>
<p><strong>Achat d'un fichier d'adresses</strong> : la prospection par e-mail de particuliers exige leur consentement préalable (article L34-5 du Code des postes et des communications électroniques, issu de la LCEN, et RGPD). Les personnes d'un fichier acheté n'ont pas consenti à recevoir les messages de la Fromagerie Belcourt ; l'envoi serait illégal, exposerait à une sanction de la CNIL, dégraderait la réputation du domaine d'envoi (plaintes pour spam, messages en indésirables) et nuirait à l'image de la boutique. Alternative : constituer son propre fichier avec une case non précochée, un QR code en caisse, un formulaire sur le site, une offre de bienvenue, une information RGPD claire et un lien de désinscription dans chaque e-mail.</p>
<p><strong>Bannière de cookies</strong> : selon les lignes directrices et la recommandation de la CNIL du 17 septembre 2020, refuser doit être aussi simple qu'accepter. Un grand bouton « Accepter » face à un petit lien est un design trompeur sanctionnable. Il faut deux boutons équivalents « Tout refuser » et « Tout accepter » dès le premier niveau, un choix par finalité, aucun traceur soumis à consentement avant le choix, et un lien permanent « Gérer mes cookies ». Option conseillée : une mesure d'audience Matomo configurée selon l'exemption de la CNIL, qui fonctionne même en cas de refus.</p>
<p>Barème : 2 points par demande (1 point pour la règle citée correctement, 1 point pour l'alternative conforme proposée).</p>
<h4>6. Cinq KPI reliés à AARRR (3 points)</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>KPI</th><th>Source</th></tr>
<tr><td>Acquisition</td><td>Sessions par canal et coût par clic</td><td>Outil d'analyse, Google Ads</td></tr>
<tr><td>Activation</td><td>Taux d'ajout au panier ; taux d'inscription à la newsletter</td><td>Outil d'analyse, plateforme d'e-mailing</td></tr>
<tr><td>Revenu</td><td>Nombre de commandes, panier moyen, CPA</td><td>Back-office de la boutique, Google Ads</td></tr>
<tr><td>Rétention</td><td>Taux de réachat à 60 jours ; abonnés « La boîte du mois »</td><td>Back-office</td></tr>
<tr><td>Recommandation</td><td>Nombre et note des avis Google</td><td>Google Business Profile</td></tr>
</table>
<p>Barème : 0,5 point par KPI pertinent et correctement rattaché (2,5 points), 0,5 point si aucun indicateur de vanité n'est retenu comme KPI principal.</p>
<h4>7. Trois actions de SEO local (2 points)</h4>
<ul>
<li>Compléter la fiche Google Business Profile : catégorie « Fromagerie », horaires y compris exceptionnels, lien vers la boutique, attributs retrait et livraison, photos récentes, une publication par semaine.</li>
<li>Assurer la cohérence NAP sur le site, la fiche, les annuaires de la ville et Facebook, et ajouter des données structurées schema.org de commerce sur la page de contact.</li>
<li>Solliciter loyalement des avis (carte remise avec les commandes, lien direct) et répondre à tous les avis ; jamais de faux avis ni d'avis récompensés.</li>
</ul>
<p>Barème : 2 points si trois actions pertinentes, 1 point pour deux actions.</p>
<p><strong>Total : 20 points</strong> (3 + 2 + 3 + 3 + 4 + 3 + 2). Seuil de maîtrise conseillé : 12 sur 20.</p>
<p>Lien avec l'examen : cet exercice reproduit le type de raisonnement attendu lors de l'entretien technique. Si vous présentez une interface de boutique ou de campagne dans votre projet, préparez une réponse en trois temps : l'objectif visé, la façon de le mesurer, les règles respectées (consentement, accessibilité, transparence publicitaire).</p>
<h4>À retenir</h4>
<ul>
<li>Une stratégie réaliste part des moyens disponibles : pour un petit commerce, SEO local, e-mailing avec consentement et petite campagne de recherche.</li>
<li>Le seuil de rentabilité publicitaire se calcule avec la marge par commande : budget divisé par marge unitaire.</li>
<li>Savoir dire non à un client en expliquant la règle et en proposant une alternative conforme fait partie du métier.</li>
<li>Chaque KPI se rattache à une étape du tunnel et conduit à une décision.</li>
</ul>`,
  },
];
