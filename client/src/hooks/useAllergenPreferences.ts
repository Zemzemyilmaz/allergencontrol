import { useState, useEffect, useCallback } from "react";
import { ALLERGENS, AllergenKey } from "../../../shared/allergens";

const STORAGE_KEY = "allergen-preferences";

export function useAllergenPreferences() {
  const [selectedAllergens, setSelectedAllergens] = useState<AllergenKey[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AllergenKey[];
        setSelectedAllergens(parsed);
      }
    } catch (err) {
      console.warn("[Preferences] Failed to load allergen preferences:", err);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever selection changes
  const updatePreferences = useCallback((allergens: AllergenKey[]) => {
    setSelectedAllergens(allergens);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allergens));
    } catch (err) {
      console.warn("[Preferences] Failed to save allergen preferences:", err);
    }
  }, []);

  // Toggle a single allergen
  const toggleAllergen = useCallback((allergenKey: AllergenKey) => {
    setSelectedAllergens((prev) => {
      const updated = prev.includes(allergenKey)
        ? prev.filter((a) => a !== allergenKey)
        : [...prev, allergenKey];
      updatePreferences(updated);
      return updated;
    });
  }, [updatePreferences]);

  // Select all allergens
  const selectAll = useCallback(() => {
    const allKeys = ALLERGENS.map((a) => a.key);
    updatePreferences(allKeys);
    setSelectedAllergens(allKeys);
  }, [updatePreferences]);

  // Deselect all allergens
  const deselectAll = useCallback(() => {
    updatePreferences([]);
    setSelectedAllergens([]);
  }, [updatePreferences]);

  // Check if an allergen is in user's preferences
  const isPreferred = useCallback((allergenKey: AllergenKey): boolean => {
    return selectedAllergens.includes(allergenKey);
  }, [selectedAllergens]);

  return {
    selectedAllergens,
    isLoaded,
    updatePreferences,
    toggleAllergen,
    selectAll,
    deselectAll,
    isPreferred,
  };
}
