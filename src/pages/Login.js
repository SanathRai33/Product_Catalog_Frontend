import React, { useState } from "react";
import { UseAuth } from "../contexts/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLeaf,
  faEye,
  faEyeSlash,
  faShieldHalved,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

import log from "../assets/images/log.png";
import "./Login.css";

const Login = () => {
  const [admin, setAdmin] = useState("");
  const [passwd, setPasswd] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const auth = UseAuth();
  const nav = useNavigate();
  const loc = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!admin.trim() || !passwd) {
      setError("Please enter both your admin name and password.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      auth.Login(admin.trim(), passwd, (flag) => {
        setIsSubmitting(false);

        if (flag) {
          const redirection = loc.state?.from?.pathname || "/admin";
          nav(redirection, { replace: true });
        } else {
          setError("Invalid admin credentials. Please try again.");
          setPasswd("");
        }
      });
    } catch (err) {
      console.error("Login error:", err);
      setIsSubmitting(false);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <main className="herbal-login-page">
      <div className="login-background-decoration login-decoration-one" />
      <div className="login-background-decoration login-decoration-two" />

      <section className="herbal-login-card">
        {/* Left Branding Panel */}
        <div className="login-brand-panel">
          <div className="login-brand-overlay" />

          <div className="login-brand-content">
            <div className="login-brand-logo">
              <img src={log} alt="Hardik Herbals logo" />
            </div>

            <span className="login-brand-eyebrow">
              <FontAwesomeIcon icon={faLeaf} />
              NATURE'S GOODNESS
            </span>

            <h1>
              Welcome to
              <br />
              <span>Hardik Herbals</span>
            </h1>

            <p>
              A natural approach to wellness, rooted in traditional herbal
              wisdom and crafted with care.
            </p>

            <div className="login-brand-divider" />

            <div className="login-brand-promise">
              <FontAwesomeIcon icon={faLeaf} />
              <span>Rooted in Nature. Made with Care.</span>
            </div>
          </div>

          <div className="login-brand-footer">
            © {new Date().getFullYear()} Hardik Herbals
          </div>
        </div>

        {/* Right Login Panel */}
        <div className="login-form-panel">
          <div className="login-mobile-logo">
            <img src={log} alt="Hardik Herbals logo" />
            <span>HARDIK HERBALS</span>
          </div>

          <div className="login-form-content">
            <div className="login-security-icon">
              <FontAwesomeIcon icon={faShieldHalved} />
            </div>

            <span className="login-form-eyebrow">ADMINISTRATOR ACCESS</span>

            <h2>Welcome Back</h2>

            <p className="login-form-description">
              Sign in to manage your products and store information.
            </p>

            <form onSubmit={handleLogin}>
              <div className="login-field">
                <label htmlFor="admin-name">Admin Name</label>

                <input
                  type="text"
                  id="admin-name"
                  placeholder="Enter your admin name"
                  value={admin}
                  onChange={(e) => {
                    setAdmin(e.target.value);
                    setError("");
                  }}
                  autoComplete="username"
                  required
                />
              </div>

              <div className="login-field">
                <label htmlFor="admin-password">Password</label>

                <div className="login-password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="admin-password"
                    placeholder="Enter your password"
                    value={passwd}
                    onChange={(e) => {
                      setPasswd(e.target.value);
                      setError("");
                    }}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                  </button>
                </div>
              </div>

              {error && (
                <div className="login-error-message" role="alert">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="login-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Signing In..."
                ) : (
                  <>
                    Sign In
                    <FontAwesomeIcon icon={faArrowRight} />
                  </>
                )}
              </button>
            </form>

            <div className="login-secure-note">
              <FontAwesomeIcon icon={faShieldHalved} />
              <span>Secure access for authorized administrators only.</span>
            </div>
          </div>

          <div className="login-form-footer">
            <span>Powered by nature, managed with care.</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Login;
