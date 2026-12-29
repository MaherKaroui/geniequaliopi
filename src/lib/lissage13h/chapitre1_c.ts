import type { CourseChapter } from "../courseContent";

/** Chapitre 1 Lissage brésilien – 13 h : sections 1.8 à 1.11 (fiche, risques, quiz et cas pratique corrigés). */
export const SECTIONS_1_C: CourseChapter["sections"] = [
  {
    title: "1.8 – Fiche diagnostic, consentement éclairé et protection des données de santé",
    content: `<h3>Pourquoi une fiche diagnostic</h3>
<p>Tout ce qui a été dit, vu et décidé pendant l'entretien et le diagnostic doit être <strong>écrit</strong>. La fiche diagnostic, qui deviendra ensuite la fiche cliente, remplit trois fonctions :</p>
<ul>
<li><strong>Sécurité</strong> : elle garde la mémoire des allergies, des antécédents chimiques, des réactions passées, des produits et des lots utilisés ; à la prochaine visite, la coiffeuse sait d'où elle part.</li>
<li><strong>Qualité</strong> : elle permet d'adapter le protocole, de comparer les résultats d'une prestation à l'autre et de personnaliser les conseils.</li>
<li><strong>Preuve</strong> : en cas d'incident ou de réclamation, elle montre que la professionnelle a informé la cliente, vérifié les contre-indications et respecté le mode d'emploi. L'assureur la demandera.</li>
</ul>
<h3>Le contenu de la fiche</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Contenu</th></tr>
<tr><td>Identification</td><td>Nom, prénom, coordonnées, date de la première visite ; pour une mineure, coordonnées du représentant légal</td></tr>
<tr><td>Demande</td><td>Résultat souhaité, avec les mots de la cliente ; attentes reformulées et validées</td></tr>
<tr><td>Questionnaire de santé</td><td>Allergies connues, réactions antérieures à un cosmétique, asthme ou pathologie respiratoire, grossesse ou allaitement, problème de cuir chevelu, traitement en cours (sans détail inutile) ; date et signature de la cliente</td></tr>
<tr><td>Historique capillaire</td><td>Techniques chimiques (quoi, quand, où, produit si connu), lissages précédents, chaleur habituelle, coiffures protectrices, routine d'entretien</td></tr>
<tr><td>Observation du cuir chevelu</td><td>Description factuelle : « RAS » ou constat précis, localisé</td></tr>
<tr><td>Diagnostic du cheveu</td><td>Forme, diamètre, densité, porosité (par zone), élasticité (par zone), état des pointes, longueur étirée</td></tr>
<tr><td>Tests</td><td>Test de mèche, test de tolérance éventuel : date, produit, lot, résultat</td></tr>
<tr><td>Décision</td><td>Prestation, prestation sous réserve, report, refus ; motif ; orientation éventuelle</td></tr>
<tr><td>Prestation réalisée</td><td>Date, produit, numéro de lot, quantité approximative, temps de pose, température du fer, durée, remarques, incidents (complétée au Module 4)</td></tr>
<tr><td>Conseils et suivi</td><td>Conseils remis, délai avant le premier shampoing selon le produit, date du rendez-vous de suivi</td></tr>
<tr><td>Consentements</td><td>Consentement à la prestation ; consentement explicite au traitement des données de santé ; autorisation éventuelle de photos</td></tr>
</table>
<p>On écrit de façon <strong>factuelle et lisible</strong>, sans abréviation obscure ni jugement : « Cheveu décoloré sur les longueurs, porosité élevée, casse au test d'élasticité sur les mèches décolorées » plutôt que « cheveux fichus ». Une fiche peut être relue par la cliente, qui a le droit d'y accéder.</p>
<h3>Le consentement éclairé à la prestation</h3>
<p>Avant de commencer, la cliente doit savoir à quoi elle consent. L'information porte sur :</p>
<ul>
<li>le <strong>déroulé</strong> : étapes, durée prévisible, odeurs et chaleur ressenties ;</li>
<li>le <strong>résultat réaliste</strong> compte tenu de son cheveu, et la <strong>durée</strong> variable de l'effet ;</li>
<li>les <strong>risques</strong> : irritation, réaction, casse possible sur cheveu sensibilisé, gêne liée aux vapeurs ;</li>
<li>les <strong>signes d'alerte</strong> à signaler immédiatement pendant la prestation : brûlure, picotement fort, gêne respiratoire, yeux qui piquent, malaise ;</li>
<li>les <strong>contraintes après la prestation</strong> : délai avant le premier shampoing selon le produit, produits à éviter, entretien ;</li>
<li>le <strong>prix</strong> et ce qu'il comprend.</li>
</ul>
<p>La cliente confirme qu'elle a reçu cette information, que ses réponses au questionnaire sont exactes et qu'elle accepte la prestation, en signant et en datant. Ce consentement ne décharge pas la professionnelle de sa responsabilité : il atteste que l'information a été donnée. Il ne peut jamais servir à « couvrir » une prestation réalisée malgré une contre-indication.</p>
<h3>Les données de santé et le RGPD</h3>
<p>Le <strong>règlement (UE) 2016/679</strong>, dit RGPD, encadre le traitement des données personnelles. Nom, téléphone, photos, historique de prestations sont des données personnelles. Mais les réponses au questionnaire de santé (allergies, asthme, grossesse, traitement, état du cuir chevelu) sont des <strong>données concernant la santé</strong>, que l'<strong>article 9</strong> du RGPD range parmi les <strong>catégories particulières</strong> de données : leur traitement est en principe interdit, sauf exceptions, dont le <strong>consentement explicite</strong> de la personne. Au salon, cela se traduit par des règles concrètes :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Principe</th><th>Application au salon</th></tr>
<tr><td>Finalité</td><td>Les données servent à assurer la sécurité de la prestation et le suivi de la cliente ; jamais à de la prospection commerciale</td></tr>
<tr><td>Consentement explicite</td><td>Une case ou une mention distincte, signée, pour la conservation des données de santé ; la cliente peut refuser la conservation, mais la coiffeuse doit alors au moins vérifier oralement les contre-indications le jour même</td></tr>
<tr><td>Minimisation</td><td>Ne noter que ce qui est utile à la sécurité de la prestation : « asthme, traitement habituel » suffit ; inutile de noter le nom des médicaments ou des détails médicaux</td></tr>
<tr><td>Sécurité</td><td>Fiches papier rangées dans un meuble fermant à clé ; fichier informatique protégé par un mot de passe ; pas de fiche oubliée sur le comptoir, pas de photo de fiche envoyée par messagerie</td></tr>
<tr><td>Durée de conservation</td><td>Fixée à l'avance et raisonnable (par exemple tant que la cliente fréquente le salon, puis une durée limitée après la dernière visite) ; suppression ou destruction au-delà</td></tr>
<tr><td>Droits de la cliente</td><td>Accès, rectification, effacement ; la cliente peut demander à voir sa fiche ou à la faire supprimer</td></tr>
<tr><td>Information</td><td>La cliente est informée de l'usage de ses données et de ses droits, par une mention sur la fiche ou un affichage</td></tr>
</table>
<p>La CNIL (Commission nationale de l'informatique et des libertés) met à disposition des professionnels des guides pratiques pour appliquer ces règles. Les <strong>photos</strong> avant/après sont aussi des données personnelles : on demande une autorisation écrite spécifique pour les prendre, et une autre, distincte, pour les publier (réseaux sociaux, vitrine). Une cliente peut accepter la photo pour sa fiche et refuser toute publication.</p>
<h3>Application au fil rouge : la fiche de Fatou</h3>
<p>Même si aucun lissage n'a été réalisé, Nadia remplit une fiche pour Fatou : identification, demande (« lissage avant la naissance du bébé »), questionnaire signé, observation (cuir chevelu sans particularité), diagnostic (cheveu frisé, diamètre moyen, densité forte, porosité moyenne aux longueurs et élevée aux pointes, coloration ton sur ton il y a deux mois), décision (« lissage reporté ; grossesse ; avis médical conseillé ; soin et brushing sans produit actif réalisés »), et la date d'un rappel. Fatou signe le consentement explicite pour la conservation de ses données. Nadia range la fiche dans le classeur fermé à clé.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La fiche diagnostic sert à la sécurité, à la qualité et à la preuve ; elle est factuelle, datée, signée.</li>
<li>Consentement éclairé : déroulé, résultat réaliste, risques, signes d'alerte, contraintes, prix ; il ne couvre jamais une prestation contre-indiquée.</li>
<li>RGPD, article 9 : les données de santé sont une catégorie particulière ; consentement explicite, minimisation, sécurité, durée de conservation, droits de la cliente ; autorisations distinctes pour prendre et pour publier des photos.</li>
</ul></div>`,
  },
  {
    title: "1.9 – Panorama des risques (chimique, thermique, respiratoire) et hygiène",
    content: `<h3>Trois familles de risques</h3>
<p>Le lissage brésilien combine un produit chimique, une chaleur élevée et une longue durée de prestation. Les risques se regroupent en trois familles, qui concernent <strong>à la fois la cliente et la coiffeuse</strong>. Ce panorama sert d'introduction : le Module 2 détaille les produits et l'organisation du poste.</p>
<h3>Le risque chimique</h3>
<p>Les produits de lissage contiennent des substances actives, des parfums, des conservateurs. Les dangers possibles sont :</p>
<ul>
<li>l'<strong>irritation</strong> ou la <strong>brûlure chimique</strong> de la peau (cuir chevelu, front, nuque, oreilles, mains de la coiffeuse) et des yeux ;</li>
<li>l'<strong>allergie</strong>, qui peut apparaître même chez une personne ayant déjà utilisé un produit sans problème ;</li>
<li>la <strong>casse</strong> du cheveu lorsque la fibre est déjà sensibilisée ;</li>
<li>des effets plus graves liés à certaines substances, décrits ci-dessous.</li>
</ul>
<p><strong>Le formaldéhyde et les substances qui en libèrent.</strong> Le formaldéhyde est une substance dont le danger est connu : il est classé cancérogène et il est irritant pour les yeux, la peau et les voies respiratoires. Certains produits de lissage n'en contiennent pas sous ce nom, mais contiennent des substances qui peuvent en <strong>libérer</strong>, notamment sous l'effet de la chaleur (par exemple le méthylène glycol). Lorsqu'on chauffe au fer un produit qui en contient ou qui en libère, la coiffeuse et la cliente sont exposées aux <strong>vapeurs</strong>. D'où les règles : n'utiliser que des produits conformes, lire la liste des ingrédients, l'étiquette et la fiche de données de sécurité, et refuser tout produit sans étiquetage français ou d'origine douteuse.</p>
<p><strong>L'acide glyoxylique.</strong> Il est présent dans de nombreux produits de lissage présentés comme alternatives. Des cas d'<strong>atteinte rénale aiguë</strong> survenus après des lissages capillaires ont été signalés en Europe, et l'ANSM ainsi que d'autres autorités ont alerté sur ce risque. La réglementation sur ces produits est susceptible d'évoluer : la coiffeuse doit <strong>rester en veille</strong> (informations de l'ANSM, des fournisseurs, de la profession) et vérifier régulièrement que les produits qu'elle utilise sont toujours autorisés et conformes. Ce point est repris au Module 2 pour le choix du produit.</p>
<p><strong>Les bons réflexes face au risque chimique.</strong></p>
<ul>
<li>Lire l'étiquette, la notice et la <strong>FDS</strong> avant la première utilisation, et les garder à portée de main.</li>
<li>Porter des <strong>gants en nitrile</strong> pour toute manipulation du produit, et les changer s'ils sont percés ou souillés.</li>
<li>Protéger la peau de la cliente (contour du visage, nuque, oreilles) et ses yeux ; protéger ses vêtements avec une cape adaptée.</li>
<li>Ne <strong>jamais</strong> appliquer le produit sur le cuir chevelu ; respecter la distance indiquée.</li>
<li>Respecter quantités, temps de pose et modalités de rinçage du fabricant ; ne jamais mélanger deux produits.</li>
<li>Stocker les produits fermés, à l'abri de la chaleur, hors de portée du public, dans leur emballage d'origine.</li>
</ul>
<h3>Le risque thermique</h3>
<p>Le fer à lisser est porté à une température élevée, en général entre <strong>180 et 230 °C</strong> selon la nature du cheveu et la notice du produit. Les risques :</p>
<ul>
<li><strong>Brûlure de la cliente</strong> : cuir chevelu près des racines, front, tempes, oreilles, nuque, cou ; un contact bref suffit.</li>
<li><strong>Brûlure de la coiffeuse</strong> : doigts qui tiennent la mèche, avant-bras, contact avec les plaques au moment de reposer le fer.</li>
<li><strong>Casse du cheveu</strong> : température trop élevée pour un cheveu fin, décoloré ou poreux, passages trop nombreux, fer immobilisé sur la mèche.</li>
<li><strong>Incendie ou dégradation</strong> : fer posé sur une surface non résistante, câble abîmé, fer oublié allumé.</li>
</ul>
<p><strong>Les bons réflexes face au risque thermique.</strong></p>
<ul>
<li>Utiliser un fer à <strong>température réglable et affichée</strong>, en bon état, câble intact ; le contrôler avant chaque prestation.</li>
<li>Choisir la température selon le diagnostic et la notice : on adapte à la baisse pour un cheveu fin, sensibilisé ou poreux, dans la plage indiquée.</li>
<li>Travailler par <strong>fines mèches</strong>, sans jamais immobiliser le fer ; garder une distance avec le cuir chevelu ; glisser un peigne entre le fer et la peau sur les zones sensibles.</li>
<li>Reposer le fer sur un <strong>support résistant à la chaleur</strong>, jamais sur la cape ou les genoux de la cliente.</li>
<li>Débrancher le fer pendant les pauses et à la fin ; organiser le câble pour qu'il ne gêne pas les déplacements.</li>
<li>Convenir d'un <strong>signal</strong> avec la cliente pour qu'elle signale immédiatement une sensation de chaleur excessive.</li>
</ul>
<h3>Le risque respiratoire</h3>
<p>Le passage du fer sur un cheveu imprégné de produit dégage des <strong>vapeurs</strong> et parfois des <strong>fumées</strong>. Elles peuvent irriter les yeux, le nez, la gorge, provoquer une toux, des maux de tête, une gêne respiratoire, et sont particulièrement à craindre chez une personne asthmatique. La coiffeuse, qui peut réaliser plusieurs lissages par semaine, est la personne la plus exposée sur la durée.</p>
<p><strong>Les bons réflexes face au risque respiratoire.</strong></p>
<ul>
<li><strong>Ventiler</strong> le local et, autant que possible, utiliser une <strong>aspiration à la source</strong> (système qui capte les vapeurs près de la tête de la cliente) ; ouvrir une fenêtre ne suffit pas toujours.</li>
<li>Installer le poste de lissage à l'écart des autres clientes et des zones d'attente.</li>
<li>Porter les protections respiratoires recommandées par la <strong>FDS</strong> du produit lorsqu'elle en prévoit.</li>
<li>Faire des pauses, surveiller l'apparition de signes (yeux qui piquent, toux, odeur très forte) et <strong>arrêter</strong> en cas de gêne de la cliente ou de la coiffeuse.</li>
<li>Pour un salon employeur, intégrer ce risque dans le <strong>document unique d'évaluation des risques</strong> et informer les salariés.</li>
</ul>
<h3>L'hygiène</h3>
<p>Une prestation longue, des outils qui passent de tête en tête, des serviettes, des capes : l'hygiène protège la cliente et la coiffeuse contre la transmission de germes et de parasites.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Domaine</th><th>Règles</th></tr>
<tr><td>Mains</td><td>Lavage ou friction hydroalcoolique avant et après chaque cliente, avant d'enfiler et après avoir retiré les gants ; ongles courts et propres ; pas de bijoux qui gênent</td></tr>
<tr><td>Linge</td><td>Serviette et cape propres pour chaque cliente ; linge sale séparé ; lavage à une température suffisante</td></tr>
<tr><td>Peignes, pinces, brosses</td><td>Retirer les cheveux, laver à l'eau et au détergent, rincer, puis désinfecter avec un produit adapté en respectant le temps de contact, sécher et ranger dans une boîte fermée propre</td></tr>
<tr><td>Fer et sèche-cheveux</td><td>Nettoyer les plaques du fer selon les indications du fabricant (fer débranché et refroidi), retirer les résidus de produit ; nettoyer les surfaces de contact</td></tr>
<tr><td>Poste de travail</td><td>Plan de travail, fauteuil, accoudoirs, bac à shampoing nettoyés et désinfectés entre deux clientes ; poubelle à couvercle</td></tr>
<tr><td>Produits</td><td>Flacons refermés, pas de produit remis dans son flacon d'origine, bol et pinceau propres, date d'ouverture notée si la notice prévoit une durée d'utilisation après ouverture</td></tr>
<tr><td>Situation particulière</td><td>En cas de parasites ou de lésion découverts en cours de diagnostic : arrêt, report, nettoyage et désinfection renforcés du matériel utilisé</td></tr>
</table>
<p>On suit une logique de <strong>« marche en avant »</strong> : ce qui est sale ne croise jamais ce qui est propre. Concrètement, un bac ou un plateau reçoit les outils utilisés, une zone sert au nettoyage et à la désinfection, une boîte fermée accueille les outils propres prêts à servir.</p>
<h3>Exemple du fil rouge : l'audit du poste de Nadia</h3>
<p>Avant sa première prestation, Nadia fait le tour de son salon. Le poste de lissage est situé près de la porte d'entrée, à côté du canapé d'attente : elle le déplace près de la fenêtre, à l'écart, et commande un système d'aspiration. Son fer n'affiche pas la température : elle en achète un à température réglable et affichée. Elle prévoit une boîte de gants nitrile, des capes imperméables, des serviettes en quantité suffisante, un support de fer résistant à la chaleur. Elle imprime les FDS de ses produits et les range dans un classeur au poste. Elle met en place une boîte « outils sales » et une boîte « outils propres » fermée.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Risque chimique : formaldéhyde et substances qui en libèrent (danger connu, vapeurs au chauffage) ; acide glyoxylique (cas d'atteinte rénale aiguë signalés, veille réglementaire) ; produits conformes seulement, gants nitrile, jamais sur le cuir chevelu.</li>
<li>Risque thermique : fer réglable et affiché, en général 180–230 °C selon la notice et le cheveu, fines mèches, distance avec la peau, support résistant.</li>
<li>Risque respiratoire : ventilation et aspiration à la source, poste à l'écart, protections selon la FDS, arrêt en cas de gêne ; document unique pour l'employeur.</li>
<li>Hygiène : mains, linge, outils nettoyés puis désinfectés, poste désinfecté, marche en avant.</li>
</ul></div>`,
  },
  {
    title: "1.10 – Quiz corrigé du chapitre",
    content: `<p>Dix questions, une seule bonne réponse par question. Répondez sans regarder le cours, puis comparez avec la correction.</p>
<h4>Question 1</h4>
<p>Quelles compétences le Module 1 travaille-t-il ?</p>
<p>A. C3 et C4<br>B. C1 et C2<br>C. C2 seulement<br>D. C4 seulement</p>
<h4>Question 2</h4>
<p>Une cliente aux cheveux crépus naturels montre la photo d'une chevelure parfaitement raide. Que lui dites-vous ?</p>
<p>A. Que le lissage brésilien donnera exactement ce résultat de façon permanente<br>B. Que le lissage brésilien discipline et réduit le volume, mais ne remplace pas un défrisage et ne rendra pas forcément ses cheveux raides à l'air libre<br>C. Qu'il faut d'abord faire un défrisage, puis un lissage le même jour<br>D. Que le lissage brésilien est interdit sur les cheveux crépus</p>
<h4>Question 3</h4>
<p>Quelle couche du cheveu, faite d'écailles superposées, conditionne surtout la porosité ?</p>
<p>A. La moelle<br>B. Le cortex<br>C. La cuticule<br>D. La papille</p>
<h4>Question 4</h4>
<p>Au bac, une mèche s'imbibe instantanément d'eau, puis sèche beaucoup plus vite que le reste de la chevelure. Sa porosité est :</p>
<p>A. faible<br>B. moyenne<br>C. élevée<br>D. impossible à évaluer</p>
<h4>Question 5</h4>
<p>Comment réalise-t-on le test d'élasticité ?</p>
<p>A. Sur cheveu sec, en tirant une mèche jusqu'au cuir chevelu<br>B. Sur cheveu mouillé, en étirant doucement un cheveu ou une très fine mèche, puis en relâchant pour observer s'il revient ou casse<br>C. En plongeant un cheveu dans un verre d'eau<br>D. En passant le fer à 230 °C sur une mèche</p>
<h4>Question 6</h4>
<p>Une cliente a fait un défrisage il y a deux mois. Quelle est la bonne conduite ?</p>
<p>A. Réaliser le lissage sans précaution, le défrisage n'a aucune incidence<br>B. Vérifier l'incompatibilité éventuelle selon le fabricant, évaluer l'état du cheveu et réaliser un test de mèche ; reporter ou refuser en cas de doute<br>C. Appliquer le produit sur le cuir chevelu pour traiter la repousse<br>D. Doubler le temps de pose pour compenser</p>
<h4>Question 7</h4>
<p>En écartant les cheveux, vous voyez des plaques rouges recouvertes de squames épaisses, et la cliente se gratte. Que faites-vous ?</p>
<p>A. Vous lui dites qu'elle a du psoriasis et réalisez le lissage<br>B. Vous réalisez le lissage en évitant les plaques<br>C. Aucune prestation : vous décrivez ce que vous voyez, l'orientez vers un médecin et notez la décision sur la fiche<br>D. Vous lui conseillez une crème et réalisez le lissage la semaine suivante sans autre vérification</p>
<h4>Question 8</h4>
<p>Selon le RGPD, les réponses de la cliente au questionnaire de santé sont :</p>
<p>A. des données ordinaires, sans règle particulière<br>B. des données de santé, catégorie particulière (article 9), nécessitant ici un consentement explicite, la minimisation et la sécurité<br>C. des données publiques<br>D. des données que l'on peut publier sur les réseaux sociaux du salon</p>
<h4>Question 9</h4>
<p>Pourquoi le passage du fer sur un produit contenant du formaldéhyde, ou une substance qui en libère, est-il dangereux ?</p>
<p>A. Parce que le formaldéhyde colore le cheveu<br>B. Parce que la chaleur dégage des vapeurs d'une substance classée cancérogène et irritante, auxquelles sont exposées la cliente et la coiffeuse<br>C. Parce que le formaldéhyde éteint le fer<br>D. Il n'y a aucun danger si la fenêtre est ouverte</p>
<h4>Question 10</h4>
<p>Une cliente asthmatique souhaite un lissage brésilien. Quelle est la bonne conduite ?</p>
<p>A. Réaliser le lissage normalement, l'asthme n'a pas de lien<br>B. Lui faire signer une décharge et réaliser le lissage<br>C. L'orienter vers son médecin avant toute prestation ; si la prestation a lieu, ventilation et aspiration renforcées et arrêt immédiat au moindre signe<br>D. Lui conseiller d'arrêter son traitement le jour du rendez-vous</p>
<h3>Correction</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Le Module 1 travaille C1 (accueil, diagnostic, contre-indications) et prépare C2 (produit conforme et poste sûr), approfondie au Module 2. C3 relève du Module 3, C4 du Module 4.</td></tr>
<tr><td>2</td><td>B</td><td>Sur cheveu crépu, le lissage brésilien apporte discipline, réduction du volume, démêlage et brushing facilités. Il ne remplace pas un défrisage et son effet est temporaire. Combiner défrisage et lissage le même jour serait dangereux.</td></tr>
<tr><td>3</td><td>C</td><td>La cuticule, faite d'écailles superposées, protège le cortex. Lorsqu'elle est soulevée ou abîmée, le cheveu absorbe et perd l'eau rapidement : c'est la porosité élevée. Le cortex conditionne surtout la résistance et l'élasticité.</td></tr>
<tr><td>4</td><td>C</td><td>Absorption immédiate et séchage rapide sont les signes d'une porosité élevée, fréquente après décoloration, défrisage ou chaleur répétée. Une porosité faible se traduit à l'inverse par une eau qui perle et un séchage lent.</td></tr>
<tr><td>5</td><td>B</td><td>On teste l'élasticité sur cheveu mouillé, sans tirer sur le cuir chevelu, et sur plusieurs zones. Le test du verre d'eau concerne la porosité et reste peu fiable ; le fer n'est jamais un outil de test.</td></tr>
<tr><td>6</td><td>B</td><td>Un défrisage sensibilise fortement la fibre et peut être incompatible avec certains produits. La notice du fabricant prime, le test de mèche est indispensable et le doute conduit au report. Le produit ne se pose jamais sur le cuir chevelu, et on ne modifie jamais le temps de pose prévu.</td></tr>
<tr><td>7</td><td>C</td><td>Un cuir chevelu irrité ou lésé est une contre-indication. La coiffeuse ne nomme pas de maladie et ne conseille pas de traitement : elle décrit, oriente et trace sa décision.</td></tr>
<tr><td>8</td><td>B</td><td>Allergies, asthme, grossesse, traitements, état du cuir chevelu sont des données concernant la santé, catégorie particulière visée à l'article 9 du règlement (UE) 2016/679. Elles ne se publient jamais et se conservent de façon sécurisée, pour une durée définie.</td></tr>
<tr><td>9</td><td>B</td><td>Le formaldéhyde est classé cancérogène et irritant ; la chaleur du fer favorise le dégagement de vapeurs, y compris à partir de substances qui en libèrent. Ouvrir une fenêtre ne suffit pas : on n'utilise que des produits conformes et l'on organise ventilation et aspiration.</td></tr>
<tr><td>10</td><td>C</td><td>Les vapeurs peuvent déclencher une gêne ou une crise chez une personne asthmatique. On oriente vers le médecin, on renforce la ventilation si la prestation a lieu et on arrête au moindre signe. Une décharge ne rend pas une prestation acceptable, et la coiffeuse ne donne jamais de conseil sur un traitement.</td></tr>
</table>
<p><strong>Barème indicatif</strong> : 9 ou 10 bonnes réponses, acquis ; 7 ou 8, à consolider (relire les sections concernées) ; 6 ou moins, reprendre le chapitre avant le Module 2.</p>`,
  },
  {
    title: "1.11 – Cas pratique corrigé",
    content: `<h3>Énoncé</h3>
<p><em>Personnages et lieu fictifs.</em> C'est samedi matin à la Maison Kalia, à Évry-Courcouronnes. Nadia a prévu deux rendez-vous de lissage brésilien et reçoit un appel.</p>
<ul>
<li><strong>9h00 – Awa</strong>, 34 ans, cheveux crépus naturels, très denses, jamais défrisés, longueur étirée jusqu'aux omoplates. Elle porte souvent des tresses serrées et utilise le peigne chauffant pour les occasions. Ses tempes sont légèrement clairsemées. Pas d'allergie connue, pas d'asthme, pas de grossesse. Elle souhaite « des cheveux lisses comme sur la photo » pour gagner du temps.</li>
<li><strong>13h00 – Sarah</strong>, 29 ans, cheveux bouclés, mèches décolorées réalisées il y a trois semaines. Lors du diagnostic, les mèches décolorées accrochent au toucher, s'imbibent instantanément d'eau, et un cheveu décoloré casse dès le début du test d'élasticité. La notice du produit prévu demande une vigilance particulière sur cheveu décoloré et un test de mèche.</li>
<li><strong>Appel – Maëlle</strong>, 41 ans, cheveux ondulés épais, asthmatique sous traitement, veut réserver un lissage « le plus tôt possible ».</li>
</ul>
<p>Par ailleurs, en préparant le salon, Nadia constate que le poste de lissage est installé près du canapé d'attente, que la fenêtre ne s'ouvre qu'en oscillo-battant et que son ancien fer n'affiche pas la température.</p>
<h3>Consignes</h3>
<ol>
<li>Indiquez les actions de Nadia sur le poste de travail avant le premier rendez-vous.</li>
<li>Pour Awa : comment conduire l'entretien, quels points de diagnostic vérifier, et que lui dire sur le résultat attendu ?</li>
<li>Pour Sarah : analysez le diagnostic et formulez la décision, avec son motif.</li>
<li>Pour Maëlle : que répondre au téléphone ?</li>
<li>Rédigez la note de fiche de Sarah correspondant à votre décision.</li>
<li>Quelles règles du RGPD Nadia doit-elle appliquer aux trois fiches ?</li>
</ol>
<h3>Corrigé détaillé</h3>
<h4>1. Le poste de travail</h4>
<ul>
<li><strong>Déplacer le poste</strong> de lissage à l'écart des clientes qui attendent, au plus près d'une source de renouvellement d'air.</li>
<li><strong>Ventilation</strong> : la fenêtre en oscillo-battant ne suffit pas ; mettre en place une aspiration à la source près de la tête de la cliente, et à défaut renforcer l'aération et limiter le nombre de lissages dans la journée tant que l'équipement n'est pas installé.</li>
<li><strong>Fer</strong> : ne pas utiliser l'ancien fer sans affichage ; utiliser un fer à température réglable et affichée, vérifié (câble, plaques propres), avec un support résistant à la chaleur.</li>
<li><strong>Produits</strong> : étiquette en français, notice et FDS au poste ; lots notés ; aucun produit douteux.</li>
<li><strong>EPI et hygiène</strong> : gants nitrile, capes imperméables, serviettes propres ; outils propres dans une boîte fermée, bac pour les outils utilisés ; poste désinfecté ; mains lavées.</li>
</ul>
<h4>2. Awa</h4>
<p><strong>Entretien</strong> : accueil, installation, questions ouvertes sur ce qui la gêne (« le temps passé à démêler et coiffer »), questions fermées sur l'historique (défrisage, décoloration, coloration, lissage précédent, henné), sur la chaleur (peigne chauffant : fréquence, température), sur les coiffures protectrices (tresses serrées, rajouts). Questionnaire de santé relu avec elle et signé. Reformulation : « Ce qui compte le plus, c'est de gagner du temps et de démêler plus facilement. »</p>
<p><strong>Diagnostic</strong> : observation du cuir chevelu raie par raie (y compris tempes et nuque) ; observation des tempes clairsemées, notées de façon descriptive, manipulées avec douceur, sans tension ni chaleur excessive, et avec la suggestion d'un avis médical si la raréfaction est importante ; diamètre (fin à moyen) ; densité (forte) ; porosité par zone (toucher, mouillage) ; élasticité sur cheveu mouillé, sur plusieurs zones, notamment les zones lissées au peigne chauffant ; longueur étirée pour estimer quantité de produit, durée et prix.</p>
<p><strong>Résultat attendu</strong> : sur cheveu crépu, le lissage brésilien réduit le volume, discipline, facilite démêlage et brushing, apporte de la brillance ; il ne remplace pas un défrisage et ne rendra pas ses cheveux raides à l'air libre comme sur la photo ; l'effet est temporaire et la repousse restera naturelle. Durée de prestation longue en raison de la densité. Si le diagnostic est favorable et qu'Awa accepte ce résultat réaliste : consentement éclairé signé, puis prestation.</p>
<h4>3. Sarah</h4>
<p><strong>Analyse</strong> : décoloration récente (trois semaines) ; porosité élevée sur les mèches (accroche au toucher, absorption immédiate) ; élasticité très insuffisante (casse dès le début du test) ; notice demandant vigilance et test de mèche sur cheveu décoloré.</p>
<p><strong>Décision</strong> : pas de lissage aujourd'hui sur les mèches décolorées. Le test d'élasticité montre déjà une casse : un test de mèche avec produit et fer risquerait surtout de confirmer la casse. Nadia propose de <strong>reporter</strong>, de couper les pointes les plus abîmées, de prescrire des soins réparateurs adaptés, et de refaire un diagnostic complet, avec test de mèche, dans quelques semaines. Elle explique à Sarah, simplement, que ses mèches ne supporteraient pas à la fois le produit et la chaleur. Un refus définitif peut aussi être justifié si le nouveau diagnostic ne montre pas d'amélioration.</p>
<h4>4. Maëlle au téléphone</h4>
<p>Nadia ne fixe pas immédiatement la prestation : elle explique que le passage du fer dégage des vapeurs qui peuvent gêner la respiration, et conseille à Maëlle de demander l'avis de son médecin avant de décider. Elle propose un rendez-vous de diagnostic (entretien, questionnaire, observation) et, si le médecin ne s'y oppose pas, une prestation programmée à un moment où le salon est calme, avec aspiration en place, pauses, signal d'alerte convenu, traitement habituel à portée de main et arrêt immédiat au moindre signe de gêne. Aucun conseil sur le traitement lui-même.</p>
<h4>5. Note de fiche de Sarah</h4>
<p>« [Date]. Demande : lissage brésilien. Historique : décoloration (mèches sur longueurs) il y a 3 semaines, coloration il y a 6 mois. Cuir chevelu : RAS. Diagnostic : cheveu bouclé, diamètre moyen, densité moyenne ; racines porosité faible à moyenne, élasticité correcte ; mèches décolorées porosité élevée (accroche, absorption immédiate), élasticité insuffisante (casse au test). Décision : lissage reporté, motif cheveu décoloré sensibilisé, casse au test d'élasticité ; notice du produit : vigilance et test de mèche sur cheveu décoloré. Réalisé : coupe des pointes abîmées, soin. Conseils remis : soins réparateurs, limiter la chaleur. Suite : nouveau diagnostic avec test de mèche dans quelques semaines. Signature de la cliente. »</p>
<h4>6. RGPD</h4>
<p>Les trois fiches contiennent des données de santé (article 9 du règlement (UE) 2016/679) : consentement explicite et distinct pour leur conservation ; uniquement les informations utiles (« asthme, traitement habituel » pour Maëlle, sans nom de médicament) ; fiches rangées sous clé ou fichier protégé par mot de passe ; durée de conservation définie ; information de chaque cliente sur ses droits (accès, rectification, effacement). Aucune photo des cheveux ou des tempes d'Awa sans autorisation écrite, et aucune publication sans une seconde autorisation distincte.</p>
<h3>Grille d'évaluation (sur 20 points)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Poste : déplacement à l'écart, ventilation ou aspiration, fer réglable et affiché, support résistant</td><td>3</td></tr>
<tr><td>Produits et hygiène : étiquette, notice, FDS, gants nitrile, outils propres et sales séparés</td><td>2</td></tr>
<tr><td>Awa : entretien structuré (questions ouvertes et fermées, historique, questionnaire, reformulation)</td><td>2</td></tr>
<tr><td>Awa : diagnostic complet (cuir chevelu, tempes, diamètre, densité, porosité, élasticité, longueur étirée)</td><td>3</td></tr>
<tr><td>Awa : information réaliste sur le résultat (discipline, volume, pas un défrisage, effet temporaire)</td><td>2</td></tr>
<tr><td>Sarah : analyse correcte (porosité élevée, élasticité insuffisante, décoloration récente, notice)</td><td>2</td></tr>
<tr><td>Sarah : décision de report argumentée, alternatives proposées</td><td>2</td></tr>
<tr><td>Maëlle : orientation médicale, conditions de sécurité, aucun conseil de traitement</td><td>2</td></tr>
<tr><td>Note de fiche factuelle, complète, sans terme médical ni jugement</td><td>1</td></tr>
<tr><td>Règles du RGPD appliquées (consentement explicite, minimisation, sécurité, durée, photos)</td><td>1</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<p><strong>Lecture du résultat</strong> : 16 points et plus, compétence C1 acquise pour ce cas ; de 12 à 15, à consolider avec la formatrice ; moins de 12, reprendre les sections 1.5 à 1.9. Une erreur grave (lissage décidé pour Sarah malgré la casse, prestation fixée pour Maëlle sans orientation médicale, produit posé sur le cuir chevelu) rend le cas non acquis quel que soit le total.</p>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>Je sais conduire un entretien de découverte et reformuler la demande</td><td></td><td></td><td></td></tr>
<tr><td>Je sais expliquer ce que le lissage brésilien peut et ne peut pas faire, notamment sur cheveux crépus</td><td></td><td></td><td></td></tr>
<tr><td>Je sais décrire la structure du cheveu et du cuir chevelu</td><td></td><td></td><td></td></tr>
<tr><td>Je sais évaluer la porosité, l'élasticité et la densité</td><td></td><td></td><td></td></tr>
<tr><td>Je sais interroger sur les antécédents chimiques et en tirer les conséquences</td><td></td><td></td><td></td></tr>
<tr><td>Je sais repérer les contre-indications et orienter sans diagnostiquer</td><td></td><td></td><td></td></tr>
<tr><td>Je sais annoncer un report ou un refus avec tact</td><td></td><td></td><td></td></tr>
<tr><td>Je sais rédiger une fiche diagnostic factuelle et recueillir le consentement</td><td></td><td></td><td></td></tr>
<tr><td>J'applique les règles du RGPD aux données de santé et aux photos</td><td></td><td></td><td></td></tr>
<tr><td>Je connais les risques chimique, thermique et respiratoire et les règles d'hygiène du poste</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
