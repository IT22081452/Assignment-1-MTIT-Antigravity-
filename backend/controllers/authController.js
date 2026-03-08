
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory database
let users = [];

const register = async (req, res) => {
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email and password are required.' });
    }

    // Check if email is already registered
    const userExist = users.find(user => user.email === email.toLowerCase());
    if (userExist) return res.status(400).json({ message: 'Email already registered.' });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = {
        id: users.length + 1,
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: hashedPassword
    };

    users.push(user);
    res.status(201).json({ user: user.id, message: 'Account created successfully!' });
};

const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    // Find user by email
    const user = users.find(user => user.email === email.toLowerCase());
    if (!user) return res.status(400).json({ message: 'Invalid email or password.' });

    // Check password
    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(400).json({ message: 'Invalid email or password.' });

    // Create and assign a token
    const token = jwt.sign(
        { _id: user.id, name: user.name, email: user.email },
        process.env.TOKEN_SECRET
    );
    res.header('Authorization', token).json({ token, message: 'Logged in successfully!' });
};

const profile = (req, res) => {
    // Verify user still exists in the in-memory store
    const user = users.find(u => u.id === req.user._id);

    if (!user) {
        return res.status(404).json({ message: 'User not found.' });
    }

    // Return user data without password
    const { password, ...userData } = user;
    res.json(userData);
};

module.exports = {
    register,
    login,
    profile
};
