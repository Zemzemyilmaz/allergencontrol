export type AllergenKey =
  | "gluten"
  | "milk"
  | "eggs"
  | "peanuts"
  | "treeNuts"
  | "soy"
  | "fish"
  | "crustaceans"
  | "celery"
  | "mustard"
  | "sesame"
  | "sulphites"
  | "lupin"
  | "molluscs";

export type AllergenStatus = "present" | "absent" | "unknown" | "mayContain";

export interface AllergenInfo {
  key: AllergenKey;
  icon: string;
  /** Open Food Facts tag keywords to match against */
  offTags: string[];
  /** Open Food Facts "may contain" keywords */
  offMayContainTags: string[];
}

export const ALLERGENS: AllergenInfo[] = [
  {
    key: "gluten",
    icon: "🌾",
    offTags: ["en:gluten", "en:wheat", "en:barley", "en:rye", "en:oat", "en:spelt", "en:kamut"],
    offMayContainTags: ["en:may-contain-gluten"],
  },
  {
    key: "milk",
    icon: "🥛",
    offTags: ["en:milk", "en:dairy", "en:lactose", "en:casein", "en:whey"],
    offMayContainTags: ["en:may-contain-milk"],
  },
  {
    key: "eggs",
    icon: "🥚",
    offTags: ["en:eggs", "en:egg"],
    offMayContainTags: ["en:may-contain-eggs"],
  },
  {
    key: "peanuts",
    icon: "🥜",
    offTags: ["en:peanuts", "en:peanut", "en:groundnuts"],
    offMayContainTags: ["en:may-contain-peanuts"],
  },
  {
    key: "treeNuts",
    icon: "🌰",
    offTags: [
      "en:nuts",
      "en:tree-nuts",
      "en:almonds",
      "en:hazelnuts",
      "en:walnuts",
      "en:cashews",
      "en:pecans",
      "en:pistachios",
      "en:macadamia",
      "en:brazil-nuts",
    ],
    offMayContainTags: ["en:may-contain-nuts"],
  },
  {
    key: "soy",
    icon: "🫘",
    offTags: ["en:soybeans", "en:soy", "en:soya"],
    offMayContainTags: ["en:may-contain-soybeans"],
  },
  {
    key: "fish",
    icon: "🐟",
    offTags: ["en:fish", "en:anchovies", "en:sardines", "en:tuna", "en:salmon", "en:cod"],
    offMayContainTags: ["en:may-contain-fish"],
  },
  {
    key: "crustaceans",
    icon: "🦐",
    offTags: ["en:crustaceans", "en:shrimp", "en:crab", "en:lobster", "en:prawns"],
    offMayContainTags: ["en:may-contain-crustaceans"],
  },
  {
    key: "celery",
    icon: "🥬",
    offTags: ["en:celery", "en:celeriac"],
    offMayContainTags: ["en:may-contain-celery"],
  },
  {
    key: "mustard",
    icon: "🌿",
    offTags: ["en:mustard"],
    offMayContainTags: ["en:may-contain-mustard"],
  },
  {
    key: "sesame",
    icon: "🌱",
    offTags: ["en:sesame", "en:sesame-seeds", "en:tahini"],
    offMayContainTags: ["en:may-contain-sesame"],
  },
  {
    key: "sulphites",
    icon: "🍷",
    offTags: ["en:sulphur-dioxide", "en:sulphites", "en:sulfites", "en:sulfur-dioxide"],
    offMayContainTags: ["en:may-contain-sulphites"],
  },
  {
    key: "lupin",
    icon: "🌸",
    offTags: ["en:lupin", "en:lupins", "en:lupine"],
    offMayContainTags: ["en:may-contain-lupin"],
  },
  {
    key: "molluscs",
    icon: "🦑",
    offTags: ["en:molluscs", "en:mollusks", "en:squid", "en:octopus", "en:oysters", "en:mussels", "en:clams", "en:scallops"],
    offMayContainTags: ["en:may-contain-molluscs"],
  },
];

export function detectAllergenStatus(
  allergenTags: string[],
  tracesTags: string[],
  allergenInfo: AllergenInfo,
  hasAllergenData: boolean = false
): AllergenStatus {
  const lowerTags = allergenTags.map((t) => t.toLowerCase());
  const lowerTraces = tracesTags.map((t) => t.toLowerCase());

  const isPresent = allergenInfo.offTags.some((tag) =>
    lowerTags.some((t) => t.includes(tag.replace("en:", "").replace(/-/g, " ")) || t === tag)
  );

  if (isPresent) return "present";

  const mayContain = allergenInfo.offMayContainTags.some((tag) =>
    lowerTraces.some((t) => t.includes(tag.replace("en:", "").replace(/-/g, " ")) || t === tag)
  ) || allergenInfo.offTags.some((tag) =>
    lowerTraces.some((t) => t.includes(tag.replace("en:", "").replace(/-/g, " ")) || t === tag)
  );

  if (mayContain) return "mayContain";

  // If the product has allergen data (tags exist) but this allergen is not listed, it's absent
  if (hasAllergenData) return "absent";

  return "unknown";
}
