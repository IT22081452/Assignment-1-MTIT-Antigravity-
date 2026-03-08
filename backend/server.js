
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const path = require('path');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Route Middleware — Request Logger
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.use('/api', authRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server Up and Running on port ${PORT}`));
