const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const User = require('../models/userModel');

const saltRounds = Number(process.env.SALT_ROUNDS) || 10;

//________create user route_______
//______________pesudo code registering a new user__________
// _________________Register_________________
/**
 * Registration workflow:
 *
 * 1. Validate that username, email and password are provided as text.
 * 2. Trim the username; trim and lowercase the email.
 * 3. Check required fields, username length and email format.
 * 4. Require at least 15 password characters and no more than 72 UTF-8 bytes.
 * 5. Check whether the email is already registered (409 if so).
 * 6. Hash the password using bcrypt.
 * 7. Save the new user with the standard "user" role.
 * 8. Return a successful registration response (201).
 * 9. Handle duplicate database keys with a 409 response.
 * 10. Handle unexpected errors without exposing sensitive details.
 */

const registerUser = async (req, res) => {
  try {
    let { username, email, password } = req.body || {};

    // Validate input types.
    if (
      typeof username !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    ) {
      return res.status(400).json({
        msg: 'All fields are required and must be text.',
      });
    }

    // Normalize username and email.
    username = username.trim();
    email = email.trim().toLowerCase();

    // Check for empty fields.
    if (!username || !email || !password) {
      return res.status(400).json({
        msg: 'All fields are required.',
      });
    }
    // Validate username length.
    if (username.length > 50) {
      return res.status(400).json({
        msg: 'Username must not exceed 50 characters.',
      });
    }

    // Validate email format.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email) || email.length > 254) {
      return res.status(400).json({
        msg: 'Please enter a valid email address.',
      });
    }

    // Validate password length.
    if ([...password].length < 15) {
      return res.status(400).json({
        msg: 'Password must contain at least 15 characters.',
      });
    }

    // Prevent bcrypt password truncation.
    if (Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({
        msg: 'Password exceeds the maximum length.',
      });
    }
    const isEmailFound = await User.findOne({ email });

    if (isEmailFound) {
      return res.status(409).json({
        msg: 'User already exists. Please login.',
      });
    }

    //create new user and save it in the database
    //hash the password first
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role: 'user',
    });

    await newUser.save(); // May still fail if somehow a duplicate slips through

    return res.status(201).json({ msg: 'Registered successfully' });
  } catch (error) {
    // Handle duplicate email registration.
    if (error.code === 11000) {
      //11000 is the mongodb duplicate key error code
      return res.status(409).json({ msg: 'Email already registered.' });
    }

    // Log unexpected errors without exposing sensitive details.
    console.error('Error registering user:', error.name);
    return res.status(500).json({ msg: 'Failed to register user' });
  }
};

// ______________Login a user____________
/**
 * Login workflow:
 *
 * 1. Validate that email and password are provided as text.
 * 2. Trim and normalize the email address.
 * 3. Check required fields and the password byte-length limit.
 * 4. Search the database for the registered user.
 * 5. If the user does not exist, return a generic 401 response.
 * 6. Compare the supplied password with the stored bcrypt hash.
 * 7. If the password is incorrect, return the same generic 401 response.
 * 8. If authentication succeeds, generate a JWT valid for one hour.
 * 9. Return the token and a successful login response.
 * 10. Handle unexpected errors without exposing sensitive details.
 */
const loginUser = async function (req, res) {
  try {
    let { email, password } = req.body || {};

    // Validate input types.
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        msg: 'Email and password are required and must be text.',
      });
    }

    // Normalize email.
    email = email.trim().toLowerCase();

    // Check for empty fields.
    if (!email || !password) {
      return res.status(400).json({
        msg: 'Email and password are required.',
      });
    }

    // Prevent bcrypt password truncation.
    if (Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({
        msg: 'Password exceeds the maximum length.',
      });
    }

    // Check if the user exists
    let alreadyRegisteredUser = await User.findOne({ email });

    if (!alreadyRegisteredUser) {
      return res.status(401).json({
        msg: 'Invalid email or password.',
      });
    }

    // Compare password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      alreadyRegisteredUser.password,
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        msg: 'Invalid email or password.',
      });
    }

    //_______________token_____________________
    // Generate JWT token
    let payload = {
      userId: alreadyRegisteredUser._id,
      username: alreadyRegisteredUser.username,
      email: alreadyRegisteredUser.email,
    };

    const token = jwt.sign(payload, process.env.SECRET_KEY, {
      expiresIn: '1h',
    });
    res.status(200).json({
      msg: 'Login successful',
      token,
    });
  } catch (error) {
    console.error('Error logging in:', error.name);
    return res.status(500).json({ msg: 'Login failed' });
  }
};

module.exports = {
  registerUser,
  loginUser,
};
