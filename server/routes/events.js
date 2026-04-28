const express = require("express");
const db = require("../config/db");

const router = express.Router();

// ➕ Add Event
router.post("/", (req, res) => {
    const { title, description, date, location, price } = req.body;

    const sql = "INSERT INTO events (title, description, date, location, price) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [title, description, date, location, price], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error adding event");
        }
        res.send("Event added successfully");
    });
});

// 📥 Get All Events
router.get("/", (req, res) => {
    const sql = "SELECT * FROM events";

    db.query(sql, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error fetching events");
        }
        res.json(result);
    });
});

module.exports = router;