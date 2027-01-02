const mongoose = require("mongoose");

//______________userSchema__________
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // Helps enforce unique users (at DB level)
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  favorites: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipe',
    },
  ],
},
{
  timestamps: true
});

//________________user model____________
const User = mongoose.model('User', userSchema);

module.exports= User;