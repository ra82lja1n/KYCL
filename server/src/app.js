
const express = require('express');
const app = express();

app.use(express.json());

// Import Routes
const userRoutes = require('./routes/userRoutes');

const statsRoutes = require('./routes/statsRoutes');

app.use('/api/users', userRoutes);
app.use('/api/stats', statsRoutes);


app.get('/', (req, res) => {
    res.send('api i Running');
});

module.exports = app;