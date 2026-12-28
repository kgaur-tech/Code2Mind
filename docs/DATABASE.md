# Database

PostgreSQL is accessed through Prisma. The initial migration is in `prisma/migrations/20261229000000_init/migration.sql`.

## Entities

- `User`: UUID mirrors the Supabase Auth user ID; email is unique.
- `Topic`: belongs to a User, can optionally belong to a same-owner parent Topic, has a per-user unique name and display ordering.
- `Concept`: belongs to a User and Topic. Its composite foreign key `(topicId,userId) → Topic(id,userId)` prevents cross-user topic links. Slugs are unique within a user's topic.

All timestamps use `timestamptz`. Concept examples use JSONB because this flexible list is a single concept attribute. Indexes support owner lists, order, topic lookup, and recent concept lookup. Topic deletion cascades to its concepts and child topics. User deletion cascades to owned records.

Prisma queries run only on the server with `DATABASE_URL`; direct migrations use `DIRECT_URL`. Prisma does not enforce Supabase RLS, so authenticated server actions and reads filter by verified ownership. Never connect browser code with database credentials.
