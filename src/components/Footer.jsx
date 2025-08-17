import React from "react";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        {/* Columna 1: Logo y descripción */}
        <div className="footer-col">
          <h2 className="logo">RunX</h2>
          <p>Tu tienda de tenis online. Comodidad, tecnología y estilo en cada paso.</p>
        </div>
        {/* Columna 2: Enlaces rápidos */}
        <div className="footer-col">
          <h3>Enlaces</h3>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/products">Productos</a></li>
            <li><a href="/about">Nosotros</a></li>
            <li><a href="/contact">Contacto</a></li>
          </ul>
        </div>
        {/* Columna 3: Soporte */}
        <div className="footer-col">
          <h3>Soporte</h3>
          <ul>
            <li><a href="/help">Centro de ayuda</a></li>
            <li><a href="/returns">Devoluciones</a></li>
            <li><a href="/shipping">Envíos</a></li>
            <li><a href="/faq">Preguntas frecuentes</a></li>
          </ul>
        </div>
        {/* Columna 4: Contacto */}
        <div className="footer-col">
          <h3>Contacto</h3>
          <p>📍 San Luis Rio Colorado</p>
          <p>📧 contacto@runx.com</p>
          <p>📞 +52 55 1234 5678</p>
        </div>
      </div>
      {/* Redes sociales + pagos */}
      <div className="footer-bottom">
        <div className="socials">
          <a 
            href="https://www.instagram.com/lostresmaizitos" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Facebook
          </a> | 
          <a 
            href="https://www.instagram.com/lostresmaizitos" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Instagram
          </a> | 
          <a 
            href="https://www.instagram.com/lostresmaizitos" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            TikTok
          </a>
        </div>
      </div>
      <div className="copy">
        <p>© 2025 RunX. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;