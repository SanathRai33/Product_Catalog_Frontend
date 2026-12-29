import React, { createContext, useContext, useState, useEffect } from "react";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all products from the backend
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/products");
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add a new product
  const addProduct = async (product) => {
    try {
      const response = await fetch("http://localhost:8080/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });
      if (!response.ok) {
        throw new Error("Failed to add product");
      }
      const newProduct = await response.json();
      setProducts((prevList) => [...prevList, newProduct]);
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete a product by name
  const deleteProduct = async (productId) => {
    try {
        const response = await fetch(
            `http://localhost:8080/api/products/${productId}`,
            {
                method: 'DELETE',
            }
        );

        if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(errorMessage || 'Failed to delete product');
        }

        setProducts((prevList) =>
            prevList.filter(
                item => String(item._id || item.id) !== String(productId)
            )
        );

        setError(null);
        return true;

    } catch (err) {
        setError(err.message);
        console.error('Delete error:', err);
        throw err;
    }
};

  // Update a product
  const updateProduct = async (updatedProduct) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/products/${updatedProduct.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedProduct),
        },
      );
      if (!response.ok) {
        throw new Error("Failed to update product");
      }
      const data = await response.json();
      setProducts((prevList) =>
        prevList.map((item) => (item.id === data.id ? data : item)),
      );
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        deleteProduct,
        updateProduct,
        loading,
        error,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  return useContext(ProductContext);
};
