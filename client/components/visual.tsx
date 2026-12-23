import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { finiteNumber, optionalText, text, type Props } from "../../shared/logic/values";
import { useUiRuntime } from "../runtime";
import { canRenderWebIframe, mountSandboxedAppIframe } from "../web";

/**
 * `Visual(html, title?, height?)`: a self-contained HTML mini-app embedded in
 * a normal Card, with the same sandbox and CSP as the standalone ```app fence.
 * The iframe reports its own height through the shared mount bridge.
 */
export function Visual({ props }: { props: Props }) {
  const { theme } = useUiRuntime();
  const html = text(props.html);
  const title = optionalText(props.title);
  const initialHeight = Math.max(80, Math.round(finiteNumber(props.height) ?? 220));
  const [height, setHeight] = useState(initialHeight);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<View | null>(null);
  const webSupported = canRenderWebIframe();

  useEffect(() => {
    if (!webSupported || !containerRef.current) return;
    setError(null);
    return mountSandboxedAppIframe(containerRef.current, {
      html,
      theme,
      height: initialHeight,
      onHeight: setHeight,
      onError: setError,
    });
  }, [html, theme, webSupported, initialHeight]);

  return (
    <View
      style={{
        borderRadius: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface1,
        overflow: "hidden",
      }}
    >
      {title !== null && title.trim() !== "" ? (
        <View
          style={{
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: theme.colors.border,
          }}
        >
          <Text style={{ color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }}>
            {title.trim()}
          </Text>
        </View>
      ) : null}
      {webSupported ? (
        <View ref={containerRef} style={{ width: "100%", minHeight: height }} />
      ) : (
        <View style={{ padding: 12, gap: 6 }}>
          <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12 }}>
            Interactive HTML (open on desktop or web to run):
          </Text>
          <Text selectable style={{ color: theme.colors.foreground, fontFamily: "monospace", fontSize: 11.5 }}>
            {html}
          </Text>
        </View>
      )}
      {error ? (
        <Text style={{ color: theme.colors.statusDanger, fontSize: 11.5, paddingHorizontal: 12, paddingBottom: 8 }}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}
