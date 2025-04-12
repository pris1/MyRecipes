import { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/CommunityRecipesFromAllUsers.css';
import { useNavigate } from 'react-router-dom';

function CommunityRecipesFromAllUsers() {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const apiUrl = import.meta.env.VITE_API_URL;

  const navigate = useNavigate();

  function handleChange(id) {
    navigate(`/view-recipe/${id}`);
  }

  async function getRecipesFromAllUsers(page = 1) {
    try {
      const res = await axios.get(`${apiUrl}/recipes?page=${page}&limit=3`);
      setRecipes(res.data.retrievedRecipes);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error('Error fetching recipes:', error);
    }
  }

  useEffect(() => {
    getRecipesFromAllUsers(page);
  }, [page]);

  const goToNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const goToPrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  return (
    <div>
      <h3>Community's recipes. Login to add, edit and delete</h3>

      <div className="search-container">
        <input type="text" id="search" placeholder="Search recipes..." />
        <button className="get-api-button">Get API recipe</button>
      </div>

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
              onClick={() => handleChange(recipe._id)}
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

export default CommunityRecipesFromAllUsers;
