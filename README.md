# absorb
A standalone Angular application with client-side routing and SCSS for global and component styles. New components use SCSS by default.

## Local development

Run `npm ci` from this directory, then `npm start` to serve the app at
http://localhost:4200. The initial page is intentionally blank.

## Formatting

Run `npm run format` to format TypeScript, SCSS and HTML under `src/`.
Run `npm run format:check` to check the same files without changing them.
Prettier uses the Angular parser for HTML templates.

## New components

For shared UI, `npx ng g c shared/components/action-button` creates
`ActionButtonComponent` with selector `app-action-button` and file base
`action-button.component`.

For a page-specific component, run `npx ng g c pages/study/components/study-card`.
The workspace generator creates `StudyCardCustomComponent` and uses
`study-card-custom.component` as the base for the TypeScript, HTML, SCSS and
`.spec.ts` files. Use the same convention for manually created components.

## Spec-driven development

1. **Define the behavior.** For a new feature, copy [the template](specs/template.md)
   to `specs/NNN-short-name/spec.md` using the next available number. For a change
   to an existing feature, update its spec first.
2. **Resolve scope.** Write observable acceptance criteria with stable IDs.
   Include relevant error and accessibility cases. Resolve questions that affect
   behavior before coding and mark the spec Ready.
3. **Implement and test.** Plan small tasks. Add a failing test for each new
   behavior where practical, then implement it. Reference the criterion ID in
   the test and record the test path or manual check in the spec.
4. **Verify.** Run `npm test -- --watch=false` and `npm run build`. Complete any
   manual checks and record the results. Mark the spec Done only when all
   criteria pass. Keep spec, tests and code in the same change.

See [the initial app shell](specs/001-app-shell/spec.md) for an example.

## Pull request checks

[Feature PR validation](.github/workflows/pull-request-checks.yml) runs for PRs
into `master`, including drafts. For a branch such as `feat/notes`, it runs
`npm ci`, `npm test -- --watch=false` and `npm run build` in order. The
`feat/*` pattern matches one nonempty segment. Other sources complete the
scope check without installing dependencies, testing or building. Edits to
the PR also trigger evaluation so retargeting to `master` is covered.

### Enable merge enforcement once

GitHub does not apply [the ruleset file](.github/rulesets/master-pr-checks.json)
automatically. After the workflow is on `master` and the check has run, a
repository administrator can import the JSON under **Settings → Rules →
Rulesets → New ruleset → Import a ruleset**. Verify the target is `master`
and the required GitHub Actions check is `Feature PR validation`. Save
alongside existing rules. Reopen older PRs to populate missing checks.

The rule also restricts direct updates to `master` without the required status.
Verify merge behavior using the [PR check scenarios](specs/002-pull-request-checks/spec.md).
