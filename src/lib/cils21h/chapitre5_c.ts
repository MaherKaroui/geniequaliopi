import type { CourseChapter } from "../courseContent";

/** Chapitre 5 (Module 5 – C6), partie C : évaluation finale, synthèse, glossaire, quiz, cas pratique. */
export const SECTIONS_5_C: CourseChapter["sections"] = [
  {
    title: "5.11 – L'évaluation finale de la formation : déroulé et grille d'observation C1 à C6",
    content: `<h3>Une évaluation de l'organisme, distincte de la certification</h3>
<p>L'évaluation finale organisée par FORMA-SOUM en fin de module 5 mesure l'atteinte des objectifs de la formation de 21 h. Elle prépare aux épreuves de certification, mais elle ne s'y substitue pas : seul le jury constitué selon le référentiel du certificateur se prononce sur la certification RS7650. Les résultats de l'évaluation finale servent à la stagiaire (repérer ce qu'elle doit encore travailler) et à l'organisme (attester les acquis, améliorer la formation).</p>

<h3>Déroulé de l'après-midi du jour 3</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Horaire</th><th>Séquence</th><th>Modalité</th></tr>
<tr><td>13h30 – 14h30</td><td>Fiche cliente, traçabilité, RGPD, conseils d'entretien, conduite à tenir (sections 5.1 à 5.7)</td><td>Apports, analyse de fiches, réécriture d'un support en FALC</td></tr>
<tr><td>14h30 – 15h00</td><td>Retouches, relances, réclamations (5.8 et 5.9)</td><td>Jeux de rôle : appel d'une cliente qui réagit, réclamation de Sophie</td></tr>
<tr><td>15h00 – 15h15</td><td>Pause</td><td>—</td></tr>
<tr><td>15h15 – 16h15</td><td>Évaluation finale : quiz écrit (5.13) et cas pratique (5.14), puis observation d'une séquence de suivi en binôme (fiche complétée, conseils remis, retouche planifiée)</td><td>Individuelle, sur table puis en situation</td></tr>
<tr><td>16h15 – 16h45</td><td>Correction commentée, préparation aux épreuves de certification (5.10)</td><td>Collective</td></tr>
<tr><td>16h45 – 17h00</td><td>Bilan individuel, questionnaire de satisfaction à chaud</td><td>Individuelle</td></tr>
</table>

<h3>La grille d'observation par compétence</h3>
<p>La grille reprend les gestes observés pendant les mises en pratique des modules 1 à 4 et l'évaluation de cet après-midi. Chaque critère est noté : <strong>A</strong> acquis, <strong>EC</strong> en cours d'acquisition, <strong>NA</strong> non acquis, avec une observation factuelle.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Compétence</th><th>Critères observables</th><th>A / EC / NA</th></tr>
<tr><td>C1 – Analyser la demande et identifier les contre-indications</td><td>Conduit l'entretien avec des questions ouvertes ; utilise le questionnaire de santé complet ; repère une contre-indication et décide d'un report avec orientation médicale ; justifie le choix de la technique</td><td></td></tr>
<tr><td>C2 – Concevoir un protocole personnalisé</td><td>Analyse la morphologie (forme et écartement des yeux, paupière) ; propose un mapping cohérent ; choisit courbure, longueur, épaisseur proportionnées au cil naturel ; choisit la taille de pad adaptée</td><td></td></tr>
<tr><td>C3 – Préparer l'environnement selon les normes d'hygiène</td><td>Friction hydroalcoolique aux bons moments ; nettoie puis désinfecte surfaces et instruments ; utilise des consommables à usage unique ; contrôle l'ambiance (hygrométrie, température, ventilation) ; trie les déchets</td><td></td></tr>
<tr><td>C4 – Réaliser une pose d'extensions conforme</td><td>Isolation de chaque cil ; adhérence sur 1 à 2 mm à la bonne distance de la paupière ; résultat homogène et symétrique ; aucun cil collé ; yeux fermés pendant toute la pose</td><td></td></tr>
<tr><td>C5 – Effectuer un rehaussement sécurisé (et une teinture)</td><td>Pad adapté ; produits appliqués selon la notice, sans contact avec l'œil ; temps de pose respectés et adaptés aux cils ; courbure régulière ; test préalable vérifié pour la teinture</td><td></td></tr>
<tr><td>C6 – Assurer le suivi et la traçabilité</td><td>Fiche complète et lisible (protocole, lots, ambiance, observations) ; consentements distincts dont photos ; conseils personnalisés oraux et écrits, adaptés à la cliente ; retouche planifiée et expliquée ; réaction et réclamation traitées selon la méthode</td><td></td></tr>
</table>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>L'évaluation finale de l'organisme prépare à la certification mais ne la remplace pas.</li>
<li>La grille décline chaque compétence C1 à C6 en critères observables, notés A / EC / NA avec une observation factuelle.</li>
<li>C6 s'observe sur la fiche, les consentements, les conseils et la planification de la retouche.</li>
</ul></div>`,
  },
  {
    title: "5.12 – Synthèse de la formation et glossaire du regard",
    content: `<h3>Synthèse : le parcours d'une cliente, de la demande au suivi</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Question à se poser</th><th>Compétence</th></tr>
<tr><td>Accueil et entretien</td><td>Que souhaite-t-elle vraiment ? Y a-t-il une contre-indication ?</td><td>C1</td></tr>
<tr><td>Diagnostic et protocole</td><td>Quelle technique, quel mapping, quels paramètres pour cette morphologie et ces cils ?</td><td>C2</td></tr>
<tr><td>Préparation</td><td>Mon poste, mes mains, mes instruments et mon ambiance sont-ils conformes ?</td><td>C3</td></tr>
<tr><td>Réalisation</td><td>Chaque cil est-il isolé, chaque produit utilisé selon la notice ?</td><td>C4, C5</td></tr>
<tr><td>Suivi</td><td>Ai-je tout tracé, expliqué, remis par écrit, planifié ?</td><td>C6</td></tr>
</table>
<p>Retour sur le fil rouge : Nora a reçu une pose légère qui ouvre son regard sans toucher ses lunettes ; Camille a bénéficié d'un rehaussement et d'une teinture après test préalable ; Sophie a des conseils piscine et un rythme de retouche raccourci ; Léa a été orientée vers un médecin, sans aucune prestation ; Mme Duval a été accueillie avec une communication écrite et des signaux convenus, et la décision la concernant a reposé sur l'état de ses cils.</p>

<h3>Glossaire du regard</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Terme</th><th>Définition</th></tr>
<tr><td>Adhérence</td><td>Fixation de l'extension sur le cil naturel, sur une longueur d'environ 1 à 2 mm, sans toucher la paupière</td></tr>
<tr><td>Anagène</td><td>Phase de croissance du cil, environ 30 à 45 jours</td></tr>
<tr><td>ANSM</td><td>Agence nationale de sécurité du médicament et des produits de santé, autorité compétente en France pour la cosmétovigilance</td></tr>
<tr><td>Blépharite</td><td>Inflammation du bord des paupières ; contre-indication à la prestation</td></tr>
<tr><td>Catagène</td><td>Phase de transition du cycle pilaire, environ 2 à 3 semaines</td></tr>
<tr><td>Chalazion</td><td>Petite tuméfaction de la paupière liée à une glande obstruée ; contre-indication</td></tr>
<tr><td>Cil à cil</td><td>Technique classique : une extension posée sur un seul cil naturel</td></tr>
<tr><td>CLP</td><td>Règlement (CE) n° 1272/2008 sur la classification, l'étiquetage et l'emballage des substances et mélanges (pictogrammes, mentions de danger)</td></tr>
<tr><td>Conjonctivite</td><td>Inflammation de la conjonctive (œil rouge, sécrétions) ; contre-indication</td></tr>
<tr><td>Consentement éclairé</td><td>Accord donné après une information claire sur l'acte, ses risques et ses contraintes</td></tr>
<tr><td>Cosmétovigilance</td><td>Surveillance des effets indésirables liés aux produits cosmétiques</td></tr>
<tr><td>Courbure</td><td>Forme de l'extension (J, B, C, CC, D, L), de la plus droite à la plus recourbée ou coudée</td></tr>
<tr><td>Cyanoacrylate</td><td>Famille de colles (éthyl-, butyl-, octyl-cyanoacrylate) qui polymérisent au contact de l'humidité</td></tr>
<tr><td>Cycle pilaire</td><td>Succession des phases anagène, catagène et télogène du poil et du cil</td></tr>
<tr><td>Dépose</td><td>Retrait des extensions à l'aide d'un dissolvant adapté, en cabine</td></tr>
<tr><td>Effet indésirable grave</td><td>Effet entraînant notamment une incapacité, une hospitalisation ou un risque vital ; notifié selon l'article 23 du règlement 1223/2009</td></tr>
<tr><td>Épaisseur (diamètre)</td><td>Diamètre de l'extension, de 0,05 à 0,20 mm ; 0,10 à 0,15 mm en cil à cil classique, plus fin pour des cils fins</td></tr>
<tr><td>FALC</td><td>« Facile à lire et à comprendre » : méthode de rédaction accessible</td></tr>
<tr><td>FDS</td><td>Fiche de données de sécurité d'un produit : dangers, protection, premiers secours, stockage</td></tr>
<tr><td>Fiche cliente</td><td>Document qui trace l'entretien, la santé, le protocole, les produits, les consentements et le suivi</td></tr>
<tr><td>Hygrométrie</td><td>Taux d'humidité de l'air ; souvent recommandé entre 40 et 60 % pour la colle, selon la notice</td></tr>
<tr><td>Isolation</td><td>Séparation du cil naturel de ses voisins avant d'y poser l'extension</td></tr>
<tr><td>Isotrétinoïne</td><td>Traitement de l'acné pouvant assécher fortement l'œil ; à signaler lors de l'entretien</td></tr>
<tr><td>Kératite</td><td>Inflammation de la cornée ; contre-indication</td></tr>
<tr><td>Lot (numéro de)</td><td>Identifiant de fabrication imprimé sur le produit, indispensable à la traçabilité</td></tr>
<tr><td>Mapping</td><td>Plan de répartition des longueurs et courbures le long de la ligne de cils</td></tr>
<tr><td>Nébuliseur</td><td>Appareil diffusant une fine brume d'eau pour achever la polymérisation de la colle, selon la notice</td></tr>
<tr><td>Orgelet</td><td>Infection d'un follicule de cil (petit bouton au bord de la paupière) ; contre-indication</td></tr>
<tr><td>Pad</td><td>Coussinet en silicone sur lequel on enroule les cils lors d'un rehaussement ; sa taille détermine la courbure</td></tr>
<tr><td>PAO</td><td>Période après ouverture : durée d'utilisation d'un produit une fois ouvert, en mois</td></tr>
<tr><td>Patch hydrogel</td><td>Protection posée sur les cils inférieurs pendant la pose</td></tr>
<tr><td>PBT</td><td>Matière synthétique des extensions (appelées « soie » ou « vison » synthétiques)</td></tr>
<tr><td>Personne responsable</td><td>Opérateur établi dans l'Union, mentionné sur l'étiquette, garant de la conformité du cosmétique</td></tr>
<tr><td>Polymérisation</td><td>Durcissement de la colle cyanoacrylate déclenché par l'humidité</td></tr>
<tr><td>Rehaussement</td><td>Technique qui courbe durablement le cil naturel à l'aide de lotions et d'un pad</td></tr>
<tr><td>Retouche (remplissage)</td><td>Séance d'entretien qui complète les extensions sur les nouveaux cils, toutes les 2 à 4 semaines</td></tr>
<tr><td>RGPD</td><td>Règlement (UE) 2016/679 sur la protection des données personnelles</td></tr>
<tr><td>Sensibilisation</td><td>Développement d'une allergie après des expositions répétées à une substance</td></tr>
<tr><td>Sous-traitant (RGPD)</td><td>Prestataire qui traite des données pour le compte de la cabine (logiciel, agenda en ligne)</td></tr>
<tr><td>Télogène</td><td>Phase de repos du cil, environ 3 à 4 mois, avant sa chute</td></tr>
<tr><td>Test préalable</td><td>Test de sensibilité réalisé selon la notice avant une teinture ou un produit à risque</td></tr>
<tr><td>Thioglycolate / cystéamine</td><td>Actifs des lotions de rehaussement (étape 1), à concentration restreinte, usage professionnel</td></tr>
<tr><td>Traçabilité</td><td>Capacité à relier une prestation au produit et au lot utilisés</td></tr>
<tr><td>Trichotillomanie</td><td>Trouble consistant à s'arracher les poils ou les cils ; contre-indication</td></tr>
</table>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le parcours de la cliente suit l'ordre des compétences : C1, C2, C3, C4 / C5, puis C6.</li>
<li>Le vocabulaire précis (anagène, PAO, lot, isolation, pad) est attendu à l'écrit comme devant le jury.</li>
</ul></div>`,
  },
  {
    title: "5.13 – Quiz corrigé",
    content: `<h3>Questions</h3>
<p><strong>1.</strong> Quelle mention d'étiquetage permet de retrouver toutes les clientes servies avec un même flacon de colle ?<br>A. La liste des ingrédients<br>B. Le numéro de lot<br>C. La fonction du produit<br>D. Le pictogramme de danger</p>
<p><strong>2.</strong> Quel article du règlement (CE) n° 1223/2009 organise la communication des effets indésirables graves ?<br>A. Article 19<br>B. Article 23<br>C. Annexe II<br>D. Article 9</p>
<p><strong>3.</strong> Nora accepte les photos pour son dossier mais refuse leur publication. Inès :<br>A. Peut publier en floutant les yeux<br>B. Doit renoncer à toute photo<br>C. Consigne l'accord interne et le refus de publication sur la fiche<br>D. Redemandera l'accord après la retouche, en attendant elle publie</p>
<p><strong>4.</strong> Le questionnaire de santé de la fiche cliente contient :<br>A. Des données ordinaires sans protection particulière<br>B. Des données concernant la santé, catégorie particulière de l'article 9 du RGPD<br>C. Des données publiques<br>D. Des données comptables</p>
<p><strong>5.</strong> Une cliente demande la copie de sa fiche. Le délai de réponse de principe est de :<br>A. 72 heures<br>B. Une semaine<br>C. Un mois<br>D. Trois mois</p>
<p><strong>6.</strong> Le délai sans eau ni vapeur après une pose d'extensions :<br>A. Est toujours de 6 heures<br>B. Est fixé par la notice de la colle, souvent 24 à 48 heures<br>C. N'existe pas avec les colles modernes<br>D. Est d'une semaine</p>
<p><strong>7.</strong> Sophie nage trois fois par semaine. Le conseil le plus adapté est :<br>A. Arrêter la natation<br>B. Rincer les cils à l'eau claire après la séance, sécher en tapotant, brosser, et respecter le délai de la notice avant la première séance<br>C. Appliquer une huile protectrice avant de nager<br>D. Ne jamais brosser ses cils</p>
<p><strong>8.</strong> Léa présente des paupières gonflées après une pose faite ailleurs. Inès :<br>A. Fait une nouvelle pose avec une colle « sensible »<br>B. Applique une crème apaisante de sa composition<br>C. Ne réalise aucune prestation et oriente vers un médecin<br>D. Fait un rehaussement à la place</p>
<p><strong>9.</strong> Pour une cliente malentendante, pendant un rehaussement :<br>A. On parle plus fort<br>B. On convient avant la séance de signaux tactiles et on remet un support écrit<br>C. On évite toute communication<br>D. On demande à la cliente de garder les yeux ouverts pour lire sur les lèvres</p>
<p><strong>10.</strong> Les épreuves de certification RS7650 comprennent :<br>A. Une seule mise en situation de 4 heures<br>B. Une pose d'extensions de 2 h 30, un rehaussement de 1 h 30 et une évaluation écrite, devant un jury d'au moins trois personnes<br>C. Un oral de 20 minutes uniquement<br>D. Un QCM en ligne sans mise en situation</p>

<h3>Correction</h3>
<p><strong>1 – B.</strong> Le numéro de lot, exigé par l'article 19 du règlement 1223/2009, relie le flacon à sa fabrication ; reporté sur le registre et la fiche, il permet de retrouver les clientes concernées.</p>
<p><strong>2 – B.</strong> L'article 23 organise la notification des effets indésirables graves à l'autorité compétente (l'ANSM en France). L'article 19 concerne l'étiquetage ; l'annexe II liste les substances interdites ; l'article 9 relève du RGPD.</p>
<p><strong>3 – C.</strong> L'accord photo est granulaire : usage interne accepté, publication refusée. Le flouter ne remplace pas l'accord, et on ne publie jamais « en attendant ».</p>
<p><strong>4 – B.</strong> Allergies, traitements et affections oculaires sont des données de santé : consentement explicite, minimisation et accès restreint.</p>
<p><strong>5 – C.</strong> L'article 12 du RGPD prévoit une réponse dans un délai d'un mois, prolongeable dans certains cas. Le délai de 72 heures concerne la notification d'une violation de données à la CNIL.</p>
<p><strong>6 – B.</strong> La polymérisation complète demande du temps ; la notice de la colle utilisée fixe le délai, souvent 24 à 48 heures.</p>
<p><strong>7 – B.</strong> Le rinçage élimine le chlore, le séchage doux et le brossage préservent la tenue ; une huile fragiliserait la colle, et l'arrêt du sport n'est pas une exigence.</p>
<p><strong>8 – C.</strong> Un gonflement des paupières impose de ne rien poser ; la praticienne ne diagnostique pas et oriente vers un médecin (ou les urgences en cas de signe d'alerte).</p>
<p><strong>9 – B.</strong> Les yeux fermés empêchent la lecture labiale : les signaux tactiles se décident avant, et l'écrit prend le relais pour les conseils.</p>
<p><strong>10 – B.</strong> Ce sont les trois épreuves prévues par le référentiel RS7650, devant un jury d'au moins trois personnes.</p>`,
  },
  {
    title: "5.14 – Cas pratique corrigé : le suivi de Camille",
    content: `<h3>Énoncé (personnages et lieu fictifs)</h3>
<p>Camille, 27 ans, porte des lentilles et a les yeux sensibles ; ses cils sont droits et clairs. Il y a sept semaines, Inès lui a fait un rehaussement avec teinture à L'Atelier Prunelle, après un test préalable conforme à la notice. Camille revient aujourd'hui pour renouveler la prestation. Elle explique qu'elle a changé de démaquillant (un produit biphasé), qu'elle a eu « les yeux un peu rouges deux jours » après la précédente séance sans en parler, et qu'elle aimerait une courbure « plus spectaculaire ». Elle souhaite aussi que des photos de son regard soient publiées sur le compte de la cabine. Inès s'aperçoit enfin que la teinture utilisée la dernière fois provenait d'un lot désormais terminé : un nouveau flacon, d'un autre lot, est ouvert depuis deux semaines.</p>

<h3>Consignes</h3>
<ol>
<li>Indiquez les informations qu'Inès doit vérifier ou mettre à jour sur la fiche de Camille avant toute décision.</li>
<li>Analysez l'épisode des « yeux un peu rouges » : que doit faire Inès, et la prestation peut-elle avoir lieu aujourd'hui ?</li>
<li>Répondez à la demande de courbure « plus spectaculaire ».</li>
<li>Précisez la démarche pour les photos publiées.</li>
<li>Expliquez ce que le changement de lot de teinture implique en matière de traçabilité et de test préalable.</li>
<li>Rédigez trois consignes d'entretien personnalisées pour Camille, en style FALC.</li>
<li>Proposez la date de la prochaine séance et la manière de la rappeler.</li>
</ol>

<h3>Corrigé détaillé</h3>
<p><strong>1. Mise à jour de la fiche.</strong> Inès relit le questionnaire de santé avec Camille et le met à jour : lentilles toujours portées, sensibilité oculaire, nouveaux traitements éventuels, nouvelles allergies, affection récente (conjonctivite, orgelet). Elle note le nouveau démaquillant et l'épisode de rougeur, avec sa durée et sa date approximative. Elle relit le protocole précédent (taille du pad, temps de pose, produits et lots) et vérifie que le consentement aux données de santé est toujours valable. La date de la mise à jour et la signature de Camille sont portées sur la fiche.</p>
<p><strong>2. L'épisode de rougeur.</strong> Une rougeur de deux jours après une teinture ou un rehaussement n'est pas anodine : ce peut être une irritation, mais aussi le début d'une réaction. Inès ne pose pas de diagnostic. Elle examine la zone aujourd'hui : si une rougeur, un gonflement ou une démangeaison est présent, aucune prestation, orientation vers un médecin. Si la zone est saine, elle explique à Camille qu'en l'absence d'explication sûre, la prudence impose au minimum de reporter la teinture et de demander un avis médical avant de la reprendre ; un rehaussement seul n'est envisageable que si rien ne contre-indique la prestation, en adaptant le protocole (temps de pose de la notice adaptés à des cils sensibilisés, protection renforcée), et Camille doit être pleinement informée pour décider. Inès inscrit l'épisode sur la fiche et vérifie dans le registre si d'autres clientes servies avec le même lot ont signalé une gêne ; en cas d'effet indésirable grave, elle procéderait à une déclaration sur le portail de signalement et préviendrait la personne responsable du produit.</p>
<p><strong>3. Une courbure plus spectaculaire.</strong> Inès explique que la courbure dépend de la taille du pad et de la longueur des cils, et que des cils droits et clairs peuvent recevoir une courbure plus marquée uniquement si leur longueur le permet. Elle refuse de prolonger les temps de pose au-delà de la notice pour « forcer » le résultat, et rappelle que les séances rapprochées ou trop intenses rendent les cils secs et cassants. Elle peut proposer un pad un peu plus petit si les cils sont assez longs, en montrant le résultat attendu, et consigne le choix sur la fiche.</p>
<p><strong>4. Photos publiées.</strong> Il faut un accord écrit distinct du consentement à la prestation, précisant le support (compte de la cabine), la durée de diffusion et le cadrage (visage entier ou regard seul) ; Camille peut le retirer à tout moment, et les images sont alors retirées. Aucun nom ni information de santé n'accompagne la publication. Les photos sont stockées dans l'outil professionnel, pas dans la galerie personnelle.</p>
<p><strong>5. Changement de lot de teinture.</strong> Le nouveau flacon a sa propre ligne dans le registre (lot, date de réception, date d'ouverture, PAO, date limite) ; c'est ce lot qui sera noté sur la fiche si une teinture est réalisée. Le test préalable se fait selon la notice : elle peut exiger un test avant chaque application ; un changement de produit, l'épisode de rougeur et l'intervalle de sept semaines sont autant de raisons de le refaire, en notant la date, la zone, le lot et la lecture du résultat. Si le test est positif ou douteux, pas de teinture.</p>
<p><strong>6. Consignes d'entretien en FALC (exemples).</strong></p>
<ul>
<li>« Pendant 24 heures, ne mouillez pas vos cils. Pas de vapeur, pas de mascara. »</li>
<li>« Démaquillez vos yeux avec un produit doux, sans huile. Ne frottez pas. »</li>
<li>« Mettez vos lentilles avec les mains propres. Ne touchez pas vos cils. Vos yeux piquent ou rougissent ? Enlevez vos lentilles et appelez-nous. »</li>
</ul>
<p>Le biphasé étant huileux, Inès explique pourquoi elle conseille d'en changer, sans imposer de marque. Le support est envoyé aussi par SMS, comme Camille le préfère.</p>
<p><strong>7. Prochaine séance.</strong> Si la prestation a lieu, la suivante se programme en général 6 à 8 semaines plus tard, selon la repousse ; Inès propose une date et l'inscrit sur la fiche et sur le support. Un rappel est envoyé la veille, sur le canal choisi, et une seule relance si Camille n'a pas repris rendez-vous, puisqu'elle a accepté les relances. Si la prestation a été reportée pour avis médical, Inès propose simplement de reprendre contact une fois cet avis obtenu, sans relance commerciale.</p>

<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Compétence</th><th>Oui</th><th>Partiellement</th><th>Non</th></tr>
<tr><td>J'ai mis à jour le questionnaire de santé et noté le démaquillant et la rougeur</td><td>C1, C6</td><td></td><td></td><td></td></tr>
<tr><td>J'ai traité la rougeur comme un signal de sécurité, sans diagnostic, avec orientation si nécessaire</td><td>C1</td><td></td><td></td><td></td></tr>
<tr><td>J'ai expliqué la courbure par le pad et la longueur, sans dépasser la notice</td><td>C2, C5</td><td></td><td></td><td></td></tr>
<tr><td>J'ai demandé un accord photo distinct, précis et révocable</td><td>C6</td><td></td><td></td><td></td></tr>
<tr><td>J'ai inscrit le nouveau lot au registre et refait le test préalable selon la notice</td><td>C5, C6</td><td></td><td></td><td></td></tr>
<tr><td>Mes consignes sont courtes, simples, personnalisées (lentilles, démaquillant)</td><td>C6</td><td></td><td></td><td></td></tr>
<tr><td>J'ai planifié la séance suivante et prévu des relances consenties et mesurées</td><td>C6</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
