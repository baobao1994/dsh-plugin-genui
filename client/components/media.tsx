import { Icon } from "@getpaseo/plugin/client/react-native";
import { ExternalLink } from "@getpaseo/plugin/client/ui";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Image as RNImage, Pressable, StyleSheet, Text, View } from "react-native";
import {
  clampView,
  fitView,
  pan,
  project,
  tileZoom,
  toScreen,
  visibleTiles,
  zoomAround,
  type View as MapCamera,
} from "../../shared/logic/mapMath";
import { hotspotPoints, imageRef } from "../../shared/logic/references-model";
import { asRecord, finiteNumber, list, optionalText, text, type Props } from "../../shared/logic/values";
import { useGeocodePlace, useImageSearch, useMapTileLoader } from "../loaders";
import { ErrorLine } from "../node-renderer";
import { useUiRuntime, type ImageUrl } from "../runtime";
import { LoadedImageView } from "./content";
import { ImageLightbox } from "./image-lightbox";

export function ImageSearch({ props }: { props: Props }) {
  const { theme } = useUiRuntime();
  const query = text(props.query);
  const alt = optionalText(props.alt) ?? query;
  const aspect = optionalText(props.aspect) ?? "wide";
  const found = useImageSearch(query);
  const height = aspect === "tall" ? 260 : aspect === "square" ? 220 : 180;

  if (!query.trim()) return <ErrorLine message="ImageSearch query is empty" />;
  if (found === null) {
    return (
      <View
        style={{
          height,
          borderRadius: 8,
          backgroundColor: theme.colors.surface2,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12 }}>
          Searching photo for “{query}”…
        </Text>
      </View>
    );
  }
  if (!found.ok) {
    return (
      <View
        style={{
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 10,
        }}
      >
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12 }}>{found.error}</Text>
      </View>
    );
  }

  return (
    <View style={{ gap: 4 }}>
      <LoadedImageView src={found.image.url} alt={alt} height={height} />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        <ExternalLink href={found.image.sourceUrl}>
          <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11 }}>
            {found.image.title}
          </Text>
        </ExternalLink>
        {found.image.creator || found.image.license ? (
          <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11 }}>
            · {[found.image.creator, found.image.license].filter(Boolean).join(" · ")}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

function GalleryLightbox({
  item,
  onClose,
}: {
  item: { src?: string; query?: string; caption: string | null };
  onClose(): void;
}) {
  const { loadImage } = useUiRuntime();
  const found = useImageSearch(item.query ?? "");
  const [loaded, setLoaded] = useState<ImageUrl | null>(null);

  useEffect(() => {
    if (item.query || !item.src || !loadImage) return;
    let live = true;
    void loadImage(item.src).then((res) => {
      if (live) setLoaded(res);
    });
    return () => {
      live = false;
    };
  }, [item.query, item.src, loadImage]);

  const result = item.query ? (found === null ? null : found.ok ? { ok: true as const, url: found.image.url } : found) : loaded;
  const failed = result !== null && !result.ok;
  // The tile already shows why the image failed, so a failed lookup just closes.
  useEffect(() => {
    if (failed) onClose();
  }, [failed, onClose]);

  if (result === null || !result.ok) return null;
  return <ImageLightbox uri={result.url} title={item.caption ?? item.query ?? item.src ?? "Image"} onClose={onClose} />;
}

export function Gallery({ props }: { props: Props }) {
  const { theme, compact } = useUiRuntime();
  const rawItems = list(props.images);
  const cols = compact ? 1 : Math.max(1, Math.min(4, finiteNumber(props.columns) ?? 2));
  const [selected, setSelected] = useState<{ src?: string; query?: string; caption: string | null } | null>(
    null,
  );

  const items = rawItems.map((item) => {
    if (typeof item === "string") return { src: item, query: undefined, caption: null };
    const rec = asRecord(item);
    if (rec) {
      return {
        src: optionalText(rec.src) ?? undefined,
        query: optionalText(rec.query) ?? undefined,
        caption: optionalText(rec.caption),
      };
    }
    return { src: undefined, query: undefined, caption: null };
  });

  const gridCols = Math.max(1, Math.min(cols, items.length));

  return (
    <View style={{ gap: 8 }}>
      <View
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
          gap: 8,
          alignItems: "stretch",
        }}
      >
        {items.map((item, idx) => (
          <Pressable
            key={idx}
            onPress={() => setSelected(item)}
            style={{
              minWidth: 0,
              borderRadius: 8,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.surface2,
              padding: 8,
              gap: 4,
            }}
          >
            {item.query ? (
              <ImageSearch props={{ query: item.query, alt: item.caption ?? item.query }} />
            ) : item.src ? (
              <LoadedImageView src={item.src} alt={item.caption} height={150} zoomable={false} />
            ) : null}
          </Pressable>
        ))}
      </View>
      {selected ? <GalleryLightbox item={selected} onClose={() => setSelected(null)} /> : null}
    </View>
  );
}

interface PlaceSpec {
  name: string;
  lat: number | null;
  lng: number | null;
  note: string | null;
}

export function MapView({ props }: { props: Props }) {
  const { theme } = useUiRuntime();
  const geocode = useGeocodePlace();
  const loadTile = useMapTileLoader();
  const route = props.route === true;

  const places: PlaceSpec[] = useMemo(
    () =>
      list(props.places).flatMap((item): PlaceSpec[] => {
        if (typeof item === "string") return [{ name: item, lat: null, lng: null, note: null }];
        const rec = asRecord(item);
        if (!rec) return [];
        const name = text(rec.name ?? rec.title);
        if (!name) return [];
        return [
          {
            name,
            lat: finiteNumber(rec.lat),
            lng: finiteNumber(rec.lng),
            note: optionalText(rec.note),
          },
        ];
      }),
    [props.places],
  );

  const [resolved, setResolved] = useState<
    ReadonlyArray<{ name: string; lat: number; lng: number; note: string | null }>
  >([]);
  const [geoError, setGeoError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    async function run() {
      const out: { name: string; lat: number; lng: number; note: string | null }[] = [];
      let near: { lat: number; lng: number } | null = null;
      for (const place of places) {
        if (place.lat !== null && place.lng !== null) {
          near = { lat: place.lat, lng: place.lng };
          out.push({ name: place.name, lat: place.lat, lng: place.lng, note: place.note });
        } else {
          const found = await geocode(place.name, near);
          if (!live) return;
          if (found.ok) {
            near = { lat: found.lat, lng: found.lng };
            out.push({ name: place.name, lat: found.lat, lng: found.lng, note: place.note });
          } else {
            setGeoError(found.error);
          }
        }
      }
      if (live) setResolved(out);
    }
    void run();
    return () => {
      live = false;
    };
  }, [geocode, places]);

  // The card can be much wider than the 520px design; measure it so the tile
  // grid covers the whole strip instead of leaving a blank right edge.
  const [mapWidth, setMapWidth] = useState(520);
  const mapSize = useMemo(() => ({ width: Math.max(280, mapWidth), height: 220 }), [mapWidth]);
  const worldPoints = useMemo(() => resolved.map((p) => project(p.lat, p.lng)), [resolved]);
  const fitted = useMemo(() => fitView(worldPoints, mapSize, 36, 15), [worldPoints, mapSize]);
  const [customView, setCustomView] = useState<MapCamera | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    setCustomView(null);
  }, [resolved]);

  const view = useMemo(
    () => (customView ? clampView(customView, mapSize) : fitted),
    [customView, fitted, mapSize],
  );
  const viewRef = useRef(view);
  viewRef.current = view;
  const mapSizeRef = useRef(mapSize);
  mapSizeRef.current = mapSize;
  const mapRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ pointerId: number; lastX: number; lastY: number } | null>(null);

  const hasMap = resolved.length > 0;

  useEffect(() => {
    const el = mapRef.current;
    if (!el || !hasMap) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const anchor = {
        left: event.clientX - rect.left,
        top: event.clientY - rect.top,
      };
      const rawDelta =
        event.deltaMode === 1
          ? event.deltaY * 16
          : event.deltaMode === 2
            ? event.deltaY * mapSizeRef.current.height
            : event.deltaY;
      const step = Math.max(-0.75, Math.min(0.75, -rawDelta * 0.0035));
      if (step === 0) return;
      setCustomView((prev) => {
        const base = prev ?? viewRef.current;
        return zoomAround(base, base.zoom + step, anchor, mapSizeRef.current);
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [hasMap]);

  const zoomBy = (delta: number) => {
    const size = mapSizeRef.current;
    const center = { left: size.width / 2, top: size.height / 2 };
    setCustomView((prev) => {
      const base = prev ?? viewRef.current;
      return zoomAround(base, base.zoom + delta, center, size);
    });
  };

  const endDrag = (pointerId?: number) => {
    if (pointerId !== undefined && dragRef.current?.pointerId !== pointerId) return;
    dragRef.current = null;
    setDragging(false);
  };

  const tiles = useMemo(() => visibleTiles(view, mapSize, tileZoom(view)), [view, mapSize]);
  const [tileData, setTileData] = useState<ReadonlyMap<string, string>>(new Map());
  // Every tile whose request has been started, so a state update from one
  // arriving tile cannot schedule the whole visible set again. A failure is
  // removed, which lets a later zoom or remount retry it.
  const requestedRef = useRef(new Set<string>());
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (resolved.length === 0) return;
    for (const tile of tiles) {
      const k = `${tile.z}/${tile.x}/${tile.y}`;
      if (requestedRef.current.has(k)) continue;
      requestedRef.current.add(k);
      // A view change must not throw away a tile already on its way: the key
      // is still what this map wants, so the result stays valid.
      void loadTile(tile.z, tile.x, tile.y)
        .then((res) => {
          if (!mountedRef.current) return;
          if (res.ok) setTileData((prev) => new Map(prev).set(k, res.dataUrl));
          else requestedRef.current.delete(k);
        })
        .catch(() => {
          requestedRef.current.delete(k);
        });
    }
  }, [loadTile, tiles, resolved.length]);

  return (
    <View
      style={{
        borderRadius: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden",
        gap: 8,
      }}
    >
      {resolved.length > 0 ? (
        <View
          ref={mapRef}
          onLayout={(event) => {
            const width = Math.round(event.nativeEvent.layout.width);
            if (width > 0 && width !== mapWidth) setMapWidth(width);
          }}
          onPointerDown={(event) => {
            if (event.pointerType === "mouse" && event.button !== 0) return;
            event.currentTarget.setPointerCapture?.(event.pointerId);
            dragRef.current = { pointerId: event.pointerId, lastX: event.clientX, lastY: event.clientY };
            setDragging(true);
          }}
          onPointerMove={(event) => {
            const drag = dragRef.current;
            if (!drag || drag.pointerId !== event.pointerId) return;
            const dx = event.clientX - drag.lastX;
            const dy = event.clientY - drag.lastY;
            drag.lastX = event.clientX;
            drag.lastY = event.clientY;
            if (dx === 0 && dy === 0) return;
            setCustomView((prev) => pan(prev ?? viewRef.current, dx, dy, mapSizeRef.current));
          }}
          onPointerUp={(event) => {
            if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
              event.currentTarget.releasePointerCapture?.(event.pointerId);
            }
            endDrag(event.pointerId);
          }}
          onPointerCancel={(event) => endDrag(event.pointerId)}
          onLostPointerCapture={(event) => endDrag(event.pointerId)}
          onDoubleClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const anchor = { left: event.clientX - rect.left, top: event.clientY - rect.top };
            setCustomView((prev) => {
              const base = prev ?? viewRef.current;
              return zoomAround(base, base.zoom + 1, anchor, mapSizeRef.current);
            });
          }}
          style={{
            width: "100%",
            height: mapSize.height,
            backgroundColor: theme.colors.surface1,
            overflow: "hidden",
            cursor: dragging ? "grabbing" : "grab",
            touchAction: "none",
            userSelect: "none",
          }}
        >
          {tiles.map((tile) => {
            const uri = tileData.get(`${tile.z}/${tile.x}/${tile.y}`);
            return uri ? (
              <RNImage
                key={tile.key}
                source={{ uri }}
                draggable={false}
                style={{
                  position: "absolute",
                  left: tile.left,
                  top: tile.top,
                  width: tile.size,
                  height: tile.size,
                  pointerEvents: "none",
                  userSelect: "none",
                }}
              />
            ) : null;
          })}
          {resolved.map((place, idx) => {
            const pt = toScreen(project(place.lat, place.lng), view, mapSize);
            return (
              <View
                key={`${place.name}:${idx}`}
                pointerEvents="none"
                style={{
                  position: "absolute",
                  left: pt.left - 11,
                  top: pt.top - 11,
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: theme.colors.accent,
                  borderWidth: 2,
                  borderColor: theme.colors.surface0,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text selectable={false} style={{ color: theme.colors.accentForeground, fontSize: 10, fontWeight: "700" }}>
                  {idx + 1}
                </Text>
              </View>
            );
          })}
          <View
            onPointerDown={(event) => event.stopPropagation()}
            onDoubleClick={(event) => event.stopPropagation()}
            style={{ position: "absolute", right: 8, top: 8, gap: 4 }}
          >
            <Pressable
              accessibilityLabel="放大地图"
              title="放大"
              onPress={() => zoomBy(1)}
              style={{
                width: 26,
                height: 26,
                borderRadius: 6,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.surface0,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text selectable={false} style={{ color: theme.colors.foreground, fontSize: 14, fontWeight: "700" }}>+</Text>
            </Pressable>
            <Pressable
              accessibilityLabel="缩小地图"
              title="缩小"
              onPress={() => zoomBy(-1)}
              style={{
                width: 26,
                height: 26,
                borderRadius: 6,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.surface0,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text selectable={false} style={{ color: theme.colors.foreground, fontSize: 14, fontWeight: "700" }}>−</Text>
            </Pressable>
            <Pressable
              accessibilityLabel="复位视图"
              title="复位视图"
              disabled={customView === null}
              onPress={() => setCustomView(null)}
              style={{
                width: 26,
                height: 26,
                borderRadius: 6,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.surface0,
                opacity: customView === null ? 0.45 : 1,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon name="rotate-ccw" size={13} color={theme.colors.foreground} />
            </Pressable>
          </View>
        </View>
      ) : null}
      <View style={{ padding: 10, gap: 6 }}>
        {places.map((p, idx) => (
          <View key={`${p.name}:${idx}`} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <View
              style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                backgroundColor: theme.colors.accent,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: theme.colors.accentForeground, fontSize: 10.5, fontWeight: "700" }}>
                {idx + 1}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }}>
                {p.name}
                {route && idx < places.length - 1 ? " →" : ""}
              </Text>
              {p.note ? (
                <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11.5 }}>{p.note}</Text>
              ) : null}
            </View>
          </View>
        ))}
        {geoError ? (
          <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11 }}>{geoError}</Text>
        ) : null}
      </View>
    </View>
  );
}

export function Hotspots({ props }: { props: Props }) {
  const { theme } = useUiRuntime();
  const img = imageRef(text(props.image));
  const { points, problems } = hotspotPoints(list(props.points));
  const [active, setActive] = useState<number>(points[0]?.number ?? 1);

  return (
    <View style={{ gap: 8 }}>
      {img.kind === "load" ? <LoadedImageView src={img.src} height={220} /> : null}
      <View style={{ gap: 6 }}>
        {points.map((pt) => {
          const isSelected = active === pt.number;
          return (
            <Pressable
              key={pt.number}
              onPress={() => setActive(pt.number)}
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                gap: 8,
                padding: 8,
                borderRadius: 8,
                borderWidth: isSelected ? 1.5 : StyleSheet.hairlineWidth,
                borderColor: isSelected ? theme.colors.foregroundMuted : theme.colors.border,
                backgroundColor: theme.colors.surface2,
              }}
            >
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: isSelected ? theme.colors.accent : theme.colors.surface1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{
                    color: isSelected ? theme.colors.accentForeground : theme.colors.foreground,
                    fontSize: 11,
                    fontWeight: "700",
                  }}
                >
                  {pt.number}
                </Text>
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={{ color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }}>
                  {pt.title}
                </Text>
                {pt.text ? (
                  <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12 }}>{pt.text}</Text>
                ) : null}
              </View>
            </Pressable>
          );
        })}
        {problems.map((p, i) => (
          <ErrorLine key={i} message={p} />
        ))}
      </View>
    </View>
  );
}
