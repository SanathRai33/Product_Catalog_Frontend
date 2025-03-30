import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import log from './images/log.png';
import './User.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons'; 
import { faXTwitter, faInstagram, faFacebook } from '@fortawesome/free-brands-svg-icons'; 

// Move sortItems outside of the component if it does not rely on component state or props
const sortItems = (productList, order) => {
    if (order === 'asc') {
        return [...productList].sort((a, b) => a.price - b.price);
    } else if (order === 'desc') {
        return [...productList].sort((a, b) => b.price - a.price);
    } else {
        return productList;
    }
};

const User = () => {
    const navigate = useNavigate();
    const [sortOrder, setSortOrder] = useState('none');
    const [dropdownVisible, setDropdownVisible] = useState(false);
    const [productList, setProductList] = useState([]); // Holds the fetched product data
    const [loading, setLoading] = useState(true); // Loading state
    const [error, setError] = useState(null); // Error state

    // Fetch product data from the backend when the component mounts
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/products'); // Replace with your API URL
                if (!response.ok) {
                    throw new Error('Failed to fetch products');
                }
                const data = await response.json();
                setProductList(data); // Set fetched products
                setLoading(false); // Set loading to false once data is fetched
            } catch (error) {
                setError(error.message); // Set error message in case of failure
                setLoading(false); // Set loading to false in case of error
            }
        };

        fetchProducts();
    }, []); // Empty dependency array to run only once on mount

    const handleUserClick = (username) => {
        navigate("/userdetails", { state: { uname: username } });
    };

    // Move sortItems out here to avoid needing it in the dependencies
    const sortedProductList = useMemo(() => sortItems(productList, sortOrder), [productList, sortOrder]);

    const handleDropdownToggle = () => {
        setDropdownVisible(!dropdownVisible);
    };

    const handleSortOrderChange = (order) => {
        setSortOrder(order);
        setDropdownVisible(false);
    };

    if (loading) {
        return <div className="loading">Loading products...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="user-container">
            <header className="header1">
                <img src={log} alt="log" className="logo-img" />
                <div className="logo">HARIDIK HERBAL</div>
            </header>

            <section className="products">
                <p>You can get our Herbal goodies delivered at your doorstep!</p>

                <div className="dropdown">
                    <button className="sort-button" onClick={handleDropdownToggle} aria-label="Sort Products">
                        Sort By
                    </button>
                    {dropdownVisible && (
                        <div className="dropdown-menu">
                            <button onClick={() => handleSortOrderChange('asc')}>Low to High</button>
                            <button onClick={() => handleSortOrderChange('desc')}>High to Low</button>
                        </div>
                    )}
                </div>

                <div className="user-list">
                    {sortedProductList.map((product) => (
                        <div key={product.id} className="user-item">
                            <h2>{product.name}</h2>
                            <img
                                src={product.photo}
                                alt={product.name}
                                onClick={() => handleUserClick(product.name)}
                                className="product-img"
                            />
                            <h3>Price: ₹{product.price}</h3>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="footer1">
                <p>
                    Hardik Herbals<br />
                    Address: Mudrale, Kedila Post & Village, Bantwal Taluk, D.K.<br />
                    Karnataka 574220
                </p>
                <div className="footer-logo1">
                    <img src={log} alt="log" className="logo-img" />
                    <p>Herbal Products for Beauty and Immunity</p>
                </div>
                <section className="social-section">
                    <p>Contact Us:</p>
                    <div className="social-icons">
                        <a href="mailto:satvamherbals@gmail.com" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faEnvelope} /> 
                        </a>
                        <a href="tel:+918792127459" target="_blank" rel="noopener noreferrer">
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

export default User;
