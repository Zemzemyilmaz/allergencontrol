import { useState, useCallback, useEffect } from "react";
import type { ProductResult } from "../../../server/routers/product";

export interface HistoryEntry {
  id: string;
  barcode: string;
  name?: string;
  brands?: string;
  imageUrl?: string;
  scannedAt: number; // UTC timestamp ms
  found: boolean;
}

const STORAGE_KEY = "allergen-scanner-history";
const MAX_HISTORY = 50;

function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function saveHistory(entries: HistoryEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    console.warn("[History] Failed to save history to localStorage");
  }
}

export function useScanHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory());

  // Persist whenever history changes
  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const addEntry = useCallback((product: ProductResult) => {
    const entry: HistoryEntry = {
      id: `${product.barcode}-${Date.now()}`,
      barcode: product.barcode,
      name: product.name,
      brands: product.brands,
      imageUrl: product.imageUrl,
      scannedAt: Date.now(),
      found: product.found,
    };

    setHistory((prev) => {
      // Remove duplicate barcode (keep newest)
      const filtered = prev.filter((e) => e.barcode !== product.barcode);
      const updated = [entry, ...filtered].slice(0, MAX_HISTORY);
      return updated;
    });
  }, []);

  const removeEntry = useCallback((id: string) => {
    setHistory((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return { history, addEntry, removeEntry, clearHistory };
}
