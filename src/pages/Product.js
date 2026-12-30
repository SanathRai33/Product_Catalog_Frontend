
import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faLeaf,
    faArrowRight,
    faSliders
} from '@fortawesome/free-solid-svg-icons';

import log from '../assets/images/log.png';
import './Product.css';

const sortItems = (productList, order) => {
    if (order === 'asc') {
        return [...productList].sort((a, b) => a.price - b.price);
    }

    if (order === 'desc') {
        return [...productList].sort((a, b) => b.price - a.price);
    }

    return productList;
};

const Product = () => {
    const navigate = useNavigate();

    const [sortOrder, setSortOrder] = useState('none');
    const [dropdownVisible, setDropdownVisible] = useState(false);
    const [productList, setProductList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/products');

                if (!response.ok) {
                    throw new Error('Failed to fetch products');
                }

                const data = await response.json();
                setProductList(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleProductClick = (productName) => {
        navigate("/product-details", {
            state: { productName }
        });
    };

    const sortedProductList = useMemo(
        () => sortItems(productList, sortOrder),
        [productList, sortOrder]
    );

    const handleSortOrderChange = (order) => {
        setSortOrder(order);
        setDropdownVisible(false);
    };

    return (
        <div className="product-container">

            {/* Store Header */}
            <header className="store-header">
                <div className="store-brand">
                    <img src={log} alt="Hardik Herbals logo" />
                    <div>
                        <h1>HARIDIK HERBALS</h1>
                        <span>Nature's Goodness, Naturally</span>
                    </div>
                </div>

                <div className="store-header-tagline">
                    <FontAwesomeIcon icon={faLeaf} />
                    Purely Herbal. Naturally Better.
                </div>
            </header>

            {/* Hero Section */}
            <section className="store-hero">
                <div className="hero-content">
                    <span className="hero-eyebrow">
                        <FontAwesomeIcon icon={faLeaf} />
                        THE NATURAL WAY OF LIVING
                    </span>

                    <h2>
                        Discover the Beauty
                        <br />
                        of <span>Nature's Goodness.</span>
                    </h2>

                    <p>
                        Explore our carefully crafted herbal products,
                        made to bring natural goodness into your everyday life.
                    </p>

                    <a href="#products" className="hero-button">
                        Explore Products
                        <FontAwesomeIcon icon={faArrowRight} />
                    </a>
                </div>

                <div className="hero-decoration">
                    <FontAwesomeIcon icon={faLeaf} />
                </div>

                <div className="hero-bottom-note">
                    ROOTED IN NATURE · MADE WITH CARE
                </div>
            </section>

            {/* Benefits */}
            <section className="benefits-section">
                <div className="benefit-item">
                    <div className="benefit-icon">
                        <FontAwesomeIcon icon={faLeaf} />
                    </div>
                    <div>
                        <h3>Natural Goodness</h3>
                        <p>Thoughtfully selected herbal ingredients</p>
                    </div>
                </div>

                <div className="benefit-item">
                    <div className="benefit-icon">
                        <FontAwesomeIcon icon={faSliders} />
                    </div>
                    <div>
                        <h3>Quality Products</h3>
                        <p>Carefully crafted with attention to quality</p>
                    </div>
                </div>

                <div className="benefit-item">
                    <div className="benefit-icon">
                        <FontAwesomeIcon icon={faArrowRight} />
                    </div>
                    <div>
                        <h3>Doorstep Delivery</h3>
                        <p>Convenience delivered to your doorstep</p>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="store-products" id="products">

                <div className="products-heading">
                    <div>
                        <span className="section-eyebrow">
                            OUR COLLECTION
                        </span>

                        <h2>Explore Our Products</h2>

                        <p>
                            Bring home the goodness of natural herbal care.
                        </p>
                    </div>

                    <div className="product-controls">
                        <span className="product-count">
                            {productList.length} Products
                        </span>

                        <div className="sort-wrapper">
                            <button
                                className="sort-trigger"
                                onClick={() => setDropdownVisible(!dropdownVisible)}
                                aria-expanded={dropdownVisible}
                                aria-haspopup="true"
                            >
                                <FontAwesomeIcon icon={faSliders} />
                                Sort By
                            </button>

                            {dropdownVisible && (
                                <div className="sort-options">
                                    <button onClick={() => handleSortOrderChange('none')}>
                                        Default
                                    </button>
                                    <button onClick={() => handleSortOrderChange('asc')}>
                                        Price: Low to High
                                    </button>
                                    <button onClick={() => handleSortOrderChange('desc')}>
                                        Price: High to Low
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="store-status">
                        <div className="loading-spinner"></div>
                        <p>Discovering our herbal collection...</p>
                    </div>
                ) : error ? (
                    <div className="store-status error-state">
                        <FontAwesomeIcon icon={faLeaf} />
                        <h3>Unable to load products</h3>
                        <p>{error}</p>
                    </div>
                ) : sortedProductList.length === 0 ? (
                    <div className="store-status">
                        <FontAwesomeIcon icon={faLeaf} />
                        <h3>No Products Available</h3>
                        <p>Our collection will be available soon.</p>
                    </div>
                ) : (
                    <div className="product-grid">
                        {sortedProductList.map((product) => (
                            <article className="product-card" key={product.id}>

                                <div
                                    className="product-image-wrapper"
                                    onClick={() => handleProductClick(product.name)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            handleProductClick(product.name);
                                        }
                                    }}
                                    aria-label={`View ${product.name} details`}
                                >
                                    <img
                                        src={product.photo}
                                        alt={product.name}
                                        className="product-image"
                                    />

                                    <span className="product-tag">
                                        <FontAwesomeIcon icon={faLeaf} />
                                        Herbal Care
                                    </span>

                                    <div className="product-overlay">
                                        View Details
                                        <FontAwesomeIcon icon={faArrowRight} />
                                    </div>
                                </div>

                                <div className="product-info">
                                    <h3>{product.name}</h3>

                                    <div className="product-card-bottom">
                                        <div>
                                            <span className="price-label">
                                                PRICE
                                            </span>
                                            <p className="product-price">
                                                ₹{product.price}
                                            </p>
                                        </div>

                                        <button
                                            className="product-view-btn"
                                            onClick={() => handleProductClick(product.name)}
                                            aria-label={`View ${product.name}`}
                                        >
                                            <FontAwesomeIcon icon={faArrowRight} />
                                        </button>
                                    </div>
                                </div>

                            </article>
                        ))}
                    </div>
                )}
            </section>

            {/* Natural Message */}
            <section className="natural-banner">
                <FontAwesomeIcon icon={faLeaf} />

                <div>
                    <h2>Let Nature Take Care of You.</h2>
                    <p>
                        Discover a naturally better approach to everyday wellness.
                    </p>
                </div>
            </section>

        </div>
    );
};

export default Product;
