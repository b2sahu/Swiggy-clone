import React from "react";
import { Link } from "react-router-dom";

const About = () => (
    <div className="about-container">
        <div className="about-hero">
            <h1>About Foodiee</h1>
            <p>Our journey to bringing deliciousness straight to your home.</p>
        </div>
        <div className="about-content">
            <div className="about-section">
                <h2>Our Mission</h2>
                <p>
                    At Foodiee, we believe that good food is a basic human right. We work tirelessly with the best kitchens and riders in town to ensure you get high quality meals, served hot and fresh, in record time.
                </p>
            </div>
            <div className="about-section">
                <h2>Why Choose Us?</h2>
                <div className="features-grid">
                    <div className="feature-item">
                        <span className="feature-icon">🚀</span>
                        <h3>Super Fast Delivery</h3>
                        <p>Our intelligent routing algorithm ensures your food is delivered via the fastest path possible.</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">🍔</span>
                        <h3>Infinite Varieties</h3>
                        <p>From local favorites to gourmet fine dining, we partner with thousands of restaurants to satisfy any craving.</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">🛡️</span>
                        <h3>Guaranteed Quality</h3>
                        <p>Strict hygiene standards and vetted restaurant partners to keep you safe and healthy.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export default About;
