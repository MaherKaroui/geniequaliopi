import type { CourseChapter } from "../courseContent";

/** Support de cours « Communiquer en français dans les secteurs du social et du médico-social (niveau B1) (RS6674) » — chapitre 3 (module 3). */
export const FLE6674_CHAPITRE_3: CourseChapter = {
  title: "Chapitre 3 – Grammaire et lexique utiles au quotidien professionnel",
  description:
    "Ce module de 4 heures consolide le vocabulaire du corps, des soins, de la vie quotidienne et des institutions du social et du médico-social, ainsi que les points de grammaire indispensables pour écrire et parler correctement au travail. Il prépare directement l'épreuve E3 (champ lexical et grammaire) de la certification RS6674.",
  sections: [
    {
      title: "3.1 – Présentation du module, objectifs et lien avec l'épreuve E3",
      content: `<h3>Bienvenue dans le module 3</h3>
<p>Les deux premiers modules portaient sur la compréhension et la production de messages professionnels. Ce module s'intéresse aux <strong>outils de la langue</strong> qui les rendent clairs et justes : les mots (le <em>lexique</em>) et les règles qui les organisent (la <em>grammaire</em>). Une erreur de temps (« elle tombe » au lieu de « elle est tombée ») ou de pronom (« je le ai donné » au lieu de « je lui ai donné ») peut créer une confusion dans une transmission.</p>
<p>Le module dure <strong>4 heures</strong> en classe virtuelle, complétées par des exercices sur la plateforme e-learning. Il correspond à la <strong>compétence C2</strong> du référentiel de la formation : <em>utiliser un champ lexical et des structures grammaticales adaptés aux situations professionnelles du secteur social et médico-social</em>. Il prépare directement l'<strong>épreuve E3</strong> de la certification RS6674.</p>

<h3>Le fil rouge du module</h3>
<p>Comme dans les autres chapitres, les exemples suivent des personnages et des lieux <strong>entièrement fictifs</strong>, inventés pour la formation :</p>
<ul>
<li>la <strong>Résidence « Les Glycines »</strong>, un EHPAD fictif situé à Montreuil ;</li>
<li><strong>« Domicile Services Est »</strong>, un service d'aide à domicile fictif ;</li>
<li><strong>Amina</strong>, accompagnante éducative et sociale (AES) aux Glycines ;</li>
<li><strong>Joseph</strong>, aide à domicile chez Domicile Services Est ;</li>
<li><strong>Mme Madeleine Lefèvre</strong>, 87 ans, résidente de la chambre 12 ;</li>
<li><strong>M. Rachid Benali</strong>, 79 ans, diabétique, accompagné à domicile, et sa fille <strong>Mme Nadia Benali</strong> ;</li>
<li><strong>Mme Royer</strong>, infirmière coordinatrice ; <strong>M. Garnier</strong>, cadre de santé ; <strong>Mme Colin</strong>, psychologue.</li>
</ul>
<p>Toute ressemblance serait fortuite. Amina et Joseph restent dans leur rôle : ils <strong>observent</strong>, <strong>transmettent</strong> et <strong>alertent</strong>, sans diagnostic ni acte réservé aux soignants.</p>

<h3>Objectifs pédagogiques</h3>
<p>À la fin du module, vous saurez nommer avec précision les réalités du métier (corps, soins, repas, mobilité, émotions, institutions), employer les expressions téléphoniques et empathiques et les mots de liaison, choisir le bon temps, le bon pronom et la bonne préposition, exprimer l'obligation, la demande polie et l'hypothèse, et répondre vite et juste à un QCM de type E3.</p>

<h3>L'épreuve E3 : ce qu'il faut savoir</h3>
<p>La certification RS6674 comprend cinq épreuves (E1 à E5). L'épreuve <strong>E3 – champ lexical et grammaire</strong> est celle qui vérifie le plus directement le contenu de ce module.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Ce que dit la fiche de l'épreuve E3</th></tr>
<tr><td>Forme</td><td>Questionnaire à choix multiples (QCM)</td></tr>
<tr><td>Organisation</td><td>4 sections</td></tr>
<tr><td>Nombre de questions</td><td>40 questions</td></tr>
<tr><td>Durée</td><td>30 minutes</td></tr>
<tr><td>Seuil de réussite</td><td><strong>80 %</strong> de bonnes réponses</td></tr>
<tr><td>Contenus évalués</td><td>expressions, vocabulaire professionnel, expressions téléphoniques, mots de liaison, expressions empathiques, adjectifs, adverbes, prépositions, temps, verbes modaux, comparatifs, conditionnels, gérondifs, voix passive, pronoms</td></tr>
</table>
<p>Faisons un calcul simple : 40 questions en 30 minutes, cela laisse <strong>moins d'une minute par question</strong> (45 secondes en moyenne). Le seuil de 80 % signifie qu'il faut obtenir au moins <strong>32 bonnes réponses sur 40</strong> ; vous pouvez donc vous tromper au maximum 8 fois. C'est exigeant : l'épreuve E3 récompense la <strong>régularité</strong> et les <strong>automatismes</strong>, pas la réflexion longue.</p>

<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>À retenir :</strong> E3 = QCM, 4 sections, 40 questions, 30 minutes, seuil 80 % (32/40). Chaque question doit être traitée en moins d'une minute.</p>
</div>

<h3>Méthode pour répondre vite et bien à un QCM de grammaire</h3>
<p>Voici une méthode en six étapes que nous appliquerons dans tous les exercices du module.</p>
<ol>
<li><strong>Lire toute la phrase, pas seulement le trou.</strong> L'indice se trouve souvent après l'espace vide. Exemple : « Mme Lefèvre ___ tombée hier soir. » Le mot <em>tombée</em> (participe passé de <em>tomber</em>, verbe de mouvement) indique l'auxiliaire <em>être</em> : la réponse est <em>est</em>.</li>
<li><strong>Repérer les mots-indices de temps.</strong> <em>Hier, ce matin, la semaine dernière</em> → passé ; <em>demain, la semaine prochaine, dans deux jours</em> → futur ; <em>autrefois, avant, d'habitude quand il était jeune</em> → imparfait ; <em>en ce moment, actuellement</em> → présent.</li>
<li><strong>Repérer la construction du verbe.</strong> On dit <em>aider quelqu'un</em> (COD → le, la, les) mais <em>parler à quelqu'un</em> (COI → lui, leur). On dit <em>penser à quelque chose</em> (→ y) et <em>avoir besoin de quelque chose</em> (→ en).</li>
<li><strong>Vérifier les accords.</strong> Masculin ou féminin ? Singulier ou pluriel ? « Les résidentes sont <em>fatiguées</em>. »</li>
<li><strong>Éliminer les réponses impossibles.</strong> Sur quatre propositions, deux sont souvent faciles à éliminer. Il reste alors un choix entre deux réponses.</li>
<li><strong>Ne pas rester bloqué.</strong> Si vous hésitez plus de 45 secondes, choisissez la réponse la plus probable et passez à la suite. Une question vide vaut zéro ; une réponse donnée a une chance d'être juste.</li>
</ol>

<h3>Les descripteurs du niveau B1 visés</h3>
<p>Le CECRL décrit ce qu'un apprenant sait faire à chaque niveau. Deux grilles concernent ce module : la <strong>correction grammaticale</strong> et l'<strong>étendue du vocabulaire</strong>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Niveau A2 (niveau d'entrée)</th><th>Niveau B1 (niveau visé)</th><th>Exemple professionnel au niveau B1</th></tr>
<tr><td>Correction grammaticale</td><td>Utilise des structures simples mais fait encore des erreurs élémentaires (accords, temps).</td><td>Utilise assez correctement un répertoire de structures courantes dans des situations prévisibles ; les erreurs ne gênent pas la compréhension.</td><td>« Mme Lefèvre a refusé son petit-déjeuner parce qu'elle avait mal au ventre. Je l'ai signalé à l'infirmière. »</td></tr>
<tr><td>Étendue du vocabulaire</td><td>Dispose d'un vocabulaire suffisant pour des besoins simples et concrets.</td><td>Dispose d'un vocabulaire suffisant pour parler de la plupart des sujets de la vie quotidienne et du travail, avec quelques périphrases.</td><td>« Il a eu un malaise », « elle se déplace avec un déambulateur », « il faut épaissir ses boissons ».</td></tr>
</table>
<p>Au niveau B1, les erreurs restantes ne doivent jamais changer le sens : <strong>qui</strong>, <strong>quand</strong>, <strong>quoi</strong> et <strong>combien</strong> doivent toujours être exacts.</p>`,
    },
    {
      title: "3.2 – Vocabulaire du corps humain et de la santé",
      content: `<h3>Pourquoi ce vocabulaire est essentiel</h3>
<p>Dans une transmission, il faut nommer <strong>précisément</strong> la partie du corps et le <strong>signe observé</strong> : « Elle a mal au genou droit depuis ce matin ; le genou est rouge et chaud » est plus utile que « Elle a mal à la jambe ». Vous décrivez ce que vous voyez et ce que la personne dit, sans diagnostic, puis vous transmettez à l'infirmière.</p>

<h3>1. Les parties du corps</h3>
<p>Apprenez toujours le nom avec son article : le genre sert pour les accords (« le genou <em>gonflé</em> », « la cheville <em>gonflée</em> »).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Zone</th><th>Mots (avec article)</th><th>Exemple en contexte</th></tr>
<tr><td>Tête et visage</td><td>la tête, le crâne, le front, le visage, les yeux (un œil), les paupières, le nez, la bouche, les lèvres, les dents, la langue, la gorge, les oreilles, la joue, le menton, la nuque, le cou</td><td>« M. Benali a les lèvres sèches et la langue blanche. »</td></tr>
<tr><td>Tronc</td><td>les épaules, la poitrine, le thorax, le ventre (l'abdomen), le dos, les reins, les côtes, le bassin, les hanches, les fesses, le sacrum</td><td>« Mme Lefèvre a une rougeur au niveau du sacrum. »</td></tr>
<tr><td>Membres supérieurs</td><td>le bras, le coude, l'avant-bras, le poignet, la main, la paume, les doigts, le pouce, les ongles</td><td>« Elle a un bleu (un hématome) sur l'avant-bras gauche. »</td></tr>
<tr><td>Membres inférieurs</td><td>la jambe, la cuisse, le genou, le mollet, la cheville, le pied, le talon, les orteils, la plante du pied</td><td>« Les chevilles sont gonflées ce soir. »</td></tr>
<tr><td>Autres</td><td>la peau, les muscles, les os, les articulations, les veines, le sang, les cheveux, les poils</td><td>« La peau est fine et fragile sur les jambes. »</td></tr>
</table>

<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Attention aux contractions :</strong> on dit <em>avoir mal <strong>au</strong> dos</em> (à + le), <em>avoir mal <strong>à la</strong> tête</em>, <em>avoir mal <strong>à l'</strong>épaule</em>, <em>avoir mal <strong>aux</strong> pieds</em> (à + les). C'est une question fréquente dans les QCM.</p>
</div>

<h3>2. Les symptômes et les signes observés</h3>
<p>Un <strong>symptôme</strong> est ce que la personne ressent ou ce qu'on remarque chez elle. Retenez les verbes et expressions qui l'accompagnent.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Nom</th><th>Expression utile</th><th>Exemple</th></tr>
<tr><td>la fièvre</td><td>avoir de la fièvre, être fiévreux / fiévreuse</td><td>« Il dit qu'il a chaud et qu'il frissonne : je préviens l'infirmière. »</td></tr>
<tr><td>la toux</td><td>tousser, avoir une toux sèche / grasse</td><td>« Elle tousse beaucoup pendant les repas. »</td></tr>
<tr><td>l'essoufflement</td><td>être essoufflé(e), avoir du mal à respirer</td><td>« Il est essoufflé après trois pas. »</td></tr>
<tr><td>la nausée</td><td>avoir des nausées, avoir envie de vomir</td><td>« Elle a des nausées depuis le déjeuner. »</td></tr>
<tr><td>la diarrhée / la constipation</td><td>avoir la diarrhée, être constipé(e)</td><td>« Pas de selles depuis trois jours, d'après le cahier. »</td></tr>
<tr><td>le malaise</td><td>faire un malaise, se sentir mal</td><td>« Il a fait un malaise dans la salle de bains. »</td></tr>
<tr><td>la rougeur</td><td>une peau rouge, une zone rougie</td><td>« Rougeur au talon droit qui ne disparaît pas. »</td></tr>
<tr><td>la plaie</td><td>une plaie, une écorchure, une coupure</td><td>« Petite plaie au coude après la chute. »</td></tr>
<tr><td>l'hématome</td><td>un bleu, un hématome</td><td>« Bleu sur la cuisse gauche. »</td></tr>
<tr><td>l'œdème</td><td>être gonflé(e), enflé(e)</td><td>« Les pieds sont gonflés. »</td></tr>
<tr><td>la pâleur</td><td>être pâle, avoir mauvaise mine</td><td>« Elle est très pâle ce matin. »</td></tr>
<tr><td>la sueur</td><td>transpirer, être en sueur</td><td>« Il transpire beaucoup et il tremble. »</td></tr>
<tr><td>le tremblement</td><td>trembler</td><td>« Ses mains tremblent. »</td></tr>
</table>

<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Rappel de rôle :</strong> pour M. Benali, qui est diabétique, des signes comme la sueur, les tremblements, la pâleur ou un comportement inhabituel doivent être <strong>signalés immédiatement</strong> selon la procédure du service. Joseph n'évalue pas lui-même la situation : il alerte.</p>
</div>

<h3>3. La douleur : la décrire avec précision</h3>
<p>La douleur est subjective : c'est la personne qui la ressent. Votre rôle est de <strong>recueillir ses mots</strong> et de les transmettre fidèlement. Cinq questions aident à décrire une douleur.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Formulation à poser</th><th>Réponses possibles</th></tr>
<tr><td>Où ?</td><td>« Où avez-vous mal ? Montrez-moi avec la main. »</td><td>au genou, dans le dos, partout</td></tr>
<tr><td>Depuis quand ?</td><td>« Depuis quand avez-vous mal ? »</td><td>depuis ce matin, depuis hier, depuis la chute</td></tr>
<tr><td>Comment ?</td><td>« Comment est la douleur ? Ça brûle, ça serre, ça pique ? »</td><td>une brûlure, un serrement, des picotements, des élancements</td></tr>
<tr><td>Combien ?</td><td>« Sur une échelle de 0 à 10, combien avez-vous mal ? »</td><td>2, 5, 8…</td></tr>
<tr><td>Quand ?</td><td>« La douleur est permanente ou elle vient par moments ? »</td><td>tout le temps, quand je marche, la nuit</td></tr>
</table>

<h4>Les adjectifs de la douleur</h4>
<ul>
<li><strong>Intensité</strong> : légère, modérée, forte, intense, insupportable.</li>
<li><strong>Durée</strong> : passagère, permanente (continue), intermittente (qui va et qui vient), aiguë (soudaine et forte), chronique (qui dure depuis longtemps).</li>
<li><strong>Type</strong> : sourde (profonde, diffuse), lancinante (qui revient comme des coups), vive, piquante, brûlante.</li>
</ul>

<h4>Les échelles de la douleur</h4>
<p>L'équipe soignante utilise des <strong>échelles</strong> selon ses protocoles : l'<strong>échelle numérique</strong> (de 0, « pas de douleur », à 10, « la pire douleur imaginable »), l'<strong>échelle verbale</strong> (faible, modérée, intense, très intense) et des <strong>échelles d'observation du comportement</strong> pour les personnes qui ne peuvent pas s'exprimer (grimaces, plaintes, positions).</p>
<blockquote><p>Exemple de transmission d'Amina : « Ce matin, pendant la toilette, Mme Lefèvre s'est plainte d'une douleur à l'épaule gauche. Elle l'a notée à 6 sur 10. La douleur augmente quand elle lève le bras. J'ai arrêté le soin du bras gauche et j'ai prévenu Mme Royer à 8 h 40. »</p></blockquote>

<h3>4. Les constantes et les mesures</h3>
<p>Les <strong>constantes</strong> (ou paramètres vitaux) sont des mesures réalisées et interprétées par les soignants selon leur rôle et les protocoles. Vous devez surtout <strong>comprendre</strong> ce vocabulaire et <strong>savoir le lire</strong> dans un document.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Constante</th><th>Unité ou expression</th><th>Verbe associé</th></tr>
<tr><td>la température</td><td>en degrés Celsius (°C)</td><td>prendre la température</td></tr>
<tr><td>le pouls (la fréquence cardiaque)</td><td>en battements par minute</td><td>prendre le pouls</td></tr>
<tr><td>la tension artérielle (la pression artérielle)</td><td>deux chiffres</td><td>prendre la tension</td></tr>
<tr><td>la glycémie (le taux de sucre dans le sang)</td><td>selon l'appareil</td><td>contrôler la glycémie</td></tr>
<tr><td>le poids</td><td>en kilogrammes (kg)</td><td>peser la personne</td></tr>
</table>
`,
    },
    {
      title: "3.3 – Vocabulaire des soins, des repas, de la mobilité, de la vie quotidienne et des émotions",
      content: `<h3>Introduction</h3>
<p>Voici les mots de l'accompagnement quotidien : toilette, repas, déplacements, aides techniques, vie quotidienne et émotions.</p>

<h3>1. Les soins d'hygiène et de confort</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mot ou expression</th><th>Sens simple</th><th>Exemple</th></tr>
<tr><td>la toilette (complète, partielle, au lavabo, au lit)</td><td>le lavage du corps</td><td>« Amina aide Mme Lefèvre pour la toilette au lavabo. »</td></tr>
<tr><td>le gant de toilette, la serviette, le savon, le gel douche</td><td>matériel de toilette</td><td>« Je prépare un gant propre pour le visage. »</td></tr>
<tr><td>l'habillage / le déshabillage</td><td>mettre / enlever les vêtements</td><td>« Elle choisit ses vêtements, je l'aide à les enfiler. »</td></tr>
<tr><td>la protection (anatomique), le change</td><td>produit absorbant pour l'incontinence / le fait de la changer</td><td>« Change effectué à 14 h, protection souillée. »</td></tr>
<tr><td>l'incontinence (urinaire, fécale)</td><td>perte involontaire d'urine ou de selles</td><td>« Elle est gênée par son incontinence : discrétion. »</td></tr>
<tr><td>l'intimité, la pudeur</td><td>respect du corps et de la vie privée</td><td>« Je ferme la porte et je couvre la personne avec une serviette. »</td></tr>
</table>

<h3>2. Les repas, l'alimentation et l'hydratation</h3>
<h4>Les textures</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Texture</th><th>Description</th></tr>
<tr><td>normale</td><td>alimentation habituelle, en morceaux</td></tr>
<tr><td>hachée</td><td>la viande ou les aliments sont coupés très finement</td></tr>
<tr><td>moulinée / mixée</td><td>les aliments sont passés au mixeur, texture lisse</td></tr>
<tr><td>en purée</td><td>texture lisse et épaisse, sans morceaux</td></tr>
<tr><td>boissons épaissies (eau gélifiée)</td><td>liquides rendus plus épais pour éviter les fausses routes, selon la prescription</td></tr>
</table>
<p>Une <strong>fausse route</strong> se produit quand un aliment ou un liquide « passe de travers » (vers les voies respiratoires) : la personne tousse, s'étouffe, devient rouge. C'est une situation d'urgence qui demande d'alerter immédiatement selon la procédure. La texture est décidée par l'équipe soignante : l'aidant applique ce qui est prévu et ne la modifie pas.</p>
<h4>Les régimes</h4>
<ul>
<li><strong>régime sans sel</strong> (ou pauvre en sel) ;</li>
<li><strong>régime diabétique</strong> (contrôle des sucres) : c'est le cas de M. Benali ;</li>
<li><strong>régime sans résidus</strong>, <strong>régime hyperprotéiné</strong> (enrichi), <strong>régime sans gluten</strong> ;</li>
<li><strong>régime confessionnel ou choix personnel</strong> : sans porc, végétarien, etc. Les goûts et les convictions de la personne sont respectés.</li>
</ul>
<h4>L'hydratation</h4>
<p>un verre, un gobelet, un verre à bec, une paille, une carafe, une bouteille, une tisane, un jus de fruits ; <em>la fiche d'hydratation</em> (ou feuille de surveillance des boissons) sur laquelle on note la quantité bue. Exemple : « M. Benali a bu trois verres d'eau dans la matinée ; je l'ai noté sur la fiche. »</p>

<h3>3. La mobilité et les aides techniques</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Aide technique</th><th>Utilité</th><th>Exemple</th></tr>
<tr><td>la canne (simple, tripode)</td><td>aide à la marche, un appui</td><td>« Il marche avec sa canne dans l'appartement. »</td></tr>
<tr><td>le déambulateur (le cadre de marche, le rollator à roulettes)</td><td>aide à la marche avec deux mains</td><td>« Elle se déplace avec son déambulateur jusqu'à la salle à manger. »</td></tr>
<tr><td>le fauteuil roulant (manuel, électrique)</td><td>déplacement assis</td><td>« Je mets les freins du fauteuil avant le transfert. »</td></tr>
<tr><td>le lève-personne (verticalisateur, lève-malade)</td><td>appareil pour soulever et transférer une personne</td><td>« Le transfert se fait au lève-personne, à deux, selon le protocole. »</td></tr>
<tr><td>le lit médicalisé (lit électrique)</td><td>lit réglable en hauteur, avec relève-buste</td><td>« Je baisse le lit en position basse pour la nuit. »</td></tr>
<tr><td>la barre d'appui</td><td>barre fixée au mur pour se tenir</td><td>« Il se tient à la barre d'appui pour se lever des toilettes. »</td></tr>
<tr><td>le rehausseur de toilettes</td><td>surélève le siège des WC</td><td>« Le rehausseur aide Mme Lefèvre à s'asseoir. »</td></tr>
<tr><td>le tapis antidérapant</td><td>évite de glisser</td><td>« Je vérifie que le tapis antidérapant est bien posé. »</td></tr>
<tr><td>le coussin (matelas) anti-escarres</td><td>prévient les escarres (plaies de pression)</td><td>« Le coussin anti-escarres est sur le fauteuil. »</td></tr>
<tr><td>la téléassistance (le bip, le médaillon)</td><td>appel d'urgence depuis le domicile</td><td>« M. Benali porte son médaillon de téléassistance. »</td></tr>
<tr><td>la sonnette (l'appel malade)</td><td>appel du personnel en établissement</td><td>« La sonnette est à portée de main. »</td></tr>
</table>
<p>Verbes : se lever, s'asseoir, se coucher, se tourner, marcher, se déplacer, perdre l'équilibre, glisser, tomber, se relever, soutenir, guider, transférer (du lit au fauteuil).</p>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Distinguer :</strong> <em>se lever</em> (passer de couché ou assis à debout) / <em>se relever</em> (se lever après une chute) / <em>soulever</em> (porter quelqu'un ou quelque chose vers le haut). Après une chute, on ne relève pas la personne seul sans évaluation : on la rassure, on ne la laisse pas seule et on alerte selon la procédure.</p>
</div>

<h3>4. La vie quotidienne et l'accompagnement</h3>
<ul>
<li><strong>Logement</strong> : la chambre, le salon, la cuisine, la salle de bains, les toilettes (les WC), le couloir, l'ascenseur, l'escalier, le balcon ; ranger, aérer, faire le lit, passer l'aspirateur, laver le sol, faire la vaisselle, sortir les poubelles.</li>
</ul>

<h3>5. Les émotions et l'état psychologique</h3>
<p>Savoir nommer les émotions permet de mieux comprendre la personne et de transmettre son état à l'équipe (et notamment à Mme Colin, la psychologue).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Émotion (nom)</th><th>Adjectif / verbe</th><th>Signes possibles</th></tr>
<tr><td>la joie</td><td>joyeux / joyeuse, content(e), heureux / heureuse</td><td>sourit, chante, plaisante</td></tr>
<tr><td>la tristesse</td><td>triste, avoir le moral bas, pleurer</td><td>pleure, parle peu, reste dans sa chambre</td></tr>
<tr><td>la peur, l'inquiétude, l'angoisse</td><td>avoir peur, inquiet / inquiète, angoissé(e), anxieux / anxieuse</td><td>pose beaucoup de questions, ne veut pas rester seul(e)</td></tr>
<tr><td>la colère</td><td>en colère, énervé(e), agacé(e), s'énerver</td><td>crie, refuse, repousse</td></tr>
<tr><td>l'agitation</td><td>agité(e), nerveux / nerveuse</td><td>marche sans arrêt, ne tient pas en place</td></tr>
<tr><td>le calme, la sérénité</td><td>calme, apaisé(e), détendu(e), serein(e)</td><td>se repose, accepte le soin</td></tr>
</table>
<p>Verbes utiles : <em>rassurer, apaiser, réconforter, encourager, écouter, consoler, valoriser, respecter un refus</em>.</p>
<blockquote><p>Exemple : « Mme Lefèvre était <strong>angoissée</strong> ce soir parce que sa fille n'est pas venue. Je l'ai <strong>écoutée</strong>, je l'ai <strong>rassurée</strong> et elle s'est <strong>apaisée</strong> après le dîner. Je le signale pour que l'équipe puisse en parler avec Mme Colin. »</p></blockquote>

`,
    },
    {
      title: "3.4 – Vocabulaire institutionnel, expressions téléphoniques, expressions empathiques et mots de liaison",
      content: `<h3>1. Les sigles et les structures du secteur</h3>
<p>Le secteur utilise beaucoup de <strong>sigles</strong>, souvent sans les expliquer : il faut les reconnaître vite.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Sigle</th><th>Signification</th><th>En deux mots</th></tr>
<tr><td>EHPAD</td><td>Établissement d'hébergement pour personnes âgées dépendantes</td><td>lieu de vie médicalisé pour personnes âgées (ex. : Résidence « Les Glycines »)</td></tr>
<tr><td>SSIAD</td><td>Service de soins infirmiers à domicile</td><td>soins réalisés à domicile sur prescription médicale</td></tr>
<tr><td>SAAD</td><td>Service d'aide et d'accompagnement à domicile</td><td>aide à la vie quotidienne à domicile (ex. : Domicile Services Est) ; on rencontre aussi le sigle SAD, service autonomie à domicile</td></tr>
<tr><td>MDPH</td><td>Maison départementale des personnes handicapées</td><td>lieu d'accueil, d'information et d'instruction des demandes liées au handicap</td></tr>
<tr><td>APA</td><td>Allocation personnalisée d'autonomie</td><td>aide financière pour les personnes âgées en perte d'autonomie</td></tr>
<tr><td>PCH</td><td>Prestation de compensation du handicap</td><td>aide financière pour compenser les besoins liés au handicap</td></tr>
<tr><td>CCAS</td><td>Centre communal d'action sociale</td><td>service social de la commune</td></tr>
<tr><td>CVS</td><td>Conseil de la vie sociale</td><td>instance où résidents, familles et personnel donnent leur avis sur le fonctionnement de l'établissement</td></tr>
<tr><td>ESAT</td><td>Établissement et service d'aide par le travail</td><td>structure où des personnes handicapées exercent une activité professionnelle adaptée</td></tr>
<tr><td>IME</td><td>Institut médico-éducatif</td><td>accueil d'enfants et d'adolescents en situation de handicap</td></tr>
<tr><td>MAS</td><td>Maison d'accueil spécialisée</td><td>accueil d'adultes très dépendants nécessitant une surveillance et des soins constants</td></tr>
<tr><td>FAM</td><td>Foyer d'accueil médicalisé</td><td>accueil d'adultes handicapés ayant besoin d'une aide et de soins</td></tr>
</table>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Article et genre :</strong> on dit <em>un</em> EHPAD, <em>le</em> SSIAD, <em>la</em> MDPH (la maison), <em>l'</em>APA (l'allocation, féminin), <em>la</em> PCH (la prestation), <em>le</em> CCAS (le centre), <em>le</em> CVS (le conseil), <em>un</em> ESAT, <em>un</em> IME, <em>une</em> MAS (la maison), <em>un</em> FAM (le foyer). Le genre du sigle est celui du <strong>premier nom</strong>.</p>
</div>

<h3>2. Les professions</h3>
<ul>
<li><strong>un / une aide à domicile</strong>, <strong>un / une auxiliaire de vie</strong> : aide aux actes de la vie quotidienne (Joseph) ;</li>
<li><strong>un accompagnant / une accompagnante éducatif(ve) et social(e) (AES)</strong> : accompagnement au quotidien (Amina) ;</li>
<li><strong>un aide-soignant / une aide-soignante (AS)</strong> : soins d'hygiène et de confort, avec l'infirmier ;</li>
<li><strong>un infirmier / une infirmière (IDE)</strong> : soins infirmiers, médicaments, surveillance (Mme Royer, infirmière coordinatrice) ;</li>
<li><strong>un / une cadre de santé</strong> : organise le service et encadre l'équipe (M. Garnier) ;</li>
<li><strong>le médecin traitant</strong>, <strong>le / la psychologue</strong> (Mme Colin), <strong>le / la kinésithérapeute</strong>, <strong>l'ergothérapeute</strong> (aides techniques, aménagement) ;</li>
<li><strong>l'agent de service (ASH)</strong> : entretien, service des repas ; <strong>le / la secrétaire médico-social(e)</strong> : accueil, téléphone, rendez-vous.</li>
</ul>

<h3>3. Les documents professionnels</h3>
<p>le projet personnalisé, le plan d'aide, le plan de soins, le cahier de liaison, les transmissions, le dossier de soins (confidentiel), le contrat de séjour, le planning, la fiche d'événement indésirable (pour signaler un incident selon la procédure).</p>

<h3>4. Les expressions téléphoniques</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Moment</th><th>Expressions</th></tr>
<tr><td>Décrocher</td><td>« Résidence Les Glycines, Amina à l'appareil, bonjour. » / « Domicile Services Est, bonjour, Joseph, aide à domicile. »</td></tr>
<tr><td>Se présenter quand on appelle</td><td>« Bonjour, ici Joseph, de Domicile Services Est. Je vous appelle au sujet de M. Benali. »</td></tr>
<tr><td>Demander l'interlocuteur</td><td>« Pourrais-je parler à Mme Royer, s'il vous plaît ? » / « Est-ce que je pourrais parler à la personne qui s'occupe des plannings ? »</td></tr>
<tr><td>Faire patienter</td><td>« Ne quittez pas, je vous la passe. » / « Un instant, s'il vous plaît. » / « Je vous mets en attente. »</td></tr>
<tr><td>Proposer un message</td><td>« Voulez-vous laisser un message ? » / « Je peux prendre un message. » / « Elle vous rappellera dès que possible. »</td></tr>
<tr><td>Faire répéter / épeler</td><td>« Pouvez-vous répéter, s'il vous plaît ? » / « Pourriez-vous épeler votre nom ? » / « Vous pouvez parler un peu plus lentement ? »</td></tr>
<tr><td>Vérifier</td><td>« Je récapitule : vous êtes Mme Benali, vous souhaitez avancer le rendez-vous à jeudi, c'est bien ça ? »</td></tr>
<tr><td>Prendre congé</td><td>« Merci de votre appel. » / « Bonne fin de journée. » / « Au revoir, madame. »</td></tr>
</table>
<h3>5. Les expressions empathiques et les formules de politesse</h3>
<h4>Montrer qu'on comprend</h4>
<ul>
<li>« Je comprends que ce soit difficile pour vous. »</li>
<li>« Je vois que vous êtes inquiète. » / « Vous semblez fatigué aujourd'hui. »</li>
<li>« Je suis désolé(e) pour ce qui vous arrive. »</li>
<li>« Prenez votre temps, je vous écoute. »</li>
<li>« Je suis là, vous n'êtes pas seul(e). »</li>
</ul>
<h4>Rassurer sans promettre ce qu'on ne peut pas tenir</h4>
<ul>
<li>« Je vais transmettre votre question à l'infirmière, elle vous répondra. » (et non « Ce n'est rien » ou « Ne vous inquiétez pas, tout va bien »)</li>
<li>« Je préviens l'équipe tout de suite. »</li>
</ul>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Vouvoiement :</strong> on vouvoie les personnes accompagnées, leurs familles et les interlocuteurs extérieurs (« Madame Lefèvre, vous voulez… »), sauf si la personne le demande et si le projet personnalisé le prévoit. On utilise « Madame » / « Monsieur » + nom de famille, jamais « mamie » ou « papi ».</p>
</div>

<h3>6. Les mots de liaison (connecteurs)</h3>
<p>Les mots de liaison organisent un message : ils indiquent l'ordre, la cause, la conséquence, l'opposition. Ils sont explicitement évalués dans l'épreuve E3.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Fonction</th><th>Mots de liaison</th><th>Exemple</th></tr>
<tr><td>Ordre, chronologie</td><td>d'abord, tout d'abord, ensuite, puis, après, enfin, pour finir</td><td>« D'abord, j'ai aidé M. Benali à se lever, ensuite il a pris son petit-déjeuner, enfin nous sommes sortis. »</td></tr>
<tr><td>Ajout</td><td>et, aussi, de plus, en plus, également</td><td>« Elle a mal au dos ; de plus, elle a peu dormi. »</td></tr>
<tr><td>Cause</td><td>parce que, car, comme (en début de phrase), puisque, à cause de (négatif), grâce à (positif)</td><td>« Comme il pleuvait, nous ne sommes pas sortis. » / « Grâce au déambulateur, elle marche seule. »</td></tr>
<tr><td>Conséquence</td><td>donc, alors, c'est pourquoi, par conséquent, si bien que</td><td>« Il a refusé de boire, donc je l'ai noté et j'ai prévenu l'infirmière. »</td></tr>
<tr><td>Opposition, concession</td><td>mais, cependant, pourtant, par contre, en revanche, alors que, même si, malgré</td><td>« Elle est fatiguée ; cependant, elle veut participer à l'atelier. »</td></tr>
<tr><td>But</td><td>pour, pour que, afin de, afin que</td><td>« J'ai baissé le lit afin d'éviter une chute. »</td></tr>
</table>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Pièges fréquents :</strong> <em>à cause de</em> et <em>grâce à</em> sont suivis d'un <strong>nom</strong> (« à cause de la pluie »), <em>parce que</em> d'une <strong>phrase</strong> (« parce qu'il pleut »). <em>Malgré</em> + nom ; <em>même si</em> + phrase. <em>Pour</em> + infinitif ; <em>pour que</em> + subjonctif (« pour qu'elle soit à l'aise »).</p>
</div>

`,
    },
    {
      title: "3.5 – Grammaire : les temps pour raconter et rendre compte",
      content: `<h3>Pourquoi les temps sont si importants</h3>
<p>Dans une transmission, le temps du verbe dit <strong>quand</strong> l'événement a eu lieu et <strong>s'il est terminé</strong> : « elle tombe », « elle est tombée » et « elle tombait souvent » ne donnent pas la même information.</p>

<h3>1. Le présent de l'indicatif</h3>
<p><strong>Emplois :</strong> ce qui se passe maintenant (« Il dort »), une habitude ou une vérité générale (« Elle prend sa douche le mardi »), une description de l'état actuel (« Elle est fatiguée »).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Personne</th><th>aider</th><th>accompagner</th><th>prendre</th><th>mettre</th><th>faire</th><th>venir</th></tr>
<tr><td>je / j'</td><td>aide</td><td>accompagne</td><td>prends</td><td>mets</td><td>fais</td><td>viens</td></tr>
<tr><td>tu</td><td>aides</td><td>accompagnes</td><td>prends</td><td>mets</td><td>fais</td><td>viens</td></tr>
<tr><td>il / elle / on</td><td>aide</td><td>accompagne</td><td>prend</td><td>met</td><td>fait</td><td>vient</td></tr>
<tr><td>nous</td><td>aidons</td><td>accompagnons</td><td>prenons</td><td>mettons</td><td>faisons</td><td>venons</td></tr>
<tr><td>vous</td><td>aidez</td><td>accompagnez</td><td>prenez</td><td>mettez</td><td>faites</td><td>venez</td></tr>
<tr><td>ils / elles</td><td>aident</td><td>accompagnent</td><td>prennent</td><td>mettent</td><td>font</td><td>viennent</td></tr>
</table>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Personne</th><th>devoir</th><th>pouvoir</th><th>vouloir</th><th>boire</th><th>se lever</th><th>s'asseoir</th></tr>
<tr><td>je</td><td>dois</td><td>peux</td><td>veux</td><td>bois</td><td>me lève</td><td>m'assieds</td></tr>
<tr><td>tu</td><td>dois</td><td>peux</td><td>veux</td><td>bois</td><td>te lèves</td><td>t'assieds</td></tr>
<tr><td>il / elle / on</td><td>doit</td><td>peut</td><td>veut</td><td>boit</td><td>se lève</td><td>s'assied</td></tr>
<tr><td>nous</td><td>devons</td><td>pouvons</td><td>voulons</td><td>buvons</td><td>nous levons</td><td>nous asseyons</td></tr>
<tr><td>vous</td><td>devez</td><td>pouvez</td><td>voulez</td><td>buvez</td><td>vous levez</td><td>vous asseyez</td></tr>
<tr><td>ils / elles</td><td>doivent</td><td>peuvent</td><td>veulent</td><td>boivent</td><td>se lèvent</td><td>s'asseyent</td></tr>
</table>
<h3>2. Le passé composé : l'outil n° 1 de la transmission</h3>
<p><strong>Emploi :</strong> une action <strong>terminée</strong> à un moment précis du passé. C'est le temps principal pour rendre compte : « J'ai fait la toilette », « Il a refusé le repas », « Elle est tombée à 15 h ».</p>
<p><strong>Formation :</strong> auxiliaire <em>avoir</em> ou <em>être</em> au présent + <strong>participe passé</strong>.</p>
<h4>Le participe passé</h4>
<ul>
<li>verbes en <em>-er</em> → <strong>-é</strong> : aider → aidé, accompagner → accompagné, tomber → tombé, manger → mangé ;</li>
<li>beaucoup de verbes en <em>-ir</em> → <strong>-i</strong> : dormir → dormi, finir → fini, sortir → sorti ;</li>
<li>participes irréguliers à apprendre : prendre → <strong>pris</strong>, mettre → <strong>mis</strong>, faire → <strong>fait</strong>, venir → <strong>venu</strong>, devoir → <strong>dû</strong>, pouvoir → <strong>pu</strong>, vouloir → <strong>voulu</strong>, boire → <strong>bu</strong>, s'asseoir → <strong>assis</strong>, être → <strong>été</strong>, avoir → <strong>eu</strong>, voir → <strong>vu</strong>, dire → <strong>dit</strong>.</li>
</ul>
<h4>Avoir ou être ?</h4>
<p>La plupart des verbes utilisent <strong>avoir</strong>. Utilisent <strong>être</strong> :</p>
<ol>
<li>les verbes de <strong>mouvement ou de changement d'état</strong> (à apprendre par cœur) : aller, venir (revenir, devenir), arriver, partir, entrer (rentrer), sortir, monter, descendre, tomber, rester, passer (par), retourner, naître, mourir ;</li>
<li><strong>tous les verbes pronominaux</strong> : se lever, s'asseoir, se laver, se coucher, se réveiller, s'habiller, se plaindre, se sentir, s'énerver, se calmer.</li>
</ol>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Accord du participe passé :</strong></p>
<ul>
<li>avec <strong>être</strong> : le participe s'accorde avec le <strong>sujet</strong> → « Mme Lefèvre est tombé<strong>e</strong>. » « Les résidentes sont sorti<strong>es</strong>. » « M. et Mme Martin sont arrivé<strong>s</strong>. » « Elle s'est levé<strong>e</strong> à 7 h. »</li>
<li>avec <strong>avoir</strong> : pas d'accord avec le sujet → « Elle a mangé. » « Ils ont bu. » (Accord seulement si le COD est placé <em>avant</em> : « La compote, elle l'a mangé<strong>e</strong>. » – niveau à reconnaître.)</li>
</ul>
</div>
<p><strong>Négation au passé composé :</strong> <em>ne</em> + auxiliaire + <em>pas</em> + participe → « Il <strong>n'a pas</strong> mangé. » « Elle <strong>ne s'est pas</strong> levée. »</p>

<h3>3. L'imparfait : décrire le contexte et les habitudes passées</h3>
<p><strong>Emplois :</strong></p>
<ul>
<li>décrire une <strong>situation</strong> ou un <strong>état</strong> dans le passé : « Quand je suis arrivé, M. Benali <strong>était</strong> assis dans le salon ; il <strong>transpirait</strong> et il <strong>tremblait</strong>. »</li>
<li>exprimer une <strong>habitude</strong> passée : « Avant, Mme Lefèvre <strong>marchait</strong> seule dans le parc. »</li>
<li>exprimer une action <strong>en cours</strong> interrompue par une autre (au passé composé) : « Elle <strong>prenait</strong> sa douche quand elle <strong>a glissé</strong>. »</li>
</ul>
<p><strong>Formation :</strong> radical de <em>nous</em> au présent + terminaisons <strong>-ais, -ais, -ait, -ions, -iez, -aient</strong>. Seule exception : <em>être</em> → <strong>ét-</strong> (j'étais).</p>
<p>Exemples : être → j'étais, il était, ils étaient ; avoir → il avait ; faire → il faisait ; boire → il buvait ; prendre → il prenait, nous prenions.</p>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Passé composé ou imparfait ?</strong> Imaginez un film : l'<strong>imparfait</strong> est le <em>décor</em> (ce qui était là, ce qui durait), le <strong>passé composé</strong> est l'<em>action</em> (ce qui s'est produit, un événement daté). « Il <em>faisait</em> nuit, la résidente <em>dormait</em> (décor). À 2 h, elle <em>a sonné</em> et elle <em>a demandé</em> à boire (actions). »</p>
</div>

<h3>4. Le plus-que-parfait : reconnaître une action antérieure</h3>
<p>Au niveau B1, il faut surtout <strong>reconnaître</strong> ce temps dans un texte ou un message. Il exprime une action passée <strong>avant</strong> une autre action passée.</p>
<p><strong>Formation :</strong> auxiliaire <em>avoir</em> ou <em>être</em> à l'<strong>imparfait</strong> + participe passé : « j'<strong>avais</strong> préparé », « elle <strong>était</strong> tombée ».</p>
<blockquote><p>« Quand l'infirmière est arrivée, Amina <strong>avait</strong> déjà <strong>installé</strong> Mme Lefèvre dans son fauteuil. » (L'installation a eu lieu avant l'arrivée de l'infirmière.)</p></blockquote>

<h3>5. Le futur proche et le futur simple</h3>
<h4>Le futur proche</h4>
<p><strong>Formation :</strong> <em>aller</em> au présent + infinitif. <strong>Emploi :</strong> un futur proche ou certain, très fréquent à l'oral. « Je <strong>vais</strong> vous <strong>aider</strong> à vous lever. » « Le médecin <strong>va passer</strong> cet après-midi. »</p>
<h4>Le futur simple</h4>
<p><strong>Formation :</strong> infinitif + <strong>-ai, -as, -a, -ons, -ez, -ont</strong> (verbes en -re : on enlève le <em>e</em> : prendre → prendr-). <strong>Emploi :</strong> un projet, une prévision, une promesse, un planning. « L'ergothérapeute <strong>viendra</strong> mardi. » « Je vous <strong>rappellerai</strong> demain. »</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Verbe</th><th>Radical du futur</th><th>Exemple</th></tr>
<tr><td>aider, accompagner</td><td>aider-, accompagner-</td><td>« Je l'accompagnerai au rendez-vous. »</td></tr>
<tr><td>être / avoir</td><td>ser- / aur-</td><td>« Je serai là à 9 h. » « Vous aurez la réponse demain. »</td></tr>
<tr><td>faire / aller</td><td>fer- / ir-</td><td>« Nous ferons le point vendredi. » « Il ira chez le dentiste. »</td></tr>
<tr><td>devoir / pouvoir / vouloir</td><td>devr- / pourr- / voudr-</td><td>« Vous pourrez la voir à 15 h. »</td></tr>
</table>

<h3>Exercice corrigé – Passé composé ou imparfait ?</h3>
<p>« Quand je (arriver) ___ chez M. Benali, il (être) ___ dans son lit. Il (avoir) ___ froid et il (trembler) ___. Je (appeler) ___ le service et j'(rester) ___ avec lui. »</p>
<p><strong>Corrigé :</strong> suis arrivé (action) – était (état) – avait (état) – tremblait (état) – ai appelé (action) – suis resté (action, <em>rester</em> avec être).</p>
`,
    },
    {
      title: "3.6 – Grammaire : les pronoms en contexte professionnel",
      content: `<h3>À quoi servent les pronoms ?</h3>
<p>Un pronom remplace un nom déjà cité. Il évite les répétitions et rend le message plus fluide. Comparez :</p>
<blockquote><p>« J'ai vu Mme Lefèvre. J'ai aidé Mme Lefèvre à se lever et j'ai donné à Mme Lefèvre son gilet. »<br>→ « J'ai vu Mme Lefèvre. Je <strong>l'</strong>ai aidée à se lever et je <strong>lui</strong> ai donné son gilet. »</p></blockquote>
<p>Mais un pronom mal choisi crée une confusion : il faut toujours savoir <strong>qui</strong> ou <strong>quoi</strong> il remplace. Dans une transmission, si plusieurs personnes sont citées, il vaut mieux répéter le nom que d'utiliser un pronom ambigu.</p>

<h3>1. Les pronoms COD : le, la, l', les</h3>
<p>Ils remplacent un <strong>complément d'objet direct</strong> : une personne ou une chose placée directement après le verbe, <strong>sans préposition</strong>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Remplace</th><th>Pronom</th><th>Exemple</th></tr>
<tr><td>masculin singulier</td><td>le (l' devant voyelle)</td><td>« J'aide M. Benali. » → « Je <strong>l'</strong>aide. »</td></tr>
<tr><td>féminin singulier</td><td>la (l' devant voyelle)</td><td>« J'installe Mme Lefèvre. » → « Je <strong>l'</strong>installe. » « Je prépare la chambre. » → « Je <strong>la</strong> prépare. »</td></tr>
<tr><td>pluriel</td><td>les</td><td>« Je range les vêtements. » → « Je <strong>les</strong> range. »</td></tr>
<tr><td>personnes (je, tu, nous, vous)</td><td>me, te, nous, vous</td><td>« Mme Royer <strong>nous</strong> attend en salle de réunion. »</td></tr>
</table>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Piège :</strong> en français, on dit <em>aider quelqu'un</em>, <em>appeler quelqu'un</em>, <em>écouter quelqu'un</em> et <em>attendre quelqu'un</em> (COD). On dit donc « je <strong>l'</strong>aide », « je <strong>l'</strong>appelle », « je <strong>l'</strong>écoute » et non « je lui aide », « je lui appelle ».</p>
</div>

<h3>2. Les pronoms COI : lui, leur</h3>
<p>Ils remplacent une <strong>personne</strong> introduite par la préposition <strong>à</strong>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Remplace</th><th>Pronom</th><th>Exemple</th></tr>
<tr><td>à + une personne (masculin ou féminin)</td><td>lui</td><td>« Je parle à Mme Benali. » → « Je <strong>lui</strong> parle. » « Je donne son verre à M. Benali. » → « Je <strong>lui</strong> donne son verre. »</td></tr>
<tr><td>à + plusieurs personnes</td><td>leur</td><td>« J'explique le programme aux résidents. » → « Je <strong>leur</strong> explique le programme. »</td></tr>
<tr><td>à moi, à toi, à nous, à vous</td><td>me, te, nous, vous</td><td>« Pouvez-vous <strong>me</strong> rappeler ? »</td></tr>
</table>
<p>Verbes construits avec <em>à quelqu'un</em> : <em>parler, téléphoner, répondre, dire, expliquer, donner, proposer, demander, conseiller, rappeler (quelque chose), sourire, transmettre, montrer, apporter, écrire, plaire</em>.</p>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Attention :</strong> <em>leur</em> pronom (devant le verbe) ne prend jamais de « s » : « Je <strong>leur</strong> parle. » Ne pas confondre avec <em>leurs</em> déterminant possessif : « Les résidents attendent <strong>leurs</strong> familles. »</p>
</div>

<h3>3. Le pronom y</h3>
<p><em>Y</em> remplace :</p>
<ul>
<li>un <strong>lieu</strong> (à, dans, chez, en, sur…) : « Vous allez à la salle à manger ? – Oui, j'<strong>y</strong> vais. » « Joseph va chez M. Benali le lundi. Il <strong>y</strong> va aussi le jeudi. »</li>
<li>une <strong>chose</strong> introduite par <strong>à</strong> : « Elle pense à son rendez-vous ? – Oui, elle <strong>y</strong> pense. » « Je m'habitue au nouveau planning. → Je m'<strong>y</strong> habitue. »</li>
</ul>
<h3>4. Le pronom en</h3>
<p><em>En</em> remplace :</p>
<ul>
<li>une <strong>quantité</strong> (du, de la, des, un, une, beaucoup de, deux…) : « Il a bu de l'eau ? – Oui, il <strong>en</strong> a bu. » « Combien de verres a-t-il bus ? – Il <strong>en</strong> a bu <strong>trois</strong>. » « Il reste des protections ? – Non, il n'y <strong>en</strong> a plus. »</li>
<li>une <strong>chose</strong> introduite par <strong>de</strong> : « Elle a besoin de son déambulateur. → Elle <strong>en</strong> a besoin. » « Il parle de son voyage. → Il <strong>en</strong> parle. »</li>
<li>un <strong>lieu d'origine</strong> (venir de) : « Elle revient de l'hôpital. → Elle <strong>en</strong> revient. »</li>
</ul>
<h3>5. Place des pronoms</h3>
<ul>
<li>Devant le verbe conjugué : « Je <strong>la</strong> rassure. » « Je <strong>lui</strong> réponds. »</li>
<li>Au passé composé, devant l'auxiliaire : « Je <strong>l'</strong>ai accompagné. » « Je <strong>lui</strong> ai téléphoné. » « Il <strong>en</strong> a bu. »</li>
<li>Avec un verbe + infinitif, devant l'infinitif : « Je vais <strong>l'</strong>aider. » « Vous pouvez <strong>lui</strong> parler. » « Il faut <strong>en</strong> commander. »</li>
<li>À l'impératif affirmatif, après le verbe avec un trait d'union : « Aidez-<strong>la</strong>. » « Téléphonez-<strong>lui</strong>. » « Prenez-<strong>en</strong>. » (Négatif : « Ne <strong>lui</strong> téléphonez pas. »)</li>
</ul>
<h3>6. Les pronoms toniques</h3>
<p>moi, toi, lui, elle, nous, vous, eux, elles. On les utilise :</p>
<ul>
<li>après une préposition : « Je travaille avec <strong>elle</strong>. » « C'est pour <strong>lui</strong>. » « Je pense à <strong>eux</strong>. » « Chez <strong>elle</strong>, il y a un escalier. »</li>
<li>pour insister : « <strong>Moi</strong>, je m'occupe de la toilette ; <strong>lui</strong>, il prépare le petit-déjeuner. »</li>
<li>après <em>c'est</em> : « C'est <strong>moi</strong> qui ai fait la transmission. »</li>
</ul>

<h3>7. Les pronoms relatifs : qui, que, où, dont</h3>
<p>Ils relient deux phrases et évitent de répéter un nom.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Pronom</th><th>Fonction</th><th>Exemple</th></tr>
<tr><td>qui</td><td>remplace le <strong>sujet</strong> du verbe qui suit</td><td>« Mme Royer est l'infirmière <strong>qui</strong> coordonne les soins. » (Elle coordonne.)</td></tr>
<tr><td>que (qu')</td><td>remplace le <strong>COD</strong> ; il est suivi d'un sujet</td><td>« Le déambulateur <strong>que</strong> l'ergothérapeute a proposé est léger. » (L'ergothérapeute a proposé le déambulateur.)</td></tr>
<tr><td>où</td><td>remplace un <strong>lieu</strong> ou un <strong>moment</strong></td><td>« La chambre <strong>où</strong> elle dort est au premier étage. » « Le jour <strong>où</strong> elle est arrivée, il pleuvait. »</td></tr>
<tr><td>dont</td><td>remplace un complément introduit par <strong>de</strong></td><td>« Voici le fauteuil <strong>dont</strong> il a besoin. » (avoir besoin de) « C'est la résidente <strong>dont</strong> je vous ai parlé. » (parler de) « M. Benali, <strong>dont</strong> la fille habite à côté, vit seul. » (la fille de M. Benali)</td></tr>
</table>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Astuce QCM :</strong> regardez ce qui suit le trou. S'il y a directement un <strong>verbe</strong> → <em>qui</em> (« la dame ___ attend » → qui). S'il y a un <strong>sujet + verbe</strong> → <em>que</em>, sauf si le verbe se construit avec <em>de</em> (→ <em>dont</em>) ou s'il s'agit d'un lieu / moment (→ <em>où</em>).</p>
</div>

<h3>Exercice corrigé – le, la, les, lui ou leur ?</h3>
<ol>
<li>Mme Lefèvre est fatiguée : je ___ installe dans son fauteuil.</li>
<li>Mme Benali a appelé : je ___ ai expliqué le nouveau planning.</li>
<li>Les familles attendent des nouvelles : l'équipe ___ téléphone chaque semaine.</li>
<li>Les draps sont sales : je ___ change.</li>
<li>M. Benali est seul : Joseph ___ accompagne à la pharmacie.</li>
</ol>
<p><strong>Corrigé :</strong> 1. l' (installer quelqu'un) – 2. lui (expliquer à quelqu'un) – 3. leur (téléphoner à des personnes) – 4. les (changer les draps) – 5. l' (accompagner quelqu'un).</p>
`,
    },
    {
      title: "3.7 – Grammaire : adjectifs, adverbes, prépositions, comparatifs et superlatifs",
      content: `<h3>1. Les adjectifs : accord et place</h3>
<p>L'adjectif décrit une personne ou une chose. Il s'<strong>accorde en genre et en nombre</strong> avec le nom. Dans une observation, un accord juste montre clairement de qui l'on parle : « Elle est <strong>fatiguée</strong> » / « Il est <strong>fatigué</strong> ».</p>
<h4>Le féminin</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Règle</th><th>Masculin → féminin</th></tr>
<tr><td>cas général : + e</td><td>fatigué → fatiguée ; calme → calme (déjà en -e) ; seul → seule ; content → contente</td></tr>
<tr><td>-eux → -euse</td><td>anxieux → anxieuse ; joyeux → joyeuse ; douloureux → douloureuse ; heureux → heureuse</td></tr>
<tr><td>-if → -ive</td><td>agressif → agressive ; attentif → attentive ; vif → vive</td></tr>
<tr><td>-er → -ère</td><td>léger → légère ; premier → première ; dernier → dernière</td></tr>
<tr><td>irréguliers</td><td>beau → belle ; nouveau → nouvelle ; vieux → vieille ; blanc → blanche ; sec → sèche ; doux → douce ; faux → fausse</td></tr>
</table>
<h4>Le pluriel</h4>
<ul>
<li>cas général : + s → fatigué<strong>s</strong>, calme<strong>s</strong> ;</li>
<li>-eux et -s ne changent pas : anxieux, gros ;</li>
<li>-al → -aux : médical → médicaux ; social → sociaux ; normal → normaux (mais au féminin : médicales, sociales).</li>
</ul>
<h4>La place de l'adjectif</h4>
<p>En général, l'adjectif se place <strong>après</strong> le nom : une chambre <em>calme</em>, une douleur <em>forte</em>, un régime <em>diabétique</em>. Quelques adjectifs courts et fréquents se placent <strong>avant</strong> : <em>petit, grand, bon, mauvais, beau, jeune, vieux, nouveau, premier, dernier</em> (« une <strong>petite</strong> plaie », « une <strong>mauvaise</strong> nuit »).</p>
<h3>2. Les adverbes</h3>
<p>L'adverbe précise un verbe, un adjectif ou un autre adverbe. Il est <strong>invariable</strong>.</p>
<h4>Les adverbes en -ment</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Règle</th><th>Exemples</th></tr>
<tr><td>adjectif au féminin + -ment</td><td>lent → lente → <strong>lentement</strong> ; doux → douce → <strong>doucement</strong> ; calme → <strong>calmement</strong> ; régulier → régulière → <strong>régulièrement</strong> ; attentif → attentive → <strong>attentivement</strong></td></tr>
<tr><td>adjectif terminé par une voyelle au masculin : masculin + -ment</td><td>vrai → <strong>vraiment</strong> ; poli → <strong>poliment</strong> ; absolu → <strong>absolument</strong></td></tr>
<tr><td>-ant → -amment ; -ent → -emment (prononcé « -amment »)</td><td>suffisant → <strong>suffisamment</strong> ; constant → <strong>constamment</strong> ; patient → <strong>patiemment</strong> ; récent → <strong>récemment</strong> ; prudent → <strong>prudemment</strong></td></tr>
<tr><td>irréguliers</td><td>bon → <strong>bien</strong> ; mauvais → <strong>mal</strong> ; gentil → <strong>gentiment</strong></td></tr>
</table>
<h4>Les adverbes de fréquence</h4>
<p>Du plus fréquent au moins fréquent : <strong>toujours</strong> → <strong>souvent</strong> → <strong>régulièrement</strong> → <strong>parfois / de temps en temps / quelquefois</strong> → <strong>rarement</strong> → <strong>ne… jamais</strong>. Autres : <em>tous les jours, chaque matin, une fois par semaine, deux fois par jour, d'habitude, habituellement</em>.</p>
<p><strong>Place</strong> : après le verbe conjugué (« Elle mange <strong>peu</strong>. ») ; au passé composé, les adverbes courts se placent entre l'auxiliaire et le participe (« Elle a <strong>bien</strong> dormi. » « Il a <strong>déjà</strong> pris son petit-déjeuner. » « Elle a <strong>peu</strong> mangé. »).</p>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Bon / bien, mauvais / mal :</strong> <em>bon</em> et <em>mauvais</em> sont des adjectifs (avec un nom) ; <em>bien</em> et <em>mal</em> sont des adverbes (avec un verbe). « Une <strong>bonne</strong> nuit » / « Elle a <strong>bien</strong> dormi. » « Un <strong>mauvais</strong> appétit » / « Il a <strong>mal</strong> mangé. »</p>
</div>

<h3>3. Les prépositions</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Préposition</th><th>Emplois principaux</th><th>Exemples</th></tr>
<tr><td>à</td><td>lieu (ville, endroit précis), heure, destinataire, moyen (à pied), caractéristique</td><td>« Elle habite à Montreuil. » « Rendez-vous à 14 h. » « Je parle à l'infirmière. » « Il va à pied. » « Un verre à bec. »</td></tr>
<tr><td>de</td><td>origine, appartenance, contenu, cause</td><td>« Il revient de l'hôpital. » « La chambre de Mme Lefèvre. » « Un verre d'eau. » « Il tremble de froid. »</td></tr>
<tr><td>chez</td><td>chez + <strong>personne</strong> (domicile ou professionnel)</td><td>« Joseph va chez M. Benali. » « Elle a rendez-vous chez le dentiste. »</td></tr>
<tr><td>dans</td><td>à l'intérieur de ; dans + durée (futur)</td><td>« Elle est dans sa chambre. » « Le médecin passe dans une heure. »</td></tr>
<tr><td>en</td><td>pays féminins, mois, saisons (sauf printemps), moyens de transport fermés, matière, état, durée nécessaire</td><td>« En janvier. » « En hiver. » « En voiture, en ambulance. » « En bonne santé. » « Il s'habille en dix minutes. »</td></tr>
<tr><td>avec / sans</td><td>accompagnement, moyen / absence</td><td>« Elle marche avec son déambulateur. » « Il est sorti sans sa canne. »</td></tr>
<tr><td>depuis / pendant / il y a</td><td>durée qui continue / durée limitée / moment passé</td><td>« Il a mal depuis hier. » « Elle a dormi pendant deux heures. » « Elle est tombée il y a une heure. »</td></tr>
</table>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Contractions :</strong> à + le = <strong>au</strong> ; à + les = <strong>aux</strong> ; de + le = <strong>du</strong> ; de + les = <strong>des</strong>. « Je vais <strong>au</strong> secrétariat. » « Je reviens <strong>du</strong> salon. » « Je parle <strong>aux</strong> familles. » (Pas de contraction avec <em>la</em> et <em>l'</em> : à la, à l', de la, de l'.)</p>
</div>

<h3>4. Les comparatifs et les superlatifs</h3>
<h4>Le comparatif</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Avec</th><th>Supériorité (+)</th><th>Égalité (=)</th><th>Infériorité (−)</th></tr>
<tr><td>un adjectif ou un adverbe</td><td>plus … que</td><td>aussi … que</td><td>moins … que</td></tr>
<tr><td>un nom</td><td>plus de … que</td><td>autant de … que</td><td>moins de … que</td></tr>
<tr><td>un verbe</td><td>verbe + plus que</td><td>verbe + autant que</td><td>verbe + moins que</td></tr>
</table>
<p>« Aujourd'hui, elle est <strong>plus</strong> calme <strong>qu'</strong>hier. » « Il marche <strong>moins</strong> vite <strong>que</strong> la semaine dernière. » « Elle a bu <strong>autant d'</strong>eau <strong>que</strong> lundi. » « Il dort <strong>plus que</strong> d'habitude. »</p>
<p><strong>Formes irrégulières :</strong> bon → <strong>meilleur</strong> (« Son appétit est <strong>meilleur</strong> »), bien → <strong>mieux</strong> (« Elle marche <strong>mieux</strong> »), mauvais → <strong>pire</strong> ou plus mauvais. On ne dit pas « plus bon » ni « plus bien ».</p>
<h4>Le superlatif</h4>
<p>le / la / les + <strong>plus</strong> ou <strong>moins</strong> + adjectif (+ de) : « C'est <strong>la</strong> chambre <strong>la plus</strong> calme <strong>de</strong> l'étage. » « C'est le moment <strong>le moins</strong> fatigant <strong>de</strong> la journée. » Irréguliers : <strong>le meilleur</strong>, <strong>le mieux</strong>. Avec un verbe : « C'est le matin qu'elle mange <strong>le plus</strong>. »</p>

<h3>Exercice corrigé – Choisir la préposition</h3>
<ol>
<li>Joseph va ___ M. Benali tous les matins. (chez / à)</li>
<li>Elle a mal ___ hier soir. (depuis / pendant)</li>
<li>Le médecin passera ___ une heure. (dans / en)</li>
<li>M. Benali habite ___ Montreuil. (à / en)</li>
<li>Elle se déplace ___ son déambulateur. (avec / par)</li>
</ol>
<p><strong>Corrigé :</strong> 1. chez (personne) – 2. depuis (la douleur continue) – 3. dans (moment futur) – 4. à (ville) – 5. avec.</p>
`,
    },
    {
      title: "3.8 – Grammaire : verbes modaux, conditionnel, gérondif, voix passive et négation",
      content: `<h3>1. Les verbes modaux : devoir, pouvoir, vouloir, falloir</h3>
<p>Les verbes modaux sont suivis d'un <strong>infinitif</strong>. Ils expriment l'obligation, la possibilité, la permission, la volonté. Ils sont très utiles pour donner une consigne, demander une autorisation ou respecter le choix d'une personne.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Verbe</th><th>Sens</th><th>Exemples professionnels</th></tr>
<tr><td>devoir + infinitif</td><td>obligation ; probabilité</td><td>« Je <strong>dois</strong> signaler toute chute. » « Vous <strong>devez</strong> vous laver les mains avant le repas. » « Elle <strong>doit</strong> être fatiguée après sa sortie. » (probabilité)</td></tr>
<tr><td>pouvoir + infinitif</td><td>capacité ; permission ; demande</td><td>« Il <strong>peut</strong> marcher seul avec sa canne. » « Vous <strong>pouvez</strong> entrer. » « <strong>Pouvez</strong>-vous m'aider pour le transfert ? »</td></tr>
<tr><td>vouloir + infinitif</td><td>volonté, souhait</td><td>« Elle <strong>veut</strong> rester dans sa chambre. » « Vous <strong>voulez</strong> que j'ouvre la fenêtre ? »</td></tr>
<tr><td>il faut + infinitif / il faut que + subjonctif</td><td>nécessité (forme impersonnelle, seulement avec <em>il</em>)</td><td>« <strong>Il faut</strong> proposer à boire toutes les heures. » « <strong>Il faut que</strong> je prévienne l'infirmière. »</td></tr>
</table>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Il faut :</strong> le verbe <em>falloir</em> ne se conjugue qu'avec <em>il</em> : il faut (présent), il fallait (imparfait), il a fallu (passé composé), il faudra (futur), il faudrait (conditionnel). On ne dit jamais « je faut » ou « tu faut ». Négatif : « <strong>Il ne faut pas</strong> laisser la personne seule après une chute. » (= c'est interdit).</p>
</div>

<h3>2. Le conditionnel présent</h3>
<p><strong>Formation :</strong> radical du <strong>futur</strong> + terminaisons de l'<strong>imparfait</strong> (-ais, -ais, -ait, -ions, -iez, -aient).</p>
<p>Formes utiles : je voudrais, je pourrais, je devrais, j'aimerais, ce serait, vous pourriez, vous auriez, il faudrait.</p>
<h4>Emploi 1 : la politesse</h4>
<p>Le conditionnel adoucit une demande. Il est indispensable au téléphone et avec les familles.</p>
<ul>
<li>« Je <strong>voudrais</strong> parler à Mme Royer, s'il vous plaît. » (plus poli que « je veux »)</li>
<li>« <strong>Pourriez</strong>-vous me rappeler cet après-midi ? »</li>
<li>« <strong>Auriez</strong>-vous un moment pour faire le point ? »</li>
<li>« J'<strong>aimerais</strong> vous poser une question sur le planning. »</li>
<li>« Est-ce que vous <strong>accepteriez</strong> de décaler le rendez-vous ? »</li>
</ul>
<h4>Emploi 3 : l'hypothèse avec si</h4>
<p><strong>Si + imparfait → conditionnel présent</strong> (hypothèse sur le présent ou le futur) :</p>
<ul>
<li>« <strong>Si</strong> M. Benali <strong>avait</strong> une barre d'appui, il <strong>se lèverait</strong> plus facilement. »</li>
<li>« <strong>Si</strong> j'<strong>étais</strong> à votre place, j'<strong>appellerais</strong> le service. »</li>
</ul>
<p>À ne pas confondre avec <strong>si + présent → futur ou impératif</strong> (condition réaliste) : « <strong>Si</strong> elle <strong>a</strong> de la fièvre, j'<strong>appellerai</strong> l'infirmière. » « <strong>Si</strong> vous <strong>avez</strong> une question, <strong>appelez</strong>-nous. »</p>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Règle d'or :</strong> jamais de conditionnel juste après <em>si</em>. On dit « Si j'<strong>avais</strong> le temps… » et non « Si j'aurais le temps… ».</p>
</div>
<h3>3. Le gérondif</h3>
<p><strong>Formation :</strong> <strong>en</strong> + participe présent. Le participe présent se forme avec le radical de <em>nous</em> au présent + <strong>-ant</strong> : nous parl-ons → <em>en parlant</em> ; nous fais-ons → <em>en faisant</em> ; nous pren-ons → <em>en prenant</em> ; nous buv-ons → <em>en buvant</em>. Irréguliers : être → <em>en étant</em>, avoir → <em>en ayant</em>, savoir → <em>en sachant</em>.</p>
<p>Le sujet du gérondif est <strong>le même</strong> que celui du verbe principal. Il exprime la <strong>simultanéité</strong> (« Il est tombé <strong>en se levant</strong>. »), la <strong>manière</strong> (« On rassure une personne <strong>en parlant</strong> doucement. ») ou la <strong>condition</strong> (« <strong>En buvant</strong> régulièrement, il évitera la déshydratation. »).</p>

<h3>4. La voix passive</h3>
<p>À la voix active, le sujet <strong>fait</strong> l'action : « L'infirmière a prévenu le médecin. » À la voix passive, le sujet <strong>subit</strong> l'action : « Le médecin <strong>a été prévenu</strong> par l'infirmière. »</p>
<p><strong>Formation :</strong> <em>être</em> (au temps voulu) + <strong>participe passé accordé avec le sujet</strong> (+ <em>par</em> + agent).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Temps</th><th>Voix active</th><th>Voix passive</th></tr>
<tr><td>présent</td><td>L'équipe accompagne les résidents.</td><td>Les résidents <strong>sont accompagnés</strong> par l'équipe.</td></tr>
<tr><td>passé composé</td><td>Les pompiers ont transporté M. Benali.</td><td>M. Benali <strong>a été transporté</strong> par les pompiers.</td></tr>
<tr><td>futur</td><td>L'ergothérapeute livrera le fauteuil.</td><td>Le fauteuil <strong>sera livré</strong> par l'ergothérapeute.</td></tr>
</table>
<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Ne pas confondre :</strong> « Elle <em>est tombée</em> » est un passé composé avec être (verbe de mouvement), pas une voix passive. Pour reconnaître la voix passive, demandez-vous : « Par qui ? » Si la question a du sens (« La chambre a été nettoyée – par qui ? par l'agent de service »), c'est un passif.</p>
</div>

<h3>5. La négation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Forme</th><th>Sens</th><th>Exemple</th></tr>
<tr><td>ne … pas</td><td>négation simple</td><td>« Il <strong>ne</strong> veut <strong>pas</strong> se lever. »</td></tr>
<tr><td>ne … plus</td><td>une action qui a cessé</td><td>« Elle <strong>ne</strong> marche <strong>plus</strong> seule depuis sa chute. »</td></tr>
<tr><td>ne … jamais</td><td>à aucun moment</td><td>« Il <strong>ne</strong> sort <strong>jamais</strong> sans sa canne. »</td></tr>
<tr><td>ne … rien</td><td>aucune chose</td><td>« Elle <strong>n'</strong>a <strong>rien</strong> mangé ce midi. »</td></tr>
<tr><td>ne … personne</td><td>aucune personne</td><td>« Il <strong>n'</strong>a vu <strong>personne</strong> de la journée. »</td></tr>
<tr><td>ne … que</td><td>restriction (= seulement)</td><td>« Elle <strong>n'</strong>a bu <strong>qu'</strong>un verre d'eau. »</td></tr>
<tr><td>ne … ni … ni</td><td>double négation</td><td>« Il <strong>ne</strong> veut <strong>ni</strong> boire <strong>ni</strong> manger. »</td></tr>
</table>
<p><strong>Place :</strong> <em>ne</em> avant le verbe conjugué (et avant les pronoms), <em>pas</em> après. Au passé composé : « Il <strong>n'a pas</strong> dormi. » Mais <em>personne</em> se place après le participe : « Je <strong>n'</strong>ai vu <strong>personne</strong>. » Avec un infinitif : « Merci de <strong>ne pas</strong> déranger. » « Il faut veiller à <strong>ne pas</strong> la brusquer. »</p>
<p>À l'oral familier, le <em>ne</em> disparaît souvent (« il veut pas ») : à l'écrit professionnel et à l'examen, il faut <strong>toujours l'écrire</strong>.</p>
<h3>Exercice corrigé – Modaux, conditionnel, gérondif, passif</h3>
<ol>
<li>Rendez la demande polie : « Je veux parler au cadre de santé. »</li>
<li>Conjuguez : « Si elle (avoir) ___ un fauteuil électrique, elle (être) ___ plus autonome. »</li>
<li>Gérondif : « Il s'est fait mal (se lever) ___. »</li>
<li>Voix passive : « L'infirmière a prévenu la famille. »</li>
<li>Négation : « Quelqu'un est venu ? – Non, ___. »</li>
</ol>
<p><strong>Corrigé :</strong> 1. « Je <strong>voudrais</strong> parler au cadre de santé, s'il vous plaît. » – 2. avait / serait (si + imparfait → conditionnel) – 3. en se levant – 4. « La famille <strong>a été prévenue</strong> par l'infirmière. » – 5. personne n'est venu.</p>`,
    },
    {
      title: "3.9 – Vocabulaire du module : glossaire récapitulatif",
      content: `<h3>Mode d'emploi du glossaire</h3>
<p>Ce glossaire rassemble, par ordre alphabétique, les mots essentiels du module avec une <strong>définition simple</strong>. Les noms sont donnés avec leur article (le genre est utile pour les accords).</p>

<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mot</th><th>Définition simple</th></tr>
<tr><td>l'aide technique (f.)</td><td>objet ou appareil qui compense une difficulté (canne, déambulateur, barre d'appui…)</td></tr>
<tr><td>alerter (v.)</td><td>prévenir rapidement un responsable ou un service d'un danger ou d'un problème</td></tr>
<tr><td>l'APA (f.)</td><td>allocation personnalisée d'autonomie : aide financière pour les personnes âgées en perte d'autonomie</td></tr>
<tr><td>l'autonomie (f.)</td><td>capacité à faire les choses seul et à faire ses propres choix</td></tr>
<tr><td>la barre d'appui (f.)</td><td>barre fixée au mur pour se tenir</td></tr>
<tr><td>la bientraitance (f.)</td><td>manière d'accompagner qui respecte la personne, ses choix et son bien-être</td></tr>
<tr><td>le cahier de liaison (m.)</td><td>cahier laissé au domicile pour communiquer entre intervenants et famille</td></tr>
<tr><td>le CCAS (m.)</td><td>centre communal d'action sociale : service social de la commune</td></tr>
<tr><td>le change (m.)</td><td>action de changer la protection d'une personne incontinente</td></tr>
<tr><td>la chute (f.)</td><td>le fait de tomber</td></tr>
<tr><td>la confidentialité (f.)</td><td>obligation de ne pas divulguer les informations sur la personne</td></tr>
<tr><td>les constantes (f. pl.)</td><td>mesures de l'état de santé (température, pouls, tension…)</td></tr>
<tr><td>le CVS (m.)</td><td>conseil de la vie sociale : instance où résidents et familles donnent leur avis</td></tr>
<tr><td>le déambulateur (m.)</td><td>cadre de marche, avec ou sans roulettes</td></tr>
<tr><td>la déglutition (f.)</td><td>action d'avaler</td></tr>
<tr><td>la dépendance (f.)</td><td>besoin d'aide d'une autre personne pour les actes de la vie quotidienne</td></tr>
<tr><td>la déshydratation (f.)</td><td>manque d'eau dans le corps</td></tr>
<tr><td>désorienté / désorientée (adj.)</td><td>qui ne sait plus où il est, quel jour ou quelle heure il est</td></tr>
<tr><td>le dossier de soins (m.)</td><td>ensemble des informations de santé et de soins d'une personne</td></tr>
<tr><td>l'échelle de douleur (f.)</td><td>outil pour mesurer l'intensité de la douleur (par exemple de 0 à 10)</td></tr>
<tr><td>l'EHPAD (m.)</td><td>établissement d'hébergement pour personnes âgées dépendantes</td></tr>
<tr><td>l'empathie (f.)</td><td>capacité à comprendre ce que l'autre ressent</td></tr>
<tr><td>l'ergothérapeute (m. ou f.)</td><td>professionnel qui adapte les gestes, le logement et les aides techniques</td></tr>
<tr><td>l'escarre (f.)</td><td>plaie causée par une pression prolongée sur la peau</td></tr>
<tr><td>essoufflé / essoufflée (adj.)</td><td>qui respire avec difficulté, qui manque de souffle</td></tr>
<tr><td>la fausse route (f.)</td><td>aliment ou liquide qui passe « de travers » dans les voies respiratoires</td></tr>
<tr><td>le fauteuil roulant (m.)</td><td>siège à roues pour se déplacer assis</td></tr>
<tr><td>la fiche d'hydratation (f.)</td><td>document où l'on note ce que la personne boit</td></tr>
<tr><td>la fiche d'événement indésirable (f.)</td><td>document qui sert à signaler un incident selon la procédure</td></tr>
<tr><td>la glycémie (f.)</td><td>taux de sucre dans le sang</td></tr>
<tr><td>gonflé / gonflée (adj.)</td><td>plus gros que la normale (par exemple les chevilles)</td></tr>
<tr><td>le handicap (m.)</td><td>limitation durable d'une activité ou de la participation à la vie sociale</td></tr>
<tr><td>l'hydratation (f.)</td><td>le fait de boire, d'apporter de l'eau au corps</td></tr>
<tr><td>l'incontinence (f.)</td><td>perte involontaire d'urine ou de selles</td></tr>
<tr><td>l'intimité (f.)</td><td>ce qui est privé, personnel ; respect du corps de la personne</td></tr>
<tr><td>le lève-personne (m.)</td><td>appareil qui soulève une personne pour la transférer</td></tr>
<tr><td>le lit médicalisé (m.)</td><td>lit électrique réglable en hauteur et en position</td></tr>
<tr><td>le malaise (m.)</td><td>sensation soudaine de se sentir mal, parfois avec perte de connaissance</td></tr>
<tr><td>la MDPH (f.)</td><td>maison départementale des personnes handicapées</td></tr>
<tr><td>le médaillon de téléassistance (m.)</td><td>bouton porté sur soi pour appeler à l'aide depuis le domicile</td></tr>
<tr><td>l'observation (f.)</td><td>ce que le professionnel voit et entend, noté de façon objective</td></tr>
<tr><td>l'œdème (m.)</td><td>gonflement d'une partie du corps</td></tr>
<tr><td>l'ordonnance (f.)</td><td>document du médecin qui prescrit un traitement</td></tr>
<tr><td>la PCH (f.)</td><td>prestation de compensation du handicap</td></tr>
<tr><td>la personne de confiance (f.)</td><td>personne choisie pour accompagner et, si besoin, exprimer la volonté de la personne</td></tr>
<tr><td>le pilulier (m.)</td><td>boîte où les médicaments sont préparés par jour et par heure</td></tr>
<tr><td>la plaie (f.)</td><td>blessure de la peau</td></tr>
<tr><td>le plan d'aide (m.)</td><td>document qui précise les interventions prévues au domicile</td></tr>
<tr><td>le projet personnalisé (m.)</td><td>objectifs d'accompagnement définis avec la personne</td></tr>
<tr><td>la protection (f.)</td><td>produit absorbant utilisé en cas d'incontinence</td></tr>
<tr><td>la pudeur (f.)</td><td>gêne à montrer son corps ; sentiment à respecter</td></tr>
<tr><td>rassurer (v.)</td><td>calmer l'inquiétude de quelqu'un</td></tr>
<tr><td>le régime (m.)</td><td>alimentation adaptée (sans sel, diabétique…)</td></tr>
<tr><td>le rehausseur (m.)</td><td>accessoire qui surélève le siège des toilettes</td></tr>
<tr><td>le résident / la résidente</td><td>personne qui vit dans un établissement</td></tr>
<tr><td>la rougeur (f.)</td><td>zone de la peau devenue rouge</td></tr>
<tr><td>le SAAD (m.)</td><td>service d'aide et d'accompagnement à domicile</td></tr>
<tr><td>signaler (v.)</td><td>informer un responsable d'un fait observé</td></tr>
<tr><td>somnolent / somnolente (adj.)</td><td>qui a envie de dormir, qui s'endort facilement</td></tr>
<tr><td>le SSIAD (m.)</td><td>service de soins infirmiers à domicile</td></tr>
<tr><td>le symptôme (m.)</td><td>signe de maladie que la personne ressent ou que l'on observe</td></tr>
<tr><td>la tension artérielle (f.)</td><td>pression du sang dans les artères</td></tr>
<tr><td>la texture (f.)</td><td>consistance d'un aliment (normale, hachée, mixée…)</td></tr>
<tr><td>la toilette (f.)</td><td>lavage du corps</td></tr>
<tr><td>le transfert (m.)</td><td>passage d'une personne d'un endroit à un autre (lit → fauteuil)</td></tr>
<tr><td>les transmissions (f. pl.)</td><td>informations transmises d'un professionnel ou d'une équipe à l'autre</td></tr>
<tr><td>le traitement (m.)</td><td>ensemble des médicaments ou soins prescrits</td></tr>
<tr><td>les troubles cognitifs (m. pl.)</td><td>difficultés de mémoire, d'attention, d'orientation</td></tr>
<tr><td>l'urgence (f.)</td><td>situation grave qui demande une action immédiate</td></tr>
<tr><td>le vertige (m.)</td><td>impression que tout tourne</td></tr>
<tr><td>le vouvoiement (m.)</td><td>le fait de dire « vous » par respect</td></tr>
</table>

`,
    },
    {
      title: "3.10 – Quiz corrigé de type E3",
      content: `<h3>Consignes</h3>
<p>Ce quiz reprend le format de l'épreuve E3 : <strong>4 sections</strong>, <strong>28 questions</strong> à choix multiples (l'épreuve réelle en compte 40), une seule bonne réponse par question. Mettez-vous en conditions réelles : <strong>21 minutes</strong> chrono (le rythme de l'épreuve : environ 45 secondes par question), sans dictionnaire. Comptez ensuite vos points : l'objectif est d'atteindre au moins <strong>23 / 28</strong> (80 %).</p>

<h3>Section A – Expressions et vocabulaire professionnel</h3>
<ol>
<li>Mme Lefèvre se déplace avec un cadre de marche à roulettes. C'est : a) un lève-personne b) un déambulateur c) un rehausseur d) un pilulier</li>
<li>« Elle a du mal à avaler. » Elle a des troubles de la : a) digestion b) respiration c) déglutition d) mémoire</li>
<li>Au téléphone, pour faire patienter : a) « Raccrochez. » b) « Ne quittez pas. » c) « Au revoir. » d) « C'est fini. »</li>
<li>La structure qui instruit les demandes liées au handicap : a) l'EHPAD b) la MDPH c) le CVS d) le SSIAD</li>
<li>Une plaie causée par une pression prolongée s'appelle : a) une escarre b) un œdème c) un vertige d) une nausée</li>
<li>Formule empathique adaptée face à une fille inquiète : a) « Ce n'est pas mon problème. » b) « Calmez-vous ! » c) « Je comprends votre inquiétude, je transmets votre question à l'infirmière. » d) « Tout va bien, c'est rien. »</li>
<li>« Pourriez-vous épeler votre nom ? » signifie : a) dire votre nom lettre par lettre b) répéter plus fort c) écrire votre adresse d) raccrocher</li>
</ol>

<h3>Section B – Temps et verbes</h3>
<ol start="8">
<li>Hier soir, Mme Lefèvre ___ dans le couloir. a) tombe b) est tombée c) a tombé d) tombera</li>
<li>Demain, l'ergothérapeute ___ à 10 h. a) venait b) est venu c) viendra d) vient de venir</li>
<li>Les résidentes se sont ___ près de la fenêtre. a) assis b) assise c) assises d) asseoir</li>
<li>Il ___ prévenir l'infirmière en cas de chute. a) faut b) faudrait que c) faux d) fallait que</li>
<li>Formule la plus polie : a) « Je veux un rendez-vous. » b) « Je voudrais un rendez-vous, s'il vous plaît. » c) « Donnez-moi un rendez-vous. » d) « Il me faut un rendez-vous. »</li>
<li>Si M. Benali ___ une barre d'appui, il se lèverait plus facilement. a) a b) aura c) aurait d) avait</li>
<li>Il s'est fait mal ___ du lit. a) en se levant b) en se lever c) en levé d) se levant en</li>
</ol>

<h3>Section C – Pronoms et prépositions</h3>
<ol start="15">
<li>Mme Benali a appelé ; je ___ ai expliqué le planning. a) la b) l' c) lui d) leur</li>
<li>Il a bu de l'eau ? – Oui, il ___ a bu trois verres. a) y b) le c) en d) lui</li>
<li>C'est le fauteuil ___ il a besoin. a) que b) qui c) où d) dont</li>
<li>Joseph va ___ M. Benali le lundi. a) à b) chez c) en d) dans</li>
<li>Elle a mal ___ dos depuis ce matin. a) à le b) au c) à la d) aux</li>
<li>Elle a mal à la tête ___ hier. a) pendant b) il y a c) depuis d) dans</li>
<li>Le médecin passera ___ une heure. a) en b) dans c) depuis d) il y a</li>
</ol>

<h3>Section D – Mots de liaison, adjectifs, adverbes et tournures</h3>
<ol start="22">
<li>Il a refusé son repas ___ il avait mal au ventre. a) donc b) parce qu' c) cependant d) pour</li>
<li>___ son déambulateur, elle marche seule. a) À cause de b) Grâce à c) Parce que d) Malgré que</li>
<li>Aujourd'hui, il marche ___ qu'hier. a) plus bien b) meilleur c) mieux d) plus bon</li>
<li>Mme Lefèvre est ___ ce soir. a) inquiet b) inquiète c) inquiets d) inquiètes</li>
<li>Il ne veut ___ boire ___ manger. a) pas… pas b) ni… ni c) rien… rien d) jamais… que</li>
<li>Elle ___ a bu qu'un verre d'eau. a) n' b) ne pas c) pas d) rien</li>
<li>Voix passive : « La famille ___ par l'infirmière. » a) a prévenu b) a été prévenue c) est prévenant d) prévient</li>
</ol>

<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>N°</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>b</td><td>Le déambulateur (rollator) est un cadre de marche ; le lève-personne sert aux transferts.</td></tr>
<tr><td>2</td><td>c</td><td>La déglutition = l'action d'avaler.</td></tr>
<tr><td>3</td><td>b</td><td>« Ne quittez pas » = restez en ligne.</td></tr>
<tr><td>4</td><td>b</td><td>MDPH = maison départementale des personnes handicapées.</td></tr>
<tr><td>5</td><td>a</td><td>L'escarre est une plaie de pression ; l'œdème est un gonflement.</td></tr>
<tr><td>6</td><td>c</td><td>Elle reconnaît l'émotion et oriente vers la bonne personne, sans fausse promesse.</td></tr>
<tr><td>7</td><td>a</td><td>Épeler = dire lettre par lettre.</td></tr>
<tr><td>8</td><td>b</td><td><em>Hier soir</em> → passé composé ; <em>tomber</em> se conjugue avec être ; accord au féminin.</td></tr>
<tr><td>9</td><td>c</td><td><em>Demain</em> → futur simple de <em>venir</em> : viendra.</td></tr>
<tr><td>10</td><td>c</td><td>Verbe pronominal → être ; accord avec le sujet féminin pluriel.</td></tr>
<tr><td>11</td><td>a</td><td><em>Il faut</em> + infinitif. « Il faudrait que » demanderait un subjonctif ; « faux » est un adjectif.</td></tr>
<tr><td>12</td><td>b</td><td>Conditionnel de politesse + « s'il vous plaît ».</td></tr>
<tr><td>13</td><td>d</td><td>Si + imparfait → conditionnel. Jamais de conditionnel après <em>si</em>.</td></tr>
<tr><td>14</td><td>a</td><td>Gérondif d'un verbe pronominal : <em>en se levant</em>.</td></tr>
<tr><td>15</td><td>c</td><td><em>Expliquer à quelqu'un</em> → COI singulier <em>lui</em>.</td></tr>
<tr><td>16</td><td>c</td><td>Quantité (de l'eau, trois verres) → <em>en</em>.</td></tr>
<tr><td>17</td><td>d</td><td><em>Avoir besoin de</em> → <em>dont</em>.</td></tr>
<tr><td>18</td><td>b</td><td><em>Chez</em> + personne.</td></tr>
<tr><td>19</td><td>b</td><td>À + le = <em>au</em>.</td></tr>
<tr><td>20</td><td>c</td><td>La douleur commence hier et continue → <em>depuis</em>.</td></tr>
<tr><td>21</td><td>b</td><td>Moment futur à partir de maintenant → <em>dans</em>.</td></tr>
<tr><td>22</td><td>b</td><td>Cause + phrase → <em>parce que</em> (élision devant <em>il</em>).</td></tr>
<tr><td>23</td><td>b</td><td>Cause positive + nom → <em>grâce à</em>.</td></tr>
<tr><td>24</td><td>c</td><td>Comparatif de <em>bien</em> → <em>mieux</em>.</td></tr>
<tr><td>25</td><td>b</td><td>Accord féminin singulier : <em>inquiète</em>.</td></tr>
<tr><td>26</td><td>b</td><td>Double négation : <em>ne… ni… ni</em>.</td></tr>
<tr><td>27</td><td>a</td><td>Restriction <em>ne… que</em> : « Elle n'a bu qu'un verre. »</td></tr>
<tr><td>28</td><td>b</td><td>Passif : être + participe accordé (<em>prévenue</em>).</td></tr>
</table>

<div style="background:#f5f7fb;border-left:4px solid #2b6cb0;padding:10px 14px;margin:12px 0">
<p><strong>Analyse de vos erreurs :</strong> pour chaque erreur, notez dans votre carnet la règle concernée (ex. : « dont = de + … ») et inventez une nouvelle phrase avec cette règle, tirée de votre propre travail. C'est la méthode la plus efficace pour ne pas refaire la même erreur le jour de l'épreuve.</p>
</div>`,
    },
    {
      title: "3.11 – Cas pratique corrigé : corriger une transmission et un message",
      content: `<h3>La situation</h3>
<p>Nous sommes un jeudi, en fin de matinée. Joseph, aide à domicile chez Domicile Services Est (service fictif), vient de terminer son intervention chez M. Rachid Benali, 79 ans, diabétique. Il doit faire deux écrits :</p>
<ol>
<li>une <strong>transmission</strong> dans le cahier de liaison, lue par les autres intervenants et par la famille ;</li>
<li>un <strong>message</strong> (SMS professionnel) à Mme Nadia Benali, la fille de M. Benali, pour l'informer et lui proposer de décaler la visite de l'ergothérapeute.</li>
</ol>
<p>Les deux textes contiennent des erreurs de temps, d'accords, de pronoms, de prépositions et de vocabulaire familier. Votre mission : <strong>les repérer, les corriger et réécrire les textes</strong> dans un français professionnel clair, en restant dans le rôle de Joseph (observer, transmettre, alerter).</p>

<h3>Document 1 – La transmission de Joseph (version avec erreurs)</h3>
<blockquote>
<p>(1) Jeudi, je suis arrivé chez M. Benali a 9h.<br>
(2) Il était pas bien, il a l'air tout blanc et il transpire.<br>
(3) Il m'a dit qu'il a pas mangé hier soir parce que il avait pas faim.<br>
(4) J'ai appelé le service et la responsable m'a dit de appeler l'infirmier du SSIAD, je lui ai appelé tout de suite.<br>
(5) L'infirmier est venu a 9h30 et il a s'occupé de lui.<br>
(6) Après, je l'ai aidé pour la toilette au lavabo, il s'est assis sur la chaise et il a lavé tout seul le haut.<br>
(7) Il a bu deux verre de eau et un thé.<br>
(8) Le tapis de la salle de bain glisse beaucoup, c'est dangereuse, il faut en changer.<br>
(9) Sa fille va venir dimanche, il m'a parlé d'elle toute la matinée, il est content.<br>
(10) J'ai pas pu faire les courses a cause qu'il était fatigué, je les ferai demain.</p>
</blockquote>

<h3>Corrigé ligne par ligne</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Ligne</th><th>Erreur(s)</th><th>Correction</th><th>Règle</th></tr>
<tr><td>1</td><td>« a 9h » : confusion <em>a</em> (verbe avoir) / <em>à</em> (préposition) ; date incomplète</td><td>« Jeudi [date], je suis arrivé chez M. Benali <strong>à 9 h</strong>. »</td><td>Préposition <em>à</em> + heure ; écrire « 9 h » avec un espace ; préciser la date dans un écrit professionnel.</td></tr>
<tr><td>2</td><td>« il était pas » : <em>ne</em> oublié ; « pas bien » et « tout blanc » imprécis et familiers ; mélange imparfait / présent (« a l'air », « transpire »)</td><td>« Il <strong>n'était pas</strong> comme d'habitude : il <strong>était pâle</strong> et il <strong>transpirait</strong>. »</td><td>Négation complète à l'écrit ; vocabulaire d'observation (<em>pâle</em>) ; description au passé → imparfait pour tous les verbes.</td></tr>
<tr><td>3</td><td>« il a pas mangé » : <em>ne</em> oublié ; concordance (discours rapporté au passé) ; « parce que il » sans élision ; « il avait pas »</td><td>« Il m'a dit qu'il <strong>n'avait pas mangé</strong> hier soir <strong>parce qu'il n'avait pas faim</strong>. »</td><td>Après « il m'a dit que », une action antérieure → plus-que-parfait ; élision <em>parce qu'</em> devant voyelle ; négation complète.</td></tr>
<tr><td>4</td><td>« de appeler » sans élision ; « je lui ai appelé » : mauvais pronom ; phrase trop longue sans heure</td><td>« J'ai appelé le service. La responsable m'a demandé <strong>d'appeler</strong> l'infirmier du SSIAD. Je <strong>l'</strong>ai appelé tout de suite, à 9 h 10. »</td><td><em>Appeler quelqu'un</em> → COD <em>l'</em> ; élision <em>d'</em> ; une idée par phrase ; noter l'heure de l'alerte.</td></tr>
<tr><td>5</td><td>« a 9h30 » ; « il a s'occupé » : mauvais auxiliaire</td><td>« L'infirmier est arrivé <strong>à 9 h 30</strong> et <strong>s'est occupé</strong> de M. Benali. »</td><td>Verbe pronominal → auxiliaire <em>être</em> ; « de lui » remplacé par le nom pour éviter l'ambiguïté (« lui » = Joseph ou M. Benali ?).</td></tr>
<tr><td>6</td><td>« Après » vague ; « je l'ai aidé pour la toilette » acceptable mais imprécis ; « il a lavé tout seul le haut » : verbe pronominal manquant et ordre maladroit</td><td>« <strong>Ensuite</strong>, avec l'accord de l'infirmier, j'ai aidé M. Benali pour la toilette au lavabo. Il s'est assis sur la chaise et <strong>il s'est lavé seul le haut du corps</strong>. »</td><td><em>Se laver</em> (pronominal) → être ; mot de liaison <em>ensuite</em> ; valoriser l'autonomie (« seul »).</td></tr>
<tr><td>7</td><td>« deux verre » : pluriel oublié ; « de eau » sans élision</td><td>« Il a bu <strong>deux verres d'eau</strong> et un thé (sans sucre, comme d'habitude). Je l'ai noté sur la fiche d'hydratation. »</td><td>Pluriel après un nombre ; élision <em>d'eau</em> ; noter les boissons. (Préciser « sans sucre » seulement si c'est ce qui a été servi.)</td></tr>
<tr><td>8</td><td>« la salle de bain » (on écrit souvent <em>salle de bains</em>) ; « c'est dangereuse » : accord incorrect ; « il faut en changer » : ton d'ordre</td><td>« Le tapis de la salle de bains glisse : <strong>c'est dangereux</strong>. Je propose de le remplacer par un tapis antidérapant ; je le signale au service et à Mme Benali. »</td><td>Après <em>c'est</em>, l'adjectif reste au masculin singulier ; proposer et signaler plutôt qu'ordonner ; vocabulaire précis (<em>antidérapant</em>).</td></tr>
<tr><td>10</td><td>« J'ai pas pu » : <em>ne</em> oublié ; « a cause qu'il » : construction impossible</td><td>« Je <strong>n'ai pas pu</strong> faire les courses <strong>parce qu'il</strong> était fatigué (ou : <strong>à cause de</strong> sa fatigue). Je les ferai demain matin. »</td><td><em>À cause de</em> + nom ; <em>parce que</em> + phrase ; négation complète ; futur pour l'engagement.</td></tr>
</table>

<h3>Version corrigée de la transmission</h3>
<blockquote>
<p><strong>Cahier de liaison – M. Rachid Benali – jeudi [date] – intervention de 9 h à 11 h – Joseph (Domicile Services Est)</strong></p>
<p>Je suis arrivé chez M. Benali à 9 h. Il n'était pas comme d'habitude : il était pâle et il transpirait. Il m'a dit qu'il n'avait pas mangé hier soir parce qu'il n'avait pas faim.</p>
<p>J'ai appelé le service. La responsable m'a demandé d'appeler l'infirmier du SSIAD ; je l'ai appelé à 9 h 10. L'infirmier est arrivé à 9 h 30 et s'est occupé de M. Benali.</p>
<p>Ensuite, avec l'accord de l'infirmier, j'ai aidé M. Benali pour la toilette au lavabo. Il s'est assis sur la chaise et s'est lavé seul le haut du corps. Il a bu deux verres d'eau et un thé ; je l'ai noté sur la fiche d'hydratation.</p>
<p><strong>À signaler :</strong> le tapis de la salle de bains glisse, c'est dangereux. Je propose de le remplacer par un tapis antidérapant ; j'en informe le service et Mme Benali.</p>
<p>Sa fille, Mme Benali, viendra dimanche. M. Benali m'a beaucoup parlé d'elle ; il semblait content.</p>
<p>Je n'ai pas pu faire les courses parce qu'il était fatigué. Je les ferai demain matin.</p>
<p>Joseph</p>
</blockquote>

<h3>Document 2 – Le message de Joseph à Mme Benali (version avec erreurs)</h3>
<blockquote>
<p>Slt Mme Benali, c Joseph. Votre père il était pas top ce matin, l'infirmier est passé. L'ergo devait venir lundi mais je pense que c'est mieux de le décaler, vous pouvez l'appeler ? Aussi le tapis de la salle de bain il est dangereuse, faudrait en acheter un autre. Bisous.</p>
</blockquote>
<h4>Version corrigée du message</h4>
<blockquote>
<p>Bonjour Madame Benali,</p>
<p>Je suis Joseph, l'aide à domicile de Domicile Services Est qui intervient chez votre père. Ce matin, à mon arrivée, il était pâle et il transpirait. J'ai prévenu le service et l'infirmier du SSIAD est passé à 9 h 30 pour s'occuper de lui. Le détail est noté dans le cahier de liaison.</p>
<p>Votre père était fatigué ; avec l'accord de mon service, nous vous proposons de décaler la visite de l'ergothérapeute prévue lundi. Pourriez-vous le contacter, ou préférez-vous que le service s'en charge ?</p>
<p>Par ailleurs, le tapis de la salle de bains glisse : il serait préférable de le remplacer par un tapis antidérapant.</p>
<p>Je reste à votre disposition. Vous pouvez aussi joindre le service aux heures d'ouverture.</p>
<p>Bonne journée,<br>Joseph – Domicile Services Est</p>
</blockquote>
<h3>Grille d'auto-évaluation</h3>
<p>Relisez vos propres écrits professionnels avec cette grille. Cochez chaque critère respecté.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Question à se poser</th><th>Oui / Non</th></tr>
<tr><td>Identification</td><td>Ai-je indiqué la date, l'heure, le nom de la personne et mon nom ?</td><td></td></tr>
<tr><td>Temps des verbes</td><td>Passé composé pour les actions, imparfait pour les descriptions, futur pour ce qui est prévu ?</td><td></td></tr>
<tr><td>Auxiliaires et accords</td><td><em>Être</em> avec les verbes de mouvement et pronominaux ? Participe accordé avec le sujet ?</td><td></td></tr>
<tr><td>Pronoms</td><td><em>Le / la</em> pour aider, appeler ; <em>lui / leur</em> pour parler, téléphoner, expliquer ? Aucun pronom ambigu ?</td><td></td></tr>
<tr><td>Prépositions</td><td><em>À</em> + heure / ville, <em>chez</em> + personne, <em>depuis</em> / <em>pendant</em> / <em>dans</em> bien choisis ?</td><td></td></tr>
<tr><td>Négation</td><td>Ai-je écrit <em>ne</em> à chaque négation ?</td><td></td></tr>
<tr><td>Vocabulaire</td><td>Mots précis et professionnels (pâle, essoufflé, rougeur, déambulateur) plutôt que familiers (pas top, truc) ?</td><td></td></tr>
<tr><td>Objectivité</td><td>Ai-je décrit des faits observés et rapporté les paroles de la personne, sans diagnostic ?</td><td></td></tr>
<tr><td>Rôle</td><td>Ai-je montré que j'ai alerté la bonne personne et que je n'ai pas dépassé mon rôle ?</td><td></td></tr>
<tr><td>Politesse</td><td>Formule d'appel, vouvoiement, conditionnel de politesse, formule finale et signature ?</td><td></td></tr>
<tr><td>Orthographe</td><td>Pluriels (deux verres), élisions (d'eau, parce qu'il), <em>a</em> / <em>à</em> vérifiés ?</td><td></td></tr>
</table>
`,
    },
  ],
};
