import { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/CommunityRecipesFromAllUsers.css';

function CommunityRecipesFromAllUsers() {
  const [recipes, setRecipes] = useState([]);
  
  async function getRecipesFromAllUsers() {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      let res = await axios.get(`${apiUrl}/recipes`);
      console.log(res.data);
      setRecipes(res.data.retrievedRecipes);
    } catch (error) {
      console.error('Error fetching recipes:', error);
    }
  }

  useEffect(() => {
    getRecipesFromAllUsers();
  }, []);

  return (
    <div>
      <h1>Welcome to our community's recipes!</h1>
      
       {/* Search input and Get API recipe button in a flex container */}
       <div className="search-container">
        <input type="text" id="search" placeholder="Search recipes..." />
        <button className="get-api-button">Get API recipe</button>
      </div>

      {/* Render the list of recipes here */}
      <div className="recipes-grid">
        {recipes && recipes.map((recipe) => (
          <div className="recipe-card" key={recipe._id}>
            <h3>{recipe.recipeTitle}</h3>
            <img src={recipe.recipeImage} alt={recipe.recipeTitle} className="image" />
            <button className="view-button">View</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CommunityRecipesFromAllUsers;
