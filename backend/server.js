require('dotenv').config();
const express = require('express');
const mysql = require('mysql2'); // Upgraded driver package
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Create a database connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Verify the SQL Connection is operating perfectly
pool.getConnection((err, connection) => {
    if (err) {
        console.error("❌ MySQL connection failed entirely!");
        console.error(err.message);
    } else {
        console.log("🎉 MySQL local database connected successfully!");
        
        // Automatically build your messages data table if it doesn't exist yet
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS contact_messages (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL,
                message TEXT NOT NULL,
                date_sent TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
        connection.query(createTableQuery, (tableErr) => {
            if (tableErr) console.error("Error creating database table:", tableErr);
            connection.release(); // Return connection to the pool
        });
    }
});

// Route: Receive form inputs and execute an SQL INSERT statement
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    const insertQuery = "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)";
    
    pool.query(insertQuery, [name, email, message], (error, results) => {
        if (error) {
            console.error(error);
            return res.status(500).json({ success: false, error: "Failed to store row." });
        }
        res.status(201).json({ success: true, message: "Row saved into local SQL table successfully!" });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 SQL Backend Engine running on port ${PORT}`));

