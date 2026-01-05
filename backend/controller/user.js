const User = require("../model/user");
const {v4: uuidv4} = require("uuid");
const {setUser, getUser} = require("../service/auth");

async function handleGenerateUser(req, res) {
    const {name, email, password, role} = req.body;

    try {
        const result = await User.create({
            name: name,
            email: email,
            password: password,
            role: role,
        });

        // Always return JSON for API compatibility
        return res.json({success: true, message: "User created successfully"});
    } catch (error) {
        // Check if it's an API request
        if(req.headers.accept?.includes('application/json') || req.path.startsWith('/api')) {
            return res.status(400).json({error: error.message || "Failed to create user"});
        }
        return res.redirect("/signup");
    }
}

async function handleVerifyUser(req, res) {
    console.log("handleVerifyUser called with:", { email: req.body.email, hasPassword: !!req.body.password });
    
    const {email, password} = req.body;
    
    if(!email || !password) {
        console.log("Missing email or password");
        return res.status(400).json({error: "Email and password are required"});
    }
    
    try {
        const user = await User.findOne({
            email: email,
            password: password,
        });
        
        if(!user){
            console.log("User not found or password incorrect");
            return res.status(401).json({error: "Invalid email or password"});
        }

        console.log("User found, generating token");
        const token = setUser(user);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // Set to true in production with HTTPS
            sameSite: 'lax',
            path: '/',
            maxAge: 24 * 60 * 60 * 1000 // 24 hours
        });
        
        console.log("Login successful, sending response");
        // Always return JSON for API compatibility
        return res.json({success: true, message: "Login successful"});
    } catch (error) {
        console.error("Error in handleVerifyUser:", error);
        // Return more detailed error in development, generic in production
        const errorMessage = process.env.NODE_ENV === 'production' 
            ? "Internal server error" 
            : error.message || "Internal server error";
        return res.status(500).json({error: errorMessage});
    }
}   

module.exports = {
    handleGenerateUser,
    handleVerifyUser,
};