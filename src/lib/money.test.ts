import { describe, expect, it } from "vitest";
import { formatEUR } from "./money";

function spaces(value: string): string {
  return value.replace(/\s/g, " ");
}

describe("formatEUR", () => {
  it("formate les prix vitrine en euros", () => {
    expect(spaces(formatEUR(17500))).toBe("175,00 €");
    expect(spaces(formatEUR(250))).toBe("2,50 €");
    expect(spaces(formatEUR(450))).toBe("4,50 €");
    expect(spaces(formatEUR(450000))).toBe("4 500,00 €");
    expect(spaces(formatEUR(850000))).toBe("8 500,00 €");
    expect(spaces(formatEUR(1600000))).toBe("16 000,00 €");
  });
});
