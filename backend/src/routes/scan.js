const express = require('express');
const router = express.Router();
const { scanUrl, analyzeEmail, analyzeMessage, analyzeJob, getDashboard } = require('../controllers/scanController');
const { protect } = require('../middleware/auth');

router.post('/url', protect, scanUrl);
router.post('/email', protect, analyzeEmail);
router.post('/message', protect, analyzeMessage);
router.post('/job', protect, analyzeJob);
router.get('/dashboard', protect, getDashboard);

module.exports = router;
