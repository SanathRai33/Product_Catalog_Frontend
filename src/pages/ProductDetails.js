import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Leaf,
  Package,
  ArrowLeft,
  ShoppingBag,
  FlaskConical,
  AlertCircle,
} from "lucide-react";
import "./ProductDetails.css";

const ProductDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const productName = location.state ? location.state.productName : null;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (productName) {
      const fetchProducts = async () => {
        try {
          const response = await fetch("http://localhost:8080/api/products");

          if (!response.ok) {
            throw new Error("Failed to fetch products");
          }

          const data = await response.json();
          const foundProduct = data.find((item) => item.name === productName);

          if (foundProduct) {
            setProduct(foundProduct);
          } else {
            setError("Product not found");
          }

          setLoading(false);
        } catch (err) {
          setError(err.message);
          setLoading(false);
        }
      };

      fetchProducts();
    } else {
      setError("Product not specified");
      setLoading(false);
    }
  }, [productName]);

  if (loading) {
    return (
      <div className="product-state">
        <div className="loading-leaf">
          <Leaf size={32} />
        </div>
        <h2>Preparing Product Details</h2>
        <p>Discover the goodness of nature...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-state error-state">
        <AlertCircle size={42} />
        <h2>{error}</h2>
        <p>We couldn't find the product information.</p>
        <button onClick={() => navigate("/products")}>
          <ArrowLeft size={17} /> Back to Products
        </button>
      </div>
    );
  }

  return (
    <main className="product-details-page">
      <div className="product-breadcrumb">
        <button onClick={() => navigate("/products")}>
          <ArrowLeft size={17} />
          Back to Products
        </button>
        <span> / </span>
        <span>Product Details</span>
      </div>

      <section className="product-details-card">
        <div className="product-image-section">
          <div className="botanical-label">
            <Leaf size={15} />
            Natural Wellness
          </div>

          <div className="product-image-wrapper">
            <img src={product.photo} alt={product.name} className="detail-img" />
          </div>

          <div className="image-caption">
            <Leaf size={16} />
            <span>Inspired by Nature, Made with Care</span>
          </div>
        </div>

        <div className="product-info-section">
          <span className="product-category">
            <Leaf size={15} />
            HERBAL COLLECTION
          </span>

          <h1>{product.name}</h1>

          <p className="product-tagline">
            Nature's goodness, thoughtfully brought to you.
          </p>

          <div className="product-price">
            <span>Our Price</span>
            <strong>₹{product.price}</strong>
          </div>

          <div className="product-meta">
            <div className="meta-item">
              <div className="meta-icon">
                <Package size={20} />
              </div>
              <div>
                <span>Available Quantity</span>
                <strong>{product.quantity} Units</strong>
              </div>
            </div>

            <div className="meta-item">
              <div className="meta-icon">
                <FlaskConical size={20} />
              </div>
              <div>
                <span>Product Type</span>
                <strong>Herbal Product</strong>
              </div>
            </div>
          </div>

          <div className="product-description">
            <h3>
              <Leaf size={18} />
              About This Product
            </h3>
            <p>{product.description}</p>
          </div>

          <div className="product-ingredients">
            <h3>
              <FlaskConical size={18} />
              Ingredients
            </h3>
            <p>{product.ingredients}</p>
          </div>

          <div className="product-trust">
            <Leaf size={19} />
            <span>Embrace Natural Wellness with Hardik Herbals</span>
          </div>
        </div>
      </section>

      <section className="product-bottom-note">
        <Leaf size={20} />
        <p>Nature-inspired products for your everyday wellness.</p>
        <ShoppingBag size={20} />
      </section>
    </main>
  );
};

export default ProductDetails;
