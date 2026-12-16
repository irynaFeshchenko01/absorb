# 003 — Shared Angular components

Status — Implemented, visual and manual verification pending

## Goal

Give every Absorb page the same accessible controls, learning views and
feedback at three sizes. Learners can use them in English and Ukrainian
on mobile, tablet and desktop.

The visual reference is [Absorb · Components in Figma](https://www.figma.com/design/ya680k76GrHWggr1Sew7Hd/Untitled?node-id=5-2352).
Follow the [product specification](../product.md), [architecture](../architecture.md)
and [coding conventions](../../AGENTS.md).

## Component inventory

Each row describes reusable behavior. Render related Figma states through
one component where they share behavior. Labels, values, icons, available
actions and selection come from the host. The examples below use the
English sample data from Figma.

| Figma reference | Shared component and behavior |
| --- | --- |
| Button / Primary, Secondary | [`button`](../../src/app/shared/components/button/button.component.spec.ts) supports both emphasis levels, optional icon and disabled state. Emit one action per activation. |
| Web navigation / Home, Library, Add material, Study, Mind map, Review, Quiz, Appearance | [`web-navigation`](../../src/app/shared/components/web-navigation/web-navigation.component.spec.ts) renders supplied destinations in order. Show the current destination for each of the eight examples and expose it to assistive technology. |
| Navigation / Mobile | [`mobile-navigation`](../../src/app/shared/components/mobile-navigation/mobile-navigation.component.spec.ts) presents compact destinations using the same item and current-selection contract. Both navigation layouts report the chosen destination to the host. |
| Field / Text, Focused, Search | [`text-field`](../../src/app/shared/components/text-field/text-field.component.spec.ts) supports text and search, label, placeholder, current value and validation feedback. Focus styling follows actual focus. |
| Field / Dropdown | [`dropdown`](../../src/app/shared/components/dropdown/dropdown.component.spec.ts) exposes labelled options, selected value and change events. Closing without selection preserves the value. |
| Checkbox / Empty, Checked | [`checkbox`](../../src/app/shared/components/checkbox/checkbox.component.spec.ts) toggles its labelled boolean value. |
| Control / Toggle row | [`toggle-row`](../../src/app/shared/components/toggle-row/toggle-row.component.spec.ts) pairs a labelled switch with its setting description and reports changes. |
| Control / Segments | [`segmented-control`](../../src/app/shared/components/segmented-control/segmented-control.component.spec.ts) selects one supplied option and identifies the current choice. |
| Control / Slider | [`slider`](../../src/app/shared/components/slider/slider.component.spec.ts) displays its value and respects the supplied minimum, maximum and step for keyboard and pointer input. |
| Control / Palette | [`palette-picker`](../../src/app/shared/components/palette-picker/palette-picker.component.spec.ts) shows named swatch groups and reports the chosen palette. |
| Control / Excluded colors | [`excluded-colors`](../../src/app/shared/components/excluded-colors/excluded-colors.component.spec.ts) supports multiple named colors and reports the updated exclusions independently of the active palette. |
| Card / Key idea | [`key-idea-card`](../../src/app/shared/components/key-idea-card/key-idea-card.component.spec.ts) presents the supplied idea and supporting explanation. |
| Card / Review | [`review-card`](../../src/app/shared/components/review-card/review-card.component.spec.ts) presents review content and reports the requested review action. |
| Learning / Material | [`material-card`](../../src/app/shared/components/material-card/material-card.component.spec.ts) shows title, metadata and progress. Report the selected material identifier. |
| Flashcard / Question, Answer | [`flashcard`](../../src/app/shared/components/flashcard/flashcard.component.spec.ts) shows the question first, supports reveal and exposes only the visible side to assistive technology. Reset when the card changes. |
| Quiz / Default, Selected, Correct, Retry | [`quiz-option`](../../src/app/shared/components/quiz-option/quiz-option.component.spec.ts) reports an answer choice and displays the host's evaluation with text or symbols as well as color. |
| Diagram / Concept | [`concept-node`](../../src/app/shared/components/concept-node/concept-node.component.spec.ts) shows a concept label and reports which concept to explore. |
| Review / Difficulty | [`review-difficulty`](../../src/app/shared/components/review-difficulty/review-difficulty.component.spec.ts) offers Again, Hard, Good and Easy. Report one rating per choice and reflect the supplied selection. |
| Source / Upload | [`source-upload`](../../src/app/shared/components/source-upload/source-upload.component.spec.ts) opens a file chooser for PDF, PNG and JPEG. Report the selected file, leave cancellation unchanged and surface unsupported types accessibly. |
| Feedback / Progress | [`step-progress`](../../src/app/shared/components/step-progress/step-progress.component.spec.ts) displays current and total steps with matching segmented progress and an accessible value. |
| Feedback / Saved | [`saved-notice`](../../src/app/shared/components/saved-notice/saved-notice.component.spec.ts) announces successful saving and provides an accessible dismiss action. |
| Feedback / Upload error | [`upload-error`](../../src/app/shared/components/upload-error/upload-error.component.spec.ts) announces the problem, shows recovery guidance and reports retry requests. |
| Feedback / Empty library | [`empty-state`](../../src/app/shared/components/empty-state/empty-state.component.spec.ts) displays a title, guidance and an action such as Add material. |
| Dialog / Discard edits | [`confirmation-dialog`](../../src/app/shared/components/confirmation-dialog/confirmation-dialog.component.spec.ts) displays supplied consequences and distinct Keep editing and Discard actions. Escape cancels. |

### Palette management

Include all six complete panels from the palette management frame. They
must work in isolation as well as together. Compose them from the controls
above and reusable named swatches, palette rows and color rows. Give each
swatch an accessible name and a visible selection or exclusion indicator.

| Figma panel | Shared component and interaction |
| --- | --- |
| My palettes | [`palette-list`](../../src/app/shared/components/palette-list/palette-list.component.spec.ts) shows palette previews and the active indicator. Report Apply, Edit, Delete or Create with the relevant ID where applicable. |
| Create a palette | [`palette-create`](../../src/app/shared/components/palette-create/palette-create.component.spec.ts) collects a name and colors. Show Add color, Cancel and Save palette. |
| Edit Bloom | [`palette-edit`](../../src/app/shared/components/palette-edit/palette-edit.component.spec.ts) presents the supplied palette and named colors. Offer Add color, Remove, Cancel and Save changes. |
| Add a color | [`color-picker`](../../src/app/shared/components/color-picker/color-picker.component.spec.ts) lets the learner choose a base color, then a shade. Mark both selections and return the chosen shade only on confirmation. |
| Remove this color? | [`color-removal-dialog`](../../src/app/shared/components/color-removal-dialog/color-removal-dialog.component.spec.ts) identifies the swatch and color name. Confirm removal from the draft or cancel without changes. |
| Delete Bloom? | [`palette-deletion-dialog`](../../src/app/shared/components/palette-deletion-dialog/palette-deletion-dialog.component.spec.ts) names the palette, warns that deletion is permanent and, when active, identifies the supplied fallback and explains that exclusions remain unchanged. |

Create and edit share a draft editor. Adding or removing a color changes only
the draft. Save emits the draft once. Cancel preserves the original palette.
Show host-provided validation and save errors without losing edits. Keep
persistence, fallback selection and palette policy in the host.

## Dimensions and visual behavior

- Every component and panel accepts `small`, `medium` and `large`. Default to
  `medium` and use the corresponding Figma example as its visual reference.
  These are design presets independent of viewport width.
- Use shared SCSS sizing values for padding, gaps, icon dimensions and
  minimum control heights. Small is more compact and large more spacious.
  Preserve readable text and usable targets at every size. Composed panels
  pass the selected size to their children unless explicitly overridden.
- Allow content-sized controls to shrink or wrap within their container.
  Fields, cards and panels adapt to available width. Button groups may wrap
  or stack in reading order. Dialogs stay within the viewport and allow
  scrolling to all actions. Height grows with translated or enlarged text.
- Changing size or container width preserves focus, draft values, selection
  and feedback. Preserve Figma typography, surface colors, radii, icons and
  state distinctions subject to WCAG AA. Respect reduced motion.

## Angular boundaries

Check `src/app/shared/components/` before adding each component. No shared
components existed at inventory time. Place each new standalone component
there using the workspace generator and SCSS. Use the bare kebab-case folder
name and append only `Component` to the PascalCase class name. For example, `quiz-option`
uses selector `app-quiz-option`, class `QuizOptionComponent` and `quiz-option.component`
with `.ts`, `.html`, `.scss` and `.spec.ts` extensions.

Use typed signal inputs and outputs, `model()` for two-way values and
computed state for derived display. Keep page imports, page-specific types,
routing decisions and business services out of shared UI. Provide localized
visible and accessible labels through the host. Use the same components
for different content, languages, sizes and visual presets.

## Out of scope

Page assembly, routing, file transfer, scoring, scheduling, AI generation,
storage and deploying new product flows. The icon review board and archived
duplicate masters are design references. Reuse artwork needed by the UI
without reproducing the review board as a screen.

## Tests for every component

Each shared component, including each palette panel and any reusable child
component, must have its own colocated `<component-name>.component.spec.ts`.
Test every documented behavior through rendered output and public interactions.
Reference the relevant acceptance criterion IDs in the tests.

For each component, cover all applicable cases:

- Default and updated inputs, every variant and state, all three sizes and
  the default size, and English and Ukrainian labels.
- State transitions, keyboard and pointer actions, emitted values and event
  counts, including actions that must emit nothing.
- Empty data, boundary values, disabled states, validation errors, cancellation
  and recovery wherever the component supports them.
- Accessible names, roles, values, focus behavior and state announcements.
  Verify layout, touch and accessibility in a browser where required.

A creation-only test, a snapshot alone or coverage through a parent component
is insufficient. Keep cross-component integration tests in addition to each
component's own suite.

## Acceptance criteria

- AC-1 — Every inventory example and all six palette panels render in isolation
  under shared components. Each named variant matches its Figma reference.
- AC-2 — Each component renders at all three sizes. Omitting size gives medium.
  Resizing preserves interaction state and keeps content and actions reachable.
- AC-3 — Keyboard, touch and pointer interactions produce the documented value
  or action once. Disabled controls emit nothing. Cancelling a choice preserves
  the previous value. Errors include recovery guidance.
- AC-4 — A host can compose the six panels to create, edit, apply and request
  deletion of a palette. Cancelling edits or a confirmation preserves committed
  data. Removing a draft color takes effect on save. Exclusions remain independent.
- AC-5 — English and Ukrainian content remains readable without overlap,
  clipped labels or unintended horizontal scrolling at 320, 768 and 1440 CSS
  pixels, in narrower parent containers and at 200% text size.
- AC-6 — All variants pass axe and WCAG AA checks. Focus is visible and
  logical. Dialogs receive and contain focus, cancel safely on Escape and
  restore focus on close. Errors, feedback and state changes are accessible
  without relying on color. Hidden layouts have no focusable duplicates.
- AC-7 — Shared components follow the naming, standalone, SCSS and dependency
  rules above and can be consumed without importing a page.
- AC-8 — Every shared component has a complete, passing suite covering the
  applicable cases above. No required case is skipped, pending or left as a
  placeholder. Record the test path and any browser checks for each component
  before marking it complete.

## Open questions

None. The three presets, responsive widths and complete palette panels are
confirmed. Medium as the default is a project design choice. Exact spacing
and size values for the two additional presets require visual comparison
during implementation.

## Implementation plan

- [ ] Recheck shared UI and record reference dimensions and size values.
- [x] Write criterion-linked tests for each component before implementing its behavior.
- [x] Build reusable controls, learning components, feedback and dialogs.
- [x] Compose and test the six palette panels with an isolated host.
- [ ] Complete the verification matrix and record evidence.

## Verification

| Criterion | Test path or manual steps | Result |
| --- | --- | --- |
| AC-1 | Compare each isolated variant against the linked Figma page, including all active navigation states and palette panels. | Inventory complete. Exact visual comparison pending. |
| AC-2 | Exercise each size and the default in component specs. Resize while editing and compare dimensions, focus and values. | Passed for presets and sampled resize interactions. |
| AC-3 | In colocated component tests check event counts, disabled states, cancelled input, invalid files, retry and dismissal. Repeat with keyboard and touch. | Unit tests passed. Keyboard and touch sampled in Chromium. |
| AC-4 | Test the palette sequence with draft changes, cancellation, save failure, retry and deletion of active and inactive palettes. | Passed in panel suites and the palette list integration host. |
| AC-5 | Render both languages at each size and listed width with long labels, constrained parents and enlarged text. | Automated overflow checks passed. Visual review pending. |
| AC-6 | Run axe on each state and manually check keyboard order, dialog focus, announcements, contrast and reduced motion. | No axe violations in sampled states. Manual review pending. |
| AC-7 | Inspect dependencies and generated names. Run `npm test -- --watch=false` and `npm run build`. | Passed. |
| AC-8 | Match each component to its own test file. Check every documented behavior against named tests, record browser evidence and confirm all suites pass without skipped or pending cases. | All 30 suites passed. Browser coverage is partial. |

### Implementation evidence

Each inventory name links to its colocated suite. The shared
[test harness](../../src/app/shared/components/component-harness.ts) exercises
the default, updated labels, language and all three sizes in each suite.
The palette list suite also mounts a host that composes all six panels.

- `npm test -- --watch=false` passed 117 tests in 31 files, including two
  app shell tests. No tests were skipped.
- `npm run build` passed. A separate temporary Angular host also built
  with all 30 shared components in production mode. No demo route was added.
- A temporary Chromium host used axe-core 4.11.4 with reduced motion,
  both languages and all sizes. It included controls, feedback, palette
  editing and each dialog. No violations were reported in those states.
  At 320, 768 and 1440 CSS pixels and 100% and 200% root font sizes,
  the checks found no unintended horizontal overflow. Input focus and
  checkbox state persisted while resizing. Touch selection, Space on
  a switch, dialog tabbing and Escape were exercised. Cancelling removal
  restored focus to Remove. Confirming moved focus to Add color.
- The [shared styles](../../src/app/shared/components/_control.scss) use
  minimum control heights of 2.25, 2.625 and 3.125 rem for small, medium
  and large. These values are implementation choices. The Figma connector
  reached its plan limit, so exact dimensions, artwork and visual parity
  across all variants remain unverified. Compare against the original
  canvas and check screen reader output and remaining interaction states
  before marking this specification Done.
