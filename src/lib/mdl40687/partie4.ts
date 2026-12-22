import type { CourseChapter } from "../courseContent";

export const MDL40687_PARTIE4: CourseChapter[] = [
  {
    title: "Chapitre 7 – BC03 (2/2) : amélioration continue, démarche RSE et coordination d'une petite équipe logistique",
    description: "Mesurer la performance d'une activité logistique avec des indicateurs justes, utiliser les outils de l'amélioration continue, proposer et chiffrer un axe d'amélioration inscrit dans une démarche de responsabilité sociétale des entreprises (RSE), puis coordonner au quotidien une petite équipe de 4 à 10 personnes. Ce chapitre prépare directement l'épreuve écrite E22 (bloc 3) et s'appuie sur le fil rouge ALPIDIS LOGISTIQUE.",
    sections: [
      {
        title: "7.1 – Les indicateurs de performance logistique : définir, calculer, interpréter",
        content: `
<h3>Pourquoi mesurer ?</h3>
<p>Un indicateur clé de performance (KPI, <em>key performance indicator</em>) est une donnée chiffrée, toujours calculée de la même façon, qui compare un résultat à un objectif. Il remplace les impressions par des faits. Il a une formule écrite, une source de données (WMS, pointage, registre des accidents), une fréquence de calcul, un responsable et une cible.</p>
<p>Les exemples de ce chapitre se déroulent chez <strong>ALPIDIS LOGISTIQUE (entreprise fictive)</strong>, prestataire logistique multi-clients installé sur une plateforme de 22 000 m² à Saint-Quentin-Fallavier (Isère), 92 salariés, 14 quais, 21 000 emplacements palettes, WMS « LogiFlex ».</p>

<h3>Les indicateurs à connaître et leurs formules</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Formule</th><th>Exemple chiffré ALPIDIS</th><th>Lecture</th></tr>
<tr><td>Productivité de préparation</td><td>Nombre de lignes préparées ÷ nombre d'heures travaillées</td><td>Zone e-commerce CAPSANTÉ : 4 800 lignes en 40 heures = <strong>120 lignes/heure</strong></td><td>Plus c'est élevé, mieux c'est, à condition que la qualité suive</td></tr>
<tr><td>Taux d'erreur de préparation</td><td>(Commandes erronées ÷ commandes expédiées) × 100</td><td>18 commandes erronées sur 2 400 = <strong>0,75 %</strong></td><td>Plus c'est bas, mieux c'est ; une erreur coûte un retour, une réexpédition et un client mécontent</td></tr>
<tr><td>Taux de service</td><td>(Commandes livrées complètes, conformes et dans les délais ÷ commandes totales) × 100</td><td>2 352 commandes parfaites sur 2 400 = <strong>98 %</strong></td><td>Proche de l'OTIF (<em>on time in full</em>, à l'heure et complet)</td></tr>
<tr><td>Délai de mise à disposition</td><td>Heure de disponibilité en stock dans le WMS − heure d'arrivée du camion à quai</td><td>Camion BRICO-ALPES arrivé à 7 h 10, palettes disponibles à 10 h 30 : <strong>3 h 20</strong></td><td>Mesure la réactivité de la réception</td></tr>
<tr><td>Taux de remplissage d'un camion</td><td>(Palettes chargées ÷ capacité en palettes) × 100</td><td>Semi-remorque de 33 palettes Europe chargée de 28 palettes : 28 ÷ 33 = <strong>84,8 %</strong></td><td>Un camion mal rempli coûte cher et émet du CO2 pour rien</td></tr>
</table>

<h3>Interpréter un indicateur</h3>
<p>Un chiffre isolé ne dit rien : on le compare <strong>à l'objectif</strong> (le contrat CAPSANTÉ prévoit par exemple un taux d'erreur maximal de 0,5 %), <strong>à la période précédente</strong> (tendance) et parfois <strong>à un autre site</strong>. On croise aussi les indicateurs : une productivité qui monte avec le taux d'erreur signale une équipe qui va trop vite.</p>
`,
      },
      {
        title: "7.2 – Indicateurs de coûts et de sécurité au travail",
        content: `
<h3>Les coûts logistiques</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur de coût</th><th>Formule</th><th>Exemple ALPIDIS</th></tr>
<tr><td>Coût de préparation par commande</td><td>Coût total de la préparation ÷ nombre de commandes préparées</td><td>480 heures × 30 € (coût horaire chargé) = 14 400 € pour 12 000 commandes : <strong>1,20 € par commande</strong></td></tr>
<tr><td>Coût de transport par palette livrée</td><td>Coût de la tournée ÷ palettes livrées</td><td>Tournée du porteur 19 t vers 6 magasins BRICO-ALPES : 540 € pour 18 palettes = <strong>30 € par palette</strong></td></tr>
</table>

<h3>Les indicateurs de santé et de sécurité au travail</h3>
<p>La logistique est un secteur où les accidents du travail sont fréquents : manutentions manuelles, chutes de plain-pied, heurts entre piétons et chariots, chutes de charges. Deux taux normalisés sont utilisés :</p>
<ul>
<li><strong>Taux de fréquence (TF)</strong> = nombre d'accidents avec arrêt × 1 000 000 ÷ nombre d'heures travaillées. Il indique combien d'accidents avec arrêt surviennent pour un million d'heures de travail.</li>
<li><strong>Taux de gravité (TG)</strong> = nombre de jours d'arrêt × 1 000 ÷ nombre d'heures travaillées. Il indique combien de journées sont perdues pour mille heures de travail.</li>
</ul>
<p><strong>Exemple :</strong> en un an, les salariés d'ALPIDIS ont travaillé 145 000 heures ; on a enregistré 3 accidents avec arrêt totalisant 58 jours d'arrêt.</p>
<ul>
<li>TF = 3 × 1 000 000 ÷ 145 000 = <strong>20,7</strong> (arrondi au dixième) ;</li>
<li>TG = 58 × 1 000 ÷ 145 000 = <strong>0,40</strong>.</li>
</ul>
`,
      },
      {
        title: "7.3 – Les outils de résolution de problèmes : PDCA, kaizen, QQOQCP, Ishikawa, Pareto",
        content: `
<h3>La roue de Deming (PDCA)</h3>
<p>L'amélioration continue repose sur un cycle en quatre temps, que l'on répète sans fin :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Ce que l'on fait</th><th>Exemple : erreurs de préparation CAPSANTÉ</th></tr>
<tr><td><strong>P</strong>lan (planifier)</td><td>Décrire le problème, mesurer, chercher les causes, fixer un objectif et un plan d'actions</td><td>Taux d'erreur de 1,1 % pour un objectif de 0,5 % ; analyse des causes ; objectif : revenir sous 0,5 % en 6 semaines</td></tr>
<tr><td><strong>D</strong>o (faire)</td><td>Mettre en œuvre les actions, souvent d'abord à petite échelle (test)</td><td>Double contrôle par scan du lot sur une allée pilote ; formation des intérimaires</td></tr>
<tr><td><strong>C</strong>heck (vérifier)</td><td>Mesurer les résultats et les comparer à l'objectif</td><td>Après 3 semaines, l'allée pilote est à 0,3 %</td></tr>
<tr><td><strong>A</strong>ct (agir, standardiser)</td><td>Généraliser ce qui marche, corriger ce qui ne marche pas, puis repartir sur un nouveau cycle</td><td>Extension à toute la zone, mise à jour du mode opératoire, nouveau cycle sur les ruptures de colis</td></tr>
</table>

<h3>Le kaizen</h3>
<p>Kaizen est un mot japonais qui signifie « changement pour le mieux » : une démarche d'<strong>améliorations petites, nombreuses et continues</strong>, proposées par ceux qui font le travail. Chez ALPIDIS, Lucas MARTIN, apprenti, a ainsi proposé de rapprocher le dérouleur de film étirable des postes d'emballage, ce qui a supprimé des allers-retours.</p>

<h3>Le QQOQCP : bien poser le problème</h3>
<p>Avant de chercher les causes, on décrit le problème avec six questions : <strong>Qui ?</strong> (qui est concerné, qui l'a constaté), <strong>Quoi ?</strong> (de quoi s'agit-il exactement), <strong>Où ?</strong> (zone, allée, quai), <strong>Quand ?</strong> (depuis quand, à quel moment de la journée), <strong>Comment ?</strong> (comment cela se manifeste, avec quelle fréquence), <strong>Pourquoi ?</strong> (pourquoi est-ce un problème, quel enjeu). Certains ajoutent <strong>Combien ?</strong> (QQOQCCP) pour chiffrer.</p>

<h3>Le diagramme d'Ishikawa (5M)</h3>
<p>Appelé aussi diagramme causes-effet ou « arête de poisson », il classe les causes possibles d'un effet en cinq familles :</p>
<ul>
<li><strong>Main-d'œuvre</strong> : intérimaires non formés au FEFO, fatigue en fin de poste ;</li>
<li><strong>Matériel</strong> (ou machines) : terminal RF qui n'affiche pas la date de péremption, lecteur défectueux ;</li>
<li><strong>Méthode</strong> : mode opératoire qui ne demande pas de scanner le lot, réapprovisionnement qui pose le nouveau lot devant l'ancien ;</li>
<li><strong>Matière</strong> : étiquettes de lot trop petites, cartons de lots différents presque identiques ;</li>
<li><strong>Milieu</strong> : éclairage insuffisant dans l'allée P4, bruit, encombrement.</li>
</ul>
<p>On recherche ensuite, parmi les causes listées, celles qui sont vérifiées par les faits, puis on agit en priorité sur les causes racines. La méthode des « 5 pourquoi » (se demander cinq fois de suite « pourquoi ? ») aide à remonter jusqu'à la cause profonde.</p>

<h3>Le diagramme de Pareto</h3>
<p>Le principe de Pareto (dit « des 80/20 ») constate qu'une minorité de causes explique souvent la majorité des effets. On classe les causes par ordre décroissant, on calcule les pourcentages cumulés et on agit d'abord sur les premières.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type d'erreur (trimestre)</th><th>Nombre</th><th>%</th><th>% cumulé</th></tr>
<tr><td>Mauvaise référence</td><td>54</td><td>45,0 %</td><td>45,0 %</td></tr>
<tr><td>Mauvaise quantité</td><td>30</td><td>25,0 %</td><td>70,0 %</td></tr>
<tr><td>Mauvais lot</td><td>18</td><td>15,0 %</td><td>85,0 %</td></tr>
<tr><td>Colis endommagé</td><td>10</td><td>8,3 %</td><td>93,3 %</td></tr>
<tr><td>Erreur d'étiquette</td><td>8</td><td>6,7 %</td><td>100,0 %</td></tr>
<tr><td><strong>Total</strong></td><td><strong>120</strong></td><td><strong>100 %</strong></td><td></td></tr>
</table>
<p><strong>Conclusion :</strong> deux causes sur cinq (mauvaise référence et mauvaise quantité) représentent 70 % des erreurs. C'est là qu'il faut agir d'abord (contrôle par scan de chaque article, affichage de la quantité en gros caractères sur le terminal). La même logique est utilisée en gestion des stocks avec l'analyse ABC.</p>
`,
      },
      {
        title: "7.4 – Lean, 5S, VSM et chasse aux gaspillages",
        content: `
<h3>Le lean management</h3>
<p>Le lean, né dans l'industrie automobile japonaise (système de production de Toyota), repose sur une idée : <strong>tout ce qui n'apporte pas de valeur au client est un gaspillage</strong> (<em>muda</em>) à réduire. Le client paie pour recevoir le bon produit, en bon état, au bon moment, pas pour qu'une palette soit déplacée trois fois.</p>

<h3>Les gaspillages appliqués à l'entrepôt</h3>
<p>On en distingue classiquement sept, plus un huitième souvent ajouté : <strong>surproduction</strong> (préparer trop tôt des palettes qui encombrent le quai), <strong>attentes</strong> (préparateur qui attend un réapprovisionnement, camion qui attend à quai), <strong>transports inutiles</strong> (palette posée en zone tampon puis redéplacée), <strong>traitements inutiles</strong> (ressaisir une information déjà scannée), <strong>stocks excessifs</strong> (références dormantes aux meilleurs emplacements), <strong>mouvements inutiles</strong> (se baisser, marcher pour chercher un outil), <strong>défauts</strong> (erreurs, casse, retours) et <strong>compétences inexploitées</strong> (idées des opérateurs jamais écoutées).</p>

<h3>Les 5S</h3>
<p>Méthode d'organisation du poste et de l'espace de travail, en cinq étapes portant des noms japonais :</p>
<ol>
<li><strong>Seiri – Trier</strong> : éliminer ce qui est inutile (vieux supports, étiquettes obsolètes, palettes cassées).</li>
<li><strong>Seiton – Ranger</strong> : « une place pour chaque chose et chaque chose à sa place » ; marquage au sol, tableaux d'outils avec silhouettes.</li>
<li><strong>Seiso – Nettoyer</strong> : nettoyer, c'est aussi inspecter (une fuite d'huile sous un chariot se voit sur un sol propre).</li>
<li><strong>Seiketsu – Standardiser</strong> : écrire les règles, photos « état de référence », planning de nettoyage.</li>
<li><strong>Shitsuke – Respecter (maintenir)</strong> : faire vivre les règles dans la durée, audits 5S réguliers.</li>
</ol>

<h3>La VSM (cartographie de la chaîne de valeur)</h3>
<p>La VSM (<em>value stream mapping</em>) est un schéma de bout en bout d'un flux, de l'arrivée de la marchandise à son départ, qui fait apparaître pour chaque étape le temps de traitement et les temps d'attente entre les étapes. On compare ensuite le <strong>temps total de traversée</strong> (<em>lead time</em>) au <strong>temps à valeur ajoutée</strong>.</p>
<p><strong>Exemple :</strong> une palette BRICO-ALPES met 3 h 20 (200 minutes) entre l'arrivée du camion et sa disponibilité en stock. Les opérations réelles (déchargement 4 min, contrôle 6 min, étiquetage SSCC 2 min, mise en stock 8 min) durent 20 minutes. Les 180 minutes restantes sont de l'attente (attente du contrôleur, attente d'un cariste, attente de saisie). Le temps utile ne représente que 20 ÷ 200 = 10 % du temps total : c'est sur les attentes qu'il faut agir en priorité.</p>
`,
      },
      {
        title: "7.5 – La RSE : définition, norme ISO 26000 et trois piliers",
        content: `
<h3>Définition</h3>
<p>La responsabilité sociétale des entreprises (RSE) désigne la manière dont une organisation prend en compte, volontairement et au-delà de ses obligations, les effets de ses activités sur la société et l'environnement : être performante tout en respectant les personnes et la planète (développement durable).</p>

<h3>Les trois piliers</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Pilier</th><th>Objectif</th><th>Exemples en logistique</th></tr>
<tr><td><strong>Économique</strong></td><td>Assurer la rentabilité et la pérennité de l'entreprise, la satisfaction des clients, des relations loyales avec les fournisseurs</td><td>Réduire les coûts d'emballage, mieux remplir les camions, payer les sous-traitants dans les délais</td></tr>
<tr><td><strong>Social</strong> (sociétal)</td><td>Protéger la santé et la sécurité des salariés, développer leurs compétences, favoriser l'inclusion et le dialogue</td><td>Prévention des troubles musculosquelettiques (TMS), formation, accueil de personnes en situation de handicap, emploi local</td></tr>
<tr><td><strong>Environnemental</strong></td><td>Réduire les consommations de ressources, les déchets, les pollutions et les émissions de gaz à effet de serre</td><td>Tri des déchets, éclairage LED, emballages réduits, transport décarboné</td></tr>
</table>

<h3>La norme ISO 26000</h3>
<p>Publiée en 2010, la norme internationale ISO 26000 donne des <strong>lignes directrices</strong> pour la responsabilité sociétale. Elle n'est <strong>pas certifiable</strong> : une entreprise ne peut pas être « certifiée ISO 26000 », elle peut seulement s'en inspirer ou faire évaluer sa démarche. Elle organise la RSE autour de <strong>7 questions centrales</strong> :</p>
<ol>
<li><strong>Gouvernance de l'organisation</strong> : comité RSE présidé par Marc VIDAL (directeur de site), objectifs RSE dans le plan annuel ;</li>
<li><strong>Droits de l'Homme</strong> : refus de toute discrimination, vigilance sur les fournisseurs ;</li>
<li><strong>Relations et conditions de travail</strong> : santé-sécurité, formation, dialogue social ;</li>
<li><strong>L'environnement</strong> : énergie, déchets, emballages, transport ;</li>
<li><strong>Loyauté des pratiques</strong> : lutte contre la corruption, achats responsables ;</li>
<li><strong>Questions relatives aux consommateurs</strong> : traçabilité des lots, rappels de produits (RappelConso), protection des données ;</li>
<li><strong>Communautés et développement local</strong> : recrutement local, accueil d'apprentis, relations avec les riverains.</li>
</ol>
`,
      },
      {
        title: "7.6 – RSE environnementale : emballages, déchets, énergie et transport",
        content: `
<h3>Emballages et loi AGEC</h3>
<p>La loi n° 2020-105 du 10 février 2020 relative à la lutte contre le gaspillage et à l'économie circulaire (loi AGEC) vise à réduire les déchets, sortir progressivement du plastique à usage unique, développer le réemploi et le recyclage. Elle renforce la <strong>responsabilité élargie du producteur</strong> (REP) : qui met un emballage sur le marché finance sa fin de vie. Les échéances évoluent par décret : vérifiez-les sur les sites officiels. En entrepôt, on peut <strong>réduire</strong> (carton à la taille du produit, film étirable pré-étiré plus fin), <strong>substituer</strong> (calage papier recyclé au lieu de bulles plastiques), <strong>réemployer</strong> (bacs réutilisables pour MÉCAVALLÉE, palettes EPAL échangées) et <strong>recycler</strong> (cartons et films collectés séparément).</p>

<h3>Déchets et tri</h3>
<p>Les entreprises ont l'obligation de trier à la source plusieurs flux de déchets (au minimum papier-carton, métal, plastique, verre et bois) ainsi que leurs biodéchets, selon la réglementation en vigueur. Le producteur du déchet en reste responsable jusqu'à son élimination ou sa valorisation finale ; il doit pouvoir le prouver (registre des déchets, bordereaux de suivi pour les déchets dangereux comme les batteries ou les aérosols endommagés de la cellule marchandises dangereuses).</p>

<h3>Énergie, décret tertiaire et éclairage LED</h3>
<p>Le <strong>décret tertiaire</strong> impose aux bâtiments à usage tertiaire de plus de 1 000 m² (les entrepôts sont concernés) de réduire leur consommation d'énergie finale par rapport à une année de référence : <strong>−40 % en 2030, −50 % en 2040, −60 % en 2050</strong>. Les consommations sont déclarées chaque année sur une plateforme numérique de l'ADEME (OPERAT).</p>
<p>Dans un entrepôt, l'éclairage, le chauffage des bureaux et la charge des batteries des chariots sont les principaux postes. Le passage à l'<strong>éclairage LED</strong> avec détecteurs de présence par allée est souvent l'action la plus rentable.</p>
<p><strong>Exemple chiffré :</strong> ALPIDIS remplace 400 luminaires de 250 W par des luminaires LED de 120 W, allumés 4 000 heures par an.</p>
<ul>
<li>Puissance économisée : (250 − 120) × 400 = 52 000 W = 52 kW ;</li>
<li>Énergie économisée : 52 kW × 4 000 h = 208 000 kWh par an ;</li>
<li>Économie financière, à 0,18 € le kWh : 208 000 × 0,18 = <strong>37 440 € par an</strong> ;</li>
<li>Investissement : 400 × 300 € = 120 000 € ; temps de retour : 120 000 ÷ 37 440 = <strong>3,2 ans</strong> environ.</li>
</ul>

<h3>Le bilan des émissions de gaz à effet de serre</h3>
<p>Le bilan d'émissions de gaz à effet de serre (BEGES) mesure les émissions en trois périmètres : <strong>scope 1</strong>, émissions directes (carburant des porteurs, chauffage au gaz) ; <strong>scope 2</strong>, électricité achetée ; <strong>scope 3</strong>, autres émissions indirectes (transport sous-traité, emballages achetés, trajets domicile-travail). Il est obligatoire pour les entreprises de plus de 500 salariés en métropole ; ALPIDIS (92 salariés) peut le réaliser volontairement, comme le demandent de plus en plus ses clients.</p>

<h3>Transport : EVE / Objectif CO2, report modal, mutualisation</h3>
<ul>
<li><strong>Programme EVE</strong> (Engagements volontaires pour l'environnement) porté par l'ADEME et les organisations professionnelles : il comprend notamment la charte et le label <strong>Objectif CO2</strong> pour les transporteurs, qui s'engagent sur un plan d'actions de réduction de leurs émissions (écoconduite, véhicules plus sobres, carburants alternatifs, meilleur remplissage), et une démarche équivalente pour les chargeurs.</li>
<li><strong>Report modal</strong> : faire passer une partie des flux de la route vers le rail ou le fleuve (proximité de la gare de triage de Saint-Quentin-Fallavier, axe Rhône-Saône), avec un transport routier limité aux premiers et derniers kilomètres. La fiche du diplôme cite aussi la cyclo-logistique en ville.</li>
<li><strong>Mutualisation</strong> : regrouper dans un même camion les marchandises de plusieurs clients allant vers la même zone. Un camion rempli à 95 % au lieu de 60 % divise presque par deux les émissions par palette transportée.</li>
<li><strong>Optimisation des tournées</strong> : moins de kilomètres à vide, regroupement des livraisons, écoconduite des chauffeurs des deux porteurs de 19 t.</li>
</ul>
`,
      },
      {
        title: "7.7 – RSE sociale : santé-sécurité, inclusion, ergonomie, cobotique, robotisation et IA",
        content: `
<h3>Santé et sécurité : le premier devoir</h3>
<p>L'employeur a une obligation de sécurité envers ses salariés. Il évalue les risques dans le <strong>document unique d'évaluation des risques professionnels</strong> (DUERP, art. R4121-1 du Code du travail) et applique les <strong>neuf principes généraux de prévention</strong> (art. L4121-2), le premier étant d'éviter les risques. En logistique, les priorités sont les manutentions, la coactivité piétons-chariots, les chutes et les marchandises dangereuses.</p>

<h3>Ergonomie et prévention des TMS</h3>
<p>Les troubles musculosquelettiques (épaules, dos, poignets) sont la première cause de maladie professionnelle reconnue en France. L'ergonomie consiste à adapter le travail à l'humain :</p>
<ul>
<li>placer les références les plus lourdes et les plus demandées entre la hauteur des hanches et celle des épaules (« zone d'or ») ;</li>
<li>aides à la manutention : transpalettes électriques, tables élévatrices, ventouses de levage pour les cartons lourds ;</li>
<li>respect des limites de port de charges (Code du travail art. R4541-1 et suivants ; norme NF X35-109 avec un repère de 25 kg).</li>
</ul>

<h3>Inclusion et diversité</h3>
<p>Une démarche RSE sociale favorise l'égalité entre femmes et hommes, l'emploi des personnes en situation de handicap (aménagement de postes), l'insertion de personnes éloignées de l'emploi, l'accueil d'apprentis et le maintien en emploi des seniors. ALPIDIS travaille par exemple avec une entreprise adaptée pour le reconditionnement de lots promotionnels et forme chaque année plusieurs apprentis avec EVOLUTECH CFA.</p>

<h3>Cobotique, exosquelettes, robotisation</h3>
<ul>
<li><strong>Cobot</strong> (robot collaboratif) : robot conçu pour travailler à proximité de l'humain, par exemple un bras qui palettise les colis en fin de ligne ou un chariot autonome qui suit le préparateur.</li>
<li><strong>Exosquelette</strong> : dispositif porté qui assiste certains mouvements (dos, épaules). L'INRS rappelle qu'il ne supprime pas le risque et qu'il faut d'abord agir sur l'organisation et le poste ; son usage doit être évalué au cas par cas.</li>
</ul>

<h3>Intelligence artificielle : rester factuel</h3>
<p>La fiche du diplôme cite l'automatisation, la robotisation et l'intelligence artificielle parmi les évolutions du métier. En entrepôt, l'IA sert par exemple à prévoir les volumes de commandes, affecter les emplacements ou optimiser les tournées. Elle aide à décider mais ne remplace pas la responsabilité humaine : une prévision peut se tromper, et c'est le chef d'équipe qui ajuste les effectifs le jour J. Son introduction doit s'accompagner d'information des représentants du personnel et de formation des salariés.</p>
`,
      },
      {
        title: "7.8 – Proposer un axe d'amélioration : méthode, chiffrage, argumentation, présentation",
        content: `
<h3>La méthode en six étapes</h3>
<ol>
<li><strong>Constater</strong> : partir d'un fait mesuré (indicateur dégradé, remarque client, presqu'accident, gaspillage observé).</li>
<li><strong>Analyser</strong> : poser le problème (QQOQCP), rechercher les causes (Ishikawa, 5 pourquoi), hiérarchiser (Pareto).</li>
<li><strong>Proposer</strong> : une ou plusieurs solutions, en vérifiant qu'elles respectent la sécurité, la réglementation et le contrat client.</li>
<li><strong>Chiffrer</strong> : coûts (investissement, coût de fonctionnement), gains (temps, argent, déchets, CO2, accidents évités), délai de retour sur investissement.</li>
<li><strong>Argumenter et présenter</strong> à la hiérarchie.</li>
<li><strong>Suivre</strong> : indicateur de résultat, date de bilan (PDCA).</li>
</ol>

<h3>Le chiffrage simple</h3>
<p>Trois calculs suffisent la plupart du temps :</p>
<ul>
<li><strong>gain annuel</strong> = gain unitaire × volume annuel ;</li>
<li><strong>temps de retour sur investissement</strong> = investissement ÷ gain annuel net ;</li>
<li><strong>gain en pourcentage</strong> = (situation avant − situation après) ÷ situation avant × 100.</li>
</ul>
<p><strong>Exemple complet : réimplantation ABC de la zone picking.</strong> Inès BENALI, apprentie, constate que les références les plus demandées de GOURMETS DU RHÔNE sont au fond de la zone. Une analyse ABC montre que 20 % des références font 78 % des lignes. En les rapprochant du poste de départ, la distance moyenne parcourue par ligne baisse de 4 mètres.</p>
<ul>
<li>Volume : 6 000 lignes par jour ; distance économisée : 6 000 × 4 = 24 000 m par jour ;</li>
<li>À une vitesse de marche de 1 m/s : 24 000 secondes, soit 24 000 ÷ 3 600 = 6,67 heures par jour ;</li>
<li>Sur 220 jours : 6,67 × 220 ≈ 1 467 heures par an ;</li>
<li>À 28 € de coût horaire chargé : 1 467 × 28 ≈ <strong>41 000 € par an</strong> de temps libéré ;</li>
<li>Coût de la réimplantation : 120 heures de travail × 28 € = 3 360 € + 600 € d'étiquettes d'emplacement = 3 960 € ;</li>
<li>Temps de retour : 3 960 ÷ 41 000 ≈ 0,1 an, soit environ 5 semaines.</li>
</ul>

<h3>Argumenter</h3>
<p>Une hiérarchie décide sur des faits. Un bon argumentaire répond à quatre questions : <strong>quel problème</strong> (chiffré), <strong>quelle solution</strong>, <strong>combien ça coûte et rapporte</strong>, <strong>quels risques et comment les maîtriser</strong>. Il anticipe les objections et relie la proposition aux objectifs de l'entreprise (contrat client, RSE, sécurité).</p>

<h3>Présenter à la hiérarchie</h3>
<p>Sur une page ou en cinq diapositives maximum : constat chiffré, causes, solution, chiffrage, planning, indicateur de suivi. À l'oral (3 à 5 minutes, par exemple devant Sophie ARNAUD, responsable d'exploitation) : commencer par le problème et le gain, montrer un tableau plutôt qu'un long texte et terminer par une demande claire (« Je vous propose un test sur l'allée P2 pendant deux semaines »).</p>
`,
      },
      {
        title: "7.9 – Coordonner une petite équipe : rôle, planification, calcul des effectifs et polyvalence",
        content: `
<h3>Le rôle du chef d'équipe</h3>
<p>Le titulaire du BAC PRO Métiers de la logistique peut, après expérience, encadrer une petite équipe de 4 à 10 personnes (chef d'équipe réception, préparation ou expédition, chef de quai). Le chef d'équipe est un <strong>relais</strong> entre la direction et les opérateurs. Ses missions :</p>
<ul>
<li><strong>organiser</strong> : répartir les tâches, affecter les personnes et les engins, préparer les postes ;</li>
<li><strong>animer</strong> : briefer, informer, motiver, former les nouveaux ;</li>
<li><strong>contrôler</strong> : qualité, délais, sécurité, respect des procédures ;</li>
<li><strong>rendre compte</strong> : indicateurs, incidents, besoins, propositions d'amélioration ;</li>
<li><strong>montrer l'exemple</strong>, notamment sur la sécurité (port des EPI, respect du plan de circulation).</li>
</ul>

<h3>Planifier les tâches selon la charge</h3>
<p>La charge se prévoit la veille ou le matin à partir des rendez-vous de réception, du carnet de commandes du WMS et des heures limites de départ des camions (<em>cut-off</em>). On place les ressources là où le flux l'exige : réception le matin, préparation en continu, expédition l'après-midi.</p>

<h3>Calculer le besoin en personnel</h3>
<p>La formule de base est :</p>
<p><strong>Effectif nécessaire = charge de travail en heures ÷ temps de travail effectif d'une personne</strong>, avec <strong>charge en heures = volume à traiter ÷ productivité horaire</strong>.</p>
<p>Le temps effectif déduit pauses, briefing et temps annexes (un poste de 7 h 45 de présence peut donner 7 h productives). On arrondit toujours <strong>à l'entier supérieur</strong> et on peut ajouter une marge d'absentéisme.</p>
<p><strong>Exemple :</strong> demain matin, l'équipe réception de Karim BELKACEM attend 18 camions de 26 palettes en moyenne. Productivité : 12 palettes par heure et par personne (déchargement, contrôle, étiquetage, mise en stock). Temps effectif : 7 heures.</p>
<ul>
<li>Volume : 18 × 26 = 468 palettes ;</li>
<li>Charge : 468 ÷ 12 = 39 heures ;</li>
<li>Effectif : 39 ÷ 7 = 5,57, soit <strong>6 personnes</strong> ;</li>
</ul>

<h3>Polyvalence et matrice de compétences</h3>
<p>La matrice de compétences (ou tableau de polyvalence) croise les membres de l'équipe et les postes ou habilitations. Elle permet de savoir qui peut remplacer qui, et de planifier les formations.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Salarié</th><th>Réception</th><th>Picking RF</th><th>Emballage e-commerce</th><th>Chariot cat. 3</th><th>Chariot cat. 5</th><th>Cellule MD</th></tr>
<tr><td>Salarié A</td><td>4</td><td>3</td><td>2</td><td>Autorisé</td><td>Autorisé</td><td>Formé</td></tr>
<tr><td>Salarié B</td><td>2</td><td>4</td><td>4</td><td>Autorisé</td><td>Non</td><td>Non</td></tr>
<tr><td>Salarié C</td><td>1</td><td>3</td><td>3</td><td>Non</td><td>Non</td><td>Non</td></tr>
<tr><td>Théo GIRAUD (apprenti)</td><td>2</td><td>2</td><td>3</td><td>En formation</td><td>Non</td><td>Non</td></tr>
</table>
<p>Échelle : 1 = en apprentissage ; 2 = réalise avec aide ; 3 = autonome ; 4 = peut former les autres. Règle de prudence : chaque poste critique doit être tenu par au moins <strong>trois personnes</strong> de niveau 3 ou plus, sinon une absence bloque l'activité. Ici, un seul salarié peut conduire un chariot à mât rétractable (cat. 5) et intervenir dans la cellule marchandises dangereuses (MD) : c'est une fragilité à corriger par la formation. Attention : la conduite d'un chariot n'est possible qu'avec une <strong>autorisation de conduite</strong> délivrée par l'employeur (voir chapitre 8) ; la polyvalence ne permet jamais de « dépanner » sur un engin sans autorisation.</p>
`,
      },
      {
        title: "7.10 – Animer l'équipe au quotidien : aléas, briefing, consignes, intérimaires, conflits et droit du travail",
        content: `
<h3>Le briefing de prise de poste</h3>
<p>Court (5 à 10 minutes), debout, au même endroit et à la même heure, il donne le cap de la journée :</p>
<ol>
<li>sécurité d'abord : un rappel ou un retour sur un presqu'accident ;</li>
<li>résultats de la veille (indicateurs) ;</li>
<li>charge du jour, priorités et heures de départ des camions ;</li>
<li>affectation des postes et des engins ;</li>
<li>informations diverses (visite client, nouvelle référence, travaux) et questions.</li>
</ol>

<h3>Donner une consigne claire</h3>
<p>Une consigne efficace est <strong>précise, réalisable, justifiée et vérifiée</strong> : qui fait quoi, où, quand, comment et pourquoi. On fait reformuler par la personne pour s'assurer qu'elle a compris. Exemple : « Inès, tu prépares en priorité la vague 3 CAPSANTÉ, 210 commandes, départ du transporteur à 15 h. Tu scannes le lot de chaque article : on a eu des erreurs de lot la semaine dernière. Tu me dis à 14 h 30 où tu en es. »</p>

<h3>Gérer les aléas</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Aléa</th><th>Réactions possibles du chef d'équipe</th></tr>
<tr><td>Absence imprévue d'un préparateur</td><td>Recalculer la charge, mobiliser un polyvalent d'une autre zone, prioriser les commandes à départ proche, prévenir la responsable d'exploitation si un départ est menacé, demander un intérimaire pour les jours suivants</td></tr>
<tr><td>Retard d'un camion de réception</td><td>Décaler le rendez-vous, avancer un autre déchargement, réaffecter les réceptionnaires au réapprovisionnement du picking, informer le service approvisionnement s'il y a un risque de rupture (flux tendu MÉCAVALLÉE)</td></tr>
<tr><td>Pic d'activité (promotion, soldes)</td><td>Anticiper avec les prévisions, renfort intérimaire formé à l'avance, heures supplémentaires dans le respect des durées maximales, préparation par vagues, report des tâches non urgentes (inventaire tournant)</td></tr>
</table>
<p>Dans tous les cas : <strong>la sécurité ne se négocie jamais pour tenir un délai</strong>, et le chef d'équipe <strong>informe</strong> sa hiérarchie dès qu'une conséquence pour le client est possible.</p>

<h3>Accueillir un intérimaire ou un nouveau</h3>
<p>Les intérimaires et les nouveaux sont plus exposés aux accidents. L'accueil comprend : visite du site (issues de secours, plan de circulation, zones interdites), règles de sécurité et EPI, explication du poste et du mode opératoire, prise en main du terminal RF, désignation d'un tuteur et point en fin de première journée. Les intérimaires affectés à des postes à risques particuliers reçoivent une formation renforcée à la sécurité.</p>

<h3>Écouter, motiver, fidéliser</h3>
<p>La motivation se nourrit de <strong>reconnaissance</strong> (remercier, valoriser un bon résultat devant l'équipe), d'<strong>autonomie</strong>, de <strong>sens</strong> (expliquer pourquoi le délai compte pour le client) et d'<strong>équité</strong> (répartir aussi les tâches pénibles). Fidéliser, c'est offrir des perspectives : formations, polyvalence, autorisation de conduite, tutorat des apprentis. Un turnover élevé coûte cher en recrutement, formation et erreurs.</p>

<h3>Gérer un conflit</h3>
<ol>
<li>Intervenir tôt, calmement et en privé ;</li>
<li>écouter chaque personne séparément, sans juger, en s'en tenant aux faits ;</li>
<li>réunir les personnes, reformuler le problème, rechercher une solution acceptable par tous ;</li>
<li>fixer un engagement et faire un point quelques jours après ;</li>
<li>si le conflit persiste ou en cas de faute grave (violence, propos discriminatoires, harcèlement), <strong>alerter la hiérarchie et le service ressources humaines</strong> : ce n'est plus du ressort du chef d'équipe.</li>
</ol>

<h3>Les limites du rôle et le droit du travail de base</h3>
<p>Le chef d'équipe organise et contrôle, mais il n'a pas, sauf délégation écrite, le pouvoir de sanctionner, de modifier un contrat ou de fixer un salaire : ces décisions appartiennent à l'employeur. Il doit en revanche connaître les règles de base pour ne pas faire travailler son équipe illégalement :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Règle</th><th>Salariés majeurs</th><th>Jeunes de moins de 18 ans (dont apprentis mineurs)</th></tr>
<tr><td>Durée légale</td><td>35 heures par semaine (au-delà : heures supplémentaires)</td><td>35 heures par semaine</td></tr>
<tr><td>Durée maximale quotidienne</td><td>10 heures (sauf dérogations)</td><td>8 heures</td></tr>
<tr><td>Durée maximale hebdomadaire</td><td>48 heures sur une semaine, 44 heures en moyenne sur 12 semaines</td><td>35 heures (dérogations très encadrées)</td></tr>
<tr><td>Repos quotidien</td><td>11 heures consécutives</td><td>12 heures consécutives (14 heures avant 16 ans)</td></tr>
<tr><td>Pause</td><td>20 minutes dès 6 heures de travail</td><td>30 minutes dès 4 h 30 de travail</td></tr>
<tr><td>Travail de nuit</td><td>Encadré par accord ou par la loi</td><td>Interdit en principe</td></tr>
</table>
`,
      },
      {
        title: "7.11 – Quiz du chapitre",
        content: `
<h3>Questions</h3>
<p><strong>1.</strong> En une semaine, 5 préparateurs ont travaillé 35 heures chacun et préparé 21 000 lignes. La productivité est de :<br>A. 600 lignes/heure<br>B. 120 lignes/heure<br>C. 4 200 lignes/heure<br>D. 84 lignes/heure</p>
<p><strong>2.</strong> Sur 3 200 commandes expédiées, 24 étaient erronées. Le taux d'erreur est de :<br>A. 7,5 %<br>B. 0,24 %<br>C. 0,75 %<br>D. 1,33 %</p>
<p><strong>3.</strong> Une semi-remorque de 33 palettes part avec 30 palettes. Le taux de remplissage est d'environ :<br>A. 90,9 %<br>B. 110 %<br>C. 30 %<br>D. 85 %</p>
<p><strong>4.</strong> Dans le PDCA, l'étape « Check » consiste à :<br>A. écrire le mode opératoire définitif<br>B. mesurer les résultats et les comparer à l'objectif<br>C. lancer les actions sur l'ensemble du site<br>D. choisir l'équipe projet</p>
<p><strong>5.</strong> Les 5M du diagramme d'Ishikawa sont :<br>A. Main-d'œuvre, Matériel, Méthode, Matière, Milieu<br>B. Marketing, Management, Méthode, Matière, Marge<br>C. Mesure, Mouvement, Main-d'œuvre, Machine, Magasin<br>D. Matériel, Maintenance, Méthode, Moyens, Milieu</p>
<p><strong>6.</strong> La norme ISO 26000 :<br>A. est une norme certifiable sur la qualité<br>B. donne des lignes directrices sur la responsabilité sociétale, organisées en 7 questions centrales<br>C. fixe les seuils de tri des déchets<br>D. remplace le DUERP</p>
<p><strong>7.</strong> Selon le décret tertiaire, l'objectif de réduction des consommations d'énergie pour 2030 est de :<br>A. −20 %<br>B. −60 %<br>C. −40 %<br>D. −50 %</p>
<p><strong>8.</strong> Un entrepôt compte 3 accidents avec arrêt pour 150 000 heures travaillées. Le taux de fréquence est de :<br>A. 2<br>B. 20<br>C. 0,02<br>D. 200</p>
<p><strong>9.</strong> Il faut préparer 7 200 lignes ; productivité 120 lignes/heure ; temps effectif 7 heures par personne. L'effectif nécessaire est de :<br>A. 8 personnes<br>B. 60 personnes<br>C. 9 personnes<br>D. 10 personnes</p>
<p><strong>10.</strong> Deux préparateurs se disputent violemment et l'un tient des propos discriminatoires. Le chef d'équipe doit :<br>A. ignorer l'incident pour ne pas freiner la production<br>B. sanctionner lui-même par une mise à pied<br>C. séparer les personnes, établir les faits et alerter sa hiérarchie et le service RH<br>D. changer l'un des deux d'équipe définitivement sans en parler</p>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Heures : 5 × 35 = 175 h. Productivité : 21 000 ÷ 175 = 120 lignes/heure.</td></tr>
<tr><td>2</td><td>C</td><td>24 ÷ 3 200 × 100 = 0,75 %.</td></tr>
<tr><td>3</td><td>A</td><td>30 ÷ 33 × 100 = 90,9 %. Un taux ne peut pas dépasser 100 % pour un camion.</td></tr>
<tr><td>4</td><td>B</td><td>Check = vérifier. La standardisation et la généralisation relèvent de l'étape Act.</td></tr>
<tr><td>5</td><td>A</td><td>Main-d'œuvre, Matériel (ou Machines), Méthode, Matière, Milieu.</td></tr>
<tr><td>6</td><td>B</td><td>ISO 26000 est une norme de lignes directrices, non certifiable, structurée en 7 questions centrales.</td></tr>
<tr><td>7</td><td>C</td><td>−40 % en 2030, −50 % en 2040, −60 % en 2050 par rapport à une année de référence.</td></tr>
<tr><td>8</td><td>B</td><td>TF = 3 × 1 000 000 ÷ 150 000 = 20.</td></tr>
<tr><td>9</td><td>C</td><td>Charge : 7 200 ÷ 120 = 60 heures. Effectif : 60 ÷ 7 = 8,57, arrondi à l'entier supérieur = 9 personnes. La réponse A oublie l'arrondi supérieur et la réponse B confond heures et personnes.</td></tr>
<tr><td>10</td><td>C</td><td>Le chef d'équipe gère l'urgence et établit les faits, mais la sanction relève de l'employeur ; les propos discriminatoires doivent être signalés.</td></tr>
</table>
`,
      },
      {
        title: "7.12 – Cas pratique corrigé : pic de commandes CAPSANTÉ et plan RSE des emballages",
        content: `
<h3>Énoncé</h3>
<p>ALPIDIS LOGISTIQUE (entreprise fictive) prépare les commandes e-commerce de CAPSANTÉ (parapharmacie, colis, gestion des lots et des dates). En période normale, la zone e-commerce traite <strong>2 400 commandes par jour</strong>, avec en moyenne <strong>2,5 lignes par commande</strong>. L'équipe d'Élodie FAURE compte <strong>8 préparateurs</strong> en CDI, dont un polyvalent autorisé à conduire un chariot de catégorie 3. La productivité moyenne est de <strong>120 lignes par heure</strong> et chaque préparateur dispose de <strong>7 heures de travail effectif</strong> par jour (poste de journée).</p>
<p>CAPSANTÉ annonce une opération promotionnelle de deux semaines : le volume passera à <strong>3 600 commandes par jour</strong>, avec toujours 2,5 lignes par commande. Le taux d'absentéisme moyen de l'équipe est de <strong>5 %</strong>.</p>
<p>Parallèlement, CAPSANTÉ demande à ALPIDIS un plan RSE sur les emballages. Sur une année, ALPIDIS expédie <strong>600 000 colis</strong> CAPSANTÉ. Situation actuelle : carton de format unique à 0,42 € pièce, calage par film à bulles plastique (25 g par colis, coût 0,06 € par colis). Proposition étudiée : trois formats de cartons ajustés à 0,38 € en moyenne, calage papier kraft recyclé à 0,05 € par colis distribué par une machine de calage louée ou achetée <strong>12 000 €</strong>.</p>

<h3>Travail à faire</h3>
<ol>
<li>Calculer le nombre de lignes à préparer par jour en période normale et pendant la promotion.</li>
<li>Calculer la charge en heures et le nombre de préparateurs nécessaires pendant la promotion, sans puis avec la marge d'absentéisme.</li>
<li>Déterminer le renfort nécessaire et proposer une organisation pour l'obtenir.</li>
<li>Calculer, pour le plan emballages, la quantité de plastique supprimée par an, l'économie annuelle et le temps de retour sur investissement de la machine.</li>
<li>Présenter les arguments RSE (trois piliers) de la proposition et l'indicateur de suivi.</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Volumes en lignes</h4>
<ul>
<li>Période normale : 2 400 × 2,5 = <strong>6 000 lignes par jour</strong> ;</li>
<li>Promotion : 3 600 × 2,5 = <strong>9 000 lignes par jour</strong> (+50 %).</li>
</ul>
<p>Vérification de la situation normale : 6 000 ÷ 120 = 50 heures ; 50 ÷ 7 = 7,14, soit 8 préparateurs : l'effectif actuel est cohérent.</p>

<h4>2. Charge et effectif pendant la promotion</h4>
<ul>
<li>Charge : 9 000 ÷ 120 = <strong>75 heures par jour</strong> ;</li>
<li>Effectif brut : 75 ÷ 7 = 10,71, soit <strong>11 préparateurs</strong> ;</li>
<li>Avec 5 % d'absentéisme : 75 × 1,05 = 78,75 heures ; 78,75 ÷ 7 = 11,25, soit <strong>12 préparateurs</strong> à planifier.</li>
</ul>

<h4>3. Renfort et organisation</h4>
<p>Il manque 12 − 8 = <strong>4 préparateurs</strong> par jour pendant deux semaines. Organisation proposée :</p>
<ul>
<li><strong>2 intérimaires</strong> réservés trois semaines à l'avance, accueillis la veille du démarrage (visite, sécurité, terminal RF, règle FEFO et scan du lot), chacun suivi par un tuteur de niveau 4 ;</li>
<li><strong>1 préparateur polyvalent</strong> prêté par la zone GOURMETS DU RHÔNE, dont l'activité est plus calme à cette période (vérifier la matrice de compétences) ;</li>
<li><strong>des heures supplémentaires volontaires</strong> pour l'équivalent d'un poste : par exemple 7 préparateurs × 1 heure par jour = 7 heures, dans le respect de la durée maximale de 10 heures par jour et 48 heures par semaine (jamais pour un apprenti mineur) ;</li>
</ul>

<h4>4. Chiffrage du plan emballages</h4>
<ul>
<li>Plastique supprimé : 600 000 × 25 g = 15 000 000 g = <strong>15 000 kg, soit 15 tonnes par an</strong> ;</li>
<li>Économie sur les cartons : (0,42 − 0,38) × 600 000 = 0,04 × 600 000 = <strong>24 000 €</strong> ;</li>
<li>Économie sur le calage : (0,06 − 0,05) × 600 000 = 0,01 × 600 000 = <strong>6 000 €</strong> ;</li>
<li>Économie annuelle totale : 24 000 + 6 000 = <strong>30 000 €</strong>, soit 0,05 € par colis ;</li>
<li>Temps de retour : 12 000 ÷ 30 000 = <strong>0,4 an</strong>, soit 0,4 × 12 = <strong>4,8 mois</strong> (moins de 5 mois).</li>
</ul>

<h4>5. Argumentaire RSE et suivi</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Pilier</th><th>Arguments</th></tr>
<tr><td>Environnemental</td><td>15 tonnes de plastique à usage unique en moins par an, cohérent avec les objectifs de la loi AGEC ; calage recyclé et recyclable par le consommateur ; colis plus petits, donc plus de colis par camion et moins de transport</td></tr>
<tr><td>Économique</td><td>30 000 € d'économie par an, investissement remboursé en moins de 5 mois ; meilleure image auprès des clients de CAPSANTÉ</td></tr>
<tr><td>Social</td><td>Choix du format guidé par le WMS, moins de manipulations de rouleaux de bulles ; associer les emballeurs au choix des formats (test d'une semaine) pour améliorer l'ergonomie</td></tr>
</table>
<p><strong>Indicateurs de suivi :</strong> grammes de plastique par colis (objectif : 0), coût d'emballage par colis (objectif : 0,43 € au lieu de 0,48 €), taux de casse signalé par CAPSANTÉ (ne doit pas augmenter). Bilan à 3 mois, puis nouveau cycle PDCA (par exemple, scotch papier à la place de l'adhésif plastique).</p>
`,
      },
    ],
  },
  {
    title: "Chapitre 8 – BC04 : conduire en sécurité les engins de manutention (R489 catégories 1B, 3 et 5)",
    description: "Connaître le cadre réglementaire de la conduite des chariots automoteurs à conducteur porté, comprendre leur technologie et les règles de stabilité, lire une plaque de charge, réaliser la prise de poste, conduire, manœuvrer et terminer son poste en sécurité, et se préparer à l'épreuve E32 (bloc 4).",
    sections: [
      {
        title: "8.1 – Le cadre réglementaire : formation, autorisation de conduite, aptitude et CACES R489",
        content: `
<h3>Trois textes à connaître</h3>
<ul>
<li><strong>Article R4323-55 du Code du travail</strong> : la conduite des équipements de travail mobiles automoteurs est réservée aux travailleurs qui ont reçu une <strong>formation adéquate</strong>, complétée et réactualisée chaque fois que nécessaire.</li>
<li><strong>Article R4323-56</strong> : la conduite de certains équipements, dont les chariots automoteurs à conducteur porté, est subordonnée à une <strong>autorisation de conduite délivrée par l'employeur</strong>.</li>
<li><strong>Arrêté du 2 décembre 1998</strong> : l'employeur délivre cette autorisation sur la base de trois éléments : un <strong>examen d'aptitude</strong> réalisé par le médecin du travail ; un <strong>contrôle des connaissances et du savoir-faire</strong> pour la conduite en sécurité ; la <strong>connaissance des lieux</strong> et des instructions à respecter sur le site.</li>
</ul>

<h3>CACES et autorisation de conduite : ne pas confondre</h3>
<p>Le CACES (certificat d'aptitude à la conduite en sécurité) défini par la <strong>recommandation R489</strong> de l'Assurance maladie (CNAM) n'est pas, à lui seul, une obligation légale : c'est le moyen recommandé pour réaliser le contrôle des connaissances et du savoir-faire. Le CACES R489 est valable <strong>5 ans</strong>. Il ne suffit jamais pour conduire : sans autorisation écrite de l'employeur du site, un salarié, même titulaire du CACES, ne conduit pas. À l'inverse, l'autorisation tombe si l'aptitude médicale n'est plus reconnue.</p>
<p>Chez <strong>ALPIDIS LOGISTIQUE (entreprise fictive)</strong>, plateforme de Saint-Quentin-Fallavier, chaque autorisation précise les catégories autorisées, la date de fin de validité et les zones accessibles (la cellule aérosols et produits inflammables exige une habilitation supplémentaire).</p>

<h3>Les catégories R489</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Catégorie</th><th>Engins</th><th>Parc ALPIDIS</th></tr>
<tr><td>1A</td><td>Transpalettes à conducteur porté et préparateurs de commandes au sol (levée ≤ 1,20 m)</td><td>8 transpalettes électriques</td></tr>
<tr><td><strong>1B</strong></td><td>Gerbeurs à conducteur porté (levée &gt; 1,20 m)</td><td>5 gerbeurs</td></tr>
<tr><td>2A, 2B</td><td>Chariots à plateau porteur et tracteurs industriels</td><td>–</td></tr>
<tr><td><strong>3</strong></td><td>Chariots élévateurs en porte-à-faux de capacité ≤ 6 000 kg</td><td>6 chariots frontaux</td></tr>
<tr><td>4</td><td>Chariots élévateurs en porte-à-faux de capacité &gt; 6 000 kg</td><td>–</td></tr>
<tr><td><strong>5</strong></td><td>Chariots élévateurs à mât rétractable</td><td>4 chariots rétractables</td></tr>
<tr><td>6</td><td>Déplacement, chargement, transfert de chariots hors production</td><td>–</td></tr>
<tr><td>7</td><td>Conduite hors production des chariots de toutes catégories (maintenance, démonstration)</td><td>–</td></tr>
</table>
<p>Le bloc 4 du BAC PRO porte sur les catégories <strong>1B, 3 et 5</strong>.</p>
`,
      },
      {
        title: "8.2 – Vérifications des chariots, maintenance et conduite par un apprenti mineur",
        content: `
<h3>Les vérifications générales périodiques (VGP)</h3>
<p>L'arrêté du <strong>1er mars 2004</strong> impose une vérification générale périodique des chariots automoteurs <strong>tous les 6 mois</strong>, réalisée par une personne qualifiée (organisme extérieur ou personnel compétent de l'entreprise). Les résultats sont consignés dans le registre de sécurité et une étiquette indique souvent la date de la dernière VGP. Un chariot dont la VGP est dépassée ou dont le rapport signale un défaut grave non corrigé ne doit pas être utilisé.</p>

<h3>Le carnet de maintenance</h3>
<p>Le <strong>carnet de maintenance</strong> de chaque chariot retrace entretiens, réparations et remplacements de pièces. La maintenance préventive entretient l'engin entre deux VGP ; le conducteur réalise les vérifications de prise de poste (section 8.6) et signale toute anomalie.</p>

<h3>L'apprenti mineur</h3>
<p>Les jeunes de moins de 18 ans ne peuvent être affectés à la conduite d'engins que dans un cadre précis : l'employeur doit avoir effectué la <strong>déclaration de dérogation</strong> prévue par le Code du travail pour les travaux réglementés, et le jeune doit avoir reçu la formation, être déclaré apte par le médecin et disposer d'une <strong>autorisation de conduite</strong>. Il est encadré par une personne compétente. En pratique, Nadia ROCHE, maîtresse d'apprentissage, vérifie ces conditions avec le service RH avant toute conduite d'un apprenti mineur.</p>
`,
      },
      {
        title: "8.3 – Technologie des chariots : types, organes et énergies",
        content: `
<h3>Les principaux types</h3>
<ul>
<li><strong>Transpalette</strong> (cat. 1A s'il est à conducteur porté) : soulève la palette de quelques centimètres pour la déplacer.</li>
<li><strong>Gerbeur</strong> (cat. 1B) : possède un mât et lève la charge en hauteur ; les bras porteurs (longerons) sous la charge assurent la stabilité.</li>
<li><strong>Chariot frontal en porte-à-faux</strong> (cat. 3) : la charge est portée en avant des roues avant ; un <strong>contrepoids</strong> à l'arrière l'équilibre. Polyvalent, il travaille à l'intérieur comme à l'extérieur et charge les camions à quai.</li>
<li><strong>Chariot à mât rétractable</strong> (cat. 5) : le mât avance pour prendre ou déposer la charge puis recule entre les longerons pour le déplacement. Compact, il travaille dans les allées étroites et lève haut (racks de 7 niveaux d'ALPIDIS).</li>
</ul>

<h3>Les organes à connaître</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Organe</th><th>Rôle</th></tr>
<tr><td>Mât</td><td>Structure verticale (simple, duplex, triplex) qui guide la levée ; il s'incline vers l'avant ou vers l'arrière grâce aux vérins d'inclinaison</td></tr>
<tr><td>Tablier</td><td>Plaque mobile qui monte le long du mât et porte les fourches</td></tr>
<tr><td>Fourches</td><td>Bras qui portent la charge ; on contrôle le talon (zone la plus sollicitée), l'usure et l'écartement</td></tr>
<tr><td>Dosseret</td><td>Grille fixée au tablier qui empêche la charge de tomber vers le conducteur</td></tr>
<tr><td>Protège-conducteur</td><td>Toit de protection contre la chute d'objets</td></tr>
<tr><td>Contrepoids</td><td>Masse arrière qui équilibre la charge (cat. 3) ; sur un chariot électrique, la batterie y contribue</td></tr>
</table>

<h3>Les énergies</h3>
<ul>
<li><strong>Électrique</strong> (batterie de traction) : silencieux, sans gaz d'échappement, adapté aux bâtiments ; impose un local de charge. C'est l'énergie de tout le parc ALPIDIS.</li>
<li><strong>Thermique</strong> (diesel) : puissant, pour l'extérieur ; gaz d'échappement incompatibles avec un travail prolongé en bâtiment.</li>
<li><strong>Gaz</strong> (GPL) : utilisable en intérieur ventilé et en extérieur ; manipulation des bouteilles avec précaution.</li>
</ul>
`,
      },
      {
        title: "8.4 – La stabilité du chariot : centre de gravité, triangle de stabilité, renversements",
        content: `
<h3>Centre de gravité et triangle de stabilité</h3>
<p>Le <strong>centre de gravité</strong> est le point où s'applique le poids d'un objet. Un chariot frontal repose sur ses deux roues avant et sur un essieu arrière oscillant articulé en son centre : les trois points d'appui (deux roues avant et pivot arrière) forment le <strong>triangle de stabilité</strong>. Le chariot reste stable tant que le centre de gravité de l'ensemble chariot + charge reste à l'intérieur de ce triangle. Quand on charge, le centre de gravité avance ; quand on lève, il monte ; quand on tourne, la force centrifuge le pousse vers l'extérieur.</p>

<h3>Le renversement longitudinal (vers l'avant)</h3>
<p>Il survient avec une charge trop lourde ou trop éloignée du talon, un mât incliné vers l'avant en hauteur, un freinage brusque charge haute ou une descente charge vers l'aval. Comme une balance, le moment de la charge ne doit jamais dépasser celui du contrepoids.</p>

<h3>Le renversement latéral</h3>
<p>C'est l'accident le plus grave : le conducteur éjecté est écrasé par le protège-conducteur. Causes : virage pris trop vite, virage avec charge haute, circulation en travers d'une pente, roue dans un trou ou sur un obstacle, charge décentrée. <strong>Conduite à tenir</strong> : ne jamais sauter du chariot ; rester attaché, se tenir fermement au volant, s'arc-bouter et se pencher du côté opposé à la chute.</p>

<h3>Charge et centre de charge</h3>
<p>Le <strong>centre de charge</strong> (CDC) est la distance horizontale entre la face verticale des fourches (talon) et le centre de gravité de la charge. Pour une charge homogène bien centrée et placée contre le talon, il vaut la moitié de la profondeur de la charge. Une palette Europe 1 200 × 800 mm prise par son côté de 800 mm a une profondeur de 1 200 mm : CDC = 600 mm. Plus le centre de charge augmente, plus la charge admissible diminue.</p>
`,
      },
      {
        title: "8.5 – Lire la plaque de charge et l'abaque",
        content: `
<h3>La plaque de charge</h3>
<p>Fixée sur le chariot, elle indique la <strong>capacité nominale</strong> (la charge maximale à un centre de charge de référence, souvent 500 ou 600 mm, à une hauteur de levée donnée) et les <strong>capacités effectives</strong> selon la hauteur de levée et le centre de charge. Elle est propre au chariot et à son équipement (un accessoire comme un tablier à déplacement latéral modifie les valeurs). On lit toujours la plaque du chariot que l'on conduit.</p>
<p><strong>Plaque du chariot frontal n° 4 d'ALPIDIS</strong> (cat. 3, capacité nominale 2 500 kg à 500 mm) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Hauteur de levée</th><th>CDC 500 mm</th><th>CDC 600 mm</th><th>CDC 700 mm</th></tr>
<tr><td>Jusqu'à 3 300 mm</td><td>2 500 kg</td><td>2 100 kg</td><td>1 800 kg</td></tr>
<tr><td>Jusqu'à 4 500 mm</td><td>2 200 kg</td><td>1 850 kg</td><td>1 600 kg</td></tr>
</table>

<h3>Méthode de lecture</h3>
<ol>
<li>Connaître la masse de la charge (étiquette, bon de livraison, WMS) ;</li>
<li>déterminer le centre de charge (demi-profondeur si la charge est homogène et centrée ; plus si elle est décentrée) ;</li>
<li>repérer la hauteur de levée nécessaire (niveau du rack) ;</li>
<li>lire la capacité à l'intersection ligne / colonne, en prenant la valeur <strong>immédiatement défavorable</strong> si la valeur exacte n'existe pas (CDC de 650 mm : lire la colonne 700 mm) ;</li>
<li>comparer : si la masse est supérieure à la capacité lue, l'opération est <strong>interdite</strong>.</li>
</ol>
<p><strong>Exemple :</strong> palette Europe homogène de 1 700 kg, prise côté 800 mm (CDC 600 mm), à poser à 4 000 mm. Ligne « jusqu'à 4 500 mm », colonne 600 mm : 1 850 kg. 1 700 ≤ 1 850 : opération autorisée.</p>
<p>L'<strong>abaque</strong> présente les mêmes informations sous forme de courbes : en abscisse le centre de charge, en ordonnée la charge admissible, une courbe par hauteur de levée. On part du centre de charge, on monte jusqu'à la courbe de la hauteur voulue et on lit la charge admissible. Dans l'épreuve E32, 10 questions du QCM portent sur le tableau ou l'abaque de charge.</p>
`,
      },
      {
        title: "8.6 – Mise en service et vérifications de prise de poste",
        content: `
<h3>Avant de monter : la check-list</h3>
<p>À chaque prise de poste, le conducteur vérifie son chariot et renseigne la check-list (papier ou sur le terminal) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Zone</th><th>Points à contrôler</th></tr>
<tr><td>Documents</td><td>Autorisation de conduite à jour pour la catégorie ; VGP de moins de 6 mois ; consignes du constructeur</td></tr>
<tr><td>Tour du chariot, moteur coupé</td><td>Fourches (fissures, talon, usure, verrous), chaînes, mât, tablier, dosseret, protège-conducteur ; pneus et roues ; absence de fuite (huile hydraulique, électrolyte) ; propreté ; plaque de charge lisible</td></tr>
<tr><td>Énergie</td><td>Niveau de charge de la batterie, câbles et prise en bon état, capot verrouillé (thermique : niveaux de carburant, huile, liquide de refroidissement)</td></tr>
<tr><td>Poste de conduite</td><td>Siège réglé, système de retenue en état, rétroviseurs, commandes propres et identifiées</td></tr>
<tr><td>Essais, moteur en marche</td><td>Avertisseur sonore, feux et gyrophare ou éclairage de signalisation, frein de service et frein de stationnement, direction, levée, descente, inclinaison et, pour la cat. 5, avance et recul du mât</td></tr>
</table>
<p>Si une anomalie touche la sécurité (freins, direction, avertisseur, fuite hydraulique, fourche fissurée, VGP dépassée) : <strong>ne pas utiliser le chariot</strong>, le signaler immédiatement au chef d'équipe, apposer une étiquette « hors service » ou retirer la clé selon la procédure du site, et noter l'anomalie sur la check-list.</p>
`,
      },
      {
        title: "8.7 – Conduire et manœuvrer : circulation, quais, prise de palette, gerbage",
        content: `
<h3>Circuler</h3>
<ul>
<li>Respecter le <strong>plan de circulation</strong>, les allées réservées et la vitesse fixée par le site, adaptée à la charge, au sol et à la visibilité ;</li>
<li>attacher la ceinture ou utiliser le système de retenue ; ne transporter personne ;</li>
<li>regarder dans le sens de la marche ; si la charge masque la vue, <strong>rouler en marche arrière</strong> ou se faire guider ;</li>
<li>ralentir et avertir aux intersections, aux portes et dans les zones à piétons ; le piéton est vulnérable, même s'il est en tort ;</li>
<li>transporter la charge <strong>basse</strong> (environ 15 cm du sol), mât incliné vers l'arrière ; ne jamais lever en roulant ;</li>
<li>en pente, avec charge : <strong>charge toujours vers l'amont</strong> (on monte en marche avant, on descend en marche arrière) ; à vide : fourches vers l'aval ; ne jamais tourner dans une pente.</li>
</ul>

<h3>Quais et hayons</h3>
<p>Avant d'entrer dans une remorque : camion immobilisé et calé ou bloqué par le système de quai, niveleur correctement posé, plancher de la remorque capable de supporter le chariot chargé, éclairage suffisant. Les règles sont fixées dans le <strong>protocole de sécurité</strong> de chargement et de déchargement (Code du travail art. R4515-4 à R4515-11). Ne jamais manœuvrer près d'un bord de quai sans dispositif de protection.</p>

<h3>Prendre une palette</h3>
<ol>
<li>Arriver perpendiculairement, fourches à hauteur des passages, écartement adapté ;</li>
<li>engager les fourches à fond jusqu'au talon, mât vertical ;</li>
<li>lever légèrement, incliner le mât vers l'arrière ;</li>
<li>reculer en vérifiant derrière soi, puis descendre la charge en position de transport.</li>
</ol>

<h3>Gerber et dégerber en rack</h3>
<ol>
<li>S'arrêter face à l'emplacement, frein de service serré, vérifier l'emplacement (libre, adapté au poids, lisses en bon état) ;</li>
<li>lever, mât vertical, jusqu'à dépasser la lisse ;</li>
<li>avancer doucement (cat. 5 : avancer le mât), poser la charge, dégager les fourches ;</li>
<li>reculer, puis redescendre les fourches avant de circuler.</li>
</ol>
<p>Le dégerbage suit l'ordre inverse. Jamais de personne sous une charge levée, jamais de mât incliné vers l'avant en hauteur avec une charge, et signaler tout choc sur un rack (risque d'effondrement).</p>
`,
      },
      {
        title: "8.8 – Opérations de fin de poste et charge des batteries",
        content: `
<h3>Stationner</h3>
<ul>
<li>Garer le chariot sur l'emplacement prévu, sur un sol plat, hors des allées de circulation, des issues de secours et des accès aux extincteurs ;</li>
<li><strong>fourches posées au sol</strong>, mât légèrement incliné vers l'avant pour que la pointe des fourches touche le sol ;</li>
<li>frein de stationnement serré, commandes au neutre, <strong>contact coupé et clé retirée</strong> (ou badge désactivé), afin d'empêcher toute utilisation par une personne non autorisée.</li>
</ul>

<h3>Charger la batterie en sécurité</h3>
<p>La charge se fait uniquement dans le <strong>local de charge</strong> dédié. Pendant la charge, les batteries au plomb dégagent de l'<strong>hydrogène</strong>, gaz très inflammable qui forme avec l'air un mélange explosif à partir d'environ 4 % dans l'air. D'où les règles :</p>
<ul>
<li>local <strong>ventilé</strong>, interdiction de fumer et de toute flamme ou étincelle ;</li>
<li>chargeur arrêté avant de brancher ou débrancher la prise (pas d'étincelle) ;</li>
<li>capot ou coffre de batterie ouvert si le constructeur le prévoit, pour évacuer les gaz ;</li>
<li>port des EPI (lunettes, gants) en cas de manipulation, car l'électrolyte est un acide corrosif ; douche oculaire ou lave-œil à proximité ;</li>
<li>pour les batteries lithium-ion, suivre les consignes spécifiques du constructeur.</li>
</ul>

<h3>Rendre compte</h3>
<p>En fin de poste, le conducteur complète la check-list : anomalies constatées en cours de poste (bruit, fuite, choc), heures, niveau de charge. Tout incident (choc sur un rack, palette tombée, presqu'accident) est signalé au chef d'équipe, même sans dégât apparent. Ce compte rendu alimente la maintenance et les indicateurs de prévention de Julien MOREL (responsable QHSE).</p>
`,
      },
      {
        title: "8.9 – L'épreuve E32 : conduite en sécurité d'engins de manutention",
        content: `
<h3>Place dans le diplôme</h3>
<p>L'épreuve E32 (unité U32, coefficient 2) valide le bloc 4. Elle se déroule en CCF ou en épreuve ponctuelle, selon l'habilitation du CFA au CCF. Elle comprend <strong>4 parties notées sur 20</strong> : la théorie et la conduite de chacune des catégories 1B, 3 et 5 ; la note est la moyenne des parties passées.</p>

<h3>La partie théorique</h3>
<ul>
<li>QCM de <strong>100 questions</strong> issues d'une banque nationale, en <strong>2 parties de 1 h 15</strong> ;</li>
<li>partie 1 : connaissances générales (15 questions), technologie et stabilité (25 questions), tableau ou abaque de charge (10 questions) ;</li>
<li>partie 2 : exploitation des chariots (50 questions) ;</li>
<li>note sur 20 = score sur 100 divisé par 5, arrondi au demi-point supérieur. Exemple : 81 bonnes réponses donnent 16,2, arrondi à <strong>16,5/20</strong> ;</li>
<li>aucune dispense de la partie théorique n'est possible.</li>
</ul>

<h3>Les parties pratiques et l'épreuve ponctuelle</h3>
<p>En épreuve ponctuelle, la durée totale est de <strong>4 h 40</strong> : QCM 2 h 30, conduite 40 minutes en catégorie 1B, 40 minutes en catégorie 3 et 50 minutes en catégorie 5. Une <strong>dispense médicale</strong> de la partie conduite est possible. L'épreuve peut donner lieu à une attestation de niveau de conduite par type de chariot. Le candidat est évalué sur la prise de poste, la conduite, les manœuvres et la fin de poste : toute action dangereuse est sanctionnée.</p>
`,
      },
      {
        title: "8.10 – Quiz du chapitre",
        content: `
<h3>Questions</h3>
<p><strong>1.</strong> Qui délivre l'autorisation de conduite d'un chariot ?<br>A. L'organisme testeur CACES<br>B. Le médecin du travail<br>C. L'employeur<br>D. L'inspection du travail</p>
<p><strong>2.</strong> Les trois éléments qui fondent l'autorisation de conduite sont :<br>A. aptitude médicale, contrôle des connaissances et du savoir-faire, connaissance des lieux<br>B. permis B, CACES, ancienneté<br>C. diplôme, CACES, VGP<br>D. aptitude médicale, permis C, formation incendie</p>
<p><strong>3.</strong> Un chariot élévateur à mât rétractable relève de la catégorie R489 :<br>A. 1B<br>B. 3<br>C. 4<br>D. 5</p>
<p><strong>4.</strong> La VGP d'un chariot automoteur a lieu :<br>A. tous les ans<br>B. tous les 6 mois<br>C. tous les 5 ans<br>D. seulement après une panne</p>
<p><strong>5.</strong> Le centre de charge d'une palette homogène de 1 200 mm de profondeur, plaquée contre le talon, est de :<br>A. 400 mm<br>B. 1 200 mm<br>C. 600 mm<br>D. 800 mm</p>
<p><strong>6.</strong> Plaque : jusqu'à 4 500 mm, CDC 600 mm = 1 850 kg. Une palette de 1 900 kg, CDC 600 mm, doit être posée à 4 200 mm :<br>A. c'est autorisé car l'écart est faible<br>B. c'est autorisé en inclinant le mât vers l'avant<br>C. c'est interdit<br>D. c'est autorisé si l'on roule lentement</p>
<p><strong>7.</strong> En descente avec une charge, le cariste :<br>A. roule en marche arrière, charge vers l'amont<br>B. roule en marche avant, charge vers l'aval<br>C. tourne pour se mettre en travers de la pente<br>D. lève la charge pour mieux voir</p>
<p><strong>8.</strong> En cas de début de renversement latéral, il faut :<br>A. sauter du côté de la chute<br>B. rester dans le poste, attaché, tenir le volant et se pencher du côté opposé à la chute<br>C. lever la charge<br>D. freiner et sauter</p>
<p><strong>9.</strong> Pendant la charge des batteries au plomb, le principal risque d'explosion vient :<br>A. de l'oxygène<br>B. de l'hydrogène<br>C. du monoxyde de carbone<br>D. de l'azote</p>
<p><strong>10.</strong> Au QCM de l'E32, un candidat obtient 73/100. Sa note est :<br>A. 14,6/20<br>B. 15/20<br>C. 14,5/20<br>D. 73/20</p>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>C</td><td>Art. R4323-56 du Code du travail : l'autorisation est délivrée par l'employeur ; le CACES n'en est que le moyen recommandé de contrôle.</td></tr>
<tr><td>2</td><td>A</td><td>Arrêté du 2 décembre 1998 : aptitude médicale, contrôle des connaissances et du savoir-faire, connaissance des lieux et des instructions.</td></tr>
<tr><td>3</td><td>D</td><td>Catégorie 5 = mât rétractable ; 3 = porte-à-faux ≤ 6 000 kg ; 1B = gerbeur.</td></tr>
<tr><td>4</td><td>B</td><td>Arrêté du 1er mars 2004 : VGP semestrielle des chariots.</td></tr>
<tr><td>5</td><td>C</td><td>Charge homogène et centrée : CDC = profondeur ÷ 2 = 600 mm.</td></tr>
<tr><td>6</td><td>C</td><td>1 900 kg &gt; 1 850 kg : la capacité est dépassée, l'opération est interdite, même pour 50 kg.</td></tr>
<tr><td>7</td><td>A</td><td>Avec charge, la charge reste toujours côté amont : on descend en marche arrière.</td></tr>
<tr><td>8</td><td>B</td><td>Sauter expose à l'écrasement par le protège-conducteur ; on reste retenu dans le poste.</td></tr>
<tr><td>9</td><td>B</td><td>La charge des batteries au plomb dégage de l'hydrogène ; d'où la ventilation et l'interdiction de toute flamme.</td></tr>
<tr><td>10</td><td>B</td><td>73 ÷ 5 = 14,6, arrondi au demi-point supérieur : 15/20.</td></tr>
</table>
`,
      },
      {
        title: "8.11 – Cas pratique corrigé : prise de poste et lecture de plaque sur un chariot cat. 3 d'ALPIDIS",
        content: `
<h3>Énoncé</h3>
<p>Lundi 15 mars 2027, 6 h 00, chez ALPIDIS LOGISTIQUE (entreprise fictive). Lucas MARTIN, apprenti majeur, titulaire du CACES R489 catégorie 3 et d'une autorisation de conduite délivrée par ALPIDIS, prend le chariot frontal n° 4 (plaque de la section 8.5). Sa check-list donne :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Point contrôlé</th><th>Constat</th></tr>
<tr><td>Étiquette VGP</td><td>Dernière vérification le 2 septembre 2026</td></tr>
<tr><td>Fourches, chaînes, dosseret</td><td>Conformes</td></tr>
<tr><td>Pneus</td><td>Pneu arrière gauche entaillé sur 2 cm</td></tr>
<tr><td>Sol sous le chariot</td><td>Flaque d'huile sous le vérin d'inclinaison gauche</td></tr>
<tr><td>Batterie</td><td>Chargée à 85 %</td></tr>
<tr><td>Ceinture, siège</td><td>Conformes</td></tr>
<tr><td>Avertisseur sonore</td><td>Ne fonctionne pas</td></tr>
<tr><td>Freins, direction</td><td>Conformes</td></tr>
</table>
<p>Nadia ROCHE lui confie ensuite, sur un autre chariot cat. 3 conforme équipé de la même plaque, trois palettes GOURMETS DU RHÔNE à stocker :</p>
<ul>
<li>palette A : 1 950 kg, homogène, palette Europe prise côté 800 mm, à poser à 4 200 mm ;</li>
<li>palette B : 1 650 kg, charge décentrée vers l'avant, CDC estimé à 680 mm, à poser à 3 000 mm ;</li>
<li>palette C : 2 300 kg, homogène, palette 1 200 × 1 000 mm prise côté 1 200 mm, à poser à 1 800 mm.</li>
</ul>

<h3>Travail à faire</h3>
<ol>
<li>Relever les anomalies de la check-list et dire si le chariot n° 4 peut être utilisé.</li>
<li>Indiquer la conduite à tenir.</li>
<li>Pour chaque palette, déterminer le CDC, lire la capacité et conclure.</li>
<li>Proposer une solution pour toute palette refusée.</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Anomalies</h4>
<ul>
<li><strong>VGP dépassée</strong> : la prochaine était due le 2 mars 2027 (6 mois après le 2 septembre 2026) ;</li>
<li><strong>fuite hydraulique</strong> sur le vérin d'inclinaison : risque de perte de contrôle du mât et de glissade ;</li>
<li><strong>avertisseur sonore inopérant</strong> : impossible d'avertir les piétons ;</li>
<li>pneu entaillé : à faire examiner par la maintenance.</li>
</ul>
<p>Conclusion : le chariot n° 4 <strong>ne doit pas être utilisé</strong>. Plusieurs anomalies touchent directement la sécurité.</p>

<h4>2. Conduite à tenir</h4>
<p>Ne pas démarrer, retirer la clé, apposer l'étiquette « hors service » selon la procédure, prévenir immédiatement Nadia ROCHE et noter les anomalies sur la check-list. Signaler la fuite pour éviter une glissade (balisage ou absorbant selon la consigne). La chef de quai réaffecte un chariot conforme et informe la maintenance, qui fait réparer le chariot et organiser la VGP.</p>

<h4>3. Lecture de la plaque</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Palette</th><th>CDC retenu</th><th>Ligne de hauteur</th><th>Capacité lue</th><th>Conclusion</th></tr>
<tr><td>A : 1 950 kg à 4 200 mm</td><td>1 200 ÷ 2 = 600 mm</td><td>Jusqu'à 4 500 mm</td><td>1 850 kg</td><td><strong>Interdit</strong> : 1 950 &gt; 1 850 (dépassement de 100 kg)</td></tr>
<tr><td>B : 1 650 kg à 3 000 mm</td><td>680 mm, on lit la colonne défavorable 700 mm</td><td>Jusqu'à 3 300 mm</td><td>1 800 kg</td><td>Autorisé : 1 650 ≤ 1 800</td></tr>
<tr><td>C : 2 300 kg à 1 800 mm</td><td>1 000 ÷ 2 = 500 mm</td><td>Jusqu'à 3 300 mm</td><td>2 500 kg</td><td>Autorisé : 2 300 ≤ 2 500</td></tr>
</table>
<p>Pour la palette C, prise par le côté de 1 200 mm, les fourches entrent dans une profondeur de 1 000 mm : le CDC est donc de 500 mm.</p>

<h4>4. Solution pour la palette A</h4>
<p>Ne jamais « tenter » la levée. Solutions : la stocker à un emplacement situé à 3 300 mm ou moins (capacité 2 100 kg au CDC 600 mm, 1 950 ≤ 2 100), la reconditionner en deux palettes plus légères, ou utiliser un engin dont la plaque autorise cette charge à cette hauteur. Lucas en informe Nadia ROCHE, qui met à jour l'emplacement dans le WMS LogiFlex.</p>
`,
      },
    ],
  },
];
