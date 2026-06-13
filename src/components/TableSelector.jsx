export default function TableSelector({ onSelect }) {
  return (
    <div className="table-sel">
      <span className="tag">Scan & Dine</span>
      <h1>Lunar Latte</h1>
      <p>Select your table to begin ordering</p>
      <div className="table-grid">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
          <button key={n} className="table-btn" onClick={() => onSelect(n)}>
            {n}
            <span>Table</span>
          </button>
        ))}
      </div>
    </div>
  );
}
