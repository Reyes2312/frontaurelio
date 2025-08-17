import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/AuthModal.css";

export const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(isLogin ? "Iniciando sesión" : "Registrando", formData);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <motion.div 
      className="auth-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleOverlayClick}
    >
      <motion.div 
        className="auth-modal"
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        exit={{ y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          className="close-btn" 
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          ×
        </button>
        
        <h2>RUNX</h2>
        <p>Accede a diseños exclusivos, ofertas y más.</p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Nombre completo *"
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}
          
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico *"
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <input
            type="password"
            name="password"
            placeholder="Contraseña *"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="submit-btn">
            {isLogin ? "CONTINUAR →" : "REGISTRARSE →"}
          </button>
        </form>

        <div className="auth-switch">
          {isLogin ? (
            <span>¿No tienes cuenta?{" "}
              <button 
                type="button"
                className="switch-btn"
                onClick={() => setIsLogin(false)}
              >
                Regístrate
              </button>
            </span>
          ) : (
            <span>¿Ya tienes cuenta?{" "}
              <button 
                type="button"
                className="switch-btn"
                onClick={() => setIsLogin(true)}
              >
                Inicia sesión
              </button>
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};