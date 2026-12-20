import React, { useId, useState } from 'react';

const SIZE_MAP = {
  default: {
    mark: 46,
    titleSize: '1.34rem',
    subSize: '0.54rem',
    gap: '10px',
    subGap: '2.5px',
  },
  large: {
    mark: 64,
    titleSize: '1.92rem',
    subSize: '0.7rem',
    gap: '14px',
    subGap: '3px',
  },
  footer: {
    mark: 42,
    titleSize: '1.26rem',
    subSize: '0.52rem',
    gap: '10px',
    subGap: '2px',
  },
  admin: {
    mark: 40,
    titleSize: '1.22rem',
    subSize: '0.52rem',
    gap: '9px',
    subGap: '2px',
  },
  mobile: {
    mark: 36,
    titleSize: '1.12rem',
    subSize: '0.48rem',
    gap: '8px',
    subGap: '2px',
  },
  compact: {
    mark: 30,
    titleSize: '0.98rem',
    subSize: '0.44rem',
    gap: '8px',
    subGap: '1px',
  },
};

export function BrandMark({ size = 46, variant = 'dark', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const isLight = variant === 'light';

  const auraId = `cv-aura-${uid}`;
  const hexGradId = `cv-hex-${uid}`;
  const leftWingId = `cv-vl-${uid}`;
  const rightWingId = `cv-vr-${uid}`;
  const sparkGradId = `cv-sp-${uid}`;
  const orbitGradId = `cv-orb-${uid}`;

  // Rich luminous palette on dark chrome; crisp high-contrast inks on white surfaces
  const cCyan = isLight ? '#0284c7' : '#38bdf8';
  const cIndigo = isLight ? '#4f46e5' : '#6366f1';
  const cViolet = isLight ? '#7c3aed' : '#c084fc';
  const cDeep = isLight ? '#3730a3' : '#4f46e5';
  const cSparkCenter = isLight ? '#4f46e5' : '#ffffff';
  const cSparkTip = isLight ? '#0284c7' : '#bae6fd';
  const facetOpacity = isLight ? [0.1, 0.14, 0.16] : [0.16, 0.22, 0.26];

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ display: 'block', flexShrink: 0, overflow: 'visible' }}
    >
      <defs>
        <radialGradient id={auraId} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor={cIndigo} stopOpacity={isLight ? '0.16' : '0.42'} />
          <stop offset="55%" stopColor={cCyan} stopOpacity={isLight ? '0.06' : '0.14'} />
          <stop offset="100%" stopColor={cIndigo} stopOpacity="0" />
        </radialGradient>

        <linearGradient id={hexGradId} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={cCyan} />
          <stop offset="50%" stopColor={cIndigo} />
          <stop offset="100%" stopColor={cViolet} />
        </linearGradient>

        <linearGradient id={orbitGradId} x1="6" y1="48" x2="58" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={cCyan} stopOpacity="0.1" />
          <stop offset="50%" stopColor={cCyan} stopOpacity="0.85" />
          <stop offset="100%" stopColor={cViolet} stopOpacity="0.95" />
        </linearGradient>

        <linearGradient id={leftWingId} x1="16" y1="20" x2="32" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={cCyan} />
          <stop offset="100%" stopColor={cDeep} />
        </linearGradient>

        <linearGradient id={rightWingId} x1="48" y1="20" x2="32" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={cViolet} />
          <stop offset="100%" stopColor={cIndigo} />
        </linearGradient>

        <radialGradient id={sparkGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={cSparkCenter} />
          <stop offset="70%" stopColor={cSparkTip} />
          <stop offset="100%" stopColor={cCyan} />
        </radialGradient>
      </defs>

      {/* Soft ambient neural aura */}
      <circle cx="32" cy="30" r="28" fill={`url(#${auraId})`} />

      {/* Sweeping diagonal vector orbit with tangent-aligned directional arrowhead */}
      <g transform="rotate(-24 32 32)">
        <path
          d="M 4 32 A 28 11 0 0 0 57.96 36.12"
          stroke={`url(#${orbitGradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <polygon points="61.2,33 55.1,35.3 58.7,39" fill={cViolet} />
      </g>

      {/* Isometric 3D vector space facets (embedding lattice) */}
      <polygon points="32,8 52.8,20 32,32 11.2,20" fill={cCyan} fillOpacity={facetOpacity[0]} />
      <polygon points="11.2,20 32,32 32,56 11.2,44" fill={cIndigo} fillOpacity={facetOpacity[1]} />
      <polygon points="52.8,20 32,32 32,56 52.8,44" fill={cViolet} fillOpacity={facetOpacity[2]} />

      {/* Outer hexagonal vector wireframe */}
      <polygon
        points="32,8 52.8,20 52.8,44 32,56 11.2,44 11.2,20"
        stroke={`url(#${hexGradId})`}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />

      {/* Precision neural synaptic vectors linking outer lattice to AI core */}
      <g stroke={`url(#${hexGradId})`} strokeOpacity={isLight ? '0.45' : '0.6'} strokeWidth="1.15">
        <line x1="32" y1="8" x2="32" y2="14.2" />
        <line x1="11.2" y1="20" x2="23.5" y2="23" />
        <line x1="52.8" y1="20" x2="40.5" y2="23" />
        <line x1="11.2" y1="44" x2="24" y2="36.5" strokeOpacity="0.32" />
        <line x1="52.8" y1="44" x2="40" y2="36.5" strokeOpacity="0.32" />
      </g>

      {/* Hero 3D Faceted Vector "V" Prism (snapped to 30° isometric grid) */}
      <polygon points="15.8,20.2 22.6,24.1 32,39.2 32,50.2" fill={`url(#${leftWingId})`} />
      <polygon points="48.2,20.2 41.4,24.1 32,39.2 32,50.2" fill={`url(#${rightWingId})`} />
      {/* Subtle bevel highlight along leading upper edges & center spine */}
      <polyline
        points="15.8,20.2 22.6,24.1 32,39.2 41.4,24.1 48.2,20.2"
        stroke="#ffffff"
        strokeOpacity={isLight ? '0.45' : '0.65'}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <line
        x1="32"
        y1="39.2"
        x2="32"
        y2="50.2"
        stroke="#ffffff"
        strokeOpacity={isLight ? '0.4' : '0.55'}
        strokeWidth="0.9"
      />

      {/* Central 4-point AI Cognition Spark */}
      <path
        d="M32 14 C32.85 19.3 34.7 21.75 40 23 C34.7 24.25 32.85 26.7 32 32 C31.15 26.7 29.3 24.25 24 23 C29.3 21.75 31.15 19.3 32 14 Z"
        fill={`url(#${sparkGradId})`}
      />
      <circle cx="32" cy="23" r="1.4" fill="#ffffff" fillOpacity={isLight ? '0.85' : '1'} />

      {/* Outer Bezier / Neural Control Point Nodes */}
      <circle cx="11.2" cy="20" r="4.3" stroke={cCyan} strokeOpacity="0.4" strokeWidth="0.9" />
      <circle cx="52.8" cy="20" r="4.3" stroke={cViolet} strokeOpacity="0.4" strokeWidth="0.9" />

      <circle cx="32" cy="8" r="2.5" fill={cCyan} />
      <circle cx="52.8" cy="20" r="2.6" fill={cViolet} />
      <circle cx="52.8" cy="44" r="2.1" fill={cIndigo} />
      <circle cx="32" cy="56" r="2.6" fill={cIndigo} />
      <circle cx="11.2" cy="44" r="2.1" fill={cCyan} />
      <circle cx="11.2" cy="20" r="2.6" fill={cCyan} />

      <circle cx="32" cy="8" r="1" fill="#ffffff" fillOpacity={isLight ? '0.8' : '0.95'} />
      <circle cx="52.8" cy="20" r="1" fill="#ffffff" fillOpacity={isLight ? '0.8' : '0.95'} />
      <circle cx="11.2" cy="20" r="1" fill="#ffffff" fillOpacity={isLight ? '0.8' : '0.95'} />
      <circle cx="32" cy="56" r="1" fill="#ffffff" fillOpacity={isLight ? '0.8' : '0.95'} />
    </svg>
  );
}

export default function BrandLogo({
  size = 'default',
  variant = 'dark',
  showSubtitle = size !== 'compact',
  className = '',
  style = {},
  onClick,
}) {
  const [hovered, setHovered] = useState(false);
  const current = SIZE_MAP[size] || SIZE_MAP.default;
  const isLightSurface = variant === 'light';

  const primaryTextColor = isLightSurface ? '#0f172a' : '#ffffff';
  const vectraGradient = isLightSurface
    ? 'linear-gradient(120deg, #0284c7 0%, #4f46e5 55%, #7c3aed 100%)'
    : 'linear-gradient(120deg, #38bdf8 0%, #818cf8 55%, #c084fc 100%)';
  const subtitleColor = isLightSurface ? '#64748b' : 'rgba(203, 213, 225, 0.78)';

  return (
    <div
      className={`brand-logo-container ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: current.gap,
        textDecoration: 'none',
        flexShrink: 0,
        userSelect: 'none',
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          filter: isLightSurface
            ? 'none'
            : hovered
              ? 'drop-shadow(0 0 12px rgba(56, 189, 248, 0.45)) drop-shadow(0 0 18px rgba(139, 92, 246, 0.3))'
              : 'drop-shadow(0 0 8px rgba(99, 102, 241, 0.32))',
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), filter 0.25s ease',
        }}
      >
        <BrandMark size={current.mark} variant={variant} />
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          lineHeight: 1,
        }}
      >
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontSize: current.titleSize,
            letterSpacing: '-0.025em',
            lineHeight: 1.02,
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'baseline',
          }}
        >
          <span style={{ fontWeight: 700, color: primaryTextColor }}>Cogni</span>
          <span
            style={{
              fontWeight: 800,
              backgroundImage: vectraGradient,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
            }}
          >
            Vectra
          </span>
        </span>

        {showSubtitle && (
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontWeight: 600,
              fontSize: current.subSize,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: subtitleColor,
              marginTop: current.subGap,
              whiteSpace: 'nowrap',
              lineHeight: 1,
            }}
          >
            Innovations
          </span>
        )}
      </div>
    </div>
  );
}
