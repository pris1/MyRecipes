import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EditRecipe() {
  const { recipe: passedRecipe } = useLocation().state || {}; // Get the passed recipe
  const [recipe, setRecipe] = useState(passedRecipe || { // Set the state to the passed recipe
    recipeTitle: '',
    recipeCategory: '',
    ingredients: '',
    steps: '',
    recipeImage: '',
    sourceType: '',
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL; // Use environment variable

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRecipe((prevRecipe) => ({
      ...prevRecipe,
      [name]: value,
    }));
  };

  const handleUpdate = async () => {
    if (
      !recipe.recipeTitle ||
      !recipe.recipeCategory ||
      !recipe.ingredients ||
      !recipe.steps ||
      !recipe.sourceType
    ) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      const response = await axios.put(
        `${apiUrl}/recipes/update/${recipe._id}`,
        recipe // Send the whole updated recipe object
      );

      console.log('Recipe updated:', response.data);
      navigate(`/view-recipe/${recipe._id}`);
    } catch (error) {
      console.error('Error updating recipe:', error);
      setError('Something went wrong. Try again later.');
    }
  };

  if (!passedRecipe) {
    return <p>No recipe data available to edit.</p>; // Optional fallback if recipe isn't passed correctly
  }

  return (
    <div>
      <h3>Edit Recipe</h3>
      {error && <p>{error}</p>}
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

        <div>
          <label>Recipe Category</label>
          <input
            type="text"
            name="recipeCategory"
            value={recipe.recipeCategory}
            onChange={handleChange}
          />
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

        <div>
          <label>Source Type</label>
          <input
            type="text"
            name="sourceType"
            value={recipe.sourceType}
            onChange={handleChange}
          />
        </div>

        <button type="button" onClick={handleUpdate}>
          Update Recipe
        </button>
      </form>
    </div>
  );
}

export default EditRecipe;
