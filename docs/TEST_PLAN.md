# Test Plan

## Automated

`npm test` runs Vitest. Tests import the fixture portfolio and call pure functions. They do not start the server and they do not call a model.

| File | Covers |
| --- | --- |
| `lib/retrieval.test.ts` | Ranking, citation shape, no-match behavior, composer honesty |
| `lib/fit.test.ts` | Match ranking, gaps, talking points, short-input rejection helper |
| `lib/content.test.ts` | Default record is awaiting content; fixture is labeled fictional |

### Recruiter Q&A scenarios

1. **Known project.** Question: "What was your role on Civic Ledger?" The top citation id starts with `project:civic-ledger`. The composed answer includes "Civic Ledger" and does not name a fixture employer that is absent from the retrieved passages.
2. **Known skill.** Question: "Where did you use PostgreSQL?" At least one citation's text mentions PostgreSQL.
3. **Unknown topic.** Question: "Did you lead the Apollo guidance computer?" `rankPassages` returns no passage. `composeAsk` returns an empty citation list and puts the question in `unknowns`. The answer does not invent an employer.
4. **No key.** These tests construct no model client. `llmConfigured()` is false when `AI_API_KEY` is unset. The composer result's mode is `retrieval`.
5. **Suggested questions.** With the fixture, suggestions mention fixture projects or the fixture employer only. With the empty record, the suggestion list is empty.

### Job-description fit scenarios

1. **Strong overlap.** Description includes "TypeScript" and "PostgreSQL" and is at least 40 characters. Civic Ledger is the first match. Score is between 1 and 100.
2. **Gap.** The same description also includes "Kubernetes". Gaps include the sentence "Kubernetes is not evidenced in this portfolio."
3. **Talking points.** Each talking point is a substring of a matched highlight or outcome. A technology that appears only in the job description is not promoted into a talking point.
4. **No overlap.** A description about an unrelated field ("underwater basket weaving apprenticeship for ceramic divers", padded to 40 characters) yields no matches. Summary says the record does not show relevant evidence. Gaps may still list recognizable technologies if any were named.
5. **Validation.** The route schema rejects a description of 39 characters and a question of 1 character. Unit tests call the Zod schemas directly.
6. **No key.** Fit scoring does not read `AI_API_KEY`.

### Resume and links

- A project fixture with `github: null` and `demo: null` is the default for at least one fixture project, and the case-study render helper returns no external links for it.
- `buildResumePdf` on the fixture includes the fixture name and omits any company that is not in fixture experience.

## Manual and browser

Run the dev server with `USE_CONTENT_FIXTURE=true` for layout, then confirm the default record separately.

| Check | Fixture on | Fixture off |
| --- | --- | --- |
| Homepage introduction, skills, featured work, contact | Populated, banner visible | Holding copy, no fixture names |
| Download resume | PDF downloads and contains Example Engineer | Control absent, `/resume/file` is 404 |
| Case study sections | All seven present | Work index empty state |
| GitHub and demo | Visible only on the project that has URLs | — |
| Ask success | Question about Civic Ledger shows a citation | Suggestion list empty |
| Ask unknown | Unrelated question shows the unknown state | Same |
| Fit success | TypeScript and PostgreSQL description shows a match and a Kubernetes gap | API still 200 with empty matches |
| Ask and Fit error | Stop the server or block the request; Retry remains | Same |
| Navigation | 390, 768, and 1280 widths | Menu usable at 390 |
| Keyboard | Tab to menu, Ask, and Fit; Escape closes the command menu | Same |
| Theme | Dark paper and ink swap; focus ring remains visible | Same |

## Production and security

1. `npm run build` exits 0.
2. Search `.next/static` for `AI_API_KEY` and for any value placed in that env var during the build. Neither may appear.
3. Confirm `lib/llm.ts` contains `import "server-only"`.
4. Confirm route handlers do not `console.log` the question or job description.
5. Send 21 `POST /api/ask` requests quickly from one client. The last response is 429.

LLM rewriting is exercised only when the candidate supplies a key. The manual check is: set the key, ask a known question, confirm `mode` is `model` and every citation id was in the retrieved set. If no key is available, record that the optional path was not executed.
