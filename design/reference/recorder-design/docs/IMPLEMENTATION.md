# Recorder / design handoff 1.0

## Start here
Open `index.html` in a browser. No build tools or network requests are required to explore the prototype. A static server (`python3 -m http.server 8080`) gives local project storage a stable origin. Navigate with the four primary links. `#capture`, `#library`, `#study` and `#compose` are direct links.

This is a styling and interaction reference, not a replacement audio engine. The live site has not been modified. Example waveforms and sound-profile values are illustrative. Capture, playback, import, download, analysis and rendering controls show preview behavior or integration messages. Saving project settings and exporting a text brief work locally.

## Files
- `styles/tokens.css`: semantic CSS variables; import before the component stylesheet.
- `styles/tokens.json`: portable typed token source. CSS is the delivered runtime format; changing JSON does not automatically regenerate CSS.
- `styles/recorder.css`: application shell, responsive components and interaction styles.
- `app.js`: dependency-free example view and state orchestration; adapt component markup to Vue, React or your current stack.
- `assets/`: transparent SVG marks, outlined wordmarks, app-icon SVGs and PNG exports, favicon and interface symbol sprite.
- `mockups/`: eight full-page SVG design specifications with PNG exports at desktop 1440px and mobile 390px.
- `docs/brand-guide.html` / PDF: brand and component rules.
- `manifest.webmanifest`: icon and install metadata starter; does not include offline caching or a service worker.

## Architecture / mapping from existing site
| Existing functionality | New location | Production connection |
| --- | --- | --- |
| Prepared Landsväg source | Capture source strip | Preserve source URL and seed. Open in a separate tab. |
| Capture, pause, finish, size, format, levels | Capture studio | Bind actual MediaRecorder state, time, bytes and audio levels. |
| Original AAC library and ZIP | Library | Preserve original URLs and metadata; stream source audio through one shared player. |
| Select or upload source | Library → Study | Connect the existing picker and decoder. Validate actual MIME/codec support. |
| Mark fragment / in and out | Study | Bind numeric fields and accessible waveform handles to a single time-range state. |
| Sound analysis | Study side panel | Real measured fields must show method/confidence; keep estimates distinct from user instructions. |
| Projects / D1 connection | Project bar | Replace localStorage adapter with existing database adapter. Show saving/saved/offline/error to the user; keep infrastructure names out of ordinary UI. |
| Instruments / theme / voice / singer / language | Compose brief panels | Persist all values, disable dependent controls only when inapplicable. |
| Section timeline and detail controls | Compose arrangement | Preserve section type, duration, instruments, carry-forward intent, positive/negative cues and lyrics per block. |
| Copy/save prompt | Composition brief disclosure | Generate from validated state; export JSON/text and offer copy feedback. |
| Local WAV / Eleven Music | Render bar | Preserve existing engines and verify current API model identifiers in the application. |

## Component contracts
| Component | Class | Required behavior |
| --- | --- | --- |
| Workspace navigation | `nav a` | Link semantics, current-page state, URL/history, focus after navigation. |
| Source strip | `.source-strip` | Show current source and fallback when unavailable. |
| Studio | `.studio` | Keep transport visually attached to waveform. Never use sample waveform as actual capture evidence. |
| Transport | `.transport` | Record/recording/paused/finalizing/error/ready; accessible names, visible disabled reason. |
| Waveform | `.wave-wrap` | Canvas/SVG render; text time range; keyboard trim and zoom; numeric controls always available. |
| Library row | `.track` | One active player, download and study actions; long-name wrapping on mobile. |
| Project bar | `.project-bar` | Stable name, save result and recoverable errors. New/delete must protect unsaved work. |
| Instrument selector | `.chips` | Toggle buttons with `aria-pressed`; never color alone. |
| Arrangement section | `.block` | Current state, total duration, move earlier/later, duplicate/remove, per-block details. |
| Render selector | `.render-bar` | Engine-dependent output, cost/privacy explanation, progress, cancel and retry. |

## Responsive rules
- Above 1150px: 224px side navigation, 40px workspace gutters, two-column study and composition.
- 801–1150px: 190px navigation, 24px gutters; omit decorative mini-waveforms before hiding any action.
- Up to 800px: top navigation, 20px gutters, stacked panels and full-width primary actions. Touch targets at least 44px. Form inputs 16px minimum.
- Timeline alone may scroll horizontally. Do not allow page-level horizontal overflow. Add keyboard reordering alongside drag handles.
- At narrow widths, show one block editor below the timeline. Keep labels visible and preserve source/fragment context.
- Production sticky playback must account for safe-area insets and must not obscure focused controls or software keyboards.

## Browser capability handling
Do not assume desktop tab audio exists on mobile or every desktop browser. On entering Capture, check your actual capture APIs and output support. Where unsupported, replace Start capture with Import audio and explain: “Tab recording isn’t available in this browser. Import an audio file to continue.” If sharing returns a stream without an audio track, stop the unused tracks and offer source selection again. Handle permission cancellation without discarding the current project. A lack of a direct file-save API must fall back to a Blob download.

## Production state checklist
| State | Display and recovery |
| --- | --- |
| Empty library | “Your first sound starts here.” Import and capture options. |
| Permission denied/cancelled | Explain the cause; retain draft; Retry source selection / Import audio. |
| No tab audio | Ask the user to enable tab-audio sharing or import a file. |
| Recording | Label + elapsed time + real level; Pause/Finish; warn before leaving. |
| Finalizing | Disable repeated Finish; show progress; never claim saved before byte write succeeds. |
| No source / decode failure | Inline error, supported formats based on runtime decoder, preserve previous selection. |
| Invalid fragment | Field-level message, out > in, bounds clamped to actual duration; do not save invalid state. |
| Analysis loading/error | Keep fragment; cancel/retry; no invented analysis result. |
| Cloud analysis confirmation | Name provider, exact excerpt duration, privacy/cost consequence; explicit Analyze action. |
| Unsaved draft | Save/Discard/Cancel before New, Delete or navigation that would lose state. |
| Render pending/failure | Retain brief, cancel/retry, show actual progress where available. |
| Cloud render confirmation | Provider, estimated credits where known, source-use acknowledgement, explicit commit. |
| Render success | Actual audio player, format and file size, download; no synthetic success toast. |

## Integration sequence
1. Keep the live app’s data and audio services. Apply the semantic tokens and shell around them.
2. Split the current long page into the four views without changing project IDs or stored source references.
3. Replace sample waveforms with the existing analyser/decoded waveform. Couple selection handles, input values and playback loop to one state object.
4. Bind transport events and disable rules to actual recording state. Retain monitoring, byte counts and original output format.
5. Preserve all advanced block fields from the current composition schema, even when collapsed. The prototype illustrates their placement and does not implement the whole production schema.
6. Replace illustrative analysis with measured results and confidence labels. Connect rendering through explicit provider adapters.
7. Verify desktop/mobile permission states, keyboard use, actual downloads and recovery with real audio before release.

## Suggested data contracts
```ts
type TimeRange = { inSeconds: number; outSeconds: number };
type AudioSource = { id: string; title: string; url?: string; file?: File; duration: number; mime: string; bytes: number };
type Section = { id: string; name: string; type: string; seconds: number; carryForward: string; instruments: string[]; positive: string[]; avoid: string[]; lyrics: string };
type AudioServices = {
  captureStart(): Promise<void>; capturePause(): void; captureResume(): void;
  captureFinish(): Promise<Blob>; importAudio(file: File): Promise<AudioSource>;
  analyze(source: AudioSource, range: TimeRange): Promise<unknown>;
  render(project: unknown, engine: 'local' | 'eleven'): Promise<Blob>;
};
```
Keep service credentials out of browser code. Preserve the original app’s server boundary for authenticated providers.

## Accessibility and scope
Visible focus rings, reduced-motion handling, native buttons/forms, status announcements and numeric trim fields are supplied. This is not an accessibility certification. Screen-reader, real browser audio support and production integrations require verification in the target app. The verification scope report is in `QA.md`.
