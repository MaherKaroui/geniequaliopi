import type { CourseChapter } from "../courseContent";

export const MDL40687_PARTIE5: CourseChapter[] = [
  {
    title: "Chapitre 9 – Économie-droit et prévention-santé-environnement appliqués à la logistique (BC05, BC07)",
    description: "Ce chapitre couvre les deux enseignements généraux les plus proches de la vie de l'entreprise : l'économie-droit (bloc BC05, épreuve E11 écrite de 2 h) et la prévention-santé-environnement (bloc BC07, épreuve E33 écrite de 2 h). Il présente l'entreprise et ses formes juridiques, le marché et le secteur logistique, le contrat et la responsabilité, le droit du travail utile à l'apprenti (contrat d'apprentissage, durée du travail, repos, représentation du personnel), le numérique et le RGPD, puis la démarche d'analyse PSE appliquée à la santé, à l'environnement, à la consommation et à la prévention des risques professionnels. Tous les exemples s'appuient sur ALPIDIS LOGISTIQUE, entreprise fictive.",
    sections: [
      { title: "9.1 – L'entreprise et ses formes juridiques", content: `
<h3>Pourquoi l'économie-droit concerne le logisticien</h3>
<p>Comprendre comment une organisation est constituée, quelles règles elle doit respecter et quels droits ont ses salariés aide l'apprenti à situer son action au quai ou en préparation. L'économie-droit (60 h dans le parcours préparé à EVOLUTECH CFA) correspond au bloc <strong>BC05</strong> et à l'épreuve <strong>E11 (U11, coefficient 1)</strong>, ponctuelle écrite de <strong>2 heures</strong> pour tous les candidats.</p>
<p>Le fil rouge du support est <strong>ALPIDIS LOGISTIQUE</strong>, <em>entreprise fictive</em> : une SAS prestataire logistique multi-clients qui exploite une plateforme de 22 000 m² à Saint-Quentin-Fallavier (Isère), emploie 92 salariés et travaille pour BRICO-ALPES, CAPSANTÉ, GOURMETS DU RHÔNE et MÉCAVALLÉE (clients également fictifs).</p>

<h3>L'entreprise, une organisation productive</h3>
<p>Une entreprise combine des <strong>facteurs de production</strong> (travail et capital : bâtiments, racks, chariots, logiciels) pour produire des biens ou des services vendus sur un marché. ALPIDIS vend un <strong>service</strong> (réception, stockage, préparation, expédition, retours). On classe les entreprises selon leur taille (de la microentreprise à la grande entreprise), leur secteur (primaire, secondaire, tertiaire, dont le transport et l'entreposage), leur finalité (lucrative, publique, économie sociale et solidaire) et leur <strong>forme juridique</strong>, qui détermine qui décide et qui supporte les dettes.</p>

<h3>Les principales formes juridiques</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Forme</th><th>Nombre d'associés</th><th>Responsabilité</th><th>Exemple d'usage en logistique</th></tr>
<tr><td>Entreprise individuelle (EI)</td><td>Un entrepreneur, pas de société</td><td>Depuis 2022, le patrimoine professionnel est en principe séparé du patrimoine personnel</td><td>Transporteur indépendant avec un seul véhicule</td></tr>
<tr><td>EURL / SARL</td><td>1 associé (EURL) ; 2 à 100 associés (SARL)</td><td>Limitée aux apports</td><td>Petite entreprise de messagerie locale</td></tr>
<tr><td>SASU / SAS</td><td>1 associé (SASU) ; 2 ou plus (SAS)</td><td>Limitée aux apports ; grande liberté des statuts</td><td>ALPIDIS LOGISTIQUE (SAS fictive), nombreuses filiales de groupes</td></tr>
<tr><td>SA</td><td>Plusieurs actionnaires</td><td>Limitée aux apports ; capital minimal de 37 000 €</td><td>Grands groupes de transport ou de distribution</td></tr>
</table>
<p>Une <strong>société</strong> est une personne morale distincte de ses associés : elle a un nom (dénomination sociale), un siège, un patrimoine, et elle peut signer des contrats ou être poursuivie en justice. Elle est immatriculée et identifiée par un numéro SIREN (9 chiffres) ; chacun de ses établissements possède un numéro SIRET (14 chiffres). Ces numéros figurent sur les factures, les bons de livraison et les lettres de voiture.</p>

<p>L'entreprise doit aussi concilier les attentes de ses <strong>parties prenantes</strong> : associés (rentabilité), salariés (salaire, conditions de travail), clients (qualité, délais, prix), fournisseurs, État, riverains (bruit et trafic de poids lourds la nuit).</p>
` },
      { title: "9.2 – Le marché, la concurrence et le secteur de la logistique en France", content: `
<h3>Le marché</h3>
<p>Un marché est le lieu, physique ou virtuel, où se rencontrent une <strong>offre</strong> et une <strong>demande</strong> et où se forme un prix. Pour ALPIDIS, le marché pertinent est celui de la prestation logistique : l'offre provient des prestataires (grands groupes, entreprises régionales, entrepôts de transporteurs), la demande provient des industriels, des distributeurs et des sites de vente en ligne qui choisissent d'externaliser tout ou partie de leur logistique.</p>
<p>Quand la demande augmente plus vite que l'offre (pic de fin d'année), les capacités de stockage se raréfient et les prix montent ; quand plusieurs entrepôts ouvrent dans la même zone, les prix ont tendance à baisser. La qualité de service, la localisation et la capacité à absorber les pics comptent autant que le prix.</p>

<h3>La concurrence et ses formes</h3>
<ul>
<li><strong>Concurrence directe</strong> : d'autres prestataires proposent le même service (stockage et préparation multi-clients).</li>
<li><strong>Concurrence indirecte</strong> : un client peut choisir de garder sa logistique en interne (logistique intégrée) plutôt que de la confier à un prestataire.</li>
<li><strong>Avantage concurrentiel</strong> : ALPIDIS met en avant sa proximité de l'A43 et de la gare de triage, sa cellule pour marchandises dangereuses (aérosols) et son savoir-faire en e-commerce.</li>
</ul>
<p>Le droit de la concurrence interdit les ententes sur les prix et les abus de position dominante (contrôle par l'Autorité de la concurrence).</p>

<h3>Le secteur de la logistique en France (approche qualitative)</h3>
<p>La logistique est un secteur important de l'économie française, qui emploie un grand nombre d'ouvriers et de techniciens dans les entrepôts, les plateformes et les sites industriels. Quelques tendances structurent le secteur :</p>
<ul>
<li><strong>Localisation le long des grands axes</strong> : les entrepôts se concentrent près des autoroutes, des ports et des nœuds ferroviaires ; on parle souvent d'une « dorsale » logistique qui relie le nord de la France, la région parisienne, la région lyonnaise et le pourtour méditerranéen. Le nord de l'Isère, où se trouve ALPIDIS, en est un pôle majeur.</li>
<li><strong>Externalisation</strong> : beaucoup d'entreprises confient leur logistique à des prestataires spécialisés.</li>
<li><strong>Commerce en ligne</strong> : petites commandes, livraison rapide, retours.</li>
<li><strong>Digitalisation et automatisation</strong> : WMS, terminaux RF, robots, intelligence artificielle.</li>
<li><strong>Décarbonation des flux</strong> : report vers le rail et le fluvial (multimodal), cyclo-logistique en ville, bâtiments moins énergivores.</li>
<li><strong>Recrutement</strong> : opérateurs, caristes et chefs d'équipe sont recherchés.</li>
</ul>
<p>Pour l'épreuve E11, il n'est pas utile d'apprendre par cœur des chiffres du secteur : il faut savoir <strong>lire et interpréter</strong> ceux qui figurent dans les documents fournis, en citant leur source et leur date.</p>
` },
      { title: "9.3 – Le contrat, ses conditions de validité et la responsabilité", content: `
<h3>Qu'est-ce qu'un contrat ?</h3>
<p>Le contrat est un accord de volontés entre deux ou plusieurs personnes destiné à créer, modifier, transmettre ou éteindre des obligations. La logistique en est remplie : contrat de prestation logistique entre ALPIDIS et GOURMETS DU RHÔNE, contrat de transport avec un transporteur, contrat de location de chariots, contrat de travail avec chaque salarié, contrat d'apprentissage.</p>

<h3>Les conditions de validité</h3>
<p>Le Code civil (article 1128) pose trois conditions nécessaires à la validité d'un contrat :</p>
<ol>
<li><strong>le consentement des parties</strong> : il doit exister et ne pas être vicié. Les vices du consentement sont l'<strong>erreur</strong> (se tromper sur une qualité essentielle), le <strong>dol</strong> (être trompé par des manœuvres ou un mensonge de l'autre partie) et la <strong>violence</strong> (contrainte physique ou morale) ;</li>
<li><strong>la capacité de contracter</strong> : un mineur non émancipé ou un majeur protégé ne peut pas conclure seul tous les contrats (c'est pourquoi le contrat d'apprentissage d'un mineur est aussi signé par son représentant légal) ;</li>
<li><strong>un contenu licite et certain</strong> : l'objet du contrat doit être déterminé ou déterminable et ne pas être contraire à l'ordre public (on ne peut pas contracter pour stocker des marchandises de contrefaçon).</li>
</ol>
<p>Un contrat qui ne respecte pas ces conditions peut être annulé par le juge (nullité). Une fois valablement formé, le contrat <strong>a force obligatoire</strong> : les parties doivent l'exécuter de bonne foi.</p>

<p>Un contrat de prestation logistique précise notamment la prestation et ses indicateurs, le prix et sa révision, les pénalités, la limitation de responsabilité et l'assurance, la durée et le préavis.</p>

<h3>La responsabilité</h3>
<p>Être responsable, c'est devoir réparer un dommage causé à autrui. On distingue :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type</th><th>Origine</th><th>Exemple chez ALPIDIS</th></tr>
<tr><td>Responsabilité civile contractuelle</td><td>Inexécution ou mauvaise exécution d'un contrat</td><td>Des cartons de GOURMETS DU RHÔNE sont écrasés dans les racks : ALPIDIS doit indemniser son client selon le contrat.</td></tr>
<tr><td>Responsabilité civile extracontractuelle (délictuelle)</td><td>Faute, fait d'une chose ou fait d'autrui hors contrat (Code civil, art. 1240 et suivants)</td><td>Un chariot heurte le véhicule d'un visiteur sur le parking : l'entreprise, gardienne de la chose et employeur, en répond.</td></tr>
<tr><td>Responsabilité pénale</td><td>Infraction punie par la loi (amende, prison)</td><td>Manquement grave aux règles de sécurité ayant entraîné un accident : poursuites possibles contre l'entreprise et/ou ses dirigeants.</td></tr>
</table>
<p>La responsabilité civile suppose un <strong>fait générateur</strong>, un <strong>dommage</strong> et un <strong>lien de causalité</strong>. L'employeur répond des dommages causés par ses salariés dans leurs fonctions : le cariste qui casse une palette ne paie pas la marchandise, sauf faute lourde.</p>
<p>En transport, les réserves émises à la réception jouent un rôle de preuve : une avarie non signalée sur la lettre de voiture puis non confirmée dans les 3 jours (non compris les jours fériés) par lettre recommandée ou acte extrajudiciaire rend le recours contre le transporteur très difficile (Code de commerce, art. L133-3).</p>
` },
      { title: "9.4 – Le contrat de travail et le contrat d'apprentissage", content: `
<h3>Le contrat de travail</h3>
<p>Le contrat de travail existe dès que trois éléments sont réunis : une <strong>prestation de travail</strong>, une <strong>rémunération</strong> et un <strong>lien de subordination</strong> (l'employeur donne des ordres, contrôle leur exécution et peut sanctionner). Il est encadré par le Code du travail, par la convention collective applicable (pour ALPIDIS, celle du transport et des activités auxiliaires, à vérifier sur la fiche de paie) et par le règlement intérieur.</p>
<p>Le <strong>CDI</strong> est la forme normale de la relation de travail. Le <strong>CDD</strong>, obligatoirement écrit, est réservé à des cas précis (remplacement d'un salarié absent, accroissement temporaire d'activité comme le pic de fin d'année). L'<strong>intérim</strong> crée une relation triangulaire (entreprise de travail temporaire, intérimaire, entreprise utilisatrice). Les contrats d'apprentissage et de professionnalisation associent formation et emploi.</p>
<p>L'employeur fournit le travail, paie le salaire et assure la santé et la sécurité ; le salarié exécute le travail, respecte les consignes et reste loyal (confidentialité des informations clients).</p>

<h3>Le contrat d'apprentissage</h3>
<p>Le contrat d'apprentissage est un contrat de travail particulier qui associe formation au CFA et emploi en entreprise. Pour ce BAC PRO préparé à EVOLUTECH CFA (Corbas), la formation représente <strong>1 350 heures sur deux ans</strong>, au rythme moyen de 2 semaines au CFA pour 3 semaines en entreprise.</p>
<ul>
<li><strong>Âge</strong> : de 16 à 29 ans révolus, sans limite d'âge pour les personnes en situation de handicap, les sportifs de haut niveau ou les personnes ayant un projet de création ou de reprise d'entreprise.</li>
<li><strong>Maître d'apprentissage</strong> : salarié de l'entreprise qui accompagne l'apprenti ; chez ALPIDIS, Nadia ROCHE, chef de quai expédition.</li>
<li><strong>Temps de formation</strong> : le temps passé au CFA est du temps de travail, rémunéré.</li>
<li><strong>Rémunération</strong> : un pourcentage minimal du SMIC qui dépend de l'âge et de l'année d'exécution (par exemple, pour un apprenti de 18 à 20 ans : 43 % la 1re année, 51 % la 2e année, 67 % la 3e année) ; la convention collective peut prévoir mieux.</li>
<li><strong>Rupture</strong> : libre, à l'initiative de l'une ou l'autre partie, pendant les <strong>45 premiers jours, consécutifs ou non, de formation pratique en entreprise</strong> ; ensuite, rupture d'un commun accord, démission selon une procédure encadrée, licenciement pour un motif prévu par la loi, ou rupture à l'obtention anticipée du diplôme.</li>
<li><strong>Coût de la formation</strong> : pris en charge par l'OPCO de l'employeur ; aucun frais pour l'apprenti.</li>
</ul>
<p>L'apprenti a les mêmes droits et devoirs que les autres salariés ; il doit en plus suivre assidûment les cours et se présenter aux épreuves.</p>
` },
      { title: "9.5 – Durée du travail, repos et congés", content: `
<h3>Les règles générales</h3>
<p>Le temps de travail effectif est le temps pendant lequel le salarié est à la disposition de l'employeur et se conforme à ses directives sans pouvoir vaquer librement à ses occupations.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Règle</th><th>Valeur de référence</th></tr>
<tr><td>Durée légale hebdomadaire</td><td>35 heures (au-delà : heures supplémentaires)</td></tr>
<tr><td>Durée maximale quotidienne</td><td>10 heures (dérogations possibles par accord ou autorisation)</td></tr>
<tr><td>Durée maximale hebdomadaire absolue</td><td>48 heures sur une même semaine</td></tr>
<tr><td>Durée maximale hebdomadaire moyenne</td><td>44 heures en moyenne sur une période de 12 semaines consécutives</td></tr>
<tr><td>Repos quotidien</td><td>11 heures consécutives au minimum entre deux journées de travail</td></tr>
<tr><td>Repos hebdomadaire</td><td>24 heures consécutives, auxquelles s'ajoutent les 11 heures de repos quotidien (soit 35 heures), en principe le dimanche</td></tr>
<tr><td>Pause</td><td>20 minutes dès que le temps de travail quotidien atteint 6 heures</td></tr>
<tr><td>Congés payés</td><td>2,5 jours ouvrables par mois de travail, soit 30 jours ouvrables (5 semaines) par an</td></tr>
</table>
<p><strong>Heures supplémentaires</strong> : les heures effectuées au-delà de 35 heures par semaine ouvrent droit à une majoration de salaire ou à un repos compensateur. À défaut d'accord collectif, la majoration est de 25 % pour les 8 premières heures (de la 36e à la 43e) et de 50 % au-delà.</p>

<h3>Le travail posté et de nuit en entrepôt</h3>
<p>Les plateformes fonctionnent souvent en équipes successives (matin 5 h – 13 h, après-midi 13 h – 21 h, parfois nuit). Le travail de nuit est encadré (justification, contreparties, suivi médical renforcé) et tout planning doit respecter le repos de 11 heures, notamment lors d'un changement d'équipe ou d'un inventaire en soirée.</p>

<h3>Les jeunes travailleurs de moins de 18 ans</h3>
<p>Les apprentis mineurs bénéficient d'une protection renforcée : durées journalière et hebdomadaire plus courtes que celles des adultes, pause plus fréquente, repos quotidien plus long, travail de nuit et travail le dimanche interdits sauf dérogations limitées prévues par les textes. Certains travaux dangereux (dont la conduite de certains engins) ne sont possibles que si l'employeur a effectué une déclaration de dérogation et délivré une autorisation de conduite. Les valeurs exactes sont à vérifier avec le CFA et le maître d'apprentissage selon la réglementation en vigueur.</p>
<p><strong>À retenir pour l'apprenti</strong> : les heures passées au CFA comptent dans le temps de travail ; il est donc interdit de faire travailler un apprenti en entreprise le soir après une journée de cours si cela dépasse les durées maximales ou ampute le repos quotidien.</p>
` },
      { title: "9.6 – La représentation du personnel, le numérique et les données personnelles", content: `
<h3>Les représentants du personnel</h3>
<p>Dans les entreprises d'au moins <strong>11 salariés</strong> (effectif atteint pendant 12 mois consécutifs), les salariés élisent un <strong>comité social et économique (CSE)</strong>. Ses attributions s'élargissent à partir de 50 salariés : il est alors consulté sur les orientations stratégiques, la situation économique, la politique sociale et les projets importants (nouvelle organisation du travail, automatisation d'une zone de préparation, horaires) et il gère des activités sociales et culturelles. ALPIDIS, avec 92 salariés, dispose d'un CSE aux attributions complètes.</p>
<p>Les élus du CSE présentent les réclamations des salariés, participent aux enquêtes après accident et peuvent exercer un droit d'alerte en cas de danger grave et imminent. Les <strong>délégués syndicaux</strong> négocient les accords d'entreprise.</p>
<p>L'apprenti est électeur et éligible dans les conditions prévues par le Code du travail (âge et ancienneté). Il peut s'adresser librement aux élus du CSE.</p>

<h3>Le numérique dans l'entrepôt</h3>
<p>Le WMS « LogiFlex » d'ALPIDIS (logiciel fictif) enregistre chaque mouvement : identifiant du préparateur, heure de chaque scan, nombre de lignes par heure. Les terminaux RF, la géolocalisation des véhicules utilitaires, la vidéosurveillance des quais et le badge d'accès produisent aussi des <strong>données personnelles</strong>, c'est-à-dire des informations qui permettent d'identifier directement ou indirectement une personne.</p>

<h3>Le RGPD</h3>
<p>Le règlement général sur la protection des données (règlement (UE) 2016/679, applicable depuis le 25 mai 2018) s'applique à tout traitement de données personnelles. Ses principes :</p>
<ul>
<li><strong>finalité déterminée</strong> : les données de productivité servent à organiser l'activité, pas à surveiller en permanence un salarié ;</li>
<li><strong>minimisation</strong> : ne collecter que les données nécessaires ;</li>
<li><strong>durée de conservation limitée</strong> ;</li>
<li><strong>sécurité et confidentialité</strong> : mots de passe personnels, droits d'accès limités ;</li>
<li><strong>transparence</strong> : les salariés sont informés des dispositifs (et le CSE est consulté avant la mise en place d'un outil de contrôle de l'activité).</li>
</ul>
<p>Les personnes disposent de droits : accès, rectification, effacement, opposition, limitation, portabilité. En France, la <strong>CNIL</strong> contrôle l'application du RGPD et peut infliger des sanctions pouvant aller jusqu'à 20 millions d'euros ou 4 % du chiffre d'affaires annuel mondial. Les clients d'ALPIDIS confient aussi des données de leurs propres clients (adresses de livraison des commandes en ligne de CAPSANTÉ) : ALPIDIS agit alors comme <strong>sous-traitant</strong> au sens du RGPD et doit protéger ces données.</p>
<p><strong>Bon réflexe</strong> : ne jamais prêter son identifiant de terminal ni photographier une étiquette de colis portant l'adresse d'un particulier.</p>
` },
      { title: "9.7 – Méthodologie de l'épreuve E11 d'économie-droit", content: `
<h3>L'épreuve</h3>
<p>L'épreuve E11 (unité U11, coefficient 1) est une épreuve <strong>ponctuelle écrite de 2 heures</strong>, identique pour les apprentis d'un CFA habilité ou non au CCF. Le sujet s'appuie sur une situation d'entreprise et un dossier documentaire (articles de presse, extraits de textes juridiques, données chiffrées, extraits de contrats). Les questions demandent de repérer des informations, d'expliquer une notion, de qualifier juridiquement une situation et de construire une réponse argumentée.</p>

<h3>Analyser un document</h3>
<ol>
<li><strong>Identifier</strong> la nature (article, texte de loi, tableau statistique, contrat), la source, l'auteur et la date.</li>
<li><strong>Repérer l'idée principale</strong> en une phrase et les idées secondaires.</li>
<li><strong>Relever les chiffres clés</strong> et calculer, si utile, une évolution en pourcentage.</li>
<li><strong>Relier le document à une notion du cours</strong> (concurrence, contrat, responsabilité, durée du travail, RGPD).</li>
</ol>

<h3>Construire une réponse juridique : le syllogisme</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Contenu</th><th>Exemple</th></tr>
<tr><td>1. Faits et problème juridique</td><td>Résumer les faits utiles et poser la question de droit</td><td>Un apprenti a fini son inventaire à 22 h et reprend à 5 h : son employeur peut-il l'y obliger ?</td></tr>
<tr><td>2. Règle de droit</td><td>Énoncer la règle applicable</td><td>Tout salarié bénéficie d'un repos quotidien d'au moins 11 heures consécutives.</td></tr>
<tr><td>3. Application aux faits</td><td>Confronter les faits à la règle</td><td>Entre 22 h et 5 h, le repos n'est que de 7 heures.</td></tr>
<tr><td>4. Conclusion</td><td>Répondre clairement</td><td>L'employeur ne respecte pas la règle ; le planning doit être modifié.</td></tr>
</table>

<h3>Construire une réponse argumentée</h3>
<p>Pour une question du type « Montrez que… » ou « Pensez-vous que… », rédigez une courte introduction (reformulation de la question), deux ou trois arguments appuyés chacun sur un document ou une notion, puis une conclusion qui répond nettement. Utilisez des connecteurs (d'abord, de plus, cependant, ainsi). Gérez le temps : lecture du sujet et des documents 20 minutes, rédaction 1 h 30, relecture 10 minutes.</p>
<p><strong>Erreurs fréquentes</strong> : recopier les documents sans les expliquer, oublier la règle de droit, répondre « oui » sans justification, confondre responsabilité contractuelle et extracontractuelle.</p>
` },
      { title: "9.8 – PSE : la démarche d'analyse et la santé du logisticien", content: `
<h3>La prévention-santé-environnement</h3>
<p>L'enseignement de PSE (50 h dans le parcours, bloc <strong>BC07</strong>) vise à rendre l'apprenti acteur de sa santé, de sa sécurité et de son environnement, au travail comme dans sa vie personnelle. Il est évalué par l'épreuve <strong>E33 (unité U33, coefficient 1), ponctuelle écrite de 2 heures</strong>.</p>

<h3>La démarche d'analyse PSE</h3>
<p>Toutes les questions de PSE peuvent se traiter avec la même démarche :</p>
<ol>
<li><strong>Situation</strong> : décrire les faits (qui, quoi, où, quand, comment).</li>
<li><strong>Problème</strong> : formuler le problème posé, souvent sous forme de question (« Quels risques pour la santé de… ? »).</li>
<li><strong>Causes</strong> : identifier les facteurs (individuels, liés à la tâche, au matériel, à l'environnement, à l'organisation) ; le diagramme d'Ishikawa (5M) peut aider.</li>
<li><strong>Conséquences</strong> : sur la santé, sur la vie sociale, sur l'entreprise.</li>
<li><strong>Solutions</strong> : proposer des mesures de prévention hiérarchisées (supprimer le risque, protection collective, protection individuelle, information et formation) et justifier leur choix.</li>
</ol>

<h3>Le sommeil</h3>
<p>Le sommeil permet la récupération physique, la consolidation de la mémoire et la régulation de l'humeur. Un jeune adulte a besoin en moyenne de 8 heures par nuit environ. Le manque de sommeil provoque baisse de vigilance, irritabilité, erreurs de préparation et augmente le risque d'accident, en particulier au volant d'un chariot. Conseils : horaires réguliers, éviter les écrans avant le coucher, éviter les excitants (café, boissons énergisantes) en fin de journée.</p>

<h3>L'alimentation</h3>
<p>Une alimentation équilibrée répartit les apports sur la journée (féculents, fruits et légumes, produits laitiers, protéines), limite le gras, le sucre et le sel et privilégie l'eau. Le préparateur dépense beaucoup d'énergie : petit-déjeuner avant une prise de poste matinale et hydratation régulière sont indispensables.</p>

<h3>Les addictions</h3>
<p>Une addiction est une dépendance à une substance (tabac, alcool, cannabis, autres drogues) ou à un comportement (jeux d'argent, écrans). L'alcool et le cannabis réduisent la vigilance, allongent le temps de réaction et perturbent l'évaluation des distances : ils sont incompatibles avec la conduite d'un engin. Sur la route, le taux d'alcool maximal autorisé est de 0,5 g par litre de sang (0,2 g pour les conducteurs en permis probatoire). Le règlement intérieur peut prévoir des contrôles d'alcoolémie pour les postes à risque. Ressources : médecin du travail, médecin traitant, service public Drogues Info Service.</p>

<h3>L'activité physique et le travail posté</h3>
<p>L'activité physique régulière entretient le cœur, les muscles et les articulations et améliore le sommeil. Le travail posté dérègle l'horloge biologique (troubles du sommeil et de l'appétit, fatigue, isolement social) : rotations stables, repos de 11 heures respecté, repas adaptés aux horaires et suivi par le service de prévention et de santé au travail limitent ces effets.</p>
` },
      { title: "9.9 – PSE : environnement et consommation", content: `
<h3>L'eau</h3>
<p>L'eau sert surtout aux sanitaires, au nettoyage et à la lutte contre l'incendie (sprinklers). Il faut signaler les fuites et ne jamais rejeter d'huile ou d'acide de batterie dans les réseaux : un déversement est contenu avec un kit absorbant puis éliminé comme déchet dangereux.</p>

<h3>L'énergie</h3>
<p>L'énergie consommée par une plateforme provient de l'éclairage, du chauffage, de la charge des batteries des chariots, des quais à niveleur et des systèmes informatiques. Les leviers d'économie : éclairage LED avec détecteurs de présence, portes de quai fermées et sas d'étanchéité, programmation de la charge des batteries, panneaux photovoltaïques en toiture, extinction des postes en fin de journée. Le décret tertiaire impose aux bâtiments tertiaires de plus de 1 000 m² de réduire leur consommation d'énergie (−40 % en 2030, −50 % en 2040, −60 % en 2050 par rapport à une année de référence) ; une plateforme comme celle d'ALPIDIS est concernée.</p>

<h3>Les déchets</h3>
<p>La logistique produit beaucoup de déchets d'emballage : cartons, films étirables, feuillards, palettes cassées, intercalaires, calages. La loi AGEC du 10 février 2020 (anti-gaspillage pour une économie circulaire) encourage la réduction, le réemploi et le recyclage. Bonnes pratiques chez ALPIDIS :</p>
<ul>
<li>tri à la source dans des bennes séparées (carton, plastique, bois, métal, déchets dangereux comme aérosols percés ou batteries) ;</li>
<li>compacteur à carton et balles de film revendues à un recycleur ;</li>
<li>réparation des palettes et gestion des échanges de palettes ;</li>
<li>don des produits alimentaires invendus encore consommables (DDM dépassée mais produits sains, selon les règles en vigueur) plutôt que leur destruction ;</li>
<li>réduction du suremballage dans la zone e-commerce (cartons adaptés à la taille des produits).</li>
</ul>

<h3>La consommation</h3>
<p>Le consommateur averti compare les prix au kilogramme ou au litre, lit les étiquettes (composition, DLC, DDM, logos environnementaux), tient un budget et se méfie des crédits renouvelables. Pour un achat à distance, il dispose en règle générale d'un <strong>délai de rétractation de 14 jours</strong>, ce qui explique les volumes de retours que traite la zone e-commerce d'ALPIDIS pour CAPSANTÉ.</p>
` },
      { title: "9.10 – PSE : prévention des risques professionnels, accidents, secours et méthodologie E33", content: `
<h3>Les notions de base</h3>
<p>Un <strong>danger</strong> est une propriété capable de causer un dommage (une charge suspendue, un produit corrosif). Le <strong>risque</strong> naît de l'exposition d'une personne à ce danger. Le <strong>dommage</strong> est la lésion ou l'atteinte à la santé. L'employeur évalue les risques et les transcrit dans le <strong>document unique d'évaluation des risques professionnels (DUERP)</strong>, conservé 40 ans ; il met en œuvre les 9 principes généraux de prévention (Code du travail, art. L4121-2), dont éviter les risques, combattre les risques à la source, adapter le travail à l'homme et donner la priorité aux protections collectives.</p>

<h3>Les principaux risques en logistique</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Risque</th><th>Situation chez ALPIDIS</th><th>Prévention</th></tr>
<tr><td>Troubles musculosquelettiques (TMS)</td><td>Manutention répétée de colis en préparation, gestes au-dessus des épaules, torsions du tronc</td><td>Aides à la manutention, hauteur de prise entre genoux et épaules, rotation des tâches, pauses, formation gestes et postures</td></tr>
<tr><td>Bruit</td><td>Filmeuse, compacteur, alarmes de recul, quais</td><td>Réduction à la source, encoffrement, signalisation, protections auditives ; seuils d'action à 80 dB(A) et 85 dB(A) sur une journée de 8 heures</td></tr>
<tr><td>Risque chimique</td><td>Cellule aérosols, acide des batteries au local de charge, produits de nettoyage</td><td>Fiches de données de sécurité, pictogrammes CLP, ventilation, rétention, gants et lunettes, stockage séparé des incompatibles</td></tr>
<tr><td>Chute de hauteur ou de plain-pied</td><td>Bord de quai, sols encombrés de film</td><td>Cales, feux de quai, rangement 5S</td></tr>
</table>
<p>Les TMS (tendinites, syndrome du canal carpien, lombalgies) sont la première cause de maladie professionnelle reconnue en France ; ils sont favorisés par la répétitivité, les efforts, les postures contraignantes, le froid, le stress et le manque de récupération.</p>

<h3>Accident du travail et maladie professionnelle</h3>
<ul>
<li><strong>Accident du travail (AT)</strong> : accident survenu par le fait ou à l'occasion du travail, provoquant une lésion. L'accident de trajet (entre domicile et travail) suit un régime proche. Le salarié informe l'employeur dans la journée ou au plus tard dans les 24 heures ; l'<strong>employeur déclare l'accident à la CPAM dans les 48 heures</strong> (hors dimanches et jours fériés) et remet une feuille d'accident au salarié.</li>
<li><strong>Maladie professionnelle (MP)</strong> : maladie résultant d'une exposition prolongée à un risque au travail ; elle est reconnue notamment si elle figure dans un tableau de maladies professionnelles (par exemple le tableau 57 pour les affections périarticulaires, c'est-à-dire de nombreux TMS). La déclaration est faite par le salarié auprès de sa caisse, avec un certificat médical.</li>
<li>La reconnaissance ouvre droit à une prise en charge des soins et à des indemnités plus favorables.</li>
</ul>

<h3>Les secours : protéger, alerter, secourir</h3>
<ol>
<li><strong>Protéger</strong> : supprimer le danger sans s'exposer (couper le contact du chariot, baliser la zone, éloigner les curieux).</li>
<li><strong>Examiner</strong> la victime (saigne-t-elle abondamment ? répond-elle ? respire-t-elle ?).</li>
<li><strong>Alerter</strong> : 15 (SAMU), 18 (pompiers), 112 (numéro d'urgence européen), 114 (par SMS pour les personnes sourdes ou malentendantes) ; donner le lieu précis, la nature de l'accident, le nombre et l'état des victimes, les gestes faits ; ne pas raccrocher le premier. Prévenir aussi le sauveteur secouriste du travail (SST) du site.</li>
<li><strong>Secourir</strong> : gestes adaptés (compression d'un saignement, position latérale de sécurité, massage cardiaque et défibrillateur).</li>
</ol>
<p>Le <strong>SST</strong> est un salarié formé aux premiers secours et à la prévention ; son certificat doit être maintenu par une formation d'actualisation périodique.</p>

<h3>Méthodologie de l'épreuve E33</h3>
<p>L'épreuve E33 est <strong>écrite, ponctuelle, de 2 heures</strong>, à partir de situations de la vie quotidienne et professionnelle et de documents. Lisez toute la situation, appliquez la démarche (situation, problème, causes, conséquences, solutions), employez le vocabulaire exact (danger, risque, dommage, protection collective ou individuelle), justifiez et hiérarchisez chaque mesure.</p>
` },
      { title: "9.11 – Quiz du chapitre", content: `
<h3>Questions</h3>
<p><strong>Q1.</strong> ALPIDIS LOGISTIQUE est une SAS. Quelle affirmation est exacte ?<br>A. Les associés sont responsables des dettes sur leurs biens personnels sans limite<br>B. La société est une personne morale et la responsabilité des associés est limitée aux apports<br>C. Une SAS doit compter au moins 7 associés<br>D. Une SAS n'a pas de numéro SIREN</p>
<p><strong>Q2.</strong> Lequel n'est PAS une condition de validité d'un contrat selon le Code civil ?<br>A. Le consentement des parties<br>B. La capacité de contracter<br>C. Un contenu licite et certain<br>D. La signature devant notaire</p>
<p><strong>Q3.</strong> Un fournisseur ment sur l'origine de ses produits pour obtenir la signature d'ALPIDIS. Il s'agit :<br>A. d'une erreur<br>B. d'un dol<br>C. d'une violence<br>D. d'une lésion</p>
<p><strong>Q4.</strong> La durée maximale hebdomadaire moyenne de travail sur 12 semaines consécutives est de :<br>A. 35 heures<br>B. 39 heures<br>C. 44 heures<br>D. 48 heures</p>
<p><strong>Q5.</strong> Le repos quotidien minimal entre deux journées de travail est de :<br>A. 8 heures<br>B. 9 heures<br>C. 11 heures<br>D. 24 heures</p>
<p><strong>Q6.</strong> La rupture libre du contrat d'apprentissage est possible pendant :<br>A. les 15 premiers jours au CFA<br>B. les 45 premiers jours, consécutifs ou non, de formation pratique en entreprise<br>C. les 3 premiers mois du contrat<br>D. toute la première année</p>
<p><strong>Q7.</strong> En cas d'accident du travail, l'employeur doit le déclarer à la CPAM dans un délai de :<br>A. 24 heures<br>B. 48 heures<br>C. 15 jours<br>D. 1 mois</p>
<p><strong>Q8.</strong> Quelle mesure est une protection collective contre le bruit ?<br>A. Bouchons d'oreille<br>B. Casque antibruit<br>C. Encoffrement du compacteur<br>D. Visite médicale</p>
<p><strong>Q9.</strong> Selon le RGPD, utiliser les scans du WMS pour suivre en continu chaque geste d'un préparateur sans l'en informer est contraire au principe :<br>A. de portabilité<br>B. de transparence et de finalité déterminée<br>C. de libre concurrence<br>D. de force obligatoire du contrat</p>
<p><strong>Q10.</strong> Dans la démarche d'analyse PSE, l'étape qui suit l'identification du problème est :<br>A. la recherche des causes<br>B. la rédaction de la conclusion<br>C. l'alerte des secours<br>D. le choix des EPI</p>
<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>La SAS est une société, donc une personne morale ; la responsabilité des associés est limitée à leurs apports. Une SAS peut n'avoir qu'un associé (SASU) et possède un SIREN.</td></tr>
<tr><td>2</td><td>D</td><td>L'article 1128 du Code civil exige le consentement, la capacité et un contenu licite et certain ; la plupart des contrats se concluent sans notaire.</td></tr>
<tr><td>3</td><td>B</td><td>Le dol est une tromperie volontaire (mensonge, manœuvre) qui a déterminé le consentement de l'autre partie.</td></tr>
<tr><td>4</td><td>C</td><td>44 heures en moyenne sur 12 semaines consécutives ; 48 heures est le maximum sur une seule semaine ; 35 heures est la durée légale.</td></tr>
<tr><td>5</td><td>C</td><td>Le repos quotidien est d'au moins 11 heures consécutives ; le repos hebdomadaire est de 24 heures plus 11 heures.</td></tr>
<tr><td>6</td><td>B</td><td>La rupture est libre pendant les 45 premiers jours, consécutifs ou non, de formation pratique en entreprise.</td></tr>
<tr><td>7</td><td>B</td><td>L'employeur dispose de 48 heures ; le salarié, lui, doit informer l'employeur au plus tard dans les 24 heures.</td></tr>
<tr><td>8</td><td>C</td><td>L'encoffrement agit sur la source et protège tout le monde ; bouchons et casques sont des protections individuelles.</td></tr>
<tr><td>9</td><td>B</td><td>Le traitement doit avoir une finalité déterminée et les salariés doivent être informés ; le CSE est consulté avant un dispositif de contrôle.</td></tr>
<tr><td>10</td><td>A</td><td>Situation, problème, causes, conséquences, solutions : on ne propose pas de solution avant d'avoir compris les causes.</td></tr>
</table>
` },
      { title: "9.12 – Cas pratique corrigé : horaires et TMS d'une apprentie chez ALPIDIS", content: `
<h3>Énoncé</h3>
<p>Inès BENALI, 19 ans, est apprentie en 1re année de BAC PRO Métiers de la logistique chez ALPIDIS LOGISTIQUE (<em>entreprise fictive</em>), en zone de préparation du client GOURMETS DU RHÔNE. Sa maîtresse d'apprentissage est Nadia ROCHE. Pour la semaine du pic de fin d'année, la cheffe d'équipe Élodie FAURE lui transmet le planning suivant (pause de 30 minutes non comptée dans le travail effectif) :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Jour</th><th>Horaires</th><th>Travail effectif</th></tr>
<tr><td>Lundi à jeudi</td><td>5 h 00 – 13 h 30</td><td>8 h par jour</td></tr>
<tr><td>Vendredi</td><td>5 h 00 – 13 h 30, puis inventaire 19 h 00 – 22 h 00</td><td>8 h + 3 h</td></tr>
<tr><td>Samedi</td><td>5 h 00 – 10 h 00</td><td>5 h</td></tr>
<tr><td>Dimanche</td><td>Repos</td><td>0 h</td></tr>
</table>
<p>Le planning prévu est le même pour les quatre semaines du pic. En préparation, Inès prélève en moyenne 1 200 cartons de 8 kg par poste, souvent sur le niveau bas des racks (au ras du sol) ou au-dessus de ses épaules, et elle les dépose sur une palette posée au sol. Après deux semaines, elle ressent des douleurs à l'épaule droite et au bas du dos.</p>

<h3>Travail à faire</h3>
<ol>
<li>Calculez la durée de travail effectif d'Inès sur la semaine et le nombre d'heures supplémentaires, en précisant leur majoration à défaut d'accord.</li>
<li>Vérifiez le respect de la durée maximale quotidienne, de la durée maximale hebdomadaire, de la moyenne sur 12 semaines et du repos quotidien. Rédigez la réponse sous forme de syllogisme pour le point le plus problématique.</li>
<li>Calculez le tonnage manipulé par Inès sur un poste.</li>
<li>Analysez la situation de travail selon la démarche PSE (situation, problème, causes, conséquences).</li>
<li>Proposez des mesures de prévention classées selon les principes généraux de prévention.</li>
<li>Indiquez ce qu'Inès doit faire si ses douleurs persistent, et ce qui se passerait si elle se blessait brutalement en soulevant un carton.</li>
</ol>

<h3>Corrigé</h3>
<p><strong>1. Durée de la semaine.</strong> Lundi à jeudi : 4 × 8 h = 32 h. Vendredi : 8 h + 3 h = 11 h. Samedi : 5 h. Total : 32 + 11 + 5 = <strong>48 heures</strong>. Heures supplémentaires : 48 − 35 = <strong>13 heures</strong>. À défaut d'accord collectif : les 8 premières (36e à 43e heure) sont majorées de 25 %, les 5 suivantes (44e à 48e heure) de 50 %.</p>
<p><strong>2. Contrôle des règles.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Règle</th><th>Constat</th><th>Respect ?</th></tr>
<tr><td>10 h maximum par jour</td><td>Vendredi : 11 h de travail effectif</td><td>Non</td></tr>
<tr><td>48 h maximum sur une semaine</td><td>48 h exactement</td><td>Oui, mais à la limite</td></tr>
<tr><td>44 h en moyenne sur 12 semaines</td><td>4 semaines à 48 h : si les 8 autres semaines de la période sont à 35 h, la moyenne est (4 × 48 + 8 × 35) / 12 = (192 + 280) / 12 = 472 / 12 ≈ 39,3 h</td><td>Oui dans cette hypothèse ; à surveiller si le pic se prolonge</td></tr>
<tr><td>Repos quotidien de 11 h</td><td>Du vendredi 22 h au samedi 5 h : 7 h seulement</td><td>Non</td></tr>
<tr><td>Repos hebdomadaire de 35 h</td><td>Du samedi 10 h au lundi 5 h : 43 h</td><td>Oui</td></tr>
</table>
<p>Syllogisme (repos quotidien). <em>Faits et problème</em> : Inès termine l'inventaire le vendredi à 22 h et reprend le samedi à 5 h ; son employeur peut-il organiser ainsi son travail ? <em>Règle</em> : tout salarié bénéficie d'un repos quotidien d'au moins 11 heures consécutives ; la durée quotidienne de travail effectif ne peut pas dépasser 10 heures, sauf dérogation. <em>Application</em> : Inès ne dispose que de 7 heures de repos et travaille 11 heures le vendredi, sans dérogation mentionnée. <em>Conclusion</em> : le planning est irrégulier ; il faut retirer Inès de l'inventaire du vendredi soir ou décaler sa prise de poste du samedi à 9 h au plus tôt (22 h + 11 h = 9 h), ce qui ramène aussi la journée du vendredi à 8 h. Inès peut en parler à sa maîtresse d'apprentissage, à son formateur référent du CFA ou aux élus du CSE.</p>
<p><strong>3. Tonnage.</strong> 1 200 cartons × 8 kg = 9 600 kg, soit <strong>9,6 tonnes</strong> manipulées par poste (chaque carton étant soulevé puis déposé).</p>
<p><strong>4. Analyse PSE.</strong></p>
<ul>
<li><em>Situation</em> : apprentie de 19 ans, préparation de commandes de cartons de 8 kg, 1 200 cartons par poste, prises au sol et au-dessus des épaules, dépose sur palette au sol, semaine de 48 h.</li>
<li><em>Problème</em> : quels sont les risques pour la santé d'Inès liés à la manutention répétée et à ses horaires ?</li>
<li><em>Causes</em> : répétitivité élevée ; postures contraignantes (flexion du dos pour les cartons au sol, bras levés au-dessus des épaules) ; charge cumulée importante ; palette au sol obligeant à se pencher ; temps de récupération insuffisant (11 h de travail le vendredi, 7 h de repos) ; fatigue liée au travail posté matinal ; manque d'expérience des gestes.</li>
<li><em>Conséquences</em> : tendinite de l'épaule et lombalgie (arrêt de travail, maladie professionnelle possible), baisse de vigilance, risque d'accident ; pour l'entreprise : absentéisme, erreurs, coûts.</li>
</ul>
<p><strong>5. Mesures de prévention (du plus efficace au moins efficace).</strong></p>
<ol>
<li><strong>Éviter et combattre le risque à la source / adapter le travail à l'homme</strong> : implanter les références de GOURMETS DU RHÔNE les plus demandées entre la hauteur des genoux et celle des épaules (« zone d'or ») ; utiliser une table élévatrice ou un transpalette à fourche haute pour garder la palette de dépose à hauteur de taille ; limiter le poids des colis en accord avec le client.</li>
<li><strong>Organisation</strong> : planning conforme (10 h maximum par jour, 11 h de repos), rotation entre préparation, réception et étiquetage, micro-pauses, échauffement en début de poste.</li>
<li><strong>Protection collective</strong> : aides à la manutention (convoyeur, chariot préparateur à plateau élévateur), éclairage et sols en bon état.</li>
<li><strong>Protection individuelle</strong> : gants et chaussures de sécurité (contre coupures et écrasements, pas contre les TMS).</li>
<li><strong>Information et formation</strong> : formation gestes et postures, rappel des repères de la norme NF X35-109, mise à jour du DUERP par Julien MOREL (responsable QHSE).</li>
</ol>
<p><strong>6. Démarches.</strong> Si les douleurs persistent, Inès doit en informer sa maîtresse d'apprentissage et demander une visite auprès du service de prévention et de santé au travail (le médecin du travail peut proposer un aménagement de poste) ; elle consulte aussi son médecin traitant. Si la maladie est confirmée et liée au travail, une déclaration de maladie professionnelle peut être faite par Inès auprès de sa caisse (les tendinites de l'épaule figurent au tableau 57). En cas de blessure brutale en soulevant un carton (lumbago, déchirure), il s'agit d'un <strong>accident du travail</strong> : Inès prévient l'employeur dans les 24 heures, l'employeur déclare l'accident à la CPAM dans les 48 heures et lui remet une feuille d'accident permettant la prise en charge des soins.</p>
` },
    ],
  },
  {
    title: "Chapitre 10 – Mathématiques, outils numériques, langues et culture générale au service du logisticien (BC06, BC08 à BC13)",
    description: "Ce chapitre réunit les enseignements généraux mobilisés au quotidien par le logisticien : mathématiques appliquées (pourcentages, volumes, palettisation, statistiques, fonctions affines, probabilités), tableur, anglais professionnel, français, histoire-géographie-EMC, arts appliqués et EPS, avec la méthodologie des épreuves E12, E41, E42, E51, E52, E6 et E7. Les exemples s'appuient sur ALPIDIS LOGISTIQUE, entreprise fictive.",
    sections: [
      { title: "10.1 – Proportionnalité, pourcentages et taux d'évolution", content: `
<h3>La proportionnalité</h3>
<p>Deux grandeurs sont proportionnelles quand on passe de l'une à l'autre en multipliant toujours par le même nombre. Chez ALPIDIS LOGISTIQUE (<em>entreprise fictive</em>), si un préparateur traite 105 lignes par heure, il en traite 105 × 7 = 735 en 7 heures. Le produit en croix donne une quatrième proportionnelle : si 4 palettes identiques pèsent 1 240 kg, 9 palettes pèsent 1 240 × 9 / 4 = 2 790 kg.</p>
<h3>Pourcentages, taux d'évolution et coefficients multiplicateurs</h3>
<ul>
<li>Prendre t % d'une valeur : valeur × t / 100. Exemple : 3 % de 2 400 colis = 72 colis.</li>
<li><strong>Taux d'évolution</strong> = (valeur d'arrivée − valeur de départ) / valeur de départ × 100. Les palettes expédiées pour BRICO-ALPES passent de 12 500 à 13 750 sur un an : (13 750 − 12 500) / 12 500 × 100 = <strong>+10 %</strong>.</li>
<li><strong>Coefficient multiplicateur</strong> : une hausse de t % correspond à × (1 + t/100), une baisse de t % à × (1 − t/100). Hausse de 10 % : × 1,10 ; baisse de 15 % : × 0,85.</li>
<li><strong>Évolutions successives</strong> : on multiplie les coefficients. Une hausse de 10 % suivie d'une baisse de 10 % donne 1,10 × 0,90 = 0,99, soit une <strong>baisse de 1 %</strong>, et non un retour à la valeur de départ.</li>
<li><strong>Évolution réciproque</strong> : pour annuler une hausse de 25 % (× 1,25), il faut multiplier par 1 / 1,25 = 0,8, soit une baisse de 20 %.</li>
</ul>
<p>Indicateurs fréquents : taux d'erreur de préparation = lignes erronées / lignes préparées × 100 ; taux de service = commandes livrées complètes et à l'heure / commandes totales × 100. Exemple : 18 erreurs sur 7 200 lignes donnent un taux d'erreur de 0,25 %.</p>
` },
      { title: "10.2 – Conversions, aires, volumes et palettisation", content: `
<h3>Conversions d'unités</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Grandeur</th><th>Équivalences utiles</th></tr>
<tr><td>Longueur</td><td>1 m = 100 cm = 1 000 mm</td></tr>
<tr><td>Aire</td><td>1 m² = 10 000 cm²</td></tr>
<tr><td>Volume</td><td>1 m³ = 1 000 dm³ = 1 000 L = 1 000 000 cm³</td></tr>
<tr><td>Masse</td><td>1 t = 1 000 kg</td></tr>
<tr><td>Durée</td><td>1 h = 60 min ; 0,25 h = 15 min ; 1 h 45 = 1,75 h</td></tr>
</table>
<h3>Aires et volumes</h3>
<p>Aire d'un rectangle = longueur × largeur ; volume d'un pavé droit = longueur × largeur × hauteur. Une palette Europe (EPAL) mesure 1 200 × 800 mm, soit 1,2 × 0,8 = <strong>0,96 m²</strong>. Un carton de 40 × 30 × 20 cm a un volume de 0,4 × 0,3 × 0,2 = <strong>0,024 m³</strong> (24 L).</p>
<h3>Méthode de palettisation</h3>
<ol>
<li><strong>Cartons par couche</strong> : tester les deux orientations. Sur 120 × 80 cm avec des cartons de 40 × 30 : orientation 1 : (120 / 40) × (80 / 30) = 3 × 2 = 6 (on garde la partie entière) ; orientation 2 : (120 / 30) × (80 / 40) = 4 × 2 = <strong>8 cartons</strong>. On retient 8.</li>
<li><strong>Nombre de couches</strong> = partie entière de (hauteur de chargement autorisée / hauteur d'un carton).</li>
<li><strong>Cartons par palette</strong> = cartons par couche × nombre de couches ; vérifier aussi la masse maximale admise.</li>
<li><strong>Nombre de palettes</strong> = quantité / cartons par palette, arrondi à l'entier supérieur.</li>
<li><strong>Palettes par camion</strong> : une semi-remorque standard (environ 13,6 m × 2,45 m) reçoit couramment 33 palettes Europe au sol.</li>
<li><strong>Taux de remplissage</strong> = place occupée / place disponible × 100 (en surface, en volume, en nombre de palettes ou en masse).</li>
</ol>
<p>Exemple : 8 cartons de 0,12 m² de base couvrent 8 × 0,12 = 0,96 m², soit 100 % de la surface de la palette.</p>
` },
      { title: "10.3 – Statistiques et lecture de graphiques", content: `
<h3>Indicateurs d'une série</h3>
<p>Productivité (lignes par heure) de 7 préparateurs de l'équipe d'Élodie FAURE : 95 ; 110 ; 102 ; 88 ; 120 ; 105 ; 98.</p>
<ul>
<li><strong>Série rangée</strong> : 88 ; 95 ; 98 ; 102 ; 105 ; 110 ; 120.</li>
<li><strong>Moyenne</strong> = somme / effectif = 718 / 7 ≈ <strong>102,6 lignes/h</strong>.</li>
<li><strong>Médiane</strong> : valeur du milieu de la série rangée (4e valeur sur 7) = <strong>102</strong>. Avec un effectif pair, on prend la moyenne des deux valeurs centrales.</li>
<li><strong>Étendue</strong> = 120 − 88 = <strong>32</strong> : elle mesure la dispersion.</li>
</ul>
<p>Moyenne pondérée = somme (valeur × effectif) / effectif total. Exemple : 20 commandes de 1 colis, 15 de 2 colis et 5 de 4 colis : (20 + 30 + 20) / 40 = 1,75 colis par commande.</p>
<h3>Diagrammes et lecture de graphiques</h3>
<ul>
<li><strong>Diagramme en barres</strong> : comparer des quantités (palettes reçues par client).</li>
<li><strong>Diagramme circulaire</strong> : montrer une répartition ; angle d'un secteur = part en % × 3,6°.</li>
<li><strong>Courbe</strong> : suivre une évolution dans le temps (taux de service mensuel).</li>
<li><strong>Diagramme de Pareto</strong> : classer les causes par importance (analyse ABC).</li>
</ul>
<p>Lire un graphique : titre, unités des axes, source, période ; repérer maximum, minimum et tendance ; se méfier d'un axe vertical qui ne commence pas à zéro et grossit les écarts.</p>
` },
      { title: "10.4 – Fonctions affines et probabilités simples", content: `
<h3>Comparer deux tarifs avec des fonctions affines</h3>
<p>Une fonction affine s'écrit f(x) = ax + b : a est le coefficient directeur (coût par unité), b l'ordonnée à l'origine (partie fixe). Sa représentation graphique est une droite. Quand b = 0, la fonction est linéaire et traduit une situation de proportionnalité.</p>
<p>Exemple : un transporteur A facture 180 € de prise en charge plus 12 € par palette : A(x) = 12x + 180. Un transporteur B facture 25 € par palette : B(x) = 25x. Les tarifs sont égaux quand 25x = 12x + 180, soit 13x = 180, x ≈ 13,8. Pour 13 palettes : A = 336 €, B = 325 € (B moins cher) ; pour 14 palettes : A = 348 €, B = 350 € (A moins cher). Sur le graphique, l'intersection des deux droites marque ce seuil. Méthode : écrire les fonctions, résoudre l'équation, vérifier avec deux valeurs entières, conclure par une phrase.</p>
<h3>Probabilités simples</h3>
<p>Quand toutes les issues ont la même chance de se produire, la probabilité d'un événement = issues favorables / issues possibles ; elle est comprise entre 0 et 1. Fréquence observée : sur 400 palettes reçues, 12 présentent une avarie, soit 12 / 400 = 0,03 (3 %). Sur un grand nombre d'observations, la fréquence se rapproche de la probabilité : on peut estimer qu'environ 30 palettes sur 1 000 seront endommagées si rien ne change. L'événement contraire a pour probabilité 1 − p : une palette prise au hasard est intacte avec une probabilité de 0,97.</p>
` },
      { title: "10.5 – Le tableur au service du logisticien", content: `
<h3>Les bases</h3>
<p>Une formule commence par le signe =. Une <strong>référence relative</strong> (B2) se décale quand on recopie la formule ; une <strong>référence absolue</strong> ($F$1) reste fixe, par exemple pour un coût unitaire placé dans une cellule. Dans un tableur en français, les arguments sont séparés par un point-virgule.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Besoin</th><th>Formule</th></tr>
<tr><td>Total des colis expédiés</td><td>=SOMME(C2:C31)</td></tr>
<tr><td>Productivité moyenne</td><td>=MOYENNE(D2:D8)</td></tr>
<tr><td>Valeur d'une ligne de stock</td><td>=B2*C2</td></tr>
<tr><td>Coût de transport, coût unitaire en F1</td><td>=B2*$F$1</td></tr>
<tr><td>Alerte de réapprovisionnement (stock en C2, point de commande en D2)</td><td>=SI(C2&lt;=D2;"Commander";"OK")</td></tr>
<tr><td>Retrouver la désignation d'un article</td><td>=RECHERCHEX(A2;Articles!A:A;Articles!B:B) ou =RECHERCHEV(A2;Articles!A:D;2;FAUX)</td></tr>
<tr><td>Compter les commandes en retard</td><td>=NB.SI(E2:E200;"Retard")</td></tr>
</table>
<p>Dans RECHERCHEV, l'argument FAUX impose une correspondance exacte ; RECHERCHEX cherche dans une colonne et renvoie la valeur d'une autre colonne, placée à gauche ou à droite.</p>
<h3>Tableaux croisés et graphiques</h3>
<p>Un <strong>tableau croisé dynamique</strong> résume une longue liste, par exemple le nombre de lignes préparées par client et par jour à partir d'une extraction du WMS « LogiFlex » (logiciel fictif). On choisit ensuite le graphique adapté (barres pour comparer, courbe pour une évolution, secteurs pour une répartition), avec un titre, des axes nommés et des unités.</p>
` },
      { title: "10.6 – Méthodologie de l'épreuve E12 de mathématiques", content: `
<h3>L'épreuve</h3>
<p>L'épreuve E12 (unité U12, coefficient 1) est évaluée en <strong>contrôle en cours de formation (CCF)</strong> pour les apprentis d'un CFA habilité, ou par une épreuve <strong>ponctuelle écrite et pratique d'1 heure</strong> pour les candidats d'un CFA non habilité, selon l'habilitation du CFA au CCF. Les situations sont tirées du contexte professionnel et peuvent demander une calculatrice, un tableur ou un logiciel de géométrie.</p>
<h3>Conseils</h3>
<ul>
<li>Lire tout l'énoncé et surligner les données et les unités.</li>
<li>Écrire le calcul posé avant le résultat, avec l'unité.</li>
<li>Contrôler l'ordre de grandeur (une palette de biscuits de 3 tonnes est suspecte).</li>
<li>Arrondir seulement à la fin, selon la consigne ; arrondir au supérieur un nombre de palettes ou de camions.</li>
<li>Conclure par une phrase qui répond à la question.</li>
<li>Sur tableur, appeler l'examinateur quand la consigne le demande et montrer les formules.</li>
</ul>
` },
      { title: "10.7 – Anglais professionnel : lexique de la logistique", content: `
<h3>Niveaux attendus et épreuves</h3>
<p>La langue vivante A (souvent l'anglais, 90 h dans le parcours) est attendue au niveau <strong>B1+</strong> du CECRL (bloc BC08, épreuve E41) ; la langue vivante B (60 h) au niveau <strong>A2+</strong> (bloc BC09, épreuve E42). Chaque épreuve a un coefficient 2 ; elle est évaluée en CCF ou, pour les candidats d'un CFA non habilité, par une épreuve ponctuelle écrite et orale (1 h + 10 min).</p>
<h3>Lexique français / anglais</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Français</th><th>Anglais</th><th>Français</th><th>Anglais</th></tr>
<tr><td>entrepôt</td><td>warehouse</td><td>quai de chargement</td><td>loading dock / loading bay</td></tr>
<tr><td>palette</td><td>pallet</td><td>colis</td><td>parcel / package</td></tr>
<tr><td>carton</td><td>carton / box</td><td>chariot élévateur</td><td>forklift truck</td></tr>
<tr><td>transpalette</td><td>pallet truck / pallet jack</td><td>gerbeur</td><td>stacker</td></tr>
<tr><td>rayonnage, rack</td><td>racking / rack</td><td>emplacement</td><td>location / slot</td></tr>
<tr><td>réception</td><td>receiving / goods-in</td><td>expédition</td><td>shipping / dispatch</td></tr>
<tr><td>bon de livraison</td><td>delivery note</td><td>bon de commande</td><td>purchase order (PO)</td></tr>
<tr><td>facture</td><td>invoice</td><td>lettre de voiture</td><td>consignment note / waybill</td></tr>
<tr><td>transporteur</td><td>carrier / haulier</td><td>fournisseur</td><td>supplier</td></tr>
<tr><td>client</td><td>customer</td><td>stock</td><td>stock / inventory</td></tr>
<tr><td>inventaire</td><td>stocktaking / stock count</td><td>rupture de stock</td><td>stock-out</td></tr>
<tr><td>préparation de commandes</td><td>order picking</td><td>préparateur</td><td>order picker</td></tr>
<tr><td>emballage</td><td>packaging / packing</td><td>étiquette</td><td>label</td></tr>
<tr><td>code-barres</td><td>barcode</td><td>numéro de lot</td><td>batch number / lot number</td></tr>
<tr><td>date de durabilité minimale</td><td>best-before date</td><td>avarie, dommage</td><td>damage</td></tr>
<tr><td>manquant</td><td>shortage / missing item</td><td>excédent</td><td>overage / surplus</td></tr>
<tr><td>retard</td><td>delay</td><td>livraison</td><td>delivery</td></tr>
<tr><td>créneau de livraison</td><td>delivery slot / time slot</td><td>camion</td><td>truck / lorry</td></tr>
<tr><td>semi-remorque</td><td>semi-trailer</td><td>chauffeur</td><td>driver</td></tr>
<tr><td>chargement</td><td>loading</td><td>déchargement</td><td>unloading</td></tr>
<tr><td>poids brut / net</td><td>gross / net weight</td><td>quantité</td><td>quantity (qty)</td></tr>
<tr><td>équipements de protection individuelle</td><td>personal protective equipment (PPE)</td><td>chaussures de sécurité</td><td>safety shoes</td></tr>
<tr><td>gilet haute visibilité</td><td>high-visibility vest</td><td>marchandises dangereuses</td><td>dangerous goods</td></tr>
<tr><td>avis d'expédition</td><td>advance shipping notice (ASN)</td><td>suivi</td><td>tracking</td></tr>
<tr><td>délai d'approvisionnement</td><td>lead time</td><td>retour</td><td>return</td></tr>
<tr><td>film étirable</td><td>stretch film</td><td>bon de réception</td><td>goods received note (GRN)</td></tr>
</table>
<p>Ce tableau compte 52 termes : apprenez-les par familles (lieux, engins, documents, opérations, anomalies, sécurité).</p>
` },
      { title: "10.8 – Anglais en situation : quai, téléphone, bon de livraison", content: `
<h3>Phrases utiles au quai</h3>
<ul>
<li>Good morning, which company are you delivering for? / Bonjour, pour quelle société livrez-vous ?</li>
<li>Please reverse to dock 6 and switch off your engine. / Reculez au quai 6 et coupez le moteur.</li>
<li>Can I see the delivery note and the CMR, please? / Puis-je voir le bon de livraison et la CMR ?</li>
<li>Two pallets are damaged; I'm writing it on the consignment note. / Deux palettes sont endommagées ; je l'inscris sur la lettre de voiture.</li>
<li>Please wear your high-visibility vest in the yard. / Portez votre gilet haute visibilité dans la cour.</li>
</ul>
<h3>Phrases utiles au téléphone</h3>
<ul>
<li>ALPIDIS Logistics, shipping department, Nadia speaking. How can I help you?</li>
<li>Could you give me the order number, please? Could you spell it?</li>
<li>The shipment left our warehouse this morning; it should arrive tomorrow before noon.</li>
<li>I'm sorry for the delay. I'll call you back as soon as I have the tracking number.</li>
</ul>
<h3>Comprendre un bon de livraison en anglais</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Signification</th></tr>
<tr><td>Shipper / Consignee</td><td>Expéditeur / destinataire</td></tr>
<tr><td>Delivery date / PO number</td><td>Date de livraison / numéro de commande d'achat</td></tr>
<tr><td>Item code, description, qty ordered, qty shipped</td><td>Code article, désignation, quantité commandée, quantité expédiée</td></tr>
<tr><td>Back order</td><td>Reliquat livré plus tard</td></tr>
<tr><td>Batch, best before</td><td>Lot, date de durabilité minimale (DDM)</td></tr>
<tr><td>Received in good condition / signature</td><td>Reçu en bon état / signature du réceptionnaire</td></tr>
</table>
<p>Réflexe : comparer « qty ordered » et « qty shipped » ; un écart qui n'est pas annoncé comme « back order » est un manquant à signaler.</p>
` },
      { title: "10.9 – Français et histoire-géographie-EMC", content: `
<h3>Les écrits professionnels (français, BC10)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Écrit</th><th>Règles</th></tr>
<tr><td>Courriel</td><td>Objet précis, formule d'appel, un sujet par message, phrases courtes, pièces jointes annoncées, formule de politesse, signature complète.</td></tr>
<tr><td>Compte rendu</td><td>Rapporte fidèlement et objectivement une réunion ou un incident : date, participants, faits, décisions, actions avec responsable et échéance.</td></tr>
<tr><td>Note</td><td>Écrit interne bref pour informer ou proposer : destinataire, objet, constat, proposition.</td></tr>
<tr><td>Consigne</td><td>Verbes à l'infinitif ou à l'impératif, une action par ligne, ordre chronologique, pictogrammes si utile.</td></tr>
</table>
<p>L'épreuve <strong>E51 de français</strong> (U51, coefficient 2,5) est ponctuelle écrite de <strong>3 heures</strong> : lecture d'un corpus et écriture (réponses argumentées, texte personnel). Construire un plan, illustrer par des exemples, relire l'orthographe.</p>
<h3>Histoire-géographie et EMC (BC11)</h3>
<ul>
<li><strong>Géographie des flux</strong> : la mondialisation repose sur la conteneurisation, les grands ports et les plateformes logistiques qui redistribuent les marchandises vers les territoires.</li>
<li><strong>Axes logistiques</strong> : la vallée du Rhône est un couloir historique de circulation (autoroute, voies ferrées, fleuve) entre le nord de l'Europe et la Méditerranée ; la région lyonnaise et le nord de l'Isère en sont des carrefours. Elle s'inscrit dans les corridors du réseau transeuropéen de transport (RTE-T), dont le corridor Mer du Nord–Méditerranée, et la liaison ferroviaire Lyon–Turin, en construction, doit renforcer l'axe vers l'Italie.</li>
<li><strong>Mondialisation</strong> : interdépendance des économies, inégalités entre territoires, fragilité des chaînes d'approvisionnement lors des crises, enjeux environnementaux.</li>
<li><strong>EMC</strong> : valeurs de la République (liberté, égalité, fraternité, laïcité), respect d'autrui, égalité entre les femmes et les hommes, lutte contre les discriminations au travail, engagement citoyen.</li>
</ul>
<p>L'épreuve <strong>E52</strong> (U52, coefficient 2,5) est ponctuelle écrite de <strong>2 h 30</strong> : analyse de documents, réponses rédigées, croquis ou schéma.</p>
` },
      { title: "10.10 – Arts appliqués et EPS au service de l'entrepôt", content: `
<h3>Arts appliqués et cultures artistiques (BC12, E6)</h3>
<ul>
<li><strong>Signalétique</strong> : marquage au sol des allées et des zones, adressage des racks lisible à distance, couleurs de sécurité (rouge interdiction, bleu obligation, jaune avertissement, vert sauvetage).</li>
<li><strong>Communication visuelle</strong> : affiche de consignes ou tableau d'indicateurs hiérarchisé (titre, contraste, pictogrammes, peu de texte).</li>
<li><strong>Ergonomie des postes</strong> : plan de travail à bonne hauteur, écran et scanner à portée, éclairage suffisant, circulation dégagée.</li>
</ul>
<p>E6 (U6, coefficient 1) : CCF ou épreuve ponctuelle écrite de 2 h, selon l'habilitation du CFA au CCF.</p>
<h3>Éducation physique et sportive (BC13, E7)</h3>
<p>L'EPS entretient la condition physique utile au métier et aide à prévenir les TMS : échauffement articulaire et musculaire avant la prise de poste, gainage pour protéger le dos, postures de levage (dos droit, jambes fléchies, charge près du corps), gestion de l'effort et de la récupération, hydratation. E7 (U7, coefficient 1) : CCF ou épreuve ponctuelle pratique.</p>
` },
      { title: "10.11 – Quiz du chapitre", content: `
<h3>Questions</h3>
<p><strong>Q1.</strong> Un volume passe de 800 à 920 palettes. Le taux d'évolution est :<br>A. +12 %<br>B. +15 %<br>C. +120 %<br>D. +13 %</p>
<p><strong>Q2.</strong> Une hausse de 20 % suivie d'une baisse de 20 % correspond à :<br>A. aucune variation<br>B. une baisse de 4 %<br>C. une hausse de 4 %<br>D. une baisse de 2 %</p>
<p><strong>Q3.</strong> La surface d'une palette Europe 1 200 × 800 mm est :<br>A. 0,96 m²<br>B. 9,6 m²<br>C. 1,2 m²<br>D. 0,8 m²</p>
<p><strong>Q4.</strong> 1 m³ équivaut à :<br>A. 100 L<br>B. 1 000 L<br>C. 10 000 L<br>D. 10 L</p>
<p><strong>Q5.</strong> Médiane de la série 4 ; 9 ; 6 ; 12 ; 7 :<br>A. 6<br>B. 7<br>C. 7,6<br>D. 9</p>
<p><strong>Q6.</strong> Le tarif f(x) = 15x + 90 (x en palettes) a une partie fixe de :<br>A. 15 €<br>B. 105 €<br>C. 90 €<br>D. 0 €</p>
<p><strong>Q7.</strong> Pour figer la cellule F1 lors de la recopie d'une formule, on écrit :<br>A. F1<br>B. $F$1<br>C. #F1<br>D. F1!</p>
<p><strong>Q8.</strong> « Delivery note » se traduit par :<br>A. facture<br>B. bon de commande<br>C. bon de livraison<br>D. note de service</p>
<p><strong>Q9.</strong> Le niveau attendu en langue vivante A est :<br>A. A2+<br>B. B1+<br>C. B2<br>D. C1</p>
<p><strong>Q10.</strong> L'épreuve E51 de français dure :<br>A. 2 h<br>B. 2 h 30<br>C. 3 h<br>D. 4 h</p>
<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>(920 − 800) / 800 × 100 = 120 / 800 × 100 = 15 %.</td></tr>
<tr><td>2</td><td>B</td><td>1,20 × 0,80 = 0,96, soit une baisse de 4 %.</td></tr>
<tr><td>3</td><td>A</td><td>1,2 m × 0,8 m = 0,96 m².</td></tr>
<tr><td>4</td><td>B</td><td>1 m³ = 1 000 dm³ et 1 dm³ = 1 L.</td></tr>
<tr><td>5</td><td>B</td><td>Série rangée : 4 ; 6 ; 7 ; 9 ; 12 ; la valeur centrale (3e sur 5) est 7 ; 7,6 est la moyenne.</td></tr>
<tr><td>6</td><td>C</td><td>Dans f(x) = ax + b, b = 90 est la partie fixe ; 15 est le coût par palette.</td></tr>
<tr><td>7</td><td>B</td><td>Le symbole $ bloque la colonne et la ligne : c'est une référence absolue.</td></tr>
<tr><td>8</td><td>C</td><td>Delivery note = bon de livraison ; invoice = facture ; purchase order = bon de commande.</td></tr>
<tr><td>9</td><td>B</td><td>B1+ en LVA (BC08) et A2+ en LVB (BC09).</td></tr>
<tr><td>10</td><td>C</td><td>E51 : ponctuelle écrite de 3 h ; E52 : 2 h 30.</td></tr>
</table>
` },
      { title: "10.12 – Cas pratique corrigé : palettisation et transport pour GOURMETS DU RHÔNE", content: `
<h3>Énoncé</h3>
<p>ALPIDIS LOGISTIQUE (<em>entreprise fictive</em>) doit expédier pour GOURMETS DU RHÔNE (client fictif) une commande de <strong>1 000 cartons</strong> d'épicerie fine. Données :</p>
<ul>
<li>carton : 40 × 30 × 20 cm (hauteur 20 cm), masse 6 kg ;</li>
<li>palette Europe 120 × 80 cm, hauteur 15 cm, masse 25 kg ; hauteur totale maximale, palette comprise : 1,50 m ;</li>
<li>semi-remorque : 33 palettes Europe au sol, palettes non gerbables ;</li>
<li>transporteur A : 180 € de prise en charge + 12 € par palette, plus une surcharge gazole de 8 % sur la facture ; transporteur B : 25 € par palette.</li>
</ul>
<p>Par ailleurs, le fournisseur italien de GOURMETS DU RHÔNE, qui réapprovisionne le stock chez ALPIDIS, a livré la veille des palettes de 1,80 m de haut, impossibles à stocker dans les alvéoles.</p>
<h3>Travail à faire</h3>
<ol>
<li>Déterminez le nombre de cartons par couche, de couches et de cartons par palette.</li>
<li>Calculez le nombre de palettes nécessaires et la masse d'une palette complète.</li>
<li>Calculez le taux de remplissage au sol de la semi-remorque.</li>
<li>Calculez le taux de remplissage en volume d'une palette complète par rapport au volume maximal autorisé.</li>
<li>Comparez les offres A et B pour cet envoi, puis indiquez à partir de combien de palettes A devient avantageux hors surcharge.</li>
<li>Rédigez en anglais un courriel court au fournisseur italien pour lui rappeler la hauteur maximale des palettes.</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. Palettisation.</strong> Orientation 1 : (120 / 40) × (80 / 30) = 3 × 2 = 6. Orientation 2 : (120 / 30) × (80 / 40) = 4 × 2 = <strong>8 cartons par couche</strong>. Hauteur de chargement disponible : 1,50 − 0,15 = 1,35 m ; 1,35 / 0,20 = 6,75, donc <strong>6 couches</strong> (hauteur chargée 1,20 m, hauteur totale 1,35 m). Cartons par palette : 8 × 6 = <strong>48</strong>.</p>
<p><strong>2. Palettes et masse.</strong> 1 000 / 48 ≈ 20,83, donc <strong>21 palettes</strong> : 20 complètes (960 cartons) et 1 de 40 cartons (5 couches). Masse d'une palette complète : 48 × 6 + 25 = 288 + 25 = <strong>313 kg</strong>. Masse de l'envoi : 1 000 × 6 + 21 × 25 = 6 000 + 525 = 6 525 kg.</p>
<p><strong>3. Remplissage au sol.</strong> 21 / 33 × 100 ≈ <strong>63,6 %</strong> : les 12 places libres peuvent servir à d'autres clients (groupage).</p>
<p><strong>4. Remplissage en volume.</strong> Volume des cartons : 48 × 0,024 = 1,152 m³. Volume maximal au-dessus de la palette : 1,2 × 0,8 × 1,35 = 1,296 m³. Taux : 1,152 / 1,296 × 100 ≈ <strong>88,9 %</strong>. Les 15 cm restants ne permettent pas une 7e couche de 20 cm.</p>
<p><strong>5. Comparaison.</strong> A(21) = 12 × 21 + 180 = 252 + 180 = 432 € ; avec surcharge : 432 × 1,08 = <strong>466,56 €</strong>. B(21) = 25 × 21 = <strong>525 €</strong>. A est moins cher de 525 − 466,56 = 58,44 €, soit environ 11,1 % du prix de B (58,44 / 525 × 100). Seuil hors surcharge : 12x + 180 = 25x donne x = 180 / 13 ≈ 13,8 ; à 13 palettes, A = 336 € et B = 325 € ; à 14 palettes, A = 348 € et B = 350 €. <strong>A devient avantageux à partir de 14 palettes.</strong> On retient A, sous réserve de ses délais et de son taux de service.</p>
<p><strong>6. Courriel en anglais.</strong></p>
<p>Subject: Maximum pallet height – deliveries for GOURMETS DU RHÔNE<br>Dear Sir or Madam,<br>Yesterday we received your delivery for GOURMETS DU RHÔNE (PO 4512). Several pallets were 1.80 m high, so we could not put them away in our racking.<br>Please note that the maximum height is 1.50 m, pallet included, on EUR pallets (1,200 × 800 mm). Could you also send us an advance shipping notice (ASN) with the batch numbers and best-before dates before each delivery?<br>Thank you for your cooperation.<br>Kind regards,<br>Nadia ROCHE<br>Shipping Supervisor, ALPIDIS Logistics</p>
<p>Points vérifiés : objet clair, formules d'appel et de politesse, faits datés et référencés, demande précise, vocabulaire du lexique (pallet, racking, batch number, best-before date, ASN). Le numéro de commande PO 4512 est fictif.</p>
` },
    ],
  },
];
