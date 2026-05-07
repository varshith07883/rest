export default function ConfirmPage({ order, onBack }) {
  return (
    <div className="page">
      <div className="confirm">
        <div className="confirm-icon">✅</div>
        <h2>Order Placed!</h2>
        <p>Your order has been sent to the kitchen.</p>
        <p style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
          Order #{String(order.id).slice(-6)} · Table {order.tableId}
        </p>

        <div className="confirm-details">
          {order.items.map((i) => (
            <div key={i.id} className="confirm-row">
              <span>{i.emoji} {i.name} × {i.qty}</span>
              <span style={{ color: "var(--gold)" }}>₹{i.price * i.qty}</span>
            </div>
          ))}
          <div
            className="confirm-row"
            style={{ borderTop: "1px solid var(--border)", marginTop: 8, paddingTop: 8, fontWeight: 700 }}
          >
            <span>Total</span>
            <span style={{ color: "var(--gold)" }}>₹{order.total}</span>
          </div>
        </div>

        <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: 16 }}>
          Sit back and relax — your food is being prepared 🍽️
        </p>
        <button className="back-btn" onClick={onBack}>Order More</button>
      </div>
    </div>
  );
}
