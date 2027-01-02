const express = require('express');
const router = express.Router();

const {
  createRecipe,
  getRecipesFromAllUsers,
  getRecipesByAuthor,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  fetchExternalRecipes,
  fetchRecipeOfTheDay,
  saveRecipeOfTheDay, // Updated to match the function name in controller
} = require('../controllers/recipeController');
const verifyToken = require('../authMiddelware/auth');

// Recipe routes
router.post('/create', verifyToken, createRecipe);

router.get('/', getRecipesFromAllUsers); // This matches the controller function name
// router.get('/by-author', getRecipesByAuthor);
router.get('/user', verifyToken, getRecipesByAuthor);

router.get('/:id', getRecipeById); //route for the viewFullrecipe component in React and or view button on the frontend

router.put('/update/:id', verifyToken, updateRecipe);

router.delete('/delete/:id', verifyToken, deleteRecipe); //route for the delete button in React

// POST route to save recipe of the day for the logged-in user
router.post('/save-recipe-of-the-day', verifyToken, saveRecipeOfTheDay);

module.exports = router;
