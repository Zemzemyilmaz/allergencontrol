import { useLanguage } from "@/contexts/LanguageContext";
import { useAllergenPreferences } from "@/hooks/useAllergenPreferences";
import type { ProductResult, ProductAllergenResult } from "../../../server/routers/product";
import type { AllergenStatus } from "../../../shared/allergens";
import { ExternalLink, Package, Tag, Weight, Award, ChevronDown, ChevronUp, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: ProductResult;
}

function NutriScoreBadge({ grade }: { grade: string }) {
  const colors: Record<string, string> = {
    a: "bg-green-500",
    b: "bg-lime-500",
    c: "bg-yellow-500",
    d: "bg-orange-500",
    e: "bg-red-500",
  };
  const bg = colors[grade.toLowerCase()] || "bg-gray-500";
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center w-8 h-8 rounded-lg text-white font-bold text-sm uppercase",
        bg
      )}
    >
      {grade.toUpperCase()}
    </span>
  );
}

function AllergenBadge({ allergen, isPreferred }: { allergen: ProductAllergenResult; isPreferred: boolean }) {
  const { t } = useLanguage();
  const name = t.allergens14[allergen.key];

  const statusClass: Record<AllergenStatus, string> = {
    present: "allergen-present",
    absent: "allergen-absent",
    unknown: "allergen-unknown",
    mayContain: "allergen-present",
  };

  const statusLabel: Record<AllergenStatus, string> = {
    present: t.present,
    absent: t.absent,
    unknown: t.unknown,
    mayContain: t.mayContain,
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all duration-200 relative",
        statusClass[allergen.status],
        isPreferred && allergen.status !== "absent" && "ring-2 ring-red-500 ring-offset-2 dark:ring-offset-slate-950"
      )}
    >
      {isPreferred && allergen.status !== "absent" && (
        <div className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1">
          <AlertTriangle className="w-3 h-3 text-white" />
        </div>
      )}
      <span className="text-2xl leading-none">{allergen.icon}</span>
      <span className="text-xs font-semibold text-center leading-tight">{name}</span>
      <span className="text-[10px] font-medium opacity-80">{statusLabel[allergen.status]}</span>
    </div>
  );
}

export default function ProductCard({ product }: ProductCardProps) {
  const { t } = useLanguage();
  const { isPreferred } = useAllergenPreferences();
  const [showIngredients, setShowIngredients] = useState(false);

  if (!product.found) {
    return (
      <div className="rounded-2xl border bg-card text-card-foreground p-6 animate-fade-in-up">
        <div className="flex flex-col items-center gap-3 text-center py-4">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
            <Package className="w-7 h-7 text-muted-foreground" />
          </div>
          <div>
            <p className="font-semibold text-foreground">{t.productNotFound}</p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs">{t.productNotFoundDesc}</p>
          </div>
          <Badge variant="outline" className="text-xs font-mono">
            {product.barcode}
          </Badge>
        </div>
      </div>
    );
  }

  // Separate allergens by status for visual priority
  const presentAllergens = product.allergens.filter(
    (a) => a.status === "present" || a.status === "mayContain"
  );
  const unknownAllergens = product.allergens.filter((a) => a.status === "unknown");
  const absentAllergens = product.allergens.filter((a) => a.status === "absent");

  return (
    <div className="flex flex-col gap-4 animate-fade-in-up">
      {/* Product header */}
      <div className="rounded-2xl border bg-card text-card-foreground overflow-hidden">
        {/* Product image */}
        {product.imageUrl && (
          <div className="w-full h-48 bg-muted overflow-hidden">
            <img
              src={product.imageUrl}
              alt={product.name || "Product"}
              className="w-full h-full object-contain p-4"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        )}

        <div className="p-5">
          {/* Name */}
          <h2 className="text-xl font-bold text-foreground leading-tight mb-1">
            {product.name || product.barcode}
          </h2>

          {/* Meta row */}
          <div className="flex flex-wrap gap-2 mt-3">
            {product.brands && (
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Tag className="w-3.5 h-3.5" />
                <span>{product.brands}</span>
              </div>
            )}
            {product.quantity && (
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Weight className="w-3.5 h-3.5" />
                <span>{product.quantity}</span>
              </div>
            )}
            {product.nutriscoreGrade && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Award className="w-3.5 h-3.5" />
                <span>{t.nutriscore}:</span>
                <NutriScoreBadge grade={product.nutriscoreGrade} />
              </div>
            )}
          </div>

          {/* Barcode */}
          <div className="mt-3">
            <Badge variant="outline" className="text-xs font-mono text-muted-foreground">
              {product.barcode}
            </Badge>
          </div>
        </div>
      </div>

      {/* Allergen section */}
      <div className="rounded-2xl border bg-card text-card-foreground p-5">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <span className="text-lg">⚠️</span>
          {t.allergenInfo}
        </h3>

        {/* Present/may contain allergens first */}
        {presentAllergens.length > 0 && (
          <div className="mb-4">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {presentAllergens.map((allergen) => (
                <AllergenBadge key={allergen.key} allergen={allergen} isPreferred={isPreferred(allergen.key)} />
              ))}
            </div>
          </div>
        )}

        {/* Unknown allergens */}
        {unknownAllergens.length > 0 && (
          <div className="mb-4">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {unknownAllergens.map((allergen) => (
                <AllergenBadge key={allergen.key} allergen={allergen} isPreferred={isPreferred(allergen.key)} />
              ))}
            </div>
          </div>
        )}

        {/* Absent allergens */}
        {absentAllergens.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {absentAllergens.map((allergen) => (
              <AllergenBadge key={allergen.key} allergen={allergen} isPreferred={isPreferred(allergen.key)} />
            ))}
          </div>
        )}
      </div>

      {/* Ingredients section — always shown */}
      {(product.ingredients || true) && (
        <div className="rounded-2xl border bg-card text-card-foreground p-5">
          <button
            onClick={() => setShowIngredients((v) => !v)}
            className="w-full flex items-center justify-between text-left"
          >
            <h3 className="font-semibold text-foreground">{t.ingredients}</h3>
            {showIngredients ? (
              <ChevronUp className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
          {showIngredients && (
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {product.ingredients || t.noIngredients}
            </p>
          )}
        </div>
      )}

      {/* Open Food Facts link */}
      {product.openFoodFactsUrl && (
        <a
          href={product.openFoodFactsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200 btn-press"
        >
          <ExternalLink className="w-4 h-4" />
          {t.viewOnOpenFoodFacts}
        </a>
      )}
    </div>
  );
}
