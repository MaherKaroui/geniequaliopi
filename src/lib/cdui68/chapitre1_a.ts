import type { CourseChapter } from "../courseContent";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 1 : sections 1.1 à 1.8. */
export const SECTIONS_1_A: CourseChapter["sections"] = [
  {
    title: "1.1 – Présentation de la formation, du titre professionnel, de l'examen et du fil rouge",
    content: `<h3>Pourquoi cette formation</h3>
<p>Une boutique en ligne, une application ou une page de réseau social se juge en quelques secondes : clarté, lisibilité, cohérence, confiance. Le <strong>concepteur designer UI</strong> (User Interface) rend cette première impression juste et utile. Il produit les visuels, conçoit les écrans et les prototypes, anime des éléments, crée des supports de communication, contribue au webmarketing, intègre des pages web et les améliore en continu. Il doit savoir dessiner, mais aussi justifier ses choix auprès d'un client, respecter les normes d'accessibilité et livrer des fichiers exploitables par un développeur.</p>
<p>Ce support suit l'ordre des trois certificats de compétences professionnelles (CCP) du titre : un chapitre par CCP, une partie par compétence. Cette première partie traite la compétence C1 : réaliser des illustrations, des graphismes et des visuels.</p>
<h3>L'organisme et les conditions de la formation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Information</th></tr>
<tr><td>Organisme</td><td>ALLYS, SAS, 9 boulevard des Champs-Élysées, 91000 Évry-Courcouronnes – SIRET 931 140 222 00015 – déclaration d'activité n° 11911058491</td></tr>
<tr><td>Certification qualité</td><td>Qualiopi, CAPCERT, certificat CAP1814, au titre des actions de formation</td></tr>
<tr><td>Formateur</td><td>Adama MEITE, président d'ALLYS</td></tr>
<tr><td>Titre visé</td><td>TP - Concepteur designer User Interface, niveau 6, ministère du Travail, RNCP42140 (remplace la fiche RNCP35634, échue le 13/07/2026) ; codes ROME E1205 et E1104</td></tr>
<tr><td>Durée et horaires</td><td>68 heures en présentiel sur 10 jours, de 10h00 à 13h00 et de 14h00 à 18h00 (7 h par jour), le dernier jour jusqu'à 16h00</td></tr>
<tr><td>Lieu</td><td>Salle « Allys B », 3 rue de Ris, 91170 Viry-Châtillon</td></tr>
<tr><td>Tarif</td><td>1 050 € net de taxe (exonération de TVA)</td></tr>
<tr><td>Public</td><td>Étudiants, demandeurs d'emploi, jeunes, personnes en reconversion</td></tr>
<tr><td>Prérequis</td><td>Bonne compréhension du français écrit et oral, bonne connaissance des outils bureautiques, capacité d'adaptation, compétences en communication et en design</td></tr>
<tr><td>Logiciels</td><td>Illustrator, Photoshop, Affinity, Inkscape, GIMP ; Figma, Adobe XD, Sketch ; After Effects, Animate, Premiere, Rush ; InDesign ; outils de réseaux sociaux, d'e-mailing et d'analytics ; éditeurs de code, HTML, CSS, JavaScript, PHP, WordPress, FTP</td></tr>
</table>
<p>Un même principe (calque, courbe de Bézier, composant, image clé) se retrouve dans plusieurs logiciels : lorsqu'un exemple cite Illustrator ou Photoshop, l'équivalent existe dans Affinity, Inkscape ou GIMP.</p>
<h3>Les trois CCP et les neuf compétences</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Bloc</th><th>Compétence</th><th>Durée</th></tr>
<tr><td rowspan="4">CCP1 / BC01 – Concevoir les éléments graphiques d'une interface et de supports de communication (30 h)</td><td>C1 Réaliser des illustrations, des graphismes et des visuels</td><td>8 h</td></tr>
<tr><td>C2 Concevoir des interfaces graphiques et des prototypes</td><td>9 h</td></tr>
<tr><td>C3 Réaliser une animation pour différents supports de diffusion</td><td>6 h</td></tr>
<tr><td>C4 Créer des supports de communication</td><td>7 h</td></tr>
<tr><td rowspan="2">CCP2 / BC02 – Contribuer à la gestion et au suivi d'un projet de communication numérique (14 h)</td><td>C5 Mettre en œuvre une stratégie webmarketing</td><td>8 h</td></tr>
<tr><td>C6 Assurer une veille professionnelle et développer les compétences collectives de son équipe</td><td>6 h</td></tr>
<tr><td rowspan="3">CCP3 / BC03 – Réaliser, améliorer et animer des sites web (24 h)</td><td>C7 Intégrer des pages web</td><td>10 h</td></tr>
<tr><td>C8 Adapter des systèmes de gestion de contenus</td><td>7 h</td></tr>
<tr><td>C9 Optimiser en continu un site web ou une interface</td><td>7 h</td></tr>
</table>
<p>Chaque chapitre se termine par un quiz corrigé, un cas pratique corrigé avec barème et une grille d'auto-évaluation du CCP.</p>
<h3>L'examen du titre professionnel (RNCP42140)</h3>
<p>Le titre est délivré par le ministère du Travail, après une session d'examen devant un <strong>jury de professionnels habilité par la DREETS</strong>, qui s'appuie sur :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Conseil de préparation</th></tr>
<tr><td>Mise en situation professionnelle ou présentation d'un projet réalisé en amont</td><td>Construire dès maintenant un projet complet et documenté ; le fil rouge de ce support sert de modèle</td></tr>
<tr><td>Entretien technique</td><td>Savoir justifier chaque choix par une règle (contraste, hiérarchie, format, licence)</td></tr>
<tr><td>Questionnaire professionnel</td><td>Réviser les encadrés « À retenir » et les quiz de fin de chapitre</td></tr>
<tr><td>Dossier Professionnel (DP)</td><td>Noter au fil de la formation les productions réalisées, avec captures, contexte et difficultés</td></tr>
<tr><td>Résultats des évaluations passées en cours de formation (ECF)</td><td>Conserver exercices corrigés et grilles d'auto-évaluation</td></tr>
</table>
<p>Le titre s'obtient <strong>en totalité</strong> ou <strong>par CCP</strong> (blocs de compétences) ; un CCP validé reste acquis. La préparation détaillée de l'examen fait l'objet de la dernière section du chapitre 3.</p>
<h3>Le fil rouge : l'Atelier Pixelune et la Fromagerie Belcourt</h3>
<p><em>Les personnes, le studio et le commerce sont fictifs.</em> Inès est UI designer junior à l'<strong>Atelier Pixelune</strong>, un petit studio de Viry-Châtillon. Son client, la <strong>Fromagerie Belcourt</strong>, commerce familial de Juvisy-sur-Orge, veut lancer une <strong>boutique en ligne</strong> (plateaux, coffrets, fromages affinés), une <strong>application de commande</strong> pour le retrait en magasin et animer ses <strong>réseaux sociaux</strong>. Dans cette partie, Inès réalise les visuels de base : pictogrammes, photographies retouchées, déclinaisons du logo et charte graphique. Ils serviront aux maquettes (C2), aux animations (C3), aux supports imprimés (C4), aux campagnes (C5) et au site (C7 à C9).</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>68 h en présentiel sur 10 jours à Viry-Châtillon ; 3 CCP, 9 compétences ; C1 représente 8 h.</li>
<li>Examen : jury habilité par la DREETS, mise en situation ou projet, entretien technique, questionnaire professionnel, DP et ECF ; titre en totalité ou par CCP.</li>
<li>Fil rouge fictif : Inès (Atelier Pixelune) conçoit les visuels de la Fromagerie Belcourt.</li>
</ul></div>`,
  },
  {
    title: "1.2 – Les bases du design graphique : composition, grilles, hiérarchie visuelle et Gestalt",
    content: `<h3>Le rôle d'un visuel</h3>
<p>Un visuel transmet une information, déclenche une action ou installe une image de marque. Avant de dessiner, on fixe trois éléments : <strong>la cible</strong>, <strong>l'objectif</strong> (informer, vendre, rassurer, inviter) et <strong>le support</strong> (écran de téléphone, bannière web, vitrine, publication carrée). Ils conditionnent le format, la densité d'informations et le niveau de détail : une icône de 48 pixels n'a rien à voir avec une affiche A2.</p>
<h3>La composition</h3>
<ul>
<li><strong>Le point focal</strong> : l'élément vu en premier, qui porte le message principal. Un visuel avec trois points focaux n'en a aucun.</li>
<li><strong>L'équilibre</strong> : symétrique (stable) ou asymétrique (dynamique), où un élément lourd est compensé par du vide ou par plusieurs éléments légers.</li>
<li><strong>L'espace blanc</strong> : le vide isole et met en valeur ; une interface surchargée manque presque toujours d'espace blanc.</li>
<li><strong>Le contraste</strong> de taille, de couleur, de graisse ou de forme : sans lui, rien ne ressort.</li>
<li><strong>L'alignement</strong> : tout élément s'aligne sur quelque chose ; deux pixels de décalage se voient.</li>
<li><strong>La répétition</strong> des couleurs, styles et formes crée l'unité.</li>
</ul>
<p>Pour placer le point focal, on utilise la <strong>règle des tiers</strong> (sujet sur une intersection des lignes qui divisent le cadre en trois) et les <strong>sens de lecture</strong> : en F pour une page de texte, en Z pour une page visuelle peu dense. Le logo se place en haut à gauche, l'appel à l'action là où le regard termine son parcours.</p>
<h3>Les grilles</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Grille</th><th>Principe</th><th>Usage</th></tr>
<tr><td>À colonnes</td><td>Colonnes égales, gouttières, marges</td><td>Web : 12 colonnes sur ordinateur, 8 sur tablette, 4 sur mobile</td></tr>
<tr><td>Modulaire</td><td>Colonnes et rangées formant des modules</td><td>Grilles de produits, tableaux de bord</td></tr>
<tr><td>Ligne de base</td><td>Lignes horizontales régulières pour les textes</td><td>Mise en page éditoriale</td></tr>
<tr><td>De 8 points</td><td>Dimensions et espacements multiples de 8 px (4 px pour les ajustements)</td><td>Interfaces : marges cohérentes, compatibles avec les densités d'écran</td></tr>
</table>
<p>On décide la grille <strong>avant</strong> de placer les éléments (layout grids dans Figma, repères dans Illustrator ou InDesign), puis on s'y tient.</p>
<h3>La hiérarchie visuelle</h3>
<p>Elle indique l'ordre de lecture grâce à la taille, la graisse, la couleur, la position et l'espacement. Test simple : flouter le visuel ; les zones encore visibles doivent être les informations prioritaires. Une interface distingue l'information principale, les informations secondaires et les actions ; parmi celles-ci, une seule est principale (bouton plein), les autres sont secondaires (contour ou lien).</p>
<h3>Les lois de la Gestalt</h3>
<p>La psychologie de la forme décrit la façon dont le cerveau regroupe ce qu'il perçoit.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Loi</th><th>Perception</th><th>Application UI</th></tr>
<tr><td>Proximité</td><td>Des éléments proches forment un groupe</td><td>Libellé collé à son champ, groupes de formulaire espacés</td></tr>
<tr><td>Similarité</td><td>Des éléments semblables sont de même nature</td><td>Tous les liens de la même couleur, boutons principaux identiques</td></tr>
<tr><td>Continuité</td><td>L'œil suit une ligne</td><td>Frises d'étapes, alignements qui guident vers l'action</td></tr>
<tr><td>Clôture</td><td>Le cerveau complète une forme</td><td>Logos et pictogrammes simplifiés</td></tr>
<tr><td>Figure et fond</td><td>On distingue l'objet de l'arrière-plan</td><td>Fenêtre modale sur fond assombri</td></tr>
<tr><td>Région commune</td><td>Une zone délimitée regroupe</td><td>Cartes produits, encadrés</td></tr>
<tr><td>Destin commun</td><td>Ce qui bouge ensemble est lié</td><td>Animations de groupe</td></tr>
</table>
<h3>Application au fil rouge</h3>
<p>La première bannière d'accueil d'Inès juxtapose le logo, une photo de plateau, trois accroches et deux boutons identiques : au test du flou, rien ne domine. Elle garde une seule accroche (« Fromages affinés à Juvisy, à retirer en boutique »), la photo sur deux tiers de la largeur, un bouton principal « Composer mon plateau » et un lien « Voir les coffrets », le tout sur une grille de 12 colonnes avec des espacements multiples de 8 px.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Un visuel répond à une cible, un objectif, un support ; il a un seul point focal.</li>
<li>Composition : équilibre, espace blanc, contraste, alignement, répétition ; grille décidée avant la mise en place.</li>
<li>Hiérarchie : taille, graisse, couleur, position ; une seule action principale.</li>
<li>Gestalt : proximité, similarité, continuité, clôture, figure et fond, région commune, destin commun.</li>
</ul></div>`,
  },
  {
    title: "1.3 – La couleur : modèles RVB, CMJN et HEX, harmonies et contraste WCAG 2.2",
    content: `<h3>Couleur lumière et couleur pigment</h3>
<p>Un écran émet de la lumière et additionne rouge, vert et bleu (synthèse <strong>additive</strong>). Une imprimante dépose des encres qui absorbent la lumière (synthèse <strong>soustractive</strong>) : cyan, magenta et jaune, complétés par le noir (K). Une couleur très vive à l'écran peut donc être <strong>impossible à imprimer</strong> à l'identique : elle est hors gamut.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Modèle</th><th>Notation</th><th>Usage</th></tr>
<tr><td>RVB (RGB), de 0 à 255 par canal</td><td>rgb(198, 120, 34)</td><td>Écrans, web, applications</td></tr>
<tr><td>HEX, écriture hexadécimale du RVB</td><td>#C67822</td><td>CSS, maquettes, chartes</td></tr>
<tr><td>TSL (HSL) : teinte, saturation, luminosité</td><td>hsl(31, 71%, 45%)</td><td>Créer des variantes claires ou foncées d'une teinte</td></tr>
<tr><td>CMJN (CMYK), en pourcentage d'encre</td><td>C10 M55 J100 N5</td><td>Impression quadrichromie</td></tr>
<tr><td>Pantone (tons directs)</td><td>Référence du nuancier</td><td>Logos et emballages à couleur constante</td></tr>
</table>
<p>Pour l'impression, on convertit avec le <strong>profil ICC</strong> indiqué par l'imprimeur, on vérifie l'épreuve, et la charte donne <strong>deux valeurs</strong> par couleur : écran (HEX) et impression (CMJN). Sur le web, l'espace par défaut reste le sRGB.</p>
<h3>Propriétés et harmonies</h3>
<p>Une couleur se décrit par sa <strong>teinte</strong>, sa <strong>saturation</strong> et sa <strong>luminosité</strong>. Les couleurs chaudes avancent et stimulent, les froides reculent et apaisent ; les symboliques culturelles ne sont pas universelles, la cible prime.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Harmonie</th><th>Construction</th><th>Effet</th></tr>
<tr><td>Monochrome</td><td>Une teinte en plusieurs luminosités</td><td>Sobre, facile à maîtriser</td></tr>
<tr><td>Analogue</td><td>Trois teintes voisines</td><td>Douce, naturelle</td></tr>
<tr><td>Complémentaire</td><td>Deux teintes opposées</td><td>Fort contraste, à doser</td></tr>
<tr><td>Triadique</td><td>Trois teintes à 120°</td><td>Vivante, ludique</td></tr>
</table>
<p>En interface, la règle <strong>60-30-10</strong> répartit une dominante (souvent un fond neutre), une secondaire et un accent réservé aux actions. On ajoute des couleurs <strong>sémantiques</strong> (succès, avertissement, erreur, information) et l'on décline chaque couleur en nuances numérotées (50 à 900).</p>
<h3>Le contraste : WCAG 2.2 et RGAA 4.1</h3>
<p>Les <strong>WCAG 2.2</strong> (recommandation du W3C d'octobre 2023) mesurent le contraste par un rapport de luminance relative, de 1:1 à 21:1 (noir sur blanc) : (L1 + 0,05) / (L2 + 0,05), L1 étant la couleur la plus claire.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Niveau</th><th>Exigence</th></tr>
<tr><td>1.4.3 Contraste minimum</td><td>AA</td><td>4,5:1 pour le texte courant ; 3:1 pour le grand texte (24 px, ou environ 18,66 px en gras)</td></tr>
<tr><td>1.4.6 Contraste renforcé</td><td>AAA</td><td>7:1 ; 4,5:1 pour le grand texte</td></tr>
<tr><td>1.4.11 Contraste non textuel</td><td>AA</td><td>3:1 pour les composants (bordure de champ, état d'un bouton) et les graphiques nécessaires à la compréhension</td></tr>
<tr><td>1.4.1 Utilisation de la couleur</td><td>A</td><td>La couleur n'est jamais le seul vecteur d'une information</td></tr>
</table>
<p>Le <strong>RGAA 4.1</strong> de la DINUM reprend ces exigences (thématique « Couleurs », critères 3.1 à 3.3). Depuis le <strong>28 juin 2025</strong>, l'<strong>European Accessibility Act</strong> (directive (UE) 2019/882) s'applique notamment au commerce électronique ; les microentreprises de services en sont exemptées, mais les bonnes pratiques sont identiques et évitent de tout refaire si l'entreprise grandit. Pensez aussi aux <strong>daltonismes</strong>, qui touchent environ 8 % des hommes d'origine européenne : un message d'erreur rouge sans texte ni icône leur échappe. Vérifiez avec un analyseur de contraste et un simulateur de vision des couleurs.</p>
<h3>Application au fil rouge</h3>
<p>Inès propose une palette chaude : ocre « croûte » #C67822, crème #FFF6E5 en fond, brun « cave » #3B2A1E pour les textes, vert « herbe » #2F6B3A pour les accents. L'ocre sur crème atteint environ 3:1 : réservé aux grands titres et aux illustrations ; pour les liens, elle crée un ocre foncé #8A4F12, au-delà de 4,5:1. Le brun sur crème dépasse 12:1. Pour l'étiquette imprimée, elle fait valider une épreuve de l'ocre avec le profil de l'imprimeur.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>RVB et HEX pour l'écran, CMJN (et Pantone) pour l'impression ; deux valeurs par couleur dans la charte.</li>
<li>Harmonies monochrome, analogue, complémentaire, triadique ; règle 60-30-10 ; couleurs sémantiques.</li>
<li>WCAG 2.2 AA : 4,5:1 texte courant, 3:1 grand texte et composants ; jamais la couleur seule (RGAA 4.1, thématique 3).</li>
</ul></div>`,
  },
  {
    title: "1.4 – La typographie : choisir, associer et rendre lisible",
    content: `<h3>Le vocabulaire de base</h3>
<ul>
<li><strong>Famille</strong> : ensemble de polices déclinées en graisses et styles (Regular, Italic, Bold).</li>
<li><strong>Graisse</strong> : épaisseur du trait, de 100 (Thin) à 900 (Black) ; 400 = Regular, 700 = Bold.</li>
<li><strong>Corps</strong> : taille, en points à l'impression, en pixels ou en rem à l'écran.</li>
<li><strong>Hauteur d'x</strong> : hauteur des minuscules ; plus elle est grande, mieux la police se lit en petit.</li>
<li><strong>Interlignage</strong>, <strong>approche</strong> (espacement global) et <strong>crénage</strong> (ajustement entre deux lettres).</li>
<li><strong>Police variable</strong> : un fichier unique avec des axes (graisse, largeur) ; moins de fichiers à charger.</li>
</ul>
<h3>Les grandes familles</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Famille</th><th>Caractéristiques</th><th>Usages</th></tr>
<tr><td>Serif (à empattements)</td><td>Petits traits terminaux, pleins et déliés</td><td>Image classique, artisanale ; titres, textes imprimés</td></tr>
<tr><td>Linéale (sans serif)</td><td>Sans empattement, peu contrastée</td><td>La plus lisible en petit à l'écran ; texte d'interface</td></tr>
<tr><td>Scripte, manuscrite</td><td>Imite l'écriture</td><td>Accroches courtes uniquement</td></tr>
<tr><td>Display</td><td>Dessinée pour les grandes tailles</td><td>Titres, affiches, logotypes</td></tr>
<tr><td>Monospace</td><td>Caractères de même largeur</td><td>Code, références, colonnes de chiffres</td></tr>
</table>
<h3>Associer les polices et construire une échelle</h3>
<p>Une seule famille déclinée en graisses suffit souvent ; deux au maximum dans la plupart des projets (titres et texte). On associe des polices qui <strong>contrastent</strong> nettement, jamais deux polices presque identiques, et l'on vérifie les accents, les majuscules accentuées (É, À, Ç), les guillemets français et le symbole euro.</p>
<p>Les tailles suivent une <strong>échelle modulaire</strong> : une base de 16 px multipliée par un rapport constant. Avec 1,25, on obtient environ 16, 20, 25, 31 et 39 px. Chaque niveau (titre 1 à 3, texte, légende) est documenté : police, graisse, taille, interlignage, couleur ; il devient un « text style » dans Figma et une variable en CSS.</p>
<h3>Les règles de lisibilité</h3>
<ul>
<li>16 px minimum pour le texte courant à l'écran ; aucun texte informatif sous 12 px.</li>
<li>45 à 75 caractères par ligne ; interlignage de 1,4 à 1,6 pour le texte courant.</li>
<li>Texte aligné à gauche sur le web : le justifié crée des espaces irréguliers qui gênent notamment les lecteurs dyslexiques.</li>
<li>Capitales réservées aux mots courts et obtenues par la mise en forme CSS, pour que les lecteurs d'écran ne les épellent pas.</li>
<li>Souligné réservé aux liens.</li>
</ul>
<p>Le critère <strong>1.4.12 des WCAG 2.2 (Espacement du texte, AA)</strong> impose qu'aucun contenu ne soit perdu si l'utilisateur porte l'interlignage à 1,5 fois le corps, l'espace après paragraphe à 2 fois, l'espacement des lettres à 0,12 fois et celui des mots à 0,16 fois. Le critère <strong>1.4.4</strong> exige un texte lisible agrandi à 200 %. Donc : pas de texte figé dans une image, des conteneurs extensibles et des tailles en rem.</p>
<h3>Licences des polices</h3>
<p>Une police est un <strong>logiciel</strong> sous licence. La licence « bureau » couvre la création d'images et de documents ; l'intégration sur un site ou dans une application peut exiger une licence distincte. Les polices sous <strong>SIL Open Font License</strong> (la plupart de celles du catalogue Google Fonts) s'utilisent et s'intègrent librement, y compris commercialement. Les héberger sur son propre serveur évite de transmettre l'adresse IP des visiteurs à un tiers, ce qui a déjà valu des condamnations en Europe.</p>
<h3>Application au fil rouge</h3>
<p>Inès retient une serif à empattements marqués pour les titres, qui évoque les étiquettes d'épicerie fine, et une linéale à grande hauteur d'x pour les textes, les prix et les boutons ; les deux sont sous SIL Open Font License et seront auto-hébergées. La police manuscrite qu'aimait la fromagère, illisible sous 24 px et sans majuscules accentuées, est réservée à un tampon « Affiné en cave » sur les réseaux sociaux, exporté en image avec son texte alternatif.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Une ou deux familles contrastées ; vérifier accents et caractères spéciaux.</li>
<li>Échelle modulaire depuis 16 px ; 45 à 75 caractères par ligne ; interlignage 1,4 à 1,6 ; alignement à gauche.</li>
<li>WCAG 2.2 : espacement du texte (1.4.12) et agrandissement à 200 % (1.4.4).</li>
<li>Une police est un logiciel : vérifier les licences bureau, web et application.</li>
</ul></div>`,
  },
  {
    title: "1.5 – Vectoriel et matriciel, formats de fichiers et export",
    content: `<h3>Deux natures d'images</h3>
<p>Une <strong>image matricielle</strong> (bitmap) est une grille de pixels : c'est le cas des photographies. Une <strong>image vectorielle</strong> est décrite par des points, des courbes de Bézier, des remplissages et des contours, recalculés à chaque affichage : elle reste nette à toutes les tailles.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Matriciel</th><th>Vectoriel</th></tr>
<tr><td>Agrandissement</td><td>Pixellisation au-delà de la taille d'origine</td><td>Aucune perte</td></tr>
<tr><td>Contenus adaptés</td><td>Photographies, textures, peinture numérique</td><td>Logos, pictogrammes, illustrations en aplats, schémas</td></tr>
<tr><td>Logiciels</td><td>Photoshop, Affinity Photo, GIMP</td><td>Illustrator, Affinity Designer, Inkscape, Figma</td></tr>
</table>
<p><strong>Un logo se crée toujours en vectoriel</strong> : livré en JPEG de 500 pixels, il serait inutilisable sur une enseigne. La vectorisation automatique d'une photographie se réserve aux effets graphiques volontaires.</p>
<h3>Résolution et densité</h3>
<p>À l'impression, on vise <strong>300 ppp</strong> à la taille finale pour un document vu de près ; une bâche vue de loin se contente de moins. À l'écran, seules comptent les <strong>dimensions en pixels</strong>. Les écrans haute densité affichent deux ou trois pixels physiques par pixel CSS : on prépare les images en <strong>@1x et @2x</strong> (parfois @3x pour le mobile) ou l'on laisse le navigateur choisir grâce aux attributs srcset et sizes.</p>
<h3>Les formats à connaître</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Format</th><th>Nature et atouts</th><th>Usage recommandé</th></tr>
<tr><td>SVG</td><td>Vectoriel, texte XML standardisé par le W3C ; léger, modifiable en CSS, animable</td><td>Logos, pictogrammes, illustrations en aplats sur le web</td></tr>
<tr><td>PNG</td><td>Matriciel sans perte, transparence</td><td>Captures, visuels avec texte, fonds transparents</td></tr>
<tr><td>JPEG</td><td>Matriciel avec perte, universel</td><td>Photographies quand la compatibilité prime (e-mailing)</td></tr>
<tr><td>WebP</td><td>Avec ou sans perte, transparence, animation ; plus léger que JPEG et PNG</td><td>Photographies et visuels web</td></tr>
<tr><td>AVIF</td><td>Issu du codec AV1 ; compression souvent meilleure que WebP</td><td>Photographies web, avec un format de repli</td></tr>
<tr><td>PDF</td><td>Conteneur mêlant vectoriel, images et texte ; variantes PDF/X (impression) et PDF/UA (accessibilité)</td><td>Fichiers d'imprimeur, documents à télécharger, livraison du logo</td></tr>
</table>
<p>L'élément picture sert les formats récents sans exclure de navigateur : celui-ci prend la première source qu'il sait lire.</p>
<pre><code>&lt;picture&gt;
  &lt;source srcset="plateau-800.avif" type="image/avif"&gt;
  &lt;source srcset="plateau-800.webp" type="image/webp"&gt;
  &lt;img src="plateau-800.jpg" width="800" height="533"
       alt="Plateau de cinq fromages affinés avec raisins et noix" loading="lazy"&gt;
&lt;/picture&gt;</code></pre>
<p>Width et height réservent la place de l'image et évitent les décalages de mise en page ; loading="lazy" diffère les images hors écran (pas pour l'image principale du haut de page).</p>
<h3>Exporter correctement</h3>
<ul>
<li><strong>Nommer</strong> en minuscules, sans espace ni accent : picto-panier-24.svg, plateau-decouverte-1600.webp.</li>
<li><strong>Dimensionner</strong> à la taille d'affichage réelle (et @2x), jamais une image de 4 000 pixels réduite par le navigateur.</li>
<li><strong>Compresser</strong> : qualité de 70 à 80 environ pour une photo, à ajuster à l'œil ; nettoyer les SVG des métadonnées d'éditeur.</li>
<li><strong>Couleurs</strong> : sRGB pour le web, CMJN avec le profil de l'imprimeur pour l'impression.</li>
<li><strong>Impression</strong> : PDF/X, polices incorporées, images à 300 ppp, <strong>fonds perdus</strong> (souvent 3 mm, selon l'imprimeur), traits de coupe, marges de sécurité.</li>
<li><strong>Métadonnées</strong> : retirer les coordonnées GPS d'une photo avant publication.</li>
</ul>
<h3>Sobriété : le RGESN</h3>
<p>Le <strong>RGESN</strong> (référentiel général d'écoconception de services numériques, porté notamment par l'Arcep, l'Arcom et la DINUM) demande d'adapter la taille et le format des images, de les compresser, de limiter les vidéos en lecture automatique et de préférer le vectoriel quand c'est possible. Une page plus légère s'affiche plus vite, surtout sur une connexion mobile faible.</p>
<h3>Application au fil rouge</h3>
<p>Inès livre le logo de la fromagerie en SVG optimisé pour le site, en PNG transparent de 512 et 1 024 pixels pour les réseaux sociaux et en PDF vectoriel CMJN pour l'imprimeur, en versions couleur, brune et blanche, avec le fichier source. Les photos de produits sont exportées en AVIF et WebP à 800 et 1 600 pixels de large, avec un JPEG de repli : l'accueil passe de 6,2 Mo d'images à moins de 600 ko.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Vectoriel pour logos et pictogrammes, matriciel pour les photographies.</li>
<li>Web : SVG, WebP, AVIF avec repli, dimensions en pixels et @2x ; impression : PDF/X, CMJN, 300 ppp, fonds perdus.</li>
<li>Nommer, dimensionner, compresser, nettoyer les métadonnées ; le RGESN invite à la sobriété.</li>
</ul></div>`,
  },
  {
    title: "1.6 – Retouche, détourage, iconographie et pictogrammes",
    content: `<h3>Travailler de façon non destructive</h3>
<p>On ne modifie jamais directement les pixels d'origine : on conserve le fichier source, on duplique le calque de fond, on utilise des <strong>calques de réglage</strong> (niveaux, courbes, teinte et saturation, balance des couleurs), des <strong>masques de fusion</strong> (noir pour masquer, blanc pour révéler) et des <strong>objets dynamiques</strong> qui préservent la qualité lors des transformations. Chaque décision reste réversible.</p>
<h3>Les corrections courantes</h3>
<ol>
<li><strong>Recadrer et redresser</strong> selon le format de destination (carré, 4:5, 16:9).</li>
<li><strong>Corriger l'exposition</strong> par niveaux ou courbes, sans brûler les hautes lumières.</li>
<li><strong>Corriger la balance des blancs</strong> : une dominante jaune ou verte rend un produit alimentaire peu appétissant.</li>
<li><strong>Nettoyer</strong> miettes, poussières ou étiquettes avec les outils correcteurs.</li>
<li><strong>Accentuer</strong> la netteté en dernier, à la taille finale, avec modération.</li>
</ol>
<h3>Le détourage</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Sujet</th><th>Méthode</th><th>Vigilance</th></tr>
<tr><td>Contours nets (pot, boîte)</td><td>Outil plume, tracé converti en masque</td><td>Points juste à l'intérieur du contour</td></tr>
<tr><td>Contours irréguliers (croûte, fromage coulant)</td><td>Sélection du sujet, puis affinage du masque</td><td>Contrôle à 200 % sur fond noir puis blanc</td></tr>
<tr><td>Cheveux, herbes</td><td>Affinage des contours ou masque de couche</td><td>Supprimer le halo de couleur du fond d'origine</td></tr>
<tr><td>Série de produits</td><td>Prise de vue sur fond uni, traitement par lot</td><td>Le détourage commence à la prise de vue</td></tr>
</table>
<p>Les détourages automatiques assistés par IA sont efficaces, mais il faut toujours vérifier le contour et ajouter une ombre cohérente pour que l'objet ne flotte pas.</p>
<h3>Retoucher sans tromper</h3>
<p>Modifier l'aspect réel d'un produit (taille, couleur, quantité) peut constituer une <strong>pratique commerciale trompeuse</strong> au sens du Code de la consommation. Depuis le 1er octobre 2017, les photographies commerciales de mannequins dont la silhouette a été modifiée doivent porter la mention <strong>« photographie retouchée »</strong> (article L. 2133-2 du Code de la santé publique). On corrige la lumière, la couleur et la propreté ; on n'invente jamais ce que le client ne recevra pas.</p>
<h3>L'iconographie et les pictogrammes</h3>
<p>L'<strong>iconographie</strong> est l'ensemble cohérent des images d'un projet. Le <strong>pictogramme</strong> représente un objet, une action ou un état (panier, recherche, menu, retrait en magasin). Un jeu réussi respecte :</p>
<ul>
<li><strong>une grille commune</strong>, souvent 24 × 24 px avec une zone de sécurité de 2 px ;</li>
<li><strong>un style unique</strong> : contour ou plein, même épaisseur de trait (par exemple 2 px), mêmes arrondis ;</li>
<li><strong>des métaphores reconnues</strong> : loupe pour chercher, panier pour acheter ;</li>
<li><strong>un libellé</strong> dès que le sens n'est pas universel ;</li>
<li><strong>un contraste de 3:1</strong> pour un pictogramme nécessaire à la compréhension (WCAG 2.2, critère 1.4.11).</li>
</ul>
<p>Selon le RGAA 4.1 (thématique « Images »), un pictogramme <strong>décoratif</strong> accompagné d'un texte visible est ignoré des technologies d'assistance (alt vide ou aria-hidden="true" sur un SVG) ; un pictogramme <strong>porteur d'information</strong> seul reçoit une alternative qui décrit sa fonction : « Voir mon panier », et non « icône de panier ».</p>
<p>Des bibliothèques sont diffusées sous licence libre, par exemple Material Symbols (Apache 2.0), Lucide (ISC) ou les icônes gratuites de Font Awesome (Creative Commons BY 4.0, avec citation de l'auteur). On lit la licence et l'on ne mélange pas des bibliothèques de styles différents.</p>
<h3>Application au fil rouge</h3>
<p>Les photos fournies par la fromagerie, prises au téléphone, ont une lumière jaune et des fonds encombrés. Inès organise une séance simple : table près d'une fenêtre, fond papier crème, réflecteur blanc. Les fromages sont détourés puis affinés au masque, avec une ombre douce commune. Elle dessine huit pictogrammes sur une grille de 24 px, trait et arrondis de 2 px : panier, retrait en boutique, cloche à fromage, coffret, fidélité, horaires, livraison locale, allergènes. Ce dernier est toujours accompagné de son libellé.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Retouche non destructive : calques de réglage, masques, objets dynamiques, source conservée.</li>
<li>Détourage : plume pour les contours nets, sélection et affinage pour les contours complexes.</li>
<li>Retoucher sans tromper ; mention « photographie retouchée » pour une silhouette modifiée.</li>
<li>Pictogrammes : grille, style unique, métaphores connues, libellé, contraste 3:1, alternative s'ils portent une information.</li>
</ul></div>`,
  },
  {
    title: "1.7 – Droits d'auteur, licences, droit à l'image et IA générative d'images",
    content: `<h3>Le droit d'auteur : une protection automatique</h3>
<p>Selon le <strong>Code de la propriété intellectuelle</strong> (CPI), l'auteur est propriétaire de son œuvre <strong>du seul fait de sa création</strong>, sans dépôt (article L. 111-1), si elle est originale, c'est-à-dire empreinte de sa personnalité. Logo, illustration, photographie, police ou maquette peuvent être protégés.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Volet</th><th>Contenu</th><th>Caractéristiques</th></tr>
<tr><td>Droit moral</td><td>Paternité, respect de l'œuvre, divulgation, retrait</td><td>Perpétuel, inaliénable, imprescriptible (art. L. 121-1)</td></tr>
<tr><td>Droits patrimoniaux</td><td>Reproduction et représentation</td><td>Cessibles ; vie de l'auteur et 70 ans après sa mort (art. L. 123-1)</td></tr>
</table>
<h3>Céder ses droits à un client</h3>
<p>Payer une création ne suffit pas à en acquérir les droits : la cession est écrite, chaque droit cédé est mentionné distinctement et son domaine d'exploitation délimité <strong>quant à son étendue, sa destination, son lieu et sa durée</strong> (art. L. 131-3). Le contrat précise donc les supports, le territoire, la durée, l'exclusivité et le prix. Être <strong>salarié</strong> ne transfère pas automatiquement les droits sur les créations graphiques à l'employeur (le régime automatique vise les logiciels, art. L. 113-9) : le studio organise la chaîne des droits par contrat. Inès ne négocie pas elle-même, mais elle ne promet jamais « tous les droits » oralement.</p>
<h3>Utiliser les créations des autres : les licences</h3>
<p>Une image accessible en ligne <strong>n'est pas libre de droits</strong>. Il faut une autorisation, en général une licence :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Licence</th><th>Ce qu'elle permet</th><th>Précautions</th></tr>
<tr><td>Banque d'images « libre de droits »</td><td>Usages multiples contre un paiement unique</td><td>Ni gratuit ni illimité : logo, revente ou usages sensibles souvent exclus</td></tr>
<tr><td>Droits gérés</td><td>Usage défini (support, durée, tirage, territoire)</td><td>Tout autre usage se renégocie</td></tr>
<tr><td>Creative Commons</td><td>Gratuit sous conditions : BY (citer), SA (partage à l'identique), NC (pas d'usage commercial), ND (pas de modification)</td><td>NC interdit la boutique d'un commerçant ; ND interdit le recadrage</td></tr>
<tr><td>CC0, domaine public</td><td>Sans condition de droit d'auteur</td><td>Personnes, marques et lieux représentés peuvent rester protégés</td></tr>
</table>
<p>On tient un <strong>registre des ressources</strong> (fichier, source, auteur, licence, date, capture de la licence) pour prouver le droit d'usage en cas de réclamation. Les <strong>marques</strong> et labels se reproduisent selon leurs règles d'usage.</p>
<h3>Le droit à l'image</h3>
<p>Le droit au respect de la vie privée (article 9 du Code civil) permet à chacun de s'opposer à la diffusion de son image. Publier la photo d'une personne identifiable exige son <strong>autorisation écrite</strong> (supports, durée, finalité), celle des parents pour un mineur. Cette image est aussi une <strong>donnée personnelle</strong> au sens du RGPD.</p>
<h3>L'IA générative d'images</h3>
<p>Les générateurs d'images sont utiles pour explorer des pistes, produire esquisses, planches d'ambiance ou fonds. En production finale, ils posent plusieurs questions :</p>
<ul>
<li><strong>Protection du résultat</strong> : le droit français protège l'œuvre d'une personne physique ; une image produite sans apport créatif humain déterminant a de fortes chances de ne pas être protégée. Mauvais choix pour un logo.</li>
<li><strong>Contrefaçon</strong> : un résultat peut reproduire une œuvre existante, le style reconnaissable d'un artiste vivant ou une marque ; celui qui publie en répond.</li>
<li><strong>Entraînement</strong> : la fouille de textes et de données est permise sauf opposition de l'auteur (CPI, art. L. 122-5-3, issu de la directive (UE) 2019/790) ; plusieurs contentieux sont en cours.</li>
<li><strong>Conditions d'utilisation</strong> de chaque outil (usage commercial, propriété des sorties) : à lire et archiver.</li>
<li><strong>Transparence</strong> : le règlement (UE) 2024/1689 sur l'IA impose, à son article 50, applicable depuis le 2 août 2026, de signaler les hypertrucages (images réalistes de personnes, lieux ou événements existants générées ou manipulées).</li>
<li><strong>Loyauté</strong> : présenter un fromage généré comme une photo des produits vendus tromperait les clients.</li>
</ul>
<p>Bonne pratique en studio : IA pour l'idéation et les éléments secondaires, résultats retravaillés, jamais « à la manière de » un artiste vivant, jamais pour le logo ni pour montrer les produits, outil et prompt documentés, client informé par écrit.</p>
<h3>Application au fil rouge</h3>
<p>La fromagère propose une photo de vaches trouvée sur un moteur de recherche ; elle appartient à un photographe, sans licence affichée. Inès la remplace par une image sous licence achetée par le studio et inscrite au registre. Pour les réseaux sociaux, elle explore trois ambiances de fond avec un générateur d'images, puis redessine à la main en vectoriel celle qui est retenue. Les portraits de l'équipe sont publiés après signature d'autorisations écrites.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Droit d'auteur automatique : droit moral incessible, droits patrimoniaux cédés par écrit et délimités (CPI, art. L. 131-3).</li>
<li>Vérifier la licence de toute ressource (BY, SA, NC, ND, CC0) et tenir un registre.</li>
<li>Autorisation écrite de toute personne identifiable ; son image est une donnée personnelle.</li>
<li>IA générative : résultat rarement protégé, risque de contrefaçon, transparence (règlement IA, art. 50) ; jamais pour le logo ni pour simuler les produits.</li>
</ul></div>`,
  },
  {
    title: "1.8 – La charte graphique du client fil rouge et l'exercice pratique corrigé",
    content: `<h3>À quoi sert une charte graphique</h3>
<p>La charte graphique fixe les règles d'utilisation de l'identité visuelle d'une marque, pour que tous les supports restent cohérents quels que soient leurs auteurs. Pour un UI designer, elle est le point de départ du <strong>design system</strong> : couleurs, typographies et pictogrammes y deviennent des variables (design tokens) et des composants (compétence C2).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Contenu attendu</th></tr>
<tr><td>Plateforme de marque</td><td>Valeurs, personnalité, cible, ton</td></tr>
<tr><td>Logo</td><td>Versions, zone de protection, taille minimale, déclinaisons couleur, monochrome, négatif, interdits (déformer, recolorer, poser sur un fond chargé)</td></tr>
<tr><td>Couleurs</td><td>Palette, couleurs sémantiques, valeurs HEX, RVB, CMJN, combinaisons texte et fond autorisées avec leur contraste</td></tr>
<tr><td>Typographie</td><td>Familles, graisses, échelle, interlignages, licences</td></tr>
<tr><td>Iconographie</td><td>Style photographique, style d'illustration, règles des pictogrammes</td></tr>
<tr><td>Grilles et gabarits</td><td>Grilles web et mobile, espacements, gabarits réseaux sociaux et impression</td></tr>
<tr><td>Accessibilité et livrables</td><td>Contrastes, tailles minimales, alternatives textuelles ; liste, formats et nommage des fichiers</td></tr>
</table>
<h3>La charte de la Fromagerie Belcourt (extrait)</h3>
<p>Parmi trois pistes présentées sur planches d'ambiance, la fromagère retient « Cave et prairie » : authentique, chaleureuse, lisible et moderne.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Règle</th></tr>
<tr><td>Personnalité</td><td>Experte, généreuse, proche ; on parle de goût et de saisons, sans jargon</td></tr>
<tr><td>Logo</td><td>Meule stylisée formant un « B », vectorielle, avec le nom en serif ; zone de protection égale à la hauteur du « B » ; taille minimale 32 px à l'écran, 15 mm à l'impression</td></tr>
<tr><td>Couleurs</td><td>Ocre « croûte » #C67822 (grands titres, illustrations ; CMJN validé sur épreuve) ; ocre foncé #8A4F12 (liens) ; brun « cave » #3B2A1E (textes) ; crème « lait » #FFF6E5 (fond, environ 60 %) ; vert « herbe » #2F6B3A (bouton principal, texte blanc)</td></tr>
<tr><td>Typographies</td><td>Serif marquée pour les titres, linéale à grande hauteur d'x pour le texte et l'interface ; SIL Open Font License, auto-hébergées</td></tr>
<tr><td>Photographies</td><td>Lumière naturelle, fond crème ou bois clair, cadrage serré, uniquement des produits réellement vendus</td></tr>
<tr><td>Pictogrammes</td><td>Grille 24 px, trait et arrondis de 2 px, brun « cave », libellé dans la navigation</td></tr>
</table>
<h3>Exercice pratique : le visuel de lancement de la boutique en ligne</h3>
<p><strong>Contexte.</strong> La boutique en ligne ouvre dans trois semaines. Vous êtes Inès. La fromagère demande : un pictogramme « Retrait en boutique » pour l'application ; un visuel carré de 1 080 × 1 080 px pour les réseaux sociaux, avec l'accroche « La fromagerie s'invite chez vous » et la mention « Commandez en ligne, retirez à Juvisy » ; la livraison des fichiers. Elle fournit une photo de plateau prise au téléphone (fond encombré, lumière jaune) et suggère de « prendre une belle photo de vaches sur Google » et de générer par IA « un fromage qui coule, plus appétissant que les nôtres ».</p>
<ol>
<li>Décrivez la méthode de dessin du pictogramme et justifiez son format de livraison. (4 points)</li>
<li>Décrivez la retouche et le détourage de la photo du plateau. (4 points)</li>
<li>Proposez la composition du visuel carré, avec au moins une vérification de contraste chiffrée. (5 points)</li>
<li>Répondez par écrit aux deux suggestions de la fromagère. (4 points)</li>
<li>Listez les fichiers livrés : format, dimensions, nom. (3 points)</li>
</ol>
<h3>Corrigé et barème (sur 20 points)</h3>
<p><strong>1. Pictogramme (4 points).</strong> Dessin vectoriel sur une grille de 24 × 24 px avec zone de sécurité de 2 px (1 pt). Style de la charte : trait et arrondis de 2 px, brun « cave » (1 pt). Métaphore claire (façade avec auvent et sac), testée auprès de quelques personnes, accompagnée du libellé dans l'application (1 pt). Livraison en SVG optimisé, net à toutes les tailles et colorable en CSS, avec une alternative textuelle s'il sert seul de bouton (1 pt).</p>
<p><strong>2. Retouche et détourage (4 points).</strong> Original conservé, calques de réglage et masques (1 pt). Balance des blancs corrigée, puis exposition par niveaux ou courbes (1 pt). Sélection du sujet, affinage du masque, contrôle sur fond noir et blanc, ombre douce cohérente (1 pt). Retouche honnête : nettoyage autorisé, mais ni quantité, ni taille, ni aspect modifiés (1 pt). Proposer de refaire la photo en lumière naturelle sur fond crème est valorisé.</p>
<p><strong>3. Composition (5 points).</strong> Un seul point focal : le plateau détouré sur environ deux tiers du visuel (1 pt). Hiérarchie : accroche en serif, grande, en haut ; mention en linéale, plus petite ; logo en bas dans sa zone de protection (1 pt). Marges régulières multiples de 8 (64 ou 80 px), alignements, espace blanc (1 pt). Palette 60-30-10 : fond crème, textes brun, accent vert ou ocre (1 pt). Contraste : brun #3B2A1E sur crème #FFF6E5 au-delà de 12:1, conforme ; ocre #C67822 sur crème environ 3:1, admis seulement en grand texte ; texte de l'image repris dans la description de la publication, car il n'est pas lu par les technologies d'assistance (1 pt).</p>
<p><strong>4. Réponse à la cliente (4 points).</strong> Photo trouvée en ligne : refus argumenté (protégée dès sa création ; accessible ne veut pas dire autorisée) et alternative : image sous licence compatible avec un usage commercial (pas NC), inscrite au registre, ou vraie photo de la ferme partenaire avec autorisation des personnes visibles (2 pts). Fromage généré : refus argumenté (le visuel doit montrer les produits réellement vendus, sinon risque de pratique trompeuse et perte de confiance ; image rarement protégée) et alternative : séance photo soignée des vrais fromages, IA réservée à l'exploration d'ambiances retravaillées (2 pts). Ton courtois et pédagogique.</p>
<p><strong>5. Livraison (3 points).</strong> Noms en minuscules, sans espace ni accent (1 pt) : picto-retrait-boutique-24.svg ; visuel-lancement-1080.jpg ou .png en sRGB, sous 1 Mo ; plateau-detoure-1600.webp et .png transparent (1 pt). Sources avec calques conservées, registre mis à jour, texte alternatif fourni : « Plateau de fromages de la Fromagerie Belcourt. La fromagerie s'invite chez vous : commandez en ligne, retirez à Juvisy » (1 pt).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Partie</th><th>Points</th><th>Critère principal</th></tr>
<tr><td>1. Pictogramme</td><td>4</td><td>Vectoriel, grille, style de la charte, libellé, SVG</td></tr>
<tr><td>2. Retouche et détourage</td><td>4</td><td>Non destructif, couleur juste, contour propre, honnêteté</td></tr>
<tr><td>3. Composition</td><td>5</td><td>Point focal, hiérarchie, grille, palette, contraste vérifié</td></tr>
<tr><td>4. Réponse à la cliente</td><td>4</td><td>Droit d'auteur, licences, IA générative, loyauté</td></tr>
<tr><td>5. Livraison</td><td>3</td><td>Formats, nommage, sources, texte alternatif</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td><td>Réussite conseillée : 12/20, sans note nulle aux parties 3 et 4</td></tr>
</table>
<p>Conservez cet exercice : c'est une première trace pour votre Dossier Professionnel et votre présentation de projet.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La charte fixe logo, couleurs (HEX, RVB, CMJN), typographies, iconographie, grilles, accessibilité et livrables ; elle prépare le design system.</li>
<li>Chaque règle se justifie : contraste mesuré, licence vérifiée, taille minimale définie.</li>
<li>Un visuel professionnel combine composition, retouche honnête, droits vérifiés et fichiers bien nommés.</li>
</ul></div>`,
  },
];
