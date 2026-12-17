# Database

This project does not use a database. A database would add a service to provision, credentials to protect, and a migration path for a corpus that is a handful of pages.

## What holds the data

The portfolio record is TypeScript modules validated by Zod:

- `content/profile.ts`
- `content/experience.ts`
- `content/projects.ts`
- `content/writing.ts`

The passage index is built in memory by `lib/content.ts` whenever a page or route asks for it. Nothing is written back. Ask and Fit do not store questions or job descriptions.

The resume PDF is generated from that same object on request. There is no document table.

## Why this fits

- The candidate is the only editor. A content change should be a reviewable diff, not a row in an admin table.
- The corpus is small. Ranking scans every passage on each request and stays well under interactive latency.
- Deployments stay a single Next.js app. There is no connection string and no schema to drift from the types.
- Honesty is easier to audit. What the site can claim is exactly what is in the files.

## What would justify a database later

A database becomes useful if the site accepts public writes, multiple editors who cannot commit, or uploaded files that must be stored as data. None of those are requirements for this version. Adding one now would be unused infrastructure.

## Fixture data

`content/fixtures/example.ts` is not a seed script. It is an alternate in-memory record selected by `USE_CONTENT_FIXTURE`. Tests import it directly. Production configuration leaves the flag unset, so the fixture is not the published candidate.
