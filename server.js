/**
 * server.js — IoT Explorer Backend
 * ─────────────────────────────────
 * Express REST API server for the IoT Explorer website.
 *
 * Routes:
 *   GET  /api/devices        → List all IoT devices
 *   GET  /api/devices/:id    → Get a specific device
 *   GET  /api/sensors        → List all sensors
 *   GET  /api/sensors/:id    → Get a specific sensor
 *   POST /api/contact        → Save a contact form message
 *   GET  /api/contact        → List all messages (admin)
 *   GET  /health             → Health check endpoint
 */

const express = require('express');
const cors    = require('cors');
const path    = require('path');

// ── Import route handlers ──────────────────────────────────────
const deviceRoutes  = require('./routes/devices');
const sensorRoutes  = require('./routes/sensors');
const contactRoutes = require('./routes/contact');

// ── App Initialization ─────────────────────────────────────────
const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ─────────────────────────────────────────────────

// CORS: Allow requests from the frontend (running on a different port/origin)
app.use(cors({
  origin: '*',             // In production, replace with your domain
  methods: ['GET', 'POST'],
}));

// Parse incoming JSON request bodies (for POST /api/contact)
app.use(express.json());

// Parse URL-encoded form data (for form submissions)
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files from the /frontend directory
// Visit http://localhost:3000 to open the website
app.use(express.static(path.join(__dirname, '../frontend')));

// Request logger — logs every incoming request to console
app.use((req, res, next) => {
  const ts = new Date().toISOString();
  console.log(`[${ts}] ${req.method} ${req.path}`);
  next();
});

// ── API Routes ─────────────────────────────────────────────────

// Mount each router at its base path
app.use('/api/devices', deviceRoutes);
app.use('/api/sensors', sensorRoutes);
app.use('/api/contact', contactRoutes);

// Health check — useful for deployment environments
app.get('/health', (req, res) => {
  res.json({
    status:    'ok',
    timestamp: new Date().toISOString(),
    version:   '1.0.0',
  });
});

// ── 404 Handler ────────────────────────────────────────────────
// Catches any route that didn't match above
app.use((req, res) => {
  res.status(404).json({
    error:  'Not Found',
    path:   req.path,
    hint:   'Available APIs: /api/devices, /api/sensors, /api/contact',
  });
});

// ── Global Error Handler ───────────────────────────────────────
// Catches any errors thrown in route handlers
app.use((err, req, res, next) => {
  console.error('[Unhandled Error]', err.stack);
  res.status(500).json({
    error:   'Internal Server Error',
    message: err.message,
  });
});

// ── Start Server ───────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('  ╔══════════════════════════════════════╗');
  console.log('  ║     IoT Explorer API Server           ║');
  console.log('  ╠══════════════════════════════════════╣');
  console.log(`  ║  Running on  http://localhost:${PORT}    ║`);
  console.log('  ║                                      ║');
  console.log('  ║  GET  /api/devices                   ║');
  console.log('  ║  GET  /api/sensors                   ║');
  console.log('  ║  POST /api/contact                   ║');
  console.log('  ║  GET  /health                        ║');
  console.log('  ╚══════════════════════════════════════╝');
  console.log('');
});
