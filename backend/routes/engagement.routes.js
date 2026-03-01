const express = require('express');
const router = express.Router();
const engagementController = require('../controllers/engagement.controller');

// Handle POST requests to /api/scan-engagement
router.post('/scan-engagement', engagementController.scanEngagement);

module.exports = router;
