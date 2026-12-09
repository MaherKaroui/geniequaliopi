/** Espace Examen GOTRM : formulaire de saisie (sans export EDOF) qui remplit les 6 modèles SPACE CONSEILS. */
import { useState } from "react";
import JSZip from "jszip";
import { Link } from "react-router-dom";
import { ArrowLeft, Download, Plus, Trash2, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { EdofCandidat } from "@/lib/edofAuto/candidats";
import { genererSessionGotrm, planGotrm } from "@/lib/edofAuto/gotrm";
import { mailsConvocationsGotrm } from "@/lib/edofAuto/gotrmMails";
import type { ContexteRS7650, Jure } from "@/lib/edofAuto/rs7650Pdf";

type Cand = Pick<EdofCandidat, "civilite" | "prenom" | "nom" | "dateNaissance" | "adresse" | "codePostal" | "ville" | "email" | "telephone" | "numeroDossier">;
interface Form {
  centre: { nom: string; adresse: string; ville: string; siret: string; telephone: string; email: string; nda: string };
  habilitation: string; dateHabilitation: string;
  dateDebut: string; dateFin: string; lieu: string; adresseEpreuve: string; formateur: string;
  jury: Jure[]; candidats: Cand[];
}
const candVide = (): Cand => ({ civilite: "", prenom: "", nom: "", dateNaissance: "", adresse: "", codePostal: "", ville: "", email: "", telephone: "", numeroDossier: "" });
const vide: Form = {
  centre: { nom: "", adresse: "", ville: "", siret: "", telephone: "", email: "", nda: "" }, habilitation: "", dateHabilitation: "",
  dateDebut: "", dateFin: "", lieu: "", adresseEpreuve: "", formateur: "",
  jury: [0, 1, 2].map((i) => ({ civilite: "", nom: "", statut: "", qualite: i < 2 ? "Membre du jury" : "Surveillant", email: "" })),
  candidats: [candVide()],
};
const CLE = "examen-gotrm-formulaire";

export default function ExamenGOTRM() {
  const [f, setF] = useState<Form>(() => { try { return { ...vide, ...JSON.parse(localStorage.getItem(CLE) || "{}") }; } catch { return vide; } });
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState("");
  const maj = (n: Form) => { setF(n); localStorage.setItem(CLE, JSON.stringify(n)); };
  const champ = (label: string, v: string, on: (x: string) => void, type = "text") => (
    <div className="space-y-1"><Label>{label}</Label><Input type={type} value={v} onChange={(e) => on(e.target.value)} /></div>
  );
  const manque = [
    !f.centre.nom && "le nom du centre", !f.dateFin && "le dernier jour de formation",
    !f.jury[0]?.nom && "le 1er juré", !f.candidats.some((c) => c.nom) && "au moins un candidat",
  ].filter(Boolean) as string[];

  async function generer() {
    setErreur(""); setEnCours(true);
    try {
      const candidats: EdofCandidat[] = f.candidats.filter((c) => c.nom).map((c) => ({
        ...c, codeCertif: "RNCP40990", intitule: "Gestionnaire des opérations de transport routier de marchandises",
        numeroSession: "", dateDebut: f.dateDebut, dateFin: f.dateFin, lieuVille: f.centre.ville, statut: "Terminé (saisie manuelle)", dateInscription: "",
      }));
      const ctx: ContexteRS7650 = {
        centre: { nom: f.centre.nom, adresse: f.centre.adresse, ville: f.centre.ville }, siret: f.centre.siret,
        gotrm: { telephone: f.centre.telephone, email: f.centre.email, nda: f.centre.nda, habilitation: f.habilitation, dateHabilitation: f.dateHabilitation },
        jury: f.jury, formateur: f.formateur, epreuve: { lieu: f.lieu, adresse: f.adresseEpreuve },
      };
      const dossier = `Examen_GOTRM_${f.dateFin}`;
      const fichiers = await genererSessionGotrm(dossier, { cle: dossier, codeCertif: "RNCP40990", dateExamen: f.dateFin, candidats }, ctx);
      const zip = new JSZip();
      fichiers.forEach((x) => zip.file(x.chemin, x.donnees));
      // Mails d'envoi des convocations, capturés dans Gmail (Ctrl+E appliqué par captureMail).
      const session = { cle: dossier, codeCertif: "RNCP40990", dateExamen: f.dateFin, candidats };
      const { captureMail } = await import("@/lib/mails/captureMail");
      const { nomFichierCapture } = await import("@/lib/mails/mailsAutomatiques");
      for (const { dossier: d, mail } of mailsConvocationsGotrm(planGotrm(session, ctx), ctx, candidats)) {
        try { zip.file(`${dossier}/MAILS/${d}/${nomFichierCapture(mail)}`, await captureMail(mail, "gmail")); }
        catch (e) { console.warn("[GOTRM] capture mail échouée", mail.titre, e); }
      }
      const blob = await zip.generateAsync({ type: "blob" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${dossier}.zip`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    } catch (e) { setErreur(e instanceof Error ? e.message : String(e)); } finally { setEnCours(false); }
  }

  const c = f.centre;
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-muted-foreground"><ArrowLeft className="w-5 h-5" /></Link>
          <h1 className="font-bold text-lg flex items-center gap-2"><Truck className="w-5 h-5 text-primary" /> Examen GOTRM</h1>
        </div>
        <p className="text-sm text-muted-foreground">Remplissez ce formulaire : les 6 modèles SPACE CONSEILS (convocations, planning, surveillants et émargement, sujets, rapport) sont remplis automatiquement, dates et horaires calculés. Les mails d'envoi des convocations (candidats, jurés, surveillant) sont ajoutés en captures Gmail dans le dossier MAILS du ZIP, pour chaque personne dont le courriel est saisi. Les données restent sur ce navigateur.</p>

        <section className="border rounded-lg p-4 space-y-3">
          <h2 className="font-semibold">Centre d'examen</h2>
          <div className="grid md:grid-cols-3 gap-3">
            {champ("Nom du centre", c.nom, (v) => maj({ ...f, centre: { ...c, nom: v } }))}
            {champ("Adresse", c.adresse, (v) => maj({ ...f, centre: { ...c, adresse: v } }))}
            {champ("Ville", c.ville, (v) => maj({ ...f, centre: { ...c, ville: v } }))}
            {champ("SIRET", c.siret, (v) => maj({ ...f, centre: { ...c, siret: v } }))}
            {champ("Téléphone", c.telephone, (v) => maj({ ...f, centre: { ...c, telephone: v } }))}
            {champ("Courriel", c.email, (v) => maj({ ...f, centre: { ...c, email: v } }))}
            {champ("N° de déclaration d'activité", c.nda, (v) => maj({ ...f, centre: { ...c, nda: v } }))}
            {champ("N° d'habilitation du jury", f.habilitation, (v) => maj({ ...f, habilitation: v }))}
            {champ("Habilitation délivrée le", f.dateHabilitation, (v) => maj({ ...f, dateHabilitation: v }), "date")}
          </div>
        </section>

        <section className="border rounded-lg p-4 space-y-3">
          <h2 className="font-semibold">Session</h2>
          <div className="grid md:grid-cols-3 gap-3">
            {champ("Début de formation", f.dateDebut, (v) => maj({ ...f, dateDebut: v }), "date")}
            {champ("Dernier jour de formation (dernier jour d'examen)", f.dateFin, (v) => maj({ ...f, dateFin: v }), "date")}
            {champ("Formateur", f.formateur, (v) => maj({ ...f, formateur: v }))}
            {champ("Salle / lieu de l'épreuve", f.lieu, (v) => maj({ ...f, lieu: v }))}
            {champ("Adresse de l'épreuve (si différente du centre)", f.adresseEpreuve, (v) => maj({ ...f, adresseEpreuve: v }))}
          </div>
        </section>

        <section className="border rounded-lg p-4 space-y-3">
          <h2 className="font-semibold">Jury et surveillant</h2>
          {f.jury.map((j, i) => {
            const mj = (v: Partial<Jure>) => maj({ ...f, jury: f.jury.map((x, k) => (k === i ? { ...x, ...v } : x)) });
            return (
              <div key={i} className="grid md:grid-cols-4 gap-3">
                {champ(i < 2 ? `Juré ${i + 1} — civilité` : "Surveillant — civilité", j.civilite, (v) => mj({ civilite: v }))}
                {champ("Nom", j.nom, (v) => mj({ nom: v }))}
                {champ("Qualité", j.qualite, (v) => mj({ qualite: v }))}
                {champ("Courriel", j.email || "", (v) => mj({ email: v }))}
              </div>
            );
          })}
        </section>

        <section className="border rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Candidats ({f.candidats.length})</h2>
            <Button size="sm" variant="outline" onClick={() => maj({ ...f, candidats: [...f.candidats, candVide()] })}><Plus className="w-4 h-4 mr-1" /> Ajouter un candidat</Button>
          </div>
          {f.candidats.map((cd, i) => {
            const mc = (v: Partial<Cand>) => maj({ ...f, candidats: f.candidats.map((x, k) => (k === i ? { ...x, ...v } : x)) });
            return (
              <div key={i} className="border-t pt-3 grid md:grid-cols-5 gap-3 items-end">
                <div className="space-y-1"><Label>Civilité</Label>
                  <select className="h-10 w-full rounded-md border bg-background px-2 text-sm" value={cd.civilite} onChange={(e) => mc({ civilite: e.target.value as Cand["civilite"] })}>
                    <option value="">—</option><option value="Mme">Mme</option><option value="M.">M.</option>
                  </select></div>
                {champ("Prénom", cd.prenom, (v) => mc({ prenom: v }))}
                {champ("Nom", cd.nom, (v) => mc({ nom: v }))}
                {champ("Date de naissance", cd.dateNaissance, (v) => mc({ dateNaissance: v }), "date")}
                {champ("N° de dossier", cd.numeroDossier, (v) => mc({ numeroDossier: v }))}
                {champ("Adresse", cd.adresse, (v) => mc({ adresse: v }))}
                {champ("Code postal", cd.codePostal, (v) => mc({ codePostal: v }))}
                {champ("Ville", cd.ville, (v) => mc({ ville: v }))}
                {champ("Courriel", cd.email, (v) => mc({ email: v }))}
                <Button variant="ghost" className="text-destructive" onClick={() => maj({ ...f, candidats: f.candidats.filter((_, k) => k !== i) })}><Trash2 className="w-4 h-4 mr-1" /> Retirer</Button>
              </div>
            );
          })}
        </section>

        {manque.length > 0 && <p className="text-sm text-muted-foreground">À compléter : {manque.join(", ")}.</p>}
        {erreur && <p className="text-sm text-destructive">{erreur}</p>}
        <Button disabled={manque.length > 0 || enCours} onClick={generer}><Download className="w-4 h-4 mr-2" />{enCours ? "Génération…" : "Générer les fichiers (ZIP)"}</Button>
      </div>
    </div>
  );
}
