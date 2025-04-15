import React from 'react';
import { Link } from 'react-router-dom';

import '../styles/Navbar.css';

function Navbar() {
  let token = null; //we do not have a token
  try {
    //if there is a token go and get it from the localstorage and put the value of that token in token variable
    if (localStorage.getItem('token')) {
      token = localStorage.getItem('token');
      console.log(token);
    }
  } catch (error) {
    console.log(error);
  }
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
          <Link to="/myrecipes">My Recipes</Link>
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
          <Link to="/community-recipes">Community Recipes</Link>
        </li>
      </ul>

      <div className="logout">
        <Link to="/logout">Logout</Link>
      </div>
    </div>
  );
}

export default Navbar;
