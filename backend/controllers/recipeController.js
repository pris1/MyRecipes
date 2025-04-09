const Recipe = require('../models/recipeModel');

//_____________post recipe________________________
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

//______________________get recipes____________________________
//___________get recipes from all users_______
const getRecipesFromAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;

    const skip = (page - 1) * limit;

    const totalCount = await Recipe.countDocuments();
    const totalPages = Math.ceil(totalCount / limit);

    const retrievedRecipes = await Recipe.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      msg: 'Recipes succesfully retrieved',
      retrievedRecipes,
      totalPages,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error retrieving recipes', error });
  }
};

// Get recipes by a specific author with pagination
const getRecipesByAuthor = async (req, res) => {
  try {
    const author = req.query.author?.trim();

    // Build a query object only if author is provided
    const query = author ? { author: new RegExp(`^${author}$`, 'i') } : {};

    const recipes = await Recipe.find(query);

    res.status(200).json({
      msg: 'Recipes retrieved successfully',
      recipes,
    });
  } catch (error) {
    res.status(500).json({ msg: 'Error retrieving recipes', error });
  }
};

//_______________get a single recipe by id_______________________________
const getRecipeById = async (req, res) => {
  try {
    // const { id } = req.params;
    const id = req.params.id;
    const recipe = await Recipe.findById(id);

    if (!recipe) {
      return res.status(404).json({ msg: 'Recipe not found' });
    }

    res.status(200).json(recipe);
  } catch (error) {
    console.error('Error fetching recipe:', error);
    res.status(500).json({ msg: 'Error retrieving recipe', error: error.message });
  }
};

module.exports = {
  createRecipe,
  getRecipesFromAllUsers,
  getRecipesByAuthor,
  getRecipeById,
};
