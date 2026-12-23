import type { CourseChapter } from "../courseContent";

/** Chapitre 5 (Module 5 – C6), partie A : fiche cliente, traçabilité, RGPD, conseils d'entretien. */
export const SECTIONS_5_A: CourseChapter["sections"] = [
  {
    title: "5.1 – La fiche cliente complète : rubriques, exemple rempli, consentements",
    content: `<h3>Pourquoi la fiche cliente est le cœur de la compétence C6</h3>
<p>Le module 5 se déroule le troisième jour, de 13h30 à 17h00 (3 h 30). Il ferme la boucle ouverte au module 1 : l'entretien et le diagnostic (C1), le protocole personnalisé (C2), la préparation du poste (C3) et la réalisation (C4, C5) n'ont de valeur durable que s'ils sont <strong>consignés</strong>. La fiche cliente sert à la fois de mémoire technique (quelles courbures, quelles longueurs, quel temps de pose), d'outil de sécurité (allergies, contre-indications, réactions passées), de preuve (consentement éclairé, information donnée, lot du produit utilisé) et de base de la relation de suivi (date de la prochaine retouche, conseils remis). Une prestation sans fiche est une prestation que l'on ne peut ni reproduire, ni défendre, ni améliorer.</p>
<p>Rappel du fil rouge (personnages et lieu fictifs) : Inès, praticienne en esthétique, a ouvert « L'Atelier Prunelle », une cabine dédiée au regard à Issy-les-Moulineaux. Elle reçoit notamment Nora, Camille, Sophie, Léa et Mme Duval. Tout au long de ce chapitre, nous construisons avec elle ses outils de suivi.</p>

<h3>Les rubriques d'une fiche cliente « regard »</h3>
<p>Une fiche efficace tient sur un recto-verso (papier) ou sur un écran (logiciel) et suit l'ordre chronologique de la prestation. Elle distingue les informations <strong>stables</strong> (identité, antécédents) et les informations <strong>propres à chaque visite</strong> (protocole, lots, observations). On recommande de la compléter en présence de la cliente, puis de la relire avec elle avant signature.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Contenu attendu</th><th>Finalité</th></tr>
<tr><td>1. Identification</td><td>Nom, prénom, date de naissance (ou âge), téléphone, courriel, mode de contact préféré, date de création de la fiche</td><td>Joindre la cliente, vérifier la majorité, relancer selon ses préférences</td></tr>
<tr><td>2. Motif et attentes</td><td>Demande exprimée avec ses mots, effet recherché (naturel, ouvert, intense), occasions particulières, budget et rythme d'entretien envisageables</td><td>Ajuster le protocole et éviter les malentendus sur le résultat</td></tr>
<tr><td>3. Questionnaire de santé ciblé</td><td>Allergies connues (cyanoacrylates, latex, colorants, parfums), port de lentilles, sécheresse oculaire, chirurgie oculaire récente, traitements en cours (dont isotrétinoïne, chimiothérapie), affections récentes (conjonctivite, orgelet, blépharite), grossesse</td><td>Détecter les contre-indications (C1) ; données de santé à protéger (RGPD art. 9)</td></tr>
<tr><td>4. Diagnostic visuel</td><td>Forme de l'œil, écartement, paupière (tombante, gonflée), état et densité des cils, longueur et diamètre naturels, direction de pousse, état de la peau péri-oculaire</td><td>Choisir la technique et justifier le choix (C1, C2)</td></tr>
<tr><td>5. Protocole réalisé</td><td>Technique (cil à cil, rehaussement, teinture), mapping, courbures, longueurs, épaisseurs, taille du pad, produits, temps de pose, nombre approximatif d'extensions par œil</td><td>Reproduire ou ajuster lors de la retouche (C2, C4, C5)</td></tr>
<tr><td>6. Traçabilité produits</td><td>Marque, référence, numéro de lot, date d'ouverture et PAO de la colle, des lotions, de la teinture, des patchs</td><td>Retrouver le produit en cas de réaction (cosmétovigilance)</td></tr>
<tr><td>7. Tests préalables</td><td>Test de sensibilité réalisé (date, zone, produit, lot, lecture du résultat selon la notice)</td><td>Prouver la prudence et décider de réaliser ou non</td></tr>
<tr><td>8. Déroulement et observations</td><td>Confort, larmoiement, rougeur, remarques de la cliente, incidents, adaptations en cours de séance</td><td>Améliorer la prochaine séance, documenter un incident</td></tr>
<tr><td>9. Conseils remis</td><td>Conseils oraux et support écrit remis (version, format adapté), date de retouche proposée</td><td>Prouver l'information, faciliter l'entretien</td></tr>
<tr><td>10. Consentements et signatures</td><td>Consentement à la prestation, consentement au traitement des données de santé, accord distinct pour les photos, accord pour les relances</td><td>Base légale et preuve de l'information</td></tr>
</table>

<h3>Exemple rempli : la fiche de Nora</h3>
<p>Nora, 44 ans, porte des lunettes. Elle a les yeux légèrement tombants et des cils fins, clairsemés. Elle souhaite « ouvrir le regard sans que cela se voie ». Voici comment Inès a rempli la partie de visite (extrait).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Mention portée par Inès</th></tr>
<tr><td>Attentes</td><td>« Regard plus ouvert, effet naturel, pas d'aspect faux cils. Travaille sur écran toute la journée, porte des lunettes de vue. »</td></tr>
<tr><td>Santé</td><td>Aucune allergie connue. Pas de lentilles. Légère sécheresse en fin de journée (écran), pas de traitement. Pas de chirurgie oculaire. Pas d'affection récente. Questionnaire relu et signé.</td></tr>
<tr><td>Diagnostic</td><td>Œil en amande, paupière mobile légèrement tombante à l'angle externe. Cils naturels fins (diamètre estimé faible), clairsemés, longueur 6 à 8 mm, pousse plutôt droite. Quelques cils en phase de repousse.</td></tr>
<tr><td>Protocole</td><td>Pose cil à cil légère. Courbure C au centre, B aux angles internes ; épaisseur 0,07 mm adaptée aux cils fins ; longueurs 7 – 8 – 9 – 10 mm, maximum 10 mm au point le plus haut, placé au-dessus de l'iris (et non à l'angle externe, pour ne pas accentuer l'effet tombant). Environ 55 extensions par œil, uniquement sur des cils matures capables de les porter.</td></tr>
<tr><td>Produits</td><td>Colle cyanoacrylate « sensible », lot noté, ouverte le jour J – 6, PAO de l'étiquette respectée ; patchs hydrogel, lot noté ; ruban sans latex.</td></tr>
<tr><td>Ambiance</td><td>Hygrométrie 52 %, température 22 °C (hygromètre de la cabine).</td></tr>
<tr><td>Déroulement</td><td>Durée 1 h 50. Léger larmoiement en début de séance, disparu après ajustement des patchs. Aucune rougeur à la fin.</td></tr>
<tr><td>Conseils</td><td>Fiche « entretien extensions » version gros caractères remise + rappel spécifique lunettes (réglage des plaquettes, nettoyage des verres). Retouche proposée à J + 21.</td></tr>
<tr><td>Consentements</td><td>Prestation : oui. Données de santé : oui. Photos : oui, usage interne au dossier uniquement, refus pour les réseaux sociaux. Relances SMS : oui.</td></tr>
</table>
<p>Observez trois réflexes : les éléments chiffrés (épaisseur, longueurs, nombre d'extensions) permettent de reproduire la pose ; la justification du point le plus haut montre le raisonnement morphologique ; le refus de publication des photos est consigné noir sur blanc pour éviter une erreur ultérieure.</p>

<h3>Le consentement éclairé à la prestation</h3>
<p>Le consentement n'est pas une case cochée à la hâte. Il suppose que la cliente ait reçu, avant la prestation, une information compréhensible sur : la nature de l'acte (ce qui va être collé, appliqué ou modifié), la durée et la position (yeux fermés, allongée), les risques connus (irritation, rougeur, réaction allergique, chute prématurée si l'entretien n'est pas suivi), les contraintes d'entretien et le coût des retouches. Elle doit avoir pu poser ses questions et pouvoir refuser ou interrompre à tout moment. La signature vient <strong>après</strong> cette information, pas avant.</p>
<ul>
<li>Le consentement porte sur une prestation précise : une teinture ajoutée en cours de séance demande un accord complémentaire (et un test préalable conforme à la notice).</li>
<li>Il est renouvelé quand la situation change : nouveau traitement, grossesse, nouvelle technique, réaction lors de la séance précédente.</li>
<li>La cliente ne « renonce » pas à ses droits en signant : la fiche prouve l'information, elle ne décharge pas la professionnelle de ses fautes.</li>
</ul>

<h3>Photos avant/après : un accord distinct et précis</h3>
<p>Les photos sont utiles pour comparer, ajuster et justifier un résultat, mais une photo du visage est une donnée personnelle, et la publier touche au droit à l'image. L'accord doit donc être <strong>séparé</strong> du consentement à la prestation, <strong>écrit</strong>, et <strong>granulaire</strong> : la cliente peut accepter l'usage interne et refuser la publication.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Usage</th><th>Accord demandé</th><th>Bonnes pratiques</th></tr>
<tr><td>Dossier interne (suivi technique)</td><td>Case dédiée, signée</td><td>Cadrage sur les yeux, pas de visage entier si inutile ; stockage protégé, pas dans la galerie personnelle du téléphone</td></tr>
<tr><td>Portfolio, site, réseaux sociaux</td><td>Case distincte, support par support</td><td>Visage recadré ou flouté si la cliente le souhaite, aucune mention de son nom, durée de diffusion précisée</td></tr>
<tr><td>Formation, concours, certification</td><td>Accord spécifique au contexte</td><td>Préciser qui verra les images (jury, formateurs)</td></tr>
</table>
<p>L'accord est révocable : si Nora change d'avis, Inès retire les images et le note sur la fiche avec la date. Ne jamais photographier une cliente « pour l'instant » en se promettant de demander plus tard.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La fiche cliente compte dix rubriques, de l'identification aux signatures ; la partie « visite » est remplie à chaque rendez-vous.</li>
<li>Les données chiffrées (courbures, épaisseurs, longueurs, lots, hygrométrie) rendent la prestation reproductible et défendable.</li>
<li>Le consentement suit l'information ; il est renouvelé quand la situation ou la technique change.</li>
<li>Les photos demandent un accord distinct, écrit, usage par usage, et révocable.</li>
</ul></div>`,
  },
  {
    title: "5.2 – Traçabilité des produits et cosmétovigilance",
    content: `<h3>Ce que veut dire « tracer » un produit en cabine</h3>
<p>Tracer, c'est être capable de répondre, des semaines plus tard, à la question : « Quel produit exact, de quel lot, ouvert depuis combien de temps, a été appliqué sur cette cliente ce jour-là ? ». Sans cette réponse, une réaction ne peut pas être analysée, un lot défectueux ne peut pas être isolé, et la professionnelle ne peut pas démontrer qu'elle a utilisé un produit conforme et non périmé.</p>

<h3>Lire l'étiquette : ce qu'impose l'article 19 du règlement (CE) n° 1223/2009</h3>
<p>Le règlement (CE) n° 1223/2009 relatif aux produits cosmétiques fixe, à son article 19, les mentions qui doivent figurer sur le récipient et l'emballage. Pour la praticienne, ce sont autant de points de contrôle à la réception et avant chaque usage.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mention</th><th>Ce que la praticienne vérifie</th><th>Où elle la reporte</th></tr>
<tr><td>Nom ou raison sociale et adresse de la personne responsable</td><td>Le produit a un responsable identifiable dans l'Union européenne ; méfiance envers les produits sans adresse</td><td>Registre des produits (fiche produit)</td></tr>
<tr><td>Numéro de lot (ou référence permettant l'identification)</td><td>Présent et lisible sur le flacon lui-même</td><td>Registre d'ouverture et fiche cliente</td></tr>
<tr><td>Date de durabilité minimale ou PAO (période après ouverture, pictogramme du pot ouvert avec un nombre de mois)</td><td>Calcul de la date limite d'usage après ouverture</td><td>Étiquette d'ouverture collée sur le flacon + registre</td></tr>
<tr><td>Précautions particulières d'emploi</td><td>« Usage professionnel », test préalable, temps de pose maximal, contact avec les yeux</td><td>Protocole de la cabine</td></tr>
<tr><td>Liste des ingrédients</td><td>Repérer un allergène déclaré par la cliente (par exemple un colorant, un parfum)</td><td>Fiche produit ; comparaison avec le questionnaire santé</td></tr>
<tr><td>Fonction du produit</td><td>Le produit correspond bien à l'usage prévu (dissolvant, primer, lotion 1, lotion 2…)</td><td>Fiche produit</td></tr>
</table>
<p>Les annexes II à VI du même règlement listent les substances interdites, restreintes, et les colorants, conservateurs et filtres autorisés. Pour les cils, les colorants utilisables sont encadrés par ces annexes et réservés à l'usage professionnel, avec test préalable selon la notice. Les lotions de rehaussement (à base de thioglycolates ou de cystéamine) relèvent de concentrations restreintes et d'un usage professionnel : la praticienne s'en tient strictement à l'étiquetage et à la notice. La colle cyanoacrylate, elle, est souvent accompagnée d'une fiche de données de sécurité (FDS) et d'un étiquetage de danger au titre du règlement (CE) n° 1272/2008 (CLP) : pictogrammes et mentions de danger, par exemple une irritation oculaire (H319) selon la FDS du produit concerné.</p>

<h3>PAO et dates d'ouverture : la règle de l'étiquette</h3>
<p>Le PAO indique combien de temps le produit reste utilisable une fois ouvert. Il ne se mémorise pas, il se calcule et s'écrit. À l'ouverture, Inès colle une petite étiquette : date d'ouverture, date limite calculée, initiales. Pour la colle, la notice prévoit souvent une durée d'utilisation courte après ouverture (quelques semaines), parce que l'humidité ambiante commence à la polymériser dans le flacon : une colle qui file, épaissit ou sèche trop vite doit être remplacée même si la date n'est pas atteinte.</p>
<ul>
<li>Toujours le principe « premier entré, premier sorti » : on ouvre d'abord le flacon reçu en premier.</li>
<li>Un seul flacon de colle ouvert à la fois, refermé immédiatement, bec essuyé avec une compresse non pelucheuse.</li>
<li>Stockage selon la notice : à l'abri de la lumière et de la chaleur, flacon de colle souvent conservé debout dans une boîte hermétique avec un sachet déshydratant.</li>
<li>Produit périmé, mal étiqueté ou au contenu suspect (odeur, couleur, séparation) : retiré, isolé, noté au registre, jamais « terminé ».</li>
</ul>

<h3>Le registre des produits de L'Atelier Prunelle</h3>
<p>Le registre est un tableau unique, papier ou numérique, qui relie les produits aux clientes. Une ligne par flacon ouvert.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Produit</th><th>Lot</th><th>Reçu le</th><th>Ouvert le</th><th>PAO / limite</th><th>Retiré le</th><th>Motif</th></tr>
<tr><td>Colle cyanoacrylate « sensible »</td><td>noté tel qu'imprimé</td><td>J – 20</td><td>J – 6</td><td>selon notice / date calculée</td><td>—</td><td>en cours</td></tr>
<tr><td>Lotion rehaussement étape 1 (sachets unidoses)</td><td>noté</td><td>J – 30</td><td>à l'usage</td><td>usage unique</td><td>—</td><td>—</td></tr>
<tr><td>Teinture cils noir brun</td><td>noté</td><td>J – 45</td><td>J – 40</td><td>PAO 6 M</td><td>—</td><td>en cours</td></tr>
<tr><td>Patchs hydrogel</td><td>noté</td><td>J – 15</td><td>J – 10</td><td>date de durabilité</td><td>—</td><td>en cours</td></tr>
</table>
<p>Sur la fiche cliente, Inès reporte simplement la référence de la ligne du registre (ou le numéro de lot). En cas de réaction, elle retrouve en une minute toutes les clientes servies avec le même lot.</p>

<h3>Cosmétovigilance : de quoi parle-t-on ?</h3>
<p>La cosmétovigilance est la surveillance des effets indésirables liés à l'utilisation des produits cosmétiques. Un <strong>effet indésirable</strong> est une réaction nocive pour la santé humaine imputable à l'utilisation normale ou raisonnablement prévisible d'un produit. Il est dit <strong>grave</strong> lorsqu'il entraîne une incapacité fonctionnelle temporaire ou permanente, un handicap, une hospitalisation, des anomalies congénitales, un risque vital immédiat ou un décès.</p>
<p>L'article 23 du règlement (CE) n° 1223/2009 organise la communication des effets indésirables graves : la personne responsable et les distributeurs notifient sans délai les effets indésirables graves dont ils ont connaissance à l'autorité compétente de l'État membre où ils sont survenus. En France, l'autorité compétente est l'ANSM (Agence nationale de sécurité du médicament et des produits de santé). Les professionnels qui utilisent des cosmétiques et les consommateurs peuvent eux aussi signaler un effet indésirable, en ligne, sur le portail de signalement des événements sanitaires indésirables.</p>

<h3>Pourquoi la praticienne a intérêt à déclarer</h3>
<ul>
<li><strong>Protéger les autres clientes</strong> : une déclaration permet de repérer un lot ou une formule problématique.</li>
<li><strong>Informer la personne responsable</strong> (fabricant ou importateur indiqué sur l'étiquette), qui a ses propres obligations au titre de l'article 23.</li>
<li><strong>Documenter sa bonne foi</strong> : produit tracé, conforme, utilisé selon la notice, réaction prise en charge et signalée.</li>
</ul>
<p>Que déclarer ? La description de la réaction (localisation, délai d'apparition, évolution), le produit (nom, marque, lot), les conditions d'utilisation (temps de pose, test préalable), la prise en charge (consultation médicale, traitement). La déclaration ne contient que les données nécessaires sur la cliente, avec son accord pour la transmission de ses coordonnées si on les communique.</p>

<p><strong>Exemple</strong> : trois clientes servies la même semaine signalent des paupières qui piquent. Le registre montre un même lot de colle, ouvert au-delà de la durée de la notice (étiquette tombée). Inès isole le flacon, rappelle les clientes, oriente vers un médecin celle dont la gêne persiste, et écrit désormais la date d'ouverture au feutre sur le flacon.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>L'article 19 du règlement 1223/2009 fixe l'étiquetage : personne responsable, lot, PAO ou date de durabilité, précautions, ingrédients.</li>
<li>Chaque flacon ouvert porte une date d'ouverture et une date limite calculée ; il figure sur une ligne du registre.</li>
<li>La fiche cliente renvoie au lot utilisé : c'est ce lien qui rend la cosmétovigilance possible.</li>
<li>Article 23 : notification des effets indésirables graves à l'autorité compétente (ANSM en France) ; la professionnelle peut signaler sur le portail dédié et prévient la personne responsable.</li>
</ul></div>`,
  },
  {
    title: "5.3 – RGPD au quotidien dans une cabine du regard",
    content: `<h3>Une petite cabine est aussi responsable de traitement</h3>
<p>Le règlement (UE) 2016/679, dit RGPD, s'applique à toute entreprise qui traite des données personnelles, quelle que soit sa taille. Inès est <strong>responsable de traitement</strong> : elle décide pourquoi et comment elle collecte les données de ses clientes. Le questionnaire de santé contient des <strong>données concernant la santé</strong> (allergies, traitements, affections oculaires), qui font partie des catégories particulières de l'article 9 : leur traitement est en principe interdit, sauf exceptions, dont le consentement explicite de la personne. D'où l'importance d'une case de consentement spécifique, distincte de la prise de rendez-vous.</p>

<h3>Les principes, traduits en gestes concrets</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Principe (art. 5 du RGPD)</th><th>Traduction à L'Atelier Prunelle</th></tr>
<tr><td>Licéité, loyauté, transparence</td><td>Mention d'information sur la fiche et affichée en cabine : qui collecte, pourquoi, combien de temps, quels droits</td></tr>
<tr><td>Limitation des finalités</td><td>Les données de santé servent à la sécurité de la prestation, pas à la prospection commerciale</td></tr>
<tr><td>Minimisation</td><td>On demande « traitement en cours pouvant assécher l'œil ou contre-indiquer la prestation ? » et non le dossier médical complet ; pas de copie d'ordonnance</td></tr>
<tr><td>Exactitude</td><td>Questionnaire relu et mis à jour à chaque visite</td></tr>
<tr><td>Limitation de la conservation</td><td>Durées définies à l'avance et purge régulière (voir ci-dessous)</td></tr>
<tr><td>Intégrité et confidentialité</td><td>Classeur fermé à clé, logiciel protégé par mot de passe, écran verrouillé, pas de fiche oubliée sur le comptoir</td></tr>
<tr><td>Responsabilité</td><td>Un registre des traitements simple et des procédures écrites, pour pouvoir démontrer la conformité</td></tr>
</table>

<h3>Combien de temps conserver ?</h3>
<p>Le RGPD n'impose pas une durée unique : il impose une durée <strong>proportionnée à la finalité</strong>, fixée à l'avance et annoncée. La CNIL publie des référentiels et recommandations ; pour la gestion de clientèle et la prospection, elle retient notamment que les données d'un client peuvent être conservées pendant la relation commerciale, puis jusqu'à trois ans après le dernier contact à des fins de prospection. Inès retient donc une politique lisible :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Données</th><th>Durée retenue par la cabine</th><th>Justification</th></tr>
<tr><td>Fiche cliente (identité, protocoles, lots)</td><td>Pendant la relation, puis 3 ans après le dernier rendez-vous</td><td>Suivi, sécurité, preuve en cas de réclamation tardive</td></tr>
<tr><td>Questionnaire de santé</td><td>Même durée que la fiche, mis à jour à chaque visite ; supprimé à la clôture du dossier</td><td>Strictement lié à la sécurité des prestations</td></tr>
<tr><td>Photos à usage interne</td><td>Pendant la relation, sauf retrait de l'accord</td><td>Suivi du résultat</td></tr>
<tr><td>Photos publiées</td><td>Durée indiquée dans l'accord, retrait sur demande</td><td>Droit à l'image, accord révocable</td></tr>
<tr><td>Factures</td><td>Durée des obligations comptables (10 ans)</td><td>Obligation légale, sans données de santé</td></tr>
</table>
<p>Purger, c'est détruire réellement : déchiqueteuse pour le papier, suppression définitive (corbeille vidée, sauvegardes comprises dans leur cycle) pour le numérique.</p>

<h3>Sécurité : dix gestes simples</h3>
<ol>
<li>Classeur des fiches fermé à clé, clé non laissée sur la serrure.</li>
<li>Téléphone et ordinateur protégés par un code ; verrouillage automatique de l'écran.</li>
<li>Photos des clientes dans l'application professionnelle, pas dans la galerie personnelle synchronisée avec un cloud familial.</li>
<li>Mots de passe uniques et robustes, gestionnaire de mots de passe, double authentification quand elle est proposée.</li>
<li>Pas d'échange de fiches ou de photos par messagerie personnelle avec une collègue.</li>
<li>Agenda partagé : n'y faire figurer que le prénom et la prestation, jamais une mention de santé.</li>
<li>Sauvegardes régulières, testées.</li>
<li>Mises à jour du système et des applications installées sans tarder.</li>
<li>Fiche papier jamais laissée visible par la cliente suivante.</li>
<li>Procédure en cas de perte ou de vol (voir ci-dessous).</li>
</ol>

<h3>Les droits des clientes et comment y répondre</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Droit</th><th>Article du RGPD</th><th>Réponse pratique</th></tr>
<tr><td>Information</td><td>art. 13</td><td>Mention d'information remise à la collecte</td></tr>
<tr><td>Accès</td><td>art. 15</td><td>Copie de la fiche remise à la cliente qui la demande</td></tr>
<tr><td>Rectification</td><td>art. 16</td><td>Correction d'une allergie mal notée, d'un numéro de téléphone</td></tr>
<tr><td>Effacement</td><td>art. 17</td><td>Suppression, sauf données que la cabine doit conserver (factures) ; on explique ce qui est gardé et pourquoi</td></tr>
<tr><td>Portabilité</td><td>art. 20</td><td>Export des données fournies, dans un format courant</td></tr>
<tr><td>Opposition</td><td>art. 21</td><td>Arrêt immédiat des relances commerciales</td></tr>
<tr><td>Retrait du consentement</td><td>art. 7</td><td>Aussi simple que de le donner ; sans effet sur ce qui a été fait avant</td></tr>
</table>
<p>Le délai de réponse est d'un mois (art. 12), prolongeable dans certains cas en informant la personne. Avant de transmettre une copie, on vérifie l'identité de la demandeuse pour ne pas communiquer une fiche à un tiers.</p>

<h3>Sous-traitants logiciels : agenda en ligne, logiciel de caisse, fiches numériques</h3>
<p>Le prestataire qui héberge les fiches ou l'agenda traite des données pour le compte d'Inès : c'est un <strong>sous-traitant</strong> au sens de l'article 28. Avant de choisir, Inès vérifie que le contrat (conditions générales ou accord de traitement des données) précise : la finalité et la durée du traitement, la confidentialité, les mesures de sécurité, la localisation des données et l'encadrement des transferts hors Union européenne, l'aide apportée en cas de demande de droits ou de violation, la restitution ou la suppression des données en fin de contrat. Un outil gratuit qui exploite les données à ses propres fins publicitaires n'est pas adapté à des données de santé.</p>

<h3>Violation de données : que faire ?</h3>
<p>Une tablette contenant les fiches est volée dans la voiture d'Inès. C'est une violation de données. Elle doit : documenter l'incident (date, contenu, mesures prises) ; évaluer le risque pour les clientes (l'appareil était-il chiffré et verrouillé ?) ; si un risque existe, notifier la CNIL dans les 72 heures après en avoir pris connaissance (art. 33) ; si le risque est élevé, informer les clientes concernées (art. 34). Le chiffrement de l'appareil réduit fortement le risque : c'est un argument de plus pour l'activer dès le premier jour.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le questionnaire de santé contient des données de l'article 9 : consentement explicite, minimisation, accès restreint.</li>
<li>Les durées de conservation sont fixées à l'avance, annoncées et appliquées (purge réelle).</li>
<li>Les clientes disposent des droits d'accès, de rectification, d'effacement, de portabilité, d'opposition ; réponse sous un mois.</li>
<li>Le logiciel de fiches ou d'agenda est un sous-traitant (art. 28) : contrat et garanties à vérifier.</li>
<li>Violation de données : documenter, évaluer, notifier la CNIL sous 72 h en cas de risque.</li>
</ul></div>`,
  },
  {
    title: "5.4 – Conseils d'entretien personnalisés après une pose d'extensions",
    content: `<h3>Pourquoi l'entretien conditionne la tenue et la santé du cil</h3>
<p>Une pose impeccable peut être ruinée en quelques jours par de mauvaises habitudes : frottement, produits huileux, vapeur, sommeil sur le visage. À l'inverse, des conseils clairs et personnalisés prolongent la tenue jusqu'à la retouche et protègent le cil naturel, qui porte le poids de l'extension. Le conseil d'entretien n'est pas un discours standard récité en fin de séance : il part du mode de vie relevé sur la fiche (sport, lunettes, lentilles, maquillage, profession) et il est remis par écrit.</p>

<h3>Les premières 24 à 48 heures</h3>
<p>Après la pose, la colle cyanoacrylate a terminé sa prise en surface, mais la polymérisation complète demande encore du temps. La plupart des notices recommandent d'éviter l'eau et la vapeur pendant 24 à 48 heures ; c'est la notice de la colle utilisée qui fait foi, et c'est elle que l'on cite à la cliente.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Pendant les premières 24 à 48 h (selon la notice)</th><th>Pourquoi</th></tr>
<tr><td>Ne pas mouiller les cils (douche tiède en gardant le visage hors du jet, pas de lavage du visage à grande eau)</td><td>L'humidité excessive fragilise une colle encore en fin de polymérisation</td></tr>
<tr><td>Éviter hammam, sauna, bain très chaud, cuisine au-dessus d'une casserole fumante</td><td>Chaleur et vapeur ramollissent la colle</td></tr>
<tr><td>Éviter le sport intense avec forte transpiration</td><td>La sueur est salée et humide</td></tr>
<tr><td>Pas de mascara ni de recourbe-cils</td><td>Ils collent ou cassent les extensions</td></tr>
<tr><td>Ne pas frotter les yeux</td><td>Arrachement du cil naturel avec l'extension</td></tr>
</table>

<h3>L'entretien au quotidien</h3>
<ul>
<li><strong>Brossage</strong> : une fois par jour, et après chaque contact avec l'eau, avec une brossette (goupillon) propre et personnelle. On maintient les cils par le dessous et on brosse de la base vers les pointes, cils secs, délicatement. La brossette est rincée et remplacée régulièrement.</li>
<li><strong>Nettoyage</strong> : nettoyer les cils plusieurs fois par semaine (et chaque soir si maquillage) avec un nettoyant <strong>sans huile</strong> adapté aux extensions, appliqué au doigt propre ou avec une brosse douce, puis rincer à l'eau tiède et sécher en tapotant. Un cil propre évite l'accumulation de sébum, de poussières et de résidus de maquillage, propices aux irritations et à la blépharite.</li>
<li><strong>Démaquillage</strong> : pas de démaquillant huileux ni biphasé, pas de coton qui s'accroche ; on démaquille la paupière sans tirer sur les cils.</li>
<li><strong>Maquillage</strong> : eye-liner à base d'eau, pas de mascara waterproof ; si un mascara est indispensable, uniquement sur les pointes et adapté aux extensions.</li>
<li><strong>Séchage</strong> : à l'air ou au sèche-cheveux en air froid, à distance ; jamais d'air chaud.</li>
<li><strong>Sommeil</strong> : dormir sur le dos ou sur le côté plutôt que sur le visage ; une taie en satin réduit les frottements. Les extensions qui se tordent d'un seul côté trahissent souvent le côté où la cliente dort.</li>
<li><strong>Ne jamais retirer soi-même</strong> une extension qui gêne : couper, tirer ou arracher abîme le cil naturel. On revient en cabine pour une dépose ou une correction.</li>
</ul>

<h3>Personnaliser selon la cliente : deux exemples du fil rouge</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Cliente</th><th>Particularité</th><th>Conseils spécifiques ajoutés par Inès</th></tr>
<tr><td>Nora, 44 ans</td><td>Lunettes de vue, travail sur écran</td><td>Vérifier que les extensions ne touchent pas les verres (sinon on raccourcit à la retouche, c'est un critère du protocole) ; nettoyer les verres plus souvent (le contact laisse des traces) ; enlever ses lunettes par les branches sans les faire glisser contre les cils ; clignements volontaires et pauses écran contre la sécheresse, et avis médical si la sécheresse s'aggrave</td></tr>
<tr><td>Sophie, 36 ans</td><td>Nage trois fois par semaine</td><td>Attendre le délai de la notice avant la première séance de piscine ; porter des lunettes de natation étanches qui ne compriment pas les cils ; rincer les cils à l'eau claire juste après la séance (le chlore dessèche) puis sécher en tapotant et brosser ; éviter l'eau de mer et le chlore répétés sans rinçage ; retouche plutôt à 2 – 3 semaines qu'à 4</td></tr></table>

<h3>Ce que la cliente doit savoir de la chute naturelle</h3>
<p>Chaque jour, une personne perd naturellement quelques cils, qui sont en fin de cycle. L'extension tombe avec le cil qui la porte : ce n'est pas un défaut de pose. Il est utile de l'expliquer en montrant une extension tombée avec son cil naturel au bout (on voit le petit bulbe blanc). En revanche, une extension tombée <strong>sans</strong> cil naturel, ou un paquet de cils collés entre eux, signalent un problème technique à corriger lors de la retouche (isolation insuffisante, quantité de colle, surface d'adhérence).</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Les 24 à 48 h sans eau ni vapeur dépendent de la notice de la colle : on cite la notice, pas une règle générale.</li>
<li>Brossage quotidien, nettoyage sans huile, séchage doux, sommeil sur le dos ou le côté.</li>
<li>Les conseils sont personnalisés : lunettes pour Nora, piscine pour Sophie.</li>
<li>Une extension tombée avec son cil naturel est normale ; sans cil naturel, c'est un point technique à corriger.</li>
</ul></div>`,
  },
  {
    title: "5.5 – Conseils après rehaussement et teinture, et mauvaises pratiques à combattre",
    content: `<h3>Le rehaussement : protéger la courbure le temps qu'elle se stabilise</h3>
<p>Le rehaussement modifie temporairement la forme du cil grâce à une lotion qui rompt certaines liaisons de la kératine (étape 1), puis à une lotion qui les reforme dans la nouvelle position (étape 2). Juste après la séance, le cil reste fragile et sa nouvelle forme se stabilise. Les notices des fabricants préconisent généralement d'éviter l'eau, la vapeur et le maquillage des cils pendant les 24 heures qui suivent (parfois davantage) ; c'est encore la notice du produit utilisé qui fait foi.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Moment</th><th>Conseils</th></tr>
<tr><td>Premières 24 h (ou délai de la notice)</td><td>Pas d'eau sur les cils, pas de vapeur (hammam, sauna, douche très chaude), pas de mascara, pas de frottement, pas de démaquillage des yeux ; éviter de dormir sur le visage</td></tr>
<tr><td>Ensuite, au quotidien</td><td>Brosser les cils le matin vers le haut ; un soin nourrissant pour cils adapté peut être proposé, en vérifiant sa composition au regard des allergies notées ; démaquillant doux</td></tr>
<tr><td>Mascara</td><td>Possible après le délai de la notice ; inutile la plupart du temps ; éviter le recourbe-cils qui casse un cil déjà courbé</td></tr>
<tr><td>Rythme</td><td>L'effet suit le renouvellement des cils : il s'estompe à mesure que de nouveaux cils, non rehaussés, remplacent les anciens ; un nouveau rehaussement se programme en général après 6 à 8 semaines, en espaçant les séances pour ne pas fragiliser le cil</td></tr>
</table>

<h3>La teinture : ce qu'il faut dire sur la couleur et la peau</h3>
<ul>
<li>Le test préalable a été fait selon la notice avant la première teinture ; il est renouvelé si la cliente a changé de produit, après une longue interruption, ou si son état de santé a évolué. Pour Camille, qui porte des lentilles et a les yeux sensibles, le test est noté sur la fiche avec la date, la zone, le lot et le résultat.</li>
<li>Une légère trace sur la peau peut persister quelques heures ; on ne frotte pas avec un produit agressif.</li>
<li>La teinte s'éclaircit progressivement avec le renouvellement des cils et les nettoyages ; les démaquillants huileux accélèrent la perte de couleur.</li>
<li>Toute rougeur, démangeaison, gonflement ou sensation de brûlure après une teinture n'est pas « normal » : c'est un signe de réaction qui impose de suivre la conduite à tenir (5.6).</li>
</ul>

<h3>Conseils spécifiques : Camille et Mme Duval</h3>
<p><strong>Camille</strong> remet ses lentilles une fois la séance totalement terminée et les yeux rincés selon la notice ; si un picotement apparaît en remettant la lentille, elle la retire et rince ; s'il persiste, elle consulte. Inès lui conseille de garder une paire de lunettes pour la soirée de la prestation.</p>
<p><strong>Mme Duval</strong>, 68 ans, a des cils fragilisés par l'âge. Inès a choisi un rehaussement doux avec des temps de pose adaptés selon la notice (ou aucune prestation si le cil ne le supportait pas). Le conseil principal porte sur la douceur : pas de frottement, démaquillage avec un produit doux, brossage léger. Les modalités de communication écrite sont détaillées en 5.7.</p>

<h3>Les mauvaises pratiques à repérer et à corriger</h3>
<p>Une partie du travail de suivi consiste à identifier les habitudes qui abîment les cils, chez la cliente comme en cabine. Les nommer clairement permet de les corriger sans culpabiliser.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mauvaise pratique</th><th>Conséquence</th><th>Message à faire passer</th></tr>
<tr><td>Arracher ou couper soi-même une extension</td><td>Cil naturel arraché, trou dans la ligne de cils, cil cassé</td><td>« On revient en cabine, la dépose se fait avec un dissolvant adapté. »</td></tr>
<tr><td>Démaquillant huileux ou biphasé</td><td>Colle fragilisée, chute précoce</td><td>« Nettoyant sans huile, rinçage, séchage doux. »</td></tr>
<tr><td>Ne jamais nettoyer les cils « pour ne pas les abîmer »</td><td>Accumulation de sébum et de débris, irritation, risque de blépharite</td><td>« Un cil propre tient mieux et irrite moins. »</td></tr>
<tr><td>Recourbe-cils sur des extensions ou un rehaussement</td><td>Cassure</td><td>« La courbure est déjà là, on ne la force pas. »</td></tr>
<tr><td>Remplissage tardif (plus de 4 à 5 semaines)</td><td>Extensions sur cils en fin de cycle, poids mal réparti, résultat clairsemé</td><td>« Au-delà d'un certain délai, ce n'est plus une retouche mais une nouvelle pose. »</td></tr>
<tr><td>Recherche systématique du plus long, du plus épais</td><td>Surcharge, traction, chute du cil naturel</td><td>« La longueur et le poids doivent rester proportionnés au cil naturel. »</td></tr>
<tr><td>Rehaussements rapprochés</td><td>Cils secs, cassants, frisés</td><td>« On respecte l'espacement des séances. »</td></tr>
</table>
<p>Côté cabine, les mauvaises pratiques symétriques existent : poser sans fiche, réutiliser un flacon dont l'étiquette d'ouverture a disparu, accepter une demande de longueur excessive pour ne pas perdre une vente, ou repousser un test préalable « parce que la cliente est pressée ». La compétence C6 inclut la capacité à dire non, en l'expliquant.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Après rehaussement : pas d'eau, de vapeur ni de mascara pendant le délai indiqué par la notice (souvent 24 h).</li>
<li>L'effet du rehaussement et de la teinture s'estompe avec le renouvellement des cils ; les séances se programment en général toutes les 6 à 8 semaines.</li>
<li>Tout signe d'irritation après teinture ou rehaussement relève de la conduite à tenir, pas d'un simple conseil.</li>
<li>Nommer les mauvaises pratiques (arrachage, huile, recourbe-cils, surcharge, remplissage tardif) aide la cliente à les éviter.</li>
</ul></div>`,
  },
];
