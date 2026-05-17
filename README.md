# 🌤️ Weather App — Mohamed Ussain

Real-time weather app with 5-day forecast, hourly updates, and location detection.

## 🛠️ Tech Stack
- React.js + Vite
- Framer Motion (animations)
- React Icons
- OpenWeatherMap API

## ⚡ Setup

### 1. Get Free API Key
👉 https://openweathermap.org/api  
Sign up → API Keys → Copy your key

### 2. Add API Key
Open `src/App.jsx` → Line 10:
```js
const API_KEY = 'your_api_key_here'
```

### 3. Run Locally
```bash
npm install
npm run dev
```
Open → http://localhost:5173

### 4. Build for Production
```bash
npm run build
```

## 🚀 Deploy to Vercel
1. Push to GitHub
2. Import repo at vercel.com
3. Deploy (auto-detects Vite)

## ✨ Features
- 🌡️ Current temperature, feels like, humidity, wind, visibility, pressure
- 📅 5-day forecast with daily high/low
- ⏰ Hourly forecast (next 24 hours)
- 📍 Auto-detect location
- 🌅 Sunrise / Sunset times
- 🎨 Animated weather icons
- 📱 Fully responsive

---
Made with ❤️ by Mohamed Ussain
