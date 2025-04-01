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
      type: String,
      default: '.',
    }, // Optional field, can default to empty string if not provided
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

//_____________post recipe________________________
const createRecipe = async (req, res) => {
  try {
    const {
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage,
      sourceType,
      author,
      // author: const author = req.user._id this id will come from the token,
    } = req.body;
    let newRecipe = new Recipe({
      recipeTitle,
      recipeCategory,
      ingredients,
      steps,
      recipeImage,
      sourceType,
      author,
      // author: const author = req.user._id this id will come from the token,
    });
    // Save the new recipe to the database
    await newRecipe.save();
    res.send({ msg: 'Recipe is added', newRecipe });
  } catch (error) {
    console.log(error);
    res.send('Failed to add recipe');
  }
};

app.post('/recipes/create', createRecipe);

//app is listening on the port below
app.listen(port, () =>
  console.log(`Server is start listening on port ${port}`)
);
