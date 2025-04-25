import { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/RecipeOfTheDay.css';

function RecipeOfTheDay() {
  const [recipeOfTheDay, setRecipeOfTheDay] = useState(null);

  // Fetch recipe when the component mounts
  useEffect(() => {
    const fetchRecipeOfTheDay = async () => {
      try {
        const response = await axios.get(
          'https://www.themealdb.com/api/json/v1/1/random.php'
        );

        if (response.data.meals && response.data.meals.length > 0) {
          const recipe = response.data.meals[0];
          setRecipeOfTheDay(recipe); // Store it in state
          console.log('Recipe of the Day:', recipe);
        } else {
          console.error('No meals found in the response');
        }
      } catch (error) {
        console.error('Error fetching Recipe of the Day:', error);
      }
    };

    fetchRecipeOfTheDay(); // Call the function inside useEffect
  }, []); // Empty dependency array means this effect runs once when the component mounts

  return (
    <div className="recipe-of-the-day">
      {recipeOfTheDay ? (
        <div className="recipe-details">
          <h2>🌟 Recipe of the Day</h2>
          <h3>{recipeOfTheDay.strMeal}</h3>
          <img
            src={recipeOfTheDay.strMealThumb}
            alt={recipeOfTheDay.strMeal}
            className="recipe-image"
          />
          <p>
            <strong>Category:</strong> {recipeOfTheDay.strCategory}
          </p>
          <p>
            <strong>Area:</strong> {recipeOfTheDay.strArea}
          </p>
          <p>
            <strong>Instructions:</strong> {recipeOfTheDay.strInstructions}
          </p>
        </div>
      ) : (
        <div>Loading recipe...</div> // Show loading text until the recipe is fetched
      )}
    </div>
  );
}

export default RecipeOfTheDay;
