const express = require('express');
const router = express.Router();

const {
  createRecipe,
  getRecipesFromAllUsers,
  getRecipesByAuthor,
  getRecipeById, // Updated to match the function name in controller
} = require('../controllers/recipeController');

// Recipe routes
router.post('/create', createRecipe);

router.get('/', getRecipesFromAllUsers); // This matches the controller function name
router.get('/by-author', getRecipesByAuthor);
router.get('/:id', getRecipeById);

module.exports = router;
