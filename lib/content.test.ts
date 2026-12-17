import { describe, expect, it } from "vitest";
import { examplePortfolio } from "@/content/fixtures/example";
import { getPortfolio, getSuggestedQuestions } from "@/lib/content";
import { buildResumePdf } from "@/lib/resume-pdf";
import { realProfile } from "@/content/profile";

describe("content record", () => {
  it("uses populated real profile content", () => {
    expect(realProfile.status).toBe("ready");
    expect(realProfile.name).toBe("Mohammad Shoeb Akthar");
  });

  it("fixture is explicitly labeled fictional", () => {
    expect(examplePortfolio.fixture).toBe(true);
    expect(examplePortfolio.profile.summary).toContain("fictional");
  });

  it("fixture suggestions come from fixture projects or roles", () => {
    const suggestions = getSuggestedQuestions(examplePortfolio);
    expect(suggestions.some((question) => question.includes("Civic Ledger"))).toBe(true);
  });

  it("real record does not expose DevTrack as verified", () => {
    const portfolio = getPortfolio();
    const devtrack = portfolio.projects.find((project) => project.slug === "devtrack");
    expect(devtrack?.outcomes[0]).toContain("no features");
  });

  it("builds a PDF with the fixture name", async () => {
    const bytes = await buildResumePdf(examplePortfolio);
    expect(bytes.length).toBeGreaterThan(100);
  });
});
