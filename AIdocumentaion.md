
# Secure Authentication System Documentation

## 1. Project Overview
This project is a secure, full-stack authentication system designed for educational purposes. It demonstrates production-level authentication flows without the complexity of frontend frameworks. It features a **Node.js/Express** backend and a **Vanilla JavaScript/CSS** frontend.

### Key Objectives
- **Security**: Implementation of industry-standard security practices (BCrypt hashing, JWT).
- **Simplicity**: Clean code structure with no database dependency (in-memory storage).
- **User Experience**: Smooth, responsive UI with immediate feedback.

---

## 2. Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Authentication**: 
    - `jsonwebtoken` (JWT) for stateless session management.
    - `bcryptjs` for secure password hashing.
- **Validation**: `joi` for request data validation.
- **Utilities**: `dotenv` for environment variable management, `cors` for cross-origin resource sharing.

### Frontend
- **HTML5**: Semantic structure.
- **CSS3**: Custom styling with Flexbox, CSS Variables, and responsive design.
- **JavaScript (ES6+)**: `fetch` API for backend communication, DOM manipulation for UI updates.

---

## 3. Project Structure
The project is divided into two distinct parts:

```
/Mtit assiment
├── backend/                # Server-side logic
│   ├── controllers/        # Request handlers (auth logic)
│   ├── middleware/         # Middleware (JWT verification)
│   ├── routes/             # API route definitions
│   ├── utils/              # Helper functions (validation)
│   ├── server.js           # Entry point
│   ├── .env                # Secret keys and config
│   └── package.json        # Dependencies
│
├── frontend/               # Client-side UI
│   ├── index.html          # Main HTML
│   ├── style.css           # Styling
│   └── app.js              # Frontend logic
│
└── README.md               # Quick start guide
└── AIdocumentaion.md       # This full documentation
```

---

## 4. Features & Implementation

### 4.1 User Registration
- **Endpoint**: `POST /api/register`
- **Logic**:
    1.  Validates username (min 3 chars) and password (min 6 chars).
    2.  Checks if the username already exists in the in-memory array.
    3.  Hashes the password using `bcrypt.hash` with a generated salt.
    4.  Stores the user object `{ id, username, password: hashedPassword }`.
    5.  Returns a success message.

### 4.2 User Login
- **Endpoint**: `POST /api/login`
- **Logic**:
    1.  Validates input format.
    2.  Finds user by username.
    3.  Compares provided password with stored hash using `bcrypt.compare`.
    4.  Generates a **signed JWT** containing the user's ID and username.
    5.  Returns the token to the client.

### 4.3 Protected Dashboard
- **Endpoint**: `GET /api/profile`
- **Security Middleware**:
    - Intercepts the request.
    - Extracts the token from the `Authorization` header (Bearer scheme).
    - Verifies the token signature using `process.env.TOKEN_SECRET`.
    - Attaches the decoded user data to `req.user`.
- **Controller Logic**:
    - Verifies valid user existence in the database.
    - Returns user profile data (excluding password).

---

## 5. Security Measures

1.  **Password Hashing**: Passwords are **never** stored in plain text. We use `bcryptjs` to salt and hash passwords, making them resistant to rainbow table attacks.
2.  **JWT Authentication**: The server is stateless. Authentication state is maintained via a signed token stored on the client.
3.  **Environment Variables**: Sensitive data like `TOKEN_SECRET` and `PORT` are stored in a `.env` file, which is excluded from version control (in a real scenario).
4.  **Input Validation**: All incoming data is validated using `Joi` schemas to prevent injection attacks or malformed data processing.

---

## 6. Frontend Logic

- **State Management**: Uses `localStorage` to persist the JWT token ('auth_token'). This allows the user to remain logged in even after refreshing the page.
- **Navigation**: Simple DOM manipulation (adding/removing `.hidden` classes) to switch between Login, Register, and Dashboard views without page reloads (SPA feel).
- **Error Handling**: Displays user-friendly error messages for network failures or validation errors.

---

## 7. Setup & Run Instructions

### Prerequisites
- Node.js installed.

### Steps
1.  **Backend**:
    ```bash
    cd backend
    npm install
    npm start
    ```
    (Runs on `http://localhost:5000`)

2.  **Frontend**:
    - Open `frontend/index.html` in your browser.

---

## 8. Recent Improvements (Debugging)
- **Token Handling**: Improved middleware to gracefully handle tokens with or without the 'Bearer ' prefix.
- **Data Integrity**: Updated the profile endpoint to verifying user existence in the in-memory store before returning data, preventing "phantom" sessions after server restarts.
