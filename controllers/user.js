const user = require('../models/user');
const { generateToken } = require('../services/auth');
const bcrypt = require('bcrypt');


async function registerUser(req, res) {
    try {

        const { name, email, password } = req.body;
        const profilepicurl = req.file ? `/public/images/${req.file.filename}` : null;
        const newUser = await user.create({ name, email, password, profileImg: profilepicurl });
        res.redirect('/login');
    }
    catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}

async function loginUser(req, res) {
    try {
        const { email, password } = req.body;
        const useremail = await user.findOne({ email });
        if (!useremail) {
            return res.status(404).json({ message: "User not found" });
        }
        const isPasswordValid = await bcrypt.compare(password, useremail.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid password" });
        }
        const token = await generateToken(useremail);



        res.cookie('token', token).redirect('/')
    }
    catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}



module.exports = {
    registerUser,
    loginUser
};