import SectionHeader from './SectionHeader'
import { STEPS } from '../data/constants'
import './HowItWorks.css'

function HowItWorks() {
  return (
    <section id="como-funciona" className="section">
      <div className="container">
        <SectionHeader
          title="Cómo funciona"
          subtitle="Tres pasos simples para que tu pedido llegue donde lo necesitás."
        />

        <div className="steps">
          {STEPS.map(({ step, title, description }, index) => (
            <article key={step} className="step">
              <div className="step__number">{step}</div>
              {index < STEPS.length - 1 && <div className="step__connector" aria-hidden="true" />}
              <h3 className="step__title">{title}</h3>
              <p className="step__desc">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
