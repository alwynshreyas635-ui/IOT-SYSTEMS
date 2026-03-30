/**
 * routes/sensors.js
 * REST API routes for IoT sensors
 *
 * GET  /api/sensors        → Return all sensors as JSON array
 * GET  /api/sensors/:id    → Return a single sensor by ID
 */

const express = require('express');
const router  = express.Router();
const Sensor  = require('../models/Sensor');

// ── GET /api/sensors ───────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const sensors = await Sensor.getAll();
    res.json(sensors);
  } catch (err) {
    console.error('[GET /api/sensors]', err.message);
    res.status(500).json({
      error:   'Internal Server Error',
      message: 'Failed to fetch sensors from database',
    });
  }
});

// ── GET /api/sensors/:id ───────────────────────────────────────
router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid sensor ID. Must be a positive integer.' });
  }

  try {
    const sensor = await Sensor.getById(id);

    if (!sensor) {
      return res.status(404).json({ error: `Sensor with ID ${id} not found` });
    }

    res.json(sensor);
  } catch (err) {
    console.error(`[GET /api/sensors/${id}]`, err.message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
