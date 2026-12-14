import React from 'react'

interface ErykasLogoProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/**
 * Faithful vector recreation of Eryka's Cleaning Services official logo:
 * Bold berry-magenta "ERYKA'S" + flowing cursive "Cleaning Services" + swash underline
 * + signature canister vacuum cleaner line-art & 4-point sparkles.
 */
export const ErykasLogo: React.FC<ErykasLogoProps> = ({
  variant = 'light',
  size = 'md',
  className = '',
}) => {
  const isDark = variant === 'dark'
  const primaryColor = isDark ? '#E4528F' : '#C82E6F'
  const secondaryColor = isDark ? '#FFFFFF' : '#C82E6F'
  const accentSparkle = isDark ? '#F6B8D2' : '#DF538D'

  const sizeMap = {
    sm: 'h-10',
    md: 'h-12 sm:h-13',
    lg: 'h-16 sm:h-20',
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`} aria-label="Eryka's Cleaning Services">
      <svg
        viewBox="0 0 285 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizeMap[size]} w-auto overflow-visible`}
        role="img"
        aria-label="Eryka's Cleaning Services Logo"
      >
        {/* Top Wordmark: ERYKA'S */}
        <text
          x="6"
          y="42"
          fill={primaryColor}
          style={{
            fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
            fontWeight: 800,
            fontSize: '39px',
            letterSpacing: '0.02em',
          }}
        >
          ERYKA’S
        </text>

        {/* Cursive Script: Cleaning Services */}
        <text
          x="10"
          y="73"
          fill={secondaryColor}
          style={{
            fontFamily: '"Allura", cursive',
            fontWeight: 400,
            fontSize: '33px',
            letterSpacing: '0.01em',
          }}
        >
          Cleaning Services
        </text>

        {/* Graceful underline swash below script */}
        <path
          d="M14 81C66 86 135 84 188 78"
          stroke={primaryColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity={isDark ? 0.85 : 0.9}
        />

        {/* Signature Canister Vacuum Cleaner (right side, faithfully mirroring IG logo) */}
        <g transform="translate(194, 4)">
          {/* Curved vacuum hose & arched wand */}
          <path
            d="M36 52C38 35 45 14 55 9C64 5 71 12 69 24C67 36 59 44 58 55"
            stroke={primaryColor}
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Wand handle grip detail */}
          <path
            d="M52 10C56 7 62 8 65 11"
            stroke={isDark ? '#F6B8D2' : '#F3A9C8'}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Long metal extension tube going down to floor nozzle */}
          <path
            d="M36 27L19 72"
            stroke={primaryColor}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Upper curved connector from hose to wand */}
          <path
            d="M47 13C42 15 39 20 36 27"
            stroke={primaryColor}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          {/* Floor nozzle / vacuum head */}
          <path
            d="M7 75L26 70C28 69.5 30 71 30.5 73L31.5 77.5C32 79.5 30.5 81 28.5 81H9C6.5 81 5 78.8 5.8 76.5C6.1 75.7 6.5 75.2 7 75Z"
            fill={isDark ? '#2B1722' : '#FCEAF1'}
            stroke={primaryColor}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Rounded canister body */}
          <path
            d="M39 58C39 46 47 39 58 39C68.5 39 75.5 46.5 76.5 58.5L77 67.5C77 73 72.5 77 67 77H44C40.5 77 38.5 74.5 38.5 71L39 58Z"
            fill={isDark ? '#2B1722' : '#FCEAF1'}
            stroke={primaryColor}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Canister top contour highlight */}
          <path
            d="M46 49C50 45.5 56 44.5 62 46"
            stroke={primaryColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Canister vent lines */}
          <path
            d="M50 56H62M52 61H61"
            stroke={primaryColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Large side wheel */}
          <circle
            cx="65"
            cy="72"
            r="8.5"
            fill={isDark ? '#151114' : '#FFFFFF'}
            stroke={primaryColor}
            strokeWidth="3"
          />
          <circle cx="65" cy="72" r="3" fill={primaryColor} />
          {/* Small front wheel */}
          <circle cx="44" cy="77.5" r="3.5" fill={primaryColor} />

          {/* 4-point Signature Sparkles */}
          <path
            d="M20 14L21.8 20.2L28 22L21.8 23.8L20 30L18.2 23.8L12 22L18.2 20.2L20 14Z"
            fill={primaryColor}
          />
          <path
            d="M77 20L78.1 23.9L82 25L78.1 26.1L77 30L75.9 26.1L72 25L75.9 23.9L77 20Z"
            fill={accentSparkle}
          />
          <path
            d="M8 46L8.9 49.1L12 50L8.9 50.9L8 54L7.1 50.9L4 50L7.1 49.1L8 46Z"
            fill={accentSparkle}
          />
        </g>
      </svg>
    </div>
  )
}
