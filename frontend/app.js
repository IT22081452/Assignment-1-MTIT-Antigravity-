

// DOM Elements
const authContainer = document.getElementById('auth-container');
const dashboardContainer = document.getElementById('dashboard-container');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const linkToRegister = document.getElementById('switch-to-register');
const linkToLogin = document.getElementById('switch-to-login');
const logoutBtn = document.getElementById('logout-btn');
const userDisplayName = document.getElementById('user-display-name');
const userTokenDisplay = document.getElementById('user-token');
const getProfileBtn = document.getElementById('get-profile-btn');
const profileDataDisplay = document.getElementById('profile-data');

// Manual Improvement: Show Password Elements
const loginShowPass = document.getElementById('login-show-pass');
const registerShowPass = document.getElementById('register-show-pass');
const loginPasswordInput = document.getElementById('login-password');
const registerPasswordInput = document.getElementById('register-password');

// State

let token = localStorage.getItem('auth_token');

// API Configuration
// Assuming backend runs on port 5000 based on server.js
const API_URL = 'http://localhost:5000/api';

// Formatting helper
const showMessage = (elementId, message, type) => {
    const el = document.getElementById(elementId);
    el.textContent = message;
    el.className = `message ${type}`;
    setTimeout(() => {
        el.textContent = '';
        el.className = 'message';
    }, 5000);
};

const setLoading = (btnId, isLoading) => {
    const btn = document.getElementById(btnId);
    const textSpan = btn.querySelector('.btn-text');
    const loader = btn.querySelector('.loader');

    if (isLoading) {
        textSpan.classList.add('hidden');
        loader.classList.remove('hidden');
        btn.disabled = true;
    } else {
        textSpan.classList.remove('hidden');
        loader.classList.add('hidden');
        btn.disabled = false;
    }
};

// --- View Navigation ---

const showLogin = () => {
    loginForm.classList.remove('hidden');
    registerForm.classList.add('hidden');
    authContainer.classList.remove('hidden');
    dashboardContainer.classList.add('hidden');
};

const showRegister = () => {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
};

const showDashboard = (userData) => {
    authContainer.classList.add('hidden');
    dashboardContainer.classList.remove('hidden');
    userDisplayName.textContent = userData.username;
    userTokenDisplay.textContent = token; // Display raw JWT
};

// --- API Interactions ---

// Login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    setLoading('login-btn', true);

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            token = data.token; // Changed from data.user because authController returns {token: ...}
            localStorage.setItem('auth_token', token);
            // Decode token payload simply to get username for immediate display, or fetch profile
            // We'll fetch profile to be sure
            await loadProfile();
        } else {
            showMessage('login-message', data.message || 'Login failed', 'error');
        }
    } catch (err) {
        showMessage('login-message', 'Network error. Check backend.', 'error');
        console.error(err);
    } finally {
        setLoading('login-btn', false);
    }
});

// Register
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;

    setLoading('register-btn', true);

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.status === 201) {
            showMessage('register-message', 'Account created! Please login.', 'success');
            setTimeout(showLogin, 1500);
        } else {
            showMessage('register-message', data.message || 'Registration failed', 'error');
        }
    } catch (err) {
        showMessage('register-message', 'Network error.', 'error');
    } finally {
        setLoading('register-btn', false);
    }
});

// Load Profile (Protected Route)
const loadProfile = async () => {
    if (!token) return;

    try {
        const response = await fetch(`${API_URL}/profile`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`, // Sending Bearer Token
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            const userData = await response.json();
            // userData contains { iat, exp, _id, username } from the decoded token payload if just returning req.user
            // The controller: res.send(req.user) -> req.user comes from jwt.verify -> payload
            showDashboard(userData);
        } else {
            // Token expired or invalid
            logout();
        }
    } catch (err) {
        console.error("Failed to load profile", err);
    }
};

// Logout
const logout = () => {
    localStorage.removeItem('auth_token');
    token = null;
    showLogin();
};


// --- Event Listeners ---

// Manual Improvement: Show Password Logic
loginShowPass.addEventListener('change', (e) => {
    loginPasswordInput.type = e.target.checked ? 'text' : 'password';
});

registerShowPass.addEventListener('change', (e) => {
    registerPasswordInput.type = e.target.checked ? 'text' : 'password';
});

linkToRegister.addEventListener('click', showRegister);

linkToLogin.addEventListener('click', showLogin);
logoutBtn.addEventListener('click', logout);

getProfileBtn.addEventListener('click', async () => {
    if (!token) return;

    // Demonstrate fetching protected data again
    getProfileBtn.textContent = 'Fetching...';
    try {
        const response = await fetch(`${API_URL}/profile`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        profileDataDisplay.textContent = JSON.stringify(data, null, 2);
        profileDataDisplay.classList.remove('hidden');
    } catch (err) {
        profileDataDisplay.textContent = 'Error fetching data';
    } finally {
        getProfileBtn.textContent = 'Fetch Profile Data';
    }
});

// --- Initialization ---
const init = () => {
    if (token) {
        loadProfile();
    } else {
        showLogin();
    }
};

init();
