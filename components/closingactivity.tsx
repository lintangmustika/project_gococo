const activities = [
  {
    title: "Closing Harian",
    description: "Closing stok hari ini",
    time: "22:00",
  },
  {
    title: "Penyusutan Stok",
    description: "Data stok telah diperbarui",
    time: "21:50",
  },
  {
    title: "Penerimaan Barang",
    description: "Data bahan baku diperbarui",
    time: "14:00",
  },
];

export default function ClosingActivity() {
  return (
    <section className="panel activity-panel">
      <h3>Aktivitas Closing</h3>

      {activities.map((item) => (
        <div className="activity-item" key={item.title}>
          <div>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>

          <span>{item.time}</span>
        </div>
      ))}
    </section>
  );
}