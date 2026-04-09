# Backend - Authentication Routes

This folder contains all authentication-related API routes.

## Routes Overview

### Public Routes

#### POST `/api/auth/register`
Register a new user account.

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

#### POST `/api/auth/login`
Login with existing credentials.

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### POST `/api/auth/logout`
Logout user (clears token on frontend).

```bash
curl -X POST http://localhost:5000/api/auth/logout
```

### Protected Routes

#### GET `/api/auth/me`
Get current authenticated user information.

**Required Header:**
```
Authorization: Bearer {jwt_token}
```

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

## Middleware

### `authMiddleware.js`
Verifies JWT token in Authorization header.

**How it works:**
1. Extracts token from `Authorization: Bearer {token}`
2. Verifies token signature using JWT_SECRET
3. Decodes token to get user ID
4. Attaches user data to request
5. Passes control to next middleware/controller

**Usage in routes:**
```javascript
router.get('/protected-route', authMiddleware, controller);
```

## Token Format

JWT tokens contain:
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "iat": 1705329000,
  "exp": 1705933800
}
```

- `userId`: MongoDB user ID
- `iat`: Issued at timestamp
- `exp`: Expiration timestamp (7 days)

## Error Responses

### 401 - Unauthorized
```json
{
  "success": false,
  "message": "No token, authorization denied"
}
```

```json
{
  "success": false,
  "message": "Token is not valid"
}
```

### 400 - Bad Request
```json
{
  "success": false,
  "message": "All fields are required"
}
```

## Security Headers

All responses include CORS headers configured in server.js:
```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET,POST,PUT,PATCH,DELETE,OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

