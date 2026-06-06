import { describe, it, expect } from "vitest";
import { ALLERGENS, detectAllergenStatus } from "../shared/allergens";
import { TRANSLATIONS } from "../client/src/contexts/LanguageContext";

describe("ALLERGENS constant", () => {
  it("should contain exactly 14 allergens", () => {
    expect(ALLERGENS).toHaveLength(14);
  });

  it("should have all required keys", () => {
    const expectedKeys = [
      "gluten", "milk", "eggs", "peanuts", "treeNuts",
      "soy", "fish", "crustaceans", "celery", "mustard",
      "sesame", "sulphites", "lupin", "molluscs",
    ];
    const actualKeys = ALLERGENS.map((a) => a.key);
    expect(actualKeys).toEqual(expectedKeys);
  });

  it("should have an icon for every allergen", () => {
    ALLERGENS.forEach((a) => {
      expect(a.icon).toBeTruthy();
      expect(typeof a.icon).toBe("string");
    });
  });

  it("should have offTags for every allergen", () => {
    ALLERGENS.forEach((a) => {
      expect(Array.isArray(a.offTags)).toBe(true);
      expect(a.offTags.length).toBeGreaterThan(0);
    });
  });
});

describe("detectAllergenStatus", () => {
  const glutenAllergen = ALLERGENS.find((a) => a.key === "gluten")!;
  const milkAllergen = ALLERGENS.find((a) => a.key === "milk")!;

  it("returns 'present' when allergen tag matches", () => {
    const status = detectAllergenStatus(
      ["en:gluten", "en:wheat"],
      [],
      glutenAllergen
    );
    expect(status).toBe("present");
  });

  it("returns 'mayContain' when trace tag matches", () => {
    const status = detectAllergenStatus(
      [],
      ["en:gluten", "en:wheat"],
      glutenAllergen
    );
    expect(status).toBe("mayContain");
  });

  it("returns 'unknown' when no tags match and no allergen data", () => {
    const status = detectAllergenStatus([], [], glutenAllergen, false);
    expect(status).toBe("unknown");
  });

  it("returns 'absent' when product has allergen data but allergen not listed", () => {
    const status = detectAllergenStatus(["en:milk"], [], glutenAllergen, true);
    expect(status).toBe("absent");
  });

  it("returns 'absent' for milk when only gluten tags present and hasAllergenData=true", () => {
    const status = detectAllergenStatus(["en:gluten"], [], milkAllergen, true);
    expect(status).toBe("absent");
  });

  it("returns 'present' for milk with dairy tag", () => {
    const status = detectAllergenStatus(
      ["en:milk", "en:dairy"],
      [],
      milkAllergen
    );
    expect(status).toBe("present");
  });

  it("returns 'unknown' for milk when only gluten tags present and no allergen data", () => {
    const status = detectAllergenStatus(["en:gluten"], [], milkAllergen, false);
    expect(status).toBe("unknown");
  });

  it("prioritizes 'present' over 'mayContain'", () => {
    const status = detectAllergenStatus(
      ["en:gluten"],
      ["en:gluten"],
      glutenAllergen
    );
    expect(status).toBe("present");
  });
});

describe("Language translations", () => {
  it("should have TR and EN translations", () => {
    expect(TRANSLATIONS.tr).toBeDefined();
    expect(TRANSLATIONS.en).toBeDefined();
  });

  it("should have all 14 allergen names in TR", () => {
    const keys = Object.keys(TRANSLATIONS.tr.allergens14);
    expect(keys).toHaveLength(14);
  });

  it("should have all 14 allergen names in EN", () => {
    const keys = Object.keys(TRANSLATIONS.en.allergens14);
    expect(keys).toHaveLength(14);
  });

  it("TR allergen names should be non-empty strings", () => {
    Object.values(TRANSLATIONS.tr.allergens14).forEach((name) => {
      expect(typeof name).toBe("string");
      expect(name.length).toBeGreaterThan(0);
    });
  });

  it("EN allergen names should be non-empty strings", () => {
    Object.values(TRANSLATIONS.en.allergens14).forEach((name) => {
      expect(typeof name).toBe("string");
      expect(name.length).toBeGreaterThan(0);
    });
  });

  it("TR and EN should have the same translation keys", () => {
    const trKeys = Object.keys(TRANSLATIONS.tr).sort();
    const enKeys = Object.keys(TRANSLATIONS.en).sort();
    expect(trKeys).toEqual(enKeys);
  });

  it("legal content should mention medical advice in TR", () => {
    expect(TRANSLATIONS.tr.legalContent).toContain("tıbbi");
  });

  it("legal content should mention medical advice in EN", () => {
    expect(TRANSLATIONS.en.legalContent).toContain("medical");
  });
});
