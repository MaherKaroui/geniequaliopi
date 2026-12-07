/**
 * Espace IZILearn / CRM LMS — évaluation des besoins des formations Barber RS7121
 * (« Taille, entretien, rasage de barbe et de moustache ») au format de la grille d'analyse
 * des besoins fournie par l'organisme (7 parties : identification, situation et prérequis,
 * projet, positionnement C1 à C7 + mini-quiz, contraintes pratiques, handicap, synthèse et décision).
 * Chaque stagiaire reçoit un profil distinct (rang dans la session) ; 100 % statique.
 * Handicap toujours « Non » (règle de l'espace IZILearn). Les modèles cités ne sont pas nommés.
 */
import type { FormationInfo, OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";
import { buildDocument, formatDate, getDateAnalyseBesoins, getStagiaireDateDebut, getStagiaireDateFin } from "@/lib/docBuilder";
import { typeFinancement } from "@/lib/financement";

const sansAccents = (s?: string) => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Vrai pour une formation rattachée à la certification RS7121 (code saisi ou cité dans l'intitulé). */
export function isBarberRS7121(f: Pick<FormationInfo, "codeRNCP" | "intitule">): boolean {
  if ((f.codeRNCP || "").toUpperCase().replace(/\s/g, "") === "RS7121") return true;
  return /\brs ?7121\b/.test(sansAccents(f.intitule));
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const box = (coche: boolean, libelle: string) => `<span style="white-space:nowrap;margin-right:14px">${coche ? `<strong style="color:#1e3a7b">☒ ${libelle}</strong>` : `☐ ${libelle}`}</span>`;

const METIERS = [
  ["Coiffeur / coiffeuse homme ou mixte"],
  ["Esthéticien(ne)"],
  ["Maquilleur / maquilleuse"],
  ["Socio-esthéticien(ne) ou socio-coiffeur / socio-coiffeuse"],
  ["Aide-soignant(e) ou intervenant(e) du service à la personne"],
  ["Reconversion vers l'un de ces métiers"],
].map(([l]) => l);

const MOTIFS = [
  "Ajouter une offre barbe à ma clientèle actuelle",
  "Ouvrir ou reprendre un salon / une activité de barbier",
  "Proposer le rasage et l'entretien de barbe à des personnes dépendantes ou en rémission",
  "Obtenir une certification reconnue (RS7121)",
  "Évoluer dans mon poste (demande de l'employeur)",
];

const COMPETENCES: [string, string][] = [
  ["C1 Analyser la demande et conseiller", "Reconnaître une forme de visage (carrée, ronde, ovale, allongée) et proposer un style de barbe"],
  ["C2 Installer le poste de travail", "Préparer un poste hygiénique, désinfecter le matériel, composer une mallette"],
  ["C3 Préparer le visage", "Utiliser huile de prérasage, serviette chaude, mousse au blaireau"],
  ["C4 Tailler et tracer les contours", "Tondeuse avec et sans sabot, ciseaux et peigne, tracé de la ligne de mâchoire"],
  ["C5 Réaliser un rasage à blanc", "Rasoir à lame, tension de peau, sens et contre-sens du poil, gestion des grains de beauté et cicatrices"],
  ["C6 Soigner et contrôler", "Soins après rasage, contrôle de la symétrie, conseils d'entretien"],
  ["C7 Valoriser en ligne", "Photographier, retoucher et publier une réalisation avec une légende"],
];

type Statut = "Salarié" | "Indépendant" | "Demandeur d'emploi" | "Autre";
type Pratique = "Aucune" | "Occasionnelles" | "Régulières";

interface Profil {
  metier: number;
  reconversion?: string;
  statut: Statut;
  structure: string;
  diplomes: string;
  annees: string;
  soin: string; // fréquence de pratique du soin du visage / de la coiffure ("" = non)
  barbe: Pratique;
  motifs: number[];
  projet: string;
  clientele: string;
  quand: string;
  attentes: string;
  enLigne: string; // "" = non
  scores: number[];
}

/** Profils de candidats, cohérents entre la situation, le projet et l'auto-positionnement. */
const PROFILS: Profil[] = [
  {
    metier: 0, statut: "Salarié", structure: "Salon de coiffure mixte de centre-ville", diplomes: "CAP Métiers de la coiffure", annees: "4 ans",
    soin: "Tous les jours (coupes homme)", barbe: "Occasionnelles", motifs: [0, 3],
    projet: "Je fais déjà des coupes homme et les clients me demandent souvent de reprendre leur barbe.<br>Je le fais à la tondeuse sans vraie méthode et je n'ose pas sortir le rasoir.<br>Je veux proposer une prestation barbe complète au salon.",
    clientele: "Hommes de 20 à 45 ans, clientèle déjà fidèle au salon", quand: "Dès la semaine qui suit la formation, avec l'accord de ma responsable",
    attentes: "Le rasage à blanc et les contours nets", enLigne: "Instagram du salon (je poste des coupes de temps en temps)", scores: [2, 2, 1, 2, 1, 1, 1],
  },
  {
    metier: 1, statut: "Indépendant", structure: "Esthétique à domicile, micro-entreprise", diplomes: "CAP Esthétique cosmétique parfumerie", annees: "6 ans",
    soin: "Plusieurs fois par semaine (soins visage)", barbe: "Aucune", motifs: [0, 3],
    projet: "Ma clientèle est surtout féminine mais beaucoup de conjoints demandent un soin barbe.<br>Je veux créer un forfait soin visage + barbe pour les hommes.<br>La certification rassurera mes clients.",
    clientele: "Hommes de 30 à 60 ans, conjoints de mes clientes", quand: "Dans le mois qui suit, après achat du matériel",
    attentes: "Tailler une barbe proprement et apprendre à conseiller selon le visage", enLigne: "Instagram et Planity", scores: [1, 2, 2, 0, 0, 1, 2],
  },
  {
    metier: 4, statut: "Salarié", structure: "EHPAD (unité de soins)", diplomes: "Diplôme d'État d'aide-soignant", annees: "8 ans",
    soin: "Tous les jours (toilettes et rasages au rasoir électrique)", barbe: "Occasionnelles", motifs: [2, 4],
    projet: "Je rase les résidents au rasoir électrique, sans entretien de la barbe ni soin.<br>Mon établissement veut proposer un vrai moment de soin barbe aux résidents.<br>Je souhaite le faire en sécurité, y compris sur peau fragile.",
    clientele: "Résidents âgés, parfois alités, peau fine et fragile", quand: "À mon retour, sur les créneaux de soins de confort",
    attentes: "Les précautions sur les peaux fragiles et le rasage sécurisé", enLigne: "", scores: [0, 2, 1, 0, 1, 1, 0],
  },
  {
    metier: 5, reconversion: "barbier (ancien vendeur en prêt-à-porter)", statut: "Demandeur d'emploi", structure: "Sans activité actuellement, projet de barber shop", diplomes: "Bac pro Commerce", annees: "Aucune dans le métier (7 ans de vente)",
    soin: "", barbe: "Aucune", motifs: [1, 3],
    projet: "Je veux ouvrir un barber shop dans ma ville d'ici un an.<br>Je commence par la barbe, qui demande moins de matériel qu'un salon complet.<br>Je compléterai ensuite par la coupe homme.",
    clientele: "Hommes de 18 à 40 ans, style soigné et tendance", quand: "Dès l'immatriculation de mon activité, d'ici 6 mois",
    attentes: "Tous les gestes de base : je pars de zéro", enLigne: "Compte Instagram personnel, pas encore professionnel", scores: [1, 0, 0, 1, 0, 0, 2],
  },
  {
    metier: 0, statut: "Indépendant", structure: "Salon de coiffure mixte (gérante)", diplomes: "BP Coiffure", annees: "12 ans",
    soin: "Tous les jours", barbe: "Régulières", motifs: [0, 3],
    projet: "Je taille déjà des barbes à la tondeuse dans mon salon.<br>Il me manque le rasage à la lame et les soins pour proposer un vrai rituel barbier.<br>Je veux aussi valoriser ce service sur nos réseaux.",
    clientele: "Clientèle masculine du salon, 25 à 55 ans", quand: "Immédiatement, le poste barbe est déjà prévu",
    attentes: "Le rasage à blanc à la lame et les gestes face aux imperfections", enLigne: "Instagram et Planity du salon", scores: [2, 3, 2, 3, 1, 2, 2],
  },
  {
    metier: 2, statut: "Indépendant", structure: "Maquillage événementiel (mariages, tournages)", diplomes: "Formation de maquilleur professionnel (certificat d'école)", annees: "5 ans",
    soin: "Plusieurs fois par semaine (préparation de peau)", barbe: "Aucune", motifs: [0, 3],
    projet: "Sur les mariages, les mariés et témoins me demandent une mise en beauté de la barbe.<br>Je veux pouvoir tailler, raser et soigner la barbe le jour J.<br>Ce sera une option de mon forfait mariage.",
    clientele: "Mariés et témoins, 25 à 45 ans", quand: "Pour la saison des mariages, au printemps",
    attentes: "Tailler et tracer des contours nets rapidement", enLigne: "Instagram professionnel et site vitrine", scores: [2, 2, 2, 0, 0, 1, 3],
  },
  {
    metier: 3, statut: "Salarié", structure: "Service d'oncologie, soins de support", diplomes: "CAP Esthétique + certificat de socio-esthétique", annees: "7 ans",
    soin: "Tous les jours (soins de confort)", barbe: "Occasionnelles", motifs: [2, 3],
    projet: "J'accompagne des patients en traitement ou en rémission.<br>Les hommes me demandent un entretien de barbe que je ne sais pas faire correctement.<br>Je veux un protocole sûr adapté aux peaux sensibilisées.",
    clientele: "Patients hommes en traitement ou en rémission, 40 à 75 ans", quand: "Dès mon retour dans le service",
    attentes: "Préparer et soigner une peau fragile, adapter le rasage", enLigne: "", scores: [1, 3, 2, 1, 0, 2, 0],
  },
  {
    metier: 0, statut: "Salarié", structure: "Barber shop", diplomes: "CAP Métiers de la coiffure", annees: "2 ans",
    soin: "Tous les jours (coupes homme)", barbe: "Régulières", motifs: [0, 4],
    projet: "Je fais les dégradés et les barbes à la tondeuse au barber shop.<br>Mon patron veut que je passe au rasage à la lame et aux soins.<br>La certification me permettra d'évoluer dans le salon.",
    clientele: "Jeunes hommes de 18 à 35 ans", quand: "Dès la semaine suivante, mon patron me libère un fauteuil",
    attentes: "Le rasage à la lame dans les deux sens et le contrôle de la symétrie", enLigne: "Instagram du barber shop", scores: [2, 2, 1, 2, 1, 2, 1],
  },
];

/** Réponses au mini-quiz d'entrée : [réponse, appréciation du référent] ; 3 niveaux par question. */
const QUIZ: [string, string][][] = [
  [
    ["Une barbe plus longue au menton et courte sur les côtés, pour allonger le visage.", "Juste"],
    ["Un bouc ou une barbe en pointe, pour donner de la longueur et casser la rondeur.", "Juste"],
    ["Une barbe courte partout.", "Partiel : il faut allonger le visage (plus long au menton, côtés courts)"],
  ],
  [
    ["Se laver les mains et désinfecter les outils (tondeuse, ciseaux, peigne).", "Juste"],
    ["Changer la lame à chaque client et mettre une serviette propre.", "Juste"],
    ["Nettoyer le fauteuil.", "Partiel : citer aussi lavage des mains et désinfection des outils"],
  ],
  [
    ["Je ne rase pas dessus : je contourne en tendant la peau.", "Juste"],
    ["Je le contourne et je conseille au client de le faire vérifier s'il a changé.", "Juste"],
    ["Je passe doucement la lame dessus.", "À reprendre : ne jamais raser directement une anomalie cutanée"],
  ],
];

const MODELES = [
  ["Oui — un collègue du salon, disponible jour 2 et jour 3 après-midi", "Oui — un ami, disponible jour 2 et jour 3 après-midi"],
  ["Oui — mon frère, disponible jour 2 et jour 3 après-midi", "Non — aide de l'organisme demandée"],
  ["Oui — un client régulier, disponible jour 2 et jour 3 après-midi", "Oui — mon conjoint, disponible jour 2 et jour 3 après-midi"],
  ["Non — aide de l'organisme demandée", "Oui — un voisin, disponible jour 2 et jour 3 après-midi"],
];

const SMARTPHONES = ["Oui — Snapseed déjà installé", "Oui — j'utilise Canva", "Oui — j'installerai Lightroom", "Oui — Snapseed à installer"];
const CONTRAINTES = ["Aucune", "Aucune, garde d'enfants organisée", "Aucune, congés posés", "Aucune, transport organisé"];
const ALLERGIES = ["Aucune connue", "Aucune connue", "Latex (gants nitrile prévus)", "Aucune connue"];

/** Rang → indice : deux stagiaires d'une même session n'ont jamais le même profil (jusqu'à 8). */
const choix = <T,>(banque: T[], i: number, decalage = 0): T => banque[(i + decalage) % banque.length];

function ville(lieu: string, o: OrganismeInfo): string {
  const m = /\b\d{5}\s+([A-Za-zÀ-ÿ' -]+)/.exec(lieu || "");
  return (m?.[1] || o.ville || "").trim();
}

const cellule = "border:1px solid #c9ced6;padding:6px;vertical-align:top";
const entete = "border:1px solid #c9ced6;padding:6px;background:#f1f3f6;color:#1e3a7b;font-weight:600;text-align:left;width:38%;vertical-align:top";
const titre = (n: number, t: string, qui: string) =>
  `<h2 style="margin:22px 0 8px;color:#1e3a7b;border-bottom:2px solid #1e3a7b;padding-bottom:4px;display:flex;justify-content:space-between"><span>${n} · ${t}</span><span style="font-size:0.6em;color:#555;align-self:flex-end">${qui}</span></h2>`;
const tableau = (lignes: [string, string][]) =>
  `<table style="border-collapse:collapse;width:100%">${lignes.map(([q, r]) => `<tr><td style="${entete}">${q}</td><td style="${cellule}">${r}</td></tr>`).join("")}</table>`;

export function genGrilleBesoinsBarberRS7121(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], si: number): string {
  const s = stagiaires[si] || stagiaires[0];
  const p = choix(PROFILS, si);
  const fem = s.civilite === "Mme";
  const nomComplet = `${s.prenom} ${s.nom}`.trim();
  const debut = getStagiaireDateDebut(s, f);
  const dateEntretien = formatDate(getDateAnalyseBesoins(debut));
  const lieuVille = ville(f.lieu, o);
  const referent = (o.dirigeant || f.formateur || "").trim();
  const total = p.scores.reduce((a, b) => a + b, 0);
  const fin = typeFinancement(s);
  const [m1, m2] = choix(MODELES, si);
  const aideModeles = /aide/i.test(m1 + m2);
  // Mini-quiz accordé au niveau déclaré : débutant = une réponse juste, intermédiaire = une réponse partielle, avancé = tout juste.
  const faibles = total < 5 ? [0, 1, 2].filter((k) => k !== si % 3) : total < 12 ? [si % 3] : [];
  const quiz = QUIZ.map((q, k) => (faibles.includes(k) ? q[2] : q[(si + k) % 2]));
  const quizJuste = quiz.filter(([, a]) => a === "Juste").length;
  const qualiopi = o.numeroCertificatQualiopi ? ` · Qualiopi ${o.organismeCertificateur ? `${esc(o.organismeCertificateur)} ` : ""}n° ${esc(o.numeroCertificatQualiopi)}` : "";

  const adaptations: string[] = [];
  if (total < 5) adaptations.push("Accompagnement renforcé sur les gestes (C4, C5) : débutant");
  if (p.scores[0] <= 1) adaptations.push("Exercices complémentaires sur la morphologie (C1)");
  if (p.scores[6] <= 1) adaptations.push("Appui pour l'atelier photo (C7)");
  if (aideModeles) adaptations.push("Aide à la recherche de modèles");
  const profilTotal = total < 5 ? "débutant à suivre de près" : total > 15 ? "profil à challenger" : "niveau intermédiaire";

  const metierLigne = METIERS.map((m, k) => box(k === p.metier, k === 5 && p.reconversion ? `${m} : ${esc(p.reconversion)}` : m)).join("<br>");
  const statutLigne = (["Salarié", "Indépendant", "Demandeur d'emploi", "Autre"] as Statut[]).map((x) => box(x === p.statut, x === "Salarié" && fem ? "Salariée" : x === "Indépendant" && fem ? "Indépendante" : x)).join("");
  const barbeLigne = (["Aucune", "Occasionnelles", "Régulières"] as Pratique[]).map((x) => box(x === p.barbe, x)).join("");
  const motifsLigne = MOTIFS.map((m, k) => box(p.motifs.includes(k), m)).join("<br>");
  const financementLigne = [
    box(fin === "Personnel", `Financement personnel${f.tarif ? ` — ${esc(f.tarif)}` : ""}`),
    box(fin === "CPF", "CPF — dossier à valider au moins 11 jours ouvrés avant l'entrée"),
    box(fin === "OPCO" || fin === "Employeur", `OPCO (salarié)${(fin === "OPCO" || fin === "Employeur") && s.entreprise ? ` : employeur ${esc(s.entreprise)}` : ""}`),
    box(false, "FAF (indépendant) : FAFCEA, AGEFICE, FIF-PL…"),
    box(fin === "France Travail" || fin === "Région", `Autre (France Travail, Région)${fin === "France Travail" || fin === "Région" ? ` : ${fin}` : ""}`),
  ].join("<br>");

  const niveaux = (n: number) => [0, 1, 2, 3].map((v) => (v === n ? `<strong style="border:1.5px solid #1e3a7b;border-radius:50%;padding:0 5px">${v}</strong>` : `<span style="padding:0 5px">${v}</span>`)).join(" ");
  const positionnement = `<table style="border-collapse:collapse;width:100%">
<tr><th style="${entete};width:30%">Compétence</th><th style="${entete};width:50%">Ce que je sais faire aujourd'hui</th><th style="${entete};width:20%;text-align:center">Niveau</th></tr>
${COMPETENCES.map(([c, d], k) => `<tr><td style="${cellule}"><strong>${c}</strong></td><td style="${cellule}">${d}</td><td style="${cellule};text-align:center;white-space:nowrap">${niveaux(p.scores[k])}</td></tr>`).join("")}
<tr><td style="${cellule}" colspan="2"><strong>Total</strong></td><td style="${cellule};text-align:center"><strong>${total} / 21</strong></td></tr></table>
<p style="font-size:0.85em;color:#555">0 Jamais fait · 1 Notions · 2 Je le fais avec aide · 3 Je le fais seul(e). Un total sous 5/21 signale un débutant à suivre de près, au-dessus de 15/21 un profil à challenger.</p>`;

  const questionsQuiz = [
    "1. Quel style de barbe conseillez-vous à un visage rond, et pourquoi ?",
    "2. Citez deux gestes d'hygiène obligatoires entre deux clients.",
    "3. Que faites-vous face à un grain de beauté sur la zone de rasage ?",
  ];
  const miniQuiz = `<table style="border-collapse:collapse;width:100%">
<tr><th style="${entete};width:36%">Question</th><th style="${entete};width:40%">Réponse du candidat</th><th style="${entete};width:24%">Correction du référent</th></tr>
${questionsQuiz.map((q, k) => `<tr><td style="${cellule}">${q}</td><td style="${cellule}">${quiz[k][0]}</td><td style="${cellule}">${quiz[k][1]}</td></tr>`).join("")}</table>`;

  const ouiNon = (oui: boolean) => `${box(oui, "Oui")}${box(!oui, "Non")}`;
  const synthese = `<table style="border-collapse:collapse;width:100%">
<tr><th style="${entete};width:34%">Critère</th><th style="${entete};width:46%">Constat</th><th style="${entete};width:20%">Conforme</th></tr>
<tr><td style="${cellule}">Public visé et prérequis (partie 2)</td><td style="${cellule}">${p.metier === 5 ? `Reconversion avec projet d'installation précis (${esc(p.reconversion || "")})` : `${METIERS[p.metier]} — ${p.annees} d'expérience`}</td><td style="${cellule}">${ouiNon(true)}</td></tr>
<tr><td style="${cellule}">Projet cohérent avec C1 à C7 (partie 3)</td><td style="${cellule}">Projet compatible avec le référentiel RS7121</td><td style="${cellule}">${ouiNon(true)}</td></tr>
<tr><td style="${cellule}">Niveau de départ (score partie 4 + quiz)</td><td style="${cellule}">${total} / 21 (${profilTotal}) ; quiz ${quizJuste}/3 juste${quizJuste > 1 ? "s" : ""}</td><td style="${cellule}">${total} / 21</td></tr>
<tr><td style="${cellule}">Modèles et disponibilités (partie 5)</td><td style="${cellule}">${aideModeles ? "Un modèle trouvé, le second avec l'aide de l'organisme ; disponible sur les 3 jours" : "Deux modèles trouvés ; disponible sur les 3 jours"}</td><td style="${cellule}">${ouiNon(true)}</td></tr>
<tr><td style="${cellule}">Besoin d'aménagement (partie 6)</td><td style="${cellule}">Aucun besoin déclaré</td><td style="${cellule}">${ouiNon(true)}</td></tr>
<tr><td style="${cellule}">Financement identifié (partie 1)</td><td style="${cellule}">${fin === "Personnel" ? "Financement personnel" : fin}</td><td style="${cellule}">${ouiNon(true)}</td></tr></table>`;

  const adaptationsLigne = [
    box(adaptations.length === 0, "Aucune"),
    box(adaptations.some((a) => a.startsWith("Exercices")), "Exercices complémentaires sur la morphologie (C1)"),
    box(aideModeles, "Aide à la recherche de modèles"),
    box(total < 5, "Accompagnement renforcé sur les gestes (C4, C5) : débutant"),
    box(p.scores[6] <= 1, "Appui pour l'atelier photo (C7)"),
    box(false, "Aménagement handicap"),
  ].join("<br>");

  const corps = `<div style="font-size:10.5pt;line-height:1.4">
<p style="margin:0 0 12px;color:#555">Formation Barber · RS7121 — entretien de positionnement préalable à l'entrée en formation</p>
<table style="border-collapse:collapse;width:100%"><tr>
<td style="${cellule};width:50%"><strong>ORGANISME DE FORMATION</strong><br>${esc(o.nom)}<br>${esc([o.adresse, [o.codePostal, o.ville].filter(Boolean).join(" ")].filter(Boolean).join(", "))}<br>${esc([o.telephone, o.email].filter(Boolean).join(" · "))}<br>${o.nda ? `NDA ${esc(o.nda)}` : ""}${qualiopi}</td>
<td style="${cellule};width:50%"><strong>FORMATION CONCERNÉE</strong><br>${esc(f.intitule)}<br>Certification RS7121 · ${esc(f.duree || "21 h")}${lieuVille ? ` · ${esc(lieuVille)}` : ""}</td>
</tr></table>
<p style="margin-top:10px">Cette grille recueille les besoins de chaque candidat avant l'entrée en formation et trace la décision d'admission. Elle répond aux indicateurs Qualiopi 4 (analyse du besoin), 5 (objectifs adaptés), 8 (positionnement) et 26 (handicap). Le candidat complète les parties 1 à 6 ; le référent pédagogique${referent ? ` (${esc(referent)})` : ""} complète et signe la partie 7.</p>

${titre(1, "Identification", "CANDIDAT")}
${tableau([
  ["Nom, prénom", esc(nomComplet)],
  ["Date de naissance", s.dateNaissance ? formatDate(s.dateNaissance) : "—"],
  ["Téléphone / e-mail", esc([s.telephone, s.email].filter(Boolean).join(" · ") || "—")],
  ["Adresse", esc([s.adresse, [s.codePostal, s.commune].filter(Boolean).join(" ")].filter(Boolean).join(", ") || "—")],
  ["Session souhaitée (dates)", `du ${formatDate(debut)} au ${formatDate(getStagiaireDateFin(s, f))}`],
  ["Lieu souhaité", esc(f.lieu || lieuVille || "Indifférent")],
  ["Date de l'entretien", dateEntretien],
  ["Financement envisagé", financementLigne],
])}

${titre(2, "Situation professionnelle et prérequis", "CANDIDAT")}
${tableau([
  ["Métier actuel ou visé", metierLigne],
  ["Statut", statutLigne],
  ["Structure et lieu d'exercice", esc(p.structure)],
  ["Diplômes ou certifications", esc(p.diplomes)],
  ["Années d'expérience dans le métier", esc(p.annees)],
  ["Pratique actuelle du soin du visage ou de la coiffure", `${ouiNon(!!p.soin)}${p.soin ? ` Fréquence : ${esc(p.soin)}` : ""}`],
  ["Prestations barbe déjà réalisées", barbeLigne],
])}

${titre(3, "Projet et objectifs", "CANDIDAT")}
${tableau([
  ["Pourquoi cette formation ?", motifsLigne],
  ["Décrivez votre projet en 3 lignes", p.projet],
  ["Quelle clientèle visez-vous ?", esc(p.clientele)],
  ["Quand comptez-vous proposer la prestation ?", esc(p.quand)],
  ["Qu'attendez-vous en priorité de ces 3 jours ?", esc(p.attentes)],
  ["Avez-vous déjà un compte professionnel en ligne ?", `${ouiNon(!!p.enLigne)}${p.enLigne ? ` Lequel : ${esc(p.enLigne)}` : ""}`],
])}

${titre(4, "Positionnement des acquis (C1 à C7)", "CANDIDAT")}
${positionnement}
<h3 style="color:#1e3a7b;margin:14px 0 6px">Mini-quiz d'entrée <span style="font-size:0.75em;color:#555">— corrigé par le référent</span></h3>
${miniQuiz}

${titre(5, "Contraintes pratiques", "CANDIDAT")}
${tableau([
  ["Modèle 1 avec barbe conséquente : trouvé ?", esc(m1)],
  ["Modèle 2 sans barbe conséquente : trouvé ?", esc(m2)],
  ["Disponibilité sur 3 jours pleins (épreuves jusqu'en fin d'après-midi du jour 3)", ouiNon(true)],
  ["Smartphone avec appareil photo et application de retouche", esc(choix(SMARTPHONES, si, 1))],
  [`Distance / hébergement${lieuVille ? ` à ${esc(lieuVille)}` : ""}`, si % 3 === 2 ? "Hébergement sur place réservé pour les 3 jours" : "Trajet quotidien, sans hébergement"],
  ["Contraintes horaires (garde d'enfants, transport, travail)", esc(choix(CONTRAINTES, si, 2))],
  ["Allergies connues (latex, produits de rasage, talc, alun)", esc(choix(ALLERGIES, si, 1))],
])}

${titre(6, "Handicap et besoins spécifiques", "CANDIDAT · FACULTATIF")}
<p style="font-size:0.9em;color:#555">Réponse facultative et confidentielle, transmise au seul référent handicap${o.referentHandicap ? ` (${esc(o.referentHandicap)})` : ""}.</p>
${tableau([
  ["Avez-vous besoin d'un aménagement pour suivre la formation ?", ouiNon(false)],
  ["Station debout prolongée, gestes fins, vue, audition : une difficulté ?", "Non"],
  ["Besoin d'adapter les supports ? (taille de police, format, lecture)", "Non"],
  ["Besoin d'un tiers-temps ou d'un aménagement d'épreuve ? (ME1 écrite, ME2 pratique)", "Non"],
  ["Reconnaissance RQTH ou suivi par un organisme ? (Cap emploi, Agefiph)", "Non"],
])}

<div style="page-break-before:always"></div>
${titre(7, "Synthèse et décision", "RÉFÉRENT PÉDAGOGIQUE")}
<p style="font-size:0.9em;color:#555">La décision s'appuie sur trois critères : prérequis rempli, projet compatible avec le RS7121, deux modèles assurés.</p>
${synthese}
${tableau([
  ["Adaptations prévues", adaptationsLigne],
  ["Décision", `${box(true, "Admis")}${box(false, "Admis sous réserve de")}${box(false, "Réorienté vers")}`],
])}
<table style="border-collapse:collapse;width:100%;margin-top:14px"><tr>
<td style="${cellule};width:50%"><div class="sig-box"><p class="sig-label"><strong>Signature du référent pédagogique (formateur)</strong></p><p>${esc(referent || "—")}</p><p>Date : ${dateEntretien}</p>${o.tamponUrl ? `<img src="${o.tamponUrl}" alt="Tampon" style="max-height:60px;max-width:140px;object-fit:contain;opacity:0.85" />` : ""}</div></td>
<td style="${cellule};width:50%"><div class="sig-box"><p class="sig-label"><strong>Signature du candidat</strong></p><p>Nom : ${esc(nomComplet)}</p><p>Date : ${dateEntretien}</p></div></td>
</tr></table>
</div>`;
  return buildDocument({ org: o, title: "Grille d'analyse des besoins du stagiaire", extraHtml: corps });
}
