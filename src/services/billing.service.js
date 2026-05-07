const usageModel  = require ("../models/usage.model");
const subscriptionModel = require("..//models/subscription.model")
const getBillingSummary  = async (userId)=>{
    const usageData = await  usageModel.getCurrentMonthUsage(userId);

    const subscription  = await subscriptionModel.getUserSubscription(userId);
    const totalUsage = usageData.totalUsage || 0;
    const quota  = subscription.monthlyQuota;
    let extraUnits = 0;
    let extraCharges = 0;
    

    if(totalUsage >quota){
        extraUnits = totalUsage-quota;

        extraCharges = extraUnits * subscription.extraChargesUnit;
    }
    return {
        totalUsage,quota , extraUnits , extraCharges:Number(extraCharges.toFixed(2)),
        activePlan:subscription.name
    };
};
module.exports = {getBillingSummary}