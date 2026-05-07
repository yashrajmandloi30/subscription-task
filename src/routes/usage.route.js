const express = require('express');
const router = express.Router();
const usageController = require('../controller/usage.controller');


router.post('/usage', usageController.recordUsage);

router.get('/users/:id/current-usage', usageController.getCurrentUsage);

module.exports = router;