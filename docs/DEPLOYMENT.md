# Deployment

## Local development

Requirements: Node.js 20 or newer, npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Leave `USE_CONTENT_FIXTURE` unset for the real holding state. Set `USE_CONTENT_FIXTURE=true` in `.env.local` only while checking layout against the fictional example. Do not deploy with that flag.

## Environment

| Variable | Required | Where read | Purpose |
| --- | --- | --- | --- |
| `USE_CONTENT_FIXTURE` | No | Server | `true` selects the example record |
| `AI_API_KEY` | No | `lib/llm.ts` only | Model bearer token |
| `AI_MODEL` | With the key | `lib/llm.ts` only | Model name |
| `AI_BASE_URL` | No | `lib/llm.ts` only | OpenAI-compatible base, default `https://api.openai.com/v1` |
| `NEXT_PUBLIC_SITE_URL` | No | Metadata, sitemap | Absolute site URL, default `http://localhost:3000` |

Never create `NEXT_PUBLIC_AI_API_KEY`. Restart the server after changing `.env.local`.

## Scripts

| Script | Use |
| --- | --- |
| `npm run dev` | Local server |
| `npm test` | Unit tests |
| `npm run lint` | ESLint |
| `npm run build` | Production build |
| `npm start` | Serve the production build |

## Production build verification

Before deploying:

```bash
npm test
npm run lint
npm run build
```

Security checks after a build that had `AI_API_KEY` set in the environment, and again with it unset:

```bash
# PowerShell
rg -n "AI_API_KEY" .next/static
rg -n "sk-" .next/static
```

No matches. Also confirm the response headers on a production server include:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

Exercise Ask and Fit with no key. Both return `mode: "retrieval"`.

## Host

Any host that runs Next.js with route handlers is enough. Vercel, or a Node process behind `npm start`, both work. There is no database URL, no blob store, and no worker.

Set the env vars in the host's server environment, not in a client bundle. Set `NEXT_PUBLIC_SITE_URL` to the public `https` origin so sitemap and Open Graph URLs are correct.

Deploy with `USE_CONTENT_FIXTURE` unset until the real record in `content/` is filled in. Publishing the fixture would present Example Engineer as the candidate.

## Adding the real record

1. Edit the content modules with employers, projects, and links you can defend in an interview.
2. Set `profile.status` to `"ready"`.
3. Add screenshot files under `public/work/{slug}/` and reference them from the project.
4. Leave `github` and `demo` null until the repositories and deployments exist.
5. Optionally set `resumePdf` to a designed file in `public/`, for example `/resume.pdf`. Otherwise Download resume uses the generated PDF.
6. Run the build and read `/resume` before sharing the URL.

## Rollback

The content record is in git. Revert the content commit and redeploy. There is no data migration.
