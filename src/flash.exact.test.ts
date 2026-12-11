import { describe, expect, it } from "vitest";
import { flashAllowed, isExactLimit } from "./flash";

describe("isExactLimit", () => {
  it("is true at 3 flashes in 1000ms and false at 4", () => {
    expect(flashAllowed(3, 1000).allowed).toBe(true);
    expect(isExactLimit(3, 1000)).toBe(true);
    expect(flashAllowed(4, 1000).allowed).toBe(false);
    expect(isExactLimit(4, 1000)).toBe(false);
    expect(isExactLimit(1, 1000)).toBe(false);
  });
});
