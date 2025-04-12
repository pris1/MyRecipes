import { useState } from 'react';
import axios from 'axios';
import '../styles/Register.css';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const apiUrl = import.meta.env.VITE_API_URL;

  const navigate = useNavigate();

  //handlechange text
  function handleTextRegister() {
    navigate('/register');
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
  }

  //form validation
  function validationForm() {
    if (!email || !password) {
      setMessage('Please fill in all fields');
    }
    return false;
  }

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const UserInfo = {
        email,
        password,
      };
      if (email === '' || password === '') {
        setMessage('Please fill in all fields');
        return; // Exit early if fields are not filled
      }

      const res = await axios.post(`${apiUrl}/users/login`, UserInfo);
      setMessage('Login successful!'); // Show success message

      // Clear input fields
      setEmail('');
      setPassword('');
      // console.log(res);
      // console.log(res.data);
      // console.log(res.data.msg);
      console.log(res.data.token);
      
      localStorage.setItem('token', res.data.token);
      navigate('/myrecipes');
    } catch (error) {
      setMessage('An error occurred. Please try again.'); // Show error message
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
        <input type="submit" value="Login" />
        <p>
          Don`t have an account?{' '}
          <span onClick={handleTextRegister}>Register</span>
        </p>
      </form>
      {/* Display success or error messages */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;
