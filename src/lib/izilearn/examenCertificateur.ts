/**
 * Espace IZILearn / CRM LMS — session d'examen de certaines certifications : mêmes fichiers que
 * l'Automatisation EDOF (rendus de chaque stagiaire, PV de session, documents communs), remplis
 * avec les apprenants de la session et le jury saisi dans l'espace.
 * - RS7650 EYES PERFECT, RS7121 TOUPIE MakeUp : documents officiels du certificateur ;
 * - RS7302, RS6861 : documents construits sur la fiche officielle France Compétences.
 * Les autres formations gardent leurs pièces habituelles.
 */
import type { EdofCandidat, SessionExamen } from "@/lib/edofAuto/candidats";
import { genererPack, MODELES_OFFICIELS, resoudreReferentiels, type Referentiel } from "@/lib/edofAuto/pack";
import type { Epreuve, FichierPack, Jure } from "@/lib/edofAuto/rs7650Pdf";
import { cleCandidat, dataUrlEnOctets } from "@/lib/edofAuto/signatures";
import { juryInitial } from "@/lib/edofAuto/jury";
import { memoriserJury, signaturesMemorisees } from "@/lib/edofAuto/juryMemorise";
import { clePersonne } from "@/lib/edofAuto/profilsCentre";
import type { IzJuryExamen } from "./types";
import type { Contexte } from "./pieces";

export const CODES_EXAMEN = ["RS7650", "RS7121", "RS7302", "RS6861"] as const;
export type CodeExamen = (typeof CODES_EXAMEN)[number];

/** Code de la certification si la session a sa session d'examen dans l'espace, sinon null. */
export function codeExamen(cx: Contexte): CodeExamen | null {
  const code = (cx.f.codeRNCP || "").toUpperCase();
  return (CODES_EXAMEN as readonly string[]).includes(code) ? (code as CodeExamen) : null;
}

export const LIBELLE_CERTIFICATEUR: Record<CodeExamen, string> = {
  RS7650: "EYES PERFECT", RS7121: "TOUPIE MakeUp", RS7302: "fiche France Compétences", RS6861: "fiche France Compétences",
};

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

/**
 * Jury et épreuve de la session : d'abord ceux gardés par la plateforme pour l'organisme (base IZILearn),
 * sinon ceux de ce navigateur, sinon le jury par défaut.
 */
export function chargerReglages(cx: Contexte, code: CodeExamen): ReglagesExamen {
  const defaut = reglagesParDefaut(code, cx);
  const garde = (cx.p.jurysExamen || []).find((j) => j.code?.toUpperCase() === code);
  if (garde && Array.isArray(garde.jury) && garde.jury.some((j) => j?.nom)) {
    const jury = defaut.jury.map((d, i) => ({ ...d, ...garde.jury[i] }));
    return avecSignaturesMemorisees(code, {
      jury,
      signaturesJury: jury.map((j) => (j.nom ? garde.signatures?.[clePersonne(j.nom)] : undefined)),
      ville: garde.ville || defaut.ville,
      epreuve: { ...garde.epreuve },
    });
  }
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

/** Jury à renvoyer à la plateforme : signatures rangées par nom de juré. */
export function versJuryPlateforme(code: CodeExamen, r: ReglagesExamen): IzJuryExamen {
  const signatures: Record<string, string> = {};
  r.jury.forEach((j, i) => { const s = r.signaturesJury[i]; if (j.nom.trim() && s) signatures[clePersonne(j.nom)] = s; });
  return { code, jury: r.jury, signatures, ville: r.ville, epreuve: r.epreuve };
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
    centre: { nom: cx.o.nom, adresse: r.epreuve.adresse?.trim() || [cx.o.adresse, `${cx.o.codePostal || ""} ${cx.o.ville || ""}`.trim()].filter(Boolean).join(", "), ville: r.ville },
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
  const referentiel: Referentiel = MODELES_OFFICIELS[code]
    ? { officiel: true, origine: MODELES_OFFICIELS[code] }
    : (await resoudreReferentiels(candidats.slice(0, 1)))[code];
  const fichiers = await genererPack([session], { [code]: contexte }, { [code]: referentiel });
  const index = new Map(candidats.map((c, i) => [cleCandidat(c), i]));
  return fichiers
    .filter((f) => !/Feuille_d_emargement/i.test(f.chemin))
    .map((f) => ({ ...f, apprenantIdx: f.candidat !== undefined ? index.get(f.candidat) ?? null : null }));
}

/** Libellé lisible d'un fichier du pack (« 3_Evaluation_theorique_FS063.pdf » → « Evaluation theorique FS063 »). */
export const libelleFichier = (chemin: string) =>
  (chemin.split("/").pop() || chemin).replace(/^\d+_/, "").replace(/\.(pdf|xlsx)$/i, "").replace(/_/g, " ");
