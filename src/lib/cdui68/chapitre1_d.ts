import type { CourseChapter } from "../courseContent";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 1 : sections 1.25 à 1.39 (C4, quiz, cas pratique et grille d'auto-évaluation du CCP1). */
export const SECTIONS_1_D: CourseChapter["sections"] = [
  {
    title: "1.25 – Créer des supports de communication : le brief, les cibles et les messages",
    content: `<h3>La compétence C4</h3>
<p>La compétence C4 « Créer des supports de communication » (7 heures) clôt le CCP1. Le concepteur designer UI produit aussi les supports qui accompagnent un produit numérique : imprimés (flyer, affiche, carte de visite, kakémono) ou diffusés à l'écran (newsletter, visuels pour les réseaux sociaux, présentation). Le jury attend qu'il parte d'une demande, choisisse les bons supports, respecte une charte et livre des fichiers techniquement conformes. Tout support commence par un <strong>brief</strong>.</p>
<h3>Le contenu d'un brief</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Question</th><th>Exemple Fromagerie Belcourt</th></tr>
<tr><td>Contexte et objectif</td><td>Que se passe-t-il, que doit faire le lecteur ?</td><td>Lancement de l'application de commande : la faire télécharger et obtenir une première commande avec retrait en boutique</td></tr>
<tr><td>Cible</td><td>À qui parle-t-on ? Habitudes, freins</td><td>Actifs pressés du quartier ; habitués du marché du samedi</td></tr>
<tr><td>Message et preuves</td><td>Une idée à retenir, pourquoi y croire ?</td><td>« Commandez la veille, récupérez sans attendre » ; fromages affinés sur place</td></tr>
<tr><td>Ton</td><td>Comment parle la marque ?</td><td>Chaleureux, gourmand, précis</td></tr>
<tr><td>Supports</td><td>Print, numérique, quantités, formats</td><td>Flyer A5, affiche A3, cartes de visite, kakémono, newsletter, publications</td></tr>
<tr><td>Contraintes</td><td>Charte, mentions, accessibilité, éco-conception</td><td>Nouvelle charte, prix TTC, papier recyclé</td></tr>
<tr><td>Budget, délais, validation</td><td>Combien, pour quand, qui valide ?</td><td>Impression livrée dix jours avant le lancement ; la gérante valide maquettes et BAT</td></tr>
</table>
<p>Si le client ne fournit pas de brief écrit, le designer le <strong>rédige</strong> après l'entretien et le fait valider : il devient la référence en cas de désaccord.</p>
<h3>Cible et message</h3>
<p>On ne communique pas « à tout le monde ». On décrit une cible principale, celle qui doit agir, en reprenant les <strong>personas</strong> construits pour l'interface (C2). « Claire, 42 ans, passe devant la boutique après sa fermeture » appelle un message sur le gain de temps ; « Marcel, 70 ans, client du samedi, peu à l'aise avec les applications » appelle un message rassurant et une aide en boutique.</p>
<p>Le message suit souvent le modèle <strong>AIDA</strong> (Attention, Intérêt, Désir, Action) :</p>
<ul>
<li><strong>accroche</strong> courte, lisible de loin : « Votre plateau prêt à 18 h » ;</li>
<li><strong>sous-titre</strong> qui précise la promesse ; <strong>corps</strong> de deux ou trois arguments ;</li>
<li><strong>un seul appel à l'action</strong>, visible : « Téléchargez l'appli », avec QR code ;</li>
<li><strong>signature</strong> : logo, adresse, horaires, site.</li>
</ul>
<h3>Choisir les supports</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Support</th><th>Usage</th><th>Limite</th></tr>
<tr><td>Flyer</td><td>Distribution en main, en boutique, en boîte aux lettres</td><td>Durée de vie courte</td></tr>
<tr><td>Affiche</td><td>Vitrine, lieux de passage</td><td>Lue en quelques secondes</td></tr>
<tr><td>Carte de visite</td><td>Contact, image de qualité</td><td>Peu de place</td></tr>
<tr><td>Kakémono</td><td>Marchés, salons</td><td>Coût ; message intemporel nécessaire</td></tr>
<tr><td>Newsletter</td><td>Fidélisation des inscrits</td><td>Consentement requis</td></tr>
<tr><td>Réseaux sociaux</td><td>Notoriété, communauté</td><td>Formats changeants, durée de vie de quelques heures</td></tr>
</table>
<h3>Application au fil rouge</h3>
<p>Après l'entretien avec la gérante, Inès rédige un brief d'une page : deux cibles, un message unique et un plan de supports (flyers A5, affiches A3 pour la vitrine, cartes de visite, kakémono pour le marché, newsletter, six publications). Toutes reprennent la charte définie en C1 et C2.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Pas de support sans brief écrit et validé.</li>
<li>Une cible concrète, un message principal, un seul appel à l'action.</li>
<li>Chaque support se choisit selon l'objectif et la cible.</li>
</ul></div>`,
  },
  {
    title: "1.26 – Préparer un fichier pour l'impression : formats, fond perdu, résolution, couleurs et PDF/X",
    content: `<h3>Les formats courants</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Support</th><th>Formats</th><th>Matière courante</th></tr>
<tr><td>Carte de visite</td><td>85 x 55 mm</td><td>Carton de 300 à 400 g/m²</td></tr>
<tr><td>Flyer</td><td>A6 (105 x 148 mm), A5 (148 x 210 mm), DL (99 x 210 mm)</td><td>135 à 170 g/m²</td></tr>
<tr><td>Affiche</td><td>A3 (297 x 420 mm), 40 x 60 cm, 120 x 176 cm</td><td>Papier affiche de 115 à 200 g/m²</td></tr>
<tr><td>Kakémono enrouleur</td><td>85 x 200 cm, 100 x 200 cm</td><td>Toile ou bâche ; gabarit du fabricant</td></tr>
</table>
<p>On travaille au <strong>format fini</strong> (après coupe), à l'échelle 1, sauf consigne contraire de l'imprimeur pour les très grands formats.</p>
<h3>Fond perdu, marge de sécurité, traits de coupe</h3>
<ul>
<li><strong>Fond perdu</strong> : tout élément qui touche le bord déborde au-delà du format fini, en général de <strong>3 mm</strong> par côté (davantage pour certains grands formats). Sans lui, un liseré blanc apparaît après la coupe.</li>
<li><strong>Marge de sécurité</strong> : textes, logo et QR code restent à <strong>3 à 5 mm</strong> au moins à l'intérieur du format fini ; sur un kakémono, le bas disparaît dans le pied enrouleur.</li>
<li><strong>Traits de coupe</strong> : repères hors format, ajoutés seulement si l'imprimeur les demande.</li>
</ul>
<h3>Résolution</h3>
<p>Une image matricielle imprimée doit avoir une <strong>résolution effective de 300 ppp</strong> à sa taille d'impression ; agrandie à 200 %, une image de 300 ppp n'en a plus que 150. Pour couvrir 154 x 216 mm (6,06 x 8,50 pouces), il faut environ 1 819 x 2 551 pixels. Grand format vu de loin : 100 à 150 ppp. Logo, pictogrammes et textes restent <strong>vectoriels</strong>.</p>
<h3>Couleurs : CMJN, profils ICC, tons directs</h3>
<p>L'écran affiche en <strong>RVB</strong> (synthèse additive) ; la quadrichromie dépose <strong>cyan, magenta, jaune et noir</strong> (synthèse soustractive), au gamut plus restreint. Règles :</p>
<ul>
<li>travailler avec le <strong>profil ICC</strong> demandé par l'imprimeur, qui décrit le couple papier et presse : « PSO Coated v3 » (FOGRA51) ou « Coated FOGRA39 » pour un couché, « PSO Uncoated v3 » (FOGRA52) pour un non couché ;</li>
<li>respecter le <strong>taux d'encrage maximal</strong> (somme des quatre encres), souvent autour de 300 % sur couché, moins sur non couché ;</li>
<li>composer les petits textes en <strong>noir seul</strong> (N100), réserver le <strong>noir enrichi</strong> (par exemple C40 M30 J30 N100) aux grands aplats ;</li>
<li>utiliser un <strong>ton direct</strong> (Pantone) quand une couleur de marque doit rester constante sur tous les supports.</li>
</ul>
<h3>Polices et PDF/X</h3>
<p>Les polices sont <strong>incorporées</strong> et leur <strong>licence</strong> autorise l'usage commercial (c'est le cas de la SIL Open Font License, pas toujours des polices « gratuites pour usage personnel »). Les normes <strong>PDF/X</strong> (ISO 15930) garantissent un fichier d'impression fiable :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Norme</th><th>Caractéristiques</th></tr>
<tr><td>PDF/X-1a</td><td>CMJN et tons directs seulement, transparences aplaties</td></tr>
<tr><td>PDF/X-3</td><td>Éléments RVB ou Lab admis avec leur profil ICC</td></tr>
<tr><td>PDF/X-4</td><td>Transparences et calques conservés, gestion ICC ; recommandée aujourd'hui par la plupart des imprimeurs</td></tr>
</table>
<p>La règle d'or : <strong>appliquer la fiche technique de l'imprimeur</strong>, demandée avant de commencer.</p>
<h3>Application au fil rouge</h3>
<p>L'imprimeur demande pour le flyer A5 un PDF/X-4, 3 mm de fond perdu sans traits de coupe, le profil PSO Uncoated v3 (papier recyclé non couché) et un taux d'encrage inférieur à 280 %. Inès remplace la photo du site (1 200 pixels de large) par l'original du photographe et compose les horaires en noir seul.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Format fini + fond perdu (3 mm en général), marge de sécurité de 3 à 5 mm.</li>
<li>300 ppp effectifs, vectoriel pour logos et textes.</li>
<li>CMJN avec le profil de l'imprimeur, taux d'encrage respecté, noir seul pour les petits textes.</li>
<li>Polices incorporées et sous licence ; export PDF/X selon la fiche technique.</li>
</ul></div>`,
  },
  {
    title: "1.27 – Les supports numériques : newsletter, visuels pour les réseaux sociaux, présentation",
    content: `<h3>La newsletter</h3>
<p>Une newsletter est un document HTML lu dans des dizaines de messageries qui interprètent le code de façon inégale. D'où les règles :</p>
<ul>
<li>largeur de <strong>600 à 640 px</strong>, une colonne, adaptation aux petits écrans ;</li>
<li>structure : en-tête avec logo, accroche, visuel, deux ou trois blocs, un bouton d'action, pied de page avec coordonnées et <strong>lien de désinscription</strong> ;</li>
<li>code en tableaux avec styles intégrés aux balises, ou modèles éprouvés de l'outil d'e-mailing (ou langage dédié comme MJML) ;</li>
<li>jamais tout le message dans une image (images souvent bloquées, méfiance des filtres anti-spam) ; texte alternatif sur chaque image ; poids léger ;</li>
<li>texte de 14 à 16 px minimum, contraste suffisant, bouton d'au moins 44 px de haut, liens explicites, rendu vérifié en mode sombre ;</li>
</ul>
<p><strong>Cadre légal</strong> : la prospection par courriel auprès de particuliers suppose leur <strong>consentement préalable</strong> (article L34-5 du Code des postes et des communications électroniques), sauf pour des clients existants à qui l'on propose des produits analogues et qui ont pu s'y opposer. Chaque message identifie l'expéditeur et offre une désinscription simple ; le RGPD s'applique au fichier (finalité, durée de conservation, droits).</p>
<h3>Les visuels pour les réseaux sociaux</h3>
<p>Les formats évoluent : on les vérifie dans les centres d'aide officiels avant chaque campagne. Valeurs couramment utilisées à la date de rédaction :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Usage</th><th>Format</th><th>Rapport</th></tr>
<tr><td>Publication carrée</td><td>1080 x 1080 px</td><td>1:1</td></tr>
<tr><td>Publication verticale Instagram ou Facebook</td><td>1080 x 1350 px (la grille du profil Instagram recadre en 3:4)</td><td>4:5</td></tr>
<tr><td>Story, Reel</td><td>1080 x 1920 px, haut et bas laissés libres pour l'interface</td><td>9:16</td></tr>
<tr><td>Image de lien partagé</td><td>environ 1200 x 630 px</td><td>1,91:1</td></tr>
</table>
<ul>
<li>travailler en <strong>sRGB</strong> (un fichier CMJN s'affiche avec des couleurs fausses), exporter en JPEG ou PNG ;</li>
<li>créer des <strong>modèles</strong> (grille, place du logo, styles de texte) pour produire vite des visuels cohérents ;</li>
<li>limiter le texte dans l'image et le rendre lisible sur téléphone, avec un contraste conforme aux WCAG ;</li>
<li>rédiger un <strong>texte alternatif</strong>, sous-titrer les vidéos, éviter les caractères « fantaisie » lus lettre par lettre par les lecteurs d'écran ;</li>
</ul>
<h3>La présentation</h3>
<ul>
<li>format <strong>16:9</strong> (1920 x 1080 px) ; <strong>une idée par diapositive</strong>, titre qui énonce le message ;</li>
<li><strong>masque</strong> qui porte la charte (polices, couleurs, logo, numérotation) ;</li>
<li>texte de 24 points minimum, contraste suffisant ;</li>
<li>fichier accessible : titres uniques, ordre de lecture, textes alternatifs, vérificateur d'accessibilité, export PDF balisé.</li>
</ul>
<h3>Application au fil rouge</h3>
<p>Inès crée dans Figma trois modèles pour la fromagerie : publication 1080 x 1350 (produit du moment), story 1080 x 1920 (rappel de commande avant le week-end), carré 1080 x 1080 (portrait d'un producteur). La newsletter de lancement n'est envoyée qu'aux clients de la carte de fidélité qui ont accepté de recevoir des nouvelles par courriel.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Newsletter : 600–640 px, une colonne, jamais tout en image, texte alternatif, bouton visible, désinscription.</li>
<li>Prospection par courriel des particuliers : consentement préalable (L34-5 CPCE) et RGPD.</li>
<li>Réseaux sociaux : sRGB, formats vérifiés (1:1, 4:5, 9:16), modèles, texte alternatif.</li>
<li>Présentation : 16:9, une idée par diapositive, masque de charte, fichier accessible.</li>
</ul></div>`,
  },
  {
    title: "1.28 – Mettre en page dans InDesign : document, gabarits, styles et assemblage",
    content: `<h3>Pourquoi un logiciel de mise en page</h3>
<p>Illustrator suffit pour une carte de visite. Dès qu'un document a plusieurs pages, beaucoup de texte ou des éléments répétés (dépliant, carte des fromages, catalogue), on utilise un logiciel de <strong>mise en page</strong> : InDesign, référence des studios, ou ses alternatives (Affinity, Scribus).</p>
<h3>Créer le document</h3>
<p>À la création, on règle le <strong>format fini</strong>, les <strong>pages en vis-à-vis</strong> (livret) ou non (flyer), les <strong>marges</strong>, les <strong>colonnes</strong> et leur gouttière, le <strong>fond perdu</strong> (3 mm). On ajoute une <strong>grille de ligne de base</strong> réglée sur l'interlignage du texte courant (par exemple 13 points pour un texte de 9,5 points) : les lignes des colonnes voisines s'alignent.</p>
<h3>Les gabarits (pages parents)</h3>
<p>Les <strong>gabarits</strong>, appelés <strong>pages parents</strong> dans les versions récentes, portent les éléments communs : logo, pied de page, folio automatique (Texte, Insérer un caractère spécial, Marques, Numéro de page actuel). Modifier le gabarit met à jour toutes les pages qui l'utilisent ; un gabarit peut hériter d'un autre.</p>
<h3>Les styles</h3>
<p>Un style mémorise des réglages sous un nom : le modifier met à jour tous les éléments concernés, comme les styles et composants d'un design system dans Figma (C2).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Style</th><th>Ce qu'il règle</th><th>Exemple Belcourt</th></tr>
<tr><td>Paragraphe</td><td>Police, corps, interlignage, alignement, espaces, césure, couleur</td><td>« Titre_fromage », « Texte_courant », « Prix »</td></tr>
<tr><td>Caractère</td><td>Quelques mots dans un paragraphe</td><td>« Lait_cru » en petites capitales</td></tr>
<tr><td>Objet</td><td>Fond, contour, habillage d'un bloc</td><td>« Pastille_promo »</td></tr>
<tr><td>Tableau et cellule</td><td>Bordures, fonds alternés</td><td>Tableau des prix au kilo</td></tr>
</table>
<p>Les <strong>styles imbriqués</strong> appliquent un style de caractère au début d'un paragraphe ; les <strong>styles GREP</strong> stylent automatiquement un motif (tous les prix, toutes les mentions « AOP »). On proscrit la <strong>mise en forme locale</strong> (signalée par un « + »).</p>
<h3>Typographie soignée</h3>
<ul>
<li>Espace insécable avant « : ; ! ? » et entre nombre et unité (« 24,90 € », « 250 g ») ; guillemets « » ; apostrophe typographique.</li>
<li>Césure maîtrisée, pas de veuves ni d'orphelines, gris typographique régulier.</li>
</ul>
<h3>Images, couleurs, contrôle</h3>
<ul>
<li>Les images importées restent des <strong>liens</strong> : le panneau Liens indique état, espace colorimétrique et <strong>résolution effective</strong>.</li>
<li>Le <strong>nuancier</strong> ne contient que les couleurs nommées de la charte.</li>
<li>Le <strong>contrôle en amont</strong> signale en direct images sous 300 ppp, polices manquantes, texte en excès.</li>
<li>L'<strong>aperçu des séparations</strong> vérifie chaque encre et le taux d'encrage total ; le mode Aperçu (touche W) masque cadres et repères.</li>
</ul>
<h3>Exporter et assembler</h3>
<p>L'export (Fichier, Exporter, Adobe PDF (impression)) part du paramètre prédéfini demandé, par exemple [PDF/X-4:2008], avec l'option d'utilisation des fonds perdus du document et les traits de coupe seulement s'ils sont demandés. L'<strong>assemblage</strong> réunit le document, les images liées, les polices (selon leur licence), un IDML et un PDF : c'est le dossier archivé ou transmis.</p>
<h3>Application au fil rouge</h3>
<p>Pour la carte des fromages de quatre pages A5, Inès crée un document en vis-à-vis, 12 mm de marges, 2 colonnes, grille de 13 points ; le gabarit « Intérieur » porte logo et folio. Quand la gérante demande la veille de l'impression de passer tous les prix en olive, Inès modifie un style au lieu de 64 prix.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Document au format fini avec marges, colonnes, fond perdu, grille de ligne de base.</li>
<li>Gabarits pour les éléments répétés, styles pour tout le reste, aucune mise en forme locale.</li>
<li>Liens contrôlés, nuancier de charte, contrôle en amont, export PDF/X, assemblage.</li>
</ul></div>`,
  },
  {
    title: "1.29 – La chaîne graphique, la relation avec l'imprimeur et le BAT",
    content: `<h3>Les étapes</h3>
<p><strong>Conception</strong> (brief, maquettes, validation) ; <strong>exécution</strong> (fichiers définitifs) ; <strong>prépresse</strong> chez l'imprimeur (contrôle, imposition de plusieurs exemplaires sur une feuille, épreuves, plaques) ; <strong>impression</strong> ; <strong>façonnage</strong> (coupe, rainage, pliage, reliure, pelliculage, vernis) ; <strong>livraison</strong> et contrôle.</p>
<h3>Les procédés</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Procédé</th><th>Principe</th><th>Adapté à</th></tr>
<tr><td>Offset</td><td>Plaques, calage coûteux puis coût unitaire faible</td><td>Grands tirages, qualité constante, tons directs</td></tr>
<tr><td>Numérique</td><td>Impression directe depuis le fichier</td><td>Petits tirages, délais courts, personnalisation</td></tr>
<tr><td>Grand format</td><td>Jet d'encre sur rouleaux ou plaques</td><td>Kakémonos, bâches, vitrophanies</td></tr>
</table>
<p>Notation : <strong>4/0</strong> quadrichromie au recto seul, <strong>4/4</strong> recto verso, <strong>1/0</strong> une couleur au recto.</p>
<h3>Papier et finitions</h3>
<ul>
<li><strong>Grammage</strong> (g/m²) : au-delà d'environ 170 g/m², un pli nécessite un <strong>rainage</strong>.</li>
<li><strong>Couché</strong> (mat, satiné, brillant) : couleurs éclatantes ; <strong>non couché</strong> (recyclé, offset) : rendu naturel, encre plus absorbée, profil différent.</li>
<li><strong>Finitions</strong> : pelliculage, vernis sélectif, dorure, découpe à la forme, préparées sur un calque séparé selon les consignes.</li>
</ul>
<h3>Travailler avec l'imprimeur</h3>
<ul>
<li>le contacter <strong>avant</strong> de commencer : gabarits (indispensables pour un kakémono ou un dépliant), fiche technique, délais ;</li>
<li>demander des <strong>devis comparables</strong> : format, quantité, papier, 4/0 ou 4/4, finitions, délai, livraison, épreuves incluses ;</li>
<li>signaler les particularités : ton direct, vernis, aplat noir.</li>
</ul>
<h3>Le BAT (bon à tirer)</h3>
<p>Le <strong>BAT</strong> est le document final que le client signe avec la mention « bon à tirer » et la date. Il autorise l'impression <strong>en l'état</strong> : les erreurs de contenu présentes sur le BAT signé (faute, mauvais téléphone, prix erroné) relèvent alors du client, l'imprimeur ayant reproduit fidèlement ce qui a été validé.</p>
<ul>
<li>Le <strong>BAT numérique</strong> (PDF) valide contenu, mise en page et coupe, <strong>pas les couleurs</strong>.</li>
<li>L'<strong>épreuve contractuelle couleur</strong>, imprimée sur un système étalonné avec une gamme de contrôle (Fogra ou Ugra), sert de référence couleur ; on la demande quand la couleur est critique, comme pour des photos de produits alimentaires.</li>
</ul>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Avant le BAT</th><th>Points à vérifier</th></tr>
<tr><td>Contenu</td><td>Orthographe, adresse, téléphone, horaires, prix, dates, mentions obligatoires</td></tr>
<tr><td>Liens</td><td>QR code scanné avec deux téléphones, adresse https testée</td></tr>
<tr><td>Technique</td><td>Fond perdu, marges, résolution, profil, encrage, noir des petits textes, polices, norme PDF</td></tr>
<tr><td>Charte et façonnage</td><td>Logo officiel, couleurs du nuancier ; sens de pliage, recto et verso</td></tr>
</table>
<h3>Application au fil rouge</h3>
<p>Inès envoie le BAT du flyer en demandant de vérifier particulièrement les horaires, le téléphone et le prix du plateau de lancement. La gérante corrige l'horaire du samedi. Pour l'affiche de vitrine, où la photo de fromages est déterminante, Inès commande une épreuve contractuelle.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Conception, exécution, prépresse, impression, façonnage, livraison.</li>
<li>Offset pour les grands tirages, numérique pour les petits ; 4/0, 4/4.</li>
<li>BAT signé = impression en l'état ; le PDF ne valide pas la couleur, l'épreuve contractuelle si.</li>
</ul></div>`,
  },
  {
    title: "1.30 – Mentions obligatoires et éco-conception des supports",
    content: `<h3>Les mentions à prévoir</h3>
<p>Le designer prévoit les mentions ; le client reste responsable de leur exactitude.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mention</th><th>Source</th><th>Application</th></tr>
<tr><td>Nom et adresse de l'imprimeur</td><td>Loi du 29 juillet 1881, article 2</td><td>Tout écrit rendu public ; les « ouvrages de ville ou bilboquets » (cartes de visite, faire-part) en sont dispensés</td></tr>
<tr><td>Prix</td><td>Code de la consommation</td><td>Prix TTC ; prix au kilo pour les produits vendus au poids</td></tr>
<tr><td>Réduction de prix</td><td>Code de la consommation, article L112-1-1</td><td>Prix de référence = prix le plus bas des 30 jours précédant la réduction ; dates et conditions</td></tr>
<tr><td>Alcool</td><td>Code de la santé publique (loi Évin)</td><td>Information objective et message sanitaire : « L'abus d'alcool est dangereux pour la santé, à consommer avec modération »</td></tr>
<tr><td>Langue française</td><td>Loi du 4 août 1994 (loi Toubon)</td><td>Expression étrangère traduite aussi lisiblement : « click and collect (retrait en boutique) »</td></tr>
<tr><td>Données personnelles</td><td>RGPD</td><td>Bulletin, jeu, carte de fidélité : information sur la finalité et les droits ; case de consentement non précochée</td></tr>
<tr><td>Tri du papier</td><td>Loi AGEC, filière des papiers</td><td>Signalétique de tri selon les règles en vigueur ; l'imprimeur et l'éco-organisme renseignent</td></tr>
</table>
<p>Autres points : l'affiche sur <strong>papier blanc</strong> est réservée aux actes de l'autorité publique (article 15 de la loi de 1881) ; « Ne pas jeter sur la voie publique » est une bonne pratique répandue, souvent exigée localement. Images, polices et musiques sont <strong>sous licence</strong>, et toute personne reconnaissable a donné son <strong>autorisation écrite</strong>.</p>
<h3>Un imprimé lisible par tous</h3>
<p>Corps suffisant (11 à 12 points pour un public âgé), contraste élevé, pas de texte important sur une photo chargée, information jamais portée par la seule couleur, langage clair. Un QR code mesure au moins 2 x 2 cm avec une zone blanche autour et s'accompagne de l'<strong>adresse en clair</strong>.</p>
<h3>L'éco-conception des imprimés</h3>
<p>Ordre de la démarche : <strong>réduire</strong>, <strong>mieux choisir</strong>, <strong>faciliter le recyclage</strong>.</p>
<ul>
<li><strong>Tirage ajusté</strong> au besoin réel, réimpression possible en numérique.</li>
<li><strong>Format standard</strong> qui s'impose sans chute sur la feuille de l'imprimeur.</li>
<li><strong>Papier</strong> recyclé ou certifié (FSC, PEFC), Écolabel européen, grammage juste nécessaire.</li>
<li><strong>Moins d'encre</strong> : éviter les grands aplats sombres, préférer les encres végétales proposées.</li>
<li><strong>Finitions</strong> : éviter pelliculage plastique et dorures qui gênent le recyclage.</li>
<li><strong>Imprimeur</strong> proche et labellisé (Imprim'Vert).</li>
</ul>
<p>Pour le numérique, le <strong>Référentiel général d'écoconception de services numériques (RGESN)</strong>, publié en 2024 par l'Arcep et l'Arcom avec l'ADEME et la DINUM, s'applique aussi aux visuels et aux courriels : images compressées et bien dimensionnées, pas de lecture automatique des vidéos, newsletters légères, envois raisonnables, listes nettoyées.</p>
<h3>Application au fil rouge</h3>
<p>Inès propose 1 200 flyers au lieu de 2 000, en numérique sur papier recyclé sans pelliculage, et remplace le fond brun plein par un fond crème avec un bandeau. Le kakémono ne porte ni date ni prix. Sur le flyer : imprimeur, prix TTC et au kilo, prix de référence de l'offre, traduction de « click and collect », message sanitaire près de l'accord fromage et vin, adresse web sous le QR code.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Imprimeur (loi de 1881), prix TTC et au kilo, prix de référence sur 30 jours, loi Évin, loi Toubon, RGPD, tri.</li>
<li>Droits sur images et polices ; autorisation des personnes photographiées.</li>
<li>Éco-conception : moins d'exemplaires, format standard, papier recyclé ou certifié, moins d'encre, pas de pelliculage inutile ; RGESN pour le numérique.</li>
</ul></div>`,
  },
  {
    title: "1.31 – Exercice corrigé : contrôler un flyer avant impression (sur 20)",
    content: `<h3>Énoncé</h3>
<p>Un stagiaire de l'Atelier Pixelune a exporté le flyer A5 recto de la fromagerie. Inès vous confie le contrôle avant envoi. Constats :</p>
<ol>
<li>Document de 148 x 210 mm ; la photo s'arrête au bord de la page.</li>
<li>Le téléphone est à 1,5 mm du bord inférieur.</li>
<li>La photo vient du site : 1 200 x 1 600 pixels, RVB, résolution effective d'environ 200 ppp.</li>
<li>Le logo est un JPEG de 400 pixels sur fond blanc rectangulaire.</li>
<li>Les mentions (7 points) sont en noir C75 M68 J67 N90.</li>
<li>Le bandeau brun C60 M70 J80 N90 totalise 300 % d'encre ; l'imprimeur limite à 280 %.</li>
<li>Export « plus petite taille de fichier » ; une police n'est pas incorporée.</li>
<li>« −20 % sur le comté 18 mois : 19,90 € le kg au lieu de 24,90 € » ; il était à 22,90 € il y a quinze jours.</li>
<li>« Click &amp; Collect » sans traduction ; « Accord parfait avec notre Chablis » sans autre mention.</li>
<li>QR code de 1 x 1 cm vers une adresse http, aucune adresse en clair ; imprimeur absent.</li>
</ol>
<h3>Consignes</h3>
<ol>
<li>Pour chaque constat, expliquez le risque et la correction.</li>
<li>Indiquez les réglages d'export pour un PDF/X-4, 3 mm de fond perdu, profil PSO Uncoated v3, sans traits de coupe.</li>
<li>Rédigez le message d'accompagnement du BAT (5 lignes maximum).</li>
</ol>
<h3>Corrigé</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Constat</th><th>Risque</th><th>Correction</th></tr>
<tr><td>1</td><td>Liseré blanc après coupe</td><td>Fond perdu de 3 mm, photo étendue jusqu'au repère (154 x 216 mm)</td></tr>
<tr><td>2</td><td>Chiffres rognés</td><td>Texte replacé à 5 mm au moins du bord fini</td></tr>
<tr><td>3</td><td>Image floue, couleurs modifiées</td><td>Original du photographe (au moins 1 819 x 2 551 px pour 154 x 216 mm à 300 ppp), contrôlé dans le profil de l'imprimeur ; à défaut, réduire la photo</td></tr>
<tr><td>4</td><td>Contours flous, rectangle blanc visible</td><td>Logo vectoriel officiel, version adaptée au fond</td></tr>
<tr><td>5</td><td>Défaut de repérage, texte baveux</td><td>Noir seul N100, corps porté à 8 points</td></tr>
<tr><td>6</td><td>Séchage, maculage, fichier refusé</td><td>Couleur redéfinie sous 280 %, vérifiée dans l'aperçu des séparations, ou bandeau allégé</td></tr>
<tr><td>7</td><td>Police de substitution, images dégradées</td><td>Export PDF/X-4, polices incorporées et sous licence</td></tr>
<tr><td>8</td><td>Pratique commerciale trompeuse</td><td>Prix de référence = plus bas des 30 jours, soit 22,90 € ; « 19,90 € le kg au lieu de 22,90 € » (environ −13 %), dates de l'offre</td></tr>
<tr><td>9</td><td>Loi Toubon, loi Évin</td><td>« Click and collect (commande en ligne, retrait en boutique) » ; message sanitaire et information objective</td></tr>
<tr><td>10</td><td>Code illisible, alerte de sécurité, exclusion ; mention manquante</td><td>QR code de 2 x 2 cm minimum vers une adresse https testée, adresse en clair ; « Imprimé par [nom, adresse] »</td></tr>
</table>
<p><strong>Export (consigne 2)</strong> : Exporter, Adobe PDF (impression) ; [PDF/X-4:2008] ; aucun repère, fonds perdus du document (3 mm) ; destination PSO Uncoated v3 (FOGRA52) en conservant les valeurs des éléments déjà en CMJN ; contrôle en amont sans erreur et encrage vérifié sous 280 % ; fichier « Belcourt_flyerA5_recto_BAT1.pdf ».</p>
<p><strong>Message de BAT (consigne 3)</strong> : « Bonjour Madame, voici le BAT du flyer A5 (1 200 exemplaires, papier recyclé). Merci de vérifier l'adresse, le téléphone, les horaires, le prix de l'offre et ses dates. Les couleurs à l'écran ne sont pas contractuelles. Si tout est exact, renvoyez ce fichier avec la mention « bon à tirer », la date et votre signature : le flyer sera imprimé en l'état. »</p>
<h3>Barème (sur 20 points)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Constats 1 et 2 : fond perdu, marge de sécurité, valeurs</td><td>2</td></tr>
<tr><td>Constat 3 : résolution justifiée, solution réaliste</td><td>2</td></tr>
<tr><td>Constats 4 et 7 : logo vectoriel, PDF/X, polices</td><td>2</td></tr>
<tr><td>Constats 5 et 6 : noir seul, encrage corrigé et vérifié</td><td>3</td></tr>
<tr><td>Constat 8 : prix de référence et calcul exacts</td><td>2</td></tr>
<tr><td>Constats 9 et 10 : lois Toubon et Évin, QR code, imprimeur</td><td>4</td></tr>
<tr><td>Consigne 2 : réglages d'export complets</td><td>3</td></tr>
<tr><td>Consigne 3 : message de BAT clair et complet</td><td>2</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<p>16 et plus : acquis ; 12 à 15 : à consolider ; moins de 12 : relire les sections 1.26 à 1.35.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Grille de contrôle : format et fond perdu, marges, images, logo, couleurs et encrage, polices, norme PDF, contenu, mentions, liens.</li>
<li>Les erreurs de contenu engagent le client autant que les erreurs techniques.</li>
</ul></div>`,
  },
  {
    title: "1.32 – Quiz du chapitre 1",
    content: `<p>Quinze questions sur les compétences C1 à C4, une seule bonne réponse par question. Le corrigé détaillé suit la dernière question.</p>
<h4>Question 1 (C1)</h4>
<p>Le logo de la fromagerie servira du favicon à la bâche de 2 mètres. Sous quelle forme le livrer en priorité ?</p>
<p>A. JPEG très haute définition<br>B. Fichier vectoriel (AI, PDF, SVG), décliné ensuite<br>C. PNG à 72 ppp<br>D. GIF animé</p>
<h4>Question 2 (C1)</h4>
<p>Quel choix pour une photo de plateau de fromages sur une page web ?</p>
<p>A. SVG<br>B. PNG de 4 000 px non compressé<br>C. JPEG ou WebP compressé, aux dimensions d'affichage, avec variante haute densité<br>D. PDF intégré</p>
<h4>Question 3 (C1)</h4>
<p>Inès trouve une photo de fromage avec un moteur de recherche d'images. Peut-elle l'utiliser ?</p>
<p>A. Oui, tout ce qui est en ligne est libre<br>B. Oui, en citant la source<br>C. Non, sauf licence ou autorisation de l'auteur<br>D. Oui, si elle change les couleurs</p>
<h4>Question 4 (C2)</h4>
<p>Contraste minimal WCAG 2.2 niveau AA pour un texte de taille normale ?</p>
<p>A. 2:1<br>B. 3:1<br>C. 4,5:1<br>D. 7:1</p>
<h4>Question 5 (C2)</h4>
<p>Qu'est-ce qui distingue un prototype d'une maquette ?</p>
<p>A. Il est en noir et blanc<br>B. Il simule les interactions et la navigation<br>C. La maquette est codée en HTML<br>D. Rien</p>
<h4>Question 6 (C2)</h4>
<p>Que demande le critère WCAG 2.2 de niveau AA sur la taille des cibles ?</p>
<p>A. 24 x 24 px CSS minimum, ou un espacement suffisant<br>B. Des boutons rouges<br>C. 10 x 10 px<br>D. Rien</p>
<h4>Question 7 (C2)</h4>
<p>Pourquoi un composant principal « Bouton » avec variantes dans Figma ?</p>
<p>A. Pour alourdir le fichier<br>B. Pour la cohérence et la propagation des modifications aux instances<br>C. Figma l'impose<br>D. Pour cacher les styles au développeur</p>
<h4>Question 8 (C3)</h4>
<p>Comment respecter la préférence « réduire les animations » ?</p>
<p>A. L'ignorer<br>B. Détecter prefers-reduced-motion et remplacer le mouvement par un fondu ou un changement d'état<br>C. Doubler la durée<br>D. Afficher un avertissement</p>
<h4>Question 9 (C3)</h4>
<p>Selon le critère 2.3.1, un contenu ne doit pas flasher plus de :</p>
<p>A. une fois par seconde<br>B. trois fois par seconde<br>C. dix fois par seconde<br>D. aucune limite</p>
<h4>Question 10 (C3)</h4>
<p>Durée adaptée à la micro-interaction d'ajout au panier ?</p>
<p>A. 2 à 3 s<br>B. environ 200 à 300 ms<br>C. 20 ms<br>D. 1 min</p>
<h4>Question 11 (C3)</h4>
<p>Quel format pour une animation vectorielle légère, pilotable par le code de l'application ?</p>
<p>A. GIF<br>B. Lottie (JSON)<br>C. TIFF<br>D. BMP</p>
<h4>Question 12 (C4)</h4>
<p>Flyer A5 dont la photo touche les bords : que prévoir ?</p>
<p>A. Rien<br>B. Un fond perdu, en général 3 mm, et une marge de sécurité<br>C. Une bordure blanche de 1 cm<br>D. Un format de 150 x 210 mm</p>
<h4>Question 13 (C4)</h4>
<p>Comment préparer les couleurs d'un fichier pour la quadrichromie ?</p>
<p>A. En RVB<br>B. En CMJN avec le profil ICC de l'imprimeur, taux d'encrage respecté, export PDF/X<br>C. En niveaux de gris<br>D. En hexadécimal</p>
<h4>Question 14 (C4)</h4>
<p>La gérante a signé un BAT comportant un mauvais numéro de téléphone. Qui est responsable ?</p>
<p>A. L'imprimeur<br>B. Le client, qui a validé en l'état<br>C. Personne<br>D. Le papetier</p>
<h4>Question 15 (C4)</h4>
<p>Quelle mention la loi du 29 juillet 1881 impose-t-elle sur un flyer distribué au public ?</p>
<p>A. Le nom du graphiste<br>B. Le nom et l'adresse de l'imprimeur<br>C. Le logo Qualiopi<br>D. Le grammage</p>
<h3>Corrigé détaillé</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Le vectoriel s'agrandit sans perte ; on en tire ensuite PNG, SVG et favicon. Un JPEG pixelise et ne gère pas la transparence.</td></tr>
<tr><td>2</td><td>C</td><td>Une photo est matricielle : JPEG ou WebP compressés et bien dimensionnés concilient qualité, performance et éco-conception.</td></tr>
<tr><td>3</td><td>C</td><td>Une photo est protégée par le droit d'auteur dès sa création ; citer ou modifier ne suffit pas.</td></tr>
<tr><td>4</td><td>C</td><td>Critère 1.4.3 : 4,5:1 (3:1 pour le grand texte) ; 7:1 relève du niveau AAA.</td></tr>
<tr><td>5</td><td>B</td><td>Wireframe = structure, maquette = rendu graphique, prototype = interactions testables.</td></tr>
<tr><td>6</td><td>A</td><td>Critère 2.5.8, nouveau en WCAG 2.2 ; les 44 points d'Apple et 48 dp de Google restent de bonnes pratiques.</td></tr>
<tr><td>7</td><td>B</td><td>Les instances héritent du composant principal ; les variantes regroupent les états : base d'un design system.</td></tr>
<tr><td>8</td><td>B</td><td>On supprime le mouvement, pas l'information.</td></tr>
<tr><td>9</td><td>B</td><td>Au-delà de trois flashs par seconde (hors seuils), risque de crise chez les personnes photosensibles.</td></tr>
<tr><td>10</td><td>B</td><td>Quelques centaines de millisecondes confirment l'action sans ralentir ; au-delà d'une seconde, c'est une attente.</td></tr>
<tr><td>11</td><td>B</td><td>Lottie est léger, net à toutes les tailles et contrôlable ; le GIF est lourd et limité à 256 couleurs.</td></tr>
<tr><td>12</td><td>B</td><td>Le fond perdu évite le liseré blanc, la marge protège les textes ; on suit la fiche de l'imprimeur.</td></tr>
<tr><td>13</td><td>B</td><td>Le profil décrit papier et presse, l'encrage limite l'encre, le PDF/X fiabilise le fichier.</td></tr>
<tr><td>14</td><td>B</td><td>Le BAT signé autorise l'impression en l'état ; d'où un message de BAT qui liste les points à vérifier.</td></tr>
<tr><td>15</td><td>B</td><td>Article 2 de la loi de 1881, sauf ouvrages de ville (cartes de visite, faire-part).</td></tr>
</table>
<p><strong>Barème indicatif</strong> : 13 à 15, CCP1 maîtrisé ; 10 à 12, à consolider ; 9 ou moins, reprendre le chapitre avant le cas pratique.</p>`,
  },
  {
    title: "1.33 – Cas pratique du chapitre 1 : la nouvelle identité de la Fromagerie Belcourt",
    content: `<h3>Énoncé</h3>
<p><em>Entreprise et personnes fictives.</em> La Fromagerie Belcourt, à Juvisy-sur-Orge (trois salariés), affine sur place des fromages de producteurs franciliens et de régions voisines. Elle lance une boutique en ligne et une application de commande avec retrait en boutique. Son identité date de quinze ans : vache en JPEG trouvée sur internet, police fantaisie peu lisible, couleurs différentes sur l'enseigne, les sacs et Facebook. La gérante confie à l'Atelier Pixelune la refonte de l'identité et la maquette de l'écran d'accueil de l'application.</p>
<p>Brief : « Une image d'artisan affineur, chaleureuse et moderne, pour les jeunes actifs comme pour nos fidèles. Une application simple : on choisit, on prend un créneau, on paie, on récupère. Papier recyclé. Nous voulons faire nous-mêmes nos publications. Lancement dans six semaines. »</p>
<p>Accessibilité : microentreprise de services, la fromagerie est exemptée des obligations de l'acte européen sur l'accessibilité (en vigueur depuis le 28 juin 2025) ; l'atelier applique néanmoins les WCAG 2.2 niveau AA, la clientèle comptant beaucoup de personnes âgées.</p>
<h3>Consignes</h3>
<ol>
<li><strong>Analyse</strong> : trois défauts de l'identité actuelle au moins, planche de tendance et trois mots-clés d'intention.</li>
<li><strong>Logo</strong> vectoriel et déclinaisons (principale, monogramme, monochrome, sur fond foncé), zone de protection, taille minimale.</li>
<li><strong>Palette</strong> de quatre couleurs au plus, valeurs et contrastes vérifiés.</li>
<li><strong>Typographies</strong> de titre et de texte, lisibilité et licence justifiées.</li>
<li><strong>Maquette</strong> Figma de l'écran d'accueil (cadre de 390 x 844 px), avec composants et styles.</li>
<li><strong>Micro-animation</strong> de l'ajout au panier, avec variante en mouvement réduit.</li>
<li><strong>Supports</strong> : flyer A5 recto prêt à imprimer et publication Instagram de 1080 x 1350 px.</li>
<li><strong>Mini-charte</strong> et présentation de dix minutes à la gérante.</li>
</ol>
<h3>Livrables</h3>
<ul>
<li>Planche de tendance et note d'intention ; logo en sources vectorielles, PDF, SVG et PNG.</li>
<li>Fichier Figma : styles, composants à variantes, écran d'accueil, prototype de l'ajout au panier.</li>
<li>Flyer en PDF/X-4 avec fond perdu et fichier source ; publication en JPEG sRGB avec texte alternatif.</li>
<li>Mini-charte PDF (8 à 12 pages) et présentation 16:9.</li>
</ul>
<h3>Corrigé</h3>
<h4>1. Analyse</h4>
<p>Défauts attendus : logo bitmap de provenance inconnue (qualité et risque juridique) ; police peu lisible en petit corps ; couleurs non définies donc incohérentes ; vache générique qui ne dit rien de l'affinage ; aucune déclinaison numérique. Mots-clés possibles : « artisanal, chaleureux, net ».</p>
<h4>2. Logo</h4>
<p>Exemple : monogramme « B » dont la contreforme évoque une meule entamée, nom « Belcourt » en capitales à empattements, mention « Fromager affineur – Juvisy ». Attendus : tracé propre, monogramme lisible en favicon et en icône d'application, version monochrome pour le tampon, version claire sur fond brun ; zone de protection égale à la hauteur du « B » ; taille minimale de 20 mm en impression et 120 px à l'écran pour la version complète.</p>
<h4>3. Palette (exemple vérifié)</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Nom</th><th>Hexadécimal</th><th>Usage</th></tr>
<tr><td>Brun cave</td><td>#3B2A1A</td><td>Textes, logo, bandeaux</td></tr>
<tr><td>Crème lait</td><td>#FFF8EC</td><td>Fonds</td></tr>
<tr><td>Olive</td><td>#5B6B2F</td><td>Boutons, liens</td></tr>
<tr><td>Moutarde</td><td>#E0A526</td><td>Pastilles, éléments décoratifs</td></tr>
</table>
<p>Contrastes : brun sur crème environ 13:1 ; blanc sur olive environ 5,8:1 ; olive sur crème environ 5,5:1 ; brun sur moutarde environ 6,2:1, tous au-dessus de 4,5:1. <strong>Blanc sur moutarde : environ 2,2:1, interdit pour du texte</strong>. Les valeurs CMJN viennent de la conversion dans le profil de l'imprimeur, validée sur épreuve.</p>
<h4>4. Typographies</h4>
<p>Exemple : Fraunces pour les titres (empattements expressifs) et Source Sans 3 pour les textes et l'interface (chiffres clairs pour les prix), toutes deux sous SIL Open Font License : usage commercial, incorporation PDF et web autorisés. Texte de 16 px minimum dans l'application, interlignage d'environ 1,5.</p>
<h4>5. Maquette</h4>
<p>De haut en bas : en-tête (monogramme, panier avec compteur) ; message d'accueil et créneau (« Retrait dès demain 10 h ») ; recherche avec étiquette ; filtres par famille ; carte « Plateau du moment » ; liste de produits (photo, nom, origine, prix au kilo, bouton « Ajouter ») ; barre de quatre onglets avec icône et libellé. Construction : grille de 4 colonnes, marges de 16 px, espacements multiples de 8 ; styles nommés ; composants à variantes (bouton primaire, secondaire, désactivé ; carte disponible ou épuisée) en mise en page automatique ; cibles de 44 x 44 px au moins ; « Épuisé » écrit, pas seulement grisé ; textes alternatifs et ordre de lecture annotés pour le développeur.</p>
<h4>6. Micro-animation</h4>
<p>Appui sur « Ajouter » : le bouton passe à « Ajouté » avec une coche (150 ms) ; le compteur du panier grossit à 120 % puis revient (environ 250 ms, courbe de décélération) ; aucun clignotement. Avec prefers-reduced-motion : changement d'état immédiat, sans agrandissement. Annonce « Comté 18 mois ajouté au panier » prévue pour les technologies d'assistance.</p>
<h4>7. Supports</h4>
<p>Flyer : 154 x 216 mm avec fond perdu, marge de 5 mm, photo à 300 ppp, logo vectoriel, noir seul pour les petits textes, CMJN dans le profil de l'imprimeur, encrage respecté, fond crème plutôt qu'aplat brun, PDF/X-4 ; mentions : imprimeur, prix TTC et au kilo, prix de référence d'une offre, traduction de « click and collect », message sanitaire si un vin est cité, QR code de 2 x 2 cm vers une adresse https testée et adresse en clair. Publication : 1080 x 1350 px en sRGB, accroche lisible sur téléphone, éléments clés hors des zones recadrées par la grille du profil, texte alternatif rédigé ; un modèle est remis à la gérante.</p>
<h4>8. Charte et présentation</h4>
<p>Charte : logo, protection, interdits, palette et associations autorisées, typographies, style photo, exemples. Présentation : besoin, intentions, logo, système graphique, écran, supports, calendrier.</p>
<h3>Barème (sur 20 points)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Analyse et intentions cohérentes avec le brief</td><td>2</td></tr>
<tr><td>Logo vectoriel, déclinaisons, protection, taille minimale</td><td>3</td></tr>
<tr><td>Palette, contrastes vérifiés, associations interdites signalées</td><td>2</td></tr>
<tr><td>Typographies lisibles, licences vérifiées</td><td>1</td></tr>
<tr><td>Maquette : structure, composants, styles, grille, accessibilité</td><td>4</td></tr>
<tr><td>Micro-animation spécifiée, variante mouvement réduit</td><td>2</td></tr>
<tr><td>Flyer prêt à imprimer : technique et mentions</td><td>3</td></tr>
<tr><td>Publication : format, lisibilité, texte alternatif</td><td>1</td></tr>
<tr><td>Charte et présentation argumentées</td><td>2</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<p>16 et plus : CCP1 bien préparé ; 12 à 15 : à consolider ; moins de 12 : reprendre les parties concernées. Sont éliminatoires quel que soit le total : image ou logo utilisés sans droits, texte principal sous le seuil de contraste, fichier d'impression en RVB sans fond perdu, prix ou mentions trompeurs.</p>`,
  },
  {
    title: "1.34 – Grille d'auto-évaluation du CCP1",
    content: `<p>Cette grille prépare la mise en situation, l'entretien technique et le dossier professionnel du CCP1 « Concevoir les éléments graphiques d'une interface et de supports de communication ». Cochez une colonne par ligne ; pour chaque ligne « À consolider » ou « Non acquis », notez une action datée.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Comp.</th><th>Critère</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>C1</td><td>Je choisis vectoriel ou matriciel selon l'usage et j'exporte au bon format</td><td></td><td></td><td></td></tr>
<tr><td>C1</td><td>Je réalise un logo ou une illustration vectorielle propre et déclinée</td><td></td><td></td><td></td></tr>
<tr><td>C1</td><td>Je respecte droit d'auteur, licences des images et polices, droit à l'image</td><td></td><td></td><td></td></tr>
<tr><td>C2</td><td>Je conçois une interface à partir des besoins (personas, parcours)</td><td></td><td></td><td></td></tr>
<tr><td>C2</td><td>Je produis wireframes, maquettes et prototype interactif</td><td></td><td></td><td></td></tr>
<tr><td>C2</td><td>Je construis composants, variantes, styles et grille</td><td></td><td></td><td></td></tr>
<tr><td>C2</td><td>J'applique WCAG 2.2 et RGAA 4.1 : contrastes, cibles, focus, couleur non seule</td><td></td><td></td><td></td></tr>
<tr><td>C3</td><td>J'applique timing et easing à une animation d'interface ou vidéo</td><td></td><td></td><td></td></tr>
<tr><td>C3</td><td>Je choisis le format de diffusion (Lottie, MP4, CSS) et j'optimise le poids</td><td></td><td></td><td></td></tr>
<tr><td>C3</td><td>Je respecte mouvement réduit, limite des flashs, mise en pause</td><td></td><td></td><td></td></tr>
<tr><td>C4</td><td>Je rédige un brief et choisis les supports adaptés</td><td></td><td></td><td></td></tr>
<tr><td>C4</td><td>Je prépare un fichier d'impression conforme (fond perdu, 300 ppp, CMJN, profil, encrage, PDF/X)</td><td></td><td></td><td></td></tr>
<tr><td>C4</td><td>Je mets en page avec gabarits, styles, contrôle en amont et assemblage</td><td></td><td></td><td></td></tr>
<tr><td>C4</td><td>Je conçois newsletter et visuels sociaux aux bons formats, accessibles et conformes</td><td></td><td></td><td></td></tr>
<tr><td>C4</td><td>Je gère la relation imprimeur, le BAT et le contrôle de livraison</td><td></td><td></td><td></td></tr>
<tr><td>C4</td><td>Je prévois les mentions obligatoires et j'éco-conçois mes supports</td><td></td><td></td><td></td></tr>
<tr><td>Tous</td><td>J'argumente mes choix devant un client ou un jury</td><td></td><td></td><td></td></tr>
</table>
<h3>Exploiter la grille</h3>
<ul>
<li><strong>Dossier professionnel</strong> : chaque ligne « Acquis » s'appuie sur une réalisation décrite (contexte, étapes, outils, résultat).</li>
<li><strong>Entretien technique</strong> : entraînez-vous à expliquer en deux minutes au moins une ligne par compétence.</li>
</ul>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le CCP1 couvre C1 (visuels), C2 (interfaces et prototypes), C3 (animation), C4 (supports de communication).</li>
<li>L'auto-évaluation planifie les révisions et oriente le choix des réalisations du dossier professionnel.</li>
</ul></div>`,
  },
];
