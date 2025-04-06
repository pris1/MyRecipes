import React, { useState } from 'react';
import axios from 'axios';
import '../styles/AddRecipes.css';

function AddRecipes() {
  // Single State Object: Initialize state for recipe information
  const [recipeInfo, setRecipeInfo] = useState({
    recipeTitle: '',
    recipeCategory: '',
    ingredients: '',
    steps: '',
    recipeImage: '',
    sourceType: '',
    author: '',
  });

  // State for error and success messages
  const [messages, setMessages] = useState({
    success: '',
    error: '',
  });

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

    // Validation logic
    if (!recipeInfo.recipeTitle) {
      formErrors.recipeTitle = 'Recipe Title is required';
      isValid = false;
    }
    if (!recipeInfo.recipeCategory) {
      formErrors.recipeCategory = 'Category is required';
      isValid = false;
    }
    if (!recipeInfo.ingredients) {
      formErrors.ingredients = 'Ingredients are required';
      isValid = false;
    }
    if (!recipeInfo.steps) {
      formErrors.steps = 'Steps are required';
      isValid = false;
    }
    if (!recipeInfo.sourceType) {
      formErrors.sourceType = 'Source Type is required';
      isValid = false;
    }
    if (!recipeInfo.author) {
      formErrors.author = 'Author is required';
      isValid = false;
    }
    if (!recipeInfo.recipeImage) {
      formErrors.recipeImage = 'Recipe Image URL is required';
      isValid = false;
    }

    // If validation fails, show errors and don't submit
    if (!isValid) {
      setMessages({
        error: 'Please fill in all required fields.',
        success: '',
      });
      return;
    }

    // Send the form data to the backend
    try {
      const apiUrl = import.meta.env.VITE_API_URL; // Assuming you're using an environment variable for the API URL
      const response = await axios.post(`${apiUrl}/recipes/create`, recipeInfo);

      if (response.data && response.data.msg) {
        setMessages({ success: response.data.msg, error: '' });
      }
    } catch (error) {
      console.error('Error creating recipe:', error);
      setMessages({
        error: 'An error occurred. Please try again.',
        success: '',
      });
    }
  }

  return (
    <div>
      <h1>Create a new recipe</h1>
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
          <label htmlFor="ingredients">Ingredients</label>
          <input
            type="text"
            id="ingredients"
            placeholder="Enter e.g. tomato, onion, oil"
            name="ingredients"
            value={recipeInfo.ingredients}
            onChange={handleChange}
          />
        </div>

        {/* Steps */}
        <div>
          <label htmlFor="steps">Steps</label>
          <input
            type="text"
            id="steps"
            placeholder="Enter e.g. 1. Heat oil. 2. Cut onion."
            name="steps"
            value={recipeInfo.steps}
            onChange={handleChange}
          />
        </div>

        {/* Recipe Image */}
        <div>
          <label htmlFor="recipeImage">Recipe Image URL</label>
          <input
            type="text"
            id="recipeImage"
            name="recipeImage"
            placeholder="Enter image URL"
            value={recipeInfo.recipeImage}
            onChange={handleChange}
          />
        </div>

        {/* Source Type */}
        <div>
          <label htmlFor="sourceType">Choose a source type:</label>
          <select
            name="sourceType"
            id="sourceType"
            value={recipeInfo.sourceType}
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

        {/* Author */}
        <div>
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            placeholder="Enter e.g. Mary Petros"
            name="author"
            value={recipeInfo.author}
            onChange={handleChange}
          />
        </div>

        {/* Submit Button */}
        <button type="submit">Create Recipe</button>
      </form>

      {/* Success/Error Message */}
      {messages.success && <p style={{ color: 'green' }}>{messages.success}</p>}
      {messages.error && <p style={{ color: 'red' }}>{messages.error}</p>}

      {/* If the image URL exists, display the image */}
      {recipeInfo.recipeImage && (
        <div>
          <h3>Recipe Image</h3>
          <img 
            src={recipeInfo.recipeImage} 
            alt={recipeInfo.recipeTitle} 
            style={{ width: '300px', height: 'auto' }} // You can adjust the size here
          />
        </div>
      )}
    </div>
  );
}

export default AddRecipes;
