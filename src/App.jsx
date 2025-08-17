import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import { AuthModal } from "./components/AuthModal";
import "./styles/App.css";

function App() {
  const location = useLocation();
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <div className="app-container">
      <Navbar setShowAuthModal={setShowAuthModal} />
      
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Products />} />
        </Routes>
      </AnimatePresence>

      {/* Modal de autenticación */}
      <AnimatePresence>
        {showAuthModal && (
          <AuthModal 
            isOpen={showAuthModal}
            onClose={() => setShowAuthModal(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;