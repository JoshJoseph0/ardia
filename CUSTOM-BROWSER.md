# Ardia — custom Windows browser

This branch starts from upstream commit da91d83d262925b0c1b095848505c45838f3a46d, before the React/Windows shell was removed from main. It is an experimental personal build, not a supported release. Keep main untouched. Do not rewrite functioning upstream features.

## Design

[Editable Figma references](https://www.figma.com/design/qOhAVmygMzxu3cDJm5ggg6?node-id=7-109). Instrument Sans is bundled locally under OFL; 31 Tabler MIT outlines replace common browser symbols in the existing renderer. Other symbols retain upstream artwork until an appropriate equivalent is verified. Explicit font overrides remain independent. Light UI uses white, mist, ink and a blue accent; avoid decorative lines, gradients and unnecessary chrome. The new wordmark is in Figma (node 11:150); taskbar branding is not yet implemented.

## Foundation status

- Source inspected: native Windows WebUI host, React Native Web adapters, existing theme system, symbol renderer, reader and motion primitives.
- Changed: local font asset, desktop font defaults, selected Tabler icons, light palette, preview backdrop, icon test coverage and build helper.
- Retain and verify in Windows: Chromium DevTools (Elements/CSS/console/network/device mode), uBlock Origin integration, profiles, workspaces, split panes, tab management, command bar, reader mode, theme/shortcut settings, privacy controls, extension compatibility, accessibility, animations and crash recovery. Upstream advertises capabilities; this is not a runtime verification.
- Pending: full Figma layout, remaining icons, wordmark and app identity, Lighthouse availability, design inspector, natural offline speech and PDF playback, enhanced personalisation, ad-block filtering/compatibility audit, fluid gesture audit, Windows installer and secure update distribution.

## Build locally on Windows

Use PowerShell 7, Node 24 or newer, and the pinned pnpm from package.json. A fresh engine download also requires GitHub CLI and tar; authenticate gh if required.

```powershell
.\scripts\windows\build-custom.ps1 -Cpu x64
```

The helper installs locked dependencies, checks desktop types and symbols, builds the Windows UI, downloads and SHA-256 verifies the pinned engine, then assembles a standalone application. It refuses to overwrite an existing output. To reuse the engine already present in this workspace without another download, choose a new output directory:

```powershell
.\scripts\windows\build-custom.ps1 -Cpu x64 -Engine .\build-custom -Out build-custom-next
```

Launch the application directly with its own persistent profile at `%LOCALAPPDATA%\Ardia Custom Dev`:

```powershell
.\scripts\windows\launch-custom.ps1
.\scripts\windows\launch-custom.ps1 -BuildDirectory build-custom-next
```

The launcher returns the process ID. It uses the compiled executable and bundled UI, so normal browsing needs no development server. The helper selects a separate custom profile, preserves Chromium's sandbox, and clears inherited test/debug environment settings for this launch. Do not launch the executable directly without profile isolation.

The profile guard rejects existing Ardia profile directories, their parents and children, junctions, symbolic links, substituted/mapped drives, short-name aliases, UNC/device paths and ambiguous Windows names. Use an ordinary directory on a local Windows volume for custom data. Run the launcher with `-Help` for its options.

For an explicitly isolated background/nonactivating test, supply a scratch profile directory. This requests a launch without activating the browser; native Windows windows may still appear, so it does not guarantee an invisible test:

```powershell
.\scripts\windows\launch-custom.ps1 -Background -DataDirectory (Join-Path $env:TEMP "ArdiaCustomCheck")
```

No installer, signing or custom updates are included yet. This pinned engine is an experimental development build; release readiness still requires the security and packaging work tracked below.

## Acceptance gates

1. Build with the pinned lockfile and run existing tests; verify the UI boots on Windows.
2. Test navigation, tabs, split views, existing DevTools, extensions and filter behavior before replacing anything.
3. Compare the UI with Figma; verify light/dark and user-selected fonts, keyboard focus, screen reader and reduced-motion behavior.
4. Verify native capabilities and add only missing ones, with tests and no placeholders.
5. Maintain current Chromium security fixes, separate product identity/profile, signed updates and Windows packaging before daily use.

The Windows UI build, desktop typechecks, icon tests and focused new-tab tests have passed. Background native startup, website navigation and new-tab creation were exercised with scratch profiles, and light/dark screenshots inspected. Full host-suite verification found additional upstream failures; a routing-test message race was fixed and passed 20 concurrent runs. The source remains an experimental development build. See [the roadmap](docs/custom-windows-roadmap.md) for limitations and remaining work.
