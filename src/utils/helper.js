const roundToTwoDecimals = (value) => {
    return Math.round(value * 100) / 100;
};

const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const getCurrentMonthRange = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return { start, end };
};

module.exports = {
    roundToTwoDecimals,
    validateEmail,
    getCurrentMonthRange
};