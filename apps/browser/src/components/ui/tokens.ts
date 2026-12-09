import type { AreaLightPalette } from "@ardia/shaders";
import type { ProfileColor } from "../../lib/profileLook";
import { parseColor } from "../../lib/color";
import { font, radius, weight, withFace, withMono } from "./look";

export { font, lineHeight, monoFace, perLook, proseLineHeight, radius, sidebarFont, sidebarIconSize, sidebarLineHeight, sidebarPoints, typeFace, weight, withFace, withMono } from "./look";

export function withAlpha(color: string, alpha: number): string {
  const [r, g, b] = parseColor(color);
  return `rgba(${r},${g},${b},${alpha})`;
}

export const ink = { white: "#FFFFFF", black: "#000000", clear: "#00000000", neutralGrey: "#808080A6" } as const;

export const HIGH_CONTRAST_INK = { tab: 1, icon: 1, placeholder: 0.82, secondary: 0.82, tertiary: 0.7 } as const;

const darkRoles = {
  dark: true,
  grain: 0,
  card: "#14191F",
  cardEdge: "#303A45",
  divider: "#39434E",

  textPrimary: "#E7EBF0",
  textTab: "#E7EBF0",
  textSecondary: "#ADB7C1",
  textTertiary: "#9AA6B2",
  icon: "#E7EBF0",
  iconDisabled: "#F7F5FF4D",
  mark: "#FFFFFF",

  tabHover: "#26303B",
  tabPressed: "#303C49",
  tabSelected: "#1C232B",
  tabSelectedText: "#E7EBF0",
  tabSelectedBorder: ["#39434E", "#39434E"] as [string, string],
  tabSelectedShadow: "rgba(0,0,0,0.12)",
  tabSelectedShadowRadius: 4,
  pinnedResting: "rgba(255,255,255,0.1)",
  pinnedRestingStroke: "rgba(255,255,255,0.14)",
  pinnedSelectedFill: "rgba(255,255,255,0.25)",
  pinnedSelectedRim: "rgba(0,0,0,0.85)",
  pinnedSelectedOutline: "rgba(255,255,255,0.2)",

  toolbarHover: "rgba(255,255,255,0.1)",
  toolbarPressed: "rgba(255,255,255,0.18)",
  urlPill: "rgba(255,255,255,0.07)",

  panel: "#1C232B",
  panelBorder: "#39434E",
  panelShadowOpacity: 0.5,
  scrim: "rgba(0,0,0,0.35)",
  rowSelected: "rgba(255,255,255,0.22)",
  rowHover: "#29333E",
  commandBarSelected: "rgba(255,255,255,0.145)",
  commandBarHover: "rgba(120,125,134,0.32)",
  selection: "rgba(120,125,134,0.7)",
  placeholder: "#ADB7C1",
  chipBorder: "rgba(255,255,255,0.15)",
  chipText: "#ADB7C1",
  goButton: "#E7EBF0",
  goButtonHover: "#FFFFFF",
  goButtonPressed: "#CDD5DF",
  goButtonIdle: "rgba(255,255,255,0.08)",

  ntpBarSolid: "#1C232B",
  ntpBarBorder: "#39434E",
  accent: "#9BAAFF",
  faviconTile: "rgba(247,245,255,0.2)",
  dropZoneFill: "rgba(255,255,255,0.06)",

  popoverFill: "rgba(28,35,43,0.97)",
  popoverTint: "rgba(28,35,43,0.88)",
  popoverBorder: "rgba(255,255,255,0.14)",
  popoverRowPressed: "rgba(255,255,255,0.12)",
  promptFill: "rgba(255,255,255,0.1)",
  promptFillHover: "rgba(255,255,255,0.14)",
  promptFillPressed: "rgba(255,255,255,0.18)",
  toggleOff: "rgba(255,255,255,0.16)",

  tooltipFill: "#1C232B",
  tooltipRing: "rgba(0,0,0,0.4)",
  tooltipText: "#E7EBF0",
  onPrimary: "#000000",
  ringRadioFill: "rgba(255,255,255,0.1)",
  ringRadioBorder: "rgba(255,255,255,0.25)",
  ringRadioOn: "#FFFFFF",
  hudCloseFill: "#FFFFFF14",
  hudCloseHover: "#FFFFFF4D",
  hudCloseBorder: "#FFFFFF1F",
  hudCloseGlyph: "#FFFFFFE6",

  groupFill: "rgba(255,255,255,0.045)",
  groupBorder: "rgba(255,255,255,0.07)",
  control: "rgba(255,255,255,0.1)",
  controlHover: "rgba(255,255,255,0.14)",
  controlPressed: "rgba(255,255,255,0.2)",
  controlBorder: "rgba(255,255,255,0.08)",
  field: "rgba(0,0,0,0.25)",
  fieldBorder: "#465361",
  switchOff: "rgba(255,255,255,0.14)",
  knobBorder: "rgba(0,0,0,0.12)",
  formAccent: "#4058E8",
  formAccentPressed: "#3043BC",
  onAccent: "#FFFFFF",
  destructive: "#FF453A",
  warning: "#FF9F0A",
  success: "#30D158",
  searchFlash: "rgba(10,132,255,0.22)",
  badgeFill: "rgba(255,255,255,0.15)",
  chipFill: "rgba(255,255,255,0.1)",
  progressTrack: "#465361",
  toastFill: "rgba(28,35,43,0.97)",
};

export type ColorRoles = typeof darkRoles;

const lightRoles: ColorRoles = {
  dark: false,
  grain: 0,
  card: "#FFFFFF",
  cardEdge: "#D4DBDF",
  divider: "#D4DBDF",

  textPrimary: "#20242A",
  textTab: "#20242A",
  textSecondary: "#616B73",
  textTertiary: "#616B73",
  icon: "#20242A",
  iconDisabled: "#0000004D",
  mark: "#20242A",

  tabHover: "#F2F5F6",
  tabPressed: "#E2E7EA",
  tabSelected: "#FFFFFF",
  tabSelectedText: "#20242A",
  tabSelectedBorder: ["#FFFFFF", "#FFFFFF"],
  tabSelectedShadow: "rgba(33,43,59,0.04)",
  tabSelectedShadowRadius: 4,
  pinnedResting: "rgba(255,255,255,0.65)",
  pinnedRestingStroke: "#D4DBDF",
  pinnedSelectedFill: "#FFFFFF",
  pinnedSelectedRim: "rgba(0,0,0,0.12)",
  pinnedSelectedOutline: "rgba(255,255,255,0.98)",

  toolbarHover: "#F2F5F6",
  toolbarPressed: "#E2E7EA",
  urlPill: "#F2F5F6",

  panel: "#FFFFFF",
  panelBorder: "#D4DBDF",
  panelShadowOpacity: 0.18,
  scrim: "rgba(0,0,0,0.15)",
  rowSelected: "rgba(15,24,44,0.08)",
  rowHover: "#F2F5F6",
  commandBarSelected: "rgba(15,24,44,0.08)",
  commandBarHover: "#F2F5F6",
  selection: "rgba(120,125,134,0.4)",
  placeholder: "#616B73",
  chipBorder: "rgba(0,0,0,0.12)",
  chipText: "#616B73",
  goButton: "#20242A",
  goButtonHover: "#303840",
  goButtonPressed: "#14191F",
  goButtonIdle: "rgba(0,0,0,0.06)",

  ntpBarSolid: "#FFFFFF",
  ntpBarBorder: "#D4DBDF",
  accent: "#4058E8",
  faviconTile: "rgba(0,0,0,0.13)",
  dropZoneFill: "rgba(0,0,0,0.04)",

  popoverFill: "rgba(255,255,255,0.96)",
  popoverTint: "rgba(255,255,255,0.7)",
  popoverBorder: "rgba(0,0,0,0.12)",
  popoverRowPressed: "rgba(0,0,0,0.1)",
  promptFill: "rgba(0,0,0,0.06)",
  promptFillHover: "rgba(0,0,0,0.09)",
  promptFillPressed: "rgba(0,0,0,0.12)",
  toggleOff: "rgba(0,0,0,0.12)",

  tooltipFill: "#FFFFFF",
  tooltipRing: "rgba(0,0,0,0.12)",
  tooltipText: "#20242A",
  onPrimary: "#FFFFFF",
  ringRadioFill: "#FFFFFF",
  ringRadioBorder: "rgba(0,0,0,0.2)",
  ringRadioOn: "#000000",
  hudCloseFill: "#00000033",
  hudCloseHover: "#0000004D",
  hudCloseBorder: "#00000014",
  hudCloseGlyph: "#FFFFFFE6",

  groupFill: "rgba(0,0,0,0.028)",
  groupBorder: "rgba(0,0,0,0.07)",
  control: "#FFFFFF",
  controlHover: "#F2F5F6",
  controlPressed: "#E2E7EA",
  controlBorder: "#D4DBDF",
  field: "#FFFFFF",
  fieldBorder: "#D4DBDF",
  switchOff: "rgba(0,0,0,0.1)",
  knobBorder: "rgba(0,0,0,0.12)",
  formAccent: "#4058E8",
  formAccentPressed: "#3043BC",
  onAccent: "#FFFFFF",
  destructive: "#FF3B30",
  warning: "#FF9500",
  success: "#34C759",
  searchFlash: "rgba(64,88,232,0.16)",
  badgeFill: "rgba(0,0,0,0.15)",
  chipFill: "rgba(0,0,0,0.06)",
  progressTrack: "#D4DBDF",
  toastFill: "rgba(255,255,255,0.92)",
};

export const colorRoles = { dark: darkRoles, light: lightRoles } as const;

export const fieldInk = { caret: { dark: "#FFFFFF", light: "#787D86" }, quietGlyphLight: "#0000007A" } as const;

export const popoverMenuMaterial = { light: "rgba(246,246,246,0.72)", dark: "rgba(40,40,42,0.72)" } as const;

export type ColorRole = { [K in keyof ColorRoles]: ColorRoles[K] extends string ? K : never }[keyof ColorRoles];

export const closeOnArt = { rest: "rgba(255,255,255,0.1)", hover: "rgba(255,255,255,0.2)", pressed: "rgba(255,255,255,0.3)", glyph: "#FFFFFF8C" } as const;

export const arcSelectedFill = { dark: "rgba(255,255,255,0.24)", light: "rgba(255,255,255,0.8)" } as const;

type SiteToolbarRoles = {
  text: string;
  secondary: string;
  icon: string;
  iconDisabled: string;
  hover: string;
  pressed: string;
  pill: string;
  divider: string;
};

export const siteToolbarRoles: { onLight: SiteToolbarRoles; onDark: SiteToolbarRoles } = {
  onLight: {
    text: "#000000E6",
    secondary: "#00000080",
    icon: "#000000C6",
    iconDisabled: "#00000040",
    hover: "rgba(0,0,0,0.07)",
    pressed: "rgba(0,0,0,0.12)",
    pill: "rgba(0,0,0,0.06)",
    divider: "rgba(0,0,0,0.1)",
  },
  onDark: {
    text: "#FFFFFF",
    secondary: "#FFFFFF99",
    icon: "#FFFFFFD9",
    iconDisabled: "#FFFFFF4D",
    hover: "rgba(255,255,255,0.14)",
    pressed: "rgba(255,255,255,0.22)",
    pill: "rgba(255,255,255,0.1)",
    divider: "rgba(255,255,255,0.12)",
  },
};

export type ProfileColorSpec = {
  name: string;
  swatch: string;
  palette: AreaLightPalette | null;
  powerUp?: string;
  tint?: string;
  action?: string;
};

export const PROFILE_COLORS: Record<ProfileColor, ProfileColorSpec> = {
  plum: {
    name: "Plum",
    swatch: "#C07A98",
    powerUp: "#B5556B",
    tint: "#B25B6B",
    action: "#DD899B",
    palette: "pink",
  },
  blue: { name: "Blue", swatch: "#4691C3", palette: "blue" },
  purple: { name: "Purple", swatch: "#7873AF", palette: "purple" },
  pink: { name: "Pink", swatch: "#D37B8B", palette: "pink" },
  red: { name: "Red", swatch: "#C1575C", palette: "red" },
  orange: { name: "Orange", swatch: "#D87249", palette: "orange" },
  yellow: { name: "Yellow", swatch: "#E3AC38", palette: "yellow" },
  green: { name: "Green", swatch: "#3EB489", palette: "green" },
  neutral: { name: "Neutral", swatch: "#8E8E93", palette: null },
};

export const INCOGNITO_TINT = "#3A3A3C";

export const space = {
  none: 0,
  xxs: 2,
  xs: 4,
  s: 6,
  m: 8,
  ml: 10,
  l: 12,
  xl: 16,
  xxl: 20,
  xxxl: 24,
  huge: 32,
} as const;

export type Space = keyof typeof space;

export type Radius = keyof typeof radius;

export const concentric = (outer: number, inset: number) => Math.max(0, outer - inset);

export const continuousCorners = (borderRadius: number) => ({ borderRadius, borderCurve: "continuous" as const });
export const clippedContinuousCorners = (borderRadius: number) => ({ ...continuousCorners(borderRadius), overflow: "hidden" as const });

export const capsule = (height: number) => height / 2;

export type TypeSize = keyof typeof font;

export const tabularNums = { fontVariant: ["tabular-nums"] as "tabular-nums"[] };

export const tracking = { tight: -0.4, caps: 0.4, wide: 1.2 } as const;

const DISPLAY = {
  title: { fontSize: 22 },
  large: { fontSize: 26, letterSpacing: tracking.tight },
  code: { fontSize: 26, letterSpacing: 3 },
  wordmark: { fontSize: 64, letterSpacing: -1.5 },
} as const;

export const display = {
  get title() { return withFace(DISPLAY.title); },
  get large() { return withFace(DISPLAY.large); },
  get code() { return withMono(DISPLAY.code); },
  wordmark: DISPLAY.wordmark,
};

export type Weight = keyof typeof weight;

export type ShadowLevel = { color: string; opacity: { dark: number; light: number }; panelShare?: number; radius: number; offset: [number, number] };

export const shadow = {
  tooltip: { color: "#000000", opacity: { dark: 0.15, light: 0.08 }, radius: 4, offset: [0, 1] },
  popover: { color: "#000000", opacity: { dark: 0.45, light: 0.16 }, radius: 18, offset: [0, 8] },
  dialog: { color: "#000000", opacity: { dark: darkRoles.panelShadowOpacity, light: lightRoles.panelShadowOpacity }, panelShare: 1, radius: 24, offset: [0, 10] },
  card: { color: "#000000", opacity: { dark: darkRoles.panelShadowOpacity * 0.8, light: lightRoles.panelShadowOpacity * 0.8 }, panelShare: 0.8, radius: 16, offset: [0, 6] },
  sheet: { color: "#000000", opacity: { dark: darkRoles.panelShadowOpacity, light: lightRoles.panelShadowOpacity }, panelShare: 1, radius: 20, offset: [0, 8] },
  peek: { color: "#000000", opacity: { dark: darkRoles.panelShadowOpacity, light: lightRoles.panelShadowOpacity }, panelShare: 1, radius: 20, offset: [0, 6] },
} satisfies Record<string, ShadowLevel>;

export type Shadow = keyof typeof shadow;

export const hairline = { panel: 0.5, ring: 0.5 } as const;

export const swatch = { size: 20, inset: 2, ring: 2, gap: space.m } as const;

export const opacity = { disabled: 0.45 } as const;

export const TOOLTIP = { padX: 6.5, padY: 5, get radius() { return radius.control; } };

export const emptyState = { icon: 30, iconBox: 40, liftBottom: 80, subtitleMaxWidth: 360 } as const;

export const iconButton = {
  xs: { box: 20, glyph: 9 },
  s: { box: 22, glyph: 10 },
  m: { box: 24, glyph: 11 },
  l: { box: 26, glyph: 12 },
  toolbar: { box: 30, glyph: 15 },
} as const;

export type IconButtonSize = keyof typeof iconButton;

export const pillHeight = { prompt: 28, m: 24, l: 30, xl: 36 } as const;

export const stepperSize = { width: 24, height: 20 } as const;

export const sheetWidth = { xs: 320, s: 420, m: 440, l: 480, xl: 560 } as const;

export type SheetSize = keyof typeof sheetWidth;

export const toastLayout = { bottom: space.xxxl, edge: space.l, maxWidth: 420, twoActionMaxWidth: 600 } as const;

export const POPOVER_WIDTH = { s: 300, m: 340, l: 360 } as const;
