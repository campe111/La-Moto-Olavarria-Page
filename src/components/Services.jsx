import SectionHeader from './SectionHeader'
import { SERVICES } from '../data/constants'
import './Services.css'

function Services() {
  return (
    <section id="servicios" className="section">
      <div className="container">
        <SectionHeader
          title="Servicios"
          subtitle="Soluciones de logística urbana adaptadas a cada necesidad, con la calidad que tu negocio merece."
        />

        <div className="grid grid--2 services__grid">
          {SERVICES.map(({ title, description, icon, price }) => (
            <article key={title} className="card service-card">
              <span className="service-card__icon" aria-hidden="true">
                {icon}
              </span>
              <h3 className="service-card__title">{title}</h3>
              <p className="service-card__desc">{description}</p>
              <span className="service-card__price">{price}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
