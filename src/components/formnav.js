import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faXmark } from '@fortawesome/free-solid-svg-icons';
import '../pages/Admin.css';

const FormNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isFormOpen = location.pathname.endsWith('/Form');

  const handleClick = () => {
    if (isFormOpen) {
      navigate('/Admin');
    }
  };

  return (
    <div className="nav2">
      {isFormOpen ? (
        <button
          type="button"
          className="admin-add-product-link cancel-product-link"
          onClick={handleClick}
        >
          <FontAwesomeIcon icon={faXmark} />
          Cancel
        </button>
      ) : (
        <NavLink to="Form" className="admin-add-product-link">
          <FontAwesomeIcon icon={faPlus} />
          Add New Product
        </NavLink>
      )}
    </div>
  );
};

export default FormNav;