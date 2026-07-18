function Logo({ className = '' }) {
  return (
    <div className={`logo ${className}`}>
      <svg className="logo__icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M14 28c2-6 6-10 10-10s8 4 10 10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="16" cy="30" r="3" fill="currentColor" />
        <circle cx="32" cy="30" r="3" fill="currentColor" />
      </svg>
      <div className="logo__text">
        <span className="logo__brand">La Moto</span>
        <span className="logo__city">Olavarría</span>
      </div>
    </div>
  )
}

export default Logo
