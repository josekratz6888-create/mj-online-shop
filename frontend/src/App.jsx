import React, { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [cartMessage, setCartMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = (productName) => {
    setCartMessage(`${productName} added to cart 🛒`);
    setCartCount(cartCount + 1);
    setTimeout(() => setCartMessage(""), 2500);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <h2>M&J Online Shop</h2>
        <p>Loading your style...</p>
      </div>
    );
  }

  return (
    <>
      <nav className="navbar">
        <div className="logo">M&J Online Shop</div>
        <ul>
          <li><a href="#hero">Home</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <input type="text" placeholder="Search..." className="search" />
      </nav>

      <section className="hero" id="hero">
        <h2>Wear Confidence. Play Bold. ⚡</h2>
        <p>Shop premium jerseys and step up your game today.</p>
        <button className="shop-btn">Explore Jerseys</button>
      </section>

      <section className="products" id="products">
        {[
          { name: "Chelsea Home kit", price: "Ksh 1500.00", img: "chelsea home.jpeg" },
          { name: "chelsea third kit", price: "ksh 1800.00", img: "chelsea.jpeg" },
          { name: "arsenal kit", price: "ksh800.00", img: "arsenal.jpeg" },
          { name: "Manchester United Kit", price: "ks600.00", img: "man u.jpeg" },
        ].map((item, index) => (
          <div key={index} className="product-card fade-in">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button onClick={() => addToCart(item.name)}>Add to Cart</button>
          </div>
        ))}
      </section>

      {cartMessage && <div className="cart-popup">{cartMessage}</div>}

      {/* Floating Cart */}
      <div className="floating-cart">
        🛒
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </div>

      <footer className="footer" id="contact">
        <p>© 2025 M&J Online Shop | Designed by Jose</p>
      </footer>
    </>
  );
}
