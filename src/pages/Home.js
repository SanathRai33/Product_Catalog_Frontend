import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

import doorstep from "../assets/images/doorstep.png";
import herbal from "../assets/images/herbal.png";
import savings from "../assets/images/savings.png";
import jeera from "../assets/images/Jeera.png";
import soap from "../assets/images/soap.png";
import log from "../assets/images/log.png";
import imag from "../assets/images/imag.png";
import imag1 from "../assets/images/imag1.png";
import imag2 from "../assets/images/imag2.png";
import sp from "../assets/images/sp.png";
import sp1 from "../assets/images/sp1.png";
import sp2 from "../assets/images/sp2.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faChevronLeft,
  faChevronRight,
  faLeaf,
  faLocationDot,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

import {
  faXTwitter,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

const heroImages = [imag, imag1, imag2];
const soapImages = [sp, sp1, sp2];

const features = [
  {
    image: doorstep,
    title: "Doorstep Delivery",
    description: "Convenient delivery within 5 km. ₹500.",
  },
  {
    image: herbal,
    title: "Herbal Products",
    description: "Explore our range of herbal products.",
  },
  {
    image: savings,
    title: "Great Value",
    description: "Enjoy thoughtful products at affordable prices.",
  },
];

const ImageCarousel = ({ images, label, onSelect }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((current) => (current + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  const showPrevious = () => {
    setCurrentSlide((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setCurrentSlide((current) => (current + 1) % images.length);
  };

  return (
    <div className="home-carousel" aria-label={label}>
      <div className="carousel-image-wrap">
        {images.map((image, index) => (
          <button
            type="button"
            className={`carousel-slide ${
              index === currentSlide ? "is-active" : ""
            }`}
            key={`${label}-${index}`}
            onClick={onSelect}
            aria-label={`Explore products from slide ${index + 1}`}
            tabIndex={index === currentSlide ? 0 : -1}
          >
            <img src={image} alt={`${label} ${index + 1}`} />
          </button>
        ))}

        <button
          type="button"
          className="carousel-arrow carousel-arrow-left"
          onClick={showPrevious}
          aria-label="Previous slide"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        <button
          type="button"
          className="carousel-arrow carousel-arrow-right"
          onClick={showNext}
          aria-label="Next slide"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>

        <div className="carousel-indicators">
          {images.map((_, index) => (
            <button
              type="button"
              key={index}
              className={`carousel-dot ${
                index === currentSlide ? "active" : ""
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const Productcatalog = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/products");
  };

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-content">
          <span className="eyebrow">
            <FontAwesomeIcon icon={faLeaf} />
            ROOTED IN NATURE
          </span>

          <h1>
            Bring the goodness
            <span> of nature into your life.</span>
          </h1>

          <p>
            Discover herbal delights for your everyday wellness and personal
            care, thoughtfully brought to you by Hardik Herbals.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="home-primary-btn"
              onClick={handleClick}
            >
              Explore Products
              <FontAwesomeIcon icon={faArrowRight} />
            </button>

            <span className="hero-offer">
              Enjoy 20% savings on your purchase
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img src="https://hardikherbals.com/wp-content/uploads/2026/10/Satvam-Hardik-Herbals-Logo-1-400x186.png" alt="Hardik Herbals products" />
          </div>
          <div className="hero-floating-note">
            <FontAwesomeIcon icon={faLeaf} />
            <span>Nature's goodness, every day</span>
          </div>
          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />
        </div>
      </section>

      <section className="home-showcase section-container">
        <div className="section-heading">
          <span className="eyebrow">DISCOVER OUR COLLECTION</span>
          <h2>A little closer to nature</h2>
          <p>
            Explore our collection and find something special for your everyday
            routine.
          </p>
        </div>

        <ImageCarousel
          images={heroImages}
          label="Featured herbal products"
          onSelect={handleClick}
        />
      </section>

      <section className="home-features">
        <div className="section-container">
          <div className="section-heading">
            <span className="eyebrow">THE HARDIK HERBALS EXPERIENCE</span>
            <h2>Why explore with us?</h2>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <button
                type="button"
                className="feature-card"
                key={feature.title}
                onClick={handleClick}
              >
                <span className="feature-image">
                  <img src={feature.image} alt="" />
                </span>
                <span className="feature-title">{feature.title}</span>
                <span className="feature-description">
                  {feature.description}
                </span>
                <span className="feature-link">
                  Explore
                  <FontAwesomeIcon icon={faArrowRight} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="home-brand-banner">
        <div className="brand-banner-content">
          <span className="eyebrow">A NATURAL WAY OF LIVING</span>
          <h2>Simple choices. Natural goodness.</h2>
          <p>Make room for herbal goodness in your everyday life.</p>
          <button type="button" className="banner-btn" onClick={handleClick}>
            Discover More
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>
      </section>

      <section className="home-soap-showcase section-container">
        <div className="section-heading">
          <span className="eyebrow">PERSONAL CARE</span>
          <h2>Everyday care, inspired by nature</h2>
          <p>Take a look at our herbal bathing and personal-care range.</p>
        </div>

        <ImageCarousel
          images={soapImages}
          label="Herbal bathing products"
          onSelect={handleClick}
        />
      </section>

      <section className="home-products">
        <div className="section-container">
          <div className="products-heading">
            <div className="section-heading">
              <span className="eyebrow">A FEW CUSTOMER FAVOURITES</span>
              <h2>Explore our products</h2>
              <p>
                Discover selected products from the Hardik Herbals collection.
              </p>
            </div>

            <button
              type="button"
              className="text-link-btn"
              onClick={handleClick}
            >
              View All Products
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>

          <div className="product-grid">
            <article className="home-product-card">
              <button
                type="button"
                className="product-image"
                onClick={handleClick}
                aria-label="View Jeera herbal extracts"
              >
                <img src={jeera} alt="Jeera herbal extracts" />
              </button>

              <div className="product-details">
                <span className="product-category">HERBAL EXTRACTS</span>
                <h3>Jeera Plus Herbal Extracts</h3>
                <p>Jeera plus other herbal extracts · 500 ml</p>
                <div className="product-bottom">
                  <strong>₹155.00</strong>
                  <button
                    type="button"
                    onClick={handleClick}
                    aria-label="View Jeera product"
                  >
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                </div>
              </div>
            </article>

            <article className="home-product-card">
              <button
                type="button"
                className="product-image"
                onClick={handleClick}
                aria-label="View Satvam herbal bathing bar"
              >
                <img src={soap} alt="Satvam herbal bathing bar" />
              </button>

              <div className="product-details">
                <span className="product-category">PERSONAL CARE</span>
                <h3>Satvam Herbal Bathing Bar</h3>
                <p>COCOBECA individual bathing bar · 75 gm</p>
                <div className="product-bottom">
                  <strong>₹45.00</strong>
                  <button
                    type="button"
                    onClick={handleClick}
                    aria-label="View soap product"
                  >
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                </div>
              </div>
            </article>
          </div>

          <div className="products-bottom-action">
            <button
              type="button"
              className="home-primary-btn"
              onClick={handleClick}
            >
              Browse All Products
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div>
          <span className="eyebrow">YOUR NATURAL JOURNEY STARTS HERE</span>
          <h2>Ready to explore herbal goodness?</h2>
          <p>Find products for your everyday lifestyle.</p>
        </div>

        <button type="button" className="home-cta-btn" onClick={handleClick}>
          Shop Now
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </section>
    </main>
  );
};

export default Productcatalog;
