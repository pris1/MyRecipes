import { useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { decodeValidToken } from '../utils/tokenUtils';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve the stored token.
  const token = localStorage.getItem('token');

  // Check whether the token is usable and unexpired.
  const decodedToken = decodeValidToken(token);

  // Determine the frontend authentication state.
  const isLoggedIn = decodedToken !== null;

  // Remove expired or malformed tokens from localStorage.
  useEffect(() => {
    if (token && !isLoggedIn) {
      localStorage.removeItem('token');
    }
  }, [token, isLoggedIn, location.pathname]);

  // Handle logout.
  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <div className="navbar">
      <div className="logo">
        <Link to="/home">MyRecipes</Link>
      </div>

      <ul className="nav-links">
        {isLoggedIn && <h4>Welcome {decodedToken.username}!</h4>}
        {isLoggedIn ? (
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
