export default function DataCard({ title, value, note, icon }) {
  return (
    <div className="card">
      <div className="card-top">
        <h3>{title}</h3>
        <div className="icon">{icon}</div>
      </div>
      <div className="value">{value}</div>
      <p className="note">{note}</p>
    </div>
  );
}