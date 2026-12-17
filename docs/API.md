# API

Two JSON endpoints. Both are same-origin, unauthenticated, and stateless. Neither requires `AI_API_KEY`.

## POST /api/ask

Answers a question from portfolio passages.

### Request

`Content-Type: application/json`

```json
{ "question": "What was your role on Civic Ledger?" }
```

| Field | Rule |
| --- | --- |
| `question` | String, trimmed, 2–1000 characters |

### Success, 200

```json
{
  "mode": "retrieval",
  "answer": "On Civic Ledger the role was product engineer. The case study describes the billing export work.",
  "citations": [
    {
      "id": "project:civic-ledger:role",
      "title": "Civic Ledger — role",
      "href": "/work/civic-ledger",
      "excerpt": "Product engineer responsible for the export pipeline."
    }
  ],
  "unknowns": []
}
```

| Field | Meaning |
| --- | --- |
| `mode` | `retrieval` or `model`. `model` only when a rewrite succeeded |
| `answer` | Prose safe to show to a recruiter |
| `citations` | Passages actually used. `href` is an on-site path, optionally with a hash |
| `unknowns` | Questions or parts the record could not support |

When nothing ranks above zero, `citations` is `[]`, `unknowns` is `[question]`, and `answer` states that the portfolio record does not cover it.

### Errors

| Status | Body | When |
| --- | --- | --- |
| 400 | `{ "error": "invalid_request", "message": "..." }` | Missing JSON, wrong types, or length outside 2–1000 |
| 429 | `{ "error": "rate_limited", "message": "..." }` | More than 20 requests from one IP in 60 seconds |
| 405 | — | Any method other than POST |

Model failures do not change the status code. The handler returns 200 with the deterministic body and `mode: "retrieval"`.

## POST /api/fit

Compares a job description to the record.

### Request

```json
{ "jobDescription": "We need a TypeScript engineer who has shipped PostgreSQL-backed web apps..." }
```

| Field | Rule |
| --- | --- |
| `jobDescription` | String, trimmed, 40–8000 characters |

### Success, 200

```json
{
  "mode": "retrieval",
  "summary": "The closest evidence is Civic Ledger, which used TypeScript and PostgreSQL.",
  "matches": [
    {
      "id": "project:civic-ledger",
      "title": "Civic Ledger",
      "href": "/work/civic-ledger",
      "score": 86,
      "evidence": "Shipped a TypeScript service on PostgreSQL for monthly exports."
    }
  ],
  "gaps": ["Kubernetes is not evidenced in this portfolio."],
  "talkingPoints": ["Shipped the monthly export pipeline for Civic Ledger."]
}
```

| Field | Meaning |
| --- | --- |
| `matches` | Projects and roles with a positive score, highest first, at most five. `score` is an integer 1–100 |
| `gaps` | Recognizable technologies named in the description and absent from skills, technologies, and passage terms. Each sentence ends with "not evidenced in this portfolio." |
| `talkingPoints` | Sentences copied or trimmed from matched highlights and outcomes. Empty when nothing matches |

`matches` and `gaps` are always produced by `lib/fit.ts`. A successful model rewrite may replace `summary` and `talkingPoints` only.

### Errors

Same shape as Ask. The minimum length is 40 characters. Shorter text returns 400.

## Model contract

Not a public endpoint. `lib/llm.ts` calls `POST {AI_BASE_URL}/chat/completions` (default `https://api.openai.com/v1`) with `AI_MODEL` and `AI_API_KEY`.

The user message contains only the question or job description and the retrieved passage texts. The response must be JSON.

Ask schema: `{ "answer": string, "citationIds": string[], "unknowns": string[] }`

Fit schema: `{ "summary": string, "talkingPoints": string[] }`

`citationIds` not present in the retrieved set are discarded. If parsing or the HTTP call fails, the public API still returns the deterministic payload.

## Operational rules

- Do not log request bodies.
- Do not set `Access-Control-Allow-Origin: *`. These routes are for the site's own pages.
- The limit store is per server process. A second instance has its own counters.
