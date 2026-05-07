const db = require('../config/db');

const findPlanById = async (planId) => {
    const [rows] = await db.query('SELECT * FROM Plans WHERE id = ?', [planId]);
    return rows[0];
};

const getAllPlans = async () => {
    const [rows] = await db.query('SELECT * FROM Plans');
    return rows;
};

module.exports = {
    findPlanById,
    getAllPlans
};