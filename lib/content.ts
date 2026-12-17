import { realProfile } from "@/content/profile";
import { realExperience } from "@/content/experience";
import { realProjects } from "@/content/projects";
import { realWriting } from "@/content/writing";
import { examplePortfolio } from "@/content/fixtures/example";
import { portfolioSchema, type Portfolio, type Project } from "@/content/schema";

export function getPortfolio(): Portfolio {
  if (process.env.USE_CONTENT_FIXTURE === "true") return examplePortfolio;
  return portfolioSchema.parse({
    fixture: false,
    profile: realProfile,
    experience: realExperience,
    projects: realProjects,
    writing: realWriting,
  });
}

export type Passage = {
  id: string;
  kind: "profile" | "skill" | "experience" | "project" | "decision" | "writing";
  title: string;
  href: string;
  text: string;
  terms: string[];
};

export function buildPassages(portfolio: Portfolio): Passage[] {
  const passages: Passage[] = [];
  const p = portfolio.profile;
  if (p.status === "ready") {
    passages.push({
      id: "profile:summary",
      kind: "profile",
      title: p.name,
      href: "/about",
      text: `${p.name}, ${p.role}. ${p.summary} Location: ${p.location}.`,
      terms: [...p.focus, ...p.targetRoles, p.location],
    });
    p.skills.forEach((group, index) => {
      passages.push({
        id: `skill:${index}:${group.group}`,
        kind: "skill",
        title: `${group.group} skills`,
        href: "/",
        text: `${group.group}: ${group.items.join(", ")}.`,
        terms: group.items,
      });
    });
  }
  portfolio.experience.forEach((role) => {
    passages.push({
      id: `experience:${role.id}`,
      kind: "experience",
      title: `${role.company} — ${role.title}`,
      href: "/experience",
      text: `${role.title} at ${role.company}, ${role.start}${role.end ? ` to ${role.end}` : " to present"}, ${role.location}. ${role.summary} ${role.highlights.join(" ")}`,
      terms: [...role.skills, role.company, role.title],
    });
  });
  portfolio.projects.forEach((project) => {
    passages.push({
      id: `project:${project.slug}:role`,
      kind: "project",
      title: `${project.title} — role`,
      href: `/work/${project.slug}`,
      text: `${project.title}: ${project.role}. ${project.summary} ${project.problem}`,
      terms: [project.title, ...project.technologies],
    });
    passages.push({
      id: `project:${project.slug}:implementation`,
      kind: "project",
      title: `${project.title} — implementation`,
      href: `/work/${project.slug}`,
      text: `${project.architecture} ${project.implementation} Technologies: ${project.technologies.join(", ")}. ${project.outcomes.join(" ")}`,
      terms: [project.title, ...project.technologies],
    });
  });
  portfolio.writing.forEach((note) => {
    passages.push({
      id: `writing:${note.slug}`,
      kind: "writing",
      title: note.title,
      href: `/writing/${note.slug}`,
      text: `${note.summary} ${note.body}`,
      terms: [],
    });
  });
  return passages;
}

export function getSuggestedQuestions(portfolio: Portfolio): string[] {
  const questions: string[] = [];
  portfolio.projects.slice(0, 2).forEach((project) => {
    questions.push(`What was your role on ${project.title}?`);
  });
  portfolio.experience.slice(0, 2).forEach((role) => {
    questions.push(`What did you do at ${role.company}?`);
  });
  return questions;
}

export function getProjectExternalLinks(project: Project) {
  return [
    project.github ? { label: "GitHub", href: project.github } : null,
    project.demo ? { label: "Live demo", href: project.demo } : null,
  ].filter((link): link is { label: string; href: string } => Boolean(link));
}
