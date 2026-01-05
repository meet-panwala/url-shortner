const express = require("express");
const Router = express.Router();

// Old EJS routes removed - now using React frontend
// These routes are handled by the React app running on port 5173
// The backend now serves as an API only

// Only handle GET requests to root, don't interfere with other routes
Router.get("/", (req, res) => {
    // Redirect to React app or return API info
    if(req.headers.accept?.includes('application/json')) {
        return res.json({message: "URL Shortener API", version: "1.0"});
    }
    // For non-API requests, you can redirect to React app or serve a message
    res.json({message: "Please use the React frontend at http://localhost:5173"});
});

module.exports = Router;