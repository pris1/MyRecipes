import React from 'react';
import { Link } from 'react-router-dom';

import '../styles/Navbar.css';

function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">
        <Link to="/home">MyRecipes</Link>
      </div>

      <ul>
        <li>
          <Link to="/login">Login</Link>
        </li>
        <li>
          <Link to="/register">Register</Link>
        </li>
      </ul>

      <ul className="my-recipes">
        <li>
          <Link to="/home">Home (My Recipes)</Link>
        </li>
        <li>
          <Link to="/favorites">Favorites</Link>
        </li>
        <li>
          <Link to="/add-recipe">Add Recipe</Link>
        </li>
      </ul>

      <ul>
        <li>
          <Link to="/community">Community Recipes</Link>
        </li>
      </ul>

      <div className="logout">
        <Link to="/logout">Logout</Link>
      </div>

      <ul>
        <li>
          <Link to="/about">About Us</Link>
        </li>
        <li>
          <Link to="/contact">Contact Us</Link>
        </li>
        <li>
          <Link to="/terms-privacy">Terms & Privacy</Link>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;
