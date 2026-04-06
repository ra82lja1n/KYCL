const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors()); 

app.use(express.json());

// your routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/stats", require("./routes/statsRoutes"));

module.exports = app;