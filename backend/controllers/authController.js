
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Fake database
let users = [];

const register = async (req, res) => {
    // Check if user already exists
    const userExist = users.find(user => user.username === req.body.username);
    if (userExist) return res.status(400).send('Username already exists');

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    // Create user
    const user = {
        id: users.length + 1,
        username: req.body.username,
        password: hashedPassword
    };

    users.push(user);
    res.status(201).send({ user: user.id, message: "User created successfully!" });
};

const login = async (req, res) => {
    // Check if user exists
    const user = users.find(user => user.username === req.body.username);
    if (!user) return res.status(400).send('Invalid Username or Password');

    //Check password
    const validPass = await bcrypt.compare(req.body.password, user.password);
    if (!validPass) return res.status(400).send('Invalid Username or Password');

    // Create and assign a token
    const token = jwt.sign({ _id: user.id, username: user.username }, process.env.TOKEN_SECRET);
    res.header('Authorization', token).send({ token: token, message: "Logged in successfully!" });
};


const profile = (req, res) => {
    // Verify user still exists in database (important for in-memory stores)
    const user = users.find(u => u.id === req.user._id);

    if (!user) {
        return res.status(404).send('User not found');
    }

    // Return user data without password
    const { password, ...userData } = user;
    res.send(userData);
};


module.exports = {
    register,
    login,
    profile
};
