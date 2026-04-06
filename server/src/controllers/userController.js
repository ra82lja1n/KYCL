
const User = require('../models/User');

exports.createUser = async (req, res) => {
    try {
        const { username, leetcodeUsername, college, location } = req.body;

        const user = new User({
            username,
            leetcodeUsername,
            college,
            location
        });

        await user.save();

        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};