import type { CourseChapter } from "../courseContent";

export const NTCB1_CHAPITRE7: CourseChapter = {
  title: "Chapitre 7 – Préparation aux épreuves du bloc 1, évaluation finale et boîte à outils",
  description: "Se préparer méthodiquement aux quatre épreuves du bloc RNCP39063BC01 (mise en situation écrite, mise en situation orale avec simulation de prospection téléphonique, entretien technique sur une matrice SWOT, questionnement à partir de productions), découvrir le déroulé et la grille de l'évaluation finale interne de la formation, connaître la suite du parcours et disposer d'une boîte à outils complète : modèles, glossaire, sources officielles et check-lists.",
  sections: [
    { title: "7.1 – Les épreuves du bloc 1 : vue d'ensemble", content: `
<h3>Rappel des modalités</h3>
<p>D'après la fiche RNCP39063 publiée par France Compétences, l'évaluation du bloc RNCP39063BC01 « Élaborer une stratégie de prospection et la mettre en œuvre » dure 4 heures au total et comprend :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Épreuve</th><th>Durée</th><th>Ce que vous produisez ou faites</th></tr>
<tr><td>Mise en situation professionnelle écrite</td><td>1 h 30</td><td>À partir d'une étude de cas : analyse, tableau de bord, diaporama de 10 à 12 diapositives présentant le plan d'actions</td></tr>
<tr><td>Mise en situation professionnelle orale</td><td>1 h</td><td>Présentation au jury et échange ; simulation d'une prospection téléphonique</td></tr>
<tr><td>Entretien technique</td><td>50 min</td><td>Analyse d'une matrice SWOT et échange avec le jury</td></tr>
<tr><td>Questionnement à partir de productions</td><td>40 min</td><td>Présentation du diaporama et réponses aux questions</td></tr>
</table>
<p>Les épreuves sont organisées par un centre agréé par le Ministère du Travail, lors d'une session de validation, devant un jury de professionnels. Le contenu exact du sujet et le dossier remis le jour J dépendent de la session : ce chapitre vous prépare aux types de tâches décrits sur la fiche, sans prétendre reproduire un sujet officiel. Vérifiez toujours les modalités en vigueur auprès de votre centre d'examen et sur la fiche officielle.</p>
<h3>Ce que le jury observe, compétence par compétence</h3>
<p>Sans reprendre textuellement le référentiel d'évaluation, on peut résumer ce qu'un jury de professionnels cherche à vérifier pour chaque compétence :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Compétence</th><th>Ce qui est observé (formulation générale)</th><th>Épreuves concernées</th></tr>
<tr><td>C1 – Assurer une veille commerciale</td><td>Sélection d'informations pertinentes et fiables, analyse du marché et de la concurrence, matrice SWOT juste et exploitée</td><td>Écrit, entretien technique</td></tr>
<tr><td>C2 – Concevoir et organiser un plan d'actions commerciales</td><td>Objectifs chiffrés cohérents, choix argumentés de cibles et d'actions, budget et planning réalistes, présentation claire</td><td>Écrit (diaporama), oral, questionnement</td></tr>
<tr><td>C3 – Prospecter un secteur défini</td><td>Démarche de prospection structurée, communication adaptée, traitement des objections, obtention d'un rendez-vous, respect du cadre légal, suivi</td><td>Oral (simulation d'appel)</td></tr>
<tr><td>C4 – Analyser ses performances et mettre en œuvre des actions correctives</td><td>Calculs justes, tableau de bord lisible, analyse des écarts et des causes, actions correctives pertinentes</td><td>Écrit (tableau de bord), questionnement</td></tr>
</table>
<p>Dans toutes les épreuves, le jury est aussi attentif à la <strong>posture professionnelle</strong> : clarté, précision du vocabulaire, capacité à argumenter et à reconnaître une erreur, respect de l'interlocuteur.</p>
<blockquote><strong>À retenir.</strong> Le jury évalue la cohérence de votre raisonnement : de la veille à la SWOT, de la SWOT au plan, du plan à la prospection, des résultats aux actions correctives. Montrez systématiquement ces liens.</blockquote>
` },
    { title: "7.2 – Réussir la mise en situation écrite (1 h 30)", content: `
<h3>La méthode de lecture d'une étude de cas</h3>
<ol>
  <li><strong>Lire d'abord les questions</strong> (5 minutes) : savoir ce qu'on cherche avant de lire le dossier.</li>
  <li><strong>Lire le dossier en annotant</strong> (10 minutes) : surligner les chiffres, les objectifs, les contraintes (budget, délais), les informations de veille ; noter dans la marge « F », « f », « O », « M » pour préparer la SWOT.</li>
  <li><strong>Repérer les données manquantes</strong> : poser des hypothèses explicites (« Hypothèse : taux de joignabilité de 50 %, faute de donnée ») plutôt que d'inventer silencieusement.</li>
</ol>
<h3>La gestion du temps, minute par minute</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Temps</th><th>Tâche</th></tr>
<tr><td>0 – 15 min</td><td>Lecture des questions et du dossier, annotations</td></tr>
<tr><td>15 – 30 min</td><td>Analyse : SWOT rapide, cible, calcul de l'entonnoir inversé</td></tr>
<tr><td>30 – 55 min</td><td>Tableau de bord : calculs, écarts, alertes, commentaire</td></tr>
<tr><td>55 – 80 min</td><td>Diaporama : titres-messages des 10 à 12 diapositives puis contenus</td></tr>
<tr><td>80 – 90 min</td><td>Relecture : cohérence des chiffres entre tableau de bord et diaporama, orthographe, numérotation</td></tr>
</table>
<h3>Construire vite un tableau de bord juste</h3>
<ul>
  <li>Une ligne par indicateur, colonnes : objectif, réalisé, écart en valeur, écart en % (ou en points pour un taux), alerte.</li>
  <li>Les formules écrites une fois et vérifiées sur une ligne avant de les recopier.</li>
  <li>Un entonnoir ou un histogramme objectif / réalisé si le temps le permet.</li>
  <li>Un commentaire de 3 à 5 lignes : ce qui va, ce qui décroche, pourquoi, ce que vous proposez.</li>
</ul>
<h3>Construire vite le diaporama</h3>
<p>Partez du plan type du chapitre 3 (section 3.11) : titre ; contexte ; SWOT ; axes ; cible ; objectifs ; entonnoir ; actions ; planning ; budget ; organisation et indicateurs ; synthèse et demande de validation. Écrivez d'abord les 12 titres-messages, puis remplissez chaque diapositive de 3 à 5 lignes ou d'un tableau. Si le temps manque, une diapositive simple mais juste vaut mieux qu'une diapositive vide.</p>
<blockquote><strong>Erreur fréquente.</strong> Passer une heure sur la SWOT et bâcler le diaporama et le tableau de bord. Respectez le minutage : chaque production attendue rapporte des points.</blockquote>
<h3>Les points de vigilance</h3>
<ul>
  <li>Des chiffres cohérents d'une production à l'autre (les objectifs du diaporama sont ceux de l'entonnoir et du tableau de bord).</li>
  <li>Des unités et des bases précisées (HT, par trimestre, taux sur les personnes jointes).</li>
  <li>Des choix justifiés en une phrase (« cible prioritaire : plus de 20 salariés, car capacité d'investissement et potentiel supérieurs »).</li>
  <li>Le respect du cadre juridique dans les actions proposées (e-mails B2B avec opposition, fichier minimisé).</li>
</ul>
` },
    { title: "7.3 – Réussir la mise en situation orale et la simulation téléphonique (1 h)", content: `
<h3>La présentation au jury</h3>
<p>La présentation s'appuie sur vos productions (plan d'actions, diaporama). Structurez-la en trois temps : <strong>la situation</strong> (en une minute : secteur, enjeu, objectif), <strong>vos choix</strong> (cible, actions, budget, organisation, avec leurs justifications chiffrées), <strong>le pilotage</strong> (indicateurs, résultats attendus, actions correctives prévues). Terminez par une phrase de synthèse et laissez le jury questionner.</p>
<h3>L'échange avec le jury</h3>
<ul>
  <li>Écoutez la question jusqu'au bout ; reformulez si elle est complexe.</li>
  <li>Répondez d'abord directement, puis justifiez (« Oui, je maintiens ce choix, parce que… »).</li>
  <li>Appuyez-vous sur des chiffres et des exemples.</li>
  <li>Si vous ne savez pas, dites-le et proposez une démarche (« Je ne connais pas ce chiffre ; je le vérifierais dans le CRM / auprès du service technique »).</li>
  <li>Acceptez une remarque critique sans vous justifier à l'excès : « C'est un bon point ; je l'intégrerais en… ».</li>
</ul>
<h3>La simulation de prospection téléphonique</h3>
<p>Le jury vous remet une situation (entreprise, interlocuteur, contexte). Méthode en cinq minutes de préparation :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Minute</th><th>Préparation</th></tr>
<tr><td>1</td><td>Lire la situation, identifier l'interlocuteur et son rôle, formuler l'objectif (rendez-vous qualifié)</td></tr>
<tr><td>2</td><td>Écrire la présentation et l'accroche (identité, raison, bénéfice, question)</td></tr>
<tr><td>3</td><td>Noter 3 questions de découverte et l'argument principal (CAB + preuve)</td></tr>
<tr><td>4</td><td>Anticiper 2 objections probables et leurs réponses</td></tr>
<tr><td>5</td><td>Préparer 2 créneaux de rendez-vous et la phrase de confirmation</td></tr>
</table>
<p>Pendant l'appel : souriez, posez vos questions, écoutez les informations glissées par le « prospect », traitez les objections avec calme, concluez par une alternative, annoncez la confirmation écrite. Après l'appel, si le jury vous le demande, analysez vous-même votre prestation : ce qui a fonctionné, ce que vous amélioreriez.</p>
<h3>Gérer le stress</h3>
<ul>
  <li>Avoir déjà fait l'exercice plusieurs fois en formation : la familiarité réduit le stress.</li>
  <li>Respirer lentement avant de commencer ; boire un peu d'eau.</li>
  <li>Accepter les silences : prendre deux secondes pour réfléchir n'est pas une faute.</li>
  <li>Se concentrer sur l'interlocuteur plutôt que sur soi.</li>
</ul>
<h3>Si l'épreuve se déroule en partie à distance</h3>
<p>Selon l'organisation de la session, certains échanges peuvent se tenir en visioconférence. Préparez votre matériel la veille (connexion, micro-casque, caméra, éclairage, fond neutre), gardez vos documents ouverts dans l'ordre de présentation et testez le partage d'écran. Regardez la caméra quand vous parlez.</p>
` },
    { title: "7.4 – Réussir l'entretien technique sur la matrice SWOT (50 min)", content: `
<h3>Ce qui est attendu</h3>
<p>L'entretien technique porte sur l'analyse d'une matrice SWOT. Le jury vérifie que vous savez la construire, la justifier et surtout l'exploiter. Préparez une présentation de 5 minutes : périmètre et objectif, sources, éléments clés de chaque case, croisements, axes stratégiques, actions qui en découlent.</p>
<h3>Vingt questions types et des éléments de réponse</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Question du jury</th><th>Éléments de réponse</th></tr>
<tr><td>1</td><td>Quel est le périmètre de votre SWOT ?</td><td>Entreprise, offre, secteur et objectif précis (ex. lancement de FiltraCompact sur un secteur)</td></tr>
<tr><td>2</td><td>D'où viennent vos informations ?</td><td>Fiches de veille, sources citées, dates, cotes de fiabilité, données internes</td></tr>
<tr><td>3</td><td>Quelle différence entre une faiblesse et une menace ?</td><td>Interne et maîtrisable / externe et subie ; exemple du prix</td></tr>
<tr><td>4</td><td>Pourquoi avoir classé cet élément en opportunité ?</td><td>Fait externe favorable à l'objectif ; source</td></tr>
<tr><td>5</td><td>Quelle est votre principale force ? Est-elle reconnue par les clients ?</td><td>Force relative aux concurrents, preuve (témoignage, satisfaction)</td></tr>
<tr><td>6</td><td>Quelle est la faiblesse la plus pénalisante ?</td><td>Choix argumenté et action prévue pour la réduire</td></tr>
<tr><td>7</td><td>Quelle menace vous inquiète le plus et que faites-vous ?</td><td>Menace prioritaire et parade issue du croisement forces × menaces</td></tr>
<tr><td>8</td><td>Comment passez-vous de la SWOT aux actions ?</td><td>SWOT croisée, quatre familles de stratégies, axes retenus</td></tr>
<tr><td>9</td><td>Pourquoi ces trois axes et pas d'autres ?</td><td>Impact attendu, moyens disponibles, cohérence avec les objectifs</td></tr>
<tr><td>10</td><td>Votre SWOT est-elle valable sur un autre secteur ?</td><td>Non entièrement : opportunités, menaces et forces relatives dépendent du secteur</td></tr>
<tr><td>11</td><td>Quelle place donnez-vous au PESTEL ?</td><td>Il alimente les opportunités et les menaces</td></tr>
<tr><td>12</td><td>Comment suivez-vous vos concurrents ?</td><td>Grille concurrentielle, sources licites, fréquence de mise à jour</td></tr>
<tr><td>13</td><td>Que feriez-vous si un concurrent baissait ses prix de 20 % ?</td><td>Pas de guerre des prix ; coût global, valeur, ciblage des clients sensibles au service</td></tr>
<tr><td>14</td><td>À quelle fréquence actualisez-vous votre SWOT ?</td><td>À chaque nouveau plan (trimestre) et en cas d'événement majeur</td></tr>
<tr><td>15</td><td>Quelles limites voyez-vous à la SWOT ?</td><td>Subjectivité, photographie à un instant donné, risque de listes sans hiérarchie</td></tr>
<tr><td>16</td><td>Une réglementation est-elle une opportunité ou une menace ?</td><td>Selon son effet sur l'objectif : elle peut créer un besoin (opportunité) ou freiner (menace)</td></tr>
<tr><td>17</td><td>Comment utilisez-vous la SWOT au téléphone ?</td><td>Forces et opportunités nourrissent l'accroche et les arguments ; menaces anticipent les objections</td></tr>
<tr><td>18</td><td>Comment avez-vous vérifié cette information ?</td><td>Recoupement, source officielle, date</td></tr>
<tr><td>19</td><td>Avez-vous utilisé une IA pour construire la SWOT ?</td><td>Éventuellement pour structurer ou résumer, avec vérification systématique des sources ; jamais de données confidentielles saisies</td></tr>
<tr><td>20</td><td>Si vous deviez ne garder qu'une action, laquelle ?</td><td>L'action au meilleur rapport impact / effort, justifiée par la SWOT</td></tr>
</table>
<blockquote><strong>Lien avec la formation.</strong> L'exercice 3 et le cas pratique du chapitre 2 vous ont entraîné à ces questions. Relisez vos corrigés et préparez vos propres réponses sur votre SWOT.</blockquote>
` },
    { title: "7.5 – Réussir le questionnement à partir des productions (40 min)", content: `
<h3>Le principe</h3>
<p>Vous présentez votre diaporama (et, selon le cas, d'autres productions) ; le jury vous interroge pour vérifier que vous en êtes l'auteur, que vous comprenez vos choix et que vous savez les défendre ou les faire évoluer.</p>
<h3>Questions fréquentes</h3>
<ul>
  <li>« Comment avez-vous calculé ce nombre d'appels ? » — montrez l'entonnoir inversé et les taux.</li>
  <li>« Pourquoi ce budget ? » — postes, total, coût par rendez-vous et par client, comparaison à la valeur client.</li>
  <li>« Que se passe-t-il si la journée de démonstration est annulée ? » — risque prévu, parade.</li>
  <li>« Comment saurez-vous que le plan fonctionne ? » — indicateurs, fréquence, seuils d'alerte.</li>
  <li>« Qu'est-ce que vous changeriez si vous refaisiez ce diaporama ? » — lucidité et amélioration.</li>
  <li>« Votre plan respecte-t-il la réglementation sur la prospection ? » — RGPD, information, opposition, règles des e-mails B2B.</li>
</ul>
<h3>Les bons réflexes</h3>
<ul>
  <li>Connaître ses chiffres par cœur (objectifs, budget, taux).</li>
  <li>Savoir retrouver rapidement une diapositive (numérotation).</li>
  <li>Relier chaque choix à l'analyse (SWOT, cible, taux historiques).</li>
  <li>Reconnaître une faiblesse de sa production et proposer une amélioration.</li>
</ul>
` },
    { title: "7.6 – L'évaluation finale interne de la formation", content: `
<h3>Le déroulé</h3>
<p>La dixième classe virtuelle est consacrée à l'évaluation finale interne. Elle reproduit, sur une durée réduite, le déroulé de l'épreuve du bloc 1, à partir d'un nouveau cas Valvéo (entreprise fictive) : l'ouverture d'un secteur voisin pour une autre gamme.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Partie</th><th>Contenu</th><th>Compétence</th><th>Points</th></tr>
<tr><td>1</td><td>Étude de cas : fiches de veille et matrice SWOT, SWOT croisée, 3 axes</td><td>C1</td><td>20</td></tr>
<tr><td>2</td><td>Plan d'actions et diaporama de 10 à 12 diapositives</td><td>C2</td><td>20</td></tr>
<tr><td>3</td><td>Simulation de prospection téléphonique observée, puis fiche CRM</td><td>C3</td><td>20</td></tr>
<tr><td>4</td><td>Tableau de bord, analyse des écarts, actions correctives, compte rendu</td><td>C4</td><td>20</td></tr>
<tr><td>5</td><td>Entretien sur la SWOT et questionnement sur les productions, puis QCM de fin</td><td>Toutes</td><td>20</td></tr>
</table>
<h3>La grille d'évaluation par compétence</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Partie</th><th>Critères et points</th></tr>
<tr><td>1 – Veille et SWOT</td><td>Sélection et fiabilité des informations (5) ; justesse de la SWOT (6) ; SWOT croisée (5) ; axes stratégiques (4)</td></tr>
<tr><td>2 – Plan d'actions</td><td>Objectifs et calculs (5) ; actions (5) ; budget et planning (5) ; diaporama (5)</td></tr>
<tr><td>3 – Simulation d'appel</td><td>Présentation et barrage (4) ; accroche (3) ; découverte (4) ; objections (5) ; conclusion et CRM (4)</td></tr>
<tr><td>4 – Performances</td><td>Calculs (6) ; tableau de bord (4) ; analyse des causes (4) ; actions correctives (4) ; compte rendu (2)</td></tr>
<tr><td>5 – Entretien et QCM</td><td>Maîtrise de la SWOT (6) ; argumentation sur les productions (6) ; posture et communication (4) ; QCM de fin (4)</td></tr>
</table>
<p>Chaque partie est notée sur 20 ; une compétence est considérée comme acquise en formation à partir de 12 sur 20 sur la partie correspondante, en voie d'acquisition entre 8 et 11,5, non acquise en dessous. Le formateur rédige une appréciation par compétence avec des conseils de préparation à l'épreuve. Rappel : cette évaluation est celle de l'organisme de formation ; elle ne se substitue pas à l'évaluation officielle du bloc.</p>
<h3>Le test de positionnement de fin</h3>
<p>Vous répondez aux mêmes thèmes qu'au positionnement d'entrée (10 questions ouvertes et un QCM de 10 questions). La comparaison entre le début et la fin mesure votre progression ; elle figure, avec les résultats de l'évaluation finale, dans le bilan de formation.</p>
` },
    { title: "7.7 – Après le bloc 1 : validation, suite du parcours et attestation", content: `
<h3>L'attestation de fin de formation</h3>
<p>À l'issue de la formation, l'organisme vous remet une attestation de fin de formation qui mentionne les objectifs, la nature, la durée de l'action et les résultats de l'évaluation des acquis. Les questionnaires de satisfaction à chaud (dernier jour) et à froid (quelques semaines plus tard) permettent à l'organisme d'améliorer la formation.</p>
<h3>La validation du bloc</h3>
<p>La validation officielle du bloc RNCP39063BC01 se fait lors d'une session d'évaluation organisée par un centre agréé par le Ministère du Travail. Renseignez-vous sur les dates de session, les conditions d'inscription et les documents à fournir auprès de l'organisme de formation et du centre d'examen. Un bloc validé est acquis définitivement.</p>
<h3>La suite du parcours</h3>
<ul>
  <li><strong>Préparer le bloc 2</strong> « Négocier une solution technique et commerciale et consolider l'expérience client » pour obtenir le titre complet : découverte approfondie, proposition technique et commerciale, négociation, bilan et compte rendu, gestion de la relation client.</li>
  <li><strong>Valoriser le bloc 1</strong> sur son CV et auprès de son employeur : prospection structurée, plan d'actions chiffré, pilotage par indicateurs.</li>
  <li><strong>Continuer à pratiquer</strong> : appliquer chaque semaine la méthode (veille, prospection régulière, tableau de bord) pour consolider les acquis.</li>
</ul>
<h3>Plan d'action individuel à 30, 60 et 90 jours</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Échéance</th><th>Actions types</th></tr>
<tr><td>30 jours</td><td>Mettre en place les alertes de veille et la fiche de veille ; qualifier le fichier de la cible prioritaire ; bloquer deux créneaux de prospection par semaine</td></tr>
<tr><td>60 jours</td><td>Construire et faire valider un plan d'actions trimestriel ; tester et améliorer son script d'appel ; mettre en place le tableau de bord hebdomadaire</td></tr>
<tr><td>90 jours</td><td>Analyser les premiers résultats, mettre en œuvre deux actions correctives, présenter un compte rendu à sa hiérarchie ; se présenter à l'épreuve du bloc 1</td></tr>
</table>
` },
    { title: "7.8 – Boîte à outils : les modèles", content: `
<h3>Fiche de veille</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><td>Date / auteur</td><td></td></tr>
<tr><td>Axe (marché, clients, concurrence, technologique, réglementaire, sociétal)</td><td></td></tr>
<tr><td>Source (référence, lien, cote A / B / C)</td><td></td></tr>
<tr><td>Fait observé</td><td></td></tr>
<tr><td>Analyse (opportunité / menace, impact, urgence)</td><td></td></tr>
<tr><td>Action proposée (quoi, qui, quand)</td><td></td></tr>
<tr><td>Destinataires</td><td></td></tr>
<tr><td>Suite donnée</td><td></td></tr>
</table>
<h3>Matrice SWOT et SWOT croisée</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Périmètre et objectif :</th><th>Positif</th><th>Négatif</th></tr>
<tr><td>Interne</td><td>Forces (4 à 6)</td><td>Faiblesses (4 à 6)</td></tr>
<tr><td>Externe</td><td>Opportunités (4 à 6)</td><td>Menaces (4 à 6)</td></tr>
</table>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Croisement</th><th>Orientations</th></tr>
<tr><td>Forces × Opportunités (exploiter)</td><td></td></tr>
<tr><td>Forces × Menaces (se protéger)</td><td></td></tr>
<tr><td>Faiblesses × Opportunités (corriger)</td><td></td></tr>
<tr><td>Faiblesses × Menaces (éviter)</td><td></td></tr>
<tr><td>Trois axes stratégiques retenus</td><td></td></tr>
</table>
<h3>Trame de plan d'actions commerciales</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Contenu à renseigner</th></tr>
<tr><td>Contexte et enjeux</td><td>Secteur en chiffres, synthèse SWOT</td></tr>
<tr><td>Cible</td><td>Segments prioritaires, nombre d'entreprises, interlocuteurs</td></tr>
<tr><td>Objectifs SMART</td><td>Résultat, activité, qualitatif</td></tr>
<tr><td>Entonnoir inversé</td><td>Taux et volumes</td></tr>
<tr><td>Actions</td><td>Action, cible, objectif, responsable, date, coût</td></tr>
<tr><td>Budget et ratios</td><td>Total, coût par rendez-vous, coût par client</td></tr>
<tr><td>Planning</td><td>Gantt, rétroplanning des événements</td></tr>
<tr><td>Organisation</td><td>Zones, semaine type, outils</td></tr>
<tr><td>Indicateurs et risques</td><td>Tableau de suivi, parades</td></tr>
</table>
<h3>Fiche prospect (CRM)</h3>
<p>Entreprise (raison sociale, identifiant, site, activité, effectif) ; potentiel (équipement, volume, fournisseur actuel, projet) ; interlocuteurs (nom, fonction, rôle, coordonnées professionnelles) ; qualification (statut, score, budget, autorité, besoin, calendrier) ; suivi (source, historique, prochaine action datée, opposition).</p>
<h3>Trame d'appel</h3>
<p>Barrage (identité, aide, objet, nom et moment) → accroche (identité, raison, bénéfice, question) → découverte (3 à 5 questions) → reformulation → argument (CAB + preuve) → proposition (objet, durée, alternative) → objections (écouter, accueillir, questionner, répondre) → conclusion (reformulation, participants, confirmation) → information et opposition → saisie CRM.</p>
<h3>Tableau de bord de prospection</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Objectif</th><th>Réalisé</th><th>Écart</th><th>Écart en % ou en points</th><th>Alerte</th><th>Commentaire</th></tr>
<tr><td>Appels</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Taux de joignabilité</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Rendez-vous obtenus / réalisés</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Devis</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Commandes et CA</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Coût, coût par rendez-vous, coût par client</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
</table>
<h3>Plan d'actions correctives</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Écart constaté</th><th>Cause</th><th>Action</th><th>Impact / effort</th><th>Responsable</th><th>Échéance</th><th>Indicateur et cible</th><th>Résultat</th></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
</table>
<h3>Compte rendu d'activité</h3>
<p>1. Contexte et objectifs — 2. Résultats (tableau de bord) — 3. Analyse des écarts — 4. Actions correctives — 5. Informations terrain — 6. Demandes et décisions attendues — 7. Prévisions.</p>
` },
    { title: "7.9 – Boîte à outils : glossaire de la prospection B2B", content: `
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Terme</th><th>Définition</th></tr>
<tr><td>Accroche</td><td>Premières phrases d'un appel ou d'un message, destinées à susciter l'intérêt</td></tr>
<tr><td>Analyse ABC</td><td>Classement des clients par part du chiffre d'affaires (A, B, C)</td></tr>
<tr><td>BANT</td><td>Méthode de qualification : budget, autorité, besoin, calendrier</td></tr>
<tr><td>Barrage</td><td>Filtre exercé par le standard ou l'assistant avant d'atteindre l'interlocuteur</td></tr>
<tr><td>B2B / B2C</td><td>Vente entre entreprises / vente aux particuliers</td></tr>
<tr><td>CAB</td><td>Caractéristique, avantage, bénéfice : structure d'un argument</td></tr>
<tr><td>Centre d'achat</td><td>Ensemble des personnes qui participent à une décision d'achat en entreprise</td></tr>
<tr><td>Ciblage</td><td>Choix des segments prioritaires</td></tr>
<tr><td>Coût d'acquisition client</td><td>Coût de la prospection divisé par le nombre de nouveaux clients</td></tr>
<tr><td>CRM</td><td>Logiciel de gestion de la relation client</td></tr>
<tr><td>Cycle de vente</td><td>Durée entre le premier contact et la commande</td></tr>
<tr><td>Diagramme causes-effet</td><td>Outil de classement des causes d'un problème par familles</td></tr>
<tr><td>Écart</td><td>Différence entre le réalisé et l'objectif, en valeur, en pourcentage ou en points</td></tr>
<tr><td>Entonnoir de conversion</td><td>Représentation des étapes de la prospection et des pertes à chaque étape</td></tr>
<tr><td>Entonnoir inversé</td><td>Calcul du volume d'activité nécessaire à partir de l'objectif de ventes et des taux</td></tr>
<tr><td>Fiche de veille</td><td>Document court qui consigne une information, sa source, son analyse et l'action proposée</td></tr>
<tr><td>Indicateur d'activité</td><td>Mesure de ce que fait le commercial (appels, rendez-vous)</td></tr>
<tr><td>Indicateur de résultat</td><td>Mesure de ce que produit l'activité (commandes, CA, taux)</td></tr>
<tr><td>Intérêt légitime</td><td>Base légale du RGPD sur laquelle repose généralement la prospection B2B</td></tr>
<tr><td>Joignabilité</td><td>Part des appels qui aboutissent à l'interlocuteur visé</td></tr>
<tr><td>Lead</td><td>Contact qui manifeste un intérêt</td></tr>
<tr><td>Minimisation</td><td>Principe du RGPD : ne collecter que les données nécessaires</td></tr>
<tr><td>Objection</td><td>Réserve, question ou refus exprimé par le prospect</td></tr>
<tr><td>Opportunité</td><td>Affaire identifiée et chiffrée, suivie dans le pipeline</td></tr>
<tr><td>Opposition (droit d')</td><td>Droit de refuser à tout moment la prospection (article 21 du RGPD)</td></tr>
<tr><td>Panier moyen</td><td>Chiffre d'affaires divisé par le nombre de commandes</td></tr>
<tr><td>PDCA</td><td>Cycle d'amélioration : planifier, faire, vérifier, agir</td></tr>
<tr><td>Persona</td><td>Portrait type d'un interlocuteur clé</td></tr>
<tr><td>PESTEL</td><td>Analyse de l'environnement : politique, économique, social, technologique, environnemental, légal</td></tr>
<tr><td>Pipeline</td><td>Ensemble des opportunités en cours, par étape</td></tr>
<tr><td>Plan d'actions commerciales (PAC)</td><td>Document qui organise les actions, objectifs, moyens et planning d'une période</td></tr>
<tr><td>Prescripteur</td><td>Personne ou organisation qui recommande une solution sans l'acheter</td></tr>
<tr><td>Prospect</td><td>Entreprise contactée, intéressée potentiellement, pas encore cliente</td></tr>
<tr><td>Qualification</td><td>Vérification qu'un prospect correspond à la cible et a un projet</td></tr>
<tr><td>Rétroplanning</td><td>Planning construit à rebours à partir d'une échéance</td></tr>
<tr><td>ROI</td><td>Retour sur investissement : (marge générée − coût) / coût</td></tr>
<tr><td>Segmentation</td><td>Découpage d'un marché en groupes homogènes</td></tr>
<tr><td>Séquence</td><td>Enchaînement planifié de contacts sur plusieurs canaux</td></tr>
<tr><td>Social selling</td><td>Prospection et relation via les réseaux sociaux professionnels</td></tr>
<tr><td>SONCAS</td><td>Grille des motivations : sécurité, orgueil, nouveauté, confort, argent, sympathie</td></tr>
<tr><td>Suspect</td><td>Entreprise correspondant au profil, pas encore contactée</td></tr>
<tr><td>SWOT (FFOM)</td><td>Forces, faiblesses, opportunités, menaces</td></tr>
<tr><td>Taux de pénétration</td><td>Clients divisés par entreprises cibles</td></tr>
<tr><td>Tableau de bord</td><td>Outil de pilotage regroupant quelques indicateurs clés comparés aux objectifs</td></tr>
<tr><td>Veille commerciale</td><td>Activité organisée de collecte, d'analyse et de diffusion d'informations utiles aux décisions commerciales</td></tr>
</table>
` },
    { title: "7.10 – Boîte à outils : sources officielles et check-list de la veille d'épreuve", content: `
<h3>Sources officielles à consulter</h3>
<ul>
  <li><strong>France Compétences</strong> : fiche RNCP39063 (francecompetences.fr), blocs de compétences et modalités d'évaluation.</li>
  <li><strong>Ministère du Travail</strong> (travail-emploi.gouv.fr) : informations sur les titres professionnels et les sessions de validation.</li>
  <li><strong>CNIL</strong> (cnil.fr) : « La prospection commerciale par courrier électronique », « Prospection commerciale par téléphone (hors automate d'appel) : quelles sont les règles ? », référentiel relatif à la gestion des activités commerciales.</li>
  <li><strong>Légifrance</strong> (legifrance.gouv.fr) : Code des postes et des communications électroniques (article L34-5), Code de la consommation (démarchage téléphonique), loi n° 78-17 du 6 janvier 1978.</li>
  <li><strong>EUR-Lex</strong> (eur-lex.europa.eu) : règlement (UE) 2016/679 (RGPD), règlement (UE) 2024/1689 (intelligence artificielle).</li>
  <li><strong>France Travail</strong> (francetravail.fr) : fiches métiers et offres d'emploi de technico-commercial.</li>
</ul>
<h3>Check-list de la veille d'épreuve</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Point</th><th>Fait</th></tr>
<tr><td>Convocation, lieu ou lien de connexion, horaires, pièce d'identité</td><td></td></tr>
<tr><td>Portfolio relu : SWOT, plan d'actions, diaporama, script, tableau de bord, plan d'actions correctives</td><td></td></tr>
<tr><td>Formules des indicateurs révisées (taux, écarts en points, coût par rendez-vous, coût d'acquisition, ROI)</td><td></td></tr>
<tr><td>Entonnoir inversé refait une fois sans aide</td><td></td></tr>
<tr><td>Trame d'appel et réponses aux 12 objections relues</td><td></td></tr>
<tr><td>Règles de la prospection B2B et B2C révisées</td><td></td></tr>
<tr><td>Questions types de l'entretien SWOT préparées</td><td></td></tr>
<tr><td>Matériel : calculatrice si autorisée, stylos, montre ; pour la visioconférence, matériel testé</td><td></td></tr>
<tr><td>Nuit de sommeil et arrivée en avance</td><td></td></tr>
</table>
` },
    { title: "7.11 – Quiz corrigé de révision (C1 à C4)", content: `
<p><strong>1. (C1) Un élément externe défavorable à l'objectif est, dans la SWOT :</strong></p>
<ul><li>a. Une force</li><li>b. Une faiblesse</li><li>c. Une opportunité</li><li>d. Une menace</li></ul>
<p><strong>2. (C1) Le croisement faiblesses × opportunités correspond à une stratégie :</strong></p>
<ul><li>a. Offensive</li><li>b. D'amélioration</li><li>c. Défensive</li><li>d. De survie</li></ul>
<p><strong>3. (C1) Une information de veille utilisable devant un client est :</strong></p>
<ul><li>a. Une rumeur de salon</li><li>b. Une information datée, sourcée et recoupée</li><li>c. Un chiffre produit par une IA sans source</li><li>d. Un document interne d'un concurrent</li></ul>
<p><strong>4. (C2) Pour 3 ventes, avec 30 % de signature, il faut au moins :</strong></p>
<ul><li>a. 3 devis</li><li>b. 9 devis</li><li>c. 10 devis</li><li>d. 30 devis</li></ul>
<p><strong>5. (C2) Le diaporama du plan d'actions à l'épreuve compte :</strong></p>
<ul><li>a. 5 diapositives</li><li>b. 10 à 12 diapositives</li><li>c. 20 diapositives</li><li>d. Le nombre est libre</li></ul>
<p><strong>6. (C2) Un budget de 4 000 € pour 25 rendez-vous représente un coût par rendez-vous de :</strong></p>
<ul><li>a. 100 €</li><li>b. 160 €</li><li>c. 250 €</li><li>d. 400 €</li></ul>
<p><strong>7. (C3) En B2B, la prospection par e-mail en rapport avec la profession du destinataire nécessite :</strong></p>
<ul><li>a. Son consentement préalable écrit</li><li>b. Son information et un moyen simple de s'opposer</li><li>c. Aucune condition</li><li>d. L'accord de la CNIL</li></ul>
<p><strong>8. (C3) Les données d'un prospect sans contact de sa part sont conservées au maximum :</strong></p>
<ul><li>a. 1 an</li><li>b. 3 ans</li><li>c. 5 ans</li><li>d. 10 ans</li></ul>
<p><strong>9. (C3) L'objectif d'un premier appel de prospection B2B est :</strong></p>
<ul><li>a. Signer une commande</li><li>b. Obtenir un rendez-vous qualifié</li><li>c. Négocier une remise</li><li>d. Présenter toute la gamme</li></ul>
<p><strong>10. (C3) Face à « Rappelez-moi dans six mois », on :</strong></p>
<ul><li>a. Raccroche</li><li>b. Comprend la raison et propose un échange court ou un rappel daté</li><li>c. Rappelle le lendemain</li><li>d. Envoie une remise</li></ul>
<p><strong>11. (C4) 150 joints pour 400 appels : le taux de joignabilité est de :</strong></p>
<ul><li>a. 15 %</li><li>b. 37,5 %</li><li>c. 40 %</li><li>d. 62,5 %</li></ul>
<p><strong>12. (C4) Un taux passe de 35 % à 28 %. L'écart est de :</strong></p>
<ul><li>a. −7 points</li><li>b. −7 %</li><li>c. −20 points</li><li>d. +7 points</li></ul>
<p><strong>13. (C4) Si l'amont de l'entonnoir est conforme mais que la signature décroche, l'action prioritaire est de :</strong></p>
<ul><li>a. Doubler le nombre d'appels</li><li>b. Travailler la conversion des devis (valeur, relances, objections)</li><li>c. Changer de secteur</li><li>d. Supprimer le tableau de bord</li></ul>
<p><strong>14. (C4) Une action corrective n'est terminée que lorsque :</strong></p>
<ul><li>a. Elle a été décidée</li><li>b. Son effet a été mesuré</li><li>c. Elle a été écrite</li><li>d. Le trimestre est fini</li></ul>
<h3>Corrigé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>d</td><td>Externe et défavorable.</td></tr>
<tr><td>2</td><td>b</td><td>On corrige ses faiblesses pour saisir les opportunités.</td></tr>
<tr><td>3</td><td>b</td><td>Fiabilité, date, source, recoupement.</td></tr>
<tr><td>4</td><td>c</td><td>3 / 0,30 = 10.</td></tr>
<tr><td>5</td><td>b</td><td>Format prévu à la mise en situation écrite.</td></tr>
<tr><td>6</td><td>b</td><td>4 000 / 25 = 160 €.</td></tr>
<tr><td>7</td><td>b</td><td>Article L34-5 du CPCE et doctrine de la CNIL.</td></tr>
<tr><td>8</td><td>b</td><td>Référentiel de la CNIL sur la gestion commerciale.</td></tr>
<tr><td>9</td><td>b</td><td>La vente se fait après la découverte en rendez-vous.</td></tr>
<tr><td>10</td><td>b</td><td>Comprendre, proposer, ou fixer une date précise.</td></tr>
<tr><td>11</td><td>b</td><td>150 / 400 = 0,375.</td></tr>
<tr><td>12</td><td>a</td><td>Écart entre deux taux : en points.</td></tr>
<tr><td>13</td><td>b</td><td>On agit sur l'étape qui décroche.</td></tr>
<tr><td>14</td><td>b</td><td>Planifier, faire, vérifier, agir.</td></tr>
</table>
` },
    { title: "7.12 – Cas pratique corrigé : sujet blanc type mise en situation écrite", content: `
<h3>Énoncé (1 h 30)</h3>
<p>Valvéo Industrie (entreprise fictive) confie à Léa ROUSSEL le lancement de sa gamme de vannes motorisées auprès des régies des eaux et des syndicats intercommunaux de la Drôme et de l'Ardèche (marché public) et des exploitants privés de réseaux. Dossier (données fictives) :</p>
<ul>
  <li>64 acheteurs potentiels : 40 régies et syndicats publics, 24 exploitants privés ; Valvéo compte 3 clients parmi eux.</li>
  <li>Veille : plusieurs syndicats ont annoncé des programmes de renouvellement de réseaux ; Hydrotec Process est titulaire de deux accords-cadres sur le secteur ; les avis de marchés sont publiés sur le BOAMP et les profils d'acheteurs ; un nouveau concurrent italien propose des prix inférieurs de 10 %.</li>
  <li>Valvéo : délai de livraison de 3 semaines, SAV régional, références dans le Rhône, pas de référence dans l'Ardèche, équipe réduite pour répondre aux appels d'offres.</li>
  <li>Objectif semestriel : 6 contrats (chiffre d'affaires moyen par contrat 22 000 € HT), budget 9 000 € HT.</li>
  <li>Taux historiques : 60 % des contacts aboutissent à un rendez-vous technique (acheteurs publics joignables) ; 50 % des rendez-vous débouchent sur une consultation ou un devis ; 30 % de succès sur les consultations et devis.</li>
  <li>Résultats du premier trimestre : 22 rendez-vous techniques, 9 consultations ou devis, 2 contrats (46 000 € HT), dépenses 5 600 € HT.</li>
</ul>
<p><strong>Travail demandé :</strong></p>
<ol>
  <li>Réalisez la matrice SWOT et dégagez 3 axes.</li>
  <li>Calculez par l'entonnoir inversé le nombre de consultations, de rendez-vous et de contacts nécessaires sur le semestre.</li>
  <li>Construisez le tableau de bord à mi-parcours (objectif semestriel ramené au trimestre, réalisé, écart).</li>
  <li>Analysez les écarts et proposez 3 actions correctives.</li>
  <li>Proposez le plan de votre diaporama (titres-messages).</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. SWOT.</strong> Forces : délai de 3 semaines, SAV régional, références dans le Rhône. Faiblesses : 3 clients sur 64 (4,7 %), pas de référence en Ardèche, équipe réduite pour les appels d'offres. Opportunités : programmes de renouvellement des réseaux, publication des avis de marchés permettant d'anticiper. Menaces : accords-cadres détenus par Hydrotec, concurrent italien 10 % moins cher. Axes : (1) veille systématique des avis de marchés et rencontre des services techniques en amont, dans le respect des règles de la commande publique ; (2) valoriser délai et SAV dans les mémoires techniques ; (3) créer une première référence en Ardèche (site pilote, visite d'installation).</p>
<p><strong>2. Entonnoir inversé (semestre).</strong> 6 contrats / 0,30 = 20 consultations ou devis ; 20 / 0,50 = 40 rendez-vous techniques ; 40 / 0,60 = 67 contacts (66,7 arrondi au supérieur). Comme il n'y a que 64 acheteurs potentiels, il faut contacter la quasi-totalité du marché, voire plusieurs interlocuteurs par acheteur : l'objectif est tendu et suppose d'améliorer un taux (par exemple le succès sur consultations).</p>
<p><strong>3. Tableau de bord à mi-parcours (objectif semestriel / 2).</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Objectif T1</th><th>Réalisé</th><th>Écart</th><th>Écart en %</th></tr>
<tr><td>Rendez-vous techniques</td><td>20</td><td>22</td><td>+2</td><td>+10 %</td></tr>
<tr><td>Consultations / devis</td><td>10</td><td>9</td><td>−1</td><td>−10 %</td></tr>
<tr><td>Contrats</td><td>3</td><td>2</td><td>−1</td><td>−33,3 %</td></tr>
<tr><td>CA HT</td><td>66 000 €</td><td>46 000 €</td><td>−20 000 €</td><td>−30,3 %</td></tr>
<tr><td>Dépenses HT</td><td>4 500 €</td><td>5 600 €</td><td>+1 100 €</td><td>+24,4 %</td></tr>
</table>
<p>Taux réalisés : consultations / rendez-vous = 9 / 22 = 40,9 % (prévu 50 %) ; succès = 2 / 9 = 22,2 % (prévu 30 %). Panier moyen réalisé 46 000 / 2 = 23 000 € (prévu 22 000 €).</p>
<p><strong>4. Analyse et actions.</strong> L'amont (rendez-vous) dépasse l'objectif ; la perte se situe dans la transformation en consultations et surtout dans le taux de succès (22,2 % au lieu de 30 %). Décomposition du CA : effet volume (2 − 3) × 22 000 = −22 000 € ; effet panier (23 000 − 22 000) × 2 = +2 000 € ; total −20 000 €. Actions : (a) renforcer la qualité des réponses (mémoire technique mettant en avant délai, SAV et coût global ; relecture par un collègue), impact fort ; (b) analyser avec les acheteurs les motifs de rejet des offres perdues (informations communiquées aux candidats évincés) pour ajuster, impact fort, effort faible ; (c) maîtriser les dépenses (regrouper les déplacements, rendez-vous techniques en visioconférence quand c'est possible), objectif de ramener les dépenses du T2 à 3 400 € pour tenir le budget semestriel.</p>
<p><strong>5. Diaporama.</strong> 1. Lancement des vannes motorisées – Drôme-Ardèche – semestre ; 2. 64 acheteurs, 3 clients : un marché à conquérir ; 3. Délai et SAV face à des concurrents installés ; 4. Trois axes ; 5. Cible : régies, syndicats, exploitants ; 6. 6 contrats, 20 consultations, 40 rendez-vous ; 7. Entonnoir : un objectif tendu ; 8. Actions ; 9. Planning du semestre ; 10. Budget 9 000 € ; 11. Bilan à mi-parcours et actions correctives ; 12. Décisions attendues.</p>
<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>SWOT juste et axes</td><td>4</td></tr>
<tr><td>Entonnoir inversé et analyse de faisabilité</td><td>4</td></tr>
<tr><td>Tableau de bord juste</td><td>4</td></tr>
<tr><td>Analyse des écarts et actions correctives</td><td>5</td></tr>
<tr><td>Plan du diaporama cohérent</td><td>3</td></tr>
</table>
` },
    { title: "7.13 – Sujet blanc corrigé : mise en situation orale et entretien technique", content: `
<h3>Énoncé de la simulation téléphonique (fictif)</h3>
<p>Vous êtes technico-commercial(e) chez Valvéo Industrie. Vous appelez la Salaisons de la Valloire (40 salariés, Saint-Vallier). Informations : un nouveau responsable de production, M. Faure, est arrivé il y a deux mois (information publiée sur un réseau social professionnel) ; le site nettoie ses locaux et équipements chaque jour à grande eau ; Pumpex Services entretient les pompes ; un client de Valvéo, la Fromagerie du Royans, accepte de témoigner. Objectif : obtenir un rendez-vous.</p>
<h3>Exemple de prestation attendue (corrigé)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Exemple</th><th>Points de la grille</th></tr>
<tr><td>Barrage</td><td>« Bonjour, Camille DURAND, de Valvéo Industrie à Saint-Priest. Pourriez-vous me passer M. Faure, votre responsable de production ? C'est au sujet de l'eau utilisée pour le nettoyage de la production. »</td><td>Présentation honnête, objet professionnel</td></tr>
<tr><td>Accroche</td><td>« Bonjour Monsieur Faure. Je sais que vous avez pris vos fonctions récemment ; nous accompagnons plusieurs industriels de la Drôme dans la réduction de l'eau consommée par le nettoyage. Comment s'organise ce poste chez vous ? »</td><td>Moins de 30 secondes, personnalisée, question</td></tr>
<tr><td>Découverte</td><td>« Quels volumes cela représente-t-il ? — Est-ce un sujet sur lequel vous avez des objectifs ? — Qui participerait à une décision d'investissement ? »</td><td>Questions ouvertes, qualification</td></tr>
<tr><td>Argument</td><td>« Une fromagerie du Royans a réduit sa consommation après une mesure sur site ; elle accepte d'en témoigner. »</td><td>Preuve, pas de chiffre garanti</td></tr>
<tr><td>Objection « Pumpex s'occupe de tout »</td><td>« Pumpex entretient vos pompes, et c'est très bien ; notre sujet est le recyclage de l'eau de nettoyage, les deux sont complémentaires. »</td><td>Accueil, compensation, retour à l'objectif</td></tr>
<tr><td>Objection « Je viens d'arriver, je n'ai pas le temps »</td><td>« C'est justement le bon moment pour faire un état des lieux ; 30 minutes en visioconférence, mardi 8 h 30 ou jeudi 17 h ? »</td><td>Boomerang, alternative</td></tr>
<tr><td>Conclusion</td><td>Reformulation, confirmation écrite annoncée, information sur les données et possibilité de s'opposer</td><td>Conclusion et conformité</td></tr>
</table>
<h3>Énoncé de l'entretien technique (fictif)</h3>
<p>Le jury vous remet la matrice SWOT suivante, réalisée par un collègue pour le lancement d'une offre de maintenance connectée auprès des IAA, et vous demande de l'analyser.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Forces</th><th>Faiblesses</th></tr>
<tr><td>Bonne équipe ; prix bas des concurrents ; capteurs développés en interne</td><td>Notoriété faible ; marché en croissance</td></tr>
<tr><th>Opportunités</th><th>Menaces</th></tr>
<tr><td>Délais d'Hydrotec ; notre SAV</td><td>Budgets contraints ; cybersécurité des équipements connectés</td></tr>
</table>
<h3>Corrigé de l'analyse</h3>
<ul>
  <li><strong>Erreurs de classement</strong> : « prix bas des concurrents » est une menace (externe), pas une force ; « marché en croissance » est une opportunité, pas une faiblesse ; « notre SAV » est une force (interne), pas une opportunité.</li>
  <li><strong>Éléments trop vagues</strong> : « bonne équipe » doit être précisé (compétences, effectif, disponibilité) et prouvé.</li>
  <li><strong>Élément à discuter</strong> : la cybersécurité est une menace externe (risques d'attaques), mais elle révèle aussi une exigence : si l'offre est sécurisée et le démontre, cela devient un argument (croisement forces × menaces).</li>
  <li><strong>Manques</strong> : pas d'objectif ni de périmètre précisés, pas de sources, pas de SWOT croisée ni d'axes stratégiques.</li>
  <li><strong>Version corrigée</strong> : Forces : SAV réactif, capteurs développés en interne, expertise des procédés agroalimentaires. Faiblesses : notoriété faible, absence de références sur l'offre connectée. Opportunités : marché en croissance, délais d'Hydrotec, besoin de maintenance prédictive. Menaces : prix bas des concurrents, budgets contraints, risques de cybersécurité.</li>
  <li><strong>Axes proposés</strong> : site pilote pour créer une référence ; argumentaire sécurité et retour sur investissement ; ciblage des sites qui ont subi des arrêts coûteux.</li>
</ul>
<blockquote><strong>À retenir.</strong> Face à une SWOT à analyser, procédez toujours dans cet ordre : périmètre et objectif, classement interne / externe, précision et sources, croisements, axes. Le jury apprécie une critique constructive qui propose une version améliorée.</blockquote>
` },
    { title: "7.14 – Fiches mémo de révision", content: `
<h3>Fiche mémo C1 — Veille commerciale</h3>
<ul>
  <li>Six axes : marché, clients et prospects, concurrence, technologique, réglementaire, sociétal et environnemental.</li>
  <li>Cycle : cibler, collecter, trier, analyser, diffuser, exploiter.</li>
  <li>Fiche de veille : date, auteur, axe, source et cote, fait, analyse, action, destinataires, suite donnée.</li>
  <li>Fiabilité : qui, quand, comment, recoupé, quel intérêt ; cotes A, B, C.</li>
  <li>SWOT : interne (forces, faiblesses) / externe (opportunités, menaces) ; 4 à 6 éléments par case ; précis, chiffrés, sourcés.</li>
  <li>SWOT croisée : F × O exploiter ; F × M se protéger ; f × O corriger ; f × M éviter ; 3 axes.</li>
  <li>Veille licite : jamais de fausse identité ni d'informations confidentielles obtenues de façon déloyale ; l'IA n'est pas une source.</li>
</ul>
<h3>Fiche mémo C2 — Plan d'actions commerciales</h3>
<ul>
  <li>Diagnostic : analyse ABC, taux de pénétration, anciens clients.</li>
  <li>Segmentation (homogène, mesurable, accessible, important) ; ciblage ; personas ; centre d'achat.</li>
  <li>Priorisation : potentiel × accessibilité ; scoring.</li>
  <li>Objectifs SMART ; entonnoir inversé (diviser par les taux, arrondir au supérieur) ; faisabilité en temps.</li>
  <li>Actions : volume et preuve, rapide et de fond ; fiche action (objectif, cible, description, responsable, date, budget, indicateurs).</li>
  <li>Budget : coût par rendez-vous, coût d'acquisition, poids dans le CA, valeur client.</li>
  <li>Planning (Gantt), rétroplanning, zones, tournées, semaine type, risques et parades.</li>
  <li>Diaporama : 10 à 12 diapositives, un titre-message chacune, chiffres cohérents, demande de validation.</li>
</ul>
<h3>Fiche mémo C3 — Prospecter un secteur</h3>
<ul>
  <li>Fichier : sources licites, fiche minimale, statuts, BANT, scoring, dédoublonnage, purge.</li>
  <li>RGPD : intérêt légitime (6.1.f), information (13 et 14), opposition (21), minimisation (5), sécurité (32) ; loi Informatique et libertés.</li>
  <li>E-mail B2B (article L34-5 du CPCE) : en rapport avec la profession, identité de l'émetteur, opposition simple ; B2C : consentement préalable.</li>
  <li>Téléphone : consommateurs, consentement préalable depuis le 11 août 2026 (loi du 30 juin 2025), horaires du décret de 2022 ; B2B : information et opposition.</li>
  <li>Conservation : 3 ans maximum sans contact du prospect (référentiel CNIL).</li>
  <li>IA : transparence (règlement (UE) 2024/1689), vérification, pas de données personnelles dans un outil non validé.</li>
  <li>Appel : barrage, accroche (30 s), découverte, argument CAB + preuve, proposition par alternative, objections (écouter, accueillir, questionner, répondre), confirmation écrite, CRM.</li>
</ul>
<h3>Fiche mémo C4 — Performances et actions correctives</h3>
<ul>
  <li>Indicateurs d'activité, de résultat, de rentabilité ; formules et dénominateurs précis.</li>
  <li>Tableau de bord : objectif, réalisé, écart en valeur, en % ou en points, alerte, commentaire.</li>
  <li>Analyse : où (étape qui décroche), combien (effet volume, effet panier), pourquoi (5 pourquoi, causes-effet).</li>
  <li>Actions correctives : quoi, qui, quand, combien, indicateur ; matrice impact × effort.</li>
  <li>Mise en œuvre : PDCA, tests A/B, revue hebdomadaire.</li>
  <li>Compte rendu : factuel, synthétique, orienté décision ; oral en trois messages clés.</li>
</ul>
` },
    { title: "7.15 – Second sujet blanc corrigé : étude de cas écrite sur un autre secteur", content: `
<h3>Énoncé (1 h 30)</h3>
<p>Vous êtes technico-commercial(e) chez Ateliers Lumenor (entreprise fictive, Clermont-Ferrand), qui conçoit des systèmes d'éclairage LED pilotés pour les bâtiments industriels et logistiques. On vous confie le département de l'Allier : 180 entreprises industrielles et logistiques de plus de 20 salariés, 9 clients. Données (fictives) :</p>
<ul>
  <li>Veille : hausse du prix de l'électricité ces dernières années ; obligations de réduction de la consommation d'énergie de certains bâtiments tertiaires (à vérifier au cas par cas selon la surface et l'usage) ; un concurrent national propose des installations clés en main financées par les économies d'énergie ; un installateur local est très présent.</li>
  <li>Lumenor : étude d'éclairement gratuite, pilotage par détection de présence, garantie de 7 ans, mais prix supérieur de 12 % au concurrent national, faible notoriété hors Puy-de-Dôme.</li>
  <li>Objectif semestriel : 5 installations (panier moyen 28 000 € HT), budget de prospection 7 000 € HT.</li>
  <li>Taux historiques : joignabilité 50 %, prise de rendez-vous 16 %, rendez-vous honorés 85 %, études transformées en devis 60 %, signature 35 %.</li>
  <li>Résultats du premier trimestre : 260 appels, 120 joints, 20 rendez-vous obtenus, 18 réalisés, 9 devis, 2 commandes (60 000 € HT), dépenses 3 900 € HT.</li>
</ul>
<p><strong>Travail demandé</strong> : (1) SWOT et trois axes ; (2) entonnoir inversé du semestre ; (3) tableau de bord à mi-parcours ; (4) analyse et trois actions correctives ; (5) plan du diaporama.</p>
<h3>Corrigé</h3>
<p><strong>1. SWOT.</strong> Forces : étude gratuite, pilotage intelligent, garantie de 7 ans. Faiblesses : prix supérieur de 12 %, notoriété faible dans l'Allier, 9 clients sur 180 (5 %). Opportunités : coût de l'électricité, obligations de réduction de consommation pour certains bâtiments, recherche de solutions financées. Menaces : concurrent national avec financement, installateur local implanté. Axes : (1) cibler les sites aux surfaces éclairées importantes et aux horaires étendus (logistique) ; (2) argumenter par les économies chiffrées dans l'étude gratuite et la garantie ; (3) construire des références dans l'Allier (visite d'un site équipé, partenariat avec un installateur local plutôt qu'affrontement).</p>
<p><strong>2. Entonnoir inversé (semestre).</strong> 5 / 0,35 = 14,3, soit 15 devis ; 15 / 0,60 = 25 études (rendez-vous réalisés) ; 25 / 0,85 = 29,4, soit 30 rendez-vous ; 30 / 0,16 = 187,5, soit 188 joints ; 188 / 0,50 = 376 appels.</p>
<p><strong>3. Tableau de bord à mi-parcours (objectif ÷ 2).</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Objectif T1</th><th>Réalisé</th><th>Écart</th></tr>
<tr><td>Appels</td><td>188</td><td>260</td><td>+72 (+38,3 %)</td></tr>
<tr><td>Rendez-vous obtenus</td><td>15</td><td>20</td><td>+5 (+33,3 %)</td></tr>
<tr><td>Devis</td><td>7,5</td><td>9</td><td>+1,5 (+20 %)</td></tr>
<tr><td>Commandes</td><td>2,5</td><td>2</td><td>−0,5 (−20 %)</td></tr>
<tr><td>CA HT</td><td>70 000 €</td><td>60 000 €</td><td>−10 000 € (−14,3 %)</td></tr>
<tr><td>Dépenses HT</td><td>3 500 €</td><td>3 900 €</td><td>+400 € (+11,4 %)</td></tr>
</table>
<p>Taux réalisés : joignabilité 120 / 260 = 46,2 % ; prise de rendez-vous 20 / 120 = 16,7 % ; réalisation 18 / 20 = 90 % ; devis 9 / 18 = 50 % ; signature 2 / 9 = 22,2 %. Panier moyen : 30 000 €.</p>
<p><strong>4. Analyse et actions.</strong> L'activité amont dépasse l'objectif (beaucoup d'appels, bon taux de rendez-vous) mais la signature décroche (22,2 % au lieu de 35 %) : l'effort est mal converti. Décomposition du CA : effet volume (2 − 2,5) × 28 000 = −14 000 € ; effet panier (30 000 − 28 000) × 2 = +4 000 € ; total −10 000 €. Actions : (a) intégrer à chaque devis un calcul des économies d'énergie et de la durée de retour sur investissement, avec la garantie de 7 ans valorisée ; (b) étudier avec la direction une offre de financement pour répondre au concurrent national ; (c) relances structurées des devis et rendez-vous de présentation du devis avec le décideur financier. Ralentir le volume d'appels au profit du suivi des devis permettra aussi de contenir les dépenses.</p>
<p><strong>5. Diaporama.</strong> 1. Plan de développement de l'Allier ; 2. 180 cibles, 5 % de pénétration ; 3. Une offre performante mais plus chère ; 4. Trois axes ; 5. Cible logistique et industrielle ; 6. 5 installations au semestre ; 7. 376 appels pour 30 rendez-vous ; 8. Actions ; 9. Planning ; 10. Budget 7 000 € ; 11. Bilan à mi-parcours : une signature à reconquérir ; 12. Décisions attendues (outil de calcul, financement).</p>
<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>SWOT et axes</td><td>4</td></tr>
<tr><td>Entonnoir inversé</td><td>4</td></tr>
<tr><td>Tableau de bord et taux</td><td>4</td></tr>
<tr><td>Analyse (étape qui décroche, effets volume et panier) et actions</td><td>5</td></tr>
<tr><td>Diaporama</td><td>3</td></tr>
</table>
` },
    { title: "7.16 – Grille d'autoévaluation avant l'épreuve", content: `
<p>Avant de vous présenter à l'épreuve, évaluez-vous honnêtement sur chaque point : <strong>1</strong> = je ne sais pas faire ; <strong>2</strong> = je sais faire avec un modèle ; <strong>3</strong> = je sais faire seul(e) ; <strong>4</strong> = je sais faire et l'expliquer au jury. Pour chaque note inférieure à 3, reprenez la section du support indiquée et refaites l'exercice correspondant.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Compétence</th><th>Je sais…</th><th>Note (1 à 4)</th><th>À revoir</th></tr>
<tr><td>C1</td><td>Définir les axes et les questions de ma veille</td><td></td><td>2.2</td></tr>
<tr><td>C1</td><td>Choisir des sources fiables et coter une information</td><td></td><td>2.3</td></tr>
<tr><td>C1</td><td>Rédiger une fiche de veille et une synthèse mensuelle</td><td></td><td>2.5, 2.14</td></tr>
<tr><td>C1</td><td>Construire une grille concurrentielle et une carte de positionnement</td><td></td><td>2.7</td></tr>
<tr><td>C1</td><td>Construire une SWOT juste, la croiser et en tirer 3 axes</td><td></td><td>2.8, 2.9</td></tr>
<tr><td>C1</td><td>Répondre aux questions du jury sur ma SWOT</td><td></td><td>2.10, 7.4</td></tr>
<tr><td>C2</td><td>Réaliser une analyse ABC et calculer un taux de pénétration</td><td></td><td>3.2</td></tr>
<tr><td>C2</td><td>Segmenter, cibler et prioriser (potentiel × accessibilité, scoring)</td><td></td><td>3.3, 3.4</td></tr>
<tr><td>C2</td><td>Calculer un entonnoir inversé et vérifier la faisabilité</td><td></td><td>3.5</td></tr>
<tr><td>C2</td><td>Choisir les actions, construire le budget et les ratios</td><td></td><td>3.6, 3.7</td></tr>
<tr><td>C2</td><td>Construire un planning, un rétroplanning et organiser mon secteur</td><td></td><td>3.8, 3.9</td></tr>
<tr><td>C2</td><td>Produire un diaporama de 10 à 12 diapositives à titres-messages</td><td></td><td>3.11</td></tr>
<tr><td>C3</td><td>Construire et qualifier un fichier conforme dans un CRM</td><td></td><td>4.3, 4.4, 4.6</td></tr>
<tr><td>C3</td><td>Expliquer les règles de la prospection B2B et B2C (e-mail, téléphone, IA)</td><td></td><td>4.7, 4.14</td></tr>
<tr><td>C3</td><td>Rédiger un e-mail de prospection et une séquence multicanale</td><td></td><td>4.8, 4.9</td></tr>
<tr><td>C3</td><td>Mener un appel complet jusqu'au rendez-vous confirmé</td><td></td><td>5.4 à 5.10</td></tr>
<tr><td>C3</td><td>Traiter au moins douze objections courantes</td><td></td><td>5.8, 5.15</td></tr>
<tr><td>C4</td><td>Calculer les indicateurs et exprimer les écarts (valeur, %, points)</td><td></td><td>6.2, 6.3</td></tr>
<tr><td>C4</td><td>Construire un tableau de bord lisible dans un tableur</td><td></td><td>6.3, 6.14</td></tr>
<tr><td>C4</td><td>Identifier l'étape qui décroche, décomposer un écart de CA</td><td></td><td>6.4</td></tr>
<tr><td>C4</td><td>Rechercher les causes et prioriser des actions correctives</td><td></td><td>6.5, 6.6</td></tr>
<tr><td>C4</td><td>Rédiger un compte rendu et le présenter en trois messages</td><td></td><td>6.8, 6.13</td></tr>
</table>
<blockquote><strong>Conseil final.</strong> Les dernières semaines avant l'épreuve, refaites en conditions réelles (chronomètre, sans support) un sujet blanc écrit, deux simulations d'appel avec un partenaire et une présentation orale de votre SWOT. La régularité de l'entraînement compte davantage que les révisions de dernière minute.</blockquote>
` },
    { title: "7.17 – Les douze erreurs à éviter le jour de l'épreuve", content: `
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Erreur</th><th>Ce qu'il faut faire à la place</th></tr>
<tr><td>1</td><td>Commencer l'étude de cas sans lire toutes les questions</td><td>Lire d'abord les questions, puis le dossier en annotant</td></tr>
<tr><td>2</td><td>Ne pas respecter le minutage de l'épreuve écrite</td><td>Suivre le découpage : analyse, tableau de bord, diaporama, relecture</td></tr>
<tr><td>3</td><td>Inventer des données sans le dire</td><td>Poser des hypothèses explicites et les signaler</td></tr>
<tr><td>4</td><td>Classer le prix de l'entreprise en menace dans la SWOT</td><td>Interne : faiblesse ; le prix bas du concurrent est la menace</td></tr>
<tr><td>5</td><td>Présenter une SWOT sans croisement ni axes</td><td>Toujours conclure par la SWOT croisée et trois axes reliés au plan</td></tr>
<tr><td>6</td><td>Calculer un taux sur le mauvais dénominateur ou exprimer un écart de taux en %</td><td>Préciser la base ; écarts de taux en points</td></tr>
<tr><td>7</td><td>Des chiffres différents entre le diaporama et le tableau de bord</td><td>Relire la cohérence des objectifs, de l'entonnoir et du budget</td></tr>
<tr><td>8</td><td>Un diaporama surchargé de texte, sans titres-messages</td><td>10 à 12 diapositives, un message chiffré par diapositive</td></tr>
<tr><td>9</td><td>Pendant la simulation d'appel, ne poser aucune question et vouloir vendre</td><td>Découvrir, argumenter brièvement, viser le rendez-vous</td></tr>
<tr><td>10</td><td>Perdre son calme face à une objection ou insister lourdement</td><td>Écouter, accueillir, questionner, répondre ; savoir s'arrêter</td></tr>
<tr><td>11</td><td>Oublier le cadre juridique (opposition, information, consentement des consommateurs)</td><td>Mentionner l'information des personnes et le respect des oppositions</td></tr>
<tr><td>12</td><td>Se justifier longuement face à une critique du jury</td><td>Reconnaître le point, proposer une amélioration, rester factuel</td></tr>
</table>
<h3>Le jour J, en résumé</h3>
<ul>
  <li><strong>Avant</strong> : matériel prêt, portfolio relu, arrivée en avance, respiration calme.</li>
  <li><strong>Pendant l'écrit</strong> : méthode, minutage, cohérence des chiffres.</li>
  <li><strong>Pendant l'oral</strong> : structure, écoute, preuves chiffrées, courtoisie.</li>
  <li><strong>Pendant l'entretien</strong> : périmètre, classement, sources, croisements, axes, actions.</li>
  <li><strong>Après</strong> : noter ce qui a bien fonctionné et ce qui serait à améliorer, utile pour la suite du parcours et le bloc 2.</li>
</ul>
<blockquote><strong>Mot de la fin.</strong> Le bloc 1 évalue une démarche que vous pratiquerez tous les jours comme technico-commercial : comprendre son marché, décider de ses priorités, aller chercher ses clients avec méthode et respect, mesurer et corriger. Les productions de votre portfolio sont déjà des outils de travail ; continuez à les utiliser après la formation.</blockquote>
` },
  ],
};
