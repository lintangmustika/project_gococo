const stocks = [
  { name: "Gula", stock: "450 gr", status: "Menipis" },
  { name: "Cream", stock: "500 gr", status: "Aman" },
  { name: "Water", stock: "900 ml", status: "Aman" },
  { name: "Meat", stock: "1900 gr", status: "Aman" },
  { name: "Susu", stock: "0 ml", status: "Habis" },
];

export default function StockTable() {
  return (
    <section className="panel stock-panel">
      <div className="panel-header">
        <h3>Daftar Bahan Baku</h3>
        <span className="small-label">Stok Terkini</span>
      </div>

      <div className="stock-list">
        {stocks.map((item) => (
          <div className="stock-row" key={item.name}>
            <span>{item.name}</span>
            <span>{item.stock}</span>

            <span
              className={`stock-status ${
                item.status === "Aman"
                  ? "safe"
                  : item.status === "Habis"
                  ? "empty"
                  : "low"
              }`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}