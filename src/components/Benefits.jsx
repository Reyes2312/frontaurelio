import React from "react";
import "../styles/Benefits.css";

function Benefits() {
  const items = [
    { icon: "🚚", text: "Envío rápido y seguro" },
    { icon: "💳", text: "Pagos 100% confiables" },
    { icon: "🔄", text: "Devoluciones fáciles" },
    { icon: "⭐", text: "Más de 500 clientes satisfechos" },
  ];

  return (
    <section className="benefits">
      {items.map((b, i) => (
        <div key={i} className="benefit-item">
          <span className="icon">{b.icon}</span>
          <p>{b.text}</p>
        </div>
      ))}
    </section>
  );
}

export default Benefits;
