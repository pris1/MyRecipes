import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/CommunityRecipesFromAllUsers.css';
import { useNavigate } from 'react-router-dom';

function CommunityRecipesFromAllUsers() {
  // Log when this component is rendered
  console.log('Rendering CommunityRecipesFromAllUsers');

  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const apiUrl = import.meta.env.VITE_API_URL;

  const navigate = useNavigate();

  function handleChange(recipe) {
    navigate(`/view-recipe/${recipe._id}`, { state: { recipe } });
  }

  async function getRecipesFromAllUsers(page = 1) {
    // Prevent refetching if data is already available for the current page
    if (recipes.length === 0 || page !== 1)
      try {
        const res = await axios.get(`${apiUrl}/recipes?page=${page}&limit=3`);
        setRecipes(res.data.retrievedRecipes);
        // setRecipes(res.data.retrievedRecipes.reverse);
        setTotalPages(res.data.totalPages);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      }
  }

  // Fetch the recipes when the component mounts or the page changes
  useEffect(() => {
    console.log('Fetching recipes...');
    getRecipesFromAllUsers(page);
  }, [page]); //Run only when the page changes

  const goToNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const goToPrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  return (
    <div className="community-recipes-page">
      {/* Welcome Section with CTAs */}

      <div className="search-container">
        <input type="text" id="search" placeholder="Search recipes..." />
        <button className="get-api-button">Get API recipe</button>
      </div>
      {/* existing code to display public recipes */}
      <div className="recipes-grid">
        {recipes.map((recipe) => (
          <div className="recipe-card" key={recipe._id}>
            <h3>{recipe.recipeTitle}</h3>
            <img
              src={recipe.recipeImage}
              alt={`Image of ${recipe.recipeTitle}`}
            />
            <button
              className="view-button"
              onClick={() => handleChange(recipe)}
            >
              View
            </button>
          </div>
        ))}
      </div>

      <div className="pagination-controls">
        <button onClick={goToPrevPage} disabled={page === 1}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button onClick={goToNextPage} disabled={page === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: '0.75rem 1.25rem',
  fontSize: '1rem',
  border: 'none',
  borderRadius: '0.5rem',
  backgroundColor: '#4CAF50',
  color: 'white',
  cursor: 'pointer',
};

export default CommunityRecipesFromAllUsers;
