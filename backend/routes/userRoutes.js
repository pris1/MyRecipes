const express = require('express');
const router = express.Router();

const { createUser } = require('../controllers/userController');

// Recipe routes
router.post('/create', createUser);

module.exports = router;
