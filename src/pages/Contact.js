import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faLocationDot,
  faEnvelope,
  faArrowRight,
  faLeaf,
} from "@fortawesome/free-solid-svg-icons";
import {
  faXTwitter,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

import "./Contact.css";
import log from "../assets/images/log.png";

const Contact = () => {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            <FontAwesomeIcon icon={faLeaf} />
            WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h1>
            Let's Connect,
            <span> Naturally.</span>
          </h1>

          <p>
            Have questions about our herbal products? Want to know more about
            Hardik Herbals? We're always happy to connect with you.
          </p>

          <a
            href="mailto:satvamherbals@gmail.com"
            className="contact-hero-button"
          >
            Get in Touch
            <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>

        <div className="contact-hero-decoration">
          <div className="contact-leaf-circle">
            <FontAwesomeIcon icon={faLeaf} />
          </div>
          <span>Nature • Wellness • Care</span>
        </div>
      </section>

      <section className="contact-information">
        <div className="contact-section-heading">
          <span>CONTACT INFORMATION</span>
          <h2>We're Here for You</h2>
          <p>Reach out to us through any of the following channels.</p>
        </div>

        <div className="contact-cards">
          <a href="tel:+918792127459" className="contact-card">
            <div className="contact-card-icon">
              <FontAwesomeIcon icon={faPhone} />
            </div>

            <span className="contact-card-label">CALL US</span>
            <h3>Let's Talk</h3>
            <p>+91 87921 27459</p>

            <span className="contact-card-action">
              Call Now <FontAwesomeIcon icon={faArrowRight} />
            </span>
          </a>

          {/* Email */}
          <div className="contact-card">
            <div className="contact-card-icon">
              <FontAwesomeIcon icon={faEnvelope} />
            </div>

            <span className="contact-card-label">EMAIL US</span>
            <h3>Write to Us</h3>

            <a href="mailto:info@hardikherbals.com" className="contact-email">
              info@hardikherbals.com
            </a>

            <a href="mailto:satvamherbals@gmail.com" className="contact-email">
              satvamherbals@gmail.com
            </a>

            <a
              href="mailto:satvamherbals@gmail.com"
              className="contact-card-action"
            >
              Send Email <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Mudrale%2C+Kedila%2C+Bantwal%2C+Karnataka+574220"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="contact-card-icon">
              <FontAwesomeIcon icon={faLocationDot} />
            </div>

            <span className="contact-card-label">FIND US</span>
            <h3>Our Location</h3>

            <p>
              Mudrale, Kedila Post & Village, Bantwal Taluk, D.K., Karnataka
              574220
            </p>

            <span className="contact-card-action">
              Get Directions <FontAwesomeIcon icon={faArrowRight} />
            </span>
          </a>
        </div>
      </section>

      <section className="contact-brand-section">
        <div className="contact-brand-content">
          <span>HARDIK HERBALS</span>
          <h2>Rooted in Nature. Connected with You.</h2>
          <p>
            We believe in the goodness of nature and the importance of staying
            connected with the people who make our journey meaningful.
          </p>
        </div>

        <div className="contact-brand-logo">
          <img src={log} alt="Hardik Herbals logo" />
          <h3>HARDIK HERBALS</h3>
          <p>Herbal Products for Beauty and Immunity</p>
        </div>
      </section>

      <section className="contact-social-section">
        <span>STAY CONNECTED</span>
        <h2>Follow Our Journey</h2>
        <p>
          Connect with Hardik Herbals on social media and stay updated with our
          journey.
        </p>

        <div className="contact-social-icons">
          <a
            href="https://x.com/SatvamHerbals"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on X"
          >
            <FontAwesomeIcon icon={faXTwitter} />
          </a>

          <a
            href="https://instagram.com/satvamherbals"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on Instagram"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>

          <a
            href="https://facebook.com/SatvamHerbals"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on Facebook"
          >
            <FontAwesomeIcon icon={faFacebook} />
          </a>
        </div>
      </section>
      
    </main>
  );
};

export default Contact;
