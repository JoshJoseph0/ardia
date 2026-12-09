# Ardia — custom Windows browser

This branch starts from upstream commit da91d83d262925b0c1b095848505c45838f3a46d, before the React/Windows shell was removed from main. It is an experimental personal build, not a supported release. Keep main untouched. Do not rewrite functioning upstream features.

## Design

[Editable Figma references](https://www.figma.com/design/qOhAVmygMzxu3cDJm5ggg6?node-id=7-109). Instrument Sans is bundled locally under OFL; eight Tabler MIT outlines replace selected common browser symbols in the existing renderer. Other symbols retain upstream artwork until an appropriate equivalent is verified. Explicit font overrides remain independent. Light UI uses white, mist, ink and a blue accent; avoid decorative lines, gradients and unnecessary chrome. The new wordmark is in Figma (node 11:150); taskbar branding is not yet implemented.

## Foundation status

- Source inspected: native Windows WebUI host, React Native Web adapters, existing theme system, symbol renderer, reader and motion primitives.
- Changed: local font asset, desktop font defaults, selected Tabler icons, light palette, preview backdrop, icon test coverage and build helper.
- Retain and verify in Windows: Chromium DevTools (Elements/CSS/console/network/device mode), uBlock Origin integration, profiles, workspaces, split panes, tab management, command bar, reader mode, theme/shortcut settings, privacy controls, extension compatibility, accessibility, animations and crash recovery. Upstream advertises capabilities; this is not a runtime verification.
- Pending: full Figma layout, remaining icons, wordmark and app identity, Lighthouse availability, design inspector, natural offline speech and PDF playback, enhanced personalisation, ad-block filtering/compatibility audit, fluid gesture audit, Windows installer and secure update distribution.

## Build locally on Windows

Install Git, Node 24, the pinned pnpm from package.json, and GitHub CLI. Authenticate gh if required. Checkout custom-windows and run in PowerShell 7:

```powershell
.\scripts\windows\build-custom.ps1 -Cpu x64
```

The existing fetch script downloads and SHA-256 verifies the matching upstream engine. The existing assembly script packages the built UI and engine together. For experimental testing only:

```powershell
$env:ARDIA_DATA_DIR = "$HOME\ArdiaCustomDev"
.\build-custom\chrome.exe --ardia-shell=webui
```

Confirm that the Windows native host uses the separate profile before navigating or importing data. No installer, signing or custom updates are included yet. Do not use this pinned engine as your everyday browser until security updates and profile isolation are confirmed. Never disable the Chromium sandbox.

## Acceptance gates

1. Build with the pinned lockfile and run existing tests; verify the UI boots on Windows.
2. Test navigation, tabs, split views, existing DevTools, extensions and filter behavior before replacing anything.
3. Compare the UI with Figma; verify light/dark and user-selected fonts, keyboard focus, screen reader and reduced-motion behavior.
4. Verify native capabilities and add only missing ones, with tests and no placeholders.
5. Maintain current Chromium security fixes, separate product identity/profile, signed updates and Windows packaging before daily use.

Build/tests have not been executed in Windows yet. Do not interpret source changes as a working release.
