import { describe, expect, it } from "vitest";
import { calculateBill } from "@/components/pies-i-kot/calculation";
import content from "@/content/pies-i-kot.json";

describe("Przykład zwrotu", () => {
  it.each([
    ["4000", "standard", 3200, 800],
    ["4 000,00", "premium", 3200, 800],
    ["70000", "standard", 5000, 65000],
    ["70 000", "premium", 50000, 20000],
    ["12,34", "plus", 9.87, 2.47],
  ] as const)("%s zł, %s", (amount, id, refund, own) => {
    const variant = content.rachunek.warianty.find((v) => v.id === id)!;
    expect(calculateBill(amount, variant.suma)).toEqual({ refund, own });
  });
  it.each(["", "0", "-1", "3,333", "2 22", "1e2", "abc", "4..5", "1".repeat(18)])(
    "Odrzuca %s",
    (amount) => {
      expect(calculateBill(amount, 5000)).toBeNull();
    },
  );
});
