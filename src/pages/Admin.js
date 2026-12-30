import React, { useMemo, useState } from "react";
import { UseAuth } from "../contexts/AuthContext";
import { useProductContext } from "../contexts/ProductContext";
import { useNavigate, Outlet } from "react-router-dom";
import FormNav from "../components/FormNav";
import log from "../assets/images/log.png";
import "./Admin.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLeaf,
  faBoxOpen,
  faSearch,
  faPen,
  faTrash,
  faTimes,
  faCheck,
  faExclamationTriangle,
} from "@fortawesome/free-solid-svg-icons";

const Admin = () => {
  const nav = useNavigate();
  const auth = UseAuth();
  const productContext = useProductContext();

  const products = productContext.products;

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deleteProduct, setDeleteProduct] = useState(null);

  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);

  const [updatedName, setUpdatedName] = useState("");
  const [updatedPrice, setUpdatedPrice] = useState("");

  const getProductName = (product) =>
    product?.Name || product?.name || "Unnamed Product";

  const getProductPrice = (product) =>
    product?.Price ?? product?.price ?? "Not available";

  const getProductImage = (product) =>
    product?.photo ||
    product?.image ||
    product?.Image ||
    product?.img ||
    product?.Img ||
    product?.imageUrl ||
    product?.ImageUrl ||
    null;

  const getProductDescription = (product) =>
    product?.description ||
    product?.Description ||
    product?.details ||
    product?.Details ||
    "No product description available.";

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      getProductName(product).toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [products, searchTerm]);

  const openUpdateForm = (product) => {
    setSelectedProduct(product);
    setUpdatedName(getProductName(product));
    setUpdatedPrice(
      getProductPrice(product) === "Not available"
        ? ""
        : String(getProductPrice(product)),
    );
    setShowUpdateForm(true);
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!selectedProduct) return;

    if (!updatedName.trim() || updatedPrice === "") {
      alert("Please enter both product name and price.");
      return;
    }

    if (Number(updatedPrice) < 0 || Number.isNaN(Number(updatedPrice))) {
      alert("Please enter a valid product price.");
      return;
    }

    const updatedProduct = {
      ...selectedProduct,
      Name: updatedName.trim(),
      name: updatedName.trim(),
      Price: updatedPrice,
      price: updatedPrice,
    };

    productContext.updateProduct(updatedProduct);

    setShowUpdateForm(false);
    setSelectedProduct(null);
    alert("Product updated successfully.");
  };

  const handleDelete = async () => {
    if (!deleteProduct) return;

    const productId = deleteProduct._id || deleteProduct.id;

    if (!productId) {
      alert("Product ID not found.");
      return;
    }

    try {
      await productContext.deleteProduct(productId);
      setDeleteProduct(null);
      alert("Product deleted successfully.");
    } catch (error) {
      alert(`Failed to delete product: ${error.message}`);
    }
  };

  const handleLogout = () => {
    auth.Logout((logout) => {
      if (!logout) {
        alert("Logged out successfully.");
        nav("/", { replace: true });
      } else {
        alert("There was a problem. Couldn't log out.");
      }
    });
  };

  return (
    <div className="admin-page">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-brand">
          <img src={log} alt="Hardik Herbals logo" />
          <div>
            <h2>HARDIK HERBALS</h2>
            <span>Nature's Goodness</span>
          </div>
        </div>

        <button
          className="admin-logout-btn"
          onClick={() => setShowLogoutConfirmation(true)}
        >
          Logout
        </button>
      </header>

      {/* Dashboard Heading */}
      <main className="admin-main">
        <section className="admin-welcome">
          <div>
            <span className="admin-eyebrow">
              <FontAwesomeIcon icon={faLeaf} /> ADMINISTRATION
            </span>

            <h1>Product Management</h1>

            <p>
              Manage your products, update prices, and keep your store
              information organized.
            </p>
          </div>

          <div className="admin-stats">
            <div className="admin-stat-icon">
              <FontAwesomeIcon icon={faBoxOpen} />
            </div>
            <div>
              <span>Total Products</span>
              <strong>{products.length}</strong>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className="admin-navigation">
          <FormNav />
          <Outlet />
        </section>

        {/* Product Management */}
        <section className="admin-products-section">
          <div className="admin-section-heading">
            <div>
              <h2>Your Products</h2>
              <p>Review product details before editing or deleting.</p>
            </div>

            <div className="admin-search">
              <FontAwesomeIcon icon={faSearch} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  <FontAwesomeIcon icon={faTimes} />
                </button>
              )}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="admin-product-grid">
              {filteredProducts.map((product, index) => {
                const photo = getProductImage(product);

                return (
                  <article
                    className="admin-product-card"
                    key={product._id || product.id || index}
                  >
                    <div className="admin-product-image">
                      {photo ? (
                        <img src={photo} alt={getProductName(product)} />
                      ) : (
                        <div className="admin-image-placeholder">
                          <FontAwesomeIcon icon={faLeaf} />
                          <span>Hardik Herbals</span>
                        </div>
                      )}
                    </div>

                    <div className="admin-product-content">
                      <span className="admin-product-label">
                        PRODUCT #{index + 1}
                      </span>

                      <h3>{getProductName(product)}</h3>

                      <p className="admin-product-description">
                        {getProductDescription(product)}
                      </p>

                      <div className="admin-product-price">
                        <span>Product Price</span>
                        <strong>
                          {typeof getProductPrice(product) === "number" ||
                          !Number.isNaN(Number(getProductPrice(product)))
                            ? `₹${getProductPrice(product)}`
                            : getProductPrice(product)}
                        </strong>
                      </div>

                      <div className="admin-product-actions">
                        <button
                          className="admin-edit-btn"
                          onClick={() => openUpdateForm(product)}
                        >
                          <FontAwesomeIcon icon={faPen} />
                          Edit
                        </button>

                        <button
                          className="admin-delete-btn"
                          onClick={() => setDeleteProduct(product)}
                        >
                          <FontAwesomeIcon icon={faTrash} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="admin-empty-state">
              <FontAwesomeIcon icon={faBoxOpen} />
              <h3>
                {products.length === 0
                  ? "No Products Yet"
                  : "No Products Found"}
              </h3>
              <p>
                {products.length === 0
                  ? "Your product list is currently empty. Add a product to get started."
                  : "Try searching with a different product name."}
              </p>
              {searchTerm && (
                <button onClick={() => setSearchTerm("")}>Clear Search</button>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Edit Product Modal */}
      {showUpdateForm && (
        <div
          className="admin-modal-overlay"
          onClick={() => setShowUpdateForm(false)}
        >
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-heading">
              <div>
                <span>PRODUCT MANAGEMENT</span>
                <h2>Edit Product</h2>
              </div>

              <button
                className="admin-modal-close"
                onClick={() => setShowUpdateForm(false)}
                aria-label="Close edit form"
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>

            <form onSubmit={handleUpdate}>
              <label htmlFor="updated-product-name">Product Name</label>
              <input
                id="updated-product-name"
                type="text"
                value={updatedName}
                onChange={(e) => setUpdatedName(e.target.value)}
                required
              />

              <label htmlFor="updated-product-price">Product Price (₹)</label>
              <input
                id="updated-product-price"
                type="number"
                min="0"
                step="0.01"
                value={updatedPrice}
                onChange={(e) => setUpdatedPrice(e.target.value)}
                required
              />

              <div className="admin-modal-actions">
                <button type="submit" className="admin-save-btn">
                  <FontAwesomeIcon icon={faCheck} />
                  Save Changes
                </button>

                <button
                  type="button"
                  className="admin-cancel-btn"
                  onClick={() => setShowUpdateForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteProduct && (
        <div
          className="admin-modal-overlay"
          onClick={() => setDeleteProduct(null)}
        >
          <div
            className="admin-modal admin-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-warning-icon">
              <FontAwesomeIcon icon={faExclamationTriangle} />
            </div>

            <h2>Delete This Product?</h2>

            <p>You are about to delete:</p>

            <strong className="admin-confirm-product-name">
              {getProductName(deleteProduct)}
            </strong>

            <p className="admin-delete-warning">
              This action cannot be undone.
            </p>

            <div className="admin-modal-actions">
              <button
                className="admin-delete-confirm-btn"
                onClick={handleDelete}
              >
                Yes, Delete
              </button>

              <button
                className="admin-cancel-btn"
                onClick={() => setDeleteProduct(null)}
              >
                Keep Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirmation && (
        <div
          className="admin-modal-overlay"
          onClick={() => setShowLogoutConfirmation(false)}
        >
          <div
            className="admin-modal admin-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-warning-icon admin-logout-icon">
              <FontAwesomeIcon icon={faLeaf} />
            </div>

            <h2>Leaving So Soon?</h2>
            <p>Are you sure you want to log out of your admin account?</p>

            <div className="admin-modal-actions">
              <button className="admin-save-btn" onClick={handleLogout}>
                Yes, Log Out
              </button>

              <button
                className="admin-cancel-btn"
                onClick={() => setShowLogoutConfirmation(false)}
              >
                Stay Logged In
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
