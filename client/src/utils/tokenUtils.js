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

export function handleUnauthorized(error, requestToken, navigate) {
  // 1. Check whether the backend returned a 401 response.
  if (error?.response?.status !== 401) {
    return false;
  }

  // 2. Check whether the rejected token is still the stored token.
  if (localStorage.getItem('token') === requestToken) {
    // 3. Remove the rejected token.
    localStorage.removeItem('token');

    // 4. Redirect the user to the login page.
    navigate('/login', { replace: true });
  }

  // 5. Indicate that the unauthorized response has been handled.
  return true;
}
