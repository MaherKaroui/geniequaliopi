import type { CourseChapter } from "../courseContent";

/** Support de cours « Communiquer en français dans les secteurs du social et du médico-social (niveau B1) (RS6674) » — chapitre 4 (module 4). */
export const FLE6674_CHAPITRE_4: CourseChapter = {
  title: "Chapitre 4 – Comprendre à l'oral dans le social et le médico-social",
  description:
    "Module 4 (4 h) consacré à la compétence C3 : comprendre les transmissions, les consignes, les appels téléphoniques, les réunions et la parole des usagers, en face à face ou à distance, puis utiliser ces informations dans son travail. Le chapitre prépare directement à l'épreuve E4 (compréhension orale, QCM de 50 questions en 1 h).",
  sections: [
    {
      title: "4.1 – Présentation du module, objectifs et lien avec l'épreuve E4",
      content: `<h3>Pourquoi un module entier sur la compréhension orale ?</h3>
<p>Dans le secteur social et médico-social, l'essentiel des informations circule <strong>à l'oral</strong>. Le matin, l'équipe de nuit fait la relève à l'équipe de jour. L'infirmière coordinatrice donne des consignes dans le couloir. Une fille appelle pour prendre des nouvelles de son père. Le médecin traitant laisse un message sur le répondeur. Un résident dit qu'il « n'a pas faim », mais son visage dit autre chose. Toutes ces situations demandent la même compétence : <strong>écouter, comprendre, retenir et utiliser</strong> ce qui a été dit.</p>
<p>Pour un professionnel dont le français n'est pas la langue maternelle, l'oral est souvent plus difficile que l'écrit : les mots passent vite, il y a du bruit, des accents, des mots familiers et des abréviations professionnelles. Ce module vous donne des <strong>méthodes</strong> et beaucoup d'<strong>entraînement</strong>.</p>

<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Le fil rouge de ce chapitre (situations fictives)</strong></p>
<p>Tous les personnages et lieux de ce chapitre sont <strong>inventés</strong> pour la formation. Toute ressemblance avec des personnes ou des structures réelles serait fortuite.</p>
<ul>
<li><strong>Résidence « Les Glycines »</strong> : un EHPAD fictif situé à Montreuil.</li>
<li><strong>« Domicile Services Est »</strong> : un service d'aide à domicile fictif.</li>
<li><strong>Amina</strong> : accompagnante éducative et sociale (AES) aux Glycines. Elle est arrivée en France il y a trois ans.</li>
<li><strong>Joseph</strong> : aide à domicile chez Domicile Services Est.</li>
<li><strong>Mme Madeleine Lefèvre</strong> : 87 ans, résidente des Glycines, chambre 12.</li>
<li><strong>M. Rachid Benali</strong> : 79 ans, diabétique, accompagné à domicile par Joseph ; sa fille, <strong>Mme Nadia Benali</strong>, s'occupe beaucoup de lui.</li>
<li><strong>Mme Royer</strong> : infirmière coordinatrice. <strong>M. Garnier</strong> : cadre de santé. <strong>Mme Colin</strong> : psychologue. <strong>Dr Morel</strong> : médecin traitant.</li>
</ul>
</div>

<h3>Objectifs du module</h3>
<p>À la fin de ce module de 4 heures, vous serez capable de :</p>
<ol>
<li><strong>Comprendre les informations essentielles</strong> d'une transmission orale (relève), d'une consigne, d'un appel téléphonique, d'un message vocal ou d'une réunion en visio.</li>
<li><strong>Repérer les informations précises</strong> : noms, numéros de chambre, heures, dates, quantités, numéros de téléphone, adresses.</li>
<li><strong>Comprendre les émotions</strong> exprimées par un usager ou sa famille (douleur, peur, colère, tristesse, inquiétude) et ce qui est dit de manière indirecte.</li>
<li><strong>S'adapter aux niveaux de langage</strong> (familier, courant, soutenu, technique), aux différentes vitesses d'élocution et aux différents accents.</li>
<li><strong>Vérifier sa compréhension</strong> : faire répéter, reformuler, poser une question de clarification.</li>
<li><strong>Utiliser les informations comprises</strong> : les noter, les transmettre à la bonne personne, alerter si nécessaire, dans les limites de son rôle.</li>
</ol>

<h3>La compétence C3 de la certification RS6674</h3>
<p>La fiche de certification RS6674 décrit la compétence C3 de la manière suivante (formulation résumée) :</p>
<blockquote>Comprendre les informations transmises en direct ou à distance (téléphone, visio ou bande audio) ; s'adapter aux différents niveaux de langage (techniques et émotionnels) ; s'adapter aux différentes vitesses d'élocution et typologies d'accents ; faire usage des informations comprises lors des échanges à finalité professionnelle.</blockquote>
<h3>Le niveau B1 en compréhension de l'oral (CECRL)</h3>
<p>Le <strong>Cadre européen commun de référence pour les langues</strong> (CECRL), publié par le Conseil de l'Europe, décrit les niveaux de A1 à C2. Vous entrez en formation avec un niveau A2 et vous visez le niveau <strong>B1</strong>. En compréhension orale, l'utilisateur de niveau B1 peut, en résumé :</p>
<ul>
<li>comprendre les <strong>points essentiels</strong> quand un langage clair et standard est utilisé et qu'il s'agit de sujets familiers (le travail, la vie quotidienne) ;</li>
<li>comprendre des <strong>informations factuelles simples</strong> sur des sujets courants liés au travail, en reconnaissant le message général et les détails importants ;</li>
<li>comprendre des <strong>consignes et des instructions</strong> simples et précises, techniques ou pratiques ;</li>
</ul>
<p>Concrètement, au niveau B1, on ne vous demande pas de comprendre <em>chaque mot</em>. On vous demande de comprendre <strong>l'essentiel et les détails utiles pour agir</strong>. C'est une très bonne nouvelle : vous pouvez réussir même si certains mots vous échappent, à condition d'avoir une bonne stratégie.</p>


<h3>Déroulé du module (4 heures)</h3>
<p>Accueil et réglages audio (20 min) ; stratégies d'écoute et prise de notes (30 min) ; relève et consignes (40 min) ; téléphone, visio et réunion en sous-salles (40 min) ; pause ; comprendre l'usager, niveaux de langue et accents (35 min) ; vocabulaire et grammaire sur la plateforme (25 min) ; quiz type E4 (25 min) ; cas pratique et bilan (15 min).</p>
<h3>Le lien avec l'épreuve E4</h3>
<p>Ce module prépare directement l'<strong>épreuve E4 : compréhension orale</strong>. Voici ce qu'il faut savoir :</p>
<ul>
<li>c'est un <strong>QCM</strong> en <strong>4 sections</strong> ;</li>
<li>il comporte <strong>50 questions</strong> ;</li>
<li>il dure <strong>1 heure</strong> ;</li>
<li>pour chaque question, il y a <strong>une seule réponse exacte</strong>.</li>
</ul>
<p>Les autres épreuves de la certification sont : E1 (QCM de 60 questions, 40 minutes), E2 (écrit d'une heure, partie A en 80 mots et partie B en 200 mots), E3 (QCM de 40 questions, 30 minutes, seuil de 80 %) et E5 (oral en face à face, 15 minutes). Ce module vous aide aussi pour l'E5 : pour bien parler, il faut d'abord bien comprendre la question posée.</p>


<h3>Bien écouter en classe virtuelle</h3>
<p>La formation se déroule 100 % à distance (Google Meet ou Zoom et plateforme e-learning). Avant chaque séance : <strong>casque ou écouteurs</strong> (son plus clair, pas d'écho) ; <strong>micro coupé</strong> quand vous écoutez ; <strong>lieu calme</strong> ; connexion stable (coupez la caméra si le son se dégrade) ; <strong>sous-titres</strong> de la plateforme activés pendant l'apprentissage, puis désactivés pour vous entraîner dans les conditions de l'examen ; papier et stylo pour la prise de notes. Si le son coupe, dites-le : « Excusez-moi, je ne vous entends pas bien, vous pouvez répéter ? » C'est déjà un entraînement pour le téléphone et la visio.</p>
<h3>Ressources pour s'entraîner</h3>
<p><strong>TV5Monde – Apprendre le français</strong> (apprendre.tv5monde.com : vidéos courtes par niveau, A2 puis B1) et <strong>RFI Savoirs</strong> (savoirs.rfi.fr, « Journal en français facile », avec transcription). Routine conseillée : 15 minutes par jour, une écoute sans texte, une écoute pour les chiffres et les noms, puis lecture de la transcription.</p>
<h3>Rappel : votre rôle</h3>
<p>Comprendre une information, c'est pouvoir l'utiliser <strong>dans les limites de sa fonction</strong> : écouter, noter, vérifier, transmettre à la bonne personne, alerter en cas de situation inquiétante. Vous ne prenez jamais de décision médicale et ne modifiez jamais un traitement : vous transmettez fidèlement pour que chaque professionnel agisse dans son rôle.</p>`,
    },
    {
      title: "4.2 – Stratégies d'écoute : avant, pendant, après",
      content: `<h3>Écouter, c'est une activité active</h3>
<p>Beaucoup d'apprenants pensent : « Je ne comprends pas parce que je ne connais pas assez de mots. » Le vocabulaire est important, mais ce n'est pas tout. Les personnes qui comprennent bien une langue étrangère utilisent des <strong>stratégies</strong> : elles se préparent, elles cherchent des informations précises, elles devinent le sens grâce au contexte, elles vérifient. Ces stratégies s'apprennent. On les organise en trois moments : <strong>avant</strong>, <strong>pendant</strong> et <strong>après</strong> l'écoute.</p>

<h3>1. Avant l'écoute : anticiper</h3>
<p>Avant même que la personne commence à parler, vous savez déjà beaucoup de choses. Utilisez-les !</p>
<ul>
<li><strong>La situation</strong> : est-ce une relève, un appel, une réunion, une plainte ? Chaque situation a un « scénario » habituel. Une relève parle des résidents un par un. Un appel de famille commence par une présentation et une demande.</li>
<li><strong>Les personnes</strong> : qui parle ? À qui ? L'infirmière coordinatrice donne des consignes ; une fille de résident pose des questions et exprime des inquiétudes.</li>
<li><strong>Le vocabulaire probable</strong> : si on parle de M. Benali, qui est diabétique, on entendra sans doute « glycémie », « sucre », « repas », « insuline », « infirmière ».</li>
<li><strong>Les questions</strong> : dans un QCM, lisez les questions avant l'écoute. Elles vous disent ce qu'il faut chercher.</li>
</ul>

<h3>2. Pendant l'écoute : repérer</h3>
<p>Pendant l'écoute, ne cherchez pas à tout comprendre. Cherchez les <strong>informations-clés</strong>. Les « 5 questions » (qui ? quoi ? quand ? où ? comment/combien ?) sont un bon guide.</p>
<h4>a) Les mots-clés</h4>
<p>Les mots-clés sont souvent <strong>accentués</strong> : la personne les prononce plus fort, plus lentement, ou les répète. Elle peut aussi les annoncer avec des expressions comme :</p>
<ul>
<li>« Attention, <strong>important</strong> : … »</li>
<li>« <strong>Ce qu'il faut retenir</strong>, c'est que… »</li>
<li>« Je <strong>répète</strong> : … »</li>
<li>« Surtout, <strong>n'oubliez pas</strong> de… »</li>
<li>« <strong>Par contre</strong>… / <strong>Mais</strong>… » (ce qui vient après est souvent un changement ou un problème).</li>
</ul>
<h4>b) Les chiffres</h4>
<p>Les chiffres sont très fréquents dans le soin : heures, numéros de chambre, résultats (glycémie, température), quantités, dates, numéros de téléphone. Ils sont difficiles à l'oral parce que les nombres français sont parfois longs (« quatre-vingt-dix-sept ») et que certains se ressemblent (« deux » / « douze », « six » / « dix », « treize » / « trente »). Notez-les <strong>immédiatement en chiffres</strong>, pas en lettres.</p>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Piège fréquent : la correction.</strong> À l'oral, les gens se corrigent : « Rendez-vous mardi… non, pardon, mercredi. » L'information correcte est <strong>la dernière</strong>. Les QCM utilisent souvent ce piège.</p>
</div>

<h3>3. La prise de notes rapide</h3>
<p>On ne peut pas écrire des phrases complètes pendant une écoute. On note des <strong>mots</strong>, des <strong>chiffres</strong>, des <strong>abréviations</strong> et des <strong>symboles</strong>. Voici un système simple. Vous pouvez l'adapter, l'essentiel est d'utiliser <strong>toujours les mêmes signes</strong> pour pouvoir vous relire.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Symbole / abréviation</th><th>Sens</th><th>Symbole / abréviation</th><th>Sens</th></tr>
<tr><td>→</td><td>donne, entraîne, aller vers</td><td>↑ / ↓</td><td>augmente / diminue</td></tr>
<tr><td>+</td><td>et, plus, en plus</td><td>–</td><td>moins, sans</td></tr>
<tr><td>!</td><td>important</td><td>?</td><td>à vérifier</td></tr>
<tr><td>✓</td><td>fait</td><td>✗</td><td>pas fait, refusé</td></tr>
<tr><td>ch.</td><td>chambre</td><td>Mme / M.</td><td>Madame / Monsieur</td></tr>
<tr><td>tél.</td><td>téléphone, a téléphoné</td><td>RDV</td><td>rendez-vous</td></tr>
<tr><td>IDE / IDEC</td><td>infirmier(ère) / infirmière coordinatrice</td><td>méd. / Dr</td><td>médecin / docteur</td></tr>
<tr><td>tt / ttt</td><td>tout / traitement</td><td>pb</td><td>problème</td></tr>
</table>
<p><em>Attention</em> : ces abréviations sont pour <strong>vos notes personnelles</strong>. Quand vous écrivez dans le dossier de soins ou le cahier de transmissions, utilisez uniquement les abréviations autorisées dans votre établissement et faites des phrases claires.</p>

<h4>Exemple de prise de notes</h4>
<p><strong>Ce que l'on entend</strong> : « Pour Mme Lefèvre, la 12, nuit agitée, elle a sonné trois fois, elle disait qu'elle avait froid. On lui a remis une couverture. Ce matin elle a refusé le petit-déjeuner, il faudra lui reproposer vers 10 heures. Et sa fille vient la voir cet après-midi. »</p>
<p><strong>Notes rapides</strong> : « Lefèvre ch12 – nuit agitée, sonné ×3, froid → couverture ✓. Pdj ✗ → reproposer 10h ! Fille visite AM. »</p>

<h3>4. Vérifier : faire répéter, reformuler, demander</h3>
<p>Un bon professionnel <strong>vérifie</strong> toujours une information importante. Ce n'est pas une faiblesse, c'est une règle de sécurité. Même les collègues dont le français est la langue maternelle le font. Voici les formules à connaître.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Objectif</th><th>Formules (du plus courant au plus poli)</th></tr>
<tr><td>Faire répéter</td><td>« Pardon ? » / « Vous pouvez répéter, s'il vous plaît ? » / « Excusez-moi, je n'ai pas bien entendu. » / « Pourriez-vous répéter plus lentement, s'il vous plaît ? »</td></tr>
<tr><td>Faire répéter une partie précise</td><td>« Vous avez dit à quelle heure ? » / « C'était quel numéro de chambre ? » / « Vous pouvez répéter le nom du médicament ? »</td></tr>
<tr><td>Faire épeler</td><td>« Vous pouvez me l'épeler, s'il vous plaît ? » / « Ça s'écrit comment ? »</td></tr>
<tr><td>Demander de parler plus lentement</td><td>« Pouvez-vous parler un peu plus lentement, s'il vous plaît ? » / « Doucement, s'il vous plaît, je note. »</td></tr>
<tr><td>Reformuler pour vérifier</td><td>« Si j'ai bien compris, … » / « Donc, vous voulez dire que… ? » / « Je résume : … C'est bien ça ? »</td></tr>
<tr><td>Demander le sens d'un mot</td><td>« Qu'est-ce que ça veut dire, … ? » / « Je ne connais pas ce mot, vous pouvez m'expliquer ? »</td></tr>
</table>

<h4>Exercice corrigé – Repérer la bonne information</h4>
<p>Script : « Le rendez-vous chez le dentiste de M. Benali, c'était prévu jeudi à 14 heures, mais le cabinet a appelé, c'est décalé au vendredi, même heure. »</p>
<p>Question : Quand est le rendez-vous ? a) jeudi 14 h – b) vendredi 14 h – c) vendredi 10 h.</p>
<p><strong>Corrigé</strong> : b) « décalé au vendredi, même heure » = vendredi à 14 h. La réponse a) reprend l'ancienne information.</p>
`,
    },
    {
      title: "4.3 – Comprendre les transmissions orales à la relève",
      content: `<h3>La relève : un moment-clé de la journée</h3>
<p>La <strong>relève</strong> (on dit aussi les <strong>transmissions orales</strong>) est le moment où l'équipe qui termine son service transmet les informations importantes à l'équipe qui commence. Aux Glycines, il y a une relève le matin (équipe de nuit → équipe du matin), une relève en début d'après-midi (équipe du matin → équipe de l'après-midi) et une relève le soir (équipe de l'après-midi → équipe de nuit).</p>
<p>La relève dure souvent entre 10 et 30 minutes. Les informations sont nombreuses, données rapidement, parfois dans le bruit du couloir ou de la salle de soins. C'est une situation exigeante en compréhension orale. Mais c'est aussi une situation <strong>très organisée</strong> : on parle des résidents <strong>un par un</strong>, souvent dans l'ordre des chambres, et pour chaque résident on suit à peu près le même plan.</p>

<h3>Script 1 – La relève du matin aux Glycines (6 h 45)</h3>
<p><em>Script à lire à voix haute par le formateur, à vitesse normale, ou à écouter sur la plateforme. Personnages : Sophie, aide-soignante de nuit ; Amina, AES de l'équipe du matin ; Karim, aide-soignant de l'équipe du matin.</em></p>
<blockquote>
<p><strong>Sophie</strong> : Bon, bonjour à tous les deux. On commence ? J'ai pas mal de choses à vous dire ce matin.</p>
<p><strong>Amina</strong> : Bonjour Sophie. Oui, vas-y, on t'écoute.</p>
<p><strong>Sophie</strong> : Alors, la 10, Mme Garcia, RAS, très bonne nuit, elle a dormi d'une traite. Elle a juste demandé de l'eau vers minuit.</p>
<p>La 11, M. Diallo : nuit correcte, mais il a eu une diarrhée vers 2 heures. On l'a changé deux fois, on a changé les draps aussi. L'infirmière de nuit est passée, elle a noté dans le dossier. Il faut surveiller s'il boit bien ce matin, et noter s'il y a d'autres selles. Elle a dit de faire attention à la déshydratation.</p>
<p><strong>Karim</strong> : D'accord. Il a mangé hier soir ?</p>
<p><strong>Sophie</strong> : Peu, d'après l'équipe d'après-midi. La moitié de son assiette.</p>
<p>Ensuite, la 12, Mme Lefèvre. Alors elle, nuit agitée. Elle a sonné quatre fois. La première fois, vers 23 heures, elle disait qu'elle avait froid, on lui a mis une couverture en plus. Après, vers 2 heures, elle voulait se lever pour aller « à la gare », elle disait qu'elle devait prendre un train pour aller voir sa sœur. On l'a rassurée, on est restés un moment avec elle, elle s'est recouchée. Et vers 5 heures, elle s'est plainte de son genou droit. Elle disait : « J'ai mal, j'ai mal. » L'infirmière est venue, elle a regardé, elle lui a donné ce qui était prescrit en cas de douleur. Elle a noté. Par contre, il faut absolument surveiller la marche ce matin : si elle n'arrive pas à poser le pied, vous prévenez Mme Royer dès qu'elle arrive. Mme Royer arrive à 7 h 30 aujourd'hui.</p>
<p><strong>Amina</strong> : D'accord. Elle a déjà eu ce genre de confusion, l'histoire du train ?</p>
<p><strong>Sophie</strong> : Oui, ça arrive de temps en temps, surtout la nuit. Mais cette nuit c'était plus fort que d'habitude. C'est noté dans les transmissions écrites. Ah, et autre chose pour Mme Lefèvre : sa fille a appelé hier soir, elle viendra cet après-midi vers 15 heures, avec son petit-fils.</p>
<p>Bon, la 14, M. Perret, il est revenu de l'hôpital hier à 18 heures. Il est fatigué. Il a un pansement au bras gauche. Ne mouillez pas le pansement à la toilette, c'est l'infirmière qui le refait demain. Il a un nouveau traitement, c'est dans le dossier, l'infirmière s'en occupe. Il a bien dormi.</p>
<p>Voilà. Ah, et une dernière chose générale : le chariot de linge propre n'est pas monté au deuxième, il faudra appeler la lingerie à 8 heures. Et l'ascenseur de droite fait un bruit bizarre, j'ai laissé un mot pour la maintenance.</p>
<p><strong>Amina</strong> : Merci Sophie. Je résume pour Mme Lefèvre : nuit agitée, elle a sonné quatre fois, froid, confusion avec le train, douleur au genou droit vers 5 h, l'infirmière a donné ce qui était prescrit. Ce matin, on surveille la marche, et si elle ne peut pas poser le pied, on prévient Mme Royer à son arrivée à 7 h 30. Sa fille vient vers 15 h. C'est bien ça ?</p>
<p><strong>Sophie</strong> : C'est parfait. Bonne journée !</p>
</blockquote>

<h3>Questions de compréhension – Script 1</h3>
<ol>
<li>Combien de fois Mme Lefèvre a-t-elle sonné pendant la nuit ? a) deux fois – b) trois fois – c) quatre fois.</li>
<li>Pourquoi Mme Lefèvre voulait-elle se lever vers 2 heures ? a) pour aller aux toilettes – b) pour prendre un train et aller voir sa sœur – c) parce qu'elle avait froid.</li>
<li>Quel genou fait mal à Mme Lefèvre ? a) le genou droit – b) le genou gauche – c) les deux genoux.</li>
<li>Que faut-il faire si Mme Lefèvre ne peut pas poser le pied ? a) appeler le médecin directement – b) prévenir Mme Royer dès son arrivée – c) lui donner un antidouleur.</li>
<li>À quelle heure arrive Mme Royer ? a) 7 h – b) 7 h 30 – c) 8 h.</li>
<li>Quel est le problème de M. Diallo ? a) il est tombé – b) il a eu une diarrhée – c) il a vomi.</li>
<li>Qui viendra voir Mme Lefèvre l'après-midi ? a) sa sœur – b) sa fille et son petit-fils – c) la psychologue.</li>
</ol>

<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Corrigé expliqué</strong></p>
<ol>
<li><strong>c)</strong> « Elle a sonné quatre fois. » Puis Sophie décrit trois moments (23 h, 2 h, 5 h) : attention, elle ne détaille pas chaque appel. Amina le confirme dans son résumé.</li>
<li><strong>b)</strong> « Elle voulait se lever pour aller à la gare… prendre un train pour aller voir sa sœur. » La réponse c) correspond à l'appel de 23 h.</li>
<li><strong>a)</strong> « Elle s'est plainte de son genou droit. » Le mot « gauche » apparaît dans le script, mais pour le bras de M. Perret : c'est un piège classique.</li>
<li><strong>b)</strong> « Si elle n'arrive pas à poser le pied, vous prévenez Mme Royer dès qu'elle arrive. » Les réponses a) et c) ne font pas partie du rôle de l'AES et ne sont pas demandées.</li>
<li><strong>b)</strong> « Mme Royer arrive à 7 h 30 aujourd'hui. »</li>
<li><strong>b)</strong> « Il a eu une diarrhée vers 2 heures. »</li>
<li><strong>b)</strong> « Elle viendra cet après-midi vers 15 heures, avec son petit-fils. » Le mot « sœur » apparaît, mais dans l'épisode de confusion.</li>
</ol>
</div>

<h3>Grille de prise de notes complétée (corrigé)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Ch.</th><th>Nom</th><th>Nuit / état</th><th>Événements + actions faites</th><th>À faire / surveiller</th><th>Infos pratiques</th></tr>
<tr><td>11</td><td>Diallo</td><td>correcte</td><td>diarrhée 2h, changé ×2 + draps, IDE passée</td><td>! boissons, noter selles, risque déshydratation</td><td>dîner hier : ½ assiette</td></tr>
<tr><td>12</td><td>Lefèvre</td><td>agitée, sonné ×4</td><td>23h froid → couverture ; 2h confusion « train / sœur », rassurée ; 5h douleur genou D → IDE, ttt prescrit</td><td>! marche ; si ne pose pas le pied → prévenir Mme Royer (7h30)</td><td>fille + petit-fils ~15h</td></tr>
<tr><td>14</td><td>Perret</td><td>bonne nuit, fatigué</td><td>retour hôpital hier 18h, pansement bras G</td><td>! ne pas mouiller pansement ; nouveau ttt = IDE</td><td>pansement refait dem. par IDE</td></tr>
<tr><td colspan="2">Général</td><td colspan="4">Linge propre pas monté 2e → appeler lingerie 8h ; ascenseur droite bruit → mot maintenance</td></tr>
</table>

`,
    },
    {
      title: "4.4 – Comprendre les consignes de l'infirmière coordinatrice et du cadre",
      content: `<h3>Une consigne : trois informations à saisir</h3>
<p>Dans la journée, vous recevez de nombreuses consignes orales, souvent rapides, parfois données en passant dans le couloir. Pour chaque consigne, posez-vous trois questions :</p>
<ol>
<li><strong>QUOI ?</strong> Quelle est l'action demandée ? (accompagner, prévenir, noter, observer, préparer, appeler…)</li>
<li><strong>QUI ?</strong> Quelle personne est concernée ? (quel résident, quelle chambre, quel collègue ?)</li>
<li><strong>QUAND ?</strong> À quelle heure, avant ou après quoi ? Est-ce urgent ?</li>
</ol>
<p>Ajoutez parfois : <strong>OÙ ?</strong> (au salon, en salle à manger, au premier étage) et <strong>SI ?</strong> (une condition : « si elle refuse, … »).</p>

<h3>Série de scripts courts</h3>
<p><em>Le formateur lit chaque consigne une seule fois, à vitesse normale. Les apprenants complètent le tableau QUOI / QUI / QUAND (/ OÙ / SI).</em></p>

<p><strong>Consigne 1 – Mme Royer, dans le couloir, à 8 h 10</strong></p>
<blockquote>« Amina, j'ai vu Mme Lefèvre, son genou va mieux. Par contre, tu me la fais marcher un peu dans le couloir après le petit-déj, avec son déambulateur, et tu me dis comment ça s'est passé avant 10 heures. »</blockquote>

<p><strong>Consigne 2 – M. Garnier, en réunion flash à 9 h</strong></p>
<blockquote>« Petite info pour tout le monde : la sortie au marché de jeudi est annulée à cause de la météo. Elle est reportée au jeudi suivant. Ceux qui ont des résidents inscrits, vous les prévenez aujourd'hui, s'il vous plaît, gentiment, pour qu'ils ne soient pas déçus jeudi matin. »</blockquote>

<p><strong>Consigne 3 – Mme Royer, au téléphone interne, à 11 h 20</strong></p>
<blockquote>« Karim ? C'est Mme Royer. M. Perret a son pansement qui saigne un peu, d'après sa voisine de table. Tu ne touches à rien, tu restes avec lui, et je monte tout de suite. »</blockquote>

<p><strong>Consigne 4 – M. Garnier, à Amina, à 13 h</strong></p>
<blockquote>« Amina, pour la réunion de projet personnalisé de Mme Lefèvre, c'est déplacé : ce n'est plus mardi, c'est mercredi, à 14 h 30, dans mon bureau. Tu y participes en tant que référente. Prépare deux ou trois observations sur ses activités et son moral, ce que tu as remarqué ces dernières semaines. »</blockquote>

<p><strong>Consigne 5 – Mme Royer, en fin de matinée</strong></p>
<blockquote>« Pour le repas de midi, M. Diallo, c'est régime sans résidu pendant deux jours, c'est le médecin qui l'a demandé. La cuisine est prévenue, mais vérifiez bien le plateau avant de le servir. S'il y a une erreur, vous ne servez pas, vous appelez la cuisine. »</blockquote>

<p><strong>Consigne 6 – M. Garnier, à toute l'équipe</strong></p>
<blockquote>« Rappel : à partir de lundi, les transmissions écrites se font sur le logiciel, plus sur le cahier. Ceux qui n'ont pas encore leurs codes d'accès, vous passez à mon bureau avant vendredi midi. »</blockquote>

<p><strong>Consigne 7 – Mme Lambert, responsable de secteur à Domicile Services Est (personnage fictif), au téléphone avec Joseph</strong></p>
<blockquote>« Joseph, c'est Mme Lambert. L'infirmière de M. Benali m'a appelée ce matin. Elle demande que vous notiez dans le cahier de liaison ce que M. Benali mange au petit-déjeuner, cette semaine, tous les jours. Juste ce qu'il mange et à quelle heure. Vous pouvez faire ça ? Et si vous remarquez qu'il est fatigué ou qu'il ne mange pas, vous m'appelez dans la foulée. »</blockquote>

<h3>Tableau à compléter (corrigé)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>N°</th><th>QUOI (action)</th><th>QUI (personne concernée)</th><th>QUAND</th><th>OÙ / SI / remarque</th></tr>
<tr><td>1</td><td>Faire marcher un peu avec le déambulateur ; rendre compte</td><td>Mme Lefèvre ; compte rendu à Mme Royer</td><td>Après le petit-déjeuner ; compte rendu avant 10 h</td><td>Dans le couloir</td></tr>
<tr><td>2</td><td>Prévenir les résidents inscrits que la sortie est annulée</td><td>Résidents inscrits à la sortie au marché</td><td>Aujourd'hui (sortie reportée au jeudi suivant)</td><td>« Gentiment » : avec tact, pour éviter la déception</td></tr>
<tr><td>3</td><td>Ne toucher à rien, rester avec le résident</td><td>M. Perret</td><td>Tout de suite (urgence relative)</td><td>Mme Royer monte immédiatement</td></tr>
<tr><td>4</td><td>Participer à la réunion ; préparer 2–3 observations</td><td>Mme Lefèvre (Amina = référente)</td><td>Mercredi 14 h 30 (et non plus mardi)</td><td>Bureau de M. Garnier ; observations sur activités et moral</td></tr>
<tr><td>5</td><td>Vérifier le plateau avant de servir</td><td>M. Diallo</td><td>Repas de midi, pendant deux jours</td><td>SI erreur → ne pas servir, appeler la cuisine</td></tr>
<tr><td>6</td><td>Passer au bureau pour obtenir les codes d'accès</td><td>Les professionnels sans codes</td><td>Avant vendredi midi (logiciel à partir de lundi)</td><td>Bureau de M. Garnier</td></tr>
<tr><td>7</td><td>Noter le petit-déjeuner (contenu + heure) dans le cahier de liaison</td><td>M. Benali</td><td>Tous les jours cette semaine</td><td>Demande de l'infirmière, transmise par Mme Lambert ; SI fatigue ou refus de manger → appeler Mme Lambert</td></tr>
</table>

`,
    },
    {
      title: "4.5 – Le téléphone : comprendre un appel et un message sur répondeur",
      content: `<h3>Pourquoi le téléphone est difficile</h3>
<p>Au téléphone, on ne voit ni le visage ni les lèvres, le son est moins bon, la personne est parfois pressée ou inquiète, et les informations importantes sont des <strong>chiffres</strong> et des <strong>noms</strong>. Méthode : présentez-vous, identifiez qui appelle, écoutez sans interrompre, notez, faites épeler, reformulez, dites ce que vous allez faire.</p>


<h3>Les nombres à l'oral</h3>
<h4>Les nombres qui posent problème</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>On entend</th><th>On écrit</th><th>Risque de confusion avec</th></tr>
<tr><td>deux / douze</td><td>2 / 12</td><td>Faites répéter : « deux ou douze ? »</td></tr>
<tr><td>six / dix</td><td>6 / 10</td><td>Le « s » final de six se prononce [sis], dix [dis] : très proches</td></tr>
<tr><td>treize / trente / trois</td><td>13 / 30 / 3</td><td>« Treize, un-trois ? »</td></tr>
<tr><td>quatorze / quarante / quatre</td><td>14 / 40 / 4</td><td>idem</td></tr>
<tr><td>soixante-dix</td><td>70</td><td>= 60 + 10 ; en Belgique et en Suisse : « septante »</td></tr>
<tr><td>quatre-vingt-dix-sept</td><td>97</td><td>= 4 × 20 + 17 ; en Belgique et en Suisse : « nonante-sept »</td></tr>
</table>
<h4>Les numéros de téléphone</h4>
<p>En France, un numéro de téléphone a 10 chiffres et on le dit <strong>par groupes de deux</strong> : 01 48 72 35 96 se dit « zéro un, quarante-huit, soixante-douze, trente-cinq, quatre-vingt-seize ». Notez-le directement en chiffres, groupe par groupe, puis <strong>relisez-le à voix haute</strong> à votre interlocuteur. (Les numéros de ce chapitre sont fictifs.)</p>
<h4>Les heures</h4>
<p>À l'oral, on entend deux systèmes :</p>
<ul>
<li>système « officiel » (24 h) : « quatorze heures trente », « seize heures quarante-cinq » ;</li>
<li>système courant (12 h) : « deux heures et demie », « cinq heures moins le quart », « midi », « minuit ».</li>
</ul>
<p>Attention : « cinq heures moins le quart » = 4 h 45 (ou 16 h 45). « Moins dix » = 10 minutes avant. Si vous avez un doute : « 16 h 45, c'est bien ça ? »</p>
<h3>Épeler : l'alphabet et les « noms-repères »</h3>
<p>Pour épeler un nom au téléphone, on peut associer chaque lettre à un prénom. Ce système n'est pas obligatoire, mais il est très utilisé : « B comme Bernard, E comme Eugène, N comme Nicolas… ». Lettres souvent confondues au téléphone : B / D / P / T ; M / N ; F / S ; G / J (en français, G se prononce [ʒe] et J [ʒi] : c'est l'inverse de l'anglais !) ; E / I.</p>
<p>Les accents et signes s'épellent aussi : « E accent aigu » (é), « E accent grave » (è), « C cédille » (ç), « tiret » (-), « deux L » (ll), « apostrophe ».</p>

<h3>Script 1 – Appel de Mme Nadia Benali à Domicile Services Est</h3>
<p><em>Personnages : Mme Nadia Benali, fille de M. Benali ; Mme Leroy, assistante de planning (fictive) à Domicile Services Est.</em></p>
<blockquote>
<p><strong>Mme Leroy</strong> : Domicile Services Est, bonjour, Claire Leroy à l'appareil.</p>
<p><strong>Mme Benali</strong> : Oui, bonjour madame, Nadia Benali, je suis la fille de M. Rachid Benali. Joseph intervient chez mon père le matin.</p>
<p><strong>Mme Leroy</strong> : Oui, bonjour Madame Benali. Que puis-je faire pour vous ?</p>
<p><strong>Mme Benali</strong> : Voilà, mon père a un rendez-vous chez le diabétologue mardi prochain, le 9, à 9 h 40. Je l'emmène, donc il faudrait que Joseph vienne plus tôt, à 7 h 45 au lieu de 8 h 30, pour qu'il soit prêt à 9 h. C'est possible ?</p>
<p><strong>Mme Leroy</strong> : Je note. Mardi 9, Joseph à 7 h 45 au lieu de 8 h 30. Je dois vérifier le planning de Joseph, je ne peux pas vous le confirmer tout de suite. Je vous rappelle à quel numéro ?</p>
<p><strong>Mme Benali</strong> : Sur mon portable : 06 31 84 27 59.</p>
<p><strong>Mme Leroy</strong> : Je répète : 06 31 84 27 59.</p>
<p><strong>Mme Benali</strong> : C'est ça. Et autre chose : la semaine dernière, mon père m'a dit qu'il avait la tête qui tournait un matin. Je voudrais savoir si Joseph a remarqué quelque chose.</p>
<p><strong>Mme Leroy</strong> : Je transmets votre question à la responsable de secteur, qui fera le point avec Joseph. Elle vous rappellera. Et si votre père a de nouveau des vertiges, n'hésitez pas à contacter son médecin traitant.</p>
<p><strong>Mme Benali</strong> : Oui, le docteur Morel, je l'ai déjà prévenu. Merci beaucoup.</p>
<p><strong>Mme Leroy</strong> : Je vous en prie. Je vous rappelle avant demain midi pour le planning. Au revoir, madame.</p>
</blockquote>
<h4>Questions</h4>
<ol>
<li>Quel est le lien entre Nadia Benali et Rachid Benali ? a) sa femme – b) sa fille – c) sa sœur.</li>
<li>Quand est le rendez-vous chez le diabétologue ? a) mardi 9 à 9 h 40 – b) mardi 9 à 9 h – c) jeudi 9 à 9 h 40.</li>
<li>À quelle heure Joseph devrait-il venir ce jour-là ? a) 8 h 30 – b) 7 h 15 – c) 7 h 45.</li>
<li>Pourquoi Mme Leroy ne confirme-t-elle pas tout de suite ? a) Joseph est en congé – b) elle doit vérifier le planning – c) l'agence est fermée mardi.</li>
<li>Quel est le numéro de Mme Benali ? a) 06 31 84 27 59 – b) 06 31 48 27 59 – c) 06 13 84 27 59.</li>
<li>Quel problème de santé Mme Benali signale-t-elle ? a) des chutes – b) des vertiges un matin – c) une perte d'appétit.</li>
<li>Qui va faire le point avec Joseph ? a) Mme Leroy – b) le Dr Morel – c) la responsable de secteur.</li>
</ol>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Corrigé</strong> : 1. b) – 2. a) (« 9 h » est l'heure à laquelle il doit être prêt) – 3. c) (8 h 30 est l'heure habituelle) – 4. b) – 5. a) (les autres propositions inversent deux chiffres : piège fréquent) – 6. b) (« la tête qui tournait » = vertiges) – 7. c).</p>
<p><strong>À noter</strong> : Mme Leroy ne promet rien qu'elle ne peut pas garantir, elle reformule, elle répète le numéro, et elle oriente vers le médecin pour la question de santé. C'est le bon modèle.</p>
</div>

<h3>Script 3 – Un message sur le répondeur</h3>
<p><em>Les messages vocaux sont souvent rapides, avec un son moyen. On peut les réécouter : profitez-en ! Première écoute : qui et pourquoi ? Deuxième écoute : les détails.</em></p>
<blockquote>« Oui bonjour, c'est le service de soins infirmiers à domicile, Mme Faure, j'appelle pour M. Benali, Rachid Benali. Alors, l'infirmière ne pourra pas passer jeudi matin comme prévu, elle passera jeudi après-midi, vers 14 heures. Est-ce que vous pouvez prévenir l'aide à domicile, pour qu'elle laisse bien le cahier de liaison sur la table de la cuisine ? Vous pouvez me rappeler au 01 49 20 71 13. Merci, bonne journée. »</blockquote>
<ol>
<li>Qui appelle ? a) le médecin – b) le service de soins infirmiers à domicile – c) la fille de M. Benali.</li>
<li>Quel est le changement ? a) l'infirmière ne viendra pas jeudi – b) l'infirmière viendra jeudi vers 14 h au lieu du matin – c) l'infirmière viendra mercredi.</li>
<li>Qu'est-ce qui est demandé à l'aide à domicile ? a) attendre l'infirmière – b) laisser le cahier de liaison sur la table de la cuisine – c) appeler M. Benali.</li>
</ol>
<p><strong>Corrigé</strong> : 1. b) – 2. b) – 3. b). L'aide à domicile (Joseph) n'a pas besoin d'être présente ; la responsable de secteur ou le planning lui transmet le message.</p>

`,
    },
    {
      title: "4.6 – La visio et la réunion d'équipe ou de projet personnalisé",
      content: `<h3>Les réunions dans le secteur social et médico-social</h3>
<p>Les professionnels se réunissent souvent : réunion d'équipe hebdomadaire, réunion de synthèse, réunion de <strong>projet personnalisé</strong> (on dit aussi « projet d'accompagnement personnalisé », parfois abrégé PAP ou PP selon les structures), réunion avec la famille, réunion de coordination avec des partenaires extérieurs. De plus en plus de réunions se font <strong>en visio</strong> (Teams, Zoom, Google Meet…), surtout avec les partenaires extérieurs ou les familles qui habitent loin.</p>
<p>En réunion, plusieurs personnes parlent, se coupent la parole, utilisent des sigles ; en visio, le son peut couper. Il faut surtout comprendre <strong>qui décide quoi</strong> et <strong>qui fait quoi</strong>.</p>

<h3>Le déroulement d'une réunion : repères oraux</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Moment</th><th>Ce que l'on entend</th></tr>
<tr><td>Donner la parole</td><td>« Amina, vous voulez commencer ? » / « Je vous laisse la parole. » / « Mme Colin, votre avis ? »</td></tr>
<tr><td>Demander la parole</td><td>« Je peux ajouter quelque chose ? » / « Si je peux me permettre… » / « Juste une remarque… »</td></tr>
<tr><td>Donner son avis</td><td>« À mon avis… » / « Je pense que… » / « Il me semble que… » / « De mon côté, j'ai observé que… »</td></tr>
<tr><td>Être d'accord / pas d'accord</td><td>« Je suis tout à fait d'accord. » / « Je rejoins Mme Royer. » / « Je ne suis pas tout à fait d'accord. » / « Je vois les choses un peu différemment. »</td></tr>
<tr><td>Décider</td><td>« On est d'accord pour… ? » / « On part là-dessus. » / « C'est validé. » / « On retient la proposition de… »</td></tr>
<tr><td>Répartir les tâches</td><td>« Qui s'en charge ? » / « Amina, tu t'en occupes ? » / « Je m'en charge. » / « On fait le point la semaine prochaine. »</td></tr>
<tr><td>Conclure</td><td>« Pour résumer… » / « Si personne n'a rien à ajouter… » / « Prochaine réunion le… » / « Merci à tous. »</td></tr>
</table>

<h3>Script – Réunion de projet personnalisé de Mme Lefèvre (visio, mercredi 14 h 30)</h3>
<p><em>Participants : M. Garnier (cadre de santé, anime la réunion), Mme Royer (infirmière coordinatrice), Mme Colin (psychologue), Amina (AES, référente de Mme Lefèvre), et Mme Lefèvre fille (Hélène), qui participe en visio depuis Lyon. Mme Madeleine Lefèvre a été consultée la veille par Amina et Mme Colin ; ses souhaits sont rapportés pendant la réunion.</em></p>
<blockquote>
<p><strong>M. Garnier</strong> : Bonjour à tous. Mme Lefèvre, vous nous entendez bien ?</p>
<p><strong>Hélène Lefèvre</strong> : Oui, très bien, mais je ne vous vois pas.</p>
<p><strong>M. Garnier</strong> : Ah, pardon, j'active ma caméra… Voilà. Alors, nous sommes réunis pour faire le point sur le projet personnalisé de votre maman, six mois après son arrivée. On a trois points : sa santé et sa mobilité, sa vie sociale et ses activités, et ses souhaits. Mme Royer, vous commencez ?</p>
<p><strong>Mme Royer</strong> : Oui. Sur le plan de la santé, votre maman va globalement bien. Elle a eu des douleurs au genou droit la semaine dernière, le Dr Morel l'a vue, il a adapté le traitement, et aujourd'hui elle marche à nouveau avec son déambulateur. On a eu aussi quelques nuits agitées, avec des moments de confusion. On surveille.</p>
<p><strong>Hélène Lefèvre</strong> : Elle m'en a parlé au téléphone, elle me disait qu'elle voulait aller voir sa sœur… Sa sœur est décédée il y a dix ans.</p>
<p><strong>Mme Colin</strong> : Oui, c'est quelque chose que nous avons remarqué aussi. Je pense qu'il ne faut pas la contredire brutalement, mais plutôt l'écouter, lui parler de sa sœur, des souvenirs. Je la vois en entretien tous les quinze jours.</p>
<p><strong>M. Garnier</strong> : Merci. Deuxième point, la vie sociale. Amina, vous êtes sa référente, qu'est-ce que vous avez observé ?</p>
<p><strong>Amina</strong> : Alors, j'ai remarqué trois choses. D'abord, Mme Lefèvre aime beaucoup l'atelier chant du mardi, elle connaît toutes les chansons, elle sourit beaucoup. Ensuite, elle mange plus quand elle est à la table de Mme Garcia, elles discutent ensemble. Mais par contre, l'après-midi, quand il n'y a pas d'activité, elle reste seule dans sa chambre et elle dit qu'elle s'ennuie.</p>
<p><strong>Hélène Lefèvre</strong> : Pardon, je vous entends mal, ça coupe un peu… Vous avez dit l'atelier chant le mardi ?</p>
<p><strong>Amina</strong> : Oui, c'est ça, le mardi après-midi, à 15 heures.</p>
<p><strong>M. Garnier</strong> : Très bien. Et ses souhaits, Amina ? Vous l'avez interrogée hier avec Mme Colin.</p>
<p><strong>Amina</strong> : Oui. Elle nous a dit qu'elle voudrait aller plus souvent au jardin, et qu'elle aimerait revoir des photos de famille. Elle a dit : « Mes photos sont restées chez moi. »</p>
<p><strong>Hélène Lefèvre</strong> : Ah, je peux les apporter ! Je viens à Montreuil dans trois semaines, le samedi 21. J'apporterai l'album.</p>
<p><strong>Mme Colin</strong> : C'est une très bonne idée. On pourrait les regarder ensemble en entretien, ça peut l'aider à se repérer.</p>
<p><strong>M. Garnier</strong> : Alors je résume les décisions. Un : on continue la surveillance du genou et des nuits, c'est Mme Royer qui coordonne. Deux : Amina propose à Mme Lefèvre une sortie au jardin deux après-midi par semaine, le lundi et le jeudi, si la météo le permet. Trois : Mme Lefèvre fille apporte l'album photo le samedi 21. Quatre : on maintient l'atelier chant du mardi. Prochain point dans trois mois. Quelqu'un veut ajouter quelque chose ?</p>
<p><strong>Mme Royer</strong> : Juste une précision : pour le jardin, il faudra bien la couvrir, elle a souvent froid.</p>
<p><strong>M. Garnier</strong> : Noté. Merci à tous, bonne fin de journée.</p>
</blockquote>

<h3>Questions de compréhension</h3>
<ol>
<li>Quel est le premier point de l'ordre du jour ? a) la vie sociale – b) la santé et la mobilité – c) les souhaits.</li>
<li>Que conseille Mme Colin face aux moments de confusion ? a) corriger Mme Lefèvre tout de suite – b) l'écouter et parler de ses souvenirs – c) appeler sa fille.</li>
<li>Quels jours Amina proposera-t-elle une sortie au jardin ? a) mardi et jeudi – b) lundi et jeudi – c) lundi et samedi.</li>
<li>Quand Hélène Lefèvre apportera-t-elle l'album photo ? a) le samedi 21 – b) dans trois mois – c) le mardi suivant.</li>
<li>Quand aura lieu le prochain point ? a) dans trois semaines – b) dans trois mois – c) dans six mois.</li>
</ol>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Corrigé expliqué</strong></p>
<ol>
<li><strong>b)</strong> « On a trois points : sa santé et sa mobilité, sa vie sociale…, et ses souhaits. »</li>
<li><strong>b)</strong> « Il ne faut pas la contredire brutalement, mais plutôt l'écouter, lui parler de sa sœur, des souvenirs. »</li>
<li><strong>b)</strong> « Le lundi et le jeudi, si la météo le permet. » Le mardi est le jour de l'atelier chant.</li>
<li><strong>a)</strong> « Dans trois semaines, le samedi 21. »</li>
<li><strong>b)</strong> « Prochain point dans trois mois. » « Trois semaines » est la date de la visite de la fille : piège.</li>
</ol>
</div>

`,
    },
    {
      title: "4.7 – Comprendre l'usager : douleur, peur, colère, tristesse",
      content: `<h3>Comprendre les mots… et ce qu'il y a derrière les mots</h3>
<p>Comprendre un usager, ce n'est pas seulement comprendre le sens des mots. C'est aussi comprendre <strong>l'émotion</strong> et le <strong>besoin</strong> qui se cachent derrière. Une personne âgée qui dit « Laissez-moi tranquille ! » n'exprime pas forcément du rejet : elle peut avoir mal, avoir peur, être fatiguée ou se sentir humiliée. Un homme qui répète « Ça va, ça va » peut aller très mal.</p>
<p>Au niveau B1, vous devez être capable de <strong>reconnaître les émotions principales</strong> à l'oral et de <strong>repérer ce qui n'est pas dit directement</strong>. Votre rôle ensuite : écouter, rassurer avec des mots simples, observer, noter, et <strong>transmettre</strong> à l'infirmière, à la psychologue ou au cadre.</p>

<h3>Script 1 – Mme Lefèvre, le matin, chambre 12</h3>
<blockquote>
<p><strong>Amina</strong> : Bonjour Madame Lefèvre ! Vous avez bien dormi ?</p>
<p><strong>Mme Lefèvre</strong> : Bof… Pas vraiment. Laissez-moi, je ne veux pas me lever.</p>
<p><strong>Amina</strong> : D'accord, on prend notre temps. Qu'est-ce qui se passe ce matin ?</p>
<p><strong>Mme Lefèvre</strong> : Rien… C'est rien. C'est juste ce genou… Il me lance depuis cette nuit. Mais ça va passer.</p>
<p><strong>Amina</strong> : Il vous lance. Ça vous fait mal quand vous bougez, ou aussi quand vous ne bougez pas ?</p>
<p><strong>Mme Lefèvre</strong> : Même sans bouger. Et puis… ma fille n'a pas appelé hier. Elle appelle toujours le dimanche. Elle m'a peut-être oubliée.</p>
<p><strong>Amina</strong> : Vous êtes inquiète parce qu'elle n'a pas appelé.</p>
<p><strong>Mme Lefèvre</strong> : (silence)… Oui. Quand on est vieux, on ne compte plus beaucoup.</p>
<p><strong>Amina</strong> : Je comprends que ce soit triste. Je vais prévenir l'infirmière pour votre genou, elle va venir vous voir. Et je vais demander si votre fille a laissé un message. D'accord ?</p>
<p><strong>Mme Lefèvre</strong> : … Vous êtes gentille.</p>
</blockquote>
<h4>Questions</h4>
<ol>
<li>Pourquoi Mme Lefèvre ne veut-elle pas se lever ? (deux raisons)</li>
<li>Quelle expression montre qu'elle minimise sa douleur ?</li>
<li>La douleur est-elle présente seulement quand elle bouge ? a) oui – b) non, même sans bouger – c) on ne sait pas.</li>
<li>Quelle émotion Mme Lefèvre exprime-t-elle à propos de sa fille ? a) la colère – b) l'inquiétude et la tristesse – c) la joie.</li>
<li>Quelle phrase de Mme Lefèvre montre une tristesse plus profonde, qu'il faudra aussi transmettre ?</li>
<li>Qu'est-ce qu'Amina va faire ? Est-ce adapté à son rôle ?</li>
</ol>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Corrigé expliqué</strong></p>
<ol>
<li>La douleur au genou (« Il me lance depuis cette nuit ») et la tristesse / l'inquiétude parce que sa fille n'a pas appelé. Le premier message (« Laissez-moi ») cache ces deux raisons.</li>
<li>« C'est rien », « Ça va passer ». Ces expressions ne veulent pas dire que la douleur est faible.</li>
<li><strong>b)</strong> « Même sans bouger. »</li>
<li><strong>b)</strong> « Elle m'a peut-être oubliée » : inquiétude, sentiment d'abandon.</li>
<li>« Quand on est vieux, on ne compte plus beaucoup. » Cette phrase exprime un sentiment de dévalorisation. Elle doit être transmise (à l'infirmière, et éventuellement à la psychologue, Mme Colin), avec les mots exacts de Mme Lefèvre.</li>
<li>Elle prévient l'infirmière pour la douleur et se renseigne sur un éventuel message de la fille. C'est adapté : elle écoute, reformule l'émotion (« Vous êtes inquiète parce que… »), rassure, et transmet. Elle ne donne pas de médicament et ne promet pas que la fille va appeler.</li>
</ol>
</div>

<h3>Script 2 – M. Benali et Joseph, à domicile</h3>
<blockquote>
<p><strong>Joseph</strong> : Bonjour Monsieur Benali, c'est Joseph !</p>
<p><strong>M. Benali</strong> : Ah, vous voilà enfin ! Il est 8 h 40 ! Vous deviez venir à 8 h 30 ! On ne peut compter sur personne, ici !</p>
<p><strong>Joseph</strong> : Je suis désolé pour ce retard, Monsieur Benali, il y avait un accident sur la route. Je comprends que ce soit énervant d'attendre.</p>
<p><strong>M. Benali</strong> : Énervant… Moi, je dois manger à l'heure, vous savez bien, avec mon sucre. Et puis ce matin, je me sens tout drôle. J'ai les jambes en coton.</p>
<p><strong>Joseph</strong> : Vous vous sentez comment, exactement ? Vous avez la tête qui tourne ?</p>
<p><strong>M. Benali</strong> : Un peu, oui. Et j'ai des sueurs. Ça m'est déjà arrivé, la semaine dernière. Ne dites rien à ma fille, elle va encore s'inquiéter.</p>
<p><strong>Joseph</strong> : Je comprends que vous ne vouliez pas l'inquiéter. Mais ce que vous me dites est important. Je vais tout de suite appeler ma responsable pour savoir quoi faire, et elle prévient les bonnes personnes. Asseyez-vous, je reste avec vous.</p>
</blockquote>
<h4>Questions</h4>
<ol>
<li>Quelle est la première émotion de M. Benali ? Quels mots le montrent ?</li>
<li>Pourquoi l'heure est-elle importante pour lui ?</li>
<li>Que signifie « J'ai les jambes en coton » ? a) ses jambes sont froides – b) ses jambes sont faibles – c) il a mal aux pieds.</li>
<li>Quels sont les signes qu'il décrit ? </li>
<li>Que demande M. Benali à propos de sa fille ? Joseph peut-il garder ce secret ?</li>
<li>Que fait Joseph ?</li>
</ol>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Corrigé expliqué</strong></p>
<ol>
<li>La colère / l'agacement : « Ah, vous voilà enfin ! », « On ne peut compter sur personne, ici ! ». Joseph s'excuse et nomme l'émotion, ce qui calme la situation.</li>
<li>Il est diabétique (« avec mon sucre ») et doit manger à heures régulières.</li>
<li><strong>b)</strong> Expression imagée : les jambes sont faibles, molles.</li>
<li>Jambes faibles, tête qui tourne (un peu), sueurs ; déjà arrivé la semaine dernière.</li>
<li>Il demande de ne rien dire à sa fille. Joseph ne peut pas garder une information qui concerne la santé et la sécurité de M. Benali : il doit la transmettre à sa responsable, qui décidera qui prévenir. Il le dit avec respect.</li>
<li>Il reste avec M. Benali, le fait s'asseoir et appelle immédiatement sa responsable de secteur, sans interpréter les signes lui-même (en cas de malaise grave : appel aux secours selon la procédure).</li>
</ol>
</div>

<h3>Ce qui est dit et ce qui n'est pas dit</h3>
<p>Parfois, le message réel est <strong>implicite</strong>. Entraînez-vous à repérer le besoin caché :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Ce que dit la personne</th><th>Ce qu'elle veut peut-être dire</th><th>Ce que je fais</th></tr>
<tr><td>« Je n'ai pas faim. »</td><td>J'ai mal aux dents ; je suis triste ; je n'aime pas ce plat ; j'ai du mal à avaler</td><td>Je pose une question ouverte, j'observe, je transmets si cela se répète</td></tr>
<tr><td>« Je ne veux pas déranger. »</td><td>J'ai besoin de quelque chose mais je n'ose pas demander</td><td>« Vous ne dérangez pas. De quoi avez-vous besoin ? »</td></tr>
<tr><td>« Ça ne sert plus à rien. »</td><td>Je suis découragé(e), peut-être déprimé(e)</td><td>J'écoute, je ne minimise pas, je transmets rapidement (infirmière, psychologue)</td></tr>
</table>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Important</strong> : quand une personne exprime des idées très sombres (« Je voudrais mourir », « Je n'ai plus envie de vivre »), on ne garde jamais cette information pour soi. On reste avec la personne, on l'écoute sans juger, et on <strong>alerte immédiatement</strong> l'infirmière ou le responsable présent, en rapportant les mots exacts.</p>
</div>`,
    },
    {
      title: "4.8 – Niveaux de langue, vitesse d'élocution et accents",
      content: `<h3>Quatre niveaux de langue : tableau d'équivalences</h3>
<p>On entend le registre <strong>familier</strong> (entre collègues), <strong>courant</strong> (relève, familles), <strong>soutenu</strong> (courriers, discours formels) et <strong>technique</strong> (médecin, infirmière, dossier). Il faut tous les comprendre ; avec les usagers et les familles, on utilise le registre courant et le vouvoiement.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Familier</th><th>Courant</th><th>Soutenu ou technique</th></tr>
<tr><td>bosser</td><td>travailler</td><td>exercer (une activité)</td></tr>
<tr><td>le boulot</td><td>le travail</td><td>l'emploi, la fonction</td></tr>
<tr><td>bouffer</td><td>manger</td><td>s'alimenter (alimentation)</td></tr>
<tr><td>être crevé(e), naze</td><td>être très fatigué(e)</td><td>être épuisé(e) ; asthénie (technique)</td></tr>
<tr><td>avoir la flemme</td><td>ne pas avoir envie</td><td>manquer de motivation ; apathie (technique)</td></tr>
<tr><td>en avoir marre, en avoir ras-le-bol</td><td>en avoir assez</td><td>être excédé(e), lassé(e)</td></tr>
<tr><td>flipper, avoir la trouille</td><td>avoir peur</td><td>être anxieux(se), angoissé(e) ; anxiété</td></tr>
<tr><td>avoir le cafard, avoir pas le moral</td><td>être triste</td><td>être déprimé(e) ; humeur triste</td></tr>
<tr><td>péter un câble, péter les plombs</td><td>s'énerver très fort</td><td>perdre son calme ; agitation (technique)</td></tr>
<tr><td>râler</td><td>se plaindre</td><td>exprimer son mécontentement</td></tr>
<tr><td>un toubib</td><td>un médecin</td><td>le praticien, le médecin traitant</td></tr>
<tr><td>une piqûre, une piquouse</td><td>une piqûre</td><td>une injection</td></tr>
<tr><td>les cachets</td><td>les médicaments</td><td>le traitement médicamenteux</td></tr>
<tr><td>le sucre (« il a du sucre »)</td><td>le diabète</td><td>la glycémie ; diabète (type 1 / type 2)</td></tr>
<tr><td>la tension (« il fait de la tension »)</td><td>avoir trop de tension</td><td>l'hypertension artérielle (HTA)</td></tr>
<tr><td>faire pipi / faire caca</td><td>uriner / aller à la selle</td><td>miction / selles ; élimination</td></tr>
<tr><td>avoir la courante</td><td>avoir la diarrhée</td><td>des selles liquides ; diarrhée</td></tr>
<tr><td>dégueuler, gerber</td><td>vomir</td><td>des vomissements</td></tr>
<tr><td>la tête qui tourne</td><td>avoir des vertiges</td><td>des sensations vertigineuses ; vertiges</td></tr>
<tr><td>tomber dans les pommes</td><td>s'évanouir</td><td>un malaise, une perte de connaissance</td></tr>
<tr><td>se casser la figure, se ramasser</td><td>tomber</td><td>une chute</td></tr>
<tr><td>un bleu</td><td>un bleu</td><td>un hématome, une ecchymose</td></tr>
<tr><td>une plaie aux fesses / au talon</td><td>une plaie due à l'appui</td><td>une escarre</td></tr>
<tr><td>il a pas bu</td><td>il n'a pas assez bu</td><td>il est déshydraté ; déshydratation</td></tr>
<tr><td>il mange plus rien</td><td>il ne mange presque plus</td><td>perte d'appétit ; anorexie (technique) ; dénutrition</td></tr>
<tr><td>il perd la boule, il yoyote</td><td>il est confus, il oublie</td><td>troubles cognitifs ; confusion ; désorientation</td></tr>
<tr><td>elle est paumée</td><td>elle est perdue</td><td>elle est désorientée (dans le temps / l'espace)</td></tr>
<tr><td>elle est dans le coaltar / dans le gaz</td><td>elle est somnolente</td><td>somnolence ; vigilance diminuée</td></tr>
<tr><td>la couche</td><td>la protection</td><td>la protection pour incontinence</td></tr>
<tr><td>le fauteuil</td><td>le fauteuil roulant</td><td>le fauteuil roulant manuel / électrique (FRM / FRE)</td></tr>
<tr><td>le déambu</td><td>le déambulateur</td><td>l'aide technique à la marche</td></tr>
<tr><td>le kiné</td><td>le kinésithérapeute</td><td>le masseur-kinésithérapeute ; rééducation</td></tr>
<tr><td>la psy</td><td>la psychologue</td><td>la psychologue (entretien psychologique)</td></tr>
<tr><td>l'infirmière co</td><td>l'infirmière coordinatrice</td><td>l'IDEC</td></tr>
<tr><td>filer un coup de main</td><td>aider</td><td>apporter son aide, assister</td></tr>
<tr><td>piger, capter</td><td>comprendre</td><td>saisir, appréhender</td></tr>
<tr><td>c'est nickel</td><td>c'est très bien, c'est propre</td><td>c'est parfait, impeccable</td></tr>
<tr><td>c'est galère</td><td>c'est difficile, compliqué</td><td>c'est une situation complexe</td></tr>
<tr><td>du coup</td><td>donc, alors</td><td>par conséquent</td></tr>
<tr><td>ouais</td><td>oui</td><td>certes, effectivement</td></tr>
</table>

<h3>Expressions idiomatiques fréquentes</h3>
<p><strong>Avoir un coup de barre</strong> (être soudain fatigué) ; <strong>ne pas être dans son assiette</strong> (ne pas se sentir bien) ; <strong>avoir le moral à zéro</strong> ; <strong>être à bout</strong> ; <strong>ça ne tourne pas rond</strong> (quelque chose ne va pas) ; <strong>passer le relais</strong> (transmettre) ; <strong>faire le point</strong> ; <strong>tenir quelqu'un au courant</strong>.</p>

<h3>La vitesse d'élocution et les élisions</h3>
<p>À l'oral spontané, les Français « mangent » certains sons. Ce phénomène s'appelle l'<strong>élision</strong> ou la <strong>chute du e</strong>. Il rend la compréhension plus difficile, mais il obéit à des règles régulières.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>On entend</th><th>Forme complète</th></tr>
<tr><td>« J'sais pas » / « Chais pas »</td><td>Je ne sais pas</td></tr>
<tr><td>« Y'a »</td><td>Il y a</td></tr>
<tr><td>« Y'a pas d'souci »</td><td>Il n'y a pas de souci</td></tr>
<tr><td>« T'as vu ? »</td><td>Tu as vu ?</td></tr>
<tr><td>« J'suis »  / « Chuis »</td><td>Je suis</td></tr>
<tr><td>« Faut qu'on y aille »</td><td>Il faut que nous y allions</td></tr>
<tr><td>« C'est pas grave »</td><td>Ce n'est pas grave</td></tr>
<tr><td>« Qu'est-c'tu fais ? »</td><td>Qu'est-ce que tu fais ?</td></tr>
<tr><td>« Ben »</td><td>Bien (interjection : « Ben oui ! »)</td></tr>
</table>
<p><strong>La négation sans « ne »</strong> : à l'oral, le « ne » disparaît très souvent (« Il a pas mangé » = il n'a pas mangé). Écoutez donc <strong>« pas »</strong>, « jamais », « rien », « plus ».</p>

<h3>Les accents : régionaux et francophones</h3>
<p>Le français est parlé avec de nombreux accents, tous corrects ; dans les équipes, c'est une richesse. Quelques caractéristiques fréquentes, <strong>décrites simplement et sans caricature</strong> (face à un accent inhabituel : concentrez-vous sur les mots-clés, laissez l'oreille s'adapter, faites répéter poliment) :</p>
<ul>
<li><strong>Accents du Sud de la France</strong> : le « e » final se prononce souvent (« une petiteu tableu ») ; les voyelles nasales se terminent parfois par un son « ng » (« pain » proche de « paing »). Le rythme est chantant.</li>
<li><strong>Belgique et Suisse</strong> : nombres « septante » (70), « nonante » (90) ; en Suisse, parfois « huitante » (80). Rythme souvent un peu plus lent.</li>
<li><strong>Québec</strong> : voyelles différentes, certaines consonnes modifiées (« tu » proche de « tsu »), vocabulaire propre (« la fin de semaine » = le week-end).</li>
<li><strong>Afrique de l'Ouest et centrale</strong> : le « r » est souvent roulé ; le rythme est régulier et les syllabes bien détachées ; on entend aussi quelques expressions propres à chaque pays, que le contexte permet de comprendre.</li>
<li><strong>Maghreb</strong> : « r » souvent roulé ; certaines voyelles (« u » / « i », « é » / « è ») proches ; débit parfois rapide.</li>
</ul>

<h4>Exercice corrigé – Comprendre un débit rapide</h4>
<p>Script (lu vite, de façon familière) : « Ouais, alors la 14, y'a pas d'souci, il a bien roupillé, par contre il a pas voulu sa douche, du coup faut lui r'proposer c't'aprèm. »</p>
<p>Questions : a) Le résident a-t-il bien dormi ? b) Qu'a-t-il refusé ? c) Quand faut-il reproposer ?</p>
<p><strong>Corrigé</strong> : a) Oui (« il a bien roupillé »). b) La douche. c) Cet après-midi (« c't'aprèm »).</p>
`,
    },
    {
      title: "4.9 – Vocabulaire du module : comprendre à l'oral",
      content: `<h3>Comment utiliser ce lexique</h3>
<p>Ce lexique regroupe plus de 60 mots et expressions utiles pour comprendre l'oral professionnel. Prononcez chaque mot à voix haute : un mot que l'on sait prononcer se reconnaît mieux à l'écoute.</p>

<h3>1. Les verbes de la communication orale</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mot / expression</th><th>Sens</th><th>Exemple</th></tr>
<tr><td>écouter</td><td>porter attention à ce qui est dit</td><td>J'écoute la relève.</td></tr>
<tr><td>entendre</td><td>percevoir un son</td><td>Je ne vous entends pas bien.</td></tr>
<tr><td>comprendre</td><td>saisir le sens</td><td>Je n'ai pas compris la fin.</td></tr>
<tr><td>répéter</td><td>dire une deuxième fois</td><td>Pouvez-vous répéter ?</td></tr>
<tr><td>reformuler</td><td>redire avec d'autres mots</td><td>Je reformule pour vérifier.</td></tr>
<tr><td>épeler</td><td>dire les lettres une par une</td><td>Pouvez-vous épeler votre nom ?</td></tr>
<tr><td>signaler</td><td>informer d'un fait</td><td>Je signale une chute.</td></tr>
<tr><td>transmettre</td><td>faire passer une information</td><td>Je transmets à l'infirmière.</td></tr>
<tr><td>prévenir</td><td>informer à l'avance ou rapidement</td><td>Prévenez Mme Royer.</td></tr>
<tr><td>alerter</td><td>prévenir d'un danger, d'une urgence</td><td>J'alerte immédiatement.</td></tr>
<tr><td>rendre compte</td><td>informer de ce qu'on a fait</td><td>Je vous rends compte avant 10 h.</td></tr>
<tr><td>se plaindre (de)</td><td>dire qu'on a mal ou qu'on n'est pas content</td><td>Elle se plaint de son genou.</td></tr>
<tr><td>demander</td><td>poser une question, solliciter</td><td>Il demande sa fille.</td></tr>
<tr><td>annuler</td><td>supprimer ce qui était prévu</td><td>La sortie est annulée.</td></tr>
<tr><td>reporter / décaler</td><td>mettre à plus tard</td><td>Le rendez-vous est décalé à vendredi.</td></tr>
<tr><td>interrompre / couper la parole</td><td>parler pendant que l'autre parle</td><td>Pardon de vous interrompre.</td></tr>
</table>

<h3>2. Vocabulaire de la relève</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mot / expression</th><th>Sens</th></tr>
<tr><td>la relève</td><td>moment où une équipe passe les informations à la suivante</td></tr>
<tr><td>les transmissions (orales / écrites)</td><td>les informations transmises</td></tr>
<tr><td>RAS</td><td>rien à signaler</td></tr>
<tr><td>une nuit agitée</td><td>nuit avec peu de sommeil, des appels, de l'agitation</td></tr>
<tr><td>sonner</td><td>utiliser la sonnette d'appel</td></tr>
<tr><td>surveiller</td><td>observer régulièrement</td></tr>
<tr><td>la surveillance</td><td>l'observation organisée</td></tr>
<tr><td>le dossier de soins / le dossier de l'usager</td><td>document où sont notées les informations sur la personne</td></tr>
<tr><td>le cahier de liaison</td><td>cahier au domicile pour communiquer entre intervenants et famille</td></tr>
<tr><td>le référent / la référente</td><td>professionnel qui suit plus particulièrement une personne</td></tr>
<tr><td>le projet personnalisé</td><td>projet construit avec la personne pour son accompagnement</td></tr>
<tr><td>une chute</td><td>le fait de tomber</td></tr>
<tr><td>un refus (de soin, de repas)</td><td>la personne dit non</td></tr>
<tr><td>une selle</td><td>matière fécale (« aller à la selle »)</td></tr>
<tr><td>l'hydratation</td><td>le fait de boire suffisamment</td></tr>
<tr><td>la mobilité</td><td>la capacité à se déplacer</td></tr>
<tr><td>le déambulateur</td><td>cadre pour aider à marcher</td></tr>
<tr><td>la confusion</td><td>état où la personne mélange les idées, le temps, les lieux</td></tr>
<tr><td>le retour d'hospitalisation</td><td>le retour après un séjour à l'hôpital</td></tr>
<tr><td>une protection</td><td>protection pour l'incontinence</td></tr>
</table>

<h3>3. Vocabulaire du téléphone et de la visio</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mot / expression</th><th>Sens</th></tr>
<tr><td>décrocher / raccrocher</td><td>prendre / terminer l'appel</td></tr>
<tr><td>à l'appareil</td><td>au téléphone (« Amina à l'appareil »)</td></tr>
<tr><td>Ne quittez pas.</td><td>Attendez, restez en ligne.</td></tr>
<tr><td>passer quelqu'un</td><td>transférer l'appel (« Je vous la passe »)</td></tr>
<tr><td>laisser un message</td><td>déposer une information pour quelqu'un</td></tr>
<tr><td>le répondeur / la messagerie vocale</td><td>système qui enregistre les messages</td></tr>
<tr><td>rappeler</td><td>téléphoner à nouveau, en retour</td></tr>
<tr><td>joindre quelqu'un</td><td>réussir à lui parler</td></tr>
<tr><td>la ligne est mauvaise</td><td>le son est de mauvaise qualité</td></tr>
<tr><td>ça coupe / ça grésille</td><td>le son s'interrompt / fait du bruit</td></tr>
<tr><td>un poste (interne)</td><td>numéro court à l'intérieur d'un établissement</td></tr>
<tr><td>être en muet / couper son micro</td><td>ne pas transmettre le son</td></tr>
<tr><td>partager son écran</td><td>montrer son écran aux participants</td></tr>
<tr><td>le chat / la conversation</td><td>zone pour écrire pendant la visio</td></tr>
</table>

<h3>4. Vocabulaire des émotions et du ressenti</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mot / expression</th><th>Sens</th></tr>
<tr><td>avoir mal (à)</td><td>ressentir une douleur</td></tr>
<tr><td>ça lance / ça élance</td><td>douleur qui vient par pulsations</td></tr>
<tr><td>ça brûle / ça pique / ça tire</td><td>types de sensations douloureuses</td></tr>
<tr><td>souffrir</td><td>avoir mal (physiquement ou moralement)</td></tr>
<tr><td>être inquiet / inquiète</td><td>avoir peur de ce qui peut arriver</td></tr>
<tr><td>s'inquiéter / se faire du souci</td><td>avoir des craintes</td></tr>
<tr><td>angoissé(e)</td><td>très inquiet, avec une peur forte</td></tr>
<tr><td>rassurer</td><td>diminuer la peur de quelqu'un</td></tr>
<tr><td>être en colère / énervé(e) / agacé(e)</td><td>éprouver de la colère (forte / moyenne / légère)</td></tr>
<tr><td>être triste / avoir le cafard</td><td>éprouver de la tristesse</td></tr>
<tr><td>pleurer / avoir les larmes aux yeux</td><td>exprimer la tristesse par des larmes</td></tr>
<tr><td>se sentir seul(e)</td><td>éprouver la solitude</td></tr>
<tr><td>s'ennuyer</td><td>ne pas avoir d'occupation, trouver le temps long</td></tr>
<tr><td>avoir honte / être gêné(e)</td><td>se sentir mal à l'aise</td></tr>
<tr><td>être soulagé(e)</td><td>ne plus avoir peur, ne plus avoir mal</td></tr>
<tr><td>être découragé(e)</td><td>ne plus avoir de motivation</td></tr>
<tr><td>en avoir assez</td><td>ne plus supporter une situation</td></tr>
<tr><td>le moral (bon / mauvais)</td><td>l'état d'esprit</td></tr>
</table>

`,
    },
    {
      title: "4.10 – Grammaire en contexte : reconnaître les temps, l'interrogation et le discours rapporté à l'oral",
      content: `<h3>Pourquoi la grammaire aide à comprendre l'oral</h3>
<p>À l'oral, une seule petite différence de son peut changer le sens d'une phrase : « elle mange » (maintenant) et « elle mangeait » (avant, habitude) ; « il a sonné » (c'est fait) et « il sonnera » (pas encore). Pour une transmission, c'est essentiel : <strong>est-ce que c'est fait, ou est-ce que c'est à faire ?</strong> Cette section vous apprend à <strong>reconnaître à l'oreille</strong> les temps, les questions et le discours rapporté.</p>

<h3>1. Reconnaître les temps à l'oral</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Temps</th><th>Indice sonore</th><th>Exemple entendu</th><th>Sens pour la transmission</th></tr>
<tr><td>Présent</td><td>verbe seul : « elle dort », « il boit »</td><td>« Elle dort encore. »</td><td>situation actuelle</td></tr>
<tr><td>Passé composé</td><td>« a / ai / as / ont » ou « est / suis / sont » + participe (« mangé », « dormi », « pris », « tombé »)</td><td>« Il <strong>est tombé</strong> à 3 h. » / « On l'<strong>a changé</strong>. »</td><td>action terminée, événement</td></tr>
<tr><td>Imparfait</td><td>terminaison sonore [ɛ] : « -ait », « -ais » ; « -ions », « -iez »</td><td>« Elle <strong>disait</strong> qu'elle <strong>avait</strong> froid. »</td><td>description, état, habitude dans le passé</td></tr>
<tr><td>Futur proche</td><td>« va / vais / vont » + infinitif</td><td>« Le médecin <strong>va passer</strong>. »</td><td>action future proche, prévue</td></tr>
<tr><td>Futur simple</td><td>son [ʁa], [ʁe], [ʁɔ̃] : « -ra », « -rai », « -ront »</td><td>« Sa fille <strong>viendra</strong> à 15 h. »</td><td>action future</td></tr>
<tr><td>Conditionnel</td><td>son [ʁɛ] : « -rait », « -rais »</td><td>« Il <strong>faudrait</strong> le peser. » / « Vous <strong>pourriez</strong>… ? »</td><td>conseil, demande polie, hypothèse</td></tr>
</table>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Paires difficiles</strong> : « je mange » / « j'ai mangé » / « je mangeais » (écoutez le « j'ai » du début et le son é ou è de la fin) ; « il viendra » (futur) / « il viendrait » (conditionnel, souvent une incertitude). Aidez-vous des marqueurs de temps : « hier », « cette nuit » (passé) ; « demain », « la semaine prochaine » (futur). « Tout à l'heure » peut être passé ou futur : c'est le temps du verbe qui décide.</p>
</div>

<h4>Exercice 1 – Fait ou à faire ?</h4>
<p>Le formateur lit les phrases. Pour chacune, dites : FAIT (passé), EN COURS (présent), À FAIRE (futur ou consigne).</p>
<ol>
<li>« L'infirmière a regardé son genou. »</li>
<li>« Il faudra surveiller la marche. »</li>
<li>« Sa fille viendra vers 15 h. »</li>
<li>« On a changé les draps. »</li>
<li>« Elle dort encore. »</li>
<li>« Le kiné va passer à 11 h. »</li>
<li>« Il refusait toujours la douche le soir. »</li>
<li>« Je vais prévenir Mme Royer. »</li>
</ol>
<p><strong>Corrigé</strong> : 1. FAIT – 2. À FAIRE – 3. À FAIRE – 4. FAIT – 5. EN COURS – 6. À FAIRE – 7. FAIT (habitude passée : imparfait) – 8. À FAIRE.</p>

<h3>2. Reconnaître une question à l'oral</h3>
<p>En français, il existe trois façons principales de poser une question. Toutes les trois sont fréquentes, et il faut les reconnaître.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Forme</th><th>Exemple</th><th>Registre</th><th>Comment la reconnaître ?</th></tr>
<tr><td>Intonation montante</td><td>« Elle a mangé ? »</td><td>courant / familier, très fréquent à l'oral</td><td>la voix monte à la fin ; même ordre des mots qu'une affirmation</td></tr>
<tr><td>Est-ce que</td><td>« Est-ce qu'elle a mangé ? »</td><td>courant</td><td>« est-ce que » au début (prononcé [ɛskə])</td></tr>
<tr><td>Inversion</td><td>« A-t-elle mangé ? »</td><td>soutenu</td><td>verbe avant le sujet, souvent avec « -t- »</td></tr>
</table>
<p>Avec un mot interrogatif : « Vous arrivez <strong>quand</strong> ? » (familier) / « <strong>Quand est-ce que</strong> vous arrivez ? » (courant) / « <strong>Quand</strong> arrivez-vous ? » (soutenu).</p>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Piège de l'intonation</strong> : « Elle a mangé. » (affirmation, voix qui descend) et « Elle a mangé ? » (question, voix qui monte) ont exactement les mêmes mots. Seule la mélodie change. Si vous hésitez, répondez par une question : « Vous me demandez si elle a mangé ? »</p>
</div>
<h4>Exercice 2 – Question ou affirmation ?</h4>
<p>Le formateur lit avec l'intonation. a) « Sa fille a appelé ? » b) « Sa fille a appelé. » c) « Le médecin passe demain ? » d) « Est-ce que vous pouvez m'aider ? » e) « Pourriez-vous me rappeler ? »</p>
<p><strong>Corrigé</strong> : a) question (intonation montante) ; b) affirmation ; c) question ; d) question (est-ce que) ; e) question (inversion, registre soutenu).</p>
<h3>3. Le discours rapporté : il dit que…, elle demande si…</h3>
<p>Dans une transmission, on rapporte souvent ce que quelqu'un a dit : un résident, une famille, un médecin. Il faut reconnaître ces structures pour savoir <strong>qui a dit quoi</strong>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Discours direct</th><th>Discours rapporté</th><th>Règle</th></tr>
<tr><td>Mme Lefèvre : « J'ai mal au genou. »</td><td>Elle dit <strong>qu'</strong>elle a mal au genou.</td><td>affirmation → dire <strong>que</strong></td></tr>
<tr><td>Mme Benali : « Est-ce que Joseph peut venir plus tôt ? »</td><td>Elle demande <strong>si</strong> Joseph peut venir plus tôt.</td><td>question oui/non → demander <strong>si</strong></td></tr>
<tr><td>Le médecin : « Quand est-ce qu'elle a eu mal ? »</td><td>Il demande <strong>quand</strong> elle a eu mal.</td><td>question avec mot interrogatif → on garde le mot</td></tr>
<tr><td>M. Benali : « Qu'est-ce que vous faites ? »</td><td>Il demande <strong>ce que</strong> nous faisons.</td><td>« qu'est-ce que » → <strong>ce que</strong></td></tr>
<tr><td>Mme Royer : « Prévenez-moi ! »</td><td>Elle demande <strong>de</strong> la prévenir.</td><td>impératif → demander / dire <strong>de</strong> + infinitif</td></tr>
</table>
<p><strong>Au passé</strong> : quand le verbe introducteur est au passé (« il a dit », « elle a demandé »), le temps change souvent : présent → imparfait ; passé composé → plus-que-parfait ; futur → conditionnel.</p>
<ul>
<li>« J'ai froid. » → Elle <strong>a dit</strong> qu'elle <strong>avait</strong> froid.</li>
<li>« Je suis tombé. » → Il <strong>a dit</strong> qu'il <strong>était tombé</strong>.</li>
<li>« Je viendrai à 15 h. » → Sa fille <strong>a dit</strong> qu'elle <strong>viendrait</strong> à 15 h.</li>
</ul>
<h4>Exercice 3 – Qui a dit quoi ?</h4>
<p>Script : « Ce matin, M. Benali m'a dit qu'il avait la tête qui tournait. Sa fille a appelé et a demandé si on avait remarqué quelque chose. Ma responsable m'a dit de tout noter dans le cahier de liaison. »</p>
<p>Questions : a) Qui avait la tête qui tournait ? b) Qu'a demandé la fille ? c) Quelle consigne a donnée la responsable ?</p>
<p><strong>Corrigé</strong> : a) M. Benali. b) Si on avait remarqué quelque chose (= si les intervenants avaient observé des signes). c) De tout noter dans le cahier de liaison.</p>
`,
    },
    {
      title: "4.11 – Quiz corrigé type E4 : compréhension orale",
      content: `<h3>Consignes du quiz</h3>
<p>Ce quiz reprend le <strong>format de l'épreuve E4</strong> : des questions à choix multiple réparties en <strong>4 sections</strong>, avec <strong>une seule réponse exacte</strong> par question. Ici, il y a 22 questions (l'épreuve réelle en compte 50, en 1 heure). Le formateur lit chaque script <strong>deux fois</strong> ; sur la plateforme, vous pouvez écouter l'enregistrement deux fois. Lisez les questions avant l'écoute.</p>

<h3>Section 1 – Transmissions et consignes</h3>
<p><strong>Script 1</strong> : « La 18, M. Rousseau : il a bien dormi, mais il a refusé son petit-déjeuner. Il dit qu'il a mal au ventre depuis hier soir. L'infirmière est prévenue, elle passe à 9 h. »</p>
<ol>
<li>Comment M. Rousseau a-t-il dormi ? a) mal – b) bien – c) il ne s'est pas couché – d) on ne sait pas.</li>
<li>Depuis quand a-t-il mal au ventre ? a) depuis ce matin – b) depuis hier midi – c) depuis hier soir – d) depuis trois jours.</li>
<li>Qui passera à 9 h ? a) le médecin – b) l'infirmière – c) sa fille – d) le cadre.</li>
</ol>
<p><strong>Script 2</strong> : « Karim, tu peux descendre Mme Garcia à l'animation à 14 h 30 ? Pas 14 h, hein, l'atelier a été décalé d'une demi-heure. Et tu n'oublies pas ses lunettes. »</p>
<ol start="4">
<li>À quelle heure Karim doit-il descendre Mme Garcia ? a) 14 h – b) 14 h 15 – c) 14 h 30 – d) 15 h.</li>
<li>Qu'est-ce qu'il ne doit pas oublier ? a) son gilet – b) ses lunettes – c) son déambulateur – d) son sac.</li>
</ol>
<p><strong>Script 3</strong> : « Attention pour tout le monde : à partir de demain, les visites se font de 11 h à 19 h, et plus de 12 h à 18 h. Vous informez les familles qui appellent. »</p>
<ol start="6">
<li>Quels sont les nouveaux horaires de visite ? a) 12 h – 18 h – b) 11 h – 19 h – c) 11 h – 18 h – d) 12 h – 19 h.</li>
<li>Que doivent faire les professionnels ? a) afficher les horaires – b) appeler toutes les familles – c) informer les familles qui appellent – d) rien.</li>
</ol>

<h3>Section 2 – Téléphone et messages</h3>
<p><strong>Script 4</strong> : « Bonjour, ici le cabinet de radiologie. J'appelle pour M. Benali. Son examen de mercredi 14 h est avancé au mercredi 10 h 15. Merci de rappeler pour confirmer au 01 45 67 30 82. »</p>
<ol start="8">
<li>Qui appelle ? a) l'hôpital – b) un cabinet de radiologie – c) le médecin traitant – d) la pharmacie.</li>
<li>Quelle est la nouvelle heure de l'examen ? a) 14 h – b) 10 h – c) 10 h 15 – d) 14 h 15.</li>
<li>Le changement concerne : a) le jour – b) l'heure – c) le jour et l'heure – d) le lieu.</li>
<li>Que demande la personne ? a) d'envoyer un courrier – b) de rappeler pour confirmer – c) de venir plus tôt – d) d'annuler.</li>
</ol>
<p><strong>Script 5</strong> : « Bonjour, c'est M. Lefort, le voisin de Mme Petit. Je voulais vous dire qu'elle n'a pas ouvert ses volets ce matin, et d'habitude elle les ouvre à 8 h. Je suis un peu inquiet. »</p>
<ol start="12">
<li>Qui appelle ? a) le fils de Mme Petit – b) son voisin – c) son médecin – d) son aide à domicile.</li>
<li>Pourquoi appelle-t-il ? a) Mme Petit a fait du bruit – b) Mme Petit n'a pas ouvert ses volets comme d'habitude – c) Mme Petit l'a appelé – d) il veut un rendez-vous.</li>
<li>Quelle est la réaction professionnelle adaptée de la personne qui reçoit l'appel ? a) attendre le lendemain – b) noter et transmettre immédiatement à la responsable pour qu'une vérification soit organisée – c) dire au voisin de ne pas s'inquiéter – d) raccrocher.</li>
</ol>

<h3>Section 3 – Réunion et visio</h3>
<p><strong>Script 6</strong> : « Bon, je résume : Amina propose à M. Diallo l'atelier mémoire le vendredi. Mme Colin le reçoit en entretien jeudi. Et on refait le point dans un mois. Quelqu'un veut ajouter quelque chose ? — Oui, pardon de vous couper, mais l'atelier mémoire, c'est le jeudi maintenant, plus le vendredi. — Ah, merci, on corrige : le jeudi. »</p>
<ol start="15">
<li>Quel jour a lieu l'atelier mémoire ? a) lundi – b) mercredi – c) jeudi – d) vendredi.</li>
<li>Qui reçoit M. Diallo en entretien ? a) Amina – b) Mme Colin – c) M. Garnier – d) Mme Royer.</li>
<li>Quand fait-on le prochain point ? a) dans une semaine – b) dans quinze jours – c) dans un mois – d) dans trois mois.</li>
</ol>
<h3>Section 4 – Comprendre l'usager, registres et accents</h3>
<p><strong>Script 9</strong> : « Oh, c'est rien… Ça me lance un peu dans le dos depuis ce matin. Mais je ne veux pas vous embêter, vous avez du travail. »</p>
<ol start="18">
<li>Que ressent la personne ? a) de la joie – b) une douleur au dos – c) de la colère – d) de l'ennui.</li>
<li>Que montre « Je ne veux pas vous embêter » ? a) elle est en colère – b) elle n'ose pas demander de l'aide – c) elle veut être seule – d) elle n'a pas mal.</li>
</ol>
<p><strong>Script 10</strong> : « J'en ai ras-le-bol ! Ça fait trois fois que je sonne et personne vient ! »</p>
<ol start="20">
<li>Quelle émotion exprime la personne ? a) la tristesse – b) la peur – c) la colère / l'exaspération – d) le soulagement.</li>
<li>Que signifie « personne vient » ? a) quelqu'un est venu – b) personne n'est venu – c) une personne vient – d) tout le monde est venu.</li>
</ol>
<p><strong>Script 12</strong> (une collègue parle vite) : « Chais pas si t'as vu, mais y'a la 12 qu'a pas touché à son plateau. »</p>
<ol start="22">
<li>Quelle est l'information ? a) la résidente de la 12 a tout mangé – b) la résidente de la 12 n'a pas mangé – c) le plateau de la 12 n'est pas arrivé – d) la collègue ne sait pas où est la 12.</li>
</ol>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>N°</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>b</td><td>« Il a bien dormi, mais… » : « mais » introduit le problème qui suit.</td></tr>
<tr><td>2</td><td>c</td><td>« Depuis hier soir. »</td></tr>
<tr><td>3</td><td>b</td><td>« L'infirmière est prévenue, elle passe à 9 h. »</td></tr>
<tr><td>4</td><td>c</td><td>« Pas 14 h… décalé d'une demi-heure » : 14 h 30. Piège : 14 h est l'ancienne heure.</td></tr>
<tr><td>5</td><td>b</td><td>« Tu n'oublies pas ses lunettes. »</td></tr>
<tr><td>6</td><td>b</td><td>« De 11 h à 19 h, et plus de 12 h à 18 h » : « et plus » = et non plus ; 12 h – 18 h sont les anciens horaires.</td></tr>
<tr><td>7</td><td>c</td><td>« Vous informez les familles qui appellent. »</td></tr>
<tr><td>8</td><td>b</td><td>« Ici le cabinet de radiologie. »</td></tr>
<tr><td>9</td><td>c</td><td>« Avancé au mercredi 10 h 15. »</td></tr>
<tr><td>10</td><td>b</td><td>Le jour reste mercredi, seule l'heure change.</td></tr>
<tr><td>11</td><td>b</td><td>« Merci de rappeler pour confirmer. »</td></tr>
<tr><td>12</td><td>b</td><td>« M. Lefort, le voisin de Mme Petit. »</td></tr>
<tr><td>13</td><td>b</td><td>Changement d'habitude : « d'habitude elle les ouvre à 8 h ».</td></tr>
<tr><td>14</td><td>b</td><td>Un changement d'habitude chez une personne âgée seule peut être un signe d'alerte : on note et on transmet sans attendre ; la responsable organise la vérification selon la procédure.</td></tr>
<tr><td>15</td><td>c</td><td>Correction en fin de réunion : « c'est le jeudi maintenant, plus le vendredi ». L'information correcte est la dernière.</td></tr>
<tr><td>16</td><td>b</td><td>« Mme Colin le reçoit en entretien jeudi. »</td></tr>
<tr><td>17</td><td>c</td><td>« On refait le point dans un mois. »</td></tr>
<tr><td>18</td><td>b</td><td>« Ça me lance un peu dans le dos » ; « c'est rien » minimise la douleur.</td></tr>
<tr><td>19</td><td>b</td><td>La personne n'ose pas demander ; il faut la rassurer et transmettre la douleur.</td></tr>
<tr><td>20</td><td>c</td><td>« J'en ai ras-le-bol » (familier) = j'en ai assez, exaspération.</td></tr>
<tr><td>21</td><td>b</td><td>Négation sans « ne » : « personne (ne) vient ».</td></tr>
<tr><td>22</td><td>b</td><td>« Chais pas » = je ne sais pas ; « qu'a pas touché à son plateau » = qui n'a pas touché à son plateau = n'a pas mangé.</td></tr>
</table>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Les 5 pièges les plus fréquents</strong> : 1) l'ancienne information (« plus », « au lieu de », « décalé ») ; 2) la correction (« non, pardon… ») ; 3) les chiffres proches (2/12, 13/30, inversion de chiffres) ; 4) la négation sans « ne » ; 5) le mot entendu dans le script mais pour une autre personne ou une autre situation.</p>
</div>`,
    },
    {
      title: "4.12 – Cas pratique corrigé : l'appel de Mme Nadia Benali et la relève",
      content: `<h3>La situation</h3>
<p>Vous êtes <strong>Joseph</strong>, aide à domicile chez Domicile Services Est. Il est 12 h 10 ; vous avez terminé votre intervention du matin chez M. Rachid Benali (79 ans, diabétique, vit seul) et vous êtes passé à l'agence. La responsable de secteur, <strong>Mme Lambert</strong>, est en réunion jusqu'à 13 h. On vous demande de décrocher le téléphone de l'accueil : c'est Mme Nadia Benali.</p>
<p><strong>Votre mission</strong> : comprendre l'appel, noter, vérifier, dire à qui transmettre, puis faire une transmission orale claire à Mme Lambert à 13 h.</p>

<h3>Partie 1 – Le script de l'appel</h3>
<p><em>Script long, à lire par deux personnes (formateur + apprenant) à vitesse normale. Mme Benali parle vite au début car elle est inquiète.</em></p>
<blockquote>
<p><strong>Joseph</strong> : Domicile Services Est, Joseph à l'appareil, bonjour.</p>
<p><strong>Mme Benali</strong> : Ah, Joseph, c'est vous ! Bonjour, c'est Nadia Benali, la fille de Rachid Benali. Je suis contente de tomber sur vous. Bon, voilà, j'ai plusieurs choses à vous dire, je suis un peu stressée, excusez-moi.</p>
<p><strong>Joseph</strong> : Bonjour Madame Benali. Pas de souci, prenez votre temps, je note tout.</p>
<p><strong>Mme Benali</strong> : Alors, d'abord, j'ai appelé mon père à 11 heures, comme tous les jours, et il m'a dit qu'il avait encore eu la tête qui tournait ce matin, après votre départ. Il m'a dit aussi qu'il avait transpiré. Il ne vous a rien dit ?</p>
<p><strong>Joseph</strong> : Ce matin, il m'a dit qu'il était un peu fatigué. Je l'ai noté dans le cahier de liaison. Il ne m'a pas parlé de vertiges ce matin. Vous me dites que c'était après mon départ, donc après 10 h ?</p>
<p><strong>Mme Benali</strong> : Oui, vers 10 h 30, il m'a dit. Bon, j'ai appelé le cabinet du docteur Morel, la secrétaire m'a dit que le docteur passerait le voir demain matin, à domicile, vers 9 h. Mais demain, vous venez à 8 h 30, c'est ça ?</p>
<p><strong>Joseph</strong> : Oui, demain je viens à 8 h 30, comme d'habitude.</p>
<p><strong>Mme Benali</strong> : Alors est-ce que vous pourriez rester un peu plus longtemps, jusqu'à l'arrivée du médecin ? Parce que moi, je travaille, je ne peux pas être là avant midi. Et mon père, quand il est seul avec le médecin, il oublie la moitié de ce qu'on lui dit.</p>
<p><strong>Joseph</strong> : Je comprends. Je ne peux pas vous répondre tout de suite, parce que ça dépend de mon planning : c'est ma responsable, Mme Lambert, qui décide. Elle est en réunion jusqu'à 13 h. Je lui transmets votre demande dès qu'elle sort.</p>
<p><strong>Mme Benali</strong> : D'accord. Ensuite, deuxième chose : le rendez-vous chez le diabétologue, le mardi 9, finalement, ce n'est plus à 9 h 40. Ils ont appelé, c'est décalé à 11 h 20, toujours le mardi 9. Donc vous n'avez plus besoin de venir à 7 h 45, vous pouvez venir à l'heure normale, 8 h 30.</p>
<p><strong>Joseph</strong> : D'accord, je note : rendez-vous diabétologue mardi 9, à 11 h 20 au lieu de 9 h 40, donc intervention à 8 h 30 comme d'habitude, plus à 7 h 45.</p>
<p><strong>Mme Benali</strong> : Exactement. Et troisième chose, plus pratique : la pharmacie a changé de fournisseur pour ses bandelettes, la boîte est différente, verte au lieu de bleue. Ne vous inquiétez pas si vous la voyez dans la cuisine. Bon, c'est l'infirmière qui s'en occupe, mais je préfère vous le dire.</p>
<p><strong>Joseph</strong> : C'est noté, boîte verte au lieu de bleue. Merci de l'information.</p>
<p><strong>Mme Benali</strong> : Et pour me rappeler, vous avez mon numéro ? Je change de portable cette semaine. Le nouveau, c'est le 07 62 18 45 93.</p>
<p><strong>Joseph</strong> : Je répète : 07 62 18 45 93.</p>
<p><strong>Mme Benali</strong> : Non, pardon : 07 62 18 45 39. Trente-neuf à la fin.</p>
<p><strong>Joseph</strong> : D'accord : 07 62 18 45 39. Trente-neuf à la fin. Je récapitule, Madame Benali, si j'ai bien compris : un, votre père a eu des vertiges et a transpiré vers 10 h 30 ce matin, après mon départ ; deux, le Dr Morel passe demain à domicile vers 9 h, et vous demandez si je peux rester jusqu'à son arrivée : je transmets cette demande à Mme Lambert, c'est elle qui vous répondra ; trois, le rendez-vous chez le diabétologue est mardi 9 à 11 h 20, donc je viens à 8 h 30 ; quatre, les bandelettes sont maintenant dans une boîte verte ; et votre nouveau numéro est le 07 62 18 45 39. C'est bien ça ?</p>
<p><strong>Mme Benali</strong> : C'est parfait. Merci, Joseph, ça me rassure.</p>
<p><strong>Joseph</strong> : Je vous en prie. Et si votre père ne se sent pas bien aujourd'hui, n'hésitez pas à appeler son médecin ou, en cas d'urgence, les secours. Mme Lambert vous rappelle cet après-midi. Au revoir, Madame Benali.</p>
</blockquote>

<h3>Partie 2 – Les notes de Joseph (corrigé)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Notes</th></tr>
<tr><td>Appel</td><td>12h10 – Mme Nadia Benali (fille de M. Rachid Benali)</td></tr>
<tr><td>Santé (!)</td><td>Tél. à son père 11h → vertiges + sueurs vers 10h30, après mon départ (10h). Ce matin : M. B. « un peu fatigué » (noté cahier liaison).</td></tr>
<tr><td>Médecin</td><td>Dr Morel à domicile dem. ~9h (prévenu par la fille)</td></tr>
<tr><td>Demande</td><td>Que je reste jusqu'à l'arrivée du Dr Morel (fille au travail jusqu'à midi ; M. B. oublie ce que dit le médecin) → ? décision Mme Lambert</td></tr>
<tr><td>Planning</td><td>RDV diabéto mardi 9 : 11h20 (≠ 9h40) → intervention 8h30 normale (plus 7h45)</td></tr>
<tr><td>Info pratique</td><td>Bandelettes : boîte verte (≠ bleue), géré par IDE</td></tr>
<tr><td>Contact</td><td>Nouveau portable : 07 62 18 45 39 (vérifié, « 39 » à la fin)</td></tr>
<tr><td>À faire</td><td>Transmettre à Mme Lambert à 13h ; elle rappelle Mme Benali cet AM</td></tr>
</table>

<h3>Partie 3 – À qui transmettre ? (corrigé)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Information</th><th>À qui ?</th><th>Pourquoi ? Quand ?</th></tr>
<tr><td>Vertiges et sueurs signalés par la fille</td><td>Mme Lambert, responsable de secteur (qui informe, selon la procédure, l'infirmière ou le service de soins de M. Benali)</td><td>Information de santé importante, à transmettre <strong>dès 13 h</strong>, en priorité. Si la situation paraissait urgente (malaise en cours), il faudrait appeler les secours sans attendre.</td></tr>
<tr><td>Demande de rester jusqu'à l'arrivée du médecin</td><td>Mme Lambert</td><td>Elle seule peut modifier le planning et répondre à la famille.</td></tr>
<tr><td>Nouvel horaire du rendez-vous et retour à 8 h 30</td><td>Mme Lambert / planning</td><td>Modifier le planning du mardi 9 (annuler le 7 h 45).</td></tr>
<tr><td>Nouveau numéro de Mme Benali</td><td>Mme Lambert / dossier de l'usager</td><td>Mettre à jour les coordonnées de la famille.</td></tr>
<tr><td>Boîte de bandelettes verte</td><td>Cahier de liaison (pour information)</td><td>Information utile aux intervenants ; l'infirmière gère.</td></tr>
</table>

<h3>Partie 4 – La transmission orale à Mme Lambert (13 h)</h3>
<p><em>Modèle de transmission à dire en moins de deux minutes. Remarquez l'ordre : d'abord le plus important (la santé), puis les demandes, puis le planning, puis les informations pratiques.</em></p>
<blockquote>
<p><strong>Joseph</strong> : Madame Lambert, j'ai pris un appel de Mme Nadia Benali à 12 h 10. Quatre points. D'abord, le plus important : M. Benali a dit à sa fille qu'il avait eu des vertiges et qu'il avait transpiré vers 10 h 30, après mon passage. Ce matin, il m'avait seulement dit qu'il était un peu fatigué, je l'ai noté dans le cahier de liaison. Sa fille a prévenu le Dr Morel, qui passera demain matin à domicile vers 9 h.</p>
<p>Deuxièmement, Mme Benali demande si je peux rester demain jusqu'à l'arrivée du médecin, parce qu'elle travaille et que son père oublie ce que lui dit le médecin. Je lui ai dit que c'était vous qui décidiez et que vous la rappelleriez cet après-midi.</p>
<p>Troisièmement, le rendez-vous chez le diabétologue du mardi 9 est décalé à 11 h 20. Donc mon intervention redevient à 8 h 30, il faut annuler le 7 h 45.</p>
<p>Enfin, son nouveau numéro de portable : 07 62 18 45 39, je l'ai fait confirmer. Et pour information, les bandelettes sont maintenant dans une boîte verte, c'est l'infirmière qui gère.</p>
<p><strong>Mme Lambert</strong> : Merci Joseph, c'est très clair. J'appelle le service de soins pour les vertiges, et je rappelle Mme Benali pour demain.</p>
</blockquote>

<h3>Grille d'évaluation du cas pratique</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Indicateurs de réussite</th><th>Points</th></tr>
<tr><td>Compréhension des informations essentielles</td><td>Les 4 points de l'appel sont identifiés (santé, demande, rendez-vous, bandelettes)</td><td>/ 4</td></tr>
<tr><td>Précision des détails</td><td>Heures (10 h 30, 9 h, 11 h 20, 8 h 30), date (mardi 9), numéro exact (…45 39)</td><td>/ 4</td></tr>
<tr><td>Vérification</td><td>Reformulation, répétition du numéro, correction prise en compte</td><td>/ 3</td></tr>
<tr><td>Respect du rôle</td><td>Pas de promesse sur le planning, pas d'avis médical, orientation vers le médecin / les secours si besoin</td><td>/ 3</td></tr>
<tr><td>Transmission</td><td>Bon destinataire, information de santé en premier, transmission rapide (13 h)</td><td>/ 3</td></tr>
<tr><td>Clarté de la transmission orale</td><td>Plan annoncé, connecteurs (d'abord, deuxièmement, enfin), phrases courtes</td><td>/ 3</td></tr>
<tr><td colspan="2"><strong>Total</strong></td><td><strong>/ 20</strong></td></tr>
</table>
`,
    },
  ],
};
