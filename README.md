# 🌱 EcoBuddy

EcoBuddy is a simple environmental dashboard that helps users check the current weather and air quality for different locations.

It combines weather data, AQI information and a simple environmental score in one place. I also added an Eco Assistant that can answer basic questions about air quality, weather and outdoor precautions.

## 🚀 Live Demo

https://ecobuddy-jade.vercel.app

## ✨ Features

* 🌫️ Live Air Quality Index (AQI)
* 🌡️ Current temperature
* 💧 Humidity information
* 🌬️ Wind speed
* ☀️ UV index
* 🌧️ Precipitation data
* PM2.5 and PM10 levels
* CO, NO₂ and O₃ data
* Environmental score out of 100
* Select city and area
* Google Maps location preview
* Environmental tips based on current conditions
* Eco Assistant chatbot
* English, Hindi and Marathi language support
* Responsive dashboard

## 📊 Environmental Dashboard

The dashboard shows the main environmental information for the selected location:

```text
Air Quality
     ↓
Temperature
     ↓
Humidity
     ↓
Wind
     ↓
Environmental Score
```

The user can select a city and a specific area to get the corresponding environmental data.

## 🌍 Supported Locations

The project currently includes locations from Maharashtra, including:

* Pune

  * Shivajinagar
  * Swargate
  * Hadapsar
  * Kothrud
  * Hinjewadi

* Mumbai

  * Andheri
  * Bandra
  * Dadar
  * Borivali
  * Colaba

* Nagpur

  * Dharampeth
  * Sitabuldi
  * Manish Nagar
  * Sadar
  * Trimurti Nagar

* Nashik

  * CBS
  * College Road
  * Gangapur Road
  * Panchavati
  * Satpur

The locations are mapped to latitude and longitude coordinates inside the application.

## 🧮 Environmental Score

EcoBuddy calculates a score between **0 and 100** based on different environmental conditions.

The calculation considers:

* AQI
* Temperature
* Humidity
* Wind speed
* Carbon monoxide
* UV index
* Rainfall

The score starts at 100 and points are deducted when environmental conditions cross defined limits.

```text
100
 ↓
AQI
Temperature
Humidity
Wind
CO
UV
Rain
 ↓
Final Environmental Score
```

## 🤖 Eco Assistant

EcoBuddy includes a small chatbot called **Eco Assistant**.

Users can select:

* English
* Hindi
* Marathi

The assistant can provide information about:

* Current air quality
* Temperature
* Whether it is suitable to go outside
* Basic precautions

The chatbot uses the current weather and AQI data displayed by the dashboard to generate its responses.

## 🗺️ Location Map

A Google Maps preview is displayed for the selected city and area.

This makes it easier to connect the environmental information with the actual location being checked.

## 🌐 APIs

EcoBuddy uses the **Open-Meteo APIs** for environmental data.

### Weather

The weather API provides information such as:

* Temperature
* Feels-like temperature
* Humidity
* Wind speed
* UV index
* Precipitation

### Air Quality

The air-quality API provides:

* US AQI
* PM2.5
* PM10
* Carbon monoxide
* Nitrogen dioxide
* Ozone

The application fetches the weather and air-quality data together when the selected location changes.

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* JavaScript
* Tailwind CSS
* HTML
* CSS

### APIs & Services

* Open-Meteo Weather API
* Open-Meteo Air Quality API
* Google Maps Embed

## 📂 Project Structure

```text
ecobuddy
│
├── public
│
├── src
│   ├── api
│   │   └── envApi.js
│   │
│   ├── assets
│   │
│   ├── components
│   │   ├── Chatbot.jsx
│   │   ├── DashboardSection.jsx
│   │   ├── DataCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScoreMeter.jsx
│   │   ├── SmartTooltip.jsx
│   │   ├── StatusBanner.jsx
│   │   ├── StatusTooltip.jsx
│   │   └── TipBanner.jsx
│   │
│   ├── i18n
│   │
│   ├── pages
│   │   └── Home.jsx
│   │
│   ├── utils
│   │   └── score.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── README.md
```

## 🔄 How It Works

When the application loads, Pune is selected by default.

The selected city and area are used to find the corresponding coordinates.

```text
Select City + Area
        ↓
Get Coordinates
        ↓
Open-Meteo APIs
        ↓
Weather + Air Quality
        ↓
Dashboard
        ↓
Environmental Score
        ↓
Tips + Eco Assistant
```

When the user changes the location, the application fetches the new weather and air-quality information.

Weather and air-quality requests are made together using `Promise.all()`.

## ⚙️ Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/pratik-290/ecobuddy.git
cd ecobuddy
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## 📦 Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📚 What I Learned

While building EcoBuddy, I worked with:

* React component structure
* React state and effects
* Fetching data from external APIs
* Handling asynchronous requests
* Working with API responses
* Building reusable dashboard components
* Creating a scoring system from multiple data points
* Conditional rendering
* Multi-language UI
* Building a chatbot interface
* Integrating maps into a web application
* Responsive frontend development
* Deploying a React application with Vercel

## 🔮 Future Improvements

Some features I would like to add:

* Historical AQI charts
* Weather forecast
* AQI history by location
* Pollution alerts
* Push notifications
* Automatic location detection
* Better chatbot with an actual AI API
* More cities and locations
* Air-quality trend graphs
* Save favourite locations
* Compare AQI between two cities
* PWA/mobile support

## 👨‍💻 Author

**Pratik Khose**

MERN Stack Developer

GitHub:
https://github.com/pratik-290
