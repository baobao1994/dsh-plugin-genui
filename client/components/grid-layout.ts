import { useCallback, useState } from "react";
import type { LayoutChangeEvent } from "react-native";
import { balancedGridColumns } from "../../shared/logic/layout";

/**
 * Measure a container with `onLayout` and pick a balanced equal-width column
 * count for its children. Attach the returned `onLayout` and use `columns` in
 * `gridTemplateColumns: repeat(columns, minmax(0, 1fr))`.
 */
export function useGridColumns(
  count: number,
  minCell: number,
  gap: number,
  options: { compact?: boolean; maxColumns?: number } = {},
): { columns: number; onLayout: (event: LayoutChangeEvent) => void } {
  const [width, setWidth] = useState(0);
  const onLayout = useCallback((event: LayoutChangeEvent) => {
    const next = Math.floor(event.nativeEvent.layout.width);
    if (next > 0) setWidth((previous) => (previous === next ? previous : next));
  }, []);
  const columns = options.compact
    ? 1
    : balancedGridColumns(count, width, minCell, gap, options.maxColumns);
  return { columns, onLayout };
}
