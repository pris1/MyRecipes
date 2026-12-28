const express = require('express');
const cors = require('cors');
require('dotenv').config(); // loads env vars into process.env
// Validate required environment variables.
if (!process.env.SECRET_KEY?.trim()) {
  console.error('Missing required environment variable: SECRET_KEY');
  process.exit(1);
}

if (!process.env.MONGODB_URI?.trim()) {
  console.error('Missing required environment variable: MONGODB_URI');
  process.exit(1);
}
const dbconnection = require('./config/connection');
const mongoose = require('mongoose');

const recipeRoutes = require('./routes/recipeRoutes');
const userRoutes = require('./routes/userRoutes');

// Initialize the express app
const app = express();

// Enable CORS only for local development
app.use(
  cors({
    origin: 'http://localhost:5173', // React dev server (local)
    credentials: true,
  }),
);

// Enable CORS with explicit configuration for your frontend domain
// benefits of this setup Works locally with your React dev server (http://localhost:5173) and Works on production with your Netlify frontend
// const allowedOrigins = [
//   'http://localhost:5173',
//   'https://myrecipesaregood.netlify.app',
// ];

// const corsOptions = {
//   origin: function (origin, callback) {
//     if (!origin || allowedOrigins.includes(origin)) {
//       callback(null, true);
//     } else {
//       callback(new Error('Not allowed by CORS'));
//     }
//   },
//   methods: ['GET', 'POST', 'PUT', 'DELETE'],
//   credentials: true,
// };

// Apply the CORS middleware globally
// app.use(cors(corsOptions));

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
  console.error('Unhandled server error:', err.name);
  return res.status(500).json({ msg: 'Something went wrong!' });
});

// Start the server
const port = process.env.PORT || 4000;
app.listen(port, (err) => {
  if (err) {
    console.error('Error starting server:', err.name, err.code);
  } else {
    console.log(`Server is listening on port ${port}`);
  }
});
