const mongoose = require("mongoose");

//______________userSchema__________
const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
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
});

//________________user model____________
const User = mongoose.model('User', userSchema);

module.exports= User;