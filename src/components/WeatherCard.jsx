import React from 'react'
import { motion } from 'framer-motion'
import { FiWind, FiDroplet, FiEye, FiThermometer, FiSunrise, FiSunset } from 'react-icons/fi'
import WeatherIcon from './WeatherIcon'

const StatPill = ({ icon, label, value }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    padding: '16px 12px',
    background: 'rgba(0, 212, 255, 0.05)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-md)',
    flex: 1,
    minWidth: '80px',
  }}>
    <span style={{ color: 'var(--accent-cyan)', fontSize: '18px' }}>{icon}</span>
    <span style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '600', fontFamily: 'var(--font-mono)' }}>{value}</span>
    <span style={{ color: 'var(--text-secondary)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
  </div>
)

const formatTime = (unix, offset) => {
  const date = new Date((unix + offset) * 1000)
  return date.toUTCString().slice(17, 22)
}

const WeatherCard = ({ data }) => {
  const {
    name, sys, main, weather, wind, visibility, timezone
  } = data

  const condition = weather[0]
  const isDay = condition.icon.endsWith('d')

  const gradients = {
    clear: isDay
      ? 'linear-gradient(135deg, #0a1628 0%, #1a3a6a 50%, #0d2040 100%)'
      : 'linear-gradient(135deg, #050a1a 0%, #0a1535 50%, #030712 100%)',
    clouds: 'linear-gradient(135deg, #0d1f35 0%, #1a2e48 50%, #0a1a2e 100%)',
    rain: 'linear-gradient(135deg, #051020 0%, #0a1a30 50%, #081520 100%)',
    thunderstorm: 'linear-gradient(135deg, #0a0818 0%, #151025 50%, #080612 100%)',
    snow: 'linear-gradient(135deg, #0d1f35 0%, #1a2e48 50%, #0a1a30 100%)',
    mist: 'linear-gradient(135deg, #0d1525 0%, #151e2e 50%, #0a1020 100%)',
  }

  const getGradient = () => {
    const main_cond = condition.main.toLowerCase()
    if (main_cond.includes('clear')) return gradients.clear
    if (main_cond.includes('cloud')) return gradients.clouds
    if (main_cond.includes('rain') || main_cond.includes('drizzle')) return gradients.rain
    if (main_cond.includes('thunder')) return gradients.thunderstorm
    if (main_cond.includes('snow')) return gradients.snow
    return gradients.mist
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      style={{
        background: getGradient(),
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-xl)',
        padding: '36px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
      }}
    >
      {/* Glow orb */}
      <div style={{
        position: 'absolute',
        top: '-60px',
        right: '-60px',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0, 212, 255, 0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px' }}>
        <div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(24px, 5vw, 36px)',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: '4px',
          }}>
            {name}
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '15px',
            fontFamily: 'var(--font-body)',
          }}>
            {sys.country} · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{
            color: 'var(--accent-cyan)',
            fontSize: '13px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontFamily: 'var(--font-mono)',
          }}>
            {condition.description}
          </p>
        </div>
      </div>

      {/* Temp + Icon */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(64px, 12vw, 100px)',
            fontWeight: '800',
            lineHeight: 1,
            background: 'linear-gradient(135deg, #ffffff 30%, var(--accent-cyan))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {Math.round(main.temp)}°
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              <FiThermometer style={{ verticalAlign: 'middle', color: 'var(--accent-cyan)' }} /> Feels {Math.round(main.feels_like)}°
            </span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              H:{Math.round(main.temp_max)}° · L:{Math.round(main.temp_min)}°
            </span>
          </div>
        </div>
        <WeatherIcon code={condition.icon} size={100} />
      </div>

      {/* Stats grid */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <StatPill icon={<FiDroplet />} label="Humidity" value={`${main.humidity}%`} />
        <StatPill icon={<FiWind />} label="Wind" value={`${Math.round(wind.speed)} m/s`} />
        <StatPill icon={<FiEye />} label="Visibility" value={`${(visibility / 1000).toFixed(1)} km`} />
        <StatPill icon={<FiThermometer />} label="Pressure" value={`${main.pressure} hPa`} />
      </div>

      {/* Sunrise / Sunset */}
      <div style={{
        display: 'flex',
        gap: '16px',
        padding: '16px',
        background: 'rgba(0, 0, 0, 0.2)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
      }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiSunrise style={{ color: '#FFB347', fontSize: '20px' }} />
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '11px', textTransform: 'uppercase' }}>Sunrise</p>
            <p style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontSize: '15px' }}>
              {formatTime(sys.sunrise, timezone)}
            </p>
          </div>
        </div>
        <div style={{ width: '1px', background: 'var(--border-color)' }} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiSunset style={{ color: '#FF6B6B', fontSize: '20px' }} />
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '11px', textTransform: 'uppercase' }}>Sunset</p>
            <p style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontSize: '15px' }}>
              {formatTime(sys.sunset, timezone)}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default WeatherCard
