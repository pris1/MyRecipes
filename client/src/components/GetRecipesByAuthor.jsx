import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function GetRecipesByAuthor() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const apiUrl = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  // Fetch recipes by the author's username
  const getRecipesByAuthor = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(
        `${apiUrl}/recipes/user?page=${page}&limit=3`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      if (
        response.data &&
        response.data.userRecipes &&
        response.data.userRecipes.length > 0
      ) {
        setRecipes(response.data.userRecipes);
        setTotalPages(response.data.totalPages);
      } else {
        setRecipes([]);
        setError('No recipes found for this author');
      }
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Error fetching recipes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecipesByAuthor();
  }, [page]);

  const handleEditClick = (recipe) => {
    navigate(`/edit-recipe`, { state: { recipe } });
  };

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm(
      'Are you sure you want to delete this recipe?'
    );
    if (!isConfirmed) return;

    try {
      const response = await axios.delete(`${apiUrl}/recipes/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.status === 200) {
        setRecipes((prevRecipes) =>
          prevRecipes.filter((recipe) => recipe._id !== id)
        );
      } else {
        console.error('Failed to delete recipe:', response.status);
      }
    } catch (error) {
      console.error('Error deleting recipe:', error);
    }
  };

  const goToNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const goToPrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  return (
    <>
      <div className="main-content">
        <h3>My Recipes</h3>

        {/* <div className="search-container">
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
          
          <button className="get-api-button" onClick={fetchRecipeOfTheDay}>
            Get recipe of the day
          </button>
        </div> */}

        {loading && <p>Loading recipes...</p>}
        {error && <p>{error}</p>}

        {recipes.length > 0 && (
          <div className="recipes-grid">
            {recipes.map((recipe) => (
              <div className="recipe-card" key={recipe._id}>
                <h3>{recipe.recipeTitle}</h3>
                <img
                  src={recipe.recipeImage}
                  alt={recipe.recipeTitle}
                  className="image"
                />
                <button
                  onClick={() =>
                    navigate(`/view-recipe/${recipe._id}`, {
                      state: { recipe },
                    })
                  }
                >
                  View
                </button>
                <button
                  className="edit-button"
                  onClick={() =>
                    navigate(`/edit-recipe/${recipe._id}`, {
                      state: { recipe },
                    })
                  }
                >
                  Edit
                </button>
                <button
                  className="delete-button"
                  onClick={() => handleDelete(recipe._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && recipes.length === 0 && (
          <p>No recipes found for this author.</p>
        )}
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
    </>
  );
}

export default GetRecipesByAuthor;
