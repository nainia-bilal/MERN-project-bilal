# Backend - User Model

This file contains the MongoDB schema for user authentication.

## User Schema

```javascript
{
  name: String (required),
  email: String (required, unique, lowercase),
  password: String (required, hashed, minlength: 6),
  createdAt: Date (default: now)
}
```

## Key Features

### Pre-save Hook
- Automatically hashes password using bcryptjs before saving
- Only hashes if password is new or modified
- Salt rounds: 10 (high security)

### Methods

#### `comparePassword(enteredPassword)`
- Compares entered password with stored hash
- Returns boolean (true if match, false if no match)
- Used during login

## Example Usage

```javascript
const User = require('./models/User');

// Creating a user
const newUser = new User({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123' // Will be hashed automatically
});
await newUser.save();

// Comparing passwords
const user = await User.findOne({ email: 'john@example.com' });
const isMatch = await user.comparePassword('password123'); // true
```

## Security

- Passwords are automatically hashed on save
- Bcryptjs with 10 salt rounds prevents rainbow table attacks
- Email is unique to prevent duplicate accounts
- Password field is not returned in queries by default (use `.select('+password')` if needed)

