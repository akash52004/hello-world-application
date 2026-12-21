
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState({
    hello: 'Loading...',
    greet: 'Loading...',
    team: 'Loading...'
  });

  useEffect(() => {
    const fetchMessages = async () => {
      const API_URL = 'https://backend-one-rho-13xoki47je.vercel.app';

      try {
        const [helloResponse, greetResponse, teamResponse] =
          await Promise.all([
            fetch(`${API_URL}/api/hello/`),
            fetch(`${API_URL}/api/greet/akash/`),
            fetch(`${API_URL}/api/message/`)
          ]);

        if (
          !helloResponse.ok ||
          !greetResponse.ok ||
          !teamResponse.ok
        ) {
          throw new Error('API request failed');
        }

        const [helloData, greetData, teamData] =
          await Promise.all([
            helloResponse.json(),
            greetResponse.json(),
            teamResponse.json()
          ]);

        setMessages({
          hello: helloData.message,
          greet: greetData.message,
          team: teamData.message
        });

      } catch (error) {
        setMessages({
          hello: 'Error connecting to Django',
          greet: 'Error connecting to Django',
          team: 'Error connecting to Django'
        });
      }
    };

    fetchMessages();
  }, []);

  return (
    <div className="App">
      <h1>{messages.hello}</h1>
      <h2>{messages.greet}</h2>
      <h2>{messages.team}</h2>
    </div>
  );
}

export default App;
