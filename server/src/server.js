// server/src/server.js

// 1. Load environment variables from .env file
require('dotenv').config(); 

const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors'); 

// --- Database Connection ---
connectDB();

const app = express();

// --- Middleware ---

// Enable JSON body parsing
app.use(express.json({ extended: false }));

// CORS configuration to allow your React frontend (port 5173) to access the API (port 5000)
app.use(cors({
    origin: 'http://localhost:5173', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
}));

// --- Define Routes ---

// @route   GET /
// @desc    Basic test route
app.get('/', (req, res) => res.send('API Running!'));

// Use defined routes
// Authentication routes: /api/auth/register, /api/auth/login
app.use('/api/auth', require('./routes/auth')); 

// Employee management routes: /api/employees (Protected)
app.use('/api/employees', require('./routes/employees')); 

// --- Server Setup ---

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
