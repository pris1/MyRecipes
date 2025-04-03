//importing the express module
const express = require('express');
const cors = require('cors');
// const dbconnection = require("./config/connection");since we are not using dbconnection anyhwer its good to
require('./config/connection');
const { default: mongoose } = require('mongoose');

const Recipe = require('./models/recipeModel');
const User = require('./models/userModel');

//initializing the express and port
const app = express();
const port = 4000;

//middleware/parser
app.use(express.json());
// Enable CORS for all origins
app.use(cors());

// Function to validate the recipe image URL
const isValidUrl = (url) => {
  const regex = /^(https?:\/\/)?([\w-]+)\.([a-z]{2,})/;
  return regex.test(url);
};

//_____________post recipe________________________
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

app.post('/recipes/create', createRecipe);

//app is listening on the port below
app.listen(port, () =>
  console.log(`Server is start listening on port ${port}`)
);
