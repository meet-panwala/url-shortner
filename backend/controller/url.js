const shortid = require("shortid");
const URL = require("../model/url");

async function handleGenerateShortUrl(req, res){
    const shortId = shortid();
    const body = req.body;
    if(!body.url) return res.status(400).json({msg: "url needed"});
    
    const result = await URL.create({
        shortid: shortId,
        redirectURL: body.url,
        visitedhistory: [],
        createdBy: req.user._id,
    }
    )
    
    // Always return JSON for API compatibility
    return res.json({shortId: shortId, success: true});
}

async function handleGetShortUrl(req, res){
    const id = req.params.shortid;
    const shortid = await URL.findOneAndUpdate(
            {shortid: id},
        {
            $push: {
                visitedHistory: {timestamp: Date.now()},
            },
        }
    );

    if(!shortid) {
        return res.status(404).json({error: "Short URL not found"});
    }

    return res.redirect(shortid.redirectURL);
}

async function handleAnalytics(req, res){
    const shortid = req.params.shortid;
    const result = await URL.findOne({shortid});
    return res.json({totalClicks: result.visitedHistory.length, analytics: result.visitedHistory})
}

module.exports = {
    handleGenerateShortUrl,
    handleGetShortUrl,
    handleAnalytics
};