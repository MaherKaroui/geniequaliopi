import { describe, expect, it, vi } from "vitest";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { ecrireManuscrit, type Ecriture } from "@/lib/edofAuto/manuscrit";

describe("présentation manuscrite des grilles", () => {
  it("conserve le texte et le même tracé indépendamment des autres lignes", async () => {
    const pdf = await PDFDocument.create();
    const police = await pdf.embedFont(StandardFonts.Helvetica);
    const page = pdf.addPage();
    const dessin = vi.spyOn(page, "drawText");
    const e: Ecriture = { police, echelle: 1, encre: rgb(0.07, 0.2, 0.68), graine: 42,
      jeu: new Set(police.getCharacterSet()), ratures: false, naturel: true, echelleStylo: 1 };
    ecrireManuscrit(page, e, "Une ligne lisible au stylo", 40, 300, 10);
    const premier = dessin.mock.calls.map(([texte, options]) => ({ texte, ...options }));
    dessin.mockClear();
    ecrireManuscrit(page, { ...e, naturel: false }, "Autre document", 40, 200, 10);
    dessin.mockClear();
    ecrireManuscrit(page, e, "Une ligne lisible au stylo", 40, 300, 10);
    expect(dessin.mock.calls.map(([texte, options]) => ({ texte, ...options }))).toEqual(premier);
    expect(premier.map(m => m.texte).join(" ")).toBe("Une ligne lisible au stylo");
    expect(new Set(premier.map(m => m.opacity)).size).toBeGreaterThan(1);
  });
});