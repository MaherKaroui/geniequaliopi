import type { CourseChapter } from "../courseContent";

const ENC = `<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">`;
const TAB = `<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">`;

/** Support de cours « Communiquer en français dans les secteurs du social et du médico-social (niveau B1) (RS6674) » — chapitre 2 (module 2). */
export const FLE6674_CHAPITRE_2: CourseChapter = {
  title: "Chapitre 2 – Écrire au travail : transmissions, messages, rendez-vous et comptes rendus",
  description:
    "Module 2 (4 h) : rédiger des écrits professionnels clairs, factuels et respectueux du secret dans le social et le médico-social, planifier un rendez-vous par écrit et retranscrire une information à caractère social. Ce chapitre prépare directement l'épreuve E2 (expression écrite) et l'épreuve E3 (champ lexical et grammaire) de la certification RS6674.",
  sections: [
    {
      title: "2.1 – Présentation du module : objectifs, niveau B1 et lien avec l'épreuve E2",
      content: `<h3>Le fil rouge du module</h3>
<p>Comme dans le chapitre 1, nous suivons des personnages et des lieux <strong>entièrement fictifs</strong>, inventés pour la formation :</p>
<ul>
<li><strong>La Résidence « Les Glycines »</strong>, un EHPAD fictif situé à Montreuil, où travaille <strong>Amina</strong>, accompagnante éducative et sociale (AES), arrivée en France il y a trois ans ;</li>
<li><strong>« Domicile Services Est »</strong>, un service d'aide à domicile fictif, qui emploie <strong>Joseph</strong>, aide à domicile ;</li>
<li><strong>Mme Madeleine Lefèvre</strong>, 87 ans, résidente de la chambre 12 aux Glycines ;</li>
<li><strong>M. Rachid Benali</strong>, 79 ans, diabétique, aidé à domicile par Joseph, et sa fille <strong>Mme Nadia Benali</strong> ;</li>
<li><strong>Mme Royer</strong>, infirmière coordinatrice ; <strong>M. Garnier</strong>, cadre de santé ; <strong>Mme Colin</strong>, psychologue.</li>
</ul>
<p>Toutes les situations, tous les noms et tous les écrits de ce chapitre sont des exemples pédagogiques. Ils ne décrivent aucune personne ni aucun organisme réel.</p>

<h3>Objectifs du module</h3>
<p>À la fin de ce module de 4 heures, vous serez capable de :</p>
<ol>
<li><strong>rédiger des comptes rendus, des écrits et des messages professionnels</strong> avec le vocabulaire du secteur social et médico-social (transmission ciblée, cahier de liaison, compte rendu d'intervention, fiche d'événement indésirable, courriel, SMS professionnel) ;</li>
<li><strong>planifier ou gérer un rendez-vous</strong> de patient ou d'usager par écrit : proposer, fixer, confirmer, déplacer ou annuler un rendez-vous ;</li>
<li><strong>retranscrire des informations à caractère social</strong> : mettre par écrit, de manière fidèle et organisée, ce qu'une personne ou une famille a dit lors d'un entretien ou d'un appel ;</li>
<li><strong>utiliser le champ lexical et la grammaire du secteur</strong> : temps du passé, accords, connecteurs, ponctuation, orthographe des mots fréquents.</li>
</ol>

<h3>Ce que dit le CECRL : la production écrite au niveau B1</h3>
<p>Le Cadre européen commun de référence pour les langues (CECRL) décrit ce qu'une personne sait faire à chaque niveau. Vous entrez en formation avec un niveau A2 et vous visez le niveau B1. Voici la différence, résumée simplement pour la production écrite :</p>
${TAB}
<tr><th>Niveau A2 (point de départ)</th><th>Niveau B1 (objectif)</th></tr>
<tr><td>J'écris des notes et des messages simples et courts sur des sujets qui concernent des besoins immédiats.</td><td>J'écris un texte simple et cohérent sur des sujets familiers ou qui concernent mon travail.</td></tr>
<tr><td>Je relie des phrases simples avec « et », « mais », « parce que ».</td><td>J'enchaîne une suite d'éléments courts dans un discours organisé, avec des connecteurs variés (d'abord, ensuite, cependant, donc, c'est pourquoi…).</td></tr>
<tr><td>Je décris un événement en quelques phrases très simples.</td><td>Je raconte un événement, je décris une expérience et je rapporte des faits avec une précision suffisante.</td></tr>
<tr><td>Je fais des erreurs fréquentes qui peuvent gêner la compréhension.</td><td>Je fais encore des erreurs, mais le sens reste clair. Je maîtrise les structures courantes.</td></tr>
</table>
${ENC}<strong>À retenir :</strong> au niveau B1, on ne vous demande pas d'écrire « comme un écrivain ». On vous demande d'écrire un texte <strong>compréhensible du premier coup</strong> par un collègue, une cadre ou une famille, organisé en paragraphes, avec des informations exactes et des phrases correctes dans la majorité des cas.</div>

<h3>Le lien avec la certification : l'épreuve E2 (et E3)</h3>
<p>La certification RS6674 évalue quatre compétences. Ce module prépare principalement la <strong>compétence C2 : expression écrite</strong>, évaluée par deux épreuves :</p>
<ul>
<li><strong>Épreuve E2 – expression écrite (1 h)</strong> :
<ul>
<li><strong>Section A : planification d'un rendez-vous</strong>, en <strong>80 mots minimum</strong>. Vous devez par exemple écrire un message pour proposer, confirmer ou déplacer un rendez-vous pour un usager ou un patient.</li>
<li><strong>Section B : retranscription</strong>, en <strong>200 mots minimum</strong>. Vous devez mettre par écrit, de manière organisée, des informations à caractère social (par exemple, ce qu'une famille a expliqué lors d'un entretien).</li>
</ul></li>
<li><strong>Épreuve E3 – champ lexical et grammaire</strong> : un QCM de 4 sections, 40 questions, en 30 minutes, avec un seuil de réussite de 80 %. Les points de grammaire et de vocabulaire travaillés dans ce chapitre (passé composé, imparfait, accords, homophones, connecteurs, vocabulaire de l'écrit professionnel) y sont directement utiles. Le module 3 complètera cette préparation.</li>
</ul>
${ENC}<strong>Conseil pour l'épreuve E2 :</strong> une heure pour deux textes, c'est suffisant si vous êtes organisé. Une répartition raisonnable : environ 20 minutes pour la section A (lecture de la consigne, plan, rédaction, relecture) et environ 35 minutes pour la section B, en gardant 5 minutes à la fin pour compter les mots et relire l'orthographe. Ne dépassez jamais le temps sur la section A au détriment de la section B, qui demande un texte plus long.</div>

`,
    },
    {
      title: "2.2 – Les règles d'un écrit professionnel : objectivité, faits et secret professionnel",
      content: `<h3>1. Les caractéristiques d'un écrit professionnel</h3>
<p>Un écrit professionnel dans le social ou le médico-social a toujours un <strong>destinataire</strong> (un collègue, une équipe, une cadre, un médecin, une famille) et un <strong>but</strong> (informer, alerter, demander, organiser, garder une trace). Il doit avoir les qualités suivantes :</p>
${TAB}
<tr><th>Qualité</th><th>Ce que cela veut dire</th><th>Exemple correct</th></tr>
<tr><td><strong>Objectif</strong></td><td>On décrit la réalité sans donner son avis personnel, sans émotion, sans jugement.</td><td>« Mme Lefèvre a refusé son petit-déjeuner à 8 h. »</td></tr>
<tr><td><strong>Factuel</strong></td><td>On écrit ce qu'on a vu, entendu, constaté, mesuré. Si on rapporte une parole, on le signale.</td><td>« M. Benali dit : "Je n'ai pas faim." »</td></tr>
<tr><td><strong>Daté</strong></td><td>Date et heure de l'observation (et pas seulement de l'écriture).</td><td>« Le 14/03, à 6 h 10… »</td></tr>
<tr><td><strong>Signé</strong></td><td>Nom, prénom et fonction de la personne qui écrit (ou identifiant dans le logiciel).</td><td>« Amina D., AES »</td></tr>
<tr><td><strong>Lisible</strong></td><td>Écriture claire, phrases courtes, abréviations connues de tous, pas d'abréviations personnelles.</td><td>« T° : 37,2 °C » (abréviation usuelle) et non « tt ok pr mme L »</td></tr>
<tr><td><strong>Respectueux</strong></td><td>On parle de la personne avec respect : « Mme », « M. », son nom ; jamais de surnom, jamais de moquerie.</td><td>« M. Benali » et non « le papy » ou « le diabétique »</td></tr>
</table>
${ENC}<strong>Règle d'or :</strong> écrivez toujours comme si la personne accompagnée, sa famille ou un juge pouvait lire votre texte. En effet, la personne accompagnée a le droit d'accéder aux informations qui la concernent (CASF, art. L311-3). Un écrit respectueux et factuel ne pose jamais de problème.</div>

<h3>2. Faits, interprétations et jugements</h3>
<p>C'est la compétence la plus importante de l'écrit professionnel. Il faut savoir distinguer trois choses :</p>
<ul>
<li><strong>Le fait</strong> : ce que j'ai vu, entendu, senti, mesuré. Tout le monde pourrait le constater. <em>« Mme Lefèvre pleure depuis 10 minutes. »</em></li>
<li><strong>L'interprétation</strong> : ce que je pense que le fait signifie. C'est une hypothèse, qui peut être fausse. <em>« Mme Lefèvre est triste parce que son fils n'est pas venu. »</em></li>
<li><strong>Le jugement</strong> : une opinion personnelle, souvent négative ou positive, sur la personne. <em>« Mme Lefèvre fait des caprices. »</em></li>
</ul>
<p>Dans un écrit professionnel, on écrit <strong>les faits</strong>. Si une interprétation semble utile, on la présente avec prudence (« semble », « paraît », « d'après ses paroles ») et on l'appuie sur des faits. On n'écrit <strong>jamais de jugement</strong>.</p>

<h4>Tableau d'exemples à transformer</h4>
<p>Lisez la phrase de gauche, identifiez le problème, puis lisez la proposition de droite.</p>
${TAB}
<tr><th>Phrase à éviter</th><th>Problème</th><th>Phrase professionnelle</th></tr>
<tr><td>Mme Lefèvre a été désagréable ce matin.</td><td>Jugement : « désagréable » est une opinion.</td><td>Ce matin, à 8 h 30, Mme Lefèvre a crié « Laissez-moi tranquille ! » quand je suis entrée dans la chambre et a refusé la toilette.</td></tr>
<tr><td>M. Benali ne fait aucun effort pour son régime.</td><td>Jugement + généralisation (« aucun »).</td><td>À 11 h, j'ai trouvé dans la cuisine de M. Benali un paquet de biscuits sucrés ouvert. M. Benali dit qu'il en a mangé « quelques-uns ».</td></tr>
<tr><td>La résidente est déprimée.</td><td>Interprétation médicale : ce n'est pas notre rôle de poser ce diagnostic.</td><td>Depuis trois jours, Mme Lefèvre reste dans sa chambre, refuse les activités et dit : « Je ne sers plus à rien. » Information transmise à Mme Royer, infirmière coordinatrice.</td></tr>
<tr><td>Elle a mal dormi, comme d'habitude.</td><td>Imprécis + généralisation.</td><td>Mme Lefèvre a sonné trois fois cette nuit (à 1 h, 3 h 20 et 4 h 45). Elle dit qu'elle n'arrive pas à dormir.</td></tr>
<tr><td>Le patient a fait une crise.</td><td>Mot vague : quelle crise ? Qu'a-t-on vu ?</td><td>À 15 h, M. Benali était agité, il parlait fort et transpirait. Il a dit qu'il se sentait « bizarre ». J'ai appelé ma responsable et suivi la procédure du service.</td></tr>
<tr><td>Mme Lefèvre a bien mangé.</td><td>« Bien » est imprécis.</td><td>Mme Lefèvre a mangé tout son plat principal et la moitié de son dessert.</td></tr>
<tr><td>Tout va bien.</td><td>Trop vague, n'apporte aucune information.</td><td>RAS (rien à signaler) sur la matinée : toilette faite, petit-déjeuner pris en totalité, Mme Lefèvre a participé à l'atelier mémoire.</td></tr>
</table>

<h3>3. Le secret professionnel et la discrétion à l'écrit</h3>
<h4>Ce que disent les textes</h4>
<ul>
<li>La <strong>loi n° 2002-2 du 2 janvier 2002</strong> rénovant l'action sociale et médico-sociale a affirmé les droits des personnes accueillies. L'<strong>article L311-3 du Code de l'action sociale et des familles (CASF)</strong> garantit notamment le respect de la dignité, de l'intégrité, de la vie privée, de l'intimité et de la sécurité de la personne, ainsi que <strong>la confidentialité des informations la concernant</strong> et l'accès à ces informations.</li>
<li>L'<strong>article L1110-4 du Code de la santé publique</strong> pose le principe du respect de la vie privée et du secret des informations concernant la personne prise en charge. Il encadre aussi l'<strong>échange et le partage d'informations entre professionnels</strong> : on partage seulement les informations <strong>strictement nécessaires</strong> à la coordination ou à la continuité des soins et de l'accompagnement, entre professionnels qui participent à la prise en charge, et la personne doit en être informée (elle peut s'y opposer dans les conditions prévues par la loi).</li>
<li>L'<strong>article 226-13 du Code pénal</strong> punit la révélation d'une information à caractère secret par une personne qui en est dépositaire par son état, sa profession, sa fonction ou une mission temporaire. L'<strong>article 226-14</strong> prévoit les cas où la loi autorise ou impose de lever le secret, en particulier pour signaler des maltraitances ou des violences.</li>
<li>Le <strong>RGPD (règlement (UE) 2016/679)</strong> protège les données personnelles. Les données de santé font partie des données dites « sensibles ». Les principes à retenir pour votre pratique : on collecte et on écrit seulement les données <strong>nécessaires</strong> (minimisation), on les conserve dans les outils prévus par l'employeur, on les protège (mots de passe, documents rangés), et on ne les utilise pas pour autre chose.</li>
</ul>
${ENC}<strong>Le principe du « besoin d'en connaître » :</strong> avant d'écrire une information, posez-vous trois questions. <br>1) Cette information est-elle <strong>utile</strong> pour accompagner la personne ? <br>2) <strong>Qui</strong> va lire mon écrit ? <br>3) Cette personne a-t-elle <strong>besoin</strong> de cette information pour faire son travail ? <br>Si la réponse est « non » à une de ces questions, l'information ne doit pas être écrite à cet endroit.</div>

<h4>Ce qu'on écrit, ce qu'on n'écrit pas, à qui</h4>
${TAB}
<tr><th>Support</th><th>Lecteurs</th><th>On écrit</th><th>On n'écrit pas</th></tr>
<tr><td>Transmissions dans le dossier de la personne (logiciel de l'établissement)</td><td>Équipe pluriprofessionnelle autorisée</td><td>Observations utiles à l'accompagnement et aux soins, actions réalisées, résultats, alertes</td><td>Commentaires personnels, jugements, rumeurs, informations sur d'autres résidents</td></tr>
<tr><td>Cahier de liaison au domicile</td><td>Personne aidée, famille, tous les intervenants du domicile</td><td>Informations pratiques : courses, repas, rendez-vous, matériel, observations simples, consignes de l'organisation</td><td>Informations médicales détaillées, conflits familiaux, informations confidentielles que la personne ne souhaite pas partager, avis sur la famille</td></tr>
<tr><td>SMS ou messagerie personnelle</td><td>Risque de diffusion non maîtrisée</td><td>Rien de confidentiel. Utiliser seulement les outils autorisés par l'employeur.</td><td>Nom complet + information de santé, photos de la personne, adresse</td></tr>
</table>

<h3>4. Quand le secret ne doit pas empêcher d'alerter</h3>
<p>Le secret et la discrétion protègent la personne. Ils ne doivent jamais servir à cacher une situation de danger. L'<strong>article L119-1 du CASF</strong> (issu de la loi n° 2022-140 du 7 février 2022) définit la maltraitance : elle vise toute personne en situation de vulnérabilité lorsqu'un geste, une parole, une action ou un défaut d'action compromet ou porte atteinte à son développement, à ses droits, à ses besoins fondamentaux ou à sa santé, et que cette atteinte intervient dans une relation de confiance, de dépendance, de soin ou d'accompagnement. Les situations de maltraitance peuvent être ponctuelles ou durables, intentionnelles ou non.</p>
<p>Si vous observez des signes qui vous inquiètent, vous <strong>écrivez les faits</strong> (date, heure, mots exacts entre guillemets), vous <strong>alertez sans attendre</strong> votre responsable selon la procédure, et vous ne menez pas l'enquête vous-même.</p>
<p>Le <strong>3977</strong> est le numéro national d'écoute contre les maltraitances envers les personnes âgées et les adultes en situation de handicap. Il peut être utilisé par les victimes, les proches et les professionnels.</p>
${ENC}<strong>Exemple de phrase d'alerte écrite (message à la cadre) :</strong><br>« Monsieur Garnier, ce matin à 7 h 45, pendant la toilette de Mme X (chambre 8), j'ai observé un hématome bleu d'environ 5 cm sur l'avant-bras gauche. Mme X m'a dit : "Ce n'est rien, je ne veux pas en parler." J'ai prévenu Mme Royer à 7 h 55. Je reste disponible pour en parler. Amina D., AES. »</div>

`,
    },
    {
      title: "2.3 – La transmission écrite ciblée (méthode DAR : Données – Actions – Résultats)",
      content: `<h3>1. Qu'est-ce qu'une transmission ciblée ?</h3>
<p>Dans beaucoup d'établissements sanitaires et médico-sociaux, les équipes utilisent la <strong>transmission ciblée</strong>. C'est une méthode pour écrire les transmissions de manière <strong>courte, organisée et utile</strong>. Au lieu de raconter toute la journée de la personne, on écrit seulement ce qui est important, autour d'une <strong>cible</strong>.</p>
<p>La <strong>cible</strong> est le sujet de la transmission : un problème, un changement, un événement ou une préoccupation concernant la personne. Exemples de cibles : « douleur », « chute », « refus de soin », « alimentation », « sommeil », « anxiété », « visite de la famille », « comportement », « peau », « hydratation ».</p>
<p>Ensuite, on organise le texte en trois parties, avec la méthode <strong>DAR</strong> :</p>
${TAB}
<tr><th>Lettre</th><th>Partie</th><th>Question</th><th>Exemple</th></tr>
<tr><td><strong>D</strong></td><td><strong>Données</strong></td><td>Qu'est-ce que j'ai observé ? Qu'est-ce que la personne a dit ? (faits, signes, paroles)</td><td>Mme Lefèvre dit qu'elle a mal au genou droit. Elle grimace en se levant du lit.</td></tr>
<tr><td><strong>A</strong></td><td><strong>Actions</strong></td><td>Qu'est-ce que j'ai fait ? Qui ai-je prévenu ?</td><td>Je l'ai aidée à s'asseoir au fauteuil. J'ai prévenu l'infirmière, Mme Royer, à 8 h 20.</td></tr>
<tr><td><strong>R</strong></td><td><strong>Résultats</strong></td><td>Quel est l'effet de l'action ? Comment va la personne après ?</td><td>À 10 h, Mme Lefèvre dit que la douleur a diminué. Elle a marché jusqu'à la salle d'activités avec son déambulateur.</td></tr>
</table>
<p>Parfois, le résultat n'est pas encore connu au moment où l'on écrit. Dans ce cas, on écrit « Résultat à évaluer » ou « À surveiller par l'équipe suivante », et le collègue suivant complètera.</p>

<h3>2. Le modèle de la transmission ciblée</h3>
${TAB}
<tr><th>Date / heure</th><th>Cible</th><th>Données – Actions – Résultats</th><th>Signature</th></tr>
<tr><td>14/03 – 8 h 15</td><td>Douleur</td><td><strong>D :</strong> Mme Lefèvre dit : « J'ai mal au genou droit. » Elle grimace quand elle se lève et marche lentement.<br><strong>A :</strong> Installée au fauteuil, jambe allongée sur un repose-pied. Mme Royer (IDE) prévenue à 8 h 20.<br><strong>R :</strong> Mme Royer est passée à 8 h 40. À 10 h, Mme Lefèvre dit que « ça va mieux ».</td><td>Amina D., AES</td></tr>
</table>

<h3>3. Exemples commentés autour de Mme Lefèvre</h3>
<h4>Exemple 1 – Cible : alimentation</h4>
${TAB}
<tr><td><strong>13/03 – 12 h 45 – Alimentation</strong><br><strong>D :</strong> Mme Lefèvre a mangé seulement 3 cuillères de purée et a refusé la viande. Elle dit : « La viande est trop dure pour moi. »<br><strong>A :</strong> Je lui ai proposé une compote et un laitage : elle a accepté. Information notée pour la cuisine et transmise à Mme Royer (IDE) à 13 h.<br><strong>R :</strong> Compote et laitage mangés en totalité. Texture des repas à réévaluer par l'équipe soignante.<br>Amina D., AES</td></tr>
</table>
<p><strong>Commentaire :</strong> les quantités sont précises (« 3 cuillères », « en totalité »), la parole de la résidente est citée, l'action reste dans le rôle de l'AES (proposer, transmettre). La décision de modifier la texture appartient à l'équipe soignante : Amina ne la prend pas, elle la suggère.</p>

<h4>Exemple 2 – Cible : anxiété</h4>
${TAB}
<tr><td><strong>13/03 – 19 h 30 – Anxiété</strong><br><strong>D :</strong> Mme Lefèvre est sortie de sa chambre trois fois entre 19 h et 19 h 30. Elle dit : « Je dois rentrer, mon mari m'attend. » Elle tient son sac à main.<br><strong>A :</strong> Je l'ai accompagnée dans sa chambre, je me suis assise avec elle et nous avons regardé ensemble l'album photo de sa famille. J'ai informé l'infirmière de nuit à 20 h 50 lors de la relève.<br><strong>R :</strong> Mme Lefèvre s'est calmée vers 19 h 50. Elle a accepté de se coucher à 20 h 30. À surveiller cette nuit.<br>Amina D., AES</td></tr>
</table>
<p><strong>Commentaire :</strong> on ne parle pas de « démence » ou de « confusion » (ce serait une interprétation médicale) ; on décrit le comportement et les paroles. L'action est une action d'accompagnement relationnel, adaptée au rôle de l'AES. La transmission précise ce qu'il faut surveiller ensuite.</p>

<h3>4. Exercices corrigés : transformer une transmission vague en transmission ciblée</h3>
<h4>Exercice 1</h4>
<p><strong>Transmission vague :</strong> « Mme Lefèvre pas bien ce matin, elle a pas voulu se lever, j'ai laissé. »</p>
<p><strong>Informations complémentaires</strong> (ce qu'Amina a réellement observé) : à 7 h 30, Mme Lefèvre est restée au lit ; elle a dit « Je suis fatiguée, laissez-moi dormir encore un peu » ; Amina est repassée à 8 h 30 ; Mme Lefèvre a accepté de se lever et a pris son petit-déjeuner à moitié ; elle n'avait pas de fièvre selon l'infirmière qui est passée.</p>
<p><strong>Corrigé :</strong></p>
${TAB}
<tr><td><strong>15/03 – 8 h 45 – Lever / fatigue</strong><br><strong>D :</strong> À 7 h 30, Mme Lefèvre a refusé de se lever. Elle a dit : « Je suis fatiguée, laissez-moi dormir encore un peu. »<br><strong>A :</strong> J'ai respecté son souhait et je suis repassée à 8 h 30. J'ai informé Mme Royer (IDE), qui est passée la voir à 8 h 35.<br><strong>R :</strong> À 8 h 30, Mme Lefèvre a accepté de se lever. Petit-déjeuner pris à moitié. Pas de fièvre selon Mme Royer. Fatigue à surveiller dans la journée.<br>Amina D., AES</td></tr>
</table>

`,
    },
    {
      title: "2.4 – Le cahier de liaison à domicile : écrire pour la personne, la famille et les autres intervenants",
      content: `<h3>1. À quoi sert le cahier de liaison ?</h3>
<p>Au domicile, plusieurs personnes interviennent auprès de la même personne aidée, mais elles se rencontrent rarement. Chez M. Benali, par exemple, il y a :</p>
<ul>
<li><strong>Joseph</strong>, aide à domicile de « Domicile Services Est », qui vient le lundi, le mercredi et le vendredi de 9 h à 11 h (ménage, courses, préparation du repas, aide à la toilette) ;</li>
<li>un <strong>infirmier libéral</strong>, qui passe tous les matins pour les soins prescrits (dans notre exemple fictif, contrôle de la glycémie et pansement au pied) ;</li>
<li>le <strong>portage de repas</strong>, livré le soir ;</li>
<li>sa fille, <strong>Mme Nadia Benali</strong>, qui passe le week-end et téléphone souvent ;</li>
<li>la <strong>responsable de secteur</strong> du service, qui organise les plannings et fait les évaluations à domicile.</li>
</ul>
<p>Le <strong>cahier de liaison</strong> (on dit aussi « cahier de transmission » ou « classeur de liaison ») reste au domicile, dans un endroit convenu avec la personne. Chaque intervenant y écrit les informations utiles aux autres. C'est un outil de <strong>coordination</strong>, de <strong>continuité</strong> et de <strong>traçabilité</strong> : il montre ce qui a été fait, quand et par qui.</p>
${ENC}<strong>Point essentiel :</strong> le cahier de liaison appartient à l'organisation de l'aide autour de la personne, mais il est <strong>chez elle</strong>. La personne aidée peut le lire, sa famille aussi. Il faut donc écrire en pensant à <strong>tous ces lecteurs</strong> : respect, discrétion, faits, pas de jugement.</div>

<h3>2. Les erreurs fréquentes dans le cahier de liaison</h3>
${TAB}
<tr><th>Erreur</th><th>Exemple à éviter</th><th>Pourquoi c'est un problème</th><th>Version correcte</th></tr>
<tr><td>Jugement sur la personne</td><td>« M. Benali mange n'importe quoi. »</td><td>Blessant, non factuel, lu par M. Benali</td><td>« J'ai trouvé un paquet de bonbons ouvert sur la table du salon. »</td></tr>
<tr><td>Jugement sur la famille</td><td>« La fille ne fait jamais les courses. »</td><td>Conflit possible, non professionnel</td><td>« Il manque de l'eau et du pain : à prévoir. »</td></tr>
<tr><td>Information médicale détaillée</td><td>« Sa glycémie était de 2,50 ce matin, il va finir à l'hôpital. »</td><td>Ce n'est pas votre rôle d'interpréter ; propos alarmant</td><td>Signaler l'observation à la responsable ; l'infirmier note ses propres informations</td></tr>
<tr><td>Abréviations personnelles</td><td>« Mén. fait, crs ok, rep. frig. »</td><td>Illisible pour les autres</td><td>« Ménage fait. Courses faites. Repas au réfrigérateur. »</td></tr>
<tr><td>Oubli de l'argent</td><td>« Courses faites. »</td><td>Pas de traçabilité, risque de soupçon</td><td>Somme reçue / dépensée / rendue + ticket</td></tr>
<tr><td>Alerte seulement écrite</td><td>« Il est tombé hier soir d'après lui. »</td><td>Personne ne lira peut-être avant demain</td><td>Appeler la responsable immédiatement, puis écrire</td></tr>
<tr><td>Message agressif à un collègue</td><td>« Encore une fois, la vaisselle n'a pas été faite !!! »</td><td>Conflit, manque de professionnalisme</td><td>Parler du problème à la responsable</td></tr>
<tr><td>Confidence écrite</td><td>« Il m'a dit qu'il ne veut plus voir son fils. »</td><td>Vie privée, lu par la famille</td><td>Ne pas l'écrire dans le cahier ; si cela inquiète, en parler à la responsable</td></tr>
</table>

<h3>3. Exercice corrigé</h3>
<p><strong>Situation :</strong> vendredi 17/03, Joseph intervient chez M. Benali de 9 h à 11 h. Il fait le ménage du salon et de la cuisine, change les draps, prépare le repas (omelette, salade verte, pain complet, pomme). M. Benali lui donne 20 € pour acheter du pain et des fruits : Joseph dépense 6,80 €. M. Benali dit qu'il a reçu une lettre de la caisse de retraite qu'il ne comprend pas, et il demande que sa fille l'aide. Joseph remarque que le tapis de la salle de bains glisse. Le cahier contient un mot de l'infirmier : « Merci de laisser les chaussures orthopédiques près du lit. »</p>
<p><strong>Consigne :</strong> rédigez le mot de Joseph dans le cahier de liaison (80 à 120 mots).</p>
<p><strong>Corrigé proposé :</strong></p>
${ENC}
<p><strong>Vendredi 17/03 – arrivée 9 h 00, départ 11 h 00 – Joseph K., aide à domicile</strong></p>
<p>Mot de l'infirmier du 16/03 lu : chaussures orthopédiques rangées près du lit.<br>
Réalisé : ménage du salon et de la cuisine, draps changés.<br>
Repas du midi préparé : omelette, salade verte, pain complet, pomme.<br>
Courses : reçu 20 €, dépensé 6,80 € (pain, fruits), rendu 13,20 €. Ticket dans l'enveloppe.<br>
À l'attention de Mme Nadia Benali : M. Benali a reçu un courrier de sa caisse de retraite et souhaite votre aide pour le lire. Le courrier est sur le buffet.<br>
Sécurité : le tapis de la salle de bains glisse. J'ai informé ma responsable ; je propose de le remplacer par un tapis antidérapant.<br>
<em>Joseph K.</em></p>
</div>
<p><strong>Points de réussite :</strong> en-tête complet ; réponse au mot de l'infirmier ; tâches listées ; argent tracé ; message clair à la fille sans détail inutile sur le contenu du courrier ; risque de chute signalé à la responsable ; ton neutre et respectueux. Nombre de mots : environ 100.</p>

`,
    },
    {
      title: "2.5 – Le compte rendu d'intervention et la fiche d'événement indésirable",
      content: `<h3>1. Le compte rendu d'intervention</h3>
<p>Le <strong>compte rendu</strong> est un écrit plus complet qu'une transmission. Il raconte une intervention ou une situation <strong>de manière organisée</strong>, pour une personne qui n'était pas présente (la responsable de secteur, la cadre de santé, l'équipe lors d'une réunion). On l'écrit par exemple :</p>
<ul>
<li>après une intervention qui ne s'est pas passée comme prévu (refus, porte fermée, personne absente) ;</li>
<li>après un accompagnement à l'extérieur (rendez-vous médical, sortie) ;</li>
<li>après un échange important avec une personne ou sa famille ;</li>
<li>à la demande de l'encadrement.</li>
</ul>

<h4>Le plan du compte rendu d'intervention</h4>
${TAB}
<tr><th>Partie</th><th>Contenu</th><th>Questions</th></tr>
<tr><td>1. En-tête</td><td>Structure, auteur, fonction, destinataire, date de rédaction, objet</td><td>Qui écrit ? À qui ? Sur quoi ?</td></tr>
<tr><td>2. Contexte</td><td>La personne concernée, la date, le lieu, l'heure, le motif de l'intervention</td><td>Où ? Quand ? Pourquoi j'étais là ?</td></tr>
<tr><td>3. Déroulement</td><td>Les faits dans l'ordre chronologique</td><td>Que s'est-il passé ? Qu'a dit la personne ?</td></tr>
<tr><td>4. Actions réalisées</td><td>Ce que j'ai fait, qui j'ai prévenu</td><td>Qu'ai-je fait ? Avec quel résultat ?</td></tr>
<tr><td>5. Suites / propositions</td><td>Ce qui reste à faire, ce que je propose, les points de vigilance</td><td>Que faut-il faire maintenant ?</td></tr>
<tr><td>6. Signature</td><td>Nom, fonction</td><td>—</td></tr>
</table>
${ENC}<strong>Le « QQOQCP » :</strong> pour ne rien oublier, posez-vous les questions <strong>Qui ? Quoi ? Où ? Quand ? Comment ? Pourquoi ?</strong> Attention : pour le « Pourquoi », on écrit la raison connue (« à la demande de l'infirmière », « M. Benali dit que… »), pas une supposition.</div>

<h4>Exemple complet – Compte rendu d'accompagnement à un rendez-vous</h4>
${ENC}
<p><strong>Domicile Services Est</strong> (service fictif)<br>
Auteur : Joseph K., aide à domicile<br>
Destinataire : responsable de secteur<br>
Date de rédaction : 16/03<br>
Objet : compte rendu de l'accompagnement de M. Benali au rendez-vous de podologie du 16/03</p>
<p><strong>Contexte :</strong> le jeudi 16 mars, j'ai accompagné M. Benali à son rendez-vous chez le podologue, prévu à 14 h, comme indiqué dans le plan d'aide. Le transport avait été réservé par Mme Nadia Benali.</p>
<p><strong>Déroulement :</strong> je suis arrivé au domicile à 13 h 15. M. Benali était prêt, mais il ne trouvait pas sa carte Vitale. Nous l'avons cherchée ensemble pendant dix minutes et nous l'avons trouvée dans la poche de sa veste. Le taxi est arrivé à 13 h 30. Nous sommes arrivés au cabinet à 13 h 50. M. Benali a été reçu à 14 h 10. Pendant l'attente, il a dit qu'il avait un peu peur « qu'on lui coupe quelque chose ». Je l'ai rassuré en lui disant qu'il pourrait poser ses questions au podologue. Il est ressorti à 14 h 40. Il m'a dit que le podologue lui avait donné « un papier pour l'infirmier » et un prochain rendez-vous dans deux mois.</p>
<p><strong>Actions réalisées :</strong> j'ai rangé le document destiné à l'infirmier dans le cahier de liaison, sans le lire en détail. J'ai noté le prochain rendez-vous sur le calendrier de la cuisine à la demande de M. Benali (mardi 16 mai à 14 h). Retour au domicile à 15 h 10.</p>
<p><strong>Suites / propositions :</strong> prévoir l'accompagnement pour le rendez-vous du 16 mai. Je propose de ranger la carte Vitale dans une pochette fixe, si M. Benali est d'accord, pour éviter les recherches.</p>
<p><em>Joseph K., aide à domicile</em></p>
</div>
<p><strong>Commentaire :</strong> le texte suit l'ordre chronologique, avec des heures précises. Les paroles de M. Benali sont rapportées avec des guillemets. Joseph ne parle pas du contenu médical du document : il le transmet. La proposition finale est concrète et respecte le choix de la personne (« si M. Benali est d'accord »).</p>

<h3>2. La fiche d'événement indésirable</h3>
<h4>De quoi s'agit-il ?</h4>
<p>Un <strong>événement indésirable</strong> est un événement inattendu qui a causé ou qui aurait pu causer un dommage à une personne accompagnée, à un professionnel ou au fonctionnement du service : une chute, une erreur de distribution de repas (par exemple un repas non adapté à un régime), une fugue, un refus de soin important, une agression verbale, un matériel défectueux, une porte de sécurité restée ouverte, etc.</p>
<p>La plupart des établissements et services ont une <strong>procédure de déclaration</strong> avec une <strong>fiche</strong> (papier ou dans un logiciel). Cette fiche ne sert pas à chercher un coupable : elle sert à <strong>comprendre ce qui s'est passé</strong> pour <strong>éviter que cela recommence</strong>. C'est un outil d'amélioration de la qualité et de la sécurité.</p>
${ENC}<strong>Important :</strong> la fiche d'événement indésirable ne remplace pas l'alerte immédiate. En cas de chute, de malaise ou de danger, on prévient <strong>d'abord</strong> l'infirmier(ère), le cadre ou les secours selon la procédure, on sécurise la personne, puis on écrit la transmission et on remplit la fiche.</div>

<h4>Les rubriques habituelles d'une fiche d'événement indésirable</h4>
${TAB}
<tr><th>Rubrique</th><th>Ce qu'on écrit</th></tr>
<tr><td>Date et heure de l'événement</td><td>Le moment où l'événement a eu lieu ou a été découvert (« découvert à 6 h 10 »)</td></tr>
<tr><td>Lieu</td><td>Chambre 12, couloir du 1<sup>er</sup> étage, salle de bains du domicile…</td></tr>
<tr><td>Personne(s) concernée(s)</td><td>Selon le formulaire : nom ou initiales, numéro de chambre</td></tr>
<tr><td>Déclarant</td><td>Nom, fonction</td></tr>
<tr><td>Type d'événement</td><td>Chute, refus de soin, incident matériel, erreur, agression, etc. (souvent une case à cocher)</td></tr>
<tr><td>Description des faits</td><td>Ce qui a été constaté, de façon factuelle et chronologique, sans interprétation ni accusation</td></tr>
<tr><td>Conséquences constatées</td><td>Ce qu'on voit : « plaie au front », « aucune blessure visible », « douleur exprimée » ; les constats médicaux sont faits par les professionnels habilités</td></tr>
<tr><td>Mesures immédiates</td><td>Ce qui a été fait tout de suite : sécurisation, appel, installation</td></tr>
<tr><td>Personnes prévenues</td><td>Qui, à quelle heure (infirmière, cadre, médecin, famille par le cadre…)</td></tr>
<tr><td>Propositions</td><td>Ce qui pourrait éviter que l'événement se reproduise (facultatif mais utile)</td></tr>
</table>

`,
    },
    {
      title: "2.6 – Les messages professionnels : courriel, SMS et messagerie de l'établissement",
      content: `<h3>1. Le courriel professionnel : la structure</h3>
<ol>
<li><strong>L'objet</strong> : court, précis, sans information confidentielle. <em>« Demande de rendez-vous – entretien famille »</em>, <em>« Absence de M. B. le 27/03 »</em>.</li>
<li><strong>La formule d'appel</strong> : <em>« Bonjour Madame Royer, »</em>, <em>« Monsieur, »</em>, <em>« Bonjour, »</em>.</li>
<li><strong>L'introduction</strong> : la raison du message en une phrase. <em>« Je vous écris pour vous informer que… »</em>, <em>« Je me permets de vous contacter au sujet de… »</em></li>
<li><strong>Le corps du message</strong> : les informations, en paragraphes courts.</li>
<li><strong>La demande ou la conclusion</strong> : ce que vous attendez. <em>« Pourriez-vous me confirmer… ? »</em>, <em>« Je reste à votre disposition pour tout complément d'information. »</em></li>
<li><strong>La formule de politesse</strong> : <em>« Cordialement, »</em>, <em>« Bien cordialement, »</em>, <em>« Je vous prie d'agréer, Madame, mes salutations distinguées. »</em> (plus formel).</li>
<li><strong>La signature</strong> : prénom, nom, fonction, structure, téléphone professionnel.</li>
</ol>

<h3>2. Les formules d'appel et de politesse selon le registre</h3>
${TAB}
<tr><th>Registre</th><th>Destinataire</th><th>Formule d'appel</th><th>Formule de politesse</th></tr>
<tr><td>Soutenu / formel</td><td>Direction, organisme extérieur, administration, personne inconnue</td><td>« Madame, », « Monsieur, », « Madame la Directrice, »</td><td>« Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées. » / « Veuillez agréer, Monsieur, mes salutations distinguées. »</td></tr>
<tr><td>Courant professionnel</td><td>Cadre, infirmière, collègue d'un autre service, famille</td><td>« Bonjour Madame Royer, », « Bonjour Monsieur Garnier, », « Madame Benali, »</td><td>« Cordialement, », « Bien cordialement, », « Avec mes remerciements, »</td></tr>
<tr><td>Familier (à éviter au travail)</td><td>Amis</td><td>« Salut », « Coucou »</td><td>« Bisous », « À plus », « Bises »</td></tr>
</table>

<h3>3. Les formules utiles</h3>
${TAB}
<tr><th>Fonction</th><th>Formules</th></tr>
<tr><td>Commencer</td><td>« Je vous écris au sujet de… » ; « Je me permets de vous contacter concernant… » ; « Suite à notre conversation téléphonique de ce matin, … » ; « Comme convenu, … »</td></tr>
<tr><td>Informer</td><td>« Je vous informe que… » ; « Je vous signale que… » ; « Je tiens à vous informer que… »</td></tr>
<tr><td>Demander</td><td>« Pourriez-vous… ? » ; « Serait-il possible de… ? » ; « Je vous serais reconnaissant(e) de bien vouloir… »</td></tr>
<tr><td>Joindre un document</td><td>« Vous trouverez ci-joint… » ; « Je vous transmets en pièce jointe… »</td></tr>
<tr><td>S'excuser</td><td>« Je vous prie de m'excuser pour ce retard. » ; « Veuillez m'excuser pour ce contretemps. »</td></tr>
<tr><td>Remercier</td><td>« Je vous remercie pour votre réponse rapide. » ; « Merci par avance pour votre aide. »</td></tr>
<tr><td>Terminer</td><td>« Je reste à votre disposition pour tout renseignement complémentaire. » ; « Dans l'attente de votre réponse, … »</td></tr>
</table>

<h3>4. Exemple de courriel</h3>
<h4>Exemple 1 – Amina écrit à M. Garnier (cadre de santé)</h4>
${ENC}
<p><strong>À :</strong> M. Garnier (messagerie de l'établissement)<br><strong>Objet :</strong> Demande de modification de planning – semaine du 10 avril</p>
<p>Bonjour Monsieur Garnier,</p>
<p>Je me permets de vous écrire au sujet de mon planning de la semaine du 10 avril. Je dois me rendre à un rendez-vous à la préfecture le mardi 11 avril à 9 h 30. Serait-il possible d'échanger mon poste du matin avec mon poste de l'après-midi ce jour-là ? Ma collègue Sophie m'a indiqué qu'elle était d'accord pour faire l'échange.</p>
<p>Je vous remercie par avance pour votre réponse.</p>
<p>Cordialement,<br>Amina D.<br>Accompagnante éducative et sociale – Résidence Les Glycines</p>
</div>

<h3>5. Le SMS professionnel</h3>
<p>Le SMS est rapide, mais il est aussi <strong>risqué</strong> : il peut être lu par une autre personne, mal compris, ou envoyé au mauvais destinataire. Règles :</p>
<ul>
<li>utiliser le <strong>téléphone professionnel</strong> et seulement pour les usages autorisés ;</li>
<li>écrire des <strong>phrases complètes</strong>, sans langage « texto » (« pk », « stp », « tkt » sont interdits) ;</li>
<li>se présenter : prénom, fonction, structure ;</li>
<li>pas de nom complet + information de santé ; pas de photo ;</li>
<li>pas d'émoticônes dans un message professionnel.</li>
</ul>
${TAB}
<tr><th>SMS à éviter</th><th>SMS professionnel</th></tr>
<tr><td>« Mme Benali votre père a encore mangé des gâteaux, sa glycémie va exploser »</td><td>(Ce message ne doit pas être envoyé : jugement + information de santé. On en parle à la responsable.)</td></tr>
<tr><td>« ok pr demain »</td><td>« Bonjour Madame, je vous confirme mon passage demain mercredi à 9 h. Bonne journée. Joseph, Domicile Services Est. »</td></tr>
</table>

`,
    },
    {
      title: "2.7 – Planifier ou gérer un rendez-vous par écrit (épreuve E2, section A – 80 mots minimum)",
      content: `<h3>1. Le vocabulaire du rendez-vous</h3>
${TAB}
<tr><th>Verbe / expression</th><th>Sens</th><th>Exemple</th></tr>
<tr><td><strong>prendre (un) rendez-vous</strong></td><td>demander et obtenir un rendez-vous</td><td>J'ai pris rendez-vous chez le dentiste pour M. Benali.</td></tr>
<tr><td><strong>fixer un rendez-vous</strong></td><td>décider de la date et de l'heure</td><td>Nous avons fixé le rendez-vous au lundi 3 avril à 10 h.</td></tr>
<tr><td><strong>proposer un créneau</strong></td><td>offrir une possibilité d'horaire</td><td>Je vous propose deux créneaux : mardi à 14 h ou jeudi à 10 h.</td></tr>
<tr><td><strong>convenir d'un rendez-vous</strong></td><td>se mettre d'accord</td><td>Comme convenu, le rendez-vous aura lieu dans le petit salon.</td></tr>
<tr><td><strong>confirmer</strong></td><td>dire que c'est sûr</td><td>Je vous confirme le rendez-vous du 3 avril à 10 h.</td></tr>
<tr><td><strong>déplacer / reporter / décaler</strong></td><td>changer la date ou l'heure (reporter = à plus tard)</td><td>Nous devons reporter le rendez-vous à la semaine suivante.</td></tr>
<tr><td><strong>annuler</strong></td><td>supprimer le rendez-vous</td><td>Je suis obligé(e) d'annuler le rendez-vous de jeudi.</td></tr>
<tr><td><strong>rappeler un rendez-vous</strong></td><td>faire penser à un rendez-vous</td><td>Je vous rappelle votre rendez-vous de demain à 14 h.</td></tr>
<tr><td><strong>être disponible / indisponible</strong></td><td>avoir / ne pas avoir de temps libre</td><td>Mme Colin est disponible le mardi après-midi.</td></tr>
<tr><td><strong>un créneau (horaire)</strong></td><td>une période de temps libre</td><td>Le créneau de 15 h est libre.</td></tr>
<tr><td><strong>un empêchement / un imprévu / un contretemps</strong></td><td>une raison qui empêche de venir</td><td>En raison d'un empêchement, …</td></tr>
</table>

<h3>2. La structure d'un message de rendez-vous</h3>
${ENC}
<ol>
<li><strong>Formule d'appel</strong> (Bonjour Madame…, / Madame,)</li>
<li><strong>Présentation</strong> : qui vous êtes, de quelle structure (si le destinataire ne vous connaît pas)</li>
<li><strong>Objet du message</strong> : pourquoi vous écrivez (proposer, confirmer, déplacer, annuler)</li>
<li><strong>Les informations essentielles</strong> : <em>qui</em> (personne concernée, professionnel), <em>quoi</em> (type de rendez-vous), <em>quand</em> (date, heure, durée), <em>où</em> (lieu précis, étage, adresse), <em>comment</em> (transport, accompagnement, documents à apporter)</li>
<li><strong>La demande d'action</strong> : confirmer, rappeler, répondre avant une date</li>
<li><strong>Formule de politesse et signature</strong></li>
</ol>
</div>
<p>Pour atteindre facilement 80 mots sans « remplir », pensez aux <strong>informations pratiques</strong> : durée, lieu exact, documents à apporter, personne à contacter, solution de remplacement, délai de réponse.</p>

<h3>3. Deux modèles corrigés (80 à 120 mots)</h3>
<h4>Modèle 1 – Proposer un rendez-vous à une famille</h4>
<p><strong>Consigne type :</strong> <em>Vous travaillez à la Résidence Les Glycines. M. Garnier, cadre de santé, souhaite rencontrer le fils de Mme Lefèvre pour faire le point sur le projet personnalisé de sa mère. Écrivez un courriel au fils de Mme Lefèvre pour proposer un rendez-vous (80 mots minimum).</em></p>
${ENC}
<p><strong>Objet :</strong> Proposition de rendez-vous – projet personnalisé de Mme Lefèvre</p>
<p>Monsieur,</p>
<p>Je vous écris de la part de M. Garnier, cadre de santé à la Résidence Les Glycines. Il souhaite vous rencontrer pour faire le point sur le projet personnalisé de votre mère, Mme Lefèvre.</p>
<p>Nous vous proposons deux créneaux : le mardi 11 avril à 14 h ou le jeudi 13 avril à 10 h. L'entretien durera environ quarante-cinq minutes et aura lieu dans le bureau de M. Garnier, au rez-de-chaussée. Votre mère pourra participer à la rencontre si elle le souhaite.</p>
<p>Pourriez-vous nous indiquer le créneau qui vous convient avant le vendredi 7 avril ?</p>
<p>Je vous prie d'agréer, Monsieur, mes salutations distinguées.</p>
<p>Amina D., accompagnante éducative et sociale</p>
</div>
<p><strong>Environ 110 mots.</strong> Points forts : objet clair, présentation, deux propositions de date, durée, lieu précis, participation de la résidente (respect de ses droits), délai de réponse, formule de politesse adaptée.</p>

<h4>Modèle 2 – Déplacer un rendez-vous</h4>
<p><strong>Consigne type :</strong> <em>Vous êtes secrétaire dans un service d'aide à domicile. La visite d'évaluation prévue chez M. Benali le lundi 17 avril à 10 h ne peut pas avoir lieu, car la responsable de secteur est absente. Écrivez à Mme Nadia Benali pour déplacer le rendez-vous (80 mots minimum).</em></p>
${ENC}
<p><strong>Objet :</strong> Report de la visite d'évaluation du lundi 17 avril</p>
<p>Madame Benali,</p>
<p>Je me permets de vous contacter au sujet de la visite d'évaluation prévue chez votre père, M. Benali, le lundi 17 avril à 10 h. En raison d'un empêchement, la responsable de secteur ne pourra pas assurer ce rendez-vous. Nous vous prions de nous excuser pour ce changement.</p>
<p>Nous vous proposons de reporter la visite au mercredi 19 avril à 10 h ou au vendredi 21 avril à 14 h, au domicile de votre père. La visite durera environ une heure.</p>
<p>Merci de nous confirmer votre choix par téléphone ou par courriel avant le mardi 18 avril.</p>
<p>Bien cordialement,</p>
<p>Le secrétariat de Domicile Services Est</p>
</div>
<p><strong>Environ 105 mots.</strong> Points forts : on rappelle le rendez-vous initial (date, heure), on explique sans détail personnel (« en raison d'un empêchement »), on s'excuse, on propose deux nouvelles dates, on donne la durée, on demande une confirmation avec une date limite.</p>

<h3>4. Les erreurs fréquentes</h3>
${TAB}
<tr><th>Erreur</th><th>Exemple</th><th>Correction</th></tr>
<tr><td>Message trop court (moins de 80 mots)</td><td>« Bonjour, RDV le 11 à 14 h. Merci. »</td><td>Ajouter : présentation, objet, lieu, durée, documents, demande de confirmation, politesse</td></tr>
<tr><td>Oubli d'une information essentielle</td><td>Pas de lieu, pas d'heure</td><td>Vérifier : qui, quoi, quand, où, comment</td></tr>
<tr><td>Mauvaise préposition</td><td>« Le rendez-vous est en lundi à le bureau. »</td><td>« Le rendez-vous est lundi, au bureau. »</td></tr>
<tr><td>Majuscule au jour ou au mois</td><td>« Le Mardi 11 Avril »</td><td>« Le mardi 11 avril »</td></tr>
<tr><td>Registre familier</td><td>« Ça vous va ? Dites-moi vite. »</td><td>« Pourriez-vous me confirmer votre disponibilité ? »</td></tr>
<tr><td>Information confidentielle inutile</td><td>« Le rendez-vous est reporté parce que la responsable est malade et opérée. »</td><td>« En raison d'un empêchement, … »</td></tr>
<tr><td>Confusion des verbes</td><td>« Je vous propose d'annuler le rendez-vous à jeudi. »</td><td>« Je vous propose de reporter le rendez-vous à jeudi. »</td></tr>
<tr><td>Pas de formule de politesse</td><td>Le message se termine par l'heure.</td><td>« Cordialement, » + signature</td></tr>
<tr><td>Ne pas respecter la consigne</td><td>La consigne demande de déplacer, le candidat annule sans proposer d'autre date.</td><td>Relire la consigne et souligner le verbe principal.</td></tr>
</table>

`,
    },
    {
      title: "2.8 – Retranscrire une information à caractère social (épreuve E2, section B – 200 mots minimum)",
      content: `<h3>1. Qu'est-ce que « retranscrire » ?</h3>
<p><strong>Retranscrire</strong>, c'est <strong>mettre par écrit</strong>, de manière fidèle et organisée, des informations qu'on a reçues : un entretien, un appel téléphonique, une réunion, une demande d'une personne ou d'une famille. On ne recopie pas mot à mot tout ce qui a été dit (ce serait trop long et désordonné) : on <strong>sélectionne</strong> les informations importantes, on les <strong>organise</strong> et on les <strong>rédige</strong> dans un français correct, en respectant le sens.</p>
<p>Une information « à caractère social » concerne la situation de vie de la personne : son logement, sa famille, ses ressources, ses démarches administratives, son isolement, ses besoins d'aide, ses projets, ses droits. Ces informations sont souvent <strong>sensibles</strong> : la discrétion et le secret professionnel s'appliquent pleinement (voir section 2.2).</p>
<p>Dans la <strong>section B de l'épreuve E2</strong>, vous devez produire une retranscription de <strong>200 mots minimum</strong>.</p>

<h3>2. Le plan de la retranscription</h3>
${ENC}
<ol>
<li><strong>Introduction / contexte</strong> : date, type d'échange (entretien, appel), personnes présentes, motif. <em>« Le lundi 3 avril, j'ai reçu Mme Nadia Benali, fille de M. Benali, au service, pour un entretien au sujet de… »</em></li>
<li><strong>La situation actuelle</strong> décrite par la personne. <em>« Mme Benali explique que… »</em></li>
<li><strong>Les difficultés ou les inquiétudes</strong> exprimées. <em>« Elle indique que… Elle s'inquiète de… »</em></li>
<li><strong>La demande</strong> précise. <em>« Elle souhaite… Elle demande… »</em></li>
<li><strong>Les réponses données et les suites</strong> : ce qui a été dit, ce qui est prévu, qui fait quoi. <em>« Je lui ai indiqué que… La demande sera transmise à… »</em></li>
<li><strong>Signature</strong>.</li>
</ol>
</div>

<h3>3. Les outils de la langue</h3>
<h4>Le discours rapporté (discours indirect)</h4>
<p>On transforme les paroles directes en paroles rapportées :</p>
${TAB}
<tr><th>Discours direct (ce qu'elle a dit)</th><th>Discours indirect (dans la retranscription)</th></tr>
<tr><td>« Mon père oublie ses rendez-vous. »</td><td>Mme Benali explique que son père oublie ses rendez-vous.</td></tr>
<tr><td>« Je travaille toute la semaine. »</td><td>Elle précise qu'elle travaille toute la semaine.</td></tr>
<tr><td>« Est-ce qu'il peut avoir plus d'heures d'aide ? »</td><td>Elle demande s'il peut avoir plus d'heures d'aide.</td></tr>
<tr><td>« Qu'est-ce qu'il faut faire ? »</td><td>Elle demande ce qu'il faut faire.</td></tr>
<tr><td>« Appelez-moi le soir. »</td><td>Elle demande qu'on l'appelle le soir. / Elle demande de l'appeler le soir.</td></tr>
<tr><td>« J'ai déposé un dossier le mois dernier. »</td><td>Elle indique qu'elle a déposé un dossier le mois dernier.</td></tr>
</table>
<p><strong>Attention à la concordance des temps</strong> : si le verbe introducteur est au passé (« elle a expliqué que… »), le présent devient imparfait (« son père oubliait »), et le passé composé devient plus-que-parfait (« elle avait déposé »). Pour simplifier, à l'écrit professionnel, on utilise souvent le verbe introducteur au <strong>présent</strong> (« Mme Benali explique que… »), ce qui permet de garder les temps d'origine.</p>

<h4>Les verbes introducteurs</h4>
<p>Variez les verbes : <em>expliquer, indiquer, préciser, signaler, souligner, ajouter, rapporter, exprimer (une inquiétude), s'inquiéter de, souhaiter, demander, proposer, reconnaître, affirmer, confirmer</em>.</p>

<h3>4. Exemple : l'entretien avec Mme Nadia Benali</h3>
<h4>La situation (les notes prises pendant l'entretien)</h4>
<p>Le lundi 3 avril, à 14 h, Mme Nadia Benali a été reçue au bureau de Domicile Services Est par la responsable de secteur. La secrétaire, présente pour prendre des notes, doit retranscrire l'entretien. Voici ses notes rapides :</p>
<blockquote>
3/04 – 14 h – Mme N. Benali (fille) – entretien bureau – resp. secteur + moi<br>
– père 79 ans, vit seul, appart. 3<sup>e</sup> étage avec ascenseur, souvent en panne<br>
– aide actuelle : Joseph lun/mer/ven 9 h-11 h<br>
– depuis 1 mois : oublie RDV (2 RDV manqués), courrier pas ouvert, se sent seul (« les journées sont longues »)<br>
– N. travaille à temps plein, passe le samedi, tél. tous les soirs, fatiguée<br>
– demande : + d'heures (mardi + jeudi), aide pour les papiers, activités / sortir<br>
– réponse resp. : réévaluation du plan d'aide, visite à domicile, infos sur aide aux démarches + activités du quartier ; N. doit en parler à son père (accord de M. Benali nécessaire)<br>
– visite proposée : merc. 12/04, 10 h
</blockquote>

<h4>La retranscription rédigée (environ 240 mots)</h4>
${ENC}
<p><strong>Objet :</strong> retranscription de l'entretien avec Mme Nadia Benali – demande d'aide pour M. Benali<br>
<strong>Date :</strong> lundi 3 avril, 14 h – <strong>Lieu :</strong> bureau de Domicile Services Est<br>
<strong>Présentes :</strong> Mme Nadia Benali (fille de M. Benali), la responsable de secteur, la secrétaire (rédactrice)</p>
<p>Le lundi 3 avril, la responsable de secteur a reçu Mme Nadia Benali au sujet de la situation de son père, M. Rachid Benali, 79 ans, qui bénéficie actuellement de l'aide de Joseph les lundis, mercredis et vendredis, de 9 h à 11 h.</p>
<p>Tout d'abord, Mme Benali explique que son père vit seul dans un appartement au troisième étage. L'immeuble a un ascenseur, mais il est souvent en panne, ce qui limite ses sorties.</p>
<p>Ensuite, elle indique que, depuis environ un mois, son père oublie certains rendez-vous : il en a manqué deux. Elle ajoute qu'il n'ouvre plus toujours son courrier. Par ailleurs, selon elle, M. Benali se sent seul ; il lui a dit : « Les journées sont longues. »</p>
<p>De plus, Mme Benali précise qu'elle travaille à temps plein. Elle rend visite à son père le samedi et lui téléphone tous les soirs, mais elle se dit fatiguée.</p>
<p>Elle souhaite donc obtenir des heures d'aide supplémentaires le mardi et le jeudi, une aide pour les démarches administratives et des propositions d'activités pour que son père puisse sortir et voir du monde.</p>
<p>La responsable de secteur lui a expliqué que le plan d'aide pouvait être réévalué lors d'une visite à domicile. Elle lui a aussi rappelé que l'accord de M. Benali était nécessaire. Mme Benali va en parler avec son père. Une visite est proposée le mercredi 12 avril à 10 h.</p>
<p><em>La secrétaire, Domicile Services Est</em></p>
</div>
<p><strong>Analyse du modèle :</strong> un paragraphe par thème, des connecteurs (<em>tout d'abord, ensuite, par ailleurs, de plus, donc</em>), des verbes introducteurs variés, des informations attribuées (« selon elle »), aucun jugement, le rappel de <strong>l'accord de M. Benali</strong> (principe de la loi 2002-2) et une suite datée.</p>

<h3>5. Grille de relecture de la retranscription</h3>
${TAB}
<tr><th>Critère</th><th>Oui / Non</th></tr>
<tr><td>J'ai indiqué la date, le lieu, le type d'échange et les personnes présentes.</td><td></td></tr>
<tr><td>Mon texte contient au moins 200 mots.</td><td></td></tr>
<tr><td>Mon texte est organisé en paragraphes (un thème par paragraphe).</td><td></td></tr>
<tr><td>J'ai utilisé au moins cinq connecteurs différents.</td><td></td></tr>
<tr><td>J'ai indiqué qui parle (« elle explique que… », « selon elle… »).</td><td></td></tr>
<tr><td>Je n'ai ajouté aucune information, aucun jugement, aucune hypothèse médicale.</td><td></td></tr>
<tr><td>J'ai écrit clairement la demande de la personne.</td><td></td></tr>
<tr><td>J'ai écrit les réponses données et les suites prévues.</td><td></td></tr>
<tr><td>J'ai respecté la discrétion (seulement les informations utiles).</td><td></td></tr>
<tr><td>J'ai vérifié les temps (présent, passé composé, imparfait) et la concordance.</td><td></td></tr>
<tr><td>J'ai vérifié les accords (sujet-verbe, adjectifs, participes passés).</td><td></td></tr>
<tr><td>J'ai vérifié les homophones : a/à, et/est, son/sont, ces/ses, ou/où.</td><td></td></tr>
</table>

`,
    },
    {
      title: "2.9 – Vocabulaire du module : les mots de l'écrit professionnel",
      content: `<p>Cette section rassemble le vocabulaire essentiel du module. Apprenez les mots par groupes et réutilisez-les dans vos écrits. Les exemples reprennent le fil rouge fictif du chapitre.</p>

<h3>1. Les verbes de l'écrit professionnel</h3>
${TAB}
<tr><th>Verbe</th><th>Sens</th><th>Exemple</th></tr>
<tr><td>observer</td><td>regarder avec attention</td><td>J'ai observé une rougeur au talon droit.</td></tr>
<tr><td>constater</td><td>voir et reconnaître un fait</td><td>J'ai constaté que la porte du réfrigérateur était ouverte.</td></tr>
<tr><td>remarquer</td><td>voir quelque chose de nouveau</td><td>J'ai remarqué que M. Benali boitait.</td></tr>
<tr><td>signaler</td><td>attirer l'attention sur un fait</td><td>Je signale que le tapis de bain glisse.</td></tr>
<tr><td>transmettre</td><td>faire passer une information</td><td>J'ai transmis la demande à Mme Colin.</td></tr>
<tr><td>informer</td><td>donner une information</td><td>J'ai informé l'infirmière à 8 h.</td></tr>
<tr><td>prévenir</td><td>informer à l'avance ou rapidement</td><td>J'ai prévenu ma responsable par téléphone.</td></tr>
<tr><td>alerter</td><td>informer d'un danger</td><td>J'ai alerté le cadre de santé.</td></tr>
<tr><td>noter</td><td>écrire pour garder une trace</td><td>J'ai noté le rendez-vous dans l'agenda.</td></tr>
<tr><td>rédiger</td><td>écrire un texte organisé</td><td>J'ai rédigé le compte rendu.</td></tr>
<tr><td>retranscrire</td><td>mettre par écrit ce qui a été dit</td><td>La secrétaire a retranscrit l'entretien.</td></tr>
<tr><td>accompagner</td><td>aller avec, aider</td><td>J'ai accompagné M. Benali chez le podologue.</td></tr>
<tr><td>installer</td><td>mettre une personne dans une position confortable</td><td>J'ai installé Mme Lefèvre au fauteuil.</td></tr>
<tr><td>rassurer</td><td>calmer l'inquiétude</td><td>Je l'ai rassurée en restant près d'elle.</td></tr>
<tr><td>proposer</td><td>offrir une possibilité</td><td>Je lui ai proposé une collation.</td></tr>
<tr><td>refuser / accepter</td><td>dire non / dire oui</td><td>Elle a refusé la douche ; elle a accepté une toilette au lavabo.</td></tr>
<tr><td>surveiller</td><td>observer pendant un certain temps</td><td>Sommeil à surveiller cette nuit.</td></tr>
<tr><td>joindre</td><td>contacter / ajouter un document</td><td>Je n'ai pas pu joindre la famille. / Vous trouverez ci-joint…</td></tr>
<tr><td>confirmer</td><td>dire que c'est sûr</td><td>Je vous confirme le rendez-vous.</td></tr>
<tr><td>reporter</td><td>remettre à plus tard</td><td>Le rendez-vous est reporté au 19 avril.</td></tr>
<tr><td>annuler</td><td>supprimer</td><td>L'atelier est annulé.</td></tr>
</table>

<h3>2. Les connecteurs</h3>
${TAB}
<tr><th>Connecteur</th><th>Fonction</th><th>Exemple</th></tr>
<tr><td>d'abord / tout d'abord</td><td>première étape</td><td>Tout d'abord, j'ai sécurisé la chambre.</td></tr>
<tr><td>ensuite</td><td>étape suivante</td><td>Ensuite, j'ai appelé l'infirmière.</td></tr>
<tr><td>puis</td><td>étape suivante</td><td>Puis je suis restée près d'elle.</td></tr>
<tr><td>enfin</td><td>dernière étape</td><td>Enfin, j'ai rempli la fiche.</td></tr>
<tr><td>pendant que</td><td>simultanéité</td><td>Pendant que j'appelais, ma collègue restait avec elle.</td></tr>
<tr><td>dès que</td><td>immédiatement après</td><td>Dès que l'infirmière est arrivée, je lui ai expliqué la situation.</td></tr>
<tr><td>avant de + infinitif</td><td>antériorité</td><td>Avant de partir, j'ai vérifié les fenêtres.</td></tr>
<tr><td>après + infinitif passé</td><td>postériorité</td><td>Après avoir fait les courses, j'ai préparé le repas.</td></tr>
<tr><td>depuis</td><td>point de départ dans le passé</td><td>Depuis trois jours, elle refuse les activités.</td></tr>
<tr><td>parce que / car</td><td>cause</td><td>Elle a refusé la douche car elle avait froid.</td></tr>
<tr><td>en raison de</td><td>cause (formel)</td><td>En raison d'une panne d'ascenseur, …</td></tr>
<tr><td>donc</td><td>conséquence</td><td>Personne ne répondait, j'ai donc appelé ma responsable.</td></tr>
<tr><td>c'est pourquoi</td><td>conséquence</td><td>Le tapis glisse, c'est pourquoi je propose de le changer.</td></tr>
<tr><td>par conséquent</td><td>conséquence (formel)</td><td>Par conséquent, la visite est reportée.</td></tr>
<tr><td>mais</td><td>opposition</td><td>Elle a mal au genou, mais elle veut marcher.</td></tr>
<tr><td>cependant / toutefois</td><td>opposition (formel)</td><td>Cependant, elle a accepté le goûter.</td></tr>
<tr><td>en revanche</td><td>contraste</td><td>Elle a refusé la viande ; en revanche, elle a mangé le dessert.</td></tr>
<tr><td>de plus / en outre</td><td>ajout</td><td>De plus, il oublie ses rendez-vous.</td></tr>
<tr><td>par ailleurs</td><td>autre sujet / ajout</td><td>Par ailleurs, la lumière de l'entrée ne fonctionne pas.</td></tr>
<tr><td>afin de / pour</td><td>but</td><td>Afin d'éviter une chute, j'ai rangé les fils électriques.</td></tr>
</table>

<h3>3. Les adjectifs et expressions d'observation neutres</h3>
<p>Ces mots décrivent ce qu'on voit sans juger. Préférez-les aux mots de jugement (« pénible », « capricieux », « sale », « fou »).</p>
${TAB}
<tr><th>Mot ou expression</th><th>Ce qu'il décrit</th><th>Exemple</th></tr>
<tr><td>calme</td><td>attitude tranquille</td><td>Mme Lefèvre était calme pendant le repas.</td></tr>
<tr><td>agité(e)</td><td>beaucoup de mouvements</td><td>M. X était agité entre 19 h et 20 h.</td></tr>
<tr><td>somnolent(e)</td><td>qui s'endort facilement</td><td>Elle était somnolente à 14 h.</td></tr>
<tr><td>souriant(e)</td><td>qui sourit</td><td>Elle était souriante après la visite.</td></tr>
<tr><td>en pleurs</td><td>qui pleure</td><td>Je l'ai trouvée en pleurs à 16 h.</td></tr>
<tr><td>silencieux / silencieuse</td><td>qui ne parle pas</td><td>Il est resté silencieux pendant le repas.</td></tr>
<tr><td>pâle</td><td>couleur de peau plus claire que d'habitude</td><td>Elle était pâle au lever.</td></tr>
<tr><td>rouge / une rougeur</td><td>couleur de la peau</td><td>Rougeur de 3 cm au talon droit.</td></tr>
<tr><td>gonflé(e)</td><td>plus gros que d'habitude</td><td>Sa cheville gauche est gonflée.</td></tr>
<tr><td>un hématome / un bleu</td><td>marque bleue sur la peau</td><td>Hématome de 5 cm sur l'avant-bras gauche.</td></tr>
<tr><td>une plaie</td><td>blessure ouverte</td><td>Petite plaie au coude droit.</td></tr>
<tr><td>essoufflé(e)</td><td>qui respire vite</td><td>Il était essoufflé en montant les marches.</td></tr>
<tr><td>en sueur</td><td>qui transpire</td><td>Il était en sueur à 15 h.</td></tr>
<tr><td>désorienté(e)</td><td>qui ne sait pas où il / elle est (à décrire avec des faits)</td><td>Elle a demandé trois fois où elle était.</td></tr>
<tr><td>inquiet / inquiète</td><td>qui exprime de la peur (si la personne le dit ou le montre)</td><td>Il s'est dit inquiet pour son rendez-vous.</td></tr>
<tr><td>coopérant(e)</td><td>qui participe au soin</td><td>Elle a été coopérante pendant la toilette.</td></tr>
<tr><td>autonome</td><td>qui fait seul(e)</td><td>Il est autonome pour manger.</td></tr>
<tr><td>en totalité / à moitié / partiellement</td><td>quantité</td><td>Repas pris à moitié.</td></tr>
<tr><td>habituel(le) / inhabituel(le)</td><td>comme d'habitude / pas comme d'habitude</td><td>Comportement inhabituel : elle est restée au lit toute la matinée.</td></tr>
<tr><td>stable / inchangé(e)</td><td>qui ne change pas</td><td>Situation inchangée depuis hier.</td></tr>
</table>

<h3>4. Exercices de vocabulaire corrigés</h3>
<h4>Exercice – Remplacez le mot de jugement par une description neutre</h4>
<ol>
<li>Elle est capricieuse avec la nourriture.</li>
<li>Il est complètement perdu.</li>
<li>Elle a été adorable aujourd'hui.</li>
</ol>
<p><strong>Corrigé possible :</strong> 1. Elle a refusé deux plats sur trois et a demandé une omelette. – 2. Il a demandé deux fois quel jour on était et il a cherché la porte de sa chambre dans le couloir. – 3. Elle a participé à l'atelier chant et a aidé à mettre la table ; elle a dit : « J'ai passé une bonne journée. »</p>

`,
    },
    {
      title: "2.10 – Grammaire en contexte : raconter un fait, accorder, relier et relire",
      content: `<h3>1. Passé composé et imparfait pour raconter un fait</h3>
<p>Dans une transmission, un compte rendu ou une fiche d'événement, on raconte presque toujours au passé. Deux temps travaillent ensemble :</p>
${TAB}
<tr><th>Passé composé</th><th>Imparfait</th></tr>
<tr><td>Action <strong>terminée</strong>, à un moment précis, qui fait avancer l'histoire</td><td><strong>Décor</strong>, description, état, action <strong>en cours</strong> ou habituelle</td></tr>
<tr><td><em>À 6 h 10, j'<strong>ai trouvé</strong> Mme Lefèvre au sol.</em></td><td><em>Elle <strong>était</strong> allongée sur le côté. La lumière <strong>était</strong> éteinte.</em></td></tr>
<tr><td><em>J'<strong>ai appelé</strong> l'infirmière.</em></td><td><em>Elle <strong>disait</strong> qu'elle avait froid.</em></td></tr>
<tr><td><em>Mme Royer <strong>est arrivée</strong> à 6 h 15.</em></td><td><em>Pendant que je l'<strong>attendais</strong>, je <strong>restais</strong> près de Mme Lefèvre.</em></td></tr>
</table>
${ENC}<strong>Astuce :</strong> imaginez un film. L'imparfait, c'est le <strong>décor</strong> (ce qu'on voit à l'écran) ; le passé composé, ce sont les <strong>événements</strong> (ce qui se passe, l'un après l'autre).</div>

<h4>Formation du passé composé</h4>
<p>Auxiliaire <strong>avoir</strong> ou <strong>être</strong> au présent + <strong>participe passé</strong>.</p>
<ul>
<li>Avec <strong>avoir</strong> (la majorité des verbes) : <em>j'ai appelé, tu as vu, elle a mangé, nous avons cherché, vous avez noté, ils ont refusé</em>.</li>
<li>Avec <strong>être</strong> : les verbes de mouvement ou de changement d'état (<em>aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, naître, mourir, retourner, devenir, revenir, rentrer</em>) et tous les verbes pronominaux (<em>se lever, se coucher, s'endormir, se plaindre, se calmer</em>).</li>
</ul>
<p>Participes passés fréquents : <em>appeler → appelé ; prévenir → prévenu ; voir → vu ; faire → fait ; dire → dit ; prendre → pris ; mettre → mis ; venir → venu ; boire → bu ; recevoir → reçu ; écrire → écrit ; ouvrir → ouvert ; devoir → dû ; pouvoir → pu</em>.</p>

<h4>Exercice 1 – Passé composé ou imparfait ?</h4>
<p>Conjuguez les verbes entre parenthèses.</p>
<p>Ce matin, quand je (entrer) dans la chambre 12, Mme Lefèvre (être) assise sur son lit. Elle (pleurer). Je lui (demander) ce qui (se passer). Elle me (répondre) qu'elle (avoir) mal au dos. Je (prévenir) l'infirmière, qui (arriver) cinq minutes plus tard.</p>
<p><strong>Corrigé :</strong> suis entrée – était – pleurait – ai demandé – se passait – a répondu – avait – ai prévenu – est arrivée.</p>

<h3>2. L'accord du participe passé avec « être »</h3>
<p>Avec l'auxiliaire <strong>être</strong>, le participe passé <strong>s'accorde avec le sujet</strong> (masculin / féminin, singulier / pluriel), comme un adjectif.</p>
${TAB}
<tr><th>Sujet</th><th>Exemple</th></tr>
<tr><td>masculin singulier</td><td>M. Benali est <strong>tombé</strong>.</td></tr>
<tr><td>féminin singulier</td><td>Mme Lefèvre est <strong>tombée</strong>.</td></tr>
<tr><td>masculin pluriel</td><td>Les intervenants sont <strong>arrivés</strong> à 9 h.</td></tr>
<tr><td>féminin pluriel</td><td>Les infirmières sont <strong>parties</strong> à 14 h.</td></tr>
<tr><td>« je » (Amina, femme)</td><td>Je suis <strong>restée</strong> près d'elle.</td></tr>
<tr><td>« je » (Joseph, homme)</td><td>Je suis <strong>resté</strong> près de lui.</td></tr>
<tr><td>verbe pronominal</td><td>Elle s'est <strong>calmée</strong>. Elle s'est <strong>endormie</strong> à 22 h.</td></tr>
<tr><td>voix passive</td><td>Mme Lefèvre a été <strong>installée</strong> au fauteuil. Les draps ont été <strong>changés</strong>.</td></tr>
</table>
<p><strong>Avec avoir</strong>, en règle générale, le participe ne s'accorde pas avec le sujet : <em>Mme Lefèvre a <strong>mangé</strong></em> (et non « mangée »). Il s'accorde seulement avec un complément d'objet direct placé <strong>avant</strong> le verbe : <em>Je l'ai <strong>rassurée</strong></em> (l' = Mme Lefèvre) ; <em>Les courses que j'ai <strong>faites</strong></em>.</p>

<h3>3. Les connecteurs logiques et chronologiques</h3>
<p>Les connecteurs rendent le texte <strong>cohérent</strong> : le lecteur comprend l'ordre des événements et les liens entre eux. Au niveau B1, on attend des connecteurs variés (voir le tableau de la section 2.9).</p>
<h3>4. La phrase simple et la ponctuation</h3>
<p>Une phrase professionnelle efficace suit l'ordre : <strong>sujet + verbe + complément(s)</strong>. Une idée par phrase.</p>
<ul>
<li><strong>Le point (.)</strong> termine une phrase. Après le point, majuscule.</li>
<li><strong>La virgule (,)</strong> sépare les éléments d'une liste, ou un complément placé en début de phrase : <em>À 6 h 10, j'ai trouvé…</em></li>
<li><strong>Les deux-points (:)</strong> annoncent une explication, une liste ou une citation : <em>Elle a dit : « J'ai froid. »</em></li>
<li><strong>Le point-virgule (;)</strong> sépare deux idées liées : <em>Elle a refusé la douche ; elle a accepté la toilette au lavabo.</em></li>
<li><strong>Les guillemets (« »)</strong> encadrent les paroles exactes.</li>
<li>Évitez les points d'exclamation multiples (« !!! ») et les points de suspension (« … ») dans les écrits professionnels : ils expriment une émotion ou un sous-entendu.</li>
</ul>
<p><strong>En français</strong>, on met une espace avant les signes doubles (: ; ? ! « ») et pas avant le point ni la virgule.</p>

<h3>5. La relecture orthographique : les homophones</h3>
<p>Les <strong>homophones</strong> sont des mots qui se prononcent de la même façon mais qui s'écrivent différemment. Ce sont les erreurs les plus fréquentes à l'écrit. Pour choisir, on utilise un <strong>test de remplacement</strong>.</p>
${TAB}
<tr><th>Homophones</th><th>Nature</th><th>Test</th><th>Exemples</th></tr>
<tr><td><strong>a</strong> / <strong>à</strong></td><td>a = verbe avoir ; à = préposition</td><td>Si on peut dire « avait », on écrit <strong>a</strong>.</td><td>Elle <strong>a</strong> mal <strong>à</strong> la tête. (elle avait mal) – Rendez-vous <strong>à</strong> 10 h.</td></tr>
<tr><td><strong>et</strong> / <strong>est</strong></td><td>et = liaison ; est = verbe être</td><td>Si on peut dire « était », on écrit <strong>est</strong>.</td><td>Mme Lefèvre <strong>est</strong> fatiguée <strong>et</strong> elle a froid.</td></tr>
<tr><td><strong>son</strong> / <strong>sont</strong></td><td>son = possessif ; sont = verbe être</td><td>Si on peut dire « étaient », on écrit <strong>sont</strong>.</td><td>Ses enfants <strong>sont</strong> venus avec <strong>son</strong> petit-fils.</td></tr>
<tr><td><strong>ces</strong> / <strong>ses</strong></td><td>ces = démonstratif (ceux-là) ; ses = possessif (les siens)</td><td>« ces … -là » → <strong>ces</strong> ; « les siens / les siennes » → <strong>ses</strong>.</td><td>Elle cherche <strong>ses</strong> lunettes. <strong>Ces</strong> documents sont pour l'infirmier.</td></tr>
<tr><td><strong>ou</strong> / <strong>où</strong></td><td>ou = choix ; où = lieu ou temps</td><td>Si on peut dire « ou bien », on écrit <strong>ou</strong>.</td><td>Mardi <strong>ou</strong> jeudi ? La chambre <strong>où</strong> elle dort.</td></tr>
<tr><td><strong>on</strong> / <strong>ont</strong></td><td>on = pronom ; ont = verbe avoir</td><td>Si on peut dire « avaient », on écrit <strong>ont</strong>.</td><td>Ils <strong>ont</strong> appelé. <strong>On</strong> a noté l'heure.</td></tr>
<tr><td><strong>ce</strong> / <strong>se</strong></td><td>ce = démonstratif ; se = pronom (verbe pronominal)</td><td>Devant un verbe pronominal → <strong>se</strong>.</td><td>Elle <strong>se</strong> lève. <strong>Ce</strong> matin.</td></tr>
<tr><td>-é / -er</td><td>participe passé / infinitif</td><td>Remplacez par « vendu » (→ -é) ou « vendre » (→ -er).</td><td>J'ai <strong>appelé</strong> (vendu). Je vais <strong>appeler</strong> (vendre).</td></tr>
</table>

`,
    },
    {
      title: "2.11 – Quiz corrigé et sujet d'entraînement à l'épreuve E2",
      content: `<h3>Partie 1 – Quiz (16 questions)</h3>
<p>Répondez sans regarder le cours, puis vérifiez avec le corrigé expliqué.</p>
<ol>
<li>Quelle phrase est un <strong>fait</strong> ? a) Mme Lefèvre est triste. b) Mme Lefèvre pleure depuis 10 minutes. c) Mme Lefèvre fait la tête.</li>
<li>Dans la méthode DAR, que signifie le « A » ? a) Alerte b) Actions c) Analyse</li>
<li>Le cahier de liaison peut être lu par : a) seulement l'infirmier b) seulement la responsable c) la personne, la famille et les intervenants</li>
<li>Une chute au domicile doit être : a) seulement notée dans le cahier b) signalée immédiatement par téléphone, puis notée c) racontée à la famille par SMS</li>
<li>Quelle formule de politesse est adaptée à un courriel à la cadre ? a) « Bisous » b) « Cordialement » c) « À plus »</li>
<li>« Reporter un rendez-vous » signifie : a) le supprimer b) le mettre plus tard c) le confirmer</li>
<li>Combien de mots minimum pour la section A de l'épreuve E2 ? a) 50 b) 80 c) 200</li>
<li>Combien de mots minimum pour la section B de l'épreuve E2 ? a) 100 b) 150 c) 200</li>
<li>Choisissez : « À 6 h 10, j'… Mme Lefèvre au sol. » a) trouvais b) ai trouvé c) trouverai</li>
<li>Accord : « Mme Lefèvre est … » a) tombé b) tombée c) tombés</li>
<li>Accord : « Elle a … son repas. » a) mangé b) mangée c) mangés</li>
<li>Homophone : « Les draps … changés. » a) son b) sont c) sons</li>
<li>Quel connecteur exprime la conséquence ? a) cependant b) c'est pourquoi c) pendant que</li>
<li>L'article du Code pénal qui punit la violation du secret professionnel est : a) 226-13 b) L311-3 c) L1110-4</li>
<li>Le numéro national contre les maltraitances envers les personnes âgées et les adultes en situation de handicap est : a) le 3977 b) le numéro de la responsable de secteur c) il n'existe pas de numéro national</li>
<li>Dans une fiche d'événement indésirable, on écrit : a) qui est coupable b) les faits, les mesures immédiates et les personnes prévenues c) son avis sur l'équipe</li>
</ol>

<h4>Corrigé expliqué</h4>
${TAB}
<tr><th>N°</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>b</td><td>On peut constater les pleurs et leur durée. « Triste » est une interprétation, « fait la tête » un jugement familier.</td></tr>
<tr><td>2</td><td>b</td><td>D = Données, A = Actions, R = Résultats.</td></tr>
<tr><td>3</td><td>c</td><td>Le cahier reste au domicile : tous peuvent le lire, d'où l'exigence de discrétion.</td></tr>
<tr><td>4</td><td>b</td><td>Le cahier n'est pas un outil d'alerte : on appelle d'abord, on écrit ensuite.</td></tr>
<tr><td>5</td><td>b</td><td>Registre professionnel courant.</td></tr>
<tr><td>6</td><td>b</td><td>Reporter = remettre à plus tard. Supprimer = annuler.</td></tr>
<tr><td>7</td><td>b</td><td>Section A : planification d'un rendez-vous, 80 mots minimum.</td></tr>
<tr><td>8</td><td>c</td><td>Section B : retranscription, 200 mots minimum.</td></tr>
<tr><td>9</td><td>b</td><td>Action ponctuelle et terminée, à une heure précise : passé composé.</td></tr>
<tr><td>10</td><td>b</td><td>Auxiliaire être : accord avec le sujet féminin singulier.</td></tr>
<tr><td>11</td><td>a</td><td>Auxiliaire avoir, COD placé après le verbe : pas d'accord.</td></tr>
<tr><td>12</td><td>b</td><td>« Les draps étaient changés » : verbe être.</td></tr>
<tr><td>13</td><td>b</td><td>« Cependant » = opposition ; « pendant que » = simultanéité.</td></tr>
<tr><td>14</td><td>a</td><td>L311-3 est un article du CASF (droits des personnes accueillies) ; L1110-4 est un article du Code de la santé publique.</td></tr>
<tr><td>15</td><td>a</td><td>Le 3977 est le numéro national d'écoute ; il peut être utilisé par les victimes, les proches et les professionnels. Il ne remplace pas l'alerte interne à la hiérarchie.</td></tr>
<tr><td>16</td><td>b</td><td>La fiche sert à comprendre et à prévenir, pas à chercher un coupable.</td></tr>
</table>
<p><strong>Barème indicatif :</strong> 14 bonnes réponses ou plus : très bien. De 11 à 13 : bien, revoyez les points manqués. Moins de 11 : relisez les sections 2.2, 2.3 et 2.10, puis refaites le quiz.</p>

<h3>Partie 2 – Sujet d'entraînement à l'épreuve E2 (1 heure)</h3>
<h4>Section A – Planification d'un rendez-vous (80 mots minimum)</h4>
<p><strong>Sujet :</strong> <em>Vous travaillez comme aide à domicile chez Domicile Services Est. M. Benali doit voir le médecin traitant pour son renouvellement d'ordonnance. Il vous a demandé de l'aider à organiser ce rendez-vous. Le cabinet propose le lundi 24 avril à 11 h ou le mardi 25 avril à 16 h. Votre intervention a lieu le lundi de 9 h à 11 h. Écrivez un courriel à Mme Nadia Benali pour lui présenter les deux possibilités, donner votre avis pratique et lui demander de confirmer.</em></p>
<h4>Copie modèle – Section A</h4>
${ENC}
<p><strong>Objet :</strong> Rendez-vous de M. Benali chez le médecin traitant – choix de la date</p>
<p>Madame Benali,</p>
<p>Votre père m'a demandé de l'aider à organiser son rendez-vous chez le médecin traitant pour le renouvellement de son ordonnance. Le cabinet propose deux créneaux : le lundi 24 avril à 11 h ou le mardi 25 avril à 16 h.</p>
<p>Le lundi, mon intervention se termine à 11 h : je pourrai donc aider M. Benali à se préparer, mais je ne pourrai pas l'accompagner. Le mardi, il faudra prévoir un transport ou un accompagnement.</p>
<p>Pourriez-vous me confirmer la date choisie avec votre père avant le jeudi 20 avril ? J'informerai ensuite ma responsable et le cabinet.</p>
<p>Cordialement,<br>Joseph K., aide à domicile – Domicile Services Est</p>
</div>
<p><strong>Environ 115 mots. Commentaire :</strong> la consigne est respectée (deux possibilités, avis pratique, demande de confirmation). L'avis reste dans le rôle de Joseph : il parle d'organisation, pas de santé. La décision appartient à M. Benali, avec sa fille.</p>

<h4>Section B – Retranscription (200 mots minimum)</h4>
<p><strong>Sujet :</strong> <em>Vous êtes AES à la Résidence Les Glycines. Le fils de Mme Lefèvre vous a téléphoné. Voici vos notes. Rédigez la retranscription de l'appel pour M. Garnier, cadre de santé.</em></p>
<blockquote>Appel 18/04, 17 h 20 – fils de Mme Lefèvre<br>
– déménage à Lyon en juin pour le travail, ne pourra plus venir chaque dimanche<br>
– inquiet : sa mère « va se sentir abandonnée »<br>
– a remarqué : mère parle moins au téléphone, dit qu'elle s'ennuie<br>
– demandes : 1) appels vidéo le dimanche (tablette ?) 2) savoir si activités le week-end 3) RDV avec M. Garnier + Mme Colin avant juin<br>
– dispo : vendredis après 16 h<br>
– je lui ai dit : transmission à M. Garnier, réponse la semaine prochaine</blockquote>
<h4>Copie modèle – Section B</h4>
${ENC}
<p><strong>Objet :</strong> retranscription de l'appel du fils de Mme Lefèvre (ch. 12)<br><strong>Date :</strong> 18 avril, 17 h 20 – <strong>Rédactrice :</strong> Amina D., AES – <strong>Destinataire :</strong> M. Garnier, cadre de santé</p>
<p>Le 18 avril, à 17 h 20, le fils de Mme Lefèvre a téléphoné au premier étage. J'ai pris l'appel.</p>
<p>Tout d'abord, il m'a informée qu'il allait déménager à Lyon en juin pour des raisons professionnelles. Il ne pourra donc plus rendre visite à sa mère chaque dimanche, comme il le fait actuellement.</p>
<p>Ensuite, il a exprimé son inquiétude. Selon lui, sa mère « va se sentir abandonnée ». Il a ajouté qu'il avait remarqué que Mme Lefèvre parlait moins au téléphone et qu'elle lui disait qu'elle s'ennuyait.</p>
<p>Il formule trois demandes. Premièrement, il souhaite savoir s'il est possible d'organiser des appels vidéo le dimanche, par exemple avec une tablette. Deuxièmement, il demande quelles activités sont proposées aux résidents le week-end. Enfin, il voudrait rencontrer M. Garnier et Mme Colin, psychologue, avant son départ en juin. Il précise qu'il est disponible les vendredis après 16 h.</p>
<p>Je lui ai répondu que je transmettais sa demande à M. Garnier et qu'une réponse lui serait donnée la semaine prochaine.</p>
<p>Il me semble utile d'informer Mme Lefèvre de ces démarches, si son fils ne l'a pas déjà fait, et de recueillir son avis sur les appels vidéo.</p>
<p><em>Amina D., AES</em></p>
</div>
<p><strong>Environ 235 mots. Commentaire :</strong> paragraphes par thème, connecteurs variés, discours indirect avec concordance des temps (« il m'a informée qu'il allait déménager »), aucune interprétation psychologique ; la dernière phrase replace la résidente au centre, conformément à ses droits.</p>

`,
    },
    {
      title: "2.12 – Cas pratique corrigé : la chute de Mme Lefèvre",
      content: `<h3>1. La situation</h3>
<p>Nous sommes le jeudi 20 avril, à la Résidence Les Glycines (EHPAD fictif). Amina, AES, commence son poste à 6 h. Voici ce qui se passe :</p>
<ul>
<li>À <strong>6 h 10</strong>, en passant dans le couloir, Amina entend un appel faible dans la chambre 12. Elle entre et trouve <strong>Mme Lefèvre au sol</strong>, entre le lit et la salle de bains. Mme Lefèvre est allongée sur le côté droit, en chemise de nuit. La veilleuse est éteinte. Ses chaussons sont près du lit. La sonnette est posée sur la table de chevet, hors de sa portée.</li>
<li>Mme Lefèvre est consciente. Elle dit : « Je voulais aller aux toilettes. Je suis tombée. J'ai mal à la hanche droite. » Elle ne sait pas dire depuis combien de temps elle est au sol. Ses mains sont froides.</li>
<li>Amina <strong>ne la relève pas</strong> (elle applique la consigne de l'établissement : ne pas relever une personne qui a chuté avant l'évaluation de l'infirmière). Elle utilise le téléphone du service pour <strong>appeler Mme Royer</strong>, infirmière, à 6 h 12. Elle reste avec Mme Lefèvre, lui parle, la couvre avec une couverture et met un coussin sous sa tête.</li>
<li>Mme Royer arrive à <strong>6 h 15</strong>. Elle évalue la situation, puis l'équipe installe Mme Lefèvre dans son lit à <strong>6 h 40</strong> selon les consignes de l'infirmière. Mme Royer informe le médecin selon la procédure. Mme Lefèvre dit encore avoir mal à la hanche.</li>
<li>M. Garnier, cadre de santé, arrive à 8 h. Il demande à Amina : 1) d'écrire la <strong>transmission ciblée</strong> ; 2) de préparer un <strong>projet de message</strong> à l'attention du fils de Mme Lefèvre, que lui-même validera et enverra (c'est le cadre qui informe la famille, avec l'infirmière, selon la procédure) ; 3) de remplir la <strong>fiche d'événement indésirable</strong>.</li>
</ul>

<h3>2. Production 1 – La transmission ciblée</h3>
<p><strong>Consigne :</strong> rédigez la transmission ciblée selon la méthode DAR.</p>
<h4>Corrigé</h4>
${TAB}
<tr><td>
<p><strong>20/04 – 6 h 10 – Cible : Chute</strong></p>
<p><strong>D :</strong> À 6 h 10, après un appel faible entendu dans le couloir, j'ai trouvé Mme Lefèvre au sol, entre le lit et la porte de la salle de bains, allongée sur le côté droit. Elle était consciente. Elle a dit : « Je voulais aller aux toilettes. Je suis tombée. J'ai mal à la hanche droite. » Elle ne savait pas depuis combien de temps elle était au sol. Ses mains étaient froides. Veilleuse éteinte, chaussons près du lit, sonnette sur la table de chevet (hors de portée).</p>
<p><strong>A :</strong> Mme Lefèvre n'a pas été relevée (consigne de l'établissement). Appel à Mme Royer (IDE) à 6 h 12. Je suis restée près d'elle ; couverture et coussin sous la tête installés ; je lui ai parlé pour la rassurer. Arrivée de Mme Royer à 6 h 15. Installation au lit à 6 h 40 selon les consignes de Mme Royer.</p>
<p><strong>R :</strong> À 6 h 45, Mme Lefèvre est installée au lit, réchauffée. Elle dit toujours avoir mal à la hanche droite. Médecin informé par Mme Royer. Douleur et mobilisation à surveiller selon les consignes de l'IDE. Fiche d'événement indésirable remplie.</p>
<p><em>Amina D., AES</em></p>
</td></tr>
</table>
<p><strong>Pourquoi ce corrigé est réussi :</strong> heure de découverte précise, faits et environnement décrits, paroles exactes, actions dans le rôle de l'AES, éléments à surveiller, aucune hypothèse médicale.</p>

<h3>3. Production 2 – Le projet de message à la famille (via le cadre)</h3>
<p><strong>Consigne :</strong> rédigez un projet de message (80 à 120 mots) à l'attention du fils de Mme Lefèvre. Il sera relu, complété et envoyé par M. Garnier. Le message doit informer sans inquiéter inutilement et sans donner d'information médicale que seuls l'infirmière ou le médecin peuvent donner.</p>
<h4>Corrigé</h4>
${ENC}
<p><strong>À :</strong> M. Garnier (pour validation) – <strong>Objet :</strong> projet de message à la famille de Mme Lefèvre (ch. 12)</p>
<p>Monsieur Garnier, voici le projet de message demandé :</p>
<p>« Monsieur,</p>
<p>Nous souhaitons vous informer que votre mère, Mme Lefèvre, a fait une chute dans sa chambre ce matin, jeudi 20 avril. Elle a été trouvée par l'équipe à 6 h 10. L'infirmière est intervenue rapidement et le médecin a été informé. Votre mère est actuellement installée dans son lit, et l'équipe reste attentive à son confort.</p>
<p>Mme Royer, infirmière coordinatrice, pourra vous donner des informations sur son état de santé. Nous vous proposons de vous rappeler aujourd'hui ; n'hésitez pas à nous contacter.</p>
<p>Je vous prie d'agréer, Monsieur, mes salutations distinguées.</p>
<p>M. Garnier, cadre de santé »</p>
<p>Amina D., AES</p>
</div>
<p><strong>Pourquoi ce corrigé est réussi :</strong> Amina respecte le circuit d'information (elle prépare, le cadre valide et envoie) ; le message est factuel, calme et respectueux ; il ne contient aucun détail médical ni hypothèse ; il oriente vers l'infirmière pour les informations de santé, conformément au partage d'informations encadré (CSP, art. L1110-4) ; il propose un contact. Environ 110 mots pour le message lui-même.</p>
<h3>4. Production 3 – La fiche d'événement indésirable</h3>
<p><strong>Consigne :</strong> remplissez les rubriques de la fiche d'événement indésirable.</p>
<h4>Corrigé</h4>
${TAB}
<tr><th>Rubrique</th><th>Contenu</th></tr>
<tr><td>Type d'événement</td><td>Chute</td></tr>
<tr><td>Date et heure</td><td>Jeudi 20/04 – découverte à 6 h 10 (heure de la chute inconnue)</td></tr>
<tr><td>Lieu</td><td>Résidence Les Glycines – chambre 12, entre le lit et la porte de la salle de bains</td></tr>
<tr><td>Personne concernée</td><td>Mme Lefèvre (ch. 12)</td></tr>
<tr><td>Déclarante</td><td>Amina D., AES</td></tr>
<tr><td>Description des faits</td><td>À 6 h 10, j'ai entendu un appel faible dans la chambre 12. J'ai trouvé Mme Lefèvre au sol, allongée sur le côté droit, consciente. Elle a dit qu'elle voulait aller aux toilettes et qu'elle était tombée. Au moment de la découverte : veilleuse éteinte, chaussons près du lit, sonnette posée sur la table de chevet, hors de sa portée.</td></tr>
<tr><td>Conséquences constatées</td><td>Mme Lefèvre dit avoir mal à la hanche droite. Mains froides à la découverte. Évaluation réalisée par Mme Royer (IDE).</td></tr>
<tr><td>Mesures immédiates</td><td>Pas de relevage avant l'évaluation de l'infirmière. Appel à l'IDE à 6 h 12. Présence auprès de la résidente, couverture, coussin sous la tête. Installation au lit à 6 h 40 selon les consignes de l'IDE.</td></tr>
<tr><td>Personnes prévenues</td><td>Mme Royer, IDE (6 h 12) ; médecin (par l'IDE) ; M. Garnier, cadre de santé (8 h) ; famille informée par le cadre.</td></tr>
<tr><td>Propositions</td><td>Vérifier en équipe, avec Mme Lefèvre, l'accessibilité de la sonnette la nuit et l'éclairage (veilleuse) ; réfléchir aux besoins de Mme Lefèvre pour aller aux toilettes la nuit (accompagnement, horaires de passage), en lien avec l'équipe soignante.</td></tr>
</table>
<p><strong>Pourquoi ce corrigé est réussi :</strong> l'heure de la chute n'est pas inventée (« inconnue ») ; l'environnement est décrit sans accuser ; les propositions visent la prévention.</p>

<h3>5. Grille d'évaluation du cas pratique</h3>
${TAB}
<tr><th>Critère</th><th>Indicateurs de réussite</th><th>Points</th></tr>
<tr><td>Transmission ciblée : structure</td><td>Date, heure, cible pertinente, parties D, A, R présentes, signature</td><td>/4</td></tr>
<tr><td>Transmission ciblée : contenu</td><td>Faits précis, paroles citées, actions dans le rôle avec heures, résultat et surveillance</td><td>/4</td></tr>
<tr><td>Message à la famille</td><td>Circuit respecté (via le cadre), ton calme, factuel, sans diagnostic, orientation vers l'IDE, formules adaptées</td><td>/4</td></tr>
<tr><td>Fiche d'événement indésirable</td><td>Toutes les rubriques remplies, heure de découverte et non de chute, pas d'accusation, propositions de prévention</td><td>/4</td></tr>
<tr><td>Langue</td><td>Passé composé / imparfait, accords (« trouvée », « installée », « restée »), connecteurs, homophones, ponctuation</td><td>/4</td></tr>
<tr><td><strong>Total</strong></td><td></td><td><strong>/20</strong></td></tr>
</table>
<p>Un résultat de 14/20 ou plus montre que vous maîtrisez les écrits essentiels du module. En dessous, reprenez les sections indiquées par vos erreurs (2.2 pour l'objectivité, 2.3 pour la transmission ciblée, 2.5 pour la fiche, 2.6 pour les messages, 2.10 pour la grammaire).</p>

`,
    },
  ],
};
