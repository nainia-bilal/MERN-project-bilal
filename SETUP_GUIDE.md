# 📖 Complete Setup & Installation Guide

## 📋 Prerequisites

Before you begin, make sure you have installed:

1. **Node.js** (v14 or higher)
   - Download: https://nodejs.org/
   - Check: `node --version` and `npm --version`

2. **MongoDB** (Local or Cloud)
   - **Local:** https://www.mongodb.com/try/download/community
   - **Cloud:** https://www.mongodb.com/cloud/atlas (Free tier available)

3. **Git** (Optional, for version control)
   - Download: https://git-scm.com/

4. **Code Editor** (Recommended: VS Code)
   - Download: https://code.visualstudio.com/

## 🗄️ Database Setup

### Option A: Local MongoDB

1. **Download & Install**
   - Go to: https://www.mongodb.com/try/download/community
   - Choose your operating system
   - Follow installation wizard
   - Accept default settings

2. **Start MongoDB** (Windows)
   ```bash
   mongod
   ```
   
   **Mac/Linux:**
   ```bash
   brew services start mongodb-community
   # or
   mongod --dbpath /usr/local/var/mongodb
   ```

3. **Verify Connection**
   ```bash
   mongo
   # or (newer version)
   mongosh
   ```

### Option B: MongoDB Atlas (Recommended for Production)

1. **Create Account**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Click "Try Free"
   - Sign up with email

2. **Create Cluster**
   - Choose "M0 Free Tier"
   - Select region (closest to you)
   - Create cluster

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Create username and password
   - Choose "Read and write to any database"
   - Add user

4. **Get Connection String**
   - Go to "Databases"
   - Click "Connect" on your cluster
   - Choose "Connect using MongoDB Compass" or "Connect your application"
   - Copy the connection string
   - Replace `<password>` and `<username>` with your credentials
   - Example: `mongodb+srv://user:pass@cluster.mongodb.net/mern-auth`

## 🏃 Getting Started

### Step 1: Navigate to Project

```bash
cd MERN-project-with-jadara-G2
```

### Step 2: Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file (skip if already exists)
# The file should contain:
# PORT=5000
# CLIENT_URL=http://localhost:5173
# MONGODB_URI=mongodb://localhost:27017/mern-auth
# JWT_SECRET=your_jwt_secret_key_change_in_production

# Start development server
npm run dev
```

**Expected Output:**
```
Server listening on port 5000
MongoDB connected successfully
```

✅ Backend is now running on `http://localhost:5000`

**Keep this terminal open!**

### Step 3: Frontend Setup (Open NEW Terminal)

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Create .env file (skip if already exists)
# The file should contain:
# VITE_API_BASE_URL=http://localhost:5000

# Start development server
npm run dev
```

**Expected Output:**
```
VITE v8.0.1  ready in 234 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

✅ Frontend is now running on `http://localhost:5173`

### Step 4: Open in Browser

```
http://localhost:5173
```

You should see the login/register page!

## 🧪 Complete Testing Instructions

### 1️⃣ Test Registration

**Steps:**
1. Click "Get Started" or "Register" button
2. Fill in the registration form:
   ```
   Name: John Doe
   Email: john@example.com
   Password: password123
   Confirm Password: password123
   ```
3. Click "Register"
4. You should be redirected to the home page
5. Your name "John Doe" should appear in the navbar

**If something went wrong:**
- Check browser console (F12 → Console tab)
- Check terminal for errors
- Ensure backend is running
- Verify MongoDB is connected

### 2️⃣ Test Navigation

**Navbar Links:**
- [ ] Click "Home" → Should show hero section
- [ ] Click "About" → Should show about page
- [ ] Click "Contact" → Should show contact form
- [ ] Your name appears in navbar with "Logout" button

### 3️⃣ Test Logout & Login

**Steps:**
1. Click "Logout" button in navbar
2. You should be redirected to home page
3. Try to click "Home" again
4. You should be redirected to login page
5. Go to "Login" page
6. Enter credentials:
   ```
   Email: john@example.com
   Password: password123
   ```
7. Click "Login"
8. You should be logged in and see home page

### 4️⃣ Test Protected Route

**Steps:**
1. Make sure you're logged out
2. Directly visit: `http://localhost:5173/`
3. You should be automatically redirected to `/login`
4. Login with your credentials
5. Now you can access home page

### 5️⃣ Test Contact Form

**Steps:**
1. Click "Contact" in navbar
2. Fill out the contact form:
   ```
   Name: Test User
   Email: test@example.com
   Subject: Test Message
   Message: This is a test message
   ```
3. Click "Send Message"
4. You should see a green success message
5. Form should clear automatically
6. Success message should disappear after 3 seconds

### 6️⃣ Test Form Validation

**Try invalid inputs:**
- [ ] Leave fields empty → Should show "required" messages
- [ ] Enter invalid email → Should show validation error
- [ ] Password doesn't match confirm → Should show error
- [ ] Try registering with existing email → Should show "email already in use"

## 🔧 Configuration & Customization

### Change Server Port

**File:** `server/.env`
```env
PORT=3000      # Change from 5000
```

### Change Database

**Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/my-database
```

**MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database-name
```

### Change Frontend API URL

**File:** `client/.env`
```env
VITE_API_BASE_URL=http://your-backend-url:5000
```

### Customize App Name

**File:** `client/src/components/Navbar.jsx`
```jsx
<Link to="/" className="text-2xl font-bold">
  MyApp  {/* Change this */}
</Link>
```

### Change Logo/Branding

**Colors in Navbar:** `client/src/components/Navbar.jsx`
```jsx
<nav className="bg-gradient-to-r from-blue-600 to-blue-800">
  {/* Change from-blue-600 and to-blue-800 */}
</nav>
```

## 📝 Available Commands

### Frontend Commands

```bash
cd client

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

### Backend Commands

```bash
cd server

# Start with auto-reload (development)
npm run dev

# Start production server
npm start

# Run tests (if configured)
npm test
```

## 🔒 Security Configuration

### Change JWT Secret (IMPORTANT for Production!)

**File:** `server/.env`
```env
JWT_SECRET=super_secret_key_change_this_in_production
```

Change `super_secret_key_change_this_in_production` to a strong random string:
```bash
# Generate a secure secret on Linux/Mac:
openssl rand -base64 32

# Windows PowerShell:
[Convert]::ToBase64String((1..32 | ForEach-Object {Get-Random -Maximum 256}))
```

### Enable HTTPS (For Production)

Use Let's Encrypt (free SSL certificate)
- Nginx / Apache: Use Certbot
- Node.js: Use `node-https` or Cloudflare

## 🚀 Production Deployment

### Build React App

```bash
cd client
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy Options

1. **Heroku** (Free tier available)
   - Add Profile with build commands
   - Set environment variables
   - Deploy with git push

2. **Vercel** (Frontend)
   - Import GitHub repo
   - Auto-deploys on push
   - Free tier available

3. **AWS** (Full-stack)
   - EC2 for backend
   - S3 + CloudFront for frontend
   - RDS for MongoDB (Atlas recommended)

4. **DigitalOcean** (Budget-friendly)
   - Droplet for Node.js backend
   - Spaces for static frontend
   - Managed databases available

## 🐛 Common Issues & Solutions

### Issue: "Cannot find module 'express'"

**Solution:**
```bash
cd server
npm install
```

### Issue: "MongoDB connection failed"

**Solution:**
1. Ensure MongoDB is running:
   ```bash
   mongod
   ```
2. Check MONGODB_URI in .env
3. For Atlas: Check IP whitelist

### Issue: "CORS error"

**Solution:**
1. Verify CLIENT_URL in server/.env
2. Frontend must be on http://localhost:5173
3. Restart server after env changes

### Issue: "Port 5000 already in use"

**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

Or change PORT in `.env`:
```env
PORT=5001
```

### Issue: "Token is not valid"

**Solution:**
- Token may have expired (7 days)
- Clear localStorage: Open DevTools → Application → Storage → Clear All
- Login again

### Issue: Form won't submit

**Solution:**
1. Check browser console for errors
2. Verify backend is running
3. Check network tab in DevTools
4. Verify all required fields are filled

## 📱 Mobile Testing

### Test on Phone/Tablet

1. Get your computer's IP:
   ```bash
   # Windows
   ipconfig
   # Mac/Linux
   ifconfig
   ```

2. Start frontend on your IP:
   ```bash
   # Note your IPv4 address (e.g., 192.168.1.100)
   # Update client .env:
   VITE_API_BASE_URL=http://192.168.1.100:5000
   ```

3. On your phone, visit:
   ```
   http://192.168.1.100:5173
   ```

## 🧹 Cleanup/Reset

### Clear All Data

```bash
# Delete all users from MongoDB
# Use MongoDB Compass or:
# mongo
# > use mern-auth
# > db.users.deleteMany({})
```

### Clear Browser Storage

```
DevTools (F12) → Application → Storage → Clear All
```

### Reinstall Dependencies

```bash
# Frontend
cd client
rm -rf node_modules package-lock.json
npm install

# Backend
cd server
rm -rf node_modules package-lock.json
npm install
```

## 📚 Additional Resources

- **MongoDB Tutorials:** https://docs.mongodb.com/manual/
- **Express.js Docs:** https://expressjs.com/
- **React Docs:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/docs
- **JWT Debugging:** https://jwt.io/

## ✅ Verification Checklist

- [ ] Node.js and npm installed
- [ ] MongoDB running
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can see login page at localhost:5173
- [ ] Can register new account
- [ ] Can login and see home page
- [ ] Navbar shows username after login
- [ ] Can logout and be redirected
- [ ] Trying to access home when logged out redirects to login
- [ ] Contact form submits and shows success

## 🎉 You're All Set!

Your MERN authentication app is ready to use. Start developing and have fun! 

**Next Steps:**
1. Explore the codebase
2. Customize colors and styling
3. Add more features
4. Deploy to production
5. Share your project!

---

**Happy Coding! 🚀**
