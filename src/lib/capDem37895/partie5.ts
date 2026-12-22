import type { CourseChapter } from "../courseContent";

export const CAPDEM37895_PARTIE5: CourseChapter[] = [
  {
    title: "Chapitre 9 – Enseignements généraux appliqués au métier : français, histoire-géographie-EMC, mathématiques, physique-chimie et EPS",
    description: "Ce chapitre relie les enseignements généraux du CAP (blocs BC04, BC05 et BC06) aux situations réelles du déménageur. Le français sert à parler avec le client, à rédiger un compte rendu, une lettre de réserves ou un message à l'exploitation, et à raconter une expérience professionnelle à l'oral. L'histoire-géographie et l'EMC donnent des repères sur les territoires, les réseaux de transport, la région Auvergne-Rhône-Alpes, ainsi que sur les droits, les devoirs, l'égalité et la laïcité. Les mathématiques appliquées couvrent la proportionnalité, les pourcentages, les conversions, le cubage du mobilier, la charge utile, la vitesse moyenne et les coûts. La physique-chimie explique le poids, le centre de gravité, les leviers du diable, les frottements de l'arrimage et la distance de freinage. L'EPS prépare le corps à un métier physique. Le chapitre se termine par un quiz et par un cas pratique de calculs sur la mission fictive DURAND de MÉRIDIA DÉMÉNAGEMENTS.",
    sections: [
      {
        title: "9.1 – Français : communiquer à l'oral avec le client et les tiers",
        content: `
<h3>Pourquoi le français est un outil de travail</h3>
<p>Dans le CAP, le français et l'histoire-géographie-EMC forment l'épreuve EG1 (coefficient 3, bloc BC04). Mais pour l'apprenti(e) déménageur, le français n'est pas une matière « à part » : c'est l'outil qui permet d'accueillir un client inquiet, d'expliquer une contrainte, de noter une réserve, de prévenir l'exploitation d'un retard. Un déménagement réussi techniquement mais mal expliqué au client laisse souvent un mauvais souvenir. À l'inverse, un incident bien expliqué et bien écrit se règle plus facilement.</p>

<h3>Les quatre situations d'oral les plus fréquentes</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Objectif</th><th>Exemple de formulation</th></tr>
<tr><td>Arrivée chez le client</td><td>Se présenter, rassurer, cadrer la journée</td><td>« Bonjour madame DURAND, je suis Julien, chef d'équipe chez MÉRIDIA. Nous sommes trois aujourd'hui. Je vous propose de faire le tour des pièces ensemble avant de commencer. »</td></tr>
<tr><td>Vérification de l'inventaire</td><td>Confirmer ce qui part, ce qui reste, ce qui est fragile</td><td>« Le buffet du salon part bien avec nous ? Est-ce qu'il y a des objets de valeur que vous préférez transporter vous-même ? »</td></tr>
<tr><td>Annonce d'un problème</td><td>Informer sans dramatiser, proposer une solution</td><td>« Le canapé ne passe pas par l'escalier. Nous pouvons le démonter ou utiliser le monte-meubles. Je vous explique les deux options. »</td></tr>
<tr><td>Fin de mission</td><td>Faire constater, faire signer, remercier</td><td>« Nous avons tout installé selon votre plan. Je vous propose de vérifier les meubles avec moi avant de signer la lettre de voiture. »</td></tr>
</table>

<h3>Les règles d'une communication professionnelle</h3>
<ul>
<li><strong>Le registre de langue</strong> : on vouvoie le client, on évite le langage familier (« c'est mort », « pas de souci » répété), on ne jure pas, même dans l'effort.</li>
<li><strong>La reformulation</strong> : répéter avec ses mots ce que le client a demandé (« Si je comprends bien, le carton marqué "bureau" va dans la petite chambre ? ») évite les erreurs.</li>
<li><strong>La question ouverte puis fermée</strong> : « Comment souhaitez-vous organiser la cuisine ? » puis « Le réfrigérateur va donc contre le mur de gauche ? ».</li>
<li><strong>L'écoute active</strong> : laisser finir, hocher la tête, noter. Le client vit souvent un moment stressant (changement de vie, séparation, décès, mutation).</li>
</ul>

<h3>Parler aux tiers</h3>
<p>Le déménageur parle aussi au gardien d'immeuble, aux voisins, au syndic, aux agents de police municipale (stationnement), au personnel d'accueil d'une entreprise. La règle est la même : se présenter, expliquer brièvement l'intervention et sa durée, rester courtois même en cas de tension. Exemple avec un voisin gêné par le monte-meubles : « Bonjour monsieur, nous terminons le chargement vers 11 h. Si vous devez sortir votre véhicule, prévenez-moi, nous déplacerons l'échelle du monte-meubles. »</p>

<h3>Fiche méthode : gérer un client mécontent</h3>
<ol>
<li>Écouter sans interrompre et sans se justifier tout de suite.</li>
<li>Reformuler le problème : « Vous constatez une rayure sur le plateau de la table. »</li>
<li>Constater ensemble, sur place, de façon factuelle.</li>
<li>Expliquer la procédure : réserves écrites sur la lettre de voiture, déclaration auprès de l'entreprise.</li>
<li>Prévenir l'exploitation (Laura MOREL) et ne jamais promettre une indemnisation à la place de l'entreprise.</li>
</ol>
<p><strong>À retenir</strong> : à l'oral, on reste poli, précis et honnête. On ne cache pas un dommage et on ne promet pas ce que l'on ne peut pas décider.</p>
`,
      },
      {
        title: "9.2 – Français : écrire au travail (compte rendu, lettre de réserves, message à l'exploitation)",
        content: `
<h3>Les écrits du déménageur</h3>
<p>Le déménageur écrit plus qu'on ne le croit : annotations sur l'inventaire, réserves sur la lettre de voiture, compte rendu d'intervention, message à l'exploitation, fiche d'incident, étiquetage des cartons. Un écrit professionnel doit être <strong>lisible, daté, factuel, court et signé</strong>.</p>

<h3>1. Le compte rendu d'intervention</h3>
<p>Il raconte ce qui a été fait, dans l'ordre chronologique, au passé composé, avec des faits vérifiables.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Contenu attendu</th></tr>
<tr><td>En-tête</td><td>Date, numéro de dossier, client, adresses, équipe, véhicule</td></tr>
<tr><td>Déroulement</td><td>Heures d'arrivée et de départ, étapes réalisées (protection, démontage, chargement, transport, livraison, remontage)</td></tr>
<tr><td>Écarts</td><td>Ce qui diffère du prévu : volume supplémentaire, accès difficile, retard, objet refusé</td></tr>
<tr><td>Incidents</td><td>Dommage constaté, circonstances, mesures prises, personnes prévenues</td></tr>
<tr><td>Conclusion</td><td>Mission terminée ou non, documents signés, suites à donner</td></tr>
</table>
<p><strong>Exemple</strong> : « Le 14 mars, l'équipe (J. FAVRE, chef d'équipe, et deux déménageurs) est arrivée à 7 h 55 au domicile de la famille DURAND, Lyon 3e. Le chargement a été terminé à 12 h 10. Le volume réel est de 19 m³ pour 18 m³ prévus (un vélo et deux cartons supplémentaires). Aucun dommage n'a été constaté au chargement. Départ vers Annecy à 12 h 40. »</p>

<h3>2. La lettre (ou mention) de réserves</h3>
<p>Les réserves sont les observations écrites qui signalent un dommage, un manquant ou un problème au moment de la livraison. Elles sont portées sur la lettre de voiture ou le bulletin de livraison et, si besoin, confirmées par un courrier. Elles doivent être <strong>précises</strong> : une mention vague comme « sous réserve de déballage » n'a guère de valeur. Les délais et la procédure de confirmation dépendent des conditions générales du contrat et de la réglementation : le chef d'équipe renvoie le client vers les documents remis par l'entreprise.</p>
<p><strong>Mention précise</strong> : « Commode en chêne du salon : pied arrière gauche fendu, constaté à la livraison le 14/03 à 16 h 30 en présence du client. Photo prise. »</p>
<p><strong>Modèle de courrier de confirmation (rédigé par le client ou avec son accord)</strong> :</p>
<p>Objet : confirmation des réserves – dossier n° …<br>Madame, Monsieur,<br>Lors de la livraison du [date] à [adresse], nous avons constaté les dommages suivants : [liste précise]. Ces réserves ont été portées sur la lettre de voiture signée le jour même. Nous vous prions de bien vouloir enregistrer cette déclaration.<br>Veuillez agréer, Madame, Monsieur, l'expression de nos salutations distinguées.<br>[Nom, signature]</p>

<h3>3. Le message à l'exploitation</h3>
<p>Par SMS, application ou appel, le message à l'exploitante (Laura MOREL) suit la règle <strong>QQOQCP</strong> : qui, quoi, où, quand, comment, pourquoi, et ce qu'on propose.</p>
<p><strong>Mauvais message</strong> : « On a un souci, on sera en retard. »<br><strong>Bon message</strong> : « Dossier DURAND – 12 h 15 – chargement terminé avec 20 min de retard (ascenseur en panne, portage par l'escalier, 3e étage). Arrivée prévue à Annecy vers 15 h 10 au lieu de 14 h 50. Client prévenu. Julien. »</p>

<h3>Check-list de relecture</h3>
<ul>
<li>Date, heure, numéro de dossier présents ?</li>
<li>Phrases courtes (sujet, verbe, complément) ?</li>
<li>Faits et non opinions (« le pied est fendu » et non « le client exagère ») ?</li>
<li>Chiffres vérifiés (volumes, heures) ?</li>
<li>Orthographe des noms propres et des adresses ?</li>
<li>Signature et, si besoin, signature du client ?</li>
</ul>
`,
      },
      {
        title: "9.3 – Français : lire un document technique et rendre compte d'une expérience",
        content: `
<h3>Lire un document technique</h3>
<p>Le déménageur lit des notices de montage, des fiches de poste, des consignes de sécurité, une notice de monte-meubles, un plan d'accès, un ordre de mission. Lire un document technique, ce n'est pas tout lire mot à mot : c'est <strong>chercher l'information utile</strong>.</p>
<h4>Méthode en cinq étapes</h4>
<ol>
<li><strong>Identifier le document</strong> : titre, auteur, date, version. Une notice périmée peut être dangereuse.</li>
<li><strong>Repérer la structure</strong> : sommaire, titres, schémas, pictogrammes, tableaux.</li>
<li><strong>Chercher la consigne précise</strong> : charge maximale, ordre de montage, outils nécessaires.</li>
<li><strong>Repérer les mots d'alerte</strong> : « danger », « attention », « interdit », « obligatoire », pictogrammes rouges et bleus.</li>
<li><strong>Reformuler</strong> pour l'équipe : « La notice dit : charge maximale du plateau 250 kg, jamais de personne sur le plateau. »</li>
</ol>
<h4>Exemple : extrait (fictif) d'une notice de monte-meubles</h4>
<p>« Avant utilisation, caler les stabilisateurs sur sol dur et vérifier l'horizontalité. Respecter la charge maximale indiquée sur la plaque du plateau. Interdiction de transporter des personnes. Baliser la zone au sol. Ne pas utiliser par vent fort. »</p>
<p>Questions de compréhension : Que faut-il faire avant d'utiliser l'appareil ? Où lit-on la charge maximale ? Quelles sont les deux interdictions ? Quelle mesure protège les passants ?</p>

<h3>Rendre compte d'une expérience professionnelle</h3>
<p>À l'oral du CAP comme en entretien d'embauche, on vous demande de raconter une situation vécue en entreprise. Un récit structuré montre que vous avez compris votre métier.</p>
<h4>Plan conseillé (méthode STAR adaptée)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Question</th><th>Exemple</th></tr>
<tr><td>Situation</td><td>Où, quand, avec qui ?</td><td>« En mars, avec l'équipe de Julien FAVRE, déménagement d'un appartement au 4e étage sans ascenseur à Villeurbanne. »</td></tr>
<tr><td>Tâche</td><td>Quel était mon rôle ?</td><td>« J'étais chargé du démontage des lits et de la protection des meubles. »</td></tr>
<tr><td>Action</td><td>Qu'ai-je fait concrètement ?</td><td>« J'ai mis les vis dans des sachets étiquetés, j'ai couvert la commode avec des couvertures et du film étirable. »</td></tr>
<tr><td>Résultat</td><td>Qu'est-ce que cela a donné ? Qu'ai-je appris ?</td><td>« Le remontage a pris 20 minutes au lieu d'une heure. J'ai appris l'intérêt de l'étiquetage. »</td></tr>
</table>
<p><strong>Conseil</strong> : tenez un carnet de bord pendant vos périodes en entreprise (date, mission, ce que j'ai fait, difficulté, ce que j'ai appris). Il nourrit vos oraux et votre livret d'apprentissage.</p>
`,
      },
      {
        title: "9.4 – Histoire-géographie : la France, ses territoires, les mobilités et la région Auvergne-Rhône-Alpes",
        content: `
<h3>Les territoires de la France</h3>
<p>La France est organisée en <strong>communes</strong>, <strong>départements</strong> et <strong>régions</strong>, auxquels s'ajoutent des intercommunalités et des métropoles. Depuis 2016, la France métropolitaine compte 13 régions. Connaître ces échelles aide le déménageur à comprendre qui fixe quelles règles : la commune ou la métropole pour le stationnement et les autorisations de voirie, l'État pour le Code de la route, la métropole pour certaines règles de circulation comme la zone à faibles émissions.</p>

<h3>La région Auvergne-Rhône-Alpes</h3>
<ul>
<li>Région créée en 2016 par la fusion des régions Auvergne et Rhône-Alpes ; chef-lieu : Lyon.</li>
<li>12 départements : Ain, Allier, Ardèche, Cantal, Drôme, Isère, Loire, Haute-Loire, Puy-de-Dôme, Rhône, Savoie, Haute-Savoie, auxquels s'ajoute la <strong>Métropole de Lyon</strong>, collectivité à statut particulier.</li>
<li>Grandes villes du réseau de MÉRIDIA : Lyon, Villeurbanne, Vénissieux, Saint-Priest, Grenoble, Saint-Étienne, Annecy, Chambéry, Clermont-Ferrand.</li>
<li>Reliefs : vallée du Rhône et de la Saône, Massif central à l'ouest, Alpes à l'est (Savoie, Haute-Savoie, Isère). La montagne impose des contraintes : pentes, virages, neige, équipements d'hiver dans certaines communes (règles à vérifier sur service-public.fr).</li>
</ul>

<h3>Mobilités et réseaux de transport</h3>
<p>Lyon est un <strong>carrefour</strong> européen entre le nord et la Méditerranée, entre la façade atlantique et l'Italie ou la Suisse. Le réseau routier structure le travail du déménageur :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Axe</th><th>Liaison principale</th><th>Intérêt pour MÉRIDIA</th></tr>
<tr><td>A6 / A7</td><td>Paris – Lyon – Marseille (vallée du Rhône)</td><td>Déménagements longue distance nord-sud</td></tr>
<tr><td>A43 puis A41</td><td>Lyon – Chambéry, puis Chambéry – Annecy ou Grenoble</td><td>Clients de Savoie et Haute-Savoie</td></tr>
<tr><td>A43 puis A48</td><td>Lyon – Grenoble</td><td>Clients de l'Isère</td></tr>
<tr><td>A47</td><td>Lyon – Saint-Étienne</td><td>Clients de la Loire</td></tr>
<tr><td>A42 / A40</td><td>Lyon – Ain – Genève</td><td>Itinéraire alternatif vers la Haute-Savoie</td></tr>
<tr><td>Rocades et périphériques</td><td>Contournement de l'agglomération</td><td>Éviter le centre, gagner du temps, choisir l'itinéraire selon les restrictions</td></tr>
</table>
<p>Les autres modes de transport (ferroviaire, fluvial sur le Rhône et la Saône, aérien avec l'aéroport Lyon-Saint-Exupéry) concernent surtout le fret lourd et les voyageurs. Le déménagement de particuliers reste majoritairement routier, d'où l'importance des enjeux de <strong>congestion</strong>, de <strong>pollution</strong> et de <strong>sécurité routière</strong>.</p>

<h3>Mobilités et environnement : la ZFE</h3>
<p>Plusieurs grandes agglomérations, dont la Métropole de Lyon, ont mis en place une <strong>zone à faibles émissions (ZFE)</strong> qui limite la circulation de certains véhicules selon leur vignette <strong>Crit'Air</strong>. Les règles (périmètre, catégories de véhicules, calendrier, dérogations) évoluent : elles sont <strong>à vérifier sur le site de la Métropole de Lyon</strong> avant chaque mission. Pour l'apprenti(e), retenez le raisonnement géographique : une décision locale (la métropole) modifie l'organisation d'une entreprise (choix du véhicule, itinéraire, horaires).</p>

`,
      },
      {
        title: "9.5 – Enseignement moral et civique : droits, devoirs, égalité, laïcité, engagement",
        content: `
<h3>Le citoyen au travail</h3>
<p>L'EMC n'est pas qu'une matière scolaire : l'apprenti(e) est à la fois salarié(e), citoyen(ne) et usager de la route. Il ou elle a des <strong>droits</strong> et des <strong>devoirs</strong>.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Droits de l'apprenti(e)</th><th>Devoirs de l'apprenti(e)</th></tr>
<tr><td>Contrat de travail écrit, rémunération, formation au CFA</td><td>Suivre la formation au CFA et en entreprise, être assidu(e)</td></tr>
<tr><td>Sécurité et santé au travail : l'employeur doit prévenir les risques (art. L4121-2 du Code du travail)</td><td>Respecter les consignes de sécurité, porter les EPI, prendre soin de sa santé et de celle des autres</td></tr>
<tr><td>Être traité(e) sans discrimination</td><td>Respecter les collègues, les clients et les biens confiés</td></tr>
<tr><td>Représentation du personnel selon la taille de l'entreprise</td><td>Respecter le règlement intérieur, les horaires, la confidentialité</td></tr>
</table>

<h3>L'égalité et la non-discrimination</h3>
<p>La devise de la République est « Liberté, Égalité, Fraternité ». La Déclaration des droits de l'homme et du citoyen de 1789 affirme que les hommes naissent et demeurent libres et égaux en droits. Le Code pénal (art. 225-1) et le Code du travail (art. L1132-1) interdisent les discriminations fondées notamment sur l'origine, le sexe, l'âge, le handicap, la religion, l'orientation sexuelle ou l'apparence physique.</p>
<p><strong>Dans le métier</strong> : le déménagement reste un secteur très masculin. Une apprentie a toute sa place dans l'équipe. Les limites réglementaires de port de charges (art. R4541-9 du Code du travail : pour les femmes, pas plus de 25 kg portés et pas plus de 40 kg transportés à la brouette, brouette comprise ; pour les hommes, 55 kg au maximum, et au-delà seulement après reconnaissance d'aptitude par le médecin du travail, sans jamais dépasser 105 kg) ne sont pas une discrimination : ce sont des mesures de protection de la santé, et les aides mécaniques bénéficient à tout le monde. Une blague sexiste ou raciste sur un chantier n'est jamais « juste pour rire » : elle peut constituer un agissement sanctionné. En cas de problème, on peut en parler au tuteur, au CFA, au médecin du travail, ou saisir le <strong>Défenseur des droits</strong>.</p>

<h3>La laïcité</h3>
<p>La loi du 9 décembre 1905 sépare les Églises et l'État. La laïcité garantit la liberté de conscience : chacun peut croire ou ne pas croire, et l'État est neutre. Dans une entreprise privée comme MÉRIDIA, la liberté religieuse des salariés existe, mais elle peut être encadrée par le règlement intérieur pour des raisons de sécurité, d'hygiène ou de bon fonctionnement. Chez le client, le déménageur respecte les convictions et les objets religieux ou familiaux qu'il manipule (avec la même attention que pour un objet de valeur).</p>

<h3>L'engagement</h3>
<ul>
<li><strong>Dans l'entreprise</strong> : participer aux réunions sécurité, signaler un danger, proposer une amélioration (cartons réutilisables, tri des déchets).</li>
<li><strong>Dans la cité</strong> : voter dès 18 ans, s'inscrire sur les listes électorales, s'engager dans une association, devenir sapeur-pompier volontaire, effectuer un service civique.</li>
<li><strong>Pour l'environnement</strong> : réemploi et dons de meubles à des associations, éco-conduite, respect de la ZFE.</li>
<li><strong>Pour la santé</strong> : se former au secourisme (SST), connaître les numéros d'urgence (15, 17, 18, 112, 114 pour les personnes sourdes ou malentendantes).</li>
</ul>

`,
      },
      {
        title: "9.6 – Mathématiques : proportionnalité, pourcentages, remises et conversions d'unités",
        content: `
<h3>La proportionnalité</h3>
<p>Deux grandeurs sont proportionnelles quand on passe de l'une à l'autre en multipliant toujours par le même nombre, le <strong>coefficient de proportionnalité</strong>. Au quotidien : le carburant consommé est (à peu près) proportionnel à la distance, le prix des cartons est proportionnel à leur nombre, le temps de chargement est en partie proportionnel au volume.</p>
<h4>Le produit en croix</h4>
<p>Un fourgon consomme 10 L pour 100 km. Combien pour 145 km ?</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Distance (km)</th><td>100</td><td>145</td></tr>
<tr><th>Carburant (L)</th><td>10</td><td>x</td></tr>
</table>
<p>x = 145 × 10 ÷ 100 = <strong>14,5 L</strong>.</p>
<h3>Les pourcentages</h3>
<ul>
<li>Prendre p % d'une quantité : quantité × p ÷ 100. Exemple : 15 % de 1 200 € = 1 200 × 15 ÷ 100 = 180 €.</li>
<li>Augmenter de p % : multiplier par (1 + p/100). Exemple : un volume de 18 m³ augmenté de 10 % donne 18 × 1,10 = 19,8 m³.</li>
<li>Diminuer de p % (remise) : multiplier par (1 − p/100). Exemple : un devis de 1 650 € avec une remise de 5 % : 1 650 × 0,95 = 1 567,50 €.</li>
<li>Calculer un pourcentage : partie ÷ total × 100. Exemple : 3 cartons abîmés sur 120 : 3 ÷ 120 × 100 = 2,5 %.</li>
</ul>
<h4>HT, TVA, TTC</h4>
<p>Prix TTC = prix HT × (1 + taux de TVA). Avec un taux de 20 % (taux normal, à vérifier selon la prestation et l'année) : 1 000 € HT donnent 1 200 € TTC. Pour retrouver le HT : TTC ÷ 1,20. <strong>Piège</strong> : enlever 20 % au TTC ne redonne pas le HT (1 200 × 0,80 = 960 €, et non 1 000 €).</p>

<h3>Conversions d'unités</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Grandeur</th><th>Conversions utiles</th><th>Exemple métier</th></tr>
<tr><td>Longueur</td><td>1 m = 100 cm = 1 000 mm ; 1 km = 1 000 m</td><td>Une porte de 83 cm = 0,83 m</td></tr>
<tr><td>Aire</td><td>1 m² = 10 000 cm²</td><td>Surface d'un plateau rouleur 60 cm × 40 cm = 2 400 cm² = 0,24 m²</td></tr>
<tr><td>Volume</td><td>1 m³ = 1 000 dm³ = 1 000 L ; 1 dm³ = 1 L</td><td>Un carton de 50 × 35 × 35 cm ≈ 61 L ≈ 0,061 m³</td></tr>
<tr><td>Masse</td><td>1 t = 1 000 kg ; 1 kg = 1 000 g</td><td>PTAC 3,5 t = 3 500 kg</td></tr>
<tr><td>Durée</td><td>1 h = 60 min ; 0,1 h = 6 min</td><td>1,75 h = 1 h 45 min</td></tr>
<tr><td>Vitesse</td><td>km/h ÷ 3,6 = m/s</td><td>90 km/h = 25 m/s</td></tr>
</table>
<h4>Le piège des heures décimales</h4>
<p>2,5 h = 2 h 30 min (0,5 × 60 = 30). 1,93 h = 1 h + 0,93 × 60 min ≈ 1 h 56 min. Inversement, 2 h 45 min = 2 + 45 ÷ 60 = 2,75 h. Ne jamais écrire « 2,45 h » pour 2 h 45.</p>

<h3>Exercices d'entraînement</h3>
<ol>
<li>Un rouleau de film étirable protège 12 meubles. Combien de rouleaux pour 54 meubles ? (Réponse : 54 ÷ 12 = 4,5, donc 5 rouleaux.)</li>
<li>Un client obtient 8 % de remise sur 2 300 € HT. Prix HT remisé ? (2 300 × 0,92 = 2 116 €.)</li>
<li>Convertir 3 h 20 min en heures décimales. (3 + 20/60 ≈ 3,33 h.)</li>
</ol>
`,
      },
      {
        title: "9.7 – Mathématiques : cubage, charge utile, vitesse, durée, coûts, échelles, graphiques et statistiques",
        content: `
<h3>Le cubage : calculer le volume du mobilier</h3>
<p>Le volume d'un pavé droit (meuble « rectangulaire », carton) se calcule par <strong>V = longueur × largeur × hauteur</strong>, toutes les dimensions dans la même unité. Le visiteur-métreur (Karim BENSALAH chez MÉRIDIA) additionne les volumes de chaque objet pour obtenir le volume total du déménagement, qui sert à choisir le véhicule et à établir le devis.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Objet</th><th>Dimensions (m)</th><th>Calcul</th><th>Volume (m³)</th></tr>
<tr><td>Armoire 2 portes</td><td>1,20 × 0,60 × 2,00</td><td>1,2 × 0,6 × 2</td><td>1,44</td></tr>
<tr><td>Buffet</td><td>1,80 × 0,50 × 0,90</td><td>1,8 × 0,5 × 0,9</td><td>0,81</td></tr>
<tr><td>Réfrigérateur</td><td>0,60 × 0,65 × 1,80</td><td>0,6 × 0,65 × 1,8</td><td>0,702</td></tr>
<tr><td>30 cartons standard</td><td>0,55 × 0,35 × 0,30 chacun</td><td>0,05775 × 30</td><td>1,73</td></tr>
</table>
<p>Pour les objets non rectangulaires (fauteuil, plante, vélo), on prend la <strong>boîte englobante</strong> : le plus petit pavé qui contient l'objet. On ajoute souvent une marge pour les vides de chargement (pourcentage fixé par l'entreprise).</p>
<h4>Aires utiles</h4>
<ul>
<li>Rectangle : A = L × l (surface au sol d'un fourgon, d'une pièce de garde-meubles).</li>
<li>Disque : A = π × r² (plateau d'une table ronde de 1,20 m de diamètre : 3,14 × 0,6² ≈ 1,13 m²).</li>
<li>Cylindre : V = π × r² × h (rouleau de moquette, tonneau).</li>
</ul>

<h3>La charge utile</h3>
<p><strong>Charge utile = PTAC − poids à vide</strong>. Le PTAC (poids total autorisé en charge) et le poids à vide figurent sur le certificat d'immatriculation (rubriques F.2 et G.1, à vérifier sur votre document). Un fourgon de PTAC 3 500 kg qui pèse 2 400 kg à vide a une charge utile de 1 100 kg, qui doit inclure le chargement, le matériel (diables, couvertures, sangles) et, selon la façon dont le poids à vide est mesuré, les passagers. <strong>Volume disponible et charge utile sont deux limites différentes</strong> : un fourgon peut être « plein » en masse avant d'être plein en volume (livres, électroménager, matériel de bureau).</p>
<p>Calcul type : chargement estimé 950 kg + matériel 80 kg + 2 passagers à 80 kg (si non inclus) = 1 190 kg &gt; 1 100 kg : <strong>surcharge</strong>. Il faut alléger ou prévoir un second véhicule.</p>

<h3>Vitesse moyenne, distance, durée</h3>
<p><strong>v = d ÷ t</strong>, donc <strong>d = v × t</strong> et <strong>t = d ÷ v</strong>. Exemple : 145 km à 75 km/h de moyenne : t = 145 ÷ 75 ≈ 1,93 h ≈ 1 h 56 min. Ajoutez les pauses, les temps de chargement et les aléas (bouchons, travaux). La vitesse moyenne réelle d'un fourgon chargé, avec traversées d'agglomération, est nettement inférieure aux vitesses maximales autorisées.</p>

<h3>Coût carburant et coût de mission</h3>
<p>Coût carburant = distance × consommation ÷ 100 × prix du litre. Exemple fictif : 290 km aller-retour × 10 L/100 km = 29 L ; à 1,85 €/L (prix d'exercice, à remplacer par le prix réel du jour) : 29 × 1,85 = 53,65 €. Le coût total d'une mission ajoute les salaires, les péages, l'usure du véhicule, l'assurance, les fournitures (cartons, adhésif).</p>

<h3>Échelle d'un plan</h3>
<p>Échelle = distance sur le plan ÷ distance réelle (mêmes unités). Au 1/50, 1 cm sur le plan représente 50 cm en réalité. Un couloir mesuré 1,8 cm de large au 1/50 fait 1,8 × 50 = 90 cm. Une armoire de 60 cm de profondeur passe donc, mais la manœuvre doit être vérifiée (coudes, portes).</p>

<h3>Lire un graphique ou un tableau</h3>
<p>Avant d'interpréter : lire le titre, les axes, les unités, la source. Exemple : un diagramme en barres montre le nombre de déménagements de MÉRIDIA par mois. On repère le maximum (souvent l'été et les fins de mois), le minimum, l'évolution.</p>

<h3>Statistiques simples</h3>
<p>Volumes (m³) des 8 déménagements d'une semaine : 12 – 18 – 9 – 22 – 15 – 18 – 30 – 12.</p>
<ul>
<li><strong>Effectif total</strong> : 8.</li>
<li><strong>Moyenne</strong> : (12 + 18 + 9 + 22 + 15 + 18 + 30 + 12) ÷ 8 = 136 ÷ 8 = 17 m³.</li>
<li><strong>Médiane</strong> : valeurs rangées 9 – 12 – 12 – 15 – 18 – 18 – 22 – 30 ; médiane = (15 + 18) ÷ 2 = 16,5 m³.</li>
<li><strong>Étendue</strong> : 30 − 9 = 21 m³.</li>
<li><strong>Fréquence</strong> des déménagements de plus de 20 m³ : 2 ÷ 8 = 25 %. Ces deux missions demandent un fourgon de 20 m³ et un second véhicule ou deux rotations.</li>
</ul>
`,
      },
      {
        title: "9.8 – Physique-chimie : forces, stabilité, leviers, frottements, freinage, pneus et électricité",
        content: `
<h3>Masse et poids</h3>
<p>La <strong>masse</strong> (m, en kg) mesure la quantité de matière ; elle ne change pas selon le lieu. Le <strong>poids</strong> (P, en newtons N) est la force d'attraction exercée par la Terre : <strong>P = m × g</strong>, avec g ≈ 9,81 N/kg en France (on arrondit souvent à 10 N/kg dans les exercices). Un réfrigérateur de 70 kg a un poids d'environ 70 × 9,81 ≈ 687 N. Le poids est une force verticale, dirigée vers le bas, appliquée au <strong>centre de gravité</strong>.</p>

<h3>Centre de gravité et stabilité</h3>
<p>Un objet est stable tant que la verticale passant par son centre de gravité tombe à l'intérieur de sa <strong>base d'appui</strong>. Plus le centre de gravité est bas et la base large, plus l'objet est stable.</p>
<ul>
<li>Une armoire vide a un centre de gravité haut : on la vide, on la couche ou on la sangle sur le diable.</li>
<li>Dans le fourgon, on charge les objets lourds en bas et près de la cabine, au centre, pour abaisser le centre de gravité du véhicule et répartir la charge sur les essieux.</li>
<li>Le porteur garde la charge près du corps : le centre de gravité de l'ensemble « porteur + charge » reste au-dessus des pieds, ce qui limite l'effort du dos.</li>
</ul>

<h3>Leviers et moments : le diable</h3>
<p>Le <strong>moment</strong> d'une force par rapport à un axe = force × distance (bras de levier). Le diable est un levier : l'axe des roues est le point d'appui, la charge est près de l'axe, les mains sont loin de l'axe.</p>
<p>Exemple : charge de 600 N (≈ 60 kg) dont le centre de gravité est à 0,20 m de l'axe des roues ; poignées à 1,20 m de l'axe. Équilibre : F × 1,20 = 600 × 0,20, donc F = 120 ÷ 1,20 = <strong>100 N</strong>, soit l'effort pour tenir environ 10 kg. D'où la règle : <strong>coller la charge contre le dossier du diable et l'incliner progressivement</strong>. Si la charge est mal placée (centre de gravité à 0,40 m), l'effort double.</p>

<h3>Frottements et arrimage</h3>
<p>Le frottement est une force qui s'oppose au glissement entre deux surfaces. Il dépend de la nature des surfaces (coefficient de frottement) et de la force qui les presse l'une contre l'autre. Lors d'un freinage, la charge tend à continuer son mouvement vers l'avant (inertie) : si le frottement ne suffit pas, elle glisse. L'arrimage (sangles à cliquet, barres, calage, tapis antiglisse) ajoute des forces de retenue. La norme <strong>NF EN 12195-1</strong> fixe la méthode de calcul des forces d'arrimage. Retenez : un tapis antiglisse augmente le frottement, une sangle en arrimage par le dessus plaque la charge contre le plancher, le calage contre la cloison avant empêche le déplacement vers l'avant.</p>

<h3>Énergie cinétique et distance de freinage</h3>
<p>Un véhicule en mouvement possède une <strong>énergie cinétique</strong> : <strong>Ec = ½ × m × v²</strong> (m en kg, v en m/s, Ec en joules). Le freinage doit dissiper cette énergie. Comme Ec dépend du <strong>carré</strong> de la vitesse, la distance de freinage <strong>augmente avec le carré de la vitesse</strong> : si la vitesse double, la distance de freinage est environ multipliée par 4 ; si elle triple, par 9. Elle augmente aussi avec la masse transportée, sur route mouillée et avec des pneus usés.</p>
<p><strong>Distance d'arrêt = distance parcourue pendant le temps de réaction + distance de freinage.</strong> Pendant le temps de réaction (souvent estimé à environ 1 seconde, davantage en cas de fatigue, d'alcool ou de téléphone), le véhicule roule à pleine vitesse : à 90 km/h, soit 25 m/s, il parcourt environ 25 m avant même de commencer à freiner.</p>
<p>Exemple : Ec d'un fourgon de 3 500 kg à 90 km/h (25 m/s) : ½ × 3 500 × 25² = 1 093 750 J. À 50 km/h (≈ 13,9 m/s) : ½ × 3 500 × 13,9² ≈ 338 000 J. Trois fois moins d'énergie à dissiper.</p>

<h3>Pression des pneus</h3>
<p>La pression est une force répartie sur une surface : <strong>p = F ÷ S</strong> (pascals ; dans les garages, on parle en bars). Un pneu sous-gonflé chauffe, s'use plus vite, augmente la consommation et allonge le freinage ; il peut éclater. La pression conseillée est indiquée par le constructeur (étiquette sur la portière ou dans la trappe à carburant, notice), souvent avec une valeur pour véhicule chargé. On la contrôle <strong>à froid</strong>.</p>

<h3>Électricité de base et sécurité</h3>
<ul>
<li>Le courant électrique peut provoquer électrisation, brûlures, incendie. Le corps humain conduit le courant, surtout mouillé.</li>
<li>Avant de décrocher un luminaire ou de débrancher un appareil encastré : demander au client de couper le disjoncteur concerné. Le déménageur n'est pas électricien : il ne modifie pas d'installation.</li>
<li>Ne jamais tirer sur un câble pour débrancher, vérifier l'état des rallonges du monte-meubles, éloigner les appareils électriques de l'eau.</li>
<li>Le réfrigérateur transporté debout de préférence ; on attend avant de le rebrancher selon la notice du fabricant.</li>
</ul>

`,
      },
      {
        title: "9.9 – EPS : préparation physique du déménageur",
        content: `
<h3>Un métier d'endurance et de force</h3>
<p>L'EPS (bloc BC06, épreuve EG3, coefficient 1) a un sens particulier pour un futur déménageur : porter, monter des escaliers, se baisser, tirer, pousser toute une journée exige une <strong>condition physique</strong> entretenue. Le corps est l'outil de travail principal ; il faut le préparer, le protéger et le laisser récupérer. L'EPS complète la formation gestes et postures et la démarche de prévention des troubles musculo-squelettiques (TMS).</p>

<h3>L'échauffement avant la mission</h3>
<p>Un échauffement de 5 à 10 minutes avant le premier portage prépare les muscles, les articulations et le cœur.</p>
<ol>
<li><strong>Mise en route cardio</strong> : marche rapide, montée de quelques marches, montées de genoux sur place.</li>
<li><strong>Mobilisation articulaire</strong> : cercles de chevilles, genoux, hanches, épaules, poignets, rotations douces de la nuque.</li>
<li><strong>Activation</strong> : quelques flexions de jambes (squats) sans charge, gainage court, ouverture de la cage thoracique.</li>
<li><strong>Gestes du métier à vide</strong> : simuler une prise de carton jambes fléchies, dos droit.</li>
</ol>

<h3>L'endurance</h3>
<p>L'endurance permet de tenir l'effort sans s'épuiser. Exemples d'entraînement : course lente, vélo, natation, montée d'escaliers à allure régulière. Principe : on doit pouvoir parler en courant (effort modéré). Deux à trois séances par semaine de 30 à 45 minutes améliorent nettement la tolérance à l'effort.</p>

<h3>Le renforcement musculaire</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Zone</th><th>Exercice</th><th>Intérêt métier</th></tr>
<tr><td>Jambes</td><td>Squats, fentes, chaise contre le mur</td><td>Soulever avec les jambes et non avec le dos</td></tr>
<tr><td>Tronc (sangle abdominale et lombaire)</td><td>Gainage ventral et latéral, superman</td><td>Protéger la colonne pendant le portage</td></tr>
<tr><td>Dos haut et épaules</td><td>Tirages avec élastique, rowing</td><td>Tirer un diable, tenir une charge près du corps</td></tr>
<tr><td>Bras et avant-bras</td><td>Pompes, serrage de balle</td><td>Prise des cartons et des sangles</td></tr>
</table>
<p>Règles : exécution lente et contrôlée, respiration régulière (souffler pendant l'effort), progression par petites étapes, jamais de douleur articulaire.</p>

<h3>La récupération</h3>
<ul>
<li><strong>Hydratation</strong> : boire régulièrement, avant d'avoir soif, surtout l'été et dans les escaliers.</li>
<li><strong>Alimentation</strong> : petit-déjeuner complet, repas équilibré, éviter les excès de sucres rapides et l'alcool.</li>
<li><strong>Sommeil</strong> : la fatigue augmente le risque d'accident, au portage comme au volant.</li>
<li><strong>Étirements doux</strong> après l'effort : cuisses, mollets, dos, épaules, sans à-coups.</li>
<li><strong>Pauses</strong> et rotation des tâches dans l'équipe.</li>
</ul>

<h3>Ce que l'on évalue en EPS au CAP</h3>
<p>Les épreuves d'EPS du CAP portent sur des activités physiques choisies par l'établissement dans les listes nationales. Les modalités précises (activités, barèmes, nombre de situations) sont fixées par la réglementation de l'EPS aux examens et par les instructions académiques : le CFA EVOLUTECH vous les présente en début de formation. L'important : participer, progresser, savoir s'échauffer et se fixer un projet.</p>

`,
      },
      {
        title: "9.10 – Quiz du chapitre",
        content: `
<p><strong>1. Quel registre de langue faut-il utiliser avec un client ?</strong><br>A. Le registre familier pour créer de la complicité<br>B. Le registre courant ou soutenu, avec vouvoiement<br>C. Le langage technique uniquement<br>D. Peu importe, seul le travail compte</p>
<p><strong>2. Une réserve bien rédigée à la livraison doit être :</strong><br>A. « Sous réserve de déballage »<br>B. Écrite uniquement à l'oral<br>C. Précise : objet, dommage, emplacement, date et heure<br>D. Rédigée une semaine plus tard</p>
<p><strong>3. Quel est le chef-lieu de la région Auvergne-Rhône-Alpes ?</strong><br>A. Grenoble<br>B. Clermont-Ferrand<br>C. Saint-Étienne<br>D. Lyon</p>
<p><strong>4. Quelle loi sépare les Églises et l'État ?</strong><br>A. La loi du 9 décembre 1905<br>B. La Déclaration de 1789<br>C. Le Code du travail<br>D. Le Code de la route</p>
<p><strong>5. Un devis de 1 650 € bénéficie d'une remise de 5 %. Le nouveau prix est :</strong><br>A. 1 645 €<br>B. 1 567,50 €<br>C. 1 600 €<br>D. 1 732,50 €</p>
<p><strong>6. Volume d'un meuble de 1,20 m × 0,60 m × 2,00 m :</strong><br>A. 3,80 m³<br>B. 14,4 m³<br>C. 1,44 m³<br>D. 0,144 m³</p>
<p><strong>7. Charge utile d'un fourgon de PTAC 3 500 kg pesant 2 450 kg à vide :</strong><br>A. 1 050 kg<br>B. 5 950 kg<br>C. 3 500 kg<br>D. 2 450 kg</p>
<p><strong>8. 1,75 h correspond à :</strong><br>A. 1 h 75 min<br>B. 1 h 07 min<br>C. 1 h 57 min<br>D. 1 h 45 min</p>
<p><strong>9. Si la vitesse double, la distance de freinage est environ :</strong><br>A. Multipliée par 4<br>B. Identique<br>C. Multipliée par 2<br>D. Divisée par 2</p>
<p><strong>10. Sur un diable, pour réduire l'effort, la charge doit être :</strong><br>A. Placée le plus loin possible de l'axe des roues<br>B. Collée contre le dossier, près de l'axe des roues<br>C. Posée en équilibre sur le haut<br>D. Tenue à bout de bras à côté du diable</p>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Le vouvoiement et un langage courant montrent le respect et le professionnalisme.</td></tr>
<tr><td>2</td><td>C</td><td>Une réserve vague n'a guère de valeur ; il faut décrire objet, dommage, lieu, date, heure.</td></tr>
<tr><td>3</td><td>D</td><td>Lyon est le chef-lieu de la région depuis la fusion de 2016.</td></tr>
<tr><td>4</td><td>A</td><td>La loi du 9 décembre 1905 fonde la laïcité en séparant les Églises et l'État.</td></tr>
<tr><td>5</td><td>B</td><td>1 650 × 0,95 = 1 567,50 €.</td></tr>
<tr><td>6</td><td>C</td><td>1,2 × 0,6 × 2 = 1,44 m³ (on multiplie, on n'additionne pas).</td></tr>
<tr><td>7</td><td>A</td><td>Charge utile = PTAC − poids à vide = 3 500 − 2 450 = 1 050 kg.</td></tr>
<tr><td>8</td><td>D</td><td>0,75 h × 60 = 45 min, donc 1 h 45 min.</td></tr>
<tr><td>9</td><td>A</td><td>L'énergie cinétique dépend du carré de la vitesse : 2² = 4.</td></tr>
<tr><td>10</td><td>B</td><td>Plus le bras de levier de la charge est court, plus l'effort aux poignées est faible.</td></tr>
</table>
`,
      },
      {
        title: "9.11 – Cas pratique corrigé : les calculs de la mission DURAND",
        content: `
<h3>Énoncé</h3>
<p>MÉRIDIA DÉMÉNAGEMENTS (entreprise fictive) prépare le déménagement de la famille DURAND (clients fictifs) d'un appartement de Lyon 3e vers une maison à Annecy. Laura MOREL, exploitante, vous confie les calculs de préparation. Données de l'exercice (fictives) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Donnée</th><th>Valeur</th></tr>
<tr><td>Inventaire (extrait)</td><td>2 armoires 1,20 × 0,60 × 2,00 m ; 1 buffet 1,80 × 0,50 × 0,90 m ; 1 canapé 2,20 × 0,95 × 0,85 m ; 1 réfrigérateur 0,60 × 0,65 × 1,80 m ; 1 lave-linge 0,60 × 0,60 × 0,85 m ; 60 cartons de 0,06 m³ ; divers déjà cubés : 6,5 m³</td></tr>
<tr><td>Marge de vides de chargement</td><td>10 %</td></tr>
<tr><td>Masse estimée</td><td>Mobilier et électroménager : 520 kg ; cartons : 60 × 14 kg ; divers : 180 kg</td></tr>
<tr><td>Véhicule prévu</td><td>Fourgon capitonné 20 m³, PTAC 3 500 kg, poids à vide 2 380 kg (équipage de 3 personnes à 80 kg non compris dans le poids à vide)</td></tr>
<tr><td>Matériel embarqué</td><td>90 kg (diables, plateaux rouleurs, couvertures, sangles)</td></tr>
<tr><td>Distance Lyon 3e – Annecy</td><td>145 km (aller)</td></tr>
<tr><td>Vitesse moyenne retenue</td><td>72 km/h</td></tr>
<tr><td>Consommation</td><td>11 L/100 km chargé, 9 L/100 km à vide (retour)</td></tr>
<tr><td>Prix du gazole</td><td>1,80 €/L (prix d'exercice, à remplacer par le prix réel)</td></tr>
<tr><td>Péages aller et retour</td><td>45 € au total (montant d'exercice, à vérifier)</td></tr>
</table>
<h4>Questions</h4>
<ol>
<li>Calculez le volume de chaque meuble puis le volume total avec la marge de 10 %. Le fourgon de 20 m³ suffit-il ?</li>
<li>Calculez la masse totale à transporter (chargement + matériel).</li>
<li>Calculez la charge utile disponible en tenant compte de l'équipage. Le fourgon est-il en surcharge ?</li>
<li>Calculez le poids du réfrigérateur de 65 kg (g = 9,81 N/kg).</li>
<li>Calculez la durée du trajet aller, en heures et minutes, puis l'heure d'arrivée si le départ a lieu à 12 h 40 avec une pause de 20 minutes.</li>
<li>Calculez le coût carburant aller-retour et le coût total carburant + péages.</li>
<li>Laura MOREL propose de rouler à 90 km/h de moyenne « pour gagner du temps ». Combien de temps gagnerait-on en théorie ? Quel argument de physique pouvez-vous opposer ?</li>
<li>Rédigez le message à l'exploitation qui résume vos résultats (5 lignes maximum).</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Volumes</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Objet</th><th>Calcul</th><th>Volume (m³)</th></tr>
<tr><td>2 armoires</td><td>2 × (1,2 × 0,6 × 2)</td><td>2,88</td></tr>
<tr><td>Buffet</td><td>1,8 × 0,5 × 0,9</td><td>0,81</td></tr>
<tr><td>Canapé</td><td>2,2 × 0,95 × 0,85</td><td>1,78 (1,7765 arrondi)</td></tr>
<tr><td>Réfrigérateur</td><td>0,6 × 0,65 × 1,8</td><td>0,70 (0,702)</td></tr>
<tr><td>Lave-linge</td><td>0,6 × 0,6 × 0,85</td><td>0,31 (0,306)</td></tr>
<tr><td>60 cartons</td><td>60 × 0,06</td><td>3,60</td></tr>
<tr><td>Divers</td><td>donné</td><td>6,50</td></tr>
<tr><th>Sous-total</th><td></td><th>16,58</th></tr>
</table>
<p>Avec 10 % de marge : 16,58 × 1,10 ≈ <strong>18,24 m³</strong>. C'est inférieur à 20 m³ : le volume du fourgon <strong>suffit</strong>, avec environ 1,8 m³ de réserve (utile si le client ajoute des objets le jour J).</p>
<h4>2. Masse totale</h4>
<p>Cartons : 60 × 14 = 840 kg. Chargement : 520 + 840 + 180 = 1 540 kg. Avec le matériel : 1 540 + 90 = <strong>1 630 kg</strong>.</p>
<h4>3. Charge utile et surcharge</h4>
<p>Charge utile théorique : 3 500 − 2 380 = 1 120 kg. Équipage : 3 × 80 = 240 kg. Charge utile disponible pour le chargement et le matériel : 1 120 − 240 = <strong>880 kg</strong>. Or il faut transporter 1 630 kg : <strong>surcharge de 750 kg</strong>. Conclusion importante : le volume suffit, mais la masse ne passe pas. C'est typique des déménagements avec beaucoup de cartons de livres. Solutions : ajouter le fourgon de 12 m³ (après vérification de sa propre charge utile) pour une partie des cartons, ou faire deux rotations, ou utiliser la remorque de 750 kg si l'ensemble respecte le permis du conducteur (avec un permis B, remorque de PTAC ≤ 750 kg). Interdiction de partir en surcharge : danger (freinage allongé, pneus, tenue de route) et infraction.</p>
<h4>4. Poids du réfrigérateur</h4>
<p>P = m × g = 65 × 9,81 ≈ <strong>638 N</strong>.</p>
<h4>5. Durée et heure d'arrivée</h4>
<p>t = d ÷ v = 145 ÷ 72 ≈ 2,01 h, soit environ 2 h 01 min (0,01 × 60 ≈ 1 min). Départ 12 h 40 + 2 h 01 + 20 min de pause = <strong>15 h 01</strong>, soit une arrivée annoncée vers 15 h.</p>
<h4>6. Coûts</h4>
<p>Aller : 145 × 11 ÷ 100 = 15,95 L. Retour : 145 × 9 ÷ 100 = 13,05 L. Total : 29 L. Coût carburant : 29 × 1,80 = <strong>52,20 €</strong>. Avec les péages : 52,20 + 45 = <strong>97,20 €</strong> (hors salaires et autres frais).</p>
<h4>7. Rouler plus vite ?</h4>
<p>À 90 km/h de moyenne : 145 ÷ 90 ≈ 1,61 h ≈ 1 h 37 min. Gain théorique : environ 24 minutes. Mais une moyenne de 90 km/h implique des pointes au-delà des limitations sur une partie du parcours. Argument de physique : l'énergie cinétique (½ m v²) et la distance de freinage augmentent avec le carré de la vitesse ; passer de 72 à 90 km/h multiplie l'énergie par (90 ÷ 72)² ≈ 1,56, soit environ 56 % d'énergie en plus à dissiper au freinage, avec un véhicule lourdement chargé. La consommation augmente aussi. Le risque routier est la première cause de mortalité au travail : le gain de 24 minutes ne justifie pas ce risque.</p>
<h4>8. Message à l'exploitation (exemple)</h4>
<p>« Dossier DURAND – calculs : volume 18,2 m³ (fourgon 20 m³ OK). Masse 1 630 kg pour 880 kg de charge utile disponible : surcharge, départ impossible avec un seul fourgon. Je propose d'ajouter le 12 m³ pour les cartons (à vérifier). Trajet 2 h environ, arrivée vers 15 h. Carburant + péages ≈ 97 €. Apprenti(e) X. »</p>
`,
      },
    ],
  },
  {
    title: "Chapitre 10 – Préparation à l'examen, sujet blanc corrigé et glossaire",
    description: "Ce dernier chapitre prépare l'apprenti(e) aux épreuves du CAP Déménageur sur véhicule utilitaire léger (RNCP37895). Il explique l'organisation de l'examen en contrôle en cours de formation (CCF) au CFA EVOLUTECH, habilité, ainsi que le rôle du formateur, du tuteur et des grilles d'évaluation. Il donne une méthode pour l'épreuve EP1 (analyse d'une situation professionnelle) et des conseils concrets pour les épreuves pratiques EP2 et EP3. Des fiches de révision résument chaque bloc de compétences. Un sujet blanc EP1 complet, construit sur une mission fictive de MÉRIDIA DÉMÉNAGEMENTS (transfert d'une entreprise de Lyon 7e vers Villeurbanne), permet de s'entraîner en conditions réelles, puis une section séparée en donne le corrigé détaillé. Une grille d'auto-évaluation EP2 / EP3, une liste de sources officielles et un glossaire de plus de 60 termes du déménagement complètent le chapitre.",
    sections: [
      {
        title: "10.1 – L'organisation de l'examen pour un apprenti en CFA habilité",
        content: `
<h3>Le diplôme et ses épreuves</h3>
<p>Le CAP « Déménageur sur véhicule utilitaire léger » (RNCP37895, code diplôme 50031119, niveau 3) est délivré par le ministère de l'Éducation nationale. Il est défini par l'arrêté du 10 juin 2010. Le diplôme est obtenu avec une <strong>moyenne générale au moins égale à 10 sur 20</strong>, calculée avec les coefficients des épreuves.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Épreuve</th><th>Intitulé</th><th>Coef.</th><th>Forme pour l'apprenti(e) en CFA habilité</th><th>Forme ponctuelle (pour mémoire)</th></tr>
<tr><td>EP1 (UP1)</td><td>Analyse d'une situation professionnelle</td><td>3</td><td>CCF</td><td>Écrit de 2 h</td></tr>
<tr><td>EP2 (UP2)</td><td>Réalisation du déménagement</td><td>10 (dont 1 pour la PSE dans le règlement de 2010)</td><td>CCF</td><td>Pratique de 6 h dont 1 h de PSE</td></tr>
<tr><td>EP3 (UP3)</td><td>Réalisation d'activités spécifiques : chariot automoteur de catégorie 3 et conduite d'un véhicule</td><td>4</td><td>CCF</td><td>Pratique de 1 h 25</td></tr>
<tr><td>EG1</td><td>Français et histoire-géographie-EMC</td><td>3</td><td>CCF</td><td>Selon la réglementation des enseignements généraux</td></tr>
<tr><td>EG2</td><td>Mathématiques et physique-chimie</td><td>2</td><td>CCF</td><td>Idem</td></tr>
<tr><td>EG3</td><td>Éducation physique et sportive</td><td>1</td><td>CCF</td><td>Idem</td></tr>
<tr><td>Facultative</td><td>Langue vivante</td><td>–</td><td>Oral de 20 min</td><td>Seuls les points au-dessus de 10 sont retenus</td></tr>
</table>
<p>Les enseignements généraux du CAP ont été rénovés en 2019 ; le programme de prévention-santé-environnement (PSE) est fixé par l'arrêté du 3 avril 2019 et son évaluation a un coefficient 1. Les détails à jour du règlement d'examen sont à vérifier sur les textes officiels et auprès du service des examens de l'académie de Lyon : le CFA vous communique le calendrier de votre session.</p>

<h3>Qu'est-ce que le CCF ?</h3>
<p>Le <strong>contrôle en cours de formation</strong> remplace l'examen final ponctuel. Les évaluations ont lieu pendant les deux années de formation, au CFA et en entreprise, sous forme de <strong>situations d'évaluation</strong>, quand l'apprenti(e) est jugé(e) prêt(e). Le CFA EVOLUTECH est habilité à pratiquer le CCF. Le nombre, la période et le contenu des situations sont fixés par le règlement d'examen et les instructions académiques.</p>
<h4>Les acteurs</h4>
<ul>
<li><strong>Le formateur du CFA</strong> (référent : Adam BOUZAIANE) conçoit les situations, prépare les documents, évalue avec la grille nationale ou académique, informe l'apprenti(e) des dates.</li>
<li><strong>Le maître d'apprentissage / tuteur</strong> (dans le fil rouge : Julien FAVRE) fournit des situations réelles, observe l'apprenti(e) au travail et participe à l'évaluation des compétences professionnelles lorsque c'est prévu.</li>
<li><strong>Le jury</strong> : composé à parité d'enseignants et de professionnels, il arrête les notes à partir des propositions issues du CCF et délibère. Le CFA ne « donne » pas le diplôme.</li>
</ul>
<h4>Les grilles d'évaluation</h4>
<p>Chaque situation est évaluée avec une <strong>grille</strong> qui reprend les compétences du référentiel et des critères observables (exemple : « les protections sont adaptées à la nature des biens », « les charges sont arrimées selon les consignes »). Demandez à voir les grilles dès le début de la formation : ce sont vos meilleures fiches de révision.</p>
<h4>Les règles à connaître</h4>
<ul>
<li>Une absence à une situation de CCF doit être justifiée ; les conséquences dépendent des textes et de la décision des autorités académiques.</li>
<li>Les documents d'évaluation sont conservés et tenus à disposition du jury.</li>
<li>Les blocs de compétences acquis restent acquis : en cas d'échec, vous conservez les blocs validés.</li>
<li>Le diplôme est aussi accessible par la VAE (validation des acquis de l'expérience).</li>
</ul>
`,
      },
      {
        title: "10.2 – Méthodologie de l'épreuve EP1 : analyser une situation professionnelle",
        content: `
<h3>Ce que l'on attend de vous</h3>
<p>L'EP1 évalue le bloc BC01 : collecter et s'approprier les informations, communiquer avec l'entreprise, vérifier les documents et la compatibilité véhicule / attelage / chargement, préparer le conditionnement, le démontage, la manutention, déterminer et modifier l'itinéraire, respecter les temps de service, gérer un incident, identifier un dysfonctionnement. Le support est un <strong>dossier</strong> : ordre de mission, inventaire, plans, fiches véhicules, consignes, extraits de réglementation. On vous demande d'analyser, de calculer, de choisir et surtout de <strong>justifier</strong>.</p>

<h3>Méthode en six étapes</h3>
<ol>
<li><strong>Survoler le dossier (10 min)</strong> : lire toutes les questions avant les documents. Numéroter les documents, repérer leur nature.</li>
<li><strong>Lire les documents avec un crayon</strong> : souligner les dates, heures, adresses, étages, dimensions, masses, interdictions, demandes particulières du client.</li>
<li><strong>Construire un tableau des contraintes</strong> : client, lieux et accès, biens, véhicules, équipe, temps, réglementation, sécurité. C'est votre « carte » du sujet.</li>
<li><strong>Répondre question par question</strong>, en citant le document utilisé : « D'après le doc 3, l'ascenseur a une charge maximale de 630 kg ».</li>
<li><strong>Justifier chaque choix</strong> par un fait, une règle ou un calcul.</li>
<li><strong>Relire (10 min)</strong> : unités, arrondis, cohérence entre les réponses (le véhicule choisi en Q3 doit être celui de l'itinéraire en Q6).</li>
</ol>

<h3>Le tableau des contraintes (modèle)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Catégorie</th><th>Ce que je relève</th><th>Conséquence pour la mission</th></tr>
<tr><td>Client</td><td>Exigences, horaires, objets sensibles</td><td>Ordre de chargement, protections, communication</td></tr>
<tr><td>Lieux</td><td>Étage, ascenseur, largeur des passages, stationnement</td><td>Monte-meubles, autorisation de voirie, portage</td></tr>
<tr><td>Biens</td><td>Volumes, masses, fragilité, démontage</td><td>Choix du véhicule, matériel, nombre de personnes</td></tr>
<tr><td>Véhicules</td><td>Volume utile, charge utile, permis, vignette</td><td>Nombre de véhicules et de rotations</td></tr>
<tr><td>Temps</td><td>Horaires, durées, pauses obligatoires</td><td>Planning de la journée</td></tr>
<tr><td>Réglementation et sécurité</td><td>Port de charges, circulation, ZFE, EPI</td><td>Aides mécaniques, itinéraire, mesures de prévention</td></tr>
</table>

<h3>Les verbes de consigne</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Verbe</th><th>Ce qu'il faut faire</th></tr>
<tr><td>Relever, identifier</td><td>Recopier l'information exacte du document, sans commentaire</td></tr>
<tr><td>Calculer</td><td>Poser la formule, le calcul, le résultat avec l'unité</td></tr>
<tr><td>Choisir, proposer</td><td>Donner une solution précise</td></tr>
<tr><td>Justifier</td><td>Donner la raison : document, règle, calcul</td></tr>
<tr><td>Indiquer la conduite à tenir</td><td>Lister les actions dans l'ordre chronologique</td></tr>
<tr><td>Rédiger</td><td>Produire un écrit professionnel complet (date, destinataire, faits, signature)</td></tr>
</table>

`,
      },
      {
        title: "10.3 – Conseils pour les épreuves pratiques EP2 et EP3",
        content: `
<h3>EP2 – Réalisation du déménagement</h3>
<p>L'EP2 est l'épreuve la plus lourde (coefficient 10). Elle évalue le bloc BC02 : communiquer avec le client et les tiers, préparer le chargement, rassembler le matériel, prendre en charge les biens, porter et manutentionner, gérer le chargement du véhicule, organiser le site, restituer le véhicule et le matériel, maîtriser les risques professionnels. La partie PSE y est rattachée dans le règlement de 2010.</p>
<h4>Avant</h4>
<ul>
<li>Arriver en tenue complète : chaussures de sécurité, gants, vêtements de travail propres.</li>
<li>Lire la fiche de mission et poser des questions si une information manque.</li>
<li>Vérifier le matériel : diables, plateaux rouleurs, sangles, couvertures, film, adhésif, outillage de démontage, sachets pour la visserie.</li>
</ul>
<h4>Pendant</h4>
<ul>
<li><strong>Parler</strong> : annoncer ce que vous faites à l'évaluateur qui joue le client ou le chef d'équipe. Le jury évalue aussi la communication.</li>
<li><strong>Protéger avant de déplacer</strong> : sols, encadrements, angles, meubles.</li>
<li><strong>Appliquer les principes de sécurité physique et d'économie d'effort</strong> : charge près du corps, dos droit, jambes fléchies, prise ferme, aide mécanique dès que possible, portage à deux pour les charges lourdes ou encombrantes.</li>
<li><strong>Charger de façon méthodique</strong> : lourd en bas et vers la cabine, plans de chargement par tranches, calage, arrimage avec des sangles à cliquet, aucun objet libre.</li>
<li><strong>Ranger le site</strong> au fur et à mesure : passages dégagés, déchets triés.</li>
</ul>
<h4>Après</h4>
<ul>
<li>Faire constater l'état des biens, faire signer les documents.</li>
<li>Restituer le véhicule propre, le matériel compté et rangé, signaler toute anomalie.</li>
</ul>

<h3>EP3 – Chariot automoteur de catégorie 3 et conduite d'un véhicule</h3>
<p>L'EP3 (coefficient 4) évalue le bloc BC03 : prendre en charge un véhicule, une caisse mobile ou un conteneur, conduire le véhicule, utiliser un chariot élévateur. Le chariot de catégorie 3 de la recommandation R489 est un chariot élévateur frontal en porte-à-faux de capacité inférieure ou égale à 6 000 kg. Rappel : la conduite d'un chariot exige une <strong>autorisation de conduite délivrée par l'employeur</strong> (art. R4323-55 à R4323-57 du Code du travail), fondée sur l'aptitude médicale, une formation et la connaissance des lieux.</p>
<h4>Chariot : les points observés</h4>
<ul>
<li>Vérifications de prise de poste (état général, pneus, fourches, chaîne, freins, avertisseur, niveau de charge ou de carburant, ceinture ou système de retenue).</li>
<li>Lecture de la plaque de charge (capacité selon la hauteur et le centre de charge).</li>
<li>Prise de charge : fourches bien engagées, charge contre le tablier, mât incliné vers l'arrière.</li>
<li>Circulation : fourches basses, vitesse adaptée, marche arrière si la charge masque la vue, jamais de passager.</li>
<li>Gerbage et dégerbage en rack au garde-meubles, puis stationnement : fourches au sol, frein serré, clé retirée.</li>
</ul>
<h4>Conduite du VUL : les points observés</h4>
<ul>
<li>Tour du véhicule : pneus, feux, rétroviseurs, niveaux, chargement arrimé, portes fermées, documents à bord.</li>
<li>Réglage du poste de conduite, ceinture, téléphone rangé (le téléphone tenu en main est interdit au volant).</li>
<li>Respect des limitations, anticipation, distances de sécurité allongées avec un véhicule chargé, gabarit en hauteur.</li>
<li>Manœuvres : marche arrière guidée par un équipier, stationnement sans gêner.</li>
<li>Éco-conduite : souplesse, régime moteur modéré, arrêt du moteur à l'arrêt prolongé.</li>
</ul>
<p><strong>Conseil</strong> : en épreuve pratique, la sécurité prime toujours sur la vitesse. Un geste dangereux peut coûter plus de points qu'une tâche inachevée.</p>
`,
      },
      {
        title: "10.4 – Fiches de révision par bloc",
        content: `
<h3>BC01 – Analyse d'une situation professionnelle (EP1)</h3>
<ul>
<li>Lire et exploiter : ordre de mission, devis, inventaire, plan d'accès, fiche véhicule.</li>
<li>Vérifier : permis B (PTAC ≤ 3 500 kg ; remorque ≤ 750 kg, ou remorque &gt; 750 kg si l'ensemble ≤ 3 500 kg) ; mention B96 (formation de 7 h) pour un ensemble jusqu'à 4 250 kg ; permis BE au-delà.</li>
<li>Calculer : cubage, masse, charge utile = PTAC − poids à vide ; nombre de véhicules ou de rotations.</li>
<li>Itinéraire : distance, durée, restrictions (gabarit, ZFE, travaux), stationnement et autorisation de voirie.</li>
<li>Temps de service : durée du travail, pauses, amplitude ; vérifier les règles applicables auprès de l'entreprise.</li>
<li>Incident ou accident : protéger, alerter, secourir, rendre compte, constat amiable.</li>
<li>Dysfonctionnement : identifier le symptôme, localiser, sécuriser, signaler.</li>
</ul>

<h3>BC02 – Réalisation du déménagement (EP2)</h3>
<ul>
<li>Accueil du client, tour des pièces, confirmation de l'inventaire, objets exclus ou sensibles.</li>
<li>Conditionnement : cartons adaptés, papier de soie ou bulle pour le fragile, penderies, caisses pour les objets de valeur.</li>
<li>Démontage et remontage : sachets étiquetés pour la visserie, photos avant démontage.</li>
<li>Manutention : diable, plateau rouleur, sangles de portage, monte-meubles ; portage à deux.</li>
<li>Chargement : plan de chargement, lourd en bas et vers l'avant, calage, arrimage (norme NF EN 12195-1).</li>
<li>Livraison : mise en place selon le plan du client, réserves précises, signatures.</li>
<li>Risques : TMS, chutes, chutes d'objets, coupures, risque routier ; principes généraux de prévention (art. L4121-2) ; DUERP.</li>
<li>Port de charges (art. R4541-9) : hommes 55 kg maximum, au-delà seulement si le médecin du travail les reconnaît aptes, jamais plus de 105 kg ; femmes 25 kg maximum, 40 kg brouette comprise au transport à la brouette.</li>
<li>RSE : cartons réutilisables, tri des déchets, dons et réemploi des meubles, éco-conduite.</li>
</ul>

<h3>BC03 – Conduite et chariot de catégorie 3 (EP3)</h3>
<ul>
<li>Prise en charge du véhicule : documents, état, niveaux, pneus (pression à froid), éclairage.</li>
<li>Conduite : vitesse, distances, fatigue, alcool, téléphone, gabarit ; risque routier = première cause de mortalité au travail.</li>
<li>Chariot R489 catégorie 3 : frontal en porte-à-faux ≤ 6 000 kg ; autorisation de conduite employeur ; plaque de charge ; règles de circulation.</li>
</ul>

<h3>BC04 à BC07 – Enseignements généraux, EPS et PSE</h3>
<p>Revoir le chapitre 9 : écrits professionnels et récit d'expérience ; repères de géographie et valeurs de la République ; formules (V = L × l × h, charge utile, v = d ÷ t, P = m × g, Ec = ½ m v²) ; échauffement et récupération ; santé, risques professionnels et premiers secours en PSE.</p>
`,
      },
      {
        title: "10.5 – Sujet blanc EP1 : le transfert des bureaux ARCHIPEL 7 (Lyon 7e → Villeurbanne)",
        content: `
<h3>Consignes</h3>
<p><strong>Durée : 2 heures. Barème : 20 points. Calculatrice autorisée.</strong> Toutes les entreprises, personnes et adresses du sujet sont fictives. Répondez sur votre copie en indiquant le numéro de la question et, pour chaque choix, le document qui le justifie.</p>

<h3>Mise en situation</h3>
<p>Vous êtes apprenti(e) déménageur chez MÉRIDIA DÉMÉNAGEMENTS, SAS fictive dont le siège et le dépôt sont à Vénissieux. Le cabinet d'études ARCHIPEL 7 (client fictif, 14 salariés) quitte ses bureaux de Lyon 7e pour de nouveaux locaux à Villeurbanne. Le chef d'équipe Julien FAVRE, votre maître d'apprentissage, vous demande de l'aider à préparer la mission.</p>

<h3>Document 1 – Ordre de mission (extrait)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Information</th></tr>
<tr><td>Dossier</td><td>ENT-2027-041 – ARCHIPEL 7 – contact : Mme Claire NOVAK, responsable des services généraux</td></tr>
<tr><td>Date</td><td>Samedi 17 avril 2027 (bureaux fermés au public)</td></tr>
<tr><td>Chargement</td><td>12 rue de l'Exemple, 69007 Lyon – 2e étage</td></tr>
<tr><td>Livraison</td><td>45 avenue Imaginaire, 69100 Villeurbanne – rez-de-chaussée et 1er étage</td></tr>
<tr><td>Équipe</td><td>Julien FAVRE (chef d'équipe) + 5 déménageurs dont 2 apprentis majeurs ; tous titulaires du permis B</td></tr>
<tr><td>Horaires</td><td>Prise de poste au dépôt à 7 h 30 ; présence sur le site de chargement à 8 h 00 ; fin de mission souhaitée avant 17 h 00</td></tr>
<tr><td>Prestations</td><td>Démontage et remontage des bureaux et des tables de réunion ; mise en place selon le plan d'implantation ; cartons d'archives fournis et remplis par le client ; reprise des cartons vides</td></tr>
<tr><td>Exclusions</td><td>Le client débranche et rebranche lui-même son matériel informatique ; la baie de serveurs est transportée par un prestataire informatique</td></tr>
</table>

<h3>Document 2 – Inventaire validé par le visiteur-métreur (Karim BENSALAH)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Désignation</th><th>Quantité</th><th>Volume unitaire (m³)</th><th>Masse unitaire (kg)</th></tr>
<tr><td>Bureaux (démontés)</td><td>14</td><td>0,25</td><td>35</td></tr>
<tr><td>Fauteuils de bureau</td><td>14</td><td>0,35</td><td>15</td></tr>
<tr><td>Armoires métalliques vidées (1,00 × 0,45 × 1,95 m)</td><td>6</td><td>à calculer</td><td>60</td></tr>
<tr><td>Cartons d'archives</td><td>120</td><td>0,05</td><td>15</td></tr>
<tr><td>Photocopieur sur roulettes</td><td>1</td><td>0,60</td><td>110</td></tr>
<tr><td>Tables de réunion (démontées)</td><td>2</td><td>0,40</td><td>45</td></tr>
<tr><td>Réfrigérateur</td><td>1</td><td>0,45</td><td>50</td></tr>
<tr><td>Divers (caissons, écrans emballés, plantes)</td><td>lot</td><td>3,00 (total)</td><td>400 (total)</td></tr>
</table>
<p>Consigne de l'entreprise : ajouter 10 % au volume pour les vides de chargement.</p>

<h3>Document 3 – Accès aux sites</h3>
<ul>
<li><strong>Lyon 7e</strong> : immeuble de bureaux, 2e étage, ascenseur de charge maximale 630 kg, cabine 1,10 m × 1,40 m, hauteur de porte 2,00 m. Rue étroite à sens unique, stationnement réglementé : une autorisation d'occupation de la voirie pour 3 emplacements a été obtenue par l'exploitation auprès de la commune pour la matinée, de 7 h 30 à 13 h 00.</li>
<li><strong>Villeurbanne</strong> : locaux avec cour intérieure fermée par un portail (largeur 3,00 m, hauteur libre 3,20 m) ; stationnement possible pour 3 fourgons dans la cour. Le 1er étage est desservi par un escalier large, sans ascenseur. Les armoires métalliques et le photocopieur vont au rez-de-chaussée.</li>
</ul>

<h3>Document 4 – Véhicules de MÉRIDIA (17 avril)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Type</th><th>Volume utile</th><th>PTAC</th><th>Charge utile (équipage non compris)</th><th>Hauteur</th><th>Disponibilité</th></tr>
<tr><td>1, 2, 3</td><td>Fourgons capitonnés</td><td>20 m³</td><td>3 500 kg</td><td>1 100 kg</td><td>3,05 m</td><td>Disponibles</td></tr>
<tr><td>4</td><td>Fourgon capitonné</td><td>20 m³</td><td>3 500 kg</td><td>1 100 kg</td><td>3,05 m</td><td>En révision</td></tr>
<tr><td>5, 6</td><td>Fourgons capitonnés</td><td>20 m³</td><td>3 500 kg</td><td>1 100 kg</td><td>3,05 m</td><td>Affectés à une autre mission</td></tr>
<tr><td>7</td><td>Fourgon</td><td>12 m³</td><td>3 500 kg</td><td>1 150 kg</td><td>2,55 m</td><td>Disponible</td></tr>
</table>
<p>Hypothèses : chaque véhicule transporte 2 personnes de l'équipe (80 kg chacune) et 100 kg de matériel (diables, plateaux rouleurs, couvertures, sangles).</p>

<h3>Document 5 – Consignes internes de l'exploitation (Laura MOREL)</h3>
<ul>
<li>Les deux adresses sont situées dans la zone à faibles émissions de la Métropole de Lyon. Après vérification des règles en vigueur sur le site de la Métropole, l'exploitation autorise les véhicules n° 1, 2, 3 et 7 pour cette mission.</li>
<li>Temps de référence : chargement d'un fourgon de 20 m³ en bureaux = 1 h 15 ; déchargement = 1 h 00 ; trajet entre les deux sites = 25 min ; remontage et mise en place finale = 1 h 00 ; contrôle avec le client et signatures = 15 min ; retour au dépôt = 30 min.</li>
<li>Pause : au moins 20 minutes dès que le temps de travail quotidien atteint 6 heures (Code du travail) ; l'entreprise accorde 45 minutes de pause déjeuner.</li>
<li>Toute charge de plus de 55 kg est déplacée avec une aide mécanique ou portée à deux.</li>
</ul>

<h3>Document 6 – Événements du jour</h3>
<p>Pendant le trajet de la 2e rotation, le témoin de surveillance de la pression des pneus s'allume au tableau de bord du fourgon n° 2. Au déchargement, une armoire métallique heurte l'encadrement de la porte du rez-de-chaussée à Villeurbanne : l'armoire est cabossée sur un angle et la peinture de l'encadrement est éclatée sur environ 5 cm.</p>

<h3>Questions</h3>
<p><strong>Question 1 (2 points)</strong> – Relevez dans les documents : le client et son interlocuteur, la date, les deux adresses, les horaires imposés et les deux prestations exclues.</p>
<p><strong>Question 2 (2 points)</strong> – Calculez le volume d'une armoire métallique, puis le volume total du déménagement avec la marge de 10 %.</p>
<p><strong>Question 3 (2 points)</strong> – Calculez la masse totale à transporter, puis la charge disponible pour les biens dans un fourgon de 20 m³ (équipage et matériel déduits).</p>
<p><strong>Question 4 (2 points)</strong> – Choisissez les véhicules et le nombre de rotations. Justifiez par le volume, la masse, les documents 4 et 5 et l'effectif de l'équipe.</p>
<p><strong>Question 5 (2 points)</strong> – Le photocopieur pèse 110 kg. Indiquez comment le manutentionner du 2e étage de Lyon jusqu'au rez-de-chaussée de Villeurbanne. Justifiez par la réglementation et les documents.</p>
<p><strong>Question 6 (2 points)</strong> – Vérifiez la compatibilité des véhicules avec les accès (doc 3) et la circulation (doc 5). Citez deux points de vigilance pour l'itinéraire et le stationnement.</p>
<p><strong>Question 7 (2 points)</strong> – Établissez le planning horaire de la journée, du dépôt au retour au dépôt, en respectant les temps de référence et la pause. La fin de mission souhaitée est-elle respectée ?</p>
<p><strong>Question 8 (2 points)</strong> – Identifiez trois risques professionnels de cette mission et proposez pour chacun une mesure de prévention.</p>
<p><strong>Question 9 (2 points)</strong> – Le témoin de pression des pneus s'allume (doc 6). Indiquez la conduite à tenir pour identifier et localiser le dysfonctionnement et sécuriser la suite de la mission.</p>
<p><strong>Question 10 (2 points)</strong> – Indiquez la conduite à tenir après le choc de l'armoire contre l'encadrement (doc 6), puis rédigez la mention à porter sur le document de livraison.</p>
`,
      },
      {
        title: "10.6 – Grille d'auto-évaluation EP2 / EP3",
        content: `
<h3>Comment l'utiliser</h3>
<p>Remplissez cette grille après chaque mission en entreprise ou chaque séance sur le plateau technique de Corbas, puis comparez-la avec l'avis de votre tuteur. Cotation : <strong>1</strong> = je ne sais pas encore faire ; <strong>2</strong> = je fais avec de l'aide ; <strong>3</strong> = je fais seul(e) ; <strong>4</strong> = je fais seul(e) et je sais expliquer ou transmettre.</p>

<h3>EP2 – Réalisation du déménagement</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Compétence observable</th><th>1</th><th>2</th><th>3</th><th>4</th><th>Preuve / commentaire</th></tr>
<tr><td>Je me présente au client, je reformule ses demandes, je reste courtois(e)</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je vérifie l'inventaire et je repère les objets fragiles, de valeur ou exclus</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je protège les sols, les passages et les meubles avant de les déplacer</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je conditionne la vaisselle, les objets fragiles et les vêtements selon les règles</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je démonte et remonte un meuble en conservant et en étiquetant la visserie</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>J'utilise le diable, le plateau rouleur et les sangles de portage en sécurité</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>J'applique les principes de sécurité physique et d'économie d'effort</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je respecte les limites de port de charges et je demande de l'aide</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je charge selon un plan : lourd en bas et vers l'avant, calage</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>J'arrime avec des sangles à cliquet correctement tendues</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je mets en place les biens selon le plan du client</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je rédige des réserves précises et je fais signer les documents</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je trie les déchets et je récupère les cartons réutilisables</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je restitue le véhicule et le matériel propres, complets, rangés</td><td></td><td></td><td></td><td></td><td></td></tr>
</table>

<h3>EP3 – Chariot de catégorie 3 et conduite</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Compétence observable</th><th>1</th><th>2</th><th>3</th><th>4</th><th>Preuve / commentaire</th></tr>
<tr><td>Je réalise les vérifications de prise de poste du chariot</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je lis et respecte la plaque de charge</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je prends, transporte, gerbe et dégerbe une charge en sécurité</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je stationne le chariot correctement (fourches au sol, frein, clé retirée)</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je fais le tour du véhicule et je contrôle pneus, feux, niveaux, documents</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je vérifie l'arrimage et la fermeture avant de partir</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je règle mon poste de conduite et je range mon téléphone</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je respecte les limitations et les distances de sécurité d'un véhicule chargé</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je tiens compte du gabarit (hauteur, largeur) et de l'itinéraire prévu</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Je réalise une marche arrière guidée et un stationnement sans gêne</td><td></td><td></td><td></td><td></td><td></td></tr>
</table>
<p><strong>Plan de progrès</strong> : pour chaque ligne cotée 1 ou 2, écrivez une action concrète (exemple : « m'entraîner au gerbage avec le formateur lors de la prochaine semaine au CFA ») et une date.</p>
`,
      },
      {
        title: "10.7 – Sources officielles utiles",
        content: `
<h3>Où vérifier une information ?</h3>
<p>Un professionnel vérifie ses informations à la source, surtout pour les règles qui changent (circulation, ZFE, montants, calendrier d'examen). Voici les sites de référence, à saisir dans votre navigateur.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Source</th><th>Adresse</th><th>Ce que l'on y trouve</th></tr>
<tr><td>France Compétences – fiche RNCP37895</td><td>https://www.francecompetences.fr/recherche/rncp/37895/</td><td>Description officielle du diplôme, blocs de compétences, modalités d'évaluation, correspondance avec l'ancienne fiche RNCP31455</td></tr>
<tr><td>Éduscol (ministère de l'Éducation nationale)</td><td>https://eduscol.education.fr</td><td>Programmes des enseignements généraux du CAP, ressources pédagogiques, voie professionnelle</td></tr>
<tr><td>Légifrance</td><td>https://www.legifrance.gouv.fr</td><td>Textes officiels : arrêté du 10 juin 2010, Code du travail (R4541-9, L4121-2, R4323-55 à R4323-57), Code de la route</td></tr>
<tr><td>INRS</td><td>https://www.inrs.fr</td><td>Manutention manuelle, TMS, chariots, risque routier, arrimage : brochures et fiches</td></tr>
<tr><td>Sécurité routière</td><td>https://www.securite-routiere.gouv.fr</td><td>Risque routier professionnel, vitesse, alcool, fatigue, téléphone</td></tr>
<tr><td>Service-public.fr</td><td>https://www.service-public.fr</td><td>Permis B, B96, BE ; vignette Crit'Air ; droits des apprentis ; démarches</td></tr>
<tr><td>Assurance maladie – risques professionnels</td><td>https://www.ameli.fr</td><td>Recommandations (dont R489), accidents du travail, prévention</td></tr>
<tr><td>Métropole de Lyon</td><td>https://www.grandlyon.com</td><td>Zone à faibles émissions : périmètre, véhicules concernés, calendrier, dérogations</td></tr>
<tr><td>Académie de Lyon</td><td>https://www.ac-lyon.fr</td><td>Organisation des examens, calendrier, résultats</td></tr>
</table>
`,
      },
      {
        title: "10.8 – Corrigé détaillé du sujet blanc EP1",
        content: `
<p><strong>Q1 (2 pts)</strong> – Client : ARCHIPEL 7, interlocutrice Mme Claire NOVAK (doc 1). Date : samedi 17 avril 2027. Chargement : 12 rue de l'Exemple, 69007 Lyon, 2e étage ; livraison : 45 avenue Imaginaire, 69100 Villeurbanne, RDC et 1er étage. Horaires : prise de poste 7 h 30, sur site 8 h 00, fin souhaitée avant 17 h 00 ; stationnement autorisé à Lyon de 7 h 30 à 13 h 00 (doc 3). Exclusions : branchement du matériel informatique, transport de la baie de serveurs.</p>
<p><strong>Q2 (2 pts)</strong> – Armoire : 1,00 × 0,45 × 1,95 = 0,8775 m³, soit 6 × 0,8775 = 5,265 m³. Total : bureaux 3,5 + fauteuils 4,9 + armoires 5,265 + cartons 6,0 + photocopieur 0,6 + tables 0,8 + réfrigérateur 0,45 + divers 3,0 = 24,515 m³. Avec la marge : 24,515 × 1,10 ≈ <strong>27 m³</strong>.</p>
<p><strong>Q3 (2 pts)</strong> – Masse : 490 + 210 + 360 + 1 800 + 110 + 90 + 50 + 400 = <strong>3 510 kg</strong>. Charge disponible pour les biens dans un fourgon de 20 m³ : 1 100 − 2 × 80 − 100 = <strong>840 kg</strong>.</p>
<p><strong>Q4 (2 pts)</strong> – Volume : 27 ÷ 20 = 1,35, donc 2 chargements suffiraient. Masse : 3 510 ÷ 840 ≈ 4,2, donc <strong>au moins 5 chargements</strong> : c'est la masse qui décide (cartons d'archives). Les véhicules autorisés et disponibles sont les n° 1, 2, 3 et 7 (docs 4 et 5) ; l'équipe de 6 personnes permet 3 véhicules à 2 personnes. Solution attendue : <strong>fourgons 1, 2 et 3, deux rotations chacun</strong> = 6 chargements, capacité 6 × 840 = 5 040 kg et 120 m³. Les 120 cartons (1 800 kg) sont répartis sur tous les chargements (environ 20 par chargement) pour ne jamais dépasser 840 kg. Toute autre solution justifiée et sans surcharge est acceptée.</p>
<p><strong>Q5 (2 pts)</strong> – 110 kg dépasse 55 kg : aide mécanique ou portage à plusieurs (doc 5 ; art. R4541-9 du Code du travail). Étapes : le client a débranché l'appareil ; protection par couverture ; déplacement sur ses roulettes ou sur plateau rouleur jusqu'à l'ascenseur ; descente par l'ascenseur (110 kg + 2 personnes ≈ 270 kg, sous la limite de 630 kg) ; montée dans le fourgon à plusieurs avec sangles de portage ou rampe si disponible ; chargement debout contre la cloison avant, calé et sanglé ; à Villeurbanne, mise en place au rez-de-chaussée sur plateau rouleur.</p>
<p><strong>Q6 (2 pts)</strong> – Fourgons de 3,05 m de haut pour un portail de 3,20 m : passage possible mais marge faible (15 cm), guidage obligatoire. Véhicules 1, 2, 3 autorisés en ZFE par l'exploitation après vérification. Vigilances : rue à sens unique à Lyon (choisir l'itinéraire d'approche), stationnement autorisé seulement jusqu'à 13 h 00 (dernier chargement terminé avant), autorisation de voirie à bord et emplacements balisés, éviter les passages de hauteur limitée sur le trajet.</p>
<p><strong>Q7 (2 pts)</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Horaire</th><th>Activité</th></tr>
<tr><td>7 h 30 – 8 h 00</td><td>Prise de poste, vérification des véhicules et du matériel, trajet vers Lyon 7e</td></tr>
<tr><td>8 h 00 – 9 h 15</td><td>Protections et chargement rotation 1</td></tr>
<tr><td>9 h 15 – 9 h 40</td><td>Trajet vers Villeurbanne</td></tr>
<tr><td>9 h 40 – 10 h 40</td><td>Déchargement rotation 1</td></tr>
<tr><td>10 h 40 – 11 h 05</td><td>Retour vers Lyon 7e</td></tr>
<tr><td>11 h 05 – 12 h 20</td><td>Chargement rotation 2 (terminé avant 13 h 00)</td></tr>
<tr><td>12 h 20 – 12 h 45</td><td>Trajet vers Villeurbanne, fourgons garés dans la cour fermée</td></tr>
<tr><td>12 h 45 – 13 h 30</td><td>Pause déjeuner (5 h 15 de travail effectué : pause prise avant 6 h)</td></tr>
<tr><td>13 h 30 – 14 h 30</td><td>Déchargement rotation 2</td></tr>
<tr><td>14 h 30 – 15 h 30</td><td>Remontage et mise en place</td></tr>
<tr><td>15 h 30 – 15 h 45</td><td>Contrôle avec Mme NOVAK, signatures</td></tr>
<tr><td>15 h 45 – 16 h 15</td><td>Retour au dépôt</td></tr>
</table>
<p>Fin à 16 h 15 : l'objectif « avant 17 h 00 » est respecté, avec 45 min de marge pour les aléas. Temps de travail : 8 h 45 − 45 min = 8 h.</p>
<p><strong>Q8 (2 pts)</strong> – Exemples acceptés : TMS liés aux 120 cartons de 15 kg (diables et plateaux rouleurs, rotation des tâches) ; chute dans l'escalier du 1er étage à Villeurbanne (passage dégagé et éclairé, chaussures de sécurité, portage à deux, charges ne masquant pas la vue) ; basculement d'une armoire métallique haute (armoire vidée, sanglée sur le diable, deux personnes) ; risque routier sur les rotations (arrimage, téléphone rangé, vitesse adaptée, pause respectée).</p>
<p><strong>Q9 (2 pts)</strong> – Ralentir puis s'arrêter dès que possible en lieu sûr ; feux de détresse, gilet ; faire le tour du véhicule pour localiser le pneu en cause (dégonflement visible, objet planté, échauffement) ; contrôler la pression avec un manomètre et la comparer à la valeur du constructeur (étiquette, notice), en sachant qu'un pneu chaud donne une valeur plus élevée ; prévenir Laura MOREL ; ne pas reprendre la route avec un pneu dégonflé ou endommagé (dépannage ou roue de secours selon les consignes) ; consigner l'anomalie à la restitution du véhicule.</p>
<p><strong>Q10 (2 pts)</strong> – Arrêter la manœuvre, sécuriser l'armoire ; prévenir le chef d'équipe ; constater avec Mme NOVAK, photographier ; informer l'exploitation ; remplir la fiche d'incident ; ne promettre aucune indemnisation. Mention possible : « 17/04/2027, 13 h 50 – Livraison 45 avenue Imaginaire, Villeurbanne, RDC : armoire métallique n° 3 cabossée sur l'angle supérieur droit et peinture de l'encadrement de porte éclatée sur environ 5 cm, à la suite d'un choc lors du déchargement. Constat contradictoire, photos prises. Signatures : client / chef d'équipe. »</p>
<h3>Récapitulatif du barème</h3>
<p>10 questions × 2 points = 20 points. Dans chaque question, 1 point pour le résultat ou la décision et 1 point pour la justification (document cité, calcul posé, règle).</p>
`,
      },
      {
        title: "10.9 – Glossaire du déménagement",
        content: `
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Terme</th><th>Définition</th></tr>
<tr><td>Aide mécanique</td><td>Équipement qui réduit l'effort de manutention : diable, plateau rouleur, monte-meubles, chariot.</td></tr>
<tr><td>Amplitude</td><td>Temps entre le début et la fin de la journée de travail, pauses comprises.</td></tr>
<tr><td>Arrimage</td><td>Fixation du chargement par sangles, barres ou calage pour l'empêcher de bouger (norme NF EN 12195-1).</td></tr>
<tr><td>Autorisation de conduite</td><td>Document de l'employeur autorisant un salarié à conduire un chariot (art. R4323-55 à R4323-57).</td></tr>
<tr><td>Autorisation de voirie</td><td>Permission de la commune d'occuper la voie publique (stationnement du fourgon, monte-meubles).</td></tr>
<tr><td>B96</td><td>Mention du permis B, après une formation de 7 h, pour un ensemble jusqu'à 4 250 kg.</td></tr>
<tr><td>Barre d'arrimage</td><td>Barre réglable placée entre les parois du fourgon pour bloquer une tranche de chargement.</td></tr>
<tr><td>BE</td><td>Permis pour un ensemble véhicule B + remorque au-delà des limites du B et de la B96.</td></tr>
<tr><td>Bloc de compétences</td><td>Partie d'un diplôme qui peut être validée séparément (BC01 à BC09 pour ce CAP).</td></tr>
<tr><td>Boîte englobante</td><td>Plus petit pavé contenant un objet de forme irrégulière, utilisé pour le cubage.</td></tr>
<tr><td>Calage</td><td>Blocage d'une charge par des cales, des cartons ou d'autres meubles.</td></tr>
<tr><td>Capiton (fourgon capitonné)</td><td>Habillage intérieur rembourré des parois qui protège le mobilier.</td></tr>
<tr><td>Carton penderie</td><td>Carton haut avec tringle pour transporter des vêtements sur cintres.</td></tr>
<tr><td>CCF</td><td>Contrôle en cours de formation : évaluation de l'examen réalisée pendant la formation.</td></tr>
<tr><td>Centre de gravité</td><td>Point où s'applique le poids d'un objet ; plus il est bas, plus l'objet est stable.</td></tr>
<tr><td>Charge utile</td><td>Masse maximale transportable : PTAC moins poids à vide.</td></tr>
<tr><td>Chariot de catégorie 3</td><td>Chariot élévateur frontal en porte-à-faux de capacité ≤ 6 000 kg (recommandation R489).</td></tr>
<tr><td>Chef d'équipe</td><td>Responsable de l'équipe sur le chantier, interlocuteur du client et de l'exploitation.</td></tr>
<tr><td>Conditionnement</td><td>Emballage et protection des biens avant transport.</td></tr>
<tr><td>Constat amiable</td><td>Document rempli par les conducteurs après un accident matériel.</td></tr>
<tr><td>Couverture de déménagement</td><td>Molleton épais qui protège les meubles des chocs et rayures.</td></tr>
<tr><td>Crit'Air (vignette)</td><td>Certificat qui classe les véhicules selon leurs émissions polluantes ; utilisé dans les ZFE.</td></tr>
<tr><td>Cubage</td><td>Calcul du volume (m³) des biens à déménager.</td></tr>
<tr><td>Déclaration de valeur</td><td>Valeur des biens déclarée par le client, qui sert de base en cas d'indemnisation.</td></tr>
<tr><td>Dégerbage</td><td>Action de retirer une charge d'une pile ou d'un rack.</td></tr>
<tr><td>Devis</td><td>Proposition écrite de prix et de prestations, acceptée par le client avant la mission.</td></tr>
<tr><td>Diable</td><td>Chariot à deux roues et dossier, utilisé comme levier pour déplacer des charges.</td></tr>
<tr><td>DUERP</td><td>Document unique d'évaluation des risques professionnels, obligatoire dans l'entreprise.</td></tr>
<tr><td>Éco-conduite</td><td>Conduite souple qui réduit la consommation, les émissions et les risques.</td></tr>
<tr><td>Emménagement</td><td>Mise en place des biens dans le nouveau logement ou local.</td></tr>
<tr><td>EPI</td><td>Équipement de protection individuelle : chaussures de sécurité, gants, gilet.</td></tr>
<tr><td>Exploitation</td><td>Service qui planifie les missions, les équipes et les véhicules.</td></tr>
<tr><td>Film étirable</td><td>Film plastique qui maintient portes, tiroirs et protections.</td></tr>
<tr><td>Garde-meubles</td><td>Entrepôt où les biens sont stockés temporairement.</td></tr>
<tr><td>Gerbage</td><td>Empilage de charges ou de caisses.</td></tr>
<tr><td>Hayon</td><td>Plateforme élévatrice à l'arrière de certains véhicules.</td></tr>
<tr><td>Inventaire</td><td>Liste détaillée des biens à déménager.</td></tr>
<tr><td>Lettre de voiture</td><td>Document de transport qui accompagne le déménagement, signé au chargement et à la livraison.</td></tr>
<tr><td>Livraison</td><td>Remise des biens au client à l'adresse d'arrivée.</td></tr>
<tr><td>Maître d'apprentissage</td><td>Salarié qui forme et accompagne l'apprenti(e) dans l'entreprise.</td></tr>
<tr><td>Manutention</td><td>Ensemble des opérations de déplacement des charges.</td></tr>
<tr><td>Monte-meubles</td><td>Élévateur à plateau monté sur remorque pour passer les meubles par une fenêtre ou un balcon.</td></tr>
<tr><td>Ordre de mission</td><td>Document qui décrit la mission : client, adresses, date, équipe, prestations.</td></tr>
<tr><td>Papier bulle</td><td>Film à bulles d'air qui protège les objets fragiles.</td></tr>
<tr><td>Plan de chargement</td><td>Organisation des biens dans le véhicule : lourd en bas et vers l'avant, par tranches.</td></tr>
<tr><td>Plaque de charge</td><td>Plaque du chariot indiquant sa capacité selon la hauteur et le centre de charge.</td></tr>
<tr><td>Plateau rouleur</td><td>Petite plateforme à roulettes pour déplacer une charge au sol.</td></tr>
<tr><td>Poids à vide</td><td>Masse du véhicule sans chargement.</td></tr>
<tr><td>Portage</td><td>Transport d'une charge à la main ou à l'aide de sangles de portage.</td></tr>
<tr><td>PRAP</td><td>Prévention des risques liés à l'activité physique.</td></tr>
<tr><td>PSE</td><td>Prévention-santé-environnement, enseignement du CAP.</td></tr>
<tr><td>PTAC</td><td>Poids total autorisé en charge : véhicule + chargement + occupants (3 500 kg maximum avec le permis B).</td></tr>
<tr><td>Remorque bâchée</td><td>Remorque couverte d'une bâche, attelée au fourgon.</td></tr>
<tr><td>Réserves</td><td>Observations écrites et précises sur un dommage ou un manquant, portées à la livraison.</td></tr>
<tr><td>Rotation</td><td>Aller-retour d'un véhicule entre le lieu de chargement et le lieu de livraison.</td></tr>
<tr><td>RSE</td><td>Responsabilité sociétale des entreprises : environnement, social, éthique.</td></tr>
<tr><td>Sangle à cliquet</td><td>Sangle tendue par un mécanisme à cliquet pour arrimer une charge.</td></tr>
<tr><td>Sangle de portage</td><td>Sangle passée sous un meuble pour le porter à deux en limitant l'effort.</td></tr>
<tr><td>Self-stockage</td><td>Location de box de stockage accessibles au client.</td></tr>
<tr><td>SST</td><td>Sauveteur secouriste du travail.</td></tr>
<tr><td>Tapis antiglisse</td><td>Tapis qui augmente le frottement entre la charge et le plancher.</td></tr>
<tr><td>TMS</td><td>Troubles musculo-squelettiques (dos, épaules, poignets, genoux).</td></tr>
<tr><td>Tranche de chargement</td><td>Couche verticale de biens, calée et arrimée avant la suivante.</td></tr>
<tr><td>VAE</td><td>Validation des acquis de l'expérience, autre voie d'accès au diplôme.</td></tr>
<tr><td>Visiteur-métreur</td><td>Professionnel qui visite le logement, réalise l'inventaire et le cubage.</td></tr>
<tr><td>VUL</td><td>Véhicule utilitaire léger, de PTAC ≤ 3,5 t.</td></tr>
<tr><td>ZFE</td><td>Zone à faibles émissions : zone où la circulation de certains véhicules est limitée.</td></tr>
</table>
`,
      },
    ],
  },
];

