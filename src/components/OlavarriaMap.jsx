function OlavarriaMap() {
  return (
    <div className="map">
      <svg viewBox="0 0 400 400" className="map__svg" aria-label="Mapa estilizado de Olavarría con avenidas principales">
        <defs>
          <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(212,175,55,0.08)" />
            <stop offset="100%" stopColor="rgba(10,10,10,0)" />
          </radialGradient>
        </defs>

        <rect width="400" height="400" fill="#0f0f0f" rx="8" />
        <rect width="400" height="400" fill="url(#mapGlow)" rx="8" />

        {/* Grid sutil */}
        {[...Array(9)].map((_, i) => (
          <line
            key={`h-${i}`}
            x1="40"
            y1={40 + i * 40}
            x2="360"
            y2={40 + i * 40}
            stroke="rgba(192,192,192,0.06)"
            strokeWidth="1"
          />
        ))}
        {[...Array(9)].map((_, i) => (
          <line
            key={`v-${i}`}
            x1={40 + i * 40}
            y1="40"
            x2={40 + i * 40}
            y2="360"
            stroke="rgba(192,192,192,0.06)"
            strokeWidth="1"
          />
        ))}

        {/* Avenida Pellegrini — horizontal central */}
        <line x1="40" y1="200" x2="360" y2="200" stroke="#D4AF37" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
        <text x="365" y="204" fill="#D4AF37" fontSize="9" fontFamily="Montserrat, sans-serif" fontWeight="600">
          Pellegrini
        </text>

        {/* Avenida Alberdi — vertical central */}
        <line x1="200" y1="40" x2="200" y2="360" stroke="#D4AF37" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
        <text x="205" y="35" fill="#D4AF37" fontSize="9" fontFamily="Montserrat, sans-serif" fontWeight="600">
          Alberdi
        </text>

        {/* Avenida Avellaneda — diagonal NE-SW */}
        <line x1="80" y1="80" x2="320" y2="320" stroke="#C0C0C0" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        <text x="325" y="325" fill="#C0C0C0" fontSize="8" fontFamily="Montserrat, sans-serif">
          Avellaneda
        </text>

        {/* Avenida Trabajadores — diagonal NW-SE */}
        <line x1="320" y1="80" x2="80" y2="320" stroke="#C0C0C0" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        <text x="35" y="325" fill="#C0C0C0" fontSize="8" fontFamily="Montserrat, sans-serif">
          Trabajadores
        </text>

        {/* Centro — punto de encuentro */}
        <circle cx="200" cy="200" r="12" fill="rgba(212,175,55,0.2)" stroke="#D4AF37" strokeWidth="2" />
        <circle cx="200" cy="200" r="4" fill="#D4AF37" />

        {/* Puntos de comercios */}
        {[
          { cx: 120, cy: 160 },
          { cx: 280, cy: 180 },
          { cx: 160, cy: 280 },
          { cx: 260, cy: 120 },
          { cx: 100, cy: 240 },
          { cx: 300, cy: 260 },
        ].map(({ cx, cy }, i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="6" fill="#1a1a1a" stroke="#C0C0C0" strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r="2" fill="#C0C0C0" />
          </g>
        ))}

        <text x="200" y="385" textAnchor="middle" fill="rgba(192,192,192,0.5)" fontSize="10" fontFamily="Montserrat, sans-serif" letterSpacing="3">
          OLAVARRÍA
        </text>
      </svg>
    </div>
  )
}

export default OlavarriaMap
