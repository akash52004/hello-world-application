
import { useState } from 'react';
import './Login.css';

const API_URL = 'http://localhost:8000';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const csrfResponse = await fetch(`${API_URL}/api/csrf/`, {
        credentials: 'include'
      });

      if (!csrfResponse.ok) {
        throw new Error('Unable to obtain CSRF token');
      }

      const csrfToken = document.cookie
        .split('; ')
        .find(row => row.startsWith('csrftoken='))
        ?.split('=')[1];

      if (!csrfToken) {
        throw new Error('CSRF token not found');
      }

      const endpoint = isRegister ? 'register' : 'login';

      const response = await fetch(`${API_URL}/api/${endpoint}/`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': decodeURIComponent(csrfToken)
        },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      if (isRegister) {
        setIsRegister(false);
        setError('Account created successfully. Please log in.');
        setPassword('');
      } else {
        onLogin(data.username);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Hello World Application</h1>
        <p>{isRegister ? 'Create your account' : 'Login to continue'}</p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        {error && <p className="login-message">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading
            ? 'Please wait...'
            : isRegister
              ? 'Create Account'
              : 'Login'}
        </button>

        <p className="toggle-auth">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}
          <span onClick={() => {
            setIsRegister(!isRegister);
            setError('');
          }}>
            {isRegister ? ' Login' : ' Register'}
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
