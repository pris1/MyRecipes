import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import '../styles/Register.css';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const apiUrl = import.meta.env.VITE_API_URL;
  console.log('API URL:', apiUrl);

  const navigate = useNavigate();

  //handlechange text
  function handleTextLogin() {
    navigate('/login');
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (name === 'username') setUsername(value);
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
  }

  //form validation
  function validationForm() {
    if (!username || !email || !password) {
      setMessage('All fields are required');
      return false;
    }

    if (username.length < 3) {
      setMessage('Username must be at least 3 characters');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage('Please enter a valid email address');
      return false;
    }

    if (password.length < 6) {
      setMessage('Password must be at least 6 characters');
      return false;
    }
    return true;
  }

  async function handleRegister(e) {
    e.preventDefault();

    if (!validationForm()) {
      return;
    }

    try {
      const newUserInfo = { username, email, password };

      await axios.post(`${apiUrl}/users/register`, newUserInfo);

      setMessage('Registration successful!');
      setUsername('');
      setEmail('');
      setPassword('');

      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      console.error('Full error:', error);
      console.error('Error toJSON:', error.toJSON?.());

      if (error.response?.status === 409) {
        setMessage('User already exists. Please login.');
      } else if (error.response?.data?.msg) {
        setMessage(error.response.data.msg);
      } else {
        setMessage('An error occurred. Please try again.');
      }
    }
  }

  return (
    <div>
      <form onSubmit={handleRegister}>
        <h3>Register</h3>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={username}
          onChange={handleChange}
        />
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
        <input type="submit" value="Register" />
        <p className="login-link">
          Already have an account? <span onClick={handleTextLogin}>Login</span>
        </p>
      </form>
      {/* Display success or error messages */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default Register;
