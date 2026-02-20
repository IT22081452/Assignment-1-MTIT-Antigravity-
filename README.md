
# Secure Authentication System

This is a complete authentication system with a Node.js backend and a Vanilla JS frontend. It uses JWT for secure token-based authentication.

## Prerequisites

- Node.js installed on your machine.

## Setup Instructions

### 1. Backend Setup

The backend handles API requests, user validation, and token generation.

1.  Navigate to the `backend` folder:
    ```bash
    cd backend
    ```
2.  Install dependencies (if not already installed):
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    npm start
    ```
    *   The server will run on `http://localhost:5000`.
    *   You should see "Server Up and Running on port 5000" in the terminal.

### 2. Frontend Setup

The frontend is a simple HTML/JS application.

1.  Navigate to the `frontend` folder.
2.  Open `index.html` in your web browser.
    *   You can simply double-click the file, or serve it using a live server extension.

## Usage Guide

1.  **Register**:
    *   Open the frontend in your browser.
    *   Switch to "Sign Up" if not already there.
    *   Enter a username (min 3 chars) and password (min 6 chars).
    *   Click "Sign Up". You should see a success message.

2.  **Login**:
    *   Switch to "Sign In".
    *   Enter the credentials you just created.
    *   Click "Sign In".
    *   On success, you will be redirected to the Dashboard.

3.  **Dashboard**:
    *   Shows your username and current JWT token.
    *   Click "Fetch Profile Data" to test the protected route (`/api/profile`).
    *   Click "Logout" to clear the token and return to the login screen.

## Project Structure

-   **Backend**: `server.js` (Entry point), `routes/` (API endpoints), `controllers/` (Logic), `middleware/` (JWT protection).
-   **Frontend**: `index.html` (UI), `style.css` (Design), `app.js` (Logic & API calls).

## Security Features

-   **BCrypt**: Passwords are hashed before storage.
-   **JWT**: Stateless authentication using JSON Web Tokens.
-   **Environment Variables**: Secrets are stored in `.env`.
-   **Validation**: Inputs are validated on both client and server.
