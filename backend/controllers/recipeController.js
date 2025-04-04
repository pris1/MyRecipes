const Recipe = require("../models/recipeModel");

const createRecipe = async (req, res) => {
  try {
    const {
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage, // URL of image
      sourceType,
      author,
      // author: const author = req.user._id this id will come from the token,
    } = req.body;

    // Create the new recipe with the provided data
    let newRecipe = new Recipe({
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage: recipeImage || '', // Ensure recipeImage is a URL, or set to empty string if not provided
      sourceType,
      author,
      // author: const author = req.user._id this id will come from the token,
    });

    // Save the new recipe to the database
    await newRecipe.save();
    res.status(201).json({ msg: 'Recipe is added successfully', newRecipe });
  } catch (error) {
    console.error('Error creating recipe:', error);
    res.status(500).json({ msg: 'Failed to add recipe', error });
  }
};

module.exports =createRecipe;