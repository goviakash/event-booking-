const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        // Get token from header
        const authHeader = req.headers.authorization;

        // Check if header exists
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        // Support "Bearer TOKEN" format
        const token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;

        // Verify token
        const decoded = jwt.verify(token, "secretkey");

        // Attach user data to request
        req.user = decoded;

        next();
    } catch (error) {
        console.error("Auth Error:", error.message);
        return res.status(403).json({ message: "Invalid or expired token" });
    }
};

module.exports = authMiddleware;