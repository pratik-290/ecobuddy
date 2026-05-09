import { useState } from "react";
import { aqiLabel } from "../api/envApi";

export default function Chatbot({ air, weather }) {
const [open, setOpen] = useState(false);
const [lang, setLang] = useState(null);

const [messages, setMessages] = useState([
{ from: "bot", text: "Please choose your language:" },
]);

const [input, setInput] = useState("");

const aqi = air?.aqi ?? null;
const temp = weather?.tempC ?? null;

const texts = {
en: {
placeholder: "Ask about environment...",
air: `Current AQI is ${aqi ?? "--"} (${aqiLabel(aqi)}).`,
outside: aqi <= 100 ? "Yes, but stay cautious." : "Better avoid outdoor exposure.",
temp: `Temperature is ${temp ?? "--"}°C today.`,
precaution: aqi > 100 ? "Wear mask and avoid heavy activity." : "Stay hydrated and enjoy outdoors.",
help: "I can help with air quality, weather, and precautions 🙂",
},
hi: {
placeholder: "पर्यावरण के बारे में पूछें...",
air: `वर्तमान AQI ${aqi ?? "--"} (${aqiLabel(aqi)}) है।`,
outside: aqi <= 100 ? "हाँ, लेकिन सावधान रहें।" : "बाहर जाने से बचें।",
temp: `आज तापमान ${temp ?? "--"}°C है।`,
precaution: aqi > 100 ? "मास्क पहनें और भारी गतिविधि से बचें।" : "पानी पिएं और सुरक्षित रहें।",
help: "मैं वायु गुणवत्ता और मौसम में मदद कर सकता हूँ 🙂",
},
mr: {
placeholder: "पर्यावरणाबद्दल विचारा...",
air: `सध्याचा AQI ${aqi ?? "--"} (${aqiLabel(aqi)}) आहे.`,
outside: aqi <= 100 ? "हो, पण काळजी घ्या." : "बाहेर जाणे टाळा.",
temp: `आज तापमान ${temp ?? "--"}°C आहे.`,
precaution: aqi > 100 ? "मास्क वापरा आणि जड काम टाळा." : "पाणी प्या आणि सुरक्षित राहा.",
help: "मी हवा गुणवत्ता आणि हवामानाबद्दल मदत करू शकतो 🙂",
},
};

function getReply(question) {
if (!lang) return "";


const q = question.toLowerCase();
const t = texts[lang];

if (q.includes("air")) return t.air;
if (q.includes("outside")) return t.outside;
if (q.includes("temperature")) return t.temp;
if (q.includes("precaution")) return t.precaution;

return t.help;

}

function send() {
if (!input.trim()) return;


const userMsg = { from: "user", text: input };
const botMsg = { from: "bot", text: getReply(input) };

setMessages((prev) => [...prev, userMsg, botMsg]);
setInput("");


}

function chooseLanguage(code, label) {
setLang(code);
setMessages([
{ from: "bot", text: `Language set to ${label}. Ask your question 🙂` },
]);
}

return (
<>
{/* Floating Button */}
<div
onClick={() => setOpen(!open)}
style={{
position: "fixed",
bottom: 20,
right: 20,
width: 60,
height: 60,
borderRadius: "50%",
background: "linear-gradient(135deg,#00c6ff,#0072ff)",
display: "flex",
alignItems: "center",
justifyContent: "center",
cursor: "pointer",
fontSize: 28,
boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
zIndex: 9999,
}}
>
🤖 </div>


  {open && (
    <div
      style={{
        position: "fixed",
        bottom: 90,
        right: 20,
        width: 340,
        background: "#0f172a",
        color: "white",
        borderRadius: 16,
        padding: 12,
        boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
        zIndex: 9999,
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 10 }}>
        Eco Assistant 🤖
      </div>

      {!lang && (
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => chooseLanguage("en", "English")}>English</button>
          <button onClick={() => chooseLanguage("hi", "Hindi")}>हिंदी</button>
          <button onClick={() => chooseLanguage("mr", "Marathi")}>मराठी</button>
        </div>
      )}

      <div style={{ maxHeight: 240, overflowY: "auto", marginTop: 10 }}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: m.from === "user" ? "flex-end" : "flex-start",
              marginBottom: 6,
            }}
          >
            <div
              style={{
                background: m.from === "user" ? "#2563eb" : "#1e293b",
                padding: "8px 12px",
                borderRadius: 12,
                maxWidth: "75%",
                fontSize: 14,
              }}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {lang && (
        <div style={{ display: "flex", marginTop: 8 }}>
          <input
            style={{
              flex: 1,
              padding: 8,
              borderRadius: 8,
              border: "none",
            }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={texts[lang].placeholder}
          />
          <button onClick={send} style={{ marginLeft: 6 }}>
            Send
          </button>
        </div>
      )}
    </div>
  )}
</>

);
}
