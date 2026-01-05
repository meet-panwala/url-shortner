const express = require("express");
const { handleGenerateUser, handleVerifyUser } = require("../controller/user");
const Router = express.Router();

// Debug middleware
Router.use((req, res, next) => {
    console.log(`User route hit: ${req.method} ${req.path}`);
    next();
});

Router.post("/signup", handleGenerateUser);
Router.post("/login", handleVerifyUser);

module.exports = Router;