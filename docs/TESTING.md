# Testing

Run `npm test` for pure execution-engine unit tests. Run `npm run typecheck`, `npm run lint`, and `npm run build` for static and production checks. Run `npm run test:e2e` for Playwright authentication-route smoke tests and responsive login checks at mobile, tablet, and desktop widths. The E2E web server can serve the login page without configured credentials, but authenticated CRUD/persistence flows need a configured Supabase and PostgreSQL test project; avoid running destructive tests against personal data.

Unit coverage includes found/not-found, empty and single-element arrays, duplicates, unsorted/non-finite input, pointer snapshots, trace ordering, previous/next index boundaries, development credential checks, signed-session expiry/tamper checks, production-mode rejection, logout cookie clearing, and PostgreSQL URL validation. Playwright also checks the database setup guidance route.

Development Login Mode tests use explicit test environment objects and do not read credentials from `.env` files.
