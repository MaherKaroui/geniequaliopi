import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Building2, Download, FileUp, Loader2, Users, Workflow, Info, Award, Stamp, Trash2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { fetchEntreprise } from "@/lib/bpfAnalyse";
import { cleFormation, formationRealisee, frDate, grouperSessions, lireDossierPdfEdof, lireExportEdof, type EdofCandidat, type EdofExport } from "@/lib/edofAuto/candidats";
import { readPdf } from "@/lib/stagiaireFileExtractor";
import { reponsesDe, type Epreuve, type Jure } from "@/lib/edofAuto/rs7650Pdf";
import { estGotrm, type InfosGotrm } from "@/lib/edofAuto/gotrm";
import { completerJury, juryInitial } from "@/lib/edofAuto/jury";
import { memoriserJury, signaturesMemorisees } from "@/lib/edofAuto/juryMemorise";
import { construireSujet, genererReponsesGeneriques, type SujetCertification } from "@/lib/edofAuto/generique";
import { estOfficiel, genererPack, resoudreReferentiels, type Referentiel } from "@/lib/edofAuto/pack";
import { cleCandidat, dataUrlEnOctets } from "@/lib/edofAuto/signatures";
import SignatureChamp, { lireImage } from "@/components/SignatureChamp";
import ResultatsEdof, { type ResultatEdof } from "@/components/edof/ResultatsEdof";
import HistoriqueEdof from "@/components/edof/HistoriqueEdof";
import SaisieStagiaire, { STATUT_SAISIE } from "@/components/edof/SaisieStagiaire";
import { NOTE_MAX_RS7121, reponsesRS7121 } from "@/lib/edofAuto/rs7121";
import { useAuth } from "@/hooks/useAuth";
import { ajouterEnvois, chargerFichiers, enregistrer, type Automatisation, type EnvoiMail } from "@/lib/edofAuto/historique";
import { chargerProfil, cleCentre, clePersonne, enregistrerProfil, signaturesDuJury, type ProfilCentre } from "@/lib/edofAuto/profilsCentre";

const sansAccents = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const villeDepuisAdresse = (adresse: string) => adresse.match(/\d{5}\s+(.+)$/)?.[1]?.trim() || "";

export default function AutomatisationEDOF({ espaceGotrm = false }: { espaceGotrm?: boolean } = {}) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [exportEdof, setExportEdof] = useState<EdofExport | null>(null);
  const [nomFichier, setNomFichier] = useState("");
  const [referentiels, setReferentiels] = useState<Record<string, Referentiel>>({});
  const [chargement, setChargement] = useState(false);
  const [realisesSeulement, setRealisesSeulement] = useState(true);
  const [centre, setCentre] = useState({ nom: "", adresse: "", ville: "" });
  /** Informations propres aux modèles d'examen GOTRM (en-tête, pied, habilitation du jury), gardées dans le navigateur. */
  const [infosGotrm, setInfosGotrm] = useState<InfosGotrm>(() => { try { return JSON.parse(localStorage.getItem("edof-gotrm-infos") || "{}"); } catch { return {}; } });
  const majGotrm = (v: Partial<InfosGotrm>) => setInfosGotrm((p) => { const n = { ...p, ...v }; localStorage.setItem("edof-gotrm-infos", JSON.stringify(n)); return n; });
  const [jurys, setJurys] = useState<Record<string, Jure[]>>({});
  const [epreuves, setEpreuves] = useState<Record<string, Epreuve>>({});
  const [recherche, setRecherche] = useState(false);
  const [generation, setGeneration] = useState<{ fait: number; total: number } | null>(null);
  const [tampon, setTampon] = useState<string>();
  const [signatureCentre, setSignatureCentre] = useState<string>();
  const [formateur, setFormateur] = useState("");
  const [signatureFormateur, setSignatureFormateur] = useState<string>();
  const [sigJurys, setSigJurys] = useState<Record<string, (string | undefined)[]>>({});
  // Jury et signatures gardés par certification dès la saisie ; la signature d'un juré revient dès que son nom est saisi.
  useEffect(() => { for (const [code, jury] of Object.entries(jurys)) memoriserJury(code, jury, sigJurys[code]); }, [jurys, sigJurys]);
  useEffect(() => {
    const ajouts = Object.entries(jurys).flatMap(([code, jury]) => { const s = signaturesMemorisees(code, jury, sigJurys[code]); return s ? [[code, s] as const] : []; });
    if (ajouts.length) setSigJurys((s) => ({ ...s, ...Object.fromEntries(ajouts) }));
  }, [jurys]); // eslint-disable-line react-hooks/exhaustive-deps
  const [sigCandidats, setSigCandidats] = useState<Record<string, string | undefined>>({});
  const [resultat, setResultat] = useState<ResultatEdof | null>(null);
  const [rafraichirHist, setRafraichirHist] = useState(0);
  const [profil, setProfil] = useState<ProfilCentre | null>(null);
  const profilApplique = useRef(new Set<string>());

  const candidats = useMemo(
    () => (exportEdof?.candidats || []).filter((c) => !realisesSeulement || formationRealisee(c.statut)),
    [exportEdof, realisesSeulement],
  );
  const certifs = useMemo(() => {
    const m = new Map<string, { code: string; intitule: string; nb: number }>();
    for (const c of candidats) {
      const code = cleFormation(c);
      if (!m.has(code)) m.set(code, { code, intitule: c.intitule, nb: 0 });
      m.get(code)!.nb++;
    }
    return [...m.values()].sort((a, b) => b.nb - a.nb);
  }, [candidats]);
  const codesGenerables = certifs.map((c) => c.code).filter((code) => !!referentiels[code] && estGotrm(code, certifs.find((x) => x.code === code)?.intitule || "") === espaceGotrm);
  const sessions = useMemo(() => grouperSessions(candidats.filter((c) => codesGenerables.includes(cleFormation(c)))), [candidats, codesGenerables.join("|")]);
  const nbRetenus = sessions.reduce((n, s) => n + s.candidats.length, 0);
  const sujets = useMemo(() => {
    const out: Record<string, SujetCertification> = {};
    for (const code of codesGenerables) {
      const ref = referentiels[code];
      if (ref && !estOfficiel(ref)) out[code] = construireSujet(ref);
    }
    return out;
  }, [codesGenerables.join("|"), referentiels]);

  // Profil du centre (jury, formateur, signatures déjà fournis) : chargé dès que le nom du centre est connu.
  const cle = cleCentre(centre.nom);
  useEffect(() => {
    if (!user || !cle) { setProfil(null); return; }
    let annule = false;
    const t = setTimeout(() => {
      chargerProfil(centre.nom).then((p) => { if (!annule) setProfil(p); }).catch(() => { if (!annule) setProfil(null); });
    }, 400);
    return () => { annule = true; clearTimeout(t); };
  }, [user?.id, cle]);

  const codesRefs = Object.keys(referentiels).join("|");
  useEffect(() => {
    if (!profil || profil.cle !== cle) return;
    const fait = profilApplique.current;
    const sig = profil.signatures || {};
    if (!fait.has(`${cle}|base`)) {
      fait.add(`${cle}|base`);
      if (profil.formateur) setFormateur((f) => f || profil.formateur);
      if (sig.formateur) setSignatureFormateur((v) => v || sig.formateur);
      if (sig.tampon) setTampon((v) => v || sig.tampon);
      if (sig.signatureCentre) setSignatureCentre((v) => v || sig.signatureCentre);
    }
    const codes = Object.keys(referentiels).filter((code) => !fait.has(`${cle}|${code}`));
    if (!codes.length) return;
    const jury = profil.jury?.some((j) => j.nom) ? profil.jury : null;
    codes.forEach((code) => fait.add(`${cle}|${code}`));
    if (jury) setJurys((js) => ({ ...js, ...Object.fromEntries(codes.map((code) => [code, completerJury(code, jury.slice(0, code === "RS7121" ? 4 : 3).map((j) => ({ ...j })))])) }));
    setSigJurys((s) => ({
      ...s,
      ...Object.fromEntries(codes.map((code) => [code, signaturesDuJury((jury || []).slice(0, code === "RS7121" ? 4 : 3), sig).map((v, i) => v || s[code]?.[i])])),
    }));
    toast.success(`Jury, formateur et signatures de ${centre.nom} repris`);
  }, [profil, cle, codesRefs]);

  const chercherCentre = async (siret: string) => {
    if (!siret) return;
    setRecherche(true);
    try {
      const e = await fetchEntreprise(siret);
      if (e) setCentre({ nom: e.nom, adresse: e.adresse, ville: villeDepuisAdresse(e.adresse) });
      else toast.warning(`Aucun organisme trouvé pour le SIRET ${siret}`);
    } catch (err: any) {
      toast.error(err.message || "Recherche du centre impossible");
    } finally {
      setRecherche(false);
    }
  };

  /** Un ou plusieurs dossiers « Export_PDF_dossier_n_… » : un stagiaire par PDF. */
  const lireDossiersPdf = async (files: File[]) => {
    const candidats: EdofExport["candidats"] = [];
    const illisibles: string[] = [];
    let centrePdf: typeof centre | null = null;
    for (const f of files) {
      const d = lireDossierPdfEdof(await readPdf(f));
      if (!d) { illisibles.push(f.name); continue; }
      if (!candidats.some((c) => c.numeroDossier === d.candidat.numeroDossier)) candidats.push(d.candidat);
      if (!centrePdf && d.centre.nom) centrePdf = d.centre;
    }
    if (illisibles.length) toast.warning(`Pas un dossier EDOF lisible : ${illisibles.join(", ")}`);
    return { exp: { siret: "", candidats } as EdofExport, centrePdf };
  };

  const importer = async (files: File[]) => {
    if (!files.length) return;
    try {
      const pdfs = files.filter((f) => /\.pdf$/i.test(f.name));
      const lu = pdfs.length ? await lireDossiersPdf(pdfs) : { exp: lireExportEdof(await files[0].arrayBuffer(), files[0].name), centrePdf: null };
      const exp = lu.exp;
      if (!exp.candidats.length) {
        toast.error(pdfs.length ? "Aucun dossier lu dans ce(s) PDF." : "Aucun dossier lu dans ce fichier (colonnes NOM / PRENOM introuvables).");
        return;
      }
      if (lu.centrePdf) setCentre(lu.centrePdf);
      setExportEdof(exp);
      setNomFichier(pdfs.length ? (pdfs.length === 1 ? pdfs[0].name : `${pdfs.length} dossiers PDF`) : files[0].name);
      toast.success(`${exp.candidats.length} dossier${exp.candidats.length > 1 ? "s" : ""} lu${exp.candidats.length > 1 ? "s" : ""}`);
      if (exp.siret) chercherCentre(exp.siret);
      setChargement(true);
      const refs = await resoudreReferentiels(exp.candidats);
      setReferentiels(refs);
      setJurys((j) => Object.fromEntries(Object.keys(refs).map((code) => [code, j[code] || juryInitial(code)])));
    } catch (err: any) {
      toast.error(`Lecture de l'export impossible : ${err.message || err}`);
    } finally {
      setChargement(false);
    }
  };

  /** Stagiaire saisi à la main (sans export EDOF) : ajouté à la liste, référentiel recherché si sa formation est nouvelle. */
  const ajouterManuel = async (c: EdofCandidat) => {
    setExportEdof((e) => ({ siret: e?.siret || "", candidats: [...(e?.candidats || []), c] }));
    setNomFichier((n) => n || "Saisie manuelle");
    toast.success(`${c.prenom} ${c.nom} ajouté(e)`);
    const code = cleFormation(c);
    if (referentiels[code]) return;
    setChargement(true);
    try {
      const refs = await resoudreReferentiels([c]);
      setReferentiels((r) => ({ ...r, ...refs }));
      setJurys((j) => ({ ...j, [code]: j[code] || juryInitial(code) }));
    } catch (err) {
      toast.error(`Référentiel introuvable : ${err instanceof Error ? err.message : err}`);
    } finally {
      setChargement(false);
    }
  };
  const retirerCandidat = (c: EdofCandidat) =>
    setExportEdof((e) => e && { ...e, candidats: e.candidats.filter((x) => x !== c) });

  /** Complète un stagiaire (civilité, date de naissance absentes d'un dossier PDF). */
  const majCandidat = (c: EdofCandidat, patch: Partial<EdofCandidat>) =>
    setExportEdof((e) => e && { ...e, candidats: e.candidats.map((x) => (x === c ? { ...x, ...patch } : x)) });

  /** Import groupé : chaque image est rattachée au stagiaire dont le n° de dossier, ou le nom ET le prénom, figurent dans le nom du fichier. */
  const importerSignaturesStagiaires = async (files: FileList) => {
    let n = 0;
    const ajouts: Record<string, string> = {};
    for (const f of Array.from(files)) {
      const nomF = sansAccents(f.name);
      const c = candidats.find((x) => (x.numeroDossier && nomF.includes(x.numeroDossier)) || (nomF.includes(sansAccents(x.nom)) && nomF.includes(sansAccents(x.prenom))));
      if (c) { ajouts[cleCandidat(c)] = await lireImage(f); n++; }
    }
    setSigCandidats((s) => ({ ...s, ...ajouts }));
    toast[n ? "success" : "warning"](`${n} signature(s) rattachée(s) sur ${files.length} image(s)`);
  };

  const octets = (v?: string) => (v ? dataUrlEnOctets(v) : undefined);

  const manquants = [
    !centre.nom && "nom du centre",
    !centre.adresse && "adresse du centre",
    !centre.ville && "ville du jury",
    ...codesGenerables.filter((code) => (jurys[code] || []).slice(0, 3).some((j) => !j.nom)).map((code) => `les 3 jurés ${code}`),
  ].filter(Boolean) as string[];

  const generer = async () => {
    setGeneration({ fait: 0, total: nbRetenus });
    try {
      const candidatsSig: Record<string, Uint8Array> = {};
      for (const [k, v] of Object.entries(sigCandidats)) if (v) candidatsSig[k] = dataUrlEnOctets(v);
      const contextes = Object.fromEntries(codesGenerables.map((code) => [code, {
        centre,
        siret: exportEdof?.siret || "",
        gotrm: infosGotrm,
        jury: jurys[code],
        formateur,
        epreuve: epreuves[code],
        signatures: {
          formateur: octets(signatureFormateur),
          tamponCentre: octets(tampon),
          signatureCentre: tampon ? undefined : octets(signatureCentre), // tampon seul s'il existe
          jurys: (sigJurys[code] || []).map(octets),
          candidats: candidatsSig,
        },
      }]));
      const fichiers = await genererPack(sessions, contextes, referentiels, undefined, (fait, total) => setGeneration({ fait, total }));
      const formations = Object.fromEntries(certifs.map((c) => [c.code, c.intitule]));
      const generes = sessions.flatMap((s) => s.candidats);
      const nomZip = `Automatisation_EDOF_${exportEdof?.siret || "export"}_${new Date().toISOString().slice(0, 10)}.zip`;
      const r: ResultatEdof = {
        fichiers, candidats: generes, formations, centreNom: centre.nom, nomZip, envois: [],
        meta: {
          name: nomFichier || "Export EDOF", export_name: nomFichier, siret: exportEdof?.siret || "", centre,
          jurys: Object.fromEntries(codesGenerables.map((code) => [code, jurys[code]])),
          resume: { formations: certifs.filter((c) => codesGenerables.includes(c.code)), candidats: generes, epreuves },
        },
      };
      setResultat(r);
      toast.success(`${fichiers.length} documents générés pour ${nbRetenus} candidat(s)`);
      setTimeout(() => document.getElementById("resultats-edof")?.scrollIntoView({ behavior: "smooth" }), 100);
      if (user) {
        await enregistrerHistorique(r);
        const jures: Record<string, string> = {};
        for (const code of codesGenerables) (jurys[code] || []).forEach((j, i) => { const v = sigJurys[code]?.[i]; if (j.nom && v) jures[clePersonne(j.nom)] = v; });
        enregistrerProfil(user.id, {
          centre, jury: jurys[codesGenerables[0]] || [], formateur,
          signatures: { jures, formateur: signatureFormateur, tampon, signatureCentre },
        }).catch((e) => toast.error(`Profil du centre non enregistré : ${e.message}`));
      }
    } catch (err: any) {
      toast.error(`Génération impossible : ${err.message || err}`);
    } finally {
      setGeneration(null);
    }
  };

  /** Brouillon : stagiaires, centre, jury et horaires enregistrés SANS documents, pour compléter plus tard (« Reprendre »). */
  const enregistrerBrouillon = async () => {
    if (!user || !exportEdof) return;
    try {
      await enregistrer(user.id, {
        name: `Brouillon – ${nomFichier || "Saisie manuelle"}`, export_name: nomFichier, siret: exportEdof.siret || "", centre,
        jurys: Object.fromEntries(Object.keys(referentiels).map((code) => [code, jurys[code]])),
        resume: { formations: certifs, candidats, epreuves },
      }, []);
      setRafraichirHist((n) => n + 1);
      toast.success("Brouillon enregistré dans l'historique : « Reprendre » pour le compléter");
    } catch (e) {
      toast.error(`Brouillon non enregistré : ${e instanceof Error ? e.message : e}`);
    }
  };

  /** Enregistre un résultat dans l'historique (automatique après génération si connecté, ou via le bouton). */
  const enregistrerHistorique = async (r: ResultatEdof) => {
    if (!user) { toast.error("Connectez-vous pour enregistrer dans l'historique."); return; }
    try {
      let a = await enregistrer(user.id, r.meta, r.fichiers);
      if (r.envois.length) a = await ajouterEnvois(a.id, r.envois);
      setResultat((cur) => (cur && cur.fichiers === r.fichiers ? { ...cur, histId: a.id } : cur));
      setRafraichirHist((n) => n + 1);
      toast.success("Enregistré dans l'historique");
    } catch (e: any) {
      toast.error(`Historique non enregistré : ${e.message}`);
    }
  };

  const majEnvois = async (envois: EnvoiMail[]) => {
    const avant = resultat?.envois || [];
    setResultat((r) => (r ? { ...r, envois } : r));
    if (resultat?.histId) {
      // Seuls les nouveaux envois sont transmis : le dossier d'origine reste intact,
      // une nouvelle entrée d'historique est créée avec les envois cumulés.
      const nouveaux = envois.slice(avant.length);
      try {
        const a = await ajouterEnvois(resultat.histId, nouveaux);
        setResultat((r) => (r ? { ...r, histId: a.id } : r));
        setRafraichirHist((n) => n + 1);
      } catch (e: any) { toast.error(`Envois non enregistrés : ${e.message}`); }
    }
  };

  const ouvrirHistorique = async (a: Automatisation) => {
    const fichiers = await chargerFichiers(a);
    setResultat({
      fichiers,
      candidats: (a.resume?.candidats || []) as ResultatEdof["candidats"],
      formations: Object.fromEntries((a.resume?.formations || []).map((f) => [f.code, f.intitule])),
      centreNom: a.centre?.nom || "",
      nomZip: `${a.name.replace(/\.(csv|xlsx?)$/i, "")}.zip`,
      histId: a.id,
      envois: a.envois || [],
      meta: { name: a.name, export_name: a.export_name, siret: a.siret, centre: a.centre, jurys: a.jurys, resume: a.resume },
    });
    setTimeout(() => document.getElementById("resultats-edof")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  /** Recharge un dossier de l'historique dans le formulaire : on complète (jury, horaires…) puis on regénère. */
  const reprendre = async (a: Automatisation) => {
    const exp: EdofExport = { siret: a.siret || "", candidats: (a.resume?.candidats || []) as EdofCandidat[] };
    setExportEdof(exp);
    setNomFichier(a.export_name || a.name);
    setRealisesSeulement(false);
    if (a.centre) setCentre(a.centre);
    setEpreuves(a.resume?.epreuves || {});
    setResultat(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setChargement(true);
    try {
      const refs = await resoudreReferentiels(exp.candidats);
      setReferentiels(refs);
      const enregistres = (a.jurys || {}) as Record<string, Jure[]>;
      setJurys(Object.fromEntries(Object.keys(refs).map((code) => [code, enregistres[code]?.length ? completerJury(code, enregistres[code]) : juryInitial(code)])));
      toast.success(`${exp.candidats.length} stagiaire(s) repris : complétez puis regénérez`);
    } catch (err) {
      toast.error(`Reprise impossible : ${err instanceof Error ? err.message : err}`);
    } finally {
      setChargement(false);
    }
  };

  const setEpreuve = (code: string, patch: Epreuve) => setEpreuves((e) => ({ ...e, [code]: { ...e[code], ...patch } }));

  const setJure = (code: string, i: number, champ: keyof Jure, v: string) =>
    setJurys((js) => ({ ...js, [code]: js[code].map((j, k) => (k === i ? { ...j, [champ]: v } : j)) }));

  const statutCertif = (code: string) => {
    const ref = referentiels[code];
    if (!ref) return { ok: false, label: chargement ? "Recherche du référentiel…" : "—" };
    if (estOfficiel(ref)) return { ok: true, label: `Modèle officiel : ${ref.origine}` };
    return { ok: true, label: `Généré sur le ${ref.origine}` };
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-1"><ArrowLeft className="w-4 h-4" /> Accueil</Button>
            <h1 className="font-bold text-lg flex items-center gap-2"><Workflow className="w-5 h-5 text-primary" /> {espaceGotrm ? "Examen GOTRM" : "Automatisation EDOF"}</h1>
          </div>
          {user && candidats.length > 0 && (
            <Button size="sm" variant="outline" onClick={enregistrerBrouillon} className="gap-1 ml-auto mr-2">
              <Save className="w-4 h-4" /> Enregistrer le brouillon
            </Button>
          )}
          {nbRetenus > 0 && (
            <Button size="sm" onClick={generer} disabled={!!generation || manquants.length > 0} className="gap-1 bg-gradient-hero border-0 text-primary-foreground">
              {generation ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              {generation ? `${generation.fait}/${generation.total} candidats…` : `Générer les documents (${nbRetenus})`}
            </Button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <section className="bg-card rounded-2xl border shadow-card p-6 space-y-4">
          <div>
            <h2 className="font-semibold text-lg">1. Export EDOF</h2>
            <p className="text-sm text-muted-foreground">
              Déposez l'export « Tous les dossiers » de Mon Compte Formation (CSV ou XLSX), ou le PDF d'un seul dossier
              (« Export_PDF_dossier_n_… », plusieurs PDF possibles). Pour chaque stagiaire, quelle que soit
              la formation, 5 documents sont produits — questionnaire de positionnement, attestation sur l'honneur,
              évaluation des connaissances, grille d'évaluation des compétences, feuille d'émargement — plus un PV par session d'examen, avec des réponses
              propres à chaque candidat, écrites à la main : une écriture différente par stagiaire, une seule écriture pour les PV et le jury.
              Les stagiaires peuvent aussi être saisis à la main, sans export.
              Quand le certificateur a fourni ses documents (RS7650 EYES PERFECT, RS7121 TOUPIE MakeUp), ce sont eux qui sont remplis ;
              sinon les documents sont construits sur la fiche officielle France Compétences, ou à défaut sur l'intitulé de la formation.
            </p>
          </div>
          <label className="flex items-center justify-center gap-2 border-2 border-dashed rounded-xl p-6 cursor-pointer hover:bg-muted/40 transition">
            <FileUp className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">{nomFichier || "Choisir l'export EDOF (.csv, .xlsx) ou un ou plusieurs dossiers PDF (Export_PDF_dossier_n_…)"}</span>
            <input type="file" multiple accept=".csv,.xlsx,.xls,.pdf" className="hidden" onChange={(e) => { importer(Array.from(e.target.files || [])); e.target.value = ""; }} />
          </label>
          <SaisieStagiaire onAjouter={ajouterManuel} />
          {exportEdof && (
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <Badge variant="secondary">{exportEdof.candidats.length} dossier{exportEdof.candidats.length > 1 ? "s" : ""}</Badge>
              {exportEdof.siret && <Badge variant="outline">SIRET {exportEdof.siret}</Badge>}
              <label className="flex items-center gap-2">
                <Checkbox checked={realisesSeulement} onCheckedChange={(v) => setRealisesSeulement(!!v)} />
                Seulement les formations réalisées (service fait, sortie, en formation)
              </label>
              {chargement && <span className="flex items-center gap-1 text-muted-foreground"><Loader2 className="w-4 h-4 animate-spin" /> Lecture des fiches France Compétences…</span>}
            </div>
          )}
        </section>

        {certifs.length > 0 && (
          <section className="bg-card rounded-2xl border shadow-card p-6 space-y-3">
            <h2 className="font-semibold text-lg flex items-center gap-2"><Award className="w-5 h-5" /> 2. Certifications de l'export</h2>
            <table className="w-full text-sm">
              <thead><tr className="text-left text-muted-foreground"><th className="p-2">Formation</th><th className="p-2">Intitulé</th><th className="p-2">Dossiers</th><th className="p-2">Documents</th></tr></thead>
              <tbody>
                {certifs.map((c) => {
                  const st = statutCertif(c.code);
                  return (
                    <tr key={c.code} className="border-t">
                      <td className="p-2 font-medium">{c.code}</td>
                      <td className="p-2">{c.intitule}</td>
                      <td className="p-2">{c.nb}</td>
                      <td className={`p-2 text-xs ${st.ok ? "text-emerald-700" : "text-amber-700"}`}>{st.label}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        )}

        {exportEdof && (
          <section className="bg-card rounded-2xl border shadow-card p-6 space-y-4">
            <h2 className="font-semibold text-lg flex items-center gap-2"><Building2 className="w-5 h-5" /> 3. Centre de formation et jurys</h2>
            <div className="grid md:grid-cols-3 gap-3">
              <div className="space-y-1"><Label>Centre de formation</Label><Input value={centre.nom} onChange={(e) => setCentre({ ...centre, nom: e.target.value })} /></div>
              <div className="space-y-1"><Label>Adresse</Label><Input value={centre.adresse} onChange={(e) => setCentre({ ...centre, adresse: e.target.value })} /></div>
              <div className="space-y-1"><Label>Ville du jury / « Fait à »</Label><Input value={centre.ville} onChange={(e) => setCentre({ ...centre, ville: e.target.value })} /></div>
            </div>
            {codesGenerables.some((c) => estGotrm(c)) && (
              <div className="grid md:grid-cols-5 gap-3 border rounded-xl p-3">
                <p className="md:col-span-5 text-xs text-muted-foreground">Examen GOTRM : informations écrites dans les modèles SPACE CONSEILS (laisser vide si inconnu).</p>
                <div className="space-y-1"><Label>Téléphone du centre</Label><Input value={infosGotrm.telephone || ""} onChange={(e) => majGotrm({ telephone: e.target.value })} /></div>
                <div className="space-y-1"><Label>Courriel du centre</Label><Input value={infosGotrm.email || ""} onChange={(e) => majGotrm({ email: e.target.value })} /></div>
                <div className="space-y-1"><Label>N° de déclaration d'activité</Label><Input value={infosGotrm.nda || ""} onChange={(e) => majGotrm({ nda: e.target.value })} /></div>
                <div className="space-y-1"><Label>N° d'habilitation du jury</Label><Input value={infosGotrm.habilitation || ""} onChange={(e) => majGotrm({ habilitation: e.target.value })} /></div>
                <div className="space-y-1"><Label>Habilitation délivrée le</Label><Input type="date" value={infosGotrm.dateHabilitation || ""} onChange={(e) => majGotrm({ dateHabilitation: e.target.value })} /></div>
              </div>
            )}
            {exportEdof.siret && (
              <Button variant="outline" size="sm" onClick={() => chercherCentre(exportEdof.siret)} disabled={recherche} className="gap-1">
                {recherche && <Loader2 className="w-4 h-4 animate-spin" />} Reprendre depuis le SIRET {exportEdof.siret}
              </Button>
            )}
            {codesGenerables.map((code) => (
              <div key={code} className="space-y-2 border rounded-xl p-3">
                <p className="text-sm font-medium">
                  {code === "RS7121" ? "Jury RS7121 (2 membres du jury d'évaluation, le responsable de session, puis le jury de délivrance — vide = le responsable de session)" : `Jury ${code} (3 membres, le premier préside)`}
                  {code === "RS7650" && !(profil && profil.cle === cle && profil.jury?.some((j) => j.nom)) && <span className="text-muted-foreground font-normal"> — repris du PV exemple du certificateur, à confirmer</span>}
                </p>
                {code === "RS7121" && (
                  <div className="grid md:grid-cols-4 gap-2">
                    <div className="space-y-1"><Label className="text-xs">Passage : début</Label><Input type="time" value={epreuves[code]?.debut ?? "14:00"} onChange={(e) => setEpreuve(code, { debut: e.target.value })} /></div>
                    <div className="space-y-1"><Label className="text-xs">Passage : fin (3 h 46)</Label><Input type="time" value={epreuves[code]?.fin ?? "17:46"} onChange={(e) => setEpreuve(code, { fin: e.target.value })} /></div>
                    <div className="space-y-1"><Label className="text-xs">Lieu de la session</Label><Input placeholder={centre.ville || "Ville"} value={epreuves[code]?.lieu ?? ""} onChange={(e) => setEpreuve(code, { lieu: e.target.value })} /></div>
                    <div className="space-y-1"><Label className="text-xs">Référence de session ProCertif</Label><Input value={epreuves[code]?.reference ?? ""} onChange={(e) => setEpreuve(code, { reference: e.target.value })} /></div>
                  </div>
                )}
                {(jurys[code] || []).map((j, i) => (
                  <div key={i} className="grid grid-cols-[60px_1fr_0.6fr_1fr_0.7fr_1fr_auto] gap-2 items-center">
                    <Input value={j.civilite} onChange={(e) => setJure(code, i, "civilite", e.target.value)} />
                    <Input value={j.nom} placeholder="Nom et prénom" onChange={(e) => setJure(code, i, "nom", e.target.value)} />
                    <Input value={j.statut} placeholder="Statut" onChange={(e) => setJure(code, i, "statut", e.target.value)} />
                    <Input value={j.qualite} placeholder="Qualité" onChange={(e) => setJure(code, i, "qualite", e.target.value)} />
                    <Input value={j.telephone ?? ""} placeholder="Téléphone" onChange={(e) => setJure(code, i, "telephone", e.target.value)} />
                    <Input type="email" value={j.email ?? ""} placeholder="E-mail" onChange={(e) => setJure(code, i, "email", e.target.value)} />
                    <SignatureChamp compact libelle={`Signature de ${j.nom || `juré ${i + 1}`}`} valeur={sigJurys[code]?.[i]}
                      onChange={(v) => setSigJurys((s) => { const l = [...(s[code] || [])]; l[i] = v; return { ...s, [code]: l }; })} />
                  </div>
                ))}
              </div>
            ))}
            <div className="border rounded-xl p-3 space-y-2">
              <p className="text-sm font-medium">Formateur (feuilles d'émargement)</p>
              <div className="grid md:grid-cols-[1fr_auto] gap-3 items-center">
                <Input value={formateur} placeholder="Nom et prénom du formateur" onChange={(e) => setFormateur(e.target.value)} />
                <SignatureChamp compact libelle="Signature du formateur" valeur={signatureFormateur} onChange={setSignatureFormateur} />
              </div>
            </div>
            <div className="border rounded-xl p-3 space-y-3">
              <p className="text-sm font-medium flex items-center gap-2"><Stamp className="w-4 h-4" /> Représentant du centre habilité</p>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="space-y-1"><Label>Tampon du centre</Label><SignatureChamp libelle="Tampon du centre" valeur={tampon} onChange={setTampon} /></div>
                <div className="space-y-1">
                  <Label>Signature du représentant {tampon && <span className="text-muted-foreground font-normal">(non utilisée : tampon seul)</span>}</Label>
                  <SignatureChamp libelle="Signature du représentant du centre" valeur={signatureCentre} onChange={setSignatureCentre} />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Pas de tampon ? Créez-le avec le <a className="underline" href="/generateur-tampon" target="_blank" rel="noreferrer">Générateur Tampon</a> puis importez l'image.</p>
            </div>
            {profil && profil.cle === cle && (
              <p className="text-xs text-primary">Jury, formateur et signatures enregistrés pour {centre.nom} : repris automatiquement, mis à jour à chaque génération.</p>
            )}
            <p className="text-xs text-muted-foreground flex gap-1"><Info className="w-4 h-4 shrink-0" />
              Seules les signatures et le tampon fournis ici sont posés dans les documents ; sans image, le cadre reste vide.
            </p>
            {manquants.length > 0 && nbRetenus > 0 && <p className="text-sm text-destructive">À compléter avant génération : {manquants.join(", ")}.</p>}
          </section>
        )}

        {sessions.length > 0 && (
          <section className="bg-card rounded-2xl border shadow-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold text-lg flex items-center gap-2"><Users className="w-5 h-5" /> 4. Sessions d'examen ({sessions.length})</h2>
              <label className="text-sm border rounded-md px-3 py-1.5 cursor-pointer hover:bg-muted/40">
                Importer les signatures des stagiaires ({Object.values(sigCandidats).filter(Boolean).length}/{nbRetenus})
                <input type="file" multiple accept="image/png,image/jpeg" className="hidden" onChange={(e) => { if (e.target.files?.length) importerSignaturesStagiaires(e.target.files); e.target.value = ""; }} />
              </label>
            </div>
            <p className="text-xs text-muted-foreground">Import groupé : une image par stagiaire, nommée avec son n° de dossier CPF ou NOM_Prénom (ex. DUPONT_Marie.png). Ou signez directement dans la colonne Signature.</p>
            {sessions.map((s) => (
              <div key={s.cle} className="border rounded-xl overflow-hidden">
                <div className="bg-muted/50 px-4 py-2 text-sm font-medium">
                  {s.codeCertif} — examen du {frDate(s.dateExamen)} — {s.candidats.length} candidat(s)
                </div>
                <table className="w-full text-xs">
                  <thead><tr className="text-left text-muted-foreground"><th className="p-2">Candidat</th><th className="p-2">Formation</th><th className="p-2">Statut EDOF</th><th className="p-2">Théorie</th><th className="p-2">Compétences</th><th className="p-2">Résultat</th><th className="p-2">Signature</th></tr></thead>
                  <tbody>
                    {s.candidats.map((c) => {
                      let theo = "", comp = "", admis = false;
                      if (s.codeCertif === "RS7121") {
                        const r = reponsesRS7121(c);
                        theo = `${r.note}/${NOTE_MAX_RS7121}`; comp = "—"; admis = r.admis;
                      } else if (s.codeCertif === "RS7650") {
                        const r = reponsesDe(c);
                        theo = `${r.noteTheo}/37`; comp = `${r.noteMiseEnSituation}/6`; admis = r.admis;
                      } else if (sujets[s.codeCertif]) {
                        const sj = sujets[s.codeCertif];
                        const r = genererReponsesGeneriques(sj, c);
                        theo = `${r.noteTheo}/${sj.noteMax}`; comp = `${r.competencesValidees.filter(Boolean).length}/${sj.competences.length}`; admis = r.admis;
                      }
                      return (
                        <tr key={c.numeroDossier + c.nom} className="border-t">
                          <td className="p-2">
                            {c.civilite} {c.nom} {c.prenom}
                            {(!c.civilite || !c.dateNaissance) && (
                              <div className="flex gap-1 mt-1" title="Absent du dossier PDF : à saisir">
                                {!c.civilite && (
                                  <select className="border rounded px-1 h-7 bg-background" value="" onChange={(e) => majCandidat(c, { civilite: e.target.value as EdofCandidat["civilite"] })}>
                                    <option value="">Civilité</option><option value="Mme">Mme</option><option value="M.">M.</option>
                                  </select>
                                )}
                                {!c.dateNaissance && (
                                  <Input type="date" className="h-7 w-36 text-xs" aria-label="Date de naissance" onBlur={(e) => e.target.value && majCandidat(c, { dateNaissance: e.target.value })} />
                                )}
                              </div>
                            )}
                          </td>
                          <td className="p-2">{frDate(c.dateDebut)} → {frDate(c.dateFin)}</td>
                          <td className="p-2">
                            {c.statut}
                            {c.statut === STATUT_SAISIE && (
                              <button type="button" className="ml-2 text-destructive align-middle" title="Retirer ce stagiaire" onClick={() => retirerCandidat(c)}><Trash2 className="w-3.5 h-3.5 inline" /></button>
                            )}
                          </td>
                          <td className="p-2">{theo}</td>
                          <td className="p-2">{comp}</td>
                          <td className="p-2">{admis ? <Badge className="bg-emerald-600">Acquis</Badge> : <Badge variant="destructive">Non acquis</Badge>}</td>
                          <td className="p-2"><SignatureChamp compact libelle={`Signature de ${c.prenom} ${c.nom}`} valeur={sigCandidats[cleCandidat(c)]} onChange={(v) => setSigCandidats((s) => ({ ...s, [cleCandidat(c)]: v }))} /></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ))}
          </section>
        )}
        {resultat && (
          <div id="resultats-edof">
            <ResultatsEdof resultat={resultat} connecte={!!user} onEnvois={majEnvois} onEnregistrer={() => enregistrerHistorique(resultat)} />
          </div>
        )}

        <HistoriqueEdof connecte={!!user} rafraichir={rafraichirHist} onOuvrir={ouvrirHistorique} onReprendre={reprendre} />
      </main>
    </div>
  );
}
