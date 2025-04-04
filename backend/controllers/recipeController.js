const Recipe = require("../models/recipeModel");



const createRecipe = async (req, res) => {
  try {
    const {
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage, // URL of image
      imageType, // url or image_upload
      sourceType,
      author,
      // author: const author = req.user._id this id will come from the token,
    } = req.body;
    let newRecipe = new Recipe({
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage: recipeImage || '', // Set to empty string if no image
      imageType: recipeImage ? imageType : '', // Set type only if image exists
      sourceType,
      author,
      // author: const author = req.user._id this id will come from the token,
    });
    // Save the new recipe to the database
    await newRecipe.save();
    res.status(201).json({ msg: 'Recipe is added', newRecipe });
  } catch (error) {
    console.error('Error creating recipe:', error);
    res.status(500).json({ msg: 'Failed to add recipe', error });
  }
};

module.exports =createRecipe;