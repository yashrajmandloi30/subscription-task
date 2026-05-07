const usageRecordModel = require('../models/usage.model');
const userModel = require('../models/user.model');

const recordUsage = async (userId, action, usedUnits) => {
    // Validate user exists
    const user = await userModel.findUserById(userId);
    if (!user) {
        throw new Error('User not found');
    }
    
    // Validate usedUnits
    if (usedUnits <= 0) {
        throw new Error('Used units must be greater than 0');
    }
    
    // Create usage record
    const recordId = await usageRecordModel.createUsageRecord(userId, action, usedUnits);
    
    return {
        id: recordId,
        userId,
        action,
        usedUnits,
        message: 'Usage recorded successfully'
    };
};

const getCurrentMonthUsage = async (userId) => {
    // Validate user exists
    const user = await userModel.findUserById(userId);
    if (!user) {
        throw new Error('User not found');
    }
    
    // Get active subscription with plan
    const subscription = await userModel.getActiveSubscriptionWithPlan(userId);
    if (!subscription) {
        throw new Error('No active subscription found for this user');
    }
    
    // Get current month total usage
    const totalUsed = await usageRecordModel.getCurrentMonthUsage(userId);
    const remainingUnits = Math.max(0, subscription.monthlyQuota - totalUsed);
    
    return {
        user: {
            id: user.id,
            name: user.name
        },
        activePlan: {
            id: subscription.planId,
            name: subscription.planName,
            monthlyQuota: subscription.monthlyQuota,
            extraChargePerUnit: parseFloat(subscription.extraChargePerUnit)
        },
        totalUnitsUsed: totalUsed,
        remainingUnits: remainingUnits,
        isOverQuota: totalUsed > subscription.monthlyQuota
    };
};

module.exports = {
    recordUsage,
    getCurrentMonthUsage
};