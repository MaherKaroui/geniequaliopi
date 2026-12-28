import { useRef, useState } from "react";
import type { OrganismeInfo } from "@/types/qualiopi";
import BesoinsFiche from "@/components/BesoinsFiche";
import { questionsFicheKassiopee } from "@/lib/kassiopeeBesoins";
import { StagiaireInfo, FormationInfo, type MotifAbandon } from "@/types/qualiopi";
import { MOTIFS_ABANDON } from "@/lib/abandon";
import FakeStagiairesToolbar from "@/components/FakeStagiairesToolbar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { X, PenTool, FileUp, Loader2 } from "lucide-react";
import SignaturePad from "@/components/SignaturePad";
import SignaturesSeancesDialog from "@/components/SignaturesSeancesDialog";
import { getEmargementBlocs, joursEmargementStagiaire } from "@/lib/documentGenerator";
import ExperiencesEditor from "@/components/ExperiencesEditor";
import CerfaComplementEditor from "@/components/CerfaComplementEditor";
import { rechercherEntrepriseParSiret } from "@/lib/siretLookup";
import { completerNir, debutNir } from "@/lib/nir";
import { toast } from "sonner";
import { TYPES_FINANCEMENT, normaliserFinanceur } from "@/lib/financement";
import { estCertifiante } from "@/lib/formationResolue";
import { supabase } from "@/integrations/supabase/client";
import { extractConvocationFromDocx, convocationToStagiaire } from "@/lib/convocationExtractor";
import {
  extractMultipleStagiairesFromFile,
  extractionToStagiaire,
  mergeExtractions,
  type StagiaireExtraction,
} from "@/lib/stagiaireFileExtractor";



const FORMATEURS_PREDIFINIS = [
  "AHMED EL HILALI",
  "CHRISTIAN PEREZ",
  "DA COSTA DAVID",
  "HAMADI SOULEIMANI",
  "LOUIS PELEGRY",
  "PHILIPPE DYLAN",
  "SALAM ABDELLAH",
  "Thierry VANDENABEELE",
  "RENUKA CALISSTUS SURESH",
];

interface StagiairesFormProps {
  data: StagiaireInfo[];
  onChange: (data: StagiaireInfo[]) => void;
  formation?: FormationInfo;
  /** Types d'actions de l'organisme : la saisie des expériences s'affiche pour la VAE et le BC. */
  typesActions?: string[];
  /** Organisme : affiche les cases de l'évaluation des besoins quand il a son propre questionnaire. */
  organisme?: OrganismeInfo;
}

const emptyStagiaire: StagiaireInfo = {
  civilite: "", nom: "", prenom: "", email: "", telephone: "", entreprise: "", responsableEntreprise: "", signatureResponsableUrl: "", poste: "", dateNaissance: "", dateDebutFormation: "", dateFinFormation: "", tarifFormation: "", signatureUrl: "",
  adresse: "", codePostal: "", commune: "", nationalite: "", nir: "", departementNaissance: "", communeNaissance: "", diplome: "", rqth: "", formateur: "", formateurSignatureUrl: "", adresseEntreprise: "", siretEntreprise: "", dateNaissanceResponsable: "", emailResponsable: "",
};

const StagiairesForm = ({ data, onChange, formation, typesActions, organisme }: StagiairesFormProps) => {
  const questionsBesoins = organisme && formation ? questionsFicheKassiopee(organisme, formation) : [];
  const avecExperiences = !!typesActions?.some((t) => t === "vae" || t === "bilans-competences");
  const estVAE = !!typesActions?.includes("vae");
  const estCFA = !!typesActions?.includes("apprentissage");
  const sigRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const sigRespRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const sigFormateurRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const cerfaInputRef = useRef<HTMLInputElement | null>(null);
  const convocInputRef = useRef<HTMLInputElement | null>(null);
  // Track which signature pad is open: "sig-0", "resp-1", "formateur-2", etc.
  const [drawingPad, setDrawingPad] = useState<string | null>(null);
  const [importingCerfa, setImportingCerfa] = useState(false);
  const [siretLoading, setSiretLoading] = useState<number | null>(null);
  const [importingConvoc, setImportingConvoc] = useState(false);
  const addStagiaire = () => onChange([...data, { ...emptyStagiaire }]);
  const nbFictifs = data.filter(s => s.fictif).length;
  const removeStagiaire = (index: number) => onChange(data.filter((_, i) => i !== index));
  const updateStagiaire = (index: number, field: keyof StagiaireInfo, value: string) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };
  const handleSigFile = (index: number, file: File) => {
    const reader = new FileReader();
    reader.onload = () => updateStagiaire(index, 'signatureUrl', reader.result as string);
    reader.readAsDataURL(file);
  };
  const handleSigRespFile = (index: number, file: File) => {
    const reader = new FileReader();
    reader.onload = () => updateStagiaire(index, 'signatureResponsableUrl', reader.result as string);
    reader.readAsDataURL(file);
  };
  const handleSigFormateurFile = (index: number, file: File) => {
    const reader = new FileReader();
    reader.onload = () => updateStagiaire(index, 'formateurSignatureUrl', reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleCerfaImport = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setImportingCerfa(true);
    const newStagiaires: StagiaireInfo[] = [];
    let successCount = 0;
    let errorCount = 0;

    try {
      for (const file of Array.from(files)) {
        try {
          const dataUrl: string = await new Promise((resolve, reject) => {
            const r = new FileReader();
            r.onload = () => resolve(r.result as string);
            r.onerror = reject;
            r.readAsDataURL(file);
          });

          const { data: extracted, error } = await supabase.functions.invoke("extract-cerfa", {
            body: { fileDataUrl: dataUrl },
          });

          if (error || !extracted || extracted.error) {
            console.error("CERFA extraction error:", error || extracted?.error);
            errorCount++;
            continue;
          }

          newStagiaires.push({
            ...emptyStagiaire,
            ...extracted,
            nom: String(extracted.nom || "").toUpperCase(),
            prenom: String(extracted.prenom || "").charAt(0).toUpperCase() + String(extracted.prenom || "").slice(1).toLowerCase(),
          });
          successCount++;
        } catch (e) {
          console.error("Erreur fichier CERFA:", e);
          errorCount++;
        }
      }

      if (newStagiaires.length > 0) {
        onChange([...data, ...newStagiaires]);
      }
      if (successCount > 0) toast.success(`${successCount} CERFA importé(s) avec succès`);
      if (errorCount > 0) toast.error(`${errorCount} CERFA n'ont pas pu être lus`);
    } finally {
      setImportingCerfa(false);
      if (cerfaInputRef.current) cerfaInputRef.current.value = "";
    }
  };

  const handleConvocImport = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setImportingConvoc(true);
    let successCount = 0;
    let errorCount = 0;

    try {
      // 1) Extraire chaque fichier (peut retourner plusieurs stagiaires + entreprise)
      const perFile: { file: File; ex: StagiaireExtraction; entreprise?: string }[] = [];
      for (const file of Array.from(files)) {
        try {
          const multi = await extractMultipleStagiairesFromFile(file);
          if (multi.stagiaires.length === 0) {
            errorCount++;
            continue;
          }
          multi.stagiaires.forEach((ex) => {
            if (multi.entreprise && !ex.entreprise) ex.entreprise = multi.entreprise;
            perFile.push({ file, ex, entreprise: multi.entreprise });
          });
        } catch (e) {
          console.error("Erreur lecture fichier:", file.name, e);
          errorCount++;
        }
      }

      // 2) Regrouper par stagiaire (clé = nom + prénom normalisés)
      const groups = new Map<string, StagiaireExtraction[]>();
      const orphelins: StagiaireExtraction[] = [];
      perFile.forEach(({ ex }) => {
        const key = `${(ex.nom || "").toUpperCase()}|${(ex.prenom || "").toUpperCase()}`.trim();
        if (key === "|" || (!ex.nom && !ex.prenom)) {
          orphelins.push(ex);
          return;
        }
        const arr = groups.get(key) ?? [];
        arr.push(ex);
        groups.set(key, arr);
      });

      // 3) Fusionner et créer les stagiaires
      const newStagiaires: StagiaireInfo[] = [];
      groups.forEach((arr) => {
        const merged = mergeExtractions(arr);
        if (merged.nom || merged.prenom) {
          newStagiaires.push(extractionToStagiaire(merged, { ...emptyStagiaire }));
          successCount++;
        } else {
          errorCount++;
        }
      });

      if (newStagiaires.length > 0) onChange([...data, ...newStagiaires]);
      if (orphelins.length > 0) {
        toast.warning(`${orphelins.length} fichier(s) sans identité détectée — ignoré(s)`);
      }
      if (successCount > 0)
        toast.success(`${successCount} stagiaire(s) importé(s) depuis ${Array.from(files).length} fichier(s)`);
      if (errorCount > 0 && successCount === 0)
        toast.error(`${errorCount} fichier(s) illisible(s)`);
    } finally {
      setImportingConvoc(false);
      if (convocInputRef.current) convocInputRef.current.value = "";
    }
  };


  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold">Stagiaires</h2>
          <p className="text-sm text-muted-foreground">{data.length} stagiaire(s) ajouté(s) · {data.length - nbFictifs} réel(s) / {nbFictifs} fictif(s)</p>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <input
            ref={cerfaInputRef}
            type="file"
            accept="application/pdf"
            multiple
            className="hidden"
            onChange={(e) => handleCerfaImport(e.target.files)}
          />
          <Button
            onClick={() => cerfaInputRef.current?.click()}
            size="sm"
            variant="outline"
            disabled={importingCerfa}
            className="gap-1 h-9"
          >
            {importingCerfa ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileUp className="w-4 h-4" />}
            {importingCerfa ? "Extraction..." : "Importer CERFA"}
          </Button>
          <input
            ref={convocInputRef}
            type="file"
            accept=".docx,.pdf,.xlsx,.xls,.csv,.txt,.html,.htm,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            multiple
            className="hidden"
            onChange={(e) => handleConvocImport(e.target.files)}
          />
          <Button
            onClick={() => convocInputRef.current?.click()}
            size="sm"
            variant="outline"
            disabled={importingConvoc}
            className="gap-1 h-9"
            title="Importer n'importe quel fichier contenant des infos stagiaire (convocation, contrat, devis, attestation, CERFA, Excel…)"
          >
            {importingConvoc ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileUp className="w-4 h-4" />}
            {importingConvoc ? "Extraction..." : "Importer fichiers stagiaire"}
          </Button>
          <Button onClick={addStagiaire} size="sm" className="h-9">
            + Ajouter
          </Button>
        </div>
      </div>

      <FakeStagiairesToolbar value={data} onChange={onChange} formation={formation} compact />

      {data.length === 0 && (
        <div className="text-center py-12 bg-secondary/50 rounded-xl border border-dashed border-border">
          <p className="text-muted-foreground">Aucun stagiaire ajouté</p>
          <Button onClick={addStagiaire} variant="outline" size="sm" className="mt-3">
            + Ajouter un stagiaire
          </Button>
        </div>
      )}

      {data.map((stagiaire, index) => (
        <div key={index} className="p-4 bg-card rounded-xl border shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-primary flex items-center gap-2">Stagiaire {index + 1}{stagiaire.fictif && <Badge variant="secondary" className="text-[10px]">Fictif</Badge>}</span>
            <Button variant="ghost" size="sm" onClick={() => removeStagiaire(index)} className="text-destructive hover:text-destructive text-xs">
              Supprimer
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <Label>Civilité</Label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={stagiaire.civilite}
                onChange={e => updateStagiaire(index, 'civilite', e.target.value)}
              >
                <option value="">—</option>
                <option value="M.">M.</option>
                <option value="Mme">Mme</option>
              </select>
            </div>
            <div>
              <Label>Nom *</Label>
              <Input value={stagiaire.nom} onChange={e => updateStagiaire(index, 'nom', e.target.value)} placeholder="Nom" />
            </div>
            <div>
              <Label>Prénom *</Label>
              <Input value={stagiaire.prenom} onChange={e => updateStagiaire(index, 'prenom', e.target.value)} placeholder="Prénom" />
            </div>
            <div>
              <Label>Date de naissance</Label>
              <Input type="date" value={stagiaire.dateNaissance} onChange={e => updateStagiaire(index, 'dateNaissance', e.target.value)} />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={stagiaire.email} onChange={e => updateStagiaire(index, 'email', e.target.value)} placeholder="email@exemple.fr" />
            </div>
            <div>
              <Label>Téléphone</Label>
              <Input value={stagiaire.telephone} onChange={e => updateStagiaire(index, 'telephone', e.target.value)} placeholder="06..." />
            </div>
            <div>
              <Label>Nationalité</Label>
              <Input value={stagiaire.nationalite || ""} onChange={e => updateStagiaire(index, 'nationalite', e.target.value)} placeholder="Française" />
            </div>
            <div>
              <Label>Pièce d'identité au dossier</Label>
              <Input value={stagiaire.pieceIdentite || ""} onChange={e => updateStagiaire(index, 'pieceIdentite', e.target.value)} placeholder="Titre de séjour, carte d'identité…" />
            </div>
            <div>
              <Label>Langue maternelle (déclarée)</Label>
              <Input value={stagiaire.langueMaternelle || ""} onChange={e => updateStagiaire(index, 'langueMaternelle', e.target.value)} placeholder="Bengali, arabe…" />
            </div>
            <div>
              <Label>Niveau CECRL de départ (test)</Label>
              <Input value={stagiaire.niveauCECRL || ""} onChange={e => updateStagiaire(index, 'niveauCECRL', e.target.value)} placeholder="A2" />
            </div>
            <div>
              <Label>Source du niveau CECRL</Label>
              <Input value={stagiaire.sourceNiveauCECRL || ""} onChange={e => updateStagiaire(index, 'sourceNiveauCECRL', e.target.value)} placeholder="Test de positionnement du …" />
            </div>
            <div>
              <Label>NIR (n° sécu) — clé calculée automatiquement</Label>
              <Input
                value={stagiaire.nir || ""}
                onFocus={() => { if (!stagiaire.nir) { const d = debutNir(stagiaire.civilite || "", stagiaire.dateNaissance || "", stagiaire.departementNaissance || ""); if (d) updateStagiaire(index, 'nir', d); } }}
                onChange={e => updateStagiaire(index, 'nir', completerNir(e.target.value))}
                placeholder="13 chiffres → clé ajoutée"
              />
            </div>
            <div className="md:col-span-2">
              <Label>Adresse</Label>
              <Input value={stagiaire.adresse || ""} onChange={e => updateStagiaire(index, 'adresse', e.target.value)} placeholder="12 rue de la Paix" />
            </div>
            <div>
              <Label>Code postal</Label>
              <Input value={stagiaire.codePostal || ""} onChange={e => updateStagiaire(index, 'codePostal', e.target.value)} placeholder="75001" />
            </div>
            <div>
              <Label>Commune</Label>
              <Input value={stagiaire.commune || ""} onChange={e => updateStagiaire(index, 'commune', e.target.value)} placeholder="Paris" />
            </div>
            <div>
              <Label>Département de naissance</Label>
              <Input value={stagiaire.departementNaissance || ""} onChange={e => updateStagiaire(index, 'departementNaissance', e.target.value)} placeholder="75" />
            </div>
            <div>
              <Label>Commune de naissance</Label>
              <Input value={stagiaire.communeNaissance || ""} onChange={e => updateStagiaire(index, 'communeNaissance', e.target.value)} placeholder="Paris" />
            </div>
            {questionsBesoins.length > 0 && (
              <BesoinsFiche
                questions={questionsBesoins}
                reponses={stagiaire.besoinsReponses || {}}
                nbStagiaires={data.length}
                onChange={(besoinsReponses) => { const updated = [...data]; updated[index] = { ...updated[index], besoinsReponses }; onChange(updated); }}
                onAppliquerATous={(cle, valeurs) => onChange(data.map(x => ({ ...x, besoinsReponses: { ...(x.besoinsReponses || {}), [cle]: valeurs } })))}
              />
            )}
            <div>
              <Label>Diplôme le plus élevé</Label>
              <Input value={stagiaire.diplome || ""} onChange={e => updateStagiaire(index, 'diplome', e.target.value)} placeholder="Baccalauréat, BTS..." />
            </div>
            <div>
              <Label>Durée de résidence en France (FLE)</Label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={stagiaire.dureeEnFrance || ""} onChange={e => updateStagiaire(index, 'dureeEnFrance', e.target.value)}>
                <option value="">Non renseignée</option>
                {["Moins d'1 an", "1 à 3 ans", "3 à 5 ans", "Plus de 5 ans"].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <Label>RQTH</Label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={stagiaire.rqth || ""}
                onChange={e => updateStagiaire(index, 'rqth', e.target.value)}
              >
                <option value="">—</option>
                <option value="oui">Oui</option>
                <option value="non">Non</option>
              </select>
            </div>
            <div>
              <Label>Type de financement</Label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={normaliserFinanceur(stagiaire.financeur)}
                onChange={e => updateStagiaire(index, 'financeur', e.target.value)}
              >
                <option value="">Automatique ({(stagiaire.entreprise || "").trim() ? "OPCO" : "financement personnel"})</option>
                {TYPES_FINANCEMENT.map((t) => (
                  <option key={t.value} value={t.value} disabled={t.value === "CPF" && !!formation && !estCertifiante(formation)}>
                    {t.label}{t.value === "CPF" && !!formation && !estCertifiante(formation) ? " — formation non certifiante" : ""}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2 lg:col-span-3 rounded-md border border-amber-300/60 bg-amber-50/40 p-3 space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={!!stagiaire.abandon}
                  onChange={(e) => {
                    const updated = [...data];
                    updated[index] = { ...updated[index], abandon: e.target.checked ? { date: "", motif: "initiative_apprenti" } : undefined };
                    onChange(updated);
                  }}
                />
                Abandon / sortie anticipée (fichiers et mails d'abandon générés automatiquement)
              </label>
              {stagiaire.abandon && (
                <div className="grid gap-2 md:grid-cols-3">
                  <div>
                    <Label>Date de sortie</Label>
                    <Input type="date" value={stagiaire.abandon.date} onChange={(e) => { const updated = [...data]; updated[index] = { ...updated[index], abandon: { ...stagiaire.abandon!, date: e.target.value } }; onChange(updated); }} />
                  </div>
                  <div>
                    <Label>Motif</Label>
                    <select
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={stagiaire.abandon.motif}
                      onChange={(e) => { const updated = [...data]; updated[index] = { ...updated[index], abandon: { ...stagiaire.abandon!, motif: e.target.value as MotifAbandon } }; onChange(updated); }}
                    >
                      {MOTIFS_ABANDON.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <Label>Précision (facultatif)</Label>
                    <Input value={stagiaire.abandon.precision || ""} placeholder="ex. réorientation vers le commerce" onChange={(e) => { const updated = [...data]; updated[index] = { ...updated[index], abandon: { ...stagiaire.abandon!, precision: e.target.value } }; onChange(updated); }} />
                  </div>
                </div>
              )}
            </div>
            {estCFA && (
              <CerfaComplementEditor
                value={stagiaire.cerfa || {}}
                onChange={(cerfa) => { const updated = [...data]; updated[index] = { ...updated[index], cerfa }; onChange(updated); }}
              />
            )}
            {avecExperiences && (
              <ExperiencesEditor
                value={stagiaire.experiences || []}
                onChange={(experiences) => { const updated = [...data]; updated[index] = { ...updated[index], experiences }; onChange(updated); }}
                projet={stagiaire.projetVAE}
                onProjetChange={(v) => updateStagiaire(index, 'projetVAE', v)}
                projetLabel={estVAE ? "Motivation et projet exprimés par le candidat" : "Attentes exprimées par le bénéficiaire (fiche préalable)"}
              />
            )}
            <div>
              <Label>Entreprise</Label>
              <Input value={stagiaire.entreprise} onChange={e => updateStagiaire(index, 'entreprise', e.target.value)} placeholder="Entreprise" />
            </div>
            <div>
              <Label>Adresse entreprise</Label>
              <Input value={stagiaire.adresseEntreprise || ""} onChange={e => updateStagiaire(index, 'adresseEntreprise', e.target.value)} placeholder="Adresse de l'entreprise" />
            </div>
            <div>
              <Label>SIRET entreprise</Label>
              <div className="flex gap-2">
                <Input value={stagiaire.siretEntreprise || ""} onChange={e => updateStagiaire(index, 'siretEntreprise', e.target.value)} placeholder="SIRET de l'entreprise" />
                <Button type="button" variant="outline" disabled={siretLoading === index} onClick={async () => {
                  setSiretLoading(index);
                  try {
                    const r: any = await rechercherEntrepriseParSiret(stagiaire.siretEntreprise || "");
                    if (!r) { toast.error("Aucune entreprise trouvée pour ce SIRET"); return; }
                    const cur = data[index];
                    const cerfa = { ...(cur.cerfa || {}) };
                    if (r.cerfaApe) cerfa.codeApe = r.cerfaApe;
                    if (r.cerfaIdcc) cerfa.idcc = r.cerfaIdcc;
                    cerfa.employeurPublic = r.cerfaPublic;
                    if (r.cerfaTypeEmployeur && !cerfa.typeEmployeur) cerfa.typeEmployeur = r.cerfaTypeEmployeur;
                    if (r.cerfaRegimeSocial && !cerfa.regimeSocial) cerfa.regimeSocial = r.cerfaRegimeSocial;
                    if (r.cerfaEmployeurSpecifique && !cerfa.employeurSpecifique) cerfa.employeurSpecifique = r.cerfaEmployeurSpecifique;
                    if (r.posteResponsable) cerfa.maitreEmploi = r.posteResponsable;
                    const updated = [...data];
                    updated[index] = { ...cur, entreprise: r.entreprise || cur.entreprise, adresseEntreprise: r.adresseEntreprise || cur.adresseEntreprise, siretEntreprise: r.siretEntreprise, responsableEntreprise: r.responsableEntreprise || cur.responsableEntreprise, dateNaissanceResponsable: r.dateNaissanceResponsable || cur.dateNaissanceResponsable, cerfa };
                    onChange(updated);
                    toast.success(`Entreprise remplie : ${r.entreprise}`, { description: r.responsableEntreprise ? `${r.responsableEntreprise} — ${r.posteResponsable}` : undefined });
                  } catch (e: any) { toast.error(e?.message || "Recherche impossible"); }
                  finally { setSiretLoading(null); }
                }}>{siretLoading === index ? <Loader2 className="h-4 w-4 animate-spin" /> : "Remplir"}</Button>
              </div>
            </div>
            <div>
              <Label>Responsable entreprise</Label>
              <Input value={stagiaire.responsableEntreprise || ""} onChange={e => updateStagiaire(index, 'responsableEntreprise', e.target.value)} placeholder="Nom du responsable" />
            </div>
            <div>
              <Label>Date de naissance responsable</Label>
              <Input type={/^\d{4}-\d{2}$/.test(stagiaire.dateNaissanceResponsable || "") ? "month" : "date"} value={stagiaire.dateNaissanceResponsable || ""} onChange={e => updateStagiaire(index, 'dateNaissanceResponsable', e.target.value)} />
              {/^\d{4}-\d{2}$/.test(stagiaire.dateNaissanceResponsable || "") && (
                <button type="button" className="mt-1 text-xs text-muted-foreground underline" onClick={() => updateStagiaire(index, 'dateNaissanceResponsable', '')}>Mois et année seuls (jour inconnu) — effacer pour saisir la date complète</button>
              )}
            </div>
            <div>
              <Label>Email responsable</Label>
              <Input type="email" value={stagiaire.emailResponsable || ""} onChange={e => updateStagiaire(index, 'emailResponsable', e.target.value)} placeholder="Email du responsable" />
            </div>
            <div>
              <Label>Poste</Label>
              <Input value={stagiaire.poste} onChange={e => updateStagiaire(index, 'poste', e.target.value)} placeholder="Poste occupé" />
            </div>
            <div>
              <Label>Date début formation</Label>
              <Input type="date" value={stagiaire.dateDebutFormation} onChange={e => updateStagiaire(index, 'dateDebutFormation', e.target.value)} />
            </div>
            <div>
              <Label>Date fin formation</Label>
              <Input type="date" value={stagiaire.dateFinFormation} onChange={e => updateStagiaire(index, 'dateFinFormation', e.target.value)} />
            </div>
            <div>
              <Label>Tarif formation (€)</Label>
              <Input
                type="text"
                inputMode="decimal"
                value={stagiaire.tarifFormation || ""}
                onChange={e => updateStagiaire(index, 'tarifFormation', e.target.value)}
                placeholder="Ex : 2500 (prioritaire sur le tarif global)"
              />
            </div>
          </div>
          {/* Signature stagiaire */}
          <div className="space-y-2 mt-2 pt-2 border-t border-border/50">
            <div className="flex items-center gap-3">
              <Label className="text-xs font-semibold">Signature stagiaire</Label>
              {stagiaire.signatureUrl ? (
                <div className="relative group">
                  <img src={stagiaire.signatureUrl} alt="Signature" className="h-10 w-auto max-w-[120px] object-contain rounded border bg-white p-0.5" />
                  <button
                    onClick={() => updateStagiaire(index, 'signatureUrl', '')}
                    className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ) : (
                <span className="text-xs text-muted-foreground">Aucune</span>
              )}
              <input
                ref={el => { sigRefs.current[index] = el; }}
                type="file" accept="image/*" className="hidden"
                onChange={e => { const f = e.target.files?.[0]; if (f) handleSigFile(index, f); }}
              />
              <Button variant="outline" size="sm" className="h-7 text-xs" onClick={() => sigRefs.current[index]?.click()}>
                {stagiaire.signatureUrl ? "Changer" : "Charger"}
              </Button>
              <Button variant="outline" size="sm" className="h-7 text-xs gap-1" onClick={() => setDrawingPad(drawingPad === `sig-${index}` ? null : `sig-${index}`)}>
                <PenTool className="w-3 h-3" /> Dessiner
              </Button>
              {formation?.signaturesParDemiJournee && (
                <SignaturesSeancesDialog
                  personne={`${stagiaire.prenom} ${stagiaire.nom}`.trim()}
                  jours={joursEmargementStagiaire(stagiaire, formation)}
                  blocs={getEmargementBlocs(formation)}
                  valeurs={stagiaire.signaturesSeances}
                  onChange={(v) => onChange(data.map((x, i) => i === index ? { ...x, signaturesSeances: v } : x))}
                />
              )}
            </div>
            {drawingPad === `sig-${index}` && (
              <SignaturePad
                label="✍️ Signature stagiaire"
                onSave={(dataUrl) => { updateStagiaire(index, 'signatureUrl', dataUrl); setDrawingPad(null); }}
                onCancel={() => setDrawingPad(null)}
              />
            )}
          </div>
          {/* Signature responsable entreprise */}
          <div className="space-y-2 mt-2 pt-2 border-t border-border/50">
            <div className="flex items-center gap-3">
              <Label className="text-xs font-semibold">Signature resp. entreprise</Label>
              {stagiaire.signatureResponsableUrl ? (
                <div className="relative group">
                  <img src={stagiaire.signatureResponsableUrl} alt="Signature responsable" className="h-10 w-auto max-w-[120px] object-contain rounded border bg-white p-0.5" />
                  <button
                    onClick={() => updateStagiaire(index, 'signatureResponsableUrl', '')}
                    className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ) : (
                <span className="text-xs text-muted-foreground">Aucune</span>
              )}
              <input
                ref={el => { sigRespRefs.current[index] = el; }}
                type="file" accept="image/*" className="hidden"
                onChange={e => { const f = e.target.files?.[0]; if (f) handleSigRespFile(index, f); }}
              />
              <Button variant="outline" size="sm" className="h-7 text-xs" onClick={() => sigRespRefs.current[index]?.click()}>
                {stagiaire.signatureResponsableUrl ? "Changer" : "Charger"}
              </Button>
              <Button variant="outline" size="sm" className="h-7 text-xs gap-1" onClick={() => setDrawingPad(drawingPad === `resp-${index}` ? null : `resp-${index}`)}>
                <PenTool className="w-3 h-3" /> Dessiner
              </Button>
            </div>
            {drawingPad === `resp-${index}` && (
              <SignaturePad
                label="✍️ Signature responsable entreprise"
                onSave={(dataUrl) => { updateStagiaire(index, 'signatureResponsableUrl', dataUrl); setDrawingPad(null); }}
                onCancel={() => setDrawingPad(null)}
              />
            )}
          </div>
          {/* Signature formateur */}
          <div className="space-y-2 mt-2 pt-2 border-t border-border/50">
            <div className="flex items-center gap-3">
              <Label className="text-xs font-semibold">Signature formateur</Label>
              {stagiaire.formateurSignatureUrl ? (
                <div className="relative group">
                  <img src={stagiaire.formateurSignatureUrl} alt="Signature formateur" className="h-10 w-auto max-w-[120px] object-contain rounded border bg-white p-0.5" />
                  <button
                    onClick={() => updateStagiaire(index, 'formateurSignatureUrl', '')}
                    className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ) : (
                <span className="text-xs text-muted-foreground">Aucune</span>
              )}
              <input
                ref={el => { sigFormateurRefs.current[index] = el; }}
                type="file" accept="image/*" className="hidden"
                onChange={e => { const f = e.target.files?.[0]; if (f) handleSigFormateurFile(index, f); }}
              />
              <Button variant="outline" size="sm" className="h-7 text-xs" onClick={() => sigFormateurRefs.current[index]?.click()}>
                {stagiaire.formateurSignatureUrl ? "Changer" : "Charger"}
              </Button>
              <Button variant="outline" size="sm" className="h-7 text-xs gap-1" onClick={() => setDrawingPad(drawingPad === `formateur-${index}` ? null : `formateur-${index}`)}>
                <PenTool className="w-3 h-3" /> Dessiner
              </Button>
            </div>
            {drawingPad === `formateur-${index}` && (
              <SignaturePad
                label="✍️ Signature formateur"
                onSave={(dataUrl) => { updateStagiaire(index, 'formateurSignatureUrl', dataUrl); setDrawingPad(null); }}
                onCancel={() => setDrawingPad(null)}
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StagiairesForm;
