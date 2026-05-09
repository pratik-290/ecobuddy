import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import StatusBanner from "../components/StatusBanner";
import DataCard from "../components/DataCard";
import TipBanner from "../components/TipBanner";
import DashboardSection from "../components/DashboardSection";
import Chatbot from "../components/Chatbot";

import {
  fetchWeather,
  fetchAirQuality,
  aqiLabel,
  getAreas,
} from "../api/envApi";

import { useT } from "../i18n/useT";

export default function Home() {
  // Language
  const [lang, setLang] = useState("en");
  const t = useT(lang);

  // City + Area
  const [city, setCity] = useState("Pune");
  const [area, setArea] = useState(getAreas("Pune")[0]);

  // Data
  const [loading, setLoading] = useState(true);
  const [weather, setWeather] = useState(null);
  const [air, setAir] = useState(null);
  const [error, setError] = useState("");

  // Fetch data
  useEffect(() => {
    let alive = true;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const [w, a] = await Promise.all([
          fetchWeather(city, area),
          fetchAirQuality(city, area),
        ]);

        if (!alive) return;

        setWeather(w);
        setAir(a);
      } catch {
        if (!alive) return;
        setError(t.error);
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    load();
    return () => (alive = false);
  }, [city, area, lang]);

  const aqi = air?.aqi ?? null;
  const label = aqiLabel(aqi);

  return (
    <div>
      {" "}
      <Navbar
        lang={lang}
        setLang={setLang}
        city={city}
        setCity={setCity}
        area={area}
        setArea={setArea}
        t={t}
      />
      <StatusBanner aqi={aqi} lang ={lang} />
      <div className="container">
        <DashboardSection
          cityLabel={`${area}, ${city}`}
          air={air}
          weather={weather}
          loading={loading}
          t={t}
        />

        <div className="section-title">
          {t.todayIn} {area}, {city}
        </div>

        {error && (
          <div className="card">
            <div className="card-top">
              <h3>Error</h3>
              <div className="icon">⚠️</div>
            </div>
            <p className="note">{error}</p>
          </div>
        )}

        <div className="grid">
          <DataCard
            title="Air Quality"
            value={loading ? t.loading : `${air?.aqi ?? "--"} (${label})`}
            note={
              loading
                ? "Fetching AQI"
                : `PM2.5 ${air?.pm25 ?? "--"} • PM10 ${air?.pm10 ?? "--"}`
            }
            icon="🌫️"
          />

          <DataCard
            title="Temperature"
            value={loading ? t.loading : `${weather?.tempC ?? "--"}°C`}
            note={
              loading
                ? "Fetching weather"
                : `Feels like ${weather?.feelsLikeC ?? "--"}°C`
            }
            icon="🌡️"
          />

          <DataCard
            title="Humidity"
            value={loading ? t.loading : `${weather?.humidity ?? "--"}%`}
            note="Comfort indicator"
            icon="💧"
          />

          <DataCard
            title="Wind"
            value={loading ? t.loading : `${weather?.wind ?? "--"} km/h`}
            note="Pollution dispersion"
            icon="🌬️"
          />
        </div>

        <div className="split">
          <div className="card">
            <div className="card-top">
              <h3>{t.mapPreview}</h3>
              <div className="icon">🗺️</div>
            </div>

            {/* REAL MAP */}
            <div
              className="mapbox"
              style={{ borderRadius: 12, overflow: "hidden", height: "300px" }}
            >
              <iframe
                title="Map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  area + ", " + city,
                )}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>
            </div>

            <p className="note">
              Location:{" "}
              <b>
                {area}, {city}
              </b>{" "}
              • AQI: <b>{aqi ?? "--"}</b>
            </p>
          </div>

          <TipBanner
            air={air}
            weather={weather}
            city={city}
            area={area}
            lang={lang}
          />
        </div>

        <div className="footer">
          © EcoBuddy
        </div>
      </div>
      <Chatbot air={air} weather={weather} />
    </div>
  );
}
