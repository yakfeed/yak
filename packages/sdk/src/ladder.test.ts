import { describe, expect, it } from "vitest";
import { rungHex, rungLabel } from "./index.js";

describe("the ladder's rungs in words", () => {
  it("writes a rung as two hex digits, from a number or the string a notification carries", () => {
    expect(rungHex(0)).toBe("0x00");
    expect(rungHex(5)).toBe("0x05");
    expect(rungHex("2")).toBe("0x02");
  });

  it("names the rung when yakfeed shows names, and gives the number alone when it hides them", () => {
    expect(rungLabel({ rung: 2, rungName: "Merge Conflict Survivor" })).toBe("0x02 Merge Conflict Survivor");
    expect(rungLabel({ rung: 2, rungName: null })).toBe("0x02");
  });
});
