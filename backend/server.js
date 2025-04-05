//importing the express module
const express = require('express');
const cors = require('cors');
const dbconnection = require('./config/connection');
const { default: mongoose } = require('mongoose');

const Recipe = require('./models/recipeModel');
const User = require('./models/userModel');

const createRecipe = require('./controllers/recipeController');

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

//_____________post recipe________________________
//using app.use to mount router files
app.use('/recipes', recipeRoutes);

//app is listening on the port below
app.listen(4000, (err) => {
  if (err) {
    console.error('Error starting server:', err);
  } else {
    console.log(`Server is start listening on port ${port}`);
  }
});
