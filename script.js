/**
 * script.js — IoT Explorer Frontend Logic
 * Handles: API calls, dynamic rendering, form submission, toast notifications
 */

// ── Configuration ─────────────────────────────────────────────────────────────
// Change this if your backend runs on a different port
const API_BASE = 'http://localhost:3000/api';

// ── Device tag / icon mapping ──────────────────────────────────────────────────
const DEVICE_META = {
  'smart bulb'   : { icon: '💡', tag: 'tag-cyan',   label: 'Lighting'    },
  'smartwatch'   : { icon: '⌚', tag: 'tag-purple', label: 'Wearable'    },
  'smart thermostat': { icon: '🌡️', tag: 'tag-orange', label: 'Climate'  },
  'smart lock'   : { icon: '🔒', tag: 'tag-green',  label: 'Security'    },
  'smart camera' : { icon: '📷', tag: 'tag-orange', label: 'Surveillance' },
  'smart speaker': { icon: '🔊', tag: 'tag-cyan',   label: 'Audio'       },
  default        : { icon: '📡', tag: 'tag-cyan',   label: 'IoT Device'  },
};

// ── Sensor type mapping ────────────────────────────────────────────────────────
const SENSOR_META = {
  'temperature': { icon: '🌡️', tag: 'tag-orange', unit: '°C / °F' },
  'motion'     : { icon: '🏃', tag: 'tag-green',  unit: 'Presence' },
  'humidity'   : { icon: '💧', tag: 'tag-cyan',   unit: '% RH'    },
  'light'      : { icon: '☀️', tag: 'tag-purple', unit: 'Lux'     },
  'pressure'   : { icon: '⬇️', tag: 'tag-orange', unit: 'hPa'     },
  'gas'        : { icon: '🌫️', tag: 'tag-green',  unit: 'ppm'     },
  default      : { icon: '📊', tag: 'tag-cyan',   unit: 'Unit'    },
};

/**
 * Helper — find metadata by matching a key inside a name string
 */
function getMeta(name, map) {
  const nameLower = name.toLowerCase();
  const match = Object.keys(map).find(
    key => key !== 'default' && nameLower.includes(key)
  );
  return map[match] || map['default'];
}

// ── DEVICES ───────────────────────────────────────────────────────────────────

/**
 * Fetch all devices from backend and render them as cards
 */
async function loadDevices() {
  const container = document.getElementById('devices-container');
  if (!container) return;

  try {
    // Show loading state
    showLoading(container, 'FETCHING DEVICES...');

    // Fetch from backend API
    const response = await fetch(`${API_BASE}/devices`);

    // Check if the HTTP response is OK (200–299)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const devices = await response.json();

    // Update count badge
    const countEl = document.getElementById('device-count');
    if (countEl) countEl.textContent = devices.length;

    // Handle empty state
    if (devices.length === 0) {
      container.innerHTML = `
        <div class="error-state">
          <div class="error-code">EMPTY</div>
          <p class="error-msg">No devices found in the database.</p>
        </div>`;
      return;
    }

    // Build card HTML for each device
    const cardsHTML = devices.map((device, index) => {
      const meta = getMeta(device.name, DEVICE_META);
      return `
        <div class="card" style="animation-delay:${index * 0.07}s">
          <div class="card-icon">${meta.icon}</div>
          <span class="card-tag ${meta.tag}">${meta.label}</span>
          <h3>${escapeHTML(device.name)}</h3>
          <p>${escapeHTML(device.description)}</p>
          <div class="card-meta">
            <span class="card-id">#DEV-${String(device.id).padStart(3, '0')}</span>
            <span>● Online</span>
          </div>
        </div>`;
    }).join('');

    container.innerHTML = `<div class="card-grid">${cardsHTML}</div>`;

  } catch (err) {
    // Handle errors gracefully
    console.error('[Devices] Fetch error:', err);
    container.innerHTML = `
      <div class="error-state">
        <div class="error-code">503</div>
        <p class="error-msg">Cannot reach backend API. Is the server running?</p>
        <p class="error-msg" style="margin-top:0.4rem;font-size:0.75rem;">${err.message}</p>
        <button class="btn btn-outline retry-btn" onclick="loadDevices()">↺ Retry</button>
      </div>`;
  }
}

// ── SENSORS ───────────────────────────────────────────────────────────────────

/**
 * Fetch all sensors from backend and render them as cards
 */
async function loadSensors() {
  const container = document.getElementById('sensors-container');
  if (!container) return;

  try {
    showLoading(container, 'FETCHING SENSORS...', 'var(--accent-green)');

    const response = await fetch(`${API_BASE}/sensors`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const sensors = await response.json();

    // Update count badge
    const countEl = document.getElementById('sensor-count');
    if (countEl) countEl.textContent = sensors.length;

    if (sensors.length === 0) {
      container.innerHTML = `
        <div class="error-state">
          <div class="error-code">EMPTY</div>
          <p class="error-msg">No sensors found in the database.</p>
        </div>`;
      return;
    }

    const cardsHTML = sensors.map((sensor, index) => {
      const meta = getMeta(sensor.name, SENSOR_META);
      return `
        <div class="card" style="animation-delay:${index * 0.07}s">
          <div class="card-icon">${meta.icon}</div>
          <span class="card-tag ${meta.tag}">${sensor.name}</span>
          <h3>${escapeHTML(sensor.name)} Sensor</h3>
          <p>${escapeHTML(sensor.description)}</p>
          <div class="card-meta">
            <span class="card-id">#SEN-${String(sensor.id).padStart(3, '0')}</span>
            <span>Unit: ${meta.unit}</span>
          </div>
        </div>`;
    }).join('');

    container.innerHTML = `<div class="card-grid">${cardsHTML}</div>`;

  } catch (err) {
    console.error('[Sensors] Fetch error:', err);
    container.innerHTML = `
      <div class="error-state">
        <div class="error-code">503</div>
        <p class="error-msg">Cannot reach backend API. Is the server running?</p>
        <p class="error-msg" style="margin-top:0.4rem;font-size:0.75rem;">${err.message}</p>
        <button class="btn btn-outline retry-btn" onclick="loadSensors()">↺ Retry</button>
      </div>`;
  }
}

// ── CONTACT FORM ──────────────────────────────────────────────────────────────

/**
 * Collect form data, validate, and POST to backend
 */
async function submitContact() {
  const name    = document.getElementById('name')?.value.trim();
  const email   = document.getElementById('email')?.value.trim();
  const subject = document.getElementById('subject')?.value.trim();
  const message = document.getElementById('message')?.value.trim();

  // Basic validation
  if (!name || !email || !message) {
    showToast('error', '⚠ Validation Error', 'Name, Email, and Message are required.');
    return;
  }

  if (!isValidEmail(email)) {
    showToast('error', '⚠ Invalid Email', 'Please enter a valid email address.');
    return;
  }

  const submitBtn = document.querySelector('.btn-submit');
  if (submitBtn) {
    submitBtn.textContent = '⟳ TRANSMITTING...';
    submitBtn.disabled = true;
  }

  try {
    const response = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message }),
    });

    const data = await response.json();

    if (response.ok) {
      showToast('success', '✓ Message Sent', `Thanks ${name}! We'll reply within 24 hours.`);
      // Clear the form
      ['name', 'email', 'subject', 'message'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
    } else {
      throw new Error(data.error || 'Server rejected the request');
    }

  } catch (err) {
    console.error('[Contact] Submit error:', err);
    showToast('error', '✕ Failed to Send', err.message);
  } finally {
    if (submitBtn) {
      submitBtn.textContent = '⟶ TRANSMIT MESSAGE';
      submitBtn.disabled = false;
    }
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Render a spinner loading state into a container
 */
function showLoading(container, text = 'LOADING...', spinnerColor = 'var(--accent-cyan)') {
  container.innerHTML = `
    <div class="loading-state">
      <div class="spinner" style="border-top-color:${spinnerColor}"></div>
      <p class="loading-text">${text}</p>
    </div>`;
}

/**
 * Show a toast notification (success or error)
 */
function showToast(type, text, sub = '') {
  const toast    = document.getElementById('toast');
  const iconEl   = document.getElementById('toast-icon');
  const textEl   = document.getElementById('toast-text');
  const subEl    = document.getElementById('toast-sub');

  if (!toast) return;

  iconEl.textContent = type === 'success' ? '✓' : '⚠';
  textEl.textContent = text;
  subEl.textContent  = sub;

  toast.className = `toast ${type} show`;

  // Auto-hide after 4 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

/**
 * Basic email format validation
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Prevent XSS by escaping HTML special characters
 */
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
