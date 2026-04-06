

const { fetchLeetCodeStats } = require('../services/leetcodeService');

exports.getStats = async (req, res) => {
    try {
        const username = req.params.username;

        const data = await fetchLeetCodeStats(username);

        const stats = data.data.matchedUser.submitStats.acSubmissionNum;

        let result = {
            easy: 0,
            medium: 0,
            hard: 0
        };

        stats.forEach(item => {
            if (item.difficulty === "Easy") result.easy = item.count;
            if (item.difficulty === "Medium") result.medium = item.count;
            if (item.difficulty === "Hard") result.hard = item.count;
        });

        result.total = result.easy + result.medium + result.hard;

        res.json(result);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


const Stats = require('../models/Stats');

exports.getLeaderboard = async (req, res) => {
    try {
        let { page = 1, limit = 10, college, location } = req.query;

        page = parseInt(page);
        limit = parseInt(limit);

        const skip = (page - 1) * limit;

        // 🔥 Build dynamic filter
        let filter = {};

        if (college) filter['userId.college'] = college;
        if (location) filter['userId.location'] = location;

        const allStats = await Stats.find()
            .populate('userId', 'username leetcodeUsername college location');

        // 🔥 Apply filtering manually (simple approach)
        let filtered = allStats.filter(item => {
            if (college && item.userId.college !== college) return false;
            if (location && item.userId.location !== location) return false;
            return true;
        });

        // Sort
        filtered.sort((a, b) => b.rankingScore - a.rankingScore);

        // Pagination
        const paginated = filtered.slice(skip, skip + limit);

        const result = paginated.map((item, index) => ({
            rank: skip + index + 1,
            username: item.userId.username,
            college: item.userId.college,
            location: item.userId.location,
            score: item.rankingScore
        }));

        res.json({
            totalUsers: filtered.length,
            page,
            data: result
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};