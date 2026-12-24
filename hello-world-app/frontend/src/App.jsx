
import { useEffect, useState } from 'react';
import './App.css';
import Login from './Login';

const API_URL = 'http://localhost:8000';

function App() {
  const [loggedInUser, setLoggedInUser] = useState(
    sessionStorage.getItem('loggedInUser')
  );

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const currentPath = window.location.pathname;

  const apiEndpoints = [
    '/api/hello/',
    '/api/greet/akash/',
    '/api/message/'
  ];

  useEffect(() => {
    if (!loggedInUser || !apiEndpoints.includes(currentPath)) {
      return;
    }

    const fetchMessage = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${API_URL}${currentPath}`);

        if (!response.ok) {
          throw new Error('Unable to fetch API response');
        }

        const data = await response.text();
        setMessage(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMessage();
  }, [loggedInUser, currentPath]);

  const handleLogin = (username) => {
    sessionStorage.setItem('loggedInUser', username);
    setLoggedInUser(username);
  };

  if (!loggedInUser) {
    return <Login onLogin={handleLogin} />;
  }

  // Home page: display only the application title
  if (currentPath === '/') {
    return (
      <div className="App">
        <h1>Hello World Application</h1>
      </div>
    );
  }

  // Display only the response of the requested API
  if (apiEndpoints.includes(currentPath)) {
    return (
      <div className="App">
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        {!loading && !error && <h1>{message}</h1>}
      </div>
    );
  }

  return (
    <div className="App">
      <h1>Page not found</h1>
    </div>
  );
}

export default App;
