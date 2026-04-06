const app = require('./src/app');
require('dotenv').config();

const connectDB = require('./src/config/db');
const startJob = require('./src/jobs/updateStatsJob');

connectDB();

startJob();


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});