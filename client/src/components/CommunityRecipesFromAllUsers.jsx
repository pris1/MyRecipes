import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/CommunityRecipesFromAllUsers.css';

function CommunityRecipesFromAllUsers() {
  console.log('Rendering CommunityRecipesFromAllUsers');

  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const apiUrl = 'http://localhost:4000';
  const navigate = useNavigate();

  function handleChange(recipe) {
    navigate(`/view-recipe/${recipe._id}`, { state: { recipe } });
  }

  async function getRecipesFromAllUsers(page = 1) {
    console.log('Fetching recipes with searchQuery:', searchQuery);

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
      console.error('Error fetching recipes:', error);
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
    console.log('Search submitted for:', searchQuery);
  };

  const fetchExternalApiRecipes = async () => {
    try {
      const res = await axios.get(`${apiUrl}/recipes/api-recipes`, {
        params: {
          search: searchQuery,
        },
      });
      setRecipes(res.data.apiRecipes);
      setTotalPages(1); // Assuming no pagination from API
    } catch (error) {
      console.error('Error fetching API recipes:', error);
    }
  };

  return (
    <div className="community-recipes-page">
      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          id="search"
          placeholder="Search recipes..."
          value={searchQuery}
          onChange={handleSearchChange}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearchSubmit();
          }}
        />
        <button className="get-api-button" onClick={fetchExternalApiRecipes}>
          Get API recipe
        </button>
      </div>

      {/* Recipes Grid */}
      <div className="recipes-grid">
        {recipes.map((recipe, index) => (
          <div
            className="recipe-card"
            key={recipe._id || `${recipe.recipeTitle}-${index}`} // ✅ Fixed key warning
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
