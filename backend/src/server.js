require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const User = require('./models/User');
const { UrlScan, EmailReport, MessageReport, JobReport, ThreatLog } = require('./models/ScanModels');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/scan', require('./routes/scan'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'CyberShield API running' }));

// Sync DB and start
const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true })
  .then(() => {
    console.log('✅ Database synced');
    app.listen(PORT, () => console.log(`🚀 CyberShield API running on port ${PORT}`));
  })
  .catch(err => {
    console.error('❌ DB connection error:', err.message);
    console.log('Starting server without DB...');
    app.listen(PORT, () => console.log(`🚀 CyberShield API running on port ${PORT} (no DB)`));
  });

module.exports = app;
