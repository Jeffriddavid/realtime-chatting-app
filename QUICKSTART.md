# Quick Start Guide

## If the app is not displaying:

### Step 1: Install Dependencies (if not already done)
```bash
npm install
```

### Step 2: Start the Application

**Option A: Run both server and client together (Recommended)**
```bash
npm run dev
```

**Option B: Run separately in two terminals**

Terminal 1 (Server):
```bash
npm run server
```

Terminal 2 (Client):
```bash
npm run client
```

### Step 3: Open Browser
Navigate to: **http://localhost:3000**

### Troubleshooting:

1. **Blank page?**
   - Check browser console (F12) for errors
   - Make sure both server (port 3001) and client (port 3000) are running
   - Verify dependencies are installed: `npm list`

2. **Connection errors?**
   - Ensure the server is running on port 3001
   - Check if port 3001 is already in use
   - Try restarting both server and client

3. **Styling not working?**
   - Tailwind CSS should compile automatically with Vite
   - Check if `postcss.config.js` and `tailwind.config.js` exist
   - Clear browser cache and reload

4. **Module not found errors?**
   - Delete `node_modules` folder
   - Run `npm install` again
   - Restart the dev server

### Verify Installation:
```bash
# Check if all packages are installed
npm list --depth=0

# Should show:
# express, react, react-dom, socket.io, socket.io-client, etc.
```
