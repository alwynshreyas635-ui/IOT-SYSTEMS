/**
 * routes/devices.js
 * REST API routes for IoT devices
 *
 * GET  /api/devices        → Return all devices as JSON array
 * GET  /api/devices/:id    → Return a single device by ID
 */

const express = require('express');
const router  = express.Router();
const Device  = require('../models/Device');

// ── GET /api/devices ───────────────────────────────────────────
// Returns: JSON array of all devices
router.get('/', async (req, res) => {
  try {
    const devices = await Device.getAll();
    res.json(devices);                        // Send data as JSON
  } catch (err) {
    console.error('[GET /api/devices]', err.message);
    res.status(500).json({
      error:   'Internal Server Error',
      message: 'Failed to fetch devices from database',
    });
  }
});

// ── GET /api/devices/:id ───────────────────────────────────────
// Returns: A single device object, or 404 if not found
router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);

  // Validate that :id is a positive integer
  if (isNaN(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid device ID. Must be a positive integer.' });
  }

  try {
    const device = await Device.getById(id);

    if (!device) {
      return res.status(404).json({ error: `Device with ID ${id} not found` });
    }

    res.json(device);
  } catch (err) {
    console.error(`[GET /api/devices/${id}]`, err.message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
