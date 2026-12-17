# Product Requirements Document

## Purpose

This portfolio is a professional software-engineering application site. A recruiter or hiring manager should be able to understand the candidate's focus, skills, selected work, and how that record maps to a role. Two on-site tools, recruiter Q&A and job-description fit, answer only from that record.

The site is a product the candidate owns. It is not a generic theme and it does not invent employment history, achievements, project outcomes, or technical expertise.

## Users

- **Recruiter or hiring manager.** Scans the homepage, opens one or two case studies, downloads a resume, and may ask a question or paste a role description.
- **Candidate.** Maintains a typed content record and uses Fit to prepare talking points for a specific role.

## Goals

- Present a strong introduction, technical skills, featured projects, and contact links on the first screen sequence.
- Give every real project a case study: problem, architecture, technologies, implementation, screenshots, challenges, and outcomes.
- Offer a clearly visible resume download produced from the same record as the site.
- Answer recruiter questions and score a job description with deterministic retrieval, with no model API key required.
- Stay honest when the record does not contain an answer.

## Non-goals

- Accounts, authentication, a CMS, a database, analytics, or a contact form that pretends to send mail.
- A vector database or embeddings.
- Publishing fixture content as a real candidate.
- Automatic claims about employers, dates, metrics, or skills that are not in the content record.

## Scope

| In this version | Later, only with real source material |
| --- | --- |
| Home, work, case studies, experience, about, resume, ask, fit | Writing notes, once at least one real note exists |
| Typed content in the repository | Replacing the holding state with the candidate's resume |
| Optional OpenAI-compatible model on the server | — |

## Success criteria

- A recruiter can reach work, experience, contact, and the resume from the homepage without hunting.
- GitHub, live demo, and screenshot links appear only when the content record includes them.
- Ask and Fit return a useful, cited result when `AI_API_KEY` is unset.
- The client bundle does not contain the model API key.
- Phone, tablet, and desktop layouts are intentionally designed.
- `npm test` and `npm run build` succeed.

## Constraints

- Real profile data ships as `status: "awaiting-content"` until the candidate supplies it.
- `USE_CONTENT_FIXTURE=true` loads an obviously fictional record for local layout checks and shows a persistent fixture banner.
- Model calls are isolated in server code. The key is never named `NEXT_PUBLIC_AI_API_KEY`.
