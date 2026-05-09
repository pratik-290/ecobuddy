import { aqiLabel, aqiColor } from "../api/envApi";

function aqiEmoji(aqi) {
  if (aqi == null) return "❓";
  if (aqi <= 50) return "🟢😊";
  if (aqi <= 100) return "🟡🙂";
  return "🔴😷";
}

function funLine(aqi, lang) {
  const lines = {
    en: {
      checking: "Checking air quality…",
      good: "Air is fresher than your morning coffee ☕🌿",
      ok: "Air is okay… not amazing, not terrible 🤷‍♀️",
      bad: "Your lungs are begging for a break 🫁",
    },
    hi: {
      checking: "वायु गुणवत्ता जांच रहे हैं…",
      good: "हवा ताज़ा है — सुबह की कॉफी से भी बेहतर ☕🌿",
      ok: "हवा ठीक है — न बहुत अच्छी, न बहुत खराब 🙂",
      bad: "आपके फेफड़ों को आराम चाहिए 🫁",
    },
    mr: {
      checking: "हवेची गुणवत्ता तपासत आहोत…",
      good: "हवा खूप ताजी आहे ☕🌿",
      ok: "हवा ठीक आहे — फार चांगली नाही, फार वाईट नाही 🙂",
      bad: "तुमच्या फुफ्फुसांना विश्रांती हवी आहे 🫁",
    },
  };

  const t = lines[lang] || lines.en;

  if (aqi == null) return t.checking;
  if (aqi <= 50) return t.good;
  if (aqi <= 100) return t.ok;
  return t.bad;
}

const TEXT = {
  en: {
    updated: "Updated",
    live: "live",
    title: "Air quality is",
  },
  hi: {
    updated: "अपडेट",
    live: "लाइव",
    title: "वायु गुणवत्ता है",
  },
  mr: {
    updated: "अपडेट",
    live: "लाईव्ह",
    title: "हवेची गुणवत्ता आहे",
  },
};

export default function StatusBanner({ aqi, lang = "en" }) {
  const label = aqiLabel(aqi, lang);
  const color = aqiColor(aqi);
  const emoji = aqiEmoji(aqi);
  const line = funLine(aqi, lang);
  const t = TEXT[lang] || TEXT.en;

  return (
    <div className="container">
      <div className="hero">
        <div className="hero-top">
          <span className="badge">
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: color,
                display: "inline-block",
              }}
            />
            AQI: {aqi ?? "--"} • {label}
          </span>

          <span className="badge">
            {t.updated}: <span className="live">{t.live}</span>
          </span>
        </div>

        <h2 className="h-title">
          {t.title} <b>{label}</b> {emoji}
        </h2>

        <p className="h-sub">{line}</p>
      </div>
    </div>
  );
}