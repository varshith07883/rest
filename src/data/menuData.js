export const MENU = [
  { id: 1, name: "Butter Chicken", price: 320, category: "Mains", emoji: "🍛", desc: "Creamy tomato-based curry with tender chicken" },
  { id: 2, name: "Paneer Tikka", price: 260, category: "Starters", emoji: "🧀", desc: "Smoky grilled cottage cheese with spiced marinade" },
  { id: 3, name: "Dal Makhani", price: 220, category: "Mains", emoji: "🫘", desc: "Slow-cooked black lentils in rich butter sauce" },
  { id: 4, name: "Chicken Biryani", price: 380, category: "Rice", emoji: "🍚", desc: "Fragrant basmati rice layered with spiced chicken" },
  { id: 5, name: "Garlic Naan", price: 60, category: "Breads", emoji: "🫓", desc: "Soft leavened bread with roasted garlic & butter" },
  { id: 6, name: "Masala Chai", price: 40, category: "Drinks", emoji: "☕", desc: "Spiced Indian tea with ginger and cardamom" },
  { id: 7, name: "Samosa (2 pcs)", price: 80, category: "Starters", emoji: "🔺", desc: "Crispy pastry filled with spiced potato & peas" },
  { id: 8, name: "Mango Lassi", price: 90, category: "Drinks", emoji: "🥭", desc: "Chilled yogurt drink blended with Alphonso mango" },
  { id: 9, name: "Gulab Jamun", price: 110, category: "Desserts", emoji: "🍮", desc: "Soft milk dumplings soaked in rose-cardamom syrup" },
  { id: 10, name: "Veg Pulao", price: 180, category: "Rice", emoji: "🌾", desc: "Light basmati rice stir-fried with garden vegetables" },
  { id: 11, name: "Tandoori Roti", price: 40, category: "Breads", emoji: "🫓", desc: "Whole wheat bread baked in clay tandoor oven" },
  { id: 12, name: "Raita", price: 60, category: "Sides", emoji: "🥣", desc: "Cool yogurt with cucumber, cumin & fresh coriander" },
];

export const CATEGORIES = ["All", ...new Set(MENU.map((i) => i.category))];

export const STATUS_FLOW = ["Placed", "Preparing", "Ready", "Served"];

export const STATUS_COLOR = {
  Placed: "#f59e0b",
  Preparing: "#3b82f6",
  Ready: "#10b981",
  Served: "#6b7280",
};
