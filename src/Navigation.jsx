import React from 'react';
import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav style={navStyles}>
      <NavLink to="/" style={linkStyles} activeStyle={activeLinkStyles}>Home</NavLink>
      <NavLink to="/tracking" style={linkStyles} activeStyle={activeLinkStyles}>Tracking</NavLink>
      <NavLink to="/signin" style={linkStyles} activeStyle={activeLinkStyles}>Sign In</NavLink>
    </nav>
  );
}

const navStyles = {
  padding: '1.5rem 3rem',  
  background: 'linear-gradient(to right, #2c3e50, #34495e)',  
  display: 'flex',
  justifyContent: 'center',
  gap: '3rem',
  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',  
};

const linkStyles = {
  color: '#ecf0f1',
  textDecoration: 'none',
  fontWeight: 'bold',
  fontSize: '1.3rem',  
  padding: '0.75rem 1.5rem',  
  borderRadius: '5px',
  transition: 'all 0.3s ease-in-out',
};

const activeLinkStyles = {
  background: '#1abc9c',  
  color: 'white',
  borderRadius: '5px',
};

export default Navigation;
