const express = require('express');
const router = express.Router();
const billingController = require('../controller/billing.controller');


router.get('/users/:id/billing-summary', billingController.getBillingSummary);

module.exports = router;