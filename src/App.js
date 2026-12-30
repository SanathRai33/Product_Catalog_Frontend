import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";

import { ProductProvider } from "./contexts/ProductContext";
import { AuthProvider } from "./contexts/AuthContext";

import { ProtectedRoute } from "./routes/ProtectedRoute";

import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/Home";
import Product from "./pages/Product";
import Login from "./pages/Login";
import AboutUs from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import Admin from "./pages/Admin";
import Nopage from "./pages/Nopage";
import FormComponent from "./components/Form";

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/products" element={<Product />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product-details" element={<ProductDetails />} />
          </Route>

          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
          </Route>

          <Route
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/form" element={<FormComponent />} />
          </Route>

          <Route path="*" element={<Nopage />} />
        </Routes>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
