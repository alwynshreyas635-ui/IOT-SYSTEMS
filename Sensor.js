/**
 * models/Sensor.js
 * Contains all database queries related to the "sensors" table.
 */

const db = require('../db/connection');

const Sensor = {

  /**
   * Retrieve all sensors, ordered by ID ascending
   * @returns {Promise<Array>} Array of sensor rows
   */
  async getAll() {
    const [rows] = await db.query(
      'SELECT id, name, description FROM sensors ORDER BY id ASC'
    );
    return rows;
  },

  /**
   * Retrieve a single sensor by its ID
   * @param {number} id - Sensor primary key
   * @returns {Promise<Object|null>} Sensor row or null if not found
   */
  async getById(id) {
    const [rows] = await db.query(
      'SELECT id, name, description FROM sensors WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

};

module.exports = Sensor;
