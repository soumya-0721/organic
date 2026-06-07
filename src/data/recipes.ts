export interface Recipe {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  badge: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
  productUsed: string;
  productSlug: string;
}

export const recipes: Recipe[] = [
  {
    id: "1",
    slug: "honey-glazed-granola",
    title: "Honey Glazed Ancient Grain Granola",
    description: "Crunchy, golden granola made with our Wild Forest Honey, organic oats, and hand-picked almonds. A wholesome breakfast that tastes like a warm hug.",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
    badge: "Breakfast",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: 8,
    difficulty: "Easy",
    ingredients: [
      "3 cups organic rolled oats",
      "1 cup mixed nuts (almonds, walnuts, pecans), roughly chopped",
      "½ cup pumpkin seeds",
      "¼ cup flax seeds",
      "⅓ cup Organic Roots Wild Forest Honey",
      "¼ cup Organic Roots Virgin Coconut Oil, melted",
      "1 tsp vanilla extract",
      "½ tsp sea salt",
      "½ cup dried cranberries or cherries",
      "½ cup unsweetened coconut flakes",
    ],
    instructions: [
      "Preheat oven to 160°C (325°F) and line a large baking sheet with parchment paper.",
      "In a large bowl, combine oats, mixed nuts, pumpkin seeds, and flax seeds.",
      "In a small saucepan, gently warm the Wild Forest Honey, coconut oil, and vanilla extract until combined. Do not boil.",
      "Pour the honey mixture over the dry ingredients and toss until everything is evenly coated.",
      "Spread the mixture evenly on the prepared baking sheet and sprinkle with sea salt.",
      "Bake for 20-25 minutes, stirring halfway through, until golden brown.",
      "Remove from oven and let cool completely on the baking sheet (it will crisp up as it cools).",
      "Once cool, stir in dried cranberries and coconut flakes. Store in an airtight container for up to 3 weeks.",
    ],
    productUsed: "Wild Forest Honey",
    productSlug: "wild-forest-honey",
  },
  {
    id: "2",
    slug: "golden-turmeric-soup",
    title: "Golden Turmeric & Coconut Soup",
    description: "A warming, anti-inflammatory soup featuring our single-origin turmeric. Creamy, vibrant, and deeply nourishing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    badge: "Lunch",
    prepTime: "15 min",
    cookTime: "35 min",
    servings: 4,
    difficulty: "Medium",
    ingredients: [
      "2 tbsp Organic Roots Extra Virgin Olive Oil",
      "1 large onion, diced",
      "3 cloves garlic, minced",
      "1 tbsp fresh ginger, grated",
      "2 tsp Organic Roots Golden Turmeric Powder",
      "1 tsp cumin seeds",
      "½ tsp black pepper",
      "1 cup red lentils, rinsed",
      "4 cups vegetable broth",
      "1 can (400ml) full-fat coconut milk",
      "Juice of 1 lemon",
      "Sea salt to taste",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Heat the olive oil in a large pot over medium heat. Add the onion and sauté for 5 minutes until translucent.",
      "Add garlic, ginger, turmeric, cumin seeds, and black pepper. Cook for 1 minute until fragrant.",
      "Add the rinsed red lentils and vegetable broth. Bring to a boil, then reduce heat and simmer for 25 minutes until lentils are tender.",
      "Remove from heat and blend until smooth using an immersion blender or stand blender.",
      "Stir in the coconut milk and lemon juice. Season with sea salt to taste.",
      "Ladle into bowls and garnish with fresh cilantro. Serve with crusty bread or millet flatbreads.",
    ],
    productUsed: "Golden Turmeric Powder",
    productSlug: "golden-turmeric-powder",
  },
  {
    id: "3",
    slug: "millet-buddha-bowl",
    title: "Millet Buddha Bowl with Herb Vinaigrette",
    description: "A nourishing bowl packed with roasted vegetables, fluffy pearl millet, and a bright herb vinaigrette. Clean eating at its most delicious.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    badge: "Dinner",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: 2,
    difficulty: "Easy",
    ingredients: [
      "1 cup Organic Roots Pearl Millet, rinsed",
      "2 cups water",
      "1 large sweet potato, cubed",
      "1 red bell pepper, sliced",
      "1 zucchini, sliced into half-moons",
      "3 tbsp Organic Roots Extra Virgin Olive Oil",
      "Sea salt and black pepper to taste",
      "2 cups fresh spinach",
      "½ cup chickpeas, drained and rinsed",
      "¼ cup pumpkin seeds",
      "For the herb vinaigrette: ¼ cup olive oil, 2 tbsp lemon juice, 1 tbsp Dijon mustard, ¼ cup fresh herbs (parsley, mint, basil), 1 garlic clove",
    ],
    instructions: [
      "Cook the millet: bring 2 cups water to a boil, add rinsed millet and a pinch of salt. Reduce heat, cover, and simmer for 20 minutes. Remove from heat and let sit covered for 5 minutes, then fluff with a fork.",
      "Preheat oven to 200°C (400°F). Toss sweet potato, bell pepper, and zucchini with 2 tbsp olive oil, salt, and pepper. Spread on a baking sheet and roast for 25 minutes until golden and tender.",
      "Make the vinaigrette: blend olive oil, lemon juice, Dijon mustard, fresh herbs, and garlic clove until smooth. Season with salt and pepper.",
      "Assemble the bowls: divide millet between bowls, top with roasted vegetables, fresh spinach, chickpeas, and pumpkin seeds.",
      "Drizzle generously with herb vinaigrette and serve warm or at room temperature.",
    ],
    productUsed: "Pearl Millet Flour",
    productSlug: "pearl-millet-flour",
  },
  {
    id: "4",
    slug: "honey-lemon-ginger-tea",
    title: "Wild Honey & Lemon Ginger Tea",
    description: "A soothing, immune-boosting tea made with our Wild Forest Honey, fresh ginger, and lemon. The perfect wellness ritual.",
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=80",
    badge: "Drinks",
    prepTime: "5 min",
    cookTime: "10 min",
    servings: 2,
    difficulty: "Easy",
    ingredients: [
      "2 cups water",
      "2-inch piece fresh ginger, thinly sliced",
      "2 tbsp Organic Roots Wild Forest Honey",
      "Juice of 1 lemon",
      "1 cinnamon stick (optional)",
      "1 star anise (optional)",
    ],
    instructions: [
      "Bring water to a boil with ginger slices and cinnamon stick if using.",
      "Reduce heat and simmer for 8-10 minutes to infuse the ginger flavor.",
      "Remove from heat and strain into mugs.",
      "Stir in Wild Forest Honey and fresh lemon juice.",
      "Garnish with a lemon slice and enjoy warm.",
    ],
    productUsed: "Wild Forest Honey",
    productSlug: "wild-forest-honey",
  },
];

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return recipes.find((r) => r.slug === slug);
}
