import { useState } from "react";
import { aqiLabel } from "../api/envApi";
import ScoreMeter from "./ScoreMeter";
import { calculateScore } from "../utils/score";
import SmartTooltip from "./SmartTooltip";

function Mini({ title, value, note, type, onSelect }) {
  const [flipped, setFlipped] = useState(false);

  const ranges = {
    aqi: { safe: "0–50", warning: "51–100", danger: "101+" },
    temp: { safe: "20–30°C", warning: "31–35°C", danger: "36+" },
    humidity: { safe: "30–60%", warning: "61–75%", danger: ">75%" },
    wind: { safe: "0–10 km/h", warning: "11–20 km/h", danger: ">20" },
    co: { safe: "≤2", warning: "2–9", danger: ">9" },
    uv: { safe: "0–2", warning: "3–7", danger: "8+" },
    rain: { safe: "0–10mm", warning: "11–50mm", danger: ">50mm" },
  };

  const r = ranges[type] || {};

  return (
    <div
      className="flip-card"
      onClick={() => {
        setFlipped(!flipped);
        onSelect(type);
      }}
    >
      <div className={`flip-inner ${flipped ? "flipped" : ""}`}>
        <div className="flip-front dash-mini">
          <div className="mini-label">{title}</div>
          <div className="mini-value">{value}</div>
          <div className="mini-note">{note}</div>
        </div>

        <div className="flip-back">
          <div className="severity safe"><span>SAFE</span><span>{r.safe}</span></div>
          <div className="severity warning"><span>WARNING</span><span>{r.warning}</span></div>
          <div className="severity danger"><span>DANGER</span><span>{r.danger}</span></div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardSection({
  cityLabel,
  air,
  weather,
  loading,
  t,
}) {
  const [activeType, setActiveType] = useState(null);

  const values = {
    aqi: Number(air?.aqi ?? 0),
    temp: Number(weather?.tempC ?? 0),
    humidity: Number(weather?.humidity ?? 0),
    wind: Number(weather?.wind ?? 0),
    co: Number(air?.co ?? 0),
    uv: Number(weather?.uv ?? 0),
    rain: Number(weather?.precipitation ?? 0),
  };

  const score = calculateScore(values);

  return (
    <div className="dash">
      {activeType && (
        <SmartTooltip
          key={activeType}
          type={activeType}
          value={values[activeType]}
          t={t}
        />
      )}

      <div className="dash-top">
        <div>
          <div className="dash-title">{t.dashboard}</div>
          <div className="dash-sub">{t.liveSummary} {cityLabel}</div>
        </div>
        <div className="dash-pill">{loading ? t.loading : t.liveData}</div>
      </div>

      <div className="dash-grid">
        <Mini title={t.airQuality} value={values.aqi} note={aqiLabel(values.aqi)} type="aqi" onSelect={setActiveType} />
        <Mini title={t.temperature} value={`${values.temp}°C`} note="Current" type="temp" onSelect={setActiveType} />
        <Mini title={t.humidity} value={`${values.humidity}%`} note="Comfort" type="humidity" onSelect={setActiveType} />
        <Mini title={t.wind} value={`${values.wind} km/h`} note="Dispersion" type="wind" onSelect={setActiveType} />
      </div>

      <div className="dash-grid" style={{ marginTop: 16 }}>
        <Mini title={t.coLevel} value={values.co} note="Carbon monoxide" type="co" onSelect={setActiveType} />
        <Mini title={t.uvIndex} value={values.uv} note="Sun exposure" type="uv" onSelect={setActiveType} />
        <Mini title={t.rain} value={values.rain} note="Precipitation" type="rain" onSelect={setActiveType} />

        <div className="score-card">
          <ScoreMeter score={score} />
        </div>
      </div>
      
    </div>
  );
}