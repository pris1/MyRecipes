import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { handleUnauthorized } from '../utils/tokenUtils';
import '../styles/AddRecipes.css';
import { textToArray, isValidImageUrl } from '../utils/recipeUtils';

function AddRecipes() {
  // Single State Object: Initialize state for recipe information
  const [recipeInfo, setRecipeInfo] = useState({
    recipeTitle: '',
    recipeCategory: '',
    ingredients: '',
    steps: '',
    recipeImage: '',
  });

  // State for error and success messages
  const [messages, setMessages] = useState({
    success: '',
    error: '',
  });

  const navigate = useNavigate();

  // Handle form input change
  function handleChange(e) {
    let { name, value } = e.target;
    setRecipeInfo({ ...recipeInfo, [name]: value });
  }

  // Handle form submission
  async function createRecipe(e) {
    e.preventDefault(); // Prevent form submission until data is valid

    let isValid = true;
    let formErrors = {};

    // Convert multiline input into arrays before validation.
    const ingredientsArray = textToArray(recipeInfo.ingredients);
    const stepsArray = textToArray(recipeInfo.steps);
    const trimmedTitle = recipeInfo.recipeTitle.trim();
    const trimmedImageUrl = recipeInfo.recipeImage.trim();

    // Validation logic
    if (!trimmedTitle) {
      formErrors.recipeTitle = 'Recipe Title is required';
      isValid = false;
    }

    if (!recipeInfo.recipeCategory) {
      formErrors.recipeCategory = 'Category is required';
      isValid = false;
    }
    if (ingredientsArray.length === 0) {
      formErrors.ingredients = 'Ingredients are required';
      isValid = false;
    }
    if (stepsArray.length === 0) {
      formErrors.steps = 'Steps are required';
      isValid = false;
    }
    if (!isValidImageUrl(trimmedImageUrl)) {
      formErrors.recipeImage = 'Please enter a valid HTTP or HTTPS image URL.';
      isValid = false;
    }
    // If validation fails, show errors and don't submit
    if (!isValid) {
      setMessages({
        error: Object.values(formErrors).join(' '),
        success: '',
      });
      return;
    }
    //extracting the token from the localstorage/browser
    const requestToken = localStorage.getItem('token');

    // Send the form data to the backend
    try {
      const apiUrl = import.meta.env.VITE_API_URL; // Assuming you're using an environment variable for the API URL

      const response = await axios.post(
        `${apiUrl}/recipes/create`,
        {
          ...recipeInfo,
          recipeTitle: trimmedTitle,
          ingredients: ingredientsArray,
          steps: stepsArray,
          recipeImage: trimmedImageUrl,
        },
        {
          headers: {
            Authorization: `Bearer ${requestToken}`,
          },
        },
      );

      if (response.data && response.data.msg) {
        setMessages({ success: response.data.msg, error: '' });
      }
    } catch (error) {
      console.error(
        'Error creating recipe:',
        error?.response?.status ?? 'Request failed',
      );

      if (handleUnauthorized(error, requestToken, navigate)) {
        return;
      }

      setMessages({
        error: 'An error occurred. Please try again.',
        success: '',
      });
    }
  }

  return (
    <div>
      <h3>Create a new recipe</h3>
      <form onSubmit={createRecipe}>
        {/* Recipe Title */}
        <div>
          <label htmlFor="recipeTitle">Recipe Title</label>
          <input
            type="text"
            id="recipeTitle"
            placeholder="e.g Cornish pasty"
            name="recipeTitle"
            value={recipeInfo.recipeTitle}
            onChange={handleChange}
          />
        </div>

        {/* Recipe Category */}
        <div>
          <label htmlFor="recipeCategory">Choose a category:</label>
          <select
            name="recipeCategory"
            id="recipeCategory"
            value={recipeInfo.recipeCategory}
            onChange={handleChange}
          >
            <option value="" disabled>
              Choose a category
            </option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Dessert">Dessert</option>
            <option value="Soup">Soup</option>
            <option value="Snack">Snack</option>
          </select>
        </div>

        {/* Ingredients */}
        <div>
          <label htmlFor="ingredients">Ingredients (one per line)</label>
          <textarea
            id="ingredients"
            placeholder="Enter one ingredient per line"
            name="ingredients"
            value={recipeInfo.ingredients}
            onChange={handleChange}
            rows={5}
          />
        </div>

        {/* Steps */}
        <div>
          <label htmlFor="steps">Steps (one per line)</label>
          <textarea
            id="steps"
            placeholder="Enter one preparation step per line"
            name="steps"
            value={recipeInfo.steps}
            onChange={handleChange}
            rows={5}
          />
        </div>
        {/* Recipe Image */}
        <div>
          <label htmlFor="recipeImage">Recipe Image URL (optional)</label>
          <input
            type="text"
            id="recipeImage"
            name="recipeImage"
            placeholder="https://example.com/image.jpg"
            value={recipeInfo.recipeImage}
            onChange={handleChange}
          />
        </div>

        {/* Submit Button */}
        <button type="submit">Create Recipe</button>
      </form>
      {/* <img
        src="/images/strawberry.png"
        alt="Strawberry"
        className="corner-fruit"
      /> */}

      {/* Success/Error Message */}
      {messages.success && <p style={{ color: 'green' }}>{messages.success}</p>}
      {messages.error && <p style={{ color: 'red' }}>{messages.error}</p>}
    </div>
  );
}

export default AddRecipes;
