const mysql = require('mysql2/promise');
require('dotenv').config();

// Create a connection pool using mysql2/promise
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Optional: Add a simple check to see if the pool is connecting.
// This is not strictly necessary but good for diagnostics.
pool.getConnection()
  .then(connection => {
    console.log('✅ MySQL connected successfully via pool');
    connection.release(); // release the connection back to the pool
  })
  .catch(err => {
    console.error('❌ MySQL connection failed');
    console.error(err);
  });

// Export the promise-based pool
module.exports = pool;