import React from 'react';
import iconClose from "../assets/images/icon-close.svg";
import iconNext from "../assets/images/icon-next.svg";
import iconPrev from "../assets/images/icon-previous.svg";

const Lightbox = ({ images, currentIndex, onClose, onNext, onPrev, setIndex }) => {
  return (
    <div className="lightbox-overlay">
      <div className="lightbox-content">
        <button className="close-lightbox" onClick={onClose}>
          <img src={iconClose} alt="Close" />
        </button>

        <div className="lightbox-main-container">
          <button className="nav-btn prev" onClick={onPrev}>
            <img src={iconPrev} alt="Previous" />
          </button>
          
          <img src={images[currentIndex].main} alt="Product view" className="lightbox-img" />
          
          <button className="nav-btn next" onClick={onNext}>
            <img src={iconNext} alt="Next" />
          </button>
        </div>

        <div className="lightbox-thumbnails">
          {images.map((img, index) => (
            <div 
              key={index} 
              className={`thumb-item ${currentIndex === index ? "active" : ""}`}
              onClick={() => setIndex(index)}
            >
              <img src={img.thumb} alt={`Thumbnail ${index}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Lightbox;