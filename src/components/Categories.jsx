import React from "react";
import { Link } from "react-router-dom";
import "../styles/Categories.css";

// Importamos las imágenes desde src/assets/products
import casual from "../assets/casual.jpg";
import correr from "../assets/correr.jpg";
import limitada from "../assets/edicionlimitada.jpg"; // asegúrate que el nombre coincida

function Categories() {
  const categories = [
    { name: "Correr", img: correr },
    { name: "Casuales", img: casual },
    { name: "Edición Limitada", img: limitada },
  ];

  return (
    <section className="categories">
      <h2>Categorías</h2>
      <div className="categories-grid">
        {categories.map((c, i) => (
          <Link key={i} to="/productos" className="category-card">
            <img src={c.img} alt={c.name} />
            <h3>{c.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Categories;
