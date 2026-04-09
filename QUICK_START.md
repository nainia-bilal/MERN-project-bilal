# Quick Start Guide - MERN Authentication

Get your MERN authentication project up and running in minutes!

## 📋 Prerequisites
- Node.js v14+ installed
- MongoDB (local or MongoDB Atlas)
- Git (optional)

---

## 🚀 Quick Setup (5 minutes)

### Step 1: MongoDB Setup

**Option A: Local MongoDB**
```bash
# Windows
mongod

# Mac
brew services start mongodb-community
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update `MONGODB_URI` in server/.env

### Step 2: Backend Setup

```bash
# Navigate to server
cd server

# Install dependencies
npm install

# Create .env file with content:
# PORT=5000
# CLIENT_URL=http://localhost:5173
# MONGODB_URI=mongodb://localhost:27017/mern-auth
# JWT_SECRET=your_jwt_secret_key_change_in_production

# Start server
npm run dev
```

✅ Server running on `http://localhost:5000`

### Step 3: Frontend Setup

```bash
# In another terminal, navigate to client
cd client

# Install dependencies
npm install

# Create .env file with content:
# VITE_API_BASE_URL=http://localhost:5000

# Start frontend
npm run dev
```

✅ Frontend running on `http://localhost:5173`

---

## ✨ Test the Application

1. **Open browser:** http://localhost:5173
2. **Click "Register"** - Create a new account
3. **Fill in form:**
   - Name: `John Doe`
   - Email: `john@example.com`
   - Password: `password123`
   - Confirm Password: `password123`
4. **Click Register** - You're now logged in!
5. **Click your name** in navbar to see welcome message
6. **Click Logout** - You're logged out

---

## 📁 Project Structure

```
MERN-project-with-jadara-G2/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/        # Navbar, Footer, Hero, etc
│   │   ├── pages/            # Home, Login, Register, About
│   │   ├── context/          # AuthContext for auth state
│   │   └── App.jsx           # Main routing
│   ├── .env                  # Frontend config
│   └── package.json
│
├── server/                    # Node.js + Express Backend
│   ├── models/              # MongoDB schemas (User)
│   ├── controllers/         # Auth logic
│   ├── routes/              # API endpoints
│   ├── middleware/          # JWT verification
│   ├── server.js            # Entry point
│   ├── .env                 # Backend config
│   └── package.json
```

---

## 🔐 How Authentication Works

### User Registration Flow
```
User fills form
    ↓
POST /api/auth/register
    ↓
Backend hashes password with bcryptjs
    ↓
Save user to MongoDB
    ↓
Generate JWT token
    ↓
Send token + user data
    ↓
Frontend stores token in localStorage
    ↓
User logged in! ✅
```

### User Login Flow
```
User enters credentials
    ↓
POST /api/auth/login
    ↓
Backend finds user by email
    ↓
Compare passwords
    ↓
Generate JWT token
    ↓
Send token + user data
    ↓
Frontend stores token
    ↓
User logged in! ✅
```

### Protected API Calls
```
GET /api/auth/me
+ Header: Authorization: Bearer {token}
    ↓
Backend verifies token
    ↓
Return user data
    ↓
Success! ✅
```

---

## 🛠️ File Descriptions

### Frontend Key Files

**`src/context/AuthContext.jsx`**
- Global authentication state management
- Handles login, register, logout
- Stores token in localStorage
- Provides `useAuth()` hook

**`src/pages/Login.jsx`**
- Login form component
- Email and password inputs
- Displays errors
- Redirects on success

**`src/pages/Register.jsx`**
- Registration form component
- Name, email, password, confirm password
- Password validation
- Redirects on success

**`src/components/Navbar.jsx`**
- Shows different links based on auth state
- Logged out: Home, About, Login, Register
- Logged in: Home, About, Welcome {Name}, Logout

**`src/components/ProtectedRoute.jsx`**
- Wraps routes that need authentication
- Redirects to login if not authenticated
- Shows loading state

### Backend Key Files

**`models/User.js`**
- MongoDB schema for users
- Automatically hashes passwords
- Methods to compare passwords

**`controllers/authController.js`**
- `register()` - Create new user
- `login()` - Authenticate user
- `logout()` - Clear session
- `getCurrentUser()` - Get user profile

**`routes/authRoutes.js`**
- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/logout`
- GET `/api/auth/me` (protected)

**`middleware/authMiddleware.js`**
- Verifies JWT token
- Extracts user ID from token
- Protects routes

---

## 🐛 Troubleshooting

### Issue: "Cannot POST /api/auth/register"
**Solution:** Make sure backend is running (`npm run dev` in server folder)

### Issue: "Failed to connect to MongoDB"
**Solution:** 
- Check MongoDB is running
- Verify MONGODB_URI in .env
- Try MongoDB Atlas

### Issue: CORS Error
**Solution:**
- Ensure CLIENT_URL in server/.env is correct
- Default is `http://localhost:5173`

### Issue: "Token is not valid"
**Solution:**
- Try logging in again
- Clear localStorage and refresh
- Check JWT_SECRET hasn't changed

---

## 📚 API Testing

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123","confirmPassword":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Get Current User:**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman
1. Download Postman
2. Create POST request to `http://localhost:5000/api/auth/login`
3. Set Body → raw → JSON
4. Paste: `{"email":"john@example.com","password":"password123"}`
5. Send and copy the token
6. Create GET request to `http://localhost:5000/api/auth/me`
7. Set Header → Authorization → Bearer {token}

---

## 🚀 Next Steps

1. **Deploy:** Try deploying to Vercel (frontend) and Heroku/Render (backend)
2. **Add Features:** Password reset, email verification, profile page
3. **Database:** Switch to MongoDB Atlas if using local MongoDB
4. **Security:** Change JWT_SECRET in production

---

## 📞 Need Help?

Check these files for more details:
- `MERN_AUTHENTICATION_GUIDE.md` - Complete documentation
- Backend README files in `models/`, `controllers/`, `routes/`
- Code comments in components and controllers

**Happy coding! 🎉**
