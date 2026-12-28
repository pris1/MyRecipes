import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { decodeValidToken, handleUnauthorized } from '../utils/tokenUtils';
import { useParams, useNavigate } from 'react-router-dom';

function EditRecipe() {
  const [recipe, setRecipe] = useState({
    recipeTitle: '',
    recipeCategory: '',
    ingredients: '',
    steps: '',
    recipeImage: '',
    sourceType: '',
    author: '',
  });
  const [error, setError] = useState(''); // Define setError function
  const [loading, setLoading] = useState(true);
  const { id } = useParams(); // Get the recipe ID from the URL
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL; // Use environment variable

  // Retrieve the logged-in user's ID from the token.
  const decodedToken = decodeValidToken(localStorage.getItem('token'));
  const userId = decodedToken?.userId;

  // Retrieve the recipe owner's ID.
  const authorId = recipe.author?._id;

  // Check whether the logged-in user owns this recipe.
  const isOwner = Boolean(userId && authorId && userId === authorId);

  // Fetch the current recipe data to edit
  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await axios.get(`${apiUrl}/recipes/${id}`);
        setRecipe(response.data);
        setLoading(false);
      } catch (error) {
        console.error(
          'Error fetching recipe:',
          error?.response?.status ?? 'Request failed',
        );
        setError('Error fetching recipe details.');
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRecipe((prevRecipe) => ({
      ...prevRecipe,
      [name]: value,
    }));
  };

  const handleUpdate = async () => {
    const token = localStorage.getItem('token'); // Get token from localStorage

    if (!token) {
      alert('You need to be logged in to update the recipe.');
      navigate('/login', { replace: true });
      return;
    }

    try {
      const response = await axios.put(
        `${apiUrl}/recipes/update/${id}`,
        {
          recipeTitle: recipe.recipeTitle,
          recipeCategory: recipe.recipeCategory,
          ingredients: recipe.ingredients,
          steps: recipe.steps,
          recipeImage: recipe.recipeImage,
          sourceType: recipe.sourceType,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // Include token in the Authorization header
          },
        },
      );

      console.log('Recipe updated:', response.status);
      navigate(`/view-recipe/${id}`);
    } catch (error) {
      console.error(
        'Error updating recipe:',
        error?.response?.status ?? 'Request failed',
      );

      if (handleUnauthorized(error, token, navigate)) {
        return;
      }

      setError('Something went wrong. Try again later.');
    }
  };

  return (
    <div>
      <h3>Edit Recipe</h3>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : recipe._id !== id?.toLowerCase() ? (
        <p>Loading...</p>
      ) : !isOwner ? (
        <p>You can only edit your own recipes.</p>
      ) : (
        <form onSubmit={(e) => e.preventDefault()}>
          <div>
            <label>Recipe Title</label>
            <input
              type="text"
              name="recipeTitle"
              value={recipe.recipeTitle}
              onChange={handleChange}
            />
          </div>

          {/* Recipe Category */}
          <div>
            <label htmlFor="recipeCategory">Choose a category:</label>
            <select
              name="recipeCategory"
              id="recipeCategory"
              value={recipe.recipeCategory}
              onChange={handleChange}
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Dessert">Dessert</option>
              <option value="Soup">Soup</option>
              <option value="Snack">Snack</option>
            </select>
          </div>

          <div>
            <label>Ingredients</label>
            <textarea
              name="ingredients"
              value={recipe.ingredients}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Steps</label>
            <textarea
              name="steps"
              value={recipe.steps}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Recipe Image URL</label>
            <input
              type="text"
              name="recipeImage"
              value={recipe.recipeImage}
              onChange={handleChange}
            />
          </div>

          {/* Source Type */}
          <div>
            <label htmlFor="sourceType">Choose a source type:</label>
            <select
              name="sourceType"
              id="sourceType"
              value={recipe.sourceType}
              onChange={handleChange}
            >
              <option value="typing">typing</option>
              <option value="api">api</option>
              <option value="ai_generated">ai_generated</option>
              <option value="scanned_doc">scanned_doc</option>
              <option value="email">email</option>
              <option value="web_scraped">web_scraped</option>
              <option value="voice_input">voice_input</option>
              <option value="cookbook">cookbook</option>
              <option value="social_media">social_media</option>
              <option value="family_tradition">family_tradition</option>
            </select>
          </div>

          <button type="button" onClick={handleUpdate}>
            Update Recipe
          </button>
        </form>
      )}
    </div>
  );
}

export default EditRecipe;
