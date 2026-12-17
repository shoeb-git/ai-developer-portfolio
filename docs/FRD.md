# Feature Requirements Document

## 4.1 Content record

Editors change `content/profile.ts`, `content/experience.ts`, `content/projects.ts`, and `content/writing.ts`. Zod parses them at startup. Invalid records fail the build.

The real profile begins empty:

- `status`: `awaiting-content`
- strings empty, arrays empty, `resumePdf` null
- experience, projects, and writing arrays empty

`USE_CONTENT_FIXTURE=true` swaps in `content/fixtures/example.ts`. That record is named Example Engineer and states in the summary that it is not a real candidate. The site chrome shows a fixture banner whenever the flag is on.

A project may set `github` and `demo` to a URL or null. Screenshots are `{ src, alt }`. Empty arrays render nothing.

## 4.2 Homepage

Order, top to bottom:

1. Introduction: name, role, summary, availability, location, resume action, and primary contact.
2. Technical skills, grouped.
3. Featured projects: title, year, one-line summary, and the outcome line when one exists.
4. Contact links repeated as a clear row.

The introduction is large enough to read as the page's point, not a small hero over a card grid. Featured work is a list, not equal cards.

Holding copy, used only while awaiting content, tells the reader the record has not been added yet. It does not borrow fixture facts.

## 4.3 Navigation and command menu

Header links: Work, Experience, About, Ask, Fit. The resume action sits at the end of the bar when available. A theme control toggles light and dark.

Below 640px the links collapse behind a Menu button. The menu traps focus until Escape or a navigation closes it.

Ctrl+K or Cmd+K opens a command menu of pages and projects. Typing filters titles. Enter navigates. Escape closes.

## 4.4 Resume

`/resume` is a single-column document: name, role, contact, summary, skills, experience, selected projects. A print stylesheet hides site chrome.

`/resume/file` builds a PDF with the same sections using standard fonts. The `Content-Disposition` filename is `resume.pdf`. While awaiting content the route returns 404.

If the candidate later adds a designed file and sets `profile.resumePdf` to its public path, both buttons use that href instead of `/resume/file`.

## 4.5 Case study

Sections, in order, each with an anchor id:

- Problem (`#problem`)
- Architecture (`#architecture`)
- Technologies (`#technologies`)
- Implementation (`#implementation`)
- Screenshots (`#screenshots`), omitted when empty
- Challenges (`#challenges`)
- Outcomes (`#outcomes`)

A sticky rail from 640px up shows role, year, technologies, and the external links that exist. On a phone the rail is a definition list above the narrative.

## 4.6 Ask

Idle: short explanation, suggested questions as buttons, and an empty textarea.

Submit:

- Fewer than 2 characters: inline error, no request.
- Otherwise: loading state, submit disabled, `aria-busy` on the result region.
- Success: answer, citation links, and any unknowns. `mode` may be shown as a quiet label ("From the portfolio record" or "Rewritten from the portfolio record").
- HTTP or network failure: error text and a Retry control that resubmits the same question.

The deterministic answer quotes or closely paraphrases retrieved excerpts and names the source title. It refuses questions about employers or metrics that were not retrieved.

Suggested questions look like "What was your role on {project}?" and "What did you do at {company}?" They are omitted when those records are empty.

## 4.7 Fit

Idle: explanation and a textarea.

Submit:

- Fewer than 40 characters: inline error.
- Loading, success, and error behave as on Ask.
- Success shows a summary, matched evidence with links and a score, gaps, and talking points.
- An empty match list is a successful response with honest copy, not an error.

The page states that the description is not stored.

## 4.8 Optional model

`lib/llm.ts` is the only module that reads `AI_API_KEY`, `AI_MODEL`, and `AI_BASE_URL`. Route handlers call it after retrieval. The model receives the question or job description plus the retrieved passages and must return JSON:

Ask: `{ "answer": string, "citationIds": string[], "unknowns": string[] }`

Fit: `{ "summary": string, "talkingPoints": string[] }`

Citation ids that are not in the retrieved set are dropped. Fit matches and gaps always come from the deterministic scorer, even when the summary is rewritten. This keeps gap honesty independent of the model.

## 4.9 Contact

Contact is a list of `mailto:` and profile links from `profile.links` and `profile.email`. There is no message form.
