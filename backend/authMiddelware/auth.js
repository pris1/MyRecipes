const jwt = require('jsonwebtoken');

//_____________middleware to verify the token_______________________________
const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log('Authorization Header:', authHeader);

  //checking if there is a token
  if (!authHeader) {
    return res
      .status(401)
      .json({ msg: 'Unauthorized user. No token provided.' });
  }

  const clientToken = authHeader.split(' ')[1];
  console.log(clientToken);

  try {
    // Decode and verify the token
    //this decodedToken = payload + issuedAt/iat
    const decodedToken = jwt.verify(clientToken, process.env.SECRET_KEY);
    req.user = decodedToken;
    next(); // Pass the request object to next middleware or route
  } catch (error) {
    console.error('Token verification error:', error.message);
    return res.status(401).json({ msg: 'Invalid or expired token.' });
  }
};

module.exports = verifyToken;
