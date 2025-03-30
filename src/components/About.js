import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons'; // Email and Phone Icons
import { faXTwitter, faInstagram, faFacebook } from '@fortawesome/free-brands-svg-icons'; // Social Icons
import './About.css';
import satvam from "./images/sg.png";
import sg from "./images/satvan.png";
import log from './images/log.png';

const AboutUs = () => {
  const navigate = useNavigate(); // Initialize useNavigate

  const handleStartShopping = () => {
    navigate('/user'); // Navigate to Products page
  };

  return (
    <div className="about-us">
      <section className="products-section">
        <p>Explore our range of eco-friendly and herbal products.</p>
      </section>
      <section className="description-section">
        <img src={satvam} alt="Satvam Water Bottles" className="hero-image" />
        <h2>Welcome to Satvam: Your Gateway to Nature's Purity</h2>
        <p>
          At Satvam, we believe in the power of nature to rejuvenate and restore. Our flagship product, the Satvam Water Bottle, is more than just a container—it's a promise of purity and health. Nestled among lush green foliage, our bottles symbolize our commitment to sustainability and natural wellness.
        </p>
        <h3>Why Choose Satvam?</h3>
        <ul>
          <strong>Ayurvedic Purified Water:</strong> Our water undergoes a unique purification process inspired by ancient Ayurvedic practices, ensuring you get the best of nature in every sip.<br/>
          <strong>Eco-Friendly Packaging:</strong> Our bottles are designed with the environment in mind, made from sustainable materials that reduce your carbon footprint.<br/>
          <strong>Health Benefits:</strong> Infused with natural minerals, Satvam water helps restore vitality and balance to your body.<br/>
        </ul>
        <h3>Join the Satvam Family</h3>
        <p>
          Explore our range of herbal products and discover the difference that nature's touch can make. Whether you're looking to hydrate, detoxify, or simply enjoy a refreshing drink, Satvam has something for everyone.
        </p>
        <h3>Start Your Journey Today</h3>
        <p>
          Ready to experience the purity of Satvam? Click the button below to start shopping and bring home the essence of nature.
        </p>
      </section>
      <section className="hero-section">
        <h1>We Are Your Favourite Store</h1>
        <img src={sg} alt="Herbal Products" className="products-image" />
        <p>Herbal Products</p>
        <button className="cta-button" onClick={handleStartShopping}>Start Shopping</button>
      </section>
      <footer className="footer1">
                <p>Hardik Herbals<br />
                    Address: Mudrale, Kedila Post & Village, Bantwal Taluk, D.K.<br />
                    Karnataka 574220
                </p>
                <div className="footer-logo1">
                    <img src={log} alt="log" />
                    <p>Herbal Products for Beauty and Immunity</p>
                </div>
                <section className="social-section">
          <p>Contact Us:</p>
          <div className="social-icons">
            <a href="mailto:satvamherbals@gmail.com" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faEnvelope} /> 
            </a>
            <a href="tel:+91 87921 27459" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faPhone} /> +91 87921 27459
            </a>
            <a href="https://x.com/SatvamHerbals" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faXTwitter} /> 
            </a>
            <a href="https://instagram.com/satvamherbals" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faInstagram} /> 
            </a>
            <a href="https://facebook.com/satvamherbals" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faFacebook} />
            </a>
          </div>
        </section>
            </footer>
    </div>
  );
};

export default AboutUs;
