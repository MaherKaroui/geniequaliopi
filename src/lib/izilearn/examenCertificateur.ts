/**
 * Espace IZILearn / CRM LMS — session d'examen des certifications dont le certificateur a fourni
 * ses propres documents (RS7650 EYES PERFECT, RS7121 TOUPIE MakeUp) : mêmes fichiers que
 * l'Automatisation EDOF (rendus de chaque stagiaire, PV de session, documents communs), remplis
 * avec les apprenants de la session et le jury saisi dans l'espace.
 * Les autres formations gardent leurs pièces habituelles.
 */
import type { EdofCandidat, SessionExamen } from "@/lib/edofAuto/candidats";
import { genererPack, MODELES_OFFICIELS } from "@/lib/edofAuto/pack";
import type { Epreuve, FichierPack, Jure } from "@/lib/edofAuto/rs7650Pdf";
import { cleCandidat, dataUrlEnOctets } from "@/lib/edofAuto/signatures";
import { juryInitial } from "@/lib/edofAuto/jury";
import { memoriserJury, signaturesMemorisees } from "@/lib/edofAuto/juryMemorise";
import type { Contexte } from "./pieces";

export type CodeExamen = "RS7650" | "RS7121";

/** Code de la certification si la session relève d'un certificateur aux documents officiels, sinon null. */
export function codeExamen(cx: Contexte): CodeExamen | null {
  const code = (cx.f.codeRNCP || "").toUpperCase();
  return code in MODELES_OFFICIELS ? (code as CodeExamen) : null;
}

export const LIBELLE_CERTIFICATEUR: Record<CodeExamen, string> = { RS7650: "EYES PERFECT", RS7121: "TOUPIE MakeUp" };

export interface ReglagesExamen {
  jury: Jure[];
  /** signature de chaque juré (data URL), dans l'ordre du jury */
  signaturesJury: (string | undefined)[];
  /** ville du jury / « Fait à » */
  ville: string;
  /** RS7121 : horaires, lieu et référence de l'épreuve écrite */
  epreuve: Epreuve;
}

export function reglagesParDefaut(code: CodeExamen, cx: Contexte): ReglagesExamen {
  return {
    jury: juryInitial(code).map((j) => ({ ...j })),
    signaturesJury: [],
    ville: cx.o.ville || "",
    epreuve: {},
  };
}

const cleStockage = (cx: Contexte, code: CodeExamen) => `izilearn-examen-${cx.p.source.app}-${cx.p.source.orgId}-${code}`;

/** Jury et épreuve enregistrés pour l'organisme (repris d'une session à l'autre). */
export function chargerReglages(cx: Contexte, code: CodeExamen): ReglagesExamen {
  const defaut = reglagesParDefaut(code, cx);
  try {
    const v = JSON.parse(localStorage.getItem(cleStockage(cx, code)) || "null");
    if (v && Array.isArray(v.jury) && v.jury.length === defaut.jury.length) return avecSignaturesMemorisees(code, { ...defaut, ...v, epreuve: { ...v.epreuve } });
  } catch { /* stockage illisible : jury par défaut */ }
  return avecSignaturesMemorisees(code, defaut);
}

export function enregistrerReglages(cx: Contexte, code: CodeExamen, r: ReglagesExamen) {
  try { localStorage.setItem(cleStockage(cx, code), JSON.stringify(r)); } catch { /* stockage plein : jury non conservé */ }
  memoriserJury(code, r.jury, r.signaturesJury);
}

/**
 * Signatures manquantes reprises du jury mémorisé (même juré = même signature, quelle que soit la session).
 * Avec `avant` (saisie en cours), seuls les jurés dont le nom vient de changer sont complétés : une
 * signature retirée à la main ne revient pas.
 */
export function avecSignaturesMemorisees(code: CodeExamen, r: ReglagesExamen, avant?: ReglagesExamen | null): ReglagesExamen {
  const s = signaturesMemorisees(code, r.jury, r.signaturesJury);
  if (!s) return r;
  const signaturesJury = s.map((v, i) => (!avant || avant.jury[i]?.nom !== r.jury[i]?.nom ? v : r.signaturesJury[i]));
  return { ...r, signaturesJury };
}

/** Jurés obligatoires (les 3 premiers) encore sans nom. */
export const juresManquants = (r: ReglagesExamen) => r.jury.slice(0, 3).filter((j) => !j.nom.trim()).length;

/** Apprenants de la session au format des candidats EDOF. */
export function candidatsSession(cx: Contexte, code: CodeExamen): EdofCandidat[] {
  const { p, f, stagiaires } = cx;
  return p.apprenants.map((a, i) => {
    const s = stagiaires[i];
    return {
      numeroDossier: "",
      civilite: s.civilite,
      nom: (s.nom || a.nom || "").toUpperCase(),
      prenom: s.prenom || a.prenom || "",
      dateNaissance: s.dateNaissance || a.dateNaissance || "",
      adresse: s.adresse || a.adresse || "",
      codePostal: s.codePostal || a.codePostal || "",
      ville: s.commune || a.commune || "",
      email: s.email || a.email || "",
      telephone: s.telephone || a.telephone || "",
      codeCertif: code,
      intitule: f.intitule,
      numeroSession: p.session.code || "",
      dateDebut: p.session.dateDebut,
      dateFin: p.session.dateFin,
      lieuVille: cx.o.ville || "",
      statut: a.statut,
      dateInscription: "",
      dureeHeures: p.formation.dureeHeures ?? undefined,
    };
  });
}

/** Image (URL publique ou data URL) en octets ; absente ou illisible = cadre laissé vide. */
async function octets(src?: string): Promise<Uint8Array | undefined> {
  if (!src) return undefined;
  try {
    if (src.startsWith("data:")) return dataUrlEnOctets(src);
    const r = await fetch(src);
    return r.ok ? new Uint8Array(await r.arrayBuffer()) : undefined;
  } catch { return undefined; }
}

export interface FichierExamen extends FichierPack {
  /** index de l'apprenant dans la session (null : PV, documents communs) */
  apprenantIdx: number | null;
}

/**
 * Fichiers de la session d'examen. La feuille d'émargement du pack EDOF n'est pas reprise :
 * l'espace produit déjà celle de la session, avec les signatures réelles.
 */
export async function genererExamen(cx: Contexte, code: CodeExamen, r: ReglagesExamen): Promise<FichierExamen[]> {
  const candidats = candidatsSession(cx, code);
  const session: SessionExamen = { cle: `${code}|${cx.p.session.dateFin}`, codeCertif: code, dateExamen: cx.p.session.dateFin, candidats };
  const tampon = await octets(cx.o.tamponUrl);
  const sigCandidats: Record<string, Uint8Array> = {};
  for (const [i, c] of candidats.entries()) {
    const v = await octets(cx.stagiaires[i]?.signatureUrl);
    if (v) sigCandidats[cleCandidat(c)] = v;
  }
  const contexte = {
    centre: { nom: cx.o.nom, adresse: [cx.o.adresse, `${cx.o.codePostal || ""} ${cx.o.ville || ""}`.trim()].filter(Boolean).join(", "), ville: r.ville },
    jury: r.jury,
    formateur: cx.p.session.formateur,
    epreuve: r.epreuve,
    signatures: {
      tamponCentre: tampon,
      signatureCentre: tampon ? undefined : await octets(cx.o.signatureUrl),
      jurys: await Promise.all(r.jury.map((_, k) => octets(r.signaturesJury[k]))),
      candidats: sigCandidats,
      formateur: await octets(cx.f.formateurSignatureUrl),
    },
  };
  const fichiers = await genererPack([session], { [code]: contexte }, { [code]: { officiel: true, origine: MODELES_OFFICIELS[code] } });
  const index = new Map(candidats.map((c, i) => [cleCandidat(c), i]));
  return fichiers
    .filter((f) => !/Feuille_d_emargement/i.test(f.chemin))
    .map((f) => ({ ...f, apprenantIdx: f.candidat !== undefined ? index.get(f.candidat) ?? null : null }));
}

/** Libellé lisible d'un fichier du pack (« 3_Evaluation_theorique_FS063.pdf » → « Evaluation theorique FS063 »). */
export const libelleFichier = (chemin: string) =>
  (chemin.split("/").pop() || chemin).replace(/^\d+_/, "").replace(/\.(pdf|xlsx)$/i, "").replace(/_/g, " ");
