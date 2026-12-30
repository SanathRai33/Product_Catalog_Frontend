
import React, { useRef, useState } from 'react';
import { useProductContext } from '../contexts/ProductContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLeaf,
  faCloudArrowUp,
  faImage,
  faTimes,
  faCheckCircle,
  faBoxOpen
} from '@fortawesome/free-solid-svg-icons';

import './Form.css';

const initialForm = {
  name: '',
  id: '',
  price: '',
  quantity: '',
  description: '',
  ingredients: ''
};

const FormComponent = () => {
  const { addProduct } = useProductContext();

  const [form, setForm] = useState(initialForm);
  const [pic, setPic] = useState(null);
  const [imgurl, setImgurl] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ''
    }));
  };

  const handlePic = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp'
    ];

    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        pic: 'Please upload a JPG, PNG, GIF, or WebP image.'
      }));
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        pic: 'Image size must be less than 5 MB.'
      }));
      e.target.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPic(file);
      setImgurl(reader.result);

      setErrors((prev) => ({
        ...prev,
        pic: ''
      }));
    };

    reader.onerror = () => {
      setErrors((prev) => ({
        ...prev,
        pic: 'Unable to read this image. Please try another file.'
      }));
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setPic(null);
    setImgurl('');

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    setErrors((prev) => ({
      ...prev,
      pic: 'Please upload a product image.'
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'Product name is required.';
    }

    if (!form.id.trim()) {
      newErrors.id = 'Product ID is required.';
    }

    if (form.price === '' || Number(form.price) < 0 || !Number.isFinite(Number(form.price))) {
      newErrors.price = 'Enter a valid product price.';
    }

    if (
      form.quantity === '' ||
      !Number.isInteger(Number(form.quantity)) ||
      Number(form.quantity) < 0
    ) {
      newErrors.quantity = 'Enter a valid whole-number quantity.';
    }

    if (!form.description.trim()) {
      newErrors.description = 'Product description is required.';
    }

    if (!form.ingredients.trim()) {
      newErrors.ingredients = 'Product ingredients are required.';
    }

    if (!pic || !imgurl) {
      newErrors.pic = 'Please upload a product image.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleReset = () => {
    setForm(initialForm);
    setPic(null);
    setImgurl('');
    setErrors({});

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const formdata = {
      id: form.id.trim(),
      name: form.name.trim(),
      photo: imgurl,
      price: Number(form.price),
      quantity: Number(form.quantity),
      description: form.description.trim(),
      ingredients: form.ingredients.trim()
    };

    try {
      setIsSubmitting(true);

      await addProduct(formdata);

      alert('Product added successfully!');
      handleReset();
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Unable to add product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-product-page">

      <div className="add-product-heading">
        <span className="add-product-eyebrow">
          <FontAwesomeIcon icon={faLeaf} />
          PRODUCT MANAGEMENT
        </span>

        <h1>Add New Product</h1>

        <p>
          Add your herbal products with complete details and a product image.
        </p>
      </div>

      <form className="product-form" onSubmit={handleSubmit} noValidate>

        <div className="product-form-section">
          <div className="form-section-heading">
            <div className="form-section-icon">
              <FontAwesomeIcon icon={faBoxOpen} />
            </div>

            <div>
              <h2>Basic Information</h2>
              <p>Enter the essential details of your product.</p>
            </div>
          </div>

          <div className="product-form-grid">

            <div className="form-field">
              <label htmlFor="product-name">
                Product Name <span>*</span>
              </label>

              <input
                id="product-name"
                name="name"
                type="text"
                placeholder="e.g. Satvam Herbal Bathing Bar"
                value={form.name}
                onChange={handleChange}
                className={errors.name ? 'field-error' : ''}
              />

              {errors.name && <small className="form-error">{errors.name}</small>}
            </div>

            <div className="form-field">
              <label htmlFor="product-id">
                Product ID <span>*</span>
              </label>

              <input
                id="product-id"
                name="id"
                type="text"
                placeholder="e.g. HH001"
                value={form.id}
                onChange={handleChange}
                className={errors.id ? 'field-error' : ''}
              />

              {errors.id && <small className="form-error">{errors.id}</small>}
            </div>

            <div className="form-field">
              <label htmlFor="product-price">
                Product Price (₹) <span>*</span>
              </label>

              <input
                id="product-price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter product price"
                value={form.price}
                onChange={handleChange}
                className={errors.price ? 'field-error' : ''}
              />

              {errors.price && <small className="form-error">{errors.price}</small>}
            </div>

            <div className="form-field">
              <label htmlFor="product-quantity">
                Available Quantity <span>*</span>
              </label>

              <input
                id="product-quantity"
                name="quantity"
                type="number"
                min="0"
                step="1"
                placeholder="Enter available quantity"
                value={form.quantity}
                onChange={handleChange}
                className={errors.quantity ? 'field-error' : ''}
              />

              {errors.quantity && <small className="form-error">{errors.quantity}</small>}
            </div>

          </div>
        </div>

        <div className="product-form-divider" />

        <div className="product-form-section">
          <div className="form-section-heading">
            <div className="form-section-icon">
              <FontAwesomeIcon icon={faLeaf} />
            </div>

            <div>
              <h2>Product Details</h2>
              <p>Tell customers more about your herbal product.</p>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="product-description">
              Product Description <span>*</span>
            </label>

            <textarea
              id="product-description"
              name="description"
              rows="5"
              placeholder="Describe your product, its benefits, and how it can be used..."
              value={form.description}
              onChange={handleChange}
              className={errors.description ? 'field-error' : ''}
            />

            {errors.description && (
              <small className="form-error">{errors.description}</small>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="product-ingredients">
              Ingredients <span>*</span>
            </label>

            <textarea
              id="product-ingredients"
              name="ingredients"
              rows="4"
              placeholder="List the ingredients used in this product..."
              value={form.ingredients}
              onChange={handleChange}
              className={errors.ingredients ? 'field-error' : ''}
            />

            {errors.ingredients && (
              <small className="form-error">{errors.ingredients}</small>
            )}
          </div>
        </div>

        <div className="product-form-divider" />

        <div className="product-form-section">
          <div className="form-section-heading">
            <div className="form-section-icon">
              <FontAwesomeIcon icon={faImage} />
            </div>

            <div>
              <h2>Product Image</h2>
              <p>Upload a clear image of your product.</p>
            </div>
          </div>

          <label className={`product-upload-area ${imgurl ? 'has-image' : ''}`}>
            {imgurl ? (
              <div className="product-image-preview">
                <img src={imgurl} alt="Product preview" />

                <div className="product-image-info">
                  <FontAwesomeIcon icon={faCheckCircle} />
                  <span>{pic?.name}</span>
                </div>
              </div>
            ) : (
              <div className="product-upload-content">
                <div className="upload-icon">
                  <FontAwesomeIcon icon={faCloudArrowUp} />
                </div>

                <h3>Upload Product Image</h3>
                <p>Click here to browse and select an image.</p>
                <span>JPG, PNG, GIF or WebP · Maximum 5 MB</span>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/gif,image/webp"
              onChange={handlePic}
              aria-label="Upload product image"
            />
          </label>

          {imgurl && (
            <button
              type="button"
              className="remove-product-image"
              onClick={removeImage}
            >
              <FontAwesomeIcon icon={faTimes} />
              Remove Image
            </button>
          )}

          {errors.pic && <small className="form-error">{errors.pic}</small>}
        </div>

        <div className="product-form-actions">
          <button
            type="button"
            className="product-reset-btn"
            onClick={handleReset}
            disabled={isSubmitting}
          >
            Clear Form
          </button>

          <button
            type="submit"
            className="product-submit-btn"
            disabled={isSubmitting}
          >
            <FontAwesomeIcon icon={faCheckCircle} />
            {isSubmitting ? 'Adding Product...' : 'Add Product'}
          </button>
        </div>

        <p className="product-required-note">
          <span>*</span> All fields are required.
        </p>

      </form>
    </div>
  );
};

export default FormComponent;
