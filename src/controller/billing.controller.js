const billingService = require('../services/billing.service');

const getBillingSummary = async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        
        if (!userId || isNaN(userId)) {
            return res.status(400).json({
                error: 'Valid user ID is required'
            });
        }
        
        const billingData = await billingService.getBillingSummary(userId);
        
        res.status(200).json({
            success: true,
            data: billingData
        });
        
    } catch (error) {
        console.error('Error getting billing summary:', error);
        
        if (error.message === 'User not found') {
            return res.status(404).json({ error: error.message });
        }
        
        if (error.message === 'No active subscription found for this user') {
            return res.status(404).json({ error: error.message });
        }
        
        res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
};

module.exports = {
    getBillingSummary
};