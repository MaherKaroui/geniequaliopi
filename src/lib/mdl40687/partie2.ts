import type { CourseChapter } from "../courseContent";

export const MDL40687_PARTIE2: CourseChapter[] = [
  {
    title: "Chapitre 3 – BC01 (2/2) : réception, mise en stock et suivi des stocks",
    description: "Ce chapitre couvre la seconde moitié du bloc BC01 « Réalisation des opérations logistiques dans un environnement sécurisé » : préparer l'action de réception, traiter les opérations de réception des produits selon les procédures, mettre en stock les produits et gérer le suivi des stocks. Il suit la marchandise du rendez-vous transporteur jusqu'à l'inventaire, avec les calculs de valorisation et de réapprovisionnement. Tous les exemples se déroulent chez ALPIDIS LOGISTIQUE, entreprise fictive servant de fil rouge.",
    sections: [
      {
        title: "3.1 – Préparer la réception : rendez-vous transporteur et planning des quais",
        content: `
<h3>Pourquoi préparer la réception</h3>
<p>La réception est la porte d'entrée de l'entrepôt : une erreur commise à ce stade se propage dans le stock, les préparations et jusqu'au client final. Une réception préparée évite l'attente des camions, la saturation des quais et les accidents liés à la précipitation.</p>
<p>Le fil rouge de ce chapitre est <strong>ALPIDIS LOGISTIQUE (entreprise fictive)</strong>, prestataire logistique multi-clients installé à Saint-Quentin-Fallavier (Isère) sur une plateforme de 22 000 m² : 14 quais dont 12 à niveleur, racks à palettes de 7 niveaux et 21 000 emplacements palettes, une zone picking, une zone e-commerce et une cellule fermée pour les aérosols et produits inflammables. La réception est encadrée par Karim BELKACEM, chef d'équipe réception.</p>
<h3>La prise de rendez-vous transporteur</h3>
<p>Chez ALPIDIS, aucun camion n'est déchargé sans rendez-vous. Le fournisseur ou le transporteur réserve un créneau (téléphone, courriel ou portail) en indiquant le client destinataire et le numéro de commande, le nombre et le type de supports (palettes 1 200 × 800 ou 1 200 × 1 000 mm, colis en vrac), le type de véhicule et la présence éventuelle de marchandises dangereuses, qui rejoindront la cellule fermée.</p>
<p>Le créneau tient compte de la durée estimée du déchargement et du contrôle (par exemple 45 minutes pour 33 palettes homogènes, 1 h 30 pour des colis en vrac à trier).</p>
<h3>Le planning des quais</h3>
<p>Le planning des quais croise les créneaux horaires et les quais disponibles. Il permet d'affecter chaque camion au quai le plus adapté (quai à niveleur pour les semi-remorques, quai à proximité de la cellule fermée pour les produits dangereux), de lisser la charge de travail et d'anticiper les besoins en personnel et en engins.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Créneau</th><th>Quai 3</th><th>Quai 4</th><th>Quai 5</th></tr>
<tr><td>7 h 00 – 7 h 45</td><td>BRICO-ALPES, 33 palettes</td><td>GOURMETS DU RHÔNE, 12 palettes</td><td>Libre</td></tr>
<tr><td>8 h 00 – 8 h 45</td><td>BRICO-ALPES, 24 palettes</td><td>Libre</td><td>CAPSANTÉ, 180 colis</td></tr>
<tr><td>9 h 00 – 9 h 45</td><td>Libre</td><td>MÉCAVALLÉE, 10 palettes</td><td>CAPSANTÉ (suite)</td></tr>
</table>
<p>Un camion en retard n'est pas automatiquement refusé s'il reste un quai libre, mais le retard est tracé : c'est un indicateur de performance du transporteur (taux de respect des rendez-vous).</p>
`,
      },
      {
        title: "3.2 – Les documents de la réception",
        content: `
<h3>Une chaîne de documents qui se répondent</h3>
<p>Le réceptionnaire doit être capable de rapprocher plusieurs documents émis à des moments différents par des acteurs différents. Ce rapprochement est la base du contrôle quantitatif.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Document</th><th>Émetteur</th><th>Rôle à la réception</th></tr>
<tr><td>Bon de commande (commande d'achat)</td><td>Le client acheteur (par exemple BRICO-ALPES)</td><td>Indique ce qui a été commandé : références, quantités, prix, date de livraison souhaitée. Il est souvent transmis à ALPIDIS par le client sous forme de « commande attendue » dans le WMS.</td></tr>
<tr><td>Avis d'expédition (ASN, de l'anglais advanced shipping notice)</td><td>Le fournisseur</td><td>Annonce, avant l'arrivée, ce qui a réellement été expédié : nombre de palettes, numéros SSCC, références, quantités, numéros de lot et dates. Il permet de préparer la réception et d'accélérer le contrôle par lecture des étiquettes.</td></tr>
<tr><td>Bon de livraison</td><td>Le fournisseur</td><td>Accompagne la marchandise et détaille son contenu. Il sert de base au comptage ; un exemplaire signé est conservé.</td></tr>
<tr><td>Lettre de voiture</td><td>Établie pour le transporteur (le voiturier)</td><td>Document du contrat de transport : expéditeur, transporteur, destinataire, nombre de colis ou de palettes, poids. Le destinataire la signe à la livraison et y inscrit ses réserves. Pour un transport international routier, c'est la lettre de voiture CMR (convention de Genève de 1956).</td></tr>
</table>
<h3>Ce que l'on compare</h3>
<ul>
<li><strong>Bon de commande et avis d'expédition</strong> : le fournisseur a-t-il expédié ce qui était commandé ? Un écart à ce niveau relève de la relation commerciale entre le fournisseur et le client.</li>
<li><strong>Lettre de voiture et marchandise physiquement présente</strong> : le transporteur a-t-il livré tout ce qu'il a pris en charge, en bon état ? Un écart à ce niveau engage la responsabilité du transporteur et justifie des réserves.</li>
<li><strong>Bon de livraison et contenu des palettes</strong> : le détail par référence est-il exact ? Un écart dans une palette au film intact relève en général du fournisseur (erreur de préparation chez lui).</li>
</ul>
<p>On ne réclame donc pas au transporteur une erreur de préparation du fournisseur, ni au fournisseur une palette écrasée pendant le transport.</p>
`,
      },
      {
        title: "3.3 – Préparer les moyens humains, matériels et la sécurité",
        content: `
<h3>Les moyens humains</h3>
<p>À partir du planning des quais, le chef d'équipe réception calcule la charge : nombre de palettes à décharger, à contrôler, à étiqueter et à ranger. Il affecte les personnes selon leurs compétences et leurs autorisations de conduite :</p>
<ul>
<li>déchargement au transpalette électrique (cat. 1A) ou au chariot en porte-à-faux (cat. 3) ;</li>
<li>contrôle par un réceptionnaire équipé d'un terminal RF ;</li>
<li>rangement en hauteur par un cariste autorisé au chariot à mât rétractable (cat. 5).</li>
</ul>
<p>Rappel : chaque conducteur d'engin doit disposer d'une autorisation de conduite délivrée par l'employeur (article R4323-56 du Code du travail), fondée sur l'aptitude médicale, le contrôle des connaissances et savoir-faire (le CACES en est le moyen recommandé) et la connaissance des lieux. Un apprenti mineur ne conduit un engin que dans le cadre de la procédure de dérogation prévue par la réglementation et avec une autorisation de conduite.</p>
<h3>Les moyens matériels</h3>
<p>Engins chargés et vérifiés en prise de poste, terminaux RF et imprimante d'étiquettes prêts, zone de dépôt au sol libre et marquée, zone de quarantaine identifiée, outils de contrôle (cutter de sécurité, balance, film étirable, étiquettes « non conforme »), palettes vides en bon état.</p>
<h3>Le protocole de sécurité</h3>
<p>Les opérations de chargement et de déchargement réalisées par une entreprise extérieure (le transporteur) dans l'entreprise d'accueil font l'objet d'un <strong>protocole de sécurité</strong> écrit (Code du travail, articles R4515-4 à R4515-11). Il précise notamment les lieux de livraison, les modalités d'accès et de stationnement, les matériels utilisés, les consignes de sécurité et la répartition des tâches entre le personnel d'ALPIDIS et le conducteur.</p>
<p>Avant tout déchargement à quai, l'équipe vérifie : camion à l'arrêt, frein de parc serré, moteur coupé et immobilisé selon la procédure du site ; niveleur correctement posé ; remorque stable (béquilles abaissées si elle est dételée) ; conducteur dans sa zone réservée ; éclairage suffisant et plancher non glissant. Le départ intempestif du camion, qui fait chuter le chariot entre quai et remorque, est un risque grave inscrit au document unique.</p>
`,
      },
      {
        title: "3.4 – Contrôler la réception : quantité, qualité, étiquettes et SSCC",
        content: `
<h3>Le contrôle à l'arrivée, en présence du conducteur</h3>
<p>Le premier contrôle se fait au quai, avant la signature de la lettre de voiture : on compte les supports (palettes, colis) et on observe leur état extérieur. C'est le seul moment où l'on peut constater contradictoirement un dommage ou un manquant imputable au transport.</p>
<h3>Le contrôle quantitatif</h3>
<ul>
<li><strong>Nombre de supports</strong> : nombre de palettes ou de colis reçus comparé à la lettre de voiture et à l'avis d'expédition.</li>
<li><strong>Quantité par référence</strong> : nombre de cartons ou d'unités par palette, comparé au bon de livraison. Pour une palette homogène et intacte, on peut compter le nombre de couches et de cartons par couche (exemple : 5 couches de 8 cartons = 40 cartons).</li>
<li><strong>Contrôle exhaustif ou par sondage</strong> : selon la procédure du client et la fiabilité du fournisseur, le contrôle porte sur toutes les palettes ou sur un échantillon. Un fournisseur ayant eu des écarts récents passe en contrôle renforcé.</li>
</ul>
<h3>Le contrôle qualitatif</h3>
<ul>
<li>état des emballages : cartons écrasés, humides, percés, film déchiré, palette cassée ou instable ;</li>
<li>conformité des produits : bonne référence, bon conditionnement, absence de casse ou de fuite ;</li>
<li>dates et lots : pour GOURMETS DU RHÔNE et CAPSANTÉ, relevé des numéros de lot et des dates (DDM, DLC, péremption) ; une date trop courte par rapport au cahier des charges du client peut entraîner un refus ;</li>
<li>marchandises dangereuses : présence des étiquettes de danger et de la fiche de données de sécurité, intégrité des emballages d'aérosols ;</li>
</ul>
<h3>Le contrôle des étiquettes et du SSCC</h3>
<p>Chaque palette doit porter une <strong>étiquette logistique GS1-128</strong>. Celle-ci contient le <strong>SSCC</strong> (Serial Shipping Container Code), un numéro de 18 chiffres qui identifie de façon unique l'unité d'expédition, et peut contenir le GTIN des produits, la quantité, le numéro de lot et une date. Le réceptionnaire scanne le SSCC : le WMS retrouve dans l'avis d'expédition le contenu annoncé de la palette.</p>
<p>Anomalies fréquentes : étiquette absente ou illisible (identification manuelle puis réétiquetage interne), SSCC inconnu de l'avis d'expédition (palette non annoncée, contenu à vérifier en détail), SSCC en double, contenu réel différent du contenu annoncé.</p>
<p>Tant que l'anomalie n'est pas résolue, la palette ne doit pas être rangée dans le stock disponible.</p>
`,
      },
      {
        title: "3.5 – Réserves, litiges, refus, saisie dans le WMS et quarantaine",
        content: `
<h3>Les réserves sur la lettre de voiture</h3>
<p>Lorsque le contrôle révèle un manquant ou une avarie, le réceptionnaire inscrit des <strong>réserves</strong> sur la lettre de voiture, avant de la signer, en présence du conducteur qui contresigne. Les réserves doivent être <strong>précises et motivées</strong> : elles décrivent la nature du dommage, sa quantité et les supports concernés.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Réserve sans valeur</th><th>Réserve précise et motivée</th></tr>
<tr><td>« Sous réserve de déballage »</td><td>« 1 palette manquante sur 24 annoncées (réf. pot de peinture 10 L, SSCC non reçu) »</td></tr>
<tr><td>« Colis abîmés »</td><td>« Palette SSCC se terminant par 4512 : film déchiré sur un côté, 3 sacs de colle 25 kg percés, produit répandu »</td></tr>
<tr><td>« Marchandise non vérifiée »</td><td>« 2 cartons écrasés sur la palette n° 7, contenu non contrôlable à quai »</td></tr>
</table>
<p>Des photographies datées complètent utilement les réserves.</p>
<h3>La confirmation sous 3 jours</h3>
<p>Selon l'article L133-3 du Code de commerce, la réception des objets transportés et le paiement du prix éteignent toute action contre le transporteur pour avarie ou perte partielle si, dans les <strong>trois jours, non compris les jours fériés</strong>, qui suivent la réception, le destinataire n'a pas notifié au transporteur sa protestation motivée par <strong>acte extrajudiciaire ou par lettre recommandée</strong>. En pratique, ALPIDIS confirme systématiquement ses réserves par lettre recommandée dans ce délai, ce qui protège aussi les dommages découverts après le départ du camion (dommages non apparents).</p>
<h3>Le litige et le refus</h3>
<ul>
<li><strong>Litige</strong> : marchandise acceptée avec réserves ; un dossier (réserves, photos, confirmation, bon de livraison) est transmis au client propriétaire, qui réclame au transporteur ou au fournisseur selon l'origine de l'écart.</li>
<li><strong>Refus</strong> : la marchandise repart avec le camion ; réservé aux cas graves prévus par la procédure du client (marchandise détruite, produit non commandé, dates trop courtes, produit dangereux mal emballé). Le refus est mentionné sur la lettre de voiture et le client est prévenu immédiatement.</li>
</ul>
<h3>La saisie dans le WMS</h3>
<p>La réception n'existe pour le système qu'une fois saisie et validée. Le réceptionnaire enregistre dans LogiFlex les quantités réellement reçues, les lots et dates, les anomalies et leur code motif. La validation génère l'entrée en stock (statut « à ranger ») et l'avis de réception envoyé au client, qui sert de base à sa facturation fournisseur.</p>
<h3>La mise en quarantaine</h3>
<p>Les produits douteux (emballage abîmé, lot à vérifier, étiquette manquante, produit en attente d'analyse ou de décision du client) sont placés en <strong>zone de quarantaine</strong>, physiquement séparée et clairement signalée, et sous un <strong>statut bloqué</strong> dans le WMS. Ainsi, ils ne peuvent pas être affectés par erreur à une préparation de commande. La sortie de quarantaine exige une décision tracée : remise en stock disponible, retour fournisseur ou destruction.</p>
`,
      },
      {
        title: "3.6 – Mettre en stock : adressage, codification et méthodes de rangement",
        content: `
<h3>L'adressage fixe et l'adressage dynamique</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Adressage fixe</th><th>Adressage dynamique (aléatoire, ou emplacement banalisé)</th></tr>
<tr><td>Principe</td><td>Chaque référence a un emplacement attitré, toujours le même</td><td>Le WMS attribue un emplacement libre et compatible à chaque palette reçue</td></tr>
<tr><td>Avantages</td><td>Simple, mémorisable, adapté au picking</td><td>Meilleur taux d'occupation, souplesse face aux variations de volume</td></tr>
<tr><td>Inconvénients</td><td>Emplacements vides quand le stock est bas, saturation quand il est haut</td><td>Dépend totalement du système et de la saisie ; impossible sans WMS fiable</td></tr>
<tr><td>Usage chez ALPIDIS</td><td>Emplacements de picking au sol et au premier niveau</td><td>Stock de masse en racks (niveaux 2 à 7)</td></tr>
</table>
<h3>La codification des emplacements</h3>
<p>Chaque emplacement possède une adresse unique, lisible par l'homme et scannable (étiquette code-barres sur la lisse). ALPIDIS utilise la structure : <strong>cellule – allée – travée (colonne) – niveau – position</strong>. Exemple : <strong>C2-A14-T08-N3-P2</strong> désigne la cellule 2, l'allée 14, la travée 8, le niveau 3, la position 2 dans l'alvéole. Les travées paires sont d'un côté de l'allée et les impaires de l'autre, ce qui facilite les déplacements. Le niveau 0 désigne le sol.</p>
<p>Lors du rangement, le cariste scanne l'étiquette de la palette puis l'étiquette de l'emplacement : ce double scan confirme dans le WMS que la palette est à la bonne adresse. Une palette rangée sans scan est une palette « perdue » pour le système.</p>
<h3>Les méthodes de rangement</h3>
<ul>
<li><strong>Rangement en racks à palettes</strong> (stockage en accumulation sélectif) : chaque palette est accessible directement, adapté à un grand nombre de références.</li>
<li><strong>Stockage de masse au sol (gerbage)</strong> : palettes empilées les unes sur les autres lorsque le produit le supporte ; économique mais peu sélectif et limité par la résistance des emballages.</li>
<li><strong>Stockage dynamique</strong> (rayonnages inclinés à rouleaux) : chargement d'un côté, prélèvement de l'autre, ce qui impose le premier entré, premier sorti.</li>
<li><strong>Zones spécifiques</strong> : cellule fermée pour aérosols et produits inflammables, zone sous douane le cas échéant, zone de quarantaine.</li>
</ul>
<p>Le WMS propose un emplacement compatible avec les dimensions, le poids, la classe de rotation et la nature du produit (un produit dangereux ne va que dans la cellule fermée).</p>
`,
      },
      {
        title: "3.7 – FIFO, FEFO, charges admissibles et implantation ABC",
        content: `
<h3>Les règles de gestion physique des sorties</h3>
<ul>
<li><strong>FIFO</strong> (first in, first out, premier entré, premier sorti) : on sort d'abord la palette reçue en premier. Règle par défaut pour éviter le vieillissement du stock (BRICO-ALPES).</li>
<li><strong>FEFO</strong> (first expired, first out, premier périmé, premier sorti) : on sort d'abord le lot dont la date limite (DLC, DDM ou date de péremption) est la plus proche, même s'il est arrivé après un autre. Règle obligatoire pour les produits datés (GOURMETS DU RHÔNE, CAPSANTÉ).</li>
<li><strong>LIFO</strong> (last in, first out, dernier entré, premier sorti) : on sort la dernière palette arrivée. Acceptable seulement pour des produits non datés, elle résulte souvent du stockage par accumulation.</li>
</ul>
<p>Le WMS désigne au préparateur le lot à prélever selon la règle paramétrée pour chaque client. Exemple : deux lots de confiture GOURMETS DU RHÔNE, le lot A reçu le 3 mars avec une DDM au 30 novembre, le lot B reçu le 10 mars avec une DDM au 31 octobre. En FIFO on sortirait A ; en FEFO, règle applicable, on sort B.</p>
<h3>Les charges admissibles des racks et la plaque de charge</h3>
<p>Chaque ligne de racks porte une <strong>plaque de charge</strong> fixée en bout d'allée, visible par les caristes. Elle indique notamment la charge maximale admissible <strong>par niveau</strong> (par paire de lisses), la charge maximale <strong>par travée</strong> (par échelle) et la configuration des niveaux pour laquelle ces valeurs sont valables. Modifier la hauteur d'un niveau peut changer la capacité : on ne le fait jamais sans l'accord du fournisseur des racks.</p>
<p>Exemple : la plaque indique 2 400 kg par niveau de 3 alvéoles palettes. Trois palettes de 750 kg représentent 2 250 kg : c'est admissible. Trois palettes de 900 kg représenteraient 2 700 kg : c'est interdit, il faut répartir les palettes lourdes sur plusieurs niveaux, de préférence en bas.</p>
<p>Règles associées : centrer la palette sur les lisses, signaler tout choc sur un montant ou une lisse (emplacement condamné jusqu'à expertise), faire inspecter les racks périodiquement par une personne compétente (la norme NF EN 15635 recommande une inspection experte au moins annuelle).</p>
<h3>L'implantation selon l'analyse ABC</h3>
<p>L'analyse ABC (loi de Pareto) classe les articles selon leur nombre de sorties (ou de lignes de commande). Les proportions sont indicatives et varient selon les stocks :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Classe</th><th>Part des références</th><th>Part des sorties</th><th>Implantation</th></tr>
<tr><td>A</td><td>Environ 20 %</td><td>Environ 80 %</td><td>Au plus près des quais et de la zone de préparation, aux niveaux bas et à hauteur d'homme</td></tr>
<tr><td>B</td><td>Environ 30 %</td><td>Environ 15 %</td><td>Zone intermédiaire</td></tr>
<tr><td>C</td><td>Environ 50 %</td><td>Environ 5 %</td><td>Fonds d'allées, niveaux hauts</td></tr>
</table>
<h3>Le contrôle des emplacements</h3>
<p>Des contrôles réguliers vérifient que l'adresse physique correspond à l'adresse système (bonne palette, bonne référence, emplacement vide réellement vide) ; ils préparent les inventaires.</p>
`,
      },
      {
        title: "3.8 – Suivre les stocks : fiches de stock, inventaires, écarts et valorisation CMUP",
        content: `
<h3>La fiche de stock</h3>
<p>La fiche de stock retrace, pour une référence, tous les mouvements : date, libellé (réception, expédition, retour, ajustement d'inventaire), quantité entrée, quantité sortie, stock restant et valeur. Dans le WMS, elle prend la forme de l'historique des mouvements de l'article. Le stock théorique est calculé ainsi : <strong>stock final = stock initial + entrées − sorties</strong>.</p>
<h3>Les inventaires</h3>
<ul>
<li><strong>Inventaire permanent</strong> : tenue en continu des stocks en quantités (et en valeur) grâce à l'enregistrement de chaque mouvement. Il donne à tout moment le stock théorique.</li>
<li><strong>Inventaire intermittent</strong> (ou annuel) : comptage physique de tout le stock à une date donnée, souvent en fin d'exercice. Le Code de commerce impose aux commerçants un inventaire au moins une fois tous les douze mois. Il nécessite souvent l'arrêt de l'activité.</li>
<li><strong>Inventaire tournant</strong> : comptage physique d'une partie des références chaque jour ou chaque semaine, de façon que toutes soient comptées sur la période, les articles A plus souvent que les C. Il évite l'arrêt de l'activité et permet de corriger les écarts au fil de l'eau.</li>
</ul>
<p>Chez ALPIDIS, le stock appartient aux clients : les inventaires sont réalisés pour leur compte, selon le calendrier contractuel.</p>
<h3>Les écarts d'inventaire et la démarque</h3>
<p>L'écart est la différence entre le stock physique compté et le stock théorique. Exemple : stock théorique 1 250 unités, stock physique 1 238 unités, écart −12 unités, soit un taux d'écart de 12 / 1 250 = 0,96 %.</p>
<p>La <strong>démarque connue</strong> regroupe la casse constatée et les produits détruits ; la <strong>démarque inconnue</strong> est l'écart inexpliqué (erreur de saisie ou de préparation, vol). Avant tout ajustement, on recompte et on cherche la cause ; l'ajustement validé est tracé avec un code motif.</p>
<h3>La valorisation au CMUP</h3>
<p>Le <strong>coût moyen unitaire pondéré (CMUP)</strong> calculé après chaque entrée est : (valeur du stock avant l'entrée + valeur de l'entrée) / (quantité avant l'entrée + quantité entrée). Les sorties sont valorisées au dernier CMUP calculé.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Date</th><th>Mouvement</th><th>Quantité</th><th>Prix unitaire</th><th>Montant</th><th>Stock (qté)</th><th>Stock (valeur)</th><th>CMUP</th></tr>
<tr><td>01/10</td><td>Stock initial</td><td>200</td><td>40,00 €</td><td>8 000 €</td><td>200</td><td>8 000 €</td><td>40,00 €</td></tr>
<tr><td>05/10</td><td>Entrée</td><td>300</td><td>45,00 €</td><td>13 500 €</td><td>500</td><td>21 500 €</td><td>43,00 €</td></tr>
<tr><td>10/10</td><td>Sortie</td><td>350</td><td>43,00 €</td><td>15 050 €</td><td>150</td><td>6 450 €</td><td>43,00 €</td></tr>
<tr><td>20/10</td><td>Entrée</td><td>250</td><td>47,00 €</td><td>11 750 €</td><td>400</td><td>18 200 €</td><td>45,50 €</td></tr>
<tr><td>25/10</td><td>Sortie</td><td>100</td><td>45,50 €</td><td>4 550 €</td><td>300</td><td>13 650 €</td><td>45,50 €</td></tr>
</table>
<p>Vérification : 21 500 / 500 = 43,00 € ; 18 200 / 400 = 45,50 € ; 300 × 45,50 = 13 650 €. Les méthodes FIFO, FEFO et LIFO décrivent l'ordre physique des sorties ; le CMUP est une méthode de valorisation comptable : les deux notions ne doivent pas être confondues.</p>
`,
      },
      {
        title: "3.9 – Indicateurs et réapprovisionnement : rotation, couverture, point de commande, Wilson, WMS et ERP",
        content: `
<h3>Stock moyen, rotation et couverture</h3>
<ul>
<li><strong>Stock moyen</strong> = (stock initial + stock final) / 2, ou moyenne de plusieurs relevés sur la période.</li>
<li><strong>Taux de rotation</strong> = consommation (sorties) de la période / stock moyen. Il indique combien de fois le stock se renouvelle.</li>
<li><strong>Durée moyenne de stockage</strong> = 360 jours / taux de rotation (année commerciale de 360 jours).</li>
<li><strong>Couverture</strong> = stock disponible / consommation moyenne par jour. Elle indique combien de jours le stock permet de tenir sans réapprovisionnement.</li>
</ul>
<p>Exemple : un article sort à 12 000 unités par an ; stock initial 1 100, stock final 900, donc stock moyen (1 100 + 900) / 2 = 1 000. Rotation = 12 000 / 1 000 = 12 fois par an ; durée moyenne de stockage = 360 / 12 = 30 jours. Si le stock actuel est de 800 unités et la consommation de 40 unités par jour, la couverture est de 800 / 40 = 20 jours.</p>
<h3>Stock de sécurité et point de commande</h3>
<p>Le <strong>stock de sécurité</strong> protège contre les aléas : hausse imprévue de la consommation, retard du fournisseur. Le <strong>point de commande</strong> (stock d'alerte) est le niveau de stock qui déclenche la commande :</p>
<p><strong>Point de commande = consommation journalière × délai de réapprovisionnement (en jours) + stock de sécurité</strong></p>
<p>Exemple : consommation 40 unités par jour, délai 5 jours, stock de sécurité 80 unités (2 jours de consommation). Point de commande = 40 × 5 + 80 = 280 unités. Pendant les 5 jours de délai, on consomme 200 unités : il reste en principe les 80 unités de sécurité à la livraison.</p>
<h3>La quantité économique de commande : formule de Wilson</h3>
<p>Commander souvent par petites quantités augmente les coûts de passation (commandes, transports, réceptions) ; commander rarement par grosses quantités augmente les coûts de possession (immobilisation financière, place, assurance, risque d'obsolescence). La formule de Wilson donne la quantité qui minimise la somme de ces deux coûts :</p>
<p><strong>Q* = √(2 × D × Cc / Cp)</strong>, avec D la demande annuelle en unités, Cc le coût de passation d'une commande et Cp le coût de possession d'une unité pendant un an (souvent taux de possession × prix unitaire).</p>
<p>Exemple : D = 12 000 unités, Cc = 50 €, prix unitaire 12 € et taux de possession 10 %, donc Cp = 1,20 €. Q* = √(2 × 12 000 × 50 / 1,20) = √(1 000 000) = 1 000 unités. Nombre de commandes par an = 12 000 / 1 000 = 12, soit une commande tous les 30 jours. Coût de passation = 12 × 50 = 600 € ; coût de possession = (1 000 / 2) × 1,20 = 600 € ; coût total = 1 200 €. À l'optimum, les deux coûts sont égaux. En pratique, Q* est arrondie à un multiple de l'unité de manutention (nombre de cartons par palette).</p>
<h3>Les indicateurs de suivi</h3>
<p>Fiabilité des stocks (emplacements sans écart / emplacements contrôlés × 100), taux de rupture, taux d'occupation des 21 000 emplacements, délai de mise à disposition après l'arrivée du camion.</p>
<h3>Le rôle du WMS et de l'ERP</h3>
<p>Le <strong>WMS</strong> (warehouse management system, logiciel de gestion d'entrepôt) pilote les opérations physiques : réceptions, adressage, emplacements, missions des caristes, préparations, inventaires, traçabilité des lots. L'<strong>ERP</strong> (progiciel de gestion intégré) du client gère les achats, les ventes, la comptabilité et la valorisation des stocks. Les deux échangent des messages (commandes attendues, avis de réception, confirmations d'expédition, ajustements d'inventaire) : une erreur de saisie dans le WMS fausse aussi la gestion du client.</p>
`,
      },
      {
        title: "3.10 – Quiz du chapitre",
        content: `
<h3>Questions</h3>
<p><strong>1. Dans quel délai le destinataire doit-il confirmer ses réserves au transporteur pour conserver son recours en cas d'avarie ou de perte partielle ?</strong><br>A. 24 heures<br>B. 3 jours, non compris les jours fériés, par acte extrajudiciaire ou lettre recommandée<br>C. 8 jours ouvrés, par courriel simple<br>D. 1 mois, par téléphone</p>
<p><strong>2. Combien de chiffres comporte un SSCC ?</strong><br>A. 8<br>B. 13<br>C. 14<br>D. 18</p>
<p><strong>3. La mention « sous réserve de déballage » portée sur la lettre de voiture :</strong><br>A. Protège totalement le destinataire<br>B. N'a pas de valeur, car elle n'est ni précise ni motivée<br>C. Est obligatoire sur toute livraison<br>D. Remplace la confirmation par lettre recommandée</p>
<p><strong>4. La règle FEFO consiste à sortir en premier :</strong><br>A. Le lot arrivé en premier<br>B. Le lot arrivé en dernier<br>C. Le lot dont la date limite est la plus proche<br>D. Le lot le plus lourd</p>
<p><strong>5. Dans un adressage dynamique :</strong><br>A. Chaque référence a toujours le même emplacement<br>B. Le WMS attribue un emplacement libre et compatible à chaque palette<br>C. Le cariste choisit librement l'emplacement sans scan<br>D. Les palettes restent au sol devant le quai</p>
<p><strong>6. Stock : 100 unités à 10 €. Entrée : 300 unités à 14 €. Quel est le CMUP après l'entrée ?</strong><br>A. 12,00 €<br>B. 12,50 €<br>C. 13,00 €<br>D. 14,00 €</p>
<p><strong>7. Consommation 50 unités par jour, délai de réapprovisionnement 4 jours, stock de sécurité 100 unités. Quel est le point de commande ?</strong><br>A. 150<br>B. 200<br>C. 300<br>D. 400</p>
<p><strong>8. D = 5 000 unités par an, Cc = 40 € par commande, Cp = 1,60 € par unité et par an. Quelle est la quantité économique de Wilson ?</strong><br>A. 250<br>B. 400<br>C. 500<br>D. 1 000</p>
<p><strong>9. Sorties annuelles 9 600 unités, stock moyen 800 unités. Quel est le taux de rotation ?</strong><br>A. 8<br>B. 12<br>C. 30<br>D. 80</p>
<p><strong>10. Que trouve-t-on sur la plaque de charge d'un rack ?</strong><br>A. Le numéro SSCC des palettes stockées<br>B. Les charges maximales admissibles par niveau et par travée<br>C. Le planning des inventaires<br>D. Le nom du cariste autorisé</p>
<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Article L133-3 du Code de commerce : protestation motivée dans les trois jours, non compris les jours fériés, par acte extrajudiciaire ou lettre recommandée.</td></tr>
<tr><td>2</td><td>D</td><td>Le SSCC (Serial Shipping Container Code) est un numéro GS1 de 18 chiffres qui identifie de façon unique une unité d'expédition.</td></tr>
<tr><td>3</td><td>B</td><td>Une réserve doit décrire la nature et l'étendue du dommage ; une formule générale ne prouve rien.</td></tr>
<tr><td>4</td><td>C</td><td>First expired, first out : priorité à la date limite la plus proche, indispensable pour les produits datés.</td></tr>
<tr><td>5</td><td>B</td><td>L'adressage dynamique optimise l'occupation ; il exige un WMS fiable et le double scan palette et emplacement.</td></tr>
<tr><td>6</td><td>C</td><td>(100 × 10 + 300 × 14) / 400 = (1 000 + 4 200) / 400 = 5 200 / 400 = 13,00 €.</td></tr>
<tr><td>7</td><td>C</td><td>50 × 4 + 100 = 300 unités.</td></tr>
<tr><td>8</td><td>C</td><td>√(2 × 5 000 × 40 / 1,60) = √(400 000 / 1,60) = √250 000 = 500 unités.</td></tr>
<tr><td>9</td><td>B</td><td>9 600 / 800 = 12 rotations par an, soit une durée moyenne de stockage de 360 / 12 = 30 jours.</td></tr>
<tr><td>10</td><td>B</td><td>La plaque de charge indique les capacités admissibles pour la configuration du rack ; on ne les dépasse jamais.</td></tr>
</table>
`,
      },
      {
        title: "3.11 – Cas pratique corrigé : réception d'un camion BRICO-ALPES et calculs de stock",
        content: `
<h3>Énoncé</h3>
<p>Vous êtes Lucas MARTIN, apprenti chez ALPIDIS LOGISTIQUE (entreprise fictive), sous la responsabilité de Karim BELKACEM, chef d'équipe réception. Le mardi 12 janvier 2027, un camion livre pour le compte de BRICO-ALPES des marchandises d'un de ses fournisseurs. Le rendez-vous était fixé à 8 h 00 au quai 3 ; le camion arrive à 9 h 10. Le quai 3 étant occupé, il est affecté au quai 5, libre.</p>
<p>Avis d'expédition et lettre de voiture : 24 palettes.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Référence</th><th>Désignation</th><th>Palettes annoncées</th><th>UVC par palette</th><th>UVC annoncées</th></tr>
<tr><td>A</td><td>Sac de colle carrelage 25 kg</td><td>10</td><td>40 sacs</td><td>400</td></tr>
<tr><td>B</td><td>Pot de peinture 10 L</td><td>8</td><td>60 pots</td><td>480</td></tr>
<tr><td>C</td><td>Carton de vis</td><td>6</td><td>120 cartons</td><td>720</td></tr>
</table>
<p>Constats au déchargement et au contrôle :</p>
<ul>
<li>référence A : 10 palettes reçues ; sur l'une d'elles, le film est déchiré sur un côté et 3 sacs sont percés, la colle s'est répandue ;</li>
<li>référence B : 7 palettes reçues seulement ;</li>
<li>référence C : 6 palettes reçues ; sur une palette au film d'origine intact, on compte 100 cartons au lieu de 120 ;</li>
<li>2 palettes de la référence C ont une étiquette GS1-128 illisible.</li>
</ul>
<p>Données de stock de la référence B : stock avant réception 180 pots valorisés à 18,00 € ; prix d'achat des pots reçus 20,00 € ; consommation moyenne 60 pots par jour ouvré ; délai de réapprovisionnement 6 jours ouvrés ; stock de sécurité 120 pots ; 240 jours ouvrés par an ; coût de passation d'une commande 50 € ; taux de possession annuel 20 % du prix unitaire de 20,00 €.</p>
<p>Inventaire tournant de la référence A le lendemain : stock théorique 1 210 sacs, stock compté 1 198 sacs, CMUP 7,50 €.</p>
<h3>Travail à faire</h3>
<ol>
<li>Indiquer les conséquences du retard du camion et ce qu'il faut tracer.</li>
<li>Calculer les quantités reçues, les quantités conformes et le taux de conformité en palettes et en UVC.</li>
<li>Rédiger les réserves à porter sur la lettre de voiture et indiquer la date limite de confirmation.</li>
<li>Indiquer le traitement de l'écart sur la référence C et des palettes à l'étiquette illisible.</li>
<li>Indiquer le traitement des 3 sacs percés dans le WMS et physiquement.</li>
<li>Calculer le nouveau CMUP de la référence B après la réception.</li>
<li>Calculer le point de commande, la couverture et le délai avant d'atteindre le point de commande pour la référence B.</li>
<li>Calculer la quantité économique de Wilson pour B, le nombre de commandes par an et le coût total de gestion.</li>
<li>Calculer l'écart d'inventaire de la référence A, son taux et sa valeur.</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. Retard.</strong> Le camion n'est pas refusé puisqu'un quai est libre, mais le retard de 1 h 10 décale le planning ; l'heure réelle d'arrivée est tracée pour l'indicateur de respect des rendez-vous du transporteur.</p>
<p><strong>2. Quantités.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Réf.</th><th>Annoncé</th><th>Reçu physiquement</th><th>Non conforme</th><th>Conforme</th></tr>
<tr><td>A</td><td>400</td><td>400</td><td>3</td><td>397</td></tr>
<tr><td>B</td><td>480</td><td>7 × 60 = 420</td><td>0</td><td>420</td></tr>
<tr><td>C</td><td>720</td><td>5 × 120 + 100 = 700</td><td>0</td><td>700</td></tr>
<tr><td><strong>Total</strong></td><td><strong>1 600</strong></td><td><strong>1 520</strong></td><td><strong>3</strong></td><td><strong>1 517</strong></td></tr>
</table>
<p>Taux de conformité en palettes : 23 palettes reçues sur 24 annoncées, soit 23 / 24 = 95,83 %. Taux de conformité en UVC : 1 517 / 1 600 = 94,81 %.</p>
<p><strong>3. Réserves.</strong> Avant de signer, en présence du conducteur qui contresigne : « 1 palette manquante sur 24 annoncées : réf. B pot de peinture 10 L (8 annoncées, 7 reçues). 1 palette réf. A sac de colle 25 kg : film déchiré sur un côté, 3 sacs percés, produit répandu ; photos prises. » La confirmation par lettre recommandée doit être envoyée dans les 3 jours suivant la réception, non compris les jours fériés, soit au plus tard le vendredi 15 janvier 2027 (article L133-3 du Code de commerce). Un dossier de litige est transmis à BRICO-ALPES.</p>
<p><strong>4. Référence C et étiquettes.</strong> Le manquant de 20 cartons concerne une palette au film d'origine intact : il ne s'agit pas d'une perte pendant le transport mais très probablement d'une erreur de préparation du fournisseur. On ne l'inscrit pas comme réserve contre le transporteur ; on saisit la quantité réellement reçue (100) et on signale l'écart à BRICO-ALPES, qui réclamera auprès du fournisseur. Les 2 palettes à l'étiquette illisible sont identifiées manuellement (contenu rapproché de l'avis d'expédition), réétiquetées avec une étiquette interne puis rangées ; l'anomalie est signalée au client.</p>
<p><strong>5. Sacs percés.</strong> Les 3 sacs sont saisis sous un statut bloqué avec un code motif « avarie transport » ; physiquement, ils sont isolés en quarantaine et la colle répandue est nettoyée selon la consigne du site. Les 397 sacs conformes, après refilmage, passent en stock disponible. La décision finale (destruction ou retour) appartient à BRICO-ALPES.</p>
<p><strong>6. CMUP de B.</strong> Valeur avant : 180 × 18,00 = 3 240 € ; entrée : 420 × 20,00 = 8 400 €. Stock : 600 pots pour 11 640 €. CMUP = 11 640 / 600 = 19,40 €.</p>
<p><strong>7. Point de commande et couverture.</strong> Point de commande = 60 × 6 + 120 = 480 pots. Stock après réception : 600 pots, supérieur au point de commande : aucune commande à déclencher immédiatement. Couverture = 600 / 60 = 10 jours ouvrés. Le point de commande sera atteint après (600 − 480) / 60 = 2 jours ouvrés.</p>
<p><strong>8. Wilson.</strong> D = 60 × 240 = 14 400 pots par an ; Cp = 20 % × 20,00 = 4,00 €. Q* = √(2 × 14 400 × 50 / 4) = √(1 440 000 / 4) = √360 000 = 600 pots, soit exactement 10 palettes de 60 pots. Nombre de commandes = 14 400 / 600 = 24 par an, soit une commande tous les 240 / 24 = 10 jours ouvrés. Coût de passation = 24 × 50 = 1 200 € ; coût de possession = (600 / 2) × 4 = 1 200 € ; coût total = 2 400 €.</p>
<p><strong>9. Inventaire de A.</strong> Écart = 1 198 − 1 210 = −12 sacs. Taux d'écart = 12 / 1 210 = 0,99 %. Valeur = 12 × 7,50 = 90 €. Avant ajustement, on recompte et on vérifie le traitement des sacs en quarantaine ; si l'écart est confirmé, il est ajusté avec un code motif et communiqué au client.</p>
`,
      },
    ],
  },
  {
    title: "Chapitre 4 – BC02 (1/2) : satisfaire la demande du client et optimiser la préparation de commandes",
    description: "Ce chapitre ouvre le bloc BC02 « Mise en œuvre coordonnée des activités logistiques pour la satisfaction du client », évalué par l'épreuve E21 (épreuve pratique de 1 h 40 sur plateau technique logistique). Il traite trois compétences : répondre à la demande des clients internes et externes, optimiser les préparations de commandes et contribuer au processus de logistique industrielle. Le fil rouge reste ALPIDIS LOGISTIQUE, entreprise fictive, et ses clients CAPSANTÉ et MÉCAVALLÉE.",
    sections: [
      {
        title: "4.1 – Clients internes, clients externes et cycle de la commande",
        content: `
<h3>Qui est le client ?</h3>
<p>Chez <strong>ALPIDIS LOGISTIQUE (entreprise fictive)</strong>, prestataire logistique multi-clients de Saint-Quentin-Fallavier, le mot « client » recouvre plusieurs réalités :</p>
<ul>
<li><strong>Clients externes donneurs d'ordres</strong> : les entreprises qui confient leur logistique à ALPIDIS et la paient (BRICO-ALPES, CAPSANTÉ, GOURMETS DU RHÔNE, MÉCAVALLÉE).</li>
<li><strong>Clients destinataires</strong> : ceux qui reçoivent les marchandises : les 38 magasins BRICO-ALPES, les particuliers qui commandent sur le site e-commerce de CAPSANTÉ, l'usine MÉCAVALLÉE de Bourgoin-Jallieu.</li>
<li><strong>Clients internes</strong> : les services de l'entreprise qui dépendent du travail d'un autre service. La préparation est le client de la réception (elle a besoin de stocks disponibles et bien adressés) ; l'expédition est la cliente de la préparation (elle attend des colis complets, emballés et étiquetés à l'heure).</li>
</ul>
<h3>Le cycle de la commande</h3>
<ol>
<li><strong>Prise de commande</strong> par le client final auprès du donneur d'ordres ;</li>
<li><strong>Transmission</strong> à ALPIDIS par échange de données vers le WMS LogiFlex, avant l'heure limite (cut-off) ;</li>
<li><strong>Lancement</strong> : contrôle de disponibilité, réservation du stock, regroupement en vagues ;</li>
<li><strong>Préparation</strong>, puis <strong>contrôle, emballage et étiquetage</strong> ;</li>
<li><strong>Expédition</strong> : regroupement par transporteur ou par tournée, chargement, documents ;</li>
<li><strong>Livraison et confirmation</strong>, puis <strong>après-vente</strong> (réclamations, retours).</li>
</ol>
<p>Le <strong>délai de traitement</strong> va de la réception de la commande à la mise à disposition au transporteur : pour CAPSANTÉ, toute commande reçue avant 13 h 00 est expédiée le jour même.</p>
`,
      },
      {
        title: "4.2 – Mesurer le niveau de service : taux de service, OTIF et délais",
        content: `
<h3>Le niveau de service</h3>
<p>Le niveau de service traduit la capacité de l'entrepôt à livrer ce que le client a demandé, dans la quantité, la qualité et le délai convenus. Il se mesure par des indicateurs calculés chaque jour ou chaque semaine et présentés au client lors de revues de performance.</p>
<h3>Le taux de service</h3>
<p>Plusieurs définitions existent ; il faut toujours préciser celle que l'on utilise :</p>
<ul>
<li>taux de service en commandes = commandes livrées complètes / commandes reçues × 100 ;</li>
<li>taux de service en lignes = lignes servies complètes / lignes commandées × 100 ;</li>
<li>taux de service en quantités = quantités livrées / quantités commandées × 100.</li>
</ul>
<p>Exemple : sur 2 000 commandes CAPSANTÉ de la semaine, 1 960 ont été livrées complètes : taux de service en commandes = 1 960 / 2 000 = 98 %.</p>
<h3>L'OTIF</h3>
<p>L'<strong>OTIF</strong> (on time in full, à l'heure et complet) compte les commandes qui sont à la fois livrées dans le délai convenu <strong>et</strong> complètes et conformes. C'est l'indicateur le plus exigeant, car une seule défaillance suffit à faire échouer la commande.</p>
<p>Exemple : sur 2 000 commandes, 1 940 sont à l'heure, 1 960 sont complètes, mais seulement 1 910 sont à l'heure et complètes. OTIF = 1 910 / 2 000 = 95,5 %. On remarque que l'OTIF est inférieur à chacun des deux taux pris isolément.</p>
<h3>Les délais</h3>
<p>On suit aussi le taux de respect du cut-off (commandes reçues avant l'heure limite et expédiées le jour même), le délai moyen de préparation et le taux de livraison à l'heure (par exemple 37 magasins livrés dans leur créneau sur 38, soit 97,4 %).</p>
<h3>Lire et commenter un indicateur</h3>
<p>Un indicateur se compare à l'objectif contractuel et à la période précédente ; une baisse s'analyse (ruptures chez le client, erreurs de préparation, retard d'un transporteur) et le diagramme de Pareto aide à traiter d'abord les causes les plus fréquentes.</p>
`,
      },
      {
        title: "4.3 – Traiter une demande ou une réclamation : relation client écrite et orale",
        content: `
<h3>Les demandes courantes</h3>
<p>Le personnel logistique reçoit des demandes variées : ajout d'une commande urgente après le cut-off, demande de date de livraison, information sur un lot, demande de photo d'une palette, modification d'adresse. Avant de répondre, on vérifie la faisabilité (stock disponible, capacité de l'équipe, horaire du transporteur) et on obtient si nécessaire l'accord du chef d'équipe. On ne promet jamais ce que l'on n'est pas sûr de tenir.</p>
<h3>Le traitement d'une réclamation</h3>
<ol>
<li><strong>Écouter et reformuler</strong> sans interrompre ;</li>
<li><strong>Recueillir les faits</strong> : numéro de commande, référence, quantité, date, nature de l'anomalie, photos ;</li>
<li><strong>Enregistrer</strong> la réclamation avec un numéro de suivi ;</li>
<li><strong>Analyser</strong> dans le WMS (préparateur, heure, lot, pesée) pour trouver la cause ;</li>
<li><strong>Proposer une solution</strong> dans le cadre fixé par le donneur d'ordres (réexpédition, avoir, reprise) ;</li>
<li><strong>Répondre</strong> dans le délai prévu, clôturer, puis mettre en place une action corrective.</li>
</ol>
<h3>La relation orale</h3>
<p>Se présenter, garder un ton calme et courtois même face à un interlocuteur mécontent, employer un vocabulaire précis sans jargon interne, reformuler, annoncer clairement la suite (« Je vérifie et je vous rappelle avant 15 h ») et tenir l'engagement pris.</p>
<h3>La relation écrite</h3>
<p>Un courriel professionnel comporte un objet explicite, une formule d'appel, un rappel du contexte, les faits vérifiés, la solution proposée, une formule de politesse et une signature complète. Exemple :</p>
<p><em>Objet : Réclamation commande CS-48217 du 14/01 – produit manquant<br>Madame, suite à votre message de ce matin, nous avons vérifié la préparation de la commande CS-48217. Le contrôle par pesée confirme un écart de 120 g correspondant au flacon de gel douche manquant. Un colis de remplacement est expédié aujourd'hui avec le numéro de suivi indiqué ci-dessous. Nous vous prions de nous excuser pour ce désagrément et restons à votre disposition. Cordialement, Élodie FAURE, chef d'équipe préparation, ALPIDIS LOGISTIQUE.</em></p>
<p>Pour CAPSANTÉ, c'est en général le service client du donneur d'ordres qui répond aux consommateurs, à partir des informations transmises par ALPIDIS : l'apprenti doit savoir à qui il répond et au nom de qui.</p>
`,
      },
      {
        title: "4.4 – Les bases de la préparation de commandes : unités et principes",
        content: `
<h3>Le vocabulaire indispensable</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Terme</th><th>Définition</th><th>Exemple chez ALPIDIS</th></tr>
<tr><td>Commande</td><td>Demande d'un client destinataire, composée d'une ou plusieurs lignes</td><td>La commande d'un magasin BRICO-ALPES</td></tr>
<tr><td>Ligne de commande</td><td>Une référence demandée avec sa quantité ; c'est l'unité de base de la mesure de productivité</td><td>« Pot de peinture blanche 10 L : 12 »</td></tr>
<tr><td>UVC (unité de vente consommateur)</td><td>Plus petite unité vendue au consommateur, identifiée par son GTIN (EAN-13)</td><td>Un flacon de crème CAPSANTÉ</td></tr>
<tr><td>Colis (carton, unité de conditionnement)</td><td>Regroupement standard d'UVC</td><td>Un carton de 24 flacons</td></tr>
<tr><td>Unité de manutention (UM)</td><td>Ensemble manipulé en une seule fois par un engin ou une personne : palette, bac, colis</td><td>Une palette Europe filmée, identifiée par un SSCC</td></tr>
<tr><td>Colis d'expédition</td><td>Contenant préparé pour un destinataire</td><td>Le carton e-commerce envoyé à un particulier</td></tr>
</table>
<p>On distingue la préparation à la palette complète, au colis et à l'unité (picking détail), la plus coûteuse en temps : surtout des colis et palettes pour BRICO-ALPES, surtout des UVC pour CAPSANTÉ.</p>
<h3>Homme vers produit, produit vers homme</h3>
<ul>
<li><strong>Homme vers produit</strong> : le préparateur se déplace jusqu'aux emplacements, à pied, avec un chariot ou avec un transpalette électrique ou un préparateur de commandes au sol (catégorie 1A de la R489). Méthode la plus répandue et peu coûteuse, mais riche en déplacements.</li>
<li><strong>Produit vers homme</strong> (goods-to-person) : les produits viennent au préparateur, qui reste à un poste fixe. Les déplacements disparaissent et l'ergonomie s'améliore, mais l'investissement est élevé.</li>
</ul>
<h3>Les étapes d'une préparation</h3>
<ol>
<li>réception de la mission (liste, terminal, signal lumineux ou vocal) et déplacement jusqu'à l'emplacement ;</li>
<li>identification de l'emplacement (scan ou code de contrôle) ;</li>
<li>prélèvement de la quantité, dans le bon lot selon la règle FIFO ou FEFO, et confirmation par scan ;</li>
<li>dépose dans le contenant, puis dépôt de la commande en zone de contrôle ou d'emballage.</li>
</ol>
<p>En homme vers produit, le déplacement représente souvent la plus grande part du temps : c'est la première cible de l'optimisation.</p>
`,
      },
      {
        title: "4.5 – Les méthodes d'organisation : par commande, par lot, par zone, par vague",
        content: `
<h3>La préparation commande par commande</h3>
<p>Le préparateur prend une commande et parcourt l'entrepôt jusqu'à ce qu'elle soit complète. Méthode simple, sans tri ultérieur et avec peu de risques de mélange, adaptée aux grosses commandes de nombreuses lignes (commandes de magasins BRICO-ALPES). Elle devient inefficace pour les petites commandes : un parcours entier pour un ou deux articles.</p>
<h3>La préparation par lot (batch picking)</h3>
<p>On regroupe plusieurs commandes : le préparateur prélève en une seule tournée la quantité totale de chaque référence pour l'ensemble du lot, puis les articles sont répartis (ventilés) entre les commandes, soit pendant le prélèvement (chariot à plusieurs bacs), soit après, sur un poste de tri. Méthode adaptée aux nombreuses petites commandes e-commerce de CAPSANTÉ : si 30 commandes contiennent la même crème, on passe une seule fois à son emplacement.</p>
<h3>La préparation par zone</h3>
<p>L'entrepôt est divisé en zones ; chaque préparateur reste dans sa zone et prélève la partie de la commande qui s'y trouve. La commande passe de zone en zone (préparation séquentielle) ou les zones travaillent en parallèle puis on regroupe (préparation simultanée). Moins de déplacements, mais il faut équilibrer la charge et organiser la consolidation.</p>
<h3>La préparation par vague</h3>
<p>Les commandes sont lancées par paquets à des heures déterminées, en fonction des départs des transporteurs ou des tournées. Exemple : la vague de 12 h 30 regroupe toutes les commandes CAPSANTÉ reçues avant 12 h 00 pour un départ transporteur à 15 h 30. La vague se combine avec les autres méthodes : à l'intérieur d'une vague, on peut préparer par lot et par zone.</p>
<p>Le choix dépend du profil des commandes (nombre de lignes par commande, nombre d'UVC par ligne), du nombre de références, des horaires de départ et des équipements disponibles.</p>
`,
      },
      {
        title: "4.6 – Les outils de préparation : du papier aux robots",
        content: `
<h3>La liste de préparation papier</h3>
<p>Le bon de préparation imprimé liste les lignes dans l'ordre du parcours, avec adresse, référence, désignation et quantité. Le préparateur coche, puis la saisie est faite après coup. Peu coûteux mais source d'erreurs et sans information en temps réel ; utile en mode dégradé.</p>
<h3>Le terminal radiofréquence (RF)</h3>
<p>Le terminal portable ou embarqué sur l'engin affiche la mission ligne par ligne. Le préparateur scanne l'emplacement puis l'article ; le WMS contrôle en temps réel et refuse une erreur de référence. Le stock est mis à jour immédiatement. C'est l'outil standard chez ALPIDIS pour les préparations BRICO-ALPES et GOURMETS DU RHÔNE, avec saisie du lot pour les produits datés.</p>
<h3>Le pick-to-light</h3>
<p>Un afficheur lumineux est installé sur chaque emplacement. Il s'allume et indique la quantité à prélever ; le préparateur prélève puis appuie sur le bouton pour confirmer. Très rapide et peu d'erreurs sur les zones à forte rotation et petits articles ; coût d'installation par emplacement.</p>
<h3>Le put-to-light</h3>
<p>Le principe est inversé : les afficheurs sont placés sur les contenants des commandes (cases ou bacs d'un mur de tri). Le préparateur scanne un article prélevé en lot ; la lumière désigne la case de la commande où le déposer et la quantité. C'est l'outil naturel de la ventilation dans la préparation par lot (zone e-commerce CAPSANTÉ).</p>
<h3>La préparation vocale (voice picking)</h3>
<p>Casque et micro : le système annonce l'emplacement, le préparateur énonce un code de contrôle puis confirme la quantité oralement. Mains et yeux libres, mais sensible au bruit et moins adapté à la saisie des lots.</p>
<h3>Les solutions produit vers homme</h3>
<p>Navettes et magasins automatiques apportent les bacs au poste de préparation ; les robots mobiles autonomes (AMR) apportent les étagères au poste ou accompagnent le préparateur en transportant les commandes.</p>
<p>Ces technologies illustrent la tendance à la robotisation citée par la fiche du diplôme ; le préparateur reste responsable du contrôle et de la qualité.</p>
`,
      },
      {
        title: "4.7 – Optimiser la préparation : parcours, implantation, productivité, qualité et ergonomie",
        content: `
<h3>Réduire les déplacements</h3>
<ul>
<li><strong>Ordonner le parcours</strong> : le WMS trie les lignes dans l'ordre des adresses pour éviter les retours en arrière. Le parcours en S (ou en serpentin) traverse toutes les allées concernées l'une après l'autre ; le parcours avec retour n'entre dans une allée que jusqu'au dernier emplacement utile puis ressort du même côté.</li>
<li><strong>Implanter selon l'ABC</strong> : les références A sont placées près du départ et de l'arrivée du parcours, à hauteur d'homme. On peut aussi rapprocher les articles souvent commandés ensemble.</li>
<li><strong>Regrouper</strong> : préparation par lot ou par zone pour les petites commandes.</li>
</ul>
<h3>Réapprovisionner les emplacements de picking</h3>
<p>Un emplacement de picking vide provoque une rupture de préparation et une attente. Chaque emplacement a une capacité maximale et un seuil de réapprovisionnement. Exemple : un emplacement CAPSANTÉ de 48 UVC avec un seuil de 12 UVC ; quand le stock y tombe à 12, le WMS crée une mission de réapprovisionnement depuis le stock de réserve en hauteur, réalisée par un cariste au mât rétractable, de préférence avant la vague suivante. Le réapprovisionnement respecte la règle FEFO : le lot le plus court ne doit pas être caché derrière un lot plus long.</p>
<h3>Mesurer la productivité et la qualité</h3>
<ul>
<li><strong>Productivité</strong> = lignes préparées / heures travaillées. Exemple : 840 lignes en 7 h = 120 lignes par heure. On peut aussi la mesurer en colis par heure ou en UVC par heure.</li>
<li><strong>Taux d'erreur de préparation</strong> = lignes en erreur / lignes préparées × 100. Exemple : 12 erreurs sur 8 000 lignes = 0,15 %.</li>
<li><strong>Taux de commandes conformes</strong> = commandes sans erreur / commandes préparées × 100.</li>
</ul>
<h3>Contrôler les commandes</h3>
<ul>
<li>contrôle par scan à chaque ligne (terminal RF) ;</li>
<li>contrôle visuel ou par rescan en sortie de préparation, systématique ou par échantillon ;</li>
<li><strong>contrôle par pesée</strong> : le poids réel du colis est comparé au poids théorique calculé à partir des poids des articles et de l'emballage ; si l'écart dépasse la tolérance fixée, le colis est bloqué pour vérification.</li>
</ul>
<h3>Emballer et caler</h3>
<p>Carton adapté au volume (le vide coûte en transport et en matière), calage, liquides debout ou en sachet, lourds au fond ; pour les palettes : charge stable, filmage serré, pas de débord, étiquette GS1-128. Ajuster les emballages réduit aussi les déchets, dans l'esprit de la loi AGEC.</p>
<h3>Ergonomie</h3>
<p>La préparation est une activité physiquement exigeante : port de charges, flexions, rotations du tronc, gestes répétitifs. Le Code du travail (articles R4541-1 et suivants) encadre la manutention manuelle : un travailleur ne peut porter de façon habituelle des charges de plus de 55 kg que s'il y a été reconnu apte par le médecin du travail, sans jamais dépasser 105 kg ; les femmes ne peuvent porter de charges supérieures à 25 kg. La norme NF X35-109 retient le repère de 25 kg. Bonnes pratiques : produits lourds implantés entre la hauteur des genoux et celle des épaules, aides à la manutention, rotation des postes, échauffement, formation aux gestes et postures.</p>
`,
      },
      {
        title: "4.8 – Logistique industrielle (1) : magasin de pièces, bord de ligne, flux poussés et MRP",
        content: `
<h3>Le contexte MÉCAVALLÉE</h3>
<p>MÉCAVALLÉE, client fictif d'ALPIDIS, fabrique des sous-ensembles mécaniques dans son usine de Bourgoin-Jallieu. ALPIDIS stocke ses pièces (roulements, visserie, carters, joints) dans un <strong>magasin de pièces</strong> dédié et approvisionne les lignes de montage en <strong>flux tendu</strong>. Une rupture d'une seule pièce peut arrêter toute une ligne de production : en logistique industrielle, la ponctualité est vitale.</p>
<h3>Le magasin de pièces</h3>
<p>Il reçoit, contrôle et stocke les pièces : nombreuses petites références, traçabilité des lots, bacs plastiques normalisés réutilisables, quantités calculées d'après les programmes de fabrication.</p>
<h3>L'approvisionnement bord de ligne</h3>
<p>Le bord de ligne est l'espace situé au pied de chaque poste de montage où sont déposées les pièces à monter. Le logisticien y livre la bonne pièce, en bonne quantité, au bon poste et au bon moment, sans que l'opérateur quitte son poste.</p>
<h3>Flux poussés et flux tirés</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Flux poussé</th><th>Flux tiré</th></tr>
<tr><td>Déclencheur</td><td>Les prévisions de ventes et le programme de production</td><td>La consommation réelle de l'aval</td></tr>
<tr><td>Principe</td><td>On produit et on approvisionne à l'avance, puis on « pousse » vers l'aval</td><td>On ne réapprovisionne que ce qui vient d'être consommé</td></tr>
<tr><td>Avantage</td><td>Anticipation, économies d'échelle</td><td>Stocks réduits, réactivité, moins de gaspillage</td></tr>
<tr><td>Risque</td><td>Surstocks si la prévision est fausse</td><td>Rupture si la demande varie brutalement ou si le délai n'est pas tenu</td></tr>
<tr><td>Outil typique</td><td>MRP</td><td>Kanban</td></tr>
</table>
<h3>Le calcul des besoins (MRP)</h3>
<p>Le MRP (material requirements planning, planification des besoins en composants) part du programme de production et de la nomenclature (liste des composants d'un produit et de leurs quantités) pour calculer les besoins en pièces :</p>
<p><strong>Besoin brut</strong> = quantité de produits à fabriquer × quantité de la pièce par produit.<br><strong>Besoin net</strong> = besoin brut − (stock disponible − stock de sécurité) − commandes déjà en cours, s'il est positif.</p>
<p>Exemple : MÉCAVALLÉE prévoit 1 200 sous-ensembles ; chacun nécessite 4 vis. Besoin brut = 1 200 × 4 = 4 800 vis. Stock disponible 1 300 vis, stock de sécurité 500, aucune commande en cours. Besoin net = 4 800 − (1 300 − 500) = 4 000 vis à approvisionner. Si le délai fournisseur est de 2 semaines, la commande doit être lancée 2 semaines avant la date de besoin.</p>
<p>Beaucoup d'usines combinent un MRP en flux poussé pour commander aux fournisseurs et un kanban en flux tiré pour approvisionner les postes.</p>
`,
      },
      {
        title: "4.9 – Logistique industrielle (2) : kanban, juste-à-temps, kitting et milk run",
        content: `
<h3>Le juste-à-temps</h3>
<p>Le juste-à-temps consiste à fournir la bonne pièce, en bonne quantité, au moment exact où elle est nécessaire, ni avant (stock inutile) ni après (arrêt de la ligne). Il fait partie de la démarche lean, qui vise à éliminer les gaspillages : surstocks, attentes, transports et manutentions inutiles, défauts. Le juste-à-temps exige des fournisseurs et des logisticiens très fiables.</p>
<h3>Le kanban</h3>
<p>Le kanban (« étiquette » en japonais) est un système de pilotage en flux tiré par des étiquettes ou cartes attachées aux contenants :</p>
<ol>
<li>chaque bac au bord de ligne porte une carte (référence, quantité par bac, poste, emplacement au magasin) ;</li>
<li>quand un bac est entamé ou vidé, l'opérateur dépose la carte dans la boîte aux lettres kanban ;</li>
<li>le logisticien collecte les cartes : chacune est un ordre de réapprovisionnement ;</li>
<li>au magasin, il prépare un bac plein par carte et le livre au tour suivant.</li>
</ol>
<p>Le nombre de cartes en circulation limite le stock maximal au bord de ligne. Il existe aussi des kanbans électroniques (scan de la carte, déclenchement dans le système) et le principe du double bac : quand le premier bac est vide, l'opérateur utilise le second et le bac vide sert lui-même de signal.</p>
<p>Calcul du nombre de kanbans (formule courante) :</p>
<p><strong>Nombre de kanbans = consommation par unité de temps × délai de réapprovisionnement × (1 + coefficient de sécurité) / quantité par contenant</strong>, arrondi à l'entier supérieur.</p>
<p>Exemple : un poste consomme 30 pièces par heure ; le délai total de la boucle (collecte de la carte, préparation, livraison) est de 4 h ; coefficient de sécurité 25 % ; bacs de 20 pièces. Nombre = 30 × 4 × 1,25 / 20 = 150 / 20 = 7,5, arrondi à 8 kanbans.</p>
<h3>Le kitting</h3>
<p>Le kitting consiste à préparer au magasin, pour chaque produit à fabriquer (ou pour une série), un kit contenant exactement toutes les pièces nécessaires à un poste, puis à livrer ce kit au poste. Il désencombre le bord de ligne et guide l'opérateur (une pièce restante signale un oubli), mais ajoute du travail de préparation au magasin.</p>
<h3>Le milk run</h3>
<p>Le milk run (« tournée du laitier ») est une tournée régulière sur un circuit et un horaire fixes. En interne, un petit train logistique passe toutes les heures le long des lignes : il livre les bacs pleins, reprend les bacs vides et collecte les cartes kanban. En externe, un camion fait chaque jour le tour de plusieurs fournisseurs pour regrouper les enlèvements vers l'usine. Le milk run remplace de nombreux trajets irréguliers par un circuit optimisé, ce qui réduit les kilomètres, mieux remplit les véhicules et améliore le bilan carbone.</p>
`,
      },
      {
        title: "4.10 – Quiz du chapitre",
        content: `
<h3>Questions</h3>
<p><strong>1. Que mesure l'OTIF ?</strong><br>A. Le nombre de palettes chargées par heure<br>B. La part des commandes livrées à la fois à l'heure et complètes<br>C. Le taux d'occupation des emplacements<br>D. Le coût moyen d'une commande</p>
<p><strong>2. Sur 2 000 commandes, 1 940 ont été livrées complètes. Quel est le taux de service en commandes ?</strong><br>A. 94 %<br>B. 96 %<br>C. 97 %<br>D. 99,4 %</p>
<p><strong>3. Lequel de ces systèmes relève du « produit vers homme » ?</strong><br>A. La liste de préparation papier<br>B. Le préparateur au transpalette électrique<br>C. Les navettes qui apportent les bacs à un poste fixe<br>D. Le parcours en S</p>
<p><strong>4. À quoi sert le put-to-light ?</strong><br>A. À indiquer l'emplacement de stockage d'une palette reçue<br>B. À désigner la case de la commande dans laquelle déposer l'article prélevé<br>C. À éclairer les allées la nuit<br>D. À contrôler le poids des colis</p>
<p><strong>5. La préparation par lot (batch picking) consiste à :</strong><br>A. Préparer une seule commande à la fois<br>B. Prélever en une tournée les articles de plusieurs commandes, puis les ventiler<br>C. Affecter chaque préparateur à une zone<br>D. Préparer uniquement des palettes complètes</p>
<p><strong>6. Un préparateur a préparé 900 lignes en 7 h 30. Quelle est sa productivité ?</strong><br>A. 100 lignes par heure<br>B. 112,5 lignes par heure<br>C. 120 lignes par heure<br>D. 128,6 lignes par heure</p>
<p><strong>7. Consommation 40 pièces par heure, délai de la boucle 3 h, sécurité 20 %, bacs de 24 pièces. Combien de kanbans ?</strong><br>A. 5<br>B. 6<br>C. 7<br>D. 8</p>
<p><strong>8. En flux tiré, le réapprovisionnement est déclenché par :</strong><br>A. Les prévisions de ventes<br>B. La consommation réelle de l'aval<br>C. La disponibilité des camions<br>D. L'inventaire annuel</p>
<p><strong>9. Le kitting consiste à :</strong><br>A. Livrer au poste l'ensemble exact des pièces nécessaires à un produit<br>B. Emballer les colis e-commerce<br>C. Contrôler les commandes par pesée<br>D. Ranger les palettes en adressage dynamique</p>
<p><strong>10. Le milk run est :</strong><br>A. Un contrôle qualité des produits laitiers<br>B. Une tournée régulière sur un circuit et un horaire fixes<br>C. Une méthode de valorisation des stocks<br>D. Une livraison express à la demande</p>
<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>On time in full : une commande n'est comptée que si elle est à la fois dans le délai et complète.</td></tr>
<tr><td>2</td><td>C</td><td>1 940 / 2 000 × 100 = 97 %.</td></tr>
<tr><td>3</td><td>C</td><td>Les produits viennent au préparateur, qui reste à son poste ; les autres réponses relèvent de l'homme vers produit ou de l'organisation du parcours.</td></tr>
<tr><td>4</td><td>B</td><td>Les afficheurs sont sur les contenants de commandes ; c'est l'outil de ventilation après un prélèvement par lot.</td></tr>
<tr><td>5</td><td>B</td><td>Le regroupement réduit les déplacements, au prix d'une étape de tri (ventilation).</td></tr>
<tr><td>6</td><td>C</td><td>900 / 7,5 = 120 lignes par heure.</td></tr>
<tr><td>7</td><td>B</td><td>40 × 3 × 1,20 / 24 = 144 / 24 = 6 kanbans exactement.</td></tr>
<tr><td>8</td><td>B</td><td>Le flux tiré ne remplace que ce qui a été consommé ; le flux poussé repose sur les prévisions.</td></tr>
<tr><td>9</td><td>A</td><td>Le kit regroupe toutes les pièces d'un produit ou d'une opération ; il désencombre le bord de ligne.</td></tr>
<tr><td>10</td><td>B</td><td>Le circuit et l'horaire sont fixes, en interne (petit train) ou en externe (tournée de collecte fournisseurs).</td></tr>
</table>
`,
      },
      {
        title: "4.11 – Cas pratique corrigé : vague e-commerce CAPSANTÉ et kanban MÉCAVALLÉE",
        content: `
<h3>Énoncé</h3>
<p>Vous êtes Inès BENALI, apprentie chez ALPIDIS LOGISTIQUE (entreprise fictive), en appui d'Élodie FAURE, chef d'équipe préparation.</p>
<p><strong>Partie 1 – Vague CAPSANTÉ.</strong> La vague de l'après-midi doit être terminée, contrôlée et emballée pour le départ du transporteur à 15 h 30. La préparation dispose du créneau 12 h 30 – 15 h 00 (2,5 h). Données :</p>
<ul>
<li>1 200 commandes, 2,5 lignes en moyenne par commande ;</li>
<li>productivité constatée en préparation commande par commande au terminal RF : 75 lignes par heure et par préparateur ;</li>
<li>productivité constatée en préparation par lot avec ventilation en put-to-light : 120 lignes par heure et par préparateur ;</li>
<li>emballage : 60 colis par heure et par poste, 1 colis par commande ;</li>
<li>la semaine précédente : 18 lignes en erreur sur 3 000 lignes ; objectif contractuel : taux d'erreur maximal de 0,2 % ;</li>
<li>contrôle par pesée : un colis dont le poids théorique est 1,250 kg pèse 1,180 kg ; tolérance de ± 40 g ;</li>
<li>sur les 1 200 commandes de la semaine précédente traitées dans les mêmes conditions, 1 176 ont été livrées complètes, 1 182 à l'heure, et 1 164 à la fois complètes et à l'heure.</li>
</ul>
<p><strong>Partie 2 – Kanban MÉCAVALLÉE.</strong> La ligne de montage n° 2 de l'usine fonctionne en deux équipes, soit 16 h par jour, et consomme 480 carters par jour. Le délai total de la boucle kanban (collecte, préparation au magasin, transport, livraison au poste) est de 4 h. Coefficient de sécurité : 25 %. Les carters sont livrés en bacs de 20. L'usine souhaite passer à des bacs de 15 pour des raisons ergonomiques. Le programme de la semaine prévoit 2 400 sous-ensembles, chacun nécessitant 1 carter ; stock de carters disponible au magasin : 700 ; stock de sécurité : 300 ; aucune commande en cours.</p>
<h3>Travail à faire</h3>
<ol>
<li>Calculer le nombre de lignes de la vague.</li>
<li>Calculer le nombre de préparateurs nécessaires avec chacune des deux méthodes et conclure.</li>
<li>Calculer le nombre de postes d'emballage nécessaires.</li>
<li>Calculer le taux d'erreur de la semaine précédente et le nombre maximal d'erreurs acceptable sur la vague ; proposer trois actions.</li>
<li>Analyser le résultat de la pesée.</li>
<li>Calculer le taux de service en commandes, le taux de livraison à l'heure et l'OTIF de la semaine précédente.</li>
<li>Calculer le nombre de kanbans avec des bacs de 20, puis de 15.</li>
<li>Calculer le besoin net de carters de la semaine.</li>
<li>Proposer une organisation de l'approvisionnement bord de ligne.</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. Lignes.</strong> 1 200 × 2,5 = 3 000 lignes.</p>
<p><strong>2. Préparateurs.</strong> Commande par commande : 3 000 / 75 = 40 heures de travail ; sur 2,5 h, il faut 40 / 2,5 = 16 préparateurs. Par lot avec put-to-light : 3 000 / 120 = 25 heures ; 25 / 2,5 = 10 préparateurs. La préparation par lot économise 15 heures de travail sur la vague (soit 6 préparateurs) : elle est adaptée aux petites commandes e-commerce de CAPSANTÉ, dont beaucoup contiennent les mêmes références. La règle FEFO s'applique à la ventilation, les produits étant datés.</p>
<p><strong>3. Emballage.</strong> 1 200 colis / 60 = 20 heures de poste ; sur 2,5 h : 20 / 2,5 = 8 postes d'emballage. L'emballage démarre dès les premiers lots ventilés ; il reste 30 minutes pour l'étiquetage, le tri et le chargement avant 15 h 30.</p>
<p><strong>4. Erreurs.</strong> Taux d'erreur précédent : 18 / 3 000 × 100 = 0,6 %, soit trois fois l'objectif. Nombre maximal d'erreurs sur 3 000 lignes : 3 000 × 0,2 % = 6 erreurs. Actions : scan obligatoire à chaque prélèvement et à la ventilation ; pesée systématique des colis ; analyse Pareto des 18 erreurs puis séparation des références qui se ressemblent ; réapprovisionnement des emplacements de picking avant la vague.</p>
<p><strong>5. Pesée.</strong> Écart = 1,180 − 1,250 = −0,070 kg, soit −70 g, au-delà de la tolérance de 40 g. Le colis est bloqué et contrôlé : il manque probablement un article (on rapproche les 70 g du poids unitaire des articles de la commande). Après correction, le colis est repesé avant expédition.</p>
<p><strong>6. Indicateurs.</strong> Taux de service en commandes = 1 176 / 1 200 = 98 %. Taux de livraison à l'heure = 1 182 / 1 200 = 98,5 %. OTIF = 1 164 / 1 200 = 97 %. L'OTIF est le plus faible, car il cumule les deux exigences.</p>
<p><strong>7. Kanbans.</strong> Consommation horaire = 480 / 16 = 30 carters par heure. Bacs de 20 : 30 × 4 × 1,25 / 20 = 150 / 20 = 7,5, arrondi à 8 kanbans (soit au maximum 160 carters dans la boucle). Bacs de 15 : 150 / 15 = 10 kanbans (soit 150 carters). Les bacs de 15 multiplient les manipulations mais allègent chaque bac ; le stock maximal dans la boucle baisse légèrement grâce à l'arrondi.</p>
<p><strong>8. Besoin net.</strong> Besoin brut = 2 400 × 1 = 2 400 carters. Besoin net = 2 400 − (700 − 300) − 0 = 2 000 carters à commander au fournisseur, en tenant compte de son délai.</p>
<p><strong>9. Organisation proposée.</strong> Milk run interne toutes les heures sur la ligne 2 : le petit train livre les bacs pleins correspondant aux cartes collectées au tour précédent, reprend les bacs vides et relève la boîte aux lettres kanban ; le magasin prépare les bacs dans l'heure suivant la collecte. Rayonnage dynamique au bord de ligne pour consommer le bac le plus ancien en premier, scan des bacs pour la traçabilité des lots, suivi du nombre d'arrêts de ligne pour manque de pièces (objectif : zéro).</p>
`,
      },
    ],
  },
];
