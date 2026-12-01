import { it, expect } from "vitest";
import { extraireIps } from "@/lib/izilearn/trames";
it("ip", () => { expect(extraireIps({ meta: { lastIp: "82.64.1.2" }, description: "x 1.2.3.4" })).toEqual(["82.64.1.2"]); });
