# MERN Authentication App

Full-stack MERN app with JWT auth, Tailwind UI, protected routes.

## Features
- Login/Register with bcrypt/JWT
- Protected Home page
- Modern responsive UI (fixed navbar, mobile hamburger)
- Hero section, Navbar, Footer
- Error/loading states, token persist

## Setup
1. Update server/.env:
   ```
   MONGODB_URI=your_mongodb_atlas_uri
   JWT_SECRET=superlongrandomsecret
   CLIENT_URL=http://localhost:5173
   PORT=5000
   ```
2. cd server && npm install && npm run dev
3. cd client && npm install && npm run dev
4. Open http://localhost:5173
5. Register/login → Home (protected)

## Run
Terminal 1: cd server && npm run dev
Terminal 2: cd client && npm run dev

App ready!
