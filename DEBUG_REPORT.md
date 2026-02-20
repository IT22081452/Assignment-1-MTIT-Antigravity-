
# Debugging and Update Report

This document outlines the bugs found and the updates implemented to improve the robustness and security of the authentication system.

## 1. Authentication Middleware Robustness

**Issues Found:**
- The previous implementation assumed that the `Authorization` header would always be in the format `Bearer <token>`.
- If a client sent a token without the `Bearer ` prefix, or sent a malformed header, `token.split(" ")[1]` would be `undefined`, causing `jwt.verify` to fail with a potentially confusing error or a 500 status in edge cases.

**Update:**
- Modified `backend/middleware/authMiddleware.js`.
- Implemented a check: `if (token.startsWith('Bearer '))`.
- This ensures that if the prefix exists, it is correctly stripped. If not, the token is processed as-is (supporting clients that might send just the token, though `Bearer` is standard).
- Wrapped in a try-catch to catch any verification errors and return a clean `400 Invalid Token`.

**Code Change:**
```javascript
// Before
const verified = jwt.verify(token.split(" ")[1], process.env.TOKEN_SECRET);

// After
let tokenString = token;
if (token.startsWith('Bearer ')) {
    tokenString = token.slice(7, token.length);
}
const verified = jwt.verify(tokenString, process.env.TOKEN_SECRET);
```

## 2. Stateless User Verification (In-Memory Database Fix)

**Issues Found:**
- The application uses an in-memory `users` array which is cleared every time the server restarts.
- However, JWTs are stateless and persist on the client side (in `localStorage`).
- **Bug**: If the server restarts, a client with a valid JWT could request `/api/profile`. The middleware would verifying the token signature (valid), but the controller would return the token payload (e.g., `{ _id: 1, username: 'test' }`) even though the user **no longer exists** in the server's memory.
- This creates a phantom session state where a user appears logged in but cannot perform actions requiring their data.

**Update:**
- Modified `backend/controllers/authController.js` in the `profile` function.
- Added a check: `const user = users.find(u => u.id === req.user._id);`.
- If the user is not found (e.g., after server restart), return `404 User not found`.
- **Bonus Security**: The endpoint now returns the *actual* user data from the "database" (excluding the password) rather than just echoing the token payload. This allows the frontend to display up-to-date user information.

**Code Change:**
```javascript
// Before
const profile = (req, res) => {
    res.send(req.user);
};

// After
const profile = (req, res) => {
    const user = users.find(u => u.id === req.user._id);
    if (!user) return res.status(404).send('User not found');
    const { password, ...userData } = user;
    res.send(userData);
};
```

## 3. Conclusion

These changes significantly improve the system's reliability, especially during development where the server restarts frequently. The middleware is now more resilient to different client implementations, and the profile endpoint guarantees data consistency.
