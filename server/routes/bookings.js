const express = require("express");
const db = require("../config/db");

const router = express.Router();

// 🎟️ Book Event
router.post("/", (req, res) => {
    const { user_id, event_id, seats } = req.body;

    if (!user_id || !event_id || !seats) {
        return res.status(400).send("Missing fields");
    }

    // Get event price
    const getPrice = "SELECT price FROM events WHERE id = ?";

    db.query(getPrice, [event_id], (err, result) => {
        if (err) return res.status(500).send("Error fetching event");

        if (result.length === 0) {
            return res.status(404).send("Event not found");
        }

        const price = result[0].price;
        const total = price * seats;

        // Insert booking
        const sql = "INSERT INTO bookings (user_id, event_id, seats, total_price) VALUES (?, ?, ?, ?)";

        db.query(sql, [user_id, event_id, seats, total], (err) => {
            if (err) return res.status(500).send("Booking failed");

            res.send("Booking successful");
        });
    });
});

module.exports = router;