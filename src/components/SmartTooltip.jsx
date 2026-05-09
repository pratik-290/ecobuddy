import { useEffect, useState } from "react";

export default function SmartTooltip({ type, value, t }) {
  const [visible, setVisible] = useState(true);

  // Reset popup when new card clicked
  useEffect(() => {
    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [type, value]);

  if (!visible) return null;

  let title = "";
  let message = "";
  let color = "#22c55e";

  const lang = t?.lang || "en";

  const TEXT = {
    en: {
      aqi: {
        safe: ["🟢 Safe Air 👍🏻", "Air is fresh and comfortable 🌿"],
        warn: ["🟡 Okay Air", "Air quality is moderate 🤷‍♀️"],
        danger: ["🔴 Unhealthy Air", "Limit outdoor exposure 🫁"],
      },
      temp: {
        safe: ["🟢 Comfortable Weather", "Feels pleasant 😌"],
        warn: ["🟡 Warm Weather", "Stay hydrated 💧"],
        danger: ["🔴 Heat Alert", "Avoid heat exposure 🔥"],
      },
      humidity: {
        safe: ["🟢 Comfortable Humidity", "Feels light 🌿"],
        warn: ["🟡 Humid", "Drink water 💧"],
        danger: ["🔴 Very Humid", "Ventilate rooms 💦"],
      },
      wind: {
        safe: ["🟢 Light Breeze", "Nice airflow 🍃"],
        warn: ["🟡 Windy", "Be cautious 🌪️"],
        danger: ["🔴 Strong Wind", "Avoid travel ⚠️"],
      },
      co: {
        safe: ["🟢 Safe Level", "Air is clean 🙂"],
        warn: ["🟡 Moderate CO", "Avoid traffic areas 😷"],
        danger: ["🔴 High CO", "Stay indoors ☠️"],
      },
      uv: {
        safe: ["🟢 Low UV", "Enjoy outdoors 😎"],
        warn: ["🟡 Medium UV", "Use sunscreen 🧴"],
        danger: ["🔴 High UV", "Avoid sun ☀️"],
      },
      rain: {
        safe: ["🟢 Light Rain", "Minimal impact ☁️"],
        warn: ["🟡 Moderate Rain", "Carry umbrella ☔"],
        danger: ["🔴 Heavy Rain", "Stay safe indoors ⛈️"],
      },
    },

    mr: {
      aqi: {
        safe: ["🟢 हवा सुरक्षित", "हवा स्वच्छ आहे 🌿"],
        warn: ["🟡 मध्यम हवा", "काळजी घ्या 😷"],
        danger: ["🔴 अस्वच्छ हवा", "बाहेर कमी जा 🫁"],
      },
      temp: {
        safe: ["🟢 सुखद हवामान", "आनंददायी 😌"],
        warn: ["🟡 उबदार", "पाणी प्या 💧"],
        danger: ["🔴 उष्णता इशारा", "उन्हापासून सावध 🔥"],
      },
      humidity: {
        safe: ["🟢 आरामदायी आर्द्रता", "ठीक आहे 🌿"],
        warn: ["🟡 दमट", "पाणी प्या 💧"],
        danger: ["🔴 जास्त दमट", "वायुवीजन करा 💦"],
      },
      wind: {
        safe: ["🟢 हलकी हवा", "छान वाटते 🍃"],
        warn: ["🟡 जोरदार हवा", "काळजी घ्या 🌪️"],
        danger: ["🔴 वारा इशारा", "बाहेर जाऊ नका ⚠️"],
      },
      co: {
        safe: ["🟢 सुरक्षित स्तर", "हवा ठीक 🙂"],
        warn: ["🟡 सावध", "रस्ते टाळा 😷"],
        danger: ["🔴 धोका", "घरात राहा ☠️"],
      },
      uv: {
        safe: ["🟢 कमी UV", "ठीक आहे 😎"],
        warn: ["🟡 मध्यम UV", "सनस्क्रीन वापरा 🧴"],
        danger: ["🔴 जास्त UV", "उन्ह टाळा ☀️"],
      },
      rain: {
        safe: ["🟢 हलका पाऊस", "ठीक आहे ☁️"],
        warn: ["🟡 मध्यम पाऊस", "छत्री घ्या ☔"],
        danger: ["🔴 जोरदार पाऊस", "घरात रहा ⛈️"],
      },
    },
  };

  const L = TEXT[lang] || TEXT.en;

  const level =
    type === "temp"
      ? value >= 20 && value <= 30
        ? "safe"
        : value <= 35
        ? "warn"
        : "danger"
      : type === "humidity"
      ? value <= 60
        ? "safe"
        : value <= 75
        ? "warn"
        : "danger"
      : value <= 50
      ? "safe"
      : value <= 100
      ? "warn"
      : "danger";

  const data = L[type]?.[level];

  if (data) {
    title = data[0];
    message = data[1];
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(20,20,25,0.95)",
        backdropFilter: "blur(10px)",
        padding: "18px 26px",
        borderRadius: 16,
        boxShadow: "0 15px 50px rgba(0,0,0,0.5)",
        zIndex: 9999,
        minWidth: 320,
        textAlign: "center",
        color: "white",
      }}
    >
      <div style={{ fontWeight: 700, color, fontSize: 16 }}>
        {title}
      </div>

      <div style={{ marginTop: 8, fontSize: 14, opacity: 0.85 }}>
        {message}
      </div>
    </div>
  );
}