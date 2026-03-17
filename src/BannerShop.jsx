import React from "react";
import "./BannerShop.css";

function BannerShop() {
  return (
    <div className="container">

      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">Banner Shop</h1>

        <ul className="nav-links">
          <li>Home</li>
          <li>Services</li>
          <li>Gallery</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h2>Creative Banner Printing</h2>
        <p>We design and print high quality banners for your business</p>

        <button className="btn">Order Now</button>
      </section>

      {/* Services */}
      <section className="services">
        <h2>Our Services</h2>

        <div className="service-box">

          <div className="card">
            <h3>Flex Banner</h3>
            <p>High quality flex banner printing for shops and events.</p>
          </div>

          <div className="card">
            <h3>Vinyl Banner</h3>
            <p>Durable vinyl banners perfect for outdoor advertising.</p>
          </div>

          <div className="card">
            <h3>Custom Design</h3>
            <p>Professional banner design with creative layouts.</p>
          </div>

        </div>
      </section>

      {/* Gallery */}
      <section className="gallery">
        <h2>Banner Gallery</h2>

        <div className="gallery-grid">
          <img src="https://picsum.photos/300/200?1" alt="banner"/>
          <img src="https://picsum.photos/300/200?2" alt="banner"/>
          <img src="https://picsum.photos/300/200?3" alt="banner"/>
          <img src="https://picsum.photos/300/200?4" alt="banner"/>
        </div>
      </section>

      {/* Contact */}
      <section className="contact">
        <h2>Contact Us</h2>

        <form className="contact-form">
          <input type="text" placeholder="Your Name"/>
          <input type="email" placeholder="Email"/>
          <textarea placeholder="Message"></textarea>

          <button type="submit">Send</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Banner Shop | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default BannerShop;