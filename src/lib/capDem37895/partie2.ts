import type { CourseChapter } from "../courseContent";

export const CAPDEM37895_PARTIE2: CourseChapter[] = [
  {
    title: "Chapitre 3 – BC01 (2/2) : itinéraire, temps de service, incidents et dysfonctionnements",
    description:
      "Ce chapitre termine le bloc BC01 « Analyse d'une situation professionnelle ». Il apprend à l'apprenti(e) à déterminer un itinéraire adapté à un véhicule utilitaire léger (VUL) chargé, en tenant compte de la hauteur, du gabarit, des zones à faibles émissions, des centres-villes et du stationnement. Il explique comment modifier un itinéraire en cours de route et qui prévenir. Il présente les règles de base du temps de travail (durée légale, repos, pauses, durées maximales) et la convention collective applicable au transport routier. Il montre comment organiser une journée type et calculer un temps de trajet. Il détaille la conduite à tenir face à un incident, un accident de la route ou un dommage sur un bien du client. Enfin, il apprend à repérer, localiser et signaler un dysfonctionnement du véhicule ou du matériel de levage. Un quiz et un cas pratique corrigé sur le fil rouge MÉRIDIA DÉMÉNAGEMENTS terminent le chapitre.",
    sections: [
      {
        title: "3.1 – Déterminer l'itinéraire : les outils et la méthode",
        content: `
<h3>Pourquoi préparer l'itinéraire avant de partir ?</h3>
<p>Un déménagement réussi commence avant le premier carton. Le chauffeur-déménageur qui part « au feeling » prend trois risques : arriver en retard chez le client, engager le fourgon dans une rue où il ne passe pas, et perdre du temps à chercher une place pour stationner. Chacun de ces risques coûte de l'argent à l'entreprise et abîme l'image de l'équipe auprès du client.</p>
<p>Dans le référentiel du CAP Déménageur sur VUL, « déterminer l'itinéraire » fait partie du bloc BC01 (Analyse d'une situation professionnelle). À l'épreuve EP1, on peut vous demander de choisir un trajet, de justifier vos choix et de calculer une durée. Sur le terrain, chez MÉRIDIA DÉMÉNAGEMENTS, c'est Laura MOREL, l'exploitante planning, qui prépare la feuille de route ; mais c'est l'équipe qui la vérifie et qui l'adapte.</p>

<h3>Les outils disponibles</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Outil</th><th>Ce qu'il apporte</th><th>Ses limites</th></tr>
<tr><td>Carte routière papier (atlas, carte départementale)</td><td>Vue d'ensemble, fonctionne sans réseau ni batterie, utile pour trouver une alternative</td><td>Pas d'information en temps réel (travaux, bouchons), peut être ancienne</td></tr>
<tr><td>Plan de ville</td><td>Repérer les sens interdits, les rues piétonnes, les places, les accès</td><td>Ne signale pas toujours les hauteurs limitées</td></tr>
<tr><td>GPS « voiture » ou application de navigation sur smartphone</td><td>Calcul rapide, trafic en temps réel, recalcul automatique</td><td>Ignore souvent la hauteur et le poids du véhicule : peut envoyer un fourgon sous un pont bas</td></tr>
<tr><td>GPS ou application paramétrable « utilitaire / camion »</td><td>Prend en compte la hauteur, la largeur, la longueur, le poids saisis</td><td>Les données doivent être saisies correctement ; la base de données peut être incomplète</td></tr>
<tr><td>Sites d'information routière officiels</td><td>Travaux, fermetures, conditions de circulation, alertes météo</td><td>À consulter avant le départ, pas en conduisant</td></tr>
<tr><td>Vue des rues (imagerie en ligne)</td><td>Voir l'entrée de l'immeuble, la largeur de la rue, les places de livraison</td><td>Les images peuvent dater de plusieurs années</td></tr>
<tr><td>Fiche de visite technique du métreur</td><td>Informations réelles relevées sur place : accès, étage, ascenseur, stationnement</td><td>Dépend de la qualité de la visite</td></tr>
</table>

<h3>La méthode en 6 étapes</h3>
<ol>
<li><strong>Relever les adresses exactes</strong> de chargement et de livraison (numéro, rue, code postal, bâtiment, code d'accès, étage) sur l'ordre de mission ou la lettre de voiture.</li>
<li><strong>Relever les caractéristiques du véhicule</strong> : hauteur réelle (avec galerie ou caisse surélevée), largeur avec rétroviseurs, longueur, poids total autorisé en charge (PTAC), présence d'une remorque ou d'un monte-meubles attelé.</li>
<li><strong>Tracer un itinéraire principal</strong> avec l'outil adapté, en privilégiant les axes larges (autoroutes, voies rapides, boulevards).</li>
<li><strong>Vérifier les points sensibles</strong> : ponts et passages souterrains, tunnels, rues étroites, centres historiques, zones à faibles émissions, limitations de tonnage.</li>
<li><strong>Prévoir un itinéraire de secours</strong> pour la partie la plus risquée du trajet (bouchon habituel, travaux annoncés).</li>
<li><strong>Calculer le temps de trajet</strong> et l'intégrer au planning de la journée (voir section 3.5).</li>
</ol>

<h3>Fiche méthode : lire la feuille de route</h3>
<p>Une feuille de route complète comporte au minimum : le nom du client et son numéro de téléphone, les adresses, les horaires de rendez-vous, le volume estimé (en m³), le véhicule affecté, l'équipe, les contraintes d'accès (étage, ascenseur, portage, distance de portage), l'itinéraire conseillé et les autorisations obtenues (stationnement). Si une information manque, l'apprenti(e) la signale au chef d'équipe avant le départ, pas en arrivant chez le client.</p>

<h4>Exemple fil rouge</h4>
<p>Famille DURAND, déménagement de Lyon 3e vers Annecy. Laura MOREL a prévu l'itinéraire par l'autoroute. Julien FAVRE, chef d'équipe, vérifie avec l'apprenti(e) : le fourgon de 20 m³ est attelé à la remorque bâchée de 750 kg ; l'ensemble reste dans la catégorie du permis B si le poids total de l'ensemble ne dépasse pas les limites prévues (voir chapitre sur la compatibilité véhicule / attelage / chargement). Ils repèrent aussi qu'à Annecy la rue du client est en sens unique, ce qui impose d'arriver par le nord.</p>
`,
      },
      {
        title: "3.2 – Les contraintes propres au VUL : hauteur, gabarit, ZFE, centres-villes",
        content: `
<h3>La hauteur et le gabarit</h3>
<p>Un fourgon capitonné de 20 m³ est bien plus haut qu'une voiture. Selon le modèle et l'éventuelle caisse rapportée, il peut dépasser 3 mètres. Or de nombreux parkings souterrains, passages sous voie ferrée ou porches d'immeubles sont limités à des hauteurs bien inférieures. Un choc contre un pont ou un porche peut arracher le toit de la caisse, blesser l'équipe et endommager l'ouvrage.</p>
<p><strong>Règle d'or :</strong> connaître la hauteur réelle de son véhicule. Chez MÉRIDIA DÉMÉNAGEMENTS, une étiquette indiquant la hauteur, la largeur et le poids est collée au tableau de bord de chaque fourgon. Si l'étiquette manque, on mesure et on la refait.</p>

<h4>Les panneaux à connaître</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Panneau</th><th>Signification</th><th>Réflexe</th></tr>
<tr><td>B10a</td><td>Accès interdit aux véhicules dont la longueur dépasse le nombre indiqué</td><td>Comparer avec la longueur du véhicule (avec remorque)</td></tr>
<tr><td>B11</td><td>Accès interdit aux véhicules dont la largeur dépasse le nombre indiqué</td><td>Penser aux rétroviseurs</td></tr>
<tr><td>B12</td><td>Accès interdit aux véhicules dont la hauteur dépasse le nombre indiqué</td><td>Comparer avec la hauteur réelle, chargement compris</td></tr>
<tr><td>B13</td><td>Accès interdit aux véhicules dont le poids total dépasse le nombre indiqué</td><td>Comparer avec le PTAC ou le poids réel</td></tr>
<tr><td>A3 / A3a / A3b</td><td>Chaussée rétrécie</td><td>Ralentir, anticiper le croisement</td></tr>
<tr><td>Panneaux de zone (zone piétonne, zone de rencontre)</td><td>Circulation limitée ou réservée</td><td>Vérifier les horaires de livraison autorisés</td></tr>
</table>
<p>En cas de doute devant un pont ou un porche : <strong>on s'arrête, on descend, on vérifie</strong>. Un équipier guide la manœuvre à l'extérieur, en restant visible dans le rétroviseur. Il vaut mieux faire demi-tour que forcer le passage.</p>

<h3>Les zones à faibles émissions (ZFE) et la vignette Crit'Air</h3>
<p>Plusieurs grandes agglomérations françaises ont mis en place des zones à faibles émissions mobilité (ZFE-m). Dans ces zones, la circulation de certains véhicules est limitée selon leur niveau de pollution, identifié par le certificat qualité de l'air, appelé vignette <strong>Crit'Air</strong>. La vignette est collée sur le pare-brise ; elle se commande uniquement sur le site officiel de l'État (certificat-air.gouv.fr).</p>
<p>La Métropole de Lyon a créé une ZFE. Les catégories de véhicules concernés, les classes Crit'Air autorisées, le périmètre, les horaires et les dérogations ont évolué depuis sa création et peuvent encore changer. <strong>Règles en vigueur à vérifier sur le site de la Métropole de Lyon</strong> avant chaque mission ; même chose pour Grenoble ou toute autre agglomération de destination, qui fixent leurs propres règles.</p>
<h4>Ce que l'apprenti(e) doit savoir faire</h4>
<ul>
<li>Lire la classe Crit'Air du véhicule (pastille sur le pare-brise).</li>
<li>Savoir si l'adresse de chargement ou de livraison se trouve dans le périmètre d'une ZFE.</li>
<li>Vérifier, avec l'exploitation, que le véhicule affecté est autorisé à y circuler à l'heure prévue.</li>
<li>Signaler l'absence de vignette : circuler sans vignette dans une ZFE expose à une amende.</li>
</ul>

<h3>Les centres-villes</h3>
<p>Les centres anciens (Vieux-Lyon, Croix-Rousse, vieille ville d'Annecy ou de Chambéry) cumulent les difficultés : rues étroites, pavés, bornes rétractables, zones piétonnes, horaires de livraison limités, forte présence de piétons et de cyclistes. Avant d'y entrer, on vérifie :</p>
<ul>
<li>les horaires de livraison autorisés et l'éventuelle autorisation d'accès (badge, appel à la police municipale pour abaisser une borne) ;</li>
<li>la possibilité de faire demi-tour ou de ressortir sans marche arrière longue ;</li>
<li>la distance de portage si le fourgon ne peut pas s'approcher de la porte (à anticiper : plus de personnel, diable, chariot).</li>
</ul>

<h3>Le stationnement et l'autorisation d'occupation de voirie</h3>
<p>Pour charger ou décharger, le fourgon doit stationner au plus près de l'entrée. Sur la voie publique, cela suppose souvent d'occuper des places de stationnement, une partie du trottoir ou d'installer un monte-meubles. Cette occupation n'est pas libre : il faut demander à la <strong>mairie</strong> (ou à la métropole selon l'organisation locale) une <strong>autorisation de stationnement</strong> ou un <strong>arrêté municipal d'occupation temporaire du domaine public / de la voirie</strong>.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Qui ?</th><th>Points d'attention</th></tr>
<tr><td>Identifier le besoin (nombre de places, durée, monte-meubles)</td><td>Visiteur-métreur (Karim BENSALAH)</td><td>Le noter sur la fiche de visite</td></tr>
<tr><td>Déposer la demande auprès de la mairie</td><td>Exploitation (Laura MOREL) ou le client selon le contrat</td><td>Délai d'instruction variable selon la commune : demander tôt ; une redevance peut être demandée</td></tr>
<tr><td>Recevoir l'arrêté ou l'autorisation</td><td>Exploitation</td><td>Vérifier date, horaires, adresse, emplacement</td></tr>
<tr><td>Installer la signalisation (panneaux d'interdiction temporaire)</td><td>Équipe ou exploitation selon les consignes de la commune</td><td>Respecter le délai d'affichage préalable imposé par l'arrêté</td></tr>
<tr><td>Avoir l'arrêté à bord le jour J</td><td>Chef d'équipe</td><td>Le présenter en cas de contrôle ou de conflit avec un riverain</td></tr>
</table>
<p><strong>Attention :</strong> les délais, formulaires et tarifs sont propres à chaque commune ; ils se consultent sur le site de la mairie concernée. On n'invente jamais un délai au client : on lui donne celui indiqué par la commune.</p>
`,
      },
      {
        title: "3.3 – Modifier l'itinéraire en cours de mission",
        content: `
<h3>Les causes fréquentes de modification</h3>
<ul>
<li><strong>Travaux</strong> : route barrée, déviation, voie rétrécie.</li>
<li><strong>Accident</strong> sur le trajet : bouchon important, route fermée par les secours.</li>
<li><strong>Météo</strong> : neige, verglas, brouillard, vent fort (un fourgon haut et peu chargé est sensible au vent latéral), orages et inondations.</li>
<li><strong>Événement local</strong> : marché, manifestation, course cycliste, rue fermée.</li>
<li><strong>Contrainte découverte sur place</strong> : pont plus bas que prévu, rue en travaux, emplacement de stationnement occupé.</li>
<li><strong>Demande du client</strong> : changement d'adresse de livraison, livraison partielle au garde-meubles.</li>
</ul>

<h3>La conduite à tenir</h3>
<ol>
<li><strong>S'arrêter en sécurité</strong> avant de consulter la carte ou le GPS. Le conducteur ne manipule pas son téléphone en roulant : le téléphone tenu en main est interdit au volant, et l'usage d'oreillettes ou de casque aussi. C'est le passager (chef d'équipe ou équipier) qui consulte et guide.</li>
<li><strong>Évaluer l'alternative</strong> : nouvelle route compatible avec la hauteur et le poids du véhicule, nouvelle durée, éventuelle ZFE traversée.</li>
<li><strong>Informer l'exploitation</strong> (Laura MOREL) : elle peut avoir des informations, décaler une autre mission ou prévenir une autre équipe.</li>
<li><strong>Informer le client</strong> du retard prévisible, avec une nouvelle heure d'arrivée réaliste. Un client prévenu tôt accepte bien mieux un retard.</li>
<li><strong>Noter la modification</strong> sur la feuille de route (heure, motif, nouvel itinéraire, durée supplémentaire). Ces informations servent à la facturation éventuelle et au retour d'expérience.</li>
</ol>

<h3>Fiche méthode : le message au client</h3>
<p>Un message clair contient : qui appelle, la raison, la nouvelle heure, et ce que le client doit éventuellement faire.</p>
<p><em>« Bonjour Madame DURAND, Julien FAVRE de MÉRIDIA DÉMÉNAGEMENTS. L'autoroute est fermée suite à un accident ; nous prenons la déviation par la nationale. Nous arriverons vers 14 h 30 au lieu de 13 h 45. L'emplacement réservé devant chez vous reste valable jusqu'à 18 h, il n'y a rien à changer de votre côté. Je vous rappelle si l'heure évolue. »</em></p>

<h3>Météo : adapter la conduite et parfois reporter</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Adaptation</th></tr>
<tr><td>Pluie</td><td>Réduire la vitesse (les limitations sont abaissées par temps de pluie sur autoroute et routes à chaussées séparées), augmenter les distances de sécurité ; protéger les biens lors du chargement (bâches, couvertures)</td></tr>
<tr><td>Neige, verglas</td><td>Vérifier les obligations d'équipements hivernaux en zone de montagne (pneus hiver ou chaînes selon la réglementation et la période) : à vérifier pour les départements traversés (Isère, Savoie, Haute-Savoie) ; décision de report par l'exploitation si nécessaire</td></tr>
<tr><td>Vent fort</td><td>Ralentir, tenir fermement le volant, attention en sortie de tunnel et sur les viaducs ; pas de monte-meubles déployé par vent fort (respecter la notice du fabricant)</td></tr>
<tr><td>Brouillard</td><td>Feux de croisement, feux de brouillard arrière selon la visibilité, vitesse réduite</td></tr>
</table>
<p>La décision de reporter un déménagement pour raison météo appartient à l'entreprise, en lien avec le client. L'apprenti(e) n'a pas à décider seul(e), mais doit faire remonter l'information.</p>

<h3>Ce qu'il ne faut pas faire</h3>
<ul>
<li>Suivre aveuglément le GPS dans une rue inconnue sans vérifier les panneaux.</li>
<li>Couper par un chemin agricole ou une voie interdite aux véhicules de plus de tel tonnage.</li>
<li>« Rattraper » le retard en dépassant les vitesses autorisées : le risque routier est la première cause de mortalité au travail en France.</li>
<li>Laisser le client sans nouvelles.</li>
</ul>
`,
      },
      {
        title: "3.4 – Temps de service et durée du travail",
        content: `
<h3>Les notions de base</h3>
<p>Le temps de travail effectif est le temps pendant lequel le salarié est à la disposition de l'employeur et se conforme à ses directives, sans pouvoir vaquer librement à ses occupations. Pour un déménageur, cela comprend la conduite, le chargement, le déchargement, l'emballage, le montage et démontage, mais aussi les temps d'attente imposés (attendre les clés, attendre l'ascenseur réservé).</p>
<p>Dans le transport routier, on parle aussi de <strong>temps de service</strong> pour les personnels roulants : il regroupe la conduite, les autres travaux (manutention, chargement...) et certains temps de disponibilité. Des règles particulières, fixées par décret et par la convention collective, s'appliquent à ces personnels. Elles sont complexes : l'apprenti(e) doit connaître les principes et savoir où trouver l'information (service RH, exploitation, Légifrance).</p>

<h3>Les repères du Code du travail (règles générales)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Règle</th><th>Repère général</th><th>Commentaire</th></tr>
<tr><td>Durée légale</td><td>35 heures par semaine</td><td>Au-delà : heures supplémentaires, majorées</td></tr>
<tr><td>Repos quotidien</td><td>11 heures consécutives minimum</td><td>Entre la fin d'une journée et le début de la suivante</td></tr>
<tr><td>Pause</td><td>20 minutes minimum dès que le temps de travail quotidien atteint 6 heures</td><td>Une convention peut prévoir plus favorable</td></tr>
<tr><td>Durée maximale quotidienne</td><td>10 heures (dérogations possibles dans des cas prévus)</td><td>Les secteurs comme le transport ont des règles spécifiques</td></tr>
<tr><td>Durée maximale hebdomadaire</td><td>48 heures sur une même semaine ; 44 heures en moyenne sur 12 semaines consécutives</td><td>Dérogations encadrées</td></tr>
<tr><td>Repos hebdomadaire</td><td>24 heures, auxquelles s'ajoutent les 11 heures de repos quotidien</td><td>En principe le dimanche, sauf dérogations</td></tr>
</table>

<h3>Le cas de l'apprenti(e) mineur(e)</h3>
<p>Un apprenti de moins de 18 ans bénéficie d'une protection renforcée : en principe pas plus de 8 heures par jour ni plus de 35 heures par semaine, une pause d'au moins 30 minutes dès que le travail atteint 4 h 30, un repos quotidien plus long (12 heures consécutives, 14 heures avant 16 ans) et une interdiction de principe du travail de nuit. Des dérogations très encadrées existent. Le temps passé au CFA compte comme du temps de travail. Pour le détail et les mises à jour, la référence est service-public.fr et le Code du travail sur Légifrance.</p>

<h3>La convention collective du transport</h3>
<p>Les entreprises de déménagement relèvent en général de la <strong>convention collective nationale des transports routiers et activités auxiliaires du transport</strong> (IDCC 16). Elle comporte des dispositions propres au déménagement (classifications des emplois, rémunérations minimales, frais de déplacement, organisation du travail...). Son texte à jour est consultable gratuitement sur Légifrance. L'employeur doit indiquer la convention applicable sur le bulletin de paie.</p>
<p>L'apprenti(e) n'a pas à connaître les articles par cœur. En revanche, il ou elle doit savoir :</p>
<ul>
<li>retrouver le nom et l'IDCC de la convention sur son bulletin de paie ou son contrat ;</li>
<li>consulter le texte sur Légifrance ou demander à l'employeur ;</li>
<li>savoir que les accords d'entreprise peuvent compléter la convention.</li>
</ul>

<h3>Enregistrer son temps de travail</h3>
<p>L'employeur doit pouvoir décompter la durée du travail. Pour les équipes de déménagement, cela passe souvent par :</p>
<ul>
<li>une <strong>feuille de pointage</strong> ou un <strong>relevé journalier</strong> (heure de prise de poste au dépôt, heure de fin, pauses) ;</li>
<li>une application sur smartphone ou tablette remplie par le chef d'équipe ;</li>
<li>pour les véhicules qui en sont équipés, le <strong>chronotachygraphe</strong>. Les VUL de PTAC inférieur ou égal à 3,5 tonnes utilisés en transport national n'y sont en principe pas soumis ; la réglementation européenne (Paquet mobilité) a étendu certaines obligations à des VUL de plus de 2,5 tonnes effectuant du transport international pour compte d'autrui : à vérifier avec l'exploitation pour toute mission hors de France.</li>
</ul>
<p>Le relevé doit être <strong>exact</strong> : on note l'heure réelle, même en cas de dépassement. Un relevé faux pose un problème de sécurité (fatigue non détectée) et un problème juridique pour l'entreprise comme pour le salarié.</p>

<h3>Fatigue et sécurité</h3>
<p>Le déménagement est un métier physique. Après six heures de portage, la vigilance au volant baisse. Signes d'alerte : bâillements, paupières lourdes, difficulté à maintenir une trajectoire, oubli des derniers kilomètres. Réaction : s'arrêter dès que possible, faire une pause, éventuellement une courte sieste, et confier le volant à un collègue reposé si l'organisation le permet. On ne compense jamais la fatigue par le café ou les boissons énergisantes. L'alcool est strictement incompatible avec la conduite et le port de charges.</p>
`,
      },
      {
        title: "3.5 – Organiser une journée type et calculer un temps de trajet",
        content: `
<h3>La formule de base</h3>
<p>Le temps de trajet se calcule avec la relation entre distance, vitesse et durée :</p>
<p><strong>Durée = Distance ÷ Vitesse moyenne</strong> (avec la distance en km et la vitesse en km/h, la durée est en heures).</p>
<p>Pour convertir une partie décimale d'heure en minutes : on multiplie par 60. Exemple : 1,25 h = 1 h + 0,25 × 60 = 1 h 15 min.</p>
<p><strong>Attention :</strong> la vitesse moyenne n'est pas la vitesse maximale autorisée. Un fourgon chargé sur autoroute roule rarement à la vitesse maximale tout le trajet ; en ville, la vitesse moyenne peut tomber à 15 ou 20 km/h. On utilise des vitesses moyennes réalistes, données par l'entreprise ou par l'outil de navigation.</p>

<h3>Exemples chiffrés</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Trajet (fictif, distances arrondies)</th><th>Distance</th><th>Vitesse moyenne retenue</th><th>Calcul</th><th>Durée</th></tr>
<tr><td>Dépôt Vénissieux → Lyon 3e</td><td>9 km</td><td>18 km/h (ville)</td><td>9 ÷ 18 = 0,5 h</td><td>30 min</td></tr>
<tr><td>Lyon 3e → Annecy (autoroute)</td><td>150 km</td><td>90 km/h</td><td>150 ÷ 90 = 1,67 h</td><td>1 h 40 min environ</td></tr>
<tr><td>Vénissieux → Saint-Étienne</td><td>60 km</td><td>75 km/h</td><td>60 ÷ 75 = 0,8 h</td><td>48 min</td></tr>
<tr><td>Garde-meubles Saint-Priest → Villeurbanne</td><td>14 km</td><td>28 km/h</td><td>14 ÷ 28 = 0,5 h</td><td>30 min</td></tr>
</table>
<p>On ajoute ensuite une <strong>marge de sécurité</strong> (bouchons, pause, ravitaillement), par exemple 10 à 20 % selon l'heure et la saison, selon les habitudes de l'entreprise.</p>

<h3>Construire une journée type</h3>
<p>Exemple fil rouge : déménagement de la famille DURAND, de Lyon 3e (3e étage avec ascenseur) vers Annecy (maison), volume 28 m³, fourgon 20 m³ + remorque, équipe de 3 (Julien FAVRE, un déménageur, l'apprenti(e)).</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Horaire</th><th>Activité</th><th>Durée</th></tr>
<tr><td>7 h 00</td><td>Prise de poste au dépôt de Vénissieux, contrôle du véhicule et de l'attelage, chargement du matériel (couvertures, cartons, sangles, outillage)</td><td>30 min</td></tr>
<tr><td>7 h 30</td><td>Trajet dépôt → Lyon 3e</td><td>30 min</td></tr>
<tr><td>8 h 00</td><td>Accueil client, état des lieux, protection des locaux, réservation ascenseur confirmée</td><td>20 min</td></tr>
<tr><td>8 h 20</td><td>Démontage, emballage des derniers objets, chargement</td><td>3 h 10</td></tr>
<tr><td>11 h 30</td><td>Vérification finale des pièces vides, signature des documents de chargement</td><td>15 min</td></tr>
<tr><td>11 h 45</td><td>Pause repas</td><td>45 min</td></tr>
<tr><td>12 h 30</td><td>Trajet Lyon 3e → Annecy (1 h 40 + marge)</td><td>2 h 00</td></tr>
<tr><td>14 h 30</td><td>Déchargement, remontage, mise en place</td><td>2 h 45</td></tr>
<tr><td>17 h 15</td><td>Contrôle avec le client, signature de la lettre de voiture / déclaration de fin de travaux</td><td>15 min</td></tr>
<tr><td>17 h 30</td><td>Retour Annecy → Vénissieux</td><td>1 h 50</td></tr>
<tr><td>19 h 20</td><td>Déchargement du matériel, rangement, fin de poste</td><td>20 min</td></tr>
</table>
<p><strong>Analyse :</strong> de 7 h 00 à 19 h 40, l'amplitude est de 12 h 40. En retirant la pause de 45 min, il reste 11 h 55 de présence au travail. Ce planning dépasse le repère général de 10 heures de travail par jour : il ne peut être tenu que si la réglementation spécifique au transport et la convention collective le permettent, et il est <strong>interdit pour un apprenti mineur</strong> (8 h par jour au maximum, sauf dérogation). La solution peut être de répartir sur deux jours, d'ajouter un équipier pour raccourcir le chargement, ou de faire revenir l'équipe en fin de journée avec un autre conducteur. C'est exactement ce type de raisonnement qu'on attend à l'épreuve EP1.</p>

<h3>Check-list de la journée</h3>
<ul>
<li>Heure de prise de poste et de fin réalistes.</li>
<li>Pauses prévues et respectées.</li>
<li>Repos quotidien respecté avec la journée suivante.</li>
<li>Temps de trajet calculés avec marge.</li>
<li>Autorisations de stationnement couvrant les horaires prévus.</li>
<li>Ascenseur réservé aux bonnes heures.</li>
</ul>
`,
      },
      {
        title: "3.6 – Gérer un incident ou un accident de la route",
        content: `
<h3>Incident ou accident : de quoi parle-t-on ?</h3>
<p>Un <strong>incident</strong> est un événement qui perturbe la mission sans dommage grave : crevaison, panne, rétroviseur accroché, porte de caisse mal fermée, retard important. Un <strong>accident</strong> entraîne des dommages matériels et/ou corporels : collision, chute d'un équipier, renversement d'un piéton, chute d'une charge.</p>

<h3>Le réflexe « Protéger – Alerter – Secourir »</h3>
<p>Ce réflexe, enseigné en sauveteur secouriste du travail (SST) et en prévention-santé-environnement, s'applique à toute situation d'accident.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Actions concrètes avec un fourgon</th></tr>
<tr><td><strong>Protéger</strong></td><td>Allumer les feux de détresse ; arrêter le véhicule hors de la circulation si possible ; enfiler le gilet de haute visibilité avant de descendre ; placer le triangle de présignalisation en amont (gilet et triangle doivent être à bord) ; faire évacuer les occupants derrière les glissières ; couper le contact ; ne pas fumer</td></tr>
<tr><td><strong>Alerter</strong></td><td>Appeler le 15 (SAMU), le 17 (police ou gendarmerie), le 18 (pompiers) ou le 112 (numéro d'urgence européen) ; 114 par SMS pour les personnes sourdes, malentendantes ou ne pouvant pas parler ; sur autoroute, utiliser une borne d'appel d'urgence si elle est accessible sans danger ; donner le lieu précis (route, sens, point de repère), la nature de l'accident, le nombre et l'état des victimes, les dangers (fuite, feu)</td></tr>
<tr><td><strong>Secourir</strong></td><td>Appliquer les gestes appris (SST) dans la limite de sa formation ; ne pas déplacer un blessé sauf danger vital et immédiat ; rester auprès de la victime, la couvrir, lui parler ; ne rien lui donner à boire</td></tr>
</table>

<h3>Prévenir l'entreprise</h3>
<p>Une fois la situation sécurisée et les secours alertés, le chef d'équipe prévient l'exploitation. L'entreprise doit organiser la suite : dépannage, véhicule de remplacement, nouvelle équipe, information du client, déclaration à l'assurance. Un accident survenu à un salarié pendant le travail ou le trajet doit aussi être signalé à l'employeur, qui fait les démarches d'accident du travail auprès de l'Assurance maladie (les délais et formulaires sont indiqués sur ameli.fr).</p>

<h3>Le constat amiable</h3>
<p>En cas de collision matérielle avec un autre véhicule, on remplit un <strong>constat amiable d'accident automobile</strong>. Chaque fourgon de MÉRIDIA DÉMÉNAGEMENTS en a un exemplaire dans la pochette des documents de bord, avec l'attestation d'assurance. Il existe aussi une version électronique (e-constat) via application.</p>
<h4>Fiche méthode : remplir le constat</h4>
<ol>
<li>Un seul constat pour les deux véhicules ; chaque conducteur remplit sa colonne (A ou B).</li>
<li>Date, heure, lieu précis, blessés éventuels, témoins (noms et coordonnées).</li>
<li>Identité du conducteur, du véhicule (immatriculation), de la société d'assurance (nom, numéro de contrat : voir l'attestation).</li>
<li>Cocher les cases de circonstances qui correspondent à la situation, puis indiquer le <strong>nombre de cases cochées</strong>.</li>
<li>Faire un croquis clair : voies, sens de circulation, position des véhicules au moment du choc, panneaux.</li>
<li>Indiquer le point de choc initial et les dégâts apparents.</li>
<li>Relire avant de signer. On ne signe pas ce qu'on ne comprend pas ou ce avec quoi on n'est pas d'accord : on peut écrire ses observations dans la case prévue.</li>
<li>Chaque conducteur garde un exemplaire ; on ne modifie rien après signature.</li>
<li>Le constat est transmis à l'employeur, qui le transmet à son assureur dans le délai prévu par le contrat d'assurance.</li>
</ol>
<p>Les salariés n'ont pas à reconnaître une responsabilité oralement sur place : on décrit des faits, on ne commente pas.</p>

<h3>Les incidents courants et leur gestion</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Incident</th><th>Conduite à tenir</th></tr>
<tr><td>Crevaison</td><td>Se garer en sécurité, gilet et triangle, prévenir l'exploitation ; changer la roue seulement si c'est possible sans danger et si l'on y est formé, sinon appeler l'assistance</td></tr>
<tr><td>Panne moteur</td><td>Feux de détresse, véhicule hors de la circulation, assistance (numéro sur la carte de l'assureur ou du loueur), information de l'exploitation et du client</td></tr>
<tr><td>Choc léger sur un élément fixe (poteau, mur)</td><td>Photos, mesures, informer l'exploitation ; si un bien public ou privé est endommagé, laisser ses coordonnées et prévenir le propriétaire ou la mairie</td></tr>
<tr><td>Blessure d'un équipier (coupure, entorse)</td><td>Premiers secours, trousse de secours du véhicule, appel du 15 si besoin, information du chef d'équipe et de l'employeur</td></tr>
<tr><td>Charge qui bouge pendant le trajet</td><td>S'arrêter dès que possible, contrôler et refaire l'arrimage, vérifier l'état des biens</td></tr>
</table>
`,
      },
      {
        title: "3.7 – Casse ou perte d'un bien : réserves, déclaration de sinistre, déclaration de valeur",
        content: `
<h3>Un risque inhérent au métier</h3>
<p>Même avec un emballage soigné, un objet peut être cassé, rayé ou perdu. La manière dont l'équipe réagit fait toute la différence : un dommage bien constaté et bien déclaré est réglé plus vite, et le client garde confiance. Un dommage caché ou nié crée un litige.</p>

<h3>La déclaration de valeur</h3>
<p>Avant le déménagement, le client remplit généralement une <strong>déclaration de valeur</strong>. Elle indique la valeur globale du mobilier, et souvent la liste des objets dont la valeur dépasse un certain montant (objets de valeur, œuvres d'art, instruments de musique). Cette déclaration sert de base à l'indemnisation en cas de dommage, dans les limites prévues par le contrat et les conditions générales de l'entreprise.</p>
<p>Le déménageur ne fixe pas lui-même la valeur des biens : c'est le client qui la déclare. L'apprenti(e) doit savoir que ce document existe, où il se trouve dans le dossier, et qu'un objet de grande valeur non déclaré peut être indemnisé de façon limitée selon les conditions du contrat.</p>

<h3>Les réserves</h3>
<p>À la livraison, le client signe un document (lettre de voiture, bon de livraison ou déclaration de fin de travaux selon l'entreprise). Il peut y porter des <strong>réserves</strong> : la description précise des dommages ou des manquants constatés.</p>
<h4>Une réserve utile est une réserve précise</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Réserve imprécise (à éviter)</th><th>Réserve précise (à encourager)</th></tr>
<tr><td>« Sous réserve de déballage »</td><td>« Commode en chêne du salon : éclat de 3 cm sur l'angle avant gauche du plateau »</td></tr>
<tr><td>« Meubles abîmés »</td><td>« Carton n° 14 (vaisselle cuisine) : 2 assiettes plates cassées »</td></tr>
<tr><td>« Il manque des choses »</td><td>« Sachet de visserie du lit enfant non retrouvé »</td></tr>
</table>
<p>L'équipe ne refuse jamais au client le droit d'écrire des réserves, et ne lui conseille pas de « ne rien écrire pour aller plus vite ». Au contraire, si l'équipe a elle-même constaté un dommage, le chef d'équipe le signale et le fait noter.</p>

<h3>Les délais de réclamation</h3>
<p>Après la livraison, le client peut encore découvrir un dommage en déballant ses cartons. Les <strong>délais et la forme de la réclamation</strong> (par exemple par lettre recommandée) sont fixés par les <strong>conditions générales de vente et le contrat de déménagement</strong> remis au client, dans le respect de la réglementation applicable. L'équipe ne donne pas de délai de mémoire : elle renvoie le client aux conditions générales qu'il a reçues et au service client (Karim BENSALAH chez MÉRIDIA).</p>

<h3>La déclaration de sinistre</h3>
<p>Côté entreprise, tout dommage est déclaré en interne puis, si nécessaire, à l'assureur de l'entreprise.</p>
<ol>
<li><strong>Constater</strong> : photos du dommage (vue d'ensemble + gros plan), de l'emballage, du lieu.</li>
<li><strong>Décrire</strong> les circonstances objectivement : qui, quoi, où, quand, comment.</li>
<li><strong>Remplir la fiche incident interne</strong> le jour même.</li>
<li><strong>Transmettre</strong> à l'exploitation, qui gère le dossier avec la direction (Sophie VALLIER) et l'assureur, dans le délai prévu au contrat d'assurance.</li>
<li><strong>Conserver</strong> l'objet endommagé jusqu'à l'expertise éventuelle : on ne jette rien sans accord.</li>
</ol>

<h3>La perte d'un bien</h3>
<p>Un carton manquant à la livraison se vérifie d'abord avec l'inventaire et la numérotation des cartons : il est peut-être resté dans le fourgon, au dépôt, au garde-meubles de Saint-Priest ou dans une autre pièce. On cherche avant de conclure, puis on déclare.</p>

<h3>Prévenir plutôt que réparer</h3>
<ul>
<li>Faire l'état des lieux des meubles avant le chargement et noter les défauts existants (rayures, pieds fragiles).</li>
<li>Emballer selon les règles (chapitre 4).</li>
<li>Arrimer correctement le chargement.</li>
<li>Ne jamais porter seul une charge trop lourde ou trop encombrante.</li>
</ul>
`,
      },
      {
        title: "3.8 – Identifier et localiser un dysfonctionnement du véhicule et du matériel",
        content: `
<h3>Pourquoi c'est dans le référentiel</h3>
<p>Le déménageur n'est pas mécanicien. En revanche, il doit être capable de <strong>repérer</strong> qu'un élément ne fonctionne pas normalement, de <strong>localiser</strong> à peu près où se situe le problème, et de le <strong>signaler</strong> correctement pour que l'atelier ou le loueur intervienne. Un dysfonctionnement non signalé peut provoquer un accident ou une immobilisation du véhicule pendant une mission.</p>

<h3>Le tour du véhicule avant le départ</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Ce qu'on vérifie</th><th>Anomalie typique</th></tr>
<tr><td>Pneus</td><td>Aspect, usure, pression (à froid, selon l'étiquette du constructeur), absence de coupure ou de hernie</td><td>Pneu sous-gonflé, usure irrégulière, profondeur des sculptures proche du minimum légal de 1,6 mm</td></tr>
<tr><td>Éclairage et signalisation</td><td>Feux de position, croisement, route, stop, clignotants, feux de recul, feux de la remorque</td><td>Ampoule grillée, prise de remorque oxydée</td></tr>
<tr><td>Freins</td><td>Course et dureté de la pédale, frein de stationnement, absence de bruit</td><td>Pédale molle, bruit de frottement, véhicule qui tire d'un côté</td></tr>
<tr><td>Niveaux</td><td>Huile moteur, liquide de refroidissement, liquide de frein, lave-glace, éventuellement AdBlue</td><td>Niveau bas, fuite sous le véhicule</td></tr>
<tr><td>Rétroviseurs, pare-brise, essuie-glaces</td><td>Réglage, propreté, état</td><td>Impact sur le pare-brise, balais usés</td></tr>
<tr><td>Caisse</td><td>Portes, serrures, capitonnage, rails et barres d'arrimage, plancher</td><td>Porte qui ferme mal, rail arraché</td></tr>
<tr><td>Attelage</td><td>Boule, verrouillage, câble de sécurité, prise électrique, roue jockey</td><td>Verrouillage incomplet, câble absent</td></tr>
<tr><td>Hayon élévateur</td><td>Fonctionnement montée/descente, verrouillage, commandes, absence de fuite hydraulique</td><td>Plateau qui descend seul, fuite d'huile</td></tr>
<tr><td>Monte-meubles</td><td>Stabilisateurs, câble ou chaîne, plateau, butées, télécommande, document de vérification à bord</td><td>Câble effiloché, stabilisateur qui ne se bloque pas</td></tr>
<tr><td>Équipements de sécurité</td><td>Gilet, triangle, trousse de secours, extincteur si prévu</td><td>Élément manquant</td></tr>
</table>

<h3>Les voyants du tableau de bord</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Couleur</th><th>Signification générale</th><th>Réaction</th></tr>
<tr><td>Rouge</td><td>Danger ou anomalie grave (pression d'huile, température moteur, freinage, charge batterie...)</td><td>S'arrêter dès que possible en sécurité, couper le moteur selon le voyant, prévenir l'exploitation, ne pas repartir sans avis</td></tr>
<tr><td>Orange</td><td>Anomalie à faire contrôler (moteur, antipollution, pression des pneus, ABS...)</td><td>Poursuivre prudemment si la notice le permet, signaler dès le retour ou immédiatement selon le voyant</td></tr>
<tr><td>Vert ou bleu</td><td>Information (feux allumés, clignotants, régulateur)</td><td>Pas d'action particulière</td></tr>
</table>
<p>La notice du véhicule (dans la boîte à gants ou en version numérique) donne la signification exacte de chaque voyant : c'est elle qui fait foi.</p>

<h3>Hayon, monte-meubles et appareils de levage</h3>
<p>Le hayon élévateur et le monte-meubles sont des <strong>appareils de levage</strong>. Ils font l'objet de vérifications générales périodiques réalisées par une personne compétente, dont les résultats sont consignés dans un registre de sécurité ; la périodicité est fixée par la réglementation des équipements de levage et se vérifie sur le registre ou le rapport de vérification. Avant utilisation, l'opérateur fait les vérifications prévues par la notice du fabricant. Si un défaut est constaté : <strong>on n'utilise pas l'appareil</strong>, on le signale et on le condamne si nécessaire (étiquette « hors service »).</p>

<h3>Signaler : la fiche d'anomalie</h3>
<p>Chez MÉRIDIA DÉMÉNAGEMENTS, chaque véhicule a un carnet de bord avec des fiches d'anomalie. Une bonne fiche contient :</p>
<ul>
<li>la date, l'heure, l'immatriculation du véhicule (ou la référence du matériel) et le kilométrage ;</li>
<li>le nom de la personne qui signale ;</li>
<li>la description du symptôme : ce qu'on voit, entend, sent (« bruit de frottement métallique à l'avant droit au freinage ») ;</li>
<li>la localisation : avant/arrière, droite/gauche, moteur, caisse, hayon ;</li>
<li>les circonstances : à froid, à chaud, en charge, à vitesse élevée ;</li>
<li>l'action immédiate : véhicule immobilisé, mission poursuivie avec accord de l'exploitation ;</li>
<li>la personne prévenue (exploitation, atelier).</li>
</ul>
<p><strong>Principe :</strong> on décrit le symptôme, on ne pose pas de diagnostic au hasard. « Le moteur fait un bruit » n'aide personne ; « claquement régulier à l'avant gauche en tournant à fond à gauche » aide l'atelier.</p>
`,
      },
      {
        title: "3.9 – Quiz du chapitre",
        content: `
<p><strong>1. Quel outil prend en compte la hauteur du véhicule dans le calcul d'un itinéraire ?</strong><br>A. Une carte routière papier<br>B. Un GPS ou une application paramétrable pour utilitaire ou camion<br>C. Un plan de ville touristique<br>D. Une application de covoiturage</p>
<p><strong>2. Le panneau B12 interdit l'accès aux véhicules dont...</strong><br>A. la longueur dépasse la valeur indiquée<br>B. la largeur dépasse la valeur indiquée<br>C. le poids dépasse la valeur indiquée<br>D. la hauteur dépasse la valeur indiquée</p>
<p><strong>3. Pour stationner un fourgon devant un immeuble en occupant la voie publique, il faut le plus souvent...</strong><br>A. une autorisation de stationnement ou un arrêté d'occupation de voirie délivré par la mairie<br>B. un simple appel au gardien de l'immeuble<br>C. l'accord oral d'un voisin<br>D. rien, un déménagement est toujours autorisé</p>
<p><strong>4. Où vérifier les règles de la ZFE de la Métropole de Lyon ?</strong><br>A. Auprès d'un collègue<br>B. Dans un vieil atlas routier<br>C. Sur le site officiel de la Métropole de Lyon<br>D. Sur le constat amiable</p>
<p><strong>5. Quelle est la durée légale hebdomadaire du travail en France ?</strong><br>A. 39 heures<br>B. 35 heures<br>C. 40 heures<br>D. 48 heures</p>
<p><strong>6. Quel repos quotidien minimum prévoit le Code du travail pour un salarié majeur ?</strong><br>A. 8 heures consécutives<br>B. 9 heures consécutives<br>C. 11 heures consécutives<br>D. 24 heures consécutives</p>
<p><strong>7. Un fourgon parcourt 120 km à une vitesse moyenne de 80 km/h. Combien de temps dure le trajet ?</strong><br>A. 1 h 20<br>B. 1 h 40<br>C. 1 h 50<br>D. 1 h 30</p>
<p><strong>8. Dans l'ordre, la conduite à tenir face à un accident est :</strong><br>A. Protéger, alerter, secourir<br>B. Secourir, protéger, alerter<br>C. Alerter, secourir, protéger<br>D. Secourir, alerter, protéger</p>
<p><strong>9. Quelle réserve est correctement rédigée ?</strong><br>A. « Sous réserve de déballage »<br>B. « Meubles abîmés »<br>C. « Tout est cassé »<br>D. « Buffet du séjour : rayure de 10 cm sur la porte gauche »</p>
<p><strong>10. Un voyant rouge s'allume au tableau de bord pendant le trajet. Que faites-vous ?</strong><br>A. Vous continuez jusqu'au dépôt<br>B. Vous vous arrêtez dès que possible en sécurité et prévenez l'exploitation<br>C. Vous accélérez pour arriver plus vite<br>D. Vous éteignez le tableau de bord</p>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Seul un outil dans lequel on saisit les dimensions et le poids du véhicule peut éviter les passages trop bas ; les données restent à vérifier sur le terrain.</td></tr>
<tr><td>2</td><td>D</td><td>B12 = hauteur ; B10a = longueur ; B11 = largeur ; B13 = poids total.</td></tr>
<tr><td>3</td><td>A</td><td>L'occupation du domaine public est soumise à autorisation de la commune ; délais et tarifs propres à chaque mairie.</td></tr>
<tr><td>4</td><td>C</td><td>Les règles de la ZFE évoluent : seule la source officielle de la Métropole fait foi.</td></tr>
<tr><td>5</td><td>B</td><td>La durée légale est de 35 heures par semaine ; au-delà, ce sont des heures supplémentaires.</td></tr>
<tr><td>6</td><td>C</td><td>11 heures consécutives de repos quotidien ; un apprenti mineur bénéficie d'un repos plus long.</td></tr>
<tr><td>7</td><td>D</td><td>120 ÷ 80 = 1,5 h, soit 1 h 30 (0,5 × 60 = 30 min).</td></tr>
<tr><td>8</td><td>A</td><td>On protège d'abord pour éviter le sur-accident, on alerte les secours, puis on secourt.</td></tr>
<tr><td>9</td><td>D</td><td>Une réserve doit identifier l'objet, la nature et la localisation du dommage.</td></tr>
<tr><td>10</td><td>B</td><td>Un voyant rouge signale une anomalie grave : arrêt en sécurité, information de l'exploitation, pas de reprise sans avis.</td></tr>
</table>
`,
      },
      {
        title: "3.10 – Cas pratique corrigé : trajet Vénissieux → Grenoble avec déviation et choc sur une commode",
        content: `
<h3>Énoncé</h3>
<p>MÉRIDIA DÉMÉNAGEMENTS (entreprise fictive) doit livrer le mobilier de M. et Mme RIVIÈRE (clients fictifs), stocké depuis trois mois au garde-meubles, à leur nouvel appartement à Grenoble (4e étage, ascenseur réservé de 10 h 00 à 13 h 00 par le syndic). Le mobilier a été chargé la veille au soir dans un fourgon capitonné de 20 m³ (PTAC 3,5 t, permis B), stationné au dépôt de Vénissieux. Hauteur du fourgon indiquée sur l'étiquette : 3,10 m. L'équipe : Julien FAVRE (chef d'équipe, conducteur), un déménageur et vous, apprenti(e).</p>
<p>Données (fictives, arrondies) :</p>
<ul>
<li>Itinéraire principal Vénissieux → Grenoble par autoroute : 110 km, vitesse moyenne retenue 88 km/h.</li>
<li>Départ prévu à 8 h 15. Une autorisation de stationnement a été obtenue auprès de la mairie de Grenoble pour deux places devant l'immeuble, de 9 h 30 à 14 h 00.</li>
<li>À 8 h 50, la radio annonce la fermeture d'une portion de l'autoroute après un accident. Une déviation est mise en place par une route nationale : le trajet total passe à 125 km, avec une vitesse moyenne estimée de 60 km/h sur l'ensemble restant à parcourir. À 8 h 50, il restait 60 km à parcourir sur l'itinéraire initial ; il en reste 75 par la déviation.</li>
<li>La déviation passe sous un pont ferroviaire signalé par un panneau B12 « 3,50 m ».</li>
<li>Pendant le déchargement, en franchissant la porte palière, l'équipier heurte le chambranle avec l'angle d'une commode ancienne en merisier : éclat d'environ 2 cm sur l'angle arrière droit du plateau. La commode était protégée par une couverture, mais l'angle n'avait pas de protection supplémentaire.</li>
</ul>
<h4>Questions</h4>
<ol>
<li>Calculez l'heure d'arrivée prévue initialement (sans marge), puis l'heure d'arrivée estimée avec la déviation.</li>
<li>Le fourgon peut-il passer sous le pont ferroviaire de la déviation ? Justifiez et indiquez le bon réflexe en cas de doute.</li>
<li>Qui devez-vous prévenir du retard, dans quel ordre, et que dites-vous ? Rédigez le message au client.</li>
<li>Le retard pose-t-il un problème pour l'ascenseur et le stationnement ? Que proposez-vous ?</li>
<li>Décrivez la conduite à tenir après le choc sur la commode, étape par étape.</li>
<li>Rédigez la réserve qui doit figurer sur le document de livraison.</li>
<li>Quelle mesure de prévention aurait pu éviter ce dommage ?</li>
<li>Quelles informations noter sur la feuille de route en fin de mission ?</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Heures d'arrivée</h4>
<p>Initialement : 110 ÷ 88 = 1,25 h, soit 1 h 15. Départ 8 h 15 + 1 h 15 = <strong>9 h 30</strong> (sans marge).</p>
<p>Avec la déviation : à 8 h 50, il reste 75 km à 60 km/h. 75 ÷ 60 = 1,25 h, soit 1 h 15. Arrivée estimée : 8 h 50 + 1 h 15 = <strong>10 h 05</strong>. Le retard par rapport au plan initial est de 35 minutes. On peut annoncer au client une arrivée « vers 10 h 15 » pour garder une petite marge.</p>
<h4>2. Le pont ferroviaire</h4>
<p>Le panneau B12 indique 3,50 m ; la hauteur du fourgon est de 3,10 m. 3,50 − 3,10 = 0,40 m de marge : le passage est en principe possible. Le bon réflexe reste de vérifier que la hauteur de l'étiquette correspond bien au véhicule (pas d'équipement ajouté sur le toit) et, si un doute subsiste (panneau abîmé, chaussée refaite qui aurait pu réduire la hauteur), de s'arrêter, de descendre et de vérifier, avec un équipier pour guider. Si le doute persiste, on cherche un autre itinéraire.</p>
<h4>3. Prévenir</h4>
<p>Le conducteur ne téléphone pas en conduisant : c'est vous, passager, qui appelez, ou le conducteur après s'être arrêté. Ordre : (1) l'exploitation (Laura MOREL), qui peut adapter le planning et contacter le syndic si besoin ; (2) le client.</p>
<p>Message type : <em>« Bonjour Monsieur RIVIÈRE, ici [prénom], de l'équipe MÉRIDIA DÉMÉNAGEMENTS. L'autoroute est fermée à cause d'un accident ; nous suivons la déviation. Nous arriverons vers 10 h 15 au lieu de 9 h 30. Le stationnement reste réservé jusqu'à 14 h. Pourriez-vous prévenir le gardien que nous commencerons à utiliser l'ascenseur vers 10 h 20 ? Nous vous rappelons si l'heure change. Merci de votre compréhension. »</em></p>
<h4>4. Ascenseur et stationnement</h4>
<p>Le stationnement est autorisé jusqu'à 14 h 00 : pas de problème. L'ascenseur est réservé de 10 h 00 à 13 h 00 : l'équipe perd environ 20 minutes de créneau, il lui reste environ 2 h 40. Proposition : organiser le déchargement pour monter en priorité par l'ascenseur les éléments lourds et encombrants (électroménager, gros meubles), et prévoir l'escalier pour les cartons légers si nécessaire ; demander, via le client ou l'exploitation, si le syndic peut prolonger la réservation en cas de besoin. On n'utilise pas l'ascenseur au-delà du créneau sans accord.</p>
<h4>5. Conduite à tenir après le choc</h4>
<ol>
<li>Poser la commode en sécurité, sans aggraver le dommage ; vérifier que personne n'est blessé.</li>
<li>Prévenir immédiatement le chef d'équipe, qui informe le client avec honnêteté : on ne cache pas un dommage.</li>
<li>Photographier l'éclat (vue d'ensemble et gros plan) et le chambranle (pour vérifier s'il est aussi abîmé ; si oui, même démarche).</li>
<li>Conserver l'éventuel morceau de bois détaché dans un sachet étiqueté et le remettre au client : il peut faciliter la réparation.</li>
<li>Remplir la fiche incident interne le jour même et la transmettre à l'exploitation.</li>
<li>Faire noter une réserve précise sur le document de livraison.</li>
<li>Rappeler au client que la suite (réclamation, indemnisation) se fait selon les conditions générales du contrat et la déclaration de valeur, et lui indiquer le contact du service client. Ne promettre aucun montant ni aucun délai.</li>
</ol>
<h4>6. Réserve</h4>
<p><em>« Commode ancienne en merisier (chambre 1) : éclat d'environ 2 cm sur l'angle arrière droit du plateau, survenu lors du passage de la porte palière pendant le déchargement. Chambranle de la porte palière : [à compléter : intact / marque de X cm]. »</em></p>
<h4>7. Prévention</h4>
<ul>
<li>Protéger les angles des meubles fragiles avec des protège-angles en carton ou en mousse en plus de la couverture.</li>
<li>Mesurer avant de passer (largeur de la porte, dimensions du meuble).</li>
<li>Porter à deux en communiquant (« attention, porte, on penche à gauche »), avec un guidage.</li>
<li>Protéger aussi les chambranles (protections de portes, chapitre 4).</li>
</ul>
<h4>8. Feuille de route</h4>
<p>Heure réelle de départ et d'arrivée, motif et durée du retard (fermeture de l'autoroute, déviation), kilométrage réel, heure de début et de fin de déchargement, incident (commode) avec référence de la fiche incident, réserve portée par le client, heures de pause, heure de fin de poste.</p>
`,
      },
    ],
  },
  {
    title: "Chapitre 4 – BC02 (1/3) : relation client, préparation du chargement et conditionnement",
    description:
      "Ce chapitre ouvre le bloc BC02 « Réalisation du déménagement ». Il apprend à communiquer avec le client et les tiers (voisins, syndic, gardien) avec une posture professionnelle, y compris face à un client mécontent. Il détaille l'état des lieux d'arrivée, l'inventaire et la protection des locaux. Il présente les matériaux d'emballage et les techniques de conditionnement adaptées à chaque type d'objet, ainsi que le marquage des cartons. Il explique le démontage et le remontage du mobilier, les objets interdits ou réglementés, le respect des temps impartis et les différentes formules de prestation. Il aborde enfin les bonnes pratiques RSE du métier. Un quiz et un cas pratique corrigé sur l'appartement de Mme GARNIER à Villeurbanne terminent le chapitre.",
    sections: [
      {
        title: "4.1 – Communiquer avec le client et les tiers",
        content: `
<h3>Le déménageur, premier visage de l'entreprise</h3>
<p>Le client a souvent signé son devis avec le visiteur-métreur (Karim BENSALAH chez MÉRIDIA DÉMÉNAGEMENTS). Le jour J, c'est l'équipe qu'il voit. Un déménagement est un moment stressant : fatigue, cartons partout, enfants, animaux, parfois séparation ou décès. La qualité de la relation compte autant que la qualité du portage.</p>

<h3>Accueil et présentation</h3>
<ul>
<li>Arriver à l'heure annoncée ; prévenir en cas de retard (chapitre 3).</li>
<li>Tenue propre et complète : vêtements de travail de l'entreprise, chaussures de sécurité, gants.</li>
<li>Se présenter : « Bonjour Madame, Julien FAVRE, chef d'équipe de MÉRIDIA DÉMÉNAGEMENTS. Voici mes collègues. »</li>
<li>Faire le tour du logement avec le client avant de commencer (état des lieux, section 4.2).</li>
<li>Rappeler le déroulement de la journée et l'heure de fin prévue.</li>
</ul>

<h3>Posture, écoute et reformulation</h3>
<p>L'écoute active consiste à laisser parler le client, à poser des questions ouvertes, puis à <strong>reformuler</strong> pour vérifier qu'on a bien compris.</p>
<p><em>Client : « Le buffet, il est à ma grand-mère, faites attention, et il ne va pas dans le salon mais dans l'entrée. » Apprenti(e) : « D'accord, si je résume : le buffet est fragile et a une valeur sentimentale, on le protège avec soin, et on le pose dans l'entrée. C'est bien ça ? »</em></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>À faire</th><th>À éviter</th></tr>
<tr><td>Vouvoyer, rester courtois</td><td>Familiarités, jurons, commentaires sur le logement ou les affaires du client</td></tr>
<tr><td>Répondre « je me renseigne » si l'on ne sait pas</td><td>Inventer une réponse (prix, délai, assurance)</td></tr>
<tr><td>Orienter vers le chef d'équipe pour les questions de contrat</td><td>Modifier soi-même la prestation ou le prix</td></tr>
<tr><td>Téléphone personnel rangé pendant le travail</td><td>Musique forte, appels privés</td></tr>
<tr><td>Respecter la vie privée (papiers, photos, objets intimes)</td><td>Lire, commenter ou photographier les affaires personnelles</td></tr>
</table>

<h3>Gérer un client mécontent</h3>
<p>Méthode en 5 temps :</p>
<ol>
<li><strong>Écouter</strong> sans interrompre, rester calme, ne pas le prendre personnellement.</li>
<li><strong>Reconnaître</strong> l'émotion : « Je comprends que ce soit contrariant. »</li>
<li><strong>Reformuler</strong> le problème précisément.</li>
<li><strong>Proposer</strong> une solution dans son champ de compétence, ou passer le relais au chef d'équipe, puis à l'exploitation.</li>
<li><strong>Tracer</strong> : noter l'incident, faire porter une réserve si un bien est concerné.</li>
</ol>
<p>Si le client devient agressif, on ne répond pas sur le même ton, on s'éloigne et on prévient le chef d'équipe. La sécurité de l'équipe passe avant tout.</p>

<h3>Les tiers : voisins, syndic, gardien, concierge</h3>
<ul>
<li><strong>Syndic ou gardien / concierge</strong> : réservation de l'ascenseur ou de la cour, remise des badges, règlement intérieur de l'immeuble (horaires, protections obligatoires). On se présente à l'arrivée.</li>
<li><strong>Ascenseur réservé</strong> : on respecte le créneau, la charge maximale affichée dans la cabine, on protège les parois et on le libère régulièrement si le règlement l'impose. On ne bloque pas les portes avec un meuble.</li>
<li><strong>Voisins</strong> : on les salue, on laisse le passage dans les escaliers et sur le trottoir, on limite le bruit, on s'excuse pour la gêne. Un voisin qui proteste contre le fourgon : on présente calmement l'autorisation de stationnement.</li>
<li><strong>Piétons</strong> : zone de travail balisée sur le trottoir, passage maintenu, attention aux poussettes et aux personnes à mobilité réduite.</li>
</ul>
`,
      },
      {
        title: "4.2 – État des lieux d'arrivée, inventaire et protection des locaux",
        content: `
<h3>L'état des lieux d'arrivée</h3>
<p>Avant de toucher au moindre meuble, le chef d'équipe fait le tour du logement avec le client. Objectif : constater l'état existant pour éviter les contestations.</p>
<ul>
<li>Sols (parquet rayé, carrelage fendu), murs, portes, rampes d'escalier, ascenseur.</li>
<li>Meubles déjà abîmés : rayures, pieds fragiles, tiroirs qui coincent, vitres fêlées.</li>
<li>Objets particuliers : piano, œuvres d'art, objets très lourds, objets à ne pas déménager.</li>
<li>Pièces et dépendances : cave, grenier, garage, balcon, jardin.</li>
</ul>
<p>Les défauts sont notés sur le document prévu par l'entreprise et, si possible, photographiés avec l'accord du client.</p>

<h3>L'inventaire</h3>
<p>Selon la prestation, l'équipe s'appuie sur la liste du devis (volume en m³) ou réalise un inventaire détaillé : meubles numérotés, nombre de cartons par pièce, objets déclarés de valeur. L'inventaire sert à vérifier qu'à la livraison <strong>tout est arrivé</strong>.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Désignation</th><th>Pièce de départ</th><th>État constaté</th><th>Pièce d'arrivée</th></tr>
<tr><td>1</td><td>Armoire 2 portes, démontable</td><td>Chambre 1</td><td>Rayure porte droite</td><td>Chambre parents</td></tr>
<tr><td>2</td><td>Canapé 3 places tissu</td><td>Séjour</td><td>Bon état</td><td>Séjour</td></tr>
<tr><td>C1 à C18</td><td>Cartons cuisine</td><td>Cuisine</td><td>Fermés</td><td>Cuisine</td></tr>
</table>

<h3>Protéger les locaux</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Zone</th><th>Protection</th></tr>
<tr><td>Sols</td><td>Tapis de protection, film adhésif de protection pour sols, cartons à plat fixés sans adhésif sur parquet fragile ; attention aux glissades sur plastique lisse</td></tr>
<tr><td>Portes et chambranles</td><td>Protège-portes en mousse ou carton, couvertures ; démontage de la porte si nécessaire et prévu</td></tr>
<tr><td>Rampes et cages d'escalier</td><td>Couvertures fixées par sangles ou adhésif adapté, protège-angles sur les angles de murs</td></tr>
<tr><td>Ascenseur</td><td>Housses ou panneaux de protection de cabine, protection du sol de la cabine, respect de la charge maximale</td></tr>
</table>
<p>À la fin, on retire les protections et on laisse les lieux propres. Un logement abîmé par l'équipe engage la responsabilité de l'entreprise.</p>
`,
      },
      {
        title: "4.3 – Les matériaux d'emballage",
        content: `
<h3>Choisir le bon matériau</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Matériau</th><th>Usage</th><th>Conseil</th></tr>
<tr><td>Carton standard</td><td>Objets courants : linge, jouets, petits objets, cuisine non fragile</td><td>Rempli sans excès, poids raisonnable pour un portage par une personne</td></tr>
<tr><td>Carton « livres » (plus petit)</td><td>Livres, dossiers, disques, objets lourds et denses</td><td>Petit format = poids limité : un grand carton de livres devient trop lourd</td></tr>
<tr><td>Carton penderie</td><td>Vêtements sur cintres, avec barre intégrée</td><td>Évite pliage et froissement ; à garder debout</td></tr>
<tr><td>Caisse à vaisselle (carton renforcé à croisillons ou alvéoles)</td><td>Assiettes, verres, bouteilles</td><td>Chaque objet dans son compartiment, emballé individuellement</td></tr>
<tr><td>Papier bulle</td><td>Objets fragiles, électronique, cadres</td><td>Bulles vers l'objet ; plusieurs tours pour les pièces fragiles</td></tr>
<tr><td>Papier de soie / papier d'emballage neutre</td><td>Vaisselle, verrerie, bibelots, objets qui marquent</td><td>Sans encre : le papier journal peut tacher</td></tr>
<tr><td>Couvertures de déménagement</td><td>Meubles, électroménager, protection lors du portage et dans le fourgon</td><td>Propres et pliées ; fixées par sangles ou film</td></tr>
<tr><td>Housses matelas</td><td>Matelas et sommiers</td><td>Protège de la saleté et de l'humidité</td></tr>
<tr><td>Film étirable</td><td>Maintenir les tiroirs et portes fermés, regrouper des éléments, protéger les tissus</td><td>Jamais directement sur un vernis ou un cuir fragile (risque de marque) : couverture ou papier d'abord</td></tr>
<tr><td>Protège-angles, ruban adhésif, marqueurs, étiquettes</td><td>Finitions, fermeture et marquage</td><td>Adhésif de qualité, fermeture en H du carton</td></tr>
</table>

<h3>Monter et fermer un carton</h3>
<ol>
<li>Monter le carton, fermer le fond avec de l'adhésif en H (une bande au centre, une sur chaque bord).</li>
<li>Garnir le fond (papier froissé) pour les objets fragiles.</li>
<li>Placer les objets lourds en bas, les légers en haut.</li>
<li>Combler les vides : un carton qui « sonne » quand on le secoue est mal rempli.</li>
<li>Le couvercle doit fermer à plat : ni bombé (trop rempli), ni creux (s'écrase au gerbage).</li>
<li>Fermer en H et marquer (section 4.5).</li>
</ol>
<p><strong>Repère sécurité :</strong> un carton doit pouvoir être porté sans risque. Le Code du travail (art. R4541-9) fixe des limites au port habituel de charges sans aide mécanique ; pour les femmes, la limite est de 25 kg. Un carton de déménagement bien conçu pèse nettement moins : c'est l'organisation des cartons qui protège le dos de l'équipe.</p>
`,
      },
      {
        title: "4.4 – Techniques de conditionnement par type d'objet",
        content: `
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type d'objet</th><th>Technique</th><th>Erreur à éviter</th></tr>
<tr><td>Vaisselle (assiettes)</td><td>Emballer chaque assiette dans du papier, les placer <strong>sur la tranche</strong> (debout) dans une caisse à vaisselle, garnir les vides</td><td>Empiler à plat sans papier : la pression casse les assiettes du bas</td></tr>
<tr><td>Verrerie (verres, carafes)</td><td>Papier de soie à l'intérieur et autour, verres debout, ouverture vers le haut, un par alvéole</td><td>Verres emboîtés les uns dans les autres</td></tr>
<tr><td>Tableaux</td><td>Coins protégés, papier sur la face peinte (pas de film ni bulle au contact d'une peinture fragile), carton à tableau ou deux plaques de carton, transport debout</td><td>Poser à plat sous d'autres objets</td></tr>
<tr><td>Miroirs et plateaux en verre</td><td>Croix d'adhésif adapté possible selon les consignes de l'entreprise, protège-angles, papier bulle, carton ajusté, transport debout et marqué « verre »</td><td>Transporter un miroir à plat ou sans protection d'angles</td></tr>
<tr><td>Électronique (téléviseur, ordinateur)</td><td>Carton d'origine si disponible ; sinon papier bulle et couverture ; écran protégé, transport debout ; câbles dans un sachet étiqueté ; photo des branchements avant démontage</td><td>Poser un écran plat à plat ou appuyer sur la dalle</td></tr>
<tr><td>Électroménager (lave-linge, réfrigérateur)</td><td>Le client vide, débranche, dégivre et sèche l'appareil la veille selon les consignes ; lave-linge : brides de transport du tambour si disponibles ; réfrigérateur transporté debout de préférence, portes maintenues fermées</td><td>Transporter un réfrigérateur plein ou non dégivré ; ouvrir les portes pendant le portage</td></tr>
<tr><td>Plantes</td><td>Selon les conditions générales de l'entreprise : transport parfois exclu ou aux risques du client ; si accepté, pot emballé, terre protégée, plantes chargées en dernier</td><td>Promettre une prise en charge non prévue au contrat</td></tr>
<tr><td>Lampes, abat-jour</td><td>Ampoule retirée, abat-jour emballé séparément dans un carton léger</td><td>Écraser l'abat-jour sous d'autres objets</td></tr>
<tr><td>Linge, vêtements</td><td>Cartons standard ou penderie ; le linge sert aussi de calage pour objets non fragiles</td><td>Utiliser le linge pour caler de la vaisselle sans papier</td></tr>
</table>

<h3>Compléments : autres objets courants</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type d'objet</th><th>Technique</th><th>Erreur à éviter</th></tr>
<tr><td>Matelas, sommiers</td><td>Housse matelas fermée, transport debout ou à plat selon le chargement, jamais plié</td><td>Poser un matelas sans housse sur un sol sale ou humide</td></tr>
<tr><td>Produits liquides (salle de bains, entretien)</td><td>Flacons fermés et vérifiés, debout dans un sac fermé puis dans un carton marqué HAUT ; produits dangereux exclus (section 4.7)</td><td>Mélanger flacons ouverts et linge</td></tr>
<tr><td>Bibelots, objets de décoration</td><td>Emballage individuel dans du papier de soie, petit carton, calage soigné</td><td>Grouper plusieurs bibelots dans une même feuille</td></tr>
<tr><td>Tiroirs pleins</td><td>Selon la consigne de l'entreprise : vidés, ou maintenus fermés par film sur une couverture si le meuble et le contenu le permettent</td><td>Porter un meuble dont les tiroirs peuvent s'ouvrir</td></tr>
<tr><td>Documents importants</td><td>Restent avec le client (papiers d'identité, dossiers médicaux, contrats)</td><td>Les mélanger aux cartons du bureau</td></tr>
</table>

<h4>Exemple chiffré : combien de caisses à vaisselle ?</h4>
<p>Une famille possède 36 assiettes plates, 24 assiettes creuses et 12 assiettes à dessert, soit 72 assiettes. Si une caisse à vaisselle reçoit environ 18 assiettes emballées (valeur indicative, selon le modèle et pour rester à un poids portable), il faut 72 ÷ 18 = <strong>4 caisses</strong>. On prévoit toujours une caisse de plus pour les imprévus (plats, saladiers).</p>

<h3>Le principe général</h3>
<ul>
<li><strong>Isoler</strong> chaque objet fragile (papier, bulle).</li>
<li><strong>Caler</strong> : aucun mouvement possible dans le carton.</li>
<li><strong>Signaler</strong> : « FRAGILE », « HAUT », « VERRE ».</li>
<li><strong>Poser correctement</strong> dans le fourgon : fragile en haut, lourd en bas, debout pour ce qui doit rester debout.</li>
</ul>
`,
      },
      {
        title: "4.5 – Marquage et étiquetage des cartons",
        content: `
<h3>Pourquoi marquer ?</h3>
<p>Un carton bien marqué arrive directement dans la bonne pièce, au bon endroit dans le fourgon, et son contenu est protégé. Un carton non marqué fait perdre du temps et provoque de la casse.</p>
<h3>Les informations à porter</h3>
<ul>
<li><strong>Numéro</strong> du carton (C1, C2... ou numéro de l'inventaire).</li>
<li><strong>Pièce de destination</strong> (cuisine, chambre 2, bureau) : celle du nouveau logement, convenue avec le client.</li>
<li><strong>Contenu sommaire</strong> (« vaisselle », « livres salon »).</li>
<li><strong>Mentions de manutention</strong> : FRAGILE, HAUT (avec flèches), LOURD.</li>
<li>Éventuellement un <strong>code couleur</strong> par pièce (étiquettes ou adhésif de couleur) et un plan du nouveau logement affiché à l'entrée.</li>
</ul>
<h3>Bonnes pratiques</h3>
<ul>
<li>Marquer sur <strong>deux côtés</strong> et sur le dessus : le carton reste lisible une fois gerbé.</li>
<li>Marqueur indélébile, écriture lisible, en majuscules.</li>
<li>Pas de mention « objets de valeur » visible sur le carton (risque de vol) : les objets de valeur restent avec le client.</li>
<li>Reporter le nombre de cartons par pièce sur l'inventaire.</li>
</ul>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Exemple d'étiquette</th></tr>
<tr><td>C 27 – CUISINE – Verres et carafes – FRAGILE – HAUT ↑</td></tr>
</table>
`,
      },
      {
        title: "4.6 – Démontage et remontage du mobilier",
        content: `
<h3>L'outillage de base</h3>
<p>Caisse à outils de l'équipe : tournevis plats et cruciformes (plusieurs tailles), embouts Torx et Pozidriv, clés Allen, clés plates et à pipe, visseuse-dévisseuse sans fil avec embouts, maillet en caoutchouc, pince, cutter à lame rétractable, mètre ruban, sachets plastiques refermables, marqueur, adhésif de masquage.</p>

<h3>Méthode de démontage</h3>
<ol>
<li><strong>Vider</strong> le meuble (le client ou l'équipe selon la formule).</li>
<li><strong>Photographier</strong> le meuble monté, puis chaque étape délicate (assemblages, ferrures).</li>
<li><strong>Démonter</strong> dans l'ordre inverse du montage : portes, tiroirs, étagères, puis structure.</li>
<li><strong>Ranger la visserie</strong> dans un sachet par meuble, <strong>étiqueté</strong> (« Armoire chambre 1 – portes ») ; fixer le sachet au meuble avec de l'adhésif ou le regrouper dans un carton « visserie » identifié.</li>
<li><strong>Repérer les pièces</strong> (adhésif de masquage numéroté : « côté gauche », « haut ») pour éviter les inversions.</li>
<li><strong>Protéger</strong> les éléments : couvertures, coins protégés, panneaux regroupés et filmés.</li>
</ol>
<h3>Remontage</h3>
<ul>
<li>Suivre les photos et les repères ; ne pas forcer une vis (risque d'arracher l'aggloméré).</li>
<li>Vérifier l'aplomb, la stabilité, l'ouverture des portes et tiroirs.</li>
<li>Fixer au mur les meubles hauts si la prestation le prévoit et si le client l'autorise (perçage).</li>
<li>Récupérer tous les sachets : aucun ne doit rester dans le fourgon.</li>
</ul>
<h3>Limites</h3>
<p>Les meubles en kit de faible qualité peuvent ne pas supporter plusieurs démontages : on prévient le client avant. Les branchements électriques, de gaz ou d'eau (cuisinière gaz, lave-vaisselle) relèvent de professionnels qualifiés si la prestation et les compétences de l'équipe ne les couvrent pas : on ne prend pas d'initiative.</p>
`,
      },
      {
        title: "4.7 – Objets interdits ou réglementés",
        content: `
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Catégorie</th><th>Exemples</th><th>Conduite à tenir</th></tr>
<tr><td>Matières dangereuses</td><td>Carburant, solvants, peintures, produits chimiques, aérosols en quantité, engrais, munitions, feux d'artifice</td><td>Refus de transport selon les conditions générales ; informer le client à l'avance ; le chef d'équipe tranche en cas de doute</td></tr>
<tr><td>Bouteilles de gaz</td><td>Butane, propane (barbecue, chauffage d'appoint)</td><td>Non prises en charge en général : le client les gère (restitution au point de vente, transport personnel selon les règles)</td></tr>
<tr><td>Objets de valeur</td><td>Bijoux, espèces, titres, documents d'identité, clés, ordinateurs contenant des données sensibles</td><td>Le client les conserve avec lui ; ne pas les emballer dans les cartons du déménagement</td></tr>
<tr><td>Animaux</td><td>Chiens, chats, poissons, oiseaux, NAC</td><td>Jamais transportés dans le fourgon ; demander au client de les isoler pendant le chantier (sécurité des animaux et de l'équipe)</td></tr>
<tr><td>Denrées périssables</td><td>Contenu du réfrigérateur et du congélateur</td><td>À vider par le client</td></tr>
<tr><td>Armes</td><td>Armes détenues légalement</td><td>Règles spécifiques ; le client se renseigne et les transporte selon la réglementation ; l'équipe n'en prend pas l'initiative</td></tr>
</table>
<p>La liste exacte des objets exclus figure dans les <strong>conditions générales</strong> remises au client avec le devis. Le jour J, l'équipe la rappelle poliment. Si un objet interdit est découvert dans un carton, on le signale au chef d'équipe, qui en informe le client.</p>
`,
      },
      {
        title: "4.8 – Respecter les temps impartis, formules de prestation et RSE",
        content: `
<h3>Les formules de prestation</h3>
<p>Les entreprises proposent souvent plusieurs niveaux de service. Les noms et contenus varient d'une entreprise à l'autre ; le devis signé fait foi. Exemple chez MÉRIDIA DÉMÉNAGEMENTS :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Formule</th><th>Le client fait</th><th>L'entreprise fait</th></tr>
<tr><td>Économique</td><td>Emballe tous les cartons, démonte et remonte les meubles</td><td>Protection du mobilier, chargement, transport, déchargement</td></tr>
<tr><td>Standard</td><td>Emballe les objets non fragiles</td><td>Emballage du fragile (vaisselle, verrerie, cadres), démontage et remontage des meubles, transport</td></tr>
<tr><td>Luxe</td><td>Rien ou presque</td><td>Emballage complet, démontage/remontage, déballage et rangement, éventuellement nettoyage et évacuation des emballages</td></tr>
</table>
<p>L'équipe doit connaître la formule avant d'arriver : faire gratuitement le travail d'une formule supérieure désorganise le planning, refuser ce qui est prévu crée un litige.</p>

<h3>Respecter les temps impartis</h3>
<ul>
<li>Le temps prévu est calculé à partir du volume, des accès et de la formule.</li>
<li>Le chef d'équipe répartit les tâches : un emballe, un démonte, un charge.</li>
<li>Points d'étape réguliers : « À 10 h, la cuisine doit être finie. »</li>
<li>Si une difficulté imprévue apparaît (volume plus important que prévu, accès plus long), on prévient l'exploitation immédiatement : elle seule peut décider d'un renfort ou d'un complément facturé, conformément au contrat.</li>
</ul>

<h3>RSE : des gestes concrets</h3>
<ul>
<li><strong>Cartons réutilisables</strong> ou caisses plastiques de déménagement louées et récupérées, cartons en bon état réemployés plusieurs fois.</li>
<li><strong>Couvertures</strong> lavées et réutilisées plutôt que du film plastique à usage unique.</li>
<li><strong>Tri des déchets</strong> : cartons usagés et papiers en filière de recyclage, film plastique séparé.</li>
<li><strong>Réemploi et dons</strong> : les meubles dont le client ne veut plus peuvent être orientés vers des associations, ressourceries ou recycleries, ou vers les filières de collecte du mobilier, plutôt qu'en benne, avec l'accord du client et selon la prestation.</li>
<li><strong>Éco-conduite</strong> : souplesse, anticipation, moteur coupé à l'arrêt prolongé, pression des pneus correcte.</li>
</ul>

<h3>Check-list de fin de préparation (avant chargement)</h3>
<ul>
<li>Tous les cartons fermés, numérotés, marqués sur deux côtés et le dessus.</li>
<li>Fragile identifié et regroupé pour être chargé en dernier dans la pile, en haut.</li>
<li>Meubles démontés, visserie en sachets étiquetés, pièces repérées.</li>
<li>Objets interdits écartés et signalés au client ; objets de valeur restés avec lui.</li>
<li>Protections des locaux en place pour le portage.</li>
<li>Inventaire à jour (nombre de cartons par pièce, meubles numérotés, défauts notés).</li>
<li>Exploitation informée de tout écart avec le devis (volume, temps, accès).</li>
</ul>
<p>Cette check-list prépare directement la suite du bloc BC02 : porter-manutentionner et gérer le chargement du véhicule (chapitres suivants).</p>
`,
      },
      {
        title: "4.9 – Quiz du chapitre",
        content: `
<p><strong>1. Un client vous pose une question sur l'indemnisation en cas de casse. Que répondez-vous ?</strong><br>A. Vous inventez un montant pour le rassurer<br>B. Vous dites que ce n'est jamais remboursé<br>C. Vous l'orientez vers le chef d'équipe et les conditions générales du contrat<br>D. Vous ne répondez pas</p>
<p><strong>2. Comment place-t-on des assiettes dans une caisse à vaisselle ?</strong><br>A. Emballées individuellement et posées sur la tranche<br>B. Empilées à plat sans papier<br>C. En vrac avec du linge<br>D. Emballées dans du papier journal mouillé</p>
<p><strong>3. Quel carton choisir pour des livres ?</strong><br>A. Un carton penderie<br>B. Le plus grand carton possible<br>C. Une housse matelas<br>D. Un petit carton « livres »</p>
<p><strong>4. Que fait-on de la visserie d'une armoire démontée ?</strong><br>A. On la met en vrac dans la caisse à outils<br>B. On la range dans un sachet étiqueté au nom du meuble<br>C. On la jette et on en rachète<br>D. On la laisse sur place</p>
<p><strong>5. Le client veut mettre ses bijoux dans un carton du déménagement. Que faites-vous ?</strong><br>A. Vous écrivez « BIJOUX » en gros sur le carton<br>B. Vous les mettez dans la cabine<br>C. Vous lui conseillez de les garder avec lui<br>D. Vous les cachez sous un matelas</p>
<p><strong>6. Un voisin se plaint que le fourgon occupe deux places. Quelle est la bonne réaction ?</strong><br>A. Vous l'ignorez<br>B. Vous présentez calmement l'autorisation de stationnement et vous vous excusez pour la gêne<br>C. Vous déplacez le fourgon sur un passage piéton<br>D. Vous haussez le ton</p>
<p><strong>7. Quelle mention n'a pas sa place sur un carton ?</strong><br>A. FRAGILE<br>B. Le numéro du carton<br>C. La pièce de destination<br>D. « Objets de valeur »</p>
<p><strong>8. Dans quelle formule le client emballe-t-il tous ses cartons lui-même ?</strong><br>A. Économique<br>B. Standard<br>C. Luxe<br>D. Aucune</p>
<p><strong>9. Que fait-on avant de démonter un meuble complexe ?</strong><br>A. On le démonte au plus vite sans regarder<br>B. On le photographie et on repère les pièces<br>C. On demande au client de le démonter seul dans tous les cas<br>D. On le casse pour gagner du temps</p>
<p><strong>10. Quel geste relève d'une démarche RSE ?</strong><br>A. Utiliser du film plastique neuf à chaque meuble<br>B. Mettre tous les meubles inutiles en benne<br>C. Laisser le moteur tourner pendant le chargement<br>D. Utiliser des cartons réutilisables et orienter les meubles inutiles vers le réemploi</p>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>C</td><td>L'équipe ne promet rien : l'indemnisation dépend du contrat, des conditions générales et de la déclaration de valeur.</td></tr>
<tr><td>2</td><td>A</td><td>Sur la tranche, les assiettes résistent mieux aux chocs et à la pression.</td></tr>
<tr><td>3</td><td>D</td><td>Les livres sont denses : un petit carton limite le poids et protège le dos.</td></tr>
<tr><td>4</td><td>B</td><td>Un sachet par meuble, étiqueté, rend le remontage rapide et sans perte.</td></tr>
<tr><td>5</td><td>C</td><td>Les objets de valeur restent sous la garde du client.</td></tr>
<tr><td>6</td><td>B</td><td>Courtoisie et preuve de l'autorisation désamorcent le conflit.</td></tr>
<tr><td>7</td><td>D</td><td>Signaler des objets de valeur sur un carton expose au vol.</td></tr>
<tr><td>8</td><td>A</td><td>Dans la formule économique, le client emballe ; le devis précise le contenu exact.</td></tr>
<tr><td>9</td><td>B</td><td>Photos et repères évitent les erreurs au remontage.</td></tr>
<tr><td>10</td><td>D</td><td>Réutiliser, recycler, réemployer : ce sont les gestes RSE du métier.</td></tr>
</table>
`,
      },
      {
        title: "4.10 – Cas pratique corrigé : emballage de l'appartement de Mme GARNIER à Villeurbanne",
        content: `
<h3>Énoncé</h3>
<p>Mme GARNIER (cliente fictive) quitte un T3 au 2e étage sans ascenseur à Villeurbanne pour un appartement à Lyon 7e. Elle a choisi la <strong>formule standard</strong> auprès de MÉRIDIA DÉMÉNAGEMENTS. Volume estimé : 22 m³. L'emballage du fragile est prévu la veille, le jeudi, de 8 h 00 à 12 h 00, par le déménageur expérimenté et vous, apprenti(e). Le chargement aura lieu le vendredi.</p>
<p>À votre arrivée, vous constatez :</p>
<ul>
<li>dans la cuisine : un service de 24 assiettes, 18 verres à pied, des bocaux de confiture maison ;</li>
<li>dans le séjour : un téléviseur à écran plat de grande taille (sans carton d'origine), trois tableaux dont une peinture à l'huile, un grand miroir ;</li>
<li>dans la chambre : une armoire démontable et un lit en pin ;</li>
<li>sur le balcon : deux grandes plantes en pot et une bouteille de gaz de barbecue ;</li>
<li>sur la commode de l'entrée : une boîte à bijoux ;</li>
<li>un chat qui se promène dans l'appartement ;</li>
<li>Mme GARNIER est inquiète et répète : « Vous allez tout casser, la dernière fois c'était une catastrophe. »</li>
</ul>
<h4>Questions</h4>
<ol>
<li>Comment accueillez-vous Mme GARNIER et répondez-vous à son inquiétude ?</li>
<li>Quelles protections installez-vous dans l'appartement et la cage d'escalier ?</li>
<li>Indiquez le matériel et la technique d'emballage pour : les assiettes, les verres à pied, le téléviseur, la peinture à l'huile, le miroir.</li>
<li>Que faites-vous de la bouteille de gaz, de la boîte à bijoux, du chat et des plantes ?</li>
<li>L'armoire et le lit doivent-ils être démontés par l'équipe dans la formule standard ? Décrivez la méthode.</li>
<li>Proposez un système de marquage des cartons pour ce déménagement.</li>
<li>À 10 h 30, il reste encore la moitié de la vaisselle et tout le séjour. Que faites-vous ?</li>
<li>Citez deux gestes RSE applicables à ce chantier.</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Accueil et inquiétude</h4>
<p>Se présenter avec le collègue, nommer l'entreprise, rappeler le programme (emballage du fragile ce matin, chargement demain). Écouter, reconnaître l'émotion et rassurer par des faits : <em>« Je comprends votre inquiétude après une mauvaise expérience. Nous allons emballer chaque objet fragile individuellement, dans des caisses adaptées, et vous pouvez nous signaler ce qui compte le plus pour vous. »</em> Faire un tour rapide pour repérer les objets sensibles, et reformuler ses demandes. Ne jamais promettre « zéro casse » ni une indemnisation : renvoyer, si elle le demande, aux conditions générales et à sa déclaration de valeur.</p>
<h4>2. Protections</h4>
<p>Tapis ou film de protection sur le sol du séjour et de l'entrée, protège-portes sur la porte palière et les portes des pièces, couvertures sur la rampe d'escalier et protège-angles sur les angles des paliers (pas d'ascenseur : le portage se fera par l'escalier le lendemain, mais les protections peuvent être posées dès le jeudi si les cartons sont descendus en partie, ou le vendredi matin). Zone de travail dégagée pour l'emballage.</p>
<h4>3. Emballage</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Objet</th><th>Matériel</th><th>Technique</th></tr>
<tr><td>24 assiettes</td><td>Caisses à vaisselle, papier d'emballage neutre</td><td>Chaque assiette emballée, posée sur la tranche, fond de caisse garni, vides comblés ; plusieurs caisses pour limiter le poids</td></tr>
<tr><td>18 verres à pied</td><td>Caisses à alvéoles, papier de soie</td><td>Papier dans la coupe et autour du pied, un verre par alvéole, debout ; marquage FRAGILE – HAUT</td></tr>
<tr><td>Téléviseur</td><td>Papier bulle, couverture, carton plat ou protection d'écran</td><td>Photo des branchements, câbles dans un sachet étiqueté, écran protégé sans pression sur la dalle, transport debout</td></tr>
<tr><td>Peinture à l'huile</td><td>Papier neutre, protège-angles, carton à tableau ou deux plaques de carton</td><td>Pas de film ni de bulle au contact direct de la peinture ; coins protégés ; transport debout</td></tr>
<tr><td>Grand miroir</td><td>Protège-angles, papier bulle, carton ajusté ou couverture et carton</td><td>Transport debout, marquage « VERRE – FRAGILE », jamais à plat sous d'autres objets</td></tr>
</table>
<p>Les bocaux de confiture : verre et denrées ; à emballer comme de la verrerie s'ils sont acceptés, ou à laisser transporter par la cliente selon les conditions générales.</p>
<h4>4. Objets particuliers</h4>
<ul>
<li><strong>Bouteille de gaz</strong> : non prise en charge ; on l'explique poliment à Mme GARNIER (conditions générales), qui la transporte elle-même selon les règles ou la rapporte à un point de vente.</li>
<li><strong>Boîte à bijoux</strong> : on lui conseille de la garder avec elle ; on ne l'emballe pas.</li>
<li><strong>Chat</strong> : demander à la cliente de l'isoler dans une pièce fermée ou une caisse de transport pendant le chantier, avec une affichette « ne pas ouvrir » ; il ne voyage pas dans le fourgon.</li>
<li><strong>Plantes</strong> : vérifier ce que prévoient le devis et les conditions générales ; si elles sont acceptées, pots emballés, terre protégée, chargement en dernier ; sinon, la cliente les transporte.</li>
</ul>
<h4>5. Armoire et lit</h4>
<p>Dans la formule standard de MÉRIDIA, le démontage et le remontage sont faits par l'entreprise (à vérifier sur le devis). Ils peuvent être réalisés le jeudi si le planning le permet ou le vendredi. Méthode : vider (cliente), photographier, démonter dans l'ordre inverse du montage, visserie en sachets étiquetés (« Armoire chambre – portes », « Lit pin – traverses »), repères sur les pièces, panneaux regroupés et protégés par couvertures. Le pin est un bois tendre : visser sans forcer au remontage.</p>
<h4>6. Marquage</h4>
<p>Numérotation continue (C1, C2...), pièce de destination dans le logement de Lyon 7e (« CUISINE », « SÉJOUR », « CHAMBRE »), code couleur par pièce, contenu sommaire, mentions FRAGILE / HAUT / VERRE. Marquage sur deux côtés et le dessus. Nombre de cartons par pièce reporté sur l'inventaire. Aucune mention d'objets de valeur.</p>
<h4>7. Retard à 10 h 30</h4>
<p>Faire le point avec le collègue : prioriser ce qui est le plus fragile et le plus long (vaisselle, verres, tableaux, miroir, téléviseur), accélérer en se répartissant les pièces. Prévenir immédiatement l'exploitation (Laura MOREL) du risque de dépassement : elle décide d'un éventuel renfort, d'un prolongement ou d'un complément le vendredi matin, dans le cadre du contrat. Informer Mme GARNIER calmement de l'organisation retenue. Ne pas bâcler l'emballage pour tenir l'horaire.</p>
<h4>8. RSE</h4>
<ul>
<li>Utiliser des caisses à vaisselle et cartons réutilisables, récupérés après le déménagement.</li>
<li>Proposer à la cliente d'orienter les meubles ou objets qu'elle ne garde pas vers une association ou une ressourcerie, et trier les emballages usagés (carton, film plastique) en filière de recyclage.</li>
</ul>
`,
      },
    ],
  },
];
