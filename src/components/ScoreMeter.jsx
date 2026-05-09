export default function ScoreMeter({ score }) {
  // crash protection
  const safeScore =
    typeof score === "number" && !isNaN(score) ? score : 0;

  const radius = 70;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const offset =
    circumference - (safeScore / 100) * circumference;

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#333"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

        <circle
          stroke="#f5d000"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          style={{ transition: "0.4s ease" }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="white"
          fontSize="20"
          fontWeight="600"
        >
          {safeScore}
        </text>
      </svg>

      <div style={{ marginTop: 8, opacity: 0.8 }}>
        Environmental Score / 100
      </div>
    </div>
  );
}