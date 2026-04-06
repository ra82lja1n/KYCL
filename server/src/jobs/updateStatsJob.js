const cron = require('node-cron');
const User = require('../models/User');
const Stats = require('../models/Stats');
const { fetchLeetCodeStats } = require('../services/leetcodeService');

console.log("Cron file loaded...");
const startJob = () => {
    cron.schedule('0 */6 * * *', async () => {
    console.log("Cron running...");

        const users = await User.find();

        for (let user of users) {
            try {
                if (!user.leetcodeUsername) continue;

                const data = await fetchLeetCodeStats(user.leetcodeUsername);

                const statsArr = data.data.matchedUser.submitStats.acSubmissionNum;

                let easy = 0, medium = 0, hard = 0;

                statsArr.forEach(item => {
                    if (item.difficulty === "Easy") easy = item.count;
                    if (item.difficulty === "Medium") medium = item.count;
                    if (item.difficulty === "Hard") hard = item.count;
                });

                const totalSolved = easy + medium + hard;

                // scoring logic
                const rankingScore = (easy * 1) + (medium * 2) + (hard * 3);

                // Update or Insert
                await Stats.findOneAndUpdate(
                    { userId: user._id },
                    {
                        easy,
                        medium,
                        hard,
                        totalSolved,
                        rankingScore,
                        lastUpdated: new Date()
                    },
                    { upsert: true, returnDocument: 'after' }
                );

                console.log(`Updated: ${user.leetcodeUsername}`);

                await new Promise(resolve => setTimeout(resolve, 2000)); // for delay between requests

            } catch (err) {
                console.error(`Error for ${user.leetcodeUsername}`, err.message);
            }
        }
    });
};

module.exports = startJob;