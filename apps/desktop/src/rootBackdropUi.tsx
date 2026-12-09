import type { ComponentProps } from "react";
import { WindowBackdrop as BrowserWindowBackdrop, useTheme } from "../../browser/src/components/ui";
import { View } from "react-native";
import { NativeBackdropRoot } from "./shellAbove";

export * from "../../browser/src/components/ui";

export function WindowBackdrop(props: ComponentProps<typeof BrowserWindowBackdrop>) {
  const theme = useTheme();
  if (!theme.custom) return <View pointerEvents="none" style={[props.style, { backgroundColor: theme.dark ? "var(--ardia-dark-shell)" : "var(--ardia-shell)" }]} />;
  return (
    <NativeBackdropRoot.Provider value={true}>
      <BrowserWindowBackdrop {...props} />
    </NativeBackdropRoot.Provider>
  );
}
