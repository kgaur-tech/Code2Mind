# Code2Mind

**Transform Code into Understanding.**

Code2Mind is a private DSA learning workspace for topics, concepts, notes, and interactive algorithm traces. Phase 1 includes Supabase email/password authentication, PostgreSQL persistence through Prisma, and a step-by-step Binary Search visualizer.

## Prerequisites

- Node.js 22.18 or newer and npm.
- A PostgreSQL database and connection strings for `DATABASE_URL` and `DIRECT_URL`.
- A Supabase project with email/password authentication enabled for the normal login flow. Temporary Development Login Mode does not require Supabase Auth configuration.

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

Open http://localhost:3000. Register through Supabase, or enable Temporary Development Login Mode below. Create a topic and concept, then open Visualization Studio → Binary Search. PostgreSQL is still required for workspace records; authentication and persistence are not simulated.

If you authenticate before setting `DATABASE_URL`, Code2Mind opens a database setup page with the required variables instead of attempting a Prisma request. A valid but unreachable database is reported with a safe retry screen.

### Temporary Development Login Mode

For local development only, copy the `CODE2MIND_DEV_*` placeholders from `.env.example` into an ignored `.env.local` file and set:

```dotenv
CODE2MIND_DEV_AUTH=true
CODE2MIND_DEV_EMAIL=<your-local-development-email>
CODE2MIND_DEV_PASSWORD=<your-local-development-password>
CODE2MIND_DEV_SESSION_SECRET=<a unique random secret with at least 32 characters>
```

Generate a session secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"` and place it directly in `.env.local`; do not commit it or print it in logs. Restart the dev server after changing environment values. The mode accepts only the configured credentials, creates an eight-hour signed HttpOnly session cookie, and remains disabled outside `NODE_ENV=development`. Database settings are still required for persisted topics and concepts; point them at a non-production database because this mode creates a local development user record. To disable it, set `CODE2MIND_DEV_AUTH=false` or remove the development variables, then restart the server. Supabase login and registration remain the normal flow when the mode is disabled.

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

## Windows OneDrive troubleshooting

Next.js build output must be available locally. If `next dev` reports `EINVAL: invalid argument, readlink` for a path under `.next` while this project is in OneDrive, stop the dev server and pin only the generated Next.js cache to this device from PowerShell in the project root:

```powershell
attrib +P -U .next /S /D
npm run dev
```

This keeps Next.js's generated output available offline without changing application source files.

See [Architecture](docs/ARCHITECTURE.md), [Database](docs/DATABASE.md), and [Testing](docs/TESTING.md) for implementation details.
