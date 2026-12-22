import type { CourseChapter } from "../courseContent";

export const CAPDEM37895_PARTIE3: CourseChapter[] = [
  {
    title: "Chapitre 5 – BC02 (2/3) : porter-manutentionner en sécurité, gestes et postures",
    description:
      "Ce chapitre traite de la compétence « porter-manutentionner » du bloc BC02, au cœur du métier de déménageur. Il présente les troubles musculosquelettiques (TMS) et les lombalgies, première source d'arrêts et d'usure dans les métiers de la manutention. Il détaille la réglementation de la manutention manuelle (articles R4541-1 et suivants du Code du travail, limites de charge de l'article R4541-9) et les principes généraux de prévention de l'article L4121-2. La démarche PRAP (observer, analyser, proposer) est appliquée à des situations réelles de chantier. Les principes de sécurité physique et d'économie d'effort sont ensuite déclinés pour le portage seul, à deux ou à plusieurs, dans les escaliers et pour les objets lourds ou encombrants (armoire, réfrigérateur, lave-linge, piano droit, canapé). Le chapitre présente les aides à la manutention (diable, chariot à escalier, plateaux rouleurs, sangles, monte-meubles), les équipements de protection individuelle, l'échauffement et l'hygiène de vie. Il se termine par un quiz et un cas pratique corrigé sur le fil rouge MÉRIDIA DÉMÉNAGEMENTS.",
    sections: [
      {
        title: "5.1 – TMS et lombalgies : comprendre pour se protéger",
        content: `
<h3>Pourquoi ce chapitre est essentiel pour un déménageur</h3>
<p>Le déménageur porte, soulève, pousse, tire, tourne et monte des escaliers toute la journée. Son corps est son premier outil de travail. Un apprenti de 17 ans qui prend de mauvaises habitudes dès le départ peut, après quelques années, souffrir du dos, des épaules ou des genoux au point de devoir changer de métier. À l'inverse, un professionnel qui applique les bons gestes, utilise le matériel et s'organise avec son équipe peut exercer longtemps et en bonne santé.</p>
<p>Chez MÉRIDIA DÉMÉNAGEMENTS, Julien FAVRE, chef d'équipe et maître d'apprentissage, le répète à chaque nouvel arrivant : « Ici, on ne juge pas un déménageur à ce qu'il soulève seul, mais à ce qu'il livre intact sans se blesser. »</p>

<h3>Les troubles musculosquelettiques (TMS)</h3>
<p>Les TMS regroupent des affections qui touchent les tissus mous situés autour des articulations : muscles, tendons, nerfs, ligaments, gaines. Ils apparaissent progressivement, quand les sollicitations dépassent les capacités de récupération du corps.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Zone touchée</th><th>Exemples de TMS</th><th>Situations à risque en déménagement</th></tr>
<tr><td>Épaule</td><td>Tendinopathie de la coiffe des rotateurs</td><td>Charger des cartons au-dessus de la hauteur des épaules, ranger en haut du fourgon, porter bras tendus</td></tr>
<tr><td>Coude</td><td>Épicondylite (« tennis elbow »)</td><td>Serrer longtemps des poignées étroites, visser et dévisser lors du démontage</td></tr>
<tr><td>Poignet et main</td><td>Syndrome du canal carpien, tendinites</td><td>Prises en pince, serrage répété des sangles à cliquet, utilisation intensive de la visseuse</td></tr>
<tr><td>Dos (rachis lombaire)</td><td>Lombalgie, sciatique liée à une hernie discale</td><td>Soulever dos rond, se pencher et tourner en même temps, porter loin du corps</td></tr>
<tr><td>Genou</td><td>Atteintes du ménisque, hygroma</td><td>Travail à genoux prolongé (emballage, démontage), descentes d'escaliers chargé</td></tr>
</table>
<p>Les TMS sont reconnus comme maladies professionnelles dans des tableaux du régime général de la Sécurité sociale (notamment le tableau 57 pour les affections périarticulaires et le tableau 98 pour les affections chroniques du rachis lombaire provoquées par la manutention manuelle de charges lourdes). Ils constituent, d'après l'Assurance maladie, la première cause de maladies professionnelles reconnues en France. Pour les chiffres à jour, consultez les sites de l'INRS (inrs.fr) et d'ameli (ameli.fr, rubrique entreprise / santé au travail).</p>

<h3>Les lombalgies</h3>
<p>La lombalgie est une douleur du bas du dos. Elle peut être aiguë (un « tour de reins » après un faux mouvement) ou devenir chronique quand elle dure plusieurs mois. Chez les travailleurs de la manutention, c'est une cause majeure d'arrêts de travail et d'inaptitude.</p>
<h4>Comment fonctionne la colonne vertébrale</h4>
<ul>
<li>La colonne est formée de vertèbres empilées, séparées par des <strong>disques intervertébraux</strong> qui jouent le rôle d'amortisseurs.</li>
<li>Elle présente des courbures naturelles (cervicale, dorsale, lombaire) qui répartissent les pressions.</li>
<li>Quand on se penche en avant <strong>dos rond</strong>, la pression sur l'avant du disque augmente fortement et le noyau du disque est poussé vers l'arrière, là où passent les nerfs.</li>
<li>Quand on soulève une charge <strong>loin du corps</strong>, l'effet de levier multiplie l'effort demandé aux muscles du dos et la pression sur les disques.</li>
<li>La <strong>torsion</strong> (tourner le buste en portant) est particulièrement agressive pour les disques.</li>
</ul>
<h4>Les facteurs de risque</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Catégorie</th><th>Facteurs</th></tr>
<tr><td>Biomécaniques</td><td>Poids de la charge, distance par rapport au corps, fréquence, postures (flexion, torsion), efforts brusques, vibrations du véhicule</td></tr>
<tr><td>Liés à l'organisation</td><td>Délais serrés, sous-effectif, absence de matériel adapté, mauvaise préparation (visite technique incomplète), pauses insuffisantes</td></tr>
<tr><td>Liés à l'environnement</td><td>Escaliers étroits, sols glissants, froid (muscles moins souples), chaleur, mauvais éclairage, stationnement éloigné de l'entrée</td></tr>
<tr><td>Psychosociaux</td><td>Stress, pression du client, conflits dans l'équipe, sentiment de ne pas pouvoir bien faire son travail</td></tr>
<tr><td>Individuels</td><td>Manque d'échauffement, fatigue, manque de sommeil, sédentarité en dehors du travail, antécédents de douleurs</td></tr>
</table>

<h3>Repérer les signaux d'alerte</h3>
<ul>
<li>Douleur ou raideur qui persiste le lendemain matin.</li>
<li>Fourmillements ou engourdissements dans les doigts, la nuit en particulier.</li>
<li>Douleur qui descend dans la fesse ou la jambe (signe d'irritation d'un nerf).</li>
<li>Perte de force pour serrer une poignée.</li>
</ul>
<p><strong>Conduite à tenir :</strong> en parler au chef d'équipe, ne pas « forcer pour finir », consulter son médecin traitant et demander une visite auprès du service de prévention et de santé au travail. Un signalement précoce permet souvent d'éviter qu'un problème devienne chronique. En cas de lombalgie aiguë, les recommandations actuelles relayées par l'Assurance maladie privilégient, sauf avis médical contraire, le maintien d'une activité adaptée plutôt que le repos strict prolongé.</p>

<h3>À retenir</h3>
<ul>
<li>Les TMS et les lombalgies s'installent progressivement : chaque mauvais geste compte.</li>
<li>Les trois ennemis du dos : charge loin du corps, dos rond, torsion.</li>
<li>Les causes ne sont pas seulement physiques : organisation, matériel et environnement jouent un rôle majeur.</li>
<li>Sources officielles : INRS, ameli, service de prévention et de santé au travail.</li>
</ul>
`,
      },
      {
        title: "5.2 – La réglementation de la manutention manuelle",
        content: `
<h3>Définition réglementaire</h3>
<p>Le Code du travail consacre aux manutentions manuelles les articles R4541-1 et suivants. Il définit la manutention manuelle comme toute opération de transport ou de soutien d'une charge, dont le levage, la pose, la poussée, la traction, le port ou le déplacement, qui exige l'effort physique d'un ou de plusieurs travailleurs. Pousser un piano sur un plateau rouleur ou tirer un diable chargé est donc aussi de la manutention manuelle.</p>

<h3>Les obligations de l'employeur</h3>
<p>Le principe posé par le Code du travail est clair : l'employeur doit <strong>d'abord chercher à éviter</strong> la manutention manuelle, en organisant le travail et en utilisant des équipements mécaniques. Quand elle ne peut pas être évitée, il doit :</p>
<ul>
<li><strong>évaluer les risques</strong> liés à la manutention (caractéristiques de la charge, effort, environnement, exigences de l'activité) et les inscrire dans le document unique (DUERP) ;</li>
<li><strong>organiser les postes</strong> pour réduire le risque (aides mécaniques, travail en équipe, temps suffisant) ;</li>
<li><strong>informer les travailleurs</strong> sur le poids et les caractéristiques des charges (centre de gravité excentré, contenu fragile ou instable) ;</li>
<li><strong>former les travailleurs</strong> aux gestes et postures et à l'utilisation des aides à la manutention ;</li>
<li>faire assurer le <strong>suivi médical</strong> par le service de prévention et de santé au travail.</li>
</ul>

<h3>Les limites de charge (article R4541-9)</h3>
<p>L'article R4541-9 du Code du travail fixe des limites lorsque le recours à la manutention manuelle est inévitable et que les aides mécaniques ne peuvent pas être utilisées :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Règle</th></tr>
<tr><td>Homme, port habituel de charges</td><td>Au-delà de 55 kg, seulement s'il a été reconnu apte par le médecin du travail, et jamais plus de 105 kg</td></tr>
<tr><td>Femme, port de charges</td><td>Pas plus de 25 kg</td></tr>
<tr><td>Femme, transport à la brouette</td><td>Pas plus de 40 kg, brouette comprise</td></tr>
<tr><td>Jeunes travailleurs de moins de 18 ans</td><td>Règles particulières de protection (travaux réglementés, avis médical) : se renseigner auprès du médecin du travail et du CFA</td></tr>
</table>
<p><strong>Attention : ces limites sont des maximums légaux, pas des objectifs.</strong> Une charge de 50 kg portée seul, de nombreuses fois par jour, dans un escalier, reste très dangereuse. Les organismes de prévention (INRS) et les normes techniques, comme la norme NF X35-109 sur la manutention manuelle, proposent des valeurs de référence nettement plus basses, qui tiennent compte de la fréquence, de la distance et des conditions de travail. La bonne question n'est jamais « ai-je le droit de porter ça ? » mais « quelle est la façon la plus sûre de déplacer ça ? ».</p>

<h3>Les droits et devoirs de l'apprenti</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Vos droits</th><th>Vos devoirs</th></tr>
<tr><td>Être formé aux gestes et postures et au matériel</td><td>Appliquer les consignes de sécurité reçues (obligation de prendre soin de sa santé et de celle des autres)</td></tr>
<tr><td>Disposer d'EPI fournis gratuitement par l'employeur</td><td>Porter les EPI et en prendre soin</td></tr>
<tr><td>Bénéficier d'un suivi médical</td><td>Signaler toute situation dangereuse au chef d'équipe</td></tr>
<tr><td>Droit d'alerte et de retrait en cas de danger grave et imminent</td><td>Utiliser le droit de retrait de façon justifiée et prévenir immédiatement l'employeur</td></tr>
</table>

<h3>Exemple d'application chez MÉRIDIA</h3>
<p>Lors d'une visite technique à Villeurbanne, Karim BENSALAH, visiteur-métreur, note un congélateur coffre plein, un piano droit et une armoire en chêne massif au 3e étage sans ascenseur. Sa fiche de visite mentionne : « piano : prévoir 4 personnes, sangles, plateau rouleur, protections d'escalier ; armoire : démontage obligatoire ; congélateur : à vider et dégivrer par le client 48 h avant ». Laura MOREL, exploitante, planifie alors quatre déménageurs au lieu de trois. C'est l'application directe de l'obligation d'évaluer et d'organiser : le risque est traité <strong>avant</strong> le jour J.</p>

<h3>À retenir</h3>
<ul>
<li>Articles R4541-1 et suivants : éviter, évaluer, organiser, informer, former.</li>
<li>R4541-9 : 55 kg (au-delà sur aptitude médicale, jamais plus de 105 kg) pour les hommes ; 25 kg pour les femmes, 40 kg à la brouette brouette comprise.</li>
<li>Les limites légales ne sont pas des objectifs : les aides mécaniques et le travail en équipe passent toujours en premier.</li>
<li>Texte exact à consulter sur Légifrance (legifrance.gouv.fr).</li>
</ul>
`,
      },
      {
        title: "5.3 – Principes généraux de prévention et démarche PRAP",
        content: `
<h3>Les neuf principes généraux de prévention (article L4121-2)</h3>
<p>L'article L4121-2 du Code du travail fixe neuf principes que l'employeur doit appliquer, dans cet ordre de priorité logique. Ils servent aussi de grille de réflexion à tout déménageur qui veut améliorer une situation de travail.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Principe</th><th>Exemple en déménagement</th></tr>
<tr><td>1</td><td>Éviter les risques</td><td>Utiliser le monte-meubles pour sortir un canapé par la fenêtre plutôt que de le porter dans un escalier étroit</td></tr>
<tr><td>2</td><td>Évaluer les risques qui ne peuvent pas être évités</td><td>Visite technique : étages, ascenseur, accès, objets lourds, notés dans la fiche de visite</td></tr>
<tr><td>3</td><td>Combattre les risques à la source</td><td>Limiter le poids des cartons de livres en utilisant des petits cartons</td></tr>
<tr><td>4</td><td>Adapter le travail à l'homme</td><td>Choisir des sangles de portage réglables, alterner les tâches lourdes et légères</td></tr>
<tr><td>5</td><td>Tenir compte de l'évolution de la technique</td><td>Diable électrique monte-escalier, hayon élévateur, plateaux rouleurs adaptés</td></tr>
<tr><td>6</td><td>Remplacer ce qui est dangereux par ce qui l'est moins</td><td>Remplacer le cutter à lame fixe par un cutter à lame rétractable automatique</td></tr>
<tr><td>7</td><td>Planifier la prévention</td><td>Intégrer la technique, l'organisation, les conditions de travail et les relations sociales dans le planning (effectif suffisant, temps réaliste)</td></tr>
<tr><td>8</td><td>Donner la priorité à la protection collective</td><td>Baliser le périmètre sous le monte-meubles avant de distribuer des casques</td></tr>
<tr><td>9</td><td>Donner les instructions appropriées aux travailleurs</td><td>Briefing du chef d'équipe le matin, consignes écrites pour l'arrimage</td></tr>
</table>
<p><strong>Point clé :</strong> les EPI (gants, chaussures) arrivent en dernier recours. Ils ne remplacent jamais une bonne organisation ou une aide mécanique.</p>

<h3>La démarche PRAP</h3>
<p>PRAP signifie <strong>Prévention des Risques liés à l'Activité Physique</strong>. C'est un dispositif de formation porté par l'INRS et l'Assurance maladie (réseau Assurance maladie – Risques professionnels). Pour les métiers du transport et de la logistique, il s'agit du PRAP IBC (industrie, bâtiment, commerce). La formation est délivrée par des formateurs certifiés et donne lieu à un certificat d'acteur PRAP. Elle ne se limite pas à « apprendre à plier les jambes » : elle rend le salarié capable d'analyser son propre travail et de proposer des améliorations.</p>

<h4>Les trois étapes : observer, analyser, proposer</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Ce que vous faites</th><th>Questions à se poser</th></tr>
<tr><td>1. Observer et décrire</td><td>Décrire la situation de travail réelle : tâche, charge, environnement, organisation, personnes</td><td>Que fait-on exactement ? Combien de fois ? Avec quel matériel ? Dans quel espace ?</td></tr>
<tr><td>2. Analyser</td><td>Repérer les dangers, les situations dangereuses et les facteurs de risque (biomécaniques, organisationnels, environnementaux, psychosociaux)</td><td>Où sont les flexions, torsions, charges éloignées ? Qu'est-ce qui oblige à travailler ainsi ?</td></tr>
<tr><td>3. Proposer</td><td>Proposer des pistes d'amélioration techniques, organisationnelles et humaines, puis les remonter à la hiérarchie</td><td>Peut-on supprimer, réduire, mécaniser, réorganiser ? Qu'est-ce qui est réaliste ?</td></tr>
</table>

<h4>Exemple PRAP sur un chantier MÉRIDIA</h4>
<p><strong>Situation observée :</strong> à Grenoble, l'équipe charge 90 cartons. Le fourgon est garé à 40 m de l'entrée car la rue est étroite. Chaque carton de livres est porté à la main sur toute la distance, puis soulevé jusqu'au haut de la caisse.</p>
<p><strong>Analyse :</strong></p>
<ul>
<li>Facteurs biomécaniques : cartons de livres lourds, portés de nombreuses fois, élévation au-dessus des épaules pour le rangement en hauteur.</li>
<li>Facteurs organisationnels : pas de demande d'autorisation de stationnement anticipée, diable resté au dépôt.</li>
<li>Facteurs environnementaux : trottoir en pente, pluie.</li>
</ul>
<p><strong>Propositions :</strong></p>
<ul>
<li>Technique : prévoir systématiquement un diable et une sangle de diable ; utiliser des petits cartons pour les livres.</li>
<li>Organisationnel : demander l'autorisation de stationnement en mairie lors de la préparation ; inscrire la distance de portage dans la fiche de visite.</li>
<li>Humain : faire la chaîne pour le rangement en hauteur, un équipier dans le fourgon qui reçoit et range ; placer les cartons lourds en bas.</li>
</ul>
<p>L'apprenti qui remonte ce type d'analyse à son chef d'équipe montre une vraie compétence professionnelle, valorisée lors de l'épreuve EP2.</p>

<h3>À retenir</h3>
<ul>
<li>Neuf principes de L4121-2, avec la protection collective avant la protection individuelle.</li>
<li>PRAP = observer, analyser, proposer.</li>
<li>Une proposition de prévention combine souvent technique, organisation et comportement.</li>
</ul>
`,
      },
      {
        title: "5.4 – Principes de sécurité physique et d'économie d'effort",
        content: `
<h3>Avant de soulever : évaluer la charge</h3>
<p>Un professionnel ne soulève jamais « à l'aveugle ». Avant tout portage, il réalise un rapide contrôle en quatre points :</p>
<ol>
<li><strong>Le poids :</strong> soupeser en basculant légèrement la charge, lire l'inscription sur le carton, se renseigner auprès du client (« Que contient ce carton ? »).</li>
<li><strong>Le centre de gravité :</strong> une machine à laver a son poids en bas et à l'arrière (moteur, contrepoids) ; un carton de vaisselle mal rempli peut basculer.</li>
<li><strong>Les prises :</strong> poignées, bords solides, absence d'arêtes coupantes ; un carton humide peut se déchirer.</li>
<li><strong>Le chemin :</strong> trajet dégagé, portes ouvertes et calées, sol sec, marches visibles, point de dépose prévu.</li>
</ol>

<h3>Les principes de sécurité physique</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Principe</th><th>Comment l'appliquer</th><th>Pourquoi</th></tr>
<tr><td>Dos droit (rectitude du dos)</td><td>Garder les courbures naturelles du dos, regarder devant soi, verrouiller le bas du dos en contractant légèrement les abdominaux</td><td>Les disques intervertébraux sont comprimés de façon répartie, sans pincement</td></tr>
<tr><td>Jambes fléchies</td><td>Plier les genoux et les hanches pour descendre au niveau de la charge, se relever en poussant sur les jambes</td><td>Les muscles des cuisses sont bien plus puissants que ceux du bas du dos</td></tr>
<tr><td>Charge près du corps</td><td>Coller la charge contre le ventre ou les cuisses, coudes près du corps</td><td>Plus la charge est loin, plus l'effet de levier augmente l'effort du dos</td></tr>
<tr><td>Prise solide</td><td>Prendre la charge à pleines mains (prise en crochet), en diagonale si possible (une main en bas, une main en haut)</td><td>Évite le glissement et les efforts de pince qui fatiguent les poignets</td></tr>
<tr><td>Pieds écartés</td><td>Écarter les pieds à peu près à la largeur du bassin, un pied légèrement en avant, de part et d'autre de la charge si possible</td><td>Bonne stabilité, équilibre dans toutes les directions</td></tr>
<tr><td>Pivoter avec les pieds</td><td>Pour changer de direction, déplacer les pieds et tourner tout le corps d'un bloc</td><td>Supprime la torsion du buste, très dangereuse pour les disques</td></tr>
</table>

<h3>Les principes d'économie d'effort</h3>
<ul>
<li><strong>Utiliser le poids du corps :</strong> pour pousser une commode sur un plateau rouleur, se pencher vers l'avant et avancer les jambes plutôt que de pousser avec les bras.</li>
<li><strong>Utiliser l'élan sans à-coup :</strong> le mouvement doit être fluide ; un geste brusque crée des pics d'effort.</li>
<li><strong>Pousser plutôt que tirer</strong> quand c'est possible : on voit où l'on va et l'effort est mieux contrôlé.</li>
<li><strong>Faire glisser plutôt que soulever :</strong> basculer un meuble sur un tapis glisseur ou une couverture, faire rouler sur un plateau.</li>
<li><strong>Réduire les hauteurs de prise et de dépose :</strong> poser les charges à hauteur de hanches, ne pas les déposer au sol pour les reprendre ensuite.</li>
<li><strong>Fractionner :</strong> vider les tiroirs, démonter les portes, retirer les étagères, faire deux charges légères plutôt qu'une lourde.</li>
<li><strong>Alterner :</strong> enchaîner un meuble lourd puis quelques cartons légers ; tourner sur les postes (porteur, receveur dans le camion, emballeur).</li>
</ul>

<h3>Fiche méthode : soulever un carton posé au sol</h3>
<ol>
<li>Se placer face au carton, pieds écartés de part et d'autre ou un pied légèrement en avant.</li>
<li>Fléchir les jambes, garder le dos droit, regarder devant soi.</li>
<li>Saisir le carton par deux coins opposés (prise en diagonale) ou par les poignées.</li>
<li>Rapprocher le carton du corps.</li>
<li>Se relever en poussant sur les jambes, sans à-coup, en expirant.</li>
<li>Se déplacer en regardant devant, tourner avec les pieds.</li>
<li>Pour poser : faire les mêmes gestes à l'envers, jambes fléchies, dos droit.</li>
</ol>

<h3>Les erreurs typiques observées en entreprise</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Erreur</th><th>Risque</th><th>Correction</th></tr>
<tr><td>Ramasser un carton jambes tendues, dos rond</td><td>Lombalgie, hernie discale</td><td>Fléchir les jambes, dos droit</td></tr>
<tr><td>Porter une pile de 3 cartons qui cache la vue</td><td>Chute dans l'escalier, choc</td><td>Pile limitée à la hauteur des yeux ou diable</td></tr>
<tr><td>Tourner le buste pour passer un carton au collègue</td><td>Torsion lombaire</td><td>Pivoter avec les pieds</td></tr>
<tr><td>Ranger un carton lourd en haut de la caisse</td><td>Épaule, chute de charge</td><td>Lourd en bas, léger en haut ; marchepied si besoin</td></tr>
<tr><td>Rattraper une charge qui tombe</td><td>Blessure grave (dos, doigts)</td><td>Laisser tomber et s'écarter : un meuble se répare, pas un dos</td></tr>
</table>

<h3>À retenir</h3>
<ul>
<li>Six réflexes : dos droit, jambes fléchies, charge près du corps, prise solide, pieds écartés, pivoter avec les pieds.</li>
<li>Économiser l'effort : glisser, rouler, fractionner, alterner, utiliser le poids du corps.</li>
<li>Ne jamais tenter de rattraper une charge qui tombe.</li>
</ul>
`,
      },
      {
        title: "5.5 – Portage à deux ou à plusieurs, escaliers",
        content: `
<h3>Le portage en équipe : une affaire de coordination</h3>
<p>Le portage à plusieurs n'est pas simplement « partager le poids ». Mal coordonné, il est même plus dangereux que le portage seul : si un porteur s'arrête brusquement ou lâche, toute la charge bascule sur l'autre. Le portage en équipe repose sur trois règles : <strong>un seul chef de manœuvre, des annonces claires, des porteurs de gabarit et de force comparables</strong>.</p>

<h4>Avant le portage : le briefing</h4>
<ul>
<li>Désigner le <strong>chef de manœuvre</strong> : en général celui qui voit le mieux le chemin (souvent celui qui avance en marche avant, ou le chef d'équipe).</li>
<li>Reconnaître le trajet : portes, virages, paliers, obstacles, point de dépose.</li>
<li>Décider du sens de passage de l'objet (pieds du canapé devant, armoire couchée ou debout).</li>
<li>Convenir des mots d'annonce et les dire à voix haute avant de commencer.</li>
</ul>

<h4>Les annonces à utiliser</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Annonce</th><th>Signification</th></tr>
<tr><td>« Prêts ? »</td><td>Chacun est en position, prise assurée. Chaque porteur répond « prêt ».</td></tr>
<tr><td>« On lève... hop ! »</td><td>Lever en même temps, sans à-coup</td></tr>
<tr><td>« On avance » / « On recule »</td><td>Déplacement à petits pas, rythme du plus lent</td></tr>
<tr><td>« Stop ! »</td><td>Arrêt immédiat. Tout porteur peut le dire s'il perd sa prise ou voit un danger.</td></tr>
<tr><td>« Marche » / « Palier » / « Porte »</td><td>Annonce d'un obstacle par celui qui le voit</td></tr>
<tr><td>« On pose... hop ! »</td><td>Dépose commune, jambes fléchies</td></tr>
</table>

<h4>Pendant le portage</h4>
<ul>
<li>Marcher à petits pas, au rythme du plus lent.</li>
<li>Garder le contact visuel ou vocal permanent.</li>
<li>Ne jamais changer de prise sans prévenir : « Stop, je reprends ».</li>
<li>Si la charge glisse : annoncer « Stop », poser ensemble, puis reprendre.</li>
</ul>

<h3>Les escaliers : la zone la plus dangereuse du déménagement</h3>
<p>Dans un escalier, on cumule le poids de la charge, le déséquilibre, la vision réduite et la fatigue des jambes. Les chutes dans les escaliers peuvent avoir des conséquences très graves.</p>

<h4>Préparer l'escalier</h4>
<ul>
<li>Vérifier l'éclairage (minuterie : la bloquer ou prévoir une lampe).</li>
<li>Dégager l'escalier (poussettes, paillassons, plantes) avec l'accord du syndic ou des voisins.</li>
<li>Protéger les murs, la rampe et les marches (cartons, couvertures, protège-angles) : on évite des dégâts et des litiges.</li>
<li>Repérer les virages, les paliers et les points où il faudra redresser l'objet.</li>
</ul>

<h4>Portage d'un meuble à deux dans un escalier</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rôle</th><th>Position</th><th>Rôle principal</th></tr>
<tr><td>Porteur du haut</td><td>Au-dessus de la charge, en marche avant pendant la descente (il regarde la charge et l'équipier)</td><td>Guide la charge, la retient, annonce les arrêts. Supporte une part moins importante du poids.</td></tr>
<tr><td>Porteur du bas</td><td>En dessous de la charge</td><td>Supporte la plus grande partie du poids : il doit être le plus solide et le plus expérimenté, avoir un bon appui sur la marche et descendre en sécurité.</td></tr>
</table>
<p><strong>Règles essentielles :</strong></p>
<ul>
<li>Le porteur du bas doit pouvoir voir les marches ou être guidé : il descend en général en marche arrière avec la rampe à portée, ou de côté selon la configuration ; le chef de manœuvre annonce chaque palier.</li>
<li>Utiliser des sangles de portage pour garder les bras le long du corps et rapprocher la charge.</li>
<li>Faire des pauses sur les paliers, jamais au milieu d'une volée de marches.</li>
<li>Ne jamais se trouver seul sous une charge qui descend et qui peut glisser.</li>
</ul>

<h4>Portage de cartons dans un escalier</h4>
<ul>
<li>Un seul carton à la fois, qui ne cache pas la vue des marches.</li>
<li>Une main libre si possible pour la rampe (cartons de taille moyenne).</li>
<li>Organiser une <strong>chaîne</strong> pour les étages élevés : chaque équipier couvre un ou deux étages, les cartons passent de main en main au palier. On réduit les montées-descentes et la fatigue.</li>
</ul>

<h3>Exemple chiffré : l'intérêt de la chaîne</h3>
<p>Une équipe de trois doit descendre 60 cartons d'un 4e étage. Si chacun fait des allers-retours complets, chaque déménageur réalise 20 descentes et 20 remontées de quatre étages, soit 160 étages montés au total par personne (20 × 4 × 2). En chaîne, avec un équipier entre le 4e et le 2e, un entre le 2e et le rez-de-chaussée et un dans le camion, chaque porteur ne parcourt que deux étages par carton et le troisième range le fourgon. La fatigue est mieux répartie et le rangement dans le camion est soigné.</p>

<h3>À retenir</h3>
<ul>
<li>Portage à plusieurs : un chef de manœuvre, des annonces, des porteurs de gabarit proche.</li>
<li>Tout le monde a le droit de dire « Stop ! ».</li>
<li>Escalier : éclairage, dégagement, protection, pauses sur les paliers, porteur du bas solide et expérimenté.</li>
</ul>
`,
      },
      {
        title: "5.6 – Objets lourds ou encombrants : méthodes par type de meuble",
        content: `
<h3>Règle générale</h3>
<p>Pour tout objet lourd ou encombrant, l'ordre de réflexion est toujours le même : <strong>alléger</strong> (vider, démonter), <strong>mécaniser</strong> (plateau, diable, monte-meubles), <strong>organiser</strong> (nombre de porteurs, trajet), puis seulement <strong>porter</strong> avec les bons gestes. Les poids réels varient beaucoup d'un modèle à l'autre : on se fie à la notice ou à la fiche du fabricant, à la visite technique et au soupesage, jamais à une estimation au hasard.</p>

<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Objet</th><th>Préparation</th><th>Manutention</th><th>Points de vigilance</th></tr>
<tr><td>Armoire</td><td>Vider, retirer étagères, tringle et tiroirs ; démonter les portes (repérer et ensacher la quincaillerie) ; démonter entièrement si l'armoire est démontable</td><td>Éléments emballés sous couverture ; corps d'armoire à deux avec sangles ; armoire massive non démontable : plateau rouleur puis portage à plusieurs</td><td>Basculement lors de la mise à plat ; miroirs (emballage spécifique, transport sur chant) ; ne jamais porter une armoire avec les portes non bloquées</td></tr>
<tr><td>Réfrigérateur / congélateur</td><td>Client : vider, dégivrer et sécher à l'avance ; bloquer clayettes et bacs ; scotcher les portes (adhésif qui ne marque pas) ; enrouler le câble</td><td>Diable à sangle ou chariot à escalier, de préférence debout ; réfrigérateur américain : souvent démontage des portes pour passer les huisseries</td><td>Éviter de coucher l'appareil (circuit frigorifique) ; s'il a été couché, respecter le délai de repos indiqué par le fabricant avant de le rebrancher et en informer le client par écrit</td></tr>
<tr><td>Lave-linge</td><td>Couper l'eau, débrancher, vidanger le filtre et les tuyaux ; <strong>brider le tambour</strong> avec les vis de transport (ou cales) d'origine ; fixer les tuyaux</td><td>Diable à sangle ; poids concentré en bas (contrepoids en béton ou fonte)</td><td>Sans bridage, le tambour peut être endommagé pendant le transport ; l'eau résiduelle peut couler ; informer le client s'il n'a plus les vis de transport</td></tr>
<tr><td>Piano droit</td><td>Fermer et bloquer le couvercle du clavier ; protéger avec couvertures et sangles ; repérer l'escalier</td><td>Plateau rouleur adapté au poids, sangles de portage, au moins 3 à 4 porteurs expérimentés selon le modèle et l'accès ; monte-meubles ou entreprise spécialisée si nécessaire</td><td>Charge très lourde et centre de gravité haut : risque de basculement ; ne jamais se placer du côté vers lequel il peut basculer ; le piano à queue relève de techniques spécialisées</td></tr>
<tr><td>Canapé</td><td>Retirer coussins et pieds démontables ; démonter les éléments d'un canapé d'angle ; housse de protection</td><td>À deux avec sangles ; passage des portes en « crochet » (mise sur chant, accoudoir en premier, rotation)</td><td>Mesurer avant (portes, cage d'escalier) ; canapé convertible : bloquer le mécanisme qui peut s'ouvrir et pincer les doigts</td></tr>
</table>

<h3>Fiche méthode : sortir un lave-linge d'une cuisine au 2e étage</h3>
<ol>
<li>Vérifier que le client a coupé l'eau ; débrancher l'électricité ; dévisser le tuyau d'arrivée.</li>
<li>Vidanger le filtre (serpillière et bassine prêtes), puis le tuyau d'évacuation.</li>
<li>Poser les vis de transport à l'arrière pour bloquer le tambour (ou cales conformes à la notice).</li>
<li>Fixer les tuyaux et le câble avec de l'adhésif sur le dos de l'appareil.</li>
<li>Protéger l'appareil (couverture) ; incliner légèrement pour glisser la bavette du diable.</li>
<li>Sangler l'appareil sur le diable ; descendre l'escalier à deux : un au diable, un en dessous qui retient et guide.</li>
<li>Arrimer debout dans le fourgon contre la cloison ou un bord rigide.</li>
</ol>

<h3>Mesurer avant de porter</h3>
<p>Un grand nombre de difficultés viennent d'un objet qui « ne passe pas ». Le déménageur prend l'habitude de mesurer : largeur des portes, hauteur sous plafond des paliers, largeur et giron de l'escalier, dimensions du meuble (avec un mètre ruban, pas « à l'œil »). Exemple : un réfrigérateur de 91 cm de large ne passera pas une porte de 83 cm sans retrait des portes de l'appareil ou de la porte de l'appartement. Ce constat, fait à la visite technique, évite une demi-heure perdue et des risques le jour J.</p>

<h3>À retenir</h3>
<ul>
<li>Alléger, mécaniser, organiser, puis porter.</li>
<li>Lave-linge : brider le tambour ; réfrigérateur : debout de préférence et respect du délai de repos du fabricant.</li>
<li>Piano : charge à fort risque de basculement, équipe expérimentée et matériel adapté.</li>
<li>Toujours mesurer les passages et l'objet.</li>
</ul>
`,
      },
      {
        title: "5.7 – Les aides à la manutention et le monte-meubles",
        content: `
<h3>Panorama du matériel</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Matériel</th><th>Usage</th><th>Règles d'utilisation</th></tr>
<tr><td>Diable (à sangle)</td><td>Électroménager, piles de cartons, petits meubles</td><td>Bavette entièrement sous la charge, charge sanglée, poids sur les roues (et non sur les bras), descendre les marches une par une en retenant ; ne jamais dépasser la charge maximale indiquée par le fabricant</td></tr>
<tr><td>Chariot à escalier (manuel à chenilles ou électrique monte-escalier)</td><td>Appareils lourds dans les escaliers</td><td>Formation préalable au modèle ; vérification de la batterie et du frein ; adapter à la surface des marches ; un second équipier en retenue</td></tr>
<tr><td>Plateaux rouleurs (« chiens »)</td><td>Déplacement de meubles lourds sur sol plat</td><td>Sol propre et plan ; charge stable et centrée ; pousser à faible vitesse ; ne pas s'en servir dans une pente ou un escalier</td></tr>
<tr><td>Sangles de portage (épaule ou avant-bras)</td><td>Port à deux de meubles (armoire, canapé, lave-vaisselle)</td><td>Régler la longueur pour que la charge soit à bonne hauteur ; porteurs de taille proche ; vérifier l'état (coutures, usure)</td></tr>
<tr><td>Tapis et patins glisseurs</td><td>Glisser un meuble sur un sol lisse</td><td>Protéger le sol du client ; contrôler la descente sur une rampe</td></tr>
<tr><td>Transpalette</td><td>Palettes au dépôt ou au garde-meubles</td><td>Formation au matériel ; respecter la charge ; ne pas l'utiliser sur un sol en pente</td></tr>
<tr><td>Hayon élévateur</td><td>Charger et décharger le fourgon</td><td>Pieds hors de la zone de pincement, charge freinée ou maintenue, respect de la charge maximale du hayon</td></tr>
</table>

<h3>Le monte-meubles : un engin de levage</h3>
<p>Le monte-meubles (échelle élévatrice sur remorque ou sur porteur, avec une plateforme ou un chariot qui monte le long de l'échelle) permet de passer les meubles par une fenêtre ou un balcon. C'est un <strong>appareil de levage</strong> : il est soumis aux vérifications générales périodiques prévues par la réglementation, et seuls des salariés formés et autorisés par l'employeur peuvent le mettre en œuvre. Chez MÉRIDIA, le monte-meubles sur remorque est mis en place par Julien FAVRE ou un déménageur formé ; l'apprenti participe sous sa responsabilité.</p>

<h4>Règles générales d'utilisation</h4>
<ol>
<li><strong>Vérifier les autorisations :</strong> l'occupation du trottoir ou de la chaussée nécessite en général une autorisation de la mairie (à demander à l'avance lors de la préparation).</li>
<li><strong>Contrôler l'environnement :</strong> lignes électriques aériennes, arbres, balcons, état du sol (regards, sol meuble), météo (vent, orage). En cas de vent fort ou de doute, on ne monte pas.</li>
<li><strong>Mettre en place :</strong> sur sol stable, stabilisateurs sortis et calés selon la notice, mise à niveau, échelle appuyée sans charger la façade fragile.</li>
<li><strong>Baliser un périmètre de sécurité</strong> au sol, sous et autour de la zone de levage (barrières, rubalise, cônes, panneau), et faire respecter l'interdiction de passage aux piétons.</li>
<li><strong>Respecter la charge maximale</strong> inscrite sur l'appareil et arrimer la charge sur la plateforme (sangles).</li>
<li><strong>Communiquer</strong> entre l'opérateur au sol et l'équipier à la fenêtre (gestes convenus ou radio).</li>
<li><strong>Ne jamais passer ni stationner sous une charge suspendue</strong>, ne jamais monter sur la plateforme.</li>
<li>À la fenêtre : rester en retrait, ne pas se pencher dans le vide ; le garde-corps retiré est remplacé par une protection.</li>
</ol>

<h3>Choisir le bon matériel : exemples</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Matériel adapté</th></tr>
<tr><td>Cartons de livres au rez-de-chaussée, camion à 30 m</td><td>Diable à sangle</td></tr>
<tr><td>Buffet massif dans un long couloir</td><td>Plateaux rouleurs puis sangles pour la sortie</td></tr>
<tr><td>Canapé d'angle au 5e étage, escalier étroit, grande fenêtre sur rue</td><td>Monte-meubles (autorisation de voirie)</td></tr>
<tr><td>Congélateur au 2e étage, escalier droit</td><td>Chariot à escalier ou diable avec deux équipiers</td></tr>
</table>

<h3>À retenir</h3>
<ul>
<li>L'aide mécanique est la première mesure de prévention de la manutention.</li>
<li>Chaque matériel a une charge maximale et des règles de mise en œuvre.</li>
<li>Monte-meubles : autorisation, environnement, stabilisateurs, périmètre balisé, personne sous la charge.</li>
</ul>
`,
      },
      {
        title: "5.8 – EPI, échauffement et hygiène de vie",
        content: `
<h3>Les équipements de protection individuelle</h3>
<p>Les EPI sont fournis gratuitement par l'employeur. Ils protègent contre les risques qui subsistent après les mesures collectives.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>EPI</th><th>Protège contre</th><th>Bon usage</th></tr>
<tr><td>Chaussures de sécurité (embout de protection, semelle antidérapante)</td><td>Écrasement des orteils, glissade, perforation de la semelle</td><td>Taille adaptée, lacets serrés, remplacement quand la semelle est usée ou l'embout déformé après un choc</td></tr>
<tr><td>Gants de manutention</td><td>Coupures, échardes, écorchures, meilleure adhérence</td><td>Taille adaptée ; gants enduits pour la prise ; gants anticoupure pour le verre, le métal, l'ouverture des cartons</td></tr>
<tr><td>Vêtements de travail et haute visibilité</td><td>Accrochage, salissures ; visibilité sur la voie publique</td><td>Gilet haute visibilité sur la chaussée, lors du balisage ou de l'utilisation du monte-meubles</td></tr>
<tr><td>Casque</td><td>Chute d'objets</td><td>Obligatoire dans la zone du monte-meubles et selon les consignes du site</td></tr>
<tr><td>Ceinture lombaire</td><td>N'est pas un EPI de protection contre les lombalgies</td><td>Elle ne remplace pas les bons gestes ; son usage relève d'un avis médical</td></tr>
</table>

<h3>L'échauffement : 5 à 10 minutes avant le premier portage</h3>
<p>Un muscle froid est moins souple et plus fragile. Les premières charges de la journée sont souvent portées à froid, après une heure de route. Un échauffement court, fait en équipe, prépare les articulations.</p>
<ol>
<li>Activer la circulation : marcher, monter quelques marches à allure modérée.</li>
<li>Mobiliser la nuque : petits mouvements lents de « oui » et de « non ».</li>
<li>Faire des cercles d'épaules vers l'avant puis vers l'arrière.</li>
<li>Faire des rotations des poignets et ouvrir-fermer les mains.</li>
<li>Faire des rotations du bassin, mains sur les hanches.</li>
<li>Réaliser quelques flexions de jambes, dos droit.</li>
<li>Monter sur la pointe des pieds pour mobiliser les chevilles.</li>
</ol>
<p>Les étirements plus poussés se font plutôt en fin de journée, au calme. En cas de douleur ou de pathologie, demander l'avis du médecin.</p>

<h3>L'hygiène de vie du déménageur</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Domaine</th><th>Bonnes pratiques</th></tr>
<tr><td>Sommeil</td><td>Des nuits suffisantes et régulières : la fatigue augmente le risque d'accident de manutention et le risque routier</td></tr>
<tr><td>Hydratation</td><td>Boire de l'eau régulièrement, surtout en été et dans les escaliers ; avoir sa gourde dans le fourgon</td></tr>
<tr><td>Alimentation</td><td>Petit-déjeuner avant une journée physique, repas équilibré à midi sans excès</td></tr>
<tr><td>Alcool et drogues</td><td>Interdits au travail ; ils altèrent la vigilance, l'équilibre et la conduite</td></tr>
<tr><td>Activité physique</td><td>Le renforcement des abdominaux et des muscles du dos (gainage) et l'endurance protègent le dos ; l'EPS du CAP y contribue</td></tr>
<tr><td>Récupération</td><td>Pauses pendant la journée ; signaler les douleurs tôt</td></tr>
</table>

<h3>À retenir</h3>
<ul>
<li>Chaussures de sécurité et gants : à porter en permanence sur le chantier.</li>
<li>Échauffement de quelques minutes avant le premier portage.</li>
<li>Sommeil, hydratation, alimentation, zéro alcool : la sécurité commence avant d'arriver au chantier.</li>
</ul>
`,
      },
      {
        title: "5.9 – Quiz du chapitre",
        content: `
<p><strong>1. Selon l'article R4541-9 du Code du travail, au-delà de quel poids un homme ne peut-il porter habituellement des charges que s'il a été reconnu apte par le médecin du travail ?</strong><br>A. 25 kg<br>B. 40 kg<br>C. 55 kg<br>D. 105 kg</p>
<p><strong>2. Quelle est la limite de port de charges fixée pour les femmes par le même article ?</strong><br>A. 25 kg<br>B. 30 kg<br>C. 45 kg<br>D. 55 kg</p>
<p><strong>3. Parmi ces gestes, lequel est le plus agressif pour les disques intervertébraux ?</strong><br>A. Pousser un plateau rouleur<br>B. Soulever une charge loin du corps en tournant le buste<br>C. Porter une charge collée au ventre<br>D. Se relever en poussant sur les jambes</p>
<p><strong>4. Quelles sont les trois étapes de la démarche PRAP ?</strong><br>A. Former, contrôler, sanctionner<br>B. Prévoir, porter, poser<br>C. Observer, analyser, proposer<br>D. Évaluer, équiper, conduire</p>
<p><strong>5. D'après les principes généraux de prévention, que faut-il privilégier ?</strong><br>A. Les EPI avant toute autre mesure<br>B. La protection collective avant la protection individuelle<br>C. La vitesse d'exécution<br>D. Le port de la ceinture lombaire</p>
<p><strong>6. Avant de transporter un lave-linge, que faut-il faire impérativement ?</strong><br>A. Le coucher sur le côté<br>B. Retirer le hublot<br>C. Le remplir d'eau pour le stabiliser<br>D. Brider le tambour avec les vis de transport</p>
<p><strong>7. Lors d'un portage à deux dans un escalier, qui supporte la plus grande partie du poids ?</strong><br>A. Le porteur du bas<br>B. Le porteur du haut<br>C. Les deux de façon égale<br>D. Celui qui annonce les marches</p>
<p><strong>8. Une charge commence à tomber pendant un portage. Que faites-vous ?</strong><br>A. Vous la rattrapez pour éviter la casse<br>B. Vous la retenez avec le genou<br>C. Vous la laissez tomber et vous vous écartez en annonçant « Stop »<br>D. Vous appelez le client</p>
<p><strong>9. Quelle règle s'applique sous un monte-meubles en fonctionnement ?</strong><br>A. Un équipier guide la charge depuis le dessous<br>B. On ne passe jamais sous la charge et le périmètre est balisé<br>C. Les piétons peuvent passer rapidement<br>D. Le casque suffit pour passer dessous</p>
<p><strong>10. Pourquoi faire la chaîne pour descendre des cartons d'un 4e étage ?</strong><br>A. Pour aller plus vite sans se soucier du rangement<br>B. Pour éviter d'utiliser le diable<br>C. Parce que c'est obligatoire au-delà du 3e étage<br>D. Pour réduire les montées-descentes et mieux répartir la fatigue</p>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>C</td><td>Au-delà de 55 kg, le port habituel exige la reconnaissance d'aptitude par le médecin du travail, sans jamais dépasser 105 kg.</td></tr>
<tr><td>2</td><td>A</td><td>Les femmes ne peuvent porter plus de 25 kg (40 kg à la brouette, brouette comprise).</td></tr>
<tr><td>3</td><td>B</td><td>La charge éloignée multiplie l'effort par effet de levier et la torsion cisaille les disques.</td></tr>
<tr><td>4</td><td>C</td><td>PRAP : observer et décrire la situation, analyser les facteurs de risque, proposer des améliorations.</td></tr>
<tr><td>5</td><td>B</td><td>L'article L4121-2 donne la priorité aux mesures de protection collective sur la protection individuelle.</td></tr>
<tr><td>6</td><td>D</td><td>Sans bridage, le tambour suspendu peut être endommagé par les secousses du transport.</td></tr>
<tr><td>7</td><td>A</td><td>Le porteur du bas reçoit la plus grande part du poids : il doit être solide, expérimenté et bien en appui.</td></tr>
<tr><td>8</td><td>C</td><td>Rattraper une charge qui chute expose à des blessures graves ; un meuble se répare, pas un dos.</td></tr>
<tr><td>9</td><td>B</td><td>Interdiction absolue de stationner ou passer sous une charge suspendue ; balisage obligatoire du périmètre.</td></tr>
<tr><td>10</td><td>D</td><td>La chaîne limite les déplacements de chacun, réduit la fatigue et permet un rangement soigné dans le fourgon.</td></tr>
</table>
`,
      },
      {
        title: "5.10 – Cas pratique corrigé : un réfrigérateur américain et une armoire au 4e étage sans ascenseur",
        content: `
<h3>Énoncé</h3>
<p>MÉRIDIA DÉMÉNAGEMENTS est chargée du déménagement de M. et Mme LEROY (clients fictifs), qui quittent un appartement au 4e étage sans ascenseur, rue fictive des Tilleuls à Lyon 7e. Le fourgon capitonné de 20 m³ pourra stationner devant l'immeuble grâce à une autorisation obtenue en mairie. La fiche de visite technique de Karim BENSALAH indique :</p>
<ul>
<li>un réfrigérateur américain (largeur indiquée par la notice : 91 cm ; poids indiqué par le fabricant : plus de 100 kg) ;</li>
<li>une armoire ancienne en chêne, démontable (corps, deux portes, corniche, socle) ;</li>
<li>un escalier en colimaçon partiel avec un virage serré entre le 2e et le 3e étage, largeur de passage d'environ 90 cm ;</li>
<li>porte d'entrée de l'appartement : 83 cm de passage ; grande porte-fenêtre donnant sur rue au 4e étage, sans obstacle (pas de ligne électrique, pas d'arbre) ;</li>
<li>équipe prévue : Julien FAVRE (chef d'équipe), deux déménageurs confirmés et vous, apprenti(e).</li>
</ul>
<p><strong>Questions</strong></p>
<ol>
<li>Appliquez la démarche PRAP (observer, analyser) à la descente du réfrigérateur : relevez au moins quatre facteurs de risque.</li>
<li>Quelle solution de manutention proposez-vous pour le réfrigérateur ? Justifiez avec les principes généraux de prévention.</li>
<li>Listez les opérations de préparation du réfrigérateur (avant et le jour J) et l'information à donner au client.</li>
<li>Décrivez la méthode pour l'armoire, de la chambre au fourgon.</li>
<li>Rédigez les annonces et la répartition des rôles pour le portage du corps d'armoire dans l'escalier.</li>
<li>Quels EPI et quelles mesures de protection collective prévoyez-vous ?</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Observation et analyse</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Facteur</th><th>Type</th></tr>
<tr><td>Charge très lourde (plus de 100 kg) et volumineuse, prise difficile</td><td>Biomécanique</td></tr>
<tr><td>Quatre étages à descendre, virage serré, largeur d'escalier proche de celle de l'appareil</td><td>Environnement</td></tr>
<tr><td>Porte d'entrée (83 cm) plus étroite que l'appareil (91 cm) : démontage nécessaire</td><td>Environnement / organisation</td></tr>
<tr><td>Centre de gravité haut, risque de basculement dans l'escalier</td><td>Biomécanique</td></tr>
<tr><td>Circuit frigorifique sensible : l'appareil doit rester le plus possible debout</td><td>Technique</td></tr>
<tr><td>Fatigue de l'équipe si l'appareil est porté en fin de journée</td><td>Organisation</td></tr>
</table>

<h4>2. Solution proposée</h4>
<p>Le portage manuel par l'escalier cumule tous les risques : poids, virage serré, passage trop étroit, appareil couché dans le virage. En application des principes « éviter les risques » et « tenir compte de l'évolution de la technique », la solution retenue est le <strong>monte-meubles</strong> par la porte-fenêtre donnant sur rue : l'environnement est dégagé (pas de ligne électrique ni d'arbre), la remorque monte-meubles de MÉRIDIA est disponible et le stationnement est autorisé. Il faut vérifier que l'autorisation de la mairie couvre bien l'emprise du monte-meubles et consulter la météo (vent). L'appareil reste debout, sanglé sur la plateforme, dans la limite de charge de l'appareil. La protection collective (balisage) prime sur les EPI. Si le monte-meubles était impossible (vent, refus de la mairie), la solution de repli serait le chariot à escalier électrique avec trois équipiers, après démontage des portes de l'appareil.</p>

<h4>3. Préparation du réfrigérateur et information client</h4>
<ul>
<li>À la confirmation : demander au client de vider, dégivrer et sécher l'appareil la veille, et de conserver ses aliments.</li>
<li>Le jour J : débrancher, retirer ou bloquer clayettes et bacs (emballés à part), fixer le câble, protéger l'appareil avec des couvertures et du film.</li>
<li>Retirer les portes de l'appareil si nécessaire pour la porte-fenêtre ou l'appartement d'arrivée, en suivant la notice (attention au flexible d'eau éventuel du distributeur de glaçons), quincaillerie ensachée et étiquetée.</li>
<li>Arrimer debout dans le fourgon, contre la cloison avant, sanglé.</li>
<li>Information écrite au client : ne pas rebrancher immédiatement si l'appareil a été incliné, respecter le délai indiqué par le fabricant ; noter dans la lettre de voiture l'état de l'appareil au départ.</li>
</ul>

<h4>4. Méthode pour l'armoire</h4>
<ol>
<li>Vérifier qu'elle est vide ; retirer étagères et tringle.</li>
<li>Démonter dans l'ordre : corniche, portes (repérer gauche/droite), socle, puis corps ; ensacher et étiqueter les pièces de quincaillerie (sachet scotché à l'intérieur d'un élément).</li>
<li>Emballer chaque élément en couverture, sangler ; protéger les miroirs éventuels.</li>
<li>Petits éléments (corniche, socle, portes) : portés à deux ou passés par le monte-meubles, posés sur chant.</li>
<li>Corps d'armoire : par le monte-meubles s'il passe par la porte-fenêtre ; sinon dans l'escalier à deux avec sangles, voire à trois dans le virage.</li>
<li>Dans le fourgon : éléments sur chant contre la paroi, sanglés, protégés.</li>
</ol>

<h4>5. Annonces et rôles (portage du corps d'armoire dans l'escalier)</h4>
<ul>
<li>Chef de manœuvre : Julien FAVRE, en haut, il voit la charge et le porteur du bas.</li>
<li>Porteur du bas : le déménageur confirmé le plus robuste, avec sangle de portage.</li>
<li>Apprenti(e) : ouvre le chemin, annonce les marches, paliers et le virage, retient le meuble si besoin au passage du virage, protège les murs.</li>
<li>Annonces : « Prêts ? » – « Prêt ! » – « On lève... hop ! » – « On descend » – « Palier » – « Stop, virage » – « On pose... hop ! ». Pause au palier du 2e étage avant le virage.</li>
</ul>

<h4>6. EPI et protection collective</h4>
<ul>
<li>Collectif : balisage du périmètre sous le monte-meubles, panneaux pour les piétons, protection des murs et de la rampe, éclairage de l'escalier, garde-corps de remplacement à la porte-fenêtre.</li>
<li>Individuel : chaussures de sécurité, gants de manutention, casque dans la zone du monte-meubles, gilet haute visibilité sur la voie publique.</li>
<li>Avant de commencer : échauffement de l'équipe et briefing de Julien FAVRE.</li>
</ul>
`,
      },
    ],
  },
  {
    title: "Chapitre 6 – BC02 (3/3) : chargement, arrimage, livraison, emménagement et fin de mission",
    description:
      "Ce chapitre termine le bloc BC02 en suivant le mobilier depuis le chargement du fourgon jusqu'à la clôture du dossier. Il explique comment établir un plan de chargement qui respecte la charge utile, la répartition sur les essieux et un centre de gravité bas. Il présente l'arrimage par blocage et par frottement, le matériel (sangles à cliquet, barres, capitons, rails) et les principes de la norme NF EN 12195-1, expliqués simplement. Il décrit ensuite le déchargement, l'emménagement selon le plan du client, le remontage et la remise en état, ainsi que l'organisation de l'équipe sur site. Il détaille la restitution du véhicule et du matériel, les documents de fin de mission (lettre de voiture, réserves, déclaration de fin de travail) et le fonctionnement d'un garde-meubles. Il aborde enfin la maîtrise des risques professionnels avec le DUERP et le tri des déchets d'emballage. Un quiz et un cas pratique corrigé sur le déménagement de la famille DURAND de Lyon 3e à Annecy concluent le chapitre.",
    sections: [
      {
        title: "6.1 – Établir un plan de chargement",
        content: `
<h3>Les limites à ne jamais dépasser</h3>
<p>Avant de penser à l'ordre des meubles, le déménageur vérifie que la masse transportée est compatible avec le véhicule. Le certificat d'immatriculation et la plaque du constructeur indiquent le <strong>PTAC</strong> (poids total autorisé en charge) et le <strong>poids à vide</strong> ; la plaque du constructeur indique aussi les <strong>charges maximales par essieu</strong>.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Notion</th><th>Définition</th><th>Exemple (fourgon 20 m³ de MÉRIDIA, valeurs d'exemple)</th></tr>
<tr><td>PTAC</td><td>Masse maximale autorisée du véhicule chargé, occupants compris</td><td>3 500 kg (permis B)</td></tr>
<tr><td>Poids à vide</td><td>Masse du véhicule sans chargement</td><td>2 300 kg</td></tr>
<tr><td>Charge utile</td><td>PTAC – poids à vide</td><td>1 200 kg, à partager entre l'équipage, le matériel et le mobilier</td></tr>
<tr><td>Charge par essieu</td><td>Masse maximale admise sur l'essieu avant et sur l'essieu arrière</td><td>À lire sur la plaque du constructeur</td></tr>
</table>
<p><strong>Attention :</strong> un fourgon de 20 m³ se remplit souvent en volume avant d'atteindre sa charge utile, mais avec des livres, de l'électroménager, du mobilier massif ou des cartons d'outillage, on peut dépasser la charge utile alors que le fourgon semble à moitié vide. Une surcharge allonge les distances de freinage, use pneus et freins, déstabilise le véhicule et expose le conducteur et l'entreprise à des sanctions. En cas de doute, faire peser le véhicule (pont-bascule) ou prévoir un second voyage.</p>

<h3>Les règles de répartition</h3>
<ul>
<li><strong>Centre de gravité bas :</strong> lourd en bas, léger en haut. Les cartons de livres et l'électroménager au plancher, les cartons légers et les objets fragiles au-dessus.</li>
<li><strong>Centré dans la largeur :</strong> équilibrer gauche et droite pour éviter un véhicule qui penche et se comporte mal en virage.</li>
<li><strong>Objets lourds contre la cloison avant :</strong> la cloison (paroi entre la cabine et la caisse) sert de butée lors d'un freinage ; les charges lourdes y sont plaquées et réparties au-dessus des essieux, sans surcharger un essieu.</li>
<li><strong>Calage :</strong> pas de vide entre les objets ; combler avec des couvertures, des cartons souples, des matelas emballés.</li>
<li><strong>Mur de cartons :</strong> les cartons de même taille forment des rangées stables, comme un mur de briques (joints décalés), de bas en haut, puis sont sanglés.</li>
<li><strong>Ordre de déchargement :</strong> ce qui doit sortir en premier à l'arrivée (lits, objets de première nécessité) est chargé en dernier, près des portes, si cela reste compatible avec la répartition des masses.</li>
</ul>

<h3>Ordre de chargement type</h3>
<ol>
<li>Électroménager lourd debout contre la cloison avant (réfrigérateur, lave-linge), sanglé.</li>
<li>Gros meubles et éléments démontés sur chant contre les parois latérales, protégés par des couvertures.</li>
<li>Cartons lourds au plancher, en murs successifs, cartons légers dessus.</li>
<li>Objets fragiles et miroirs dans des emplacements protégés, jamais sous une charge.</li>
<li>Matelas, sommiers et objets souples en calage.</li>
<li>Objets de première nécessité et dossier client près des portes.</li>
</ol>

<h3>À retenir</h3>
<ul>
<li>Charge utile = PTAC – poids à vide ; elle inclut aussi l'équipage et le matériel.</li>
<li>Lourd en bas, centré, contre la cloison avant, sans surcharger un essieu.</li>
<li>Pas de vide : calage et murs de cartons.</li>
</ul>
`,
      },
      {
        title: "6.2 – Arrimer le chargement",
        content: `
<h3>Pourquoi arrimer ?</h3>
<p>Lors d'un freinage d'urgence, d'un virage ou d'un évitement, le chargement non retenu continue son mouvement. Une armoire peut traverser la cloison, un réfrigérateur peut se renverser, des cartons s'effondrer. L'arrimage protège le conducteur, les autres usagers et les biens du client. Le conducteur est responsable de la sécurité de son chargement pendant le transport.</p>

<h3>Les forces à retenir : ce que dit la norme NF EN 12195-1</h3>
<p>La norme NF EN 12195-1 fixe la méthode de calcul des forces d'arrimage. Pour le transport routier, elle considère que le chargement doit pouvoir être retenu :</p>
<ul>
<li><strong>vers l'avant</strong> avec une force égale à 80 % de son poids (freinage) ;</li>
<li><strong>sur les côtés et vers l'arrière</strong> avec une force égale à 50 % de son poids (virages, accélérations).</li>
</ul>
<p><strong>Exemple simple :</strong> un lave-linge de 70 kg doit être retenu vers l'avant par une force équivalente à environ 56 kg (0,8 × 70) et sur les côtés par une force équivalente à environ 35 kg (0,5 × 70). Le frottement sur le plancher aide un peu, mais ne suffit pas : il faut une butée (la cloison) ou des sangles.</p>

<h3>Deux grandes méthodes</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Méthode</th><th>Principe</th><th>Exemple en déménagement</th></tr>
<tr><td>Arrimage par blocage (ou calage)</td><td>La charge est bloquée contre un élément fixe et résistant : cloison avant, parois, autre charge bien calée, barres de blocage</td><td>Réfrigérateur plaqué contre la cloison, cartons en murs serrés jusqu'aux parois, barre de blocage derrière le dernier mur</td></tr>
<tr><td>Arrimage par frottement (ou plaquage)</td><td>Les sangles passées par-dessus la charge la plaquent sur le plancher : le frottement augmente et la charge ne glisse plus. Un tapis antiglissant augmente encore le frottement.</td><td>Commode posée sur un tapis antiglissant, sanglée par-dessus aux points d'arrimage du plancher</td></tr>
</table>
<p>En déménagement, on combine presque toujours les deux : blocage contre la cloison et les parois, et sangles à chaque section de chargement.</p>

<h3>Le matériel d'arrimage</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Matériel</th><th>Usage et contrôle</th></tr>
<tr><td>Sangles à cliquet</td><td>Lire l'étiquette (capacité d'arrimage, LC en daN, et tension normale indiquée par le fabricant) ; refuser une sangle coupée, effilochée, brûlée, à étiquette illisible ou à cliquet déformé</td></tr>
<tr><td>Rails d'arrimage</td><td>Fixés aux parois du fourgon capitonné ; ils permettent d'accrocher les sangles et les barres à différentes hauteurs</td></tr>
<tr><td>Barres de blocage (télescopiques ou pour rails)</td><td>Bloquer un mur de cartons ou une section du chargement</td></tr>
<tr><td>Points d'arrimage du plancher</td><td>Anneaux ou crochets prévus par le constructeur ; ne jamais accrocher une sangle à un élément non prévu</td></tr>
<tr><td>Capitons et couvertures</td><td>Protéger les meubles, éviter les frottements et les rayures sous les sangles</td></tr>
<tr><td>Protège-angles</td><td>Éviter que la sangle n'abîme le meuble ou ne soit coupée par un angle vif</td></tr>
</table>

<h3>Fiche méthode : poser une sangle à cliquet</h3>
<ol>
<li>Protéger le meuble (couverture, protège-angles).</li>
<li>Accrocher les crochets aux rails ou points d'arrimage, de part et d'autre de la charge.</li>
<li>Passer la sangle à plat, sans vrille.</li>
<li>Tendre avec le cliquet sans écraser le meuble (un meuble en panneaux de particules peut casser).</li>
<li>Fermer le cliquet en position verrouillée ; ranger l'excédent de sangle.</li>
</ol>

<h3>Le contrôle pendant le trajet</h3>
<ul>
<li>Après les premiers kilomètres et à chaque pause, ouvrir la caisse et vérifier la tension des sangles et l'absence de déplacement.</li>
<li>Après un freinage brusque, s'arrêter dès que possible en sécurité pour contrôler.</li>
<li>Ouvrir les portes arrière avec prudence : une charge a pu bouger et tomber à l'ouverture.</li>
</ul>

<h3>À retenir</h3>
<ul>
<li>NF EN 12195-1 : retenir 80 % du poids vers l'avant, 50 % sur les côtés et vers l'arrière.</li>
<li>Blocage + frottement, sangles en bon état, points d'arrimage prévus.</li>
<li>Contrôler l'arrimage pendant le trajet.</li>
</ul>
`,
      },
      {
        title: "6.3 – Déchargement et emménagement",
        content: `
<h3>À l'arrivée : sécuriser avant de décharger</h3>
<ol>
<li>Stationner à l'emplacement autorisé, frein de parc serré, feux de détresse si nécessaire, balisage (cônes) autour de la zone de travail.</li>
<li>Se présenter au client, faire le tour du logement avec lui : accès, pièces, plan de placement.</li>
<li>Protéger les sols, les murs, les portes et l'escalier du nouveau logement.</li>
<li>Ouvrir les portes du fourgon avec prudence ; déposer en premier ce qui gêne le passage.</li>
</ol>

<h3>Placer selon le plan du client</h3>
<p>Les cartons ont été étiquetés au départ (pièce de destination, contenu, « fragile », « haut ») et parfois numérotés. À l'arrivée, un équipier se place à l'entrée et oriente chaque objet vers la bonne pièce : « chambre 1 », « cuisine ». Le client indique l'emplacement exact des gros meubles. On place les meubles <strong>une seule fois</strong> au bon endroit : déplacer une armoire remontée deux fois, c'est doubler la peine et le risque.</p>
<ul>
<li>Cartons : empilés le long des murs, sans gêner les passages ni les portes, cartons lourds en bas, inscriptions visibles.</li>
<li>Cartons de cuisine et de salle de bains : déposés dans la pièce concernée.</li>
<li>Objets fragiles : posés au sol ou sur une surface stable, jamais en haut d'une pile.</li>
</ul>

<h3>Remonter les meubles</h3>
<ul>
<li>Récupérer le sachet de quincaillerie de chaque meuble (étiqueté au démontage).</li>
<li>Remonter dans l'ordre inverse du démontage, en vérifiant l'aplomb et la stabilité.</li>
<li>Régler les portes et les tiroirs ; vérifier qu'aucune vis ne manque.</li>
<li>Les meubles hauts (bibliothèques, armoires) doivent être stables ; la fixation murale relève normalement du client ou d'une prestation prévue au devis : la conseiller si nécessaire.</li>
<li>Les raccordements d'eau, de gaz ou d'électricité ne font pas partie de la prestation sauf mention contraire au devis : ne pas improviser.</li>
</ul>

<h3>Remettre en état les lieux</h3>
<ul>
<li>Retirer les protections de sol et de murs.</li>
<li>Ramasser les déchets d'emballage (papier, film, adhésif) et laisser les lieux propres.</li>
<li>Faire le tour du logement de départ et d'arrivée pour vérifier qu'aucun objet n'est oublié (placards, cave, balcon, grenier).</li>
<li>Signaler immédiatement au chef d'équipe tout dommage (rayure, choc) : il sera noté honnêtement, ce qui est toujours préférable à un litige découvert plus tard.</li>
</ul>

<h3>À retenir</h3>
<ul>
<li>Sécuriser la zone, protéger les lieux, faire valider le plan de placement.</li>
<li>Placer une seule fois au bon endroit ; remonter avec la quincaillerie repérée.</li>
<li>Lieux propres, rien d'oublié, dommages signalés.</li>
</ul>
`,
      },
      {
        title: "6.4 – Organiser les activités sur site",
        content: `
<h3>La répartition des rôles</h3>
<p>Une équipe efficace est une équipe où chacun sait ce qu'il fait. Le chef d'équipe distribue les rôles dès le briefing et les fait tourner pour équilibrer les efforts.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rôle</th><th>Missions</th></tr>
<tr><td>Chef d'équipe (ex. Julien FAVRE)</td><td>Interlocuteur du client, répartit le travail, contrôle la sécurité, décide des méthodes de manutention, fait le plan de chargement, vérifie l'arrimage, fait signer les documents, rend compte à l'exploitation</td></tr>
<tr><td>Déménageur « camion »</td><td>Réceptionne et range dans le fourgon selon le plan de chargement, sangle au fur et à mesure</td></tr>
<tr><td>Déménageurs porteurs</td><td>Emballage, démontage, portage, protection des lieux</td></tr>
<tr><td>Apprenti(e)</td><td>Participe à toutes les tâches sous la responsabilité du chef d'équipe, en progressant du plus simple au plus complexe ; observe, pose des questions, signale les dangers</td></tr>
</table>

<h3>Le briefing du matin (5 minutes)</h3>
<ul>
<li>Lecture de la fiche de mission : client, adresses, volume, objets particuliers, horaires.</li>
<li>Risques du jour : étages, escalier, monte-meubles, météo, stationnement.</li>
<li>Répartition des rôles et ordre des opérations.</li>
<li>Vérification du matériel : diable, sangles, couvertures, outillage, cartons supplémentaires.</li>
<li>Échauffement collectif.</li>
</ul>

<h3>Communiquer pendant le chantier</h3>
<ul>
<li><strong>Dans l'équipe :</strong> annonces de portage, point rapide à mi-journée (« où en est-on ? »), alerte immédiate en cas de problème.</li>
<li><strong>Avec le client :</strong> un seul interlocuteur (le chef d'équipe) pour les décisions ; politesse, discrétion, pas de commentaires sur les biens ou la vie privée du client.</li>
<li><strong>Avec l'exploitation :</strong> appeler Laura MOREL en cas de retard, d'incident ou de modification (objet supplémentaire, accès impossible) ; ne pas accepter seul une prestation non prévue au devis.</li>
<li><strong>Avec les tiers :</strong> voisins, syndic, gardien, agents de la voie publique : courtoisie et respect des consignes.</li>
</ul>

<h3>Respecter les temps impartis</h3>
<p>Le devis a été calculé sur un temps de travail. Le chef d'équipe suit l'avancement : par exemple, si le chargement de 18 m³ est prévu en 4 heures et qu'à mi-temps seulement 6 m³ sont chargés, il identifie la cause (accès difficile, emballage non fait par le client) et prévient l'exploitation, qui informera le client et adaptera la suite. Gagner du temps ne doit jamais se faire au détriment de la sécurité.</p>
`,
      },
      {
        title: "6.5 – Remettre en conformité, rassembler et restituer véhicule et matériel",
        content: `
<h3>Rassembler les matériels, l'outillage et les matériaux</h3>
<p>À la fin du chantier, chaque équipier contribue à rassembler le matériel : couvertures, sangles, diable, plateaux rouleurs, caisse à outils, cartons non utilisés, adhésif. Un matériel oublié chez un client est un coût pour l'entreprise et un manque pour la prochaine équipe.</p>

<h3>Check-list de retour au dépôt</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Contrôle</th></tr>
<tr><td>Inventaire du matériel</td><td>Nombre de couvertures, sangles, barres, diables, plateaux, outillage conforme à la dotation du véhicule</td></tr>
<tr><td>État du matériel</td><td>Sangles abîmées retirées et signalées, couvertures sales ou mouillées mises au lavage ou au séchage, outillage rangé</td></tr>
<tr><td>Nettoyage de la caisse</td><td>Balayer, retirer les déchets, vérifier les capitons et les rails</td></tr>
<tr><td>Cabine</td><td>Propre, documents de bord en place, aucun objet oublié</td></tr>
<tr><td>Carburant / recharge</td><td>Plein fait selon la consigne de l'entreprise (ou véhicule électrique mis en charge)</td></tr>
<tr><td>État du véhicule</td><td>Tour du véhicule : choc, rayure, pneu, éclairage ; tout défaut est déclaré</td></tr>
<tr><td>Fiche de retour</td><td>Kilométrage, carburant, anomalies, matériel manquant, remise des clés et des documents signés</td></tr>
</table>

<h3>Restituer une caisse mobile ou un conteneur</h3>
<p>Pour certains déménagements, l'entreprise utilise une caisse mobile ou un conteneur (garde-meubles, transport longue distance). À la restitution, on vérifie qu'il est vide, propre, fermé, que les scellés éventuels sont notés et que l'état est constaté sur un document signé.</p>

<h3>Remettre en conformité</h3>
<p>Remettre en conformité, c'est rendre le véhicule, le matériel et les lieux dans l'état attendu : matériel prêt pour le chantier suivant, véhicule propre et approvisionné, anomalies signalées pour réparation (sangle remplacée, rétroviseur à réparer). C'est aussi signaler une non-conformité constatée sur le chantier (meuble abîmé, prestation non réalisée) pour que l'entreprise la traite.</p>
`,
      },
      {
        title: "6.6 – Fin de mission : documents et satisfaction client",
        content: `
<h3>La lettre de voiture</h3>
<p>Le déménagement est un contrat entre le client et l'entreprise. Plusieurs documents le formalisent : le devis accepté, la déclaration de valeur (valeur des biens déclarée par le client pour la garantie) et la <strong>lettre de voiture</strong>, qui accompagne le transport. Elle est signée au chargement puis à la livraison. À la livraison, le client y indique s'il accepte sans réserve ou s'il émet des réserves.</p>

<h3>Des réserves écrites et précises</h3>
<p>Si un dommage ou une perte est constaté, le client doit l'écrire sur la lettre de voiture. Une réserve vague (« sous réserve de déballage ») n'a guère de valeur ; une réserve précise permet de traiter le dossier.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Réserve imprécise</th><th>Réserve précise</th></tr>
<tr><td>« Meuble abîmé »</td><td>« Buffet en chêne du salon : rayure d'environ 10 cm sur le plateau, côté droit »</td></tr>
<tr><td>« Il manque des choses »</td><td>« Carton n° 34 “cuisine – casseroles” non livré »</td></tr>
</table>
<p>Le client dispose aussi d'un délai légal après la livraison pour confirmer ou compléter ses réserves par écrit (lettre recommandée) : ce délai et les modalités figurent dans les conditions générales de l'entreprise et sont à vérifier sur service-public.fr. Le déménageur ne refuse jamais qu'une réserve soit écrite et ne la rédige pas à la place du client ; il peut l'aider à être précis.</p>

<h3>La déclaration de fin de travail</h3>
<p>En fin de prestation, le chef d'équipe fait signer au client un document attestant la fin des travaux (souvent appelé déclaration de fin de travail ou bon de fin de chantier), avec la date, l'heure, les prestations réalisées, les éventuelles réserves, et parfois le solde à régler selon les conditions prévues au contrat. Le chef d'équipe vérifie que toutes les signatures sont présentes avant de partir.</p>

<h3>La satisfaction client</h3>
<ul>
<li>Faire un dernier tour avec le client : meubles placés, remontés, lieux propres.</li>
<li>Remettre les sachets de petites pièces et les notices éventuelles.</li>
<li>Rappeler les consignes particulières (délai avant rebranchement du réfrigérateur).</li>
<li>Remercier et proposer le questionnaire de satisfaction de l'entreprise.</li>
<li>Remonter au bureau toute remarque du client, positive ou négative : elle alimente l'amélioration de la qualité.</li>
</ul>
`,
      },
      {
        title: "6.7 – Le garde-meubles",
        content: `
<h3>Le principe</h3>
<p>Quand le client ne peut pas emménager tout de suite (logement en travaux, départ à l'étranger, succession), ses biens sont entreposés en garde-meubles. MÉRIDIA dispose de 600 m² à Saint-Priest, gérés par un magasinier, avec un chariot élévateur frontal de 2,5 t (catégorie 3 de la recommandation R489, utilisable seulement par un salarié titulaire d'une autorisation de conduite de l'employeur).</p>

<h3>Les étapes</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Bonnes pratiques</th></tr>
<tr><td>Inventaire</td><td>Liste détaillée et contradictoire, signée par le client : chaque meuble, chaque carton numéroté, état constaté (rayures existantes)</td></tr>
<tr><td>Conditionnement</td><td>Meubles emballés et protégés, rien posé directement au sol, cartons solides et fermés ; mobilier rangé dans des caisses ou conteneurs de stockage identifiés</td></tr>
<tr><td>Manutention au chariot</td><td>Caisses déplacées au chariot élévateur par un cariste autorisé ; charge dans la limite de la plaque de charge ; circulation piétons séparée</td></tr>
<tr><td>Traçabilité</td><td>Chaque caisse porte une étiquette (nom du client, numéro de dossier, nombre de colis) ; son emplacement est enregistré ; toute entrée et sortie est notée</td></tr>
<tr><td>Conservation</td><td>Local sec, ventilé, protégé contre les nuisibles ; interdiction de stocker des produits dangereux (gaz, carburants, produits inflammables) et des denrées périssables</td></tr>
<tr><td>Sortie</td><td>Contrôle avec l'inventaire d'origine, signature du client à la livraison</td></tr>
</table>
<p>Le self-stockage est une variante où le client accède lui-même à un box : l'entreprise loue l'espace mais ne réalise pas forcément l'inventaire.</p>
`,
      },
      {
        title: "6.8 – Maîtriser les risques professionnels et trier les déchets",
        content: `
<h3>Le document unique (DUERP)</h3>
<p>Le document unique d'évaluation des risques professionnels est obligatoire dans toute entreprise. Il recense les risques par unité de travail (déménageurs, magasinier, bureau, conduite), évalue leur gravité et leur fréquence, et liste les actions de prévention. Dans les entreprises d'au moins 11 salariés, comme MÉRIDIA, il est mis à jour au moins chaque année, et en cas de changement important (nouveau matériel, accident). L'apprenti peut demander à le consulter.</p>

<h3>Les principaux risques et leur prévention</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Risque</th><th>Situations</th><th>Prévention</th></tr>
<tr><td>Manutention, TMS</td><td>Portage, escaliers, postures</td><td>Aides mécaniques, effectif suffisant, PRAP, échauffement (chapitre 5)</td></tr>
<tr><td>Chutes de plain-pied</td><td>Sol mouillé, câbles, cartons dans les passages, trottoir</td><td>Passages dégagés, rangement au fur et à mesure, chaussures antidérapantes, éclairage</td></tr>
<tr><td>Chutes de hauteur</td><td>Escaliers, hayon, plancher du fourgon, fenêtre lors de l'usage du monte-meubles</td><td>Marchepied stable, descendre du fourgon face au véhicule, garde-corps, jamais de chaise comme escabeau</td></tr>
<tr><td>Coupures</td><td>Cutter, verre, tôles, agrafes</td><td>Cutter à lame rétractable, coupe vers l'extérieur, gants anticoupure</td></tr>
<tr><td>Écrasement</td><td>Meuble qui bascule, hayon, portes du fourgon, charge levée</td><td>Ne jamais se placer du côté de la chute, zone du hayon dégagée, périmètre sous le monte-meubles</td></tr>
<tr><td>Risque routier</td><td>Trajets, fatigue, téléphone, vitesse, surcharge</td><td>Respect du code de la route, pauses, téléphone tenu en main interdit, zéro alcool, arrimage et charge utile respectés</td></tr>
</table>
<p>Le risque routier est la première cause de mortalité au travail : la sécurité du déménageur continue au volant, en particulier après une journée de portage, quand la fatigue est forte.</p>

<h3>En cas d'accident</h3>
<ul>
<li>Protéger (sécuriser la zone), alerter (15, 18, 112), secourir dans la limite de ses compétences (SST).</li>
<li>Prévenir le chef d'équipe et l'employeur, qui déclare l'accident du travail.</li>
<li>Même une petite blessure est notée dans le registre prévu par l'entreprise.</li>
</ul>

<h3>Le tri des déchets d'emballage</h3>
<p>Les entreprises doivent trier leurs déchets à la source, notamment au minimum les flux papier-carton, métal, plastique, verre et bois. En déménagement, cela concerne surtout :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Déchet</th><th>Bonne pratique</th></tr>
<tr><td>Cartons</td><td>Réutiliser les cartons en bon état (location ou reprise de cartons réutilisables), aplatir les autres pour le recyclage</td></tr>
<tr><td>Film étirable, papier bulle</td><td>Collectés séparément pour le recyclage des plastiques ; limiter les quantités</td></tr>
<tr><td>Papier de calage</td><td>Réutiliser s'il est propre, sinon recyclage papier</td></tr>
<tr><td>Bois (palettes, caisses)</td><td>Réemploi au garde-meubles ou filière bois</td></tr>
<tr><td>Meubles abandonnés par le client</td><td>Ne jamais les déposer sur la voie publique ; proposer le don à une association ou la déchèterie selon la prestation prévue</td></tr>
</table>
<p>Ces pratiques font partie de la démarche RSE de MÉRIDIA et sont de plus en plus attendues par les clients.</p>
`,
      },
      {
        title: "6.9 – Quiz du chapitre",
        content: `
<p><strong>1. Comment calcule-t-on la charge utile d'un fourgon ?</strong><br>A. Volume × 100<br>B. PTAC – poids à vide<br>C. PTAC + poids à vide<br>D. Poids à vide – équipage</p>
<p><strong>2. Où placer un réfrigérateur dans le fourgon ?</strong><br>A. Couché près des portes arrière<br>B. Sur une pile de cartons<br>C. Debout contre la cloison avant, sanglé<br>D. Au milieu, sans sangle</p>
<p><strong>3. Selon la norme NF EN 12195-1, vers l'avant, le chargement doit être retenu avec une force égale à :</strong><br>A. 80 % de son poids<br>B. 20 % de son poids<br>C. 50 % de son poids<br>D. 150 % de son poids</p>
<p><strong>4. L'arrimage par frottement consiste à :</strong><br>A. Coller la charge à la cloison<br>B. Poser la charge sur des roulettes<br>C. Remplir les vides avec des couvertures<br>D. Plaquer la charge sur le plancher avec des sangles pour augmenter le frottement</p>
<p><strong>5. Une sangle à cliquet est effilochée et son étiquette est illisible. Que faites-vous ?</strong><br>A. Vous l'utilisez pour les cartons légers<br>B. Vous la retirez du service et la signalez<br>C. Vous doublez la sangle<br>D. Vous la tendez moins fort</p>
<p><strong>6. Quelle réserve est correctement rédigée ?</strong><br>A. « Sous réserve de déballage »<br>B. « Meubles abîmés »<br>C. « Commode de la chambre 2 : pied arrière gauche cassé »<br>D. « Pas content »</p>
<p><strong>7. Dans une entreprise de 18 salariés, le DUERP est mis à jour :</strong><br>A. Au moins chaque année et lors d'un changement important<br>B. Tous les dix ans<br>C. Jamais après sa création<br>D. Seulement après un contrôle</p>
<p><strong>8. Qui peut conduire le chariot élévateur du garde-meubles ?</strong><br>A. Tout salarié majeur<br>B. Le client qui récupère ses biens<br>C. Tout apprenti volontaire<br>D. Un salarié formé, apte et titulaire d'une autorisation de conduite de l'employeur</p>
<p><strong>9. Que faire des cartons vides en bon état en fin de chantier ?</strong><br>A. Les laisser sur le trottoir<br>B. Les réutiliser ou les reprendre pour un autre déménagement<br>C. Les brûler<br>D. Les jeter avec les ordures ménagères du client</p>
<p><strong>10. Pourquoi contrôler l'arrimage pendant le trajet ?</strong><br>A. Les sangles peuvent se détendre et la charge bouger<br>B. Pour faire une pause obligatoire<br>C. Parce que le client le demande<br>D. Ce n'est pas utile si le départ a été soigné</p>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Charge utile = PTAC – poids à vide ; elle comprend aussi l'équipage et le matériel.</td></tr>
<tr><td>2</td><td>C</td><td>Charge lourde contre la cloison avant (butée au freinage), debout pour le circuit frigorifique, sanglée.</td></tr>
<tr><td>3</td><td>A</td><td>La norme retient 0,8 fois le poids vers l'avant, 0,5 sur les côtés et vers l'arrière.</td></tr>
<tr><td>4</td><td>D</td><td>Les sangles plaquent la charge : l'effort vertical augmente le frottement qui empêche le glissement.</td></tr>
<tr><td>5</td><td>B</td><td>Une sangle endommagée ou sans étiquette lisible n'offre plus de garantie de résistance.</td></tr>
<tr><td>6</td><td>C</td><td>Une réserve utile désigne l'objet, sa localisation et la nature du dommage.</td></tr>
<tr><td>7</td><td>A</td><td>À partir de 11 salariés, mise à jour au moins annuelle et lors de tout changement important.</td></tr>
<tr><td>8</td><td>D</td><td>Formation, aptitude médicale, connaissance des lieux et autorisation écrite de l'employeur sont requises.</td></tr>
<tr><td>9</td><td>B</td><td>Le réemploi des cartons réduit les déchets et les coûts, dans la logique RSE.</td></tr>
<tr><td>10</td><td>A</td><td>Vibrations et freinages détendent les sangles ; un contrôle aux pauses évite le déplacement de la charge.</td></tr>
</table>
`,
      },
      {
        title: "6.10 – Cas pratique corrigé : chargement d'un fourgon 20 m³ et livraison de la famille DURAND à Annecy",
        content: `
<h3>Énoncé</h3>
<p>La famille DURAND (clients fictifs) déménage d'un appartement de Lyon 3e (2e étage avec ascenseur) vers une maison à Annecy (plain-pied, accès par une allée de 15 m). Le volume estimé par Karim BENSALAH est de 17 m³. Équipe : Julien FAVRE (chef d'équipe et conducteur), un déménageur confirmé et vous, apprenti(e). Véhicule : fourgon capitonné 20 m³, PTAC 3 500 kg, poids à vide 2 300 kg (valeurs d'exemple). Matériel embarqué estimé : 120 kg. Équipage : environ 240 kg.</p>
<p>Inventaire principal (masses estimées à la visite) : réfrigérateur combiné (75 kg), lave-linge (70 kg), armoire démontée (90 kg), lit double démonté et matelas (60 kg), canapé 3 places (55 kg), table et 6 chaises (60 kg), buffet (80 kg), 55 cartons dont 15 cartons de livres (environ 20 kg chacun) et 40 cartons divers (environ 8 kg chacun), divers (vélos, lampes, plantes) 40 kg.</p>
<p><strong>Questions</strong></p>
<ol>
<li>Calculez la charge utile disponible pour le mobilier, puis la masse totale estimée du mobilier. Le chargement est-il possible en un seul voyage ?</li>
<li>Proposez un plan de chargement en indiquant l'ordre et l'emplacement des principaux éléments.</li>
<li>Décrivez l'arrimage et calculez la force de retenue vers l'avant pour le réfrigérateur selon la norme NF EN 12195-1.</li>
<li>Organisez la livraison et l'emménagement à Annecy (rôles, ordre, points de vigilance).</li>
<li>À la livraison, Mme DURAND constate qu'un pied du buffet est fendu. Que faites-vous ?</li>
<li>Listez les actions de fin de mission jusqu'au retour au dépôt de Vénissieux.</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Charge utile et masse du mobilier</h4>
<ul>
<li>Charge utile du véhicule : 3 500 – 2 300 = 1 200 kg.</li>
<li>Charge utile disponible pour le mobilier : 1 200 – 240 (équipage) – 120 (matériel) = 840 kg.</li>
<li>Meubles et électroménager : 75 + 70 + 90 + 60 + 55 + 60 + 80 = 490 kg.</li>
<li>Cartons : 15 × 20 = 300 kg et 40 × 8 = 320 kg, soit 620 kg.</li>
<li>Divers : 40 kg.</li>
<li>Masse totale estimée : 490 + 620 + 40 = 1 150 kg.</li>
</ul>
<p><strong>Conclusion :</strong> 1 150 kg dépassent les 840 kg disponibles de 310 kg. Bien que le volume (17 m³) tienne dans le fourgon de 20 m³, le chargement en un seul voyage entraînerait une surcharge. Le chef d'équipe doit prévenir Laura MOREL avant le départ : solutions possibles, un second véhicule (fourgon de 12 m³ pour les cartons de livres et une partie des cartons) ou un second voyage. C'est une bonne illustration de la règle : <strong>le volume ne suffit pas, il faut vérifier la masse</strong>. Dans la suite, on considère qu'un fourgon de 12 m³ prend les 15 cartons de livres et 20 cartons divers (460 kg), ce qui laisse 690 kg dans le fourgon de 20 m³.</p>

<h4>2. Plan de chargement du fourgon 20 m³</h4>
<ol>
<li>Contre la cloison avant, debout et sanglés : réfrigérateur et lave-linge, de part et d'autre de l'axe pour équilibrer gauche et droite.</li>
<li>Le long des parois : éléments de l'armoire et buffet sur chant, protégés par des couvertures.</li>
<li>Au plancher, au centre : les 20 cartons divers restants en murs serrés, les plus lourds en bas.</li>
<li>Canapé sur chant le long d'une paroi, table démontée et chaises emboîtées au-dessus des charges lourdes.</li>
<li>Matelas et sommier en calage contre les meubles.</li>
<li>Près des portes : lit démonté, quincaillerie, vélos et lampes, plantes, objets de première nécessité, pour être déchargés en premier.</li>
</ol>

<h4>3. Arrimage</h4>
<ul>
<li>Électroménager : blocage contre la cloison et sangles à cliquet accrochées aux rails, avec protections.</li>
<li>Murs de cartons : barre de blocage et sangle à chaque section.</li>
<li>Meubles sur chant : sangles aux rails, couvertures entre meubles.</li>
<li>Réfrigérateur de 75 kg : force de retenue vers l'avant = 0,8 × 75 = 60 kg environ (soit environ 60 daN) ; sur les côtés et vers l'arrière : 0,5 × 75 = 37,5 kg environ. La cloison avant assure le blocage vers l'avant ; les sangles le retiennent latéralement et contre le basculement.</li>
<li>Contrôle des sangles à la pause sur l'autoroute vers Annecy et à l'arrivée.</li>
</ul>

<h4>4. Livraison et emménagement à Annecy</h4>
<ul>
<li>Stationnement au plus près de l'allée, cônes de balisage, gilet haute visibilité.</li>
<li>Tour de la maison avec M. et Mme DURAND : plan de placement pièce par pièce ; protection des sols.</li>
<li>Rôles : Julien FAVRE dans le fourgon (décharge et dirige), le déménageur confirmé et l'apprenti(e) portent ; l'allée de 15 m se fait au diable pour l'électroménager et les cartons, plateaux rouleurs pour le buffet sur le sol intérieur.</li>
<li>Ordre : lit et objets de première nécessité, puis électroménager, meubles lourds (placés une seule fois), puis cartons dans chaque pièce.</li>
<li>Remontage de l'armoire et du lit, réglages, vérification de la stabilité.</li>
<li>Réfrigérateur resté debout : il peut être rebranché selon la notice ; le rappeler au client.</li>
<li>Nettoyage, retrait des protections, dernier tour des pièces et du fourgon.</li>
</ul>

<h4>5. Pied du buffet fendu</h4>
<ul>
<li>Constater avec la cliente, calmement, sans contester ni minimiser.</li>
<li>Vérifier la fiche d'inventaire ou de visite : le défaut était-il noté au départ ?</li>
<li>Laisser Mme DURAND écrire une réserve précise sur la lettre de voiture : « Buffet du séjour : pied avant droit fendu sur environ 5 cm ».</li>
<li>Informer Laura MOREL ; le dossier sera traité selon la garantie prévue au contrat et la déclaration de valeur.</li>
<li>Rappeler au client qu'il pourra compléter ses réserves par écrit dans le délai prévu par les conditions générales.</li>
</ul>

<h4>6. Fin de mission</h4>
<ul>
<li>Faire signer la lettre de voiture et la déclaration de fin de travail, remettre la quincaillerie restante et les consignes, proposer le questionnaire de satisfaction.</li>
<li>Rassembler couvertures, sangles, diables et outillage ; inventaire du matériel.</li>
<li>Emporter les déchets d'emballage pour le tri au dépôt ; reprendre les cartons réutilisables.</li>
<li>Retour à Vénissieux en respectant les pauses : la fatigue après une journée de portage augmente le risque routier.</li>
<li>Au dépôt : nettoyage de la caisse, plein selon la consigne, tour du véhicule, fiche de retour (kilométrage, anomalies, sangle à remplacer), remise des documents signés à l'exploitation.</li>
</ul>
`,
      },
    ],
  },
];
