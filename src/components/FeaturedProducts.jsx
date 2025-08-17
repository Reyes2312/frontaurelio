import React from "react";
import { Link } from "react-router-dom";
import "../styles/FeaturedProducts.css";

// Importamos las imágenes locales
import casual from "../assets/runpro.png";
import correr from "../assets/runlite.png";
import edicion from "../assets/runstre.png";

function FeaturedProducts() {
  const products = [
    { id: 1, name: "RunX Pro", price: "$1200", img: casual },
    { id: 2, name: "RunX Lite", price: "$950", img: correr },
    { id: 3, name: "RunX Street", price: "$1100", img: edicion },
  ];

  return (
    <section className="featured">
      <h2>Productos Destacados</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <Link to="/productos">
              <button>Ver más</button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
