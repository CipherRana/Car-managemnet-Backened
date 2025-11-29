const express = require("express");
const bodyParser = require("body-parser");
const { connectDB } = require("./config/db");
const { initModels } = require("./models");
const driverRoutes = require("./routes/driverRoutes");
const carRoutes = require("./routes/carRoutes");
const cors = require('cors');

const app = express();
app.use(cors());
// Connect to database and initialize models
connectDB();
initModels();

// Middleware
app.use(bodyParser.json());

// Routes
app.use("/api/drivers", driverRoutes);
app.use("/api/cars", carRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
