/**
 * models/Device.js
 * Contains all database queries related to the "devices" table.
 * Separating queries from routes keeps code organised and testable.
 */

const db = require('../db/connection');

const Device = {

  /**
   * Retrieve all devices, ordered by ID ascending
   * @returns {Promise<Array>} Array of device rows
   */
  async getAll() {
    const [rows] = await db.query(
      'SELECT id, name, description FROM devices ORDER BY id ASC'
    );
    return rows;
  },

  /**
   * Retrieve a single device by its ID
   * @param {number} id - Device primary key
   * @returns {Promise<Object|null>} Device row or null if not found
   */
  async getById(id) {
    const [rows] = await db.query(
      'SELECT id, name, description FROM devices WHERE id = ?',
      [id]
    );
    return rows[0] || null;   // Return first row or null
  },

};

module.exports = Device;
