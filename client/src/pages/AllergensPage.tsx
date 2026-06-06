import { useLanguage } from "@/contexts/LanguageContext";
import { ALLERGENS } from "../../../shared/allergens";
import { cn } from "@/lib/utils";

const allergenDescriptions: Record<string, { tr: string; en: string }> = {
  gluten: {
    tr: "Buğday, arpa, çavdar, yulaf ve bunların türevlerinde bulunan protein kompleksi.",
    en: "Protein complex found in wheat, barley, rye, oats and their derivatives.",
  },
  milk: {
    tr: "İnek, koyun, keçi sütü ve süt ürünleri (peynir, tereyağı, yoğurt).",
    en: "Cow, sheep, goat milk and dairy products (cheese, butter, yogurt).",
  },
  eggs: {
    tr: "Tavuk ve diğer kanatlı hayvanların yumurtaları ve yumurta ürünleri.",
    en: "Eggs from chicken and other poultry, and egg-derived products.",
  },
  peanuts: {
    tr: "Yer fıstığı ve yer fıstığı içeren ürünler (yer fıstığı ezmesi, yağı).",
    en: "Peanuts and peanut-containing products (peanut butter, oil).",
  },
  treeNuts: {
    tr: "Badem, fındık, ceviz, kaju, antep fıstığı, Brezilya fıstığı ve diğerleri.",
    en: "Almonds, hazelnuts, walnuts, cashews, pistachios, Brazil nuts and others.",
  },
  soy: {
    tr: "Soya fasulyesi ve soya içeren ürünler (tofu, soya sütü, soya sosu).",
    en: "Soybeans and soy-containing products (tofu, soy milk, soy sauce).",
  },
  fish: {
    tr: "Tüm balık türleri ve balık içeren ürünler (balık sosu, Worcestershire sosu).",
    en: "All fish species and fish-containing products (fish sauce, Worcestershire sauce).",
  },
  crustaceans: {
    tr: "Karides, yengeç, ıstakoz, karides ezmesi ve türevleri.",
    en: "Shrimp, crab, lobster, shrimp paste and their derivatives.",
  },
  celery: {
    tr: "Kereviz sapı, kereviz tohumu, kereviz tuzu ve kereviz içeren ürünler.",
    en: "Celery stalks, celery seeds, celery salt and celery-containing products.",
  },
  mustard: {
    tr: "Hardal tohumu, hardal yaprakları, hardal tozu ve hardal içeren ürünler.",
    en: "Mustard seeds, mustard leaves, mustard powder and mustard-containing products.",
  },
  sesame: {
    tr: "Susam tohumu, tahini, susam yağı ve susam içeren ürünler.",
    en: "Sesame seeds, tahini, sesame oil and sesame-containing products.",
  },
  sulphites: {
    tr: "Kükürt dioksit ve sülfitler; şarap, kurutulmuş meyve ve konservelerde bulunur.",
    en: "Sulphur dioxide and sulphites; found in wine, dried fruits and preserves.",
  },
  lupin: {
    tr: "Acı bakla unu ve acı bakla içeren ürünler; glüten içermez ancak alerjiktir.",
    en: "Lupin flour and lupin-containing products; gluten-free but allergenic.",
  },
  molluscs: {
    tr: "Midye, istiridye, kalamar, ahtapot, salyangoz ve diğer yumuşakçalar.",
    en: "Mussels, oysters, squid, octopus, snails and other molluscs.",
  },
};

export default function AllergensPage() {
  const { t, language } = useLanguage();

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          {t.allergensTitle}
        </h1>
        <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
          {t.allergensSubtitle}
        </p>
      </div>

      {/* Allergen grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-children">
        {ALLERGENS.map((allergen, idx) => {
          const desc = allergenDescriptions[allergen.key];
          const name = t.allergens14[allergen.key];
          return (
            <div
              key={allergen.key}
              className={cn(
                "flex gap-4 p-4 rounded-2xl border bg-card text-card-foreground",
                "hover:border-primary/30 hover:bg-accent/30 transition-all duration-200"
              )}
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl">
                {allergen.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground text-sm">{name}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {desc ? desc[language] : ""}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* EU regulation note */}
      <div className="mt-6 p-4 rounded-2xl bg-accent/40 border border-accent">
        <p className="text-xs text-muted-foreground leading-relaxed">
          {language === "tr"
            ? "Bu liste, AB Gıda Bilgi Yönetmeliği (EU) No 1169/2011 kapsamındaki 14 zorunlu alerjeni içermektedir. Üreticiler bu maddeleri gıda etiketlerinde vurgulamak zorundadır."
            : "This list covers the 14 mandatory allergens under EU Food Information Regulation (EU) No 1169/2011. Manufacturers are required to highlight these substances on food labels."}
        </p>
      </div>
    </div>
  );
}
