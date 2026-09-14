// server.js
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

/* =====================================================
   MIDDLEWARE
===================================================== */

// Enable CORS
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Static uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

/* =====================================================
   ROOT TEST
===================================================== */

app.get('/', (req, res) => {
  res.send('🚀 Reminder App API running successfully');
});

/* =====================================================
   ROUTES
===================================================== */

// Safer route loader
function safeRoute(pathPrefix, file) {
  try {
    console.log(`Loading route: ${file}`);
    const route = require(file);

    // Express routers are functions (req, res, next)
    if (typeof route !== 'function') {
      console.error(
        `❌ ${file} did not export a router properly. Got type: ${typeof route}`
      );
      return; // Do not mount invalid route
    }

    app.use(pathPrefix, route);
    console.log(`✅ Mounted ${file} at prefix "${pathPrefix}"`);
  } catch (err) {
    console.error(`❌ Failed to load route ${file}`);
    console.error(err);
  }
}

// PHARMACIST ROUTES
safeRoute('/pharmacist', './routes/pharmacistDashboard');
safeRoute('/pharmacist', './routes/pharmacistRegistration');
safeRoute('/pharmacist', './routes/pharmacistPatients');
safeRoute('/pharmacist', './routes/patientReports');
safeRoute('/pharmacist', './routes/importPatients');

// AUTH
safeRoute('/auth', './routes/auth');

// ADMIN
safeRoute('/admin', './routes/admin');

// PATIENT
safeRoute('/patient', './routes/patientDashboard');
safeRoute('/patient', './routes/patientFood');

/* =====================================================
   404 HANDLER
===================================================== */

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

/* =====================================================
   GLOBAL ERROR HANDLER
===================================================== */

app.use((err, req, res, next) => {
  console.error('SERVER ERROR:', err);

  res.status(500).json({
    message: 'Internal server error'
  });
});

/* =====================================================
   SERVER START
===================================================== */

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on:`);
  console.log(`   → Local:   http://localhost:${PORT}`);
  console.log(`   → Network: http://10.16.87.17:${PORT}`);
});