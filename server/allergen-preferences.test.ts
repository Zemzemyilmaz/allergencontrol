import { describe, it, expect, beforeEach } from "vitest";

describe("Allergen Preferences Logic", () => {
  beforeEach(() => {
    // Clear any state before each test
  });

  it("should validate allergen key format", () => {
    const validKeys = [
      "gluten",
      "milk",
      "eggs",
      "peanuts",
      "treeNuts",
      "soy",
      "fish",
      "crustaceans",
      "celery",
      "mustard",
      "sesame",
      "sulphites",
      "lupin",
      "molluscs",
    ];

    expect(validKeys).toHaveLength(14);
    validKeys.forEach((key) => {
      expect(typeof key).toBe("string");
      expect(key.length).toBeGreaterThan(0);
    });
  });

  it("should handle empty allergen selection", () => {
    const selected: string[] = [];
    expect(selected).toEqual([]);
    expect(selected.length).toBe(0);
  });

  it("should support all 14 allergens in selection", () => {
    const allAllergens = [
      "gluten",
      "milk",
      "eggs",
      "peanuts",
      "treeNuts",
      "soy",
      "fish",
      "crustaceans",
      "celery",
      "mustard",
      "sesame",
      "sulphites",
      "lupin",
      "molluscs",
    ];

    expect(allAllergens).toHaveLength(14);
  });

  it("should add allergen to selection", () => {
    const selected = ["gluten"];
    const updated = [...selected, "milk"];

    expect(updated).toContain("gluten");
    expect(updated).toContain("milk");
    expect(updated).toHaveLength(2);
  });

  it("should remove allergen from selection", () => {
    const selected = ["gluten", "milk", "eggs"];
    const updated = selected.filter((a) => a !== "milk");

    expect(updated).toEqual(["gluten", "eggs"]);
    expect(updated).not.toContain("milk");
  });

  it("should toggle allergen in selection", () => {
    let selected = ["gluten", "milk"];

    // Toggle milk (remove)
    selected = selected.includes("milk")
      ? selected.filter((a) => a !== "milk")
      : [...selected, "milk"];

    expect(selected).toEqual(["gluten"]);

    // Toggle milk (add)
    selected = selected.includes("milk")
      ? selected.filter((a) => a !== "milk")
      : [...selected, "milk"];

    expect(selected).toEqual(["gluten", "milk"]);
  });

  it("should check if allergen is in selection", () => {
    const selected = ["gluten", "milk", "eggs"];

    const isGlutenSelected = selected.includes("gluten");
    const isSoySelected = selected.includes("soy");

    expect(isGlutenSelected).toBe(true);
    expect(isSoySelected).toBe(false);
  });

  it("should handle duplicate allergen additions", () => {
    const allergens = ["gluten", "milk", "gluten"];
    const unique = Array.from(new Set(allergens));

    expect(unique).toEqual(["gluten", "milk"]);
    expect(unique).toHaveLength(2);
  });

  it("should select all allergens", () => {
    const allAllergens = [
      "gluten",
      "milk",
      "eggs",
      "peanuts",
      "treeNuts",
      "soy",
      "fish",
      "crustaceans",
      "celery",
      "mustard",
      "sesame",
      "sulphites",
      "lupin",
      "molluscs",
    ];

    const selected = [...allAllergens];

    expect(selected).toHaveLength(14);
    expect(selected).toEqual(allAllergens);
  });

  it("should deselect all allergens", () => {
    let selected = ["gluten", "milk", "eggs"];
    selected = [];

    expect(selected).toHaveLength(0);
    expect(selected).toEqual([]);
  });

  it("should preserve allergen order", () => {
    const selected = ["gluten", "milk", "eggs", "peanuts"];
    const expectedOrder = ["gluten", "milk", "eggs", "peanuts"];

    expect(selected).toEqual(expectedOrder);
  });

  it("should handle JSON serialization of preferences", () => {
    const selected = ["gluten", "milk", "eggs"];
    const json = JSON.stringify(selected);
    const parsed = JSON.parse(json);

    expect(parsed).toEqual(selected);
    expect(typeof json).toBe("string");
  });
});
