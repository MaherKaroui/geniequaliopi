import type { CourseChapter } from "../courseContent";

/** Support de cours « Réaliser un lissage brésilien » – 13 h (SYA HAIR) — chapitre 2, sections 2.6 à 2.10. */
export const SECTIONS_2_B: CourseChapter["sections"] = [
  {
    title: "2.6 – Familles de produits et actifs : ce qu'il faut exclure, ce qui impose la vigilance",
    content: `<h3>Un marché très hétérogène</h3>
<p>Sous les appellations « lissage brésilien », « lissage à la kératine », « tanin », « lissage au collagène », « botox capillaire », « lissage organique » ou « lissage sans formol », on trouve des produits de compositions très différentes. Le nom commercial ne dit presque rien de ce que contient le flacon. Certaines appellations relèvent du marketing pur (le « botox capillaire » ne contient pas la toxine botulique ; « organique » n'a pas de définition réglementaire précise pour ces produits). La seule source fiable est la <strong>liste des ingrédients</strong> (dénomination INCI) complétée par la notice et la fiche de sécurité.</p>
<h3>Les grandes familles que vous rencontrerez</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Famille (appellation courante)</th><th>Actifs généralement mis en avant</th><th>Positionnement pour Maison Kalia</th></tr>
<tr><td>Lissages contenant du formaldéhyde ou des libérateurs de formaldéhyde</td><td>Formaldéhyde, formol, méthylène glycol, et autres substances qui en libèrent</td><td><strong>Exclus</strong> : risque cancérogène et irritant, vapeurs au passage du fer</td></tr>
<tr><td>Lissages acides « sans formol », souvent à base d'acide glyoxylique ou de dérivés</td><td>Acide glyoxylique, glyoxylates, parfois associés à d'autres acides</td><td><strong>Vigilance renforcée</strong> : alertes sanitaires sur des atteintes rénales, réglementation en évolution ; décision au cas par cas, sur la base de l'information la plus récente des autorités</td></tr>
<tr><td>Lissages acides à base d'autres acides organiques et d'acides aminés</td><td>Selon les formules : acides organiques, acides aminés, protéines</td><td>Possibles s'ils sont conformes, étiquetés en français, accompagnés d'une notice et d'une fiche de sécurité, et si leur composition ne fait pas apparaître d'actif à exclure</td></tr>
<tr><td>Soins lissants ou disciplinants sans fer, ou à température modérée</td><td>Kératine hydrolysée, polymères filmogènes, huiles, silicones</td><td>Alternative douce pour les cheveux fragilisés, fins, ou quand le lissage brésilien est déconseillé ; effet plus court</td></tr>
<tr><td>Défrisants et lissages permanents (réducteurs, hydroxydes)</td><td>Thioglycolates, hydroxydes</td><td><strong>Hors champ</strong> de cette formation : autres techniques, autres risques, autres protocoles</td></tr>
</table>
<h3>Le formaldéhyde : pourquoi on l'exclut</h3>
<p>Le formaldéhyde (appelé aussi formol, ou formaline en solution) est un gaz très réactif, utilisé historiquement dans certains lissages parce qu'il fige très efficacement la kératine sous l'effet de la chaleur. Ce qu'il faut savoir :</p>
<ul>
<li>il est <strong>classé cancérogène</strong> par la réglementation européenne sur la classification des substances, et reconnu comme tel par les organismes internationaux de recherche sur le cancer ;</li>
<li>il est <strong>irritant</strong> pour les yeux, le nez, la gorge et les voies respiratoires, et <strong>sensibilisant</strong> pour la peau (il peut provoquer des allergies de contact) ;</li>
<li>le <strong>chauffage</strong> d'un produit qui en contient ou qui en libère dégage des vapeurs, précisément au moment où la coiffeuse a le visage au-dessus de la tête de la cliente et où la cliente respire au plus près du fer ;</li>
<li>l'exposition est <strong>répétée</strong> pour la coiffeuse, qui réalise la prestation plusieurs fois par semaine : c'est elle la première exposée sur la durée.</li>
</ul>
<p>Son utilisation dans les produits cosmétiques est très encadrée dans l'Union européenne. Pour un salon, la conclusion est simple : <strong>un produit de lissage dont l'efficacité repose sur le formaldéhyde ou sur ses libérateurs n'a pas sa place à la Maison Kalia</strong>, quelles que soient les promesses de résultat.</p>
<h3>Les libérateurs de formaldéhyde : le piège du « sans formol »</h3>
<p>Un produit peut afficher « sans formol » ou « 0 % formaldéhyde » tout en contenant des substances qui <strong>libèrent du formaldéhyde</strong>, en particulier lorsqu'elles sont chauffées. C'est le cas notamment du <strong>méthylène glycol</strong> (forme du formaldéhyde dissous dans l'eau : c'est en réalité la même substance), parfois présenté sous des noms proches (méthanediol). D'autres substances, utilisées comme conservateurs dans de nombreux cosmétiques, sont connues pour libérer de petites quantités de formaldéhyde ; selon la réglementation et leur concentration, leur présence peut entraîner une mention spécifique sur l'étiquette.</p>
<p>Exemples de noms INCI à repérer et à questionner sur une liste d'ingrédients de produit de lissage :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Nom pouvant apparaître sur l'étiquette</th><th>Ce que c'est</th><th>Attitude</th></tr>
<tr><td>Formaldehyde, Formalin, Formol</td><td>Formaldéhyde</td><td>Refus</td></tr>
<tr><td>Methylene Glycol, Methanediol</td><td>Formaldéhyde hydraté (même substance en solution)</td><td>Refus</td></tr>
<tr><td>DMDM Hydantoin, Imidazolidinyl Urea, Diazolidinyl Urea, Quaternium-15, Sodium Hydroxymethylglycinate, 2-Bromo-2-Nitropropane-1,3-Diol (bronopol)</td><td>Conservateurs connus pour libérer du formaldéhyde</td><td>Dans un produit destiné à être chauffé à haute température, demander une explication écrite au fournisseur ; en cas de doute, ne pas utiliser</td></tr>
<tr><td>Mention du type « contient du formaldéhyde » ou « libère du formaldéhyde »</td><td>Mention d'avertissement liée à la présence de libérateurs</td><td>Refus pour un produit de lissage chauffé</td></tr>
</table>
<p>Cette liste n'est pas exhaustive. Le bon réflexe n'est pas d'apprendre par cœur des noms chimiques, mais de <strong>ne jamais utiliser un produit dont on ne comprend pas la composition</strong>, et d'exiger du fournisseur une réponse écrite sur la présence de formaldéhyde ou de substances qui en libèrent, y compris à la chaleur.</p>
<h3>L'acide glyoxylique : une alerte sanitaire à suivre</h3>
<p>Quand le formaldéhyde a été écarté, de nombreux lissages dits « sans formol » se sont appuyés sur l'<strong>acide glyoxylique</strong> et ses dérivés. Or des <strong>cas d'atteinte rénale aiguë</strong> survenus après des lissages capillaires ont été signalés en Europe, et l'acide glyoxylique a été mis en cause comme substance suspectée. L'<strong>ANSM</strong> et d'autres autorités sanitaires européennes ont publié des alertes et des recommandations, et la réglementation sur cette substance <strong>évolue</strong>.</p>
<p>Pour une coiffeuse, cela implique :</p>
<ul>
<li>de <strong>repérer</strong> l'acide glyoxylique (Glyoxylic Acid) et ses dérivés sur la liste des ingrédients ;</li>
<li>de <strong>se tenir informée</strong> de la position la plus récente des autorités (site de l'ANSM, informations des organisations professionnelles de la coiffure, fournisseur) avant de choisir ou de continuer à utiliser un tel produit ;</li>
<li>de <strong>ne pas se fier à une information ancienne</strong> ou à un argument commercial : ce qui était admis hier peut être restreint aujourd'hui ;</li>
<li>de connaître les <strong>signes d'alerte</strong> évoqués par les autorités après un lissage (par exemple nausées, vomissements, fièvre, douleurs, malaise, irritation importante du cuir chevelu) et de conseiller à la cliente de consulter un médecin rapidement si de tels signes apparaissent dans les jours qui suivent, en indiquant qu'elle a eu un lissage et en apportant si possible le nom du produit ;</li>
<li>de <strong>déclarer</strong> un effet indésirable grave à l'ANSM au titre de la cosmétovigilance (section 2.7 et module 4).</li>
</ul>
<p>Ce support ne fixe volontairement pas de règle datée sur l'acide glyoxylique : la réglementation peut avoir changé au moment où vous lisez ces lignes. La règle professionnelle, elle, ne change pas : <strong>vérifier l'état actuel de la réglementation avant d'acheter, et appliquer le principe de précaution en cas de doute</strong>.</p>
<h3>Les autres actifs fréquents</h3>
<ul>
<li><strong>Kératine hydrolysée, protéines végétales hydrolysées, acides aminés</strong> : gainage et douceur, bien tolérés en général ; attention aux allergies connues de la cliente (certaines protéines peuvent être d'origine animale ou végétale spécifique).</li>
<li><strong>Silicones et polymères filmogènes</strong> : glisse, protection thermique, brillance ; peuvent alourdir.</li>
<li><strong>Huiles végétales</strong> : nutrition, brillance ; un excès gêne la tenue.</li>
<li><strong>Parfums</strong> : certains composants parfumants sont des allergènes connus ; leur présence au-delà de certains seuils doit être mentionnée nominativement sur l'étiquette. À vérifier pour une cliente allergique.</li>
<li><strong>Conservateurs</strong> : indispensables à la conservation d'un produit aqueux ; certains sont des libérateurs de formaldéhyde (voir plus haut).</li>
</ul>
<h3>Application : le flacon « 0 % formol » proposé à Nadia</h3>
<p>Un commercial propose à Nadia un produit importé, très bon marché, présenté comme « lissage brésilien 0 % formol, résultat garanti 6 mois ». L'étiquette est rédigée en portugais et en anglais, sans adresse de personne responsable dans l'Union européenne. Dans la liste des ingrédients, Nadia repère « Methylene Glycol ». Elle explique au commercial que le méthylène glycol est du formaldéhyde en solution, que l'étiquetage n'est pas conforme pour une vente en France et qu'elle ne travaillera pas avec ce produit. Elle note l'échange dans son carnet fournisseurs.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le nom commercial ne renseigne pas : seule la liste INCI, la notice et la fiche de sécurité permettent de juger.</li>
<li>Formaldéhyde et libérateurs (dont le méthylène glycol) : cancérogène, irritant, sensibilisant, vapeurs au fer ; à exclure.</li>
<li>« Sans formol » ne veut pas dire « sans libérateur de formaldéhyde ».</li>
<li>Acide glyoxylique : atteintes rénales aiguës signalées en Europe, alertes de l'ANSM, réglementation en évolution ; vérifier l'information la plus récente avant tout achat.</li>
<li>On n'utilise jamais un produit dont on ne comprend pas la composition.</li>
</ul></div>`,
  },
  {
    title: "2.7 – La réglementation cosmétique européenne : ce que la coiffeuse doit savoir",
    content: `<h3>Un produit de lissage est un produit cosmétique</h3>
<p>Un produit destiné à être mis en contact avec les cheveux pour les modifier, les protéger ou en améliorer l'aspect est un <strong>produit cosmétique</strong>. Dans l'Union européenne, sa mise sur le marché est encadrée par le <strong>règlement (CE) n° 1223/2009 relatif aux produits cosmétiques</strong>, directement applicable en France. Ce règlement s'applique de la même manière aux produits vendus au grand public et aux produits réservés aux professionnels.</p>
<p>La coiffeuse n'est pas fabricante : elle n'a pas à constituer elle-même les dossiers. Mais elle est <strong>utilisatrice professionnelle</strong> et elle engage sa responsabilité si elle utilise un produit manifestement non conforme ou si elle ne respecte pas les conditions d'emploi. Connaître les grands principes du règlement lui permet de reconnaître un produit en règle et de refuser les autres.</p>
<h3>Les notions clés du règlement</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Notion</th><th>Ce que cela signifie</th><th>Ce que la coiffeuse peut vérifier</th></tr>
<tr><td>Personne responsable</td><td>Tout produit cosmétique mis sur le marché européen doit avoir une personne responsable (fabricant, importateur ou mandataire) <strong>établie dans l'Union européenne</strong>. Elle garantit la conformité du produit</td><td>Le nom et l'adresse de la personne responsable figurent sur l'emballage. Absence d'adresse dans l'UE : produit à refuser</td></tr>
<tr><td>Évaluation de la sécurité</td><td>Avant la mise sur le marché, la sécurité du produit doit avoir été évaluée par une personne qualifiée, dans un rapport sur la sécurité, en tenant compte des conditions normales d'utilisation (y compris, pour un lissage, l'usage avec la chaleur prévu par la notice)</td><td>On ne peut pas consulter ce rapport, mais un fournisseur sérieux sait confirmer par écrit que le produit a fait l'objet de cette évaluation</td></tr>
<tr><td>DIP (dossier d'information sur le produit)</td><td>Dossier tenu par la personne responsable : description du produit, rapport sur la sécurité, méthode de fabrication, preuves des effets revendiqués, données sur les tests</td><td>Il est tenu à la disposition des autorités de contrôle, pas des clients. Sa simple existence est une obligation de la personne responsable</td></tr>
<tr><td>Notification CPNP</td><td>Avant la mise sur le marché, le produit est notifié sur le portail européen de notification des produits cosmétiques (CPNP)</td><td>Un fournisseur sérieux confirme que le produit est notifié</td></tr>
<tr><td>Substances interdites et restreintes</td><td>Le règlement comporte des annexes listant les substances interdites, les substances soumises à restrictions (concentration, usage, mentions d'avertissement), les colorants, conservateurs et filtres autorisés</td><td>Repérer les substances à exclure (section 2.6), vérifier les mentions d'avertissement</td></tr>
<tr><td>Étiquetage</td><td>Mentions obligatoires sur l'emballage (section 2.8), en langue française pour les produits vendus en France pour les mentions qui le requièrent</td><td>Lecture systématique de l'étiquette à la réception de chaque produit</td></tr>
<tr><td>Allégations</td><td>Les allégations (« répare », « sans formol », « naturel ») doivent être justifiées et ne pas induire en erreur</td><td>Se méfier des promesses spectaculaires et des allégations « sans » qui masquent un équivalent</td></tr>
<tr><td>Cosmétovigilance</td><td>Surveillance des effets indésirables des produits cosmétiques. Les <strong>effets indésirables graves</strong> doivent être déclarés à l'autorité nationale, en France l'<strong>ANSM</strong>, par la personne responsable et par les distributeurs ; les professionnels de santé et les utilisateurs professionnels peuvent également déclarer</td><td>Savoir reconnaître un effet indésirable, conserver le nom et le lot du produit, déclarer (module 4)</td></tr>
</table>
<h3>Qu'est-ce qu'un effet indésirable grave</h3>
<p>Le règlement distingue l'<strong>effet indésirable</strong> (une réaction nocive pour la santé humaine attribuable à l'utilisation normale ou raisonnablement prévisible d'un produit cosmétique) et l'<strong>effet indésirable grave</strong>, qui entraîne par exemple une incapacité fonctionnelle temporaire ou permanente, une hospitalisation, une mise en danger de la vie ou un décès. Une brûlure importante du cuir chevelu, une réaction allergique sévère ou une atteinte rénale nécessitant une prise en charge médicale après un lissage entrent dans cette logique. Le module 4 détaille la conduite à tenir et la fiche d'incident ; retenez ici que la traçabilité (nom du produit, numéro de lot, date, quantité utilisée) commence dès le choix et la réception du produit.</p>
<h3>Les autres règles qui touchent le salon</h3>
<ul>
<li><strong>Le droit du travail</strong> : l'employeur doit évaluer les risques, notamment chimiques, et les transcrire dans le document unique d'évaluation des risques ; les fiches de données de sécurité des produits chimiques utilisés doivent être tenues à disposition (section 2.13).</li>
<li><strong>La classification et l'étiquetage des produits chimiques</strong> : certains produits utilisés au salon (désinfectants, détergents, certains produits techniques) relèvent de la réglementation sur la classification et l'étiquetage des produits chimiques et portent des pictogrammes de danger. Les produits cosmétiques finis ont leur propre régime d'étiquetage, mais les informations de danger fournies par le fabricant (fiche de sécurité, précautions d'emploi) restent votre référence.</li>
<li><strong>La responsabilité civile professionnelle</strong> : une assurance adaptée à l'activité, qui couvre explicitement les prestations techniques comme le lissage, est indispensable. Vérifiez auprès de votre assureur que la prestation est bien couverte.</li>
</ul>
<h3>Ce que la réglementation ne fait pas à votre place</h3>
<p>Un produit conforme n'est pas un produit sans risque : c'est un produit dont la sécurité a été évaluée <strong>dans les conditions d'utilisation prévues par le fabricant</strong>. Si vous changez ces conditions (température plus élevée, temps de pose plus long, application au contact du cuir chevelu, mélange avec un autre produit, ventilation absente), vous sortez du cadre évalué. La conformité du produit et le respect de la notice vont ensemble.</p>
<h3>Application : la veille réglementaire de Nadia</h3>
<p>Nadia décide de mettre en place une veille simple : une fois par trimestre, elle consulte le site de l'ANSM (rubrique cosmétiques), les informations de son organisation professionnelle et les courriers de ses fournisseurs. Elle note dans un cahier la date, la source et ce qu'elle a retenu (par exemple : « mise à jour sur l'acide glyoxylique, vérifier la composition des produits en stock »). Lorsqu'une information concerne un produit qu'elle utilise, elle contacte le fournisseur et conserve sa réponse écrite.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Règlement (CE) n° 1223/2009 : personne responsable établie dans l'UE, évaluation de la sécurité, DIP, notification CPNP, étiquetage, cosmétovigilance.</li>
<li>Effets indésirables graves : déclaration à l'ANSM ; la traçabilité (produit, lot, date) commence dès la réception.</li>
<li>Un produit conforme est sûr dans les conditions prévues par le fabricant, pas au-delà.</li>
<li>Droit du travail : évaluation du risque chimique, document unique, fiches de sécurité à disposition.</li>
<li>Veille régulière : ANSM, organisations professionnelles, fournisseurs.</li>
</ul></div>`,
  },
  {
    title: "2.8 – Lire une étiquette et une fiche de données de sécurité",
    content: `<h3>L'étiquette : la carte d'identité du produit</h3>
<p>Chaque flacon reçu doit être lu avant d'être rangé, et relu avant d'être utilisé pour la première fois. La lecture prend deux minutes et peut éviter un accident. Les mentions principales attendues sur un produit cosmétique sont les suivantes :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Mention</th><th>Ce qu'il faut vérifier</th><th>Signal d'alerte</th></tr>
<tr><td>Nom et adresse de la personne responsable</td><td>Une adresse dans l'Union européenne</td><td>Aucune adresse, adresse uniquement hors UE, simple site internet</td></tr>
<tr><td>Contenu nominal</td><td>Volume ou poids</td><td>Absent</td></tr>
<tr><td>Date de durabilité minimale ou durée d'utilisation après ouverture</td><td>Une date « à utiliser de préférence avant » ou le symbole du pot ouvert avec une durée (par exemple 12 M)</td><td>Absente, date dépassée</td></tr>
<tr><td>Précautions particulières d'emploi</td><td>En français : mode d'emploi, mentions d'avertissement (éviter le contact avec les yeux, usage professionnel, porter des gants, etc.)</td><td>Précautions uniquement dans une langue étrangère, absence de précautions pour un produit technique</td></tr>
<tr><td>Numéro de lot</td><td>Un code de fabrication permettant d'identifier le lot</td><td>Absent : traçabilité impossible</td></tr>
<tr><td>Fonction du produit</td><td>Indiquée si elle ne ressort pas clairement de la présentation</td><td>Ambiguïté sur l'usage</td></tr>
<tr><td>Liste des ingrédients</td><td>Précédée du mot « Ingredients », en dénomination INCI, par ordre décroissant de concentration au-dessus d'un certain seuil</td><td>Liste absente, incomplète, ou incompréhensible ; présence d'actifs à exclure</td></tr>
</table>
<h3>Lire une liste INCI sans être chimiste</h3>
<p>La dénomination INCI est un nom international standardisé, souvent en anglais ou en latin. Quelques clés de lecture :</p>
<ul>
<li>les ingrédients sont classés <strong>du plus concentré au moins concentré</strong> (au-delà d'un seuil, les ingrédients très peu concentrés peuvent être listés dans n'importe quel ordre à la fin) : le premier est très souvent « Aqua » (eau) ;</li>
<li>les ingrédients parfumants peuvent apparaître sous le terme global « Parfum », mais certains allergènes connus doivent être nommés individuellement au-delà de certaines concentrations ;</li>
<li>les colorants apparaissent souvent avec un code « CI » suivi de chiffres ;</li>
<li>repérez en priorité les noms qui doivent vous arrêter (section 2.6) : formaldehyde, formalin, methylene glycol, methanediol, glyoxylic acid et dérivés, libérateurs de formaldéhyde ;</li>
<li>quand un nom vous est inconnu, cherchez sa fonction auprès d'une source fiable ou demandez au fournisseur ; ne devinez pas.</li>
</ul>
<h3>La fiche de données de sécurité (FDS)</h3>
<p>La FDS est un document normalisé destiné aux utilisateurs professionnels de produits chimiques. Elle comporte <strong>seize rubriques</strong>, toujours dans le même ordre, ce qui permet de retrouver rapidement l'information. Pour les produits cosmétiques finis, la fourniture d'une FDS n'est pas toujours exigée au sens strict par la réglementation sur les produits chimiques ; cependant, les fabricants sérieux de produits professionnels fournissent en général une FDS ou une fiche de sécurité équivalente. <strong>Exigez-la</strong> : son absence pour un produit technique destiné à être chauffé est un signal d'alerte. Pour les autres produits chimiques du salon (désinfectants, détergents), la FDS est à demander systématiquement.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Contenu</th><th>Usage au salon</th></tr>
<tr><td>1. Identification</td><td>Nom du produit, usage, fournisseur, numéro d'appel d'urgence</td><td>Vérifier que c'est bien le bon produit et la bonne version</td></tr>
<tr><td>2. Identification des dangers</td><td>Classification, pictogrammes, mentions de danger et conseils de prudence</td><td>Comprendre en un coup d'œil le niveau de danger</td></tr>
<tr><td>3. Composition</td><td>Substances dangereuses présentes et leurs plages de concentration</td><td>Repérer les substances à exclure</td></tr>
<tr><td>4. Premiers secours</td><td>Conduite à tenir en cas de contact avec la peau, les yeux, d'inhalation, d'ingestion</td><td>À connaître avant la première utilisation ; à afficher au poste si besoin</td></tr>
<tr><td>5. Lutte contre l'incendie</td><td>Moyens d'extinction adaptés</td><td>Utile pour les produits inflammables (certains sprays)</td></tr>
<tr><td>6. Dispersion accidentelle</td><td>Que faire en cas de flacon renversé</td><td>Prévoir le matériel d'absorption et de nettoyage</td></tr>
<tr><td>7. Manipulation et stockage</td><td>Conditions de stockage, incompatibilités, température</td><td>Organiser la réserve</td></tr>
<tr><td>8. Contrôles de l'exposition / protection individuelle</td><td>Ventilation recommandée, type de gants, protection des yeux, éventuellement protection respiratoire</td><td><strong>Rubrique clé</strong> pour préparer le poste</td></tr>
<tr><td>9. Propriétés physiques et chimiques</td><td>Aspect, odeur, pH, point d'éclair, etc.</td><td>Connaître le pH du produit</td></tr>
<tr><td>10. Stabilité et réactivité</td><td>Conditions à éviter (chaleur, lumière), produits de décomposition dangereux</td><td>Savoir ce que le produit peut dégager s'il est chauffé</td></tr>
<tr><td>11. Informations toxicologiques</td><td>Effets sur la santé</td><td>Comprendre les risques pour la coiffeuse et la cliente</td></tr>
<tr><td>12. Informations écologiques</td><td>Effets sur l'environnement</td><td>Gestion des rejets</td></tr>
<tr><td>13. Élimination</td><td>Comment éliminer le produit et les emballages</td><td>Gestion des déchets (section 2.13)</td></tr>
<tr><td>14. Transport</td><td>Règles de transport</td><td>Peu utile au salon</td></tr>
<tr><td>15. Informations réglementaires</td><td>Textes applicables</td><td>Repérer les restrictions particulières</td></tr>
<tr><td>16. Autres informations</td><td>Date de révision, abréviations</td><td>Vérifier que la fiche est à jour</td></tr>
</table>
<h3>Les pictogrammes de danger à connaître</h3>
<p>Sur les FDS et sur les étiquettes des produits chimiques du salon, les dangers sont signalés par des pictogrammes en losange à bord rouge. Ceux que vous croiserez le plus souvent : le point d'exclamation (irritant, sensibilisant cutané, nocif), la corrosion (brûlure de la peau, lésions oculaires graves), la flamme (inflammable), la silhouette humaine abîmée (danger grave pour la santé : cancérogène, sensibilisant respiratoire, toxique pour certains organes), l'environnement (dangereux pour le milieu aquatique). La silhouette abîmée sur la fiche d'un produit destiné à être chauffé près du visage doit vous conduire à reconsidérer son utilisation.</p>
<h3>Méthode de lecture en cinq minutes</h3>
<ol>
<li>Rubrique 1 : bon produit, bonne version, date de révision récente (rubrique 16).</li>
<li>Rubrique 2 : pictogrammes et mentions de danger.</li>
<li>Rubrique 3 : composition, recherche des substances à exclure.</li>
<li>Rubrique 8 : ventilation, gants, lunettes, protection respiratoire éventuelle.</li>
<li>Rubriques 4 et 10 : premiers secours et produits de décomposition à la chaleur.</li>
</ol>
<p>Le résultat de cette lecture est reporté sur une <strong>fiche produit</strong> d'une page que Nadia range dans le classeur du poste : nom, fournisseur, lot en cours, pH, protections, premiers secours, élimination.</p>
<h3>Exercice en binôme</h3>
<p>La formatrice remet à chaque binôme deux documents : l'étiquette et la FDS d'un produit de lissage du marché, et l'étiquette d'un produit importé sans notice française. Consigne : compléter pour chacun la grille de lecture (mentions obligatoires présentes ou non, actifs à repérer, protections indiquées, décision « utilisable / à questionner / à refuser ») et justifier la décision en trois lignes. Corrigé collectif : la décision se fonde d'abord sur l'identification de la personne responsable dans l'UE et sur les précautions en français, ensuite sur la composition, enfin sur les protections nécessaires et leur faisabilité dans le salon.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Étiquette : personne responsable dans l'UE, contenu, date ou durée après ouverture, précautions en français, numéro de lot, fonction, liste INCI.</li>
<li>Liste INCI : ordre décroissant de concentration ; repérer les actifs à exclure ; ne jamais deviner un nom inconnu.</li>
<li>FDS : seize rubriques ; priorité aux rubriques 1, 2, 3, 8, 4 et 10.</li>
<li>Exigez une FDS ou une fiche de sécurité pour tout produit technique destiné à être chauffé ; son absence est un signal d'alerte.</li>
<li>Résumer chaque produit sur une fiche d'une page rangée au poste.</li>
</ul></div>`,
  },
  {
    title: "2.9 – Choisir un fournisseur conforme et organiser la réception des produits",
    content: `<h3>Le fournisseur est votre premier contrôle qualité</h3>
<p>La plupart des incidents graves liés aux lissages impliquent des produits d'origine douteuse : achetés sur des places de marché en ligne, rapportés de voyage, vendus sans étiquetage français, reconditionnés dans des flacons sans marque. Choisir un fournisseur sérieux est donc la première mesure de prévention, avant même la ventilation et les gants.</p>
<h3>Les critères d'un fournisseur fiable</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Question à poser</th><th>Bonne réponse</th></tr>
<tr><td>Identification</td><td>Qui est la personne responsable du produit dans l'Union européenne ?</td><td>Une société identifiée, avec une adresse dans l'UE, la même que sur l'étiquette</td></tr>
<tr><td>Conformité</td><td>Le produit a-t-il fait l'objet d'une évaluation de la sécurité et d'une notification CPNP ?</td><td>Confirmation écrite, sans hésitation</td></tr>
<tr><td>Composition</td><td>Le produit contient-il du formaldéhyde, du méthylène glycol, des substances libérant du formaldéhyde, notamment à la chaleur ? De l'acide glyoxylique ou des dérivés ?</td><td>Réponse écrite, claire et cohérente avec la liste INCI</td></tr>
<tr><td>Documentation</td><td>Pouvez-vous me fournir la notice complète en français, la fiche de sécurité et la fiche technique (pH, température recommandée) ?</td><td>Documents fournis avant l'achat</td></tr>
<tr><td>Conditions d'emploi</td><td>Quelle température de fer, quelle épaisseur de mèche, quel temps de pose, quelles incompatibilités (coloration, décoloration, défrisage, henné) ?</td><td>Réponses précises, identiques à la notice</td></tr>
<tr><td>Accompagnement</td><td>Proposez-vous une assistance technique, une démonstration, un interlocuteur en cas d'incident ?</td><td>Un contact identifié, une procédure de signalement</td></tr>
<tr><td>Traçabilité</td><td>Les flacons portent-ils un numéro de lot ? Comment êtes-vous informé et informez-vous vos clients d'un rappel de lot ?</td><td>Lot sur chaque flacon, procédure de rappel</td></tr>
<tr><td>Canal de vente</td><td>Le produit est-il distribué par un réseau professionnel identifié ?</td><td>Distributeur professionnel, facture au nom du salon</td></tr>
</table>
<h3>Les signaux qui doivent faire renoncer</h3>
<ul>
<li>Étiquette sans adresse de personne responsable dans l'UE, ou uniquement en langue étrangère.</li>
<li>Produit reconditionné dans un flacon sans marque, ou vendu « en vrac ».</li>
<li>Prix anormalement bas comparé aux produits professionnels équivalents.</li>
<li>Promesses spectaculaires : « effet définitif », « raide comme un défrisage sans abîmer », « résultat garanti un an ».</li>
<li>Refus ou incapacité de fournir la fiche de sécurité ou une réponse écrite sur la composition.</li>
<li>Odeur piquante forte à l'ouverture du flacon, signalée comme « normale » par le vendeur.</li>
<li>Recommandation de températures supérieures à ce que prévoit la notice, ou de « doubler les passages » pour améliorer le résultat.</li>
</ul>
<h3>Organiser la réception et le stockage</h3>
<ol>
<li><strong>À la livraison</strong> : vérifier que le produit livré correspond à la commande (nom, contenance), que les flacons sont intacts, que l'étiquette est conforme, et relever le numéro de lot et la date de durabilité.</li>
<li><strong>Registre des produits</strong> : noter dans un tableau simple la date de réception, le produit, le fournisseur, le lot, la date limite, la date d'ouverture. Ce registre sert à la traçabilité vue au module 4 : chaque fiche cliente renverra au produit et au lot utilisés.</li>
<li><strong>Stockage</strong> : dans une réserve fermée, à l'abri de la chaleur, de la lumière et de l'humidité, hors de portée du public et des enfants, flacons bien fermés, selon la rubrique 7 de la fiche de sécurité. Ne jamais transvaser un produit dans un contenant non étiqueté.</li>
<li><strong>Rotation</strong> : premier entré, premier sorti ; respect de la durée d'utilisation après ouverture.</li>
<li><strong>Documentation</strong> : classeur au poste avec notice, fiche produit d'une page et fiche de sécurité ; version papier ou numérique accessible en quelques secondes.</li>
</ol>
<h3>Comparer deux offres : un exemple chiffré sans piège</h3>
<p>Nadia compare deux produits. Le produit A coûte plus cher au litre mais la notice indique une quantité réduite par prestation pour une chevelure mi-longue ; il est fourni avec fiche de sécurité, notice en français, assistance technique. Le produit B est moins cher, la notice française est un simple feuillet photocopié, la fiche de sécurité « sera envoyée plus tard ». Même si le coût par prestation du produit B était inférieur, l'absence de documentation suffit à l'écarter : le coût d'un incident (cliente blessée, réputation, responsabilité) n'a aucune commune mesure avec l'économie réalisée. Nadia retient A et intègre le coût produit par prestation dans son tarif.</p>
<h3>Application : le carnet fournisseurs de la Maison Kalia</h3>
<p>Nadia tient un carnet fournisseurs : pour chaque fournisseur, coordonnées, interlocuteur, documents reçus (avec date), réponses écrites aux questions sur la composition, incidents éventuels. Lorsqu'elle a écarté le produit « 0 % formol » contenant du méthylène glycol (section 2.6), elle l'y a noté avec la raison. Ce carnet lui permet, en cas de contrôle ou de question d'une cliente, de montrer qu'elle a choisi ses produits de façon raisonnée.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le fournisseur est le premier contrôle : personne responsable dans l'UE, documentation complète, réponses écrites sur la composition.</li>
<li>Signaux de renoncement : étiquette non conforme, vrac, prix anormal, promesses spectaculaires, pas de fiche de sécurité.</li>
<li>À réception : contrôle, registre (produit, lot, dates), stockage selon la fiche de sécurité, jamais de transvasement.</li>
<li>Le coût d'un incident dépasse toujours l'économie d'un produit douteux.</li>
</ul></div>`,
  },
  {
    title: "2.10 – Choisir le produit et les réglages selon la nature du cheveu",
    content: `<h3>Partir du diagnostic, pas du catalogue</h3>
<p>Le choix du produit et des réglages découle directement de la fiche diagnostic du module 1 : nature du cheveu (raide, ondulé, frisé, crépu), diamètre, densité, porosité, élasticité, longueur, traitements antérieurs (coloration, décoloration, défrisage, henné, lissage précédent), état du cuir chevelu, attentes de la cliente. Une même marque propose souvent plusieurs produits ou plusieurs dosages selon le type de cheveu ; c'est la <strong>notice du fabricant</strong> qui indique quel produit et quelle température pour quel cheveu.</p>
<h3>Tableau d'aide à la décision</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Type de cheveu</th><th>Particularités</th><th>Orientation du choix</th><th>Température et méthode (dans les limites de la notice)</th></tr>
<tr><td>Texturé : frisé, crépu, naturel non traité</td><td>Fibre souvent sèche, fragile aux points de torsion, forte densité apparente, rétraction importante</td><td>Produit prévu par le fabricant pour cheveux résistants ou texturés ; hydratation soignée avant et après ; information claire sur le résultat (discipline, pas défrisage)</td><td>Fourchette haute de la notice possible si le cheveu est sain et épais, mais jamais au-delà ; mèches très fines ; démêlage méthodique ; temps de prestation plus long à prévoir</td></tr>
<tr><td>Texturé déjà défrisé</td><td>Ponts disulfures déjà modifiés, fibre fragilisée, démarcation repousse / longueurs</td><td>Compatibilité à vérifier strictement dans la notice ; test de mèche obligatoire ; report si fragilité</td><td>Fourchette basse ; prudence sur la jonction repousse / partie défrisée</td></tr>
<tr><td>Coloré (coloration d'oxydation)</td><td>Cuticule sensibilisée, couleur pouvant légèrement évoluer</td><td>Produit compatible cheveux colorés selon la notice ; respecter l'ordre et le délai coloration / lissage</td><td>Fourchette moyenne ; adapter sur les longueurs plus poreuses</td></tr>
<tr><td>Décoloré, méché, très poreux</td><td>Fibre très fragilisée, élasticité souvent diminuée, absorption rapide</td><td>Produit prévu pour cheveux sensibilisés ou alternative douce ; test de mèche obligatoire ; refus ou report si l'élasticité est anormale</td><td>Fourchette basse de la notice ; moins de passages si la notice le prévoit ; protection des pointes</td></tr>
<tr><td>Fin</td><td>Chauffe vite, s'aplatit, s'alourdit facilement</td><td>Produit léger ou dosage réduit selon la notice ; éviter les formules très filmogènes</td><td>Fourchette basse ; peu de produit ; préserver le volume racine en respectant la distance au cuir chevelu</td></tr>
<tr><td>Épais, dense, résistant</td><td>Fibre qui supporte mieux la chaleur, long temps de travail</td><td>Produit prévu pour cheveux épais ou résistants</td><td>Fourchette moyenne à haute selon la notice ; mèches fines malgré la densité ; organiser les sections pour ne pas laisser sécher le produit</td></tr>
<tr><td>Cheveu avec henné ou colorations végétales</td><td>Réactions imprévisibles possibles avec certains produits techniques</td><td>Vérifier la notice ; test de mèche ; en cas de doute, ne pas réaliser</td><td>Selon notice et résultat du test</td></tr>
</table>
<p>Rappel : en général, les notices situent la température du fer entre 180 et 230 °C selon la nature du cheveu. Ces valeurs ne sont qu'un ordre de grandeur : <strong>la valeur de la notice du produit utilisé prime toujours</strong>, et l'on choisit la valeur la plus basse qui donne le résultat, jamais la plus haute « pour être sûre ».</p>
<h3>Les tests qui valident le choix</h3>
<ul>
<li><strong>Le test de mèche</strong> : sur une mèche discrète (nuque, dessous), application du produit et du protocole complet selon la notice. On observe le résultat, la résistance (pas de casse, pas d'aspect « paille »), le toucher, la couleur. C'est le seul moyen fiable d'anticiper la réaction d'un cheveu sensibilisé.</li>
<li><strong>Le test de tolérance</strong> : lorsque la notice le prévoit, il vise à détecter une réaction cutanée au produit, selon les modalités et le délai indiqués par le fabricant. Il est particulièrement important chez une cliente qui signale des allergies ou une peau réactive.</li>
<li><strong>La vérification de l'élasticité</strong> : déjà vue au module 1, elle est refaite sur les zones les plus sensibilisées avant la décision finale.</li>
</ul>
<p>Le résultat des tests et la décision sont notés dans la fiche cliente. Un test défavorable conduit à proposer une alternative (soin profond, soin disciplinant sans fer, report de quelques semaines avec soins à domicile) ou à refuser.</p>
<h3>Les situations où l'on ne choisit pas de produit</h3>
<ul>
<li>Contre-indication repérée au module 1 non levée : cuir chevelu lésé ou irrité, allergie connue à un composant, grossesse ou allaitement sans avis médical, pathologie respiratoire sans avis médical, traitement médical en cours sans avis.</li>
<li>Cheveux très abîmés, cassants, élasticité anormale.</li>
<li>Incompatibilité avec un traitement antérieur selon la notice, ou absence d'information sur ce traitement et test de mèche défavorable.</li>
<li>Salon ne permettant pas une ventilation suffisante le jour prévu (panne d'extracteur, par exemple).</li>
</ul>
<h3>Application : les décisions de Nadia pour ses cinq clientes</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Cliente (fictive)</th><th>Décision</th><th>Justification</th></tr>
<tr><td>Awa – crépus naturels, sains</td><td>Produit conforme prévu pour cheveux texturés, protocole complet, temps de prestation allongé</td><td>Fibre saine, élasticité correcte ; information claire donnée sur le résultat ; température dans la fourchette de la notice adaptée à une fibre épaisse, mèches très fines</td></tr>
<tr><td>Clémence – colorée</td><td>Produit compatible cheveux colorés, calendrier conforme à la notice, test de mèche</td><td>Respect de l'ordre coloration / lissage ; prévenir d'une évolution possible du reflet</td></tr>
<tr><td>Jade – mèches décolorées</td><td>Test de mèche ; si casse ou aspect paille, report et soins, sinon produit pour cheveux sensibilisés en fourchette basse</td><td>Élasticité diminuée au module 1 ; la décision dépend du test</td></tr>
<tr><td>Lucie – fins</td><td>Produit léger ou dosage réduit, température basse, peu de produit</td><td>Éviter l'aplatissement et l'effet gras ; préserver le volume racine</td></tr>
<tr><td>Mme Bertin – asthme traité</td><td>Pas de choix de produit tant que l'avis médical n'est pas obtenu ; alternative proposée : soin disciplinant sans fer</td><td>Pathologie respiratoire : on n'expose pas la cliente aux émanations sans avis médical ; on ne pose aucun diagnostic</td></tr>
</table>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le choix part du diagnostic : nature, diamètre, porosité, élasticité, traitements antérieurs, cuir chevelu, attentes.</li>
<li>Texturé : discipline, pas défrisage ; mèches très fines ; patience. Décoloré ou fin : fourchette basse, test de mèche.</li>
<li>Températures habituelles de 180 à 230 °C, mais la notice prime ; on choisit la plus basse qui donne le résultat.</li>
<li>Test de mèche et, selon la notice, test de tolérance ; résultats notés dans la fiche cliente.</li>
<li>Pas de produit tant qu'une contre-indication n'est pas levée ou que la ventilation n'est pas assurée.</li>
</ul></div>`,
  },
];
