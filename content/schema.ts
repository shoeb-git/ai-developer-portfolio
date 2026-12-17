import { z } from "zod";

export const linkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const educationSchema = z.object({
  degree: z.string(),
  institution: z.string(),
  graduation: z.string(),
  detail: z.string(),
});

export const profileSchema = z.object({
  status: z.enum(["awaiting-content", "ready"]),
  name: z.string(),
  role: z.string(),
  location: z.string(),
  email: z.string(),
  summary: z.string(),
  availability: z.string(),
  focus: z.array(z.string()),
  targetRoles: z.array(z.string()),
  links: z.array(linkSchema),
  resumePdf: z.string().nullable(),
  skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })),
  education: z.array(educationSchema).optional().default([]),
  certification: z.array(z.object({ name: z.string(), detail: z.string() })).optional().default([]),
});

export const experienceSchema = z.object({
  id: z.string(),
  company: z.string(),
  title: z.string(),
  start: z.string(),
  end: z.string().nullable(),
  location: z.string(),
  summary: z.string(),
  highlights: z.array(z.string()),
  skills: z.array(z.string()),
  projectSlugs: z.array(z.string()),
});

export const projectSchema = z.object({
  slug: z.string(),
  title: z.string(),
  year: z.string(),
  summary: z.string(),
  featured: z.boolean(),
  role: z.string(),
  problem: z.string(),
  architecture: z.string(),
  technologies: z.array(z.string()),
  implementation: z.string(),
  challenges: z.array(z.string()),
  outcomes: z.array(z.string()),
  screenshots: z.array(z.object({ src: z.string(), alt: z.string() })),
  github: z.string().url().nullable(),
  demo: z.string().url().nullable(),
  decisions: z.array(z.object({ title: z.string(), detail: z.string() })),
});

export const writingSchema = z.object({
  slug: z.string(),
  title: z.string(),
  date: z.string(),
  summary: z.string(),
  body: z.string(),
});

export const portfolioSchema = z.object({
  fixture: z.boolean(),
  profile: profileSchema,
  experience: z.array(experienceSchema),
  projects: z.array(projectSchema),
  writing: z.array(writingSchema),
});

export type Portfolio = z.infer<typeof portfolioSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Project = z.infer<typeof projectSchema>;
