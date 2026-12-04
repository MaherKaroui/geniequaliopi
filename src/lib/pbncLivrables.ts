/**
 * Product Builder No-Code (RNCP41480) : dossier des livrables attendus (référentiel) d'un bloc,
 * rédigé pour le projet fil rouge propre au stagiaire (rang dans la session → projet distinct).
 * Avant la date de remise (une semaine avant la soutenance du bloc) : trame vierge nominative.
 */
import { ecransApplication, galerieHTML, verbatims, appNom, schemaLivrable } from "./pbncMaquettes";
import type { FormationInfo, OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";
import { buildDocument, tableHTML } from "@/lib/docBuilder";
import { PBNC_BLOCS } from "@/lib/pbncReferentiel";
import { alea, pbncDateEvaluation, projetDe, type Projet } from "@/lib/pbncEvaluations";

const esc = (v: unknown) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fr = (d: Date) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
const nom = (s: StagiaireInfo) => `${s.prenom} ${s.nom}`.trim();
const ul = (xs: string[]) => `<ul>${xs.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const pick = <T,>(xs: T[], r: () => number) => xs[Math.floor(r() * xs.length)];

/** Date de remise des livrables du bloc : 7 jours avant la soutenance. */
export function pbncDateRemise(s: StagiaireInfo, f: FormationInfo, bloc: number): Date | null {
  const d = pbncDateEvaluation(s, f, bloc);
  return d ? new Date(d.getTime() - 7 * 86400000) : null;
}

type Ctx = { s: StagiaireInfo; remise: Date };
type Liv = (p: Projet, r: () => number, c: Ctx) => string;
const plus = (d: Date, j: number) => fr(new Date(d.getTime() + j * 86400000));
/** Champs concrets du modèle de données, adaptés au projet. */
const TABLES = (p: Projet) => [
  ["Utilisateurs", "id (UUID), nom, prénom, e-mail (unique), téléphone, rôle (usager / " + p.equipeCourt + " / admin), consentement RGPD (date), créé le"],
  ["Demandes", "id, utilisateur → Utilisateurs, type, statut (Nouvelle / En cours / Traitée / Annulée), date souhaitée, commentaire, créé le, traité par"],
  ["Ressources", "id, libellé, catégorie, capacité, disponible (oui/non)"],
  ["Notifications", "id, demande → Demandes, canal (e-mail / SMS), envoyée le, statut " + p.api],
  ["Journal", "id, utilisateur, action, horodatage, adresse IP"],
];

const ECRANS = (p: Projet) => [`Accueil / connexion`, `Tableau de bord ${p.usagerCourt}`, `Formulaire principal (${p.produit.split(" ")[0]})`, `Back-office ${p.equipeCourt}`, `Notifications et paramètres d'accessibilité`];

const LIVRABLES: Record<number, Liv[]> = {
  1: [
    (p, r) => `<p><strong>Contexte :</strong> ${esc(p.commanditaire)}, ${esc(p.structure)}. Problème constaté : ${esc(p.probleme)}.</p>
<p><strong>Parties prenantes interrogées :</strong> direction, ${esc(p.equipe)}, ${2 + Math.floor(r() * 4)} usagers représentatifs (trame d'entretien de 12 questions, entretiens adaptés aux situations de handicap).</p>
${tableHTML(["Enjeu", "Description", "Priorité"], [["Métier", esc(p.probleme), "Haute"], ["Technique", `Intégration ${esc(p.api)} et outils existants`, "Moyenne"], ["Réglementaire", `RGPD — ${esc(p.donnees)} ; RGAA`, "Haute"], ["Calendrier", "MVP livré en 10 semaines", "Moyenne"]])}
<p><strong>Préconisations priorisées :</strong> ${esc(p.produit)} en MVP ; indicateur clé : ${esc(p.kpi)}. Note validée par les décisionnaires.</p>`,
    (p, r) => `<p><strong>Protocole :</strong> questionnaire en ligne (${30 + Math.floor(r() * 60)} répondants) et ${5 + Math.floor(r() * 4)} entretiens semi-directifs, consentement RGPD recueilli.</p>
<p><strong>Constats :</strong></p>${ul([`${55 + Math.floor(r() * 30)} % des répondants confirment le problème : ${esc(p.probleme)}.`, `${esc(p.usagerCourt)} attend un parcours simple sur mobile, textes lisibles et contrastés.`, `${esc(p.equipeCourt)} souhaite réduire les saisies manuelles.`])}
<p><strong>Veille :</strong> fiches datées (éditeurs ${esc(p.front)}, ${esc(p.auto)}, communautés no-code, CNIL) ; tendances : IA intégrée, hébergement souverain, auto-hébergement (${esc(p.autoHeberge)}).</p>`,
    (p) => `${tableHTML(["Persona", "Profil", "Besoin principal"], [[esc(p.usagerCourt), esc(p.usager), "Agir en autonomie, en moins de 3 minutes"], [esc(p.equipeCourt), esc(p.equipe), "Suivre et traiter les demandes sans ressaisie"]])}
<p><strong>User journey — ${esc(p.usagerCourt)} :</strong></p>${tableHTML(["Étape", "Action", "Point de friction", "Réponse produit"], [["Déclencheur", "Besoin identifié", "Ne sait pas où s'adresser", "Lien unique par SMS / e-mail"], ["Accès", "Ouvre le service", "Mot de passe oublié", "Lien magique"], ["Action", "Réalise la démarche", "Formulaire long", "3 champs, aide contextuelle"], ["Suivi", "Reçoit la confirmation", "Incertitude", `Notification via ${esc(p.api)}`]])}`,
    (p) => `<p><strong>Spécifications fonctionnelles :</strong></p>${tableHTML(["Fonctionnalité", "Règle de gestion", "Cas limite"], [["Création de compte", "E-mail unique, consentement obligatoire", "Doublon → fusion proposée"], ["Démarche principale", `Enregistrée dans ${esc(p.base)}`, "Créneau indisponible → alternative"], ["Notifications", `Envoi via ${esc(p.api)} pour ${esc(p.apiUsage)}`, "Échec → nouvel essai à 15 min"], ["Back-office", `Accès réservé à ${esc(p.equipeCourt)} et à l'administrateur`, "Perte de droits → journalisée"]])}
<p><strong>Spécifications techniques :</strong> base ${esc(p.base)} (tables Utilisateurs, Demandes, Ressources, Journal), interface ${esc(p.front)}, scénarios ${esc(p.auto)}, tests ${esc(p.tests)}. Planification en 4 étapes d'implémentation.</p>`,
    (p) => `${tableHTML(["Critère (pondération)", esc(p.front), "Alternative 1", "Alternative 2"], [["Couverture fonctionnelle (30 %)", "4/5", "3/5", "4/5"], ["Coût mensuel (20 %)", "4/5", "5/5", "2/5"], ["RGPD / hébergement UE (20 %)", "4/5", "3/5", "4/5"], ["Accessibilité (15 %)", "4/5", "3/5", "3/5"], ["Courbe d'apprentissage (15 %)", "5/5", "4/5", "2/5"]])}
<p><strong>Stack recommandée :</strong> ${esc(p.base)} + ${esc(p.front)} + ${esc(p.auto)} + ${esc(p.api)} ; dimensionnée pour ${esc(p.volume)}, sans surdimensionnement.</p>`,
    (p, r) => `<p>Maquettes réalisées sous ${esc(p.maquette)} (contrastes AA, zones de clic ≥ 44 px, ordre de tabulation annoté) :</p>${tableHTML(["N°", "Interface", "Contenu"], ECRANS(p).map((e, k) => [String(k + 1), esc(e), k === 0 ? "Logo, connexion, aide" : k === 4 ? "Préférences, taille du texte" : "Liste, filtres, action principale"]))}${galerieHTML(ecransApplication(p, r), "Maquette")}`,
  ],
  2: [
    (p, r) => `<p><strong>Méthode :</strong> hybride Scrum / Kanban (sprints de ${pick([2, 2, 3], r)} semaines), outil ${esc(p.pilotage)}.</p>${tableHTML(["Rituel", "Fréquence", "Durée", "Objectif"], [["Daily", "Quotidien", "15 min", "Synchroniser"], ["Sprint planning", "Début de sprint", "1 h", "Engager le périmètre"], ["Revue", "Fin de sprint", "45 min", `Démonstration à ${esc(p.equipeCourt)}`], ["Rétrospective", "Fin de sprint", "45 min", "Améliorer"]])}<p>Indicateurs : vélocité, délai de cycle, jalons.</p>`,
    (p, r) => { const u = esc(p.usagerCourt), e = esc(p.equipeCourt); const us: string[][] = [
      ["Accès", `En tant que ${u}, je veux me connecter par lien magique afin de ne pas gérer de mot de passe`, "Lien reçu en moins de 30 s, valable 15 min", "Must"],
      ["Accès", `En tant que ${u}, je veux créer mon compte en 3 champs afin de commencer tout de suite`, "Consentement RGPD obligatoire, e-mail unique", "Must"],
      ["Démarche", `En tant que ${u}, je veux faire ma demande en ligne afin d'éviter d'appeler`, `Demande créée dans ${esc(p.base)} avec statut « Nouvelle »`, "Must"],
      ["Démarche", `En tant que ${u}, je veux modifier ou annuler ma demande jusqu'à 24 h avant afin de rester autonome`, "Statut « Annulée » et ressource libérée", "Must"],
      ["Suivi", `En tant que ${e}, je veux voir les demandes du jour triées par heure afin de les traiter`, "Liste filtrable par statut", "Must"],
      ["Suivi", `En tant que ${e}, je veux changer le statut d'une demande en un clic afin de gagner du temps`, "Historique dans la table Journal", "Must"],
      ["Rappels", `En tant que ${u}, je veux un rappel la veille afin de ne pas oublier`, `Envoi automatique ${esc(p.auto)} via ${esc(p.api)} à 18 h`, "Should"],
      ["Rappels", `En tant que ${e}, je veux être alerté si un envoi échoue afin de prévenir l'usager`, "E-mail d'alerte sous 15 min", "Should"],
      ["Accessibilité", `En tant que ${u}, je veux agrandir le texte afin de lire confortablement`, "Taille 100 à 200 % sans perte d'information (RGAA 10.4)", "Should"],
      ["Pilotage", `En tant que direction, je veux suivre « ${esc(p.kpi)} » afin de mesurer le gain`, "Tableau mensuel exportable", "Could"],
      ["Export", `En tant qu'administrateur, je veux exporter les données en CSV afin d'assurer la réversibilité`, "Export complet en moins d'1 min", "Could"],
    ]; return tableHTML(["ID", "Feature", "User story", "Critère d'acceptation", "MoSCoW", "Points", "Sprint"], us.map((x, k) => [`US-${String(k + 1).padStart(2, "0")}`, x[0], x[1], x[2], x[3], String(pick([1, 2, 3, 5, 8], r)), String(1 + Math.floor(k / 4))])) + `<p>Total : ${us.length} user stories réparties sur 3 sprints ; définition du « terminé » : critère d'acceptation vérifié, test passé, documenté dans ${esc(p.doc)}.</p>`; },
    (p, _r, c) => tableHTML(["Rôle", "Personne / profil", "Compétences attendues", "Disponibilité", "RACI"], [["Sponsor", `Direction de ${esc(p.commanditaire)}`, "Arbitrage, budget", "1 h / semaine", "A"], ["Product owner", esc(p.equipe), "Connaissance métier, priorisation", "4 h / semaine", "R"], ["Product builder", `${esc(nom(c.s))}`, `${esc(p.base)}, ${esc(p.front)}, ${esc(p.auto)}, UX, pilotage`, "Temps plein", "R"], ["UX designer", "Prestataire", esc(p.maquette), "C"], ["Testeur", "Usager volontaire", "Retours d'usage", "I"]]),
    (p) => tableHTML(["Support", "Destinataire", "Rythme", "Canal"], [["Météo projet", esc(p.commanditaire), "Hebdomadaire", "E-mail accessible"], ["Démonstration", "Parties prenantes", "Fin de sprint", "Visio sous-titrée"], ["Burndown / jalons", "Équipe", "Continu", esc(p.pilotage)], ["Journal de décisions", "Tous", "À chaque arbitrage", esc(p.doc)]]),
  ],
  3: [
    (p, r) => `<p><strong>URL de démonstration :</strong> application ${esc(p.front)} publiée (accès jury par compte de test). Parcours testables : connexion, démarche principale, suivi, back-office ${esc(p.equipeCourt)}.</p><p>${5 + Math.floor(r() * 4)} écrans, responsive mobile / ordinateur, contrastes et navigation clavier vérifiés.</p><p><strong>Captures de l'application « ${esc(appNom(p))} » en production :</strong></p>${galerieHTML(ecransApplication(p, r, true), "Capture")}`,
    (p) => `<p><strong>Modèle de données (${esc(p.base)}) :</strong></p>${tableHTML(["Table", "Champs"], TABLES(p).map((x) => x.map(esc)))}${tableHTML(["Élément", "Description"], [["Base de données", `${esc(p.base)} : Utilisateurs, Demandes, Ressources, Journal ; champs typés, clés uniques, relations 1-n`], ["API", `${esc(p.api)} pour ${esc(p.apiUsage)} ; clé stockée en secret`], ["Automatisations", `${esc(p.auto)} : création → notification ; échec → alerte e-mail ; rapport d'exécution`], ["Sécurité", `Rôles usager / ${esc(p.equipeCourt)} / administrateur, HTTPS, journal d'accès ; ${esc(p.donnees)} protégées`]])}<p>Documentation tenue dans ${esc(p.doc)} (conventions de nommage).</p>`,
    (p, r, c) => { const u = esc(p.usagerCourt), e = esc(p.equipeCourt); const cas = [
      ["Connexion par lien magique", `Saisir l'e-mail de ${u}`, "Lien reçu, session ouverte"],
      ["Création de demande", "Remplir les 3 champs et valider", `Ligne créée dans ${esc(p.base)}, statut « Nouvelle »`],
      ["Annulation à J-2", "Annuler depuis le tableau de bord", "Statut « Annulée », ressource libérée"],
      ["Annulation à J-0", "Tenter d'annuler le jour même", "Action bloquée, message explicite"],
      ["Notification", "Créer une demande", `Message envoyé via ${esc(p.api)}`],
      ["Échec d'envoi", "Couper la clé API de test", `Alerte e-mail à ${e} sous 15 min`],
      ["Droits", `Ouvrir le back-office avec le compte de ${u}`, "Accès refusé"],
      ["Navigation clavier", "Parcourir le formulaire avec Tab", "Ordre logique, focus visible"],
    ]; const ko = new Set([Math.floor(r() * cas.length), Math.floor(r() * cas.length)]);
    const n = 24 + Math.floor(r() * 16); return tableHTML(["ID", "Scénario", "Étapes", "Résultat attendu", "1er passage", "2e passage"], cas.map((x, k) => [`TC-${String(k + 1).padStart(2, "0")}`, x[0], x[1], x[2], ko.has(k) ? "Échec (corrigé)" : "OK", "OK"])) + `${tableHTML(["Indicateur", "Valeur"], [["Cas de test exécutés", String(n)], ["Réussis au premier passage", String(n - ko.size)], ["Anomalies corrigées", `${ko.size} (suivies dans ${esc(p.anomalies)})`], ["Second passage", "100 % réussis"], ["Outil", esc(p.tests)], ["Campagne", `du ${plus(c.remise, -14)} au ${plus(c.remise, -8)}`]])}`; },
  ],
  4: [
    (p, r) => `<p><strong>Protocole :</strong> ${5 + Math.floor(r() * 4)} testeurs (personas ${esc(p.usagerCourt)} et ${esc(p.equipeCourt)}), 4 tâches chronométrées, questionnaire SUS, consentement recueilli.</p>${tableHTML(["Résultat", "Valeur"], [["Score SUS moyen", String(72 + Math.floor(r() * 15))], ["Taux de réussite des tâches", `${85 + Math.floor(r() * 14)} %`], ["Axe prioritaire", "Simplifier le libellé du bouton principal"]])}<p><strong>Retours des testeurs :</strong></p>${tableHTML(["Testeur", "Profil", "Verbatim", "Satisfaction", "Note"], verbatims(p, r, 6 + Math.floor(r() * 3)).map((x) => x.map(esc)))}<p>Les retours mitigés et négatifs ont été intégrés au backlog d'amélioration.</p>`,
    (p) => tableHTML(["Public", "Module", "Format", "Durée"], [["Usagers", "Prise en main", "Tutoriel vidéo sous-titré", "10 min"], [esc(p.equipeCourt), "Traitement des demandes", "Atelier pratique", "1 h"], ["Administrateur", "Droits et paramétrage", "Guide + exercice", "2 h"]]),
    (p) => `<p>Console ${esc(p.monitoring)} : objectifs, événements, entonnoir de conversion.</p>${tableHTML(["Rapport", "Contenu", "Rythme"], [["Rapport d'usage", `Trafic, parcours, « ${esc(p.kpi)} »`, "Mensuel"], ["Rapport de performance", "Pages de sortie, erreurs, temps de chargement", "Hebdomadaire"]])}`,
    (p) => `<p>Cycle : collecte (retours, ${esc(p.monitoring)}) → priorisation dans ${esc(p.pilotage)} → itération → tests de non-régression (${esc(p.tests)}) → mise à jour. Comité produit mensuel avec ${esc(p.commanditaire)} ; journal de décisions.</p>`,
    (p) => tableHTML(["Volet", "Contenu"], [["Hébergement", `${esc(p.hebergeur)}, dimensionné pour ${esc(p.volume)} ; sauvegardes quotidiennes`], ["Auto-hébergement", `${esc(p.autoHeberge)}, reverse proxy, TLS`], ["Livraison", "Export base et scénarios, transfert scripté SSH, recette post-déploiement"], ["Réversibilité", `Dépendances ${esc(p.front)}, ${esc(p.auto)}, ${esc(p.api)} ; plan de mitigation`], ["Passation", `Dossier structuré dans ${esc(p.doc)}`]]),
  ],
};

const OBJETS: Record<number, string> = {
  1: "formaliser l'analyse du besoin et les choix de conception du produit avant tout développement",
  2: "décrire l'organisation retenue pour piloter la production du produit et en assurer le suivi",
  3: "documenter le produit développé, son architecture et les preuves de son bon fonctionnement",
  4: "préparer la mise en production, l'accompagnement des utilisateurs et la pérennité du produit",
};
const VIGILANCE = (p: Projet) => [
  `Disponibilité de ${p.equipeCourt} pendant les phases de recette : créneaux réservés dès le lancement.`,
  `Protection des ${p.donnees} : registre de traitement mis à jour, accès limités par rôle.`,
  `Dépendance à ${p.api} : quotas surveillés et solution de repli documentée.`,
  `Accessibilité pour ${p.usagerCourt} : contrôle RGAA à chaque livraison.`,
  `Coût des abonnements ${p.front} / ${p.auto} : revue mensuelle avec le commanditaire.`,
  `Adoption : accompagnement au démarrage et mesure de l'indicateur « ${p.kpi} ».`,
];

function livrableComplet(bloc: number, k: number, titre: string, p: Projet, s: StagiaireInfo, remise: Date, r: () => number): string {
  const vig = [...VIGILANCE(p)].sort(() => r() - 0.5).slice(0, 3);
  const version = `1.${Math.floor(r() * 3)}`;
  return `${tableHTML(["Document", "Informations"], [
    ["Titre", esc(titre)], ["Projet", esc(p.produit)], ["Commanditaire", esc(p.commanditaire)],
    ["Rédigé par", `${esc(nom(s))}, product builder`], ["Destinataires", `Direction de ${esc(p.commanditaire)}, ${esc(p.equipeCourt)}, jury`],
    ["Version / date", `v${version} – ${fr(remise)}`],
  ])}
<h3>1. Objet du document</h3><p>${pick([
    `Ce document a pour objet de ${OBJETS[bloc]}. Il constitue le livrable n° ${k + 1} du bloc ${bloc}.`,
    `Livrable n° ${k + 1} du bloc ${bloc} : il permet de ${OBJETS[bloc]}.`,
    `Rédigé à la demande du commanditaire, ce livrable n° ${k + 1} vise à ${OBJETS[bloc]}.`,
    `Le présent document (bloc ${bloc}, livrable ${k + 1}) sert à ${OBJETS[bloc]}, en vue de sa présentation au jury.`,
  ], r)}</p>
<h3>2. Contexte</h3><p>${pick([
    `${esc(p.commanditaire)} est un(e) ${esc(p.structure)}. Constat de départ : ${esc(p.probleme)}.`,
    `Le commanditaire, ${esc(p.commanditaire)} (${esc(p.structure)}), a fait le constat suivant : ${esc(p.probleme)}.`,
    `Point de départ du projet chez ${esc(p.commanditaire)} : ${esc(p.probleme)}. La structure est un(e) ${esc(p.structure)}.`,
  ], r)} ${pick([
    `Le projet vise la réalisation d'une ${esc(p.produit)}, pour un périmètre de ${esc(p.volume)}.`,
    `La réponse retenue est une ${esc(p.produit)}, dimensionnée pour ${esc(p.volume)}.`,
    `Objectif : livrer une ${esc(p.produit)} couvrant ${esc(p.volume)}.`,
  ], r)} Indicateur de réussite : ${esc(p.kpi)}, cible fixée à ${pick(["+20 %", "+25 %", "+30 %", "+35 %", "+40 %"], r)} en ${pick([3, 4, 6], r)} mois.</p>
<p><em>Démarche du candidat :</em> ${pick([
    `${esc(nom(s))} a privilégié des ateliers courts avec ${esc(p.equipeCourt)} pour valider chaque choix.`,
    `${esc(nom(s))} a travaillé par itérations, en soumettant une version intermédiaire au commanditaire.`,
    `${esc(nom(s))} s'est appuyé(e) sur des observations terrain et des retours d'usagers.`,
    `${esc(nom(s))} a comparé plusieurs options avant de retenir la solution présentée.`,
    `${esc(nom(s))} a documenté chaque décision dans ${esc(p.doc)} pour en garder la trace.`,
    `${esc(nom(s))} a impliqué ${esc(p.usagerCourt)} dès la première version pour tester les hypothèses.`,
  ], r)}</p>
<h3>3. Contenu</h3>${LIVRABLES[bloc][k](p, r, { s, remise })}${(() => { const sc = schemaLivrable(bloc, k, p, r, nom(s)); return sc.length ? `<p><strong>Illustration :</strong></p>${galerieHTML(sc, "Illustration")}` : ""; })()}
<h3>4. Points de vigilance et décisions</h3>${ul(vig.map(esc))}
<h3>5. Validation</h3>${tableHTML(["Étape", "Responsable", "Date", "Statut"], [["Relecture", esc(p.equipeCourt), fr(new Date(remise.getTime() - 3 * 86400000)), "Fait"], ["Validation", `Direction de ${esc(p.commanditaire)}`, fr(new Date(remise.getTime() - 86400000)), "Validé"], ["Remise au jury", esc(nom(s)), fr(remise), "Remis"]])}`;
}

export function genPbncLivrables(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], si: number, bloc: number, vierge = false): string {
  const s = stagiaires[si] || stagiaires[0];
  const b = PBNC_BLOCS[bloc - 1];
  const remise = pbncDateRemise(s, f, b.num);
  const rempli = !vierge && !!remise && remise.getTime() < new Date().setHours(0, 0, 0, 0);
  const p = projetDe(f, si);
  const r = alea(`${s.nom}|${s.prenom}|${s.email ?? ""}|${si}|livrables${b.num}`);
  let h = `<table style="width:100%;margin-bottom:12px"><tbody>
<tr><th style="width:26%;text-align:left">Candidat</th><td>${esc(nom(s))}</td></tr>
<tr><th style="text-align:left">Bloc</th><td>${b.code} – ${esc(b.intitule)}</td></tr>
<tr><th style="text-align:left">Projet</th><td>${rempli ? `${esc(p.produit)} pour ${esc(p.commanditaire)}` : "______________________________________________"}</td></tr>
<tr><th style="text-align:left">Date de remise</th><td>${rempli ? fr(remise!) : "____ / ____ / ________"}</td></tr></tbody></table>`;
  if (!rempli) h += `<p style="font-size:11px;color:#6b7280"><em>Livrables à produire par le candidat avant la soutenance du bloc.</em></p>`;
  b.livrables.forEach((l, k) => {
    if (rempli) h += `<div class="page-break"></div>`;
    h += `<h2>Livrable ${k + 1} – ${esc(l)}</h2>`;
    h += rempli ? livrableComplet(b.num, k, l, p, s, remise!, r) : `<p>________________________________________________</p><p>________________________________________________</p>`;
  });
  return buildDocument({
    org: o, title: `LIVRABLES ATTENDUS – BLOC ${b.num}`, subtitle: `${nom(s)} – ${b.code}`,
    formation: f, showFormationInfo: false, stagiaires: [s], extraHtml: h,
    signatures: { type: "2", labels: ["Le candidat", "Le formateur"], names: [nom(s), f.formateur || ""], ...(rempli ? { dates: [fr(remise!), fr(remise!)] } : {}) },
  });
}
