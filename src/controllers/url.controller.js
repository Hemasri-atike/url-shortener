const pool = require("../config/db");
const crypto = require("crypto");

const createShortUrl = async (req, res) => {
    try {
        const { originalUrl } = req.body;

        const userId = req.user.userId;

        if (!originalUrl) {
            return res.status(400).json({
                message: "Original URL is required"
            });
        }

        const shortCode = crypto
            .randomBytes(4)
            .toString("base64url");

       const result = await pool.query(
    `INSERT INTO urls (user_id, original_url, short_code)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [userId, originalUrl, shortCode]
);

        res.status(201).json({
            message: "URL shortened successfully",
            data: result.rows[0]
        });

    } catch (error) {
        console.error("Error creating short URL:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


const redirectToOriginalUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const result = await pool.query(
            `SELECT * FROM urls WHERE short_code = $1`,
            [shortCode]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        const url = result.rows[0];

        await pool.query(
            `UPDATE urls
             SET click_count = click_count + 1
             WHERE id = $1`,
            [url.id]
        );

        res.redirect(url.original_url);

    } catch (error) {
        console.error("Error redirecting URL:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    createShortUrl,
    redirectToOriginalUrl
};