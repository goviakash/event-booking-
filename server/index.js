const express = require("express");
const cors = require("cors");

// Import DB (just to initialize connection)
const db = require("./config/db");

// Import routes
const authRoutes = require("./routes/auth");
const eventRoutes = require("./routes/events");
const bookingRoutes = require("./routes/bookings");

const app = express();

// 🔥 Middlewares (VERY IMPORTANT ORDER)
app.use(cors());
app.use(express.json());   // 👈 Required to read req.body

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("API Running...");
});

// Server start
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});