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
      setMessage('Please fill in all fields');
    }
    return false;
  }

  async function handleRegister(e) {
    e.preventDefault();
    try {
      const newUserInfo = {
        username,
        email,
        password,
      };
      if (username === '' || email === '' || password === '') {
        setMessage('Please fill in all fields');
        return; // Exit early if fields are not filled
      }

      const res = await axios.post(`${apiUrl}/users/register`, newUserInfo);
      setMessage('Registration successful!'); // Show success message

      // Clear input fields
      setUsername('');
      setEmail('');
      setPassword('');

      // console.log(res.data);
      // console.log(res.data.msg);
    } catch (error) {
      setMessage('An error occurred. Please try again.'); // Show error message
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
        <p>
          Already have an account? <span onClick={handleTextLogin}>Login</span>
        </p>
      </form>
      {/* Display success or error messages */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default Register;
