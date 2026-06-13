export default function Nav({ page, setPage, cartCount, tableId }) {
  return (
    <nav className="nav">
      <div>
        <div className="nav-logo">Lunar Latte</div>
        {tableId && <div className="nav-table">Table {tableId}</div>}
      </div>
      <div className="nav-tabs">
        {tableId && (
          <>
            <button
              className={`nav-tab ${page === "menu" ? "active" : ""}`}
              onClick={() => setPage("menu")}
            >
              Menu
            </button>
            <button
              className={`nav-tab ${page === "cart" ? "active" : ""}`}
              onClick={() => setPage("cart")}
            >
              Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>
          </>
        )}
        <button
          className={`nav-tab ${page === "kitchen" ? "active" : ""}`}
          onClick={() => setPage("kitchen")}
        >
          Kitchen
        </button>
      </div>
    </nav>
  );
}
