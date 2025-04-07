//importing the express module
const express = require('express');
const cors = require('cors');
const dbconnection = require('./config/connection');
const mongoose = require('mongoose');

const recipeRoutes = require('./routes/recipeRoutes');

//initializing the express and port
const app = express();

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).send('OK'); // Respond with status 200 to confirm the server is healthy
});

// Use environment variable
const port = process.env.PORT || 4000;

//middleware/parser
app.use(express.json());
// Enable CORS for all origins
app.use(cors());

//_____________post/get recipe________________________
//using app.use to mount router files
app.use('/recipes', recipeRoutes);

//____________get recipes from one user____________
const getRecipesFromOneUser = async (req, res) => {
  try {
// `author` is passed in req.body
const {author} = req.body;

if (!author) {
  return res.status(400).json({msg:'Author is required'});
}

    let retrievedRecipes = await Recipe.find({author});
    res
      .status(200)
      .json({ msg: 'Recipes succesfully retrieved', retrievedRecipes });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error retrieving recipes', error });
  }
};

app.get('/recipes', getRecipesFromOneUser);

// General error handling (for unmatched routes)
app.use((req, res, next) => {
  res.status(404).json({ msg: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: 'Something went wrong!', error: err.message });
});

//app is listening on the port below
app.listen(4000, (err) => {
  if (err) {
    console.error('Error starting server:', err);
  } else {
    console.log(`Server is start listening on port ${port}`);
  }
});
