const express = require("express");
const cors = require("cors");
require("dotenv").config();

const weatherRoutes = require("./routes/weatherRoutes");

const app = express();
const PORT = process.env.PORT || 5006;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Weather Routes
app.use("/api/weather", weatherRoutes);

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    service: "Weather Service",
    status: "Running"
  });
});

app.listen(PORT, () => {
  console.log(`Weather Service running on port ${PORT}`);
});