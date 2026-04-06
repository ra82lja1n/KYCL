
const mongoose = require('mongoose');

const statsSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    totalSolved: Number,
    easy: Number,
    medium: Number,
    hard: Number,
    rankingScore: Number,
    lastUpdated: Date
});

module.exports = mongoose.model('Stats', statsSchema);