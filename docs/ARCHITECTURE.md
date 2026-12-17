# Architecture

## Overview

The site is one Next.js App Router application. Content is compiled into the server. Pages read a portfolio object. Ask and Fit rank passages in process and optionally ask a model to phrase an answer from those passages only.

```mermaid
flowchart LR
  contentFiles[content records]
  corpus[passage index]
  pages[App Router pages]
  askApi["POST /api/ask"]
  fitApi["POST /api/fit"]
  rank[retrieval ranker]
  compose[deterministic composer]
  llm[lib/llm.ts]
  contentFiles --> corpus
  corpus --> pages
  askApi --> rank
  fitApi --> rank
  rank --> compose
  rank --> llm
  compose --> askApi
  compose --> fitApi
  llm --> askApi
  llm --> fitApi
```

## Components

| Module | Responsibility |
| --- | --- |
| `content/schema.ts` | Zod schemas for profile, experience, projects, writing, portfolio |
| `content/profile.ts`, `experience.ts`, `projects.ts`, `writing.ts` | Real record. Empty until the candidate fills it in |
| `content/fixtures/example.ts` | Fictional record for layout and tests |
| `lib/content.ts` | Selects the active portfolio, builds passages, suggested questions |
| `lib/retrieval.ts` | Tokenizes and ranks passages |
| `lib/fit.ts` | Scores projects and roles against a job description and lists gaps |
| `lib/compose.ts` | Deterministic Ask answer and Fit summary |
| `lib/llm.ts` | Server-only model client. Imported only by route handlers |
| `lib/rate-limit.ts` | In-memory per-IP window |
| `lib/resume-pdf.ts` | PDF bytes from the portfolio |
| `app/api/ask/route.ts`, `app/api/fit/route.ts` | Validate, limit, rank, compose, optional rewrite |
| `components/` | Header, mobile menu, home sections, case study, Ask, Fit, command menu |

Client components are limited to interaction: menu, theme, command menu, Ask form, Fit form. They call same-origin `fetch` and never import `lib/llm.ts`.

## Data model

```ts
type Portfolio = {
  fixture: boolean;
  profile: {
    status: "awaiting-content" | "ready";
    name: string;
    role: string;
    location: string;
    email: string;
    summary: string;
    availability: string;
    focus: string[];
    targetRoles: string[];
    links: { label: string; href: string }[];
    resumePdf: string | null;
    skills: { group: string; items: string[] }[];
  };
  experience: {
    id: string;
    company: string;
    title: string;
    start: string;
    end: string | null;
    location: string;
    summary: string;
    highlights: string[];
    skills: string[];
    projectSlugs: string[];
  }[];
  projects: {
    slug: string;
    title: string;
    year: string;
    summary: string;
    featured: boolean;
    role: string;
    problem: string;
    architecture: string;
    technologies: string[];
    implementation: string;
    challenges: string[];
    outcomes: string[];
    screenshots: { src: string; alt: string }[];
    github: string | null;
    demo: string | null;
    decisions: { title: string; detail: string }[];
  }[];
  writing: {
    slug: string;
    title: string;
    date: string;
    summary: string;
    body: string;
  }[];
};
```

Passages are derived, not stored:

```ts
type Passage = {
  id: string;
  kind: "profile" | "skill" | "experience" | "project" | "decision" | "writing";
  title: string;
  href: string;
  text: string;
  terms: string[];
};
```

`terms` includes skills and technologies attached to that passage so a skill mention outranks a casual body match.

## Request flow

1. The route parses JSON with Zod. Invalid input returns 400. Oversized bodies are rejected by the schema's max length.
2. The route applies the IP limit. Excess returns 429.
3. `rankPassages` returns the top passages with a positive score, at most five.
4. `composeAsk` or `scoreFit` plus `composeFit` builds the deterministic payload.
5. If the model is configured, `lib/llm.ts` may replace the prose fields. Scores, gaps, and citation identity stay with the deterministic result.
6. The handler returns JSON and does not log the question or job description.

## Resume flow

The HTML resume and `buildResumePdf` both read `getPortfolio()`. The PDF route returns 404 when status is not `ready`. A non-null `resumePdf` short-circuits the buttons to that static URL. The generator is still available at `/resume/file` for the same record.

## Security

- `import "server-only"` in `lib/llm.ts` fails the build if a client component imports it.
- The key is `process.env.AI_API_KEY` with no `NEXT_PUBLIC_` prefix.
- Headers from `next.config.ts`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy` denying camera, microphone, and geolocation.
- Rate limit: 20 requests per IP per 60 seconds, tracked in a process-local `Map`. This slows accidental loops on one instance. It is not a global firewall.
- External links use `rel="noopener noreferrer"`.
- Screenshot `src` values are local paths under `public/` or absolute URLs the candidate placed in content. They are rendered as images, not HTML.

## Deployment shape

One Node server (or a host that runs Next.js route handlers). No separate database, queue, or worker. See [DEPLOYMENT.md](DEPLOYMENT.md).

## Decisions that would require a doc update

Changing the JSON fields, the passage cap, the rate limit, the resume URL, or moving the model call into the browser requires an update to this file, [API.md](API.md), and [SRS.md](SRS.md) in the same change.
