const db = require('../config/db');

const findUserById = async (userId) => {
    const [rows] = await db.query('SELECT * FROM Users WHERE id = ?', [userId]);
    return rows[0];
};

const getActiveSubscriptionWithPlan = async (userId) => {
    const query = `
        SELECT s.*, p.name as planName, p.monthlyQuota, p.extraChargePerUnit 
        FROM Subscriptions s
        JOIN Plans p ON s.planId = p.id
        WHERE s.userId = ? AND s.isActive = TRUE
        ORDER BY s.startDate DESC
        LIMIT 1
    `;
    const [rows] = await db.query(query, [userId]);
    return rows[0];
};

module.exports = {
    findUserById,
    getActiveSubscriptionWithPlan
};