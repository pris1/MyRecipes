import { useState } from 'react';
import axios from 'axios';
import '../styles/Register.css';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false); // Loading state

  const apiUrl = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  // Handle text redirection to register page
  function handleTextRegister() {
    navigate('/register');
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
  }

  // Form validation
  function validationForm() {
    if (!email || !password) {
      setMessage('Please fill in all fields');
      return false; // Validation fails
    }
    return true; // Validation passes
  }

  async function handleLogin(e) {
    e.preventDefault();

    // Validate the form before submitting
    if (!validationForm()) {
      return;
    }

    setLoading(true); // Show loading state

    try {
      const UserInfo = {
        email,
        password,
      };

      const res = await axios.post(`${apiUrl}/users/login`, UserInfo);
      setMessage('Login successful!');
      setEmail('');
      setPassword('');
      localStorage.setItem('token', res.data.token);
      navigate('/my-recipes');
    } catch (error) {
      setMessage('An error occurred. Please try again.');
    } finally {
      setLoading(false); // Hide loading state
    }
  }

  return (
    <div className="register-form">
      <form onSubmit={handleLogin}>
        <h3>Login</h3>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={password}
          onChange={handleChange}
        />
        <input
          type="submit"
          value={loading ? 'Logging in...' : 'Login'}
          disabled={loading}
        />
        <p>
          Don’t have an account?{' '}
          <span onClick={handleTextRegister}>Register</span>
        </p>
      </form>
      {message && <p>{message}</p>} {/* Display messages */}
    </div>
  );
}

export default Login;
