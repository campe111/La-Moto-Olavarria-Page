import SectionHeader from './SectionHeader'
import { PARTNERS } from '../data/constants'
import OlavarriaMap from './OlavarriaMap'
import './Partners.css'

function Partners() {
  return (
    <section id="locales" className="section section--alt">
      <div className="container">
        <SectionHeader
          title="Locales asociados"
          subtitle="Comercios de confianza en las principales avenidas de Olavarría, conectados con nuestra red de entregas."
        />

        <div className="partners__layout">
          <div className="partners__map-wrap">
            <OlavarriaMap />
          </div>

          <div className="partners__logos">
            <p className="partners__logos-label">Comercios aliados</p>
            <div className="grid grid--3 partners__grid">
              {PARTNERS.map(({ name, initials }) => (
                <div key={name} className="partner-logo" title={name}>
                  <span className="partner-logo__initials">{initials}</span>
                  <span className="partner-logo__name">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Partners
