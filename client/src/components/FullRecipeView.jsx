import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/FullRecipeView.css';

function FullRecipeView() {
  const { id } = useParams(); // Get recipe ID from URL
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await axios.get(`${apiUrl}/recipes/${id}`);
        setRecipe(res.data); // Adjust based on your backend response shape
      } catch (error) {
        console.error('Failed to fetch recipe:', error);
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
          <img
            src={recipe.recipeImage}
            alt={recipe.recipeTitle}
            className="image"
          />
          <div className="button-group">
            {/* <button className="edit-button">Edit</button>
            <button className="delete-button">Delete</button>
            <button
              className="back-to-home-button"
              onClick={() => navigate(-1)}
            >
              Back to Home
            </button> */}
          </div>
        </div>

        {/* Right Column */}
        <div className="right-column">
          <h3>{recipe.recipeTitle}</h3>

          <div className="field">
            <p className="label">Category</p>
            <p>{recipe.recipeCategory}</p>
          </div>

          <div className="field">
            <p className="label">Ingredients</p>
            <p>{recipe.ingredients}</p>
          </div>

          <div className="field">
            <p className="label">Steps</p>
            <p>{recipe.steps}</p>
          </div>

          <div className="field">
            <p className="label">Source</p>
            <p>{recipe.sourceType}</p>
          </div>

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
