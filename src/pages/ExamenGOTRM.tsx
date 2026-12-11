/** Espace Examen GOTRM : formulaire de saisie (sans export EDOF) qui remplit les 6 modèles SPACE CONSEILS. */
import { useState } from "react";
import JSZip from "jszip";
import { Link } from "react-router-dom";
import { ArrowLeft, Download, Plus, Save, Trash2, Truck } from "lucide-react";
import SignatureChamp from "@/components/SignatureChamp";
import { cleCandidat, dataUrlEnOctets, encreBleue } from "@/lib/edofAuto/signatures";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { EdofCandidat } from "@/lib/edofAuto/candidats";
import { genererSessionGotrm, planGotrm } from "@/lib/edofAuto/gotrm";
import { mailsConvocationsGotrm } from "@/lib/edofAuto/gotrmMails";
import { CRITERES_GRILLE_GOTRM, type ReponsesGrille } from "@/lib/edofAuto/gotrmGrille";
import type { ContexteRS7650, Jure } from "@/lib/edofAuto/rs7650Pdf";
/** Les épreuves GOTRM se tiennent toujours à Nanterre (demande du 10/12/2026). */
const ADRESSE_NANTERRE = "183 avenue Georges Clemenceau, 92000 Nanterre";

type Cand = Pick<EdofCandidat, "civilite" | "prenom" | "nom" | "dateNaissance" | "adresse" | "codePostal" | "ville" | "email" | "telephone" | "numeroDossier"> & { signature?: string; grille?: ReponsesGrille };
interface Form {
  centre: { nom: string; adresse: string; ville: string; siret: string; telephone: string; email: string; nda: string; responsable?: string };
  habilitation: string; dateHabilitation: string;
  dateDebut: string; dateFin: string; lieu: string; numeroSession?: string; adresseEpreuve: string; formateur: string;
  /** 1er jour des oraux (entretiens) : quand il est saisi, la fenêtre des oraux ne bouge plus */
  dateOraux?: string;
  totalCandidats?: string;
  dateEcrits?: string;
  jury: Jure[]; candidats: Cand[];
  tampon?: string; signatureResponsable?: string; signaturesJury?: (string | undefined)[];
}
/** Un candidat compte dès qu'un nom ou un prénom est saisi (sinon une ligne ajoutée disparaissait du ZIP). */
const aNom = (c: Cand) => !!(c.nom.trim() || c.prenom.trim());
const candVide = (): Cand => ({ civilite: "", prenom: "", nom: "", dateNaissance: "", adresse: "", codePostal: "", ville: "", email: "", telephone: "", numeroDossier: "" });
const vide: Form = {
  centre: { nom: "", adresse: "", ville: "", siret: "", telephone: "", email: "", nda: "" }, habilitation: "", dateHabilitation: "",
  dateDebut: "", dateFin: "", lieu: "", numeroSession: "", adresseEpreuve: ADRESSE_NANTERRE, formateur: "", dateOraux: "", dateEcrits: "", totalCandidats: "12",
  jury: [0, 1, 2].map((i) => ({ civilite: "", nom: "", statut: "", qualite: i < 2 ? "Membre du jury" : "Surveillant", email: "" })),
  candidats: [candVide()],
};
const CLE = "examen-gotrm-formulaire";
const CLE_SESSIONS = "examen-gotrm-sessions";
type Enreg = { nom: string; date: string; form: Form };
const lireSessions = (): Enreg[] => { try { return JSON.parse(localStorage.getItem(CLE_SESSIONS) || "[]"); } catch { return []; } };

export default function ExamenGOTRM() {
  const [f, setF] = useState<Form>(() => { try { return { ...vide, ...JSON.parse(localStorage.getItem(CLE) || "{}") }; } catch { return vide; } });
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState("");
  const [sessions, setSessions] = useState<Enreg[]>(lireSessions);
  const [info, setInfo] = useState("");
  const enregistrer = () => {
    const nom = `${f.centre.nom || "Session"} – ${f.dateFin || "sans date"}`;
    const liste = [{ nom, date: new Date().toISOString(), form: f }, ...sessions.filter((x) => x.nom !== nom)];
    try { localStorage.setItem(CLE_SESSIONS, JSON.stringify(liste)); setSessions(liste); setInfo(`Session « ${nom} » enregistrée.`); }
    catch { setInfo("Enregistrement impossible : images trop lourdes pour ce navigateur."); }
  };
  const maj = (n: Form) => { setF(n); try { localStorage.setItem(CLE, JSON.stringify(n)); } catch { /* quota */ } };
  const champ = (label: string, v: string, on: (x: string) => void, type = "text") => (
    <div className="space-y-1"><Label>{label}</Label><Input type={type} value={v} onChange={(e) => on(e.target.value)} /></div>
  );
  const manque = [
    !f.centre.nom && "le nom du centre", !f.dateFin && "le dernier jour de formation",
    !f.jury[0]?.nom && "le 1er juré", !f.candidats.some(aNom) && "au moins un candidat",
  ].filter(Boolean) as string[];

  async function generer() {
    setErreur(""); setEnCours(true);
    try {
      const saisis = f.candidats.filter(aNom);
      const candidats: EdofCandidat[] = saisis.map((c, k) => ({
        ...c, nom: c.nom.trim() || c.prenom.trim(), prenom: c.nom.trim() ? c.prenom.trim() : "", signature: undefined,
        // n° de dossier vide : identifiant propre au rang pour ne jamais confondre deux candidats
        numeroDossier: c.numeroDossier && saisis.filter((x) => x.numeroDossier === c.numeroDossier).length === 1 ? c.numeroDossier : `${c.numeroDossier || "GOTRM"}-${k + 1}`, codeCertif: "RNCP40990", intitule: "Gestionnaire des opérations de transport routier de marchandises",
        numeroSession: "", dateDebut: f.dateDebut, dateFin: f.dateFin, lieuVille: f.centre.ville, statut: "Terminé (saisie manuelle)", dateInscription: "",
      }));
      const ctx: ContexteRS7650 = {
        centre: { nom: f.centre.nom, adresse: f.centre.adresse, ville: f.centre.ville }, siret: f.centre.siret,
        gotrm: { responsable: f.centre.responsable, salle: f.lieu, telephone: f.centre.telephone, email: f.centre.email, nda: f.centre.nda, habilitation: f.habilitation, dateHabilitation: f.dateHabilitation, dateOraux: f.dateOraux, dateEcrits: f.dateEcrits, totalCandidats: Number(f.totalCandidats) || undefined,
          grilles: Object.fromEntries(candidats.flatMap((c, k) => (saisis[k]?.grille ? [[cleCandidat(c), saisis[k].grille!]] : []))) },
        signatures: {
          tamponCentre: f.tampon ? dataUrlEnOctets(f.tampon) : undefined,
          signatureCentre: f.signatureResponsable ? dataUrlEnOctets(await encreBleue(f.signatureResponsable)) : undefined,
          jurys: await Promise.all((f.signaturesJury || []).map(async (x) => (x ? dataUrlEnOctets(await encreBleue(x)) : undefined))),
          candidats: Object.fromEntries(await Promise.all(candidats.flatMap((c, k) => { const sg = saisis[k]?.signature; return sg ? [(async () => [cleCandidat(c), dataUrlEnOctets(await encreBleue(sg))] as const)()] : []; }))),
        },
        jury: f.jury, formateur: f.formateur, epreuve: { lieu: f.lieu, adresse: f.adresseEpreuve.trim() || ADRESSE_NANTERRE, reference: f.numeroSession },
      };
      const dossier = `Examen_GOTRM_${f.dateFin}`;
      const fichiers = await genererSessionGotrm(dossier, { cle: dossier, codeCertif: "RNCP40990", dateExamen: f.dateFin, candidats }, ctx, undefined, undefined, "docx");
      const zip = new JSZip();
      fichiers.forEach((x) => zip.file(x.chemin, x.donnees));
      // Mails d'envoi des convocations, capturés dans Gmail (Ctrl+E appliqué par captureMail).
      const session = { cle: dossier, codeCertif: "RNCP40990", dateExamen: f.dateFin, candidats };
      const { captureMail } = await import("@/lib/mails/captureMail");
      const { nomFichierCapture } = await import("@/lib/mails/mailsAutomatiques");
      const echecs: string[] = [];
      const listeMails = mailsConvocationsGotrm(planGotrm(session, ctx), ctx, candidats);
      // compteur Gmail différent pour chaque mail envoyé (le plus récent en tête)
      const totalEnvoyes = 212 + (dossier.length * 7) % 60;
      for (const [i, { dossier: d, mail }] of listeMails.entries()) {
        const pager = `${listeMails.length - i + 3 + (i * 5) % 7} sur ${totalEnvoyes}`;
        try { zip.file(`${dossier}/MAILS/${d}/${nomFichierCapture(mail)}`, await captureMail(mail, "gmail", [], 1.5, { envoyes: true, pager })); }
        catch (e) { console.warn("[GOTRM] capture mail échouée", mail.titre, e); echecs.push(mail.titre); }
      }
      if (echecs.length) setErreur(`Captures de mails non réalisées : ${echecs.join(", ")}.`);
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
        <p className="text-sm text-muted-foreground">Remplissez ce formulaire : les 6 modèles SPACE CONSEILS (convocations, planning, surveillants et émargement, sujets, rapport) sont remplis automatiquement, dates et horaires calculés, en Word (texte, cases cochées, signatures et tampon). La grille d'évaluation de l'entretien final de chaque candidat est ajoutée en PDF, écrite à la main par le jury. Les mails d'envoi des convocations (candidats, jurés, surveillant) sont ajoutés en captures Gmail dans le dossier MAILS du ZIP, pour chaque candidat, juré et surveillant saisi.</p>

        <section className="border rounded-lg p-4 space-y-3">
          <h2 className="font-semibold">Centre d'examen</h2>
          <div className="grid md:grid-cols-3 gap-3">
            {champ("Nom du centre", c.nom, (v) => maj({ ...f, centre: { ...c, nom: v } }))}
            {champ("Adresse", c.adresse, (v) => maj({ ...f, centre: { ...c, adresse: v } }))}
            {champ("Ville", c.ville, (v) => maj({ ...f, centre: { ...c, ville: v } }))}
            {champ("SIRET", c.siret, (v) => maj({ ...f, centre: { ...c, siret: v } }))}
            {champ("Téléphone", c.telephone, (v) => maj({ ...f, centre: { ...c, telephone: v } }))}
            {champ("Courriel", c.email, (v) => maj({ ...f, centre: { ...c, email: v } }))}
            {champ("Nom du responsable du centre", c.responsable || "", (v) => maj({ ...f, centre: { ...c, responsable: v } }))}
            {champ("N° de déclaration d'activité", c.nda, (v) => maj({ ...f, centre: { ...c, nda: v } }))}
            {champ("N° d'habilitation du jury", f.habilitation, (v) => maj({ ...f, habilitation: v }))}
            {champ("Habilitation délivrée le", f.dateHabilitation, (v) => maj({ ...f, dateHabilitation: v }), "date")}
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <SignatureChamp libelle="Tampon du centre" valeur={f.tampon} onChange={(v) => maj({ ...f, tampon: v })} />
            <SignatureChamp libelle="Signature du responsable du centre" valeur={f.signatureResponsable} onChange={(v) => maj({ ...f, signatureResponsable: v })} />
          </div>
        </section>

        <section className="border rounded-lg p-4 space-y-3">
          <h2 className="font-semibold">Session</h2>
          <div className="grid md:grid-cols-3 gap-3">
            {champ("Début de formation", f.dateDebut, (v) => maj({ ...f, dateDebut: v }), "date")}
            {champ("Dernier jour de formation (dernier jour d'examen)", f.dateFin, (v) => maj({ ...f, dateFin: v }), "date")}
            {champ("1er jour des écrits (partie 1)", f.dateEcrits || "", (v) => maj({ ...f, dateEcrits: v }), "date")}
            {f.dateEcrits && f.dateOraux && f.dateEcrits >= f.dateOraux && (
              <p className="text-sm text-destructive sm:col-span-2">Les écrits ({new Date(`${f.dateEcrits}T12:00:00`).toLocaleDateString("fr-FR")}) tombent après les oraux : vérifiez le mois. Cette date est ignorée, les écrits sont placés 3 jours ouvrés avant les oraux.</p>
            )}
            {champ("1er jour des oraux (entretiens)", f.dateOraux || "", (v) => maj({ ...f, dateOraux: v }), "date")}
            {champ("Nombre total de candidats de la session", f.totalCandidats || "", (v) => maj({ ...f, totalCandidats: v }))}
            {champ("Formateur", f.formateur, (v) => maj({ ...f, formateur: v }))}
            {champ("Salle / lieu de l'épreuve", f.lieu, (v) => maj({ ...f, lieu: v }))}
            {champ("N° de session", f.numeroSession || "", (v) => maj({ ...f, numeroSession: v }))}
            {champ("Adresse de l'épreuve (Nanterre par défaut)", f.adresseEpreuve, (v) => maj({ ...f, adresseEpreuve: v }))}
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
                <div className="md:col-span-4"><SignatureChamp compact libelle={i < 2 ? `Signature du juré ${i + 1}` : "Signature du surveillant"} valeur={(f.signaturesJury || [])[i]} onChange={(v) => { const t = [...(f.signaturesJury || [])]; t[i] = v; maj({ ...f, signaturesJury: t }); }} /></div>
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
                <SignatureChamp compact libelle="Signature du candidat" valeur={cd.signature} onChange={(v) => mc({ signature: v })} />
                <label className="md:col-span-5 flex items-center gap-2 text-sm font-medium">
                  <input type="checkbox" checked={cd.grille?.reussi !== false} onChange={(e) => mc({ grille: { ...cd.grille, reussi: e.target.checked, criteres: undefined, conclusion: undefined } })} />
                  Candidat reçu (décochez s'il n'a pas réussi : « non » partout dans les grilles du jury, observations négatives)
                </label>
                <details className="md:col-span-5 border rounded-md p-3">
                  <summary className="cursor-pointer text-sm font-medium">Grille d'entretien final (écrite à la main) — réponses du candidat</summary>
                  <p className="text-xs text-muted-foreground mt-2">Cochez « oui » si le critère est satisfaisant. Une observation laissée vide est rédigée automatiquement.</p>
                  <div className="mt-2 space-y-2">
                    {CRITERES_GRILLE_GOTRM.map((lib, n) => {
                      const g = cd.grille || {};
                      const set = (v: Partial<ReponsesGrille>) => mc({ grille: { ...g, ...v } });
                      return (
                        <div key={n} className="grid md:grid-cols-[1fr_auto_2fr] gap-2 items-center text-sm">
                          <span>{lib}</span>
                          <label className="flex items-center gap-1"><input type="checkbox" checked={g.criteres?.[n] ?? g.reussi !== false} onChange={(e) => { const t = [...(g.criteres || [])]; t[n] = e.target.checked; set({ criteres: t }); }} /> oui</label>
                          <Input placeholder="Observation (facultatif)" value={g.observations?.[n] || ""} onChange={(e) => { const t = [...(g.observations || [])]; t[n] = e.target.value; set({ observations: t }); }} />
                        </div>
                      );
                    })}
                    <div className="grid md:grid-cols-[1fr_auto_2fr] gap-2 items-center text-sm font-medium">
                      <span>Conclusion : maîtrise globale suffisante</span>
                      <label className="flex items-center gap-1"><input type="checkbox" checked={cd.grille?.conclusion ?? cd.grille?.reussi !== false} onChange={(e) => mc({ grille: { ...cd.grille, conclusion: e.target.checked } })} /> oui</label>
                      <Input placeholder="Observation (facultatif)" value={cd.grille?.observationConclusion || ""} onChange={(e) => mc({ grille: { ...cd.grille, observationConclusion: e.target.value } })} />
                    </div>
                  </div>
                </details>
                <Button variant="ghost" className="text-destructive" onClick={() => maj({ ...f, candidats: f.candidats.filter((_, k) => k !== i) })}><Trash2 className="w-4 h-4 mr-1" /> Retirer</Button>
              </div>
            );
          })}
        </section>

        {manque.length > 0 && <p className="text-sm text-muted-foreground">À compléter : {manque.join(", ")}.</p>}
        {!f.jury[2]?.nom && <p className="text-sm text-muted-foreground">Surveillant non saisi : la liste des surveillants et le rapport resteront sans nom de surveillant.</p>}
        {erreur && <p className="text-sm text-destructive">{erreur}</p>}
        {info && <p className="text-sm text-primary">{info}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" onClick={enregistrer}><Save className="w-4 h-4 mr-2" /> Enregistrer la session</Button>
          <Button disabled={manque.length > 0 || enCours} onClick={generer}><Download className="w-4 h-4 mr-2" />{enCours ? "Génération…" : `Générer les fichiers (ZIP) — ${f.candidats.filter(aNom).length} candidat${f.candidats.filter(aNom).length > 1 ? "s" : ""}`}</Button>
        </div>
        {sessions.length > 0 && (
          <section className="border rounded-lg p-4 space-y-2">
            <h2 className="font-semibold">Sessions enregistrées</h2>
            {sessions.map((x) => (
              <div key={x.nom} className="flex items-center justify-between gap-2 text-sm">
                <span>{x.nom}</span>
                <span className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => { maj({ ...vide, ...x.form }); setInfo(`Session « ${x.nom} » rouverte.`); }}>Ouvrir</Button>
                  <Button size="sm" variant="ghost" className="text-destructive" onClick={() => { const l = sessions.filter((y) => y.nom !== x.nom); localStorage.setItem(CLE_SESSIONS, JSON.stringify(l)); setSessions(l); }}><Trash2 className="w-4 h-4" /></Button>
                </span>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
