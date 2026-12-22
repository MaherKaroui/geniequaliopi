import type { CourseChapter } from "../courseContent";

export const MDL40687_PARTIE3: CourseChapter[] = [
  {
    title: "Chapitre 5 – BC02 (2/2) : tournée de livraison, retours des supports et expédition par un prestataire",
    description: "Fin du bloc BC02 « Mise en œuvre coordonnée des activités logistiques pour la satisfaction du client » : organiser une tournée de livraison (créneaux, ordre et plan de chargement, charge utile, PTAC, taux de remplissage, temps de conduite, coût, preuve de livraison), traiter les retours des supports de charge et des contenants (palettes, bacs, rolls, logistique inverse) et confier l'expédition à un prestataire (comparaison de tarifs, contrat type, CMR, Incoterms 2020, réserves, indicateurs). Exemples tirés d'ALPIDIS LOGISTIQUE, entreprise fictive.",
    sections: [
      {
        title: "5.1 – Transport en compte propre ou pour compte d'autrui : les grandes solutions",
        content: `
<h3>Le transport, dernier maillon visible par le client</h3>
<p>Une préparation parfaite ne suffit pas : si la marchandise arrive en retard, abîmée ou chez le mauvais destinataire, le client retiendra un échec. <strong>ALPIDIS LOGISTIQUE (entreprise fictive)</strong>, prestataire multi-clients de Saint-Quentin-Fallavier (Isère), livre elle-même certains clients avec ses <strong>2 porteurs de 19 t</strong> et ses <strong>3 utilitaires de 3,5 t</strong>, et remet le reste des expéditions à des transporteurs.</p>
<h3>Compte propre et compte d'autrui</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Transport en compte propre</th><th>Transport pour compte d'autrui (transport public)</th></tr>
<tr><td>Définition</td><td>L'entreprise transporte avec ses propres véhicules et ses propres conducteurs des marchandises qui lui appartiennent ou qu'elle traite dans le cadre de son activité principale (le transport est accessoire)</td><td>Une entreprise de transport, inscrite au registre des transporteurs, transporte contre rémunération des marchandises qui ne lui appartiennent pas</td></tr>
<tr><td>Avantages</td><td>Maîtrise des horaires, image (véhicule et conducteur connus du client), souplesse, retour immédiat des supports</td><td>Pas d'investissement en véhicules, couverture nationale et internationale, coût variable, mutualisation</td></tr>
<tr><td>Inconvénients</td><td>Coûts fixes élevés (véhicules, assurances, conducteurs), risque de rouler à vide au retour, gestion réglementaire (temps de conduite, entretien)</td><td>Moins de maîtrise, dépendance au prestataire, litiges possibles, délais imposés par le réseau</td></tr>
</table>
<h3>Les familles de prestations de transport</h3>
<ul>
<li><strong>La messagerie</strong> : transport de colis et de petits envois (quelques kilos à quelques centaines de kilos, quelques palettes) groupés avec d'autres envois. Le messager ramasse, trie sur ses quais (hubs et agences), puis livre. Délai courant J+1 à J+3 en France.</li>
<li><strong>La messagerie express et le colis</strong> : délais garantis plus courts (avant une heure donnée), suivi très fin, prix plus élevé ; le colis (petits paquets souvent livrés aux particuliers ou en points relais) relève de réseaux spécialisés.</li>
<li><strong>Le lot complet</strong> : un camion entier est affecté à un seul chargeur, du point de chargement au point de livraison, sans rupture de charge. Rentable dès que le volume remplit le véhicule.</li>
<li><strong>L'affrètement</strong> : un commissionnaire de transport ou un affréteur organise le transport en confiant le lot à un transporteur qu'il choisit ; utile en cas de pic d'activité ou pour des destinations inhabituelles.</li>
</ul>
<h4>À retenir</h4>
<p>Le compte propre convient aux flux réguliers, proches et exigeants (créneaux, échange de palettes) ; le compte d'autrui convient aux flux dispersés, lointains ou irréguliers. Le choix du mode dépend du poids, du volume, de la distance, du délai, de la valeur et de la nature (dangereuse, fragile, température) de la marchandise.</p>
`,
      },
      {
        title: "5.2 – Préparer une tournée : contraintes clients, créneaux et ordre de livraison",
        content: `
<h3>Qu'est-ce qu'une tournée ?</h3>
<p>Une tournée de livraison part d'un dépôt, dessert plusieurs clients dans un ordre défini et revient au dépôt. Objectif : livrer <strong>à l'heure</strong>, <strong>sans erreur</strong> et <strong>au moindre coût</strong>, en respectant la réglementation et la sécurité.</p>
<h3>Recenser les contraintes</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type de contrainte</th><th>Exemples</th><th>Où trouver l'information</th></tr>
<tr><td>Contraintes clients</td><td>Créneau horaire de réception, jours de fermeture, prise de rendez-vous obligatoire, quai ou porte de livraison, hayon élévateur nécessaire, interdiction de livrer pendant l'ouverture au public</td><td>Fiche client dans le WMS LogiFlex, cahier des charges, protocole de sécurité du site</td></tr>
<tr><td>Contraintes de la marchandise</td><td>Poids, nombre de palettes, gerbabilité (palettes empilables ou non), fragilité, produits dangereux, température</td><td>Bons de préparation, fiches articles, étiquettes</td></tr>
<tr><td>Contraintes du véhicule</td><td>Charge utile, nombre de places palettes, volume de la caisse, hayon, accès limités (hauteur, tonnage)</td><td>Carte grise (certificat d'immatriculation), fiche technique</td></tr>
<tr><td>Contraintes du conducteur</td><td>Permis adapté, temps de conduite et de repos, amplitude de la journée, heure de prise de poste</td><td>Planning, chronotachygraphe, règlement (CE) n° 561/2006</td></tr>
<tr><td>Contraintes de l'itinéraire</td><td>Distances, trafic aux heures de pointe, travaux, restrictions de circulation des poids lourds, zones à faibles émissions</td><td>Logiciel de calcul d'itinéraire, informations routières, arrêtés municipaux</td></tr>
</table>
<h3>Fixer l'ordre de livraison</h3>
<p>L'ordre de passage se construit d'abord avec les <strong>créneaux horaires</strong> : un client qui ne reçoit que de 6 h 30 à 8 h passe en premier, même s'il n'est pas le plus proche. À créneaux compatibles, on cherche ensuite à <strong>réduire la distance totale</strong> en évitant les allers-retours (méthode du « plus proche voisin » : depuis chaque point, aller au point suivant le plus proche parmi ceux qui restent).</p>
<h3>Ordre de chargement : l'inverse de l'ordre de livraison</h3>
<p>Dans une caisse chargée par l'arrière, la première marchandise chargée se retrouve au fond, contre la cabine : elle sera la dernière accessible. On charge donc <strong>dans l'ordre inverse des livraisons</strong> : le dernier client livré est chargé en premier, le premier client livré est chargé en dernier, près des portes. Cette règle (souvent résumée par « dernier livré, premier chargé ») évite de décharger puis recharger des palettes chez un client, ce qui fait perdre du temps et expose aux erreurs et aux accidents.</p>
`,
      },
      {
        title: "5.3 – Le véhicule : PTAC, charge utile, volumes, plan de chargement et taux de remplissage",
        content: `
<h3>Les masses du véhicule</h3>
<ul>
<li><strong>PTAC (poids total autorisé en charge)</strong> : masse maximale que le véhicule chargé peut atteindre, inscrite sur le certificat d'immatriculation.</li>
<li><strong>PTRA (poids total roulant autorisé)</strong> : masse maximale de l'ensemble véhicule tracteur + remorque ou semi-remorque.</li>
<li><strong>Poids à vide (PV)</strong> : masse du véhicule en ordre de marche sans chargement.</li>
<li><strong>Charge utile (CU)</strong> = PTAC − poids à vide. C'est la masse de marchandises (supports compris) que l'on peut charger.</li>
</ul>
<p><strong>Exemple</strong> : un porteur d'ALPIDIS a un PTAC de 19 000 kg et un poids à vide de 10 000 kg ; sa charge utile est de 19 000 − 10 000 = <strong>9 000 kg</strong>. Les palettes elles-mêmes pèsent : une palette Europe en bois vide pèse une vingtaine de kilos, à intégrer dans le poids chargé. Dépasser la charge utile est une infraction (surcharge), dégrade le freinage et la stabilité et use prématurément le véhicule. Il faut aussi respecter la répartition des charges sur les essieux : on évite de concentrer les palettes lourdes à l'extrémité de la caisse.</p>
<h3>Les volumes et les places palettes</h3>
<p>La capacité s'exprime en volume (m³) et en <strong>places palettes au sol</strong>. Une caisse de 7,20 m × 2,45 m intérieur accueille, en palettes Europe 1 200 × 800 mm (1,20 m dans la profondeur, 3 palettes de 0,80 m de front = 2,40 m) : 7,20 / 1,20 = 6 rangées × 3 = <strong>18 places palettes</strong>. En palettes 1 200 × 1 000 mm, on n'en place que 2 de front : on raisonne toujours avec le format réel des supports.</p>
<h3>Le plan de chargement</h3>
<p>Le plan de chargement est un schéma qui indique, rangée par rangée, l'emplacement de chaque palette dans la caisse avec le client destinataire. Il respecte :</p>
<ol>
<li>l'ordre inverse de la livraison (dernier client au fond) ;</li>
<li>la répartition des masses (palettes lourdes plutôt au centre et en bas, jamais une lourde sur une légère) ;</li>
<li>la stabilité et l'<strong>arrimage</strong> (sangles, barres de calage, coussins de calage) pour empêcher tout glissement au freinage ou en virage ; l'arrimage est une obligation de sécurité routière ;</li>
</ol>
<h3>Le taux de remplissage</h3>
<p>Le taux de remplissage mesure l'utilisation de la capacité du véhicule. On peut le calculer :</p>
<ul>
<li>en places palettes : nombre de palettes chargées / nombre de places × 100 ;</li>
<li>en masse : poids chargé / charge utile × 100 ;</li>
<li>en volume : volume chargé / volume utile × 100.</li>
</ul>
<p><strong>Exemple</strong> : 15 palettes chargées pour 18 places = 83,3 % ; 6 300 kg pour 9 000 kg de charge utile = 70 %. Le véhicule est « plein en places » avant d'être « plein en poids » : c'est fréquent pour des produits légers et volumineux (bricolage, emballages). Un taux de remplissage élevé réduit le coût et les émissions par palette transportée : c'est un indicateur clé du transport.</p>
`,
      },
      {
        title: "5.4 – Distances, temps de parcours, temps de conduite et coût de la tournée",
        content: `
<h3>Calculer les temps</h3>
<p>Le temps de parcours se calcule avec la relation <strong>temps = distance / vitesse moyenne</strong>. On utilise une vitesse moyenne réaliste (et non la vitesse maximale autorisée), qui tient compte des agglomérations et du trafic.</p>
<ul>
<li>À 60 km/h de moyenne, 1 km correspond à 1 minute : 42 km = 42 min.</li>
<li>Attention à la conversion des heures décimales : 2,75 h = 2 h + 0,75 × 60 min = 2 h 45, et non 2 h 75.</li>
</ul>
<p>Au temps de conduite s'ajoutent les <strong>temps d'arrêt</strong> chez chaque client : manœuvre et mise à quai, déchargement (souvent un temps fixe par arrêt plus un temps par palette), contrôle et signature, échange des palettes vides. On ajoute enfin le temps de chargement au départ et les opérations de fin de tournée (retour des supports, documents). L'<strong>amplitude</strong> est la durée totale entre la prise et la fin de service.</p>
<h3>Le temps de conduite des conducteurs de poids lourds</h3>
<p>Pour les véhicules de plus de 3,5 t, le <strong>règlement (CE) n° 561/2006</strong> encadre les temps de conduite et de repos ; ils sont enregistrés par le <strong>chronotachygraphe</strong> (carte conducteur).</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Règle</th><th>Limite</th></tr>
<tr><td>Conduite journalière</td><td>9 h, portée à 10 h deux fois par semaine au maximum</td></tr>
<tr><td>Conduite hebdomadaire</td><td>56 h au maximum</td></tr>
<tr><td>Conduite sur deux semaines consécutives</td><td>90 h au maximum</td></tr>
<tr><td>Pause</td><td>45 min après 4 h 30 de conduite (cumulée) ; elle peut être fractionnée en 15 min puis 30 min</td></tr>
<tr><td>Repos journalier</td><td>11 h en règle générale (réductions possibles dans les conditions prévues par le règlement)</td></tr>
</table>
<h3>Le coût d'une tournée</h3>
<p>Le coût complet d'une tournée en compte propre se décompose en :</p>
<ul>
<li><strong>coûts fixes</strong> du véhicule, rapportés à la journée : amortissement ou location, assurance, taxes, frais de structure ;</li>
<li><strong>coûts kilométriques</strong> : carburant ou énergie, pneumatiques, entretien et réparations, péages ;</li>
<li><strong>coût du conducteur</strong> : salaire chargé (charges sociales comprises) multiplié par le temps de service, frais de déplacement éventuels.</li>
</ul>
<p><strong>Exemple</strong> : une tournée de 120 km dure 4 h. Coût fixe affecté : 160 € ; coût kilométrique : 0,85 €/km × 120 = 102 € ; conducteur : 32 €/h × 4 = 128 €. Coût total = 160 + 102 + 128 = <strong>390 €</strong>. Si elle livre 15 palettes, le coût par palette est de 390 / 15 = <strong>26 €</strong>. Ce coût unitaire se compare au prix d'un transporteur pour décider entre compte propre et compte d'autrui.</p>
`,
      },
      {
        title: "5.5 – Documents de livraison et preuve de livraison électronique",
        content: `
<h3>Les documents qui accompagnent la livraison</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Document</th><th>Rôle</th></tr>
<tr><td>Bon de livraison (BL)</td><td>Liste des articles et quantités livrés ; le client le signe pour attester la réception. Il sert de base à la facturation et au traitement des litiges.</td></tr>
<tr><td>Lettre de voiture (document de transport)</td><td>Contrat de transport : obligatoire en transport pour compte d'autrui ; en compte propre, le véhicule doit avoir à bord un document justifiant la nature et l'origine de la marchandise (le BL en tient souvent lieu).</td></tr>
<tr><td>Bon d'échange de palettes</td><td>Trace des supports livrés, rendus ou non rendus (voir 5.7).</td></tr>
</table>
<h3>La livraison chez le client</h3>
<ol>
<li>Respecter le créneau et les consignes d'accès ; appliquer le protocole de sécurité du site pour les opérations de chargement et de déchargement (Code du travail, art. R4515-4 à R4515-11).</li>
<li>Décharger uniquement les palettes du client, en vérifiant les étiquettes.</li>
<li>Faire contrôler par le client le nombre de colis ou de palettes et l'état apparent.</li>
<li>Faire porter les éventuelles <strong>réserves</strong> précises sur le BL ou le document de transport (« 1 palette filmage déchiré, 3 cartons écrasés »), avec date, nom et signature. Une mention vague comme « sous réserve de déballage » n'a pas de valeur.</li>
<li>Échanger les supports vides et faire signer le bon d'échange.</li>
</ol>
<h3>La preuve de livraison électronique</h3>
<p>La <strong>preuve de livraison électronique</strong> (souvent appelée ePOD, de l'anglais electronic proof of delivery) remplace le bon papier signé. Le conducteur utilise un terminal ou un smartphone qui enregistre :</p>
<ul>
<li>la signature et le nom du réceptionnaire, la date et l'heure (horodatage), la position GPS ;</li>
<li>le scan des étiquettes des colis ou palettes livrés, des photos et les réserves saisies.</li>
</ul>
<p>Avantages : information en temps réel du donneur d'ordre et du client, facturation plus rapide, preuves solides en cas de litige. Les données personnelles (nom, signature) sont traitées conformément au RGPD.</p>
`,
      },
      {
        title: "5.6 – Livraisons urbaines et décarbonation du transport",
        content: `
<h3>Les difficultés de la livraison en ville</h3>
<p>Le « dernier kilomètre » est la partie la plus coûteuse de la livraison : circulation dense, stationnement difficile, horaires de livraison réglementés par les communes, multiplication des petites livraisons du commerce en ligne, nuisances (bruit, pollution).</p>
<h3>Les zones à faibles émissions (ZFE)</h3>
<p>Les zones à faibles émissions mobilité sont des périmètres définis par certaines agglomérations dans lesquels la circulation des véhicules les plus polluants est restreinte, en s'appuyant sur la classification des vignettes Crit'Air. Le cadre national de ces zones a fait l'objet de débats et d'évolutions législatives : les règles (périmètres, calendriers, dérogations) doivent être <strong>vérifiées auprès de chaque agglomération au moment de la livraison</strong>. Pour un logisticien, la conséquence est concrète : le véhicule affecté à une tournée urbaine doit être autorisé à y circuler.</p>
<h3>Les leviers de décarbonation</h3>
<ul>
<li><strong>Optimiser les tournées</strong> : moins de kilomètres, moins de retours à vide, meilleur taux de remplissage.</li>
<li><strong>Mutualiser</strong> : regrouper dans un même véhicule les marchandises de plusieurs clients ou de plusieurs chargeurs vers une même zone ; utiliser des centres de distribution urbains d'où partent des véhicules adaptés à la ville.</li>
<li><strong>Changer d'énergie</strong> : véhicules électriques, au gaz (bio-GNV) ou aux biocarburants, selon les usages et les infrastructures de recharge.</li>
<li><strong>Cyclo-logistique</strong> : livraison par vélos-cargos ou triporteurs à assistance électrique pour les colis en centre-ville, depuis un petit entrepôt urbain.</li>
<li><strong>Report modal</strong> : rail, fluvial ou transport combiné sur les longues distances.</li>
</ul>
<p>Des démarches volontaires accompagnent les transporteurs et chargeurs dans la réduction de leurs émissions, comme le programme EVE porté notamment par l'ADEME (Objectif CO2 pour les transporteurs). Ces sujets sont repris dans la compétence RSE du bloc BC03.</p>
`,
      },
      {
        title: "5.7 – Les retours des supports de charge et des contenants",
        content: `
<h3>Des supports qui ont une valeur</h3>
<p>Les marchandises voyagent sur des <strong>supports de charge</strong> et dans des <strong>contenants</strong> réutilisables qui ont une valeur : ne pas les récupérer, c'est devoir en racheter.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Support ou contenant</th><th>Caractéristiques</th><th>Usage typique chez ALPIDIS</th></tr>
<tr><td>Palette Europe EPAL</td><td>1 200 × 800 mm, bois, marquages normalisés sur les dés (logo EPAL ou EUR, informations de fabrication et de traitement) ; échangeable lorsqu'elle est conforme et en bon état</td><td>Flux BRICO-ALPES et GOURMETS DU RHÔNE</td></tr>
<tr><td>Palette 1 200 × 1 000 mm</td><td>Format dit « industriel », plus large, utilisé notamment dans la chimie, les boissons ou l'industrie</td><td>Certaines pièces MÉCAVALLÉE</td></tr>
<tr><td>Bacs plastiques navettes</td><td>Bacs normalisés empilables ou emboîtables, souvent identifiés par un code-barres</td><td>Approvisionnement bord de ligne de MÉCAVALLÉE (bacs kanban)</td></tr>
<tr><td>Rolls (conteneurs roulants)</td><td>Cages à roulettes utilisées pour livrer les magasins et faciliter la mise en rayon</td><td>Livraison de petits articles à certains magasins</td></tr>
</table>
<h3>L'échange de palettes</h3>
<p>Le principe le plus répandu est l'<strong>échange « palette pour palette »</strong> : à la livraison, le destinataire rend autant de palettes vides de même type et de qualité équivalente que de palettes pleines reçues. Si l'échange n'est pas possible (pas de palettes disponibles, palettes non conformes), on établit un <strong>bon d'échange</strong> (ou bon de palettes) qui indique le nombre et le type de palettes dues, signé par les deux parties. Ce bon est une créance : il permet de récupérer les palettes plus tard ou d'en facturer la valeur selon les accords.</p>
<h3>Gérer le parc de supports</h3>
<ul>
<li>Tenir un <strong>compte de supports</strong> par client, par transporteur et par magasin (entrées, sorties, soldes), dans le WMS ou un tableur.</li>
<li>Réaliser un <strong>inventaire</strong> périodique des supports vides sur le site.</li>
<li>Trier les palettes vides (réemployables, à réparer, à recycler) et les stocker en piles stables, loin des issues de secours.</li>
</ul>
<p><strong>Exemple de suivi</strong> : au 1er du mois, le compte BRICO-ALPES de la plateforme affiche un solde de 120 palettes Europe dues par les magasins. Durant le mois, ALPIDIS livre 640 palettes pleines et récupère 610 palettes vides. Le nouveau solde dû est de 120 + 640 − 610 = <strong>150 palettes</strong>. La tendance est défavorable : il faut relancer les magasins et vérifier les bons d'échange.</p>
`,
      },
      {
        title: "5.8 – La logistique inverse : contrôle et tri des retours, retours e-commerce",
        content: `
<h3>Définition</h3>
<p>La <strong>logistique inverse</strong> (reverse logistics) organise les flux qui remontent du client vers l'entrepôt ou le fabricant : supports vides, produits refusés, retours commerciaux, produits défectueux ou rappelés, invendus, emballages à valoriser. La loi AGEC du 10 février 2020 (anti-gaspillage et économie circulaire) pousse au réemploi, à la réparation, au don et au recyclage plutôt qu'à la destruction.</p>
<h3>Le processus de traitement d'un retour</h3>
<ol>
<li><strong>Autorisation et annonce du retour</strong> : le donneur d'ordre ou le service client attribue un numéro de retour ; l'entrepôt sait ce qu'il va recevoir.</li>
<li><strong>Réception</strong> : contrôle quantitatif (nombre de colis) et qualitatif (état), identification par le numéro de retour et le code-barres des produits ; réserves au transporteur si nécessaire.</li>
<li><strong>Contrôle</strong> : produit complet, emballage d'origine, absence d'usage, date de péremption ou DDM, numéro de lot.</li>
<li><strong>Tri et décision</strong> (selon les règles du client) : remise en stock vendable, reconditionnement (nouvel emballage, nouvel étiquetage), stock de second choix ou déstockage, retour au fournisseur, don, recyclage, destruction tracée.</li>
<li><strong>Enregistrement</strong> dans le WMS : mouvement de stock, motif du retour, statut (disponible, bloqué, à détruire), information du donneur d'ordre pour le remboursement ou l'avoir.</li>
</ol>
<h3>Les retours e-commerce</h3>
<p>Chez CAPSANTÉ (parapharmacie en ligne), les consommateurs disposent en général d'un droit de rétractation, avec des exceptions prévues par le Code de la consommation (par exemple certains produits descellés pour des raisons d'hygiène). Les retours arrivent en petits colis aux motifs variés ; au poste de traitement des retours, l'opérateur :</p>
<ul>
<li>scanne l'étiquette retour pour afficher la commande d'origine, vérifie chaque article (scellé intact, date, lot), le classe selon la décision (remise en stock, destruction, contrôle par le client) et valide dans le WMS, ce qui informe le site marchand.</li>
</ul>
<p>Indicateurs utiles : taux de retour (retours / commandes expédiées), délai de traitement des retours, taux de remise en stock, part des retours dus à une erreur de l'entrepôt.</p>
<h4>Exemple de calcul</h4>
<p>En novembre, CAPSANTÉ expédie 8 400 commandes et reçoit 252 retours, dont 21 liés à une erreur de préparation. Taux de retour = 252 / 8 400 × 100 = <strong>3 %</strong>. Part des retours imputables à l'entrepôt = 21 / 252 × 100 = <strong>8,3 %</strong>. Élodie FAURE, chef d'équipe préparation, analysera ces 21 erreurs.</p>
`,
      },
      {
        title: "5.9 – Confier l'expédition à un prestataire : choisir la solution et comparer les offres",
        content: `
<h3>Consulter les transporteurs</h3>
<p>Pour un flux régulier, l'entreprise lance une <strong>consultation</strong> décrivant son besoin (volumes par destination, poids, fréquence, délais, contraintes, exigences de suivi), puis compare les réponses sur une <strong>grille de critères pondérés</strong> : prix, délai, fiabilité, couverture, suivi en ligne, gestion des litiges, engagement environnemental. Le type de prestation se choisit selon le poids, le volume, la destination et le délai (voir 5.1).</p>
<h3>Comprendre les tarifs</h3>
<ul>
<li><strong>Messagerie</strong> : tarif par tranche de poids et par zone (département de destination), avec un minimum de perception. On facture le <strong>poids taxable</strong>, c'est-à-dire le plus élevé entre le poids réel et le poids volumétrique, calculé avec le rapport poids/volume propre à la grille du transporteur (par exemple 1 m³ = 250 kg). Ainsi, un envoi léger mais encombrant paie son volume.</li>
<li><strong>Lot</strong> : prix au voyage ou au kilomètre.</li>
<li><strong>Suppléments</strong> : indexation sur le prix du gazole (surcharge carburant), prise de rendez-vous, hayon, livraison en étage, marchandises dangereuses, contre-remboursement, déclaration de valeur, attente.</li>
</ul>
<p><strong>Exemple</strong> : envoi de 150 kg réels et 0,8 m³. Avec 1 m³ = 250 kg, poids volumétrique = 0,8 × 250 = 200 kg. Poids taxable = 200 kg (le plus élevé). À 0,60 €/kg, prix = 120 €, plus 10 % de surcharge carburant = 12 €, soit <strong>132 € HT</strong>.</p>
<h3>Préparer l'expédition</h3>
<ul>
<li><strong>Emballage</strong> adapté au mode : colis résistants, calage, palettes filmées et cerclées, coins de protection.</li>
<li><strong>Étiquetage</strong> : chaque colis ou palette porte une étiquette transporteur (adresse, numéro de suivi, code-barres) et, chez ALPIDIS, une étiquette logistique GS1-128 avec SSCC (voir chapitre 6) ; mentions de manutention si nécessaire (fragile, haut, ne pas gerber) ; étiquettes de danger pour les marchandises dangereuses.</li>
<li><strong>Remise au transporteur</strong> : comptage contradictoire des colis, signature du récépissé ou de la lettre de voiture par le conducteur ; c'est le transfert de la garde de la marchandise.</li>
</ul>
`,
      },
      {
        title: "5.10 – Contrat de transport, Incoterms 2020, réserves, suivi et qualité du transporteur",
        content: `
<h3>Le contrat de transport et les contrats types</h3>
<p>Le contrat de transport lie l'<strong>expéditeur</strong> (chargeur ou donneur d'ordre), le <strong>transporteur</strong> et le <strong>destinataire</strong>. Le transporteur a une obligation de résultat : livrer la marchandise intacte, dans le délai convenu. En transport routier national, si les parties n'ont pas signé de contrat écrit sur un point, les <strong>contrats types</strong> fixés par décret s'appliquent : le contrat type « général » pour la plupart des envois, et des contrats types spécifiques pour certaines activités (par exemple la température dirigée, les matières dangereuses). Ils précisent notamment les obligations de chargement et de déchargement, les délais, la rémunération et les <strong>limites d'indemnisation</strong> en cas de perte ou d'avarie, exprimées par kilogramme et plafonnées par colis ou par envoi (montants à vérifier dans le texte en vigueur).</p>
<h3>La déclaration de valeur</h3>
<p>Si la valeur de la marchandise dépasse nettement les plafonds d'indemnisation, l'expéditeur peut faire une <strong>déclaration de valeur</strong> (ou déclaration d'intérêt spécial à la livraison) sur le document de transport, moyennant un supplément de prix : l'indemnisation pourra alors aller jusqu'à la valeur déclarée. Une autre solution est de souscrire une <strong>assurance ad valorem</strong> de la marchandise.</p>
<h3>Les documents de transport</h3>
<ul>
<li><strong>Lettre de voiture nationale</strong> : document de transport qui accompagne la marchandise en France ; elle mentionne l'expéditeur, le destinataire, le transporteur, les lieux et dates de prise en charge et de livraison, la nature, le nombre de colis et le poids, les instructions particulières.</li>
<li><strong>Lettre de voiture CMR</strong> : pour le transport routier international, en application de la convention de Genève de 1956 (convention CMR). Elle est établie en trois exemplaires originaux (expéditeur, marchandise, transporteur) et signée par l'expéditeur et le transporteur ; la version électronique (e-CMR) se développe.</li>
</ul>
<h3>Les Incoterms 2020</h3>
<p>Les <strong>Incoterms</strong> (règles de la Chambre de commerce internationale, CCI) répartissent entre vendeur et acheteur les <strong>frais</strong>, les <strong>risques</strong> et certaines <strong>formalités</strong> du transport. Ils ne règlent pas le transfert de propriété ni le prix. On les écrit avec le lieu et la version : « FCA Saint-Quentin-Fallavier Incoterms 2020 ». La version 2020 compte 11 règles :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Groupe</th><th>Règles</th><th>Idée clé</th></tr>
<tr><td>Tous modes de transport</td><td>EXW (à l'usine), FCA (franco transporteur), CPT (port payé jusqu'à), CIP (port payé, assurance comprise, jusqu'à), DAP (rendu au lieu de destination), DPU (rendu au lieu de destination déchargé), DDP (rendu droits acquittés)</td><td>D'EXW (minimum d'obligations pour le vendeur) à DDP (maximum, dédouanement à l'import compris)</td></tr>
<tr><td>Transport maritime et fluvial</td><td>FAS (franco le long du navire), FOB (franco à bord), CFR (coût et fret), CIF (coût, assurance et fret)</td><td>Réservés aux transports par voie d'eau</td></tr>
</table>
<p>Exemple : MÉCAVALLÉE vend des pièces à un client italien en « DAP Turin Incoterms 2020 » : le vendeur paie le transport et supporte les risques jusqu'à la mise à disposition à Turin, sur le véhicule, prête à être déchargée ; l'acheteur décharge et dédouane à l'import si nécessaire.</p>
<h3>Les réserves et les litiges</h3>
<p>À la livraison, le destinataire vérifie la marchandise en présence du conducteur et inscrit des <strong>réserves précises et motivées</strong> sur le document de transport en cas de manquant ou d'avarie. Selon l'article L133-3 du Code de commerce, l'action contre le transporteur pour avarie ou perte partielle est éteinte si, dans les <strong>trois jours</strong> (non compris les jours fériés) qui suivent la réception, le destinataire n'a pas notifié au transporteur sa protestation motivée par <strong>acte extrajudiciaire ou lettre recommandée</strong>. En pratique : réserves écrites sur le récépissé, photos, puis confirmation par lettre recommandée dans les trois jours, conservation de la marchandise et de l'emballage pour expertise, déclaration de litige auprès du transporteur.</p>
<h3>Suivre les expéditions et évaluer le transporteur</h3>
<p>Le suivi (tracking) s'appuie sur les scans du transporteur à chaque étape ; l'exploitation surveille les envois en anomalie (retard, refus, adresse incomplète) et prévient le client. Indicateurs de qualité d'un transporteur :</p>
<ul>
<li>le <strong>taux de livraison dans les délais</strong> (envois livrés à la date prévue / envois totaux) ;</li>
<li>le <strong>taux de litiges</strong> (avaries, pertes, manquants / envois) ;</li>
<li>le respect des créneaux d'enlèvement à quai ;</li>
<li>la qualité de l'information (réactivité, exactitude du suivi).</li>
</ul>
`,
      },
      {
        title: "5.11 – Quiz du chapitre",
        content: `
<h3>Questions</h3>
<p><strong>1. ALPIDIS livre les magasins BRICO-ALPES avec son propre porteur et son propre conducteur. Il s'agit :</strong><br>A. de transport pour compte d'autrui<br>B. de transport en compte propre<br>C. d'affrètement<br>D. de messagerie</p>
<p><strong>2. Une tournée dessert M1, puis M2, puis M3. Dans quel ordre charge-t-on le véhicule par l'arrière ?</strong><br>A. M1, M2, M3<br>B. M2, M1, M3<br>C. M3, M2, M1<br>D. Peu importe</p>
<p><strong>3. Un véhicule a un PTAC de 19 t et un poids à vide de 10,5 t. Sa charge utile est de :</strong><br>A. 29,5 t<br>B. 19 t<br>C. 10,5 t<br>D. 8,5 t</p>
<p><strong>4. Combien de palettes Europe 1 200 × 800 mm tiennent au sol dans une caisse de 7,20 m × 2,45 m intérieur ?</strong><br>A. 12<br>B. 15<br>C. 18<br>D. 21</p>
<p><strong>5. Selon le règlement (CE) n° 561/2006, après combien de temps de conduite une pause de 45 min est-elle obligatoire ?</strong><br>A. 2 h<br>B. 4 h 30<br>C. 6 h<br>D. 9 h</p>
<p><strong>6. Un trajet de 45 km à 60 km/h de moyenne dure :</strong><br>A. 45 min<br>B. 1 h 15<br>C. 0,45 h<br>D. 27 min</p>
<p><strong>7. À la livraison, le magasin ne peut pas rendre de palettes vides. Que fait le conducteur ?</strong><br>A. Il repart avec les palettes pleines<br>B. Il établit un bon d'échange signé indiquant les palettes dues<br>C. Il ne fait rien, les palettes sont perdues<br>D. Il facture immédiatement le magasin en espèces</p>
<p><strong>8. Envoi de messagerie : 90 kg réels, 0,5 m³, rapport 1 m³ = 250 kg. Le poids taxable est :</strong><br>A. 90 kg<br>B. 125 kg<br>C. 215 kg<br>D. 250 kg</p>
<p><strong>9. Dans quel délai le destinataire doit-il confirmer ses réserves au transporteur par lettre recommandée (art. L133-3 du Code de commerce) ?</strong><br>A. 24 heures<br>B. 3 jours, non compris les jours fériés<br>C. 8 jours<br>D. 1 mois</p>
<p><strong>10. Quelle règle Incoterms 2020 est réservée au transport maritime et fluvial ?</strong><br>A. FCA<br>B. DAP<br>C. FOB<br>D. DPU</p>
<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Véhicules et conducteurs de l'entreprise, transport accessoire à l'activité logistique : c'est le compte propre.</td></tr>
<tr><td>2</td><td>C</td><td>Ordre de chargement inverse de l'ordre de livraison : M3 (livré en dernier) au fond, M1 (livré en premier) près des portes.</td></tr>
<tr><td>3</td><td>D</td><td>CU = PTAC − poids à vide = 19 − 10,5 = 8,5 t.</td></tr>
<tr><td>4</td><td>C</td><td>7,20 / 1,20 = 6 rangées ; 3 palettes de 0,80 m de front (2,40 m ≤ 2,45 m) ; 6 × 3 = 18.</td></tr>
<tr><td>5</td><td>B</td><td>Pause de 45 min après 4 h 30 de conduite, fractionnable en 15 min puis 30 min.</td></tr>
<tr><td>6</td><td>A</td><td>À 60 km/h, 1 km = 1 min : 45 km = 45 min (0,75 h).</td></tr>
<tr><td>7</td><td>B</td><td>Le bon d'échange constate la dette de palettes ; il sera soldé plus tard ou facturé selon les accords.</td></tr>
<tr><td>8</td><td>B</td><td>Poids volumétrique = 0,5 × 250 = 125 kg, supérieur au poids réel (90 kg) : on facture 125 kg.</td></tr>
<tr><td>9</td><td>B</td><td>Protestation motivée par acte extrajudiciaire ou lettre recommandée dans les 3 jours, non compris les jours fériés, qui suivent la réception.</td></tr>
<tr><td>10</td><td>C</td><td>FAS, FOB, CFR et CIF sont réservés au transport par voie d'eau ; FCA, DAP et DPU valent pour tous les modes.</td></tr>
</table>
`,
      },
      {
        title: "5.12 – Cas pratique corrigé : tournée BRICO-ALPES en compte propre et choix d'un messager pour CAPSANTÉ",
        content: `
<h3>Énoncé</h3>
<p>Vous êtes Inès BENALI, apprentie au service expédition d'<strong>ALPIDIS LOGISTIQUE (entreprise fictive)</strong>, sous la responsabilité de Nadia ROCHE. Vous préparez la tournée du jeudi pour quatre magasins BRICO-ALPES (M1 à M4) avec le porteur n° 2.</p>
<h4>Dossier 1 – Le véhicule</h4>
<p>Porteur : PTAC 19 000 kg, poids à vide 10 000 kg, caisse intérieure 7,20 m × 2,45 m, chargement par l'arrière avec hayon, 18 places palettes Europe au sol. Les palettes ne sont pas gerbables.</p>
<h4>Dossier 2 – Les commandes et les créneaux</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Magasin</th><th>Palettes Europe</th><th>Poids (palettes comprises)</th><th>Créneau de réception</th></tr>
<tr><td>M1</td><td>5</td><td>1 800 kg</td><td>6 h 30 – 8 h 00</td></tr>
<tr><td>M2</td><td>4</td><td>1 500 kg</td><td>7 h 15 – 9 h 00</td></tr>
<tr><td>M3</td><td>6</td><td>2 400 kg</td><td>8 h 00 – 10 h 00</td></tr>
<tr><td>M4</td><td>3</td><td>900 kg</td><td>9 h 00 – 11 h 00</td></tr>
</table>
<h4>Dossier 3 – Distances (données de l'outil d'itinéraire), temps et coûts</h4>
<p>Dépôt → M1 : 30 km ; M1 → M2 : 22 km ; M2 → M3 : 35 km ; M3 → M4 : 20 km ; M4 → dépôt : 55 km. Vitesse moyenne retenue : 60 km/h. Temps de déchargement par arrêt : 15 min fixes + 3 min par palette. Prise de poste du conducteur : 5 h 30 ; contrôles du véhicule et chargement : 30 min. Au retour, 15 min pour décharger les palettes vides et clôturer la tournée. Coûts : coût fixe journalier du porteur affecté à la tournée 160 € ; coût kilométrique 0,85 €/km ; coût du conducteur 32 € de l'heure, charges comprises.</p>
<h4>Dossier 4 – Expédition CAPSANTÉ</h4>
<p>Le même jour, CAPSANTÉ demande d'expédier à une pharmacie de Toulouse 12 colis : 186 kg réels, 0,96 m³, valeur marchande 3 200 €, livraison exigée en J+2 au plus tard. Trois messagers ont répondu :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Messager</th><th>Tarif</th><th>Rapport poids/volume</th><th>Surcharge carburant</th><th>Délai</th><th>Livraisons dans les délais (dernier trimestre)</th></tr>
<tr><td>A</td><td>0,62 € par kg taxable</td><td>1 m³ = 250 kg</td><td>12 %</td><td>J+2</td><td>96 %</td></tr>
<tr><td>B</td><td>Forfait tranche 201 à 300 kg taxables : 158 €</td><td>1 m³ = 250 kg</td><td>9 %</td><td>J+1</td><td>98 %</td></tr>
<tr><td>C</td><td>0,55 € par kg taxable + 8 € de prise de rendez-vous obligatoire</td><td>1 m³ = 333 kg</td><td>aucune</td><td>J+2</td><td>92 %</td></tr>
</table>
<h3>Travail à faire</h3>
<ol>
<li>Vérifiez que le chargement est compatible avec le véhicule (places, masse) et calculez les taux de remplissage.</li>
<li>Proposez l'ordre de livraison et l'ordre de chargement, puis décrivez le plan de chargement.</li>
<li>Établissez l'horaire prévisionnel de la tournée et vérifiez le respect des créneaux.</li>
<li>Vérifiez le respect du règlement (CE) n° 561/2006 pour cette journée.</li>
<li>Calculez le coût total de la tournée et le coût par palette livrée.</li>
<li>Pour CAPSANTÉ, calculez le prix de chaque messager et proposez un choix argumenté.</li>
<li>La valeur de l'envoi pose-t-elle un problème ? Que conseillez-vous ?</li>
</ol>
<h3>Corrigé</h3>
<h4>1. Compatibilité et taux de remplissage</h4>
<p>Palettes : 5 + 4 + 6 + 3 = <strong>18 palettes</strong> pour 18 places : compatible, taux de remplissage en places = 18 / 18 × 100 = <strong>100 %</strong>.</p>
<p>Masse : 1 800 + 1 500 + 2 400 + 900 = <strong>6 600 kg</strong>. Charge utile = 19 000 − 10 000 = 9 000 kg. 6 600 ≤ 9 000 : compatible. Taux de remplissage en masse = 6 600 / 9 000 × 100 = <strong>73,3 %</strong>. Le véhicule est plein en places mais pas en masse, ce qui est typique des produits de bricolage volumineux.</p>
<h4>2. Ordre de livraison, ordre de chargement et plan</h4>
<p>Les créneaux s'enchaînent naturellement : M1 (ouvre à 6 h 30), M2 (7 h 15), M3 (8 h 00), M4 (9 h 00), et l'enchaînement des distances ne crée pas d'aller-retour. Ordre de livraison : <strong>M1 → M2 → M3 → M4</strong>.</p>
<p>Ordre de chargement (inverse) : <strong>M4, puis M3, puis M2, puis M1</strong>. Plan de chargement (6 rangées de 3, rangée 1 contre la cabine) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rangée</th><th>Gauche</th><th>Centre</th><th>Droite</th></tr>
<tr><td>1 (fond)</td><td>M4</td><td>M4</td><td>M4</td></tr>
<tr><td>2</td><td>M3</td><td>M3</td><td>M3</td></tr>
<tr><td>3</td><td>M3</td><td>M3</td><td>M3</td></tr>
<tr><td>4</td><td>M2</td><td>M2</td><td>M2</td></tr>
<tr><td>5</td><td>M2</td><td>M1</td><td>M1</td></tr>
<tr><td>6 (portes)</td><td>M1</td><td>M1</td><td>M1</td></tr>
</table>
<p>Les 6 palettes les plus lourdes (M3, 400 kg en moyenne) sont au centre de la caisse, ce qui équilibre les essieux. En rangée 5, les palettes M1 et M2 sont repérées par leurs étiquettes : à M1, on décharge la rangée 6 puis les 2 palettes M1 de la rangée 5. Arrimage par barres de calage après chaque livraison, car des vides apparaissent dans la caisse.</p>
<h4>3. Horaire prévisionnel</h4>
<p>À 60 km/h, 1 km = 1 min. Déchargements : M1 = 15 + 5 × 3 = 30 min ; M2 = 15 + 4 × 3 = 27 min ; M3 = 15 + 6 × 3 = 33 min ; M4 = 15 + 3 × 3 = 24 min.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Heure</th><th>Contrôle du créneau</th></tr>
<tr><td>Prise de poste, contrôles, chargement (30 min)</td><td>5 h 30 – 6 h 00</td><td></td></tr>
<tr><td>Départ dépôt</td><td>6 h 00</td><td></td></tr>
<tr><td>Arrivée M1 (+30 min), déchargement 30 min</td><td>6 h 30 – 7 h 00</td><td>Créneau 6 h 30 – 8 h 00 : respecté</td></tr>
<tr><td>Arrivée M2 (+22 min), déchargement 27 min</td><td>7 h 22 – 7 h 49</td><td>Créneau 7 h 15 – 9 h 00 : respecté</td></tr>
<tr><td>Arrivée M3 (+35 min), déchargement 33 min</td><td>8 h 24 – 8 h 57</td><td>Créneau 8 h 00 – 10 h 00 : respecté</td></tr>
<tr><td>Arrivée M4 (+20 min), déchargement 24 min</td><td>9 h 17 – 9 h 41</td><td>Créneau 9 h 00 – 11 h 00 : respecté</td></tr>
<tr><td>Retour dépôt (+55 min)</td><td>10 h 36</td><td></td></tr>
<tr><td>Palettes vides et clôture (15 min)</td><td>10 h 51</td><td>Fin de service</td></tr>
</table>
<p>Distance totale = 30 + 22 + 35 + 20 + 55 = <strong>162 km</strong> ; temps de conduite = 162 min = <strong>2 h 42</strong> ; temps de déchargement = 30 + 27 + 33 + 24 = 114 min = 1 h 54. Durée de service = de 5 h 30 à 10 h 51 = <strong>5 h 21</strong> (vérification : 30 + 162 + 114 + 15 = 321 min = 5 h 21).</p>
<h4>4. Règlement (CE) n° 561/2006</h4>
<p>Conduite journalière : 2 h 42, inférieure à 9 h. Conduite cumulée sans pause : au maximum 2 h 42, inférieure à 4 h 30 : aucune pause de 45 min n'est imposée par le règlement (les temps de déchargement sont du travail, pas des pauses). La journée est conforme ; le conducteur doit utiliser sa carte dans le chronotachygraphe et respecter ses repos journalier et hebdomadaire.</p>
<h4>5. Coût de la tournée</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Poste</th><th>Calcul</th><th>Montant</th></tr>
<tr><td>Coût fixe</td><td>forfait journalier</td><td>160,00 €</td></tr>
<tr><td>Coût kilométrique</td><td>162 km × 0,85 €</td><td>137,70 €</td></tr>
<tr><td>Conducteur</td><td>5 h 21 = 5,35 h × 32 €</td><td>171,20 €</td></tr>
<tr><td><strong>Total</strong></td><td></td><td><strong>468,90 €</strong></td></tr>
</table>
<p>Coût par palette = 468,90 / 18 = <strong>26,05 €</strong>. Ce coût peut être comparé au prix d'un transporteur pour juger de l'intérêt du compte propre, en tenant compte de la qualité de service (créneaux tenus, palettes vides rapportées le jour même).</p>
<h4>6. Choix du messager pour CAPSANTÉ</h4>
<p><strong>Messager A</strong> : poids volumétrique = 0,96 × 250 = 240 kg &gt; 186 kg, poids taxable = 240 kg. Prix = 240 × 0,62 = 148,80 € ; surcharge 12 % = 17,86 € ; total = <strong>166,66 €</strong>.</p>
<p><strong>Messager B</strong> : poids taxable = 240 kg, dans la tranche 201 à 300 kg : 158 € ; surcharge 9 % = 14,22 € ; total = <strong>172,22 €</strong>.</p>
<p><strong>Messager C</strong> : poids volumétrique = 0,96 × 333 = 319,68 kg, poids taxable = 319,68 kg. Prix = 319,68 × 0,55 = 175,82 € + 8 € = <strong>183,82 €</strong>.</p>
<p>Les trois respectent le délai J+2. Le <strong>messager A</strong> est le moins cher et a un bon taux de livraison dans les délais (96 %) : c'est le choix recommandé. Le messager B coûte 5,56 € de plus pour un délai J+1 et une meilleure fiabilité (98 %) : il serait pertinent si la pharmacie demandait une livraison plus rapide. Le messager C est le plus cher et le moins fiable : à écarter.
<h4>7. Valeur de l'envoi</h4>
<p>La valeur de l'envoi est de 3 200 € pour 186 kg. En cas de perte, l'indemnisation du transporteur est limitée par le contrat type (plafonds par kilogramme et par colis) et risque d'être inférieure à la valeur des produits de parapharmacie. Il faut donc, avec l'accord de CAPSANTÉ, faire une <strong>déclaration de valeur</strong> sur le document de transport (avec supplément de prix) ou vérifier que CAPSANTÉ dispose d'une <strong>assurance marchandises</strong> couvrant cet envoi.</p>
`,
      },
    ],
  },
  {
    title: "Chapitre 6 – BC03 (1/3) : adapter le processus aux produits et aux flux, et assurer la traçabilité",
    description: "Premier chapitre du bloc BC03 « Contribution responsable à l'efficacité des activités logistiques d'une organisation ». Il montre comment adapter le processus logistique selon le type de produit (palettes, colis, petits articles, produits lourds ou fragiles, alimentaires, température dirigée, marchandises dangereuses) et selon le type de flux (flux tendus, cross-docking, saisonnalité, promotions, e-commerce), puis comment mettre en œuvre la traçabilité dans la chaîne logistique (lots, séries, standards GS1, SSCC, RFID, enregistrements dans le WMS) jusqu'au retrait-rappel de produits. Les exemples s'appuient sur ALPIDIS LOGISTIQUE, entreprise fictive.",
    sections: [
      {
        title: "6.1 – Adapter le processus au type de produit",
        content: `
<h3>Un même entrepôt, des produits très différents</h3>
<p>Chez <strong>ALPIDIS LOGISTIQUE (entreprise fictive)</strong>, plateforme multi-clients de 22 000 m² à Saint-Quentin-Fallavier, chaque client apporte des produits aux contraintes propres : on ne traite pas un sac de ciment comme un flacon de sérum.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type de produit</th><th>Exemple</th><th>Adaptations du processus</th></tr>
<tr><td>Palettes homogènes (une seule référence)</td><td>Peinture BRICO-ALPES</td><td>Stockage en racks à palettes, prélèvement de palettes complètes au chariot, peu de manipulation</td></tr>
<tr><td>Colis (cartons)</td><td>Épicerie fine GOURMETS DU RHÔNE</td><td>Picking carton en niveau bas des racks, palettisation mixte, filmage</td></tr>
<tr><td>Petits articles e-commerce</td><td>Flacons CAPSANTÉ</td><td>Étagères ou bacs, préparation à l'unité par terminal RF, emballage en colis, nombreuses lignes</td></tr>
<tr><td>Lourds ou encombrants</td><td>Sacs, barres, pièces MÉCAVALLÉE</td><td>Emplacements au sol ou en bas des racks, engins adaptés, aides à la manutention, respect des limites de port de charges (art. R4541-1 et suivants du Code du travail)</td></tr>
<tr><td>Fragiles</td><td>Carrelage, verrerie</td><td>Ne pas gerber, calage, signalétique « fragile », contrôle à réception, emballage renforcé</td></tr>
</table>
<p>Ces caractéristiques (dimensions, poids, colisage, gerbabilité, gestion par lot ou par date, classe de danger) sont enregistrées dans la <strong>fiche article</strong> du WMS LogiFlex, qui propose ainsi le bon emplacement et la bonne méthode de prélèvement.</p>
`,
      },
      {
        title: "6.2 – Produits alimentaires secs et produits sous température dirigée",
        content: `
<h3>Les dates des produits alimentaires</h3>
<ul>
<li><strong>DLC</strong>, « à consommer jusqu'au » : date impérative pour les denrées périssables ; au-delà, le produit ne doit plus être vendu ni consommé.</li>
<li><strong>DDM</strong>, « à consommer de préférence avant » : date indicative ; le produit peut perdre certaines qualités mais ne présente pas de danger s'il est bien conservé. C'est la date de l'épicerie fine sèche de GOURMETS DU RHÔNE.</li>
</ul>
<p>Pour ces produits, la sortie de stock suit la méthode <strong>FEFO</strong> (premier périmé, premier sorti) plutôt que FIFO. Le WMS bloque les lots trop proches de leur date selon la <strong>date limite de livraison</strong> exigée par chaque client (par exemple un minimum de mois de DDM restante à la livraison, fixé au contrat). Les règles d'hygiène s'imposent : locaux propres, lutte contre les nuisibles, absence de produits chimiques à proximité, palettes saines.</p>
<h3>La température dirigée et la chaîne du froid</h3>
<p>Certains produits doivent rester dans une plage de température : <strong>froid positif</strong> (produits frais réfrigérés), <strong>froid négatif</strong> (surgelés), ou <strong>température ambiante contrôlée</strong> (certains produits de santé). La <strong>chaîne du froid</strong> est le maintien sans rupture de cette température de la production à la consommation. Une rupture peut rendre le produit dangereux sans que cela se voie.</p>
<ul>
<li>Réception prioritaire et rapide, contrôle de la température du produit et du relevé de l'enregistreur du camion ;</li>
<li>quais et sas réfrigérés, portes fermées, temps hors froid réduit au minimum ;</li>
<li>enregistrement continu des températures, alarmes, procédures en cas de panne ;</li>
<li>véhicules isothermes ou frigorifiques adaptés ; équipements de protection contre le froid pour le personnel.</li>
</ul>
`,
      },
      {
        title: "6.3 – Les marchandises dangereuses : ADR, étiquettes, pictogrammes CLP et FDS",
        content: `
<h3>L'ADR et ses 9 classes</h3>
<p>L'<strong>ADR</strong> est l'accord européen relatif au transport international des marchandises dangereuses par route, appliqué aussi en France pour le transport national ; il est révisé tous les deux ans. Chaque matière est identifiée par un <strong>numéro ONU</strong> (par exemple UN 1950 pour les aérosols) et rangée dans une classe.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Classe</th><th>Matières</th><th>Exemple</th></tr>
<tr><td>1</td><td>Matières et objets explosibles</td><td>Artifices</td></tr>
<tr><td>2</td><td>Gaz</td><td>Aérosols, bouteilles de gaz</td></tr>
<tr><td>3</td><td>Liquides inflammables</td><td>Solvants, gel hydroalcoolique</td></tr>
<tr><td>4.1, 4.2, 4.3</td><td>Solides inflammables ; matières sujettes à l'inflammation spontanée ; matières qui, au contact de l'eau, dégagent des gaz inflammables</td><td>Allume-feu, certains métaux</td></tr>
<tr><td>5.1, 5.2</td><td>Matières comburantes ; peroxydes organiques</td><td>Certains produits de piscine</td></tr>
<tr><td>6.1, 6.2</td><td>Matières toxiques ; matières infectieuses</td><td>Certains pesticides</td></tr>
<tr><td>7</td><td>Matières radioactives</td><td>Sources médicales</td></tr>
<tr><td>8</td><td>Matières corrosives</td><td>Eau de Javel, acides</td></tr>
<tr><td>9</td><td>Matières et objets dangereux divers</td><td>Piles au lithium</td></tr>
</table>
<p>Les colis portent les <strong>étiquettes de danger</strong> (losanges) de leur classe et le numéro ONU ; les véhicules portent des panneaux orange. Le transport s'accompagne d'un document de transport, de consignes écrites et d'une formation des intervenants. Des allègements existent, par exemple pour les <strong>quantités limitées</strong> (petits emballages, marquage spécifique), mais ils ne suppriment pas toutes les obligations. Les entreprises concernées désignent, selon les cas prévus par la réglementation, un conseiller à la sécurité.</p>
<h3>Les pictogrammes CLP</h3>
<p>Le <strong>règlement (CE) n° 1272/2008 (CLP)</strong> encadre la classification et l'étiquetage des produits chimiques pour l'utilisation et le stockage. Il prévoit 9 pictogrammes (losange à bordure rouge) : SGH01 explosif, SGH02 inflammable (flamme), SGH03 comburant (flamme sur un cercle), SGH04 gaz sous pression (bouteille), SGH05 corrosif, SGH06 toxicité aiguë (tête de mort), SGH07 irritant ou nocif (point d'exclamation), SGH08 danger grave pour la santé (silhouette), SGH09 danger pour l'environnement. L'étiquette porte aussi une mention d'avertissement (« Danger » ou « Attention »), des mentions de danger (codes H) et des conseils de prudence (codes P).</p>
<p>Attention : étiquetage CLP (utilisation) et étiquetage ADR (transport) sont deux systèmes différents qui peuvent figurer ensemble.</p>
<h3>La fiche de données de sécurité (FDS)</h3>
<p>La FDS, fournie par le fabricant ou le fournisseur, comporte 16 rubriques. Pour le logisticien, les plus utiles sont : identification des dangers (rubrique 2), premiers secours et lutte contre l'incendie (4 et 5), mesures en cas de déversement (6), <strong>manipulation et stockage</strong> (7), stabilité et réactivité, donc incompatibilités (10), et informations relatives au transport (14). Les FDS doivent être disponibles sur le site avant l'arrivée du produit.</p>
`,
      },
      {
        title: "6.4 – Stocker les produits dangereux : séparation, compatibilités et ICPE",
        content: `
<h3>Les règles de stockage</h3>
<ul>
<li><strong>Séparer</strong> les produits dangereux des autres et les produits incompatibles entre eux : comburants et inflammables, acides et bases, Javel et acides (dégagement de gaz toxique), produits réagissant avec l'eau à l'écart de toute source d'eau.</li>
<li><strong>Retenir les fuites</strong> : bacs ou zones de rétention sous les liquides, kits absorbants à proximité.</li>
<li><strong>Limiter les quantités</strong> et les hauteurs selon les consignes du site.</li>
<li><strong>Supprimer les sources d'ignition</strong> près des inflammables : interdiction de fumer, matériel électrique adapté, permis de feu pour les travaux.</li>
<li><strong>Signaler et équiper</strong> : affichage des dangers et consignes, extincteurs adaptés, détection et protection incendie, douche ou rince-œil près des corrosifs.</li>
<li><strong>Former et autoriser</strong> : seuls les opérateurs formés manipulent ces produits, avec les EPI prévus par la FDS.</li>
</ul>
<h3>La cellule aérosols d'ALPIDIS</h3>
<p>ALPIDIS dispose d'une <strong>cellule fermée</strong> pour les aérosols et produits inflammables (déodorants et gels CAPSANTÉ, bombes de peinture BRICO-ALPES). Le WMS n'y affecte que les articles dont la fiche porte la classe correspondante, et refuse d'y placer un comburant ou un corrosif. Julien MOREL, responsable QHSE, fixe la capacité maximale de la cellule, les consignes d'accès et les contrôles. Les aérosols, qui peuvent être projetés en cas d'incendie, ne doivent jamais être stockés « provisoirement » en allée ou en zone générale.</p>
<h3>Les installations classées (ICPE)</h3>
<p>Les activités qui présentent des risques pour l'environnement sont des <strong>installations classées pour la protection de l'environnement (ICPE)</strong>, soumises selon les quantités à déclaration, enregistrement ou autorisation. Les entrepôts couverts de matières combustibles relèvent de la <strong>rubrique 1510</strong> ; d'autres rubriques peuvent viser certains produits stockés. Les prescriptions applicables fixent des obligations (quantités maximales, distances, moyens de lutte contre l'incendie) : l'opérateur respecte strictement les capacités et les affectations de zones, car un dépassement peut mettre le site hors de sa situation administrative.</p>
`,
      },
      {
        title: "6.5 – Adapter le processus au type de flux, aux procédures et aux équipements",
        content: `
<h3>Les principaux types de flux</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Flux</th><th>Caractéristiques</th><th>Adaptations</th></tr>
<tr><td>Flux tendus</td><td>Livraisons fréquentes, petites quantités, stocks minimaux (juste-à-temps) ; MÉCAVALLÉE livre le bord de ligne de son usine de Bourgoin-Jallieu</td><td>Créneaux stricts, kanban, fiabilité absolue des préparations, stock de sécurité suivi de près</td></tr>
<tr><td>Cross-docking</td><td>La marchandise reçue est triée et réexpédiée sans être stockée, souvent en moins de 24 h</td><td>Quais réception et expédition proches, informations reçues avant le camion (avis d'expédition), étiquettes SSCC, zone de tri au sol</td></tr>
<tr><td>Saisonnalité</td><td>Pics prévisibles : jardin au printemps pour BRICO-ALPES, coffrets en fin d'année pour GOURMETS DU RHÔNE</td><td>Prévisions, intérimaires formés en amont, emplacements temporaires, horaires élargis</td></tr>
<tr><td>Promotions</td><td>Volumes ponctuels importants, préparation de présentoirs</td><td>Anticipation avec le client, zone dédiée, réimplantation des emplacements</td></tr>
<tr><td>B2B</td><td>Commandes de professionnels : peu de commandes, beaucoup de quantité, palettes ou cartons</td><td>Préparation par commande ou par vague, palettisation, transport en lot ou messagerie</td></tr>
<tr><td>B2C (e-commerce)</td><td>Nombreuses petites commandes de particuliers, délais courts, retours fréquents</td><td>Préparation par lot (batch) ou put-to-light, emballage à la commande, colis, traitement des retours</td></tr>
</table>
<h3>Adapter les procédures et les équipements</h3>
<p>Adapter le processus, c'est ajuster les <strong>procédures</strong> (modes opératoires, contrôles, priorités), l'<strong>implantation</strong> (emplacements selon la rotation, classement ABC), les <strong>équipements</strong> (chariot adapté, convoyeur, terminal RF, pick-to-light), les <strong>effectifs et compétences</strong> et le <strong>paramétrage du WMS</strong>. Toute adaptation se prépare avec le responsable, se teste et se vérifie avec des indicateurs (productivité, erreurs, délais).</p>
`,
      },
      {
        title: "6.6 – La traçabilité : définitions, obligations et enregistrements",
        content: `
<h3>Définitions</h3>
<p>La <strong>traçabilité</strong> est la capacité à retrouver l'historique, l'utilisation ou la localisation d'un produit grâce à des identifications enregistrées. On distingue :</p>
<ul>
<li>la <strong>traçabilité amont</strong> (ascendante) : d'où vient le produit ? fournisseur, date de réception, lot d'origine ;</li>
<li>la <strong>traçabilité aval</strong> (descendante) : où est parti le produit ? client, date d'expédition, numéro de colis ou de palette ;</li>
<li>la <strong>traçabilité interne</strong> : ce qui s'est passé dans l'entrepôt (emplacements successifs, préparations, reconditionnements, opérateurs, contrôles).</li>
</ul>
<h3>Le cadre alimentaire</h3>
<p>Le <strong>règlement (CE) n° 178/2002</strong> impose la traçabilité des denrées alimentaires à toutes les étapes (article 18) selon le principe « <strong>un pas en amont, un pas en aval</strong> » : chaque exploitant doit pouvoir dire de qui il a reçu un produit et à qui il l'a livré. L'article 19 impose aux exploitants de retirer du marché une denrée jugée dangereuse et d'informer les autorités. D'autres secteurs (santé, automobile, pièces de sécurité) ont aussi des exigences de traçabilité.</p>
<h3>Lots et numéros de série</h3>
<ul>
<li><strong>Numéro de lot</strong> : identifie un ensemble d'unités fabriquées dans des conditions identiques (même production, même jour). Un rappel concerne tout le lot.</li>
<li><strong>Numéro de série</strong> : identifie une unité unique (appareil, pièce de sécurité MÉCAVALLÉE). La traçabilité se fait à l'unité.</li>
</ul>
<h3>Ce que le WMS doit enregistrer</h3>
<p>Dans LogiFlex, la traçabilité n'existe que si chaque mouvement est scanné : réception (fournisseur, date, lot, DDM, quantité, SSCC reçu), mise en stock, transferts, préparation (lot prélevé, commande, opérateur), expédition (SSCC, client, transporteur, date). Un mouvement non scanné casse la chaîne : le lot devient introuvable.</p>
`,
      },
      {
        title: "6.7 – Les outils de la traçabilité : GS1, GTIN, GS1-128, SSCC, DataMatrix et RFID",
        content: `
<h3>Les standards GS1</h3>
<p><strong>GS1</strong> est l'organisation internationale qui gère les standards d'identification et de codes-barres utilisés dans le commerce et la logistique. Ils permettent à tous les partenaires de lire les mêmes informations.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Outil</th><th>Ce qu'il identifie ou porte</th><th>Usage</th></tr>
<tr><td>GTIN (code EAN-13)</td><td>L'article (référence commerciale) : 13 chiffres, dont le dernier est une clé de contrôle</td><td>Code-barres de l'unité consommateur, lu en caisse et en préparation</td></tr>
<tr><td>GS1-128</td><td>Plusieurs informations codées avec des identifiants de données entre parenthèses : (00) SSCC, (01) GTIN, (10) numéro de lot, (15) date de durabilité minimale, (17) date limite, (21) numéro de série, (37) quantité</td><td>Étiquettes de cartons et de palettes</td></tr>
<tr><td>SSCC</td><td>Numéro séquentiel de colis ou de palette : <strong>18 chiffres</strong>, unique au monde pour chaque unité logistique</td><td>Lien entre la palette physique et son contenu dans les systèmes (avis d'expédition, réception, suivi)</td></tr>
<tr><td>GS1 DataMatrix</td><td>Code 2D (carré) qui contient beaucoup d'informations dans une petite surface</td><td>Petits produits, produits de santé</td></tr>
<tr><td>RFID</td><td>Étiquette électronique (puce et antenne) lue par ondes radio, sans contact visuel</td><td>Lecture de nombreux articles à la fois, suivi de contenants réutilisables, inventaires rapides</td></tr>
</table>
<h3>L'étiquette logistique GS1</h3>
<p>Chaque palette ou colis expédié par ALPIDIS porte une étiquette logistique GS1 composée d'une partie en clair (expéditeur, destinataire, contenu, lot, quantité, date) et de codes-barres GS1-128, avec <strong>au minimum le SSCC</strong>. À la réception chez le client, la lecture du SSCC suffit à retrouver tout le contenu transmis par l'avis d'expédition : réception plus rapide et traçabilité aval assurée. À l'inverse, ALPIDIS lit le SSCC des palettes de ses fournisseurs à la réception (traçabilité amont).</p>
<p><strong>Exemple de lecture</strong> : (00)336123450000012341 (02)03361234500016 (37)80 (10)L26-1104 (15)270630 signifie : palette n° SSCC 336123450000012341, contenant 80 unités commerciales du GTIN indiqué, lot L26-1104, à consommer de préférence avant le 30 juin 2027 (format AAMMJJ). Les numéros de cet exemple sont fictifs.</p>
`,
      },
      {
        title: "6.8 – Le retrait-rappel de produits et le contrôle qualité",
        content: `
<h3>Retrait et rappel</h3>
<ul>
<li><strong>Retrait</strong> : retirer un produit de la chaîne de distribution (entrepôts, magasins) avant qu'il n'atteigne le consommateur.</li>
<li><strong>Rappel</strong> : demander aux consommateurs qui détiennent le produit de ne pas l'utiliser et de le rapporter ; il s'ajoute au retrait.</li>
</ul>
<p>La décision appartient au propriétaire du produit (fabricant, marque, distributeur) en lien avec les autorités. En France, les rappels de produits sont publiés sur le site public <strong>RappelConso</strong>. Le prestataire logistique agit sur instruction de son donneur d'ordre, mais il doit être capable de réagir en quelques heures.</p>
<h3>La procédure côté entrepôt</h3>
<ol>
<li><strong>Recevoir l'alerte</strong> : article, lot(s), motif, consignes, interlocuteur ; enregistrer l'heure.</li>
<li><strong>Bloquer immédiatement</strong> le lot dans le WMS (statut « bloqué qualité ») : plus aucune préparation possible.</li>
<li><strong>Localiser le stock</strong> : emplacements de réserve et de picking, commandes en cours de préparation, quais d'expédition, retours.</li>
<li><strong>Isoler physiquement</strong> les produits dans une zone de quarantaine identifiée (étiquette « bloqué, ne pas expédier »).</li>
<li><strong>Tracer l'aval</strong> : liste des expéditions contenant le lot (clients, dates, SSCC, quantités) transmise au donneur d'ordre pour prévenir les destinataires.</li>
<li><strong>Réconcilier les quantités</strong> : quantité reçue = quantité expédiée + quantité en stock ; tout écart est recherché.</li>
<li><strong>Gérer les retours</strong> du lot et leur devenir (destruction tracée, retour fournisseur) selon les instructions.</li>
<li><strong>Clôturer et analyser</strong> : compte rendu, délai de réaction, actions d'amélioration.</li>
</ol>
<h3>Le contrôle qualité en logistique</h3>
<p>La qualité se construit à chaque étape : contrôle à réception (quantité, état, lots, dates, étiquettes), contrôles d'emplacement et inventaires tournants, contrôle des préparations (pesée, scan de contrôle, double contrôle par échantillonnage), contrôle à l'expédition (nombre de colis, étiquettes, documents). Les non-conformités sont enregistrées, analysées (diagramme d'Ishikawa, Pareto) et traitées par des actions correctives, dans une démarche d'amélioration continue (PDCA).</p>
`,
      },
      {
        title: "6.9 – Quiz du chapitre",
        content: `
<h3>Questions</h3>
<p><strong>1. Pour des produits d'épicerie à DDM, quelle méthode de sortie de stock privilégier ?</strong><br>A. LIFO<br>B. FIFO strict à la date de réception<br>C. FEFO<br>D. Au hasard</p>
<p><strong>2. Combien de classes de danger compte l'ADR ?</strong><br>A. 4<br>B. 7<br>C. 9<br>D. 16</p>
<p><strong>3. Les aérosols relèvent de la classe ADR :</strong><br>A. 2<br>B. 3<br>C. 8<br>D. 9</p>
<p><strong>4. Quelle rubrique de la FDS donne les règles de manipulation et de stockage ?</strong><br>A. 2<br>B. 7<br>C. 10<br>D. 14</p>
<p><strong>5. Le pictogramme CLP « flamme au-dessus d'un cercle » signale :</strong><br>A. un produit inflammable<br>B. un produit comburant<br>C. un gaz sous pression<br>D. un explosif</p>
<p><strong>6. Le cross-docking consiste à :</strong><br>A. stocker longtemps des produits saisonniers<br>B. trier et réexpédier les marchandises reçues sans les stocker<br>C. livrer le bord de ligne avec des kanbans<br>D. traiter les retours e-commerce</p>
<p><strong>7. Combien de chiffres comporte un SSCC ?</strong><br>A. 8<br>B. 13<br>C. 14<br>D. 18</p>
<p><strong>8. Le principe « un pas en amont, un pas en aval » est issu :</strong><br>A. du règlement (CE) n° 178/2002<br>B. de l'ADR<br>C. du règlement (CE) n° 561/2006<br>D. de la convention CMR</p>
<p><strong>9. Dans une étiquette GS1-128, l'identifiant de données (10) correspond :</strong><br>A. au SSCC<br>B. au GTIN<br>C. au numéro de lot<br>D. à la quantité</p>
<p><strong>10. Un lot fait l'objet d'un rappel. Quelle est la première action dans l'entrepôt ?</strong><br>A. Détruire le stock<br>B. Bloquer le lot dans le WMS<br>C. Appeler les consommateurs<br>D. Publier l'alerte sur RappelConso</p>
<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>C</td><td>FEFO : le lot dont la date arrive le plus tôt sort en premier, même s'il a été reçu après un autre.</td></tr>
<tr><td>2</td><td>C</td><td>9 classes (certaines divisées : 4.1 à 4.3, 5.1 et 5.2, 6.1 et 6.2). 16 est le nombre de rubriques de la FDS.</td></tr>
<tr><td>3</td><td>A</td><td>Les aérosols (UN 1950) sont des gaz, classe 2 ; le gel hydroalcoolique est un liquide inflammable, classe 3.</td></tr>
<tr><td>4</td><td>B</td><td>Rubrique 7 « manipulation et stockage » ; la 10 donne les incompatibilités, la 14 le transport, la 2 les dangers.</td></tr>
<tr><td>5</td><td>B</td><td>SGH03 comburant ; la flamme seule (SGH02) signale l'inflammable.</td></tr>
<tr><td>6</td><td>B</td><td>Les marchandises passent du quai de réception au quai d'expédition, généralement en moins de 24 h.</td></tr>
<tr><td>7</td><td>D</td><td>18 chiffres ; le GTIN-13 (EAN-13) en compte 13.</td></tr>
<tr><td>8</td><td>A</td><td>Le règlement 178/2002 (article 18) impose de connaître son fournisseur et son client direct.</td></tr>
<tr><td>9</td><td>C</td><td>(10) = lot ; (00) = SSCC, (01) = GTIN, (37) = quantité.</td></tr>
<tr><td>10</td><td>B</td><td>Le blocage empêche toute nouvelle expédition ; la publication sur RappelConso relève du responsable du produit, pas de l'entrepôt.</td></tr>
</table>
`,
      },
      {
        title: "6.10 – Cas pratique corrigé : rappel d'un lot GOURMETS DU RHÔNE et stockage de produits dangereux",
        content: `
<h3>Énoncé</h3>
<p>Vous êtes Théo GIRAUD, apprenti chez <strong>ALPIDIS LOGISTIQUE (entreprise fictive)</strong>, auprès de Julien MOREL, responsable QHSE.</p>
<h4>Dossier 1 – Rappel</h4>
<p>Lundi à 9 h 10, GOURMETS DU RHÔNE demande le retrait du lot <strong>L26-1104</strong> de biscuits sablés (boîte de 250 g) : présence possible de fruits à coque non mentionnés sur l'étiquette. Données du WMS : 3 palettes reçues le 2 du mois, 80 cartons par palette, 12 boîtes par carton. Expéditions déjà réalisées : épicerie A 60 cartons, épicerie B 45 cartons, grossiste C 30 cartons. Stock théorique : 1 palette complète en réserve (emplacement R-12-04-3) et 25 cartons en picking. Au comptage physique, vous trouvez 23 cartons en picking ; une commande pour l'épicerie D, en cours de préparation, attend en zone de consolidation.</p>
<h4>Dossier 2 – Réception de produits dangereux</h4>
<p>Le même jour arrivent : 6 palettes de déodorants en aérosol (UN 1950) et 4 palettes de gel hydroalcoolique (liquide inflammable) pour CAPSANTÉ, et 2 palettes d'eau de Javel (corrosif, classe 8) pour BRICO-ALPES. La cellule aérosols et inflammables compte 40 emplacements, dont 31 occupés.</p>
<h3>Travail à faire</h3>
<ol>
<li>Calculez la quantité du lot reçue, expédiée et théoriquement en stock, en cartons et en boîtes.</li>
<li>Expliquez l'écart en picking et la conduite à tenir.</li>
<li>Listez les actions de la procédure de retrait, dans l'ordre.</li>
<li>Qui publie l'alerte destinée aux consommateurs ? Quel est le rôle d'ALPIDIS ?</li>
<li>Indiquez la classe ADR et le lieu de stockage de chaque produit du dossier 2.</li>
<li>La cellule peut-elle tout accueillir ? Que proposez-vous ?</li>
<li>Quelles précautions pour l'eau de Javel ?</li>
</ol>
<h3>Corrigé</h3>
<h4>1. Quantités</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Cartons</th><th>Boîtes (× 12)</th></tr>
<tr><td>Reçu : 3 × 80</td><td>240</td><td>2 880</td></tr>
<tr><td>Expédié : 60 + 45 + 30</td><td>135</td><td>1 620</td></tr>
<tr><td>Stock théorique : 80 + 25</td><td>105</td><td>1 260</td></tr>
<tr><td>Contrôle : 135 + 105</td><td>240</td><td>2 880</td></tr>
</table>
<p>Les quantités sont cohérentes : 1 620 boîtes sont chez trois clients et doivent être retirées.</p>
<h4>2. Écart en picking</h4>
<p>Il manque 25 − 23 = 2 cartons, soit 24 boîtes. L'hypothèse la plus probable est la commande de l'épicerie D en consolidation : on vérifie par scan si elle contient le lot L26-1104. Si oui, les 2 cartons sont retirés de la commande, placés en quarantaine, et la commande est complétée avec un autre lot sain ou signalée en rupture au client. Si l'écart n'est pas expliqué, on élargit la recherche (emplacements voisins, retours, erreurs de saisie) et on informe le donneur d'ordre : un carton introuvable d'un lot rappelé est une anomalie grave.</p>
<h4>3. Actions</h4>
<ol>
<li>Enregistrer l'alerte (9 h 10) et informer la responsable d'exploitation, Sophie ARNAUD.</li>
<li>Bloquer le lot L26-1104 dans LogiFlex.</li>
<li>Localiser : réserve R-12-04-3, picking, consolidation (commande D), quais.</li>
<li>Isoler les 105 cartons en zone de quarantaine identifiée.</li>
<li>Transmettre à GOURMETS DU RHÔNE la liste des expéditions : clients A, B, C, dates, SSCC, quantités (135 cartons).</li>
<li>Organiser les retours du lot sur instruction du client, les réceptionner en statut bloqué.</li>
<li>Appliquer la décision finale (destruction tracée ou retour fournisseur) et rédiger un compte rendu avec le délai de réaction.</li>
</ol>
<h4>4. Rôles</h4>
<p>GOURMETS DU RHÔNE, responsable de la mise sur le marché, déclare le rappel et le publie sur RappelConso, en lien avec les autorités. ALPIDIS, prestataire, bloque, localise, isole, trace l'aval et exécute les instructions ; elle doit pouvoir fournir les informations « un pas en aval » prévues par le règlement 178/2002.</p>
<h4>5. Classes et lieux de stockage</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Produit</th><th>Classe ADR</th><th>Stockage</th></tr>
<tr><td>Déodorants aérosols</td><td>2 (gaz)</td><td>Cellule aérosols et inflammables</td></tr>
<tr><td>Gel hydroalcoolique</td><td>3 (liquide inflammable)</td><td>Cellule aérosols et inflammables, sur rétention</td></tr>
<tr><td>Eau de Javel</td><td>8 (corrosif)</td><td>Hors de la cellule des inflammables, zone dédiée aux corrosifs, sur rétention, à l'écart des acides</td></tr>
</table>
<h4>6. Capacité de la cellule</h4>
<p>Places libres = 40 − 31 = 9. Besoin = 6 + 4 = 10 palettes. Il manque <strong>1 emplacement</strong>. Il est interdit de laisser la palette en zone générale ou en allée. Solutions à proposer à Julien MOREL : libérer un emplacement (palette de la cellule en partance dans la journée, regroupement de deux palettes incomplètes d'une même référence), ou différer la réception d'une palette en accord avec CAPSANTÉ et le transporteur. À moyen terme, alerter sur la saturation de la cellule, dont la capacité est limitée par la situation ICPE du site.</p>
<h4>7. Eau de Javel</h4>
<p>Consulter la FDS (rubriques 7 et 10) ; ne jamais stocker près des acides (dégagement de gaz toxique) ni des produits alimentaires ; rétention et absorbant à proximité ; gants et lunettes en cas de fuite ; palette contrôlée à réception (bidons fuyards isolés).</p>
`,
      },
    ],
  },
];
