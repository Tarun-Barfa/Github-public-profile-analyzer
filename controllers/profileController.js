const db = require('../config/db');
const { getUserProfile } = require('../services/githubService');

async function analyzeProfile(req, res) {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }

    try {
        // Fetch from GitHub
        const githubData = await getUserProfile(username);

        // Save/Update in database
        const sql = `
            INSERT INTO profiles 
            (username, name, bio, location, public_repos, followers, following, avatar_url, profile_url)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE 
            name = VALUES(name),
            bio = VALUES(bio),
            location = VALUES(location),
            public_repos = VALUES(public_repos),
            followers = VALUES(followers),
            following = VALUES(following),
            avatar_url = VALUES(avatar_url),
            profile_url = VALUES(profile_url),
            updated_at = CURRENT_TIMESTAMP
        `;

        await db.execute(sql, [
            githubData.login,
            githubData.name,
            githubData.bio,
            githubData.location,
            githubData.public_repos,
            githubData.followers,
            githubData.following,
            githubData.avatar_url,
            githubData.html_url
        ]);

        res.json({
            message: 'Profile analyzed and saved successfully',
            data: githubData
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
}

async function getAllProfiles(req, res) {
    try {
        const [rows] = await db.query('SELECT * FROM profiles ORDER BY updated_at DESC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function getProfileByUsername(req, res) {
    const { username } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM profiles WHERE username = ?', [username]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Profile not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = { analyzeProfile, getAllProfiles, getProfileByUsername };