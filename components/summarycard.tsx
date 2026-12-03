const summary = [
  {
    title: "Total Bahan Baku",
    value: "24",
    description: "Jumlah bahan baku",
    color: "green",
  },
  {
    title: "Stok Menipis",
    value: "3",
    description: "Perlu diperhatikan",
    color: "yellow",
  },
  {
    title: "Stok Habis",
    value: "1",
    description: "Perlu pengecekan",
    color: "red",
  },
  {
    title: "Closing Terakhir",
    value: "06 Nov",
    description: "Pukul 22:00 WIB",
    color: "green",
  },
];

export default function SummaryCards() {
  return (
    <div className="summary-grid">
      {summary.map((item) => (
        <div className="summary-card" key={item.title}>
          <div className="summary-card-top">
            <span>{item.title}</span>
            <span className={`status-icon ${item.color}`}>
              ●
            </span>
          </div>

          <h3>{item.value}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}