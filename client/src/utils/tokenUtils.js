import { jwtDecode } from 'jwt-decode';

export function decodeValidToken(token) {
  // 1. Check if a token exists.
  if (!token) {
    return null;
  }

  try {
    // 2. Decode the token.
    const decodedToken = jwtDecode(token);

    // 3. Retrieve the expiration time.
    const expirationTime = decodedToken.exp;

    // 4. Check if the expiration time is a valid number.
    if (!Number.isFinite(expirationTime)) {
      return null;
    }

    // 5. Get the current time in seconds.
    const currentTime = Date.now() / 1000;

    // 6. Check if the token has expired.
    if (expirationTime <= currentTime) {
      return null;
    }

    // 7. Return the decoded payload.
    return decodedToken;
  } catch {
    // Return null if the token cannot be decoded.
    return null;
  }
}
