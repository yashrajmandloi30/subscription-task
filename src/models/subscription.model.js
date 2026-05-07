const db = require("../config/db");

const getUserSubscription = async (userId) => {
  const query = `
    SELECT s.*, p.name, p.monthlyQuota, p.extraChargePerUnit 
    FROM Subscriptions s
    JOIN Plans p ON s.planId = p.id
    WHERE s.userId = ? AND s.isActive = TRUE 
    AND s.startDate <= CURDATE()
    ORDER BY s.startDate DESC
    LIMIT 1
  `;
  
  const [rows] = await db.execute(query, [userId]);
  return rows[0];
};

const getUserSubscriptionWithPlan = async (userId) => {
  const query = `
    SELECT 
      s.id as subscriptionId,
      s.userId,
      s.planId,
      s.startDate,
      s.isActive,
      p.id as planId,
      p.name as planName,
      p.monthlyQuota,
      p.extraChargePerUnit
    FROM Subscriptions s
    JOIN Plans p ON s.planId = p.id
    WHERE s.userId = ? AND s.isActive = TRUE 
    AND s.startDate <= CURDATE()
    ORDER BY s.startDate DESC
    LIMIT 1
  `;
  
  const [rows] = await db.execute(query, [userId]);
  return rows[0];
};

module.exports = { getUserSubscription, getUserSubscriptionWithPlan };