export function calculateScore({
  aqi,
  temp,
  humidity,
  wind,
  co,
  uv,
  rain,
}) {
  let score = 100;

  const safe = (v) => (isNaN(Number(v)) ? 0 : Number(v));

  aqi = safe(aqi);
  temp = safe(temp);
  humidity = safe(humidity);
  wind = safe(wind);
  co = safe(co);
  uv = safe(uv);
  rain = safe(rain);

  if (aqi > 100) score -= 20;
  if (temp < 18 || temp > 38) score -= 10;
  if (humidity < 30 || humidity > 75) score -= 10;
  if (wind > 40) score -= 10;
  if (co > 35) score -= 15;
  if (uv > 5) score -= 10;
  if (rain > 10) score -= 5;

  return Math.max(0, Math.min(100, score));
}

