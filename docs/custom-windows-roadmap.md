# Custom Windows browser roadmap

The owner's December 9 master prompt is the product specification for this personal fork. Its visual direction takes precedence over upstream Dia parity where they differ. The full supplied brief is preserved in `custom-windows-master-prompt.md`.

## Architecture and reference decisions

- Keep Chromium's native Windows WebUI host, React, TypeScript, React Native Web adapters, Zustand and the existing secured host bridge.
- Use the supplied Figma new-tab, expanded-sidebar, split-view and motion screens as the visual reference. Instrument Sans and real Tabler outlines replace Figma's provisional fonts and letter icons as requested in the written brief.
- Use neutral solid browser surfaces and sparse blue accents. Remove new-tab artwork and shader effects. Explicit custom workspace themes keep their existing renderer.
- Preserve real omnibox suggestions, navigation, native page hosting, settings persistence, tabs and existing consent-gated telemetry. Recent sites come from the active profile's history; private windows expose neither recent history nor pinned favourites.
- Never replace native features with simulated controls or invented statistics. AI remains an optional plugin capability.

## Implemented in this update

- Minimal responsive new tab, immediate use of the existing omnibox, recent sites, pinned favourites, a new-tab action and keyboard hint.
- Neutral light and dark semantic palettes, solid menus, visible keyboard focus, reduced-motion CSS and forced-colors menu support.
- Thirty-one common browser symbols now use locally bundled Tabler outlines; remaining symbols retain upstream rendering.
- Solid stock window backdrops without decorative gradients or grain; explicit custom themes remain available.
- Default expanded sidebar width of 240px; existing saved widths remain user preferences.
- Regression coverage for recent-site filtering, the new-tab adapter's exported contract and common icon rendering.

## Verification and limitations

The existing pinned Windows engine launches with its sandbox enabled using a background, nonactivating instance and a scratch profile. Native navigation to `https://example.com/` produced a real page with the title “Example Domain”; creating another tab returned to the new-tab page. A second isolated navigation run exited cleanly after explicit test cleanup. Windows background mode calls `ShowInactive()`: it suppresses activation but does not guarantee an invisible window, even with PowerShell's hidden process launch. Native DevTools was not opened during background tests because it may open a separate window.

The source snapshot arrived without a `.git` directory. At the owner's request, Git was restored against the original snapshot commit and connected to `JoshJoseph0/ardia`. The redesign uses a separate branch because the remote's newer branches use a different source architecture. Build and test records, test profiles and downloaded tooling stay local under the ignored `.ardia-review/` directory.

The system Node installation was version 22, below the repository's Node 24 requirement. Verification uses a locally downloaded Node 24 archive checked against Node's published SHA-256 manifest. The custom build helper now rejects unsupported Node versions early.

Native DevTools entry points exist in source and use Chromium's DevTools. Docking modes, Lighthouse, all DevTools panels, extension compatibility and filtering effectiveness have not been verified in this update. No claims of full support follow from source inspection.

The pinned engine deliberately lacks several optional shared-UI APIs. Startup logs include unsupported calls such as `profiles.loaded`, `tabs.strips` and `search.setEngineName`. These did not prevent the tested navigation path. Search-engine discovery additionally has a real response-shape mismatch: the native service returns `{ engines }` while the shared API expects `{ list: { engines } }`. Correct this through the native host/schema contract and its boundary tests before claiming extension-provided search-engine discovery works.

## Remaining work

| Area | Status and acceptance requirement |
| --- | --- |
| Windows packaging | Produce a distinct personal application identity, installer and uninstall support; verify profile separation, taskbar relaunch and file/URL associations. Signing and secure updates remain release gates. |
| Sidebar | Build a true 56–64px icon rail, expanded/hidden/auto-reveal modes, left/right layouts and keyboard-accessible resizing; validate native page geometry in each mode. |
| Toolbar and tabs | Finish Figma layout, 36px interaction targets, remaining icon coverage, configurable controls, groups, tab previews and keyboard alternatives. |
| Workspaces | Audit persistence, themes, sessions and isolation; distinguish workspaces from separate cookie profiles. |
| Split browsing | Audit existing splits, focused-pane navigation, direct pointer tracking, cancellation, minimum sizes, keyboard resizing and saved arrangements. |
| Command palette | Audit command coverage, fuzzy matching, recent commands and shortcuts against actual native capabilities. |
| Privacy | Audit existing native filtering and extension integrations; establish genuine blocked-request counters, protection levels, custom lists and per-site exceptions. |
| Reading | Audit existing reader; implement and benchmark local neural speech, voices, selected-text/article/PDF extraction, playback continuation and progress. |
| Personalisation | Audit existing themes, fonts and density; add live toolbar layout editing, import/export and per-workspace/site preferences without hiding trusted security indicators. |
| Design inspection | Define a secured native integration for computed styles, measurements, reversible edits, element capture and export. |
| Productivity | Audit existing captures, downloads and floating pages; add notes, annotations, collections and PDF enhancements only where missing. |
| Accessibility and motion | Verify keyboard and screen-reader behavior, contrast, interface zoom, interrupted gestures, reduced motion and high contrast across representative layouts. |
| Reliability | Verify restoration, downloads, permissions, private mode, profiles, crash recovery and Chromium security-update maintenance. |
| Performance | Measure startup, input latency, memory and animations on representative sites; no performance improvement is claimed without measurements. |
| Experiments | Optional semantic history and AI remain after the foundations, under the plugin-only rule. |

Appearance-only changes use existing consent-gated settings/appearance telemetry; new-tab history and pin activation reuse `trackSuggestionChosen`. No new telemetry fields, browsing titles, URLs or content are transmitted by this update.
