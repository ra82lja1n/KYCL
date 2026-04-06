const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    leetcodeUsername: String,
    college: {type :String, required: true},
    location: String,
    codechefUsername: String,
});

module.exports = mongoose.model('User', userSchema);