/**
 * Mails d'envoi des convocations GOTRM (candidats, jurés, surveillant), capturés dans la réplique Gmail.
 * Chaque mail part à la date de convocation calculée (planGotrm) avec la pièce réellement produite en PJ ;
 * aucune réponse ni accusé de réception n'est inventé.
 */
import { ajoutOuvres } from "@/lib/gotrm/sessionExamen";
import type { MailAuto } from "@/lib/mails/mailsAutomatiques";
import type { EdofCandidat } from "./candidats";
import type { ContexteRS7650, Jure } from "./rs7650Pdf";
import { lieuEpreuve, nomSalle } from "./gotrm";
import type { PlanSession } from "@/lib/gotrm/sessionExamen";

const TITRE = "Titre Professionnel Gestionnaire des opérations de transport routier de marchandises (TP-01329)";
const fr = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const appel = (civ: string) => (/^m\.?$/i.test(civ.trim()) ? "Monsieur" : /mme|madame/i.test(civ) ? "Madame" : "Madame, Monsieur");
/** Heure stable dans la matinée (9h05-11h55) selon la personne. */
function heure(iso: string, cle: string) {
  let h = 0; for (const ch of cle) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const d = new Date(`${iso}T09:05:00`); d.setMinutes(d.getMinutes() + (h % 170)); return d;
}
const signature = (ctx: ContexteRS7650) =>
  `<p>Cordialement,</p><p>Le responsable du centre<br>${esc(ctx.centre.nom)}${ctx.centre.adresse ? `<br>${esc(ctx.centre.adresse)}${ctx.centre.ville && !ctx.centre.adresse.toLowerCase().includes(ctx.centre.ville.toLowerCase()) ? `, ${esc(ctx.centre.ville)}` : ""}` : ""}${ctx.gotrm?.telephone ? `<br>${esc(ctx.gotrm.telephone)}` : ""}</p>`;
const lieu = lieuEpreuve;
const hm = (m: number) => `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}`;

export function mailsConvocationsGotrm(p: PlanSession, ctx: ContexteRS7650, candidats: EdofCandidat[]): { dossier: string; mail: MailAuto }[] {
  const de = { fromName: ctx.centre.nom, fromEmail: ctx.gotrm?.email || "" };
  const out: { dossier: string; mail: MailAuto }[] = [];
  for (const c of candidats) {
    if (!c.nom && !c.prenom) continue;
    const pa = p.passages.find((x) => x.candidat.nom === c.nom && x.candidat.prenom === c.prenom);
    const date = heure(p.convocCandidats, c.email || c.nom);
    const subject = `Convocation à la session d'examen – TP GOTRM – ${c.prenom} ${c.nom}`;
    out.push({ dossier: `${c.nom}_${c.prenom}`, mail: { key: "gotrm_convocation", titre: "Convocation session examen", subject, date, messages: [{
      ...de, toName: `${c.prenom} ${c.nom}`, toEmail: c.email, date, atts: [{ name: "01_Convocation_candidat.docx", size: "212 Ko" }],
      body: `<p>${appel(c.civilite)} ${esc(c.nom)},</p><p>Veuillez trouver ci-joint votre convocation à la session d'examen du ${TITRE}, qui se tiendra à ${esc(lieu(ctx))}${nomSalle(ctx.epreuve?.lieu) ? `, salle ${esc(nomSalle(ctx.epreuve?.lieu))}` : ""} :</p><ul><li>Jour 1 – ${fr(p.j1)} : étude de cas, partie 1 (5 h), avec une arrivée à ${hm(p.accueil)}</li><li>Jour 2 – ${fr(p.j2)} : étude de cas, partie 2 (5 h), avec une arrivée à ${hm(p.accueil)}</li><li>Jour 3 – ${fr(pa?.date || p.j3)} : entretiens (2 h 20 : 20 min de reprise puis 2 h avec le jury), ${pa ? `avec une arrivée à ${hm(pa.debut - 20)} pour 20 minutes de reprise de vos travaux, puis un passage devant le jury de ${hm(pa.debut)} à ${hm(pa.fin)}` : `avec une arrivée à ${hm(p.accueil)}`}</li></ul><p>Merci de nous retourner le récépissé joint à la convocation, complété et signé, et de nous transmettre votre production écrite au plus tard le ${fr(p.remiseProduction)}. Pensez à vous munir d'une pièce d'identité en cours de validité, de votre Dossier Professionnel et de votre livret ECF.</p>${signature(ctx)}`,
    }] } });
  }
  const juresMail = (j: Jure | undefined, role: "jury" | "surveillant", d: string) => {
    if (!j?.nom) return;
    const date = heure(d, j.email || j.nom);
    const surv = role === "surveillant";
    out.push({ dossier: `_Jury/${j.nom}`, mail: { key: `gotrm_${role}`, titre: surv ? "Convocation surveillant" : "Convocation membre du jury", subject: surv ? "Convocation – surveillance de la session d'examen TP GOTRM" : "Convocation – jury de la session d'examen TP GOTRM", date, messages: [{
      ...de, toName: `${j.civilite} ${j.nom}`.trim(), toEmail: j.email, date,
      atts: surv ? [{ name: "04_Surveillants_emargement.docx", size: "186 Ko" }] : [{ name: "02_Convocation_jury.docx", size: "198 Ko" }],
      body: surv
        ? `<p>${appel(j.civilite)} ${esc(j.nom)},</p><p>Nous vous remercions d'assurer la surveillance des épreuves de la session d'examen du ${TITRE} à ${esc(lieu(ctx))} les ${fr(p.j1)} et ${fr(p.j2)} (étude de cas), avec une arrivée à ${hm(p.accueil)}, ainsi que ${p.jFin !== p.j3 ? `du ${fr(p.j3)} au ${fr(p.jFin)}` : `le ${fr(p.j3)}`} pour la reprise des travaux avant chaque entretien, avec une arrivée à ${hm(p.accueilJ3.debut)}. Vous trouverez ci-joint votre convocation, la liste des surveillants et la feuille d'émargement.</p>${signature(ctx)}`
        : `<p>${appel(j.civilite)} ${esc(j.nom)},</p><p>Nous vous remercions d'avoir accepté de siéger en qualité de membre du jury pour la session d'examen du ${TITRE}. Vous êtes ${/^(mme|madame|mlle)/i.test(j.civilite || "") ? "attendue" : "attendu"} à ${esc(lieu(ctx))} le ${fr(p.correction.date)} à ${hm(p.correction.debut)} et le ${fr(ajoutOuvres(p.correction.date, 1))} à ${hm(480)} pour la correction des études de cas, puis ${p.jFin !== p.j3 ? `du ${fr(p.j3)} au ${fr(p.jFin)}` : `le ${fr(p.j3)}`} pour les entretiens et la délibération.</p><p>Vous trouverez ci-joint votre convocation et l'attestation d'indépendance à nous retourner signée.</p>${signature(ctx)}`,
    }] } });
  };
  juresMail(ctx.jury[0], "jury", p.convocJury);
  juresMail(ctx.jury[1], "jury", p.convocJury);
  juresMail(ctx.jury[2], "surveillant", p.convocSurveillant);
  return out;
}
