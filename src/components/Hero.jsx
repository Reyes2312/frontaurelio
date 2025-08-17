import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import shoe from "../assets/hero-shoe.png";
import "../styles/Hero.css";

function Hero({ showAuthModal }) {
  const navigate = useNavigate();

  const fadeInUp = { opacity: 1, y: 0 };
  const fadeInUpInitial = { opacity: 0, y: 50 };
  const transition = { duration: 0.8, ease: "easeOut" };

  return (
    <section className="hero">
      {/* Círculo minimalista detrás del zapato */}
      <motion.div
        className="hero-shape-circle"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      />

      {/* Texto */}
      <motion.div
        className="hero-text"
        initial={fadeInUpInitial}
        animate={fadeInUp}
        transition={transition}
      >
        <motion.p
          className="subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
        >
          NEW COLLECTION
        </motion.p>
        <motion.h1
          className="title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          RUNNING SHOES
        </motion.h1>
        <motion.p
          className="description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Tecnología, comodidad y estilo en cada paso. Eleva tu rendimiento con RunX.
        </motion.p>
        <motion.button
          className="cta-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          onClick={() => navigate("/productos")}
        >
          Ver colección
        </motion.button>
      </motion.div>

      {/* Zapato protagonista */}
      <motion.div
        className="hero-image"
        initial={fadeInUpInitial}
        animate={fadeInUp}
        transition={transition}
        whileHover={{ scale: 1.05 }}
      >
        <img src={shoe} alt="Running Shoes" />
      </motion.div>
    </section>
  );
}

export default Hero;