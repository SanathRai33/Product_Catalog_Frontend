
import React from "react";
import { useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import {
  faXTwitter,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

import "./Footer.css";
import log from "../assets/images/log.png";

const Footer = () => {
  const location = useLocation();

  const currentPath = location.pathname.toLowerCase();

  const isBrownFooter =
    currentPath === "/home" || currentPath === "/about";

  return (
    <footer
      className={`site-footer ${
        isBrownFooter ? "site-footer-brown" : ""
      }`}
    >
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <img src={log} alt="Hardik Herbals logo" />
          <h3>HARDIK HERBALS</h3>
          <p>Herbal Products for Beauty and Immunity</p>
        </div>

        <div className="site-footer-contact">
          <h3>Get In Touch</h3>

          <p>
            <FontAwesomeIcon icon={faLocationDot} />
            Mudrale, Kedila Post & Village, Bantwal Taluk, D.K., Karnataka
            574220
          </p>

          <a href="mailto:satvamherbals@gmail.com">
            <FontAwesomeIcon icon={faEnvelope} />
            satvamherbals@gmail.com
          </a>

          <a href="tel:+918792127459">
            <FontAwesomeIcon icon={faPhone} />
            +91 87921 27459
          </a>
        </div>

        <div className="site-footer-social">
          <h3>Follow Our Journey</h3>
          <p>Stay connected with Hardik Herbals.</p>

          <div className="site-social-icons">
            <a
              href="https://x.com/SatvamHerbals"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              <FontAwesomeIcon icon={faXTwitter} />
            </a>

            <a
              href="https://instagram.com/satvamherbals"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>

            <a
              href="https://facebook.com/SatvamHerbals"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FontAwesomeIcon icon={faFacebook} />
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <p>
          © {new Date().getFullYear()} Hardik Herbals. All rights reserved.
        </p>
        <p>Rooted in Nature. Made with Care.</p>
      </div>
    </footer>
  );
};

export default Footer;
