import React from "react";
import "../styles/Newsletter.css";

function Newsletter() {
  return (
    <section className="newsletter">
      <h2>Suscríbete y recibe 10% de descuento</h2>
      <form>
        <input type="email" placeholder="Ingresa tu correo" />
        <button>Suscribirme</button>
      </form>
    </section>
  );
}

export default Newsletter;
