import React from 'react'
import { motion } from 'framer-motion'
import WeatherIcon from './WeatherIcon'

const HourlyForecast = ({ data }) => {
  const hourly = data.list.slice(0, 8) // next 24 hours (3h intervals)

  return (
    <div>
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '18px',
        fontWeight: '600',
        color: 'var(--text-primary)',
        marginBottom: '16px',
      }}>
        <span style={{ color: 'var(--accent-cyan)' }}>Hourly</span> Forecast
      </h3>

      <div style={{
        display: 'flex',
        gap: '10px',
        overflowX: 'auto',
        paddingBottom: '8px',
        scrollbarWidth: 'thin',
        scrollbarColor: 'var(--accent-cyan) transparent',
      }}>
        {hourly.map((item, i) => {
          const date = new Date(item.dt * 1000)
          const hour = date.getHours()
          const label = i === 0 ? 'Now' : `${hour}:00`
          const isPM = hour >= 12
          const displayHour = hour === 0 ? '12 AM' : hour > 12 ? `${hour - 12} PM` : `${hour} AM`

          return (
            <motion.div
              key={item.dt}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              style={{
                flex: '0 0 90px',
                background: i === 0
                  ? 'linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(0, 102, 255, 0.1))'
                  : 'rgba(13, 31, 53, 0.5)',
                border: `1px solid ${i === 0 ? 'rgba(0, 212, 255, 0.35)' : 'var(--border-color)'}`,
                borderRadius: 'var(--radius-md)',
                padding: '14px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                backdropFilter: 'blur(8px)',
              }}
            >
              <p style={{
                color: i === 0 ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontSize: '12px',
                fontFamily: 'var(--font-mono)',
                fontWeight: '500',
              }}>
                {i === 0 ? 'Now' : displayHour}
              </p>
              <WeatherIcon code={item.weather[0].icon} size={36} />
              <p style={{
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-display)',
                fontWeight: '700',
                fontSize: '16px',
              }}>
                {Math.round(item.main.temp)}°
              </p>
              <p style={{ color: 'var(--accent-blue)', fontSize: '11px' }}>
                {item.main.humidity}%
              </p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default HourlyForecast
