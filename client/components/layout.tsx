import { Icon } from "@getpaseo/plugin/client/react-native";
import React, { useContext, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { finiteNumber, list, nodes, optionalText, text, type Props } from "../../shared/logic/values";
import { useGridColumns } from "./grid-layout";
import { isButtonLike, RenderNode, RenderNodes } from "../node-renderer";
import { CardDepthContext, propsKey, usePersistedState, useUiRuntime } from "../runtime";

export function Card({ props }: { props: Props }) {
  const { theme, compact } = useUiRuntime();
  const depth = useContext(CardDepthContext);
  const title = optionalText(props.title);
  const children = nodes(props.children);

  return (
    <CardDepthContext.Provider value={depth + 1}>
      <View
        style={{
          borderRadius: 12,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: depth === 0 ? theme.colors.surface1 : theme.colors.surface2,
          padding: compact ? 12 : 16,
          gap: compact ? 10 : 12,
        }}
      >
        {title !== null && title.trim() !== "" ? (
          <Text
            selectable
            style={{
              color: theme.colors.foreground,
              fontSize: depth === 0 ? 15 : 13.5,
              fontWeight: "600",
            }}
          >
            {title}
          </Text>
        ) : null}
        <View style={{ gap: compact ? 8 : 10 }}>
          <RenderNodes nodes={children} />
        </View>
      </View>
    </CardDepthContext.Provider>
  );
}

export function Row({ props }: { props: Props }) {
  const { compact } = useUiRuntime();
  const children = nodes(props.children);
  const gap = compact ? 8 : 12;
  const { columns, onLayout } = useGridColumns(children.length, 160, gap, { compact });
  // Equal columns suit content; a row of buttons reads as one group instead.
  if (children.length > 0 && children.every(isButtonLike)) return <RenderNodes nodes={children} />;
  return (
    <View
      onLayout={onLayout}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gridAutoRows: "1fr",
        gap,
        alignItems: "stretch",
      }}
    >
      {children.map((child, idx) => (
        <View
          key={`${child.key}:${idx}`}
          style={{
            minWidth: 0,
            // The outer grid stretches this cell to the tallest item and the
            // inner one-cell grid makes the component fill the cell.
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            alignItems: "stretch",
          }}
        >
          <RenderNode node={child} />
        </View>
      ))}
    </View>
  );
}

export function Stack({ props }: { props: Props }) {
  const { compact } = useUiRuntime();
  const children = nodes(props.children);
  return (
    <View style={{ gap: compact ? 8 : 10 }}>
      <RenderNodes nodes={children} />
    </View>
  );
}

export function Grid({ props }: { props: Props }) {
  const { compact } = useUiRuntime();
  const children = nodes(props.children);
  const requestedCols = finiteNumber(props.columns);
  const wanted = compact ? 1 : Math.max(1, Math.min(4, requestedCols ? Math.round(requestedCols) : 2));
  // Do not open empty tracks when the caller asks for more columns than items.
  const cols = Math.max(1, Math.min(wanted, children.length));
  return (
    <View
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gridAutoRows: "1fr",
        gap: compact ? 8 : 10,
        alignItems: "stretch",
      }}
    >
      {children.map((child, idx) => (
        <View
          key={`${child.key}:${idx}`}
          style={{
            minWidth: 0,
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            alignItems: "stretch",
          }}
        >
          <RenderNode node={child} />
        </View>
      ))}
    </View>
  );
}

export function Tabs({ props }: { props: Props }) {
  const { theme } = useUiRuntime();
  const labels = list(props.labels).map((item) => text(item));
  const children = nodes(props.children);
  const [selected, setSelected] = usePersistedState<number>(
    `tabs:${propsKey(labels)}`,
    0,
    (v) => (typeof v === "number" && v >= 0 && v < labels.length ? v : null),
  );
  const activeIdx = Math.min(Math.max(0, selected), Math.max(0, labels.length - 1));
  const activeChild = children[activeIdx];

  return (
    <View style={{ gap: 10 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View
          style={{
            flexDirection: "row",
            gap: 4,
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: theme.colors.border,
            paddingBottom: 6,
          }}
        >
          {labels.map((label, index) => {
            const active = index === activeIdx;
            return (
              <Pressable
                key={`${label}:${index}`}
                accessibilityRole="tab"
                onPress={() => setSelected(index)}
                style={{
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  borderRadius: 6,
                  flexShrink: 0,
                  backgroundColor: active ? theme.colors.surface2 : "transparent",
                }}
              >
                <Text
                  style={{
                    color: active ? theme.colors.foreground : theme.colors.foregroundMuted,
                    fontSize: 12.5,
                    fontWeight: active ? "600" : "400",
                  }}
                >
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      {activeChild ? <RenderNode node={activeChild} /> : null}
    </View>
  );
}

export function Details({ props }: { props: Props }) {
  const { theme } = useUiRuntime();
  const title = text(props.title);
  const children = nodes(props.children);
  const initialOpen = props.open === true;
  const [open, setOpen] = useState(initialOpen);

  return (
    <View
      style={{
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden",
      }}
    >
      <Pressable
        accessibilityRole="button"
        onPress={() => setOpen((prev) => !prev)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 12,
          paddingVertical: 9,
          gap: 8,
        }}
      >
        <Text style={{ color: theme.colors.foreground, fontSize: 13, fontWeight: "500", flex: 1 }}>
          {title}
        </Text>
        <Icon
          name={open ? "ChevronDown" : "ChevronRight"}
          size={14}
          color={theme.colors.foregroundMuted}
        />
      </Pressable>
      {open ? (
        <View
          style={{
            borderTopWidth: StyleSheet.hairlineWidth,
            borderTopColor: theme.colors.border,
            padding: 12,
            gap: 8,
          }}
        >
          <RenderNodes nodes={children} />
        </View>
      ) : null}
    </View>
  );
}

export function Divider() {
  const { theme } = useUiRuntime();
  return (
    <View
      style={{
        height: StyleSheet.hairlineWidth,
        backgroundColor: theme.colors.border,
        marginVertical: 4,
      }}
    />
  );
}

export function Carousel({ props }: { props: Props }) {
  const { compact } = useUiRuntime();
  const children = nodes(props.children);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={!compact}>
      <View style={{ flexDirection: "row", gap: 12, paddingVertical: 2 }}>
        {children.map((child, idx) => (
          <View
            key={`${child.key}:${idx}`}
            style={{
              width: compact ? 260 : 320,
              flexShrink: 0,
              // Same one-cell grid trick as Row: the horizontal strip stretches
              // the slot to the tallest slide, and the card fills the slot.
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr)",
              alignItems: "stretch",
            }}
          >
            <RenderNode node={child} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

/** `When(condition, children)`: the readable alternative to a ternary in a children list. */
export function When({ props }: { props: Props }) {
  const condition = props.condition;
  const shown = condition !== null && condition !== undefined && condition !== false && condition !== 0 && condition !== "";
  if (!shown) return null;
  return <RenderNodes nodes={nodes(props.children)} />;
}
