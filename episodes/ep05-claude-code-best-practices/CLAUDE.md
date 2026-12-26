# Project Engineering Rules (Keep < 200 Lines)

## Build & Verification
- Typecheck: `pnpm tsc --noEmit`
- Unit tests (single file): `pnpm vitest run <path>`
- Lint & format: `pnpm biome check --write <path>`

## Non-Obvious Constraints (Cannot Be Inferred From Code)
- All database migrations must be backward-compatible across 2 rolling releases; never drop a column in the same PR that stops reading it.
- External webhook handlers must be idempotent using the `X-Idempotency-Key` header stored in Redis (TTL 24h).
- Production feature flags live in `config/flags.yaml` and require owner approval before toggling default-on.

## Verification Discipline (Opus 5.6 Over-Verification Curb)
- Run targeted verification (the specific unit test + `tsc --noEmit`) once after editing; do not re-run the entire test suite after trivial comment or formatting edits.
- If a check passes cleanly, proceed to the next step instead of re-reading unchanged files to double-check.
- Prefer direct code inspection over speculative retries when diagnosing a failure.

## Deep-Work Protocol
- For ambiguous multi-file features, interview me first until you can write `SPEC.md`, then implement in a fresh session.
- For code reviews (`/code-review`), skip style nitpicks (handled by PostToolUse formatter) and focus on correctness, edge cases, and security.
