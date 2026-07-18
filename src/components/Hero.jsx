import Logo from './Logo'
import { WHATSAPP_LINK } from '../data/constants'
import './Hero.css'

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80"
          alt="Repartidor en moto por la ciudad"
          className="hero__image"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <Logo className="hero__logo logo--hero" />
        <p className="hero__tagline">Pedí a MOTO – rápido, seguro, premium</p>
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn--primary hero__cta">
          Hacé tu pedido ahora
        </a>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span />
      </div>
    </section>
  )
}

export default Hero
