# 001 — Empty app shell

Status — Done

## Goal

Give developers a working Angular entry point for future routes and use SCSS for global and component styles.

## Out of scope

Feature pages, navigation and application data.

## Acceptance criteria

- AC-1 — Given no configured routes, when the root component renders,
  then it contains a router outlet and displays no text.
- AC-2 — The Angular build uses `src/styles.scss` and the root component
  references `src/app/app.scss`. The production build succeeds.
- AC-3 — Generating a component without a style flag produces an SCSS stylesheet.
- AC-4 — Outside `src/app/shared/components/`, use a kebab-case base name followed by
  `-custom.component.ts`, `-custom.component.html`, `-custom.component.scss` and
  `-custom.component.spec.ts`. Use the PascalCase base plus `CustomComponent`
  for the class. Both `ng generate component` and `ng g c` accept a bare name.
  Shared UI follows [spec 003](../003-shared-components/spec.md#angular-boundaries).

## Open questions

None.

## Implementation plan

- [x] Configure standalone Angular with an empty route list.
- [x] Replace the welcome page and its test with the empty shell and its check.
- [x] Rename the global and root stylesheets and update their references.
- [x] Set the component schematic default to SCSS in `angular.json`.
- [x] Update the README and rerun the checks below.
- [x] Configure and verify component naming for new components.

## Verification

| Criterion | Check | Result |
| --- | --- | --- |
| AC-1 | [Root component test](../../src/app/app.spec.ts) | Passed — `npm test -- --watch=false` ran 2 tests, both passed |
| AC-2 | Inspect stylesheet references and run `npm run build` | Passed — both SCSS references verified and production build succeeded |
| AC-3 | Run `npx ng generate component style-check --dry-run` and confirm a `.scss` file is listed | Passed — listed `style-check-custom.component.scss` |
| AC-4 | Generate `study-card` in a temporary workspace and inspect files, references and class. Check the shorthand with a dry run. | Passed — all four filenames, template and style paths, test import and `StudyCardCustomComponent` matched |
