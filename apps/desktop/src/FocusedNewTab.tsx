import { displayHost, hostOf } from "@ardia/core";
import { useLayoutEffect, useMemo, type CSSProperties } from "react";
import { useShallow } from "zustand/react/shallow";
import { StyleSheet, View } from "react-native";
import { useWindow, useWindowId, useWindowProfileId } from "../../browser/src/state/browser/hooks";
import { useBrowser } from "../../browser/src/state/browser/store";
import { historyOf, NO_HISTORY } from "../../browser/src/state/history/history";
import { useOnboarding } from "../../browser/src/state/onboarding/onboarding";
import { markNewTabBar } from "../../browser/src/state/omnibox/newTabMarks";
import { openFromBar, switchFromBar } from "../../browser/src/state/omnibox/openFromBar";
import { trackSuggestionChosen } from "../../browser/src/state/telemetry/track";
import { useHeroBarFocusWhenShownAgain } from "../../browser/src/state/tabs/newTabKeep";
import { newTab } from "../../browser/src/state/tabs/actions";
import { Favicon } from "../../browser/src/components/favicon/Favicon";
import { Omnibox } from "../../browser/src/components/omnibox/Omnibox";
import { PersonalizeButton } from "../../browser/src/components/ntp/Personalize";
import { tourAnchorRef } from "../../browser/src/components/onboarding/tour/anchors";
import { Symbol, font, typeFace, useTheme } from "../../browser/src/components/ui";
import { FOCUSED_NEW_TAB_MARGIN, FOCUSED_NEW_TAB_WIDTH, recentNewTabPages } from "./focusedNewTabData";
import "./focusedNewTab.css";

export { barWidth } from "./focusedNewTabData";

export function NewTabPage({ tabId, kept = false }: { tabId: string; toolbar?: boolean; kept?: boolean }) {
  const theme = useTheme();
  const windowId = useWindowId();
  const profileId = useWindowProfileId();
  const incognito = useWindow(windowId, (window) => window?.kind === "private");
  const onboarding = useOnboarding((state) => state.windowId === windowId);
  const history = useBrowser((state) => incognito ? NO_HISTORY : historyOf(state, profileId));
  const recent = useMemo(() => recentNewTabPages(history), [history]);
  const pinned = useBrowser(useShallow((state) => incognito ? [] : Object.values(state.tabs)
    .filter((tab) => tab.windowId === windowId && tab.profileId === profileId && tab.pin?.as === "tile" && /^https?:\/\//i.test(tab.url))
    .slice(0, 6)));
  useHeroBarFocusWhenShownAgain(windowId, tabId, kept);
  useLayoutEffect(() => {
    markNewTabBar("page", tabId);
    markNewTabBar("rest", tabId);
    return () => markNewTabBar("gone", tabId);
  }, [tabId]);
  const palette = {
    ...typeFace(),
    "--focused-ink": theme.textPrimary,
    "--focused-muted": theme.textSecondary,
    "--focused-surface": theme.panel,
    "--focused-hover": theme.toolbarHover,
    "--focused-accent": theme.accent,
    "--focused-edge": theme.divider,
    "--focused-search-size": `${36 * font.large.fontSize / 17}px`,
    "--focused-content-width": `${FOCUSED_NEW_TAB_WIDTH}px`,
    "--focused-content-margin": `${FOCUSED_NEW_TAB_MARGIN}px`,
    backgroundColor: theme.dark ? "var(--ardia-dark-shell)" : "var(--ardia-shell)",
  } as CSSProperties;

  const openRecent = (url: string) => {
    trackSuggestionChosen({ kind: "page", visited: true });
    openFromBar(url, tabId, "current");
  };

  return (
    <div className="focused-new-tab" style={palette}>
      <View ref={tourAnchorRef(windowId, "page")} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <main className="focused-new-tab-content" aria-label={incognito ? "New private tab" : "New tab"}>
        {incognito && <div className="focused-new-tab-private">
          <Symbol name="eyeglasses" size={22} color={theme.textSecondary} />
          <h1>Private browsing</h1>
          <p>History is not saved. Cookies and site data are cleared when all private windows close.</p>
        </div>}
        {!onboarding && <div className="focused-new-tab-bar">
          <Omnibox variant="hero" tabId={tabId} />
        </div>}
        {onboarding && <View ref={tourAnchorRef(windowId, "commandBar")} style={{ height: 112 }} />}
        {!onboarding && <div className="focused-new-tab-below">
          <button className="focused-new-tab-create" onClick={() => newTab(windowId, { profileId, newTabCommand: true })}>
            <Symbol name="plus" size={18} color={theme.accent} />
            <span>New tab</span>
            <kbd>Ctrl T</kbd>
          </button>
          {pinned.length > 0 && <nav className="focused-new-tab-pinned" aria-label="Pinned favourites">
            {pinned.map((tab) => <button key={tab.id} title={tab.customTitle || tab.title || displayHost(hostOf(tab.url))} aria-label={tab.customTitle || tab.title || displayHost(hostOf(tab.url))} onClick={() => {
              trackSuggestionChosen({ kind: "page", tabId: tab.id });
              switchFromBar(tab.id, tab.url, tabId, "current");
            }}>
              <Favicon url={tab.url} favicon={tab.favicon} size={20} profileId={profileId} />
            </button>)}
          </nav>}
          {recent.length > 0 && <nav className="focused-new-tab-recent" aria-label="Recently visited websites">
            <h2>Recent</h2>
            {recent.map((page) => <button key={page.url} title={page.title || displayHost(hostOf(page.url))} onClick={() => openRecent(page.url)}>
              <span className="focused-new-tab-favicon"><Favicon url={page.url} favicon={page.favicon} size={16} profileId={profileId} /></span>
              <span className="focused-new-tab-site">{displayHost(hostOf(page.url))}</span>
              <Symbol name="arrow.up.right" size={14} color={theme.textSecondary} />
            </button>)}
          </nav>}
        </div>}
      </main>
      <p className="focused-new-tab-shortcut"><kbd>Ctrl + L</kbd> to search</p>
      {!incognito && <PersonalizeButton windowId={windowId} />}
    </div>
  );
}
