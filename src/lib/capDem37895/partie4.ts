import type { CourseChapter } from "../courseContent";

export const CAPDEM37895_PARTIE4: CourseChapter[] = [
  {
    title: "Chapitre 7 – BC03 : conduite du VUL et utilisation d'un chariot élévateur de catégorie 3",
    description:
      "Ce chapitre couvre le bloc BC03 du CAP Déménageur sur véhicule utilitaire léger : prendre en charge un véhicule, une caisse mobile ou un conteneur, conduire le véhicule et utiliser un chariot élévateur de catégorie 3. Vous apprendrez à réaliser le tour du véhicule et à remplir la fiche de prise en charge, à connaître les caractéristiques d'un fourgon capitonné et à atteler une remorque en respectant les règles du permis B, de la mention B96 et du permis BE. Une large place est faite à la conduite en charge, à la sécurité routière et à l'éco-conduite, car le risque routier est la première cause de mortalité au travail. La seconde moitié du chapitre traite du chariot élévateur frontal en porte-à-faux de catégorie 3 selon la recommandation R489 : stabilité, plaque de charge, vérifications de prise de poste, circulation, prise et dépose en hauteur, autorisation de conduite. Le chapitre se termine par la présentation de l'épreuve EP3, un quiz et un cas pratique au garde-meubles de Saint-Priest de MÉRIDIA DÉMÉNAGEMENTS.",
    sections: [
      {
        title: "7.1 – Prendre en charge un véhicule, une caisse mobile, un conteneur",
        content: `
<h3>Pourquoi la prise en charge est une étape à part entière</h3>
<p>Avant de partir en mission, l'apprenti(e) déménageur ne monte pas simplement dans le fourgon. Il <strong>prend en charge</strong> un véhicule, c'est-à-dire qu'il vérifie qu'il est en état de rouler, qu'il est complet et que les documents sont présents. À partir de cette prise en charge, c'est lui qui est responsable du véhicule pendant la mission. Un défaut non signalé au départ (rayure, pneu abîmé, feu cassé) pourra lui être reproché au retour.</p>

<h3>Le tour du véhicule : la méthode en 6 étapes</h3>
<p>Chez MÉRIDIA DÉMÉNAGEMENTS, le chef d'équipe Julien FAVRE demande à chaque conducteur de faire le tour du fourgon <strong>toujours dans le même sens</strong>, pour ne rien oublier. Voici la méthode.</p>
<ol>
<li><strong>Avant du véhicule</strong> : pare-brise (impacts, fissures dans le champ de vision), essuie-glaces, phares, clignotants, plaque d'immatriculation lisible.</li>
<li><strong>Côté conducteur</strong> : rétroviseur (fixation, miroir intact), pneu avant et arrière, carrosserie, porte latérale si elle existe.</li>
<li><strong>Arrière</strong> : portes arrière (fermeture, joints), hayon élévateur, feux arrière, feux stop, feu de recul, plaque, dispositif d'attelage si présent.</li>
<li><strong>Côté passager</strong> : mêmes points que le côté conducteur, porte latérale coulissante.</li>
<li><strong>Sous le capot</strong> (moteur froid, véhicule à plat) : niveaux d'huile, de liquide de refroidissement, de lave-glace, de liquide de frein ; absence de fuite sous le véhicule.</li>
<li><strong>Dans la cabine et la caisse</strong> : tableau de bord (voyants), klaxon, ceintures, documents de bord, kit de sécurité, propreté, matériel de déménagement présent.</li>
</ol>

<h3>Les pneumatiques</h3>
<p>Le pneu est le seul contact entre le véhicule et la route. Un fourgon chargé à 3,5 t met les pneus à rude épreuve.</p>
<ul>
<li><strong>Usure</strong> : la profondeur minimale légale des sculptures est de <strong>1,6 mm</strong>. Les témoins d'usure (petits bossages au fond des rainures) permettent de le vérifier à l'œil.</li>
<li><strong>Pression</strong> : elle se contrôle à froid, selon les valeurs du constructeur (étiquette dans la feuillure de porte ou sur la trappe à carburant). Il existe souvent une pression « véhicule chargé » plus élevée.</li>
<li><strong>État</strong> : pas de hernie, de coupure profonde, de déformation, de corps étranger planté.</li>
<li><strong>Roue de secours</strong> ou kit anti-crevaison présent.</li>
</ul>

<h3>Éclairage et signalisation</h3>
<p>Avec un collègue, on vérifie en 1 minute : feux de position, croisement, route, clignotants (avant, arrière, répétiteurs latéraux), feux de détresse, feux stop, feu de recul, antibrouillard arrière, éclairage de plaque. Seul, on utilise le reflet sur une vitrine ou un mur. Un feu stop défaillant sur un fourgon qui freine fort en charge, c'est un risque de choc par l'arrière.</p>

<h3>Rétroviseurs et visibilité</h3>
<p>Un fourgon capitonné n'a <strong>pas de lunette arrière utilisable</strong> : les rétroviseurs extérieurs sont donc vitaux. On les règle <strong>avant</strong> de démarrer, une fois le siège et le volant réglés. Le rétroviseur doit montrer un petit morceau du flanc du véhicule et le maximum de chaussée.</p>

<h3>Les documents de bord</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Document</th><th>À quoi il sert</th><th>Vérification</th></tr>
<tr><td>Permis de conduire du conducteur</td><td>Prouver le droit de conduire ce véhicule (et cet ensemble si remorque)</td><td>Catégorie adaptée (B, B96, BE), permis valide</td></tr>
<tr><td>Certificat d'immatriculation (carte grise) du fourgon</td><td>Identifier le véhicule, ses masses (PTAC, PTRA)</td><td>Original ou copie selon la politique de l'entreprise, correspondance avec la plaque</td></tr>
<tr><td>Certificat d'immatriculation de la remorque</td><td>Obligatoire pour une remorque dont le PTAC dépasse 500 kg</td><td>Présent si la remorque est attelée</td></tr>
<tr><td>Justificatif d'assurance</td><td>Prouver que le véhicule est assuré</td><td>Selon les règles en vigueur (à vérifier sur service-public.fr)</td></tr>
<tr><td>Contrôle technique</td><td>Prouver que le véhicule est apte à circuler</td><td>Date de validité sur le certificat d'immatriculation ou la vignette</td></tr>
<tr><td>Documents de la mission</td><td>Ordre de mission, lettre de voiture, déclaration de valeur, plan d'accès</td><td>Complets, adresses vérifiées</td></tr>
</table>

<h3>Le kit de sécurité</h3>
<p>Le Code de la route impose à bord de tout véhicule :</p>
<ul>
<li>un <strong>gilet de haute visibilité</strong>, à portée de main du conducteur (on doit pouvoir l'enfiler avant de sortir du véhicule) ;</li>
<li>un <strong>triangle de présignalisation</strong>.</li>
</ul>
<p>En entreprise, on ajoute souvent : trousse de premiers secours, extincteur, lampe, gants.</p>

<h3>La propreté et l'équipement de la caisse</h3>
<p>Un fourgon de déménagement est un outil de travail présenté au client. Caisse propre et balayée, couvertures pliées, sangles rangées, sol sec : c'est la première image de l'entreprise. On vérifie aussi la présence du matériel prévu par la fiche de mission (diables, chariots à meubles, sangles d'arrimage, couvertures, cartons, adhésif, outillage de démontage).</p>

<h3>La fiche de prise en charge</h3>
<p>Tout ce qui a été constaté est noté sur une <strong>fiche de prise en charge</strong> (papier ou application). Elle contient en général :</p>
<ul>
<li>date, heure, nom du conducteur, immatriculation, kilométrage, niveau de carburant ;</li>
<li>un schéma du véhicule sur lequel on marque les dommages existants (rayure, choc, bris) ;</li>
<li>une liste de contrôle cochée (pneus, éclairage, niveaux, documents, kit) ;</li>
<li>les anomalies à signaler et la décision : départ autorisé ou véhicule immobilisé ;</li>
<li>la signature du conducteur et, si possible, de l'exploitante (chez MÉRIDIA, Laura MOREL).</li>
</ul>
<p><strong>Règle d'or</strong> : un défaut qui touche la sécurité (freins, pneu lisse, feu stop hors service, direction) = <strong>on ne part pas</strong> et on prévient l'exploitation. Un défaut esthétique = on le note et on part.</p>

<h3>Caisse mobile et conteneur</h3>
<p>Dans certains déménagements longue distance ou pour le stockage, les biens voyagent dans une <strong>caisse mobile</strong> (caisse amovible posée sur un porteur) ou un <strong>conteneur</strong> (garde-meubles en bois, conteneur maritime). Leur prise en charge suit la même logique : état extérieur (chocs, trous, étanchéité), portes et fermetures, numéro d'identification, scellé si prévu, propreté intérieure, plancher sain. On note l'état sur un document, avec photos datées si l'entreprise le demande.</p>
`,
      },
      {
        title: "7.2 – Le fourgon capitonné : caractéristiques et gabarit",
        content: `
<h3>Qu'est-ce qu'un fourgon capitonné ?</h3>
<p>C'est un véhicule utilitaire léger dont la caisse est <strong>garnie intérieurement</strong> (panneaux de bois, mousse ou tissu) et équipée de <strong>lisses d'arrimage</strong> (rails sur les parois) pour fixer les sangles. Le capitonnage protège le mobilier des chocs contre les parois. La flotte de MÉRIDIA compte 6 fourgons capitonnés de 20 m³ (PTAC 3,5 t, permis B) et 2 fourgons de 12 m³.</p>

<h3>Les masses à connaître</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Sigle</th><th>Signification</th><th>Où la trouver</th></tr>
<tr><td>PV ou poids à vide</td><td>Masse du véhicule sans chargement</td><td>Certificat d'immatriculation (rubrique G) ou fiche constructeur</td></tr>
<tr><td>PTAC</td><td>Poids total autorisé en charge : masse maximale du véhicule chargé</td><td>Certificat d'immatriculation (rubrique F.2)</td></tr>
<tr><td>CU (charge utile)</td><td>Ce que l'on peut charger : CU = PTAC – poids à vide (conducteur et passagers compris)</td><td>À calculer</td></tr>
<tr><td>PTRA</td><td>Poids total roulant autorisé : masse maximale de l'ensemble véhicule + remorque</td><td>Certificat d'immatriculation (rubrique F.3)</td></tr>
</table>
<p><strong>Exemple chiffré</strong> : un fourgon 20 m³ de PTAC 3 500 kg pèse 2 450 kg à vide. Sa charge utile est de 3 500 – 2 450 = <strong>1 050 kg</strong>. Avec trois déménageurs à bord (environ 240 kg), il reste environ 810 kg pour le mobilier. Un déménagement de 20 m³ peut dépasser ce poids (un piano droit seul pèse souvent plus de 200 kg). D'où l'importance de l'estimation du volume et du poids par le visiteur-métreur Karim BENSALAH lors de la visite technique.</p>
<h3>Les dimensions et le gabarit</h3>
<ul>
<li><strong>Hauteur</strong> : un fourgon 20 m³ dépasse souvent 3 m de haut. La hauteur exacte doit être connue du conducteur (étiquette en cabine). Ponts, parkings souterrains, portails, branches d'arbres, stations-service couvertes, drive : chaque année des caisses sont arrachées par une hauteur limitée mal évaluée.</li>
<li><strong>Largeur</strong> : avec les rétroviseurs, elle dépasse nettement celle d'une voiture. Attention aux rues étroites des centres anciens (Vieux-Lyon, Croix-Rousse) et aux passages de portes cochères.</li>
<li><strong>Longueur</strong> : elle influence le rayon de braquage et la place nécessaire pour stationner.</li>
</ul>

<h3>Le porte-à-faux</h3>
<p>Le <strong>porte-à-faux arrière</strong> est la partie du véhicule qui dépasse en arrière de l'essieu arrière. Sur un fourgon à grande caisse, il est important. Conséquences :</p>
<ul>
<li>en virage serré, l'arrière <strong>balaie vers l'extérieur</strong> (on peut accrocher un poteau ou une voiture garée du côté opposé au virage) ;</li>
<li>à la sortie d'une rampe ou d'un dos-d'âne, l'arrière peut <strong>toucher le sol</strong> ;</li>
<li>le hayon replié augmente encore ce porte-à-faux.</li>
</ul>

<h3>Les angles morts</h3>
<p>Un fourgon capitonné a des angles morts beaucoup plus grands qu'une voiture : tout l'arrière, la zone à droite de la cabine, et la zone juste devant le capot pour un piéton de petite taille. Les cyclistes et les trottinettes sont les usagers les plus exposés, notamment quand le fourgon tourne à droite. Règles pratiques :</p>
<ul>
<li>regarder <strong>deux fois</strong> dans le rétroviseur droit avant de tourner à droite ;</li>
<li>se décaler légèrement avant de tourner pour ne pas laisser un « couloir » à un deux-roues ;</li>
<li>en marche arrière : <strong>toujours un guide</strong> (voir 7.4).</li>
</ul>

<h3>Le hayon élévateur</h3>
<p>Le hayon est une plate-forme élévatrice à l'arrière du fourgon. Il évite de porter les charges lourdes du sol jusqu'au plancher de la caisse, ce qui réduit la fatigue et le risque de troubles musculosquelettiques. Règles d'utilisation :</p>
<ul>
<li>respecter la <strong>charge maximale</strong> inscrite sur le hayon ;</li>
<li>personne sous la plate-forme ni dans sa zone de manœuvre ;</li>
<li>charge placée au centre, freinée ou calée (meuble sur roulettes, diable) ;</li>
<li>remettre le hayon en position route et le verrouiller avant de rouler.</li>
</ul>

`,
      },
      {
        title: "7.3 – Atteler une remorque : vérifications et permis B, B96, BE",
        content: `
<h3>Le permis nécessaire</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Permis exigé</th></tr>
<tr><td>Véhicule de PTAC ≤ 3 500 kg seul</td><td>Permis B</td></tr>
<tr><td>Véhicule B + remorque de PTAC ≤ 750 kg</td><td>Permis B</td></tr>
<tr><td>Véhicule B + remorque de PTAC &gt; 750 kg, si la somme des PTAC ≤ 3 500 kg</td><td>Permis B</td></tr>
<tr><td>Véhicule B + remorque de PTAC &gt; 750 kg, si la somme des PTAC est comprise entre 3 500 kg et 4 250 kg</td><td>Permis B avec mention <strong>B96</strong> (formation de 7 h, sans examen)</td></tr>
<tr><td>Somme des PTAC supérieure à 4 250 kg (remorque jusqu'à 3 500 kg)</td><td>Permis <strong>BE</strong></td></tr>
</table>
<p><strong>Exemple 1</strong> : fourgon MÉRIDIA de PTAC 3 500 kg + remorque bâchée de PTAC 750 kg. La remorque ne dépasse pas 750 kg : <strong>le permis B suffit</strong>, même si la somme fait 4 250 kg.</p>
<p><strong>Exemple 2</strong> : le même fourgon + un monte-meubles sur remorque de PTAC 1 300 kg. La remorque dépasse 750 kg et la somme fait 4 800 kg : il faut le <strong>permis BE</strong>.</p>
<p>Le permis n'est qu'une partie de la vérification : il faut aussi respecter le <strong>PTRA</strong> du fourgon (rubrique F.3 du certificat d'immatriculation) et la <strong>masse remorquable</strong> indiquée par le constructeur. Si le PTRA est inférieur à la somme réelle, l'ensemble est interdit, quel que soit le permis.</p>

<h3>Avant d'atteler : vérifications</h3>
<ul>
<li>Le fourgon a un dispositif d'attelage homologué (boule, rotule) en bon état.</li>
<li>La remorque : pneus, feux, bâche et sangles de bâche, plancher, ridelles, roue jockey, frein de parc si elle en a un.</li>
<li>Documents : certificat d'immatriculation de la remorque si son PTAC dépasse 500 kg, plaque d'immatriculation à l'arrière de la remorque.</li>
<li>La remorque est chargée correctement : environ 60 % de la charge vers l'avant de l'essieu, pour garder une légère pression sur la boule, sans dépasser la charge verticale admise sur l'attelage (indiquée par le constructeur).</li>
</ul>

<h3>Atteler pas à pas</h3>
<ol>
<li>Reculer le fourgon <strong>avec un guide</strong> jusqu'à placer la boule sous la tête d'attelage.</li>
<li>Serrer le frein de parc du fourgon.</li>
<li>Descendre la tête d'attelage sur la boule (avec la roue jockey) jusqu'au clic de verrouillage ; vérifier l'<strong>indicateur de verrouillage</strong> (souvent un témoin vert).</li>
<li>Tenter de soulever la flèche : la tête ne doit pas se dégager.</li>
<li>Attacher le <strong>câble de rupture</strong> (remorque freinée) ou l'<strong>attache de sécurité secondaire</strong> (remorque non freinée) à l'anneau prévu, jamais autour de la boule elle-même si la notice l'interdit.</li>
<li>Brancher la <strong>prise électrique</strong> et vérifier tous les feux de la remorque avec un collègue.</li>
<li>Remonter et bloquer la roue jockey, desserrer le frein de parc de la remorque.</li>
<li>Faire quelques mètres et un freinage doux pour vérifier le comportement.</li>
</ol>

`,
      },
      {
        title: "7.4 – Conduire un VUL chargé en sécurité",
        content: `
<h3>Anticiper</h3>
<p>Anticiper, c'est voir loin pour agir tôt. Le regard doit porter à 12 secondes devant le véhicule en ville et plus loin sur route. On repère : feux qui vont passer au rouge, piétons près d'un passage, véhicule qui va sortir d'un stationnement, bus à l'arrêt, ralentissement sur autoroute. Un conducteur qui anticipe freine moins souvent et moins fort, ce qui protège aussi le chargement.</p>

<h3>Les distances de sécurité</h3>
<p>La règle minimale est de laisser un intervalle correspondant à au moins <strong>2 secondes</strong> avec le véhicule qui précède. Méthode : quand le véhicule de devant passe un repère fixe (panneau, arbre), on compte « un-mille, deux-mille ». Si on passe le repère avant d'avoir fini, on est trop près.</p>

<h3>Freiner en charge</h3>
<p>La distance d'arrêt = distance parcourue pendant le temps de réaction + distance de freinage. À 90 km/h, on parcourt 25 m par seconde : avec 1 seconde de réaction, on a déjà fait 25 m avant même de freiner. Plus le véhicule est lourd, plus l'énergie à dissiper est grande, plus la distance de freinage s'allonge, surtout sur sol mouillé.</p>
<p>Calcul : vitesse en km/h ÷ 3,6 = vitesse en mètres par seconde.</p>
<p>En descente longue (route de montagne vers Chambéry ou Annecy), on utilise le <strong>frein moteur</strong> en rétrogradant, pour ne pas faire chauffer les freins.</p>

<h3>Le vent latéral</h3>
<p>Un fourgon capitonné présente une grande surface au vent. Sur un viaduc, en sortie de tunnel, en rase campagne ou lors d'un dépassement par un poids lourd, une rafale peut déporter le véhicule. Réflexes : réduire la vitesse, tenir le volant à deux mains, anticiper les zones signalées par une manche à air ou un panneau, ne pas surcorriger. À vide, le fourgon est encore plus sensible au vent.</p>

<h3>Les virages</h3>
<ul>
<li>Ralentir <strong>avant</strong> le virage, en ligne droite.</li>
<li>Garder le pied légèrement sur l'accélérateur dans le virage pour stabiliser.</li>
<li>Se souvenir que le centre de gravité est haut : un virage pris trop vite peut provoquer un renversement, et le chargement mal arrimé peut basculer.</li>
<li>En virage serré, surveiller le porte-à-faux arrière.</li>
</ul>

<h3>Les giratoires</h3>
<ul>
<li>Céder le passage aux véhicules déjà engagés (sauf signalisation contraire).</li>
<li>Se placer selon la sortie, mettre le clignotant pour sortir.</li>
<li>Avec un fourgon long ou une remorque, on peut avoir besoin de plus de place : prendre un rayon large et surveiller les deux-roues à droite.</li>
</ul>

<h3>La marche arrière avec guidage</h3>
<p>Une grande partie des accidents de fourgon en déménagement se produit à faible vitesse, en marche arrière, devant le domicile du client. Règle MÉRIDIA : <strong>pas de marche arrière sans guide</strong> dès que la visibilité est réduite.</p>
<ul>
<li>Le guide se place <strong>à l'arrière gauche</strong> du véhicule, visible dans le rétroviseur du conducteur, jamais derrière le véhicule ni entre le véhicule et un mur.</li>
<li>On convient des gestes avant de commencer : avancer, reculer, tourner, stop.</li>
<li>Si le conducteur ne voit plus le guide : <strong>il s'arrête immédiatement</strong>.</li>
<li>On recule au pas, vitre baissée, radio coupée pour entendre.</li>
</ul>

<h3>Le stationnement en ville</h3>
<p>Le déménagement impose souvent de stationner au plus près de l'immeuble. En pratique :</p>
<ul>
<li>la plupart des communes demandent une <strong>autorisation de stationnement</strong> (ou de voirie) pour réserver l'emplacement le jour du déménagement ; elle est demandée en avance par l'entreprise ou le client auprès de la mairie (à Lyon, auprès des services de la Ville ou de la Métropole selon le cas) ;</li>
<li>on installe la signalisation prévue par l'autorisation (panneaux, barrières) ;</li>
<li>on sécurise la zone de travail (balisage, passage piéton maintenu).</li>
</ul>

`,
      },
      {
        title: "7.5 – Sécurité routière et risque routier professionnel",
        content: `
<h3>Le risque routier : première cause de mortalité au travail</h3>
<p>En France, les accidents de la route liés au travail (en mission ou sur le trajet domicile-travail) sont la <strong>première cause de décès au travail</strong>. Pour un déménageur, la route fait partie du métier : chaque mission commence et finit par un trajet. L'employeur doit intégrer ce risque dans le document unique d'évaluation des risques (DUERP), et le conducteur doit appliquer les règles.</p>
<p>Les données chiffrées à jour sont publiées par l'Observatoire national interministériel de la sécurité routière (ONISR) et l'Assurance maladie – Risques professionnels : consultez-les sur les sites officiels pour l'année en cours.</p>

<h3>La vitesse</h3>
<p>La vitesse aggrave tous les accidents : plus on va vite, plus la distance d'arrêt est longue et plus le choc est violent. Rappels :</p>
<ul>
<li>respecter les limitations, qui sont des <strong>maximums</strong> et non des objectifs ;</li>
<li>adapter la vitesse à la charge, à la météo, à la visibilité, à la circulation ;</li>
<li>la pression du planning ne justifie jamais un excès de vitesse : on prévient l'exploitante en cas de retard.</li>
</ul>

<h3>L'alcool</h3>
<ul>
<li>Taux maximal autorisé : <strong>0,5 g/l de sang</strong> (0,25 mg/l d'air expiré) ; <strong>0,2 g/l</strong> pour les titulaires d'un permis probatoire (jeunes conducteurs).</li>
<li>Un verre « standard » (bière, vin, apéritif servis dans un bar) fait monter le taux d'environ 0,20 à 0,25 g/l chez la plupart des personnes ; l'alcool s'élimine lentement (environ 0,10 à 0,15 g/l par heure) et rien n'accélère l'élimination (ni café, ni eau, ni sport).</li>
</ul>
<p>Un apprenti(e) en début de conduite est le plus souvent en permis probatoire : en pratique, <strong>zéro alcool</strong>.</p>

<h3>Les stupéfiants</h3>
<p>Conduire après avoir consommé des stupéfiants (cannabis, cocaïne…) est un <strong>délit</strong>, quel que soit le taux détecté. Le cannabis allonge le temps de réaction, réduit la vigilance et perturbe la perception des distances ; ses effets peuvent durer plusieurs heures et être détectés bien après. L'association alcool + cannabis multiplie fortement le risque d'accident mortel.</p>

<h3>La fatigue et la somnolence</h3>
<p>Le déménagement est un métier physique : après une journée de portage, la conduite du retour est une période à risque. Signes d'alerte : bâillements, paupières lourdes, raideur de la nuque, oubli des derniers kilomètres, difficulté à garder une trajectoire. Seule solution efficace : <strong>s'arrêter</strong> et faire une sieste de 15 à 20 minutes. Il est recommandé de faire une pause au moins toutes les 2 heures de conduite. Ouvrir la fenêtre ou monter le son ne font que retarder de quelques minutes.</p>

<h3>Le téléphone</h3>
<ul>
<li>Le téléphone <strong>tenu en main</strong> en conduisant est interdit.</li>
<li>Les oreillettes, casques et écouteurs sont également interdits au volant.</li>
<li>Même avec un système mains libres intégré au véhicule, la conversation téléphonique diminue l'attention : la Sécurité routière recommande de ne pas téléphoner en conduisant.</li>
<li>Lire ou écrire un message est particulièrement dangereux : à 50 km/h, 5 secondes les yeux sur l'écran = environ 70 m parcourus « à l'aveugle ».</li>
</ul>
<p>Chez MÉRIDIA, la règle est simple : l'exploitante Laura MOREL n'appelle pas un conducteur dont elle sait qu'il roule ; elle appelle le chef d'équipe passager, ou le conducteur rappelle à l'arrêt.</p>

`,
      },
      {
        title: "7.6 – L'éco-conduite et les zones à faibles émissions",
        content: `
<h3>Éco-conduite : conduire mieux, consommer moins</h3>
<p>L'éco-conduite regroupe des gestes simples qui réduisent la consommation de carburant (souvent de l'ordre de 10 à 15 % selon l'ADEME et les organismes de formation), l'usure du véhicule et le risque d'accident. Pour une entreprise comme MÉRIDIA, avec 8 fourgons, l'enjeu est économique et environnemental.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Geste</th><th>Pourquoi</th></tr>
<tr><td>Passer les rapports tôt, rouler en régime moteur modéré</td><td>Moins de carburant, moins de bruit</td></tr>
<tr><td>Anticiper et utiliser le frein moteur</td><td>En décélération, la plupart des moteurs modernes ne consomment presque plus ; on use moins les freins</td></tr>
<tr><td>Réduire un peu la vitesse sur autoroute</td><td>La résistance de l'air augmente très vite avec la vitesse, surtout pour un fourgon haut</td></tr>
<tr><td>Couper le moteur lors des arrêts prolongés (chargement, attente)</td><td>Un moteur qui tourne pendant le chargement consomme et pollue devant l'immeuble du client</td></tr>
<tr><td>Pneus gonflés à la bonne pression</td><td>Un pneu sous-gonflé augmente la consommation et s'use plus vite</td></tr>

</table>

<h3>Les zones à faibles émissions (ZFE)</h3>
<p>Une ZFE est un territoire dans lequel la circulation de certains véhicules est restreinte selon leur niveau de pollution, identifié par la <strong>vignette Crit'Air</strong> (certificat qualité de l'air) collée sur le pare-brise. La Métropole de Lyon a mis en place une ZFE. Les catégories de véhicules concernées, le périmètre, les dérogations et le calendrier ont évolué plusieurs fois et dépendent aussi des décisions nationales.</p>
<p>Pour un déménageur, les conséquences pratiques sont :</p>
<ul>
<li>vérifier que chaque fourgon possède sa vignette Crit'Air et connaître sa classe ;</li>
<li>savoir si l'adresse de chargement ou de livraison est dans le périmètre ;</li>
<li>connaître les éventuelles dérogations (professionnels, horaires) ;</li>
<li><strong>règles en vigueur à vérifier sur le site de la Métropole de Lyon</strong> et sur le site officiel des certificats Crit'Air avant chaque mission dans une zone concernée. D'autres agglomérations (Grenoble, par exemple) ont leurs propres règles.</li>
</ul>
`,
      },
      {
        title: "7.7 – Le chariot élévateur de catégorie 3 : cadre, stabilité et plaque de charge",
        content: `
<h3>La recommandation R489 et la catégorie 3</h3>
<p>La recommandation <strong>R489</strong> de l'Assurance maladie – Risques professionnels porte sur l'utilisation en sécurité des chariots automoteurs de manutention à conducteur porté. Elle classe les chariots en catégories. La <strong>catégorie 3</strong> correspond aux <strong>chariots élévateurs frontaux en porte-à-faux de capacité inférieure ou égale à 6 000 kg</strong>. Au-delà de 6 000 kg, il s'agit de la catégorie 4. Le chariot de MÉRIDIA (2,5 t) est donc de catégorie 3.</p>
<p>« Frontal en porte-à-faux » signifie que la charge est portée <strong>devant les roues avant</strong>, en dehors de la base du chariot, et équilibrée par un contrepoids à l'arrière.</p>

<h3>L'autorisation de conduite</h3>
<p>Le Code du travail (articles R4323-55 à R4323-57) impose que la conduite d'un chariot élévateur soit réservée aux travailleurs qui ont reçu une <strong>autorisation de conduite délivrée par l'employeur</strong>. Pour la délivrer, l'employeur s'appuie sur trois éléments :</p>
<ol>
<li>un <strong>examen d'aptitude médicale</strong> réalisé par le médecin du travail ;</li>
<li>un <strong>contrôle des connaissances et du savoir-faire</strong> du conducteur pour la conduite en sécurité ;</li>
<li>la <strong>connaissance des lieux et des instructions</strong> à respecter sur le site (plan de circulation, zones interdites, consignes).</li>
</ol>
<p>Le <strong>CACES®</strong> (certificat d'aptitude à la conduite en sécurité) R489 catégorie 3 est le moyen <strong>recommandé</strong> par l'Assurance maladie pour réaliser le contrôle des connaissances et du savoir-faire. Le CACES® n'est pas l'autorisation de conduite : c'est l'employeur qui autorise, par écrit, et pour son site. L'autorisation est personnelle et peut être retirée.</p>

<h3>Le principe de stabilité : la balance</h3>
<p>Un chariot frontal fonctionne comme une balance (ou une bascule) dont le pivot est l'<strong>essieu avant</strong> :</p>
<ul>
<li>d'un côté, la <strong>charge</strong> sur les fourches tend à faire basculer le chariot vers l'avant ;</li>
<li>de l'autre, le <strong>contrepoids</strong> et la masse du chariot le retiennent.</li>
</ul>
<p>Ce qui compte n'est pas seulement le poids de la charge, mais son <strong>moment</strong> = poids × distance au pivot. Une même charge posée au bout des fourches crée un moment plus grand que si elle est collée au talon des fourches.</p>
<p>Le chariot est aussi soumis à la <strong>stabilité latérale</strong> : il repose sur un « triangle de sustentation » (les deux roues avant et le point d'articulation de l'essieu arrière). Si le centre de gravité de l'ensemble sort de ce triangle (virage rapide, sol en dévers, charge levée haute en circulant), le chariot se renverse sur le côté. C'est l'accident le plus grave avec un chariot frontal.</p>

<h3>Le centre de gravité de la charge</h3>
<p>Le <strong>centre de gravité</strong> (CdG) est le point où l'on peut considérer que tout le poids de la charge est concentré. Pour une caisse homogène, il est au milieu. Le <strong>centre de charge</strong> est la distance horizontale entre le talon des fourches (la face verticale des fourches) et le CdG de la charge.</p>
<p><strong>Exemple</strong> : une caisse-palette de 1,20 m de profondeur, posée contre le talon des fourches, chargée de façon homogène : son centre de charge est à 1 200 ÷ 2 = <strong>600 mm</strong>. Si le mobilier lourd est entassé au fond de la caisse, le CdG s'éloigne et la capacité réelle du chariot diminue.</p>

<h3>La plaque de charge et l'abaque</h3>
<p>Chaque chariot porte une <strong>plaque de charge</strong> (ou abaque de charge) fixée par le constructeur. Elle indique la <strong>capacité nominale</strong> (par exemple 2 500 kg) pour un <strong>centre de charge de référence</strong> (souvent 500 mm) et jusqu'à une certaine <strong>hauteur de levée</strong>. L'abaque donne les capacités réelles pour d'autres centres de charge et d'autres hauteurs.</p>
<p>Exemple de plaque de charge (valeurs fictives pour l'exercice) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Hauteur de levée</th><th>Centre de charge 500 mm</th><th>Centre de charge 600 mm</th><th>Centre de charge 700 mm</th></tr>
<tr><td>Jusqu'à 3 300 mm</td><td>2 500 kg</td><td>2 250 kg</td><td>2 000 kg</td></tr>
<tr><td>Jusqu'à 4 500 mm</td><td>2 100 kg</td><td>1 900 kg</td><td>1 700 kg</td></tr>
</table>
<p>Lecture : à 4 m de hauteur (donc dans la ligne « jusqu'à 4 500 mm ») avec un centre de charge de 600 mm, la charge maximale est de <strong>1 900 kg</strong>.</p>
<p>Si aucune valeur n'est donnée pour votre cas, on peut faire une <strong>estimation prudente</strong> avec la règle des moments : capacité ≈ capacité nominale × centre de charge de référence ÷ centre de charge réel. Exemple : 2 500 × 500 ÷ 600 ≈ 2 083 kg. Cette estimation ne remplace jamais l'abaque du constructeur : elle ne tient pas compte de la hauteur. <strong>En cas de doute, on ne lève pas.</strong></p>
`,
      },
      {
        title: "7.8 – Le chariot élévateur : prise de poste, circulation, prise et dépose de charges",
        content: `
<h3>Les vérifications de prise de poste</h3>
<p>Avant chaque utilisation, le conducteur vérifie le chariot. Chez MÉRIDIA, la fiche est affichée près du chariot au garde-meubles.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Zone</th><th>Points de contrôle</th></tr>
<tr><td>Autour du chariot</td><td>Absence de fuite au sol, pneus ou bandages (usure, entailles, pression si gonflables), carrosserie, protège-conducteur, dosseret de charge</td></tr>
<tr><td>Mât et fourches</td><td>Fourches sans fissure ni déformation, talon non usé, verrous de fourches en place ; chaînes de levage graissées, sans maillon abîmé ; flexibles hydrauliques sans fuite</td></tr>
<tr><td>Énergie</td><td>Charge de la batterie (chariot électrique) ou niveau de carburant ; bouteille de gaz bien fixée et raccordée sans fuite (chariot au GPL)</td></tr>
<tr><td>Poste de conduite</td><td>Siège réglé, ceinture ou système de retenue en état, plaque de charge lisible, notice disponible</td></tr>
<tr><td>Essais</td><td>Freins de service et de parc, direction, avertisseur sonore, éclairage, gyrophare ou signal lumineux, alarme de recul, commandes hydrauliques (levée, descente, inclinaison) qui fonctionnent sans à-coup</td></tr>
</table>
<p>Toute anomalie touchant la sécurité : chariot <strong>consigné</strong> (clé retirée, étiquette « hors service ») et responsable prévenu. Le chariot fait aussi l'objet de <strong>vérifications générales périodiques</strong> par une personne compétente, consignées dans un registre.</p>

<h3>Les règles de circulation</h3>
<ul>
<li>Ceinture ou système de retenue <strong>toujours attaché</strong> quand le chariot en est équipé.</li>
<li>Circuler <strong>fourches basses</strong> (à environ 15 cm du sol) et <strong>mât incliné vers l'arrière</strong>, en charge comme à vide.</li>
<li>Respecter le plan de circulation, la vitesse limitée du site, les priorités ; ralentir aux intersections et aux portes, klaxonner si la visibilité est réduite.</li>
<li>Si la charge masque la vue vers l'avant : circuler <strong>en marche arrière</strong>, en regardant dans le sens de la marche.</li>
<li>En pente : charge toujours <strong>du côté amont</strong>. On monte en marche avant chargé et on descend en marche arrière chargé ; à vide, c'est l'inverse. Jamais de virage dans une pente.</li>
<li>Ralentir avant de tourner : en virage, la force centrifuge pousse vers l'extérieur et peut renverser le chariot.</li>
<li>Garder ses bras, jambes et tête à l'intérieur du protège-conducteur.</li>
<li>Ne jamais circuler avec la charge levée.</li>
</ul>

<h3>Prendre une charge en hauteur (désempiler une caisse-palette)</h3>
<ol>
<li>S'approcher perpendiculairement au rack, lentement, et s'arrêter devant la charge.</li>
<li>Vérifier le poids (étiquette de la caisse, fiche de stock) et le comparer à l'abaque pour la hauteur concernée.</li>
<li>Mettre le mât à la verticale, lever les fourches à la hauteur des entrées de la caisse.</li>
<li>Écarter les fourches au maximum compatible avec la caisse, avancer jusqu'à ce que la caisse touche le talon.</li>
<li>Lever légèrement pour décoller la caisse, incliner un peu le mât vers l'arrière.</li>
<li>Reculer lentement en ligne droite, en vérifiant que rien ne se trouve derrière.</li>
<li>Descendre la charge à la hauteur de circulation <strong>avant</strong> de manœuvrer.</li>
</ol>

<h3>Déposer une charge en hauteur (stocker une caisse)</h3>
<ol>
<li>S'approcher fourches basses, s'arrêter devant l'emplacement, à l'arrêt complet.</li>
<li>Lever la charge mât incliné vers l'arrière jusqu'à dépasser légèrement le niveau de dépose.</li>
<li>Remettre le mât à la verticale, avancer lentement jusqu'à l'aplomb de l'emplacement.</li>
<li>Descendre doucement la charge sur son support, vérifier qu'elle repose correctement (pas en porte-à-faux sur la lisse).</li>
<li>Dégager les fourches en reculant, puis les descendre en position de circulation.</li>
</ol>
<p>Pendant la levée et la dépose, <strong>personne</strong> ne doit se trouver sous la charge ni dans la zone d'évolution.</p>

<h3>Les interdictions</h3>
<ul>
<li>Transporter ou lever une personne sur les fourches ou sur une palette (seul un équipement spécialement conçu pour l'élévation de personnes peut être utilisé).</li>
<li>Dépasser la capacité indiquée par l'abaque, ajouter un contrepoids « maison » ou faire monter un collègue à l'arrière pour équilibrer.</li>
<li>Laisser le chariot en pente ou dans une allée de circulation, ou quitter le chariot fourches levées ou clé sur le contact.</li>
<li>Utiliser le chariot sans autorisation de conduite ou avec un chariot d'une autre catégorie que celle pour laquelle on est autorisé.</li>
</ul>

<h3>En cas de renversement latéral</h3>
<p>Ne <strong>jamais sauter</strong> du chariot : c'est ainsi que le conducteur se fait écraser par le protège-conducteur. Il faut rester attaché, se tenir fermement au volant, s'arc-bouter avec les pieds et se pencher du côté opposé à la chute.</p>

`,
      },
      {
        title: "7.9 – L'épreuve EP3 : réalisation d'activités spécifiques",
        content: `
<h3>Ce qui est évalué</h3>
<p>L'épreuve <strong>EP3 – Réalisation d'activités spécifiques</strong> (unité UP3, <strong>coefficient 4</strong>) correspond au bloc BC03. Elle évalue :</p>
<ul>
<li>l'<strong>utilisation d'un chariot automoteur de catégorie 3</strong> (vérifications, circulation, prise et dépose de charges, respect des règles de sécurité) ;</li>
<li>la <strong>conduite d'un véhicule</strong> (prise en charge, conduite sûre et économique, manœuvres).</li>
</ul>

<h3>Les modalités</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Candidat</th><th>Modalité</th></tr>
<tr><td>Apprenti(e) d'un CFA habilité au CCF (cas du CFA EVOLUTECH)</td><td>Contrôle en cours de formation (CCF) : situations d'évaluation organisées au CFA et/ou en entreprise, au cours de la formation</td></tr>
<tr><td>Candidat en forme ponctuelle</td><td>Épreuve pratique de 1 h 25</td></tr>
</table>
`,
      },
      {
        title: "7.10 – Quiz du chapitre",
        content: `
<p><strong>1. Quelle est la profondeur minimale légale des sculptures d'un pneumatique ?</strong><br>A. 1 mm<br>B. 1,6 mm<br>C. 2,5 mm<br>D. 3 mm</p>
<p><strong>2. Un fourgon de PTAC 3 500 kg tracte une remorque de PTAC 750 kg. Quel permis faut-il au minimum ?</strong><br>A. Le permis B<br>B. Le permis B avec mention B96<br>C. Le permis BE<br>D. Le permis C1</p>
<p><strong>3. Selon la recommandation R489, un chariot élévateur frontal en porte-à-faux de 2,5 t appartient à la catégorie :</strong><br>A. 1A<br>B. 2B<br>C. 3<br>D. 5</p>
<p><strong>4. Qui délivre l'autorisation de conduite d'un chariot élévateur ?</strong><br>A. L'organisme qui fait passer le CACES®<br>B. Le médecin du travail<br>C. L'inspection du travail<br>D. L'employeur</p>
<p><strong>5. Quel intervalle minimal faut-il garder avec le véhicule qui précède ?</strong><br>A. 2 secondes<br>B. 1 seconde<br>C. 10 mètres<br>D. La longueur de son véhicule</p>
<p><strong>6. Comment circule-t-on avec un chariot élévateur chargé ?</strong><br>A. Charge levée pour mieux voir devant<br>B. Mât incliné vers l'avant<br>C. Fourches basses (environ 15 cm du sol) et mât incliné vers l'arrière<br>D. Le plus vite possible pour libérer l'allée</p>
<p><strong>7. Au volant, qu'est-ce qui est interdit ?</strong><br>A. Uniquement écrire un SMS<br>B. Le téléphone tenu en main et le port d'oreillettes ou d'écouteurs<br>C. Rien si l'on roule à moins de 50 km/h<br>D. Uniquement les appels vidéo</p>
<p><strong>8. Le chariot se renverse sur le côté. Que doit faire le conducteur ?</strong><br>A. Sauter du côté de la chute<br>B. Sauter du côté opposé à la chute<br>C. Lâcher le volant et se protéger la tête<br>D. Rester attaché, se tenir au volant, s'arc-bouter et se pencher du côté opposé</p>
<p><strong>9. Quelle est la durée de l'épreuve EP3 en forme ponctuelle ?</strong><br>A. 1 h 25<br>B. 2 h<br>C. 6 h<br>D. 20 minutes</p>
<p><strong>10. Où se place le guide lors d'une marche arrière du fourgon ?</strong><br>A. Juste derrière le véhicule, au centre<br>B. Entre le fourgon et le mur pour mesurer l'écart<br>C. À l'arrière gauche, visible dans le rétroviseur du conducteur<br>D. Dans la cabine, à côté du conducteur</p>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>1,6 mm est le minimum légal ; les témoins d'usure le signalent. En dessous, le véhicule ne part pas.</td></tr>
<tr><td>2</td><td>A</td><td>Une remorque de PTAC ≤ 750 kg peut être tractée avec le permis B, à condition de respecter le PTRA du fourgon.</td></tr>
<tr><td>3</td><td>C</td><td>La catégorie 3 regroupe les chariots frontaux en porte-à-faux de capacité ≤ 6 000 kg.</td></tr>
<tr><td>4</td><td>D</td><td>L'employeur délivre l'autorisation (aptitude médicale, contrôle des connaissances et savoir-faire, connaissance des lieux). Le CACES® est le moyen recommandé pour le contrôle, pas l'autorisation.</td></tr>
<tr><td>5</td><td>A</td><td>Au moins 2 secondes, davantage en charge, sous la pluie ou avec une remorque.</td></tr>
<tr><td>6</td><td>C</td><td>Charge basse et mât en arrière : centre de gravité bas, charge plaquée contre le tablier, bonne stabilité.</td></tr>
<tr><td>7</td><td>B</td><td>Le téléphone tenu en main et tout dispositif placé dans l'oreille sont interdits, quelle que soit la vitesse.</td></tr>
<tr><td>8</td><td>D</td><td>Sauter expose à l'écrasement par le protège-conducteur ; on reste dans la cabine, attaché.</td></tr>
<tr><td>9</td><td>A</td><td>L'épreuve pratique ponctuelle EP3 dure 1 h 25 ; les apprentis du CFA EVOLUTECH sont évalués en CCF.</td></tr>
<tr><td>10</td><td>C</td><td>Le guide doit rester visible ; si le conducteur ne le voit plus, il s'arrête.</td></tr>
</table>
`,
      },
      {
        title: "7.11 – Cas pratique corrigé : prise en charge d'un fourgon avec remorque et mise en stock au garde-meubles de Saint-Priest",
        content: `
<h3>Énoncé</h3>
<p>Lundi matin, au dépôt de Vénissieux, Julien FAVRE, chef d'équipe et maître d'apprentissage, vous confie le fourgon capitonné 20 m³ n° 4 de MÉRIDIA DÉMÉNAGEMENTS attelé à la remorque bâchée. Mission : charger chez un client fictif de Villeurbanne le mobilier destiné au garde-meubles, puis, au garde-meubles de Saint-Priest, mettre en stock 4 caisses-palettes avec le chariot élévateur frontal de 2,5 t.</p>
<p>Données :</p>
<ul>
<li>Fourgon : PTAC 3 500 kg, poids à vide 2 450 kg, PTRA (rubrique F.3) 5 000 kg. Remorque : PTAC 750 kg, sans frein.</li>
<li>Votre permis : B, obtenu il y a 14 mois (permis probatoire). Vous avez l'autorisation de conduite du chariot délivrée par MÉRIDIA après un CACES® R489 catégorie 3.</li>
<li>Lors du tour du véhicule, vous constatez : pneu arrière droit du fourgon à 1,2 mm aux témoins d'usure ; rayure de 20 cm sur la porte latérale ; feu stop gauche de la remorque qui ne s'allume pas ; un seul gilet de haute visibilité dans la cabine pour 3 occupants.</li>
<li>Au garde-meubles : caisses-palettes de 1,20 m de profondeur, chargement homogène ; C1 = 650 kg, C2 = 820 kg, C3 = 480 kg, C4 = 900 kg (dont un buffet en chêne et une armoire massive regroupés au fond de la caisse). Rack à 3 niveaux : niveau 1 au sol, niveau 2 à 2 000 mm, niveau 3 à 4 000 mm. Deux emplacements libres au niveau 3, un au niveau 2, un au niveau 1. Plaque de charge du chariot : celle de la section 7.7.</li>
</ul>
<p><strong>Questions</strong></p>
<ol>
<li>Votre permis vous autorise-t-il à conduire cet ensemble ? Vérifiez aussi le PTRA.</li>
<li>Pour chaque anomalie constatée, indiquez la décision à prendre et qui prévenir.</li>
<li>Citez les points de contrôle de l'attelage de la remorque avant le départ.</li>
<li>Proposez un emplacement pour chacune des 4 caisses et justifiez avec la plaque de charge.</li>
</ol>

<h3>Corrigé</h3>
<p><strong>1. Permis et PTRA.</strong> La remorque a un PTAC de 750 kg : le permis B suffit (une remorque ≤ 750 kg est autorisée avec le permis B, quelle que soit la somme des PTAC, ici 4 250 kg). Le PTRA du fourgon est de 5 000 kg, supérieur à 3 500 + 750 = 4 250 kg : l'ensemble est autorisé. Il faut cependant respecter le PTAC de chaque élément : ne pas charger la remorque au-delà de 750 kg au total. Le permis probatoire impose un taux d'alcool maximal de 0,2 g/l : en pratique, zéro alcool.</p>
<p><strong>2. Anomalies et décisions.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Anomalie</th><th>Gravité</th><th>Décision</th></tr>
<tr><td>Pneu à 1,2 mm</td><td>Sécurité, sous le minimum légal de 1,6 mm</td><td>Départ refusé avec ce pneu : prévenir Laura MOREL (exploitation) et Julien FAVRE ; changement du pneu ou changement de fourgon</td></tr>
<tr><td>Rayure sur la porte latérale</td><td>Esthétique</td><td>Noter sur la fiche de prise en charge (schéma, photo) ; départ possible</td></tr>
<tr><td>Feu stop gauche de la remorque</td><td>Sécurité (visibilité au freinage)</td><td>Vérifier la prise, l'ampoule ou le fusible ; si non réparable, ne pas atteler cette remorque</td></tr>
<tr><td>Un seul gilet pour 3 occupants</td><td>Obligation de bord et sécurité des passagers</td><td>Récupérer 2 gilets au dépôt avant de partir ; le signaler pour compléter le stock</td></tr>
</table>
<p><strong>3. Contrôles de l'attelage.</strong> Tête d'attelage verrouillée sur la boule (témoin) ; test en soulevant la flèche ; attache de sécurité secondaire (remorque non freinée) accrochée au point prévu ; prise électrique branchée et tous les feux testés ; roue jockey remontée et bloquée ; bâche et sangles tendues ; plaque d'immatriculation de la remorque lisible ; chargement de la remorque réparti avec un peu plus de poids vers l'avant.</p>
<p><strong>4. Emplacements des caisses.</strong> Les caisses C1, C2 et C3 sont homogènes : centre de charge 600 mm. D'après la plaque, capacité de 2 250 kg jusqu'à 3 300 mm et de 1 900 kg jusqu'à 4 500 mm. Toutes les caisses homogènes peuvent donc techniquement aller au niveau 3. La caisse C4 a ses meubles lourds au fond : son centre de gravité est plus loin que 600 mm, il faut l'estimer prudemment (par exemple 800 mm, hors abaque à 4 m) ; on la place au <strong>niveau 1 (sol)</strong> sans la lever haut. Bonne pratique : les charges les plus lourdes en bas.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Caisse</th><th>Poids</th><th>Emplacement</th><th>Justification</th></tr>
<tr><td>C4</td><td>900 kg, CdG décalé</td><td>Niveau 1 (sol)</td><td>Charge la plus lourde, centre de gravité incertain : pas de levée en hauteur</td></tr>
<tr><td>C2</td><td>820 kg</td><td>Niveau 2 (2 000 mm)</td><td>820 kg ≤ 2 250 kg (ligne jusqu'à 3 300 mm, 600 mm)</td></tr>
<tr><td>C1</td><td>650 kg</td><td>Niveau 3 (4 000 mm)</td><td>650 kg ≤ 1 900 kg (ligne jusqu'à 4 500 mm, 600 mm)</td></tr>
<tr><td>C3</td><td>480 kg</td><td>Niveau 3 (4 000 mm)</td><td>480 kg ≤ 1 900 kg ; la plus légère en haut</td></tr>
</table>
<p>On vérifie aussi que la charge admissible du rack (indiquée sur la plaque de l'échelle de rayonnage) n'est pas dépassée, et on signale au magasinier qu'il faudra refaire la caisse C4 en répartissant le mobilier lourd au centre.</p>
`,
      },
    ],
  },
  {
    title: "Chapitre 8 – Prévention-santé-environnement, sauvetage secourisme du travail et RSE",
    description:
      "Ce chapitre prépare au bloc BC07 Prévention-santé-environnement (PSE) du CAP, dont le programme a été fixé par l'arrêté du 3 avril 2019, et complète les compétences de maîtrise des risques professionnels du bloc BC02. Il présente les trois démarches d'analyse utilisées en PSE : l'approche par le risque, par le travail et par l'accident. Il traite de la santé du déménageur (sommeil, alimentation, hydratation, addictions et conduite) et de son environnement de travail (bruit, chaleur, froid, travail en extérieur). Il détaille les risques du métier, le document unique et les acteurs de la prévention, de l'employeur à la CARSAT. Une partie importante est consacrée à la conduite à tenir face à une situation d'urgence selon la démarche du sauveteur secouriste du travail (SST). Le chapitre aborde enfin la consommation (budget, contrat, achat) et la responsabilité sociétale des entreprises dans le déménagement : déchets, réemploi, dons, éco-conduite et ZFE. Il se termine par un quiz et un cas pratique d'analyse d'accident par l'arbre des causes.",
    sections: [
      {
        title: "8.1 – La PSE au CAP : programme et démarches d'analyse",
        content: `
<h3>Qu'est-ce que la PSE ?</h3>
<p>La <strong>prévention-santé-environnement</strong> est un enseignement général commun à tous les CAP. Son objectif : rendre l'apprenti(e) capable de prendre soin de sa santé, d'agir en consommateur et en citoyen responsable, et de repérer et prévenir les risques dans sa vie professionnelle. Le programme actuel a été fixé par l'<strong>arrêté du 3 avril 2019</strong>, dans le cadre de la rénovation des enseignements généraux du CAP. Il correspond au bloc <strong>BC07</strong> et donne lieu à une évaluation de <strong>coefficient 1</strong>.</p>
<p>Au CFA EVOLUTECH, la PSE représente 42 heures, dont 25 heures à distance sur la plateforme, le reste en présentiel à Corbas (notamment les mises en situation de secourisme). Le programme officiel et les modalités d'évaluation détaillées sont consultables sur le site Éduscol et le site académique ; le formateur précise au début de la formation les situations d'évaluation en CCF.</p>

<h3>Les trois démarches d'analyse</h3>
<p>En PSE, on n'apprend pas seulement des règles : on apprend une <strong>méthode</strong> pour analyser une situation. Trois démarches sont utilisées.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Démarche</th><th>Point de départ</th><th>Questions à se poser</th><th>Exemple en déménagement</th></tr>
<tr><td><strong>Approche par le risque</strong></td><td>Un danger présent dans la situation</td><td>Quel est le danger ? Qui est exposé ? Dans quelle situation ? Quel événement peut déclencher le dommage ? Quel dommage possible ? Quelles mesures de prévention et de protection ?</td><td>Escalier sans éclairage, déménageur qui descend un carton de 25 kg : risque de chute</td></tr>
<tr><td><strong>Approche par le travail</strong></td><td>Une situation de travail réelle</td><td>Qui fait quoi, avec quoi, où, quand, comment ? Quels écarts entre le travail prescrit et le travail réel ? Quels effets sur la santé et sur la production ?</td><td>Analyse d'une journée de chargement : ordre de mission, matériel prévu et matériel réellement disponible, temps prévu et temps réel</td></tr>
<tr><td><strong>Approche par l'accident</strong></td><td>Un accident ou un presque-accident survenu</td><td>Quels faits ? Quelles causes ? Comment s'enchaînent-elles ? Quelles mesures pour éviter que cela recommence ?</td><td>Chute d'un déménageur dans un escalier, analysée par l'arbre des causes (cas pratique 8.11)</td></tr>
</table>

<h3>Le vocabulaire de l'approche par le risque</h3>
<ul>
<li><strong>Danger</strong> : propriété ou capacité d'un objet, d'une substance, d'une situation à causer un dommage (une charge lourde, un escalier, un véhicule en mouvement).</li>
<li><strong>Situation dangereuse</strong> : une personne est exposée au danger (le déménageur porte la charge dans l'escalier).</li>
<li><strong>Événement dangereux</strong> : ce qui déclenche le dommage (il rate une marche).</li>
<li><strong>Dommage</strong> : la lésion ou l'atteinte à la santé (entorse, fracture, lombalgie).</li>
<li><strong>Risque</strong> : possibilité que le dommage survienne ; il dépend de la probabilité et de la gravité.</li>
</ul>
<p><strong>Mesures</strong> : la <strong>prévention</strong> agit sur la probabilité (supprimer ou réduire le danger, éclairer l'escalier, utiliser un monte-meubles) ; la <strong>protection</strong> limite le dommage (chaussures de sécurité, gants). Elles peuvent être <strong>collectives</strong> (pour tous) ou <strong>individuelles</strong> (EPI).</p>
`,
      },
      {
        title: "8.2 – La santé du déménageur : sommeil, alimentation, hydratation, addictions",
        content: `
<h3>Un métier d'endurance</h3>
<p>Un déménageur porte, monte des escaliers, conduit, et travaille souvent tôt le matin. Sa santé est son premier outil. Prendre soin de son corps, ce n'est pas seulement une question personnelle : c'est aussi une condition de sécurité pour l'équipe.</p>

<h3>Le sommeil</h3>
<p>Le sommeil permet la récupération physique (muscles, articulations) et mentale (attention, mémoire). Un adulte a généralement besoin de 7 à 9 heures de sommeil par nuit ; les jeunes ont souvent besoin de davantage. Le manque de sommeil augmente le risque d'accident de la route et de faux mouvement au travail.</p>
<h3>L'alimentation</h3>
<p>Le travail physique demande de l'énergie régulière. Les repères du Programme national nutrition santé (site mangerbouger.fr) recommandent une alimentation variée : fruits et légumes, féculents (de préférence complets), légumineuses, produits laitiers, protéines (viande, poisson, œufs) en quantité raisonnable, et de limiter les produits gras, sucrés, salés et ultra-transformés.</p>
<h3>L'hydratation</h3>
<p>En portant des charges, on transpire et on perd de l'eau même en hiver. La déshydratation provoque fatigue, maux de tête, crampes, baisse de vigilance et augmente le risque de coup de chaleur. Il est généralement conseillé de boire environ 1,5 litre d'eau par jour, et davantage en cas d'effort et de chaleur, par petites quantités régulières, sans attendre d'avoir soif. Chez MÉRIDIA, chaque fourgon emporte un pack d'eau ; en période de forte chaleur, l'employeur doit mettre de l'eau potable et fraîche à disposition.</p>

<h3>Les addictions et la conduite</h3>
<p>Une <strong>addiction</strong> est une dépendance à un produit (alcool, tabac, cannabis, autres drogues, certains médicaments) ou à un comportement (jeux d'argent, écrans). Elle entraîne une perte de contrôle et des conséquences négatives sur la santé, la vie sociale et le travail.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Produit</th><th>Effets sur le travail et la conduite</th></tr>
<tr><td>Alcool</td><td>Réflexes ralentis, champ visuel rétréci, mauvaise évaluation des distances, prise de risque ; taux maximal 0,5 g/l de sang (0,2 g/l en permis probatoire)</td></tr>
<tr><td>Cannabis</td><td>Baisse de vigilance et de coordination, temps de réaction allongé ; conduite après usage = délit</td></tr>
<tr><td>Médicaments (pictogramme sur la boîte)</td><td>Somnolence possible ; demander conseil au médecin ou au pharmacien avant de conduire</td></tr>
</table>
<p>Aide possible : médecin traitant, médecin du travail, service de prévention et de santé au travail, lignes d'écoute anonymes et gratuites (Drogues Info Service, Alcool Info Service, Tabac Info Service – coordonnées sur les sites officiels).</p>

`,
      },
      {
        title: "8.3 – L'environnement de travail : bruit, chaleur, froid, travail en extérieur",
        content: `
<h3>Le bruit</h3>
<p>Le déménageur est exposé au bruit de la circulation, du hayon, de la perceuse-visseuse, du monte-meubles, parfois d'un chantier voisin. Le bruit fatigue, gêne la communication (on n'entend pas un « stop ! ») et, à forte dose, provoque une <strong>surdité irréversible</strong>.</p>
<p>Le Code du travail fixe des seuils d'exposition quotidienne : <strong>80 dB(A)</strong> (valeur d'exposition inférieure déclenchant l'action : information, protections auditives mises à disposition), <strong>85 dB(A)</strong> (valeur supérieure : port des protections obligatoire, mesures de réduction) et une valeur limite de <strong>87 dB(A)</strong> qui ne doit jamais être dépassée en tenant compte des protections. Repère : si l'on doit élever la voix pour se parler à 1 mètre, le niveau de bruit est probablement proche de 85 dB(A).</p>
<p>Prévention : choisir du matériel moins bruyant, limiter la durée d'exposition, porter bouchons ou casque antibruit lors des opérations bruyantes.</p>

<h3>La chaleur</h3>
<p>En été, la caisse d'un fourgon et les combles d'une maison peuvent devenir très chauds. L'effort physique produit lui-même de la chaleur. Risques : déshydratation, crampes, épuisement, <strong>coup de chaleur</strong> (urgence vitale : peau chaude et sèche, confusion, malaise).</p>
<ul>
<li>Adapter les horaires (commencer plus tôt), alterner les tâches, augmenter les pauses à l'ombre.</li>
<li>Boire régulièrement de l'eau fraîche.</li>
<li>Vêtements légers, clairs, couvre-chef si travail au soleil.</li>
<li>Surveiller ses collègues : un collègue qui devient confus ou cesse de transpirer doit être mis à l'ombre, refroidi, et on alerte le 15.</li>
<li>Suivre les consignes nationales en cas de vague de chaleur (bulletins Météo-France, recommandations du ministère du Travail et de l'INRS).</li>
</ul>

<h3>Le froid</h3>
<p>En hiver, le travail en extérieur et le portage sur des sols glissants exposent au froid. Risques : engourdissement des mains (moins de force de préhension, charge qui glisse), chutes sur verglas, aggravation des TMS, hypothermie dans les cas extrêmes.</p>
<ul>
<li>Vêtements en plusieurs couches, bonnet, gants de manutention adaptés au froid.</li>
<li>Pauses dans un local chauffé ou dans la cabine, boissons chaudes.</li>
</ul>

<h3>Le travail en extérieur</h3>
<p>Une grande partie du déménagement se passe dehors : sur le trottoir, dans la cour, sur la chaussée à côté du fourgon. Dangers particuliers :</p>
<ul>
<li><strong>circulation</strong> : risque d'être heurté en déchargeant côté chaussée ; balisage de la zone, gilet de haute visibilité, chargement côté trottoir quand c'est possible ;</li>
<li><strong>intempéries</strong> : pluie (sol glissant, mobilier mouillé), vent (lors de l'utilisation du monte-meubles : respecter la vitesse de vent maximale indiquée par le constructeur) ;</li>
<li><strong>public</strong> : passants, enfants, animaux près de la zone de travail ; maintenir un passage protégé ;</li>
</ul>

`,
      },
      {
        title: "8.4 – Les risques du métier, leur prévention et le document unique",
        content: `
<h3>Les principaux risques du déménageur</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Risque</th><th>Situations typiques</th><th>Exemples de mesures</th></tr>
<tr><td>Manutention manuelle, TMS</td><td>Port de cartons de livres, de meubles lourds, d'électroménager ; postures penchées ; répétition</td><td>Aides mécaniques (diable, chariot à meubles, hayon, monte-meubles), cartons limités en poids, travail en binôme, gestes et postures (PRAP)</td></tr>
<tr><td>Chutes de plain-pied et de hauteur</td><td>Escaliers, sols mouillés, câbles, encombrement, échelle, hayon</td><td>Éclairage, rangement du chemin, chaussures de sécurité, protection des sols, interdiction de monter sur le mobilier</td></tr>
<tr><td>Chute d'objets, écrasement</td><td>Meuble qui bascule, charge qui tombe du monte-meubles, caisse qui tombe du rack</td><td>Arrimage, zone balisée sous le monte-meubles, casque, chaussures de sécurité</td></tr>
<tr><td>Coupures</td><td>Cutter, vitres, miroirs, arêtes métalliques</td><td>Cutter à lame rétractable, gants, emballage des objets coupants</td></tr>
<tr><td>Chariot élévateur</td><td>Renversement, heurt de piéton au garde-meubles</td><td>Autorisation de conduite, plan de circulation, séparation piétons-engins</td></tr>
<tr><td>Risques psychosociaux</td><td>Pression des délais, client mécontent, conflits, travail tôt et tard</td><td>Plannings réalistes, soutien du chef d'équipe, procédure en cas de litige</td></tr>
</table>

<h3>Les limites du port de charges</h3>
<p>Le Code du travail (article R4541-9) fixe des limites pour le port habituel de charges sans aide mécanique :</p>
<ul>
<li><strong>Hommes</strong> : pas plus de <strong>55 kg</strong> ; au-delà, seulement s'ils ont été reconnus aptes par le médecin du travail, et <strong>jamais plus de 105 kg</strong>.</li>
<li><strong>Femmes</strong> : pas plus de <strong>25 kg</strong> portés ; pas plus de <strong>40 kg</strong> transportés à la brouette, brouette comprise.</li>
</ul>
<p>Ces chiffres sont des maximums légaux, pas des objectifs. L'employeur doit d'abord chercher à éviter la manutention manuelle ou à la réduire avec des aides mécaniques. Un carton de livres bien dimensionné pèse bien moins que ces limites.</p>

<h3>Les neuf principes généraux de prévention</h3>
<p>L'article L4121-2 du Code du travail impose à l'employeur de mettre en œuvre les mesures de prévention selon neuf principes, dans cet ordre de priorité :</p>
<ol>
<li>Éviter les risques.</li>
<li>Évaluer les risques qui ne peuvent pas être évités.</li>
<li>Combattre les risques à la source.</li>
<li>Adapter le travail à l'homme (postes, équipements, méthodes).</li>
<li>Tenir compte de l'état d'évolution de la technique.</li>
<li>Remplacer ce qui est dangereux par ce qui ne l'est pas ou l'est moins.</li>
<li>Planifier la prévention (technique, organisation, conditions de travail, relations sociales, ambiances, harcèlement).</li>
<li>Donner la priorité aux mesures de protection collective sur les mesures de protection individuelle.</li>
<li>Donner les instructions appropriées aux travailleurs.</li>
</ol>
<p><strong>Exemple appliqué</strong> : pour un piano au 4e étage sans ascenseur, avant de compter sur la force des déménageurs (et leurs gants), on se demande si l'on peut utiliser le monte-meubles par la fenêtre (combattre à la source, protection collective), prévoir le matériel adapté et former l'équipe.</p>

<h3>Le document unique d'évaluation des risques professionnels (DUERP)</h3>
<p>Le <strong>DUERP</strong> est le document dans lequel l'employeur transcrit les résultats de l'évaluation des risques pour chaque unité de travail (conduite, chargement, garde-meubles, bureau). Il comprend l'inventaire des risques, leur cotation et les actions de prévention. Il doit être mis à jour régulièrement (au moins chaque année dans les entreprises d'au moins 11 salariés, ce qui est le cas de MÉRIDIA avec 18 salariés), lors de tout aménagement important et après un accident ou lorsqu'une information nouvelle apparaît. Il est tenu à la disposition des salariés, du CSE, du médecin du travail et de l'inspection du travail.</p>
<p>L'apprenti(e) peut contribuer au DUERP en signalant les situations dangereuses rencontrées sur le terrain.</p>

`,
      },
      {
        title: "8.5 – Les acteurs de la prévention",
        content: `
<h3>Dans l'entreprise</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Acteur</th><th>Rôle</th><th>Chez MÉRIDIA DÉMÉNAGEMENTS</th></tr>
<tr><td>Employeur</td><td>Obligation de sécurité envers ses salariés : évaluer les risques, rédiger le DUERP, mettre en place les mesures, former, informer, fournir les EPI</td><td>La gérante Sophie VALLIER</td></tr>
<tr><td>Encadrement</td><td>Faire appliquer les consignes sur le terrain, organiser le travail en sécurité, accueillir les nouveaux</td><td>Julien FAVRE, chef d'équipe et maître d'apprentissage</td></tr>
<tr><td>Salarié</td><td>Respecter les consignes, porter les EPI, signaler les dangers, prendre soin de sa sécurité et de celle des autres</td><td>Les 12 déménageurs dont les 2 apprentis, le magasinier</td></tr>
<tr><td>CSE (comité social et économique)</td><td>Représente le personnel ; dans les entreprises d'au moins 50 salariés, il a des attributions renforcées en santé, sécurité et conditions de travail ; dans les plus petites, ses membres présentent les réclamations et peuvent alerter en cas de danger</td><td>Élus du personnel de l'entreprise</td></tr>
<tr><td>Sauveteurs secouristes du travail (SST)</td><td>Porter secours en attendant les secours spécialisés, participer à la prévention</td><td>Salariés formés SST</td></tr>
</table>

<h3>Hors de l'entreprise</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Acteur</th><th>Rôle</th></tr>
<tr><td>Médecin du travail et service de prévention et de santé au travail (SPST)</td><td>Suivi de l'état de santé des salariés (visites), avis d'aptitude ou d'aménagement de poste, conseil à l'employeur et aux salariés, action en milieu de travail. Le médecin du travail intervient notamment pour l'aptitude à la conduite du chariot élévateur et pour le port de charges au-delà de 55 kg.</td></tr>
<tr><td>Inspection du travail</td><td>Contrôle l'application du Code du travail dans les entreprises, conseille, peut dresser des procès-verbaux et, dans certaines situations de danger, demander l'arrêt temporaire de travaux.</td></tr>
<tr><td>CARSAT (Caisse d'assurance retraite et de la santé au travail)</td><td>Branche régionale de l'Assurance maladie – Risques professionnels (dans la région, la CARSAT Rhône-Alpes) : prévention des accidents du travail et maladies professionnelles, conseils et formations, aides financières à la prévention pour certaines entreprises, tarification des cotisations AT/MP.</td></tr>
<tr><td>INRS (Institut national de recherche et de sécurité)</td><td>Études, documentation, brochures et outils de prévention (site inrs.fr) utilisés par les entreprises et les formateurs.</td></tr>
</table>

`,
      },
      {
        title: "8.6 – Agir face à une situation d'urgence : protéger, examiner, alerter",
        content: `
<h3>La démarche du sauveteur secouriste du travail</h3>
<p>Le <strong>SST</strong> est un salarié formé, selon le référentiel de l'INRS, pour porter secours à une victime d'accident ou de malaise sur le lieu de travail en attendant les secours spécialisés. Au CFA EVOLUTECH, le module « Risques professionnels, gestes et postures, SST » (35 heures) prépare à cette démarche, qui se déroule en quatre temps :</p>
<ol>
<li><strong>Protéger</strong></li>
<li><strong>Examiner</strong> la victime</li>
<li><strong>Faire alerter ou alerter</strong></li>
<li><strong>Secourir</strong></li>
</ol>

<h3>1. Protéger</h3>
<p>Avant de s'approcher, on identifie les dangers <strong>persistants</strong> qui menacent la victime, le sauveteur et les témoins : circulation sur la chaussée, meuble instable, monte-meubles en mouvement, chariot élévateur, fuite de gaz, électricité.</p>
<ul>
<li>Si l'on peut <strong>supprimer</strong> le danger sans risque : couper le moteur, couper le courant, arrêter le monte-meubles, caler le meuble.</li>
<li>Sinon, l'<strong>isoler</strong> : baliser, placer un collègue pour faire ralentir les véhicules, gilet de haute visibilité.</li>
<li>En dernier recours, si le danger ne peut être ni supprimé ni isolé et que la victime est exposée à un danger vital, la <strong>dégager</strong> d'urgence, sans se mettre soi-même en danger.</li>
</ul>

<h3>2. Examiner</h3>
<p>L'examen permet de savoir ce qui menace la vie de la victime, dans cet ordre :</p>
<ul>
<li>Saigne-t-elle abondamment ?</li>
<li>S'étouffe-t-elle ?</li>
<li>Répond-elle ? (lui parler, lui demander de serrer la main)</li>
<li>Respire-t-elle ? (libérer les voies aériennes en basculant doucement la tête en arrière et en élevant le menton, puis regarder, écouter et sentir pendant 10 secondes au plus)</li>
<li>Se plaint-elle d'un malaise, d'une brûlure, d'une douleur empêchant certains mouvements, d'une plaie ?</li>
</ul>

<h3>3. Faire alerter ou alerter</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Numéro</th><th>Service</th></tr>
<tr><td>15</td><td>SAMU : urgence médicale</td></tr>
<tr><td>18</td><td>Sapeurs-pompiers : accident, incendie, victime à dégager</td></tr>
<tr><td>112</td><td>Numéro d'urgence européen, utilisable dans tous les pays de l'Union européenne, depuis un mobile</td></tr>
<tr><td>114</td><td>Numéro d'urgence pour les personnes sourdes, malentendantes ou ayant des difficultés à parler (par SMS, application ou visio)</td></tr>
<tr><td>17</td><td>Police ou gendarmerie</td></tr>
</table>
<p>Si un témoin est présent, le SST lui <strong>fait alerter</strong> pendant qu'il reste près de la victime ; il lui donne les informations et lui demande de revenir rendre compte. Le message d'alerte contient :</p>
<ul>
<li>le numéro de téléphone d'où l'on appelle ;</li>
<li>l'<strong>adresse précise</strong> (rue, numéro, étage, code d'accès, point de rencontre) – en déménagement, c'est souvent l'adresse du client, notée sur l'ordre de mission ;</li>
<li>la nature de l'accident ou du malaise et les risques persistants ;</li>
<li>le nombre de victimes et leur état apparent ;</li>
<li>les gestes déjà effectués.</li>
</ul>
<p>On <strong>ne raccroche pas</strong> le premier : c'est le service de secours qui met fin à l'appel. On envoie ensuite quelqu'un accueillir les secours dans la rue.</p>
`,
      },
      {
        title: "8.7 – Secourir : les gestes essentiels",
        content: `
<p>Les gestes ci-dessous sont un résumé : ils s'apprennent en pratique, avec un formateur SST certifié. Les conduites à tenir sont mises à jour par l'INRS ; on suit toujours la version en vigueur du référentiel et les consignes données par le service de secours au téléphone.</p>

<h3>La victime saigne abondamment</h3>
<ul>
<li>Appuyer fortement et directement sur la plaie avec la main protégée (gant, sac plastique) ou un tampon de tissu propre.</li>
<li>Allonger la victime, faire alerter.</li>
<li>Si la compression est inefficace ou impossible (plaie inaccessible, nombreuses victimes), un garrot peut être posé, selon la technique apprise en formation.</li>
<li>Surveiller, couvrir la victime, la rassurer. Se laver les mains après.</li>
</ul>

<h3>La victime s'étouffe</h3>
<p>Obstruction <strong>totale</strong> des voies aériennes (la victime ne peut ni parler, ni tousser, ni respirer, porte souvent les mains à la gorge) :</p>
<ol>
<li>donner jusqu'à 5 <strong>claques vigoureuses dans le dos</strong>, entre les omoplates, la victime penchée en avant ;</li>
<li>si cela ne suffit pas, réaliser jusqu'à 5 <strong>compressions abdominales</strong> (méthode de Heimlich) ;</li>
<li>alterner jusqu'à désobstruction ; si la victime perd connaissance, l'allonger, alerter et commencer la réanimation.</li>
</ol>
<p>Obstruction <strong>partielle</strong> (la victime tousse, parle) : ne pas taper dans le dos, l'encourager à tousser, l'installer dans la position où elle se sent le mieux et demander un avis médical.</p>

<h3>La victime se plaint d'un malaise</h3>
<p>Mettre la victime au repos (allongée ou assise selon ce qu'elle préfère), lui poser des questions (âge, durée du malaise, traitement en cours, déjà eu ce malaise ?), observer les signes (sueurs, pâleur, douleur dans la poitrine, difficulté à parler, faiblesse d'un côté du corps) et <strong>prendre un avis médical au 15</strong>, en transmettant ces informations. Exemple en déménagement : un collègue pâle et en sueur après avoir monté plusieurs étages par forte chaleur.</p>

<h3>La victime se plaint d'une brûlure</h3>
<ul>
<li>Arroser <strong>immédiatement</strong> la zone brûlée avec de l'eau courante tempérée, selon la durée apprise en formation.</li>
<li>Retirer les vêtements imbibés de produit si cela vient sans difficulté, jamais ce qui colle à la peau.</li>
<li>Brûlure grave (étendue, cloque plus grande que la moitié de la paume de la victime, aspect blanchâtre ou noirâtre, localisation sur le visage ou les articulations) : alerter et suivre les consignes.</li>
</ul>

<h3>La victime présente une plaie</h3>
<ul>
<li><strong>Plaie simple</strong> (petite coupure de cutter) : se laver les mains, nettoyer à l'eau et au savon, protéger avec un pansement, vérifier la vaccination antitétanique.</li>
<li><strong>Plaie grave</strong> (profonde, étendue, avec corps étranger, au thorax, à l'abdomen ou à l'œil) : ne pas retirer le corps étranger, installer la victime en position d'attente adaptée (assise pour une plaie au thorax, allongée jambes fléchies pour l'abdomen, allongée yeux fermés pour l'œil), alerter.</li>
</ul>

<h3>La victime ne répond pas mais respire</h3>
<p>La placer en <strong>position latérale de sécurité</strong> (PLS) pour que la langue ne bloque pas les voies aériennes et que les liquides s'écoulent, alerter, surveiller la respiration en permanence.</p>

<h3>La victime ne répond pas et ne respire pas</h3>
<ol>
<li>Faire alerter (15 ou 18 ou 112) et faire apporter un <strong>défibrillateur automatisé externe</strong> (DAE).</li>
<li>Commencer immédiatement la <strong>réanimation cardio-pulmonaire</strong> (RCP) : compressions thoraciques au centre de la poitrine, bras tendus, à un rythme de 100 à 120 par minute, en enfonçant le sternum de 5 à 6 cm chez l'adulte ; 30 compressions puis 2 insufflations si le sauveteur sait et peut les faire.</li>
<li>Dès que le DAE arrive : le mettre en marche et suivre ses instructions vocales (pose des électrodes, « écartez-vous » pendant l'analyse et le choc).</li>
<li>Continuer jusqu'à l'arrivée des secours ou la reprise d'une respiration normale.</li>
</ol>
<p>Chaque minute sans massage diminue fortement les chances de survie : agir vite est plus important que faire parfait. Repérez les DAE près des lieux de travail (application ou signalisation verte).</p>

`,
      },
      {
        title: "8.8 – Consommation : budget, contrat, achat",
        content: `
<h3>Gérer son budget d'apprenti(e)</h3>
<p>Le budget, c'est la comparaison entre les <strong>ressources</strong> (salaire d'apprenti, aides éventuelles) et les <strong>dépenses</strong>. Les dépenses <strong>fixes</strong> reviennent chaque mois (loyer, abonnement téléphone, assurance, transport) ; les dépenses <strong>variables</strong> changent (alimentation, loisirs, vêtements). Les montants des salaires et des aides évoluent chaque année : ils sont à vérifier pour l'année en cours sur service-public.fr.</p>
<p><strong>Exemple de méthode</strong> (montants fictifs) : ressources 900 € ; dépenses fixes 520 € ; dépenses variables prévues 300 € ; reste 80 € à épargner pour un imprévu. Si le solde est négatif, on réduit d'abord les dépenses variables et on se méfie du crédit renouvelable.</p>
<h3>Le contrat</h3>
<p>Un contrat est un accord entre deux parties qui crée des obligations. Avant de signer : lire en entier, vérifier le prix total, la durée, les conditions de résiliation, garder un exemplaire. Exemples dans la vie de l'apprenti(e) : bail de location, contrat de téléphonie, crédit, assurance. Exemple professionnel : le devis et la lettre de voiture signés par le client d'un déménagement.</p>

<h3>Acheter en connaissant ses droits</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Règle principale</th></tr>
<tr><td>Achat à distance (internet, téléphone) ou hors établissement (démarchage)</td><td>Droit de rétractation de 14 jours en règle générale, sauf exceptions prévues par la loi</td></tr>
<tr><td>Achat en magasin</td><td>Pas de droit de rétractation légal (le magasin peut en proposer un par geste commercial)</td></tr>
<tr><td>Produit neuf défectueux</td><td>Garantie légale de conformité (2 ans pour un bien neuf acheté à un professionnel) et garantie des vices cachés</td></tr>
<tr><td>Crédit à la consommation</td><td>Délai de rétractation de 14 jours ; « un crédit vous engage et doit être remboursé, vérifiez vos capacités de remboursement avant de vous engager »</td></tr>
</table>
<p>En cas de litige : réclamation écrite au vendeur, puis recours au médiateur de la consommation, à une association de consommateurs, ou information sur le site officiel de la DGCCRF et sur service-public.fr.</p>
`,
      },
      {
        title: "8.9 – Environnement et RSE dans le déménagement",
        content: `
<h3>La RSE, qu'est-ce que c'est ?</h3>
<p>La <strong>responsabilité sociétale des entreprises</strong> (RSE) désigne la prise en compte par l'entreprise des enjeux sociaux et environnementaux dans son activité : conditions de travail, sécurité, relations avec les clients et le territoire, impact sur l'environnement. Pour MÉRIDIA DÉMÉNAGEMENTS, la RSE se joue chaque jour sur le terrain, et l'apprenti(e) y participe directement.</p>

<h3>Les déchets d'emballage et le tri</h3>
<p>Un déménagement produit beaucoup d'emballages : cartons, papier, film étirable, papier bulle, adhésif, sacs, polystyrène.</p>
<ul>
<li>Réduire : utiliser des couvertures de protection et des housses réutilisables plutôt que du film à usage unique quand c'est possible.</li>
<li>Trier : cartons à plat ensemble, films plastiques ensemble, déchets non recyclables à part ; ne rien laisser chez le client sans son accord.</li>
<li>Évacuer par les bonnes filières : bacs de tri adaptés, déchetterie acceptant les professionnels, prestataire de collecte de l'entreprise. Les règles locales de tri (consignes, déchetteries, horaires) sont à vérifier auprès de la collectivité.</li>
<li>Ne jamais abandonner de déchets sur la voie publique : c'est une infraction, et c'est l'image de l'entreprise.</li>
</ul>

<h3>Le réemploi des cartons</h3>
<p>Un carton de déménagement robuste peut servir plusieurs fois. MÉRIDIA récupère les cartons en bon état après l'emménagement (avec l'accord du client), les plie, les stocke au sec au dépôt et les réutilise. Elle propose aussi des <strong>caisses réutilisables</strong> en plastique, livrées avant le déménagement et reprises ensuite. Avantages : moins de déchets, moins d'achats, caisses plus solides et empilables.</p>

<h3>Les dons de meubles</h3>
<p>Lors d'un déménagement, les clients se séparent souvent de meubles et d'objets. Plutôt que la benne :</p>
<ul>
<li>proposer au client d'orienter les meubles en bon état vers une association, une ressourcerie ou une recyclerie (selon les partenariats de l'entreprise) ;</li>
<li>les meubles en fin de vie peuvent être repris par la filière de recyclage dédiée au mobilier, via les déchetteries ou points de collecte ;</li>
<li>le déménageur ne garde rien pour lui sans accord écrit : un meuble laissé par le client reste sa propriété jusqu'à ce qu'il en dispose clairement.</li>
</ul>

<h3>L'éco-conduite et les ZFE</h3>
<p>Le transport est la principale source d'émissions de gaz à effet de serre d'un déménageur. Éco-conduite (section 7.6), tournées optimisées sans trajets à vide et véhicules entretenus réduisent la consommation. Pour les ZFE et la vignette Crit'Air : <strong>règles en vigueur à vérifier sur le site de la Métropole de Lyon</strong> et de chaque collectivité concernée.</p>

`,
      },
      {
        title: "8.10 – Quiz du chapitre",
        content: `
<p><strong>1. Quelle démarche part d'un accident déjà survenu pour en rechercher les causes ?</strong><br>A. L'approche par le risque<br>B. L'approche par le travail<br>C. L'approche par l'accident<br>D. L'approche par le budget</p>
<p><strong>2. Quel est le poids maximal qu'un homme peut porter habituellement sans aide mécanique, sauf avis d'aptitude du médecin du travail ?</strong><br>A. 55 kg<br>B. 25 kg<br>C. 75 kg<br>D. 105 kg</p>
<p><strong>3. Dans les neuf principes généraux de prévention, lequel vient en premier ?</strong><br>A. Donner des instructions aux travailleurs<br>B. Fournir des EPI<br>C. Former les salariés<br>D. Éviter les risques</p>
<p><strong>4. Quel est le numéro d'urgence pour les personnes sourdes ou malentendantes ?</strong><br>A. 15<br>B. 114<br>C. 17<br>D. 18</p>
<p><strong>5. Quel est l'ordre de la démarche SST ?</strong><br>A. Alerter, protéger, secourir, examiner<br>B. Secourir, alerter, protéger, examiner<br>C. Protéger, examiner, faire alerter ou alerter, secourir<br>D. Examiner, secourir, protéger, alerter</p>
<p><strong>6. Une victime ne répond pas et ne respire pas. Que faites-vous ?</strong><br>A. Je la mets en PLS et j'attends<br>B. Je lui donne à boire<br>C. Je la laisse seule pour aller chercher un collègue au dépôt<br>D. Je fais alerter, je commence la RCP et je fais apporter un défibrillateur</p>
<p><strong>7. Qui contrôle l'application du Code du travail dans les entreprises ?</strong><br>A. L'inspection du travail<br>B. La CARSAT<br>C. Le CSE<br>D. L'INRS</p>
<p><strong>8. À partir de quel niveau d'exposition quotidienne au bruit le port des protections auditives devient-il obligatoire ?</strong><br>A. 60 dB(A)<br>B. 70 dB(A)<br>C. 85 dB(A)<br>D. 120 dB(A)</p>
<p><strong>9. Un achat sur internet bénéficie en règle générale d'un droit de rétractation de :</strong><br>A. 3 jours<br>B. 14 jours<br>C. 1 mois<br>D. Aucun</p>
<p><strong>10. Que fait-on des cartons de déménagement en bon état après l'emménagement ?</strong><br>A. On les laisse sur le trottoir<br>B. On les brûle au dépôt<br>C. On les récupère, avec l'accord du client, pour les réutiliser<br>D. On les jette avec les ordures ménagères du client</p>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>C</td><td>L'approche par l'accident analyse les faits d'un accident survenu, par exemple avec l'arbre des causes.</td></tr>
<tr><td>2</td><td>A</td><td>Article R4541-9 : 55 kg pour un homme ; au-delà seulement avec l'aptitude reconnue par le médecin du travail, jamais plus de 105 kg.</td></tr>
<tr><td>3</td><td>D</td><td>Éviter les risques est le premier principe (L4121-2) ; les instructions viennent en dernier.</td></tr>
<tr><td>4</td><td>B</td><td>Le 114 est accessible par SMS, application ou visio pour les personnes sourdes, malentendantes ou ayant des difficultés à parler.</td></tr>
<tr><td>5</td><td>C</td><td>On protège d'abord pour éviter un suraccident, puis on examine, on alerte et on secourt.</td></tr>
<tr><td>6</td><td>D</td><td>Arrêt cardiaque probable : alerte, RCP immédiate et DAE dès que possible. La PLS est réservée à la victime qui respire.</td></tr>
<tr><td>7</td><td>A</td><td>L'inspection du travail contrôle ; la CARSAT et l'INRS conseillent et accompagnent ; le CSE représente le personnel.</td></tr>
<tr><td>8</td><td>C</td><td>À 85 dB(A), valeur d'exposition supérieure, le port des protections est obligatoire ; dès 80 dB(A), elles doivent être mises à disposition.</td></tr>
<tr><td>9</td><td>B</td><td>14 jours en règle générale pour la vente à distance, avec des exceptions prévues par la loi.</td></tr>
<tr><td>10</td><td>C</td><td>Le réemploi réduit les déchets et les achats : c'est une action RSE simple.</td></tr>
</table>
`,
      },
      {
        title: "8.11 – Cas pratique corrigé : chute d'un déménageur dans un escalier et arbre des causes",
        content: `
<h3>Énoncé</h3>
<p>Un mardi de novembre, une équipe de MÉRIDIA DÉMÉNAGEMENTS (trois déménageurs dont vous, apprenti(e)) charge le mobilier d'un client fictif au 3e étage d'un immeuble sans ascenseur à Villeurbanne. Voici les faits recueillis par Julien FAVRE le jour même, auprès de la victime et des témoins :</p>
<ul>
<li>L'équipe arrive avec 1 heure de retard, car le chantier du matin a débordé ; le chef d'équipe demande de « mettre un coup d'accélérateur ».</li>
<li>Le kit de petits cartons à livres livré au client était incomplet : le client a rempli de livres deux grands cartons standard.</li>
<li>Romain, déménageur (personnage fictif), descend l'un de ces grands cartons, porté devant lui. Pesé après l'accident, il fait 28 kg.</li>
<li>Le carton lui masque la vue de ses pieds et des marches.</li>
<li>Entre le 2e et le 1er étage, la minuterie de l'escalier s'éteint. Romain, les mains occupées, ne la rallume pas et continue de descendre.</li>
<li>Aucune lampe frontale ni projecteur portatif n'est présent dans le fourgon.</li>
<li>Le nez d'une marche est usé et légèrement cassé ; Romain y pose mal le pied, chute sur quatre marches.</li>
<li>Romain porte ses chaussures de sécurité et ses gants.</li>
<li>Bilan : entorse de la cheville et contusion du dos ; il est pris en charge par les secours.</li>
</ul>
<p><strong>Questions</strong></p>
<ol>
<li>Décrivez les premières actions à mener auprès de Romain juste après la chute (démarche SST).</li>
<li>Parmi les faits, lequel n'est pas une cause de l'accident ? Pourquoi ?</li>
<li>Construisez l'arbre des causes simplifié de l'accident.</li>
<li>Proposez au moins une mesure de prévention par cause, en les classant selon les principes généraux de prévention.</li>
<li>Quelles suites administratives faut-il donner ?</li>
</ol>

<h3>Corrigé</h3>
<p><strong>1. Actions immédiates.</strong> Protéger : rallumer la minuterie, dégager le carton et les objets dans l'escalier, empêcher d'autres personnes de descendre sur la victime. Examiner : Romain répond, respire, ne saigne pas ; il se plaint de la cheville et du dos. Faire alerter : un collègue appelle le 15 ou le 18 en donnant l'adresse exacte du client, l'étage, le code d'accès et l'état de Romain. Secourir : ne pas le déplacer s'il a mal au dos, le laisser dans la position où il se trouve le mieux, le couvrir, le rassurer et le surveiller jusqu'à l'arrivée des secours. Prévenir l'entreprise.</p>

<p><strong>2. Fait qui n'est pas une cause.</strong> Le port des chaussures de sécurité et des gants est un fait, mais il n'a pas contribué à la chute : c'est une mesure de protection qui était en place. Dans l'arbre des causes, on ne retient que les faits nécessaires à la survenue de l'accident, sans jugement ni interprétation (« Romain n'a pas fait attention » est une opinion, pas un fait).</p>

<p><strong>3. Arbre des causes simplifié.</strong> On part du dernier fait (la blessure) et on remonte en se demandant pour chaque fait : « Qu'a-t-il fallu pour que ce fait se produise ? Est-ce nécessaire ? Est-ce suffisant ? ». Lorsqu'il faut plusieurs faits à la fois, il s'agit d'une <strong>conjonction</strong>.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fait</th><th>A été rendu possible par (antécédents)</th></tr>
<tr><td>Entorse et contusion</td><td>Chute sur quatre marches</td></tr>
<tr><td>Chute sur quatre marches</td><td>Pied mal posé sur une marche (conjonction de : marche invisible + nez de marche usé et cassé + descente rapide)</td></tr>
<tr><td>Marche invisible</td><td>Escalier dans l'obscurité + carton masquant la vue des pieds</td></tr>
<tr><td>Escalier dans l'obscurité</td><td>Minuterie éteinte + minuterie non rallumée (mains occupées) + absence d'éclairage portatif dans le fourgon</td></tr>
<tr><td>Carton masquant la vue</td><td>Grand carton porté devant soi, rempli de livres (28 kg)</td></tr>
<tr><td>Grand carton rempli de livres</td><td>Kit de petits cartons à livres incomplet</td></tr>
<tr><td>Descente rapide</td><td>Consigne d'accélérer + retard d'une heure</td></tr>
<tr><td>Retard d'une heure</td><td>Chantier du matin qui a débordé (planning sans marge)</td></tr>
</table>
<p>Lecture de l'arbre de droite à gauche : planning sans marge → retard → consigne d'accélérer → descente rapide ; kit incomplet → grand carton lourd → vue masquée ; pas de lampe + minuterie éteinte et non rallumée → obscurité ; vue masquée + obscurité → marche invisible ; marche invisible + nez de marche abîmé + descente rapide → pied mal posé → chute → blessure.</p>

<p><strong>4. Mesures de prévention.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Cause</th><th>Mesure</th><th>Principe de prévention</th></tr>
<tr><td>Escalier dans l'obscurité</td><td>Équiper chaque fourgon de lampes frontales et d'un projecteur portatif ; vérifier l'éclairage à l'arrivée ; bloquer la minuterie ou désigner un collègue pour la rallumer</td><td>Combattre le risque à la source ; protection collective</td></tr>
<tr><td>Nez de marche abîmé</td><td>Repérer le parcours avant de porter, signaler la marche (ruban de balisage), prévenir le client ou le syndic</td><td>Évaluer les risques ; informer</td></tr>
<tr><td>Grand carton de livres trop lourd</td><td>Contrôler à la livraison que le kit de cartons est complet ; rappeler au client que les livres vont en petits cartons ; refaire sur place les cartons trop lourds</td><td>Éviter le risque ; adapter le travail à l'homme</td></tr>
<tr><td>Vue masquée en descendant</td><td>Porter à deux ou utiliser un diable adapté aux escaliers ; tenir la charge plus basse ; pour les gros volumes, étudier le monte-meubles</td><td>Remplacer ce qui est dangereux par ce qui l'est moins ; aides mécaniques</td></tr>
<tr><td>Descente rapide, retard</td><td>Planning avec marges entre deux chantiers ; consigne claire : la sécurité passe avant le délai ; l'exploitante prévient le client du retard</td><td>Planifier la prévention (organisation du travail)</td></tr>
</table>

<p><strong>5. Suites administratives.</strong> Romain (ou un témoin) informe l'employeur le jour même ; l'employeur déclare l'accident du travail à la CPAM dans les délais et remet à Romain la feuille d'accident du travail. L'accident est analysé en équipe (arbre des causes), les mesures sont décidées et le <strong>DUERP est mis à jour</strong> (unité de travail « chargement / portage »). L'apprenti(e) peut présenter cette analyse lors d'une évaluation PSE, en montrant qu'il maîtrise l'approche par l'accident.</p>
`,
      },
    ],
  },
];
