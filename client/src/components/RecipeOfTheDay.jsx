import { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/RecipeOfTheDay.css';

function RecipeOfTheDay() {
  const [recipeOfTheDay, setRecipeOfTheDay] = useState(null);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true); // Track loading state

  // Fetch recipe when the component mounts (with cleanup)
  useEffect(() => {
    const fetchRecipeOfTheDay = async () => {
      try {
        const response = await axios.get(
          'https://www.themealdb.com/api/json/v1/1/random.php'
        );
        console.log('API Response:', response.data); // Log full response to check structure

        if (response.data.meals && response.data.meals.length > 0) {
          const recipe = response.data.meals[0];
          console.log('Recipe of the Day:', recipe); // Log recipe data
          setRecipeOfTheDay(recipe);
        } else {
          console.error('No meals found in the response');
        }
      } catch (error) {
        console.error('Error fetching Recipe of the Day:', error);
      }
    };

    fetchRecipeOfTheDay(); // Fetch recipe on component mount

    // Optional cleanup to prevent memory leaks if the component is unmounted while fetching
    return () => {
      setIsLoading(false); // Ensure that loading is reset when the component is unmounted
    };
  }, []); // Empty dependency array ensures the effect runs only once on mount

  // Function to save recipe of the day to the database
  const saveRecipe = async () => {
    if (!recipeOfTheDay) return;

    const { strMeal, strCategory, strMealThumb, strInstructions } =
      recipeOfTheDay;

    // Log the relevant fields to check the values
    console.log('strInstructions:', strInstructions); // Log instructions

    // Handle ingredients from the API (strIngredient1, strIngredient2, ..., strIngredientN)
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredientKey = `strIngredient${i}`;
      if (recipeOfTheDay[ingredientKey]) {
        ingredients.push(recipeOfTheDay[ingredientKey].trim());
      }
    }

    // Log ingredients array after processing
    console.log('Formatted ingredients:', ingredients);

    // Handle steps (instructions) from the API
    const steps = strInstructions
      ? strInstructions
          .split('\r\n')
          .map((step) => step.trim())
          .filter((step) => step !== '') // Split, trim, and remove empty steps
      : [];

    // Log steps after processing
    console.log('Formatted steps:', steps);

    const categoryMap = {
      Vegetarian: 'Dinner', // Example mapping, adjust as needed
      Portuguese: 'Lunch',
      // Add more mappings as needed
    };

    const validCategories = [
      'Breakfast',
      'Lunch',
      'Dinner',
      'Dessert',
      'Soup',
      'Snack',
    ];
    const recipeCategory = categoryMap[strCategory] || validCategories[0]; // Default to 'Breakfast'

    const sourceType = 'api'; // Set sourceType to 'api' as required by the backend

    const recipeData = {
      recipeTitle: strMeal,
      recipeCategory, // Use mapped or default category
      ingredients, // Use formatted ingredients array
      steps, // Use formatted steps array
      recipeImage: strMealThumb,
      sourceType, // Set sourceType to 'api'
    };

    // Log the data before posting to backend
    console.log('Recipe data to save:', recipeData);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/recipes/save-recipe-of-the-day`,
        recipeData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`, // Authorization header
          },
        }
      );

      setMessage(response.data.msg); // Success message
    } catch (error) {
      console.error('Error saving recipe:', error);
      setMessage('Failed to save the recipe.');
    }
  };

  return (
    <div className="recipe-of-the-day">
      {isLoading ? (
        <div>Loading recipe...</div> // Show loading text until the recipe is fetched
      ) : recipeOfTheDay ? (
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

          <button onClick={saveRecipe}>Save Recipe to My Collection</button>
          {message && <p>{message}</p>}
        </div>
      ) : (
        <div>No recipe available.</div> // Show a fallback message if no recipe is found
      )}
    </div>
  );
}

export default RecipeOfTheDay;
