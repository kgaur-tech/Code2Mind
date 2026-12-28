# Product Requirements

## Product

Code2Mind is a private DSA learning workspace. Its learning loop is Learn → Understand → Visualize → Practice → Revise. Phase 1 delivers the personal learning foundation and a Binary Search visualizer. Problem Lab, revision tracking, and progress analytics are planned and are visibly marked as such.

## Phase 1 requirements

- Supabase email/password registration, sign in, and sign out.
- A private workspace dashboard based on the signed-in user's stored records.
- Create, view, edit, and delete owned topics.
- Create, view, edit, and delete concepts with explanations, notes, examples, pseudocode, complexity, and learning status.
- A deterministic, independently testable Binary Search trace engine and interactive trace renderer.
- Persistent PostgreSQL data accessed through Prisma, with ownership enforced in server code and database relations.

## Acceptance workflow

Register/sign in, create an Arrays topic, create a Binary Search concept, run the visualizer, refresh, and verify both records remain. This workflow requires configured Supabase and PostgreSQL credentials; no local fake persistence is provided.

## Out of scope

Community features, public profiles, problem submissions, progress analytics, spaced repetition, 3D rendering, and profile editing.
