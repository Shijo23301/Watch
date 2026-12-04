
import "./Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Brand */}
                <div className="footer-about">
                    <h2 className="footer-logo">TIME<span>ZONE</span></h2>
                    <p>
                        Discover timeless elegance with our exclusive
                        collection of luxury watches.
                    </p>
                </div>

                {/* Quick Links */}
                {/* <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div> */}

                {/* Customer Support */}
                <div className="footer-section">
                    <h3>Customer Support</h3>
                    <ul>
                        <li><Link to="/profile">My Account</Link></li>
                        <li><Link to="/faq">FAQs</Link></li>
                        <li><Link to="/shipping">Shipping Policy</Link></li>
                        <li><Link to="/returns">Return Policy</Link></li>
                        <li><Link to="/privacy">Privacy Policy</Link></li>
                    </ul>
                </div>

                {/* Popular Brands */}
                <div className="footer-section">
                    <h3>Popular Brands</h3>
                    <ul>
                        <li>Rolex</li>
                        <li>Omega</li>
                        <li>Casio</li>
                        <li>Seiko</li>
                        <li>Tissot</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Follow Us</h3>
                    <ul>
                        <li><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a></li>
                        <li><a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a></li>
                        <li><a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a></li>
                        <li><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a></li>
                    </ul>
                </div>
                

            </div>

            <div className="footer-bottom">
                <p>© 2026 TIMEZONE. All Rights Reserved.</p>
                {/* <p>Designed with <span>♥</span> for Watch Lovers.</p> */}
            </div>
        </footer>
    );
}