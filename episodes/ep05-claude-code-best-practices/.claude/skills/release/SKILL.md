---
name: release
description: Run the deterministic pre-release verification, changelog update, and tag workflow. Invoke explicitly via /release.
disable-model-invocation: true
---

# Explicit Release Workflow (`/release`)

1. Verify clean working tree (`git status --porcelain` must be empty) and current branch is `main`.
2. Run full verification: `pnpm tsc --noEmit && pnpm vitest run && pnpm build`.
3. Summarize merged PRs since the last semver tag into `CHANGELOG.md` (keep entries concise and user-facing).
4. Bump `package.json` version, commit `chore(release): vX.Y.Z`, and print the exact `git tag` + `git push` command for human confirmation (never force-push).
