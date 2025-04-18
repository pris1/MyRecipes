import React, { useState } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EditRecipe() {
  const { id } = useParams();
  const { state } = useLocation();
  const [recipe, setRecipe] = useState(state?.recipe || {});
  const [ingredientsText, setIngredientsText] = useState(
    state?.recipe?.ingredients?.join(', ') || ''
  );
  const [stepsText, setStepsText] = useState(
    state?.recipe?.steps?.join('\n') || ''
  );
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const apiUrl = import.meta.env.VITE_API_URL;

  const handleUpdate = async () => {
    const token = localStorage.getItem('token');
    let author = null;

    if (token) {
      try {
        const payloadBase64 = token.split('.')[1];
        const decodedPayload = JSON.parse(atob(payloadBase64));
        author = decodedPayload.userId || null;
      } catch (err) {
        console.error('Error decoding token:', err);
      }
    }

    console.log('Token:', token);
    console.log('Author:', author);

    if (!token || !author) {
      alert('You need to be logged in to update a recipe');
      return;
    }

    const updatedRecipe = {
      ...recipe,
      ingredients: ingredientsText
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      steps: stepsText
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean),
    };
    
    console.log('Final Payload to API:', updatedRecipe);
    

    try {
      const response = await axios.put(
        `${apiUrl}/recipes/update/${id}`,
        updatedRecipe,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('Recipe updated:', response.data);
      navigate(`/view-recipe/${id}`);
    } catch (error) {
      console.error('Error updating recipe:', error);
      setError(error.response?.data?.message || 'Error updating recipe.');
    }
  };

  const recipeCategories = [
    'Breakfast',
    'Lunch',
    'Dinner',
    'Dessert',
    'Soup',
    'Snack',
  ];

  const sourceTypes = [
    'typing',
    'api',
    'ai_generated',
    'scanned_doc',
    'email',
    'web_scraped',
    'voice_input',
    'cookbook',
    'social_media',
    'family_tradition',
  ];

  if (!recipe._id) {
    return <p>No recipe found.</p>;
  }

  return (
    <div>
      <h3>Edit Recipe</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <label>Recipe Title</label>
          <input
            type="text"
            name="recipeTitle"
            value={recipe.recipeTitle || ''}
            onChange={(e) =>
              setRecipe({ ...recipe, recipeTitle: e.target.value })
            }
          />
        </div>

        <div>
          <label>Recipe Category</label>
          <select
            name="recipeCategory"
            value={recipe.recipeCategory || ''}
            onChange={(e) =>
              setRecipe({ ...recipe, recipeCategory: e.target.value })
            }
          >
            <option value="">-- Select Category --</option>
            {recipeCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Ingredients (comma separated)</label>
          <textarea
            name="ingredients"
            value={ingredientsText}
            onChange={(e) => setIngredientsText(e.target.value)}
            rows={4}
            placeholder="e.g., flour, sugar, eggs"
          />
        </div>

        <div>
          <label>Steps (one per line)</label>
          <textarea
            name="steps"
            value={stepsText}
            onChange={(e) => setStepsText(e.target.value)}
            rows={5}
            placeholder="Step 1&#10;Step 2&#10;Step 3"
          />
        </div>

        <div>
          <label>Recipe Image URL</label>
          <input
            type="text"
            name="recipeImage"
            value={recipe.recipeImage || ''}
            onChange={(e) =>
              setRecipe({ ...recipe, recipeImage: e.target.value })
            }
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div>
          <label>Source Type</label>
          <select
            name="sourceType"
            value={recipe.sourceType || ''}
            onChange={(e) =>
              setRecipe({ ...recipe, sourceType: e.target.value })
            }
          >
            <option value="">-- Select Source Type --</option>
            {sourceTypes.map((type) => (
              <option key={type} value={type}>
                {type.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>

        <button type="button" onClick={handleUpdate}>
          Update Recipe
        </button>
      </form>
    </div>
  );
}

export default EditRecipe;
