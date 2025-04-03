const mongoose = require("mongoose");
  
  //_______________recipe schema___________
const recipeSchema = new mongoose.Schema(
  {
    recipeTitle: {
      type: String,
      required: true, // Making recipeTitle required
    },
    recipeCategory: {
      type: String,
      required: true,
      enum: ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Soup', 'Snack'],
    },
    ingredients: {
      type: String,
      required: true,
    },
    steps: {
      type: String,
      required: true,
    },
    recipeImage: {
      type: String, // Can be a URL or Base64 string
      required: false, //image is optional
    }, // Optional field, can default to empty string if not provided
    imageType: {
      type: String,
      enum: ['url', 'image_upload'],
      required: function () {
        //check if recipeImageexists (is not null or undefined)
        if (this.recipeImage) {
          //if recipeimage exists make imagetype required
          return true;
        } else {
          //if recipeimage does not exist imagetype is not reuired
          return false;
        }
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
    // author: {
    //   type: mongoose.Types.ObjectId,
    //   ref: 'User',
    //   required: true,
    // },
    author: String,
  },
  { timestamps: true }
);

//________________recipe model____________
const Recipe = mongoose.model('Recipe', recipeSchema);

//exporting the constructor or model
module.exports = Recipe;