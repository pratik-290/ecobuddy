// src/api/envApi.js

export const MH = {
  Pune: {
    Shivajinagar: { lat: 18.5308, lon: 73.8475 },
    Swargate: { lat: 18.5010, lon: 73.8630 },
    Hadapsar: { lat: 18.5089, lon: 73.9260 },
    Kothrud: { lat: 18.5074, lon: 73.8077 },
    Hinjewadi: { lat: 18.5913, lon: 73.7389 },
  },
  Mumbai: {
    Andheri: { lat: 19.1197, lon: 72.8468 },
    Bandra: { lat: 19.0607, lon: 72.8362 },
    Dadar: { lat: 19.0176, lon: 72.8562 },
    Borivali: { lat: 19.2307, lon: 72.8567 },
    Colaba: { lat: 18.9067, lon: 72.8147 },
  },
  Nagpur: {
    Dharampeth: { lat: 21.1380, lon: 79.0646 },
    Sitabuldi: { lat: 21.1458, lon: 79.0882 },
    ManishNagar: { lat: 21.0937, lon: 79.0790 },
    Sadar: { lat: 21.1610, lon: 79.0810 },
    TrimurtiNagar: { lat: 21.1290, lon: 79.0430 },
  },
  Nashik: {
    CBS: { lat: 20.0059, lon: 73.7896 },
    CollegeRoad: { lat: 20.0068, lon: 73.7636 },
    GangapurRoad: { lat: 20.0087, lon: 73.7470 },
    Panchavati: { lat: 20.0074, lon: 73.7997 },
    Satpur: { lat: 19.9960, lon: 73.7310 },
  },
  Aurangabad: {
    CIDCO: { lat: 19.8762, lon: 75.3511 },
    KrantiChowk: { lat: 19.8730, lon: 75.3430 },
    RailwayStation: { lat: 19.8760, lon: 75.3270 },
    Garkheda: { lat: 19.8570, lon: 75.3530 },
    Waluj: { lat: 19.8380, lon: 75.2150 },
  },
};

export function getCities() {
  return Object.keys(MH);
}

export function getAreas(city) {
  const c = MH[city] ?? MH.Pune;
  return Object.keys(c);
}

export function getCoords(city, area) {
  const c = MH[city] ?? MH.Pune;
  return c[area] ?? c[getAreas(city)[0]];
}

/* ================= WEATHER ================= */

export async function fetchWeather(city, area) {
  const { lat, lon } = getCoords(city, area);

  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,uv_index,precipitation` +
    `&timezone=auto`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Weather API failed");

  const data = await res.json();
  const c = data.current;

  return {
    tempC: c.temperature_2m,
    feelsLikeC: c.apparent_temperature,
    humidity: c.relative_humidity_2m,
    wind: c.wind_speed_10m,
    uv: c.uv_index,
    precipitation: c.precipitation,
  };
}

/* ================= AIR QUALITY ================= */

export async function fetchAirQuality(city, area) {
  const { lat, lon } = getCoords(city, area);

  const url =
    `https://air-quality-api.open-meteo.com/v1/air-quality` +
    `?latitude=${lat}&longitude=${lon}` +
    `&current=us_aqi,pm2_5,pm10,carbon_monoxide,nitrogen_dioxide,ozone` +
    `&timezone=auto`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Air Quality API failed");

  const data = await res.json();
  const c = data.current;

  return {
    aqi: c.us_aqi,
    pm25: c.pm2_5,
    pm10: c.pm10,
    co: c.carbon_monoxide,
    no2: c.nitrogen_dioxide,
    o3: c.ozone,
  };
}

/* ================= AQI HELPERS ================= */

export function aqiLabel(aqi) {
  if (aqi == null) return "Unknown";
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy (Sensitive)";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very Unhealthy";
  return "Hazardous";
}

export function aqiColor(aqi) {
  if (aqi == null) return "#999";
  if (aqi <= 50) return "#3ddc97";
  if (aqi <= 100) return "#ffd36a";
  if (aqi <= 150) return "#ff9f6a";
  if (aqi <= 200) return "#ff6a6a";
  if (aqi <= 300) return "#c06aff";
  return "#9b1c1c";
}