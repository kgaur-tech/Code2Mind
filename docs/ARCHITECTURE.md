# Architecture

Code2Mind is a Next.js App Router modular monolith. React server components load personalized data, client components handle forms and playback controls, server actions validate and authorize writes, repository access is isolated in Prisma, and the pure algorithm engine has no React or browser dependencies.

## Data flow

1. In the normal flow Supabase Auth issues the session. Middleware refreshes cookies and redirects unauthenticated workspace requests; server components and actions independently verify the user with `auth.getUser()`.
2. When `NODE_ENV=development` and `CODE2MIND_DEV_AUTH=true`, a server-only fixed-credential check can issue a signed eight-hour HttpOnly cookie. Server session validation checks its HMAC and expiry before using the development identity. Middleware only lets a request with that cookie reach the server layout, which performs the full signature validation.
3. `getCurrentUser` synchronizes the verified Supabase identity into Prisma's `User` table, or upserts the single local development identity when its signed session is valid.
4. Server actions parse external `FormData` with Zod, derive ownership from the session, verify topic ownership, and write through Prisma.
5. The visualizer validates custom inputs and calls the pure executor. The renderer only consumes its immutable ordered trace snapshots.

## Boundaries

- `src/app`: routes and server-rendered pages.
- `src/components`: reusable workspace shell and editors.
- `src/server/actions`: validated authenticated mutations.
- `src/lib/auth`, `src/lib/supabase`, `src/lib/db`, `src/lib/validation`: infrastructure and boundary concerns.
- `src/engine`: framework-independent algorithm execution and navigation.
- `src/features/visualization`: interactive trace presentation.

Prisma uses a direct database role and does not inherit Supabase RLS. Access therefore stays server-only and every query/mutation explicitly scopes by the verified user's UUID. The composite Topic and Concept foreign key prevents linking a concept to another user's topic. Development Login Mode never runs in production and does not replace the Supabase integration.
