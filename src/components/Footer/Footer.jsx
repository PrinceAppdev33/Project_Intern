import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="newsletter-section">
        <h2 className="newsletter-title">
          <svg className="squiggle-top" viewBox="0 0 100 50" preserveAspectRatio="none">
             <path d="M0,25 Q25,0 50,25 T100,25" stroke="var(--color-coral)" strokeWidth="3" fill="none" />
             <path d="M0,45 Q25,20 50,45 T100,45" stroke="var(--color-coral)" strokeWidth="3" fill="none" />
          </svg>
          <br />
          Subscribe to<br />our newsletter
        </h2>
        <p className="newsletter-desc">
          To make your stay special and even more memorable
        </p>
        <button className="subscribe-btn">Subscribe Now</button>
        <div className="shape-purple-half-circle"></div>
      </div>

      <div className="footer-links-container container">
        <div className="footer-column">
          <h4 className="footer-col-title">Company</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h4 className="footer-col-title highlight-mint-bg">Legal Policies</h4>
          <ul>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#rights">Rights</a></li>
            <li><a href="#accessibility">Accessibility</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h4 className="footer-col-title">Follow Us</h4>
          <ul>
            <li><a href="#instagram">Instagram</a></li>
            <li><a href="#linkedin">LinkedIn</a></li>
            <li><a href="#youtube">Youtube</a></li>
            <li><a href="#twitter">Twitter</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h4 className="footer-col-title">Terms & Policies</h4>
          <ul className="contact-info">
            <li>12/14/4 Palmdale, RD1<br/>(047th rgt), St 45587</li>
            <li>023 45678900</li>
            <li>info@elementum.com</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>©2023 Elementum, All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
