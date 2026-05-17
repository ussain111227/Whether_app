import React from 'react'
import { motion } from 'framer-motion'
import WeatherIcon from './WeatherIcon'

const ForecastCard = ({ data }) => {
  // Group by day — take one reading per day (noon)
  const daily = []
  const seen = new Set()

  data.list.forEach((item) => {
    const date = new Date(item.dt * 1000)
    const dayKey = date.toDateString()
    const hour = date.getHours()

    if (!seen.has(dayKey) && (hour >= 11 && hour <= 14)) {
      seen.add(dayKey)
      daily.push(item)
    }
  })

  // fallback if no noon entries
  if (daily.length === 0) {
    const seen2 = new Set()
    data.list.forEach((item) => {
      const dayKey = new Date(item.dt * 1000).toDateString()
      if (!seen2.has(dayKey)) {
        seen2.add(dayKey)
        daily.push(item)
      }
    })
  }

  const forecasts = daily.slice(0, 5)

  return (
    <div>
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '18px',
        fontWeight: '600',
        color: 'var(--text-primary)',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <span style={{ color: 'var(--accent-cyan)' }}>5-Day</span> Forecast
      </h3>

      <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
        {forecasts.map((item, i) => {
          const date = new Date(item.dt * 1000)
          const isToday = i === 0
          return (
            <motion.div
              key={item.dt}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              style={{
                flex: '1 0 130px',
                background: isToday
                  ? 'linear-gradient(135deg, rgba(0, 212, 255, 0.12), rgba(0, 102, 255, 0.08))'
                  : 'rgba(13, 31, 53, 0.6)',
                border: `1px solid ${isToday ? 'rgba(0, 212, 255, 0.4)' : 'var(--border-color)'}`,
                borderRadius: 'var(--radius-lg)',
                padding: '20px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                backdropFilter: 'blur(10px)',
                cursor: 'default',
                transition: 'var(--transition)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.4)'
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isToday ? 'rgba(0, 212, 255, 0.4)' : 'var(--border-color)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <p style={{
                color: isToday ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontSize: '13px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                fontFamily: 'var(--font-mono)',
              }}>
                {isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' })}
              </p>

              <WeatherIcon code={item.weather[0].icon} size={50} />

              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '11px',
                textAlign: 'center',
                textTransform: 'capitalize',
              }}>
                {item.weather[0].description}
              </p>

              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span style={{
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-display)',
                  fontSize: '20px',
                  fontWeight: '700',
                }}>
                  {Math.round(item.main.temp_max)}°
                </span>
                <span style={{
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '14px',
                }}>
                  {Math.round(item.main.temp_min)}°
                </span>
              </div>

              <div style={{
                width: '100%',
                height: '4px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '2px',
                overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%',
                  width: `${item.main.humidity}%`,
                  background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-cyan))',
                  borderRadius: '2px',
                }} />
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '11px' }}>
                💧 {item.main.humidity}%
              </p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default ForecastCard
