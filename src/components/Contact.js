import React from 'react';
//import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { faXTwitter, faInstagram, faFacebook } from '@fortawesome/free-brands-svg-icons'; // Social Icons
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faLocationDot, faEnvelope } from '@fortawesome/free-solid-svg-icons'; // Import the phone icon
import './Contact.css';
import log from './images/log.png';


const Contact = () => {

  return (
    <div>
    <div className="Contact">
      <section className="top">
        <p className='txt'>Get in Touch</p>
        <p className='img'></p>

      </section>
      <section className='bottom'>
        <div className='box con'>
            <p className='icon phone'><FontAwesomeIcon icon={faPhone} /></p>
            <p className='dtl'>+91 8792127459</p>
        </div>
        <div className='box eml'>
            <p className='icon add'><FontAwesomeIcon icon={faLocationDot} /></p>
            <p className='dtl'>info@hardikherbals.com</p>
            <p className='dtl'>satvamherbals@gmail.com</p>
        </div>
        <div className='box loc'>
            <p className='icon com'><FontAwesomeIcon icon={faEnvelope} /></p>
            <p className='dtl'>Hardik Herbals</p>
            <p className='dtl'>Mudaraje, Kedila Post & Village</p>
            <p className='dtl'>Bantwala Taluk -D,K, Karnataka</p>
        </div>
      </section>
      </div>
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

export default Contact;
