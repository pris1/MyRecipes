const mongoose = require('mongoose');
const {
  isNonEmptyStringArray,
  isValidImageUrl,
} = require('../utils/recipeValidation');

//_______________recipe schema___________
const recipeSchema = new mongoose.Schema(
  {
    recipeTitle: {
      type: String,
      required: true,
      trim: true,
    },
    recipeCategory: {
      type: String,
      required: true,
      enum: ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Soup', 'Snack'],
    },
    ingredients: {
      type: [String],
      required: true,
      validate: {
        validator: isNonEmptyStringArray,
        message: 'Ingredients must contain at least one non-blank string.',
      },
    },
    steps: {
      type: [String],
      required: true,
      validate: {
        validator: isNonEmptyStringArray,
        message: 'Steps must contain at least one non-blank string.',
      },
    },
    recipeImage: {
      type: String, //URL string
      required: false, // Image is optional but should be a URL if provided
      trim: true,
      validate: {
        validator: isValidImageUrl,
        message: 'Invalid image URL format.',
      },
    },
    sourceType: {
      type: String,
      enum: [
        'typing',
        'api',
        'ai_generated',
        'scanned_doc',
        'email',
        'web_scraped',
        'voice_input',
        'cookbook',
        'social_media',
        'family_tradition',
      ],
      required: true,
    },
    author: {
      type: mongoose.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true },
);

//________________recipe model____________
const Recipe = mongoose.model('Recipe', recipeSchema);

//exporting the constructor or model
module.exports = Recipe;
