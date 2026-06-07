export interface Category {
  id: string;
  slug: string;
  name: string;
  story: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "1",
    slug: "pure-honey",
    name: "Pure Honey",
    story: "Wildflower honey harvested from untouched forests, rich in antioxidants and natural sweetness.",
    description: "Our honey is sourced from remote forest apiaries where bees forage on wildflowers and native blossoms. Each variety is single-origin, raw, and unfiltered—preserving every enzyme, antioxidant, and note of terroir.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80",
    productCount: 1,
  },
  {
    id: "2",
    slug: "cold-pressed-oils",
    name: "Cold Pressed Oils",
    story: "Stone-ground oils pressed at low temperatures to preserve every nutrient and flavor compound.",
    description: "Using traditional stone mills and hydraulic presses, we extract oils at temperatures below 40°C. This gentle process retains the full spectrum of flavors, aromas, and nutritional benefits that high-heat methods destroy.",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=80",
    productCount: 2,
  },
  {
    id: "3",
    slug: "organic-millets",
    name: "Organic Millets",
    story: "Ancient grains cultivated using traditional methods, packed with essential nutrients and rich earthy flavors.",
    description: "Millets are among the oldest cultivated grains, prized for their resilience and nutrition. We work with small family farms practicing traditional dry-land agriculture to bring you the finest heirloom varieties.",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&q=80",
    productCount: 2,
  },
  {
    id: "4",
    slug: "farm-fresh-spices",
    name: "Farm Fresh Spices",
    story: "Single-origin spices hand-picked at peak ripeness, sun-dried and ground in small batches.",
    description: "Our spices are grown by smallholder farmers who have cultivated these crops for generations. Harvested at peak ripeness, sun-dried naturally, and ground in small batches to preserve volatile oils and complex flavor profiles.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80",
    productCount: 1,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
