import SectionHeader from './SectionHeader'
import './About.css'

function About() {
  return (
    <section id="nosotros" className="section section--alt">
      <div className="container about">
        <SectionHeader
          title="Quiénes somos"
          subtitle="Somos el servicio de motomandados premium de Olavarría, pensado para quienes valoran la velocidad sin resignar la confianza."
        />

        <div className="about__grid">
          <div className="about__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80"
              alt="Repartidor profesional en moto"
              className="about__image"
            />
            <div className="about__image-accent" />
          </div>

          <div className="about__content">
            <p className="about__text">
              En <strong>La Moto Olavarría</strong> conectamos personas, comercios y empresas con entregas
              ágiles y seguras. Nacimos con una misión clara: llevar cada pedido como si fuera nuestro,
              con atención personalizada y tiempos que marcan la diferencia.
            </p>
            <p className="about__text">
              Operamos en toda la ciudad con repartidores capacitados, motos en excelente estado y un
              sistema de seguimiento que te mantiene informado en cada paso del camino.
            </p>

            <ul className="about__features">
              <li>
                <span className="about__feature-icon">★</span>
                <div>
                  <strong>Servicio premium</strong>
                  <p>Atención dedicada y cuidado en cada entrega</p>
                </div>
              </li>
              <li>
                <span className="about__feature-icon">⚡</span>
                <div>
                  <strong>Rapidez</strong>
                  <p>Asignación inmediata y tiempos de entrega optimizados</p>
                </div>
              </li>
              <li>
                <span className="about__feature-icon">🛡</span>
                <div>
                  <strong>Confianza</strong>
                  <p>Repartidores verificados y seguimiento en tiempo real</p>
                </div>
              </li>
              <li>
                <span className="about__feature-icon">📍</span>
                <div>
                  <strong>Cobertura en Olavarría</strong>
                  <p>Presencia en las principales avenidas y barrios de la ciudad</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
