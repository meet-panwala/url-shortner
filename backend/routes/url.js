const express = require("express");
const router = express.Router();
const URL = require("../model/url");
const {handleGenerateShortUrl, handleGetShortUrl, handleAnalytics} = require("../controller/url");
const {restrictTo} = require("../middleware/auth");


router.post("/", handleGenerateShortUrl);
// New API route to get list of URLs - MUST be before /:shortid route
router.get("/list", restrictTo(["NORMAL", "ADMIN"]), async (req, res) => {
    try {
        let urls;
        if(req.user.role === "ADMIN") {
            urls = await URL.find({});
        } else {
            urls = await URL.find({createdBy: req.user._id});
        }
        return res.json({urls: urls});
    } catch (error) {
        return res.status(500).json({error: "Failed to fetch URLs"});
    }
});
router.get("/analytics/:shortid", handleAnalytics);
router.get("/:shortid", handleGetShortUrl);

module.exports = router;
