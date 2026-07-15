import React, { useState } from "react";

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="contact-container">
            <div className="contact-card">
                <h1>Contact Us</h1>
                <p>Have questions, complaints, or feedback? Get in touch with us!</p>
                
                {submitted ? (
                    <div className="submission-success">
                        <span className="success-icon">🎉</span>
                        <h3>Thank you for reaching out!</h3>
                        <p>Our support team will get back to you within 24 hours.</p>
                        <button className="reset-btn" onClick={() => setSubmitted(false)}>Send another message</button>
                    </div>
                ) : (
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input type="text" id="name" placeholder="Enter your name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" placeholder="Enter your email" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" rows="5" placeholder="Write your message here..." required></textarea>
                        </div>
                        <button type="submit" className="contact-submit-btn">Send Message</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Contact;