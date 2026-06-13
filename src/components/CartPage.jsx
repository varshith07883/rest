import { useState } from "react";
import { getOrders, saveOrders } from "../utils/storage";

export default function CartPage({ cart, setCart, tableId, onPlaced }) {
  const [placing, setPlacing] = useState(false);

  // Change the quantity of an item by delta (positive or negative)
  const changeItemQty = (id, delta) =>
    setCart((prev) =>
      prev.map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c)).filter((c) => c.qty > 0)
    );

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const placeOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      const orders = getOrders();
      const order = {
        id: Date.now(),
        tableId,
        items: cart.map((c) => ({
          id: c.id,
          name: c.name,
          emoji: c.emoji,
          price: c.price,
          qty: c.qty,
        })),
        total,
        status: "Placed",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        date: new Date().toLocaleDateString(),
      };
      saveOrders([...orders, order]);
      setCart([]);
      onPlaced(order);
      setPlacing(false);
    }, 900);
  };

  if (!cart.length) {
    return (
      <div className="page">
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <div style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>
            Your cart is empty
          </div>
          <div style={{ fontSize: "0.85rem" }}>Add some delicious items from the menu</div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="section-title">Your Order</div>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <div className="ci-emoji">{item.emoji}</div>
          <div className="ci-body">
            <div className="ci-name">{item.name}</div>
            <div className="ci-price">₹{item.price} each</div>
          </div>
          <div className="ci-controls">
            <button className="qty-btn" onClick={() => changeItemQty(item.id, -1)}>−</button>
            <span className="qty-num">{item.qty}</span>
            <button className="qty-btn" onClick={() => changeItemQty(item.id, 1)}>+</button>
          </div>
        </div>
      ))}

      <div className="cart-summary">
        <div className="summary-row"><span>Subtotal</span><span>₹{subtotal}</span></div>
        <div className="summary-row"><span>GST (5%)</span><span>₹{tax}</span></div>
        <div className="summary-total"><span>Total</span><span>₹{total}</span></div>
        <button className="place-btn" onClick={placeOrder} disabled={placing}>
          {placing ? "Placing Order…" : `Place Order · ₹${total}`}
        </button>
      </div>
    </div>
  );
}
