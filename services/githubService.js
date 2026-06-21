const axios = require('axios');

const githubAPI = axios.create({
    baseURL: 'https://api.github.com',
    headers: {
        'Accept': 'application/vnd.github.v3+json',
        // 'Authorization': `token ${process.env.GITHUB_TOKEN}` // optional
    }
});

async function getUserProfile(username) {
    try {
        const response = await githubAPI.get(`/users/${username}`);
        return response.data;
    } catch (error) {
        if (error.response?.status === 404) {
            throw new Error('GitHub user not found');
        }
        throw new Error('Failed to fetch from GitHub');
    }
}

module.exports = { getUserProfile };