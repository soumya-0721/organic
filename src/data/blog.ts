export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "the-art-of-organic-beekeeping",
    title: "The Art of Organic Beekeeping: A Journey into Sustainable Honey",
    excerpt: "Discover how our partner beekeepers nurture bee colonies in pristine forest ecosystems, producing honey that's as pure as nature intended.",
    content: "Beekeeping is one of humanity's oldest partnerships with nature. At Organic Roots, we've taken this ancient practice and elevated it through a commitment to truly organic, sustainable methods. Our bees forage in remote forest areas, far from agricultural chemicals and urban pollution. We never use antibiotics, artificial feeds, or chemical treatments. Instead, we focus on maintaining strong, healthy colonies through proper hive management, swarm prevention, and natural disease resistance. The result is honey that captures the essence of wild places—complex, floral, and alive with beneficial enzymes. Each jar tells the story of thousands of bees, millions of flowers, and a landscape teeming with biodiversity. By choosing our organic honey, you're supporting not just the bees, but entire ecosystems.",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=1200&q=80",
    author: "Amara Singh",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    date: "June 3, 2024",
    readTime: "8 min",
    category: "Farming",
    tags: ["beekeeping", "honey", "sustainability", "organic farming"],
  },
  {
    id: "2",
    slug: "ancient-grains-modern-health",
    title: "Ancient Grains for Modern Health: Why Millets Are Making a Comeback",
    excerpt: "Explore the nutritional powerhouse of millets and why these ancient grains are essential for a sustainable, healthy future.",
    content: "For thousands of years, millets were staple grains across Asia and Africa. Then came the Green Revolution, and these nutrient-dense grains were largely displaced by rice and wheat. Today, millets are experiencing a remarkable renaissance—and for good reason. Nutritionally, millets are superior to refined grains in almost every metric. They're rich in fiber, protein, iron, calcium, and antioxidants. Pearl millet (bajra) is exceptionally high in iron and zinc. Finger millet (ragi) contains 10 times the calcium of rice or wheat. But beyond nutrition, millets are climate heroes. They require minimal water, grow in poor soils, and are naturally pest-resistant. By choosing millets, you're supporting biodiversity, sustainable agriculture, and your own health.",
    image: "https://images.unsplash.com/photo-1614961233916-3e8e2d6e48bc?w=1200&q=80",
    author: "Dr. James Chen",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    date: "May 28, 2024",
    readTime: "10 min",
    category: "Nutrition",
    tags: ["millets", "nutrition", "sustainability", "ancient grains"],
  },
  {
    id: "3",
    slug: "farm-to-table-journey",
    title: "From Our Family Farm to Your Table: A Day in the Life",
    excerpt: "Follow the journey of our organic spices from small family farms in Kerala to kitchens around the world.",
    content: "It begins before sunrise. On a small family farm in the hills of Kerala, Mariamma checks her turmeric crop. The plants are 9 months old, and the leaves are beginning to yellow—a sign that the rhizomes below are ready. She digs carefully, loosening the soil around each plant, revealing clusters of golden-orange turmeric fingers. This is the moment that matters. The turmeric is washed in clean stream water, then spread on bamboo mats to sun-dry for three weeks. Every afternoon, the family turns the turmeric by hand, ensuring even drying. When fully dried, the fingers are polished naturally by rubbing them together—a traditional technique that cleans without water. Finally, the turmeric is stone-ground in small batches, preserving the volatile oils that give fresh turmeric its distinctive aroma and therapeutic properties. From farm to jar, the entire process is done by hand, with care, patience, and generations of knowledge.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&q=80",
    author: "Amara Singh",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    date: "May 20, 2024",
    readTime: "7 min",
    category: "Farming",
    tags: ["farm to table", "spices", "turmeric", "small farmers"],
  },
  {
    id: "4",
    slug: "ultimate-guide-organic-cooking-oils",
    title: "The Ultimate Guide to Organic Cooking Oils: Selection, Storage, and Usage",
    excerpt: "Everything you need to know about choosing and using cold-pressed oils for maximum flavor and nutrition.",
    content: "Not all cooking oils are created equal. The way an oil is extracted, processed, and stored dramatically affects its flavor, nutritional profile, and smoke point. Cold-pressed oils are extracted without heat or chemicals, preserving their natural flavors and beneficial compounds. Extra virgin olive oil is ideal for raw applications—salad dressings, dipping bread, drizzling over vegetables. Its delicate polyphenols are destroyed by high heat. Virgin coconut oil, with its high smoke point (177°C / 350°F), is excellent for sautéing, baking, and roasting. It adds a subtle sweetness and contains beneficial MCTs that support metabolism. Storage matters too: all cold-pressed oils should be kept in dark glass bottles away from heat and light. Once opened, use within 3 months for optimal freshness. Never store oils near the stove—heat accelerates oxidation and rancidity.",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=1200&q=80",
    author: "Priya Patel",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    date: "May 15, 2024",
    readTime: "12 min",
    category: "Guides",
    tags: ["cooking oils", "cold pressed", "nutrition", "cooking tips"],
  },
  {
    id: "5",
    slug: "regenerative-agriculture-future",
    title: "Regenerative Agriculture: How Organic Farming Heals the Planet",
    excerpt: "Learn how our farming practices go beyond sustainability to actively restore soil health, biodiversity, and ecosystems.",
    content: "Sustainability means maintaining the status quo—not causing harm. But at Organic Roots, we believe in going further. Regenerative agriculture is a farming philosophy that actively improves the land. Through practices like cover cropping, crop rotation, no-till farming, and composting, we're rebuilding soil organic matter, sequestering carbon, and restoring biodiversity. Our farms are living ecosystems. Cover crops like cowpea and sunhemp fix nitrogen in the soil. Bees and pollinators thrive in the flowering borders we plant around each field. Birds control pests naturally. The result is food that's more nutritious, farms that are more resilient, and a planet that's healthier. Every purchase from Organic Roots directly supports these regenerative practices. You're not just buying food—you're healing the earth.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80",
    author: "Dr. James Chen",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    date: "May 8, 2024",
    readTime: "9 min",
    category: "Sustainability",
    tags: ["regenerative agriculture", "sustainability", "climate", "soil health"],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
