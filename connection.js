/**
 * db/connection.js
 * Creates and exports a MySQL connection pool.
 * Using a pool is better than a single connection —
 * it handles multiple simultaneous requests efficiently.
 */

const mysql = require('mysql2');

// ── Pool Configuration ──────────────────────────────────────────────────────
// Update these values to match your MySQL setup
const pool = mysql.createPool({
  host:     process.env.DB_HOST     || 'localhost',
  user:     process.env.DB_USER     || 'root',
  password: process.env.DB_PASSWORD || 'your_password',  // ← Change this
  database: process.env.DB_NAME     || 'iot_explorer',
  waitForConnections: true,
  connectionLimit:    10,       // Max simultaneous connections
  queueLimit:         0,        // Unlimited queue
});

// Wrap pool in promise interface for async/await support
const promisePool = pool.promise();

module.exports = promisePool;
