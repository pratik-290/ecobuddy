export default function TipBanner({ air, weather, city, area, lang }) {
const aqi = air?.aqi;
const temp = weather?.tempC;
const humidity = weather?.humidity;
const uv = weather?.uv;
const rain = weather?.precipitation;

const text = {
en: {
title: `Tip of the Day — ${area}, ${city}`,
aqiPoor: "😷 Air quality is poor — avoid outdoor exercise.",
aqiModerate: "🚶 Limit long outdoor activities.",
aqiGood: "🌿 Air is good — great day outside.",
hot: "💧 Stay hydrated — it's warm.",
cold: "🧥 Wear warm clothes.",
comfortable: "🌤 Temperature is comfortable.",
humidHigh: "🌫 High humidity — ventilate rooms.",
humidOk: "🏡 Humidity is comfortable.",
uvHigh: "🧴 Use sunscreen outdoors.",
uvSafe: "☀ UV levels are safe.",
rainYes: "☔ Carry an umbrella.",
rainNo: "🚗 No rain expected — smooth travel.",
},
hi: {
title: `आज की सलाह — ${area}, ${city}`,
aqiPoor: "😷 हवा खराब है — बाहर व्यायाम से बचें।",
aqiModerate: "🚶 बाहर गतिविधि सीमित रखें।",
aqiGood: "🌿 हवा अच्छी है — बाहर जा सकते हैं।",
hot: "💧 पानी पीते रहें — गर्मी है।",
cold: "🧥 गर्म कपड़े पहनें।",
comfortable: "🌤 तापमान आरामदायक है।",
humidHigh: "🌫 नमी अधिक है — वेंटिलेशन रखें।",
humidOk: "🏡 नमी ठीक है।",
uvHigh: "🧴 बाहर जाते समय सनस्क्रीन लगाएं।",
uvSafe: "☀ UV सुरक्षित है।",
rainYes: "☔ छाता साथ रखें।",
rainNo: "🚗 बारिश नहीं — यात्रा आसान।",
},
mr: {
title: `आजचा सल्ला — ${area}, ${city}`,
aqiPoor: "😷 हवा खराब आहे — बाहेर व्यायाम टाळा.",
aqiModerate: "🚶 बाहेर कमी वेळ घालवा.",
aqiGood: "🌿 हवा चांगली आहे — बाहेर जा.",
hot: "💧 पाणी प्या — उष्णता आहे.",
cold: "🧥 उबदार कपडे घाला.",
comfortable: "🌤 तापमान आरामदायक आहे.",
humidHigh: "🌫 आर्द्रता जास्त — हवा खेळती ठेवा.",
humidOk: "🏡 आर्द्रता ठीक आहे.",
uvHigh: "🧴 सनस्क्रीन वापरा.",
uvSafe: "☀ UV सुरक्षित आहे.",
rainYes: "☔ छत्री घ्या.",
rainNo: "🚗 पाऊस नाही — प्रवास सोपा.",
},
};

const t = text[lang || "en"];

const tips = [];

if (aqi > 150) tips.push(t.aqiPoor);
else if (aqi > 100) tips.push(t.aqiModerate);
else tips.push(t.aqiGood);

if (temp > 32) tips.push(t.hot);
else if (temp < 15) tips.push(t.cold);
else tips.push(t.comfortable);

if (humidity > 75) tips.push(t.humidHigh);
else tips.push(t.humidOk);

if (uv > 5) tips.push(t.uvHigh);
else tips.push(t.uvSafe);

if (rain > 0) tips.push(t.rainYes);
else tips.push(t.rainNo);

return ( <div className="card"> <div className="card-top"> <h3>{t.title}</h3> <div className="icon">💡</div> </div>


  <ul style={{ paddingLeft: 18 }}>
    {tips.map((tip, i) => (
      <li key={i} style={{ marginBottom: 6 }}>
        {tip}
      </li>
    ))}
  </ul>
</div>

);
}
