import React, { useState } from "react";
import ProductCard from "./ProductCard";
import shoe1 from "../assets/products/shoe1.png";
import shoe2 from "../assets/products/shoe2.png";
import shoe3 from "../assets/products/shoe3.png";

function ProductList() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [favActive, setFavActive] = useState(false);
  const [cartAnim, setCartAnim] = useState(false);

  const products = [
    {
      image: shoe1,
      description: "New Balance Gris",
      price: "1200",
      name: "TENIS NY 90",
      sizes: ["MX 6", "MX 6.5", "MX 7", "MX 7.5", "MX 8", "MX 8.5", "MX 9", "MX 9.5", "MX 10", "MX 10.5", "MX 11", "MX 12"],
    },
    {
      image: shoe2,
      description: "New Balance Negro",
      price: "1350",
      name: "TENIS NY 90",
      sizes: ["MX 6", "MX 6.5", "MX 7", "MX 7.5", "MX 8", "MX 8.5", "MX 9", "MX 9.5", "MX 10", "MX 10.5", "MX 11", "MX 12"],
    },
    {
      image: shoe3,
      description: "Saucony Naranja",
      price: "1450",
      name: "TENIS NY 90",
      sizes: ["MX 6", "MX 6.5", "MX 7", "MX 7.5", "MX 8", "MX 8.5", "MX 9", "MX 9.5", "MX 10", "MX 10.5", "MX 11", "MX 12"],
    },
  ];

  // Reinicia selección de talla y favorito al abrir modal
  const handleOpenModal = (p) => {
    setSelectedProduct(p);
    setSelectedSize(null);
    setFavActive(false);
    setCartAnim(false);
  };

  return (
    <section className="product-list">
      {products.map((p, i) => (
        <div key={i} onClick={() => handleOpenModal(p)} style={{ cursor: "pointer" }}>
          <ProductCard
            image={p.image}
            description={p.description}
            price={p.price}
          />
        </div>
      ))}

      {selectedProduct && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setSelectedProduct(null)}
        >
          <div
            style={{
              background: "#fff",
              padding: 32,
              borderRadius: 12,
              minWidth: 320,
              width: "90vw",
              maxWidth: 800,
              position: "relative",
              display: "flex",
              gap: 32,
              flexWrap: "wrap",
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Imagen grande */}
            <div style={{ flex: "1 1 260px", display: "flex", justifyContent: "center", alignItems: "center" }}>
              <img src={selectedProduct.image} alt="" style={{ width: "100%", maxWidth: 300, borderRadius: 8 }} />
            </div>
            {/* Info producto */}
            <div style={{ flex: "2 1 320px", minWidth: 260 }}>
              <div style={{ color: "#888", fontSize: 15, marginBottom: 4 }}>Hombre • Originals</div>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 8px 0" }}>{selectedProduct.name}</h2>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <span style={{ color: "#f97316", fontSize: 18 }}>★★★★★</span>
                <span style={{ color: "#222", fontSize: 15, textDecoration: "underline", cursor: "pointer" }}>189</span>
              </div>
              <div style={{ fontWeight: "bold", marginBottom: 8 }}>Tallas</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                {selectedProduct.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      padding: "8px 16px",
                      border: selectedSize === size ? "2px solid #f97316" : "1px solid #ddd",
                      borderRadius: 6,
                      background: selectedSize === size ? "#fff3e6" : "#f9f9f9",
                      cursor: "pointer",
                      fontWeight: 500,
                      minWidth: 60,
                      transition: "all 0.2s",
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 18 }}>
                <span style={{ fontSize: 22, fontWeight: 700 }}>${selectedProduct.price}</span>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={() => {
                    setCartAnim(true);
                    setTimeout(() => setCartAnim(false), 300);
                  }}
                  style={{
                    flex: 1,
                    padding: "12px 0",
                    background: cartAnim ? "#f97316" : "#000",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    fontWeight: 700,
                    fontSize: 16,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    transition: "background 0.2s",
                  }}
                >
                  Añadir al carrito <span style={{ fontSize: 18 }}>🛒</span>
                </button>
                <button
                  onClick={() => setFavActive(f => !f)}
                  style={{
                    width: 48,
                    height: 48,
                    border: "1px solid #000",
                    background: favActive ? "#ffe5e5" : "#fff",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontSize: 22,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: favActive ? "#f97316" : "#000",
                    transition: "all 0.2s",
                  }}
                  title="Favorito"
                >
                  ♥
                </button>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  background: "transparent",
                  border: "none",
                  fontSize: 22,
                  cursor: "pointer",
                  color: "#888",
                }}
                title="Cerrar"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductList;