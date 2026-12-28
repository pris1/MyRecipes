const express = require('express');
const router = express.Router();

const { rateLimit } = require('express-rate-limit');

const { registerUser, loginUser } = require('../controllers/userController');

// Limit repeated unsuccessful login requests.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    msg: 'Too many login attempts. Please try again later.',
  },
});

// User routes
router.post('/register', registerUser);

//Protect the login route
router.post('/login', loginLimiter, loginUser);

module.exports = router;
