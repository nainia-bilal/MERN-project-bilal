# MERN Authentication Project - Complete Guide

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Project Structure](#project-structure)
4. [Setup Instructions](#setup-instructions)
5. [How It Works](#how-it-works)
6. [API Endpoints](#api-endpoints)
7. [Frontend Components](#frontend-components)
8. [Authentication Flow](#authentication-flow)

---

## 🎯 Project Overview

This is a complete **MERN Stack** (MongoDB, Express, React, Node.js) application with **JWT-based authentication**. It includes user registration, login, logout, and protected routes.

### Technology Stack:
- **Frontend:** React 19 + React Router + Axios + Tailwind CSS
- **Backend:** Node.js + Express + MongoDB + Mongoose
- **Authentication:** JWT (JSON Web Tokens) + bcryptjs (Password Hashing)

---

## ✨ Features

✅ **User Registration** - Create new accounts with email and password
✅ **User Login** - Secure login with JWT tokens
✅ **User Logout** - Clear authentication tokens
✅ **Protected Routes** - Backend routes requiring authentication
✅ **JWT Authentication** - Secure token-based authentication
✅ **Password Hashing** - Passwords hashed with bcryptjs
✅ **Responsive Design** - Mobile-friendly UI with Tailwind CSS
✅ **Dynamic Navbar** - Shows different links based on authentication state
✅ **Error Handling** - Comprehensive error messages

---

## 📁 Project Structure

```
MERN-project-with-jadara-G2/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Navigation with auth-based links
│   │   │   ├── Footer.jsx          # Footer component
│   │   │   ├── Hero.jsx            # Hero section on homepage
│   │   │   └── ProtectedRoute.jsx  # Route protection wrapper
│   │   ├── pages/
│   │   │   ├── Home.jsx            # Homepage with features
│   │   │   ├── About.jsx           # About page
│   │   │   ├── Login.jsx           # Login page
│   │   │   └── Register.jsx        # Registration page
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Global auth state management
│   │   ├── App.jsx                 # Main app with routing
│   │   ├── main.jsx                # React entry point
│   │   └── index.css               # Global styles
│   ├── package.json
│   ├── .env                        # Frontend environment variables
│   └── vite.config.js
│
├── server/
│   ├── models/
│   │   └── User.js                 # MongoDB User schema
│   ├── controllers/
│   │   └── authController.js       # Auth logic (register, login, etc)
│   ├── routes/
│   │   └── authRoutes.js           # Auth API endpoints
│   ├── middleware/
│   │   └── authMiddleware.js       # JWT verification middleware
│   ├── package.json
│   ├── server.js                   # Express server entry point
│   ├── .env                        # Backend environment variables
│   └── .env.example
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or cloud)
- npm or yarn

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   npm install
   ```

2. **Create .env file** (copy from .env.example):
   ```
   PORT=5000
   CLIENT_URL=http://localhost:5173
   MONGODB_URI=mongodb://localhost:27017/mern-auth
   JWT_SECRET=your_jwt_secret_key_change_in_production
   ```

3. **Start MongoDB** (if running locally):
   ```bash
   # On Windows
   mongod
   
   # On Mac
   brew services start mongodb-community
   
   # Or use MongoDB Atlas (cloud)
   ```

4. **Start the server:**
   ```bash
   npm run dev  # Runs with nodemon for development
   ```
   Server runs on: `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   npm install
   ```

2. **Create .env file:**
   ```
   VITE_API_BASE_URL=http://localhost:5000
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Frontend runs on: `http://localhost:5173`

---

## 🔐 How It Works

### Authentication Flow

```
User Registration:
┌─────────┐    POST /api/auth/register    ┌─────────┐
│ Browser ├──────────────────────────────→│ Server  │
└─────────┘    (name, email, password)    └────┬────┘
                                               │
                                     ┌─────────▼─────────┐
                                     │ Hash password     │
                                     │ Save user to DB   │
                                     │ Generate JWT      │
                                     └─────────┬─────────┘
                                               │
┌─────────┐    JWT Token + User Data    ┌─────▼────┐
│ Browser │←──────────────────────────────│ Server  │
└─────────┘                               └─────────┘
     │
     └─→ Store token in localStorage
         Update UI with user info
         Redirect to home


User Login:
┌─────────┐    POST /api/auth/login    ┌─────────┐
│ Browser ├───────────────────────────→│ Server  │
└─────────┘    (email, password)       └────┬────┘
                                            │
                                  ┌─────────▼─────────┐
                                  │ Find user by email│
                                  │ Compare password  │
                                  │ Generate JWT      │
                                  └─────────┬─────────┘
                                            │
┌─────────┐    JWT Token + User Data  ┌─────▼────┐
│ Browser │←─────────────────────────────│ Server  │
└─────────┘                            └─────────┘
     │
     └─→ Store token in localStorage
         Update UI with user info
         Redirect to home


Protected Route Access:
┌─────────┐    GET /api/auth/me    ┌─────────┐
│ Browser ├───────────────────────→│ Server  │
└─────────┘    + JWT in Header     └────┬────┘
                                        │
                                ┌───────▼──────┐
                                │ Verify JWT   │
                                │ Get user ID  │
                                └───────┬──────┘
                                        │
                      ┌─────────────────▼────────────────┐
                      │ Token Valid?   │ Token Invalid?  │
                      └──────┬─────────┴────────┬────────┘
                             │                  │
                    ┌────────▼──────┐   ┌───────▼────┐
                    │ Return user   │   │ Deny access│
                    │ info          │   │ (401)      │
                    └───────────────┘   └────────────┘
```

### Password Security

1. When user registers, password is hashed using bcryptjs (salt rounds: 10)
2. Password is never stored in plain text
3. During login, entered password is compared with hashed password
4. Bcryptjs prevents rainbow table attacks

### Token Storage & Lifecycle

1. **JWT Stored:** localStorage (can also use cookies for security)
2. **Token Lifetime:** 7 days
3. **Token Usage:** Sent in Authorization header as `Bearer {token}`
4. **Token Removed:** On logout, token is deleted from localStorage

---

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | `{name, email, password, confirmPassword}` |
| POST | `/api/auth/login` | Login user | `{email, password}` |
| POST | `/api/auth/logout` | Logout (frontend only) | - |
| GET | `/api/auth/me` | Get current user (Protected) | - |

### Example Requests

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Get Current User (Protected):**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 🎨 Frontend Components

### Navbar Component
- Shows **Home, About, Login, Register** when logged out
- Shows **Home, About, User Name, Logout** when logged in
- Responsive design with Tailwind CSS

### Footer Component
- About section
- Quick links
- Contact information
- Copyright notice

### Hero Section
- Welcome message
- Call-to-action buttons (Register, Sign In)
- Gradient background

### ProtectedRoute Component
```jsx
<ProtectedRoute>
  <SomeProtectedPage />
</ProtectedRoute>
```
- Checks if user is authenticated
- Redirects to login if not authenticated
- Shows loading state while checking

### AuthContext
- Global state management for authentication
- `useAuth()` hook for accessing auth data
- Manages token storage and API calls

---

## 🔄 Using AuthContext in Components

```jsx
import { useAuth } from '../context/AuthContext';

export default function MyComponent() {
  const {
    user,                // Current user object
    isAuthenticated,    // Boolean
    token,             // JWT token
    loading,           // Loading state
    login,             // login(email, password)
    register,          // register(name, email, password, confirmPassword)
    logout             // logout()
  } = useAuth();

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {isAuthenticated ? (
        <p>Hello, {user.name}!</p>
      ) : (
        <p>Please sign in</p>
      )}
    </div>
  );
}
```

---

## 🛡️ Security Best Practices

✅ **Password Hashing:** Passwords are hashed with bcryptjs
✅ **JWT Tokens:** Secure token-based authentication
✅ **CORS Enabled:** Restricts requests to authorized domains
✅ **Token Expiration:** Tokens expire after 7 days
✅ **Authorization Header:** Tokens sent in secure HTTP header
✅ **Environment Variables:** Secrets not hardcoded

### Production Recommendations

1. **Use HTTPS** instead of HTTP
2. **Change JWT_SECRET** in production
3. **Store JWT in httpOnly cookies** (more secure than localStorage)
4. **Add rate limiting** to prevent brute force attacks
5. **Use environment-specific configs**
6. **Enable HTTPS only** CORS
7. **Add input validation** on frontend and backend
8. **Monitor authentication attempts**

---

## 🐛 Common Issues & Solutions

### Issue: "MONGODB_URI is missing"
**Solution:** Add `MONGODB_URI` to `.env` file in server directory

### Issue: "VITE_API_BASE_URL is not set"
**Solution:** Add `VITE_API_BASE_URL=http://localhost:5000` to `.env` in client directory

### Issue: CORS Errors
**Solution:** Ensure `CLIENT_URL` in backend .env matches your frontend URL (default: `http://localhost:5173`)

### Issue: "Token is not valid"
**Solution:** Make sure token is in localStorage and hasn't expired. Try registering/logging in again

### Issue: MongoDB Connection Failed
**Solution:** 
- Verify MongoDB is running
- Check connection string in .env
- Try MongoDB Atlas (cloud database) as alternative

---

## 📚 Advanced Features to Add

- Email verification
- Password reset functionality
- Two-factor authentication (2FA)
- Social login (Google, GitHub, etc.)
- User profile page
- Update user information
- Delete account
- Remember me functionality
- Role-based access control (Admin, User, etc.)

---

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements!

---

## 📝 License

This project is open source and available under the MIT License.

---

## 📞 Support

For issues or questions, please create an issue on GitHub or contact the maintainers.

**Happy Coding! 🚀**
