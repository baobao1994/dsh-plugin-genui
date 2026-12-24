/**
 * Column count for an equal-width grid (Row, OptionCards, Choice).
 *
 * Fit as many `minCell` columns as the measured container allows, capped by the
 * item count (and an optional maximum). A row that would leave a single orphan
 * on its last line steps down one column instead: four cards become a balanced
 * 2×2 rather than three wide cards plus one stretched full-width card.
 *
 * `availableWidth <= 0` means "not measured yet": use a stable 1–3 column guess
 * until onLayout reports the real width.
 */
export function balancedGridColumns(
  count: number,
  availableWidth: number,
  minCell: number,
  gap: number,
  maxColumns?: number,
): number {
  const safeCount = Number.isFinite(count) ? Math.max(1, Math.floor(count)) : 1;
  const safeGap = Number.isFinite(gap) ? Math.max(0, gap) : 0;
  const safeMin = Number.isFinite(minCell) && minCell > 0 ? minCell : 1;
  const requestedMax = maxColumns === undefined || !Number.isFinite(maxColumns) ? safeCount : Math.floor(maxColumns);
  const cap = Math.max(1, Math.min(safeCount, requestedMax));

  if (!Number.isFinite(availableWidth) || availableWidth <= 0) {
    return Math.max(1, Math.min(cap, safeCount <= 3 ? safeCount : 2));
  }

  const fits = Math.floor((availableWidth + safeGap) / (safeMin + safeGap));
  let columns = Math.max(1, Math.min(cap, fits));
  // 4 items in 3 columns is 3 + 1; step down to 2×2. Two columns may legally
  // end with one item (3 items) because one full-width column would be worse.
  while (columns > 2 && safeCount % columns === 1) columns -= 1;
  return columns;
}
