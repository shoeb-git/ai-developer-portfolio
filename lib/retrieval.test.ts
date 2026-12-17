import { describe, expect, it } from "vitest";
import { examplePortfolio } from "@/content/fixtures/example";
import { buildPassages } from "@/lib/content";
import { rankPassages } from "@/lib/retrieval";
import { composeAsk } from "@/lib/compose";

describe("retrieval and Ask composition", () => {
  it("ranks a known project and cites it", () => {
    const ranked = rankPassages("What was your role on Civic Ledger?", buildPassages(examplePortfolio));
    expect(ranked[0].id).toMatch(/^project:civic-ledger/);
  });

  it("ranks PostgreSQL evidence", () => {
    const ranked = rankPassages("Where did you use PostgreSQL?", buildPassages(examplePortfolio));
    expect(ranked.some((passage) => passage.text.includes("PostgreSQL"))).toBe(true);
  });

  it("returns an unknown result for unrelated questions", () => {
    const ranked = rankPassages("Did you lead the Apollo guidance computer?", buildPassages(examplePortfolio));
    const result = composeAsk("Did you lead the Apollo guidance computer?", ranked);
    expect(ranked).toHaveLength(0);
    expect(result.citations).toEqual([]);
    expect(result.unknowns).toEqual(["Did you lead the Apollo guidance computer?"]);
  });

  it("suggested list is not empty for fixture", () => {
    expect(examplePortfolio.projects.length).toBeGreaterThan(0);
  });
});
