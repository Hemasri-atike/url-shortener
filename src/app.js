const express = require("express");

const app = express();

app.use(express.json());

const authRoutes = require("./routes/auth.routes");
const urlRoutes = require("./routes/url.routes");

app.use("/api/auth", authRoutes);
app.use("/api/urls", urlRoutes);

app.get("/", (req, res) => {
    res.send("URL Shortener API is running...");
});

module.exports = app;