# 002 — Pull request checks for feature branches

Status — In progress (local checks passed, GitHub activation pending)

## Goal

Give contributors and reviewers a clear result for the latest changes in each
eligible pull request (PR). Require the full Angular test suite and production build to pass on
GitHub Actions using the [project commands](../../README.md).

## Branch scope

Only PRs from a source branch matching `feat/*` into `master` qualify.
The wildcard matches one nonempty path segment. Include draft PRs. Match branch names independently of the PR title.

| Source | Target | Validation required |
| --- | --- | --- |
| `feat/notes` | `master` | Yes |
| `feat/notes` | `develop` | No |
| `feat/notes/editor` | `master` | No |
| `fix/typo` | `master` | No |

## Out of scope

Deployment is out of scope. This change adds no learner-facing behavior, UI or accessibility changes.
The [product scope](../product.md), [page architecture](../architecture.md)
and [coding conventions](../../AGENTS.md) remain unchanged.

## Acceptance criteria

- AC-1 — Opening or reopening an eligible PR, pushing a new commit to it,
  or retargeting a qualifying source branch to `master`
  starts validation for the latest revision. A push without an open PR does
  not start this check.
- AC-2 — Each eligible run installs locked dependencies with `npm ci` and runs
  `npm test -- --watch=false` once, without filtering by changed files. After the tests
  pass, run the production build with `npm run build`.
- AC-3 — Reviewers can see the result on the PR and open the run logs.
  An installation error, test compilation error, failing test or build error fails the
  check and identifies the failing step.
- AC-4 — A new revision gets its own result. A previous success cannot satisfy
  the check for a later revision, and a fix can clear a previous failure.
- AC-5 — GitHub blocks merging an eligible PR until both tests and the
  production build pass for the latest revision. Missing, pending, cancelled,
  skipped or failed validation cannot satisfy this requirement. Other merge
  requirements remain in effect.
- AC-6 — PRs outside the branch scope incur no test or build runs from this
  pipeline and remain unaffected by its merge requirement.

## Open questions

None.

## Implementation plan

- [x] Confirm the branch and merge rules and document matching examples.
- [x] Configure PR validation and expose results to reviewers.
- [ ] Configure merge enforcement on `master` and verify the source branch exception.
- [ ] Exercise the cases below and record links to the runs.

## Verification

| Criterion | Test path or manual steps | Result |
| --- | --- | --- |
| AC-1 | Open, update and reopen a matching PR. Retarget a feature PR from `develop` to `master`. Compare with a nonmatching PR and a push without a PR. | Pending |
| AC-2 | Compare the run log with a clean local install and full test run and production build at the same revision. | Pending |
| AC-3 | In separate trial revisions, break dependency installation, test compilation, an assertion and the production build. Inspect each failure on the PR. | Pending |
| AC-4 | Push passing, failing and corrected revisions to the same PR. Verify the displayed result follows the latest revision. | Pending |
| AC-5 | Check merge eligibility before validation, during a run, after cancellation, skipped validation, test failure and build failure, then after both checks pass. | Pending |
| AC-6 | Verify all excluded examples above run no tests or builds and have no merge blocker from this pipeline. | Pending |

### Local verification

- AC-1, AC-6 — actionlint 1.7.9 passed. Executed the workflow scope step
  with six source names including nested, empty and uppercase variants.
  Only `feat/notes` and `feat/a-1` qualified. Checked the target filter.
- AC-2 — A clean copy of the workspace passed `npm ci --offline --no-audit --no-fund`,
  `npm test -- --watch=false` (2 tests) and `npm run build` on Node 24.22.1.
- AC-3, AC-5 — Executed the final step with all 16 pairs of success, failure,
  skipped and cancelled test/build outcomes. Only two successes passed.
  The ruleset context matches the workflow job name.

Follow the [activation steps](../../README.md#enable-merge-enforcement-once)
after publishing the workflow. The checks in the table require live GitHub PRs.
