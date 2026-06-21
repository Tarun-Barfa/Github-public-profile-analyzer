const express = require('express');
const dotenv = require('dotenv');
const profileRoutes = require('./routes/profileRoutes');
const { apiLimiter, githubLimiter } = require('./middleware/rateLimiter')
dotenv.config();

const app = express();
app.use(express.json());

app.use(apiLimiter);                    // All APIs pe general limit
app.use('/api/analyze', githubLimiter);  // Analyze API pe strict limit

app.use('/api', profileRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});