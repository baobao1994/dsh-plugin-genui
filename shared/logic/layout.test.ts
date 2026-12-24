import { describe, expect, it } from "vitest";
import { balancedGridColumns } from "./layout";

describe("balancedGridColumns", () => {
  it("fits as many 160px cells as the width allows", () => {
    expect(balancedGridColumns(3, 606, 160, 12)).toBe(3);
    expect(balancedGridColumns(4, 1188, 160, 12)).toBe(4);
    expect(balancedGridColumns(2, 400, 160, 12)).toBe(2);
    expect(balancedGridColumns(4, 330, 160, 12)).toBe(1);
  });

  it("avoids leaving one stretched orphan when three columns would fit four items", () => {
    // 606px fits 3 × 160 + 2 × 12 = 504; 4 items in 3 columns would be 3 + 1.
    expect(balancedGridColumns(4, 606, 160, 12)).toBe(2);
    expect(balancedGridColumns(7, 900, 160, 12)).toBe(5);
  });

  it("keeps a 2 + 1 last line rather than collapsing three items to one column", () => {
    expect(balancedGridColumns(3, 340, 150, 8)).toBe(2);
  });

  it("caps by item count and an optional maximum", () => {
    expect(balancedGridColumns(2, 2000, 72, 6)).toBe(2);
    expect(balancedGridColumns(8, 2000, 72, 6, 4)).toBe(4);
  });

  it("uses a stable fallback before the container is measured", () => {
    expect(balancedGridColumns(3, 0, 160, 12)).toBe(3);
    expect(balancedGridColumns(4, 0, 160, 12)).toBe(2);
    expect(balancedGridColumns(6, 0, 160, 12)).toBe(2);
  });

  it("handles degenerate input", () => {
    expect(balancedGridColumns(0, 500, 160, 12)).toBe(1);
    expect(balancedGridColumns(4, Number.NaN, 160, 12)).toBe(2);
    expect(balancedGridColumns(4, 500, 0, -3)).toBe(4);
  });
});
