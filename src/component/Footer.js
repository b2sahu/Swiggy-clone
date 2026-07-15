import React from "react";
import { Link } from "react-router-dom";

const Footer = () => (
    <footer className="footer">
        <div className="footer-content">
            <div className="footer-brand-section">
                <h2 className="footer-logo">Foodiee</h2>
                <p className="footer-slogan">Delivering fresh, hot, and tasty food right to your doorstep, anytime, anywhere.</p>
                <div className="footer-socials">
                    <span className="social-icon">🔵 Facebook</span>
                    <span className="social-icon">📸 Instagram</span>
                    <span className="social-icon">🐦 Twitter</span>
                </div>
            </div>
            
            <div className="footer-links-container">
                <div className="footer-links-col">
                    <h3>Company</h3>
                    <ul>
                        <li><Link to="/about">About Us</Link></li>
                        <li>Careers</li>
                        <li>Team</li>
                        <li>Foodiee Blog</li>
                    </ul>
                </div>
                
                <div className="footer-links-col">
                    <h3>Contact Us</h3>
                    <ul>
                        <li><Link to="/contact">Help & Support</Link></li>
                        <li>Partner with us</li>
                        <li>Ride with us</li>
                    </ul>
                </div>
                
                <div className="footer-links-col">
                    <h3>Legal</h3>
                    <ul>
                        <li>Terms & Conditions</li>
                        <li>Cookie Policy</li>
                        <li>Privacy Policy</li>
                        <li>Investor Relations</li>
                    </ul>
                </div>
            </div>
        </div>
        <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Foodiee Co. All rights reserved.</p>
            <p>Made with ❤️ by Antigravity</p>
        </div>
    </footer>
);

export default Footer;