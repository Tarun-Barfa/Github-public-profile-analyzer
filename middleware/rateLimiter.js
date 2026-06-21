
const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,     // 15 minutes
    max: 50,                       // Har 15 minute mein max 50 requests
    message: {
        error: "Too many requests from this IP, please try again after 15 minutes."
    },
    standardHeaders: true,         // Rate limit info in response headers
    legacyHeaders: false,
});

// GitHub API ke liye limit (kyunki GitHub ka limit bahut kam hai)
const githubLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,                       // Sirf 20 analyze requests allowed in 15 min
    message: {
        error: "Too many GitHub profile analysis requests. Please try again later."
    }
});

module.exports = { apiLimiter, githubLimiter };