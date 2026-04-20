import React, { useState } from "react";
import Lightbox from "./lightbox";
import img1 from "../assets/images/image-product-1.jpg";
import thumb1 from "../assets/images/image-product-1-thumbnail.jpg";
import img2 from "../assets/images/image-product-2.jpg";
import thumb2 from "../assets/images/image-product-2-thumbnail.jpg";
import img3 from "../assets/images/image-product-3.jpg";
import thumb3 from "../assets/images/image-product-3-thumbnail.jpg";
import img4 from "../assets/images/image-product-4.jpg";
import thumb4 from "../assets/images/image-product-4-thumbnail.jpg";
import iconPrev from "../assets/images/icon-previous.svg";
import iconNext from "../assets/images/icon-next.svg";

const productImages = [
  { main: img1, thumb: thumb1 },
  { main: img2, thumb: thumb2 },
  { main: img3, thumb: thumb3 }, 
  { main: img4, thumb: thumb4 },
];

const Gallery = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handleNext = () => setActiveImage((prev) => (prev + 1) % productImages.length);
  const handlePrev = () => setActiveImage((prev) => (prev - 1 + productImages.length) % productImages.length);

  return (
    <div className="gallery-wrapper">

      <div className="main-display" onClick={() => setIsLightboxOpen(true)}>

        <button className="mobile-nav-btn prev" onClick={(e) => { e.stopPropagation(); handlePrev(); }}>
          <img src={iconPrev} alt="Previous" />
        </button>


        <img src={productImages[activeImage].main} alt="Product" className="featured-img" />

        <button className="mobile-nav-btn next" onClick={(e) => { e.stopPropagation(); handleNext(); }}>
          <img src={iconNext} alt="Next" />
        </button>
        
      </div>


      <div className="thumbnails-list">
        {productImages.map((img, index) => (
          <div 
            key={index} 
            className={`thumb-item ${activeImage === index ? "active" : ""}`}
            onClick={() => setActiveImage(index)}
          >
            <img src={img.thumb} alt={`Thumbnail ${index}`} />
          </div>
        ))}
      </div>

      {isLightboxOpen && (
        <Lightbox 
          images={productImages} 
          currentIndex={activeImage} 
          onClose={() => setIsLightboxOpen(false)}
          onNext={handleNext}
          onPrev={handlePrev}
          setIndex={setActiveImage}
        />
      )}
    </div>
  );
};

export default Gallery;