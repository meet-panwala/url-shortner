// Load .env from parent directory (root of project)
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRoute");
const userRoute = require("./routes/user");
const {checkForAuthentication, restrictTo} = require("./middleware/auth");
const cookieParser = require("cookie-parser");

const app = express();
const port = 8003;

mongoose.connect("mongodb://127.0.0.1:27017/app")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error:", err));

// CORS configuration
app.use(cors({
  origin: "http://localhost:5173", // Vite default port
  credentials: true
}));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.use(cookieParser());
app.use(checkForAuthentication);

app.use("/user", userRoute);
app.use("/url", restrictTo(["NORMAL", "ADMIN"]), urlRoute);
app.use("/", staticRoute);

// Debug: Log all unmatched routes
app.use((req, res, next) => {
    console.log(`Unmatched route: ${req.method} ${req.path}`);
    res.status(404).json({error: "Route not found", path: req.path, method: req.method});
});

app.listen(port, () => {console.log("Server Started on port", port)});
