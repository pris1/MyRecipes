const express = require('express');
const router = express.Router();

const {
  createRecipe,
  getRecipesFromAllUsers, // Updated to match the function name in controller
} = require('../controllers/recipeController');

// Recipe routes
router.post('/create', createRecipe);
router.get('/', getRecipesFromAllUsers); // This matches the controller function name

module.exports = router;
