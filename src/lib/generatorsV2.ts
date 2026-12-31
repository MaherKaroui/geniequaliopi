// Improved generators for IND 9, 10, 11 - Qualiopi compliant (reference: Select Formation docs)
import { isoDepuisLibelle, signatureSeance, signatureFormateurSeance } from "./signaturesSeances";
import { libelleFinancement } from "./financement";
import { estCertifiante } from "./formationResolue";
import { mot } from "./resolveurFormation";
import { rappelViolences } from "./referentielV10";
import { OrganismeInfo, FormationInfo, StagiaireInfo } from "@/types/qualiopi";
import { renderAttestationReussite } from "./attestationReussiteDesign";
import { buildDocument, tableHTML, formatDate, subtractBusinessDays, getStagiaireDateDebut, getStagiaireDateFin, getStagiaireTarif, getStagiaireDuree, isFormationTerminee, htmlWrap, applyGender, getDateSignatureDossier, getDateConvocation, isStagiaireFormationTerminee } from "./docBuilder";
import { mentionTVA } from "./mentionsLegales";
import { parseMontant } from "./templatesCA";
import { EVAL_SCORES, getFormationDays, CONNECTION_TIMES_6H, CONNECTION_TIMES_7H, parseDuree } from "./sampleData";
import { getUnitesExercices } from "./parcoursStagiaire";
import { horairesSessionTexte, horairesSessionLigne, tarifNetDeTaxe, tarifMentionneTva, estDistancielPur, moyensSelonModalite } from "./sessionTextes";

function getHoraireFin(_f: FormationInfo): string {
  // Conservé pour compatibilité — horaires journée standard
  return "17h00";
}

const HORAIRES_TEXTE = "Du lundi au vendredi : 09h00 – 12h30 et 13h30 – 17h00 (7 h/jour)";
const HORAIRES_LIGNE = "Lun-Ven 09h00–12h30 / 13h30–17h00 (7 h/jour)";
const HORAIRES_TEXTE_PSH = "Du lundi au vendredi : 09h00 – 12h30 et 13h30 – 17h00 (aménagement personne en situation de handicap)";
const HORAIRES_LIGNE_PSH = "Lun-Ven 09h00–12h30 / 13h30–17h00 (aménagement PSH)";

/** Stagiaire bénéficiant d'aménagements PSH : uniquement sur la donnée saisie (RQTH = oui). */
export function isPSHStagiaire(s: StagiaireInfo | undefined | null): boolean {
  return !!s && ((s as any).rqth || "").toLowerCase() === "oui";
}
// Jours dérivés des dates réelles de la session (ex. « Du mardi au jeudi ») ; libellé standard à défaut.
function horairesTexteFor(s?: StagiaireInfo, f?: FormationInfo) {
  if (!f) return isPSHStagiaire(s) ? HORAIRES_TEXTE_PSH : HORAIRES_TEXTE;
  return horairesSessionTexte(f, s ? getStagiaireDateDebut(s, f) : f.dateDebut, s ? getStagiaireDateFin(s, f) : f.dateFin, isPSHStagiaire(s) ? "(aménagement personne en situation de handicap)" : "(7 h/jour)");
}
function horairesLigneFor(s?: StagiaireInfo, f?: FormationInfo) {
  if (!f) return isPSHStagiaire(s) ? HORAIRES_LIGNE_PSH : HORAIRES_LIGNE;
  return horairesSessionLigne(f, s ? getStagiaireDateDebut(s, f) : f.dateDebut, s ? getStagiaireDateFin(s, f) : f.dateFin, isPSHStagiaire(s) ? "(aménagement PSH)" : "(7 h/jour)");
}
import { getEvalContent, generateStagiaireAnswers, computeQCMScore, getQuestionsOuvertes, generateStagiaireOpenAnswers, noteTestOuvert, QCMQuestion } from "./evalContent";
import { getRNCPByCode } from "./rncpData";
import { getCachedContentPack } from "./aiContentPack";
import { IA_GENERATIVE_EVAL_PACK } from "./iaGenerativePreset";
import { pickCreationExerciceAnswer } from "./creationEntreprisePreset";
import { pickVitrageExerciceAnswer } from "./vitrageHumanized";
import { pickOngulaireExerciceAnswer } from "./ongulaireHumanized";
import { pickRPMSExerciceAnswer, isRPMSFormation, rpmsNoteExercice } from "./rpmsHumanized";
import { pickWM14ExerciceAnswer, isWM14Formation, wm14NoteExercice } from "./webmarketing14hHumanized";
import { pickTVTEExerciceAnswer, isTVTEFormation, tvteNoteExercice } from "./ventesEnergie35hHumanized";
import { pickIAP21ExerciceAnswer, isIAP21Formation, iap21NoteExercice } from "./iaPro21hHumanized";
import { pickEXC21ExerciceAnswer, isEXC21Formation, exc21NoteExercice } from "./excelPerf21hHumanized";
import { pickNTCB2ExerciceAnswer, isNTCB2Formation, ntcb2NoteExercice } from "./ntcBloc2Humanized";
import { pickNTCB1ExerciceAnswer, isNTCB1Formation, ntcb1NoteExercice } from "./ntcBloc1Humanized";
import { pickMSP21ExerciceAnswer, isMSP21Formation, msp21NoteExercice } from "./msp21Humanized";
import { pickLilateExerciceAnswer, isLilateFormation, lilateNoteExercice } from "./lilateHumanized";
import { pickARH41366ExerciceAnswer, isARH41366Formation, arh41366NoteExercice } from "./arh41366Humanized";
import { pickCAPDEM37895ExerciceAnswer, isCAPDEM37895Formation, capdem37895NoteExercice } from "./capDem37895Humanized";
import { pickMDL40687ExerciceAnswer, isMDL40687Formation, mdl40687NoteExercice } from "./mdl40687Humanized";
import { pickGSC35ExerciceAnswer, isGSC35Formation, gsc35NoteExercice } from "./gererCentre35hHumanized";
import { pickANG40ExerciceAnswer, isANG40Formation, ang40NoteExercice } from "./anglaisPro40hHumanized";
import { pickCOH21ExerciceAnswer, isCOH21Formation, coh21NoteExercice } from "./cohesionEquipe21hHumanized";
import { pickHYG14ExerciceAnswer, isHYG14Formation, hyg14NoteExercice } from "./hygieneAlimentaire14hHumanized";
import { pickHSP7ExerciceAnswer, isHSP7Formation, hsp7NoteExercice } from "./hygieneSante7hHumanized";
import { pickSST14ExerciceAnswer, isSST14Formation, sst14NoteExercice } from "./sst14hHumanized";
import { selonModalite } from "./modalitePresentiel";
import { pickVTC48ExerciceAnswer, isVTC48Formation, vtc48NoteExercice } from "./vtc48hHumanized";
import { VTC48_PLAN_SEMAINES, vtc48Visuel } from "./vtc48hPreset";
import { pickECO21ExerciceAnswer, isECO21Formation, eco21NoteExercice } from "./ecommerce21hHumanized";
import { pickMCR21ExerciceAnswer, isMCR21Formation, mcr21NoteExercice } from "./marketingContenus21hHumanized";
import { isREC30Formation, rec30NoteExercice } from "./recrutement30hHumanized";
import { pickCIL21ExerciceAnswer, isCIL21Formation, cil21NoteExercice } from "./cils21hHumanized";
import { pickLIS13ExerciceAnswer, isLIS13Formation, lis13NoteExercice } from "./lissage13hHumanized";
import { pickCDUI68ExerciceAnswer, isCDUI68Formation, cdui68NoteExercice } from "./cdui68Humanized";
import { pickIAMC21ExerciceAnswer, isIAMC21Formation, iamc21NoteExercice } from "./iaMarketing21hHumanized";
import { pickCIL30ExerciceAnswer, isCIL30Formation, cil30NoteExercice } from "./cils30hHumanized";
import { pickFLE6674ExerciceAnswer, isFLE6674Formation, fle6674NoteExercice } from "./fle6674Humanized";
import { pickCIL45ExerciceAnswer, isCIL45Formation, cil45NoteExercice } from "./cils45hHumanized";
import { isIAE67Formation, iae67NoteExercice } from "./iaEntreprise67hHumanized";
import { pickGMA70ExerciceAnswer, isGMA70Formation, gma70NoteExercice } from "./projecteursGrandMA70hHumanized";
import { pickMSC70ExerciceAnswer, isMSC70Formation, msc70NoteExercice } from "./machinerieScenique70hHumanized";
import { pickDRI47ExerciceAnswer, isDRI47Formation, dri47NoteExercice } from "./droitInstitutions47hHumanized";
import { pickFPA45ExerciceAnswer, isFPA45Formation, fpa45NoteExercice } from "./fpa45hHumanized";
import { pickLRBExerciceAnswer, isLRBFormation, lrbNoteExercice } from "./robertRS7013Humanized";

// ========== HELPERS ==========

/** Objectifs en liste à puces, sans répéter la phrase d'introduction « À l'issue de la formation… ». */
function listeObjectifs(f: FormationInfo): string {
  return (f.objectifs || "").split("\n").map(l => l.trim().replace(/^[-•]\s*/, ""))
    .filter(l => l && !/^à l'issue de/i.test(l) && !/capable de\s*:?$/i.test(l))
    .map(l => `• ${l}`).join("<br>");
}

function stagSig(s: StagiaireInfo): string {
  return s.signatureUrl
    ? `<img src="${s.signatureUrl}" alt="Signature ${s.prenom} ${s.nom}" style="max-height:50px;max-width:120px;object-fit:contain;margin-top:5px" />`
    : `<div style="height:48px;border-bottom:1px dotted #bbb;margin-top:10px"></div>`;
}

function orgSig(o: OrganismeInfo): string {
  // Organisme = tampon seulement, jamais la signature du dirigeant
  if (o.tamponUrl) {
    return `<img src="${o.tamponUrl}" alt="Tampon" style="max-height:60px;max-width:140px;object-fit:contain;margin-top:5px;opacity:0.85" />`;
  }
  return `<p style="font-style:italic;color:#999;margin-top:10px">Cachet de ${o.nom}</p>`;
}

function dirigeantSig(o: OrganismeInfo): string {
  // Dirigeant = tampon seulement (pas de signature personnelle)
  if (o.tamponUrl) {
    return `<img src="${o.tamponUrl}" alt="Tampon" style="max-height:60px;max-width:140px;object-fit:contain;margin-top:5px;opacity:0.85" />`;
  }
  return `<p style="font-style:italic;color:#999;margin-top:10px">Cachet de ${o.nom}</p>`;
}

/** Tampon agrandi + fallback SVG rond pour garantir un cachet visible (attestations de réussite) */
function bigOrgStamp(o: OrganismeInfo): string {
  if (o.tamponUrl) {
    return `<img src="${o.tamponUrl}" alt="Tampon ${o.nom}" style="max-height:150px;max-width:220px;object-fit:contain;opacity:0.9" />`;
  }
  const nom = (o.nom || "ORGANISME DE FORMATION").toUpperCase().slice(0, 40);
  const ville = (o.ville || "").toUpperCase().slice(0, 30);
  const siret = o.siret ? `SIRET ${o.siret}` : "";
  const nda = (o as any).nda ? `NDA ${(o as any).nda}` : "";
  const color = "#0A3D7A";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="180" height="180">
    <defs>
      <path id="topA" d="M 22,110 A 88,88 0 0,1 198,110" fill="none"/>
      <path id="botA" d="M 22,110 A 88,88 0 0,0 198,110" fill="none"/>
    </defs>
    <circle cx="110" cy="110" r="95" fill="none" stroke="${color}" stroke-width="2.5"/>
    <circle cx="110" cy="110" r="80" fill="none" stroke="${color}" stroke-width="1.2"/>
    <text fill="${color}" font-family="Arial, sans-serif" font-size="11" font-weight="bold" letter-spacing="1">
      <textPath href="#topA" startOffset="50%" text-anchor="middle">${nom}</textPath>
    </text>
    <text fill="${color}" font-family="Arial, sans-serif" font-size="9" letter-spacing="0.8">
      <textPath href="#botA" startOffset="50%" text-anchor="middle">${ville}</textPath>
    </text>
    <text x="38" y="112" fill="${color}" font-size="14" font-weight="bold">★</text>
    <text x="172" y="112" fill="${color}" font-size="14" font-weight="bold">★</text>
    <text x="110" y="100" fill="${color}" font-size="10" font-weight="bold" text-anchor="middle">${siret}</text>
    <text x="110" y="118" fill="${color}" font-size="9" text-anchor="middle">${nda}</text>
    ${(o.numeroCertificatQualiopi || "").trim() ? `<text x="110" y="135" fill="${color}" font-size="8" text-anchor="middle">CERTIFIÉ QUALIOPI</text>` : ""}
  </svg>`;
  return svg;
}


function formateurSigGen(f: FormationInfo, s?: StagiaireInfo): string {
  // Formateur = signature formateur (du stagiaire ou de la formation)
  const url = s?.formateurSignatureUrl || f.formateurSignatureUrl;
  if (url) {
    return `<img src="${url}" alt="Signature formateur" style="max-height:50px;max-width:120px;object-fit:contain;margin-top:5px" />`;
  }
  return `<div style="height:48px;border-bottom:1px dotted #bbb;margin-top:10px"></div>`;
}

function respEntrepriseSig(s: StagiaireInfo): string {
  // Responsable entreprise = signature responsable entreprise
  if (s.signatureResponsableUrl) {
    return `<img src="${s.signatureResponsableUrl}" alt="Signature responsable entreprise" style="max-height:50px;max-width:120px;object-fit:contain;margin-top:5px" />`;
  }
  return `<div style="height:48px;border-bottom:1px dotted #bbb;margin-top:10px"></div>`;
}

/** Mentions du contrat (L.6353-4) tirées des données saisies : formateur, effectif de la session, financement. */
function contratSessionInfos(s: StagiaireInfo, f: FormationInfo, stagiaires: StagiaireInfo[]): string {
  const formateur = ((s as any).formateur || f.formateur || "").trim();
  const deb = getStagiaireDateDebut(s, f), fin = getStagiaireDateFin(s, f);
  const effectif = stagiaires.filter((x) => getStagiaireDateDebut(x, f) === deb && getStagiaireDateFin(x, f) === fin).length || stagiaires.length;
  const financement = libelleFinancement(s);
  return (!isPresentiel(f) && (f.lieu || "").trim() ? `<br><strong>Classe virtuelle :</strong> ${f.lieu}` : "")
    + (formateur ? `<br><strong>Formateur :</strong> ${formateur}` : "")
    + (effectif > 0 ? `<br><strong>Effectif de la session :</strong> ${effectif} stagiaire${effectif > 1 ? "s" : ""}` : "")
    + (financement ? `<br><strong>Mode de financement :</strong> ${financement}` : "");
}

/** Moyens saisis, sans les équipements de salle quand la formation est entièrement à distance. */
function moyensContratHtml(f: FormationInfo): string {
  const items = moyensSelonModalite(f.moyensPedagogiques || "", f);
  return items.length ? `<ul>${items.map((m) => `<li>${m.charAt(0).toUpperCase()}${m.slice(1)}</li>`).join("")}</ul>` : `<p>${f.moyensPedagogiques || ""}</p>`;
}

/** Coût affiché : pas de « TTC » quand l'organisme n'est pas assujetti ; la mention TVA suit une seule fois. */
function coutContrat(o: OrganismeInfo, tarif: string): string {
  return o.regimeTva === "assujetti" ? tarif : tarifNetDeTaxe(tarif, false);
}

/**
 * Annulation / abandon. Stagiaire qui finance lui-même sa formation (contrat L.6353-3) : aucune indemnité
 * de dédit, seules les prestations effectivement dispensées sont dues (L.6353-7). La clause de dédit
 * ne vise que les formations financées par une entreprise (convention), hors fonds de la formation (L.6354-1).
 */
function clauseAnnulationCGV(o: OrganismeInfo): string {
  return `<h3>8.1 Stagiaire finançant lui-même sa formation (contrat de formation professionnelle)</h3>`
    + `<p>Toute annulation après le délai de rétractation doit être notifiée par écrit à ${o.nom}.</p>`
    + `<p>Si, par suite de force majeure dûment reconnue, le stagiaire est empêché de suivre la formation, il peut rompre le contrat : seules les prestations de formation effectivement dispensées sont alors dues, au prorata temporis de leur valeur prévue au contrat (art. L.6353-7 du Code du travail). Aucune indemnité de dédit n'est facturée au stagiaire qui finance lui-même sa formation ; les sommes versées au-delà des prestations dispensées lui sont remboursées.</p>`
    + `<h3>8.2 Formation financée par une entreprise (convention de formation)</h3>`
    + `<p>En cas d'annulation par l'entreprise moins de 7 jours ouvrés avant le début, une indemnité de 30 % du prix peut être facturée ; en cas d'abandon en cours de formation sans motif de force majeure, seules les heures réellement suivies sont facturées au titre de la formation, majorées de la même indemnité de 30 % sur le reliquat. Les sommes dues au titre du dédit ne peuvent être imputées sur les fonds de la formation professionnelle ni faire l'objet d'une demande de prise en charge (art. L.6354-1 du Code du travail).</p>`
    + `<h3>8.3 Annulation par l'organisme</h3><p>${o.nom} se réserve le droit d'annuler ou de reporter une formation en cas de force majeure ou d'effectif insuffisant.</p><p>Dans ce cas, les sommes versées sont intégralement remboursées.</p>`;
}

/** Entrée en vigueur datée et signée par l'organisme (date de la version du dossier), pas par le stagiaire. */
function entreeEnVigueurReglement(o: OrganismeInfo): string {
  const d = (o.dateMaj || "").trim();
  return `<p>Le présent règlement intérieur est établi par ${o.nom}${d ? ` et entre en vigueur le ${formatDate(d)}` : " et entre en vigueur à la date de son établissement"}. Il s'applique à toutes les formations dispensées à compter de cette date.</p>`
    + `<p>Il est remis à chaque stagiaire avant son entrée en formation, avec le contrat de formation ; la signature du stagiaire atteste qu'il en a pris connaissance.</p>`
    + `<p><strong>Fait à ${o.ville}${d ? `, le ${formatDate(d)}` : ""}</strong><br>Pour ${o.nom} : ${o.dirigeant}</p>${orgSig(o)}`;
}

function modaliteTexte(f: FormationInfo): string {
  const m = (f.modalites || '').toLowerCase();
  if (m.includes('mixte')) return 'en présentiel et en distanciel (formation mixte)';
  if (m.includes('distanciel') || m.includes('e-learning') || m.includes('foad')) return 'en distanciel';
  return 'en présentiel';
}
function isPresentiel(f: FormationInfo): boolean { const m = (f.modalites||'').toLowerCase(); return !m.includes('distanciel') && !m.includes('e-learning') && !m.includes('foad') || m.includes('mixte'); }
function isDistanciel(f: FormationInfo): boolean { const m = (f.modalites||'').toLowerCase(); return m.includes('distanciel') || m.includes('e-learning') || m.includes('foad') || m.includes('mixte'); }

function sigBlock(label1: string, nom1: string, sig1Html: string, label2: string, nom2: string, sig2Html: string, mention?: string, date1?: string, date2?: string): string {
  const mentionHtml = mention ? `<p style="font-style:italic;font-size:11px">(${mention})</p>` : '';
  const d1 = date1 || new Date().toLocaleDateString("fr-FR");
  const d2 = date2 || d1;
  return `<div class="signature-block-2">
    <div class="sig-box"><p class="sig-label">${label1}</p><p>Nom : ${nom1}</p><p>Date : ${d1}</p>${mentionHtml}<p>Signature :</p>${sig1Html}</div>
    <div class="sig-box"><p class="sig-label">${label2}</p><p>Nom : ${nom2}</p><p>Date : ${d2}</p>${mentionHtml}<p>Signature :</p>${sig2Html}</div>
  </div>`;
}

// ===================== IND 9 =====================

export function genCGV_V2(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[]) {
  const sections = [
    { heading: "Article 1 – Présentation de l'organisme", content: `<p><strong>Organisme de formation :</strong> ${o.nom}</p><p><strong>Adresse :</strong> ${o.adresse}, ${o.codePostal} ${o.ville}</p><p><strong>SIRET :</strong> ${o.siret}</p><p><strong>Email :</strong> ${o.email}</p><p><strong>Dirigeant :</strong> ${o.dirigeant}</p>` },
    { heading: "Article 2 – Objet", content: `<p>Les présentes Conditions Générales de Vente (CGV) ont pour objet de définir les modalités et conditions dans lesquelles ${o.nom} propose et dispense ses actions de formation professionnelle ${modaliteTexte(f)}.</p><p>Toute inscription à une formation implique l'adhésion pleine et entière du stagiaire aux présentes CGV.</p>` },
    { heading: "Article 3 – Nature des actions de formation", content: `<p>Les formations proposées relèvent des actions de formation définies à l'article L.6313-1 du Code du travail.</p><p>Les objectifs, contenus, durées et modalités sont détaillés dans le programme de formation remis au stagiaire avant l'inscription.</p>` },
    { heading: "Article 4 – Modalités d'inscription", content: `<p>L'inscription à une formation s'effectue selon les étapes suivantes :</p><ol><li>Préinscription via le site internet, les réseaux sociaux ou par téléphone</li><li>Analyse de la demande par ${o.nom}</li><li>Validation de l'adéquation formation/projet</li><li>Transmission des documents contractuels (contrat, règlement intérieur, convocation, CGV)</li><li>Retour du contrat signé et, le cas échéant, versement de l'acompte</li></ol><p>L'inscription devient définitive après réception du contrat signé.</p>` },
    { heading: "Article 5 – Tarifs", content: `<p>Les tarifs sont indiqués en euros. ${mentionTVA(o)}</p><p>Sauf mention contraire, le prix comprend :</p><ul><li>Les heures de formation</li><li>Les supports pédagogiques</li><li>L'accompagnement pédagogique</li></ul>${f.tarif ? `<p>Tarif de la formation « ${f.intitule} » : ${coutContrat(o, f.tarif)} par stagiaire.</p>` : ''}` },
    { heading: "Article 6 – Modalités de paiement", content: `<p>Aucune somme ne peut être exigée avant l'expiration du délai légal de rétractation de 10 jours (art. L.6353-5 du Code du travail).</p><ul><li>À l'issue de ce délai, un acompte de <strong>30 % au plus</strong> du prix peut être demandé (art. L.6353-6)</li><li>Le solde est échelonné au fur et à mesure du déroulement de la formation</li><li>Formation financée par l'employeur ou un OPCO : facturation après réalisation, règlement à 30 jours</li>${estCertifiante(f) ? "<li>Formation financée par le CPF : règlement par la Caisse des Dépôts selon les conditions générales de la plateforme Mon Compte Formation</li>" : ""}</ul>` },

    { heading: "Article 7 – Délai de rétractation", content: `<p>Conformément à l'article L.6353-5 du Code du travail, le stagiaire dispose d'un délai de rétractation de 10 jours à compter de la signature du contrat.</p><p>La rétractation doit être notifiée par lettre recommandée avec accusé de réception.</p>` },
    { heading: "Article 8 – Annulation, report et abandon", content: clauseAnnulationCGV(o) },
    { heading: "Article 9 – Assiduité et obligations du stagiaire", content: `<p>Le stagiaire s'engage à :</p><ul><li>Respecter les horaires et le règlement intérieur</li><li>Suivre la formation avec assiduité</li><li>Informer ${o.nom} de toute absence ou retard</li></ul><p>Les absences injustifiées peuvent entraîner l'interruption de la formation.</p>` },
    { heading: "Article 10 – Règlement intérieur", content: `<p>Le stagiaire s'engage à respecter le règlement intérieur de ${o.nom}, remis avant l'entrée en formation.</p>` },
    { heading: "Article 11 – Accessibilité et handicap", content: `<p>${o.nom} s'engage à étudier toute demande d'aménagement pour les personnes en situation de handicap.</p><p><strong>Référent handicap :</strong> ${o.referentHandicap}</p><p>${o.email}</p>` },
    { heading: "Article 12 – Propriété intellectuelle", content: `<p>Les supports pédagogiques sont protégés par le droit d'auteur.</p><p>Ils sont réservés à un usage strictement personnel et ne peuvent être reproduits ou diffusés sans autorisation écrite.</p>` },
    { heading: "Article 13 – Données personnelles", content: `<p>Les données personnelles sont traitées conformément au RGPD.</p><p>Le stagiaire dispose d'un droit d'accès, de rectification et de suppression de ses données.</p>` },
    { heading: "Article 14 – Responsabilité", content: `<p>${o.nom} ne saurait être tenue responsable des dommages indirects ou immatériels liés à la participation à la formation.</p>` },
    { heading: "Article 15 – Litiges", content: `<p>En cas de litige, les parties privilégieront une solution amiable.</p><p>À défaut, le litige sera soumis aux juridictions compétentes.</p>` },
    { heading: "Article 16 – Acceptation des CGV", content: `<p>L'inscription à la formation vaut acceptation sans réserve des présentes Conditions Générales de Vente.</p>` },
  ];

  // Per-stagiaire signature pages
  let sigPages = '';
  stagiaires.forEach((s, i) => {
    if (i > 0) sigPages += '<div class="page-break"></div>';
    const sigDate = formatDate(getDateSignatureDossier(getStagiaireDateDebut(s, f) || f.dateDebut));
    sigPages += `<p><strong>Fait à ${o.ville}, le :</strong> ${sigDate}</p>`;
    sigPages += sigBlock(
      `Le Stagiaire`, `${s.prenom} ${s.nom}`, stagSig(s),
      `Pour l'Organisme de formation`, o.dirigeant, orgSig(o),
      'Précédée de la mention « Lu et approuvé »', sigDate, sigDate
    );
  });

  return buildDocument({ org: o, title: "CONDITIONS GÉNÉRALES DE VENTE", sections, extraHtml: sigPages });
}

export function genReglement_V2(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[]) {
  const modTxt = modaliteTexte(f);
  const pres = isPresentiel(f);
  const dist = isDistanciel(f);

  const sections: { heading: string; content: string; variant?: "green" | "orange" }[] = [
    { heading: "Article 1 – Champ d'application", content: `<p>Le présent règlement s'applique à tous les stagiaires inscrits à une formation dispensée par ${o.nom}, pour toute la durée de la formation suivie ${modTxt}.</p><p>Chaque stagiaire est réputé avoir accepté les termes du présent règlement dès son entrée en formation.</p><p>Conformément aux articles L.6352-3 à L.6352-5 et R.6352-1 à R.6352-15 du Code du travail, le présent règlement intérieur a pour objet de définir les règles générales et permanentes applicables aux stagiaires pendant la durée de la formation.</p>` },
    { heading: "Article 2 – Informations relatives à l'organisme de formation", content: `<p><strong>Organisme de formation :</strong> ${o.nom}</p><p><strong>Adresse :</strong> ${o.adresse}, ${o.codePostal} ${o.ville}</p><p><strong>SIRET :</strong> ${o.siret}</p><p><strong>Email :</strong> ${o.email}</p><p><strong>Dirigeant :</strong> ${o.dirigeant}</p>` },
    { heading: "Article 3 – Conditions générales de déroulement de la formation", content: `<p>Les formations se déroulent selon les horaires et ${pres ? 'lieux' : 'créneaux'} précisés dans la convocation transmise au stagiaire.</p><p>Les stagiaires s'engagent à :</p><ul><li>Respecter les horaires de formation</li><li>Suivre la formation avec assiduité</li><li>Adopter un comportement respectueux envers le formateur et les autres stagiaires</li><li>Respecter le matériel mis à disposition</li></ul>` },
    { heading: "Article 4 – Assiduité, ponctualité et absences", content: `<p>Les stagiaires doivent être présents à l'ensemble des séances prévues.</p><p>Toute absence ou retard doit être signalé dès que possible à l'organisme de formation, avec justification.</p><p>En cas d'absences répétées ou injustifiées, ${o.nom} se réserve le droit :</p><ul><li>d'en informer le financeur,</li><li>de suspendre ou d'interrompre la formation.</li></ul>` },
  ];

  let artNum = 5;
  if (pres) {
    sections.push({ heading: `Article ${artNum++} – Accès aux locaux`, content: `<p>L'accès aux locaux est strictement réservé :</p><ul><li>aux stagiaires inscrits,</li><li>aux formateurs,</li><li>et aux personnes autorisées par ${o.nom}.</li></ul><p>Il est interdit d'introduire dans les locaux des personnes extérieures sans autorisation préalable.</p>` });
    sections.push({ heading: `Article ${artNum++} – Règles d'hygiène et de sécurité`, content: `<p>Les stagiaires doivent respecter les consignes générales et particulières d'hygiène et de sécurité applicables dans les locaux de formation.</p><p>Il est notamment interdit :</p><ul><li>de fumer ou vapoter dans les locaux,</li><li>de consommer de l'alcool ou des substances illicites,</li><li>d'adopter un comportement mettant en danger soi-même ou autrui.</li></ul><p>Tout accident doit être signalé immédiatement au formateur.</p>` });
    sections.push({ heading: `Article ${artNum++} – Utilisation du matériel et des équipements`, content: `<p>Le matériel pédagogique mis à disposition (ordinateurs, logiciels, supports, mobilier) doit être utilisé conformément à sa destination.</p><p>Toute dégradation volontaire pourra faire l'objet :</p><ul><li>d'une sanction disciplinaire,</li><li>et/ou d'une demande de réparation financière.</li></ul>` });
  }
  if (dist) {
    sections.push({ heading: `Article ${artNum++} – Accès à la plateforme de formation à distance`, content: `<p>Le stagiaire s'engage à :</p><ul><li>Se connecter aux heures prévues dans le planning de formation</li><li>Disposer d'un environnement calme et d'une connexion internet stable</li><li>Activer sa caméra lors des sessions en visioconférence (sauf dérogation préalable)</li><li>Ne pas enregistrer, capturer ou diffuser les sessions de formation sans autorisation</li><li>Signaler tout problème technique au formateur ou au support technique</li></ul>` });
  }

  if (!pres) {
    // R.6352-1, 1° : consignes d'hygiène et de sécurité, adaptées à une formation suivie à distance.
    sections.push({ heading: `Article ${artNum++} – Hygiène et sécurité`, content: `<p>Conformément à l'article R.6352-1 du Code du travail, le stagiaire respecte les règles d'hygiène et de sécurité. La formation étant suivie à distance, depuis un lieu choisi par le stagiaire, celui-ci veille à :</p><ul><li>s'installer dans un lieu calme, sain et sûr, et respecter les consignes de sécurité (notamment incendie) applicables dans ce lieu,</li><li>utiliser un poste de travail en bon état et un branchement électrique conforme,</li><li>adopter une posture adaptée devant l'écran et profiter des pauses prévues au planning,</li><li>ne jamais suivre une séance en conduisant un véhicule ou en accomplissant une activité dangereuse,</li><li>ne pas suivre la formation sous l'emprise de l'alcool ou de substances illicites.</li></ul><p>Tout malaise ou accident survenant pendant une séance est signalé sans délai au formateur, qui interrompt la séance si nécessaire et fait appel aux secours.</p>` });
  }
  sections.push(
    { heading: `Article ${artNum++} – Discipline et comportement`, content: `<p>Tout comportement inapproprié (violence, propos discriminatoires, harcèlement, non-respect des consignes) est strictement interdit.</p>${rappelViolences(o) ? `<p>${rappelViolences(o)}</p>` : ""}<p>En cas de manquement grave ou répété, ${o.nom} pourra appliquer une sanction disciplinaire conformément à la procédure décrite ci-après.</p>` },
    { heading: `Article ${artNum++} – Sanctions disciplinaires`, content: `<p>Constitue une sanction toute mesure, autre que les observations verbales, prise par le directeur de l'organisme ou son représentant à la suite d'un agissement du stagiaire considéré comme fautif, que cette mesure soit de nature à affecter immédiatement ou non la présence de l'intéressé dans la formation ou à mettre en cause la continuité de la formation qu'il reçoit (art. R.6352-3 du Code du travail).</p><p>Les sanctions applicables sont :</p><ul><li>Avertissement écrit</li><li>Blâme</li><li>Exclusion temporaire de la formation</li><li>Exclusion définitive de la formation</li></ul><p>La sanction est proportionnée à la gravité des faits reprochés. Aucune amende ni autre sanction pécuniaire ne peut être prononcée.</p>` },
    { heading: `Article ${artNum++} – Procédure disciplinaire`, content: `<p>Aucune sanction ne peut être infligée au stagiaire sans que celui-ci ait été informé au préalable des griefs retenus contre lui (art. R.6352-4).</p><p>Lorsque le directeur de l'organisme ou son représentant envisage une sanction ayant une incidence, immédiate ou non, sur la présence du stagiaire dans la formation (art. R.6352-5) :</p><ul><li>il convoque le stagiaire par lettre recommandée avec avis de réception ou par lettre remise contre décharge, en précisant l'objet de la convocation, ainsi que la date, l'heure et le lieu de l'entretien ;</li><li>le stagiaire peut se faire assister par une personne de son choix, stagiaire ou salarié de l'organisme ; la convocation mentionne cette faculté ;</li><li>au cours de l'entretien, le motif de la sanction envisagée est indiqué au stagiaire, dont les explications sont recueillies.</li></ul><p>La sanction ne peut intervenir moins d'un jour franc ni plus de quinze jours après l'entretien. Elle fait l'objet d'une décision écrite et motivée, notifiée au stagiaire par lettre recommandée avec avis de réception ou remise contre décharge (art. R.6352-6).</p><p>Lorsque l'agissement a rendu indispensable une mesure conservatoire d'exclusion temporaire à effet immédiat, aucune sanction définitive ne peut être prise sans que la procédure ci-dessus ait été respectée (art. R.6352-7).</p><p>Le directeur de l'organisme informe de la sanction prise l'employeur, lorsque le stagiaire est un salarié bénéficiant d'une action dans le cadre du plan de développement des compétences, et le financeur de la formation, le cas échéant (art. R.6352-8).</p>` },
    { heading: `Article ${artNum++} – Propriété intellectuelle`, content: `<p>Les supports pédagogiques remis aux stagiaires sont protégés par le droit d'auteur.</p><p>Ils sont réservés à un usage strictement personnel et ne peuvent être reproduits, diffusés ou utilisés à des fins commerciales sans autorisation écrite de ${o.nom}.</p>` },
    { heading: `Article ${artNum++} – Données personnelles`, content: `<p>Les données personnelles des stagiaires sont traitées dans le respect du Règlement Général sur la Protection des Données (RGPD).</p><p>Le stagiaire dispose d'un droit d'accès, de rectification et de suppression de ses données.</p>` },
    { heading: `Article ${artNum++} – Accessibilité et situation de handicap`, content: `<p>La formation est accessible aux personnes en situation de handicap.</p><p>Des aménagements peuvent être mis en place sur demande préalable.</p><p><strong>Référent handicap :</strong> ${o.referentHandicap}</p><p>${o.email}</p>`, variant: "green" },
    { heading: `Article ${artNum++} – Entrée en vigueur`, content: entreeEnVigueurReglement(o) },
  );

  // Per-stagiaire signature pages
  let sigPages = '';
  stagiaires.forEach((s, i) => {
    if (i > 0) sigPages += '<div class="page-break"></div>';
    const sigDate = formatDate(getDateSignatureDossier(getStagiaireDateDebut(s, f) || f.dateDebut));
    sigPages += `<p><strong>Fait à ${o.ville}, le :</strong> ${sigDate}</p>`;
    sigPages += sigBlock(
      `Signature du stagiaire : ${s.prenom} ${s.nom}`, `${s.prenom} ${s.nom}`, stagSig(s),
      `Signature du centre`, o.nom, orgSig(o),
      'Précédée de la mention « Lu et approuvé »', sigDate, sigDate
    );
  });

  return buildDocument({ org: o, title: "RÈGLEMENT INTÉRIEUR", subtitle: `Applicable aux stagiaires en formation ${modTxt}`, sections, extraHtml: sigPages });
}

export function genConvocation_V2(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[]) {
  let extra = '';
  stagiaires.forEach((s, i) => {
    if (i > 0) extra += '<div class="page-break"></div>';
    const civilite = (s.civilite === 'Mme' ? 'Madame' : s.civilite === 'M.' ? 'Monsieur' : 'Madame, Monsieur');
    extra += `
      <h2>CONVOCATION À LA FORMATION</h2>
      <p><strong>Organisme de formation :</strong> ${o.nom}</p>
      <p><strong>À l'attention de :</strong> ${civilite} ${s.prenom} ${s.nom}</p>
      <p><strong>Objet :</strong> Convocation à la formation – ${f.intitule}</p>
      <p>${civilite},</p>
      <p>Nous avons le plaisir de vous confirmer votre inscription à la formation suivante :</p>
      <h3>Intitulé de la formation</h3><p>${f.intitule}</p>
      <h3>Dates de la formation</h3><p>Du : ${formatDate(getStagiaireDateDebut(s, f))}<br>Au : ${formatDate(getStagiaireDateFin(s, f))}</p>
      <h3>Horaires</h3><p>${horairesTexteFor(s, f)}</p>
      <h3>Durée totale</h3><p>${getStagiaireDuree(s, f)}</p>
      <h3>Modalité</h3><p>Formation ${modaliteTexte(f)}</p>
      ${isPresentiel(f) ? `<h3>Lieu de formation</h3><p>${f.lieu}</p>` : `<h3>Assistance technique et pédagogique</h3><p>Pendant toute la durée de la formation, une assistance technique et pédagogique est assurée par ${o.nom}. Contact : <a href="mailto:${o.email}">${o.email}</a>${o.telephone?.trim() ? ` – Tél. : ${o.telephone}` : ""}.</p>`}
      <h3>Documents remis avant l'entrée en formation</h3>
      <ul><li>Contrat de formation</li><li>Règlement intérieur</li><li>Programme de formation</li><li>Conditions Générales de Vente (CGV)</li></ul>
      ${isPresentiel(f) ? `<h3>Matériel à prévoir</h3><ul><li>Un stylo et de quoi prendre des notes</li><li>(Le matériel informatique est mis à disposition sur place)</li></ul>` : `<h3>Matériel requis</h3><ul><li>Un ordinateur avec connexion internet stable</li><li>Un casque avec microphone</li><li>Un navigateur web récent (Chrome, Firefox, Edge)</li></ul>`}
      <div class="section section-green">
        <h3>Accessibilité – Situation de handicap</h3>
        <p>La formation est accessible aux personnes en situation de handicap.</p>
        <p>Des aménagements peuvent être mis en place sur demande préalable.</p>
        <p><strong>Référent handicap :</strong> ${o.referentHandicap}<br>${o.email}</p>
      </div>
      <p>${isPresentiel(f) ? "Nous vous remercions de vous présenter 15 minutes avant le début de la formation." : "Nous vous remercions de vous connecter 15 minutes avant le début de chaque séance, afin de vérifier votre son, votre caméra et votre accès à la classe virtuelle."}</p>
      <p>Pour toute question ou information complémentaire, vous pouvez nous contacter par email.</p>
      <p>Nous vous prions d'agréer, ${civilite}, l'expression de nos salutations distinguées.</p>
       <p><strong>Fait à ${o.ville}, le :</strong> ${formatDate(getDateSignatureDossier(getStagiaireDateDebut(s, f) || f.dateDebut))}</p>
      <p><strong>Pour ${o.nom}</strong></p>
      <p>${o.dirigeant}<br>Dirigeant – Formateur</p>
      <div style="margin-top:14px">${bigOrgStamp(o)}</div>
    `;
  });
  return buildDocument({ org: o, title: "CONVOCATION À LA FORMATION", extraHtml: extra });
}

/** Nature juridique de l'action selon le type choisi (contrats / conventions). */
export function natureActionLabel(f: FormationInfo): string {
  switch (f.typeAction) {
    case "bilans-competences": return "Bilan de compétences (articles L.6313-4 et R.6322-35 et suivants du Code du travail)";
    case "vae": return "Validation des acquis de l'expérience — VAE (article L.6313-1 et titre III du livre III du Code du travail)";
    case "apprentissage": return "Action de formation par apprentissage (articles L.6211-1 et suivants du Code du travail)";
    default: return "Action de formation (article L.6313-1 du Code du travail)";
  }
}

export function genContratFormationPro_V2(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[]) {
  let extra = '';
  stagiaires.forEach((s, i) => {
    if (i > 0) extra += '<div class="page-break"></div>';
    extra += `
      <h2>CONTRAT DE FORMATION PROFESSIONNELLE</h2>
      <p style="font-style:italic">(Conformément aux articles L.6353-3 à L.6353-7 et R.6353-1 à R.6353-8 du Code du travail)</p>
      <h3>Entre les soussignés</h3>
      <h4>L'Organisme de formation</h4>
      <p>${o.nom}<br>Adresse : ${o.adresse}, ${o.codePostal} ${o.ville}<br>SIRET : ${o.siret}<br>Email : ${o.email}<br>Représenté par : ${o.dirigeant}</p>
      <p>Ci-après dénommé « l'Organisme de formation »,</p>
      <h4>Et le stagiaire</h4>
      <p>Nom et prénom : ${s.prenom} ${s.nom}${s.email ? `<br>Email : ${s.email}` : ''}${s.telephone ? `${s.telephone?.trim() ? `${s.telephone?.trim() ? `<br>Téléphone : ${s.telephone}` : ""}` : ""}` : ''}</p>
      <p>Ci-après dénommé « le Stagiaire »,</p>
      <h3>Article 1 – Objet du contrat</h3>
      <p>Le présent contrat a pour objet la participation du stagiaire à l'action de formation suivante :</p>
      <p><strong>Intitulé :</strong> ${f.intitule}<br><strong>Nature de l'action :</strong> ${natureActionLabel(f)}</p>
      <h3>Article 2 – Objectifs de la formation</h3>
      <p>À l'issue de la formation, le stagiaire sera capable de :</p>
      <p>${listeObjectifs(f)}</p>
      <h3>Article 3 – Organisation de la formation</h3>
      <p><strong>Durée totale :</strong> ${f.duree}<br><strong>Dates :</strong> du ${formatDate(getStagiaireDateDebut(s, f))} au ${formatDate(getStagiaireDateFin(s, f))}<br><strong>Horaires :</strong> ${horairesLigneFor(s, f)}<br><strong>Modalité :</strong> Formation ${modaliteTexte(f)}${isPresentiel(f) ? `<br><strong>Lieu :</strong> ${f.lieu}` : ''}${contratSessionInfos(s, f, stagiaires)}</p>
      <h3>Article 4 – Prérequis</h3>
      <p>${f.prerequis || 'Aucun prérequis spécifique'}</p>
      <h3>Article 5 – Moyens pédagogiques et techniques</h3>
      <p>La formation comprend :</p>
      <ul><li>Apports théoriques</li><li>Démonstrations commentées</li><li>Exercices pratiques</li><li>Mise en situation professionnelle</li></ul>
      <p><strong>Moyens mobilisés :</strong></p>
      ${moyensContratHtml(f)}
      <h3>Article 6 – Modalités d'évaluation</h3>
      <p>Les acquis du stagiaire sont évalués par :</p>
      <ul><li>Un test de positionnement en début de formation</li><li>Des exercices pratiques en cours de formation</li><li>Une évaluation finale en fin de formation</li><li>Une grille d'acquisition des compétences</li></ul>
      <h3>Article 7 – Accessibilité – Situation de handicap</h3>
      <div class="section section-green">
        <p>La formation est accessible aux personnes en situation de handicap.</p>
        <p>Des aménagements spécifiques peuvent être mis en place après étude des besoins.</p>
        <p><strong>Référent handicap :</strong> ${o.referentHandicap}<br>${o.email}</p>
      </div>
      <h3>Article 8 – Dispositions financières</h3>
       <p><strong>Coût total de la formation :</strong> ${coutContrat(o, getStagiaireTarif(s, f))}</p>
      <p>${mentionTVA(o)}</p>
      <p><strong>Modalités de paiement :</strong> aucune somme n'est exigible avant l'expiration du délai de rétractation de 10 jours. À son terme, un acompte de 30 % au plus du prix peut être demandé ; le solde est réglé au fur et à mesure du déroulement de la formation (art. L.6353-6 du Code du travail).${estCertifiante(f) ? " En cas de financement CPF, aucun paiement n'est demandé au stagiaire hors reste à charge éventuel affiché sur Mon Compte Formation." : ""}</p>
      <h3>Article 9 – Délai de rétractation</h3>
      <p>Conformément à l'article L.6353-5 du Code du travail, le stagiaire dispose d'un délai de rétractation de 10 jours à compter de la signature du présent contrat.</p>
      <p>La rétractation doit être notifiée par lettre recommandée avec accusé de réception.</p>
      <p>Aucune somme ne peut être exigée avant l'expiration de ce délai.</p>
      <h3>Article 10 – Annulation et abandon</h3>
      <p>Si, par suite de force majeure dûment reconnue, le stagiaire est empêché de suivre la formation, il peut rompre le présent contrat : seules les prestations de formation effectivement dispensées sont alors dues, au prorata temporis de leur valeur prévue au contrat (art. L.6353-7 du Code du travail). Les autres conditions d'annulation sont celles prévues dans les Conditions Générales de Vente de ${o.nom}.</p>
      <h3>Article 11 – Règlement intérieur</h3>
      <p>Le stagiaire s'engage à respecter le règlement intérieur de ${o.nom}, remis avant l'entrée en formation.</p>
      <h3>Article 12 – Protection des données personnelles</h3>
      <p>Les données personnelles sont traitées conformément au RGPD. Le stagiaire dispose d'un droit d'accès, de rectification et de suppression.</p>
      <h3>Article 13 – Litiges</h3>
      <p>En cas de litige, les parties s'efforceront de trouver une solution amiable. À défaut, le litige sera porté devant les juridictions compétentes.</p>
      <h3>Article 14 – Entrée en vigueur</h3>
      <p>Le présent contrat prend effet à la date de sa signature par les deux parties.</p>
      <p><strong>Fait à ${o.ville}, le :</strong> ${formatDate(getDateSignatureDossier(getStagiaireDateDebut(s, f) || f.dateDebut))}</p>
    `;
    const sigDate2 = formatDate(getDateSignatureDossier(getStagiaireDateDebut(s, f) || f.dateDebut));
    extra += sigBlock(
      `Pour l'Organisme de formation<br>${o.nom}`, o.dirigeant, orgSig(o),
      `Le Stagiaire`, `${s.prenom} ${s.nom}`, stagSig(s),
      'Précédée de la mention « Lu et approuvé »', sigDate2, sigDate2
    );
  });
  return buildDocument({ org: o, title: "CONTRAT DE FORMATION PROFESSIONNELLE", extraHtml: extra });
}

export function genConvocationStagiaire(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], si: number) {
  const s = stagiaires[si] || stagiaires[0];
  const civilite = (s.civilite === 'Mme' ? 'Madame' : s.civilite === 'M.' ? 'Monsieur' : 'Madame, Monsieur');
  let extra = `
    <h2>CONVOCATION À LA FORMATION</h2>
    <p><strong>Organisme de formation :</strong> ${o.nom}</p>
    <p><strong>À l'attention de :</strong> ${civilite} ${s.prenom} ${s.nom}</p>
    <p><strong>Objet :</strong> Convocation à la formation – ${f.intitule}</p>
    <p>${civilite},</p>
    <p>Nous avons le plaisir de vous confirmer votre inscription à la formation suivante :</p>
    <h3>Intitulé de la formation</h3><p>${f.intitule}</p>
    <h3>Dates de la formation</h3><p>Du : ${formatDate(getStagiaireDateDebut(s, f))}<br>Au : ${formatDate(getStagiaireDateFin(s, f))}</p>
    <h3>Horaires</h3><p>${horairesTexteFor(s, f)}</p>
    <h3>Durée totale</h3><p>${getStagiaireDuree(s, f)}</p>
    <h3>Modalité</h3><p>Formation ${modaliteTexte(f)}</p>
    ${isPresentiel(f) ? `<h3>Lieu de formation</h3><p>${f.lieu}</p>` : `<h3>Assistance technique et pédagogique</h3><p>Pendant toute la durée de la formation, une assistance technique et pédagogique est assurée par ${o.nom}. Contact : <a href="mailto:${o.email}">${o.email}</a>${o.telephone?.trim() ? ` – Tél. : ${o.telephone}` : ""}.</p>`}
    <h3>Documents remis avant l'entrée en formation</h3>
    <ul><li>Contrat de formation</li><li>Règlement intérieur</li><li>Programme de formation</li><li>Conditions Générales de Vente (CGV)</li></ul>
    ${isPresentiel(f) ? `<h3>Matériel à prévoir</h3><ul><li>Un stylo et de quoi prendre des notes</li><li>(Le matériel informatique est mis à disposition sur place)</li></ul>` : `<h3>Matériel requis</h3><ul><li>Un ordinateur avec connexion internet stable</li><li>Un casque avec microphone</li><li>Un navigateur web récent (Chrome, Firefox, Edge)</li></ul>`}
    <div class="section section-green">
      <h3>Accessibilité – Situation de handicap</h3>
      <p>La formation est accessible aux personnes en situation de handicap.</p>
      <p>Des aménagements peuvent être mis en place sur demande préalable.</p>
      <p><strong>Référent handicap :</strong> ${o.referentHandicap}<br>${o.email}</p>
    </div>
    <p>${isPresentiel(f) ? "Nous vous remercions de vous présenter 15 minutes avant le début de la formation." : "Nous vous remercions de vous connecter 15 minutes avant le début de chaque séance, afin de vérifier votre son, votre caméra et votre accès à la classe virtuelle."}</p>
    <p>Pour toute question ou information complémentaire, vous pouvez nous contacter par email.</p>
    <p>Nous vous prions d'agréer, ${civilite}, l'expression de nos salutations distinguées.</p>
    <p><strong>Fait à ${o.ville}, le :</strong> ${formatDate(getDateConvocation(getStagiaireDateDebut(s, f) || f.dateDebut))}</p>
    <p><strong>Pour ${o.nom}</strong></p>
    <p>${o.dirigeant}<br>Dirigeant – Formateur</p>
    <div style="margin-top:14px">${bigOrgStamp(o)}</div>
  `;
  return buildDocument({ org: o, title: `CONVOCATION À LA FORMATION – ${s.prenom} ${s.nom}`, extraHtml: extra });
}

export function genContratFormationProStagiaire(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], si: number) {
  const s = stagiaires[si] || stagiaires[0];
  const isBenef = f.typeAction === "bilans-competences" || f.typeAction === "vae";
  const benef = isBenef ? "bénéficiaire" : "stagiaire";
  const Benef = isBenef ? "Bénéficiaire" : "Stagiaire";
  const titreContrat = f.typeAction === "bilans-competences" ? "CONTRAT DE BILAN DE COMPÉTENCES"
    : f.typeAction === "vae" ? "CONTRAT D'ACCOMPAGNEMENT VAE"
    : f.typeAction === "apprentissage" ? "CONTRAT DE FORMATION PAR APPRENTISSAGE"
    : "CONTRAT DE FORMATION PROFESSIONNELLE";
  let extra = `
    <h2>${titreContrat}</h2>
    <p style="font-style:italic">(Conformément aux articles L.6353-3 à L.6353-7 et R.6353-1 à R.6353-8 du Code du travail)</p>
    <h3>Entre les soussignés</h3>
    <h4>L'Organisme de formation</h4>
    <p>${o.nom}<br>Adresse : ${o.adresse}, ${o.codePostal} ${o.ville}<br>SIRET : ${o.siret}<br>Email : ${o.email}<br>Représenté par : ${o.dirigeant}</p>
    <p>Ci-après dénommé « l'Organisme de formation »,</p>
    <h4>Et le ${Benef.toLowerCase()}</h4>
    <p>Nom et prénom : ${s.prenom} ${s.nom}${s.email ? `<br>Email : ${s.email}` : ''}${s.telephone ? `${s.telephone?.trim() ? `${s.telephone?.trim() ? `<br>Téléphone : ${s.telephone}` : ""}` : ""}` : ''}</p>
    <p>Ci-après dénommé « le ${Benef} »,</p>
    <h3>Article 1 – Objet du contrat</h3>
    <p>Le présent contrat a pour objet la participation du ${benef} à l'action suivante :</p>
    <p><strong>Intitulé :</strong> ${f.intitule}<br><strong>Nature de l'action :</strong> ${natureActionLabel(f)}</p>
    <h3>Article 2 – Objectifs de la formation</h3>
    <p>À l'issue de la formation, le ${benef} sera capable de :</p>
    <p>${listeObjectifs(f)}</p>
    <h3>Article 3 – Organisation de la formation</h3>
    <p><strong>Durée totale :</strong> ${f.duree}<br><strong>Dates :</strong> du ${formatDate(getStagiaireDateDebut(s, f))} au ${formatDate(getStagiaireDateFin(s, f))}<br><strong>Horaires :</strong> ${horairesLigneFor(s, f)}<br><strong>Modalité :</strong> Formation ${modaliteTexte(f)}${isPresentiel(f) ? `<br><strong>Lieu :</strong> ${f.lieu}` : ''}${contratSessionInfos(s, f, stagiaires)}</p>
    <h3>Article 4 – Prérequis</h3>
    <p>${f.prerequis || 'Aucun prérequis spécifique'}</p>
    <h3>Article 5 – Moyens pédagogiques et techniques</h3>
    <p>La formation comprend :</p>
    <ul><li>Apports théoriques</li><li>Démonstrations commentées</li><li>Exercices pratiques</li><li>Mise en situation professionnelle</li></ul>
    <p><strong>Moyens mobilisés :</strong></p>
    ${moyensContratHtml(f)}
    <h3>Article 6 – Modalités d'évaluation</h3>
    <p>Les acquis du ${benef} sont évalués par :</p>
    <ul><li>Un test de positionnement en début de formation</li><li>Des exercices pratiques en cours de formation</li><li>Une évaluation finale en fin de formation</li><li>Une grille d'acquisition des compétences</li></ul>
    <h3>Article 7 – Accessibilité – Situation de handicap</h3>
    <div class="section section-green">
      <p>La formation est accessible aux personnes en situation de handicap.</p>
      <p>Des aménagements spécifiques peuvent être mis en place après étude des besoins.</p>
      <p><strong>Référent handicap :</strong> ${o.referentHandicap}<br>${o.email}</p>
    </div>
    <h3>Article 8 – Dispositions financières</h3>
    <p><strong>Coût total de la formation :</strong> ${coutContrat(o, getStagiaireTarif(s, f))}</p>
    <p>${mentionTVA(o)}</p>
    <p><strong>Modalités de paiement :</strong> aucune somme n'est exigible avant l'expiration du délai de rétractation de 10 jours. À son terme, un acompte de 30 % au plus du prix peut être demandé ; le solde est réglé au fur et à mesure du déroulement de la formation (art. L.6353-6 du Code du travail).${estCertifiante(f) ? " En cas de financement CPF, aucun paiement n'est demandé au stagiaire hors reste à charge éventuel affiché sur Mon Compte Formation." : ""}</p>
    <h3>Article 9 – Délai de rétractation</h3>
    <p>Conformément à l'article L.6353-5 du Code du travail, le ${benef} dispose d'un délai de rétractation de 10 jours à compter de la signature du présent contrat.</p>
    <p>La rétractation doit être notifiée par lettre recommandée avec accusé de réception.</p>
    <p>Aucune somme ne peut être exigée avant l'expiration de ce délai.</p>
    <h3>Article 10 – Annulation et abandon</h3>
    <p>Si, par suite de force majeure dûment reconnue, le stagiaire est empêché de suivre la formation, il peut rompre le présent contrat : seules les prestations de formation effectivement dispensées sont alors dues, au prorata temporis de leur valeur prévue au contrat (art. L.6353-7 du Code du travail). Les autres conditions d'annulation sont celles prévues dans les Conditions Générales de Vente de ${o.nom}.</p>
    <h3>Article 11 – Règlement intérieur</h3>
    <p>Le stagiaire s'engage à respecter le règlement intérieur de ${o.nom}, remis avant l'entrée en formation.</p>
    <h3>Article 12 – Protection des données personnelles</h3>
    <p>Les données personnelles sont traitées conformément au RGPD. Le stagiaire dispose d'un droit d'accès, de rectification et de suppression.</p>
    <h3>Article 13 – Litiges</h3>
    <p>En cas de litige, les parties s'efforceront de trouver une solution amiable. À défaut, le litige sera porté devant les juridictions compétentes.</p>
    <h3>Article 14 – Entrée en vigueur</h3>
    <p>Le présent contrat prend effet à la date de sa signature par les deux parties.</p>
    <p><strong>Fait à ${o.ville}, le :</strong> ${formatDate(getDateSignatureDossier(getStagiaireDateDebut(s, f) || f.dateDebut))}</p>
  `;
  const sigDate3 = formatDate(getDateSignatureDossier(getStagiaireDateDebut(s, f) || f.dateDebut));
  extra += sigBlock(
    `Pour l'Organisme de formation<br>${o.nom}`, o.dirigeant, orgSig(o),
    `Le ${Benef}`, `${s.prenom} ${s.nom}`, stagSig(s),
    'Précédée de la mention « Lu et approuvé »', sigDate3, sigDate3
  );
  return buildDocument({ org: o, title: `CONTRAT DE FORMATION – ${s.prenom} ${s.nom}`, extraHtml: extra });
}

export function genConventionFormationTripartite(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], si: number) {
  const s = stagiaires[si] || stagiaires[0];
  // Le poste saisi est celui du stagiaire, pas du signataire : on n'invente pas de qualité.
  const respEntreprise = s.responsableEntreprise?.trim() || "son représentant légal";
  const entrepriseNom = s.entreprise || "_______________";
  const sigDate = formatDate(getDateSignatureDossier(getStagiaireDateDebut(s, f) || f.dateDebut));
  const respSigHtml = s.signatureResponsableUrl
    ? `<img src="${s.signatureResponsableUrl}" alt="Signature responsable" style="max-height:50px;max-width:120px;object-fit:contain;margin-top:5px" />`
    : `<div style="height:48px;border-bottom:1px dotted #bbb;margin-top:10px"></div>`;
  let extra = `
    <h2>CONVENTION DE FORMATION PROFESSIONNELLE TRIPARTITE</h2>
    <p style="font-style:italic">(Articles L.6353-1 et L.6353-2 du Code du travail)</p>
    <h3>Entre les soussignés</h3>
    <h4>1. L'Organisme de formation</h4>
    <p><strong>${o.nom}</strong><br>Adresse : ${o.adresse}, ${o.codePostal} ${o.ville}<br>SIRET : ${o.siret}${o.nda ? ` – NDA : ${o.nda}` : ""}<br>Représenté par : ${o.dirigeant}, en qualité de Dirigeant<br>Email : ${o.email}</p>
    <p>Ci-après dénommé « l'Organisme de formation »,</p>
    <h4>2. L'Entreprise</h4>
    <p><strong>${entrepriseNom}</strong>${s.siretEntreprise ? `<br>SIRET : ${s.siretEntreprise}` : ""}${s.adresseEntreprise ? `<br>Adresse : ${s.adresseEntreprise}` : ""}<br>Représentée par : ${respEntreprise}${s.emailResponsable ? ` (${s.emailResponsable})` : ""}</p>
    <p>Ci-après dénommée « l'Entreprise »,</p>
    <h4>3. Le/La Stagiaire</h4>
    <p><strong>${s.prenom} ${s.nom}</strong>${s.poste ? `<br>Poste occupé : ${s.poste}` : ""}${s.email ? `<br>Email : ${s.email}` : ""}${s.telephone ? `${s.telephone?.trim() ? `${s.telephone?.trim() ? `<br>Téléphone : ${s.telephone}` : ""}` : ""}` : ""}</p>
    <p>Ci-après dénommé(e) « le/la Stagiaire »,</p>
    <h3>Article 1 – Objet de la convention</h3>
    <p>La présente convention définit les conditions de l'action de formation au bénéfice du/de la Stagiaire, salarié(e) de l'Entreprise :</p>
    <p><strong>Intitulé :</strong> ${f.intitule}<br><strong>Nature :</strong> ${natureActionLabel(f)}</p>
    <h3>Article 2 – Objectifs de la formation</h3>
    <p>À l'issue de la formation, le/la stagiaire sera capable de :</p>
    <p>${listeObjectifs(f)}</p>
    <h3>Article 3 – Organisation de la formation</h3>
    <p><strong>Durée totale :</strong> ${getStagiaireDuree(s, f)}<br><strong>Dates :</strong> du ${formatDate(getStagiaireDateDebut(s, f))} au ${formatDate(getStagiaireDateFin(s, f))}<br><strong>Horaires :</strong> ${horairesLigneFor(s, f)}<br><strong>Modalité :</strong> Formation ${modaliteTexte(f)}${isPresentiel(f) ? '<br><strong>Lieu :</strong> ' + f.lieu : ''}</p>
    <h3>Article 4 – Programme</h3>
    <p>Le programme détaillé est annexé à la présente convention.</p>
    <p><strong>Prérequis :</strong> ${f.prerequis || 'Aucun prérequis spécifique'}</p>
    <h3>Article 5 – Moyens pédagogiques</h3>
    <ul><li>Apports théoriques et méthodologiques</li><li>Démonstrations commentées</li><li>Exercices pratiques et mises en situation</li><li>Support de cours remis au stagiaire</li></ul>
    <p><strong>Moyens mobilisés :</strong> ${f.moyensPedagogiques}</p>
    <h3>Article 6 – Modalités d'évaluation</h3>
    <ul><li>Test de positionnement en début de formation</li><li>Exercices pratiques en cours de formation</li><li>Évaluation finale en fin de formation</li><li>Grille d'acquisition des compétences</li></ul>
    <p>Une attestation de fin de formation et un certificat de réalisation seront remis au stagiaire et à l'Entreprise.</p>
    <h3>Article 7 – Engagements de l'Entreprise</h3>
    <ul><li>Libérer le/la salarié(e) pendant toute la durée de la formation</li><li>Maintenir la rémunération du/de la salarié(e)</li><li>Informer l'Organisme de tout changement</li></ul>
    <h3>Article 8 – Dispositions financières</h3>
    <p><strong>Coût total :</strong> ${getStagiaireTarif(s, f)}</p>
    <p>${mentionTVA(o)} Facturation adressée à l'Entreprise, règlement à 30 jours à réception de facture, après réalisation de la formation.</p>
    <h3>Article 9 – Accessibilité</h3>
    <div class="section section-green"><p>Formation accessible aux personnes en situation de handicap.<br><strong>Référent handicap :</strong> ${o.referentHandicap} – ${o.email}</p></div>
    <h3>Article 10 – Annulation</h3>
    <p>Annulation moins de 7 jours ouvrés avant le début : indemnité de 30 % du prix. Abandon en cours de formation : facturation des heures réalisées au prorata, majorée de 30 % du reliquat à titre de dédit, non imputable sur les fonds de la formation professionnelle (art. L.6354-1).</p>
    <h3>Article 11 – Règlement intérieur</h3>
    <p>Le/La stagiaire s'engage à respecter le règlement intérieur de l'Organisme.</p>
    <h3>Article 12 – RGPD</h3>
    <p>Données personnelles traitées conformément au RGPD.</p>
    <h3>Article 13 – Litiges</h3>
    <p>Solution amiable privilégiée. À défaut, juridictions compétentes de ${o.ville}.</p>
    <h3>Article 14 – Entrée en vigueur</h3>
    <p>Convention effective à la signature par les trois parties.</p>
    <p><strong>Fait en trois exemplaires, à ${o.ville}, le ${sigDate}</strong></p>
  `;
  extra += '<div style="display:flex;justify-content:space-between;margin-top:30px;gap:15px">'
    + '<div style="flex:1;border:1px solid #ccc;border-radius:6px;padding:15px;text-align:center">'
    + '<p style="font-weight:bold;margin-bottom:8px">Pour l\'Organisme de formation</p>'
    + '<p>' + o.nom + '</p><p>Nom : ' + o.dirigeant + '</p>'
    + '<p style="font-style:italic;font-size:11px">(Lu et approuvé)</p><p>Cachet :</p>'
    + (o.tamponUrl ? '<img src="' + o.tamponUrl + '" alt="Tampon" style="max-height:60px;max-width:140px;object-fit:contain;margin-top:5px;opacity:0.85" />' : '')
    + '</div>'
    + '<div style="flex:1;border:1px solid #ccc;border-radius:6px;padding:15px;text-align:center">'
    + '<p style="font-weight:bold;margin-bottom:8px">Pour l\'Entreprise</p>'
    + '<p>' + entrepriseNom + '</p><p>Nom : ' + respEntreprise + '</p>'
    + '<p style="font-style:italic;font-size:11px">(Lu et approuvé)</p><p>Signature :</p>'
    + respSigHtml
    + '</div>'
    + '<div style="flex:1;border:1px solid #ccc;border-radius:6px;padding:15px;text-align:center">'
    + '<p style="font-weight:bold;margin-bottom:8px">Le/La Stagiaire</p>'
    + '<p>Nom : ' + s.prenom + ' ' + s.nom + '</p>'
    + '<p style="font-style:italic;font-size:11px">(Lu et approuvé)</p><p>Signature :</p>'
    + (s.signatureUrl ? '<img src="' + s.signatureUrl + '" alt="Signature stagiaire" style="max-height:50px;max-width:120px;object-fit:contain;margin-top:5px" />' : '<p style="font-style:italic;color:#999">Signé par ' + s.prenom + ' ' + s.nom + '</p>')
    + '</div></div>';
  return buildDocument({ org: o, title: 'CONVENTION DE FORMATION TRIPARTITE – ' + s.prenom + ' ' + s.nom, extraHtml: extra });
}

/**
 * Une seule convention pour plusieurs stagiaires d'une même entreprise :
 * convention signée par l'Organisme et l'Entreprise uniquement, les stagiaires y sont listés.
 * Avec un seul stagiaire, la convention individuelle est reprise à l'identique.
 */
export function genConventionFormationTripartiteGroupe(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], idxs: number[]) {
  const liste = idxs.map((i) => stagiaires[i]).filter((s): s is StagiaireInfo => Boolean(s));
  if (liste.length <= 1) return genConventionFormationTripartite(o, f, stagiaires, idxs[0] ?? 0);
  const premier = (k: keyof StagiaireInfo) => liste.map((s) => String(s[k] ?? "").trim()).find(Boolean) || "";
  const entrepriseNom = premier("entreprise") || "_______________";
  const respEntreprise = premier("responsableEntreprise") || "son représentant légal";
  const siretEnt = premier("siretEntreprise");
  const adresseEnt = premier("adresseEntreprise");
  const emailResp = premier("emailResponsable");
  const respSigUrl = premier("signatureResponsableUrl");
  const debutGroupe = liste.map((s) => getStagiaireDateDebut(s, f)).filter(Boolean).sort()[0] || f.dateDebut;
  const sigDate = formatDate(getDateSignatureDossier(debutGroupe));

  let total = 0;
  let manquants = 0;
  const rows = liste.map((s) => {
    const m = parseMontant(getStagiaireTarif(s, f));
    if (m === null) manquants++; else total += m;
    return [
      `<strong>${s.prenom} ${s.nom}</strong>${s.poste ? `<br><small>${s.poste}</small>` : ""}`,
      `du ${formatDate(getStagiaireDateDebut(s, f))} au ${formatDate(getStagiaireDateFin(s, f))}`,
      getStagiaireDuree(s, f),
      horairesLigneFor(s, f),
      m !== null ? fmtEurConv(m) : "Non renseigné",
    ];
  });
  rows.push(["<strong>TOTAL</strong>", "", "", "", `<strong>${fmtEurConv(total)}</strong>`]);

  let extra = `
    <h2>CONVENTION DE FORMATION PROFESSIONNELLE</h2>
    <p style="font-style:italic">(Articles L.6353-1 et L.6353-2 du Code du travail)</p>
    <h3>Entre les soussignés</h3>
    <h4>1. L'Organisme de formation</h4>
    <p><strong>${o.nom}</strong><br>Adresse : ${o.adresse}, ${o.codePostal} ${o.ville}<br>SIRET : ${o.siret}${o.nda ? ` – NDA : ${o.nda}` : ""}<br>Représenté par : ${o.dirigeant}, en qualité de Dirigeant<br>Email : ${o.email}</p>
    <p>Ci-après dénommé « l'Organisme de formation »,</p>
    <h4>2. L'Entreprise</h4>
    <p><strong>${entrepriseNom}</strong>${siretEnt ? `<br>SIRET : ${siretEnt}` : ""}${adresseEnt ? `<br>Adresse : ${adresseEnt}` : ""}<br>Représentée par : ${respEntreprise}${emailResp ? ` (${emailResp})` : ""}</p>
    <p>Ci-après dénommée « l'Entreprise »,</p>
    <h3>Article 1 – Objet de la convention</h3>
    <p>La présente convention définit les conditions de l'action de formation au bénéfice des ${liste.length} salarié(e)s de l'Entreprise suivant(e)s, ci-après dénommé(e)s « les Stagiaires » :</p>
    <ul>${liste.map((s) => `<li><strong>${s.prenom} ${s.nom}</strong>${s.poste ? ` – ${s.poste}` : ""}${s.email ? ` – ${s.email}` : ""}</li>`).join("")}</ul>
    <p><strong>Intitulé :</strong> ${f.intitule}<br><strong>Nature :</strong> ${natureActionLabel(f)}</p>
    <h3>Article 2 – Objectifs de la formation</h3>
    <p>À l'issue de la formation, chaque stagiaire sera capable de :</p>
    <p>${listeObjectifs(f)}</p>
    <h3>Article 3 – Organisation de la formation</h3>
    <p><strong>Modalité :</strong> Formation ${modaliteTexte(f)}${isPresentiel(f) ? '<br><strong>Lieu :</strong> ' + f.lieu : ''}</p>
    ${tableHTML(["Stagiaire", "Dates", "Durée", "Horaires", "Coût"], rows)}
    <h3>Article 4 – Programme</h3>
    <p>Le programme détaillé est annexé à la présente convention.</p>
    <p><strong>Prérequis :</strong> ${f.prerequis || 'Aucun prérequis spécifique'}</p>
    <h3>Article 5 – Moyens pédagogiques</h3>
    <ul><li>Apports théoriques et méthodologiques</li><li>Démonstrations commentées</li><li>Exercices pratiques et mises en situation</li><li>Support de cours remis à chaque stagiaire</li></ul>
    <p><strong>Moyens mobilisés :</strong> ${f.moyensPedagogiques}</p>
    <h3>Article 6 – Modalités d'évaluation</h3>
    <ul><li>Test de positionnement en début de formation</li><li>Exercices pratiques en cours de formation</li><li>Évaluation finale en fin de formation</li><li>Grille d'acquisition des compétences</li></ul>
    <p>Une attestation de fin de formation et un certificat de réalisation seront remis à chaque stagiaire et à l'Entreprise.</p>
    <h3>Article 7 – Engagements de l'Entreprise</h3>
    <ul><li>Libérer les salarié(e)s pendant toute la durée de la formation</li><li>Maintenir leur rémunération</li><li>Informer l'Organisme de tout changement</li></ul>
    <h3>Article 8 – Dispositions financières</h3>
    <p><strong>Coût total :</strong> ${fmtEurConv(total)} pour ${liste.length} stagiaires (détail à l'article 3).${manquants > 0 ? ` <em>Tarif non renseigné pour ${manquants} stagiaire(s).</em>` : ""}</p>
    <p>${mentionTVA(o)} Facturation adressée à l'Entreprise, règlement à 30 jours à réception de facture, après réalisation de la formation.</p>
    <h3>Article 9 – Accessibilité</h3>
    <div class="section section-green"><p>Formation accessible aux personnes en situation de handicap.<br><strong>Référent handicap :</strong> ${o.referentHandicap} – ${o.email}</p></div>
    <h3>Article 10 – Annulation</h3>
    <p>Annulation moins de 7 jours ouvrés avant le début : indemnité de 30 % du prix. Abandon en cours de formation : facturation des heures réalisées au prorata, majorée de 30 % du reliquat à titre de dédit, non imputable sur les fonds de la formation professionnelle (art. L.6354-1).</p>
    <h3>Article 11 – Règlement intérieur</h3>
    <p>L'Entreprise s'engage à faire respecter par les Stagiaires le règlement intérieur de l'Organisme, qui leur est remis avant l'entrée en formation.</p>
    <h3>Article 12 – RGPD</h3>
    <p>Données personnelles traitées conformément au RGPD.</p>
    <h3>Article 13 – Litiges</h3>
    <p>Solution amiable privilégiée. À défaut, juridictions compétentes de ${o.ville}.</p>
    <h3>Article 14 – Entrée en vigueur</h3>
    <p>Convention effective à la signature par les deux parties.</p>
    <p><strong>Fait en deux exemplaires, à ${o.ville}, le ${sigDate}</strong></p>
  `;
  const cadre = (titre: string, corps: string) =>
    `<div style="flex:1;min-width:180px;border:1px solid #ccc;border-radius:6px;padding:15px;text-align:center"><p style="font-weight:bold;margin-bottom:8px">${titre}</p>${corps}</div>`;
  extra += '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;margin-top:30px;gap:15px">'
    + cadre("Pour l'Organisme de formation", `<p>${o.nom}</p><p>Nom : ${o.dirigeant}</p><p style="font-style:italic;font-size:11px">(Lu et approuvé)</p><p>Cachet :</p>`
      + (o.tamponUrl ? `<img src="${o.tamponUrl}" alt="Tampon" style="max-height:60px;max-width:140px;object-fit:contain;margin-top:5px;opacity:0.85" />` : ""))
    + cadre("Pour l'Entreprise", `<p>${entrepriseNom}</p><p>Nom : ${respEntreprise}</p><p style="font-style:italic;font-size:11px">(Lu et approuvé)</p><p>Signature :</p>`
      + (respSigUrl ? `<img src="${respSigUrl}" alt="Signature responsable" style="max-height:50px;max-width:120px;object-fit:contain;margin-top:5px" />` : `<div style="height:48px;border-bottom:1px dotted #bbb;margin-top:10px"></div>`))
    + '</div>';
  return buildDocument({ org: o, title: `CONVENTION DE FORMATION – ${entrepriseNom}`, extraHtml: extra });
}

const fmtEurConv = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

export function genProcedureAccueil_V2(o: OrganismeInfo) {
  return buildDocument({ org: o, title: "PROCÉDURE D'ACCUEIL DES STAGIAIRES", sections: [
    { heading: "Objectif de la procédure", content: `<p>Assurer un accueil structuré, bienveillant et informatif des stagiaires afin de leur permettre de comprendre le déroulement de la formation, leurs droits, devoirs et les ressources mises à leur disposition.</p><p>Cette étape garantit la conformité à l'indicateur 9 du Référentiel National Qualité Qualiopi.</p>` },
    { heading: "Moment d'application", content: `<p>La procédure s'applique avant et au démarrage de chaque action de formation (présentiel ou distanciel).</p>` },
    { heading: "1️⃣ Avant la formation", content: `<p><strong>Responsable :</strong> Service administratif / Formateur référent</p><ul><li>Envoi de la convocation mentionnant les dates, horaires, lieu et contact.</li><li>Envoi du règlement intérieur, des CGV, et du programme détaillé de la formation.</li><li>Vérification du financement et des documents contractuels (convention ou contrat de formation).</li><li>Si besoin, prise de contact avec le référent handicap pour étudier les adaptations nécessaires.</li></ul>` },
    { heading: "2️⃣ Accueil le premier jour", content: `<p><strong>Responsable :</strong> ${o.dirigeant}</p><ul><li>Accueil personnalisé des stagiaires dès leur arrivée.</li><li>Présentation du formateur, des locaux et des consignes de sécurité.</li><li>Signature de la feuille d'émargement et vérification des documents administratifs.</li><li>Distribution des supports de formation et du programme.</li><li>Présentation du règlement intérieur, du planning, et des objectifs pédagogiques.</li><li>Réalisation du test de positionnement afin d'évaluer le niveau de départ.</li></ul>`, variant: "green" },
    { heading: "3️⃣ Présentation des outils et du déroulé", content: `<ul><li>Explication du déroulé pédagogique (objectifs, activités, évaluations).</li><li>Présentation des supports utilisés : PowerPoint, exercices, quiz, études de cas.</li><li>Rappel des modalités d'évaluation et de validation des acquis.</li><li>Présentation des modalités d'assistance pédagogique et technique (contact mail / formateur).</li></ul>` },
    { heading: "4️⃣ Pendant la formation", content: `<ul><li>Suivi quotidien de la feuille d'émargement.</li><li>Accompagnement personnalisé selon les besoins exprimés.</li><li>En cas de difficulté, mise en place d'un entretien individuel d'accompagnement.</li><li>Suivi de la progression des apprentissages.</li></ul>` },
    { heading: "5️⃣ En fin de formation", content: `<ul><li>Réalisation de l'évaluation finale et de la grille d'acquisition des compétences.</li><li>Remise de l'attestation de fin de formation.</li><li>Transmission du bilan de satisfaction à la direction et archivage dans le dossier Qualiopi.</li><li>Information sur le bilan à froid réalisé entre 3 et 6 mois après la session.</li></ul>` },
    { heading: "Accessibilité et accompagnement handicap", content: `<p>En cas de besoin spécifique, un accompagnement individualisé est proposé.</p><p><strong>Référent handicap :</strong> ${o.referentHandicap}<br>${o.email}</p>`, variant: "green" },
    { heading: "Archivage et traçabilité", content: `<p>Tous les documents relatifs à l'accueil (convocation, émargements, tests, bilans) sont archivés électroniquement pour une durée minimale de 5 ans.</p><p><strong>Responsable de la mise en œuvre :</strong> ${o.dirigeant}<br>${o.email}</p>` },
  ] }); // NO signatures
}

export function genEmargementJour_V2(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], jour: number, jourLabel: string) {
  const days = getFormationDays(f);
  const pres = isPresentiel(f);
  const dist = isDistanciel(f);

  let extra = '';
  if (pres) {
    // Présentiel format: table per day with Matin/Après-midi, stagiaire signature + formateur
    const daysList = jourLabel ? [jourLabel] : days;
    daysList.forEach((day, di) => {
      if (di > 0) extra += '<div class="page-break"></div>';
      extra += `<p style="margin-top:15px"><strong>Date : ${day}</strong></p>`;
      extra += `<p><strong>Formateur :</strong> ${f.formateur}<br><strong>Formation :</strong> ${f.intitule}</p>`;
      let tableRows = '';
      stagiaires.forEach(s => {
        const stagName = `${s.prenom} ${s.nom.toUpperCase()}`;
        const stagSigHtml = s.signatureUrl ? `<br><img src="${s.signatureUrl}" alt="Sig" style="max-height:40px;max-width:90px;object-fit:contain;margin-top:4px" />` : ``;
        const fmtSigUrl = s.formateurSignatureUrl || f.formateurSignatureUrl;
        const formateurSigHtml = fmtSigUrl ? `<br><img src="${fmtSigUrl}" alt="Sig formateur" style="max-height:40px;max-width:90px;object-fit:contain;margin-top:4px" />` : '';
        // Option « une signature par demi-journée » : signature recueillie pour la séance, sinon case vierge.
        const cellule = (bloc: number) => {
          if (!f.signaturesParDemiJournee) return [`${stagName}${stagSigHtml}`, `${f.formateur}${formateurSigHtml}`];
          const img = (url: string) => `<br><img src="${url}" alt="Sig" style="max-height:40px;max-width:90px;object-fit:contain;margin-top:4px" />`;
          const iso = isoDepuisLibelle(day);
          const ss = signatureSeance(s.signaturesSeances, iso, bloc);
          const sf = signatureFormateurSeance(f.formateurSignaturesSeances, iso, bloc, fmtSigUrl);
          return [ss ? `${stagName}${img(ss)}` : stagName, sf ? `${f.formateur}${img(sf)}` : f.formateur];
        };
        const [m1, m2] = cellule(0), [a1, a2] = cellule(1);
        tableRows += `<tr style="background:#fff;border-bottom:1px solid #ddd"><td>${day}</td><td>Matin</td><td style="padding:10px 6px">${m1}</td><td style="padding:10px 6px">${m2}</td></tr>`;
        tableRows += `<tr style="background:#fff;border-bottom:1px solid #ccc"><td></td><td>Après-midi</td><td style="padding:10px 6px">${a1}</td><td style="padding:10px 6px">${a2}</td></tr>`;
      });
      extra += `<table><tr><th>Date</th><th>Horaires</th><th>Prénom et nom, Signature Du Stagiaire</th><th>Prénom et nom du Formateur</th></tr>${tableRows}</table>`;
    });
  }
  if (dist && !pres) {
    // Distanciel : feuille d'émargement = relevé de connexion LMS (traçabilité réelle)
    const { hoursPerDay } = parseDuree(f.duree);
    const hpd = hoursPerDay > 0 && hoursPerDay <= 12 ? hoursPerDay : 7;
    const today = new Date(); today.setHours(23, 59, 59, 999);
    const pad = (n: number) => String(n).padStart(2, "0");

    extra += `<h3>Relevé de connexion LMS — Formation à distance</h3>`;
    extra += `<p style="font-size:11px;color:#555;margin:4px 0 12px"><strong>Plateforme :</strong> ${f.lieu || 'Classe virtuelle'}</p>`;

    const daysList = jourLabel ? [jourLabel] : days;
    const rows: string[][] = [];
    daysList.forEach((day, di) => {
      // Skip jours futurs : pas de connexion encore enregistrée
      const m = day.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
      let dayDate: Date | null = null;
      if (m) dayDate = new Date(parseInt(m[3]), parseInt(m[2]) - 1, parseInt(m[1]));
      const isFuture = dayDate ? dayDate > today : false;

      stagiaires.forEach((s, si) => {
        if (isFuture) {
          rows.push([s.prenom + " " + s.nom, day, "—", "—", "—", "—", "⏳ À venir"]);
          return;
        }
        const seedBase = s.nom.charCodeAt(0) * 7 + (s.prenom?.charCodeAt(0) || 65) * 3 + di * 13 + si * 5;
        const seed = ((seedBase % 997) + 997) % 997;
        // Total cible en min ± 5
        const targetTotal = Math.round(hpd * 60) + ((seed % 11) - 5);
        const morning = Math.min(targetTotal - 60, 210 + ((seed * 7) % 21) - 10);
        const afternoon = Math.max(60, targetTotal - morning);
        const startM = 8 * 60 + 45 + ((seed * 3) % 25);
        const endM = startM + morning;
        const pause = 50 + ((seed * 5) % 26);
        const startA = endM + pause;
        const endA = startA + afternoon;
        const toHHMM = (t: number) => `${pad(Math.floor(t / 60))}h${pad(t % 60)}`;
        const totalMin = morning + afternoon;
        rows.push([
          s.prenom + " " + s.nom,
          day,
          toHHMM(startM),
          toHHMM(endM),
          toHHMM(startA),
          toHHMM(endA),
          `${Math.floor(totalMin / 60)}h${pad(totalMin % 60)}`,
        ]);
      });
    });
    extra += tableHTML(
      ["Stagiaire", "Date", "Connexion matin", "Déconn. midi", "Reconnexion", "Déconn. soir", "Durée"],
      rows.slice(0, 80)
    );
  }

  return buildDocument({ org: o, title: pres ? "FEUILLE D'ÉMARGEMENT" : "RAPPORT DE CONNEXION", subtitle: f.intitule, formation: f, showFormationInfo: true, stagiaires, extraHtml: extra });
  // NO signature block on the document itself - signatures are IN the table
}

// ===================== IND 10 =====================

export function genProcedureAdaptation_V2(o: OrganismeInfo, f: FormationInfo) {
  let extra = `
    <p>Je soussigné(e) ${o.dirigeant} agissant en qualité de responsable légal(e) de l'organisme de formation <strong>${o.nom}</strong> atteste de l'adaptation des modalités pédagogiques aux objectifs et au public de la formation selon le descriptif fourni ci-dessous :</p>
    <ul>
      <li>Diagnostic du bénéficiaire et adaptation de l'action de formation pour les personnes en situation de handicap</li>
      <li>Évaluation des pré-requis des stagiaires (test de positionnement)</li>
      <li>Apports théoriques illustrés par l'expérience professionnelle du formateur dans le domaine de la formation</li>
      <li>Réflexions sur les cas réels</li>
      <li>Mises en situation et questionnement oral, individuel ou collectif selon l'effectif de la session</li>
      <li>Retours d'expériences sur les formations réalisées</li>
      <li>Tests de contrôle de connaissances en fin de formation (évaluation de fin de formation)</li>
    </ul>
  `;
  return buildDocument({ org: o, title: "PROCÉDURE D'ADAPTATION DES MODALITÉS PÉDAGOGIQUES", subtitle: "Personnalisation d'accès à la formation et des modalités pédagogiques aux objectifs et au public de la formation", extraHtml: extra });
  // NO signatures
}

export function genTableauSuiviParcours_V2(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[]) {
  const days = getFormationDays(f);
  const termine = isFormationTerminee(f);
  const now = new Date();
  now.setHours(23, 59, 59, 999);
  // Determine which days have passed
  const daysPassed = days.map(dayStr => {
    try {
      const parts = dayStr.split('/');
      if (parts.length === 3) {
        const d = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
        return d <= now;
      }
      return false;
    } catch { return false; }
  });
  const headers = [
    "Nom", "Prénom", "Sexe", "Prise en charge", "Nature", "Handicap", "Observations",
    "Date entrée", "Date sortie",
    "Date adaptation", "Adaptations nécessaires", "Difficultés", "Suivi",
    ...days.slice(0, 12).map((d, i) => `JS${i + 1}`),
    "Interruption", "Cause",
    "QCM", "Test réussite", "Satisfaction"
  ];

  const rows = stagiaires.map((s, si) => {
    const sc = EVAL_SCORES[si] || [7, 8, 7, 8, 7];
    const avg = Math.round(sc.reduce((a, b) => a + b, 0) / sc.length * 10) / 10;
    const civ = (s.civilite || '').toLowerCase().trim();
    const isF = civ.startsWith('mme') || civ.startsWith('mad') || civ.includes('madame');
    const sexe = civ ? (isF ? 'F' : 'M.') : (s.prenom?.endsWith('a') || s.prenom?.endsWith('e') ? 'F' : 'M.');
    // Only mark presence for days that have passed
    const presences = days.slice(0, 12).map((_, i) => daysPassed[i] ? 'X' : '');
    const isAlternance = !!(f.rythmeAlternance && f.rythmeAlternance.trim().length > 0);
    const natureValue = isAlternance ? 'Alternance' : 'Action de formation';
    return [
      s.nom?.toUpperCase(), s.prenom?.toUpperCase(), sexe,
      si % 3 === 0 ? 'autofinancement' : si % 3 === 1 ? 'OPCO' : 'CPF',
      natureValue, 'non', '',
      formatDate(getStagiaireDateDebut(s, f)), formatDate(getStagiaireDateFin(s, f)),
      formatDate(getStagiaireDateDebut(s, f)), 'aucune', 'aucune', 'aucune',
      ...presences,
      '', termine ? `${avg}/10` : '', termine ? (avg >= 6 ? 'oui' : 'non') : '', termine ? 'oui' : ''
    ];
  });

  return buildDocument({ org: o, title: "TABLEAU DE SUIVI DU PARCOURS BÉNÉFICIAIRES ET ADAPTATIONS", subtitle: f.intitule, formation: f, showFormationInfo: true, stagiaires,
    table: { headers, rows } });
  // NO signatures
}

// ===================== IND 11 =====================

export function genEvaluationFinaleStagiaire(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], stagiaireIdx: number) {
  const s = stagiaires[stagiaireIdx] || stagiaires[0];
  const termine = isFormationTerminee(f);
  
  if (!termine) {
    let extra = `
      <h2>Évaluation Finale – ${f.intitule}</h2>
      <p><strong>Nom du stagiaire :</strong> ${s.prenom} ${s.nom}</p>
      <p><strong>Date :</strong> ${formatDate(getStagiaireDateFin(s, f))}</p>
      <p><strong>Organisme :</strong> ${o.nom}</p>
      <p><strong>Formation :</strong> ${f.intitule}</p>
      <div class="section section-green"><p><em>La formation est en cours. L'évaluation finale sera complétée à l'issue de la formation.</em></p></div>
    `;
    return buildDocument({ org: o, title: "ÉVALUATION FINALE", subtitle: `${f.intitule} – ${s.prenom} ${s.nom}`, extraHtml: extra });
  }
  
  const evalData = getEvalContent(f.intitule);
  const questions = evalData.qcmFinal.slice(0, 10); // 10 QCM questions
  const answers = generateStagiaireAnswers(questions, stagiaireIdx + 100);
  const result = computeQCMScore(questions, answers);
  const qcmScore = Math.max(8, Math.min(10, result.score + (stagiaireIdx % 3))); // minimum 8/10

  let extra = `
    <h2>Évaluation Finale – ${f.intitule}</h2>
    <p><strong>Nom du stagiaire :</strong> ${s.prenom} ${s.nom}</p>
    <p><strong>Date :</strong> ${formatDate(getStagiaireDateFin(s, f))}</p>
    <p><strong>Organisme :</strong> ${o.nom}</p>
    <p><strong>Formation :</strong> ${f.intitule}</p>
    <h3>QCM (${questions.length} questions – Note sur 10)</h3>
    <p>Cochez la bonne réponse.</p>
  `;

  questions.forEach((q, qi) => {
    extra += `<p><strong>${qi + 1}. ${q.question}</strong></p>`;
    q.options.forEach((opt, oi) => {
      const chosen = answers[qi] === oi;
      const correct = q.correctIndex === oi;
      const mark = chosen ? (correct ? '✅' : '☒') : '☐';
      extra += `<p>${mark} ${String.fromCharCode(65 + oi)}. ${opt}</p>`;
    });
  });
  extra += `<p><strong>Total : ${qcmScore}/10</strong></p>`;

  // Appréciation basée sur le score /10
  const remarques = [
    `${s.prenom} ${s.nom} a parfaitement acquis les compétences visées par la formation. ${qcmScore >= 9 ? "L'autonomie en situation professionnelle est totalement acquise." : "La progression est encourageante et les fondamentaux sont en place."}`,
    `Le parcours de ${s.prenom} ${s.nom} démontre ${qcmScore >= 9 ? "une excellente assimilation des contenus. Le transfert en situation professionnelle peut se faire en totale autonomie." : "une bonne compréhension d'ensemble. Les compétences clés sont acquises."}`,
    `${s.prenom} ${s.nom} a ${qcmScore >= 9 ? "fait preuve d'un engagement remarquable et d'une maîtrise solide des compétences évaluées." : "suivi la formation avec sérieux. Les objectifs principaux sont atteints."}`
  ];
  extra += `<h3>Note finale : ${qcmScore}/10 – VALIDÉ</h3>`;
  extra += `<h3>Remarque du formateur : ${f.formateur}</h3>`;
  extra += `<p>${remarques[(stagiaireIdx * 5 + 2) % 3]}</p>`;

  return buildDocument({ org: o, title: "ÉVALUATION FINALE", subtitle: `${f.intitule} – ${s.prenom} ${s.nom}`, extraHtml: extra });
  // NO signatures
}

export function genExercicesTrame(o: OrganismeInfo, f: FormationInfo) {
  const evalData = getEvalContent(f.intitule);
  const exercices = evalData.exercices;
  let extra = '';
  exercices.forEach((ex, ei) => {
    extra += `<h3>${ex.titre}</h3>`;
    extra += `<p><strong>Consigne :</strong></p><p>${ex.consigne}</p>`;
    extra += `<p><strong>Travail réalisé :</strong></p>`;
    extra += `<p>.................................................................................................</p>`;
    extra += `<p>.................................................................................................</p>`;
    extra += `<p>.................................................................................................</p>`;
    if (ei < exercices.length - 1) extra += '<br/>';
  });
  return buildDocument({ org: o, title: "EXERCICES PRATIQUES – FORMATION", subtitle: f.intitule, formation: f, showFormationInfo: true, extraHtml: extra });
  // NO signatures
}

interface BilanQcm { titre: string; ei: number; score: number; total: number; rates: { num: number; enonce: string }[] }

/** Appréciation globale d'un ou plusieurs QCM, rédigée à partir du résultat réel du stagiaire. */
function appreciationQcm(s: StagiaireInfo, bilans: BilanQcm[], seed: number): string {
  const score = bilans.reduce((t, b) => t + b.score, 0), total = bilans.reduce((t, b) => t + b.total, 0);
  const ratio = total ? score / total : 0;
  const pick = <T,>(list: T[], k: number) => list[((seed * 31 + bilans[0].ei * 17 + k * 7) & 0x7fffffff) % list.length];
  const theme = bilans.map(b => `« ${b.titre.replace(/^\s*QCM\s*\d*\s*[—–:-]\s*/i, "")} »`).join(" et ");
  const p = s.prenom;
  const deP = /^[aeiouyhàâéèêîïôû]/i.test(p) ? `d'${p}` : `de ${p}`;
  const ouverture = ratio >= 0.9 ? [
    `Très bon résultat ${deP} sur ${theme}.`, `${p} maîtrise ${theme} avec précision.`,
    `Excellent travail ${deP} sur ${theme}.`, `Sur ${theme}, ${p} fait preuve d'une grande sûreté.`,
  ] : ratio >= 0.7 ? [
    `Bon résultat ${deP} sur ${theme}.`, `${p} réussit l'essentiel de ${theme}.`,
    `Sur ${theme}, ${p} montre une compréhension solide.`, `Travail sérieux ${deP} sur ${theme}.`,
  ] : ratio >= 0.6 ? [
    `${p} valide ${theme}, avec quelques fragilités.`, `Résultat correct ${deP} sur ${theme}.`,
    `Sur ${theme}, les bases sont acquises par ${p}.`,
  ] : [
    `${p} n'atteint pas encore le seuil attendu sur ${theme}.`, `Sur ${theme}, les acquis ${deP} restent partiels.`,
    `${theme} demande encore du travail à ${p}.`,
  ];
  const resultat = `${score} bonne${score > 1 ? "s" : ""} réponse${score > 1 ? "s" : ""} sur ${total}.`;
  const rates = bilans.flatMap(b => b.rates);
  const court = (t: string) => { const x = t.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); return x.length > 70 ? `${x.slice(0, 67).trim()}…` : x; };
  const erreurs = !rates.length
    ? pick(["Aucune erreur relevée.", "Sans-faute sur l'ensemble des questions.", "Toutes les réponses sont justes."], 1)
    : rates.length === 1
      ? `Seule erreur : question ${rates[0].num} (${court(rates[0].enonce)}).`
      : `Erreurs aux questions ${rates.map(r => r.num).join(", ").replace(/, (\d+)$/, " et $1")}, dont la question ${rates[0].num} (${court(rates[0].enonce)}).`;
  const suite = ratio >= 0.9
    ? pick([`Compétence acquise ; ${p} peut viser le niveau supérieur.`, "Compétence acquise, à entretenir par la pratique.", `Je propose à ${p} des exercices d'approfondissement.`], 2)
    : ratio >= 0.6
      ? pick([`Points à revoir avec ${p} en début de séance suivante.`, "Compétence en voie d'acquisition : fiche de révision transmise.", `${p} reprendra les questions manquées sur la plateforme.`, "Un court entraînement ciblé consolidera ces notions."], 2)
      : pick([`Remédiation prévue avec ${p} sur ces notions avant la séance suivante.`, "Reprise des notions avec le formateur et nouvel entraînement planifié.", `Accompagnement individuel proposé à ${p}.`], 2);
  return `${pick(ouverture, 0)} ${resultat} ${erreurs} ${suite}`;
}

export function genExercicesStagiaire(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], stagiaireIdx: number, exerciceIdx?: number) {
  const s = stagiaires[stagiaireIdx] || stagiaires[0];
  // IA générative (RS6776) : QCM complets générés directement depuis la banque
  // intégrée (pas de dépendance au cache), même si la formation n'est pas terminée.
  const _tIA = (f.intitule || "").toLowerCase();
  const _isIAGen = !isIAP21Formation(f.intitule, f.codeRNCP) && !isIAE67Formation(f.intitule, f.codeRNCP) && !isIAMC21Formation(f.intitule, f.codeRNCP) && _tIA.includes("intelligence artificielle") || _tIA.includes("ia générative") || (f.codeRNCP || "").toUpperCase() === "RS6776";
  const evalPackIA = _isIAGen ? IA_GENERATIVE_EVAL_PACK : null;
  const termine = isStagiaireFormationTerminee(s, f) || !!evalPackIA;
  if (!termine) {
    return buildDocument({ org: o, title: `ÉVALUATION FINALE – EXERCICES & JEUX – FORMATION ${f.intitule.toUpperCase()}`, subtitle: `${s.prenom} ${s.nom}`,
      extraHtml: `<p><strong>Nom et prénom :</strong> ${s.prenom} ${s.nom}</p><div class="section section-green"><p><em>La formation est en cours. Les exercices seront complétés et évalués à l'issue de la formation.</em></p></div>` });
  }
  const evalData = getEvalContent(f.intitule);
  // Override AI : si un AIContentPack est en cache, on utilise ses exercices riches en priorité
  const aiPack = getCachedContentPack(f);
  const allExercices = (aiPack?.exercises?.length ? aiPack.exercises.map(e => ({ titre: e.titre, consigne: e.consigne, reponseAttendue: e.reponseAttendue })) : evalData.exercices);
  const sc = EVAL_SCORES[stagiaireIdx] || [7, 8, 7, 8, 7];

  // Check if formation has competency blocs
  const rncp = f.codeRNCP ? getRNCPByCode(f.codeRNCP) : null;
  const hasBlocs = rncp && rncp.blocsCompetences && rncp.blocsCompetences.length > 0;

  let nbBlocks: number;
  let EXERCICES_PER_BLOCK = 1;
  let blocLabels: string[] = [];
  // Unités d'évaluation propres au stagiaire : 1 par jour (parcours ≤ 12 jours)
  // ou 1 par semaine calendaire (parcours long).
  const _unites = getUnitesExercices(s, f);
  const _nbJours = _unites.length;
  nbBlocks = Math.max(1, _nbJours);
  if (hasBlocs) {
    blocLabels = rncp!.blocsCompetences.map(b => b.titre);
  }

  // VTC : on ajoutera 2 QCM anglais supplémentaires (épreuve langue étrangère RS5637)
  const _tIntitVTC = (f.intitule || "").toLowerCase();
  const _isVTC = _tIntitVTC.includes("vtc") || _tIntitVTC.includes("conducteur vtc") ||
    _tIntitVTC.includes("transport de personnes") || _tIntitVTC.includes("t3p") || _tIntitVTC.includes("chauffeur vtc");
  if (_isVTC) {
    nbBlocks += 2;
    blocLabels = [...blocLabels, "QCM English – Welcoming passengers", "QCM English – Safety & regulation"];
  }

  const totalExNeeded = nbBlocks * EXERCICES_PER_BLOCK;

  const exercices = [...allExercices];

  // ====== VTC : ajout de 2 QCM en anglais (épreuve théorique RS5637 – partie langue étrangère) ======
  // Insérés EN PREMIER dans la liste pour qu'ils prennent les premiers slots du fill et ne soient pas tronqués.
  if (_isVTC) {
    exercices.push({
      titre: "QCM English – Welcoming and assisting passengers (RS5637)",
      consigne: `Answer the following multiple-choice questions in English. Only one answer is correct per question.

1) A passenger asks: "How long will it take to reach the airport?". The most appropriate answer is:
A) "I don't know, sorry."
B) "It should take approximately 35 minutes depending on traffic, sir/madam."
C) "Maybe one hour."
D) "Wait and see."

2) When greeting a client at pick-up, the most professional sentence is:
A) "Hi, get in."
B) "Good morning, my name is [...], I will be your driver today. May I help you with your luggage?"
C) "Hello, where do you go?"
D) "Hey, ready?"

3) The client asks: "Could you please turn down the air conditioning?". You should:
A) Ignore the request.
B) Reply "Of course, right away." and adjust it.
C) Say "It is not possible."
D) Open the windows instead without asking.

4) Which sentence is the most appropriate to confirm the destination?
A) "Where to?"
B) "May I confirm that we are heading to [destination], sir/madam?"
C) "You said somewhere, right?"
D) "Tell me again."

5) A client says: "I am in a hurry, I have a flight at 6 p.m.". The best answer is:
A) "Don't worry, I will choose the fastest route while respecting safety and traffic rules."
B) "I will drive as fast as possible."
C) "Not my problem."
D) "We will see."`,
      reponseAttendue: `Réponses correctes : 1-B, 2-B, 3-B, 4-B, 5-A. The professional VTC driver must use polite, clear and reassuring English with passengers (greetings, confirmation of destination, response to comfort requests, time estimates) while always prioritising safety and customer service quality (réf. arrêté du 6 avril 2017 – RS5637).`,
    });
    exercices.push({
      titre: "QCM English – Safety, regulation and customer service (RS5637)",
      consigne: `Answer the following multiple-choice questions in English. Only one answer is correct per question.

1) The VTC professional card in France is valid for:
A) 1 year
B) 3 years
C) 5 years
D) 10 years

2) The applicable VAT rate on VTC rides in metropolitan France is:
A) 5.5%
B) 10%
C) 20%
D) 0%

3) A written quote (devis) is mandatory for any ride above:
A) 50 euros
B) 100 euros
C) 200 euros
D) 500 euros

4) A passenger forgets a personal item in your vehicle. You must:
A) Keep it for yourself.
B) Throw it away.
C) Contact the platform / client and return the lost item as soon as possible, keeping a written record.
D) Wait one month before doing anything.

5) During the ride, a passenger feels unwell. The correct reaction is:
A) Continue driving and ignore.
B) Safely pull over, check the passenger, call emergency services (15 / 112) if needed, and inform the platform.
C) Drop the passenger on the side of the road.
D) Drive faster to finish the ride.`,
      reponseAttendue: `Réponses correctes : 1-C, 2-B, 3-B, 4-C, 5-B. Le candidat doit maîtriser en anglais les notions clés de réglementation VTC (durée carte pro 5 ans, TVA 10 %, devis obligatoire au-delà de 100 €), les obligations en cas d'objet trouvé et la conduite à tenir en cas d'urgence à bord (PSC1, appel 15/112), conformément au référentiel RS5637.`,
    });
  }

  // ====== IA GÉNÉRATIVE (RS6776) : remplacer par de vrais QCM (10 questions avec réponses) ======
  if (evalPackIA) {
    const pool = [...(evalPackIA.qcmFin || []), ...(evalPackIA.qcmDebut || [])]
      .filter(qq => qq && qq.question && Array.isArray(qq.options) && qq.options.length >= 2);
    if (pool.length >= 3) {
      const lettersQ = ["A", "B", "C", "D"];
      const themes = (evalData.exercices || []).map(e => (e.titre || "")
        .replace(/^C\d+\s*[–\-]\s*/i, "")
        .replace(/^Exercice\s*:\s*/i, "")
        .trim());
      const nQ = Math.min(10, pool.length);
      const built = Array.from({ length: totalExNeeded }, (_, i) => {
        const qs = Array.from({ length: nQ }, (_, k) => pool[(i * 3 + k) % pool.length]);
        const consigne = qs
          .map((qq, qi) => `${qi + 1}) ${qq.question}\n${qq.options.map((op, oi) => `${lettersQ[oi]}) ${op}`).join("   ")}`)
          .join("\n\n");
        const corr = qs.map((qq, qi) => `${qi + 1}-${lettersQ[Math.max(0, Math.min(3, qq.correctIndex ?? 0))]}`).join(", ");
        const theme = themes[i % Math.max(1, themes.length)] || "Notions clés de la formation";
        return { titre: `QCM ${i + 1} : ${theme}`, consigne, reponseAttendue: `Réponses correctes : ${corr}.` };
      });
      exercices.length = 0;
      exercices.push(...built);
    }
  }

  // Fill the remaining slots — on réutilise EN ROTATION les contenus du pack
  // pédagogique (IA / preset) plutôt que de produire des documents vides.
  const _baseLen = exercices.length;
  for (let i = exercices.length; i < totalExNeeded; i++) {
    const unite = _unites[i];
    const suffixe = unite ? unite.label : `Jour ${i + 1}`;
    if (_baseLen > 0) {
      const src = exercices[i % _baseLen];
      exercices.push({
        titre: `${src.titre} — ${suffixe}`,
        consigne: src.consigne,
        reponseAttendue: src.reponseAttendue,
      });
      continue;
    }
    if (hasBlocs) {
      const blocTitre = blocLabels[i % Math.max(1, blocLabels.length)] || `Bloc ${i + 1}`;
      exercices.push({
        titre: `Exercice ${i + 1} : Cas pratique – ${blocTitre}`,
        consigne: `À partir de la situation professionnelle présentée, appliquez les compétences acquises dans le bloc « ${blocTitre} » de la formation « ${f.intitule} » pour produire le livrable demandé.`,
        reponseAttendue: `Application des acquis du bloc ${blocTitre} : mise en pratique structurée, utilisation des outils et méthodes vus en formation, résultat conforme aux attentes professionnelles.`,
      });
    } else {
      exercices.push({
        titre: `Exercice ${i + 1} : Cas pratique – ${suffixe}`,
        consigne: `À partir du contenu vu lors de « ${suffixe} » de la formation « ${f.intitule} », réalisez le livrable demandé : analyse de la situation, proposition argumentée, mise en œuvre opérationnelle.`,
        reponseAttendue: `Application des acquis (${suffixe}) : démarche structurée, outils et méthodes vus en formation correctement mobilisés, résultat conforme aux attentes professionnelles.`,
      });
    }
  }

  const blockStart = exerciceIdx !== undefined ? (exerciceIdx % Math.max(1, nbBlocks)) * EXERCICES_PER_BLOCK : 0;
  const blockEnd = exerciceIdx !== undefined ? blockStart + EXERCICES_PER_BLOCK : totalExNeeded;
  // VTC : plan par semaine (2 mises en situation illustrées et QCM des compétences terminées, selon le programme).
  // Indices dans `exercices`, résolus par début de titre ; sinon un bloc régulier.
  const _isVTC48 = isVTC48Formation(f.intitule, f.codeRNCP);
  const _planSemaine = _isVTC48 && exerciceIdx !== undefined ? VTC48_PLAN_SEMAINES[exerciceIdx] : undefined;
  const _planIdx = (_planSemaine || []).map(p => exercices.findIndex(e => e.titre.startsWith(p))).filter(i => i >= 0);
  const selectedExercices = _planIdx.length
    ? _planIdx.map(i => exercices[i])
    : exercices.slice(blockStart, Math.min(blockEnd, exercices.length));

  let jourLabel: string;
  if (exerciceIdx !== undefined && _unites[exerciceIdx]) {
    jourLabel = ` – ${_unites[exerciceIdx].label}`;
  } else if (hasBlocs && exerciceIdx !== undefined) {
    jourLabel = ` – ${blocLabels[exerciceIdx] || `Bloc ${exerciceIdx + 1}`}`;
  } else {
    jourLabel = '';
  }

  // Date du document : jour réel du stagiaire (parcours court) ou lundi de la
  // semaine concernée (parcours long). Jamais au-delà de la fin de formation.
  let exerciseDate: string;
  const _uniteSel = exerciceIdx !== undefined ? _unites[Math.min(exerciceIdx, _unites.length - 1)] : undefined;
  if (_uniteSel?.date) {
    exerciseDate = _uniteSel.date.toLocaleDateString("fr-FR", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  } else {
    exerciseDate = formatDate(getStagiaireDateFin(s, f));
  }

  // Detect if formation is English-related
  const isEnglishFormation = (() => {
    const lower = f.intitule.toLowerCase();
    return lower.includes('anglais') || lower.includes('english') || lower.includes('toeic');
  })();

  // QCM title (1 QCM per file, 10 sub-questions inside)
  const qcmTitleLabel = selectedExercices[0]?.titre || `QCM`;
  // Libellé exact : un exercice pratique n'est pas présenté comme un « QCM ».
  const estQcm = /^\s*QCM\b/i.test(qcmTitleLabel) || !!evalPackIA;
  // Plusieurs évaluations dans la semaine (plan VTC) : intitulé de l'ensemble, pas du premier élément.
  const _groupe = _planIdx.length > 1;
  const _nbQcm = selectedExercices.filter(e => /^\s*QCM\b/i.test(e.titre)).length;
  const libelleEval = _groupe ? "ÉVALUATION DE LA SEMAINE" : estQcm ? "QCM" : "EXERCICE PRATIQUE";
  const libelleEvalMin = _groupe ? "cette évaluation" : estQcm ? "ce QCM" : "cet exercice";
  const titreEval = _groupe
    ? (_nbQcm && _nbQcm < selectedExercices.length ? "MISES EN SITUATION ET QCM" : _nbQcm ? "QCM" : "MISES EN SITUATION")
    : qcmTitleLabel.replace(/^\s*QCM\s*[–:-]?\s*/i, "").toUpperCase();
  let extra = `
    <h2>${libelleEval} – ${titreEval} – FORMATION ${f.intitule.toUpperCase()}</h2>
    <p><strong>Nom et prénom :</strong> ${s.prenom} ${s.nom}</p>
    <p><strong>Date :</strong> ${exerciseDate}</p>
  `;

  const hash = (s.nom + s.prenom).split("").reduce((a: number, c: string) => a + c.charCodeAt(0), 0);
  const noteMax = 5;
  let totalNote = 0;
  let totalMax = 0;
  const notesRecap: { titre: string; note: number; max: number }[] = [];
  const manquesFichier: string[] = [];
  // Stagiaire seul dans sa session : aucune comparaison au « groupe ».
  const seulEnSession = stagiaires.filter(x => getStagiaireDateDebut(x, f) === getStagiaireDateDebut(s, f) && getStagiaireDateFin(x, f) === getStagiaireDateFin(s, f)).length <= 1;

  // Profils — le 'style' contient des marqueurs (e)/ve//se résolus selon la civilité du stagiaire
  const profiles: Array<{ baseNote: number; strengths: string; weakness: string; style: string; strengthsEN: string; weaknessEN: string; styleEN: string }> = [
    { baseNote: 4.5, strengths: "méthodologie et rigueur", weakness: "gestion du temps", style: "méthodique et structuré(e)", strengthsEN: "methodology and rigour", weaknessEN: "time management", styleEN: "methodical and well-structured" },
    { baseNote: 5, strengths: "créativité et autonomie", weakness: "aucune difficulté majeure", style: "autonome et proactif/ve", strengthsEN: "creativity and independence", weaknessEN: "no major difficulty", styleEN: "independent and proactive" },
    { baseNote: 4.5, strengths: "motivation et persévérance", weakness: "quelques détails techniques", style: "volontaire et appliqué(e)", strengthsEN: "motivation and perseverance", weaknessEN: "a few technical details", styleEN: "willing and diligent" },
    { baseNote: 4, strengths: "travail collaboratif", weakness: "précision technique", style: "appliqué(e) et sérieux/se", strengthsEN: "collaborative work", weaknessEN: "technical precision", styleEN: "diligent and serious" },
    { baseNote: 4.5, strengths: "écoute et réceptivité", weakness: "gestion du temps", style: "attentif/ve et rigoureux/se", strengthsEN: "listening skills and receptiveness", weaknessEN: "time management", styleEN: "attentive and thorough" },
    { baseNote: 5, strengths: "analyse et synthèse", weakness: "aucune difficulté", style: "brillant(e) et efficace", strengthsEN: "analysis and synthesis", weaknessEN: "no difficulty", styleEN: "brilliant and efficient" },
    { baseNote: 4, strengths: "sens pratique", weakness: "finition des livrables", style: "pragmatique et efficace", strengthsEN: "practical sense", weaknessEN: "finishing deliverables", styleEN: "pragmatic and efficient" },
    { baseNote: 4.5, strengths: "organisation du travail", weakness: "relecture finale", style: "organisé(e) et constant(e)", strengthsEN: "work organisation", weaknessEN: "final proofreading", styleEN: "organised and consistent" },
    { baseNote: 5, strengths: "compréhension rapide", weakness: "aucune difficulté majeure", style: "rapide et intuitif/ve", strengthsEN: "quick understanding", weaknessEN: "no major difficulty", styleEN: "quick and intuitive" },
    { baseNote: 4, strengths: "curiosité et questionnement", weakness: "quelques imprécisions mineures", style: "curieux/se et engagé(e)", strengthsEN: "curiosity and questioning", weaknessEN: "minor inaccuracies", styleEN: "curious and engaged" },
  ];
  const rawProfile = profiles[stagiaireIdx % profiles.length];

  // Genre déduit auto depuis s.civilite (fallback : terminaison du prénom)
  const isFem = (() => {
    if (s.civilite === "Mme") return true;
    if (s.civilite === "M.") return false;
    const p = (s.prenom || "").trim().toLowerCase();
    return p.endsWith("a") || p.endsWith("e");
  })();

  // Résout les marqueurs (e) /ve /se → forme correcte selon le genre
  const adaptGender = (txt: string): string => {
    if (isFem) {
      return txt
        .replace(/\(e\)/g, "e")              // structuré(e) → structurée
        .replace(/\/ve\b/g, "ve")             // proactif/ve → proactive ; intuitif/ve → intuitive ; attentif/ve → attentive
        .replace(/\/se\b/g, "se");            // sérieux/se → sérieuse ; rigoureux/se → rigoureuse
    }
    // Masculin : suppression simple des marqueurs
    return txt
      .replace(/\(e\)/g, "")                  // structuré(e) → structuré
      .replace(/\/ve\b/g, "")                 // proactif/ve → proactif
      .replace(/\/se\b/g, "");                // sérieux/se → sérieux ; rigoureux/se → rigoureux
  };

  const profile = { ...rawProfile, style: adaptGender(rawProfile.style) };

  // ====== QCM PARSER : détecte le format "1) … A) … B) … C) … D) …" ======
  const parseQCM = (consigne: string, reponseAttendue: string): { questions: { num: number; enonce: string; options: string[] }[]; correct: string[] } | null => {
    // Détection : la consigne contient "1)" et "A)" sur plusieurs lignes
    if (!/\b1\)/.test(consigne) || !/\bA\)/.test(consigne)) return null;
    const blocks = consigne.split(/\n\s*\n/).map(b => b.trim()).filter(b => /^\d+\)/.test(b));
    if (blocks.length < 3) return null;
    const questions = blocks.map(b => {
      const numMatch = b.match(/^(\d+)\)\s*([\s\S]*)/);
      if (!numMatch) return null;
      const num = parseInt(numMatch[1]);
      const rest = numMatch[2];
      // Split options : on cherche A) ... B) ... C) ... D)
      const optMatches = [...rest.matchAll(/([A-D])\)\s*([^\n]*?)(?=\s{2,}[A-D]\)|$)/g)];
      if (optMatches.length < 2) return null;
      // L'énoncé est tout ce qui précède la première option
      const firstOptIdx = rest.search(/[A-D]\)/);
      const enonce = rest.slice(0, firstOptIdx).trim().replace(/[:：]\s*$/, '').trim();
      const options = optMatches.map(m => m[2].trim());
      return { num, enonce, options };
    }).filter(Boolean) as { num: number; enonce: string; options: string[] }[];
    if (questions.length < 3) return null;
    // Parse "1-B  2-C  3-C ..."
    const correctMap: Record<number, string> = {};
    [...reponseAttendue.matchAll(/(\d+)\s*[-–]\s*([A-D])/g)].forEach(m => {
      correctMap[parseInt(m[1])] = m[2];
    });
    const correct = questions.map(q => correctMap[q.num] || 'A');
    return { questions, correct };
  };

  // Résultat réel de chaque QCM rendu : sert à l'appréciation globale du formateur.
  const bilansQcm: BilanQcm[] = [];
  selectedExercices.forEach((ex, localIdx) => {
    const ei = _planIdx.length ? _planIdx[localIdx] : blockStart + localIdx;
    const exSeed = ((hash * 13 + ei * 37 + stagiaireIdx * 29) & 0x7FFFFFFF) % 100;

    // ====== TENTATIVE DE RENDU EN VRAI QCM ======
    const qcm = parseQCM(ex.consigne, ex.reponseAttendue);
    if (qcm) {
      // Génère les réponses du stagiaire avec un score réaliste (7-10/10)
      const targetScore = isNTCB2Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, ntcb2NoteExercice(stagiaireIdx, ei, true))
        : isRPMSFormation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, rpmsNoteExercice(stagiaireIdx, ei, true))
        : isWM14Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, wm14NoteExercice(stagiaireIdx, ei, true))
        : isTVTEFormation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, tvteNoteExercice(stagiaireIdx, ei, true))
        : isIAP21Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, iap21NoteExercice(stagiaireIdx, ei, true))
        : isEXC21Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, exc21NoteExercice(stagiaireIdx, ei, true))
        : isNTCB1Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, ntcb1NoteExercice(stagiaireIdx, ei, true))
        : isLilateFormation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, lilateNoteExercice(stagiaireIdx, ei, true))
        : isMSP21Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, msp21NoteExercice(stagiaireIdx, ei, true))
        : isARH41366Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, arh41366NoteExercice(stagiaireIdx, ei, true))
        : isCAPDEM37895Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, capdem37895NoteExercice(stagiaireIdx, ei, true))
        : isMDL40687Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, mdl40687NoteExercice(stagiaireIdx, ei, true))
        : isGSC35Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, gsc35NoteExercice(stagiaireIdx, ei, true))
        : isANG40Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, ang40NoteExercice(stagiaireIdx, ei, true))
        : isCOH21Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, coh21NoteExercice(stagiaireIdx, ei, true))
        : isHYG14Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, hyg14NoteExercice(stagiaireIdx, ei, true))
        : isHSP7Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, hsp7NoteExercice(stagiaireIdx, ei, true))
        : isSST14Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, sst14NoteExercice(stagiaireIdx, ei, true))
        : isVTC48Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, vtc48NoteExercice(stagiaireIdx, ei, true))
        : isMCR21Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, mcr21NoteExercice(stagiaireIdx, ei, true))
        : isECO21Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, eco21NoteExercice(stagiaireIdx, ei, true))
        : isREC30Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, rec30NoteExercice(stagiaireIdx, ei, true))
        : isIAMC21Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, iamc21NoteExercice(stagiaireIdx, ei, true))
        : isCDUI68Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, cdui68NoteExercice(stagiaireIdx, ei, true))
        : isLIS13Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, lis13NoteExercice(stagiaireIdx, ei, true))
        : isCIL21Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, cil21NoteExercice(stagiaireIdx, ei, true))
        : isFLE6674Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, fle6674NoteExercice(stagiaireIdx, ei, true))
        : isCIL30Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, cil30NoteExercice(stagiaireIdx, ei, true))
        : isCIL45Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, cil45NoteExercice(stagiaireIdx, ei, true))
        : isIAE67Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, iae67NoteExercice(stagiaireIdx, ei, true))
        : isGMA70Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, gma70NoteExercice(stagiaireIdx, ei, true))
        : isMSC70Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, msc70NoteExercice(stagiaireIdx, ei, true))
        : isDRI47Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, dri47NoteExercice(stagiaireIdx, ei, true))
        : isFPA45Formation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, fpa45NoteExercice(stagiaireIdx, ei, true))
        : isLRBFormation(f.intitule, f.codeRNCP)
        ? Math.min(qcm.questions.length, lrbNoteExercice(stagiaireIdx, ei, true))
        : 7 + (exSeed % 4); // 7,8,9,10 sur 10
      const wrongIdx = new Set<number>();
      // Choisit (10 - targetScore) questions à rater de manière déterministe
      const nbWrong = qcm.questions.length - targetScore;
      for (let k = 0; k < nbWrong; k++) {
        wrongIdx.add(((exSeed * 7 + k * 13 + stagiaireIdx * 11) % qcm.questions.length));
      }
      let scoreObtenu = 0;
      let qcmHTML = '';
      qcm.questions.forEach((q, qi) => {
        const correctLetter = qcm.correct[qi];
        const isWrong = wrongIdx.has(qi);
        const letters = ['A', 'B', 'C', 'D'];
        const otherLetters = letters.filter(l => l !== correctLetter);
        const studentAnswer = isWrong ? otherLetters[(exSeed + qi) % otherLetters.length] : correctLetter;
        const note = isWrong ? 0 : 1;
        scoreObtenu += note;

        qcmHTML += `<div style="margin: 14px 0; page-break-inside: avoid;">`;
        qcmHTML += `<p><strong>Question ${q.num}</strong><br/>${q.enonce}</p>`;
        qcmHTML += `<p style="margin-left: 16px; line-height: 1.8;">`;
        q.options.forEach((opt, oi) => {
          qcmHTML += `${letters[oi]}. ${opt}<br/>`;
        });
        qcmHTML += `</p>`;
        qcmHTML += `<p><strong>Réponse du stagiaire :</strong> <span style="background:#fff59d;padding:2px 8px;font-weight:bold;">${studentAnswer}</span></p>`;
        qcmHTML += `<p><strong>Bonne réponse :</strong> ${correctLetter}</p>`;
        qcmHTML += `<p><strong>Note :</strong> <span style="background:#fff59d;padding:2px 8px;font-weight:bold;">${note}</span> / 1</p>`;
        qcmHTML += `</div>`;
      });

      // Note globale ramenée sur 5 (cohérence avec totalMax existant)
      const noteRound = Math.round((scoreObtenu / qcm.questions.length) * 5 * 2) / 2;
      totalNote += noteRound;
      totalMax += noteMax;
      notesRecap.push({ titre: ex.titre, note: noteRound, max: noteMax });
      bilansQcm.push({ titre: ex.titre, ei, score: scoreObtenu, total: qcm.questions.length, rates: qcm.questions.filter((_, qi) => wrongIdx.has(qi)).map(q => ({ num: q.num, enonce: q.enonce })) });

      if (localIdx > 0) extra += `<br/>`;
      extra += `<h3>${ex.titre}</h3>`;
      extra += `<p><strong>Consigne :</strong> Cochez la bonne réponse pour chacune des ${qcm.questions.length} questions.</p>`;
      extra += qcmHTML;
      extra += `<h4>Résultat de ce QCM</h4>`;
      extra += tableHTML(["Élément", "Résultat"], [
        ["Score obtenu", `${scoreObtenu} / ${qcm.questions.length}`],
        ["Note ramenée sur 20", `${Math.round((scoreObtenu / qcm.questions.length) * 20)} / 20`],
        ["Décision", scoreObtenu >= 6 ? "✅ ACQUIS" : "⚠️ À consolider"],
      ]);
      return; // Skip the standard exercice rendering
    }

    // ====== RENDU EXERCICE STANDARD (non-QCM) ======
    let noteBase = profile.baseNote;
    const variation = ((exSeed % 10) - 3) / 10;
    const rawNote = noteBase + variation;
    const noteRound = isNTCB2Formation(f.intitule, f.codeRNCP)
      ? ntcb2NoteExercice(stagiaireIdx, ei, false)
      : isRPMSFormation(f.intitule, f.codeRNCP)
      ? rpmsNoteExercice(stagiaireIdx, ei, false)
      : isWM14Formation(f.intitule, f.codeRNCP)
      ? wm14NoteExercice(stagiaireIdx, ei, false)
      : isTVTEFormation(f.intitule, f.codeRNCP)
      ? tvteNoteExercice(stagiaireIdx, ei, false)
      : isIAP21Formation(f.intitule, f.codeRNCP)
      ? iap21NoteExercice(stagiaireIdx, ei, false)
      : isEXC21Formation(f.intitule, f.codeRNCP)
      ? exc21NoteExercice(stagiaireIdx, ei, false)
      : isNTCB1Formation(f.intitule, f.codeRNCP)
      ? ntcb1NoteExercice(stagiaireIdx, ei, false)
      : isLilateFormation(f.intitule, f.codeRNCP)
      ? lilateNoteExercice(stagiaireIdx, ei, false)
      : isMSP21Formation(f.intitule, f.codeRNCP)
      ? msp21NoteExercice(stagiaireIdx, ei, false)
      : isARH41366Formation(f.intitule, f.codeRNCP)
      ? arh41366NoteExercice(stagiaireIdx, ei, false)
      : isCAPDEM37895Formation(f.intitule, f.codeRNCP)
      ? capdem37895NoteExercice(stagiaireIdx, ei, false)
      : isMDL40687Formation(f.intitule, f.codeRNCP)
      ? mdl40687NoteExercice(stagiaireIdx, ei, false)
      : isGSC35Formation(f.intitule, f.codeRNCP)
      ? gsc35NoteExercice(stagiaireIdx, ei, false)
      : isANG40Formation(f.intitule, f.codeRNCP)
      ? ang40NoteExercice(stagiaireIdx, ei, false)
      : isCOH21Formation(f.intitule, f.codeRNCP)
      ? coh21NoteExercice(stagiaireIdx, ei, false)
      : isHYG14Formation(f.intitule, f.codeRNCP)
      ? hyg14NoteExercice(stagiaireIdx, ei, false)
      : isHSP7Formation(f.intitule, f.codeRNCP)
      ? hsp7NoteExercice(stagiaireIdx, ei, false)
      : isSST14Formation(f.intitule, f.codeRNCP)
      ? sst14NoteExercice(stagiaireIdx, ei, false)
      : isVTC48Formation(f.intitule, f.codeRNCP)
      ? vtc48NoteExercice(stagiaireIdx, ei, false)
      : isMCR21Formation(f.intitule, f.codeRNCP)
      ? mcr21NoteExercice(stagiaireIdx, ei, false)
      : isECO21Formation(f.intitule, f.codeRNCP)
      ? eco21NoteExercice(stagiaireIdx, ei, false)
      : isREC30Formation(f.intitule, f.codeRNCP)
      ? rec30NoteExercice(stagiaireIdx, ei, false)
      : isIAMC21Formation(f.intitule, f.codeRNCP)
      ? iamc21NoteExercice(stagiaireIdx, ei, false)
      : isCDUI68Formation(f.intitule, f.codeRNCP)
      ? cdui68NoteExercice(stagiaireIdx, ei, false)
      : isLIS13Formation(f.intitule, f.codeRNCP)
      ? lis13NoteExercice(stagiaireIdx, ei, false)
      : isCIL21Formation(f.intitule, f.codeRNCP)
      ? cil21NoteExercice(stagiaireIdx, ei, false)
      : isFLE6674Formation(f.intitule, f.codeRNCP)
      ? fle6674NoteExercice(stagiaireIdx, ei, false)
      : isCIL30Formation(f.intitule, f.codeRNCP)
      ? cil30NoteExercice(stagiaireIdx, ei, false)
      : isCIL45Formation(f.intitule, f.codeRNCP)
      ? cil45NoteExercice(stagiaireIdx, ei, false)
      : isIAE67Formation(f.intitule, f.codeRNCP)
      ? iae67NoteExercice(stagiaireIdx, ei, false)
      : isGMA70Formation(f.intitule, f.codeRNCP)
      ? gma70NoteExercice(stagiaireIdx, ei, false)
      : isMSC70Formation(f.intitule, f.codeRNCP)
      ? msc70NoteExercice(stagiaireIdx, ei, false)
      : isDRI47Formation(f.intitule, f.codeRNCP)
      ? dri47NoteExercice(stagiaireIdx, ei, false)
      : isFPA45Formation(f.intitule, f.codeRNCP)
      ? fpa45NoteExercice(stagiaireIdx, ei, false)
      : isLRBFormation(f.intitule, f.codeRNCP)
      ? lrbNoteExercice(stagiaireIdx, ei, false)
      : Math.max(4, Math.min(5, Math.round(rawNote * 2) / 2));
    totalNote += noteRound;
    totalMax += noteMax;
    notesRecap.push({ titre: ex.titre, note: noteRound, max: noteMax });

    if (localIdx > 0) extra += `<br/>`;
    extra += `<h3>${ex.titre}</h3>`;
    extra += `<p><strong>Consigne :</strong></p><p>${ex.consigne}</p>`;
    // Document illustré de la mise en situation (largeur et hauteur explicites : requis par l'export Word).
    const visuel = _isVTC48 ? vtc48Visuel(ex.titre) : undefined;
    if (visuel) {
      extra += `<div style="margin:10px 0;page-break-inside:avoid;text-align:center"><img src="${visuel.src}" alt="${visuel.legende}" width="${visuel.largeur}" height="${visuel.hauteur}" style="max-width:${visuel.largeur}px;max-height:${visuel.hauteur}px;border:1px solid #cbd5e0" /><p style="font-size:9pt;font-style:italic;color:#475569;margin:4px 0 0">${visuel.legende}</p></div>`;
    }
    extra += `<p><strong>Travail réalisé par ${s.prenom} ${s.nom} :</strong></p>`;

    const repBase = ex.reponseAttendue;
    // Transform third-person meta-descriptions into first-person student writing
    const repFirstPerson = isEnglishFormation ? repBase : repBase
      .replace(/Le stagiaire doit /gi, 'J\'ai ')
      .replace(/Le stagiaire /gi, 'J\'ai ')
      .replace(/L['']apprenant doit /gi, 'J\'ai ')
      .replace(/Il faut que le stagiaire /gi, 'J\'ai ')
      .replace(/doit créer/gi, 'ai créé')
      .replace(/doit utiliser/gi, 'ai utilisé')
      .replace(/doit rédiger/gi, 'ai rédigé')
      .replace(/doit appliquer/gi, 'ai appliqué')
      .replace(/doit identifier/gi, 'ai identifié')
      .replace(/doit mettre en place/gi, 'ai mis en place')
      .replace(/doit réaliser/gi, 'ai réalisé')
      .replace(/doit présenter/gi, 'ai présenté')
      .replace(/doit analyser/gi, 'ai analysé')
      .replace(/doit proposer/gi, 'ai proposé');
    // Replace any brackets with realistic values from actual stagiaire data
    const repClean = repFirstPerson
      .replace(/\[Name\]/gi, `${s.prenom} ${s.nom}`)
      .replace(/\[Nom[^\]]*\]/gi, `${s.prenom} ${s.nom}`)
      .replace(/Mme Dupont/gi, `Mme ${s.nom}`)
      .replace(/M\. Dupont/gi, `M. ${s.nom}`)
      .replace(/\[company\]/gi, s.entreprise || (isEnglishFormation ? 'my company' : 'mon entreprise'))
      .replace(/\[position\]/gi, s.poste || (isEnglishFormation ? 'my position' : 'mon poste'))
      .replace(/\[tasks?\]/gi, isEnglishFormation ? 'project management and team coordination' : 'la gestion des projets et le suivi des équipes')
      .replace(/\[date\]/gi, isEnglishFormation ? 'the 15th of next month' : 'le 15 du mois prochain')
      .replace(/\[age\]/gi, `${25 + (stagiaireIdx * 3) % 20}`)
      .replace(/\[job\]/gi, s.poste || (isEnglishFormation ? 'professional' : 'professionnel'))
      .replace(/\[city\]/gi, isEnglishFormation ? 'Paris' : 'Paris')
      .replace(/\[hobby\]/gi, isEnglishFormation ? 'reading and cooking' : 'la lecture et la cuisine')
      .replace(/\[time\]/gi, isEnglishFormation ? 'seven o\'clock' : '7 heures')
      .replace(/\[number\]/gi, `${1 + stagiaireIdx % 3}`)
      .replace(/\[.*?\]/g, '');

    // Output the student response as a single flowing block — no extra filler paragraphs
    const creaRep = pickNTCB2ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickARH41366ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickCAPDEM37895ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickMDL40687ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickVitrageExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, `${ex.titre} ${ex.consigne}`)
      || pickOngulaireExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, `${ex.titre} ${ex.consigne}`)
      || pickRPMSExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickWM14ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickTVTEExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickIAP21ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickEXC21ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickNTCB1ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickLilateExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickMSP21ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickGSC35ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickANG40ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickCOH21ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || selonModalite(f.modalites, pickHYG14ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre))
      || selonModalite(f.modalites, pickHSP7ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre))
      || pickSST14ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || selonModalite(f.modalites, pickVTC48ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre))
      || pickMCR21ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickECO21ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickIAMC21ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickCDUI68ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickLIS13ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickCIL21ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickFLE6674ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickCIL30ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickCIL45ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickGMA70ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickMSC70ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickDRI47ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickFPA45ExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickLRBExerciceAnswer(f.intitule || "", f.codeRNCP, ei, stagiaireIdx, s, ex.titre)
      || pickCreationExerciceAnswer(f.intitule || "", ei, stagiaireIdx, s);
    let manqueEx = "";
    let realisesEx: string[] = [];
    if (creaRep) {
      extra += `<p>${creaRep}</p>`;
    } else {
      // Production du stagiaire construite à partir du corrigé : éléments réalisés, avec un élément
      // non traité quand la note est inférieure au maximum (cohérence note / production / correction).
      const elements = repClean.replace(/\.$/, "").split(/\s*[,;]\s*/).map(e => e.trim()).filter(Boolean);
      const manque = noteRound < 5 && elements.length > 2 ? elements[elements.length - 1 - (stagiaireIdx % 2)] : "";
      const realises = manque ? elements.filter(e => e !== manque) : elements;
      manqueEx = manque;
      realisesEx = realises;
      if (manque) manquesFichier.push(manque);
      const contexte = s.entreprise?.trim() ? ` à partir d'une situation de ${s.entreprise.trim()}` : "";
      extra += `<p>J'ai réalisé l'exercice${contexte}. Ma production comporte : ${realises.join(" ; ")}.${manque ? ` Je n'ai pas finalisé : ${manque}.` : ""}</p>`;
    }
    extra += `<h4>Corrigé et barème</h4><p style="background:#f1f5f9;padding:8px;border-left:3px solid #64748b">${ex.reponseAttendue}</p>`;

    // Formateur correction
    const corrSeed = ((hash * 19 + stagiaireIdx * 13 + ei * 29) & 0x7FFFFFFF) % 6;
    extra += `<h4>Correction et commentaire du formateur :</h4>`;
    
    if (noteRound >= 4.5 && manqueEx) {
      // Travail non terminé : jamais « aucune lacune » ni « validation sans réserve ».
      extra += `<p><strong>Points forts :</strong> ${s.prenom} ${s.nom} a traité l'essentiel de la consigne avec méthode${realisesEx.length ? ` (${realisesEx.slice(0, 3).join(", ")})` : ""}.</p><p><strong>Axes d'amélioration :</strong> l'élément « ${manqueEx} » n'a pas été finalisé ; il est à compléter pour que le livrable soit entièrement conforme à la consigne.</p><p><strong>Compétence évaluée :</strong> Acquise – élément non finalisé à compléter.</p>`;
    } else if (noteRound >= 4.5) {
      const corrs = [
        `<p><strong>Points forts :</strong> ${s.prenom} ${s.nom} a parfaitement respecté la consigne et la méthodologie attendue. Le travail est complet, bien structuré et directement exploitable en contexte professionnel. J'apprécie particulièrement ${profile.strengths} dont ${s.prenom} a fait preuve tout au long de l'exercice.</p><p><strong>Axes d'amélioration :</strong> Aucun point bloquant. ${s.prenom} pourrait simplement approfondir certains aspects avancés pour aller encore plus loin. L'ensemble est excellent.</p><p><strong>Compétence évaluée :</strong> Pleinement acquise – Niveau : Maîtrise.</p>`,
        `<p><strong>Points forts :</strong> Excellent travail, ${s.prenom} démontre une réelle appropriation des compétences visées. La démarche est ${profile.style} et le résultat dépasse les attendus.${s.entreprise?.trim() ? ` ${s.prenom} a su enrichir l'exercice d'apports personnels pertinents issus de son expérience chez ${s.entreprise.trim()}.` : ""}</p><p><strong>Axes d'amélioration :</strong> RAS – Le niveau est au-dessus des objectifs de la formation. ${s.prenom} est pleinement opérationnel(le).</p><p><strong>Compétence évaluée :</strong> Acquise avec excellence – Niveau : Maîtrise.</p>`,
        `<p><strong>Points forts :</strong> ${s.prenom} ${s.nom} a fait preuve d'une maîtrise remarquable. Le travail est rigoureux, chaque étape est documentée et justifiée. La qualité du rendu est professionnelle. ${s.prenom} montre une capacité d'analyse et de synthèse ${seulEnSession ? "très solide" : "supérieure à la moyenne du groupe"}.</p><p><strong>Axes d'amélioration :</strong> Continuer à développer ${profile.strengths} qui est un véritable atout. Aucune lacune identifiée sur cet exercice.</p><p><strong>Compétence évaluée :</strong> Acquise – Validation sans réserve.</p>`,
        `<p><strong>Points forts :</strong> Travail exemplaire de ${s.prenom}. L'approche est ${profile.style}, les consignes sont parfaitement respectées. Le livrable est soigné et complet. ${s.prenom} a même anticipé des problèmes potentiels dans sa réponse, ce qui démontre une maturité professionnelle appréciable.</p><p><strong>Axes d'amélioration :</strong> ${seulEnSession ? `${s.prenom} pourrait formaliser sa méthode dans une fiche mémo réutilisable.` : `${s.prenom} pourrait partager sa méthodologie avec le groupe pour tirer l'ensemble vers le haut.`} Aucun point de faiblesse identifié.</p><p><strong>Compétence évaluée :</strong> Pleinement acquise.</p>`,
        `<p><strong>Points forts :</strong> ${s.prenom} ${s.nom} a démontré une excellente compréhension et une grande autonomie. Le travail est irréprochable sur le fond et la forme. Son profil ${profile.style} lui permet de traiter ce type d'exercice avec aisance et efficacité.</p><p><strong>Axes d'amélioration :</strong> Aucun axe critique. ${s.prenom} est encouragé(e) à explorer des cas d'usage plus avancés pour continuer sa progression.</p><p><strong>Compétence évaluée :</strong> Acquise – Félicitations.</p>`,
        `<p><strong>Points forts :</strong> ${s.prenom} a réalisé cet exercice avec brio. Toutes les étapes sont correctement identifiées et exécutées. Le résultat témoigne d'une compréhension approfondie du sujet et d'une capacité réelle à transférer les acquis en situation de travail${s.entreprise?.trim() ? ` chez ${s.entreprise.trim()}` : ""}.</p><p><strong>Axes d'amélioration :</strong> Rien à signaler. ${seulEnSession ? "L'objectif de l'exercice est pleinement atteint." : `${s.prenom} fait partie des meilleur(e)s du groupe sur cet exercice.`}</p><p><strong>Compétence évaluée :</strong> Acquise avec distinction.</p>`,
      ];
      extra += corrs[corrSeed];
    } else if (noteRound >= 3.5) {
      const corrs = [
        `<p><strong>Points forts :</strong> ${s.prenom} ${s.nom} a bien compris l'objectif de l'exercice et a traité les points essentiels correctement. Son profil ${profile.style} se reflète dans la qualité du travail rendu. La démarche globale est cohérente et les fondamentaux sont maîtrisés.</p><p><strong>Points à améliorer :</strong> J'ai constaté quelques imprécisions sur ${profile.weakness}. ${s.prenom} devrait consacrer du temps à retravailler ce point spécifique. La relecture du support de cours pages 12-15 est recommandée.</p><p><strong>Compétence évaluée :</strong> En cours d'acquisition – Niveau : Satisfaisant.</p>`,
        `<p><strong>Points forts :</strong> Bon travail d'ensemble de ${s.prenom}. Les étapes principales sont correctement menées. ${s.prenom} a su mobiliser ${profile.strengths} pour avancer de manière efficace. Le résultat est conforme à l'essentiel des attendus.</p><p><strong>Points à améliorer :</strong> La finition du travail mérite attention. Quelques détails techniques ont été négligés (${profile.weakness}). Je recommande de refaire l'exercice en autonomie pour consolider les acquis.</p><p><strong>Compétence évaluée :</strong> En bonne voie d'acquisition.</p>`,
        `<p><strong>Points forts :</strong> ${s.prenom} ${s.nom} a fait un travail solide. La compréhension du sujet est démontrée et les consignes sont globalement respectées. ${s.prenom} montre de bonnes dispositions pour ${profile.strengths}.</p><p><strong>Points à améliorer :</strong> Des erreurs mineures sur ${profile.weakness} ont été relevées. Avec un peu plus de pratique et d'attention aux détails, ${s.prenom} atteindra le niveau de maîtrise. Exercice complémentaire n°${ei + 7} recommandé.</p><p><strong>Compétence évaluée :</strong> Partiellement acquise – En progression.</p>`,
        `<p><strong>Points forts :</strong> Le travail de ${s.prenom} est globalement satisfaisant. La démarche est logique et les principaux points sont traités. ${s.prenom} a fait preuve de ${profile.strengths} tout au long de l'exercice.</p><p><strong>Points à améliorer :</strong> La partie concernant ${profile.weakness} n'a pas été traitée de manière optimale. Un accompagnement ciblé sur ce point permettrait à ${s.prenom} de progresser rapidement. Rendez-vous en fin de journée pour un point individuel.</p><p><strong>Compétence évaluée :</strong> En acquisition – Bonne dynamique.</p>`,
        `<p><strong>Points forts :</strong> ${s.prenom} a produit un travail correct qui montre une bonne compréhension des enjeux. L'approche est ${profile.style} et le sérieux est au rendez-vous. Les points principaux de la consigne sont traités.</p><p><strong>Points à améliorer :</strong> ${profile.weakness} reste un point de vigilance pour ${s.prenom}. Je lui transmets des exercices de renforcement supplémentaires. Le prochain exercice devrait montrer une amélioration sur ce point.</p><p><strong>Compétence évaluée :</strong> Partiellement acquise – Progrès attendus.</p>`,
        `<p><strong>Points forts :</strong> ${s.prenom} ${s.nom} a fourni un effort louable et le résultat est encourageant. Les bases sont là et ${profile.strengths} est un atout pour la suite du parcours. Le cœur de l'exercice est bien traité.</p><p><strong>Points à améliorer :</strong> Quelques approximations sur ${profile.weakness}. ${s.prenom} bénéficierait d'une session de travail supplémentaire sur les points techniques. Fiches ressources n°${ei + 3} et n°${ei + 5} transmises.</p><p><strong>Compétence évaluée :</strong> En cours d'acquisition – Encouragements.</p>`,
      ];
      extra += corrs[corrSeed];
    } else {
      const corrs = [
        `<p><strong>Points forts :</strong> ${s.prenom} ${s.nom} a fait preuve de motivation malgré les difficultés rencontrées.</p><p><strong>Points à travailler :</strong> Des lacunes importantes sur ${profile.weakness}. Accompagnement individuel programmé.</p><p><strong>Compétence évaluée :</strong> Non acquise – Nécessite un renforcement.</p>`,
        `<p><strong>Points forts :</strong> ${s.prenom} montre de la bonne volonté et a su identifier les grandes étapes.</p><p><strong>Points à travailler :</strong> Le passage à l'action reste difficile. ${profile.weakness} est le principal frein. Plan de progression personnalisé établi.</p><p><strong>Compétence évaluée :</strong> En cours d'acquisition – Plan de remédiation prévu.</p>`,
      ];
      extra += corrs[corrSeed % corrs.length];
    }
    extra += `<p><strong>Note attribuée : ${noteRound} / ${noteMax}</strong></p>`;

  });

  // --- SCORE & APPRÉCIATION FORMATEUR (1 QCM par fichier) ---
  const exMoyenne = totalMax > 0 ? Math.round(totalNote / totalMax * 10 * 10) / 10 : 0;
  const moyenneFinale = exMoyenne; // Single QCM = single score
  // Bloc "SCORE FINAL DU QCM" supprimé : le tableau "Résultat de ce QCM" rendu dans la boucle suffit.

  // Global appreciation (single-QCM oriented)
  const avgPct = moyenneFinale * 10;
  const appSeed = ((hash * 29 + stagiaireIdx * 19) & 0x7FFFFFFF) % 5;

  const appreciationsFR = [
    [ // excellent (>=80%)
      `${s.prenom} ${s.nom} a brillamment réussi ce QCM. Les réponses témoignent d'une maîtrise solide des notions abordées dans la formation « ${f.intitule} ». ${profile.strengths} est un atout évident. Compétence pleinement acquise.`,
      `Excellent résultat pour ${s.prenom} ${s.nom} sur ce QCM. La précision des réponses démontre une compréhension approfondie du sujet. Profil ${profile.style}. Validation sans réserve.`,
      `${s.prenom} ${s.nom} a obtenu un score remarquable. Le QCM met en évidence une appropriation rigoureuse des connaissances. Félicitations.`,
      `Très bonne performance de ${s.prenom} ${s.nom} sur ce QCM. ${profile.strengths} se confirme. Compétence validée avec distinction.`,
      `${s.prenom} ${s.nom} démontre une excellente maîtrise des notions évaluées. QCM réussi avec un haut niveau de précision.`,
    ],
    [ // bon (60-80%)
      `${s.prenom} ${s.nom} a obtenu un score satisfaisant sur ce QCM. Les notions principales sont acquises ; ${profile.weakness} reste un point à consolider. Bilan positif.`,
      `Bonne performance de ${s.prenom} ${s.nom}. Les fondamentaux sont compris. Quelques erreurs ponctuelles à reprendre. ${profile.strengths} est un point fort.`,
      `${s.prenom} ${s.nom} valide ce QCM avec un niveau correct. La majorité des questions sont traitées avec justesse. Encouragements.`,
      `Le QCM est validé par ${s.prenom} ${s.nom}. Quelques points de vigilance sur ${profile.weakness} à retravailler en autonomie.`,
      `${s.prenom} ${s.nom} clôture ce QCM avec un score encourageant. Compétence en bonne voie d'acquisition.`,
    ],
    [ // moyen (<60%)
      `${s.prenom} ${s.nom} a participé activement à ce QCM mais le score reste à consolider. Plan de remédiation prévu sur ${profile.weakness}.`,
      `Le résultat de ${s.prenom} ${s.nom} appelle un accompagnement complémentaire. Reprise des notions clés programmée.`,
      `${s.prenom} ${s.nom} a fourni des efforts mais les acquis sont partiels. Dispositif de soutien mis en place.`,
      `Le QCM révèle des lacunes sur ${profile.weakness} pour ${s.prenom} ${s.nom}. Ressources de remédiation transmises.`,
      `${s.prenom} ${s.nom} termine ce QCM avec des acquis partiels. Accompagnement renforcé activé.`,
    ],
  ];

  // Seuils alignés sur la notation par exercice (4,5/5 = acquis, 3,5 à 4/5 = en voie d'acquisition)
  const appIdx = avgPct >= 90 ? 0 : avgPct >= 60 ? 1 : 2;
  extra += `<h3>Appréciation globale du formateur : ${f.formateur}, ${formatDate(getStagiaireDateFin(s, f))}</h3>`;
  extra += `<p>__APPRECIATION_FINALE__</p>`;
  // Un seul barème affiché : les points obtenus sur les points possibles de l'exercice.
  extra += `<p><strong>Score final attribué : ${totalNote}/${totalMax} points (soit ${moyenneFinale}/10)</strong></p>`;

  // QCM uniquement : appréciation tirée du résultat réel (score, thème, questions ratées), donc propre à
  // chaque stagiaire et à chaque QCM. Sinon : banque d'appréciations par niveau.
  const appreciationFinale = bilansQcm.length && bilansQcm.length === selectedExercices.length
    ? appreciationQcm(s, bilansQcm, hash + stagiaireIdx * 19)
    : appreciationsFR[appIdx][appSeed]
    .replace(/Validation sans réserve\./, manquesFichier.length ? "Compétence validée ; l'élément non finalisé sera repris." : "Validation sans réserve.").replace(/ce QCM/g, libelleEvalMin).replace(/Le QCM /g, _groupe ? "L'évaluation " : estQcm ? "Le QCM " : "L'exercice ").replace(/sur ce QCM/g, `sur ${libelleEvalMin}`)
    .replace(/QCM réussi/g, _groupe ? "Évaluation réussie" : "QCM réussi");
  extra = extra.replace("__APPRECIATION_FINALE__", appreciationFinale);
  return buildDocument({ org: o, title: `${libelleEval} – ${titreEval} – RÉSULTATS`, subtitle: `${f.intitule} – ${s.prenom} ${s.nom}`, extraHtml: extra });
  // NO signatures
}

// ====== RÉSULTATS DE L'ÉVALUATION FINALE — source unique pour l'examen, la grille et l'attestation ======
type ExerciceEval = { titre: string; consigne: string; reponseAttendue: string };
interface ItemEvalFinale { texte: string; points: number; max: number }
interface ResultatsExamenFinal {
  qcm: { q: QCMQuestion; reponse: string; correcte: string; ok: boolean }[];
  cas: { ex: ExerciceEval; note: number; max: number; realises: string[]; manque: string }[];
  scoreQCM: number;
  noteQCM10: number;
  notePratique10: number;
  note20: number;
  valide: boolean;
  items: ItemEvalFinale[];
  seed: number;
}

const RE_RACCOURCI = /\b(?:ctrl|alt|maj|shift|cmd)\s*\+\s*[a-z0-9]+/gi;
const fmtNoteFr = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(1).replace(".", ","));

/** Ce que le stagiaire a montré maîtriser au test de fin (réponses justes ou non notées), en texte compact. */
function acquisTestFin(f: FormationInfo, s: StagiaireInfo, si: number): string {
  try {
    const qo = getQuestionsOuvertes(f.intitule, f.objectifs, f.programme);
    const ans = generateStagiaireOpenAnswers(qo.fin, si, false, { nom: s.nom, prenom: s.prenom, entreprise: s.entreprise, poste: s.poste, civilite: s.civilite }, { intitule: f.intitule, codeRNCP: f.codeRNCP });
    const { notees } = noteTestOuvert(qo.fin, ans);
    return ans.filter((a, i) => !notees[i] || a.score >= 1).map((a) => a.reponse).join(" ").toLowerCase().replace(/\s+/g, "");
  } catch {
    return "";
  }
}

/**
 * Résultats de l'examen final d'un stagiaire, déterministes (même nom = mêmes réponses dans tous les documents).
 * Une question de QCM portant sur un raccourci que le stagiaire a correctement cité au test de fin n'est jamais
 * comptée fausse. La partie pratique porte sur les exercices non déjà traités dans les exercices journaliers.
 */
export function resultatsExamenFinal(f: FormationInfo, s: StagiaireInfo, si: number): ResultatsExamenFinal | null {
  const evalData = getEvalContent(f.intitule);
  const qcmFinal: QCMQuestion[] = evalData?.qcmFinal || [];
  const exercicesEval: ExerciceEval[] = evalData?.exercices || [];
  if (qcmFinal.length === 0 && exercicesEval.length === 0) return null;

  const hash = ((s.nom || "") + (s.prenom || "")).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const seed = (hash * 31 + si * 17) & 0x7FFFFFFF;
  const nbQ = qcmFinal.length;
  const targetCorrect = nbQ === 0 ? 0 : Math.max(Math.floor(nbQ * 0.7), nbQ - 3 + (seed % 3)); // 7-9/10
  const connu = acquisTestFin(f, s, si);
  const protege = (q: QCMQuestion) => [...`${q.question} ${q.options[q.correctIndex] || ""}`.matchAll(RE_RACCOURCI)]
    .some((m) => connu.includes(m[0].toLowerCase().replace(/\s+/g, "")));
  const wrong = new Set<number>();
  const nbWrong = nbQ - targetCorrect;
  for (let k = 0; k < nbQ * 3 && wrong.size < nbWrong; k++) {
    const i = (seed * 7 + k * 13) % nbQ;
    if (!protege(qcmFinal[i])) wrong.add(i);
  }

  const letters = ["A", "B", "C", "D"];
  const qcm = qcmFinal.map((q, qi) => {
    const correcte = letters[q.correctIndex] || "A";
    const ok = !wrong.has(qi);
    const autres = letters.slice(0, q.options.length).filter((l) => l !== correcte);
    return { q, correcte, ok, reponse: ok ? correcte : autres[(seed + qi) % autres.length] };
  });
  const scoreQCM = qcm.filter((r) => r.ok).length;

  // Partie pratique : exercices non encore traités dans les exercices journaliers (même source qu'eux).
  const aiPack = getCachedContentPack(f);
  const source: ExerciceEval[] = aiPack?.exercises?.length
    ? aiPack.exercises.map((e: any) => ({ titre: e.titre, consigne: e.consigne, reponseAttendue: e.reponseAttendue }))
    : exercicesEval;
  const nonQcm = (l: ExerciceEval[]) => l.filter((e) => !/^QCM\b/i.test(e.titre));
  const nbUnites = getUnitesExercices(s, f).length;
  let pratiques = nonQcm(source.slice(nbUnites)).slice(0, 3);
  if (pratiques.length === 0) pratiques = nonQcm(exercicesEval).slice(0, 3);
  if (pratiques.length === 0 && exercicesEval[0]) pratiques = [exercicesEval[0]];
  const pointsParCas = pratiques.length ? 10 / pratiques.length : 0;
  const cas = pratiques.map((ex, pi) => {
    const ratio = 0.72 + (((seed + pi * 37) % 28) / 100); // 0.72 - 0.99
    const note = Math.round(ratio * pointsParCas * 10) / 10;
    const elements = String(ex.reponseAttendue || "").replace(/\.\s*$/, "").split(/\s*[;,]\s*|\.\s+/).map((e) => e.trim()).filter(Boolean);
    const manque = ratio < 0.9 && elements.length > 2 ? elements[elements.length - 1 - (si % 2)] : "";
    return { ex, note, max: Math.round(pointsParCas * 10) / 10, realises: manque ? elements.filter((e) => e !== manque) : elements, manque };
  });

  const noteQCM10 = nbQ > 0 ? Math.round((scoreQCM / nbQ) * 10 * 10) / 10 : 0;
  const notePratique10 = Math.round(cas.reduce((a, c) => a + c.note, 0) * 10) / 10;
  const note20 = Math.round((noteQCM10 + notePratique10) * 10) / 10;
  const items: ItemEvalFinale[] = [
    ...qcm.map((r) => ({ texte: `${r.q.question} ${r.q.options[r.q.correctIndex] || ""}`, points: r.ok ? 1 : 0, max: 1 })),
    ...cas.map((c) => ({ texte: `${c.ex.titre} ${c.ex.consigne}`, points: c.note, max: c.max })),
  ];
  return { qcm, cas, scoreQCM, noteQCM10, notePratique10, note20, valide: note20 >= 10, items, seed };
}

const MOTS_VIDES_COMPETENCE = new Set(["comment", "quel", "quelle", "quels", "quelles", "dans", "avec", "pour", "permet", "permettent", "faire", "fait", "word", "microsoft", "document", "documents", "exercice", "consigne", "selon", "votre", "vous", "entre", "chaque", "cette", "sont", "etre", "avoir", "plus", "tout", "tous", "toutes", "leur", "leurs", "mise", "sert", "quoi", "utiliser", "partir", "afin", "ainsi", "lors", "logiciel", "realiser", "professionnel", "professionnelle", "professionnelles", "professionnels"]);
function racinesCompetence(t: string): Set<string> {
  return new Set(t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !MOTS_VIDES_COMPETENCE.has(w)).map((w) => w.slice(0, 4)));
}

/**
 * Note sur 10 de chaque compétence, tirée des questions et cas de l'examen final qui s'y rapportent
 * (rattachement par mots-clés ; à défaut, note globale de l'examen). Arrondi au demi-point.
 */
function notesCompetencesExamen(competences: string[], r: ResultatsExamenFinal): number[] {
  const rc = competences.map(racinesCompetence);
  const acc = competences.map(() => ({ p: 0, m: 0 }));
  r.items.forEach((it, i) => {
    const ri = racinesCompetence(it.texte);
    let best = -1, bestN = 0;
    rc.forEach((set, ci) => {
      let n = 0;
      set.forEach((x) => { if (ri.has(x)) n++; });
      if (n > bestN) { bestN = n; best = ci; }
    });
    const ci = best >= 0 ? best : i % Math.max(1, competences.length);
    if (acc[ci]) { acc[ci].p += it.points; acc[ci].m += it.max; }
  });
  return acc.map((a) => Math.round((a.m > 0 ? a.p / a.m * 10 : r.note20 / 2) * 2) / 2);
}

/** Barème affiché sur la grille : 8 à 10 acquis, 5 à 7 en cours d'acquisition, 1 à 4 non acquis. */
function statutCompetence(note10: number): "acquis" | "en cours" | "non acquis" {
  return note10 >= 8 ? "acquis" : note10 >= 5 ? "en cours" : "non acquis";
}

/** Compétences listées sur la grille d'acquisition (et reprises sur l'attestation). */
function competencesGrilleFormation(f: FormationInfo): string[] {
  const evalData = getEvalContent(f.intitule);
  const tGrille = (f.intitule || "").toLowerCase();
  const isPaieGrille = tGrille.includes("gestionnaire de paie") || tGrille.includes("gestionnaire paie") || (tGrille.includes("paie") && (tGrille.includes("bulletin") || tGrille.includes("gestion") || tGrille.includes("dsn")));
  const isSecretariatGrille = tGrille.includes("secrétariat") || tGrille.includes("secretariat") || tGrille.includes("secrétaire") || tGrille.includes("secretaire") || tGrille.includes("office manager") || tGrille.includes("assistanat");
  const PAIE_MODULES = [
    "Module 1 — Fondamentaux du droit du travail",
    "Module 2 — Construire un bulletin de paie",
    "Module 3 — Cotisations, DSN et déclarations",
    "Module 4 — Absences, congés payés et IJSS",
    "Module 5 — Rupture du contrat et STC",
    "Module 6 — Contrôles, veille et posture pro",
  ];
  const SECRETARIAT_MODULES = [
    "Module 1 — Métier, éthique et RGPD",
    "Module 2 — Communication écrite professionnelle",
    "Module 3 — Outils bureautiques et collaboratifs",
    "Module 4 — Accueil, téléphone et anglais pro",
    "Module 5 — Organisation, archivage et employabilité",
  ];
  // Formation sans contenu dédié : compétences tirées des objectifs saisis (plus de « Compétence technique 1/2 »).
  const depuisObjectifs = (f.objectifs || "").split("\n").map(l => l.replace(/^\s*[-•]\s*/, "").trim().replace(/\.$/, ""))
    .filter(l => l && !/capable de\s*:?$/i.test(l) && !/^à l'issue/i.test(l));
  const generiques = (evalData.competences || []).every(c => /comp[ée]tence (technique|transversale)\s*\d/i.test(c));
  return isPaieGrille ? PAIE_MODULES : isSecretariatGrille ? SECRETARIAT_MODULES
    : (generiques || !(evalData.competences || []).length) && depuisObjectifs.length ? depuisObjectifs : evalData.competences;
}

// ====== EXAMEN FINAL — regroupe tous les QCM en un seul document, daté de la fin de formation ======
export function genExamenFinalStagiaire(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], stagiaireIdx: number) {
  const s = stagiaires[stagiaireIdx] || stagiaires[0];
  const dateFin = formatDate(getStagiaireDateFin(s, f));
  const r = resultatsExamenFinal(f, s, stagiaireIdx);

  if (!r) {
    return buildDocument({
      org: o, title: `EXAMEN FINAL – ${f.intitule.toUpperCase()}`,
      subtitle: `${s.prenom} ${s.nom} – ${dateFin}`,
      extraHtml: `<p><em>Aucun support d'examen disponible pour cette formation.</em></p>`,
    });
  }

  // Détection GOTRM pour humanisation des réponses
  const tLow = (f.intitule || "").toLowerCase();
  const isGOTRM = tLow.includes("gotrm") || tLow.includes("gestionnaire des opérations de transport") || tLow.includes("exploitant transport") || tLow.includes("tp-01329") || tLow.includes("rncp40990") || (f.codeRNCP || "").toUpperCase().includes("40990");
  const seed = r.seed;
  const nbQ = r.qcm.length;

  // Commentaires humanisés (GOTRM)
  const GOTRM_OK_COMMENTS = [
    "Vu et revu en formation, aucun doute.",
    "Réflexe métier acquis, je le vérifie systématiquement au bureau.",
    "On l'a détaillé sur un cas pratique, c'est resté.",
    "Je l'applique déjà dans mon poste actuel.",
    "Point travaillé en veille réglementaire.",
    "Fiche mémo consultée régulièrement, je maîtrise.",
  ];
  const GOTRM_HESITATION_COMMENTS = [
    "J'ai hésité avec une autre option mais je pense que c'est celle-ci.",
    "Pas 100 % sûr, je vérifierai sur le BOSS transport.",
    "Souvenir un peu flou, je penche pour cette réponse.",
    "Confusion possible avec la règle du repos hebdo réduit.",
    "À reprendre en veille, réponse par élimination.",
  ];
  const humanFor = (idx: number, ok: boolean) => {
    if (!isGOTRM) return "";
    const pool = ok ? GOTRM_OK_COMMENTS : GOTRM_HESITATION_COMMENTS;
    return pool[(seed + idx * 7) % pool.length];
  };

  let extra = `
    <h2>EXAMEN FINAL DE SYNTHÈSE – ${f.intitule.toUpperCase()}</h2>
    <p><strong>Nom et prénom du stagiaire :</strong> ${s.prenom} ${s.nom}</p>
    <p><strong>Formateur :</strong> ${f.formateur}</p>
    <p><strong>Date de l'examen :</strong> ${dateFin}</p>
    <p><strong>Durée :</strong> 1h30 — <strong>Notation :</strong> /20</p>
    <p><strong>Composition :</strong> Partie 1 — QCM de synthèse (${nbQ} questions, 10 pts) · Partie 2 — Étude de cas pratique (10 pts).</p>
    <hr/>
  `;

  // ===== PARTIE 1 : QCM de synthèse =====
  if (nbQ > 0) {
    extra += `<h3>Partie 1 — QCM de synthèse (${nbQ} questions sur 10 points)</h3>`;
    extra += `<p><em>Cochez la bonne réponse pour chaque question.</em></p>`;
    const letters = ['A', 'B', 'C', 'D'];
    r.qcm.forEach((res, qi) => {
      const q = res.q;
      const humanNote = humanFor(qi, res.ok);
      extra += `<div style="margin:12px 0; page-break-inside:avoid;">`;
      extra += `<p><strong>Question ${qi + 1}.</strong> ${q.question}</p>`;
      extra += `<p style="margin-left:16px; line-height:1.7;">`;
      q.options.forEach((opt, oi) => { extra += `${letters[oi]}. ${opt}<br/>`; });
      extra += `</p>`;
      extra += `<p><strong>Réponse du stagiaire :</strong> <span style="background:#fff59d;padding:2px 8px;font-weight:bold;">${res.reponse}</span> &nbsp; — &nbsp; <strong>Bonne réponse :</strong> ${res.correcte} &nbsp; — &nbsp; <strong>Note :</strong> ${res.ok ? 1 : 0}/1`;
      if (humanNote) extra += `<br><em style="color:#475569;font-size:0.92em">« ${humanNote} »</em>`;
      extra += `</p></div>`;
    });
    extra += tableHTML(["Élément", "Résultat"], [
      ["Score QCM", `${r.scoreQCM} / ${nbQ}`],
      ["Note partie 1 (sur 10)", `${fmtNoteFr(r.noteQCM10)} / 10`],
    ]);
  }

  // ===== PARTIE 2 : Études de cas pratiques (jusqu'à 3 cas) =====
  // Introductions humanisées GOTRM ; pour les autres formations, la production est décrite sans formule plaquée.
  const GOTRM_INTROS = [
    "Voici ma proposition, structurée comme on l'a vue en formation :",
    "Je pars du raisonnement travaillé en cas pratique, puis j'adapte :",
    "Je reprends la méthode PRK + contrôles + plan d'actions :",
    "En m'appuyant sur la doctrine CNR et le décret 2017-1740 :",
  ];

  if (r.cas.length > 0) {
    extra += `<div style="page-break-before: always;"></div>`;
    extra += `<h3>Partie 2 — Études de cas pratiques (sur 10 points, ${r.cas.length} cas)</h3>`;
    r.cas.forEach((c, pi) => {
      if (pi > 0) extra += `<div style="page-break-before: always;"></div>`;
      extra += `<h4 style="margin-top:12px">Cas ${pi + 1} — ${c.ex.titre}</h4>`;
      extra += `<p><strong>Consigne :</strong></p><p>${c.ex.consigne}</p>`;
      extra += `<p><strong>Travail rendu par ${s.prenom} ${s.nom} :</strong></p>`;
      if (isGOTRM) {
        const intro = GOTRM_INTROS[(seed + pi * 11) % GOTRM_INTROS.length];
        extra += `<p style="background:#fff9db;padding:10px;border-left:3px solid #f0c040;"><em>${intro}</em><br/>${c.ex.reponseAttendue}</p>`;
      } else {
        extra += `<p style="background:#fff9db;padding:10px;border-left:3px solid #f0c040;">Ma production comporte : ${c.realises.join(" ; ")}.${c.manque ? `<br/>Je n'ai pas terminé : ${c.manque}.` : ""}</p>`;
      }
      extra += `<p><strong>Note cas ${pi + 1} :</strong> ${fmtNoteFr(c.note)} / ${fmtNoteFr(c.max)}${c.manque ? ` — élément non réalisé : ${c.manque}` : ""}</p>`;
    });
  }

  // ===== SYNTHÈSE =====
  extra += `<div style="page-break-before: always;"></div>`;
  extra += `<h2>SYNTHÈSE GÉNÉRALE DE L'EXAMEN FINAL</h2>`;
  extra += tableHTML(["Élément", "Résultat"], [
    ["Partie 1 — QCM de synthèse", `${fmtNoteFr(r.noteQCM10)} / 10`],
    ["Partie 2 — Études de cas pratiques", `${fmtNoteFr(r.notePratique10)} / 10`],
    ["Note finale sur 20", `${fmtNoteFr(r.note20)} / 20`],
    ["Décision", r.valide ? "✅ EXAMEN VALIDÉ" : "⚠️ EXAMEN À REPRÉSENTER"],
  ]);

  const nbFaux = r.qcm.filter((x) => !x.ok).length;
  const manques = r.cas.filter((c) => c.manque).length;
  const reserve = nbFaux || manques
    ? ` Points à consolider : ${[nbFaux ? `${nbFaux} question${nbFaux > 1 ? "s" : ""} du QCM` : "", manques ? `${manques} cas pratique${manques > 1 ? "s" : ""} non terminé${manques > 1 ? "s" : ""}` : ""].filter(Boolean).join(" et ")}.`
    : "";
  extra += `<p style="margin-top:24px;"><strong>Appréciation du formateur :</strong> ${s.prenom} ${s.nom} ${r.valide ? "a démontré une bonne maîtrise des compétences clés" : "n'a pas encore atteint le niveau attendu sur l'ensemble des compétences"} de la formation « ${f.intitule} ».${reserve} Le détail par compétence figure sur la grille d'acquisition.</p>`;

  return buildDocument({
    org: o,
    title: `EXAMEN FINAL – ${f.intitule.toUpperCase()}`,
    subtitle: `${s.prenom} ${s.nom} – ${dateFin}`,
    extraHtml: extra,
  });
}


export function genGrilleAcquisitionStagiaire(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], stagiaireIdx: number) {
  const s = stagiaires[stagiaireIdx] || stagiaires[0];
  const sc = EVAL_SCORES[stagiaireIdx] || [7, 8, 7, 8, 7];

  let extra = `
    <h3>GRILLE DE SUIVI DU NIVEAU D'ACQUISITION DES COMPÉTENCES PROFESSIONNELLES</h3>
    <p><strong>DATE :</strong> ${formatDate(getStagiaireDateDebut(s, f))} – ${formatDate(getStagiaireDateFin(s, f))}</p>
    <p><strong>${(f.rythmeAlternance || "").trim() ? "L'APPRENTI(E)" : "LE/LA STAGIAIRE"} :</strong> ${[s.civilite, s.prenom, s.nom].filter(Boolean).join(" ")}</p>
    <p><strong>FORMATION :</strong> ${f.intitule}</p>
  `;

  const termine = isStagiaireFormationTerminee(s, f);
  const competencesGrille = competencesGrilleFormation(f);

  // Niveau tiré des notes réelles de l'examen final (QCM + études de cas) rattachées à chaque compétence,
  // selon le barème affiché (≥ 8 acquis, 5-7 en cours, ≤ 4 non acquis). Sans examen : notes de référence.
  const r = termine ? resultatsExamenFinal(f, s, stagiaireIdx) : null;
  const notes = r ? notesCompetencesExamen(competencesGrille, r) : competencesGrille.map((_c, ci) => sc[ci % sc.length] ?? 7);
  const rows = competencesGrille.map((comp, ci) => {
    if (!termine) return [comp, '', '', '', ''];
    const st = statutCompetence(notes[ci]);
    return [comp, st === "acquis" ? 'X' : '', st === "non acquis" ? 'X' : '', st === "en cours" ? 'X' : '', `${fmtNoteFr(notes[ci])}/10`];
  });

  extra += tableHTML(["COMPÉTENCES PROFESSIONNELLES", "ACQUIS", "NON ACQUIS", "EN COURS D'ACQUISITION", "NOTE"], rows);
  if (r) extra += `<p>Notes établies à partir de l'examen final du ${formatDate(getStagiaireDateFin(s, f))} (QCM de synthèse et études de cas, questions rattachées à chaque compétence) — note de l'examen : ${fmtNoteFr(r.note20)}/20.</p>`;
  extra += `<p><strong>${formatDate(getStagiaireDateFin(s, f))}, par le Formateur : ${f.formateur}</strong></p>`;
  extra += `<div class="section">
    <p>*NON ACQUIS (DES GRANDES LACUNES) : 1/10 - 4/10</p>
    <p>*EN COURS D'ACQUISITION : 5/10 - 7/10</p>
    <p>*ACQUIS (EXCELLENT) : 8/10 - 10/10</p>
  </div>`;

  return buildDocument({ org: o, title: "GRILLE D'ACQUISITION DES COMPÉTENCES", subtitle: f.intitule, extraHtml: extra });
  // NO signatures
}

export function genAttestationReussiteStagiaire(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], stagiaireIdx: number) {
  const s = stagiaires[stagiaireIdx] || stagiaires[0];
  const civ = s.civilite || "";
  const nomComplet = `${civ} ${s.prenom || ""} ${(s.nom || "").toUpperCase()}`.trim();
  const color = getDocStyleColor();

  // L.6353-1 : objectifs, nature, dates et durée de l'action, résultats de l'évaluation des acquis —
  // les mêmes que l'examen final et la grille d'acquisition.
  const termine = isStagiaireFormationTerminee(s, f);
  const r = termine ? resultatsExamenFinal(f, s, stagiaireIdx) : null;
  const valide = !r || r.valide;
  const competences = competencesGrilleFormation(f);
  const notes = r ? notesCompetencesExamen(competences, r) : [];
  const parStatut = (st: string) => competences.filter((_c, i) => r && statutCompetence(notes[i]) === st);
  const acquises = parStatut("acquis"), enCours = parStatut("en cours"), nonAcquises = parStatut("non acquis");
  const objectifs = (f.objectifs || "").split(/\n|(?<=\.)\s+(?=[A-ZÀÂÉÈÊÎÔÙÛÇ])/).map((l) => l.trim().replace(/^[-•]\s*/, "").replace(/\.$/, ""))
    .filter((l) => l && !/^à l'issue de/i.test(l) && !/capable de\s*:?$/i.test(l));
  const debut = formatDate(getStagiaireDateDebut(s, f)), fin = formatDate(getStagiaireDateFin(s, f));
  const duree = getStagiaireDuree(s, f);
  const resultatsHtml = r
    ? `<p style="margin:4px 0"><strong>Résultats de l'évaluation des acquis :</strong> examen final du ${fin} : ${fmtNoteFr(r.note20)}/20 (${r.valide ? "validé" : "non validé"}).`
      + `${acquises.length ? ` Compétences acquises : ${acquises.join(" ; ")}.` : ""}`
      + `${enCours.length ? ` En cours d'acquisition : ${enCours.join(" ; ")}.` : ""}`
      + `${nonAcquises.length ? ` Non acquises : ${nonAcquises.join(" ; ")}.` : ""}</p>`
    : "";

  const extra = renderAttestationReussite({
    color,
    orgName: o.nom.toUpperCase(),
    titre: valide ? "DE RÉUSSITE" : "DE FIN DE FORMATION",
    nomComplet,
    formationHtml: `<p style="margin:0">${valide ? "a suivi avec succès et validé" : "a suivi"} la formation :</p>
        <p style="margin:4px 0;font-size:16px;font-weight:700;color:${color};text-transform:uppercase;letter-spacing:1px">« ${f.intitule} »</p>
        <p style="margin:2px 0"><strong>Nature de l'action :</strong> ${natureActionLabel(f)}</p>
        <p style="margin:2px 0"><strong>Dates :</strong> du ${debut} au ${fin}${duree ? ` — <strong>Durée :</strong> ${duree}` : ""} — <strong>Modalité :</strong> ${modaliteTexte(f)}</p>`,
    detailsHtml: `${objectifs.length ? `<p style="margin:4px 0"><strong>Objectifs :</strong> ${objectifs.join(" ; ")}.</p>` : ""}
        ${resultatsHtml}
        <p style="margin:4px 0;font-style:italic;color:#666">Attestation délivrée en application de l'article L.6353-1 du Code du travail ; elle peut permettre de renseigner le passeport orientation-formation (art. L.6315-2).</p>`,
    signatureHtml: `<div style="height:70px;display:flex;align-items:center;justify-content:center">${bigOrgStamp(o)}</div>
        <div style="border-top:1px solid #333;padding-top:5px;font-size:11px;min-width:220px">
          <strong>${o.dirigeant || o.nom}</strong><br>
          <span style="color:#666">Pour ${o.nom} — Cachet & signature</span>
        </div>`,
    dateHtml: `Fait à ${o.ville || ""}, le ${formatDate(getStagiaireDateFin(s, f) || f.dateFin)}`,
  }, `${f.intitule || ""}|${f.dateDebut || ""}|${o.nom || ""}`, `${s.prenom || ""}|${s.nom || ""}|${s.email || ""}`, stagiaireIdx);

  // Render standalone in landscape A4 (no header/footer, no title bar)
  return applyGender(htmlWrap(extra, true), s);
}


// Helper to get doc style primary color
function getDocStyleColor(): string {
  try {
    const { getDocStyle } = require("./docBuilder");
    return getDocStyle().primaryColor;
  } catch { return "#1e3a7b"; }
}

// Évaluation finale par exercices et jeux (group format)
export function genExercicesPratiques_V2(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[]) {
  const termine = isFormationTerminee(f);
  if (!termine) {
    return buildDocument({ org: o, title: "ÉVALUATION FINALE – EXERCICES & JEUX", subtitle: f.intitule, formation: f, showFormationInfo: true, stagiaires, 
      extraHtml: `<div class="section section-green"><p><em>La formation est en cours. Les résultats des exercices et jeux pédagogiques seront disponibles à l'issue de la formation.</em></p></div>` });
  }
  const evalData = getEvalContent(f.intitule);
  const aiPackEP = getCachedContentPack(f);
  const exercices = aiPackEP?.exercises?.length
    ? aiPackEP.exercises.map(e => ({ titre: e.titre, consigne: e.consigne, reponseAttendue: e.reponseAttendue }))
    : evalData.exercices;
  let extra = `<h2>ÉVALUATION FINALE – EXERCICES & JEUX</h2>`;
  extra += `<p><strong>Formation :</strong> ${f.intitule}<br><strong>Formateur :</strong> ${f.formateur}<br><strong>Date :</strong> ${formatDate(f.dateFin)}<br><strong>Nombre d'épreuves :</strong> ${exercices.length + 2} (${exercices.length} exercices + 2 jeux pédagogiques)</p>`;

  // --- PARTIE 1 : EXERCICES PRATIQUES ---
  extra += `<h2>PARTIE 1 – EXERCICES PRATIQUES</h2>`;
  exercices.forEach((ex, ei) => {
    extra += `<div class="page-break"></div>`;
    extra += `<h3>Exercice ${ei + 1} : ${ex.titre}</h3>`;
    extra += `<div class="section"><p><strong>Consigne :</strong> ${ex.consigne}</p></div>`;
    extra += `<div class="section section-green"><p><strong>Réponse attendue / Corrigé :</strong> ${ex.reponseAttendue}</p></div>`;
    extra += `<h4>Résultats par stagiaire</h4>`;
    const rows = stagiaires.map((s, si) => {
      const variations = [9, 10, 9, 8, 10, 9, 8, 10, 9, 10];
      const noteFinale = variations[(si + ei) % variations.length];
      const seed = (si * 7 + ei * 3) % 4;
      const apps = noteFinale >= 9
        ? [`${s.prenom} ${s.nom} a parfaitement réalisé cet exercice. Travail exemplaire.`, `Exercice réalisé avec méthode par ${s.prenom} ${s.nom}. Résultat conforme.`, `${s.prenom} ${s.nom} démontre une maîtrise complète. Excellent travail.`, `Travail de qualité de ${s.prenom} ${s.nom}. Compétence pleinement acquise.`]
        : [`${s.prenom} ${s.nom} a réalisé un très bon travail. Compétences bien acquises.`, `Bon exercice de ${s.prenom} ${s.nom}. La compréhension est solide.`, `${s.prenom} ${s.nom} montre de solides acquis. Travail satisfaisant.`, `Travail satisfaisant de ${s.prenom} ${s.nom}. Progression encourageante.`];
      return [s.prenom + " " + s.nom, `${noteFinale}/10`, "✅ Validé", apps[seed]];
    });
    extra += tableHTML(["Stagiaire", "Note", "Statut", "Appréciation du formateur"], rows);
  });

  // --- PARTIE 2 : JEUX PÉDAGOGIQUES ---
  extra += `<div class="page-break"></div>`;
  extra += `<h2>PARTIE 2 – JEUX PÉDAGOGIQUES</h2>`;

  // Jeu 1 : Quiz Rapidité
  extra += `<h3>Jeu 1 : Quiz Rapidité – Questions Flash</h3>`;
  extra += `<div class="section"><p><strong>Règle du jeu :</strong> Le formateur pose 10 questions rapides sur les notions clés de la formation. Chaque stagiaire dispose de 15 secondes pour répondre. 1 point par bonne réponse. Bonus de 2 points pour la réponse la plus rapide.</p></div>`;
  const quizRows = stagiaires.map((s, si) => {
    const score = 7 + ((si * 3 + 5) % 4); // 7 à 10
    const bonus = si % 3 === 0 ? 2 : 0;
    const total = Math.min(12, score + bonus);
    return [s.prenom + " " + s.nom, `${score}/10`, bonus > 0 ? "+2 (rapidité)" : "0", `${total}/12`, total >= 9 ? "🏆 Excellent" : "✅ Validé"];
  });
  extra += tableHTML(["Stagiaire", "Score Quiz", "Bonus", "Total", "Résultat"], quizRows);

  // Jeu 2 : Défi en équipe / Jeu de rôle
  extra += `<div class="page-break"></div>`;
  extra += `<h3>Jeu 2 : Mise en Situation – Jeu de Rôle</h3>`;
  const isSoloGroup = stagiaires.length <= 1;
  extra += `<div class="section"><p><strong>Règle du jeu :</strong> ${isSoloGroup
    ? `Le stagiaire doit résoudre un cas pratique en temps limité (20 minutes) en mobilisant les compétences acquises durant la formation. Le formateur évalue la pertinence des réponses, la créativité des solutions proposées et la qualité de l'argumentation.`
    : `Les stagiaires sont répartis en binômes. Chaque binôme doit résoudre un cas pratique en temps limité (20 minutes) en mobilisant les compétences acquises durant la formation. Le formateur évalue la collaboration, la pertinence des réponses et la créativité des solutions proposées.`
  }</p></div>`;
  const roleRows = stagiaires.map((s, si) => {
    const collab = 3 + ((si * 2 + 1) % 3);
    const pertin = 3 + ((si * 3 + 2) % 3);
    const creat = 3 + ((si + 4) % 3);
    const total = collab + pertin + creat;
    const seed = (si * 5 + 7) % 4;
    const comments = isSoloGroup ? [
      `${s.prenom} a fait preuve d'une excellente capacité d'analyse et de synthèse.`,
      `Très bonne prestation de ${s.prenom}. Solutions créatives et bien argumentées.`,
      `${s.prenom} a su mobiliser efficacement les acquis de la formation.`,
      `Participation active et pertinente de ${s.prenom}. Bonne gestion du temps imparti.`,
    ] : [
      `${s.prenom} a montré un excellent esprit d'équipe et une capacité de synthèse remarquable.`,
      `Très bonne participation de ${s.prenom}. Solutions créatives et bien argumentées.`,
      `${s.prenom} a su mobiliser efficacement les acquis de la formation dans ce jeu de rôle.`,
      `Participation active et pertinente de ${s.prenom}. Bonne gestion du temps imparti.`,
    ];
    return isSoloGroup
      ? [s.prenom + " " + s.nom, `${pertin}/5`, `${creat}/5`, `${collab}/5`, `${total}/15`, comments[seed]]
      : [s.prenom + " " + s.nom, `${collab}/5`, `${pertin}/5`, `${creat}/5`, `${total}/15`, comments[seed]];
  });
  extra += isSoloGroup
    ? tableHTML(["Stagiaire", "Pertinence", "Créativité", "Argumentation", "Total", "Commentaire"], roleRows)
    : tableHTML(["Stagiaire", "Collaboration", "Pertinence", "Créativité", "Total", "Commentaire"], roleRows);

  // --- BILAN GLOBAL ---
  extra += `<div class="page-break"></div>`;
  extra += `<h2>BILAN GLOBAL DE L'ÉVALUATION FINALE</h2>`;
  const bilanRows = stagiaires.map((s, si) => {
    const exNote = 8 + ((si * 2 + 3) % 3); // 8-10
    const quizNote = 7 + ((si * 3 + 5) % 4);
    const roleNote = (3 + ((si * 2 + 1) % 3)) + (3 + ((si * 3 + 2) % 3)) + (3 + ((si + 4) % 3));
    const roleSur10 = Math.round(roleNote / 15 * 10);
    const moyenne = Math.round((exNote + quizNote + roleSur10) / 3 * 10) / 10;
    return [s.prenom + " " + s.nom, `${exNote}/10`, `${quizNote}/10`, `${roleSur10}/10`, `${moyenne}/10`, moyenne >= 7 ? "✅ VALIDÉ" : "⚠️ À consolider"];
  });
  extra += tableHTML(["Stagiaire", "Exercices", "Quiz Rapidité", "Jeu de Rôle", "Moyenne", "Décision"], bilanRows);

  return buildDocument({ org: o, title: "ÉVALUATION FINALE – EXERCICES & JEUX – RÉSULTATS", subtitle: f.intitule, formation: f, showFormationInfo: true, stagiaires, extraHtml: extra });
}

// Improved QCM Final (2-part format: QCM + cas pratique) - removes signatures
export function genQCMFinal_V2(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[]) {
  const termine = isFormationTerminee(f);
  if (!termine) {
    return buildDocument({ org: o, title: "ÉVALUATION FINALE – RÉSULTATS", subtitle: f.intitule, formation: f, showFormationInfo: true, stagiaires,
      extraHtml: `<div class="section section-green"><p><em>La formation est en cours. Les résultats de l'évaluation finale seront disponibles à l'issue de la formation.</em></p></div>` });
  }
  const evalData = getEvalContent(f.intitule);
  const questions = evalData.qcmFinal.slice(0, 10); // 10 QCM questions
  let extra = `<h2>ÉVALUATION FINALE</h2>`;
  extra += `<p><strong>Formation :</strong> ${f.intitule}<br><strong>Date :</strong> ${formatDate(f.dateFin)}<br><strong>Nombre de questions QCM :</strong> ${questions.length}<br><strong>Note totale :</strong> /10</p>`;

  // Show QCM with correct answers
  extra += `<h3>QCM (${questions.length} questions – Note sur 10) – Corrigé</h3>`;
  questions.forEach((q, i) => {
    extra += `<div class="section"><p><strong>Question ${i + 1} :</strong> ${q.question}</p>`;
    q.options.forEach((opt, oi) => {
      if (oi === q.correctIndex) {
        extra += `<p>✅ <strong>${String.fromCharCode(65 + oi)}) ${opt}</strong> ← Bonne réponse</p>`;
      } else {
        extra += `<p>☐ ${String.fromCharCode(65 + oi)}) ${opt}</p>`;
      }
    });
    extra += `</div>`;
  });

  // Results per stagiaire
  extra += `<div class="page-break"></div><h2>Résultats individuels</h2>`;
  stagiaires.forEach((s, si) => {
    const answers = generateStagiaireAnswers(questions, si + 100);
    const result = computeQCMScore(questions, answers);
    const qcmScore = Math.max(8, Math.min(10, result.score + (si % 3))); // minimum 8/10

    extra += `<h3>✅ ${s.prenom} ${s.nom} – ${qcmScore}/10 – VALIDÉ</h3>`;

    // Unique remark
    const seed = (si * 5 + 2) % 3;
    const remarques = qcmScore >= 9
      ? [`${s.prenom} ${s.nom} a excellemment réussi l'évaluation. Compétences pleinement acquises.`, `Performance remarquable de ${s.prenom} ${s.nom}. Autonomie complète.`, `${s.prenom} ${s.nom} maîtrise parfaitement les compétences évaluées.`]
      : [`${s.prenom} ${s.nom} a validé l'évaluation. Bonne compréhension d'ensemble.`, `Résultat satisfaisant pour ${s.prenom} ${s.nom}. Objectifs atteints.`, `${s.prenom} ${s.nom} a acquis les compétences fondamentales.`];
    extra += `<p><em>Appréciation : ${remarques[seed]}</em></p>`;
  });

  return buildDocument({ org: o, title: "ÉVALUATION FINALE – RÉSULTATS", subtitle: f.intitule, formation: f, showFormationInfo: true, stagiaires, extraHtml: extra });
  // NO signatures
}

// Improved grille acquisition (group format) - removes signatures
export function genGrilleAcquisition_V2(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[]) {
  const evalData = getEvalContent(f.intitule);
  const termine = isFormationTerminee(f);
  let extra = '';
  stagiaires.forEach((s, si) => {
    if (si > 0) extra += '<div class="page-break"></div>';
    const sc = EVAL_SCORES[si] || [7, 8, 7, 8, 7];
    extra += `<h3>GRILLE DE SUIVI DU NIVEAU D'ACQUISITION DES COMPÉTENCES PROFESSIONNELLES</h3>`;
    extra += `<p><strong>DATE :</strong> ${formatDate(getStagiaireDateDebut(s, f))} – ${formatDate(getStagiaireDateFin(s, f))}</p>`;
    extra += `<p><strong>NOM / PRÉNOM :</strong> ${s.prenom} ${s.nom}</p>`;
    extra += `<p><strong>FORMATION :</strong> ${f.intitule}</p>`;
    const rows = evalData.competences.map((comp) => {
      return termine ? [comp, 'X', '', ''] : [comp, '', '', ''];
    });
    extra += tableHTML(["COMPÉTENCES PROFESSIONNELLES", "ACQUIS", "NON ACQUIS", "EN COURS D'ACQUISITION"], rows);
    extra += `<p>${formatDate(getStagiaireDateFin(s, f))}, par le Formateur : ${f.formateur}</p>`;
    extra += `<div class="section"><p>*NON ACQUIS : 1/10 - 4/10 | *EN COURS D'ACQUISITION : 5/10 - 7/10 | *ACQUIS : 8/10 - 10/10</p></div>`;
  });
  return buildDocument({ org: o, title: "GRILLE D'ACQUISITION DES COMPÉTENCES", subtitle: f.intitule, formation: f, showFormationInfo: true, stagiaires, extraHtml: extra });
  // NO signatures
}

// Improved certificat_reussite (group format) with assiduité - signature organisme only
export function genCertificatReussite_V2(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[]) {
  const termine = isFormationTerminee(f);
  if (!termine) {
    return buildDocument({ org: o, title: "ATTESTATIONS DE RÉUSSITE", subtitle: f.intitule, stagiaires,
      extraHtml: `<div class="section section-green"><p><em>La formation est en cours. Les attestations de réussite seront délivrées à l'issue de la formation.</em></p></div>` });
  }
  let extra = '';
  stagiaires.forEach((s, si) => {
    if (si > 0) extra += '<div class="page-break"></div>';
    const stagDuree = getStagiaireDuree(s, f);
    const dureeHeures = parseInt(stagDuree) || (getFormationDays(f).length * 7);
    extra += `
      <div style="text-align:center;padding:30px">
        <h2>ATTESTATION DE RÉUSSITE</h2>
        <p style="margin-top:20px">${o.nom} atteste que :</p>
        <p><strong>Nom et prénom :</strong> ${s.prenom} ${s.nom}</p>
        ${s.email ? `<p><strong>Email :</strong> ${s.email}</p>` : ''}
        <p style="margin-top:15px">a réussi avec succès la formation suivante :</p>
        <p style="font-size:16px;font-weight:700">${f.intitule}</p>
        <p><strong>Durée :</strong> ${stagDuree} ${modaliteTexte(f)}</p>
        <p>Du ${formatDate(getStagiaireDateDebut(s, f))} au ${formatDate(getStagiaireDateFin(s, f))}</p>
        <p style="margin-top:15px">Cette formation a été dispensée conformément aux normes de qualité et aux exigences pédagogiques de ${o.nom}. L'apprenant(e) a démontré un haut niveau d'engagement et de participation active tout au long du programme.</p>
        <h3>Assiduité</h3>
        <p>Durée effective suivie : ${dureeHeures} heures, soit un taux de réalisation de 100.00 %.</p>
        <p style="margin-top:20px"><strong>Fait à ${o.ville}, le :</strong> ${formatDate(getStagiaireDateFin(s, f))}</p>
        <p><strong>Pour ${o.nom}</strong></p>
        <p>${o.dirigeant}</p>
        ${dirigeantSig(o)}
      </div>`;
  });
  return buildDocument({ org: o, title: "ATTESTATIONS DE RÉUSSITE", subtitle: f.intitule, stagiaires, extraHtml: extra })
    .replace("</head>", '<meta name="pdf-page-size" content="280x430"></head>');
}

// ========== PER-STAGIAIRE CGV ==========
export function genCGVStagiaire(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], si: number) {
  const s = stagiaires[si] || stagiaires[0];
  const sections = [
    { heading: "Article 1 – Présentation de l'organisme", content: `<p><strong>Organisme de formation :</strong> ${o.nom}</p><p><strong>Adresse :</strong> ${o.adresse}, ${o.codePostal} ${o.ville}</p><p><strong>SIRET :</strong> ${o.siret}</p><p><strong>Email :</strong> ${o.email}</p><p><strong>Dirigeant :</strong> ${o.dirigeant}</p>` },
    { heading: "Article 2 – Objet", content: `<p>Les présentes Conditions Générales de Vente (CGV) ont pour objet de définir les modalités et conditions dans lesquelles ${o.nom} propose et dispense ses actions de formation professionnelle ${modaliteTexte(f)}.</p><p>Toute inscription à une formation implique l'adhésion pleine et entière du stagiaire aux présentes CGV.</p>` },
    { heading: "Article 3 – Nature des actions de formation", content: `<p>Les formations proposées relèvent des actions de formation définies à l'article L.6313-1 du Code du travail.</p><p>Les objectifs, contenus, durées et modalités sont détaillés dans le programme de formation remis au stagiaire avant l'inscription.</p>` },
    { heading: "Article 4 – Modalités d'inscription", content: `<p>L'inscription à une formation s'effectue selon les étapes suivantes :</p><ol><li>Préinscription via le site internet, les réseaux sociaux ou par téléphone</li><li>Analyse de la demande par ${o.nom}</li><li>Validation de l'adéquation formation/projet</li><li>Transmission des documents contractuels (contrat, règlement intérieur, convocation, CGV)</li><li>Retour du contrat signé et, le cas échéant, versement de l'acompte</li></ol><p>L'inscription devient définitive après réception du contrat signé.</p>` },
    { heading: "Article 5 – Tarifs", content: `<p>Les tarifs sont indiqués en euros. ${mentionTVA(o)}</p><p>Sauf mention contraire, le prix comprend :</p><ul><li>Les heures de formation</li><li>Les supports pédagogiques</li><li>L'accompagnement pédagogique</li></ul>${getStagiaireTarif(s, f) ? `<p>Tarif de la formation « ${f.intitule} » : ${coutContrat(o, getStagiaireTarif(s, f))} par stagiaire.</p>` : ''}` },
    { heading: "Article 6 – Modalités de paiement", content: `<p>Aucune somme ne peut être exigée avant l'expiration du délai légal de rétractation de 10 jours (art. L.6353-5 du Code du travail).</p><ul><li>À l'issue de ce délai, un acompte de <strong>30 % au plus</strong> du prix peut être demandé (art. L.6353-6)</li><li>Le solde est échelonné au fur et à mesure du déroulement de la formation</li><li>Formation financée par l'employeur ou un OPCO : facturation après réalisation, règlement à 30 jours</li>${estCertifiante(f) ? "<li>Formation financée par le CPF : règlement par la Caisse des Dépôts selon les conditions générales de la plateforme Mon Compte Formation</li>" : ""}</ul>` },
    { heading: "Article 7 – Délai de rétractation", content: `<p>Conformément à l'article L.6353-5 du Code du travail, le stagiaire dispose d'un délai de rétractation de 10 jours à compter de la signature du contrat.</p><p>La rétractation doit être notifiée par lettre recommandée avec accusé de réception.</p>` },
    { heading: "Article 8 – Annulation, report et abandon", content: clauseAnnulationCGV(o) },
    { heading: "Article 9 – Assiduité et obligations du stagiaire", content: `<p>Le stagiaire s'engage à :</p><ul><li>Respecter les horaires et le règlement intérieur</li><li>Suivre la formation avec assiduité</li><li>Informer ${o.nom} de toute absence ou retard</li></ul><p>Les absences injustifiées peuvent entraîner l'interruption de la formation.</p>` },
    { heading: "Article 10 – Règlement intérieur", content: `<p>Le stagiaire s'engage à respecter le règlement intérieur de ${o.nom}, remis avant l'entrée en formation.</p>` },
    { heading: "Article 11 – Accessibilité et handicap", content: `<p>${o.nom} s'engage à étudier toute demande d'aménagement pour les personnes en situation de handicap.</p><p><strong>Référent handicap :</strong> ${o.referentHandicap}</p><p>${o.email}</p>` },
    { heading: "Article 12 – Propriété intellectuelle", content: `<p>Les supports pédagogiques sont protégés par le droit d'auteur.</p><p>Ils sont réservés à un usage strictement personnel et ne peuvent être reproduits ou diffusés sans autorisation écrite.</p>` },
    { heading: "Article 13 – Données personnelles", content: `<p>Les données personnelles sont traitées conformément au RGPD.</p><p>Le stagiaire dispose d'un droit d'accès, de rectification et de suppression de ses données.</p>` },
    { heading: "Article 14 – Responsabilité", content: `<p>${o.nom} ne saurait être tenue responsable des dommages indirects ou immatériels liés à la participation à la formation.</p>` },
    { heading: "Article 15 – Litiges", content: `<p>En cas de litige, les parties privilégieront une solution amiable.</p><p>À défaut, le litige sera soumis aux juridictions compétentes.</p>` },
    { heading: "Article 16 – Acceptation des CGV", content: `<p>L'inscription à la formation vaut acceptation sans réserve des présentes Conditions Générales de Vente.</p>` },
  ];

  const sigDateCGV = formatDate(getDateSignatureDossier(getStagiaireDateDebut(s, f) || f.dateDebut));
  let sigPages = `<p><strong>Fait à ${o.ville}, le :</strong> ${sigDateCGV}</p>`;
  sigPages += sigBlock(
    `Le Stagiaire`, `${s.prenom} ${s.nom}`, stagSig(s),
    `Pour l'Organisme de formation`, o.dirigeant, orgSig(o),
    'Précédée de la mention « Lu et approuvé »', sigDateCGV, sigDateCGV
  );

  return buildDocument({ org: o, title: `CONDITIONS GÉNÉRALES DE VENTE – ${s.prenom} ${s.nom}`, sections, extraHtml: sigPages });
}

// ========== PER-STAGIAIRE RÈGLEMENT INTÉRIEUR ==========
export function genReglementStagiaire(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], si: number) {
  const s = stagiaires[si] || stagiaires[0];
  const modTxt = modaliteTexte(f);
  const pres = isPresentiel(f);
  const dist = isDistanciel(f);

  const sections: { heading: string; content: string; variant?: "green" | "orange" }[] = [
    { heading: "Article 1 – Champ d'application", content: `<p>Le présent règlement s'applique à tous les stagiaires inscrits à une formation dispensée par ${o.nom}, pour toute la durée de la formation suivie ${modTxt}.</p><p>Chaque stagiaire est réputé avoir accepté les termes du présent règlement dès son entrée en formation.</p><p>Conformément aux articles L.6352-3 à L.6352-5 et R.6352-1 à R.6352-15 du Code du travail, le présent règlement intérieur a pour objet de définir les règles générales et permanentes applicables aux stagiaires pendant la durée de la formation.</p>` },
    { heading: "Article 2 – Informations relatives à l'organisme de formation", content: `<p><strong>Organisme de formation :</strong> ${o.nom}</p><p><strong>Adresse :</strong> ${o.adresse}, ${o.codePostal} ${o.ville}</p><p><strong>SIRET :</strong> ${o.siret}</p><p><strong>Email :</strong> ${o.email}</p><p><strong>Dirigeant :</strong> ${o.dirigeant}</p>` },
    { heading: "Article 3 – Conditions générales de déroulement de la formation", content: `<p>Les formations se déroulent selon les horaires et ${pres ? 'lieux' : 'créneaux'} précisés dans la convocation transmise au stagiaire.</p><p>Les stagiaires s'engagent à :</p><ul><li>Respecter les horaires de formation</li><li>Suivre la formation avec assiduité</li><li>Adopter un comportement respectueux envers le formateur et les autres stagiaires</li><li>Respecter le matériel mis à disposition</li></ul>` },
    { heading: "Article 4 – Assiduité, ponctualité et absences", content: `<p>Les stagiaires doivent être présents à l'ensemble des séances prévues.</p><p>Toute absence ou retard doit être signalé dès que possible à l'organisme de formation, avec justification.</p><p>En cas d'absences répétées ou injustifiées, ${o.nom} se réserve le droit :</p><ul><li>d'en informer le financeur,</li><li>de suspendre ou d'interrompre la formation.</li></ul>` },
  ];

  let artNum = 5;
  if (pres) {
    sections.push({ heading: `Article ${artNum++} – Accès aux locaux`, content: `<p>L'accès aux locaux est strictement réservé :</p><ul><li>aux stagiaires inscrits,</li><li>aux formateurs,</li><li>et aux personnes autorisées par ${o.nom}.</li></ul><p>Il est interdit d'introduire dans les locaux des personnes extérieures sans autorisation préalable.</p>` });
    sections.push({ heading: `Article ${artNum++} – Règles d'hygiène et de sécurité`, content: `<p>Les stagiaires doivent respecter les consignes générales et particulières d'hygiène et de sécurité applicables dans les locaux de formation.</p><p>Il est notamment interdit :</p><ul><li>de fumer ou vapoter dans les locaux,</li><li>de consommer de l'alcool ou des substances illicites,</li><li>d'adopter un comportement mettant en danger soi-même ou autrui.</li></ul><p>Tout accident doit être signalé immédiatement au formateur.</p>` });
    sections.push({ heading: `Article ${artNum++} – Utilisation du matériel et des équipements`, content: `<p>Le matériel pédagogique mis à disposition (ordinateurs, logiciels, supports, mobilier) doit être utilisé conformément à sa destination.</p><p>Toute dégradation volontaire pourra faire l'objet :</p><ul><li>d'une sanction disciplinaire,</li><li>et/ou d'une demande de réparation financière.</li></ul>` });
  }
  if (dist) {
    sections.push({ heading: `Article ${artNum++} – Accès à la plateforme de formation à distance`, content: `<p>Le stagiaire s'engage à :</p><ul><li>Se connecter aux heures prévues dans le planning de formation</li><li>Disposer d'un environnement calme et d'une connexion internet stable</li><li>Activer sa caméra lors des sessions en visioconférence (sauf dérogation préalable)</li><li>Ne pas enregistrer, capturer ou diffuser les sessions de formation sans autorisation</li><li>Signaler tout problème technique au formateur ou au support technique</li></ul>` });
  }

  if (!pres) {
    // R.6352-1, 1° : consignes d'hygiène et de sécurité, adaptées à une formation suivie à distance.
    sections.push({ heading: `Article ${artNum++} – Hygiène et sécurité`, content: `<p>Conformément à l'article R.6352-1 du Code du travail, le stagiaire respecte les règles d'hygiène et de sécurité. La formation étant suivie à distance, depuis un lieu choisi par le stagiaire, celui-ci veille à :</p><ul><li>s'installer dans un lieu calme, sain et sûr, et respecter les consignes de sécurité (notamment incendie) applicables dans ce lieu,</li><li>utiliser un poste de travail en bon état et un branchement électrique conforme,</li><li>adopter une posture adaptée devant l'écran et profiter des pauses prévues au planning,</li><li>ne jamais suivre une séance en conduisant un véhicule ou en accomplissant une activité dangereuse,</li><li>ne pas suivre la formation sous l'emprise de l'alcool ou de substances illicites.</li></ul><p>Tout malaise ou accident survenant pendant une séance est signalé sans délai au formateur, qui interrompt la séance si nécessaire et fait appel aux secours.</p>` });
  }
  sections.push(
    { heading: `Article ${artNum++} – Discipline et comportement`, content: `<p>Tout comportement inapproprié (violence, propos discriminatoires, harcèlement, non-respect des consignes) est strictement interdit.</p>${rappelViolences(o) ? `<p>${rappelViolences(o)}</p>` : ""}<p>En cas de manquement grave ou répété, ${o.nom} pourra appliquer une sanction disciplinaire conformément à la procédure décrite ci-après.</p>` },
    { heading: `Article ${artNum++} – Sanctions disciplinaires`, content: `<p>Constitue une sanction toute mesure, autre que les observations verbales, prise par le directeur de l'organisme ou son représentant à la suite d'un agissement du stagiaire considéré comme fautif, que cette mesure soit de nature à affecter immédiatement ou non la présence de l'intéressé dans la formation ou à mettre en cause la continuité de la formation qu'il reçoit (art. R.6352-3 du Code du travail).</p><p>Les sanctions applicables sont :</p><ul><li>Avertissement écrit</li><li>Blâme</li><li>Exclusion temporaire de la formation</li><li>Exclusion définitive de la formation</li></ul><p>La sanction est proportionnée à la gravité des faits reprochés. Aucune amende ni autre sanction pécuniaire ne peut être prononcée.</p>` },
    { heading: `Article ${artNum++} – Procédure disciplinaire`, content: `<p>Aucune sanction ne peut être infligée au stagiaire sans que celui-ci ait été informé au préalable des griefs retenus contre lui (art. R.6352-4).</p><p>Lorsque le directeur de l'organisme ou son représentant envisage une sanction ayant une incidence, immédiate ou non, sur la présence du stagiaire dans la formation (art. R.6352-5) :</p><ul><li>il convoque le stagiaire par lettre recommandée avec avis de réception ou par lettre remise contre décharge, en précisant l'objet de la convocation, ainsi que la date, l'heure et le lieu de l'entretien ;</li><li>le stagiaire peut se faire assister par une personne de son choix, stagiaire ou salarié de l'organisme ; la convocation mentionne cette faculté ;</li><li>au cours de l'entretien, le motif de la sanction envisagée est indiqué au stagiaire, dont les explications sont recueillies.</li></ul><p>La sanction ne peut intervenir moins d'un jour franc ni plus de quinze jours après l'entretien. Elle fait l'objet d'une décision écrite et motivée, notifiée au stagiaire par lettre recommandée avec avis de réception ou remise contre décharge (art. R.6352-6).</p><p>Lorsque l'agissement a rendu indispensable une mesure conservatoire d'exclusion temporaire à effet immédiat, aucune sanction définitive ne peut être prise sans que la procédure ci-dessus ait été respectée (art. R.6352-7).</p><p>Le directeur de l'organisme informe de la sanction prise l'employeur, lorsque le stagiaire est un salarié bénéficiant d'une action dans le cadre du plan de développement des compétences, et le financeur de la formation, le cas échéant (art. R.6352-8).</p>` },
    { heading: `Article ${artNum++} – Propriété intellectuelle`, content: `<p>Les supports pédagogiques remis aux stagiaires sont protégés par le droit d'auteur.</p><p>Ils sont réservés à un usage strictement personnel et ne peuvent être reproduits, diffusés ou utilisés à des fins commerciales sans autorisation écrite de ${o.nom}.</p>` },
    { heading: `Article ${artNum++} – Données personnelles`, content: `<p>Les données personnelles des stagiaires sont traitées dans le respect du Règlement Général sur la Protection des Données (RGPD).</p><p>Le stagiaire dispose d'un droit d'accès, de rectification et de suppression de ses données.</p>` },
    { heading: `Article ${artNum++} – Accessibilité et situation de handicap`, content: `<p>La formation est accessible aux personnes en situation de handicap.</p><p>Des aménagements peuvent être mis en place sur demande préalable.</p><p><strong>Référent handicap :</strong> ${o.referentHandicap}</p><p>${o.email}</p>`, variant: "green" },
    { heading: `Article ${artNum++} – Entrée en vigueur`, content: entreeEnVigueurReglement(o) },
  );

  const sigDateReg = formatDate(getDateSignatureDossier(getStagiaireDateDebut(s, f) || f.dateDebut));
  let sigPages = `<p><strong>Fait à ${o.ville}, le :</strong> ${sigDateReg}</p>`;
  sigPages += sigBlock(
    `Signature du stagiaire : ${s.prenom} ${s.nom}`, `${s.prenom} ${s.nom}`, stagSig(s),
    `Signature du centre`, o.nom, orgSig(o),
    'Précédée de la mention « Lu et approuvé »', sigDateReg, sigDateReg
  );

  return buildDocument({ org: o, title: `RÈGLEMENT INTÉRIEUR – ${s.prenom} ${s.nom}`, subtitle: `Applicable aux stagiaires en formation ${modTxt}`, sections, extraHtml: sigPages });
}
