import React from "react";
import "../styles/Testimonials.css";

function Testimonials() {
  const reviews = [
    { name: "Carlos", text: "Los mejores tenis para correr, muy cómodos." },
    { name: "María", text: "Llegaron rápido y el diseño está increíble." },
    { name: "Luis", text: "Gran calidad, definitivamente volveré a comprar." },
  ];

  return (
    <section className="testimonials">
      <h2>Opiniones de nuestros clientes</h2>
      <div className="reviews">
        {reviews.map((r, i) => (
          <div key={i} className="review-card">
            <p>“{r.text}”</p>
            <span>- {r.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
