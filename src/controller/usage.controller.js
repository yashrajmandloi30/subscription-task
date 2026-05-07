const usageService = require('../services/usage.service');

const recordUsage = async (req, res) => {
    try {
        const { userId, action, usedUnits } = req.body;
        
     
        if (!userId || !action || !usedUnits) {
            return res.status(400).json({
                error: 'Missing required fields: userId, action, usedUnits'
            });
        }
        
        if (typeof usedUnits !== 'number' || usedUnits <= 0) {
            return res.status(400).json({
                error: 'usedUnits must be a positive number'
            });
        }
        
        const result = await usageService.recordUsage(userId, action, usedUnits);
        
        res.status(201).json({
            success: true,
            data: result
        });
        
    } catch (error) {
        console.error('Error recording usage:', error);
        
        if (error.message === 'User not found') {
            return res.status(404).json({ error: error.message });
        }
        
        res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
};

const getCurrentUsage = async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        
        if (!userId || isNaN(userId)) {
            return res.status(400).json({
                error: 'Valid user ID is required'
            });
        }
        
        const usageData = await usageService.getCurrentMonthUsage(userId);
        
        res.status(200).json({
            success: true,
            data: usageData
        });
        
    } catch (error) {
        console.error('Error getting current usage:', error);
        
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
    recordUsage,
    getCurrentUsage
};