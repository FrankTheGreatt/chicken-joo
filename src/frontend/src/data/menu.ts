import type { MenuItem } from "../types";

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "3 pcs Chicken (150g)",
    description:
      "3 pieces of crispy Korean fried chicken (150g). Available in 8 bold flavors — choose your favorite.",
    price: 99,
    category: "chicken",
    image: "/assets/generated/menu-4pc.dim_600x400.jpg",
    badge: "Bestseller",
  },
  {
    id: "2",
    name: "7 pcs Chicken (350g)",
    description:
      "7 pieces of our signature crispy Korean fried chicken (350g). Perfect for sharing — choose one flavor.",
    price: 199,
    category: "chicken",
    image: "/assets/generated/menu-4pc.dim_600x400.jpg",
  },
  {
    id: "3",
    name: "14 pcs Chicken (700g) — 1 Flavor",
    description:
      "14 pieces of crispy Korean fried chicken (700g) all in one bold flavor of your choice. Great for groups.",
    price: 388,
    category: "chicken",
    image: "/assets/generated/menu-4pc.dim_600x400.jpg",
  },
  {
    id: "4",
    name: "14 pcs Chicken (700g) — 2 Flavors",
    description:
      "14 pieces of crispy Korean fried chicken (700g) split into 2 flavors. Mix and match your favorites.",
    price: 395,
    category: "chicken",
    badge: "Popular",
  },
  {
    id: "5",
    name: "3 pcs Chicken + Joomami Fries Combo",
    description:
      "3 pieces of crispy Korean fried chicken paired with a serving of Joomami Fries (200g). The perfect combo.",
    price: 135,
    category: "combos",
    image: "/assets/generated/menu-rice-bowl.dim_600x400.jpg",
    badge: "Bestseller",
  },
  {
    id: "6",
    name: "Joomami Fries (200g)",
    description:
      "Crispy fries tossed in our signature Joomami seasoning — savory, umami, and irresistibly addictive (200g).",
    price: 75,
    category: "sides",
    image: "/assets/generated/menu-honey-butter.dim_600x400.jpg",
    badge: "New",
  },
  {
    id: "7",
    name: "Japanese Rice",
    description:
      "Steamed Japanese-style rice — soft, fluffy, and the perfect companion to any chicken order.",
    price: 20,
    category: "sides",
    image: "/assets/generated/menu-rice-bowl.dim_600x400.jpg",
  },
];

export const menuCategories = [
  { id: "chicken", label: "Chicken" },
  { id: "combos", label: "Combos" },
  { id: "sides", label: "Sides" },
] as const;

export const chickenFlavors = [
  { name: "Original", description: "Classic crispy goodness", emoji: "🍗" },
  { name: "Yangnyeom", description: "Sweet & spicy Korean glaze", emoji: "🌶️" },
  { name: "Lemon Glaze", description: "Bright citrusy tang", emoji: "🍋" },
  {
    name: "Yangnyeom Extra Spicy",
    description: "Bold heat for spice lovers",
    emoji: "🔥",
  },
  {
    name: "Yangnyeom with Garlic",
    description: "Spicy with rich garlic kick",
    emoji: "🧄",
  },
  {
    name: "Korean Barbeque",
    description: "Smoky sweet BBQ flavor",
    emoji: "🥩",
  },
  {
    name: "Bulgogi",
    description: "Classic Korean marinated taste",
    emoji: "🥢",
  },
  { name: "Snow Cheese", description: "Creamy cheesy perfection", emoji: "🧀" },
];
