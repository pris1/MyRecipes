//importing the express module
const express = require('express');
const cors = require('cors');
// const dbconnection = require("./config/connection");since we are not using dbconnection anyhwer its good to
require('./config/connection');
const { default: mongoose } = require('mongoose');

const Recipe = require('./models/recipeModel');
const User = require('./models/userModel');

const createRecipe = require("./controllers/recipeController");

const recipeRoutes = require("./routes/recipeRoutes");

//initializing the express and port
const app = express();

// Use environment variable
const port = process.env.PORT;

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
//using app.use to mount router files
app.use("/recipes", recipeRoutes);

//app is listening on the port below
// app.listen(port, () =>
//   console.log(`Server is start listening on port ${port}`)
// );

app.listen(4000, (err) => {
  if (err) {
    console.error('Error starting server:', err);
  } else {
    console.log(`Server is start listening on port ${port}`);
  }
});
