import type { CourseChapter } from "../courseContent";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 2, sections 2.10 à 2.13. */
export const SECTIONS_2_C: CourseChapter["sections"] = [
  {
    title: "2.10 – Protocole personnalisé côté rehaussement : pad, produits et temps pour Camille",
    content: `<h3>Le choix de la taille du pad</h3>
<p>Le pad (ou bigoudi, ou shield) est un support en silicone, à usage unique ou nettoyable et désinfectable selon le fabricant, collé sur la paupière mobile. Les cils sont relevés et plaqués sur lui. Sa taille détermine la courbure obtenue : <strong>plus le pad est petit, plus la courbure est forte</strong> ; plus il est grand, plus le relevé est doux et ouvert. On le choisit d'abord en fonction de la longueur des cils.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Taille de pad</th><th>Longueur de cils indicative</th><th>Résultat</th><th>Points de vigilance</th></tr>
<tr><td>S</td><td>Cils courts, environ 6 mm et moins</td><td>Courbure marquée, cils bien relevés malgré leur longueur</td><td>Sur des cils plus longs, risque de cils « frisés » ou retournés vers la paupière</td></tr>
<tr><td>M</td><td>Cils d'environ 6 à 8 mm</td><td>Courbure franche et naturelle</td><td>Taille la plus utilisée ; vérifier que les pointes ne dépassent pas largement le haut du pad</td></tr>
<tr><td>L</td><td>Cils d'environ 8 à 10 mm</td><td>Relevé ouvert, plus doux</td><td>Sur cils courts, les cils n'atteignent pas la courbe : effet faible</td></tr>
<tr><td>XL</td><td>Cils longs, environ 10 mm et plus</td><td>Relevé élégant, très ouvert, sans effet frisé</td><td>Vérifier l'adaptation à la paupière (pad trop grand qui déborde)</td></tr>
</table>
<p>Ces correspondances sont des repères : les gammes de pads varient selon les fabricants (certaines numérotent de 1 à 5). Le bon pad est celui sur lequel la majorité des cils, une fois relevés, couvrent environ la moitié à deux tiers de sa hauteur sans dépasser au-delà du sommet. On peut combiner deux tailles sur un même œil si les cils sont nettement plus courts au coin interne. On choisit aussi la taille en fonction de la paupière : sur une paupière tombante, le pad doit pouvoir être positionné au ras du bord libre sans tirer sur la peau.</p>
<h3>Les produits et leur rôle</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Produit</th><th>Rôle</th><th>Points de vigilance</th></tr>
<tr><td>Préparation</td><td>Nettoyant/dégraissant adapté au contour de l'œil</td><td>Éliminer sébum et maquillage pour une bonne action des produits</td><td>Ne pas laisser de résidu ; cils parfaitement secs</td></tr>
<tr><td>Fixation des cils</td><td>Colle ou gel spécifique de rehaussement (le plus souvent hydrosoluble)</td><td>Maintenir chaque cil plaqué sur le pad</td><td>Ce n'est pas une colle cyanoacrylate d'extensions ; quantité minimale</td></tr>
<tr><td>Étape 1</td><td>Lotion de mise en forme (à base de thioglycolates ou de cystéamine)</td><td>Assouplir la structure du cil pour lui donner la forme du pad</td><td>Usage professionnel, concentrations restreintes : se référer à l'étiquetage et à la notice ; jamais au contact de la peau ni de l'œil ; ne pas imprégner les pointes</td></tr>
<tr><td>Étape 2</td><td>Fixateur / neutralisant</td><td>Fixer la nouvelle forme</td><td>Temps selon la notice, en général comparable à l'étape 1</td></tr>
<tr><td>Étape 3 (option)</td><td>Teinture de cils + révélateur</td><td>Colorer les cils clairs</td><td>Colorants encadrés par les annexes du règlement (CE) n° 1223/2009, usage professionnel, test préalable conforme à la notice</td></tr>
<tr><td>Finition</td><td>Soin nourrissant (huile ou sérum selon gamme)</td><td>Gainer et assouplir le cil après l'action chimique</td><td>Après le retrait de tous les produits</td></tr>
</table>
<p>Avant d'utiliser un produit, Inès relit sa notice et son étiquetage : personne responsable, numéro de lot, liste des ingrédients, période après ouverture ou date de durabilité minimale, précautions d'emploi (article 19 du règlement (CE) n° 1223/2009). Elle note le lot de chaque produit dans la fiche cliente. Elle consulte la fiche de données de sécurité pour les pictogrammes et mentions de danger (règlement CLP n° 1272/2008) et pour les protections nécessaires pour elle-même.</p>
<h3>Adapter les temps de pose à la nature des cils</h3>
<p>Le temps de pose de la lotion de mise en forme est le réglage le plus sensible. <strong>La notice du produit fait toujours foi</strong> ; elle donne en général des fourchettes selon la nature des cils. Le tableau ci-dessous reprend un <strong>exemple fictif de notice</strong> pour montrer la logique ; vous devrez le remplacer par les valeurs du produit que vous utilisez.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Nature des cils</th><th>Étape 1 (exemple fictif)</th><th>Étape 2 (exemple fictif)</th><th>Logique</th></tr>
<tr><td>Fins, clairs, fragilisés, déjà traités</td><td>Bas de fourchette (ex. 6 à 8 min)</td><td>Ex. 6 à 8 min</td><td>Ils réagissent vite : risque de cils secs, frisés ou cassants</td></tr>
<tr><td>Normaux</td><td>Milieu de fourchette (ex. 8 à 10 min)</td><td>Ex. 8 à 10 min</td><td>Cas le plus fréquent</td></tr>
<tr><td>Épais, foncés, résistants</td><td>Haut de fourchette (ex. 10 à 12 min)</td><td>Ex. 10 à 12 min</td><td>Ils résistent davantage à la mise en forme</td></tr>
</table>
<p>D'autres facteurs conduisent à rester dans le bas de la fourchette : yeux sensibles, rehaussement précédent récent (attendre le renouvellement des cils, en général plusieurs semaines), cils abîmés, âge avancé. En cas de doute, il vaut mieux un relevé un peu moins marqué qu'un cil abîmé : un temps insuffisant se rattrape à la séance suivante, un cil « brûlé » ne se rattrape pas.</p>
<h3>Le protocole personnalisé de Camille (fictive)</h3>
<p><strong>Diagnostic</strong> : 27 ans, porte des lentilles, yeux sensibles, cils droits et clairs (blonds), densité moyenne, diamètre moyen, sains, longueur 5 / 7 / 7 mm. Demande : « des cils qui se voient sans mascara ». Questionnaire de contre-indications sans exclusion.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Choix d'Inès</th><th>Justification</th></tr>
<tr><td>Technique</td><td>Rehaussement + teinture</td><td>Demande de courbure et de couleur ; cils droits et clairs ; pas de besoin de longueur</td></tr>
<tr><td>Test préalable teinture</td><td>Réalisé avant la séance, dans le délai indiqué par la notice (souvent 48 heures), zone et mode opératoire de la notice, résultat noté</td><td>Yeux sensibles ; exigence de la notice ; traçabilité</td></tr>
<tr><td>Lentilles</td><td>Retirées avant la prestation, rangées dans leur étui avec la solution de Camille ; remise après la prestation selon les recommandations de son ophtalmologiste, et pas de remise en cas de gêne</td><td>Les produits et vapeurs ne doivent pas être piégés sous une lentille</td></tr>
<tr><td>Pad</td><td>M sur l'ensemble de l'œil ; S envisagé au coin interne (5 mm) si les cils n'y atteignent pas la courbe</td><td>Cils de 5 à 7 mm, droits : courbure franche souhaitée sans effet frisé</td></tr>
<tr><td>Étape 1</td><td>Bas de fourchette de la notice (dans l'exemple fictif : 7 à 8 min), appliquée de la base jusqu'aux deux tiers environ du cil, sans contact avec la peau</td><td>Cils clairs, réactifs ; yeux sensibles</td></tr>
<tr><td>Étape 2</td><td>Temps de la notice, équivalent à l'étape 1</td><td>Fixation complète de la forme</td></tr>
<tr><td>Teinture</td><td>Teinte brun-noir plutôt que noir intense, temps de la notice, retrait soigneux</td><td>Résultat naturel sur une carnation claire</td></tr>
<tr><td>Confort</td><td>Coton humide ou patch sous l'œil, cliente informée de signaler immédiatement tout picotement ; arrêt et rinçage si gêne</td><td>Yeux sensibles</td></tr>
<tr><td>Après-soins</td><td>Pas d'eau, de vapeur ni de mascara pendant le délai indiqué par la notice (souvent 24 heures) ; pas de frottement</td><td>Stabilisation de la forme</td></tr>
</table>
<p>Inès inscrit dans la fiche : taille de pad, produits et lots, temps réels, résultat du test, réaction éventuelle et conseils donnés. Si Camille revient dans six semaines, ces informations permettront d'ajuster (par exemple 1 minute de plus si le relevé a été trop doux).</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Plus le pad est petit, plus la courbure est forte : S pour cils courts, M pour 6–8 mm, L pour 8–10 mm, XL pour cils longs (repères à adapter à la gamme).</li>
<li>Lotions à base de thioglycolates ou de cystéamine : usage professionnel, concentrations restreintes, étiquetage et notice font foi.</li>
<li>Cils fins, clairs, fragilisés ou yeux sensibles : bas de fourchette de la notice.</li>
<li>Teinture : test préalable conforme à la notice ; lentilles toujours retirées ; tout est tracé dans la fiche.</li>
</ul></div>`,
  },
  {
    title: "2.11 – Présenter le protocole, recueillir le consentement et gérer les attentes",
    content: `<h3>Le moment où la cliente décide</h3>
<p>Le meilleur mapping du monde n'a de valeur que si la cliente l'a compris et accepté. La présentation du protocole intervient après le diagnostic et avant toute prestation. Elle prend quelques minutes, se fait <strong>cliente assise, face à la praticienne</strong>, et suit un ordre simple.</p>
<h3>Les six points d'une présentation complète</h3>
<ol>
<li><strong>Ce que j'ai observé</strong>, en termes simples et valorisants : « Vos cils sont fins mais nombreux au centre ; votre paupière couvre un peu le coin externe. »</li>
<li><strong>Ce que je vous propose et pourquoi</strong> : technique, effet, ce que l'on va mettre en valeur.</li>
<li><strong>Ce que vous pouvez attendre</strong> et ce que la prestation ne fera pas : résultat probable, durée, limites.</li>
<li><strong>Le déroulement</strong> : durée, position, yeux fermés, sensations possibles (odeur, légère fraîcheur), signal pour interrompre.</li>
<li><strong>L'entretien et le suivi</strong> : délais sans eau, gestes à éviter, rythme de retouche ou de renouvellement.</li>
<li><strong>Le prix</strong> de la prestation et, le cas échéant, des retouches, tel qu'il est affiché.</li>
</ol>
<p>On termine par une question ouverte : « Qu'est-ce qui vous paraît le moins clair ? » plutôt que « Vous avez des questions ? », qui appelle un « non » réflexe.</p>
<h3>Le consentement éclairé</h3>
<p>Le consentement est éclairé quand la cliente a reçu une information compréhensible sur la prestation, ses limites, ses risques (irritation, réaction allergique, chute prématurée en cas de non-respect des consignes) et ses alternatives, et qu'elle accepte librement. En pratique, à L'Atelier Prunelle :</p>
<ul>
<li>la cliente signe le questionnaire de contre-indications (module 1) et une fiche de consentement indiquant la technique retenue, l'effet, les produits principaux et les consignes d'après-soin ;</li>
<li>le consentement à la photographie est <strong>distinct</strong> : on peut accepter la prestation et refuser la photo ; on peut accepter une photo pour le dossier et refuser sa publication ;</li>
<li>les informations relatives à la santé (allergies, traitements, chirurgie oculaire) sont des données de santé au sens de l'article 9 du RGPD (règlement (UE) 2016/679) : elles ne sont collectées que si elles sont nécessaires à la sécurité de la prestation, conservées de façon confidentielle et jamais communiquées à des tiers ; la CNIL publie des recommandations utiles pour les professionnels ;</li>
<li>la cliente peut retirer son consentement à tout moment, y compris pendant la prestation : on s'arrête, on sécurise (retrait des produits, rinçage si nécessaire) et on trace.</li>
</ul>
<h3>Le prix affiché</h3>
<p>Les prix des prestations doivent être portés à la connaissance de la clientèle avant la prestation, de manière lisible (affichage en cabine, sur la vitrine ou le site de réservation). Le prix annoncé oralement doit correspondre au prix affiché, et tout supplément (retouche tardive assimilée à une pose complète, dépose d'une pose faite ailleurs) doit être annoncé avant. Exemple de grille <strong>fictive</strong> de L'Atelier Prunelle :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Prestation (tarifs fictifs)</th><th>Prix TTC</th><th>Précision affichée</th></tr>
<tr><td>Pose complète cil à cil</td><td>95 €</td><td>Environ 2 h, mapping personnalisé inclus</td></tr>
<tr><td>Pose cil à cil légère</td><td>75 €</td><td>Environ 1 h 30</td></tr>
<tr><td>Retouche jusqu'à 3 semaines</td><td>50 €</td><td>Au-delà de 4 semaines : tarif pose complète</td></tr>
<tr><td>Dépose</td><td>20 €</td><td>Offerte si suivie d'une pose</td></tr>
<tr><td>Rehaussement de cils</td><td>55 €</td><td>Environ 1 h</td></tr>
<tr><td>Teinture de cils</td><td>20 €</td><td>Test préalable inclus</td></tr>
<tr><td>Rehaussement + teinture</td><td>65 €</td><td>Test préalable inclus</td></tr>
</table>
<h3>Gérer une attente irréaliste</h3>
<p>Certaines demandes ne peuvent pas être satisfaites sans mettre le cil en danger ou sans décevoir. Exemples fréquents : « Je veux les cils de cette photo » (photo d'un effet volume très dense sur des cils fins), « Je veux que ça tienne deux mois », « Je veux 14 mm partout » sur des cils de 6 mm. La méthode d'Inès :</p>
<ol>
<li><strong>Accueillir</strong> la demande sans la juger : « Je comprends ce qui vous plaît dans cette photo : le regard très ouvert. »</li>
<li><strong>Expliquer la limite</strong> avec un fait observable : « Vos cils mesurent 6 mm et sont fins ; une extension de 14 mm ferait levier à chaque clignement et vous risqueriez de les perdre. »</li>
<li><strong>Proposer ce qui est possible</strong> et ce qui s'en rapproche : « Je peux ouvrir le regard avec une courbure plus marquée et 8 à 9 mm au maximum. »</li>
<li><strong>Laisser le choix</strong>, y compris celui de ne rien faire, sans pression commerciale.</li>
<li><strong>Tracer</strong> la demande initiale et la décision dans la fiche.</li>
</ol>
<p>Refuser une prestation qui abîmerait le cil n'est pas un échec commercial : c'est ce qui construit la confiance et évite des réclamations. Une cliente bien informée revient ; une cliente déçue ou abîmée ne revient pas.</p>
<h3>Honnêteté des simulations et des photos</h3>
<ul>
<li>Ne montrez comme « exemples de résultats » que <strong>vos propres réalisations</strong>, photographiées avec l'accord écrit des clientes.</li>
<li>Pas de filtre, de retouche ni d'image générée présentée comme un résultat réel. Si vous utilisez un croquis ou une simulation pour expliquer un effet, dites-le clairement : « C'est un schéma, pas une photo. »</li>
<li>Ne promettez pas une durée de tenue précise : elle dépend du cycle des cils et de l'entretien. Donnez une fourchette et les conditions.</li>
</ul>
<h3>Adapter la communication : l'exemple de Mme Duval (fictive)</h3>
<p>Mme Duval est malentendante. Inès se place face à elle, dans la lumière, articule sans crier, utilise des phrases courtes et vérifie la compréhension en lui demandant de reformuler. Elle s'appuie sur la fiche de consentement écrite et un schéma. Surtout, elle convient d'un <strong>signal avant de commencer</strong> : pendant un rehaussement, les yeux sont fermés et Mme Duval ne pourra plus lire sur les lèvres. Inès lui touchera doucement l'épaule pour annoncer chaque étape ; Mme Duval lèvera la main pour signaler une gêne.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Six points : observation, proposition, attentes et limites, déroulement, entretien, prix.</li>
<li>Consentement éclairé écrit ; consentement photo distinct ; données de santé protégées (RGPD art. 9).</li>
<li>Prix affiché avant la prestation, suppléments annoncés.</li>
<li>Attente irréaliste : accueillir, expliquer par un fait, proposer le possible, laisser choisir, tracer.</li>
<li>Uniquement ses propres photos, sans retouche ; une simulation est annoncée comme telle.</li>
</ul></div>`,
  },
  {
    title: "2.12 – Quiz corrigé",
    content: `<h3>Questions</h3>
<p><strong>Question 1.</strong> Dans quelle position observe-t-on d'abord la forme des yeux et la paupière tombante ?</p>
<ul><li>A. Cliente allongée, yeux fermés</li><li>B. Cliente assise, tête droite, regard à l'horizontale</li><li>C. Cliente allongée, regard vers le haut</li><li>D. Peu importe, la position ne change rien</li></ul>
<p><strong>Question 2.</strong> Pour des yeux ronds et rapprochés, quel effet est le plus cohérent ?</p>
<ul><li>A. Effet poupée, pic au centre</li><li>B. Longueurs maximales au coin interne</li><li>C. Œil de chat modéré, longueurs croissantes vers l'extérieur</li><li>D. Même longueur partout</li></ul>
<p><strong>Question 3.</strong> Pour un œil tombant, où place-t-on en général la longueur maximale ?</p>
<ul><li>A. Au coin externe</li><li>B. Aux deux tiers de la ligne (zone 4), avec une zone 5 plus courte</li><li>C. Au coin interne</li><li>D. On ne pose jamais d'extensions sur un œil tombant</li></ul>
<p><strong>Question 4.</strong> Quelle épaisseur est la plus adaptée en cil à cil sur des cils naturels fins ?</p>
<ul><li>A. 0,07 à 0,10 mm</li><li>B. 0,15 mm</li><li>C. 0,18 mm</li><li>D. 0,20 mm</li></ul>
<p><strong>Question 5.</strong> Quelle courbure possède une base plate puis remonte en angle, utile pour dégager un cil d'un pli de paupière ?</p>
<ul><li>A. J</li><li>B. B</li><li>C. C</li><li>D. L</li></ul>
<p><strong>Question 6.</strong> Pour un rehaussement, comment évolue la courbure selon la taille du pad ?</p>
<ul><li>A. Plus le pad est grand, plus la courbure est forte</li><li>B. Plus le pad est petit, plus la courbure est forte</li><li>C. La taille du pad n'a pas d'effet sur la courbure</li><li>D. Seul le temps de pose détermine la courbure</li></ul>
<p><strong>Question 7.</strong> Une cliente a des cils fins, clairs et des yeux sensibles. Quel temps de pose de la lotion de mise en forme retenir ?</p>
<ul><li>A. Le haut de la fourchette de la notice, pour être sûr du résultat</li><li>B. Le double du temps de la notice</li><li>C. Le bas de la fourchette de la notice</li><li>D. Un temps fixe de 15 minutes pour toutes les clientes</li></ul>
<p><strong>Question 8.</strong> Léa (fictive) présente des paupières gonflées un mois après une pose faite ailleurs. Que fait Inès ?</p>
<ul><li>A. Elle dépose les extensions puis repose avec une autre colle</li><li>B. Elle propose un rehaussement à la place</li><li>C. Elle n'effectue aucune prestation, reporte et conseille de consulter un médecin</li><li>D. Elle explique à Léa qu'il s'agit d'une allergie à la colle</li></ul>
<p><strong>Question 9.</strong> Quelle transition de longueur entre deux cils voisins assure un résultat homogène ?</p>
<ul><li>A. 1 mm</li><li>B. 3 mm</li><li>C. 4 mm</li><li>D. Aucune transition, on change de longueur d'une zone à l'autre</li></ul>
<p><strong>Question 10.</strong> Quelle pratique est conforme à l'honnêteté des photos présentées aux clientes ?</p>
<ul><li>A. Montrer des photos trouvées sur internet comme exemples de son travail</li><li>B. Montrer ses propres réalisations, avec accord écrit des clientes, sans retouche</li><li>C. Retoucher les photos pour masquer les irrégularités</li><li>D. Présenter une image générée comme un résultat réel</li></ul>
<h3>Correction</h3>
<p><strong>1 – B.</strong> La gravité modifie la peau de la paupière : la paupière tombante, l'axe de l'œil et l'asymétrie se lisent cliente assise, tête droite, regard à l'horizontale. L'examen rapproché se fait ensuite allongée.</p>
<p><strong>2 – C.</strong> L'œil rond gagne à être étiré et les yeux rapprochés demandent des longueurs courtes en interne : l'œil de chat modéré répond aux deux. L'effet poupée arrondirait encore l'œil ; des longueurs maximales en interne fermeraient l'espace entre les yeux.</p>
<p><strong>3 – B.</strong> Placer la longueur maximale au coin externe prolonge la ligne qui descend. L'effet écureuil (pic en zone 4, zone 5 plus courte), associé à une courbure plus relevée en externe, relève visuellement le regard. L'œil tombant n'est pas une contre-indication.</p>
<p><strong>4 – A.</strong> Sur des cils fins, on reste entre 0,07 et 0,10 mm pour ne pas surcharger le cil naturel. Les épaisseurs de 0,15 mm et plus sont réservées à des cils épais et sains.</p>
<p><strong>5 – D.</strong> La courbure L possède une base plate qui suit le cil puis une remontée franche : elle dégage le cil d'un pli de paupière, d'une arcade ou d'une paupière sans pli (monolid).</p>
<p><strong>6 – B.</strong> Plus le pad est petit, plus la courbure est forte. Un pad S convient aux cils courts ; sur des cils longs, il risque de les friser.</p>
<p><strong>7 – C.</strong> Les cils fins et clairs réagissent vite et les yeux sensibles appellent la prudence : on reste dans le bas de la fourchette indiquée par la notice, qui fait toujours foi. Un relevé un peu doux se corrige à la séance suivante, un cil abîmé non.</p>
<p><strong>8 – C.</strong> Un gonflement des paupières est un signe anormal : aucune prestation, report et orientation vers un médecin. La praticienne ne pose pas de diagnostic (réponse D exclue) et ne réalise pas d'autre prestation ce jour-là.</p>
<p><strong>9 – A.</strong> Une variation de 1 mm entre cils voisins donne une ligne fluide ; au-delà, on voit une « marche ». Les transitions sont l'un des critères d'un résultat homogène.</p>
<p><strong>10 – B.</strong> Seules ses propres réalisations, photographiées avec l'accord écrit des clientes et sans retouche, peuvent être présentées comme exemples. Une simulation ou un schéma doit être annoncé comme tel.</p>`,
  },
  {
    title: "2.13 – Cas pratique corrigé : le protocole de Mme Duval",
    content: `<h3>Énoncé (personnages et lieu fictifs)</h3>
<p>Un jeudi après-midi, Mme Duval, 68 ans, se présente à L'Atelier Prunelle sur les conseils de sa fille. Elle est malentendante et porte un appareil auditif, qu'elle retire parfois parce qu'il la gêne quand elle est allongée. Elle explique, en montrant une photo de magazine où une actrice porte des cils longs et très noirs : « Je voudrais avoir de beaux cils comme avant, pour le mariage de ma petite-fille dans trois semaines. »</p>
<p>Le questionnaire de contre-indications ne révèle aucun motif d'exclusion : pas de pathologie oculaire déclarée, pas de chirurgie récente, pas d'allergie connue ; elle signale des yeux « un peu secs le soir », sans traitement. Inès observe, cliente assise puis allongée, sous lumière neutre :</p>
<ul>
<li>visage ovale, peau des paupières fine et relâchée, pli qui couvre la paupière mobile sur le tiers externe des deux yeux, un peu plus à gauche ;</li>
<li>cils clairsemés, fins, gris et blancs pour la plupart, longueur 4 / 6 / 5 mm ;</li>
<li>cils droits, légèrement tombants en externe ; quelques cils cassés ; bord libre propre, sans rougeur ni gonflement.</li>
</ul>
<h3>Consignes</h3>
<ol>
<li>Remplissez les rubriques principales de la grille de diagnostic visuel pour Mme Duval.</li>
<li>Indiquez si la demande (extensions longues et très noires) est réalisable, et justifiez à partir du cil naturel.</li>
<li>Appliquez l'arbre de décision et proposez une technique (ou une abstention), avec une alternative.</li>
<li>Si vous retenez un rehaussement, précisez la taille de pad, l'ordre des produits et la logique des temps de pose.</li>
<li>Décrivez comment vous adaptez la communication à la surdité de Mme Duval, avant et pendant la prestation.</li>
<li>Rédigez en quelques phrases la manière dont vous présentez le protocole, le prix et les limites, en gérant l'attente liée à la photo.</li>
</ol>
<h3>Corrigé détaillé</h3>
<p><strong>1. Grille de diagnostic (extrait).</strong> Contrôle préalable : questionnaire signé, sans exclusion ; sécheresse oculaire légère déclarée le soir (à noter et à prendre en compte comme précaution, sans diagnostic). Visage : ovale. Axe : légèrement descendant en externe. Paupière : pli couvrant le tiers externe, plus marqué à gauche (asymétrie légère). Cils : clairsemés, fins, gris et blancs, 4 / 6 / 5 mm, droits, légèrement tombants en externe, quelques cils cassés. Mode de vie : appareil auditif, pas de lunettes en permanence. Attente : « beaux cils comme avant » pour un événement dans trois semaines ; photo d'un effet long et noir intense.</p>
<p><strong>2. Faisabilité de la demande.</strong> La demande n'est pas réalisable telle quelle. Des cils de 4 à 6 mm, fins et en partie cassés, ne supportent pas des extensions longues : le repère de cabine sur un cil fin ou fragilisé est de +1 mm environ, à 0,05–0,07 mm d'épaisseur. Des extensions longues créeraient un effet levier, accéléreraient la chute des cils et pourraient laisser des manques visibles le jour du mariage. Par ailleurs, la sécheresse oculaire déclarée et l'exposition aux vapeurs de cyanoacrylate pendant une pose longue invitent à la prudence. Une pose d'extensions, même très légère, apporterait peu de résultat visible au regard du risque pour le cil.</p>
<p><strong>3. Arbre de décision.</strong> Question 1 : pas de contre-indication. Question 2 : pas de signe anormal. Question 3 : précautions (âge, cils fragilisés, yeux un peu secs, communication) : gérables avec des produits et des temps adaptés et une information renforcée, à condition que Mme Duval y consente. Question 4 : cil insuffisant pour une extension : on oriente vers rehaussement et/ou teinture. Question 5 : la demande réelle (« de beaux cils ») porte surtout sur la visibilité : courbure (cils droits et tombants, cachés en partie par le pli) et couleur (cils gris et blancs). <strong>Proposition : rehaussement doux + teinture</strong>, après test préalable de la teinture conforme à la notice. <strong>Alternative</strong> : teinture seule si Mme Duval préfère une prestation plus courte, ou aucune prestation. Calendrier : test préalable dans le délai de la notice, prestation environ une semaine avant le mariage pour un rendu stabilisé, pas la veille.</p>
<p><strong>4. Protocole de rehaussement.</strong> Pad : taille S, adaptée à des cils de 4 à 6 mm, positionné au ras du bord libre sans tirer sur la peau relâchée ; vérification que les cils couvrent environ la moitié à deux tiers du pad. Le pli plus marqué à gauche demande un positionnement soigneux, éventuellement un pad légèrement différent si les cils y sont plus courts. Produits dans l'ordre : nettoyant adapté, colle spécifique de rehaussement en quantité minimale, lotion de mise en forme (thioglycolates ou cystéamine) appliquée de la base aux deux tiers du cil sans contact avec la peau, fixateur, puis teinture et révélateur selon la notice, enfin soin nourrissant. Temps : <strong>bas de la fourchette de la notice</strong> pour les deux étapes, car les cils sont fins, fragilisés et décolorés ; si la notice prévoit une fourchette spécifique pour cils fragilisés, c'est elle qui s'applique. Teinte : brun ou gris anthracite plutôt que noir intense, plus harmonieuse avec une carnation et des sourcils clairs. Lots, pad, temps réels et réactions notés dans la fiche.</p>
<p><strong>5. Communication adaptée.</strong> Avant : Inès se place face à Mme Duval, dans la lumière, parle lentement, articule sans crier, fait des phrases courtes ; elle vérifie la compréhension en demandant à Mme Duval de reformuler ; elle s'appuie sur la fiche de consentement écrite, un schéma du pad et un récapitulatif imprimé des après-soins. Elle propose de garder l'appareil auditif s'il ne gêne pas, sans l'imposer. Avant de commencer, elle convient d'un signal : une pression douce sur l'épaule pour annoncer chaque étape, la main levée de Mme Duval pour signaler une gêne, et l'arrêt immédiat dans ce cas. Pendant : elle ne parle pas « dans le vide » à une cliente qui ne la voit pas, elle respecte le code convenu et vérifie régulièrement le confort.</p>
<p><strong>6. Présentation du protocole (exemple).</strong> « Vos cils sont fins et clairs, et votre paupière en cache une partie sur le côté. Des extensions longues comme sur cette photo les abîmeraient : ils sont trop courts pour les porter et vous risqueriez d'en perdre avant le mariage. Je vous propose de relever vos propres cils pour qu'ils sortent de dessous la paupière, et de les colorer en brun foncé : ils se verront beaucoup plus, sans maquillage. Ce ne sera pas l'effet de la photo, qui est retouchée et réalisée sur des cils longs, mais votre regard sera nettement plus ouvert. Il faut d'abord faire un petit test de la teinture, quelques jours avant. La prestation dure environ une heure, et le prix est de 65 euros comme indiqué sur la carte, test inclus. Vous pouvez aussi choisir la teinture seule, à 20 euros, ou réfléchir avant de décider. » Inès trace la demande initiale, la proposition, le choix de Mme Duval et son consentement écrit.</p>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Attendu</th><th>Acquis</th><th>À retravailler</th></tr>
<tr><td>Grille de diagnostic</td><td>Contrôle préalable, visage, axe, paupière, cils (8 critères), mode de vie, attente</td><td></td><td></td></tr>
<tr><td>Faisabilité</td><td>Refus argumenté des extensions longues à partir des mesures et de l'état du cil</td><td></td><td></td></tr>
<tr><td>Arbre de décision</td><td>Questions dans l'ordre ; précautions identifiées ; proposition et alternative</td><td></td><td></td></tr>
<tr><td>Protocole de rehaussement</td><td>Pad S justifié, ordre des produits, bas de fourchette de la notice, teinte adaptée, test préalable</td><td></td><td></td></tr>
<tr><td>Communication adaptée</td><td>Face à face, phrases courtes, support écrit, signal convenu pour la phase yeux fermés</td><td></td><td></td></tr>
<tr><td>Présentation et consentement</td><td>Observation, proposition, limites, prix affiché, choix laissé, traçabilité</td><td></td><td></td></tr>
<tr><td>Honnêteté</td><td>Photo de magazine remise en contexte, aucune promesse irréaliste</td><td></td><td></td></tr>
</table>`,
  },
];
