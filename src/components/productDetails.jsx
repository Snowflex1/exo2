import React, { useState } from "react";
import iconMinus from "../assets/images/icon-minus.svg";
import iconPlus from "../assets/images/icon-plus.svg";
import iconCartWhite from "../assets/images/icon-cart.svg"; 

const ProductDetails = ({ onAddToCart }) => {
  const [quantity, setQuantity] = useState(0);

  const handleAdd = () => {
    if (quantity > 0) {
      onAddToCart(quantity);
      setQuantity(0); // Remet le compteur à 0 après l'ajout
    }
  };

  return (
    <section className="product-right">
      <span className="brand-subtitle">Sneaker Company</span>
      <h1 className="product-title">Fall Limited Edition Sneakers</h1>
      <p className="product-desc">
        These low-profile sneakers are your perfect casual wear companion. Featuring a
        durable rubber outer sole, they’ll withstand everything the weather can offer.
      </p>

      <div className="price-container">
        <div className="current-price">
          <span className="price">$125.00</span>
          <span className="discount">50%</span>
        </div>
        <span className="old-price">$250.00</span>
      </div>

      
      <div className="actions-container">
        <div className="quantity-selector">
          <button onClick={() => quantity > 0 && setQuantity(quantity - 1)}>
            <img src={iconMinus} alt="minus" />
          </button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)}>
            <img src={iconPlus} alt="plus" />
          </button>
        </div>

        <button className="add-to-cart-btn" onClick={handleAdd}>
          <img className="imu"  src={iconCartWhite} alt="cart" style={{ width: '16px' , color : 'black' }} />
          <span className="ecrit"> Add to cart </span>
        </button>
      </div>
    </section>
  );
};

export default ProductDetails;