import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("combina clases ignorando falsy", () => {
    expect(cn("a", false, undefined, "b")).toBe("a b");
  });
});
