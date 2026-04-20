import React, { useState, useEffect, useRef } from "react";
import logo from "../assets/images/logo.png";
import avatar from "../assets/images/image-avatar.png";
import icon1 from "../assets/images/icon1.png";
import thumb1 from "../assets/images/image-product-1-thumbnail.jpg";
import "../App.css";
import "../index.css";
import iconDelete from "../assets/images/icon-delete.svg";
import iconClose from "../assets/images/icon-close.svg";
import iconMenu from "../assets/images/icon-menu.svg";


const Navbar = ({cartCount , setCartCount}) => { 

    const [isOpen, setIsOpen] = useState(false);

    const cartRef = useRef(null);

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleClickOutside = (event) => {
            
            if (isOpen && cartRef.current && !cartRef.current.contains(event.target)) {
                
                if (!event.target.closest('.cart-container')) {
                    setIsOpen(false);
                }
            }
    };

    
    document.addEventListener("mousedown", handleClickOutside);
        
        
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    return (
        <> <nav className="navbar">
            <div className="nav-container">


                <div className="nav-left">

                    <img 
                        src={iconMenu} 
                        alt="menu" 
                        className="menu-icon" 
                        onClick={() => setIsMenuOpen(true)} 
                    />


                    <img src={logo} alt="logo" className="logo"   />

                    <div className={`nav-links-mobile ${isMenuOpen ? "open" : ""}`}>
                        <div className="drawer-content">
                            <img 
                            src={iconClose} 
                            alt="close" 
                            className="close-menu" 
                            onClick={() => setIsMenuOpen(false)} 
                            />
                            <ul>
                                <li><a href="#">Collections</a></li>
                                <li><a href="#">Men</a></li>
                                <li><a href="#">Women</a></li>
                                <li><a href="#">About</a></li>
                                <li><a href="#">Contact</a></li>
                            </ul>
                        </div>
        
                        <div className="nav-overlay" onClick={() => setIsMenuOpen(false)}></div>
                    </div>


                    
                    <ul className="nav-links">
                        <li><a href="#">Collections</a></li>
                        <li><a href="#">Men</a></li>
                        <li><a href="#">Women</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>

                <div className="nav-right">
                    <div className="cart-container" onClick={() => setIsOpen(!isOpen)}>
                        <img src={icon1} alt="cart" className="cart-icon" />
                        {cartCount > 0 && (<span className="cart-badge">{cartCount}</span>)}
                    </div>

                    {isOpen && (
                        <div className="cart-modal" ref={cartRef}>
                            <div className="cart-modal-header">Cart </div>
                            <div className="cart-modal-content">
                                {cartCount === 0 ? (
                                    <p className="empty-msg">Your cart is empty.</p>

                                ) : (
                                    <div className="cart-items-details">
                                        <div className="cart-item">
                                            <img src={thumb1} alt="product" className="cart-item-img" />
                                            <div className="cart-item-info">
                                                <p>Fall Limited Edition Sneakers</p>
                                                <p>$125.00 x {cartCount} <b>${125 * cartCount}.00</b></p>
                                            </div>
                                            {/* Bouton pour vider le panier */}
                                            <button className="delete-btn" onClick={() => setCartCount(0)}>
                                                <img src={iconDelete} alt="delete" />
                                            </button>
                                        </div>
                                        <button className="checkout-btn">Checkout</button>
                                    </div>
                                )}

                            </div>
                        </div>
                    )}


                    <div className="avatar-container">
                        <img src={avatar} alt="avatar" className="avatar" />
                    </div>


                </div>

            </div>

        </nav>

        </>
    );
};

export default Navbar;