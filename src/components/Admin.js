import { UseAuth } from './Authcontext';
import { useUserContext } from './Usercontext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import Mannav from './formnav';
import React from 'react';
import log from './images/log.png';
import './Admin.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons'; // Email and Phone Icons
import { faXTwitter, faInstagram, faFacebook } from '@fortawesome/free-brands-svg-icons'; // Social Icons

const Admin = () => {
  const nav = useNavigate();
  const auth = UseAuth();
  const usercontext = useUserContext();
  const users = usercontext.userlist || [];  // Safely access the users list
  const [name, setName] = useState(users.length > 0 ? users[0].Name : "NO PRODUCTS");
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [updatedName, setUpdatedName] = useState('');
  const [updatedPrice, setUpdatedPrice] = useState('');

  // Handle logout functionality
  const handleLogout = () => {
    auth.Logout((logout) => {
      if (!logout) {
        alert("Logged Out Successfully");
        nav('/', { replace: true });
      } else {
        alert("There was some problem. Couldn't Logout.");
      }
    });
  };

  // Handle product name selection from dropdown
  const handleName = (e) => {
    setName(e.target.value);
  };

  // Handle product deletion
  const handleDelete = (n) => {
    usercontext.Deluser(n);
    alert(`Selected Product deleted successfully.`);
  };

  // Open and close the logout confirmation modal
  const openLogoutConfirmation = () => {
    setShowLogoutConfirmation(true);
  };

  const closeLogoutConfirmation = () => {
    setShowLogoutConfirmation(false);
  };

  // Open the update form and populate with selected user's data
  const openUpdateForm = () => {
    const user = users.find(u => u.Name === name); // Find the selected user
    if (user) {
      setSelectedUser(user);
      setUpdatedName(user.Name);
      setUpdatedPrice(user.Price);
    }
    setShowUpdateForm(true);  // Show the update form
  };

  // Handle update functionality for the selected user
  const handleUpdate = () => {
    if (selectedUser) {
      usercontext.UpdateUser({ ...selectedUser, name: updatedName, price: updatedPrice });
      alert(`${updatedName} updated successfully.`);
      setShowUpdateForm(false); // Close the update form
    }
  };

  return (
    <div>
      {/* Header Section */}
      <header className="header1">
        <img src={log} alt="log" style={{ width: '80px', height: 'auto' }} />
        <div className="logo">HARIDIK HERBAL</div>
      </header>

      <h1 align="center">Welcome Admin</h1>

      {/* Product Selection and Actions Section */}
      <div className="delcontainer">
        <div>
          <label className="namebx1" htmlFor="delname">Products:</label>
          <select className="namebx" id="delname" onChange={handleName} value={name}>
            {users.length > 0 
              ? users.map((u) => <option key={u.name}>{u.name}</option>) 
              : <option>No Products found</option>}
          </select>
          <Mannav />
          <Outlet />
          <button className="logout1" onClick={() => handleDelete(name)}>DELETE</button>
          <button className="logout" onClick={openLogoutConfirmation}>LOGOUT</button>
          <button className="update-btn" onClick={openUpdateForm}>UPDATE</button>
        </div>
      </div>

      {/* Update Form Modal */}
      {showUpdateForm && (
        <div className="update-form-container">
          <h2>Edit Product Details</h2>
          <label>Product Name:</label>
          <input
            type="text"
            value={updatedName}
            onChange={(e) => setUpdatedName(e.target.value)}
          />
          <label>Product Price:</label>
          <input
            type="text"
            value={updatedPrice}
            onChange={(e) => setUpdatedPrice(e.target.value)}
          />
          <button className="update-confirm" onClick={handleUpdate}>Confirm Update</button>
          <button className="update-cancel" onClick={() => setShowUpdateForm(false)}>Cancel</button>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirmation && (
        <div className="logout-confirmation-container">
          <div className="logout-confirmation-box">
            <h2>Are you sure you want to log out?</h2>
            <button className="confirm-logout" onClick={handleLogout}>Yes, Log Out</button>
            <button className="cancel-logout" onClick={closeLogoutConfirmation}>Cancel</button>
          </div>
        </div>
      )}

      {/* Footer Section */}
      <footer className="footer1">
        <p>Hardik Herbals<br />
            Address: Mudrale, Kedila Post & Village, Bantwal Taluk, D.K.<br />
            Karnataka 574220
        </p>
        <div className="footer-logo1">
          <img src={log} alt="log" />
          <p>Herbal Products for Beauty and Immunity</p>
        </div>
        <section className="social-section">
          <p>Contact Us:</p>
          <div className="social-icons">
            <a href="mailto:satvamherbals@gmail.com" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faEnvelope} />
            </a>
            <a href="tel:+91 87921 27459" target="_blank" rel="noopener noreferrer">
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

export default Admin;
