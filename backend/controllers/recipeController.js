const mongoose = require('mongoose');

const Recipe = require('../models/recipeModel');
//Import the validator
const {
  isNonEmptyStringArray,
  isValidImageUrl,
} = require('../utils/recipeValidation');

//_____________post recipe________________________
const createRecipe = async (req, res) => {
  try {
    const userId = req.user.userId;

    const {
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage, // URL of image
    } = req.body ?? {};

    // Validate the recipe title before Mongoose type casting.
    if (typeof recipeTitle !== 'string' || recipeTitle.trim().length === 0) {
      return res.status(400).json({
        msg: 'Recipe title must be a non-blank string.',
      });
    }

    // Validate ingredients and steps before Mongoose type casting.
    if (!isNonEmptyStringArray(ingredients) || !isNonEmptyStringArray(steps)) {
      return res.status(400).json({
        msg: 'Ingredients and steps must be non-empty arrays of non-blank strings.',
      });
    }

    // Validate the optional image URL before Mongoose type casting.
    if (!isValidImageUrl(recipeImage)) {
      return res.status(400).json({
        msg: 'Please enter a valid HTTP or HTTPS image URL.',
      });
    }
    // Create the new recipe with the provided data
    let newRecipe = new Recipe({
      recipeTitle, //from the req.body
      recipeCategory, //from the req.body
      ingredients, //from the req.body
      steps, //from the req.body
      recipeImage: recipeImage || '', // Ensure recipeImage is a URL, or set to empty string if not provided//from the req.body
      sourceType: 'typing', // Manual recipe entry is the only supported MVP creation method.
      author: userId, //from the token ie req.user=decodedToken=playload objecct added to the request object
    });

    // Save the new recipe to the database
    await newRecipe.save();
    res.status(201).json({ msg: 'Recipe is added successfully', newRecipe });
  } catch (error) {
    // Handle invalid recipe data.
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        msg: 'Invalid recipe data.',
      });
    }

    // Log the error name on the server without exposing internal details.
    console.error('Error creating recipe:', error.name);
    return res.status(500).json({ msg: 'Failed to add recipe' });
  }
};

//______________________get recipes____________________________
//___________get recipes from all users_______
const getRecipesFromAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;

    const skip = (page - 1) * limit;

    const searchQuery = req.query.search || ''; // Get the search term

    // Search by title or ingredients
    const query = {
      $or: [
        { recipeTitle: { $regex: searchQuery, $options: 'i' } },
        { ingredients: { $elemMatch: { $regex: searchQuery, $options: 'i' } } },
        { recipeCategory: { $regex: searchQuery, $options: 'i' } },
      ],
    };

    const totalCount = await Recipe.countDocuments();
    const totalPages = Math.ceil(totalCount / limit);

    const retrievedRecipes = await Recipe.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      msg: 'Recipes succesfully retrieved',
      retrievedRecipes,
      totalPages,
    });
  } catch (error) {
    console.error('Error retrieving community recipes:', error.name);
    return res.status(500).json({ msg: 'Error retrieving recipes' });
  }
};

//____________________-Get recipes by a specific author with pagination________________
const getRecipesByAuthor = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Pagination Parameters
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;

    const skip = (page - 1) * limit;

    // Retrieve the recipes for the user with pagination
    const totalCount = await Recipe.countDocuments({ author: userId });
    const totalPages = Math.ceil(totalCount / limit);

    const userRecipes = await Recipe.find({ author: userId })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      msg: 'Recipes successfully retrieved',
      userRecipes,
      totalPages,
    });
  } catch (error) {
    console.error('Error retrieving user recipes:', error.name);
    return res.status(500).json({ msg: 'Error retrieving recipes' });
  }
};

//_______________get a single recipe by id for the viewFullRecipe button frontend_______________________________
const getRecipeById = async (req, res) => {
  try {
    const id = req.params.id;

    // Validate the recipe ID format.
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        msg: 'Invalid recipe ID.',
      });
    }

    // Fetch the recipe by ID, populating the author with only the 'username'
    const recipe = await Recipe.findById(id).populate('author', 'username');

    // Check if the recipe exists
    if (!recipe) {
      return res.status(404).json({ msg: 'Recipe not found' });
    }

    // Send back the recipe as JSON
    res.status(200).json(recipe);
  } catch (error) {
    console.error('Error fetching recipe:', error.name);
    return res.status(500).json({ msg: 'Error retrieving recipe' });
  }
};

//___________Update a recipe (owner only)_____________
const updateRecipe = async (req, res) => {
  try {
    const recipeId = req.params.id;

    // Validate the recipe ID format.
    if (!mongoose.isObjectIdOrHexString(recipeId)) {
      return res.status(400).json({
        msg: 'Invalid recipe ID.',
      });
    }
    const userId = req.user.userId; // from verifyToken middleware

    // 2. Extract fields from the request body
    const { recipeTitle, recipeCategory, recipeImage, ingredients, steps } =
      req.body ?? {};

    // Validate the recipe title before Mongoose type casting.
    if (typeof recipeTitle !== 'string' || recipeTitle.trim().length === 0) {
      return res.status(400).json({
        msg: 'Recipe title must be a non-blank string.',
      });
    }

    // Validate ingredients and steps before Mongoose type casting.
    if (!isNonEmptyStringArray(ingredients) || !isNonEmptyStringArray(steps)) {
      return res.status(400).json({
        msg: 'Ingredients and steps must be non-empty arrays of non-blank strings.',
      });
    }
    // Validate the optional image URL before Mongoose type casting.
    if (!isValidImageUrl(recipeImage)) {
      return res.status(400).json({
        msg: 'Please enter a valid HTTP or HTTPS image URL.',
      });
    }

    // 3. Create the updatedFields object
    const updatedFields = {
      recipeTitle,
      recipeCategory,
      recipeImage,
      ingredients,
      steps,
    };
    // 4. Update the recipe in the database
    // Authorization: update only a recipe owned by the authenticated user.
    // Enable schema validation
    const updatedRecipe = await Recipe.findOneAndUpdate(
      {
        _id: recipeId,
        author: userId,
      },
      updatedFields, // Pass the updated fields here
      { new: true, runValidators: true }, // Return the updated document
    );

    // 5. Return the updated recipe to the client
    if (updatedRecipe) {
      return res
        .status(200)
        .json({ msg: 'Recipe successfully updated', updatedRecipe });
    } else {
      // Return 404 for both missing and non-owned recipes.
      return res.status(404).json({ msg: 'Recipe not found' });
    }
  } catch (error) {
    // Handle invalid recipe data.
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        msg: 'Invalid recipe data',
        status: false,
      });
    }
    // Log unexpected errors on the server.
    console.error('Error updating recipe:', error.name);
    return res.status(500).send({
      msg: 'Unable to update the recipe. Please try again later.',
      status: false,
    });
  }
};

//___________________Delete a recipe (owner only)________________________________
const deleteRecipe = async (req, res) => {
  try {
    //Retrieve the two IDs.
    const id = req.params.id;
    // Validate the recipe ID format.
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        msg: 'Invalid recipe ID.',
      });
    }

    const userId = req.user.userId; // from verifyToken middleware

    // Authorization: delete only if the recipe exists AND belongs to the logged-in user.
    // Matching both fields in one query prevents users from deleting each other's recipes.
    const deletedRecipe = await Recipe.findOneAndDelete({
      _id: id,
      author: userId,
    });

    if (deletedRecipe) {
      return res
        .status(200)
        .json({ msg: 'Deleted successfully', deletedId: deletedRecipe._id });
    } else {
      // Return 404 for both missing and non-owned recipes.
      return res.status(404).json({ msg: 'Recipe not found' });
    }
  } catch (error) {
    console.error('Error deleting recipe:', error.name);
    return res.status(500).json({
      msg: 'Unable to delete the recipe. Please try again later.',
      status: false,
    });
  }
};

//______________________Save Recipe of the Day for logged-in user______________________________
const saveRecipeOfTheDay = async (req, res) => {
  try {
    const userId = req.user.userId; // Get the user from the token

    // The recipe data passed in the request body
    const {
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage,
      sourceType,
    } = req.body;

    // Create a new recipe document to save
    let newRecipe = new Recipe({
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage,
      sourceType,
      author: userId, // Associate the recipe with the user
    });

    // Save the recipe to the database
    await newRecipe.save();

    res.status(201).json({ msg: 'Recipe saved successfully', newRecipe });
  } catch (error) {
    console.error('Error saving recipe:', error.name);
    res.status(500).json({ msg: 'Failed to save recipe' });
  }
};

module.exports = {
  createRecipe,
  getRecipesFromAllUsers,
  getRecipesByAuthor,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  saveRecipeOfTheDay,
};
