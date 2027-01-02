import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { decodeValidToken, handleUnauthorized } from '../utils/tokenUtils';
import { textToArray, arrayToText } from '../utils/recipeUtils';
import { useParams, useNavigate } from 'react-router-dom';

function EditRecipe() {
  const [recipe, setRecipe] = useState({
    recipeTitle: '',
    recipeCategory: '',
    ingredients: '',
    steps: '',
    recipeImage: '',
    author: '',
  });
  const [error, setError] = useState(''); // Define setError function
  const [formError, setFormError] = useState('');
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
      setFormError('');

      try {
        const response = await axios.get(`${apiUrl}/recipes/${id}`);
        // Convert stored ingredient and step arrays into editable text.
        setRecipe({
          ...response.data,
          ingredients: arrayToText(response.data.ingredients),
          steps: arrayToText(response.data.steps),
        });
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

    setFormError('');

    // Convert multiline input into arrays before validation.
    const ingredientsArray = textToArray(recipe.ingredients);
    const stepsArray = textToArray(recipe.steps);

    if (ingredientsArray.length === 0 || stepsArray.length === 0) {
      setFormError('Please enter at least one ingredient and one step.');
      return;
    }

    try {
      const response = await axios.put(
        `${apiUrl}/recipes/update/${id}`,
        {
          recipeTitle: recipe.recipeTitle,
          recipeCategory: recipe.recipeCategory,
          ingredients: ingredientsArray,
          steps: stepsArray,
          recipeImage: recipe.recipeImage,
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
            <label>Ingredients (one per line)</label>
            <textarea
              name="ingredients"
              value={recipe.ingredients}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Steps (one per line)</label>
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
          {formError && (
            <p role="alert" style={{ color: 'red' }}>
              {formError}
            </p>
          )}
          <button type="button" onClick={handleUpdate}>
            Update Recipe
          </button>
        </form>
      )}
    </div>
  );
}

export default EditRecipe;
