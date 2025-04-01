import React, { useState } from 'react';
import axios from 'axios';

function AddREcipes() {
  //Single State Object useState initializes the state [recipeInfo] with an object,
  const [recipeInfo, setRecipeInfo] = useState({
    recipeTitle: '',
    recipeCategory: '',
    ingredients: '',
    steps: '',
    recipeImage: '',
    sourceType: '',
    author: '',
  });

  function handleChange(e) {
    //we need to extract the value but the name is necessary here to identify this input value out of many
    let { name, value } = e.target;
    // Update the recipeInfo object in the state
    //The name attribute helps you identify which field is being updated, and the value is the data entered or selected.
    setRecipeInfo({ ...recipeInfo, [name]: value });
  }
  async function createRecipe(e) {
    e.preventDefault(); //dont submit the form unless we give you the data
    //creating a new object with updated states eg updated recipeTitle

    //validation logic
    if (
      !recipeInfo.recipeTitle ||
      !recipeInfo.recipeCategory ||
      !recipeInfo.ingredients ||
      !recipeInfo.steps ||
      !recipeInfo.sourceType ||
      !recipeInfo.author
    ) {
      alert('Please fill in all required fields.');
      return; //prevent the form from submitting
    }
    let newRecipeInfo = {
      recipeTitle: recipeInfo.recipeTitle,
      recipeCategory: recipeInfo.recipeCategory,
      ingredients: recipeInfo.ingredients,
      steps: recipeInfo.steps,
      recipeImage: recipeInfo.recipeImage,
      sourceType: recipeInfo.sourceType,
      author: recipeInfo.author,
    };

    try {
      let res = await axios.post(
        'http://localhost:4000/recipes/create',
        newRecipeInfo
      );
      console.log(res.data);
    } catch (error) {
      console.error('Error creating recipe:', error);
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
            placeholder="e.g Carrot cake"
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
            value={recipeInfo.recipeCategory} // Control the value
            onChange={handleChange} //handle the change event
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
            placeholder="Enter e.g. tomato,onion, oil"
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
            placeholder="Enter e.g. 1. Heat oil. 2 Cut onion."
            name="steps"
            value={recipeInfo.steps}
            onChange={handleChange}
          />
        </div>
        {/* Recipe Image */}
        <div>
          <label htmlFor="recipeImage">Recipe Image</label>
          {/* Input for image URL */}
          <input
            type="text"
            id="recipeImage"
            placeholder="Enter image URL"
            name="recipeImage"
            value={recipeInfo.recipeImage}
            onChange={handleChange}
          />
          <p>OR</p>
          {/* Input for image file */}
          <input type="file" id="recipeImageFile" name="recipeImageFile" />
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
        {/* at the moment i do not have a token so i can put an author here but later when i have a token i will remove author totally here bcoz the userId will come from the token */}
        <div>
          <label htmlFor="author">Author</label>,
          <input
            type="text"
            id="author"
            placeholder="Enter e.g. Mary Petros"
            name="author"
            value={recipeInfo.author}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Create Recipe</button>
      </form>
    </div>
  );
}

export default AddREcipes;
