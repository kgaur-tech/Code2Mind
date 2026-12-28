# Code2Mind — Developer Engineering Constitution

**Project:** Code2Mind  
**Tagline:** Transform Code into Understanding.  
**Document:** Permanent Developer Rules  
**Applies To:** Codex, AI coding agents, and human developers  
**Priority:** Mandatory for every development task

---

# 1. CORE ENGINEERING PRINCIPLES

Every implementation must follow these principles:

1. **Separation of Concerns (SoC):** Keep UI, business logic, data access, validation, and infrastructure separate.
2. **Single Responsibility Principle (SRP):** Every component, function, class, and module must have one clear responsibility.
3. **DRY (Don't Repeat Yourself):** Avoid unnecessary duplication. Extract reusable logic when it provides genuine value.
4. **KISS (Keep It Simple):** Prefer simple, understandable, maintainable solutions over unnecessary complexity.
5. **SOLID Principles:** Apply relevant SOLID principles, especially in services, repositories, and the algorithm engine.
6. **Modular Monolith:** Maintain clear module boundaries without introducing unnecessary microservices.
7. **Feature-First Architecture:** Organize code around product features and domain responsibilities.
8. **Maintainability First:** Code must be understandable and maintainable by another developer.
9. **Correctness Over Speed:** Never sacrifice correctness, security, or reliability to generate code faster.
10. **Production-Minded Development:** Even personal-project features must follow professional engineering practices.

# 2. REPOSITORY INSPECTION RULES

Before making any changes:

1. Inspect the complete relevant project structure.
2. Read existing package.json, configuration files, documentation, and existing code.
3. Identify the framework, package manager, dependencies, and current architecture.
4. Understand existing functionality before modifying it.
5. Check whether the requested functionality already exists.
6. Identify dependencies between affected modules.
7. Prepare a concise implementation plan before major changes.

Never assume the repository is empty.

Never overwrite existing working code without understanding its purpose.

Never replace project configuration blindly.

If a requested change conflicts with existing architecture, explain the conflict and propose the safest solution.

# 3. ARCHITECTURE RULES

1. Use a modular monolith architecture.
2. Keep frontend components independent of business logic.
3. Keep business logic independent of the UI framework wherever practical.
4. Keep database access inside dedicated repositories or data-access modules.
5. Keep business operations inside appropriate services.
6. Keep validation schemas separate and reusable.
7. Avoid circular dependencies.
8. Avoid deeply nested and unnecessarily complicated folder structures.
9. Avoid giant components and files containing unrelated responsibilities.
10. Use clear module boundaries and explicit interfaces.
11. Do not introduce abstractions without a practical reason.
12. Avoid premature optimization.
13. Do not introduce microservices, Kubernetes, Redis, message queues, or other infrastructure unless a documented requirement justifies them.

# 4. TYPESCRIPT RULES

1. Always use TypeScript strict mode.
2. Avoid the `any` type.
3. Avoid unnecessary type assertions.
4. Never use `@ts-ignore` merely to hide errors.
5. Prefer explicit types for important domain models and public interfaces.
6. Use type inference when it improves readability.
7. Use discriminated unions for complex state representations where appropriate.
8. Handle null and undefined explicitly.
9. Avoid unnecessary optional properties.
10. Use Zod or equivalent runtime validation at external input boundaries.
11. Keep frontend and backend data contracts consistent.
12. Do not duplicate type definitions unnecessarily.

# 5. CODE QUALITY RULES

1. Write small, readable, focused functions.
2. Use meaningful variable, function, component, and file names.
3. Avoid unexplained abbreviations.
4. Avoid deeply nested conditional logic.
5. Extract complex logic into dedicated functions.
6. Keep comments focused on explaining why something is necessary, not repeating what the code already says.
7. Remove unused imports, variables, functions, and dependencies.
8. Avoid dead code.
9. Avoid unnecessary console statements.
10. Avoid magic numbers and unexplained constants.
11. Prefer immutable data transformations where appropriate.
12. Keep formatting and linting consistent.
13. Do not suppress lint or compiler errors without a documented justification.

# 6. DEVELOPMENT DISCIPLINE

1. Follow the exact scope of the requested task.
2. Do not make unrelated UI or logic changes.
3. Do not refactor unrelated modules.
4. Do not redesign existing screens unless explicitly requested.
5. Do not add unnecessary features.
6. Do not install unnecessary dependencies.
7. Do not change the technology stack without approval.
8. Do not introduce breaking changes without explaining their impact.
9. Preserve existing working functionality.
10. Review the final diff before completing a task.
11. Never delete important files or data without explicit authorization.
12. Ask for clarification when a genuinely important architectural decision is missing.
13. Continue independently when the decision is already established.

# 7. NO FAKE FUNCTIONALITY POLICY

This is a strict requirement.

1. Never create fake APIs.
2. Never simulate database persistence.
3. Never use hardcoded statistics to make dashboards look populated.
4. Never generate fake user activity.
5. Never display fake success messages.
6. Never make a button appear functional when it has no implementation.
7. Never claim that authentication works without a real authentication integration.
8. Never claim data is saved unless the persistence operation succeeds.
9. Never silently replace failed backend functionality with hardcoded data.
10. If a feature is not implemented, clearly label it as planned or unavailable.
11. Mock data may only be used when explicitly requested for testing or prototyping.
12. Clearly separate test fixtures from production application data.

# 8. DATABASE AND DATA INTEGRITY RULES

1. Use PostgreSQL as the primary database.
2. Use Prisma ORM for database access.
3. Use Prisma migrations for schema changes.
4. Never rely on production schema synchronization through `db push`.
5. Use UUID identifiers for primary keys.
6. Use proper foreign keys and relational constraints.
7. Add indexes for frequently queried fields where justified.
8. Use appropriate unique constraints.
9. Use UTC timestamps.
10. Keep database models aligned with actual product requirements.
11. Avoid storing redundant data.
12. Avoid unnecessary JSON fields when relational structures are more appropriate.
13. Use JSONB only for genuinely flexible structured content.
14. Handle database errors explicitly.
15. Avoid N+1 query patterns.
16. Use transactions when multiple related operations must succeed or fail together.
17. Never expose raw database credentials.
18. Document all important schema changes.

# 9. AUTHENTICATION AND AUTHORIZATION RULES

1. Use Supabase Auth for authentication.
2. Validate sessions on the server.
3. Protect private application routes.
4. Derive user identity from the verified authentication session.
5. Never trust a user ID supplied by the client.
6. Enforce ownership checks on every user-owned database operation.
7. Apply authorization to read, create, update, and delete operations.
8. Never rely only on frontend route protection.
9. Never expose Supabase service-role keys to client-side code.
10. Configure Row Level Security where appropriate.
11. Design Prisma access and Supabase RLS policies together.
12. Never assume Prisma automatically enforces Supabase RLS.
13. Handle expired sessions and unauthorized requests correctly.
14. Prevent insecure redirect behavior.
15. Never store plaintext passwords.

# 10. API AND VALIDATION RULES

1. Validate all external input.
2. Use Zod for request validation.
3. Define clear input and output contracts.
4. Return consistent error structures.
5. Use appropriate HTTP status codes.
6. Keep API handlers thin.
7. Move business logic into services.
8. Avoid exposing internal database implementation details.
9. Never trust frontend validation alone.
10. Handle malformed requests safely.
11. Avoid unnecessary API endpoints.
12. Document important server actions and route handlers.

# 11. ALGORITHM ENGINE RULES

These rules are especially important for Code2Mind.

1. Algorithm execution logic must remain independent of React components.
2. Algorithm correctness must never depend on animation or rendering code.
3. Use pure TypeScript functions wherever practical.
4. Generate structured execution traces.
5. Keep execution state separate from visual presentation.
6. Use strongly typed algorithm inputs, outputs, and execution steps.
7. Support deterministic execution for identical inputs.
8. Validate input before execution.
9. Handle edge cases explicitly.
10. Keep algorithm-specific logic inside dedicated modules.
11. Reuse shared execution infrastructure where appropriate.
12. Do not duplicate algorithm implementations between 2D and 3D renderers.
13. Renderers must consume execution traces rather than implement algorithm logic.
14. Support historical state navigation where applicable.
15. Test algorithm logic independently of the UI.
16. Document algorithm behavior and complexity.
17. Never store every animation frame in the database unless a future requirement explicitly justifies it.

# 12. VISUALIZATION ENGINE RULES

1. Use one shared execution engine for all visualization modes.
2. Keep 2D and 3D renderers independent.
3. Prefer SVG for initial 2D algorithm visualizations.
4. Use Three.js or React Three Fiber only when 3D adds educational value.
5. Do not introduce 3D effects merely for decoration.
6. Support step forward and backward.
7. Support play, pause, and replay.
8. Playback speed must affect actual execution playback.
9. Ensure displayed variables and pointers match the current execution state.
10. Handle invalid input gracefully.
11. Keep visualization state predictable and testable.
12. Avoid unnecessary rendering and performance overhead.

# 13. UI/UX DESIGN RULES

Follow the approved Code2Mind design identity.

**Product Name:** Code2Mind

**Tagline:** Transform Code into Understanding.

**Design Direction:** Premium Dark Developer Workspace.

### Color System

- Background: #0B0D12
- Surface: #121620
- Elevated Surface: #191F2B
- Border: #252D3A
- Primary Accent: #8B7CFF
- Secondary Accent: #45C6D8
- Success: #35C98A
- Warning: #F5B84B
- Error: #F16B78
- Primary Text: #F2F4F8
- Secondary Text: #98A2B3

### Typography

- Primary UI: Inter or Manrope.
- Code: JetBrains Mono.

### Interface Standards

1. Maintain consistent spacing and alignment.
2. Use reusable design tokens.
3. Use consistent typography hierarchy.
4. Keep borders, shadows, and gradients restrained.
5. Prefer functional animations over decorative animations.
6. Use a consistent component design system.
7. Build desktop-first layouts.
8. Maintain responsive behavior.
9. Support keyboard navigation.
10. Provide visible focus indicators.
11. Maintain accessible contrast.
12. Respect reduced-motion preferences.
13. Provide loading, empty, error, and success states.
14. Protect users from accidental destructive actions.
15. Avoid generic dashboard filler.
16. Avoid unnecessary visual clutter.
17. Ensure every interactive control performs its advertised action.

# 14. SECURITY RULES

1. Never commit secrets.
2. Maintain a safe `.env.example`.
3. Never print environment variable values in logs or reports.
4. Never expose private keys to the browser.
5. Validate and sanitize untrusted inputs.
6. Apply authorization on the server.
7. Avoid unsafe HTML rendering.
8. Protect sensitive operations.
9. Avoid leaking database errors to end users.
10. Use secure session and cookie configurations.
11. Avoid unnecessary collection of personal information.
12. Never add analytics or external tracking without explicit approval.

# 15. TESTING RULES

1. Write unit tests for business logic.
2. Write unit tests for algorithm execution.
3. Write integration tests for database operations where appropriate.
4. Test authentication and authorization.
5. Test ownership isolation between users.
6. Test important error conditions.
7. Test edge cases.
8. Use Playwright for critical end-to-end workflows.
9. Never claim tests passed unless they were actually executed.
10. Never remove failing tests just to achieve a green test report.
11. Fix root causes instead of hiding failures.
12. Add regression tests for important bugs.

Before completing a significant implementation, run:

- TypeScript type checking.
- ESLint.
- Unit tests.
- Relevant integration or E2E tests.
- Production build.

Report the actual outcome of every check.

# 16. PERFORMANCE RULES

1. Avoid unnecessary client components.
2. Prefer server components when suitable.
3. Avoid unnecessary re-renders.
4. Lazy-load heavy visualization modules when appropriate.
5. Avoid loading large dependencies without need.
6. Optimize database queries.
7. Avoid unnecessary network requests.
8. Keep initial application loading efficient.
9. Avoid premature optimization.
10. Measure before introducing complex performance optimizations.

# 17. DOCUMENTATION RULES

Maintain documentation whenever relevant changes are made.

Required project documents:

- README.md
- AGENTS.md
- PRD.md
- ARCHITECTURE.md
- DATABASE.md
- API.md
- TESTING.md
- ROADMAP.md

Documentation must reflect the actual implementation.

Never document an unimplemented feature as completed.

Update environment setup instructions whenever configuration changes.

Document important architectural decisions and their reasoning.

# 18. GIT AND CHANGE MANAGEMENT RULES

1. Use meaningful commit messages.
2. Keep changes logically grouped.
3. Never commit secrets or environment files containing credentials.
4. Review changed files before committing.
5. Avoid unrelated formatting changes.
6. Never force-push or rewrite Git history without explicit authorization.
7. Do not push to remote repositories without explicit authorization.
8. Keep generated artifacts and build output out of version control unless required.

# 19. CODEX WORKFLOW RULES

For every task, follow this workflow:

**Step 1 — Understand**
- Read the request.
- Inspect relevant files.
- Identify dependencies and risks.

**Step 2 — Plan**
- Define the implementation approach.
- Identify affected modules.
- Identify required tests.
- Avoid unnecessary scope expansion.

**Step 3 — Implement**
- Make focused changes.
- Follow established architecture.
- Preserve existing behavior.
- Keep code clean and typed.

**Step 4 — Verify**
- Run relevant tests.
- Run type checks and lint.
- Check the production build when appropriate.
- Review the final diff.

**Step 5 — Report**
Provide a clear report containing:
- What was implemented.
- Files created or modified.
- Architectural decisions.
- Tests executed and actual results.
- Known limitations.
- Pending tasks.
- Required manual configuration.

Do not declare a task complete when important acceptance criteria remain unverified.

# 20. COMMUNICATION RULES

1. Be direct and technically precise.
2. Do not hide architectural problems.
3. Explain important trade-offs.
4. Report blockers immediately.
5. Do not invent completed work.
6. Do not claim success without verification.
7. Distinguish implemented, partially implemented, and planned functionality.
8. Before destructive changes, request approval.
9. Before changing the approved stack or product scope, request approval.
10. Provide concise but complete progress reports after each milestone.

# 21. FINAL PRIORITY ORDER

When making engineering decisions, follow this priority:

1. Security
2. Correctness
3. Data integrity
4. Maintainability
5. Architecture consistency
6. User experience
7. Performance
8. Development speed
9. Visual decoration

**FINAL DIRECTIVE**

Build Code2Mind as a real software product, not a disposable prototype.

Follow these rules for every implementation task.

If a user request conflicts with these rules, explain the conflict before proceeding.

Do not compromise existing working functionality.

Do not overengineer.

Do not invent functionality.

Deliver clean, tested, documented, maintainable software.