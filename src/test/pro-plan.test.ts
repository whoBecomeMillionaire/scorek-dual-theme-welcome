import { describe, expect, it } from "vitest";
import { PRO_PLAN } from "@/lib/pro-plan";

describe("Pro plan", () => {
  it("keeps the monthly price shown in the product design", () => {
    expect(PRO_PLAN).toMatchObject({ price: 37, currency: "SAR", interval: "month" });
  });
});
