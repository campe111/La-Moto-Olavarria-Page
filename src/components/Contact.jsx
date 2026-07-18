import { useState } from 'react'
import SectionHeader from './SectionHeader'
import { WHATSAPP_LINK, PHONE_NUMBER, PHONE_LINK, SOCIAL_LINKS } from '../data/constants'
import './Contact.css'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contacto" className="section section--alt">
      <div className="container">
        <SectionHeader
          title="Contacto"
          subtitle="Estamos listos para ayudarte. Escribinos por WhatsApp o completá el formulario."
        />

        <div className="contact__grid">
          <div className="contact__info">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="contact__card">
              <span className="contact__card-icon">💬</span>
              <div>
                <strong>WhatsApp</strong>
                <p>Pedí directo por chat</p>
              </div>
            </a>

            <a href={PHONE_LINK} className="contact__card">
              <span className="contact__card-icon">📞</span>
              <div>
                <strong>Teléfono</strong>
                <p>{PHONE_NUMBER}</p>
              </div>
            </a>

            <div className="contact__social">
              <p>Seguinos en redes</p>
              <div className="contact__social-links">
                {SOCIAL_LINKS.map(({ name, href }) => (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                    {name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form className="contact__form card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Tu nombre"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="tu@email.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Contanos qué necesitás..."
              />
            </div>
            <button type="submit" className="btn btn--primary contact__submit">
              Enviar mensaje
            </button>
            {submitted && (
              <p className="contact__success" role="status">
                ¡Mensaje enviado! Te contactaremos pronto.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
