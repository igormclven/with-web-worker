import { describe, expect, it } from "vitest";
import pi from "@/lib/pi";

describe("pi", () => {
  it("returns zero without iterations", () => {
    expect(pi(0)).toBe(0);
  });

  it("calculates the first term of the series", () => {
    expect(pi(1)).toBeCloseTo(8 / 3);
  });

  it("preserves the original 100000-iteration result", () => {
    expect(pi(100_000)).toBeCloseTo(3.141572653589808, 12);
    expect(pi(100_000)).toBeCloseTo(Math.PI, 4);
  });

  it("reduces the approximation error with more iterations", () => {
    const coarseError = Math.abs(pi(1_000) - Math.PI);
    const fineError = Math.abs(pi(100_000) - Math.PI);

    expect(fineError).toBeLessThan(coarseError);
  });
});
