const express = require("express");

const app = express();

app.use(express.json());

const authRoutes = require("./routes/auth.routes");
const urlRoutes = require("./routes/url.routes");

const { redirectToOriginalUrl } = require("./controllers/url.controller");

app.use("/api/auth", authRoutes);

app.use("/api/urls", urlRoutes);

app.get("/:shortCode", redirectToOriginalUrl);

app.get("/", (req, res) => {
    res.send("URL Shortener API is running...");
});

module.exports = app;