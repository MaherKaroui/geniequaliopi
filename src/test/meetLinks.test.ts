import { describe, expect, it } from "vitest";
import { LIENS_MEET_FOURNIS, lienMeetMail } from "@/lib/mails/meetLinks";
import { SAMPLE_ORGANISME as o, SAMPLE_FORMATIONS, SAMPLE_STAGIAIRES } from "@/lib/sampleData";
import { mailsStagiaire } from "@/lib/mails/mailsAutomatiques";
import { mailsModeles } from "@/lib/izilearn/mails";

const f = { ...SAMPLE_FORMATIONS[0], modalites: "distanciel", lienVisio: "", lieu: "", dateDebut: "2026-11-02", dateFin: "2026-11-06" };
const s = { ...SAMPLE_STAGIAIRES[0], dateDebutFormation: "", dateFinFormation: "" };

describe("Liens Meet fournis", () => {
  it("utilise exclusivement les six URL demandées et les répartit entre dossiers", () => {
    expect([...LIENS_MEET_FOURNIS]).toEqual(["https://meet.google.com/qfv-gjxn-qke", "https://meet.google.com/dyu-dxfg-xsk", "https://meet.google.com/cki-pyxa-sks", "https://meet.google.com/rmp-eqjn-bej", "https://meet.google.com/aia-tmsv-urn", "https://meet.google.com/dbz-yxuq-ksu"]);
    const selected = Array.from({ length: 100 }, (_, i) => lienMeetMail(o, f, { ...s, email: `personne${i}@exemple.fr` }));
    expect(new Set(selected)).toEqual(new Set(LIENS_MEET_FOURNIS));
  });
  it("préserve le lien de session explicite", () => {
    expect(lienMeetMail(o, { ...f, lienVisio: "https://meet.google.com/abc-defg-hij" }, s)).toBe("https://meet.google.com/abc-defg-hij");
  });
  it("accepte le sixième lien fourni sans préfixe https", () => {
    expect(lienMeetMail(o, { ...f, lienVisio: "meet.google.com/dbz-yxuq-ksu" }, s)).toBe("https://meet.google.com/dbz-yxuq-ksu");
  });
  it("conserve le même lien dans Génie et IZILearn lors des régénérations", () => {
    const expected = lienMeetMail(o, f, s);
    const mail = mailsStagiaire(o, f, s, "actions-formation", new Date(2100, 0, 1)).find(m => m.key === "af_connexion");
    expect(mail?.messages[0].body).toContain(expected);
    expect(mailsModeles(o, f, s).find(m => m.key === "af_connexion")?.corpsHtml).toContain(expected);
    expect(lienMeetMail(o, { ...f }, { ...s })).toBe(expected);
  });
});