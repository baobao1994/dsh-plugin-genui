import {
  AlertCircle,
  AlertTriangle,
  ArchiveRestore,
  Beaker,
  BellDot,
  Bot,
  Calendar,
  ChartColumn,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleCheck,
  CircleHelp,
  CircleX,
  Clock,
  Code,
  Columns2,
  Copy,
  Download,
  ExternalLink as LucideExternalLink,
  Eye,
  FileText,
  GitBranch,
  GitMerge,
  GitPullRequest,
  Globe,
  Home,
  Info,
  LayoutGrid,
  Link as LucideLink,
  List,
  Loader2,
  LockOpen,
  Mail,
  Maximize2,
  MessageSquare,
  Mic,
  Minimize2,
  MoreHorizontal,
  Paperclip,
  Play,
  Plug,
  Plus,
  Redo2,
  RefreshCw,
  Rows2,
  Search,
  Send,
  Settings,
  Smartphone,
  Square,
  SquarePen,
  Star,
  Terminal,
  Trash2,
  Undo2,
  UserRound,
  Workflow,
  X,
  Zap,
  type LucideProps,
} from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import type { RpcDescriptor } from "../../../shared/rpc";
import { galleryListRpc, settingsGetRpc, settingsSaveRpc } from "../../../shared/rpc";
import { genuiSettings, type GenUiSettings } from "../../../shared/settings";
import { callGenUiRpc } from "./rpc-client";
import { Modal, Pressable, ScrollView, StyleSheet, Text, toCssStyle, View, type StyleProp, type TextStyle, type ViewStyle } from "./rn-web";
import { useDshTheme, type PluginTheme } from "./theme";

export type { PluginTheme } from "./theme";

export interface PluginSurfaceProps {
  theme: PluginTheme;
  layout?: { compact: boolean; platform: "ios" | "android" | "web" };
}

export interface PluginScreenProps {
  theme: PluginTheme;
  layout: { compact: boolean; platform: "ios" | "android" | "web" };
  params: Record<string, string | undefined>;
}

export interface PluginSidebarItemProps {
  currentScreen?: { screenId: string } | null;
  openScreen: (target: { screenId: string; params?: Record<string, string> }) => void;
}

export interface PluginWorkspacePanelProps {
  theme: PluginTheme;
  layout: { compact: boolean; platform: "ios" | "android" | "web" };
  workspaceId: string;
}

export interface PluginTimelineItemProps<TData = unknown> {
  agentId: string;
  item: { id: string; data: TData };
  timestamp: Date;
  theme: PluginTheme;
  layout: { compact: boolean; platform: "ios" | "android" | "web" };
}

export type PluginButtonContentProps = {
  theme: PluginTheme;
  close: () => void;
} & (
  | { context: "agent"; agentId: string }
  | { context: "global"; agentId?: undefined }
);

export interface PluginButtonRegistration {
  update: (patch: { label?: string }) => void;
  remove: () => void;
}

export interface PluginClientContext {
  paseo: {
    agents: {
      ref(id: string): {
        workspaceId: string | null;
        refresh(): Promise<void>;
        send(text: string, options?: { activeTurnBehavior?: "steer" | "queue" }): Promise<void>;
      };
    };
  };
  addComposerPill(spec: {
    id: string;
    workspaceId: string;
    agentId: string;
    button: {
      title: string;
      label: string;
      icon: string;
      behavior: {
        kind: "popover";
        Content: (props: PluginButtonContentProps) => React.ReactNode;
      };
    };
  }): PluginButtonRegistration;
}

export { Modal, ScrollView };

const ICON_COMPONENTS: Record<string, React.ComponentType<LucideProps>> = {
  AlertCircle,
  AlertTriangle,
  ArchiveRestore,
  ArrowReloadHorizontal: RefreshCw,
  ArrowTurnBackward: Undo2,
  ArrowTurnForward: Redo2,
  Beaker,
  BellDot,
  Bot,
  Calendar,
  ChartColumn,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleCheck,
  CircleHelp,
  CircleQuestion: CircleHelp,
  CircleX,
  Clock,
  Code,
  Columns2,
  Copy,
  Download,
  Edit: SquarePen,
  ExternalLink: LucideExternalLink,
  Eye,
  FileText,
  GitBranch,
  GitMerge,
  GitPullRequest,
  Globe,
  GridView: LayoutGrid,
  Home,
  Info,
  LayoutGrid,
  Link: LucideLink,
  List,
  ListView: List,
  Loader2,
  Loading: Loader2,
  LockOpen,
  Mail,
  Maximize2,
  MessageSquare,
  Mic,
  Minimize2,
  MoreHorizontal,
  Paperclip,
  Play,
  Plug,
  Plug02: Plug,
  Plus,
  Redo2,
  RefreshCw,
  Rows2,
  Search,
  Send,
  Sent: Send,
  Settings,
  Smartphone,
  Square,
  SquarePen,
  SquareUnlock02: LockOpen,
  Star,
  Terminal,
  Trash2,
  Undo2,
  UserRound,
  Workflow,
  X,
  Zap,
};

export function Icon({
  name,
  size = 16,
  color = "currentColor",
  strokeWidth = 1.85,
}: {
  name: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  const Comp = ICON_COMPONENTS[name] ?? Circle;
  return <Comp size={size} color={color} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export interface TextInputProps {
  value?: string;
  defaultValue?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  placeholderTextColor?: string;
  multiline?: boolean;
  numberOfLines?: number;
  editable?: boolean;
  secureTextEntry?: boolean;
  keyboardType?: string;
  autoFocus?: boolean;
  autoCapitalize?: string;
  autoCorrect?: boolean;
  returnKeyType?: string;
  onSubmitEditing?: () => void;
  style?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
  testID?: string;
  onFocus?: () => void;
  onBlur?: () => void;
}

/**
 * Zero every border longhand so the browser's native inset ring never shows
 * through in dark mode. Longhands (not `border: none`) keep the React style
 * object free of shorthands; a caller passing `borderWidth` still overrides
 * all four sides in `toCssStyle`.
 */
export const TEXT_INPUT_CSS_DEFAULTS = {
  boxSizing: "border-box",
  outline: "none",
  backgroundColor: "transparent",
  fontFamily: "inherit",
  fontSize: 13,
  width: "100%",
  borderTopWidth: 0,
  borderRightWidth: 0,
  borderBottomWidth: 0,
  borderLeftWidth: 0,
  borderStyle: "solid",
  borderTopColor: "transparent",
  borderRightColor: "transparent",
  borderBottomColor: "transparent",
  borderLeftColor: "transparent",
} as const;

export function TextInput({
  value,
  defaultValue,
  onChangeText,
  placeholder,
  placeholderTextColor,
  multiline = false,
  numberOfLines = 3,
  editable = true,
  secureTextEntry = false,
  autoFocus = false,
  onSubmitEditing,
  style,
  accessibilityLabel,
  testID,
  onFocus,
  onBlur,
}: TextInputProps) {
  const css = toCssStyle(style, TEXT_INPUT_CSS_DEFAULTS);

  if (placeholderTextColor) {
    css.caretColor = css.color;
  }

  if (multiline) {
    return (
      <textarea
        value={value}
        defaultValue={defaultValue}
        rows={numberOfLines}
        disabled={!editable}
        autoFocus={autoFocus}
        placeholder={placeholder}
        aria-label={accessibilityLabel}
        data-testid={testID}
        onChange={(e) => onChangeText?.(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        style={{ ...css, resize: "vertical" }}
      />
    );
  }

  return (
    <input
      type={secureTextEntry ? "password" : "text"}
      value={value}
      defaultValue={defaultValue}
      disabled={!editable}
      autoFocus={autoFocus}
      placeholder={placeholder}
      aria-label={accessibilityLabel}
      data-testid={testID}
      onChange={(e) => onChangeText?.(e.target.value)}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={(e) => {
        if (e.key === "Enter" && onSubmitEditing) {
          onSubmitEditing();
        }
      }}
      style={css}
    />
  );
}

export function useRpc<TIn, TOut>(
  def: RpcDescriptor<TIn, TOut>,
): (input: TIn, options?: { signal?: AbortSignal }) => Promise<TOut> {
  return useCallback(
    (input: TIn, options?: { signal?: AbortSignal }) =>
      callGenUiRpc<TIn, TOut>(def.name, input, options),
    [def.name],
  );
}

const settingsListeners = new Set<(settings: GenUiSettings) => void>();

function notifyGenUiSettings(settings: GenUiSettings): void {
  for (const listener of settingsListeners) {
    try {
      listener(settings);
    } catch {
      // ignore subscriber failure
    }
  }
}

export function subscribeGenUiSettings(listener: (settings: GenUiSettings) => void): () => void {
  settingsListeners.add(listener);
  return () => {
    settingsListeners.delete(listener);
  };
}

export async function fetchGenUiSettings(): Promise<GenUiSettings> {
  const res = await callGenUiRpc<Record<string, never>, GenUiSettings>(settingsGetRpc.name, {});
  notifyGenUiSettings(res);
  return res;
}

export function useSettings(_def: typeof genuiSettings) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [values, setValues] = useState<GenUiSettings>(genuiSettings.defaults);
  const [revision, setRevision] = useState(1);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let active = true;
    const unsubscribe = subscribeGenUiSettings((next) => {
      if (!active) return;
      setValues(next);
      setStatus("ready");
    });
    void fetchGenUiSettings()
      .then((res) => {
        if (!active) return;
        setValues(res);
        setStatus("ready");
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : String(err));
        setStatus("error");
      });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const save = useCallback(async (next: Partial<GenUiSettings>, _rev?: number) => {
    const updated = await callGenUiRpc<Partial<GenUiSettings>, GenUiSettings>(
      settingsSaveRpc.name,
      next,
    );
    setValues(updated);
    setRevision((r) => r + 1);
    notifyGenUiSettings(updated);
  }, []);

  if (status === "loading") return { status: "loading" as const };
  if (status === "error") return { status: "error" as const, error };
  return { status: "ready" as const, values, revision, save };
}

export async function openExternalUrl(url: string): Promise<void> {
  try {
    const parsed = new URL(url, typeof window !== "undefined" ? window.location.href : "https://localhost");
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:" && parsed.protocol !== "mailto:") {
      return;
    }
    window.open(parsed.href, "_blank", "noopener,noreferrer");
  } catch {
    // ignore invalid URL
  }
}

export async function copyText(text: string): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // fall through to textarea fallback
    }
  }
  if (typeof document === "undefined") return;
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.left = "-9999px";
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(el);
  }
}

export interface ToastEntry {
  readonly id: number;
  readonly message: string;
}

let nextToastId = 1;
const toastListeners = new Set<(items: readonly ToastEntry[]) => void>();
let activeToasts: ToastEntry[] = [];

function emitToasts() {
  for (const listener of toastListeners) listener(activeToasts);
}

export function pushToast(message: string): void {
  const id = nextToastId++;
  activeToasts = [...activeToasts.slice(-3), { id, message }];
  emitToasts();
  setTimeout(() => {
    activeToasts = activeToasts.filter((t) => t.id !== id);
    emitToasts();
  }, 2400);
}

export function useToast() {
  return {
    show(message: string, _options?: { variant?: string; duration?: number }) {
      pushToast(message);
    },
    success(message: string) {
      pushToast(message);
    },
    error(message: string) {
      pushToast(message);
    },
  };
}

export function ToastOverlay() {
  const [items, setItems] = useState<readonly ToastEntry[]>(() => activeToasts);
  const theme = useDshTheme();

  useEffect(() => {
    toastListeners.add(setItems);
    return () => {
      toastListeners.delete(setItems);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        right: 16,
        bottom: 16,
        zIndex: 10000,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        pointerEvents: "none",
      }}
    >
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            maxWidth: 360,
            padding: "9px 13px",
            borderRadius: 10,
            backgroundColor: theme.colors.surface0,
            border: `1px solid ${theme.colors.border}`,
            color: theme.colors.foreground,
            fontSize: 12.5,
            lineHeight: 1.45,
            fontWeight: 500,
            boxShadow: "0 6px 20px rgba(0,0,0,0.14)",
          }}
        >
          {item.message}
        </div>
      ))}
    </div>
  );
}

export function useRevealedText(text: string, _phase?: string): string {
  return text;
}

export function usePaseo() {
  return {
    agents: {
      ref(_id: string) {
        return {
          workspaceId: null as string | null,
          async refresh() {},
          async send(_text: string, _options?: { activeTurnBehavior?: "steer" | "queue" }) {},
        };
      },
    },
  };
}

export function ExternalLink({
  href,
  children,
  style,
}: {
  href: string;
  children?: React.ReactNode;
  style?: StyleProp<TextStyle | ViewStyle>;
}) {
  let safeHref: string | undefined;
  try {
    const parsed = new URL(href);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      safeHref = parsed.href;
    }
  } catch {
    safeHref = undefined;
  }

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
      style={toCssStyle(style, { textDecoration: "none", color: "inherit", cursor: safeHref ? "pointer" : "default" })}
    >
      {children}
    </a>
  );
}

export function Markdown({ children }: { children?: React.ReactNode }) {
  const theme = useDshTheme();
  return (
    <Text style={{ color: theme.colors.foreground, fontSize: 13.5, lineHeight: 20 }}>
      {typeof children === "string" ? children : String(children ?? "")}
    </Text>
  );
}

export function SidebarRow({
  icon,
  label,
  active,
  onPress,
}: {
  icon?: string;
  label: string;
  active?: boolean;
  onPress: () => void;
}) {
  const theme = useDshTheme();
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: active ? theme.colors.surface2 : "transparent",
      }}
    >
      {icon ? <Icon name={icon} size={15} color={theme.colors.foregroundMuted} /> : null}
      <Text style={{ color: theme.colors.foreground, fontSize: 13, fontWeight: active ? "600" : "400" }}>
        {label}
      </Text>
    </Pressable>
  );
}

export function SettingsSection({ title, children }: { title: string; children?: React.ReactNode }) {
  const theme = useDshTheme();
  return (
    <View style={{ gap: 8 }}>
      <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11.5, fontWeight: "600", textTransform: "uppercase" }}>
        {title}
      </Text>
      {children}
    </View>
  );
}

export function SettingsCard({ children }: { children?: React.ReactNode }) {
  const theme = useDshTheme();
  return (
    <View
      style={{
        borderRadius: 12,
        backgroundColor: theme.colors.surface1,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        padding: 14,
        gap: 14,
      }}
    >
      {children}
    </View>
  );
}

export function SettingsSwitch({
  label,
  hint,
  value,
  onValueChange,
}: {
  label: string;
  hint?: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
}) {
  const theme = useDshTheme();
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ color: theme.colors.foreground, fontSize: 13.5, fontWeight: "500" }}>{label}</Text>
        {hint ? (
          <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12, lineHeight: 17 }}>{hint}</Text>
        ) : null}
      </View>
      <Pressable
        accessibilityRole="switch"
        accessibilityState={{ checked: value }}
        onPress={() => onValueChange(!value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={({ hovered }) => ({
          width: 38,
          height: 22,
          borderRadius: 999,
          padding: 2,
          justifyContent: "center",
          alignItems: value ? "flex-end" : "flex-start",
          backgroundColor: value ? theme.colors.accent : theme.colors.surface2,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: value
            ? theme.colors.accent
            : hovered
              ? theme.colors.foregroundMuted
              : theme.colors.border,
          boxShadow: focused ? `0 0 0 3px ${theme.colors.accent}33` : undefined,
        })}
      >
        <View
          style={{
            width: 16,
            height: 16,
            borderRadius: 999,
            backgroundColor: value ? theme.colors.accentForeground : theme.colors.foregroundMuted,
          }}
        />
      </Pressable>
    </View>
  );
}

export function SettingsInput({
  label,
  hint,
  initialValue,
  placeholder,
  onChangeText,
}: {
  label: string;
  hint?: string;
  initialValue: string;
  placeholder?: string;
  onChangeText: (text: string) => void;
}) {
  const theme = useDshTheme();
  const [local, setLocal] = useState(initialValue);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    setLocal(initialValue);
  }, [initialValue]);

  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: theme.colors.foreground, fontSize: 13.5, fontWeight: "500" }}>{label}</Text>
      {hint ? (
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12, lineHeight: 17 }}>{hint}</Text>
      ) : null}
      <TextInput
        value={local}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.foregroundMuted}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChangeText={(txt) => {
          setLocal(txt);
          onChangeText(txt);
        }}
        style={{
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: focused ? theme.colors.accent : theme.colors.border,
          backgroundColor: theme.colors.surface0,
          color: theme.colors.foreground,
          paddingHorizontal: 10,
          paddingVertical: 7,
          fontSize: 13,
          boxShadow: focused ? `0 0 0 3px ${theme.colors.accent}22` : undefined,
        }}
      />
    </View>
  );
}

export function SettingsAction({
  label,
  actionLabel,
  disabled,
  onPress,
}: {
  label: string;
  actionLabel: string;
  disabled?: boolean;
  onPress: () => void;
}) {
  const theme = useDshTheme();
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
      <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12.5 }}>{label}</Text>
      <Pressable
        disabled={disabled}
        onPress={onPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={({ hovered, pressed }) => ({
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 7,
          backgroundColor: disabled ? theme.colors.surface2 : theme.colors.accent,
          opacity: disabled ? 0.6 : hovered || pressed ? 0.9 : 1,
          boxShadow: focused && !disabled ? `0 0 0 3px ${theme.colors.accent}33` : undefined,
        })}
      >
        <Text
          style={{
            color: disabled ? theme.colors.foregroundMuted : theme.colors.accentForeground,
            fontSize: 12.5,
            fontWeight: "600",
          }}
        >
          {actionLabel}
        </Text>
      </Pressable>
    </View>
  );
}

// Keep unused RPC reference tree-shaken cleanly unless referenced
export { galleryListRpc };
