import React from "react";
import "../styles/Products.css";

function ProductCard({ image, description, price }) {
  return (
    <div className="product-card">
      <img src={image} alt={description} />
      <div className="product-info">
        <p className="product-description">{description}</p>
        <p className="product-price">${price}</p>
      </div>
    </div>
  );
}

export default ProductCard;
