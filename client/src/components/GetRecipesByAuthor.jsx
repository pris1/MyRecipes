import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import '../styles/CommunityRecipesFromAllUsers.css';

function GetRecipesByAuthor() {
  const [recipes, setRecipes] = useState([]); // Initialize as an empty array
  const [author, setAuthor] = useState(''); // Store author's username
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(null); // Error state

  const apiUrl = import.meta.env.VITE_API_URL;
  console.log('API URL:', apiUrl);

  const navigate = useNavigate();

  function handleChange(id) {
    navigate(`/view-recipe/${id}`);
  }

  const handleEditClick = (id) => {
    navigate(`/edit-recipe/${id}`); // Redirects to EditRecipe component
  };

  const handleDelete = async (id) => {
    try {
      // Use the apiUrl from the environment variable to make the DELETE request
      const response = await axios.delete(`${apiUrl}/recipes/delete/${id}`);

      // Check if the response status is successful (status 200-299)
      if (response.status === 200) {
        console.log(response.data.msg); // "Deleted successfully"

        alert('Recipe deleted successfully!'); // Show a success message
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
    if (!author.trim()) return; // Don't search if author is empty

    setLoading(true);
    setError(null); // Clear previous errors before fetching
    try {
      const response = await axios.get(`${apiUrl}/recipes/by-author`, {
        params: { author },
      });

      // Check if response contains recipes and set state accordingly
      if (
        response.data &&
        response.data.recipes &&
        response.data.recipes.length > 0
      ) {
        setRecipes(response.data.recipes); // Set retrieved recipes
      } else {
        setError('No recipes found for this author');
        setRecipes([]); // Clear recipes if no data is found
      }
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Error fetching recipes');
      setRecipes([]); // Clear recipes on error
    } finally {
      setLoading(false);
    }
  };

  // Handle author name input change
  const handleAuthorChange = (e) => {
    setAuthor(e.target.value); // Update the author name
  };

  // Handle the search button click
  const handleSearchClick = () => {
    if (author.trim()) {
      // Trigger the search if the author name is not empty
      getRecipesByAuthor();
    }
  };

  useEffect(() => {
    if (author.trim()) {
      getRecipesByAuthor(); // Fetch recipes based on author
    }
  }, [author]); // Only trigger effect when `author` changes

  return (
    <div className="main-content">
      <h3>My Recipes</h3>

      {/* Author search input */}
      {/* <div className="search-container">
        <input
          type="text"
          placeholder="Search by author's username"
          value={author}
          onChange={handleAuthorChange} // Handle change in input
        />
        <button onClick={handleSearchClick} className="search-button">
          Search
        </button>
      </div> */}
      <div className="search-container">
        <input type="text" id="search" placeholder="Search recipes..." />
        <button className="get-api-button">Get API recipe</button>
      </div>

      {/* Display loading, error, or recipes */}
      {loading && <p>Loading recipes...</p>}

      {/* Show error message if there's an error */}
      {error && <p>{error}</p>}

      {/* Display recipes grid if available */}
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
                onClick={() => handleEditClick(recipe._id)} // Navigate to edit page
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

      {/* Display "No recipes found" message if no recipes exist */}
      {!loading && !error && recipes.length === 0 && (
        <p>No recipes found for this author.</p>
      )}
    </div>
  );
}

export default GetRecipesByAuthor;
