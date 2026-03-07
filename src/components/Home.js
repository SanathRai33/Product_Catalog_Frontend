import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import doorstep from './images/doorstep.png';
import herbal from './images/herbal.png';
import savings from './images/savings.png';
import jeera from './images/Jeera.png';
import soap from './images/soap.png';
import log from './images/log.png';
import imag from './images/imag.png';
import imag1 from './images/imag1.png';
import imag2 from './images/imag2.png';
import sp from './images/sp.png';
import sp1 from './images/sp1.png';
import sp2 from './images/sp2.png';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons'; // Email and Phone Icons
import { faXTwitter, faInstagram, faFacebook } from '@fortawesome/free-brands-svg-icons'; // Social Icons

const Productcatalog = () => {
    const navigate = useNavigate(); 
    const images = [imag, imag1, imag2];
    const soaps = [sp, sp1, sp2];
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % images.length);
        }, 3000); 
        return () => clearInterval(interval);
    }, [images.length]);

    const handleClick = () => {
        navigate('/User'); 
    };
    
    return (
        <div className="product-catalog1">
            <header className="header1">
            <img src={log} alt="log" style={{ width: '80px', height: 'auto' }} />
                <div className="logo">HARIDIK HERBAL</div>
            </header>

            <section className="hero1">
                <p>Satvam! Herbal delight to your inner and outer body! Buy NOW and SAVE 20%.</p>
            </section>

            <section className="hero2">
                <div className="slideshow-container">
                    {images.map((image, index) => (
                        <div
                            className="mySlides fade"
                            key={index}
                            style={{ display: index === currentSlide ? 'block' : 'none' }}
                        >
                            <img src={image} alt={`Slide ${index + 1}`} onClick={handleClick}/>
                        </div>
                    ))}
                </div>
                <br />
                <div style={{ textAlign: "center" }}>
                    {images.map((_, index) => (
                        <span
                            key={index}
                            className={`dot ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                        ></span>
                    ))}
                </div>
            </section>

            <section className="features1">
                <div className="feature-item1">
                    <img src={doorstep} alt="Door Step Delivery" onClick={handleClick} />
                    <p>Door Step Delivery Within 5KM, Only Rs 500</p>
                </div>
                <div className="feature-item1">
                    <img src={herbal} alt="Herbal Products" onClick={handleClick}/>
                    <p>Herbal Products 100% Guarantee</p>
                </div>
                <div className="feature-item1">
                    <img src={savings} alt="Happy Savings" onClick={handleClick} />
                    <p>Happy Savings At Lowest Price</p>
                </div>
            </section>

            <section>
                <div className='band'>
                </div>
            </section>

            <section className="hero2">
                <div className="slideshow-container">
                    {soaps.map((image, index) => (
                        <div
                            className="mySlides fade"
                            key={index}
                            style={{ display: index === currentSlide ? 'block' : 'none' }}>
                            <img src={image} alt={`Slide ${index + 1}`} onClick={handleClick}/>
                        </div>
                    ))}
                </div>
                <br />
                <div style={{ textAlign: "center" }}>
                    {soaps.map((_, index) => (
                        <span
                            key={index}
                            className={`dot ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                        ></span>
                    ))}
                </div>
            </section>

            <section className="products1">
                <p>You can get our Herbal goodies delivered at your doorstep!</p>
                <button className="btn-products1" onClick={handleClick}>PRODUCTS</button>

                <div className="product-list1">
                    <div className="product-item1">
                        <img src={jeera} alt="Jeera" onClick={handleClick}/>
                        <p><strong>Herbal Extracts</strong></p>
                        <p>JEERA plus other herbal extracts 500ml</p>
                        <p><strong>₹155.00</strong></p>
                    </div>
                    <div className="product-item1">
                        <img src={soap} alt="Soap" onClick={handleClick}/>
                        <p><strong>Soap</strong></p>
                        <p>Satvam Herbal Bathing Bar - COCOBECA Individual 75gm</p>
                        <p><strong>₹45.00</strong></p>
                    </div>
                </div>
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
}

export default Productcatalog;
