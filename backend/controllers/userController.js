const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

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
      return res.json({ msg: `All fields are required` });
    }
    let isEmailFound = await User.findOne({ email });

    if (isEmailFound) {
      return res.json({
        msg: 'User already exists. Please login.',
      });
    }

    //create new user and save it in the database
    //hash the password first
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log(hashedPassword);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role: 'user',
    });

    await newUser.save();

    return res.status(200).json({ msg: 'Registered successfully' });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ msg: 'Failed to register user', error });
  }
};

module.exports = { registerUser };
