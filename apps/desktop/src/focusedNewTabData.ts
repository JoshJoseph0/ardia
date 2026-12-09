import type { HistoryEntry } from "../../browser/src/state/browser/types";

export const FOCUSED_NEW_TAB_WIDTH = 660;
export const FOCUSED_NEW_TAB_MARGIN = 48;

export function barWidth(viewWidth: number): number {
  return Math.max(1, Math.min(FOCUSED_NEW_TAB_WIDTH, Number.isFinite(viewWidth) ? viewWidth - FOCUSED_NEW_TAB_MARGIN : 1));
}

export function recentNewTabPages(history: readonly HistoryEntry[], limit = 3): HistoryEntry[] {
  const hosts = new Set<string>();
  const pages: HistoryEntry[] = [];
  for (const entry of history) {
    if (pages.length >= limit) break;
    try {
      const url = new URL(entry.url);
      if (url.protocol !== "https:" && url.protocol !== "http:") continue;
      if (url.username || url.password || hosts.has(url.hostname)) continue;
      hosts.add(url.hostname);
      pages.push(entry);
    } catch {
      continue;
    }
  }
  return pages;
}
