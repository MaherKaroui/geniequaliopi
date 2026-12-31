import { useState, useEffect } from "react";
import { isIAP21Formation } from "@/lib/iaPro21hHumanized";
import { seedIAP21AICaches } from "@/lib/iaPro21hPreset";
import { isEXC21Formation } from "@/lib/excelPerf21hHumanized";
import { seedEXC21AICaches } from "@/lib/excelPerf21hPreset";
import { isNTCB2Formation } from "@/lib/ntcBloc2Humanized";
import { seedNTCB2AICaches } from "@/lib/ntcBloc2Preset";
import { isNTCB1Formation } from "@/lib/ntcBloc1Humanized";
import { seedNTCB1AICaches } from "@/lib/ntcBloc1Preset";
import { isMSP21Formation } from "@/lib/msp21Humanized";
import { seedMSP21AICaches } from "@/lib/msp21Preset";
import { isARH41366Formation } from "@/lib/arh41366Humanized";
import { seedARH41366AICaches } from "@/lib/arh41366Preset";
import { isCAPDEM37895Formation } from "@/lib/capDem37895Humanized";
import { seedCAPDEM37895AICaches } from "@/lib/capDem37895Preset";
import { isMDL40687Formation } from "@/lib/mdl40687Humanized";
import { seedMDL40687AICaches } from "@/lib/mdl40687Preset";
import { isGSC35Formation } from "@/lib/gererCentre35hHumanized";
import { seedGSC35AICaches } from "@/lib/gererCentre35hPreset";
import { isANG40Formation } from "@/lib/anglaisPro40hHumanized";
import { seedANG40AICaches } from "@/lib/anglaisPro40hPreset";
import { isCOH21Formation } from "@/lib/cohesionEquipe21hHumanized";
import { isGMA70Formation } from "@/lib/projecteursGrandMA70hHumanized";
import { isMSC70Formation } from "@/lib/machinerieScenique70hHumanized";
import { seedCOH21AICaches } from "@/lib/cohesionEquipe21hPreset";
import { isHYG14Formation } from "@/lib/hygieneAlimentaire14hHumanized";
import { seedHYG14AICaches } from "@/lib/hygieneAlimentaire14hPreset";
import { isHSP7Formation } from "@/lib/hygieneSante7hHumanized";
import { seedHSP7AICaches } from "@/lib/hygieneSante7hPreset";
import { isSST14Formation } from "@/lib/sst14hHumanized";
import { seedSST14AICaches } from "@/lib/sst14hPreset";
import { isVTC48Formation } from "@/lib/vtc48hHumanized";
import { seedVTC48AICaches } from "@/lib/vtc48hPreset";
import { isECO21Formation } from "@/lib/ecommerce21hHumanized";
import { seedECO21AICaches } from "@/lib/ecommerce21hPreset";
import { isMCR21Formation } from "@/lib/marketingContenus21hHumanized";
import { seedMCR21AICaches } from "@/lib/marketingContenus21hPreset";
import { isREC30Formation } from "@/lib/recrutement30hHumanized";
import { seedREC30AICaches } from "@/lib/recrutement30hPreset";
import { isCIL21Formation } from "@/lib/cils21hHumanized";
import { isLIS13Formation } from "@/lib/lissage13hHumanized";
import { isCDUI68Formation } from "@/lib/cdui68Humanized";
import { seedCDUI68AICaches } from "@/lib/cdui68Preset";
import { seedLIS13AICaches } from "@/lib/lissage13hPreset";
import { isIAMC21Formation } from "@/lib/iaMarketing21hHumanized";
import { seedIAMC21AICaches } from "@/lib/iaMarketing21hPreset";
import { isFLE6674Formation } from "@/lib/fle6674Humanized";
import { seedFLE6674AICaches } from "@/lib/fle6674Preset";
import { isCIL30Formation } from "@/lib/cils30hHumanized";
import { seedCIL21AICaches } from "@/lib/cils21hPreset";
import { seedCIL30AICaches } from "@/lib/cils30hPreset";
import { isCIL45Formation } from "@/lib/cils45hHumanized";
import { seedCIL45AICaches } from "@/lib/cils45hPreset";
import { isIAE67Formation } from "@/lib/iaEntreprise67hHumanized";
import { seedIAE67AICaches } from "@/lib/iaEntreprise67hPreset";
import { isWM14Formation } from "@/lib/webmarketing14hHumanized";
import { seedWM14AICaches } from "@/lib/webmarketing14hPreset";
import { seedGMA70AICaches } from "@/lib/projecteursGrandMA70hPreset";
import { seedMSC70AICaches } from "@/lib/machinerieScenique70hPreset";
import { isDRI47Formation } from "@/lib/droitInstitutions47hHumanized";
import { seedDRI47AICaches } from "@/lib/droitInstitutions47hPreset";
import { isFPA45Formation } from "@/lib/fpa45hHumanized";
import { seedFPA45AICaches } from "@/lib/fpa45hPreset";
import { isLRBFormation } from "@/lib/robertRS7013Humanized";
import { seedLRBAICaches } from "@/lib/robertRS7013Preset";
import { getCachedContentPack } from "@/lib/aiContentPack";
import { supabase } from "@/integrations/supabase/client";
import { OrganismeInfo, FormationInfo, StagiaireInfo } from "@/types/qualiopi";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Save, FolderOpen, Trash2, Clock, ChevronDown, ChevronUp, Plus, RefreshCw, Archive, ArchiveRestore, Search } from "lucide-react";

interface DossierHistoryProps {
  userId: string;
  organisme: OrganismeInfo;
  formation: FormationInfo;
  stagiaires: StagiaireInfo[];
  onLoad: (org: OrganismeInfo, form: FormationInfo, stag: StagiaireInfo[]) => void;
  /** Dossier à ouvrir dès que la liste est chargée (choisi depuis l'accueil). */
  ouvrirId?: string | null;
  onOuvert?: () => void;
}

interface SavedDossier {
  id: string;
  name: string;
  organisme: OrganismeInfo;
  formation: FormationInfo;
  stagiaires: StagiaireInfo[];
  created_at: string;
  updated_at: string;
  archived?: boolean;
}

/** Ligne de la liste : résumé sans images ni contenu (fonction saved_dossiers_liste). */
interface DossierResume {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  archived: boolean;
  org_nom: string | null;
  intitule: string | null;
  type_action: string | null;
  nb_stagiaires: number;
  noms_stagiaires: string | null;
}

const DossierHistory = ({ userId, organisme, formation, stagiaires, onLoad, ouvrirId, onOuvert }: DossierHistoryProps) => {
  const [dossiers, setDossiers] = useState<DossierResume[]>([]);
  const [ouverture, setOuverture] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [saveName, setSaveName] = useState("");
  const [currentDossierId, setCurrentDossierId] = useState<string | null>(null);
  const [showArchived, setShowArchived] = useState(false);
  const [search, setSearch] = useState("");
  const { toast } = useToast();

  const fetchDossiers = async () => {
    setLoading(true);
    // Résumé seulement : le dossier complet (logo, tampon, signatures, stagiaires) n'est lu qu'à l'ouverture.
    const { data, error } = await (supabase.rpc as any)("saved_dossiers_liste", { p_user: userId });
    if (error) {
      toast({ title: "Erreur", description: error.message, variant: "destructive" });
    } else {
      setDossiers((data as DossierResume[]) || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDossiers();
  }, [userId]);

  const handleSave = async () => {
    if (!organisme.nom) {
      toast({ title: "Erreur", description: "Remplissez au moins le nom de l'organisme", variant: "destructive" });
      return;
    }
    setSaving(true);
    const name = saveName.trim() || `${organisme.nom} – ${formation.intitule || "Sans formation"}`;
    const { data, error } = await supabase
      .from("saved_dossiers")
      .insert({
        user_id: userId,
        name,
        organisme: organisme as any,
        formation: formation as any,
        stagiaires: stagiaires as any,
      })
      .select()
      .single();
    if (error) {
      toast({ title: "Erreur", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Sauvegardé !", description: `Dossier "${name}" enregistré.` });
      setSaveName("");
      if (data) setCurrentDossierId((data as any).id);
      fetchDossiers();
    }
    setSaving(false);
  };

  const handleUpdate = async () => {
    if (!currentDossierId) return;
    setSaving(true);
    const name = saveName.trim() || `${organisme.nom} – ${formation.intitule || "Sans formation"}`;
    const { error } = await supabase
      .from("saved_dossiers")
      .update({
        name,
        organisme: organisme as any,
        formation: formation as any,
        stagiaires: stagiaires as any,
        updated_at: new Date().toISOString(),
      })
      .eq("id", currentDossierId);
    if (error) {
      toast({ title: "Erreur", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Mis à jour", description: `Dossier "${name}" actualisé.` });
      fetchDossiers();
    }
    setSaving(false);
  };

  const handleNew = () => {
    setCurrentDossierId(null);
    setSaveName("");
    toast({ title: "Nouveau dossier", description: "Modifiez la formation puis cliquez sur Sauvegarder pour créer un nouveau dossier (les autres infos sont conservées)." });
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("saved_dossiers").delete().eq("id", id);
    if (error) {
      toast({ title: "Erreur", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Supprimé" });
      if (currentDossierId === id) setCurrentDossierId(null);
      setDossiers((prev) => prev.filter((d) => d.id !== id));
    }
  };

  const handleToggleArchive = async (id: string, archived: boolean) => {
    const { error } = await supabase
      .from("saved_dossiers")
      .update({ archived: !archived } as any)
      .eq("id", id);
    if (error) {
      toast({ title: "Erreur", description: "Archivage impossible", variant: "destructive" });
      return;
    }
    toast({ title: !archived ? "Dossier archivé" : "Dossier désarchivé" });
    setDossiers((prev) => prev.map((d) => (d.id === id ? { ...d, archived: !archived } : d)));
  };

  /** Lit le dossier complet puis l'ouvre. */
  const chargerDossier = async (id: string) => {
    setOuverture(id);
    const { data, error } = await supabase.from("saved_dossiers").select("*").eq("id", id).single();
    setOuverture(null);
    if (error || !data) {
      toast({ title: "Erreur", description: error?.message || "Dossier introuvable", variant: "destructive" });
      return;
    }
    handleLoad(data as unknown as SavedDossier);
  };

  const handleLoad = (d: SavedDossier) => {
    // IA 21 h (non certifiante) : un dossier créé hors du formulaire n'a pas les packs du preset en cache
    // (veille, ressources, évaluations) ; on les recharge sans écraser un pack déjà présent.
    if (d.formation && isIAP21Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedIAP21AICaches(d.formation);
    }
    // Excel perfectionnement – 21 h : même rechargement des packs du preset.
    if (d.formation && isEXC21Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedEXC21AICaches(d.formation);
    }
    // Bloc 2 du TP NTC (RNCP39063BC02) : même rechargement des packs du preset (le TP complet n'est pas concerné).
    if (d.formation && isNTCB2Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedNTCB2AICaches(d.formation);
    }
    // Bloc 1 NTC (RNCP39063BC01) : même rechargement des packs du preset (aiguillage par intitulé).
    if (d.formation && isNTCB1Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedNTCB1AICaches(d.formation);
    }
    // Maquillage semi-permanent RS6459 : même rechargement des packs du preset.
    if (d.formation && isMSP21Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedMSP21AICaches(d.formation);
    }
    // TP ARH RNCP41366 : même rechargement des packs du preset.
    if (d.formation && isARH41366Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedARH41366AICaches(d.formation);
    }
    // CAP Déménageur sur VUL RNCP37895 : même rechargement des packs du preset.
    if (d.formation && isCAPDEM37895Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedCAPDEM37895AICaches(d.formation);
    }
    // BAC PRO Métiers de la logistique RNCP40687 : même rechargement des packs du preset.
    if (d.formation && isMDL40687Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedMDL40687AICaches(d.formation);
    }
    // Gérer son centre de formation – 35 h : même rechargement des packs du preset.
    if (d.formation && isGSC35Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedGSC35AICaches(d.formation);
    }
    // Anglais Professionnel – 40 h : même rechargement des packs du preset.
    if (d.formation && isANG40Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedANG40AICaches(d.formation);
    }
    // Cohésion d'équipe en entreprise – 21 h : même rechargement des packs du preset.
    if (d.formation && isCOH21Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedCOH21AICaches(d.formation);
    }
    // Hygiène alimentaire en restauration commerciale – 14 h : même rechargement des packs du preset.
    if (d.formation && isHYG14Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedHYG14AICaches(d.formation);
    }
    // Hygiène et santé professionnelle – 7 h : même rechargement des packs du preset.
    if (d.formation && isHSP7Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedHSP7AICaches(d.formation);
    }
    // Sauveteur secouriste du travail (SST) – formation initiale – 14 h : même rechargement des packs du preset.
    if (d.formation && isSST14Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedSST14AICaches(d.formation);
    }
    // Préparation à l'examen VTC (RS5637) – 140 h : même rechargement des packs du preset.
    if (d.formation && isVTC48Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedVTC48AICaches(d.formation);
    }
    // Créer et développer une e-boutique professionnelle (RS6475) – 21 h : même rechargement des packs du preset.
    if (d.formation && isECO21Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedECO21AICaches(d.formation);
    }
    // Marketing de contenus et réseaux sociaux (KASSIOPEE, 21 h) : même rechargement des packs du preset.
    if (d.formation && isMCR21Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedMCR21AICaches(d.formation);
    }
    // Recruter et intégrer ses collaborateurs (CP-FFP) – RS6168, 30 h : même rechargement des packs du preset.
    if (d.formation && isREC30Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedREC30AICaches(d.formation);
    }
    // Réaliser une extension de cils, un rehaussement de cils et de sourcils – RS7814, 45 h : même rechargement des packs du preset.
    // Réaliser un lissage brésilien – 13 h : même rechargement des packs du preset.
    // Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de contenus (RS7439) – 21 h : même rechargement des packs du preset.
    if (d.formation && isIAMC21Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedIAMC21AICaches(d.formation);
    }
    // TP Concepteur designer UI – RNCP42140 – 68 h : même rechargement des packs du preset.
    if (d.formation && isCDUI68Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedCDUI68AICaches(d.formation);
    }
    if (d.formation && isLIS13Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedLIS13AICaches(d.formation);
    }
    if (d.formation && isCIL21Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedCIL21AICaches(d.formation);
    }
    // Communiquer en français dans les secteurs du social et du médico-social (niveau B1) – RS6674, 21 h : même rechargement des packs du preset.
    if (d.formation && isFLE6674Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedFLE6674AICaches(d.formation);
    }
    if (d.formation && isCIL30Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedCIL30AICaches(d.formation);
    }
    if (d.formation && isCIL45Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedCIL45AICaches(d.formation);
    }
    // Développer son activité avec le webmarketing – 14 h : même rechargement des packs du preset.
    if (d.formation && isWM14Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedWM14AICaches(d.formation);
    }
    // Intelligence artificielle en entreprise – 67 h (non certifiante) : même rechargement des packs du preset.
    if (d.formation && isIAE67Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedIAE67AICaches(d.formation);
    }
    if (d.formation && isGMA70Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedGMA70AICaches(d.formation);
    }
    if (d.formation && isMSC70Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedMSC70AICaches(d.formation);
    }
    // Enseignement : fondamentaux du droit et des institutions : même rechargement des packs du preset.
    if (d.formation && isDRI47Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedDRI47AICaches(d.formation);
    }
    // Formation de formateur professionnel pour adultes (TP FPA – RNCP37275) : même rechargement des packs du preset.
    if (d.formation && isFPA45Formation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedFPA45AICaches(d.formation);
    }
    // Préparation à la Certification Le Robert (RS7013) : même rechargement des packs du preset.
    if (d.formation && isLRBFormation(d.formation.intitule, d.formation.codeRNCP) && !getCachedContentPack(d.formation)) {
      seedLRBAICaches(d.formation);
    }
    onLoad(d.organisme, d.formation, d.stagiaires);
    setCurrentDossierId(d.id);
    setSaveName(d.name);
    toast({ title: "Chargé", description: `Dossier "${d.name}" restauré.` });
  };

  // Dossier choisi depuis l'accueil : ouvert tout de suite, sans attendre la liste.
  useEffect(() => {
    if (!ouvrirId) return;
    onOuvert?.();
    chargerDossier(ouvrirId);
  }, [ouvrirId]);

  const q = search.trim().toLowerCase();
  const visible = dossiers
    .filter((d) => (showArchived ? d.archived : !d.archived))
    .filter((d) => {
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        (d.org_nom || "").toLowerCase().includes(q) ||
        (d.intitule || "").toLowerCase().includes(q) ||
        (d.noms_stagiaires || "").toLowerCase().includes(q)
      );
    });
  const archivedCount = dossiers.filter((d) => d.archived).length;
  const activeCount = dossiers.length - archivedCount;

  return (
    <div className="bg-card rounded-xl border shadow-card p-4 mb-6">
      <button
        className="w-full flex items-center justify-between text-left"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-2 font-semibold text-sm">
          <Clock className="w-4 h-4 text-primary" />
          Historique des dossiers
          {dossiers.length > 0 && (
            <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full">{dossiers.length}</span>
          )}
          {currentDossierId && (
            <span className="bg-emerald-500/10 text-emerald-700 text-xs px-2 py-0.5 rounded-full">Édition en cours</span>
          )}
        </div>
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {expanded && (
        <div className="mt-4 space-y-4">
          {/* Save / update / new */}
          <div className="flex flex-wrap gap-2">
            <input
              className="flex-1 min-w-[200px] px-3 py-2 text-sm border rounded-lg bg-background"
              placeholder="Nom du dossier (optionnel)"
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
            />
            {currentDossierId ? (
              <>
                <Button size="sm" onClick={handleUpdate} disabled={saving} className="gap-1">
                  <RefreshCw className="w-4 h-4" /> Mettre à jour
                </Button>
                <Button size="sm" variant="secondary" onClick={handleSave} disabled={saving} className="gap-1">
                  <Save className="w-4 h-4" /> Enregistrer comme nouveau
                </Button>
              </>
            ) : (
              <Button size="sm" onClick={handleSave} disabled={saving} className="gap-1">
                <Save className="w-4 h-4" /> Sauvegarder
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={handleNew} className="gap-1">
              <Plus className="w-4 h-4" /> Nouveau
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Astuce : chargez un dossier, changez uniquement la formation, puis cliquez sur <strong>Enregistrer comme nouveau</strong> pour créer une variante en gardant l'organisme et les stagiaires.
          </p>

          {/* Recherche */}
          <div className="relative border-t pt-3">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 mt-1.5 text-muted-foreground" />
            <input
              className="w-full pl-9 pr-3 py-2 text-sm border rounded-lg bg-background"
              placeholder="Rechercher un dossier, organisme, formation ou stagiaire..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Toggle actifs / archivés */}
          <div className="flex items-center justify-between border-t pt-3">
            <p className="text-xs font-medium text-muted-foreground">
              {showArchived ? `Dossiers archivés (${visible.length})` : `Dossiers actifs (${visible.length})`}
            </p>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowArchived((s) => !s)}
              className="gap-1 text-xs h-7"
            >
              {showArchived ? (
                <><ArchiveRestore className="w-3 h-3" /> Voir actifs ({activeCount})</>
              ) : (
                <><Archive className="w-3 h-3" /> Voir archivés ({archivedCount})</>
              )}
            </Button>
          </div>

          {/* List */}
          {loading ? (
            <p className="text-sm text-muted-foreground">Chargement...</p>
          ) : visible.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {showArchived ? "Aucun dossier archivé." : "Aucun dossier sauvegardé."}
            </p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {visible.map((d) => (
                <div key={d.id} className={`flex items-center justify-between p-3 rounded-lg transition-colors ${currentDossierId === d.id ? "bg-primary/5 border border-primary/30" : "bg-muted/50 hover:bg-muted"}`}>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm truncate">
                      {d.name}
                      {d.archived && <span className="text-xs text-muted-foreground ml-2">(archivé)</span>}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(d.updated_at || d.created_at).toLocaleDateString("fr-FR")} – {d.nb_stagiaires} stagiaire(s)
                    </p>
                  </div>
                  <div className="flex gap-1 ml-2">
                    <Button size="sm" variant="ghost" onClick={() => chargerDossier(d.id)} disabled={ouverture === d.id} className="gap-1 text-xs">
                      <FolderOpen className="w-3.5 h-3.5" /> {ouverture === d.id ? "Ouverture…" : "Charger"}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleToggleArchive(d.id, !!d.archived)}
                      title={d.archived ? "Désarchiver" : "Archiver"}
                    >
                      {d.archived ? <ArchiveRestore className="w-3.5 h-3.5" /> : <Archive className="w-3.5 h-3.5" />}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleDelete(d.id)} className="text-destructive hover:text-destructive">
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DossierHistory;
