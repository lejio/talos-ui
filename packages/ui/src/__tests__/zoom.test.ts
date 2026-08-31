import { describe, expect, it } from "vitest";
import { zoomRange } from "../lib/uplot/zoom";

describe("zoomRange", () => {
  it("zooms in by shrinking the range", () => {
    const result = zoomRange({ min: 0, max: 100 }, 2);
    expect(result.min).toBe(25);
    expect(result.max).toBe(75);
  });

  it("zooms out by expanding the range", () => {
    const result = zoomRange({ min: 25, max: 75 }, 0.5);
    expect(result.min).toBe(0);
    expect(result.max).toBe(100);
  });
});
