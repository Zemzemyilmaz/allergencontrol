import { useState, useRef, useCallback, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAllergenPreferences } from "@/hooks/useAllergenPreferences";
import { trpc } from "@/lib/trpc";
import BarcodeScanner from "@/components/BarcodeScanner";
import ProductCard from "@/components/ProductCard";
import { Search, Loader2, X, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { ProductResult } from "../../../server/routers/product";
import type { HistoryEntry } from "@/hooks/useScanHistory";

interface ScannerPageProps {
  onProductFound: (product: ProductResult) => void;
  initialBarcode?: string;
  onClearInitial?: () => void;
}

export default function ScannerPage({
  onProductFound,
  initialBarcode,
  onClearInitial,
}: ScannerPageProps) {
  const { t, language } = useLanguage();
  const { selectedAllergens, isPreferred } = useAllergenPreferences();
  const [cameraActive, setCameraActive] = useState(false);
  const [manualInput, setManualInput] = useState(initialBarcode || "");
  const [searchBarcode, setSearchBarcode] = useState<string | null>(
    initialBarcode || null
  );
  const [lastScanned, setLastScanned] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // tRPC query — only fires when searchBarcode is set
  const { data: product, isLoading, error, refetch } = trpc.product.lookup.useQuery(
    { barcode: searchBarcode! },
    {
      enabled: !!searchBarcode,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 min cache
    }
  );

  useEffect(() => {
    if (product) {
      onProductFound(product);
    }
  }, [product]);

  const handleScan = useCallback(
    (barcode: string) => {
      if (barcode === lastScanned) return;
      setLastScanned(barcode);
      setManualInput(barcode);
      setSearchBarcode(barcode);
      setCameraActive(false);
    },
    [lastScanned]
  );

  const handleManualSearch = () => {
    const trimmed = manualInput.trim();
    if (!trimmed) return;
    setSearchBarcode(trimmed);
    setLastScanned(null);
    if (onClearInitial) onClearInitial();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleManualSearch();
  };

  const handleClear = () => {
    setManualInput("");
    setSearchBarcode(null);
    setLastScanned(null);
    if (onClearInitial) onClearInitial();
    inputRef.current?.focus();
  };

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          {t.scannerTitle}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">{t.scannerSubtitle}</p>
      </div>

      {/* Camera scanner */}
      <div className="mb-6">
        <BarcodeScanner
          onScan={handleScan}
          isActive={cameraActive}
          onStart={() => setCameraActive(true)}
          onStop={() => setCameraActive(false)}
        />
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-px bg-border" />
        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          {t.manualSearch}
        </span>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* Manual input */}
      <div className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Input
            ref={inputRef}
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.manualPlaceholder}
            className="h-12 rounded-xl pr-10 font-mono text-sm bg-card border-border focus:border-primary"
            inputMode="numeric"
          />
          {manualInput && (
            <button
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <Button
          onClick={handleManualSearch}
          disabled={!manualInput.trim() || isLoading}
          className="h-12 px-5 rounded-xl font-semibold btn-press"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Loading state */}
      {isLoading && (
        <div className="flex flex-col items-center gap-3 py-12 animate-fade-in-up">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border-2 border-primary/20" />
            <Loader2 className="w-12 h-12 text-primary animate-spin absolute inset-0" />
          </div>
          <p className="text-sm text-muted-foreground">{t.searching}</p>
        </div>
      )}

      {/* Error state */}
      {error && !isLoading && (
        <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-5 animate-fade-in-up">
          <p className="font-semibold text-destructive text-sm">{t.errorTitle}</p>
          <p className="text-sm text-muted-foreground mt-1">{t.networkError}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            className="mt-3 rounded-xl"
          >
            {t.errorRetry}
          </Button>
        </div>
      )}

      {/* Product result */}
      {product && !isLoading && !error && (
        <div>
          {/* Allergen warning banner */}
          {selectedAllergens.length > 0 && (() => {
            const matchedAllergens = product.allergens.filter(
              (allergen) =>
                isPreferred(allergen.key) &&
                (allergen.status === "present" || allergen.status === "mayContain")
            );

            if (matchedAllergens.length > 0) {
              return (
                <div className="mb-4 rounded-2xl border-2 border-red-500/50 bg-red-500/10 p-4 animate-fade-in-up">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-red-600 dark:text-red-400 text-sm">
                        {language === "tr"
                          ? "⚠️ Seçili Alerjenler Bulundu!"
                          : "⚠️ Your Allergens Detected!"}
                      </p>
                      <p className="text-xs text-red-600/80 dark:text-red-400/80 mt-1">
                        {language === "tr"
                          ? `Bu ürün ${matchedAllergens
                              .map((a) => t.allergens14[a.key])
                              .join(", ")} içermektedir.`
                          : `This product contains ${matchedAllergens
                              .map((a) => t.allergens14[a.key])
                              .join(", ")}.`}
                      </p>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })()}

          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-green-500 pulse-ring" />
            <span className="text-sm font-medium text-muted-foreground">
              {t.scanResult}
            </span>
          </div>
          <ProductCard product={product} />
        </div>
      )}
    </div>
  );
}
