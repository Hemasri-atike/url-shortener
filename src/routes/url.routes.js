const express = require("express");

const {
    createShortUrl
} = require("../controllers/url.controller");

const authenticateToken = require("../middleware/auth.middleware");

const router = express.Router();

router.post(
    "/",
    authenticateToken,
    createShortUrl
);

module.exports = router;