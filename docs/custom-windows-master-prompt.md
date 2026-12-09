# Ardia — Complete Browser Redesign and Development

## 1. Project objective

Transform the open-source Ardia browser into a highly polished, powerful, personalised desktop browser for Windows.

The browser should combine:

- The customisability of Vivaldi.
- The developer capabilities of Google Chrome.
- The workspace management of Arc.
- The privacy and ad-blocking capabilities of Brave and uBlock Origin.
- The fluid interactions and attention to detail associated with Apple software.
- The distinctive visual identity of a carefully designed independent product.

The browser should feel like an extension of the user rather than simply a tool for accessing websites.

The guiding design principle is:

**Minimal by default. Powerful on demand.**

Do not compromise usability, performance, security or accessibility for the sake of experimental design.

## 2. Existing project and references

Use the existing Ardia source code as the foundation.

Original repository:
https://github.com/ardia-browser/ardia

Figma design:
https://www.figma.com/design/qOhAVmygMzxu3cDJm5ggg6

Updated design screens:

- New tab: https://www.figma.com/design/qOhAVmygMzxu3cDJm5ggg6?node-id=7-109
- Expanded sidebar: https://www.figma.com/design/qOhAVmygMzxu3cDJm5ggg6?node-id=7-170
- Split screen: https://www.figma.com/design/qOhAVmygMzxu3cDJm5ggg6?node-id=7-255
- Motion specification: https://www.figma.com/design/qOhAVmygMzxu3cDJm5ggg6?node-id=7-384

Use the attached browser reference images as primary visual inspiration.

Inspect the latest Figma designs and existing repository before making changes. Do not restore visual elements that the user has deliberately removed.

Do not blindly reproduce the Figma designs where usability can be improved. Treat them as the established visual direction.

## 3. Technical architecture

Retain Ardia's native Chromium-based architecture wherever possible.

Before implementing anything:

1. Inspect the current repository structure.
2. Identify the existing UI framework and native browser integration.
3. Determine which source revision supports Windows.
4. Identify existing functionality that can be reused.
5. Establish a working development build.
6. Establish a working Windows application build.
7. Document any limitations or missing native APIs.

Preferred technologies for the React-based interface:

- React.
- TypeScript.
- CSS with reusable design tokens.
- Motion for React for spring-based animations.
- Pointer Events for direct manipulation.
- Tabler Icons.
- Instrument Sans.
- Existing state-management architecture.

Do not unnecessarily introduce Electron, Tauri or another browser engine.

Do not replace functional Chromium capabilities with inferior custom implementations.

Separate browser UI, native integrations, state management, settings, persistence and reusable components into understandable modules.

All features requiring privileged browser capabilities must use properly secured native integrations. Do not expose unrestricted native commands to website content.

## 4. Visual design philosophy

The interface must feel:

- Bright.
- Modern.
- Refined.
- Minimal.
- Precise.
- Calm.
- Subtly playful.
- Fluid.
- Distinctive.

Avoid:

- Generic AI-generated interface aesthetics.
- Purple gradients.
- Excessive glassmorphism.
- Unnecessary decorative graphics.
- Decorative lines entering from the edges of the screen.
- Oversized branding.
- Excessive headings and descriptions.
- Unnecessary cards and borders.
- Corporate dashboard aesthetics.
- Excessive rounded rectangles.
- Retro colour combinations that make the browser feel dated.
- Animations that exist purely for decoration.

Use aspects of the Afterlight design system selectively, including deliberate grid alignment, geometric precision, asymmetrical composition and spatial consistency.

Do not force the original Afterlight dystopian aesthetic onto the browser.

The actual website should almost always be the most visually important thing on screen.

Personality should come from typography, layout, carefully chosen colours and interactions rather than decoration.

## 5. Colour system

Starting palette:

- Browser background: #E9EDF0
- Primary surface: #FFFFFF
- Primary text: #20242A
- Secondary text: #616B73
- Borders and separators: #D4DBDF
- Hover surface: #F2F5F6
- Default accent: #4058E8
- Secondary accent: #F4AB61
- Secondary accent: #56B6A9
- Dark surface: #14191F

Use the accent colours sparingly.

The browser should predominantly consist of neutral surfaces, with colour communicating selection, status, workspace identity or functionality.

Implement all colours through semantic design tokens and CSS variables.

Support:

- Light mode.
- Dark mode.
- System appearance.
- Custom accent colours.
- Fully custom themes.
- Independent workspace themes.
- High-contrast appearance.

Ensure readable contrast across all themes.

## 6. Typography

Use **Instrument Sans** as the default interface typeface.

https://fonts.google.com/specimen/Instrument+Sans

Bundle the font locally with the browser, including the appropriate licence.

Default typography:

- Tab names: 13px, weight 500.
- Address bar: 14px, weight 400.
- Context menus: 13px, weight 400.
- Buttons: 13–14px, weight 500.
- General settings: 14px, weight 400.
- Section headings: 16px, weight 600.
- Page headings: 22px, weight 600.
- New-tab search: 32–36px, weight 400.
- Keyboard shortcuts: 11px, weight 500.

Restrict regular interface usage primarily to weights 400, 500 and 600.

Use JetBrains Mono as the proposed default for custom developer interfaces, code editors and technical information.

Allow users to change the browser's interface font and font size.

Do not override website typography unless explicitly requested through reading mode or website customisation.

## 7. Icons

Use **Tabler Icons** consistently throughout the browser.

https://tabler.io/icons

For React:

`@tabler/icons-react`

Icon rules:

- Standard size: 20 × 20px.
- Compact toolbar size: 16 × 16px.
- Default stroke width: 1.5px.
- Minimum standard interactive area: 36 × 36px.
- Larger targets where appropriate for accessibility.
- Near-black default colour.
- Accent colour for selected states.
- Immediate hover and pressed feedback.
- Accessible names and tooltips where necessary.

Do not mix unrelated icon libraries.

Do not use emojis or letters as permanent substitutes for proper interface icons.

Website favicons should retain their original branding.

## 8. Main browser interface

Create a compact browser interface that maximises available website space.

Include:

- Back and forward navigation.
- Reload and stop loading.
- Address and search bar.
- Website security and permission information.
- Ad-blocking controls.
- Bookmarks.
- Extensions.
- Browser menu.
- Downloads.
- Split-screen controls.
- Developer tools.
- Reading controls.
- Native Windows window management.

Avoid exposing every feature simultaneously.

Allow users to customise which controls are visible and where they are positioned.

The address bar should support URL navigation, search, suggestions, history, bookmarks and open-tab results.

Preserve important browser security indicators and never allow website content to impersonate trusted browser controls.

## 9. Sidebar

Create a highly flexible sidebar inspired by the supplied references.

Support:

- Collapsed icon-only mode.
- Expanded mode with tab names.
- Completely hidden mode.
- Automatically revealed mode.
- Left or right positioning.
- Adjustable width.
- Pinned websites.
- Tab folders.
- Workspace switching.
- Website side panels.
- Downloads, history and bookmarks.
- Drag-and-drop tab organisation.

A collapsed sidebar should occupy approximately 56–64px.

An expanded sidebar should initially occupy approximately 220–260px.

The user should be able to adjust these dimensions.

Expansion and collapse must be smooth, interruptible and spatially consistent. Avoid unnecessarily reloading or moving the underlying web content.

## 10. New-tab experience

Create an exceptionally minimal new-tab page.

The default page should contain:

- A prominent search or URL input.
- Recently visited websites.
- Pinned favourites.
- Access to workspaces.
- Relevant keyboard shortcuts.

Avoid unnecessary welcome messages, inspirational quotations, large logos or decorative graphics.

The user should be able to start typing immediately.

Allow the new-tab experience to be customised with:

- Background colours.
- Optional images.
- Custom layouts.
- Website shortcuts.
- Optional calendar, notes or task widgets.
- A completely empty mode.

All additional widgets must be optional.

## 11. Tabs and workspaces

Implement a powerful tab management system.

Support:

- Vertical tabs.
- Optional horizontal tabs.
- Drag-and-drop reordering.
- Tab groups and folders.
- Pinned tabs.
- Duplicate-tab detection.
- Tab searching.
- Recently closed tabs.
- Tab suspension and memory management.
- Audio indicators and muting.
- Session recovery.
- Saved browsing sessions.
- Tab previews.
- Keyboard-based tab management.

Workspaces should function as distinct browsing environments.

Example workspaces:

- Personal.
- University.
- Development.
- Design.
- Research.

Each workspace should remember:

- Open tabs.
- Pinned tabs.
- Tab groups.
- Window arrangement.
- Split-screen layouts.
- Appearance settings.

Support optional independent cookie and session containers where the underlying browser architecture permits.

Switching workspaces must feel immediate and preserve user state.

## 12. Advanced split-screen browsing

Allow multiple websites to be displayed within the same browser window.

Support:

- Horizontal and vertical splitting.
- Two, three or four panes where practical.
- Dragging tabs into split-screen positions.
- Adjustable dividers.
- Swapping pane positions.
- Independent navigation per pane.
- Independent scrolling.
- Optional synchronised scrolling.
- Saved split-screen arrangements.
- Returning panes to normal tabs.
- Opening developer tools for the selected pane.

Split-screen dividers must track pointer movements directly.

Provide keyboard alternatives for resizing and rearranging panes.

Use minimum pane widths to prevent unusable layouts.

Consider snap positions at approximately 33%, 50% and 67%, while still allowing free resizing.

The browser must clearly communicate which pane is currently focused.

## 13. Developer tools

Developer functionality is a fundamental requirement.

Retain Chromium's existing DevTools wherever available rather than rebuilding them.

Essential capabilities:

- HTML and DOM inspection.
- CSS selector inspection.
- Computed CSS properties.
- Live CSS editing.
- CSS box model inspection.
- JavaScript console.
- JavaScript debugger.
- Source inspection.
- Network request inspection.
- Performance profiling.
- Memory inspection.
- Responsive device simulation.
- Accessibility inspection.
- Local storage inspection.
- Cookies and session storage.
- IndexedDB inspection.
- CSS Grid and Flexbox visualisation.
- Lighthouse auditing.

Lighthouse should support performance, accessibility, SEO and best-practice auditing where compatible with the chosen Chromium build.

Verify which tools are actually available before claiming support.

Allow developer tools to be docked to the left, right or bottom, or opened separately where supported.

Provide quick access using standard keyboard shortcuts.

## 14. Custom design inspection mode

In addition to full Chromium DevTools, create a lightweight visual inspection mode specifically for designers and frontend developers.

When hovering over a website element, optionally display:

- Element dimensions.
- HTML tag.
- CSS selector.
- Class names.
- Font family.
- Font size.
- Font weight.
- Line height.
- Text colour.
- Background colour.
- Border radius.
- Padding.
- Margin.
- Layout information.
- Flexbox or Grid properties.

Additional capabilities:

- Measure distances between elements.
- Pick colours from websites.
- Inspect colour contrast.
- Copy a CSS selector.
- Copy relevant computed CSS.
- Temporarily edit styling.
- Capture an individual element as an image.
- Identify website typography.
- Extract website colour palettes.
- Export user-created CSS modifications.

Make temporary modifications reversible.

Do not confuse temporary website modifications with actual changes to the website's source code.

## 15. Native ad blocking and privacy

Build an exceptionally powerful native ad blocker into the browser.

Do not rely solely on browser extensions.

Investigate Brave's open-source ad-blocking engine:

https://github.com/brave/adblock-rust

Reuse established filtering technology where compatible with Ardia's architecture and licensing requirements.

Support:

- Network-level advertisement blocking.
- Cosmetic filtering.
- Tracking-script blocking.
- Scriptlet-based filtering.
- Pop-up blocking.
- Redirect protection.
- Removal of empty advertising spaces.
- Video advertisement blocking where technically possible.
- Cryptocurrency mining protection.
- Annoyance filtering.
- Cookie consent banner filtering.
- Custom filter lists.
- Custom blocking rules.
- Automatic filter updates.
- Website-specific exceptions.
- Element picker.
- Temporary blocking controls.
- Detailed blocked-request logs.

Support established filter lists where technically and legally compatible:

- EasyList.
- EasyPrivacy.
- uBlock Origin filter lists.
- AdGuard Annoyances.
- Custom user-provided lists.

YouTube advertisement blocking should be actively maintained where feasible, but must not be presented as permanently guaranteed.

Fingerprinting protection and third-party cookie restrictions must be treated as separate browser-level privacy capabilities rather than assuming the ad-blocking engine provides them automatically.

Provide protection levels:

- Disabled.
- Standard.
- Aggressive.
- Custom.

The default should balance effective protection with website compatibility.

Create a privacy panel accessible from the address bar displaying:

- Current website.
- Protection status.
- Number of blocked advertisements.
- Number of blocked trackers.
- Individual protection controls.
- Blocked-request details.
- Element picker.
- Website exceptions.
- Advanced filtering settings.

Provide a simple way to report or resolve websites broken by filtering.

All statistics must come from real blocking events.

## 16. Natural read-aloud functionality

Create a high-quality reading experience using natural-sounding speech rather than traditional robotic text-to-speech.

Investigate local neural speech generation, particularly Kokoro-82M or another suitable model.

Prioritise:

- Natural pronunciation.
- Expressive speech.
- British and American English voices.
- Local processing.
- Fast playback start.
- Low memory and CPU usage.
- Offline functionality where practical.

Support:

- Read entire articles.
- Read selected text.
- Read PDF documents.
- Pause and resume.
- Skip forwards and backwards.
- Adjustable speed.
- Voice selection.
- Sentence highlighting.
- Reading progress.
- Resume from the previous position.
- Playback while browsing other tabs.

Extract readable content and exclude advertisements, navigation menus and irrelevant page content where possible.

Create a compact floating audio controller.

It should contain playback controls, progress, voice settings and speed.

Do not require a paid cloud service for basic read-aloud functionality if a suitable local implementation is practical.

If optional cloud voices are implemented, clearly explain when text leaves the device and obtain appropriate consent.

## 17. Reading mode and accessibility

Create a distraction-free reading mode.

Allow users to customise:

- Font family.
- Font size.
- Letter spacing.
- Word spacing.
- Line height.
- Reading width.
- Background colour.
- Text colour.
- Contrast.
- Paragraph spacing.

Support:

- Keyboard navigation.
- Screen readers.
- Visible focus indicators.
- Reduced motion.
- High contrast.
- Browser interface zoom.
- Website-specific zoom.
- Accessible tooltips.
- Optional dyslexia-friendly typography.
- Full keyboard alternatives for drag-and-drop functionality.

Accessibility must be incorporated during development rather than added afterwards.

Aim for WCAG 2.2 AA compliance for the custom browser interface where applicable.

## 18. Personalisation system

Personalisation should be one of the browser's defining features.

Create a visual customisation environment with live previews.

Allow users to customise:

- Interface colours.
- Typography.
- Icon size.
- Interface density.
- Toolbar arrangement.
- Sidebar location and width.
- Tab appearance.
- Window spacing.
- Surface corner radii.
- Animation speed.
- Spring behaviour within sensible limits.
- Workspace appearance.
- Homepage layout.
- Keyboard shortcuts.
- Default search engine.
- Reading settings.

Allow users to rearrange toolbar buttons visually.

Provide:

- Theme presets.
- Custom theme creation.
- Theme importing and exporting.
- Settings importing and exporting.
- Reset individual settings.
- Reset all settings.
- Website-specific preferences.
- Workspace-specific preferences.

Advanced users should be able to apply custom CSS to supported interface surfaces and individual websites.

Custom CSS must not be allowed to hide or spoof essential browser security indicators.

Avoid requiring users to restart the browser for ordinary appearance changes.

## 19. Universal command palette

Create a universal command palette accessible with a configurable keyboard shortcut.

It should search:

- Open tabs.
- Workspaces.
- Browser history.
- Bookmarks.
- Settings.
- Browser commands.
- Downloads.
- Website shortcuts.
- Recently closed tabs.

Example commands:

- Open developer console.
- Run Lighthouse.
- Enable reading mode.
- Read page aloud.
- Block an element.
- Switch workspace.
- Split this tab.
- Close duplicate tabs.
- Change theme.
- Open downloads.
- Clear website data.

Support keyboard-only navigation, fuzzy searching, recent commands and clearly labelled shortcuts.

Results should update immediately.

## 20. Productivity functionality

Integrate useful productivity tools without turning the browser into a complicated dashboard.

Include:

- Website notes.
- Web annotations.
- Text highlighting.
- Website collections.
- Web clippings.
- Full-page screenshots.
- Area screenshots.
- Element screenshots.
- Download previews.
- Searchable downloads.
- Saved browsing sessions.
- PDF reading and annotation.
- Temporary floating website windows.
- Website side panels.

Floating website windows should be useful for quickly viewing a link without permanently adding another tab.

Allow users to save a floating window as a normal tab when needed.

Keep productivity functionality hidden until requested.

## 21. Fluid motion and interaction system

Motion is a core architectural requirement.

Apply Apple's fluid-interface principles translated into web technologies.

The interface must respond immediately, feel physically coherent and remain interruptible throughout every interaction.

### Response

- Provide feedback on pointer-down.
- Do not wait until pointer release to acknowledge interaction.
- Minimise input-path latency.
- Avoid unnecessary React renders during pointer movement.
- Never delay functionality simply to complete an animation.

### Direct manipulation

- Track pointer movement 1:1 during dragging.
- Preserve the original grab offset.
- Use Pointer Events.
- Use pointer capture.
- Handle pointer cancellation correctly.
- Use approximately 10px of hysteresis for ambiguous drag-versus-click gestures, adjusted where necessary.

### Interruptibility

Every gesture-driven animation must be interruptible.

When the user grabs a moving element:

- Stop or redirect the existing animation.
- Begin from its current visible position.
- Preserve relevant velocity.
- Allow immediate reversal.
- Never lock interaction until a transition completes.

### Springs

Use physics-based springs for movement and resizing.

Reference targets:

- Repositioning: damping ratio 1.0, response approximately 0.4 seconds.
- Rotation: damping ratio 0.8, response approximately 0.4 seconds.
- Drawers and sheets: damping ratio 0.8, response approximately 0.3 seconds.

These are behavioural reference targets, not literal Motion configuration values.

Translate them into appropriate stiffness, damping and mass values and test the resulting behaviour.

Prefer critically damped movement.

Bounce should only appear where it is purposeful and justified by the user's momentum.

Avoid cartoon-like bouncing.

### Velocity and momentum

Measure pointer velocity during dragging.

On release:

- Transfer velocity into the spring.
- Project momentum forward.
- Select an appropriate resting position.
- Snap to a valid target where necessary.

Use exponential momentum projection rather than choosing a resting position solely from the release coordinate.

### Spatial consistency

- Menus should emerge from their trigger.
- Closing should reverse the opening path.
- Tabs should move naturally into their new position.
- Workspace changes should preserve a sense of location.
- Sidebars should expand from their existing edge.
- Floating windows should originate from their triggering element.
- Split-screen panes should clearly communicate their destination during dragging.

### Edge behaviour

Use controlled rubber-banding for gestures where resistance is appropriate.

Avoid hard stops that feel abrupt.

Never allow overscroll or rubber-banding to create inaccessible or invalid resting positions.

### Button interactions

- Immediate pressed feedback.
- Subtle scale reduction, approximately 0.94–0.97 where appropriate.
- Spring-based return.
- Stable surrounding layout.
- Clear keyboard focus.

### Performance

Prefer transform and opacity for animated properties.

Avoid expensive per-frame layout operations wherever possible.

Avoid CSS keyframes and fixed CSS transitions for gesture-driven movement.

Use composited animations and avoid unnecessary GPU memory consumption.

Target smooth rendering on both 60Hz and higher-refresh-rate displays.

Profile real performance rather than assuming animations are efficient.

### Reduced motion

Every animation must have an accessible alternative.

Respect `prefers-reduced-motion`.

Offer browser-level settings to reduce or disable animations.

Use immediate positioning or short crossfades instead of substantial movement.

## 22. Materials and visual depth

Use solid surfaces for most of the interface.

Selective translucency is appropriate for:

- Floating menus.
- Temporary overlays.
- Command palettes.
- Floating playback controls.
- Certain contextual toolbars.

Do not place translucent light surfaces over other translucent light surfaces unnecessarily.

Use backdrop blur sparingly and provide a solid fallback.

Shadow weight should correspond to the size and elevation of the surface.

Use scrims only when an interface genuinely requires focused attention.

Ordinary context menus should not unnecessarily darken the entire browser.

Keep depth consistent and understated.

## 23. Experimental features

Once the foundations are reliable, investigate:

- Visual browsing history using website previews.
- Local semantic search across browsing history.
- Natural-language search for previously visited content.
- Local AI assistant.
- Website summarisation.
- Visual browser automation editor.
- Context-aware interface tools.
- Advanced research collections.

These features must be optional.

Do not turn the browser into an AI-first product.

The browser should remain fully useful without AI services, accounts or subscriptions.

Sensitive browsing information should remain local by default.

## 24. Essential browser reliability and security

Retain or implement reliable support for:

- HTTPS and certificate warnings.
- Website permissions.
- Password management.
- Autofill.
- Downloads.
- Private browsing.
- Chromium extensions where compatible.
- Multiple profiles.
- Secure profile storage.
- Bookmarks.
- History.
- Search engine selection.
- Proxy settings.
- Cookie management.
- Browser cache management.
- Session recovery.
- Crash recovery.
- Printing.
- Fullscreen.
- Picture-in-picture.
- Media playback.
- Security updates.

Do not disable Chromium's sandbox or security architecture to simplify development.

Keep privileged browser UI isolated from untrusted websites.

Handle native APIs, remote debugging and extension permissions securely.

Establish a sustainable process for incorporating Chromium security updates.

Do not consider the browser suitable for everyday use if its underlying engine is outdated or unmaintained.

## 25. Windows desktop application

The final browser must function as a standalone Windows desktop application.

It must not require:

- Visual Studio Code.
- A development server.
- Manually starting a terminal.
- Opening another browser to access it.

Provide:

- Compiled Windows executable.
- Application branding.
- Native window controls.
- Proper taskbar icon.
- Start menu entry.
- Desktop shortcut.
- Installation directory.
- Persistent browser profile.
- Windows installer.
- Uninstallation support.
- Optional default browser registration.
- Version information.

Investigate Ardia's existing Windows packaging infrastructure.

Use Inno Setup if suitable for the selected source revision.

Use a stable Windows application identity so pinned taskbar shortcuts work correctly.

Establish an installable development build early.

Keep development and production browser profiles separate.

Investigate code signing and secure software update distribution before public release.

## 26. Code quality

Write production-quality, maintainable code.

Requirements:

- Clear project structure.
- Strict TypeScript where compatible.
- Reusable components.
- Semantic HTML.
- Accessible interaction patterns.
- Centralised design tokens.
- Centralised animation primitives.
- Modular functionality.
- Clear separation of native and frontend responsibilities.
- Proper error handling.
- Secure defaults.
- Persistent settings with schema migration.
- Appropriate automated testing.
- Minimal unnecessary dependencies.

Do not create excessively large components.

Do not duplicate functionality that already exists in the browser.

Do not leave fake functionality, non-functional controls or placeholder statistics in the finished product.

If a capability cannot yet be implemented, clearly document its status rather than simulating it.

## 27. Testing and quality assurance

Test extensively throughout development.

Test:

- Browser startup.
- Website navigation.
- Tab creation and closure.
- Dragging and reordering.
- Workspace switching.
- Split-screen functionality.
- Keyboard shortcuts.
- Personalisation.
- Theme switching.
- Ad blocking.
- Developer tools.
- Read-aloud functionality.
- Session restoration.
- Downloads.
- Website permissions.
- Window resizing.
- Accessibility.
- Reduced motion.
- CPU usage.
- Memory usage.
- Animation performance.
- Windows installation.
- Taskbar launching.
- Crash recovery.

Test rapid and repeated input.

Attempt to interrupt and reverse animations while they are running.

Test unusual window sizes and display scaling.

Test on representative websites, including complex web applications.

Use actual performance measurements and relevant automated tests.

Fix issues before considering a feature complete.

## 28. Development phases

### Phase 1 — Foundations

- Inspect the repository.
- Establish a reliable Windows development environment.
- Build the original browser.
- Establish native integrations and security requirements.
- Create an installable Windows build.
- Verify native Chromium DevTools.
- Establish the design system.
- Implement the fundamental browser layout.

### Phase 2 — Signature browser experience

- Redesign the toolbar.
- Redesign tabs and sidebar.
- Implement the new-tab experience.
- Introduce the universal command palette.
- Implement workspaces.
- Implement split-screen browsing.
- Establish spring-based interactions.
- Implement native ad blocking.
- Implement essential appearance settings.

### Phase 3 — Personalisation and accessibility

- Complete the theme editor.
- Implement toolbar customisation.
- Implement configurable layouts.
- Complete keyboard navigation.
- Implement reduced-motion controls.
- Implement reading mode.
- Implement natural read aloud.

### Phase 4 — Advanced functionality

- Design inspection mode.
- Advanced ad-blocking controls.
- Website notes.
- Web annotations.
- Advanced screenshot functionality.
- Floating website windows.
- PDF enhancements.
- Saved browsing sessions.

### Phase 5 — Experimental features

- Local AI assistant.
- Semantic history search.
- Browser automations.
- Visual browsing history.
- Adaptive tools and interfaces.

### Phase 6 — Refinement and release

- Extensive debugging.
- Performance optimisation.
- Accessibility testing.
- Security review.
- Windows packaging.
- Final visual refinement.
- Documentation.
- Reliable update infrastructure.

## 29. Instructions for the development agent

Work systematically and proactively.

Before implementing a feature, inspect the existing code and determine whether the required functionality already exists.

Reuse existing browser capabilities wherever possible.

Make meaningful, testable changes rather than producing only recommendations.

Maintain a development roadmap documenting:

- Completed features.
- Features currently being implemented.
- Remaining features.
- Known bugs.
- Technical limitations.
- Security concerns.
- Important architectural decisions.

Keep the browser working between development phases.

Use version control and create logical commits.

Do not overwrite unrelated user changes.

Do not invent unsupported APIs or claim that a feature works without testing it.

Where native functionality is unavailable, determine what architectural work is required and document it clearly.

Make reasonable design decisions independently while respecting all established requirements.

Ask questions only when a decision materially affects the product and cannot reasonably be resolved from existing requirements.

Continually evaluate whether an addition makes the browser better or simply more complicated.

## 30. Final quality standard

The finished browser should feel like a carefully crafted premium desktop application, not a student project, a generic Chromium skin or a website pretending to be a browser.

It should be visually distinctive without being distracting.

It should be powerful without being overwhelming.

It should respond immediately, move naturally and allow the user to remain in control.

The browser should make everyday browsing, development, reading and research noticeably more enjoyable.

Every component, interaction and feature should contribute to that objective.

Begin by inspecting the repository, establishing a working Windows build, documenting the existing browser capabilities and implementing the first development phase. Continue incrementally, testing and refining each feature before moving on.