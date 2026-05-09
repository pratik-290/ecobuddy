export default function StatusTooltip({ status, message }) {
  const color =
    status === "safe"
      ? "#3ddc97"
      : status === "warning"
      ? "#ffd36a"
      : "#ff6a6a";

  return (
    <div
      style={{
        position: "absolute",
        top: -60,
        left: "50%",
        transform: "translateX(-50%)",
        background: "#111",
        color: "white",
        padding: "8px 10px",
        borderRadius: 8,
        fontSize: 12,
        border: `1px solid ${color}`,
        boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
        whiteSpace: "nowrap",
        zIndex: 10,
      }}
    >
      <b style={{ color }}>{status.toUpperCase()}</b> — {message}
    </div>
  );
}