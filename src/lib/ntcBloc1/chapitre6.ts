import type { CourseChapter } from "../courseContent";

export const NTCB1_CHAPITRE6: CourseChapter = {
  title: "Chapitre 6 – Module 2 : analyser ses performances, élaborer et mettre en œuvre des actions correctives (BC01-4)",
  description: "Mesurer pour piloter : choisir et calculer les indicateurs d'activité, de résultat et de rentabilité de la prospection, construire un tableau de bord lisible à partir des données du CRM, analyser les écarts entre objectifs et réalisations, rechercher les causes, élaborer et prioriser des actions correctives, les mettre en œuvre et en suivre l'effet, rendre compte à sa hiérarchie et s'auto-analyser — en préparation directe du tableau de bord demandé à l'épreuve écrite du bloc 1.",
  sections: [
    { title: "6.1 – Pourquoi mesurer ses performances ?", content: `
<h3>Piloter, rendre compte, progresser</h3>
<p>Un commercial qui ne mesure pas son activité navigue à vue : il sait s'il a « bien travaillé » à la fin du trimestre, quand il est trop tard pour corriger. Mesurer sert à trois choses :</p>
<ul>
  <li><strong>Piloter</strong> : savoir chaque semaine si l'on est sur la trajectoire des objectifs et réagir à temps.</li>
  <li><strong>Rendre compte</strong> : informer sa hiérarchie de façon factuelle, justifier ses choix et ses demandes (budget, outils, appui).</li>
  <li><strong>Progresser</strong> : identifier ses points forts et ses points faibles, tester des améliorations et vérifier qu'elles fonctionnent.</li>
</ul>
<p>C'est l'objet de la compétence BC01-4 « Analyser ses performances, élaborer et mettre en œuvre des actions correctives ». Elle boucle la démarche du bloc 1 : les résultats analysés nourrissent le plan d'actions suivant.</p>
<h3>Le principe : comparer le réalisé à l'objectif</h3>
<p>Une performance ne s'apprécie que par comparaison : à l'objectif fixé, à la période précédente, aux autres commerciaux ou aux taux habituels du secteur. Un chiffre seul (« 41 rendez-vous ») ne dit rien ; comparé à l'objectif (41 prévus) et aux étapes suivantes (34 réalisés, 13 devis, 4 ventes), il devient une information.</p>
<blockquote><strong>À retenir.</strong> On ne pilote bien que ce que l'on a prévu de mesurer : les indicateurs se choisissent dès la conception du plan d'actions (chapitre 3) et se suivent chaque semaine, pas seulement en fin de trimestre.</blockquote>
<h3>Les données du fil rouge</h3>
<p>Tout le chapitre s'appuie sur les résultats (fictifs) du premier trimestre de prospection de Léa ROUSSEL chez Valvéo Industrie, entreprise fictive :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Donnée</th><th>Objectif T1 2027</th><th>Réalisé T1 2027</th></tr>
<tr><td>Appels passés</td><td>530</td><td>520</td></tr>
<tr><td>Interlocuteurs joints</td><td>290</td><td>286</td></tr>
<tr><td>Rendez-vous obtenus</td><td>41</td><td>41</td></tr>
<tr><td>Rendez-vous réalisés</td><td>35</td><td>34</td></tr>
<tr><td>Devis émis</td><td>12</td><td>13</td></tr>
<tr><td>Commandes</td><td>5</td><td>4</td></tr>
<tr><td>Chiffre d'affaires HT</td><td>92 500 €</td><td>74 000 €</td></tr>
<tr><td>Coût de la prospection HT</td><td>6 500 €</td><td>7 200 €</td></tr>
</table>
` },
    { title: "6.2 – Les indicateurs de la prospection et leurs formules", content: `
<h3>Trois familles d'indicateurs</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille</th><th>Ce qu'elle mesure</th><th>Exemples</th></tr>
<tr><td>Indicateurs d'activité (de moyens)</td><td>Ce que le commercial fait</td><td>Nombre d'appels, d'e-mails, de rendez-vous réalisés, de devis émis</td></tr>
<tr><td>Indicateurs de résultat (d'efficacité)</td><td>Ce que l'activité produit</td><td>Taux de transformation, commandes, chiffre d'affaires, nouveaux clients, taux d'atteinte des objectifs</td></tr>
<tr><td>Indicateurs de rentabilité (d'efficience)</td><td>Ce que les résultats coûtent</td><td>Coût par rendez-vous, coût d'acquisition par client, retour sur investissement de l'action, marge</td></tr>
</table>
<h3>Les formules essentielles</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Formule</th><th>Calcul T1 2027 (fictif)</th><th>Résultat</th></tr>
<tr><td>Taux de joignabilité</td><td>Interlocuteurs joints / appels passés</td><td>286 / 520</td><td>55,0 %</td></tr>
<tr><td>Taux de prise de rendez-vous</td><td>Rendez-vous obtenus / interlocuteurs joints</td><td>41 / 286</td><td>14,3 %</td></tr>
<tr><td>Taux de réalisation des rendez-vous</td><td>Rendez-vous réalisés / rendez-vous obtenus</td><td>34 / 41</td><td>82,9 %</td></tr>
<tr><td>Taux de transformation en devis</td><td>Devis / rendez-vous réalisés</td><td>13 / 34</td><td>38,2 %</td></tr>
<tr><td>Taux de signature (de concrétisation)</td><td>Commandes / devis</td><td>4 / 13</td><td>30,8 %</td></tr>
<tr><td>Taux de transformation global</td><td>Commandes / appels passés</td><td>4 / 520</td><td>0,77 %</td></tr>
<tr><td>Panier moyen</td><td>CA / nombre de commandes</td><td>74 000 / 4</td><td>18 500 € HT</td></tr>
<tr><td>Taux d'atteinte de l'objectif de CA</td><td>CA réalisé / CA objectif</td><td>74 000 / 92 500</td><td>80,0 %</td></tr>
<tr><td>Coût par rendez-vous réalisé</td><td>Coût de la prospection / rendez-vous réalisés</td><td>7 200 / 34</td><td>211,8 €</td></tr>
<tr><td>Coût d'acquisition par client</td><td>Coût de la prospection / nouveaux clients</td><td>7 200 / 4</td><td>1 800 €</td></tr>
<tr><td>Poids du coût dans le CA</td><td>Coût / CA réalisé</td><td>7 200 / 74 000</td><td>9,7 %</td></tr>
<tr><td>Dépassement de budget</td><td>(Réalisé − budget) / budget</td><td>(7 200 − 6 500) / 6 500</td><td>+10,8 %</td></tr>
</table>
<h3>Le retour sur investissement d'une action</h3>
<p>Le retour sur investissement (ROI) d'une action compare la marge qu'elle a générée à son coût : ROI = (marge générée − coût de l'action) / coût de l'action. Exemple fictif : la journée de démonstration a coûté 2 400 € et a conduit à 2 ventes ; si la marge sur coût variable d'une unité est de 6 000 €, ROI = (12 000 − 2 400) / 2 400 = 4, soit 400 %. On retient la <strong>marge</strong> et non le chiffre d'affaires, car c'est la marge qui paie l'action.</p>
<h3>Les indicateurs de délai</h3>
<ul>
  <li><strong>Délai d'obtention du rendez-vous</strong> : nombre de jours entre l'appel et le rendez-vous (des rendez-vous trop lointains sont plus souvent annulés).</li>
  <li><strong>Durée du cycle de vente</strong> : nombre de jours entre le premier contact et la commande.</li>
  <li><strong>Délai d'envoi du devis</strong> après le rendez-vous.</li>
  <li><strong>Âge des devis en attente</strong> : un devis sans réponse depuis plus de 30 jours appelle une relance.</li>
</ul>
<blockquote><strong>Erreur fréquente.</strong> Calculer un taux sur la mauvaise base. Le taux de prise de rendez-vous se calcule sur les personnes <em>jointes</em>, pas sur les appels passés : 41 / 520 = 7,9 % ne mesure pas la même chose que 41 / 286 = 14,3 %. Précisez toujours le dénominateur.</blockquote>
` },
    { title: "6.3 – Construire le tableau de bord de prospection", content: `
<h3>Les qualités d'un bon tableau de bord</h3>
<ul>
  <li><strong>Peu d'indicateurs</strong> (6 à 10), choisis parce qu'ils permettent de décider.</li>
  <li><strong>Une comparaison systématique</strong> : objectif, réalisé, écart en valeur et en pourcentage.</li>
  <li><strong>Des alertes visuelles</strong> : code couleur (vert : objectif atteint ; orange : écart modéré ; rouge : écart important), flèches de tendance.</li>
  <li><strong>Une périodicité adaptée</strong> : hebdomadaire pour l'activité, mensuelle pour les résultats, trimestrielle pour le bilan.</li>
  <li><strong>Une source fiable</strong> : le CRM, bien renseigné, plutôt que des comptages à la main.</li>
  <li><strong>Un commentaire</strong> : trois à cinq lignes qui expliquent les chiffres et annoncent les actions.</li>
</ul>
<h3>Le tableau de bord du T1 2027 (fictif)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Objectif</th><th>Réalisé</th><th>Écart en valeur</th><th>Écart en %</th><th>Alerte</th></tr>
<tr><td>Appels passés</td><td>530</td><td>520</td><td>−10</td><td>−1,9 %</td><td>Vert</td></tr>
<tr><td>Taux de joignabilité</td><td>55 %</td><td>55,0 %</td><td>0 point</td><td>—</td><td>Vert</td></tr>
<tr><td>Rendez-vous obtenus</td><td>41</td><td>41</td><td>0</td><td>0 %</td><td>Vert</td></tr>
<tr><td>Taux de réalisation des rendez-vous</td><td>85 %</td><td>82,9 %</td><td>−2,1 points</td><td>—</td><td>Orange</td></tr>
<tr><td>Devis émis</td><td>12</td><td>13</td><td>+1</td><td>+8,3 %</td><td>Vert</td></tr>
<tr><td>Taux de signature</td><td>40 %*</td><td>30,8 %</td><td>−9,2 points</td><td>—</td><td>Rouge</td></tr>
<tr><td>Commandes</td><td>5</td><td>4</td><td>−1</td><td>−20 %</td><td>Rouge</td></tr>
<tr><td>Chiffre d'affaires HT</td><td>92 500 €</td><td>74 000 €</td><td>−18 500 €</td><td>−20 %</td><td>Rouge</td></tr>
<tr><td>Coût de la prospection HT</td><td>6 500 €</td><td>7 200 €</td><td>+700 €</td><td>+10,8 %</td><td>Rouge</td></tr>
<tr><td>Coût par rendez-vous réalisé</td><td>186 €</td><td>211,8 €</td><td>+25,8 €</td><td>+13,9 %</td><td>Orange</td></tr>
</table>
<p><em>* Pour obtenir 5 commandes avec 12 devis, il fallait signer environ 40 % des devis (5 / 12 = 41,7 %) ; l'objectif de 5 ventes du T1 était ambitieux au regard du taux historique de 33 %. Ce constat sera utile dans l'analyse. L'objectif de coût par rendez-vous réalisé est 6 500 / 35 = 185,7 €.</em></p>
<h3>Les écarts : en valeur et en pourcentage, en points pour les taux</h3>
<ul>
  <li>Écart en valeur = réalisé − objectif (ex. 74 000 − 92 500 = −18 500 €).</li>
  <li>Écart en % = (réalisé − objectif) / objectif (ex. −18 500 / 92 500 = −20 %).</li>
  <li>Pour un taux, on exprime l'écart en <strong>points</strong> : 30,8 % − 40 % = −9,2 points (et non « −9,2 % »).</li>
</ul>
<h3>Les visualisations adaptées</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Besoin</th><th>Visualisation</th></tr>
<tr><td>Voir où se perdent les contacts</td><td>Entonnoir de conversion : 520 → 286 → 41 → 34 → 13 → 4</td></tr>
<tr><td>Comparer objectif et réalisé</td><td>Histogramme groupé (deux barres par indicateur)</td></tr>
<tr><td>Montrer un taux d'atteinte</td><td>Jauge (80 % de l'objectif de CA)</td></tr>
<tr><td>Suivre une évolution semaine par semaine</td><td>Courbe (rendez-vous cumulés comparés à la trajectoire de l'objectif)</td></tr>
<tr><td>Comparer des zones ou des segments</td><td>Barres horizontales triées</td></tr>
</table>
<p>À éviter : les graphiques en 3D, les secteurs à plus de cinq parts, les couleurs trop nombreuses, les axes tronqués qui exagèrent les écarts.</p>
<h3>Construire le tableau de bord dans un tableur</h3>
<p>Une organisation simple et robuste comprend trois onglets : <strong>Données</strong> (export du CRM ou saisie hebdomadaire), <strong>Calculs</strong> (formules des taux et des écarts) et <strong>Tableau de bord</strong> (restitution, sans saisie). Les formules sont écrites une fois, avec des références qui suivent les nouvelles semaines ; une mise en forme conditionnelle colore automatiquement les écarts. La date de mise à jour figure en haut de la page.</p>
<blockquote><strong>Lien avec l'épreuve du bloc 1.</strong> La mise en situation écrite demande la construction d'un tableau de bord à partir d'une étude de cas. Le jury vérifie la justesse des calculs, le choix des indicateurs, la présence des écarts et la lisibilité. Entraînez-vous à le construire en 20 à 25 minutes.</blockquote>
` },
    { title: "6.4 – Analyser les écarts : trouver l'étape qui décroche", content: `
<h3>Lire l'entonnoir étape par étape</h3>
<p>L'analyse commence par une question simple : <em>à quelle étape de l'entonnoir le réalisé s'éloigne-t-il de ce qui était prévu ?</em> On compare chaque taux réalisé au taux prévu.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Taux prévu</th><th>Taux réalisé</th><th>Écart</th><th>Diagnostic</th></tr>
<tr><td>Joignabilité</td><td>55 %</td><td>55,0 %</td><td>0 point</td><td>Conforme</td></tr>
<tr><td>Prise de rendez-vous</td><td>14 %</td><td>14,3 %</td><td>+0,3 point</td><td>Conforme, légèrement meilleur</td></tr>
<tr><td>Réalisation des rendez-vous</td><td>85 %</td><td>82,9 %</td><td>−2,1 points</td><td>Léger décrochage : 7 rendez-vous non honorés</td></tr>
<tr><td>Transformation en devis</td><td>35 %</td><td>38,2 %</td><td>+3,2 points</td><td>Meilleur que prévu</td></tr>
<tr><td>Signature</td><td>40 % (nécessaire) / 33 % (historique)</td><td>30,8 %</td><td>−9,2 / −2,2 points</td><td>Décrochage principal</td></tr>
</table>
<p><strong>Conclusion</strong> : l'amont de l'entonnoir (appels, rendez-vous, devis) fonctionne ; la perte se joue <strong>à la signature des devis</strong>, et secondairement aux rendez-vous non honorés. Augmenter le nombre d'appels ne serait donc pas la bonne réponse : il faut travailler la conversion des devis.</p>
<h3>Décomposer un écart de chiffre d'affaires</h3>
<p>Un écart de chiffre d'affaires peut venir du <strong>nombre</strong> de ventes (effet volume) ou du <strong>montant moyen</strong> des ventes (effet prix ou panier). Ici, le panier moyen réalisé (18 500 €) est égal au panier prévu (92 500 / 5 = 18 500 €) : tout l'écart de −18 500 € vient de la vente manquante (effet volume). Dans d'autres cas, des remises importantes ou des ventes de petites configurations feraient baisser le panier moyen : l'action corrective serait alors différente.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Effet</th><th>Formule</th><th>Calcul</th></tr>
<tr><td>Effet volume</td><td>(Ventes réalisées − ventes prévues) × panier prévu</td><td>(4 − 5) × 18 500 = −18 500 €</td></tr>
<tr><td>Effet panier</td><td>(Panier réalisé − panier prévu) × ventes réalisées</td><td>(18 500 − 18 500) × 4 = 0 €</td></tr>
<tr><td>Écart total</td><td>Effet volume + effet panier</td><td>−18 500 €</td></tr>
</table>
<h3>Analyser aussi les coûts</h3>
<p>Le dépassement de budget (+700 €) s'explique (fictif) par des frais de déplacement supérieurs de 900 € au prévisionnel, partiellement compensés par une économie de 200 € sur la documentation. Les déplacements sont donc à examiner : tournées mal regroupées ? rendez-vous éloignés pour des prospects peu qualifiés ?</p>
<h3>Exploiter les motifs de perte</h3>
<p>Le CRM doit enregistrer le motif de chaque devis perdu. Au T1 2027 (fictif), sur les 13 devis émis : 4 signés, 2 toujours en attente et 7 perdus. Motifs des 7 pertes : 4 pour le prix face à l'offre importée de Flowline Distribution, 2 projets reportés faute de budget, 1 site d'un groupe qui a retenu Hydrotec Process dans le cadre d'un accord national. Le motif dominant (prix face à une offre moins chère sans installation) oriente directement les actions correctives ; les 2 devis en attente sont à relancer en priorité.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Motif de perte (fictif)</th><th>Nombre</th><th>Part des pertes</th><th>Piste d'action</th></tr>
<tr><td>Prix face à une offre importée</td><td>4</td><td>57 %</td><td>Chiffrer le coût global et le retour sur investissement</td></tr>
<tr><td>Projet reporté (budget)</td><td>2</td><td>29 %</td><td>Offre de financement, relance au moment du budget</td></tr>
<tr><td>Accord national d'un groupe</td><td>1</td><td>14 %</td><td>Mieux qualifier en amont (achats centralisés)</td></tr>
</table>
<blockquote><strong>À retenir.</strong> Analyser un écart, c'est répondre successivement à trois questions : <em>où</em> (quelle étape, quel indicateur ?), <em>combien</em> (quel impact chiffré ?) et <em>pourquoi</em> (quelles causes ?). Les actions correctives viennent ensuite.</blockquote>
` },
    { title: "6.5 – Rechercher les causes : 5 pourquoi et diagramme causes-effet", content: `
<h3>La méthode des 5 pourquoi</h3>
<p>Elle consiste à demander « pourquoi ? » plusieurs fois de suite (environ cinq) pour remonter d'un symptôme à une cause sur laquelle on peut agir.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse (fictive)</th></tr>
<tr><td>Pourquoi n'a-t-on signé que 4 devis sur 13 ?</td><td>Parce que plusieurs prospects ont choisi une offre moins chère.</td></tr>
<tr><td>Pourquoi ont-ils choisi une offre moins chère ?</td><td>Parce qu'ils ont comparé le prix d'achat de FiltraCompact à celui d'une unité importée.</td></tr>
<tr><td>Pourquoi ont-ils comparé uniquement le prix d'achat ?</td><td>Parce que nos devis n'indiquaient ni les économies d'eau chiffrées, ni la valeur de l'installation et de la maintenance incluses.</td></tr>
<tr><td>Pourquoi les devis ne l'indiquaient-ils pas ?</td><td>Parce que nous n'avions pas d'outil de calcul du retour sur investissement et que les mesures sur site n'étaient pas systématiques.</td></tr>
<tr><td>Pourquoi les mesures n'étaient-elles pas systématiques ?</td><td>Parce qu'elles n'étaient pas prévues dans le déroulé du rendez-vous ni dans le planning du technicien.</td></tr>
</table>
<p><strong>Cause racine</strong> : l'absence de chiffrage du retour sur investissement fondé sur une mesure, ce qui laisse le client comparer sur le seul prix. Action corrective : intégrer la mesure et le calcul du retour sur investissement au processus de vente.</p>
<h3>Le diagramme causes-effet simplifié</h3>
<p>Le diagramme causes-effet (dit d'Ishikawa ou « en arête de poisson ») classe les causes possibles d'un problème par familles. Adapté à la prospection, on peut utiliser cinq familles : <strong>Méthode</strong>, <strong>Moyens</strong> (outils, budget), <strong>Main-d'œuvre</strong> (compétences, temps), <strong>Milieu</strong> (marché, concurrence), <strong>Mesure</strong> (données, indicateurs).</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille</th><th>Causes possibles des rendez-vous non honorés (fictif)</th></tr>
<tr><td>Méthode</td><td>Rendez-vous pris plus de 15 jours à l'avance ; pas de confirmation écrite systématique ; pas de rappel la veille</td></tr>
<tr><td>Moyens</td><td>Pas d'invitation agenda envoyée automatiquement depuis le CRM</td></tr>
<tr><td>Main-d'œuvre</td><td>Rendez-vous « arrachés » à des interlocuteurs peu concernés</td></tr>
<tr><td>Milieu</td><td>Périodes de forte production chez les prospects (imprévus d'atelier)</td></tr>
<tr><td>Mesure</td><td>Motif d'annulation non renseigné dans le CRM</td></tr>
</table>
<p>Dans l'exemple, 5 des 7 rendez-vous non honorés avaient été pris plus de 15 jours à l'avance : la cause « méthode » est prioritaire.</p>
<blockquote><strong>Erreur fréquente.</strong> Attribuer tous les écarts au marché (« c'est la conjoncture ») ou à la chance. Le marché explique parfois une partie des écarts, mais le jury attend que vous identifiiez aussi ce qui dépend de vous et que vous proposiez d'agir dessus.</blockquote>
` },
    { title: "6.6 – Élaborer et prioriser les actions correctives", content: `
<h3>Une action corrective bien formulée</h3>
<p>Une action corrective répond à une cause identifiée et comporte : <strong>quoi</strong> (action précise), <strong>qui</strong> (responsable), <strong>quand</strong> (échéance), <strong>combien</strong> (coût éventuel) et <strong>comment vérifier</strong> (indicateur de suivi et cible).</p>
<h3>Prioriser : la matrice impact × effort</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th></th><th>Effort faible</th><th>Effort élevé</th></tr>
<tr><td><strong>Impact fort</strong></td><td>À faire immédiatement (« gains rapides »)</td><td>À planifier (projets)</td></tr>
<tr><td><strong>Impact faible</strong></td><td>À faire si le temps le permet</td><td>À écarter</td></tr>
</table>
<h3>Le plan d'actions correctives de Léa ROUSSEL (fictif)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Cause</th><th>Action corrective</th><th>Impact / effort</th><th>Responsable</th><th>Échéance</th><th>Indicateur et cible</th></tr>
<tr><td>Devis comparés au seul prix d'achat</td><td>Chiffrer le retour sur investissement (économies d'eau mesurées, installation et maintenance incluses) dans chaque devis ; outil de calcul fourni par le service technique</td><td>Fort / moyen</td><td>Léa ROUSSEL, service technique</td><td>15 avril 2027</td><td>Taux de signature ≥ 35 % au T2</td></tr>
<tr><td>Relances tardives des devis</td><td>Relances programmées dans le CRM à J+3 (appel) et J+10 (rendez-vous de présentation du devis)</td><td>Fort / faible</td><td>Léa ROUSSEL</td><td>Dès le 1er avril</td><td>100 % des devis relancés à J+3</td></tr>
<tr><td>Rendez-vous non honorés</td><td>Rendez-vous fixés à moins de 15 jours ; confirmation écrite immédiate ; rappel téléphonique la veille</td><td>Moyen / faible</td><td>Léa ROUSSEL, Thomas VIDAL</td><td>Dès le 1er avril</td><td>Taux de réalisation ≥ 90 %</td></tr>
<tr><td>Frais de déplacement élevés</td><td>Tournées regroupées par zone ; premier rendez-vous en visioconférence pour les sites à plus d'une heure</td><td>Moyen / faible</td><td>Léa ROUSSEL</td><td>Dès le 1er avril</td><td>Coût par rendez-vous réalisé ≤ 186 €</td></tr>
<tr><td>Frein budgétaire des clients</td><td>Étudier avec la direction une offre de location ou de paiement échelonné</td><td>Fort / élevé</td><td>Claire FONTANEL</td><td>30 juin 2027</td><td>Décision de la direction</td></tr>
<tr><td>Objectif de signature trop ambitieux au T1</td><td>Fixer les objectifs du T2 à partir des taux réels (entonnoir inversé recalculé)</td><td>Moyen / faible</td><td>Léa ROUSSEL, Claire FONTANEL</td><td>Fin mars 2027</td><td>Objectifs validés</td></tr>
</table>
<h3>Exemples d'actions correctives selon l'étape qui décroche</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape qui décroche</th><th>Actions correctives possibles</th></tr>
<tr><td>Joignabilité faible</td><td>Changer les créneaux d'appel ; obtenir des lignes directes (standard, réseau social) ; prévenir par e-mail</td></tr>
<tr><td>Peu de rendez-vous pour les personnes jointes</td><td>Retravailler l'accroche et les réponses aux objections ; mieux cibler (score) ; s'appuyer sur une référence ou un événement</td></tr>
<tr><td>Rendez-vous non honorés</td><td>Confirmation écrite, rappel la veille, délai plus court, meilleure qualification</td></tr>
<tr><td>Peu de devis après les rendez-vous</td><td>Améliorer la découverte, venir avec le bon interlocuteur technique, mieux qualifier le besoin avant le rendez-vous</td></tr>
<tr><td>Peu de signatures</td><td>Chiffrer le retour sur investissement, relancer, présenter le devis en rendez-vous, traiter l'objection prix, proposer un financement</td></tr>
<tr><td>Coût trop élevé</td><td>Regrouper les tournées, visioconférence, privilégier les canaux à faible coût pour les cibles secondaires</td></tr>
</table>
` },
    { title: "6.7 – Mettre en œuvre et suivre les actions correctives", content: `
<h3>Le cycle d'amélioration continue (PDCA)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Signification</th><th>Exemple (fictif)</th></tr>
<tr><td>P – Planifier</td><td>Définir l'action, l'objectif, l'indicateur</td><td>Intégrer le calcul du retour sur investissement aux devis ; cible : 35 % de signature</td></tr>
<tr><td>D – Faire (Do)</td><td>Mettre en œuvre, à petite échelle si possible</td><td>Appliquer sur les devis d'avril</td></tr>
<tr><td>C – Vérifier (Check)</td><td>Mesurer l'effet</td><td>Fin mai : 3 signatures sur 7 devis décidés (43 %)</td></tr>
<tr><td>A – Agir (Act)</td><td>Généraliser, ajuster ou abandonner</td><td>Généraliser l'outil, le partager avec Mehdi BRAHIMI</td></tr>
</table>
<h3>Tester avant de généraliser : le test A/B</h3>
<p>Pour certaines actions (objet d'e-mail, accroche téléphonique), on peut comparer deux versions sur deux échantillons comparables : par exemple, 40 appels avec l'accroche A (« réduire votre facture d'eau ») et 40 avec l'accroche B (« sécuriser votre production pendant les restrictions d'eau »), puis comparer les taux de rendez-vous. Attention : sur de petits volumes, une différence de un ou deux rendez-vous peut être due au hasard ; on prolonge le test avant de conclure.</p>
<h3>La revue hebdomadaire</h3>
<p>Chaque vendredi, en 20 minutes, Léa ROUSSEL met à jour son tableau de bord et vérifie : les indicateurs d'activité de la semaine, la trajectoire vers l'objectif trimestriel (cumul réalisé comparé à la trajectoire prévue), l'avancement des actions correctives, les devis à relancer. Elle note trois décisions pour la semaine suivante.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Semaine</th><th>Rendez-vous cumulés prévus</th><th>Rendez-vous cumulés réalisés</th><th>Écart</th><th>Décision</th></tr>
<tr><td>S4</td><td>13</td><td>11</td><td>−2</td><td>Ajouter une session d'appels jeudi matin</td></tr>
<tr><td>S6</td><td>19</td><td>21</td><td>+2</td><td>Effet de la journée de démonstration : maintenir</td></tr>
<tr><td>S8</td><td>25</td><td>26</td><td>+1</td><td>Préparer les relances post-webinaire</td></tr>
</table>
<p><em>Données fictives.</em></p>
<blockquote><strong>À retenir.</strong> Une action corrective n'est terminée que lorsque son effet a été mesuré. Sans vérification, on ne sait pas si l'on a corrigé quelque chose.</blockquote>
` },
    { title: "6.8 – Rendre compte à sa hiérarchie", content: `
<h3>Pourquoi rendre compte ?</h3>
<p>Rendre compte n'est pas une formalité : c'est ce qui permet à la direction commerciale de consolider les résultats, d'arbitrer les moyens et de soutenir le commercial. Un compte rendu clair renforce aussi la crédibilité de son auteur : il montre qu'il maîtrise son activité et qu'il est force de proposition.</p>
<h3>Le compte rendu d'activité écrit</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Partie</th><th>Contenu</th><th>Exemple (fictif)</th></tr>
<tr><td>1. Contexte et objectifs</td><td>Période, secteur, objectifs fixés</td><td>T1 2027, Drôme-Ardèche-sud Isère, 5 ventes FiltraCompact, budget 6 500 € HT</td></tr>
<tr><td>2. Résultats</td><td>Tableau de bord synthétique</td><td>4 ventes, 74 000 € HT (80 %), 41 rendez-vous, 13 devis, coût 7 200 € HT</td></tr>
<tr><td>3. Analyse des écarts</td><td>Étape qui décroche, impact, causes</td><td>Signature à 30,8 % ; une vente manquante (−18 500 €) ; devis comparés au prix d'achat</td></tr>
<tr><td>4. Actions correctives</td><td>Plan avec responsables, échéances, indicateurs</td><td>Retour sur investissement dans les devis, relances à J+3 et J+10, confirmation des rendez-vous</td></tr>
<tr><td>5. Informations terrain</td><td>Veille, attentes des clients, concurrence</td><td>Offre importée 20 % moins chère, intérêt pour la location</td></tr>
<tr><td>6. Demandes et décisions attendues</td><td>Moyens, arbitrages</td><td>Outil de calcul du retour sur investissement, étude d'une offre de location</td></tr>
<tr><td>7. Prévisions</td><td>Pipeline et objectifs de la période suivante</td><td>Pipeline pondéré de 93 000 € ; objectif T2 de 4 ventes confirmé</td></tr>
</table>
<h3>Les règles de rédaction</h3>
<ul>
  <li><strong>Factuel</strong> : des chiffres vérifiés, des faits, pas d'impressions.</li>
  <li><strong>Synthétique</strong> : une à deux pages, le tableau de bord en annexe.</li>
  <li><strong>Orienté vers la décision</strong> : chaque constat débouche sur une proposition.</li>
  <li><strong>Honnête</strong> : les écarts défavorables sont présentés clairement, avec leurs causes et les actions prévues, sans chercher de coupable.</li>
  <li><strong>Ton professionnel</strong> : ni excuses excessives, ni autosatisfaction.</li>
</ul>
<h3>La présentation orale</h3>
<p>À l'oral (réunion commerciale, entretien avec la directrice), on structure en trois messages clés, annoncés dès le début :</p>
<blockquote>« Je retiens trois points de ce trimestre. Premièrement, l'amont de la prospection fonctionne : 41 rendez-vous et 13 devis, conformes ou supérieurs aux objectifs. Deuxièmement, nous perdons à la signature : 4 commandes au lieu de 5, principalement face à une offre importée moins chère, parce que nos devis ne montrent pas le coût global. Troisièmement, je propose quatre actions ciblées — retour sur investissement chiffré, relances systématiques, confirmation des rendez-vous, tournées regroupées — pour atteindre 4 ventes au T2 dans le budget. J'ai besoin de votre accord sur l'outil de calcul et sur l'étude d'une offre de location. »</blockquote>
<p>On prévoit les questions (« Pourquoi ne pas baisser le prix ? », « Que fais-tu si les relances ne suffisent pas ? ») et on garde le tableau de bord sous la main.</p>
<blockquote><strong>Lien avec l'épreuve du bloc 1.</strong> Le questionnement à partir de productions et la présentation orale reprennent exactement cet exercice : présenter des résultats, les analyser, proposer et défendre des actions. Entraînez-vous à le faire en 5 minutes, chiffres à l'appui.</blockquote>
` },
    { title: "6.9 – S'auto-analyser : temps, organisation, compétences relationnelles", content: `
<h3>Analyser son activité, pas seulement ses résultats</h3>
<p>Les indicateurs commerciaux disent <em>ce qui</em> se passe ; l'auto-analyse aide à comprendre <em>comment</em> on travaille. Trois questions guident cette réflexion.</p>
<h4>Comment est-ce que j'utilise mon temps ?</h4>
<p>Sur deux semaines représentatives, notez le temps passé par type d'activité (prospection, rendez-vous, trajets, devis, administratif, réunions). Exemple fictif pour Léa ROUSSEL :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Activité</th><th>Heures sur 2 semaines</th><th>Part</th><th>Commentaire</th></tr>
<tr><td>Prospection téléphonique et e-mails</td><td>9</td><td>12 %</td><td>Inférieur aux 8 heures par semaine visées</td></tr>
<tr><td>Rendez-vous clients et prospects</td><td>18</td><td>24 %</td><td>Temps utile principal</td></tr>
<tr><td>Trajets</td><td>20</td><td>27 %</td><td>Trop élevé : tournées à regrouper</td></tr>
<tr><td>Devis et préparation</td><td>12</td><td>16 %</td><td>Normal</td></tr>
<tr><td>Administratif, CRM, réunions</td><td>15</td><td>20 %</td><td>À réduire en saisissant au fil de l'eau</td></tr>
<tr><td><strong>Total</strong></td><td><strong>74</strong></td><td><strong>100 %</strong></td><td></td></tr>
</table>
<p>Conclusion : les trajets dépassent le temps passé en rendez-vous ; le regroupement des tournées et la visioconférence pour les premiers rendez-vous éloignés libéreraient du temps pour la prospection.</p>
<h4>Comment est-ce que je m'organise ?</h4>
<p>Mes créneaux de prospection sont-ils bloqués et respectés ? Mon CRM est-il à jour ? Mes relances sont-elles programmées ? Est-ce que je prépare mes appels et mes rendez-vous ?</p>
<h4>Comment est-ce que je communique ?</h4>
<p>En réécoutant des simulations ou en demandant un retour à un collègue : est-ce que j'écoute assez ? Est-ce que je reformule ? Comment je réagis aux objections ? Est-ce que je conclus ?</p>
<h3>Le plan de progrès personnel</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Point à améliorer</th><th>Action</th><th>Échéance</th><th>Comment je mesure</th></tr>
<tr><td>Trop de temps en trajets</td><td>Tournées par zone, visioconférence pour les premiers rendez-vous à plus d'une heure</td><td>Avril 2027</td><td>Part des trajets inférieure à 20 %</td></tr>
<tr><td>Prospection irrégulière</td><td>Deux créneaux fixes de 2 heures, non déplaçables</td><td>Dès la semaine prochaine</td><td>8 heures de prospection par semaine</td></tr>
<tr><td>Objection prix mal traitée</td><td>S'entraîner avec un collègue sur 5 réponses, utiliser l'outil de retour sur investissement</td><td>Mai 2027</td><td>Taux de signature</td></tr>
</table>
` },
    { title: "6.10 – Quiz corrigé (avec calculs)", content: `
<p><strong>1. 286 interlocuteurs joints pour 520 appels : le taux de joignabilité est de :</strong></p>
<ul><li>a. 28,6 %</li><li>b. 45 %</li><li>c. 55 %</li><li>d. 65 %</li></ul>
<p><strong>2. 41 rendez-vous obtenus pour 286 personnes jointes : le taux de prise de rendez-vous est d'environ :</strong></p>
<ul><li>a. 7,9 %</li><li>b. 14,3 %</li><li>c. 41 %</li><li>d. 70 %</li></ul>
<p><strong>3. 34 rendez-vous réalisés pour 41 obtenus : le taux de réalisation est d'environ :</strong></p>
<ul><li>a. 82,9 %</li><li>b. 34 %</li><li>c. 120 %</li><li>d. 7 %</li></ul>
<p><strong>4. Un coût de prospection de 7 200 € pour 34 rendez-vous réalisés donne un coût par rendez-vous réalisé d'environ :</strong></p>
<ul><li>a. 34 €</li><li>b. 72 €</li><li>c. 211,8 €</li><li>d. 1 800 €</li></ul>
<p><strong>5. Un taux de signature passe de 40 % prévu à 30,8 % réalisé. L'écart s'exprime correctement par :</strong></p>
<ul><li>a. −9,2 %</li><li>b. −9,2 points</li><li>c. −30,8 points</li><li>d. +9,2 points</li></ul>
<p><strong>6. Un CA de 74 000 € pour un objectif de 92 500 € : l'écart en pourcentage est de :</strong></p>
<ul><li>a. −18,5 %</li><li>b. −20 %</li><li>c. −25 %</li><li>d. −80 %</li></ul>
<p><strong>7. Le nombre d'appels passés est un indicateur :</strong></p>
<ul><li>a. D'activité</li><li>b. De rentabilité</li><li>c. De satisfaction</li><li>d. De résultat</li></ul>
<p><strong>8. Le graphique le plus adapté pour voir où se perdent les contacts est :</strong></p>
<ul><li>a. Un graphique en secteurs</li><li>b. Un entonnoir de conversion</li><li>c. Un nuage de mots</li><li>d. Un radar</li></ul>
<p><strong>9. Le panier réalisé est égal au panier prévu et il manque une vente de 18 500 €. L'écart de CA vient :</strong></p>
<ul><li>a. D'un effet panier</li><li>b. D'un effet volume</li><li>c. D'une erreur de calcul</li><li>d. De la TVA</li></ul>
<p><strong>10. La méthode des 5 pourquoi sert à :</strong></p>
<ul><li>a. Remonter à la cause racine d'un problème</li><li>b. Calculer un taux</li><li>c. Rédiger une accroche</li><li>d. Segmenter un marché</li></ul>
<p><strong>11. Dans la matrice impact × effort, une action à fort impact et faible effort est :</strong></p>
<ul><li>a. À écarter</li><li>b. À planifier dans un an</li><li>c. À faire immédiatement</li><li>d. À déléguer au client</li></ul>
<p><strong>12. Le « C » de PDCA signifie :</strong></p>
<ul><li>a. Commander</li><li>b. Conclure</li><li>c. Vérifier (Check)</li><li>d. Contacter</li></ul>
<p><strong>13. Une action de 2 400 € génère une marge de 12 000 €. Son ROI est de :</strong></p>
<ul><li>a. 100 %</li><li>b. 400 %</li><li>c. 500 %</li><li>d. 20 %</li></ul>
<p><strong>14. Un bon compte rendu d'activité est :</strong></p>
<ul><li>a. Long et littéraire</li><li>b. Factuel, chiffré et orienté vers les décisions</li><li>c. Uniquement oral</li><li>d. Centré sur les responsabilités des autres</li></ul>
<h3>Corrigé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>c</td><td>286 / 520 = 0,55.</td></tr>
<tr><td>2</td><td>b</td><td>41 / 286 = 0,143 ; 7,9 % serait calculé sur les appels, base incorrecte.</td></tr>
<tr><td>3</td><td>a</td><td>34 / 41 = 0,829.</td></tr>
<tr><td>4</td><td>c</td><td>7 200 / 34 = 211,8 €.</td></tr>
<tr><td>5</td><td>b</td><td>Un écart entre deux taux s'exprime en points.</td></tr>
<tr><td>6</td><td>b</td><td>(74 000 − 92 500) / 92 500 = −0,20.</td></tr>
<tr><td>7</td><td>a</td><td>Il mesure ce que fait le commercial.</td></tr>
<tr><td>8</td><td>b</td><td>L'entonnoir montre chaque étape et ses pertes.</td></tr>
<tr><td>9</td><td>b</td><td>(4 − 5) × 18 500 = −18 500 € ; effet panier nul.</td></tr>
<tr><td>10</td><td>a</td><td>On répète « pourquoi ? » jusqu'à une cause actionnable.</td></tr>
<tr><td>11</td><td>c</td><td>Ce sont les « gains rapides ».</td></tr>
<tr><td>12</td><td>c</td><td>Plan, Do, Check, Act.</td></tr>
<tr><td>13</td><td>b</td><td>(12 000 − 2 400) / 2 400 = 4.</td></tr>
<tr><td>14</td><td>b</td><td>La hiérarchie attend des faits et des propositions.</td></tr>
</table>
` },
    { title: "6.11 – Cas pratique corrigé : le trimestre de Mehdi BRAHIMI", content: `
<h3>Énoncé</h3>
<p>Mehdi BRAHIMI, technico-commercial senior de Valvéo Industrie (entreprise et personne fictives), a mené au T1 2027 une campagne de prospection pour la gamme de pompes de process auprès des industriels du Rhône et de la Loire. Objectifs : 60 rendez-vous obtenus, 20 devis, 8 commandes, CA 96 000 € HT (panier prévu 12 000 €), budget 5 000 € HT. Résultats :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Donnée</th><th>Réalisé</th></tr>
<tr><td>Appels passés</td><td>600</td></tr>
<tr><td>Interlocuteurs joints</td><td>252</td></tr>
<tr><td>Rendez-vous obtenus</td><td>38</td></tr>
<tr><td>Rendez-vous réalisés</td><td>36</td></tr>
<tr><td>Devis</td><td>18</td></tr>
<tr><td>Commandes</td><td>7</td></tr>
<tr><td>CA HT</td><td>89 600 €</td></tr>
<tr><td>Coût de la campagne HT</td><td>4 600 €</td></tr>
</table>
<p>Informations complémentaires : les appels ont été passés entre 14 h et 17 h ; l'accroche utilisée présente l'entreprise et sa gamme ; les rendez-vous sont confirmés par écrit et rappelés la veille ; 2 commandes ont été obtenues sur recommandation d'un client.</p>
<p><strong>Travail demandé :</strong></p>
<ol>
  <li>Calculez les taux de l'entonnoir, le panier moyen, le coût par rendez-vous réalisé, le coût d'acquisition par client et le taux d'atteinte de l'objectif de CA.</li>
  <li>Construisez le tableau de bord (objectif, réalisé, écart, alerte) pour les rendez-vous, les devis, les commandes, le CA et le budget.</li>
  <li>Identifiez l'étape qui décroche et décomposez l'écart de CA (effet volume, effet panier).</li>
  <li>Proposez 4 actions correctives chiffrées et priorisées.</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. Indicateurs.</strong> Joignabilité 252 / 600 = 42 % ; prise de rendez-vous 38 / 252 = 15,1 % ; réalisation 36 / 38 = 94,7 % ; devis 18 / 36 = 50 % ; signature 7 / 18 = 38,9 %. Panier moyen 89 600 / 7 = 12 800 € HT. Coût par rendez-vous réalisé 4 600 / 36 = 127,8 € ; coût d'acquisition 4 600 / 7 = 657 €. Atteinte du CA : 89 600 / 96 000 = 93,3 %.</p>
<p><strong>2. Tableau de bord.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Objectif</th><th>Réalisé</th><th>Écart</th><th>Écart en %</th><th>Alerte</th></tr>
<tr><td>Rendez-vous obtenus</td><td>60</td><td>38</td><td>−22</td><td>−36,7 %</td><td>Rouge</td></tr>
<tr><td>Devis</td><td>20</td><td>18</td><td>−2</td><td>−10 %</td><td>Orange</td></tr>
<tr><td>Commandes</td><td>8</td><td>7</td><td>−1</td><td>−12,5 %</td><td>Orange</td></tr>
<tr><td>CA HT</td><td>96 000 €</td><td>89 600 €</td><td>−6 400 €</td><td>−6,7 %</td><td>Orange</td></tr>
<tr><td>Budget</td><td>5 000 €</td><td>4 600 €</td><td>−400 €</td><td>−8 %</td><td>Vert</td></tr>
</table>
<p><strong>3. Analyse.</strong> L'étape qui décroche est l'<strong>amont</strong> : joignabilité faible (42 %) et donc trop peu de rendez-vous (38 au lieu de 60). L'aval fonctionne très bien (94,7 % de réalisation, 50 % de devis, 38,9 % de signature). Décomposition : effet volume = (7 − 8) × 12 000 = −12 000 € ; effet panier = (12 800 − 12 000) × 7 = +5 600 € ; total −6 400 € ✔. Le panier plus élevé compense en partie le manque de ventes.</p>
<p><strong>4. Actions correctives.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Action</th><th>Impact / effort</th><th>Indicateur et cible</th></tr>
<tr><td>Déplacer les sessions d'appels en début de matinée (8 h – 10 h), plus favorable pour joindre les responsables techniques</td><td>Fort / faible</td><td>Joignabilité ≥ 50 %</td></tr>
<tr><td>Remplacer l'accroche « entreprise et gamme » par une accroche centrée sur un problème du prospect (arrêts de production, consommation d'énergie des pompes)</td><td>Fort / faible</td><td>Prise de rendez-vous ≥ 17 %</td></tr>
<tr><td>Systématiser la demande de recommandation auprès des clients satisfaits (2 commandes en sont issues)</td><td>Fort / faible</td><td>5 recommandations par trimestre</td></tr>
<tr><td>Utiliser le budget non consommé (400 €) pour une journée technique avec un client référent</td><td>Moyen / moyen</td><td>6 rendez-vous issus de l'événement</td></tr>
</table>
<p>Chiffrage : avec 50 % de joignabilité et 17 % de prise de rendez-vous, 600 appels donneraient 300 joints et 51 rendez-vous ; avec les taux aval constatés (94,7 %, 50 %, 38,9 %), cela représenterait environ 9 commandes, soit l'objectif dépassé.</p>
<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Calcul juste des indicateurs</td><td>5</td></tr>
<tr><td>Tableau de bord complet et lisible</td><td>4</td></tr>
<tr><td>Identification de l'étape qui décroche et décomposition de l'écart</td><td>5</td></tr>
<tr><td>Actions correctives pertinentes, priorisées et mesurables</td><td>6</td></tr>
</table>
` },
    { title: "6.12 – Pour aller plus loin : entraînements corrigés aux calculs et à l'analyse", content: `
<h3>Entraînement 1 — Compléter un tableau de bord</h3>
<p><strong>Énoncé.</strong> Complétez le tableau de bord fictif suivant (mois d'avril 2027, secteur de Léa ROUSSEL) : appels 180 (objectif 175) ; joints 90 ; rendez-vous obtenus 14 (objectif 14) ; rendez-vous réalisés 13 ; devis 5 (objectif 4) ; commandes 2 (objectif 1) ; CA 37 000 € HT (objectif 18 500 €) ; dépenses 2 300 € (objectif 2 170 €). Calculez les taux de l'entonnoir, les écarts en valeur et en pourcentage, et rédigez un commentaire de trois lignes.</p>
<p><strong>Corrigé.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Objectif</th><th>Réalisé</th><th>Écart</th><th>Écart en %</th></tr>
<tr><td>Appels</td><td>175</td><td>180</td><td>+5</td><td>+2,9 %</td></tr>
<tr><td>Rendez-vous obtenus</td><td>14</td><td>14</td><td>0</td><td>0 %</td></tr>
<tr><td>Devis</td><td>4</td><td>5</td><td>+1</td><td>+25 %</td></tr>
<tr><td>Commandes</td><td>1</td><td>2</td><td>+1</td><td>+100 %</td></tr>
<tr><td>CA HT</td><td>18 500 €</td><td>37 000 €</td><td>+18 500 €</td><td>+100 %</td></tr>
<tr><td>Dépenses HT</td><td>2 170 €</td><td>2 300 €</td><td>+130 €</td><td>+6,0 %</td></tr>
</table>
<p>Taux : joignabilité 90 / 180 = 50 % ; prise de rendez-vous 14 / 90 = 15,6 % ; réalisation 13 / 14 = 92,9 % ; devis 5 / 13 = 38,5 % ; signature 2 / 5 = 40 %. Commentaire : « Avril dépasse l'objectif de ventes grâce à un taux de signature de 40 %, premier effet du chiffrage du retour sur investissement dans les devis et des relances à J+3. Le taux de réalisation des rendez-vous (92,9 %) confirme l'intérêt du rappel la veille. Vigilance sur la joignabilité (50 %) et un léger dépassement des dépenses (+6 %) lié à deux rendez-vous éloignés. »</p>
<h3>Entraînement 2 — Écarts en points ou en pourcentage ?</h3>
<p><strong>Énoncé.</strong> Un taux de réalisation passe de 82,9 % à 92,9 %. Exprimez la variation en points puis en pourcentage.</p>
<p><strong>Corrigé.</strong> En points : 92,9 − 82,9 = +10 points. En pourcentage (variation relative) : 10 / 82,9 = +12,1 %. Dans un tableau de bord, on privilégie l'écart en points pour un taux ; la variation relative peut être citée à l'oral, à condition de préciser.</p>
<h3>Entraînement 3 — Choisir la bonne visualisation</h3>
<p><strong>Énoncé.</strong> Quel graphique choisir pour : (a) montrer la répartition du CA entre trois filières ; (b) comparer objectif et réalisé pour cinq indicateurs ; (c) suivre le nombre de rendez-vous semaine après semaine ; (d) montrer les pertes entre appels et commandes ; (e) comparer le coût par rendez-vous de quatre zones ?</p>
<p><strong>Corrigé.</strong> (a) Secteurs (trois parts) ou barres empilées à 100 %. (b) Histogramme groupé. (c) Courbe, éventuellement avec la trajectoire de l'objectif. (d) Entonnoir de conversion. (e) Barres horizontales triées.</p>
<h3>Entraînement 4 — Trouver la cause racine</h3>
<p><strong>Énoncé.</strong> Le taux de prise de rendez-vous d'un collègue fictif est passé de 15 % à 8 % en un mois. Appliquez la méthode des 5 pourquoi à partir des informations suivantes : il utilise un nouveau fichier acheté en début de mois ; beaucoup de ses interlocuteurs disent « ce n'est pas moi qui m'occupe de ça » ; le fichier contient surtout des noms de dirigeants de petites entreprises.</p>
<p><strong>Corrigé.</strong> Pourquoi moins de rendez-vous ? Parce que les personnes jointes ne sont pas concernées. Pourquoi ? Parce que ce ne sont pas les bons interlocuteurs. Pourquoi ? Parce que le nouveau fichier cible des dirigeants de petites structures, hors cible. Pourquoi ce fichier a-t-il été utilisé ? Parce qu'il a été acheté sans vérifier sa correspondance avec la cible. Cause racine : absence de critères de ciblage dans le choix des sources. Actions : revenir au fichier qualifié, définir les critères avant tout achat de données (et vérifier leur conformité), requalifier les contacts utiles.</p>
<h3>Entraînement 5 — Prioriser des actions</h3>
<p><strong>Énoncé.</strong> Classez dans la matrice impact × effort : (a) refaire entièrement le site internet ; (b) ajouter un rappel automatique des rendez-vous dans le CRM ; (c) organiser un salon national ; (d) modifier l'accroche téléphonique ; (e) changer de CRM ; (f) demander systématiquement une recommandation aux clients satisfaits.</p>
<p><strong>Corrigé (justifications à adapter).</strong> Fort impact, faible effort : (b), (d), (f) — à faire tout de suite. Fort impact, effort élevé : (c) si la cible y est présente — à planifier. Impact incertain, effort élevé : (a), (e) — à étudier avec la direction, pas une action corrective prioritaire pour la prospection du trimestre.</p>
<h3>Entraînement 6 — Calculer un objectif de rattrapage</h3>
<p><strong>Énoncé.</strong> Au 31 mai, Léa a signé 2 commandes sur un objectif trimestriel de 4. Il reste un mois. Son pipeline compte 3 devis en négociation (probabilité 50 %) et 4 devis envoyés (probabilité 30 %). L'objectif est-il atteignable ? Que faire ?</p>
<p><strong>Corrigé.</strong> Ventes probables : 3 × 0,5 + 4 × 0,3 = 1,5 + 1,2 = 2,7. Avec les 2 déjà signées, l'espérance est de 4,7 ventes : l'objectif est atteignable si les décisions tombent dans le mois. Actions : rendez-vous de présentation des devis en négociation, relance des devis envoyés avec une proposition de mesure ou de démonstration, point avec la directrice sur une éventuelle condition commerciale de fin de trimestre (dans le cadre fixé par l'entreprise).</p>
` },
    { title: "6.13 – Exemple complet de compte rendu d'activité", content: `
<h3>Compte rendu d'activité — T1 2027 — Secteur Drôme, Ardèche, sud Isère (fictif)</h3>
<p><strong>De</strong> : Léa ROUSSEL, technico-commerciale — <strong>À</strong> : Claire FONTANEL, directrice commerciale — <strong>Date</strong> : 2 avril 2027</p>
<h4>1. Objectifs du trimestre</h4>
<p>5 ventes FiltraCompact (92 500 € HT), 41 rendez-vous, 12 devis, budget de prospection de 6 500 € HT.</p>
<h4>2. Résultats</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Objectif</th><th>Réalisé</th><th>Écart</th></tr>
<tr><td>Rendez-vous obtenus / réalisés</td><td>41 / 35</td><td>41 / 34</td><td>0 / −1</td></tr>
<tr><td>Devis</td><td>12</td><td>13</td><td>+1 (+8,3 %)</td></tr>
<tr><td>Commandes</td><td>5</td><td>4</td><td>−1 (−20 %)</td></tr>
<tr><td>CA HT</td><td>92 500 €</td><td>74 000 €</td><td>−18 500 € (−20 %)</td></tr>
<tr><td>Dépenses HT</td><td>6 500 €</td><td>7 200 €</td><td>+700 € (+10,8 %)</td></tr>
</table>
<h4>3. Analyse</h4>
<p>L'amont de la prospection est conforme aux prévisions : taux de joignabilité de 55 %, 14,3 % de rendez-vous, 38,2 % de devis. L'écart se situe à la signature : 30,8 % des devis signés, alors que l'objectif de 5 ventes supposait environ 40 %. Sur 7 devis perdus, 4 l'ont été face à l'offre importée de Flowline Distribution, moins chère à l'achat mais sans installation ni maintenance ; nos devis ne présentaient pas le coût global. Les frais de déplacement dépassent le prévisionnel de 900 € (tournées insuffisamment regroupées). 7 rendez-vous sur 41 n'ont pas été honorés, dont 5 pris plus de 15 jours à l'avance.</p>
<h4>4. Actions correctives engagées</h4>
<ul>
  <li>Chiffrage du retour sur investissement (mesure sur site, installation et maintenance incluses) dans chaque devis à partir du 15 avril — indicateur : taux de signature ≥ 35 %.</li>
  <li>Relances programmées à J+3 et J+10 — indicateur : 100 % des devis relancés.</li>
  <li>Rendez-vous fixés à moins de 15 jours, confirmés par écrit et rappelés la veille — indicateur : taux de réalisation ≥ 90 %.</li>
  <li>Tournées regroupées par zone, visioconférence pour les premiers rendez-vous éloignés — indicateur : coût par rendez-vous réalisé ≤ 186 €.</li>
</ul>
<h4>5. Informations terrain</h4>
<p>Deux prospects ont évoqué une solution de location ; un projet d'extension a été repéré à la Laiterie du Haut-Vivarais ; Hydrotec Process maintient des délais de 14 semaines.</p>
<h4>6. Demandes</h4>
<p>Validation de l'outil de calcul du retour sur investissement préparé avec le service technique ; étude par la direction d'une offre de location ou de paiement échelonné.</p>
<h4>7. Prévisions</h4>
<p>Pipeline pondéré au 31 mars : environ 93 000 € HT. Objectif du T2 confirmé : 4 ventes, 41 rendez-vous, 12 devis, dans un budget de 6 500 € HT.</p>
<blockquote><strong>Commentaire pédagogique.</strong> Le compte rendu tient sur une page, commence par les chiffres, explique les écarts sans chercher d'excuses, propose des actions mesurables et formule des demandes précises. C'est le modèle à reproduire à l'épreuve et en entreprise.</blockquote>
` },
    { title: "6.14 – Construire son tableau de bord dans un tableur, pas à pas", content: `
<h3>Étape 1 — L'onglet Données</h3>
<p>Une ligne par semaine, une colonne par donnée brute : semaine, appels passés, personnes jointes, rendez-vous obtenus, rendez-vous réalisés, devis émis, commandes, chiffre d'affaires HT, dépenses HT. Les données viennent de l'export du CRM ou d'une saisie le vendredi. On ne met <strong>aucun calcul</strong> dans cet onglet : uniquement des données, ce qui évite les erreurs de recopie.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Semaine</th><th>Appels</th><th>Joints</th><th>RDV obtenus</th><th>RDV réalisés</th><th>Devis</th><th>Commandes</th><th>CA HT</th><th>Dépenses HT</th></tr>
<tr><td>S1</td><td>38</td><td>21</td><td>3</td><td>2</td><td>0</td><td>0</td><td>0</td><td>420</td></tr>
<tr><td>S2</td><td>42</td><td>23</td><td>4</td><td>3</td><td>1</td><td>0</td><td>0</td><td>510</td></tr>
<tr><td>S3</td><td>40</td><td>22</td><td>3</td><td>3</td><td>1</td><td>0</td><td>0</td><td>480</td></tr>
<tr><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td></tr>
</table>
<p><em>Données fictives.</em></p>
<h3>Étape 2 — L'onglet Calculs</h3>
<ul>
  <li><strong>Cumuls</strong> : total de chaque colonne depuis le début du trimestre (fonction de somme sur la plage des semaines écoulées).</li>
  <li><strong>Taux</strong> : joignabilité = cumul des joints / cumul des appels ; prise de rendez-vous = rendez-vous obtenus / joints ; réalisation = rendez-vous réalisés / obtenus ; devis = devis / rendez-vous réalisés ; signature = commandes / devis. On protège chaque division contre la division par zéro (en affichant un tiret tant que le dénominateur est nul).</li>
  <li><strong>Trajectoire</strong> : objectif trimestriel × (semaines écoulées / 13) pour savoir où l'on devrait être à date.</li>
  <li><strong>Écarts</strong> : réalisé − trajectoire, en valeur et en pourcentage ; en points pour les taux.</li>
  <li><strong>Ratios économiques</strong> : coût par rendez-vous réalisé = dépenses / rendez-vous réalisés ; coût d'acquisition = dépenses / commandes ; panier moyen = CA / commandes.</li>
</ul>
<h3>Étape 3 — L'onglet Tableau de bord</h3>
<ul>
  <li>En haut : titre, période, date de mise à jour.</li>
  <li>Bloc 1 : les 6 à 8 indicateurs clés avec objectif à date, réalisé, écart et pastille de couleur (mise en forme conditionnelle : vert si l'écart est positif ou nul, orange jusqu'à −10 %, rouge au-delà ; seuils à adapter).</li>
  <li>Bloc 2 : l'entonnoir de conversion du trimestre.</li>
  <li>Bloc 3 : la courbe des rendez-vous cumulés comparée à la trajectoire.</li>
  <li>Bloc 4 : trois lignes de commentaire et les actions en cours.</li>
</ul>
<h3>Étape 4 — Fiabiliser et partager</h3>
<ul>
  <li>Vérifier chaque formule sur une ligne de test calculée à la main.</li>
  <li>Protéger les cellules de calcul pour éviter les modifications accidentelles.</li>
  <li>Partager une version consultable (ou un export PDF) plutôt que le fichier de travail ; ne pas y faire figurer de liste nominative de prospects : le tableau de bord présente des chiffres agrégés.</li>
  <li>Conserver une copie à chaque fin de mois pour garder l'historique.</li>
</ul>
<blockquote><strong>Erreur fréquente.</strong> Calculer les taux à partir des totaux d'une seule semaine et les comparer à des objectifs trimestriels. Les taux d'une semaine varient beaucoup sur de petits volumes ; on pilote sur des cumuls et on lit les semaines comme des tendances.</blockquote>
<h3>Mini-exercice corrigé</h3>
<p><strong>Énoncé.</strong> Au bout de 4 semaines, le cumul est de 160 appels, 86 joints, 13 rendez-vous obtenus, 11 réalisés, 3 devis, 1 commande (18 500 €), 1 900 € de dépenses. L'objectif trimestriel est de 533 appels, 41 rendez-vous, 12 devis, 4 commandes, 6 500 € de dépenses. Calculez la trajectoire à 4 semaines et les écarts.</p>
<p><strong>Corrigé.</strong> Trajectoire (× 4 / 13 = 0,308) : 164 appels, 12,6 rendez-vous, 3,7 devis, 1,2 commande, 2 000 € de dépenses. Écarts : appels −4 (−2,4 %) ; rendez-vous +0,4 (+3 %) ; devis −0,7 ; commandes −0,2 ; dépenses −100 € (−5 %). Lecture : trajectoire globalement tenue ; surveiller la transformation des rendez-vous en devis (3 / 11 = 27,3 %, en dessous des 35 % prévus) — à ce stade, c'est peut-être un simple décalage dans le temps entre rendez-vous et devis.</p>
` },
    { title: "6.15 – Mesurer aussi la qualité : indicateurs qualitatifs, satisfaction et limites des chiffres", content: `
<h3>Les limites des indicateurs quantitatifs</h3>
<p>Les indicateurs chiffrés sont indispensables, mais ils peuvent induire en erreur s'ils sont lus seuls :</p>
<ul>
  <li><strong>Un volume élevé peut cacher une mauvaise qualité</strong> : 60 rendez-vous « arrachés » à des interlocuteurs sans besoin produisent peu de devis et beaucoup de temps perdu.</li>
  <li><strong>Un indicateur pousse à l'optimiser lui-même</strong> : si l'on ne mesure que les appels, on risque de multiplier des appels courts et inutiles. C'est pourquoi on suit toujours plusieurs étapes de l'entonnoir et un indicateur de résultat.</li>
  <li><strong>Les petits volumes sont instables</strong> : sur 9 devis, une seule commande de plus ou de moins fait varier le taux de signature de 11 points.</li>
  <li><strong>Les délais faussent les comparaisons</strong> : les rendez-vous de juin produiront leurs commandes en septembre ; comparer les commandes d'un mois aux rendez-vous du même mois n'a pas de sens si le cycle de vente est de trois mois.</li>
</ul>
<h3>Des indicateurs qualitatifs utiles</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Ce qu'il révèle</th><th>Comment le mesurer</th></tr>
<tr><td>Part des rendez-vous qualifiés</td><td>La qualité de la prospection en amont</td><td>Rendez-vous qui répondent aux quatre conditions (rôle, besoin, objet, date confirmée) / rendez-vous obtenus</td></tr>
<tr><td>Part des fiches CRM complètes</td><td>La rigueur du suivi</td><td>Fiches avec interlocuteur, besoin, statut et prochaine action / fiches de la cible</td></tr>
<tr><td>Délai moyen de relance des devis</td><td>La réactivité</td><td>Jours entre l'envoi et la première relance</td></tr>
<tr><td>Motifs de perte</td><td>Les raisons des échecs</td><td>Répartition des motifs renseignés dans le CRM</td></tr>
<tr><td>Satisfaction des prospects rencontrés</td><td>La perception de la démarche</td><td>Question courte après la démonstration ou le rendez-vous</td></tr>
<tr><td>Oppositions et plaintes</td><td>Le respect des personnes et la conformité</td><td>Nombre d'oppositions par rapport aux contacts ; plaintes reçues</td></tr>
</table>
<h3>Mesurer la satisfaction après un événement</h3>
<p>Après la journée de démonstration, un questionnaire très court (trois questions) envoyé aux participants renseigne sur la qualité de l'action : intérêt du contenu (1 à 5), clarté des explications (1 à 5), souhait d'un rendez-vous individuel (oui / non / plus tard). Les réponses servent à améliorer l'événement suivant et à prioriser les relances. On informe les participants de l'usage de leurs réponses et on ne collecte que l'utile.</p>
<h3>Interpréter un taux d'opposition</h3>
<p>Un nombre d'oppositions en hausse est un signal à prendre au sérieux : messages trop fréquents, ciblage inadapté, ton trop insistant. Exemple fictif : sur une séquence de 200 e-mails, 2 oppositions (1 %) est un niveau courant ; 12 oppositions (6 %) indiquent qu'il faut revoir la cible, l'objet ou la fréquence. Le respect des oppositions n'est pas seulement une obligation juridique : c'est un indicateur de la qualité de la démarche.</p>
<h3>Éthique de la mesure</h3>
<ul>
  <li>Les indicateurs servent à piloter et à progresser, pas à sanctionner sans analyse.</li>
  <li>Les chiffres présentés sont exacts et vérifiables ; on ne « retouche » pas un tableau de bord pour masquer un écart.</li>
  <li>Les tableaux de bord diffusés présentent des données agrégées, sans liste nominative inutile de prospects (minimisation).</li>
  <li>Un écart défavorable présenté honnêtement, avec des actions correctives, renforce la confiance de la hiérarchie.</li>
</ul>
<blockquote><strong>Lien avec l'épreuve du bloc 1.</strong> Le jury peut vous demander : « Vos chiffres sont-ils suffisants pour conclure ? ». Une réponse nuancée (« sur 9 devis, je reste prudent ; je confirmerai la tendance sur le trimestre suivant ») montre une vraie maîtrise de l'analyse.</blockquote>
` },
  ],
};
