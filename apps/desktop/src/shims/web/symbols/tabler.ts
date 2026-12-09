/* Tabler Icons (MIT), original SVG geometry; see public/licenses/Tabler-MIT.txt. */
import type { SymbolLayer } from "./render";
const bodies: Readonly<Record<string, string>> = {
  "chevron.left": "<path d=\"M15 6l-6 6l6 6\" />",
  "chevron.right": "<path d=\"M9 6l6 6l-6 6\" />",
  "arrow.clockwise": "<path d=\"M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4\" />\n  <path d=\"M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4\" />",
  "magnifyingglass": "<path d=\"M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\" />\n  <path d=\"M21 21l-6 -6\" />",
  "plus": "<path d=\"M12 5l0 14\" />\n  <path d=\"M5 12l14 0\" />",
  "xmark": "<path d=\"M18 6l-12 12\" />\n  <path d=\"M6 6l12 12\" />",
  "gearshape": "<path d=\"M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065\" />\n  <path d=\"M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" />",
  "sidebar.left": "<path d=\"M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12\" />\n  <path d=\"M9 4l0 16\" />"
};
export function hasTablerIcon(name: string): boolean { return Object.hasOwn(bodies, name); }
export function tablerLayers(name: string): SymbolLayer[] | null {
  if (!hasTablerIcon(name)) return null;
  return [{ body: bodies[name]!, viewBox: 24, paint: "stroke", fits: { regular: [1.2, 1, 0, 0, 0.075, 0, 1] } }];
}
