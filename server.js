const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
require('dotenv').config(); // Load variables if running locally

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MySQL (Using Render Environment Variables)
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306 // Use Railway port, default to 3306
});

db.connect(err => {
  if (err) {
    console.log('Database connection failed:', err);
  } else {
    console.log('Connected to Railway MySQL database!');
  }
});

// ... (Rest of your POST and GET routes stay the same)

// IMPORTANT: Render uses a dynamic port. Use process.env.PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});