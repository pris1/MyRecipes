const express = require('express');
const router = express.Router();

const {
  createRecipe,
  getRecipesFromAllUsers,
  getRecipesByAuthor,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  fetchExternalRecipes, // Updated to match the function name in controller
} = require('../controllers/recipeController');
const verifyToken = require('../authMiddelware/auth');

// Recipe routes
router.post('/create', verifyToken, createRecipe);

router.get('/', getRecipesFromAllUsers); // This matches the controller function name
// router.get('/by-author', getRecipesByAuthor);
router.get('/user', verifyToken, getRecipesByAuthor);

// Specific route FIRST
router.get('/api-recipes', fetchExternalRecipes);

// Dynamic route AFTER
router.get('/:id', getRecipeById); //route for the viewFullrecipe component in React and or view button on the frontend

router.put('/update/:id', verifyToken, updateRecipe);

router.delete('/delete/:id', verifyToken, deleteRecipe); //route for the delete button in React

module.exports = router;
