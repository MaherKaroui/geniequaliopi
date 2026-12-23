import type { CourseChapter } from "../courseContent";

export const NTCB2_CHAPITRE_3: CourseChapter = {
  title: "Chapitre 3 – Module 1 : chiffrer, rédiger et présenter la proposition technique et commerciale (BC02-2)",
  description:
    "Ce chapitre traite la compétence BC02-2 « Concevoir une proposition technique et commerciale » : passer du cahier des charges à une solution chiffrée, défendable et juridiquement sûre. Il couvre la construction des variantes et options, le chiffrage complet (coût de revient, marges, coefficient, remises, prix plancher, TVA), l'argumentation en coût global et en retour sur investissement, la structure de la proposition, son cadre juridique (offre, CGV, clauses, facture) et sa présentation orale en classe virtuelle. Tous les calculs sont réalisés et vérifiés sur l'offre d'Hydralis Équipements pour Plastiques de l'Oise, fil rouge entièrement fictif.",
  sections: [
    {
      title: "3.1 – Les fondamentaux du chiffrage : coût de revient, marge, taux de marge, taux de marque et coefficient",
      content: `
<h3>Les définitions de base</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Notion</th><th>Définition</th><th>Formule</th></tr>
<tr><td>Prix d'achat HT</td><td>Ce que l'entreprise paie à son fournisseur pour un produit revendu en l'état (net de remises fournisseur)</td><td>Prix fournisseur – réductions obtenues</td></tr>
<tr><td>Coût d'achat HT</td><td>Prix d'achat + frais accessoires d'achat (transport, droits, manutention)</td><td>Prix d'achat + frais d'approche</td></tr>
<tr><td>Coût de revient</td><td>Ensemble des coûts engagés pour livrer la solution : achats, main-d'œuvre chargée, déplacements, sous-traitance, quote-part de frais</td><td>Somme des coûts directs (et indirects imputés)</td></tr>
<tr><td>Marge brute (ou commerciale)</td><td>Différence entre le prix de vente HT et le coût d'achat (ou de revient) HT</td><td>PV HT – coût HT</td></tr>
<tr><td>Taux de marge</td><td>La marge exprimée en pourcentage du <strong>coût</strong></td><td>Marge / coût d'achat HT × 100</td></tr>
<tr><td>Taux de marque</td><td>La marge exprimée en pourcentage du <strong>prix de vente</strong></td><td>Marge / PV HT × 100</td></tr>
<tr><td>Coefficient multiplicateur</td><td>Le nombre par lequel on multiplie le coût pour obtenir le prix de vente</td><td>PV HT / coût HT</td></tr>
</table>

<p>Le taux de marge et le taux de marque portent sur la même marge mais n'ont pas la même base : le taux de marge est toujours <strong>supérieur</strong> au taux de marque (puisque le coût est inférieur au prix de vente). Confondre les deux est l'erreur la plus fréquente en épreuve comme en entreprise.</p>

<h3>Les relations entre taux et coefficient</h3>
<ul>
<li>Taux de marque = taux de marge / (1 + taux de marge)</li>
<li>Taux de marge = taux de marque / (1 – taux de marque)</li>
<li>Coefficient multiplicateur = 1 + taux de marge = 1 / (1 – taux de marque)</li>
<li>Prix de vente HT = coût HT / (1 – taux de marque) : c'est la formule à utiliser quand la direction fixe un <strong>taux de marque</strong> cible</li>
<li>Coefficient TTC = coefficient HT × 1,20 (pour un taux de TVA de 20 %)</li>
</ul>
<p>Exemple de contrôle : un taux de marge de 40 % correspond à un taux de marque de 0,40 / 1,40 = 28,57 % et à un coefficient de 1,40. Inversement, 0,2857 / (1 – 0,2857) = 0,2857 / 0,7143 = 0,40.</p>

<h3>Application : le coût de revient de chaque poste de l'offre PLO</h3>
<p>Les coûts ci-dessous sont des données internes fictives d'Hydralis, fournies par le contrôle de gestion. Le coût horaire complet d'un technicien (salaire chargé, véhicule, outillage) est de 85 € HT.</p>
<ul>
<li><strong>Compresseur 37 kW VV</strong> : prix d'achat net au constructeur, transport compris = 17 500 € HT.</li>
<li><strong>Sécheur frigorifique</strong> : coût d'achat = 2 600 € HT.</li>
<li><strong>Réseau aluminium</strong> : tubes, raccords et vannes 5 160 € + pose (30 h × 85 € = 2 550 €, plus location de nacelle 550 €) = 5 160 + 3 100 = 8 260 € HT.</li>
<li><strong>Installation et mise en service</strong> : 2 techniciens × 3 jours × 7 h = 42 h × 85 € = 3 570 € + déplacements et petites fournitures 770 € = 4 340 € HT.</li>
<li><strong>Récupération de chaleur</strong> : module et échangeur 2 795 € HT (pose comprise dans l'installation).</li>
<li><strong>Contrat Sérénité (coût annuel)</strong> : 2 visites × 7 h × 85 € = 1 190 € + kit de pièces d'usure (filtres, huile, séparateur) 640 € + provision d'astreinte 235 € = 2 065 € HT/an.</li>
</ul>

<h3>Le tableau de marge poste par poste</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Poste</th><th>Coût HT</th><th>Prix de vente HT</th><th>Marge brute</th><th>Taux de marge</th><th>Taux de marque</th><th>Coefficient</th></tr>
<tr><td>Compresseur 37 kW VV</td><td>17 500</td><td>24 500</td><td>7 000</td><td>40,00 %</td><td>28,57 %</td><td>1,400</td></tr>
<tr><td>Sécheur frigorifique</td><td>2 600</td><td>3 900</td><td>1 300</td><td>50,00 %</td><td>33,33 %</td><td>1,500</td></tr>
<tr><td>Réseau aluminium</td><td>8 260</td><td>11 800</td><td>3 540</td><td>42,86 %</td><td>30,00 %</td><td>1,429</td></tr>
<tr><td>Installation et mise en service</td><td>4 340</td><td>6 200</td><td>1 860</td><td>42,86 %</td><td>30,00 %</td><td>1,429</td></tr>
<tr><td><strong>Total variante A</strong></td><td><strong>32 700</strong></td><td><strong>46 400</strong></td><td><strong>13 700</strong></td><td><strong>41,90 %</strong></td><td><strong>29,53 %</strong></td><td><strong>1,419</strong></td></tr>
<tr><td>Récupération de chaleur</td><td>2 795</td><td>4 300</td><td>1 505</td><td>53,85 %</td><td>35,00 %</td><td>1,538</td></tr>
<tr><td><strong>Total variante B</strong></td><td><strong>35 495</strong></td><td><strong>50 700</strong></td><td><strong>15 205</strong></td><td><strong>42,84 %</strong></td><td><strong>29,99 %</strong></td><td><strong>1,428</strong></td></tr>
<tr><td>Contrat Sérénité (par an)</td><td>2 065</td><td>2 950</td><td>885</td><td>42,86 %</td><td>30,00 %</td><td>1,429</td></tr>
</table>

<h4>Vérification des calculs</h4>
<ul>
<li>Variante A : coût 17 500 + 2 600 + 8 260 + 4 340 = 32 700 € ; marge 46 400 – 32 700 = 13 700 € ; taux de marge 13 700 / 32 700 = 41,90 % ; taux de marque 13 700 / 46 400 = 29,53 % ; coefficient 46 400 / 32 700 = 1,419.</li>
<li>Variante B : coût 32 700 + 2 795 = 35 495 € ; marge 50 700 – 35 495 = 15 205 € ; taux de marge 15 205 / 35 495 = 42,84 % ; taux de marque 15 205 / 50 700 = 29,99 % ; coefficient 50 700 / 35 495 = 1,428.</li>
<li>Contrôle de cohérence : 0,4190 / 1,4190 = 0,2953, on retrouve bien le taux de marque de la variante A.</li>
<li>Contrat Sérénité sur 3 ans : chiffre d'affaires 3 × 2 950 = 8 850 € HT, marge 3 × 885 = 2 655 €.</li>
</ul>

<h3>Ce que le tableau apprend au commercial</h3>
<ul>
<li>La <strong>variante B est plus rentable pour Hydralis</strong> (15 205 € de marge contre 13 700 €) <em>et</em> plus intéressante pour le client (voir le coût global en 3.3) : c'est une vente gagnant-gagnant à défendre en priorité.</li>
<li>Le compresseur, poste le plus visible et le plus facile à comparer avec AirTech Distribution, porte le taux de marque le plus faible (28,57 %). C'est normal : les produits « catalogue » sont soumis à la concurrence directe.</li>
<li>Les prestations (réseau, installation, maintenance) portent un taux de marque de 30 % et sont <strong>difficiles à comparer</strong> : c'est là que se crée la différence de valeur (savoir-faire, délais, astreinte).</li>
<li>Le contrat Sérénité crée une <strong>marge récurrente</strong> et une relation durable : il vaut mieux concéder un geste sur le matériel que renoncer au contrat.</li>
</ul>

<h3>Calculer un prix de vente à partir d'un taux de marque imposé</h3>
<p>Sandrine VIDAL demande un taux de marque de 30 % sur la prestation « campagne de détection de fuites » dont le coût de revient est de 1 050 € HT (une journée de technicien avec détecteur à ultrasons, rapport compris). Prix de vente HT = 1 050 / (1 – 0,30) = 1 050 / 0,70 = <strong>1 500 € HT</strong>. Contrôle : marge 450 €, 450 / 1 500 = 30 %. Erreur classique : calculer 1 050 × 1,30 = 1 365 €, ce qui donne seulement 315 / 1 365 = 23,08 % de taux de marque.</p>

<blockquote><strong>À retenir</strong> : taux de marge = marge / coût d'achat HT ; taux de marque = marge / prix de vente HT. Pour atteindre un taux de marque cible, on <strong>divise</strong> le coût par (1 – taux), on ne le multiplie pas par (1 + taux).</blockquote>

`,
    },
    {
      title: "3.2 – Remises, rabais, ristournes, prix plancher et TVA : finaliser le prix de l'offre PLO",
      content: `
<h3>Les réductions de prix : bien nommer pour bien négocier</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Réduction</th><th>Motif</th><th>Moment</th><th>Exemple chez Hydralis</th></tr>
<tr><td><strong>Remise</strong></td><td>Importance de la commande, qualité ou statut du client, fidélité</td><td>Sur la facture, au moment de la vente</td><td>4 % accordés à PLO pour une commande globale matériel + installation</td></tr>
<tr><td><strong>Rabais</strong></td><td>Défaut de qualité, retard de livraison, non-conformité</td><td>Après coup, en compensation d'un préjudice</td><td>300 € de rabais si le sécheur est livré avec une rayure sur le capot, accepté en l'état</td></tr>
<tr><td><strong>Ristourne</strong></td><td>Volume d'affaires réalisé sur une période</td><td>A posteriori (fin d'année), par avoir</td><td>2 % du chiffre d'affaires annuel de pièces détachées au-delà de 15 000 € HT</td></tr>
<tr><td><strong>Escompte</strong></td><td>Paiement anticipé (réduction financière)</td><td>À la facturation, si le client paie avant l'échéance</td><td>1 % en cas de paiement à 8 jours</td></tr>
</table>
<p>Les réductions commerciales (rabais, remises, ristournes) se calculent <strong>en cascade</strong> sur le prix catalogue, puis l'escompte s'applique sur le net commercial, et la TVA sur le net final. Les réductions qui figurent sur la facture font partie des mentions exigées par le Code de commerce (article L441-9, « réductions de prix acquises à la date de la vente »).</p>

<h3>Les remises successives ne s'additionnent pas</h3>
<p>Thierry LAMBERT obtient 4 %, puis réclame « 2 % de plus ». Sur la variante B :</p>
<ul>
<li>50 700 × (1 – 0,04) = 48 672 € HT</li>
<li>48 672 × (1 – 0,02) = 47 698,56 € HT</li>
<li>Taux équivalent : 1 – (0,96 × 0,98) = 1 – 0,9408 = <strong>5,92 %</strong>, et non 6 %.</li>
</ul>
<p>La différence est faible ici (47 698,56 € au lieu de 47 658 €, soit 40,56 €), mais elle montre que le commercial doit toujours raisonner sur le <strong>net</strong> et sur la <strong>marge restante</strong>, pas sur l'empilement de pourcentages.</p>

<h3>L'effet d'une remise sur la marge : la règle qui fait réfléchir</h3>
<p>Une remise ne réduit pas la marge « dans la même proportion » que le prix : elle se retranche <strong>entièrement</strong> de la marge, car le coût, lui, ne bouge pas.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Variante B</th><th>Sans remise</th><th>Remise 4 %</th><th>Remise 4 % + 2 %</th></tr>
<tr><td>Prix de vente HT</td><td>50 700,00</td><td>48 672,00</td><td>47 698,56</td></tr>
<tr><td>Coût de revient HT</td><td>35 495,00</td><td>35 495,00</td><td>35 495,00</td></tr>
<tr><td>Marge brute</td><td>15 205,00</td><td>13 177,00</td><td>12 203,56</td></tr>
<tr><td>Taux de marque</td><td>29,99 %</td><td>27,07 %</td><td>25,58 %</td></tr>
<tr><td>Perte de marge par rapport au prix initial</td><td>–</td><td>– 13,34 %</td><td>– 19,74 %</td></tr>
</table>
<p>Vérifications : 15 205 – 2 028 = 13 177 ; 13 177 / 48 672 = 27,07 % ; 47 698,56 – 35 495 = 12 203,56 ; 12 203,56 / 47 698,56 = 25,58 % ; 2 028 / 15 205 = 13,34 % ; (15 205 – 12 203,56) / 15 205 = 3 001,44 / 15 205 = 19,74 %.</p>
<p>Autrement dit : <strong>une remise de 4 % sur le prix fait perdre 13,34 % de la marge</strong>. Pour retrouver la même marge en valeur après une remise de 4 %, Hydralis devrait vendre environ 15 % de volume en plus. C'est l'argument interne qui justifie de ne jamais accorder une remise sans <strong>contrepartie</strong> (chapitre suivant : concessions contre contreparties).</p>

<h3>Le prix plancher : la limite au-dessous de laquelle on ne signe pas</h3>
<p>Le <strong>prix plancher</strong> est le prix minimal acceptable pour l'entreprise. Chez Hydralis, Sandrine VIDAL impose un <strong>taux de marque minimal de 22 %</strong> sur les affaires d'installation (politique commerciale fictive). Le prix plancher se calcule donc :</p>
<ul>
<li>Variante A : 32 700 / (1 – 0,22) = 32 700 / 0,78 = <strong>41 923,08 € HT</strong>, soit une réduction maximale de 46 400 – 41 923,08 = 4 476,92 €, c'est-à-dire 9,65 % du prix catalogue.</li>
<li>Variante B : 35 495 / 0,78 = <strong>45 506,41 € HT</strong>, soit une réduction maximale de 50 700 – 45 506,41 = 5 193,59 €, c'est-à-dire 10,24 % du prix catalogue.</li>
</ul>
<p>Contrôle : 45 506,41 × 0,22 = 10 011,41 € de marge ; 45 506,41 – 35 495 = 10 011,41 €. Le calcul est juste.</p>
<p>Le prix plancher est une donnée <strong>strictement interne</strong> : il ne figure jamais dans la proposition et ne s'annonce jamais au client. Il délimite, avec le prix d'ouverture (le prix de la proposition) et l'estimation du budget du client, la <strong>zone d'accord possible</strong>, notion travaillée au module 2.</p>

<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Repère de négociation (variante B)</th><th>Valeur HT</th><th>Qui le connaît ?</th></tr>
<tr><td>Prix d'ouverture (proposition)</td><td>50 700 €</td><td>Hydralis et PLO</td></tr>
<tr><td>Objectif de signature fixé par Sandrine VIDAL</td><td>48 672 € (remise 4 % maximum sans contrepartie lourde)</td><td>Hydralis seulement</td></tr>
<tr><td>Prix plancher (taux de marque 22 %)</td><td>45 506,41 €</td><td>Hydralis seulement</td></tr>
<tr><td>Budget annoncé par Thierry LAMBERT</td><td>« autour de 48 000 € »</td><td>PLO (et Hydralis si la découverte a été bonne)</td></tr>
</table>

<h3>La TVA : du HT au TTC</h3>
<p>Entre professionnels, on raisonne et on négocie <strong>hors taxes</strong> : PLO récupère la TVA qu'elle paie. Mais la proposition doit faire apparaître le taux et le montant de TVA, et le service comptable du client a besoin du TTC pour sa trésorerie. Le taux normal est de 20 % : TVA = HT × 0,20 ; TTC = HT × 1,20 ; HT = TTC / 1,20.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Montant</th><th>HT</th><th>TVA 20 %</th><th>TTC</th></tr>
<tr><td>Variante A</td><td>46 400,00</td><td>9 280,00</td><td>55 680,00</td></tr>
<tr><td>Variante B</td><td>50 700,00</td><td>10 140,00</td><td>60 840,00</td></tr>
<tr><td>Variante B remisée de 4 %</td><td>48 672,00</td><td>9 734,40</td><td>58 406,40</td></tr>
<tr><td>Contrat Sérénité (par an)</td><td>2 950,00</td><td>590,00</td><td>3 540,00</td></tr>
</table>
<p>Erreur fréquente : retrouver le HT en retirant 20 % du TTC. 60 840 × 0,80 = 48 672, ce qui est faux ; le bon calcul est 60 840 / 1,20 = 50 700.</p>

<h3>L'échéancier de paiement</h3>
<p>Sur une affaire d'installation, Hydralis facture par étapes pour ne pas financer seule les achats. Sur la variante B remisée (48 672 € HT) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Part</th><th>HT</th><th>TTC</th></tr>
<tr><td>Acompte à la commande</td><td>30 %</td><td>14 601,60</td><td>17 521,92</td></tr>
<tr><td>Livraison du matériel sur site</td><td>60 %</td><td>29 203,20</td><td>35 043,84</td></tr>
<tr><td>Procès-verbal de mise en service</td><td>10 %</td><td>4 867,20</td><td>5 840,64</td></tr>
<tr><td><strong>Total</strong></td><td>100 %</td><td><strong>48 672,00</strong></td><td><strong>58 406,40</strong></td></tr>
</table>
<p>Contrôle : 14 601,60 + 29 203,20 + 4 867,20 = 48 672,00 ; 17 521,92 + 35 043,84 + 5 840,64 = 58 406,40.</p>

<blockquote><strong>À retenir</strong> : remise (volume, fidélité), rabais (défaut), ristourne (période), escompte (paiement anticipé). Une remise se retranche intégralement de la marge. Le prix plancher se calcule à partir du coût et du taux de marque minimal ; il reste confidentiel.</blockquote>

`,
    },
    {
      title: "3.3 – Argumenter en coût global (TCO) et en retour sur investissement",
      content: `
<h3>Changer la question : du « combien ça coûte ? » au « combien ça rapporte ? »</h3>
<p>Un acheteur compare spontanément les <strong>prix d'achat</strong>. Si AirTech Distribution propose un compresseur à vitesse fixe moins cher, Thierry LAMBERT sera tenté. Le rôle du technico-commercial est de déplacer la comparaison vers le <strong>coût global de possession</strong> (TCO, <em>total cost of ownership</em>) : tout ce que l'équipement coûtera à PLO pendant sa durée d'utilisation. Pour un compresseur industriel qui tourne en 3 équipes, l'énergie représente l'essentiel de ce coût sur la durée de vie, loin devant le prix d'achat : c'est l'argument central de la vitesse variable.</p>

<h3>Les composantes du coût global</h3>
<ul>
<li><strong>Investissement</strong> : matériel, installation, mise en service, éventuelle dépose de l'existant.</li>
<li><strong>Énergie</strong> : consommation électrique annuelle × prix du kWh.</li>
<li><strong>Maintenance</strong> : contrat, pièces d'usure, dépannages hors contrat.</li>
<li><strong>Coûts de non-fiabilité</strong> : arrêts de production, location de matériel de secours, heures supplémentaires de rattrapage.</li>
<li><strong>Gains annexes</strong> : chaleur récupérée (moins de gaz pour le chauffage ou l'eau chaude), réduction des rebuts liés à l'eau dans l'air.</li>
</ul>

<h3>Les hypothèses retenues pour PLO (à présenter comme des hypothèses)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Hypothèse</th><th>Valeur retenue</th><th>Source</th></tr>
<tr><td>Consommation actuelle de la centrale d'air</td><td>150 000 kWh/an</td><td>Relevés du compteur dédié fournis par Claire NGUYEN</td></tr>
<tr><td>Prix de l'électricité</td><td>0,18 € HT/kWh</td><td>Hypothèse moyenne, à ajuster au contrat de fourniture de PLO</td></tr>
<tr><td>Économie d'énergie de la solution (vitesse variable + réseau sans fuites)</td><td>entre 21 000 et 38 000 kWh/an</td><td>Campagne de mesure de Karim BENALI ; fourchette basse = scénario prudent</td></tr>
<tr><td>Maintenance et dépannages actuels</td><td>5 800 € HT/an</td><td>Factures des trois dernières années (moyenne)</td></tr>
<tr><td>Pertes de production liées aux pannes d'été</td><td>7 200 €/an (2 arrêts × 4 h × 900 €/h de marge perdue)</td><td>Estimation de la direction de PLO, à confirmer</td></tr>
<tr><td>Révision majeure d'un ancien compresseur à prévoir</td><td>9 000 € HT dans les 2 ans</td><td>Diagnostic de Karim BENALI</td></tr>
<tr><td>Gaz économisé grâce à la récupération de chaleur</td><td>30 000 kWh/an à 0,08 € HT/kWh, soit 2 400 €/an</td><td>Calcul Hydralis, chauffage de l'atelier de maintenance et du magasin</td></tr>
</table>

<h3>Le gain annuel en euros</h3>
<ul>
<li>Économie d'électricité : 21 000 × 0,18 = <strong>3 780 €/an</strong> (scénario prudent) ; 38 000 × 0,18 = <strong>6 840 €/an</strong> (scénario favorable).</li>
<li>Économie de maintenance : 5 800 – 2 950 (contrat Sérénité) = <strong>2 850 €/an</strong>.</li>
<li>Gaz évité (variante B seulement) : <strong>2 400 €/an</strong>.</li>
<li>Pertes de production évitées : <strong>7 200 €/an</strong>, à présenter à part car c'est l'hypothèse la moins certaine.</li>
</ul>

<h3>Le temps de retour sur investissement (méthode simple)</h3>
<p>Temps de retour (en années) = investissement / gain annuel net. C'est un indicateur simple, compris de tous les décideurs, qui ignore l'actualisation : il suffit pour une proposition commerciale, à condition de le dire. Le <strong>retour sur investissement</strong> peut aussi s'exprimer en pourcentage annuel : gain annuel / investissement (par exemple 9 030 / 50 700 = 17,8 % par an pour la variante B en scénario prudent).</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Calcul</th><th>Variante A (46 400 €)</th><th>Variante B (50 700 €)</th></tr>
<tr><td>Gain annuel prudent, sans pertes de production</td><td>3 780 + 2 850 = 6 630 €</td><td>6 630 + 2 400 = 9 030 €</td></tr>
<tr><td>Temps de retour prudent</td><td>46 400 / 6 630 = <strong>7,0 ans</strong></td><td>50 700 / 9 030 = <strong>5,6 ans</strong></td></tr>
<tr><td>Gain annuel favorable, sans pertes de production</td><td>6 840 + 2 850 = 9 690 €</td><td>9 690 + 2 400 = 12 090 €</td></tr>
<tr><td>Temps de retour favorable</td><td>46 400 / 9 690 = <strong>4,8 ans</strong></td><td>50 700 / 12 090 = <strong>4,2 ans</strong></td></tr>
<tr><td>Gain prudent avec pertes de production évitées</td><td>6 630 + 7 200 = 13 830 €</td><td>9 030 + 7 200 = 16 230 €</td></tr>
<tr><td>Temps de retour correspondant</td><td>46 400 / 13 830 = <strong>3,4 ans</strong></td><td>50 700 / 16 230 = <strong>3,1 ans</strong></td></tr>
<tr><td>Gain favorable avec pertes de production évitées</td><td>9 690 + 7 200 = 16 890 €</td><td>12 090 + 7 200 = 19 290 €</td></tr>
<tr><td>Temps de retour correspondant</td><td>46 400 / 16 890 = <strong>2,7 ans</strong></td><td>50 700 / 19 290 = <strong>2,6 ans</strong></td></tr>
</table>
<p>Deux enseignements à exploiter dans la proposition :</p>
<ul>
<li>La <strong>variante B se rembourse plus vite</strong> que la variante A dans tous les scénarios, alors qu'elle coûte plus cher. L'option de récupération de chaleur, prise isolément, se rembourse en 4 300 / 2 400 = <strong>1,8 an</strong> (environ 21 mois).</li>
<li>Le temps de retour dépend fortement de ce qu'on met dans le calcul. Un commercial honnête présente le <strong>scénario prudent</strong> comme référence et les autres comme potentiel. Gonfler les gains pour afficher « retour en 2 ans » est le meilleur moyen de perdre sa crédibilité auprès de Claire NGUYEN, qui vérifiera.</li>
</ul>

<h3>Le coût global sur 5 ans : statu quo contre nouvelles solutions</h3>
<p>Hypothèses : scénario d'énergie prudent (économie de 21 000 kWh/an, soit 129 000 kWh consommés au lieu de 150 000), contrat Sérénité reconduit au même prix en années 4 et 5, pertes de production supprimées par la nouvelle installation et l'astreinte 4 h, calcul non actualisé.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Poste sur 5 ans (€ HT)</th><th>Statu quo</th><th>Variante A</th><th>Variante B</th></tr>
<tr><td>Investissement</td><td>9 000 (révision majeure)</td><td>46 400</td><td>50 700</td></tr>
<tr><td>Électricité</td><td>150 000 × 0,18 × 5 = 135 000</td><td>129 000 × 0,18 × 5 = 116 100</td><td>116 100</td></tr>
<tr><td>Maintenance</td><td>5 800 × 5 = 29 000</td><td>2 950 × 5 = 14 750</td><td>14 750</td></tr>
<tr><td>Pertes de production</td><td>7 200 × 5 = 36 000</td><td>0</td><td>0</td></tr>
<tr><td>Gaz évité</td><td>0</td><td>0</td><td>– 2 400 × 5 = – 12 000</td></tr>
<tr><td><strong>Coût global 5 ans</strong></td><td><strong>209 000</strong></td><td><strong>177 250</strong></td><td><strong>169 550</strong></td></tr>
<tr><td><strong>Économie par rapport au statu quo</strong></td><td>–</td><td><strong>31 750</strong></td><td><strong>39 450</strong></td></tr>
</table>
<p>Vérifications : 9 000 + 135 000 + 29 000 + 36 000 = 209 000 ; 46 400 + 116 100 + 14 750 = 177 250 ; 50 700 + 116 100 + 14 750 – 12 000 = 169 550. L'écart entre A et B (7 700 €) correspond bien à 12 000 € de gaz évité moins 4 300 € d'option.</p>

<h3>Le test de robustesse</h3>
<p>Que se passe-t-il si l'on retire du calcul les pertes de production, que l'acheteur pourrait contester ? Le statu quo coûte alors 209 000 – 36 000 = 173 000 €, et la variante B reste moins chère (169 550 €, soit 3 450 € d'avantage) <strong>tout en remplaçant des machines de 2008 par du matériel neuf garanti</strong>. L'argument tient même dans l'hypothèse la plus défavorable : c'est cela qu'on appelle une argumentation robuste.</p>

<h3>Traduire les chiffres en bénéfices client (méthode CAB)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Caractéristique</th><th>Avantage</th><th>Bénéfice pour l'interlocuteur</th><th>Preuve</th></tr>
<tr><td>Variation de vitesse</td><td>Le moteur ne tourne qu'au régime nécessaire</td><td>Olivier BRUNEAU : 3 780 à 6 840 € d'électricité en moins chaque année</td><td>Campagne de mesure sur une semaine, courbe de débit jointe</td></tr>
<tr><td>Réseau aluminium à raccords rapides</td><td>Étanchéité durable, pas de corrosion</td><td>Claire NGUYEN : fin des fuites et de l'eau dans les outillages</td><td>Rapport de détection de fuites et référence chez Menuiseries Picardes (client fictif)</td></tr>
<tr><td>Contrat Sérénité avec astreinte 4 h</td><td>Intervention garantie, pièces d'usure incluses</td><td>Claire NGUYEN : plus de panne d'été non traitée ; Thierry LAMBERT : budget de maintenance fixe</td><td>Taux de respect de l'astreinte mesuré sur l'année écoulée</td></tr>
<tr><td>Récupération de chaleur</td><td>La chaleur du compresseur chauffe l'atelier</td><td>Olivier BRUNEAU : 2 400 € de gaz en moins par an, option remboursée en 21 mois</td><td>Calcul détaillé en annexe</td></tr>
</table>

<h3>Exemple de dialogue : défendre le coût global face à l'acheteur</h3>
<blockquote>
<strong>Thierry LAMBERT</strong> : AirTech me propose un compresseur à 19 000 €. Vous êtes à 24 500 €. Je ne vois pas pourquoi je paierais 5 500 € de plus.<br />
<strong>Lucas MOREL</strong> : Je comprends que l'écart vous interpelle. Puis-je vous demander s'il s'agit d'une machine à vitesse fixe ou variable ?<br />
<strong>Thierry LAMBERT</strong> : Vitesse fixe, je crois.<br />
<strong>Lucas MOREL</strong> : Si je reformule, vous comparez deux prix d'achat. Ce que nous avons mesuré chez vous, c'est que votre demande d'air varie fortement entre les équipes. Avec une machine à vitesse fixe, vous continuez à payer l'électricité des marches à vide. Notre scénario prudent, c'est 3 780 € d'électricité économisés par an : l'écart de 5 500 € est absorbé en moins de 18 mois, puis c'est du gain net. Souhaitez-vous que nous regardions ensemble le tableau sur 5 ans ?<br />
<strong>Thierry LAMBERT</strong> : Envoyez-le-moi, avec vos hypothèses.
</blockquote>
<p>Vérification : 5 500 / 3 780 = 1,46 an, soit environ 17,5 mois. Lucas MOREL a appliqué la méthode de traitement d'objection (accueillir, questionner, reformuler, répondre, vérifier) en restant sur des chiffres prudents.</p>

<blockquote><strong>À retenir</strong> : un temps de retour se calcule en divisant l'investissement par le gain annuel. Présentez un scénario prudent de référence, citez vos sources et vos hypothèses, et montrez que la conclusion reste vraie dans le cas défavorable.</blockquote>

<blockquote><strong>Conseil pour l'épreuve</strong> : le jury attend un raisonnement en coût global, pas seulement un prix. Un tableau « statu quo / solution » sur 3 ou 5 ans, avec les hypothèses écrites, suffit à faire la différence.</blockquote>
`,
    },
    {
      title: "3.4 – Structurer la proposition technique et commerciale (PTC)",
      content: `
<h3>Le rôle de la PTC</h3>
<p>La proposition technique et commerciale est le document qui <strong>vend à votre place</strong> quand vous n'êtes pas dans la pièce. Chez PLO, elle circulera entre Thierry LAMBERT, Claire NGUYEN et Olivier BRUNEAU, peut-être en comité de direction. Elle doit donc être compréhensible sans explication orale, et chaque lecteur doit y trouver rapidement ce qui le concerne.</p>
<p>Elle a aussi une portée <strong>juridique</strong> : si elle est précise et ferme, elle constitue une offre au sens du Code civil (section 3.5) ; son acceptation formera le contrat.</p>

<h3>La structure type en dix rubriques</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Rubrique</th><th>Contenu attendu</th><th>Principal lecteur chez PLO</th></tr>
<tr><td>1</td><td>Synthèse pour le décideur</td><td>Une page : enjeu, solution recommandée, prix, gain annuel, temps de retour, prochaine étape</td><td>Olivier BRUNEAU</td></tr>
<tr><td>2</td><td>Contexte</td><td>L'entreprise cliente, la situation actuelle, ce qui a été observé (audit, mesures)</td><td>Tous</td></tr>
<tr><td>3</td><td>Besoins et objectifs</td><td>Les besoins reformulés et validés, classés par priorité, avec les critères de réussite</td><td>Tous</td></tr>
<tr><td>4</td><td>Solution proposée</td><td>Description technique, schéma de principe, variantes et options, périmètre et exclusions</td><td>Claire NGUYEN</td></tr>
<tr><td>5</td><td>Bénéfices</td><td>Gains chiffrés (énergie, maintenance, fiabilité), coût global, temps de retour</td><td>Olivier BRUNEAU, Thierry LAMBERT</td></tr>
<tr><td>6</td><td>Planning</td><td>Étapes, durées, date d'arrêt de production nécessaire, jalons de réception</td><td>Claire NGUYEN</td></tr>
<tr><td>7</td><td>Prix</td><td>Tableau détaillé HT par poste et par variante, TVA, TTC, échéancier</td><td>Thierry LAMBERT</td></tr>
<tr><td>8</td><td>Conditions</td><td>Conditions de paiement, de livraison, révision des prix, réserve de propriété, pénalités, renvoi aux CGV</td><td>Thierry LAMBERT</td></tr>
<tr><td>9</td><td>Garanties et engagements de service</td><td>Garantie contractuelle, astreinte, disponibilité des pièces, formation</td><td>Claire NGUYEN</td></tr>
<tr><td>10</td><td>Références et validité</td><td>Références comparables, présentation d'Hydralis, interlocuteurs, durée de validité de l'offre, bon pour accord</td><td>Tous</td></tr>
</table>

<h3>Rubrique par rubrique : les bonnes pratiques</h3>
<h4>1. La synthèse pour le décideur</h4>
<p>Elle se rédige <strong>en dernier</strong> et se place <strong>en premier</strong>. Un directeur général lit rarement plus d'une page. Exemple pour PLO :</p>
<blockquote>« Vos deux compresseurs de 2008 provoquent des arrêts de production l'été et consomment environ 150 000 kWh par an. Nous recommandons la solution Performance : un compresseur à vitesse variable de 37 kW, un sécheur, un réseau aluminium et la récupération de chaleur, pour 50 700 € HT. Dans notre scénario prudent, elle vous fera économiser 9 030 € par an hors pertes de production, soit un retour sur investissement en 5,6 ans, et 39 450 € sur 5 ans par rapport au maintien de l'existant. Installation possible lors de votre arrêt de la semaine 32. Prochaine étape : visite technique de validation avec Claire NGUYEN. »</blockquote>

<h4>2 et 3. Contexte et besoins</h4>
<p>Reprenez les mots du client. Une proposition qui commence par trois pages sur l'histoire d'Hydralis parle du vendeur, pas de l'acheteur. Les besoins sont numérotés pour être repris dans la solution (« Besoin n° 2 : supprimer l'eau dans le réseau → sécheur frigorifique »).</p>

<h4>4. La solution</h4>
<ul>
<li>Un schéma de principe simple (compresseur, sécheur, réservoir, réseau en boucle) vaut mieux que deux pages de fiches techniques ; les fiches vont en annexe.</li>
<li>Le <strong>périmètre</strong> est écrit noir sur blanc : « inclus » (dépose et évacuation des deux anciens compresseurs, raccordement électrique depuis le tableau existant) et « exclus » (génie civil, modification du tableau général basse tension, traitement des condensats existants).</li>
<li>Les variantes sont présentées côte à côte, avec la recommandation clairement indiquée et justifiée.</li>
</ul>

<h4>5. Les bénéfices</h4>
<p>Reprenez le tableau de coût global (section 3.3) en indiquant les <strong>hypothèses</strong> et leur source. Mentionnez que le prix de l'électricité de 0,18 € HT/kWh est une hypothèse et proposez de recalculer avec le tarif réel de PLO.</p>

<h4>6. Le planning</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Délai indicatif</th></tr>
<tr><td>Signature du bon pour accord et versement de l'acompte</td><td>Semaine S</td></tr>
<tr><td>Visite technique de validation et plan d'implantation</td><td>S + 1</td></tr>
<tr><td>Commande et livraison du matériel</td><td>S + 6 à S + 8</td></tr>
<tr><td>Pose du réseau aluminium (sans arrêt de production, par tronçons)</td><td>S + 8 à S + 9</td></tr>
<tr><td>Raccordement et mise en service (arrêt programmé de 2 jours)</td><td>Arrêt de la semaine 32</td></tr>
<tr><td>Procès-verbal de mise en service et formation des techniciens PLO</td><td>Jour de la mise en service</td></tr>
<tr><td>Première visite préventive du contrat Sérénité</td><td>6 mois après la mise en service</td></tr>
</table>

<h4>7. Le prix</h4>
<p>Le tableau de prix reprend chaque poste HT, le total par variante, la TVA, le TTC et l'échéancier. Ne présentez jamais un prix « global et forfaitaire » sans décomposition à un acheteur industriel : il le décomposera lui-même, à sa façon, pour vous comparer à AirTech Distribution.</p>

<h4>8 et 9. Conditions et garanties</h4>
<p>Voir les sections 3.5 et 3.6 pour le contenu juridique. Les garanties commerciales (par exemple 24 mois pièces et main-d'œuvre sur le compresseur, étendus à 5 ans sur le bloc vis si le contrat Sérénité est souscrit) sont un argument de vente fort : elles réduisent le risque perçu.</p>

<h4>10. Références et validité</h4>
<p>Trois références comparables suffisent, avec l'accord des clients cités : par exemple Laboratoires Vexin Pharma (air sec pour le conditionnement) et Boulangerie industrielle de Mareuil (récupération de chaleur pour l'eau chaude), entreprises fictives du fil rouge. La durée de validité de l'offre (par exemple 60 jours) et un bloc « bon pour accord » (date, nom, qualité, signature, cachet, variante retenue) terminent le document.</p>

<blockquote><strong>À retenir</strong> : contexte, besoins, solution, bénéfices, planning, prix, conditions, garanties, références, validité. La synthèse d'une page se rédige en dernier et se lit en premier. Chaque besoin numéroté doit trouver sa réponse dans la solution.</blockquote>

<blockquote><strong>Conseil pour l'épreuve</strong> : votre proposition écrite est évaluée sur sa structure autant que sur son contenu. Un sommaire numéroté, une synthèse en tête et un tableau de prix vérifié montrent immédiatement votre professionnalisme.</blockquote>
`,
    },
    {
      title: "3.5 – Le cadre juridique de l'offre : formation du contrat, CGV, conditions particulières et clauses",
      content: `
<h3>L'offre et l'acceptation (Code civil, articles 1113 à 1122)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Article</th><th>Règle</th><th>Conséquence pratique pour Lucas MOREL</th></tr>
<tr><td>1113</td><td>Le contrat est formé par la rencontre d'une offre et d'une acceptation par lesquelles les parties manifestent leur volonté de s'engager.</td><td>Le bon pour accord signé par PLO sur une offre ferme forme le contrat.</td></tr>
<tr><td>1114</td><td>L'offre comprend les éléments essentiels du contrat envisagé et exprime la volonté de son auteur d'être lié en cas d'acceptation ; à défaut, il y a seulement invitation à entrer en négociation.</td><td>Une plaquette « à partir de 20 000 € » n'est pas une offre ; une PTC précise et chiffrée en est une.</td></tr>
<tr><td>1115</td><td>L'offre peut être librement rétractée tant qu'elle n'est pas parvenue à son destinataire.</td><td>Une erreur détectée avant l'envoi se corrige sans conséquence.</td></tr>
<tr><td>1116</td><td>L'offre ne peut être rétractée avant l'expiration du délai fixé par son auteur ou, à défaut, à l'issue d'un délai raisonnable ; une rétractation fautive engage la responsabilité extracontractuelle de son auteur, sans former le contrat.</td><td>Si l'offre est valable 60 jours, Hydralis ne peut pas la retirer au vingtième jour parce qu'un fournisseur a augmenté ses tarifs.</td></tr>
<tr><td>1117</td><td>L'offre est caduque à l'expiration du délai fixé par son auteur ou, à défaut, à l'issue d'un délai raisonnable.</td><td>Passé 60 jours, une acceptation de PLO ne lie plus Hydralis : on réémet une offre actualisée.</td></tr>
<tr><td>1118</td><td>L'acceptation est la manifestation de volonté de son auteur d'être lié dans les termes de l'offre ; une acceptation non conforme à l'offre est dépourvue d'effet, sauf à constituer une offre nouvelle.</td><td>Si PLO signe en rayant la clause de révision de prix, ce n'est pas une acceptation : c'est une contre-proposition qu'Hydralis est libre d'accepter ou non.</td></tr>
<tr><td>1120</td><td>Le silence ne vaut pas acceptation, sauf exceptions (usages, relations d'affaires, circonstances particulières).</td><td>« Sans réponse de votre part sous 8 jours, nous considérons la commande comme acceptée » ne vaut rien en principe.</td></tr>
<tr><td>1121</td><td>Le contrat est conclu dès que l'acceptation parvient à l'offrant.</td><td>Conservez la preuve de réception du bon pour accord (courriel, plateforme de signature).</td></tr>
</table>

<h3>La durée de validité de l'offre</h3>
<p>Fixer un délai protège les deux parties : PLO sait jusqu'à quand le prix est garanti, Hydralis limite son exposition aux hausses de ses fournisseurs. Le délai doit être cohérent avec le cycle de décision du client (un comité d'investissement trimestriel impose 60 à 90 jours) et avec la volatilité des prix d'achat. Mention type : « Offre valable 60 jours à compter de sa date d'émission. Passé ce délai, les prix et délais sont susceptibles d'être révisés. »</p>

<h3>Les négociations précontractuelles</h3>
<p>Les négociations sont libres (article 1112 du Code civil) mais doivent satisfaire aux exigences de la <strong>bonne foi</strong> (articles 1104 et 1112). Celle des parties qui connaît une information dont l'importance est déterminante pour le consentement de l'autre doit l'en informer (article 1112-1, devoir d'information) : si Hydralis sait que le local de PLO est trop petit pour le sécheur, elle doit le dire, même si cela retarde la vente.</p>

<h3>Les conditions générales de vente (Code de commerce, article L441-1)</h3>
<ul>
<li>Les CGV sont communiquées à tout acheteur professionnel qui en fait la demande.</li>
<li>Elles comprennent notamment les conditions de vente, le barème des prix unitaires, les réductions de prix et les conditions de règlement.</li>
<li>Elles constituent le <strong>socle unique de la négociation commerciale</strong> : la négociation part des CGV, puis les parties conviennent de conditions particulières.</li>
<li>Elles peuvent être différenciées selon les catégories d'acheteurs (par exemple distributeurs et utilisateurs finaux).</li>
</ul>

<h3>L'opposabilité des conditions générales (Code civil, article 1119)</h3>
<ul>
<li>Les conditions générales invoquées par une partie n'ont effet à l'égard de l'autre que si elles ont été <strong>portées à sa connaissance</strong> et si elle les a <strong>acceptées</strong>. D'où la mention, au-dessus de la signature du bon pour accord : « Le client reconnaît avoir reçu et accepté les conditions générales de vente jointes ». Des CGV imprimées au dos d'une facture, reçues après la commande, sont en principe inopposables.</li>
<li>En cas de <strong>discordance entre les conditions générales</strong> de l'une et l'autre partie (les CGV d'Hydralis contre les conditions générales d'achat de PLO), les clauses incompatibles sont <strong>sans effet</strong> : aucune ne s'applique, c'est le droit commun qui s'applique sur ce point.</li>
<li>En cas de discordance entre conditions générales et conditions particulières, les <strong>particulières l'emportent</strong>.</li>
</ul>
<p>Exemple : les CGV d'Hydralis prévoient une réserve de propriété ; les conditions générales d'achat de PLO stipulent un transfert de propriété à la livraison. Les deux clauses sont incompatibles et neutralisées. Pour sécuriser la réserve de propriété, Lucas MOREL la fait figurer dans les <strong>conditions particulières</strong> de la proposition signée.</p>

<h3>Les clauses essentielles des conditions particulières</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Clause</th><th>Objet</th><th>Rédaction type pour l'offre PLO</th></tr>
<tr><td>Prix</td><td>Montant HT, TVA, TTC, ce qui est compris</td><td>« Prix fermes et définitifs pendant la durée de validité de l'offre, exprimés en euros HT, transport, installation et mise en service compris. »</td></tr>
<tr><td>Révision de prix</td><td>Adapter un prix sur un contrat de durée</td><td>« Le prix du contrat Sérénité est révisé à chaque date anniversaire selon l'évolution d'un indice officiel publié par l'INSEE, désigné aux conditions particulières. »</td></tr>
<tr><td>Livraison et délais</td><td>Date, lieu, conditions d'accès</td><td>« Livraison sur le site de Creil, déchargement par Hydralis ; délai indicatif de 6 à 8 semaines à compter de la réception de l'acompte. »</td></tr>
<tr><td>Transfert des risques et réserve de propriété</td><td>Qui supporte la perte, qui est propriétaire</td><td>« Les risques sont transférés à la livraison. Hydralis conserve la propriété des matériels jusqu'au paiement intégral du prix. »</td></tr>
<tr><td>Garanties</td><td>Garantie contractuelle et garanties légales</td><td>« Garantie de 24 mois pièces et main-d'œuvre à compter du procès-verbal de mise en service, sans préjudice de la garantie légale des vices cachés. »</td></tr>
<tr><td>Pénalités de retard de livraison</td><td>Indemniser le client en cas de retard du vendeur</td><td>Souvent exigées par l'acheteur : « 0,5 % du prix HT par semaine de retard, plafonnées à 5 % ».</td></tr>
<tr><td>Conditions de paiement</td><td>Échéancier, délais, pénalités de retard de paiement</td><td>Voir section 3.6.</td></tr>
<tr><td>Responsabilité</td><td>Limiter l'exposition du vendeur</td><td>Plafond de responsabilité, exclusion des dommages indirects, dans les limites admises par la loi.</td></tr>
</table>

<h3>Les repères juridiques associés</h3>
<ul>
<li><strong>Réserve de propriété</strong> : le Code civil (article 2367) permet de retenir la propriété d'un bien en garantie jusqu'au paiement complet. La clause doit être convenue par écrit, au plus tard à la livraison.</li>
<li><strong>Pénalités contractuelles</strong> : une clause qui fixe à l'avance une somme due en cas d'inexécution est une <strong>clause pénale</strong> ; le juge peut la modérer ou l'augmenter si elle est manifestement excessive ou dérisoire (article 1231-5 du Code civil).</li>
<li><strong>Vices cachés</strong> : le vendeur est tenu de la garantie des défauts cachés qui rendent la chose impropre à l'usage auquel on la destine (article 1641 du Code civil). La garantie contractuelle s'ajoute à cette garantie légale, elle ne la remplace pas.</li>
<li><strong>Imprévision</strong> : si un changement de circonstances imprévisible lors de la conclusion rend l'exécution excessivement onéreuse pour une partie qui n'avait pas accepté d'en assumer le risque, celle-ci peut demander une renégociation (article 1195 du Code civil). Les contrats de durée prévoient souvent une clause de révision pour éviter d'en arriver là.</li>
<li><strong>Clauses abusives entre professionnels</strong> : le fait de soumettre son partenaire à des obligations créant un <strong>déséquilibre significatif</strong> dans les droits et obligations des parties engage la responsabilité de son auteur (article L442-1 du Code de commerce) ; dans un contrat d'adhésion, une telle clause non négociable est réputée non écrite (article 1171 du Code civil).</li>
<li><strong>Prescription</strong> : les actions personnelles ou mobilières se prescrivent en principe par 5 ans (article 2224 du Code civil) ; conservez les propositions, bons pour accord et procès-verbaux au moins pendant cette durée.</li>
<li><strong>Signature électronique</strong> : l'écrit électronique a la même force probante que l'écrit papier si l'auteur est identifié et l'intégrité garantie (articles 1366 et 1367 du Code civil) ; le règlement eIDAS (UE) n° 910/2014 distingue signature simple, avancée et qualifiée. Pour un bon pour accord de 50 000 €, une signature avancée via une plateforme reconnue est un bon niveau de sécurité.</li>
</ul>

<blockquote><strong>À retenir</strong> : une offre précise et ferme engage pendant son délai de validité ; une acceptation avec réserves est une contre-offre ; les conditions générales ne s'imposent que si elles ont été connues et acceptées, et les clauses incompatibles des deux parties s'annulent. Ce qui compte doit figurer dans les conditions particulières signées.</blockquote>

`,
    },
    {
      title: "3.6 – Conditions de paiement, mentions de la facture et facture électronique",
      content: `
<h3>Les délais de paiement entre professionnels (Code de commerce, article L441-10)</h3>
<ul>
<li>À défaut de convention, le délai est de <strong>30 jours</strong> après la réception des marchandises ou l'exécution de la prestation.</li>
<li>Le délai convenu ne peut dépasser <strong>60 jours</strong> à compter de la date d'émission de la facture ou, par dérogation, <strong>45 jours fin de mois</strong> si ce délai est expressément stipulé et ne constitue pas un abus manifeste.</li>
<li>Les <strong>pénalités de retard</strong> sont exigibles sans rappel ; à défaut de stipulation, leur taux est celui de la BCE majoré de 10 points, et il ne peut jamais être inférieur à trois fois le taux d'intérêt légal.</li>
<li>Tout retard entraîne en outre une <strong>indemnité forfaitaire pour frais de recouvrement</strong>, fixée à <strong>40 €</strong> (article D441-5).</li>
<li>Le non-respect des délais est sanctionné par une amende administrative pouvant atteindre <strong>2 millions d'euros</strong> pour une personne morale (article L441-16).</li>
</ul>
<p>Rédaction type pour PLO : « Paiement par virement à 30 jours à compter de la date d'émission de chaque facture. Aucun escompte pour paiement anticipé. Tout retard entraîne de plein droit des pénalités au taux de la BCE majoré de 10 points ainsi qu'une indemnité forfaitaire de 40 € pour frais de recouvrement. »</p>
<p>Exemple : la facture de livraison (35 043,84 € TTC) est réglée avec 20 jours de retard. Au taux de 12 % l'an (hypothèse : taux BCE de 2 % + 10 points), les pénalités valent 35 043,84 × 12 % × 20 / 365 = 230,43 €, plus 40 € d'indemnité forfaitaire.</p>

<h3>Les mentions obligatoires de la facture</h3>
<p>L'article L441-9 du Code de commerce impose notamment : le nom des parties et leur adresse, l'adresse de facturation si elle est différente, la date de la vente ou de la prestation, la quantité et la dénomination précise des produits et services, le prix unitaire hors TVA, les réductions de prix acquises à la date de la vente, le numéro du bon de commande s'il a été établi par l'acheteur, la date à laquelle le règlement doit intervenir, les conditions d'escompte, le taux des pénalités de retard et le montant de l'indemnité forfaitaire de 40 €. S'y ajoutent les mentions fiscales : numéro unique et chronologique de facture, numéros d'identification (SIREN, TVA intracommunautaire), taux et montant de TVA, total HT et TTC. La réforme de la facturation électronique ajoute de nouvelles mentions : SIREN du client, adresse de livraison si elle diffère, nature de l'opération (livraison de biens, prestation de services ou les deux) et, le cas échéant, l'option pour le paiement de la TVA d'après les débits.</p>
<p>Le commercial n'émet pas la facture, mais <strong>ce qu'il écrit dans la proposition se retrouve sur la facture</strong> : numéro de commande du client, remise accordée, échéancier. Une remise promise oralement et absente du bon pour accord crée un litige à la facturation.</p>

<h3>La facture électronique</h3>
<ul>
<li>Depuis le <strong>1er septembre 2026</strong>, toutes les entreprises assujetties à la TVA doivent pouvoir <strong>recevoir</strong> des factures électroniques entre professionnels établis en France ; l'<strong>émission</strong> est obligatoire à cette date pour les grandes entreprises et les ETI.</li>
<li>L'émission devient obligatoire pour les <strong>PME et microentreprises au 1er septembre 2027</strong>. Hydralis (64 salariés, 14,2 M€) et PLO (110 salariés) sont des PME : PLO reçoit déjà des factures électroniques, Hydralis devra les émettre au plus tard en septembre 2027.</li>
<li>Les factures transitent par des <strong>plateformes agréées</strong> par l'administration fiscale ; un PDF envoyé par courriel n'est pas une facture électronique au sens de la réforme.</li>
<li>Conséquence commerciale : demandez dès la commande les données de facturation exactes du client (SIREN, adresse de facturation, référence de commande à rappeler), sinon la facture sera rejetée et le paiement retardé.</li>
</ul>

<blockquote><strong>À retenir</strong> : 60 jours date d'émission ou 45 jours fin de mois au maximum, 30 jours à défaut d'accord ; pénalités BCE + 10 points ; 40 € d'indemnité forfaitaire. La proposition doit contenir tout ce qui permettra une facture juste du premier coup.</blockquote>
`,
    },
    {
      title: "3.7 – Quiz de fin de chapitre",
      content: `
<p><strong>1.</strong> Un produit acheté 17 500 € HT est vendu 24 500 € HT. Son taux de marque est de :<br />A. 40 %<br />B. 28,57 %<br />C. 30 %<br />D. 71,43 %</p>
<p><strong>2.</strong> Pour obtenir un taux de marque de 30 % sur un coût de 1 050 € HT, le prix de vente HT est :<br />A. 1 365 €<br />B. 1 350 €<br />C. 1 500 €<br />D. 1 470 €</p>
<p><strong>3.</strong> Deux remises successives de 4 % puis 2 % équivalent à une remise unique de :<br />A. 6 %<br />B. 5,92 %<br />C. 6,08 %<br />D. 8 %</p>
<p><strong>4.</strong> Une réduction accordée en fin d'année sur le chiffre d'affaires réalisé est :<br />A. un rabais<br />B. un escompte<br />C. une ristourne<br />D. une remise</p>
<p><strong>5.</strong> Un investissement de 50 700 € procure un gain de 9 030 € par an. Le temps de retour est d'environ :<br />A. 4,2 ans<br />B. 5,6 ans<br />C. 7,0 ans<br />D. 17,8 ans</p>
<p><strong>6.</strong> Le prix plancher d'une affaire dont le coût est de 35 495 € HT, avec un taux de marque minimal de 22 %, est :<br />A. 43 303,90 €<br />B. 45 506,41 €<br />C. 46 400 €<br />D. 44 368,75 €</p>
<p><strong>7.</strong> Selon le Code civil, une acceptation qui modifie une clause de l'offre :<br />A. forme le contrat aux conditions de l'acheteur<br />B. forme le contrat aux conditions du vendeur<br />C. est sans effet, sauf à constituer une offre nouvelle<br />D. oblige le vendeur à renégocier</p>
<p><strong>8.</strong> Les CGV d'Hydralis et les conditions générales d'achat de PLO contiennent des clauses incompatibles sur le transfert de propriété. Ces clauses :<br />A. sont sans effet<br />B. sont tranchées en faveur du vendeur<br />C. sont tranchées en faveur de l'acheteur<br />D. s'appliquent selon le document envoyé en dernier</p>
<p><strong>9.</strong> À défaut de convention, le délai de paiement entre professionnels est de :<br />A. 45 jours fin de mois<br />B. 60 jours date de facture<br />C. 30 jours après réception de la marchandise ou exécution de la prestation<br />D. 15 jours</p>
<p><strong>10.</strong> Le montant de l'indemnité forfaitaire pour frais de recouvrement est de :<br />A. 15 €<br />B. 40 €<br />C. 100 €<br />D. 3 fois le taux d'intérêt légal</p>
<p><strong>11.</strong> La synthèse pour le décideur d'une PTC :<br />A. se rédige en premier et se place à la fin<br />B. se rédige en dernier et se place en premier<br />C. reprend l'historique de l'entreprise vendeuse<br />D. est réservée aux appels d'offres publics</p>
<p><strong>12.</strong> Une PME doit émettre ses factures sous forme électronique à partir du :<br />A. 1er janvier 2026<br />B. 1er septembre 2026<br />C. 1er septembre 2027<br />D. 1er janvier 2030</p>

<h4>Corrigé</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Marge 7 000 € ; 7 000 / 24 500 = 28,57 %. 40 % est le taux de marge (7 000 / 17 500).</td></tr>
<tr><td>2</td><td>C</td><td>1 050 / (1 – 0,30) = 1 500 €. 1 365 € correspond à l'erreur « coût × 1,30 ».</td></tr>
<tr><td>3</td><td>B</td><td>1 – 0,96 × 0,98 = 0,0592, soit 5,92 % : les remises en cascade ne s'additionnent pas.</td></tr>
<tr><td>4</td><td>C</td><td>La ristourne porte sur une période et se verse a posteriori, généralement par avoir.</td></tr>
<tr><td>5</td><td>B</td><td>50 700 / 9 030 = 5,6 ans. 17,8 % est le retour annuel (9 030 / 50 700), pas une durée.</td></tr>
<tr><td>6</td><td>B</td><td>35 495 / 0,78 = 45 506,41 €. A correspond à l'erreur « coût × 1,22 ».</td></tr>
<tr><td>7</td><td>C</td><td>Article 1118 du Code civil : l'acceptation non conforme vaut contre-proposition.</td></tr>
<tr><td>8</td><td>A</td><td>Article 1119 du Code civil : en cas de discordance entre conditions générales, les clauses incompatibles sont sans effet. Seules des conditions particulières signées sécurisent le point.</td></tr>
<tr><td>9</td><td>C</td><td>Article L441-10 du Code de commerce ; 60 jours date d'émission ou 45 jours fin de mois sont des plafonds conventionnels.</td></tr>
<tr><td>10</td><td>B</td><td>Article D441-5 du Code de commerce : 40 €. Le triple du taux légal est le plancher des pénalités de retard.</td></tr>
<tr><td>11</td><td>B</td><td>Elle résume l'ensemble du document : on ne peut l'écrire qu'à la fin, mais le décideur la lit d'abord.</td></tr>
<tr><td>12</td><td>C</td><td>Réception obligatoire pour toutes les entreprises au 1er septembre 2026, émission pour les PME et microentreprises au 1er septembre 2027.</td></tr>
</table>
`,
    },
    {
      title: "3.8 – Cas pratique corrigé : chiffrer et formaliser l'offre Hydralis pour PLO",
      content: `
<h3>Contexte</h3>
<p>Lucas MOREL (Hydralis Équipements) doit envoyer sa proposition à Plastiques de l'Oise (entreprises et personnes fictives). Sandrine VIDAL l'autorise à afficher une <strong>remise de 3 % sur l'investissement</strong> des deux variantes, pour tenir compte de l'offre d'AirTech Distribution ; le contrat Sérénité reste à 2 950 € HT/an sur 3 ans. Utilisez les coûts de revient de la section 3.1 (variante A : 32 700 € ; variante B : 35 495 € ; Sérénité : 2 065 €/an), le taux de marque minimal de 22 % et les hypothèses de coût global de la section 3.3 (scénario prudent).</p>

<h3>Consigne</h3>
<ol>
<li>Chiffrez les deux variantes : prix catalogue HT, remise, net HT, TVA à 20 % et TTC, ainsi que le contrat Sérénité.</li>
<li>Calculez pour chaque variante la marge brute, le taux de marge et le taux de marque après remise ; vérifiez le respect du prix plancher.</li>
<li>Calculez le temps de retour prudent et le coût global sur 5 ans de chaque variante, comparez-les au statu quo (209 000 €, dont 36 000 € de pertes de production) et concluez.</li>
<li>Rédigez le sommaire de la proposition technique et commerciale.</li>
<li>Rédigez la page « Conditions » de la proposition.</li>
</ol>

<h3>Corrigé</h3>
<h4>Question 1 – Chiffrage</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>€ HT sauf mention</th><th>Variante A</th><th>Variante B</th></tr>
<tr><td>Prix catalogue HT</td><td>46 400,00</td><td>50 700,00</td></tr>
<tr><td>Remise 3 %</td><td>– 1 392,00</td><td>– 1 521,00</td></tr>
<tr><td>Net HT</td><td>45 008,00</td><td>49 179,00</td></tr>
<tr><td>TVA 20 %</td><td>9 001,60</td><td>9 835,80</td></tr>
<tr><td>TTC</td><td>54 009,60</td><td>59 014,80</td></tr>
<tr><td>Contrat Sérénité</td><td colspan="2">2 950 HT/an, TVA 590, soit 3 540 TTC/an ; 8 850 HT sur 3 ans</td></tr>
</table>

<h4>Question 2 – Marges et prix plancher</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Variante A</th><th>Variante B</th></tr>
<tr><td>Marge brute</td><td>45 008 – 32 700 = 12 308</td><td>49 179 – 35 495 = 13 684</td></tr>
<tr><td>Taux de marge</td><td>12 308 / 32 700 = 37,64 %</td><td>13 684 / 35 495 = 38,55 %</td></tr>
<tr><td>Taux de marque</td><td>12 308 / 45 008 = 27,35 %</td><td>13 684 / 49 179 = 27,82 %</td></tr>
<tr><td>Prix plancher (22 %)</td><td>41 923,08</td><td>45 506,41</td></tr>
<tr><td>Marge de négociation restante</td><td>45 008 – 41 923,08 = 3 084,92</td><td>49 179 – 45 506,41 = 3 672,59</td></tr>
</table>
<p>Les deux variantes restent au-dessus du plancher. Le contrat Sérénité ajoute 3 × 885 = 2 655 € de marge sur 3 ans : la variante B avec contrat rapporte 13 684 + 2 655 = 16 339 € à Hydralis.</p>

<h4>Question 3 – Retour sur investissement et coût global</h4>
<ul>
<li>Temps de retour prudent : A = 45 008 / 6 630 = <strong>6,8 ans</strong> ; B = 49 179 / 9 030 = <strong>5,4 ans</strong>.</li>
<li>Coût global 5 ans : A = 45 008 + 116 100 + 14 750 = <strong>175 858 €</strong> ; B = 49 179 + 116 100 + 14 750 – 12 000 = <strong>168 029 €</strong>.</li>
<li>Économie par rapport au statu quo (209 000 €) : A = 33 142 € ; B = <strong>40 971 €</strong>.</li>
<li>Sans les pertes de production (statu quo à 173 000 €) : A coûte 2 858 € de plus que le statu quo, B reste moins chère de 4 971 €.</li>
</ul>
<p>Conclusion : la variante B est la seule qui reste gagnante même si l'acheteur conteste les pertes de production. C'est elle que Lucas MOREL recommande, et c'est aussi la plus rentable pour Hydralis.</p>

<h4>Question 4 – Sommaire de la PTC</h4>
<ol>
<li>Synthèse : sécuriser votre air comprimé et réduire votre facture d'énergie</li>
<li>Votre contexte : une centrale de 2008 à bout de souffle</li>
<li>Vos besoins et objectifs (5 besoins validés le jour de l'audit)</li>
<li>La solution proposée : variantes Essentielle et Performance, périmètre et exclusions</li>
<li>Vos bénéfices : 40 971 € d'économies sur 5 ans (scénario prudent)</li>
<li>Planning : installation pendant votre arrêt de la semaine 32</li>
<li>Prix et échéancier</li>
<li>Conditions commerciales et juridiques</li>
<li>Garanties et contrat Sérénité</li>
<li>Nos références, vos interlocuteurs, validité de l'offre et bon pour accord</li>
<li>Annexes : fiches techniques, rapport de mesure, calcul détaillé, CGV, projet de contrat Sérénité</li>
</ol>

<h4>Question 5 – Page « Conditions »</h4>
<blockquote>
<strong>Prix</strong> : prix nets en euros hors taxes, remise de 3 % incluse, TVA au taux de 20 % en sus ; transport, installation, mise en service, dépose et évacuation des anciens compresseurs compris.<br />
<strong>Validité</strong> : offre valable 60 jours à compter de sa date d'émission.<br />
<strong>Paiement</strong> : 30 % à la commande, 60 % à la livraison du matériel, 10 % au procès-verbal de mise en service ; virement à 30 jours date d'émission de facture ; pas d'escompte pour paiement anticipé.<br />
<strong>Retard de paiement</strong> : pénalités exigibles de plein droit au taux de la BCE majoré de 10 points et indemnité forfaitaire de 40 € pour frais de recouvrement (Code de commerce, articles L441-10 et D441-5).<br />
<strong>Livraison</strong> : sur le site de Creil, délai indicatif de 6 à 8 semaines après réception de l'acompte ; mise en service lors de l'arrêt programmé convenu.<br />
<strong>Réserve de propriété</strong> : Hydralis conserve la propriété des matériels jusqu'au paiement intégral du prix ; les risques sont transférés au client à la livraison.<br />
<strong>Garanties</strong> : 24 mois pièces et main-d'œuvre à compter de la mise en service, sans préjudice de la garantie légale des vices cachés.<br />
<strong>Contrat Sérénité</strong> : 2 950 € HT/an pendant 3 ans, révisable à chaque date anniversaire selon l'indice INSEE désigné au contrat.<br />
<strong>Documents contractuels</strong> : la présente proposition et ses conditions particulières, puis les CGV d'Hydralis jointes, que le client déclare avoir reçues et acceptées ; les conditions particulières prévalent.
</blockquote>

<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Points</th><th>Critères</th></tr>
<tr><td>1</td><td>4</td><td>Remise, net HT, TVA et TTC exacts pour les deux variantes ; contrat chiffré</td></tr>
<tr><td>2</td><td>4</td><td>Distinction taux de marge / taux de marque ; plancher calculé par division</td></tr>
<tr><td>3</td><td>5</td><td>Temps de retour, coût global, test sans pertes de production, conclusion argumentée</td></tr>
<tr><td>4</td><td>3</td><td>Les dix rubriques présentes, titres orientés client</td></tr>
<tr><td>5</td><td>4</td><td>Clauses complètes et conformes (validité, paiement, 40 €, réserve de propriété, primauté des conditions particulières)</td></tr>
</table>

<h3>Ce que le formateur évaluera</h3>
<ul>
<li>L'exactitude et la traçabilité des calculs (lignes de vérification).</li>
<li>La capacité à transformer des chiffres en recommandation argumentée.</li>
<li>L'honnêteté des hypothèses et la robustesse de la conclusion.</li>
<li>La conformité juridique de la page « Conditions » et la qualité rédactionnelle.</li>
</ul>
`,
    },
  ],
};
