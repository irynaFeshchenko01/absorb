# Angular architecture

Status — Done

## Goal

Organize future features by page. Each page combines its own components with
shared UI without depending on another page’s private components.

## Out of scope

Existing files retain their names and locations. This convention does not
create features, empty directories or automated import checks.

## Placement and dependencies

| Responsibility | Location |
| --- | --- |
| Page component and page-owned code | `src/app/pages/<page-name>/` |
| Child components specific to that page | `src/app/pages/<page-name>/components/` |
| Reusable UI | `src/app/shared/components/` |
| Application-wide singleton services | `src/app/core/services/` |

Give each page a separate kebab-case directory directly under `pages/`.
Lazy-load the standalone page component from that directory. Keep page-specific
services and state there. Create directories as needed. Register application-wide singletons
at the application root.

Before creating any component, search `src/app/shared/components/` if it exists.
Check candidate templates, inputs, outputs and tests. Reuse a suitable component.
Keep page-specific behavior in the page. Pass data to shared components through
inputs and handle their outputs in the page.

For example, the study page can compose a local study card and a shared action
button. The library page can use the same button alongside its own local list.
If both pages need the card, extract the reusable UI into shared components
before using it on the second page.

Pages may import shared components. Shared components must never depend on
pages, even indirectly through a re-export, service or type-only import.
For example, a shared list can accept display labels and emit a selected ID.
The page translates between those values and its own models.

## Component generation

Run the workspace generator from the repository root with the destination
and a bare component name. Use `--flat` for the page itself to keep it at the page root.

```sh
npx ng generate component pages/study/study-page --flat
npx ng generate component shared/components/action-button
npx ng generate component pages/study/components/study-card
```

Use standalone components and SCSS. Angular defaults to standalone in this
project. Omit `standalone: true`. Follow [the component naming convention](001-app-shell/spec.md#acceptance-criteria)
for generated and handwritten files. For [shared UI](003-shared-components/spec.md#angular-boundaries),
`action-button` generates `action-button/action-button.component.ts`,
`ActionButtonComponent` and `app-action-button`. Page components retain
their existing naming convention. For example, `study-card` exports
`StudyCardCustomComponent` and uses these filenames when present.

- `study-card-custom.component.ts`
- `study-card-custom.component.html`
- `study-card-custom.component.scss`
- `study-card-custom.component.spec.ts`

## Acceptance criteria

- AC-1 — Each page has its own directory under `pages/`. The page component
  sits at its root and local children live in `components/`. Application-wide
  singletons live in `core/services/`.
- AC-2 — Before adding UI, the developer checks shared components for reuse.
  Pages can combine local and shared components. No page imports another
  page’s private components. No shared component depends on feature code.
- AC-3 — New components are standalone, use SCSS and follow the project file
  and class naming convention.

## Open questions

None.

## Implementation plan

- [x] Document placement, reuse and dependencies in the project instructions.
- [x] Verify all three example paths without writing application files.

## Verification

For each future feature, review the changed paths, shared UI candidates,
imports, injected dependencies and component metadata against AC-1 through
AC-3. Record the results in that feature's spec.

| Criterion | Convention check | Result |
| --- | --- | --- |
| AC-1, AC-2 | Compare the placement and dependency rules with AGENTS.md | Passed |
| AC-1, AC-3 | Run all three generation examples with `--dry-run` and check paths and filenames | Passed |

Both unit tests passed and the production build succeeded.
