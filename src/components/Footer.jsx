import Logo from './Logo'
import { NAV_LINKS, WHATSAPP_LINK } from '../data/constants'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p className="footer__tagline">Pedí a MOTO – rápido, seguro, premium</p>
        </div>

        <nav className="footer__nav" aria-label="Enlaces del pie de página">
          <ul>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn--outline footer__cta">
          Hacé tu pedido
        </a>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© {year} La Moto Olavarría. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
