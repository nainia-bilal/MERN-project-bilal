# ⚡ Quick Reference Guide

## 🚀 Get Started in 3 Steps

### Step 1: Start Backend
```bash
cd server
npm run dev
```
**Output:** `Server listening on port 5000`

### Step 2: Start Frontend (New Terminal)
```bash
cd client
npm run dev
```
**Output:** `Local: http://localhost:5173/`

### Step 3: Open Browser
```
http://localhost:5173
```

---

## 📄 File Locations

| Component | File | Purpose |
|-----------|------|---------|
| App Routing | `client/src/App.jsx` | All routes and providers |
| Auth Context | `client/src/context/AuthContext.jsx` | State management |
| Login Page | `client/src/pages/Login.jsx` | Login form |
| Register | `client/src/pages/Register.jsx` | Sign up form |
| Home Page | `client/src/pages/Home.jsx` | Protected dashboard |
| About | `client/src/pages/About.jsx` | About page |
| Contact | `client/src/pages/Contact.jsx` | Contact form |
| Navbar | `client/src/components/Navbar.jsx` | Navigation |
| Footer | `client/src/components/Footer.jsx` | Footer |
| Auth Routes | `server/routes/authRoutes.js` | API endpoints |
| Auth Controller | `server/controllers/authController.js` | Logic |
| User Model | `server/models/User.js` | Database schema |
| Server | `server/server.js` | Express app |

---

## 🔌 API Quick Reference

### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User
```
GET /api/auth/me
Authorization: Bearer <your_token>
```

---

## 🛠 Common Commands

### Frontend
```bash
npm run dev      # Start development
npm run build    # Build for production
npm run lint     # Check code style
```

### Backend
```bash
npm run dev      # Start with auto-reload
npm start        # Start production
```

---

## 🔒 Important Files to Know

| File | Purpose |
|------|---------|
| `server/.env` | Server config (PORT, MongoDB URI, JWT) |
| `client/.env` | Client config (API URL) |
| `server/server.js` | Express server entry |
| `client/src/main.jsx` | React entry point |

---

## ⚙️ Configuration

### Change Port
**File:** `server/.env`
```env
PORT=3000
```

### Change Database
**Local:** 
```env
MONGODB_URI=mongodb://localhost:27017/mern-auth
```

**Atlas:**
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
```

---

## 🧪 Quick Test Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] Can see login page
- [ ] Can register new account
- [ ] Redirected to home after register
- [ ] Username appears in navbar
- [ ] Can logout
- [ ] Trying to access home redirects to login
- [ ] Can login again
- [ ] Contact form works

---

## 🐛 Troubleshooting Quick Guide

| Problem | Solution |
|---------|----------|
| Blank page | Check browser console (F12) |
| "Cannot POST /api/..." | Backend not running |
| CORS error | Check CLIENT_URL in server/.env |
| "MongoDB connection failed" | Start mongod |
| "Port already in use" | Change PORT in .env |
| "Token invalid" | Clear localStorage → login again |

---

## 📂 Project Folders Overview

```
client/          → React app (port 5173)
  src/page/      → Page components
  src/comp/      → Reusable components
  src/context/   → Global state
  src/App.jsx    → Main routing
  src/main.jsx   → Entry point

server/          → Node.js app (port 5000)
  controllers/   → Business logic
  models/        → Database schemas
  routes/        → API endpoints
  middleware/    → JWT verification
  server.js      → Express setup
```

---

## 🔑 Key Concepts

### ProtectedRoute
```jsx
<ProtectedRoute>
  <Home />
</ProtectedRoute>
```
Only logged-in users can see Home page.

### AuthContext
```jsx
const { user, token, login, logout, isAuthenticated } = useAuth();
```
Access auth anywhere in the app.

### JWT Token
- Stored in localStorage
- Sent in every API request
- Expires after 7 days
- Contains user ID

### Password Hashing
- Done with bcryptjs
- 10 salt rounds
- Never store plain passwords
- Compare hashedPassword with bcryptjs.compare()

---

## 📱 Responsive Sizes

| Device | Width |
|--------|-------|
| Mobile | < 640px |
| Tablet | 640px - 1024px |
| Desktop | > 1024px |

All components are mobile-first responsive.

---

## 🎨 Color Scheme

| Element | Color |
|---------|-------|
| Navbar | Blue gradient |
| Buttons | Green, Red, Blue |
| Borders | Gray-300 |
| Text | Gray-700 (dark) |
| Background | Gray-50, White |

---

## 💡 Tips & Tricks

1. **View API Requests**
   - Open DevTools (F12)
   - Network tab
   - See all requests/responses

2. **Debug State**
   - React DevTools extension
   - Check Context tab
   - See AuthContext state

3. **Check Database**
   - MongoDB Compass
   - Connect to your database
   - View users collection

4. **View Errors**
   - Browser console (F12)
   - Server terminal
   - Check for stack traces

5. **Test Authorization**
   - Use Postman
   - Add Authorization header
   - Test protected routes

---

## ✅ Pre-Deployment Checklist

- [ ] Change JWT_SECRET in server/.env
- [ ] Update CLIENT_URL for production
- [ ] Use MongoDB Atlas (not local)
- [ ] Update API URL in client/.env
- [ ] Build React: `npm run build`
- [ ] Test production build
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Add error logging
- [ ] Test all flows

---

## 📚 Documentation Files

| File | Content |
|------|---------|
| README.md | Project overview |
| SETUP_GUIDE.md | Detailed setup (75+ steps) |
| QUICK_START.md | 5-minute setup |
| IMPLEMENTATION_COMPLETE.md | What's implemented |
| **This File** | Quick reference |

---

## 🎯 Common Tasks

### Add a new page
1. Create file in `client/src/pages/`
2. Import in `client/src/App.jsx`
3. Add route: `<Route path="/page-name" element={<PageName />} />`
4. Add link in Navbar if needed

### Add a new API endpoint
1. Create controller function in `server/controllers/authController.js`
2. Add route in `server/routes/authRoutes.js`
3. Use in frontend with axios

### Change styling
1. Update Tailwind classes in component
2. Change colors: Edit gradient in Navbar
3. Add animations: Use Tailwind transitions

### Add form field
1. Add to useState in component
2. Add input element with onChange
3. Add to API request body
4. Update backend validation

---

## 🔗 Important Links

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Login: `http://localhost:5173/login`
- Register: `http://localhost:5173/register`
- Home: `http://localhost:5173/`
- About: `http://localhost:5173/about`
- Contact: `http://localhost:5173/contact`

---

## 💼 Production Deployment

### Vercel (Frontend)
```bash
npm run build
# Deploy dist/ folder to Vercel
```

### Heroku (Backend)
```bash
heroku create
git push heroku main
```

### MongoDB Atlas
- Create free cluster
- Configure access
- Get connection string
- Update MONGODB_URI

---

## 🚀 Next Features to Add

1. Email verification
2. Password reset
3. User profile page
4. Settings page
5. Admin dashboard
6. Two-factor auth
7. Social login
8. Notifications

---

**Save this page in your browser for quick reference! 🎉**
