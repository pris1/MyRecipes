import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'; // Correct import

function Navbar() {
  let token = null;
  let decodedToken = null;
  const navigate = useNavigate();

  try {
    if (localStorage.getItem('token')) {
      token = localStorage.getItem('token');
      // console.log(token);
      decodedToken = jwtDecode(token);
      // console.log(decodedToken);
    }
  } catch (error) {
    console.log(error);
  }

  //________________handleLogout Function__________
  function handleLogout() {
    try {
      // if (localStorage.getItem('token')) {is the same as only leaving token as below:
      if (token) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="navbar">
      <div className="logo">
        <Link to="/home">MyRecipes</Link>
      </div>

      <ul className="nav-links">
        <h4>Welcome {decodedToken && decodedToken.username}!</h4>
        {token ? (
          <>
            <li>
              <Link to="/my-recipes">My Recipes</Link>
            </li>
            <li>
              <Link to="/add-recipe">Add Recipe</Link>
            </li>
            <li>
              <Link to="/favorites">Favorites</Link>
            </li>
            <li>
              <Link to="/community-recipes">Community Recipes</Link>
            </li>
            <li>
              <Link to="/login" onClick={handleLogout}>
                Logout
              </Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
            <li>
              <Link to="/community-recipes">Community Recipes</Link>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}

export default Navbar;
