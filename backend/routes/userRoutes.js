const express = require('express');
const router = express.Router();

const { registerUser} = require('../controllers/userController');

// Recipe routes
router.post('/register', registerUser);

module.exports = router;
