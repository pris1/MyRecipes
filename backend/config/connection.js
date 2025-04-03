const express = require("express");
const { default: mongoose } = require('mongoose');
const uri = process.env.MONGODB_URI;

//___________database________________
main()
  .then(() => console.log('Database is connected'))
  .catch((err) => console.log('Database connection failed', err));

async function main() {
  await mongoose.connect(uri);
}
//module.exports = main maybe later if we want to use it anywhere 
