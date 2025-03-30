
//importing the express module
const express = require('express');
const mongodb = require('mongodb');
const { default: mongoose } = require('mongoose');
const uri = process.env.MONGODB_URI;

//initializing the express and port
const app = express();
const port = 4000;


//middleware/parser
app.use(express.json());

//___________database________________
main()
  .then(() => console.log('Database is connected'))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(uri);
}
//testing
app.get('/user', function (req, res) {
  res.send('halloP');
});

//app is listening on the port below

app.listen(port, () =>
  console.log(`Server is start listening on port ${port}`)
);
