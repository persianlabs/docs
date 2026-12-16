---
name: open-pr
description: Open or update a draft GitHub pull request for Persian Labs Docs after the repo checks pass. Use only when the user invokes `/open-pr` by name; a plain "open a PR" is just `gh pr create`.
---

# Open PR

Open or update a **draft** pull request. Never mark it ready for review unless the user asks.

Follow `AGENTS.md` at the repo root for project rules, the `/open-pr` checklist and PR body format. Fill `.github/pull_request_template.md` from the diff.

## 1. Preconditions

- Working tree is committed and the branch is pushed. Fetch `origin main`.
- Checks are green from the repo root:

  ```bash
  pnpm format && pnpm typecheck && pnpm lint && pnpm build
  ```

  For docs/data changes, run `pnpm generate:md` first and include the generated `public/` files.
- Stop on the first failure. Do not open a PR over a red check.
- The PR body carries no secrets, no `.env` values, no tokens and no paths from outside the repo.

If the branch already has a PR, update it instead of opening a second one (`gh pr list --head <branch>` / `gh pr view`).

## 2. Self-review the diff

Before opening, check the diff against `AGENTS.md`:

- Remove debug files, scratch output, `.next/`, `node_modules/`, logs and unused code/styles/tokens.
- Confirm `docs/` is the source for generated Markdown and `public/` outputs are included for docs changes.
- Confirm provider logos are hotlinked URLs in `src/data/logos.ts`; no downloaded logo files.
- Confirm `/` is still the only HTML page; no new React inner routes.
- Confirm the `README.md` completed-services table is updated when adding/removing a service.

## 3. Open the draft

Fill [`.github/pull_request_template.md`](../../../../.github/pull_request_template.md) from the diff, then:

```bash
gh pr create --draft --base main --head <branch> --title "<title>" --body-file <file>
```

Or update an existing PR with `gh pr edit <number> --title "<title>" --body-file <file>`. Do not request reviews, add labels the user did not ask for, or merge.

Title examples: `docs(payment): add <service>`, `fix(search): <change>`, `feat(ui): <change>`, `chore: <change>`.

## 4. Reply

Exactly this, nothing more:

```text
Done
<what shipped in one line>
<the one thing a reviewer should look at first>
PR link: <url>
```

Use `Failed` instead of `Done` when you stopped at lint, typecheck, build or an unfixed finding, with the reason in the second line. Omit the PR line only when no PR exists.
