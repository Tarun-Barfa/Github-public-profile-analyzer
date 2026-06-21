const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
});

// Database Connection Test
async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log("Database Connected Successfully! (github_analyzer)");
        connection.release();   // Important: Connection release karna
    } catch (error) {
        console.error("Database Connection Failed!", error.message);
        process.exit(1);   // Agar connection fail ho toh server band ho jaaye
    }
}

// Call the test function
testConnection();

module.exports = pool;