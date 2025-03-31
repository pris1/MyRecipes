import React, { useState, useEffect } from 'react';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Fetch data from the backend GET endpoint
    fetch('http://localhost:4000/api/test')
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message); // Set the message from the backend response
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  }, []);

  return (
    <div>
      <h1>Frontend to Backend Test</h1>
      <p>{message || 'Loading...'}</p>
    </div>
  );
}

export default App;
