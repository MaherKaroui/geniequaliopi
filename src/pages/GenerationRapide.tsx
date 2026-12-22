import { useEffect, useMemo, useRef, useState } from "react";
import BesoinsFiche from "@/components/BesoinsFiche";
import { questionsFicheKassiopee } from "@/lib/kassiopeeBesoins";
import { useNavigate } from "react-router-dom";
import JSZip from "jszip";
import { toast } from "sonner";
import {
  Zap, ChevronLeft, ChevronDown, ChevronRight, Plus, Trash2, Upload, Eye, Download,
  Loader2, Sparkles, CheckCircle2, AlertTriangle, FileText, Building2, GraduationCap, Users, PenTool, Palette, RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { OrganismeInfo, FormationInfo, StagiaireInfo, DocEntry, DocStyleConfig, DEFAULT_DOC_STYLE } from "@/types/qualiopi";
import { supabase } from "@/integrations/supabase/client";
import { generateDocumentById } from "@/lib/documentGenerator";
import { htmlToPdfBlob } from "@/lib/pdfExport";
import { htmlToWordBlob } from "@/lib/wordExport";
import { adaptHtmlToTypeAction } from "@/lib/adaptTypeAction";
import { genCerfaApprentissagePdf } from "@/lib/cerfaApprentissage";
import { buildDocumentFileName, buildGenericFileName, buildStagiaireFolderName, limiterCheminsZip } from "@/lib/fileNaming";
import { useBackgroundJobs } from "@/lib/backgroundJobs";
import { parseEdofXlsx } from "@/lib/edofParser";
import { extractMultipleStagiairesFromFile, extractionToStagiaire } from "@/lib/stagiaireFileExtractor";
import LogoSignatureUpload from "@/components/LogoSignatureUpload";
import SignatureReferentChamp from "@/components/SignatureReferentChamp";
import SignaturePad from "@/components/SignaturePad";
import DocStyleConfigPanel from "@/components/DocStyleConfigPanel";
import { setDocStyle } from "@/lib/docBuilder";
import { getAutomaticDossierDesign } from "@/lib/dossierDesign";
import { PDF_QUALITY_PRESETS, type PdfQuality } from "@/lib/pdfExport";

import FormationPresetControl from "@/components/FormationPresetControl";
import RapideHistory from "@/components/RapideHistory";
import FakeStagiairesToolbar from "@/components/FakeStagiairesToolbar";
import { Badge } from "@/components/ui/badge";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import { grouperStagiairesParClient } from "@/lib/rapideFacturation";
import RapideDocumentEditor from "@/components/RapideDocumentEditor";
import { rapideDocumentEditKey, resolveRapideDocument } from "@/lib/rapideDocumentEdits";
import { ceder } from "@/lib/arrierePlan";
import { versionReferentiel } from "@/lib/typeAudit";
import { agendaEnLigne } from "@/lib/agendaFormation";
import { agendaPng, preparerCapturesAgenda } from "@/lib/agendaCapture";

/* ------------------------------------------------------------------ */
/* Constantes                                                          */
/* ------------------------------------------------------------------ */

const emptyOrganisme: OrganismeInfo = {
  nom: "", siret: "", adresse: "", codePostal: "", ville: "", telephone: "", email: "",
  siteWeb: "", nda: "", dirigeant: "", responsablePedagogique: "", referentHandicap: "",
  referentQualite: "", poleAdministratif: "", relationEntreprises: "", referentMobilite: "",
  domainesFormation: "", typesActions: [], certifications: "", outilsUtilises: "",
  version: "1", dateMaj: new Date().toISOString().slice(0, 10),
};

const emptyFormation: FormationInfo = {
  intitule: "", objectifs: "", prerequis: "", duree: "", modalites: "", tarif: "",
  programme: "", methodesEvaluation: "", moyensPedagogiques: "", publicVise: "",
  delaiAcces: "", dateDebut: "", dateFin: "", lieu: "", nombreParticipants: "", formateur: "",
  rythmeAlternance: "", typeAction: "actions-formation",
};

const emptyStagiaire: StagiaireInfo = {
  civilite: "", nom: "", prenom: "", email: "", telephone: "", entreprise: "",
  poste: "", dateNaissance: "",
};

const FINANCEURS = ["CPF", "OPCO", "Entreprise", "Personnel", "France Travail", "Région", "Autre"];

const PDF_QUALITIES = PDF_QUALITY_PRESETS;

interface PackDoc {
  key: string;
  label: string;
  folder: string;
  template: string;
  perStagiaire: boolean;
  /** Un document par client : « entreprise » = entreprises seulement ; « tous » = entreprises + particuliers. */
  perClient?: "entreprise" | "tous";
  params?: Record<string, any>;
}

const PACK_DOCS: PackDoc[] = [
  { key: "agenda", label: "CT4 - IND 17 — Capture de l’agenda en ligne", folder: "Critere_4/Indicateur_17", template: "agenda_formation", perStagiaire: true, params: { fi: 0 } },
  { key: "programme", label: "Programme de formation", folder: "01_PROGRAMME", template: "programme_formation", perStagiaire: false, params: { fi: 0 } },
  { key: "contrat", label: "Contrat de formation professionnelle", folder: "02_CONTRAT", template: "contrat_formation_pro_stagiaire", perStagiaire: true },
  { key: "convention", label: "Convention de formation tripartite", folder: "03_CONVENTION", template: "convention_formation_tripartite", perStagiaire: true, perClient: "entreprise" },
  { key: "cgv", label: "Conditions générales de vente", folder: "04_CGV", template: "cgv_stagiaire", perStagiaire: true },
  { key: "ri", label: "Règlement intérieur", folder: "05_REGLEMENT_INTERIEUR", template: "reglement_interieur_stagiaire", perStagiaire: true },
  { key: "emargement", label: "Feuille d'émargement", folder: "06_EMARGEMENT", template: "emargement_stagiaire", perStagiaire: true },
  { key: "connexion", label: "Temps de connexion réel", folder: "07_TEMPS_CONNEXION", template: "temps_connexion_reel", perStagiaire: true, params: { fi: 0 } },
  { key: "organigramme", label: "Organigramme", folder: "08_ORGANIGRAMME", template: "organigramme", perStagiaire: false },
  { key: "ca", label: "Chiffre d'affaires de la session", folder: "09_CHIFFRE_AFFAIRES", template: "ca_session", perStagiaire: false },
  { key: "cerfa", label: "CERFA 10103*14 — contrat d'apprentissage", folder: "10_CERFA", template: "cerfa_apprentissage", perStagiaire: true },
  { key: "devis", label: "Devis", folder: "11_DEVIS", template: "devis_client", perStagiaire: true, perClient: "tous" },
  { key: "facture", label: "Facture", folder: "12_FACTURE", template: "facture_client", perStagiaire: true, perClient: "tous" },
  // Guide V10 (IND 12) : procédure remise à chaque stagiaire avec le règlement intérieur.
  { key: "violences", label: "Procédure violences, harcèlement, discriminations (V10)", folder: "13_PREVENTION_VIOLENCES", template: "v10_procedure_violences", perStagiaire: false },
];

/** Pièces du pack applicables à l'organisme : la procédure IND 12 n'existe qu'en V10. */
export const packDocsPour = (o: OrganismeInfo, f: FormationInfo) => PACK_DOCS.filter((d) =>
  (d.key !== "violences" || versionReferentiel(o) === "V10") && (d.key !== "agenda" || agendaEnLigne(f)));

/** Élément du plan de génération : un document, éventuellement pour un stagiaire ou un client. */
type PlannedDoc = {
  doc: PackDoc;
  /** Stagiaire concerné ; pour un document d'entreprise, porte le nom de l'entreprise (nommage des fichiers). */
  stagiaire: StagiaireInfo | null;
  stagiaireIdx: number | null;
  /** Stagiaires couverts par un document client (convention d'entreprise, devis, facture). */
  idxs?: number[];
  clientNo?: number;
};

/** Paramètres du générateur. Un document de groupe ne fixe pas stagiaireIdx : les dates restent individuelles. */
const paramsFor = (p: PlannedDoc): Record<string, any> => ({
  ...(p.doc.params || {}),
  ...(p.stagiaireIdx !== null ? { stagiaireIdx: p.stagiaireIdx } : {}),
  ...(p.idxs ? { stagiaireIdxs: p.idxs } : {}),
  ...(p.clientNo ? { clientNo: p.clientNo } : {}),
});

const editKeyFor = (item: PlannedDoc, form: FormationInfo, people: StagiaireInfo[]) =>
  rapideDocumentEditKey(item.doc.key, form.typeAction,
    item.idxs ? item.idxs.flatMap(i => people[i] ? [people[i]] : []) : item.stagiaire ? [item.stagiaire] : [],
    Boolean(item.doc.perClient));

const rapidDraftKey = (id: string) => `qualiopi_rapide_draft_v1_${id}`;

/** Documents à produire pour un type de pièce, indépendamment de la sélection. */
function planDoc(doc: PackDoc, stagiaires: StagiaireInfo[]): PlannedDoc[] {
  if (!doc.perStagiaire) return [{ doc, stagiaire: null, stagiaireIdx: null }];
  if (doc.perClient) {
    return grouperStagiairesParClient(stagiaires)
      .map((g, n) => ({ g, clientNo: n + 1 }))
      .filter(({ g }) => doc.perClient === "tous" || g.entreprise)
      .map(({ g, clientNo }) => ({
        doc,
        // Groupe d'entreprise : fichier et dossier au nom de l'entreprise.
        stagiaire: g.idxs.length === 1 ? stagiaires[g.idxs[0]] : { ...emptyStagiaire, nom: g.label },
        stagiaireIdx: g.idxs.length === 1 ? g.idxs[0] : null,
        idxs: g.idxs,
        clientNo,
      }));
  }
  const out: PlannedDoc[] = [];
  stagiaires.forEach((s, i) => {
    if (!s.prenom?.trim() || !s.nom?.trim()) return;
    // Avec entreprise : convention tripartite automatique, jamais de contrat.
    if (doc.key === "contrat" && s.entreprise?.trim()) return;
    out.push({ doc, stagiaire: s, stagiaireIdx: i });
  });
  return out;
}

// rAF coûteux (~16 ms) : une fois tous les 5 documents seulement.
const yieldToBrowser = ceder;

const fileToDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

/**
 * Neutralise l'héritage de la formation d'exemple (SAMPLE_FORMATIONS[0]) fait par
 * _generateDocumentByIdInner : tout champ vide de la page rapide est remplacé par
 * des faits réels (organisme, stagiaires saisis) et jamais par le contenu
 * « prothésie ongulaire » de l'exemple.
 */
const buildFormationSafe = (
  formation: FormationInfo,
  organisme: OrganismeInfo,
  stagiairesValides: StagiaireInfo[],
): FormationInfo => ({
  ...formation,
  dureeSaisiePrioritaire: true,
  lieu: formation.lieu?.trim() || `${organisme.adresse}, ${organisme.codePostal} ${organisme.ville}`,
  formateur: formation.formateur?.trim() || organisme.responsablePedagogique?.trim() || organisme.dirigeant?.trim() || "",
  nombreParticipants: String(formation.nombreParticipants ?? "").trim() || String(stagiairesValides.length),
  rythmeAlternance: String(formation.rythmeAlternance ?? "").trim() || " ",
});

/* ------------------------------------------------------------------ */
/* Bloc repliable                                                      */
/* ------------------------------------------------------------------ */

const Section = ({ step, icon, title, subtitle, done, children, defaultOpen = true, open: openProp, onOpenChange }: {
  step?: string; icon: React.ReactNode; title: string; subtitle?: string; done?: boolean; children: React.ReactNode; defaultOpen?: boolean;
  open?: boolean; onOpenChange?: (open: boolean) => void;
}) => {
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const setOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof value === "function" ? value(open) : value;
    if (onOpenChange) onOpenChange(next);
    else setOpenState(next);
  };
  return (
    <div className="bg-card rounded-2xl border shadow-card overflow-hidden ring-1 ring-transparent hover:ring-primary/20 transition-shadow">
      <button type="button" onClick={() => setOpen(!open)} className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-muted/40 transition-colors">
        {step && (
          <span className="w-9 h-9 shrink-0 rounded-xl bg-gradient-hero text-primary-foreground flex items-center justify-center text-sm font-bold shadow-card">
            {step}
          </span>
        )}
        <span className="text-primary">{icon}</span>
        <span className="flex-1 min-w-0">
          <span className="block font-semibold">{title}</span>
          {subtitle && <span className="block text-xs text-muted-foreground">{subtitle}</span>}
        </span>
        {done && (
          <span className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" /> Complet
          </span>
        )}
        {open ? <ChevronDown className="w-4 h-4 shrink-0 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 shrink-0 text-muted-foreground" />}
      </button>
      {open && <div className="px-5 pb-5 pt-1 space-y-4">{children}</div>}
    </div>
  );
};

const Field = ({ label, required, ...props }: { label: string; required?: boolean } & React.ComponentProps<typeof Input>) => (
  <div className="space-y-1">
    <Label className="text-xs font-medium text-muted-foreground">{label}{required && <span className="text-destructive"> *</span>}</Label>
    <Input {...props} className="bg-background" />
  </div>
);

const SignatureField = ({
  label, value, padKey, openPad, setOpenPad, onChange,
}: {
  label: string; value: string; padKey: string;
  openPad: string | null; setOpenPad: (k: string | null) => void;
  onChange: (url: string) => void;
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const handleFile = (f?: File) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(f);
  };
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <Label className="text-xs font-semibold">{label}</Label>
        {value ? (
          <div className="relative group">
            <img src={value} alt={label} className="h-10 w-auto max-w-[120px] object-contain rounded border bg-background p-0.5" />
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 className="w-2.5 h-2.5" />
            </button>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">Aucune</span>
        )}
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
        <Button type="button" variant="outline" size="sm" className="h-7 text-xs" onClick={() => fileRef.current?.click()}>
          {value ? "Changer" : "Charger"}
        </Button>
        <Button
          type="button" variant="outline" size="sm" className="h-7 text-xs gap-1"
          onClick={() => setOpenPad(openPad === padKey ? null : padKey)}
        >
          <PenTool className="w-3 h-3" /> Dessiner
        </Button>
      </div>
      {openPad === padKey && (
        <SignaturePad
          label={`✍️ ${label}`}
          onSave={(dataUrl) => { onChange(dataUrl); setOpenPad(null); }}
          onCancel={() => setOpenPad(null)}
        />
      )}
    </div>
  );
};



/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const GenerationRapide = () => {
  const navigate = useNavigate();
  const { runJob } = useBackgroundJobs();

  const [organisme, setOrganisme] = useState<OrganismeInfo>(emptyOrganisme);
  const [formation, setFormation] = useState<FormationInfo>(emptyFormation);
  const [sampleFormationKey, setSampleFormationKey] = useState("");
  const [stagiaires, setStagiaires] = useState<StagiaireInfo[]>([{ ...emptyStagiaire }]);
  const [drawingPad, setDrawingPad] = useState<string | null>(null);

  const [loaded, setLoaded] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [historyKey, setHistoryKey] = useState(0);
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);

  const [selected, setSelected] = useState<Record<string, boolean>>(() => {
    try {
      const raw = sessionStorage.getItem("qualiopi_rapide_docs");
      if (raw) return { ...Object.fromEntries(PACK_DOCS.map((d) => [d.key, d.key !== "cerfa"])), ...JSON.parse(raw) };
    } catch { /* ignore */ }
    return Object.fromEntries(PACK_DOCS.map((d) => [d.key, d.key !== "cerfa"]));
  });
  const [exportFormat, setExportFormat] = useState<"pdf" | "doc">(
    () => (sessionStorage.getItem("qualiopi_rapide_fmt") as "pdf" | "doc") || "pdf",
  );
  const [zipMode, setZipMode] = useState<"zip" | "files">(
    () => (sessionStorage.getItem("qualiopi_rapide_zip") as "zip" | "files") || "zip",
  );
  const [pdfQuality, setPdfQuality] = useState<PdfQuality>(() => {
    const saved = sessionStorage.getItem("qualiopi_rapide_pdf_quality") as PdfQuality | null;
    return saved && saved in PDF_QUALITIES ? saved : "high";
  });
  const [automaticStyle, setAutomaticStyle] = useState(() => sessionStorage.getItem("qualiopi_rapide_style_auto") !== "false");
  const [designOffset, setDesignOffset] = useState(() => Number(sessionStorage.getItem("qualiopi_rapide_style_offset") || "0") || 0);
  const [manualStyle, setManualStyle] = useState<DocStyleConfig>(() => {
    try {
      const saved = sessionStorage.getItem("qualiopi_rapide_style_manual");
      return saved ? { ...DEFAULT_DOC_STYLE, ...JSON.parse(saved) } : { ...DEFAULT_DOC_STYLE };
    } catch { return { ...DEFAULT_DOC_STYLE }; }
  });

  const [aiLoading, setAiLoading] = useState(false);
  const aiTriggered = useRef(false);
  const [showContenu, setShowContenu] = useState(false);
  const [importing, setImporting] = useState(false);
  const [cerfaLoadingIdx, setCerfaLoadingIdx] = useState<number | null>(null);
  const [pappersUrl, setPappersUrl] = useState("");
  const [pappersLoading, setPappersLoading] = useState(false);

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewTitle, setPreviewTitle] = useState("");
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [previewBlobUrl, setPreviewBlobUrl] = useState<string | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [editingDoc, setEditingDoc] = useState<PackDoc | null>(null);
  const [editingIndex, setEditingIndex] = useState("0");

  const docFileRef = useRef<HTMLInputElement>(null);
  const edofFileRef = useRef<HTMLInputElement>(null);

  /* ---------- Préremplissage / persistance ---------- */
  useEffect(() => {
    const read = <T,>(keyRapide: string, keyWizard: string, fallback: T): T => {
      for (const k of [keyRapide, keyWizard]) {
        try {
          const raw = sessionStorage.getItem(k);
          if (raw) return JSON.parse(raw) as T;
        } catch { /* ignore */ }
      }
      return fallback;
    };
    void supabase.auth.getUser().then(({ data }) => {
      const id = data.user?.id ?? null;
      setUserId(id);
      let draft: { organisme?: OrganismeInfo; formation?: FormationInfo; stagiaires?: StagiaireInfo[] } | null = null;
      try { if (id) draft = JSON.parse(localStorage.getItem(rapidDraftKey(id)) || "null"); } catch { /* ignore invalid draft */ }
      setOrganisme(draft?.organisme || read("qualiopi_rapide_org", "qualiopi_org", emptyOrganisme));
      setFormation(draft?.formation || read("qualiopi_rapide_form", "qualiopi_form", emptyFormation));
      const st = draft?.stagiaires || read<StagiaireInfo[]>("qualiopi_rapide_stag", "qualiopi_stag", []);
      setStagiaires(st.length > 0 ? st : [{ ...emptyStagiaire }]);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!loaded || !userId) return;
    try { localStorage.setItem(rapidDraftKey(userId), JSON.stringify({ organisme, formation, stagiaires })); }
    catch { toast.error("Sauvegarde locale impossible : enregistrez le dossier dans l’historique."); }
  }, [loaded, userId, organisme, formation, stagiaires]);

  useEffect(() => { if (loaded) sessionStorage.setItem("qualiopi_rapide_org", JSON.stringify(organisme)); }, [organisme, loaded]);
  useEffect(() => { if (loaded) sessionStorage.setItem("qualiopi_rapide_form", JSON.stringify(formation)); }, [formation, loaded]);
  useEffect(() => { if (loaded) sessionStorage.setItem("qualiopi_rapide_stag", JSON.stringify(stagiaires)); }, [stagiaires, loaded]);
  useEffect(() => { sessionStorage.setItem("qualiopi_rapide_docs", JSON.stringify(selected)); }, [selected]);
  useEffect(() => { sessionStorage.setItem("qualiopi_rapide_fmt", exportFormat); }, [exportFormat]);
  useEffect(() => { sessionStorage.setItem("qualiopi_rapide_zip", zipMode); }, [zipMode]);
  useEffect(() => { sessionStorage.setItem("qualiopi_rapide_pdf_quality", pdfQuality); }, [pdfQuality]);
  useEffect(() => { sessionStorage.setItem("qualiopi_rapide_style_auto", String(automaticStyle)); }, [automaticStyle]);
  useEffect(() => { sessionStorage.setItem("qualiopi_rapide_style_offset", String(designOffset)); }, [designOffset]);
  useEffect(() => { sessionStorage.setItem("qualiopi_rapide_style_manual", JSON.stringify(manualStyle)); }, [manualStyle]);

  /* ---------- Modalité → pré-cochage émargement / connexion ---------- */
  useEffect(() => {
    const m = (formation.modalites || "").toLowerCase();
    if (!m) return;
    const distanciel = m.includes("distanciel") && !m.includes("mixte");
    const mixte = m.includes("mixte");
    setSelected((prev) => ({
      ...prev,
      emargement: mixte ? true : !distanciel,
      connexion: mixte ? true : distanciel,
      agenda: agendaEnLigne(formation),
    }));
  }, [formation.modalites]);

  const setOrg = (patch: Partial<OrganismeInfo>) => setOrganisme((o) => ({ ...o, ...patch }));
  const setForm = (patch: Partial<FormationInfo>) => setFormation((f) => ({ ...f, ...patch }));
  const setStag = (idx: number, patch: Partial<StagiaireInfo>) =>
    setStagiaires((list) => list.map((s, i) => (i === idx ? { ...s, ...patch } : s)));

  /* ---------- Formation d'exemple ---------- */
  const loadSampleFormation = (idxStr: string) => {
    const sample = SAMPLE_FORMATIONS[Number(idxStr)];
    if (!sample) return;
    const normModalite = (m?: string) => {
      const v = (m || "").toLowerCase();
      if (v.includes("mixte")) return "Mixte (présentiel et distanciel)";
      if (v.includes("distanciel") && !v.includes("présentiel")) return "Distanciel";
      if (v) return "Présentiel";
      return "";
    };
    // Changer d'exemple remplace tout le contenu de la formation (dates et lieu conservés).
    setFormation((f) => ({
      ...f,
      intitule: sample.intitule || "",
      codeRNCP: sample.codeRNCP || "",
      duree: sample.duree || "",
      modalites: normModalite(sample.modalites),
      tarif: sample.tarif || "",
      formateur: sample.formateur || "",
      nombreParticipants: sample.nombreParticipants || "",
      objectifs: sample.objectifs || "",
      programme: sample.programme || "",
      prerequis: sample.prerequis || "",
      methodesEvaluation: sample.methodesEvaluation || "",
      moyensPedagogiques: sample.moyensPedagogiques || "",
      publicVise: sample.publicVise || "",
      delaiAcces: sample.delaiAcces || "",
    }));
    setShowContenu(true);
    toast.success(`Formation d'exemple chargée : ${sample.intitule}. Vérifiez les dates, le lieu et le tarif.`);
  };




  /* ---------- Pappers ---------- */
  const importPappers = async () => {
    if (!pappersUrl.trim()) { toast.error("Collez un lien Pappers de l'entreprise"); return; }
    setPappersLoading(true);
    try {
      const { data: result, error } = await supabase.functions.invoke("pappers-scrape", { body: { url: pappersUrl.trim() } });
      if (error || !result?.success) throw new Error(result?.error || error?.message || "Erreur inconnue");
      const d = result.data;
      setOrg({
        nom: d.nom || organisme.nom, siret: d.siret || organisme.siret, adresse: d.adresse || organisme.adresse,
        codePostal: d.codePostal || organisme.codePostal, ville: d.ville || organisme.ville,
        dirigeant: d.dirigeant || organisme.dirigeant, nda: d.nda || organisme.nda, siteWeb: d.siteWeb || organisme.siteWeb,
      });
      toast.success("Informations de l'organisme récupérées");
    } catch (e: any) {
      toast.error("Import impossible : " + (e?.message || "erreur inconnue"));
    } finally { setPappersLoading(false); }
  };

  /* ---------- IA formation ---------- */
  const runAI = async () => {
    const nom = formation.intitule.trim();
    if (!nom) { toast.error("Renseignez d'abord l'intitulé de la formation"); return; }
    setAiLoading(true);
    const t = toast.loading("Rédaction du contenu pédagogique… (10–30 s)");
    try {
      const { data, error } = await supabase.functions.invoke("generate-formation-ai", {
        body: { nom, codeRNCP: (formation.codeRNCP || "").trim(), model: "google/gemini-2.5-flash" },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      const ai = data?.formation as Partial<FormationInfo> | undefined;
      if (!ai) throw new Error("Réponse vide");
      // Seuls les champs pédagogiques sont repris : tout ce qui est saisi est conservé.
      setForm({
        objectifs: ai.objectifs || formation.objectifs,
        programme: ai.programme || formation.programme,
        prerequis: ai.prerequis || formation.prerequis,
        methodesEvaluation: ai.methodesEvaluation || formation.methodesEvaluation,
        moyensPedagogiques: ai.moyensPedagogiques || formation.moyensPedagogiques,
        publicVise: ai.publicVise || formation.publicVise,
        delaiAcces: ai.delaiAcces || formation.delaiAcces,
      });
      setShowContenu(true);
      toast.success("Contenu pédagogique complété — relisez-le avant de générer", { id: t });
    } catch (e: any) {
      toast.error("Complétion impossible : " + (e?.message || "erreur inconnue"), { id: t });
    } finally { setAiLoading(false); }
  };

  const onIntituleBlur = () => {
    if (aiTriggered.current || aiLoading) return;
    if (!formation.intitule.trim()) return;
    if (formation.objectifs.trim() || formation.programme.trim()) return;
    aiTriggered.current = true;
    void runAI();
  };

  /* ---------- Imports stagiaires ---------- */
  const importDocument = async (files: FileList | null) => {
    if (!files?.length) return;
    setImporting(true);
    try {
      const ajouts: StagiaireInfo[] = [];
      for (const file of Array.from(files)) {
        const { stagiaires: extraits, entreprise } = await extractMultipleStagiairesFromFile(file);
        for (const ex of extraits) {
          ajouts.push(extractionToStagiaire(ex, { ...emptyStagiaire, entreprise: entreprise || "" }));
        }
      }
      if (ajouts.length === 0) { toast.error("Aucun stagiaire détecté dans ce document"); return; }
      setStagiaires((prev) => {
        const base = prev.filter((s) => s.nom?.trim() || s.prenom?.trim());
        return [...base, ...ajouts];
      });
      toast.success(`${ajouts.length} stagiaire(s) importé(s)`);
    } catch (e: any) {
      toast.error("Lecture impossible : " + (e?.message || "erreur inconnue"));
    } finally {
      setImporting(false);
      if (docFileRef.current) docFileRef.current.value = "";
    }
  };

  const importEdof = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      const buf = await file.arrayBuffer();
      const sessions = parseEdofXlsx(buf);
      if (!sessions.length) { toast.error("Aucune session trouvée dans ce fichier EDOF"); return; }
      const s = sessions[0];
      setFormation((f) => ({ ...f, ...Object.fromEntries(Object.entries(s.formation).filter(([, v]) => v && String(v).trim())) }));
      if (s.stagiaires.length) setStagiaires(s.stagiaires);
      toast.success(`Session importée : ${s.stagiaires.length} stagiaire(s)`);
    } catch (e: any) {
      toast.error("Lecture EDOF impossible : " + (e?.message || "erreur inconnue"));
    } finally {
      setImporting(false);
      if (edofFileRef.current) edofFileRef.current.value = "";
    }
  };

  /* ---------- Import CERFA existant (par stagiaire) ---------- */
  const importCerfa = async (idx: number, file: File | undefined) => {
    if (!file) return;
    setCerfaLoadingIdx(idx);
    const t = toast.loading("Lecture du CERFA…");
    try {
      const dataUrl = await fileToDataUrl(file);
      const { data, error } = await supabase.functions.invoke("extract-cerfa", { body: { fileDataUrl: dataUrl } });
      if (error) {
        const msg = String(error.message || "");
        if (msg.includes("429")) throw new Error("Trop de demandes ou crédits épuisés — réessayez dans quelques minutes");
        throw error;
      }
      if (!data || data.error) throw new Error(data?.error || "Extraction vide");
      const patch: Partial<StagiaireInfo> = {};
      for (const [k, v] of Object.entries(data)) {
        if (typeof v === "string" && v.trim()) {
          const current = (stagiaires[idx] as any)?.[k];
          if (!current || !String(current).trim()) (patch as any)[k] = v.trim();
        }
      }
      if (patch.nom) patch.nom = patch.nom.toUpperCase();
      setStag(idx, patch);
      toast.success("CERFA lu — champs complétés", { id: t });
    } catch (e: any) {
      toast.error("Lecture du CERFA impossible : " + (e?.message || "erreur inconnue"), { id: t });
    } finally { setCerfaLoadingIdx(null); }
  };

  /* ---------- Documents effectifs ---------- */
  const stagiairesValides = useMemo(
    () => stagiaires.filter((s) => s.prenom?.trim() && s.nom?.trim()),
    [stagiaires],
  );

  const conventionPossible = (s: StagiaireInfo) => Boolean(s.entreprise?.trim());

  const planned: PlannedDoc[] = useMemo(
    () => packDocsPour(organisme, formation).filter((doc) => selected[doc.key]).flatMap((doc) => planDoc(doc, stagiaires)),
    [selected, stagiaires, organisme, formation],
  );

  const estimationSec = useMemo(
    () => planned.reduce((sum, p) => sum + (p.doc.key === "cerfa" ? 3 : exportFormat === "pdf" ? PDF_QUALITIES[pdfQuality].seconds : 1), 0),
    [planned, exportFormat, pdfQuality],
  );

  const autoDesign = useMemo(() => getAutomaticDossierDesign(organisme, designOffset), [organisme, designOffset]);
  const effectiveDocStyle = automaticStyle ? autoDesign.style : manualStyle;
  const effectiveDesignName = automaticStyle ? autoDesign.name : "Personnalisé";

  const editingTargets = editingDoc ? planDoc(editingDoc, stagiaires) : [];
  const editingItem = editingTargets[Number(editingIndex)];
  const editingHtml = useMemo(() => {
    if (!editingItem) return "";
    setDocStyle(effectiveDocStyle);
    const safe = buildFormationSafe(formation, organisme, stagiairesValides);
    return resolveRapideDocument(formation, editKeyFor(editingItem, formation, stagiaires), () =>
      adaptHtmlToTypeAction(generateDocumentById(editingItem.doc.key, editingItem.doc.template, paramsFor(editingItem), organisme, safe, stagiaires), safe.typeAction));
  }, [editingDoc, editingIndex, formation, organisme, stagiaires, effectiveDocStyle]);

  /* ---------- Contrôles bloquants ---------- */
  const erreurs = useMemo(() => {
    const e: string[] = [];
    const reqOrg: [keyof OrganismeInfo, string][] = [
      ["nom", "nom de l'organisme"], ["siret", "SIRET"], ["nda", "NDA"], ["adresse", "adresse"],
      ["codePostal", "code postal"], ["ville", "ville"], ["dirigeant", "dirigeant"],
    ];
    for (const [k, label] of reqOrg) if (!String(organisme[k] ?? "").trim()) e.push(`Organisme : ${label}`);

    const reqForm: [keyof FormationInfo, string][] = [
      ["intitule", "intitulé"], ["duree", "durée"], ["dateDebut", "date de début"], ["dateFin", "date de fin"],
      ["tarif", "tarif"], ["modalites", "modalité"], ["objectifs", "objectifs"], ["programme", "programme"],
    ];
    for (const [k, label] of reqForm) if (!String(formation[k] ?? "").trim()) e.push(`Formation : ${label}`);
    const reqPeda: [keyof FormationInfo, string][] = [
      ["prerequis", "prérequis"], ["methodesEvaluation", "méthodes d'évaluation"],
      ["moyensPedagogiques", "moyens pédagogiques"], ["publicVise", "public visé"], ["delaiAcces", "délai d'accès"],
    ];
    for (const [k, label] of reqPeda)
      if (!String(formation[k] ?? "").trim())
        e.push(`Formation : ${label} (cliquez sur « Compléter le contenu pédagogique avec l'IA »)`);
    if (formation.dateDebut && formation.dateFin && formation.dateDebut > formation.dateFin)
      e.push("Formation : la date de début doit précéder la date de fin");

    if (stagiairesValides.length === 0) e.push("Au moins un stagiaire avec prénom et nom");


    if (selected.cerfa) {
      stagiairesValides.forEach((s) => {
        const label = `${s.prenom} ${s.nom}`;
        if (!s.dateNaissance?.trim()) e.push(`CERFA — ${label} : date de naissance`);
        if (!s.entreprise?.trim()) e.push(`CERFA — ${label} : entreprise`);
        if (!s.siretEntreprise?.trim()) e.push(`CERFA — ${label} : SIRET entreprise`);
      });
    }
    return e;
  }, [organisme, formation, stagiairesValides, selected]);

  /* ---------- Aperçu ---------- */
  const openPreview = async (item: PlannedDoc) => {
    const { doc, stagiaireIdx } = item;
    if (previewBlobUrl) { URL.revokeObjectURL(previewBlobUrl); setPreviewBlobUrl(null); }
    setPreviewHtml(null);
    setPreviewTitle(doc.label);
    setPreviewOpen(true);
    setPreviewLoading(true);
    try {
      setDocStyle(effectiveDocStyle);
      const safeFormation = buildFormationSafe(formation, organisme, stagiairesValides);
      if (doc.key === "cerfa") {
        const s = stagiaires[stagiaireIdx ?? 0];
        const blob = await genCerfaApprentissagePdf(organisme, safeFormation, s);
        setPreviewBlobUrl(URL.createObjectURL(blob));
      } else {
        const content = resolveRapideDocument(formation, editKeyFor(item, formation, stagiaires), () => adaptHtmlToTypeAction(generateDocumentById(doc.key, doc.template, paramsFor(item), organisme, safeFormation, stagiaires), safeFormation.typeAction));
        if (exportFormat === "pdf") {
          const blob = await htmlToPdfBlob(content, PDF_QUALITIES[pdfQuality].options);
          setPreviewBlobUrl(URL.createObjectURL(blob));
        } else {
          setPreviewHtml(await preparerCapturesAgenda(content));
        }
      }
    } catch (e: any) {
      toast.error("Aperçu impossible : " + (e?.message || "erreur inconnue"));
      setPreviewOpen(false);
    } finally { setPreviewLoading(false); }
  };

  /* ---------- Téléchargement d'un document seul ---------- */
  const downloadDoc = async (doc: PackDoc) => {
    // Même règle que le pack : avec entreprise → une convention par entreprise ; sans → contrat.
    const cible = planDoc(doc, stagiaires);
    if (doc.perStagiaire && cible.length === 0) { toast.error("Aucun stagiaire concerné par ce document"); return; }

    setDownloadingKey(doc.key);
    const t = toast.loading(`Préparation : ${doc.label}…`);
    try {
      const { saveAs } = await import("file-saver");
      const safeFormation = buildFormationSafe(formation, organisme, stagiairesValides);
      for (const item of cible) {
        const { stagiaire } = item;
        setDocStyle(effectiveDocStyle);
        let blob: Blob;
        let ext: string;
        if (doc.key === "cerfa") {
          if (!stagiaire) throw new Error("Stagiaire manquant pour le CERFA");
          blob = await genCerfaApprentissagePdf(organisme, safeFormation, stagiaire);
          ext = ".pdf";
        } else {
          const content = resolveRapideDocument(formation, editKeyFor(item, formation, stagiaires), () => adaptHtmlToTypeAction(generateDocumentById(doc.key, doc.template, paramsFor(item), organisme, safeFormation, stagiaires), safeFormation.typeAction));
          if (doc.key === "agenda") { blob = await agendaPng(content); ext = ".png"; }
          else if (exportFormat === "pdf") { blob = await htmlToPdfBlob(content, PDF_QUALITIES[pdfQuality].options); ext = ".pdf"; }
          else { blob = await htmlToWordBlob(content); ext = blob.type.includes("officedocument") ? ".docx" : ".doc"; }
        }
        saveAs(blob, buildFileNameStatic(doc, stagiaire ?? null, ext, organisme));
        await yieldToBrowser(16);
      }
      toast.success(`${cible.length} fichier(s) téléchargé(s)`, { id: t });
    } catch (e: any) {
      toast.error("Téléchargement impossible : " + (e?.message || "erreur inconnue"), { id: t });
    } finally {
      setDownloadingKey(null);
    }
  };

  /* ---------- Génération ---------- */


  const handleGenerate = () => {
    if (erreurs.length > 0) {
      toast.error(
        `Génération bloquée — à compléter : ${erreurs.slice(0, 8).join(" · ")}${erreurs.length > 8 ? ` · …et ${erreurs.length - 8} autre(s)` : ""}`,
        { duration: 14000 },
      );
      return;
    }
    if (planned.length === 0) { toast.error("Aucun document sélectionné"); return; }

    const snapOrg = { ...organisme };
    const snapStag = stagiaires.map((s) => ({ ...s }));
    const snapForm = buildFormationSafe(formation, snapOrg, snapStag.filter((s) => s.prenom?.trim() && s.nom?.trim()));
    const snapPlan = planned.map((p) => ({ ...p }));
    const snapFormat = exportFormat;
    const snapZip = zipMode === "zip";
    const snapQuality = pdfQuality;
    const snapStyle = { ...effectiveDocStyle };
    const zipName = buildGenericFileName("PACK_RAPIDE_QUALIOPI", snapOrg.nom, snapOrg.version, snapOrg.dateMaj, ".zip");

    runJob({
      label: "Pack rapide Qualiopi",
      fileName: snapZip ? zipName : undefined,
      autoDownload: snapZip,
      run: async (reporter) => {
        const { saveAs } = await import("file-saver");
        const zip = new JSZip();
        const rootFolder = `PACK_RAPIDE_${(snapOrg.nom || "ORGANISME").toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "")}`;
        const failures: { name: string; reason: string }[] = [];
        const pdfOptions = PDF_QUALITIES[snapQuality].options;

        for (let i = 0; i < snapPlan.length; i++) {
          const item = snapPlan[i];
          const { doc, stagiaire } = item;
          const label = stagiaire ? `${doc.label} — ${stagiaire.prenom} ${stagiaire.nom}` : doc.label;
          reporter.setProgress(Math.round((i / snapPlan.length) * 92));
          reporter.setMessage(`${i + 1}/${snapPlan.length} — ${doc.label}`);
          try {
            setDocStyle(snapStyle);
            let blob: Blob;
            let ext: string;
            if (doc.key === "cerfa") {
              if (!stagiaire) throw new Error("Stagiaire manquant pour le CERFA");
              blob = await genCerfaApprentissagePdf(snapOrg, snapForm, stagiaire);
              ext = ".pdf";
            } else {
              const content = resolveRapideDocument(snapForm, editKeyFor(item, snapForm, snapStag), () => adaptHtmlToTypeAction(generateDocumentById(doc.key, doc.template, paramsFor(item), snapOrg, snapForm, snapStag), snapForm.typeAction));
              if (doc.key === "agenda") { blob = await agendaPng(content); ext = ".png"; }
              else if (snapFormat === "pdf") { blob = await htmlToPdfBlob(content, pdfOptions); ext = ".pdf"; }
              else { blob = await htmlToWordBlob(content); ext = blob.type.includes("officedocument") ? ".docx" : ".doc"; }
            }
            const fileName = buildFileNameStatic(doc, stagiaire, ext, snapOrg);
            const path = stagiaire
              ? `${rootFolder}/${doc.folder}/${buildStagiaireFolderName(stagiaire)}/${fileName}`
              : `${rootFolder}/${doc.folder}/${fileName}`;
            if (snapZip) zip.file(path, blob);
            else saveAs(blob, fileName);
          } catch (err) {
            console.error("[PACK RAPIDE]", label, err);
            failures.push({ name: label, reason: err instanceof Error ? err.message : String(err) });
          }
          await yieldToBrowser(snapFormat === "pdf" ? 16 : 0);
        }

        if (failures.length > 0) {
          const lines = [
            "RAPPORT DES ECHECS DE GENERATION",
            `Total : ${failures.length} document(s) en echec sur ${snapPlan.length}`,
            "",
            ...failures.map((f, i) => `${i + 1}. ${f.name}\n   -> ${f.reason}`),
          ];
          if (snapZip) zip.file(`${rootFolder}/_ECHECS_GENERATION.txt`, lines.join("\n"));
          toast.warning(`${failures.length} document(s) en échec.`);
        }

        if (!snapZip) { reporter.setProgress(100); reporter.setMessage("Terminé"); return; }
        reporter.setMessage("Compression du ZIP…");
        await limiterCheminsZip(zip);
        const blob = await zip.generateAsync({ type: "blob" }, (meta) => reporter.setProgress(92 + meta.percent * 0.08));
        return blob;
      },
    });
    void saveHistorique(snapOrg, snapForm, snapStag);
    toast.success("Génération lancée — suivez la progression en bas à droite");
  };

  /* ---------- Enregistrement automatique dans l'historique ---------- */
  const saveHistorique = async (o: OrganismeInfo, f: FormationInfo, st: StagiaireInfo[]) => {
    if (!userId) return;
    const name = `${o.nom} – ${f.intitule || "Sans formation"}`;
    try {
      const payload = {
        organisme: o as any,
        formation: f as any,
        stagiaires: st as any,
        nb_documents: planned.length,
      };
      const { data: existing } = await supabase
        .from("rapide_generations")
        .select("id")
        .eq("user_id", userId)
        .eq("name", name)
        .limit(1);
      if (existing && existing.length > 0) {
        const { error } = await supabase
          .from("rapide_generations")
          .update({ ...payload, updated_at: new Date().toISOString() })
          .eq("id", (existing[0] as any).id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("rapide_generations").insert({ user_id: userId, name, ...payload });
        if (error) throw error;
      }
      setHistoryKey((k) => k + 1);
      toast.success("Génération enregistrée dans l'historique rapide");
    } catch (e) {
      console.error("[HISTORIQUE RAPIDE]", e);
      toast.error("Enregistrement dans l’historique impossible ; votre dossier reste conservé dans ce navigateur.");
    }
  };

  const cerfaActif = selected.cerfa;
  const orgComplet = (["nom", "siret", "nda", "adresse", "codePostal", "ville", "dirigeant"] as const)
    .every((k) => String(organisme[k] ?? "").trim().length > 0);
  const formComplet = erreurs.filter((e) => e.startsWith("Formation")).length === 0;
  const stagComplet = stagiairesValides.length > 0;

  /* ------------------------------------------------------------------ */
  if (!loaded) return <div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground gap-2">
    <Loader2 className="w-4 h-4 animate-spin" /> Chargement du dossier…
  </div>;
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b bg-gradient-hero text-primary-foreground shadow-card">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 shrink-0 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur-sm">
              <Zap className="w-5 h-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-bold text-lg leading-tight">Génération rapide</span>
              <span className="block text-xs text-primary-foreground/80 truncate">Pack de documents essentiels en moins de 2 minutes</span>
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 rounded-full px-3 py-1.5">
              <FileText className="w-3.5 h-3.5" /> {planned.length} document(s)
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 rounded-full px-3 py-1.5">
              ≈ {estimationSec < 60 ? `${estimationSec} s` : `${Math.round(estimationSec / 60)} min`}
            </span>
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-1 text-primary-foreground hover:bg-white/15 hover:text-primary-foreground">
              <ChevronLeft className="w-4 h-4" /> Accueil
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-5 pb-32">
        {userId && (
          <RapideHistory
            refreshKey={historyKey}
            userId={userId}
            onLoad={(org, form, stag) => {
              setOrganisme(org);
              setFormation(form);
              setStagiaires(stag.length > 0 ? stag : [{ ...emptyStagiaire }]);
            }}
            getCurrentData={() => ({ organisme, formation, stagiaires })}
          />
        )}

        {/* BLOC A — ORGANISME */}
        <Section step="1" icon={<Building2 className="w-5 h-5" />} title="Organisme de formation" subtitle="Les champs marqués * sont obligatoires" done={orgComplet}>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input placeholder="Lien Pappers de l'organisme (optionnel)" value={pappersUrl} onChange={(e) => setPappersUrl(e.target.value)} />
            <Button variant="outline" onClick={importPappers} disabled={pappersLoading} className="gap-2 shrink-0">
              {pappersLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />} Remplir automatiquement
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Field label="Nom" required value={organisme.nom} onChange={(e) => setOrg({ nom: e.target.value })} />
            <Field label="SIRET" required value={organisme.siret} onChange={(e) => setOrg({ siret: e.target.value })} />
            <Field label="NDA" required value={organisme.nda} onChange={(e) => setOrg({ nda: e.target.value })} />
            <Field label="Adresse" required value={organisme.adresse} onChange={(e) => setOrg({ adresse: e.target.value })} />
            <Field label="Code postal" required value={organisme.codePostal} onChange={(e) => setOrg({ codePostal: e.target.value })} />
            <Field label="Ville" required value={organisme.ville} onChange={(e) => setOrg({ ville: e.target.value })} />
            <Field label="Dirigeant" required value={organisme.dirigeant} onChange={(e) => setOrg({ dirigeant: e.target.value })} />
            <Field label="Email" type="email" value={organisme.email} onChange={(e) => setOrg({ email: e.target.value })} />
            <Field label="Téléphone" value={organisme.telephone} onChange={(e) => setOrg({ telephone: e.target.value })} />
            <Field label="Version des documents" value={organisme.version} onChange={(e) => setOrg({ version: e.target.value })} />
            <Field label="Date de mise à jour" type="date" value={organisme.dateMaj} onChange={(e) => setOrg({ dateMaj: e.target.value })} />
          </div>

          <Section icon={<FileText className="w-4 h-4" />} title="Champs optionnels" defaultOpen={false}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <Field label="Responsable pédagogique" value={organisme.responsablePedagogique || ""} onChange={(e) => setOrg({ responsablePedagogique: e.target.value })} />
                <SignatureReferentChamp data={organisme} cle="responsablePedagogique" libelle="responsable pédagogique" onChange={setOrg} />
              </div>
              <div>
                <Field label="Référent qualité" value={organisme.referentQualite || ""} onChange={(e) => setOrg({ referentQualite: e.target.value })} />
                <SignatureReferentChamp data={organisme} cle="referentQualite" libelle="référent qualité" onChange={setOrg} />
              </div>
              <div>
                <Field label="Référent handicap" value={organisme.referentHandicap || ""} onChange={(e) => setOrg({ referentHandicap: e.target.value })} />
                <SignatureReferentChamp data={organisme} cle="referentHandicap" libelle="référent handicap" onChange={setOrg} />
              </div>
              <div>
                <Field label="Pôle administratif" value={organisme.poleAdministratif || ""} onChange={(e) => setOrg({ poleAdministratif: e.target.value })} />
                <SignatureReferentChamp data={organisme} cle="poleAdministratif" libelle="responsable administratif" onChange={setOrg} />
              </div>
              <div>
                <Field label="Relation entreprises" value={organisme.relationEntreprises || ""} onChange={(e) => setOrg({ relationEntreprises: e.target.value })} />
                <SignatureReferentChamp data={organisme} cle="relationEntreprises" libelle="responsable relation entreprises" onChange={setOrg} />
              </div>
              <div>
                <Field label="Référent mobilité nationale et internationale" value={organisme.referentMobilite || ""} onChange={(e) => setOrg({ referentMobilite: e.target.value })} />
                <SignatureReferentChamp data={organisme} cle="referentMobilite" libelle="référent mobilité" onChange={setOrg} />
              </div>
              <Field label="Site web" value={organisme.siteWeb} onChange={(e) => setOrg({ siteWeb: e.target.value })} />
            </div>
            <LogoSignatureUpload
              logoUrl={(organisme as any).logoUrl}
              signatureUrl={organisme.signatureUrl}
              tamponUrl={organisme.tamponUrl}
              onLogoChange={(url) => setOrg({ logoUrl: url } as Partial<OrganismeInfo>)}
              onSignatureChange={(url) => setOrg({ signatureUrl: url } as Partial<OrganismeInfo>)}
              onTamponChange={(url) => setOrg({ tamponUrl: url } as Partial<OrganismeInfo>)}
              organismePrefill={{ nom: organisme.nom, siret: organisme.siret, ville: organisme.ville, codePostal: organisme.codePostal, nda: organisme.nda }}
            />
          </Section>
        </Section>

        {/* BLOC B — FORMATION */}
        <Section step="2" icon={<GraduationCap className="w-5 h-5" />} title="Formation" subtitle="Le contenu pédagogique peut être rédigé automatiquement" done={formComplet}>
          <FormationPresetControl formation={formation} onApply={f => setFormation(f)} />
          <div className="space-y-1">
            <Label className="text-xs">Charger une formation d'exemple (remplace le contenu de la formation)</Label>
            <Select value={sampleFormationKey} onValueChange={(v) => { setSampleFormationKey(v); loadSampleFormation(v); }}>
              <SelectTrigger><SelectValue placeholder="Choisir une formation d'exemple…" /></SelectTrigger>
              <SelectContent>
                {SAMPLE_FORMATIONS.map((sf, i) => (
                  <SelectItem key={i} value={String(i)}>{sf.intitule}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <Field label="Intitulé" required value={formation.intitule} onChange={(e) => setForm({ intitule: e.target.value })} onBlur={onIntituleBlur} />
            </div>
            <Field label="Code RNCP / RS" value={formation.codeRNCP || ""} onChange={(e) => setForm({ codeRNCP: e.target.value })} placeholder="RNCP36223 (optionnel)" />
            <Field label="Durée" required value={formation.duree} onChange={(e) => setForm({ duree: e.target.value })} placeholder="35 heures (5 jours)" />
            <Field label="Date de début" required type="date" value={formation.dateDebut} onChange={(e) => setForm({ dateDebut: e.target.value })} />
            <Field label="Date de fin" required type="date" value={formation.dateFin} onChange={(e) => setForm({ dateFin: e.target.value })} />
            <div className="space-y-1">
              <Label className="text-xs">Modalité<span className="text-destructive"> *</span></Label>
              <Select value={formation.modalites} onValueChange={(v) => setForm({ modalites: v })}>
                <SelectTrigger><SelectValue placeholder="Choisir" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Présentiel">Présentiel</SelectItem>
                  <SelectItem value="Distanciel">Distanciel</SelectItem>
                  <SelectItem value="Mixte (présentiel et distanciel)">Mixte</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Type d'action<span className="text-destructive"> *</span></Label>
              <Select value={formation.typeAction || "actions-formation"} onValueChange={(v) => setForm({ typeAction: v as FormationInfo["typeAction"] })}>
                <SelectTrigger><SelectValue placeholder="Choisir" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="actions-formation">Action de formation</SelectItem>
                  <SelectItem value="bilans-competences">Bilan de compétences</SelectItem>
                  <SelectItem value="vae">VAE</SelectItem>
                  <SelectItem value="apprentissage">CFA / Apprentissage</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Field label="Lieu" value={formation.lieu} onChange={(e) => setForm({ lieu: e.target.value })} />
            <Field label="Tarif" required value={formation.tarif} onChange={(e) => setForm({ tarif: e.target.value })} placeholder="2 100 € TTC" />
            <Field label="Formateur" value={formation.formateur} onChange={(e) => setForm({ formateur: e.target.value })} />
            <Field label="Nombre de participants" value={formation.nombreParticipants} onChange={(e) => setForm({ nombreParticipants: e.target.value })} />
          </div>

          <p className="text-xs text-muted-foreground flex items-start gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" />
            <span>Un champ pédagogique laissé vide serait remplacé par le contenu de la formation d'exemple : complétez-les tous avant de générer.</span>
          </p>
          <button
            type="button"
            onClick={runAI}
            disabled={aiLoading}
            className="flex items-center gap-3 p-3.5 rounded-xl border border-dashed border-primary/40 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent hover:from-primary/15 hover:via-primary/10 transition-colors text-left disabled:opacity-60 w-full"
          >
            <span className="w-9 h-9 shrink-0 rounded-xl bg-gradient-hero text-primary-foreground flex items-center justify-center shadow-card">
              {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold">Compléter le contenu pédagogique avec l'IA</span>
              <span className="block text-xs text-muted-foreground">Rédige objectifs, programme, prérequis et méthodes d'évaluation (10–30 s)</span>
            </span>
          </button>

          <Section icon={<FileText className="w-4 h-4" />} title="Contenu pédagogique (relecture)" open={showContenu} onOpenChange={setShowContenu}>
            <div className="grid grid-cols-1 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">Objectifs<span className="text-destructive"> *</span></Label>
                <Textarea rows={4} value={formation.objectifs} onChange={(e) => setForm({ objectifs: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Programme<span className="text-destructive"> *</span></Label>
                <Textarea rows={6} value={formation.programme} onChange={(e) => setForm({ programme: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Prérequis</Label>
                <Textarea rows={3} value={formation.prerequis} onChange={(e) => setForm({ prerequis: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Méthodes d'évaluation</Label>
                <Textarea rows={3} value={formation.methodesEvaluation} onChange={(e) => setForm({ methodesEvaluation: e.target.value })} />
              </div>
            </div>
          </Section>
        </Section>

        {/* BLOC C — STAGIAIRES */}
        <Section step="3" icon={<Users className="w-5 h-5" />} title={`Stagiaires (${stagiairesValides.length})`} subtitle="Dates et tarif laissés vides = ceux de la formation" done={stagComplet}>
          <FakeStagiairesToolbar value={stagiaires} onChange={setStagiaires} formation={formation} compact />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input ref={docFileRef} type="file" accept=".pdf,.docx,.xlsx,.xls" multiple className="hidden" onChange={(e) => importDocument(e.target.files)} />
            <button
              type="button"
              onClick={() => docFileRef.current?.click()}
              disabled={importing}
              className="flex items-center gap-3 p-3.5 rounded-xl border border-dashed border-primary/40 bg-primary/5 hover:bg-primary/10 transition-colors text-left disabled:opacity-60"
            >
              <span className="w-9 h-9 shrink-0 rounded-xl bg-gradient-hero text-primary-foreground flex items-center justify-center shadow-card">
                {importing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">Importer un document</span>
                <span className="block text-xs text-muted-foreground">PDF, DOCX ou XLSX — plusieurs fichiers possibles</span>
              </span>
            </button>
            <input ref={edofFileRef} type="file" accept=".xlsx,.xls" className="hidden" onChange={(e) => importEdof(e.target.files)} />
            <button
              type="button"
              onClick={() => edofFileRef.current?.click()}
              disabled={importing}
              className="flex items-center gap-3 p-3.5 rounded-xl border border-dashed border-primary/40 bg-primary/5 hover:bg-primary/10 transition-colors text-left disabled:opacity-60"
            >
              <span className="w-9 h-9 shrink-0 rounded-xl bg-muted text-muted-foreground flex items-center justify-center">
                <Upload className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">Importer un export EDOF (.xlsx)</span>
                <span className="block text-xs text-muted-foreground">Formation et stagiaires remplis automatiquement</span>
              </span>
            </button>
          </div>

          <div className="space-y-4">
            {stagiaires.map((s, i) => (
              <div key={i} className="rounded-xl border p-3 space-y-3 bg-muted/20 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <span className="w-6 h-6 rounded-full bg-gradient-hero text-primary-foreground flex items-center justify-center text-[11px] font-bold">
                      {(s.prenom?.trim()?.[0] || (i + 1).toString()).toUpperCase()}
                    </span>
                    Stagiaire {i + 1}{s.prenom?.trim() && s.nom?.trim() ? ` — ${s.prenom} ${s.nom}` : ""}
                    {s.fictif && <Badge variant="secondary" className="text-[10px]">Fictif</Badge>}
                  </span>
                  <Button variant="ghost" size="sm" onClick={() => setStagiaires((l) => l.filter((_, j) => j !== i))} disabled={stagiaires.length === 1}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  <div className="space-y-1">
                    <Label className="text-xs">Civilité</Label>
                    <Select value={s.civilite || ""} onValueChange={(v) => setStag(i, { civilite: v as StagiaireInfo["civilite"] })}>
                      <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="M.">M.</SelectItem>
                        <SelectItem value="Mme">Mme</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Field label="Prénom" required value={s.prenom} onChange={(e) => setStag(i, { prenom: e.target.value })} />
                  <Field label="Nom" required value={s.nom} onChange={(e) => setStag(i, { nom: e.target.value })} />
                  <Field label="Email" value={s.email} onChange={(e) => setStag(i, { email: e.target.value })} />
                  <div className="space-y-1">
                    <Label className="text-xs">Financeur</Label>
                    <Select value={s.financeur || ""} onValueChange={(v) => setStag(i, { financeur: v })}>
                      <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
                      <SelectContent>
                        {FINANCEURS.map((fin) => <SelectItem key={fin} value={fin}>{fin}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <Field label="Date de début" type="date" value={s.dateDebutFormation || ""} onChange={(e) => setStag(i, { dateDebutFormation: e.target.value })} />
                  <Field label="Date de fin" type="date" value={s.dateFinFormation || ""} onChange={(e) => setStag(i, { dateFinFormation: e.target.value })} />
                  <Field label="Tarif individuel" value={s.tarifFormation || ""} onChange={(e) => setStag(i, { tarifFormation: e.target.value })} />
                  <Field label="Entreprise" value={s.entreprise} onChange={(e) => setStag(i, { entreprise: e.target.value })} />
                  <Field label="Responsable entreprise" value={s.responsableEntreprise || ""} onChange={(e) => setStag(i, { responsableEntreprise: e.target.value })} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-border/50">
                  <SignatureField
                    label="Signature stagiaire"
                    value={s.signatureUrl || ""}
                    padKey={`sig-${i}`}
                    openPad={drawingPad}
                    setOpenPad={setDrawingPad}
                    onChange={(url) => setStag(i, { signatureUrl: url })}
                  />
                  <SignatureField
                    label="Signature resp. entreprise"
                    value={s.signatureResponsableUrl || ""}
                    padKey={`resp-${i}`}
                    openPad={drawingPad}
                    setOpenPad={setDrawingPad}
                    onChange={(url) => setStag(i, { signatureResponsableUrl: url })}
                  />
                </div>



                {questionsFicheKassiopee(organisme, formation).length > 0 && (
                  <BesoinsFiche
                    questions={questionsFicheKassiopee(organisme, formation)}
                    reponses={s.besoinsReponses || {}}
                    nbStagiaires={stagiaires.length}
                    onChange={(besoinsReponses) => setStag(i, { besoinsReponses })}
                    onAppliquerATous={(cle, valeurs) => stagiaires.forEach((x, k) => setStag(k, { besoinsReponses: { ...(x.besoinsReponses || {}), [cle]: valeurs } }))}
                  />
                )}
                {cerfaActif && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-amber-800">Apprentissage — CERFA 10103*14</span>
                      <label className="text-xs cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-amber-300 bg-white hover:bg-amber-100">
                        {cerfaLoadingIdx === i ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                        Déposer un CERFA existant (PDF)
                        <input type="file" accept="application/pdf" className="hidden" onChange={(e) => importCerfa(i, e.target.files?.[0])} />
                      </label>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      <Field label="Date de naissance" required type="date" value={s.dateNaissance} onChange={(e) => setStag(i, { dateNaissance: e.target.value })} />
                      <Field label="NIR" value={s.nir || ""} onChange={(e) => setStag(i, { nir: e.target.value })} />
                      <Field label="Nationalité" value={s.nationalite || ""} onChange={(e) => setStag(i, { nationalite: e.target.value })} />
                      <Field label="Adresse" value={s.adresse || ""} onChange={(e) => setStag(i, { adresse: e.target.value })} />
                      <Field label="Code postal" value={s.codePostal || ""} onChange={(e) => setStag(i, { codePostal: e.target.value })} />
                      <Field label="Commune" value={s.commune || ""} onChange={(e) => setStag(i, { commune: e.target.value })} />
                      <Field label="Département de naissance" value={s.departementNaissance || ""} onChange={(e) => setStag(i, { departementNaissance: e.target.value })} />
                      <Field label="Commune de naissance" value={s.communeNaissance || ""} onChange={(e) => setStag(i, { communeNaissance: e.target.value })} />
                      <Field label="Dernier diplôme" value={s.diplome || ""} onChange={(e) => setStag(i, { diplome: e.target.value })} />
                      <Field label="Durée de résidence en France (FLE)" value={s.dureeEnFrance || ""} onChange={(e) => setStag(i, { dureeEnFrance: e.target.value })} placeholder="Moins d'1 an, 1 à 3 ans, 3 à 5 ans, Plus de 5 ans" />
                      <Field label="Entreprise" required value={s.entreprise} onChange={(e) => setStag(i, { entreprise: e.target.value })} />
                      <Field label="SIRET entreprise" required value={s.siretEntreprise || ""} onChange={(e) => setStag(i, { siretEntreprise: e.target.value })} />
                      <Field label="Adresse entreprise" value={s.adresseEntreprise || ""} onChange={(e) => setStag(i, { adresseEntreprise: e.target.value })} />
                      <Field label="Maître d'apprentissage" value={s.responsableEntreprise || ""} onChange={(e) => setStag(i, { responsableEntreprise: e.target.value })} />
                      <Field label="Naissance du maître d'apprentissage" type="date" value={s.dateNaissanceResponsable || ""} onChange={(e) => setStag(i, { dateNaissanceResponsable: e.target.value })} />
                      <Field label="Email du maître d'apprentissage" value={s.emailResponsable || ""} onChange={(e) => setStag(i, { emailResponsable: e.target.value })} />
                      <Field label="Poste occupé" value={s.poste} onChange={(e) => setStag(i, { poste: e.target.value })} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div>
            <button
              type="button"
              onClick={() => setStagiaires((l) => [...l, { ...emptyStagiaire }])}
              className="flex items-center justify-center gap-2 w-full p-3 rounded-xl border border-dashed border-muted-foreground/30 text-sm font-medium text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-colors"
            >
              <Plus className="w-4 h-4" /> Ajouter un stagiaire
            </button>
          </div>

        </Section>

        {/* DOCUMENTS DU PACK */}
        <Section step="4" icon={<FileText className="w-5 h-5" />} title="Documents du pack" subtitle={`${planned.length} document(s) · estimation ≈ ${estimationSec < 60 ? `${estimationSec} s` : `${Math.round(estimationSec / 60)} min`}`} done={erreurs.length === 0}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
            {packDocsPour(organisme, formation).map((doc, docIdx) => {
              const conventionGrisee = doc.key === "convention" && stagiairesValides.length > 0 && stagiairesValides.every((s) => !conventionPossible(s));
              const contratGrisee = doc.key === "contrat" && stagiairesValides.length > 0 && stagiairesValides.every((s) => conventionPossible(s));
              const grisee = conventionGrisee || contratGrisee;
              const count = planned.filter((p) => p.doc.key === doc.key).length;
              const apercu = planned.find((p) => p.doc.key === doc.key) ?? planDoc(doc, stagiaires)[0] ?? { doc, stagiaire: null, stagiaireIdx: doc.perStagiaire ? 0 : null };
              const unite = doc.perClient === "entreprise" ? "1 par entreprise" : doc.perClient === "tous" ? "1 par entreprise ou particulier" : "1 par stagiaire";
              const actif = !!selected[doc.key] && !grisee;
              return (
                <div
                  key={doc.key}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("[data-no-check]")) return;
                    if (!grisee) setSelected((p) => ({ ...p, [doc.key]: !p[doc.key] }));
                  }}
                  className={`group flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    grisee
                      ? "opacity-60 cursor-not-allowed"
                      : actif
                        ? "border-primary/50 bg-primary/5 shadow-card ring-1 ring-primary/20"
                        : "border-border hover:border-primary/30 hover:bg-muted/30 hover:shadow-card"
                  }`}
                >
                  <span
                    className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center text-sm font-bold transition-colors ${
                      actif
                        ? "bg-gradient-hero text-primary-foreground shadow-card"
                        : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                    }`}
                  >
                    {docIdx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold truncate">{doc.label}</p>
                      {actif && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary bg-primary/10 border border-primary/25 px-1.5 py-0.5 rounded-full shrink-0">
                          {doc.perStagiaire ? `×${count}` : "×1"}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {conventionGrisee
                        ? "Sans entreprise, il s'agit d'un contrat bilatéral et non d'une convention."
                        : contratGrisee
                          ? "Avec entreprise, la convention tripartite remplace automatiquement le contrat."
                          : doc.perStagiaire ? `${unite}${actif ? ` — ${count} document(s)` : ""}` : "1 exemplaire"}
                    </p>
                  </div>
                  {doc.key !== "cerfa" && (
                    <Button data-no-check variant="outline" size="sm" disabled={grisee || planDoc(doc, stagiaires).length === 0}
                      onClick={() => { setEditingIndex("0"); setEditingDoc(doc); }}
                      title="Modifier" aria-label={`Modifier : ${doc.label}`} className="h-8 w-8 p-0 shrink-0 rounded-lg">
                      <PenTool className="w-4 h-4" />
                    </Button>
                  )}
                  <Button
                    data-no-check
                    variant="outline"
                    size="sm"
                    onClick={() => openPreview(apercu)}
                    title="Aperçu"
                    aria-label={`Aperçu : ${doc.label}`}
                    className="h-8 w-8 p-0 shrink-0 rounded-lg"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    data-no-check
                    variant="outline"
                    size="sm"
                    disabled={downloadingKey !== null || conventionGrisee}
                    onClick={() => downloadDoc(doc)}
                    title={`Télécharger ${doc.perStagiaire ? `(${unite})` : ""}`}
                    aria-label={`Télécharger : ${doc.label}`}
                    className="h-8 w-8 p-0 shrink-0 rounded-lg"
                  >
                    {downloadingKey === doc.key ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                  </Button>
                  <Checkbox
                    checked={!!selected[doc.key]}
                    disabled={conventionGrisee}
                    onCheckedChange={(v) => setSelected((p) => ({ ...p, [doc.key]: v === true }))}
                    className="shrink-0"
                  />
                </div>
              );
            })}
          </div>

          {estimationSec > 120 && (
            <div className="flex gap-2 p-3 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-sm">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>La génération dépassera 2 minutes. Passez en format Word ou réduisez le nombre de stagiaires pour aller plus vite.</p>
            </div>
          )}
        </Section>

        {/* DESIGN DU DOSSIER */}
        <Section step="5" icon={<Palette className="w-5 h-5" />} title="Design du dossier" subtitle={`${effectiveDesignName} · ${effectiveDocStyle.theme}`} defaultOpen={false}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border bg-muted/20 p-4">
            <div className="flex items-center gap-3 flex-1">
              <Switch checked={automaticStyle} onCheckedChange={setAutomaticStyle} id="automatic-design" />
              <div>
                <Label htmlFor="automatic-design" className="font-semibold">Automatique — un design unique par organisme</Label>
                <p className="text-xs text-muted-foreground mt-0.5">Le même organisme retrouve toujours la même charte.</p>
              </div>
            </div>
            {automaticStyle && (
              <Button type="button" variant="outline" size="sm" onClick={() => setDesignOffset((value) => value + 1)} className="gap-2 shrink-0">
                <RefreshCw className="w-4 h-4" /> Autre design
              </Button>
            )}
          </div>

          <div className="rounded-xl border bg-background p-4 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex gap-2 shrink-0">
              <span className="w-8 h-8 rounded-full border shadow-sm" style={{ backgroundColor: effectiveDocStyle.primaryColor }} aria-label="Couleur principale" />
              <span className="w-8 h-8 rounded-full border shadow-sm" style={{ backgroundColor: effectiveDocStyle.secondaryColor }} aria-label="Couleur secondaire" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{effectiveDesignName} <span className="font-normal text-muted-foreground">· thème {effectiveDocStyle.theme}</span></p>
              <p className="text-sm mt-1" style={{ fontFamily: effectiveDocStyle.headingFont }}>Titres — {effectiveDocStyle.headingFont.split(",")[0].replace(/'/g, "")}</p>
              <p className="text-xs text-muted-foreground" style={{ fontFamily: effectiveDocStyle.fontFamily }}>Corps du document — {effectiveDocStyle.fontFamily.split(",")[0].replace(/'/g, "")}, {effectiveDocStyle.fontSize}px</p>
            </div>
          </div>

          {!automaticStyle && <DocStyleConfigPanel style={manualStyle} onChange={setManualStyle} />}
        </Section>

        {/* CONFORMITÉ / ERREURS */}
        {erreurs.length > 0 ? (
          <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-4">
            <p className="font-semibold text-sm text-destructive flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> À compléter avant de générer</p>
            <ul className="mt-2 text-xs text-destructive/90 list-disc pl-5 space-y-0.5">
              {erreurs.slice(0, 12).map((e, i) => <li key={i}>{e}</li>)}
              {erreurs.length > 12 && <li>…et {erreurs.length - 12} autre(s)</li>}
            </ul>
          </div>
        ) : (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-900">
            <p className="font-semibold text-sm flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Conformité</p>
            <p className="text-xs mt-1">Chaque document est daté, versionné et porte le pied de page légal : nom de l'organisme, SIRET, NDA, version et date de mise à jour.</p>
          </div>
        )}
      </main>

      {/* BARRE DE GÉNÉRATION */}
      <div className="fixed bottom-0 inset-x-0 border-t bg-card/95 backdrop-blur-sm z-20 shadow-card">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Label className="text-xs">Format</Label>
            <Select value={exportFormat} onValueChange={(v) => setExportFormat(v as "pdf" | "doc")}>
              <SelectTrigger className="w-[110px] h-9"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="doc">Word</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-xs">Livraison</Label>
            <Select value={zipMode} onValueChange={(v) => setZipMode(v as "zip" | "files")}>
              <SelectTrigger className="w-[160px] h-9"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="zip">ZIP unique</SelectItem>
                <SelectItem value="files">Fichiers séparés</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-xs">Qualité</Label>
            <Select value={pdfQuality} onValueChange={(v) => setPdfQuality(v as PdfQuality)} disabled={exportFormat !== "pdf"}>
              <SelectTrigger className="w-[205px] h-9"><SelectValue /></SelectTrigger>
              <SelectContent>
                {(Object.keys(PDF_QUALITIES) as PdfQuality[]).map((quality) => (
                  <SelectItem key={quality} value={quality}>{PDF_QUALITIES[quality].label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <span className="text-xs text-muted-foreground">{planned.length} document(s) · ≈ {estimationSec < 60 ? `${estimationSec} s` : `${Math.round(estimationSec / 60)} min`}</span>
          <Button onClick={handleGenerate} className="ml-auto gap-2 bg-gradient-hero border-0 text-primary-foreground">
            <Zap className="w-4 h-4" /> Générer le pack rapide
          </Button>
          <p className="basis-full text-[11px] text-muted-foreground leading-snug">
            L'export PDF est une image de la page : la qualité Haute suffit pour un audit, la Maximale pour une impression. Pour un texte sélectionnable et cherchable, choisissez le format Word.
          </p>
        </div>
      </div>

      {/* APERÇU */}
      <Dialog open={!!editingDoc} onOpenChange={(open) => { if (!open) setEditingDoc(null); }}>
        <DialogContent className="max-w-4xl h-[85vh] flex flex-col">
          <DialogHeader><DialogTitle>Modifier — {editingDoc?.label}</DialogTitle></DialogHeader>
          {editingTargets.length > 1 && <Select value={editingIndex} onValueChange={setEditingIndex}>
            <SelectTrigger aria-label="Document à modifier"><SelectValue /></SelectTrigger>
            <SelectContent>{editingTargets.map((item, index) => <SelectItem key={index} value={String(index)}>
              {item.stagiaire ? `${item.stagiaire.prenom} ${item.stagiaire.nom}` : item.doc.label}
            </SelectItem>)}</SelectContent>
          </Select>}
          {editingItem && <RapideDocumentEditor key={editKeyFor(editingItem, formation, stagiaires)} html={editingHtml} onSave={(html) => {
            const key = editKeyFor(editingItem, formation, stagiaires);
            const nextForm = { ...formation, rapideDocumentEdits: { ...formation.rapideDocumentEdits, [key]: html } };
            setFormation(nextForm);
            void saveHistorique(organisme, nextForm, stagiaires);
            setEditingDoc(null);
            toast.success("Modifications conservées pour les prochains téléchargements.");
          }} />}
        </DialogContent>
      </Dialog>
      <Dialog open={previewOpen} onOpenChange={(o) => { setPreviewOpen(o); if (!o && previewBlobUrl) { URL.revokeObjectURL(previewBlobUrl); setPreviewBlobUrl(null); } }}>
        <DialogContent className="max-w-4xl h-[85vh] flex flex-col">
          <DialogHeader><DialogTitle className="text-base">{previewTitle}</DialogTitle></DialogHeader>
          <div className="flex-1 min-h-0 border rounded-lg overflow-hidden bg-white">
            {previewLoading ? (
              <div className="h-full flex items-center justify-center text-muted-foreground gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Génération de l'aperçu…</div>
            ) : previewBlobUrl ? (
              <iframe src={previewBlobUrl} title="Aperçu" className="w-full h-full" />
            ) : previewHtml ? (
              <iframe srcDoc={previewHtml} title="Aperçu" className="w-full h-full" />
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

/** Nom de fichier normalisé (utilisable depuis la closure du job). */
function buildFileNameStatic(doc: PackDoc, stagiaire: StagiaireInfo | null, ext: string, org: OrganismeInfo): string {
  const entry: DocEntry = { id: doc.key, nom: doc.label, critere: 0, indicateur: 0, template: doc.template };
  return buildDocumentFileName(entry, org.nom, org.version, org.dateMaj, ext, stagiaire);
}

export default GenerationRapide;
