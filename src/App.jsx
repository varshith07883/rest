import { useState } from "react";
import GlobalStyles from "./components/GlobalStyles";
import Nav from "./components/Nav";
import TableSelector from "./components/TableSelector";
import MenuPage from "./components/MenuPage";
import CartPage from "./components/CartPage";
import ConfirmPage from "./components/ConfirmPage";
import KitchenPage from "./components/KitchenPage";

export default function App() {
  const [tableId, setTableId] = useState(null);
  const [page, setPage] = useState("menu");
  const [cart, setCart] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);

  const handlePlaced = (order) => {
    setLastOrder(order);
    setPage("confirm");
  };

  const handleBack = () => {
    setLastOrder(null);
    setPage("menu");
  };

  const selectTable = (n) => {
    setTableId(n);
    setPage("menu");
    setCart([]);
  };

  const renderPage = () => {
    if (page === "kitchen") return <KitchenPage />;
    if (!tableId) return <TableSelector onSelect={selectTable} />;
    if (page === "confirm" && lastOrder) return <ConfirmPage order={lastOrder} onBack={handleBack} />;
    if (page === "cart") return <CartPage cart={cart} setCart={setCart} tableId={tableId} onPlaced={handlePlaced} />;
    return (
      <>
        <MenuPage cart={cart} setCart={setCart} />
        {cartCount > 0 && (
          <button className="float-cart" onClick={() => setPage("cart")}>
            <span>🛒</span>
            <span>{cartCount} item{cartCount > 1 ? "s" : ""}</span>
            <span style={{ opacity: 0.6 }}>·</span>
            <span>₹{cartTotal}</span>
            <span style={{ marginLeft: 4 }}>→</span>
          </button>
        )}
      </>
    );
  };

  return (
    <>
      <GlobalStyles />
      <Nav page={page} setPage={setPage} cartCount={cartCount} tableId={tableId} />
      {renderPage()}
    </>
  );
}
