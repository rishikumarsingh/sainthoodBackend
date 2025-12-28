// Load environment variables (optional if you want to move URI & PORT to .env)
require('dotenv').config();

const express = require('express');
const morgan = require('morgan');
const path = require('path');
const cors = require('cors');            // ✅ Import CORS

const dbconfiguration = require('./dbConfig/db'); // Import your DB config
const userRoutes = require('./routes/routes'); // Import routes

const app = express();

app.use(cors());


// Middleware
app.use(express.json()); // Parse incoming JSON
app.use(morgan('dev'));  // Request logging

// Serve static folder (for uploaded images)
app.use("/images", express.static(path.join(__dirname, "public/images")));


// Connect to MongoDB
dbconfiguration();

// Routes
app.use('/api', userRoutes); // All user routes start with /api/users

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
