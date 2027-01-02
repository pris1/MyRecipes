import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import '../styles/FullRecipeView.css';

function FullRecipeView() {
  const { id } = useParams(); // Get recipe ID from URL
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await axios.get(`${apiUrl}/recipes/${id}`);
        setRecipe(res.data); // Adjust based on your backend response shape
      } catch (error) {
        console.error(
          'Failed to fetch recipe:',
          error?.response?.status ?? 'Request failed',
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id, apiUrl]);

  if (loading) return <p>Loading recipe...</p>;
  if (!recipe) return <p>Recipe not found</p>;

  return (
    <div className="full-recipe-view">
      <h3>View full recipe</h3>
      <div className="recipe-grid">
        {/* Left Column */}
        <div className="left-column">
          {recipe.recipeImage ? (
            <img
              src={recipe.recipeImage}
              alt={recipe.recipeTitle}
              className="image"
            />
          ) : (
            <p>No image provided.</p>
          )}
        </div>

        {/* Right Column */}
        <div className="right-column">
          <h3>{recipe.recipeTitle}</h3>

          {/* Category Section */}
          <div className="field">
            <p className="label">Category</p>
            <p>{recipe.recipeCategory}</p>
          </div>

          {/* Ingredients Section - Wrapped in card */}
          <div className="card">
            <p className="label">Ingredients</p>
            {Array.isArray(recipe.ingredients) &&
            recipe.ingredients.length > 0 ? (
              <ul>
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            ) : (
              <p>No ingredients listed.</p>
            )}
          </div>

          {/* Steps Section - Wrapped in card */}
          <div className="card">
            <p className="label">Steps</p>
            {Array.isArray(recipe.steps) && recipe.steps.length > 0 ? (
              <ol>
                {recipe.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            ) : (
              <p>No steps listed.</p>
            )}
          </div>

          {/* Source Section */}
          <div className="field">
            <p className="label">Source</p>
            <p>{recipe.sourceType}</p>
          </div>

          {/* Author Section */}
          <div className="field">
            <p className="label">Author</p>
            <p>{recipe.author?.username || 'Unknown Author'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FullRecipeView;
