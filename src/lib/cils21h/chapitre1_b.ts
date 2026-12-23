import type { CourseChapter } from "../courseContent";

/** Chapitre 1 RS7650 – 21 h : sections 1.5 à 1.8. */
export const SECTIONS_1_B: CourseChapter["sections"] = [
  {
    title: "1.5 – Contre-indications et précautions",
    content: `<h3>Trois catégories à distinguer</h3>
<p>Une <strong>contre-indication absolue</strong> interdit la prestation tant que la situation persiste, quelle que soit la demande de la cliente. Une <strong>contre-indication temporaire</strong> impose un report jusqu'à la guérison ou la fin du délai indiqué par le médecin. Une <strong>précaution</strong> n'empêche pas la prestation, mais impose une adaptation (technique, produit, durée, test préalable) et une mention sur la fiche cliente.</p>
<p>Rappel essentiel : la praticienne <strong>ne pose pas de diagnostic médical</strong>. Elle ne dit pas « vous avez une blépharite » ; elle dit « je constate une rougeur et des croûtes au bord de vos paupières, je préfère ne pas réaliser la prestation et je vous conseille de consulter un médecin ». Les noms des affections servent à comprendre le risque, pas à étiqueter la cliente.</p>
<h3>Tableau de repérage</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Situation</th><th>Catégorie</th><th>Raison</th><th>Conduite à tenir</th></tr>
<tr><td>Allergie connue aux cyanoacrylates</td><td>Absolue pour les extensions</td><td>Réaction à chaque exposition, souvent de plus en plus forte</td><td>Aucune pose d'extensions ; proposer éventuellement un rehaussement si aucune autre contre-indication</td></tr>
<tr><td>Allergie connue à un colorant ou à un composant de la lotion de rehaussement</td><td>Absolue pour la prestation concernée</td><td>Risque de réaction sévère des paupières</td><td>Renoncer à la teinture ou au rehaussement</td></tr>
<tr><td>Allergie au latex</td><td>Précaution forte</td><td>Certains patchs et rubans contiennent du latex</td><td>Utiliser exclusivement du matériel sans latex, vérifié sur l'étiquette</td></tr>
<tr><td>Trichotillomanie (arrachage compulsif des cils)</td><td>Absolue</td><td>Cils lacunaires ; la prestation peut aggraver le geste</td><td>Ne pas réaliser, rester bienveillante</td></tr>
<tr><td>Chimiothérapie en cours</td><td>Absolue pendant le traitement</td><td>Cils fragiles ou absents, risque infectieux, peau réactive</td><td>Report ; reprise seulement avec l'accord du médecin</td></tr>
<tr><td>Conjonctivite, orgelet, chalazion, blépharite, kératite</td><td>Temporaire</td><td>Infection ou inflammation ; risque d'aggravation et de contamination</td><td>Report jusqu'à guérison complète, orientation médicale</td></tr>
<tr><td>Chirurgie oculaire récente (chirurgie réfractive, cataracte, blépharoplastie)</td><td>Temporaire</td><td>Tissus en cicatrisation, œil vulnérable</td><td>Report selon le délai indiqué par le chirurgien ; demander la date de l'intervention</td></tr>
<tr><td>Sécheresse oculaire importante</td><td>Temporaire ou précaution selon l'intensité</td><td>Vapeurs de colle et produits accentuent l'irritation</td><td>Report si gêne marquée ; sinon prestation courte, ventilation, avis médical conseillé</td></tr>
<tr><td>Traitement par isotrétinoïne</td><td>Précaution, souvent report</td><td>Ce traitement de l'acné provoque une sécheresse de la peau et des yeux</td><td>En parler au médecin ; ne pas réaliser si les yeux sont secs et irrités</td></tr>
<tr><td>Grossesse, allaitement</td><td>Précaution</td><td>Sensibilité accrue, inconfort de la position allongée, réactions moins prévisibles</td><td>Informer, durée raisonnable, position confortable, avis du médecin en cas de doute</td></tr>
<tr><td>Port de lentilles</td><td>Précaution</td><td>Produits et vapeurs peuvent se fixer sur la lentille</td><td>Retrait avant la prestation</td></tr>
<tr><td>Yeux sensibles, larmoiement facile, allergies saisonnières</td><td>Précaution</td><td>Larmes et frottements gênent la polymérisation et la tenue</td><td>Test préalable, prestation hors période de crise, ventilation</td></tr>
<tr><td>Rougeur, gonflement ou démangeaisons des paupières d'origine inconnue</td><td>Temporaire</td><td>Possible réaction allergique ou infection en cours</td><td>Aucune prestation, orientation médicale</td></tr>
</table>
<h3>La conduite à tenir face à une contre-indication</h3>
<ol>
<li><strong>Observer et écouter</strong> : questionnaire, examen visuel à la lampe loupe, questions complémentaires.</li>
<li><strong>Décider</strong> : prestation, prestation adaptée, report ou refus.</li>
<li><strong>Expliquer</strong> avec des mots simples, sans dramatiser ni minimiser, en centrant le discours sur la sécurité de la cliente.</li>
<li><strong>Orienter</strong> vers un médecin traitant, un ophtalmologiste ou un pharmacien selon la situation, sans nommer de diagnostic.</li>
<li><strong>Tracer</strong> sur la fiche : date, constat, décision, conseil donné, signature de la cliente si possible.</li>
<li><strong>Proposer une suite</strong> : nouveau rendez-vous après guérison, éventuellement sur présentation d'un avis médical.</li>
</ol>
<h3>Le cas de Léa</h3>
<p>Léa, 31 ans, arrive à L'Atelier Prunelle pour « refaire » des extensions posées ailleurs il y a un mois. Ses paupières sont gonflées et légèrement rouges ; elle dit que cela la démange depuis quelques jours. Elle insiste : elle a un mariage samedi.</p>
<p><strong>Analyse d'Inès.</strong> Gonflement, rougeur et démangeaisons après une pose récente peuvent correspondre à une réaction allergique ou à une irritation ; ce peut aussi être autre chose. Dans tous les cas, ce n'est pas à la praticienne de trancher. Poser de nouvelles extensions exposerait de nouveau la zone à la colle et pourrait aggraver une réaction.</p>
<p><strong>Décision.</strong> Aucune prestation : ni pose, ni dépose, ni rehaussement. La dépose elle-même utilise un produit (dissolvant) au contact des paupières : sur une zone inflammatoire, elle n'est pas anodine. Inès explique qu'elle ne peut pas intervenir sur une paupière irritée, conseille à Léa de consulter rapidement un médecin et de lui signaler la pose récente et le nom de l'établissement si elle le connaît. Elle note la visite sur une fiche, sans diagnostic : « Paupières gonflées et rouges, démangeaisons signalées depuis quelques jours ; pose effectuée ailleurs il y a environ un mois. Aucune prestation réalisée. Orientation vers un médecin. »</p>
<p><strong>Et le mariage ?</strong> Inès propose un mascara hypoallergénique neuf et rappelle qu'un nouveau rendez-vous sera possible après guérison, avec l'accord du médecin si une allergie à la colle est suspectée. Elle ne cède pas à la pression du calendrier.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Absolue = jamais ; temporaire = report ; précaution = adaptation et traçabilité.</li>
<li>Pas de diagnostic : décrire ce que l'on voit, refuser si nécessaire, orienter vers un médecin.</li>
<li>Une paupière rouge, gonflée ou qui démange ne reçoit aucune prestation, pas même une dépose.</li>
</ul></div>`,
  },
  {
    title: "1.6 – Questionnaire de santé, consentement éclairé, fiche cliente et RGPD",
    content: `<h3>Le questionnaire de santé</h3>
<p>Le questionnaire de santé structure l'entretien et garantit qu'aucune question importante n'est oubliée. Il est rempli <strong>avant la première prestation</strong>, relu avec la cliente, puis <strong>mis à jour à chaque visite</strong> par une question simple : « Y a-t-il eu un changement depuis votre dernière visite (santé, traitement, opération, réaction) ? »</p>
<p>Exemples de rubriques, à cocher oui / non avec un espace de précision :</p>
<ul>
<li>Allergies connues (colles, cyanoacrylates, latex, colorants, cosmétiques, pansements adhésifs) ;</li>
<li>Réaction lors d'une précédente pose, d'un rehaussement ou d'une teinture ;</li>
<li>Infection ou inflammation actuelle des yeux ou des paupières ;</li>
<li>Opération des yeux ou des paupières, avec la date ;</li>
<li>Sécheresse oculaire, larmoiement, sensibilité à la lumière ;</li>
<li>Port de lentilles ;</li>
<li>Traitement en cours pouvant concerner la peau ou les yeux (sans exiger de détail au-delà de ce qui est utile) ;</li>
<li>Chimiothérapie ;</li>
<li>Grossesse ou allaitement ;</li>
<li>Habitude de se frotter ou de s'arracher les cils.</li>
</ul>
<p>Le principe de <strong>minimisation</strong> s'applique : on ne demande que ce qui sert à décider si la prestation est possible et comment l'adapter. Inutile de connaître le nom d'une maladie ; il suffit de savoir s'il existe un traitement ou une situation pertinente pour les yeux et la peau.</p>
<h3>Le consentement éclairé</h3>
<p>« Éclairé » signifie que la cliente accepte la prestation <strong>en connaissance de cause</strong>. Pour cela, elle doit avoir reçu une information claire sur :</p>
<ul>
<li>la nature de la prestation, son déroulement et sa durée ;</li>
<li>les produits utilisés et leurs risques (irritation, allergie) ;</li>
<li>les signes qui doivent alerter après la prestation (rougeur persistante, gonflement, démangeaisons, douleur) et la conduite à tenir ;</li>
<li>les conseils d'entretien et la fréquence des retouches ;</li>
<li>le prix et les conditions d'annulation.</li>
</ul>
<p>La cliente confirme par sa signature, datée, que les informations données sont exactes et qu'elle accepte la prestation. Ce document n'est pas une « décharge » qui exonérerait la professionnelle de toute responsabilité : il prouve que l'information a été donnée et que la cliente a déclaré sa situation. Une faute de technique ou d'hygiène reste une faute, avec ou sans signature.</p>
<h3>La fiche cliente</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Contenu</th></tr>
<tr><td>Identité et contact</td><td>Nom, prénom, téléphone ou courriel</td></tr>
<tr><td>Santé</td><td>Questionnaire, précautions retenues, date de mise à jour</td></tr>
<tr><td>Observation</td><td>État des cils (densité, longueur, épaisseur, couleur), forme des yeux, particularités</td></tr>
<tr><td>Prestation</td><td>Date, technique, courbures, longueurs, épaisseurs, temps de pose, produits</td></tr>
<tr><td>Traçabilité produits</td><td>Nom commercial et <strong>numéro de lot</strong> de la colle, de la lotion, du colorant</td></tr>
<tr><td>Tests</td><td>Date et résultat du test préalable</td></tr>
<tr><td>Suivi</td><td>Réactions éventuelles, conseils donnés, date de retouche prévue</td></tr>
<tr><td>Signatures</td><td>Consentement daté et signé</td></tr>
</table>
<p>Le numéro de lot est essentiel : en cas de réaction, il permet de savoir quel flacon a été utilisé et de faire une déclaration de cosmétovigilance précise (section 1.7).</p>
<h3>Le RGPD et les données de santé</h3>
<p>Le <strong>règlement (UE) 2016/679</strong>, dit RGPD, s'applique dès qu'une entreprise, même individuelle, conserve des données sur des personnes. Son <strong>article 9</strong> classe les <strong>données concernant la santé</strong> parmi les catégories particulières de données dont le traitement est en principe interdit, sauf exceptions. L'exception utilisable en cabine est le <strong>consentement explicite</strong> de la personne concernée. Les réponses au questionnaire (allergies, opérations, traitements, grossesse) sont des données de santé.</p>
<p>Ce que cela implique pour Inès :</p>
<ol>
<li><strong>Recueillir un consentement explicite</strong> et distinct : une case ou une mention signée indiquant que la cliente accepte que ses informations de santé soient conservées pour sécuriser ses prestations.</li>
<li><strong>Informer</strong> la cliente : qui conserve les données, pourquoi, combien de temps, et comment exercer ses droits (accès, rectification, effacement, retrait du consentement).</li>
<li><strong>Minimiser</strong> : uniquement les données utiles.</li>
<li><strong>Sécuriser</strong> : fiches papier dans une armoire fermée à clé ; fichiers numériques protégés par mot de passe, sur un appareil verrouillé ; pas de fiches photographiées sur un téléphone personnel sans protection ; pas de données de santé dans une messagerie grand public.</li>
<li><strong>Fixer une durée de conservation</strong> proportionnée et la respecter : par exemple, supprimer les fiches des clientes qui ne sont pas revenues depuis un délai défini à l'avance (la CNIL recommande, pour la gestion commerciale, de ne pas conserver indéfiniment les données d'une personne inactive).</li>
<li><strong>Photos avant / après</strong> : une autorisation distincte est nécessaire pour les prendre, et une autre pour les publier (réseaux sociaux, site). Un visage identifiable est une donnée personnelle.</li>
</ol>
<p>La <strong>CNIL</strong> est l'autorité française de contrôle. Elle publie des guides pratiques à destination des petites entreprises et des artisans ; ils constituent la référence pour organiser ses fichiers.</p>
<h3>Exemple du fil rouge</h3>
<p>Camille remplit son questionnaire : port de lentilles, yeux sensibles, aucune allergie connue, jamais de teinture. Inès relit avec elle, ajoute en précaution « yeux sensibles, test préalable teinture et lotion », lui fait signer le consentement à la prestation et, séparément, le consentement au traitement de ses données de santé. Camille refuse la publication de photos : Inès coche « photos : non » sur la fiche.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Questionnaire rempli avant la première prestation et mis à jour à chaque visite.</li>
<li>Consentement éclairé = information complète + accord daté et signé ; ce n'est pas une décharge.</li>
<li>RGPD, art. 9 : données de santé = consentement explicite, minimisation, sécurité, durée de conservation définie ; consulter les guides de la CNIL.</li>
</ul></div>`,
  },
  {
    title: "1.7 – Prévention du risque sanitaire et allergique",
    content: `<h3>Deux familles de risques</h3>
<p>Le <strong>risque infectieux</strong> vient des micro-organismes (bactéries, virus, champignons) transmis par les mains, les instruments, les surfaces ou les produits contaminés. Il est maîtrisé par l'hygiène (sections 1.9 à 1.12). Le <strong>risque chimique et allergique</strong> vient des produits eux-mêmes : colles, lotions, colorants, dissolvants, et certains matériaux comme le latex. Il est maîtrisé par le choix des produits, le respect des notices, la ventilation, les tests préalables et la traçabilité.</p>
<h3>La colle : les cyanoacrylates</h3>
<p>Les colles à extensions de cils sont à base de <strong>cyanoacrylates</strong> : éthyl-, butyl- ou octyl-cyanoacrylate selon les formulations. Leur <strong>polymérisation</strong> (le passage de l'état liquide à l'état solide) est déclenchée par l'humidité de l'air et de la surface du cil. C'est pourquoi la température et l'hygrométrie de la cabine influencent directement le séchage (section 1.9).</p>
<p>Pendant la polymérisation, la colle dégage des <strong>vapeurs irritantes</strong> pour les yeux et les voies respiratoires. Les risques sont :</p>
<ul>
<li><strong>Pour la cliente</strong> : picotements, larmoiement, rougeur de l'œil si les vapeurs atteignent un œil entrouvert ; irritation de la peau si la colle touche la paupière ; <strong>sensibilisation</strong>, c'est-à-dire l'apparition d'une allergie qui se manifestera lors des expositions suivantes (gonflement, rougeur, démangeaisons des paupières).</li>
<li><strong>Pour la professionnelle</strong> : irritation des yeux et du nez, et surtout sensibilisation progressive par exposition répétée, quotidienne, sur des années. Une praticienne devenue allergique aux cyanoacrylates peut être contrainte d'arrêter les extensions. Se protéger fait partie du métier.</li>
</ul>
<p><strong>Mesures de prévention</strong> :</p>
<ol>
<li>Ventiler la cabine (section 1.9) ; éloigner le flacon et la goutte de colle du visage de la cliente et du sien.</li>
<li>Utiliser une goutte petite et renouvelée selon la notice, déposée sur un support (pierre, anneau, patch) ; refermer le flacon immédiatement.</li>
<li>Ne <strong>jamais</strong> appliquer de colle si la cliente a les yeux ouverts ou entrouverts ; vérifier régulièrement que les paupières restent closes.</li>
<li>Respecter une distance de <strong>0,5 à 1 mm de la paupière</strong> : aucune colle sur la peau.</li>
<li>Terminer la polymérisation avec un <strong>nébuliseur ou un petit ventilateur</strong> avant de faire ouvrir les yeux, selon la notice.</li>
<li>Porter des gants en nitrile et un masque ; ne pas se pencher au-dessus de la goutte.</li>
<li>Choisir une colle adaptée au profil (certaines formules sont présentées pour les yeux sensibles), sans oublier qu'aucune colle à base de cyanoacrylate n'est sans risque d'allergie.</li>
</ol>
<h3>Le latex</h3>
<p>Le latex de caoutchouc naturel est un allergène connu. On le trouve dans certains gants, certains rubans adhésifs et certains patchs. Le choix le plus sûr est de travailler <strong>systématiquement</strong> avec des gants nitrile et des consommables indiqués sans latex. Si une cliente déclare une allergie au latex, Inès vérifie l'étiquette de chaque consommable avant de l'utiliser.</p>
<h3>Le test de tolérance</h3>
<p>Le test préalable sert à repérer une réaction avant la prestation complète. Ses modalités dépendent du produit : <strong>c'est la notice qui fait foi</strong>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Produit</th><th>Principe du test</th><th>Points de vigilance</th></tr>
<tr><td>Colorant pour cils</td><td>Application d'une petite quantité selon la notice (souvent dans un pli de peau discret), observation pendant le délai indiqué</td><td>Test réalisé avant chaque première teinture et renouvelé selon la notice ; aucune teinture en cas de réaction</td></tr>
<tr><td>Lotions de rehaussement</td><td>Selon la notice du fabricant</td><td>Produits à usage professionnel ; une peau réactive au test exclut la prestation</td></tr>
<tr><td>Colle à extensions</td><td>Pratique de nombreuses cabines : pose de quelques extensions isolées, observation sur 24 à 48 heures</td><td>Un test négatif ne garantit pas l'absence de sensibilisation future</td></tr>
</table>
<p>Le résultat est noté sur la fiche : date, produit, numéro de lot, résultat. Un test négatif réduit le risque mais ne l'élimine pas : une allergie peut apparaître après plusieurs expositions sans incident.</p>
<h3>La cosmétovigilance</h3>
<p>La cosmétovigilance est la surveillance des effets indésirables liés aux produits cosmétiques. Le <strong>règlement (CE) n° 1223/2009</strong>, dans son <strong>article 23</strong>, impose à la personne responsable et aux distributeurs de notifier les <strong>effets indésirables graves</strong> à l'autorité compétente. En France, cette autorité est l'<strong>ANSM</strong> (Agence nationale de sécurité du médicament et des produits de santé), qui recueille aussi les déclarations des professionnels et des consommateurs.</p>
<p>En pratique, si une cliente revient avec une réaction après une prestation :</p>
<ol>
<li>aucune nouvelle prestation, orientation vers un médecin ;</li>
<li>relever sur la fiche le produit, le numéro de lot, la date et la description des signes ;</li>
<li>mettre le flacon de côté (ne pas le jeter) ;</li>
<li>déclarer l'effet indésirable à l'ANSM via le portail de signalement, et prévenir le fabricant ou le distributeur ;</li>
<li>noter sur la fiche que la cliente ne doit plus être exposée au produit concerné.</li>
</ol>
<h3>Exemple du fil rouge</h3>
<p>Camille, yeux sensibles et porteuse de lentilles, souhaite un rehaussement et une teinture. Inès programme un rendez-vous de test préalable quelques jours avant, conformément aux notices du colorant et des lotions. Elle note les numéros de lot utilisés pour le test : si le test est négatif, elle utilisera les mêmes lots le jour de la prestation.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Cyanoacrylates : polymérisation par l'humidité, vapeurs irritantes, sensibilisation possible de la cliente et de la professionnelle.</li>
<li>Jamais de colle les yeux ouverts ; 0,5 à 1 mm de la paupière ; nébuliseur ou ventilateur pour finir ; ventilation, gants nitrile, masque.</li>
<li>Test préalable selon la notice ; cosmétovigilance : règlement 1223/2009 art. 23, déclaration à l'ANSM.</li>
</ul></div>`,
  },
  {
    title: "1.8 – Produits cosmétiques conformes, étiquetage, FDS et CLP",
    content: `<h3>Pourquoi vérifier ses produits</h3>
<p>La praticienne est responsable des produits qu'elle applique. Un produit acheté sur une plateforme sans étiquetage en français, sans personne responsable identifiée et sans numéro de lot peut contenir des substances interdites ou des concentrations non conformes. En cas de réaction, aucune traçabilité ne sera possible. Le premier réflexe d'achat est donc de vérifier la conformité.</p>
<h3>Le règlement (CE) n° 1223/2009</h3>
<p>Ce règlement encadre les produits cosmétiques mis sur le marché de l'Union européenne. Points utiles en cabine :</p>
<ul>
<li>Chaque produit a une <strong>personne responsable</strong> établie dans l'Union, qui garantit sa conformité.</li>
<li>Les <strong>annexes II à VI</strong> listent les substances interdites (annexe II), les substances soumises à restrictions (annexe III), les colorants (annexe IV), les conservateurs (annexe V) et les filtres ultraviolets (annexe VI) admis.</li>
<li>Les colorants autorisés pour la teinture des cils sont encadrés par les annexes de ce règlement ; ces produits sont réservés à l'usage professionnel et exigent un test préalable conforme à la notice.</li>
<li>Les lotions de rehaussement contiennent des actifs réducteurs (thioglycolates ou cystéamine) dont les concentrations sont restreintes : l'étiquetage et la notice précisent l'usage professionnel et les précautions à respecter.</li>
</ul>
<h3>Lire une étiquette : l'article 19</h3>
<p>L'<strong>article 19</strong> fixe les mentions obligatoires. Avant d'utiliser un produit, on vérifie :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mention</th><th>Utilité en cabine</th></tr>
<tr><td>Nom ou raison sociale et adresse de la <strong>personne responsable</strong></td><td>Savoir qui contacter en cas d'incident</td></tr>
<tr><td>Contenu nominal (poids ou volume)</td><td>Gestion du stock</td></tr>
<tr><td><strong>Date de durabilité minimale</strong> ou <strong>PAO</strong> (période après ouverture)</td><td>La date de durabilité minimale figure pour les produits dont la durabilité est inférieure ou égale à 30 mois ; au-delà, c'est le PAO, symbolisé par un pot ouvert accompagné d'une durée en mois (par exemple « 6M »)</td></tr>
<tr><td><strong>Précautions particulières</strong> d'emploi</td><td>Usage professionnel, test préalable, éviter le contact avec les yeux, etc.</td></tr>
<tr><td><strong>Numéro de lot</strong> ou référence d'identification</td><td>Traçabilité sur la fiche cliente, déclaration de cosmétovigilance</td></tr>
<tr><td>Fonction du produit, sauf si elle ressort de sa présentation</td><td>Éviter les confusions entre flacons similaires</td></tr>
<tr><td><strong>Liste des ingrédients</strong></td><td>Vérifier la présence d'un allergène déclaré par la cliente</td></tr>
</table>
<p><strong>Le PAO en pratique.</strong> Une colle ou une lotion ouverte s'altère : l'humidité entre dans le flacon de colle et la fait épaissir. On inscrit au marqueur la <strong>date d'ouverture</strong> sur chaque flacon et on respecte la durée indiquée par la notice, souvent courte pour les colles (quelques semaines). Un produit dont la date est dépassée est éliminé, même s'il semble encore utilisable.</p>
<p><strong>Le stockage.</strong> À l'abri de la lumière et de la chaleur, flacon bien fermé, à la température indiquée par le fabricant. Certaines colles se conservent au réfrigérateur fermées : il faut alors les laisser revenir à température ambiante avant ouverture pour éviter la condensation. On applique la règle « premier entré, premier sorti ».</p>
<h3>La fiche de données de sécurité (FDS)</h3>
<p>Les colles, dissolvants et certains produits de nettoyage sont aussi des mélanges chimiques. Le fournisseur met à disposition une <strong>fiche de données de sécurité</strong>. Elle est organisée en 16 rubriques ; les plus utiles en cabine sont :</p>
<ul>
<li>l'identification des dangers ;</li>
<li>les premiers secours (projection dans l'œil, contact avec la peau, inhalation) ;</li>
<li>la manipulation et le stockage ;</li>
<li>les contrôles de l'exposition et la protection individuelle (gants, ventilation) ;</li>
<li>les considérations relatives à l'élimination.</li>
</ul>
<p>Inès imprime la FDS de chaque colle, de chaque dissolvant et de son désinfectant, et les range dans un classeur accessible depuis le poste. Elle lit la rubrique « premiers secours » avant d'utiliser un nouveau produit.</p>
<h3>Le règlement (CE) n° 1272/2008, dit CLP</h3>
<p>Le règlement CLP organise la classification, l'étiquetage et l'emballage des substances et mélanges dangereux. Il impose des <strong>pictogrammes</strong> (losange à bord rouge) et des <strong>mentions de danger</strong> codées « H » accompagnées de conseils de prudence codés « P ». Pour une colle à cils, on rencontre fréquemment le pictogramme du point d'exclamation et des mentions relatives à l'irritation des yeux, de la peau ou des voies respiratoires, par exemple une mention d'irritation oculaire de type H319 : il faut toujours lire les mentions exactes sur la FDS et l'étiquette du produit utilisé, car elles varient d'une formule à l'autre.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Où le trouver</th><th>Que faire</th></tr>
<tr><td>Pictogramme</td><td>Étiquette, FDS</td><td>Identifier la nature du danger d'un coup d'œil</td></tr>
<tr><td>Mention d'avertissement (« Attention » ou « Danger »)</td><td>Étiquette, FDS</td><td>Mesurer le niveau de danger</td></tr>
<tr><td>Mentions de danger (H)</td><td>Étiquette, FDS</td><td>Adapter la protection (ventilation, gants)</td></tr>
<tr><td>Conseils de prudence (P)</td><td>Étiquette, FDS</td><td>Appliquer les gestes recommandés et les premiers secours</td></tr>
</table>
<h3>Exemple du fil rouge</h3>
<p>Une représentante propose à Inès une colle « ultra rapide » importée, à prix réduit. L'étiquette ne comporte ni personne responsable dans l'Union, ni numéro de lot, ni liste d'ingrédients en français ; aucune FDS n'est fournie. Inès refuse : sans ces éléments, elle ne peut ni garantir la conformité, ni assurer la traçabilité, ni déclarer un effet indésirable.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Règlement (CE) n° 1223/2009 : personne responsable, annexes II à VI, étiquetage de l'article 19 (lot, ingrédients, PAO ou date, précautions).</li>
<li>Noter la date d'ouverture sur chaque flacon ; éliminer un produit périmé.</li>
<li>FDS en 16 rubriques et étiquetage CLP (règlement n° 1272/2008) : pictogrammes, mentions H et conseils P propres à chaque produit.</li>
</ul></div>`,
  },
];
