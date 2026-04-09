# Backend - Authentication Controllers

This file handles all authentication logic.

## Controllers

### `register(req, res)`
**POST /api/auth/register**

Creates a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Validation:**
- All fields required
- Passwords must match
- Email must be unique
- Password minimum length: 6

### `login(req, res)`
**POST /api/auth/login**

Authenticates user with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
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

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### `logout(req, res)`
**POST /api/auth/logout**

Clears authentication (frontend removes token).

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

### `getCurrentUser(req, res)`
**GET /api/auth/me** (Protected)

Gets current authenticated user data.

**Headers Required:**
```
Authorization: Bearer {token}
```

**Response (Success):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

## Error Handling

All errors return JSON with:
```json
{
  "success": false,
  "message": "Error description",
  "error": "error details"
}
```

Status Codes:
- 201: Resource created successfully
- 200: Success
- 400: Bad request (validation error)
- 401: Unauthorized (wrong password, token invalid)
- 409: Conflict (email already exists)
- 500: Server error

