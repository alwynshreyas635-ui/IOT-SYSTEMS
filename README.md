# IoT Explorer — Full-Stack Web Project

A full-stack IoT information website built with **HTML/CSS/JS** (frontend) + **Node.js + Express** (backend) + **MySQL** (database).

---

## 📁 Project Structure

```
iot-website/
│
├── frontend/
│   ├── index.html        ← Home page (intro + features)
│   ├── devices.html      ← IoT devices (fetched from API)
│   ├── sensors.html      ← Sensor types (fetched from API)
│   ├── contact.html      ← Contact form (POSTs to API)
│   ├── style.css         ← All styles (dark IoT theme)
│   └── script.js         ← Fetch API + form submission logic
│
└── backend/
    ├── server.js         ← Express app entry point
    ├── package.json      ← Dependencies
    ├── db/
    │   ├── connection.js ← MySQL pool connection
    │   └── setup.sql     ← Database schema + seed data
    ├── models/
    │   ├── Device.js     ← DB queries for devices table
    │   ├── Sensor.js     ← DB queries for sensors table
    │   └── Contact.js    ← DB queries for contacts table
    └── routes/
        ├── devices.js    ← GET /api/devices
        ├── sensors.js    ← GET /api/sensors
        └── contact.js    ← POST /api/contact
```

---

## ⚙️ Prerequisites

Make sure you have these installed:

| Tool     | Version  | Download |
|----------|----------|----------|
| Node.js  | v16+     | https://nodejs.org |
| npm      | v8+      | (bundled with Node.js) |
| MySQL    | v8+      | https://dev.mysql.com/downloads/ |

Check your versions:
```bash
node --version    # v18.x.x
npm --version     # 9.x.x
mysql --version   # 8.x.x
```

---

## 🗄️ Step 1 — Set Up MySQL Database

Open MySQL terminal or MySQL Workbench and run:

```bash
mysql -u root -p < backend/db/setup.sql
```

Or paste the content of `setup.sql` directly into MySQL Workbench.

This will:
- Create the `iot_explorer` database
- Create tables: `devices`, `sensors`, `contacts`
- Insert 6 sample devices and 6 sensors

**Verify it worked:**
```sql
USE iot_explorer;
SELECT * FROM devices;
SELECT * FROM sensors;
```

---

## 🔧 Step 2 — Configure Database Credentials

Open `backend/db/connection.js` and update:

```js
const pool = mysql.createPool({
  host:     'localhost',
  user:     'root',
  password: 'YOUR_MYSQL_PASSWORD',  // ← Change this
  database: 'iot_explorer',
});
```

Or use environment variables (recommended for production):
```bash
export DB_HOST=localhost
export DB_USER=root
export DB_PASSWORD=yourpassword
export DB_NAME=iot_explorer
```

---

## 📦 Step 3 — Install Node.js Dependencies

```bash
cd backend
npm install
```

This installs:
- **express** — Web framework for building the API
- **mysql2** — MySQL driver with Promise support
- **cors** — Allows frontend to call the backend API
- **nodemon** — Auto-restarts server on file changes (dev only)

---

## 🚀 Step 4 — Start the Backend Server

```bash
# Production mode
npm start

# Development mode (auto-restarts on changes)
npm run dev
```

You should see:
```
  ╔══════════════════════════════════════╗
  ║     IoT Explorer API Server           ║
  ╠══════════════════════════════════════╣
  ║  Running on  http://localhost:3000    ║
  ║                                      ║
  ║  GET  /api/devices                   ║
  ║  GET  /api/sensors                   ║
  ║  POST /api/contact                   ║
  ║  GET  /health                        ║
  ╚══════════════════════════════════════╝
```

---

## 🌐 Step 5 — Open the Website

Visit in your browser:
```
http://localhost:3000
```

The Express server automatically serves the frontend files from the `/frontend` folder.

### Pages:
| Page | URL | Description |
|------|-----|-------------|
| Home | `/` or `/index.html` | Introduction to IoT |
| Devices | `/devices.html` | Loads devices via `GET /api/devices` |
| Sensors | `/sensors.html` | Loads sensors via `GET /api/sensors` |
| Contact | `/contact.html` | Submits form via `POST /api/contact` |

---

## 🔌 API Endpoints

### GET /api/devices
Returns all IoT devices as a JSON array.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Smart Bulb",
    "description": "A Wi-Fi enabled LED bulb..."
  },
  ...
]
```

---

### GET /api/devices/:id
Returns a single device by ID.

**Response (200):**
```json
{ "id": 1, "name": "Smart Bulb", "description": "..." }
```

**Response (404):**
```json
{ "error": "Device with ID 99 not found" }
```

---

### GET /api/sensors
Returns all sensor types as a JSON array.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Temperature",
    "description": "Measures ambient or surface temperature..."
  },
  ...
]
```

---

### POST /api/contact
Saves a contact form submission to the database.

**Request Body:**
```json
{
  "name":    "Jane Doe",
  "email":   "jane@example.com",
  "subject": "IoT Project Inquiry",
  "message": "I'd like to know more about your platform."
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Your message has been received! We will reply within 24 hours.",
  "id": 1
}
```

**Response (400 - Validation Error):**
```json
{
  "error": "Validation failed",
  "details": ["Name is required", "A valid email address is required"]
}
```

---

### GET /health
Health check for the server.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-01-01T12:00:00.000Z",
  "version": "1.0.0"
}
```

---

## 🔄 How the Frontend Connects to the Backend

The frontend uses the browser's native **Fetch API** in `script.js`:

```js
// Fetch devices from backend
const response = await fetch('http://localhost:3000/api/devices');
const devices = await response.json();

// Render each device as an HTML card
devices.forEach(device => {
  // Build and inject HTML dynamically
});
```

**Flow:**
```
User opens devices.html
       ↓
script.js calls loadDevices()
       ↓
fetch('http://localhost:3000/api/devices')
       ↓
Express routes to routes/devices.js
       ↓
Device.getAll() queries MySQL
       ↓
Returns JSON array to frontend
       ↓
JavaScript renders device cards on the page
```

---

## 🛠️ Troubleshooting

| Problem | Fix |
|---------|-----|
| `ECONNREFUSED` on frontend | Start the backend: `npm start` |
| `ER_ACCESS_DENIED_ERROR` | Check MySQL password in `db/connection.js` |
| `ER_BAD_DB_ERROR` | Run `setup.sql` to create the database |
| `Cannot find module` | Run `npm install` inside `/backend` |
| Blank page on devices/sensors | Open browser DevTools → Console tab for errors |
| Port 3000 already in use | Change `PORT` in `server.js` or kill the other process |

---

## 🧪 Test the API Manually

Using **curl**:
```bash
# Test devices
curl http://localhost:3000/api/devices

# Test sensors
curl http://localhost:3000/api/sensors

# Test contact form
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","message":"Hello!"}'
```

Using **Postman**: Import the endpoints above with the same parameters.

---

## 📚 Tech Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | HTML5 + CSS3 | Structure & styling |
| Frontend | Vanilla JavaScript | Dynamic rendering + API calls |
| Backend | Node.js | JavaScript runtime |
| Backend | Express.js | HTTP server + routing |
| Backend | CORS middleware | Cross-origin requests |
| Database | MySQL 8 | Persistent data storage |
| DB Driver | mysql2 | Async MySQL queries |

---

*Built for learning full-stack IoT web development.*
