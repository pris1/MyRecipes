const express = require('express');
//create a router object/section to handle everything to do with routes
const router = express.Router();

const {
  createRecipe,
  getAllRecipesOfOneUser,
} = require('../controllers/recipeController');

//_______________recipe routes______________
router.post('/create', createRecipe);
router.get('/', getAllRecipesOfOneUser);

module.exports = router;
