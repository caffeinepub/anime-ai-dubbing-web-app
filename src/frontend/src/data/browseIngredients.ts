export interface IngredientCategory {
  name: string;
  emoji: string;
  items: string[];
}

export const INGREDIENT_CATEGORIES: IngredientCategory[] = [
  {
    name: "Proteins",
    emoji: "🥩",
    items: [
      "chicken breast",
      "beef sirloin",
      "salmon",
      "shrimp",
      "canned tuna",
      "turkey breast",
      "eggs",
      "smoked salmon",
      "lentils",
      "edamame",
    ],
  },
  {
    name: "Dairy",
    emoji: "🧀",
    items: [
      "greek yogurt",
      "cheese",
      "cream cheese",
      "heavy cream",
      "milk",
      "butter",
      "cottage cheese",
    ],
  },
  {
    name: "Grains",
    emoji: "🌾",
    items: [
      "quinoa",
      "oats",
      "rice",
      "bagel",
      "tortilla",
      "granola",
      "protein powder",
    ],
  },
  {
    name: "Vegetables",
    emoji: "🥦",
    items: [
      "spinach",
      "broccoli",
      "bell pepper",
      "onion",
      "garlic",
      "tomato",
      "cherry tomatoes",
      "cucumber",
      "carrot",
      "lettuce",
      "ginger",
    ],
  },
  {
    name: "Fruits",
    emoji: "🍋",
    items: ["lemon", "banana", "berries", "pineapple"],
  },
  {
    name: "Pantry",
    emoji: "🫙",
    items: [
      "olive oil",
      "soy sauce",
      "honey",
      "peanut butter",
      "dark chocolate chips",
      "capers",
      "mustard",
      "cumin",
      "spices",
      "salt",
      "chicken broth",
      "dill",
      "tomatoes",
    ],
  },
];
