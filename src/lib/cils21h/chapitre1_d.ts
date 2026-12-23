import type { CourseChapter } from "../courseContent";

/** Chapitre 1 RS7650 – 21 h : quiz et cas pratique corrigés (sections 1.13 et 1.14). */
export const SECTIONS_1_D: CourseChapter["sections"] = [
  {
    title: "1.13 – Quiz corrigé",
    content: `<p>Dix questions, une seule bonne réponse par question. Répondez sans regarder le cours, puis comparez avec la correction.</p>
<h4>Question 1</h4>
<p>Quelles compétences du référentiel RS7650 le Module 1 travaille-t-il principalement ?</p>
<p>A. C2 et C4<br>B. C1 et C3<br>C. C5 et C6<br>D. C4 et C5</p>
<h4>Question 2</h4>
<p>Quelle est la durée de la mise en situation de pose complète d'extensions lors de la certification ?</p>
<p>A. 1 h 30<br>B. 2 h<br>C. 2 h 30<br>D. 3 h 30</p>
<h4>Question 3</h4>
<p>Une cliente porte des lentilles de contact. Que faites-vous ?</p>
<p>A. Elle les garde, la colle ne les atteint pas les yeux fermés<br>B. Elle les retire avant la prestation<br>C. Elle les retire seulement pour un rehaussement<br>D. La prestation est définitivement contre-indiquée</p>
<h4>Question 4</h4>
<p>Pendant quelle phase du cycle pilaire le cil est-il au repos avant de tomber ?</p>
<p>A. Anagène<br>B. Catagène<br>C. Télogène<br>D. Polymérisation</p>
<h4>Question 5</h4>
<p>Une cliente présente une paupière rouge et gonflée depuis quelques jours. Quelle est la bonne conduite ?</p>
<p>A. Réaliser une dépose seulement, avec un dissolvant doux<br>B. Lui dire qu'elle a une blépharite et réaliser la pose<br>C. Aucune prestation, décrire le constat, orienter vers un médecin et tracer sur la fiche<br>D. Réaliser la pose avec une colle pour yeux sensibles</p>
<h4>Question 6</h4>
<p>Selon le RGPD, les réponses au questionnaire de santé sont :</p>
<p>A. des données ordinaires, sans règle particulière<br>B. des données de santé, catégorie particulière visée par l'article 9<br>C. des données publiques<br>D. des données que l'on peut conserver sans limite de durée</p>
<h4>Question 7</h4>
<p>Qu'est-ce qui déclenche la polymérisation d'une colle à base de cyanoacrylate ?</p>
<p>A. La lumière ultraviolette<br>B. La chaleur de la lampe<br>C. L'humidité<br>D. Le contact avec l'air sec uniquement</p>
<h4>Question 8</h4>
<p>Quelle mention n'est PAS une mention d'étiquetage prévue par l'article 19 du règlement (CE) n° 1223/2009 ?</p>
<p>A. Le numéro de lot<br>B. La liste des ingrédients<br>C. Le nom du revendeur en ligne<br>D. La période après ouverture ou la date de durabilité minimale</p>
<h4>Question 9</h4>
<p>Quelle norme correspond à la friction hydroalcoolique des mains ?</p>
<p>A. EN 1500<br>B. EN 14476<br>C. EN 13727<br>D. EN 13624</p>
<h4>Question 10</h4>
<p>Quel est l'ordre correct du traitement des pinces après une cliente ?</p>
<p>A. Désinfection, nettoyage, séchage, stockage<br>B. Pré-désinfection, nettoyage, rinçage, séchage, désinfection, stockage fermé<br>C. Lingette désinfectante, rangement dans la trousse<br>D. Stérilisation directe sans nettoyage, stockage</p>
<h3>Correction</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Le Module 1 porte sur l'analyse de la demande et les contre-indications (C1) et sur la préparation de l'environnement et l'hygiène (C3). C2 est travaillée au Module 2, C4 au Module 4, C5 au Module 3, C6 au Module 5.</td></tr>
<tr><td>2</td><td>C</td><td>La pose complète d'extensions sur modèle dure 2 h 30 ; le rehaussement complet dure 1 h 30. S'y ajoute une évaluation écrite sur les protocoles d'hygiène et les techniques.</td></tr>
<tr><td>3</td><td>B</td><td>Les lentilles sont retirées avant toute prestation : vapeurs de colle, lotions et colorants peuvent s'y fixer et irriter l'œil. Ce n'est pas une contre-indication définitive, mais une précaution.</td></tr>
<tr><td>4</td><td>C</td><td>La phase télogène est la phase de repos (environ 3 à 4 mois) à la fin de laquelle le cil tombe. L'anagène est la croissance, le catagène la transition. La polymérisation concerne la colle, pas le cil.</td></tr>
<tr><td>5</td><td>C</td><td>Une paupière rouge et gonflée ne reçoit aucune prestation, pas même une dépose. La praticienne ne pose pas de diagnostic : elle décrit ce qu'elle voit, oriente vers un médecin et trace sa décision.</td></tr>
<tr><td>6</td><td>B</td><td>Allergies, opérations, traitements, grossesse sont des données concernant la santé (article 9 du RGPD). Leur traitement suppose ici un consentement explicite, la minimisation, la sécurité et une durée de conservation définie.</td></tr>
<tr><td>7</td><td>C</td><td>Les cyanoacrylates polymérisent au contact de l'humidité de l'air et du cil. D'où l'importance de l'hygrométrie de la cabine, souvent recommandée entre 40 et 60 % selon la notice.</td></tr>
<tr><td>8</td><td>C</td><td>L'article 19 impose notamment la personne responsable, le contenu, la date de durabilité minimale ou le PAO, les précautions, le numéro de lot, la fonction et la liste des ingrédients. Le nom d'un revendeur en ligne n'en fait pas partie.</td></tr>
<tr><td>9</td><td>A</td><td>La norme EN 1500 concerne la friction hygiénique des mains. EN 14476 (virucide), EN 13727 (bactéricide) et EN 13624 (levuricide) caractérisent l'efficacité des désinfectants.</td></tr>
<tr><td>10</td><td>B</td><td>On nettoie toujours avant de désinfecter : les salissures protègent les micro-organismes. Une lingette ne suffit pas, et une stérilisation sans nettoyage préalable n'est pas fiable.</td></tr>
</table>
<p><strong>Barème indicatif</strong> : 9 ou 10 bonnes réponses, acquis ; 7 ou 8, à consolider (relire les sections concernées) ; 6 ou moins, reprendre le chapitre avant le Module 2.</p>`,
  },
  {
    title: "1.14 – Cas pratique corrigé",
    content: `<h3>Énoncé</h3>
<p><em>Personnages et lieu fictifs.</em> C'est mardi matin à L'Atelier Prunelle. Inès a trois rendez-vous :</p>
<ul>
<li><strong>9h30 – Camille</strong>, 27 ans, nouvelle cliente : rehaussement et teinture des cils. Elle porte des lentilles, a les yeux sensibles et n'a jamais fait de teinture. Elle est venue la semaine précédente pour un test préalable ; Inès a noté « test réalisé, lots notés, résultat à vérifier à l'arrivée ».</li>
<li><strong>11h00 – Léa</strong>, 31 ans, a appelé la veille pour « refaire » ses extensions. Au téléphone, elle a mentionné que ses paupières « gonflent un peu » depuis la pose faite ailleurs il y a un mois.</li>
<li><strong>14h00 – Mme Duval</strong>, 68 ans, malentendante, qui souhaite « faire quelque chose pour ses cils ».</li>
</ul>
<p>À son arrivée, Inès lit sur l'hygromètre 32 % d'humidité et 19 °C. Le flacon de colle a été ouvert il y a sept semaines ; la notice indique une utilisation dans les huit semaines suivant l'ouverture.</p>
<h3>Consignes</h3>
<ol>
<li>Listez les actions d'ouverture de la cabine en tenant compte des relevés de climat et du flacon de colle.</li>
<li>Pour Camille, indiquez ce qu'il faut vérifier avant de commencer et les précautions à appliquer.</li>
<li>Pour Léa, indiquez la décision, la manière de l'annoncer et ce qu'il faut écrire sur la fiche.</li>
<li>Pour Mme Duval, décrivez l'organisation de l'entretien et les adaptations de communication.</li>
<li>Indiquez ce qui relève du RGPD dans ces trois situations.</li>
<li>Décrivez le traitement des instruments et du poste entre Camille et Mme Duval.</li>
</ol>
<h3>Corrigé</h3>
<h4>1. Ouverture de la cabine</h4>
<p>Aérer, puis corriger le climat : 32 % d'humidité et 19 °C sont en dessous des valeurs souvent recommandées (40 à 60 %, 20 à 24 °C, selon la notice). Inès met en route l'humidificateur et un chauffage d'appoint placé à distance du poste, et contrôle de nouveau avant chaque cliente. Elle nettoie et désinfecte lit, chariot, lampe et plans de travail, prépare une solution désinfectante fraîche et datée, vérifie son stock. Le flacon de colle est encore dans sa durée d'utilisation (sept semaines sur huit) : il peut servir aujourd'hui, mais Inès note qu'il devra être éliminé la semaine suivante et prévoit un flacon neuf. Aucune pose d'extensions n'étant finalement réalisée ce jour (voir Léa), la question se reposera au prochain rendez-vous. Elle sort les fiches des trois clientes.</p>
<h4>2. Camille</h4>
<ul>
<li><strong>Vérifier le résultat du test</strong> : aucune rougeur, démangeaison ou gonflement signalés ou visibles depuis le test. Si une réaction est apparue, pas de teinture ni de rehaussement, et l'information est notée.</li>
<li><strong>Mettre à jour le questionnaire</strong> : « Y a-t-il eu un changement depuis votre dernière visite ? »</li>
<li><strong>Lentilles</strong> : retrait avant la prestation, étui et solution prévus ; remise seulement après, une fois l'œil reposé.</li>
<li><strong>Yeux sensibles</strong> : observation à la lampe loupe (pas de rougeur ni d'écoulement), ventilation sans souffle sur le visage, installation confortable, signal convenu en cas de picotement.</li>
<li><strong>Produits</strong> : utiliser les mêmes lots que ceux du test ; vérifier dates et PAO ; noter les lots sur la fiche.</li>
<li><strong>Consentement</strong> : information complète (déroulé, risques, signes d'alerte, entretien), signature datée.</li>
</ul>
<h4>3. Léa</h4>
<p><strong>Décision</strong> : aucune prestation, ni pose, ni dépose, ni rehaussement. Idéalement, Inès rappelle Léa avant le rendez-vous pour lui éviter un déplacement inutile et l'inviter à consulter d'abord un médecin ; si Léa vient tout de même, Inès observe sans toucher.</p>
<p><strong>Annonce</strong> : « Je vois que vos paupières sont gonflées et un peu rouges. Je ne peux pas savoir à quoi c'est dû et je ne veux pas risquer de les irriter davantage. Je vous conseille de consulter un médecin rapidement et de lui dire que vous avez eu une pose il y a un mois. Dès qu'il n'y aura plus de gonflement, et avec son accord, nous pourrons en reparler. » Pas de diagnostic, pas de jugement sur l'autre établissement.</p>
<p><strong>Fiche</strong> : date ; constat descriptif (« paupières gonflées et rouges, démangeaisons signalées depuis quelques jours, pose réalisée ailleurs il y a environ un mois ») ; décision (« aucune prestation ») ; conseil (« orientation vers un médecin ») ; suite (« nouveau rendez-vous possible après guérison, avec avis médical si allergie suspectée »).</p>
<h4>4. Mme Duval</h4>
<ul>
<li>Entretien face à face, dans un endroit calme et bien éclairé, visage dégagé, phrases courtes, articulation claire sans crier, vérification par reformulation ; support écrit en gros caractères.</li>
<li>Questionnaire de santé relu point par point ; observation des cils à la lampe loupe.</li>
<li>Avant de fermer les yeux : signaux tactiles convenus (début, fin) et signal d'alerte (lever la main), essayés une fois.</li>
<li>Appareils auditifs conservés, ventilateur éloigné de l'oreille.</li>
<li>Décision expliquée : cils fragilisés par l'âge, donc pas d'extensions ; rehaussement doux si les cils le permettent après observation (protocole détaillé au Module 3), sinon abstention argumentée et conseils de soin.</li>
</ul>
<h4>5. RGPD</h4>
<p>Les trois fiches contiennent des données de santé (article 9 du règlement (UE) 2016/679) : consentement explicite et distinct pour leur conservation, uniquement les informations utiles, fiches rangées sous clé ou protégées par mot de passe, durée de conservation définie. Pour Léa, même sans prestation, le constat est une donnée de santé : il est conservé uniquement pour assurer le suivi et la sécurité, avec son accord. Aucune photo des paupières de Léa n'est prise sans autorisation, et aucune n'est publiée.</p>
<h4>6. Entre Camille et Mme Duval</h4>
<p>Instruments utilisés pour Camille déposés dans le bac sale, puis pré-désinfection, nettoyage, rinçage, séchage, désinfection avec un produit répondant aux normes EN 13727, EN 13624 et EN 14476, stockage fermé et registre. Consommables jetés, gants retirés, friction hydroalcoolique (EN 1500). Lit, têtière, lampe et chariot désinfectés ; protection de têtière neuve ; aération ; nouveau contrôle du climat ; fiche de Camille complétée (produits, lots, conseils, date de suivi).</p>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>J'ai repéré que le climat de la cabine devait être corrigé et proposé des actions concrètes</td><td></td><td></td><td></td></tr>
<tr><td>J'ai vérifié la durée d'utilisation après ouverture du flacon de colle</td><td></td><td></td><td></td></tr>
<tr><td>J'ai vérifié le résultat du test préalable et prévu les mêmes lots pour Camille</td><td></td><td></td><td></td></tr>
<tr><td>J'ai prévu le retrait des lentilles</td><td></td><td></td><td></td></tr>
<tr><td>J'ai refusé toute prestation pour Léa, sans diagnostic, avec orientation médicale</td><td></td><td></td><td></td></tr>
<tr><td>J'ai rédigé une note de fiche descriptive et complète pour Léa</td><td></td><td></td><td></td></tr>
<tr><td>J'ai adapté l'entretien et la communication pour Mme Duval (écrit, signaux tactiles, signal d'alerte)</td><td></td><td></td><td></td></tr>
<tr><td>J'ai appliqué les règles du RGPD aux données de santé</td><td></td><td></td><td></td></tr>
<tr><td>J'ai décrit le traitement des instruments dans le bon ordre, avec les normes</td><td></td><td></td><td></td></tr>
<tr><td>J'ai prévu l'hygiène des mains et la désinfection du poste entre deux clientes</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
