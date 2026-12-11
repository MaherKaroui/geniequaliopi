import { afterEach, describe, expect, it, vi } from "vitest";
import { captureMail } from "@/lib/mails/captureMail";
import type { MailAuto } from "@/lib/mails/mailsAutomatiques";

vi.mock("@/lib/arrierePlan", () => ({ pause: async () => {} }));
vi.mock("@/lib/mails/mailsAutomatiques", () => ({ payloadCapture: () => ({}) }));
vi.mock("modern-screenshot", () => ({ domToBlob: vi.fn(async () => new Blob(["png"])) }));

afterEach(() => vi.restoreAllMocks());

describe("Gmail Ctrl+E before shared captures", () => {
  it.each([false, true])("hides the toolbar without re-enabling it (already hidden: %s)", async (hidden) => {
    const append = document.body.appendChild.bind(document.body);
    let shortcuts = 0;
    let capturedDoc: Document | undefined;
    let toolbar: HTMLElement | null = null;
    vi.spyOn(document.body, "appendChild").mockImplementation((node) => {
      const result = append(node);
      if (node instanceof HTMLIFrameElement) {
        const doc = document.implementation.createHTMLDocument("Gmail");
        Object.defineProperty(node, "contentDocument", { value: doc });
        const win = node.contentWindow;
        if (!doc || !win) throw new Error("Missing iframe");
        capturedDoc = doc;
        doc.body.innerHTML = `<div id="bar" class="${hidden ? "hidden" : ""}"></div>`;
        toolbar = doc.getElementById("bar");
        Object.assign(win, { __prefill: () => {} });
        doc.addEventListener("keydown", (event) => {
          const key = event as KeyboardEvent;
          if (key.ctrlKey && key.key === "e") {
            shortcuts++;
            doc.getElementById("bar")?.classList.toggle("hidden");
          }
        });
        queueMicrotask(() => node.dispatchEvent(new Event("load")));
      }
      return result;
    });
    await captureMail({ key: "mail", titre: "Mail", subject: "Formation", date: new Date(), messages: [] } as MailAuto, "gmail");
    expect(shortcuts).toBe(hidden ? 0 : 1);
    expect((toolbar as HTMLElement | null)?.classList.contains("hidden")).toBe(true);
    expect(capturedDoc?.getElementById("bar")).toBeNull();
    expect(document.querySelector("iframe")).toBeNull();
  });
});
import { pagerMail } from "@/lib/mails/captureMail";
describe("compteur Gmail", () => {
  it("diffère d'un mail à l'autre et reste stable", () => {
    const a = { key: "a", subject: "Convocation", date: new Date(2026, 9, 1) } as any;
    const b = { key: "b", subject: "Évaluation des besoins", date: new Date(2026, 9, 1) } as any;
    expect(pagerMail(a)).not.toBe("6 sur 401");
    expect(pagerMail(a)).not.toBe(pagerMail(b));
    expect(pagerMail(a)).toBe(pagerMail(a));
  });
});
