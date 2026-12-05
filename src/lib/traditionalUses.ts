// Traditional-use tags for the tea library filter. Safe to import from client components.
//
// Every tag describes how a culture has brewed a plant, never what it does for the body.
// Card lines read as "Traditionally ..." and the library shows TRADITION_NOTE under them.

export interface UseTag {
  label: string;
  /** Short label for the card chip. */
  short: string;
  /** Group heading in the filter, when the tag belongs to one. */
  group?: string;
}

export const USE_TAGS: Record<string, UseTag> = {
  "after-meals": { label: "After meals", short: "After meals" },
  calm: { label: "Calm & unwind", short: "Calm & unwind" },
  "before-bed": { label: "Before bed", short: "Before bed" },
  "cold-season": { label: "Cold season", short: "Cold season" },
  "morning-lift": { label: "Morning lift", short: "Morning lift" },
  warming: { label: "Warming", short: "Warming" },
  cooling: { label: "Cooling", short: "Cooling" },
  "daily-tonic": { label: "Daily tonic", short: "Daily tonic" },
  ceremony: { label: "Ceremony & gathering", short: "Ceremony & gathering" },
  "wh-cycle": { label: "Women's cycle comfort", short: "Cycle comfort", group: "Women's traditions" },
  "wh-after-birth": { label: "After birth & nursing", short: "After birth & nursing", group: "Women's traditions" },
  "wh-change": { label: "Change of life", short: "Change of life", group: "Women's traditions" },
  "wh-daily": { label: "Daily women's cup", short: "Daily women's cup", group: "Women's traditions" },
};

export const USE_ORDER = Object.keys(USE_TAGS);

export const TRADITION_NOTE =
  "Traditional uses describe how cultures have brewed these plants. They are not medical claims and have not been evaluated by the FDA. Ask a doctor before use if you are pregnant, nursing or take medication.";

const NOT_IN_PREGNANCY = "Not for use during pregnancy unless your doctor or midwife says so.";

interface TraditionEntry {
  uses: string[];
  /** One line on where the tradition comes from. */
  line?: string;
  caution?: string;
}

// Keyed by inventory number. Teas not listed here simply carry no traditional-use tag.
const BY_INVENTORY_NO: Record<number, TraditionEntry> = {
  // Teas already on the shelf
  4: { uses: ["warming"] },
  11: { uses: ["after-meals"] },
  13: { uses: ["calm", "before-bed"] },
  31: { uses: ["warming"] },
  34: { uses: ["morning-lift"] },
  36: { uses: ["after-meals"] },
  40: { uses: ["cooling"] },
  42: { uses: ["calm"] },
  43: { uses: ["cold-season"] },
  60: { uses: ["after-meals"] },
  61: { uses: ["after-meals"] },
  62: { uses: ["after-meals"] },
  63: { uses: ["after-meals"] },
  64: { uses: ["after-meals"] },
  65: { uses: ["after-meals"] },
  66: { uses: ["morning-lift"] },
  67: { uses: ["morning-lift"] },
  68: { uses: ["morning-lift"] },
  69: { uses: ["morning-lift"] },
  70: { uses: ["morning-lift"] },
  77: { uses: ["calm"] },

  // Mountain Rose Herbs order #4769175, December 2026
  78: { uses: ["before-bed", "after-meals"], line: "In South Africa's Cederberg, an everyday and evening cup." },
  79: { uses: ["daily-tonic", "cold-season"], line: "From South Africa's Cape, brewed daily and through the cold months." },
  80: { uses: ["morning-lift", "ceremony"], line: "The Kichwa of the Ecuadorian Amazon brew it before dawn and share it." },
  81: { uses: ["warming", "ceremony"], line: "From the Maya and Aztec cacao tradition, a warming drink to share." },
  82: { uses: ["cold-season", "daily-tonic"], line: "A Nordic and German cold-season cup." },
  83: { uses: ["calm", "cold-season"], line: "Tulsi, from India's Ayurvedic tradition, sipped to unwind." },
  84: { uses: ["after-meals", "daily-tonic"], line: "Roasted after meals in Japan (gobo-cha) and Korea (ueong-cha)." },
  85: {
    uses: ["wh-cycle", "wh-daily"],
    line: "A women's everyday cup in European and North American Indigenous traditions.",
    caution: NOT_IN_PREGNANCY,
  },
  86: {
    uses: ["wh-cycle", "wh-after-birth", "after-meals"],
    line: "Brewed in Mediterranean and Persian homes for cycle comfort and for nursing mothers.",
    caution: `${NOT_IN_PREGNANCY} Avoid with a carrot or celery family allergy.`,
  },
  87: {
    uses: ["wh-change"],
    line: "In European folk tradition, sipped through the change of life.",
    caution: `${NOT_IN_PREGNANCY} Tea amounts only.`,
  },
  88: {
    uses: ["wh-after-birth", "daily-tonic"],
    line: "Part of the warming teas and broths of the Chinese weeks after birth.",
    caution: `${NOT_IN_PREGNANCY} Ask a doctor first if you take blood thinners.`,
  },
};

export function traditionFor(inventoryNo: number | null | undefined): TraditionEntry {
  if (inventoryNo == null) return { uses: [] };
  const e = BY_INVENTORY_NO[inventoryNo];
  return e ? { ...e, uses: e.uses.filter((u) => USE_TAGS[u]) } : { uses: [] };
}
