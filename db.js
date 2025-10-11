const mysql = require('mysql2');

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Gustave@123',
  database: process.env.DB_NAME || 'blog_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 60000
});

// Get promise-based pool
const promisePool = pool.promise();

// Test connection with retry logic
const connectWithRetry = () => {
  pool.getConnection((err, connection) => {
    if (err) {
      console.error('Error connecting to database:', err.message);
      console.log('Retrying in 5 seconds...');
      setTimeout(connectWithRetry, 5000);
      return;
    }
    console.log('Successfully connected to MariaDB');
    connection.release();
  });
};

connectWithRetry();

module.exports = promisePool;