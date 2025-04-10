//importing the express module
const express = require('express');
const cors = require('cors');
const dbconnection = require('./config/connection');
const mongoose = require('mongoose');

const recipeRoutes = require('./routes/recipeRoutes');
const userRoutes = require('./routes/userRoutes');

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
app.use('/users', userRoutes);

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
