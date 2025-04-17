import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function Navbar() {
  let token = null;
  let decodedToken = null;
  const navigate = useNavigate();

  try {
    if (localStorage.getItem('token')) {
      token = localStorage.getItem('token');
      decodedToken = jwtDecode(token);
    }
  } catch (error) {
    console.log('Invalid token:', error);
  }

  function handleLogout() {
    try {
      if (token) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    } catch (error) {
      console.log('Logout failed:', error);
    }
  }

  return (
    <div className="navbar">
      <div className="logo">
        <Link to="/home">MyRecipes</Link>
      </div>

      <ul className="nav-links">
        <h4>Welcome{token && ` ${decodedToken && decodedToken.username}`}!</h4>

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
