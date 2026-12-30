# Server Actions and Contracts

Phase 1 uses server actions instead of public REST routes. All actions run on the server, call `requireUser`, validate input, and return an `{ error }` or `{ success }` state for forms. The authenticated user's Supabase ID is the only accepted source of ownership.

- `signIn` / `signUp`: validate email, password, and optional name. When the exact development-only feature flag is enabled, `signIn` verifies the server-configured fixed credentials and issues a signed session cookie; development registration is unavailable. Otherwise these actions use Supabase Auth as before.
- `createTopic` / `updateTopic` / `deleteTopic`: validate the topic name and description and scope writes by `userId`.
- `createConcept` / `updateConcept` / `deleteConcept`: validate fields, check topic ownership, and scope writes by `userId`.

Database errors are returned as user-safe messages. No service-role key or database credential is used in the browser. There is no public unauthenticated API contract in Phase 1.
