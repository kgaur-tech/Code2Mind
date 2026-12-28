# Code2Mind

**Transform Code into Understanding.**

Code2Mind is a private DSA learning workspace for topics, concepts, notes, and interactive algorithm traces. Phase 1 includes Supabase email/password authentication, PostgreSQL persistence through Prisma, and a step-by-step Binary Search visualizer.

## Prerequisites

- Node.js 22.18 or newer and npm.
- A Supabase project with email/password authentication enabled.
- A Supabase PostgreSQL connection string for `DATABASE_URL` and a direct connection string for `DIRECT_URL`.

## Install and configure

```bash
npm install
cp .env.example .env.local
```

Set the four values in `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`: project URL from Supabase API settings.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: the publishable/anon key. It is safe for browser use when database access is server-only and RLS is configured for any direct Supabase access.
- `DATABASE_URL`: pooled PostgreSQL URL appropriate for the runtime (Supabase pooler in transaction mode).
- `DIRECT_URL`: direct or session-mode PostgreSQL URL used by Prisma migrations.

Never put a service-role key in this app. Configure Supabase Auth email confirmation and allowed local/production redirect URLs in the Supabase dashboard.

## Database setup

Apply the committed migration:

```bash
npm run db:deploy
npm run db:generate
```

For a new development schema change, create and apply a migration with `npm run db:migrate -- --name describe_change`. Do not use `prisma db push` for production schema changes.

## Run locally

```bash
npm run dev
```

Open http://localhost:3000. Register through Supabase, create a topic and concept, then open Visualization Studio → Binary Search. Without valid Supabase and database settings the private workspace cannot load; authentication and persistence are not simulated.

## Checks

```bash
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run build
```

Playwright smoke tests cover the unauthenticated redirect and sign-in form. Real authenticated CRUD/persistence checks require a dedicated configured Supabase/PostgreSQL test project.

## Deployment

Deploy the Next.js app on Vercel, set the four environment variables in the deployment environment, and run `npm run db:deploy` as a controlled release step before routing traffic to a schema-dependent deployment. Add the deployed URL to Supabase Auth's allowed redirect URLs. Do not expose `DIRECT_URL` as a `NEXT_PUBLIC_` variable.

See [Architecture](docs/ARCHITECTURE.md), [Database](docs/DATABASE.md), and [Testing](docs/TESTING.md) for implementation details.
