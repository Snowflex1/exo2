import { useState } from "react";
import Navbar from "../components/navbar";
import Gallery from "../components/gallery";
import "../App.css";
import icon1 from "../assets/images/icon1.png";
import iconMinus from "../assets/images/icon-minus.svg";
import iconPlus from "../assets/images/icon-plus.svg";
import ProductDetails from "../components/productDetails";


const ProductPage = () => {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (quantityToAdd) => {
    setCartCount((prevCount) => prevCount + quantityToAdd);
  };

  return (
    <main className="main-container">
      <Navbar cartCount={cartCount} setCartCount={setCartCount} />

      <div className="product-layout">
        
        <section className="product-left">
          <Gallery />
        </section>

        <section className="product-right">
          <ProductDetails onAddToCart={handleAddToCart} />
        </section>

      </div>
    </main>
  );
};

export default ProductPage;