const jwt = require('jsonwebtoken');
const key = '12345'

async function generateToken(user) {
    try {
        const token = jwt.sign(
            { _id: user._id},key)
        return token;
    } catch (error) {
        console.error("Error generating token:", error);
        throw new Error("Token generation failed");
    }
}
async function verifyToken(token) {
    try {
    
        
        const decoded = jwt.verify(token, key);
       
        return decoded;
    } catch (error) {
        console.error("Error verifying token:", error);
        throw new Error("Token verification failed");
    }
}
module.exports = {
    generateToken,
    verifyToken
};