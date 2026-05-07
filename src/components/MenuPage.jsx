import { useState } from "react";
import { MENU, CATEGORIES } from "../data/menuData";

export default function MenuPage({ cart, setCart }) {
  const [cat, setCat] = useState("All");

  const filtered = cat === "All" ? MENU : MENU.filter((m) => m.category === cat);

  const qty = (id) => cart.find((c) => c.id === id)?.qty || 0;

  const add = (item) =>
    setCart((p) =>
      p.find((c) => c.id === item.id)
        ? p.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
        : [...p, { ...item, qty: 1 }]
    );

  const dec = (id) =>
    setCart((p) =>
      p.map((c) => (c.id === id ? { ...c, qty: c.qty - 1 } : c)).filter((c) => c.qty > 0)
    );

  return (
    <>
      <div className="hero">
        <div className="tag">Fine Dining</div>
        <h1>Our Menu</h1>
        <div className="divider" />
        <p>Fresh, handcrafted, and made to order</p>
      </div>

      <div className="cats">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`cat-btn ${cat === c ? "active" : ""}`}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filtered.map((item) => (
          <div key={item.id} className="card">
            <div className="card-emoji">{item.emoji}</div>
            <div className="card-body">
              <div className="card-name">{item.name}</div>
              <div className="card-desc">{item.desc}</div>
              <div className="card-footer">
                <div className="card-price">₹{item.price}</div>
                {qty(item.id) === 0 ? (
                  <button className="add-btn" onClick={() => add(item)}>
                    + Add
                  </button>
                ) : (
                  <div className="qty-ctrl">
                    <button className="qty-btn" onClick={() => dec(item.id)}>−</button>
                    <span className="qty-num">{qty(item.id)}</span>
                    <button className="qty-btn" onClick={() => add(item)}>+</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
