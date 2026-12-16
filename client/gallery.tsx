import type { PluginTheme } from "@getpaseo/plugin";
import {
  useRpc,
  useSettings,
  type PluginScreenProps,
  type PluginSidebarItemProps,
  type PluginWorkspacePanelProps,
} from "@getpaseo/plugin/client";
import { Icon, TextInput, useToast } from "@getpaseo/plugin/client/react-native";
import { SidebarRow } from "@getpaseo/plugin/client/ui";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { COMPONENTS, componentSignature, type ComponentGroup, type ComponentName } from "../shared/core/catalog";

const COMPONENT_COUNT = Object.keys(COMPONENTS).length;

/** Source of every example already read, so switching groups back is instant. */
const SPEC_CACHE = new Map<string, string>();
const SPEC_CACHE_LIMIT = 256;

function rememberSpec(file: string, source: string): void {
  if (!SPEC_CACHE.has(file) && SPEC_CACHE.size >= SPEC_CACHE_LIMIT) {
    const oldest = SPEC_CACHE.keys().next().value;
    if (oldest !== undefined) SPEC_CACHE.delete(oldest);
  }
  SPEC_CACHE.set(file, source);
}

function describeError(cause: unknown): string {
  if (cause instanceof Error) {
    return cause.name === "AbortError" ? "请求被取消" : cause.message;
  }
  return String(cause);
}

const GROUP_LABELS: Record<ComponentGroup, string> = {
  Layout: "布局",
  Content: "内容",
  Media: "媒体",
  Data: "数据",
  Inputs: "输入",
  Widgets: "小组件",
  Project: "项目",
  Dev: "开发",
  Manage: "管理",
  Evidence: "证据",
};
import { componentsIn, GALLERY_GROUPS, searchComponents } from "../shared/logic/gallery-search";
import { galleryGetRpc, galleryListRpc } from "../shared/rpc";
import { genuiSettings } from "../shared/settings";
import { SpecBlockView } from "./live-ui";
import type { UiRuntime } from "./runtime";

const PLAYGROUND_SPEC = `$seats = 12
$plan = "Pro"
price = $plan == "Pro" ? 29 : 12
Card("Interactive Pricing Calculator", [
  Row([Choice($plan, ["Basic", "Pro"]), Slider($seats, 1, 50, label: "Seats")]),
  Row([
    Metric("Per seat", "$" + fmt(price)),
    Metric("Monthly total", "$" + fmt(price * $seats), tone: "good")
  ]),
  Button("Select " + $plan + " (" + $seats + " seats)", Send("Selected " + $plan + " with " + $seats + " seats"), variant: "primary")
])`;

function isComponent(name: string): name is ComponentName {
  return Object.hasOwn(COMPONENTS, name);
}

function componentOfFile(file: string): ComponentName | null {
  const prefix = file.replace(/\.ui$/, "").split("-")[0] ?? "";
  return isComponent(prefix) ? prefix : null;
}

export function GallerySidebarItem({ currentScreen, openScreen }: PluginSidebarItemProps) {
  const settings = useSettings(genuiSettings);
  if (settings.status === "ready" && !settings.values.sidebarItem) return null;
  return (
    <SidebarRow
      icon="LayoutGrid"
      label="Gen-UI 组件画廊"
      active={currentScreen?.screenId === "gallery"}
      onPress={() => openScreen({ screenId: "gallery" })}
    />
  );
}

export function GalleryScreen(
  props: PluginScreenProps & { playAudio: UiRuntime["playAudio"] },
) {
  return (
    <GalleryBody
      theme={props.theme}
      compact={props.layout.compact}
      platform={props.layout.platform}
      playAudio={props.playAudio}
      initialComponent={props.params.component ?? null}
    />
  );
}

export function GalleryWorkspacePanel(
  props: PluginWorkspacePanelProps & { playAudio: UiRuntime["playAudio"] },
) {
  return (
    <GalleryBody
      theme={props.theme}
      compact={props.layout.compact}
      platform={props.layout.platform}
      playAudio={props.playAudio}
      initialComponent={null}
    />
  );
}

function GalleryBody({
  theme,
  compact,
  platform,
  playAudio,
  initialComponent,
}: {
  theme: PluginTheme;
  compact: boolean;
  platform: "ios" | "android" | "web";
  playAudio: UiRuntime["playAudio"];
  initialComponent: string | null;
}) {
  const listGallery = useRpc(galleryListRpc);
  const [files, setFiles] = useState<string[]>([]);
  const [activeGroup, setActiveGroup] = useState<ComponentGroup>("Layout");
  const [selectedComponent, setSelectedComponent] = useState<ComponentName | null>(
    initialComponent && isComponent(initialComponent) ? initialComponent : null,
  );
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<"browse" | "playground">("browse");
  const [playgroundCode, setPlaygroundCode] = useState(PLAYGROUND_SPEC);

  useEffect(() => {
    let live = true;
    void listGallery({}).then((res) => {
      if (live) setFiles(res.names);
    });
    return () => {
      live = false;
    };
  }, [listGallery]);

  const byComponent = useMemo(() => {
    const map = new Map<ComponentName, string[]>();
    for (const f of files) {
      const comp = componentOfFile(f);
      if (!comp) continue;
      map.set(comp, [...(map.get(comp) ?? []), f]);
    }
    return map;
  }, [files]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return null;
    return searchComponents(query, byComponent).map((m) => m.name);
  }, [byComponent, query]);

  const visibleComponents: ComponentName[] = useMemo(() => {
    if (selectedComponent) return [selectedComponent];
    if (searchResults) return searchResults;
    return componentsIn(activeGroup);
  }, [activeGroup, searchResults, selectedComponent]);

  const toast = useToast();
  const sendPreview = useCallback(
    async (msg: string) => {
      toast.show(`预览模式，将发送：${msg}`, { variant: "info" });
    },
    [toast],
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.surface0 }}
      contentContainerStyle={{
        padding: compact ? 14 : 24,
        gap: 16,
        maxWidth: 960,
        width: "100%",
        alignSelf: "center",
      }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <View style={{ gap: 2, flex: 1 }}>
          <Text style={{ color: theme.colors.foreground, fontSize: compact ? 18 : 22, fontWeight: "700" }}>
            交互式 UI 组件画廊
          </Text>
          <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12.5 }}>
            {COMPONENT_COUNT} 个组件 · 10 个分组 · {files.length} 个实时示例
          </Text>
        </View>
        <View style={{ flexDirection: "row", gap: 6 }}>
          {(["browse", "playground"] as const).map((tab) => {
            const active = mode === tab;
            return (
              <Pressable
                key={tab}
                onPress={() => setMode(tab)}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 8,
                  backgroundColor: active ? theme.colors.accent : theme.colors.surface1,
                }}
              >
                <Text
                  style={{
                    color: active ? theme.colors.accentForeground : theme.colors.foreground,
                    fontSize: 12.5,
                    fontWeight: "600",
                  }}
                >
                  {tab === "browse" ? "浏览" : "演练场"}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {mode === "playground" ? (
        <View style={{ gap: 12 }}>
          <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12.5 }}>
            编辑下方 ```ui 声明代码，实时预览交互效果：
          </Text>
          <TextInput
            multiline
            value={playgroundCode}
            onChangeText={setPlaygroundCode}
            style={{
              minHeight: 160,
              borderRadius: 10,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.surface1,
              color: theme.colors.foreground,
              fontFamily: "monospace",
              fontSize: 12.5,
              padding: 12,
              textAlignVertical: "top",
            }}
          />
          <SpecBlockView
            code={playgroundCode}
            complete={true}
            stateKey="paseo.genui.playground"
            scope="gallery"
            send={sendPreview}
            openFile={null}
            playAudio={playAudio}
            theme={theme}
            compact={compact}
            platform={platform}
          />
        </View>
      ) : (
        <>
          <View style={{ gap: 10 }}>
            <TextInput
              value={query}
              onChangeText={(txt) => {
                setQuery(txt);
                if (txt.trim()) setSelectedComponent(null);
              }}
              placeholder={`搜索 ${COMPONENT_COUNT} 个组件（如 Table、Chart、Diagram、Decision、Plan）…`}
              placeholderTextColor={theme.colors.foregroundMuted}
              style={{
                borderRadius: 8,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.surface1,
                color: theme.colors.foreground,
                paddingHorizontal: 12,
                paddingVertical: 8,
                fontSize: 13,
              }}
            />

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={{ flexDirection: "row", gap: 6 }}>
                {GALLERY_GROUPS.map((group) => {
                  const active = !selectedComponent && !query.trim() && activeGroup === group;
                  return (
                    <Pressable
                      key={group}
                      onPress={() => {
                        setActiveGroup(group);
                        setSelectedComponent(null);
                        setQuery("");
                      }}
                      style={{
                        paddingHorizontal: 10,
                        paddingVertical: 6,
                        borderRadius: 999,
                        backgroundColor: active ? theme.colors.accent : theme.colors.surface1,
                        borderWidth: StyleSheet.hairlineWidth,
                        borderColor: active ? theme.colors.foregroundMuted : theme.colors.border,
                      }}
                    >
                      <Text
                        style={{
                          color: active ? theme.colors.accentForeground : theme.colors.foreground,
                          fontSize: 12,
                          fontWeight: active ? "600" : "400",
                        }}
                      >
                        {GROUP_LABELS[group]} ({componentsIn(group).length})
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>

            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
              {componentsIn(activeGroup).map((comp) => {
                const active = selectedComponent === comp;
                return (
                  <Pressable
                    key={comp}
                    onPress={() => setSelectedComponent(active ? null : comp)}
                    style={{
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 6,
                      backgroundColor: active ? theme.colors.surface2 : "transparent",
                      borderWidth: StyleSheet.hairlineWidth,
                      borderColor: active ? theme.colors.foregroundMuted : theme.colors.border,
                    }}
                  >
                    <Text
                      style={{
                        color: active ? theme.colors.foreground : theme.colors.foregroundMuted,
                        fontSize: 11.5,
                        fontFamily: "monospace",
                      }}
                    >
                      {comp}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={{ gap: 20 }}>
            {visibleComponents.map((comp) => (
              <GalleryComponentSection
                key={comp}
                name={comp}
                files={byComponent.get(comp) ?? []}
                theme={theme}
                compact={compact}
                platform={platform}
                playAudio={playAudio}
                send={sendPreview}
              />
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
}

function GalleryComponentSection({
  name,
  files,
  theme,
  compact,
  platform,
  playAudio,
  send,
}: {
  name: ComponentName;
  files: readonly string[];
  theme: PluginTheme;
  compact: boolean;
  platform: "ios" | "android" | "web";
  playAudio: UiRuntime["playAudio"];
  send(text: string): Promise<void>;
}) {
  const [expandedAll, setExpandedAll] = useState(false);
  const shownFiles = expandedAll ? files : files.slice(0, 1);

  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ color: theme.colors.foreground, fontSize: 15, fontWeight: "700" }}>{name}</Text>
          <Text
            selectable
            style={{ color: theme.colors.foregroundMuted, fontSize: 11.5, fontFamily: "monospace" }}
          >
            {componentSignature(name)}
          </Text>
        </View>
        {files.length > 1 ? (
          <Pressable onPress={() => setExpandedAll((e) => !e)}>
            <Text style={{ color: theme.colors.accent, fontSize: 12 }}>
              {expandedAll ? "仅看主示例" : `查看全部 ${files.length} 个示例`}
            </Text>
          </Pressable>
        ) : null}
      </View>
      {shownFiles.map((file) => (
        <GalleryExampleCard
          key={file}
          file={file}
          theme={theme}
          compact={compact}
          platform={platform}
          playAudio={playAudio}
          send={send}
        />
      ))}
    </View>
  );
}

function GalleryExampleCard({
  file,
  theme,
  compact,
  platform,
  playAudio,
  send,
}: {
  file: string;
  theme: PluginTheme;
  compact: boolean;
  platform: "ios" | "android" | "web";
  playAudio: UiRuntime["playAudio"];
  send(text: string): Promise<void>;
}) {
  const getSpec = useRpc(galleryGetRpc);
  const [source, setSource] = useState<string | null>(() => SPEC_CACHE.get(file) ?? null);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const cached = SPEC_CACHE.get(file);
    if (cached !== undefined) {
      setSource(cached);
      setError(null);
      return;
    }
    const controller = new AbortController();
    let live = true;
    setSource(null);
    setError(null);
    void getSpec({ name: file }, { signal: controller.signal })
      .then((res) => {
        if (!live) return;
        rememberSpec(file, res.source);
        setSource(res.source);
        setError(null);
      })
      .catch((cause: unknown) => {
        if (!live || controller.signal.aborted) return;
        setError(describeError(cause));
      });
    return () => {
      live = false;
      controller.abort();
    };
  }, [file, getSpec, retryKey]);

  if (error !== null) {
    return (
      <View
        style={{
          padding: 12,
          borderRadius: 10,
          backgroundColor: theme.colors.surface1,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          gap: 8,
        }}
      >
        <Text style={{ color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }}>
          示例 {file} 加载失败
        </Text>
        <Text selectable style={{ color: theme.colors.foregroundMuted, fontSize: 12 }}>
          原因：{error}
        </Text>
        <Pressable
          onPress={() => setRetryKey((key) => key + 1)}
          style={{
            alignSelf: "flex-start",
            paddingHorizontal: 10,
            paddingVertical: 5,
            borderRadius: 6,
            backgroundColor: theme.colors.accent,
          }}
        >
          <Text style={{ color: theme.colors.accentForeground, fontSize: 12, fontWeight: "600" }}>
            重试
          </Text>
        </Pressable>
      </View>
    );
  }

  if (source === null) {
    return (
      <View
        style={{
          padding: 12,
          borderRadius: 10,
          backgroundColor: theme.colors.surface1,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
        }}
      >
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12 }}>正在加载 {file}…</Text>
      </View>
    );
  }

  return (
    <SpecBlockView
      code={source}
      complete={true}
      stateKey={`paseo.genui.gallery:${file}`}
      scope="gallery"
      send={send}
      openFile={null}
      playAudio={playAudio}
      theme={theme}
      compact={compact}
      platform={platform}
      footerLabel={`gallery/${file}`}
    />
  );
}
