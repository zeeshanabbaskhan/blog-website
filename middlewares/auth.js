const{verifyToken} = require('../services/auth');


async function checkauth(req,res,next ) {
    req.user = null;
    if(!req.cookies.token) {next(); return;}
   
    try {
        const user = await verifyToken(req.cookies.token);
        req.user = user;
        next();
    } catch (error) {
        console.error("Error verifying token:", error);
        return res.status(401).render('login', {
            authmessage: "please login to continue"
        });
    }

}
module.exports = {
    checkauth
}