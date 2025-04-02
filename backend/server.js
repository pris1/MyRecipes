//importing the express module
const express = require('express');
const cors = require('cors');
const { default: mongoose } = require('mongoose');
const uri = process.env.MONGODB_URI;

//initializing the express and port
const app = express();
const port = 4000;

//middleware/parser
app.use(express.json());
// Enable CORS for all origins
app.use(cors());

//___________database________________
main()
  .then(() => console.log('Database is connected'))
  .catch((err) => console.log('Database connection failed', err));

async function main() {
  await mongoose.connect(uri);
}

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

// Function to validate the recipe image URL
const isValidUrl = (url) => {
  const regex = /^(https?:\/\/)?([\w-]+)\.([a-z]{2,})/;
  return regex.test(url);
};

//_____________post recipe________________________
const createRecipe = async (req, res) => {
  try {
    const {
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage, // URL of image
      imageType, // url or image_upload
      sourceType,
      author,
      // author: const author = req.user._id this id will come from the token,
    } = req.body;
    let newRecipe = new Recipe({
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage: recipeImage || '', // Set to empty string if no image
      imageType: recipeImage ? imageType : '', // Set type only if image exists
      sourceType,
      author,
      // author: const author = req.user._id this id will come from the token,
    });
    // Save the new recipe to the database
    await newRecipe.save();
    res.status(201).json({ msg: 'Recipe is added', newRecipe });
  } catch (error) {
    console.error('Error creating recipe:', error);
    res.status(500).json({ msg: 'Failed to add recipe', error });
  }
};

app.post('/recipes/create', createRecipe);

//app is listening on the port below
app.listen(port, () =>
  console.log(`Server is start listening on port ${port}`)
);
