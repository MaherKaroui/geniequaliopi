import type { CourseChapter } from "../courseContent";

/** Support de cours « Réaliser un lissage brésilien » – 13 h (SYA HAIR) — chapitre 2, sections 2.11 à 2.15. */
export const SECTIONS_2_C: CourseChapter["sections"] = [
  {
    title: "2.11 – Le matériel : fers, contrôle de la température, peignes, pinces, séchoir",
    content: `<h3>Un matériel adapté et contrôlé</h3>
<p>Le meilleur produit donne un mauvais résultat, voire un accident, avec un fer dont la température affichée ne correspond pas à la température réelle des plaques, ou avec des peignes qui arrachent une fibre fragilisée. Le matériel se choisit, se vérifie et s'entretient.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Matériel</th><th>Critères de choix</th><th>Vérifications et entretien</th></tr>
<tr><td>Fer à lisser professionnel</td><td>Réglage précis de la température avec affichage, plaques larges ou étroites selon la longueur, revêtement lisse (céramique, titane ou équivalent), montée en température stable, cordon rotatif, arrêt automatique, marquage CE</td><td>Plaques propres, sans résidus brûlés ni rayures ; cordon et prise en bon état ; contrôle régulier de la température réelle ; nettoyage à froid selon la notice du fabricant</td></tr>
<tr><td>Thermomètre de contact ou bandelettes thermiques</td><td>Adapté aux températures des fers</td><td>Permet de vérifier que la température affichée correspond à la température réelle des plaques ; contrôle consigné dans le cahier d'entretien</td></tr>
<tr><td>Tapis ou support thermorésistant</td><td>Résistant à la chaleur, stable</td><td>Le fer chaud n'est jamais posé directement sur le plan de travail ou sur la cliente</td></tr>
<tr><td>Séchoir</td><td>Plusieurs vitesses et températures, touche air froid, embout concentrateur, filtre accessible</td><td>Filtre nettoyé régulièrement (un filtre encrassé fait surchauffer l'appareil), cordon en bon état</td></tr>
<tr><td>Peignes</td><td>Peigne à queue pour séparer, peigne à dents fines pour répartir le produit et lisser avant le fer, peigne à dents larges pour démêler les cheveux texturés ; matière résistant à la chaleur et aux produits</td><td>Nettoyés et désinfectés entre chaque cliente ; peigne ébréché retiré (il accroche et casse la fibre)</td></tr>
<tr><td>Pinces de sectionnement</td><td>Sans dents agressives, en nombre suffisant, résistant à la chaleur</td><td>Nettoyées et désinfectées entre chaque cliente</td></tr>
<tr><td>Bol et pinceau d'application</td><td>Matière compatible avec le produit (non métallique si la notice le demande), gradué si possible</td><td>Lavés après usage ; jamais de reste de produit conservé dans un bol</td></tr>
<tr><td>Vaporisateur d'eau, serviettes, cape</td><td>Cape imperméable, serviettes propres en nombre suffisant</td><td>Linge propre pour chaque cliente, lavé selon les règles d'hygiène du salon</td></tr>
</table>
<h3>Régler et contrôler la température du fer</h3>
<ol>
<li>Lire la température recommandée par la notice pour la nature du cheveu (en général dans une fourchette de 180 à 230 °C ; la notice prime).</li>
<li>Régler le fer sur la valeur la plus basse qui donne le résultat attendu, en tenant compte du diagnostic (fin, décoloré, coloré : fourchette basse).</li>
<li>Attendre la stabilisation, puis vérifier la température réelle des plaques avec le thermomètre de contact. Un écart important impose de corriger le réglage ou de changer d'appareil.</li>
<li>Faire un passage test sur la mèche de nuque : absence de fumée abondante, d'odeur de brûlé, de crépitement (signe d'une mèche encore humide).</li>
<li>Pendant la prestation, surveiller : un fer qui « accroche » ou laisse une marque est un fer trop chaud, sale ou mal adapté.</li>
</ol>
<h3>Sécurité électrique et brûlures</h3>
<ul>
<li>Pas de rallonge multiple surchargée ; prises proches du poste mais éloignées du bac et des points d'eau.</li>
<li>Cordons rangés pour éviter les chutes ; appareils débranchés après usage.</li>
<li>Protection de la peau de la cliente : peigne glissé entre le fer et le cuir chevelu près de la racine, protection des oreilles, attention à la nuque et au front.</li>
<li>Un appareil endommagé (cordon dénudé, boîtier fendu, affichage défaillant) est retiré immédiatement du service.</li>
</ul>
<h3>Application : le cahier d'entretien de Nadia</h3>
<p>Nadia possède deux fers. Elle contrôle chaque matin de prestation la température réelle avec un thermomètre de contact et note dans un cahier : date, fer, température affichée, température mesurée, observation. Un jour, le fer n° 2 affiche 200 °C pour une mesure nettement supérieure : elle le retire du service et le fait vérifier. Sans ce contrôle, la mèche décolorée de Jade aurait été exposée à une chaleur bien plus forte que celle qu'elle avait choisie.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Fer professionnel à température réglable et affichée, plaques propres, marquage CE, support thermorésistant.</li>
<li>Contrôler la température réelle des plaques avec un thermomètre de contact et consigner le contrôle.</li>
<li>Peignes et pinces adaptés, désinfectés entre chaque cliente ; tout matériel endommagé est retiré.</li>
<li>Fer uniquement sur mèche parfaitement sèche ; protection de la peau près de la racine.</li>
</ul></div>`,
  },
  {
    title: "2.12 – Préparer le poste : ventilation, équipements de protection, hygiène",
    content: `<h3>Le principe : supprimer, réduire, protéger</h3>
<p>La prévention du risque chimique suit un ordre de priorité. On cherche d'abord à <strong>supprimer</strong> le danger (ne pas utiliser de produit contenant du formaldéhyde ou en libérant), puis à <strong>réduire</strong> l'exposition à la source (choix du produit, quantité juste, température la plus basse efficace, ventilation et aspiration), et seulement ensuite à <strong>protéger</strong> la personne (gants, lunettes, tenue). Les équipements de protection individuelle ne compensent jamais un produit dangereux ou une absence de ventilation.</p>
<h3>Ventiler et aspirer</h3>
<ul>
<li><strong>Renouvellement de l'air</strong> : la salle doit être aérée, par une ventilation mécanique en état de marche ou par ouverture des fenêtres, avant, pendant et après la prestation. Un local exigu sans ouverture n'est pas adapté.</li>
<li><strong>Aspiration à la source</strong> : un extracteur ou un aspirateur de fumées placé près de la zone de travail, capte les vapeurs au moment du passage du fer, avant qu'elles n'atteignent le visage de la coiffeuse et de la cliente. C'est la mesure la plus efficace pendant l'étape la plus exposante.</li>
<li><strong>Organisation</strong> : le poste de lissage est placé loin de l'accueil et des autres clientes ; on évite d'enchaîner plusieurs lissages dans la même pièce sans aération entre deux.</li>
<li><strong>Vérification</strong> : avant chaque prestation, on vérifie que l'extracteur fonctionne ; en cas de panne, la prestation est reportée.</li>
</ul>
<h3>Les équipements de protection individuelle (EPI)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>EPI</th><th>Pour qui</th><th>Bonnes pratiques</th></tr>
<tr><td>Gants nitrile à usage unique</td><td>Coiffeuse, dès le shampoing technique et pendant toute la manipulation du produit</td><td>Taille adaptée, changés s'ils sont percés ou souillés, retirés sans toucher l'extérieur, jamais réutilisés ; les gants en latex peuvent provoquer des allergies et ne sont pas recommandés ; vérifier dans la fiche de sécurité (rubrique 8) le type de gant indiqué</td></tr>
<tr><td>Lunettes de protection</td><td>Coiffeuse, pendant la préparation et l'application</td><td>Protègent des projections ; indispensables avec les produits très acides</td></tr>
<tr><td>Tablier ou blouse imperméable, manches couvrantes</td><td>Coiffeuse</td><td>Protège la peau des bras et la tenue</td></tr>
<tr><td>Cape imperméable, serviette, protection de la ligne frontale et des oreilles</td><td>Cliente</td><td>Évite le contact du produit avec la peau ; serviette à portée pour essuyer une coulure</td></tr>
<tr><td>Protection respiratoire</td><td>Selon la fiche de sécurité</td><td>Un masque chirurgical ou un masque anti-poussière ne protège pas des vapeurs chimiques ; une protection respiratoire spécifique n'a de sens que si la fiche de sécurité la prévoit et ne remplace jamais la ventilation ni le choix d'un produit sans substance à exclure</td></tr>
</table>
<h3>Hygiène du poste</h3>
<ul>
<li>Plan de travail nettoyé et désinfecté avant chaque cliente ; matériel propre disposé dans l'ordre d'utilisation.</li>
<li>Lavage des mains avant et après la prestation, et après le retrait des gants.</li>
<li>Peignes, pinces, bols nettoyés puis désinfectés avec un produit adapté, selon sa notice (temps de contact, rinçage).</li>
<li>Linge propre pour chaque cliente ; linge sale dans un bac fermé.</li>
<li>Aucun aliment ni boisson au poste ; la cliente boit en dehors du poste de lissage.</li>
<li>Produit préparé en quantité juste dans un bol propre ; le reste n'est jamais reversé dans le flacon.</li>
</ul>
<h3>La trousse et l'affichage du poste</h3>
<p>Au poste, à portée de main : la notice du produit, la fiche produit d'une page (section 2.8) avec la conduite à tenir en cas de projection, une réserve de gants, de l'eau propre et un flacon de rinçage oculaire si le salon en dispose, le numéro d'urgence (15 ou 112) et celui du centre antipoison. Les premiers secours en cas de projection dans les yeux sont connus de tous : rinçage immédiat et prolongé à l'eau, puis avis médical selon la fiche de sécurité.</p>
<h3>Liste de vérification avant prestation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Point de contrôle</th><th>Oui / Non</th></tr>
<tr><td>Fiche diagnostic complétée, contre-indications levées, tests réalisés si nécessaire</td><td></td></tr>
<tr><td>Produit conforme, lot noté, notice et fiche produit au poste</td><td></td></tr>
<tr><td>Extracteur en marche, pièce aérée</td><td></td></tr>
<tr><td>Fer réglé et température réelle contrôlée, séchoir vérifié</td><td></td></tr>
<tr><td>Gants, lunettes, tablier disponibles ; cape et serviettes pour la cliente</td><td></td></tr>
<tr><td>Peignes, pinces, bol désinfectés ; plan de travail propre</td><td></td></tr>
<tr><td>Trousse de premiers secours et numéros d'urgence accessibles</td><td></td></tr>
<tr><td>Poubelle fermée et sac pour les déchets souillés en place</td><td></td></tr>
</table>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Ordre de prévention : supprimer le danger, réduire l'exposition, puis protéger la personne.</li>
<li>Ventilation générale et aspiration à la source pendant le passage du fer ; panne d'extracteur = report.</li>
<li>Gants nitrile, lunettes, tablier pour la coiffeuse ; cape et protections pour la cliente ; un masque chirurgical ne protège pas des vapeurs.</li>
<li>Hygiène : désinfection du matériel, linge propre, mains lavées, pas de nourriture au poste.</li>
</ul></div>`,
  },
  {
    title: "2.13 – Ergonomie, déchets et document unique : le risque chimique au quotidien",
    content: `<h3>L'ergonomie : durer dans le métier</h3>
<p>Un lissage dure souvent plusieurs heures, davantage sur une chevelure longue et dense ou texturée. La coiffeuse tient le fer à bout de bras, répète les mêmes gestes, reste debout. Les troubles musculo-squelettiques (épaules, poignets, nuque, dos) sont un risque réel du métier.</p>
<ul>
<li><strong>Hauteur de travail</strong> : fauteuil réglable pour que la zone travaillée se trouve à peu près à hauteur des coudes ; on monte ou on descend la cliente plutôt que de se pencher.</li>
<li><strong>Poignets</strong> : fer léger, cordon rotatif, poignet maintenu dans l'axe ; on se déplace autour de la cliente au lieu de tordre le poignet.</li>
<li><strong>Posture</strong> : appuis équilibrés, tabouret à roulettes pour les zones basses (nuque), tapis anti-fatigue si possible.</li>
<li><strong>Organisation</strong> : sections préparées à l'avance, matériel à portée, micro-pauses entre les zones ; on ne programme pas trois lissages longs le même jour.</li>
</ul>
<h3>Les déchets</h3>
<ul>
<li>Gants, papiers, cotons souillés de produit : sac fermé puis poubelle fermée, selon la rubrique 13 de la fiche de sécurité et les règles de collecte de la commune.</li>
<li>Restes de produit : on prépare la quantité juste pour en avoir le moins possible ; on ne jette pas de produit concentré en quantité dans l'évier ; on suit la rubrique 13.</li>
<li>Flacons vides : bien fermés, éliminés selon la notice et les filières locales ; jamais réutilisés pour un autre produit.</li>
<li>Produits périmés ou retirés du marché : mis de côté, étiquetés « ne pas utiliser », éliminés selon les consignes du fournisseur ou de la collectivité.</li>
</ul>
<h3>Le document unique d'évaluation des risques (DUERP)</h3>
<p>Le Code du travail impose à tout employeur d'<strong>évaluer les risques</strong> pour la santé et la sécurité des travailleurs et de transcrire cette évaluation dans un <strong>document unique</strong>, mis à jour régulièrement et à chaque changement important (par exemple, l'introduction d'une nouvelle prestation comme le lissage). Les <strong>fiches de données de sécurité</strong> des produits chimiques utilisés doivent être tenues à disposition. Dès qu'il y a un salarié ou un apprenti, ces obligations s'appliquent. Nadia, indépendante sans salarié, n'a pas les mêmes obligations formelles, mais elle a tout intérêt à faire la même démarche : c'est sa propre santé qui est en jeu, et le document sera prêt le jour où elle embauchera.</p>
<p>Pour le lissage brésilien, la ligne « risque chimique » du document unique peut ressembler à ceci :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Unité de travail</th><th>Danger</th><th>Situation d'exposition</th><th>Mesures existantes</th><th>Mesures à prévoir</th></tr>
<tr><td>Poste de lissage</td><td>Produits de lissage (actifs acides, vapeurs à la chaleur)</td><td>Application, passage du fer, rinçage ; plusieurs prestations par semaine</td><td>Produits sans formaldéhyde ni libérateurs, choisis chez un fournisseur identifié ; fiches de sécurité au poste ; gants nitrile, lunettes</td><td>Installation d'un extracteur à la source ; veille sur l'acide glyoxylique ; contrôle mensuel du fer ; formation des futurs salariés</td></tr>
<tr><td>Poste de lissage</td><td>Brûlure (fer à haute température)</td><td>Passage du fer près de la peau</td><td>Support thermorésistant, peigne de protection</td><td>Contrôle de la température réelle consigné</td></tr>
<tr><td>Poste de lissage</td><td>Troubles musculo-squelettiques</td><td>Prestations longues, bras levés</td><td>Fauteuil réglable</td><td>Tabouret à roulettes, planning limitant les lissages longs à un par jour</td></tr>
</table>
<h3>Le suivi de sa propre santé</h3>
<p>La coiffeuse est la personne la plus exposée sur la durée. Elle reste attentive à l'apparition d'irritations des mains, des yeux ou des voies respiratoires, de maux de tête répétés après les prestations, et en parle à son médecin (ou au médecin du travail pour une salariée), en indiquant les produits utilisés. Les fiches de sécurité facilitent ce dialogue.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Ergonomie : hauteur de travail au niveau des coudes, poignet dans l'axe, déplacements, pauses, planning raisonnable.</li>
<li>Déchets : sacs et poubelles fermés, quantité juste de produit, rubrique 13 de la fiche de sécurité.</li>
<li>Document unique : évaluation du risque chimique, mise à jour à l'introduction du lissage, fiches de sécurité à disposition.</li>
<li>La coiffeuse surveille sa propre santé et en parle à son médecin avec les fiches des produits.</li>
</ul></div>`,
  },
  {
    title: "2.14 – Quiz corrigé du chapitre",
    content: `<h3>Questions (une seule bonne réponse par question)</h3>
<ol>
<li>Quelle couche du cheveu contient l'essentiel des liaisons qui déterminent sa forme ?<br>A. La cuticule — B. Le cortex — C. La moelle — D. Le follicule</li>
<li>Quelles liaisons sont rompues par l'eau et se reforment au séchage, ce qui explique le brushing ?<br>A. Les liaisons disulfures — B. Les liaisons salines uniquement — C. Les liaisons hydrogène — D. Aucune</li>
<li>Le lissage brésilien agit principalement :<br>A. En détruisant les ponts disulfures avec un hydroxyde — B. Sur les liaisons hydrogène et la surface de la fibre grâce aux actifs fixés par la chaleur — C. Sur la racine pour modifier la repousse — D. Uniquement grâce à la kératine hydrolysée</li>
<li>Un produit indique « 0 % formol » et contient « Methylene Glycol ». Que faites-vous ?<br>A. Je l'utilise : il est sans formol — B. Je l'utilise avec un masque chirurgical — C. Je le refuse : le méthylène glycol est du formaldéhyde en solution — D. Je baisse la température du fer</li>
<li>Concernant l'acide glyoxylique, quelle attitude est la plus professionnelle ?<br>A. L'ignorer, puisqu'il ne s'agit pas de formol — B. Vérifier l'information la plus récente des autorités sanitaires avant tout achat et appliquer la précaution en cas de doute — C. L'utiliser à température maximale pour raccourcir l'exposition — D. Le mélanger à un autre produit pour le diluer</li>
<li>Quelle mention de l'étiquette garantit qu'un responsable de la conformité est identifiable dans l'Union européenne ?<br>A. Le numéro de lot — B. Le nom et l'adresse de la personne responsable — C. Le contenu nominal — D. Le logo de la marque</li>
<li>Dans une fiche de données de sécurité, quelle rubrique indique la ventilation et les protections individuelles ?<br>A. Rubrique 2 — B. Rubrique 3 — C. Rubrique 8 — D. Rubrique 14</li>
<li>Pour une cliente aux cheveux fins et méchés, quel réglage du fer est le plus adapté ?<br>A. La valeur maximale de la notice pour bien fixer — B. La valeur la plus basse de la notice qui donne le résultat, après test de mèche — C. 250 °C pour aller plus vite — D. Peu importe, si le produit est conforme</li>
<li>Pendant le passage du fer, quelle mesure réduit le plus l'exposition aux vapeurs ?<br>A. Un masque chirurgical pour la coiffeuse — B. Une aspiration à la source près de la zone de travail, associée à l'aération de la pièce — C. Un parfum d'ambiance — D. Travailler plus vite</li>
<li>Une cliente vous appelle trois jours après son lissage : nausées, vomissements et malaise. Que faites-vous ?<br>A. Vous la rassurez, c'est l'odeur du produit — B. Vous lui conseillez de consulter rapidement un médecin en signalant le lissage et le produit utilisé, vous notez l'incident et envisagez la déclaration de cosmétovigilance — C. Vous lui proposez un soin gratuit — D. Vous attendez qu'elle rappelle</li>
</ol>
<h3>Corrigé</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>N°</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Le cortex contient les faisceaux de kératine et les liaisons qui maintiennent la forme ; la cuticule protège et donne la brillance (section 2.2).</td></tr>
<tr><td>2</td><td>C</td><td>Les liaisons hydrogène sont rompues par l'eau et la chaleur et se reforment au séchage : c'est le principe du brushing, défait par l'humidité (section 2.3).</td></tr>
<tr><td>3</td><td>B</td><td>Le lissage brésilien n'est ni un défrisage ni une permanente : il fige la fibre lisse par l'association actifs plus chaleur, effet semi-durable, sans toucher la repousse (sections 2.3 et 2.4).</td></tr>
<tr><td>4</td><td>C</td><td>Le méthylène glycol est la forme hydratée du formaldéhyde ; « sans formol » ne veut pas dire sans formaldéhyde. Un masque chirurgical ne protège pas des vapeurs (section 2.6).</td></tr>
<tr><td>5</td><td>B</td><td>Des atteintes rénales aiguës ont été signalées en Europe après des lissages et les autorités ont alerté ; la réglementation évolue : veille et précaution (section 2.6).</td></tr>
<tr><td>6</td><td>B</td><td>Le règlement (CE) n° 1223/2009 impose une personne responsable établie dans l'UE, dont le nom et l'adresse figurent sur l'emballage (sections 2.7 et 2.8).</td></tr>
<tr><td>7</td><td>C</td><td>La rubrique 8 « contrôles de l'exposition / protection individuelle » précise ventilation, gants, protection des yeux et éventuelle protection respiratoire (section 2.8).</td></tr>
<tr><td>8</td><td>B</td><td>Cheveux fins et sensibilisés : fourchette basse de la notice, la plus basse efficace, après test de mèche ; la notice prime toujours (sections 2.10 et 2.11).</td></tr>
<tr><td>9</td><td>B</td><td>On réduit l'exposition à la source par l'aspiration et la ventilation ; les EPI viennent en complément et un masque chirurgical ne filtre pas les vapeurs (section 2.12).</td></tr>
<tr><td>10</td><td>B</td><td>On ne pose pas de diagnostic : on oriente rapidement vers un médecin en signalant le produit, on trace l'incident, et un effet indésirable grave se déclare à l'ANSM (sections 2.6 et 2.7, module 4).</td></tr>
</table>
<p><strong>Barème indicatif</strong> : 1 point par bonne réponse. 8 à 10 : notions acquises. 6 à 7 : relire les sections correspondant aux erreurs. Moins de 6 : reprendre le chapitre avec la formatrice avant le module 3.</p>`,
  },
  {
    title: "2.15 – Cas pratique corrigé : choisir le produit et préparer le poste à la Maison Kalia",
    content: `<h3>Situation (fictive)</h3>
<p>Nadia prépare le lancement du lissage brésilien à la Maison Kalia. Elle hésite entre deux produits :</p>
<ul>
<li><strong>Produit 1</strong> : vendu en ligne par un revendeur, étiquette en portugais et en anglais, mention « Keratin Brazilian 0 % formol », pas d'adresse dans l'Union européenne, liste d'ingrédients contenant « Aqua, Hydrolyzed Keratin, Methylene Glycol, Parfum… », pas de fiche de sécurité, température conseillée « 230 °C sur tous les cheveux ».</li>
<li><strong>Produit 2</strong> : distribué par un fournisseur professionnel, personne responsable établie en France, notice et précautions en français, numéro de lot, fiche de sécurité fournie (rubrique 8 : ventilation, gants nitrile, lunettes), produit acide sans formaldéhyde ni libérateur annoncé par écrit, température de 180 à 230 °C selon la nature du cheveu, test de mèche recommandé sur cheveux sensibilisés. La liste d'ingrédients ne mentionne pas d'acide glyoxylique.</li>
</ul>
<p>Sa première cliente sera Jade (mèches décolorées sur les longueurs, pointes poreuses, élasticité légèrement diminuée au diagnostic). Le salon dispose d'une fenêtre ; l'extracteur commandé n'est pas encore installé.</p>
<h3>Consignes</h3>
<ol>
<li>Choisissez le produit et justifiez votre choix avec au moins quatre arguments.</li>
<li>Indiquez la démarche à suivre avant de réaliser la prestation pour Jade (tests, réglages).</li>
<li>Décrivez la préparation du poste : ventilation, EPI, matériel, hygiène.</li>
<li>Dites si la prestation peut avoir lieu dès maintenant et pourquoi.</li>
<li>Rédigez la ligne « risque chimique » du document unique pour le poste de lissage.</li>
</ol>
<h3>Corrigé détaillé</h3>
<p><strong>1. Choix du produit</strong> : produit 2. Arguments : personne responsable identifiée dans l'UE (le produit 1 n'en a pas) ; précautions et notice en français ; fiche de sécurité fournie avec les protections nécessaires ; absence écrite de formaldéhyde et de libérateurs, alors que le produit 1 contient du méthylène glycol, c'est-à-dire du formaldéhyde, malgré l'allégation « 0 % formol » ; numéro de lot permettant la traçabilité ; température adaptée à la nature du cheveu au lieu d'une valeur unique maximale. Le produit 1 est refusé et la raison notée dans le carnet fournisseurs. Nadia vérifie aussi l'état actuel de la réglementation (veille ANSM) et conserve la réponse écrite du fournisseur.</p>
<p><strong>2. Démarche pour Jade</strong> : relire la fiche diagnostic ; refaire le test d'élasticité sur les longueurs décolorées ; réaliser un test de mèche selon la notice (et le test de tolérance si la notice le prévoit). Si la mèche casse, devient paille ou si l'élasticité est anormale : report et soins, alternative douce. Si le test est satisfaisant : fourchette basse de la notice, contrôle de la température réelle au thermomètre, mèches fines, protection des pointes, quantité de produit juste. Résultats et décision notés dans la fiche cliente avec le lot du produit.</p>
<p><strong>3. Préparation du poste</strong> : pièce aérée, aspiration à la source au passage du fer ; gants nitrile, lunettes, tablier pour Nadia ; cape, serviettes, protection de la ligne frontale et des oreilles pour Jade ; fer contrôlé, séchoir au filtre propre, peignes et pinces désinfectés, support thermorésistant ; notice et fiche produit au poste, numéros d'urgence, eau pour rinçage oculaire ; poubelle fermée ; liste de vérification complétée.</p>
<p><strong>4. Peut-on réaliser la prestation maintenant ?</strong> Non, ou pas dans ces conditions : l'extracteur n'est pas installé, et une simple fenêtre ne garantit pas la captation des vapeurs au moment le plus exposant. La bonne décision est d'attendre l'installation de l'aspiration (ou de disposer d'un dispositif d'aspiration équivalent fonctionnel) et, en attendant, de réaliser le test de mèche de Jade. Nadia le dit simplement à Jade et fixe un nouveau rendez-vous.</p>
<p><strong>5. Ligne du document unique</strong> : unité « poste de lissage » ; danger « produit de lissage acide, vapeurs à la chaleur » ; exposition « application, passage du fer, rinçage » ; mesures existantes « produit sans formaldéhyde ni libérateurs, fournisseur identifié, fiche de sécurité au poste, gants nitrile, lunettes » ; mesures à prévoir « installation de l'extracteur avant la première prestation, contrôle du fer consigné, veille réglementaire trimestrielle, révision du document à chaque nouveau produit ».</p>
<h3>Grille d'évaluation (sur 20)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th><th>Attendu</th></tr>
<tr><td>Choix du produit 2 et refus du produit 1</td><td>2</td><td>Décision claire</td></tr>
<tr><td>Identification du méthylène glycol comme formaldéhyde</td><td>3</td><td>Lien explicite entre l'INCI et le danger, critique de l'allégation « 0 % formol »</td></tr>
<tr><td>Arguments réglementaires (personne responsable UE, français, lot, fiche de sécurité)</td><td>3</td><td>Au moins trois éléments cités correctement</td></tr>
<tr><td>Démarche pour Jade (élasticité, test de mèche, fourchette basse, report possible)</td><td>4</td><td>Démarche complète et prudente, notée dans la fiche cliente</td></tr>
<tr><td>Préparation du poste (ventilation, EPI, matériel, hygiène)</td><td>4</td><td>Les quatre volets traités ; masque chirurgical non présenté comme une protection</td></tr>
<tr><td>Décision de différer faute d'aspiration</td><td>2</td><td>Report justifié et expliqué à la cliente</td></tr>
<tr><td>Ligne du document unique</td><td>2</td><td>Danger, exposition, mesures existantes et à prévoir</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td><td>Seuil de réussite conseillé : 12/20, avec obligatoirement le refus du produit 1</td></tr>
</table>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Je suis capable de…</th><th>Acquis</th><th>En cours</th><th>À revoir</th></tr>
<tr><td>Expliquer la structure du cheveu et le rôle de la kératine</td><td></td><td></td><td></td></tr>
<tr><td>Distinguer liaisons hydrogène, salines et disulfures</td><td></td><td></td><td></td></tr>
<tr><td>Expliquer le principe du lissage brésilien (actifs, chaleur, temps)</td><td></td><td></td><td></td></tr>
<tr><td>Situer un produit sur l'échelle du pH et en tirer les précautions</td><td></td><td></td><td></td></tr>
<tr><td>Repérer le formaldéhyde, ses libérateurs et l'acide glyoxylique sur une étiquette</td><td></td><td></td><td></td></tr>
<tr><td>Lire une étiquette et les rubriques clés d'une fiche de sécurité</td><td></td><td></td><td></td></tr>
<tr><td>Choisir un fournisseur conforme et organiser la traçabilité</td><td></td><td></td><td></td></tr>
<tr><td>Adapter produit et température à la nature du cheveu</td><td></td><td></td><td></td></tr>
<tr><td>Contrôler la température réelle du fer</td><td></td><td></td><td></td></tr>
<tr><td>Préparer un poste sûr (ventilation, EPI, hygiène, ergonomie, déchets)</td><td></td><td></td><td></td></tr>
</table>
<p>Toute ligne cochée « à revoir » est reprise avec la formatrice avant le protocole sur modèle du module 3.</p>`,
  },
];
