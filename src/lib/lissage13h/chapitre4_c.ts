import type { CourseChapter } from "../courseContent";

/** Chapitre 4 (Module 4 – C4), partie C : prix et carte, veille, évaluation finale, quiz corrigé, cas pratique corrigé. */
export const SECTIONS_4_C: CourseChapter["sections"] = [
  {
    title: "4.10 – Fixer le prix d'un lissage brésilien et l'ajouter à la carte du salon",
    content: `<h3>Pourquoi le prix fait partie de la compétence</h3>
<p>Ajouter le lissage brésilien à sa carte, c'est le projet de Nadia depuis le début de la formation. Un prix mal construit a des conséquences directes sur la qualité et la sécurité : un prix trop bas pousse à acheter des produits bon marché d'origine douteuse, à raccourcir les temps de pose, à travailler par mèches épaisses pour aller plus vite ; un prix trop haut, mal expliqué, génère des réclamations du type « c'était trop cher pour le résultat ». Le prix juste couvre le temps réel, les produits conformes, les équipements de sécurité, et laisse une marge qui permet de vivre de son métier.</p>

<h3>Les composantes du coût d'une prestation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Composante</th><th>Ce qu'elle comprend</th><th>Comment l'estimer</th></tr>
<tr><td>Produit de lissage</td><td>Quantité réellement utilisée, qui dépend de la longueur, de la densité et de la porosité</td><td>Prix d'achat du flacon divisé par son volume, multiplié par la quantité notée sur les fiches clientes (la fiche sert aussi à cela)</td></tr>
<tr><td>Produits annexes</td><td>Shampoing clarifiant, masque ou soin de finition, protecteur éventuel</td><td>Même calcul, sur la base des quantités moyennes</td></tr>
<tr><td>Consommables et EPI</td><td>Gants nitrile, serviettes ou papier à usage unique, cape, pinces, entretien du matériel, filtres de l'aspiration</td><td>Coût moyen par prestation sur un mois</td></tr>
<tr><td>Temps de travail</td><td>Accueil et diagnostic, tests, préparation du poste, prestation, finitions, conseils, nettoyage, fiche, suivi J+7 et J+30</td><td>Temps total réellement passé, pas seulement le temps « au fauteuil »</td></tr>
<tr><td>Charges de structure</td><td>Location du fauteuil ou du local, énergie, assurance professionnelle, cotisations, comptabilité, formation, amortissement du fer et de l'aspiration</td><td>Charges mensuelles divisées par le nombre d'heures facturables du mois : c'est le coût horaire</td></tr>
</table>

<h3>Exemple chiffré (chiffres fictifs, à adapter à sa situation)</h3>
<p>Les montants ci-dessous sont des hypothèses pédagogiques destinées à montrer la méthode ; ils ne constituent ni un prix de marché ni une recommandation. Chaque professionnelle refait le calcul avec ses propres chiffres, idéalement avec son comptable.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément (cheveux mi-longs, densité moyenne)</th><th>Hypothèse de Nadia</th></tr>
<tr><td>Coût horaire (charges de structure et rémunération visée, divisées par ses heures facturables)</td><td>40 € de l'heure</td></tr>
<tr><td>Temps total (diagnostic, prestation, finitions, nettoyage, fiche, suivi)</td><td>3 h, soit 120 €</td></tr>
<tr><td>Produit de lissage (quantité moyenne notée sur ses fiches)</td><td>12 €</td></tr>
<tr><td>Produits annexes</td><td>4 €</td></tr>
<tr><td>Consommables et EPI</td><td>3 €</td></tr>
<tr><td>Coût de revient</td><td>139 €</td></tr>
<tr><td>Prix envisagé, arrondi après comparaison avec les salons du secteur</td><td>160 €</td></tr>
</table>
<p>Nadia refait le calcul pour les cheveux courts (moins de temps, moins de produit), longs et très longs ou très denses (plus de temps, plus de produit). Elle obtient une grille par longueur et densité, plus lisible pour la cliente qu'un prix unique. Elle prévoit un prix sur devis après diagnostic pour les chevelures très longues et très denses, car l'écart de temps peut être important. Si elle est assujettie à la TVA, elle raisonne en prix hors taxes pour le calcul et affiche des prix toutes taxes comprises.</p>

<h3>Les erreurs de calcul fréquentes</h3>
<ul>
<li>Ne compter que le temps d'application et de fer, en oubliant le diagnostic, les tests, le nettoyage et le suivi.</li>
<li>Oublier l'amortissement du matériel de sécurité (aspiration, fer de qualité à température réglable) et des EPI.</li>
<li>Copier le prix d'un concurrent sans savoir ce qu'il inclut (diagnostic, coupe, soin, suivi).</li>
<li>Proposer un prix d'appel très bas « pour lancer la prestation », difficile à remonter ensuite.</li>
<li>Faire varier le prix au moment de payer : tout supplément (longueur, densité, coupe, soin) s'annonce et s'accepte avant la prestation.</li>
</ul>

<h3>Présenter la prestation sur la carte de Maison Kalia</h3>
<p>Les prix des prestations doivent être affichés de façon visible et lisible, conformément à la réglementation sur l'affichage des prix des prestations de coiffure, et la cliente doit connaître le prix avant la prestation. Au-delà de l'obligation, une présentation claire réduit les malentendus. Exemple de rédaction proposée par Nadia :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique de la carte</th><th>Texte</th></tr>
<tr><td>Intitulé</td><td>Lissage brésilien (discipline et anti-frisottis)</td></tr>
<tr><td>Description</td><td>Diagnostic du cheveu et du cuir chevelu, test préalable selon le produit, soin lissant appliqué mèche par mèche et fixé au fer, finitions, conseils d'entretien écrits, suivi à une semaine et à un mois.</td></tr>
<tr><td>Durée indicative</td><td>De 2 h 30 à 4 h selon la longueur et la densité</td></tr>
<tr><td>Prix</td><td>Courts / mi-longs / longs : prix affichés ; très longs ou très denses : sur devis après diagnostic</td></tr>
<tr><td>À savoir</td><td>Rendez-vous de diagnostic préalable conseillé. Le lissage discipline et réduit le volume ; il ne remplace pas un défrisage. Tenue variable selon le cheveu et l'entretien.</td></tr>
</table>

<h3>Faire connaître la prestation sans survendre</h3>
<ul>
<li>Publier des photos avant/après uniquement avec l'accord écrit des clientes, sans retouche trompeuse et avec la mention de la nature du cheveu.</li>
<li>Éviter les promesses interdites ou trompeuses : « définitif », « sans aucun produit chimique », « 100 % naturel », « sans risque ».</li>
<li>Proposer un rendez-vous de diagnostic court, gratuit ou déductible, qui permet de vérifier les contre-indications et d'annoncer un prix précis.</li>
<li>Associer la prestation à une offre d'entretien : vente conseillée du shampoing doux et du masque de la gamme, sans obligation d'achat.</li>
</ul>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Prix = temps total réel multiplié par le coût horaire, plus produits, annexes, consommables et EPI ; puis comparaison avec le marché.</li>
<li>Une grille par longueur et densité, avec un devis pour les cas atypiques, évite les surprises.</li>
<li>Prix affichés et connus avant la prestation ; tout supplément s'annonce avant.</li>
<li>Un prix trop bas pousse aux mauvaises pratiques de sécurité : produit douteux, temps raccourcis, mèches épaisses.</li>
</ul></div>`,
  },
  {
    title: "4.11 – Rester en veille après la formation",
    content: `<h3>Pourquoi la veille est indispensable pour le lissage</h3>
<p>Le lissage capillaire est un domaine où les formules, les connaissances scientifiques et la réglementation évoluent. Des substances autrefois répandues sont désormais encadrées ou mises en cause, des alertes sanitaires sont publiées, de nouveaux produits apparaissent avec des promesses commerciales qui ne sont pas toujours vérifiées. Une coiffeuse qui a appris le lissage brésilien il y a quelques années et n'a pas suivi ces évolutions peut, de bonne foi, utiliser un produit ou un geste qui n'est plus recommandé. La veille fait donc partie de la compétence C4 : elle protège la cliente, la professionnelle et l'activité.</p>

<h3>Les sujets à surveiller</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Sujet</th><th>Ce qu'il faut suivre</th></tr>
<tr><td>Réglementation des cosmétiques</td><td>Évolutions du règlement (CE) n° 1223/2009 et de ses annexes (substances interdites ou restreintes), notamment pour les substances utilisées dans les lissages</td></tr>
<tr><td>Alertes sanitaires</td><td>Communications de l'ANSM et des autorités européennes sur les produits de lissage (acide glyoxylique, formaldéhyde et libérateurs de formaldéhyde, produits non conformes retirés du marché)</td></tr>
<tr><td>Produits utilisés</td><td>Changement de formule, nouvelle notice, nouvelle FDS, rappels de lots par le fabricant</td></tr>
<tr><td>Santé et sécurité au travail</td><td>Recommandations de prévention du risque chimique dans les salons de coiffure (ventilation, EPI, organisation), mise à jour du document unique d'évaluation des risques</td></tr>
<tr><td>Techniques</td><td>Nouvelles méthodes d'application, outils (fers à température précise, aspirations), approches adaptées aux cheveux texturés</td></tr>
<tr><td>Attentes des clientes</td><td>Demandes nouvelles, retours d'expérience, avis, tendances de coiffure</td></tr>
</table>

<h3>Les sources fiables</h3>
<ul>
<li>Le site de l'ANSM (rubriques sur les produits cosmétiques et les alertes), et le portail officiel de signalement des événements sanitaires indésirables.</li>
<li>Les textes officiels de l'Union européenne sur les cosmétiques, consultables en ligne.</li>
<li>Les organismes de prévention des risques professionnels et la médecine du travail.</li>
<li>Les organisations professionnelles de la coiffure et leurs publications.</li>
<li>Les fabricants et distributeurs, pour les notices, FDS et rappels de lots, en gardant un regard critique sur les arguments commerciaux.</li>
<li>Les formations continues et les échanges entre professionnelles.</li>
</ul>
<p>Les vidéos et publications de réseaux sociaux peuvent donner des idées, mais elles ne sont pas des sources de sécurité : une technique « virale » n'est jamais une preuve de conformité.</p>

<h3>Organiser sa veille simplement</h3>
<ol>
<li>Choisir trois ou quatre sources fiables et les consulter à intervalle régulier (par exemple une fois par mois), en notant la date de consultation.</li>
<li>S'abonner aux lettres d'information des organismes officiels et professionnels lorsque c'est possible.</li>
<li>À chaque nouveau lot ou nouveau produit, relire la notice et la FDS et les comparer aux précédentes.</li>
<li>Tenir un carnet de veille : date, source, information, conséquence pour la pratique (« rien à changer », « nouvelle consigne à ajouter au document cliente », « produit à remplacer »).</li>
<li>Mettre à jour en conséquence le document de conseils remis aux clientes, la fiche cliente et l'évaluation des risques du salon.</li>
</ol>

<h3>Exemple du fil rouge : le carnet de veille de Nadia</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Date</th><th>Source</th><th>Information</th><th>Conséquence pour Nadia</th></tr>
<tr><td>Mois 1</td><td>Site de l'ANSM</td><td>Rappel de vigilance sur certains lissages contenant de l'acide glyoxylique</td><td>Vérifier la composition de son produit ; ajouter une question sur les antécédents rénaux à l'entretien et orienter vers un médecin en cas de doute ; rappeler à chaque cliente de signaler tout malaise inhabituel dans les jours suivants</td></tr>
<tr><td>Mois 2</td><td>Fabricant</td><td>Nouvelle version de la notice : délai sans lavage modifié</td><td>Mettre à jour le document de conseils remis aux clientes</td></tr>
<tr><td>Mois 3</td><td>Organisation professionnelle</td><td>Guide de prévention du risque chimique en salon</td><td>Revoir l'emplacement de l'aspiration ; en parler avec le gérant de Maison Kalia pour le document unique</td></tr>
</table>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La veille porte sur la réglementation, les alertes sanitaires, les produits, la sécurité au travail, les techniques et les attentes des clientes.</li>
<li>Sources fiables : ANSM, textes officiels, prévention des risques, organisations professionnelles, fabricants (avec esprit critique).</li>
<li>Un carnet de veille simple relie chaque information à une action concrète.</li>
</ul></div>`,
  },
  {
    title: "4.12 – L'évaluation finale de la formation, le bilan et l'attestation",
    content: `<h3>Ce que mesure l'évaluation finale</h3>
<p>La formation « Réaliser un lissage brésilien » organisée par SYA HAIR dure 13 heures sur deux jours, en présentiel, dans la salle de formation de Ris-Orangis, en groupes de une à cinq personnes. L'évaluation finale est une évaluation interne qui mesure l'atteinte des objectifs de la formation et l'acquisition des compétences C1 à C4. Ses résultats servent à la stagiaire (savoir ce qui est acquis et ce qu'elle doit encore travailler) et à l'organisme (attester les acquis, améliorer la formation). Elle s'appuie sur trois éléments : l'évaluation pratique sur modèle, le QCM final et le bilan individuel. La formatrice, Djegui DEMBELE, conduit l'ensemble.</p>
<p>Rappel du parcours d'évaluation : un test de positionnement en début de formation, des QCM et des mises en situation corrigées à la fin de chaque module, puis l'évaluation finale. La comparaison entre le test de positionnement et l'évaluation finale permet de mesurer la progression.</p>

<h3>Déroulé de l'après-midi du jour 2 (13h30 – 16h30)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Horaire</th><th>Séquence</th><th>Modalité</th></tr>
<tr><td>13h30 – 14h15</td><td>Finitions sur les modèles du matin, contrôle du résultat, présentation à la modèle, conseils oraux et remise du document d'entretien (sections 4.1 à 4.4) ; fin de l'observation pratique</td><td>Pratique individuelle sur modèle, observée avec la grille</td></tr>
<tr><td>14h15 – 15h00</td><td>Suivi, fiche cliente et traçabilité, incidents et premiers gestes, cosmétovigilance, réclamations (4.5 à 4.9)</td><td>Apports courts, remplissage de la fiche de la modèle, mises en situation (picotements, réclamation)</td></tr>
<tr><td>15h00 – 15h10</td><td>Pause</td><td>—</td></tr>
<tr><td>15h10 – 15h40</td><td>Prix, carte et veille (4.10 et 4.11) ; QCM final</td><td>Calcul du prix de sa propre prestation ; QCM individuel sur table</td></tr>
<tr><td>15h40 – 16h10</td><td>Quiz et cas pratique du chapitre (4.13 et 4.14), correction commentée</td><td>Individuel puis collectif</td></tr>
<tr><td>16h10 – 16h30</td><td>Bilan individuel, questionnaire de satisfaction à chaud, remise de l'attestation de fin de formation</td><td>Entretien individuel court</td></tr>
</table>

<h3>L'évaluation pratique sur modèle</h3>
<p>Elle porte sur l'ensemble de la prestation réalisée sur modèle pendant le module 3 et terminée au début du module 4. La formatrice observe chaque stagiaire avec une grille à points. Certains critères de sécurité sont <strong>bloquants</strong> : s'ils ne sont pas respectés, la compétence correspondante ne peut pas être validée, quel que soit le total de points, car ils engagent la santé de la cliente ou de la coiffeuse.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Compétence</th><th>Critères observés</th><th>Points</th></tr>
<tr><td>C1 – Accueil et diagnostic</td><td>Entretien avec questions ouvertes ; questionnaire de santé complet ; diagnostic du cheveu (nature, porosité, élasticité, densité, historique chimique) et du cuir chevelu ; repérage des contre-indications (bloquant : réaliser malgré une contre-indication)</td><td>/4</td></tr>
<tr><td>C2 – Produit et poste</td><td>Produit adapté au diagnostic, étiquetage et notice vérifiés ; ventilation ou aspiration en fonctionnement, gants nitrile, protection de la peau et des yeux ; fer réglé selon la notice (bloquant : absence de ventilation ou d'EPI)</td><td>/4</td></tr>
<tr><td>C3 – Protocole</td><td>Shampoing clarifiant, séparation propre, application mèche par mèche à distance du cuir chevelu, temps de pose respecté, séchage complet, passage du fer par fines mèches selon la notice, rinçage et masque si prévus (bloquant : application sur le cuir chevelu ou fer sur cheveux humides)</td><td>/6</td></tr>
<tr><td>C4 – Finitions, conseils, traçabilité</td><td>Contrôle du résultat, présentation à la modèle, conseils oraux et document remis adaptés au produit, fiche cliente complète (produit, lot, temps de pose, température, observations), suivi J+7 et J+30 planifié</td><td>/6</td></tr>
<tr><td colspan="2"><strong>Total</strong></td><td><strong>/20</strong></td></tr>
</table>
<p>Pour chaque compétence, la formatrice note aussi une appréciation : <strong>acquis</strong>, <strong>en cours d'acquisition</strong> ou <strong>non acquis</strong>, accompagnée d'une observation factuelle (« fer réglé conformément à la notice, mèches parfois trop épaisses à la nuque »).</p>

<h3>Le QCM final</h3>
<p>Le QCM final porte sur les quatre modules : diagnostic et contre-indications, produits et sécurité, protocole, finitions et suivi. Il comprend des questions à choix unique ou multiple, corrigées collectivement afin que chaque erreur devienne un apprentissage. Il complète l'évaluation pratique : une bonne note au QCM ne compense pas un critère de sécurité bloquant non respecté en pratique, et inversement, une erreur de vocabulaire au QCM n'empêche pas de valider une compétence parfaitement démontrée en pratique.</p>

<h3>Le bilan individuel</h3>
<p>Le bilan est un échange court entre la formatrice et chaque stagiaire. Il reprend :</p>
<ul>
<li>les résultats de l'évaluation pratique et du QCM, compétence par compétence ;</li>
<li>la progression depuis le test de positionnement ;</li>
<li>les points forts et les points à travailler, avec des conseils concrets (s'entraîner sur têtes malléables, revoir une section du support) ;</li>
<li>le projet professionnel de la stagiaire (pour Nadia : ajouter la prestation à sa carte à Maison Kalia) et les étapes suivantes : choix du produit, équipement du poste, rédaction du document de conseils, calcul du prix ;</li>
<li>le recueil de son avis sur la formation (questionnaire de satisfaction à chaud), complété plus tard par un questionnaire à froid.</li>
</ul>

<h3>L'attestation de fin de formation</h3>
<p>À l'issue de la formation, SYA HAIR remet à chaque stagiaire une attestation de fin de formation. Conformément au Code du travail, elle mentionne les objectifs, la nature et la durée de l'action, ainsi que les résultats de l'évaluation des acquis de la formation. Elle indique l'intitulé « Réaliser un lissage brésilien », la durée de 13 heures, les dates, le lieu et les compétences évaluées avec leur niveau d'acquisition. Ce document atteste du suivi de la formation et des acquis constatés ; il ne s'agit pas d'un diplôme. Les feuilles d'émargement signées par demi-journée attestent, de leur côté, de l'assiduité.</p>

<h3>Et après la formation ?</h3>
<ul>
<li>S'entraîner d'abord sur têtes malléables et sur des modèles de l'entourage avant de proposer la prestation à des clientes, en tenant des fiches comme pour une vraie cliente.</li>
<li>Équiper le poste : aspiration ou ventilation efficace, fer à température réglable, EPI, trousse de premiers secours, affichage des numéros d'urgence, FDS accessibles.</li>
<li>Choisir un produit conforme, étiqueté en français, avec notice et FDS, et commencer la veille (4.11).</li>
<li>Recontacter la formatrice en cas de question : le lien avec l'organisme ne s'arrête pas le dernier jour.</li>
</ul>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>L'évaluation finale est interne : pratique sur modèle avec grille /20 et critères de sécurité bloquants, QCM final, bilan individuel.</li>
<li>Chaque compétence C1 à C4 reçoit un niveau (acquis, en cours, non acquis) et une observation factuelle.</li>
<li>L'attestation de fin de formation mentionne objectifs, nature, durée et résultats de l'évaluation des acquis ; ce n'est pas un diplôme.</li>
<li>Après la formation : entraînement, équipement du poste, produit conforme, veille.</li>
</ul></div>`,
  },
  {
    title: "4.13 – Quiz corrigé du chapitre",
    content: `<h3>Questions</h3>
<p><strong>1.</strong> Après un lissage réalisé avec un produit sans rinçage, le délai avant le premier lavage :<br>A. Est toujours de 24 heures<br>B. Est celui indiqué par la notice du produit utilisé, que la coiffeuse cite et écrit dans le document remis<br>C. N'existe pas si la cliente utilise un shampoing sans sulfates<br>D. Est fixé librement par la coiffeuse selon son expérience</p>
<p><strong>2.</strong> Pourquoi conseille-t-on un shampoing sans sulfates après un lissage brésilien ?<br>A. Parce qu'il mousse davantage<br>B. Parce que les sulfates sont des agents lavants puissants qui accélèrent l'élimination des actifs du lissage<br>C. Parce qu'il remplace la protection thermique<br>D. Parce qu'il prolonge le lissage de façon définitive</p>
<p><strong>3.</strong> Yasmine nage trois fois par semaine. Le conseil le plus adapté est :<br>A. Arrêter la natation<br>B. Mouiller les cheveux à l'eau douce avant, porter un bonnet, rincer immédiatement après, laver avec un shampoing doux et faire un masque régulièrement<br>C. Appliquer un shampoing clarifiant après chaque séance pour retirer le chlore<br>D. Refaire un lissage tous les mois</p>
<p><strong>4.</strong> Quelles informations de traçabilité doivent figurer sur la fiche après un lissage ? (plusieurs réponses)<br>A. Le nom du produit et son numéro de lot<br>B. La température du fer et le nombre de passages<br>C. Le temps de pose réel<br>D. La marque du téléphone de la cliente</p>
<p><strong>5.</strong> Pendant le passage du fer, une cliente reçoit une projection de produit dans l'œil. Le premier geste est :<br>A. Lui demander de frotter l'œil pour faire sortir le produit<br>B. Appliquer un collyre de la trousse<br>C. Rincer immédiatement et longuement l'œil à l'eau courante tiède, paupières écartées, puis demander un avis médical<br>D. Attendre quelques minutes pour voir si la gêne passe</p>
<p><strong>6.</strong> Le fer touche l'oreille de la cliente et provoque une brûlure. Que faites-vous ?<br>A. Vous appliquez de la glace directement sur la brûlure<br>B. Vous refroidissez sous l'eau courante tempérée pendant plusieurs minutes, sans corps gras, et demandez un avis médical si la brûlure est étendue, profonde ou avec cloque<br>C. Vous percez la cloque pour soulager<br>D. Vous appliquez le masque de la gamme pour hydrater</p>
<p><strong>7.</strong> Une cliente asthmatique tousse et a du mal à respirer pendant le passage du fer. Vous :<br>A. Terminez rapidement la mèche en cours<br>B. Arrêtez, l'amenez à l'air frais, l'installez assise, l'aidez à prendre son traitement de crise s'il est prescrit, et appelez le 15 ou le 112 si la gêne persiste<br>C. Lui donnez un verre d'eau froide et reprenez<br>D. Augmentez la température pour finir plus vite</p>
<p><strong>8.</strong> Une cliente vous apprend qu'elle a été hospitalisée quelques jours après son lissage. Vous :<br>A. Attendez de savoir si c'est lié au produit avant de faire quoi que ce soit<br>B. Jetez le flacon par précaution<br>C. Lui transmettez le nom du produit et le numéro de lot, déclarez l'effet indésirable sur le portail officiel de signalement, informez la personne responsable du produit et conservez le flacon<br>D. Publiez un avertissement sur les réseaux sociaux du salon</p>
<p><strong>9.</strong> Dans le calcul du prix d'un lissage, le temps de travail à prendre en compte est :<br>A. Uniquement le temps de passage du fer<br>B. Uniquement le temps d'application<br>C. Le temps total réel : diagnostic, tests, prestation, finitions, nettoyage, fiche et suivi<br>D. Le temps annoncé par le fabricant sur le flacon</p>
<p><strong>10.</strong> L'attestation remise à la fin de la formation « Réaliser un lissage brésilien » :<br>A. Est un diplôme d'État de coiffure<br>B. Mentionne les objectifs, la nature, la durée de l'action et les résultats de l'évaluation des acquis<br>C. Autorise à former d'autres coiffeuses<br>D. N'est remise que si la stagiaire a obtenu 20 sur 20</p>

<h3>Correction</h3>
<p><strong>1 – B.</strong> Les délais varient d'un produit à l'autre ; seule la notice du produit utilisé fait foi. La coiffeuse la cite à la cliente et la reporte dans le document de conseils. Un délai « de mémoire » ou emprunté à une autre marque peut compromettre la fixation (section 4.3).</p>
<p><strong>2 – B.</strong> Les sulfates nettoient fort et emportent plus vite les actifs déposés par le lissage. Un shampoing doux mousse moins mais lave correctement ; il ne remplace pas la protection thermique et ne rend pas le lissage définitif (4.3).</p>
<p><strong>3 – B.</strong> La baignade n'est pas interdite : un cheveu déjà mouillé à l'eau douce absorbe moins de chlore, le bonnet limite le contact, le rinçage et le shampoing doux éliminent le chlore. Le shampoing clarifiant éliminerait le lissage, et des lissages mensuels sensibiliseraient la fibre (4.4, 4.5).</p>
<p><strong>4 – A, B et C.</strong> Produit, lot, temps de pose réel, température du fer et nombre de passages permettent de reproduire la prestation, d'expliquer un résultat et de retrouver le produit en cas de réaction. Le téléphone de la cliente n'a rien à faire sur la fiche (minimisation des données, 4.6).</p>
<p><strong>5 – C.</strong> En cas de projection oculaire, le rinçage immédiat, abondant et prolongé à l'eau courante est le geste prioritaire, sans frotter et sans produit ajouté ; un avis médical rapide est nécessaire, flacon ou photo de l'étiquette à l'appui (4.7).</p>
<p><strong>6 – B.</strong> Une brûlure se refroidit à l'eau courante tempérée pendant plusieurs minutes. Glace, corps gras et percement de cloque aggravent les lésions ou le risque d'infection. Un avis médical s'impose pour une brûlure étendue, profonde, avec cloque ou au visage (4.7).</p>
<p><strong>7 – B.</strong> Une gêne respiratoire impose d'arrêter la source d'exposition, d'aérer, d'installer la personne assise et de l'aider à prendre le traitement prescrit si elle en a un. On alerte le 15 ou le 112 si la gêne ne cède pas ou en cas de signe de gravité. On ne reprend jamais « pour finir » (4.7).</p>
<p><strong>8 – C.</strong> La coiffeuse ne juge pas du lien de causalité : elle transmet les informations utiles au médecin, déclare l'effet indésirable grave sur le portail officiel (transmis à l'ANSM), informe la personne responsable, conserve le flacon et met le lot de côté. Attendre, jeter le flacon ou publier des informations non vérifiées sont des erreurs (4.8).</p>
<p><strong>9 – C.</strong> Le prix doit couvrir tout le temps consacré à la cliente, y compris le diagnostic, les tests, le nettoyage, la fiche et le suivi. Oublier ces temps conduit à un prix trop bas, qui pousse à des économies dangereuses (4.10).</p>
<p><strong>10 – B.</strong> L'attestation de fin de formation mentionne les objectifs, la nature, la durée et les résultats de l'évaluation des acquis. Ce n'est ni un diplôme ni une habilitation à former (4.12).</p>`,
  },
  {
    title: "4.14 – Cas pratique corrigé : le premier lissage de Léa à Maison Kalia",
    content: `<h3>Énoncé (personnages et lieu fictifs)</h3>
<p>Nadia vient d'ajouter le lissage brésilien à sa carte à Maison Kalia. Sa première cliente est Léa, 35 ans, cheveux frisés, longs, denses, colorés il y a deux mois (coloration d'oxydation, sans décoloration). Léa a signalé un asthme léger, bien contrôlé, avec un traitement de crise qu'elle a toujours sur elle. Le diagnostic n'a révélé aucune contre-indication : cuir chevelu sain, test de mèche satisfaisant, test de tolérance selon la notice sans réaction. Léa part dans dix jours en vacances au bord de la mer et souhaite « ne plus perdre une heure à se coiffer là-bas ». Le produit utilisé est un lissage sans rinçage en salon.</p>
<p>La prestation se déroule ainsi :</p>
<ul>
<li>Pendant le passage du fer sur la nuque, Léa tousse et dit que sa gorge pique. Nadia constate que l'aspiration est restée orientée vers le fauteuil voisin.</li>
<li>Au moment des finitions, Léa trouve le résultat « super », mais demande si elle peut attacher ses cheveux dès ce soir pour aller au sport.</li>
<li>Nadia s'aperçoit en rangeant qu'elle n'a pas noté le numéro de lot ni la température du fer sur la fiche.</li>
<li>Sept jours plus tard, Léa écrit : « Mes cheveux frisent déjà sur la nuque, je suis déçue, ça coûte cher pour ce résultat. »</li>
</ul>

<h3>Consignes</h3>
<ol>
<li>Décrivez la conduite à tenir lorsque Léa tousse pendant le passage du fer, et les mesures à prendre avant de reprendre.</li>
<li>Répondez à la demande d'attacher ses cheveux le soir même et rédigez trois consignes écrites pour les premiers jours.</li>
<li>Proposez la routine d'entretien pour les vacances au bord de la mer.</li>
<li>Indiquez comment compléter la fiche de Léa et les éléments de traçabilité indispensables.</li>
<li>Traitez la réclamation reçue à J+7 avec la méthode en six étapes.</li>
<li>Indiquez deux améliorations que Nadia doit apporter à sa pratique ou à la présentation de sa prestation sur la carte.</li>
</ol>

<h3>Corrigé détaillé</h3>
<p><strong>1. La toux pendant le passage du fer.</strong> Léa est asthmatique : une toux et une gorge qui pique pendant le chauffage du produit sont des signes à prendre au sérieux. Nadia arrête immédiatement, débranche le fer et le pose sur son support. Elle conduit Léa à l'air frais (près de la fenêtre ouverte ou à l'extérieur), l'installe assise, desserre ce qui la gêne et reste avec elle. Elle lui demande si elle a besoin de son traitement de crise et l'aide à le prendre comme prescrit si nécessaire. Si la gêne ne cède pas rapidement, si Léa a du mal à parler, si ses lèvres bleuissent ou si elle fait un malaise, Nadia appelle le 15 ou le 112. Avant toute reprise : réorienter l'aspiration au plus près de la zone de travail, vérifier son fonctionnement, aérer la pièce, et ne reprendre qu'avec l'accord de Léa, une fois qu'elle se sent parfaitement bien, en surveillant. Si les signes réapparaissent, la prestation est arrêtée définitivement et un avis médical conseillé. L'épisode, l'heure, la cause identifiée et les mesures prises sont consignés. Nadia en tire une leçon pour elle-même : les vapeurs l'exposent aussi, et la position de l'aspiration fait partie de la préparation du poste (C2).</p>
<p><strong>2. Attacher les cheveux le soir même.</strong> Avec un produit sans rinçage, la notice impose généralement un délai sans attache, sans lavage et sans humidité. Nadia répond non avec bienveillance, en expliquant pourquoi : la sueur est de l'humidité et l'attache peut marquer durablement les cheveux et compromettre la fixation. Elle propose de reporter la séance de sport ou de la faire cheveux libres et à faible intensité, si la notice le permet. Trois consignes écrites possibles : « Pendant le délai écrit au dos de cette fiche, ne mouillez pas vos cheveux et évitez la transpiration. » ; « Ne les attachez pas, ne mettez ni pince, ni bandeau, ni lunettes sur la tête, ne les glissez pas derrière les oreilles. » ; « Dormez cheveux libres, si possible sur une taie en satin. » Le délai exact du produit est noté sur le document.</p>
<p><strong>3. Les vacances à la mer.</strong> Le départ a lieu dans dix jours : le délai sans eau sera passé, mais la mer peut réduire la tenue. Routine : mouiller les cheveux à l'eau douce avant la baignade, appliquer si elle le souhaite un soin protecteur sans rinçage compatible, rincer abondamment à l'eau douce après chaque baignade, laver avec un shampoing doux sans sulfates, appliquer un après-shampoing et un masque une à deux fois par semaine, protéger du soleil (chapeau, foulard), utiliser un protecteur thermique avant sèche-cheveux ou fer, attacher avec un chouchou en tissu non serré. Nadia prévient honnêtement que la tenue peut être plus courte avec des baignades quotidiennes.</p>
<p><strong>4. La fiche de Léa.</strong> Nadia complète immédiatement la fiche : produit (marque, nom), numéro de lot relevé sur le flacon utilisé, date d'ouverture, quantité approximative, temps de pose réel, température du fer qu'elle a réellement utilisée (si elle n'en est pas certaine, elle l'écrit honnêtement, plutôt que d'inventer une valeur, et vérifie le réglage du fer), nombre de passages, épaisseur des mèches, produits de préparation et de finition avec leurs lots, conditions de travail (aspiration mal orientée au départ, corrigée), incident respiratoire et mesures prises, résultat et ressenti, consignes remises, demande de sport refusée et pourquoi, routine vacances, dates de contact J+7 et J+30 avec l'accord de Léa, accord photo si recueilli. Elle reporte le lot dans son registre des produits. Elle se fixe une règle : le lot et la température se notent pendant la prestation, pas après.</p>
<p><strong>5. La réclamation à J+7.</strong> Nadia répond rapidement et propose de voir Léa au salon avant son départ. (1) <em>Écouter</em> : elle laisse Léa exprimer sa déception. (2) <em>Reformuler</em> : « Vos cheveux frisent de nouveau sur la nuque depuis quelques jours, et vous trouvez que le résultat ne correspond pas au prix, c'est bien cela ? » (3) <em>Vérifier</em> : elle examine les cheveux, relit la fiche et constate que la nuque est la zone où la prestation a été interrompue par l'épisode de toux ; elle interroge Léa sur les premiers jours (sport, attache, shampoing). (4) <em>Analyser</em> : causes probables combinées, zone dense et interrompue, éventuelle transpiration ou attache précoce, nature frisée et dense du cheveu. (5) <em>Proposer</em> : après réévaluation de la fibre et dans le respect de la notice (intervalle, température, nombre de passages), une correction ciblée de la nuque, sans surcoût puisque l'interruption est liée au poste de travail, avec ventilation vérifiée ; rappel de l'entretien pour les vacances. Si la fibre ne permet pas une nouvelle application, une autre solution est proposée (soin, geste commercial). (6) <em>Tracer</em> : motif, analyse, solution acceptée et date sont notés sur la fiche. Nadia n'accuse pas Léa et ne promet pas un nouveau lissage complet sur des cheveux colorés et récemment traités.</p>
<p><strong>6. Deux améliorations.</strong> D'abord, intégrer à sa préparation du poste une vérification systématique de l'orientation et du fonctionnement de l'aspiration avant de brancher le fer, et noter lot et température au fil de la prestation. Ensuite, préciser sur la carte et à l'entretien la durée indicative selon la longueur et la densité, le fait que le lissage discipline sans rendre le cheveu raide de façon définitive, et l'influence de la mer, de la piscine et du sport sur la tenue, afin que le prix soit compris et que l'attente soit réaliste. Elle peut aussi proposer, pour les chevelures longues et denses, un prix sur devis qui tient compte du temps réel.</p>

<h3>Grille d'évaluation du cas pratique (sur 20 points)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Éléments attendus</th><th>Points</th></tr>
<tr><td>1. Conduite à tenir face à la toux</td><td>Arrêt immédiat et fer posé (1) ; air frais, position assise, traitement de crise si prescrit (1) ; critères d'appel au 15 ou au 112 (1) ; correction de l'aspiration et reprise seulement avec accord et surveillance, ou arrêt définitif (1)</td><td>/4</td></tr>
<tr><td>2. Demande d'attache et consignes écrites</td><td>Refus argumenté en s'appuyant sur la notice (1) ; trois consignes claires, simples et justes (2)</td><td>/3</td></tr>
<tr><td>3. Routine mer</td><td>Eau douce avant, rinçage après, shampoing doux sans sulfates, masque (2) ; protection solaire et thermique, information honnête sur la tenue (1)</td><td>/3</td></tr>
<tr><td>4. Fiche et traçabilité</td><td>Produit, lot, date d'ouverture, temps de pose, température, passages (2) ; incident et mesures consignés, report au registre, honnêteté sur une donnée incertaine (2)</td><td>/4</td></tr>
<tr><td>5. Réclamation</td><td>Six étapes présentes et dans l'ordre (2) ; analyse s'appuyant sur la fiche (1) ; solution proportionnée, sans danger pour la fibre, tracée (1)</td><td>/4</td></tr>
<tr><td>6. Améliorations</td><td>Une amélioration de sécurité ou de traçabilité (1) ; une amélioration de présentation de la prestation ou du prix (1)</td><td>/2</td></tr>
<tr><td colspan="2"><strong>Total</strong></td><td><strong>/20</strong></td></tr>
</table>
<p>Repère : une réponse qui reprend la prestation malgré une gêne respiratoire persistante, ou qui invente une valeur de température pour compléter la fiche, ne peut pas être considérée comme satisfaisante sur le critère concerné, quel que soit le total.</p>

<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Compétence</th><th>Oui</th><th>Partiellement</th><th>Non</th></tr>
<tr><td>J'ai fait passer la sécurité de Léa avant la fin de la prestation et je connais les critères d'appel des secours</td><td>C2, C4</td><td></td><td></td><td></td></tr>
<tr><td>J'ai identifié la cause (aspiration mal orientée) et corrigé le poste avant toute reprise</td><td>C2</td><td></td><td></td><td></td></tr>
<tr><td>J'ai refusé l'attache précoce en expliquant la raison, en m'appuyant sur la notice</td><td>C4</td><td></td><td></td><td></td></tr>
<tr><td>Mes consignes écrites sont courtes, simples et adaptées au produit sans rinçage</td><td>C4</td><td></td><td></td><td></td></tr>
<tr><td>Ma routine mer est complète et honnête sur la tenue</td><td>C4</td><td></td><td></td><td></td></tr>
<tr><td>Ma fiche contient produit, lot, temps de pose, température, passages, incident, consignes et suivi, sans donnée inventée</td><td>C4</td><td></td><td></td><td></td></tr>
<tr><td>J'ai traité la réclamation en six étapes, sans accuser la cliente ni promettre une solution dangereuse</td><td>C4</td><td></td><td></td><td></td></tr>
<tr><td>J'ai tiré de ce cas des améliorations concrètes pour ma pratique et pour ma carte</td><td>C4</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
