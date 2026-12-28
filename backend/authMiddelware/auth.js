const jwt = require('jsonwebtoken');

//_____________middleware to verify the token_______________________________
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  //checking if there is a token
  if (!authHeader) {
    return res
      .status(401)
      .json({ msg: 'Unauthorized user. No token provided.' });
  }
  // Check the Bearer token format.
  const parts = authHeader.trim().split(/\s+/);

  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer') {
    return res.status(401).json({
      msg: 'Invalid authorization format.',
    });
  }

  // Extract the JWT.
  const clientToken = parts[1];

  try {
    // Decode and verify the token
    // The verified payload includes the user ID and JWT time claims.
    const decodedToken = jwt.verify(clientToken, process.env.SECRET_KEY, {
      algorithms: ['HS256'],
    });

    // Validate the required JWT claims.
    const userId = decodedToken?.userId;

    if (
      typeof userId !== 'string' ||
      !/^[a-f0-9]{24}$/i.test(userId) ||
      !Number.isFinite(decodedToken?.exp)
    ) {
      return res.status(401).json({
        msg: 'Invalid token.',
      });
    }
    req.user = decodedToken;
  } catch (error) {
    console.error('Token verification error:', error.name);
    return res.status(401).json({ msg: 'Invalid or expired token.' });
  }
  next(); // Pass the request object to next middleware or route
};

module.exports = verifyToken;
