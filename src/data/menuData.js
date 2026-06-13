export const MENU = [
  { id: 1, name: "Espresso", price: 120, category: "Coffee", emoji: "☕", desc: "Rich, bold espresso shot with caramel notes" },
  { id: 2, name: "Cappuccino", price: 180, category: "Coffee", emoji: "🥛", desc: "Velvety steamed milk with a fragrant espresso base" },
  { id: 3, name: "Iced Latte", price: 200, category: "Coffee", emoji: "🧊", desc: "Chilled espresso with milk over ice, lightly sweetened" },
  { id: 4, name: "Matcha Fizz", price: 210, category: "Specials", emoji: "🍵", desc: "Sparkling matcha spritz with mint and citrus" },
  { id: 5, name: "Chai Latte", price: 170, category: "Tea", emoji: "🫖", desc: "Spiced chai infused with creamy milk and cinnamon" },
  { id: 6, name: "Berry Smoothie", price: 220, category: "Smoothies", emoji: "🍓", desc: "Fresh berry blend with banana and oat milk" },
  { id: 7, name: "Avocado Toast", price: 240, category: "Bakery", emoji: "🥑", desc: "Sourdough toast topped with smashed avocado and chili flakes" },
  { id: 8, name: "Blueberry Muffin", price: 140, category: "Bakery", emoji: "🫐", desc: "Warm muffin studded with juicy blueberries" },
  { id: 9, name: "Ham & Cheese Croissant", price: 260, category: "Bakery", emoji: "🥐", desc: "Flaky croissant filled with ham, cheese, and herbs" },
  { id: 10, name: "Chocolate Chip Cookie", price: 90, category: "Snacks", emoji: "🍪", desc: "Crispy edge cookie with gooey chocolate chunks" },
  { id: 11, name: "Granola Parfait", price: 180, category: "Breakfast", emoji: "🥣", desc: "Creamy yogurt layered with granola and fresh fruit" },
  { id: 12, name: "Sparkling Lemonade", price: 150, category: "Drinks", emoji: "🍋", desc: "Refreshing lemon soda with a hint of mint" },
];

export const CATEGORIES = ["All", ...new Set(MENU.map((i) => i.category))];

export const STATUS_FLOW = ["Placed", "Preparing", "Ready", "Served"];

export const STATUS_COLOR = {
  Placed: "#f59e0b",
  Preparing: "#3b82f6",
  Ready: "#10b981",
  Served: "#6b7280",
};
