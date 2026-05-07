const db = require('../config/db');

const createUsageRecord = async (userId, action, usedUnits) => {
    const [result] = await db.query(
        'INSERT INTO UsageRecords (userId, action, usedUnits) VALUES (?, ?, ?)',
        [userId, action, usedUnits]
    );
    return result.insertId;
};

const getCurrentMonthUsage = async (userId) => {
    const query = `
        SELECT SUM(usedUnits) as totalUsed 
        FROM UsageRecords 
        WHERE userId = ? 
        AND MONTH(createdAt) = MONTH(CURRENT_DATE())
        AND YEAR(createdAt) = YEAR(CURRENT_DATE())
    `;
    const [rows] = await db.query(query, [userId]);
    return rows[0].totalUsed || 0;
};

const getUserUsageRecords = async (userId, limit = 100) => {
    const query = `
        SELECT * FROM UsageRecords 
        WHERE userId = ? 
        ORDER BY createdAt DESC 
        LIMIT ?
    `;
    const [rows] = await db.query(query, [userId, limit]);
    return rows;
};

module.exports = {
    createUsageRecord,
    getCurrentMonthUsage,
    getUserUsageRecords
};