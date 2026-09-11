const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
    try {

        console.log("🔐 AUTH MIDDLEWARE REACHED");

        const authHeader = req.headers.authorization;

        console.log("Authorization:", authHeader);

        if (!authHeader) {
            return res.status(401).json({
                message: "Access token is required"
            });
        }

        const token = authHeader.split(" ")[1];

        console.log("Token received:", !!token);

        if (!token) {
            return res.status(401).json({
                message: "Invalid token format"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        console.log("✅ Decoded user:", decoded);

        req.user = decoded;

        console.log("✅ req.user:", req.user);

        next();

    } catch (error) {
        console.error("Authentication error:", error);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = authenticateToken;