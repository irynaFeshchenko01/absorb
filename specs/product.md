# Absorb — Product specification

*Learn in a way that feels right for you.*

Status — Draft

## 1. Product vision

Absorb is a personalized AI learning app for people who find it hard to concentrate, remember large amounts of information, or work through dense text.

Learners choose what they want to study. Absorb turns complex information into clear visual notes, interactive diagrams, and short learning sessions tailored to how each person prefers to take in information.

## 2. Target audience

- People with ADHD
- People with sensory sensitivities
- Students
- People who prefer visual explanations
- People with dyslexia
- Professionals who regularly learn new skills
- People who save screenshots, articles, and documents to read later

## 3. Product principles

- Minimize cognitive load.
- Let learners personalize the visual environment.
- Give each screen one primary action.
- Keep game elements optional.
- Never penalize learners for missing a day.
- Let learners resume where they left off.
- Give learners control over colors, content, and difficulty.
- Avoid unnecessary notifications.

## 4. MVP scope

### Platform

Absorb is a responsive web application for desktop, tablet, and mobile browsers.

### Languages

The interface and AI-generated learning materials support English and Ukrainian.

### Content input

Learners can add material in four ways.

- Paste text.
- Upload a PDF document.
- Upload a screenshot or photo.
- Paste a link to an article or web page.

### AI-generated learning formats

The full MVP supports six formats based on the learner’s material.

- **Visual notes** organize key ideas into a structured summary.
- **Interactive mind maps** show connections between concepts.
- **Flashcards** pair questions with answers for recall practice.
- **Quizzes** let learners check their understanding.
- **Diagrams** illustrate processes and sequences with flowcharts, timelines, and other visuals.
- **Simplified explanations** describe complex ideas in plain language.

Micro-lessons and audio summaries are outside the MVP.

### Learning flow

1. The learner adds source material.
2. Absorb presents the formats available in the current release and waits for the learner to choose one.
3. If the learner selects visual notes, they choose a visual template before generation.
4. Absorb generates and displays only the selected format.

### Phase 1 visual note templates

Learners choose one of six templates before generating visual notes. Templates define the layout and illustration style. Visual presets control display preferences such as colors and contrast.

| Template | Layout and style |
| --- | --- |
| Digital Notebook | Handwritten-style headings, highlights, and a paper-like background |
| Minimal | Clean typography, generous spacing, and few distractions |
| Infographic | Illustrations, icons, and arrows that show relationships |
| Color Blocks | Color-coded cards for definitions, examples, and key facts |
| Cornell Notes | Separate areas for key questions, detailed notes, and a summary |
| Sketch Notes | Hand-drawn illustrations, doodles, and visual metaphors |

### Phase 1 mind map styles

Learners can choose from six built-in styles or use Custom to choose node and branch colors.

| Style | Appearance and structure |
| --- | --- |
| Radial | Branches spread outward from a central idea. |
| Tree | A hierarchy runs from top to bottom. |
| Organic | Curved, colorful branches have a hand-drawn appearance. |
| Concept Map | Labeled connections explain how concepts relate. |
| Bubble Map | Rounded bubbles group related topics. |
| Flowchart | Directional arrows connect steps in sequence. |
| Custom | Phase 1 customization is limited to node and branch colors. |

### Phase 1 mind map interactions

- Learners can zoom in and out of a generated map.
- Selecting a node reveals a detailed explanation of its concept. The explanation opens in a side panel on desktop and a bottom sheet on mobile.

### Personalization

Learners can independently choose:

- Colors for visual notes
- Highlight colors for keywords and important concepts
- The visual style of mind maps

Learners can also apply a sensory-friendly preset that adjusts several display settings at once.

#### Visual presets

| Preset | Appearance or behavior |
| --- | --- |
| Calm | Soft pastels, muted backgrounds, and gentle highlights |
| Focus | Minimal colors, reduced visual noise, and a clear hierarchy |
| Dark | Dark backgrounds with subtle accents |
| Paper | Warm cream backgrounds with a notebook look |
| High Contrast | Strong text contrast and clearly distinguishable elements |
| Colorful | Vibrant colors that distinguish concepts |
| Custom | Learners create and save their own visual presets |

### Saved learning materials

- **Search** — Learners can search across saved content.
- **Resume** — Learners can reopen a material and continue where they stopped.
- **Archive** — Learners can move completed materials out of their active collection without deleting them.

### Optional gamification

- Learners can earn experience points (XP) for completing learning activities.
- Learners can unlock achievements and badges.

Learners can use all learning formats without participating in gamification. Missing a day never costs XP, achievements, or badges.

### Accounts and synchronization

Learners can start using Absorb as guests without signing up. They can create an account later to synchronize their learning data and progress across devices.

### Working with generated material

- Learners can select a concept and ask AI to simplify it or explain it in more detail.
- Learners can choose another learning format from the same source without submitting it again.
- Learners can ask AI follow-up questions about the material.

## 5. MVP success criteria

The table pairs the five agreed outcomes with proposed ways to evaluate them in a pilot.

| Learner outcome | Proposed evaluation |
| --- | --- |
| Understand complex information more easily | Ask learners to explain a difficult concept in their own words and rate how easy it was to understand. |
| Remember more of what they learn | Check recall a few days later without showing the notes. |
| Feel less overwhelmed | Ask learners to rate how overwhelmed they feel before and after a session. |
| Finish material they previously abandoned | Invite learners to bring an unfinished item and follow up on whether they finished it. |
| Enjoy learning more | Ask learners to compare their enjoyment with their usual study experience. |

For comprehension and recall, compare results with similar material studied using the learner’s usual method. Numerical targets remain open.

## 6. Monetization

Absorb will be free to use during MVP validation. The long-term pricing model will be decided after validation.

## 7. Phased MVP strategy

Deliver the full scope in Section 4 through independently testable releases. Review pilot feedback against Section 5 after each release.

### Proposed release sequence

Phase 1 supports pasted text, PDF uploads, and screenshots as inputs for visual notes and interactive mind maps. Phase 1 includes all six visual note templates, six built-in mind map styles, and a custom mind map option. The remaining release details are proposed. Each release builds on the previous one. All releases support guest access, responsive layouts, English and Ukrainian, and free use during validation.

| Release | What learners can do | Pilot check |
| --- | --- | --- |
| 1. Understand a passage | Paste text or upload a PDF or screenshot. Choose a visual note template or mind map style, adjust note and highlight colors, use Calm or Focus, and generate the other format from the same source. | Can learners explain the main idea from their notes and use the map to describe how two concepts relate? Ask how overwhelmed they felt before and after. |
| 2. Return to unfinished material | Add photos and web links. Save, search, resume, and archive material on the same device. | Can learners return to an unfinished item, finish it, and archive it? |
| 3. Explore connections | Generate simplified explanations and diagrams, simplify or expand a concept, and ask follow-up questions. Add Dark, Paper, High Contrast, Colorful, and saved Custom presets. | Can learners explain a relationship between two concepts using a visual they customized? |
| 4. Practice recall | Generate flashcards and quizzes. Optionally earn XP, achievements, and badges. | Check recall after a few days and ask about enjoyment. Verify that practice works with rewards disabled. |
| 5. Continue across devices | Create an optional account and sync learning data and progress. | Can a guest register and resume the same item on another device without losing progress? |

## 8. Open decisions

- AI sources — Decide later whether AI may supplement the learner’s material with outside knowledge and how to identify it.
