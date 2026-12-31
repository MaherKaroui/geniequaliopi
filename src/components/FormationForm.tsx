import { appliquerIndicateursAuto } from "@/lib/indicateursResultats";
import SignatureChamp from "@/components/SignatureChamp";
import { Switch } from "@/components/ui/switch";
import { unirJours } from "@/lib/signaturesSeances";
import SignaturesSeancesDialog from "@/components/SignaturesSeancesDialog";
import { getEmargementBlocs, joursEmargementStagiaire } from "@/lib/documentGenerator";
import { useEffect, useRef, useState } from "react";
import { FormationInfo, StagiaireInfo, OrganismeInfo } from "@/types/qualiopi";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Sparkles, Loader2, RefreshCw, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SAMPLE_FORMATIONS, STAGIAIRES_BAC_PRO_LOGISTIQUE, STAGIAIRES_HAYB_GOTRM, STAGIAIRES_GOTRM_SEPTEMBRE, HAYB_FORMATIONS_ORG, MAISON_HSY_ORG, STAGIAIRES_MAQUILLEUR_PRO, PAIE_ORG, STAGIAIRES_PAIE, seedPaieAICaches, SECRETARIAT_ORG, STAGIAIRES_SECRETARIAT, seedSecretariatAICaches, seedGOTRMAICaches, SAMA_ORG, STAGIAIRES_SAMA, seedSAMAAICaches, ARH_ORG, STAGIAIRES_ARH, seedARHAICaches, IA_GENERATIVE_ORG, STAGIAIRES_IA_GENERATIVE, seedIAGenerativeAICaches, VITRAGE_ORG, STAGIAIRES_VITRAGE, seedVitrageAICaches, seedOngulaireAICaches, FORMATION_RPMS, seedRPMSAICaches, FORMATION_WM14, seedWM14AICaches, FORMATION_TVTE, seedTVTEAICaches, FORMATION_IAP21, seedIAP21AICaches, FORMATION_EXC21, seedEXC21AICaches, FORMATION_NTCB1, seedNTCB1AICaches, FORMATION_NTCB2, seedNTCB2AICaches, FORMATION_MSP21, seedMSP21AICaches, FORMATION_ARH41366, seedARH41366AICaches, FORMATION_MDL40687, seedMDL40687AICaches, FORMATION_GSC35, seedGSC35AICaches, FORMATION_LRB, seedLRBAICaches, FORMATION_ANG40, seedANG40AICaches, FORMATION_COH21, seedCOH21AICaches, FORMATION_HYG14, seedHYG14AICaches, FORMATION_HSP7, seedHSP7AICaches, FORMATION_SST14, seedSST14AICaches, FORMATION_VTC48, seedVTC48AICaches, FORMATION_ECO21, seedECO21AICaches, FORMATION_REC30, seedREC30AICaches, FORMATION_CIL45, FORMATION_CIL30, FORMATION_CIL21, FORMATION_LIS13, seedLIS13AICaches, FORMATION_CDUI68, seedCDUI68AICaches, FORMATION_IAMC21, seedIAMC21AICaches, seedCIL45AICaches, seedCIL30AICaches, seedCIL21AICaches, FORMATION_FLE6674, seedFLE6674AICaches, FORMATION_IAE67, seedIAE67AICaches, FORMATION_GMA70, seedGMA70AICaches, FORMATION_MSC70, seedMSC70AICaches, FORMATION_DRI47, FORMATION_DRI21, seedDRI47AICaches, FORMATION_FPA45, seedFPA45AICaches, FORMATION_CAPDEM37895, seedCAPDEM37895AICaches } from "@/lib/sampleData";
import { isAncienExempleARH } from "@/lib/arhExercises";
import { parseEdofXlsx, EdofSession } from "@/lib/edofParser";
import { RNCP_FICHES } from "@/lib/rncpData";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { generateAIEvalPack, clearCachedPack } from "@/lib/aiEvalPack";
import { generateAIVeillePack, clearCachedVeillePack } from "@/lib/aiVeillePack";
import { generateAIContentPack, clearCachedContentPack } from "@/lib/aiContentPack";
import FormationPresetControl from "@/components/FormationPresetControl";
import ReferentielGenerator from "@/components/ReferentielGenerator";

interface FormationFormProps {
  data: FormationInfo;
  onChange: (data: FormationInfo) => void;
  onImportStagiaires?: (stagiaires: StagiaireInfo[]) => void;
  onApplyOrganisme?: (organisme: OrganismeInfo) => void;
  /** Stagiaires du dossier : servent à remplir automatiquement les indicateurs de résultats. */
  stagiaires?: StagiaireInfo[];
}

const FormationForm = ({ data, onChange, onImportStagiaires, onApplyOrganisme, stagiaires = [] }: FormationFormProps) => {
  // Indicateurs de résultats (critère 1) : remplis depuis les dates et les stagiaires, saisie manuelle conservée.
  useEffect(() => {
    const maj = appliquerIndicateursAuto(data, stagiaires);
    if (maj) onChange(maj);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, stagiaires]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const formateurSigRef = useRef<HTMLInputElement>(null);
  const [importedSessions, setImportedSessions] = useState<EdofSession[]>([]);
  const [importing, setImporting] = useState(false);
  const [aiNom, setAiNom] = useState("");
  const [aiCodeRNCP, setAiCodeRNCP] = useState("");
  const [aiModel, setAiModel] = useState<string>("google/gemini-2.5-flash");
  const [aiLoading, setAiLoading] = useState(false);
  const [veilleLoading, setVeilleLoading] = useState(false);
  const [contentLoading, setContentLoading] = useState(false);
  const [besoinsLoading, setBesoinsLoading] = useState(false);
  const [exosLoading, setExosLoading] = useState(false);

  const handleRegenerateBesoins = async () => {
    if (!data.intitule || data.intitule.trim().length < 3) {
      toast.error("Renseignez d'abord l'intitulé de la formation");
      return;
    }
    setBesoinsLoading(true);
    const t = toast.loading("Génération IA : réponses d'évaluation des besoins (ton humanisé)…");
    try {
      clearCachedContentPack(data);
      await generateAIContentPack(data, { force: true, humanizeBesoins: true } as any);
      toast.success("✅ Réponses d'évaluation des besoins régénérées (ton naturel, humanisé)", { id: t });
    } catch (err: any) {
      console.error("Besoins regen error:", err);
      toast.error(err?.message || "Échec de la régénération des besoins", { id: t });
    } finally {
      setBesoinsLoading(false);
    }
  };

  const handleRegenerateExosInd11 = async () => {
    if (!data.intitule || data.intitule.trim().length < 3) {
      toast.error("Renseignez d'abord l'intitulé de la formation");
      return;
    }
    setExosLoading(true);
    const t = toast.loading("Génération IA : exercices IND 11 + corrigés + réponses stagiaires…");
    try {
      clearCachedPack(data);
      await generateAIEvalPack(data, true);
      toast.success("✅ Exercices IND 11 (intermédiaires + évaluation finale + QCM) régénérés", { id: t });
    } catch (err: any) {
      console.error("Exos IND 11 regen error:", err);
      toast.error(err?.message || "Échec de la régénération des exercices", { id: t });
    } finally {
      setExosLoading(false);
    }
  };

  const handleRegenerateAllContent = async () => {
    if (!data.intitule || data.intitule.trim().length < 3) {
      toast.error("Renseignez d'abord l'intitulé de la formation");
      return;
    }
    setContentLoading(true);
    const t = toast.loading("Génération IA : support de cours +30p, exercices, corrigés, évaluation des besoins, ressources…");
    try {
      clearCachedPack(data);
      clearCachedContentPack(data);
      clearCachedVeillePack(data);
      const [evalRes, contentRes, veilleRes] = await Promise.allSettled([
        generateAIEvalPack(data, true),
        generateAIContentPack(data, { force: true }),
        generateAIVeillePack(data, true),
      ]);
      const failures: string[] = [];
      if (evalRes.status !== "fulfilled") failures.push("QCM/exercices");
      if (contentRes.status !== "fulfilled") failures.push("support de cours");
      if (veilleRes.status !== "fulfilled") failures.push("veilles");
      if (failures.length === 0) {
        toast.success("✅ Tout généré : évaluation besoins, support de cours, exercices+corrigés, QCM, veilles, ressources pédagogiques", { id: t });
      } else {
        toast.warning(`Génération partielle. Échec : ${failures.join(" + ")}`, { id: t });
        if (evalRes.status === "rejected") console.error("Eval pack:", evalRes.reason);
        if (contentRes.status === "rejected") console.error("Content pack:", contentRes.reason);
        if (veilleRes.status === "rejected") console.error("Veille pack:", veilleRes.reason);
      }
    } catch (err: any) {
      console.error("Regenerate all content error:", err);
      toast.error(err?.message || "Échec de la génération", { id: t });
    } finally {
      setContentLoading(false);
    }
  };

  const handleRegenerateVeilles = async () => {
    if (!data.intitule || data.intitule.trim().length < 3) {
      toast.error("Renseignez d'abord l'intitulé de la formation");
      return;
    }
    setVeilleLoading(true);
    const t = toast.loading("Génération des veilles cohérentes avec la formation…");
    try {
      clearCachedVeillePack(data);
      await generateAIVeillePack(data, true);
      toast.success("✅ Veilles (réglementaire / métier / techno) régénérées et adaptées à la formation", { id: t });
    } catch (err: any) {
      console.error("Veille regen error:", err);
      toast.error(err?.message || "Échec de la régénération des veilles", { id: t });
    } finally {
      setVeilleLoading(false);
    }
  };

  const handleAIGenerate = async () => {
    const nom = aiNom.trim();
    if (nom.length < 3) {
      toast.error("Donnez un nom de formation (3 caractères min)");
      return;
    }
    setAiLoading(true);
    const t = toast.loading("Génération IA en cours… (10-30s)");
    try {
      const { data, error } = await supabase.functions.invoke("generate-formation-ai", {
        body: { nom, codeRNCP: aiCodeRNCP.trim(), model: aiModel },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      const f = data?.formation as FormationInfo | undefined;
      if (!f?.intitule) throw new Error("Réponse IA vide");
      onChange({ ...f });
      toast.success("✅ Formation générée — génération des QCM, exercices et veilles…", { id: t });

      // Génère en parallèle : pack QCM/exercices ET pack veilles, tous cohérents avec la formation.
      // ⚠️ On NE supprime PAS les veilles existantes : si un pack veilles est déjà mis en cache
      // (localStorage) pour cette formation, on le conserve tel quel.
      try {
        clearCachedPack(f);
        clearCachedContentPack(f);
        const [evalRes, veilleRes, contentRes] = await Promise.allSettled([
          generateAIEvalPack(f, true),
          generateAIVeillePack(f, false), // false = réutilise le cache si présent
          generateAIContentPack(f, { force: true }),
        ]);
        const evalOk = evalRes.status === "fulfilled";
        const veilleOk = veilleRes.status === "fulfilled";
        const contentOk = contentRes.status === "fulfilled";
        if (evalOk && veilleOk && contentOk) {
          toast.success("✅ QCM, exercices, évaluation finale, veilles, support de cours (30+ p.), ressources pédagogiques générés", { id: t });
        } else {
          const failures: string[] = [];
          if (!evalOk) failures.push("QCM/exercices");
          if (!veilleOk) failures.push("veilles");
          if (!contentOk) failures.push("contenu pédagogique");
          toast.warning(
            `Formation OK. Échec partiel : ${failures.join(" + ")}. Réessayez via l'étape 5.`,
            { id: t },
          );
          if (!evalOk) console.error("Eval pack error:", (evalRes as PromiseRejectedResult).reason);
          if (!veilleOk) console.error("Veille pack error:", (veilleRes as PromiseRejectedResult).reason);
          if (!contentOk) console.error("Content pack error:", (contentRes as PromiseRejectedResult).reason);
        }
      } catch (extraErr: any) {
        console.error("Extra IA generation error:", extraErr);
        toast.warning("Formation OK mais génération des packs IA échouée : " + (extraErr?.message || ""), { id: t });
      }
    } catch (err: any) {
      console.error("AI generation error:", err);
      toast.error(err?.message || "Échec de la génération IA", { id: t });
    } finally {
      setAiLoading(false);
    }
  };

  const handleFormateurSigFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      onChange({ ...data, formateurSignatureUrl: e.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const update = (field: keyof FormationInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handleSelectFormation = (index: string) => {
    const selected = SAMPLE_FORMATIONS[parseInt(index)];
    if (selected) {
      onChange({ ...selected });
      // Auto-import stagiaires for Bac Pro Logistique
      if (selected.intitule.includes("Bac Professionnel Logistique") && onImportStagiaires) {
        onImportStagiaires([...STAGIAIRES_BAC_PRO_LOGISTIQUE]);
        toast.success(`9 stagiaires Bac Pro Logistique importés automatiquement`);
      }
      // Auto-import organisme + stagiaires + caches IA pour HAYB FORMATIONS GOTRM et TP GOTRM
      if (selected.intitule.toUpperCase().includes("HAYB") || selected.intitule.toLowerCase().includes("gotrm") || selected.intitule.toLowerCase().includes("gestionnaire des opérations de transport")) {
        const isSessionSeptembre = selected.intitule.toLowerCase().includes("session d'examen septembre");
        if (onApplyOrganisme) {
          onApplyOrganisme({ ...HAYB_FORMATIONS_ORG });
        }
        if (onImportStagiaires) {
          onImportStagiaires(isSessionSeptembre ? [...STAGIAIRES_GOTRM_SEPTEMBRE] : [...STAGIAIRES_HAYB_GOTRM]);
        }
        seedGOTRMAICaches();
        toast.success(isSessionSeptembre
          ? `Organisme HAYB FORMATIONS + 10 candidats session SEPTEMBRE (ECF + DP disponibles dans EDOF) pré-remplis`
          : `Organisme HAYB FORMATIONS + 10 stagiaires GOTRM + contenus IA (besoins, tests, exercices, veille) pré-remplis`);
      }

      // Auto-import organisme + 6 stagiaires pour Maquilleur Professionnel (Maison HSY)
      if (selected.intitule.toLowerCase().includes("maquilleur")) {
        if (onApplyOrganisme) {
          onApplyOrganisme({ ...MAISON_HSY_ORG });
        }
        if (onImportStagiaires) {
          onImportStagiaires([...STAGIAIRES_MAQUILLEUR_PRO]);
        }
        toast.success(`Organisme MAISON HSY BEAUTÉ + 6 stagiaires Maquilleur Pro importés`);
      }
      // Auto-import organisme + 6 stagiaires + pré-remplissage IA pour Gestionnaire de paie
      if (selected.intitule.toLowerCase().includes("gestionnaire de paie")) {
        if (onApplyOrganisme) {
          onApplyOrganisme({ ...PAIE_ORG });
        }
        if (onImportStagiaires) {
          onImportStagiaires([...STAGIAIRES_PAIE]);
        }
        seedPaieAICaches();
        toast.success(`Organisme IZIBUSINESS + 6 stagiaires + contenus IA (besoins, exercices, veilles) pré-remplis`);
      }
      // Bilan de compétences « Manager » : profil, support de cours, exercices corrigés et veilles
      // générés par le module BC ; le consultant déjà saisi dans le dossier est conservé.
      if (selected.intitule.startsWith("Bilan de compétences – Manager")) {
        onChange({ ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl });
        toast.success("Bilan de compétences Manager : référentiel des 10 compétences, évaluation des besoins, test de positionnement, 13 exercices corrigés, veilles et support de cours inclus");
      }
      // TP Responsable de petite ou moyenne structure (RNCP38575) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_RPMS.intitule) {
        const rpms = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(rpms);
        seedRPMSAICaches(rpms);
        toast.success("TP RPMS RNCP38575 : référentiel 3 blocs / 9 compétences, évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 9 QCM par compétence et veilles inclus");
      }
      // Développer son activité avec le webmarketing – 14 h (non certifiante) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_WM14.intitule) {
        const wm = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(wm);
        seedWM14AICaches(wm);
        toast.success("Webmarketing 14 h : évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 6 QCM par compétence (C1 à C6), support de cours en 8 chapitres et veilles inclus");
      }
      // Techniques de vente dans le secteur des travaux énergétiques – 35 h (non certifiante) : contenus
      // 100 % pré-remplis, AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_TVTE.intitule) {
        const tv = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(tv);
        seedTVTEAICaches(tv);
        toast.success("Techniques de vente – travaux énergétiques 35 h : évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 6 QCM par compétence (C1 à C6), support de cours et veilles inclus");
      }
      // IA – intégrer les outils d'IA dans son activité professionnelle 21 h (non certifiante) : contenus
      // 100 % pré-remplis, AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_IAP21.intitule) {
        const ia = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(ia);
        seedIAP21AICaches(ia);
        toast.success("IA – intégrer les outils d'IA 21 h : évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 5 QCM par compétence (C1 à C5), support de cours et veilles inclus");
      }
      // Excel perfectionnement – 21 h (non certifiante, à distance) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_EXC21.intitule) {
        const xl = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(xl);
        seedEXC21AICaches(xl);
        toast.success("Excel perfectionnement 21 h : évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 5 QCM par compétence (C1 à C5), support de cours et veilles inclus");
      }
      // Bloc 2 du TP Négociateur technico-commercial (RNCP39063BC02) – 35 h à distance : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_NTCB2.intitule) {
        const ntc2 = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(ntc2);
        seedNTCB2AICaches(ntc2);
        toast.success("Bloc 2 du TP NTC (RNCP39063) : évaluation des besoins, tests de positionnement, 10 mises en situation corrigées alternées avec 5 QCM (BC02-1 à BC02-5), support de cours et veilles inclus");
      }
      // Bloc 1 du TP Négociateur technico-commercial (RNCP39063BC01) – 35 h à distance : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_NTCB1.intitule) {
        const nb1 = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(nb1);
        seedNTCB1AICaches(nb1);
        toast.success("Bloc 1 NTC – prospection 35 h : évaluation des besoins, tests de positionnement, 10 mises en situation corrigées alternées avec 4 QCM (C1 à C4), support de cours et veilles inclus");
      }
      // Techniques de maquillage semi-permanent (RS6459) – 21 h : contenus 100 % pré-remplis, AUCUN stagiaire importé ;
      // le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_MSP21.intitule) {
        const msp = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(msp);
        seedMSP21AICaches(msp);
        toast.success("Maquillage semi-permanent RS6459 – 21 h : évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 11 QCM par compétence (C1 à C11), support de cours et veilles inclus");
      }
      // Titre Professionnel Assistant Ressources Humaines (TP ARH) – RNCP41366 (apprentissage, 420 h) : contenus
      // 100 % pré-remplis, AUCUN organisme ni apprenti importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_ARH41366.intitule) {
        const arh = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(arh);
        seedARH41366AICaches(arh);
        toast.success("TP ARH RNCP41366 : référentiel 2 blocs / 6 compétences, évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 6 QCM par compétence (CP1 à CP6), support de cours et veilles inclus");
      }
      // CAP Déménageur sur véhicule utilitaire léger – RNCP37895 (apprentissage, 800 h) : contenus 100 % pré-remplis,
      // AUCUN apprenti importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_CAPDEM37895.intitule) {
        const dem = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(dem);
        seedCAPDEM37895AICaches(dem);
        toast.success("CAP Déménageur sur VUL RNCP37895 : référentiel BC01 à BC07, évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 7 QCM par bloc, support de cours et veilles inclus");
      }
      // BAC PRO Métiers de la logistique (RNCP40687) – apprentissage 1350 h : contenus 100 % pré-remplis, AUCUN
      // organisme ni apprenti importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_MDL40687.intitule) {
        const mdl = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(mdl);
        seedMDL40687AICaches(mdl);
        toast.success("BAC PRO Métiers de la logistique RNCP40687 : référentiel 13 blocs, évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 6 QCM par bloc, support de cours et veilles inclus");
      }
      // Gérer son centre de formation – 35 h (non certifiante) : contenus 100 % pré-remplis, AUCUN stagiaire importé ;
      // le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_GSC35.intitule) {
        const gsc = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(gsc);
        seedGSC35AICaches(gsc);
        toast.success("Gérer son centre de formation – 35 h : évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 6 QCM par compétence (C1 à C6), support de cours et veilles inclus");
      }
      // Anglais Professionnel – 40 h (non certifiante) : contenus 100 % pré-remplis, AUCUN stagiaire importé ;
      // le formateur déjà saisi dans le dossier est conservé. Sélection par l'intitulé exact seulement
      // (« Anglais Professionnel – Préparation TOEIC » garde son propre contenu).
      if (selected.intitule === FORMATION_ANG40.intitule) {
        const ang = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(ang);
        seedANG40AICaches(ang);
        toast.success("Anglais Professionnel – 40 h : évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 6 QCM par compétence (C1 à C6), support de cours en 6 chapitres et veilles inclus");
      }
      // Cohésion d'équipe en entreprise – 21 h (non certifiante) : contenus 100 % pré-remplis, AUCUN stagiaire importé ;
      // le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_COH21.intitule) {
        const coh = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(coh);
        seedCOH21AICaches(coh);
        toast.success("Cohésion d'équipe en entreprise – 21 h : évaluation des besoins, positionnement, 10 ateliers corrigés, 6 QCM par module (C1 à C6), support de cours en 6 chapitres et veilles inclus");
      }
      // Hygiène alimentaire en restauration commerciale – 14 h (non certifiante) : contenus 100 % pré-remplis, AUCUN stagiaire importé ;
      // le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_HYG14.intitule) {
        const hyg = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(hyg);
        seedHYG14AICaches(hyg);
        toast.success("Hygiène alimentaire en restauration commerciale – 14 h : évaluation des besoins, positionnement, 10 mises en situation corrigées, 6 QCM de 10 questions par compétence (C1 à C6), support de cours en 6 chapitres et veilles inclus");
      }
      // Hygiène et santé professionnelle – 7 h (non certifiante) : contenus 100 % pré-remplis, AUCUN stagiaire importé ;
      // le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_HSP7.intitule) {
        const hsp = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(hsp);
        seedHSP7AICaches(hsp);
        toast.success("Hygiène et santé professionnelle – 7 h : évaluation des besoins, positionnement, 10 mises en situation corrigées, 6 QCM de 10 questions par compétence (C1 à C6), support de cours en 6 chapitres et veilles inclus");
      }
      // Sauveteur secouriste du travail (SST) – formation initiale – 14 h (présentiel, INRS) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_SST14.intitule) {
        const sst = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(sst);
        seedSST14AICaches(sst);
        toast.success("Sauveteur secouriste du travail (SST) – formation initiale – 14 h : évaluation des besoins, positionnement, 10 mises en situation corrigées, 8 QCM de 10 questions par compétence (C1 à C8), support de cours en 8 chapitres et veilles inclus");
      }
      // Préparation à l'examen VTC (RS5637) – 140 h (certifiante, Répertoire spécifique) : contenus 100 % pré-remplis, AUCUN stagiaire importé ;
      // le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_VTC48.intitule) {
        const vtc = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(vtc);
        seedVTC48AICaches(vtc);
        toast.success("Préparation à l'examen VTC (RS5637) – 140 h : évaluation des besoins, positionnement, 10 mises en situation corrigées, 6 QCM de 10 questions par compétence (C1 à C6), support de cours en 6 chapitres et veilles inclus");
      }
      // Créer et développer une e-boutique professionnelle (RS6475) – 21 h (certifiante, Répertoire spécifique) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_ECO21.intitule) {
        const eco = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(eco);
        seedECO21AICaches(eco);
        toast.success("Créer et développer une e-boutique professionnelle (RS6475) – 21 h : évaluation des besoins, positionnement, 10 mises en situation corrigées, 7 QCM de 10 questions par compétence (C1 à C7), support de cours en 7 chapitres et veilles inclus");
      }
      // Recruter et intégrer ses collaborateurs (CP-FFP) – RS6168, 30 h (certifiante, Répertoire spécifique) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_REC30.intitule) {
        const rec = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(rec);
        seedREC30AICaches(rec);
        toast.success("Recruter et intégrer ses collaborateurs (CP-FFP) – RS6168, 30 h : évaluation des besoins, positionnement, 10 QCM d'entraînement, 6 QCM de 10 questions par compétence (C1 à C6), support de cours en 6 chapitres et veilles inclus");
      }
      // Réaliser une extension de cils, un rehaussement de cils et de sourcils – RS7814, 45 h en présentiel (certifiante, Répertoire spécifique) :
      // contenus 100 % pré-remplis, AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_CIL45.intitule) {
        const cil = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(cil);
        seedCIL45AICaches(cil);
        toast.success("Réaliser une extension de cils, un rehaussement de cils et de sourcils (RS7814) – 45 h en présentiel : évaluation des besoins, positionnement, 10 mises en situation pratiques corrigées, 7 QCM de 10 questions par compétence (C1 à C7), support de cours en 7 chapitres et veilles inclus");
      }
      // Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils (RS7650) – 21 h en présentiel : contenus
      // 100 % pré-remplis, AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      // Réaliser un lissage brésilien – 13 h en présentiel (non certifiante, SYA HAIR) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      // Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de contenus (RS7439) – 21 h
      // 100 % à distance : contenus 100 % pré-remplis, AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_IAMC21.intitule) {
        const iamc = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(iamc);
        seedIAMC21AICaches(iamc);
        toast.success("Développer son activité professionnelle avec l'IA dans son marketing de contenus (RS7439) – 21 h à distance : évaluation des besoins, positionnement, 12 mises en situation corrigées alternées avec 6 QCM de 10 questions (C1 à C6), support de cours en 6 chapitres et veilles inclus");
      }
      // TP Concepteur designer UI – RNCP42140 – 68 h en présentiel (titre professionnel, ALLYS) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_CDUI68.intitule) {
        const cdui = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(cdui);
        seedCDUI68AICaches(cdui);
        toast.success("TP Concepteur designer UI – RNCP42140 – 68 h en présentiel : évaluation des besoins, positionnement, 10 mises en situation corrigées alternées avec 9 QCM de 10 questions par compétence (C1 à C9), support de cours en 3 chapitres (un par CCP), préparation de l'examen et veilles inclus");
      }
      if (selected.intitule === FORMATION_LIS13.intitule) {
        const lis = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(lis);
        seedLIS13AICaches(lis);
        toast.success("Réaliser un lissage brésilien – 13 h en présentiel : évaluation des besoins, positionnement, 10 mises en situation corrigées mêlées à 4 QCM de 10 questions par compétence (C1 à C4), support de cours en 4 chapitres et veilles inclus");
      }
      if (selected.intitule === FORMATION_CIL21.intitule) {
        const cil = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(cil);
        seedCIL21AICaches(cil);
        toast.success("Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils (RS7650) – 21 h en présentiel : évaluation des besoins, positionnement, 10 mises en situation corrigées alternées avec 6 QCM de 10 questions par compétence (C1 à C6), support de cours en 5 chapitres et veilles inclus");
      }
      // Communiquer en français dans les secteurs du social et du médico-social (niveau B1) – RS6674, 21 h à distance : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_FLE6674.intitule) {
        const fle = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(fle);
        seedFLE6674AICaches(fle);
        toast.success("Communiquer en français dans les secteurs du social et du médico-social (niveau B1) – RS6674, 21 h à distance : évaluation des besoins, positionnement A2 / B1, 10 mises en situation corrigées et 5 QCM de 10 questions en alternance, support de cours en 5 chapitres et veilles inclus");
      }
      // Extension de cils et rehaussement de cils et de sourcils – 30 h (non certifiante, présentiel) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_CIL30.intitule) {
        const cil = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(cil);
        seedCIL30AICaches(cil);
        toast.success("Extension de cils et rehaussement de cils et de sourcils – 30 h en présentiel (non certifiante) : évaluation des besoins, positionnement, 10 mises en situation pratiques corrigées, 7 QCM de 10 questions par compétence (C1 à C7), support de cours en 7 chapitres et veilles inclus");
      }
      // Intelligence artificielle en entreprise – 67 h (non certifiante, 10 jours à distance) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_IAE67.intitule) {
        const iae = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(iae);
        seedIAE67AICaches(iae);
        toast.success("Intelligence artificielle en entreprise – 67 h : évaluation des besoins, positionnement, 10 mises en situation (QCM corrigés), 6 QCM de 10 questions par compétence (C1 à C6), support de cours en 9 chapitres et veilles inclus");
      }
      // Projecteurs automatiques et pupitre grandMA – 70 h (non certifiante, 70 h) : contenus 100 % pré-remplis, AUCUN stagiaire importé ; le formateur déjà saisi est conservé.
      if (selected.intitule === FORMATION_GMA70.intitule) {
        const pre = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(pre);
        seedGMA70AICaches(pre);
        toast.success(`${selected.intitule} : évaluation des besoins, positionnement, 10 mises en situation corrigées, 6 QCM de 10 questions par compétence (C1 à C6), support de cours en 6 chapitres et veilles inclus`);
      }
      // Machinerie scénique, moteurs et ponts : équipements fixes et grils provisoires – 70 h (non certifiante, 70 h) : contenus 100 % pré-remplis, AUCUN stagiaire importé ; le formateur déjà saisi est conservé.
      if (selected.intitule === FORMATION_MSC70.intitule) {
        const pre = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(pre);
        seedMSC70AICaches(pre);
        toast.success(`${selected.intitule} : évaluation des besoins, positionnement, 10 mises en situation corrigées, 6 QCM de 10 questions par compétence (C1 à C6), support de cours en 6 chapitres et veilles inclus`);
      }
      // Enseignement : fondamentaux du droit et des institutions (non certifiante, 47 h à distance) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_DRI47.intitule || selected.intitule === FORMATION_DRI21.intitule) {
        const dri = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(dri);
        seedDRI47AICaches(dri);
        toast.success(`${selected.intitule} : évaluation des besoins, positionnement, 10 mises en situation corrigées, 6 QCM de 10 questions par compétence (C1 à C6), support de cours en 6 chapitres et veilles inclus`);
      }
      // Formation de formateur professionnel pour adultes (TP FPA – RNCP37275, 45 h à distance) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_FPA45.intitule) {
        const fpa = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(fpa);
        seedFPA45AICaches(fpa);
        toast.success("Formation de formateur professionnel pour adultes (TP FPA – RNCP37275) : évaluation des besoins, positionnement, 10 mises en situation corrigées, 6 QCM de 10 questions par compétence (C1 à C6), support de cours en 6 chapitres et veilles inclus");
      }
      // Préparation à la Certification en langue française Le Robert (RS7013) : contenus 100 % pré-remplis,
      // AUCUN stagiaire importé ; le formateur déjà saisi dans le dossier est conservé.
      if (selected.intitule === FORMATION_LRB.intitule) {
        const lrb = { ...selected, formateur: data.formateur || selected.formateur, formateurSignatureUrl: data.formateurSignatureUrl };
        onChange(lrb);
        seedLRBAICaches(lrb);
        toast.success("Certification Le Robert (RS7013) : évaluation des besoins, tests de positionnement, 10 mises en situation corrigées, 2 QCM par compétence (C1 et C2), support de cours et veilles inclus");
      }
      // Techniques de prothésie ongulaire (RS7302) : contenus 100 % pré-remplis, AUCUN stagiaire importé
      const lowerOngulaire = selected.intitule.toLowerCase();
      if (lowerOngulaire.includes("ongulaire") || lowerOngulaire.includes("rs7302")) {
        onChange({ ...selected, codeRNCP: "RS7302" });
        seedOngulaireAICaches();
        toast.success("Prothésie ongulaire RS7302 : contenu, exercices, tests de positionnement, veilles, support de cours et ressources déjà générés");
      }
      // Auto-import organisme + 6 stagiaires + contenus IA pour CQP Opérateur vitrage (RNCP36223)
      const lowerVitrage = selected.intitule.toLowerCase();
      if (lowerVitrage.includes("vitrage") || lowerVitrage.includes("rncp36223") || lowerVitrage.includes("pare-brise")) {
        onChange({ ...selected, codeRNCP: "RNCP36223" });
        if (onApplyOrganisme) {
          onApplyOrganisme({ ...VITRAGE_ORG });
        }
        if (onImportStagiaires) {
          onImportStagiaires([...STAGIAIRES_VITRAGE]);
        }
        seedVitrageAICaches();
        toast.success(`Organisme IZIBUSINESS + 6 stagiaires CQP Opérateur vitrage + contenus pré-remplis (besoins, QCM, exercices, veilles, support de cours)`);
      }
      // Auto-import organisme + 6 stagiaires + contenus IA pour Assistant ressources humaines (RNCP35030)
      if (isAncienExempleARH(selected.intitule, selected.codeRNCP)) {
        onChange({ ...selected, codeRNCP: "RNCP35030" });
        if (onApplyOrganisme) {
          onApplyOrganisme({ ...ARH_ORG });
        }
        if (onImportStagiaires) {
          onImportStagiaires([...STAGIAIRES_ARH]);
        }
        seedARHAICaches();
        toast.success(`Organisme IZIBUSINESS + 6 stagiaires ARH + contenus IA (besoins, QCM, exercices, veilles) pré-remplis`);
      }
      // Auto-import organisme + apprentis + pré-remplissage IA pour SAMA CFA 420 h (priorité sur "secrétariat" car intitulé contient "Secrétaire assistant médico-administratif")
      const intituleLower = selected.intitule.toLowerCase();
      const isSAMA = intituleLower.includes("médico-administratif") || intituleLower.includes("medico-administratif") || intituleLower.includes("rncp40800") || intituleLower.includes("sama");
      if (isSAMA) {
        onChange({ ...selected, codeRNCP: "RNCP40800" });
        if (onApplyOrganisme) {
          onApplyOrganisme({ ...SAMA_ORG });
        }
        if (onImportStagiaires) {
          onImportStagiaires([...STAGIAIRES_SAMA]);
        }
        seedSAMAAICaches();
        toast.success(`Organisme CFA IZIBUSINESS + 7 apprentis SAMA + contenus IA pré-remplis (RNCP40800)`);
      } else if (intituleLower.includes("secrétariat") || intituleLower.includes("secretariat")) {
        // Auto-import Secrétariat 70 h (générique, exclut SAMA déjà géré ci-dessus)
        if (onApplyOrganisme) {
          onApplyOrganisme({ ...SECRETARIAT_ORG });
        }
        if (onImportStagiaires) {
          onImportStagiaires([...STAGIAIRES_SECRETARIAT]);
        }
        seedSecretariatAICaches();
        toast.success(`Organisme IZIBUSINESS + 6 stagiaires Secrétariat + contenus IA pré-remplis`);
      } else if (
        intituleLower.includes("création de contenus") ||
        intituleLower.includes("creation de contenus") ||
        intituleLower.includes("contenus rédactionnels") ||
        intituleLower.includes("intelligence artificielle générative") ||
        intituleLower.includes("ia générative")
      ) {
        // Auto-import IA générative RS6776
        if (onApplyOrganisme) {
          onApplyOrganisme({ ...IA_GENERATIVE_ORG });
        }
        if (onImportStagiaires) {
          onImportStagiaires([...STAGIAIRES_IA_GENERATIVE]);
        }
        seedIAGenerativeAICaches();
        toast.success(`Organisme IZIBUSINESS + 6 stagiaires IA générative + contenus IA pré-remplis (RS6776)`);
      }
    }
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setImporting(true);
    try {
      const buffer = await file.arrayBuffer();
      const sessions = parseEdofXlsx(buffer);
      
      if (sessions.length === 0) {
        toast.error("Aucune formation trouvée dans le fichier");
        return;
      }

      setImportedSessions(sessions);

      if (sessions.length === 1) {
        applySession(sessions[0]);
      } else {
        toast.success(`${sessions.length} formations trouvées – sélectionnez celle à importer`);
      }
    } catch (err) {
      console.error("Import error:", err);
      toast.error("Erreur lors de la lecture du fichier XLSX");
    } finally {
      setImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const applySession = (session: EdofSession) => {
    onChange(session.formation);
    if (onImportStagiaires) {
      onImportStagiaires(session.stagiaires);
    }
    toast.success(
      `✅ Formation importée : ${session.formation.intitule.slice(0, 50)}... avec ${session.stagiaires.length} stagiaires`
    );
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold">Informations de la formation</h2>
        <p className="text-sm text-muted-foreground">Générez tout via IA, choisissez un exemple, importez EDOF, ou remplissez manuellement</p>
      </div>

      <ReferentielGenerator formation={data} onFormationChange={onChange} />

      {/* AI Generator */}
      <div className="p-5 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 border-2 border-primary/30 rounded-xl space-y-3">
        <div className="flex items-start gap-2">
          <Sparkles className="w-5 h-5 text-primary mt-0.5 shrink-0" />
          <div className="flex-1">
            <Label className="font-semibold text-primary text-base">Générateur IA — Formation complète en 1 clic</Label>
            <p className="text-xs text-muted-foreground">
              Donnez juste l'intitulé (et le code RNCP/RS si certification). L'IA remplit tous les champs : objectifs, programme détaillé jour par jour, prérequis, méthodes d'évaluation, moyens pédagogiques, public, durée, tarif… Les exercices, QCM, support de cours, veilles et plan de développement seront ensuite générés automatiquement à partir de ces données.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
          <Input
            className="md:col-span-6 bg-card"
            placeholder="Ex: Conducteur VTC, Bac Pro Logistique, Excel avancé…"
            value={aiNom}
            onChange={(e) => setAiNom(e.target.value)}
            disabled={aiLoading}
          />
          <Input
            className="md:col-span-3 bg-card"
            placeholder="RNCP/RS (optionnel)"
            value={aiCodeRNCP}
            onChange={(e) => setAiCodeRNCP(e.target.value.toUpperCase())}
            disabled={aiLoading}
          />
          <Select value={aiModel} onValueChange={setAiModel} disabled={aiLoading}>
            <SelectTrigger className="md:col-span-3 bg-card">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="google/gemini-2.5-flash">Rapide (Flash)</SelectItem>
              <SelectItem value="google/gemini-2.5-pro">Qualité max (Pro)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          type="button"
          onClick={handleAIGenerate}
          disabled={aiLoading || aiNom.trim().length < 3}
          className="w-full gap-2"
          size="lg"
        >
          {aiLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Génération IA en cours…
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Générer toute la formation avec l'IA
            </>
          )}
        </Button>
      </div>

      {/* Régénération des veilles cohérentes */}
      <div className="p-4 bg-secondary/30 border-2 border-secondary rounded-xl flex items-center justify-between gap-3">
        <div className="flex-1">
          <Label className="font-semibold">Veilles cohérentes avec la formation</Label>
          <p className="text-xs text-muted-foreground">
            Régénère les 3 tableaux (réglementaire / métier / technologique) parfaitement adaptés à « {data.intitule || "votre formation"} ». Cohérence garantie pour tous les documents IND 23/24/25.
          </p>
        </div>
        <Button
          type="button"
          variant="default"
          onClick={handleRegenerateVeilles}
          disabled={veilleLoading || !data.intitule}
          className="gap-2 shrink-0"
        >
          {veilleLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          {veilleLoading ? "Génération…" : "Régénérer les veilles"}
        </Button>
      </div>

      {/* Régénération complète du contenu pédagogique IA */}
      <div className="p-4 bg-gradient-to-br from-accent/20 to-primary/10 border-2 border-primary/30 rounded-xl flex items-center justify-between gap-3">
        <div className="flex-1">
          <Label className="font-semibold text-primary">Contenu pédagogique IA (tout-en-un)</Label>
          <p className="text-xs text-muted-foreground">
            Régénère en 1 clic pour « {data.intitule || "votre formation"} » : réponses évaluation des besoins, test de positionnement (début/fin), exercices + corrigés, QCM, support de cours +30 pages avec photos, ressources pédagogiques (vidéos YouTube, livres, sites).
          </p>
        </div>
        <Button
          type="button"
          variant="default"
          onClick={handleRegenerateAllContent}
          disabled={contentLoading || !data.intitule}
          className="gap-2 shrink-0"
          size="lg"
        >
          {contentLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          {contentLoading ? "Génération…" : "Tout générer (cours + exos + besoins)"}
        </Button>
      </div>

      {/* Bouton dédié : réponses évaluation des besoins (humanisées) */}
      <div className="p-4 bg-accent/10 border-2 border-accent/40 rounded-xl flex items-center justify-between gap-3">
        <div className="flex-1">
          <Label className="font-semibold">Réponses évaluation des besoins (humanisées)</Label>
          <p className="text-xs text-muted-foreground">
            Régénère uniquement les réponses d'évaluation des besoins pour « {data.intitule || "votre formation"} », avec un ton naturel, oral et personnalisé (comme rédigé par un vrai stagiaire).
          </p>
        </div>
        <Button
          type="button"
          variant="secondary"
          onClick={handleRegenerateBesoins}
          disabled={besoinsLoading || !data.intitule}
          className="gap-2 shrink-0"
        >
          {besoinsLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          {besoinsLoading ? "Génération…" : "Générer besoins (humanisés)"}
        </Button>
      </div>

      {/* Bouton dédié : exercices IND 11 */}
      <div className="p-4 bg-accent/10 border-2 border-accent/40 rounded-xl flex items-center justify-between gap-3">
        <div className="flex-1">
          <Label className="font-semibold">Exercices IND 11 (intermédiaires + évaluation finale)</Label>
          <p className="text-xs text-muted-foreground">
            Régénère les exercices pratiques IND 11 pour « {data.intitule || "votre formation"} » : consignes, corrigés, QCM début/fin. Les réponses stagiaires sont humanisées automatiquement.
          </p>
        </div>
        <Button
          type="button"
          variant="secondary"
          onClick={handleRegenerateExosInd11}
          disabled={exosLoading || !data.intitule}
          className="gap-2 shrink-0"
        >
          {exosLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          {exosLoading ? "Génération…" : "Générer exercices IND 11"}
        </Button>
      </div>


      {/* Téléchargement du référentiel */}
      <div className="p-4 bg-primary/5 border-2 border-primary/30 rounded-xl flex items-center justify-between gap-3">
        <div className="flex-1">
          <Label className="font-semibold">Référentiel de la formation</Label>
          <p className="text-xs text-muted-foreground">
            Télécharge un fichier HTML du référentiel pour « {data.intitule || "votre formation"} ».
          </p>
        </div>
        <Button
          type="button"
          variant="default"
          onClick={() => {
            const titre = data.intitule || "Formation";
            const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>Référentiel - ${titre}</title>
<style>
  body { font-family: Arial, sans-serif; max-width: 900px; margin: 40px auto; padding: 20px; color: #1a1a1a; }
  h1 { color: #1e40af; border-bottom: 3px solid #1e40af; padding-bottom: 10px; }
  h2 { color: #1e3a8a; margin-top: 30px; }
  table { width: 100%; border-collapse: collapse; margin: 15px 0; }
  th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; vertical-align: top; }
  th { background: #1e40af; color: white; }
  tr:nth-child(even) { background: #f1f5f9; }
  .meta { background: #eff6ff; padding: 15px; border-radius: 8px; margin: 20px 0; }
</style>
</head>
<body>
  <h1>Référentiel de formation</h1>
  <h2>${titre}</h2>

  <div class="meta">
    <p><strong>Durée :</strong> ${data.duree || "—"}</p>
    <p><strong>Modalités :</strong> ${data.modalites || "—"}</p>
    <p><strong>Public visé :</strong> ${data.publicVise || "—"}</p>
    <p><strong>Prérequis :</strong> ${data.prerequis || "—"}</p>
    <p><strong>Tarif :</strong> ${data.tarif || "—"}</p>
  </div>

  <h2>Objectifs pédagogiques</h2>
  <p>${(data.objectifs || "—").replace(/\n/g, "<br>")}</p>

  <h2>Programme</h2>
  <p>${(data.programme || "—").replace(/\n/g, "<br>")}</p>

  <h2>Méthodes d'évaluation</h2>
  <p>${(data.methodesEvaluation || "—").replace(/\n/g, "<br>")}</p>

  <h2>Moyens pédagogiques</h2>
  <p>${(data.moyensPedagogiques || "—").replace(/\n/g, "<br>")}</p>

  <h2>Délai d'accès</h2>
  <p>${data.delaiAcces || "—"}</p>
</body>
</html>`;
            const blob = new Blob([html], { type: "text/html;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `Referentiel - ${titre}.html`;
            a.click();
            URL.revokeObjectURL(url);
            toast.success("Référentiel téléchargé");
          }}
          disabled={!data.intitule}
          className="gap-2 shrink-0"
        >
          <FileDown className="w-4 h-4" />
          Télécharger référentiel
        </Button>
      </div>
      {/* EDOF / CPF Import */}
      <div className="p-4 bg-accent/30 border-2 border-accent rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <Label className="font-semibold text-primary">Importer un fichier EDOF ou CPF</Label>
            <p className="text-xs text-muted-foreground">Import automatique des stagiaires, dates, tarifs depuis votre export EDOF ou CPF (Bilan de compétences, .xlsx)</p>
          </div>
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls"
              className="hidden"
              onChange={handleFileImport}
            />
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => fileInputRef.current?.click()}
              disabled={importing}
            >
              <Upload className="w-4 h-4" />
              {importing ? "Import en cours..." : "Charger un fichier XLSX"}
            </Button>
          </div>
        </div>

        {/* Session selector when multiple formations found */}
        {importedSessions.length > 1 && (
          <div className="mt-4 space-y-2">
            <p className="text-sm font-medium text-primary">{importedSessions.length} formations trouvées :</p>
            {importedSessions.map((session, i) => (
              <button
                key={i}
                onClick={() => applySession(session)}
                className="w-full text-left p-3 rounded-lg border bg-card hover:bg-primary/5 hover:border-primary/40 transition-colors flex items-center justify-between group"
              >
                <div>
                  <span className="font-medium text-sm">{session.formation.intitule}</span>
                  <span className="text-xs text-muted-foreground ml-2">
                    ({session.stagiaires.length} stagiaires • {session.formation.dateDebut} → {session.formation.dateFin} • {session.formation.tarif})
                  </span>
                </div>
                <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity text-xs font-semibold">✓</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Formation selector dropdown */}
      <div className="p-4 bg-primary/5 border-2 border-primary/20 rounded-xl">
        <Label htmlFor="formation-select" className="font-semibold text-primary">Choisir une formation exemple</Label>
        <p className="text-xs text-muted-foreground mb-2">Tous les documents du dossier seront générés uniquement pour cette formation.</p>
        <Select onValueChange={handleSelectFormation}>
          <SelectTrigger className="bg-card">
            <SelectValue placeholder="Sélectionner une formation..." />
          </SelectTrigger>
          <SelectContent>
            {SAMPLE_FORMATIONS.map((f, i) => (
              <SelectItem key={i} value={String(i)}>{f.intitule}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* RNCP Code Selector */}
      <div className="p-4 bg-orange-50 dark:bg-orange-950/20 border-2 border-orange-200 dark:border-orange-800 rounded-xl">
        <Label className="font-semibold text-orange-700 dark:text-orange-400">Code RNCP (certification)</Label>
        <p className="text-xs text-muted-foreground mb-2">Sélectionnez un titre RNCP pour générer automatiquement la Fiche Titre RNCP, la Matière et le Tableau croisé.</p>
        <div className="flex gap-2">
          <Select
            value={data.codeRNCP || ""}
            onValueChange={(val) => {
              if (val === "__custom__") return;
              update("codeRNCP", val);
              const fiche = RNCP_FICHES.find(f => f.code === val);
              if (fiche) {
                toast.success(`Fiche RNCP ${fiche.code} – ${fiche.intitule} sélectionnée`);
              }
            }}
          >
            <SelectTrigger className="bg-card flex-1">
              <SelectValue placeholder="Choisir un titre RNCP..." />
            </SelectTrigger>
            <SelectContent>
              {RNCP_FICHES.map((f) => (
                <SelectItem key={f.code} value={f.code}>
                  {f.code} – {f.intitule}
                </SelectItem>
              ))}
              <SelectItem value="__custom__" disabled className="text-muted-foreground italic">
                ── ou saisissez un code ci-dessous ──
              </SelectItem>
            </SelectContent>
          </Select>
          <Input
            className="w-40 bg-card"
            placeholder="Ex: RNCP12345"
            value={data.codeRNCP || ""}
            onChange={e => update("codeRNCP", e.target.value.toUpperCase())}
          />
        </div>
        {data.codeRNCP && (
          <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
            Code sélectionné : <strong>{data.codeRNCP}</strong>
            {RNCP_FICHES.find(f => f.code === data.codeRNCP)
              ? ` – ${RNCP_FICHES.find(f => f.code === data.codeRNCP)!.intitule}`
              : " (code personnalisé)"}
          </p>
        )}
      </div>

      <FormationPresetControl formation={data} onApply={onChange} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Label htmlFor="intitule">Intitulé de la formation *</Label>
          <Input id="intitule" value={data.intitule} onChange={e => {
            const val = e.target.value;
            const low = val.toLowerCase();
            const isSAMA = low.includes("médico-administratif") || low.includes("medico-administratif") || low.includes("sama");
            if (isSAMA && !data.codeRNCP) {
              onChange({ ...data, intitule: val, codeRNCP: "RNCP40800" });
            } else {
              update('intitule', val);
            }
          }} placeholder="Ex: Formation Management d'équipe" />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="objectifs">Objectifs pédagogiques *</Label>
          <Textarea id="objectifs" value={data.objectifs} onChange={e => update('objectifs', e.target.value)} placeholder="À l'issue de la formation, le stagiaire sera capable de..." rows={3} />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="prerequis">Prérequis</Label>
          <Textarea id="prerequis" value={data.prerequis} onChange={e => update('prerequis', e.target.value)} placeholder="Ex: Aucun prérequis ou expérience de 2 ans..." rows={2} />
        </div>
        <div>
          <Label htmlFor="duree">Durée *</Label>
          <Input id="duree" value={data.duree} onChange={e => update('duree', e.target.value)} placeholder="Ex: 14 heures (2 jours)" />
        </div>
        <div>
          <Label htmlFor="modalites">Modalités</Label>
          <Select value={data.modalites} onValueChange={v => update('modalites', v)}>
            <SelectTrigger><SelectValue placeholder="Choisir" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="presentiel">Présentiel</SelectItem>
              <SelectItem value="distanciel">Distanciel</SelectItem>
              <SelectItem value="mixte">Mixte</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="tarif">Tarif</Label>
          <Input id="tarif" value={data.tarif} onChange={e => update('tarif', e.target.value)} placeholder="Ex: 1 200 € HT" />
        </div>
        <div>
          <Label htmlFor="delaiAcces">Délai d'accès</Label>
          <Input id="delaiAcces" value={data.delaiAcces} onChange={e => update('delaiAcces', e.target.value)} placeholder="Ex: 15 jours avant le début" />
        </div>
        <div>
          <Label htmlFor="dateDebut">Date de début</Label>
          <Input id="dateDebut" type="date" value={data.dateDebut} onChange={e => update('dateDebut', e.target.value)} />
        </div>
        <div>
          <Label htmlFor="dateFin">Date de fin</Label>
          <Input id="dateFin" type="date" value={data.dateFin} onChange={e => update('dateFin', e.target.value)} />
        </div>
        <div>
          <Label htmlFor="lieu">Lieu</Label>
          <Input id="lieu" value={data.lieu} onChange={e => update('lieu', e.target.value)} placeholder="Ex: 12 rue de la Formation, Paris" />
        </div>
        <div>
          <Label htmlFor="nombreParticipants">Nombre de participants</Label>
          <Input id="nombreParticipants" value={data.nombreParticipants} onChange={e => update('nombreParticipants', e.target.value)} placeholder="Ex: 8" />
        </div>
        <div>
          <Label htmlFor="formateur">Formateur</Label>
          <Input id="formateur" value={data.formateur} onChange={e => update('formateur', e.target.value)} placeholder="Nom du formateur" />
        </div>
        <div className="md:col-span-2 rounded-md border p-3 space-y-2">
          <Label htmlFor="statutFormateurCFA">Statut du formateur — IND 20 CFA</Label>
          <select id="statutFormateurCFA" value={data.statutFormateurCFA || ""} onChange={e => update('statutFormateurCFA', e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option value="">Non précisé</option>
            <option value="permanent">Permanent du CFA</option>
            <option value="externe">Intervenant externe</option>
          </select>
          <p className="text-xs text-muted-foreground">Un seul formateur permanent assurant toutes les heures : 100 %. Un seul intervenant externe : 0 %. Ce pourcentage est distinct de l’ETP.</p>
          {data.formateur?.trim() && data.statutFormateurCFA && !data.partHeuresPermanentsCFA?.trim() && <p className="text-sm font-medium" aria-live="polite">Part automatique des permanents : {data.statutFormateurCFA === "permanent" ? "100 %" : "0 %"}</p>}
          <Label htmlFor="partHeuresPermanentsCFA">Part déclarée des heures assurées par les permanents (%)</Label>
          <Input id="partHeuresPermanentsCFA" type="number" min="0" max="100" step="0.01" value={data.partHeuresPermanentsCFA || ""} onChange={e => update('partHeuresPermanentsCFA', e.target.value)} />
          {data.partHeuresPermanentsCFA?.trim() && (!Number.isFinite(Number(data.partHeuresPermanentsCFA.replace(",", "."))) || Number(data.partHeuresPermanentsCFA.replace(",", ".")) < 0 || Number(data.partHeuresPermanentsCFA.replace(",", ".")) > 100) && <p role="alert" className="text-sm text-destructive">La part déclarée doit être comprise entre 0 et 100 %.</p>}
          <p className="text-xs text-muted-foreground">Facultatif : renseigner la part réelle si plusieurs intervenants se partagent les heures. Une valeur déclarée est prioritaire sur le calcul automatique.</p>
        </div>
        <div>
          <Label htmlFor="publicVise">Public visé</Label>
          <Input id="publicVise" value={data.publicVise} onChange={e => update('publicVise', e.target.value)} placeholder="Ex: Managers, chefs d'équipe" />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="programme">Programme détaillé *</Label>
          <Textarea id="programme" value={data.programme} onChange={e => update('programme', e.target.value)} placeholder="Jour 1 : Introduction au management..." rows={5} />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="moyensPedagogiques">Moyens pédagogiques</Label>
          <Textarea id="moyensPedagogiques" value={data.moyensPedagogiques} onChange={e => update('moyensPedagogiques', e.target.value)} placeholder="Ex: Supports de cours, vidéoprojecteur, exercices pratiques..." rows={2} />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="rythmeAlternance">Rythme d'alternance (CFA)</Label>
          <Input id="rythmeAlternance" value={data.rythmeAlternance || ''} onChange={e => update('rythmeAlternance', e.target.value)} placeholder="Ex: 1 semaine CFA / 3 semaines entreprise" />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="methodesEvaluation">Méthodes d'évaluation</Label>
          <Textarea id="methodesEvaluation" value={data.methodesEvaluation} onChange={e => update('methodesEvaluation', e.target.value)} placeholder="Ex: QCM, mise en situation, étude de cas..." rows={2} />
        </div>
        <div className="md:col-span-2">
          <Label>Signature du formateur</Label>
          <div className="mt-1">
            <SignatureChamp valeur={data.formateurSignatureUrl || undefined} libelle="Signature du formateur" onChange={(v) => onChange({ ...data, formateurSignatureUrl: v || '' })} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Switch id="signaturesParDemiJournee" checked={!!data.signaturesParDemiJournee} onCheckedChange={(v) => onChange({ ...data, signaturesParDemiJournee: v })} />
            <Label htmlFor="signaturesParDemiJournee" className="cursor-pointer">Une signature par demi-journée (feuilles d'émargement)</Label>
            {data.signaturesParDemiJournee && (
              <SignaturesSeancesDialog
                personne={data.formateur}
                jours={unirJours(joursEmargementStagiaire(undefined, data), ...(stagiaires || []).map(s => joursEmargementStagiaire(s, data)))}
                blocs={getEmargementBlocs(data)}
                valeurs={data.formateurSignaturesSeances}
                onChange={(v) => onChange({ ...data, formateurSignaturesSeances: v })}
              />
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {data.signaturesParDemiJournee
              ? "Activé : chaque matin et chaque après-midi porte la signature ajoutée pour cette séance, pour le formateur et pour chaque stagiaire (bouton « Ajouter une signature » sur sa fiche). Une séance sans signature reste vide ; si le formateur n'a aucune signature par séance, sa signature habituelle est reprise."
              : "Désactivé : une seule signature par personne est reprise sur toutes les séances, comme d'habitude."}
          </p>
        </div>

        <div className="md:col-span-2 mt-2 p-4 border rounded-lg bg-muted/30">
          <Label className="font-semibold text-primary text-base">Indicateurs de résultats (critère 1)</Label>
          <p className="text-xs text-muted-foreground mt-1">Remplis automatiquement : année de fin de la formation, nombre de stagiaires saisis, et 100 % de satisfaction et d'assiduité dès qu'une formation est terminée. Vous pouvez modifier chaque case ; votre saisie est conservée.</p>
          <div className="grid md:grid-cols-2 gap-4 mt-3">
            <div>
              <Label htmlFor="anneeIndicateurs">Année des indicateurs</Label>
              <Input id="anneeIndicateurs" value={data.anneeIndicateurs || ''} onChange={e => update('anneeIndicateurs', e.target.value)} placeholder="Ex: 2025" />
            </div>
            <div>
              <Label htmlFor="nombreStagiairesFormes">Nombre de stagiaires formés</Label>
              <Input id="nombreStagiairesFormes" value={data.nombreStagiairesFormes || ''} onChange={e => update('nombreStagiairesFormes', e.target.value)} placeholder="Ex: 53" />
            </div>
            <div>
              <Label htmlFor="tauxSatisfaction">Taux de satisfaction (%)</Label>
              <Input id="tauxSatisfaction" value={data.tauxSatisfaction || ''} onChange={e => update('tauxSatisfaction', e.target.value)} placeholder="Ex: 95" />
            </div>
            <div>
              <Label htmlFor="nombreAvisSatisfaction">Nombre d'avis recueillis</Label>
              <Input id="nombreAvisSatisfaction" value={data.nombreAvisSatisfaction || ''} onChange={e => update('nombreAvisSatisfaction', e.target.value)} placeholder="Ex: 15" />
            </div>
            <div>
              <Label htmlFor="tauxAssiduite">Taux d'assiduité (%)</Label>
              <Input id="tauxAssiduite" value={data.tauxAssiduite || ''} onChange={e => update('tauxAssiduite', e.target.value)} placeholder="Ex: 100" />
            </div>
            <div />
            <div>
              <Label htmlFor="nbPresentesCertification">Candidats présentés à la certification</Label>
              <Input id="nbPresentesCertification" value={data.nbPresentesCertification || ''} onChange={e => update('nbPresentesCertification', e.target.value)} placeholder="Ex: 12" />
            </div>
            <div>
              <Label htmlFor="nbAdmisCertification">Candidats admis</Label>
              <Input id="nbAdmisCertification" value={data.nbAdmisCertification || ''} onChange={e => update('nbAdmisCertification', e.target.value)} placeholder="Ex: 11" />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="commentaireIndicateurs">Commentaire / analyse</Label>
              <Textarea id="commentaireIndicateurs" value={data.commentaireIndicateurs || ''} onChange={e => update('commentaireIndicateurs', e.target.value)} rows={3} placeholder="Analyse des résultats, contexte, plan d'action…" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Le taux d'obtention de la certification n'est pas saisi : il est calculé à partir des candidats présentés et admis.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Satisfaction et assiduité suivent les questionnaires et les émargements du dossier ; si vos questionnaires réels donnent un autre résultat, tapez-le : il remplace le calcul. Candidats présentés et admis : d'après les procès-verbaux de jury du certificateur.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FormationForm;
