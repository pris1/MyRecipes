const express = require('express');
const cors = require('cors');
const dbconnection = require('./config/connection');
const mongoose = require('mongoose');

const recipeRoutes = require('./routes/recipeRoutes');
const userRoutes = require('./routes/userRoutes');

// Initialize the express app
const app = express();

// Enable CORS with explicit configuration for your frontend domain
const corsOptions = {
  origin: 'https://myrecipesaregood.netlify.app', // your frontend domain
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true, // if you need to send cookies or authorization headers
};

// Apply the CORS middleware globally
app.use(cors(corsOptions));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// Middleware to parse JSON bodies
app.use(express.json());

// Use your routes
app.use('/recipes', recipeRoutes);
app.use('/users', userRoutes);

// Handle unmatched routes
app.use((req, res, next) => {
  res.status(404).json({ msg: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: 'Something went wrong!', error: err.message });
});

// Start the server
const port = process.env.PORT || 4000;
app.listen(port, (err) => {
  if (err) {
    console.error('Error starting server:', err);
  } else {
    console.log(`Server is listening on port ${port}`);
  }
});
