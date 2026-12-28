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
1.  check if the provided email, username, and password are all present. If any field is missing, the system will return an error message stating that all fields are required.
2.  Check if there is already a user in the database with the provided email.
- If a user with that email exists, return a message saying "User already exists. Please login."
- If the email does not exist, proceed to the next step.
3. Encrypt the password provided by the user using a secure hashing algorithm like bcrypt.
4. Save the user's information (username, email, and encrypted password) in the database.
5. Return a success message confirming that the user has been successfully registered.
 */

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ msg: `All fields are required` });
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
1. Check if both the email and password are provided.
   - If either field is missing, return an error message stating that both fields are required.
2. Check if there is a user in the database with the provided email.[PRISCA IF THE USER IS ALREADY REGISTERED FINDONE({EMAIL}) ]
   - If no such user is found, return an error message saying "User not found, please register first."
   - If the user is found, proceed to the next step.
3. Compare the entered password with the hashed password stored in the database.
   - If the passwords match, generate a session token (like a JWT) that includes the user's ID and username.
   - Send the token back as part of the response. This token can be used for future authentication requests.
   - If the password does not match, return an error message saying "Wrong password."
 */

const loginUser = async function (req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({ msg: `All fields are required` });
    }

    // Check if the user exists
    let alreadyRegisteredUser = await User.findOne({ email });

    if (!alreadyRegisteredUser) {
      return res

        .status(404)
        .json({ msg: 'User not found, please register first.' });
    }

    // Compare password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      alreadyRegisteredUser.password,
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        msg: 'Wrong password',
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
