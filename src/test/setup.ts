import "@testing-library/jest-dom";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// Écritures manuscrites des documents EDOF : polices lues sur disque (pas de serveur sous Vitest).
import { readFileSync } from "fs";
import { join } from "path";
import { definirChargeurPolices } from "@/lib/edofAuto/manuscrit";
definirChargeurPolices(async (f) => new Uint8Array(readFileSync(join(__dirname, "../../public/edof-auto/polices", f))));
