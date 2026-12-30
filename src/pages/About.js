import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLeaf,
  faArrowRight,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import {
  faXTwitter,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

import "./About.css";
import sg from "../assets/images/satvan.png";
import log from "../assets/images/log.png";
import nat from "../assets/images/nat.jpeg";
import nat1 from "../assets/images/nat1.jpeg";
import nat2 from "../assets/images/nat2.jpeg";
import nat3 from "../assets/images/nat3.jpeg";

const AboutUs = () => {
  const navigate = useNavigate();

  const nature = [nat, nat1, nat2, nat3];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % nature.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [nature.length]);

  const handleStartShopping = () => {
    navigate("/products");
  };

  return (
    <main className="about-us">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            <FontAwesomeIcon icon={faLeaf} />
            ROOTED IN NATURE, MADE FOR YOU
          </span>

          <h1>
            Nature's Goodness,
            <span> Your Everyday Wellness.</span>
          </h1>

          <p>
            Discover the goodness of traditional herbal wisdom combined with
            modern processes. At Hardik Herbals, we believe that nature has
            something beautiful to offer for everyone's well-being.
          </p>

          <button
            className="about-primary-button"
            onClick={handleStartShopping}
          >
            Explore Our Products
            <FontAwesomeIcon icon={faArrowRight} />
          </button>

          <div className="about-hero-note">
            <span className="about-note-line"></span>
            Inspired by nature. Created with care.
          </div>
        </div>

        <div className="about-hero-image">
          <img src={sg} alt="Hardik Herbals products" />
          <div className="about-image-caption">
            <FontAwesomeIcon icon={faLeaf} />
            <span>Purely Inspired by Nature</span>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="about-section-heading">
          <span>OUR STORY</span>
          <h2>Where Tradition Meets Wellness</h2>
          <p>
            A journey inspired by nature, traditional knowledge and the desire
            to make everyday wellness accessible.
          </p>
        </div>

        <div className="about-story-grid">
          <div className="about-story-card">
            <div className="about-story-icon">
              <FontAwesomeIcon icon={faLeaf} />
            </div>
            <h3>Inspired by Nature</h3>
            <p>
              We explore the richness of natural herbs and traditional knowledge
              to bring nature-inspired products into everyday life.
            </p>
          </div>

          <div className="about-story-card featured">
            <div className="about-story-icon">
              <FontAwesomeIcon icon={faLeaf} />
            </div>
            <h3>Traditional Wisdom</h3>
            <p>
              Inspired by the ancient wisdom of Ayurveda, we value the
              traditional understanding of natural ingredients and their uses.
            </p>
          </div>

          <div className="about-story-card">
            <div className="about-story-icon">
              <FontAwesomeIcon icon={faLeaf} />
            </div>
            <h3>Modern Processes</h3>
            <p>
              We combine traditional inspiration with modern processing and
              packaging approaches to create convenient herbal products.
            </p>
          </div>
        </div>
      </section>

      <section className="about-philosophy">
        <div className="about-philosophy-image">
          <img src={sg} alt="Herbal wellness products" />
        </div>

        <div className="about-philosophy-content">
          <span>OUR PHILOSOPHY</span>
          <h2>Wellness Begins With What Nature Gives Us.</h2>

          <p>
            "Pāniyam praninām pränaha" — Water bestows the vitality of life.
          </p>

          <p>
            Water is essential to life, and every system in the human body
            depends on it. Inspired by this understanding, Hardik Herbals
            explores herbal infusions and refreshing beverages rooted in
            traditional knowledge.
          </p>

          <p>
            Our vision is to bring together the richness of nature, the wisdom
            of Ayurveda and modern processing techniques to create products that
            fit into everyday life.
          </p>

          <button className="about-text-button" onClick={handleStartShopping}>
            Discover Our Collection
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>
      </section>

      <section className="about-showcase">
        <div className="about-section-heading">
          <span>THE NATURAL EXPERIENCE</span>
          <h2>A Glimpse Into Our World</h2>
          <p>Discover the inspiration behind our herbal journey.</p>
        </div>

        <div className="about-carousel">
          <img
            src={nature[currentSlide]}
            alt={`Hardik Herbals showcase ${currentSlide + 1}`}
            onClick={handleStartShopping}
          />

          <div className="about-carousel-overlay">
            <span>HARDIK HERBALS</span>
            <h3>Inspired by Nature</h3>
            <button onClick={handleStartShopping}>
              Explore Products <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>

          <div className="about-carousel-dots">
            {nature.map((_, index) => (
              <button
                key={index}
                className={currentSlide === index ? "active" : ""}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Show image ${index + 1}`}
                aria-current={currentSlide === index ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <FontAwesomeIcon icon={faLeaf} />
        <span>YOUR JOURNEY TO NATURAL WELLNESS</span>
        <h2>Bring Nature Closer to Your Everyday Life.</h2>
        <p>
          Explore our collection and discover products inspired by the goodness
          of nature.
        </p>

        <button className="about-cta-button" onClick={handleStartShopping}>
          Start Shopping
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </section>
      
    </main>
  );
};

export default AboutUs;
