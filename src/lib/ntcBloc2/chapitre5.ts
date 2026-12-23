import type { CourseChapter } from "../courseContent";

export const NTCB2_CHAPITRE_5: CourseChapter = {
  title: "Chapitre 5 – Module 2 : traiter les objections, négocier le prix et les conditions, conclure la vente (BC02-3)",
  description: "Ce chapitre couvre le cœur de la compétence BC02-3 « Négocier une solution technique et commerciale » : reconnaître et traiter les objections, défendre son prix sans remise réflexe, négocier les conditions de paiement et de livraison dans le respect du Code de commerce, échanger des concessions contre des contreparties et conclure. Il montre ensuite comment formaliser l'accord (bon de commande, acceptation, conditions générales, signature électronique) et organiser l'après-signature. Le fil rouge HYDRALIS ÉQUIPEMENTS face à PLASTIQUES DE L'OISE sert d'appui à un dialogue commenté, à un quiz de 12 questions et à un cas pratique corrigé qui prépare directement la négociation orale de la mise en situation professionnelle.",
  sections: [
    {
      title: "5.1 – La méthode de traitement en cinq temps et les techniques de réponse",
      content: `
<h3>1. Les cinq temps du traitement d'une objection</h3>
<ol>
<li><strong>Accueillir</strong> : laisser le client aller au bout de sa phrase, sans l'interrompre, et montrer qu'on prend la remarque au sérieux (« Je comprends que ce point soit important pour vous »). Accueillir n'est pas approuver : on reconnaît le droit du client à exprimer une réserve, pas le bien-fondé de la réserve.</li>
<li><strong>Questionner</strong> : faire préciser l'objection (« Trop cher par rapport à quoi ? », « Qu'est-ce qui vous fait craindre une panne ? »). C'est l'étape la plus souvent oubliée, et pourtant la plus utile : une réponse à une objection mal comprise tombe à côté.</li>
<li><strong>Reformuler</strong> : redire avec ses mots ce que l'on a compris et obtenir un accord (« Si je vous suis bien, ce qui vous gêne, c'est de ne plus avoir de secours si l'unique compresseur s'arrête, c'est bien cela ? »).</li>
<li><strong>Répondre</strong> : apporter un argument adapté, appuyé sur une preuve (chiffre, référence, démonstration, garantie contractuelle).</li>
<li><strong>Vérifier</strong> : s'assurer que la réponse satisfait le client (« Est-ce que cela répond à votre inquiétude ? ») avant de passer à la suite.</li>
</ol>
<p>Un moyen mnémotechnique : <strong>A-Q-R-R-V</strong>. L'enchaînement prend entre trente secondes et deux minutes ; il ne doit jamais devenir mécanique ni sonner « appris ».</p>

<h3>2. Les techniques de réponse</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Technique</th><th>Principe</th><th>Exemple HYDRALIS / PLO</th><th>Quand l'utiliser</th></tr>
<tr><td>Oui, mais (« oui, et »)</td><td>Reconnaître la part de vérité puis apporter un élément nouveau.</td><td>« Oui, un compresseur unique supprime la redondance, et c'est pourquoi nous avons prévu de conserver un de vos anciens compresseurs en secours, révisé, pour les pics et les arrêts. »</td><td>Objection fondée mais partielle. Préférer « et » à « mais », qui annule ce qui précède.</td></tr>
<tr><td>Boomerang (retournement)</td><td>Transformer l'objection en argument.</td><td>« Justement, c'est parce que vos pannes arrivent l'été qu'il faut décider maintenant : l'installation peut se faire pendant votre fermeture d'août. »</td><td>Quand l'objection contient elle-même la raison d'acheter.</td></tr>
<tr><td>Compensation</td><td>Admettre l'inconvénient et le compenser par un avantage plus important.</td><td>« Notre compresseur coûte 2 600 € de plus à l'achat ; il consomme environ 15 000 kWh de moins par an, soit 2 700 € d'économie chaque année. »</td><td>Objection fondée sur le prix ou une caractéristique.</td></tr>
<tr><td>Témoignage (référence)</td><td>Faire parler un client comparable.</td><td>« Les Menuiseries Picardes avaient la même inquiétude ; depuis l'installation, leur responsable maintenance accepte de recevoir des visiteurs. »</td><td>Doute sur la fiabilité, l'entreprise, la capacité de service. Toujours avec l'accord du client cité.</td></tr>
<tr><td>Fractionnement</td><td>Ramener un montant à une unité plus petite et parlante.</td><td>« Le contrat Sérénité représente 2 950 € par an, soit environ 8 € par jour pour une astreinte 4 h sur une ligne qui tourne en trois équipes. »</td><td>Objection de prix sur un abonnement ou un montant élevé.</td></tr>
<tr><td>Coût de la non-décision</td><td>Chiffrer ce que coûte le statu quo.</td><td>« Chaque mois de report représente entre 1 400 et 1 700 € de gains non réalisés selon nos hypothèses communes. »</td><td>Report de décision, manque d'urgence.</td></tr>
<tr><td>Question de clarification</td><td>Renvoyer une question pour faire préciser.</td><td>« Quand vous dites "trop long", quelle date d'installation vous conviendrait ? »</td><td>Objection floue, première étape de tout traitement.</td></tr>
<tr><td>Rectification</td><td>Corriger une information inexacte, preuve à l'appui.</td><td>« Les variateurs de première génération chauffaient ; ceux que nous installons sont garantis 5 ans pièces, la fiche constructeur est ici. »</td><td>Objection non fondée. Rester courtois, ne jamais humilier.</td></tr>
</table>

<h3>3. Les réponses selon le type d'objection</h3>
<h4>Objection concurrence</h4>
<p>Ne jamais dénigrer le concurrent (c'est contraire à l'éthique commerciale et cela affaiblit votre image). Comparer à périmètre identique à l'aide d'un tableau : puissance, technologie (vitesse fixe ou variable), consommation spécifique, garanties, délai d'intervention, contrat de maintenance, références locales. Demander : « Sur quels critères allez-vous comparer les deux offres ? ».</p>
<h4>Objection de report de décision</h4>
<p>Identifier la vraie cause : décideur absent, budget, objection cachée. Questions utiles : « Qu'est-ce qui devra être réuni en septembre pour que vous décidiez ? », « Qui d'autre doit être convaincu ? ». Chiffrer le coût de la non-décision et proposer un rendez-vous daté plutôt qu'un vague « on se rappelle ».</p>

<blockquote><strong>En classe virtuelle.</strong> Exercice en binômes dans des salles de sous-groupe : l'un joue Thierry LAMBERT et tire au hasard une objection sur une carte partagée à l'écran, l'autre applique A-Q-R-R-V. Le formateur passe dans les salles et note sur une grille : la question de clarification a-t-elle été posée ? la reformulation a-t-elle obtenu un « oui » ? la vérification a-t-elle eu lieu ?</blockquote>
`,
    },
    {
      title: "5.2 – Défendre son prix : annonce, valeur, coût global et refus de la remise réflexe",
      content: `
<h3>1. Le prix n'est qu'un élément de la décision</h3>
<p>Dans la vente de biens d'équipement industriels, le prix d'achat représente rarement plus d'une petite partie du coût total supporté par le client sur la durée de vie du matériel. Pour un compresseur, l'énergie consommée sur dix ans dépasse largement le prix d'achat de la machine. Le technico-commercial doit donc déplacer la discussion du <strong>coût d'acquisition</strong> vers la <strong>valeur créée</strong> et le <strong>coût global de possession</strong> (TCO, <em>Total Cost of Ownership</em>).</p>

<h3>2. Annoncer le prix avec assurance</h3>
<ul>
<li><strong>Au bon moment</strong> : après la présentation des bénéfices, jamais en ouverture. Si le client demande le prix trop tôt, on peut différer : « Je vais vous le donner précisément ; il dépend de deux choix que nous allons faire ensemble. »</li>
<li><strong>Sans hésitation ni excuse</strong> : un prix annoncé d'une voix mal assurée, suivi de « mais on peut en discuter », invite à la remise. On annonce le chiffre, puis on se tait quelques secondes.</li>
<li><strong>Le chiffre exact</strong> : « 46 400 € hors taxes » et non « environ 46 000 € » ; un chiffre précis paraît calculé, un chiffre rond paraît négociable.</li>
<li><strong>En hors taxes</strong> entre professionnels, en précisant ce qui est inclus (fourniture, installation, mise en service, garantie, formation).</li>
</ul>

<h3>3. La technique du sandwich</h3>
<p>Le prix est placé entre deux couches de bénéfices : <em>bénéfice – prix – bénéfice</em>.</p>
<blockquote>« Avec cette installation, vous supprimez l'essentiel des 25 % de fuites et vous sécurisez votre production d'été. L'ensemble compresseur à variation de vitesse, sécheur, réseau aluminium, installation et mise en service représente 46 400 € HT. Et la variation de vitesse ajuste la consommation à votre besoin réel, équipe par équipe, ce qui vous fait économiser entre 21 000 et 38 000 kWh par an selon nos hypothèses. »</blockquote>

<h3>4. Le fractionnement du prix</h3>
<p>Fractionner, c'est ramener le montant à une unité parlante pour le client : par an, par mois, par jour, par équipe, par pièce produite.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Montant</th><th>Fractionnement</th><th>Calcul</th></tr>
<tr><td>Contrat Sérénité</td><td>2 950 € HT/an</td><td>≈ 245,83 € par mois ; ≈ 8,08 € par jour</td><td>2 950 / 12 = 245,83 ; 2 950 / 365 = 8,08</td></tr>
<tr><td>Contrat Sérénité, par équipe et par jour</td><td>2 950 € HT/an</td><td>≈ 2,69 € par équipe et par jour</td><td>8,08 / 3 équipes = 2,69</td></tr>
</table>
<p>Le fractionnement est honnête à condition de ne pas masquer le montant total : on donne toujours le total, puis on l'éclaire.</p>

<h3>5. Valeur contre coût : construire le TCO</h3>
<p>Comparons l'offre HYDRALIS à l'offre (fictive) d'AirTech Distribution, qui propose un compresseur à vitesse fixe de même puissance, 2 600 € moins cher. Hypothèses présentées comme telles au client : prix de l'électricité 0,18 € HT/kWh ; surconsommation du modèle à vitesse fixe estimée à 15 000 kWh/an au profil de charge de PLO (trois équipes, forte variation de débit) ; durée d'analyse 5 ans.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Poste sur 5 ans</th><th>HYDRALIS (vitesse variable)</th><th>AirTech (vitesse fixe)</th><th>Écart</th></tr>
<tr><td>Prix d'achat du compresseur</td><td>24 500 €</td><td>21 900 €</td><td>+ 2 600 € pour HYDRALIS</td></tr>
<tr><td>Surconsommation électrique</td><td>0 € (référence)</td><td>15 000 kWh × 0,18 € × 5 ans = 13 500 €</td><td>– 13 500 € pour HYDRALIS</td></tr>
<tr><td><strong>Écart net sur 5 ans</strong></td><td colspan="3"><strong>13 500 – 2 600 = 10 900 € en faveur de l'offre HYDRALIS</strong></td></tr>
</table>
<p>L'économie annuelle de 2 700 € (15 000 × 0,18) « rembourse » le surcoût d'achat de 2 600 € en un peu moins d'un an (2 600 / 2 700 ≈ 0,96 an, soit environ 11,5 mois). Cette démonstration n'est crédible que si les hypothèses sont partagées : Lucas propose à Claire NGUYEN une campagne de mesure de deux semaines pour fiabiliser le profil de charge.</p>

<h3>6. Le retour sur investissement de l'opération PLO</h3>
<p>Investissement avec option de récupération de chaleur : 24 500 + 3 900 + 11 800 + 6 200 + 4 300 = <strong>50 700 € HT</strong> (soit 60 840 € TTC, TVA 20 % : 50 700 × 1,20). Gains annuels estimés, à valider avec PLO :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Gain annuel</th><th>Hypothèse basse</th><th>Hypothèse haute</th></tr>
<tr><td>Économie d'énergie (21 000 à 38 000 kWh × 0,18 €)</td><td>3 780 €</td><td>6 840 €</td></tr>
<tr><td>Maintenance évitée des anciens compresseurs (4 200 €/an) moins le contrat Sérénité (2 950 €/an)</td><td>1 250 €</td><td>1 250 €</td></tr>
<tr><td>Pertes de production évitées (2 arrêts d'été de 4 h à 1 500 €/h, chiffre fourni par PLO)</td><td>12 000 €</td><td>12 000 €</td></tr>
<tr><td><strong>Total</strong></td><td><strong>17 030 €</strong></td><td><strong>20 090 €</strong></td></tr>
<tr><td><strong>Retour sur investissement (50 700 / gain annuel)</strong></td><td><strong>≈ 2,98 ans</strong></td><td><strong>≈ 2,52 ans</strong></td></tr>
</table>
<p>Le gain de la récupération de chaleur (préchauffage de l'eau sanitaire et des vestiaires) n'est pas compté ici : c'est une réserve d'argument, présentée comme un bonus non chiffré tant que les besoins thermiques de PLO ne sont pas connus.</p>

<h3>7. Éviter la remise réflexe : ce que coûte vraiment 10 %</h3>
<p>Supposons que l'installation de base (46 400 € HT) soit vendue avec un taux de marque de 32 %. Marge brute = 46 400 × 0,32 = <strong>14 848 €</strong> ; coût de revient = 46 400 – 14 848 = <strong>31 552 €</strong>.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Sans remise</th><th>Avec remise de 10 %</th></tr>
<tr><td>Prix de vente HT</td><td>46 400 €</td><td>41 760 € (46 400 – 4 640)</td></tr>
<tr><td>Coût de revient HT</td><td>31 552 €</td><td>31 552 €</td></tr>
<tr><td>Marge brute</td><td>14 848 €</td><td>10 208 €</td></tr>
<tr><td>Taux de marque (marge / prix de vente HT)</td><td>32,0 %</td><td>10 208 / 41 760 ≈ 24,4 %</td></tr>
<tr><td>Taux de marge (marge / coût de revient HT)</td><td>14 848 / 31 552 ≈ 47,1 %</td><td>10 208 / 31 552 ≈ 32,4 %</td></tr>
</table>
<p>Une remise de 10 % sur le prix fait perdre 4 640 € de marge, soit <strong>31,25 % de la marge</strong> (4 640 / 14 848). Pour retrouver la même marge brute de 14 848 € avec un taux de marque de 24,4 %, il faudrait réaliser environ 60 740 € de chiffre d'affaires (14 848 / 0,2444), soit près de 45 % de ventes en plus. La remise est donc la concession la plus chère pour l'entreprise et souvent la moins mémorable pour le client.</p>

<h3>8. Les alternatives à la remise</h3>
<ul>
<li>Ajouter de la valeur à faible coût interne : formation des opérateurs, première année d'Hydralis Connect, audit des fuites offert.</li>
<li>Modifier le périmètre : retirer l'option récupération de chaleur, phaser le réseau aluminium.</li>
<li>Agir sur les conditions : échéancier, extension de garantie, délai de livraison garanti.</li>
<li>Proposer un financement : location financière ou crédit-bail par un organisme partenaire, qui transforme l'investissement en loyers.</li>
</ul>
<blockquote><strong>À retenir.</strong> Avant toute négociation, fixez trois prix : le <strong>prix d'ouverture</strong> (celui de la proposition), l'<strong>objectif</strong> (ce que vous visez) et le <strong>prix plancher</strong> (en dessous, vous ne signez pas). Connaissez aussi votre <strong>MESORE</strong> (meilleure solution de rechange, BATNA en anglais) : si l'affaire PLO ne se fait pas, quelle est votre alternative ? Plus elle est solide, plus vous négociez sereinement.</blockquote>
`,
    },
    {
      title: "5.3 – Négocier les conditions : paiement, acompte, garanties, pénalités, délais et options",
      content: `
<h3>1. Les conditions valent de l'argent</h3>
<p>Un acheteur qui n'obtient pas de baisse de prix cherche souvent à se rattraper sur les conditions : délai de paiement allongé, garantie étendue, pénalités de retard à la charge du fournisseur, livraison accélérée. Chacune a un coût pour HYDRALIS. Le technico-commercial doit savoir les chiffrer, connaître les limites légales et ne rien accorder sans contrepartie.</p>
<p>Rappel : les conditions générales de vente (CGV) constituent, selon l'article L441-1 du Code de commerce, le <strong>socle unique de la négociation commerciale</strong> ; elles comprennent notamment les conditions de vente, le barème des prix unitaires, les réductions de prix et les conditions de règlement, et doivent être communiquées à tout acheteur professionnel qui en fait la demande. La négociation part donc des CGV d'HYDRALIS et aboutit à des conditions particulières.</p>

<h3>2. Les délais de paiement : ce que dit le Code de commerce</h3>
<p>L'article L441-10 du Code de commerce encadre les délais de paiement entre professionnels :</p>
<ul>
<li><strong>À défaut de convention</strong>, le délai de règlement est de <strong>30 jours</strong> après la réception des marchandises ou l'exécution de la prestation.</li>
<li><strong>Le délai convenu</strong> ne peut dépasser <strong>60 jours à compter de la date d'émission de la facture</strong>.</li>
<li><strong>Par dérogation</strong>, un délai de <strong>45 jours fin de mois</strong> à compter de la date d'émission de la facture peut être convenu, à condition d'être expressément stipulé par contrat et de ne pas constituer un abus manifeste à l'égard du créancier.</li>
<li><strong>Pénalités de retard</strong> : les conditions de règlement doivent préciser le taux des pénalités ; à défaut de stipulation, le taux est celui de la Banque centrale européenne à son opération de refinancement la plus récente majoré de 10 points de pourcentage ; le taux ne peut être inférieur à trois fois le taux d'intérêt légal.</li>
<li><strong>Indemnité forfaitaire pour frais de recouvrement</strong> due de plein droit en cas de retard, fixée à <strong>40 €</strong> par l'article D441-5.</li>
</ul>
<p>Le non-respect de ces plafonds est sanctionné par une amende administrative pouvant atteindre <strong>2 millions d'euros pour une personne morale</strong> (article L441-16). La sanction vise le débiteur qui paie en retard, mais un fournisseur qui accepte contractuellement un délai illégal se met lui aussi en difficulté : la clause n'est pas conforme et la relation est exposée.</p>

<h4>Conséquence pratique : la demande « paiement à 90 jours » de PLO</h4>
<p>Un paiement à 90 jours date de facture dépasse le plafond de 60 jours : il ne peut pas être accepté tel quel. Lucas ne dit pas « c'est illégal, point » ; il explique la règle et propose des solutions qui répondent au vrai besoin de Thierry LAMBERT, qui est de lisser la sortie de trésorerie.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Besoin de l'acheteur</th><th>Solution conforme</th><th>Effet pour PLO</th><th>Effet pour HYDRALIS</th></tr>
<tr><td>Payer plus tard</td><td>Paiement à 45 jours fin de mois, stipulé expressément au contrat</td><td>Selon la date de facture, jusqu'à environ 75 jours de crédit effectif</td><td>Délai plus long que les CGV (30 jours), coût de trésorerie à chiffrer</td></tr>
<tr><td>Étaler la dépense</td><td>Échéancier en trois factures liées aux étapes (commande, livraison, mise en service)</td><td>Paiements répartis sur la durée du chantier</td><td>Trésorerie sécurisée par l'acompte</td></tr>
<tr><td>Ne pas immobiliser de capital</td><td>Location financière ou crédit-bail par un organisme partenaire</td><td>Loyers mensuels, pas de décaissement initial</td><td>Paiement comptant par l'organisme financeur</td></tr>
<tr><td>Payer sur résultat</td><td>Dernière échéance à la réception définitive après mesure des économies</td><td>Assurance de la performance</td><td>Risque limité si les hypothèses ont été validées ensemble</td></tr>
</table>

<h4>Chiffrer le coût d'un délai supplémentaire</h4>
<p>Si HYDRALIS finance sa trésorerie à 5 % par an, accorder 30 jours supplémentaires sur 50 700 € coûte : 50 700 × 5 % × 30 / 365 ≈ <strong>208 €</strong>. C'est modeste en apparence, mais c'est une concession réelle : elle s'échange contre une contrepartie (acompte plus élevé, signature avant une date, engagement sur le contrat Sérénité).</p>

<h3>3. L'acompte et l'échéancier</h3>
<p>L'<strong>acompte</strong> est un premier paiement partiel qui engage définitivement les deux parties (à ne pas confondre avec les arrhes, qui permettent de se dédire en les abandonnant). Dans la vente d'équipements sur mesure, il couvre la commande du matériel au fabricant. Échéancier type proposé à PLO :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>%</th><th>Montant HT sur 50 700 €</th><th>Montant TTC</th></tr>
<tr><td>Acompte à la commande</td><td>30 %</td><td>15 210 €</td><td>18 252 €</td></tr>
<tr><td>Livraison du matériel sur site</td><td>40 %</td><td>20 280 €</td><td>24 336 €</td></tr>
<tr><td>Procès-verbal de mise en service</td><td>30 %</td><td>15 210 €</td><td>18 252 €</td></tr>
<tr><td><strong>Total</strong></td><td><strong>100 %</strong></td><td><strong>50 700 €</strong></td><td><strong>60 840 €</strong></td></tr>
</table>
<p>Chaque facture reste soumise aux plafonds légaux de délai de paiement. Le contrat Sérénité, lui, est facturé séparément (annuellement ou trimestriellement : 2 950 / 4 = 737,50 € HT par trimestre).</p>
<p><strong>L'escompte pour paiement anticipé</strong> est une autre piste : par exemple 1 % si l'acompte est réglé sous 10 jours. Sur l'acompte de 15 210 €, cela représente 152,10 €. Les conditions d'escompte doivent figurer sur la facture (article L441-9).</p>

<h3>4. Les garanties</h3>
<ul>
<li><strong>Garantie légale des vices cachés</strong> (Code civil, article 1641) : elle existe de plein droit ; on ne la « vend » pas comme un avantage.</li>
<li><strong>Garantie contractuelle</strong> : celle du constructeur et celle d'HYDRALIS (par exemple 2 ans pièces et main-d'œuvre sur le compresseur, 5 ans sur l'élément de compression sous réserve du contrat de maintenance). L'extension de garantie est une monnaie d'échange intéressante : elle rassure le client et son coût réel dépend de la fiabilité du matériel, que l'entreprise connaît.</li>
<li><strong>Garantie de délai d'intervention</strong> : l'astreinte 4 h du contrat Sérénité est un argument fort pour une usine en trois équipes.</li>
</ul>

<h3>5. Les pénalités de retard de livraison</h3>
<p>L'acheteur demande souvent des pénalités si l'installation est livrée en retard. Il s'agit d'une <strong>clause pénale</strong> (Code civil, article 1231-5) : le montant est fixé à l'avance, mais le juge peut le modérer s'il est manifestement excessif ou dérisoire. Bonnes pratiques côté fournisseur :</p>
<ul>
<li>Accepter des pénalités raisonnables et <strong>plafonnées</strong> (par exemple 0,5 % du montant HT par semaine de retard, plafonné à 5 %).</li>
<li>Prévoir les cas d'exclusion : retard dû au client (site non prêt, accès refusé), force majeure, retard du fabricant notifié dès la commande.</li>
<li>Faire de la clause une contrepartie : pénalités acceptées contre une date de commande ferme permettant de réserver l'équipe de pose.</li>
</ul>

<h3>6. Les délais de livraison et les options</h3>
<p>Le délai standard d'HYDRALIS est de six semaines entre la commande ferme (avec acompte) et la livraison. PLO ferme son usine du 2 au 20 août 2027 : c'est la fenêtre idéale d'installation. Pour la tenir, la commande doit être passée au plus tard le 15 juin 2027 (six semaines avant fin juillet, plus une marge). Cette <strong>échéance réelle</strong> est un argument de conclusion honnête (section 5.5).</p>
<p>Les <strong>options</strong> (récupération de chaleur à 4 300 € HT, Hydralis Connect, extension de garantie) forment une réserve de négociation : on peut les proposer, les retirer pour faire baisser le prix sans toucher à la marge unitaire, ou les offrir contre une contrepartie forte.</p>

<blockquote><strong>Conseil pour l'épreuve.</strong> Si le jury vous demande un paiement à 90 jours ou toute condition hors la loi, ne cédez pas et ne vous contentez pas de refuser : citez la règle (L441-10 : 60 jours date de facture ou 45 jours fin de mois) et proposez immédiatement une alternative qui répond au besoin de trésorerie. C'est exactement la posture attendue d'un négociateur technico-commercial.</blockquote>
`,
    },
    {
      title: "5.4 – Échanger des concessions contre des contreparties et sortir d'une impasse",
      content: `
<h3>1. Le principe : donnant-donnant</h3>
<p>Une négociation commerciale saine est un échange : chaque concession accordée par le vendeur s'accompagne d'une contrepartie obtenue de l'acheteur. La formule de base est conditionnelle : <strong>« Si vous… alors nous… »</strong>. On énonce d'abord la contrepartie demandée, puis la concession offerte : l'acheteur entend ainsi la condition avant le cadeau.</p>
<blockquote>« Si vous signez le contrat Sérénité sur trois ans et passez commande avant le 15 juin, alors nous pouvons vous accorder 4 % sur le matériel. »</blockquote>

<h3>2. Les règles d'or des concessions</h3>
<ol>
<li><strong>Jamais de concession sans contrepartie.</strong> Une concession gratuite n'est pas perçue comme un geste mais comme la preuve que le prix initial était gonflé ; elle appelle la demande suivante.</li>
<li><strong>Des concessions décroissantes.</strong> Chaque concession est plus petite que la précédente (par exemple 4 %, puis 1,5 %, puis 0,5 %) : le client comprend qu'on approche du plancher. Des concessions croissantes (1 %, puis 2 %, puis 4 %) l'encouragent au contraire à continuer.</li>
<li><strong>Des concessions lentes et justifiées.</strong> Une concession accordée trop vite paraît sans valeur. On prend le temps, on explique ce qu'elle coûte, on consulte si besoin sa direction (Sandrine VIDAL).</li>
<li><strong>Privilégier ce qui coûte peu et vaut beaucoup.</strong> Une formation de deux heures coûte peu à HYDRALIS et a une vraie valeur pour PLO ; une remise de 10 % coûte énormément.</li>
<li><strong>Rester dans son mandat.</strong> Le technico-commercial connaît sa délégation (par exemple 5 % maximum sur le matériel sans accord de la direction). Au-delà, il annonce qu'il doit obtenir une validation : c'est aussi une manière de gagner du temps.</li>
<li><strong>Tout noter et récapituler.</strong> Chaque concession et chaque contrepartie sont écrites et reprises dans le récapitulatif final, puis dans le bon de commande.</li>
</ol>

<h3>3. La liste de monnaies d'échange préparée par Lucas MOREL</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Concession possible d'HYDRALIS</th><th>Valeur perçue par PLO</th><th>Coût réel pour HYDRALIS</th><th>Contrepartie à demander</th></tr>
<tr><td>Remise de 4 % sur le matériel (compresseur + sécheur + réseau = 40 200 €)</td><td>1 608 €</td><td>1 608 € (perte de marge directe)</td><td>Contrat Sérénité 3 ans signé avec la commande + commande avant le 15 juin</td></tr>
<tr><td>Formation de 3 chefs d'équipe à la surveillance de l'installation (une demi-journée)</td><td>650 €</td><td>≈ 300 € (temps de Karim BENALI)</td><td>Accord pour une visite de référence et un témoignage écrit</td></tr>
<tr><td>Première année d'Hydralis Connect offerte</td><td>480 €</td><td>≈ 150 € (abonnement et paramétrage)</td><td>Acompte de 30 % à la commande</td></tr>
<tr><td>Extension de garantie du compresseur de 2 à 3 ans</td><td>≈ 900 €</td><td>≈ 250 € (provision statistique)</td><td>Paiement à 30 jours au lieu de 45 jours fin de mois</td></tr>
<tr><td>Conservation et révision d'un ancien compresseur en secours</td><td>Sécurité de production</td><td>≈ 600 € (révision)</td><td>Option récupération de chaleur maintenue</td></tr>
<tr><td>Paiement à 45 jours fin de mois</td><td>Trésorerie</td><td>≈ 200 à 300 € de coût financier</td><td>Signature avant une date ferme</td></tr>
</table>
<p>Si Lucas accorde les trois premières concessions, la valeur perçue par PLO est de 1 608 + 650 + 480 = <strong>2 738 €</strong>, soit environ 5,4 % du montant de 50 700 € HT (2 738 / 50 700), pour un coût réel de 1 608 + 300 + 150 = <strong>2 058 €</strong>. À comparer avec la remise de 10 % demandée : 5 070 € de perte sèche (50 700 × 10 %), sans aucune contrepartie.</p>

<h3>4. La zone d'accord</h3>
<p>La zone d'accord possible (ZAP) est l'intervalle entre le prix plancher du vendeur et le prix maximal que l'acheteur est prêt à payer. Pour l'installation de base, imaginons :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Repère</th><th>HYDRALIS</th><th>PLO (estimé)</th></tr>
<tr><td>Position d'ouverture</td><td>46 400 € HT</td><td>41 760 € HT (– 10 %)</td></tr>
<tr><td>Objectif</td><td>45 000 € HT environ</td><td>43 000 € HT environ</td></tr>
<tr><td>Limite</td><td>Plancher 43 500 € HT (taux de marque ≈ 27,5 %)</td><td>Plafond budgétaire supposé 45 000 € HT</td></tr>
</table>
<p>Vérification du plancher : marge = 43 500 – 31 552 = 11 948 € ; taux de marque = 11 948 / 43 500 ≈ 27,5 %. La zone d'accord se situe entre 43 500 € et 45 000 € HT. Le négociateur cherche à conclure le plus près possible de son objectif, en s'appuyant sur les contreparties plutôt que sur le prix seul.</p>

<h3>5. Sortir d'une impasse</h3>
<p>Il arrive que la négociation se bloque : l'acheteur répète sa demande, le vendeur ne peut plus céder. Plusieurs leviers existent :</p>
<ul>
<li><strong>Récapituler les points d'accord</strong> : « Nous sommes d'accord sur la solution technique, sur le planning d'août et sur l'échéancier. Il nous reste un écart de 1 200 € sur le prix. » Réduire l'enjeu apparent dédramatise.</li>
<li><strong>Changer de variable</strong> : passer du prix au périmètre (retirer l'option récupération de chaleur), au financement (location financière), au calendrier (phasage).</li>
<li><strong>Faire une pause</strong> : proposer de suspendre dix minutes ou de se rappeler le lendemain ; en classe virtuelle, couper sa caméra sans quitter la réunion est plus maladroit qu'annoncer une pause.</li>
<li><strong>Faire intervenir un tiers</strong> : la directrice commerciale côté HYDRALIS, la responsable maintenance côté PLO, qui porte le besoin technique et peut rééquilibrer la discussion.</li>
<li><strong>Proposer des options équivalentes</strong> : présenter deux ou trois packages de même valeur pour HYDRALIS et laisser le client choisir ; il garde le sentiment de contrôle.</li>
<li><strong>Accepter de ne pas conclure</strong> : si l'accord passe sous le prix plancher, la meilleure solution est la MESORE. Quitter la table poliment, en laissant la porte ouverte, protège la marge et la crédibilité.</li>
</ul>

<blockquote><strong>À retenir.</strong> Tout se négocie, mais rien ne se donne. Une concession est une monnaie : on la prépare, on la chiffre, on l'échange.</blockquote>
`,
    },
    {
      title: "5.5 – Repérer les signaux d'achat et conclure",
      content: `
<h3>1. Le moment de conclure</h3>
<p>Beaucoup de négociations bien menées échouent parce que le vendeur n'ose pas demander la décision. Conclure n'est pas forcer : c'est proposer au client de passer à l'étape suivante au moment où il est prêt. Ce moment se repère grâce aux <strong>signaux d'achat</strong>.</p>

<h3>2. Les signaux d'achat</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Catégorie</th><th>Exemples chez PLO</th></tr>
<tr><td>Questions de mise en œuvre</td><td>« Combien de temps dure l'installation ? », « Qui forme nos équipes ? », « Faut-il couper l'air pendant les travaux ? »</td></tr>
<tr><td>Projection et appropriation</td><td>Claire NGUYEN dit « notre compresseur » ou « quand on aura la télésurveillance… ».</td></tr>
<tr><td>Questions de conditions</td><td>« Quel acompte faut-il ? », « La facture peut-elle arriver en septembre ? »</td></tr>
<tr><td>Demande de confirmation</td><td>« Vous me garantissez bien l'astreinte 4 h, y compris le samedi ? »</td></tr>
</table>
<p>Quand un signal apparaît, il faut cesser d'argumenter : continuer à présenter des avantages peut faire naître de nouvelles questions et retarder la décision.</p>

<h3>3. Les techniques de conclusion</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Technique</th><th>Principe</th><th>Exemple</th></tr>
<tr><td>Conclusion d'essai (test)</td><td>Question qui teste la disposition à décider sans demander la signature.</td><td>« Si nous retenons l'installation pendant votre fermeture d'août, cela conviendrait-il à vos équipes ? »</td></tr>
<tr><td>Alternative</td><td>Proposer deux options qui supposent toutes deux l'accord.</td><td>« Préférez-vous l'installation de base ou celle avec récupération de chaleur ? », « Souhaitez-vous l'échéancier en trois fois ou la location financière ? »</td></tr>
<tr><td>Récapitulative</td><td>Résumer les points d'accord puis demander la décision.</td><td>« Nous sommes d'accord sur le compresseur 37 kW, le réseau aluminium, l'installation en août, le contrat Sérénité et l'échéancier 30 / 40 / 30. Je vous propose de formaliser la commande. »</td></tr>
<tr><td>Échéance réelle</td><td>S'appuyer sur une contrainte de calendrier vraie et vérifiable.</td><td>« Pour installer pendant votre fermeture du 2 au 20 août, la commande doit être confirmée au plus tard le 15 juin. »</td></tr>
<tr><td>Conclusion directe</td><td>Demander simplement la décision.</td><td>« Pouvons-nous valider ensemble le bon de commande aujourd'hui ? »</td></tr>
<tr><td>Petite décision</td><td>Faire prendre une décision mineure qui engage le reste.</td><td>« Je réserve l'équipe de pose pour la semaine du 2 août ? »</td></tr>
</table>

<h3>4. L'éthique de la conclusion</h3>
<p>Les techniques de conclusion ne doivent jamais reposer sur une pression artificielle : fausse promotion « valable jusqu'à ce soir », fausse pénurie, menace de hausse de prix inventée. Outre que ces pratiques détruisent la confiance, elles peuvent constituer une pratique commerciale trompeuse. Le Code civil impose par ailleurs la bonne foi dans la négociation, la formation et l'exécution des contrats (article 1104) et laisse les négociations précontractuelles libres, sous réserve de la bonne foi (article 1112). L'échéance de la fermeture d'août est un argument légitime parce qu'elle est réelle.</p>

<h3>5. Après la question de conclusion : se taire</h3>
<p>Une fois la question posée, le vendeur se tait. Le premier qui parle risque de concéder. Si le client répond par une nouvelle objection, on reprend la méthode A-Q-R-R-V puis on reconclut. S'il répond « oui », on passe immédiatement à la formalisation, sans réouvrir l'argumentation.</p>

<h3>6. Quand le décideur est absent : le rendez-vous de conclusion</h3>
<p>Chez PLO, Thierry LAMBERT négocie, mais l'investissement de plus de 50 000 € doit être validé par Olivier BRUNEAU, directeur général. Si celui-ci n'est pas présent :</p>
<ul>
<li>Obtenir l'accord de principe de l'acheteur et de la responsable maintenance : « Si M. BRUNEAU valide, pouvons-nous considérer que l'offre telle que révisée vous convient ? »</li>
<li>Préparer avec eux l'argumentaire qu'ils présenteront : synthèse d'une page (besoin, solution, TCO, ROI, planning, conditions).</li>
<li>Proposer un <strong>rendez-vous de conclusion</strong> daté avec le décideur, en présentiel ou en visioconférence, dans les jours qui suivent : « Je vous propose de présenter la synthèse à M. BRUNEAU mardi à 10 h, en vingt minutes. »</li>
<li>Fixer une date de validité de l'offre révisée, cohérente avec l'échéance réelle d'août.</li>
<li>Envoyer le jour même un courriel de confirmation récapitulant les points d'accord.</li>
</ul>
<blockquote><strong>Conseil pour l'épreuve.</strong> Le jury apprécie un candidat qui ose conclure. Même si la simulation s'arrête avant la signature, terminez par une proposition d'engagement concrète : validation du bon de commande, date de rendez-vous de conclusion, ou prochaine étape datée.</blockquote>
`,
    },
    {
      title: "5.6 – Formaliser l'accord : bon de commande, acceptation, conditions générales et signature électronique",
      content: `
<h3>1. Quand le contrat est-il formé ?</h3>
<p>Selon l'article 1113 du Code civil, le contrat est formé par la <strong>rencontre d'une offre et d'une acceptation</strong> par lesquelles les parties manifestent leur volonté de s'engager. La proposition commerciale d'HYDRALIS, si elle est précise et ferme (éléments essentiels, prix, délai de validité), constitue une offre. Quelques points clés :</p>
<ul>
<li>L'offre peut être librement rétractée tant qu'elle n'est pas parvenue à son destinataire ; mais si un délai a été fixé, elle ne peut être rétractée avant l'expiration de ce délai (article 1116). D'où l'importance de la mention « offre valable jusqu'au… ».</li>
<li>L'<strong>acceptation</strong> est la manifestation de volonté d'être lié dans les termes de l'offre ; une acceptation non conforme à l'offre est dépourvue d'effet, sauf à constituer une offre nouvelle (article 1118). Si PLO renvoie le devis signé avec « paiement à 90 jours » ajouté à la main, ce n'est pas une acceptation : c'est une contre-proposition.</li>
<li>Le silence ne vaut pas acceptation, sauf si la loi, les usages, les relations d'affaires ou des circonstances particulières en disposent autrement (article 1120). Un « on vous rappelle » n'est pas une commande.</li>
</ul>

<h3>2. Les conditions générales et les conditions particulières</h3>
<p>Selon l'article 1119 du Code civil, les conditions générales invoquées par une partie n'ont d'effet à l'égard de l'autre que si elles ont été portées à sa connaissance et si elle les a acceptées. En cas de discordance entre des conditions générales invoquées par l'une et l'autre des parties (les CGV d'HYDRALIS et les conditions générales d'achat de PLO), les clauses incompatibles sont sans effet. En cas de discordance entre conditions générales et conditions particulières, les conditions particulières l'emportent.</p>
<p>Conséquences pratiques :</p>
<ul>
<li>Joindre les CGV à l'offre et faire figurer sur le bon de commande la mention « Le client reconnaît avoir pris connaissance des conditions générales de vente jointes et les accepter ».</li>
<li>Lire les conditions générales d'achat de PLO quand elles sont envoyées avec la commande : une clause incompatible (délai de paiement, pénalités) doit être discutée et tranchée dans les conditions particulières.</li>
<li>Écrire dans les conditions particulières tout ce qui a été négocié : elles priment.</li>
</ul>

<h3>3. Le contenu d'un bon de commande complet</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Contenu pour PLO</th></tr>
<tr><td>Identification des parties</td><td>HYDRALIS ÉQUIPEMENTS SAS (raison sociale, siège, SIREN, TVA intracommunautaire) ; PLASTIQUES DE L'OISE (raison sociale, adresse du site de Creil, SIREN, adresse de facturation), signataire et qualité.</td></tr>
<tr><td>Référence de l'offre</td><td>Numéro et date de la proposition, version révisée après négociation.</td></tr>
<tr><td>Désignation détaillée</td><td>Compresseur à vis 37 kW à variation de vitesse ; sécheur frigorifique ; réseau aluminium (longueur, diamètres) ; installation et mise en service ; option récupération de chaleur ; révision d'un ancien compresseur conservé en secours.</td></tr>
<tr><td>Quantités, prix unitaires, remises</td><td>Prix HT ligne par ligne, remise négociée identifiée sur les lignes concernées, total HT, TVA 20 %, total TTC.</td></tr>
<tr><td>Prestations associées</td><td>Formation des chefs d'équipe, première année Hydralis Connect, contrat Sérénité 3 ans (contrat séparé référencé).</td></tr>
<tr><td>Délais</td><td>Livraison semaine du 2 août 2027, mise en service avant le 20 août 2027 ; conditions préalables à la charge du client (accès, alimentation électrique, dalle).</td></tr>
<tr><td>Conditions de paiement</td><td>Échéancier 30 / 40 / 30, délai de règlement de chaque facture, pénalités de retard et indemnité forfaitaire de 40 €.</td></tr>
<tr><td>Garanties</td><td>Durées et périmètre de la garantie contractuelle ; renvoi aux garanties légales.</td></tr>
<tr><td>Clauses spécifiques</td><td>Pénalités de retard de livraison plafonnées et leurs exclusions ; réserve de propriété jusqu'au paiement complet ; procès-verbal de réception.</td></tr>
<tr><td>Documents contractuels</td><td>CGV jointes, conditions particulières, ordre de priorité des documents.</td></tr>
<tr><td>Validité, date, signatures</td><td>Date, nom et qualité des signataires, cachet de l'entreprise ou signature électronique.</td></tr>
</table>

<h3>4. La signature électronique</h3>
<p>L'article 1366 du Code civil donne à l'écrit électronique la même force probante que l'écrit sur support papier, sous réserve que puisse être dûment identifiée la personne dont il émane et qu'il soit établi et conservé dans des conditions de nature à en garantir l'intégrité. L'article 1367 précise que la signature identifie son auteur et manifeste son consentement ; lorsqu'elle est électronique, elle consiste en l'usage d'un procédé fiable d'identification garantissant son lien avec l'acte auquel elle s'attache.</p>
<p>Le règlement européen eIDAS (UE) n° 910/2014 distingue trois niveaux :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Niveau</th><th>Caractéristiques</th><th>Usage typique</th></tr>
<tr><td>Signature électronique simple</td><td>Données électroniques jointes à d'autres données (case cochée, signature tracée à l'écran avec code reçu par courriel).</td><td>Devis, bons de commande courants, contrats de faible montant.</td></tr>
<tr><td>Signature électronique avancée</td><td>Liée au signataire de manière univoque, permet de l'identifier, créée sous son contrôle exclusif, toute modification ultérieure détectable.</td><td>Contrats commerciaux importants, comme une commande de 50 700 € HT.</td></tr>
<tr><td>Signature électronique qualifiée</td><td>Signature avancée créée par un dispositif qualifié et reposant sur un certificat qualifié ; effet juridique équivalent à la signature manuscrite.</td><td>Actes à fort enjeu, marchés publics selon les exigences de l'acheteur.</td></tr>
</table>
<p>Pour une commande de ce montant, une solution de signature électronique avancée proposée par un prestataire reconnu est un bon compromis : elle accélère la conclusion (le directeur général peut signer depuis son téléphone) et sécurise la preuve.</p>

<h3>5. La confirmation écrite</h3>
<p>Que l'accord soit obtenu en face à face, au téléphone ou en visioconférence, il est confirmé par écrit le jour même : courriel récapitulatif reprenant les points d'accord, offre révisée en pièce jointe, bon de commande à signer, date limite. Exemple d'objet : « PLO – Installation air comprimé – récapitulatif de notre accord du 3 juin et bon de commande à signer ». L'écrit évite les malentendus et sert de preuve de la volonté commune.</p>
<blockquote><strong>À retenir.</strong> Une négociation n'est terminée que lorsque l'accord est écrit, signé et conforme à ce qui a été négocié. Relisez toujours le bon de commande avec le client, ligne par ligne, avant la signature.</blockquote>
`,
    },
    {
      title: "5.7 – Limites légales de la négociation et suivi après la signature",
      content: `
<h3>1. Les pratiques interdites entre professionnels</h3>
<p>L'article L442-1 du Code de commerce engage la responsabilité de toute personne exerçant des activités de production, de distribution ou de services qui, dans le cadre de la négociation commerciale, de la conclusion ou de l'exécution d'un contrat, notamment :</p>
<ul>
<li><strong>obtient ou tente d'obtenir de l'autre partie un avantage ne correspondant à aucune contrepartie ou manifestement disproportionné</strong> au regard de la valeur de la contrepartie consentie ;</li>
<li><strong>soumet ou tente de soumettre l'autre partie à des obligations créant un déséquilibre significatif</strong> dans les droits et obligations des parties ;</li>
<li><strong>rompt brutalement</strong>, même partiellement, une relation commerciale établie, en l'absence d'un préavis écrit suffisant.</li>
</ul>
<p>Ces règles protègent aussi bien le fournisseur que l'acheteur. Pour le technico-commercial, elles ont deux conséquences : il peut refuser une exigence manifestement abusive de l'acheteur (par exemple une « participation » à un salon du client sans aucune contrepartie), et il ne doit pas lui-même imposer de clauses déséquilibrées (pénalités unilatérales énormes, exclusion totale de responsabilité). Dans les contrats d'adhésion, le Code civil répute non écrite toute clause non négociable créant un déséquilibre significatif (article 1171).</p>

<h3>2. Les autres limites à connaître</h3>
<ul>
<li><strong>Devoir d'information</strong> (article 1112-1 du Code civil) : la partie qui connaît une information déterminante pour le consentement de l'autre doit l'en informer, si celle-ci l'ignore légitimement. Exemple : signaler que le réseau électrique de PLO doit être renforcé pour le nouveau compresseur.</li>
<li><strong>Délais de paiement</strong> : plafonds de l'article L441-10 (section 5.3).</li>
<li><strong>Clients très petits</strong> : la protection du Code de la consommation pour les contrats hors établissement peut s'étendre à un professionnel employant cinq salariés au plus, lorsque l'objet du contrat n'entre pas dans le champ de son activité principale (article L221-3), avec un droit de rétractation de 14 jours (article L221-18). Ce n'est pas le cas de PLO (110 salariés), mais c'est à vérifier pour une petite boulangerie ou un artisan.</li>
</ul>

<h3>3. Après la signature : transformer l'accord en réussite</h3>
<p>La vente n'est pas terminée à la signature : la satisfaction du client dépendra de l'exécution. Le technico-commercial organise la <strong>passation</strong> aux équipes internes.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Destinataire</th><th>Informations transmises</th><th>Délai</th></tr>
<tr><td>Administration des ventes (ADV)</td><td>Bon de commande signé, conditions particulières, échéancier, adresse de facturation, contacts comptables, facture d'acompte à émettre, commande au fabricant.</td><td>Le jour de la signature</td></tr>
<tr><td>Service technique / pose</td><td>Plan d'implantation, relevés de la découverte, contraintes de site (accès, horaires, fermeture du 2 au 20 août), réservation de l'équipe.</td><td>Sous 48 h</td></tr>
<tr><td>SAV (Karim BENALI)</td><td>Contrat Sérénité, dates des visites préventives, numéro d'astreinte, paramétrage d'Hydralis Connect, formation des chefs d'équipe à planifier.</td><td>Sous une semaine</td></tr>
<tr><td>Direction commerciale (Sandrine VIDAL)</td><td>Concessions accordées et contreparties, marge finale, points de vigilance, mise à jour du CRM.</td><td>Sous 48 h</td></tr>
</table>

<h3>4. Le planning de réalisation partagé avec le client</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Date indicative</th><th>Responsable</th></tr>
<tr><td>Signature du bon de commande et facture d'acompte</td><td>Avant le 15 juin 2027</td><td>Lucas MOREL / ADV</td></tr>
<tr><td>Commande au fabricant</td><td>Sous 48 h après acompte</td><td>ADV</td></tr>
<tr><td>Visite technique de préparation</td><td>Fin juin 2027</td><td>Karim BENALI et Claire NGUYEN</td></tr>
<tr><td>Livraison du matériel</td><td>Semaine du 2 août 2027</td><td>Logistique</td></tr>
<tr><td>Installation du réseau et du compresseur</td><td>Du 2 au 13 août 2027</td><td>Équipe de pose</td></tr>
<tr><td>Mise en service, essais, procès-verbal de réception</td><td>Avant le 20 août 2027</td><td>Service technique et PLO</td></tr>
<tr><td>Formation des chefs d'équipe</td><td>Semaine de reprise</td><td>Karim BENALI</td></tr>
<tr><td>Point de satisfaction et mesure des premières économies</td><td>Fin septembre 2027</td><td>Lucas MOREL</td></tr>
</table>

<h3>5. La facturation</h3>
<p>Chaque facture comporte les mentions obligatoires (article L441-9 du Code de commerce), dont la date d'échéance, les conditions d'escompte, le taux des pénalités de retard et l'indemnité forfaitaire de 40 €. Calendrier de la facturation électronique : depuis le 1er septembre 2026, toutes les entreprises doivent être en mesure de recevoir des factures électroniques ; l'obligation d'émission s'applique aux grandes entreprises et aux ETI depuis la même date, puis aux PME et microentreprises au 1er septembre 2027, via des plateformes agréées. HYDRALIS (64 salariés) et PLO (110 salariés) sont des PME : l'ADV d'HYDRALIS doit anticiper le passage à l'émission électronique, qui interviendra en plein chantier PLO.</p>

`,
    },
    {
      title: "5.8 – Quiz de fin de chapitre",
      content: `
<p>Choisissez une seule réponse par question.</p>
<p><strong>1.</strong> Dans la méthode de traitement des objections, quelle étape suit « accueillir » ?<br />A. Répondre<br />B. Questionner<br />C. Conclure<br />D. Vérifier</p>
<p><strong>2.</strong> « Revenez en septembre, on verra avec le budget » est d'abord une objection de :<br />A. prix<br />B. technique<br />C. report de décision<br />D. fournisseur en place</p>
<p><strong>3.</strong> La technique qui transforme l'objection en raison d'acheter s'appelle :<br />A. le boomerang<br />B. le fractionnement<br />C. le sandwich<br />D. la rectification</p>
<p><strong>4.</strong> Ramener le contrat Sérénité de 2 950 € HT/an à environ 8 € par jour relève :<br />A. de la compensation<br />B. du fractionnement<br />C. du témoignage<br />D. de la conclusion alternative</p>
<p><strong>5.</strong> Selon l'article L441-10 du Code de commerce, le délai de paiement convenu entre professionnels ne peut dépasser :<br />A. 30 jours date de facture<br />B. 60 jours date d'émission de la facture, ou 45 jours fin de mois par dérogation expresse<br />C. 90 jours fin de mois<br />D. 120 jours date de livraison</p>
<p><strong>6.</strong> L'indemnité forfaitaire pour frais de recouvrement en cas de retard de paiement est de :<br />A. 15 €<br />B. 40 €<br />C. 100 €<br />D. 3 fois le taux d'intérêt légal</p>
<p><strong>7.</strong> Une remise de 10 % sur 46 400 € HT vendus avec 32 % de taux de marque fait perdre environ :<br />A. 10 % de la marge<br />B. 20 % de la marge<br />C. 31 % de la marge<br />D. 45 % de la marge</p>
<p><strong>8.</strong> Quelle règle de concession est correcte ?<br />A. Accorder une première concession importante pour créer un climat favorable<br />B. Faire des concessions croissantes<br />C. Ne jamais accorder de concession sans contrepartie<br />D. Céder sur le prix avant de parler des conditions</p>
<p><strong>9.</strong> PLO renvoie le devis signé en ajoutant à la main « paiement à 90 jours ». Juridiquement :<br />A. le contrat est formé aux conditions de l'offre<br />B. le contrat est formé aux conditions de PLO<br />C. c'est une acceptation non conforme, qui vaut au plus offre nouvelle (article 1118 du Code civil)<br />D. le silence d'HYDRALIS vaudra acceptation</p>
<p><strong>10.</strong> En cas de discordance entre des conditions générales et des conditions particulières :<br />A. les conditions générales l'emportent<br />B. les conditions particulières l'emportent<br />C. le contrat est nul<br />D. les CGV du vendeur l'emportent toujours</p>
<p><strong>11.</strong> « Préférez-vous l'installation de base ou celle avec récupération de chaleur ? » est une conclusion :<br />A. directe<br />B. récapitulative<br />C. alternative<br />D. par échéance</p>
<p><strong>12.</strong> Obtenir d'un partenaire un avantage ne correspondant à aucune contrepartie engage la responsabilité de son auteur en vertu de :<br />A. l'article 1641 du Code civil<br />B. l'article L442-1 du Code de commerce<br />C. l'article L221-18 du Code de la consommation<br />D. l'article 1366 du Code civil</p>

<h4>Corrigé</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>A-Q-R-R-V : accueillir, questionner, reformuler, répondre, vérifier.</td></tr>
<tr><td>2</td><td>C</td><td>Le client diffère sans contester l'offre ; il faut chercher la vraie cause et chiffrer le coût de la non-décision.</td></tr>
<tr><td>3</td><td>A</td><td>Le boomerang retourne l'argument (« justement, c'est pour cela que… »).</td></tr>
<tr><td>4</td><td>B</td><td>2 950 / 365 ≈ 8,08 € : le montant est ramené à une unité parlante.</td></tr>
<tr><td>5</td><td>B</td><td>Plafond de 60 jours date d'émission de la facture ; 45 jours fin de mois si expressément stipulé et non abusif.</td></tr>
<tr><td>6</td><td>B</td><td>40 € (article D441-5), en plus des pénalités de retard.</td></tr>
<tr><td>7</td><td>C</td><td>Marge 14 848 € ; remise 4 640 € ; 4 640 / 14 848 ≈ 31,25 %.</td></tr>
<tr><td>8</td><td>C</td><td>Donnant-donnant, concessions décroissantes, lentes et justifiées.</td></tr>
<tr><td>9</td><td>C</td><td>L'acceptation doit être conforme à l'offre ; sinon elle constitue une contre-proposition.</td></tr>
<tr><td>10</td><td>B</td><td>Article 1119 du Code civil : les conditions particulières l'emportent sur les générales.</td></tr>
<tr><td>11</td><td>C</td><td>Deux options qui supposent toutes deux l'accord.</td></tr>
<tr><td>12</td><td>B</td><td>L442-1 : avantage sans contrepartie, déséquilibre significatif, rupture brutale.</td></tr>
</table>
`,
    },
    {
      title: "5.9 – Cas pratique corrigé : négocier et conclure l'affaire PLO",
      content: `
<h3>Contexte</h3>
<p>Vous êtes Lucas MOREL, technico-commercial d'HYDRALIS ÉQUIPEMENTS (entreprise fictive). Votre offre à PLASTIQUES DE L'OISE (fictive) s'élève à 50 700 € HT : compresseur 37 kW à variation de vitesse 24 500 €, sécheur 3 900 €, réseau aluminium 11 800 €, installation et mise en service 6 200 €, récupération de chaleur 4 300 € ; contrat Sérénité 2 950 € HT/an sur 3 ans en sus. Taux de marque sur le matériel et la pose : 32 %. Délégation : 5 % maximum sur le matériel sans accord de Sandrine VIDAL. Délai de livraison : 6 semaines. Fermeture de PLO : du 2 au 20 août 2027. Thierry LAMBERT demande 10 % de remise et un paiement à 90 jours ; Olivier BRUNEAU signe au-delà de 50 000 €.</p>

<h3>Consigne</h3>
<ol>
<li>Traitez les six objections suivantes selon la méthode A-Q-R-R-V, en nommant la technique utilisée : (a) « C'est trop cher » ; (b) « AirTech est 2 600 € moins cher » ; (c) « Un seul compresseur, c'est risqué » ; (d) « Six semaines, c'est trop long » ; (e) « Notre mainteneur actuel nous convient » ; (f) « On en reparlera en septembre ».</li>
<li>Calculez l'impact d'une remise de 10 % sur la marge de l'installation de base (46 400 € HT) et argumentez votre refus.</li>
<li>Construisez une contre-proposition sous forme de concessions contre contreparties, chiffrée.</li>
<li>Répondez à la demande de paiement à 90 jours en respectant le Code de commerce.</li>
<li>Rédigez votre phrase de conclusion et indiquez la conduite à tenir face à l'absence du directeur général.</li>
<li>Listez les rubriques essentielles du bon de commande.</li>
</ol>

<h3>Corrigé</h3>
<h4>Question 1 – Les six objections</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Objection</th><th>Questionnement et reformulation</th><th>Réponse (technique)</th></tr>
<tr><td>(a) Trop cher</td><td>« Trop cher par rapport à quoi ? » → « Vous voulez être sûr que l'investissement est rentable ? »</td><td>Valeur et ROI : gains estimés 17 030 à 20 090 €/an, retour en 2,5 à 3 ans (compensation).</td></tr>
<tr><td>(b) AirTech moins cher</td><td>« Est-ce une vitesse variable ? Quelles garanties ? »</td><td>TCO : + 2 600 € à l'achat, – 13 500 € d'énergie sur 5 ans, soit 10 900 € en faveur d'HYDRALIS (compensation, sans dénigrer).</td></tr>
<tr><td>(c) Compresseur unique</td><td>« Vous craignez un arrêt de production ? »</td><td>Ancien compresseur révisé en secours, télésurveillance, astreinte 4 h (oui, et).</td></tr>
<tr><td>(d) Délai</td><td>« Quelle date souhaitez-vous ? Pourquoi ? »</td><td>Commande avant le 15 juin = installation pendant la fermeture d'août, sans perte de production (boomerang).</td></tr>
<tr><td>(e) Mainteneur actuel</td><td>« Qu'appréciez-vous chez lui ? Comment gère-t-il les pannes d'été ? »</td><td>Respecter la relation ; références locales et astreinte 4 h ; première étape à faible risque : mesure de consommation (témoignage).</td></tr>
<tr><td>(f) Septembre</td><td>« Qu'est-ce qui devra être réuni pour décider ? Qui décide ? »</td><td>Chaque mois de report coûte 1 419 à 1 674 € (17 030 / 12 et 20 090 / 12) et fait manquer la fenêtre d'août (coût de la non-décision).</td></tr>
</table>
<p>Chaque traitement se termine par une vérification : « Est-ce que cela répond à votre question ? ».</p>

<h4>Question 2 – Impact de la remise</h4>
<p>Marge initiale : 46 400 × 32 % = 14 848 € ; coût de revient : 31 552 €. Remise : 4 640 € ; prix 41 760 € ; marge 10 208 € ; taux de marque ≈ 24,4 %. Perte : 31,25 % de la marge. Sur l'offre complète, 10 % représenteraient 5 070 €, au-delà de la délégation de 5 %. Argument : « Une telle remise m'obligerait à réduire la qualité du service, ce que ni vous ni nous ne souhaitons ; je vous propose plutôt… ».</p>

<h4>Question 3 – Concessions contre contreparties</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Concession</th><th>Valeur pour PLO</th><th>Coût HYDRALIS</th><th>Contrepartie</th></tr>
<tr><td>4 % sur le matériel (40 200 €)</td><td>1 608 €</td><td>1 608 €</td><td>Contrat Sérénité 3 ans + commande avant le 15 juin</td></tr>
<tr><td>Formation des chefs d'équipe</td><td>650 €</td><td>≈ 300 €</td><td>Visite de référence et témoignage</td></tr>
<tr><td>Hydralis Connect 1re année</td><td>480 €</td><td>≈ 150 €</td><td>Acompte de 30 % à la commande</td></tr>
<tr><td><strong>Total</strong></td><td><strong>2 738 €</strong></td><td><strong>2 058 €</strong></td><td>Engagement de 8 850 € de maintenance sur 3 ans</td></tr>
</table>
<p>Prix final HT : 49 092 € (58 910,40 € TTC). Concessions décroissantes en réserve (0,5 % supplémentaire au plus, dans la délégation : 4,5 % de 40 200 = 1 809 €).</p>

<h4>Question 4 – Paiement à 90 jours</h4>
<p>Refus motivé : L441-10 plafonne le délai à 60 jours date d'émission de la facture, ou 45 jours fin de mois s'il est expressément stipulé ; au-delà, l'amende administrative peut atteindre 2 millions d'euros pour une personne morale (L441-16). Solutions : 45 jours fin de mois stipulés au contrat, échéancier 30 / 40 / 30 (14 727,60 € / 19 636,80 € / 14 727,60 € HT sur 49 092 €), ou location financière. Coût d'un mois de délai supplémentaire pour HYDRALIS à 5 % : 49 092 × 5 % × 30 / 365 ≈ 202 €, à échanger contre l'acompte.</p>

<h4>Question 5 – Conclusion et décideur absent</h4>
<blockquote>« Nous sommes d'accord sur l'installation complète, la remise de 4 % sur le matériel, la formation, la première année de télésurveillance, l'échéancier 30 / 40 / 30 à 45 jours fin de mois et le contrat Sérénité. Pour installer pendant votre fermeture d'août, la commande doit être confirmée avant le 15 juin. Pouvons-nous valider le bon de commande ? »</blockquote>
<p>Décideur absent : accord de principe de Thierry LAMBERT et Claire NGUYEN, synthèse d'une page, rendez-vous de conclusion daté avec Olivier BRUNEAU, courriel récapitulatif le jour même, validité de l'offre fixée au 15 juin.</p>

<h4>Question 6 – Bon de commande</h4>
<p>Parties identifiées et signataire habilité ; référence de l'offre révisée ; désignation ligne par ligne avec remise ; total HT, TVA 20 % (9 818,40 €), TTC ; prestations incluses ; délais et conditions préalables ; échéancier, délai de règlement, pénalités et indemnité de 40 € ; garanties ; réserve de propriété ; CGV jointes et acceptées, conditions particulières prioritaires (article 1119) ; date et signature, éventuellement électronique avancée (articles 1366-1367, eIDAS).</p>

<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Points</th></tr>
<tr><td>1 – Six objections traitées avec méthode et technique</td><td>6</td></tr>
<tr><td>2 – Calcul de l'impact de la remise</td><td>3</td></tr>
<tr><td>3 – Concessions contre contreparties chiffrées</td><td>4</td></tr>
<tr><td>4 – Délai de paiement conforme</td><td>3</td></tr>
<tr><td>5 – Conclusion et décideur absent</td><td>2</td></tr>
<tr><td>6 – Bon de commande</td><td>2</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>

<h3>Ce que le formateur évaluera</h3>
<ul>
<li>L'application réelle de la méthode A-Q-R-R-V (questionnement et vérification compris).</li>
<li>La justesse des calculs (marge, taux de marque, TCO, échéancier, TVA).</li>
<li>Le respect du principe « aucune concession sans contrepartie » et des concessions décroissantes.</li>
<li>La connaissance exacte du cadre légal (L441-10, L442-1, articles 1118 et 1119 du Code civil).</li>
<li>La capacité à conclure et à organiser la suite (rendez-vous de conclusion, confirmation écrite).</li>
<li>Un ton professionnel, sans dénigrement du concurrent.</li>
</ul>
`,
    },
  ],
};
