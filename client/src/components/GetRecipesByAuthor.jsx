import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import '../styles/CommunityRecipesFromAllUsers.css';

function GetRecipesByAuthor() {
  const [recipes, setRecipes] = useState([]); // Initialize as an empty array
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(null); // Error state
  const [page, setPage] = useState(1); // Track current page
  const [totalPages, setTotalPages] = useState(1); // Total number of pages

  const apiUrl = import.meta.env.VITE_API_URL;
  // console.log('API URL:', apiUrl);

  const navigate = useNavigate();

  function handleChange(id) {
    navigate(`/view-recipe/${id}`);
  }

  const handleEditClick = (recipe) => {
    navigate(`/edit-recipe/${recipe._id}`, { state: { recipe } }); // Pass the whole recipe object
  };

  const handleDelete = async (id) => {
    // Show a confirmation dialog before proceeding with the deletion
    const isConfirmed = window.confirm(
      'Are you sure you want to delete this recipe?'
    );

    if (!isConfirmed) {
      return; // If the user cancels, don't proceed with the deletion
    }
    try {
      // Use the apiUrl from the environment variable to make the DELETE request
      const response = await axios.delete(`${apiUrl}/recipes/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      // Check if the response status is successful (status 200-299)
      if (response.status === 200) {
        console.log(response.data.msg); // "Deleted successfully"

        // alert('Recipe deleted successfully!');
        // Show a success message
        // Optionally, update your state to remove the deleted recipe
        setRecipes((prevRecipes) =>
          prevRecipes.filter((recipe) => recipe._id !== id)
        );
      } else {
        console.error('Failed to delete recipe:', response.status);
      }
    } catch (error) {
      // Handle any errors that occur during the request
      console.error('Error deleting recipe:', error);
    }
  };

  // Fetch recipes by the author's username
  const getRecipesByAuthor = async () => {
    setLoading(true);
    setError(null); // Clear previous errors before fetching
    try {
      const response = await axios.get(
        `${apiUrl}/recipes/user?page=${page}&limit=3`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      // Check if response contains recipes and set state accordingly
      if (
        response.data &&
        response.data.userRecipes &&
        response.data.userRecipes.length > 0
      ) {
        setRecipes(response.data.userRecipes); // Set retrieved recipes
        setTotalPages(response.data.totalPages);
      } else {
        setRecipes([]); // Clear recipes if no data is found
        setError('No recipes found for this author');
      }
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setRecipes([]); // Clear recipes on error
      setError('Error fetching recipes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecipesByAuthor();
  }, [page]);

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

        <div className="search-container">
          <input type="text" id="search" placeholder="Search recipes..." />
          <button className="get-api-button">Get API recipe</button>
        </div>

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
                  className="view-button"
                  onClick={() => handleChange(recipe._id)}
                >
                  View
                </button>
                <button
                  className="edit-button"
                  onClick={() => handleEditClick(recipe._id)}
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
