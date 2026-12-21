
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const API_URL = 'https://hello-world-backend-x7sf.onrender.com';

  const [messages, setMessages] = useState({
    hello: 'Loading...',
    greet: 'Loading...',
    team: 'Loading...'
  });

  const [records, setRecords] = useState([]);

  const fetchMessages = async () => {
    try {
      const responses = await Promise.all([
        fetch(`${API_URL}/api/hello/`),
        fetch(`${API_URL}/api/greet/akash/`),
        fetch(`${API_URL}/api/message/`)
      ]);

      if (responses.some(response => !response.ok)) {
        throw new Error('API request failed');
      }

      const data = await Promise.all(
        responses.map(response => response.json())
      );

      setMessages({
        hello: data[0].message,
        greet: data[1].message,
        team: data[2].message
      });

    } catch (error) {
      console.error(error);
    }
  };

  const fetchRecords = async () => {
    try {
      const response = await fetch(`${API_URL}/api/records/`);

      if (!response.ok) {
        throw new Error('Unable to fetch database records');
      }

      const data = await response.json();
      setRecords(data);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMessages();
    fetchRecords();
  }, []);

  return (
    <div className="App">
      <h1>Hello World Application</h1>

      <h2>{messages.hello}</h2>
      <h2>{messages.greet}</h2>
      <h2>{messages.team}</h2>

      <h2>API Messages Database Records</h2>

      <button onClick={fetchRecords}>
        Refresh Records
      </button>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Endpoint</th>
            <th>Message</th>
            <th>Created At</th>
          </tr>
        </thead>

        <tbody>
          {records.map(record => (
            <tr key={record.id}>
              <td>{record.id}</td>
              <td>{record.endpoint}</td>
              <td>{record.message}</td>
              <td>
                {new Date(record.created_at).toLocaleString()}
              </td>
            </tr>
          ))}

          {records.length === 0 && (
            <tr>
              <td colSpan="4">No records found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
