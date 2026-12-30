import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 2.9 à 2.11. */
export const SECTIONS_2_C: CourseChapter["sections"] = [
  {
    title: "2.9 – Relecture humaine, biais et mention des contenus générés",
    content: `<h3>La relecture humaine, étape obligatoire</h3>
<p>Un contenu produit avec l'IA engage votre entreprise exactement comme un contenu écrit à la main : c'est <strong>vous</strong> qui publiez, c'est vous qui êtes responsable d'une information fausse, d'une promesse non tenue ou d'un texte blessant. La relecture humaine n'est donc pas une formalité. Elle se fait avec une grille, toujours la même :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Question de contrôle</th></tr>
<tr><td>Exactitude</td><td>Chaque fait, chiffre, date, conseil technique ou règle juridique est-il vérifié à la source ?</td></tr>
<tr><td>Promesses</td><td>Le texte promet-il un délai, un prix, un résultat que l'atelier ne peut pas garantir ?</td></tr>
<tr><td>Alignement</td><td>Le ton, les mots, les thèmes correspondent-ils à la fiche de marque ?</td></tr>
<tr><td>Originalité</td><td>Le texte contient-il une matière propre (anecdote, photo, retour client autorisé) ? Une phrase ressemble-t-elle trop à un texte existant ?</td></tr>
<tr><td>Inclusivité</td><td>Le texte et l'image excluent-ils ou caricaturent-ils une partie du public ?</td></tr>
<tr><td>Accessibilité</td><td>Texte alternatif, sous-titres relus, contraste, émojis et hashtags conformes ?</td></tr>
<tr><td>Droits</td><td>Les personnes reconnaissables ont-elles donné leur accord écrit ? Aucune œuvre, marque ou musique de tiers sans droits ?</td></tr>
<tr><td>Transparence</td><td>Faut-il signaler un contenu généré ou modifié par IA ?</td></tr>
<tr><td>Format</td><td>Le contenu respecte-t-il les codes de la plateforme (accroche, format, CTA unique) ?</td></tr>
</table>
<p>Lorsque c'est possible, faites relire par une seconde personne. Chez Vélos Brindille, un des deux mécaniciens valide chaque conseil technique avant publication.</p>
<h3>Repérer et corriger les biais</h3>
<p>Un <strong>biais</strong> est une déformation systématique. Les IA génératives apprennent à partir d'immenses quantités de textes et d'images ; elles en reproduisent les déséquilibres. Biais fréquents en marketing de contenus :</p>
<ul>
<li><strong>Biais de représentation</strong> : les images de « dirigeant » montrent surtout des hommes d'un même profil ; les cyclistes représentés sont jeunes, minces et sportifs.</li>
<li><strong>Biais culturel</strong> : exemples, saisons, réglementations ou habitudes d'un autre pays, souvent anglo-saxon.</li>
<li><strong>Biais de confirmation</strong> : l'IA a tendance à aller dans votre sens. Si vous demandez « mon idée est-elle bonne ? », elle répondra souvent oui. Demandez plutôt « quels sont les trois principaux défauts de cette idée ? ».</li>
<li><strong>Biais de nouveauté ou d'ancienneté</strong> : connaissances datées, présentées comme actuelles.</li>
</ul>
<p>Parades : préciser la diversité dans les prompts, demander explicitement le contexte français, faire critiquer le texte par l'IA puis par une personne, comparer les sorties de deux outils différents, et toujours appliquer votre propre jugement.</p>
<h3>Quand et comment signaler un contenu généré</h3>
<p>La transparence sur l'usage de l'IA relève à la fois de l'éthique, des règles des plateformes et du droit. Repères (détaillés au module 3) :</p>
<ul>
<li><strong>Le règlement européen sur l'IA</strong> (AI Act, règlement (UE) 2024/1689), article 50, applicable à partir du 2 août 2026 : les personnes qui utilisent un système d'IA pour produire un <strong>hypertrucage</strong> (image, son ou vidéo qui ressemble à des personnes, lieux ou événements réels et pourrait être pris pour authentique) doivent indiquer que le contenu a été généré ou manipulé artificiellement. Pour les <strong>textes</strong> publiés afin d'informer le public sur des questions d'intérêt public, la mention est aussi requise, sauf si le texte a fait l'objet d'une relecture humaine sous la responsabilité éditoriale d'une personne. Les fournisseurs d'outils doivent, de leur côté, marquer les contenus générés de façon détectable par machine. Le calendrier d'application peut faire l'objet d'ajustements : vérifiez-le au moment de publier.</li>
<li><strong>La loi n° 2023-451 du 9 juin 2023</strong> sur l'influence commerciale impose, dans le cadre de l'influence commerciale, les mentions « Image retouchée » ou « Image virtuelle » sur les images modifiées ou produites par IA représentant un visage ou une silhouette.</li>
<li><strong>Les règles des plateformes</strong> : plusieurs réseaux demandent d'activer une étiquette lorsqu'un contenu réaliste a été généré ou modifié par IA, et peuvent l'ajouter automatiquement.</li>
</ul>
<p>Règle pratique pour Vélos Brindille : un texte rédigé avec l'aide d'une IA puis relu et validé par Karim n'appelle pas de mention particulière ; une image réaliste générée, une voix de synthèse ou un avatar sont <strong>toujours signalés</strong> (« Visuel généré par IA », « Voix de synthèse »). Une illustration manifestement dessinée peut l'être aussi, par souci de cohérence et de confiance. En cas de doute, signalez : la transparence protège votre crédibilité.</p>
<h3>Points clés à retenir du chapitre 2</h3>
<ul>
<li>Un message se décline en formats natifs, propres à chaque plateforme.</li>
<li>Les algorithmes récompensent l'attention réelle, les interactions qui demandent un effort et la régularité tenable.</li>
<li>Un bon prompt de rédaction précise rôle, contexte, tâche, format, ton et exemples, puis s'améliore par itérations.</li>
<li>AIDA et PAS structurent un message ; l'accroche et le CTA unique décident de son efficacité.</li>
<li>Visuels et vidéos générés se vérifient, se retouchent, respectent la charte, les droits et la transparence.</li>
<li>L'accessibilité (texte alternatif, sous-titres, contrastes, langage clair, FALC) et un langage non discriminant font partie de la qualité.</li>
<li>Rien n'est publié sans relecture humaine.</li>
</ul>`,
  },
  {
    title: "2.10 – Quiz corrigé du chapitre",
    content: `<h3>Questions</h3>
<ol>
<li>Karim veut se faire découvrir par des habitants de Montreuil qui ne le suivent pas encore sur Instagram. Quel format privilégier ? a) Une story ; b) Une vidéo verticale courte ; c) Un long texte sans image ; d) Un lien vers son site.</li>
<li>Parmi ces signaux, lequel pèse généralement le plus pour un algorithme ? a) Un « j'aime » ; b) Un enregistrement ou un partage ; c) Une vue de moins d'une seconde ; d) Le nombre de hashtags.</li>
<li>Que désigne la rétention pour une vidéo courte ? a) Le nombre d'abonnés gagnés ; b) La part de la vidéo réellement regardée ; c) La durée totale de la vidéo ; d) Le nombre de commentaires.</li>
<li>Quels sont les six éléments de la méthode de prompt du module ? a) Rôle, contexte, tâche, format, ton, exemples ; b) Titre, image, texte, lien, prix, date ; c) Attention, intérêt, désir, action, suivi, relance ; d) Sujet, décor, style, lumière, format, exclusions.</li>
<li>L'IA propose un post qui affirme qu'« un vélo doit être révisé tous les 1 000 km selon la loi ». Que faites-vous ? a) Vous publiez ; b) Vous retirez ou vérifiez cette affirmation à la source avant toute publication ; c) Vous ajoutez « selon l'IA » ; d) Vous demandez à l'IA si elle est sûre et publiez si elle dit oui.</li>
<li>Dans la méthode PAS, que signifie le A ? a) Action ; b) Attention ; c) Agitation ; d) Audience.</li>
<li>Quel CTA est le mieux construit ? a) « Likez, commentez, partagez, abonnez-vous et réservez ! » ; b) « Réservez votre révision de printemps depuis notre fiche Google. » ; c) « Commentez OUI pour gagner » ; d) Pas de CTA.</li>
<li>Quel texte alternatif est le plus utile ? a) « Image » ; b) « Photo de vélo #Vélo #Montreuil » ; c) « Karim règle le dérailleur d'un vélo de ville vert posé sur un pied d'atelier » ; d) Pas de texte alternatif si la légende est longue.</li>
<li>Quelle formulation est la plus inclusive et lisible ? a) « Chers client·e·s » ; b) « Messieurs les cyclistes » ; c) « Chères clientes, chers clients » ; d) « Même votre grand-mère y arriverait ».</li>
<li>Karim publie une photo réaliste d'un atelier entièrement générée par IA. Que doit-il faire ? a) Rien, c'est une simple illustration ; b) Indiquer que l'image est générée par IA, car elle peut passer pour une photo réelle ; c) Ajouter un filtre ; d) Ne la publier qu'en story.</li>
</ol>
<h3>Corrigé et explications</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>N°</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>b</td><td>La vidéo verticale courte est le format que les plateformes diffusent le plus largement au-delà des abonnés lorsqu'elle retient l'attention. La story touche surtout les abonnés.</td></tr>
<tr><td>2</td><td>b</td><td>Les actions qui demandent un effort (enregistrer, partager, commenter) indiquent un intérêt fort. Une vue très courte est plutôt un signal négatif ; les hashtags ne sont pas un signal d'engagement.</td></tr>
<tr><td>3</td><td>b</td><td>La rétention mesure la part de la vidéo regardée ; d'où l'importance de l'accroche dans les trois premières secondes et d'une durée adaptée.</td></tr>
<tr><td>4</td><td>a</td><td>La réponse c décrit AIDA (complétée de façon fantaisiste), la réponse d décrit un prompt d'image.</td></tr>
<tr><td>5</td><td>b</td><td>C'est une hallucination probable. L'IA peut confirmer une erreur ; seule une source fiable permet de publier. Mentionner « selon l'IA » ne rend pas l'information exacte.</td></tr>
<tr><td>6</td><td>c</td><td>Problème, Agitation, Solution. L'agitation rend le problème concret, sans exagération trompeuse.</td></tr>
<tr><td>7</td><td>b</td><td>Un CTA unique, précis et facile. La réponse a disperse l'attention ; la réponse c est une incitation artificielle à l'engagement, freinée par plusieurs plateformes.</td></tr>
<tr><td>8</td><td>c</td><td>Le texte alternatif décrit ce que montre l'image et son intérêt, sans hashtags ni formule « image de ».</td></tr>
<tr><td>9</td><td>c</td><td>Le doublet est inclusif et bien lu par les lecteurs d'écran. Le point médian gêne certains lecteurs ; b exclut ; d est condescendant et stéréotypé.</td></tr>
<tr><td>10</td><td>b</td><td>Une image réaliste générée qui peut être prise pour une photo réelle doit être signalée (AI Act, article 50, et règles des plateformes). La transparence préserve la confiance.</td></tr>
</table>
<p><strong>Lecture du score</strong> : 8 bonnes réponses ou plus, notions acquises ; de 6 à 7, relisez les sections correspondant à vos erreurs ; moins de 6, reprenez le chapitre avec le formateur.</p>`,
  },
  {
    title: "2.11 – Cas pratique corrigé et grille d'auto-évaluation",
    content: `<h3>Consigne</h3>
<p>Karim BENALI lance en avril l'abonnement « entretien annuel » de Vélos Brindille pour les entreprises de Montreuil. Il dispose de photos réelles de l'atelier et d'un témoignage écrit, autorisé, d'une première entreprise cliente (une agence d'architecture de 12 personnes). Vous l'accompagnez. Produisez :</p>
<ol>
<li>le prompt structuré (six éléments) d'une publication LinkedIn destinée à Thomas, persona B2B, et deux itérations argumentées ;</li>
<li>la publication LinkedIn finale, construite avec la méthode AIDA (150 mots environ) ;</li>
<li>le script d'une vidéo verticale de 30 secondes pour Instagram, en cinq temps, avec le texte affiché ;</li>
<li>le prompt d'image d'un visuel d'illustration pour un carrousel, conforme à la charte ;</li>
<li>les éléments d'accessibilité : texte alternatif du visuel, règles appliquées aux sous-titres, contraste ;</li>
<li>la mention de transparence éventuelle pour chaque contenu, justifiée ;</li>
<li>trois points de votre relecture humaine (ce que vous avez vérifié ou corrigé).</li>
</ol>
<h3>Corrigé détaillé</h3>
<h4>1. Prompt et itérations</h4>
<p><em>« Rôle : tu es rédacteur LinkedIn pour un atelier de réparation de vélos de quartier qui s'adresse aux entreprises. Contexte : [fiche de marque] ; nous lançons en avril un abonnement d'entretien annuel : un mécanicien vient dans les locaux à dates fixes, contrôle et règle les vélos des salariés et de l'entreprise, fait les petites réparations sur place. Témoignage autorisé de l'agence cliente : [coller]. Tâche : rédige une publication LinkedIn qui fait connaître l'offre auprès de responsables des services généraux et les invite à demander une visite de diagnostic. Format : 150 mots environ, méthode AIDA, accroche en une ligne, paragraphes courts, un seul CTA, trois hashtags. Ton : professionnel, chaleureux, concret, vouvoiement, sans superlatifs. Exemples : [deux publications de l'atelier]. Interdits : aucun prix, aucun chiffre non fourni, aucune promesse de délai, aucun avantage fiscal ou social cité. Propose deux versions. »</em></p>
<p><strong>Itération 1 (fond)</strong> : l'IA avait ajouté « jusqu'à 30 % d'absentéisme en moins ». Chiffre non sourcé : supprimé, avec la consigne « n'ajoute aucune statistique ». <strong>Itération 2 (forme)</strong> : accroche trop longue et générique (« Le vélo est l'avenir de la mobilité ») ; demande d'une accroche de moins de quinze mots, centrée sur le problème de Thomas.</p>
<h4>2. Publication finale (exemple)</h4>
<p><em>« Combien de vélos de vos salariés dorment au local, faute d'entretien ? (A) Venir au travail à vélo, beaucoup en ont envie. Mais un frein qui grince ou une chaîne qui saute, et le vélo reste au garage. (I) Avec notre abonnement d'entretien annuel, un mécanicien de Vélos Brindille vient dans vos locaux à dates fixes : contrôle, réglages, petites réparations sur place. Vous n'avez rien à organiser. L'agence [nom autorisé] l'a testé : « Nos vélos sont prêts, et l'équipe roule plus sereinement. » (D) Vous êtes à Montreuil ou à proximité ? Écrivez-nous pour une première visite de diagnostic de votre parc. (A) #VéloAuTravail #MobilitéDurable #Montreuil »</em></p>
<h4>3. Script vidéo (30 secondes)</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Temps</th><th>Image</th><th>Texte affiché</th></tr>
<tr><td>0 – 3 s</td><td>Local à vélos d'entreprise, vélo au pneu à plat</td><td>Votre local à vélos ressemble à ça ?</td></tr>
<tr><td>3 – 10 s</td><td>Salariée qui renonce et part à pied (figurante consentante)</td><td>Un vélo mal entretenu reste au garage</td></tr>
<tr><td>10 – 20 s</td><td>Karim arrive avec sa caisse à outils, règle des freins, gonfle des pneus</td><td>Nous venons chez vous, à dates fixes</td></tr>
<tr><td>20 – 26 s</td><td>Salariés qui repartent à vélo</td><td>Contrôle, réglages, petites réparations</td></tr>
<tr><td>26 – 30 s</td><td>Karim face caméra</td><td>Demandez votre visite de diagnostic – lien en biographie</td></tr>
</table>
<h4>4. Prompt d'image</h4>
<p><em>« Photographie réaliste, style documentaire, d'un local à vélos lumineux dans une petite entreprise : quatre vélos de ville alignés, un mécanicien de dos réglant un frein, caisse à outils ouverte ; lumière naturelle de matinée ; tons vert sapin et jaune paille ; plan moyen ; espace libre en haut pour un titre ; format vertical 4:5 ; pas de texte, pas de logo, pas de marque visible, pas de visage. »</em> Une vraie photo d'intervention, si elle existe, est préférable.</p>
<h4>5. Accessibilité</h4>
<p>Texte alternatif : « Un mécanicien règle le frein d'un vélo de ville dans le local à vélos d'une entreprise ; trois autres vélos attendent. » Sous-titres relus (termes techniques, nom de l'atelier), deux lignes au maximum, bandeau sombre, zone de sécurité. Titre du carrousel en blanc cassé sur vert sapin, contraste vérifié au-dessus de 4,5 pour 1 ; hashtags avec majuscules ; deux émojis au plus.</p>
<h4>6. Transparence</h4>
<p>Publication LinkedIn : rédigée avec l'aide d'une IA mais relue et validée par Karim, pas de mention obligatoire. Vidéo : tournée réellement, aucune mention. Visuel du carrousel : image réaliste générée, mention « Visuel généré par IA » et étiquette de la plateforme activée.</p>
<h4>7. Relecture humaine</h4>
<p>Suppression du chiffre d'absentéisme inventé ; vérification de l'accord écrit de l'agence pour citer son nom et son témoignage, et du consentement de la figurante ; contrôle par le mécanicien que les gestes filmés sont corrects.</p>
<h3>Barème (sur 20 points)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Prompt complet (six éléments, interdits, plusieurs versions)</td><td>3</td></tr>
<tr><td>Deux itérations pertinentes, dont une correction de fond</td><td>2</td></tr>
<tr><td>Publication AIDA : accroche, bénéfice, preuve autorisée, CTA unique, ton conforme</td><td>4</td></tr>
<tr><td>Script vidéo : accroche dans les 3 premières secondes, cinq temps, texte affiché</td><td>3</td></tr>
<tr><td>Prompt d'image conforme à la charte, avec exclusions</td><td>2</td></tr>
<tr><td>Accessibilité : texte alternatif, sous-titres, contraste</td><td>3</td></tr>
<tr><td>Transparence justifiée pour chaque contenu</td><td>1</td></tr>
<tr><td>Relecture humaine : faits, droits, technique</td><td>2</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<p><strong>Lecture du résultat</strong> : 16 points et plus, compétence C2 acquise pour ce cas ; de 12 à 15, à consolider avec le formateur ; moins de 12, reprendre les sections 2.4 à 2.9. Une erreur grave (chiffre inventé publié, image réaliste générée non signalée, témoignage ou visage utilisé sans accord) rend le cas non acquis quel que soit le total.</p>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>Je choisis le format natif adapté à chaque plateforme et à mon objectif</td><td></td><td></td><td></td></tr>
<tr><td>J'explique les signaux d'engagement, la rétention et l'intérêt de la régularité</td><td></td><td></td><td></td></tr>
<tr><td>Je rédige un prompt en six éléments et je l'améliore par itérations</td><td></td><td></td><td></td></tr>
<tr><td>J'applique AIDA et PAS, j'écris des accroches et un CTA unique</td><td></td><td></td><td></td></tr>
<tr><td>Je produis un visuel cohérent avec ma charte et j'en connais les limites</td><td></td><td></td><td></td></tr>
<tr><td>J'écris le script d'une vidéo courte et je relis les sous-titres</td><td></td><td></td><td></td></tr>
<tr><td>J'applique les règles d'accessibilité (texte alternatif, contrastes, émojis, hashtags)</td><td></td><td></td><td></td></tr>
<tr><td>J'utilise un langage non discriminant et je sais produire une version facile à lire</td><td></td><td></td><td></td></tr>
<tr><td>Je repère les biais et je relis chaque contenu avec une grille</td><td></td><td></td><td></td></tr>
<tr><td>Je sais quand et comment signaler un contenu généré par IA</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
