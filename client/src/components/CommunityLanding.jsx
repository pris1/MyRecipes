import { Link } from 'react-router-dom';
import '../styles/CommunityLanding.css'; // Ensure this import is correct

function CommunityLanding() {
  return (
    <div className="welcome-section">
    <h2 >
    <svg
    className="bounce-once"
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="#a6cb12"
  >
    <path d="M12 2C10.62 2 9.5 3.12 9.5 4.5S10.62 7 12 7s2.5-1.12 2.5-2.5S13.38 2 12 2zm-6.5 8c-1.61 0-3 1.39-3 3 0 5.25 4.38 9 9.5 9s9.5-3.75 9.5-9c0-1.61-1.39-3-3-3-1.48 0-2.44.92-3.24 1.7-.56.54-1.28.85-2.26.85s-1.7-.3-2.26-.85C10.94 10.92 9.98 10 8.5 10z" />
  </svg>
  Welcome to MyRecipes – Your Smart Recipe Manager
</h2>


      <p>Organize, store, and access your personal recipes – anytime, anywhere.</p>
      <div className="button-group">
        <Link to="/login">
          <button className="button">🧑‍🍳 Manage My Recipes</button>
        </Link>
        <Link to="/community-recipes">
          <button className="button">📚 Explore Community Recipes</button>
        </Link>
      </div>
    </div>
  );
}

export default CommunityLanding;
