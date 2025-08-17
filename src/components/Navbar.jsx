import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ReactDOM from "react-dom";
import userIcon from "../assets/user.png";
import "../styles/Navbar.css";

function Navbar({ setShowAuthModal }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Cierra el menú al hacer click fuera
  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("menu-overlay")) {
      setMenuOpen(false);
    }
  };

  // Scroll suave al footer, navegando si es necesario
  const scrollToFooter = (e) => {
    e.preventDefault();
    setMenuOpen(false);

    const doScroll = () => {
      setTimeout(() => {
        const footer = document.getElementById("footer");
        if (footer) {
          footer.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(doScroll, 300);
    } else {
      doScroll();
    }
  };

  // Ir al inicio al hacer click en el logo
  const handleLogoClick = () => {
    if (location.pathname !== "/") {
      navigate("/");
    }
    // Si quieres cerrar el menú móvil al hacer click en el logo:
    setMenuOpen(false);
  };

  // Menú móvil con overlay y animación
  const mobileMenu = (
    <div className="menu-overlay" onClick={handleOverlayClick}>
      <nav className="menu-mobile">
        <Link to="/" onClick={() => setMenuOpen(false)}>INICIO</Link>
        <Link to="/productos" onClick={() => setMenuOpen(false)}>PRODUCTOS</Link>
        <button
          className="contact-link"
          onClick={scrollToFooter}
        >
          CONTACTO
        </button>
      </nav>
    </div>
  );

  return (
    <header className="navbar">
      <div className="logo" onClick={handleLogoClick} style={{ cursor: "pointer" }}>
        Run<span className="logo-highlight">X</span>
      </div>

      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menú mobile"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menú desktop */}
      <nav className="menu-desktop">
        <Link to="/">INICIO</Link>
        <Link to="/productos">PRODUCTOS</Link>
        <button
          className="contact-link"
          onClick={scrollToFooter}
        >
          CONTACTO
        </button>
      </nav>

      <div className="actions">
        <button
          className="user-icon-btn"
          onClick={() => setShowAuthModal(true)}
          aria-label="Abrir modal de usuario"
        >
          <img
            src={userIcon}
            alt="Icono de usuario"
            className="user-icon"
          />
        </button>
      </div>

      {/* Menú móvil con portal */}
      {menuOpen && ReactDOM.createPortal(
        mobileMenu,
        document.body
      )}
    </header>
  );
}

export default Navbar;