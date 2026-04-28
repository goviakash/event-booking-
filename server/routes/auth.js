const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

const router = express.Router();

// 🔐 REGISTER
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
        db.query(sql, [name, email, hashedPassword], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send("Error registering user");
            }
            res.send("User registered successfully");
        });
    } catch (error) {
        res.status(500).send("Server error");
    }
});

// 🔑 LOGIN
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";
    db.query(sql, [email], async (err, result) => {
        if (err) return res.status(500).send("Server error");

        if (result.length === 0) {
            return res.status(404).send("User not found");
        }

        const user = result[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).send("Invalid password");
        }

        const token = jwt.sign({ id: user.id }, "secretkey");

        res.json({
            message: "Login successful",
            token: token
        });
    });
});

module.exports = router;