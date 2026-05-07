import { useState, useEffect } from "react";
import { getOrders, saveOrders } from "../utils/storage";
import { STATUS_FLOW, STATUS_COLOR } from "../data/menuData";

export default function KitchenPage() {
  const [orders, setOrders] = useState(getOrders());

  useEffect(() => {
    const interval = setInterval(() => setOrders(getOrders()), 2000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = (orderId, status) => {
    const updated = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    saveOrders(updated);
    setOrders(updated);
  };

  const handleClear = () => {
    if (window.confirm("Clear all served orders?")) {
      const active = orders.filter((o) => o.status !== "Served");
      saveOrders(active);
      setOrders(active);
    }
  };

  return (
    <div>
      <div className="kitchen-header">
        <div>
          <div className="kitchen-title">🍳 Kitchen Dashboard</div>
          <div className="kitchen-sub">Live orders · Auto-refreshes every 2s</div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span className="kitchen-meta">
            {orders.length} total · {orders.filter((o) => o.status !== "Served").length} active
          </span>
          {orders.length > 0 && (
            <button className="kitchen-clear" onClick={handleClear}>Clear Served</button>
          )}
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-kitchen">
          <div className="empty-kitchen-icon">🕐</div>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>No orders yet</div>
          <div style={{ fontSize: "0.85rem" }}>Orders from tables will appear here</div>
        </div>
      ) : (
        <div className="orders-grid">
          {[...orders].reverse().map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-head">
                <div>
                  <div className="order-table">Table {order.tableId}</div>
                  <div className="order-time">{order.date} · {order.time}</div>
                </div>
                <span
                  className="status-badge"
                  style={{
                    background: STATUS_COLOR[order.status] + "22",
                    color: STATUS_COLOR[order.status],
                    border: `1px solid ${STATUS_COLOR[order.status]}44`,
                  }}
                >
                  {order.status}
                </span>
              </div>

              <div className="order-items">
                {order.items.map((i) => (
                  <div key={i.id} className="oi">
                    <span>{i.emoji} {i.name} × {i.qty}</span>
                    <span>₹{i.price * i.qty}</span>
                  </div>
                ))}
              </div>

              <div className="order-total">
                <span>Total</span>
                <span>₹{order.total}</span>
              </div>

              <div className="order-actions">
                {STATUS_FLOW.map((s) => (
                  <button
                    key={s}
                    className={`status-btn ${order.status === s ? "active-status" : ""}`}
                    onClick={() => updateStatus(order.id, s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
