import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { ALLERGENS, detectAllergenStatus, type AllergenKey, type AllergenStatus } from "../../shared/allergens";

export interface ProductAllergenResult {
  key: AllergenKey;
  icon: string;
  status: AllergenStatus;
}

export interface ProductResult {
  barcode: string;
  found: boolean;
  name?: string;
  brands?: string;
  quantity?: string;
  imageUrl?: string;
  ingredients?: string;
  nutriscoreGrade?: string;
  openFoodFactsUrl?: string;
  allergens: ProductAllergenResult[];
  rawAllergenTags: string[];
  rawTracesTags: string[];
}

async function fetchProductFromOFF(barcode: string): Promise<ProductResult> {
  const url = `https://world.openfoodfacts.org/api/v2/product/${barcode}.json?fields=product_name,brands,quantity,image_url,ingredients_text,allergens_tags,traces_tags,nutriscore_grade`;

  const response = await fetch(url, {
    headers: {
      "User-Agent": "AllergenScanner/1.0 (https://github.com/allergen-scanner)",
    },
  });

  if (!response.ok) {
    throw new Error(`Open Food Facts API error: ${response.status}`);
  }

  const data = await response.json();

  if (data.status !== 1 || !data.product) {
    return {
      barcode,
      found: false,
      allergens: ALLERGENS.map((a) => ({ key: a.key, icon: a.icon, status: "unknown" as AllergenStatus })),
      rawAllergenTags: [],
      rawTracesTags: [],
    };
  }

  const product = data.product;
  const allergenTags: string[] = product.allergens_tags || [];
  const tracesTags: string[] = product.traces_tags || [];
  // hasAllergenData = true means the product has allergen tags, so absent is meaningful
  const hasAllergenData = allergenTags.length > 0;

  // Also parse from ingredients text for better detection
  const ingredientsText = (product.ingredients_text || "").toLowerCase();

  const allergens: ProductAllergenResult[] = ALLERGENS.map((allergenInfo) => {
    let status = detectAllergenStatus(allergenTags, tracesTags, allergenInfo, hasAllergenData);

    // Fallback: check ingredients text if status is unknown
    if (status === "unknown" && ingredientsText) {
      const keywords: Record<AllergenKey, string[]> = {
        gluten: ["gluten", "wheat", "barley", "rye", "oat", "spelt", "buğday", "arpa", "çavdar", "yulaf"],
        milk: ["milk", "dairy", "lactose", "cream", "butter", "cheese", "süt", "peynir", "tereyağ", "krema"],
        eggs: ["egg", "yumurta"],
        peanuts: ["peanut", "groundnut", "yer fıstığı", "yerfıstığı"],
        treeNuts: ["almond", "hazelnut", "walnut", "cashew", "pistachio", "pecan", "badem", "fındık", "ceviz", "kaju", "antep fıstığı"],
        soy: ["soy", "soya", "tofu"],
        fish: ["fish", "balık", "anchovy", "hamsi", "tuna", "ton"],
        crustaceans: ["shrimp", "crab", "lobster", "prawn", "karides", "yengeç"],
        celery: ["celery", "celeriac", "kereviz"],
        mustard: ["mustard", "hardal"],
        sesame: ["sesame", "tahini", "susam"],
        sulphites: ["sulphite", "sulfite", "sulphur", "sulfur", "sülfür", "kükürt"],
        lupin: ["lupin", "lupine", "acı bakla"],
        molluscs: ["mollusc", "mollusk", "squid", "octopus", "oyster", "mussel", "clam", "midye", "ahtapot", "kalamar", "istiridye"],
      };

      const keywordList = keywords[allergenInfo.key] || [];
      if (keywordList.some((kw) => ingredientsText.includes(kw))) {
        status = "present";
      }
    }

    return { key: allergenInfo.key, icon: allergenInfo.icon, status };
  });

  return {
    barcode,
    found: true,
    name: product.product_name || undefined,
    brands: product.brands || undefined,
    quantity: product.quantity || undefined,
    imageUrl: product.image_url || undefined,
    ingredients: product.ingredients_text || undefined,
    nutriscoreGrade: product.nutriscore_grade || undefined,
    openFoodFactsUrl: `https://world.openfoodfacts.org/product/${barcode}`,
    allergens,
    rawAllergenTags: allergenTags,
    rawTracesTags: tracesTags,
  };
}

export const productRouter = router({
  lookup: publicProcedure
    .input(z.object({ barcode: z.string().min(1).max(20) }))
    .query(async ({ input }) => {
      const barcode = input.barcode.trim().replace(/\s/g, "");
      return fetchProductFromOFF(barcode);
    }),
});
