import { describe, expect, it } from "vitest";
import { examplePortfolio } from "@/content/fixtures/example";
import { fitRequestSchema, scoreFit, validateFitDescription } from "@/lib/fit";

describe("job fit", () => {
  it("matches TypeScript and PostgreSQL and ranks Civic Ledger", () => {
    const description = "We need a TypeScript engineer who has shipped PostgreSQL-backed web applications.";
    const result = scoreFit(description, examplePortfolio);
    expect(result.matches[0].title).toBe("Civic Ledger");
    expect(result.matches[0].score).toBeGreaterThanOrEqual(1);
    expect(result.matches[0].score).toBeLessThanOrEqual(100);
  });

  it("returns honest Kubernetes gap wording", () => {
    const description = "We need TypeScript, PostgreSQL, and Kubernetes experience for this engineering role.";
    const result = scoreFit(description, examplePortfolio);
    expect(result.gaps).toContain("Kubernetes is not evidenced in this portfolio.");
  });

  it("keeps talking points sourced from evidence", () => {
    const result = scoreFit("We need TypeScript and PostgreSQL engineering experience.", examplePortfolio);
    const evidence = [...examplePortfolio.projects.flatMap((project) => [...project.outcomes, ...project.implementation.split(". ")])]
      .concat(examplePortfolio.experience.flatMap((role) => role.highlights));
    result.talkingPoints.forEach((point) => expect(evidence.some((item) => item.includes(point) || point.includes(item))).toBe(true));
  });

  it("validates minimum description length", () => {
    expect(validateFitDescription("x".repeat(39))).toBe(false);
    expect(validateFitDescription("x".repeat(40))).toBe(true);
    expect(fitRequestSchema.safeParse({ jobDescription: "x".repeat(39) }).success).toBe(false);
  });
});
