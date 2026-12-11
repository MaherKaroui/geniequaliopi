/**
 * Sortie anticipée d'un apprenti ou d'un stagiaire (abandon, rupture du contrat, réorientation),
 * saisie dans le formulaire stagiaire. À partir de la date de sortie :
 *  - la date de sortie devient la fin de formation effective de la personne (émargements,
 *    certificat de réalisation, mails), le CERFA du contrat gardant la fin prévue ;
 *  - les pièces d'abandon (constat, compte rendu d'entretien, maintien en formation ou
 *    réorientation) et les mails d'abandon sont générés.
 * Seuls la date, le motif et la précision saisis sont repris ; rien n'est inventé sur la personne.
 */
import type { AbandonInfo, FormationInfo, MotifAbandon, OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";
import { addBusinessDays, buildDocument, formatDate, getStagiaireDateDebut, normalizeDate } from "./docBuilder";

export const MOTIFS_ABANDON: { value: MotifAbandon; label: string }[] = [
  { value: "initiative_apprenti", label: "Rupture à l'initiative de l'apprenti" },
  { value: "reorientation", label: "Réorientation vers un autre domaine" },
  { value: "periode_45_jours", label: "Rupture pendant les 45 premiers jours en entreprise" },
  { value: "commun_accord", label: "Rupture d'un commun accord" },
  { value: "employeur", label: "Rupture à l'initiative de l'employeur" },
  { value: "autre", label: "Autre motif" },
];

export const libelleMotifAbandon = (m?: MotifAbandon) => MOTIFS_ABANDON.find((x) => x.value === m)?.label || "Sortie anticipée";

/** Abandon exploitable (date valide) ou null. */
export function abandonDe(s?: StagiaireInfo | null): AbandonInfo | null {
  const a = s?.abandon;
  const date = normalizeDate(a?.date || "");
  return a && /^\d{4}-\d{2}-\d{2}$/.test(date) ? { ...a, date } : null;
}

/** La date de sortie devient la fin de formation effective (jamais après la fin prévue). */
export function stagiairesEffectifs(stagiaires: StagiaireInfo[]): StagiaireInfo[] {
  return stagiaires.map((s) => {
    const a = abandonDe(s);
    if (!a) return s;
    const fin = normalizeDate(s.dateFinFormation || "");
    return fin && fin < a.date ? s : { ...s, dateFinFormation: a.date };
  });
}

/** Templates qui gardent les dates du contrat (CERFA, contrat signé) malgré la sortie anticipée. */
export const TEMPLATES_DATES_CONTRAT = /cerfa|contrat_apprentissage|convention/i;

const estRupture = (a: AbandonInfo) => a.motif !== "reorientation";
const apprentissage = (o: OrganismeInfo) => (o.typesActions || []).includes("apprentissage");
const nomComplet = (s: StagiaireInfo) => `${s.civilite ? `${s.civilite} ` : ""}${s.prenom} ${s.nom}`.trim();

/** Dates de l'entretien (2 jours ouvrés après la sortie) et du courrier (3 jours ouvrés). */
export function datesAbandon(a: AbandonInfo) {
  return { sortie: a.date, information: addBusinessDays(a.date, 1), entretien: addBusinessDays(a.date, 2), courrier: addBusinessDays(a.date, 3) };
}

function identite(o: OrganismeInfo, f: FormationInfo, s: StagiaireInfo, a: AbandonInfo): string[][] {
  const app = apprentissage(o);
  return [
    [app ? "Apprenti(e)" : "Stagiaire", nomComplet(s)],
    ["Formation", `${f.intitule}${f.codeRNCP ? ` (${f.codeRNCP})` : ""}`],
    [app ? "Employeur" : "Entreprise", `${s.entreprise || "—"}${s.siretEntreprise ? ` — SIRET ${s.siretEntreprise}` : ""}`],
    [app ? "Contrat prévu" : "Parcours prévu", `du ${formatDate(getStagiaireDateDebut(s, f))} au ${formatDate(s.dateFinFormation || f.dateFin || "")}`],
    ["Date de sortie", formatDate(a.date)],
    ["Motif", `${libelleMotifAbandon(a.motif)}${a.precision ? ` — ${a.precision}` : ""}`],
  ];
}

const signatures = (o: OrganismeInfo, s: StagiaireInfo, date: string) => ({
  type: "2" as const,
  labels: ["Le responsable pédagogique", apprentissage(o) ? "L'apprenti(e)" : "Le stagiaire"],
  names: [o.responsablePedagogique || o.dirigeant, `${s.prenom} ${s.nom}`],
  dates: [formatDate(date), formatDate(date)],
  stagiaireSignatureUrl: s.signatureUrl,
});

/** Fiche de constat et de suivi de la sortie anticipée. */
export function genFicheAbandon(o: OrganismeInfo, f: FormationInfo, s: StagiaireInfo): string {
  const a = abandonDe(s);
  if (!a) return "";
  const d = datesAbandon(a);
  const app = apprentissage(o);
  const actions = [
    [formatDate(d.sortie), "Constat de la sortie et enregistrement dans le tableau de suivi des abandons (IND 12)", o.responsablePedagogique || o.dirigeant],
    [formatDate(d.information), app ? "Information du maître d'apprentissage / de l'employeur par mail ; rappel de la déclaration de la rupture à l'OPCO" : "Information de l'entreprise ou du financeur par mail", o.responsablePedagogique || o.dirigeant],
    [formatDate(d.entretien), "Entretien individuel de sortie (compte rendu joint)", o.responsablePedagogique || o.dirigeant],
    [formatDate(d.courrier), estRupture(a) && app ? "Courrier de proposition de maintien en formation (art. L.6222-18-2) et d'aide à la recherche d'un nouvel employeur" : "Remise de la fiche de réorientation et des contacts utiles", o.responsablePedagogique || o.dirigeant],
    [formatDate(d.courrier), "Remise du certificat de réalisation (heures suivies jusqu'à la date de sortie) et du relevé des évaluations réalisées", o.responsablePedagogique || o.dirigeant],
  ];
  return buildDocument({
    org: o, title: "FICHE DE CONSTAT ET DE SUIVI D'ABANDON", subtitle: `Indicateur 12 — prévention et gestion des abandons — ${nomComplet(s)}`, formation: f,
    sections: [
      { heading: "Identification", content: `<table>${identite(o, f, s, a).map(([k, v]) => `<tr><th style="text-align:left;width:32%">${k}</th><td>${v}</td></tr>`).join("")}</table>` },
      { heading: "Actions menées", content: "" },
    ],
    table: { headers: ["Date", "Action", "Responsable"], rows: actions },
    signatures: signatures(o, s, d.courrier),
  });
}

/** Compte rendu de l'entretien individuel de sortie. */
export function genCompteRenduEntretienAbandon(o: OrganismeInfo, f: FormationInfo, s: StagiaireInfo): string {
  const a = abandonDe(s);
  if (!a) return "";
  const d = datesAbandon(a);
  const app = apprentissage(o);
  const points = a.motif === "reorientation"
    ? [
        `Projet de réorientation exprimé par ${s.prenom} ${s.nom}${a.precision ? ` : ${a.precision}` : " vers un autre domaine professionnel"}.`,
        "Présentation des appuis à la construction du nouveau projet : conseil en évolution professionnelle (CEP), mission locale ou France Travail selon la situation, ressources Onisep sur les métiers et les formations.",
        app ? "Conséquences sur le contrat d'apprentissage en cours : rupture à formaliser avec l'employeur, déclarée à l'OPCO par l'employeur." : "Conséquences sur le parcours en cours et sur son financement.",
        "Remise du relevé des évaluations réalisées et du certificat de réalisation des heures suivies, utilisables dans le nouveau parcours.",
      ]
    : [
        `Motif de la sortie : ${libelleMotifAbandon(a.motif).toLowerCase()}${a.precision ? ` (${a.precision})` : ""}.`,
        ...(app ? [
          a.motif === "initiative_apprenti" ? "Rappel de la procédure de rupture à l'initiative de l'apprenti après les 45 premiers jours (art. L.6222-18 du Code du travail), dont la saisine préalable du médiateur." : "Rappel des règles de rupture du contrat d'apprentissage (art. L.6222-18 du Code du travail) et de la déclaration de la rupture à l'OPCO par l'employeur.",
          "Information sur le droit de poursuivre la formation au CFA pendant six mois au plus en qualité de stagiaire de la formation professionnelle, avec l'aide du CFA pour trouver un nouvel employeur (art. L.6222-18-2).",
        ] : ["Information sur les conséquences de l'arrêt du parcours et sur une éventuelle reprise ultérieure."]),
        "Remise du relevé des évaluations réalisées et du certificat de réalisation des heures suivies.",
      ];
  return buildDocument({
    org: o, title: "COMPTE RENDU D'ENTRETIEN DE SORTIE", subtitle: `Indicateur 12 — ${nomComplet(s)} — entretien du ${formatDate(d.entretien)}`, formation: f,
    sections: [
      { heading: "Participants", content: `<p>${nomComplet(s)} ; ${o.responsablePedagogique || o.dirigeant} (${o.nom}).</p>` },
      { heading: "Situation", content: `<table>${identite(o, f, s, a).map(([k, v]) => `<tr><th style="text-align:left;width:32%">${k}</th><td>${v}</td></tr>`).join("")}</table>` },
      { heading: "Points abordés", content: `<ul>${points.map((p) => `<li>${p}</li>`).join("")}</ul>` },
      { heading: "Suite donnée", content: `<p>Sortie de formation enregistrée au ${formatDate(a.date)}. ${estRupture(a) && app ? "Proposition écrite de maintien en formation adressée le " + formatDate(d.courrier) + "." : "Fiche de réorientation remise le " + formatDate(d.courrier) + "."} La situation est reportée dans le tableau de suivi des abandons et analysée en réunion pédagogique.</p>`, variant: "green" },
    ],
    signatures: signatures(o, s, d.entretien),
  });
}

/** Rupture : proposition de maintien en formation (CFA) ; réorientation : fiche de réorientation. */
export function genSuiteAbandon(o: OrganismeInfo, f: FormationInfo, s: StagiaireInfo): string {
  const a = abandonDe(s);
  if (!a) return "";
  const d = datesAbandon(a);
  if (estRupture(a) && apprentissage(o)) {
    return buildDocument({
      org: o, title: "PROPOSITION DE MAINTIEN EN FORMATION APRÈS RUPTURE DU CONTRAT", subtitle: `Article L.6222-18-2 du Code du travail — ${nomComplet(s)}`, formation: f,
      sections: [
        { heading: "Objet", content: `<p>${o.dirigeant ? `${o.nom}, représenté par ${o.dirigeant}` : o.nom}, informe ${nomComplet(s)} que son contrat d'apprentissage avec ${s.entreprise || "son employeur"} a pris fin le ${formatDate(a.date)} (${libelleMotifAbandon(a.motif).toLowerCase()}).</p>` },
        { heading: "Ce que le CFA vous propose", content: `<ul><li>Poursuivre la formation « ${f.intitule} » au CFA pendant six mois au plus, en qualité de stagiaire de la formation professionnelle (art. L.6222-18-2).</li><li>Un accompagnement à la recherche d'un nouvel employeur : offres, candidatures, préparation des entretiens (mission 2 du CFA, art. L.6231-2).</li><li>Un entretien de suivi au plus tard un mois après la présente proposition.</li></ul>` },
        { heading: "Votre réponse", content: `<p>☐ J'accepte de poursuivre la formation au CFA dans ces conditions.<br>☐ Je ne souhaite pas poursuivre la formation.</p><p>Date et signature : ____________________</p>` },
      ],
      signatures: { type: "2", labels: ["Le directeur du CFA", "L'apprenti(e)"], names: [o.dirigeant, `${s.prenom} ${s.nom}`], dates: [formatDate(d.courrier), ""], stagiaireSignatureUrl: undefined },
    });
  }
  return buildDocument({
    org: o, title: estRupture(a) ? "FICHE DE SORTIE ET D'ORIENTATION" : "FICHE DE RÉORIENTATION", subtitle: `Indicateur 12 — ${nomComplet(s)}`, formation: f,
    sections: [
      { heading: "Projet", content: `<p>${a.precision ? a.precision : estRupture(a) ? libelleMotifAbandon(a.motif) : "Réorientation vers un autre domaine professionnel"} (sortie au ${formatDate(a.date)}).</p>` },
      { heading: "Contacts et ressources remis", content: `<ul><li>Conseil en évolution professionnelle (CEP) : mon-cep.org</li><li>Mission locale (jeunes de 16 à 25 ans) ou France Travail</li><li>Onisep : fiches métiers et formations (onisep.fr)</li><li>Mon Compte Formation pour un futur projet de formation</li></ul>` },
      { heading: "Documents remis", content: `<ul><li>Certificat de réalisation des heures suivies jusqu'au ${formatDate(a.date)}</li><li>Relevé des évaluations réalisées pendant la formation</li></ul>`, variant: "green" },
    ],
    signatures: signatures(o, s, d.courrier),
  });
}
