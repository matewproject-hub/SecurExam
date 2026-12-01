const { generateSecret, generateSync, verifySync } = require('otplib');

const OTP_PERIOD_SECONDS = 300;

/**
 * Generate an OTP and secret for a user
 * @param {string} username
 * @returns {Object} secret and token
 */
function generateOTP(username) {
    const secret = generateSecret();
    const token = generateSync({ secret, period: OTP_PERIOD_SECONDS });

    // In a real system, you would save this secret to the DB or cache (e.g., Redis)
    // For this demonstration, we'll log it to console to simulate sending via email/SMS
    console.log(`[Mock Email Service] OTP for ${username}: ${token}`);

    return { secret, token };
}

/**
 * Verify an OTP
 * @param {string} token
 * @param {string} secret
 * @returns {boolean} isValid
 */
function verifyOTP(token, secret) {
    try {
        return verifySync({ token, secret, period: OTP_PERIOD_SECONDS }).valid === true;
    } catch (err) {
        return false;
    }
}

module.exports = {
    generateOTP,
    verifyOTP
};
