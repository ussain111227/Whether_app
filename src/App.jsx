import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiCloud, FiAlertCircle } from 'react-icons/fi'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import ForecastCard from './components/ForecastCard'
import HourlyForecast from './components/HourlyForecast'

// ─── ⚠️  PUT YOUR API KEY HERE ───────────────────────────────────────────────
const API_KEY = '95fc45ca758380d9ae395647883628b2'
// Get free key from: https://openweathermap.org/api
// Free plan: 60 calls/min · 1,000,000 calls/month
// ─────────────────────────────────────────────────────────────────────────────

const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// Floating animated orbs for background
const BackgroundOrbs = () => (
  <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
    {[
      { w: 400, h: 400, top: '-100px', left: '-100px', color: 'rgba(0, 212, 255, 0.04)' },
      { w: 500, h: 500, bottom: '-150px', right: '-100px', color: 'rgba(0, 102, 255, 0.05)' },
      { w: 300, h: 300, top: '40%', left: '50%', color: 'rgba(111, 66, 193, 0.04)' },
    ].map((orb, i) => (
      <div key={i} style={{
        position: 'absolute',
        width: orb.w,
        height: orb.h,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
        top: orb.top,
        left: orb.left,
        right: orb.right,
        bottom: orb.bottom,
        animation: `float ${6 + i * 2}s ease-in-out infinite alternate`,
      }} />
    ))}
    <style>{`
      @keyframes float {
        0% { transform: translate(0, 0) scale(1); }
        100% { transform: translate(20px, 30px) scale(1.05); }
      }
    `}</style>
  </div>
)

const LoadingSpinner = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', padding: '60px' }}>
    <div style={{
      width: '56px',
      height: '56px',
      border: '3px solid rgba(0, 212, 255, 0.15)',
      borderTopColor: 'var(--accent-cyan)',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite',
    }} />
    <p style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '14px' }}>
      Fetching weather data...
    </p>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
)

const ErrorMessage = ({ message }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px 20px',
      background: 'rgba(239, 68, 68, 0.08)',
      border: '1px solid rgba(239, 68, 68, 0.25)',
      borderRadius: 'var(--radius-md)',
      color: '#FC8181',
      fontSize: '14px',
    }}
  >
    <FiAlertCircle style={{ flexShrink: 0, fontSize: '18px' }} />
    {message}
  </motion.div>
)

const EmptyState = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    style={{ textAlign: 'center', padding: '80px 20px' }}
  >
    <div style={{ fontSize: '80px', marginBottom: '24px' }}>
      <FiCloud style={{ color: 'rgba(0, 212, 255, 0.2)', fontSize: '80px' }} />
    </div>
    <h2 style={{
      fontFamily: 'var(--font-display)',
      fontSize: '24px',
      color: 'var(--text-secondary)',
      marginBottom: '12px',
    }}>
      Search for a city
    </h2>
    <p style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '340px', margin: '0 auto' }}>
      Get real-time weather, 5-day forecast, and hourly details for any city worldwide.
    </p>
    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '32px', flexWrap: 'wrap' }}>
      {['Chennai', 'Mumbai', 'London', 'New York', 'Tokyo'].map((city) => (
        <span key={city} style={{
          padding: '8px 16px',
          background: 'rgba(0, 212, 255, 0.05)',
          border: '1px solid var(--border-color)',
          borderRadius: '20px',
          color: 'var(--text-secondary)',
          fontSize: '13px',
          cursor: 'default',
        }}>
          {city}
        </span>
      ))}
    </div>
  </motion.div>
)

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [forecastData, setForecastData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchWeather = useCallback(async (city) => {
    if (!API_KEY || API_KEY === 'YOUR_OPENWEATHER_API_KEY') {
      setError('⚠️ Please add your OpenWeather API key in App.jsx (line 10)')
      return
    }

    setLoading(true)
    setError('')

    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`),
        fetch(`${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`),
      ])

      if (!currentRes.ok) {
        const errData = await currentRes.json()
        throw new Error(errData.message || 'City not found')
      }

      const [current, forecast] = await Promise.all([currentRes.json(), forecastRes.json()])
      setWeatherData(current)
      setForecastData(forecast)
    } catch (err) {
      setError(`${err.message}. Please check the city name and try again.`)
      setWeatherData(null)
      setForecastData(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchByLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      return
    }

    setLoading(true)
    setError('')

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const { latitude: lat, longitude: lon } = coords
        try {
          const [currentRes, forecastRes] = await Promise.all([
            fetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`),
            fetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`),
          ])

          if (!currentRes.ok) throw new Error('Failed to fetch weather for your location')

          const [current, forecast] = await Promise.all([currentRes.json(), forecastRes.json()])
          setWeatherData(current)
          setForecastData(forecast)
        } catch (err) {
          setError(err.message)
        } finally {
          setLoading(false)
        }
      },
      () => {
        setError('Location access denied. Please search for a city manually.')
        setLoading(false)
      }
    )
  }, [])

  // Auto-load Chennai on mount
  useEffect(() => {
    if (API_KEY !== 'YOUR_OPENWEATHER_API_KEY') {
      fetchWeather('Chennai')
    }
  }, [fetchWeather])

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <BackgroundOrbs />

      {/* Grid overlay */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(0, 212, 255, 0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.015) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <header style={{
          padding: '28px 24px 0',
          textAlign: 'center',
          maxWidth: '900px',
          margin: '0 auto',
        }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{
              display: 'inline-block',
              padding: '6px 16px',
              background: 'rgba(0, 212, 255, 0.08)',
              border: '1px solid rgba(0, 212, 255, 0.2)',
              borderRadius: '20px',
              marginBottom: '16px',
            }}>
              <span style={{
                color: 'var(--accent-cyan)',
                fontSize: '12px',
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}>
                Real-time Weather
              </span>
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 6vw, 52px)',
              fontWeight: '800',
              marginBottom: '8px',
              background: 'linear-gradient(135deg, #ffffff 0%, var(--accent-cyan) 50%, var(--accent-blue) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Weather App
            </h1>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '16px',
              marginBottom: '32px',
            }}>
              Real-time weather · 5-day forecast · Hourly updates
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <SearchBar onSearch={fetchWeather} onLocationSearch={fetchByLocation} loading={loading} />
          </motion.div>
        </header>

        {/* Main Content */}
        <main style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '32px 24px 60px',
        }}>
          {error && (
            <div style={{ marginBottom: '24px' }}>
              <ErrorMessage message={error} />
            </div>
          )}

          {loading && <LoadingSpinner />}

          <AnimatePresence mode="wait">
            {!loading && weatherData && (
              <motion.div
                key={weatherData.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
              >
                <WeatherCard data={weatherData} />
                {forecastData && <HourlyForecast data={forecastData} />}
                {forecastData && <ForecastCard data={forecastData} />}
              </motion.div>
            )}

            {!loading && !weatherData && !error && (
              <EmptyState key="empty" />
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer style={{
          textAlign: 'center',
          padding: '20px',
          borderTop: '1px solid var(--border-color)',
          color: 'var(--text-muted)',
          fontSize: '13px',
          fontFamily: 'var(--font-mono)',
        }}>
          Built by <span style={{ color: 'var(--accent-cyan)' }}>Mohamed Ussain</span> · Powered by OpenWeatherMap
        </footer>
      </div>
    </div>
  )
}

export default App
