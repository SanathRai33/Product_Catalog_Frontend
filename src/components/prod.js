import React from 'react';
import { Outlet } from 'react-router-dom';
import Mannav from './formnav';
import './Admin.css'

function Manage() {
  return (
    <div>
      <Mannav />  
      <Outlet />  
    </div>
  );
}

export default Manage