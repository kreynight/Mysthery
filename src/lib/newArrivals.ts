// Mountain Rose Herbs order #4769175 (shipped Dec 2, 2026), as InventoryIngredient rows.
// Used to show these teas on preview deployments before they are in the database,
// and as the source for prisma/sql/2026-12-mountain-rose-herbs.sql.

export interface NewArrival {
  inventoryNo: number;
  name: string;
  brand: string;
  category: string;
  ingredientsKey: string;
  flavorNotes: string;
  wellnessFunction: string;
  caffeineLevel: string;
  culturalRoots: string;
  format: string;
  verificationLevel: string;
  notes: string;
  gramsOnHand: number;
}

const ORDER = "Mountain Rose Herbs order #4769175, Dec 2026";
const BAG = "loose, 4 oz bag (113 g)";
const BAG_G = 113;
// The order doesn't give the tins' net weight. Placeholder until they are weighed.
const TIN_G = 56;
const TIN_NOTE = `${ORDER}. Tin net weight not on the order: 56 g is a placeholder, weigh on arrival`;

export const NEW_ARRIVALS: NewArrival[] = [
  {
    inventoryNo: 78,
    name: "Red Rooibos",
    brand: "Mountain Rose Herbs",
    category: "Herbal",
    ingredientsKey: "Rooibos (Aspalathus linearis), organic, Fair for Life",
    flavorNotes: "sweet, woody, honeyed",
    wellnessFunction: "traditionally an everyday and evening cup",
    caffeineLevel: "None",
    culturalRoots: "Cederberg, South Africa (Khoikhoi tradition)",
    format: "loose leaf tin",
    verificationLevel: "ASSUMED_PARTIAL",
    notes: TIN_NOTE,
    gramsOnHand: TIN_G,
  },
  {
    inventoryNo: 79,
    name: "Honeybush",
    brand: "Mountain Rose Herbs",
    category: "Herbal",
    ingredientsKey: "Honeybush (Cyclopia), organic",
    flavorNotes: "honey, dried fruit, mellow",
    wellnessFunction: "traditionally a daily and cold-season cup",
    caffeineLevel: "None",
    culturalRoots: "Eastern and Western Cape, South Africa",
    format: "loose leaf tin",
    verificationLevel: "ASSUMED_PARTIAL",
    notes: TIN_NOTE,
    gramsOnHand: TIN_G,
  },
  {
    inventoryNo: 80,
    name: "Guayusa",
    brand: "Mountain Rose Herbs",
    category: "Herbal (guayusa leaf)",
    ingredientsKey: "Guayusa leaf (Ilex guayusa), organic",
    flavorNotes: "smooth, earthy, lightly sweet",
    wellnessFunction: "traditionally brewed before dawn for energy and gathering",
    caffeineLevel: "Medium",
    culturalRoots: "Ecuadorian Amazon (Kichwa tradition)",
    format: "loose leaf tin",
    verificationLevel: "ASSUMED_PARTIAL",
    notes: TIN_NOTE,
    gramsOnHand: TIN_G,
  },
  {
    inventoryNo: 81,
    name: "Roasted Cacao Nibs",
    brand: "Mountain Rose Herbs",
    category: "Add-in (roasted cacao)",
    ingredientsKey: "Roasted cacao nibs, organic, Fair for Life",
    flavorNotes: "chocolate, roasted, nutty",
    wellnessFunction: "traditionally a warming drink to share",
    caffeineLevel: "Low",
    culturalRoots: "Mesoamerica (Maya and Aztec cacao tradition)",
    format: BAG,
    verificationLevel: "THREAD_LOG",
    notes: ORDER,
    gramsOnHand: BAG_G,
  },
  {
    inventoryNo: 82,
    name: "Rose Hips",
    brand: "Mountain Rose Herbs",
    category: "Herbal",
    ingredientsKey: "Rose hips, organic",
    flavorNotes: "tart, fruity",
    wellnessFunction: "traditionally a cold-season and daily cup",
    caffeineLevel: "None",
    culturalRoots: "Germany and Scandinavia (Hagebuttentee, nyponsoppa)",
    format: BAG,
    verificationLevel: "THREAD_LOG",
    notes: ORDER,
    gramsOnHand: BAG_G,
  },
  {
    inventoryNo: 83,
    name: "Holy Basil (Vana Tulsi)",
    brand: "Mountain Rose Herbs",
    category: "Herbal",
    ingredientsKey: "Vana tulsi (Ocimum gratissimum), organic",
    flavorNotes: "clove-like, peppery, herbal",
    wellnessFunction: "traditionally sipped to unwind and in the cold season",
    caffeineLevel: "None",
    culturalRoots: "India (Ayurvedic tradition)",
    format: BAG,
    verificationLevel: "THREAD_LOG",
    notes: ORDER,
    gramsOnHand: BAG_G,
  },
  {
    inventoryNo: 84,
    name: "Burdock Root",
    brand: "Mountain Rose Herbs",
    category: "Herbal (root)",
    ingredientsKey: "Burdock root, US grown, organic",
    flavorNotes: "earthy, sweet, toasty",
    wellnessFunction: "traditionally a roasted after-meal cup",
    caffeineLevel: "None",
    culturalRoots: "Japan and Korea (gobo-cha, ueong-cha)",
    format: BAG,
    verificationLevel: "THREAD_LOG",
    notes: ORDER,
    gramsOnHand: BAG_G,
  },
  {
    inventoryNo: 85,
    name: "Raspberry Leaf",
    brand: "Mountain Rose Herbs",
    category: "Herbal",
    ingredientsKey: "Red raspberry leaf, organic",
    flavorNotes: "mild, grassy, like black tea",
    wellnessFunction: "traditionally a women's everyday cup",
    caffeineLevel: "None",
    culturalRoots: "European and North American Indigenous traditions",
    format: BAG,
    verificationLevel: "THREAD_LOG",
    notes: ORDER,
    gramsOnHand: BAG_G,
  },
  {
    inventoryNo: 86,
    name: "Fennel Seed",
    brand: "Mountain Rose Herbs",
    category: "Herbal (seed)",
    ingredientsKey: "Fennel seed, organic",
    flavorNotes: "sweet, anise",
    wellnessFunction: "traditionally brewed after meals and for women's cycle comfort",
    caffeineLevel: "None",
    culturalRoots: "Mediterranean and Persian traditions",
    format: BAG,
    verificationLevel: "THREAD_LOG",
    notes: ORDER,
    gramsOnHand: BAG_G,
  },
  {
    inventoryNo: 87,
    name: "Sage Leaf",
    brand: "Mountain Rose Herbs",
    category: "Herbal",
    ingredientsKey: "Garden sage leaf, organic",
    flavorNotes: "savory, piney",
    wellnessFunction: "traditionally sipped through the change of life",
    caffeineLevel: "None",
    culturalRoots: "European folk tradition",
    format: BAG,
    verificationLevel: "THREAD_LOG",
    notes: ORDER,
    gramsOnHand: BAG_G,
  },
  {
    inventoryNo: 88,
    name: "Goji Berries (Lycii)",
    brand: "Mountain Rose Herbs",
    category: "Herbal (dried berry)",
    ingredientsKey: "Lycii berries (goji), organic",
    flavorNotes: "sweet, tangy, raisin-like",
    wellnessFunction: "traditionally a nourishing daily and after-birth cup",
    caffeineLevel: "None",
    culturalRoots: "Ningxia, China",
    format: BAG,
    verificationLevel: "THREAD_LOG",
    notes: ORDER,
    gramsOnHand: BAG_G,
  },
];
