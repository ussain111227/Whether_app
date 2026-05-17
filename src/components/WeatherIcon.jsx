import React from 'react'
import './WeatherIcon.css'

const icons = {
  // Clear / Sunny
  '01d': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="40" r="16" fill="#FFD700" style={{ animation: 'pulse 3s ease-in-out infinite' }} />
      <g style={{ transformOrigin: '40px 40px', animation: 'rotateSun 12s linear infinite' }}>
        {[0,45,90,135,180,225,270,315].map((angle, i) => (
          <line
            key={i}
            x1="40" y1="8" x2="40" y2="16"
            stroke="#FFD700" strokeWidth="3" strokeLinecap="round"
            style={{ transformOrigin: '40px 40px', transform: `rotate(${angle}deg)` }}
          />
        ))}
      </g>
    </svg>
  ),

  // Clear night
  '01n': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <path d="M50 20C40 20 32 28 32 38C32 48 40 56 50 56C45 56 35 52 30 44C25 36 27 24 35 18C39 15 45 15 50 20Z"
        fill="#C0D4F0" style={{ animation: 'pulse 4s ease-in-out infinite' }} />
      <circle cx="62" cy="18" r="2" fill="#C0D4F0" opacity="0.6" />
      <circle cx="55" cy="12" r="1.5" fill="#C0D4F0" opacity="0.4" />
      <circle cx="68" cy="28" r="1" fill="#C0D4F0" opacity="0.5" />
    </svg>
  ),

  // Few clouds day
  '02d': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <circle cx="30" cy="28" r="10" fill="#FFD700" opacity="0.9" style={{ animation: 'pulse 3s ease-in-out infinite' }} />
      <g style={{ animation: 'float 4s ease-in-out infinite' }}>
        <ellipse cx="45" cy="48" rx="20" ry="12" fill="#B0C4DE" />
        <ellipse cx="35" cy="46" rx="14" ry="10" fill="#C8D8E8" />
        <ellipse cx="55" cy="46" rx="12" ry="9" fill="#C8D8E8" />
      </g>
    </svg>
  ),

  // Few clouds night
  '02n': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <path d="M28 18C22 18 17 23 17 30C17 37 22 42 28 42C24 42 17 39 14 34C11 29 13 22 18 18C21 16 25 16 28 18Z"
        fill="#8899BB" />
      <g style={{ animation: 'float 4s ease-in-out infinite' }}>
        <ellipse cx="48" cy="50" rx="20" ry="12" fill="#6B7FA3" />
        <ellipse cx="38" cy="48" rx="14" ry="10" fill="#7B8FB3" />
        <ellipse cx="58" cy="48" rx="12" ry="9" fill="#7B8FB3" />
      </g>
    </svg>
  ),

  // Scattered / Broken clouds
  '03d': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <g style={{ animation: 'float 4s ease-in-out infinite' }}>
        <ellipse cx="40" cy="44" rx="24" ry="14" fill="#8FA8C8" />
        <ellipse cx="28" cy="42" rx="16" ry="12" fill="#A8C0D8" />
        <ellipse cx="52" cy="42" rx="16" ry="11" fill="#A8C0D8" />
        <ellipse cx="40" cy="36" rx="18" ry="12" fill="#B8D0E8" />
      </g>
    </svg>
  ),
  '04d': ({ size }) => icons['03d']({ size }),
  '03n': ({ size }) => icons['03d']({ size }),
  '04n': ({ size }) => icons['03d']({ size }),

  // Rain
  '09d': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <g style={{ animation: 'float 3s ease-in-out infinite' }}>
        <ellipse cx="40" cy="34" rx="22" ry="13" fill="#7090B0" />
        <ellipse cx="28" cy="32" rx="15" ry="11" fill="#8AA0C0" />
        <ellipse cx="52" cy="32" rx="14" ry="10" fill="#8AA0C0" />
      </g>
      {[24, 36, 48, 30, 42, 54].map((x, i) => (
        <line key={i} x1={x} y1="52" x2={x - 4} y2="66"
          stroke="#00d4ff" strokeWidth="2.5" strokeLinecap="round"
          style={{ animation: `rainDrop 1.2s ease-in ${i * 0.2}s infinite` }} />
      ))}
    </svg>
  ),
  '09n': ({ size }) => icons['09d']({ size }),

  // Rain day
  '10d': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <circle cx="22" cy="22" r="9" fill="#FFD700" opacity="0.8" />
      <g style={{ animation: 'float 3s ease-in-out infinite' }}>
        <ellipse cx="44" cy="36" rx="20" ry="12" fill="#7090B0" />
        <ellipse cx="34" cy="34" rx="14" ry="10" fill="#8AA0C0" />
        <ellipse cx="54" cy="34" rx="13" ry="9" fill="#8AA0C0" />
      </g>
      {[28, 40, 52, 34, 46].map((x, i) => (
        <line key={i} x1={x} y1="54" x2={x - 4} y2="68"
          stroke="#00d4ff" strokeWidth="2.5" strokeLinecap="round"
          style={{ animation: `rainDrop 1.2s ease-in ${i * 0.2}s infinite` }} />
      ))}
    </svg>
  ),
  '10n': ({ size }) => icons['09d']({ size }),

  // Thunderstorm
  '11d': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <g style={{ animation: 'float 3s ease-in-out infinite' }}>
        <ellipse cx="40" cy="30" rx="22" ry="13" fill="#4A5568" />
        <ellipse cx="28" cy="28" rx="16" ry="11" fill="#5A6578" />
        <ellipse cx="52" cy="28" rx="15" ry="10" fill="#5A6578" />
      </g>
      {[26, 48].map((x, i) => (
        <line key={i} x1={x} y1="48" x2={x - 3} y2="60"
          stroke="#00d4ff" strokeWidth="2" strokeLinecap="round"
          style={{ animation: `rainDrop 1.4s ease-in ${i * 0.3}s infinite` }} />
      ))}
      <path d="M44 44L38 58H44L36 72L50 54H44L50 44Z"
        fill="#FFE066" style={{ animation: 'lightning 2s ease-in-out infinite' }} />
    </svg>
  ),
  '11n': ({ size }) => icons['11d']({ size }),

  // Snow
  '13d': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <g style={{ animation: 'float 4s ease-in-out infinite' }}>
        <ellipse cx="40" cy="32" rx="22" ry="13" fill="#A0B8D0" />
        <ellipse cx="28" cy="30" rx="15" ry="11" fill="#B8D0E8" />
        <ellipse cx="52" cy="30" rx="14" ry="10" fill="#B8D0E8" />
      </g>
      {[26, 36, 46, 56, 32, 50].map((x, i) => (
        <text key={i} x={x} y="62" fontSize="10" fill="#C8E0F8" textAnchor="middle"
          style={{ animation: `snowFlake 1.8s ease-in ${i * 0.3}s infinite` }}>
          ❄
        </text>
      ))}
    </svg>
  ),
  '13n': ({ size }) => icons['13d']({ size }),

  // Mist / Fog
  '50d': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      {[28, 36, 44, 52, 60].map((y, i) => (
        <line key={i} x1="10" y1={y} x2="70" y2={y}
          stroke="#8AA0C0" strokeWidth="3" strokeLinecap="round" opacity={0.4 + i * 0.1}
          style={{ animation: `windMove 2s ease-in-out ${i * 0.3}s infinite` }} />
      ))}
    </svg>
  ),
  '50n': ({ size }) => icons['50d']({ size }),
}

const WeatherIcon = ({ code = '01d', size = 80 }) => {
  const IconComponent = icons[code] || icons['01d']
  return (
    <div className="weather-icon">
      <IconComponent size={size} />
    </div>
  )
}

export default WeatherIcon
