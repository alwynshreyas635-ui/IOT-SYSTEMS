/**
 * routes/contact.js
 * REST API routes for contact form submissions
 *
 * POST /api/contact   → Save a new contact message to the DB
 * GET  /api/contact   → Retrieve all messages (admin endpoint)
 */

const express = require('express');
const router  = express.Router();
const Contact = require('../models/Contact');

// ── POST /api/contact ──────────────────────────────────────────
// Accepts: { name, email, subject?, message }
// Returns: 201 + the saved contact ID on success
router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // ── Server-side validation ─────────────────────────────────
  const errors = [];

  if (!name || name.trim().length === 0) {
    errors.push('Name is required');
  }

  if (!email || email.trim().length === 0) {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('A valid email address is required');
  }

  if (!message || message.trim().length === 0) {
    errors.push('Message is required');
  } else if (message.trim().length < 10) {
    errors.push('Message must be at least 10 characters long');
  }

  // Return all validation errors at once
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  try {
    // Save to database
    const insertId = await Contact.create({
      name:    name.trim(),
      email:   email.trim().toLowerCase(),
      subject: subject?.trim() || '',
      message: message.trim(),
    });

    console.log(`[Contact] New submission #${insertId} from ${email}`);

    res.status(201).json({
      success: true,
      message: 'Your message has been received! We will reply within 24 hours.',
      id:      insertId,
    });

  } catch (err) {
    console.error('[POST /api/contact]', err.message);
    res.status(500).json({
      error:   'Internal Server Error',
      message: 'Failed to save your message. Please try again.',
    });
  }
});

// ── GET /api/contact ───────────────────────────────────────────
// Admin-only: returns all contact submissions
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.getAll();
    res.json(contacts);
  } catch (err) {
    console.error('[GET /api/contact]', err.message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
