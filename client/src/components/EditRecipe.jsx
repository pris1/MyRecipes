import React, { useState, useEffect } from 'react';
import axios from 'axios';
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


  // Fetch the current recipe data to edit
  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await axios.get(`${apiUrl}/recipes/${id}`);
        setRecipe(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching recipe:', error);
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
    try {
      // Make sure you gather all 7 fields from the recipe data to send in the request
      const response = await axios.put(`${apiUrl}/recipes/update/${id}`, {
        recipeTitle: recipe.recipeTitle,
        recipeCategory: recipe.recipeCategory,
        ingredients: recipe.ingredients,
        steps: recipe.steps,
        recipeImage: recipe.recipeImage,
        sourceType: recipe.sourceType,
        author: recipe.author, // Update the author field as well
      });

      console.log('Recipe updated:', response.data);
      // Redirect to the updated recipe page or show a success message
      navigate(`/view-recipe/${id}`);
    } catch (error) {
      console.error('Error updating recipe:', error);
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

          <div>
            <label>Author</label>
            <input
              type="text"
              name="author"
              value={recipe.author}
              onChange={handleChange}
            />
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
