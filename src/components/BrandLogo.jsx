import React, { useState } from 'react';

export default function BrandLogo({ size = 'default', className = '', onClick = () => {} }) {
  const [imgError, setImgError] = useState(false);

  // Sizing map proportioned to fit the 76px header cleanly
  const sizeMap = {
    default: {
      imgSize: '42px',
      titleSize: '1.45rem',
      subSize: '0.62rem',
      gap: '10px',
      dotSize: '6px'
    },
    large: {
      imgSize: '64px',
      titleSize: '2.1rem',
      subSize: '0.88rem',
      gap: '14px',
      dotSize: '8px'
    },
    footer: {
      imgSize: '40px',
      titleSize: '1.38rem',
      subSize: '0.6rem',
      gap: '10px',
      dotSize: '5px'
    },
    admin: {
      imgSize: '40px',
      titleSize: '1.35rem',
      subSize: '0.6rem',
      gap: '10px',
      dotSize: '5px'
    },
    mobile: {
      imgSize: '36px',
      titleSize: '1.25rem',
      subSize: '0.56rem',
      gap: '9px',
      dotSize: '5px'
    }
  };

  const currentSize = sizeMap[size] || sizeMap.default;

  return (
    <div 
      className={`brand-logo-container ${className}`} 
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: currentSize.gap,
        textDecoration: 'none',
        flexShrink: 0,
        userSelect: 'none'
      }}
      onClick={onClick}
    >
      {/* Ultra-Luminous 64px Quantum Neural Brain Orb */}
      <div 
        style={{ 
          position: 'relative', 
          width: currentSize.imgSize, 
          height: currentSize.imgSize,
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          flexShrink: 0
        }}
      >
        {!imgError ? (
          <img 
            src="/favicon.png?v=nanobanana_v2" 
            alt="CogniVectra Quantum Core" 
            onError={() => setImgError(true)}
            style={{ 
              height: currentSize.imgSize, 
              width: currentSize.imgSize, 
              objectFit: 'contain',
              filter: 'drop-shadow(0 0 8px rgba(192, 132, 252, 0.5)) drop-shadow(0 0 14px rgba(56, 189, 248, 0.35)) brightness(1.06)',
              transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          />
        ) : (
          <svg viewBox="0 0 100 100" width={currentSize.imgSize} height={currentSize.imgSize}>
            <circle cx="50" cy="50" r="44" fill="rgba(168, 85, 247, 0.25)" />
            <ellipse cx="50" cy="50" rx="44" ry="18" fill="none" stroke="#c084fc" strokeWidth="3.5" transform="rotate(-30 50 50)" />
            <ellipse cx="50" cy="50" rx="44" ry="18" fill="none" stroke="#38bdf8" strokeWidth="3" transform="rotate(60 50 50)" />
            <circle cx="50" cy="50" r="16" fill="#ffffff" />
          </svg>
        )}
      </div>

      {/* Brand Wordmark */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyItems: 'center', lineHeight: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span 
            style={{ 
              fontFamily: "'Orbitron', 'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: currentSize.titleSize,
              letterSpacing: '0.01em',
              color: '#ffffff',
              lineHeight: 0.92,
              whiteSpace: 'nowrap'
            }}
          >
            cognivectra
          </span>
          <span 
            style={{ 
              display: 'inline-block',
              width: currentSize.dotSize,
              height: currentSize.dotSize,
              backgroundColor: 'var(--accent-light, #a78bfa)',
              borderRadius: '50%',
              marginLeft: '5px',
              boxShadow: '0 0 8px rgba(167, 139, 250, 0.65)',
              flexShrink: 0
            }}
          />
        </div>

        <span 
          style={{ 
            fontFamily: "'Rajdhani', 'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: currentSize.subSize,
            letterSpacing: '0.3em',
            textTransform: 'lowercase',
            color: '#cbd5e1',
            marginTop: '3px',
            marginRight: '1px',
            whiteSpace: 'nowrap',
            alignSelf: 'flex-end'
          }}
        >
          innovations
        </span>
      </div>
    </div>
  );
}
