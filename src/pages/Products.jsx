const productos = [
  { id:1, nombre:"Espresso Italiano", desc:"Mezcla intensa y arómatica con notas de chocolate y nuez", precio:"$18.000", img:"https://cafelojano.com/wp-content/uploads/elementor/thumbs/OnOMs76iRpW7X1w7GyruUg-enhanced-1-r7qrjn83u3eu4bi4g9zeulevljbi76oba04ydra5vk.png", alt:"Paquete de café molido 250 gramos" },
  { id:2, nombre:"Colombian Supreme", desc:"Café suave y equilibrado de las montañas colombianas.", precio:"$24.000", img:"https://http2.mlstatic.com/D_NQ_NP_835454-MLU70309984831_072023-O.webp", alt:"Taza blanca esmaltada de 330 mililitros" },
  { id:3, nombre:"Ethiopian Yirgacheffe", desc:"Café floral y afrutado con acidez brillante.Una experiencia única.", precio:"$12.000", img:"https://majestycoffee.com/cdn/shop/articles/How_Much_Caffeine_in_Italian_Espresso__A_Quick_Guide.jpg?v=1694737687", alt:"Cuaderno tamaño A5 con 80 hojas rayadas" },
  { id:4, nombre:"French Roast", desc:"Tostado oscuro con sabor intenso y cuerpo completo.Clásico Europeo.", precio:"$20.000", img:"https://thumbs.dreamstime.com/b/una-taza-de-café-tostado-oscuro-sobre-un-platillo-blanco-rodeado-granos-superficie-madera-marrón-393445630.jpg", alt:"Cuaderno tamaño A5 con 80 hojas rayadas" },
  { id:5, nombre:"Guatemala Antigua", desc:"Café con cuerpo medio y sabor a especias. Cultivado en volcanes", precio:"$18.000", img:"https://deliciosocafe.com/wp-content/uploads/2025/02/cafe-con-especies.jpg", alt:"Paquete de café molido 250 gramos" },
  { id:6, nombre:"Brazilian Santos", desc:"Café suave y cremoso con notas de caramelos.", precio:"$18.000", img:"https://mementocoffee.com/wp-content/uploads/2025/02/fotos-blog-16.jpg", alt:"Paquete de café molido 250 gramos" },
];

export default function Products(){
  return (
    <section aria-labelledby="prod-title" className="products-section">
      <div className="products-header">
        <h2 id="prod-title">Nuestros Cafés Premium</h2>
        <p>
          Cada grano es seleccionado cuidadosamente y tostado a la perfección
          para garantizar el mejor sabor y aroma.
        </p>
      </div>

      <div className="grid" role="list">
        {productos.map(p => (
          <article className="card" role="listitem" key={p.id}>
            <img src={p.img} alt={p.alt} loading="lazy" />
            <h3 style={{margin:"0.5rem 0"}}>{p.nombre}</h3>
            <p style={{marginTop:0, color:"var(--muted)"}}>{p.desc}</p>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span aria-label={`precio ${p.precio}`}><strong>{p.precio}</strong></span>
              <button type="button" onClick={() => alert(`Añadido: ${p.nombre}`)}>
                Añadir al carrito
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}