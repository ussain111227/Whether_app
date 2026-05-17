import React, { useState, useEffect } from 'react'
import { FiSearch, FiMapPin } from 'react-icons/fi'

const SearchBar = ({ onSearch, onLocationSearch, loading }) => {
  const [query, setQuery] = useState('')
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '600px',
        margin: '0 auto',
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          gap: '12px',
          flexDirection: isMobile ? 'column' : 'row',
        }}
      >
        <div
          style={{
            flex: 1,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <FiSearch
            style={{
              position: 'absolute',
              left: '18px',
              color: 'var(--text-secondary)',
              fontSize: isMobile ? '16px' : '18px',
              pointerEvents: 'none',
            }}
          />

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city..."
            disabled={loading}
            style={{
              width: '100%',
              padding: isMobile
                ? '14px 16px 14px 46px'
                : '16px 18px 16px 50px',
              background: 'rgba(13, 31, 53, 0.8)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              color: 'var(--text-primary)',
              fontSize: isMobile ? '14px' : '16px',
              fontFamily: 'var(--font-body)',
              outline: 'none',
              transition: 'var(--transition)',
              backdropFilter: 'blur(10px)',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--accent-cyan)'
              e.target.style.boxShadow =
                '0 0 0 3px rgba(0, 212, 255, 0.1)'
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'var(--border-color)'
              e.target.style.boxShadow = 'none'
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: isMobile ? '14px 20px' : '16px 28px',
            width: isMobile ? '100%' : 'auto',
            background:
              'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            color: '#fff',
            fontSize: isMobile ? '14px' : '15px',
            fontWeight: '600',
            fontFamily: 'var(--font-body)',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            transition: 'var(--transition)',
            opacity: loading ? 0.7 : 1,
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)'
            e.target.style.boxShadow =
              '0 8px 20px rgba(0, 212, 255, 0.3)'
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = 'none'
          }}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>

        <button
          type="button"
          onClick={onLocationSearch}
          disabled={loading}
          title="Use my location"
          style={{
            padding: isMobile ? '14px' : '16px',
            width: isMobile ? '100%' : 'auto',
            background: 'rgba(13, 31, 53, 0.8)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            color: 'var(--accent-cyan)',
            fontSize: isMobile ? '18px' : '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'var(--transition)',
            backdropFilter: 'blur(10px)',
            opacity: loading ? 0.7 : 1,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent-cyan)'
            e.currentTarget.style.background =
              'rgba(0, 212, 255, 0.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-color)'
            e.currentTarget.style.background =
              'rgba(13, 31, 53, 0.8)'
          }}
        >
          <FiMapPin />
        </button>
      </form>
    </div>
  )
}

export default SearchBar