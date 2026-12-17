import { z } from "zod";
import type { Portfolio } from "@/content/schema";

export const fitRequestSchema = z.object({
  jobDescription: z.string().trim().min(40).max(8000),
});

export type FitMatch = {
  id: string;
  title: string;
  href: string;
  score: number;
  evidence: string;
};

export type FitResult = {
  mode: "retrieval";
  summary: string;
  matches: FitMatch[];
  gaps: string[];
  talkingPoints: string[];
};

const recognizable = [
  "TypeScript","JavaScript","Python","Java","C++","C","SQL","PostgreSQL","MySQL",
  "React","Next.js","Flask","Tailwind","Docker","Kubernetes","AWS","Azure","Git",
  "Data Structures","Algorithms","HTML","CSS","Node.js","MongoDB","Redis",
];

export function validateFitDescription(description: string): boolean {
  return description.trim().length >= 40 && description.trim().length <= 8000;
}

export function scoreFit(description: string, portfolio: Portfolio): FitResult {
  const lower = description.toLowerCase();
  const matches: FitMatch[] = [];

  portfolio.projects.forEach((project) => {
    const evidenceTerms = [...project.technologies, project.summary, project.implementation, ...project.outcomes];
    const overlap = evidenceTerms.filter((term) =>
      lower.includes(term.toLowerCase())
    ).length;
    if (overlap > 0) {
      const score = Math.min(100, 35 + overlap * 16);
      matches.push({
        id: `project:${project.slug}`,
        title: project.title,
        href: `/work/${project.slug}`,
        score,
        evidence: project.outcomes[0] || project.summary,
      });
    }
  });

  portfolio.experience.forEach((role) => {
    const evidenceTerms = [...role.skills, role.summary, ...role.highlights];
    const overlap = evidenceTerms.filter((term) => lower.includes(term.toLowerCase())).length;
    if (overlap > 0) {
      const score = Math.min(100, 30 + overlap * 14);
      matches.push({
        id: `experience:${role.id}`,
        title: `${role.company} — ${role.title}`,
        href: "/experience",
        score,
        evidence: role.highlights[0] || role.summary,
      });
    }
  });

  matches.sort((a, b) => b.score - a.score);
  const top = matches.slice(0, 5);

  const recordTerms = new Set([
    ...portfolio.profile.skills.flatMap((group) => group.items),
    ...portfolio.projects.flatMap((project) => project.technologies),
  ].map((term) => term.toLowerCase()));

  const gaps = recognizable
    .filter((term) => {
      const normalized = term.toLowerCase();
      const mentioned = normalized === "c"
        ? new RegExp("\\bc\\b", "i").test(description)
        : normalized === "c++"
          ? description.toLowerCase().includes("c++")
          : lower.includes(normalized);
      return mentioned && !recordTerms.has(normalized);
    })
    .map((term) => `${term} is not evidenced in this portfolio.`);

  const talkingPoints = top.flatMap((match) => {
    const project = portfolio.projects.find((item) => `project:${item.slug}` === match.id);
    if (project) return [...project.outcomes, ...project.implementation.split(". ").slice(0, 1)]
      .filter((point) => point.length > 0)
      .slice(0, 1);
    const role = portfolio.experience.find((item) => `experience:${item.id}` === match.id);
    return role?.highlights.slice(0, 1) ?? [];
  }).filter((point, index, all) => all.indexOf(point) === index).slice(0, 5);

  const summary = top.length
    ? `The closest evidence is ${top.map((match) => match.title).join(", ")}.`
    : "The portfolio record does not show relevant evidence for this description.";

  return { mode: "retrieval", summary, matches: top, gaps, talkingPoints };
}
