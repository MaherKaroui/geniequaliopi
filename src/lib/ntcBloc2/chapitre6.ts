import type { CourseChapter } from "../courseContent";

export const NTCB2_CHAPITRE_6: CourseChapter = {
  title: "Chapitre 6 – Module 3 : réaliser le bilan de son activité commerciale, l'ajuster et rendre compte (BC02-4)",
  description:
    "Ce chapitre apprend à mesurer son activité commerciale avec des indicateurs fiables (activité, résultat, pipeline), à analyser les écarts entre objectifs et réalisations et à replacer son action dans son environnement grâce aux matrices PESTEL et SWOT. Il prépare directement l'entretien technique de 50 minutes de l'épreuve, construit autour de la présentation d'une matrice SWOT. Il montre enfin comment ajuster son plan d'actions commerciales et rendre compte de façon claire, écrite et orale, à sa hiérarchie, à partir du portefeuille fictif de Lucas MOREL chez HYDRALIS ÉQUIPEMENTS.",
  sections: [
    {
      title: "6.1 – Les indicateurs d'activité et de résultat : définitions et calculs",
      content: `<h3>Distinguer activité, résultat et efficacité</h3>
<p>Un tableau de bord commercial mélange souvent des indicateurs de nature différente. Pour bien les interpréter, il faut les classer :</p>
<ul>
<li><strong>Indicateurs d'activité</strong> (ce que le commercial <em>fait</em>) : nombre de rendez-vous, nombre d'appels, nombre de propositions remises, nombre de prospects nouveaux rencontrés. Ils sont maîtrisés par le commercial et annoncent les résultats futurs.</li>
<li><strong>Indicateurs de résultat</strong> (ce que le commercial <em>obtient</em>) : chiffre d'affaires, marge brute, nombre d'affaires signées, nombre de contrats de maintenance renouvelés.</li>
<li><strong>Indicateurs d'efficacité et de qualité</strong> (comment il l'obtient) : taux de transformation, panier moyen, taux de remise, cycle de vente, coût de la visite, taux de fidélisation.</li>
</ul>
<blockquote><strong>Conseil.</strong> Un résultat insuffisant s'explique presque toujours par l'un de ces trois leviers : <strong>pas assez d'activité</strong> (trop peu de rendez-vous ou de propositions), <strong>pas assez d'efficacité</strong> (taux de transformation faible) ou <strong>pas assez de valeur par affaire</strong> (panier moyen bas, remises trop fortes). Le bilan doit dire lequel est en cause.</blockquote>
<h3>Les données 2026 du portefeuille de Lucas MOREL (fictives)</h3>
<p>Lucas MOREL couvre pour HYDRALIS ÉQUIPEMENTS le secteur <strong>Oise (60) et Val-d'Oise (95)</strong>. Son portefeuille compte 142 clients actifs. Voici ses données de l'année 2026 :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Donnée 2026</th><th>Objectif</th><th>Réalisé</th></tr>
<tr><td>Rendez-vous clients et prospects réalisés</td><td>330</td><td>312</td></tr>
<tr><td>Propositions (devis) remises</td><td>100</td><td>96</td></tr>
<tr><td>Affaires d'équipement signées</td><td>40</td><td>34</td></tr>
<tr><td>Devis perdus / encore en cours au 31/12</td><td>—</td><td>47 / 15</td></tr>
<tr><td>Chiffre d'affaires HT total</td><td>2 100 000 €</td><td>1 938 000 €</td></tr>
<tr><td>dont équipements (34 affaires)</td><td>—</td><td>1 632 000 €</td></tr>
<tr><td>dont services et contrats Sérénité</td><td>—</td><td>306 000 €</td></tr>
<tr><td>Coût d'achat des ventes HT</td><td>—</td><td>1 279 080 €</td></tr>
<tr><td>Prix catalogue des équipements vendus</td><td>—</td><td>1 776 000 €</td></tr>
<tr><td>Coût complet annuel du poste (salaire chargé, véhicule, frais, outils)</td><td>—</td><td>90 000 €</td></tr>
<tr><td>Cycle de vente moyen (premier contact → commande)</td><td>60 jours</td><td>74 jours</td></tr>
<tr><td>Taux de marque visé</td><td>36 %</td><td>à calculer</td></tr>
<tr><td>Taux de remise maximal toléré</td><td>7 %</td><td>à calculer</td></tr>
</table>
<h3>Le calcul de chaque indicateur</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Formule</th><th>Calcul pour Lucas (2026)</th><th>Lecture</th></tr>
<tr><td>Taux de réalisation du CA</td><td>CA réalisé / CA objectif × 100</td><td>1 938 000 / 2 100 000 = 92,3 %</td><td>Écart de −162 000 € (−7,7 %)</td></tr>
<tr><td>Taux de transformation visites → devis</td><td>Devis remis / rendez-vous × 100</td><td>96 / 312 = 30,8 %</td><td>Près d'un rendez-vous sur trois débouche sur une proposition</td></tr>
<tr><td>Taux de transformation devis → commandes (sur devis émis)</td><td>Affaires signées / devis remis × 100</td><td>34 / 96 = 35,4 %</td><td>Inclut les 15 devis encore en cours</td></tr>
<tr><td>Taux de transformation sur devis décidés</td><td>Gagnés / (gagnés + perdus) × 100</td><td>34 / (34 + 47) = 34 / 81 = 42,0 %</td><td>Plus juste en fin de période : on exclut les devis non tranchés</td></tr>
<tr><td>Marge brute</td><td>CA HT − coût d'achat des ventes HT</td><td>1 938 000 − 1 279 080 = 658 920 €</td><td>Ce qui reste pour couvrir les charges et dégager un résultat</td></tr>
<tr><td>Taux de marque</td><td>Marge / prix de vente HT × 100</td><td>658 920 / 1 938 000 = 34,0 %</td><td>Objectif 36 % : −2 points</td></tr>
<tr><td>Taux de marge</td><td>Marge / coût d'achat HT × 100</td><td>658 920 / 1 279 080 = 51,5 %</td><td>Toujours supérieur au taux de marque pour une même vente</td></tr>
<tr><td>Panier moyen (équipements)</td><td>CA équipements / nombre d'affaires</td><td>1 632 000 / 34 = 48 000 €</td><td>Cohérent avec une offre type comme celle de PLO (46 400 € HT hors option)</td></tr>
<tr><td>Taux de remise moyen</td><td>Remises accordées / prix catalogue × 100</td><td>(1 776 000 − 1 632 000) / 1 776 000 = 144 000 / 1 776 000 = 8,1 %</td><td>Au-dessus du plafond de 7 %</td></tr>
<tr><td>Cycle de vente moyen</td><td>Moyenne des durées premier contact → commande</td><td>74 jours</td><td>14 jours de plus que l'objectif</td></tr>
<tr><td>Coût de la visite</td><td>Coût complet du poste / nombre de visites</td><td>90 000 / 312 = 288 € (288,46 €)</td><td>Chaque rendez-vous inutile coûte près de 300 €</td></tr>
<tr><td>Coût d'acquisition d'une affaire</td><td>Coût complet du poste / affaires signées</td><td>90 000 / 34 = 2 647 €</td><td>À rapprocher de la marge dégagée par affaire</td></tr>
<tr><td>CA par rendez-vous</td><td>CA total / rendez-vous</td><td>1 938 000 / 312 = 6 212 €</td><td>Indicateur de productivité commerciale</td></tr>
<tr><td>Ratio d'effort</td><td>Rendez-vous / affaires signées</td><td>312 / 34 = 9,2</td><td>Il faut environ 9 rendez-vous pour signer une affaire</td></tr>
</table>
<h3>Approfondissement : taux de marque et taux de marge</h3>
<p>Les deux taux se calculent à partir de la même marge, mais pas sur la même base. Pour une vente de 100 € HT achetée 64 € HT : marge = 36 € ; taux de marque = 36 / 100 = 36 % ; taux de marge = 36 / 64 = 56,25 %. La confusion entre les deux est une erreur fréquente : annoncer à sa directrice un « taux de marge de 34 % » alors qu'il s'agit du taux de marque fausse toute la discussion. Dans le bilan, précisez toujours la formule utilisée.</p>
<h3>Approfondissement : décomposer l'écart de marge</h3>
<p>La marge objectif était de 2 100 000 × 36 % = 756 000 €. La marge réalisée est de 658 920 €, soit un écart de −97 080 €. On peut le décomposer en deux effets :</p>
<ul>
<li><strong>Effet volume</strong> (on a vendu moins) : (1 938 000 − 2 100 000) × 36 % = −162 000 × 0,36 = <strong>−58 320 €</strong> ;</li>
<li><strong>Effet taux</strong> (on a vendu moins cher, avec plus de remises) : 1 938 000 × (34 % − 36 %) = 1 938 000 × (−0,02) = <strong>−38 760 €</strong>.</li>
</ul>
<p>Vérification : −58 320 − 38 760 = −97 080 €. Cette décomposition est précieuse en compte rendu : elle montre que 40 % environ de la perte de marge (38 760 / 97 080 = 39,9 %) vient de la politique de remise, donc d'un levier que Lucas maîtrise directement.</p>
<h3>Approfondissement : ce que coûtent les remises excessives</h3>
<p>Si Lucas avait respecté le plafond de 7 %, ses remises auraient été de 1 776 000 × 7 % = 124 320 €. Il a accordé 144 000 €, soit <strong>19 680 € de marge</strong> abandonnés au-delà de la politique commerciale. Ce montant représente plus de 68 visites au coût unitaire de 288 € (19 680 / 288 = 68,3) : l'argument est parlant lors d'un entretien avec la hiérarchie.</p>
<h3>Erreurs fréquentes</h3>
<ul>
<li>Oublier le hors taxe : tous les indicateurs commerciaux se calculent en HT. Le TTC n'intervient que pour la facture du client (TVA 20 % : 50 700 € HT donnent 60 840 € TTC).</li>
</ul>`,
    },
    {
      title: "6.2 – Analyser les écarts entre objectifs et réalisations et leurs causes",
      content: `<h3>La démarche d'analyse des écarts</h3>
<p>Constater un écart ne suffit pas ; il faut l'expliquer pour agir sur la bonne cause. La démarche se déroule en cinq étapes :</p>
<ol>
<li><strong>Mesurer</strong> l'écart en valeur et en pourcentage (réalisé − objectif) ;</li>
<li><strong>Qualifier</strong> son importance (seuil d'alerte) et son caractère ponctuel ou durable (comparaison avec les périodes précédentes) ;</li>
<li><strong>Décomposer</strong> l'écart (volume / prix, activité / efficacité, par segment de clientèle, par gamme de produits) ;</li>
<li><strong>Rechercher les causes</strong> avec des outils structurés (Ishikawa, Pareto, « 5 pourquoi ») et les <strong>vérifier</strong> par des données ;</li>
<li><strong>Décider des actions correctives</strong>, avec responsable, échéance et indicateur de suivi.</li>
</ol>
<h3>Décomposer l'écart d'affaires signées : activité ou efficacité ?</h3>
<p>Lucas devait signer 40 affaires ; il en a signé 34. L'objectif implicite reposait sur 100 devis transformés à 40 %. On peut isoler deux effets :</p>
<ul>
<li><strong>Effet activité</strong> : 4 devis de moins que prévu, au taux objectif de 40 % : −4 × 0,40 = <strong>−1,6 affaire</strong> ;</li>
<li><strong>Effet efficacité</strong> : sur les 96 devis réels, un taux de 35,4 % au lieu de 40 % : 96 × (0,354 − 0,40) = 96 × (−0,046) = <strong>−4,4 affaires</strong>.</li>
</ul>
<p>Vérification : −1,6 − 4,4 = −6 affaires. Conclusion : l'essentiel de l'écart vient de l'<strong>efficacité</strong> (transformation des devis), non de l'activité. Augmenter le nombre de rendez-vous ne réglerait qu'une petite partie du problème.</p>
<h3>Le diagramme d'Ishikawa (causes-effet)</h3>
<p>Le diagramme d'Ishikawa, ou diagramme en arêtes de poisson, classe les causes possibles d'un effet en grandes familles. La méthode des « 5 M » (Méthodes, Main-d'œuvre, Milieu, Matériel, Matière) s'adapte facilement au commerce. Elle s'utilise idéalement en groupe (réunion commerciale, ou en classe virtuelle sur un tableau blanc partagé), en séance de remue-méninges, avant de vérifier chaque cause.</p>
<h4>Effet étudié : « Taux de transformation des devis inférieur à l'objectif (35,4 % au lieu de 40 %) »</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille</th><th>Causes possibles identifiées</th><th>Donnée de vérification</th></tr>
<tr><td>Méthodes (façon de vendre)</td><td>Devis envoyés trop tard ; relances irrégulières ; coût global rarement chiffré ; décideur final rencontré tardivement</td><td>Délai moyen d'envoi du devis : 9 jours (objectif 5) ; 61 % des devis sans relance à J+8</td></tr>
<tr><td>Main-d'œuvre (compétences, disponibilité)</td><td>Temps de bureau insuffisant pour préparer les offres ; argumentation énergie peu maîtrisée sur la récupération de chaleur</td><td>Option récupération de chaleur proposée dans 22 % des devis seulement</td></tr>
<tr><td>Milieu (environnement)</td><td>Concurrent AirTech Distribution agressif sur les prix ; attentisme des industriels face au coût du crédit</td><td>19 devis perdus pour motif « prix » (voir Pareto)</td></tr>
<tr><td>Matériel (outils)</td><td>CRM incomplet ; absence d'un outil de chiffrage des économies d'énergie</td><td>38 % des opportunités sans date de clôture</td></tr>
<tr><td>Matière (offre, produits)</td><td>Délai de livraison des compresseurs 37 kW à 10 semaines ; prix catalogue supérieur à celui du concurrent</td><td>7 devis perdus pour motif « délai »</td></tr>
<tr><td>Mesure (indicateurs)</td><td>Motifs de perte mal renseignés ; pas de suivi du délai d'envoi des devis avant 2026</td><td>Champ « motif de perte » vide sur 9 % des affaires perdues en début d'année</td></tr>
</table>
<p>Le diagramme ne prouve rien : il ouvre des pistes. Chaque cause doit ensuite être <strong>confirmée par une donnée</strong>. Une cause non vérifiée reste une hypothèse.</p>
<h3>La méthode des « 5 pourquoi »</h3>
<p>Pour aller à la cause racine, on pose plusieurs fois la question « pourquoi ? » :</p>
<ol>
<li>Pourquoi perd-on des affaires sur le prix ? — Parce que le client compare notre prix d'achat à celui d'AirTech.</li>
<li>Pourquoi compare-t-il seulement le prix d'achat ? — Parce que notre offre ne présente pas le coût global sur 5 ans.</li>
<li>Pourquoi ne le présente-t-elle pas ? — Parce que le calcul des économies d'énergie prend du temps et n'est fait que sur les gros dossiers.</li>
<li>Pourquoi prend-il du temps ? — Parce qu'il n'existe pas de modèle de calcul standard et que les mesures de consommation ne sont pas faites systématiquement.</li>
<li>Pourquoi ne sont-elles pas faites ? — Parce que la campagne de mesure (enregistreur posé une semaine par Karim BENALI) n'est pas intégrée au processus de vente.</li>
</ol>
<p>Action corrective : intégrer la campagne de mesure et un modèle de calcul du coût global à toute affaire supérieure à 20 000 € HT.</p>
<h3>Le diagramme de Pareto (règle des 80/20)</h3>
<p>Le diagramme de Pareto classe les causes par ordre décroissant de fréquence (ou de valeur) et calcule les pourcentages cumulés. Il montre que quelques causes expliquent l'essentiel de l'effet : ce sont elles qu'il faut traiter en priorité.</p>
<h4>Motifs des 47 devis perdus de Lucas en 2026 (fictifs)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Motif de perte</th><th>Nombre</th><th>Part</th><th>Part cumulée</th></tr>
<tr><td>Prix (concurrent moins cher)</td><td>19</td><td>40,4 %</td><td>40,4 %</td></tr>
<tr><td>Projet reporté ou abandonné</td><td>11</td><td>23,4 %</td><td>63,8 %</td></tr>
<tr><td>Délai de livraison</td><td>7</td><td>14,9 %</td><td>78,7 %</td></tr>
<tr><td>Concurrent en place / relation</td><td>5</td><td>10,6 %</td><td>89,4 %</td></tr>
<tr><td>Offre technique inadaptée</td><td>3</td><td>6,4 %</td><td>95,7 %</td></tr>
<tr><td>Autre</td><td>2</td><td>4,3 %</td><td>100 %</td></tr>
<tr><td><strong>Total</strong></td><td><strong>47</strong></td><td><strong>100 %</strong></td><td></td></tr>
</table>
<p>Calculs : 19 / 47 = 40,4 % ; (19 + 11) / 47 = 30 / 47 = 63,8 % ; 37 / 47 = 78,7 % ; 42 / 47 = 89,4 % ; 45 / 47 = 95,7 %. Trois motifs (prix, report, délai) expliquent près de 80 % des pertes. Le plan d'actions doit donc les viser en priorité :</p>
<ul>
<li><strong>Prix</strong> : argumenter en coût global (consommation électrique, maintenance, pannes évitées) plutôt qu'en prix d'achat ; proposer un échelonnement ou une offre de location ; réserver les remises aux contreparties (durée de contrat, paiement, référence client).</li>
<li><strong>Report</strong> : mieux qualifier le calendrier et le budget dès la découverte (questionnement QQOQCCP) ; identifier l'événement déclencheur (panne, audit énergétique, extension) ; maintenir le contact par des relances à valeur ajoutée.</li>
<li><strong>Délai</strong> : obtenir du service achats d'HYDRALIS un stock tampon de deux compresseurs 37 kW ; proposer une solution de location temporaire pendant l'attente.</li>
</ul>
<blockquote><strong>À retenir.</strong> Écart mesuré → décomposé → causes recherchées (Ishikawa, 5 pourquoi) → causes hiérarchisées (Pareto) → causes vérifiées par des données → actions correctives ciblées sur les causes majeures.</blockquote>`,
    },
    {
      title: "6.3 – Analyser l'environnement : la matrice PESTEL du marché de l'air comprimé industriel",
      content: `<h3>Pourquoi analyser l'environnement ?</h3>
<p>Les résultats d'un technico-commercial ne dépendent pas seulement de son action. Le prix de l'énergie, la conjoncture industrielle, les règles applicables ou les innovations techniques modifient les besoins des clients et la pression concurrentielle. L'analyse de l'environnement permet de distinguer ce qui relève de sa performance personnelle de ce qui relève du marché, et surtout d'identifier les <strong>opportunités</strong> et les <strong>menaces</strong> qui alimenteront la matrice SWOT.</p>
<p>La matrice <strong>PESTEL</strong> passe en revue six familles de facteurs externes : <strong>P</strong>olitiques, <strong>É</strong>conomiques, <strong>S</strong>ocioculturels, <strong>T</strong>echnologiques, <strong>E</strong>nvironnementaux (écologiques) et <strong>L</strong>égaux. Elle porte sur le <strong>macro-environnement</strong>, c'est-à-dire sur des facteurs que l'entreprise ne contrôle pas.</p>
<h3>La méthode en cinq étapes</h3>
<ol>
<li><strong>Délimiter le champ</strong> : quel marché, quelle zone, quelle période ? Ici : l'air comprimé industriel pour les PME et ETI de l'Oise et du Val-d'Oise, à l'horizon de 2 à 3 ans.</li>
<li><strong>Collecter l'information</strong> : presse professionnelle, publications des organismes publics (ADEME, INSEE, Banque de France, chambres de commerce et d'industrie), syndicats professionnels, salons, informations remontées du terrain par les clients et les techniciens.</li>
<li><strong>Classer les facteurs</strong> dans les six familles, en restant factuel et en citant la source.</li>
<li><strong>Évaluer l'impact</strong> de chaque facteur sur l'activité (positif / négatif, faible / moyen / fort) et sa probabilité.</li>
<li><strong>Traduire</strong> chaque facteur important en opportunité ou en menace pour la SWOT.</li>
</ol>
<h3>PESTEL du marché de l'air comprimé industriel (secteur 60/95)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille</th><th>Facteurs observés</th><th>Impact sur l'activité de Lucas</th><th>O / M</th></tr>
<tr><td>Politique</td><td>Politiques publiques de décarbonation et d'efficacité énergétique de l'industrie ; dispositif des certificats d'économies d'énergie (CEE), qui peut financer une partie de certaines opérations d'efficacité énergétique (éligibilité à vérifier au cas par cas au moment de l'offre) ; aides régionales à l'investissement industriel</td><td>Fort, positif : le financement partiel réduit le reste à charge du client</td><td>O</td></tr>
<tr><td>Économique</td><td>Prix de l'électricité durablement plus élevé qu'avant 2021 ; coût du crédit qui pèse sur les décisions d'investissement ; conjoncture contrastée selon les filières (plasturgie sous pression, agroalimentaire et pharmacie plus stables)</td><td>Fort et ambivalent : les économies d'énergie deviennent un argument majeur, mais les projets sont plus souvent reportés</td><td>O et M</td></tr>
<tr><td>Socioculturel</td><td>Pénurie de techniciens de maintenance chez les clients ; attentes croissantes des salariés et des donneurs d'ordre en matière de responsabilité sociétale (RSE) ; sensibilité au bruit dans les ateliers</td><td>Moyen, positif : les clients externalisent davantage la maintenance (contrats Sérénité)</td><td>O</td></tr>
<tr><td>Technologique</td><td>Généralisation des compresseurs à variation de vitesse ; télésurveillance connectée (type Hydralis Connect) ; détection des fuites par ultrasons ; récupération de la chaleur de compression pour l'eau chaude ou le chauffage</td><td>Fort, positif : le parc ancien à vitesse fixe devient obsolète ; mais les concurrents proposent aussi ces technologies</td><td>O et M</td></tr>
<tr><td>Environnemental (écologique)</td><td>Objectifs de réduction des émissions de gaz à effet de serre ; démarches de management de l'énergie (norme ISO 50001) chez les ETI ; bilans carbone demandés par les donneurs d'ordre</td><td>Moyen à fort, positif : l'air comprimé est un poste énergivore connu, souvent cité dans les audits énergétiques</td><td>O</td></tr>
<tr><td>Légal</td><td>Réglementation des équipements sous pression (suivi en service des réservoirs : inspections et requalifications périodiques) ; exigences européennes d'écoconception des moteurs électriques ; généralisation de la facturation électronique (réception obligatoire pour toutes les entreprises depuis le 1er septembre 2026, émission obligatoire pour les PME en septembre 2027) ; règles de délais de paiement (article L441-10 du Code de commerce)</td><td>Moyen : la conformité réglementaire est un argument de service ; la facturation électronique impose d'adapter les processus administratifs</td><td>O et M</td></tr>
</table>
<p><strong>Remarque de méthode.</strong> La facturation électronique est un facteur légal qui concerne HYDRALIS en tant qu'entreprise ; il n'est pas propre au marché de l'air comprimé. Dans une PESTEL, on retient en priorité les facteurs qui modifient <strong>la demande</strong> ou <strong>la concurrence</strong> sur le marché étudié. Le jury appréciera que vous sachiez justifier vos choix.</p>
<h3>Chiffrer un facteur pour le rendre parlant</h3>
<p>Le facteur « prix de l'électricité » prend toute sa force quand on le traduit en euros pour le client. Pour PLASTIQUES DE L'OISE, l'économie d'énergie attendue du nouveau compresseur est estimée entre 21 000 et 38 000 kWh par an selon les hypothèses. Avec un prix retenu, à titre d'<strong>hypothèse</strong>, de 0,18 € HT/kWh :</p>
<ul>
<li>hypothèse basse : 21 000 × 0,18 = <strong>3 780 € HT par an</strong> ;</li>
<li>hypothèse haute : 38 000 × 0,18 = <strong>6 840 € HT par an</strong>.</li>
</ul>
<p>Si le prix de l'électricité augmentait de 10 % (0,198 € HT/kWh), l'économie basse passerait à 21 000 × 0,198 = 4 158 € HT par an. Présenter une fourchette et une analyse de sensibilité est plus honnête et plus convaincant qu'un chiffre unique.</p>
<blockquote><strong>En classe virtuelle.</strong> Par groupes de trois, en salle de sous-commission, chaque groupe complète une famille de la PESTEL pour le marché du fil rouge, puis la présente en 3 minutes en séance plénière. Le formateur consolide la matrice dans le document partagé.</blockquote>`,
    },
    {
      title: "6.4 – La matrice SWOT et le croisement stratégique : le support de l'entretien technique",
      content: `<h3>Rappel : ce qu'est une SWOT</h3>
<p>La matrice <strong>SWOT</strong> (<em>Strengths, Weaknesses, Opportunities, Threats</em>), en français <strong>FFOM</strong> (Forces, Faiblesses, Opportunités, Menaces), croise un diagnostic <strong>interne</strong> (forces et faiblesses, sur lesquelles l'entreprise ou le commercial peut agir) et un diagnostic <strong>externe</strong> (opportunités et menaces, issues de l'environnement : PESTEL, marché, concurrence). Elle n'est pas une fin en soi : elle sert à <strong>décider des axes stratégiques et du plan d'actions</strong>.</p>
<h3>La méthode complète en six étapes</h3>
<ol>
<li><strong>Définir le périmètre</strong> : de quoi fait-on la SWOT ? De l'entreprise entière, d'une gamme, ou, comme ici, de <strong>l'activité commerciale de Lucas MOREL sur le secteur Oise / Val-d'Oise</strong>. Un périmètre flou produit une matrice confuse.</li>
<li><strong>Collecter les faits</strong> : indicateurs du bilan (section 6.1), analyse des écarts (6.4), PESTEL (6.5), remontées du terrain, enquêtes de satisfaction, informations sur les concurrents.</li>
<li><strong>Remplir les quatre cases</strong> avec des éléments factuels, si possible chiffrés, et sans doublon (un même élément ne peut pas être à la fois une force et une faiblesse ; s'il est ambivalent, on le précise).</li>
<li><strong>Hiérarchiser</strong> : 4 à 6 éléments par case, classés par importance. Une SWOT de 40 lignes ne s'exploite pas.</li>
<li><strong>Croiser</strong> les cases pour dégager des options stratégiques (matrice TOWS).</li>
<li><strong>Traduire en axes et en actions</strong> : objectifs, actions, responsables, échéances, indicateurs.</li>
</ol>
<h3>SWOT de l'activité de Lucas MOREL – secteur 60/95 (fictive)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th></th><th>Positif</th><th>Négatif</th></tr>
<tr><td><strong>Interne</strong></td><td><strong>Forces</strong><br />F1. Offre complète et intégrée : compresseurs à variation de vitesse, sécheurs, réseaux aluminium, récupération de chaleur, contrat Sérénité, télésurveillance Hydralis Connect<br />F2. SAV réactif : astreinte 4 h, technicien attitré (Karim BENALI) ; taux de renouvellement des contrats Sérénité de 88 %<br />F3. Références locales solides dans la plasturgie, l'agroalimentaire et la pharmacie<br />F4. Panier moyen élevé (48 000 € HT) et 142 clients actifs dont 21 clients A<br />F5. Proximité géographique (agence de Villepinte à moins d'une heure de la plupart des clients)</td><td><strong>Faiblesses</strong><br />W1. Taux de transformation des devis de 35,4 % (objectif 40 %)<br />W2. Taux de remise moyen de 8,1 % (plafond 7 %) et taux de marque de 34 % (objectif 36 %)<br />W3. Cycle de vente de 74 jours (objectif 60) ; devis envoyés en 9 jours en moyenne<br />W4. Prix catalogue supérieur de 8 à 12 % à celui d'AirTech Distribution sur les compresseurs<br />W5. Délai de livraison des 37 kW de 10 semaines<br />W6. Prospection insuffisante et CRM incomplet (38 % des opportunités sans date de clôture)</td></tr>
<tr><td><strong>Externe</strong></td><td><strong>Opportunités</strong><br />O1. Prix de l'électricité élevé : les économies d'énergie deviennent un critère d'achat prioritaire<br />O2. Parc ancien de compresseurs à vitesse fixe de plus de 15 ans chez de nombreuses PME du secteur<br />O3. Financements possibles (CEE, aides régionales) qui réduisent le reste à charge<br />O4. Démarches RSE et bilans carbone exigés par les donneurs d'ordre<br />O5. Pénurie de techniciens chez les clients : demande croissante de maintenance externalisée<br />O6. Dynamisme des filières agroalimentaire et pharmacie dans le Val-d'Oise</td><td><strong>Menaces</strong><br />M1. AirTech Distribution agressif sur les prix d'achat<br />M2. Coût du crédit et attentisme : reports de projets (23,4 % des pertes en 2026)<br />M3. Fabricants vendant en direct aux ETI<br />M4. Fragilité de certaines filières clientes (plasturgie)<br />M5. Tension sur les délais d'approvisionnement des constructeurs<br />M6. Pénurie de techniciens également chez HYDRALIS, qui peut limiter la capacité de SAV</td></tr>
</table>
<h3>Le croisement SWOT (matrice TOWS) et les axes stratégiques</h3>
<p>Le croisement consiste à se demander, case par case, comment utiliser ses forces et corriger ses faiblesses face aux opportunités et aux menaces.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Croisement</th><th>Logique</th><th>Axes stratégiques proposés</th></tr>
<tr><td><strong>Forces × Opportunités</strong> (stratégie offensive)</td><td>Utiliser ses forces pour saisir les opportunités</td><td>Lancer une campagne « diagnostic énergie air comprimé » auprès des clients équipés de compresseurs à vitesse fixe de plus de 15 ans (F1, F2, O1, O2) ; vendre systématiquement l'offre globale avec récupération de chaleur et dossier de financement (F1, O3, O4)</td></tr>
<tr><td><strong>Forces × Menaces</strong> (stratégie de différenciation)</td><td>Utiliser ses forces pour neutraliser les menaces</td><td>Répondre à AirTech par le coût global sur 5 ans et la valeur du service (astreinte 4 h, télésurveillance) plutôt que par la remise (F2, M1) ; sécuriser les clients A par des contrats pluriannuels avant qu'un fabricant ne les approche en direct (F3, F4, M3)</td></tr>
<tr><td><strong>Faiblesses × Opportunités</strong> (stratégie d'amélioration)</td><td>Corriger ses faiblesses pour profiter des opportunités</td><td>Standardiser un modèle de calcul d'économies pour envoyer les devis en 5 jours (W3, O1) ; réserver un jour de prospection par quinzaine aux filières agroalimentaire et pharmacie du Val-d'Oise (W6, O6)</td></tr>
<tr><td><strong>Faiblesses × Menaces</strong> (stratégie défensive)</td><td>Réduire les faiblesses exposées aux menaces</td><td>Appliquer la règle « aucune concession sans contrepartie » et une grille de délégation de remise (W2, M1) ; négocier un stock tampon de compresseurs 37 kW et une offre de location temporaire (W5, M5) ; proposer une offre de location ou un échelonnement face aux reports (W4, M2)</td></tr>
</table>
<p>De ces croisements, Lucas retient <strong>trois axes</strong> pour 2027 : (1) <strong>vendre la performance énergétique</strong> plutôt que le matériel ; (2) <strong>protéger la marge</strong> par la discipline de négociation ; (3) <strong>développer le Val-d'Oise</strong> dans les filières stables.</p>
<h3>Présenter la SWOT lors de l'entretien technique (50 minutes)</h3>
<p>L'entretien technique du bloc 2 s'ouvre sur la présentation de votre matrice SWOT, suivie d'un questionnement par le jury. La présentation doit donc être courte, structurée et laisser de la place aux échanges. Une organisation conseillée (indicative, à adapter aux consignes reçues le jour de l'épreuve) :</p>
<ol>
<li><strong>Contexte en une minute</strong> : entreprise, marché, secteur, votre rôle, périmètre de la SWOT, période et sources.</li>
<li><strong>Diagnostic interne</strong> : forces et faiblesses, chacune appuyée par un fait ou un chiffre.</li>
<li><strong>Diagnostic externe</strong> : opportunités et menaces, issues de la PESTEL et de l'analyse concurrentielle.</li>
<li><strong>Croisement et axes stratégiques</strong> : 2 ou 3 axes clairement justifiés.</li>
<li><strong>Plan d'actions</strong> : actions, échéances, indicateurs de réussite.</li>
<li><strong>Conclusion</strong> : ce que vous retenez et ce que vous proposez à votre hiérarchie.</li>
</ol>
<h4>Les questions fréquentes du jury et la façon d'y répondre</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question possible</th><th>Ce que le jury vérifie</th><th>Piste de réponse</th></tr>
<tr><td>« Pourquoi le prix est-il une faiblesse et non une menace ? »</td><td>Distinction interne / externe</td><td>« Notre niveau de prix dépend de notre politique et de nos coûts : c'est interne. L'agressivité d'AirTech, elle, est externe : c'est la menace M1. »</td></tr>
<tr><td>« D'où viennent vos chiffres ? »</td><td>Fiabilité des sources</td><td>Citer le CRM, le tableau de bord, la période, la formule de calcul ; distinguer données mesurées et estimations.</td></tr>
<tr><td>« Quelle action mettriez-vous en œuvre en premier ? »</td><td>Capacité à prioriser</td><td>Choisir l'action la plus rentable et la plus rapide (ex. : règle de concession, qui protège la marge dès le mois suivant) et justifier par le Pareto ou l'effet taux.</td></tr>
<tr><td>« Comment mesurerez-vous le succès ? »</td><td>Lien avec le pilotage</td><td>Indicateur, valeur de départ, cible, échéance : « taux de remise de 8,1 % ramené à 7 % au 30 juin ».</td></tr>
<tr><td>« Que faites-vous si AirTech baisse encore ses prix ? »</td><td>Réflexion stratégique, sang-froid</td><td>Ne pas suivre aveuglément : segmenter (clients sensibles au prix / à la valeur), argumenter en coût global, proposer une offre d'entrée de gamme si la marge le permet, faire remonter l'information.</td></tr>
<tr><td>« Quelles limites voyez-vous à votre analyse ? »</td><td>Recul critique</td><td>Données d'une seule année, estimation des prix concurrents fondée sur les déclarations des clients, facteurs PESTEL susceptibles d'évoluer.</td></tr>
</table>
<blockquote><strong>Conseil pour l'épreuve.</strong> Le jury évalue votre <strong>raisonnement</strong> plus que la beauté de la matrice. Chaque élément doit pouvoir être justifié par un fait. Préparez une « réserve » de 3 ou 4 chiffres clés (CA, taux de transformation, taux de marque, motif principal de perte) que vous pourrez mobiliser en réponse aux questions. Si vous ne connaissez pas une réponse, dites-le et expliquez comment vous la trouveriez : c'est une attitude professionnelle.</blockquote>
`,
    },
    {
      title: "6.5 – Ajuster son plan d'actions commerciales : priorités, ciblage ABC, tournées et temps commercial",
      content: `<h3>Du diagnostic au plan d'actions corrigé</h3>
<p>Le plan d'actions commerciales (PAC) traduit les objectifs en actions concrètes. Après le bilan, il s'ajuste : on renforce ce qui fonctionne, on corrige ce qui ne fonctionne pas, on abandonne ce qui ne rapporte rien. Chaque action est formulée de manière <strong>SMART</strong> (spécifique, mesurable, atteignable, réaliste, temporellement définie).</p>
<h3>Fixer les priorités : la matrice impact / effort</h3>
<p>Toutes les actions n'ont pas la même valeur. On les classe selon leur <strong>impact</strong> attendu sur les résultats et l'<strong>effort</strong> qu'elles demandent :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Action envisagée par Lucas</th><th>Impact</th><th>Effort</th><th>Priorité</th></tr>
<tr><td>Grille de délégation de remise et règle « pas de concession sans contrepartie »</td><td>Fort (jusqu'à 19 680 € de marge par an)</td><td>Faible</td><td>1 – immédiate</td></tr>
<tr><td>Modèle standard de calcul du coût global et devis envoyés en 5 jours</td><td>Fort (taux de transformation, cycle)</td><td>Moyen</td><td>2 – sous un mois</td></tr>
<tr><td>Relances de devis à J+8 et J+21 programmées dans le CRM</td><td>Moyen</td><td>Faible</td><td>2 – sous un mois</td></tr>
<tr><td>Campagne « diagnostic énergie » auprès des clients à parc ancien</td><td>Fort</td><td>Fort</td><td>3 – trimestre</td></tr>
<tr><td>Salon régional de l'industrie</td><td>Incertain</td><td>Fort</td><td>4 – à évaluer</td></tr>
</table>
<h3>Le ciblage ABC du portefeuille</h3>
<p>La méthode ABC (inspirée de la loi de Pareto) classe les clients selon leur poids dans le chiffre d'affaires (ou mieux, dans la marge). Le portefeuille de Lucas (142 clients actifs, 1 938 000 € HT en 2026) se répartit ainsi :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Classe</th><th>Nombre de clients</th><th>Part des clients</th><th>Part du CA</th><th>CA HT 2026</th><th>CA moyen par client</th></tr>
<tr><td>A</td><td>21</td><td>14,8 %</td><td>62 %</td><td>1 201 560 €</td><td>57 217 €</td></tr>
<tr><td>B</td><td>42</td><td>29,6 %</td><td>27 %</td><td>523 260 €</td><td>12 459 €</td></tr>
<tr><td>C</td><td>79</td><td>55,6 %</td><td>11 %</td><td>213 180 €</td><td>2 698 €</td></tr>
<tr><td><strong>Total</strong></td><td><strong>142</strong></td><td><strong>100 %</strong></td><td><strong>100 %</strong></td><td><strong>1 938 000 €</strong></td><td><strong>13 648 €</strong></td></tr>
</table>
<p>Vérifications : 1 938 000 × 62 % = 1 201 560 € ; × 27 % = 523 260 € ; × 11 % = 213 180 € ; total 1 938 000 €. 21 / 142 = 14,8 % ; 1 201 560 / 21 = 57 217 €.</p>
<p><strong>Attention</strong> : le classement ABC sur le seul chiffre d'affaires d'une année est trompeur dans un métier où les équipements se renouvellent tous les 10 à 15 ans. Un client C en 2026 (qui n'a acheté que des pièces) peut devenir un client A en 2027 s'il remplace son compresseur. On complète donc le classement par le <strong>potentiel</strong> (âge du parc, consommation d'air, projets d'extension), ce qui donne une matrice « CA actuel / potentiel ». On peut aussi utiliser l'analyse <strong>RFM</strong> (récence, fréquence, montant) pour repérer les clients qui « décrochent ».</p>
<h3>Adapter la fréquence de visite à la valeur du client</h3>
<p>Le temps du commercial est la ressource la plus rare. Calculons la capacité de visite de Lucas : 46 semaines travaillées × 3 jours de terrain par semaine = 138 jours de terrain ; à 2,4 rendez-vous par jour en moyenne sur un secteur étendu, la capacité est de 138 × 2,4 = 331 rendez-vous par an. Les deux autres jours sont consacrés à la préparation des offres, aux relances, au CRM et aux réunions.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Cible</th><th>Fréquence de visite 2027</th><th>Calcul</th><th>Rendez-vous</th><th>Contacts complémentaires</th></tr>
<tr><td>Clients A (21)</td><td>6 visites par an</td><td>21 × 6</td><td>126</td><td>Point téléphonique mensuel, revue annuelle avec la direction du client</td></tr>
<tr><td>Clients B (42)</td><td>3 visites par an</td><td>42 × 3</td><td>126</td><td>Lettre d'information, appel trimestriel</td></tr>
<tr><td>Clients C (79)</td><td>1 visite tous les 2 ans environ</td><td>≈ 79 × 0,5</td><td>40</td><td>Visioconférence, e-mail, relais par le technicien lors des visites préventives</td></tr>
<tr><td>Prospects ciblés</td><td>Selon campagne</td><td>—</td><td>40</td><td>Prospection téléphonique et par e-mail en respectant les règles applicables</td></tr>
<tr><td><strong>Total</strong></td><td></td><td></td><td><strong>332</strong></td><td>Cohérent avec la capacité de 331</td></tr>
</table>
<p>Au coût de 288 € la visite, une visite chez un client C qui génère 2 698 € de CA annuel (dont environ un tiers de marge) n'est pas rentable si elle est répétée sans projet identifié. D'où l'intérêt de la visioconférence et du relais par le technicien SAV pour ces clients, sans les abandonner.</p>
<h3>Organiser les tournées</h3>
<p>Un secteur comme l'Oise et le Val-d'Oise impose de limiter les kilomètres improductifs :</p>
<ul>
<li><strong>Découper le secteur en zones</strong> (par exemple : bassin de Creil – Senlis ; Beauvais ; Compiègne – Noyon ; Cergy – Pontoise ; Est du Val-d'Oise) et affecter un jour de la semaine à chaque zone, en alternance.</li>
<li><strong>Construire la tournée autour des rendez-vous A</strong>, puis la compléter avec des clients B, des prospects de la même zone et des visites « opportunistes » (client C voisin, chantier en cours).</li>
<li><strong>Utiliser la cartographie du CRM</strong> pour visualiser clients et prospects et optimiser l'ordre de passage.</li>
<li><strong>Coordonner avec le SAV</strong> : connaître les dates des visites préventives de Karim BENALI permet de visiter un client au moment où une constatation technique (fuite, surconsommation) rend la discussion commerciale naturelle.</li>
</ul>
<h3>Analyser et rééquilibrer son temps commercial</h3>
<p>Une analyse de l'emploi du temps sur quatre semaines révèle souvent des écarts importants avec l'idéal. Celle de Lucas (fictive) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Activité</th><th>Temps constaté</th><th>Cible 2027</th><th>Action</th></tr>
<tr><td>Face-à-face client (visites)</td><td>31 %</td><td>35 %</td><td>Regrouper les rendez-vous par zone</td></tr>
<tr><td>Déplacements</td><td>24 %</td><td>20 %</td><td>Tournées par zone, visioconférence pour les clients C</td></tr>
<tr><td>Préparation des offres et chiffrage</td><td>18 %</td><td>15 %</td><td>Modèles de devis et de calcul d'économies</td></tr>
<tr><td>Prospection (téléphone, e-mail, réseaux)</td><td>6 %</td><td>10 %</td><td>Créneau fixe chaque mardi matin</td></tr>
<tr><td>Administratif, CRM, réunions</td><td>16 %</td><td>15 %</td><td>Saisie CRM sur mobile juste après chaque visite</td></tr>
<tr><td>Traitement de réclamations et litiges</td><td>5 %</td><td>5 %</td><td>Coordination avec le SAV</td></tr>
<tr><td><strong>Total</strong></td><td><strong>100 %</strong></td><td><strong>100 %</strong></td><td></td></tr>
</table>
<h3>Le plan d'actions ajusté : présentation type</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Axe</th><th>Action</th><th>Échéance</th><th>Indicateur de réussite</th></tr>
<tr><td>Protéger la marge</td><td>Grille de délégation de remise validée par Sandrine VIDAL ; journal des concessions dans le CRM</td><td>31 janvier</td><td>Taux de remise ≤ 7 % ; taux de marque ≥ 36 %</td></tr>
<tr><td>Vendre la performance énergétique</td><td>Mesure de consommation et coût global sur 5 ans dans toute offre &gt; 20 000 € HT</td><td>1er trimestre</td><td>Taux de transformation sur devis décidés ≥ 45 %</td></tr>
<tr><td>Raccourcir le cycle</td><td>Devis envoyé en 5 jours ; relances J+8 et J+21 automatiques</td><td>Février</td><td>Cycle moyen ≤ 60 jours</td></tr>
<tr><td>Développer le Val-d'Oise</td><td>40 rendez-vous de prospection dans l'agroalimentaire et la pharmacie</td><td>Année</td><td>8 nouveaux clients ; pipeline brut ≥ 3 × l'objectif trimestriel</td></tr>
</table>
<blockquote><strong>À retenir.</strong> Ajuster, c'est <strong>choisir</strong> : où mettre son temps (ABC + potentiel), comment l'organiser (tournées, créneaux fixes) et quelles actions lancer en premier (impact / effort). Toute action du plan est reliée à une cause identifiée dans le bilan et à un indicateur.</blockquote>`,
    },
    {
      title: "6.6 – Rendre compte : comptes rendus, reporting CRM, compte rendu mensuel et remontée d'informations terrain",
      content: `<h3>Pourquoi rendre compte ?</h3>
<p>Rendre compte permet à l'entreprise de piloter (prévisions, production, achats), de capitaliser l'information (le client appartient à l'entreprise, pas au commercial) et d'assurer la continuité (absence, changement de secteur). C'est aussi, pour le commercial, le moyen de faire valoir son travail et d'obtenir des arbitrages.</p>
<h3>Le compte rendu de visite et de négociation</h3>
<p>Il est saisi dans le CRM <strong>le jour même</strong>, en style factuel : <strong>contexte</strong> (date, interlocuteurs, objectif) ; <strong>faits et besoins</strong> (installation, consommation, mobiles SONCAS, budget, délai) ; <strong>déroulement</strong> (arguments, objections, concessions et contreparties, position atteinte par rapport au prix d'ouverture et au prix plancher) ; <strong>résultat</strong> ; <strong>prochaine étape</strong> datée et action interne demandée.</p>
<p><em>Exemple (fictif) :</em> « 18/03/2027 – PLO, Creil. Présents : Thierry LAMBERT (achats), Claire NGUYEN (maintenance). Objectif : négocier l'offre de 50 700 € HT. Objections : prix supérieur de 9 % à AirTech, délai de 10 semaines. Réponse : coût global sur 5 ans, économie de 3 780 à 6 840 € HT/an (hypothèse 0,18 € HT/kWh). Concession : récupération de chaleur à −15 % contre contrat Sérénité de 3 ans et paiement à 30 jours. Résultat : accord de principe à valider par Olivier BRUNEAU. Prochaine étape : rendez-vous le 25/03 ; demander au service achats un compresseur 37 kW en stock. »</p>
<h3>Le reporting CRM : données et règles</h3>
<ul>
<li>Saisie complète : comptes, contacts, visites, opportunités (montant, étape, probabilité, date de clôture), motifs de perte, concurrents rencontrés.</li>
<li><strong>Protection des données</strong> : le RGPD (règlement (UE) 2016/679) impose de ne collecter que des données adéquates et pertinentes (article 5), sur une base licite comme l'intérêt légitime pour la prospection entre professionnels (article 6), et de respecter le droit d'opposition (article 21). Le référentiel CNIL relatif à la gestion commerciale prévoit une conservation des données d'un prospect de 3 ans au plus à compter du dernier contact émanant de lui. Aucun jugement personnel déplacé sur une personne ne doit figurer dans un compte rendu.</li>
</ul>
<h3>Le compte rendu d'activité mensuel écrit</h3>
<p>Remis à Sandrine VIDAL, il tient sur deux pages au maximum :</p>
<ol>
<li><strong>Synthèse en trois lignes</strong> : le message essentiel du mois ;</li>
<li><strong>Tableau de bord</strong> : objectif, réalisé, écart, cumul depuis le début de l'année ;</li>
<li><strong>Faits marquants</strong> : affaires gagnées et perdues (avec motif), réclamations ;</li>
<li><strong>Pipeline</strong> : affaires à 60 % et plus, prévision pondérée du mois suivant ;</li>
<li><strong>Informations terrain</strong> : concurrence, prix, besoins nouveaux ;</li>
<li><strong>Actions</strong> réalisées et prévues, et <strong>demandes d'arbitrage</strong> (remise exceptionnelle, stock, appui technique).</li>
</ol>
<h3>Le compte rendu oral</h3>
<p>En point mensuel (10 à 15 minutes) ou en réunion commerciale (5 minutes par commercial), le compte rendu oral suit une règle simple : <strong>le message clé d'abord</strong>, puis les preuves, puis la demande. Exemple : « Le premier trimestre est à 86,7 % de l'objectif de CA, mais l'affaire PLO de 50 700 € HT devrait se conclure début avril. Ma priorité est le taux de remise, encore à 8,8 %. J'ai besoin de votre accord pour un stock tampon de deux compresseurs 37 kW : deux affaires ont été perdues ce trimestre à cause du délai. » Les mauvaises nouvelles s'annoncent sans les minimiser, accompagnées d'une proposition.</p>
<h3>La remontée d'informations terrain</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type d'information</th><th>Exemple (fictif)</th><th>Destinataire</th></tr>
<tr><td>Concurrence</td><td>AirTech inclut une extension de garantie à 5 ans sur les compresseurs de 30 à 45 kW</td><td>Direction commerciale, marketing</td></tr>
<tr><td>Prix</td><td>Écart de prix de 8 à 12 % constaté sur 6 offres comparées par des clients</td><td>Direction commerciale</td></tr>
<tr><td>Besoins nouveaux</td><td>Trois clients pharmaceutiques demandent un air comprimé exempt d'huile</td><td>Marketing, bureau d'études</td></tr>
<tr><td>Qualité / SAV</td><td>Pièce d'usure souvent indisponible, retardant les visites préventives</td><td>SAV, achats</td></tr>
</table>
<p>Une information utile est <strong>datée, sourcée, vérifiée</strong> et distingue le fait constaté de la rumeur. La collecte reste loyale : un commercial ne se procure jamais un document confidentiel d'un concurrent.</p>
<blockquote><strong>À retenir.</strong> Rendre compte, c'est transmettre la <strong>bonne information</strong>, à la <strong>bonne personne</strong>, au <strong>bon moment</strong>, sous une forme <strong>exploitable</strong>, dans le respect des règles de protection des données.</blockquote>`,
    },
    {
      title: "6.7 – Quiz de fin de chapitre",
      content: `<h3>Douze questions pour vérifier vos acquis</h3>
<p><strong>1.</strong> CA de 1 938 000 € HT pour un coût d'achat des ventes de 1 279 080 € HT. Le taux de marque est de :<br />A. 51,5 %<br />B. 34,0 %<br />C. 66,0 %<br />D. 36,0 %</p>
<p><strong>2.</strong> Avec les mêmes données, le taux de marge est de :<br />A. 34,0 %<br />B. 48,5 %<br />C. 51,5 %<br />D. 65,9 %</p>
<p><strong>3.</strong> 34 affaires gagnées, 47 perdues, 15 devis en cours. Le taux de transformation sur devis décidés est de :<br />A. 35,4 %<br />B. 42,0 %<br />C. 72,3 %<br />D. 26,6 %</p>
<p><strong>4.</strong> Une affaire de 150 000 € HT au stade « négociation » (probabilité 60 %) pèse dans la prévision pondérée :<br />A. 150 000 €<br />B. 60 000 €<br />C. 90 000 €<br />D. 15 000 €</p>
<p><strong>5.</strong> Un coût complet de 90 000 € par an pour 312 visites donne un coût de la visite d'environ :<br />A. 188 €<br />B. 288 €<br />C. 346 €<br />D. 2 647 €</p>
<p><strong>6.</strong> Le diagramme de Pareto sert principalement à :<br />A. classer les causes par familles (5 M)<br />B. hiérarchiser les causes pour traiter d'abord les plus fréquentes<br />C. calculer une prévision pondérée<br />D. croiser forces et opportunités</p>
<p><strong>7.</strong> « Le prix de l'électricité reste élevé » se place, dans la SWOT d'un vendeur de compresseurs économes, en :<br />A. Force<br />B. Faiblesse<br />C. Opportunité<br />D. Menace</p>
<p><strong>8.</strong> « Notre délai de livraison est de 10 semaines » est :<br />A. une menace, car il fait perdre des affaires<br />B. une faiblesse, car il relève de l'organisation interne<br />C. une opportunité<br />D. un facteur PESTEL légal</p>
<p><strong>9.</strong> Le croisement Faiblesses × Menaces conduit à une stratégie :<br />A. offensive<br />B. de différenciation<br />C. défensive<br />D. d'amélioration</p>
<p><strong>10.</strong> Selon le référentiel CNIL relatif à la gestion commerciale, les données d'un prospect sont conservées au plus :<br />A. 1 an après leur collecte<br />B. 3 ans à compter du dernier contact émanant du prospect<br />C. 5 ans après la dernière facture<br />D. sans limite tant qu'elles sont utiles</p>
<p><strong>11.</strong> Dans un compte rendu oral à sa directrice commerciale, il est recommandé de :<br />A. commencer par le détail de chaque visite<br />B. annoncer le message clé, puis les preuves, puis la demande<br />C. éviter de parler des affaires perdues<br />D. présenter le pipeline brut comme prévision de CA</p>
<p><strong>12.</strong> L'entretien technique du bloc 2 (50 minutes) repose sur :<br />A. un diaporama sur la gestion de la relation client<br />B. une négociation orale en face à face<br />C. la présentation d'une matrice SWOT puis un questionnement<br />D. une épreuve écrite de calcul commercial</p>
<h3>Corrigé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Marge = 658 920 € ; taux de marque = 658 920 / 1 938 000 = 34,0 %.</td></tr>
<tr><td>2</td><td>C</td><td>Taux de marge = 658 920 / 1 279 080 = 51,5 % (base : coût d'achat).</td></tr>
<tr><td>3</td><td>B</td><td>34 / (34 + 47) = 34 / 81 = 42,0 % ; 35,4 % est le taux sur devis émis.</td></tr>
<tr><td>4</td><td>C</td><td>150 000 × 0,60 = 90 000 €.</td></tr>
<tr><td>5</td><td>B</td><td>90 000 / 312 = 288,46 € ; 2 647 € est le coût par affaire signée.</td></tr>
<tr><td>6</td><td>B</td><td>Pareto classe par ordre décroissant avec cumul ; le classement par familles relève d'Ishikawa.</td></tr>
<tr><td>7</td><td>C</td><td>Facteur externe favorable : il renforce l'intérêt des économies d'énergie.</td></tr>
<tr><td>8</td><td>B</td><td>Le délai dépend de l'organisation d'HYDRALIS : facteur interne, donc faiblesse.</td></tr>
<tr><td>9</td><td>C</td><td>W × M : réduire les faiblesses exposées aux menaces.</td></tr>
<tr><td>10</td><td>B</td><td>3 ans au plus à compter du dernier contact émanant du prospect.</td></tr>
<tr><td>11</td><td>B</td><td>Message clé d'abord ; une mauvaise nouvelle s'annonce avec une proposition.</td></tr>
<tr><td>12</td><td>C</td><td>Le diaporama relève du questionnement à partir de productions (30 min) ; la négociation, de la mise en situation professionnelle.</td></tr>
</table>`,
    },
    {
      title: "6.8 – Cas pratique corrigé : le bilan du premier trimestre 2027 de Lucas MOREL",
      content: `<h3>Contexte (fil rouge fictif)</h3>
<p>Début avril 2027, Sandrine VIDAL, directrice commerciale d'HYDRALIS ÉQUIPEMENTS (entreprise fictive), demande à Lucas MOREL le bilan du premier trimestre du secteur Oise / Val-d'Oise. Données du CRM (fictives) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Donnée T1 2027</th><th>Objectif</th><th>Réalisé</th></tr>
<tr><td>Rendez-vous</td><td>83</td><td>76</td></tr>
<tr><td>Devis remis</td><td>25</td><td>24</td></tr>
<tr><td>Affaires signées / perdues / en cours</td><td>10 / — / —</td><td>8 / 11 / 5</td></tr>
<tr><td>CA HT (équipements / services)</td><td>540 000 €</td><td>468 000 € (392 000 € / 76 000 €)</td></tr>
<tr><td>Coût d'achat des ventes HT</td><td>—</td><td>313 560 €</td></tr>
<tr><td>Prix catalogue des équipements vendus</td><td>—</td><td>430 000 €</td></tr>
<tr><td>Taux de marque / taux de remise / cycle</td><td>36 % / ≤ 7 % / ≤ 60 j</td><td>à calculer / à calculer / 81 j</td></tr>
<tr><td>Coût complet du poste sur le trimestre</td><td>—</td><td>22 500 €</td></tr>
</table>
<p>Motifs des 11 pertes : prix 5, report 3, délai 2, autre 1. Pipeline au 31/03 : qualification (10 %) 300 000 € ; proposition (30 %) 240 000 € ; négociation (60 %) 150 000 €, dont PLO ; accord verbal (90 %) 60 000 €.</p>
<h3>Consigne</h3>
<ol>
<li>Calculez : taux de réalisation du CA, taux de transformation (devis émis et décidés), marge brute, taux de marque, taux de marge, panier moyen, taux de remise, coût de la visite.</li>
<li>Analysez les écarts de marge et de nombre d'affaires et identifiez les causes principales.</li>
<li>Calculez la prévision pondérée et commentez la couverture de l'objectif du T2 (540 000 €).</li>
<li>Proposez une SWOT synthétique (2 éléments par case) et deux axes issus du croisement.</li>
<li>Rédigez trois actions SMART et la synthèse du compte rendu oral à Sandrine VIDAL.</li>
</ol>
<h3>Corrigé</h3>
<h4>1. Indicateurs</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Calcul</th><th>Résultat</th></tr>
<tr><td>Taux de réalisation du CA</td><td>468 000 / 540 000</td><td>86,7 % (écart −72 000 €)</td></tr>
<tr><td>Transformation sur devis émis</td><td>8 / 24</td><td>33,3 %</td></tr>
<tr><td>Transformation sur devis décidés</td><td>8 / (8 + 11)</td><td>42,1 %</td></tr>
<tr><td>Marge brute</td><td>468 000 − 313 560</td><td>154 440 €</td></tr>
<tr><td>Taux de marque</td><td>154 440 / 468 000</td><td>33,0 %</td></tr>
<tr><td>Taux de marge</td><td>154 440 / 313 560</td><td>49,3 %</td></tr>
<tr><td>Panier moyen équipement</td><td>392 000 / 8</td><td>49 000 €</td></tr>
<tr><td>Taux de remise</td><td>(430 000 − 392 000) / 430 000</td><td>8,8 %</td></tr>
<tr><td>Coût de la visite</td><td>22 500 / 76</td><td>296 €</td></tr>
</table>
<h4>2. Écarts et causes</h4>
<p>Marge objectif : 540 000 × 36 % = 194 400 € ; réalisée : 154 440 € ; écart : −39 960 €. Effet volume : −72 000 × 0,36 = −25 920 € ; effet taux : 468 000 × (−0,03) = −14 040 € ; total −39 960 €. Affaires : objectif 10 sur 25 devis (40 %). Effet activité : −1 × 0,40 = −0,4 ; effet efficacité : 24 × (0,333 − 0,40) = −1,6 ; total −2. L'activité est conforme (devis à 96 % de l'objectif) : l'écart vient de l'efficacité et des remises. Pareto des pertes : prix 5 / 11 = 45,5 % ; avec le report 72,7 % ; avec le délai 90,9 %. Causes : remises sans contrepartie, coût global peu présenté, délai des compresseurs, cycle de 81 jours.</p>
<h4>3. Prévision pondérée</h4>
<p>300 000 × 0,10 + 240 000 × 0,30 + 150 000 × 0,60 + 60 000 × 0,90 = 30 000 + 72 000 + 90 000 + 54 000 = <strong>246 000 €</strong>. Avec environ 76 000 € de services récurrents, la prévision atteint environ 322 000 €, loin des 540 000 €. Couverture brute : 750 000 / 540 000 = 1,39, sous la règle interne de 3 : la prospection doit être relancée sans attendre.</p>
<h4>4. SWOT et croisement</h4>
<p><strong>Forces</strong> : offre globale avec services ; panier moyen de 49 000 €. <strong>Faiblesses</strong> : taux de remise de 8,8 % ; cycle de 81 jours. <strong>Opportunités</strong> : prix de l'électricité élevé ; parc ancien à vitesse fixe. <strong>Menaces</strong> : AirTech agressif sur les prix ; reports de projets. Axes : (F × O) campagne « diagnostic énergie » chez les clients à parc ancien ; (W × M) discipline de concession et argumentation en coût global face à AirTech.</p>
<h4>5. Actions SMART et compte rendu oral</h4>
<ul>
<li>Ramener le taux de remise de 8,8 % à 7 % au 30 juin grâce à la grille de délégation et au journal des concessions.</li>
<li>Envoyer 100 % des devis en 5 jours avec un calcul de coût global dès fin avril, pour un cycle ≤ 65 jours au T2.</li>
<li>Réaliser 15 rendez-vous de prospection au T2 pour porter le pipeline brut à 1 200 000 € au 30 juin.</li>
</ul>
<p><em>Synthèse orale :</em> « Le trimestre est à 86,7 % de l'objectif de CA et la marge perd 39 960 €, dont 14 040 € dus aux remises. Mon activité est conforme ; ma priorité est la transformation et la discipline de prix. Le pipeline pondéré de 246 000 € ne couvre pas le T2 : je relance la prospection. Je vous demande un stock tampon de deux compresseurs 37 kW. »</p>
<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Points</th><th>Critères</th></tr>
<tr><td>1</td><td>5</td><td>Formules exactes, résultats justes, distinction taux de marque / taux de marge</td></tr>
<tr><td>2</td><td>4</td><td>Décomposition chiffrée, causes hiérarchisées et justifiées</td></tr>
<tr><td>3</td><td>2</td><td>Pondération juste, commentaire de couverture</td></tr>
<tr><td>4</td><td>4</td><td>Interne / externe respecté, croisement pertinent</td></tr>
<tr><td>5</td><td>5</td><td>Actions SMART reliées aux causes, synthèse orale claire</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td><td></td></tr>
</table>
<h3>Ce que le formateur évaluera</h3>
<ul>
<li>L'exactitude des calculs et la présence des formules ;</li>
<li>La capacité à expliquer un écart par des causes vérifiées ;</li>
<li>La rigueur de la SWOT (interne / externe) et la qualité du croisement, en vue de l'entretien technique ;</li>
<li>Des actions concrètes, mesurables et datées ;</li>
<li>Un compte rendu clair, honnête et assorti de propositions.</li>
</ul>`,
    },
  ],
};
