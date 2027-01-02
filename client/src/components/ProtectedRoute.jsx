import { Navigate } from 'react-router-dom';
import { decodeValidToken } from '../utils/tokenUtils';

function ProtectedRoute({ children }) {
  // Retrieve the stored token.
  const token = localStorage.getItem('token');

  // Check whether the token is usable and unexpired.
  const decodedToken = decodeValidToken(token);

  // Redirect to login if there is no usable token.
  if (!decodedToken) {
    return <Navigate to="/login" replace />;
  }

  // Render the protected component.
  return children;
}

export default ProtectedRoute;
