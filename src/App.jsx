import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import ChatWindow from './components/ChatWindow';
import LoginForm from './components/LoginForm';

function App() {
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (isLoggedIn && username) {
      const newSocket = io('http://localhost:3001', {
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 10,
        transports: ['websocket', 'polling'],
        timeout: 20000,
      });
      
      newSocket.on('connect', () => {
        console.log('Connected to server');
        newSocket.emit('user-joined', username);
      });

      newSocket.on('connect_error', (error) => {
        console.error('Connection error:', error);
        // Don't show alert immediately, let it retry
        setTimeout(() => {
          if (!newSocket.connected) {
            alert('Could not connect to server. Please make sure the server is running on port 3001.');
          }
        }, 5000);
      });

      newSocket.on('disconnect', (reason) => {
        console.log('Disconnected:', reason);
        if (reason === 'io server disconnect') {
          // Server disconnected the socket, try to reconnect manually
          newSocket.connect();
        }
      });

      setSocket(newSocket);

      return () => {
        if (newSocket.connected) {
          newSocket.close();
        }
      };
    }
  }, [isLoggedIn, username]);

  const handleLogin = (name) => {
    if (name.trim()) {
      setUsername(name.trim());
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    if (socket) {
      socket.close();
      setSocket(null);
    }
    setIsLoggedIn(false);
    setUsername('');
  };

  if (!isLoggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <ChatWindow socket={socket} username={username} onLogout={handleLogout} />
    </div>
  );
}

export default App;
