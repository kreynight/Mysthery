// Traditional wellness uses for every tea on the shelf. Safe to import from client components.
//
// Every tag describes how cultures have brewed a plant, never what it does for the body.
// Cards read "Traditionally: ...", and TRADITION_NOTE shows wherever the uses do.
// One tea can carry many uses, so it shows up under each of them.

export interface UseGroup {
  key: string;
  /** Filter label for the whole group. */
  label: string;
  /** One plain line under the group, in the filter panel. */
  blurb: string;
}

export interface UseTag {
  label: string;
  group: string;
}

export const USE_GROUPS: UseGroup[] = [
  {
    key: "women",
    label: "Women's health & wellness",
    blurb: "Teas women across many cultures have brewed for the cycle, after birth, menopause and everyday care.",
  },
  { key: "cold", label: "Colds & cold season", blurb: "Cups brewed through the cold months, for sniffles, sore throats and fevers." },
  { key: "cleanse", label: "Blood wash & cleanse", blurb: "Bitter barks, roots and bush teas brewed to cleanse and reset." },
  { key: "digest", label: "Digestion & after meals", blurb: "Cups poured after a big meal to settle the stomach." },
  { key: "calm", label: "Calm & sleep", blurb: "Evening cups and teas sipped to unwind." },
  { key: "energy", label: "Energy & focus", blurb: "Morning brews and teas for steady focus." },
  { key: "ritual", label: "Everyday tonics & rituals", blurb: "Daily tonics, warming and cooling cups, and teas made to share." },
];

export const USE_TAGS: Record<string, UseTag> = {
  // Women's health & wellness
  "wh-cycle": { label: "Cycle & cramp comfort", group: "women" },
  "wh-after-birth": { label: "After birth & nursing", group: "women" },
  "wh-menopause": { label: "Menopause & change of life", group: "women" },
  "wh-daily": { label: "Daily women's tonic", group: "women" },
  "wh-beauty": { label: "Skin & beauty traditions", group: "women" },
  // Colds & cold season
  colds: { label: "Colds & cold season", group: "cold" },
  throat: { label: "Sore throat comfort", group: "cold" },
  fever: { label: "Fever traditions", group: "cold" },
  // Blood wash & cleanse
  "blood-wash": { label: "Blood wash & blood cleanse", group: "cleanse" },
  detox: { label: "Detox & reset", group: "cleanse" },
  kidney: { label: "Kidney & urinary traditions", group: "cleanse" },
  circulation: { label: "Circulation traditions", group: "cleanse" },
  // Digestion
  "after-meals": { label: "After meals", group: "digest" },
  bloating: { label: "Bloating & upset stomach", group: "digest" },
  // Calm & sleep
  unwind: { label: "Calm & unwind", group: "calm" },
  sleep: { label: "Sleep & bedtime", group: "calm" },
  mood: { label: "Mood lift", group: "calm" },
  // Energy & focus
  morning: { label: "Morning energy", group: "energy" },
  focus: { label: "Calm focus", group: "energy" },
  // Everyday tonics & rituals
  "daily-tonic": { label: "Daily tonic", group: "ritual" },
  warming: { label: "Warming", group: "ritual" },
  cooling: { label: "Cooling in the heat", group: "ritual" },
  ceremony: { label: "Ceremony & gathering", group: "ritual" },
  afternoon: { label: "Afternoon tea ritual", group: "ritual" },
};

export const USE_ORDER = Object.keys(USE_TAGS);

/** Filter values: a group is "g:<key>", a single use is its tag key. */
export const groupValue = (key: string) => `g:${key}`;

export function labelForUse(value: string): string {
  if (value.startsWith("g:")) return USE_GROUPS.find((g) => g.key === value.slice(2))?.label || value;
  return USE_TAGS[value]?.label || value;
}

export function matchesUse(uses: string[], value: string | null): boolean {
  if (!value) return true;
  if (value.startsWith("g:")) {
    const g = value.slice(2);
    return uses.some((u) => USE_TAGS[u]?.group === g);
  }
  return uses.includes(value);
}

export function isUseValue(value: string | null | undefined): value is string {
  if (!value) return false;
  if (value.startsWith("g:")) return USE_GROUPS.some((g) => g.key === value.slice(2));
  return !!USE_TAGS[value];
}

export const TRADITION_NOTE =
  "Traditional uses describe how cultures have brewed these plants for generations. They are not medical claims. These statements have not been evaluated by the Food and Drug Administration, and these products are not intended to diagnose, treat, cure or prevent any disease. Ask your doctor before use if you are pregnant, nursing, take medication or have a health condition.";

const NOT_IN_PREGNANCY = "Not for use during pregnancy unless your doctor or midwife says so.";

export interface TraditionEntry {
  uses: string[];
  /** One line on where the tradition comes from. */
  line?: string;
  caution?: string;
}

// Keyed by inventory number (InventoryIngredient.inventoryNo).
const BY_INVENTORY_NO: Record<number, TraditionEntry> = {
  1: { uses: ["warming", "colds"], line: "Mulled spices, a British winter cup." },
  2: { uses: ["morning", "detox"] },
  3: { uses: ["mood", "morning"] },
  4: { uses: ["warming", "after-meals"], line: "Spiced chai, poured after meals across South Asia." },
  5: { uses: ["mood", "morning"] },
  6: { uses: ["afternoon"] },
  7: { uses: ["colds"], line: "Elderberry, a European folk cup for the cold season." },
  8: {
    uses: ["warming", "daily-tonic", "wh-after-birth"],
    line: "Turmeric, the base of India's golden milk and a staple of Indian care in the weeks after birth.",
  },
  9: { uses: ["kidney"], line: "A Mexican herbal blend traditionally brewed for the kidneys.", caution: "Ask a doctor first if you have a kidney condition." },
  10: { uses: ["colds"] },
  11: { uses: ["after-meals", "bloating", "cooling"], line: "Mint, poured after meals from Morocco to the Mediterranean." },
  12: { uses: ["sleep"] },
  13: { uses: ["unwind", "sleep"], line: "Lavender, an evening flower in European and Persian herbal traditions." },
  14: { uses: ["unwind", "after-meals", "mood"] },
  15: { uses: ["after-meals", "warming"], line: "Ripe pu-erh, poured after rich meals in Yunnan and Guangdong." },
  16: { uses: ["after-meals", "bloating"], line: "In the style of Italian amari, bitter herbs taken around meals." },
  17: { uses: ["wh-beauty"], line: "Peach gum, simmered into Chinese beauty sweets and teas." },
  18: { uses: ["morning", "cooling"] },
  19: { uses: ["unwind", "afternoon"] },
  20: { uses: ["focus", "afternoon"] },
  21: { uses: ["mood", "afternoon"] },
  22: { uses: ["afternoon", "ceremony"], line: "Made for the British afternoon tea table." },
  23: { uses: ["morning"] },
  24: { uses: ["mood", "afternoon"] },
  25: { uses: ["morning", "afternoon"] },
  26: { uses: ["morning"] },
  27: { uses: ["mood", "afternoon"] },
  28: { uses: ["afternoon"] },
  29: { uses: ["morning"] },
  30: { uses: ["morning", "afternoon"] },
  31: { uses: ["colds", "after-meals", "warming"] },
  32: { uses: ["cooling"] },
  33: { uses: ["sleep"] },
  34: {
    uses: ["morning", "focus", "ceremony"],
    line: "Yerba mate, passed around in a shared gourd in Guaraní, Argentine and Brazilian tradition.",
  },
  35: { uses: ["sleep", "colds"], line: "A Caribbean bush tea of orange leaf and soursop, brewed at bedtime." },
  36: { uses: ["after-meals", "bloating"], line: "Pomelo, a Caribbean bush tea for a heavy stomach." },
  37: { uses: ["colds", "unwind"], line: "Soursop leaf and lemongrass, a Caribbean cold-weather cup." },
  38: {
    uses: ["fever", "blood-wash", "detox"],
    line: "Cerasee (bitter melon vine), a Caribbean bush tea for fevers and for washing the blood.",
    caution: `${NOT_IN_PREGNANCY} Ask a doctor first if you take blood sugar medicine.`,
  },
  39: { uses: ["circulation", "after-meals"], line: "Bay rum leaf, a Caribbean bush tea for circulation and digestion." },
  40: { uses: ["blood-wash", "cooling"], line: "Mabi bark, a Caribbean drink brewed to wash the blood and cool down." },
  41: {
    uses: ["detox", "after-meals"],
    line: "Wormseed, used in Caribbean and Latin American folk cleanses.",
    caution: "Not for use during pregnancy, while nursing or for children. Tea amounts only.",
  },
  42: { uses: ["unwind", "mood"], line: "Lemon balm, an old calming herb from Europe to the Caribbean." },
  43: { uses: ["colds", "throat"], line: "A Caribbean bush tea for colds and coughs." },
  44: { uses: ["morning", "focus"] },
  45: { uses: ["focus", "morning"], line: "Matcha, whisked in the Japanese tea ceremony." },
  46: { uses: ["morning", "cooling"] },
  47: { uses: ["morning"] },
  48: { uses: ["morning", "mood"] },
  49: { uses: ["cooling", "after-meals"] },
  50: { uses: ["afternoon"] },
  51: { uses: ["cooling"] },
  52: { uses: ["unwind", "sleep"] },
  53: { uses: ["focus"], line: "Uji green tea from Kyoto, sipped for calm focus." },
  54: { uses: ["focus"], line: "Shade-grown gyokuro, a Japanese tea for slow, focused sipping." },
  55: { uses: ["throat", "colds"], line: "Western herbal throat tea.", caution: "Contains licorice root. Ask a doctor first if you have high blood pressure." },
  56: { uses: ["afternoon", "mood"] },
  57: { uses: ["sleep"] },
  58: { uses: ["sleep"] },
  59: {
    uses: ["unwind", "wh-daily"],
    line: "Ayurvedic herbs, with shatavari, long kept in India as a women's tonic.",
    caution: NOT_IN_PREGNANCY,
  },
  60: { uses: ["after-meals", "warming"] },
  61: { uses: ["after-meals", "warming"] },
  62: { uses: ["after-meals", "warming"] },
  63: { uses: ["after-meals", "bloating"], line: "Aged citrus peel with ripe pu-erh, a Guangdong after-meal pairing." },
  64: { uses: ["after-meals", "focus"] },
  65: { uses: ["after-meals", "focus"] },
  66: { uses: ["morning", "warming"] },
  67: { uses: ["morning", "warming"] },
  68: { uses: ["morning", "warming"] },
  69: { uses: ["morning", "warming"] },
  70: { uses: ["morning", "warming"] },
  71: { uses: ["after-meals", "daily-tonic"], line: "Genmaicha, an everyday Japanese cup with toasted rice." },
  72: { uses: ["unwind", "after-meals"], line: "Roasted hojicha, a low-caffeine Japanese evening cup." },
  73: { uses: ["unwind", "after-meals"] },
  74: { uses: ["focus"] },
  75: { uses: ["focus", "morning"] },
  76: { uses: ["unwind", "after-meals"] },
  77: { uses: ["unwind"], line: "GABA oolong, a Taiwanese tea sipped to unwind." },
  78: { uses: ["warming", "focus"] },
  79: { uses: ["warming", "after-meals"] },
  80: { uses: ["unwind", "focus"] },

  // Mountain Rose Herbs order, December 2026
  81: { uses: ["warming", "ceremony", "mood"], line: "From the Maya and Aztec cacao tradition, a warming drink to share." },
  82: { uses: ["colds", "daily-tonic"], line: "A Nordic and German cold-season cup." },
  83: { uses: ["unwind", "colds"], line: "Tulsi, from India's Ayurvedic tradition, sipped to unwind and in the cold season." },
  84: {
    uses: ["after-meals", "daily-tonic", "blood-wash"],
    line: "Roasted after meals in Japan and Korea, and a blood-cleansing root in Western folk herbalism.",
  },
  85: {
    uses: ["wh-cycle", "wh-daily"],
    line: "A women's everyday cup in European and North American Indigenous traditions.",
    caution: NOT_IN_PREGNANCY,
  },
  86: {
    uses: ["wh-cycle", "wh-after-birth", "after-meals", "bloating"],
    line: "Brewed in Mediterranean and Persian homes for cycle comfort, for nursing mothers and after meals.",
    caution: `${NOT_IN_PREGNANCY} Avoid with a carrot or celery family allergy.`,
  },
  87: {
    uses: ["wh-menopause", "throat"],
    line: "In European folk tradition, sipped through the change of life and gargled for sore throats.",
    caution: `${NOT_IN_PREGNANCY} Not while nursing. Tea amounts only.`,
  },
  88: {
    uses: ["wh-after-birth", "wh-daily", "daily-tonic"],
    line: "Part of the warming teas and broths of the Chinese weeks after birth.",
    caution: `${NOT_IN_PREGNANCY} Ask a doctor first if you take blood thinners.`,
  },
  89: {
    uses: ["sleep", "after-meals", "daily-tonic", "wh-after-birth"],
    line: "In South Africa's Cederberg, an everyday and evening cup, long given to new mothers.",
  },
  90: { uses: ["daily-tonic", "colds"], line: "From South Africa's Cape, brewed daily and through the cold months." },
  91: { uses: ["morning", "focus", "ceremony"], line: "The Kichwa of the Ecuadorian Amazon brew it before dawn and share it." },
};

export function traditionFor(inventoryNo: number | null | undefined): TraditionEntry {
  if (inventoryNo == null) return { uses: [] };
  const e = BY_INVENTORY_NO[inventoryNo];
  return e ? { ...e, uses: e.uses.filter((u) => USE_TAGS[u]) } : { uses: [] };
}

/** Labels for a tea's uses, in filter order. */
export function labelsForUses(uses: string[]): string[] {
  return USE_ORDER.filter((k) => uses.includes(k)).map((k) => USE_TAGS[k].label);
}
