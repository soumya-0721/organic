export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  description: string;
  longDescription: string;
  image: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  weight: string;
  origin: string;
  ingredients: string[];
  howToUse: string;
  benefits: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    slug: "wild-forest-honey",
    name: "Wild Forest Honey",
    category: "Pure Honey",
    categorySlug: "pure-honey",
    price: 24.00,
    description: "Raw, unfiltered honey from remote forest apiaries, rich in antioxidants and natural enzymes.",
    longDescription: "Harvested from untouched forest ecosystems, our Wild Forest Honey is a pure, raw delicacy. Our bees forage on wildflowers, eucalyptus, and native blossoms, creating a complex, floral honey with remarkable depth. Each jar is cold-extracted and never heated above 35°C, preserving every beneficial enzyme, antioxidant, and natural compound. The result is a honey that tastes of the wild places it comes from—earthy, floral, and genuinely alive.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80",
    badge: "Best Seller",
    rating: 5,
    reviewCount: 124,
    weight: "500g / 16oz",
    origin: "Remote forest apiaries, Western Ghats",
    ingredients: ["100% Pure Wild Forest Honey", "No additives", "No processing"],
    howToUse: "Enjoy a spoonful daily, drizzle over oatmeal, yogurt, or pancakes, or use as a natural sweetener in teas and baking.",
    benefits: ["Rich in antioxidants", "Natural energy boost", "Soothes sore throats", "Supports immune system", "Contains natural enzymes"],
    inStock: true,
  },
  {
    id: "2",
    slug: "extra-virgin-olive-oil",
    name: "Extra Virgin Olive Oil",
    category: "Cold Pressed Oils",
    categorySlug: "cold-pressed-oils",
    price: 32.00,
    description: "First cold press, single-estate Tuscan olives with a rich, peppery finish.",
    longDescription: "Our Extra Virgin Olive Oil comes from a single family estate in the hills of Tuscany, where olive trees have been cultivated for over four centuries. The olives are hand-picked at peak ripeness and stone-pressed within hours of harvest. The result is an oil with a brilliant green-gold hue, a grassy aroma, and a distinctive peppery finish that signals its high polyphenol content. Perfect for dipping, dressing, and finishing dishes.",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=80",
    badge: "Limited",
    rating: 5,
    reviewCount: 89,
    weight: "750ml / 25.4oz",
    origin: "Single estate, Tuscany, Italy",
    ingredients: ["100% Extra Virgin Olive Oil", "First cold press", "Unfiltered"],
    howToUse: "Use raw for salads, dipping bread, and drizzling over vegetables. Also excellent for gentle sautéing and roasting.",
    benefits: ["High in polyphenols", "Heart-healthy monounsaturated fats", "Anti-inflammatory properties", "Rich in vitamin E", "Supports brain health"],
    inStock: true,
  },
  {
    id: "3",
    slug: "pearl-millet-flour",
    name: "Pearl Millet Flour",
    category: "Organic Millets",
    categorySlug: "organic-millets",
    price: 18.00,
    description: "Stone-ground from heirloom pearl millet, naturally gluten-free and nutrient-dense.",
    longDescription: "Our Pearl Millet Flour is made from heirloom bajra varieties grown using traditional dry farming methods in Rajasthan. The millet is stone-ground in small batches to preserve its natural oils and nutrients. Rich in iron, fiber, and essential amino acids, this flour has a subtle nutty sweetness and works beautifully in both sweet and savory baking. A staple grain of ancient India, pearl millet is drought-resistant and one of the most sustainable crops on earth.",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&q=80",
    badge: "New",
    rating: 4.5,
    reviewCount: 67,
    weight: "1kg / 2.2lb",
    origin: "Dry farmed, Rajasthan, India",
    ingredients: ["100% Organic Pearl Millet"],
    howToUse: "Use in flatbreads, pancakes, muffins, or as a gluten-free flour blend. Mix with warm water and a pinch of salt for traditional rotis.",
    benefits: ["Naturally gluten-free", "High in iron and fiber", "Low glycemic index", "Rich in antioxidants", "Sustainable crop"],
    inStock: true,
  },
  {
    id: "4",
    slug: "golden-turmeric-powder",
    name: "Golden Turmeric Powder",
    category: "Farm Fresh Spices",
    categorySlug: "farm-fresh-spices",
    price: 14.00,
    description: "Sun-dried, single-origin turmeric from Kerala with vibrant color and potent curcumin.",
    longDescription: "Our Golden Turmeric Powder comes from small family farms in Kerala, where turmeric has been cultivated for over 3,000 years. The rhizomes are harvested at 9 months, when curcumin levels peak, then sun-dried for 3 weeks and gently ground to preserve volatile oils. The result is a deeply aromatic, brilliant orange powder with a warm, earthy flavor and exceptional potency. Each batch is tested for curcumin content to ensure you receive the highest quality turmeric available.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80",
    badge: "Organic",
    rating: 5,
    reviewCount: 156,
    weight: "200g / 7oz",
    origin: "Family farms, Kerala, India",
    ingredients: ["100% Organic Turmeric Root"],
    howToUse: "Add to curries, soups, smoothies, golden milk lattes, or use as a natural food coloring and beauty ingredient.",
    benefits: ["High curcumin content", "Powerful anti-inflammatory", "Rich in antioxidants", "Supports joint health", "Boosts immunity"],
    inStock: true,
  },
  {
    id: "5",
    slug: "cold-pressed-coconut-oil",
    name: "Virgin Coconut Oil",
    category: "Cold Pressed Oils",
    categorySlug: "cold-pressed-oils",
    price: 28.00,
    description: "Cold-pressed from fresh organic coconuts, unrefined and rich in medium-chain triglycerides.",
    longDescription: "Our Virgin Coconut Oil is extracted from fresh, organic coconuts harvested from family-owned plantations in Sri Lanka. The coconut meat is cold-pressed within hours of cracking, and the resulting oil is gently filtered but never refined, bleached, or deodorized. This preserves the natural coconut aroma, flavor, and all beneficial medium-chain triglycerides (MCTs). A versatile oil for cooking, baking, and natural skincare.",
    image: "https://images.unsplash.com/photo-1557008075-7f2c5c4afbb7?w=800&q=80",
    badge: "Organic",
    rating: 4.5,
    reviewCount: 98,
    weight: "500ml / 16.9oz",
    origin: "Family plantations, Sri Lanka",
    ingredients: ["100% Organic Virgin Coconut Oil"],
    howToUse: "Use for cooking, baking, smoothies, coffee, or as a natural moisturizer for skin and hair.",
    benefits: ["Rich in MCTs", "Boosts metabolism", "Antimicrobial properties", "Great for skin and hair", "Heat-stable for cooking"],
    inStock: true,
  },
  {
    id: "6",
    slug: "organic-finger-millet",
    name: "Organic Finger Millet (Ragi)",
    category: "Organic Millets",
    categorySlug: "organic-millets",
    price: 16.00,
    description: "Premium ragi from organic farms, exceptionally high in calcium and amino acids.",
    longDescription: "Our Organic Finger Millet, known as ragi, is grown by smallholder farmers in the hills of Karnataka using traditional rain-fed farming methods. This ancient grain is one of the most nutritious cereals on earth, containing 10 times the calcium of rice or wheat. The tiny, dark-red grains are carefully cleaned and stone-ground into a fine flour with a distinctive earthy, nutty flavor. A staple of traditional South Indian cuisine, ragi is experiencing a well-deserved renaissance.",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80",
    badge: "Premium",
    rating: 4.5,
    reviewCount: 73,
    weight: "1kg / 2.2lb",
    origin: "Rain-fed farms, Karnataka, India",
    ingredients: ["100% Organic Finger Millet (Ragi)"],
    howToUse: "Use for porridge, dosas, cookies, cakes, and as a nutritious flour blend for rotis and breads.",
    benefits: ["Highest calcium content of any grain", "Rich in iron and fiber", "Naturally gluten-free", "Supports bone health", "Low glycemic index"],
    inStock: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}
