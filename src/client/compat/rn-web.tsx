import React, { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { resolveDshTheme } from "./theme";

export type RNStyleObject = Record<string, any>;
export type ViewStyle = RNStyleObject;
export type TextStyle = RNStyleObject;
export type ImageStyle = RNStyleObject;
export type StyleProp<T = RNStyleObject> = T | readonly StyleProp<T>[] | false | null | undefined;

export interface LayoutChangeEvent {
  nativeEvent: {
    layout: {
      x: number;
      y: number;
      width: number;
      height: number;
    };
  };
}

export const Platform = {
  OS: "web" as const,
  select<T>(spec: { web?: T; default?: T; ios?: T; android?: T }): T | undefined {
    return "web" in spec ? spec.web : spec.default;
  },
};

function flattenStyle(input: StyleProp<any>): RNStyleObject {
  if (!input) return {};
  if (!Array.isArray(input)) return input as RNStyleObject;
  const out: RNStyleObject = {};
  for (const item of input) {
    if (!item) continue;
    Object.assign(out, Array.isArray(item) ? flattenStyle(item) : item);
  }
  return out;
}

const BORDER_SIDES = ["Top", "Right", "Bottom", "Left"] as const;
type BorderSide = (typeof BORDER_SIDES)[number];

const MONOSPACE_STACK =
  'var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace)';

/** RN transform array -> a single valid CSS transform string. */
function transformArrayToCss(value: readonly unknown[]): string | undefined {
  const parts: string[] = [];
  const length = (raw: unknown, unit: "deg" | "px"): string | null => {
    if (typeof raw === "number" && Number.isFinite(raw)) return `${raw}${unit}`;
    // RN also accepts unit strings such as "45deg" or "12px".
    if (typeof raw === "string" && /^-?\d*\.?\d+[a-z%]*$/i.test(raw.trim())) return raw.trim();
    return null;
  };
  const amount = (raw: unknown): string | null =>
    typeof raw === "number" && Number.isFinite(raw) ? String(raw) : null;

  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;
    for (const [op, raw] of Object.entries(entry as Record<string, unknown>)) {
      switch (op) {
        case "rotate":
        case "rotateX":
        case "rotateY":
        case "rotateZ":
        case "skewX":
        case "skewY": {
          const v = length(raw, "deg");
          if (v) parts.push(`${op}(${v})`);
          break;
        }
        case "scale":
        case "scaleX":
        case "scaleY":
        case "scaleZ": {
          const v = amount(raw);
          if (v) parts.push(`${op}(${v})`);
          break;
        }
        case "translateX":
        case "translateY":
        case "translateZ": {
          const v = length(raw, "px");
          if (v) parts.push(`${op}(${v})`);
          break;
        }
        case "translate": {
          const v = length(raw, "px");
          if (v) parts.push(`translate(${v}, ${v})`);
          break;
        }
        case "perspective": {
          const v = length(raw, "px");
          if (v) parts.push(`perspective(${v})`);
          break;
        }
        default:
          break;
      }
    }
  }
  return parts.length > 0 ? parts.join(" ") : undefined;
}

/**
 * RN style -> inline CSS, mirroring react-native-web's border expansion.
 *
 * A single-sided border such as `{ borderTopWidth: 1 }` must become four
 * longhand widths (0 on the untouched sides). Leaving the other sides unset
 * while adding `borderStyle: solid` lets the browser apply its initial
 * `border-width: medium` (3px) with `currentColor`, i.e. a black 3px frame.
 */
export function toCssStyle(input: StyleProp<any>, defaults?: React.CSSProperties): React.CSSProperties {
  const flat = flattenStyle(input);
  const css: Record<string, any> = defaults ? { ...defaults } : {};

  let widthAll: unknown;
  let colorAll: unknown;
  let borderStyle: unknown;
  const widths: Partial<Record<BorderSide, unknown>> = {};
  const colors: Partial<Record<BorderSide, unknown>> = {};

  for (const [key, value] of Object.entries(flat)) {
    if (value === undefined || value === null) continue;
    switch (key) {
      case "paddingHorizontal":
        css.paddingLeft = value;
        css.paddingRight = value;
        break;
      case "paddingVertical":
        css.paddingTop = value;
        css.paddingBottom = value;
        break;
      case "marginHorizontal":
        css.marginLeft = value;
        css.marginRight = value;
        break;
      case "marginVertical":
        css.marginTop = value;
        css.marginBottom = value;
        break;
      case "paddingStart":
        css.paddingInlineStart = value;
        break;
      case "paddingEnd":
        css.paddingInlineEnd = value;
        break;
      case "marginStart":
        css.marginInlineStart = value;
        break;
      case "marginEnd":
        css.marginInlineEnd = value;
        break;
      case "borderWidth":
        widthAll = value;
        break;
      case "borderTopWidth":
      case "borderRightWidth":
      case "borderBottomWidth":
      case "borderLeftWidth":
        widths[key.slice(6, -5) as BorderSide] = value;
        break;
      case "borderStartWidth":
        widths.Left = value;
        break;
      case "borderEndWidth":
        widths.Right = value;
        break;
      case "borderColor":
        colorAll = value;
        break;
      case "borderTopColor":
      case "borderRightColor":
      case "borderBottomColor":
      case "borderLeftColor":
        colors[key.slice(6, -5) as BorderSide] = value;
        break;
      case "borderStyle":
        borderStyle = value;
        break;
      case "fontFamily":
        css.fontFamily = value === "monospace" ? MONOSPACE_STACK : value;
        break;
      case "textDecorationLine":
        css.textDecorationLine = value;
        if (typeof value === "string" && value.includes("underline")) {
          css.textUnderlineOffset = "2px";
        }
        break;
      case "transform":
        css.transform = Array.isArray(value) ? transformArrayToCss(value) : value;
        break;
      case "lineHeight":
        // RN numeric lineHeight is in px, whereas React DOM treats numeric lineHeight as multiplier.
        css.lineHeight = typeof value === "number" ? `${value}px` : value;
        break;
      case "flex":
        if (typeof value === "number") {
          css.flexGrow = value > 0 ? value : 0;
          css.flexShrink = value > 0 ? 1 : 0;
          css.flexBasis = value > 0 ? "0%" : "auto";
        } else {
          css.flex = value;
        }
        break;
      case "tintColor":
      case "elevation":
      case "shadowColor":
      case "shadowOffset":
      case "shadowOpacity":
      case "shadowRadius":
        break;
      default:
        css[key] = value;
        break;
    }
  }

  // Never let a shorthand and a longhand of the same border property reach React.
  delete css.borderWidth;
  delete css.borderColor;

  const declaredWidths = [widthAll, ...Object.values(widths)].filter((w) => w !== undefined && w !== null);
  const visible = declaredWidths.some((w) => Number(w) > 0);

  if (visible) {
    const baseWidth = widthAll ?? 0;
    const baseColor = colorAll ?? "transparent";
    for (const side of BORDER_SIDES) {
      css[`border${side}Width`] = widths[side] !== undefined ? widths[side] : baseWidth;
      css[`border${side}Color`] = colors[side] !== undefined ? colors[side] : baseColor;
    }
    css.borderStyle = borderStyle ?? "solid";
  } else if (declaredWidths.length > 0) {
    // Explicit zero (or only zeroes): keep every side at 0px so nothing can leak in.
    const baseColor = colorAll ?? "transparent";
    for (const side of BORDER_SIDES) {
      css[`border${side}Width`] = widths[side] !== undefined ? widths[side] : 0;
      css[`border${side}Color`] = colors[side] !== undefined ? colors[side] : baseColor;
    }
    if (borderStyle !== undefined) css.borderStyle = borderStyle;
  }

  return css as React.CSSProperties;
}

const absoluteFillObject: RNStyleObject = {
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
};

export const StyleSheet = {
  hairlineWidth: 1,
  absoluteFill: absoluteFillObject,
  absoluteFillObject,
  create<T extends Record<string, RNStyleObject>>(styles: T): T {
    return styles;
  },
  flatten: flattenStyle,
};

export type View = HTMLDivElement;

export interface ViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  style?: StyleProp<ViewStyle>;
  testID?: string;
  onLayout?: (event: LayoutChangeEvent) => void;
  pointerEvents?: "auto" | "none" | "box-none" | "box-only";
  accessible?: boolean;
  accessibilityLabel?: string;
  accessibilityRole?: string;
  children?: React.ReactNode;
}

export const View = forwardRef<HTMLDivElement, ViewProps>(function View(
  {
    style,
    testID,
    onLayout,
    pointerEvents,
    accessible: _accessible,
    accessibilityLabel,
    accessibilityRole,
    children,
    ...rest
  },
  forwardedRef,
) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      innerRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) (forwardedRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    },
    [forwardedRef],
  );

  const onLayoutRef = useRef(onLayout);
  onLayoutRef.current = onLayout;

  useEffect(() => {
    const el = innerRef.current;
    if (!el || !onLayoutRef.current) return;
    const emit = () => {
      const rect = el.getBoundingClientRect();
      onLayoutRef.current?.({
        nativeEvent: {
          layout: {
            x: el.offsetLeft,
            y: el.offsetTop,
            width: rect.width,
            height: rect.height,
          },
        },
      });
    };
    emit();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(emit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [Boolean(onLayout)]);

  const baseCss: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    boxSizing: "border-box",
    position: "relative",
    minWidth: 0,
    minHeight: 0,
    ...(pointerEvents ? { pointerEvents: pointerEvents === "box-none" ? "none" : pointerEvents === "box-only" ? "auto" : pointerEvents } : {}),
  };

  return (
    <div
      ref={setRef}
      data-testid={testID}
      aria-label={accessibilityLabel}
      role={accessibilityRole as any}
      style={toCssStyle(style, baseCss)}
      {...rest}
    >
      {children}
    </div>
  );
});

export const SafeAreaView = View;

export interface TextProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "style" | "onClick"> {
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  ellipsizeMode?: "head" | "middle" | "tail" | "clip";
  selectable?: boolean;
  onPress?: () => void;
  accessibilityRole?: string;
  accessibilityLabel?: string;
  children?: React.ReactNode;
}

export function Text({
  style,
  numberOfLines,
  ellipsizeMode: _ellipsizeMode,
  selectable,
  onPress,
  accessibilityRole,
  accessibilityLabel,
  children,
  ...rest
}: TextProps) {
  const clampStyle: React.CSSProperties =
    numberOfLines === 1
      ? { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }
      : typeof numberOfLines === "number" && numberOfLines > 1
        ? {
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: numberOfLines,
            WebkitBoxOrient: "vertical",
          }
        : {};

  const css = toCssStyle(style, {
    boxSizing: "border-box",
    margin: 0,
    padding: 0,
    whiteSpace: numberOfLines === 1 ? "nowrap" : "pre-wrap",
    overflowWrap: "anywhere",
    userSelect: selectable === false ? "none" : "text",
    cursor: onPress ? "pointer" : undefined,
    WebkitFontSmoothing: "antialiased",
    MozOsxFontSmoothing: "grayscale",
    ...clampStyle,
  });

  return (
    <span
      role={accessibilityRole as any}
      aria-label={accessibilityLabel}
      onClick={onPress ? () => onPress() : undefined}
      style={css}
      {...rest}
    >
      {children}
    </span>
  );
}

export interface PressableState {
  pressed: boolean;
  hovered: boolean;
}

export interface PressableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style" | "children"> {
  style?: StyleProp<ViewStyle> | ((state: PressableState) => StyleProp<ViewStyle>);
  disabled?: boolean;
  onPress?: (event: any) => void;
  onLongPress?: (event: any) => void;
  onHoverIn?: () => void;
  onHoverOut?: () => void;
  accessibilityRole?: string;
  accessibilityLabel?: string;
  accessibilityState?: { disabled?: boolean; checked?: boolean; selected?: boolean };
  hitSlop?: number | { top?: number; right?: number; bottom?: number; left?: number };
  testID?: string;
  children?: React.ReactNode | ((state: PressableState) => React.ReactNode);
}

export function Pressable({
  style,
  disabled = false,
  onPress,
  onLongPress,
  onHoverIn,
  onHoverOut,
  accessibilityRole = "button",
  accessibilityLabel,
  accessibilityState,
  hitSlop: _hitSlop,
  testID,
  children,
  ...rest
}: PressableProps) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const isDisabled = disabled || Boolean(accessibilityState?.disabled);

  const resolvedStyle = typeof style === "function" ? style({ pressed, hovered }) : style;
  const resolvedChildren = typeof children === "function" ? children({ pressed, hovered }) : children;

  const css = toCssStyle(resolvedStyle, {
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    cursor: isDisabled ? "default" : "pointer",
    userSelect: "none",
    transition: "background-color 120ms ease, border-color 120ms ease, opacity 120ms ease",
  });

  // Gentle hover feedback when the caller did not supply its own state style.
  // A disabled control keeps full opacity so its label stays legible.
  if (!isDisabled && hovered && typeof style !== "function" && css.opacity === undefined) {
    css.opacity = 0.92;
  }

  return (
    <div
      role={accessibilityRole as any}
      aria-label={accessibilityLabel}
      aria-disabled={isDisabled || undefined}
      aria-checked={accessibilityState?.checked}
      aria-selected={accessibilityState?.selected}
      data-testid={testID}
      tabIndex={isDisabled ? -1 : 0}
      onClick={(e) => {
        if (isDisabled) return;
        onPress?.(e);
      }}
      onContextMenu={
        onLongPress
          ? (e) => {
              if (isDisabled) return;
              e.preventDefault();
              onLongPress(e);
            }
          : undefined
      }
      onKeyDown={(e) => {
        if (isDisabled) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPress?.(e);
        }
      }}
      onMouseDown={() => {
        if (!isDisabled) setPressed(true);
      }}
      onMouseUp={() => setPressed(false)}
      onMouseEnter={() => {
        setHovered(true);
        onHoverIn?.();
      }}
      onMouseLeave={() => {
        setPressed(false);
        setHovered(false);
        onHoverOut?.();
      }}
      style={css}
      {...rest}
    >
      {resolvedChildren}
    </div>
  );
}

export interface ScrollEvent {
  nativeEvent: {
    contentOffset: { x: number; y: number };
    contentSize: { width: number; height: number };
    layoutMeasurement: { width: number; height: number };
  };
}

export interface ScrollViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style" | "onScroll"> {
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  horizontal?: boolean;
  showsHorizontalScrollIndicator?: boolean;
  showsVerticalScrollIndicator?: boolean;
  onLayout?: (event: LayoutChangeEvent) => void;
  onScroll?: (event: ScrollEvent) => void;
  scrollEventThrottle?: number;
  scrollEnabled?: boolean;
  maximumZoomScale?: number;
  minimumZoomScale?: number;
  centerContent?: boolean;
  children?: React.ReactNode;
}

export const ScrollView = forwardRef<HTMLDivElement, ScrollViewProps>(function ScrollView(
  {
    style,
    contentContainerStyle,
    horizontal = false,
    showsHorizontalScrollIndicator: _sh,
    showsVerticalScrollIndicator: _sv,
    onLayout,
    onScroll,
    scrollEventThrottle: _throttle,
    scrollEnabled = true,
    maximumZoomScale: _maxZoom,
    minimumZoomScale: _minZoom,
    centerContent: _centerContent,
    children,
    ...rest
  },
  forwardedRef,
) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      innerRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) (forwardedRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    },
    [forwardedRef],
  );

  const onLayoutRef = useRef(onLayout);
  onLayoutRef.current = onLayout;

  useEffect(() => {
    const el = innerRef.current;
    if (!el || !onLayoutRef.current) return;
    const emit = () => {
      const rect = el.getBoundingClientRect();
      onLayoutRef.current?.({
        nativeEvent: {
          layout: {
            x: el.offsetLeft,
            y: el.offsetTop,
            width: rect.width,
            height: rect.height,
          },
        },
      });
    };
    emit();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(emit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [Boolean(onLayout)]);

  const outerCss = toCssStyle(style, {
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    overflowX: !scrollEnabled ? "hidden" : horizontal ? "auto" : "hidden",
    overflowY: !scrollEnabled ? "hidden" : horizontal ? "hidden" : "auto",
    minWidth: 0,
    minHeight: 0,
  });

  const handleDomScroll = onScroll
    ? (e: React.UIEvent<HTMLDivElement>) => {
        const el = e.currentTarget;
        onScroll({
          nativeEvent: {
            contentOffset: { x: el.scrollLeft, y: el.scrollTop },
            contentSize: { width: el.scrollWidth, height: el.scrollHeight },
            layoutMeasurement: { width: el.clientWidth, height: el.clientHeight },
          },
        });
      }
    : undefined;

  if (contentContainerStyle) {
    const innerCss = toCssStyle(contentContainerStyle, {
      display: "flex",
      flexDirection: horizontal ? "row" : "column",
      boxSizing: "border-box",
    });
    return (
      <div ref={setRef} style={outerCss} onScroll={handleDomScroll} {...rest}>
        <div style={innerCss}>{children}</div>
      </div>
    );
  }

  return (
    <div ref={setRef} style={outerCss} onScroll={handleDomScroll} {...rest}>
      {children}
    </div>
  );
});

export interface ImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "style" | "src" | "onLoad" | "onError"> {
  source?: { uri?: string } | string | number;
  style?: StyleProp<ImageStyle>;
  resizeMode?: "cover" | "contain" | "stretch" | "repeat" | "center";
  accessibilityLabel?: string;
  onLoad?: (event: { nativeEvent: { source: { width: number; height: number } } }) => void;
  onError?: (event: { nativeEvent: { error: string } }) => void;
}

const OBJECT_FIT: Record<NonNullable<ImageProps["resizeMode"]>, React.CSSProperties["objectFit"]> = {
  cover: "cover",
  contain: "contain",
  stretch: "fill",
  repeat: "none",
  center: "none",
};

export function Image({
  source,
  style,
  resizeMode = "contain",
  accessibilityLabel,
  alt,
  onLoad,
  onError,
  ...rest
}: ImageProps) {
  const src = typeof source === "string" ? source : typeof source === "object" && source ? source.uri : undefined;
  const css = toCssStyle(style, {
    display: "block",
    boxSizing: "border-box",
    objectFit: OBJECT_FIT[resizeMode] ?? "contain",
  });

  return (
    <img
      src={src}
      alt={alt ?? accessibilityLabel ?? ""}
      style={css}
      onLoad={
        onLoad
          ? (e) => {
              const img = e.currentTarget;
              onLoad({
                nativeEvent: {
                  source: { width: img.naturalWidth, height: img.naturalHeight },
                },
              });
            }
          : undefined
      }
      onError={
        onError
          ? () => {
              onError({ nativeEvent: { error: "Image failed to load" } });
            }
          : undefined
      }
      {...rest}
    />
  );
}

Image.getSize = (
  uri: string,
  success: (width: number, height: number) => void,
  failure?: (error: unknown) => void,
) => {
  if (typeof window === "undefined") return;
  const probe = new window.Image();
  probe.onload = () => success(probe.naturalWidth, probe.naturalHeight);
  probe.onerror = (err) => failure?.(err);
  probe.src = uri;
};

export interface ModalProps {
  visible?: boolean;
  open?: boolean;
  title?: string;
  icon?: React.ReactNode;
  transparent?: boolean;
  animationType?: "none" | "slide" | "fade";
  statusBarTranslucent?: boolean;
  onRequestClose?: () => void;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

function ModalBase({
  visible,
  open,
  title,
  icon,
  transparent = false,
  onRequestClose,
  onOpenChange,
  children,
}: ModalProps) {
  const isOpen = visible ?? open ?? false;
  const { colors } = resolveDshTheme();
  const close = useCallback(() => {
    onRequestClose?.();
    onOpenChange?.(false);
  }, [onRequestClose, onOpenChange]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);

  if (!isOpen || typeof document === "undefined") return null;

  // Dialog sheet mode (Paseo Modal with title/open/onOpenChange)
  if (open !== undefined || title !== undefined) {
    return createPortal(
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
          backgroundColor: "rgba(0, 0, 0, 0.56)",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 720,
            maxHeight: "88vh",
            display: "flex",
            flexDirection: "column",
            borderRadius: 12,
            backgroundColor: colors.surface1,
            border: `1px solid ${colors.border}`,
            color: colors.foreground,
            boxShadow: "0 16px 44px rgba(0, 0, 0, 0.28)",
            overflow: "hidden",
          }}
        >
          {title !== undefined ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                padding: "12px 16px",
                borderBottom: `1px solid ${colors.border}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600 }}>
                {icon}
                <span>{title}</span>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={close}
                style={{
                  border: "none",
                  background: "transparent",
                  color: colors.foregroundMuted,
                  cursor: "pointer",
                  fontSize: 16,
                  lineHeight: 1,
                  padding: 4,
                }}
              >
                ×
              </button>
            </div>
          ) : null}
          <div style={{ padding: 16, overflowY: "auto", flex: 1, display: "flex", flexDirection: "column" }}>
            {children}
          </div>
        </div>
      </div>,
      document.body,
    );
  }

  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        backgroundColor: transparent ? "rgba(0, 0, 0, 0.55)" : colors.surface0,
      }}
    >
      {children}
    </div>,
    document.body,
  );
}

export const Modal = Object.assign(ModalBase, {
  Content({ children }: { children?: React.ReactNode }) {
    return <>{children}</>;
  },
});

export function useWindowDimensions() {
  const read = () =>
    typeof window !== "undefined"
      ? {
          width: window.innerWidth,
          height: window.innerHeight,
          scale: window.devicePixelRatio || 1,
          fontScale: 1,
        }
      : { width: 1280, height: 800, scale: 1, fontScale: 1 };

  const [dims, setDims] = useState(read);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setDims(read());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return dims;
}
