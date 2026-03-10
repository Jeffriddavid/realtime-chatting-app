import { useState, useEffect, useRef } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import UsersList from './UsersList';

const ChatWindow = ({ socket, username, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!socket) return;

    socket.on('chat-message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on('user-joined', (data) => {
      setMessages((prev) => [...prev, { ...data, type: 'system' }]);
    });

    socket.on('user-left', (data) => {
      setMessages((prev) => [...prev, { ...data, type: 'system' }]);
    });

    socket.on('users-list', (usersList) => {
      setUsers(usersList);
    });

    socket.on('users-updated', (usersList) => {
      setUsers(usersList);
    });

    socket.on('typing', (data) => {
      if (data.isTyping) {
        setTypingUsers((prev) => {
          if (!prev.includes(data.username)) {
            return [...prev, data.username];
          }
          return prev;
        });
      } else {
        setTypingUsers((prev) => prev.filter((user) => user !== data.username));
      }
    });

    return () => {
      socket.off('chat-message');
      socket.off('user-joined');
      socket.off('user-left');
      socket.off('users-list');
      socket.off('users-updated');
      socket.off('typing');
    };
  }, [socket]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingUsers]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (message) => {
    if (socket && message.trim()) {
      socket.emit('chat-message', {
        message: message.trim(),
      });
    }
  };

  const handleTyping = (isTyping) => {
    if (socket) {
      socket.emit('typing', { isTyping });
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
            💬
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Chat Room</h1>
            <p className="text-sm text-gray-500">Welcome, {username}!</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
        >
          Logout
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          <MessageList
            messages={messages}
            username={username}
            typingUsers={typingUsers}
            messagesEndRef={messagesEndRef}
          />
          <MessageInput
            onSendMessage={handleSendMessage}
            onTyping={handleTyping}
          />
        </div>

        {/* Users Sidebar */}
        <UsersList users={users} currentUser={username} />
      </div>
    </div>
  );
};

export default ChatWindow;
