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
//test Route GEt request
app.get('/user', function (req, res) {
  res.send('halloP');
});

// Sample GET route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

//app is listening on the port below

app.listen(port, () =>
  console.log(`Server is start listening on port ${port}`)
);
