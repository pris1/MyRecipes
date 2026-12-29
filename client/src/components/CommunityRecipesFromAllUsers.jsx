import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import the useNavigate hook
import axios from 'axios';
import '../styles/CommunityRecipesFromAllUsers.css';

function CommunityRecipesFromAllUsers() {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const apiUrl = import.meta.env.VITE_API_URL;
  const navigate = useNavigate(); // Hook for navigation

  function handleChange(recipe) {
    navigate(`/view-recipe/${recipe._id}`, { state: { recipe } });
  }

  async function getRecipesFromAllUsers(page = 1) {
    try {
      const res = await axios.get(`${apiUrl}/recipes`, {
        params: {
          page: page,
          limit: 3,
          search: searchQuery,
        },
      });
      setRecipes(res.data.retrievedRecipes);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error(
        'Error fetching recipes:',
        error?.response?.status ?? 'Request failed',
      );
    }
  }

  useEffect(() => {
    getRecipesFromAllUsers(page);
  }, [page, searchQuery]);

  const goToNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const goToPrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleSearchSubmit = () => {
    setPage(1);
  };

  // Fetch the API Recipe when the button is clicked
  const fetchRecipeOfTheDay = () => {
    navigate('/recipe-of-the-day'); // Navigating to the API recipe page
  };

  return (
    <div className="community-recipes-page">
      {/* Search Bar with the Get API Recipe button inside */}
      <div className="search-container">
        <input
          type="text"
          id="search"
          placeholder="Search recipe by name, ingredient or category"
          value={searchQuery}
          onChange={handleSearchChange}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearchSubmit();
          }}
        />
        {/* Get API Recipe Button */}
        <button className="get-api-button" onClick={fetchRecipeOfTheDay}>
          Get recipe of the day
        </button>
      </div>

      {/* Recipes Grid */}
      <div className="recipes-grid">
        {recipes.map((recipe, index) => (
          <div
            className="recipe-card"
            key={recipe._id || `${recipe.recipeTitle}-${index}`}
          >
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

      {/* Pagination */}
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

export default CommunityRecipesFromAllUsers;
