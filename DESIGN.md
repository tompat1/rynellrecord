# Recorder — Design Makeover & Agent Execution Contract

Version: 2.0 · 28 November 2026  
Owner: Thomas Rynell  
Product: Recorder · brand family: Picker / Rynell  
Purpose: implement the supplied Recorder design system in the existing application while preserving its audio, project and composition functionality.

## 0. Brand Refresh · v2 (Authoritative Brand Masters)

> Source package archived in `design/brand-v2/` (`DESIGN.md`, `Recorder-Brand-Guide-v2.pdf`, `Recorder-Brand-Guide-v2.png`, `tokens.css`, `tokens.json`) and deployed in `public/assets/`.

- **Master logos**: `public/assets/recorder-logo-dark.svg` (light/cream surfaces) and `public/assets/recorder-logo-light.svg` (espresso/dark surfaces) are the authoritative masters with outlined lettering. Do not substitute a font, stretch the logo, or redraw the `R`; preserve the intentionally clipped baseline of the supplied `R` and leave at least one play-triangle width of clear space.
- **Reusable marks & waveforms**: Four isolated `R` marks (`recorder-mark-*.svg`), four app icon colorways (`app-icon-*.svg` + PNG sizes), root favicons (`public/favicon.ico`, `public/favicon.svg`), and three decorative waveform treatments (`recorder-waveform-dark.svg`, `recorder-waveform-light.svg`, `recorder-waveform-mono.svg` + lockups). Keep the orange highlighted waveform box and both selection handles visible together.
- **Official v2 palette (`design/brand-v2/tokens.css` & `tokens.json`)**:
  - Espresso: `#281B16` (`--recorder-espresso`)
  - Cream: `#F5EBDC` (`--recorder-cream`)
  - Studio orange: `#FF742E` (`--recorder-orange`)
  - Muted teal: `#91BDB5` (`--recorder-teal`)
- **Merch execution**: Use supplied SVG masters for print/embroidery production artwork; product photographs in `public/merch/*.webp` (55 v2 colorways across 14 products) are visual previews.

> **Agent instruction:** Read this document fully, inspect the actual repository, then execute the makeover in verified increments. Use the supplied design assets as references and preserve working application services. Do not replace the production app with the demonstration prototype. Finish with a working, reviewed change and an evidence-based handoff.

## 1. What this document authorizes and what it describes

This file is an implementation brief for the agent assigned to the makeover. Creating this document has not changed the live website or connected the prototype to audio services.

When asked to implement this brief:

- Proceed with repository inspection, reversible source changes, local builds, tests and previews within the assigned workspace. Resolve routine styling and component decisions without repeated confirmation.
- Respect repository instructions, existing user changes, established architecture and the current task’s permissions. This file does not override system instructions or grant external-account access.
- Do not infer authorization to deploy, merge, replace a database, delete user projects, publish private files, upload audio to a provider or spend provider credits. Follow the current task’s explicit authorization for these actions. Finish the local implementation and reviewable evidence before requesting a consequential final action.
- Do not require multiple agents. If the current user or repository instructions authorize delegation, assign disjoint component areas and keep tokens, schemas and integration under one owner.
- Ask only for a genuine blocker: missing repository/assets, unavailable required credentials, an irreversible migration, or a product conflict that cannot be resolved from code and this brief. Continue independent work while blocked.

## 2. Start here: source package and prototype

The supplied package is **Recorder-Design-System-v1.zip**.

Persistent package link: [Recorder design system](https://chatgpt.com/library?file_id=libfile_3e3d732c6e688191a2c7b6965f7a17ae&account_id=personal).

Unzip it. It contains a `recorder-design/` directory. The interactive prototype is **`recorder-design/index.html`**. Keep `app.js`, `styles/` and `assets/` next to that file; downloading only `index.html` is insufficient.

For a stable local preview origin, run this from the extracted directory:

```sh
cd recorder-design
python3 -m http.server 8080
```

Then open `http://localhost:8080/`. This serves only the demonstration package. Discover and use the real application's own development command separately.

Place this `DESIGN.md` in the actual repository root. The package can live under `design/reference/recorder-design/` or another documented reference directory. Copy deployable assets into the framework’s actual public-asset location; do not ship all reference documents and mockups in the application bundle.

### Read these references in order

1. This `DESIGN.md`.
2. `docs/brand-guide.html` or `docs/Recorder-Brand-Guide.pdf`.
3. `styles/tokens.json`, `styles/tokens.css`, `styles/recorder.css`.
4. The desktop and mobile mockups for the flow being implemented.
5. `docs/IMPLEMENTATION.md`, `docs/states.html`, `docs/QA.md`.
6. The existing app’s routes, components, project schema, audio services and tests.

### Source-of-truth rules

| Question | Authority |
| --- | --- |
| What must continue working? | Existing application behavior and persisted data, plus the preservation matrix below. |
| What should the redesign look like? | The supplied brand system and mockups, refined as needed for accessibility and real data. |
| What are the exact semantic colors? | Token values in this document and the supplied token files. |
| How should audio capture, storage and rendering work? | Existing services and verified provider contracts; never the prototype stubs. |
| Does a screenshot prove a feature works? | No. Verify the behavior with the real application. |
| What if mockup and prototype differ? | Preserve visual hierarchy and functionality. Resolve layout details in the browser and record the decision. |
| What if an advanced feature is absent from a mockup? | Preserve it in the appropriate view or disclosure. Omission is not permission to remove it. |

The SVG/PNG mockups are editable design specifications, **not browser screenshots**. The prototype and mockups are not pixel-identical. No production browser-validation claim is inherited from this package.

## 3. Product intent and visual direction

Recorder helps a user **capture a sound, identify a meaningful fragment, study its character, and use that understanding to direct an original composition**.

Brand line: **Keep the passing sound.**  
Functional signature: **Capture. Study. Create.**

The visual direction is a warm, precise audio workspace:

- Cream canvas and paper surfaces.
- Espresso studio panels for waveform, transport and arrangement.
- Orange R/play identity, primary actions and selected audio regions.
- Muted teal for supporting signal detail.
- Clear sans-serif interface typography, restrained editorial italic headings and monospaced time values.
- Compact task-oriented introductions. The waveform or primary work artifact belongs in the first useful viewport.
- Four persistent destinations: **Capture / Library / Study / Compose**.

Avoid reintroducing the old design’s oversized empty hero, lime action color, heavy offset shadows, long uninterrupted forms and tiny technical labels. Avoid adding unrelated gradients, decorative animation, unrelated stock imagery or repeated promotional cards.

## 4. Repository reconnaissance: complete before changing code

Read relevant `AGENTS.md` files and project documentation. Inspect the working tree before edits. Never reset unrelated user changes.

Discover and record:

- Framework, routing strategy, package manager, lockfile and supported runtime.
- Actual dev, build, lint, type-check and test commands from repository scripts.
- Existing CSS architecture, tokens, reusable controls and icon system.
- Capture, import, decoding, waveform, playback, analysis and render implementations.
- Project storage location, schema/versioning, save/load/new/delete paths and error behavior.
- Where provider credentials live and the established server/client boundary.
- Source URLs, original file metadata, download logic and ZIP creation.
- Existing deployment workflow and rollback mechanism; do not alter them just to redesign the UI.
- Existing tests and fixtures that protect the behaviors listed below.

Suggested read-only inspection, adapted to the repository:

```sh
git status --short
rg --files -g 'AGENTS.md' -g 'package.json' -g '*lock*' -g '*config*' -g 'README*'
rg --files -g '*.vue' -g '*.tsx' -g '*.jsx' -g '*.svelte' -g '*.html' -g '*.css' -g '*.scss'
rg -n 'MediaRecorder|getDisplayMedia|AudioContext|decodeAudioData|Eleven|localStorage|indexedDB' .
```

Scope searches to source directories when discovered. Do not print secrets or dump environment files. Do not assume the screenshot URL `record.rynell.app` identifies a repository, branch or hosting project.

Create a short execution log at `docs/recorder-makeover-progress.md` recording discovered paths, commands, baseline status and decisions. Use the repository’s equivalent location if it already has one.

## 5. Functionality preservation matrix

| Existing capability | New location | Mandatory preservation |
| --- | --- | --- |
| Prepared Landsväg source / seed | Capture source strip | Preserve the supplied source and seed; do not hardcode it as the only source if the application supports others. |
| Open music tab | Capture | Separate tab, clear next action, retain source context. |
| Output-file selection | Capture | Retain working destination selection and any download fallback. |
| Start, pause, resume, stop/finish | Capture transport | Real recording state; no double-start or duplicate finish. |
| Time, file size, format, source and levels | Capture studio | Actual values from the capture pipeline; compact placement is allowed. |
| Original AAC/audio files | Library | Preserve filenames, source metadata, audio bytes and original formats. |
| Individual downloads and download-all ZIP | Library | Keep both. Do not silently transcode originals. |
| Playback, seeking, duration, volume | Shared player / library rows | Preserve existing capabilities, one deliberate active playback source. |
| Choose library source / import file | Library and Study | Validate supported formats and decode errors without destroying the current project. |
| Select a fragment | Study | Accurate in/out timing, waveform handles, numeric input and preview playback. |
| Analysis | Study profile | Preserve measured/estimated data, provider behavior, errors and user control. |
| Save/load/new/delete projects | Project bar and project chooser | Preserve IDs, all fields, storage and existing projects; confirm destructive user actions in the UI. |
| Theme, carry-forward intent and instruments | Compose | Persist and use all settings in the generated brief. |
| Voice, singer, language and total length | Compose | Preserve dependency rules and valid ranges; avoid silently losing hidden values. |
| Arrangement presets / auto-arrange | Compose timeline toolbar | Preserve supported section types and existing auto-arrange behavior. |
| Add, move, resize, duplicate, remove blocks | Compose timeline/editor | Stable block IDs and synchronized total duration; accessible alternatives to drag. |
| Per-block instruments / carry-forward / cues / exclusions / lyrics | Block detail editor | Preserve every field, even when collapsed or missing from the prototype. |
| Composition instruction / copy / save | Brief disclosure | Generate from current valid state; retain copy and export/save behavior. |
| Local synthesis / WAV | Render bar and result panel | Working local output, progress, errors, download and accurate privacy messaging. |
| Eleven Music generation / draft | Render bar / appropriate toolbar | Preserve actual provider integration; resolve the configured model from the real code. |
| Source-use and cloud-disclosure information | Relevant upload/render step | Explain what is sent and when, without burying it in implementation terminology. |

If a feature is already broken, record it as a baseline defect. Do not claim the redesign fixed it without a verified result. If a discovered capability is not listed, add it to the preservation inventory before moving its UI.

## 6. Brand assets and usage

Paths below are relative to the extracted `recorder-design/` directory.

| Asset | Intended use |
| --- | --- |
| `assets/recorder-logo-dark.svg` | Full lockup on cream/light backgrounds. |
| `assets/recorder-logo-light.svg` | Full lockup on espresso backgrounds. |
| `assets/recorder-mark-orange.svg` | Primary standalone R/play mark. |
| `assets/recorder-mark-espresso.svg` | Dark standalone mark on light surfaces. |
| `assets/recorder-mark-cream.svg` | Light standalone mark on dark surfaces. |
| `assets/recorder-mark-{orange,espresso,cream}.png` | Raster equivalents with real alpha transparency. |
| `assets/app-icon-{dark,orange,cream}.svg` | Square icon masters; intentionally opaque backgrounds. |
| `assets/app-icon-{16,32,180,192,512,1024}.png` | Supplied dark app-icon exports. |
| `assets/favicon.svg`, `assets/favicon.ico` | Browser favicon options. |
| `assets/ui-icons.svg` | Reusable play, record, pause, stop, download, arrow, plus and waveform symbols. |
| `assets/WORDMARK-FONT-LICENSE.txt` | Retain with redistributed outlined wordmark assets. |
| `manifest.webmanifest` | Starter metadata; adapt URLs and application scope to deployment. |

The logo is a clean vector reconstruction of the prior raster concept, not a recovered original vector master. Its wordmark is outlined; no font is required to render it.

Rules:

- Preserve mark proportions and the transparent play-shaped counter.
- Clear space: at least 25% of mark height around the lockup or mark.
- Standalone mark: 20px minimum in UI; 16px favicon is the compact exception.
- Full lockup: 140px minimum width.
- Do not stretch, rotate, outline, add shadows or substitute a typed “R”.
- Use the actual SVG sprite or the existing consistent icon library in production. The prototype’s Unicode control glyphs are placeholders and may render differently across platforms.
- Give icon-only buttons accessible names; hide decorative SVGs from assistive technology.
- Verify actual mask-safe icon appearance on target platforms. A manifest does not implement offline support.

## 7. Design tokens

Import `tokens.css` before component styling. If the app already has a token system, map these values into it rather than introducing competing global names. Prefer a Recorder-scoped root where existing global CSS could collide.

### Semantic colors

| Token | Value | Purpose |
| --- | --- | --- |
| `canvas` | `#F5F0E8` | Main application background. |
| `surface` | `#FFFCF7` | Forms, cards and light controls. |
| `ink` | `#281B16` | Primary light-surface text. |
| `muted` | `#746B64` | Secondary light-surface text. |
| `line` | `#DCD4CA` | Decorative dividers and panel boundaries. |
| `studio` | `#281B16` | Audio work surface. |
| `studio-raised` | `#352720` | Raised controls inside the studio. |
| `on-studio` | `#F5EBDC` | Main studio text and signal. |
| `on-studio-muted` | `#BDB0A2` | Secondary studio text. |
| `accent` | `#FF742E` | Primary action and selected waveform region. |
| `accent-ink` | `#281B16` | Text on orange. |
| `teal` | `#91BDB5` | Supporting audio detail. |
| `success` | `#286C50` | Success on suitable light surfaces. |
| `danger` | `#AE342C` | Errors on suitable light surfaces. |
| `focus` | `#286C85` | Default light-surface focus indicator. |

Known computed normal-text contrast pairs: ink/cream 14.14:1, ink/orange 6.19:1, muted/canvas 4.59:1, muted-studio/studio 7.86:1. These do not certify all combinations or component states. Verify focus on dark surfaces; add a light-surface-specific/dark-surface-specific focus token if needed. Decorative divider color must not be the only visible boundary of a required interactive control.

Never use cream text on orange for ordinary button labels. Do not use orange as small body text on cream.

### Typography and geometry

| Role | Specification |
| --- | --- |
| UI family | `Arial, Helvetica, sans-serif`; use existing equivalent only if visually justified. |
| Editorial family | `Georgia, serif`, italic accents in expressive headings only. |
| Technical family | `"Courier New", monospace`; stable/tabular numeric presentation. |
| Page heading | 42px desktop / 34px mobile; approximately 1.08 line height; natural wrapping. |
| Section heading | 20px, clear weight contrast. |
| Body | 15px / 1.5; increase where real content needs it. |
| Form values | 15px desktop / at least 16px narrow-screen input. |
| Labels | 12px; metadata 11–12px. Avoid tiny uppercase for essential instructions. |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64px. |
| Control radius | 8px. |
| Surface radius | 12px for ordinary panels; 16px for studio panels. |
| Pill radius | 999px only for genuinely pill-shaped elements. |
| Border | 1px, context-appropriate contrast. |
| Control target | At least 44px for primary/touch controls. |
| Motion | 140ms feedback; honor reduced motion; no decorative perpetual motion. |

`tokens.json` and `tokens.css` are currently separate files, not an automated pipeline. JSON typography values are role numbers, not a complete font specification; breakpoint entries require build-time or ordinary media-query use. Choose one maintained source and add an appropriate generator or consistency check if the repository supports it. Do not add a large token toolchain for this small migration.

## 8. Information architecture and responsive layout

Use existing route conventions. The prototype’s hash routes are reference navigation, not a requirement to replace the production router. Preserve deep links or provide explicit compatible redirects.

### Shared shell

- Desktop: left navigation, compact contextual top bar, main workspace and restrained footer.
- Current project name, save status and project switching must remain reachable from Study and Compose.
- Keep audio/project state outside disposable view components so route changes do not silently destroy it.
- Remove “Interactive design preview”, sample initials and other demonstration-only labels from production unless they have a real purpose.
- Use ordinary user language for storage state. Avoid showing “D1 connected” as the main success message.

| Width | Layout behavior |
| --- | --- |
| Above 1150px | 224px sidebar; 40px workspace gutters; approximately 1440px maximum main content width; two-column work areas where useful. |
| 801–1150px | 190px sidebar; 24px gutters; reduce decorative metadata before removing actions. |
| Up to 800px | Top navigation; stacked panels; 20px gutters; full-width primary actions where needed; 16px form controls. |
| 320–390px | Preserve labels and readable content; wrap controls and headings; do not scale down the desktop layout. |

Only intrinsically horizontal artifacts such as the arrangement timeline may scroll horizontally. The page itself must not overflow. Keep keyboard focus visible inside scroll regions. Account for safe areas and software keyboards before adding fixed transport bars.

### Capture

Order: compact heading → source strip → waveform/status → transport → supporting guidance/recent work.

The primary recording action must be reachable in the first useful desktop viewport. On small mobile screens, prioritize source readiness and the main action over secondary teaching cards. Empty/idle capture must show an honest idle line or explicit preview; do not display a fake live signal.

### Library

Search, import, original/download controls and rows. Use original metadata and one shared playback controller. Mobile rows may expand vertically; preserve individual download, playback and Study actions. Empty, filtered-empty, loading and unavailable-file states must be distinct.

### Study

Project bar, source selector, waveform and trim, playback/save-fragment controls, analysis profile and listening notes. Desktop profile sits beside the editor; mobile profile follows it. Source title, fragment range and duration must remain clear. The prototype’s fixed illustrated waveform selection must be replaced with real coordinates derived from time and zoom.

### Compose

Project bar → source/carry-forward and creative brief → arrangement → selected-block editor → render controls/result → inspectable composition brief.

Expose essential fields; collapse advanced performance cues, lyrics and exclusions without dropping their state. On mobile, use a horizontally scrollable arrangement and a single selected-block editor below. Keep Earlier/Later alongside optional drag interaction.

## 9. Components and ownership

Suggested names are conceptual; adapt to the actual stack and naming conventions.

| Component | Responsibility | Required inputs / events |
| --- | --- | --- |
| `RecorderShell` | Navigation, current destination, project context | Route and active project; navigation events. |
| `SourceStrip` | Current prepared source and open/import action | Source identity, readiness, open/select events. |
| `CaptureStudio` | Real signal/status/metrics | Capture state, elapsed time, bytes, MIME type, audio levels. |
| `TransportControls` | Record, pause/resume, finish, playback | State-derived enablement; explicit commands. |
| `AudioWaveform` | Peaks, viewport and current selection | Source duration, peaks, zoom and range; selection changes. |
| `FragmentControls` | Numeric range and selected playback | Validated range; seek/play/save events. |
| `LibraryList` / `TrackRow` | Searchable sources with original downloads | Stable source IDs and metadata; play/download/study events. |
| `ProjectBar` / `ProjectChooser` | Create/load/save/delete and status | Persistence state; explicit project actions. |
| `AnalysisPanel` | Evidence and confidence | Analysis lifecycle, method/provider, estimates and errors. |
| `CompositionForm` | Scene, instruments, voice and intent | Draft values; validated update events. |
| `ArrangementTimeline` | Section order, duration and selection | Stable block IDs; add/move/resize/select events. |
| `SectionEditor` | All per-block parameters | Selected block; full field updates. |
| `BriefPreview` | Human-readable current instructions | Derived brief; copy/save/export events. |
| `RenderPanel` | Engine choice, confirmation, progress, result | Capability and job state; render/cancel/download events. |

Do not couple component unmounting to unexpected deletion of source blobs or active jobs. Manage cleanup in the service/session owner.

## 10. State, persistence and audio-service contracts

Keep the production schema authoritative. The following is a conceptual coverage checklist, not a mandatory replacement schema:

```ts
type Fragment = {
  sourceId: string;
  inSeconds: number;
  outSeconds: number;
  notes: string;
};

type ArrangementSection = {
  id: string; name: string; type: string; durationSeconds: number;
  carryForward: string; instruments: string[];
  positiveCues: string[]; exclusions: string[];
  lyricsOrPerformanceCue: string;
};

type CompositionDraft = {
  id: string; schemaVersion: number; title: string;
  sourceId: string; fragment: Fragment;
  theme: string; carryForward: string; instruments: string[];
  voice: string; singer: string | null; language: string | null;
  sections: ArrangementSection[];
  renderEngine: string;
};
```

Preserve any additional fields present in existing projects. Use adapters and reversible migrations if a schema change is necessary. Never overwrite valid stored data with prototype defaults.

- Keep seconds numeric internally; format at display boundaries. Derive total arrangement length from block durations.
- Validate finite ranges against actual source duration: `0 <= in < out <= duration`.
- Recalculate waveform handle positions and playback boundaries from the same range state. No independent hardcoded highlighted region.
- Use stable IDs for reorder/duplicate/remove. Duplicating a block creates a fresh ID and preserves its settings.
- Reuse the actual limits for block lengths, total lengths, codecs and provider input. Screenshot examples are not universal capability limits.
- Preserve existing project load/save/new/delete and durable source references. `localStorage` in the prototype is not a database migration plan.
- Protect dirty drafts with Save / Discard / Cancel before losing data. Handle save failure without claiming success.
- Use cancellable jobs where available. Ignore stale analysis responses if source or selection changed while a job was running.
- Keep service credentials on the established server boundary. Do not embed them into assets, client JavaScript or generated briefs.
- Release unused streams, audio nodes, object URLs and listeners; handle source end and route changes deliberately.

### State transitions

| Domain | States and required behavior |
| --- | --- |
| Capture | idle → requesting source → recording ↔ paused → finalizing → ready; cancellation returns safely; errors retain recoverable data. |
| Import | idle → validating → decoding → ready/error; failed import does not erase the previous source. |
| Analysis | idle → awaiting explicit cloud action if needed → analyzing → complete/error/cancelled; show genuine evidence only. |
| Persistence | clean/dirty → saving → saved/error; prevent duplicate save races and preserve user edits. |
| Render | idle → review if cloud/cost applies → queued/rendering → ready/error/cancelled; actual result required before download success. |

Detect actual browser capabilities rather than assuming tab audio works everywhere. If unsupported, offer Import audio with a plain explanation. If a shared stream has no audio track, stop unused tracks and let the user choose again. Verify current browser/provider support using project evidence and official documentation during implementation.

## 11. Prototype gaps that MUST NOT enter production

The package deliberately contains demonstration behavior. Audit and replace all of it:

- Timed capture counter with no real captured audio.
- Play/pause labels without an audio source.
- Deterministic decorative waveform bars and fixed trim visualization.
- Hardcoded sample analysis such as 84 BPM and D minor.
- Import/download/render messages that merely describe integration points.
- Browser-local project settings with incomplete production schema and no full project manager.
- Incomplete preservation of singer/language and advanced per-section behavior.
- Missing individual-download controls in some static mockup rows.
- Prototype form changes that may update derived totals only after another action.
- Placeholder Unicode icons, sample identity, preview labels and hardcoded sample library/source assumptions.
- Any notification implying a successful operation before the real service or file write completes.

The prototype is a component/layout reference. Reuse markup and style selectively; retain or rebuild the production event flow against actual services.

## 12. Interaction, accessibility and content requirements

- Use native buttons, links, labels, inputs and selects where possible. Route links are not application-menu widgets.
- Every control must have hover, focus, active, disabled and selected styling where relevant, plus loading/error/success states for asynchronous actions.
- All icon-only controls need accessible names. Essential actions must not rely on hover.
- Provide a skip link, logical heading structure, landmarks and sensible focus after navigation or dialog closure.
- Modal dialogs require a title, sensible initial focus, focus containment, Escape behavior and focus restoration. Use the repository’s established accessible primitive.
- Use text and icons alongside color for status. Announce save/error/job changes appropriately; do not announce waveform updates continuously.
- Support keyboard selection, trimming and section reordering without dragging.
- Show field-specific errors with recovery instructions. Preserve entered values. Do not silently clamp a value and leave a contradictory label.
- Test focus contrast on both cream and espresso. Do not blindly reuse the light-background focus color on dark surfaces.
- Support 200% zoom and 320 CSS-pixel reflow. Respect reduced motion.
- Explain provider, excerpt duration, upload boundary and possible account-credit use before cloud operations. Keep local-operation statements accurate.
- Never present guessed key/tempo/instrumentation as measured fact. Show method/confidence or “unavailable” where appropriate.
- Use original or clearly licensed fixtures for testing. No cloud upload is required to test styling.

## 13. Execution phases and exit criteria

### Phase A — Baseline and mapping

1. Inspect repository and instructions; record exact commands and relevant paths.
2. Run the existing baseline checks and note pre-existing failures.
3. Inventory every current feature and map it to the new view/component.
4. Capture current screens and representative project fixtures where permitted.
5. Prepare an isolated branch/worktree if appropriate to the repository workflow.

**Exit:** implementation plan references real files, service boundaries and known test commands. No guessed framework or destructive cleanup.

### Phase B — Tokens, assets and shared shell

1. Import/scope the semantic tokens and supplied assets.
2. Build responsive navigation and the shared project context.
3. Adapt base controls, labels, focus, feedback and icon treatment.
4. Wire routes using current router conventions; preserve entry points.
5. Inspect shell and forms at desktop, intermediate and narrow widths.

**Exit:** real app runs with the new shell and consistent controls; existing flows remain reachable.

### Phase C — Capture and Library

1. Connect the new capture studio to the existing recording pipeline.
2. Preserve source, output format, file-size/level reporting and finish behavior.
3. Restyle library rows and shared player; preserve original and ZIP downloads.
4. Add accurate unsupported-browser, permission, no-audio, loading and empty states.

**Exit:** record/pause/resume/finish and import/play/download paths work with permitted real fixtures; no demonstration timers or fake audio evidence.

### Phase D — Study

1. Bind source selection, waveform, numeric trim and playback to one range model.
2. Preserve/save notes and fragments against stable project/source IDs.
3. Connect analysis status/results with actual evidence and error handling.
4. Ensure a route change or failed analysis does not discard work.

**Exit:** fragment coordinates, numeric labels and playback agree; analysis failure/retry retains the selection.

### Phase E — Compose and Render

1. Move creative controls into grouped panels without dropping fields.
2. Implement arrangement add/move/resize/duplicate/remove and the full block editor.
3. Derive total time and composition instructions from valid current state.
4. Preserve project management and brief copy/save/export.
5. Connect existing local/cloud render paths, confirmations, progress, cancel and results.

**Exit:** existing projects round-trip without field loss; local rendering produces a usable output; cloud UI is verified with mocks or a specifically authorized integration run.

### Phase F — Validation and handoff

1. Run the discovered build, lint, type-check and relevant automated tests.
2. Perform the browser/interaction matrix below.
3. Compare actual browser screenshots with the design references; fix clipping, overflow and hierarchy regressions.
4. Record verified results and remaining limitations; remove temporary fixtures and preview-only runtime behavior.
5. Prepare a reviewable diff and concise completion report. Deploy only within the current task’s authorization and established workflow.

**Exit:** all applicable acceptance criteria pass, or remaining blockers are explicitly documented with scope and evidence. No unrun check is marked passed.

## 14. Validation matrix

Use the repository’s installed tooling. Add focused tests for regressions and critical behavior; avoid tests that only repeat CSS literals.

| Area | Required checks |
| --- | --- |
| Layout | All four views at 320, 390, 768, 1024 and 1440 CSS px; include 800/801 and 1150/1151 breakpoint boundaries where defects appear. |
| Zoom and content | 200% zoom; long track/project names; empty library; many sources/blocks; long error messages and labels. |
| Keyboard | Complete navigation, project save/load, numeric trim, timeline reorder, dialog open/close and render flow without mouse. |
| Focus | Visible on all surfaces; never hidden by fixed controls or scrollers; sensible restoration after deletion/dialogs. |
| Capture | Permission cancel/denial, missing audio track, pause/resume, finish once, source ended, output failure, unsupported browser. |
| Library | Search/reset, one active playback source, seek/volume, individual download and ZIP, unavailable source. |
| Study | In/out bounds, invalid/NaN values, selection sync, actual fragment playback, new source, analysis cancel/error/stale response. |
| Compose | All project fields retained; total duration sync; every block operation; all advanced fields contribute to brief; voice dependencies. |
| Persistence | Existing fixture load/save/reload; dirty navigation; save error; no data loss or silently dropped fields. |
| Rendering | Local success/play/download and failure; cloud review, cancel and failure; no duplicate job submission. |
| Browser coverage | Chromium desktop; Safari desktop/iOS and other browsers in the app’s supported matrix. Report unavailable environments. |
| Accessibility | Contrast, target size, labels, reduced motion, automated scan if available, manual keyboard and screen-reader coverage stated separately. |
| Performance | No unnecessary polling, unbounded decoded audio allocation, repeated waveform regeneration or leaked media resources introduced by the redesign. |
| Assets | No broken URLs, transparent logo counters preserved, outlined wordmarks, correct favicon/manifest paths and usable icon masks. |

Use actual source duration and provider limits in tests. Do not run paid or data-transmitting integration calls merely to satisfy a checklist when the current task has not authorized them. Verify the UI with controlled adapters and mark the live integration separately.

## 15. Definition of done

- [ ] The existing Recorder application implements the new shell and all four views.
- [ ] The orange R/play identity and semantic palette are applied consistently.
- [ ] All current features are preserved or explicitly accounted for in an approved scope change.
- [ ] No prototype-only stub, fabricated waveform, hardcoded analysis or false success remains in production paths.
- [ ] Existing projects load, save and reload without loss of fields or identifiers.
- [ ] Capture/import/playback/download/fragment/compose/local-render paths are verified with real permitted fixtures.
- [ ] Cloud actions retain explicit user control and correct credentials/privacy boundaries.
- [ ] Mobile reflow and horizontal timeline behavior are checked in a real browser.
- [ ] Keyboard, focus, validation and relevant accessibility states are checked.
- [ ] Relevant repository checks pass, or baseline/unavailable checks are individually documented.
- [ ] Asset paths, licenses, manifest scope and icon exports are verified.
- [ ] Actual implementation screenshots and the test report are attached to the review.
- [ ] Working tree contains only intended changes; rollback/release instructions reflect the actual repository.
- [ ] Completion report distinguishes implemented, tested, blocked and not deployed.

## 16. Progress, review and rollback protocol

Maintain `docs/recorder-makeover-progress.md` with:

```md
## Current status
Phase: A–F
Branch / revision:
Working commands:

## Completed
- Change, affected paths, verification evidence.

## Decisions
- Decision, reason, reference or existing behavior preserved.

## Checks
- Command or manual flow; environment; passed / failed / not run; evidence.

## Remaining
- Exact issue, impact, next action, whether user input is necessary.
```

Keep changes reviewable in coherent increments: foundation, shell, capture/library, study, compose/render, validation. Follow existing commit conventions. Do not delete the prior implementation or migrate storage irreversibly until replacement behavior is verified. Where the app has an established feature flag or staged rollout mechanism, reuse it rather than inventing another system.

For an authorized release: retain the previous deployable revision, verify the actual rollback command, avoid incompatible data writes, and run a smoke check against the released artifact. A design makeover does not justify disabling security checks or modifying account access.

Final implementation report should state:

1. What users can now do and what changed visually.
2. Key files/components changed and how existing services were retained.
3. Commands and manual flows actually tested, with environments.
4. Screenshots at desktop and mobile sizes.
5. Remaining limitations, migration implications and release status.

## 17. Copy-and-run agent assignment

Use this prompt when handing the repository and package to an implementation agent:

> Implement the Recorder design makeover defined in the repository’s `DESIGN.md`. Read it fully, inspect repository instructions and the actual app, and use `Recorder-Design-System-v1.zip` as the visual and asset reference. Preserve all existing audio, library, project, analysis, composition and rendering functionality. Treat the supplied HTML/JS as a demonstration only: do not ship its simulated operations or incomplete data model. Work through the execution phases, keep the progress log current, validate desktop and mobile behavior, and deliver a working reviewable change with evidence. Resolve routine implementation decisions autonomously. Follow the task’s existing permissions for deployment and external services; report genuine blockers without marking unrun checks as passed.
