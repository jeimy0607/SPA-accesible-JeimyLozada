import { useState } from "react";

export default function Contact(){
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  function handleSubmit(e){
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nombre = data.get("nombre")?.trim();
    const email  = data.get("email")?.trim();
    const msg    = data.get("mensaje")?.trim();
    const newErr = {};
    if(!nombre) newErr.nombre = "El nombre es obligatorio.";
    if(!email || !/^\S+@\S+\.\S+$/.test(email)) newErr.email = "Ingresa un correo válido.";
    if(!msg) newErr.mensaje = "Escribe tu mensaje.";

    setErrors(newErr);
    if(Object.keys(newErr).length === 0){
      setSubmitted(true);
      e.currentTarget.reset();
    }
  }

  return (
    <section aria-labelledby="contact-title" className="contact-section">
      <div className="container">
        <h2 id="contact-title">Contáctanos</h2>
        <p className="contact-description">
          ¿Tienes preguntas? Nos encantaría ayudarte a encontrar el café perfecto.
        </p>

        <div className="contact-info">
          <h3>Información de Contacto</h3>
          <ul>
            <li className="info-item">
              <span className="icon">📍</span>
              <span>La Candelaria, Centro Histórico</span>
            </li>
            <li className="info-item">
              <span className="icon">📞</span>
              <span>+601 (444) 482-9481</span>
            </li>
            <li className="info-item">
              <span className="icon">📧</span>
              <span>info@cafearoma.com</span>
            </li>
            <li className="info-item">
              <span className="icon">⏰</span>
              <span>Lun - Vie: 7:00 AM - 8:00 PM <br />Sáb - Dom: 8:00 AM - 9:00 PM</span>
            </li>
          </ul>
        </div>

        <form noValidate onSubmit={handleSubmit} aria-describedby="contact-nota">
          <p id="contact-nota" style={{color:"var(--muted)"}}>
            Los campos marcados con * son obligatorios.
          </p>

          <div className="card form-field">
            <label htmlFor="nombre">Nombre *</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              aria-invalid={errors.nombre ? "true" : "false"}
              aria-describedby={errors.nombre ? "err-nombre" : undefined}
            />
            {errors.nombre && <p id="err-nombre" role="alert">{errors.nombre}</p>}
          </div>

          <div className="card form-field">
            <label htmlFor="email">Correo electrónico *</label>
            <input
              id="email"
              name="email"
              type="email"
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "err-email" : undefined}
              inputMode="email"
              autoComplete="email"
            />
            {errors.email && <p id="err-email" role="alert">{errors.email}</p>}
          </div>

          <div className="card form-field">
            <label htmlFor="mensaje">Mensaje *</label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows="5"
              aria-invalid={errors.mensaje ? "true" : "false"}
              aria-describedby={errors.mensaje ? "err-mensaje" : undefined}
            />
            {errors.mensaje && <p id="err-mensaje" role="alert">{errors.mensaje}</p>}
          </div>

          <button type="submit" className="submit-button">Enviar Mensaje</button>
        </form>

        <div aria-live="polite" style={{marginTop:"1rem"}}>
          {submitted && <p>¡Mensaje enviado correctamente! Te responderemos pronto.</p>}
        </div>
      </div>
    </section>
  );
}
