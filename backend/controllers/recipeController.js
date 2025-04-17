const Recipe = require('../models/recipeModel');
const verifyToken = require('../authMiddelware/auth.js');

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
      sourceType,
    } = req.body;

    // Create the new recipe with the provided data
    let newRecipe = new Recipe({
      recipeTitle, //from the req.body
      recipeCategory, //from the req.body
      ingredients, //from the req.body
      steps, //from the req.body
      recipeImage: recipeImage || '', // Ensure recipeImage is a URL, or set to empty string if not provided//from the req.body
      sourceType, //from the req.body
      author: userId, //from the token ie req.user=decodedToken=playload objecct added to the request object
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
    res.status(500).json({ msg: 'Error retrieving recipes', error });
  }
};

//_______________get a single recipe by id for the viewFullRecipe button frontend_______________________________
const getRecipeById = async (req, res) => {
  try {
    // const { id } = req.params;
    const id = req.params.id;
    const recipe = await Recipe.findById(id);

    res.status(200).json(recipe);
  } catch (error) {
    console.error('Error fetching recipe:', error);
    res
      .status(500)
      .json({ msg: 'Error retrieving recipe', error: error.message });
  }
};

//___________update a recipe for the edit button in the frontend______________
const updateRecipe = async (req, res) => {
  try {
    const recipeId = req.params.id;
    const userId = req.user.userId; // from verifyToken middleware

    //1. Blacklist fields that shouldn`t be updated
    const forbiddenFields = ['_id', 'author', '__v', 'createdAt', 'updatedAt'];
    for (let field of forbiddenFields) {
      if (req.body.hasOwnProperty(field)) {
        return res
          .status(400)
          .json({ msg: `Field "${field}" is not allowed to be updated.` });
      }
    }

    // 2. Whitelist the allowed fields from the request bodyExtract fields from the request body
    const {
      recipeTitle,
      recipeCategory,
      sourceType,
      recipeImage,
      ingredients,
      steps,
    } = req.body;

    // 3. Validation for required fields
    if (!recipeTitle || recipeTitle.trim() === '') {
      return res.status(400).json({ msg: 'Recipe title is required' });
    }
    if (!recipeCategory || recipeCategory.trim() === '') {
      return res.status(400).json({ msg: 'Recipe category is required' });
    }
    if (!sourceType || sourceType.trim() === '') {
      return res.status(400).json({ msg: 'Source type is required' });
    }
    if (
      !ingredients ||
      !Array.isArray(ingredients) ||
      ingredients.length === 0
    ) {
      return res.status(400).json({ msg: 'Ingredients are required' });
    }
    if (!steps || !Array.isArray(steps) || steps.length === 0) {
      return res.status(400).json({ msg: 'Steps are required' });
    }

    //  4. Find the recipe Check if the recipe exists find the existing recipe to check if it exists and belongs to user
    const existingRecipe = await Recipe.findById(recipeId);
    if (!existingRecipe) {
      return res.status(404).json({ msg: 'Recipe not found' });
    }

    // 5. check owners Ensure the logged-in user is the author of the recipeIn MongoDB with Mongoose, author (or any reference to a user) is stored as an ObjectId (a special Mongoose type, not just a plain string).userId, which comes from your token (req.user.userId), is a plain string (like "661f4ba0fd25bcd20413dd9a").So we convert the ObjectId to a string with .toString() to safely compare them.
    if (existingRecipe.author.toString() !== userId) {
      return res.status(403).json({ msg: 'Not authorized' });
    }

    // 6. Build the update object
    const updatedFields = {
      recipeTitle,
      recipeCategory,
      sourceType,
      recipeImage,
      ingredients,
      steps,
    };

    // 7. way 2
    const updatedRecipe = await Recipe.findByIdAndUpdate(
      recipeId,
      updatedFields, // instead of passing each field individually
      { new: true } // return the updated document
    );

    res.status(200).json({ msg: 'Recipe successfully updated', updatedRecipe });
  } catch (error) {
    console.error('Error fetching recipe:', error);
    return res.status(500).send({
      msg: 'Unable to update the book. Our server is currently down. Please try again later.',
      status: false,
    });
  }
};

//___________________for the delete recipe button in the frontend________________________________
const deleteRecipe = async (req, res) => {
  try {
    const id = req.params.id;
    console.log('Deleting recipe with ID:', id); // Log the received ID

    const isRecipeFound = await Recipe.findById(id);

    if (isRecipeFound) {
      const deletedRecipe = await Recipe.findByIdAndDelete(id);
      return res
        .status(200)
        .json({ msg: 'Deleted successfully', deletedId: deletedRecipe._id });
    } else {
      return res.status(400).json({ msg: 'Recipe not found' });
    }
  } catch (error) {
    return res.status(500).json({
      msg: 'Unable to delete the recipe.Our server is currently down.',
      status: false,
      error: error.message,
    });
  }
};

module.exports = {
  createRecipe,
  getRecipesFromAllUsers,
  getRecipesByAuthor,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
};
