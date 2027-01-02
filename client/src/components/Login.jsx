import { useState } from 'react';
import axios from 'axios';
import '../styles/Register.css';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false); // ✅ NEW state
  const [loading, setLoading] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  function handleTextRegister() {
    navigate('/register');
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
  }

  function validationForm() {
    if (!email || !password) {
      setIsError(true); // ✅ show as error
      setMessage('All fields are required');
      setTimeout(() => setMessage(''), 3000);
      return false;
    }
    return true;
  }

  async function handleLogin(e) {
    e.preventDefault();

    if (!validationForm()) return;

    setLoading(true);

    try {
      const UserInfo = { email, password };

      const res = await axios.post(`${apiUrl}/users/login`, UserInfo);

      setIsError(false); // ✅ success style
      setMessage('Login successful!');
      setEmail('');
      setPassword('');
      localStorage.setItem('token', res.data.token);
      setTimeout(() => setMessage(''), 3000);

      navigate('/my-recipes');
    } catch (error) {
      setIsError(true); // ✅ error style
      if (error.response?.data?.msg) {
        setMessage(error.response.data.msg);
      } else {
        setMessage('An error occurred. Please try again.');
      }
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setLoading(false);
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
        <p className="register-link">
          Don’t have an account?{' '}
          <span onClick={handleTextRegister}>Register</span>
        </p>
      </form>

      {message && (
        <p style={{ color: isError ? 'red' : 'green', marginTop: '10px' }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default Login;
