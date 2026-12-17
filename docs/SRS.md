# Software Requirements Specification

## 1. Introduction

The system is a Next.js application. Content is validated TypeScript. Retrieval and fit scoring are pure functions. Optional language-model rewriting runs only on the server.

## 2. Functional requirements

### FR-1 Content record

The system stores profile, skills, experience, projects, and optional writing as Zod-validated modules under `content/`. The default profile status is `awaiting-content`. Fixture data loads only when `USE_CONTENT_FIXTURE=true`.

### FR-2 Homepage

The homepage shows an introduction, skill groups, featured projects, and contact links. While status is `awaiting-content`, those regions explain that the record has not been added. They do not display invented employers, projects, or skills.

### FR-3 Navigation

A compact navigation bar is available from tablet width up. A button opens a full menu on smaller screens. Destinations: Home, Work, Experience, About, Ask, Fit, and Resume when a resume can be produced.

### FR-4 Resume

`/resume` renders a print-ready resume from the typed record. `/resume/file` returns `application/pdf` generated from that same record. The header and homepage show a Download resume control when status is `ready`. If `profile.resumePdf` is set, the control downloads that static file instead of the generated PDF. No resume control appears while content is awaiting.

### FR-5 Work and case studies

`/work` lists projects. `/work/[slug]` renders problem, architecture, technologies, implementation, screenshots, challenges, and outcomes. Screenshots render only when the project has image entries. GitHub and live demo links render only when the URL is non-null. An unknown slug returns a not-found page.

### FR-6 Experience and about

`/experience` lists roles with scope, highlights, and links to related projects. `/about` states how the candidate works and which roles they are seeking, using only profile fields.

### FR-7 Recruiter Q&A

`/ask` accepts a question and `POST /api/ask` answers from retrieved passages. Each factual claim in the deterministic answer is tied to a citation with a link. If nothing relevant is retrieved, the answer says so and lists the question as unknown. Suggested questions are derived from real projects and roles only.

### FR-8 Job-description fit

`/fit` accepts a job description and `POST /api/fit` returns a summary, ranked evidence, gaps, and talking points. Gaps use the wording "not evidenced in this portfolio". Talking points are taken from matched highlights and outcomes, not from the job description's own claims.

### FR-9 Optional model

When `AI_API_KEY` and `AI_MODEL` are both set, the server may rewrite the Ask answer or Fit summary as JSON constrained to the retrieved passages. If the model call fails, the deterministic result is returned with `mode: "retrieval"`. The browser never receives the key.

### FR-10 Interface states

Ask and Fit implement idle, loading, success, and error states. Empty input is rejected before a request. Content pages implement a holding state and a project not-found state.

## 3. Non-functional requirements

### NFR-1 Honesty

The system must not fabricate employers, dates, metrics, skills, or outcomes that are absent from the active content record.

### NFR-2 Performance

Pages are server-rendered from in-memory content. Ask and Fit ranking runs in-process over a small corpus. No network call is required for a successful Ask or Fit response.

### NFR-3 Accessibility

Interactive controls are keyboard reachable, focus is visible, buttons have names, and motion is disabled under `prefers-reduced-motion`. Color contrast meets WCAG AA for body text in both themes.

### NFR-4 Responsive layout

Layouts are specified for phone (under 640px), tablet (640–1023px), and desktop (1024px and up). Case-study facts sit beside the narrative from tablet width up and stack above it on a phone.

### NFR-5 Security

Request bodies are size-capped and validated. Job-description text is not written to logs. An in-memory limit slows repeated calls from one IP. Security headers are set in `next.config.ts`. The model key is read only in server modules.

### NFR-6 Privacy

Ask and Fit do not persist questions or job descriptions.

### NFR-7 Maintainability

Retrieval, fit scoring, and deterministic composers are pure and covered by unit tests. Content changes are code changes.

## 4. Acceptance criteria

### Homepage

- Given awaiting content, the homepage shows no employer, project title, or skill that is not in the real record.
- Given ready content, the homepage shows the introduction, at least the skill section, featured projects marked `featured`, contact links, and a resume download.

### Case study

- Given a project with a null `github` and null `demo`, those links are absent.
- Given a project with screenshots, each image has alt text.
- Given an unknown slug, the response is HTTP 404.

### Resume

- Given ready content and no `resumePdf` override, Download resume fetches a PDF whose text includes the profile name and does not add employers beyond `experience`.
- Given awaiting content, the download control is absent.

### Ask

- Given a question that shares terms with one project and no API key, the response `mode` is `retrieval`, the answer cites that project, and the citation `href` points at the case study.
- Given a question that matches nothing, `citations` is empty and `unknowns` contains the question.
- Given an empty question, the API returns 400 and the page shows an error state.

### Fit

- Given a job description that names a technology present on a project, that project appears in `matches`.
- Given a recognizable technology in the description that is absent from the record, `gaps` includes it as not evidenced.
- Given no API key, `mode` is `retrieval`.
- Given a description shorter than 40 characters, the API returns 400.

### Security

- `AI_API_KEY` does not appear in the client JavaScript bundle after `next build`.
- A burst of requests from one IP beyond the limit returns 429.
