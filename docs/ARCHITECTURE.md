# Architecture

Code2Mind is a Next.js App Router modular monolith. React server components load personalized data, client components handle forms and playback controls, server actions validate and authorize writes, repository access is isolated in Prisma, and the pure algorithm engine has no React or browser dependencies.

## Data flow

1. In the normal flow Supabase Auth issues the session. Middleware refreshes cookies and redirects unauthenticated workspace requests; server components and actions independently verify the user with `auth.getUser()`.
2. When `NODE_ENV=development` and `CODE2MIND_DEV_AUTH=true`, a server-only fixed-credential check can issue a signed eight-hour HttpOnly cookie. Server session validation checks its HMAC and expiry before using the development identity. Middleware only lets a request with that cookie reach the server layout, which performs the full signature validation.
3. `getCurrentUser` resolves the verified Supabase identity or the single local development identity without touching the database. `requireUser` then checks for a valid PostgreSQL URL and upserts the user before protected workspace work.
4. Server actions parse external `FormData` with Zod, derive ownership from the session, verify topic ownership, and write through Prisma.
5. The visualizer validates custom inputs and calls the pure executor. The renderer only consumes its immutable ordered trace snapshots.

When PostgreSQL configuration is missing or malformed, authenticated users are sent to `/setup/database` before Prisma runs. Connection failures use the root error boundary, which shows a safe recovery message without exposing internal stack details.

## Boundaries

- `src/app`: routes and server-rendered pages.
- `src/components`: reusable workspace shell, editors, and the pointer-aware `SpotlightCard` surface. Pointer coordinates update CSS custom properties on the card, avoiding React render work; touch and reduced-motion behavior stays CSS-controlled.
- `src/server/actions`: validated authenticated mutations.
- `src/lib/auth`, `src/lib/supabase`, `src/lib/db`, `src/lib/validation`: infrastructure and boundary concerns.
- `src/engine`: framework-independent algorithm execution and navigation.
- `src/features/visualization`: interactive trace presentation.

Prisma uses a direct database role and does not inherit Supabase RLS. Access therefore stays server-only and every query/mutation explicitly scopes by the verified user's UUID. The composite Topic and Concept foreign key prevents linking a concept to another user's topic. Development Login Mode never runs in production and does not replace the Supabase integration.
