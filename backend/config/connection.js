const express = require('express');
const { default: mongoose } = require('mongoose');
const uri = process.env.MONGODB_URI;

//___________database________________
main()
  .then(() => console.log('Database is connected'))
  .catch((err) => console.error('Database connection failed:', err.name));

async function main() {
  await mongoose.connect(uri);
}
//module.exports = main maybe later if we want to use it anywhere
