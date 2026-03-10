# Real-Time Chat Application

A beautiful, modern real-time chat application built with React, Tailwind CSS, and Socket.io.

## Features

- 💬 Real-time messaging
- 👥 Online users list
- ⌨️ Typing indicators
- 🎨 Modern, responsive UI with Tailwind CSS
- 🚀 Fast and lightweight

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

**IMPORTANT:** You must run the development server. You cannot open `index.html` directly in a browser.

### Option 1: Run both server and client together (Recommended)
```bash
npm run dev
```

This will start:
- Server on `http://localhost:3001`
- Client on `http://localhost:3000`

### Option 2: Run separately

**Terminal 1** - Start the server:
```bash
npm run server
```

**Terminal 2** - Start the client:
```bash
npm run client
```

## Usage

1. **Make sure both server and client are running**
2. Open your browser and navigate to **`http://localhost:3000`**
3. Enter your username to join the chat
4. Start chatting in real-time!

## Troubleshooting

### If you see a blank page:

1. **Check if the dev server is running:**
   - You should see Vite output in the terminal
   - Look for: `Local: http://localhost:3000`

2. **Check browser console (F12):**
   - Look for any error messages
   - Check Network tab for failed requests

3. **Verify ports are available:**
   - Port 3000 (client) and 3001 (server) should be free
   - If ports are in use, you'll see an error

4. **Reinstall dependencies if needed:**
   ```bash
   rm -rf node_modules
   npm install
   ```

## Project Structure

```
realtime-chat-project/
├── server.js              # Socket.io server
├── src/
│   ├── components/
│   │   ├── ChatWindow.jsx
│   │   ├── LoginForm.jsx
│   │   ├── MessageList.jsx
│   │   ├── MessageInput.jsx
│   │   └── UsersList.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Technologies Used

- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.io** - Real-time bidirectional event-based communication
- **Vite** - Fast build tool and dev server
- **Express** - Web server framework

## License

MIT
