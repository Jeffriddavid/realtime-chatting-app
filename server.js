const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    methods: ["GET", "POST"],
    credentials: true
  },
  transports: ['websocket', 'polling']
});

// Store connected users
const users = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle user joining
  socket.on('user-joined', (username) => {
    users.set(socket.id, username);
    socket.broadcast.emit('user-joined', {
      username,
      message: `${username} joined the chat`,
      timestamp: new Date().toISOString(),
    });
    
    // Send current users list to the new user
    socket.emit('users-list', Array.from(users.values()));
    
    // Broadcast updated users list to all
    io.emit('users-updated', Array.from(users.values()));
  });

  // Handle incoming messages
  socket.on('chat-message', (data) => {
    const username = users.get(socket.id) || 'Anonymous';
    io.emit('chat-message', {
      ...data,
      username,
      timestamp: new Date().toISOString(),
    });
  });

  // Handle typing indicator
  socket.on('typing', (data) => {
    const username = users.get(socket.id) || 'Anonymous';
    socket.broadcast.emit('typing', {
      username,
      isTyping: data.isTyping,
    });
  });

  // Handle user disconnection
  socket.on('disconnect', () => {
    const username = users.get(socket.id);
    if (username) {
      users.delete(socket.id);
      socket.broadcast.emit('user-left', {
        username,
        message: `${username} left the chat`,
        timestamp: new Date().toISOString(),
      });
      io.emit('users-updated', Array.from(users.values()));
    }
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
