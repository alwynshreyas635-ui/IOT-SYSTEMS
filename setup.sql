-- ============================================================
-- IoT Explorer — Database Schema & Seed Data
-- Run this file in MySQL to set up the database:
--   mysql -u root -p < setup.sql
-- ============================================================

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS iot_explorer
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE iot_explorer;

-- ── Table: devices ────────────────────────────────────────────
-- Stores all registered IoT smart devices
CREATE TABLE IF NOT EXISTS devices (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  description TEXT          NOT NULL,
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- ── Table: sensors ────────────────────────────────────────────
-- Stores types of sensors in the IoT network
CREATE TABLE IF NOT EXISTS sensors (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  description TEXT          NOT NULL,
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- ── Table: contacts ───────────────────────────────────────────
-- Stores contact form submissions from users
CREATE TABLE IF NOT EXISTS contacts (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(150)  NOT NULL,
  subject    VARCHAR(200),
  message    TEXT          NOT NULL,
  created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- ── Seed: Devices ─────────────────────────────────────────────
-- Clear existing seed data and insert fresh records
TRUNCATE TABLE devices;

INSERT INTO devices (name, description) VALUES
  ('Smart Bulb',        'A Wi-Fi enabled LED bulb that can be controlled remotely via app or voice assistant. Supports 16 million colors and scheduling.'),
  ('Smartwatch',        'A wearable device that monitors heart rate, steps, sleep patterns, and syncs notifications from your smartphone in real time.'),
  ('Smart Thermostat',  'Learns your temperature preferences and auto-adjusts HVAC settings. Saves up to 23% on energy bills through AI scheduling.'),
  ('Smart Lock',        'Keyless deadbolt lock with fingerprint, PIN, and app access. Logs all entry/exit events with timestamps for security audits.'),
  ('Smart Camera',      '4K IP security camera with night vision, motion detection alerts, two-way audio, and 30-day cloud storage for footage.'),
  ('Smart Speaker',     'Voice-controlled speaker with built-in AI assistant. Controls other smart home devices, streams music, and answers questions.');

-- ── Seed: Sensors ─────────────────────────────────────────────
TRUNCATE TABLE sensors;

INSERT INTO sensors (name, description) VALUES
  ('Temperature', 'Measures ambient or surface temperature with ±0.1°C precision. Used in HVAC, industrial monitoring, and environmental systems.'),
  ('Motion',      'Passive Infrared (PIR) sensor that detects movement within a 120° field of view up to 10 meters. Triggers alerts or automation.'),
  ('Humidity',    'Capacitive sensor measuring relative humidity (0–100% RH) with ±2% accuracy. Essential for climate control and agriculture.'),
  ('Light',       'Photoresistor/LDR that measures ambient light intensity in Lux. Used for smart lighting, displays, and automated blinds.'),
  ('Pressure',    'MEMS barometric pressure sensor measuring atmospheric pressure (hPa). Used in weather stations and altitude calculations.'),
  ('Gas',         'Electrochemical sensor detecting CO, CO₂, methane, and LPG concentrations in ppm. Critical for safety and air quality monitoring.');

-- ── Verify ────────────────────────────────────────────────────
SELECT 'Database setup complete!' AS status;
SELECT COUNT(*) AS device_count  FROM devices;
SELECT COUNT(*) AS sensor_count  FROM sensors;
