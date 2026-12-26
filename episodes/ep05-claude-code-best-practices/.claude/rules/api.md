---
paths:
  - "src/api/**/*.ts"
  - "app/api/**/*.ts"
---

# API Route Rules (Loaded On-Demand via `paths:`)

- Validate every request body and query payload with Zod before touching the database.
- Return RFC 7807 `application/problem+json` error shapes on all `4xx`/`5xx` responses; never leak stack traces or SQL errors.
- Enforce per-tenant authorization via `requireTenantAccess(req, resourceId)` rather than checking user roles alone.
- Log structured audit events for all mutating endpoints (`POST`, `PUT`, `PATCH`, `DELETE`).
