import React from 'react';

export default function Home() {
  return (
    <>
      <section>
        <div className="container hero-container">
          <h1>El Mejor Café del Mundo</h1>
          <p>
            Descubre nuestra selección premium de granos de café
            tostados artesanalmente para ofrecerte la experiencia
            perfecta en cada taza.
          </p>
          <button className="cta-button">Explorar Productos</button>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <h2>Nuestra Historia</h2>
          <p>
            Desde 1985, Café Aroma ha sido sinónimo de calidad y tradición.
            Comenzamos como una pequeña tostadora familiar y hemos crecido
            hasta convertirnos en una de las tiendas de café más respetadas de
            la región.
          </p>
          <p>
            Trabajamos directamente con productores de café de todo el mundo,
            asegurando prácticas sostenibles y comercio justo. Cada taza que
            sirves cuenta una historia de pasión, dedicación y excelencia.
          </p>

          <div className="stats-grid">
            <div className="stat-item">
              <h3>35+</h3>
              <p>Años de experiencia</p>
            </div>
            <div className="stat-item">
              <h3>50+</h3>
              <p>Variedades de café</p>
            </div>
            <div className="stat-item">
              <h3>10k+</h3>
              <p>Clientes satisfechos</p>
            </div>
          </div>

          <div className="visual-content">
            <div className="circle">
              <img src="https://s3.amazonaws.com/rtvc-assets-senalcolombia.gov.co/s3fs-public/inline-images/cafe-colombiano-tipos-variedades-historia-cutlura-cafetera-2.jpg" alt="Taza de café humeante" ></img>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

